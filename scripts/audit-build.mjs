import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
let failures = 0;

function assert(cond, msg) {
  if (!cond) {
    console.error('FAIL:', msg);
    failures++;
  } else {
    console.log('PASS:', msg);
  }
}

// 1. Check all 10 module pages in dist/
let totalKatex = 0;
let totalKatexErrors = 0;
let totalLeaks = 0;

for (let i = 1; i <= 10; i++) {
  const slug = `module-${String(i).padStart(2, '0')}`;
  const htmlPath = path.join(DIST, 'modules', slug, 'index.html');
  assert(fs.existsSync(htmlPath), `Built module page exists: ${slug}`);
  const html = fs.readFileSync(htmlPath, 'utf8');
  const kCount = (html.match(/class="katex"/g) || []).length;
  const eCount = (html.match(/katex-error/g) || []).length;
  totalKatex += kCount;
  totalKatexErrors += eCount;

  const stripped = html
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<style[\s\S]*?<\/style>/g, '')
    .replace(/<span class="katex-display">[\s\S]*?<\/span>/g, '')
    .replace(/<span class="katex">[\s\S]*?<\/span>/g, '')
    .replace(/<pre[\s\S]*?<\/pre>/g, '');

  if (/\$\$|\\\[|\\\(|\\frac\b|\\lim\b/.test(stripped)) {
    totalLeaks++;
    console.error('LEAK in', slug);
  }
}

assert(totalKatex > 0, `KaTeX expressions rendered across 10 modules (got ${totalKatex})`);
assert(totalKatexErrors === 0, `Zero .katex-error elements across 10 modules (got ${totalKatexErrors})`);
assert(totalLeaks === 0, `Zero raw LaTeX leaks across 10 modules (got ${totalLeaks})`);

// 2. Check questions.json
const qData = JSON.parse(fs.readFileSync(path.join(DIST, 'data/questions.json'), 'utf8'));
assert(qData.total === 159 && qData.questions.length === 159, `All 159 questions present in dist/data/questions.json`);

// 3. Check Anki exports
const ankiManifest = JSON.parse(fs.readFileSync(path.join(DIST, 'anki/anki-manifest.json'), 'utf8'));
const allAnki = fs.readFileSync(path.join(DIST, 'anki', ankiManifest.allDeckFile), 'utf8');
assert(allAnki.startsWith('#separator:tab\n#html:true\n#tags column:3\n'), 'Anki master deck has valid native header');
assert(ankiManifest.totalCards === 173, `Anki master deck has 173 cards (got ${ankiManifest.totalCards})`);

// 4. Check Glossary & Formulas
const glossary = JSON.parse(fs.readFileSync(path.join(DIST, 'data/glossary.json'), 'utf8'));
const formulas = JSON.parse(fs.readFileSync(path.join(DIST, 'data/formulas.json'), 'utf8'));
assert(glossary.total >= 200, `Glossary terms generated (${glossary.total})`);
assert(formulas.totalRows === 92, `Formulas extracted (${formulas.totalRows} rows)`);

// 5. Check PWA & Pagefind
assert(fs.existsSync(path.join(DIST, 'manifest.webmanifest')), 'PWA manifest.webmanifest exists');
assert(fs.existsSync(path.join(DIST, 'sw.js')), 'PWA service worker sw.js exists');
const swContent = fs.readFileSync(path.join(DIST, 'sw.js'), 'utf8');
assert(swContent.includes('pagefind/pagefind.js'), 'sw.js precaches Pagefind index artifacts');
assert(swContent.includes('data/questions.json'), 'sw.js precaches questions.json');
assert(swContent.includes('MAT114_All_Modules_Anki.txt'), 'sw.js precaches Anki exports');
const precacheMatches = swContent.match(/"url":/g) || [];
console.log(`INFO: sw.js precache entry count = ${precacheMatches.length}`);

// 6. Check PDF book
const pdfPath = path.join(ROOT, 'MAT114_Complete_Study_Book.pdf');
assert(fs.existsSync(pdfPath), 'MAT114_Complete_Study_Book.pdf exists');
const pdfBytes = fs.readFileSync(pdfPath);
const pdfStr = pdfBytes.toString('latin1');
const pageMatches = pdfStr.match(/\/Type\s*\/Page\b(?!s)/g) || [];
console.log(`INFO: PDF size = ${Math.round(pdfBytes.length / 1024)} KB, pages = ${pageMatches.length}`);
assert(pageMatches.length >= 40, `PDF has full book page count (${pageMatches.length} pages)`);

if (failures > 0) {
  console.error(`\nAUDIT FAILED with ${failures} error(s).`);
  process.exit(1);
} else {
  console.log('\nALL BUILD AUDIT CHECKS PASSED.');
}
