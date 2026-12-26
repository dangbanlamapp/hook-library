import type { ReactNode } from "react";
import Link from "next/link";
import { categoryHref, effortWord, entryHref, tagHref, type Entry } from "@/lib/library";
import TagLinks from "./TagLinks";
import lib from "./library.module.css";
import s from "./detail.module.css";

// Every tag of an entry in one place, one row per kind, each with its own icon. Each tag opens the library filtered
// to similar entries, except a paired transition, which opens its own page. A row only shows when the entry has the tag.
export default function EntryTags({ entry: e, pairs }: { entry: Entry; pairs: Entry[] }) {
  return (
    <section className={s.block}>
      <h2>Tags</h2>
      <dl className={s.tagRows}>
        <Row icon="category" label="Category">
          <Link
            className={`${lib.pill} ${s.categoryLink}`}
            data-color={e.categoryColor}
            href={categoryHref(e.kind, e.category)}
            transitionTypes={["sheet-close"]}
          >
            {e.category}
          </Link>
        </Row>
        {e.objectives && (
          <Row icon="goal" label="Goal">
            <TagLinks label="Goals" tags={e.objectives.map((o) => ({ label: o, href: tagHref(e.kind, "objective", o) }))} />
          </Row>
        )}
        {e.industries && (
          <Row icon="industry" label="Industry">
            <TagLinks label="Industries" limit={3} tags={e.industries.map((i) => ({ label: i, href: tagHref(e.kind, "industry", i) }))} />
          </Row>
        )}
        {e.effort && (
          <Row icon="effort" label="Effort">
            <Link
              className={`${s.tagLink} ${s.effort}`}
              href={tagHref(e.kind, "effort", effortWord[e.effort.level])}
              transitionTypes={["sheet-close"]}
            >
              <span className={s.effortBar} role="img" aria-label={`${effortWord[e.effort.level]}: ${e.effort.level} of 3`}>
                {[1, 2, 3].map((n) => (
                  <i key={n} data-on={n <= e.effort!.level || undefined} />
                ))}
              </span>
              <span aria-hidden="true">{effortWord[e.effort.level]}</span>
            </Link>
            {e.effort.notes.length > 0 && (
              <TagLinks label="Setup" tags={e.effort.notes.map((n) => ({ label: n, href: tagHref(e.kind, "setup", n) }))} />
            )}
          </Row>
        )}
        {e.onCamera && (
          <Row icon="camera" label="On camera">
            <TagLinks label="On camera" tags={e.onCamera.map((o) => ({ label: o, href: tagHref(e.kind, "camera", o) }))} />
          </Row>
        )}
        {pairs.length > 0 && (
          <Row icon="pairs" label="Pairs with">
            <TagLinks label="Transitions" tags={pairs.map((t) => ({ label: t.name, href: entryHref(t), external: true }))} />
          </Row>
        )}
      </dl>
    </section>
  );
}

// Line icons on a 20px grid.
const icons = {
  category: <><path d="M3.5 4.5v5.2l7 7 6-6-7-7H4.5a1 1 0 0 0-1 1z" /><circle cx="7" cy="7.2" r=".9" /></>,
  goal: <><circle cx="10" cy="10" r="6.5" /><circle cx="10" cy="10" r="2.5" /></>,
  industry: <><rect x="3" y="6.5" width="14" height="10" rx="1.5" /><path d="M7.5 6.5v-2a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2M3 11h14" /></>,
  effort: <path d="M11 3l-6 8h4.5L9 17l6-8h-4.5z" />,
  camera: <><rect x="2.5" y="5.5" width="10" height="9" rx="1.5" /><path d="M12.5 9l5-2.5v7l-5-2.5" /></>,
  pairs: <><rect x="3" y="3" width="9.5" height="9.5" rx="1.5" /><path d="M15.5 7.5a1.5 1.5 0 0 1 1.5 1.5v6.5a1.5 1.5 0 0 1-1.5 1.5H9a1.5 1.5 0 0 1-1.5-1.5" /></>,
} satisfies Record<string, ReactNode>;

function Row({ icon, label, children }: { icon: keyof typeof icons; label: string; children: ReactNode }) {
  return (
    <div>
      <dt>
        <svg viewBox="0 0 20 20" aria-hidden="true">{icons[icon]}</svg>
        {label}
      </dt>
      <dd>{children}</dd>
    </div>
  );
}
