import { useLocation, useNavigate } from 'react-router-dom'
import styles from './Nav.module.css'

const LINKS = [
  { label: 'about', path: '/about' },
  { label: 'projects', path: '/projects' },
  { label: 'skills', path: '/skills' },
  { label: 'contact', path: '/contact' },
]

export default function Nav({
  transparent = false,
  activeSection = '',
}: {
  transparent?: boolean
  activeSection?: string
}) {
  const navigate = useNavigate()
  const location = useLocation()
  const isHome = location.pathname === '/'

  const scrollToSection = (section: string) => {
    const target = document.getElementById(section)
    if (!target) return

    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.history.replaceState(null, '', `/#${section}`)
  }

  return (
    <nav className={`${styles.nav} ${transparent ? styles.transparent : ''}`}>
      <button
        className={styles.logo}
        data-hover
        onClick={() => {
          if (isHome) {
            window.scrollTo({ top: 0, behavior: 'smooth' })
            window.history.replaceState(null, '', '/')
            return
          }
          navigate('/')
        }}
      >
        R.
      </button>

      <ul className={styles.links}>
        {LINKS.map((link) => {
          const isActive =
            (isHome && activeSection === link.label) ||
            (!isHome && location.pathname === link.path)

          return (
            <li key={link.path}>
              <button
                className={`${styles.link} ${isActive ? styles.active : ''}`}
                data-hover
                onClick={() => {
                  if (isHome) {
                    scrollToSection(link.label)
                    return
                  }
                  navigate(link.path)
                }}
              >
                {link.label}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
