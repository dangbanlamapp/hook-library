"use client";

import { useSaved } from "@/lib/saved";

// Bookmark button on an entry's clip. Shares saved state with the detail page's Save button.
// `id` is savedKey(entry) from lib/library.ts.
export default function SaveToggle({ id, name, noun, className }: { id: string; name: string; noun: string; className?: string }) {
  const [saved, toggle] = useSaved(id);
  return (
    <button
      type="button"
      className={className}
      aria-pressed={saved}
      aria-label={saved ? `Saved: ${name}` : `Save ${name}`}
      title={saved ? "Saved" : `Save ${noun}`}
      onClick={toggle}
    >
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M4 2.5h8v11L8 10.6 4 13.5z" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
