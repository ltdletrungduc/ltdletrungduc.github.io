import { expect, test } from '@playwright/test'
import { projects } from '../src/data/projects.ts'
import { site } from '../src/data/site.ts'
import { pages } from '../src/pages.ts'

test('search engines stay out while anything is mock', async ({ request }) => {
  const problems: string[] = []

  for (const { url } of pages) {
    const source = await (await request.get(url)).text()
    const blocked = /<meta name="robots" content="noindex"/.test(source)

    if (!site.allowSearchEngines && !blocked) problems.push(`${url} has no noindex tag`)
    if (site.allowSearchEngines && blocked) problems.push(`${url} still has a noindex tag`)
    if (site.allowSearchEngines && /mock text/i.test(source)) problems.push(`${url} has mock text`)
  }

  if (site.allowSearchEngines) {
    for (const { name, placeholder } of projects) {
      if (placeholder) problems.push(`"${name}" is still a placeholder project`)
    }
    if (/mock text/i.test(JSON.stringify({ site, projects }))) {
      problems.push('src/data still has mock text')
    }
  }
  expect(problems).toEqual([])
})
