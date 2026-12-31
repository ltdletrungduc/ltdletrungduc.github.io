import type { Image } from '../data/image.ts'
import { html, type Html } from './html.ts'

interface Options {
  className: string
  /** How wide it is shown, so the browser can pick the smallest file that fits. */
  sizes: string
  description?: string
  /** Set for a picture that is on screen as soon as the page opens. */
  first?: boolean
}

/** An image. plugins/small-images.ts swaps the original for smaller versions. */
export function picture(image: Image, options: Options): Html {
  return html`<img
    class="${options.className}"
    src="${image.src}"
    sizes="${options.sizes}"
    width="${image.width}"
    height="${image.height}"
    alt="${options.description ?? image.description}"
    loading="${options.first ? 'eager' : 'lazy'}"
  />`
}
