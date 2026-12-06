import fs from 'node:fs';
import path from 'node:path';
import { normalizeMathDelimiters } from '../src/lib/math-normalizer.mjs';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'public/anki');
fs.mkdirSync(OUT_DIR, { recursive: true });

function toAnkiMathJax(text) {
  let out = normalizeMathDelimiters(text);
  // Display math $$...$$ -> \[...\]
  out = out.replace(/\$\$([\s\S]*?)\$\$/g, (_m, inner) => `\\[${inner.trim()}\\]`);
  // Inline math $...$ -> \(...\)
  out = out.replace(/(?<!\$)\$(?!\$)([^\n$]+?)(?<!\$)\$(?!\$)/g, (_m, inner) => `\\(${inner.trim()}\\)`);
  return out;
}

function formatAnkiHtml(text) {
  let out = toAnkiMathJax(text);
  out = out.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
  out = out.replace(/`([^`]+)`/g, '<code dir="ltr">$1</code>');
  out = out.replace(/\r?\n/g, '<br>');
  // Collapse tabs to spaces so TSV format stays intact
  out = out.replace(/\t/g, ' ');
  return `<div dir="rtl">${out.trim()}</div>`;
}

function extractCalloutCards(mdText, padded) {
  const lines = mdText.split(/\r?\n/);
  const cards = [];
  let i = 0;

  while (i < lines.length) {
    if (lines[i].startsWith('>')) {
      const blockLines = [];
      while (i < lines.length && lines[i].startsWith('>')) {
        blockLines.push(lines[i].replace(/^>\s?/, ''));
        i++;
      }
      const firstLine = blockLines[0] || '';
      const m = firstLine.match(/^\*\*([^*]+)\*\*/);
      const title = m ? m[1].replace(/:$/, '').trim() : '';
      let kind = null;
      if (/^(Definition|التعريف)/i.test(title)) kind = 'Definition';
      else if (/^(Theorem|Properties|Strategy)/i.test(title)) kind = 'Theorem';

      if (kind && blockLines.length > 1) {
        const body = blockLines.slice(1).join('\n').trim();
        if (body) {
          cards.push({
            front: formatAnkiHtml(`**${title}**\n(Module ${padded})`),
            back: formatAnkiHtml(body),
            tag: `MAT114::Module${padded}::${kind}`,
            kind,
          });
        }
      }
    } else {
      i++;
    }
  }
  return cards;
}

// Split a markdown table row on UNESCAPED pipes only; `\|` inside a cell is preserved.
function splitMarkdownTableRow(line) {
  const PIPE = '\u0000PIPE\u0000';
  const s = line
    .trim()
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
  if (cells.length > 0 && cells[0].trim() === '') cells.shift();
  if (cells.length > 0 && cells[cells.length - 1].trim() === '') cells.pop();
  return cells.map((c) => c.trim().split(PIPE).join('|'));
}

function extractFormulaCards(mdText, padded) {
  const lines = mdText.split(/\r?\n/);
  const cards = [];
  const tableLines = lines.filter((l) => l.trim().startsWith('|'));
  if (tableLines.length < 3) return cards;

  // Skip header (0) and separator (1)
  for (let r = 2; r < tableLines.length; r++) {
    const cells = splitMarkdownTableRow(tableLines[r]);
    if (cells.length < 2) continue;
    // Detect if first column is row number '#'
    const hasIndexCol = /^\d+$/.test(cells[0]) || /^\*\*Module\s+\d+/i.test(cells[0]);
    const concept = hasIndexCol && cells.length >= 3 ? cells[1] : cells[0];
    const formula = hasIndexCol && cells.length >= 3 ? cells.slice(2).join('<br>') : cells.slice(1).join('<br>');

    if (concept && formula) {
      cards.push({
        front: formatAnkiHtml(`${concept} (Module ${padded})`),
        back: formatAnkiHtml(formula),
        tag: `MAT114::Module${padded}::Formula`,
        kind: 'Formula',
      });
    }
  }
  return cards;
}

const ANKI_HEADER = ['#separator:tab', '#html:true', '#tags column:3'].join('\n');
const allCards = [];
const perModuleStats = [];

for (let i = 1; i <= 10; i++) {
  const padded = String(i).padStart(2, '0');
  const mdPath = path.join(ROOT, `src/content/modules/part-${padded}.md`);
  const mdText = fs.readFileSync(mdPath, 'utf8');

  const calloutCards = extractCalloutCards(mdText, padded);
  const formulaCards = extractFormulaCards(mdText, padded);
  const modCards = [...calloutCards, ...formulaCards];

  const tsvBody = modCards.map((c) => `${c.front}\t${c.back}\t${c.tag}`).join('\n');
  const fileName = `MAT114_Module_${padded}_Anki.txt`;
  fs.writeFileSync(path.join(OUT_DIR, fileName), `${ANKI_HEADER}\n${tsvBody}\n`, 'utf8');

  allCards.push(...modCards);
  perModuleStats.push({
    moduleNum: i,
    padded,
    fileName,
    count: modCards.length,
    definitions: modCards.filter((c) => c.kind === 'Definition').length,
    theorems: modCards.filter((c) => c.kind === 'Theorem').length,
    formulas: modCards.filter((c) => c.kind === 'Formula').length,
  });
}

const allTsv = allCards.map((c) => `${c.front}\t${c.back}\t${c.tag}`).join('\n');
fs.writeFileSync(path.join(OUT_DIR, 'MAT114_All_Modules_Anki.txt'), `${ANKI_HEADER}\n${allTsv}\n`, 'utf8');

fs.writeFileSync(
  path.join(OUT_DIR, 'anki-manifest.json'),
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      totalCards: allCards.length,
      allDeckFile: 'MAT114_All_Modules_Anki.txt',
      modules: perModuleStats,
    },
    null,
    2
  ),
  'utf8'
);

console.log(`[build-anki] Generated ${allCards.length} Anki cards across 10 modules + MAT114_All_Modules_Anki.txt`);
