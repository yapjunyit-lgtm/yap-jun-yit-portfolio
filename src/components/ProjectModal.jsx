import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useMotion } from '../hooks/useMotion'
import { isVideo } from '../lib/media'
import ArchitectureDiagram from './ArchitectureDiagram'
import Arrow from './Arrow'
import styles from './ProjectModal.module.css'

export default function ProjectModal({ project, projects, onClose, onNavigate }) {
  const dialogRef = useRef(null)
  const videoRef = useRef(null)
  const { enabled } = useMotion()
  const currentIndex = projects.findIndex(item => item.id === project.id)
  const navigate = direction => onNavigate((currentIndex + direction + projects.length) % projects.length)

  useEffect(() => {
    const dialog = dialogRef.current
    const previousFocus = document.activeElement
    const overflow = document.body.style.overflow
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => { dialog.close(); document.body.style.overflow = overflow; previousFocus?.focus() }
  }, [])

  useEffect(() => {
    dialogRef.current.scrollTop = 0
    const previousTitle = document.title
    document.title = `${project.title} — Project | Yap Jun Yit`
    return () => { document.title = previousTitle }
  }, [project.id, project.title])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (enabled) video.play().catch(() => {})
    else video.pause()
  }, [enabled, project.id])

  return createPortal(
    <dialog
      ref={dialogRef}
      className={styles.modal}
      aria-labelledby="project-title"
      onCancel={event => { event.preventDefault(); onClose() }}
      onKeyDown={event => {
        if (event.target.tagName === 'VIDEO') return
        if (event.key === 'ArrowLeft') { event.preventDefault(); navigate(-1) }
        if (event.key === 'ArrowRight') { event.preventDefault(); navigate(1) }
      }}
    >
      <div className={styles.toolbar}>
        <button onClick={onClose} aria-label="Close project"><span aria-hidden="true">←</span> Back to the work</button>
        <span>{project.experience} / {String(currentIndex + 1).padStart(2, '0')} of {projects.length}</span>
        <button onClick={onClose} aria-label="Close case study">Close <span aria-hidden="true">×</span></button>
      </div>

      <div className={styles.page} key={project.id} data-project={project.slug}>
        <header className={styles.header}>
          <div>
            <h2 id="project-title">{project.title}</h2>
            <p className={styles.summary}>{project.description}</p>
            <p className={styles.category}>{project.category}</p>
          </div>
          <dl className={styles.facts}>
            <div><dt>{project.audience ? 'Built for' : 'Collection'}</dt><dd>{project.audience || project.experience}</dd></div>
            {project.role && <div><dt>My role</dt><dd>{project.role}</dd></div>}
            <div><dt>Built with</dt><dd>{project.tags.slice(0, 3).join(' / ')}</dd></div>
          </dl>
        </header>

        <figure className={styles.cover} data-orientation={project.orientation}>
          <div className={styles.mediaArea}>
            {isVideo(project.image) ? (
              <video ref={videoRef} src={project.image} poster={project.poster} className={styles.media} autoPlay={enabled} muted loop playsInline controls />
            ) : (
              <a href={project.image} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size ${project.title} preview`}>
                <img src={project.image} alt={`${project.title}: ${project.mediaLabel}`} className={styles.media} />
              </a>
            )}
          </div>
          <figcaption className={styles.captionBar}>
            <span>{project.mediaLabel}</span>
            {!isVideo(project.image) && (
              <a href={project.image} target="_blank" rel="noopener noreferrer" className={styles.inspectLink}>
                Open full resolution <Arrow />
              </a>
            )}
          </figcaption>
        </figure>
        {project.previewNote && <p className={styles.previewNote}>{project.previewNote}</p>}

        <section className={styles.story} aria-label="About this project">
          <h3>The project.</h3>
          <div>
            <p className={styles.overview}>{project.overview || project.description}</p>
            {project.focus && <div className={styles.focus}><h4>The challenge</h4><p>{project.focus}</p></div>}
            {project.contribution && <div className={styles.focus}><h4>My contribution</h4><p>{project.contribution}</p></div>}
            {project.tradeoff && (
              <div className={styles.tradeoff}>
                <span className={styles.tradeoffLabel}>Key constraint &amp; trade-off</span>
                <h4>{project.tradeoff.title}</h4>
                <p><strong>Constraint:</strong> {project.tradeoff.constraint}</p>
                <p><strong>Decision:</strong> {project.tradeoff.decision}</p>
              </div>
            )}
          </div>
        </section>

        {project.features.length > 0 && (
          <section className={styles.story} aria-label="Key workflows">
            <h3>What it does.</h3>
            <ul className={styles.features}>
              {project.features.map(feature => <li key={feature}>{feature}</li>)}
            </ul>
          </section>
        )}

        {project.gallery.length > 0 && (
          <section className={styles.gallery} aria-label="More interface previews">
            <h3>Inside the <em>interface.</em></h3>
            <div className={styles.galleryGrid}>
              {project.gallery.map(item => (
                <figure key={item.src}>
                  <a href={item.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size preview: ${item.caption}`}>
                    <img src={item.src} alt={item.caption} loading="lazy" />
                  </a>
                  <figcaption>{item.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        <ArchitectureDiagram slug={project.slug} />

        {project.engineering?.length > 0 && (
          <section className={styles.story} aria-label="Engineering highlights">
            <h3>Beyond the<br />interface.</h3>
            <dl className={styles.engineering}>
              {project.engineering.map(item => (
                <div key={item.title}><dt>{item.title}</dt><dd>{item.description}</dd></div>
              ))}
            </dl>
          </section>
        )}

        <div className={styles.stack}>
          <span>Technology</span>
          <div>{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Visit website <Arrow /></a>}
          {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">Source code <Arrow /></a>}
        </div>

        <nav className={styles.navigation} aria-label="Browse case studies">
          <button onClick={() => navigate(-1)}>← Previous project</button>
          <button onClick={() => navigate(1)}>
            <span>Next project<br /><strong>{projects[(currentIndex + 1) % projects.length].title}</strong></span>
            <Arrow />
          </button>
        </nav>
      </div>
    </dialog>,
    document.body
  )
}
