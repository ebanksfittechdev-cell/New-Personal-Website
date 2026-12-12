import styles from './Badge.module.css'

// Small pill. Optional skill logo (or a monogram when there's no logo) and brand color glow.
export default function Badge({ children, logo, monogram, color, mono, className = '' }) {
  return (
    <span className={`${styles.badge} ${className}`} style={color ? { '--brand': color } : undefined}>
      {logo && <img src={logo} alt="" className={styles.logo} data-mono={mono || undefined} loading="lazy" />}
      {!logo && monogram && (
        <span className={styles.monogram} aria-hidden="true">
          {monogram}
        </span>
      )}
      {children}
    </span>
  )
}
