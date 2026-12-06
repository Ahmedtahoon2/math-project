import fs from 'node:fs';
import path from 'node:path';
import katex from 'katex';
import { normalizeMathDelimiters } from '../src/lib/math-normalizer.mjs';

const ROOT = process.cwd();
const part1 = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/MAT114_Question_Bank_Part1.json'), 'utf8'));
const part2 = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/MAT114_Question_Bank_Part2.json'), 'utf8'));
const rawQuestions = [...part1, ...part2];

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function wrapBareLatex(str) {
  if (!str || str.includes('$')) return str;
  const s = str.trim();
  // Pure math answers (no prose sentences)
  if (/^(x\s*\\in|\\mathbb|[-(\[]\s*-?\\infty|\(\[?-?\\infty|\[[^\]]*\\infty)/.test(s) && !/[A-Za-z]{4,}:/.test(s)) {
    return `$${s}$`;
  }
  if (!/\\[a-zA-Z]+|\^\{/.test(s)) return s;

  let out = s;
  // Wrap intervals with \infty (including U unions)
  out = out.replace(
    /(?:[-(\[]\s*-?\\infty[^\n.;]*?(?:\)|\])(?:\s*U\s*[\(\[][^\n.;]*?[\)\]])*)/g,
    (m) => `$${m}$`
  );
  // Wrap labeled math segments like "Inverse: f^{-1}(x) = ..." or "Equation: y = ..." or "Distance = ..."
  out = out.replace(
    /(Distance\s*=\s*[^,]+|Equation:\s*[^,]+|Inverse:\s*[^.\n]+(?<!\mathbb\{R\})|Slope\s*=\s*[^,]+)/g,
    (m) => {
      if (m.includes('$') || /Does not exist/i.test(m)) return m;
      const colonIdx = m.indexOf(':');
      if (colonIdx !== -1) {
        const label = m.slice(0, colonIdx + 1);
        const expr = m.slice(colonIdx + 1).trim();
        return `${label} $${expr}$`;
      }
      const eqIdx = m.indexOf('=');
      if (eqIdx !== -1) {
        const label = m.slice(0, eqIdx + 1);
        const expr = m.slice(eqIdx + 1).trim();
        return `${label} $${expr}$`;
      }
      return `$${m}$`;
    }
  );
  // Wrap standalone f^{-1}(x) = ... or \mathbb{R}... or \sqrt... not yet in $...$
  const parts = out.split(/(\$[^$]+\$)/g);
  out = parts
    .map((part, idx) => {
      if (idx % 2 === 1) return part;
      return part
        .replace(/(f\^\{-1\}\([^)]+\)\s*=\s*[^.\n]+)/g, '$$$1$$')
        .replace(/(\\mathbb\{[A-Z]\}(?:\s*\\setminus\s*\\\{[^}]+\\\})?)/g, '$$$1$$')
        .replace(/(\\sqrt(?:\[\d+\])?\{[^}]+\})/g, '$$$1$$')
        .replace(/(\\infty)/g, '$$$1$$');
    })
    .join('');

  return out;
}

let katexErrors = 0;

function renderRichText(raw) {
  if (!raw) return '';
  let text = normalizeMathDelimiters(String(raw));
  text = wrapBareLatex(text);

  const tokens = [];
  const stashKatex = (tex, displayMode) => {
    let rendered = '';
    try {
      rendered = katex.renderToString(tex.trim(), {
        displayMode,
        strict: 'ignore',
        trust: false,
        throwOnError: false,
      });
    } catch {
      katexErrors++;
      rendered = `<code>${escapeHtml(tex)}</code>`;
    }
    if (rendered.includes('katex-error')) katexErrors++;
    const id = `\u0000KX_${tokens.length}\u0000`;
    tokens.push(rendered);
    return id;
  };

  text = text.replace(/\$\$([\s\S]*?)\$\$/g, (_m, tex) => stashKatex(tex, true));
  text = text.replace(/(?<!\$)\$(?!\$)([^\n$]+?)(?<!\$)\$(?!\$)/g, (_m, tex) => stashKatex(tex, false));

  // Escape remaining HTML safely
  let html = escapeHtml(text);

  // Basic inline markdown: `code` and **bold**
  html = html.replace(/`([^`]+)`/g, (_m, code) => `<code dir="ltr">${code}</code>`);
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

  // Wrap English phrases in <bdi dir="ltr" class="en-term"> outside tags, HTML entities & stash tokens.
  // Never wrap inside `&...;` entities (e.g. `&amp;`, `&lt;`, `&gt;`, `&#...;`) or re-tokenize markup.
  const ENTITY_RE_SRC = '&(?:[a-zA-Z][a-zA-Z0-9]*|#[0-9]+|#x[0-9a-fA-F]+);';
  html = html
    .split(new RegExp(`(<[^>]+>|\u0000KX_\d+\u0000|${ENTITY_RE_SRC})`, 'g'))
    .map((seg) => {
      if (!seg || seg.startsWith('<') || seg.startsWith('\u0000KX_') || seg.startsWith('&')) return seg;
      return seg.replace(
        /\b([A-Za-z][A-Za-z0-9]*(?:[\s\-\/'’&+][A-Za-z0-9]+)*)\b/g,
        (m) => (m.length >= 2 ? `<bdi dir="ltr" class="en-term" data-term="${m.trim()}">${m}</bdi>` : m)
      );
    })
    .join('');

  html = html.replace(/\u0000KX_(\d+)\u0000/g, (_m, idx) => tokens[Number(idx)]);
  return html;
}

const processed = rawQuestions.map((q) => {
  const modMatch = String(q.module || '').match(/Module\s+(\d+)/i);
  const moduleNum = modMatch ? Number(modMatch[1]) : 1;

  // Strip stray metadata lines appended to options in Part 1
  const cleanOptions = Array.isArray(q.options)
    ? q.options.filter((opt) => {
        const t = String(opt).trim();
        return (
          !t.startsWith('**الإجابة') &&
          !t.startsWith('**خطوات') &&
          !t.startsWith('**Correct Answer') &&
          !t.startsWith('**وصف الشكل البياني') &&
          !t.startsWith('**Figure Description')
        );
      })
    : [];

  return {
    id: q.id,
    moduleNum,
    moduleName: q.module,
    type: q.type, // 'mcq' | 'written'
    source: q.source, // 'TestBank' | 'Tutorial' | 'Lecture'
    question: q.question,
    questionHtml: renderRichText(q.question),
    options: cleanOptions,
    optionsHtml: cleanOptions.map((opt) => {
      const m = opt.match(/^([A-E])\)\s*([\s\S]*)$/);
      const key = m ? m[1] : '';
      const body = m ? m[2] : opt;
      return {
        key,
        raw: opt,
        html: renderRichText(body),
      };
    }),
    answer: q.answer,
    answerHtml: renderRichText(q.answer),
    hint: q.hint || '',
    hintHtml: renderRichText(q.hint || ''),
    steps: Array.isArray(q.steps) ? q.steps : [],
    stepsHtml: (Array.isArray(q.steps) ? q.steps : []).map((s) => renderRichText(s)),
  };
});

// Audit rendered HTML for leaked raw LaTeX
let leaks = 0;
for (const item of processed) {
  const joined = [
    item.questionHtml,
    ...item.optionsHtml.map((o) => o.html),
    item.answerHtml,
    item.hintHtml,
    ...item.stepsHtml,
  ].join('\n');
  const stripped = joined
    .replace(/<span class="katex-display">[\s\S]*?<\/span>/g, '')
    .replace(/<span class="katex">[\s\S]*?<\/span>/g, '');
  if (/\\(frac|infty|mathbb|sqrt|setminus)\b/.test(stripped)) {
    leaks++;
    console.warn('Leak detected in', item.id);
  }
}

fs.mkdirSync(path.join(ROOT, 'public/data'), { recursive: true });
fs.writeFileSync(
  path.join(ROOT, 'public/data/questions.json'),
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      total: processed.length,
      mcqCount: processed.filter((q) => q.type === 'mcq').length,
      writtenCount: processed.filter((q) => q.type === 'written').length,
      questions: processed,
    },
    null,
    2
  ),
  'utf8'
);

console.log(
  `[process-questions] Processed ${processed.length} questions (MCQ=${processed.filter((q) => q.type === 'mcq').length}, Written=${processed.filter((q) => q.type === 'written').length}), katexErrors=${katexErrors}, leaks=${leaks}`
);
if (katexErrors > 0 || leaks > 0) {
  process.exitCode = 1;
}
