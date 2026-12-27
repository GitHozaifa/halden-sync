# Halden Sync — website

One-page website for Halden Sync, an independent Zoho implementation and business automation agency for SMBs.

Live site: https://githozaifa.github.io/halden-sync/

## Files

- `index.html` — the page (content, SEO meta, JSON-LD)
- `src/css/01-base.css` … `06-footer-responsive.css` — styles in six parts; the deploy workflow joins them into one `styles.css`
- `script.js` — scroll reveal, header state and mobile menu
- `assets/` — Zoho product icons, logo mark and favicons
- `tools/og.html` + `scripts/build-og.mjs` — source and renderer for the social share image (`assets/og-image.jpg`, built during deploy)
- `.github/workflows/deploy.yml` — builds the share image and publishes the site to GitHub Pages on every push to `main`
- `robots.txt`, `sitemap.xml` — search engine files

## Contact

haldensync.co@gmail.com
