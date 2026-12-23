import { ViewTransition } from "react";
import Link from "next/link";
import {
  categoryHref, collections, savedKey, type Entry,
} from "@/lib/library";
import Storyboard from "./Storyboard";
import { entryPhotoSrc, entryPhotoSrcSet } from "@/lib/photo";
import BackLink from "./BackLink";
import EntryTile from "./EntryTile";
import HookPlayer from "./HookPlayer";
import SheetFocus from "./SheetFocus";
import { SaveButton } from "./HookActions";
import EntryTags from "./EntryTags";
import lib from "./library.module.css";
import s from "./detail.module.css";

// "03 Hook detail" (desktop) and "07 Hook detail · Mobile" from design/hooked-design-system.figcraft. Transitions use
// the same sheet; only the words for the collection and its moment change (lib/library.ts).
export default function EntryDetail({ entry: hook, more, total, pairs }: {
  entry: Entry;
  more: Entry[]; // others in its category
  total: number; // all entries in its category
  pairs: Entry[]; // transitions it pairs with
}) {
  const c = collections[hook.kind];
  const plural = hook.category === "Questions" ? "question" : hook.category.toLowerCase();

  // A bottom sheet under the library's top nav (app/(library)/layout.tsx), the same width and white as the library's
  // grid panel. It holds every part of the hook and scrolls on its own. Opening a hook slides it up; going back
  // drops it. The <ViewTransition> must be the top of what the navigation inserts, so nothing wraps it.
  // Styles: app/styles/transitions.css.
  return (
    <ViewTransition enter={sheetEnter} exit={sheetExit} default="none">
      <main className={s.sheet} tabIndex={-1}>
        <SheetFocus />
        <div className={s.sheetHead}>
          <BackLink kind={hook.kind} category={hook.category} />
        </div>

        {/* Two columns: the clip pinned on the left, every part of the entry scrolling past it on the right. */}
        <div className={s.detail}>
          <div className={s.video}>
            <div className={lib.clip}>
              {hook.video ? (
                <HookPlayer video={hook.video} lands={hook.at} name={hook.name} />
              ) : hook.photo && (
                <img
                  src={entryPhotoSrc(hook.photo, 500)}
                  srcSet={entryPhotoSrcSet(hook.photo)}
                  sizes="(max-width: 639px) 100vw, 420px"
                  alt=""
                  width={hook.photo.width}
                  height={hook.photo.height}
                  fetchPriority="high"
                  data-source="stand-in"
                />
              )}
              <span className={lib.momentDot} aria-hidden="true" />
            </div>
            {/* Under the clip: the time on the left, Save on the right, pinned with the clip. */}
            <div className={s.underClip}>
              <p className={lib.time}>
                <span className={lib.visuallyHidden}>{c.atLabel} </span>
                {hook.at}
              </p>
              <SaveButton id={savedKey(hook)} noun={c.singular} />
            </div>
          </div>

          <div className={s.info}>
            <div className={s.top}>
              <h1 className={s.title}>{hook.name}</h1>
              <p className={s.meta}>
                <span>{c.atLabel} {hook.at}</span>
              </p>
            </div>

            <div className={s.pair}>
              <section className={s.block}>
                <h2>Why it works</h2>
                <p>{hook.why}</p>
              </section>
              <section className={s.block}>
                <h2>When to use it</h2>
                <p>{hook.when}</p>
              </section>
            </div>
            <EntryTags entry={hook} pairs={pairs} />
            {/* A div around the section: app/styles sizes every `main > section` as a full-screen marketing band. */}
            <div className={s.how}>
              <section className={s.howInner} aria-labelledby="how-h">
                <div className={s.block}>
                  <h2 id="how-h">How to make it</h2>
                  <p>{hook.howIntro}</p>
                </div>
                {/* A storyboard carries the film and edit directions shot by shot; otherwise the numbered steps. */}
                {hook.storyboard ? (
                  <Storyboard shots={hook.storyboard} lands={hook.at} kind={hook.kind} />
                ) : (
                  <ol className={s.steps}>
                    {(hook.steps ?? []).map((step, i) => (
                      <li key={step}>
                        <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                )}
              </section>
            </div>

            {more.length > 0 && (
              <aside className={s.more} aria-labelledby="more-h">
                <div className={s.moreHead}>
                  <h2 id="more-h">More {plural} {c.plural}</h2>
                  <Link href={categoryHref(hook.kind, hook.category)} transitionTypes={["sheet-close"]}>See all {total}</Link>
                </div>
                <ul className={lib.grid}>
                  {more.map((h) => (
                    <li key={h.slug}>
                      <EntryTile entry={h} />
                    </li>
                  ))}
                </ul>
              </aside>
            )}
          </div>
        </div>
      </main>
    </ViewTransition>
  );
}

const sheetEnter = { "sheet-open": "sheet-up", default: "none" };
// Opening another entry from "More like this": this sheet sinks back as the new one rises.
const sheetExit = { "sheet-close": "sheet-down", "sheet-open": "sheet-recede", default: "none" };
