import { useState, useEffect } from 'react'
import { profile } from '../data/profile'
import { useMotion } from '../hooks/useMotion'
import Arrow from './Arrow'
import styles from './Navbar.module.css'

const items = [
  { id: 'projects', label: 'Work' },
  { id: 'profile', label: 'About' },
  { id: 'footer', label: 'Contact' },
]

export default function Navbar() {
  const [active, setActive] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const { enabled, toggle } = useMotion()

  useEffect(() => {
    let observer
    const observeSections = () => {
      observer?.disconnect()
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      }, { rootMargin: `-${window.innerHeight * .15}px 0px -${window.innerHeight * .6}px 0px` });
      ['hero', ...items.map(({ id }) => id)].forEach(id => {
        const el = document.getElementById(id)
        if (el) observer.observe(el)
      })
    }
    observeSections()
    window.addEventListener('resize', observeSections)
    return () => { observer.disconnect(); window.removeEventListener('resize', observeSections) }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const close = event => { if (event.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [menuOpen])

  return (
    <header className={styles.nav}>
      <nav className={`container ${styles.inner}`} aria-label="Main navigation">
        <a className={styles.brand} href="#hero" onClick={() => setMenuOpen(false)} aria-label="Yap Jun Yit, back to top">
          <span className={styles.mark}>JY<span>.</span></span>
          <span className={styles.name}>Yap Jun Yit</span>
        </a>
        <div className={styles.controls}>
          <button className={styles.motion} onClick={toggle} aria-pressed={enabled} aria-label={enabled ? 'Pause animations' : 'Enable animations'} title={enabled ? 'Pause animations' : 'Enable animations'}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">{enabled ? <path d="M9 5v14M15 5v14" /> : <path d="m8 5 11 7-11 7Z" />}</svg>
          </button>
          <button className={styles.menuButton} onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="navigation-links">{menuOpen ? 'Close −' : 'Menu +'}</button>
          <div id="navigation-links" className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
            {items.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                className={active === id ? styles.active : ''}
                aria-current={active === id ? 'location' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
            <span className={styles.divider} aria-hidden="true" />
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.external}
              onClick={() => setMenuOpen(false)}
            >
              GitHub <Arrow />
            </a>
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.resume}
                onClick={() => setMenuOpen(false)}
              >
                Resume <Arrow />
              </a>
            )}
          </div>
        </div>
      </nav>
    </header>
  )
}
