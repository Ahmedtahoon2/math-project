# المهام (Tasks) — `[ ]` → `[~]` → `[x]`

> الترتيب بالأولوية مع احترام التبعيات (`docs/plan/EXECUTION-PLAN.md`). المعرّفات في `docs/review/PROBLEMS.md`. **بداية نظيفة:** `npm ci`. **قبل أي شيء:** `git init` + baseline. التحقق: `docs/plan/VERIFICATION.md`. **لا تعدّل مولّد.** **لا تضعف فحص.** **PR صغير.**

---

## المهام العشر التالية (المطلوبة) — بالترتيب

### [ ] مهمة 1 — إصلاح تلف إخراج خط البناء (P-DATA-01..05, P-DATA-09)
**هدف:** `&<bdi…>amp</bdi>;` + `\|` + escaping order + `trust`. 
**الملفات:** `src/lib/markdown.ts`(`splitBidiText`,`walkBidi`,`rehypeStringify`), `scripts/process-questions.mjs`, `scripts/extract-formulas.mjs`, `scripts/build-anki.mjs`, `src/pages/formulas.astro`. 
**الخطوات:**
1. `splitBidiText`: لا تلتفّ على `amp/lt/gt/quot`; `escape-data-term`. 
2. `escapeHtml`→KaTeX→Latin-wrapping (stash). 
3. `extract-formulas`/`build-anki`: تقسيم خلايا **escape-aware** (لا split `\|`); `\math-normalizer` بعد. 
4. `cleanOptions`: `**وصف الشكل البياني / Figure Description**`. (هذا أيضاً مهمة3 جزء). 
5. `katex trust` إن أمكن `false`. sanitize. 
**تحقق:** `npm run generate-data`; `npx tsc`; `npm run build`; `audit`; `!grep 'amp</bdi>'`; `!grep '\<bdi.*begin'`; `key:''`=0; `numCols`. 
**تراجع:** revert. **PR `fix/pipeline-output`.** **تبعية:** مهمة8(+5).

