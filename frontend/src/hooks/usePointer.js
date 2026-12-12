import { useEffect, useRef } from 'react'

// Tracks the pointer without causing React re-renders:
// - returns a ref with normalized coordinates (-1..1) for the 3D scenes
// - writes --gx/--gy (page glow) on <html>
// - writes --mx/--my (px) and --px/--py (-0.5..0.5) on every [data-glow] element
//   so cards can draw spotlight borders and tilt with pure CSS
export function usePointer({ enabled = true } = {}) {
  const pointer = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (!enabled) return undefined
    let frame = 0
    let last = null
    const root = document.documentElement

    const update = () => {
      frame = 0
      if (!last) return
      const { clientX, clientY } = last
      pointer.current.x = (clientX / window.innerWidth) * 2 - 1
      pointer.current.y = -((clientY / window.innerHeight) * 2 - 1)
      root.style.setProperty('--gx', `${clientX}px`)
      root.style.setProperty('--gy', `${clientY}px`)

      document.querySelectorAll('[data-glow]').forEach((el) => {
        const r = el.getBoundingClientRect()
        // skip cards far from the pointer
        if (clientY < r.top - 200 || clientY > r.bottom + 200) return
        const x = clientX - r.left
        const y = clientY - r.top
        el.style.setProperty('--mx', `${x}px`)
        el.style.setProperty('--my', `${y}px`)
        el.style.setProperty('--px', (x / r.width - 0.5).toFixed(3))
        el.style.setProperty('--py', (y / r.height - 0.5).toFixed(3))
      })
    }

    const onMove = (e) => {
      last = e
      if (!frame) frame = requestAnimationFrame(update)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [enabled])

  return pointer
}
