"use client";

import { useCallback, useSyncExternalStore } from "react";

// Which hooks and transitions the visitor has saved, as savedKey()s ("hook:<slug>", "transition:<slug>"), newest
// first. Kept in localStorage, so tiles, the detail page and the Collection tab agree across pages and tabs.
const KEY = "hooked:saved";
const listeners = new Set<() => void>();

let cache: readonly string[] | null = null;

// Stored as { "<key>": true }, oldest first.
function read(): readonly string[] {
  if (cache) return cache;
  let own: Record<string, boolean> = {};
  try {
    own = JSON.parse(localStorage.getItem(KEY) ?? "{}") ?? {};
  } catch {}
  cache = Object.entries(own)
    .filter(([, on]) => on)
    // Before transitions, keys were bare hook slugs.
    .map(([k]) => (k.includes(":") ? k : `hook:${k}`))
    .reverse();
  return cache;
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY || e.key === null) {
      cache = null;
      fn();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("storage", onStorage);
  };
}

function write(next: readonly string[]) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(Object.fromEntries([...next].reverse().map((k) => [k, true]))));
  } catch {}
  listeners.forEach((l) => l());
}

// Undoes an unsave: puts the entry back where it was in the list.
export function restoreSaved(id: string, index: number) {
  const now = read();
  if (!now.includes(id)) write(now.toSpliced(index, 0, id));
}

export function useSaved(id: string): [boolean, () => void] {
  const saved = useSyncExternalStore(subscribe, () => read().includes(id), () => false);
  const toggle = useCallback(() => {
    const now = read();
    write(now.includes(id) ? now.filter((k) => k !== id) : [id, ...now]);
  }, [id]);
  return [saved, toggle];
}

// Every saved key, newest first. Null on the server, which can't know them.
export function useSavedKeys(): readonly string[] | null {
  return useSyncExternalStore<readonly string[] | null>(subscribe, read, () => null);
}
