import { useEffect, useState } from 'react'

// Decides how much 3D a device should get, once, on mount:
//   'none' → no WebGL (or user asked to save data): skip 3D entirely, CSS backgrounds only
//   'low'  → phones / low-memory / few-core devices: lighter scenes, lower resolution
//   'high' → everything else
// `ready` turns true once the browser is idle after first paint, so the 3D
// download and GPU setup never compete with the initial render of the text.
function detectTier() {
  if (typeof window === 'undefined') return 'none'

  const connection = navigator.connection
  if (connection?.saveData) return 'none'

  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
    if (!gl) return 'none'
    gl.getExtension('WEBGL_lose_context')?.loseContext()
  } catch {
    return 'none'
  }

  const memory = navigator.deviceMemory ?? 8
  const cores = navigator.hardwareConcurrency ?? 8
  const coarse = window.matchMedia('(pointer: coarse)').matches
  const small = window.innerWidth < 768
  if (memory <= 4 || cores <= 4 || (coarse && small)) return 'low'
  return 'high'
}

export function useDeviceTier() {
  const [tier] = useState(detectTier)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (tier === 'none') return undefined
    const idle = window.requestIdleCallback ?? ((cb) => setTimeout(cb, 600))
    const cancel = window.cancelIdleCallback ?? clearTimeout
    const id = idle(() => setReady(true), { timeout: 1500 })
    return () => cancel(id)
  }, [tier])

  return { tier, ready }
}
