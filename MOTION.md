# Motion & Interaction Specification

- **Library:** GSAP (`gsap` + `gsap/ScrollTrigger`), single unified motion system.
- **Hero Entrance:** Fast, non-blocking (~0.9s total, content visible immediately if reduced-motion):
  1. Paper grain & registration marks settle.
  2. Oversized crimson `ASHUTOSH / PATRA.` reveals via clip-path mask.
  3. Transparent illustrated portrait scales/slides subtly into foreground.
  4. Annotations (`VOL.01`, `FIG.01`) and primary CTAs fade in.
- **Scroll Triggers:** Masked headline reveals, subtle portrait parallax, horizontal rule draws, and chapter transitions.
- **Reduced Motion:** `gsap.matchMedia()` checks `(prefers-reduced-motion: reduce)` and skips/simplifies all scroll & entrance transforms while keeping full visibility.
