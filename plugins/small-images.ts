import { createHash } from 'node:crypto'
import { mkdir, readFile, rename, stat } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'
import type { Plugin } from 'vite'

const widths = [480, 800, 1200, 1600, 2400, 3200]
const quality = 80
const folder = 'node_modules/.cache/small-images'

const originals = /<img\b[^>]*?\bsrc="(\/src\/images\/[^"]+\.(?:png|jpe?g))"[^>]*>/g

/**
 * Replaces every original image on a page with smaller WebP versions, so visitors
 * never download the original. The browser picks one using the `sizes` attribute.
 */
export function smallImages(root: string): Plugin {
  const finished = new Map<string, Promise<string>>()

  /** Returns the new `src` and `srcset` for one original. */
  async function shrink(original: string): Promise<string> {
    const source = await readFile(join(root, original))
    const { width: fullWidth } = await sharp(source).metadata()
    const name = createHash('sha256').update(source).update(String(quality)).digest('hex')
    const used = widths.filter((width) => width <= fullWidth)
    if (used.length === 0) used.push(fullWidth)

    await mkdir(join(root, folder), { recursive: true })
    const files = await Promise.all(
      used.map(async (width) => {
        const file = `/${folder}/${name.slice(0, 16)}-${String(width)}.webp`
        const path = join(root, file)
        const exists = await stat(path).then(
          () => true,
          () => false,
        )
        if (!exists) {
          // Written under another name first, so a stopped build leaves no half image.
          const unfinished = `${path}.${String(process.pid)}`
          await sharp(source).resize(width).webp({ quality }).toFile(unfinished)
          await rename(unfinished, path)
        }
        return { file, width }
      }),
    )
    const fallback = files.find(({ width }) => width >= 1200) ?? files.at(-1)
    const srcset = files.map(({ file, width }) => `${file} ${String(width)}w`).join(', ')
    return `src="${fallback?.file ?? original}" srcset="${srcset}"`
  }

  return {
    name: 'small-images',
    transformIndexHtml: {
      order: 'pre', // before Vite looks for the files a page uses
      async handler(page) {
        let result = page
        for (const [tag, original] of page.matchAll(originals)) {
          if (!original) continue
          const attributes = finished.get(original) ?? shrink(original)
          finished.set(original, attributes)
          result = result.replace(tag, tag.replace(`src="${original}"`, await attributes))
        }
        return result
      },
    },
  }
}
