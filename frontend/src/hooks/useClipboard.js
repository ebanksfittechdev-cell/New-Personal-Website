import { useCallback, useEffect, useRef, useState } from 'react'

// Copy text to the clipboard. `copied` holds the label of what was just copied
// (e.g. 'Email') for a moment afterwards, then goes back to null.
export function useClipboard(resetMs = 2200) {
  const [copied, setCopied] = useState(null)
  const timer = useRef(0)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = useCallback(
    async (text, label = 'Text') => {
      try {
        await navigator.clipboard.writeText(text)
      } catch {
        const area = document.createElement('textarea')
        area.value = text
        document.body.appendChild(area)
        area.select()
        document.execCommand('copy')
        area.remove()
      }
      setCopied(label)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(null), resetMs)
    },
    [resetMs],
  )

  return { copied, copy }
}
