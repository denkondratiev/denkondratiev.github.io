# denkondratiev.github.io

Personal portfolio of Denys Kondratiev, a full-stack software engineer: **https://denkondratiev.github.io/**

A single-page site built with React 19, TypeScript and Vite, styled with CSS Modules on LESS. It has no backend and no storage.

## Development

```bash
npm install
npm run dev       # local dev server
npm run build     # type-check + production build to dist/
npm run preview   # serve the production build
```

## Structure

- `src/data/content.ts` holds all site copy. Inside strings, `[[keyword]]` renders a highlighted keyword and `**text**` renders bold.
- `src/components/` contains the sections, each with its own `*.module.less`.
- `src/styles/tokens.less` defines colours, fonts, breakpoints and mixins.
- `public/` holds static files served as-is, such as the CV PDF.

## Deploy

Every push to `master` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site and publishes it to GitHub Pages. The repo's Pages source must be set to **GitHub Actions**.
