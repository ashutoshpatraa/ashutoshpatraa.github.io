import { TECHNICAL_INDEX } from '../data/portfolioData'

export default function TechnicalIndex() {
  return (
    <section id="stack" aria-labelledby="stack-heading" className="bg-paper-alt text-ink border-b border-ink">
      <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-12 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-ink pb-10 mb-14">
          <div>
            <span className="font-kanji text-base sm:text-lg tracking-[0.2em] text-ink/75 block mb-4">
              技術目録
            </span>
            <p className="font-brush text-3xl sm:text-4xl -rotate-1 text-ink leading-none mb-3">
              Skills &amp;
            </p>
            <h2
              id="stack-heading"
              className="font-techno uppercase leading-[0.9] tracking-[0.02em] text-[clamp(2.4rem,6.5vw,5.4rem)] text-ink"
            >
              TOOLS <span className="text-crimson">USED.</span>
            </h2>
          </div>

          <div className="flex items-center gap-6 font-mono text-xs tracking-[0.12em] uppercase">
            <span className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 bg-ink" aria-hidden="true" />
              CORE
            </span>
            <span className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 bg-crimson" aria-hidden="true" />
              LEARNING
            </span>
          </div>
        </div>

        {/* Catalog Rows */}
        <div className="space-y-12">
          {TECHNICAL_INDEX.map((group) => (
            <div
              key={group.num}
              className="grid lg:grid-cols-12 gap-6 border-b border-ink/20 pb-10 last:border-b-0 last:pb-0"
            >
              <div className="lg:col-span-4 flex items-start gap-4">
                <span className="font-techno text-2xl sm:text-3xl leading-none text-crimson pt-0.5">
                  {group.num}
                </span>
                <div>
                  <h3 className="font-sans text-xl sm:text-2xl font-bold uppercase tracking-tight text-ink leading-tight">
                    {group.category}
                  </h3>
                </div>
              </div>

              <div className="lg:col-span-8 divide-y divide-ink/15 border-t border-ink/15 lg:border-t-0">
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                      <span className="font-sans text-base font-bold text-ink min-w-[190px]">
                        {item.name}
                      </span>
                      <span className="font-sans text-xs sm:text-sm text-ink/75">
                        {item.note}
                      </span>
                    </div>
                    <span
                      className={`self-start sm:self-center shrink-0 font-mono text-[10px] tracking-[0.14em] uppercase px-2.5 py-0.5 border ${
                        item.stage === 'LEARNING'
                          ? 'border-crimson text-crimson'
                          : 'border-ink/30 text-ink'
                      }`}
                    >
                      {item.stage}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
