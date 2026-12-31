import type { Project } from '../data/projects.ts'
import { site } from '../data/site.ts'
import { html, type Html } from './html.ts'

/** The link to the live site, or plain text while there is nothing to visit. */
export function visitLink(project: Project, className = ''): Html {
  return project.liveUrl && !project.placeholder
    ? html`<a class="${className}" href="${project.liveUrl}">${site.project.visit}</a>`
    : html`<span class="coming-later">${site.project.comingLater}</span>`
}
