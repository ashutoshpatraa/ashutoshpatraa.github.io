# Deployment — GitHub Pages

- **Target:** GitHub Pages via `.github/workflows/deploy.yml` (push to `main` or manual dispatch).
- **Custom Domain:** `ashutoshpatra.tech` preserved via `CNAME` and `public/CNAME`.
- **Build Command:** `npm ci --legacy-peer-deps && npm run build` -> outputs static `dist/`.
- **Verification:** `npm run preview` serves `dist/` locally to verify relative `./assets/...` paths, fonts, images, and hash/anchor navigation.
