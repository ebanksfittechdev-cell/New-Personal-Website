import { motion } from 'motion/react'
import { ease, spring } from '../../motion/variants.js'
import Avatar from '../ui/Avatar.jsx'
import Icon from '../ui/Icon.jsx'
import Kbd from '../ui/Kbd.jsx'
import styles from './Nav.module.css'

// Floating glass navigation pill.
export default function Nav({ name, avatar, avatarFocus, items, activeId, theme, modKey, onNavigate, onOpenPalette, onToggleTheme }) {
  return (
    <motion.header
      className={styles.wrap}
      initial={{ opacity: 0, y: -24, filter: 'blur(8px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 1, ease, delay: 0.2 }}
    >
      <nav className={styles.nav} aria-label="Main">
        <a
          href="#top"
          className={styles.brand}
          onClick={(e) => {
            e.preventDefault()
            onNavigate('top')
          }}
        >
          <Avatar src={avatar} focus={avatarFocus} size={26} />
          <span className={styles.brandName}>{name}</span>
        </a>

        <ul className={styles.links}>
          {items.map((item) => {
            const active = item.id === activeId
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={styles.link}
                  data-active={active || undefined}
                  aria-current={active ? 'true' : undefined}
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate(item.id)
                  }}
                >
                  {active && <motion.span layoutId="nav-active" className={styles.pill} transition={spring} />}
                  <span className={styles.linkText}>{item.label}</span>
                </a>
              </li>
            )
          })}
        </ul>

        <div className={styles.actions}>
          <button type="button" className={styles.cmd} onClick={onOpenPalette} aria-label="Open command menu">
            <Icon name="search" size={15} />
            <Kbd keys={[modKey, 'K']} />
          </button>
          <button
            type="button"
            className={styles.theme}
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            <motion.span
              key={theme}
              className={styles.themeIcon}
              initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              transition={spring}
            >
              <Icon name={theme === 'dark' ? 'moon' : 'sun'} size={16} />
            </motion.span>
          </button>
        </div>
      </nav>
    </motion.header>
  )
}
