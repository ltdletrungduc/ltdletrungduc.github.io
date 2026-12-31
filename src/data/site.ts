import type { Image } from './image.ts'

/** All wording that does not belong to one project. */
export const site = {
  name: 'Duc Le',
  role: 'Web developer',

  /**
   * Keep this false while any mock text or placeholder project remains.
   * `npm run check` fails if it is switched on too early.
   */
  allowSearchEngines: false as boolean,

  email: 'ltdletrungduc@gmail.com',
  gitHub: { label: 'GitHub', url: 'https://github.com/ltdletrungduc' },

  menuLabel: 'Main',
  menu: [
    { label: 'Work', href: '/#work' },
    { label: 'About', href: '/#about' },
    { label: 'Contact', href: '/#contact' },
  ],

  /** Shown with a project wherever it appears. */
  project: {
    visit: 'Visit site',
    comingLater: 'Live site coming later',
    code: 'See the code',
    placeholder: 'Placeholder',
  },

  home: {
    title: 'Duc Le, web developer',
    description:
      'Duc Le is a web developer who builds fast, animated websites, from landing pages and WordPress to SvelteKit apps.',
    introduction:
      'I build fast, animated websites, from landing pages and WordPress to SvelteKit apps.',
    workLabel: 'Work',

    skillsHeadline: 'What I work with',
    skills: [
      {
        name: 'Landing pages',
        tools: ['HTML', 'SCSS', 'JavaScript', 'PHP', 'GSAP', 'Three.js', 'Anime.js'],
      },
      { name: 'WordPress sites', tools: ['PHP', 'themes', 'plugins'] },
      { name: 'Web apps', tools: ['SvelteKit', 'TypeScript', 'Firebase', 'Appwrite', 'Sentry'] },
      { name: 'Putting it live', tools: ['Docker', 'CI/CD', 'cPanel'] },
    ],

    aboutHeadline: 'Hello, I’m Duc',
    about: [
      'Mock text. First paragraph: how I got into web development, and the kind of work I enjoy most.',
      'Mock text. Second paragraph: one thing I do outside work, where I’m based, and the roles or projects I’m open to.',
    ],
    portrait: {
      src: '/src/images/portrait.jpg',
      width: 1200,
      height: 1500,
      description: 'Placeholder drawing of a person',
    } satisfies Image,

    contactHeadline: 'Contact',
    contactLine: 'Have a role or a project in mind? I read every email.',
    contactButton: 'Email me',
    footerLine: 'Duc Le, web developer',
  },

  caseStudy: {
    placeholderTag: 'Placeholder project',
    role: 'My role',
    type: 'Type',
    tech: 'Built with',
    closeUp: 'close-up of the screenshot',
    next: 'Next project',
    footerLine: 'Have a role or a project in mind?',
  },

  notFound: {
    title: 'Page not found, Duc Le',
    headline: 'This page doesn’t exist',
    homeLink: 'Go to the home page',
  },
} as const
