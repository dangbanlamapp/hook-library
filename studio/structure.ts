import type { StructureResolver } from "sanity/structure";

const byOrder = [{ field: "order", direction: "asc" as const }, { field: "name", direction: "asc" as const }];
const byName = [{ field: "name", direction: "asc" as const }];

export const structure: StructureResolver = (S) => {
  const tags = (type: string, title: string, ordering = byName) =>
    S.listItem().id(type).title(title).schemaType(type)
      .child(S.documentTypeList(type).title(title).defaultOrdering(ordering));
  return S.list()
    .title("Library")
    .items([
      S.documentTypeListItem("hook").title("Hooks"),
      S.documentTypeListItem("transition").title("Transitions"),
      S.divider().title("Categories"),
      tags("hookCategory", "Hook categories", byOrder),
      tags("transitionCategory", "Transition categories", byOrder),
      S.divider().title("Tags"),
      tags("goal", "Goals", byOrder),
      tags("industry", "Industries"),
      tags("cameraTag", "On camera"),
    ]);
};
