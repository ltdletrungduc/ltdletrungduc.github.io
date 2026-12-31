import { defineConfig } from 'vite'
import { smallImages } from './plugins/small-images.ts'
import { staticPages } from './plugins/static-pages.ts'
import { pages } from './src/pages.ts'

export default defineConfig({
  base: '/',
  plugins: [staticPages(import.meta.dirname, pages), smallImages(import.meta.dirname)],
  // Keep every image a real file, so the browser tests can request each one.
  build: { assetsInlineLimit: 0 },
})
