// Content for the homepage. Photographs are stand-ins (credits in /credits).

export type Clip = {
  name: string;
  category: string;
  lands: string;
  photo: string; // id under /assets/img/photo-<id>-{160,320,500}.webp
  height: number; // intrinsic height at 500 wide
  objectPosition?: string;
};

export const heroClips: Clip[] = [
  { name: "Result first", category: "Cooking", lands: "0:00.8", photo: "f197150885", height: 746 },
  { name: "Question to camera", category: "Talking head", lands: "0:01.1", photo: "f154928803", height: 667, objectPosition: "30% 50%" },
  { name: "Hands close-up", category: "Craft", lands: "0:01.2", photo: "f140046025", height: 746 },
  { name: "Mid-action start", category: "Sport", lands: "0:00.6", photo: "f348734", height: 667 },
  { name: "Light switch", category: "Beauty", lands: "0:01.9", photo: "f116686145", height: 746 },
  { name: "Before and after", category: "Beauty", lands: "0:02.1", photo: "f186271919", height: 746 },
];

export const libraryRows: { name: string; category: string; lands: string; selected?: boolean }[] = [
  { name: "Result first", category: "Cooking", lands: "0:00.8" },
  { name: "Over the shoulder", category: "Lifestyle", lands: "0:01.4", selected: true },
  { name: "Question to camera", category: "Talking head", lands: "0:01.1" },
  { name: "Mid-action start", category: "Sport", lands: "0:00.6" },
  { name: "Hands close-up", category: "Craft", lands: "0:01.2" },
  { name: "Light switch", category: "Beauty", lands: "0:01.9" },
  { name: "The wrong way first", category: "Tutorial", lands: "0:02.3" },
  { name: "Countdown list", category: "Tutorial", lands: "0:01.5" },
  { name: "Sound cut", category: "Any", lands: "0:00.9" },
  { name: "Before and after", category: "Beauty", lands: "0:02.1" },
  { name: "Top shot pour", category: "Food", lands: "0:01.6" },
];

export const openHook = {
  name: "Over the shoulder",
  category: "Lifestyle",
  lands: "0:01.4",
  photo: "f116757738",
  height: 746,
  when: "A day-in-the-life, a city walk, a view you want people to see through your eyes.",
  why: "The viewer stands where you stand. They stay to see what you are looking at.",
  film: [
    "Stand a step behind the subject, phone at shoulder height.",
    "Keep the view in the top third of the frame.",
    "Walk in slowly; stop when the view opens.",
    "Film eight seconds, steady, no zoom.",
  ],
  edit: [
    "Start the clip mid-step, not standing still.",
    "Cut to the view at 0:01.4.",
    "Put the caption above the shoulder line.",
    "Keep the room sound for the first second.",
  ],
};

export const faqs: { q: string; a: string; assumed?: boolean }[] = [
  { q: "What is a hook?", a: "The first one to three seconds of a short video: the part that decides whether someone keeps watching." },
  { q: "What does each hook include?", a: "Its name, when to use it, why it works, the shots to film and how to edit them." },
  { q: "What does the red dot on a hook mean?", a: "It marks the moment the hook lands. The time beside it reads minutes, seconds and tenths." },
  { q: "Which platforms do the hooks fit?", a: "Any vertical 9:16 video: TikTok, Instagram Reels and YouTube Shorts." },
  { q: "Do I need a camera to film a hook?", a: "No. Every hook is written to be filmed on a phone.", assumed: true },
  { q: "Are new hooks added?", a: "Yes. The library is edited by hand, and new hooks are added to the top of the list." },
];

export function photoSrc(id: string, w: 160 | 320 | 500 = 320) {
  return `/assets/img/photo-${id}-${w}.webp`;
}

export function photoSrcSet(id: string) {
  return `${photoSrc(id, 160)} 160w, ${photoSrc(id, 320)} 320w, ${photoSrc(id, 500)} 500w`;
}
