import { projects } from './data/projects.ts'
import { site } from './data/site.ts'
import { caseStudy, caseStudyFooter } from './templates/case-study.ts'
import { home, homeFooter } from './templates/home.ts'
import { layout, type Content, type Meta } from './templates/layout.ts'
import { notFound } from './templates/not-found.ts'

export interface Page {
  /** The public address. */
  url: string
  /** The file it becomes inside dist/. */
  file: string
  html: string
}

function page(url: string, meta: Meta, content: Content): Page {
  const file = url.endsWith('/') ? `${url.slice(1)}index.html` : url.slice(1)
  return { url, file, html: layout(meta, content) }
}

function firstSentence(text: string): string {
  return /^.*?[.!?](?=\s|$)/.exec(text)?.[0] ?? text
}

export const pages: readonly Page[] = [
  page('/', site.home, { main: home(projects), footer: homeFooter(), opening: true }),
  ...projects.map((project, index) =>
    page(
      `/projects/${project.slug}/`,
      {
        title: `${project.name}, a project by ${site.name}`,
        description: firstSentence(project.problem),
      },
      {
        // The last project leads back to the first.
        main: caseStudy(project, projects[index + 1] ?? projects[0] ?? project),
        footer: caseStudyFooter(),
      },
    ),
  ),
  page(
    '/404.html',
    { title: site.notFound.title, description: site.notFound.headline },
    { main: notFound() },
  ),
]
