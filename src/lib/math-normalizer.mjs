/**
 * Pre-parse math delimiter normalizer that runs BEFORE remark-parse / KaTeX.
 * Preserves fenced code blocks (```...```), inline code (`...`), and existing $$...$$ blocks.
 * Strips stray <!-- CONTINUED --> comments.
 * Normalizes \\[...\\] / \[...\] -> $$...$$ and \\(...\\) / \(...\) -> $...$.
 * @param {string} raw
 * @returns {string}
 */
export function normalizeMathDelimiters(raw) {
  let text = raw.replace(/<!--\s*CONTINUED\s*-->/gi, '');

  /** @type {string[]} */
  const placeholders = [];
  const stash = (/** @type {string} */ match) => {
    const id = `\u0000MATH_NORM_STASH_${placeholders.length}\u0000`;
    placeholders.push(match);
    return id;
  };

  text = text.replace(/```[\s\S]*?```/g, stash);
  text = text.replace(/`[^`\n]+`/g, stash);
  text = text.replace(/\$\$[\s\S]*?\$\$/g, stash);

  text = text.replace(/\\\\?\[([\s\S]*?)\\\\?\]/g, (_m, inner) => {
    const cleaned = inner.replace(/^\s*>\s?/gm, '').trim();
    return `$$${cleaned}$$`;
  });

  text = text.replace(/\\\\?\(([\s\S]*?)\\\\?\)/g, (_m, inner) => {
    const cleaned = inner.trim();
    return `$${cleaned}$`;
  });

  text = text.replace(/(?<!\$)\$(?!\$)([^\n$]+?)(?<!\$)\$(?!\$)/g, (_m, inner) => {
    return `$${inner.trim()}$`;
  });

  // Inside Markdown table rows (^|...), escape unescaped '|' inside $...$ as '\vert '
  // so remark-gfm does not split absolute value |x| into extra table columns.
  text = text
    .split(/\r?\n/)
    .map((line) => {
      if (!/^\s*\|/.test(line)) return line;
      return line.replace(/(?<!\$)\$(?!\$)([^\n$]+?)(?<!\$)\$(?!\$)/g, (_m, inner) => {
        const safe = inner.replace(/(?<!\\)\|/g, '\\vert ');
        return `$${safe}$`;
      });
    })
    .join('\n');

  text = text.replace(/\u0000MATH_NORM_STASH_(\d+)\u0000/g, (_m, idx) => placeholders[Number(idx)]);
  return text;
}
