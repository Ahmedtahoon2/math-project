# التقييم الحيادي الكامل — MAT114 (استناداً إلى `repomix-output.md` + تحقق مباشر)

> لا تعديل في هذا الملف. التفاصيل التقنية في [`PROBLEMS.md`](PROBLEMS.md), [`WHATS-MISSING.md`](WHATS-MISSING.md), [`EVIDENCE.md`](EVIDENCE.md). الخطة في `docs/plan/`.

---

## 1. ما المشروع؟

**MAT114** (`mat114-study-platform`, v1.0.0, private) — منصة تعليمية **ثابتة** لكورس **Analytical Geometry & Calculus I** بالعربية RTL.

**المكدّس:** Astro 5.7 + `@astrojs/react` 4.2, React 19.1, TypeScript 5.8 (`astro/tsconfigs/strict`, `@/*`→`src/*`), Tailwind 4.1, **KaTeX 0.16 + remark-math + rehype-katex + remark-gfm + remark-parse/rehype + `unified` + `unist-util-visit`**, **Mafs 0.21 + mathjs 14 + lucide-react**, **@vite-pwa/astro 1.3 + workbox**, **pagefind 1.3/1.6**, **Playwright 1.51**. خط Cairo. `output:'static'`. مسار `D:\الكلية\math\project\New folder\math project` (**عربي + مسافات**), **ليس git**.

**المحتوى:** 10 وحدات `src/content/modules/part-01..10.md` (Astro collection `modules`, `glob part-*.md`), `src/lib/modules-meta.ts`, `src/lib/markdown.ts` (`renderModuleMarkdown`), `src/lib/math-normalizer.mjs`. كتاب ثابت `full-book`. 
**الميزات:** `/`، `/modules/:slug` (+TOC, scroll-spy, وضع استرجاع, خطوات, glossary tooltip, prev/next, completed), `/exam` (159 سؤالاً، مرشحات، shuffle, مؤقت, instant/end, مقالي ذاتي, hints, scratchpad, mistake tagging, retest, print), `/mistakes`, `/formulas` (+Anki), `/glossary`, `/sandbox`, `/full-book`, PWA, search, dark, sync, offline.
**البيانات:** `assets/MAT114_Question_Bank_Part1.json`+`Part2.json` → `public/data/questions.json`; `public/data/glossary.json`,`formulas.json`; `public/anki/*`; `public/*`. 
**خط البناء:** `prebuild generate-data` → `process-questions`,`build-anki`,`extract-glossary`,`extract-formulas`; `build`→`astro build`+`pagefind`+`inject-pagefind-sw`; `export-pdf`; `audit`. `repomix.config.json`. 

---

## 2. الحكم العام

**مشروع ناضج تقنياً ومحتوىه عالي الجودة**، البناء والـ audit **يمران فعلياً**. العيوب تركّز في **تفاصيل إخراج خط البناء**، **عدد قليل من أخطاء رياضية موضعية**، **صحة الامتحان والحفظ**، **إمكانية الوصول/RTL**، **الأداء**، و**نظافة المستودع**، **لا في البنية الأساسية**. التفصيل في `PROBLEMS.md`.

---

## 3. نقاط القوة

1. **البناء يعمل.** (نُفّذت) `npm run build` → `generate-data` (159/87-72, katexErrors=0, leaks=0, 173 Anki, 217 glossary, 92 formulas) + `astro build` (17 صفحة) + `pagefind` (11 مفهرسة، ar) + `inject-pagefind-sw` + PWA (114 precache + 28 pagefind). `npm run audit` → **ALL BUILD AUDIT CHECKS PASSED** (2538 KaTeX، 0 error، 0 leak، 159، 173، 217، 92، PWA، PDF 110 p). 
2. **خط KaTeX متين.** `normalizeMathDelimiters`, `\(…\)→$…$`,`\[…\]→$$…$$`, `$$` stash, `|→\vert` في جداول, `<bdi dir="ltr">`, `strict:'ignore' trust:true throwOnError:false`, `katex-error` counting, `headingPlainText` يحذف KaTeX من TOC/ids, `singleDollarTextMath`, `allowDangerousHtml`. 
3. **محتوى عربي علمي قوي.** تغطية موضوعية كاملة، تسميات `Definition/Theorem/Proof/Example/Problem`, `خطوات الحل`, `المعكوس/المتباين/الاتصال...`, جداول قوانين، مقارنات، `\mathbb`, `\implies`, `\iff`, `\le/\ge`, `\emptyset`, أرقام غربية، لا أرقام عربية-هندية، `part-07` مراجعة. 
4. **تصميم نظيف.** `MODULES`, `ModuleMeta`, `getModuleByNum/Slug`, `parseModuleNumber`, `renderModuleMarkdown`, `ModuleLabHost`, `modules-meta`، `print-hide`, `@media print`, `book-*`, dark, `Sidebar`, `BaseLayout`. 
5. **التخزين المحلي.** `mat114_mistakes`,`bookmarks`,`completed_modules`,`recall_mode`,`theme`, حدث `mat114-progress-updated`, sync JSON `version:1`, `try/catch` جزئي. 
6. **الأداء الأساسي.** KaTeX وقت البناء، `client:visible`, `client:load`, code-splitting, `networkidle`, `document.fonts.ready`, `nulldelimiter`. 
7. **قابلية التكرار.** `generate-data` حتمي في المحتوى (**تحققت**: متطابق byte-for-byte **عدا `generatedAt`**), بلا شبكة, مع UTF-8/CRLF/`mkdir recursive`, `path.*`, `replace(\\→/)`. `audit`. 
8. **`@vite-pwa/astro`, Pagefind injection, Anki native TSV `#html:true`, `MathJax \( \)`, `export-pdf`, print.** 

