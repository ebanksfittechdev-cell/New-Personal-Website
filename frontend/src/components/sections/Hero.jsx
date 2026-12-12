import { motion } from 'motion/react'
import { ease, fadeUp, stagger, word } from '../../motion/variants.js'
import Container from '../layout/Container.jsx'
import Icon from '../ui/Icon.jsx'
import PromptBar from '../ui/PromptBar.jsx'
import styles from './Hero.module.css'

// `visual` is a slot for the 3D scene, passed in by App.
export default function Hero({
  name,
  role,
  headline,
  tagline,
  availability,
  location,
  promptPrefix,
  typedRef,
  suggestions,
  modKey,
  visual,
  onOpenPalette,
  onNavigate,
}) {
  const words = headline.split(' ')
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.grid} />
        <div className={styles.aurora} />
        <div className={styles.cursorGlow} />
      </div>
      <div className={styles.visual} aria-hidden="true">
        {visual}
      </div>

      <Container className={styles.content}>
        <motion.div className={styles.stack} initial="hidden" animate="show" variants={stagger(0.12, 0.35)}>
          <motion.p className={styles.status} variants={fadeUp}>
            <span className={styles.pulse} aria-hidden="true" />
            {availability}
            <span className={styles.sep} aria-hidden="true" />
            <Icon name="mapPin" size={13} />
            {location}
          </motion.p>

          <motion.p className={styles.name} variants={fadeUp}>
            {name} — {role}
          </motion.p>

          <motion.h1 className={styles.headline} variants={stagger(0.07)}>
            {words.map((w, i) => (
              <span key={`${w}-${i}`} className={styles.wordWrap}>
                <motion.span className={styles.word} variants={word}>
                  {w}
                </motion.span>
                {i < words.length - 1 && ' '}
              </span>
            ))}
          </motion.h1>

          <motion.p className={styles.tagline} variants={fadeUp}>
            {tagline}
          </motion.p>

          <motion.div className={styles.prompt} variants={fadeUp}>
            <PromptBar prefix={promptPrefix} typedRef={typedRef} onActivate={onOpenPalette} modKey={modKey} />
          </motion.div>

          <motion.ul className={styles.chips} variants={stagger(0.06)}>
            {suggestions.map((s) => (
              <motion.li key={s.target} variants={fadeUp}>
                <button type="button" className={styles.chip} onClick={() => onNavigate(s.target)}>
                  <Icon name={s.icon} size={15} />
                  {s.label}
                </button>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </Container>

      <motion.button
        type="button"
        className={styles.scrollHint}
        onClick={() => onNavigate(suggestions[0]?.target)}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1, ease }}
        aria-label="Scroll to content"
      >
        <span className={styles.mouse}>
          <span className={styles.wheel} />
        </span>
      </motion.button>
    </section>
  )
}
