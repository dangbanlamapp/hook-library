"use client";

import { useState } from "react";
import { useSavedKeys } from "@/lib/saved";
import s from "./library.module.css";

// How many entries are saved, on the nav's Collection tab. `published` holds every entry's savedKey(), so a saved entry
// that is no longer published is not counted, as on the tab's own page. The number has a fixed width, so the nav does
// not move as it changes. A change slides in; the first number just shows.
export default function SavedCount({ published }: { published: string[] }) {
  const count = useSavedKeys()?.filter((k) => published.includes(k)).length ?? null;
  const [seen, setSeen] = useState(count);
  const [changed, setChanged] = useState(false);
  if (count !== seen) {
    setSeen(count);
    setChanged(seen !== null);
  }
  return (
    <span className={s.savedCount}>
      <span key={count} data-changed={changed || undefined} onAnimationEnd={() => setChanged(false)}>{count}</span>
    </span>
  );
}
