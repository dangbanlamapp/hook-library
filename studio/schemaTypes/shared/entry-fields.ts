import { defineArrayMember, defineField, type FileValue } from "sanity";
import { checkTimecode } from "./timecode";
import { checkVideo, maxMegabytes } from "./video";

export const entryGroups = [
  { name: "clip", title: "Clip", default: true },
  { name: "explain", title: "Why and when" },
  { name: "make", title: "How to make it" },
  { name: "tags", title: "Tags" },
];

// Everything a hook and a transition have in common. The category and tags are documents: documents/tags.ts.
export function entryFields({ categoryType, atTitle }: { categoryType: string; atTitle: string }) {
  return [
    defineField({ name: "name", type: "string", group: "clip", validation: (r) => r.required() }),
    defineField({
      name: "slug", type: "slug", group: "clip", description: "The page address. Press Generate.",
      options: { source: "name" }, validation: (r) => r.required(),
    }),
    defineField({
      name: "category", type: "reference", group: "clip", to: [{ type: categoryType }],
      description: "Add, rename or remove categories under Categories in the first column.", validation: (r) => r.required(),
    }),
    defineField({
      name: "video", type: "file", group: "clip", options: { accept: "video/mp4" },
      description: `The full vertical clip, with sound. Export it as an MP4 (H.264), 1080p or smaller, up to ${maxMegabytes} MB.`,
      validation: (r) => r.custom(checkVideo),
    }),
    defineField({
      name: "preview", type: "file", group: "clip", options: { accept: "video/mp4" },
      description: "The silent loop the library tile plays on hover: the start of the clip until a second after the moment, at least 3 seconds. Made by the add-video skill. After changing the clip or the moment, make it again. Without one, the tile plays the same part of the full clip.",
      validation: (r) => r.custom(checkVideo),
    }),
    defineField({
      name: "still", type: "image", group: "clip", options: { accept: "image/*" },
      description: "The frame of the clip that the library tile shows until you hover over it. Made by the add-video skill. Choose a sharp frame that shows the technique at a glance. Without one, the tile shows the first frame of the video.",
    }),
    defineField({
      name: "photo", title: "Stand-in photo", type: "image", group: "clip",
      description: "Vertical photo, shown only while the entry has no video.",
      validation: (r) =>
        r.custom((photo, { document }) => !!photo?.asset || !!(document?.video as FileValue | undefined)?.asset || "Add a photo until the entry has a video"),
    }),
    defineField({
      name: "at", title: atTitle, type: "string", group: "clip", description: "Time in the clip, for example 0:01.2",
      validation: (r) => r.required().custom(checkTimecode),
    }),

    defineField({ name: "why", title: "Why it works", type: "text", rows: 4, group: "explain", validation: (r) => r.required() }),
    defineField({ name: "when", title: "When to use it", type: "text", rows: 4, group: "explain", validation: (r) => r.required() }),

    defineField({
      name: "howIntro", title: "Intro", type: "string", group: "make",
      description: "One line above the storyboard or steps. Optional.",
    }),
    defineField({
      name: "storyboard", type: "array", group: "make", of: [defineArrayMember({ type: "shot" })],
      description: "One card per shot. When this is filled in, the steps below are not used.",
      validation: (r) =>
        r.custom((shots, { document }) => {
          const steps = document?.steps as unknown[] | undefined;
          return !!shots?.length || !!steps?.length || "Add a storyboard, or a list of steps below";
        }),
    }),
    defineField({
      name: "steps", type: "array", group: "make", of: [defineArrayMember({ type: "string" })],
      description: "Only without a storyboard. Start each step with “Film:” or “Edit:”.",
      hidden: ({ document, value }) => !value?.length && !!(document?.storyboard as unknown[] | undefined)?.length,
      validation: (r) =>
        r.custom((steps?: string[]) =>
          !steps || steps.every((s) => /^(Film|Edit): /.test(s ?? "")) || "Start each step with “Film: ” or “Edit: ”"),
    }),

    defineField({
      name: "objectives", title: "Goals", type: "array", group: "tags", of: [defineArrayMember({ type: "reference", to: [{ type: "goal" }] })],
      validation: (r) => r.unique(),
    }),
    defineField({
      name: "industries", type: "array", group: "tags", of: [defineArrayMember({ type: "reference", to: [{ type: "industry" }] })],
      validation: (r) => r.unique(),
    }),
    defineField({
      name: "effort", type: "object", group: "tags",
      fields: [
        defineField({
          name: "level", type: "number",
          options: { list: [{ title: "Easy", value: 1 }, { title: "Medium", value: 2 }, { title: "Hard", value: 3 }], layout: "radio" },
        }),
        defineField({
          name: "notes", type: "array", of: [defineArrayMember({ type: "string" })],
          options: { layout: "tags" }, description: "For example: Phone only, One take",
        }),
      ],
    }),
    defineField({
      name: "onCamera", title: "On camera", type: "array", group: "tags", of: [defineArrayMember({ type: "reference", to: [{ type: "cameraTag" }] })],
      validation: (r) => r.unique(),
    }),
  ];
}

export const entryPreview = { select: { title: "name", subtitle: "category.name", media: "photo" } };
