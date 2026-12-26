# Hooked

**An internal video inspiration library of hooks and transitions for social media video.**

The team opens Hooked to find a proven way to start a video (a *hook*) or to move between shots (a *transition*).
Each entry is a short vertical clip. It explains **why it works**, **when to use it** and **how to film and edit it**.

---

## Internal tool, not a public site

Hooked is used by our own team. This decision (December 2026) replaces the earlier plan for a public website:

- The **library is the front page** (`/`). The marketing homepage is hidden; don't bring it back or link to it.
- Pages open on the tool itself. The library starts with the **Hooks / Transitions switch**, then the filters
  and the grid. **Don't add** hero headings, subheadings, intro text or other marketing copy.
- Search engines are told not to index the site. That is not access control: there is no login yet, so anyone
  with the address can open a deployed copy.

---

## The problem

Most short videos lose viewers in the first second. Creators know they need a "hook", but inspiration is
scattered across feeds, and saved videos don't explain *why* they work or *how* to copy them. Hooked collects
these techniques in one library, sorted, searchable and explained.

## Who it's for

Our own team, when planning, filming or editing short videos for TikTok, Instagram Reels and YouTube Shorts.

---

## Front end: the library

### Browse
- Two collections: **Hooks** (`/`, the front page) and **Transitions** (`/transitions`).
- A grid of tiles. Each tile shows a still image and the time the hook lands (for example `● 0:01.2`). On hover or
  keyboard focus it plays the clip's opening in a silent loop, until a second after the moment (at least 3 seconds).
  Nothing plays on its own.
- Closing an entry returns to the same spot in the library: same filter, scroll position and tiles loaded
  (`web/lib/libraryPlace.ts`).
- Users can **save** entries with the bookmark on a tile or the Save button on an entry. The **Collection** tab in the
  top nav (`/collection`) has a live count and shows them, last saved first, filtered by All / Hooks / Transitions.
  Saved entries are kept in the browser (localStorage) for now (`web/lib/saved.ts`).

### Entry detail
Each hook or transition opens on its own page (`/hooks/[slug]`, `/transitions/[slug]`) with:

| Section | What it answers |
|---|---|
| **Why it works** | The psychology behind it, such as an open loop, curiosity, discomfort or a promised payoff. |
| **When to use it** | The formats and niches it suits, and when to skip it. |
| **Tags** | Every tag in one place: category, goal, industry, effort, on camera and paired transitions. Each tag opens the library filtered to similar entries; a paired transition opens its own page. |
| **How to make it** | A storyboard: one card per shot, each with what to say, what's on screen, and how to **film** and **edit** it. Entries without a storyboard yet show a list of **Film:** and **Edit:** steps. |
| **The moment** | The exact timestamp where the hook lands or the transition cuts. |
| **The clip** | The full example video with sound. |

### Filter system
**Now:** pick one category, then narrow it with the tag menus: Goal, Industry, Effort, Setup (the effort notes, such
as "Phone only"), On camera and Pairs with. Tags in the same menu widen the result (Beauty *or* Fitness); different
menus narrow it (Beauty *and* Educate). Every choice shows how many entries it leaves. The filters are kept in the
URL (`?category=…&objective=…&industry=…`), so a filtered view can be shared as a link.

The menus list only the tags that published entries use, so a new tag appears by itself, and a collection without
tags shows only its categories. Code: `web/lib/library.ts` and `web/components/library/TagFilters.tsx`.

- Hook categories at the start: Questions, POV, Before / after, Hot take, Tutorial
- Transition categories at the start: Match cut, Whip pan, Jump cut, Mask, Speed ramp

**Planned (deep filter):** more kinds of tag, such as:
- Platform (TikTok, Reels, Shorts)
- Format (talking head, faceless, voiceover, B-roll, tutorial)
- Difficulty and gear needed (phone only, gimbal, lighting)
- Hook length or time to land
- Mood or tone (funny, dramatic, educational)
- Free-text search, plus sorting (newest, most saved)

---

## Back end: the CMS

The editorial team adds and updates entries in the **Sanity Studio** ([`studio/`](studio/)). No code is needed.
The site reads published entries through [`web/lib/content.ts`](web/lib/content.ts); an edit shows a few seconds
after publishing, on the second or third reload.

**Stack:** **Sanity** holds everything: text, photos and videos. Clips are short (10–15 seconds), so they are uploaded
straight to Sanity, which serves each file as it was uploaded: an MP4 (H.264) of 20 MB or less. If clips get long or
numerous, move them to a video service such as Mux. The Sanity project is `video-hooks` (`lezfin41`), with a public
dataset: anyone with the project ID can read published entries.

