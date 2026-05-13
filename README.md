# devfolio

A Vite + React + TypeScript portfolio ported from the HTML prototype in `../Portfolio.html`.

## Run locally

```bash
cd vite-app
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build       # typecheck + bundle to dist/
npm run preview     # serve the prod build locally
```

## What's inside

```
vite-app/
├─ index.html              Google Fonts + root div
├─ vite.config.ts
├─ tsconfig.json
└─ src/
   ├─ main.tsx             entry + global CSS imports
   ├─ App.tsx              composes the page
   ├─ styles/
   │  ├─ tokens.css        CSS variables (colors, fonts)
   │  ├─ base.css          reset, cursor styles, <main> layout
   │  ├─ chrome.css        topbar, rails, status bar, V-switch
   │  ├─ hero.css          V1 / V2 / V3 / V4 hero variants
   │  ├─ sections.css      about, work, experience, skills, contact
   │  └─ tweaks.css        floating accent-picker panel
   ├─ components/
   │  ├─ Cursor.tsx        custom cursor (ring + dot, pointer-aware)
   │  ├─ TopBar.tsx        left mark · center nav · right clock
   │  ├─ Rails.tsx         vertical guide rails
   │  ├─ StatusBar.tsx     bottom status line
   │  ├─ VSwitch.tsx       V1 / V2 / V3 / V4 tab buttons
   │  ├─ TweaksPanel.tsx   floating accent-color picker
   │  └─ FooterMarquee.tsx scrolling footer strip
   ├─ sections/
   │  ├─ hero/
   │  │  ├─ HeroV1.tsx     stacked display type
   │  │  ├─ HeroV2.tsx     split · name + index of work
   │  │  ├─ HeroV3.tsx     full-bleed poster
   │  │  └─ HeroV4.tsx     editorial spread
   │  ├─ About.tsx
   │  ├─ Work.tsx          accordion list
   │  ├─ Experience.tsx
   │  ├─ Skills.tsx
   │  └─ Contact.tsx
   ├─ data/
   │  ├─ projects.ts       6 typed projects
   │  ├─ experience.ts     3 roles
   │  └─ skills.ts         4 categories
   └─ hooks/
      ├─ useHeroVariant.ts V1–V4 + keyboard 1/2/3/4 + localStorage
      ├─ useTunisClock.ts  live Tunis time for the topbar
      └─ useAccent.ts      accent color persisted to localStorage
```

## Replace the placeholders

- **Name, bio, social links** — edit `src/sections/hero/*.tsx` and `src/sections/Contact.tsx`
- **Projects** — `src/data/projects.ts`
- **Experience** — `src/data/experience.ts`
- **Skills** — `src/data/skills.ts`
- **Accent palette** — `src/hooks/useAccent.ts` (`ACCENT_SWATCHES`)
- **Portrait image** — `src/sections/hero/HeroV4.tsx` (`.portrait` div)
- **Project thumbnails** — `src/sections/Work.tsx` (`.thumb` div)

## Deploy

- **Vercel** — import the repo, framework auto-detected as Vite. Root directory: `vite-app`.
- **Netlify** — build command `npm run build`, publish directory `dist`.
- **GitHub Pages** — add `base: '/<repo>/'` in `vite.config.ts` then `npm run build` and deploy `dist/`.

## Keyboard

- `1` `2` `3` `4` — switch hero variant (persisted)
- Use the bottom-right Tweaks panel to change the accent color (persisted)
