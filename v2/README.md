# DevLabs site (v3)

Static three-page site for DevLabs Software Studio: **Home, Work, Contact**.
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
| `node tests/e2e/qa.mjs [url] [outDir]` | Screenshots: desktop, wide, mobile, reduced motion, no-JS; reports console/request errors |
| `node tests/e2e/behaviour.mjs [url]` | Nav, composer links, keyboard focus, FAQ, 404 |

Node ≥ 22.12 (Astro 6). Upgrading Node to ≥ 22.23 allows Astro 7.

## Structure
```text
src/
  content/    site.ts (all copy) · projects.ts (data) · types.ts
  lib/        whatsapp.ts (pure link + message helpers)
  scripts/    composer.ts (the only client JS)
  components/ Layout · Header · Footer · Img · Browser · Phone · Icon
  pages/      index · work · contact · 404
  styles/     tokens.css (3 colours, type, space) · global.css
```

## Design rules
- Only cream, pine and orange (opacity tints of cream/pine are fine). Orange ≈10%: primary buttons, one highlight.
- Never orange text on cream (fails contrast).
- Headlines in Funnel Display, text in Geist.
- Motion is CSS: page view transitions, hero rise + phone drift, scroll reveals (movement only, no fade). All off with reduced motion.

## Verification (2026-11-30)
- Build: 4 pages. `astro check`: 0 errors / 0 warnings. Vitest: 10/10. Behaviour script: 12/12 pass.
- Lighthouse mobile (production): Perf 99–100, A11y 100, Best practices 100, SEO 100 on all three pages.
- Not yet done: real-device test, screen-reader pass, Safari/Firefox (View Transitions and scroll reveals degrade gracefully there).
