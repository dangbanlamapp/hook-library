import { TagIcon } from "@sanity/icons/Tag";
import { defineField, defineType } from "sanity";

// The categories and tags editors pick from. Each is a document of its own that entries refer to, so renaming one
// changes it on every entry, and Sanity refuses to delete one that an entry still uses.
// The site reads them in web/lib/content.ts; the add-video script in scripts/add-video.ts.

// The tints of a category's label. Their colours are in web/components/library/library.module.css, [data-color].
export const categoryColors = ["blue", "purple", "green", "orange", "teal"];

function tagType({ name, title, category = false, ordered = false }: {
  name: string; title: string; category?: boolean; ordered?: boolean;
}) {
  return defineType({
    name, title, type: "document", icon: TagIcon,
    fields: [
      defineField({
        name: "name", type: "string",
        description: "Shown in the library. A new name shows on every entry that uses this tag, and changes the address of its filtered view.",
        validation: (r) =>
          r.required().custom(async (value: string | undefined, { document, getClient }) => {
            if (!value) return true;
            if (value !== value.trim()) return "Remove the space at the start or end";
            const id = document?._id.replace(/^drafts\./, "");
            const taken = await getClient({ apiVersion: "2026-02-01" }).withConfig({ perspective: "raw" }).fetch<boolean>(
              "count(*[_type == $type && lower(name) == lower($value) && !(_id in [$id, 'drafts.' + $id])]) > 0",
              { type: name, value, id },
            );
            return !taken || "There is already one with this name";
          }),
      }),
      ...(category ? [defineField({
        name: "color", type: "string", description: "The tint of its label. Without one, the label is grey.",
        options: { list: categoryColors.map((c) => ({ title: c[0].toUpperCase() + c.slice(1), value: c })), layout: "radio", direction: "horizontal" },
      })] : []),
      ...(ordered ? [defineField({
        name: "order", type: "number", description: "Its place in the library's filter: 1 comes first. Without a number, it comes last.",
      })] : []),
    ],
    orderings: ordered ? [{ name: "order", title: "Filter order", by: [{ field: "order", direction: "asc" }, { field: "name", direction: "asc" }] }] : undefined,
    preview: { select: { title: "name" } },
  });
}

export const tagTypes = [
  tagType({ name: "hookCategory", title: "Hook category", category: true, ordered: true }),
  tagType({ name: "transitionCategory", title: "Transition category", category: true, ordered: true }),
  tagType({ name: "goal", title: "Goal", ordered: true }),
  tagType({ name: "industry", title: "Industry" }),
  tagType({ name: "cameraTag", title: "On camera tag" }),
];
