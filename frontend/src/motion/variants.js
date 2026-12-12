// Shared animation presets. Components spread these onto motion elements.
export const ease = [0.22, 1, 0.36, 1]

export const spring = { type: 'spring', stiffness: 380, damping: 32, mass: 0.7 }
export const softSpring = { type: 'spring', stiffness: 140, damping: 22, mass: 0.9 }

export const fadeUp = {
  hidden: { opacity: 0, y: 28, filter: 'blur(10px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease } },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.8, ease } },
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.94, filter: 'blur(8px)' },
  show: { opacity: 1, scale: 1, filter: 'blur(0px)', transition: { duration: 0.9, ease } },
}

export const word = {
  hidden: { opacity: 0, y: '0.4em', filter: 'blur(12px)' },
  show: { opacity: 1, y: '0em', filter: 'blur(0px)', transition: { duration: 1, ease } },
}

export const stagger = (staggerChildren = 0.08, delayChildren = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
})

// Spread on a motion element to reveal it once when it scrolls into view
export const reveal = {
  initial: 'hidden',
  whileInView: 'show',
  viewport: { once: true, margin: '0px 0px -12% 0px' },
}
