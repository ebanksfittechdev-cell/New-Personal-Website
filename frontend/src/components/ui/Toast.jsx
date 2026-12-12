import { AnimatePresence, motion } from 'motion/react'
import { spring } from '../../motion/variants.js'
import Icon from './Icon.jsx'
import styles from './Toast.module.css'

export default function Toast({ show, message, icon = 'check' }) {
  return (
    <div className={styles.region} role="status" aria-live="polite">
      <AnimatePresence>
        {show && (
          <motion.div
            className={styles.toast}
            initial={{ opacity: 0, y: 24, scale: 0.9, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: 12, scale: 0.95, filter: 'blur(6px)' }}
            transition={spring}
          >
            <span className={styles.icon}>
              <Icon name={icon} size={14} strokeWidth={2.2} />
            </span>
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
