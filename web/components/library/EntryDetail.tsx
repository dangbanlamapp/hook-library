import { ViewTransition } from "react";
import Link from "next/link";
import {
  categoryHref, collections, countIn, entryHref, moreLikeThis, savedKey, tagHref, transitionsNamed, type Entry,
} from "@/lib/library";
import Storyboard from "./Storyboard";
import TagLinks from "./TagLinks";
import { photoSrc, photoSrcSet } from "@/lib/hooks";
import EntryTile from "./EntryTile";
import HookPlayer from "./HookPlayer";
import { SaveButton } from "./HookActions";
import CategoryPill from "./CategoryPill";
import lib from "./library.module.css";
import s from "./detail.module.css";

// "03 Hook detail" (desktop) and "07 Hook detail · Mobile" from design/hooked-design-system.figcraft. Transitions use
// the same sheet; only the words for the collection and its moment change (lib/library.ts).
export default function EntryDetail({ entry: hook }: { entry: Entry }) {
  const c = collections[hook.kind];
  const more = moreLikeThis(hook);
  const total = countIn(hook.kind, hook.category);
  const plural = hook.category === "Questions" ? "question" : hook.category.toLowerCase();
  const pairs = transitionsNamed(hook.pairsWith);
  const hasGlance = !!(hook.industries || hook.effort || hook.onCamera || pairs.length);

  // A bottom sheet under the library's top nav (app/(library)/layout.tsx), the same width and white as the library's
  // grid panel. It holds every part of the hook and scrolls on its own. Opening a hook slides it up; going back
  // drops it. The <ViewTransition> must be the top of what the navigation inserts, so nothing wraps it.
  // Styles: app/styles/transitions.css.
  return (
    <ViewTransition enter={sheetEnter} exit={sheetExit} default="none">
      <main className={s.sheet}>
        <div className={s.sheetHead}>
          <Link className={`${s.back} ${s.backWide}`} href={c.path} transitionTypes={["sheet-close"]}>
            <Arrow />{c.label}
          </Link>
          <Link className={`${s.back} ${s.backNarrow}`} href={categoryHref(hook.kind, hook.category)} transitionTypes={["sheet-close"]}>
            <Arrow />{hook.category}
          </Link>
        </div>

        {/* Two columns: the clip pinned on the left, every part of the entry scrolling past it on the right. */}
        <div className={s.detail}>
          <div className={s.video}>
            <div className={lib.clip}>
              {hook.video ? (
                <HookPlayer video={hook.video} lands={hook.at} name={hook.name} />
              ) : (
                <img
                  src={photoSrc(hook.photo, 500)}
                  srcSet={photoSrcSet(hook.photo)}
                  sizes="(max-width: 639px) 100vw, 420px"
                  alt=""
                  width={500}
                  height={hook.height}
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
                <CategoryPill category={hook.category} />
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
                {hook.objectives && (
                  <TagLinks
                    label="Objectives"
                    tags={hook.objectives.map((o) => ({ label: o, href: tagHref(hook.kind, "objective", o) }))}
                  />
                )}
              </section>
            </div>
            {hasGlance && (
              <section className={s.block}>
                <h2>At a glance</h2>
                <dl className={s.glance}>
                  {hook.industries && (
                    <div>
                      <dt>Industry</dt>
                      <dd>
                        <TagLinks
                          label="Industries"
                          limit={3}
                          tags={hook.industries.map((i) => ({ label: i, href: tagHref(hook.kind, "industry", i) }))}
                        />
                      </dd>
                    </div>
                  )}
                  {hook.effort && (
                    <div>
                      <dt>Effort</dt>
                      <dd>
                        <span className={s.effort}>
                          <span className={s.effortBar} role="img" aria-label={`${effortWord[hook.effort.level]}: ${hook.effort.level} of 3`}>
                            {[1, 2, 3].map((n) => (
                              <i key={n} data-on={n <= hook.effort!.level || undefined} />
                            ))}
                          </span>
                          <span aria-hidden="true">{effortWord[hook.effort.level]}</span>
                        </span>
                        <Tags items={hook.effort.notes} />
                      </dd>
                    </div>
                  )}
                  {hook.onCamera && (
                    <div>
                      <dt>On camera</dt>
                      <dd><Tags items={hook.onCamera} /></dd>
                    </div>
                  )}
                  {pairs.length > 0 && (
                    <div>
                      <dt>Pairs with</dt>
                      <dd>
                        <TagLinks label="Transitions" tags={pairs.map((t) => ({ label: t.name, href: entryHref(t), external: true }))} />
                      </dd>
                    </div>
                  )}
                </dl>
              </section>
            )}
            {/* A div around the section: app/styles sizes every `main > section` as a full-screen marketing band. */}
            <div className={s.how}>
              <section className={s.howInner} aria-labelledby="how-h">
                <div className={s.block}>
                  <h2 id="how-h">How to make it</h2>
                  <p>{hook.howIntro}</p>
                </div>
                {/* A storyboard carries the film and edit directions shot by shot; otherwise the numbered steps. */}
                {hook.storyboard ? (
                  <Storyboard shots={hook.storyboard} lands={hook.at} />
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

const effortWord = { 1: "Easy", 2: "Medium", 3: "Hard" } as const;

// Grey tags: facts, not links.
function Tags({ items }: { items: string[] }) {
  return (
    <ul className={s.tags}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M16 10H4.5M9 5l-5 5 5 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
