# Ishita Juluru · Portfolio

My personal portfolio site, live at **https://meishijul.github.io/portfolio/**.

It's a single-page site with a "Night City" theme (blue hour fading to dawn) covering my experience, projects, education, skills and awards, plus a case study page for [Conscious](https://consciousapp.org), the sustainability app I co-founded.

## Stack

- [React 19](https://react.dev)
- [Vite](https://vite.dev) for dev server and builds
- [React Router](https://reactrouter.com) (`HashRouter`) for the two pages
- [Oxlint](https://oxc.rs) for linting
- Fonts from Google Fonts (Barlow, Barlow Condensed, Tilt Neon)

## Running locally

```bash
npm install
npm run dev       # start the dev server
npm run build     # build to dist/
npm run preview   # serve the built site
npm run lint      # run oxlint
```

The dev server serves the site under `/portfolio/` (see `base` in `vite.config.js`), so open the URL Vite prints rather than the bare root.

## Where things live

| What | Where |
| --- | --- |
| Site content (bio, contact, education, experience, projects, skills, awards) | `src/data.js` |
| Home page layout | `src/App.jsx` |
| Conscious case study (`#/conscious`) | `src/Conscious.jsx` |
| Routes | `src/main.jsx` |
| Theme and all styles | `src/Night.css` |
| Images (headshot, Conscious screenshots, favicon) | `public/` |

To update what the site says, edit `src/data.js`. Most of the case study copy is written directly in `src/Conscious.jsx`.

### Theme

All styling is in `src/Night.css`. The color and font tokens (`--cobalt`, `--sky`, `--amber`, `--beacon`, `--ink`, `--body` and so on) are CSS custom properties on the `.night` wrapper at the top of the file. Change a token there and it applies everywhere. The file is split into sections: hero, skyline, experience (drawn as a transit line), dawn, and the case study.

### Images

Files in `public/` are served under the `/portfolio/` base path, so reference them with `import.meta.env.BASE_URL + "file.jpg"` rather than `"/file.jpg"`, which would 404 on GitHub Pages.

## Deploying

Every push to `main` builds the site and publishes `dist/` to GitHub Pages through `.github/workflows/deploy.yml`. There's no manual step.

If the repo name or Pages URL ever changes, update `base` in `vite.config.js` to match.
