"use client";

import { useState } from "react";
import { useSaved } from "@/lib/saved";
import s from "./library.module.css";

// What both save buttons share (SaveToggle.tsx, HookActions.tsx): the state, the press, and the bookmark, which pops
// as you save. Only a press sets it off, so entries that are already saved don't pop when a page opens.
export function useBookmark(id: string) {
  const [saved, toggle] = useSaved(id);
  const [pop, setPop] = useState(false);
  const press = () => {
    setPop(!saved);
    toggle();
  };
  const icon = (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={s.bookmark} data-pop={pop || undefined} onAnimationEnd={() => setPop(false)}>
      <path d="M4 2.5h8v11L8 10.6 4 13.5z" strokeLinejoin="round" />
    </svg>
  );
  return { saved, press, icon };
}
