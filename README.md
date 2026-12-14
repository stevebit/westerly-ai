# Westerly AI

Project repository for Westerly AI.

## Marketing site

The public site is a static [Astro](https://astro.build) page in this repository. It has no blog or account system. The scoping brief form posts to the Azure Functions API in `api/`.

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

The site is an Azure Static Web App. The page is the Astro build in `dist/`. The brief API is the Node function in `api/`. Production deploy uploads both. The function reads `BRIEFS_STORAGE_CONNECTION_STRING` from the Static Web App application settings. Do not commit that value.

The contact address is general@westerlyai.com.au. When you want social previews to use an absolute image URL, point the Open Graph and Twitter image tags in `src/layouts/Base.astro` at `https://westerlyai.com.au/og.png`.
