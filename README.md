# Halden Sync — website

One-page website for Halden Sync, an independent Zoho implementation and business automation agency for SMBs.

Live site: https://githozaifa.github.io/halden-sync/

## Files

- `index.html` — the page (content, SEO meta, JSON-LD)
- `src/css/01-base.css` … `06-footer-responsive.css` — styles in six parts; the deploy workflow joins them into one `styles.css`
- `script.js` — scroll reveal, header state and mobile menu
- `assets/favicon.svg` — the Halden Sync logo mark
- `tools/og.html` + `scripts/build-og.mjs` — source and renderer for the social share image (`assets/og-image.jpg`) and the favicon PNGs
- `.github/workflows/deploy.yml` — builds the site and publishes it to GitHub Pages on every push to `main`
- `robots.txt`, `sitemap.xml` — search engine files

## Deploy-time assets

The workflow takes the Zoho product icons (`zoho-crm.png`, `zoho-books.png`, `zoho-creator.png`, `zoho-flow.png`, `zoho-analytics.png`) from the public assets repo `GitHozaifa/halden-sync-assets`, and renders `favicon-32.png`, `apple-touch-icon.png` and `og-image.jpg`.

## Contact

haldensync.co@gmail.com
