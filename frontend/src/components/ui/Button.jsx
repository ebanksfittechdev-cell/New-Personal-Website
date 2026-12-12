import Icon from './Icon.jsx'
import styles from './Button.module.css'

// variant: 'primary' | 'glass' | 'ghost'. Renders <a> when href is given.
export default function Button({ href, variant = 'primary', icon, iconRight, size = 'md', children, className = '', ...rest }) {
  const Tag = href ? 'a' : 'button'
  const external = href && /^https?:/.test(href)
  return (
    <Tag
      href={href}
      className={`${styles.button} ${styles[variant]} ${styles[size]} ${className}`}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      {...(!href ? { type: 'button' } : {})}
      {...rest}
    >
      {icon && <Icon name={icon} size={16} className={styles.icon} />}
      <span>{children}</span>
      {iconRight && <Icon name={iconRight} size={16} className={styles.iconRight} />}
    </Tag>
  )
}
