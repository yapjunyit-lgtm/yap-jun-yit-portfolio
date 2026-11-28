import { useState } from 'react'
import { projects } from '../data/projects'
import { projectHref } from '../lib/projectRoute'
import ProjectCard from './ProjectCard'
import Arrow from './Arrow'
import styles from './Projects.module.css'

const groups = ['Internship', 'Other work', 'All work']

const groupLead = {
  Internship: 'Five internship builds across multi-tenant business operations, applied AI, and computer vision.',
  'Other work': 'AutoBot CRM case study plus a compact archive of twelve earlier academic and exploratory builds.',
  'All work': 'Six full-stack and AI case studies followed by twelve earlier illustrative builds in the archive.',
}

export default function Projects() {
  const [filter, setFilter] = useState('Internship')
  const shown = projects.filter(project => filter === 'All work' || project.experience === filter)
  const featuredCards = shown.filter(project => !project.archive)
  const archiveItems = shown.filter(project => project.archive)

  return (
    <section id="projects" className={styles.section} aria-labelledby="work-heading">
      <div className="container">
        <div className={styles.header}>
          <h2 id="work-heading">Selected work</h2>
          <p>{groupLead[filter]}</p>
        </div>
        <div className={styles.toolbar}>
          <div className={styles.filters} role="group" aria-label="Project collection">
            {groups.map(name => (
              <button
                key={name}
                aria-pressed={filter === name}
                className={filter === name ? styles.active : ''}
                onClick={() => setFilter(name)}
              >
                {name}
                <span>{name === 'All work' ? projects.length : projects.filter(project => project.experience === name).length}</span>
              </button>
            ))}
          </div>
          <span className={styles.count} role="status">{shown.length} projects</span>
        </div>

        {featuredCards.length > 0 && (
          <div className={styles.grid} id="project-gallery">
            {featuredCards.map(project => (
              <ProjectCard
                key={project.id}
                project={project}
                featured={
                  (filter === 'Internship' && project.slug === 'ai-architect') ||
                  (filter === 'Other work' && project.slug === 'autobot-crm')
                }
              />
            ))}
          </div>
        )}

        {archiveItems.length > 0 && (
          <div className={styles.archive} aria-labelledby="archive-heading">
            <div className={styles.archiveHeader}>
              <h3 id="archive-heading">Earlier builds &amp; experiments</h3>
              <p>Twelve university and personal prototypes with interactive video demonstrations.</p>
            </div>
            <ul className={styles.archiveList}>
              {archiveItems.map((project, index) => (
                <li key={project.id}>
                  <a href={projectHref(project)} className={styles.archiveRow}>
                    <span className={styles.archiveNum}>{String(index + 1).padStart(2, '0')}</span>
                    <span className={styles.archiveMain}>
                      <strong>{project.title}</strong>
                      <span>{project.summary}</span>
                    </span>
                    <span className={styles.archiveCategory}>{project.category}</span>
                    <span className={styles.archiveStack}>{project.tags.slice(0, 3).join(' · ')}</span>
                    <span className={styles.archiveAction}>Demo <Arrow /></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}
