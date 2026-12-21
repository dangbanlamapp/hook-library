import s from "./library.module.css";

// One tint per category (colours in library.module.css, [data-category]). Rec Red stays a dot only.
export default function CategoryPill({ category }: { category: string }) {
  return (
    <span className={s.pill} data-category={category}>
      {category}
    </span>
  );
}
