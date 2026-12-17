# CLAUDE.md

Landing page for a **cake maker / bakery in Kharkiv**, with **cake orders**. The business facts are in
**`docs/brief.md`** — read it before any design, copy or motion work. Most facts are still `TBD`: ask the owner, never
fill them in.

## Layout

| Path | What |
|---|---|
| `apps/web/` | the site: Next.js app (`src/`, `public/`, configs, `DESIGN.md` once phase 1 writes it). Not scaffolded yet. Paths in `.claude/rules` and the design skills are relative to it |
| `docs/` | brief, copy deck (`docs/copy/`) |
| `assets/` | client originals (photos, logo); `*.MOV` stay out of git |
| `motion/` | storyboards, HyperFrames projects; web encodes go to `apps/web/public/media/` |
| `reference/` | visual references |
| `infra/` | Vercel, domain, boostin-crm connection, env variables |

A pnpm workspace: the root `package.json` runs the app's scripts (`pnpm --filter web …`).

## Non-negotiables

- **pnpm only**, **App Router only**, **Next.js 16** — read `apps/web/node_modules/next/dist/docs/` before assuming an API.
- **Stack:** Tailwind v4 (CSS-first, every token in `apps/web/src/app/globals.css`), shadcn/ui on Radix (`radix-ui`), CVA,
  icons from `lucide-react`, **Geist** for body text and UI.
- **FSD under `apps/web/src/`** — `app` → `widgets` → `features` → `entities` → `shared`, imports only downward, full `@/`
  paths, one component per file. Rules: `.claude/rules/code/`.
- **Design rules** in `.claude/rules/design/` (from github.com/ob192/landing-skills `template/`), the design linter runs as
  a hook after every edit. UI work is done only when the linter is clean **and** `design-audit` quick mode leaves no P0/P1.
- **Site language: Ukrainian.** Typography of copy by `.claude/rules/code/40-copy.md` (nbsp, `ʼ`, «», —).
- **No invented facts, no pathos:** the headline names the product; prices, lead times, delivery, reviews and photos
  only from `docs/brief.md`. A missing fact is a visible `TBD` in playground pages.
- **Orders** go to boostin-crm (`~/my_projects/boostin-crm`); the form and the Conversions API event are wired there.
- **Git:** local `main`, nothing committed without the owner asking. Never stage `contract/` or `assets/*.MOV`.
- **Paid APIs** (image or video generation) only after the owner approves the cost.

## Phases

| # | Phase | Writes | Starts when |
|---|---|---|---|
| 0 | Setup: folder, skills, rules, brief template | root config, `.claude/`, `CLAUDE.md`, `docs/brief.md` | done 2026-12-10 |
| 0 | Scaffold `apps/web` (Next.js 16) | `apps/web/**` | done 2026-12-17 |
| 1 | Brief filled by the owner | `docs/brief.md` | now |
| 1 | Design system + `/playground` | `apps/web/src/**`, `apps/web/DESIGN.md` | brand inputs in the brief |
| 1 | Copy deck: every section, CTAs, FAQ, SEO, ad hooks | `docs/copy/**` | facts in the brief |
| 2 | Section variants in `/playground/<topic>` (2–3 each) | `apps/web/src/**` | owner approved phase 1 |
| 3 | Landing assembly, `/privacy`, SEO, JSON-LD (`Bakery`) | `apps/web/src/**` | owner picked variants |
| 4 | Orders via boostin-crm, Meta pixel + CAPI | `apps/web/src/features/order/**`, `infra/` | CRM tenant ready |
| 5 | Audit (design, a11y, mobile, performance) and deploy | — | phase 3 done |

A session finishes its phase, reports, and waits.

## Commands

```bash
pnpm dev -p 3140     # http://localhost:3140 (launch config: kharkivcakes-dev)
pnpm build
pnpm lint
pnpm ts:check
node .claude/scripts/design-lint.mjs
```

## Skills

`landing-page-design` (start here), `design-system`, `design-playground`, `design-audit`, `design-a11y`, `design-mobile`
(symlinks into `~/my_projects/tools/landing-skills`), `git-commit`, HyperFrames: `hyperframes`, `hyperframes-cli`,
`hyperframes-registry`, `media-use`.
