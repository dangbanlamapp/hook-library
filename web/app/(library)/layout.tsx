import LibraryTopbar from "@/components/library/LibraryTopbar";
import { entriesOf } from "@/lib/content";
import { kinds, savedKey } from "@/lib/library";
import lib from "@/components/library/library.module.css";

// The ink ground and top nav shared by both collections (/, /transitions) and every entry in them. They stay
// mounted across collection and entry navigations, so only the page below the nav takes part in the bottom-sheet
// transition (app/styles/transitions.css).
export default async function LibraryLayout({ children }: LayoutProps<"/">) {
  const published = (await Promise.all(kinds.map(entriesOf))).flat().map(savedKey);
  return (
    <div className={lib.page}>
      <LibraryTopbar published={published} />
      {children}
    </div>
  );
}
