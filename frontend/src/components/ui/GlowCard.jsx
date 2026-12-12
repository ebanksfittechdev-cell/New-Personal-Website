import styles from './GlowCard.module.css'

// Card with a pointer-following spotlight border and glow.
// Pointer coordinates arrive as CSS variables set by the usePointer hook (data-glow).
// `tilt` adds a subtle 3D tilt on hover. `color` tints the glow.
export default function GlowCard({ as: Tag = 'div', tilt = false, color, className = '', children, ...rest }) {
  return (
    <Tag
      data-glow
      className={`${styles.card} ${tilt ? styles.tilt : ''} ${className}`}
      style={color ? { '--glow': color } : undefined}
      {...rest}
    >
      <span className={styles.border} aria-hidden="true" />
      <span className={styles.spot} aria-hidden="true" />
      <div className={styles.inner}>{children}</div>
    </Tag>
  )
}
