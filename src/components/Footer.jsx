import { profile } from '../data/profile'
import ScrollReveal from './ScrollReveal'
import Arrow from './Arrow'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer id="footer" className={styles.section}>
      <div className="container">
        <ScrollReveal>
          <div className={styles.invitation}>
            <h2>Let’s make<br />something <em>useful.</em></h2>
            <a className={styles.mail} href={`mailto:${profile.email}`} aria-label={`Email ${profile.email}`}><Arrow /></a>
          </div>
          <div className={styles.contacts}>
            <div className={styles.address}>
              <a className={styles.email} href={`mailto:${profile.email}`}>{profile.email}</a>
              <p className={styles.available}><i className="status-dot" />{profile.availability}</p>
            </div>
            <div>
              {profile.resumeUrl && <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">Resume <Arrow /></a>}
              <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <Arrow /></a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <Arrow /></a>
              <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>Let’s have a call <Arrow /></a>
            </div>
          </div>
        </ScrollReveal>
        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} Yap Jun Yit</span>
          <span>Full-Stack &amp; Applied AI Software Engineer</span>
          <a href="#hero">Back to top <Arrow direction="down" /></a>
        </div>
      </div>
    </footer>
  )
}
