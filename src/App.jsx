import { useEffect, useRef, useState } from 'react'
import { MotionContext } from './hooks/useMotion'
import { projects } from './data/projects'
import { projectFromHash, projectHref } from './lib/projectRoute'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Profile from './components/Profile'
import Projects from './components/Projects'
import Footer from './components/Footer'
import ProjectModal from './components/ProjectModal'

export default function App() {
  const [enabled, setEnabled] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [selectedProject, setSelectedProject] = useState(() => projectFromHash(window.location.hash, projects))
  const returnHash = useRef(selectedProject ? '#projects' : window.location.hash || '#hero')

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setEnabled(!preference.matches)
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])
  useEffect(() => { document.documentElement.dataset.motion = enabled ? 'on' : 'off' }, [enabled])
  useEffect(() => {
    const sync = () => {
      const project = projectFromHash(window.location.hash, projects)
      if (!project) returnHash.current = window.location.hash || '#hero'
      setSelectedProject(project)
    }
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  const closeProject = () => {
    window.history.replaceState(window.history.state, '', returnHash.current)
    setSelectedProject(null)
  }
  const collection = selectedProject ? projects.filter(project => project.experience === selectedProject.experience) : []

  return <MotionContext.Provider value={{ enabled, toggle: () => setEnabled(value => !value) }}>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navbar />
    <main id="main"><Hero /><Projects /><Profile /></main>
    <Footer />
    {selectedProject && <ProjectModal project={selectedProject} projects={collection} onClose={closeProject} onNavigate={index => { window.location.hash = projectHref(collection[index]) }} />}
  </MotionContext.Provider>
}
