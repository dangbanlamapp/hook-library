"use client";

import { useBookmark } from "./useBookmark";

// Bookmark button on an entry's clip. Shares saved state with the detail page's Save button.
// `id` is savedKey(entry) from lib/library.ts. `onUnsave` runs just before a saved entry is unsaved.
export default function SaveToggle({ id, name, noun, className, onUnsave }: {
  id: string;
  name: string;
  noun: string;
  className?: string;
  onUnsave?: () => void;
}) {
  const { saved, press, icon } = useBookmark(id);
  return (
    <button
      type="button"
      className={className}
      aria-pressed={saved}
      aria-label={`Save ${name}`}
      title={saved ? "Saved" : `Save ${noun}`}
      onClick={() => {
        if (saved) onUnsave?.();
        press();
      }}
    >
      {icon}
    </button>
  );
}
