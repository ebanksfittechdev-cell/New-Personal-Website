import Icon from './Icon.jsx'
import Kbd from './Kbd.jsx'
import styles from './PromptBar.module.css'

// ChatGPT-style prompt pill. The typed text is written into `typedRef` by the useTypewriter hook.
export default function PromptBar({ prefix, typedRef, onActivate, modKey }) {
  return (
    <button type="button" className={styles.bar} onClick={onActivate} aria-label="Open command menu">
      <span className={styles.glow} aria-hidden="true" />
      <Icon name="sparkle" size={18} className={styles.sparkle} />
      <span className={styles.text}>
        <span className={styles.prefix}>{prefix}</span> <span ref={typedRef} className={styles.typed} />
        <span className={styles.caret} aria-hidden="true" />
      </span>
      <span className={styles.kbd}>
        <Kbd keys={[modKey, 'K']} />
      </span>
      <span className={styles.send} aria-hidden="true">
        <Icon name="arrowUp" size={16} strokeWidth={2} />
      </span>
    </button>
  )
}
