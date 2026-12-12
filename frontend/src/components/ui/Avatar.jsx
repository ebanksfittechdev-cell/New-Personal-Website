import styles from './Avatar.module.css'

export default function Avatar({ src, alt = '', size = 32, focus = 'center', ring = false, status = false }) {
  return (
    <span className={`${styles.avatar} ${ring ? styles.ring : ''}`} style={{ '--size': `${size}px` }}>
      <img src={src} alt={alt} width={size} height={size} style={{ objectPosition: focus }} />
      {status && <span className={styles.status} aria-hidden="true" />}
    </span>
  )
}
