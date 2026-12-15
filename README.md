# Althaf Shaik — Frontend Portfolio

A React and Vite portfolio with a main page, a personal page, and a shared light/dark theme.

## Run locally

```bash
npm install
npm run dev
```

## Project structure

- `src/App.jsx` owns the theme preference and hash-based page selection.
- `src/pages/` composes the main portfolio and personal page views.
- `src/components/` contains shared controls and focused portfolio sections.
- `src/configs/constants.js` holds profile, experience, project, article, and skill data.
- `src/configs/assets.js` builds asset URLs using Vite's configured base path.
- `src/data/portfolio.js` holds the personal interests and media shelf data.
- `src/styles.css` contains the base page styles; `styles.portfolio.css` and `styles.personal.css` hold page-specific styles.
- `public/` contains static images, the cursor, and favicon assets.

## Production build

```bash
npm run build
npm run preview
```

Vite writes the deployable site to `dist/`. The configured base path is `/portfolio-minimalism/` in `vite.config.js`; update it if the site will be deployed at a different path.

## Deploy to GitHub Pages

```bash
npm run deploy
```

This builds the site and publishes `dist/` to the `gh-pages` branch. Configure the repository's Pages settings to deploy from that branch.
