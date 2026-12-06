import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkRehype from 'remark-rehype';
import rehypeKatex from 'rehype-katex';
import rehypeStringify from 'rehype-stringify';
import { visit, SKIP } from 'unist-util-visit';
import { toString as hastToString } from 'hast-util-to-string';
import type { Element, ElementContent, Root, Text } from 'hast';
import { normalizeMathDelimiters } from './math-normalizer.mjs';

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3 | 4;
}

export interface RenderedModule {
  html: string;
  toc: TocHeading[];
  mathCount: number;
  katexErrorCount: number;
}

type CalloutKind = 'definition' | 'theorem' | 'proof' | 'example' | 'note';

const CALLOUT_LABELS_AR: Record<CalloutKind, string> = {
  definition: 'تعريف',
  theorem: 'نظرية / قاعدة',
  proof: 'برهان / اشتقاق',
  example: 'مثال / مسألة',
  note: 'ملاحظة مهمة',
};

const CALLOUT_ICONS: Record<CalloutKind, string> = {
  definition:
    '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/></svg>',
  theorem:
    '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>',
  proof:
    '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
  example:
    '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
  note:
    '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
};

function classifyCallout(headerText: string): CalloutKind {
  const t = headerText.trim().toLowerCase();
  if (/^(definition|التعريف)/.test(t)) return 'definition';
  if (/^(theorem|properties|strategy|scope|table|methods)/.test(t)) return 'theorem';
  if (/^(proof|derivation|from secant)/.test(t)) return 'proof';
  if (/^(example|problem|counterexample)/.test(t)) return 'example';
  return 'note';
}

function isEmptyParagraph(node: ElementContent): boolean {
  if (node.type !== 'element' || node.tagName !== 'p') return false;
  return node.children.every((c) => c.type === 'text' && !c.value.trim());
}

function isStepSeparatorNode(node: ElementContent): boolean {
  if (node.type !== 'element' || node.tagName !== 'p') return false;
  const txt = hastToString(node).trim();
  return /^(خطوات الحل|التحليل الجبري|التحليل الهندسي|الحل|Solution|Method)/i.test(txt) && txt.length < 70;
}

function markSteps(nodes: ElementContent[]): { items: ElementContent[]; stepCount: number } {
  let stepCount = 0;
  const out: ElementContent[] = [];

  for (const node of nodes) {
    if (node.type === 'text' && !node.value.trim()) continue;
    if (node.type === 'element' && (node.tagName === 'ol' || node.tagName === 'ul')) {
      for (const li of node.children) {
        if (li.type === 'element' && li.tagName === 'li') {
          li.properties = li.properties || {};
          const existing = Array.isArray(li.properties.className) ? li.properties.className : [];
          li.properties.className = [...existing, 'step-item'];
          li.properties['data-step-idx'] = String(stepCount++);
        }
      }
      out.push(node);
    } else if (node.type === 'element') {
      if (isStepSeparatorNode(node)) {
        node.properties = node.properties || {};
        node.properties.className = ['callout-steps-label'];
        out.push(node);
      } else {
        node.properties = node.properties || {};
        const existing = Array.isArray(node.properties.className) ? node.properties.className : [];
        node.properties.className = [...existing, 'step-item'];
        node.properties['data-step-idx'] = String(stepCount++);
        out.push(node);
      }
    }
  }
  return { items: out, stepCount };
}

function makeIconNode(kind: CalloutKind): Element {
  return {
    type: 'element',
    tagName: 'span',
    properties: { className: ['callout-icon'], 'aria-hidden': 'true' },
    children: [{ type: 'raw', value: CALLOUT_ICONS[kind] } as unknown as ElementContent],
  };
}

