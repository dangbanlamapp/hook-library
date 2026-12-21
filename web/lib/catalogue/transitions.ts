// The transition catalogue. All DRAFT copy, to be replaced by the real catalogue. Photographs are the
// stand-ins credited on /credits. `at` is the moment of the cut, from the start of the clip shown.

import { P, type Draft } from "./types";

export const transitionCategories = ["Match cut", "Whip pan", "Jump cut", "Mask", "Speed ramp"] as const;

export const transitionDrafts: Draft[] = [
  {
    name: "Hand over the lens", category: "Mask", at: "0:01.4", ...P.ringlight, saved: true,
    why: "The screen goes dark for a beat, so the eye accepts that anything can be on the other side.",
    when: "Outfit changes, room reveals and before / after. Skip it when the two shots are in different light.",
    steps: [
      "Film: move your palm toward the lens until the frame is fully covered.",
      "Film: change what you need, then start the next shot with your palm still covering the lens.",
      "Film: pull the palm away at the same speed it came in.",
      "Edit: cut on the frame where the palm covers the lens completely.",
      "Edit: the cut lands at 0:01.4. Add a soft whoosh on the cut.",
    ],
  },
  {
    name: "Whip to the reveal", category: "Whip pan", at: "0:00.9", ...P.window,
    why: "Motion blur hides the cut. The viewer feels carried to the new place instead of dropped there.",
    when: "Travel, new places and 'and then' moments. Skip it in small rooms where the blur shows walls.",
    steps: [
      "Film: end the first shot with a fast pan to the right, wrist only.",
      "Film: start the second shot mid-pan, moving the same way, and settle on the subject.",
      "Film: keep the phone at the same height in both shots.",
      "Edit: cut inside the blur, two or three frames from each side.",
      "Edit: the cut lands at 0:00.9.",
    ],
  },
  {
    name: "Same shape, new place", category: "Match cut", at: "0:01.6", ...P.latte,
    why: "Two shots that share a shape read as one idea. The match makes the cut feel planned, not random.",
    when: "Recipes, travel diaries and product stories with round or framed things. Skip it without a clear shape.",
    steps: [
      "Film: frame the first shape dead centre, phone on a stand.",
      "Film: find a second thing with the same shape and size, and frame it the same way.",
      "Film: hold each shot still for two seconds.",
      "Edit: line the two shapes up using onion skin or a guide.",
      "Edit: the cut lands at 0:01.6.",
    ],
  },
  {
    name: "Jump to the point", category: "Jump cut", at: "0:00.7", ...P.gimbal,
    why: "Cutting out pauses keeps the energy up and tells the viewer you won't waste their time.",
    when: "Talking-head tips and explainers. Skip it when the pauses carry emotion.",
    steps: [
      "Film: talk straight to camera, phone locked off.",
      "Film: say each point as its own short sentence.",
      "Film: leave a beat of silence between sentences so they are easy to cut.",
      "Edit: remove every pause and breath between sentences.",
      "Edit: punch in 10% on every second cut so it doesn't look like a glitch.",
    ],
  },
  {
    name: "Slow down on the moment", category: "Speed ramp", at: "0:01.8", ...P.skate,
    why: "Slowing down says 'look at this'. The contrast with the fast part makes the moment feel bigger.",
    when: "Tricks, pours and anything with a peak. Skip it when the clip has no single best moment.",
    steps: [
      "Film: shoot at 60 fps or more so the slow part stays smooth.",
      "Film: start well before the moment and keep filming after it.",
      "Film: keep the subject in the top half of the frame.",
      "Edit: play the lead-in at 1.5x, then ramp to 0.3x on the moment.",
      "Edit: the ramp starts at 0:01.8. Ramp back to 1x after a second.",
    ],
  },
  {
    name: "Walk past the camera", category: "Mask", at: "0:02.0", ...P.veg,
    why: "Something crossing the frame wipes the shot away, so the change feels physical.",
    when: "Outfit and location changes, and day-to-night. Skip it when there is no one to cross the frame.",
    steps: [
      "Film: someone walks close past the lens, filling the frame.",
      "Film: start the second shot with the same person walking past again.",
      "Film: both shots from the same height.",
      "Edit: cut on the frame where the body fills the screen.",
      "Edit: the cut lands at 0:02.0.",
    ],
  },
  {
    name: "Action to action", category: "Match cut", at: "0:01.1", ...P.pottery,
    why: "A movement that starts in one shot and ends in another links them. The viewer follows the hands, not the cut.",
    when: "Crafts, cooking and sport, where the same movement repeats. Skip it when the movements don't match.",
    steps: [
      "Film: start a movement, like a throw or a reach, and finish it off frame.",
      "Film: in the new shot, finish the same movement from the same side.",
      "Film: keep the hands the same size in both frames.",
      "Edit: cut in the middle of the movement.",
      "Edit: the cut lands at 0:01.1.",
    ],
  },
  {
    name: "Spin into the next day", category: "Whip pan", at: "0:01.3", ...P.makeup,
    why: "A turn of the head or body sells the time jump. It looks like one move, not two days.",
    when: "Day-in-the-life and get-ready-with-me. Skip it when the background changes a lot.",
    steps: [
      "Film: turn away from the camera quickly at the end of the first shot.",
      "Film: start the next shot mid-turn, facing away, and turn back to camera.",
      "Film: same spot, same framing, different day.",
      "Edit: cut on the frame where your face is hidden.",
      "Edit: the cut lands at 0:01.3.",
    ],
  },
  {
    name: "Ramp into the cut", category: "Speed ramp", at: "0:01.0", ...P.carrots,
    why: "Speeding up into a cut gives it a push. The new shot lands like a beat drop.",
    when: "Edits cut to music. Skip it on calm, slow videos.",
    steps: [
      "Film: two shots with movement in the same direction.",
      "Film: 60 fps if you can.",
      "Film: end the first shot and start the second while moving.",
      "Edit: speed the last half second of the first shot up to 3x, and start the second at 3x.",
      "Edit: ease both back to 1x. The cut lands at 0:01.0, on the beat.",
    ],
  },
  {
    name: "Same frame, new outfit", category: "Jump cut", at: "0:00.8", ...P.window,
    why: "Only one thing changes between frames, so the change is all the viewer sees.",
    when: "Outfits, hair and room styling. Skip it when the phone can't stay in exactly the same place.",
    steps: [
      "Film: phone on a stand, and mark where you stand with tape.",
      "Film: one pose per look, the same pose each time.",
      "Film: hold each look for two seconds.",
      "Edit: cut on the beat, one look per beat.",
      "Edit: the first cut lands at 0:00.8.",
    ],
  },
];
