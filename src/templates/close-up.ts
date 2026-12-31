import type { Area } from '../data/projects.ts'

/** Beyond this a 3200 pixel screenshot starts to look soft. */
const maxZoom = 2
/** How much of the view the area may fill. */
const fill = 2 / 3

interface CloseUp {
  zoom: number
  /** CSS variables for components/_inspector-box.scss. */
  style: string
}

/** Works out how to zoom in on one area of a screenshot, without showing past its edges. */
export function closeUp(area: Area, image: { width: number; height: number }): CloseUp {
  const zoom = Math.max(
    1,
    Math.min(maxZoom, (fill * image.width) / area.width, (fill * image.height) / area.height),
  )
  const view = { width: image.width / zoom, height: image.height / zoom }
  const x = keepInside(area.x + area.width / 2 - view.width / 2, image.width - view.width)
  const y = keepInside(area.y + area.height / 2 - view.height / 2, image.height - view.height)

  const variables = {
    '--zoom': zoom.toFixed(4),
    '--shift-x': percent(-x / image.width),
    '--shift-y': percent(-y / image.height),
    '--box-left': percent((area.x - x) / view.width),
    '--box-top': percent((area.y - y) / view.height),
    '--box-right': percent(1 - (area.x + area.width - x) / view.width),
    '--box-bottom': percent(1 - (area.y + area.height - y) / view.height),
  }
  const style = Object.entries(variables).map(([name, value]) => `${name}: ${value}`)
  return { zoom, style: style.join('; ') }
}

function keepInside(position: number, max: number): number {
  return Math.min(Math.max(position, 0), max)
}

function percent(part: number): string {
  return `${(part * 100).toFixed(3)}%`
}
