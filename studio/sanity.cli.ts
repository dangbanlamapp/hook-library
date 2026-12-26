import { defineCliConfig } from "sanity/cli";
import { dataset, projectId } from "./project";

export default defineCliConfig({
  api: { projectId, dataset },
  // The hosted Studio, https://video-hooks.sanity.studio. "npm run deploy" updates it.
  deployment: { appId: "fxbtaj5xvfc5726tp1qmp966" },
});
