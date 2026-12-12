import { motion } from 'motion/react'
import { reveal, scaleIn, stagger } from '../../motion/variants.js'
import Section from '../layout/Section.jsx'
import Badge from '../ui/Badge.jsx'
import GlowCard from '../ui/GlowCard.jsx'
import Icon from '../ui/Icon.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import styles from './Projects.module.css'

// Cursor/Linear-style bento grid. App resolves projects[].tags to skill objects
// (trimmed to the first few) and passes the rest as a count in `moreTags`.
export default function Projects({ heading, projects }) {
  return (
    <Section id="projects">
      <SectionHeading {...heading} />

      <motion.ul className={styles.bento} variants={stagger(0.09)} {...reveal}>
        {projects.map((p) => (
          <motion.li key={p.id} className={styles.cell} data-size={p.size} variants={scaleIn}>
            <GlowCard tilt className={styles.card}>
              <article className={styles.article}>
                <div className={styles.media}>
                  <img
                    src={p.image}
                    alt={`${p.title} screenshot`}
                    loading="lazy"
                    className={styles.image}
                    style={p.imageFocus ? { objectPosition: p.imageFocus } : undefined}
                  />
                  <span className={styles.metric}>{p.metric}</span>
                </div>

                <div className={styles.body}>
                  <p className={styles.meta}>
                    <span>{p.kind}</span>
                    <span className={styles.dot} aria-hidden="true" />
                    <span>{p.year}</span>
                  </p>
                  <h3 className={styles.title}>{p.title}</h3>
                  <p className={styles.description}>{p.description}</p>

                  <div className={styles.footer}>
                    <ul className={styles.tags}>
                      {p.tags.map((t) => (
                        <li key={t.id}>
                          <Badge logo={t.logo} monogram={t.monogram} color={t.color} mono={t.mono}>
                            {t.name}
                          </Badge>
                        </li>
                      ))}
                      {p.moreTags > 0 && (
                        <li>
                          <Badge>+{p.moreTags}</Badge>
                        </li>
                      )}
                    </ul>
                    <ul className={styles.links}>
                      {p.links.map((l) => (
                        <li key={l.label}>
                          <a
                            href={l.url}
                            className={styles.link}
                            {...(/^https?:/.test(l.url) ? { target: '_blank', rel: 'noreferrer' } : {})}
                          >
                            {l.label}
                            <Icon name="arrowUpRight" size={14} />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </GlowCard>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  )
}