### [ ] مهمة 2 — تصحيح أخطاء المحتوى الرياضي (P-MATH-*, P-KATEX-*)
**الملفات:** `src/content/modules/part-01..10.md`. 
**الخطوات:** `part-04`4.4 `\sqrt`→`\sqrt[3]`; `part-06`6.1/6.2; `part-01`1.22/1.23 `x∈[…]`; `part-03`3.1 `Range=`; `part-10`10.3 `طريقة B`; `part-07`; `part-08`; `part-06 `，`→`،`; Arabic خارج `\text{}`/`pre`. (انظر `PROBLEMS.md` B/C.) **لا `assets/part-*`.** 
**تحقق:** `npm run build`; `audit` `katex-error=0`,`leaks=0`; `No character metrics` ↓; `grep`. **PR `fix/content-math`.** **تبعية:** مهمة1.

### [ ] مهمة 3 — تنظيف بنك الأسئلة (P-DATA-04, P-DATA-14, P-MATH-12..14)
**الملفات:** `scripts/process-questions.mjs`, `assets/MAT114_Question_Bank_Part1.json`,`Part2.json`, `src/components/exam/ExamSimulator.tsx`. 
**الخطوات:** `cleanOptions` + `key:''`; `**وصف الشكل البياني**`; `figure`; `answer∈options`, `id` unique, `type`,`source`, `moduleNum`, `hint`,`steps`; `Lecture`; `mcqCount/writtenCount`. 
**تحقق:** `key:''`=0; `katexErrors=0,leaks=0`; `total===length`; `audit` `159` (أو أعد حساب); `npx tsc`. **PR.** **تبعية:** مهمة1.

### [ ] مهمة 4 — إصلاح صحة وحفظ الامتحان (P-EXAM-01..14, P-EXAM-18)
**الملفات:** `src/components/exam/ExamSimulator.tsx`,`MistakeBank.tsx`,`ScratchpadCanvas.tsx`. 
**الخطوات:** `timer→submitExam`; `submitExam` idempotent; `NaN`/`Number.isFinite`; reset `showScratchpad`; `scratchpad`; batch `localStorage`; `try`; **`version`+schema+`parseStorage`**; no `setState` in updater; `orphan`; `mat114-progress-updated`; `savedMistakeIds` reconcile; `retest`. 
**تحقق:** `npx tsc`; `audit`; `reload`; corrupt storage; `submitExam` once; `grep`. **PR.** **تبعية:** مهمة3.

### [ ] مهمة 5 — تشغيل typecheck + إصلاح الأنواع (P-TS-*, P-LAB-17)
**الملفات:** `src/lib/markdown.ts`, `package.json`, `tsconfig.json`, `src/content.config.ts`. 
**الخطوات:** أصلح **3 errors**; `@astrojs/check` + `check`; `npx astro check`; أزل `@types/mathjs@9`; `schema`. 
**تحقق:** `npx tsc --noEmit` **exit 0**; `npx astro check`. **PR.** **تبعية:** مهمة8.

### [ ] مهمة 6 — إصلاح `audit-build` + قابلية التكرار (P-AUDIT-*, P-REPRO-*, P-DATA-10..13)
**الملفات:** `scripts/audit-build.mjs`,`scripts/inject-pagefind-sw.mjs`,`scripts/export-pdf.mjs`,`scripts/process-questions.mjs`,`scripts/extract-*`,`scripts/build-anki.mjs`. 
**الخطوات:** احسب من المصدر; schema; `try`; no-write-before-fail; `inject` idempotent+`exitCode`; atomic; `katex-error`; `SOURCE_DATE_EPOCH`; `npx`/Playwright/fonts; `startsWith`; MIME. 
**تحقق:** `npm run build` 2× deterministic; `audit`. **PR.** **تبعية:** مهمة8.

### [ ] مهمة 7 — مصدر حقيقة واحد للمحتوى (P-TS-05..07, P-MATH-15.., P-REPO-13, P-MATH-11)
**الملفات:** `src/content.config.ts`,`src/content/modules/*`,`src/lib/modules-meta.ts`, `src/lib/markdown.ts`, `assets/part-*.md`. 
**الخطوات:** `schema`+`z`; frontmatter; `getCollection`; `modules-meta`←frontmatter; `part-08`; `subtitle`; `part-01/10` `<h1>`; `classifyCallout`; `<h1>`; **أزل `assets/part-*.md`.** 
**تحقق:** `npx astro check`; `audit`; `katex`. **PR.** **تبعية:** مهمة5.

### [ ] مهمة 8 — إضافة البنية التحتية للمشروع (P-REPO-*)
**الملفات:** `.git`,`.gitignore`,`.gitattributes`,`README.md`,`LICENSE`,`CONTRIBUTING.md`,`CHANGELOG.md`,`.github/`,`.nvmrc`,`package.json`, `docs/`. 
**الخطوات:** `git init`; `.gitignore` (`node_modules`,`dist`,`.astro`,`public/data`,`public/anki`,`public/pwa-*`,PDF,`qa-screenshots`,`*.log`,`repomix-output`...); `.gitattributes`; **README**; **LICENSE**; `CHANGELOG`; `CONTRIBUTING`; **CI** `npm ci→build→export-pdf→audit→tsc→astro check→test→lint`; `engines`+`.nvmrc`; `test`. (`docs/plan/GIT-AND-BRANCHING.md`.) 
**تحقق:** `npm ci`; CI. **PR.** **تبعية:** لا شيء. **الأول.**

### [~] مهمة 9 — إمكانية الوصول + RTL + i18n (P-A11y-*, P-RTL-*, P-I18N-*, P-LAB-13..15, P-EXAM-15)
> **تم تخطيها من قبل المستخدم في جلسة التنفيذ («تجاهل تنفيذ A11y + i18n»).** تبقى في `docs/review/PROBLEMS.md` + `.claude/skills/mat114-a11y-rtl-i18n` لاحقاً.
**الملفات:** `src/layouts/BaseLayout.astro`,`src/components/Sidebar.astro`,`src/components/GlossaryBrowser.tsx`,`src/pages/*`,`src/styles/global.css`, labs, exam. 
**الخطوات:** skip/`#main`; `aria-current/pressed/expanded/controls/live`,`role=tab`,`aria-labelledby`,`aria-modal`+trap+restoration,`inert`,`<noscript>`,`<footer>`; `caption`,`scope`,`tabindex`; `focus-visible`; `prefers-reduced-motion`,`prefers-contrast`,`forced-colors`,`color-scheme`; `lang=en`; `h1`; RTL inline `text-start`,`ms-`,`pe-`,`ps-`,`border-inline-start`, remove `text-left/ml/pr`,`uppercase`; **i18n `src/i18n`.** 
**تحقق:** `npx astro check`; keyboard; `screenshot`. **PR.** **تبعية:** مهمة8.

### [ ] مهمة 10 — الأداء + SEO + PWA + 404 (P-PERF-*, P-LAB-16, P-EXAM-18, P-SEO-*, P-PWA-*)
**الملفات:** `src/components/labs/FunctionSandbox.tsx`,`ModuleLabHost.tsx`,`src/layouts/BaseLayout.astro`,`astro.config.mjs`, `public/`, `src/pages/404.astro`, labs. 
**الخطوات (أداء):** `mathjs` dynamic + `client`, split, scoping Cairo/KaTeX/Mafs, `prefetch`, memo/debounce/Worker, `setInterval`, `networkidle`, PWA, `full-book`,`formulas`, `content-visibility`, `prefers-reduced-motion`. 
**الخطوات (SEO/PWA):** `site`,`canonical`,`robots`,`sitemap`,OG,Twitter,JSON-LD,`hreflang`,`noindex`,`lang=en`,**`404`**,`apple-touch-icon`,`apple-*`,`maskable`,`.ico`,`theme-color` dark,`color-scheme`,`navigateFallback`,`offline`,`theme`,`rel=prev/next`. 
**تحقق:** `npm run build`; `audit`; `screenshot`. **PR(s).** **تبعية:** مهمة8.

---

## ملاحظة ترتيب
**المهمة8 (بنية)** لا تعتمد على شيء → أولاً. ثم **5 (أنواع)** + **1 (pipeline)**. ثم **3/4/2**. ثم **7**. ثم **9/10**. ثم **6**. (المهمة6 بعد 1.) 

---

## Backlog كامل (من `PROBLEMS.md`)

### A P-DATA — `[ ]`
- [ ] P-DATA-01 `&amp;`/`splitBidiText`
- [ ] P-DATA-02 `\|` extract-formulas
- [ ] P-DATA-03 `\|` build-anki
- [ ] P-DATA-04 `**وصف الشكل البياني**`/`key:''`
- [ ] P-DATA-05 escaping order
- [ ] P-DATA-06 `trust`
- [ ] P-DATA-07 `katex-error`
- [ ] P-DATA-08 Arabic metrics
- [ ] P-DATA-09 `allowDangerousHtml`/sanitize
- [ ] P-DATA-10 write-before-`exitCode`
- [ ] P-DATA-11 `inject-pagefind-sw`
- [ ] P-DATA-12 `generatedAt`
- [ ] P-DATA-13 atomic/stale
- [ ] P-DATA-14 schema
- [ ] P-DATA-15 `localeCompare`
- [ ] P-DATA-16 pin `pagefind`

### B P-MATH
- [ ] P-MATH-01..05 (P0 content)
- [ ] P-MATH-06..13
- [ ] P-MATH-14 `key` + figure
- [ ] P-MATH-15 `part-08`
- [ ] P-MATH-16 `，`
- [ ] P-MATH-17 steps
- [ ] P-MATH-18 `Range`/`x in` (subset 4/5/6)
- [ ] small P3 terms

### C P-KATEX/P-RTL/P-I18N
- [ ] P-KATEX-01..05; P-RTL-01..06; P-I18N-01..03

### D P-EXAM
- [ ] P-EXAM-01..18

### E P-LAB
- [ ] P-LAB-01..19

### F P-A11y `[ ]`
- [ ] P-A11Y-01..16

### G P-SEO/PWA `[ ]`
- [ ] P-SEO-01..10; P-PWA-01..06

### H P-PERF `[ ]`
- [ ] P-PERF-01..10

### I P-TS `[ ]`
- [ ] P-TS-01..09

### J P-AUDIT/P-REPRO `[ ]`
- [ ] P-AUDIT-01..09; P-REPRO-01..10

### K P-REPO `[ ]`
- [ ] P-REPO-01..16

### L repomix `[ ]`
- [ ] apply `REPOMIX-REPORT-ANALYSIS.md` config; re-run after cleanup

---

## تعليمات العمل للوكيل
اقرأ `AGENTS.md`,`docs/plan/EXECUTION-PLAN.md`,`docs/review/PROBLEMS.md`,`docs/agents/AGENT-GUIDE.md`,`.claude/skills/<id>/SKILL.md`. `[ ]→[~]→[x]` + ملاحظة تحقق. PR صغير. `npm ci && npm run build && npm run export-pdf && npm run audit && npx tsc --noEmit && npx astro check && npm test`. 
