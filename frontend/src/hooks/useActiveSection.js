import { useEffect, useState } from 'react'

// Tracks which section is under the middle of the viewport (activeId),
// which sections are on screen now (visible) and which have ever been seen (seen).
export function useActiveSection(ids) {
  const [activeId, setActiveId] = useState(ids[0])
  const [visible, setVisible] = useState(() => new Set([ids[0]]))
  const [seen, setSeen] = useState(() => new Set([ids[0]]))
  const key = ids.join(',')

  useEffect(() => {
    const elements = key
      .split(',')
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    const visibleObserver = new IntersectionObserver((entries) => {
      setVisible((prev) => {
        const next = new Set(prev)
        entries.forEach((e) => (e.isIntersecting ? next.add(e.target.id) : next.delete(e.target.id)))
        return next
      })
      const entered = entries.filter((e) => e.isIntersecting).map((e) => e.target.id)
      if (entered.length) {
        setSeen((prev) => (entered.every((id) => prev.has(id)) ? prev : new Set([...prev, ...entered])))
      }
    })

    elements.forEach((el) => {
      activeObserver.observe(el)
      visibleObserver.observe(el)
    })
    return () => {
      activeObserver.disconnect()
      visibleObserver.disconnect()
    }
  }, [key])

  return { activeId, visible, seen }
}
