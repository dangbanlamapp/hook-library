import type { CSSProperties } from "react";
import { photoSrc, photoSrcSet } from "@/lib/hooks";

type Props = {
  photo: string;
  height: number;
  sizes: string;
  subject: string;
  objectPosition?: string;
  priority?: boolean;
};

// A 9:16 clip with the rec dot. Plain <img> keeps the design's srcset/sizes and object-fit exactly.
export function ClipTile({ photo, height, sizes, subject, objectPosition, priority }: Props) {
  const style: CSSProperties | undefined = objectPosition ? { objectPosition } : undefined;
  return (
    <div className="hk-clip">
      <img
        src={photoSrc(photo)}
        srcSet={photoSrcSet(photo)}
        sizes={sizes}
        alt=""
        width={500}
        height={height}
        style={style}
        loading={priority ? undefined : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        data-source="stand-in"
        data-subject={subject}
      />
      <span className="hk-dot" />
    </div>
  );
}

export function HookTime({ children }: { children: string }) {
  return (
    <span className="hk-time">
      <i />
      {children}
    </span>
  );
}
