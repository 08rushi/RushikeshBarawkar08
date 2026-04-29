import { useEffect, useRef, useState } from 'react'
import styles from './SolarHero.module.css'

const ORBITS = [
  { r: 0.13, speed: 0.7, start: 0, size: 40, skill: { name: 'React', color: '#61dafb', bg: '#0d2b36', symbol: 'R' } },
  { r: 0.13, speed: 0.7, start: 180, size: 38, skill: { name: 'TypeScript', color: '#3178c6', bg: '#0d1e36', symbol: 'TS' } },
  { r: 0.19, speed: 0.45, start: 60, size: 36, skill: { name: 'JavaScript', color: '#f7df1e', bg: '#2b2500', symbol: 'JS' } },
  { r: 0.19, speed: 0.45, start: 240, size: 34, skill: { name: 'Redux', color: '#764abc', bg: '#1e0d36', symbol: 'RX' } },
  { r: 0.26, speed: 0.28, start: 30, size: 34, skill: { name: 'Node.js', color: '#68a063', bg: '#0d2010', symbol: 'N' } },
  { r: 0.26, speed: 0.28, start: 150, size: 32, skill: { name: 'Tailwind', color: '#38bdf8', bg: '#061828', symbol: 'TW' } },
  { r: 0.26, speed: 0.28, start: 270, size: 32, skill: { name: 'CSS3', color: '#2965f1', bg: '#050e2e', symbol: 'CSS' } },
  { r: 0.33, speed: 0.18, start: 10, size: 32, skill: { name: 'HTML5', color: '#e34c26', bg: '#2e0c05', symbol: 'HTML' } },
  { r: 0.33, speed: 0.18, start: 130, size: 30, skill: { name: 'Git', color: '#f05032', bg: '#2a0a04', symbol: 'G' } },
  { r: 0.33, speed: 0.18, start: 250, size: 30, skill: { name: 'SQL', color: '#f29111', bg: '#2e1800', symbol: 'DB' } },
  { r: 0.4, speed: 0.12, start: 45, size: 30, skill: { name: 'Axios', color: '#5a29e4', bg: '#120a2e', symbol: 'AX' } },
  { r: 0.4, speed: 0.12, start: 165, size: 28, skill: { name: 'jQuery', color: '#0769ad', bg: '#040f20', symbol: 'JQ' } },
  { r: 0.4, speed: 0.12, start: 285, size: 28, skill: { name: 'REST API', color: '#4ade80', bg: '#061a0e', symbol: 'API' } },
  { r: 0.47, speed: 0.08, start: 80, size: 28, skill: { name: 'Vite', color: '#bd34fe', bg: '#1a052e', symbol: 'V' } },
  { r: 0.47, speed: 0.08, start: 260, size: 28, skill: { name: 'Ajax', color: '#ff6b6b', bg: '#2e0808', symbol: 'AJ' } },
]

function SolarCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const anglesRef = useRef(ORBITS.map((orbit) => (orbit.start * Math.PI) / 180))
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      const ratio = window.devicePixelRatio || 1
      canvas.width = canvas.offsetWidth * ratio
      canvas.height = canvas.offsetHeight * ratio
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.scale(ratio, ratio)
    }

    const draw = () => {
      const width = canvas.offsetWidth
      const height = canvas.offsetHeight
      ctx.clearRect(0, 0, width, height)

      const cx = width * (width < 900 ? 0.7 : 0.72)
      const cy = height * 0.5
      const maxR = Math.min(width, height) * (width < 900 ? 0.64 : 0.74)

      const drawnRadii = new Set<number>()
      ORBITS.forEach((orbit) => {
        const radius = Math.round(orbit.r * maxR)
        if (drawnRadii.has(radius)) return

        drawnRadii.add(radius)
        ctx.beginPath()
        ctx.arc(cx, cy, radius, 0, Math.PI * 2)
        ctx.strokeStyle = 'rgba(108, 99, 255, 0.1)'
        ctx.lineWidth = 1
        ctx.stroke()
      })

      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 58)
      glow.addColorStop(0, 'rgba(139, 92, 246, 0.55)')
      glow.addColorStop(0.5, 'rgba(109, 62, 216, 0.28)')
      glow.addColorStop(1, 'rgba(76, 29, 149, 0)')
      ctx.beginPath()
      ctx.arc(cx, cy, 58, 0, Math.PI * 2)
      ctx.fillStyle = glow
      ctx.fill()

      const core = ctx.createRadialGradient(cx - 8, cy - 8, 0, cx, cy, 36)
      core.addColorStop(0, '#2e1a6e')
      core.addColorStop(1, '#06030f')
      ctx.beginPath()
      ctx.arc(cx, cy, 36, 0, Math.PI * 2)
      ctx.fillStyle = core
      ctx.fill()
      ctx.strokeStyle = 'rgba(167, 139, 250, 0.6)'
      ctx.lineWidth = 1.2
      ctx.stroke()

      drawCpu(ctx, cx, cy, 22)

      ORBITS.forEach((orbit, index) => {
        const angle = anglesRef.current[index]
        const radius = orbit.r * maxR
        const px = cx + Math.cos(angle) * radius
        const py = cy + Math.sin(angle) * radius
        const half = orbit.size / 2

        const planetGlow = ctx.createRadialGradient(px, py, 0, px, py, half * 1.6)
        planetGlow.addColorStop(0, `${orbit.skill.color}33`)
        planetGlow.addColorStop(1, 'transparent')
        ctx.beginPath()
        ctx.arc(px, py, half * 1.6, 0, Math.PI * 2)
        ctx.fillStyle = planetGlow
        ctx.fill()

        ctx.beginPath()
        ctx.arc(px, py, half, 0, Math.PI * 2)
        ctx.fillStyle = orbit.skill.bg
        ctx.fill()
        ctx.strokeStyle = `${orbit.skill.color}88`
        ctx.lineWidth = 1
        ctx.stroke()

        ctx.fillStyle = orbit.skill.color
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.font = `bold ${Math.max(10, half * 0.64)}px "DM Mono", monospace`
        ctx.fillText(orbit.skill.symbol, px, py - 2)

        ctx.font = `${Math.max(8, half * 0.42)}px "DM Mono", monospace`
        ctx.fillStyle = `${orbit.skill.color}cc`
        ctx.fillText(orbit.skill.name, px, py + half * 0.64)

        anglesRef.current[index] += orbit.speed * 0.008
      })

      rafRef.current = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    rafRef.current = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className={styles.canvas} />
}

