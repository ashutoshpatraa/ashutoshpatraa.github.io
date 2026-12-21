import { useEffect, useState } from 'react'
import { FEATURED_PROJECTS, type FeaturedProject } from './data/portfolioData'
import { PaperTexture } from './components/EditorialPrimitives'
import ArchiveNavigation from './components/ArchiveNavigation'
import EditorialHero from './components/EditorialHero'
import ProjectSpread from './components/ProjectSpread'
import ProjectCaseStudy from './components/ProjectCaseStudy'
import AboutFeature from './components/AboutFeature'
import TechnicalIndex from './components/TechnicalIndex'
import DeveloperArchive from './components/DeveloperArchive'
import ContactSpread from './components/ContactSpread'
import FooterColophon from './components/FooterColophon'

export default function App() {
  const [activeProject, setActiveProject] = useState<FeaturedProject | null>(null)

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash
      if (hash.startsWith('#project/')) {
        const id = hash.replace('#project/', '')
        const match = FEATURED_PROJECTS.find((p) => p.id === id) || null
        setActiveProject(match)
      } else {
        setActiveProject(null)
      }
    }
    syncFromHash()
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [])

  const openCaseStudy = (project: FeaturedProject) => {
    setActiveProject(project)
    window.history.replaceState(null, '', `#project/${project.id}`)
  }

  const closeCaseStudy = () => {
    setActiveProject(null)
    window.history.replaceState(null, '', '#work')
  }

  return (
    <>
      <PaperTexture />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <ArchiveNavigation />

      <main id="main-content">
        <EditorialHero />
        <ProjectSpread onSelectCaseStudy={openCaseStudy} />
        <AboutFeature />
        <TechnicalIndex />
        <DeveloperArchive />
        <ContactSpread />
      </main>

      <FooterColophon />

      <ProjectCaseStudy project={activeProject} onClose={closeCaseStudy} />
    </>
  )
}
