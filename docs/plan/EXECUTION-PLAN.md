# خطة التنفيذ (Execution plan) — إصلاح MAT114

> **الهدف:** تحويل `docs/review/PROBLEMS.md` إلى إصلاحات مُنجزة دون كسر البناء/الـaudit/الأنواع/المحتوى. **لا بدء بالتنفيذ هنا؛ هذه خطة.** تتبع `docs/plan/TASKS.md`. **التبعيات:** `P-REPO-*` + `P-TS-*` أولاً لأنها تحمي الباقي. كل مهمة لها **معايير قبول** + **تحقق** + **تراجع** + **PR صغير**. الأوامر في `VERIFICATION.md`. **بيئة الوكيل** `AGENTS.md`,`docs/agents/`,`.claude/skills/`.

---

## 0. المبادئ
- **صغير وقابل للعكس.** commit لكل مهمة، بدون خلط. **لا إصلاح فحص بإضعافه.** 
- **الصحة أولاً.** P0 قبل P1/P2/P3. 
- **مصدر الحقيقة.** عدّل المصدر؛ أعد توليد المولّدات؛ لا تعدّل المولّدات يدوياً. 
- **التحقق.** `npm ci && npm run build && npm run export-pdf && npm run audit && npx tsc --noEmit && npx astro check && npm test` قبل الدمج. 
- **الشفافية.** اذكر الملفات/الأوامر/النتائج/المتبقي. 
- **توثيق التغيير.** `CHANGELOG`. 

## 1. خط الأساس (قبل المرحلة 1) — متطلب صارم
```
git init && git add . && git commit -m "chore: baseline snapshot"   # فرع baseline
npm ci
npm run build && npm run export-pdf && npm run audit   # PASS الآن
npx tsc --noEmit                                       # حالياً 3 errors (P-TS-01) - المرحلة 1 يصلحها
```
**`.gitignore` + `README` + `LICENSE` + `AGENTS` + `CHANGELOG`.** `npm run build` حالياً **يمرّ**؛ `audit` **يمرّ**؛ `tsc` **يفشل**. 

## 2. المراحل

### المرحلة 0 — البنية التحتية (P-REPO-*, P-TS-02..04, P-REPO-08..10) [المهمة 8 + typecheck]
**تبعية:** لا شيء. **قبل الكل.** 
- `git init`,`.gitignore`,`.gitattributes`,`.nvmrc`,`engines`. 
- `README`,`LICENSE`,`CONTRIBUTING`,`CHANGELOG`,`SECURITY`. 
- `AGENTS.md`,`.claude/skills`. 
- `CI` (`.github/workflows/ci.yml`: install→build→export-pdf→audit→tsc→astro check→test→lint). 
- `@astrojs/check`,`vitest`,`eslint`,`prettier`, `@types/mathjs` removal, `npm test`/`lint`/`typecheck`. 
- المولّدات لا تُتتبَّع. 
**تحقق:** `npm ci && npm run build && npm run audit && npx tsc --noEmit && npx astro check && npm test`. **تراجع:** `git checkout`. 

### المرحلة 1 — الأنواع (P-TS-01, P-TS-05..09) [المهمة 5]
**تبعية:** 0. 
- أصلح `src/lib/markdown.ts` **3 errors**. 
- `schema` `defineCollection`, `getCollection`. 
- `@types`. `check`. 
**تحقق:** `npx tsc --noEmit` + `npx astro check`. 

### المرحلة 2 — صحة خط البناء P0/P1 (P-DATA-*, P-REPRO-*, P-AUDIT-*) [المهمة 1 + 6]
**تبعية:** 0,1. **الأثر على كل المولّدات.** 
- **P-DATA-01** `splitBidiText` `amp/lt/gt/quot`, escaping. 
- **P-DATA-02/03** `\|` escape-aware cell splitting `extract-formulas`+`build-anki`. 
- **P-DATA-04/05** `cleanOptions` `**وصف الشكل البياني**`, `key:''`. 
- **P-DATA-06..09** `trust`,`throwOnError`,`katex-error`, sanitize. 
- **P-DATA-10..15** order, atomic, `try`, stale, schema. 
- **P-REPRO-01..10.** 
- **P-AUDIT-01..09** `audit` أعد الحساب من المصدر + schema + `try`. 
**تحقق:** `npm run generate-data` deterministic (عدا `generatedAt`); `!grep 'amp</bdi>'`; `!grep '\<bdi.*begin'`; `numCols`; `katexErrors=0`; `audit`. **تراجع.** 
**PR:** فرع `fix/pipeline`. 

