# Design — victoriyacake

Status: plan approved by the owner 2026-12-17; drawn first in Pencil (`design/kharkiv-cakes.pen`: pages Tokens,
Components, Sample screen, Hero (3 variants), Landing (first full page, superseded), **Landing v2** (the current
page: dark Christmas hero, hairline grid, liquid glass; 390 and 1440, plus a grid / motion / a11y spec); previews in
`design/previews/`). Code follows the Pencil file after the owner's OK on it. Facts and copy come from `docs/brief.md` and `docs/copy/`, never from this file.

## Overview

A one-page order site for Victoria's cakes in Kharkiv. Visitors arrive from Meta ads on a phone, look at the cakes and
see the prices and tap «Замовити», which opens her Instagram Direct (A18; prices shown since A19 was reversed on 2026-12-17). The photos carry the page: white cream cakes on white
boards, strawberry red, raspberry pink, chocolate brown and sponge yellow in daylight. The UI stays warm and quiet
around them.

Style: the house «Claude design rules» plus glass, adapted from the NMT project (its DESIGN.md glass and lip, H23):

- **Cream** register (most sections): the «Крем» background (berry, vanilla and peach tints in the top of a band,
  warm white below), glass cards on it, cocoa text, one chocolate button with a lip.
- **Chocolate** register (one or two bands: the stollen line, the final CTA): a dark cocoa band, night glass, a cream
  button with a lip.
- Photos are solid: never under glass, never tinted. Glass sits on colour only (H23 adapted), never on a photo of a cake.
- Liquid glass (owner 2026-12-17): the header bar, the hero stollen card, the final-CTA contact card and the phone
  sticky bar refract the warm glows behind them (edge bend + blur 24px). On dark bands the glass carries a 72 % cocoa
  tint so text keeps ≥ 6.5:1 on the rendered pixels; measure again whenever a glow moves.

## Colors

Palette in `@theme` (hex, warm «cocoa» neutrals); semantic roles in `:root`; the Chocolate band is the `dark` class on
the band (same role names, dark values). Contrast measured on the hex values.

| Token | Value (light) | Role and use |
|---|---|---|
| `background` | `#F2E6D8` | the cream band (owner 2026-12-17: «more chocolate», cream instead of near-white) |
| `foreground` | `#2B1B16` cocoa-900 | text (13.4:1) |
| `muted-foreground` | `#5E4A42` | secondary text, leads (6.7:1) |
| `meta` | `#6F5A52` | captions, small print (5.2:1 on the cream band, 5.3:1 on the berry tint) |
| `card` / `card-foreground` | `#FFFFFF` / cocoa-900 | solid surfaces: fields, sheet, photo mats |
| `border` | `#DDCDBD` | hairline rules and dividers (1.26:1 on cream, decorative; no structure borders on glass) |
| `input` | `#8F786D` | field and outline-control boundary (3.4:1 on cream, 4.1:1 on white, WCAG 1.4.11) |
| `primary` / `primary-foreground` / `primary-strong` | `#3A2620` / white / `#2B1B16` | **the action**: «Замовити», one per view except the filling cards (11.6:1 on cream) |
| `brand` / `brand-foreground` | `#B8285A` raspberry / white | the wordmark, the current/selected state, the focus ring, step numerals; not fills or backgrounds (4.9:1 on cream) |
| `brand-subtle` / `brand-subtle-foreground` | `#FCE4EC` / `#9A1747` | chips «Новинка», selected tile tint (6.7:1) |
| `vanilla-subtle` / `vanilla-subtle-foreground` | `#FFF0DC` / `#8A4B00` | the one second accent: seasonal chips (stollen, «грудень») and the allergen note (6.1:1) |
| `ring` | = `brand` | focus outline, 2px, offset 2 |
| `error` (+ `-foreground`, `-subtle`) | `#B3261E` | field errors only (phase 4 form) |
| `success` (+ `-foreground`, `-subtle`) | `#2E7D4F` | form sent, only |
| **Chocolate band** (`.dark`) | | |
| `background` / `foreground` | `#24160F` / `#FBF7F2` | the band (16.5:1) |
| `muted-foreground` | `#C9B8AE` | secondary text on the band (9.2:1) |
| `primary` / `primary-foreground` | `#FBF7F2` cream / cocoa-900 | the action on the band |
| **Glass and lips** | | |
| `glass` / `glass-strong` / `glass-edge` | white at 55 %, 78 %, 90 % | glass cards on «Крем»; blur `--glass-blur` 24px |
| `glass-night` / `glass-night-edge` | cream at 8 %, 16 % | glass on the Chocolate band |
| `lip-primary` / `lip-secondary` / `lip-brand` | `#1A0F0B` (dark band: `#CDB9AB`) / `#DCCDC2` (dark band: `#1A0F0B`) / `#86173F` | the 4px edge under each button kind |

