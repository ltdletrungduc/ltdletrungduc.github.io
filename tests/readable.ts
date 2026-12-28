import type { Page } from '@playwright/test'

/**
 * Lists every piece of text a visitor cannot see: hidden, see-through, cut off,
 * off the screen or covered by something else. An empty list means all is readable.
 */
export function unreadableText(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const problems: string[] = []
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)

    while (walker.nextNode()) {
      const text = walker.currentNode.textContent?.trim()
      const element = walker.currentNode.parentElement
      if (!text || !element || element.closest('script, style, noscript, template')) continue

      const report = (reason: string) => problems.push(`${reason}: "${text.slice(0, 60)}"`)

      if (!element.checkVisibility({ visibilityProperty: true })) {
        report('hidden')
        continue
      }

      let opacity = 1
      for (let e: Element | null = element; e; e = e.parentElement) {
        opacity *= Number(getComputedStyle(e).opacity)
      }
      if (opacity < 0.5 || /^rgba\(.*, 0\)$|\/ 0\)$/.test(getComputedStyle(element).color)) {
        report('see-through')
        continue
      }

      // What is really drawn at the middle of the first line of this text?
      element.scrollIntoView({ block: 'center', behavior: 'instant' })
      const range = document.createRange()
      range.selectNodeContents(walker.currentNode)
      const box = Array.from(range.getClientRects()).find((r) => r.width > 0 && r.height > 0)
      const shown =
        box && document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2)
      if (!shown || !element.contains(shown)) report('cut off or covered')
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
    return problems
  })
}
