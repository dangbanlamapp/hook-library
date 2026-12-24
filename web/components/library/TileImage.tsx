import type { EntryPhoto } from "@/lib/library";
import { entryPhotoSrc, entryPhotoSrcSet } from "@/lib/photo";

// The image on a tile: a clip's still, or the stand-in photo of an entry without a video.
export default function TileImage({ image, hidden = false, standIn = false }: {
  image: EntryPhoto;
  hidden?: boolean;
  standIn?: boolean;
}) {
  return (
    <img
      src={entryPhotoSrc(image)}
      srcSet={entryPhotoSrcSet(image)}
      sizes="(max-width: 639px) 45vw, (max-width: 1023px) 30vw, 290px"
      alt=""
      width={image.width}
      height={image.height}
      loading="lazy"
      decoding="async"
      data-source={standIn ? "stand-in" : undefined}
      style={hidden ? { visibility: "hidden" } : undefined}
    />
  );
}
