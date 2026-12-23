"use client";

import Link from "next/link";
import { collections, entryHref, savedKey, type Entry } from "@/lib/library";
import { entryPhotoSrc, entryPhotoSrcSet } from "@/lib/photo";
import CategoryPill from "./CategoryPill";
import SaveToggle from "./SaveToggle";
import PreviewLoop from "./PreviewLoop";
import s from "./library.module.css";

// An entry card (hook or transition): 9:16 clip (red dot on hover or focus, save button), name, landing time and category pill.
// The link sits on the name and stretches over the whole card, so the save button is not nested in it.
export default function EntryTile({ entry: hook, paused = false, onUnsave }: {
  entry: Entry;
  paused?: boolean;
  onUnsave?: () => void;
}) {
  const c = collections[hook.kind];
  return (
    <article className={s.tile}>
      <div className={s.clip}>
        {hook.video ? (
          <PreviewLoop video={hook.video} at={hook.at} paused={paused} />
        ) : hook.photo && (
          <img
            src={entryPhotoSrc(hook.photo)}
            srcSet={entryPhotoSrcSet(hook.photo)}
            sizes="(max-width: 639px) 45vw, (max-width: 1023px) 30vw, 290px"
            alt=""
            width={hook.photo.width}
            height={hook.photo.height}
            loading="lazy"
            decoding="async"
            data-source="stand-in"
          />
        )}
        {!paused && <span className={s.momentDot} aria-hidden="true" />}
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
          <CategoryPill category={hook.category} />
        </div>
      </div>
    </article>
  );
}
