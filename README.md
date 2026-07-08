# Srinivas Peddakonda — Profile

A premium, single-page personal profile for **Srinivas Peddakonda**, Cyber Security Operations
Analyst at Wipro (Bengaluru). Built with **React + TypeScript + Vite**. Light/dark theme,
scroll-reveal animations, and a responsive editorial layout.

## Sections

Hero · About · Personal Profile · Family · Education · Career/Experience · Skills · Life Journey ·
Gallery · Values · Contact.

All content lives in **`src/data.ts`** — edit that one file to change any text, contact number,
family member, skill, or photo. Photos are in `src/assets/`.

## Local development

```bash
npm install       # dependencies are already vendored in node_modules
npm run dev       # start dev server (http://localhost:5173)
npm run build     # typecheck + production build into dist/
npm run preview   # preview the production build locally
```

## Deploy to Vercel

This repo is Vercel-ready (`vercel.json` sets framework = Vite).

**Option A — Dashboard**
1. Push this folder to a GitHub repo.
2. On [vercel.com](https://vercel.com) → **Add New → Project** → import the repo.
3. Framework Preset: **Vite** · Build Command: `npm run build` · Output Directory: `dist`.
4. Click **Deploy**.

**Option B — CLI**
```bash
npm i -g vercel
vercel          # preview deploy
vercel --prod   # production deploy
```

## Tech

- React 18 + TypeScript 5
- Vite 5
- Zero runtime dependencies beyond React; fonts loaded from Google Fonts
