import styles from './Kbd.module.css'

export default function Kbd({ keys = [] }) {
  return (
    <span className={styles.group}>
      {keys.map((key) => (
        <kbd key={key} className={styles.kbd}>
          {key}
        </kbd>
      ))}
    </span>
  )
}
