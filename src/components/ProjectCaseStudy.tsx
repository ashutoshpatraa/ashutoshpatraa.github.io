import { useEffect } from 'react'
import { type FeaturedProject } from '../data/portfolioData'

export default function ProjectCaseStudy({
  project,
  onClose,
}: {
  project: FeaturedProject | null
  onClose: () => void
}) {
  useEffect(() => {
    if (!project) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex justify-end bg-deep/75 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative h-full w-full max-w-2xl overflow-y-auto bg-paper text-ink border-l border-ink p-6 sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-ink/20 pb-4 mb-8">
          <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-crimson">
            PROJECT {project.num} · {project.year}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="border border-ink px-3 py-1 font-mono text-xs tracking-[0.15em] uppercase hover:bg-ink hover:text-paper transition-colors"
          >
            CLOSE ×
          </button>
        </div>

        {/* Title */}
        <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-muted mb-3">
          {project.subtitle}
        </p>
        <h2
          id="case-study-title"
          className="font-techno text-3xl sm:text-4xl uppercase tracking-tight text-ink leading-[1.02] mb-6"
        >
          {project.title}
        </h2>

        {/* Tech strip */}
        <div className="flex flex-wrap gap-2 border-y border-ink/15 py-3 mb-8">
          {project.tech.map((t) => (
            <span
              key={t}
              className="font-mono text-[11px] uppercase tracking-[0.1em] border border-ink/25 px-2.5 py-1 text-ink"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Case Study Sections */}
        <div className="space-y-7 text-sm sm:text-[15px] leading-relaxed">
          <div>
            <h3 className="font-mono text-[11px] tracking-[0.16em] uppercase text-crimson mb-2">
              01 · OVERVIEW
            </h3>
            <p className="text-ink/85">{project.caseStudy.overview}</p>
          </div>

          <div>
            <h3 className="font-mono text-[11px] tracking-[0.16em] uppercase text-crimson mb-2">
              02 · PROBLEM
            </h3>
            <p className="text-ink/85">{project.caseStudy.problem}</p>
          </div>

          <div>
            <h3 className="font-mono text-[11px] tracking-[0.16em] uppercase text-crimson mb-2">
              03 · APPROACH
            </h3>
            <p className="text-ink/85 mb-3">{project.caseStudy.approach}</p>
            <ul className="space-y-1.5 border-l-2 border-ink/25 pl-4 font-mono text-xs text-ink/80">
              {project.caseStudy.architecture.map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 border-t border-ink/15 pt-6">
            <div>
              <h3 className="font-mono text-[11px] tracking-[0.16em] uppercase text-muted mb-2">
                LIMITATIONS
              </h3>
              <p className="text-xs sm:text-sm text-ink/80">{project.caseStudy.limitations}</p>
            </div>
            <div>
              <h3 className="font-mono text-[11px] tracking-[0.16em] uppercase text-muted mb-2">
                NEXT STEPS
              </h3>
              <p className="text-xs sm:text-sm text-ink/80">{project.caseStudy.future}</p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-10 pt-6 border-t border-ink/20 flex flex-wrap gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-ink px-5 py-3 font-mono text-xs tracking-[0.14em] uppercase text-paper hover:bg-crimson transition-colors no-underline"
          >
            REPOSITORY ↗
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-ink px-5 py-3 font-mono text-xs tracking-[0.14em] uppercase text-ink hover:border-crimson hover:text-crimson transition-colors no-underline"
            >
              LIVE DEMO ↗
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
