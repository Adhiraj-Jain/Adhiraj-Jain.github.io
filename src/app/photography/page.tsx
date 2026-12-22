import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { GalleryGrid } from "@/components/GalleryGrid";
import { galleryPhotos, siteContent } from "@/lib/content";

export const metadata: Metadata = {
  title: `Off the clock — ${siteContent.name}`,
  description: "Landscapes and photowalks.",
};

export default function PhotographyPage() {
  return (
    <>
      <Nav />
      <main className="gallery-page rel">
        <div className="head">
          <div className="eyebrow">Off the clock</div>
          <h1 className="grad">The full roll.</h1>
          <p>{siteContent.photoIntro} <Link href="/" style={{ color: "var(--a)" }}>Back to home</Link></p>
        </div>
        <GalleryGrid photos={galleryPhotos} />
        <footer>© {siteContent.name}</footer>
      </main>
    </>
  );
}
