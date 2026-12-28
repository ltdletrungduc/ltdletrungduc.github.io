import { resolve } from 'node:path'
import type { Connect, Plugin } from 'vite'
import type { Page } from '../src/pages.ts'

type AsyncMiddleware = (...args: Parameters<Connect.NextHandleFunction>) => Promise<void>

/** Turns the list in src/pages.ts into real HTML files, with no HTML file per page. */
export function staticPages(root: string, pages: readonly Page[]): Plugin {
  const toId = (page: Page) => resolve(root, page.file).replaceAll('\\', '/')
  const byId = new Map(pages.map((page) => [toId(page), page]))
  const byUrl = new Map(pages.map((page) => [page.url, page]))
  if (byUrl.size !== pages.length) throw new Error('static-pages: duplicate page URL')

  return {
    name: 'static-pages',
    enforce: 'pre',
    config: () => ({
      appType: 'mpa', // no single-page fallback, so unknown URLs are real 404s
      input: [...byId.keys()],
      // Vite's dependency scan skips virtual HTML, so point it at the script.
      optimizeDeps: { entries: ['src/scripts/main.ts'] },
    }),

    // Build: hand Vite HTML entries that do not exist on disk.
    resolveId(source) {
      const id = source.replaceAll('\\', '/')
      return byId.has(id) ? id : undefined
    },
    load(id) {
      return byId.get(id)?.html
    },

    // Dev: serve the same pages, copying GitHub Pages' URL behaviour.
    configureServer(server) {
      const respond: AsyncMiddleware = async (req, res, next) => {
        if (!req.headers.accept?.includes('text/html')) {
          next()
          return
        }
        const { pathname, search } = new URL(req.originalUrl ?? '/', 'http://localhost')
        const url = pathname.replace(/\/index\.html$/, '/')

        if (!byUrl.has(url) && byUrl.has(`${url}/`)) {
          res.writeHead(301, { Location: `${url}/${search}` }).end()
          return
        }
        const page = byUrl.get(url) ?? byUrl.get('/404.html')
        if (!page) {
          next()
          return
        }
        const body = await server.transformIndexHtml(`/${page.file}`, page.html, req.originalUrl)
        res.statusCode = byUrl.has(url) ? 200 : 404
        res.setHeader('Content-Type', 'text/html')
        res.end(body)
      }

      return () => {
        server.middlewares.use((req, res, next) => {
          respond(req, res, next).catch(next)
        })
      }
    },
  }
}
