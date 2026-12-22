import type { MetadataRoute } from "next";
import { siteContent } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${siteContent.url}/`, lastModified: now, priority: 1 },
    { url: `${siteContent.url}/photography/`, lastModified: now, priority: 0.6 },
  ];
}
