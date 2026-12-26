import { TransferIcon } from "@sanity/icons/Transfer";
import { defineType } from "sanity";
import { entryFields, entryGroups, entryPreview } from "../shared/entry-fields";

export const transition = defineType({
  name: "transition",
  title: "Transition",
  type: "document",
  icon: TransferIcon,
  groups: entryGroups,
  fields: entryFields({ categoryType: "transitionCategory", atTitle: "Cuts at" }),
  preview: entryPreview,
});
