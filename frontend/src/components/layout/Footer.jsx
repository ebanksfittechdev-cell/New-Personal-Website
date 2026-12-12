import Container from './Container.jsx'
import styles from './Footer.module.css'

export default function Footer({ name, year, note, socials }) {
  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <p className={styles.copy}>
          © {year} {name}
        </p>
        <p className={styles.note}>{note}</p>
        <ul className={styles.socials}>
          {socials.map((s) => (
            <li key={s.id}>
              <a href={s.url} target="_blank" rel="noreferrer" className={styles.social} aria-label={s.label}>
                <img src={s.logo} alt="" />
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  )
}
