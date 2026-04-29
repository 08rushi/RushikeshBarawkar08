import { useEffect, useRef } from 'react'
import styles from './Projects.module.css'

const PROJECTS = [
  {
    id: 1,
    title: 'SmartLegal AI',
    tag: 'Personal Project',
    tagColor: '#6c63ff',
    year: '2024',
    headline: 'AI-powered legal document analyzer with multilingual guidance.',
    desc: 'A legal-tech product that simplifies complex documents for everyday users. It analyzes uploaded agreements, highlights risky clauses, generates plain-language summaries, and supports grounded Q&A in multiple Indian languages.',
    stack: ['React 18', 'TypeScript', 'Redux Toolkit', 'Tailwind CSS', 'FastAPI', 'Python', 'Groq API', 'SQLite', 'JWT'],
    highlights: [
      '4 Redux Toolkit slices with async thunks and cross-component state',
      'Document-aware Q&A with grounded LLM responses',
      'Structured JSON output for risk scores, rewrites, and translations',
      'Custom i18n support for English, Hindi, Marathi, and Hinglish',
    ],
    accent: '#6c63ff',
    emoji: 'AI',
  },
  {
    id: 2,
    title: 'Machine ERP',
    tag: 'Professional Project',
    tagColor: '#ff6b6b',
    year: '2022-2023',
    headline: 'ERP-style product experience for the mechanical industry.',
    desc: 'Built at VB AI Solutions for companies that needed to list services, manage spare parts availability, and handle enquiries through a structured dashboard experience.',
    stack: ['React.js', 'Dashboard Architecture', 'Login System', 'REST API', 'CSS3'],
    highlights: [
      'Role-based login dashboard architecture',
      'Service catalogue and spare parts availability system',
      'Enquiry form workflows for B2B leads',
    ],
    accent: '#ff6b6b',
    emoji: 'ERP',
  },
  {
    id: 3,
    title: 'Insurance Portals',
    tag: 'Nvest Solutions',
    tagColor: '#4ade80',
    year: '2023-Present',
    headline: 'Frontend delivery across insurer and banking client platforms.',
    desc: 'Production work for Nvest Solutions across insurance and bancassurance products, including UI configuration flows, async validation, mapped data binding, and reusable frontend patterns for client implementations.',
    stack: ['React.js', 'TypeScript', 'JavaScript', 'jQuery', 'Ajax', 'REST API', 'Async Validation'],
    highlights: [
      'Async data binding and validation for insurance forms',
      'Cross-stack delivery across React, jQuery, and Ajax applications',
      'Reusable UI patterns for multiple client implementations',
    ],
    accent: '#4ade80',
    emoji: 'INS',
  },
]

export default function Projects() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const elements = rootRef.current?.querySelectorAll('[data-fade]')
    if (!elements) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            ;(entry.target as HTMLElement).classList.add(styles.visible)
          }
        })
      },
      { threshold: 0.1 }
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <div className={styles.root} ref={rootRef}>
      <div className={styles.bg} aria-hidden>
        <div
          className={styles.line}
          style={{ top: '15%', left: '-5%', width: '40%', transform: 'rotate(-10deg)' }}
        />
        <div
          className={styles.line}
          style={{ top: '60%', right: '-5%', width: '45%', transform: 'rotate(7deg)' }}
        />
        <div
          className={styles.circle}
          style={{ top: '-60px', right: '5%', width: '300px', height: '300px' }}
        />
        <div
          className={styles.circle}
          style={{ bottom: '-60px', left: '3%', width: '200px', height: '200px' }}
        />
      </div>

      <div className={styles.container}>
        <div className={styles.header} data-fade>
          <span className={styles.sectionTag}>// projects</span>
          <h1 className={styles.heading}>Selected work.</h1>
          <p className={styles.subText}>
            Personal product work and professional builds across startup and enterprise teams.
          </p>
        </div>

        <div className={styles.projectList}>
          {PROJECTS.map((project, index) => (
            <div
              key={project.id}
              className={styles.card}
              data-fade
              style={{
                transitionDelay: `${index * 80}ms`,
                borderColor: `${project.accent}22`,
              }}
            >
              <div className={styles.cardHeader}>
                <span className={styles.cardEmoji}>{project.emoji}</span>
                <div className={styles.cardMeta}>
                  <span
                    className={styles.cardTag}
                    style={{
                      color: project.tagColor,
                      borderColor: `${project.tagColor}40`,
                      background: `${project.tagColor}0d`,
                    }}
                  >
                    {project.tag}
                  </span>
                  <span className={styles.cardYear}>{project.year}</span>
                </div>
              </div>

              <h2 className={styles.cardTitle} style={{ color: project.accent }}>
                {project.title}
              </h2>
              <p className={styles.cardHeadline}>{project.headline}</p>
              <p className={styles.cardDesc}>{project.desc}</p>

              <ul className={styles.highlights}>
                {project.highlights.map((highlight) => (
                  <li key={highlight} className={styles.highlightItem}>
                    <span className={styles.bullet} style={{ background: project.accent }} />
                    {highlight}
                  </li>
                ))}
              </ul>

              <div className={styles.stackRow}>
                {project.stack.map((item) => (
                  <span key={item} className={styles.stackChip}>
                    {item}
                  </span>
                ))}
              </div>

              <div
                className={styles.cardGlow}
                style={{
                  background: `radial-gradient(ellipse at 0% 0%, ${project.accent}14, transparent 60%)`,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
