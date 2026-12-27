// Builds the raster assets that are generated at deploy time:
//  - assets/og-image.jpg (1200x630 social share card, rendered from tools/og.html)
//  - assets/favicon-32.png and assets/apple-touch-icon.png (rendered from assets/favicon.svg)
// Run by the GitHub Actions workflow before the Pages artifact is uploaded.
import { chromium } from 'playwright';
import sharp from 'sharp';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, '_site', 'assets');
fs.mkdirSync(outDir, { recursive: true });

// Favicon PNGs from the SVG mark
const svg = fs.readFileSync(path.join(root, 'assets', 'favicon.svg'));
await sharp(svg, { density: 384 }).resize(32, 32).png().toFile(path.join(outDir, 'favicon-32.png'));
await sharp(svg, { density: 384 }).resize(180, 180).png().toFile(path.join(outDir, 'apple-touch-icon.png'));

// Social share card
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(path.join(root, 'tools', 'og.html')).href, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(500);
const png = await page.screenshot({ type: 'png' });
await browser.close();

const out = path.join(outDir, 'og-image.jpg');
await sharp(png).jpeg({ quality: 76, mozjpeg: true }).toFile(out);
const { size } = fs.statSync(out);
console.log(`Built assets/og-image.jpg (${size} bytes), favicon-32.png and apple-touch-icon.png`);
