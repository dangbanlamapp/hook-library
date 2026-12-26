"use client";

import { useRouter } from "next/navigation";
import { useIsPresentationTool } from "next-sanity/hooks";
import { VisualEditing } from "next-sanity/visual-editing";

// Only in draft mode: click a text to open its field in the Studio, and show each edit as it is typed.
export default function DraftPreview() {
  const router = useRouter();
  const inStudio = useIsPresentationTool();
  return (
    <>
      <VisualEditing refresh={async () => router.refresh()} />
      {/* A plain link, not <Link>: a prefetch would turn draft mode off. */}
      {inStudio === false && <a className="exit-preview" href="/api/draft-mode/disable">Showing drafts. Exit preview</a>}
    </>
  );
}