function rehypeAcademicCallouts() {
  return (tree: Root) => {
    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName !== 'blockquote' || !parent || typeof index !== 'number') return;

      const children = node.children.filter((c) => !(c.type === 'text' && !c.value.trim()));
      if (children.length === 0) return;

      // Find leading <strong> inside first paragraph
      let headerNodes: ElementContent[] = [];
      let headerText = '';
      const first = children[0];
      if (first.type === 'element' && first.tagName === 'p') {
        const firstStrongIdx = first.children.findIndex(
          (c) => c.type === 'element' && c.tagName === 'strong'
        );
        if (firstStrongIdx === 0) {
          const strongEl = first.children[0] as Element;
          headerText = hastToString(strongEl).trim();
          headerNodes = strongEl.children;
          // Remove strongEl and immediate <br> / whitespace from first <p>
          const rest = first.children.slice(1);
          while (
            rest.length > 0 &&
            ((rest[0].type === 'text' && !rest[0].value.trim()) ||
              (rest[0].type === 'element' && rest[0].tagName === 'br'))
          ) {
            rest.shift();
          }
          first.children = rest;
        } else {
          headerText = hastToString(first).slice(0, 60);
        }
      }

      const kind = classifyCallout(headerText || hastToString(node).slice(0, 60));
      const remaining = children.filter((c) => !isEmptyParagraph(c));

      const headerEl: Element = {
        type: 'element',
        tagName: 'div',
        properties: { className: ['callout-header'] },
        children: [
          makeIconNode(kind),
          {
            type: 'element',
            tagName: 'span',
            properties: { className: ['callout-badge'] },
            children: [{ type: 'text', value: CALLOUT_LABELS_AR[kind] }],
          },
          ...(headerNodes.length > 0
            ? [
                {
                  type: 'element',
                  tagName: 'span',
                  properties: { className: ['callout-title'] },
                  children: headerNodes,
                } as Element,
              ]
            : []),
        ],
      };

      const bodyChildren: ElementContent[] = [];
      let hasSteps = false;
      let totalSteps = 0;

      if (kind === 'example' || kind === 'proof') {
        if (kind === 'example' && remaining.length >= 2) {
          const promptEl = remaining[0];
          const restNodes = remaining.slice(1);
          const { items, stepCount } = markSteps(restNodes);
          if (stepCount > 0) {
            hasSteps = true;
            totalSteps = stepCount;
            bodyChildren.push({
              type: 'element',
              tagName: 'div',
              properties: { className: ['callout-prompt'] },
              children: [promptEl],
            });
            bodyChildren.push({
              type: 'element',
              tagName: 'div',
              properties: { className: ['callout-steps'] },
              children: items,
            });
          } else {
            bodyChildren.push(...remaining);
          }
        } else if (kind === 'proof' && remaining.length >= 1) {
          const { items, stepCount } = markSteps(remaining);
          if (stepCount > 0) {
            hasSteps = true;
            totalSteps = stepCount;
            bodyChildren.push({
              type: 'element',
              tagName: 'div',
              properties: { className: ['callout-steps'] },
              children: items,
            });
          } else {
            bodyChildren.push(...remaining);
          }
        } else {
          bodyChildren.push(...remaining);
        }
      } else {
        bodyChildren.push(...remaining);
      }

      const wrapper: Element = {
        type: 'element',
        tagName: 'div',
        properties: {
          className: ['academic-callout', `callout-${kind}`],
          'data-callout': kind,
          ...(hasSteps ? { 'data-step-callout': 'true', 'data-total-steps': String(totalSteps) } : {}),
        },
        children: [
          headerEl,
          {
            type: 'element',
            tagName: 'div',
            properties: { className: ['callout-body'] },
            children: bodyChildren,
          },
        ],
      };

      parent.children[index] = wrapper;
    });
  };
}

function slugifyHeading(text: string, used: Map<string, number>): string {
  const base = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 64) || 'section';
  const count = used.get(base) || 0;
  used.set(base, count + 1);
  return count === 0 ? base : `${base}-${count}`;
}

