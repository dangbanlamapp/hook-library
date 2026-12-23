"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import s from "./detail.module.css";

type Tag = { label: string; href: string; external?: boolean };

// Outlined pills that open the library (or another entry). Shows the first `limit`, then "+N more".
export default function TagLinks({ tags, limit, label }: { tags: Tag[]; limit?: number; label: string }) {
  const [open, setOpen] = useState(false);
  const list = useRef<HTMLUListElement>(null);
  // The button goes away, so the keyboard moves on to the first tag it showed.
  function showAll() {
    flushSync(() => setOpen(true));
    list.current?.children[limit ?? 0]?.querySelector("a")?.focus({ preventScroll: true });
  }
  const shown = !limit || open ? tags : tags.slice(0, limit);
  const hidden = tags.length - shown.length;
  return (
    <ul ref={list} className={s.tagLinks} aria-label={label}>
      {shown.map((t) => (
        <li key={t.label}>
          {/* Into the library the sheet drops back; into another entry a new sheet rises (app/styles/transitions.css). */}
          <Link className={s.tagLink} href={t.href} transitionTypes={[t.external ? "sheet-open" : "sheet-close"]}>
            {t.label}
            {t.external && <ArrowOut />}
          </Link>
        </li>
      ))}
      {hidden > 0 && (
        <li>
          <button type="button" className={s.moreTags} onClick={showAll} aria-label={`+${hidden} more ${label.toLowerCase()}`}>
            +{hidden} more
          </button>
        </li>
      )}
    </ul>
  );
}

function ArrowOut() {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true">
      <path d="M3.5 8.5l5-5M4 3.5h4.5V8" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
