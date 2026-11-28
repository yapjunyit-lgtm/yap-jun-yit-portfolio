# Yap Jun Yit — Portfolio

**Live site:** [yapjunyit-lgtm.github.io/yap-jun-yit-portfolio](https://yapjunyit-lgtm.github.io/yap-jun-yit-portfolio/)

A lightweight React + Vite portfolio presenting full-stack business platforms, applied AI workflows, and computer vision pipelines through interactive case studies, system architecture diagrams, and verified engineering decisions.

## Highlights

- **Interactive Exhibition Hero** — 5-project spatial switcher with pointer parallax, reduced-motion support, and keyboard accessibility.
- **Technical Case Studies** — Native full-screen `<dialog>` case studies with shareable hash URLs (`#project/<slug>`), key constraints & trade-offs, bespoke 4-stage architecture diagrams, and silent looping `.webm` walkthroughs.
- **Curated Archive & ATS Resume** — Compact tabular index for earlier builds alongside a downloadable 2-page single-column ATS resume (`public/resume.pdf`).
- **Editorial Design System** — Warm stone canvas, charcoal ink, restrained cobalt accents, and Manrope + Instrument Serif + IBM Plex Mono typography documented in `DESIGN.md`.

## Local Development

```sh
npm ci
npm run dev
```

Open `http://localhost:5173/yap-jun-yit-portfolio/`.

## Structure

- `src/data/internshipProjects.js` — Five featured internship case studies (AI Architect, D&Z CRM, WillyDo, WMS, Dr Vision)
- `src/data/projects.js` — AutoBot CRM case study and 12 earlier builds in the archive
- `src/data/profile.js` — Experience timeline, education, core stack, and contact/resume links
- `src/components/ArchitectureDiagram.jsx` — Per-project 4-stage system architecture diagrams
- `src/components/ProjectShowcase.jsx` — Interactive hero exhibition switcher
- `src/styles/tokens.css`, `src/styles/global.css` — Design tokens and base styles
- `public/work/`, `public/resume.pdf`, `public/og-image.png` — Project previews, ATS resume PDF, and OpenGraph social card

## Verification

```sh
npm run lint
npm run build
node scripts/check-portfolio.mjs
```

`scripts/check-portfolio.mjs` validates all 18 shareable hash routes, invalid/removed route handling, required internship case-study metadata, showcase poses, and every referenced media file under `public/`.
