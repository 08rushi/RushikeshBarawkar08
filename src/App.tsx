import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Nav from './components/Nav'
import { SolarHero } from './components/SolarHero'
import { useCursor } from './hooks/useCursor'
import About from './pages/About'
import Contact from './pages/Contact'
import Projects from './pages/Projects'
import Skills from './pages/Skills'

const SECTION_IDS = ['about', 'projects', 'skills', 'contact'] as const
type SectionId = (typeof SECTION_IDS)[number]

function PageWrapper({ children }: { children: React.ReactNode }) {
  return <div style={{ width: '100%', minHeight: '100vh' }}>{children}</div>
}

function HomePage({
  onSectionChange,
}: {
  onSectionChange: (section: SectionId | '') => void
}) {
  useEffect(() => {
    const sections = SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section))

    const handleHashScroll = () => {
      const hash = window.location.hash.replace('#', '')
      if (!hash) {
        onSectionChange('')
        return
      }

      const target = document.getElementById(hash)
      if (!target) return

      requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    }

    handleHashScroll()

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visibleEntry?.target.id) {
          onSectionChange(visibleEntry.target.id as SectionId)
        }
      },
      {
        threshold: [0.2, 0.45, 0.7],
        rootMargin: '-18% 0px -45% 0px',
      }
    )

    sections.forEach((section) => observer.observe(section))
    window.addEventListener('hashchange', handleHashScroll)

    return () => {
      observer.disconnect()
      window.removeEventListener('hashchange', handleHashScroll)
    }
  }, [onSectionChange])

  return (
    <main>
      <SolarHero />
      <section id="about" className="section-anchor">
        <About />
      </section>
      <section id="projects" className="section-anchor">
        <Projects />
      </section>
      <section id="skills" className="section-anchor">
        <Skills />
      </section>
      <section id="contact" className="section-anchor">
        <Contact />
      </section>
    </main>
  )
}

function AppInner() {
  const location = useLocation()
  const isHome = location.pathname === '/'
  const [activeSection, setActiveSection] = useState<SectionId | ''>('')

  useCursor()

  useEffect(() => {
    if (!isHome) {
      setActiveSection('')
    }
  }, [isHome])

  return (
    <>
      <div id="cursor" />
      <div id="cursor-ring" />

      <Nav transparent={isHome} activeSection={activeSection} />

      <Routes>
        <Route path="/" element={<HomePage onSectionChange={setActiveSection} />} />
        <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
        <Route path="/projects" element={<PageWrapper><Projects /></PageWrapper>} />
        <Route path="/skills" element={<PageWrapper><Skills /></PageWrapper>} />
        <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
      </Routes>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppInner />
    </BrowserRouter>
  )
}
