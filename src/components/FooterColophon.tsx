export default function FooterColophon() {
  const year = new Date().getFullYear()

  const scrollToTop = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' })
  }

  return (
    <footer role="contentinfo" className="bg-deep text-paper border-t border-paper/15">
      <div className="mx-auto max-w-[1440px] px-6 py-8 md:px-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        {/* ASHUTOSH. wordmark matching navigation + small calligraphic seal */}
        <div className="flex items-center gap-4">
          <a
            href="#hero"
            className="font-techno text-base sm:text-lg tracking-[0.06em] text-paper hover:text-crimson transition-colors no-underline"
          >
            ASHUTOSH<span className="text-crimson">.</span>
          </a>
          <span
            aria-hidden="true"
            className="font-kanji text-lg text-paper/60 select-none"
          >
            忍
          </span>
        </div>

        {/* Copyright */}
        <p className="font-mono text-xs tracking-[0.12em] text-paper/65 m-0">
          © {year} Ashutosh Patra
        </p>

        {/* Smooth Back to Top */}
        <button
          type="button"
          onClick={scrollToTop}
          className="editorial-link bg-transparent border-0 p-0 cursor-pointer font-mono text-xs tracking-[0.16em] uppercase text-paper/85 hover:text-crimson transition-colors"
        >
          BACK TO TOP ↑
        </button>
      </div>
    </footer>
  )
}
