# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install
npm run dev       # Vite dev server on http://localhost:5173
npm run build     # tsc -b (typecheck) then vite build → dist/
npm run preview   # serve the prod build
npm run lint      # eslint .
```

There is no test runner configured. `npm run build` is the canonical correctness check — it runs `tsc -b` with `strict`, `noUnusedLocals`, and `noUnusedParameters` enabled, so unused imports/vars will fail the build.

Note: the README's "cd vite-app" instruction is stale — this repo *is* the Vite app. Run npm commands from the repo root.

## Architecture

Single-page React 18 + TypeScript + Vite portfolio. No router, no state library — `App.tsx` composes the entire page top-to-bottom and a small set of hooks own the only persistent state.

**Hero variants are the central interaction.** `useHeroVariant` (src/hooks/useHeroVariant.ts) holds `1 | 2 | 3 | 4`, persists to `localStorage` under `portfolio-variant`, and listens for global `1`/`2`/`3`/`4` keypresses (skipped when typing in inputs). `App.tsx` conditionally renders one of `HeroV1`–`HeroV4` keyed by variant — switching keys forces remount so each hero plays its entry animation. `VSwitch` and `StatusBar` both read/write this variant.

**Theming is CSS-variable driven.** `useAccent` (src/hooks/useAccent.ts) writes `--accent` onto `document.documentElement` and persists to `localStorage` under `portfolio-accent`. `TweaksPanel` is the only UI for it. All component CSS reads `var(--accent)` rather than hard-coding colors. Other tokens live in `src/styles/tokens.css`.

**Style layering matters.** `main.tsx` imports CSS in a specific order: `tokens → base → chrome → hero → sections → tweaks`. Later files override earlier ones. When adding styles, place them in the layer that matches their scope rather than introducing new global CSS files.

**Content is data-driven.** `src/data/{projects,experience,skills}.ts` are typed arrays consumed by their matching section component. To change portfolio content, edit data files; to change layout/visuals, edit the section component or its CSS layer.

**Chrome vs. content.** Components in `src/components/` (Cursor, Rails, TopBar, StatusBar, VSwitch, TweaksPanel, FooterMarquee) are persistent UI chrome rendered outside `<main>` (except FooterMarquee). Components in `src/sections/` are scrolling page content inside `<main>`. Keep this split when adding new UI.

## Conventions

- Named exports for components (`export function Foo`), default export only for `App`.
- `clsx` is the only utility dependency — use it for conditional classNames.
- TypeScript is strict; `noUnusedLocals`/`noUnusedParameters` will block builds on dead code.
- Hooks return `[value, setter] as const` tuples (see `useHeroVariant`, `useAccent`).
