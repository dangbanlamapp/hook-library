// The library's two collections, hooks and transitions. Each has its own address, switch segment and
// categories; they share the grid, tiles, detail sheet and saved state. Content: lib/content.ts (Sanity).

import { hookCategories, transitionCategories } from "./catalogue/categories";
import type { EntryContent, EntryVideo } from "./catalogue/types";

export type { EntryVideo };
export const kinds = ["hook", "transition"] as const;
export type Kind = (typeof kinds)[number];

export const platforms = "Reels, TikTok, Shorts";

export type Entry = Omit<EntryContent, "howIntro"> & {
  kind: Kind;
  slug: string;
  howIntro: string;
};

export type Collection = {
  kind: Kind;
  path: string; // the collection's page: "/" for hooks (the front page), "/transitions"
  entryPath: string; // "/hooks": the folder its entries live under
  label: string; // "Hooks": nav item and back link
  singular: string; // "hook"
  plural: string; // "hooks"
  categories: readonly string[];
  atLabel: string; // "Lands at": read before the time
  blurb: string; // "The first 3 seconds": the line under the name in the collection switch
  metaDescription: string;
};

export const collections: Record<Kind, Collection> = {
  hook: {
    kind: "hook",
    path: "/",
    entryPath: "/hooks",
    label: "Hooks",
    singular: "hook",
    plural: "hooks",
    categories: hookCategories,
    atLabel: "Lands at",
    blurb: "The first 3 seconds",
    metaDescription:
      "Proven video openings for Reels, TikTok and Shorts. Watch each one, then learn why it works, when to use it and how to make your own.",
  },
  transition: {
    kind: "transition",
    path: "/transitions",
    entryPath: "/transitions",
    label: "Transitions",
    singular: "transition",
    plural: "transitions",
    categories: transitionCategories,
    atLabel: "Cuts at",
    blurb: "Between the shots",
    metaDescription:
      "Video transitions for Reels, TikTok and Shorts. Watch each one, then learn why it works, when to use it and how to film and edit it.",
  },
};

function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function defaultIntro(steps: string[]) {
  const film = steps.filter((s) => s.startsWith("Film")).length;
  const edit = steps.length - film;
  const n = ["no", "one", "two", "three", "four", "five", "six"];
  return `${n[film] ?? film} steps to film, ${n[edit] ?? edit} to edit.`
    .replace(/^./, (c) => c.toUpperCase())
    .replace(/\bone steps\b/, "one step");
}

export function entryHref(e: Entry) {
  return `${collections[e.kind].entryPath}/${e.slug}`;
}

// Saved state is keyed per kind, so a hook and a transition can share a slug.
export function savedKey(e: Pick<Entry, "kind" | "slug">) {
  return `${e.kind}:${e.slug}`;
}

// The nav's Collection tab: everything saved, or only one kind.
export const savedPath = "/collection";
export function savedHref(kind: Kind | null) {
  return kind ? `${savedPath}?kind=${kind}` : savedPath;
}

export function isCategory(kind: Kind, v: string | null | undefined): v is string {
  return !!v && collections[kind].categories.includes(v);
}

export function categoryHref(kind: Kind, category: string) {
  return `${collections[kind].path}?category=${encodeURIComponent(category)}`;
}

// Tag filters: the pills on a detail page open the library filtered by one objective or industry
// (?objective=educate, ?industry=food-drink). They combine with the category filter.
export const tagFilters = ["objective", "industry"] as const;
export type TagFilter = (typeof tagFilters)[number];
export type ActiveTag = { filter: TagFilter; value: string };

export const tagFilterLabel: Record<TagFilter, string> = { objective: "Goal", industry: "Industry" };

function tagsOf(e: Entry, filter: TagFilter): readonly string[] {
  return (filter === "objective" ? e.objectives : e.industries) ?? [];
}

export function tagHref(kind: Kind, filter: TagFilter, value: string) {
  return `${collections[kind].path}?${filter}=${slugify(value)}`;
}

// The tag in the address, matched back to its name ("food-drink" → "Food & drink"). Unknown values are ignored.
export function readTag(entries: Entry[], params: { get(name: string): string | null }): ActiveTag | null {
  for (const filter of tagFilters) {
    const slug = params.get(filter);
    if (!slug) continue;
    for (const e of entries) {
      const value = tagsOf(e, filter).find((t) => slugify(t) === slug);
      if (value) return { filter, value };
    }
  }
  return null;
}

export function hasTag(e: Entry, tag: ActiveTag | null) {
  return !tag || tagsOf(e, tag.filter).includes(tag.value);
}

// The library's address for a category and tag, so the filtered view can be shared.
export function libraryHref(kind: Kind, category: string | null, tag: ActiveTag | null) {
  const q = new URLSearchParams();
  if (category) q.set("category", category);
  if (tag) q.set(tag.filter, slugify(tag.value));
  const s = q.toString();
  return s ? `${collections[kind].path}?${s}` : collections[kind].path;
}

export const PAGE_SIZE = 8;
export const MORE_STEP = 24;
