import { motion } from 'motion/react'
import { ease, fadeUp, reveal, stagger } from '../../motion/variants.js'
import Section from '../layout/Section.jsx'
import Badge from '../ui/Badge.jsx'
import GlowCard from '../ui/GlowCard.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import styles from './Experience.module.css'

// Linear-changelog style timeline. jobs[].tech is already resolved to skill objects by App.
export default function Experience({ heading, jobs }) {
  return (
    <Section id="experience">
      <SectionHeading {...heading} />

      <ol className={styles.timeline}>
        {jobs.map((job) => (
          <motion.li key={job.id} className={styles.item} variants={stagger(0.08)} {...reveal}>
            <motion.div className={styles.side} variants={fadeUp}>
              <p className={styles.period}>{job.period}</p>
              <p className={styles.location}>{job.location}</p>
            </motion.div>

            <div className={styles.rail} aria-hidden="true">
              <span className={styles.node} data-current={job.current || undefined} style={{ '--c': job.color }} />
              <motion.span
                className={styles.line}
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, margin: '0px 0px -20% 0px' }}
                transition={{ duration: 1.2, ease }}
              />
            </div>

            <motion.div variants={fadeUp} className={styles.cardWrap}>
              <GlowCard color={job.color} className={styles.card}>
                <div className={styles.cardBody}>
                  <header className={styles.head}>
                    <span className={styles.mark} style={{ '--c': job.color }}>
                      {job.mark}
                    </span>
                    <div>
                      <h3 className={styles.role}>{job.role}</h3>
                      <p className={styles.company}>
                        {job.company}
                        {job.current && <span className={styles.now}>Current</span>}
                      </p>
                    </div>
                    <p className={styles.periodInline}>{job.period}</p>
                  </header>

                  <p className={styles.summary}>{job.summary}</p>

                  <ul className={styles.highlights}>
                    {job.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>

                  {job.tech.length > 0 && (
                    <ul className={styles.tech}>
                      {job.tech.map((t) => (
                        <li key={t.id}>
                          <Badge logo={t.logo} monogram={t.monogram} color={t.color} mono={t.mono}>
                            {t.name}
                          </Badge>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </GlowCard>
            </motion.div>
          </motion.li>
        ))}
      </ol>
    </Section>
  )
}
