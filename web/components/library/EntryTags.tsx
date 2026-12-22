import type { ReactNode } from "react";
import Link from "next/link";
import { categoryHref, entryHref, tagHref, type Entry } from "@/lib/library";
import TagLinks from "./TagLinks";
import lib from "./library.module.css";
import s from "./detail.module.css";

// Every tag of an entry in one place, one row per kind, each with its own icon. The tinted and outlined pills open
// the library filtered to similar entries; the grey ones are facts. A row only shows when the entry has the tag.
export default function EntryTags({ entry: e, pairs }: { entry: Entry; pairs: Entry[] }) {
  return (
    <section className={s.block}>
      <h2>Tags</h2>
      <dl className={s.tagRows}>
        <Row icon="category" label="Category">
          <Link
            className={`${lib.pill} ${s.categoryLink}`}
            data-category={e.category}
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
            <span className={s.effort}>
              <span className={s.effortBar} role="img" aria-label={`${effortWord[e.effort.level]}: ${e.effort.level} of 3`}>
                {[1, 2, 3].map((n) => (
                  <i key={n} data-on={n <= e.effort!.level || undefined} />
                ))}
              </span>
              <span aria-hidden="true">{effortWord[e.effort.level]}</span>
            </span>
            <Facts items={e.effort.notes} />
          </Row>
        )}
        {e.onCamera && (
          <Row icon="camera" label="On camera">
            <Facts items={e.onCamera} />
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

const effortWord = { 1: "Easy", 2: "Medium", 3: "Hard" } as const;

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

// Grey tags: facts, not links.
function Facts({ items }: { items: string[] }) {
  return (
    <ul className={s.tags}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}
