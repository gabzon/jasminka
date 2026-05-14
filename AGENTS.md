# Jasminka — Shiatsu Practitioner Website

Astro 6 static site for a Croatian shiatsu/wellness solopreneur. Bilingual (Croatian primary, English secondary).

## Commands

- `pnpm run dev` — dev server on `localhost:4321`
- `pnpm run build` — production build to `./dist/`

No linter, formatter, or test runner is configured yet.

## Stack

- Astro 6 with strict TypeScript (`astro/tsconfigs/strict`)
- Requires Node >= 22.12.0
- No UI framework or CSS tooling integrated yet (project is early-stage)

## Architecture

Standard Astro structure:
- `src/pages/` — file-based routing
- `src/components/` — reusable `.astro` components
- `src/layouts/` — page layouts
- `src/assets/` — bundled static assets
- `public/` — unbundled static assets (favicons, etc.)

## Project Context

The full project brief, site structure, content strategy, and design direction are in `docs/PROJECT.md`. Consult it before making content or design decisions.

## Content Rules

- Avoid medical claims. Use "može pružiti podršku kod…" not "liječi" or "pomaže kod…"
- Croatian is the primary language; English is secondary
- Tone: warm, personal, empathetic — not clinical
