# Hooked

**A video inspiration library of hooks and transitions for social media video.**

Creators open Hooked to find a proven way to start a video (a *hook*) or to move between shots (a *transition*).
Each entry is a short vertical clip. It explains **why it works**, **when to use it** and **how to film and edit it**.

---

## The problem

Most short videos lose viewers in the first second. Creators know they need a "hook", but inspiration is
scattered across feeds, and saved videos don't explain *why* they work or *how* to copy them. Hooked collects
these techniques in one library, sorted, searchable and explained.

## Who it's for

- Creators on TikTok, Instagram Reels and YouTube Shorts
- Social media managers and in-house content teams
- Video editors and agencies that need a quick reference before a shoot

---

## Front end: the library

### Browse
- Two collections: **Hooks** (`/`, the front page) and **Transitions** (`/transitions`).
- A grid of tiles. Each tile plays a short, silent preview loop and shows the time the hook lands
  (for example `● 0:01.2`).
- Visitors can **save** entries. Saved entries are kept in the browser (localStorage) for now.

### Entry detail
Each hook or transition opens on its own page (`/hooks/[slug]`, `/transitions/[slug]`) with:

| Section | What it answers |
|---|---|
| **Why it works** | The psychology behind it, such as an open loop, curiosity, discomfort or a promised payoff. |
| **When to use it** | The formats and niches it suits, and when to skip it. |
| **How to make it** | A storyboard: one card per shot, each with what to say, what's on screen, and how to **film** and **edit** it. Entries without a storyboard yet show a list of **Film:** and **Edit:** steps. |
| **The moment** | The exact timestamp where the hook lands or the transition cuts. |
| **The clip** | The full example video with sound. |

### Filter system
**Now:** filter by category, with a count for each category. The filter is kept in the URL (`?category=…`),
so a filtered view can be shared as a link.

- Hook categories: Questions, POV, Before / after, Hot take, Tutorial
- Transition categories: Match cut, Whip pan, Jump cut, Mask, Speed ramp

**Planned (deep filter):** combine several filters at once, such as:
- Platform (TikTok, Reels, Shorts)
- Niche or industry (beauty, food, tech, fitness, B2B…)
- Format (talking head, faceless, voiceover, B-roll, tutorial)
- Difficulty and gear needed (phone only, gimbal, lighting)
- Hook length or time to land
- Mood or tone (funny, dramatic, educational)
- Free-text search, plus sorting (newest, most saved)

---

## Back end: the CMS

The editorial team adds and updates entries in a CMS. No code is needed.

**Planned stack:** **Sanity** (content) + **Mux** (video).

Workflow for an editor:
1. Upload the full clip. Mux makes the **preview loop** and the **poster frame** automatically.
2. Fill in the name, collection (hook or transition), category and the timestamp of the moment.
3. Write *Why it works*, *When to use it* and the *Film / Edit* steps.
4. Add filter tags (platform, niche, format, difficulty…).
5. Publish. The entry appears in the library.

### Content model (one entry)
```ts
{
  name: string;            // "Ask the question"
  kind: "hook" | "transition";
  category: string;        // "Questions"
  at: string;              // "0:01.2": when the hook lands / the cut happens
  video: {
    src: string;           // full clip with sound (detail page)
    preview: string;       // short silent loop (tile)
    poster: string;        // first frame
  };
  why: string;
  when: string;
  howIntro?: string;
  storyboard?: {           // one card per shot, with its own film and edit directions
    title: string; from: string; to?: string;
    say: string; onScreen: string; film: string; edit?: string;
  }[];
  steps?: string[];        // only without a storyboard; each starts with "Film:" or "Edit:"
  // planned: platform[], niche[], format[], difficulty, gear[]
}
```

---

## Current state

This is a **prototype**.

- **Web app:** Next.js 16 + React 19 + TypeScript, in [`web/`](web/).
- **Content:** 20 hooks and 10 transitions are hard-coded in [`web/lib/catalogue/`](web/lib/catalogue/).
  Only *Ask the question* has a real video and final copy. The rest is draft copy with stand-in photographs
  (credited on `/credits`).
- **Pages:** Hooks library (the front page), Transitions library, entry detail, credits, privacy, terms.
  The marketing homepage is hidden: its code is kept in `web/components/HomePage.tsx`, but no page shows it.
- **Not built yet:** CMS, video pipeline, deep filter, search, user accounts (saves only live in the browser).

## Design

**Art direction: "Lights Down" + Rec Dot.** Hooked looks like a screening room with the camera rolling:

- A **black masthead** at the top of every page, holding a big title.
- A **white sheet** below it with the filters, the grid and the detail pages.
- **One accent colour:** a red recording dot (`#D9251B`). It marks "the moment": the logo, the moment a hook
  lands, saved entries and the active filter.
- All the other colours are pure greys, so the clips are the only colour on screen.

Files: [`art-direction/`](art-direction/) (direction, palette), [`design/`](design/) (design system, tokens,
screen mock-ups), [`homepage/`](homepage/) (static homepage build).

---

## Folder map

| Folder | Contents |
|---|---|
| `web/` | The Next.js app (library, detail pages, hidden homepage) |
| `web/lib/catalogue/` | Hook and transition data (to be replaced by the CMS) |
| `web/components/library/` | Grid, tiles, filters, player, detail page, save toggle |
| `art-direction/` | Art direction document, palette, final visual sheet |
| `design/` | Design system file, tokens, mock-ups (local only, not in the repo) |
| `homepage/` | Static HTML version of the marketing homepage (local only, not in the repo) |

## Run locally

```bash
cd web
npm install
npm run dev
```

Open <http://localhost:3000>.

---

## Roadmap

1. **CMS:** set up Sanity schemas for hooks and transitions, and connect Mux for upload, previews and posters.
2. **Content:** replace the draft entries and stand-in photos with real clips and final copy.
3. **Deep filter:** add multi-select filters, tags, search and sorting.
4. **Accounts:** sign-in so saved entries follow the user across devices. Collections or boards later.
5. **Growth:** new entries each week, "trending" hooks, and per-platform guides.
