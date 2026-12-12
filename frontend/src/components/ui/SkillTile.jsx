import styles from './SkillTile.module.css'

// Frosted tile with the skill logo (or a monogram); glows in the brand color on hover.
// `detail` is the caption under the name; `level` (0–1) fills the bar.
export default function SkillTile({ name, logo, monogram, color, mono, detail, level = 0 }) {
  return (
    <div data-glow className={styles.tile} style={{ '--brand': color }}>
      <span className={styles.halo} aria-hidden="true" />
      <span className={styles.logoWrap}>
        {logo ? (
          <img src={logo} alt="" className={styles.logo} data-mono={mono || undefined} loading="lazy" />
        ) : (
          <span className={styles.monogram} aria-hidden="true">
            {monogram}
          </span>
        )}
      </span>
      <span className={styles.meta}>
        <span className={styles.name}>{name}</span>
        <span className={styles.detail}>{detail}</span>
      </span>
      <span className={styles.bar} aria-hidden="true">
        <span style={{ width: `${Math.round(Math.min(1, level) * 100)}%` }} />
      </span>
    </div>
  )
}
