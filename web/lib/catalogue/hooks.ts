// The hook catalogue. "Ask the question" carries the copy from the "03 Hook detail" screen in
// design/hooked-design-system.figcraft; names, categories and times of the first eight come from
// "01 Library · All", and "More question hooks" names three more. Everything else is DRAFT copy to be
// replaced by the real catalogue. Photographs are the stand-ins credited on /credits.

import { P, type Draft } from "./types";

export const hookCategories = ["Questions", "POV", "Before / after", "Hot take", "Tutorial"] as const;

const drafts: Draft[] = [
  {
    name: "Ask the question", category: "Questions", at: "0:01.2", ...P.carrots, saved: true,
    video: {
      src: "/assets/video/ask-the-question.mp4",
      preview: "/assets/video/ask-the-question-preview.mp4",
      poster: "/assets/video/ask-the-question-poster.webp",
    },
    why: "A question the viewer can't answer in their head opens a loop. Leaving now feels like losing something, so they stay to close it.",
    when: "Openings for tutorials, myth-busters and stories with a twist. Works best when you can show the answer on camera.",
    howIntro: "Four shots, under three seconds. Film it in one take, then make two cuts.",
    objectives: ["Educate", "Entertain", "Build trust"],
    industries: ["Food & drink", "Beauty", "Fitness", "Crafts", "Coaching", "Personal brand"],
    effort: { level: 1, notes: ["Phone only", "One take"] },
    onCamera: ["Face", "Voice over hands"],
    pairsWith: ["Jump to the point", "Ramp into the cut"],
    storyboard: [
      {
        title: "Start mid-word", from: "0:00.0", to: "0:00.4", sketch: "face",
        say: "“What’s the one…”", onScreen: "nothing yet",
        film: "phone vertical at eye level, face in the top third. Straight into the lens: no hello, no intro.",
        edit: "the first frame is the first word.",
      },
      {
        title: "Land the question", from: "0:00.4", to: "0:01.2", sketch: "face-caption", lands: true,
        caption: "What’s the one knife mistake ruining your carrots?",
        say: "“…knife mistake ruining your carrots?”", onScreen: "the question, two lines at most, inside the safe zone",
        film: "same shot, no cut. Do three takes at different speeds; keep one that ends before 1.5 s.",
        edit: "burn the question in as a caption.",
      },
      {
        title: "Show the mistake", from: "0:01.2", to: "0:02.0", sketch: "hands", caption: "Mistake #1",
        say: "nothing, let it play", onScreen: "“Mistake #1”", film: "top-down on your hands", edit: "hard cut from the face.",
      },
      {
        title: "Hold the answer", from: "0:02.0", sketch: "waist",
        say: "“Most people do this…”", onScreen: "nothing", film: "back to waist-up, answer at the very end",
      },
    ],
  },
  // DRAFT copy from here on.
  {
    name: "The wrong way first", category: "Before / after", at: "0:00.8", ...P.makeup,
    why: "Watching someone get it wrong is uncomfortable. The viewer stays for the fix because the mistake already feels familiar.",
    when: "Beauty, cooking and DIY, where the common mistake is easy to show. Skip it when the wrong way could hurt someone.",
    steps: [
      "Film: start mid-mistake, hands already doing it the wrong way.",
      "Film: hold the frame steady so the mistake is clear without a voiceover.",
      "Film: shoot the right way from the same angle so the cut lines up.",
      "Edit: put a short 'not like this' caption on the first frame.",
      "Edit: cut to the right way on the beat at 0:00.8.",
    ],
  },
  {
    name: "POV: you just found out", category: "POV", at: "0:01.5", ...P.latte,
    why: "The viewer steps into a moment of discovery. Second person makes it their surprise, not yours.",
    when: "Reveals, small wins and insider tips. Skip it when there is nothing to find out in the first two seconds.",
    steps: [
      "Film: shoot from your own eye line, phone held where your eyes are.",
      "Film: move toward the thing being found, slowly, no zoom.",
      "Film: stop the moment it fills the top half of the frame.",
      "Edit: caption 'POV: you just found out…' from the first frame.",
      "Edit: cut the clip so the reveal lands at 0:01.5.",
    ],
  },
  {
    name: "Unpopular opinion", category: "Hot take", at: "0:00.6", ...P.skate,
    why: "A claim people want to argue with keeps them watching to see if you can back it up.",
    when: "When you have a real reason for the take. Skip it when the opinion is only there for the comments.",
    steps: [
      "Film: say the opinion in one sentence, straight to camera.",
      "Film: keep your face in the top third, plain background.",
      "Film: record the reason as a second take, shorter than the first.",
      "Edit: start on the first word, no breath before it.",
      "Edit: caption the opinion in quotes, one line.",
    ],
  },
  {
    name: "Three things nobody tells you", category: "Tutorial", at: "0:02.1", ...P.pottery,
    why: "A number promises an end, and 'nobody tells you' promises something the viewer hasn't heard.",
    when: "Crafts, skills and jobs with hidden steps. Skip it when the three things are common knowledge.",
    steps: [
      "Film: open on the finished piece, then the hands at work.",
      "Film: one shot per thing, each under three seconds.",
      "Film: keep the camera in one place for all three shots.",
      "Edit: count on screen: 1, 2, 3, top left.",
      "Edit: land the first thing at 0:02.1.",
    ],
  },
  {
    name: "Watch till the end", category: "Questions", at: "0:01.9", ...P.gimbal, saved: true,
    why: "It names the payoff without giving it away, so leaving early means missing it.",
    when: "Short clips with a real twist at the end. Skip it when the end is not worth the wait.",
    steps: [
      "Film: say 'watch till the end' while the setup is already moving.",
      "Film: frame the payoff so it is hidden until the last second.",
      "Film: keep the whole clip under fifteen seconds.",
      "Edit: no cuts that give the ending away early.",
      "Edit: the hook lands on 'end' at 0:01.9.",
    ],
  },
  {
    name: "Day 1 vs day 100", category: "Before / after", at: "0:01.0", ...P.veg,
    why: "Progress is satisfying to watch, and the gap between the two days is the story.",
    when: "Any skill or project you have filmed over time. Skip it without real day 1 footage.",
    steps: [
      "Film: day 1 and day 100 from the same angle and distance.",
      "Film: same light if you can, the same hands in frame.",
      "Film: two seconds of each, no more.",
      "Edit: caption 'Day 1' then 'Day 100', same place on screen.",
      "Edit: cut to day 100 at 0:01.0.",
    ],
  },
  {
    name: "Stop scrolling if", category: "POV", at: "0:00.4", ...P.ringlight,
    why: "It speaks to one kind of viewer by name. The people it describes feel picked out.",
    when: "Niche audiences: one job, one hobby, one problem. Skip it when the 'if' fits everyone.",
    steps: [
      "Film: say the line fast, straight to camera.",
      "Film: hand up as if to stop someone, in the first frame.",
      "Film: name the viewer in under five words.",
      "Edit: caption the whole line from frame one.",
      "Edit: the hook lands on 'if' at 0:00.4.",
    ],
  },
  {
    name: "Over the shoulder", category: "POV", at: "0:01.4", ...P.window,
    why: "The viewer stands where you stand. They stay to see what you are looking at.",
    when: "A day-in-the-life, a city walk, a view you want people to see through your eyes.",
    steps: [
      "Film: stand a step behind the subject, phone at shoulder height.",
      "Film: keep the view in the top third of the frame.",
      "Film: walk in slowly; stop when the view opens.",
      "Edit: start the clip mid-step, not standing still.",
      "Edit: cut to the view at 0:01.4.",
    ],
  },
  {
    name: "Guess what it cost", category: "Questions", at: "0:01.4", ...P.pottery,
    why: "Everyone has a guess. Waiting to check it keeps them in the video.",
    when: "Handmade pieces, purchases and builds with a surprising price. Skip it when the price is the only point.",
    steps: [
      "Film: show the thing in full, turning slowly.",
      "Film: ask the question while it is still turning.",
      "Film: record the answer as a separate shot.",
      "Edit: caption 'Guess what it cost' with a price tag mark.",
      "Edit: hold the answer until the last two seconds.",
    ],
  },
  {
    name: "Nobody talks about this", category: "Hot take", at: "0:00.9", ...P.gimbal,
    why: "It promises something left out, and the viewer wants to know if they were left out too.",
    when: "Behind-the-scenes and honest takes on your field. Skip it when everyone does talk about it.",
    steps: [
      "Film: say the line leaning in slightly, as if it is a secret.",
      "Film: medium close-up, plain background.",
      "Film: the point in one sentence after the hook.",
      "Edit: cut the lean-in so it starts on the first word.",
      "Edit: the hook lands at 0:00.9.",
    ],
  },
  {
    name: "Result first", category: "Before / after", at: "0:00.8", ...P.carrots,
    why: "The finished thing is the promise. The viewer stays to see how you got there.",
    when: "Cooking, crafts and makeovers with a result that looks good in one frame.",
    steps: [
      "Film: the finished result in the best light you have.",
      "Film: the first step from the same angle.",
      "Film: two or three short steps between them.",
      "Edit: open on the result for under a second.",
      "Edit: cut back to the start at 0:00.8.",
    ],
  },
  {
    name: "Do this, not that", category: "Tutorial", at: "0:01.6", ...P.makeup,
    why: "Two choices side by side are quick to judge. The viewer checks which one they do.",
    when: "Tips with a clear right and wrong. Skip it when both ways are fine.",
    steps: [
      "Film: 'not that' first, then 'do this', same framing.",
      "Film: hands in frame for both, nothing else moving.",
      "Film: each shot two seconds.",
      "Edit: a cross and a tick in the same corner.",
      "Edit: the switch lands at 0:01.6.",
    ],
  },
  {
    name: "Which one would you pick?", category: "Questions", at: "0:01.6", ...P.makeup,
    why: "A choice asks the viewer to take part. They watch to see if their pick wins.",
    when: "Two or three options that look different at a glance. Skip it when the answer is obvious.",
    steps: [
      "Film: the options side by side, in one shot.",
      "Film: point to each one as you name it.",
      "Film: the answer as a separate shot.",
      "Edit: number each option on screen.",
      "Edit: the question lands at 0:01.6.",
    ],
  },
  {
    name: "Countdown list", category: "Tutorial", at: "0:01.5", ...P.veg,
    why: "Counting down promises an order and a best one last.",
    when: "Rankings and tips where the last one is the strongest.",
    steps: [
      "Film: one shot per item, each from the same spot.",
      "Film: the number said aloud at the start of each shot.",
      "Film: the best item last.",
      "Edit: big number top left for each item.",
      "Edit: the first number lands at 0:01.5.",
    ],
  },
  {
    name: "I was wrong about", category: "Hot take", at: "0:01.0", ...P.ringlight,
    why: "Admitting a mistake is rare and disarming. The viewer wants to know what changed your mind.",
    when: "When your view really changed. Skip it as a setup for a sales pitch.",
    steps: [
      "Film: say the line plainly, no smile.",
      "Film: close-up, soft light from one side.",
      "Film: the old view and the new one, a sentence each.",
      "Edit: start on 'I'.",
      "Edit: the hook lands on 'about' at 0:01.0.",
    ],
  },
  {
    name: "POV: first day on the job", category: "POV", at: "0:01.2", ...P.skate,
    why: "Everyone remembers a first day. The viewer lives it with you.",
    when: "Jobs, sports and hobbies with a steep start. Skip it without a clear first-day moment.",
    steps: [
      "Film: from your own eye line, walking in.",
      "Film: the first thing that goes wrong, as it happens.",
      "Film: one shot, no cuts if you can.",
      "Edit: caption 'POV: first day on the job'.",
      "Edit: the moment lands at 0:01.2.",
    ],
  },
  {
    name: "Light switch", category: "Before / after", at: "0:01.9", ...P.ringlight,
    why: "A sudden change of light reads as a transformation before anything else changes.",
    when: "Rooms, makeup and setups where the light is the difference.",
    steps: [
      "Film: the dim version first, phone on a stand.",
      "Film: flip the light without moving the phone.",
      "Film: hold the bright version for three seconds.",
      "Edit: no transition, a straight cut on the switch.",
      "Edit: the switch lands at 0:01.9.",
    ],
  },
  {
    name: "The one-minute fix", category: "Tutorial", at: "0:00.7", ...P.window,
    why: "A small time cost for a fix makes the video feel worth finishing.",
    when: "Quick repairs and settings people put off. Skip it when the fix takes longer.",
    steps: [
      "Film: the problem in one shot.",
      "Film: each step of the fix close up.",
      "Film: the fixed result from the first shot's angle.",
      "Edit: a running timer in the corner.",
      "Edit: the hook lands at 0:00.7.",
    ],
  },
  {
    name: "Did you know this?", category: "Questions", at: "0:00.9", ...P.latte,
    why: "A fact framed as a question makes the viewer check what they already know.",
    when: "Surprising facts about everyday things. Skip it when the fact is well known.",
    steps: [
      "Film: the everyday thing in close-up.",
      "Film: ask the question as your hand points to it.",
      "Film: the fact as a short second shot.",
      "Edit: caption the question from the first frame.",
      "Edit: the question lands at 0:00.9.",
    ],
  },
];

