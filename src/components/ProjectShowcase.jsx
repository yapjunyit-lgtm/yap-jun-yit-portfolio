import { useEffect, useRef, useState } from 'react'
import { internshipProjects } from '../data/internshipProjects'
import { showcaseLayout } from '../lib/showcaseLayout'
import { projectHref } from '../lib/projectRoute'
import { isVideo } from '../lib/media'
import { useMotion } from '../hooks/useMotion'
import Arrow from './Arrow'
import styles from './ProjectShowcase.module.css'

const orderedProjects = showcaseLayout
  .map(pose => internshipProjects.find(item => item.id === pose.id))
  .filter(Boolean)

export default function ProjectShowcase() {
  const ref = useRef(null)
  const videoRef = useRef(null)
  const { enabled } = useMotion()
  const [activeIndex, setActiveIndex] = useState(0)

  const activeProject = orderedProjects[activeIndex] || orderedProjects[0]
  const nextProject = orderedProjects[(activeIndex + 1) % orderedProjects.length]
  const prevProject = orderedProjects[(activeIndex - 1 + orderedProjects.length) % orderedProjects.length]
  const hasVideo = isVideo(activeProject.image)

  useEffect(() => {
    const host = ref.current
    if (!host) return
    let frame = 0
    let visible = false
    let x = 0, y = 0

    const draw = () => {
      frame = 0
      if (!visible || document.hidden) return
      host.style.setProperty('--turn-x', `${enabled ? y : 0}deg`)
      host.style.setProperty('--turn-y', `${enabled ? x : 0}deg`)
    }

    const schedule = () => { if (!frame) frame = requestAnimationFrame(draw) }
    const move = event => {
      if (!enabled || event.pointerType === 'touch') return
      const box = host.getBoundingClientRect()
      x = ((event.clientX - box.left - box.width / 2) / box.width) * 5
      y = -((event.clientY - box.top - box.height / 2) / box.height) * 4
      schedule()
    }
    const reset = () => { x = 0; y = 0; schedule() }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule() })

    observer.observe(host)
    host.addEventListener('pointermove', move)
    host.addEventListener('pointerleave', reset)
    document.addEventListener('visibilitychange', schedule)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerleave', reset)
      document.removeEventListener('visibilitychange', schedule)
    }
  }, [enabled])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (!enabled) {
      video.pause()
      return
    }
    const syncPlay = () => {
      if (document.hidden) video.pause()
      else video.play().catch(() => {})
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !document.hidden) video.play().catch(() => {})
        else video.pause()
      },
      { threshold: 0.15 }
    )
    observer.observe(video)
    document.addEventListener('visibilitychange', syncPlay)
    syncPlay()
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', syncPlay)
    }
  }, [enabled, activeProject.slug])

  return (
    <div className={styles.wrapper} aria-label={`Interactive preview of ${orderedProjects.length} internship projects`}>
      <div ref={ref} className={styles.stage} data-project={activeProject.slug}>
        <div className={styles.space}>
          <div className={`${styles.ghost} ${styles.ghostBack}`} aria-hidden="true">
            <img src={prevProject.poster} alt="" width="960" height="600" />
          </div>
          <div className={`${styles.ghost} ${styles.ghostMid}`} aria-hidden="true">
            <img src={nextProject.poster} alt="" width="960" height="600" />
          </div>

          <a
            href={projectHref(activeProject)}
            className={styles.activeCard}
            aria-label={`Open ${activeProject.title} case study`}
          >
            <div className={styles.chrome}>
              <span className={styles.chromeMeta}>
                <strong>{String(activeIndex + 1).padStart(2, '0')}</strong>
                <span>{activeProject.category}</span>
              </span>
              <span className={styles.chromeAction}>Case study <Arrow /></span>
            </div>
            <div className={styles.screen}>
              {hasVideo && enabled ? (
                <video
                  ref={videoRef}
                  key={activeProject.slug}
                  src={activeProject.image}
                  poster={activeProject.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-label={`${activeProject.title}: ${activeProject.mediaLabel}`}
                />
              ) : (
                <img
                  key={activeProject.slug}
                  src={activeProject.poster}
                  alt={`${activeProject.title}: ${activeProject.mediaLabel}`}
                  width="960"
                  height="600"
                />
              )}
            </div>
            <div className={styles.footer}>
              <div>
                <p className={styles.title}>{activeProject.title}</p>
                <p className={styles.summary}>{activeProject.summary}</p>
              </div>
              <span className={styles.stack}>{activeProject.tags.slice(0, 3).join(' · ')}</span>
            </div>
          </a>
        </div>
      </div>

      <div className={styles.rail} role="tablist" aria-label="Preview featured internship builds">
        {orderedProjects.map((project, index) => {
          const isCurrent = index === activeIndex
          return (
            <button
              key={project.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              className={`${styles.tab} ${isCurrent ? styles.tabActive : ''}`}
              onClick={() => setActiveIndex(index)}
            >
              <span className={styles.tabIndex}>{String(index + 1).padStart(2, '0')}</span>
              <span className={styles.tabName}>{project.title}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
