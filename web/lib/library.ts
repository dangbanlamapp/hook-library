// The library's two collections, hooks and transitions. Each has its own address, nav item, masthead and
// categories; they share the grid, tiles, detail sheet and saved state. Data: lib/catalogue/.

import { hookCategories, hookDrafts } from "./catalogue/hooks";
import { transitionCategories, transitionDrafts } from "./catalogue/transitions";
import type { Draft, EntryVideo } from "./catalogue/types";

export type { EntryVideo };
export const kinds = ["hook", "transition"] as const;
export type Kind = (typeof kinds)[number];

export const platforms = "Reels, TikTok, Shorts";

export type Entry = Omit<Draft, "howIntro"> & {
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
  titleLines: [string, string]; // the masthead heading: a white line, then a muted one
  countLine: (n: number) => string;
  lead: string;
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
    titleLines: ["Hooks that stop", "the scroll."],
    countLine: (n) => `${n} hooks, each marked where it lands`,
    lead:
      "Proven video openings for Reels, TikTok and Shorts. Watch each one, then learn why it works, when to use it and how to make your own.",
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
    titleLines: ["Transitions that", "keep them watching."],
    countLine: (n) => `${n} transitions, each marked where it cuts`,
    lead:
      "Cuts and moves that carry a viewer from one shot to the next. Watch each one, then learn why it works, when to use it and how to make your own.",
    metaDescription:
      "Video transitions for Reels, TikTok and Shorts. Watch each one, then learn why it works, when to use it and how to film and edit it.",
  },
};

function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function defaultIntro(steps: string[]) {
  const film = steps.filter((s) => s.startsWith("Film")).length;
  const edit = steps.length - film;
  const n = ["no", "one", "two", "three", "four", "five", "six"];
  return `${n[film] ?? film} steps to film, ${n[edit] ?? edit} to edit.`
    .replace(/^./, (c) => c.toUpperCase())
    .replace(/\bone steps\b/, "one step");
}

function build(kind: Kind, drafts: Draft[]): Entry[] {
  return drafts.map((d) => ({ ...d, kind, slug: slugify(d.name), howIntro: d.howIntro ?? defaultIntro(d.steps ?? []) }));
}

const all: Record<Kind, Entry[]> = {
  hook: build("hook", hookDrafts),
  transition: build("transition", transitionDrafts),
};

export function entriesOf(kind: Kind) {
  return all[kind];
}

export function getEntry(kind: Kind, slug: string) {
  return all[kind].find((e) => e.slug === slug);
}

export function entryHref(e: Entry) {
  return `${collections[e.kind].entryPath}/${e.slug}`;
}

// Saved state is keyed per kind, so a hook and a transition can share a slug.
export function savedKey(e: Pick<Entry, "kind" | "slug">) {
  return `${e.kind}:${e.slug}`;
}

export function allEntries() {
  return kinds.flatMap((k) => all[k]);
}

export function moreLikeThis(e: Entry, n = 4) {
  return all[e.kind].filter((x) => x.category === e.category && x.slug !== e.slug).slice(0, n);
}

export function countIn(kind: Kind, category: string) {
  return all[kind].filter((e) => e.category === category).length;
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

export const tagFilterLabel: Record<TagFilter, string> = { objective: "Objective", industry: "Industry" };

function tagsOf(e: Entry, filter: TagFilter): readonly string[] {
  return (filter === "objective" ? e.objectives : e.industries) ?? [];
}

export function tagHref(kind: Kind, filter: TagFilter, value: string) {
  return `${collections[kind].path}?${filter}=${slugify(value)}`;
}

// The tag in the address, matched back to its name ("food-drink" → "Food & drink"). Unknown values are ignored.
export function readTag(kind: Kind, params: { get(name: string): string | null }): ActiveTag | null {
  for (const filter of tagFilters) {
    const slug = params.get(filter);
    if (!slug) continue;
    for (const e of all[kind]) {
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

export function transitionsNamed(names: string[] = []) {
  return names.map((n) => all.transition.find((e) => e.name === n)).filter((e): e is Entry => !!e);
}

export const PAGE_SIZE = 8;
export const MORE_STEP = 24;