// DRAFT objectives and industries for the draft hooks, so the library's objective and industry filters have
// something to show. Replace with the editors' tags from the CMS.
const draftTags: Record<string, Pick<Draft, "objectives" | "industries">> = {
  "The wrong way first": { objectives: ["Educate"], industries: ["Beauty", "Food & drink"] },
  "POV: you just found out": { objectives: ["Entertain", "Inspire"], industries: ["Food & drink", "Personal brand"] },
  "Unpopular opinion": { objectives: ["Entertain", "Build trust"], industries: ["Coaching", "Personal brand", "Fitness"] },
  "Three things nobody tells you": { objectives: ["Educate"], industries: ["Crafts", "Coaching"] },
  "Watch till the end": { objectives: ["Entertain"], industries: ["Personal brand", "Food & drink"] },
  "Day 1 vs day 100": { objectives: ["Inspire"], industries: ["Fitness", "Crafts"] },
  "Stop scrolling if": { objectives: ["Sell", "Educate"], industries: ["Coaching", "Beauty"] },
  "Over the shoulder": { objectives: ["Educate"], industries: ["Crafts", "Personal brand"] },
  "Guess what it cost": { objectives: ["Entertain", "Sell"], industries: ["Crafts", "Food & drink"] },
  "Nobody talks about this": { objectives: ["Build trust", "Educate"], industries: ["Coaching", "Fitness"] },
  "Result first": { objectives: ["Sell", "Inspire"], industries: ["Beauty", "Food & drink"] },
  "Do this, not that": { objectives: ["Educate"], industries: ["Beauty", "Fitness"] },
  "Which one would you pick?": { objectives: ["Entertain", "Sell"], industries: ["Beauty", "Food & drink"] },
  "Countdown list": { objectives: ["Educate"], industries: ["Food & drink", "Coaching"] },
  "I was wrong about": { objectives: ["Build trust"], industries: ["Personal brand", "Fitness"] },
  "POV: first day on the job": { objectives: ["Entertain"], industries: ["Personal brand"] },
  "Light switch": { objectives: ["Inspire", "Sell"], industries: ["Beauty"] },
  "The one-minute fix": { objectives: ["Educate"], industries: ["Beauty", "Crafts"] },
  "Did you know this?": { objectives: ["Educate", "Entertain"], industries: ["Food & drink", "Fitness"] },
};

export const hookDrafts: Draft[] = drafts.map((d) => ({ ...draftTags[d.name], ...d }));
