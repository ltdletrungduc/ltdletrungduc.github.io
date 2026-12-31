import { site } from '../data/site.ts'
import { html, type Html } from './html.ts'

/** Email and GitHub, in the plain HTML style. */
export function contactLinks(): Html {
  return html`
    <p><a class="plain-page-link" href="mailto:${site.email}">${site.email}</a></p>
    <p><a class="plain-page-link" href="${site.gitHub.url}">${site.gitHub.label}</a></p>
  `
}
