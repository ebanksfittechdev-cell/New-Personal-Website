import { motion } from 'motion/react'
import { fadeUp, reveal, stagger } from '../../motion/variants.js'
import styles from './SectionHeading.module.css'

export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  return (
    <motion.header className={styles.heading} data-align={align} variants={stagger(0.1)} {...reveal}>
      {eyebrow && (
        <motion.p className={styles.eyebrow} variants={fadeUp}>
          <span className={styles.dot} aria-hidden="true" />
          {eyebrow}
        </motion.p>
      )}
      <motion.h2 className={styles.title} variants={fadeUp}>
        {title}
      </motion.h2>
      {description && (
        <motion.p className={styles.description} variants={fadeUp}>
          {description}
        </motion.p>
      )}
    </motion.header>
  )
}
