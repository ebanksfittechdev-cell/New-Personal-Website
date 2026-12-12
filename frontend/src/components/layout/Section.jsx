import Container from './Container.jsx'
import styles from './Section.module.css'

export default function Section({ id, className = '', children }) {
  return (
    <section id={id} className={`${styles.section} ${className}`}>
      <Container>{children}</Container>
    </section>
  )
}
