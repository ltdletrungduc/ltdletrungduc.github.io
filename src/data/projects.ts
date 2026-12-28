/** A rectangle on the screenshot, in screenshot pixels. */
export interface Area {
  x: number
  y: number
  width: number
  height: number
}

export interface Highlight {
  heading: string
  text: string
  area: Area
}

export interface Project {
  /** The address: /projects/<slug>/ */
  slug: string
  name: string
  type: string
  role: string
  tech: readonly string[]
  problem: string
  /** True until the real project replaces the mock content. */
  placeholder: boolean
  liveUrl?: string
  codeUrl?: string
  image: { src: string; width: number; height: number; description: string }
  highlights: readonly [Highlight, Highlight, Highlight]
}

/** Every project, in display order. */
export const projects: readonly Project[] = [
  {
    slug: 'landing-page',
    name: 'Landing page',
    type: 'Marketing site',
    role: 'Design and build',
    tech: ['SCSS', 'GSAP'],
    problem:
      "Mock text. The problem: who needed this site, and what wasn't working? Then what a good result looked like.",
    placeholder: true,
    image: {
      src: '/src/images/projects/landing-page/screenshot.png',
      width: 3200,
      height: 2000,
      description: 'Placeholder drawing of a landing page with a headline, a button and a circle',
    },
    highlights: [
      {
        heading: 'Headline and message',
        text: 'Mock text. What visitors notice first here, and why it was built this way.',
        area: { x: 200, y: 560, width: 1400, height: 520 },
      },
      {
        heading: 'Main button',
        text: 'Mock text. A decision that made this part easier to use, and what it replaced.',
        area: { x: 200, y: 1240, width: 560, height: 180 },
      },
      {
        heading: 'Moving shape',
        text: 'Mock text. The hardest part to build, and how it was solved.',
        area: { x: 1880, y: 460, width: 1080, height: 1080 },
      },
    ],
  },
]
