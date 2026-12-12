import { useCallback, useEffect, useRef } from 'react'
import Lenis from 'lenis'

const NAV_OFFSET = -72

// Lenis smooth scrolling. Returns { scrollTo(id), lenisRef }.
export function useSmoothScroll({ enabled = true } = {}) {
  const lenisRef = useRef(null)

  useEffect(() => {
    if (!enabled) return undefined
    const lenis = new Lenis({ autoRaf: true, lerp: 0.09 })
    lenisRef.current = lenis
    return () => {
      lenis.destroy()
      lenisRef.current = null
    }
  }, [enabled])

  const scrollTo = useCallback((id) => {
    const el = id === 'top' ? document.body : document.getElementById(id)
    if (!el) return
    const lenis = lenisRef.current
    if (lenis) {
      lenis.scrollTo(id === 'top' ? 0 : el, { offset: NAV_OFFSET, duration: 1.4 })
    } else {
      const y = id === 'top' ? 0 : el.getBoundingClientRect().top + window.scrollY + NAV_OFFSET
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }, [])

  return { scrollTo, lenisRef }
}

// Pauses page scrolling while `locked` is true (e.g. a modal is open).
export function useScrollLock(lenisRef, locked) {
  useEffect(() => {
    if (!locked) return undefined
    const lenis = lenisRef.current
    lenis?.stop()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      lenis?.start()
      document.documentElement.style.overflow = ''
    }
  }, [lenisRef, locked])
}