---

## 4. المشاكل (ملخص؛ التفصيل في PROBLEMS.md)

| الفئة | أمثلة مختصرة |
|---|---|
| **صحة خط البناء** | `&<bdi…>amp</bdi>;` (`splitBidiText`), `\|` cell splitting, `escape` order, `trust:true`, كتابة قبل `exitCode`, `inject-pagefind-sw` غير idempotent, `generatedAt`, لا atomic |
| **أخطاء رياضية محتوى** | `part-04` مثال4.4 `\sqrt`→`\sqrt[3]`, `part-06` مثال6.1/6.2, `part-01` مثال1.22/1.23 `$$x\in$$`, `part-03` مثال3.1 `Range=`, `part-10` `طريقة C`, `part-07 -1/0`, `طريقة A/C`, `الخطوة 3/4`, `part-06 `，` |
| **KaTeX/Arabic** | 126 «No character metrics», Arabic `\text{}`, Arabic `<pre dir=ltr>`, `\text{}` mixing, `المعكوس…`, `space :` |
| **الامتحان** | timer→`submitExam`, `key:''` (23), `**وصف الشكل**`, no figures, no answer normalization, written self-only, persistence/schema/orphan/event, N localStorage writes, `NaN` timer, `scratchpad`, scoring `total`, `retest`, `showScratchpad` |
| **مختبرات** | رسم ثقب/`NaN`/`hypot`, `m_N`, `m1=m2` vs Mafs, `a=0`, `ln`, `limitA`, mathjs sandbox, no ARIA, RTL, hardcoded, duplication |
| **A11y/RTL/i18n** | no skip/`#main`, `aria-current/pressed/expanded/live`, `role=tab`, focus, `prefers-reduced-motion`, `forced-colors`, `color-scheme`, `lang=en`, `<caption>`, `<noscript>`, `text-left/ml-2/pr`, `border-r`, `uppercase`, `h1` dup, `h1→h3`, no i18n |
| **SEO/PWA** | no canonical/`site`, OG, Twitter, JSON-LD, sitemap, robots, hreflang, `apple-*`, `maskable`, `.ico`, `theme-color` dark, `navigateFallback`, `offline`, `404` |
| **الأداء** | `mathjs` static+`client:load`+667kB, one `ModuleLabHost`, `Katex/Mafs/Cairo` everywhere, `full-book`, `formulas`, PWA precache, per-second, no memo/debounce, no reduced-motion |
| **الأنواع/البنية** | `npx tsc` **3 errors `markdown.ts`**, no `check`, no `@astrojs/check`, `@types/mathjs@9`+`mathjs@14`, `hast` mismatches, no schema, `getCollection` unused, `modules-meta` dup, `part-08`, `scope`, `assets` dup |
| **`audit`** | أرقام صلبة ذاتية المرجعية, يفحص المولّد لا المصدر, يمرّ رغم التلف, `read` بعد `assert`, `latin1` PDF, no freshness, `sw` count |
| **المستودع** | لا git/`.gitignore`/`.gitattributes`, README/LICENSE/CONTRIBUTING/CHANGELOG/CI, لا `test`/`lint`/`typecheck`, `engines`, المولّدات committed, `repomix-output`, `.astro`, PDF, `qa-screenshots`, `assets` dup, `dist`... |

---

## 5. ما الذي ينقص؟ (ملخص؛ التفصيل في WHATS-MISSING.md)

**التقرير:** ثنائيات، مستبعدات، `package-lock`, `.gitignore`, `dist`, `node_modules`, `.astro` مُعلَّمة غير محتوى، شجرة رموز, `generatedAt`, security results, git info, subset. 
**المشروع:** README/LICENSE/CI/.gitignore/git, tests/lint/typecheck, schema/`getCollection`, source-of-truth, `404`, SEO/PWA، A11y/RTL/i18n, `npm test`, offline, `robots/sitemap`, `engines`. 

---

## 6. القرارات المختارة (شفافية)
- لم أسأل؛ اخترت: `docs/`, `.claude/skills/`, `AGENTS.md`, `CONVENTIONAL_COMMITS`, `main`, **لا بدء بالتنفيذ**، اللغة العربية + مصطلحات إنجليزية، **لم أعدّل كوداً**. 
- **ما تحقّقته بنفسي** مُعلَّم في `EVIDENCE.md`؛ ما استنتجته من مراجعات المختبرات/الامتحان/التخطيط/المحتوى/الـscripts موسوم. 
