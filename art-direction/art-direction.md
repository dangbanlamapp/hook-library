# Art direction: Hooked

> **Update, December 2026: Hooked is now an internal tool.** The library's masthead holds only the top nav and
> the Hooks / Transitions switch. Ignore the parts below that ask for a huge page title, a grey second line, an
> intro paragraph or a live count there. Colours, type, the white sheet and the red dot still apply.

> **Direction picked:** round 2, A · Lights Down. **Change requested:** "combine it with the rec dot design
> elements because that match the themes". The recording dot from B · Rec Dot becomes the only accent, which
> replaces Lights Down's exit-sign green. Visual sheet: `final.html`. Colours: `palette.json`.

## Big idea

**Hooked is a screening room with the camera rolling.** Every page opens with the lights down: a black
masthead. A white sheet rises over it like a screen, and the clips play on it. The interface adds only one
light, a red recording dot, and it marks the moment a hook lands.

How it plays out:
- **The masthead** holds the page title (huge, white, with a grey second line), one paragraph and the logo
  **Hooked●**.
- **The sheet** holds everything you use: filter pills, the grid, and the hook detail, which opens as a new
  sheet over the grid.
- **The dot** always means "this is the moment". It lights up on a clip when the hook lands, with the time
  under the tile (● 0:01.2). It fills when you save a hook. It sits in the active filter pill.

**Screen test.** To design a screen nobody has drawn yet (empty Saved, 404, settings):
1. Put a black masthead on top with a plain, big title ("Nothing saved yet" / "34 hooks").
2. Put a white sheet below it with the content.
3. Allow one dot at most, and only if something on the screen is "the moment" (an empty Saved page shows an
   outline dot: nothing recorded yet).

If you need a second colour, the design is wrong.

## Color palette

All neutrals are pure grey (chroma 0). The references and the big idea both need the clips to be the only
colour on screen.

### Primary
| Name | Hex | OKLCH | Job |
|---|---|---|---|
| Projection Black | `#0A0A0A` | 14.5% 0 0 | Masthead field, all text on white, primary buttons, active pill. |

### Secondary
| Name | Hex | OKLCH | Job |
|---|---|---|---|
| Seat Grey | `#F2F2F2` | 96.1% 0 0 | Tile placeholder while a GIF loads, secondary buttons and inputs on the sheet. Never behind a playing clip. |

### Accent
| Name | Hex | OKLCH | Job |
|---|---|---|---|
| Rec Red | `#D9251B` | 57.0% 0.214 29.2 | The dot: logo, hook moment, saved, active filter, live count. At most **one** red button per screen ("● Save hook"). **Never used as text.** |

### Neutrals
| Name | Hex | Job |
|---|---|---|
| Screen White | `#FFFFFF` | The sheet: page background below the masthead. |
| House Grey | `#6B6B6B` | Captions, categories, counts and times on white. |
| Aisle Line | `#E6E6E6` | Pill borders and dividers on white. Never the only signal of a state. |
| Lamp Grey | `#D0D0D0` | Paragraphs, nav and live counts **on black only**. |
| Dim Grey | `#9A9A9A` | Second line of masthead titles, **48px and up, on black only**. |
| Booth Black | `#1C1C1C` | Pill nav track and secondary buttons on the masthead. |

### Semantic
| Name | Hex | Rule |
|---|---|---|
| Success | `#1D7A4D` | Copied, subscribed. Text + icon. |
| Warning | `#A35C00` | GIF failed to load, slow connection. Text + icon. |
| Error | `#B4233C` | Moved toward crimson (hue ~15°) so it differs from Rec Red (29°). **Always an icon + a message, never a dot.** |
| Info | `#2F5E8C` | Tips. |

### Proportions (library screen, first view)
White sheet ~60% · black masthead ~25% · greys ~14% · Rec Red **under 1%**. The clips bring all other colour.

### Rules
1. One accent only. If a screen needs a second colour, remove something instead.
2. A red dot means "the moment" (hook time, saved, active). It is never decoration and never an error.
3. At most one filled red button per screen; everything else is black, white or grey.
4. Clips never sit on black inside the sheet, and the masthead never holds clips.
5. Grey text on black uses Lamp Grey (body) or Dim Grey (48px+ titles) only.

## Typefaces

Both are free from Google Fonts (OFL) and passed `fontcheck.js`. The brief is English only; both also cover
French. Vietnamese is not needed.

| | Host Grotesk (main) | Spline Sans Mono (secondary) |
|---|---|---|
| Job | Everything: masthead titles, UI, tile names, why / when / how | Hook times, counts, the "NEW" tag, live count in the masthead |
| Never | Bold display titles (no 700+ above 32px) | Paragraphs or headings |
| Weights | 400 almost everywhere; 500 for buttons and tile names | 500 |
| Settings | Titles: tracking −0.035em, line-height 0.95–1.0. Body: 0 tracking, line-height 1.45–1.6 | Tabular figures (`font-variant-numeric: tabular-nums`), 12–13px |
| Sizes | Masthead display 64–96px (mobile 44–52) · page heading 32–40 · tile name 14–15 · body 16–19 · caption 13–14 | 12–13px only |

Hierarchy comes from size and grey, not weight. This follows the measured 108.supply reference (one
neo-grotesque at 400). That site uses Diatype, which is paid, so Host Grotesk replaces it.