// Match English/Latin words & multi-word phrases outside math/code
const EN_TERM_REGEX =
  /\b([A-Za-z][A-Za-z0-9]*(?:[\s\-\/'’&+][A-Za-z0-9]+)*(?:\s*\([A-Za-z0-9.\s\/-]+\))?)\b/g;

function splitBidiText(value: string): ElementContent[] {
  const out: ElementContent[] = [];
  let lastIndex = 0;
  EN_TERM_REGEX.lastIndex = 0;

  let m: RegExpExecArray | null;
  while ((m = EN_TERM_REGEX.exec(value)) !== null) {
    const matchText = m[1];
    const start = m.index;
    const end = start + matchText.length;

    // Skip single isolated letters unless it's like "A)" or keep only >= 2 chars
    if (matchText.length < 2 && !/^[A-Za-z]$/.test(matchText)) continue;
    if (matchText.length === 1) continue;

    if (start > lastIndex) {
      out.push({ type: 'text', value: value.slice(lastIndex, start) });
    }
    out.push({
      type: 'element',
      tagName: 'bdi',
      properties: {
        dir: 'ltr',
        className: ['en-term'],
        'data-term': matchText.trim(),
      },
      children: [{ type: 'text', value: matchText }],
    });
    lastIndex = end;
  }

  if (lastIndex === 0) return [{ type: 'text', value }];
  if (lastIndex < value.length) {
    out.push({ type: 'text', value: value.slice(lastIndex) });
  }
  return out;
}

function hasClass(node: Element, cls: string): boolean {
  const c: unknown = node.properties?.className;
  if (Array.isArray(c)) return c.some((x) => String(x) === cls);
  if (typeof c === 'string') return c.split(/\s+/).includes(cls);
  if (typeof c === 'number') return String(c) === cls;
  return false;
}

// Plain-text for headings/TOC: collect text but SKIP rendered KaTeX subtrees
// (katex-mathml <annotation>, katex-html, U+200B vlist fillers) so no raw LaTeX
// (\frac, \lim, $$, etc.) or math glyphs leak into ids / TOC labels.
function headingPlainText(node: Element): string {
  let out = '';
  const walk = (n: ElementContent): void => {
    if (n.type === 'text') {
      out += (n as Text).value;
      return;
    }
    if (n.type !== 'element') return;
    const el = n as Element;
    if (
      hasClass(el, 'katex') ||
      hasClass(el, 'katex-display') ||
      hasClass(el, 'katex-mathml') ||
      el.tagName === 'math' ||
      el.tagName === 'annotation'
    ) {
      return;
    }
    for (const child of el.children || []) walk(child as ElementContent);
  };
  for (const child of node.children || []) walk(child as ElementContent);
  return out;
}

function rehypeBidiAndToc(toc: TocHeading[], counters: { mathCount: number; katexErrorCount: number }) {
  const usedIds = new Map<string, number>();

  return (tree: Root) => {
    // 1. Collect headings & count KaTeX nodes, wrap tables, set <pre dir="ltr">
    visit(tree, 'element', (node, index, parent) => {
      if (hasClass(node, 'katex')) {
        counters.mathCount++;
      }
      if (hasClass(node, 'katex-error')) {
        counters.katexErrorCount++;
      }
      if (node.tagName === 'pre') {
        node.properties = node.properties || {};
        node.properties.dir = 'ltr';
        return SKIP;
      }
      if (node.tagName === 'table' && parent && typeof index === 'number' && !hasClass(parent as Element, 'table-scroll-wrap')) {
        const wrapper: Element = {
          type: 'element',
          tagName: 'div',
          properties: { className: ['table-scroll-wrap'] },
          children: [node],
        };
        parent.children[index] = wrapper;
        return SKIP;
      }
      if (node.tagName === 'h2' || node.tagName === 'h3' || node.tagName === 'h4') {
        const text = headingPlainText(node).replace(/\s+/g, ' ').trim();
        const id = slugifyHeading(text, usedIds);
        node.properties = node.properties || {};
        node.properties.id = id;
        const level = Number(node.tagName.slice(1)) as 2 | 3 | 4;
        toc.push({ id, text, level });
      }
    });

    // 2. Wrap inline English terms in <bdi dir="ltr" class="en-term"> outside KaTeX, pre, code, bdi
    const walkBidi = (node: Root | Element) => {
      if (!('children' in node) || !Array.isArray(node.children)) return;
      if (
        node.type === 'element' &&
        (node.tagName === 'pre' ||
          node.tagName === 'code' ||
          node.tagName === 'bdi' ||
          node.tagName === 'svg' ||
          node.tagName === 'math' ||
          hasClass(node, 'katex') ||
          hasClass(node, 'katex-display') ||
          hasClass(node, 'callout-icon'))
      ) {
        return;
      }

      const nextChildren: unknown[] = [];
      for (const child of node.children) {
        if (child.type === 'text') {
          nextChildren.push(...splitBidiText((child as Text).value));
        } else {
          if (child.type === 'element') walkBidi(child);
          nextChildren.push(child);
        }
      }
      node.children = nextChildren as typeof node.children;
    };

    walkBidi(tree);
  };
}

export async function renderModuleMarkdown(rawMarkdown: string): Promise<RenderedModule> {
  const normalized = normalizeMathDelimiters(rawMarkdown);
  const toc: TocHeading[] = [];
  const counters = { mathCount: 0, katexErrorCount: 0 };

  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkMath, { singleDollarTextMath: true })
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeAcademicCallouts)
    .use(rehypeKatex, { strict: 'ignore' as const, trust: false })
    .use(() => rehypeBidiAndToc(toc, counters))
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(normalized);

  return {
    html: String(file),
    toc,
    mathCount: counters.mathCount,
    katexErrorCount: counters.katexErrorCount,
  };
}
