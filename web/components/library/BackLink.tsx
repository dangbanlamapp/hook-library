"use client";

import Link from "next/link";
import { categoryHref, collections, type Kind } from "@/lib/library";
import { returnToPlace, usePlace } from "@/lib/libraryPlace";
import s from "./detail.module.css";

// The way out of an entry's sheet. Opened from the library or the Collection tab: back to the same spot in it (lib/libraryPlace.ts).
// Opened from a link: to the collection, or on a phone to the entry's category.
export default function BackLink({ kind, category }: { kind: Kind; category: string }) {
  const c = collections[kind];
  const place = usePlace(kind);
  if (place) {
    return (
      <Link className={s.back} href={place.href} scroll={false} onClick={() => returnToPlace(kind)} transitionTypes={["sheet-close"]}>
        <Arrow />{place.screen === "saved" ? "Collection" : place.category ?? c.label}
      </Link>
    );
  }
  return (
    <>
      <Link className={`${s.back} ${s.backWide}`} href={c.path} transitionTypes={["sheet-close"]}>
        <Arrow />{c.label}
      </Link>
      <Link className={`${s.back} ${s.backNarrow}`} href={categoryHref(kind, category)} transitionTypes={["sheet-close"]}>
        <Arrow />{category}
      </Link>
    </>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M16 10H4.5M9 5l-5 5 5 5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
