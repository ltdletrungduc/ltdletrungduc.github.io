import { defineConfig } from 'vite'
import { staticPages } from './plugins/static-pages.ts'
import { pages } from './src/pages.ts'

export default defineConfig({
  base: '/',
  plugins: [staticPages(import.meta.dirname, pages)],
  // Keep every image a real file, so the browser tests can request each one.
  build: { assetsInlineLimit: 0 },
})
