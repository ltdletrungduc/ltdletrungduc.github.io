import { site } from '../data/site.ts'
import { header } from './header.ts'
import { html, type Html } from './html.ts'

export interface Meta {
  title: string
  description: string
}

export interface Content {
  main: Html
  footer?: Html
  /** True when the page starts with the black opening, which the header lies on. */
  opening?: boolean
}

// The same two files as src/styles/base/_fonts.scss.
const fonts = [
  'bricolage-grotesque/files/bricolage-grotesque-latin-opsz-normal.woff2',
  'hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2',
]

/** The frame around every page. */
export function layout(meta: Meta, { main, footer, opening = false }: Content): string {
  return html`<!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>${meta.title}</title>
        <meta name="description" content="${meta.description}" />
        ${!site.allowSearchEngines && html`<meta name="robots" content="noindex" />`}
        <link rel="icon" href="data:," />
        ${fonts.map(
          (file) =>
            html`<link
              rel="preload"
              href="/node_modules/@fontsource-variable/${file}"
              as="font"
              type="font/woff2"
              crossorigin
            />`,
        )}
        <link rel="stylesheet" href="/src/styles/main.scss" />
        <script type="module" src="/src/scripts/main.ts"></script>
      </head>
      <body>
        ${header(opening)}
        <main>${main}</main>
        ${footer && html`<footer class="site-footer plain-page">${footer}</footer>`}
      </body>
    </html>`.html
}
