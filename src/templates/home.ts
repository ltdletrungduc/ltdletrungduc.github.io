import type { Project } from '../data/projects.ts'
import { site } from '../data/site.ts'
import { html, type Html } from './html.ts'

export function home(projects: readonly Project[]): Html {
  return html`
    <h1>${site.name}</h1>
    <section id="work">
      <h2>${site.home.workHeadline}</h2>
      <ul>
        ${projects.map(
          (project) => html`<li><a href="/projects/${project.slug}/">${project.name}</a></li>`,
        )}
      </ul>
    </section>
    <section id="about">
      <h2>${site.home.aboutHeadline}</h2>
    </section>
    <section id="contact">
      <h2>${site.home.contactHeadline}</h2>
    </section>
  `
}
