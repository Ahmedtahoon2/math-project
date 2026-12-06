import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { chromium } from 'playwright';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const OUT_PDF = path.join(ROOT, 'MAT114_Complete_Study_Book.pdf');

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
};

function createStaticServer(rootDir) {
  return http.createServer((req, res) => {
    const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
    let relPath = decodeURIComponent(reqUrl.pathname);
    if (relPath.endsWith('/')) relPath += 'index.html';
    let fullPath = path.join(rootDir, relPath);
    if (!fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
      const withIndex = path.join(fullPath, 'index.html');
      if (fs.existsSync(withIndex)) fullPath = withIndex;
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

const server = createStaticServer(DIST_DIR);

try {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  const baseUrl = `http://127.0.0.1:${addr.port}`;
  console.log(`[export-pdf] Serving dist/ at ${baseUrl}`);

  const browser = await chromium.launch();
  try {
    const context = await browser.newContext({ colorScheme: 'light' });
    const page = await context.newPage();

    await page.goto(`${baseUrl}/full-book`, { waitUntil: 'networkidle', timeout: 60000 });
    await page.evaluate(async () => {
      await document.fonts.ready;
    });

    const stats = await page.evaluate(() => {
      const katexCount = document.querySelectorAll('.katex').length;
      const katexErrors = document.querySelectorAll('.katex-error').length;
      const svgCount = document.querySelectorAll('svg').length;
      return { katexCount, katexErrors, svgCount };
    });
    console.log('[export-pdf] Page check:', stats);

    await page.pdf({
      path: OUT_PDF,
      format: 'A4',
      printBackground: true,
      displayHeaderFooter: true,
      margin: {
        top: '18mm',
        bottom: '18mm',
        left: '18mm',
        right: '18mm',
      },
      headerTemplate:
        '<div style="width:100%;font-size:8pt;color:#6B7280;padding:0 18mm;display:flex;justify-content:space-between;font-family:Cairo,sans-serif;"><span>MAT114 — المرجع الدراسي الكامل</span><span style="color:#8F1A1D;font-weight:bold;">Analytical Geometry &amp; Calculus I</span></div>',
      footerTemplate:
        '<div style="width:100%;font-size:8pt;color:#6B7280;padding:0 18mm;text-align:center;font-family:Cairo,sans-serif;">صفحة <span class="pageNumber"></span> من <span class="totalPages"></span></div>',
    });

    const sizeKB = Math.round(fs.statSync(OUT_PDF).size / 1024);
    console.log(`[export-pdf] Generated ${OUT_PDF} (${sizeKB} KB)`);
  } finally {
    await browser.close();
  }
} finally {
  server.close();
}
