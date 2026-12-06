# ما الذي ينقص؟ (What's missing)

## أ. ما ينقص التقرير (`repomix-output.md`)
1. **subset مُعلَن** (`include:[]`, `useGitignore`, `useDefaultPatterns`, `customPatterns` `node_modules/dist/build/.next/.cache/venv/__pycache__/*.pyc`, `repomix-output.md`, `*.log`). ليس كل شيء. 
2. **أزال التعليقات** (`removeComments`) + **الأسطر الفارغة** (`removeEmptyLines`); **أضاف أرقام الأسطر** (`showLineNumbers`) → لا diff/تعليقات. 
3. **ملفات ثنائية مُدرجة دون محتوى** (`*.png/jpg/pdf/svg`, `qa-screenshots`, `unnamed.jpg`, `pwa`, `favicon`, PDF). 
4. **ملفات مستبعدة** `dist`,`node_modules`,`package-lock.json`,`.gitignore`,`qa-screenshots`,`repomix-output`. `package-lock` موجود على القرص. 
5. **`.astro/` المولّدة مضمّنة**. 
6. **`tokenCountTree:true` لكن لا شجرة رموز.** لا `generatedAt`, لا `repomix` version. 
7. **لا نتائج `security.enableSecurityCheck`.** 
8. `git.sortByChanges` بلا أثر (**لا `.git`**). 
9. ليس هذا الملف مصدر حقيقة قابلاً للتحرير. 
(الإعداد المحسّن: `REPOMIX-REPORT-ANALYSIS.md`.)

## ب. ما ينقص المشروع

### بنية المستودع / عمليات
- **ليس git repo.** لا `.git`, `.gitignore`, `.gitattributes`, `.nvmrc`, `engines`, `packageManager`. 
- **لا README**, `CONTRIBUTING`, `LICENSE`, `CODE_OF_CONDUCT`, `CHANGELOG`, `SECURITY.md`. 
- **لا CI** (`.github/workflows`, GitLab...). 
- **لا `npm test`, `lint`, `typecheck`, `format`, `clean`.** لا `vitest/jest`, لا `eslint/prettier/biome`. **`@astrojs/check` غير مثبت.** 
- **المولّدات committed-in-place / غير مُتجاهَلة:** `dist`, `.astro`, `public/data`, `public/anki`, `public/pwa-*`, PDF, `qa-screenshots`, `repomix-output.md`. 
- `@types/mathjs@^9` مع `mathjs@^14`. 

### الصحة والاختبار
- **صفر اختبارات وحدة/تكامل** لـ `math-normalizer`, `markdown`, `process-questions`, `splitBidiText`, `classifyCallout`, `markSteps`, scoring, `mathjs`, `extract-formulas` cell splitting. 
- `audit-build` **أرقام صلبة ذاتية المرجعية**. 
- `visual-qa` لقطات + **طباعة بلا تأكيد** + غير موصول. 
- `npx tsc` **3 errors**; `astro check` غير متاح. 
- لا schema لـ `questions.json`/`glossary.json`/`formulas.json`/`mistakes`. 

### مصدر الحقيقة / المحتوى
- **`src/content.config.ts` بلا `schema`. `getCollection('modules')` غير مستخدم** (`fs.readFileSync` بدلاً منه). 
- **لا YAML frontmatter.** 
- **`MODULES` (modules-meta) يكرر العناوين/العدد + يخالف الملفات** (`part-08`,`part-07`,`jsonModuleNames`,`subtitleAr`). **العدد `10`,`159`,`1-7/8-10` صلب.** 
- **`assets/part-*.md` نسخ مطابقة غير مستخدمة.** 
- `classifyCallout` يصنّف `scope/table/methods` كنظرية. `**Solution Set/Final Answer**` يُخفى في الاسترجاع. 
- `part-01`/`part-10` `<h1>` إضافي. `part-09` Arabic `pre[dir=ltr]`. 
- **مراجع رسوم بلا رسم** (`part-08` مسألة8.1، `part-09` 9.5، M3, M4, M5, `assets/unnamed.jpg` غير مستخدم). 
- **إجابات حرفية بلا خيارات.** `**وصف الشكل البياني**`. `Range/`x in`` فارغ. 

### SEO / PWA / البنية الويب
- **لا `canonical`, `site`, `robots.txt`, `sitemap`, `hreflang`, `noindex`, `robots` meta, `lang=en`, OG, Twitter, JSON-LD.** 
- **لا `404.astro`.** 
- **PWA:** لا `maskable` منفصل، `apple-touch-icon`, `apple-mobile-web-app-*`, `.ico`, `theme-color` dark, `color-scheme`, `navigateFallback`, `offline`, `id/screenshots`, `related_applications`, `apple-*`. 
- **مسارات `/modules/undefined`.** 

### إمكانية الوصول (WCAG)
- **لا skip-link/`#main`, `aria-current`, `aria-pressed`, `aria-expanded`, `aria-live`, `role=tab`, `aria-labelledby`, `<caption>/scope`, `tabindex`, focus-trap/restoration, `inert`, `role=dialog`+`aria-modal`+restoration, `<noscript>`, `<footer>`.** 
- `focus:outline-none`, **`prefers-reduced-motion`, `prefers-contrast`, `forced-colors`, `color-scheme` غير مستخدمة.** `print`. 
- **KaTeX `trust:true`.** mathjs غير مقيّد. 

### RTL / i18n
- **لا طبقة i18n.** نصوص عربية+إنجليزية صلبة. 
- `text-left`, `ml-2`, `pr-*`, `border-r-4`, `right-0/left`, `unicode-bidi` جزئي, `<bdi>` جزئي, `lang=en` غير موجود. `uppercase tracking-wider`. 

### الأداء
- `mathjs` ثقيل, `Mafs`/`KaTeX`/`Cairo` كل صفحة, لا `prefetch`, `client:*` مُستخدم جزئي, لا memo/debounce/Worker, `setInterval`, PWA precache كبير, `networkidle`, no `content-visibility`, `full-book`. 

### الامتحان
- `**وصف الشكل البياني**`, no figures, no answer normalization, no auto-grade written, no `version`, no schema, no `try` uniform, no orphan cleanup, no `mat114-progress-updated`, no cross-tab, no resume scratchpad/session, no shuffle-options/seed, no keyboard canvas, no aria-live, no `prefers-*`, no pause, `NaN`, scoring, `slice(0,25)`, no export, no `mat114-*` consts. 

### خط البناء
- `trust:true`, `throwOnError`,`strict`, escaping order, `\|`, `amp`, no schema, no atomic, no `try`, no `process.exitCode` consistency, `inject-pagefind-sw` idempotent, `npx` network, `networkidle`, PDF, `startsWith`, MIME, `SOURCE_DATE_EPOCH`, no stale cleanup, no `SOURCE_DATE_EPOCH`, hardcoded counts, `part-*` count not checked, KaTeX Arabic warnings not silenced... 

---
*كل عنصر هنا مُتحقَّق من الكود/الإخراج الفعلي.* 
