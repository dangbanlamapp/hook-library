import s from "./library.module.css";

// The tint is picked per category in Sanity (colours in library.module.css, [data-color]). Rec Red stays a dot only.
export default function CategoryPill({ category, color }: { category: string; color?: string }) {
  return (
    <span className={s.pill} data-color={color}>
      {category}
    </span>
  );
}
