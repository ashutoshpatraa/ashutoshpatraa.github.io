import { JOURNEY_STEPS } from '../data/portfolioData'

export default function AboutFeature() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-paper text-ink border-b border-ink"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-12 md:py-28">
        {/* Japanese Magazine Chapter Opening */}
        <div className="border-b border-ink/25 pb-10 mb-14">
          <div className="flex items-start justify-between gap-6 mb-4">
            <span className="font-kanji text-base sm:text-lg tracking-[0.2em] text-ink/75">
              著者紹介
            </span>
            <span
              aria-hidden="true"
              className="font-kanji text-5xl sm:text-6xl leading-none text-ink/85 select-none"
            >
              歩み
            </span>
          </div>

          <p className="font-brush text-3xl sm:text-4xl md:text-5xl -rotate-1 text-ink leading-none mb-3">
            About
          </p>
          <h2
            id="about-heading"
            className="font-techno uppercase leading-[0.9] tracking-[0.02em] text-[clamp(2.2rem,6.5vw,5.4rem)] text-ink"
          >
            ASHUTOSH <span className="text-crimson">PATRA.</span>
          </h2>
        </div>

        {/* Feature Spread */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Ink Calligraphic Plate (no geometric ninja icon or fake branding) */}
          <div className="lg:col-span-5">
            <div className="bg-deep text-paper p-8 sm:p-10 border border-ink">
              <div className="flex items-center justify-between border-b border-paper/15 pb-3 mb-8 font-mono text-[11px] tracking-[0.14em] uppercase">
                <span className="text-crimson">ASHUTOSH PATRA</span>
                <span className="text-paper/60">INDIA</span>
              </div>

              <div className="py-6 flex items-center justify-center">
                <span
                  aria-hidden="true"
                  className="font-kanji text-8xl sm:text-9xl leading-none text-paper select-none"
                >
                  忍
                </span>
              </div>

              <div className="space-y-2.5 border-t border-paper/15 pt-5 font-mono text-xs tracking-[0.1em] uppercase">
                <div className="flex justify-between">
                  <span className="text-paper/55">ROLE</span>
                  <span>CS STUDENT &amp; DEVELOPER</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-paper/55">FOCUS</span>
                  <span>WEB &amp; LINUX SYSTEMS</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-paper/55">ETHOS</span>
                  <span className="text-crimson">BUILD. BREAK. LEARN.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Copy + Chronology */}
          <div className="lg:col-span-7 space-y-8">
            <blockquote className="font-serif italic text-3xl sm:text-4xl leading-[1.18] text-ink border-l-2 border-crimson pl-5">
              “I started coding at twelve by scripting game loops in Lua — and stayed because
              building something from a blank file never stops feeling remarkable.”
            </blockquote>

            <div className="grid sm:grid-cols-2 gap-6 font-sans text-sm sm:text-[15px] text-ink/85 leading-relaxed">
              <p>
                I’m an 18-year-old Computer Science student and developer from India. My path into
                software began with curiosity: Lua scripts in Roblox (2020), Python automation and
                Pygame (2021), and shipping my first HTML/CSS/JS sites to GitHub Pages (2022).
              </p>
              <p>
                Over the past two years I’ve focused on building practical student tools like
                StudyLogix, FocusPlay, FileNinja, and GradeMate, alongside browser experiments like
                CipherFrame and ghoul-archive. Right now I’m deepening my grasp of TypeScript,
                React, C fundamentals, and Linux systems as I begin university.
              </p>
            </div>

            {/* Learning Journey */}
            <div className="border-t border-ink pt-8">
              <h3 className="font-mono text-xs tracking-[0.16em] uppercase text-crimson mb-5">
                JOURNEY · 2020 — 2026+
              </h3>
              <div className="divide-y divide-ink/15 border-y border-ink/15">
                {JOURNEY_STEPS.map((step) => (
                  <div
                    key={step.year}
                    className="py-3.5 grid sm:grid-cols-[100px_190px_1fr] gap-2 sm:gap-4 items-baseline"
                  >
                    <span className="font-mono text-xs font-medium text-crimson">
                      {step.year}
                    </span>
                    <span className="font-sans text-sm sm:text-base font-bold text-ink">
                      {step.title}
                    </span>
                    <span className="font-sans text-xs sm:text-sm text-ink/75">
                      {step.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
