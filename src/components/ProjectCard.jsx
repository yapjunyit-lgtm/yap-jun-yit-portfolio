import { useEffect, useRef } from 'react'
import { useMotion } from '../hooks/useMotion'
import { projectHref } from '../lib/projectRoute'
import { isVideo } from '../lib/media'
import Arrow from './Arrow'
import styles from './ProjectCard.module.css'

export default function ProjectCard({ project, featured }) {
  const cardRef = useRef(null)
  const videoRef = useRef(null)
  const { enabled } = useMotion()

  const resetTilt = () => {
    cardRef.current?.style.removeProperty('--rx')
    cardRef.current?.style.removeProperty('--ry')
  }

  useEffect(() => {
    const card = cardRef.current
    const video = videoRef.current
    if (!enabled) {
      resetTilt()
      video?.pause()
      return
    }
    if (!video || !card) return

    let inView = false
    const sync = () => {
      if (inView && !document.hidden) video.play().catch(() => {})
      else video.pause()
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
        sync()
      },
      { threshold: 0.15 }
    )
    observer.observe(card)
    document.addEventListener('visibilitychange', sync)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [enabled])

  const move = event => {
    if (!enabled || event.pointerType === 'touch') return
    const box = cardRef.current.getBoundingClientRect()
    cardRef.current.style.setProperty('--rx', `${-(event.clientY - box.top - box.height / 2) / box.height * 3}deg`)
    cardRef.current.style.setProperty('--ry', `${(event.clientX - box.left - box.width / 2) / box.width * 3}deg`)
  }

  return (
    <article ref={cardRef} className={styles.card} data-project={project.slug} data-featured={featured || undefined} onPointerMove={move} onPointerLeave={resetTilt}>
      <a href={projectHref(project)} className={styles.link} aria-label={`View ${project.title} case study`}>
        <figure>
          <div className={styles.preview} data-orientation={project.orientation}>
            {isVideo(project.image) ? (
              <video
                ref={videoRef}
                src={project.image}
                poster={project.poster}
                autoPlay={enabled}
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden="true"
              />
            ) : (
              <img src={project.poster} alt="" loading="lazy" />
            )}
          </div>
          <figcaption className={styles.mediaLabel}>{project.mediaLabel}</figcaption>
        </figure>
        <div className={styles.details}>
          <p className={styles.category}>{project.category}</p>
          <h3>{project.title}<span className={styles.arrow}><Arrow /></span></h3>
          <p className={styles.description}>{project.description}</p>
          <p className={styles.tools}>{project.role || project.experience}<span aria-hidden="true"> · </span>{project.tags.slice(0, 3).join(' / ')}</p>
        </div>
      </a>
    </article>
  )
}
