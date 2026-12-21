"use client";

import { useCallback, useSyncExternalStore } from "react";
import { allEntries, savedKey } from "@/lib/library";

// Which hooks and transitions the visitor has saved, keyed by savedKey() ("hook:<slug>", "transition:<slug>").
// Starts from the catalogue's defaults; the visitor's own choices are kept in localStorage, so tiles and the
// detail page agree across pages.
const KEY = "hooked:saved";
const listeners = new Set<() => void>();
const defaults: Record<string, boolean> = Object.fromEntries(allEntries().map((e) => [savedKey(e), !!e.saved]));

let cache: Record<string, boolean> | null = null;

function read(): Record<string, boolean> {
  if (cache) return cache;
  let own: Record<string, boolean> = {};
  try {
    own = JSON.parse(localStorage.getItem(KEY) ?? "{}");
    // Before transitions, keys were bare hook slugs.
    own = Object.fromEntries(Object.entries(own).map(([k, v]) => [k.includes(":") ? k : `hook:${k}`, v]));
  } catch {}
  cache = { ...defaults, ...own };
  return cache;
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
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

export function useSaved(id: string): [boolean, () => void] {
  const saved = useSyncExternalStore(
    subscribe,
    () => read()[id] ?? false,
    () => defaults[id] ?? false,
  );
  const toggle = useCallback(() => {
    const next = { ...read(), [id]: !read()[id] };
    cache = next;
    try {
      const own = Object.fromEntries(Object.entries(next).filter(([k, v]) => v !== defaults[k]));
      localStorage.setItem(KEY, JSON.stringify(own));
    } catch {}
    listeners.forEach((l) => l());
  }, [id]);
  return [saved, toggle];
}
