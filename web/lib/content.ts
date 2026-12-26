import "server-only";
import { cacheLife } from "next/cache";
import { draftMode } from "next/headers";
import { draftClient } from "./drafts";
import { defaultIntro, type Entry, type Kind } from "./library";

// Reads the library from Sanity: published hooks and transitions, newest first. Editors change them in studio/.
// The project ID and dataset match studio/project.ts; the dataset is public, so no token is needed.
// Not the CDN address (apicdn), which can lag behind an edit.
const ENDPOINT = "https://lezfin41.api.sanity.io/v2026-02-01/data/query/production";

const inOrder = "order(coalesce(order, 9999), lower(name))";

const QUERY = `{
"hookCategories": *[_type == "hookCategory"] | ${inOrder}.name,
"transitionCategories": *[_type == "transitionCategory"] | ${inOrder}.name,
"goals": *[_type == "goal"] | ${inOrder}.name,
"entries": *[_type in ["hook", "transition"] && defined(slug.current)] | order(_createdAt desc) {
  "kind": _type, "slug": slug.current, name, at, why, when, howIntro, steps,
  storyboard[]{ title, from, to, say, onScreen, film, edit, sketch, caption, lands },
  "category": category->name, "categoryColor": category->color,
  "objectives": objectives[]->name, "industries": industries[]->name, "onCamera": onCamera[]->name, effort{ level, notes },
  "pairsWith": pairsWith[]->slug.current,
  "video": video.asset->{ "src": url },
  "preview": preview.asset->{ "src": url },
  "still": still.asset->{ url, "width": metadata.dimensions.width, "height": metadata.dimensions.height },
  "photo": photo.asset->{ url, "width": metadata.dimensions.width, "height": metadata.dimensions.height }
}}`;

// Sanity sends empty fields as null. The pages expect them, and empty lists, to be missing.
function dropEmpty(value: unknown): unknown {
  if (Array.isArray(value)) {
    const items = value.map(dropEmpty).filter((v) => v !== undefined);
    return items.length ? items : undefined;
  }
  if (value && typeof value === "object") {
    const fields = Object.entries(value).map(([k, v]) => [k, dropEmpty(v)]).filter(([, v]) => v !== undefined);
    return fields.length ? Object.fromEntries(fields) : undefined;
  }
  return value === null || value === "" ? undefined : value;
}

function toEntry(raw: unknown): Entry {
  const e = dropEmpty(raw) as Entry;
  return {
    ...e,
    at: e.at ?? "0:00.0", // only a draft can be without a time
    howIntro: e.howIntro ?? defaultIntro(e.steps ?? []),
    effort: e.effort?.level ? { level: e.effort.level, notes: e.effort.notes ?? [] } : undefined,
  };
}

// Cached, and refreshed in the background when a page is opened: after publishing, an edit shows on the second or
// third reload. If Sanity is down, the pages keep the last content they had.
type Library = Record<Kind, Entry[]> & { categories: Record<Kind, string[]>; goals: string[] };
type Result = { hookCategories: string[]; transitionCategories: string[]; goals: string[]; entries: unknown[] };

async function fetchPublished(): Promise<Result> {
  const res = await fetch(`${ENDPOINT}?query=${encodeURIComponent(QUERY)}&perspective=published`);
  if (!res.ok) throw new Error(`Sanity answered ${res.status}: ${await res.text()}`);
  return ((await res.json()) as { result: Result }).result;
}

// In draft mode (the Studio's Preview tool) Next runs this again on every request and keeps nothing in the cache, so
// drafts never reach other visitors.
async function loadLibrary(): Promise<Library> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 1, expire: 86400 });
  const { isEnabled } = await draftMode();
  const result = isEnabled ? await draftClient.fetch<Result>(QUERY) : await fetchPublished();
  // An entry without a category can't be shown. The Studio doesn't let one be published.
  const entries = result.entries.map(toEntry).filter((e) => e.category);
  const of = (kind: Kind) => entries.filter((e) => e.kind === kind);
  return {
    hook: of("hook"),
    transition: of("transition"),
    categories: { hook: result.hookCategories, transition: result.transitionCategories },
    goals: result.goals,
  };
}

// The categories editors made in Sanity, in filter order, used or not.
export async function categoriesOf(kind: Kind) {
  return (await loadLibrary()).categories[kind];
}

export async function goalNames() {
  return (await loadLibrary()).goals;
}

export async function entriesOf(kind: Kind) {
  return (await loadLibrary())[kind];
}

export async function countsByKind(): Promise<Record<Kind, number>> {
  const all = await loadLibrary();
  return { hook: all.hook.length, transition: all.transition.length };
}

export async function getEntry(kind: Kind, slug: string) {
  return (await entriesOf(kind)).find((e) => e.slug === slug);
}

// What an entry's page shows besides the entry: others in its category, and the transitions it pairs with.
export async function relatedTo(e: Entry, n = 4) {
  const all = await loadLibrary();
  const sameCategory = all[e.kind].filter((x) => x.category === e.category);
  return {
    more: sameCategory.filter((x) => x.slug !== e.slug).slice(0, n),
    total: sameCategory.length,
    pairs: (e.pairsWith ?? []).map((s) => all.transition.find((t) => t.slug === s)).filter((t): t is Entry => !!t),
  };
}
