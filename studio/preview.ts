import { defineDocuments, defineLocations, presentationTool } from "sanity/presentation";

// The Preview tool: the real site beside the fields. Its half is web/lib/drafts.ts. A Studio run locally shows the site
// running on the same computer; the hosted Studio shows the site online.
const site = process.env.NODE_ENV === "development" ? "http://localhost:3000" : "https://hook-library-dbla.vercel.app";

// The page of an entry, and the library it appears in.
const pagesOf = (folder: string, library: { title: string; href: string }) =>
  defineLocations({
    select: { name: "name", slug: "slug.current" },
    resolve: (doc) => ({
      locations: doc?.slug ? [{ title: doc.name || "Untitled", href: `${folder}/${doc.slug}` }, library] : [library],
    }),
  });

export const preview = presentationTool({
  name: "preview",
  title: "Preview",
  previewUrl: { initial: site, previewMode: { enable: "/api/draft-mode/enable" } },
  resolve: {
    locations: {
      hook: pagesOf("/hooks", { title: "Hooks", href: "/" }),
      transition: pagesOf("/transitions", { title: "Transitions", href: "/transitions" }),
    },
    // Opening an entry's page in the preview opens its fields.
    mainDocuments: defineDocuments([
      { route: "/hooks/:slug", filter: `_type == "hook" && slug.current == $slug` },
      { route: "/transitions/:slug", filter: `_type == "transition" && slug.current == $slug` },
    ]),
  },
});