## Motifs

| Motif | How it's built | Job | Limits |
|---|---|---|---|
| **Rising sheet** | `#FFFFFF`, top corners 28px (20px on mobile), overlaps the masthead by 40px, no shadow | Library, category pages; hook detail opens as a new sheet over the grid | One sheet per layer; never stack more than two |
| **Black masthead** | `#0A0A0A`; title left (white line + Dim Grey line), paragraph right in Lamp Grey; pill nav top-right | Top of every page | Never holds clips or forms |
| **Logo dot** | Wordmark "Hooked" (Host Grotesk 500, −0.03em) + 8px Rec Red dot raised to cap height | Logo; the dot alone = favicon and loading state | Dot is always round and always Rec Red |
| **Hook-moment dot** | 10px Rec Red dot, 3px white ring, 12px from the top-right of the clip; switches on at the hook time, no fade | Every playing preview; detail video | One per clip; with Pause previews it stays on |
| **Save dot** | Outline (1.5px Rec Red ring) = not saved; filled = saved. In the button: "● Save hook" with a white dot on red | Save on tiles and detail page; Saved count | Only red button on the screen |
| **Hook-time caption** | Spline Sans Mono 13px, tabular: "● 0:01.2" (dot filled if saved, outline if not) | Under every tile; the detail page "how" | Times always m:ss.s |
| **Filter pills** | 1px Aisle Line pill, count in House Grey; active = black fill + white text + Rec Red dot | Category filter, sorted by count | One active pill per group |
| **Pause previews** | Plain text + pause glyph, right end of the pill bar | Stops every GIF (WCAG 2.2.2); remembered per visitor | Always visible on pages with clips |

## Layout
- **Full strength:** library home and category pages. The masthead takes about a quarter of the first screen
  and the title runs huge.
- **Calm:** hook detail, forms and settings. The masthead shrinks to one line (title + back) and the sheet
  does the work.
- Grid: 4 columns on desktop (22px gap), 3 on tablet, 2 on mobile. Tiles are always 9:16. The caption has the
  name on the left, the category on the right and the time line below.
- The hook detail sheet has the video on the left (9:16, max 420px). On the right sit the why / when / how
  blocks, always in that order with the same headings.

## Imagery and icons
- Content is only the users' clips: no illustrations, stock photos, emoji or 3D.
- Icons are 1.5px line icons at 20px in black or House Grey, with square ends. No filled or coloured icons.
  The dot is the only filled red shape.

## Motion
1. Sheets rise in 300ms (ease-out) and drop in 200ms. Nothing else on the page moves on its own.
2. GIFs autoplay muted. The dot switches on at the hook time, in sync with the loop, with no fade (like a
   camera light).
3. When `prefers-reduced-motion` is on or Pause previews is active, GIFs show their first frame, the dots stay
   on and sheets appear without sliding.

## Voice
Short and direct, like a director's note. Headlines are plain statements ("Hooks that stop the scroll.",
"34 hooks"). Microcopy names the moment ("Lands at 0:01.2", "Saved"). No hype words, no emoji, no
"10x your views".

## Do / Don't

**Do**
- Keep Rec Red under 1% of any screen.
- Use one red button per screen at most.
- Put captions under tiles, with no card box.
- Use Host Grotesk at 400 for titles.
- Write times as m:ss.s in mono.
- Show Pause previews on every page with clips.
- Use Lamp Grey for text on black.
- Open hook detail as a sheet over the grid.

**Don't**
- Add a second accent colour (no green "success" pills, no blue links).
- Use a red dot for errors, alerts or notification badges.
- Set red text anywhere.
- Put borders, shadows or gradients on tiles.
- Use bold display weights for titles.
- Put clips on the masthead.
- Use #A6A6A6 or lighter-than-specified greys on black.
- Use emoji or illustrations.

## Accessibility
`node scripts/contrast.js projects/hook-library --file palette.json`: 16 pairs, 0 WCAG failures, 0 APCA
warnings. The full report is in `contrast-report.md`.

**Rules that come from it:**
- **Greys on black were lifted.** Lamp Grey `#D0D0D0` scores 12.8:1 and Lc 78. Dim Grey `#9A9A9A` (7.0:1,
  Lc 48) is for 48px+ titles only.
- **White on Rec Red** scores 4.96:1. Use it only for button labels at 15px+, weight 500.
- **Rec Red on black** scores 3.99:1, but APCA gives Lc 29. On the masthead the dot is at least 8px and never
  the only signal (the live count sits next to it as text).
- **Autoplay:** GIFs must be pausable (Pause previews) and must respect `prefers-reduced-motion`.

## Handoff
- `palette.json`: the base palette in DTCG format, plus the contrast pairs used above.
- `final.html` / `final.json`: the visual sheet (key visual, motifs, specimen). Rebuild them with
  `node projects/hook-library/build-final.js`, then
  `node scripts/render-directions.js projects/hook-library --file final.json --out final.html`.
- **Still to do in the design-system workflow:**
  - colour ramps and states (hover, pressed, focus ring);
  - semantic tokens;
  - a type scale as tokens;
  - spacing and radius tokens;
  - components: tile, pill, sheet, masthead, save button, video player with the hook-moment dot.
