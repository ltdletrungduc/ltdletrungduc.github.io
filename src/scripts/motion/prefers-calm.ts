/** True for visitors who ask their device for less motion. Every effect checks this first. */
export function prefersCalm(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
