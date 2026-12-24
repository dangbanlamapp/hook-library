// The library's two collections, hooks and transitions. Each has its own address, switch segment and
// categories; they share the grid, tiles, detail sheet and saved state. Content: lib/content.ts (Sanity).

import { hookCategories, transitionCategories } from "./catalogue/categories";
import { objectives, type EntryContent, type EntryPhoto, type EntryVideo } from "./catalogue/types";

export type { EntryPhoto, EntryVideo };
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

// Tag filters: every kind of tag an entry can have besides its category, in the order the library shows them. The
// address holds each picked tag (?objective=educate&objective=sell&effort=easy). An entry must match every kind that
// has a pick, with any one of the tags picked in it.
export const tagFilters = ["objective", "industry", "effort", "setup", "camera", "pairs"] as const;
export type TagFilter = (typeof tagFilters)[number];
export type PickedTags = Partial<Record<TagFilter, string[]>>; // tag ids, as in the address

export const tagFilterLabel: Record<TagFilter, string> = {
  objective: "Goal", industry: "Industry", effort: "Effort", setup: "Setup", camera: "On camera", pairs: "Pairs with",
};

export const effortWord = { 1: "Easy", 2: "Medium", 3: "Hard" } as const;

// An entry's tags of one kind, by name. Transitions it pairs with are slugs.
function tagsOf(e: Entry, filter: TagFilter): readonly string[] {
  switch (filter) {
    case "objective": return e.objectives ?? [];
    case "industry": return e.industries ?? [];
    case "effort": return e.effort ? [effortWord[e.effort.level]] : [];
    case "setup": return e.effort?.notes ?? [];
    case "camera": return e.onCamera ?? [];
    case "pairs": return e.pairsWith ?? [];
  }
}

export type TagOption = { id: string; label: string };
export type TagGroup = { filter: TagFilter; options: TagOption[] };

// The tags the entries really use, so no filter leads nowhere. A kind nobody uses is left out.
// `pairNames`: the names of transitions, by slug.
export function tagGroups(entries: Entry[], pairNames: Record<string, string>): TagGroup[] {
  const fixed: Partial<Record<TagFilter, readonly string[]>> = { objective: objectives, effort: Object.values(effortWord) };
  return tagFilters.flatMap((filter) => {
    const byId = new Map(
      entries.flatMap((e) => tagsOf(e, filter)).map((t) => [slugify(t), filter === "pairs" ? (pairNames[t] ?? t) : t]),
    );
    const order = fixed[filter];
    const options = [...byId].map(([id, label]) => ({ id, label })).sort((a, b) =>
      order ? order.indexOf(a.label) - order.indexOf(b.label) : a.label.localeCompare(b.label, "en"));
    return options.length ? [{ filter, options }] : [];
  });
}

export function tagHref(kind: Kind, filter: TagFilter, value: string) {
  return libraryHref(kind, null, { [filter]: [slugify(value)] });
}

// The tags in the address. Unknown ones are ignored.
export function readTags(groups: TagGroup[], params: { getAll(name: string): string[] }): PickedTags {
  const picked: PickedTags = {};
  for (const { filter, options } of groups) {
    const asked = params.getAll(filter);
    const ids = options.map((o) => o.id).filter((id) => asked.includes(id));
    if (ids.length) picked[filter] = ids;
  }
  return picked;
}

// `except`: a kind of tag to leave out, to count what picking another tag of that kind would show.
export function hasTags(e: Entry, picked: PickedTags, except?: TagFilter) {
  return tagFilters.every((f) => {
    const ids = picked[f];
    return f === except || !ids?.length || tagsOf(e, f).some((t) => ids.includes(slugify(t)));
  });
}

export function hasTag(e: Entry, filter: TagFilter, id: string) {
  return hasTags(e, { [filter]: [id] });
}

// The library's address for a category and tags, so the filtered view can be shared.
export function libraryHref(kind: Kind, category: string | null, picked: PickedTags) {
  const q = new URLSearchParams();
  if (category) q.set("category", category);
  for (const f of tagFilters) for (const id of picked[f] ?? []) q.append(f, id);
  const s = q.toString();
  return s ? `${collections[kind].path}?${s}` : collections[kind].path;
}

export const PAGE_SIZE = 8;
export const MORE_STEP = 24;
