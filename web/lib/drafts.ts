import "server-only";
import { createClient } from "next-sanity";

// Unpublished edits, for the Studio's Preview tool (studio/sanity.config.ts). Only draft mode uses this; everyone else
// gets the published entries (lib/content.ts). Drafts are private, so it needs a Viewer token: in web/.env.local on this
// computer, in the Vercel project's settings online. The token stays on the server.
export const draftToken = process.env.SANITY_API_READ_TOKEN;

// The text an editor can click in the preview. Sanity hides a link to the field inside each of these strings, so
// nothing the code compares, sorts by or puts in an address (category, tags, times, slugs) may be in the list.
const clickable = new Set(["name", "why", "when", "howIntro", "steps"]);
const clickableInShot = new Set(["title", "say", "onScreen", "film", "edit", "caption"]);

export const draftClient = createClient({
  projectId: "lezfin41",
  dataset: "production",
  apiVersion: "2026-02-01",
  useCdn: false,
  perspective: "drafts",
  token: draftToken,
  stega: {
    enabled: true,
    studioUrl: process.env.NODE_ENV === "development" ? "http://localhost:3333" : "https://video-hooks.sanity.studio",
    // resultPath is the place in lib/content.ts's query, such as entries, 3, storyboard, 0, say.
    filter: ({ resultPath: [list, , field, , inShot] }) =>
      list === "entries" &&
      (clickable.has(String(field)) || (field === "storyboard" && clickableInShot.has(String(inShot)))),
  },
});
