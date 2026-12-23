import type { Shot } from "@/lib/catalogue/types";
import type { Kind } from "@/lib/library";
import s from "./detail.module.css";

// "How to make it" storyboard from "03 Hook detail · v2" in design/hooked-design-system.figcraft: one card per shot,
// a grey line drawing on the left, timing and directions on the right. The shot where the hook lands gets the moment
// dot, on the drawing and next to its time.
export default function Storyboard({ shots, lands, kind }: { shots: Shot[]; lands: string; kind: Kind }) {
  return (
    <ol className={s.storyboard}>
      {shots.map((shot, i) => (
        <li key={shot.title} className={s.shot}>
          <div className={s.sketch}>
            <Sketch kind={shot.sketch} />
            {shot.caption && <span className={`${s.sketchCaption} ${s[`caption_${shot.sketch}`] ?? ""}`}>{shot.caption}</span>}
            {shot.lands && <span className={s.sketchDot} aria-hidden="true" />}
          </div>
          <div className={s.shotText}>
            <p className={s.shotRow}>
              <span className={s.shotNum}>Shot {i + 1}</span>
              <span className={s.shotTime}>
                {shot.from}
                {shot.to ? `–${shot.to}` : " →"}
              </span>
            </p>
            <h3 className={s.shotTitle}>{shot.title}</h3>
            <dl className={s.shotNotes}>
              <div><dt>Say:</dt> <dd>{shot.say}</dd></div>
              <div><dt>On screen:</dt> <dd>{shot.onScreen}</dd></div>
              <div><dt>Film:</dt> <dd>{shot.film}</dd></div>
              {shot.edit && <div><dt>Edit:</dt> <dd>{shot.edit}</dd></div>}
            </dl>
            {shot.lands && (
              <p className={s.shotLands}>
                <span className={s.shotLandsTime}>
                  <i aria-hidden="true" />
                  {lands}
                </span>
                {kind === "hook" ? "The hook lands here" : "The transition cuts here"}
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

// Line drawings on a 180 × 320 frame. Greys only: the clips bring the colour.
function Sketch({ kind }: { kind: Shot["sketch"] }) {
  const line = { fill: "#e6e6e6", stroke: "#6b6b6b", strokeWidth: 1.5 };
  return (
    <svg viewBox="0 0 180 320" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      {(kind === "face" || kind === "face-caption") && (
        <>
          <path d="M15 330V260a70 70 0 0 1 70-70h10a70 70 0 0 1 70 70v70" {...line} />
          <ellipse cx="90" cy="124" rx="48" ry="54" {...line} />
          {kind === "face" ? (
            <>
              <ellipse cx="90" cy="146" rx="9" ry="6" fill="#6b6b6b" />
              <path d="M0 110h180" stroke="#9a9a9a" strokeDasharray="4 4" />
            </>
          ) : (
            <ellipse cx="90" cy="145" rx="6" ry="3" fill="#6b6b6b" />
          )}
        </>
      )}
      {kind === "hands" && (
        <>
          <rect x="22" y="120" width="136" height="110" rx="12" {...line} />
          <rect x="46" y="168" width="70" height="14" rx="5" {...line} fill="#d0d0d0" />
          <path d="M96 132l40 60" stroke="#6b6b6b" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="36" cy="175" rx="18" ry="15" {...line} fill="#f2f2f2" />
        </>
      )}
      {kind === "waist" && (
        <>
          <path d="M35 330V220a50 50 0 0 1 50-50h10a50 50 0 0 1 50 50v110" {...line} />
          <ellipse cx="90" cy="128" rx="32" ry="36" {...line} />
          <rect x="118" y="200" width="44" height="10" rx="4" transform="rotate(-20 140 205)" {...line} fill="#d0d0d0" />
        </>
      )}
    </svg>
  );
}
