import type { GalleryPhoto } from "@/lib/types";

export const CATEGORY_LABEL = { landscapes: "Landscape", photowalks: "Photowalk" } as const;

export function photoCaption(p: GalleryPhoto): string {
  return p.title || CATEGORY_LABEL[p.category];
}

export function photoSettings(p: GalleryPhoto): string {
  const e = p.exif;
  if (!e) return CATEGORY_LABEL[p.category];
  return [e.focal, e.aperture, e.shutter, e.iso].filter(Boolean).join(" · ") || CATEGORY_LABEL[p.category];
}
