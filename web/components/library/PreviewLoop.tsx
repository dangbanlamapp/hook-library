"use client";

import { useEffect, useRef, useState } from "react";
import type { EntryPhoto, EntryVideo } from "@/lib/library";
import { toSeconds } from "@/lib/timecode";
import TileImage from "./TileImage";

// Moving the mouse across the grid shouldn't start every tile on the way.
const HOVER_DELAY = 100;

// The clip on a tile: its still, and while `active` (the tile is hovered or has keyboard focus) a silent loop of the
// opening. The loop is the entry's preview file or, without one, the same stretch of the full clip: from the start to
// a second after the moment, at least 3 seconds. With reduced motion it stays still.
export default function PreviewLoop({ video, preview, still, at, active }: {
  video: EntryVideo;
  preview?: EntryVideo;
  still?: EntryPhoto;
  at: string;
  active: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const end = preview ? Infinity : Math.max(3, toSeconds(at) + 1);

  // Next also runs the cleanup when it hides the page behind an entry, so the loop stops there too.
  useEffect(() => {
    const el = ref.current;
    if (!el || !active || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const timer = setTimeout(() => {
      // The still goes only once a frame of the video is on screen, so nothing flashes in between.
      frame = el.requestVideoFrameCallback(() => setPlaying(true));
      el.play().catch(() => {});
    }, HOVER_DELAY);
    return () => {
      clearTimeout(timer);
      if (!frame) return;
      el.cancelVideoFrameCallback(frame);
      el.pause();
      el.currentTime = 0;
      setPlaying(false);
    };
  }, [active]);

  return (
    <>
      <video
        ref={ref}
        src={(preview ?? video).src}
        onTimeUpdate={(e) => {
          if (e.currentTarget.currentTime >= end) e.currentTarget.currentTime = 0;
        }}
        muted
        loop
        playsInline
        // Without a still, the browser has to fetch the start of the video to show its first frame.
        preload={still ? "none" : "metadata"}
        disablePictureInPicture
        aria-hidden="true"
        tabIndex={-1}
      />
      {still && <TileImage image={still} hidden={playing} />}
    </>
  );
}
