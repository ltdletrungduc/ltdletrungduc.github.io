import { site } from '../data/site.ts'
import { html, type Html } from './html.ts'

export function notFound(): Html {
  return html`
    <h1>${site.notFound.headline}</h1>
    <p><a href="/">${site.notFound.homeLink}</a></p>
  `
}
