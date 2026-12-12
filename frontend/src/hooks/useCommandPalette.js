import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

const isMac = () => typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)

// ⌘K / Ctrl+K command palette: open state, search query, keyboard selection.
// `onRun(command)` is called when a command is chosen.
export function useCommandPalette(commands, onRun) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const modKey = useMemo(() => (isMac() ? '⌘' : 'Ctrl'), [])

  const onRunRef = useRef(onRun)
  useEffect(() => {
    onRunRef.current = onRun
  }, [onRun])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter((c) => `${c.label} ${c.group}`.toLowerCase().includes(q))
  }, [commands, query])

  const groups = useMemo(() => {
    const map = new Map()
    results.forEach((item, index) => {
      if (!map.has(item.group)) map.set(item.group, [])
      map.get(item.group).push({ ...item, index })
    })
    return [...map].map(([label, items]) => ({ label, items }))
  }, [results])

  const openPalette = useCallback(() => {
    setQuery('')
    setActiveIndex(0)
    setOpen(true)
  }, [])

  const closePalette = useCallback(() => setOpen(false), [])

  const updateQuery = useCallback((value) => {
    setQuery(value)
    setActiveIndex(0)
  }, [])

  const run = useCallback(
    (index) => {
      const command = results[index]
      if (!command) return
      setOpen(false)
      onRunRef.current?.(command)
    },
    [results],
  )

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (open) setOpen(false)
        else openPalette()
        return
      }
      if (!open) return
      if (e.key === 'Escape') {
        e.preventDefault()
        setOpen(false)
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIndex((i) => (results.length ? (i + 1) % results.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0))
      } else if (e.key === 'Enter') {
        e.preventDefault()
        run(activeIndex)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, results, activeIndex, run, openPalette])

  return {
    open,
    openPalette,
    closePalette,
    query,
    setQuery: updateQuery,
    groups,
    activeIndex,
    setActiveIndex,
    run,
    modKey,
    empty: results.length === 0,
  }
}
