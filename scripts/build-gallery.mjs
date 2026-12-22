#!/usr/bin/env node
/**
 * Gallery build (runs automatically before `dev` and `build`).
 *
 * Reads originals from PHOTOS_DIR (default: ../photos) in two folders:
 *   landscapes/   photowalks/
 * and writes, per photo:
 *   public/gallery/<category>/<name>-1600.webp   full size (with small © watermark)
 *   public/gallery/<category>/<name>-640.webp    thumbnail
 * plus src/content/gallery.generated.json (dimensions, blur placeholder, camera settings).
 *
 * - Originals are never modified or published.
 * - Output files carry no GPS data (sharp drops source metadata); only a Copyright/Artist tag is added.
 * - Optional ../photos/captions.json maps a file name to a caption:  { "DSC05824.jpg": "Bondi at dusk" }
 * - Idempotent: unchanged photos are skipped on later runs.
 */
import { existsSync } from "node:fs";
import { mkdir, open, readdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import exifr from "exifr";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = path.resolve(process.env.PHOTOS_DIR || path.join(root, "..", "photos"));
const outRoot = path.join(root, "public", "gallery");
const manifestPath = path.join(root, "src", "content", "gallery.generated.json");
const CATEGORIES = ["landscapes", "photowalks"];
const EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const OWNER = "Adhiraj Jain";

const slug = (s) => s.toLowerCase().replace(/\.[^.]+$/, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const isCameraName = (s) => /^(dsc|img|dscf|pxl|p)[-_ ]?\d+/i.test(s.replace(/\.[^.]+$/, ""));
const prettyTitle = (file) => (isCameraName(file) ? "" : file.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim());

function fmtExif(e) {
  if (!e) return undefined;
  const out = {};
  if (e.FocalLength) out.focal = `${Math.round(e.FocalLength)}mm`;
  if (e.FNumber) out.aperture = `f/${Number(e.FNumber).toFixed(1).replace(/\.0$/, "")}`;
  if (e.ExposureTime) out.shutter = e.ExposureTime >= 1 ? `${e.ExposureTime}s` : `1/${Math.round(1 / e.ExposureTime)}s`;
  if (e.ISO) out.iso = `ISO ${e.ISO}`;
  if (e.Model) out.camera = String(e.Model).trim();
  return Object.keys(out).length ? out : undefined;
}

function watermark(w, h) {
  const size = Math.max(14, Math.min(22, Math.round(w * 0.0125)));
  return Buffer.from(
    `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg"><text x="${w - 24}" y="${h - 24}" text-anchor="end" font-family="sans-serif" font-size="${size}" font-weight="600" fill="#fff" fill-opacity=".55" stroke="#000" stroke-opacity=".25" stroke-width=".6">© ${OWNER}</text></svg>`,
  );
}

/** EXIF lives in the first few hundred KB; read just that and close the handle ourselves. */
async function readExif(file) {
  const fh = await open(file, "r");
  try {
    const buf = Buffer.alloc(512 * 1024);
    const { bytesRead } = await fh.read(buf, 0, buf.length, 0);
    return await exifr
      .parse(buf.subarray(0, bytesRead), ["FocalLength", "FNumber", "ExposureTime", "ISO", "Model", "DateTimeOriginal"])
      .catch(() => null);
  } finally {
    await fh.close();
  }
}

async function readJson(p, fallback) {
  try { return JSON.parse(await readFile(p, "utf8")); } catch { return fallback; }
}

const previous = new Map((await readJson(manifestPath, [])).map((p) => [p.id, p]));
const captions = await readJson(path.join(sourceDir, "captions.json"), {});
const photos = [];

if (!existsSync(sourceDir)) {
  // e.g. a CI build, where the originals are not available. Keep the committed outputs untouched.
  if (previous.size > 0) {
    console.log(`[gallery] No photos folder at ${sourceDir}; keeping the existing ${previous.size} photo(s).`);
    process.exit(0);
  }
  console.log(`[gallery] No photos folder at ${sourceDir}, writing an empty gallery.`);
}

for (const category of CATEGORIES) {
  const dir = path.join(sourceDir, category);
  if (!existsSync(dir)) continue;
  const files = (await readdir(dir)).filter((f) => EXT.has(path.extname(f).toLowerCase()) && !f.startsWith("."));
  await mkdir(path.join(outRoot, category), { recursive: true });

  for (const file of files) {
    const abs = path.join(dir, file);
    const base = slug(file);
    const id = `${category}-${base}`;
    const rel1600 = `/gallery/${category}/${base}-1600.webp`;
    const rel640 = `/gallery/${category}/${base}-640.webp`;
    const out1600 = path.join(root, "public", rel1600);
    const out640 = path.join(root, "public", rel640);
    const srcStat = await stat(abs);
    const prev = previous.get(id);
    const fresh = prev && existsSync(out1600) && existsSync(out640) &&
      (await stat(out1600)).mtimeMs >= srcStat.mtimeMs && (await stat(out640)).mtimeMs >= srcStat.mtimeMs;

    let entry;
    if (fresh) {
      entry = { ...prev, title: captions[file] ?? prettyTitle(file) };
    } else {
      process.stdout.write(`[gallery] ${category}/${file} ... `);
      const exif = await readExif(abs);
      const fit = { fit: "inside", withoutEnlargement: true };
      let main = sharp(abs).rotate().resize({ width: 1600, height: 1600, ...fit });
      const meta = await main.clone().toBuffer({ resolveWithObject: true });
      const { width, height } = meta.info;
      main = sharp(meta.data).composite([{ input: watermark(width, height) }]).webp({ quality: 80 });
      if (typeof main.withExif === "function") main = main.withExif({ IFD0: { Copyright: `© ${OWNER}`, Artist: OWNER } });
      await main.toFile(out1600);
      let thumb = sharp(meta.data).resize({ width: 640, height: 640, ...fit }).webp({ quality: 74 });
      if (typeof thumb.withExif === "function") thumb = thumb.withExif({ IFD0: { Copyright: `© ${OWNER}`, Artist: OWNER } });
      await thumb.toFile(out640);
      const blurBuf = await sharp(meta.data).resize(12).webp({ quality: 40 }).toBuffer();
      entry = {
        id, category, title: captions[file] ?? prettyTitle(file),
        src: rel1600, thumb: rel640, width, height,
        blur: `data:image/webp;base64,${blurBuf.toString("base64")}`,
        exif: fmtExif(exif),
        taken: exif?.DateTimeOriginal ? new Date(exif.DateTimeOriginal).toISOString() : undefined,
        mtime: srcStat.mtimeMs,
      };
      console.log("done");
    }
    photos.push(entry);
  }
}

photos.sort((a, b) => (Date.parse(b.taken ?? "") || b.mtime || 0) - (Date.parse(a.taken ?? "") || a.mtime || 0));
await mkdir(path.dirname(manifestPath), { recursive: true });
await writeFile(manifestPath, JSON.stringify(photos, null, 2) + "\n");
console.log(`[gallery] ${photos.length} photo(s) in manifest.`);
