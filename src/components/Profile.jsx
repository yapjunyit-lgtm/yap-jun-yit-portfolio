import { profile } from '../data/profile'
import { assetPath } from '../lib/asset'
import ScrollReveal from './ScrollReveal'
import Arrow from './Arrow'
import styles from './Profile.module.css'

export default function Profile() {
  return (
    <section id="profile" className={styles.section} aria-labelledby="about-heading">
      <div className="container">
        <div className={styles.layout}>
          <ScrollReveal className={styles.portraitColumn}>
            <div className={styles.portrait}>
              <img src={assetPath('/profile.jpg')} alt="Yap Jun Yit" loading="lazy" width="760" height="1013" />
              <span className={styles.caption}>YAP JUN YIT <span>KUALA LUMPUR, MY</span></span>
            </div>
            <p className={styles.photoNote}>Always curious. Usually building.</p>
          </ScrollReveal>

          <ScrollReveal className={styles.content} delay={.08}>
            <h2 id="about-heading" className="section-heading">Curiosity,<br />made <em>practical.</em></h2>
            <div className={styles.intro}>
              <p>I’m Jun Yit, a Computer Science student at Taylor’s University specializing in Data Science with an extension in Cybersecurity.</p>
              <p>My engineering focus sits where product UI meets data reliability: multi-tenant business workspaces, grounded AI assistants, ledger-safe operational flows, and traceable Python/ML pipelines.</p>
              <p>Beyond code, I’ve helped coordinate live concert operations and coach performance teams—experience that shaped how I design software for real people working under real constraints.</p>
            </div>

            <div className={styles.timeline} aria-label="Experience and education">
              {profile.experience.map(item => (
                <div key={item.role} className={styles.entry}>
                  <div className={styles.entryMeta}>
                    <p>{item.role}</p>
                    <span>{item.period}</span>
                  </div>
                  <p className={styles.entrySub}>{item.context}</p>
                  <p className={styles.entryDetail}>{item.summary}</p>
                </div>
              ))}
              <div className={styles.entry}>
                <div className={styles.entryMeta}>
                  <p>{profile.education.degree}</p>
                  <span>{profile.education.years}</span>
                </div>
                <p className={styles.entrySub}>{profile.education.school} · {profile.education.focus}</p>
                {profile.education.secondary && (
                  <p className={styles.entryDetail}>
                    {profile.education.secondary.credential} · {profile.education.secondary.school} ({profile.education.secondary.years})
                  </p>
                )}
              </div>
            </div>

            <div className={styles.links}>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-link">GitHub <Arrow /></a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-link">LinkedIn <Arrow /></a>
              {profile.resumeUrl && (
                <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="text-link">Download Resume <Arrow /></a>
              )}
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal className={styles.stackBlock} delay={.12}>
          <div className={styles.stackHeader}>
            <span className="section-label">Core Stack</span>
            <p>Technologies used across the internship platforms and research pipelines above.</p>
          </div>
          <div className={styles.stackGrid}>
            {profile.capabilities.map(group => (
              <div key={group.group} className={styles.stackGroup}>
                <h3>{group.group}</h3>
                <ul>
                  {group.items.map(item => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
