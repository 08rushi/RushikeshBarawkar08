import { useEffect, useRef } from 'react'
import styles from './About.module.css'

export default function About() {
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
      { threshold: 0.15 }
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <div className={styles.root} ref={rootRef}>
      <div className={styles.bg} aria-hidden>
        <div
          className={styles.line}
          style={{ top: '18%', left: '-5%', width: '45%', transform: 'rotate(-12deg)' }}
        />
        <div
          className={styles.line}
          style={{ top: '55%', right: '-5%', width: '40%', transform: 'rotate(8deg)' }}
        />
        <div
          className={styles.line}
          style={{ bottom: '12%', left: '10%', width: '30%', transform: 'rotate(-5deg)' }}
        />
        <div
          className={styles.circle}
          style={{ top: '-80px', right: '8%', width: '320px', height: '320px' }}
        />
        <div
          className={styles.circle}
          style={{ bottom: '-60px', left: '-60px', width: '240px', height: '240px' }}
        />
      </div>

      <div className={styles.container}>
        <div className={styles.header} data-fade>
          <span className={styles.sectionTag}>// about me</span>
          <h1 className={styles.heading}>
            The person
            <br />
            behind the code.
          </h1>
        </div>

        <div className={styles.intro} data-fade>
          <div className={styles.introLeft}>
            <div className={styles.avatarBox}>
              <div className={styles.avatarInitials}>RB</div>
              <div className={styles.avatarGlow} />
            </div>

            <div className={styles.quickStats}>
              <div className={styles.stat}>
                <span className={styles.statNum}>2.5+</span>
                <span className={styles.statLabel}>Years Experience</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNum}>7+</span>
                <span className={styles.statLabel}>Projects Delivered</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNum}>2</span>
                <span className={styles.statLabel}>Organizations</span>
              </div>
            </div>
          </div>

          <div className={styles.introRight}>
            <p className={styles.bio}>
              Hi, I&apos;m <strong>Rushikesh Barawkar</strong>, a Frontend Developer based in
              Pune with a Bachelor&apos;s degree in Computer Science from HV Desai College.
            </p>
            <p className={styles.bio}>
              I bring 2.5 years of experience building responsive, user-focused interfaces
              with React.js, JavaScript, and TypeScript. My work spans startup products,
              internal dashboards, and enterprise insurance platforms used by major banking
              and insurance clients.
            </p>
            <p className={styles.bio}>
              I enjoy translating business requirements into clean UI, reliable async
              workflows, and polished user experiences. My strengths are thoughtful UI
              execution, API integration, and adapting quickly across modern React stacks
              as well as legacy JavaScript environments.
            </p>

            <div className={styles.badges}>
              <span className={styles.badge}>React.js</span>
              <span className={styles.badge}>TypeScript</span>
              <span className={styles.badge}>Redux Toolkit</span>
              <span className={styles.badge}>REST APIs</span>
              <span className={styles.badge}>Tailwind CSS</span>
            </div>
          </div>
        </div>

        <div className={styles.timelineSection} data-fade>
          <span className={styles.sectionTag}>// experience</span>
          <h2 className={styles.subHeading}>Work History</h2>

          <div className={styles.timeline}>
            <div className={styles.timelineItem}>
              <div className={styles.timelineDot} />
              <div className={styles.timelineContent}>
                <div className={styles.timelineTop}>
                  <span className={styles.timelineRole}>Frontend Software Developer</span>
                  <span className={styles.timelineBadge}>Current</span>
                </div>
                <span className={styles.timelineCompany}>Nvest Solutions</span>
                <span className={styles.timelinePeriod}>
                  1.2 years | Frontend Software Developer | Insurance domain
                </span>
                <p className={styles.timelineDesc}>
                  Working on production insurance platforms and UI configuration flows for
                  clients such as Tata AIA, Bharti AXA, AU Bank, and Reliance. My work
                  includes frontend development, async data validation, business logic
                  mapping, and integrating dynamic data across React.js, plain JavaScript,
                  jQuery, and Ajax-based applications.
                </p>
                <div className={styles.timelineTags}>
                  <span>React.js</span>
                  <span>JavaScript</span>
                  <span>jQuery</span>
                  <span>Ajax</span>
                  <span>TypeScript</span>
                </div>
              </div>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineDot} />
              <div className={styles.timelineContent}>
                <div className={styles.timelineTop}>
                  <span className={styles.timelineRole}>React.js Developer</span>
                </div>
                <span className={styles.timelineCompany}>VB AI Solutions</span>
                <span className={styles.timelinePeriod}>
                  1.6 years | React.js Developer | Startup environment
                </span>
                <p className={styles.timelineDesc}>
                  Built responsive UI for two major products: Asset-Casset, a property
                  listing platform inspired by 99acres, and Machine ERP, an industry
                  portal for mechanical businesses. I focused on frontend architecture,
                  responsive design, dashboard flows, and mapping API data into clear,
                  user-friendly screens.
                </p>
                <div className={styles.timelineTags}>
                  <span>React.js</span>
                  <span>REST API</span>
                  <span>Responsive UI</span>
                  <span>Dashboard Architecture</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.educationSection} data-fade>
          <span className={styles.sectionTag}>// education</span>
          <div className={styles.eduCard}>
            <div className={styles.eduIcon}>CS</div>
            <div>
              <div className={styles.eduDegree}>Bachelor of Computer Science</div>
              <div className={styles.eduCollege}>HV Desai College, Pune</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
