# Portfolio — Sami Tfifha

Source of my personal portfolio, live at **[samitfifha.vercel.app](https://samitfifha.vercel.app/)**.

A single-page site built with React 18, TypeScript and Vite, with no UI framework and a
single runtime dependency (`clsx`). It is bilingual (French / English) and themable.

## Features

- French / English content from one typed dictionary (`src/i18n/strings.ts`)
- Accent color picker, persisted in `localStorage` and applied through CSS variables
- Scroll-reveal animations, custom cursor and a live Tunis clock
- Project accordion with screenshots of production apps (confidential data blurred)
- Mobile layout and reduced chrome on touch devices

## Getting started

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type check (tsc -b, strict) then production build in dist/
npm run preview   # serve the production build
```

## Project structure

```
src/
├─ main.tsx            entry point and global CSS, imported in layer order
├─ App.tsx             composes the page
├─ components/         persistent UI: top bar, status bar, cursor, rails, tweaks panel
├─ sections/           page content: hero, work, about, experience, skills, contact
├─ data/               typed content: projects, experience, skills
├─ i18n/strings.ts     all French and English strings
├─ hooks/              language, accent color, onboarding, scroll reveal, clock
└─ styles/             tokens → base → chrome → hero → sections → tweaks
```

Content lives in `src/data` and `src/i18n`; layout and visuals live in the section
components and their CSS layer.

## Deployment

Deployed on Vercel, which detects Vite automatically. Every push to `main` triggers a
production deployment.

## License

The code is available for reference. Texts, screenshots and personal information are not
licensed for reuse.
