# دليل (Evidence) — ما تحقّقته بنفسي مقابل ما استُنبط

تاريخ الفحص: 2026-12-03. Node v24.22.3, npm 12.2.3, Windows. البيئة `D:\الكلية\math\project\New folder\math project`. المشروع **ليس git**. **لم أعدّل أي ملف مشروع.** (لمست `AGENTS.md`,`docs/`,`.claude/skills/` الجديدة فقط.)

## A. تحققت بنفسي (أوامر + النتيجة)

### `npm run build` (نجح)
```
[process-questions] Processed 159 questions (MCQ=87, Written=72), katexErrors=0, leaks=0
[build-anki] Generated 173 Anki cards across 10 modules + MAT114_All_Modules_Anki.txt
[extract-glossary] Generated 217 bilingual glossary entries.
[extract-formulas] Extracted 92 formula rows across 10 modules.
... No character metrics for 'X' in style 'Main-Regular' and mode 'text'  (126 Arabic; KaTeX stderr; build still OK)
... [WARN] Some chunks are larger than 500 kB: dist/_astro/FunctionSandbox.*.js 667.10 kB (gzip 192.55)
[build] 17 page(s) built in ~70s ; PWA precache 114 entries ~19290.74 KiB + 28 pagefind
Running Pagefind v1.6.0 ... Indexed 1 language (ar); Total 11 pages; 8048 words; 0 filters
[inject-pagefind-sw] Added 28 Pagefind artifacts to dist/sw.js precache manifest.
```

### `npm run audit` (نجح)
```
PASS Built module page exists module-01..10
PASS All 2538 KaTeX expressions rendered across 10 modules (got 2538)
PASS Zero .katex-error elements (got 0); Zero raw LaTeX leaks (got 0)
PASS All 159 questions present in dist/data/questions.json
PASS Anki master deck valid header + 173 cards; Glossary 217; Formulas 92
PASS PWA manifest + sw.js + pagefind precache + questions + Anki; INFO sw precache=28
PASS MAT114_Complete_Study_Book.pdf exists; PDF size=3051 KB, pages=110; >=40
ALL BUILD AUDIT CHECKS PASSED.
```

### `npx tsc --noEmit -p tsconfig.json` (**فشل exit 1**)
```
src/lib/markdown.ts(303,39): error TS2339: Property 'split' does not exist on type 'never'.
src/lib/markdown.ts(396,29): error TS2345: Argument of type 'Comment | Raw | Doctype' is not assignable to 'ElementContent'.
src/lib/markdown.ts(417,23): error TS2345: '{strict:"ignore";trust:true;throwOnError:...}' is not assignable to '[boolean] | [options?: Readonly<Options>...]'.
```
- `@astrojs/check` **غير موجود** في node_modules. لا `check` script. `astro build` **لا يفحص الأنواع**.
- `@types/mathjs@^9.4.2` مع `mathjs@^14.9.1`. 

### تلف `&amp;` (مؤكّدته في المخرج و `dist`)
- `&<bdi ...>amp</bdi>;` counts: `public/data/questions.json` **222**, `public/data/formulas.json` **18**, `dist` files **37**, built `/formulas` `\<bdi` **28**. 
- `hint`/`question`/`steps` **raw سليمة**؛ `hintHtml`/`stepsHtml`/`formulas` **معطوبة**. `splitBidiText`. 

### تلف خلايا `formulas.json` (مؤكّدته)
- `part-01` module-1 row4 `\|x\|`,`\begin{cases}...&...\end{cases}` → `formulas.json` row has **8 cells**; `numCols=4,4,4,8,10,6,6,4`; `\<bdi...begin</bdi>`, `&<bdi...amp</bdi>;`, `&<bdi...lt</bdi>;`, `\<bdi...end</bdi>`. built `/formulas` `\<bdi`=28. 
- `extract-formulas.mjs` `split('|')`. 

### `key:''` (مؤكّدته)
- `process-questions.mjs` `cleanOptions` 3 markers; `optionsHtml.key=''`; **23** `Q-TB-006…Q-TB-038`; raw `options` retains `**وصف الشكل البياني / Figure Description**`. 

### `assets/part-*.md` مكرر (مؤكّدته)
- 10/10 **IDENTICAL SHA256**; متطابق byte-for-byte; **لا سكربت يقرأ `assets/part-*.md`**; source `src/content/modules`. 

### قابلية التكرار `generate-data` (تجريبي)
- snapshot `public/data`+`public/anki`; `npm run generate-data`; diff → **نفس القائمة; متطابق byte-for-byte عدا `generatedAt`**; exit 0. (استُعيد الأصل.) 

### هيكل المستودع
- `public/`,`src/`,`scripts/`,`assets/`,`qa-screenshots/`,`dist`,`.astro`,`node_modules`,`package-lock.json`,`astro.config.mjs`,`package.json`,`repomix.config.json`,`tsconfig.json`,`MAT114_Complete_Study_Book.pdf`,`repomix-output.md`. **لا `.git`,`.gitignore`,`.gitattributes`,README,LICENSE,CI,`tests/`.** `.astro` only hidden. 

### repomix
- التفاصيل `REPOMIX-REPORT-ANALYSIS.md`. 

## B. ما استُنبط من مراجعات عميقة (قراءة كاملة، ملفات غير معدّلة)
**الامتحان**، **المختبرات**، **التخطيط/الصفحات**، **السكربتات**، **المحتوى**. (ملخصات كاملة في `PROBLEMS.md`.) مؤشرات لا أعيدها هنا. 

## C. ما لم أتحقق منه / حدود الثقة
- **لم أنفّذ الإصلاحات.** 
- **لم أتحقق من tracking الـ git** (لا `.git`). 
- **عرض Arabic في PowerShell** (`????`) **encoding console فقط**; `read`/`node`/UTF-8 سليم. 
- **لم أشغّل `npx astro check`** (غير مثبت/شبكة). 
- **لم أختبر المتصفح بصرياً** (لا تشغيل `visual-qa` يدوياً هنا); الاستنتاجات الـA11y من الكود. 
- `@astrojs/check`,`vitest`,`zod` غير موجودة. 
- `MAT114_Complete_Study_Book.pdf` لم يُعاد توليده هنا؛ `audit` يتحقق الوجود/الصفحات فقط. 
