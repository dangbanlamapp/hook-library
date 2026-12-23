"use client";

import { useBookmark } from "./useBookmark";
import s from "./detail.module.css";

// The detail sheet's Save button, top right. Shares saved state with the tile's bookmark (SaveToggle.tsx).
export function SaveButton({ id, noun }: { id: string; noun: string }) {
  const { saved, press, icon } = useBookmark(id);
  return (
    <button type="button" className={s.save} aria-pressed={saved} onClick={press} aria-label={`${saved ? "Saved" : "Save"} ${noun}`}>
      {icon}
      <span aria-hidden="true">{saved ? "Saved" : "Save"}</span>
    </button>
  );
}
