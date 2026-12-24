"use client";

import { useLayoutEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  collections, hasTag, hasTags, isCategory, kinds, libraryHref, MORE_STEP, PAGE_SIZE, readTags, tagGroups,
  type Entry, type Kind, type PickedTags, type TagFilter,
} from "@/lib/library";
import { peekPlace, restorePlace, savePlace } from "@/lib/libraryPlace";
import EntryTile from "./EntryTile";
import PauseButton from "./PauseButton";
import { PickedTagBar, TagMenu } from "./TagFilters";
import s from "./library.module.css";

// "All" or one of the collection's categories.
type Filter = string;

// "01 Library · All" (desktop) and "06 Library · Mobile" from design/hooked-design-system.figcraft. One screen per
// collection (/, /transitions): the collection switch, then the collection's own category filters and grid.
export default function LibraryScreen({ kind, entries, totals, pairNames }: {
  kind: Kind;
  entries: Entry[];
  totals: Record<Kind, number>; // entries in each collection, for the switch
  pairNames: Record<string, string>; // transition names by slug, for the "Pairs with" filter
}) {
  const c = collections[kind];
  const params = useSearchParams();
  const initial = params.get("category");
  const [filter, setFilter] = useState<Filter>(isCategory(kind, initial) ? initial : "All");
  // The tags picked in the menus, or by a detail page's pills. They narrow every category.
  const groups = useMemo(() => tagGroups(entries, pairNames), [entries, pairNames]);
  const [tags, setTags] = useState<PickedTags>(() => readTags(groups, params));
  const [shown, setShown] = useState(() => peekPlace(kind)?.shown ?? PAGE_SIZE);
  const [paused, setPaused] = useState(false);

  // Next keeps this page's state while an entry is open, so a link back with another filter ("See all", an
  // objective or industry pill) arrives as a new address, not a new page. Follow it.
  const query = params.toString();
  const [seenQuery, setSeenQuery] = useState(query);
  if (query !== seenQuery) {
    setSeenQuery(query);
    setFilter(isCategory(kind, initial) ? initial : "All");
    setTags(readTags(groups, params));
  }

  const tagged = useMemo(() => entries.filter((e) => hasTags(e, tags)), [entries, tags]);
  const counts = useMemo(() => {
    const n: Record<string, number> = { All: tagged.length };
    for (const e of tagged) n[e.category] = (n[e.category] ?? 0) + 1;
    return n;
  }, [tagged]);

  const category = filter === "All" ? null : filter;
  const list = filter === "All" ? tagged : tagged.filter((e) => e.category === filter);
  const anyTag = Object.values(tags).some((ids) => ids.length > 0);
  // How many entries a tag shows together with the category and the other kinds of tag picked.
  const countTag = (filter: TagFilter, id: string) =>
    entries.filter((e) => (category === null || e.category === category) && hasTags(e, tags, filter) && hasTag(e, filter, id)).length;
  const visible = list.slice(0, shown);
  const more = Math.min(MORE_STEP, list.length - visible.length);

  // Closing an entry comes back to where it was opened.
  // Next usually keeps this page (its filter and tiles) hidden behind the entry; if it was dropped, `shown` above
  // starts from the saved place instead.
  useLayoutEffect(() => restorePlace(kind), [kind]);

  function rememberPlace(e: MouseEvent) {
    const link = (e.target as Element).closest("a");
    if (!link) return;
    savePlace([kind], {
      screen: "library",
      href: libraryHref(kind, category, tags),
      entry: link.getAttribute("href"),
      y: window.scrollY,
      shown,
      category,
    });
  }

  // The button goes away with the last tiles, so the keyboard moves on to the first new one.
  const grid = useRef<HTMLUListElement>(null);
  function showMore() {
    flushSync(() => setShown((n) => n + MORE_STEP));
    grid.current?.children[visible.length]?.querySelector("a")?.focus({ preventScroll: true });
  }

  // Keeps the address in step so a filtered view can be linked to (the entry pages' back links and pills do).
  function show(f: Filter, picked: PickedTags) {
    setFilter(f);
    setTags(picked);
    setShown(PAGE_SIZE);
    window.history.replaceState(null, "", libraryHref(kind, f === "All" ? null : f, picked));
  }

  function toggleTag(f: TagFilter, id: string) {
    const ids = tags[f] ?? [];
    show(filter, { ...tags, [f]: ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id] });
  }

  const pause = <PauseButton paused={paused} onToggle={() => setPaused((p) => !p)} />;

  return (
    // The ink ground and the top nav come from app/(library)/layout.tsx.
    <div className={s.screen}>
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
          <span className={s.filterLabel} aria-hidden="true">Category</span>
          <div className={s.filters} role="group" aria-label="Filter by category">
            {["All", ...c.categories].map((f) => (
              <button
                key={f}
                type="button"
                className={f === filter ? `${s.filter} ${s.filterOn}` : s.filter}
                aria-pressed={f === filter}
                onClick={() => show(f, tags)}
              >
                {f === filter && <span className={s.dot} aria-hidden="true" />}
                {f}
                <span className={s.filterCount}>{counts[f] ?? 0}</span>
              </button>
            ))}
          </div>
          <div className={s.pauseDesktop}>{pause}</div>
        </div>

        {groups.length > 0 && (
          <div className={s.tagMenus} role="group" aria-label="Filter by tag">
            <span className={s.filterLabel} aria-hidden="true">Tags</span>
            {groups.map((g) => (
              <TagMenu
                key={g.filter}
                group={g}
                picked={tags[g.filter] ?? []}
                count={(id) => countTag(g.filter, id)}
                onToggle={(id) => toggleTag(g.filter, id)}
              />
            ))}
          </div>
        )}

        {anyTag && (
          <PickedTagBar
            groups={groups}
            picked={tags}
            total={`${list.length} ${list.length === 1 ? c.singular : c.plural}`}
            onRemove={toggleTag}
            onClear={() => show(filter, {})}
          />
        )}

        <div className={s.gridMeta}>
          <span>{list.length} {list.length === 1 ? c.singular : c.plural}</span>
          {pause}
        </div>

        <ul ref={grid} className={s.grid} onClickCapture={rememberPlace}>
          {visible.map((h) => (
            <li key={h.slug}>
              <EntryTile entry={h} paused={paused} />
            </li>
          ))}
        </ul>

        {list.length === 0 && anyTag && (
          <p className={s.empty}>
            No {category ? `${category} ` : ""}{c.plural} have these tags yet.{" "}
            {category && tagged.length > 0
              ? <button type="button" onClick={() => show("All", tags)}>Show them in all categories</button>
              : <button type="button" onClick={() => show(filter, {})}>Clear the tags</button>}
          </p>
        )}

        <div className={s.loadMore}>
          {more > 0 && (
            <button type="button" className={s.moreBtn} onClick={showMore}>
              Show {more} more
            </button>
          )}
          <p className={s.progress} aria-live="polite">{visible.length} of {list.length}</p>
        </div>
      </main>
    </div>
  );
}

