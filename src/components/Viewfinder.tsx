"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Lightbox } from "./Lightbox";
import { photoCaption, photoSettings } from "./photo-labels";
import type { GalleryPhoto } from "@/lib/types";

/** "Off the clock": a camera-viewfinder carousel. Click the frame to open it full size. */
export function Viewfinder({ photos, intro }: { photos: GalleryPhoto[]; intro: string }) {
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lb, setLb] = useState<number | null>(null);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const n = photos.length;
  const go = useCallback((i: number) => setCur(((i % n) + n) % n), [n]);

  useEffect(() => {
    if (n < 2 || paused || lb !== null || reduced.current) return;
    const t = setInterval(() => setCur((c) => (c + 1) % n), 5000);
    return () => clearInterval(t);
  }, [n, paused, lb]);

  return (
    <section id="photos">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <div>
          <h2 className="t" style={{ marginBottom: 4 }}>Off the clock</h2>
          <p style={{ color: "var(--mute)", fontSize: 14 }}>{intro}</p>
        </div>
        {n > 0 && <Link href="/photography" style={{ fontSize: 13, color: "var(--mute)" }}>Open the full roll</Link>}
      </div>

      {n === 0 ? (
        <p className="note">Photos are coming soon. Add files to the photos folder and rebuild.</p>
      ) : (
        <>
          <div
            className="vf"
            onPointerEnter={() => setPaused(true)}
            onPointerLeave={() => setPaused(false)}
            aria-roledescription="carousel"
            aria-label="Photo viewfinder"
          >
            <div
              id="vfimg"
              role="button"
              tabIndex={0}
              aria-label="Open photo full size"
              onClick={() => setLb(cur)}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setLb(cur)}
            >
              <div
                aria-hidden
                style={{
                  position: "absolute", inset: 0, backgroundImage: `url(${photos[cur].thumb})`,
                  backgroundSize: "cover", backgroundPosition: "center",
                  filter: "blur(28px) brightness(.55)", transform: "scale(1.25)",
                }}
              />
              <img
                key={photos[cur].id}
                src={photos[cur].src}
                alt={photoCaption(photos[cur])}
                style={{ position: "relative", width: "100%", height: "100%", objectFit: "contain", display: "block" }}
              />
            </div>
            <i className="c tl" /><i className="c tr" /><i className="c bl" /><i className="c br" />
            <i key={`ret-${photos[cur].id}`} className="ret go" />
            <div className="cnt">{String(cur + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</div>
            <div className="hud"><span>{photoCaption(photos[cur])}</span><span>{photoSettings(photos[cur])}</span></div>
            <button className="nx pv2" aria-label="Previous photo" onClick={() => go(cur - 1)}>‹</button>
            <button className="nx nx2" aria-label="Next photo" onClick={() => go(cur + 1)}>›</button>
          </div>
          <div className="th">
            {photos.map((p, i) => (
              <button key={p.id} className={i === cur ? "on" : ""} aria-label={`Show photo ${i + 1}`} onClick={() => go(i)}>
                <img src={p.thumb} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </button>
            ))}
          </div>
        </>
      )}

      <Lightbox
        index={lb}
        onIndex={(i) => { setLb(i); setCur(i); }}
        onClose={() => setLb(null)}
        items={photos.map((p) => ({ src: p.src, alt: photoCaption(p), caption: `${photoCaption(p)} · ${photoSettings(p)}` }))}
      />
    </section>
  );
}
