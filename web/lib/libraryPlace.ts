"use client";

import { useSyncExternalStore } from "react";
import { kinds, type Kind } from "./library";

// Where you were when you opened an entry, so closing it brings you back there: the address (with its filters), the
// scroll position and how many tiles were showing. The library (LibraryScreen) and the Collection tab (SavedScreen)
// save and restore it; the entry's back link and the nav's tab return to it. In memory only: after a reload, or
// when an entry is opened from a link, there is no place and closing goes to the top of the collection.
export type Place = {
  screen: "library" | "saved";
  href: string;
  entry: string | null; // the address of the entry you opened: its tile gets the keyboard focus back
  y: number;
  shown?: number; // the library only: the Collection tab shows every tile
  category: string | null;
};

const places: Partial<Record<Kind, Place>> = {};
const listeners = new Set<() => void>();
let returning: Kind | null = null;
let restoringFocus = false;

// `forKinds`: the kinds of entry that close back to this place.
export function savePlace(forKinds: readonly Kind[], place: Place) {
  for (const k of kinds) {
    if (forKinds.includes(k)) places[k] = place;
    // You have left the Collection tab, so the other kind no longer closes back to it.
    else if (places[k]?.screen === "saved") delete places[k];
  }
  returning = null;
  listeners.forEach((fn) => fn());
}

// Called by a link that goes back to the saved place, just before it navigates.
export function returnToPlace(kind: Kind) {
  returning = places[kind] ? kind : null;
}

// The place to restore, if a link asked for it. restorePlace also marks it as done.
export function peekPlace(kind: Kind): Place | null {
  return returning === kind ? (places[kind] ?? null) : null;
}

// Scrolls back to the place, if a link asked for one of these kinds. Call it before paint (useLayoutEffect), so the
// sheet drops to reveal that spot.
export function restorePlace(...forKinds: Kind[]) {
  const place = forKinds.map(peekPlace).find((p) => p);
  if (!place) return;
  returning = null;
  window.scrollTo({ top: place.y, behavior: "instant" });
  restoringFocus = true;
  // Other screens can still be in the page, hidden: take the tile that shows.
  [...document.querySelectorAll<HTMLAnchorElement>("main a")]
    .find((a) => a.getAttribute("href") === place.entry && a.checkVisibility())
    ?.focus({ preventScroll: true });
  restoringFocus = false;
  // The nav may be off screen again; then it slides away with the sheet (app/styles/transitions.css).
  const nav = document.querySelector("[data-library-topbar]");
  document.documentElement.toggleAttribute("data-nav-away", !!nav && nav.getBoundingClientRect().bottom <= 0);
}

// True while restorePlace gives a tile its focus back: it should not start playing for that (EntryTile).
export function isRestoringFocus() {
  return restoringFocus;
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => void listeners.delete(fn);
}

export function usePlace(kind: Kind): Place | null {
  return useSyncExternalStore(subscribe, () => places[kind] ?? null, () => null);
}
