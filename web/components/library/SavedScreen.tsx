"use client";

import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { collections, kinds, savedHref, savedKey, type Entry, type Kind } from "@/lib/library";
import { restorePlace, savePlace } from "@/lib/libraryPlace";
import { restoreSaved, useSavedKeys } from "@/lib/saved";
import EntryTile from "./EntryTile";
import PauseButton from "./PauseButton";
import s from "./library.module.css";

// The nav's Collection tab (/collection): the hooks and transitions saved in this browser, last saved first.
// Unsaving one takes it out of the grid, with an Undo that stays until you dismiss it or leave. The filter is kept in the address (?kind=hook).
export default function SavedScreen({ entries }: { entries: Entry[] }) {
  const param = useSearchParams().get("kind");
  const asked = kinds.find((k) => k === param) ?? null;
  const [filter, setFilter] = useState(asked);
  // Next keeps this page's state while an entry is open: follow a new address, as LibraryScreen does.
  const [seen, setSeen] = useState(asked);
  if (asked !== seen) {
    setSeen(asked);
    setFilter(asked);
  }
  const [paused, setPaused] = useState(false);

  const keys = useSavedKeys();
  const byKey = new Map(entries.map((e) => [savedKey(e), e]));
  // A saved entry that is no longer published is skipped.
  const saved = (keys ?? []).map((k) => byKey.get(k)).filter((e): e is Entry => !!e);
  const ofKind = (k: Kind | null) => (k ? saved.filter((e) => e.kind === k) : saved);
  const list = ofKind(filter);

  // Closing an entry comes back to where it was opened, like the library.
  useLayoutEffect(() => restorePlace(...kinds), []);

  // The entry just unsaved, and where it was: in everything saved, and in the grid.
  const [removed, setRemoved] = useState<{ id: string; name: string; index: number; tile: number } | null>(null);
  useEffect(() => () => setRemoved(null), []);

  // Unsaving and Undo both remove the button you pressed. The keyboard moves to the bookmark of the tile that took
  // its place, or came back; with no tiles left, to Undo.
  const grid = useRef<HTMLUListElement>(null);
  const undoButton = useRef<HTMLButtonElement>(null);
  const focusTile = useRef<number | null>(null);
  useEffect(() => {
    if (focusTile.current === null) return;
    const tiles = grid.current?.children;
    const tile = tiles?.[Math.min(focusTile.current, tiles.length - 1)];
    focusTile.current = null;
    (tile?.querySelector("button") ?? undoButton.current)?.focus({ preventScroll: true });
  }, [keys]);

  function unsaved(e: Entry) {
    const id = savedKey(e);
    focusTile.current = list.indexOf(e);
    setRemoved({ id, name: e.name, index: (keys ?? []).indexOf(id), tile: list.indexOf(e) });
  }

  function undo() {
    if (!removed) return;
    focusTile.current = removed.tile;
    restoreSaved(removed.id, removed.index);
    setRemoved(null);
  }

  function pick(k: Kind | null) {
    setFilter(k);
    window.history.replaceState(null, "", savedHref(k));
  }

  function rememberPlace(e: MouseEvent) {
    const link = (e.target as Element).closest("a");
    if (!link) return;
    // For both kinds, so a transition opened from a saved hook's page also closes back to here.
    savePlace(kinds, {
      screen: "saved",
      href: savedHref(filter),
      entry: link.getAttribute("href"),
      y: window.scrollY,
      category: null,
    });
  }

  const pause = <PauseButton paused={paused} onToggle={() => setPaused((p) => !p)} />;

  return (
    <div className={s.screen}>
      <header className={s.masthead}>
        <h1 className={s.visuallyHidden}>Collection</h1>
      </header>

      <main className={s.sheet}>
        <div className={s.filterBar}>
          <div className={s.filters} role="group" aria-label="Filter by type">
            {[null, ...kinds].map((k) => (
              <button
                key={k ?? "all"}
                type="button"
                className={k === filter ? `${s.filter} ${s.filterOn}` : s.filter}
                aria-pressed={k === filter}
                onClick={() => pick(k)}
              >
                {k === filter && <span className={s.dot} aria-hidden="true" />}
                {k ? collections[k].label : "All"}
                {keys && <span className={s.filterCount}>{ofKind(k).length}</span>}
              </button>
            ))}
          </div>
          {list.length > 0 && <div className={s.pauseDesktop}>{pause}</div>}
        </div>

        <ul ref={grid} className={s.grid} onClickCapture={rememberPlace}>
          {list.map((e) => (
            <li key={savedKey(e)}>
              <EntryTile
                entry={e}
                paused={paused}
                onUnsave={() => unsaved(e)}
              />
            </li>
          ))}
        </ul>

        {keys && list.length === 0 && (
          <p className={s.empty}>
            No saved {filter ? collections[filter].plural : "videos"} yet. Click the bookmark on a clip to save it here.{" "}
            <Link href={collections[filter ?? "hook"].path}>Browse {collections[filter ?? "hook"].plural}</Link>
          </p>
        )}

        {/* Always in the page, so screen readers announce what appears in it. */}
        <div className={s.undo} role="status">
          {removed && (
            <p>
              <span>Removed “{removed.name}”</span>
              <button ref={undoButton} type="button" onClick={undo}>Undo</button>
              <button type="button" className={s.dismiss} onClick={() => setRemoved(null)} aria-label="Dismiss">
                <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3L3 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
              </button>
            </p>
          )}
        </div>
      </main>
    </div>
  );
}
