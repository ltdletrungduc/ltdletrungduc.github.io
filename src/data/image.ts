/** An original image. The build makes the smaller versions that visitors download. */
export interface Image {
  src: string
  /** The size of the original, in pixels. */
  width: number
  height: number
  description: string
}
