import type { Highlight, Project } from '../data/projects.ts'
import { site } from '../data/site.ts'
import { closeUp } from './close-up.ts'
import { contactLinks } from './contact-links.ts'
import { html, type Html } from './html.ts'
import { picture } from './picture.ts'
import { visitLink } from './visit-link.ts'

const text = site.caseStudy

export function caseStudy(project: Project, next: Project): Html {
  return html`
    <div class="case-study-top">
      <div class="case-study-title">
        ${project.placeholder && html`<p class="placeholder-tag">${text.placeholderTag}</p>`}
        <h1 class="case-study-name">${project.name}</h1>
      </div>
      <dl class="case-study-facts">
        ${fact(text.role, project.role)} ${fact(text.type, project.type)}
        ${fact(text.tech, project.tech.join(', '))}
      </dl>
    </div>

    <div class="inspect">
      <div class="inspect-step">
        <div class="inspect-text">
          <p class="inspect-problem">${project.problem}</p>
          <p class="inspect-links">
            ${visitLink(project, 'button')}
            ${
              !project.placeholder &&
              project.codeUrl &&
              html`<a href="${project.codeUrl}">${site.project.code}</a>`
            }
          </p>
        </div>
        <div class="inspector-view">
          ${picture(project.image, {
            className: 'inspector-image',
            sizes: '(width >= 47.5rem) 64vw, 100vw',
            first: true,
          })}
        </div>
      </div>
      ${project.highlights.map((highlight) => highlightStep(project, highlight))}
    </div>

    <a class="next-project" href="/projects/${next.slug}/">
      <div>
        <p>${text.next}</p>
        <h2 class="next-project-name">${next.name}</h2>
      </div>
      ${picture(next.image, {
        className: 'next-project-image',
        sizes: '(width >= 47.5rem) 24vw, 9rem',
      })}
    </a>
  `
}

export function caseStudyFooter(): Html {
  return html`
    <p>${text.footerLine}</p>
    ${contactLinks()}
  `
}

function fact(name: string, value: string): Html {
  return html`<div>
    <dt>${name}</dt>
    <dd>${value}</dd>
  </div>`
}

function highlightStep({ image }: Project, { heading, text: explanation, area }: Highlight): Html {
  const { zoom, style } = closeUp(area, image)
  const wide = Math.round(64 * zoom)
  const narrow = Math.round(100 * zoom)

  return html`<section class="inspect-step">
    <div class="inspect-text">
      <h2 class="inspect-headline">${heading}</h2>
      <p class="inspect-explanation">${explanation}</p>
    </div>
    <div class="inspector-view" style="${style}">
      ${picture(image, {
        className: 'inspector-image',
        sizes: `(width >= 47.5rem) ${String(wide)}vw, ${String(narrow)}vw`,
        description: `${heading}, ${text.closeUp}`,
      })}
      <div class="inspector-box"></div>
    </div>
  </section>`
}
