# Adhiraj Jain — portfolio

Next.js 16 (App Router) + TypeScript + Tailwind CSS 4. Static export, so it deploys anywhere
(Vercel, GitHub Pages, Cloudflare Pages, Netlify).

## Run it

```bash
npm install
npm run dev -- -H 127.0.0.1     # http://127.0.0.1:3000 (localhost only)
npm run build                   # static site in ./out
```

## Edit content (no code needed)

Everything on the page comes from `content/*.json`:

| File | What it controls |
|---|---|
| `site.json` | Headline, status line, intro paragraph, four focus tiles, links, CV path |
| `projects.json` | All projects. `featured: true` shows it as a case study; `category` is `ai`, `technical` or `finance` |
| `work.json` | Experience (first 4 `highlights` are shown per role) |
| `skills.json` | AI models/tooling, AWS services, engineering skills |
| `education.json` | Education, certifications, awards |
| `community.json` | Volunteer and community roles |

Project images live in `public/images/projects/`; your portrait is `public/portrait.webp`; your CV is `public/Adhiraj-Jain-Resume.pdf`.

## Add photos

Drop originals into the folder one level up from this project:

```
../photos/landscapes/
../photos/photowalks/
```

`npm run dev` and `npm run build` automatically resize them (WebP, 1600px and 640px), read the camera
settings from each file, add a small © watermark, and leave out GPS data. Originals are never published.
Optional captions: `../photos/captions.json` → `{ "DSC05824.jpg": "Bondi at dusk" }`.
Camera-style file names (DSC…, IMG_…) show the category as the caption.

## Notes

- Static export means no Cache Components / Partial Prefetching (not supported together).
- Light/dark theme: dark by default, choice remembered in `localStorage`.
- A blog later: add MDX under `src/app/blog/` (works with static export).

## Deploy (GitHub Pages)

The site is a static export (`out/`). `.github/workflows/deploy.yml` builds and publishes it on every push to `main`.

One-time setup:
1. Create a **public** repo on GitHub (GitHub Pages is free for public repos) and push this folder to `main`.
2. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Check the site at the repo's `github.io` address before switching the domain.
4. To switch `adhirajjain.com`: first remove the custom domain from the old repo's Pages settings, then set it in
   the new repo (**Settings → Pages → Custom domain**) and tick **Enforce HTTPS** once the certificate is ready.
   DNS (Namecheap) can stay as is: the `A` records already point at GitHub Pages. Check that the `www` CNAME points
   at your current GitHub username's `github.io` address.

Photos: originals stay on your computer in `../photos`. Run `npm run gallery` (or `npm run build`) locally after adding
photos, then commit `public/gallery/` and `src/content/gallery.generated.json`. CI never needs the originals.
