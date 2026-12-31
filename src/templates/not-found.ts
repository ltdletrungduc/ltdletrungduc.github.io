import { site } from '../data/site.ts'
import { html, type Html } from './html.ts'

export function notFound(): Html {
  return html`<div class="not-found">
    <h1 class="not-found-headline">${site.notFound.headline}</h1>
    <a class="button" href="/">${site.notFound.homeLink}</a>
  </div>`
}
