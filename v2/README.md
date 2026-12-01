# DevLabs site (v3)

Static site for DevLabs Software Studio: **Home, Services, Work, Contact** (+ Privacy, 404).
Brief and decisions: [`V2_BRIEF.md`](V2_BRIEF.md) (v3 section at the top). The previous dark version is in git history (commit 81c4dbb).

## Commands
| Command | What it does |
|---|---|
| `npm run dev` | Dev server at http://localhost:4321 |
| `npm run build` | Static build to `dist/` (AVIF/WebP images, sitemap) |
| `npm run preview` | Serve `dist/` (use this to judge speed) |
| `npm run check` | Astro + TypeScript diagnostics |
| `npm test` | Vitest unit tests |
| `npm run shots [slug]` | Re-capture live-site screenshots (desktop + mobile @2x, popups removed) into `src/assets/projects/` |
| `bash tests/e2e/measure.sh "<label>" [paths...]` | Build + Lighthouse mobile; fails if perf < 99 or a11y/BP/SEO < 100. Run after every design change |
| `node tests/e2e/qa.mjs [url] [outDir]` | Screenshots: desktop, wide, mobile, reduced motion, no-JS; reports console/request errors |
| `node tests/e2e/behaviour.mjs [url]` | Nav, composer links, keyboard focus, FAQ, 404 |
| `node tests/e2e/palettes.mjs [url] [outDir]` | Screenshots every palette and writes a side-by-side comparison page |

Node ≥ 22.12 (Astro 6). Upgrading Node to ≥ 22.23 allows Astro 7.

## Structure
```text
src/
  content/    site.ts (all copy) · services.ts (Services page) · projects.ts (data) · palettes.ts (colour options + active one) · types.ts
  lib/        whatsapp.ts (pure link + message helpers)
  scripts/    composer.ts (the only client JS)
  components/ Layout · Header · Footer · Logo · Ribbon · Scores · Img · Browser · Phone · Icon · mocks/ (Chat, Admin, Updates illustrations)
  pages/      index · services · work · contact · privacy · 404
  styles/     tokens.css (3 colours, type, space) · global.css
```

## Design rules
- Three colours only, as tokens: `--base` (~60%), `--ink` (~30%), `--accent` (~10%: primary buttons, one highlight). Tints via `color-mix` are fine.
- Never accent text on `--base`. Focus rings: ink on light surfaces, accent on ink.
- Palettes live in `src/styles/tokens.css` + `src/content/palettes.ts`. Preview with `?palette=navy|plum|teal|graphite|pine`; set the default with `activePalette`.
- Headlines in Funnel Display, text in Geist.
- Motion is CSS only: page morphs (View Transitions), hero word stagger + phone drift, ribbon, step progress line, Work-page phone depth, scroll reveals (movement only). All off with reduced motion. Score rings are deliberately static.
- Rule: re-run `tests/e2e/measure.sh` after any design change; the scores shown on the site must stay true.

## Verification (2026-11-30)
- Build: 4 pages. `astro check`: 0 errors / 0 warnings. Vitest: 10/10. Behaviour script: 12/12 pass.
- Lighthouse mobile (production, re-measured after the speed strip + palettes): Perf 99–100, A11y 100, Best practices 100, SEO 100 on all three pages and with an alternate palette. These are the numbers shown in the speed strip and footer.
- Not yet done: real-device test, screen-reader pass, Safari/Firefox (View Transitions and scroll reveals degrade gracefully there).
