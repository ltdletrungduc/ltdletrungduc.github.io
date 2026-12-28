# Rules for working on this site

Static portfolio site: Vite, strict TypeScript, SCSS. "Checked" means `npm run check` fails when the rule is broken.

## Words

- **Portfolio**: this website.
- **Showcase**: a separate small website, with its own repository and address, built to demonstrate skill.
- **Case Study**: the page here that explains one piece of work and links to it.

## Working here

1. Never commit to `main`: it is the live site. Ask Duc before every commit, push, and change to a GitHub setting.
2. Ask Duc before adding a library.
3. Run `npm run check` before saying something is finished. If it asks for browsers, ask Duc before downloading them.
4. `npm run check:site` tests the built site in `dist/`, so run `npm run build` before using it alone.

## Pages and wording

5. Every page is listed in `src/pages.ts`. Templates are in `src/templates/`; there are no HTML files.
6. Wording lives in `src/data/`, never in a template.
7. Links between pages end with a slash. (Checked)
8. Use real links and buttons, one `h1` per page, and a description on every image. (Checked, except links and buttons)
9. Every image has `width` and `height`. (Checked)
10. Search engines are controlled only by `allowSearchEngines` in `src/data/site.ts`. Leave it `false` while any mock text or placeholder remains. (Checked) Do not also block them in `robots.txt`: they could then not read the `noindex` tag.

## Styles

```
src/styles/
  main.scss      loads everything, in this order
  base/          reset, variables, fonts, mixins, typography
  layout/        header, footer
  components/    one file per reusable part
  pages/         one file per page or home section
```

11. Class names look like `project-card-title`: lowercase words, single hyphens. (Checked)
12. Write the full class name, never `&-title`. (Checked)
13. State classes start with `is-`.
14. Nest at most 3 levels. Screen sizes and states such as `:hover` do not count. (Checked)
15. No styling by ID and no `!important`. (Checked) The one exception is turning motion off in the calm version: add a `stylelint-disable-next-line` comment that says why.
16. Colours, spacing and type sizes come from shared variables. (Checked for colours)
17. Write phone styles first, then `@include from(tablet)` and `@include from(desktop)`.
18. Use `@use`, not `@import`. (Checked)
19. The reset removes default margins, so parts that look like plain HTML set their own.

## Motion

20. One file per effect in `src/scripts/motion/`, attached through `data-motion`, never through a style class. Shared speeds and easing live in one file.
21. Animate only position, scale, rotation, opacity and clipping. Never width, height or margins.
22. Every effect has a calm version for visitors who ask for less motion. Start from `prefersCalm()`. (Checked)
23. Never hide text in a way that needs JavaScript to show it again. (Checked)

## TypeScript

24. Strict mode, no `any`. (Checked)
25. File names are lowercase words with hyphens. (Checked)
