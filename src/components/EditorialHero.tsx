import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScreentoneOverlay } from './EditorialPrimitives'

gsap.registerPlugin(ScrollTrigger)

export default function EditorialHero() {
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
        tl.fromTo(
          '.hero-bg-word',
          { xPercent: -4, opacity: 0 },
          { xPercent: 0, opacity: 1, duration: 0.6 }
        )
          .fromTo(
            '.hero-shinobi-art',
            { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0 },
            { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 0.65 },
            '-=0.35'
          )
          .fromTo(
            '.hero-brush-title',
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.4 },
            '-=0.35'
          )
          .fromTo(
            '.hero-meta-reveal',
            { y: 8, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.35, stagger: 0.04 },
            '-=0.25'
          )

        gsap.to('.hero-bg-word', {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
        gsap.to('.hero-shinobi-art', {
          yPercent: -4,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hero"
      ref={heroRef}
      aria-labelledby="hero-display-title"
      className="relative min-h-[100svh] md:h-[100svh] md:min-h-[680px] w-full overflow-hidden bg-paper border-b border-ink/20"
    >
      {/* Z1: Restrained Japanese Seigaiha ornamental pattern + fine linework + faint screentones */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
      >
        <defs>
          <pattern id="seigaiha-faint" width="84" height="42" patternUnits="userSpaceOnUse">
            <path
              d="M0 42 A42 42 0 0 1 84 42 M12 42 A30 30 0 0 1 72 42 M24 42 A18 18 0 0 1 60 42"
              fill="none"
              stroke="#101010"
              strokeWidth="1"
            />
            <path
              d="M-42 21 A42 42 0 0 1 42 21 M42 21 A42 42 0 0 1 126 21"
              fill="none"
              stroke="#101010"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#seigaiha-faint)" />
      </svg>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 md:inset-x-12 top-16 bottom-6 border-x border-ink/[0.06]"
      />
      <ScreentoneOverlay className="absolute right-0 top-14 h-[45%] w-[32%] opacity-20 [mask-image:linear-gradient(to_bottom_left,black,transparent)]" />
      <ScreentoneOverlay className="absolute left-0 bottom-0 h-[25%] w-[28%] opacity-15 [mask-image:linear-gradient(to_top_right,black,transparent)]" />

      {/* Desktop: Unified Overlapping Poster Layers | Mobile: Clean Vertical Poster Flow */}
      <div className="relative mx-auto h-full w-full max-w-[1440px] px-6 md:px-12 pt-20 pb-8 md:py-0">
        {/* Z4: Expressive Brush Lettering (~60% larger) Immediately Above Left Portion of SHINOBI */}
        <p className="hero-brush-title relative z-30 md:absolute md:left-12 md:top-[20%] font-brush text-4xl sm:text-5xl md:text-[3.4rem] -rotate-2 text-ink leading-none tracking-tight mb-3 md:mb-0 drop-shadow-[1px_1px_0px_rgba(16,16,16,0.12)]">
          Ashutosh
        </p>

        {/* Z2: Massive Horizontal Crimson SHINOBI Aligned to Content Margin Behind Character */}
        <div className="relative z-10 flex justify-start md:absolute md:inset-x-12 md:top-[41%] md:-translate-y-1/2 pointer-events-none select-none">
          <h1
            id="hero-display-title"
            className="hero-bg-word w-full text-left font-techno uppercase text-crimson leading-[0.88] tracking-[0.03em] text-[clamp(2.5rem,11.6vw,11.2rem)]"
          >
            SHINOBI
          </h1>
        </div>

        {/* Z3: Central Transparent Anime Ninja Artwork (~80% Hero Height, Anchored to Bottom) */}
        <div className="hero-shinobi-art pointer-events-none relative z-20 -mt-8 flex justify-center md:absolute md:inset-x-0 md:bottom-0 md:mt-0">
          <picture>
            <source srcSet="./assets/portraits/hero/shinobi-hero.webp" type="image/webp" />
            <img
              src="./assets/portraits/hero/shinobi-hero.png"
              alt="Masked shinobi anime character illustration"
              width={2048}
              height={1365}
              className="block h-auto w-[104%] max-w-[440px] md:h-[78vh] md:max-h-[740px] md:w-auto md:max-w-none object-contain select-none"
            />
          </picture>
        </div>

        {/* Z4: Lower-Left Compact Personal Introduction & Actions (Moved Upward, High Readability) */}
        <div className="hero-meta-reveal relative z-30 mt-6 md:mt-0 md:absolute md:left-12 md:bottom-16 max-w-[320px] lg:max-w-[340px]">
          <p className="font-sans text-sm font-bold uppercase tracking-[0.06em] text-ink">
            ASHUTOSH PATRA
          </p>
          <p className="font-mono text-xs text-crimson tracking-[0.03em] mt-0.5 mb-2.5">
            Computer Science Student &amp; Developer
          </p>
          <p className="font-sans text-sm text-ink/90 leading-relaxed mb-4">
            Building software, experimenting with Linux, and learning through projects.
          </p>
          <div className="flex items-center gap-6 font-mono text-xs tracking-[0.12em] uppercase">
            <a
              href="#work"
              className="editorial-link text-ink font-medium hover:text-crimson transition-colors"
            >
              Explore Projects ↗
            </a>
            <a
              href="https://github.com/ashutoshpatraa"
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link text-ink/75 hover:text-crimson transition-colors"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        {/* Z4: Right-Side Prominent Japanese Calligraphy & Supporting Phrase (Moved Higher) */}
        <div className="hero-meta-reveal relative z-30 mt-6 flex items-end justify-between md:mt-0 md:block md:text-right md:absolute md:right-12 md:bottom-24">
          <div>
            <span
              className="font-kanji text-5xl sm:text-6xl text-ink leading-none select-none block"
              aria-hidden="true"
            >
              忍者
            </span>
            <p className="font-kanji text-base sm:text-lg text-ink/90 mt-2">
              好奇心と創造力
            </p>
            <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-muted mt-0.5">
              Curiosity &amp; Creativity
            </p>
          </div>
        </div>

        {/* Minimal Bottom-Right Scroll Indicator */}
        <div className="hero-meta-reveal hidden md:block absolute right-12 bottom-6 z-30 font-mono text-[11px] tracking-[0.18em] uppercase text-crimson">
          SCROLL ↓
        </div>
      </div>
    </section>
  )
}
