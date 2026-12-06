import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { chromium } from 'playwright';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const QA_DIR = process.argv[2] || path.join(ROOT, 'qa-screenshots');
fs.mkdirSync(QA_DIR, { recursive: true });

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.pf_fragment': 'application/octet-stream',
  '.pf_index': 'application/octet-stream',
  '.pf_meta': 'application/octet-stream',
  '.wasm': 'application/wasm',
};

function createServer(rootDir) {
  return http.createServer((req, res) => {
    const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
    let relPath = decodeURIComponent(reqUrl.pathname);
    if (relPath.endsWith('/')) relPath += 'index.html';
    let fullPath = path.join(rootDir, relPath);
    if (!fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
      const idx = path.join(fullPath, 'index.html');
      if (fs.existsSync(idx)) fullPath = idx;
    }
    if (!fullPath.startsWith(rootDir) || !fs.existsSync(fullPath)) {
      res.writeHead(404);
      res.end('Not Found');
      return;
    }
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    fs.createReadStream(fullPath).pipe(res);
  });
}

const server = createServer(DIST_DIR);

try {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
    const errors = [];
    page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));

    // 1. Module 02 Light Mode + Mafs Lab + Step-by-Step + Glossary Tooltip
    await page.goto(`${baseUrl}/modules/module-02`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(500);

    // Click first "الخطوة التالية" and check glossary term
    const nextStepBtn = page.locator('.step-btn-primary').first();
    if (await nextStepBtn.count()) await nextStepBtn.click();
    const firstGlossary = page.locator('.en-term[data-has-glossary="true"]').first();
    if (await firstGlossary.count()) await firstGlossary.click();

    const mod2Metrics = await page.evaluate(() => ({
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
      katexErrors: document.querySelectorAll('.katex-error').length,
      mafsCount: document.querySelectorAll('figure.math-figure[dir="ltr"]').length,
      tooltipVisible: !document.getElementById('glossary-tooltip')?.classList.contains('hidden'),
    }));
    console.log('QA module-02 (Light):', mod2Metrics);
    await page.screenshot({ path: path.join(QA_DIR, '01-module-02-light.png'), fullPage: false });

    // 2. Module 05 Dark Mode
    await page.goto(`${baseUrl}/modules/module-05`, { waitUntil: 'networkidle' });
    await page.click('#theme-toggle-btn');
    await page.waitForTimeout(400);
    const mod5Dark = await page.evaluate(() => ({
      isDark: document.documentElement.classList.contains('dark'),
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
      katexErrors: document.querySelectorAll('.katex-error').length,
    }));
    console.log('QA module-05 (Dark):', mod5Dark);
    await page.screenshot({ path: path.join(QA_DIR, '02-module-05-dark.png'), fullPage: false });

    // Reset to Light Mode
    await page.click('#theme-toggle-btn');

    // 3. Exam Simulator + Scratchpad
    await page.goto(`${baseUrl}/exam`, { waitUntil: 'networkidle' });
    await page.waitForSelector('button:has-text("ابدأ الاختبار")');
    await page.click('button:has-text("ابدأ الاختبار")');
    await page.waitForTimeout(300);
    await page.click('button:has-text("سبورة الحل")');
    const examMetrics = await page.evaluate(() => ({
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
      katexErrors: document.querySelectorAll('.katex-error').length,
      hasCanvas: Boolean(document.querySelector('canvas')),
    }));
    console.log('QA /exam:', examMetrics);
    await page.screenshot({ path: path.join(QA_DIR, '03-exam-scratchpad.png'), fullPage: false });

    // 4. Function Sandbox
    await page.goto(`${baseUrl}/sandbox`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);
    const sandboxMetrics = await page.evaluate(() => ({
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
      hasMafs: Boolean(document.querySelector('.MafsView')),
      limitRows: document.querySelectorAll('table tbody tr').length,
    }));
    console.log('QA /sandbox:', sandboxMetrics);
    await page.screenshot({ path: path.join(QA_DIR, '04-sandbox.png'), fullPage: false });

    // 5. Formulas & Glossary
    await page.goto(`${baseUrl}/formulas`, { waitUntil: 'networkidle' });
    await page.screenshot({ path: path.join(QA_DIR, '05-formulas.png'), fullPage: false });

    await page.goto(`${baseUrl}/glossary`, { waitUntil: 'networkidle' });
    await page.screenshot({ path: path.join(QA_DIR, '06-glossary.png'), fullPage: false });

    // 6. Full-Book Print Layout Snapshots (Cover, TOC, Module 1, Module 9 Table/Asymptotes)
    await page.emulateMedia({ media: 'print' });
    await page.goto(`${baseUrl}/full-book`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(QA_DIR, '07-book-cover.png'), fullPage: false });

    await page.locator('.book-toc-page').scrollIntoViewIfNeeded();
    await page.screenshot({ path: path.join(QA_DIR, '08-book-toc.png'), fullPage: false });

    await page.locator('#book-module-01').scrollIntoViewIfNeeded();
    await page.screenshot({ path: path.join(QA_DIR, '09-book-mod01.png'), fullPage: false });

    await page.locator('#book-module-09 .table-scroll-wrap').first().scrollIntoViewIfNeeded();
    await page.screenshot({ path: path.join(QA_DIR, '10-book-mod09-table.png'), fullPage: false });

    console.log('Runtime pageerrors:', errors.length, errors);
  } finally {
    await browser.close();
  }
} finally {
  server.close();
}
