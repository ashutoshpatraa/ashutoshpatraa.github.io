import { FEATURED_PROJECTS, type FeaturedProject } from '../data/portfolioData'
import { ScreentoneOverlay } from './EditorialPrimitives'

function SteganographyDiagram() {
  return (
    <div className="border border-ink/25 bg-paper p-5 sm:p-6">
      <div className="flex items-center justify-between border-b border-ink/15 pb-2.5 mb-5 font-mono text-[10px] tracking-[0.16em] uppercase text-muted">
        <span>CLIENT-SIDE PIXEL PIPELINE</span>
        <span className="text-crimson">BROWSER ONLY</span>
      </div>
      <svg
        viewBox="0 0 560 150"
        className="w-full h-auto"
        role="img"
        aria-label="CipherFrame client-side encryption and PNG pixel embedding pipeline"
      >
        <rect x="6" y="34" width="118" height="72" fill="#F2EFE6" stroke="#101010" strokeWidth="1.5" />
        <text x="65" y="64" textAnchor="middle" fill="#101010" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="600">PLAINTEXT</text>
        <text x="65" y="84" textAnchor="middle" fill="#6E6B65" fontSize="9" fontFamily="IBM Plex Mono, monospace">UTF-8 PAYLOAD</text>

        <line x1="124" y1="70" x2="154" y2="70" stroke="#D10D2F" strokeWidth="1.5" />
        <polygon points="154,66 162,70 154,74" fill="#D10D2F" />

        <rect x="162" y="34" width="124" height="72" fill="#101010" />
        <text x="224" y="64" textAnchor="middle" fill="#F2EFE6" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="600">ENCRYPT</text>
        <text x="224" y="84" textAnchor="middle" fill="#D10D2F" fontSize="9" fontFamily="IBM Plex Mono, monospace">WEB CRYPTO</text>

        <line x1="286" y1="70" x2="316" y2="70" stroke="#D10D2F" strokeWidth="1.5" />
        <polygon points="316,66 324,70 316,74" fill="#D10D2F" />

        <rect x="324" y="34" width="124" height="72" fill="#F2EFE6" stroke="#101010" strokeWidth="1.5" />
        <text x="386" y="64" textAnchor="middle" fill="#101010" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="600">CANVAS RGBA</text>
        <text x="386" y="84" textAnchor="middle" fill="#6E6B65" fontSize="9" fontFamily="IBM Plex Mono, monospace">PIXEL EMBEDDING</text>

        <line x1="448" y1="70" x2="478" y2="70" stroke="#D10D2F" strokeWidth="1.5" />
        <polygon points="478,66 486,70 478,74" fill="#D10D2F" />

        <rect x="486" y="34" width="68" height="72" fill="#D10D2F" />
        <text x="520" y="66" textAnchor="middle" fill="#F2EFE6" fontSize="12" fontFamily="IBM Plex Mono, monospace" fontWeight="700">.PNG</text>
        <text x="520" y="84" textAnchor="middle" fill="#F2EFE6" fontSize="8" fontFamily="IBM Plex Mono, monospace">LOSSLESS</text>
      </svg>
    </div>
  )
}

function FileNinjaTerminal() {
  return (
    <div className="border border-ink bg-deep text-paper p-5 font-mono text-xs leading-relaxed">
      <div className="flex items-center justify-between border-b border-paper/15 pb-2.5 mb-3 text-[10px] tracking-[0.16em] text-paper/60 uppercase">
        <span>FILENINJA · CLI</span>
        <span className="text-crimson">PYTHON 3</span>
      </div>
      <pre className="overflow-x-auto text-[11px] sm:text-xs text-paper/90 m-0">
{`$ python fileninja.py --target ~/Downloads
[SCAN]   42 files detected
[SORT]   14 images  -> ./Images/
[SORT]   11 docs    -> ./Documents/
[SORT]    9 code    -> ./Scripts/
[SORT]    8 misc    -> ./Archives/
[DONE]   Directory organized in 0.04s`}
      </pre>
    </div>
  )
}

