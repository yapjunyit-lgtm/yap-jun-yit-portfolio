import { profile } from '../data/profile'
import ProjectShowcase from './ProjectShowcase'
import Arrow from './Arrow'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-heading">
      <div className={`container ${styles.layout}`}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>
            <i className="status-dot" aria-hidden="true" />
            <span>{profile.roleTitle} · {profile.location}</span>
          </p>
          <h1 id="hero-heading">Software for<br /><em>real work.</em></h1>
          <p className={styles.lead}>
            I’m Yap Jun Yit, a CS student building multi-tenant business platforms, applied AI workflows, and sharp product interfaces with Next.js, TypeScript, and Python.
          </p>
          <div className={styles.actions}>
            <a href="#projects" className={styles.action}>Explore my work <Arrow direction="down" /></a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className={styles.secondary}>GitHub <Arrow /></a>
            {profile.resumeUrl ? (
              <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className={styles.secondary}>Resume <Arrow /></a>
            ) : (
              <a href="#footer" className={styles.secondary}>Get in touch <Arrow /></a>
            )}
          </div>
          <dl className={styles.facts} aria-label="Quick profile summary">
            <div>
              <dt>Featured builds</dt>
              <dd>5 internship systems</dd>
            </div>
            <div>
              <dt>Primary stack</dt>
              <dd>Next.js · TypeScript · Python</dd>
            </div>
            <div>
              <dt>Education</dt>
              <dd>BSc CS, Taylor’s ’27 · 3.69</dd>
            </div>
          </dl>
        </div>
        <ProjectShowcase />
      </div>
    </section>
  )
}
