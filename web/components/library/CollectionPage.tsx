import type { Metadata } from "next";
import { Suspense, ViewTransition } from "react";
import { notFound } from "next/navigation";
import { countsByKind, entriesOf, getEntry, relatedTo } from "@/lib/content";
import { collections, type Kind } from "@/lib/library";
import LibraryScreen from "./LibraryScreen";
import EntryDetail from "./EntryDetail";

// What the pages in app/(library) render: hooks at /, transitions at /transitions, and their entries. The page files stay a few lines each.

export function collectionMetadata(kind: Kind): Metadata {
  const c = collections[kind];
  return { title: `${c.label}: Hooked`, description: c.metaDescription };
}

export async function CollectionPage({ kind }: { kind: Kind }) {
  const [entries, totals] = await Promise.all([entriesOf(kind), countsByKind()]);
  // LibraryScreen reads ?category= from the address.
  return (
    // Sinks back as an entry's detail sheet rises over it, and comes forward when the sheet closes
    // (app/styles/transitions.css).
    <ViewTransition
      exit={{ "sheet-open": "sheet-recede", default: "none" }}
      enter={{ "sheet-close": "sheet-return", default: "none" }}
      default="none"
    >
      <Suspense>
        <LibraryScreen kind={kind} entries={entries} totals={totals} />
      </Suspense>
    </ViewTransition>
  );
}

export async function entryParams(kind: Kind) {
  return (await entriesOf(kind)).map((e) => ({ slug: e.slug }));
}

export async function entryMetadata(kind: Kind, slug: string): Promise<Metadata> {
  const e = await getEntry(kind, slug);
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
