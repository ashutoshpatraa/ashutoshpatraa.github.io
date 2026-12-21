# Existing Website Audit — `ashutoshpatraa.github.io`

## 1. Existing Architecture
- **Framework & Build:** React 18.3.1, TypeScript 5.5.3, Vite 5.3.5 (`base: './'`, output `dist/`).
- **Styling:** Tailwind CSS 3.4.7 + custom CSS in `src/index.css` (402 lines) with dark-mode glassmorphism variables.
- **3D & Animation:** `three` (^0.167.1), `@react-three/fiber` (^8.17.5), `@react-three/drei` (^9.109.2), `framer-motion` (^11.3.24), `gsap` (^3.12.5).
- **Deployment:** GitHub Actions (`.github/workflows/deploy.yml`) running `npm ci --legacy-peer-deps` and `npm run build`, deploying `./dist` to GitHub Pages.
- **Custom Domain:** `CNAME` (`ashutoshpatra.tech`), duplicated in both root `CNAME` and `public/CNAME`.
- **SEO:** `index.html` with Open Graph, Twitter Card, JSON-LD `Person` schema, `robots.txt`, and `sitemap.xml`.

## 2. Current Functionality
- Single-page anchor-navigated portfolio (`#hero`, `#about`, `#skills`, `#projects`, `#github-command-center`, `#timeline`, `#contact`).
- Blocking `LoadingScreen` component that hides `#main-content` (`opacity: 0`, `pointerEvents: 'none'`) until completion.
- `HeroSection` with Three.js particle canvas (`HeroCanvas`), typewriter role switcher, bio, CTAs, and social links.
- `AboutSection` with circular photo + spinning neon rings, fake macOS terminal `character_profile.json`, RPG attribute percentage bars (`STAT_BARS`), and 4 achievement cards.
- `SkillsSection` with pill-shaped category filters, emoji-based skill cards with 5-dot proficiency ratings, and summary counts.
- `ProjectsSection` with 3D-tilt glassmorphic cards (`FEATURED_PROJECTS`: FocusPlay, StudyLogix, FileNinja, Paimon's Codex, GradeMate) and `OTHER_PROJECTS` mini cards.
- `GithubSection` fetching live data from `api.github.com/users/ashutoshpatraa` alongside `Github3DGlobe` (Three.js), with no error/rate-limit fallback UI.
- `TimelineSection` with alternating scroll-linked vertical timeline (2020–2026+).
- `ContactSection` with `mailto:` link, clipboard copy button, and social links.

## 3. Visual Problems (AI-Generated Patterns Identified)
- **Generic dark-mode neon aesthetic:** `#000005` background with `#00D4FF` cyan and `#A855F7` purple gradients everywhere.
- **Overused glassmorphism:** `backdrop-filter: blur(20px)` cards with glowing borders across every section.
- **Template-driven section cadence:** Every section follows the same centered/left-aligned eyebrow + gradient heading + subtitle + grid of identical cards.
- **Gimmicks & visual noise:** Blocking `LoadingScreen` (captured as a black screen in `public/screenshots/loading_or_hero_1780988016442.png`), `CustomCursor` with `cursor: none`, typewriter hero text, fake macOS window chrome, RPG XP bars (`Curiosity: 95`), emoji-heavy project banners, `"● MISSION AVAILABLE"` badges, and unnecessary Three.js particle/globe scenes.
- **Navbar layout breakage:** As observed in `public/screenshots/about_section_1780988045747.png`, the `< Ashutosh Patra />` signature logo wraps onto two lines and overlaps nav links, while the `Hire Me` button wraps onto two lines and collides with the mobile menu button.

## 4. Technical, Accessibility & Performance Issues
- **Bundle bloat:** `npm run build` outputs `vendor-three` at **950.75 kB** (263.16 kB gzipped), triggering Vite's >600 kB chunk warning.
- **Runtime CDN dependency:** `index.html` loads `Outfit`, `Plus Jakarta Sans`, and `Space Mono` from `fonts.googleapis.com` at runtime.
- **Legacy root files:** Unused `script.js`, `style.css`, `Agustina.woff`, `1721287147675.jpg`, `81840864.jpg`, and `ashu.png` (graffiti text image) remain in the repository root.
- **API fragility:** `GithubSection` has no rate-limit handling, loading state, or static fallback if `api.github.com` fails or throttles.
- **Accessibility:** `cursor: none` on `body` degrades pointer visibility; `LoadingScreen` delays content access; low-contrast muted text (`#4A5568` on `#000005`).
- **Missing verified repo:** `sentinel-linux` requested in the brief does not exist in `ashutoshpatraa`'s public GitHub repositories; `ghoul-archive` does exist (`https://github.com/ashutoshpatraa/ghoul-archive`, TypeScript).

## 5. Retain, Redesign & Remove Plan
- **Retain:** React + TypeScript + Vite architecture, `base: './'`, `CNAME` (`ashutoshpatra.tech`), `.github/workflows/deploy.yml`, verified personal info, verified project data, `gsap` (with `ScrollTrigger`), `robots.txt`, `sitemap.xml`.
- **Redesign from foundations:** Visual identity (`ASHU//SYSTEM`), color palette (Paper White `#F2EFE6`, Ink Black `#101010`, Crimson Red `#D10D2F`), self-hosted typography, editorial hero with illustrated portrait, individually art-directed project spreads, technical skills index, GitHub archive with static fallback, editorial about feature, dramatic closing contact spread, and colophon footer.
- **Remove:** `three`, `@react-three/fiber`, `@react-three/drei`, `@types/three`, `framer-motion` (consolidating motion on GSAP + CSS), `LoadingScreen`, `CustomCursor`, `HeroCanvas`, `Github3DGlobe`, `Magnetic`, RPG stat bars, and legacy root `script.js`/`style.css`.
