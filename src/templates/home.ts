import type { Project } from '../data/projects.ts'
import { site } from '../data/site.ts'
import { contactLinks } from './contact-links.ts'
import { html, type Html } from './html.ts'
import { picture } from './picture.ts'
import { projectCard } from './project-card.ts'

const text = site.home

export function home(projects: readonly Project[]): Html {
  return html`
    <div class="opening">
      <h1 class="opening-name">
        ${site.name.split(' ').map((word) => html`<span class="opening-word">${word}</span> `)}
      </h1>
    </div>
    <p class="introduction">${text.introduction}</p>

    <section id="work" aria-label="${text.workLabel}">
      <ul class="projects">
        ${projects.slice(0, 4).map(projectCard)}
      </ul>
    </section>

    <section class="skills">
      <h2 class="section-headline">${text.skillsHeadline}</h2>
      <ul class="skills-list">
        ${text.skills.map(
          (skill) =>
            html`<li>
              <h3 class="small-headline">${skill.name}</h3>
              <p class="skills-tools">${skill.tools.join(', ')}</p>
            </li>`,
        )}
      </ul>
    </section>

    <section class="about" id="about">
      <div>
        <h2 class="section-headline">${text.aboutHeadline}</h2>
        ${text.about.map((paragraph) => html`<p class="about-text">${paragraph}</p>`)}
      </div>
      ${picture(text.portrait, {
        className: 'about-portrait',
        sizes: '(width >= 47.5rem) 38vw, 100vw',
      })}
    </section>

    <section class="contact plain-page" id="contact">
      <h2 class="plain-page-headline">${text.contactHeadline}</h2>
      <p>${text.contactLine}</p>
      <a class="contact-button button button-large" href="mailto:${site.email}"
        >${text.contactButton}</a
      >
      ${contactLinks()}
    </section>
  `
}

export function homeFooter(): Html {
  return html`
    <hr />
    <p>${text.footerLine}</p>
  `
}
