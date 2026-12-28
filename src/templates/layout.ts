import { site } from '../data/site.ts'
import { html, type Html } from './html.ts'

export interface Meta {
  title: string
  description: string
}

/** The frame around every page. */
export function layout(meta: Meta, content: Html): string {
  return html`<!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>${meta.title}</title>
        <meta name="description" content="${meta.description}" />
        ${!site.allowSearchEngines && html`<meta name="robots" content="noindex" />`}
        <link rel="icon" href="data:," />
        <link rel="stylesheet" href="/src/styles/main.scss" />
        <script type="module" src="/src/scripts/main.ts"></script>
      </head>
      <body>
        <header>
          <a href="/">${site.name}</a>
          <nav aria-label="${site.menuLabel}">
            <ul>
              ${site.menu.map((item) => html`<li><a href="${item.href}">${item.label}</a></li>`)}
            </ul>
          </nav>
        </header>
        <main>${content}</main>
      </body>
    </html>`.html
}
