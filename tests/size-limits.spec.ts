import { gzipSync } from 'node:zlib'
import { expect, test } from '@playwright/test'

const maxScripts = 100_000
const maxTotal = 1_000_000

// Sharp screens download the largest images, so measure the worst case.
test.use({ deviceScaleFactor: 2 })

test('the first load of the home page stays small', async ({ page }) => {
  const sizes: { file: string; type: string; bytes: number }[] = []
  const reading: Promise<void>[] = []

  page.on('response', (response) => {
    const read = async () => {
      const body = await response.body()
      const type = response.request().resourceType()
      // GitHub Pages compresses text. Images and fonts are compressed already.
      const isText = ['document', 'stylesheet', 'script', 'fetch', 'xhr'].includes(type)
      sizes.push({
        file: new URL(response.url()).pathname,
        type,
        bytes: isText ? gzipSync(body).length : body.length,
      })
    }
    reading.push(read())
  })
  await page.goto('/', { waitUntil: 'networkidle' })
  await Promise.all(reading)

  const add = (list: typeof sizes) => list.reduce((sum, { bytes }) => sum + bytes, 0)
  const scripts = add(sizes.filter(({ type }) => type === 'script'))
  const total = add(sizes)
  console.log(`Home page: ${kilobytes(scripts)} of JavaScript, ${kilobytes(total)} in total`)

  expect(scripts, 'the main script was measured').toBeGreaterThan(0)
  expect(scripts, 'compressed JavaScript, in bytes').toBeLessThanOrEqual(maxScripts)
  expect(total, `everything, in bytes: ${JSON.stringify(sizes)}`).toBeLessThanOrEqual(maxTotal)
})

function kilobytes(bytes: number): string {
  return `${(bytes / 1000).toFixed(1)} KB`
}
