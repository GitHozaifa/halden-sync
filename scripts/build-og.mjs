// Builds the 1200x630 social share image from tools/og.html.
// Run by the GitHub Actions workflow before the Pages artifact is uploaded.
import { chromium } from 'playwright';
import sharp from 'sharp';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, '_site', 'assets');
fs.mkdirSync(outDir, { recursive: true });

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
console.log(`Built assets/og-image.jpg (${size} bytes)`);
