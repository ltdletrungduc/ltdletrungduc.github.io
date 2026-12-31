import { site } from '../data/site.ts'
import { html, type Html } from './html.ts'

/** The home page's opening shows the name itself, so its header has no logo. */
export function header(onOpening: boolean): Html {
  return html`<header class="site-header ${onOpening && 'site-header-on-opening'}">
    ${!onOpening && html`<a class="site-logo" href="/">${site.name}</a>`}
    <p class="site-role">${site.role}</p>
    <nav class="site-menu-area" aria-label="${site.menuLabel}">
      <ul class="site-menu">
        ${site.menu.map(
          (item) => html`<li><a class="site-menu-link" href="${item.href}">${item.label}</a></li>`,
        )}
      </ul>
    </nav>
  </header>`
}
