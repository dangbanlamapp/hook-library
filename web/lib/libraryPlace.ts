"use client";

import { useSyncExternalStore } from "react";
import type { Kind } from "./library";

// Where you were in each collection when you opened an entry, so closing it brings you back there: the address
// (category and tag filters), the scroll position and how many tiles were showing. LibraryScreen saves and
// restores it; the entry's back link and the nav's "Library" return to it. In memory only: after a reload, or
// when an entry is opened from a link, there is no place and closing goes to the top of the collection.
export type Place = { href: string; y: number; shown: number; category: string | null };

const places: Partial<Record<Kind, Place>> = {};
const listeners = new Set<() => void>();
let returning: Kind | null = null;

export function savePlace(kind: Kind, place: Place) {
  places[kind] = place;
  returning = null;
  listeners.forEach((fn) => fn());
}

// Called by a link that goes back to the saved place, just before it navigates.
export function returnToPlace(kind: Kind) {
  returning = places[kind] ? kind : null;
}

// The place to restore, if a link asked for it. takePlace also marks it as done.
export function peekPlace(kind: Kind): Place | null {
  return returning === kind ? (places[kind] ?? null) : null;
}

export function takePlace(kind: Kind): Place | null {
  const place = peekPlace(kind);
  if (place) returning = null;
  return place;
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => void listeners.delete(fn);
}

export function usePlace(kind: Kind): Place | null {
  return useSyncExternalStore(subscribe, () => places[kind] ?? null, () => null);
}
