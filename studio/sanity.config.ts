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
  plugins: [structureTool({ structure }), preview],
  schema: { types: schemaTypes },
});
