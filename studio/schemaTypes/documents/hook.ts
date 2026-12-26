import { PlayIcon } from "@sanity/icons/Play";
import { defineArrayMember, defineField, defineType } from "sanity";
import { entryFields, entryGroups, entryPreview } from "../shared/entry-fields";

export const hook = defineType({
  name: "hook",
  title: "Hook",
  type: "document",
  icon: PlayIcon,
  groups: entryGroups,
  fields: [
    ...entryFields({ categoryType: "hookCategory", atTitle: "Lands at" }),
    defineField({
      name: "pairsWith", title: "Pairs with", type: "array", group: "tags",
      description: "Transitions that work well after this hook",
      of: [defineArrayMember({ type: "reference", to: [{ type: "transition" }] })],
      validation: (r) => r.unique(),
    }),
  ],
  preview: entryPreview,
});
