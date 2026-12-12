import { motion } from 'motion/react'
import { fadeUp, reveal, scaleIn, stagger } from '../../motion/variants.js'
import Section from '../layout/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import Stat from '../ui/Stat.jsx'
import styles from './About.module.css'

// Notion-style page: photo, properties table, prose and stats.
export default function About({ heading, name, role, portrait, portraitAlt, photoFocus, bio, facts, stats, statsActive }) {
  return (
    <Section id="about">
      <SectionHeading {...heading} />

      <div className={styles.layout}>
        <motion.figure className={styles.photoWrap} variants={scaleIn} {...reveal}>
          <div data-glow className={styles.photo}>
            <img src={portrait} alt={portraitAlt} loading="lazy" style={{ objectPosition: photoFocus }} />
            <div className={styles.sheen} aria-hidden="true" />
          </div>
          <figcaption className={styles.caption}>
            <span className={styles.captionName}>{name}</span>
            <span className={styles.captionRole}>{role}</span>
          </figcaption>
        </motion.figure>

        <motion.div className={styles.page} variants={stagger(0.08)} {...reveal}>
          <motion.dl className={styles.props} variants={fadeUp}>
            {facts.map((f) => (
              <div key={f.label} className={styles.prop}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </motion.dl>

          <div className={styles.prose}>
            {bio.map((p) => (
              <motion.p key={p} variants={fadeUp}>
                {p}
              </motion.p>
            ))}
          </div>

          <motion.div className={styles.stats} variants={fadeUp}>
            {stats.map((s) => (
              <Stat key={s.label} {...s} active={statsActive} />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </Section>
  )
}
