import { EntryPage, entryMetadata, entryParams } from "@/components/library/CollectionPage";

export function generateStaticParams() {
  return entryParams("hook");
}

export async function generateMetadata({ params }: PageProps<"/hooks/[slug]">) {
  return entryMetadata("hook", (await params).slug);
}

// Rendered without a Suspense boundary so the entry commits in the same render as the navigation:
// EntryDetail's bottom-sheet <ViewTransition> only gets the link's "sheet-open" type in that commit.
// Every slug is in generateStaticParams, so each page is still prerendered and prefetched whole;
// `instant = false` tells Next the navigation may wait for it instead of showing a fallback.
export const instant = false;

export default async function Page({ params }: PageProps<"/hooks/[slug]">) {
  return <EntryPage kind="hook" slug={(await params).slug} />;
}
