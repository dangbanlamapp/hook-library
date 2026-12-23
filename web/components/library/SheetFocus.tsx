"use client";

import { useEffect, useRef } from "react";

// Opening an entry replaces the page, which leaves the keyboard on nothing. This moves it to the entry's sheet, so
// Tab carries on from there and the arrow, Space and Page keys scroll it.
export default function SheetFocus() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (document.activeElement === document.body) ref.current?.closest("main")?.focus({ preventScroll: true });
  }, []);
  return <span ref={ref} hidden />;
}
