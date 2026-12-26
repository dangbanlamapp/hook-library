"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { collections, entryHref, savedKey, type Entry } from "@/lib/library";
import { isRestoringFocus } from "@/lib/libraryPlace";
import CategoryPill from "./CategoryPill";
import SaveToggle from "./SaveToggle";
import PreviewLoop from "./PreviewLoop";
import TileImage from "./TileImage";
import s from "./library.module.css";

// An entry card (hook or transition): 9:16 clip (a still that plays on hover or keyboard focus, with a red dot; save
// button), name, landing time and category pill.
// The link sits on the name and stretches over the whole card, so the save button is not nested in it.
export default function EntryTile({ entry: hook, onUnsave }: {
  entry: Entry;
  onUnsave?: () => void;
}) {
  const c = collections[hook.kind];
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  // Next keeps this page, and its state, while an entry is open: come back to a tile at rest.
  useEffect(() => () => {
    setHovered(false);
    setFocused(false);
  }, []);

  return (
    <article
      className={s.tile}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      // Keyboard focus only: not a click on the save button, nor the focus given back when an entry closes.
      onFocus={(e) => setFocused(e.target.matches(":focus-visible") && !isRestoringFocus())}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false); }}
    >
      <div className={s.clip}>
        {hook.video ? (
          <PreviewLoop video={hook.video} preview={hook.preview} still={hook.still} at={hook.at} active={hovered || focused} />
        ) : hook.photo && <TileImage image={hook.photo} standIn />}
        <span className={s.momentDot} aria-hidden="true" />
        <SaveToggle id={savedKey(hook)} name={hook.name} noun={c.singular} className={s.save} onUnsave={onUnsave} />
      </div>
      <div className={s.body}>
        <h2 className={s.name}>
          <Link className={s.tileLink} href={entryHref(hook)} transitionTypes={["sheet-open"]}>{hook.name}</Link>
        </h2>
        <div className={s.meta}>
          <span className={s.time}>
            <span className={s.visuallyHidden}>{c.atLabel} </span>
            {hook.at}
          </span>
          <CategoryPill category={hook.category} color={hook.categoryColor} />
        </div>
      </div>
    </article>
  );
}