function drawCpu(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number
) {
  const size = radius * 0.55
  ctx.strokeStyle = 'rgba(167, 139, 250, 0.7)'
  ctx.lineWidth = 1

  ctx.strokeRect(cx - size, cy - size, size * 2, size * 2)
  const inner = size * 0.5
  ctx.strokeRect(cx - inner, cy - inner, inner * 2, inner * 2)

  const pins = [-size * 0.5, 0, size * 0.5]
  pins.forEach((pin) => {
    ctx.beginPath()
    ctx.moveTo(cx - size, cy + pin)
    ctx.lineTo(cx - size - radius * 0.35, cy + pin)
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(cx + size, cy + pin)
    ctx.lineTo(cx + size + radius * 0.35, cy + pin)
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(cx + pin, cy - size)
    ctx.lineTo(cx + pin, cy - size - radius * 0.35)
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(cx + pin, cy + size)
    ctx.lineTo(cx + pin, cy + size + radius * 0.35)
    ctx.stroke()
  })

  ctx.beginPath()
  ctx.arc(cx, cy, radius * 0.12, 0, Math.PI * 2)
  ctx.fillStyle = '#a78bfa'
  ctx.fill()
}

function Stars() {
  const stars = useRef(
    Array.from({ length: 130 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      r: Math.random() * 1.3 + 0.3,
      op: Math.random() * 0.45 + 0.08,
      dur: Math.random() * 4 + 2,
      delay: Math.random() * 6,
    }))
  )

  return (
    <div className={styles.stars} aria-hidden>
      {stars.current.map((star, index) => (
        <div
          key={index}
          className={styles.star}
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.r * 2,
            height: star.r * 2,
            opacity: star.op,
            animationDuration: `${star.dur}s`,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

export function SolarHero() {
  const [ready, setReady] = useState(false)

  const scrollToSection = (section: string) => {
    const target = document.getElementById(section)
    if (!target) return

    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.history.replaceState(null, '', `/#${section}`)
  }

  useEffect(() => {
    const timeoutId = setTimeout(() => setReady(true), 80)
    return () => clearTimeout(timeoutId)
  }, [])

  return (
    <div className={`${styles.root} ${ready ? styles.ready : ''}`}>
      <Stars />
      <div className={styles.gridLines} aria-hidden />
      <SolarCanvas />

      <div className={styles.copy}>
        <span className={styles.tag}>Frontend developer | 2.5 years experience</span>
        <h1 className={styles.name}>
          Rushikesh
          <br />
          Barawkar
        </h1>
        <p className={styles.sub}>
          Frontend developer based in Pune, building responsive React interfaces for
          startup products and enterprise insurance platforms.
        </p>
        <div className={styles.btns}>
          <button
            className={styles.btnPrimary}
            data-hover
            onClick={() => scrollToSection('projects')}
          >
            View work
          </button>
          <button
            className={styles.btnGhost}
            data-hover
            onClick={() => scrollToSection('contact')}
          >
            Get in touch
          </button>
        </div>
      </div>

      <div className={styles.statusBar}>
        <span className={styles.dot} />
        <span className={styles.statusText}>Available for opportunities</span>
        <span className={styles.loc}>Pune, India</span>
      </div>
    </div>
  )
}
