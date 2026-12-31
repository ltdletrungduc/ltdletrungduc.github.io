# AGENTS.md

Static portfolio site: Vite, strict TypeScript, SCSS. "(Checked)" after a rule means `npm run check` fails when it is broken.

The words used here:

- **Portfolio**: this website.
- **Showcase**: a separate small website, with its own repository and address, built to demonstrate skill.
- **Case Study**: the page here that explains one piece of work and links to it.

## Commands

- Install: `npm ci`
- Develop: `npm run dev`
- Lint: `npm run check:scripts` and `npm run check:styles`
- Types: `npm run check:types`
- Test: `npm run build`, then `npm run check:site`
- Fix formatting: `npm run format`
- All checks in one go, build included: `npm run check`

## Boundaries

**Always**

- Run `npm run check` before saying a task is done. It runs the lints, the types, the build and the tests.

**Ask Duc first**

- Adding or upgrading a dependency.
- Adding or changing a database, or anything else that stores data. The site has none today.
- Downloading the Playwright browsers.
- Changing `.github/workflows/` or a GitHub setting.
- Every commit, push and merge.

**Never**

- Commit secrets: passwords, tokens, keys or `.env` files. This repository is public, and so is its history.
- Commit to `main` or force-push it. It is the live site.

## Git workflow

- Branch from `main`, and return to it only through a pull request. One change per pull request.
- Title commits and pull requests with what they do, as an instruction: `Run the GitHub checks on Ubuntu 24.04`.
- GitHub runs `npm run check` on every pull request, in Chrome only. Merging to `main` publishes the site, so merge only when it is green.

## Testing

- The tests in `tests/` open the built site in `dist/`, not the source. Build again after every change, or they test the old site.
- For a quick run in one browser: `npm run build && npx playwright test --project=chrome`. The full check also uses Firefox and Safari's engine.
- `pages.spec.ts` tests every page in `src/pages.ts`, so a new page is covered as soon as it is listed.
- `size-limits.spec.ts` limits the first load of the home page to 100 KB of JavaScript and 1 MB in total, as downloaded.
- When a check fails, fix the site. Changing a test, a limit or a lint rule to make it pass is Duc's decision.
- Prove a new check by breaking its rule on purpose, seeing it fail, then undoing the mistake.

## Structure

```
src/
  pages.ts         the list of every page
  data/            all wording and projects
  templates/       the HTML of each kind of page
  images/          original pictures, by project
  scripts/motion/  one file per motion effect
  styles/
    main.scss      loads everything, in this order
    base/          reset, variables, fonts, mixins, typography
    layout/        header, footer
    components/    one file per reusable part
    pages/         one file per page or home section
plugins/           turns src/pages.ts into HTML files, and shrinks images
tests/             browser tests, size limits, image and mock text guards
dist/              the built site: never edit it
```

## Code style

### TypeScript

- Strict mode, no `any`. (Checked)
- File names are lowercase words with hyphens. (Checked)

### Pages and wording

- Add a page by listing it in `src/pages.ts`. There are no HTML files.
- Wording lives in `src/data/`, never in a template.
- Links between pages end with a slash. (Checked)
- Use real links and buttons, one `h1` per page, and a description on every image. (Checked, except links and buttons)
- Show images with `picture()` from `src/templates/picture.ts`. It adds `width` and `height`, and the build swaps the original for smaller files. (Checked)
- Highlight areas in `src/data/projects.ts` are in pixels of the original screenshot, and lie inside it. (Checked)
- Search engines are controlled only by `allowSearchEngines` in `src/data/site.ts`. Leave it `false` while any mock text or placeholder remains. (Checked) Do not also block them in `robots.txt`: they could then not read the `noindex` tag.

### Styles

- Class names look like `project-card-title`: lowercase words, single hyphens. (Checked)
- Write the full class name, never `&-title`. (Checked)
- State classes start with `is-`.
- Nest at most 3 levels. Screen sizes and states such as `:hover` do not count. (Checked)
- No styling by ID and no `!important`. (Checked) The one exception is turning motion off in the calm version: add a `stylelint-disable-next-line` comment that says why.
- Colours, spacing and type sizes come from shared variables in `base/`. (Checked for colours)
- Write phone styles first, then `@include from(tablet)` and `@include from(desktop)`.
- Use `@use`, not `@import`. (Checked)
- The reset removes default margins, so parts that look like plain HTML set their own.

### Motion

- Attach each effect through `data-motion`, never through a style class. Shared speeds and easing live in one file.
- Animate only position, scale, rotation, opacity and clipping. Never width, height or margins.
- Every effect has a calm version for visitors who ask for less motion. Start from `prefersCalm()`. (Checked)
- Never hide text in a way that needs JavaScript to show it again. (Checked)
