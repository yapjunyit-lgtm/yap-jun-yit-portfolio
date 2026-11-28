import assert from 'node:assert/strict'
import { access } from 'node:fs/promises'
import { createServer } from 'vite'
import { projectFromHash, projectHref } from '../src/lib/projectRoute.js'
import { showcaseLayout } from '../src/lib/showcaseLayout.js'

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
try {
  const { projects } = await server.ssrLoadModule('/src/data/projects.js')
  assert.equal(projects.length, 18)
  assert.equal(new Set(projects.map(project => project.id)).size, projects.length)
  assert.equal(new Set(projects.map(project => project.slug)).size, projects.length)
  const internships = projects.filter(project => project.experience === 'Internship')
  assert.equal(internships.length, 5)
  assert.equal(projects.filter(project => project.experience === 'Other work').length, 13)
  assert.equal(projectFromHash('#project/autobot-crm', projects)?.experience, 'Other work')
  assert.deepEqual(internships.map(project => project.slug).sort(), ['ai-architect', 'dr-vision', 'dz-crm', 'willydo', 'wms'])
  for (const project of projects) {
    assert(project.title && project.overview && project.description && project.mediaLabel)
    assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug))
    assert.equal(projectFromHash(projectHref(project), projects), project)
    for (const src of [project.image, project.poster, ...project.gallery.map(item => item.src)]) {
      const base = '/yap-jun-yit-portfolio/'
      assert(src.startsWith(base), src)
      await access(new URL(`../public/${src.slice(base.length)}`, import.meta.url))
    }
    if (project.liveUrl) assert(project.liveUrl.startsWith('https://'))
    if (project.experience === 'Internship') {
      assert(project.features.length >= 3)
      assert.equal(project.role, 'Main contributor')
      assert(project.audience && project.focus && project.contribution)
      assert(project.engineering.length >= 2)
      assert(project.engineering.every(item => item.title && item.description))
    }
  }
  for (const hash of ['', '#projects', '#project/', '#project/jarvis', '#project/not-a-project', '#project/%2F', '#project/dz-crm/extra']) assert.equal(projectFromHash(hash, projects), null)
  assert.equal(showcaseLayout.length, 5)
  assert.deepEqual(showcaseLayout.map(pose => pose.id).sort(), internships.map(project => project.id).sort())
  for (const pose of showcaseLayout) {
    assert([pose.x, pose.y, pose.z, pose.rotate, pose.size].every(Number.isFinite))
    assert(pose.size > 0 && pose.size <= 1)
  }
  console.log('PASS: five internship case studies, 13 other projects including AutoBot CRM, 18 shareable routes, removed/invalid-route handling, five unique 3D previews, and every local media file.')
} finally { await server.close() }
