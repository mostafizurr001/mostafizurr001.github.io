# mostafizurr001.github.io

Portfolio website of Md Mostafizur Rahman — AI Engineer, Data Analyst, and independent researcher.

Live at: https://mostafizurr001.github.io

## Stack

- React 19 + Vite
- [Motion](https://motion.dev) for scroll reveals, layout transitions, and the animated nav / filters / tabs
- Fonts bundled locally via Fontsource (Instrument Serif, Inter, JetBrains Mono) — no runtime CDN calls
- Animations respect the visitor's `prefers-reduced-motion` setting

## Structure

- `src/content.js` — **all site text and links**. Edit this file to update the site.
- `src/components/` — `Nav`, `Hero`, `Sections` (About → Contact), `motion` (shared animation helpers)
- `src/styles.css` — design tokens (colors, type, spacing) at the top, then component styles
- `.github/workflows/deploy.yml` — builds and publishes to GitHub Pages on every push to `main`

## Develop

```bash
npm install
npm run dev       # local dev server
npm run build     # production build into dist/
npm run preview   # serve the production build
```

## Deploying

GitHub Pages must use **Settings → Pages → Build and deployment → Source: GitHub Actions**
(not "Deploy from a branch"). After that, pushing to `main` redeploys automatically.

The site intentionally omits phone number and street address; contact is via email, GitHub, and Google Scholar.

## Links

- GitHub: https://github.com/mostafizurr001
- Google Scholar: https://scholar.google.com/citations?user=XIoOgxQAAAAJ&hl=en
- Research project: https://github.com/mostafizurr001/ai-coding-agent-dependency-audit
