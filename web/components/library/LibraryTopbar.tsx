"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { collections, kinds } from "@/lib/library";
import s from "./library.module.css";

// The library's top nav: logo, pill nav (desktop) and menu (phone). Hooks and Transitions are switched in the
// masthead's heading (LibraryScreen); "Library" here returns to the collection you are in. It lives in
// app/(library)/layout.tsx, so it stays on screen, unmoved, while an entry's sheet slides up under it, while the
// sheet closes again, and while switching collections.
export default function LibraryTopbar() {
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  // The layout stays mounted, so close the phone menu after it navigates.
  useEffect(() => {
    if (menu.current) menu.current.open = false;
  }, [path]);
  // From an entry's sheet, a nav link closes the sheet; between collections the page just swaps.
  const onEntry = path.split("/").filter(Boolean).length > 1;
  const types = onEntry ? ["sheet-close"] : undefined;

  const current = kinds.map((k) => collections[k]).find((c) => path === c.path || path.startsWith(`${c.entryPath}/`));
  const href = current?.path ?? collections.hook.path;

  return (
    // Named inline: CSS Modules would rename a view-transition-name set in library.module.css.
    <header className={s.topbarWrap} style={{ viewTransitionName: "library-topbar" }}>
      <div className={s.topbar}>
        <a className={s.logo} href="/">
          Hooked<span className={s.logoDot} aria-hidden="true" />
        </a>
        <nav className={s.pillnav} aria-label="Library">
          <Link className={`${s.navItem} ${s.navItemOn}`} href={href} transitionTypes={types}>
            Library
          </Link>
          <span className={s.navItem} aria-disabled="true" title="Coming soon">Saved</span>
          <span className={s.navItem} aria-disabled="true" title="Coming soon">Submit a hook</span>
        </nav>
        <details className={s.menu} ref={menu}>
          <summary className={s.menuBtn}>Menu</summary>
          <div className={s.menuSheet}>
            <Link href={href} transitionTypes={types} aria-current="true">Library</Link>
            <span aria-disabled="true">Saved</span>
            <span aria-disabled="true">Submit a hook</span>
          </div>
        </details>
      </div>
    </header>
  );
}
