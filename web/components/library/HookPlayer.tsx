"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { EntryVideo } from "@/lib/library";
import s from "./detail.module.css";

// The detail page's player: the full clip, playing silently on a loop as the sheet opens (browsers only allow
// silent autoplay). "Tap for sound" turns the sound on. The bar along the bottom marks the moment the hook lands,
// and can be clicked or dragged to see any part of the clip.
export default function HookPlayer({ video, lands, name }: { video: EntryVideo; lands: string; name: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const thumb = useRef<HTMLSpanElement>(null);
  const slider = useRef<HTMLDivElement>(null);
  const resume = useRef(false); // was it playing when the drag started?
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [duration, setDuration] = useState(0);

  // Progress is drawn every frame so it moves smoothly, without re-rendering React.
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const el = ref.current;
      if (el && el.duration) {
        const done = el.currentTime / el.duration;
        if (bar.current) bar.current.style.transform = `scaleX(${done})`;
        if (thumb.current) thumb.current.style.left = `${done * 100}%`;
        slider.current?.setAttribute("aria-valuenow", el.currentTime.toFixed(1));
        slider.current?.setAttribute("aria-valuetext", `${el.currentTime.toFixed(1)} of ${el.duration.toFixed(1)} seconds`);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const el = ref.current;
    // The metadata can load before hydration, so the onLoadedMetadata handler would miss it.
    if (el && el.readyState >= 1) setDuration(el.duration);
    if (el && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) el.play().catch(() => {});
  }, []);

  function toggleSound() {
    const el = ref.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
    if (!el.muted) {
      el.currentTime = 0; // with sound on, start from the top so the hook is heard as it lands
      el.play().catch(() => {});
    }
  }

  function togglePlay() {
    const el = ref.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  }

  function seek(seconds: number) {
    const el = ref.current;
    if (!el || !el.duration) return;
    // Just short of the end: the very end would loop round to the start.
    el.currentTime = Math.min(Math.max(seconds, 0), el.duration - 0.01);
  }

  function seekTo(e: PointerEvent<HTMLDivElement>) {
    const { left, width } = e.currentTarget.getBoundingClientRect();
    seek(((e.clientX - left) / width) * (ref.current?.duration || 0));
  }

  // The clip holds still while dragging, then carries on if it was playing.
  function startDrag(e: PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    resume.current = !el.paused;
    el.pause();
    seekTo(e);
  }

  function endDrag() {
    if (resume.current) ref.current?.play().catch(() => {});
    resume.current = false;
  }

  function stepThrough(e: KeyboardEvent) {
    const el = ref.current;
    if (!el) return;
    const to = { ArrowLeft: el.currentTime - 0.5, ArrowRight: el.currentTime + 0.5, Home: 0, End: el.duration }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    seek(to);
  }

  const landsAt = toSeconds(lands);

  return (
    <>
      <video
        ref={ref}
        src={video.src}
        poster={video.poster}
        muted
        loop
        playsInline
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onClick={togglePlay}
        aria-label={`${name}: example clip`}
      />

      <button type="button" className={s.sound} onClick={toggleSound} aria-pressed={!muted}>
        {muted ? <SpeakerOff /> : <SpeakerOn />}
        {muted ? "Tap for sound" : "Sound on"}
      </button>

      <button type="button" className={s.playPause} onClick={togglePlay} aria-label={playing ? "Pause" : "Play"}>
        {playing ? <PauseIcon /> : <PlayIcon />}
      </button>

      <div
        ref={slider}
        className={s.scrub}
        role="slider"
        tabIndex={0}
        aria-label="Seek"
        aria-valuemin={0}
        aria-valuenow={0}
        aria-valuemax={Number(duration.toFixed(1))}
        onPointerDown={startDrag}
        onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && seekTo(e)}
        onLostPointerCapture={endDrag}
        onKeyDown={stepThrough}
      >
        <span className={s.progress} aria-hidden="true">
          <span ref={bar} className={s.progressFill} />
          {duration > 0 && <span className={s.landsMark} style={{ left: `${(landsAt / duration) * 100}%` }} />}
          <span ref={thumb} className={s.thumb} />
        </span>
      </div>
    </>
  );
}

// "m:ss.t" to seconds.
function toSeconds(t: string) {
  const [m, sec] = t.split(":");
  return Number(m) * 60 + Number(sec);
}

function SpeakerOff() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M3 8h3l4-3.5v11L6 12H3z" fill="currentColor" />
      <path d="M13.5 8l4 4m0-4l-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function SpeakerOn() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M3 8h3l4-3.5v11L6 12H3z" fill="currentColor" />
      <path d="M13 7.2a4 4 0 010 5.6M15.3 5a7 7 0 010 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M6 4.5v11l9-5.5z" fill="currentColor" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M6 4.5h2.6v11H6zM11.4 4.5H14v11h-2.6z" fill="currentColor" />
    </svg>
  );
}
