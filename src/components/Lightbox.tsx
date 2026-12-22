"use client";
/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useRef } from "react";

export type LightboxItem = { src: string; alt: string; caption: string };

/** Centered full-screen photo viewer. Arrow keys move, Esc or a click outside closes. */
export function Lightbox({
  items,
  index,
  onIndex,
  onClose,
}: {
  items: LightboxItem[];
  index: number | null;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = index !== null;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const go = useCallback(
    (n: number) => {
      if (index === null) return;
      onIndex((index + n + items.length) % items.length);
    },
    [index, items.length, onIndex],
  );

  const item = index !== null ? items[index] : null;

  return (
    <dialog
      id="lb"
      ref={ref}
      aria-label="Photo viewer"
      onClose={onClose}
      onClick={(e) => {
        const t = e.target as HTMLElement;
        if (t === ref.current || t.classList.contains("lbc")) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
    >
      <button className="lbx" aria-label="Close" onClick={onClose}>✕</button>
      <button className="lbn lbp" aria-label="Previous photo" onClick={() => go(-1)}>‹</button>
      <div className="lbc">
        {item && (
          <>
            <img key={item.src} src={item.src} alt={item.alt} />
            <div className="lbcap">{item.caption} · {(index ?? 0) + 1} / {items.length}</div>
          </>
        )}
      </div>
      <button className="lbn lbf" aria-label="Next photo" onClick={() => go(1)}>›</button>
    </dialog>
  );
}
