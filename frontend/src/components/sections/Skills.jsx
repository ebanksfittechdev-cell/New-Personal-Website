import { motion } from 'motion/react'
import { fadeUp, reveal, stagger } from '../../motion/variants.js'
import Section from '../layout/Section.jsx'
import Marquee from '../ui/Marquee.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import SkillTile from '../ui/SkillTile.jsx'
import styles from './Skills.module.css'

// categories: [{ id, label, description, skills: [...] }]. `visual` is the 3D orbit slot.
export default function Skills({ heading, categories, marqueeTop, marqueeBottom, visual }) {
  return (
    <Section id="skills" className={styles.section}>
      <div className={styles.intro}>
        <SectionHeading {...heading} />
        <div className={styles.orbit} aria-hidden="true">
          <div className={styles.orbitGlow} />
          {visual}
        </div>
      </div>

      <div className={styles.groups}>
        {categories.map((cat) => (
          <motion.div key={cat.id} className={styles.group} variants={stagger(0.05)} {...reveal}>
            <motion.div className={styles.groupHead} variants={fadeUp}>
              <h3 className={styles.groupTitle}>{cat.label}</h3>
              <p className={styles.groupDesc}>{cat.description}</p>
              <span className={styles.count}>{String(cat.skills.length).padStart(2, '0')}</span>
            </motion.div>
            <ul className={styles.tiles}>
              {cat.skills.map((s) => (
                <motion.li key={s.id} variants={fadeUp}>
                  <SkillTile
                    name={s.name}
                    logo={s.logo}
                    monogram={s.monogram}
                    color={s.color}
                    mono={s.mono}
                    detail={s.detail}
                    level={s.level}
                  />
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <div className={styles.marquees}>
        <Marquee items={marqueeTop} duration={45} />
        <Marquee items={marqueeBottom} duration={50} reverse />
      </div>
    </Section>
  )
}
