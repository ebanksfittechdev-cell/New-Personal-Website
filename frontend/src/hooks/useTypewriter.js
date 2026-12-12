import { useEffect, useRef } from 'react'

// Types phrases one after another straight into a DOM node, so no React re-renders.
// Returns a ref: attach it to the element that should show the text.
export function useTypewriter(phrases, { enabled = true, typeMs = 42, deleteMs = 22, holdMs = 2200 } = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined
    if (!enabled || phrases.length === 0) {
      node.textContent = phrases[0] ?? ''
      return undefined
    }

    let phrase = 0
    let chars = 0
    let deleting = false
    let timer

    const tick = () => {
      const text = phrases[phrase]
      if (!deleting) {
        chars += 1
        node.textContent = text.slice(0, chars)
        if (chars === text.length) {
          deleting = true
          timer = setTimeout(tick, holdMs)
          return
        }
        timer = setTimeout(tick, typeMs + Math.random() * 40)
      } else {
        chars -= 1
        node.textContent = text.slice(0, chars)
        if (chars === 0) {
          deleting = false
          phrase = (phrase + 1) % phrases.length
          timer = setTimeout(tick, 380)
          return
        }
        timer = setTimeout(tick, deleteMs)
      }
    }

    timer = setTimeout(tick, 900)
    return () => clearTimeout(timer)
  }, [phrases, enabled, typeMs, deleteMs, holdMs])

  return ref
}
