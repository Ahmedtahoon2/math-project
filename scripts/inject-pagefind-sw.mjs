import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const DIST = path.join(process.cwd(), 'dist');
const SW_PATH = path.join(DIST, 'sw.js');
const PF_DIR = path.join(DIST, 'pagefind');

if (!fs.existsSync(SW_PATH) || !fs.existsSync(PF_DIR)) {
  console.log('[inject-pagefind-sw] Skipping: sw.js or pagefind/ not found.');
  process.exit(0);
}

function walk(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

const pfFiles = walk(PF_DIR).map((abs) => {
  const rel = path.relative(DIST, abs).replace(/\\/g, '/');
  const rev = crypto.createHash('md5').update(fs.readFileSync(abs)).digest('hex').slice(0, 12);
  return { url: rel, revision: rev };
});

let sw = fs.readFileSync(SW_PATH, 'utf8');
const marker = 'precacheAndRoute([';
const idx = sw.indexOf(marker);
if (idx === -1) {
  console.warn('[inject-pagefind-sw] Could not find precacheAndRoute array in sw.js');
  process.exit(0);
}

const insertPos = idx + marker.length;
const extraEntries = pfFiles.map((f) => JSON.stringify(f)).join(',') + ',';
sw = sw.slice(0, insertPos) + extraEntries + sw.slice(insertPos);
fs.writeFileSync(SW_PATH, sw, 'utf8');

console.log(`[inject-pagefind-sw] Added ${pfFiles.length} Pagefind artifacts to dist/sw.js precache manifest.`);
