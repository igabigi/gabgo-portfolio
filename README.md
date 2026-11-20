# Gabriel G. Portfolio

A bilingual portfolio SPA built with React, TypeScript, and Vite.

## Run locally

```sh
npm install
npm run dev
```

## Checks

```sh
npm run typecheck
npm run lint
npm run build
```

## Personalize

Update the draft text and project placeholders in `src/App.tsx`. Adjust the visual system in `src/App.css` and `src/index.css`.

## Deploy to GitHub Pages

The GitHub Actions workflow builds the site and publishes it to GitHub Pages when changes are pushed to `main`.

1. In the repository, open **Settings → Pages**.
2. Set **Build and deployment → Source** to **GitHub Actions**.
3. Push to `main` and follow the deployment in the **Actions** tab.

The production build uses the `/gabgo-portfolio/` project-page path; local development remains available at the root URL.