### المرحلة 3 — أخطاء المحتوى P0/P1 (P-MATH-*, P-KATEX-*) [المهمة 2]
**تبعية:** 2. 
- `part-04`4.4, `part-06`6.1/6.2, `part-01`1.22/1.23, `part-03`3.1, `part-10`10.3, `part-07`, `part-08`. 
- `，`, `\text{}`,`pre`. 
**تحقق:** `npm run build`; `audit`; `katex-error=0`; `No character metrics` ↓. **PR.** 

### المرحلة 4 — البنك والامتحان (P-DATA-04, P-EXAM-*, P-MATH-12..14) [المهمة 3 + 4]
**تبعية:** 2,3. 
- `cleanOptions` + `figure` + `answer∈options` + `id` unique + `type/source`. 
- `ExamSimulator`: `timer→submitExam`, idempotent, `NaN`, `scratchpad`, `showScratchpad`. 
- persistence `version`+schema+`try`+batch+`orphan`, `mat114-progress-updated`, no `setState` in updater. 
**تحقق:** `npx tsc`,`audit`; unit; `key:''`=0; `&<bdi`. **PR.** 

### المرحلة 5 — مصدر الحقيقة (P-TS-05..07, P-MATH-15, P-REPO-13) [المهمة 7]
**تبعية:** 1. 
- `schema`, `frontmatter`, `getCollection`. 
- `modules-meta` ← frontmatter; `part-08`,`subtitle`. 
- `part-01/10` `<h1>`. 
- `classifyCallout`. 
- remove `assets/part-*.md`. 
**تحقق. PR.** 

### المرحلة 6 — إمكانية الوصول + RTL + i18n (P-A11y-*, P-RTL-*, P-I18N-*, P-LAB-13..15, P-EXAM-15) [المهمة 9]
**تبعية:** 0. 
- skip/`#main`, `aria-*`, `role=tab`, focus, `aria-live`, `lang=en`, `caption`, `noscript`, `prefers-*`, `forced-colors`. 
- RTL inline. 
- i18n. 
**تحقق + screenshot. PR.** 

### المرحلة 7 — SEO + PWA + 404 (P-SEO-*, P-PWA-*) [المهمة 10 (جزء)]
- `site`,`canonical`,`robots`,`sitemap`,OG,JSON-LD,`hreflang`,`noindex`,`404`,`apple-*`,`maskable`,`offline`,`theme-color`. 
**PR.** 

### المرحلة 8 — الأداء (P-PERF-*, P-LAB-16, P-EXAM-18) [المهمة 10 (جزء)]
- `mathjs` dynamic, `client`, split, scoping, `prefetch`, memo/debounce, `networkidle`, fonts, `content-visibility`, timer. 
**PR.** 

### المرحلة 9 — الاختبارات + المختبرات (P-REPO-08, P-LAB-*) [تبعية 1]
- unit `math-normalizer`,`markdown`,`splitBidiText`,`process-questions`,cell splitting,scoring,`mathjs`. 
- e2e smoke. 
- إصلاح رسم المختبرات + `mathjs` + A11y. 
**PR.** 

## 3. ترتيب المهام العشر
انظر `docs/plan/TASKS.md`. ترتيب مقترح مع التبعيات (مهمة8→1→5→...). 

## 4. معايير القبول لكل مرحلة + الإبلاغ + التراجع + PR
`DEFINITION-OF-DONE.md`, `AGENTS.md`. 

## 5. أوامر التحقق
`VERIFICATION.md`. 

## 6. حدود
لا تنفيذ الآن؛ لا أسرار؛ لا تغيير متطلبات بلا موافقة؛ `docs/review/PROBLEMS.md` دليل. 
