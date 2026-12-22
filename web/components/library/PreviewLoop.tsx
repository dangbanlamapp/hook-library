"use client";

import { useEffect, useRef } from "react";
import type { EntryVideo } from "@/lib/library";
import { toSeconds } from "@/lib/timecode";

// The tile's preview: the clip from the start to a second after the moment, silent and looping. It plays only while
// the tile is on screen, and stays still when previews are paused or the visitor asks for reduced motion.
export default function PreviewLoop({ video, at, paused = false }: { video: EntryVideo; at: string; paused?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const end = toSeconds(at) + 1;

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
      src={video.src}
      onTimeUpdate={(e) => {
        if (e.currentTarget.currentTime >= end) e.currentTarget.currentTime = 0;
      }}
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
