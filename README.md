# Vicky Bakery — cakes to order in Kharkiv

Landing page for a home confectionery in Kharkiv, Ukraine: custom cakes made from the customer's photo, five
fillings, cupcakes and a seasonal German stollen. Visitors come from Meta ads, look at the work, prices and
delivery terms, and order. Until the CRM form is wired, the order button opens the baker's Instagram Direct.

The site is in Ukrainian only.

## Stack

- **Next.js 16** (App Router, React 19, TypeScript), every route statically prerendered
- **Tailwind CSS v4**, CSS-first: all design tokens live in [`apps/web/src/app/globals.css`](apps/web/src/app/globals.css)
- **shadcn/ui** on Radix (`radix-ui`), **CVA** for variants, **lucide-react** icons
- Fonts: **Geist** for text and UI, **Lora** for headings and quotes (self-hosted through `next/font`, with Cyrillic)
- **pnpm** workspace, deploy on **Vercel**

## Getting started

Requires Node.js 22+ and pnpm.

```bash
pnpm install
cp apps/web/.env.example apps/web/.env.local
pnpm dev -p 3140
```

Open http://localhost:3140. The dev server also serves `/playground`, a living reference of the design system
(tokens, primitives, sections); production builds don't include it.

| Command                                   | What it does                                          |
| ----------------------------------------- | ----------------------------------------------------- |
| `pnpm dev -p 3140`                        | dev server                                            |
| `pnpm build`                              | production build (needs `NEXT_PUBLIC_SITE_URL`)       |
| `ALLOW_LOCAL_SITE_URL=1 pnpm build`       | local build without a public address                  |
| `pnpm lint` / `pnpm ts:check`             | ESLint / TypeScript                                   |
| `pnpm format`                             | Prettier (tabs, no semicolons, Tailwind class sorting) |
| `node .claude/scripts/design-lint.mjs`    | design linter: tokens, spacing, contrast rules        |

## Environment variables

Set in `apps/web/.env.local` locally and in the Vercel project for previews and production.

| Variable                    | Purpose                                                                      |
| --------------------------- | ---------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`      | Public address; baked into canonical URLs, Open Graph, sitemap and JSON-LD. A production build fails without it |
| `NEXT_PUBLIC_GTM_ID`        | Google Tag Manager container. When set, GTM is the only script loaded and owns every tag |
| `NEXT_PUBLIC_GA_ID`         | GA4 measurement ID, loaded directly through gtag.js when there is no GTM     |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel, loaded directly when there is no GTM                             |

With no analytics ID set, no third-party script loads at all.

## Analytics

Every call to action sends an event **before** it acts. A click on «Замовити» or «Подзвонити»:

1. is stopped (`preventDefault`);
2. pushes `{event, location, label}` to `window.dataLayer` (and to GA4 / the Meta Pixel when they run without GTM);
3. opens the link once the tag confirms the hit, or after **500 ms** at most, so a blocked tracker never blocks an order.

A click that opens a new tab (`target="_blank"`, Ctrl/⌘ or middle click) sends the event and is left to the browser:
the page stays open, and a tab opened later from a timer would be blocked as a pop-up.

| Event             | Fired by                                         | Meta standard event |
| ----------------- | ------------------------------------------------ | ------------------- |
| `order_click`     | «Замовити», «Надіслати фото» (Instagram Direct)  | `Contact`           |
| `phone_click`     | «Подзвонити», `tel:` links                       | `Contact`           |
| `instagram_click` | other links to the Instagram profile             | —                   |
| `nav_click`       | menu links to page sections                      | —                   |
| `faq_open`        | a FAQ question opened                            | —                   |

`location` is the section the click came from (`header`, `hero`, `fillings`, `mobile-bar`, …), `label` is the
button text. The full list of buttons is in [`docs/copy/landing.uk.md`](docs/copy/landing.uk.md), section
«Аналітика кнопок (dataLayer)».

In GA4, mark `order_click` and `phone_click` as key events. With GTM, create a Custom Event trigger per event name
and read `location` / `label` as Data Layer Variables.

Code:

- [`providers/analytics-provider.tsx`](apps/web/src/providers/analytics-provider.tsx): loads GTM, or GA4 and the Pixel
- [`shared/utils/analytics.ts`](apps/web/src/shared/utils/analytics.ts): `pushAnalyticsEvent(event, params, onSent)`
- [`shared/components/analytics-link.tsx`](apps/web/src/shared/components/analytics-link.tsx): `<AnalyticsLink>`, the
  tracked `<a>` used by every button
- [`shared/types/analytics.ts`](apps/web/src/shared/types/analytics.ts): the `AnalyticsEvent` enum

## Project structure

```
apps/web/            the site (Next.js app)
  src/app/           routes, root layout, globals.css (tokens)
  src/widgets/       page sections: home/* (hero, reviews, fillings, …), layout/* (header, footer, mobile bar)
  src/features/      interactive pieces by domain
  src/entities/      facts about products: one source for the page, metadata and JSON-LD
  src/shared/        design-system primitives, site constants, utils
  src/providers/     app-wide providers (analytics)
  DESIGN.md          design system: tokens, components, tone
docs/copy/           copy deck (Ukrainian): landing, SEO, ads, privacy policy
design/              Pencil design file, retouched photos, previews
motion/              motion and video work
infra/               deploy and integrations notes
.claude/rules/       code, copy and design rules the project follows
```

`src/` follows a modified **Feature-Sliced Design**: `app → widgets → features → entities → shared`, imports only go
down, always by the full `@/` path, one component per file. The rules are in [`.claude/rules/code/`](.claude/rules/code).

## Content rules

- Every fact on the page (prices, weights, lead times, delivery, ingredients, reviews) comes from the client. Nothing
  is invented; the headline names the product.
- Ukrainian typography: non-breaking spaces after short words and inside numbers, the apostrophe `ʼ` (U+02BC),
  «guillemets» and the em dash.

## Not in this repository

The client's original photos and review screenshots, the internal brief and the contract stay out of git. Only
retouched images used on the page are published.

## Roadmap

- [x] Brief, copy deck, design system and `/playground`
- [x] Landing sections and analytics events
- [ ] `/privacy`, SEO metadata and JSON-LD (`Bakery`)
- [ ] Order form via the CRM, Meta Conversions API
- [ ] Accessibility, mobile and performance audit; deploy on Vercel
