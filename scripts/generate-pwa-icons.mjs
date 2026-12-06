import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const ROOT = process.cwd();
const svg = fs.readFileSync(path.join(ROOT, 'public/favicon.svg'), 'utf8');

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  for (const size of [192, 512]) {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(
      `<!doctype html><html><body style="margin:0;padding:0;background:transparent;">${svg.replace(
        '<svg ',
        `<svg width="${size}" height="${size}" `
      )}</body></html>`
    );
    await page.screenshot({
      path: path.join(ROOT, `public/pwa-${size}x${size}.png`),
      omitBackground: true,
    });
  }
  console.log('[generate-pwa-icons] Created public/pwa-192x192.png and public/pwa-512x512.png');
} finally {
  await browser.close();
}
