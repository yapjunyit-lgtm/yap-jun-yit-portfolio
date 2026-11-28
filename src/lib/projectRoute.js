export function projectHref(project) {
  return `#project/${project.slug}`
}

export function projectFromHash(hash, projects) {
  const match = /^#project\/([a-z0-9-]+)$/.exec(hash)
  return match ? projects.find(project => project.slug === match[1]) || null : null
}
