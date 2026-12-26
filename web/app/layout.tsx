import type { Metadata, Viewport } from "next";
import { draftMode } from "next/headers";
import { Suspense } from "react";
import { Host_Grotesk, Spline_Sans_Mono } from "next/font/google";

// The design system's stylesheets, in the order the static build loaded them.
import "./styles/system.css";
import "./styles/ui-cards.css";
import "./styles/motion.css";
import "./styles/backgrounds.css";
import "./styles/layout.css";
import "./styles/icons.css";
import "./styles/brand.css";
import "./styles/ui-base.css";
import "./styles/ui-window.css";
import "./styles/moment-iris-opens.css";
import "./globals.css";
import "./styles/transitions.css";

import DraftPreview from "@/components/DraftPreviewLoader";
import SiteScripts from "@/components/SiteScripts";

const hostGrotesk = Host_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-host-grotesk",
});

const splineMono = Spline_Sans_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-spline-mono",
});

// Hooked is an internal tool, so search engines are asked to stay out. This is not access control.
export const metadata: Metadata = {
  title: "Hooked",
  description:
    "The team's library of video hooks and transitions: why each one works, when to use it, and how to film and edit it.",
  robots: { index: false, follow: false },
  other: { "site-kind": "software", "page-type": "software" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0a0a0a",
};

// Runs before first paint: the entrance and motion classes the design system's CSS keys on.
const bootScript =
  "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);" +
  "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500);";

// Also before first paint: --sbw, the width of this browser's scrollbar (0 where it floats over the page). Entry pages
// leave that much room beside the top nav, so it does not move (app/globals.css). Measured again on zoom.
const scrollbarScript =
  "(()=>{const r=document.documentElement,m=()=>{const d=document.createElement('div');" +
  "d.style.cssText='position:absolute;top:-99px;width:50px;height:50px;overflow:scroll';r.append(d);" +
  "r.style.setProperty('--sbw',d.offsetWidth-d.clientWidth+'px');d.remove()};m();addEventListener('resize',m)})()";

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { isEnabled: showsDrafts } = await draftMode();
  return (
    // The boot script and backgrounds.js set classes and data-* on <html> before React hydrates.
    <html
      lang="en"
      data-type="software"
      data-radius="soft"
      data-buttons="solid"
      data-motion=""
      className={`${hostGrotesk.variable} ${splineMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script dangerouslySetInnerHTML={{ __html: scrollbarScript }} />
        {/* Must run sync in <head> so a dark ground never paints a frame with the light grain. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/assets/backgrounds/backgrounds.js" />
      </head>
      <body>
        {children}
        <SiteScripts />
        {showsDrafts && <Suspense><DraftPreview /></Suspense>}
      </body>
    </html>
  );
}
