import { useEffect } from 'react'

export function useCursor() {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return

    const cursor = document.getElementById('cursor')
    const ring = document.getElementById('cursor-ring')
    if (!cursor || !ring) return

    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    let ringX = mouseX
    let ringY = mouseY
    let animId: number

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }
    document.addEventListener('mousemove', onMove, { passive: true })

    const onEnter = () => {
      cursor.classList.add('hovering')
      ring.classList.add('hovering')
    }
    const onLeave = () => {
      cursor.classList.remove('hovering')
      ring.classList.remove('hovering')
    }

    // Attach to all interactive elements
    const attach = () => {
      document.querySelectorAll('a, button, [data-hover]').forEach(el => {
        el.addEventListener('mouseenter', onEnter)
        el.addEventListener('mouseleave', onLeave)
      })
    }
    attach()
    // Re-attach after any DOM changes (e.g. React re-renders)
    const observer = new MutationObserver(attach)
    observer.observe(document.body, { childList: true, subtree: true })

    const tick = () => {
      // Dot: snaps to exact mouse position
      cursor.style.transform = `translate3d(${mouseX - 6}px, ${mouseY - 6}px, 0)`

      // Ring: smooth lerp follow
      ringX += (mouseX - ringX) * 0.10
      ringY += (mouseY - ringY) * 0.10
      ring.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0)`

      animId = requestAnimationFrame(tick)
    }
    animId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(animId)
      document.removeEventListener('mousemove', onMove)
      observer.disconnect()
    }
  }, [])
}
