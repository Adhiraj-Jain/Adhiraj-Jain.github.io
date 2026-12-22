import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: deployable to Vercel, GitHub Pages, Cloudflare Pages, Netlify...
  // (Cache Components / Partial Prefetching are not supported with static export.)
  output: "export",
  trailingSlash: true, // /photography/ -> out/photography/index.html works on any static host
  images: { unoptimized: true }, // photos are resized by scripts/build-gallery.mjs
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
