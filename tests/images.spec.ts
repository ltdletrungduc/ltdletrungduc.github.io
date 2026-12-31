import { join } from 'node:path'
import { expect, test } from '@playwright/test'
import sharp from 'sharp'
import { projects } from '../src/data/projects.ts'
import { site } from '../src/data/site.ts'
import { pages } from '../src/pages.ts'

test('image sizes in src/data match the real files', async () => {
  const problems: string[] = []
  for (const image of [...projects.map((project) => project.image), site.home.portrait]) {
    const { width, height } = await sharp(join(import.meta.dirname, '..', image.src)).metadata()
    if (width !== image.width || height !== image.height) {
      problems.push(`${image.src} is ${String(width)} × ${String(height)}`)
    }
  }
  expect(problems).toEqual([])
})

test('every highlight lies inside its screenshot', () => {
  const problems = projects.flatMap(({ name, image, highlights }) =>
    highlights
      .filter(
        ({ area }) =>
          area.x < 0 ||
          area.y < 0 ||
          area.width <= 0 ||
          area.height <= 0 ||
          area.x + area.width > image.width ||
          area.y + area.height > image.height,
      )
      .map(({ heading }) => `${name}: "${heading}"`),
  )
  expect(problems).toEqual([])
})

test('visitors never download an original image', async ({ request }) => {
  const problems: string[] = []
  for (const { url } of pages) {
    const source = await (await request.get(url)).text()
    for (const [tag] of source.matchAll(/<img\b[^>]*>/g)) {
      if (/\.(png|jpe?g)\b/.test(tag) || !tag.includes('srcset=')) problems.push(`${url}: ${tag}`)
    }
  }
  expect(problems).toEqual([])
})
