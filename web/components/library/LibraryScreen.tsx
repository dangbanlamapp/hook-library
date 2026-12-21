"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  collections, entriesOf, hasTag, isCategory, kinds, libraryHref, MORE_STEP, PAGE_SIZE, readTag, tagFilterLabel,
  type ActiveTag, type Kind,
} from "@/lib/library";
import EntryTile from "./EntryTile";
import s from "./library.module.css";

// "All" or one of the collection's categories.
type Filter = string;

// "01 Library · All" (desktop) and "06 Library · Mobile" from design/hooked-design-system.figcraft. One screen per
// collection (/, /transitions): the masthead and the category filters are the collection's own.
export default function LibraryScreen({ kind }: { kind: Kind }) {
  const c = collections[kind];
  const entries = entriesOf(kind);
  const params = useSearchParams();
  const initial = params.get("category");
  const [filter, setFilter] = useState<Filter>(isCategory(kind, initial) ? initial : "All");
  // An objective or industry from a detail page's pills (?objective=, ?industry=). It narrows every category.
  const [tag, setTag] = useState<ActiveTag | null>(() => readTag(kind, params));
  const [shown, setShown] = useState(PAGE_SIZE);
  const [paused, setPaused] = useState(false);

  const tagged = useMemo(() => entries.filter((e) => hasTag(e, tag)), [entries, tag]);
  const counts = useMemo(() => {
    const n: Record<string, number> = { All: tagged.length };
    for (const e of tagged) n[e.category] = (n[e.category] ?? 0) + 1;
    return n;
  }, [tagged]);

  const list = filter === "All" ? tagged : tagged.filter((e) => e.category === filter);
  const visible = list.slice(0, shown);
  const more = Math.min(MORE_STEP, list.length - visible.length);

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
        {/* "B · Segmented switch above the headline" (design/hooked-design-system.figcraft, page "Collection
            switcher"). Each segment links to its collection; the current one is white with the red dot. */}
        <nav className={s.switch} aria-label="Collections">
          {kinds.map((k) => {
            const on = k === kind;
            const n = entriesOf(k).length;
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
        <div className={s.hero}>
          <h1 className={s.title}>
            {c.titleLines[0]}
            <br />
            <span className={s.titleMuted}>{c.titleLines[1]}</span>
          </h1>
          <div className={s.intro}>
            <p className={s.count}><span className={s.dot} aria-hidden="true" />{c.countLine(entries.length)}</p>
            <p className={s.lead}>{c.lead}</p>
          </div>
        </div>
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

        <ul className={s.grid}>
          {visible.map((h) => (
            <li key={h.name}>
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

