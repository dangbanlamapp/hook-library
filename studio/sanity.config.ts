import { vercelProtectionBypassTool } from "@sanity/vercel-protection-bypass";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { preview } from "./preview";
import { dataset, projectId } from "./project";
import { schemaTypes } from "./schemaTypes";
import { structure } from "./structure";

export default defineConfig({
  name: "default",
  title: "Hooked",
  projectId,
  dataset,
  plugins: [
    structureTool({ structure }),
    preview,
    // The site online asks for a Vercel login. The secret saved here once lets the Preview tool in without one.
    vercelProtectionBypassTool({ title: "Preview access" }),
  ],
  schema: { types: schemaTypes },
});
