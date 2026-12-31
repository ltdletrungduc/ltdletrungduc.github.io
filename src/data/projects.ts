import type { Image } from './image.ts'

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
  image: Image
  highlights: readonly [Highlight, Highlight, Highlight]
}

/** Every project, in display order. The home page shows the first four. */
export const projects: readonly Project[] = [
  {
    slug: 'landing-page',
    name: 'Landing page',
    type: 'Marketing site',
    role: 'Design and build',
    tech: ['SCSS', 'GSAP'],
    problem:
      'Mock text. The problem: who needed this site, and what wasn’t working? Then what a good result looked like.',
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
        area: { x: 140, y: 600, width: 1800, height: 540 },
      },
      {
        heading: 'Main button',
        text: 'Mock text. A decision that made this part easier to use, and what it replaced.',
        area: { x: 140, y: 1300, width: 520, height: 160 },
      },
      {
        heading: 'Moving shape',
        text: 'Mock text. The hardest part to build, and how it was solved.',
        area: { x: 2080, y: 620, width: 1000, height: 1000 },
      },
    ],
  },
  {
    slug: 'wordpress-site',
    name: 'WordPress site',
    type: 'Company site',
    role: 'Design and build',
    tech: ['PHP', 'WordPress'],
    problem:
      'Mock text. The problem: who needed this site, and what wasn’t working? Then what a good result looked like.',
    placeholder: true,
    image: {
      src: '/src/images/projects/wordpress-site/screenshot.png',
      width: 3200,
      height: 2000,
      description: 'Placeholder drawing of a company page with a headline above three blocks',
    },
    highlights: [
      {
        heading: 'Editable headline',
        text: 'Mock text. What visitors notice first here, and why it was built this way.',
        area: { x: 1000, y: 400, width: 1200, height: 288 },
      },
      {
        heading: 'Content blocks',
        text: 'Mock text. A decision that made this part easier to use, and what it replaced.',
        area: { x: 140, y: 1080, width: 2920, height: 640 },
      },
      {
        heading: 'Simple menu',
        text: 'Mock text. The hardest part to build, and how it was solved.',
        area: { x: 2580, y: 120, width: 480, height: 68 },
      },
    ],
  },
  {
    slug: 'sveltekit-app',
    name: 'SvelteKit app',
    type: 'Web app',
    role: 'Design and build',
    tech: ['TypeScript', 'Appwrite'],
    problem:
      'Mock text. The problem: who needed this site, and what wasn’t working? Then what a good result looked like.',
    placeholder: true,
    image: {
      src: '/src/images/projects/sveltekit-app/screenshot.png',
      width: 3200,
      height: 2000,
      description: 'Placeholder drawing of an app with a side menu, two cards and a line chart',
    },
    highlights: [
      {
        heading: 'Quick navigation',
        text: 'Mock text. What visitors notice first here, and why it was built this way.',
        area: { x: 0, y: 0, width: 640, height: 2000 },
      },
      {
        heading: 'Overview cards',
        text: 'Mock text. A decision that made this part easier to use, and what it replaced.',
        area: { x: 760, y: 140, width: 2320, height: 760 },
      },
      {
        heading: 'Live chart',
        text: 'Mock text. The hardest part to build, and how it was solved.',
        area: { x: 760, y: 980, width: 2320, height: 720 },
      },
    ],
  },
  {
    slug: '3d-showcase',
    name: '3D showcase',
    type: 'Experiment',
    role: 'Design and build',
    tech: ['Three.js'],
    problem:
      'Mock text. The problem: who needed this site, and what wasn’t working? Then what a good result looked like.',
    placeholder: true,
    image: {
      src: '/src/images/projects/3d-showcase/screenshot.png',
      width: 3200,
      height: 2000,
      description: 'Placeholder drawing of a wire globe on black, with three sliders',
    },
    highlights: [
      {
        heading: 'The whole scene',
        text: 'Mock text. What visitors notice first here, and why it was built this way.',
        area: { x: 880, y: 240, width: 1440, height: 1440 },
      },
      {
        heading: 'Close detail',
        text: 'Mock text. A decision that made this part easier to use, and what it replaced.',
        area: { x: 1240, y: 240, width: 720, height: 480 },
      },
      {
        heading: 'Light controls',
        text: 'Mock text. The hardest part to build, and how it was solved.',
        area: { x: 100, y: 80, width: 600, height: 390 },
      },
    ],
  },
]
