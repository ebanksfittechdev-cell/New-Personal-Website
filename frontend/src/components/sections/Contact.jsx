import { AnimatePresence, motion } from 'motion/react'
import { fadeUp, reveal, spring, stagger } from '../../motion/variants.js'
import Section from '../layout/Section.jsx'
import Button from '../ui/Button.jsx'
import Icon from '../ui/Icon.jsx'
import styles from './Contact.module.css'

export default function Contact({ heading, email, phone, copied, availability, resumeUrl, socials, onCopyEmail }) {
  return (
    <Section id="contact" className={styles.section}>
      <div className={styles.glow} aria-hidden="true" />
      <motion.div className={styles.inner} variants={stagger(0.1)} {...reveal}>
        <motion.p className={styles.eyebrow} variants={fadeUp}>
          <span className={styles.pulse} aria-hidden="true" />
          {availability}
        </motion.p>

        <motion.h2 className={styles.title} variants={fadeUp}>
          {heading.title}
        </motion.h2>

        <motion.p className={styles.description} variants={fadeUp}>
          {heading.description}
        </motion.p>

        <motion.div className={styles.actions} variants={fadeUp}>
          <Button href={`mailto:${email}`} size="lg" icon="mail">
            Email me
          </Button>
          {phone && (
            <Button href={`tel:${phone.replace(/[^\d+]/g, '')}`} size="lg" variant="glass" icon="phone">
              {phone}
            </Button>
          )}
          <button type="button" className={styles.copy} onClick={onCopyEmail} aria-label="Copy email address">
            <span className={styles.email}>{email}</span>
            <span className={styles.copyIcon}>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={copied ? 'check' : 'copy'}
                  initial={{ scale: 0.3, opacity: 0, rotate: -45 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  exit={{ scale: 0.3, opacity: 0, rotate: 45 }}
                  transition={spring}
                  className={copied ? styles.check : undefined}
                >
                  <Icon name={copied ? 'check' : 'copy'} size={16} strokeWidth={copied ? 2.2 : 1.6} />
                </motion.span>
              </AnimatePresence>
            </span>
          </button>
        </motion.div>

        <motion.ul className={styles.socials} variants={fadeUp}>
          {socials.map((s) => (
            <li key={s.id}>
              <a href={s.url} target="_blank" rel="noreferrer" className={styles.social}>
                <img src={s.logo} alt="" />
                <span className={styles.socialText}>
                  <span className={styles.socialLabel}>{s.label}</span>
                  <span className={styles.socialHandle}>{s.handle}</span>
                </span>
                <Icon name="arrowUpRight" size={16} className={styles.socialArrow} />
              </a>
            </li>
          ))}
          {resumeUrl && (
            <li>
              <a href={resumeUrl} className={styles.social}>
                <span className={styles.resumeIcon}>
                  <Icon name="download" size={16} />
                </span>
                <span className={styles.socialText}>
                  <span className={styles.socialLabel}>Résumé</span>
                  <span className={styles.socialHandle}>PDF</span>
                </span>
                <Icon name="arrowUpRight" size={16} className={styles.socialArrow} />
              </a>
            </li>
          )}
        </motion.ul>
      </motion.div>
    </Section>
  )
}
