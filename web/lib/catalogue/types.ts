// What every entry in the library has, hook or transition. lib/library.ts adds the kind, slug and
// "How to make it" intro, and holds what differs between the two collections.

// PROTOTYPE: one hook has a real clip to show the client how video displays. In production the CMS
// (Sanity + Mux) makes `preview` and `poster` from the uploaded video automatically.
export type EntryVideo = {
  src: string; // full clip with sound, shown on the detail page
  preview: string; // short silent loop for the tile: 0:00 to about a second after the moment
  poster: string; // first frame, shown until the video can play
};

// What a video is for. A fixed set so it can become a library filter; keep it to these five.
export const objectives = ["Educate", "Entertain", "Inspire", "Build trust", "Sell"] as const;
export type Objective = (typeof objectives)[number];

// One shot of the storyboard ("How to make it"). `sketch` picks the line drawing; `lands` marks the shot where the
// hook lands, which gets the moment dot. A storyboard holds the film and edit directions itself, shot by shot, so an
// entry with one has no separate `steps` list.
export type Shot = {
  title: string; // "Land the question"
  from: string; // m:ss.t
  to?: string; // m:ss.t; open-ended when missing ("0:02.0 →")
  say: string;
  onScreen: string;
  film: string; // framing and how to shoot it
  edit?: string; // what to do with it in the edit, when there is something
  sketch: "face" | "face-caption" | "hands" | "waist";
  caption?: string; // text burned in on the sketch
  lands?: boolean;
};

export type Draft = {
  name: string;
  category: string;
  at: string; // m:ss.t: when a hook lands, or when a transition cuts
  photo: string; // /assets/img/photo-<id>-{160,320,500}.webp
  height: number; // intrinsic height at 500 wide
  saved?: boolean; // saved by default (filled dot); the visitor's own choice is kept in localStorage
  video?: EntryVideo; // the entry's own clip; when set it replaces the photo on the tile and the detail page
  why: string;
  when: string;
  howIntro?: string;
  // Optional detail fields. A section only shows when its field is set.
  objectives?: Objective[]; // under "When to use it"
  industries?: string[]; // "At a glance": industries with a real example, most relevant first
  effort?: { level: 1 | 2 | 3; notes: string[] }; // 1 easy, 2 medium, 3 hard: overall effort to get it right
  onCamera?: string[]; // "Face", "Voice over hands", "Text only"
  pairsWith?: string[]; // names of transitions in the catalogue
} & (
  // "How to make it": a storyboard, or (until an entry has one) a list of steps.
  | { storyboard: Shot[]; steps?: never }
  | { steps: string[]; storyboard?: never } // each starts "Film:" or "Edit:"
);

// Stand-in photographs (credited on /credits).
export const P = {
  carrots: { photo: "f197150885", height: 746 },
  makeup: { photo: "f186271919", height: 746 },
  latte: { photo: "f179456555", height: 889 },
  skate: { photo: "f348734", height: 667 },
  pottery: { photo: "f140046025", height: 746 },
  gimbal: { photo: "f154928803", height: 667 },
  veg: { photo: "f195693277", height: 667 },
  ringlight: { photo: "f116686145", height: 746 },
  window: { photo: "f116757738", height: 746 },
};
