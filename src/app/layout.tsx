import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { siteContent } from "@/lib/content";
import { ThemeToggle } from "@/components/ThemeToggle";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteContent.url),
  title: `${siteContent.name} — ${siteContent.role}`,
  description: siteContent.roleNarrative,
  openGraph: { type: "website", siteName: siteContent.name, title: `${siteContent.name} — ${siteContent.role}`, description: siteContent.roleNarrative },
  twitter: { card: "summary_large_image" },
};

// Always dark on a new visit, whatever the device's own light/dark setting. Light applies only after a
// manual switch and only for that browser tab session. Runs before paint so there is no flash.
const themeScript = `try{localStorage.removeItem("theme");var t=sessionStorage.getItem("theme");document.documentElement.dataset.theme=t==="light"?"light":"dark"}catch(e){document.documentElement.dataset.theme="dark"}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <div className="glow" />
        <div className="grid-bg" />
        <ThemeToggle />
        {children}
      </body>
    </html>
  );
}
