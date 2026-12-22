"use client";

import { useLayoutEffect, useMemo, useState, type MouseEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  collections, hasTag, isCategory, kinds, libraryHref, MORE_STEP, PAGE_SIZE, readTag, tagFilterLabel,
  type ActiveTag, type Entry, type Kind,
} from "@/lib/library";
import { peekPlace, savePlace, takePlace } from "@/lib/libraryPlace";
import EntryTile from "./EntryTile";
import s from "./library.module.css";

// "All" or one of the collection's categories.
type Filter = string;

// "01 Library · All" (desktop) and "06 Library · Mobile" from design/hooked-design-system.figcraft. One screen per
// collection (/, /transitions): the collection switch, then the collection's own category filters and grid.
export default function LibraryScreen({ kind, entries, totals }: {
  kind: Kind;
  entries: Entry[];
  totals: Record<Kind, number>; // entries in each collection, for the switch
}) {
  const c = collections[kind];
  const params = useSearchParams();
  const initial = params.get("category");
  const [filter, setFilter] = useState<Filter>(isCategory(kind, initial) ? initial : "All");
  // An objective or industry from a detail page's pills (?objective=, ?industry=). It narrows every category.
  const [tag, setTag] = useState<ActiveTag | null>(() => readTag(entries, params));
  const [shown, setShown] = useState(() => peekPlace(kind)?.shown ?? PAGE_SIZE);
  const [paused, setPaused] = useState(false);

  // Next keeps this page's state while an entry is open, so a link back with another filter ("See all", an
  // objective or industry pill) arrives as a new address, not a new page. Follow it.
  const query = params.toString();
  const [seenQuery, setSeenQuery] = useState(query);
  if (query !== seenQuery) {
    setSeenQuery(query);
    setFilter(isCategory(kind, initial) ? initial : "All");
    setTag(readTag(entries, params));
  }

  const tagged = useMemo(() => entries.filter((e) => hasTag(e, tag)), [entries, tag]);
  const counts = useMemo(() => {
    const n: Record<string, number> = { All: tagged.length };
    for (const e of tagged) n[e.category] = (n[e.category] ?? 0) + 1;
    return n;
  }, [tagged]);

  const list = filter === "All" ? tagged : tagged.filter((e) => e.category === filter);
  const visible = list.slice(0, shown);
  const more = Math.min(MORE_STEP, list.length - visible.length);

  // Closing an entry comes back to where it was opened. Before paint, so the sheet drops to reveal that spot.
  // Next usually keeps this page (its filter and tiles) hidden behind the entry; if it was dropped, `shown` above
  // starts from the saved place instead.
  useLayoutEffect(() => {
    const place = takePlace(kind);
    if (!place) return;
    window.scrollTo({ top: place.y, behavior: "instant" });
    // The nav may be off screen again; then it slides away with the sheet (app/styles/transitions.css).
    const nav = document.querySelector("[data-library-topbar]");
    document.documentElement.toggleAttribute("data-nav-away", !!nav && nav.getBoundingClientRect().bottom <= 0);
  }, [kind]);

  function rememberPlace(e: MouseEvent) {
    if (!(e.target as Element).closest("a")) return;
    savePlace(kind, {
      href: libraryHref(kind, filter === "All" ? null : filter, tag),
      y: window.scrollY,
      shown,
      category: filter === "All" ? null : filter,
    });
  }

  function pick(f: Filter) {
    setFilter(f);
    setShown(PAGE_SIZE);
    // Keep the address in step so a filtered view can be linked to (the entry pages' back links and pills do).
    window.history.replaceState(null, "", libraryHref(kind, f === "All" ? null : f, tag));
  }

  function clearTag() {
    setTag(null);
    setShown(PAGE_SIZE);
    window.history.replaceState(null, "", libraryHref(kind, filter === "All" ? null : filter, null));
  }

  const pause = (
    <button type="button" className={s.pause} aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
      {paused ? (
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 5.5v9l7-4.5z" fill="currentColor" /></svg>
      ) : (
        <svg viewBox="0 0 20 20" aria-hidden="true"><rect x="6" y="4.5" width="1.5" height="11" fill="currentColor" /><rect x="12.5" y="4.5" width="1.5" height="11" fill="currentColor" /></svg>
      )}
      {paused ? "Play previews" : "Pause previews"}
    </button>
  );

  return (
    // The ink ground and the top nav come from app/(library)/layout.tsx.
    <div>
      <header className={s.masthead}>
        {/* An internal tool: no visible heading, but screen readers still get the page's name. */}
        <h1 className={s.visuallyHidden}>{c.label}</h1>
        {/* The segmented switch (design/hooked-design-system.figcraft, page "Collection
            switcher"). Each segment links to its collection; the current one is white with the red dot. */}
        <nav className={s.switch} aria-label="Collections">
          {kinds.map((k) => {
            const on = k === kind;
            const n = totals[k];
            return (
              <Link
                key={k}
                href={collections[k].path}
                className={s.segment}
                aria-current={on ? "page" : undefined}
                aria-label={`${collections[k].label}: ${collections[k].blurb}, ${n} ${collections[k].plural}`}
              >
                <span className={s.segmentDot} aria-hidden="true" />
                <span className={s.segmentText}>
                  <span className={s.segmentName}>{collections[k].label}</span>
                  <span className={s.segmentSub}>
                    {/* phones drop the blurb and name the count instead: "20 hooks" */}
                    <span className={s.segmentBlurb}>{collections[k].blurb} · </span>
                    {n}
                    <span className={s.segmentNoun}> {collections[k].plural}</span>
                  </span>
                </span>
              </Link>
            );
          })}
        </nav>
      </header>

      <main className={s.sheet}>
        <div className={s.filterBar}>
          <div className={s.filters} role="group" aria-label="Filter by category">
            {["All", ...c.categories].map((f) => (
              <button
                key={f}
                type="button"
                className={f === filter ? `${s.filter} ${s.filterOn}` : s.filter}
                aria-pressed={f === filter}
                onClick={() => pick(f)}
              >
                {f === filter && <span className={s.dot} aria-hidden="true" />}
                {f}
                <span className={s.filterCount}>{counts[f] ?? 0}</span>
              </button>
            ))}
          </div>
          <div className={s.pauseDesktop}>{pause}</div>
        </div>

        {tag && (
          <div className={s.tagBar}>
            <span className={s.tagBarLabel}>{tagFilterLabel[tag.filter]}</span>
            <button type="button" className={`${s.filter} ${s.filterOn}`} onClick={clearTag} aria-label={`Clear ${tagFilterLabel[tag.filter].toLowerCase()} filter: ${tag.value}`}>
              <span className={s.dot} aria-hidden="true" />
              {tag.value}
              <svg className={s.tagClear} viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3L3 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
            </button>
            <span className={s.tagBarCount}>{tagged.length} {tagged.length === 1 ? c.singular : c.plural}</span>
          </div>
        )}

        <div className={s.gridMeta}>
          <span>{list.length} {list.length === 1 ? c.singular : c.plural}</span>
          {pause}
        </div>

        <ul className={s.grid} onClickCapture={rememberPlace}>
          {visible.map((h) => (
            <li key={h.slug}>
              <EntryTile entry={h} paused={paused} />
            </li>
          ))}
        </ul>

        {list.length === 0 && tag && (
          <p className={s.empty}>
            No {filter === "All" ? "" : `${filter.toLowerCase()} `}{c.plural} for {tag?.value} yet.{" "}
            <button type="button" onClick={() => pick("All")}>Show all {tag?.value} {c.plural}</button>
          </p>
        )}

        <div className={s.loadMore}>
          {more > 0 && (
            <button type="button" className={s.moreBtn} onClick={() => setShown((n) => n + MORE_STEP)}>
              Show {more} more
            </button>
          )}
          <p className={s.progress} aria-live="polite">{visible.length} of {list.length}</p>
        </div>
      </main>
    </div>
  );
}

