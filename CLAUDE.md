# CLAUDE.md

Personal links page in Hebrew (`lang="he"`, `dir="rtl"`).

## Rules

- **Plain files only**: HTML, CSS and vanilla JavaScript (ES modules). No framework, no build step, no new npm packages. `serve` (devDependency) is only for `npm start`.
- **Relative paths only**: the site is published under a sub-path on GitHub Pages. Use `./style.css` and `./src/app.js`, never paths that start with `/`.
- **Data only through `getLinks()`**: code reads links only by calling the async `getLinks()` from `src/data/links.js`. Never import `mockLinks` elsewhere. The data is mock data for now; later `getLinks()` will fetch from a server backed by a database.
- **Styles**: all styles go in `style.css`. The main color is the `--accent` variable. Keep both the light and the dark (`[data-theme="dark"]`) themes working.
- **Mobile**: at a width of 360px the page must not scroll sideways. Long text such as a URL must wrap.
- Keep the visible "נתוני דמה" label next to the title while the data is mock data.
- Build DOM from data with `textContent` and `createElement`, not `innerHTML`.

## Files

- `index.html`: markup; loads `./src/app.js` as a module.
- `style.css`: all styles.
- `src/app.js`: rendering, search, category filters, copy button, dark mode (stored in `localStorage` key `theme`).
- `src/data/links.js`: `mockLinks` + `getLinks()`.

## Run

`npm start`, then open the printed URL.
