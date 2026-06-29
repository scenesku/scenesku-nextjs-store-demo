# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start dev server (http://localhost:3000)
npm run build      # Production build
npm run start      # Start production server
npm run lint       # ESLint (flat config, eslint-config-next with core-web-vitals + typescript)
```

## Stack

- **Next.js 16** with App Router (React 19, React DOM 19)
- **TypeScript** (strict mode, bundler module resolution)
- **Tailwind CSS v4** via `@tailwindcss/postcss` plugin
- **Geist** font family (sans + mono) loaded via `next/font/google`
- **npm** as package manager (package-lock.json)

## Architecture

- `src/app/` — App Router directory. All routes, layouts, and pages live here.
- `src/app/layout.tsx` — Root layout with Geist font CSS variables and dark mode support.
- `src/app/globals.css` — Tailwind v4 import (`@import "tailwindcss"`) with `@theme inline` for custom design tokens (`--color-background`, `--color-foreground`, `--font-sans`, `--font-mono`).
- `public/` — Static assets (SVGs).
- Path alias: `@/*` maps to `./src/*`.

## Conventions

- Tailwind v4 syntax: use `@theme inline` block for design tokens, not `tailwind.config.js`.
- Dark mode via `prefers-color-scheme` media query (CSS custom properties toggle in `globals.css`).
- ESLint uses flat config format (`eslint.config.mjs`).
