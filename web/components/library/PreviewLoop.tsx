"use client";

import { useEffect, useRef } from "react";
import type { EntryVideo } from "@/lib/library";

// The tile's preview: a short silent loop that plays only while the tile is on screen.
// It stays on the poster when previews are paused or the visitor asks for reduced motion.
export default function PreviewLoop({ video, paused = false }: { video: EntryVideo; paused?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    const sync = () => {
      if (visible && !paused && !still.matches) el.play().catch(() => {});
      else el.pause();
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { threshold: 0.5 });

    io.observe(el);
    still.addEventListener("change", sync);
    return () => {
      io.disconnect();
      still.removeEventListener("change", sync);
    };
  }, [paused]);

  return (
    <video
      ref={ref}
      src={video.preview}
      poster={video.poster}
      muted
      loop
      playsInline
      preload="metadata"
      disablePictureInPicture
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
