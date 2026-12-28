import { prefersCalm } from './motion/prefers-calm.ts'

// Tells styles and tests which version of the site is running. Without
// JavaScript neither class is set, and the finished design shows.
document.documentElement.classList.add(prefersCalm() ? 'is-calm' : 'is-animated')
