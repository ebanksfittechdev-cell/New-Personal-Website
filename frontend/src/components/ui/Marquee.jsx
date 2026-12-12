import styles from './Marquee.module.css'

// Infinite horizontal scroller. items: [{ id, name, logo, mono }]
export default function Marquee({ items, reverse = false, duration = 40 }) {
  const loop = [...items, ...items]
  return (
    <div className={styles.marquee} style={{ '--duration': `${duration}s` }} data-reverse={reverse || undefined}>
      <ul className={styles.track}>
        {loop.map((item, i) => (
          <li key={`${item.id}-${i}`} className={styles.item} aria-hidden={i >= items.length || undefined}>
            {item.logo ? (
              <img src={item.logo} alt="" className={styles.logo} data-mono={item.mono || undefined} loading="lazy" />
            ) : (
              <span className={styles.monogram} style={{ '--brand': item.color }}>
                {item.monogram}
              </span>
            )}
            <span>{item.name}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
