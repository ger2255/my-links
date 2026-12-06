# הקישורים שלי

A personal links page in Hebrew (RTL), built with plain HTML, CSS and JavaScript. It has no framework and no build step.

## Running it

```bash
npm install
npm start
```

`npm start` serves the folder with [`serve`](https://www.npmjs.com/package/serve). Open the address it prints, usually `http://localhost:3000`.

You need a server because the page loads ES modules (`<script type="module">`), and browsers do not load those from a `file://` path.

## Structure

```
index.html          the page
style.css           all styles (main color: --accent, light and dark themes)
src/app.js          cards, search, category filters, copy button, dark mode
src/data/links.js   mock data + getLinks()
```

## Data

The links in `src/data/links.js` are **mock data**, and the page shows a "נתוני דמה" label for that reason. The app reads links only through `getLinks()`. Later this function can fetch the links from a server that reads them from a database, and nothing else in the code has to change.

## Publishing

All paths are relative, so the site works on GitHub Pages under a sub-path (`https://<user>.github.io/my-links/`).
