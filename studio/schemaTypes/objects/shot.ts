import { defineField, defineType } from "sanity";
import { checkTimecode } from "../shared/timecode";

// One card of the storyboard.
export const shot = defineType({
  name: "shot",
  title: "Shot",
  type: "object",
  fields: [
    defineField({ name: "title", type: "string", description: "For example: Land the question", validation: (r) => r.required() }),
    defineField({
      name: "from", type: "string", description: "Start time, for example 0:00.4",
      validation: (r) => r.required().custom(checkTimecode),
    }),
    defineField({
      name: "to", type: "string", description: "End time. Leave empty when the shot runs on.",
      validation: (r) => r.custom(checkTimecode),
    }),
    defineField({ name: "say", type: "text", rows: 2, description: "What is said", validation: (r) => r.required() }),
    defineField({ name: "onScreen", title: "On screen", type: "text", rows: 2, description: "Text shown on screen", validation: (r) => r.required() }),
    defineField({ name: "film", type: "text", rows: 3, description: "Framing and how to shoot it", validation: (r) => r.required() }),
    defineField({ name: "edit", type: "text", rows: 3, description: "What to do in the edit, if anything" }),
    defineField({
      name: "sketch", type: "string", description: "The line drawing on the card",
      options: {
        list: [
          { title: "Face", value: "face" },
          { title: "Face with caption", value: "face-caption" },
          { title: "Hands", value: "hands" },
          { title: "Waist up", value: "waist" },
        ],
      },
      validation: (r) => r.required(),
    }),
    defineField({ name: "caption", type: "string", description: "Text drawn on the sketch" }),
    defineField({ name: "lands", title: "The hook lands in this shot", type: "boolean", initialValue: false }),
  ],
  preview: {
    select: { title: "title", from: "from", to: "to" },
    prepare: ({ title, from, to }) => ({ title, subtitle: to ? `${from} to ${to}` : `${from} onwards` }),
  },
});
