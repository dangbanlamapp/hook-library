"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { collections, kinds, savedPath } from "@/lib/library";
import { returnToPlace, usePlace } from "@/lib/libraryPlace";
import SavedCount from "./SavedCount";
import s from "./library.module.css";

// The library's top nav: logo, pill nav (desktop) and menu (phone). Hooks and Transitions are switched in the
// switch at the top of the page (LibraryScreen); "Library" here returns to the one you are in, and "Collection" holds the saved entries. It lives in
// app/(library)/layout.tsx, so it stays on screen, unmoved, while an entry's sheet slides up under it, while the
// sheet closes again, and while switching collections.
export default function LibraryTopbar({ published }: { published: string[] }) {
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  // The layout stays mounted, so close the phone menu after it navigates.
  useEffect(() => {
    if (menu.current) menu.current.open = false;
  }, [path]);
  // Whether the nav was scrolled off screen at the last click (keyboard activation counts as a click). Opening an
  // entry then slides the nav in; it can't be read later, because the new page is already back at the top
  // (app/styles/transitions.css).
  const bar = useRef<HTMLElement>(null);
  useEffect(() => {
    const note = () => {
      const away = !!bar.current && bar.current.getBoundingClientRect().bottom <= 0;
      document.documentElement.toggleAttribute("data-nav-away", away);
    };
    document.addEventListener("click", note, true);
    return () => document.removeEventListener("click", note, true);
  }, []);
  // From an entry's sheet, a nav link closes the sheet; between collections the page just swaps.
  const onEntry = path.split("/").filter(Boolean).length > 1;
  const types = onEntry ? ["sheet-close"] : undefined;

  const current = kinds.map((k) => collections[k]).find((c) => path === c.path || path.startsWith(`${c.entryPath}/`));
  const kind = current?.kind ?? "hook";
  // From an entry, the tab it was opened from is the current one, and returns to that spot, like the sheet's back link.
  const place = usePlace(kind);
  const back = onEntry ? place : null;
  const inSaved = path === savedPath || back?.screen === "saved";
  const goBack = back ? { href: back.href, scroll: false, onClick: () => returnToPlace(kind) } : {};
  const tabs = [
    { label: "Library", count: null, on: !inSaved, href: collections[kind].path },
    { label: "Collection", count: <SavedCount published={published} />, on: inSaved, href: savedPath },
  ].map(({ label, count, on, href }) => ({
    label,
    count,
    on,
    link: { href, transitionTypes: types, "aria-current": on ? ("true" as const) : undefined, ...(on ? goBack : {}) },
  }));

  return (
    // Named inline: CSS Modules would rename a view-transition-name set in library.module.css.
    <header ref={bar} data-library-topbar data-on-entry={onEntry || undefined} className={s.topbarWrap} style={{ viewTransitionName: "library-topbar" }}>
      <div className={s.topbar}>
        <a className={s.logo} href="/">
          Hooked<span className={s.logoDot} aria-hidden="true" />
        </a>
        <nav className={s.pillnav} aria-label="Library">
          {tabs.map(({ label, count, on, link }) => (
            <Link key={label} className={on ? `${s.navItem} ${s.navItemOn}` : s.navItem} {...link}>{label}{count}</Link>
          ))}
        </nav>
        <details className={s.menu} ref={menu}>
          <summary className={s.menuBtn}>Menu</summary>
          <div className={s.menuSheet}>
            {tabs.map(({ label, count, link }) => <Link key={label} {...link}>{label}{count}</Link>)}
          </div>
        </details>
      </div>
    </header>
  );
}