export default function ProjectSpread({
  onSelectCaseStudy,
}: {
  onSelectCaseStudy: (project: FeaturedProject) => void
}) {
  const [ghoul, cipher, focus, study, fileNinja] = FEATURED_PROJECTS

  return (
    <section id="work" aria-labelledby="work-heading" className="relative bg-paper text-ink overflow-hidden">
      {/* Japanese Magazine Chapter Opening Header */}
      <div className="relative mx-auto max-w-[1440px] px-6 pt-24 pb-14 md:px-12 md:pt-32 md:pb-16">
        {/* Subtle Seigaiha ornamental texture behind chapter opening */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.035]"
        >
          <defs>
            <pattern id="seigaiha-work" width="84" height="42" patternUnits="userSpaceOnUse">
              <path
                d="M0 42 A42 42 0 0 1 84 42 M12 42 A30 30 0 0 1 72 42 M24 42 A18 18 0 0 1 60 42"
                fill="none"
                stroke="#101010"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#seigaiha-work)" />
        </svg>

        <div className="relative z-10 border-b border-ink/25 pb-10">
          <div className="flex items-start justify-between gap-6 mb-4">
            <span className="font-kanji text-base sm:text-lg tracking-[0.2em] text-ink/75">
              制作記録
            </span>
            <span
              aria-hidden="true"
              className="font-kanji text-5xl sm:text-6xl leading-none text-ink/85 select-none"
            >
              作品
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8">
              <p className="font-brush text-3xl sm:text-4xl md:text-5xl -rotate-1 text-ink leading-none mb-3">
                Selected
              </p>
              <h2
                id="work-heading"
                className="font-techno uppercase text-crimson leading-[0.9] tracking-[0.02em] text-[clamp(2.5rem,7.8vw,6.8rem)]"
              >
                PROJECTS.
              </h2>
            </div>

            <div className="lg:col-span-4 lg:pb-2">
              <p className="font-sans text-sm sm:text-base text-ink/80 leading-relaxed border-l-2 border-crimson pl-4">
                Things I&apos;ve built, experiments I&apos;ve tried, and what I&apos;ve learned
                along the way.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 01 — GHOUL-ARCHIVE (Ink Black Feature) */}
      <article className="relative bg-deep text-paper border-y border-ink overflow-hidden">
        <ScreentoneOverlay light className="absolute right-0 top-0 h-full w-1/2 opacity-25 [mask-image:linear-gradient(to_left,black,transparent)]" />

        <div className="relative z-10 mx-auto max-w-[1440px] px-6 py-16 md:px-12 md:py-24 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.14em] uppercase text-crimson mb-4">
              <span>{ghoul.num}</span>
              <span className="text-paper/30">·</span>
              <span className="text-paper/70">{ghoul.year}</span>
            </div>

            <h3 className="font-techno text-3xl sm:text-5xl lg:text-6xl uppercase leading-[0.95] tracking-tight text-paper mb-4">
              {ghoul.title}
            </h3>
            <p className="font-serif italic text-2xl sm:text-3xl text-paper/80 mb-5">
              Japanese editorial graphic design meets manga-inspired frontend motion.
            </p>
            <p className="font-sans text-sm sm:text-base text-paper/75 max-w-xl leading-relaxed mb-8">
              {ghoul.summary}
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {ghoul.tech.map((t) => (
                <span
                  key={t}
                  className="font-mono text-[11px] tracking-[0.1em] uppercase border border-paper/25 px-3 py-1 text-paper/85"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-5 font-mono text-xs tracking-[0.14em] uppercase">
              <button
                type="button"
                onClick={() => onSelectCaseStudy(ghoul)}
                className="bg-crimson px-5 py-3 text-paper hover:bg-paper hover:text-ink transition-colors"
              >
                READ CASE STUDY ↗
              </button>
              <a
                href={ghoul.github}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-paper/35 px-5 py-3 text-paper hover:border-crimson hover:text-crimson transition-colors no-underline"
              >
                GITHUB REPO ↗
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-paper/20 bg-ink p-8 sm:p-10">
              <div className="font-kanji text-7xl sm:text-8xl leading-none text-crimson/90 select-none mb-6">
                東京
                <br />
                喰種
              </div>
              <div className="border-t border-paper/15 pt-4 flex items-center justify-between font-mono text-[11px] text-paper/65 uppercase">
                <span>TYPESCRIPT</span>
                <span>MANGA EDITORIAL</span>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* 02 — CIPHERFRAME (Asymmetric Technical Diagram) */}
      <article className="border-b border-ink/20 bg-paper">
        <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-12 md:py-24 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <SteganographyDiagram />
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="flex items-baseline justify-between border-b border-ink/15 pb-3 mb-5">
              <span className="font-mono text-xs tracking-[0.14em] uppercase text-crimson">
                {cipher.num} · {cipher.subtitle}
              </span>
              <span className="font-mono text-xs text-muted">{cipher.year}</span>
            </div>

            <h3 className="font-techno text-3xl sm:text-5xl uppercase leading-[0.95] tracking-tight text-ink mb-5">
              {cipher.title}
            </h3>
            <p className="font-sans text-sm sm:text-base text-ink/80 max-w-xl leading-relaxed mb-6">
              {cipher.summary}
            </p>

            <div className="flex flex-wrap gap-2 mb-7">
              {cipher.tech.map((t) => (
                <span
                  key={t}
                  className="font-mono text-[11px] tracking-[0.1em] uppercase border border-ink/25 px-2.5 py-1 text-ink"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onSelectCaseStudy(cipher)}
                className="bg-ink px-5 py-3 font-mono text-xs tracking-[0.14em] uppercase text-paper hover:bg-crimson transition-colors"
              >
                READ CASE STUDY ↗
              </button>
              <a
                href={cipher.github}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-ink px-5 py-3 font-mono text-xs tracking-[0.14em] uppercase text-ink hover:border-crimson hover:text-crimson transition-colors no-underline"
              >
                GITHUB REPO ↗
              </a>
            </div>
          </div>
        </div>
      </article>

      {/* 03 — FOCUSPLAY (Crimson Accent Band) */}
      <article className="border-b border-ink/20 bg-paper-alt">
        <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-12 md:py-20 grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-4 bg-crimson text-paper p-8 flex flex-col justify-between">
            <span className="font-mono text-xs tracking-[0.14em] uppercase text-paper/85">
              {focus.num} · {focus.year}
            </span>
            <div className="my-8">
              <div className="font-techno text-5xl sm:text-6xl leading-none">25:00</div>
              <div className="font-mono text-xs tracking-[0.14em] uppercase mt-3 text-paper/85">
                POMODORO + POINTS
              </div>
            </div>
            <span className="font-mono text-[11px] tracking-[0.14em] uppercase border-t border-paper/30 pt-3">
              {focus.status}
            </span>
          </div>

          <div className="lg:col-span-8 flex flex-col justify-between py-2 lg:pl-6">
            <div>
              <p className="font-mono text-xs tracking-[0.14em] uppercase text-muted mb-2">
                {focus.subtitle}
              </p>
              <h3 className="font-techno text-3xl sm:text-5xl uppercase leading-[0.95] text-ink mb-5">
                {focus.title}
              </h3>
              <p className="font-sans text-sm sm:text-base text-ink/80 max-w-2xl leading-relaxed mb-6">
                {focus.summary}
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {focus.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[11px] tracking-[0.1em] uppercase border border-ink/25 bg-paper px-2.5 py-1"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onSelectCaseStudy(focus)}
                className="bg-ink px-5 py-3 font-mono text-xs tracking-[0.14em] uppercase text-paper hover:bg-crimson transition-colors"
              >
                READ CASE STUDY ↗
              </button>
              <a
                href={focus.github}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-ink px-5 py-3 font-mono text-xs tracking-[0.14em] uppercase text-ink hover:border-crimson hover:text-crimson transition-colors no-underline"
              >
                GITHUB REPO ↗
              </a>
            </div>
          </div>
        </div>
      </article>

      {/* 04 & 05 — STUDYLOGIX & FILENINJA */}
      <div className="border-b border-ink">
        <div className="mx-auto max-w-[1440px] grid lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-ink/20">
          {/* 04 STUDYLOGIX */}
          <article className="px-6 py-14 md:px-12 md:py-20 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between font-mono text-xs tracking-[0.14em] uppercase text-muted mb-4">
                <span className="text-crimson">{study.num} · {study.year}</span>
                <span>{study.status}</span>
              </div>
              <h3 className="font-techno text-3xl sm:text-4xl uppercase leading-[0.95] text-ink mb-4">
                {study.title}
              </h3>
              <p className="font-sans text-sm sm:text-base text-ink/80 leading-relaxed mb-6">
                {study.summary}
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {study.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[11px] tracking-[0.1em] uppercase border border-ink/25 px-2.5 py-1"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4 border-t border-ink/15">
              <button
                type="button"
                onClick={() => onSelectCaseStudy(study)}
                className="bg-ink px-5 py-2.5 font-mono text-xs tracking-[0.14em] uppercase text-paper hover:bg-crimson transition-colors"
              >
                CASE STUDY ↗
              </button>
              {study.demo && (
                <a
                  href={study.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-crimson px-5 py-2.5 font-mono text-xs tracking-[0.14em] uppercase text-paper hover:bg-ink transition-colors no-underline"
                >
                  LIVE SITE ↗
                </a>
              )}
              <a
                href={study.github}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-ink px-5 py-2.5 font-mono text-xs tracking-[0.14em] uppercase text-ink hover:border-crimson hover:text-crimson transition-colors no-underline"
              >
                GITHUB ↗
              </a>
            </div>
          </article>

          {/* 05 FILENINJA */}
          <article className="px-6 py-14 md:px-12 md:py-20 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between font-mono text-xs tracking-[0.14em] uppercase text-muted mb-4">
                <span className="text-crimson">{fileNinja.num} · {fileNinja.year}</span>
                <span>{fileNinja.status}</span>
              </div>
              <h3 className="font-techno text-3xl sm:text-4xl uppercase leading-[0.95] text-ink mb-4">
                {fileNinja.title}
              </h3>
              <p className="font-sans text-sm sm:text-base text-ink/80 leading-relaxed mb-6">
                {fileNinja.summary}
              </p>
              <div className="mb-8">
                <FileNinjaTerminal />
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4 border-t border-ink/15">
              <button
                type="button"
                onClick={() => onSelectCaseStudy(fileNinja)}
                className="bg-ink px-5 py-2.5 font-mono text-xs tracking-[0.14em] uppercase text-paper hover:bg-crimson transition-colors"
              >
                CASE STUDY ↗
              </button>
              <a
                href={fileNinja.github}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-ink px-5 py-2.5 font-mono text-xs tracking-[0.14em] uppercase text-ink hover:border-crimson hover:text-crimson transition-colors no-underline"
              >
                GITHUB ↗
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