**Categories and tags** (goals, industries, on camera) are documents in the Studio, listed under *Categories* and *Tags*:
add, rename or delete them there, no code needed. Entries refer to them, so a new name shows on every entry, and Sanity
won't delete one that an entry still uses. Setup tags are typed freely on each entry (*Effort → Notes*). The three effort
levels and the kinds of tag themselves are fixed in code. Schemas: `studio/schemaTypes/documents/tags.ts`.

**Preview, with click-to-edit:** the Studio's *Preview* tool shows the real site beside the fields, drafts included. Click a
name, *Why it works*, *When to use it*, a step or a storyboard text to open its field; the page follows as you type. A Studio
run locally previews the site at `localhost:3000`; the hosted Studio previews the site on Vercel. Code: `web/lib/drafts.ts` and
`studio/preview.ts`. It needs, once per place:
- **The site:** a Sanity token with Viewer rights, as `SANITY_API_READ_TOKEN`. Locally in `web/.env.local`; online in the
  Vercel project's environment variables (Production), then redeploy. Never commit it.
- **The hosted Studio:** the site on Vercel asks for a login, which would block the preview. Save Vercel's *Protection Bypass
  for Automation* secret in the Studio's *Preview access* tool. Everyone who can sign in to the Studio can then open the site
  in the preview.

**From a video, with AI:** in Claude Code, run `/add-video <file>` ([`.claude/skills/add-video/`](.claude/skills/add-video/)).
It watches the clip, fills in every field, makes the tile's still and hover preview, and saves a draft for an editor to review.
It never publishes. Guide for the team: [`ADD-A-VIDEO.md`](ADD-A-VIDEO.md). Its Sanity half is [`studio/scripts/add-video.ts`](studio/scripts/add-video.ts).

Workflow for an editor, by hand:
1. Upload the full clip as an MP4, or add a stand-in photo until there is one. Without a
   still and preview, the tile shows the clip's first frame and plays its start on hover. Make both with the add-video
   command ([`ADD-A-VIDEO.md`](ADD-A-VIDEO.md#fix-something)).
2. Fill in the name, collection (hook or transition), category and the timestamp of the moment.
3. Write *Why it works*, *When to use it* and the *Film / Edit* steps.
4. Add filter tags (platform, niche, format, difficulty…).
5. Publish. The entry appears in the library.

### Content model (one entry)
Schemas: [`studio/schemaTypes/`](studio/schemaTypes/). The `video` shape below is what the site plays.
```ts
{
  name: string;            // "Ask the question"
  kind: "hook" | "transition";
  category: string;        // "Questions"
  at: string;              // "0:01.2": when the hook lands / the cut happens
  video?: { src: string }; // full clip with sound; the tile plays its start if there is no preview
  preview?: { src: string }; // silent loop the tile plays on hover: 0 to a second after the moment, at least 3 s
  still?: { url: string; width: number; height: number }; // frame of the clip the tile shows at rest
  photo?: { url: string; width: number; height: number }; // stand-in until there is a video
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
- **CMS:** Sanity Studio, in [`studio/`](studio/). Deployed at <https://video-hooks.sanity.studio>; run `npm run deploy` in `studio/` to update it.
- **Content:** 20 hooks and 10 transitions live in Sanity.
  Only *Ask the question* has a real video and final copy. The rest is draft copy with stand-in photographs
  (credited on `/credits`).
- **Pages:** Hooks library (the front page), Transitions library, Collection (saved entries), entry detail, credits, privacy, terms.
  An unlisted setup guide for the client is at `/setup-guide` (`web/public/setup-guide.html`); no page links to it.
  The marketing homepage is hidden: its code is kept in `web/components/HomePage.tsx`, but no page shows it.
- **Not built yet:** the planned filters above (platform, format, mood…), search, user accounts (saves only live in the browser).

## Design

**Art direction: "Lights Down" + Rec Dot.** Hooked looks like a screening room with the camera rolling:

- A **black masthead** at the top of every page. In the library it holds only the top nav and the
  Hooks / Transitions switch: this is an internal tool, so there is no heading or intro text.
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
| `web/lib/content.ts` | Loads hooks and transitions from Sanity |
| `web/lib/catalogue/` | Entry types |
| `web/lib/drafts.ts` | Loads drafts for the Studio's Preview tool |
| `studio/` | The Sanity Studio: where editors change the content |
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

Open <http://localhost:3000>. To edit content, run the same commands in `studio/` and open <http://localhost:3333>.

---

## Roadmap

1. **Content:** replace the draft entries and stand-in photos with real clips and final copy.
2. **Deep filter:** add the planned kinds of tag, search and sorting.
3. **Accounts:** sign-in for the team, so saved entries follow the user across devices. Collections or boards later.
4. **Growth:** new entries each week, "trending" hooks, and per-platform guides.
