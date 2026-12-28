import { projects } from './data/projects.ts'
import { site } from './data/site.ts'
import { caseStudy } from './templates/case-study.ts'
import { home } from './templates/home.ts'
import type { Html } from './templates/html.ts'
import { layout } from './templates/layout.ts'
import { notFound } from './templates/not-found.ts'

export interface Page {
  /** The public address. */
  url: string
  /** The file it becomes inside dist/. */
  file: string
  html: string
}

function page(url: string, title: string, description: string, content: Html): Page {
  const file = url.endsWith('/') ? `${url.slice(1)}index.html` : url.slice(1)
  return { url, file, html: layout({ title, description }, content) }
}

export const pages: readonly Page[] = [
  page('/', site.home.title, site.home.description, home(projects)),
  ...projects.map((project) =>
    page(
      `/projects/${project.slug}/`,
      `${project.name}, a project by ${site.name}`,
      project.problem,
      caseStudy(project),
    ),
  ),
  page('/404.html', site.notFound.title, site.notFound.headline, notFound()),
]
