import { useEffect, useRef } from 'react'
import styles from './Skills.module.css'

const SKILLS = [
  { name: 'React.js',       level: 90, cat: 'Frontend',  icon: '⚛️' },
  { name: 'JavaScript',     level: 88, cat: 'Frontend',  icon: '𝐉𝐒' },
  { name: 'TypeScript',     level: 78, cat: 'Frontend',  icon: '𝐓𝐒' },
  { name: 'Redux Toolkit',  level: 80, cat: 'State',     icon: '🔴' },
  { name: 'HTML5',          level: 95, cat: 'Frontend',  icon: '🌐' },
  { name: 'CSS3',           level: 90, cat: 'Frontend',  icon: '🎨' },
  { name: 'Tailwind CSS',   level: 82, cat: 'Frontend',  icon: '🌊' },
  { name: 'Axios',          level: 85, cat: 'API',       icon: '🔗' },
  { name: 'REST API',       level: 83, cat: 'API',       icon: '📡' },
  { name: 'jQuery',         level: 80, cat: 'Frontend',  icon: '⚡' },
  { name: 'Ajax',           level: 78, cat: 'API',       icon: '🔄' },
  { name: 'Node.js',        level: 60, cat: 'Backend',   icon: '🟢' },
  { name: 'SQL',            level: 65, cat: 'Database',  icon: '🗄️' },
  { name: 'Git',            level: 82, cat: 'DevOps',    icon: '🌿' },
  { name: 'Vite',           level: 75, cat: 'Tooling',   icon: '⚡' },
  { name: 'Framer Motion',  level: 70, cat: 'Frontend',  icon: '🎞️' },
]

const CATS = ['All', 'Frontend', 'State', 'API', 'Backend', 'Database', 'DevOps', 'Tooling']

export default function Skills() {
  const rootRef = useRef<HTMLDivElement>(null)
  const filterRef = useRef<string>('All')
  const cardsRef = useRef<NodeListOf<Element> | null>(null)

  useEffect(() => {
    const els = rootRef.current?.querySelectorAll('[data-fade]')
    if (!els) return
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) (e.target as HTMLElement).classList.add(styles.visible)
      })
    }, { threshold: 0.1 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  // Animate bars on scroll
  useEffect(() => {
    const bars = rootRef.current?.querySelectorAll('[data-bar]')
    if (!bars) return
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const bar = e.target as HTMLElement
          const val = bar.getAttribute('data-bar') || '0'
          bar.style.width = val + '%'
        }
      })
    }, { threshold: 0.3 })
    bars.forEach(b => io.observe(b))
    return () => io.disconnect()
  }, [])

  const handleFilter = (cat: string) => {
    filterRef.current = cat
    const cards = rootRef.current?.querySelectorAll('[data-cat]')
    cards?.forEach(card => {
      const el = card as HTMLElement
      if (cat === 'All' || el.getAttribute('data-cat') === cat) {
        el.style.opacity = '1'
        el.style.transform = 'scale(1)'
        el.style.pointerEvents = 'auto'
      } else {
        el.style.opacity = '0.25'
        el.style.transform = 'scale(0.95)'
        el.style.pointerEvents = 'none'
      }
    })
    // Update active filter button style
    rootRef.current?.querySelectorAll('[data-filter]').forEach(btn => {
      const b = btn as HTMLElement
      b.classList.toggle(styles.filterActive, b.getAttribute('data-filter') === cat)
    })
  }

  return (
    <div className={styles.root} ref={rootRef}>
      <div className={styles.bg} aria-hidden>
        <div className={styles.line} style={{ top: '22%', right: '-5%', width: '50%', transform: 'rotate(10deg)' }} />
        <div className={styles.line} style={{ bottom: '30%', left: '-5%', width: '45%', transform: 'rotate(-8deg)' }} />
        <div className={styles.circle} style={{ top: '-60px', left: '5%', width: '280px', height: '280px' }} />
        <div className={styles.circle} style={{ bottom: '-80px', right: '8%', width: '220px', height: '220px' }} />
      </div>

      <div className={styles.container}>
        <div className={styles.header} data-fade>
          <span className={styles.sectionTag}>// skills</span>
          <h1 className={styles.heading}>What I work with.</h1>
          <p className={styles.subText}>
            2.5 years of shipping real products across startups and enterprise clients.
          </p>
        </div>

        {/* Filter pills */}
        <div className={styles.filters} data-fade>
          {CATS.map(cat => (
            <button
              key={cat}
              className={`${styles.filterBtn} ${cat === 'All' ? styles.filterActive : ''}`}
              data-filter={cat}
              data-hover
              onClick={() => handleFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills grid */}
        <div className={styles.grid}>
          {SKILLS.map((skill, i) => (
            <div
              key={skill.name}
              className={styles.card}
              data-fade
              data-cat={skill.cat}
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <div className={styles.cardTop}>
                <span className={styles.cardIcon}>{skill.icon}</span>
                <div className={styles.cardInfo}>
                  <span className={styles.cardName}>{skill.name}</span>
                  <span className={styles.cardCat}>{skill.cat}</span>
                </div>
                <span className={styles.cardPct}>{skill.level}%</span>
              </div>
              <div className={styles.barTrack}>
                <div
                  className={styles.barFill}
                  data-bar={skill.level}
                  style={{ width: 0 }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Summary chips */}
        <div className={styles.summary} data-fade>
          <div className={styles.summaryCard}>
            <span className={styles.summaryNum}>14+</span>
            <span className={styles.summaryLabel}>Technologies</span>
          </div>
          <div className={styles.summaryCard}>
            <span className={styles.summaryNum}>React</span>
            <span className={styles.summaryLabel}>Primary Stack</span>
          </div>
          <div className={styles.summaryCard}>
            <span className={styles.summaryNum}>2.5yr</span>
            <span className={styles.summaryLabel}>Industry XP</span>
          </div>
          <div className={styles.summaryCard}>
            <span className={styles.summaryNum}>7+</span>
            <span className={styles.summaryLabel}>Projects</span>
          </div>
        </div>
      </div>
    </div>
  )
}
