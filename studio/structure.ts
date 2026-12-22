import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Library")
    .items([
      S.documentTypeListItem("hook").title("Hooks"),
      S.documentTypeListItem("transition").title("Transitions"),
    ]);
