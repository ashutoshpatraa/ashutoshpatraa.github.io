import { useEffect, useState } from 'react'
import { STATIC_ARCHIVE_REPOS, type ArchiveRepo } from '../data/portfolioData'

interface ApiRepo {
  id: number
  name: string
  description: string | null
  language: string | null
  html_url: string
  fork: boolean
  homepage: string | null
}

export default function DeveloperArchive() {
  const [repos, setRepos] = useState<ArchiveRepo[]>(STATIC_ARCHIVE_REPOS)
  const [syncState, setSyncState] = useState<'STATIC' | 'LIVE' | 'FALLBACK'>('STATIC')

  useEffect(() => {
    const controller = new AbortController()
    fetch('https://api.github.com/users/ashutoshpatraa/repos?sort=updated&per_page=10', {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json() as Promise<ApiRepo[]>
      })
      .then((data) => {
        if (!Array.isArray(data) || data.length === 0) return
        const mapped: ArchiveRepo[] = data
          .filter((r) => !r.fork)
          .slice(0, 10)
          .map((r) => ({
            name: r.name,
            language: r.language || 'Markdown',
            description: r.description || 'Public repository by ashutoshpatraa.',
            url: r.html_url,
            status: r.homepage ? 'LIVE' : 'PUBLIC',
          }))
        if (mapped.length > 0) {
          setRepos(mapped)
          setSyncState('LIVE')
        }
      })
      .catch(() => {
        setSyncState('FALLBACK')
      })

    return () => controller.abort()
  }, [])

  return (
    <section id="archive" aria-labelledby="archive-heading" className="bg-paper text-ink border-b border-ink">
      <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-12 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-ink pb-10 mb-10">
          <div>
            <span className="font-kanji text-base sm:text-lg tracking-[0.2em] text-ink/75 block mb-4">
              公開記録
            </span>
            <p className="font-brush text-3xl sm:text-4xl -rotate-1 text-ink leading-none mb-3">
              GitHub
            </p>
            <h2
              id="archive-heading"
              className="font-techno uppercase leading-[0.9] tracking-[0.02em] text-[clamp(2rem,5.5vw,4.8rem)] text-ink"
            >
              REPOSITORIES<span className="text-crimson">.</span>
            </h2>
          </div>

          <div className="flex items-center gap-4 font-mono text-xs tracking-[0.12em] uppercase">
            <span className="text-muted">
              {syncState === 'LIVE' ? 'LIVE GITHUB' : 'SNAPSHOT'}
            </span>
            <a
              href="https://github.com/ashutoshpatraa?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-ink px-4 py-2 text-paper hover:bg-crimson transition-colors no-underline"
            >
              ALL REPOS ↗
            </a>
          </div>
        </div>

        {/* Table Header */}
        <div className="hidden md:grid grid-cols-[56px_240px_130px_1fr_90px_80px] gap-4 border-b border-ink py-3 font-mono text-[10px] tracking-[0.16em] uppercase text-muted">
          <span>NO.</span>
          <span>REPOSITORY</span>
          <span>LANGUAGE</span>
          <span>SUMMARY</span>
          <span>STATUS</span>
          <span className="text-right">LINK</span>
        </div>

        {/* Repository Rows */}
        <div className="divide-y divide-ink/15 border-b border-ink">
          {repos.map((repo, idx) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid grid-cols-1 md:grid-cols-[56px_240px_130px_1fr_90px_80px] gap-2 md:gap-4 items-baseline py-4 no-underline text-ink transition-colors hover:bg-paper-alt px-2 -mx-2"
            >
              <span className="font-mono text-xs text-crimson">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="font-sans text-base font-bold tracking-tight group-hover:text-crimson transition-colors truncate">
                {repo.name}
              </span>
              <span className="font-mono text-xs uppercase text-muted">{repo.language}</span>
              <span className="font-sans text-xs sm:text-sm text-ink/80 truncate">
                {repo.description}
              </span>
              <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-ink/70">
                {repo.status}
              </span>
              <span className="font-mono text-xs md:text-right text-ink group-hover:text-crimson">
                OPEN ↗
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
