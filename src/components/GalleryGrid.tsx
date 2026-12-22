"use client";
/* eslint-disable @next/next/no-img-element */

import { useMemo, useState } from "react";
import { Lightbox } from "./Lightbox";
import { CATEGORY_LABEL, photoCaption, photoSettings } from "./photo-labels";
import type { GalleryCategory, GalleryPhoto } from "@/lib/types";

const FILTERS: { key: "all" | GalleryCategory; label: string }[] = [
  { key: "all", label: "All" },
  { key: "landscapes", label: "Landscapes" },
  { key: "photowalks", label: "Photowalks" },
];

export function GalleryGrid({ photos }: { photos: GalleryPhoto[] }) {
  const [filter, setFilter] = useState<"all" | GalleryCategory>("all");
  const [lb, setLb] = useState<number | null>(null);
  const shown = useMemo(() => photos.filter((p) => filter === "all" || p.category === filter), [photos, filter]);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter photos">
        {FILTERS.map((f) => (
          <button key={f.key} className={filter === f.key ? "on" : ""} onClick={() => setFilter(f.key)}>{f.label}</button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p style={{ color: "var(--mute)" }}>No photos here yet.</p>
      ) : (
        <div className="ms">
          {shown.map((p, i) => (
            <figure key={p.id} tabIndex={0} onClick={() => setLb(i)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setLb(i)}>
              <img
                src={p.thumb}
                alt={photoCaption(p)}
                width={p.width}
                height={p.height}
                loading="lazy"
                style={{ width: "100%", height: "auto", display: "block", backgroundImage: p.blur ? `url(${p.blur})` : undefined, backgroundSize: "cover" }}
              />
              <figcaption>{photoCaption(p)} · {CATEGORY_LABEL[p.category]}</figcaption>
            </figure>
          ))}
        </div>
      )}

      <Lightbox
        index={lb}
        onIndex={setLb}
        onClose={() => setLb(null)}
        items={shown.map((p) => ({ src: p.src, alt: photoCaption(p), caption: `${photoCaption(p)} · ${photoSettings(p)}` }))}
      />
    </>
  );
}
