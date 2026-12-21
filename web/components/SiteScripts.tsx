"use client";

import { useEffect } from "react";

// The design system's page behaviour (nav sheet, moments, UI fragments, motion, collage layout).
// These are plain ES modules served from /public/assets; they resolve their own imports relative to
// themselves. Injected after hydration so their DOM changes never fight React's.
const MODULES = ["/assets/system.js", "/assets/motion/motion.js", "/assets/layout/layout.js"];

export default function SiteScripts() {
  useEffect(() => {
    for (const src of MODULES) {
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const s = document.createElement("script");
      s.type = "module";
      s.src = src;
      document.body.appendChild(s);
    }
  }, []);
  return null;
}
