import { useEffect, useState } from 'react'

const NAV_ITEMS = [
  { href: '#hero', id: 'hero', label: 'HOME' },
  { href: '#work', id: 'work', label: 'PROJECTS' },
  { href: '#about', id: 'about', label: 'ABOUT' },
  { href: '#contact', id: 'contact', label: 'CONTACT' },
]

export default function ArchiveNavigation() {
  const [activeId, setActiveId] = useState('hero')
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')
    if (!sections.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      { rootMargin: '-35% 0px -55% 0px' }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header
      role="banner"
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-paper/95 backdrop-blur-sm border-b border-ink/15'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4 md:px-12">
        {/* Distinctive crimson ASHUTOSH wordmark */}
        <a
          href="#hero"
          className="font-techno text-base sm:text-lg tracking-[0.06em] text-crimson hover:text-ink transition-colors no-underline shrink-0"
          aria-label="Ashutosh Patra — Home"
        >
          ASHUTOSH
        </a>

        {/* Desktop Minimal Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`editorial-link font-mono text-xs font-medium tracking-[0.12em] uppercase transition-colors ${
                  isActive ? 'text-crimson' : 'text-ink/85 hover:text-ink'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-contents-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden font-mono text-xs tracking-[0.16em] uppercase text-ink border border-ink/40 px-3 py-1.5 hover:border-crimson hover:text-crimson transition-colors"
        >
          {menuOpen ? 'CLOSE' : 'MENU'}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-contents-drawer"
        aria-hidden={!menuOpen}
        className={`md:hidden fixed inset-0 top-[56px] z-30 bg-deep text-paper transition-all duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex h-full flex-col justify-between p-6 sm:p-10">
          <nav aria-label="Mobile navigation" className="divide-y divide-paper/15 border-y border-paper/15 mt-4">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-baseline justify-between py-5 no-underline group"
                >
                  <span
                    className={`font-techno text-2xl tracking-wide transition-colors ${
                      isActive ? 'text-crimson' : 'text-paper group-hover:text-crimson'
                    }`}
                  >
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-paper/50 group-hover:text-paper">↗</span>
                </a>
              )
            })}
          </nav>

          <div className="border-t border-paper/15 pt-5 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-[0.15em] text-paper/60 uppercase">
            <span>ASHUTOSH PATRA</span>
            <a
              href="mailto:ashutoshpatra616@gmail.com"
              className="text-paper hover:text-crimson no-underline"
            >
              ashutoshpatra616@gmail.com
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
