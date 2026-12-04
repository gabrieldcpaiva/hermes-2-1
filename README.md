# Hermes Agent Field Guide

A calm, practical, ADHD-informed interactive web app and resource library teaching beginners how to install, safely configure, and use **Nous Research's Hermes Agent (`v0.23.6`)** and **Bot Mode** ("Hermes Bots").

- **Research Date:** December 4, 2026
- **Verified Target Version:** Hermes Agent `v0.23.6` (commit `a6d60ed`, dated December 1, 2026)
- **Privacy:** 100% static client-side app. Zero tracking, zero analytics, zero login. Checklist progress and "Where was I?" recovery are stored solely in your browser's `localStorage` (with one-click reset).
- **Disclaimer:** Independent educational guide, not affiliated with Nous Research. No income, client demand, or business result is guaranteed. "ADHD-friendly" is a UX design approach, not a medical diagnosis or treatment.

## Quick Start (Local Development)

**Prerequisites:** Node.js 20+ (tested on Node v22.22.3) and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (default `http://localhost:5173`).

## Production Build & Preview

```bash
npm run build
npm run preview
```

Static production assets output to `dist/` and can be hosted on any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages, or local HTTP server). Routing uses URL hashes (`#/install`, `#/use-cases/ugc-production`, etc.), so no server rewrite rules are required.

## Included Companion Downloads (`public/downloads/`)

- `public/downloads/hermes-quick-start-guide.md` — Concise quick-start & first-week guide with inline source URLs
- `public/downloads/hermes-skills-and-workflows-pack.md` — All 6 custom `SKILL.md` files + portable prompts
- `public/downloads/hermes-safe-operating-policy.md` — `SOUL.md` boundaries template, privacy-minimal client intake, video QC & secrets checklists
- `public/downloads/hermes-custom-skills-pack.zip` — Ready-to-inspect folder hierarchy of all 6 `SKILL.md` files

To regenerate the skills pack Markdown & ZIP after editing `src/data/skills.ts`:

```bash
python3 scripts/generate_companions.py
```

## Project Structure

```text
src/
├── components/      # Accessible UI blocks (Cite, SafetyCallout, CodeSnippet, Checklist, SVG diagram, SearchModal)
├── data/            # Structured source ledger, glossary, skills, 10 use cases, resources, diagnostics
├── hooks/           # localStorage progress persistence hook
├── sections/        # All 10 views (Home, Modules 1–7, Glossary, Sources)
├── App.tsx          # Hash routing & keyboard shortcuts (Cmd/Ctrl+K search)
└── index.css        # Warm light / calm dark tokens, reduced-motion, and @media print styles
public/downloads/    # Downloadable Markdown guides & ZIP skills archive
scripts/             # Companion archive generator
```
