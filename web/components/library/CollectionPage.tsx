import type { Metadata } from "next";
import { Suspense, ViewTransition, type ReactNode } from "react";
import { notFound } from "next/navigation";
import { stegaClean } from "next-sanity";
import { categoriesOf, countsByKind, entriesOf, getEntry, goalNames, relatedTo } from "@/lib/content";
import { collections, kinds, type Kind } from "@/lib/library";
import LibraryScreen from "./LibraryScreen";
import SavedScreen from "./SavedScreen";
import EntryDetail from "./EntryDetail";

// What the pages in app/(library) render: hooks at /, transitions at /transitions, their entries, and
// the saved ones at /collection. The page files stay a few lines each.

export function collectionMetadata(kind: Kind): Metadata {
  const c = collections[kind];
  return { title: `${c.label}: Hooked`, description: c.metaDescription };
}

export async function CollectionPage({ kind }: { kind: Kind }) {
  const [entries, totals, transitions, categories, goals] = await Promise.all([
    entriesOf(kind), countsByKind(), entriesOf("transition"), categoriesOf(kind), goalNames(),
  ]);
  const pairNames = Object.fromEntries(transitions.map((t) => [t.slug, t.name]));
  return (
    <Backdrop>
      <LibraryScreen
        kind={kind} categories={categories} goals={goals} entries={entries} totals={totals} pairNames={pairNames}
      />
    </Backdrop>
  );
}

// Every entry goes to the browser, because only the browser knows which ones are saved (lib/saved.ts).
export async function SavedPage() {
  const entries = (await Promise.all(kinds.map(entriesOf))).flat();
  return (
    <Backdrop>
      <SavedScreen entries={entries} />
    </Backdrop>
  );
}

// A grid that entries open over. Suspense, because the screens read their filters from the address.
function Backdrop({ children }: { children: ReactNode }) {
  return (
    // Sinks back as an entry's detail sheet rises over it, and comes forward when the sheet closes
    // (app/styles/transitions.css).
    <ViewTransition
      exit={{ "sheet-open": "sheet-recede", default: "none" }}
      enter={{ "sheet-close": "sheet-return", default: "none" }}
      default="none"
    >
      <Suspense>{children}</Suspense>
    </ViewTransition>
  );
}

export async function entryParams(kind: Kind) {
  return (await entriesOf(kind)).map((e) => ({ slug: e.slug }));
}

export async function entryMetadata(kind: Kind, slug: string): Promise<Metadata> {
  const e = stegaClean(await getEntry(kind, slug)); // no hidden preview links in the tab title
  if (!e) return {};
  const c = collections[kind];
  return {
    title: `${e.name}: Hooked`,
    description: `${e.category} ${c.singular}, ${c.atLabel.toLowerCase()} ${e.at}. ${e.why}`,
  };
}

export async function EntryPage({ kind, slug }: { kind: Kind; slug: string }) {
  const e = await getEntry(kind, slug);
  if (!e) notFound();
  return <EntryDetail entry={e} {...await relatedTo(e)} />;
}
