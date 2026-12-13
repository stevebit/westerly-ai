# Westerly AI

Project repository for Westerly AI.

## Marketing site

The public site is a static [Astro](https://astro.build) page in this repository. It has no backend, blog, or account system. The page describes two flagship offers, a 6-week production build and a second-opinion review, plus a 2-week production-readiness and evaluation audit.

### Local development

```bash
npm install
npm run dev
```

Astro serves the site at http://localhost:4321.

### Build

```bash
npm run build
```

The static files are written to `dist/`.

### Preview the build

```bash
npm run preview
```

### Deploy

Upload the contents of `dist/` to any static host. There is no server process and there are no environment variables.

- Netlify, Cloudflare Pages, or GitHub Pages: build command `npm run build`, output directory `dist`.
- Any web server: serve `dist/` as the site root.

Before go-live, replace the placeholder address `hello@example.com` in `src/pages/index.astro`. When the production domain is known, point the Open Graph and Twitter image tags in `src/layouts/Base.astro` at the absolute `https://…/og.png` URL.
