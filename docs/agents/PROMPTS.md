# Prompts جاهزة للصق (Ready-to-paste prompts)

> للوكيل AI. **اقرأ `AGENTS.md` + `docs/plan/` + `docs/review/PROBLEMS.md` + `.claude/skills/<id>/SKILL.md` أولاً. لا تعدّل مولّداً. لا تضعف فحصاً. PR صغير. `npm ci`.** التحقق `npm run build && npm run audit && npx tsc --noEmit && npx astro check && npm test`. التقرير عربي.

---

## بداية عامة
```
اقرأ AGENTS.md و docs/README.md و docs/plan/EXECUTION-PLAN.md و docs/plan/TASKS.md و docs/review/PROBLEMS.md و docs/review/EVIDENCE.md.
المشروع MAT114 (Astro 5 + React 19 + TS + Tailwind 4 + KaTeX + RTL Arabic). ليس git. الجذر: D:\الكلية\math\project\New folder\math project.
اختر أول مهمة [ ] في docs/plan/TASKS.md احتراماً للتبعيات. [~] ثم [x]. لا تعدّل المولّدات. لا تضعف الفحوص.
نفّذ واحدة فقط. تحقق: npm ci && npm run build && npm run export-pdf && npm run audit && npx tsc --noEmit && npx astro check && npm test.
أبلغ: ما غيّرته، لماذا، كيف تحققت (أوامر+النتيجة)، ما لم تفعله، المتبقي. 
```

---

## مهمة 8 — البنية
```
نفّذ مهمة8 (docs/plan/TASKS.md + .claude/skills/mat114-repo-hygiene). git init -b main; baseline; .gitignore; .gitattributes; .nvmrc; engines; README; LICENSE; CONTRIBUTING; CHANGELOG; SECURITY; AGENTS.md; CI(.github/workflows/ci.yml: npm ci→playwright→build→export-pdf→audit→tsc→astro check→test→lint); npm test/lint/typecheck. لا مولّد tracked. لا مولّد معدّل. تحقق npm ci. 
```

## مهمة 5 — typecheck
```
نفّذ مهمة5 (.claude/skills/mat114-typecheck). أصلح 3 errors src/lib/markdown.ts (L303 never.split, L396 Doctype→ElementContent, L417 rehypeKatex). @astrojs/check + "typecheck": npx astro check. أزل @types/mathjs@9. npx tsc --noEmit exit 0 + npx astro check. لا as any/@ts-ignore. 
```

## مهمة 1 — pipeline
```
نفّذ مهمة1 (.claude/skills/mat114-pipeline-data-fix). splitBidiText amp/lt/gt/quot; escaping order; KaTeX trust; sanitize. extract-formulas + build-anki escape-aware \| cell splitting. cleanOptions **وصف الشكل البياني** + key:''. أعد generate-data. !grep amp</bdi>; !grep \<bdi.*begin; key''=0. npx tsc + npm run build + audit. 
```

## مهمة 3 — البنك
```
نفّذ مهمة3. process-questions validation: answer∈options, id unique, type,source,moduleNum, hint/steps; cleanOptions; figure; katexErrors=0,leaks=0; total===length; trust. 
```

## مهمة 4 — الامتحان
```
نفّذ مهمة4 (.claude/skills/mat114-exam-persistence-fix). timer→submitExam; submitExam idempotent; NaN; showScratchpad; scratchpad; batch; try; localStorage version+schema; no setState in updater; orphan; mat114-progress-updated. npx tsc + audit + reload + corrupt storage. 
```

## مهمة 2 — محتوى
```
نفّذ مهمة2 (.claude/skills/mat114-content-math-fix). src/content/modules. part-04 4.4 \sqrt→\sqrt[3]; part-06 6.1/6.2; part-01 1.22/1.23; part-03 3.1; part-10 10.3; part-07; part-08; ，→،; Arabic خارج \text{}/pre. لا assets. npm run build + audit + katex-error=0 + No character metrics↓. 
```

## مهمة 7 — مصدر
```
نفّذ مهمة7 (.claude/skills/mat114-content-source-of-truth). schema; frontmatter; getCollection; modules-meta←frontmatter; part-08; part-01/10 h1; classifyCallout; remove assets/part-*.md. 
```

## مهمة 9 — A11y
```
نفّذ مهمة9 (.claude/skills/mat114-a11y-rtl-i18n). skip/#main; aria-current/pressed/expanded/controls/live; role=tab; focus; noscript; footer; caption; scope; prefers-*; forced-colors; lang=en; h1; RTL inline; i18n. 
```

## مهمة 10 — أداء+SEO
```
نفّذ مهمة10 (.claude/skills/mat114-performance-seo-pwa). mathjs dynamic; client; split; scoping; prefetch; memo; networkidle; PWA; content-visibility. site; canonical; robots; sitemap; OG; JSON-LD; hreflang; noindex; 404; apple-*; maskable; theme-color. 
```

## مهمة 6 — audit
```
نفّذ مهمة6 (.claude/skills/mat114-audit-reproducibility). audit recompute-from-source; schema; try; no-write-before-fail; katex-error; inject idempotent; atomic; SOURCE_DATE_EPOCH; no hardcoded counts. build 2x deterministic + audit. 
```

## مراجعة فقط
```
راجع <files> حيادياً مقابل docs/review/PROBLEMS.md + AGENTS. أعطِ P-IDs + خطورة + دليل + إصلاح + تحقق. لا تعدّل. 
```