**«Крем» background** (`bg-cream` utility): soft radial tints in the top 60 % of a band, berry `#FBE3E4` at the left,
vanilla `#FDF0D9` at the right, peach `#FCE7D6` in the middle, warm white below; no blobs, no shapes. It is the only
gradient on the page (owner's glass direction; overrides landing-page-design B4 for this one surface).

## Typography

Two families via `next/font` (latin + cyrillic, self-hosted, `display: swap`):

- **Lora** (display serif, 500–600): headings, cake names, the wordmark «victoriyacake». Soft, bakery-warm, reads well
  in Cyrillic. Never italic.
- **Geist** (400–600): body, buttons, labels, everything interactive.

| Step | Size / leading / tracking | Family, weight | Role |
|---|---|---|---|
| `text-6xl` | 60 / 1.08 / −0.02em | Lora 600 | hero `h1` from `lg` |
| `text-5xl` | 48 / 1.1 / −0.02em | Lora 600 | hero `h1` `md`; section `h2` from `lg` |
| `text-4xl` | 36 / 1.12 / −0.015em | Lora 600 | hero `h1` on phones; section `h2` `md` |
| `text-3xl` | 30 / 1.15 / −0.01em | Lora 600 | section `h2` on phones |
| `text-2xl` | 24 / 1.25 / −0.005em | Lora 600 | cake name, card title (`h3`) |
| `text-xl` | 20 / 1.4 | Geist 500 | lead under a heading on `md`+ |
| `text-lg` | 18 / 1.55 | Geist 400 | lead on phones, FAQ question (500) |
| `text-base` | 16 / 1.55 | Geist 400 | body; buttons (600) |
| `text-sm` | 14 / 1.45 | Geist 400–500 | meta, layers list, captions, chips |
| `text-xs` | 12 / 1.35 / +0.06em | Geist 600, uppercase | eyebrow labels |

Leading fitted for Lora's Cyrillic caps (Й, Ї) at 1.08 or more; refit with `design-system/references/leading.md` when
building. Headings `text-balance`, paragraphs `text-pretty`, measure `max-w-2xl`. Copy typography per
`.claude/rules/code/40-copy.md` (nbsp, `ʼ`, «», —).

## Layout

**Page order and band rhythm (owner 2026-12-17, v2 as built).** Hero (cakes H1, the stollen photo and card) chocolate → «Відгуки» cream (second, owner) → «Торт на замовлення за вашим фото» cream → «Начинки» (five, plus a price cell) chocolate → «Капкейки» + «Також печемо» cream → «Як замовити» chocolate → «Доставка» + allergens chocolate → FAQ cream → final CTA and footer chocolate. Reviews/custom and order/delivery are adjacent bands of one colour (open question to the owner). In «Начинки» every card's «Замовити» is the primary button, like the price cell (owner 2026-12-17), an exception to «one primary per view». A chocolate section is the same markup with the `dark` class; layer diagrams use `light` inside it. No glows, no gradients.

**Reviews.** Real quotes transcribed word for word from Victoria's Instagram screenshots (`assets/reviews/`), in the language they were written (Ukrainian or Russian), emoji dropped, cuts marked «…». Each card: quote icon, «Instagram · month year», the quote in Lora, an optional product chip pinned to the bottom. The «Скріншот» link from Pencil is not built: the screenshots show names and the Instagram UI and must be cropped first. No names or photos of customers. Desktop 3 × 2 in the hairline grid; phone a horizontal snap carousel (cards 310px, «1 / 6» and two 44px arrow buttons).

**Reviews decoration (owner 2026-12-17).** The reviews section, second after the hero, carries a few decorative emoji (😍 😋 🍰 🎂 ❤️) scattered around the section: in the empty lead cell of the heading row and in the side gutters on desktop, beside the heading on phone. Never inside a review card and never over a quote. Desktop: 6, phone: 3. Each one is `aria-hidden`, has `pointer-events: none` and holds no meaning, so rule I1 (no emoji as icons) does not apply: they decorate, they do not label anything. Render them with one colour emoji font (Noto Color Emoji via `next/font` or SVGs), so they look the same on every OS. Hearts use the brand colour where the emoji is drawn as a glyph. Under `prefers-reduced-motion` they stay still; otherwise at most a slow float.

**Hairline grid (owner 2026-12-17, after restreto-labs.com).** Content sits in cells divided by 1px rules instead of
floating cards: a grid with `gap-px` painted `bg-border`, cells painted the band colour; the container carries
`border-x`, and a full-width `border-t` divides sections. At `lg` the container is 1280px between the side rules, so
three columns are exactly 426px and a heading cell + lead cell are 426 + 853. Cell padding `p-8` (32), heading cells
`pt-24 pb-12`. Phones: one column, cells full width, `px-6` (24), rules between cells, no side rules. Tablet: two
columns in a 720px container. Cards keep the same anatomy in every cell: index «01 / 06» + chip, name, 4:5 photo (or a
labelled layer scheme), composition, button pinned to the cell bottom so buttons line up across a row.

- Container: the ruled grid itself, `Rails` (`mx-auto max-w-page` = 1282px: 1280 of cells + two 1px rules, `lg:px-px`);
  header, every band and the footer use it. Cells: `RailsCell` `px-6 py-8` on phones, `p-8` from `lg`.
- Section heading row (`SectionHeading`): eyebrow + `h2` in the left third (`pt-16 pb-8`, `lg:pt-24 lg:pb-12`), lead in
  the other two; on phones the lead follows the heading with no rule between them.
- Columns: content rows `md:grid-cols-2`/`md:grid-cols-3` → `lg:grid-cols-3`; the gallery keeps 2 columns on phones.
- Photos `aspect-4/5` in cells (hero stollen `aspect-3/2` on phones, row height from `lg`).
- Controls: buttons 52px (`lg`) for the main CTA, 44px (`md`) elsewhere; nothing tappable under 44px.
- Header: phones, a glass pill (wordmark + call button) that scrolls away; from `lg` fixed, with the menu, phone and
  «Замовити». Anchors clear it with `scroll-padding-top` on `html`.
- Phones: a fixed bottom glass bar («Замовити» + call button) on every screen; the footer pads its bottom by the bar.
- Breakpoints: Tailwind's (`md` tablet, `lg` laptop). The hero product row splits photo | card from `lg`.

## Elevation & Depth

Depth comes from the ruled grid and the bands, not from shadows:

- `Glass` (`bg-glass` = chocolate at 85%, 1px `glass-edge`, `backdrop-blur-xl`, always `dark` inside): the header, the
  mobile bar, the stollen card, the final contact strip. It sits on a band colour, never over a photo; over cream the
  header text measures 11.6:1.
- Buttons stand on a 4px **lip** (`shadow-lip-primary|secondary`); pressed, the button sinks onto it (`translate-y-1`).
- Photos: radius `rounded-inner`, no border, no shadow.
- A cell holds rows, never another card (L6).

## Shapes

| Token | Value | Use |
|---|---|---|
| `rounded-control` | 16px | buttons, icon tiles |
| `rounded-inner` | 20px | photos, layer diagrams, the stollen card, the contact strip |
| `rounded-card` | 28px | playground panels |
| `rounded-full` | — | chips, step numerals, the header and mobile bar pills, icon buttons |

## Motion

Weighted, decelerating, and only as feedback or a one-time reveal; all of it off under `prefers-reduced-motion`
(reveals become an opacity fade, loops stop on their poster).

| Token | Value | Use |
|---|---|---|
| `--duration-press` | 120ms | button sinking onto its lip |
| `--duration-fast` | 200ms | hover colour, focus, overlay fade |
| `--duration-base` | 320ms | accordion open, sheet slide |
| `--duration-reveal` | 700ms | section reveal (rise 24px + fade, once, IntersectionObserver) |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | everything entering or settling |
| `--ease-in` | `cubic-bezier(0.4, 0, 1, 1)` | leaving |

Plan, built in phase 2–3 after the owner's picks:

- **Hero (variant 3, dark, owner 2026-12-17: the stollen is the hero, cakes go lower):** eyebrow, `h1` «Німецький штолен до Різдва», lead and buttons rise 16px and fade in 60ms apart; the product row follows: the stollen photo (`stollen-hero-retouched.jpg`, 853 cell; phone 228px high) and the stollen glass card. The burgundy glows are removed (owner). The Seedance loop stays parked.
- **Cross-section moment:** a short HyperFrames loop (`motion/`, encoded to `public/media/`, WebM + MP4, poster
  first) that steps through one cake's layers as the fillings list highlights each layer. Built from her cross-section
  photos only.
- **Generated visuals** (Seedance, paid, owner's yes first) only as ambience behind the Chocolate band (cream
  swirls, flour, out-of-focus kitchen light), never shown as her cakes.
- Section reveals and stagger in cake grids (60ms per card, max 400ms).

## Icons

`lucide-react` (CLAUDE.md wins over `21-shared-components.md`, which names react-icons), default stroke, sized by the
primitives: 16px beside `text-sm`/`text-base`, 20px in `lg` buttons and icon buttons. Lucide 1.x has no brand logos:
Instagram is named in words («Написати в Instagram»), with `MessageCircle` as its icon; phone is `Phone`. No arrow
glyphs in buttons with words (H10 adopted).

## Components

Primitives in `src/shared/components/ui/` (kebab-case files, shadcn on `radix-ui`, CVA):

| Component | Variants | Notes |
|---|---|---|
| `button` → `Button`, `ButtonLink`, `buttonVariants` | `primary`, `secondary`, `ghost`; sizes `lg` 52, `md` 44, `icon` 44 round | CTAs are `AnalyticsLink` (`@/shared/components/analytics-link`) wearing `buttonVariants`: the event goes first |
| `chip` → `Chip` | `neutral`, `brand`, `vanilla` | `h-8 text-sm` medium, `rounded-full`, one line |
| `rails` → `Rails`, `RailsRow`, `RailsCell` | — | the ruled grid (`gap-px` over `bg-border`) |
| `section-heading` → `SectionHeading` | — | the heading row: eyebrow, `h2` (`text-3xl` → `lg:text-5xl`), optional lead |
| `eyebrow` → `Eyebrow` | — | `text-xs` semibold uppercase `tracking-wider`, `text-meta` |
| `glass` → `Glass` | — | the chocolate glass surface, forces `dark` |
| `accordion` → `Accordion*` | — | Radix, FAQ: rows divided by rules, round plus/minus toggle (filled primary when open) |
| `wordmark` (`shared/components/`) → `Wordmark` | — | «victoriyacake» in Lora 600, `text-brand`; no logo exists (A1) |

Facts live in `entities/product` (prices, fillings, stollen, cupcake, «Також печемо») and `entities/review`
(`ReviewCard`); sections in `widgets/home/home-*`, chrome in `widgets/layout/layout-*`.

Type steps (tokens in `globals.css`, leading and tracking on the step): `h1` Lora `text-4xl` → `lg:text-6xl`; `h2`
`text-3xl` → `lg:text-5xl`; card and cell titles Lora `text-2xl`; quotes Lora `text-xl` (one-liners `text-3xl`); lead
`text-lg` → `lg:text-xl` medium; prices `text-lg` semibold; body `text-base`; meta `text-sm`; labels `text-xs`.

CTA labels: «Замовити» (primary, Instagram Direct), «Надіслати фото» (custom), «Подзвонити» (secondary, `tel:`),
«Запитати в Instagram» (text link).

`/playground` (`page.dev.tsx`, dev only, `noindex`) shows the colour pairs with measured contrast on cream and on the
chocolate band, the type steps, radii, buttons, chips, glass, the ruled grid and the accordion.

## Do's and Don'ts

- Do: let her photos be the colour; the UI stays cocoa, cream and one raspberry.
- Do: glass on «Крем» or the Chocolate band only; the action and photos are solid.
- Do: one «Замовити» primary per view (the filling cards are the owner's exception); the phone link is secondary.
- Do: prices only from the brief, through `entities/product`; reviews verbatim, no names.
- Don't: show years of experience or order counts (not in the brief).
- Don't: pass a generated image off as her cake, or change the cake's shape, size, layers, colours or decoration.
  Allowed with the owner's OK (2026-12-17), Nano Banana 3 edits in `design/images/edited/` checked against the
  original: a plain cream backdrop instead of the room, light and white balance, and a neatness retouch (smooth
  cream, crisp edges, a clean cut face, no crumbs, glossy fruit); cut-outs for motion. Victoria sees them before launch.
- Don't: raspberry fills, raspberry backgrounds, gradient text, italic, black weight, arrow glyphs in buttons.
