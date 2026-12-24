"use client";

import { useEffect, useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { tagFilterLabel, type PickedTags, type TagFilter, type TagGroup } from "@/lib/library";
import s from "./library.module.css";

// One kind of tag (Goal, Industry…): a button that opens a list of its tags to tick, each with the number of entries
// it shows. The list stays open while you tick; Escape, a click outside or tabbing away closes it.
export function TagMenu({ group, picked, count, onToggle }: {
  group: TagGroup;
  picked: string[];
  count: (id: string) => number;
  onToggle: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useId();
  const label = tagFilterLabel[group.filter];

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  return (
    <div
      ref={root}
      className={s.tagMenu}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        setOpen(false);
        button.current?.focus();
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        className={picked.length ? `${s.tagButton} ${s.tagPicked}` : s.tagButton}
        aria-expanded={open}
        aria-controls={open ? panel : undefined}
        aria-label={picked.length ? `${label}, ${picked.length} picked` : label}
        onClick={() => setOpen(!open)}
      >
        {picked.length > 0 && <span className={s.dot} aria-hidden="true" />}
        {label}
        {picked.length > 0 && <span className={s.filterCount}>{picked.length}</span>}
        <svg className={s.chevron} viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      {open && (
        <div id={panel} className={s.tagPanel} role="group" aria-label={label}>
          {group.options.map((o) => {
            const n = count(o.id);
            const on = picked.includes(o.id);
            return (
              <label key={o.id} className={s.tagOption}>
                <input type="checkbox" checked={on} disabled={n === 0 && !on} onChange={() => onToggle(o.id)} />
                {o.label}
                <span className={s.filterCount}>{n}</span>
              </label>
            );
          })}
        </div>
      )}
    </div>
  );
}

// Every tag picked, whichever menu it came from. Clicking one takes it away.
export function PickedTagBar({ groups, picked, total, onRemove, onClear }: {
  groups: TagGroup[];
  picked: PickedTags;
  total: string; // "5 hooks"
  onRemove: (filter: TagFilter, id: string) => void;
  onClear: () => void;
}) {
  const bar = useRef<HTMLDivElement>(null);
  const chips = groups.flatMap((g) =>
    g.options.filter((o) => picked[g.filter]?.includes(o.id)).map((o) => ({ ...o, filter: g.filter })));

  // The button you pressed goes away: the keyboard moves to the next tag, or to the first menu when none are left.
  function remove(change: () => void, index: number) {
    const menus = bar.current?.previousElementSibling;
    flushSync(change);
    const left = bar.current?.querySelectorAll<HTMLButtonElement>("[data-chip]");
    (left?.[Math.min(index, left.length - 1)] ?? menus?.querySelector("button"))?.focus({ preventScroll: true });
  }

  return (
    <div ref={bar} className={s.tagBar}>
      {chips.map((t, i) => (
        <button
          key={`${t.filter}:${t.id}`}
          type="button"
          data-chip
          className={s.chip}
          onClick={() => remove(() => onRemove(t.filter, t.id), i)}
          aria-label={`Remove ${tagFilterLabel[t.filter]}: ${t.label}`}
        >
          {t.label}
          <svg className={s.tagClear} viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3L3 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
        </button>
      ))}
      <button type="button" className={s.clearAll} onClick={() => remove(onClear, 0)}>Clear all</button>
      <span className={s.tagBarCount} role="status">{total}</span>
    </div>
  );
}
