import type { Project } from '../data/projects.ts'
import { site } from '../data/site.ts'
import { html, type Html } from './html.ts'

export function caseStudy(project: Project): Html {
  const { image } = project
  return html`
    <h1>${project.name}</h1>
    ${project.placeholder && html`<p>${site.caseStudy.placeholderTag}</p>`}
    <p>${project.problem}</p>
    <img
      src="${image.src}"
      width="${image.width}"
      height="${image.height}"
      alt="${image.description}"
    />
  `
}
