# Duc Le, web developer

The source of my portfolio, [ltdletrungduc.github.io](https://ltdletrungduc.github.io/): a one-page site plus one page per project.

Built with TypeScript, SCSS and Vite as plain static HTML. It stays readable without JavaScript.

## Run it

You need Node 22 (22.18 or newer).

```bash
npm install
npm run dev
```

## Check it

The browser tests need their browsers once:

```bash
npx playwright install chromium firefox webkit
```

Then one command checks formatting, code, styles, types, the build, page size, links, images and accessibility:

```bash
npm run check
```

## Find your way around

| Folder           | What is in it                                          |
| ---------------- | ------------------------------------------------------ |
| `src/pages.ts`   | The list of every page                                 |
| `src/data/`      | All wording and projects                               |
| `src/templates/` | The HTML of each kind of page                          |
| `src/images/`    | Original screenshots and the portrait                  |
| `src/styles/`    | SCSS                                                   |
| `src/scripts/`   | Browser code, with one file per motion effect          |
| `plugins/`       | Turns the list into pages, and shrinks images          |
| `tests/`         | Browser tests, size limits, image and mock text guards |

Pull requests run the same checks in Chrome. Merging to `main` publishes the site if they all pass.

The rules for changing the code are in [AGENTS.md](AGENTS.md).
