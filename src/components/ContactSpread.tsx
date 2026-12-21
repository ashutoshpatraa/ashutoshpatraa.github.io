import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScreentoneOverlay } from './EditorialPrimitives'

gsap.registerPlugin(ScrollTrigger)

const EMAIL = 'ashutoshpatra616@gmail.com'

const SOCIAL_LINKS = [
  { label: 'GITHUB', href: 'https://github.com/ashutoshpatraa' },
  { label: 'LINKEDIN', href: 'https://www.linkedin.com/in/ashutoshpatraa' },
  { label: 'INSTAGRAM', href: 'https://www.instagram.com/ashudoesnothinng' },
  { label: 'COMMUDLE', href: 'https://www.commudle.com/users/ashutoshpatra' },
]

export default function ContactSpread() {
  const sectionRef = useRef<HTMLElement>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true,
          },
          defaults: { ease: 'power3.out' },
        })

        tl.fromTo(
          '.contact-kanji-reveal',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55 }
        )
          .fromTo(
            '.contact-headline-reveal',
            { y: 26, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.65, stagger: 0.08 },
            '-=0.35'
          )
          .fromTo(
            '.contact-art-reveal',
            { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0 },
            { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 0.75 },
            '-=0.45'
          )
          .fromTo(
            '.contact-info-reveal',
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.45, stagger: 0.06 },
            '-=0.35'
          )

        gsap.to('.contact-art-parallax', {
          yPercent: -5,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: true,
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="relative bg-deep text-paper overflow-hidden"
    >
      {/* Subtle Seigaiha pattern + manga screentones on ink black */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.035]"
      >
        <defs>
          <pattern id="seigaiha-contact" width="84" height="42" patternUnits="userSpaceOnUse">
            <path
              d="M0 42 A42 42 0 0 1 84 42 M12 42 A30 30 0 0 1 72 42 M24 42 A18 18 0 0 1 60 42"
              fill="none"
              stroke="#F2EFE6"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#seigaiha-contact)" />
      </svg>
      <ScreentoneOverlay
        light
        className="absolute right-0 top-0 h-3/4 w-1/2 opacity-20 [mask-image:linear-gradient(to_bottom_left,black,transparent)]"
      />

      <div className="relative mx-auto max-w-[1440px] px-6 pt-24 pb-16 md:px-12 md:pt-32 md:pb-24">
        {/* Top Brush Calligraphic Header */}
        <div className="contact-kanji-reveal relative z-30 flex items-baseline gap-4 mb-5">
          <span className="font-kanji text-5xl sm:text-6xl leading-none text-paper select-none">
            繋がる
          </span>
          <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-crimson">
            TO CONNECT
          </span>
        </div>

        {/* Overlapping Headline + Secondary Shinobi Monochrome Portrait */}
        <div className="relative min-h-[340px] md:min-h-[470px] flex flex-col justify-between">
          {/* Oversized Wide Geometric Headline (behind overlapping character on right) */}
          <h2
            id="contact-heading"
            className="relative z-10 font-techno uppercase leading-[0.92] tracking-[0.02em] text-[clamp(2.6rem,8.4vw,7.8rem)] max-w-4xl"
          >
            <span className="contact-headline-reveal block text-paper">LET&apos;S</span>
            <span className="contact-headline-reveal block text-crimson">CONNECT.</span>
          </h2>

          {/* Secondary Monochrome + Selective Crimson Shinobi Close-Up */}
          <div className="contact-art-reveal contact-art-parallax pointer-events-none relative z-20 mx-auto mt-6 w-[88%] max-w-[360px] md:mt-0 md:w-[44%] md:max-w-[560px] md:absolute md:right-0 md:bottom-[-64px]">
            <picture>
              <source srcSet="./assets/portraits/alternate/shinobi-contact.webp" type="image/webp" />
              <img
                src="./assets/portraits/alternate/shinobi-contact.png"
                alt="Monochrome manga close-up of the masked shinobi with crimson eyes and scarf"
                width={1693}
                height={1400}
                loading="lazy"
                className="block w-full h-auto object-contain select-none"
              />
            </picture>
            {/* Soft ink fade at the bottom edge so character emerges cleanly from #050505 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-deep via-deep/75 to-transparent"
            />
          </div>

          {/* Direct Editorial Contact Info (Left, Asymmetric, No Rectangular Card) */}
          <div className="contact-info-reveal relative z-30 mt-10 md:mt-20 max-w-xl">
            <p className="font-sans text-sm sm:text-base text-paper/75 leading-relaxed max-w-md mb-7">
              Open to software collaborations, open-source projects, and conversations about web
              craft and systems.
            </p>

            <a
              href={`mailto:${EMAIL}`}
              className="editorial-link font-mono text-lg sm:text-2xl md:text-[1.7rem] text-paper hover:text-crimson transition-colors break-all"
            >
              {EMAIL}
            </a>

            <div className="mt-5 flex flex-wrap items-center gap-7 font-mono text-xs tracking-[0.16em] uppercase">
              <a
                href={`mailto:${EMAIL}`}
                className="editorial-link text-crimson hover:text-paper transition-colors"
              >
                SEND EMAIL ↗
              </a>
              <button
                type="button"
                onClick={handleCopy}
                aria-live="polite"
                className="editorial-link bg-transparent border-0 p-0 cursor-pointer font-mono text-xs tracking-[0.16em] uppercase text-paper/80 hover:text-crimson transition-colors"
              >
                {copied ? 'COPIED ✓' : 'COPY EMAIL'}
              </button>
            </div>
          </div>
        </div>

        {/* Minimal Editorial Social Links Strip (Thin Divider Lines, No Rectangular Cards) */}
        <nav
          aria-label="Social profiles"
          className="contact-info-reveal relative z-30 mt-16 md:mt-24 border-t border-b border-paper/20"
        >
          <ul className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-paper/15 list-none m-0 p-0">
            {SOCIAL_LINKS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-4 px-2 md:px-5 font-mono text-xs tracking-[0.18em] uppercase text-paper/85 hover:text-crimson transition-colors no-underline"
                >
                  <span className="editorial-link">{s.label}</span>
                  <span
                    aria-hidden="true"
                    className="text-paper/45 group-hover:text-crimson group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  >
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
