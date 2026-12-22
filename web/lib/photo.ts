import type { EntryPhoto } from "./catalogue/types";

// An entry's photo comes from Sanity's image CDN, which resizes it on request.
export function entryPhotoSrc(photo: EntryPhoto, w: 160 | 320 | 500 = 320) {
  return `${photo.url}?w=${w}&auto=format`;
}

export function entryPhotoSrcSet(photo: EntryPhoto) {
  return ([160, 320, 500] as const).map((w) => `${entryPhotoSrc(photo, w)} ${w}w`).join(", ");
}
