import { TransferIcon } from "@sanity/icons/Transfer";
import { defineType } from "sanity";
import { entryFields, entryGroups, entryPreview } from "../shared/entry-fields";
import { transitionCategories } from "../shared/options";

export const transition = defineType({
  name: "transition",
  title: "Transition",
  type: "document",
  icon: TransferIcon,
  groups: entryGroups,
  fields: entryFields({ categories: transitionCategories, atTitle: "Cuts at" }),
  preview: entryPreview,
});
