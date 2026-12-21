import type { Metadata, Viewport } from "next";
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

export const metadata: Metadata = {
  title: "Hooked: video hooks for short-form creators",
  description:
    "A curated library of opening seconds for TikTok, Reels and Shorts. Each hook says when to use it, why it holds, and how to film and edit it.",
  openGraph: {
    type: "website",
    title: "Hooked: video hooks for short-form creators",
    description: "Opening seconds that stop the scroll, each with its filming and editing notes.",
  },
  twitter: { card: "summary_large_image" },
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

export default function RootLayout({ children }: LayoutProps<"/">) {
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
        {/* Must run sync in <head> so a dark ground never paints a frame with the light grain. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/assets/backgrounds/backgrounds.js" />
      </head>
      <body>
        {children}
        <SiteScripts />
      </body>
    </html>
  );
}
