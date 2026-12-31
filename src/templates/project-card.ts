import type { Project } from '../data/projects.ts'
import { site } from '../data/site.ts'
import { html, type Html } from './html.ts'
import { picture } from './picture.ts'
import { visitLink } from './visit-link.ts'

export function projectCard(project: Project): Html {
  const facts = [project.type, project.tech.join(', ')]
  if (project.placeholder) facts.push(site.project.placeholder)

  return html`<li class="project-card">
    <div class="project-card-view">
      ${picture(project.image, {
        className: 'project-card-image',
        sizes: '(width >= 47.5rem) 50vw, 100vw',
      })}
    </div>
    <div class="project-card-caption">
      <h2 class="project-card-name">
        <a class="project-card-link" href="/projects/${project.slug}/">${project.name}</a>
      </h2>
      <p class="project-card-facts">${facts.join('. ')}</p>
      <p class="project-card-visit">${visitLink(project)}</p>
    </div>
  </li>`
}
