import { AnimatePresence, motion } from 'motion/react'
import { spring } from '../../motion/variants.js'
import Icon from './Icon.jsx'
import Kbd from './Kbd.jsx'
import styles from './CommandPalette.module.css'

// Linear / Raycast-style ⌘K menu. All state comes from useCommandPalette via props.
export default function CommandPalette({
  open,
  query,
  groups,
  activeIndex,
  empty,
  placeholder = 'Type a command or search…',
  onQueryChange,
  onHover,
  onSelect,
  onClose,
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={styles.overlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={onClose}
        >
          <motion.div
            className={styles.panel}
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            initial={{ opacity: 0, scale: 0.96, y: -12, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.97, y: -8, filter: 'blur(6px)' }}
            transition={spring}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className={styles.search}>
              <Icon name="search" size={18} />
              <input
                autoFocus
                className={styles.input}
                value={query}
                placeholder={placeholder}
                onChange={(e) => onQueryChange(e.target.value)}
                aria-label="Search commands"
                aria-activedescendant={`cmd-${activeIndex}`}
              />
              <Kbd keys={['Esc']} />
            </div>

            <div className={styles.list} role="listbox" data-lenis-prevent>
              {empty && <p className={styles.empty}>No results for “{query}”</p>}
              {groups.map((group) => (
                <div key={group.label} className={styles.group}>
                  <p className={styles.groupLabel}>{group.label}</p>
                  {group.items.map((item) => {
                    const active = item.index === activeIndex
                    return (
                      <button
                        key={item.id}
                        id={`cmd-${item.index}`}
                        type="button"
                        role="option"
                        aria-selected={active}
                        className={styles.item}
                        data-active={active || undefined}
                        onMouseMove={() => !active && onHover(item.index)}
                        onClick={() => onSelect(item.index)}
                      >
                        {active && <motion.span layoutId="cmd-active" className={styles.highlight} transition={spring} />}
                        <span className={styles.itemIcon}>
                          <Icon name={item.icon} size={16} />
                        </span>
                        <span className={styles.itemLabel}>{item.label}</span>
                        {active && <Icon name="enter" size={14} className={styles.enter} />}
                      </button>
                    )
                  })}
                </div>
              ))}
            </div>

            <div className={styles.footer}>
              <span>
                <Kbd keys={['↑', '↓']} /> navigate
              </span>
              <span>
                <Kbd keys={['↵']} /> select
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
