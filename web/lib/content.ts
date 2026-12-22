import "server-only";
import { cacheLife } from "next/cache";
import { defaultIntro, kinds, type Entry, type EntryVideo, type Kind } from "./library";

// Reads the library from Sanity: published hooks and transitions, newest first. Editors change them in studio/.
// The project ID and dataset match studio/project.ts; the dataset is public, so no token is needed.
// Not the CDN address (apicdn), which can lag behind an edit.
const ENDPOINT = "https://2npfx3wm.api.sanity.io/v2026-02-01/data/query/production";

const QUERY = `*[_type in ["hook", "transition"] && defined(slug.current)] | order(_createdAt desc) {
  "kind": _type, "slug": slug.current, name, category, at, why, when, howIntro, steps,
  storyboard[]{ title, from, to, say, onScreen, film, edit, sketch, caption, lands },
  objectives, industries, effort{ level, notes }, onCamera,
  "pairsWith": pairsWith[]->slug.current,
  "photo": photo.asset->{ url, "width": metadata.dimensions.width, "height": metadata.dimensions.height }
}`;

// PROTOTYPE: the one real clip still ships with the site. Remove once videos come from Mux.
const localVideos: Record<string, EntryVideo> = {
  "hook:ask-the-question": {
    src: "/assets/video/ask-the-question.mp4",
    preview: "/assets/video/ask-the-question-preview.mp4",
    poster: "/assets/video/ask-the-question-poster.webp",
  },
};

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
    howIntro: e.howIntro ?? defaultIntro(e.steps ?? []),
    effort: e.effort?.level ? { level: e.effort.level, notes: e.effort.notes ?? [] } : undefined,
    video: localVideos[`${e.kind}:${e.slug}`],
  };
}

// Cached, and refreshed in the background when a page is opened: after publishing, an edit shows on the second or
// third reload. If Sanity is down, the pages keep the last content they had.
async function loadLibrary(): Promise<Record<Kind, Entry[]>> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 1, expire: 86400 });
  const res = await fetch(`${ENDPOINT}?query=${encodeURIComponent(QUERY)}&perspective=published`);
  if (!res.ok) throw new Error(`Sanity answered ${res.status}: ${await res.text()}`);
  const { result } = (await res.json()) as { result: unknown[] };
  const entries = result.map(toEntry);
  return Object.fromEntries(kinds.map((k) => [k, entries.filter((e) => e.kind === k)])) as Record<Kind, Entry[]>;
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
