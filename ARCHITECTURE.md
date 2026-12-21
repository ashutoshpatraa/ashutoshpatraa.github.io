# Architecture — ASHU//SYSTEM

- **Runtime:** Static React 18 + TypeScript + Vite SPA (`base: './'`) outputting to `dist/` for GitHub Pages.
- **No Backend / No Runtime CDNs:** Self-hosted `@fontsource` WOFF2 fonts, local images in `public/assets/`, static fallback data in `src/data/`.
- **Motion:** GSAP + ScrollTrigger for hero entrance, masked reveals, and subtle parallax, gated by `window.matchMedia('(prefers-reduced-motion: reduce)')`.
- **Components (`src/components/`):**
  - `ArchiveNavigation.tsx` — Minimal editorial top bar + magazine-contents mobile overlay.
  - `EditorialHero.tsx` — 6-layer poster composition with oversized crimson display type and overlapping transparent portrait.
  - `ProjectSpread.tsx` — Individually art-directed spreads for each featured project + static hash-compatible case study modal/drawer (`#project/<id>`).
  - `AboutFeature.tsx` — Magazine-style personal profile with ink portrait and verified student journey.
  - `TechnicalIndex.tsx` — Categorized editorial catalog distinguishing proficient vs. currently-learning technologies.
  - `DeveloperArchive.tsx` — Structured GitHub repository table (`REPOSITORY / LANGUAGE / STATUS / LINK`) with live API + static fallback.
  - `ContactSpread.tsx` & `FooterColophon.tsx` — High-contrast closing spread and printed-publication footer.
  - `EditorialPrimitives.tsx` — Shared `ChapterLabel`, `GraphicRegistrationMark`, `ScreentoneOverlay`, `PaperTexture`.
