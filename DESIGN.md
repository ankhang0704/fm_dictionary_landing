# Design system

FM Dictionary's site borrows from the signs inside a building: flat blue plates, white lettering and
the directory board in the lobby. This file overrides any general design skill.

## Colour

One hue. Values live in `src/app/globals.css` as RGB channels and are exposed in `tailwind.config.ts`.

| Token | Hex | Use |
| --- | --- | --- |
| `sign` | `#0B4FD6` | Plates, main buttons, links, focus ring |
| `night` | `#07215C` | Directory board, footer, phone frame |
| `ink` | `#0A1F4D` | Text |
| `quiet` | `#475A87` | Secondary text on white |
| `line` | `#BED0F3` | Rules between items |
| `tint` | `#E8F0FF` | Quiet panels |
| `sky` | `#C8DDFF` | Secondary text on `sign` and `night` |

Do not add a second accent colour, gradients or glows. The open mobile menu has the only shadow. The app's own screenshots bring in
other colours, and that is enough. There is one light theme.

## Type

- **Overpass** for everything. It descends from highway signage and covers Vietnamese.
- **Noto Sans** (`font-ipa`) only for phonetic transcriptions.
- Scale: `display` for a page title on a plate, `title` for other page titles, `section` for section
  headings, `lead` for an opening paragraph, then the normal body size.
- Sentence case. Body text stays within `max-w-prose` (42rem).

## Building blocks

- `Logo`: a small "FM" room sign followed by "Dictionary". The app icon is only the browser tab icon.
- Home hero: a full-width blue band with square corners.
- `.plate`: flat rounded panel in blue, with no outline or inner line. At most one blue one on a page, besides
  the home hero.
- Directory board (`TopicDirectory`): topic on the left, number on the right. The number is always real.
- Review schedule (`ReviewSchedule`): bar widths grow with the number of days.
- `Shot`: a real device screenshot in a plain frame. Never use mock-ups or sample group data.
- `Questions`: native `<details>`, so answers work without JavaScript.

## Rules

- Left-align content.
- Skip small labels above headings, all-caps text, middle-dot lists, decorative numbering and arrows
  after link text.
- Motion only answers an action. Respect `prefers-reduced-motion`.
- Keep text contrast at 4.5:1 or better, targets at least 24 px, and focus visible.
- Check 360, 768 and 1440 px in both languages.

## Copy

- Vietnamese first. Every string has both languages through `<T vi en />` or `t(vi, en)`.
- State only what the app's source code or store listing supports. Update numbers in `src/lib/site.ts`
  and `src/data/terms.json` when the app changes.
- The app is not "100% offline", its audio is not recorded in a studio, its A1 to C2 levels are not
  CEFR results, and its reviews do not use SM-2.
