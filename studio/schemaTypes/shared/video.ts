import type { FileValue, ValidationContext } from "sanity";

// Sanity sends a clip to visitors exactly as it was uploaded, so a large file means a slow page.
export const maxMegabytes = 20;

export async function checkVideo(video: FileValue | undefined, { getClient }: ValidationContext) {
  if (!video?.asset) return true;
  const file = await getClient({ apiVersion: "2026-02-01" }).fetch<{ mimeType?: string; size: number } | null>(
    "*[_id == $id][0]{ mimeType, size }", { id: video.asset._ref },
  );
  if (!file) return true;
  if (file.mimeType !== "video/mp4") return "Upload an MP4 file, so the clip plays in every browser";
  const megabytes = file.size / 1_000_000;
  return megabytes <= maxMegabytes || `This clip is ${Math.ceil(megabytes)} MB. Export it at ${maxMegabytes} MB or less`;
}
