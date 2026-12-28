/** All wording that does not belong to one project. */
export const site = {
  name: 'Duc Le',
  role: 'Web developer',

  /**
   * Keep this false while any mock text or placeholder project remains.
   * `npm run check` fails if it is switched on too early.
   */
  allowSearchEngines: false as boolean,

  menuLabel: 'Main',
  menu: [
    { label: 'Work', href: '/#work' },
    { label: 'About', href: '/#about' },
    { label: 'Contact', href: '/#contact' },
  ],

  home: {
    title: 'Duc Le, web developer',
    description:
      'Duc Le is a web developer who builds fast, animated websites, from landing pages and WordPress to SvelteKit apps.',
    workHeadline: 'Work',
    aboutHeadline: "Hello, I'm Duc",
    contactHeadline: 'Contact',
  },

  caseStudy: {
    placeholderTag: 'Placeholder project',
  },

  notFound: {
    title: 'Page not found, Duc Le',
    headline: "This page doesn't exist",
    homeLink: 'Go to the home page',
  },
} as const
