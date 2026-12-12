import styles from './Stat.module.css'

// Number counts up via a CSS-registered integer property once `active` is true.
export default function Stat({ value, suffix, label, active }) {
  return (
    <div className={styles.stat} data-active={active || undefined} style={{ '--target': value }}>
      <p className={styles.value} aria-label={`${value}${suffix}`}>
        <span className={styles.num} aria-hidden="true" />
        <span className={styles.suffix} aria-hidden="true">
          {suffix}
        </span>
      </p>
      <p className={styles.label}>{label}</p>
    </div>
  )
}
