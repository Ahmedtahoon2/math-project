import fs from 'node:fs';
import path from 'node:path';
import katex from 'katex';
import { normalizeMathDelimiters } from '../src/lib/math-normalizer.mjs';

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, 'public/data/formulas.json');

function renderCell(raw) {
  let text = normalizeMathDelimiters(raw);
  const tokens = [];
  const stash = (tex) => {
    const html = katex.renderToString(tex.trim(), {
      displayMode: false,
      strict: 'ignore',
      trust: false,
      throwOnError: false,
    });
    const id = `\u0000FKX_${tokens.length}\u0000`;
    tokens.push(html);
    return id;
  };
  text = text.replace(/\$\$([\s\S]*?)\$\$/g, (_m, tex) => stash(tex));
  text = text.replace(/(?<!\$)\$(?!\$)([^\n$]+?)(?<!\$)\$(?!\$)/g, (_m, tex) => stash(tex));

  let html = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/&lt;br\s*\/?&gt;/gi, '<br>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code dir="ltr">$1</code>');

  html = html
    .split(/(<[^>]+>|\u0000FKX_\d+\u0000|&(?:[a-zA-Z][a-zA-Z0-9]*|#[0-9]+|#x[0-9a-fA-F]+);)/g)
    .map((seg) => {
      if (!seg || seg.startsWith('<') || seg.startsWith('\u0000FKX_') || seg.startsWith('&')) return seg;
      return seg.replace(
        /\b([A-Za-z][A-Za-z0-9]*(?:[\s\-\/'’&+][A-Za-z0-9]+)*)\b/g,
        (m) => (m.length >= 2 ? `<bdi dir="ltr" class="en-term">${m}</bdi>` : m)
      );
    })
    .join('');

  return html.replace(/\u0000FKX_(\d+)\u0000/g, (_m, idx) => tokens[Number(idx)]);
}

// Split a markdown table row on UNESCAPED pipes only. `\|` inside a cell is preserved
// (not a cell separator) so `\|x\|`, `\vert`, `\begin{cases}...&...`, `\|...\|`, etc. stay intact.
function splitMarkdownTableRow(line) {
  const PIPE = '\u0000PIPE\u0000';
  const s = line
    .trim()
    // protect pipes inside math regions (`|x|`, `\|x\|`, `\(...\)`, `\[...\]`, `\\(...\\)`, `\\[...\\]`, `$...$`, `$$...$$`)
    .replace(/\$\$[\s\S]*?\$\$/g, (m) => m.replace(/\|/g, PIPE))
    .replace(/(?<!\$)\$(?!\$)[^\n$]+?(?<!\$)\$(?!\$)/g, (m) => m.replace(/\|/g, PIPE))
    .replace(/\\\\?\([\s\S]*?\\\\?\)/g, (m) => m.replace(/\|/g, PIPE))
    .replace(/\\\\?\[[\s\S]*?\\\\?\]/g, (m) => m.replace(/\|/g, PIPE));
  const cells = [];
  let cur = '';
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (ch === '\\' && s[i + 1] === '|') { cur += '\\|'; i += 2; continue; }
    if (ch === '\\' && s[i + 1] === '\\') { cur += '\\\\'; i += 2; continue; }
    if (ch === '|') { cells.push(cur); cur = ''; i++; continue; }
    cur += ch; i++;
  }
  cells.push(cur);
  // drop outer empty cells produced by leading/trailing table pipes
  if (cells.length > 0 && cells[0].trim() === '') cells.shift();
  if (cells.length > 0 && cells[cells.length - 1].trim() === '') cells.pop();
  return cells.map((c) => c.trim().split(PIPE).join('|'));
}

const modules = [];
let totalRows = 0;

for (let i = 1; i <= 10; i++) {
  const padded = String(i).padStart(2, '0');
  const mdText = fs.readFileSync(path.join(ROOT, `src/content/modules/part-${padded}.md`), 'utf8');
  const lines = mdText.split(/\r?\n/);
  const tableLines = lines.filter((l) => l.trim().startsWith('|'));
  if (tableLines.length < 3) continue;

  const headers = splitMarkdownTableRow(tableLines[0]).map((h) => renderCell(h));

  const rows = [];
  for (let r = 2; r < tableLines.length; r++) {
    const rawCells = splitMarkdownTableRow(tableLines[r]);
    if (rawCells.length === 0) continue;
    rows.push(rawCells.map(renderCell));
  }
  totalRows += rows.length;
  modules.push({
    moduleNum: i,
    padded,
    headers,
    rows,
  });
}

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
fs.writeFileSync(
  OUT_PATH,
  JSON.stringify({ generatedAt: new Date().toISOString(), totalRows, modules }, null, 2),
  'utf8'
);
console.log(`[extract-formulas] Extracted ${totalRows} formula rows across ${modules.length} modules.`);
