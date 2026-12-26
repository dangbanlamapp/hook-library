import { defineEnableDraftMode } from "next-sanity/draft-mode";
import { draftClient, draftToken } from "@/lib/drafts";

// The Studio's Preview tool opens this address first. It checks the Studio's one-time secret, then turns on draft mode.
const enable = defineEnableDraftMode({ client: draftClient });

export async function GET(request: Request) {
  if (!draftToken) {
    return new Response("Preview is not set up: the site has no SANITY_API_READ_TOKEN. See Preview in PROJECT.md.", { status: 503 });
  }
  return enable.GET(request);
}
