"use client";

import { useSaved } from "@/lib/saved";
import s from "./detail.module.css";

// The detail sheet's Save button, top right. Shares saved state with the tile's bookmark (SaveToggle.tsx).
export function SaveButton({ id, noun }: { id: string; noun: string }) {
  const [saved, toggle] = useSaved(id);
  return (
    <button type="button" className={s.save} aria-pressed={saved} onClick={toggle} aria-label={`Save ${noun}`}>
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M4 2.5h8v11L8 10.6 4 13.5z" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      <span aria-hidden="true">{saved ? "Saved" : "Save"}</span>
    </button>
  );
}
