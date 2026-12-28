import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { pages } from '../src/pages.ts'
import { unreadableText } from './readable.ts'

/** Collects everything that goes wrong while a page is open. */
function watchForErrors(page: Page): string[] {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(`script error: ${error.message}`))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console error: ${message.text()}`)
  })
  page.on('requestfailed', (request) => errors.push(`failed request: ${request.url()}`))
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(`${String(response.status())}: ${response.url()}`)
  })
  return errors
}

/** Position and opacity of every element, to notice anything that moves. */
function snapshot(page: Page): Promise<string[]> {
  return page.evaluate(() =>
    Array.from(document.body.querySelectorAll('*'), (element) => {
      const { x, y, width, height } = element.getBoundingClientRect()
      const place = [x, y, width, height].map(Math.round).join(' ')
      return `${element.tagName} ${place} opacity ${getComputedStyle(element).opacity}`
    }),
  )
}

for (const { url } of pages) {
  test.describe(url, () => {
    test('1. loads without errors', async ({ page }) => {
      const errors = watchForErrors(page)
      const response = await page.goto(url, { waitUntil: 'networkidle' })
      expect(response?.status()).toBe(200)
      // Proves the main script ran to its end.
      await expect(page.locator('html')).toHaveClass(/is-animated/)
      expect(errors).toEqual([])
    })

    test('2. every link and image exists', async ({ page, request }) => {
      await page.goto(url)
      const problems: string[] = []

      // Ask for each file directly: a page can look fine while a file is missing.
      const images = await page.locator('img, source').evaluateAll((elements) =>
        elements.flatMap((element) => {
          const srcset = element.getAttribute('srcset') ?? ''
          const files = srcset.split(',').map((part) => part.trim().split(/\s+/)[0] ?? '')
          return [element.getAttribute('src') ?? '', ...files].filter(Boolean)
        }),
      )
      for (const file of new Set(images)) {
        const response = await request.get(file)
        const type = response.headers()['content-type'] ?? ''
        if (!response.ok() || !type.startsWith('image/')) problems.push(`missing image: ${file}`)
      }

      const unsized = await page
        .locator('img:not([width][height])')
        .evaluateAll((all) => all.map((image) => image.getAttribute('src') ?? 'no src'))
      problems.push(...unsized.map((file) => `image without width and height: ${file}`))

      const links = await page
        .locator('a')
        .evaluateAll((all) => all.map((link) => link.getAttribute('href') ?? ''))
      for (const link of new Set(links)) {
        const target = new URL(link, page.url())
        // Other websites and email addresses are not ours to check.
        if (link && target.origin !== new URL(page.url()).origin) continue

        const response = link ? await request.get(target.pathname) : undefined
        if (!response?.ok()) {
          problems.push(`broken link: "${link}"`)
          continue
        }
        const isPage = response.headers()['content-type']?.startsWith('text/html')
        if (isPage && !target.pathname.endsWith('/')) {
          problems.push(`link without a slash at the end: ${link}`)
        }
        if (target.hash) {
          const found = await page.evaluate(
            ([source, id]) =>
              new DOMParser().parseFromString(source, 'text/html').getElementById(id) !== null,
            [await response.text(), decodeURIComponent(target.hash.slice(1))] as const,
          )
          if (!found) problems.push(`link to a missing section: ${link}`)
        }
      }
      expect(problems).toEqual([])
    })

    test('3. is accessible', async ({ page }) => {
      await page.goto(url)
      const { violations } = await new AxeBuilder({ page }).analyze()
      const problems = violations.flatMap((violation) =>
        violation.nodes.map((node) => `${violation.help}: ${node.html}`),
      )
      expect(problems).toEqual([])
      await expect(page.locator('h1'), 'one main heading per page').toHaveCount(1)
    })

    test('4. the calm version works', async ({ page }) => {
      const errors = watchForErrors(page)
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.goto(url, { waitUntil: 'networkidle' })
      await expect(page.locator('html')).toHaveClass(/is-calm/)

      // Nothing moves by itself, at the top of the page or further down.
      for (const place of ['top', 'bottom'] as const) {
        await page.evaluate((where) => {
          window.scrollTo(0, where === 'top' ? 0 : document.body.scrollHeight)
        }, place)
        const before = await snapshot(page)
        await page.waitForTimeout(400)
        expect(await snapshot(page), `something moves at the ${place}`).toEqual(before)
      }
      expect(await unreadableText(page)).toEqual([])
      expect(errors).toEqual([])
    })

    test.describe('without JavaScript', () => {
      test.use({ javaScriptEnabled: false })

      test('5. all text is readable', async ({ page }) => {
        await page.goto(url)
        await expect(page.locator('html'), 'JavaScript is really off').not.toHaveClass(/is-/)
        expect(await unreadableText(page)).toEqual([])
      })
    })

    test.describe('on a phone', () => {
      test.use({ viewport: { width: 360, height: 740 } })

      test('6. nothing scrolls sideways', async ({ page }) => {
        await page.goto(url, { waitUntil: 'networkidle' })
        const tooWide = await page.evaluate(() => {
          const limit = document.documentElement.clientWidth
          if (document.documentElement.scrollWidth <= limit) return []
          return Array.from(document.body.querySelectorAll('*'))
            .filter((element) => element.getBoundingClientRect().right > limit)
            .map((element) => element.outerHTML.slice(0, 100))
        })
        expect(tooWide).toEqual([])
      })
    })
  })
}
