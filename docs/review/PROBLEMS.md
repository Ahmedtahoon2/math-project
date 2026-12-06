# كتالوج المشاكل (Problems catalog)

**الأساس:** قراءة كاملة + تنفيذ `npm run build`, `npm run audit`, `npx tsc --noEmit`, و5 مراجعات، + فحوصات. **الخطورة:** `P0` صحة/بيانات يجب إصلاحه، `P1` مهم، `P2` متوسط، `P3` تنظيف. **الحالة:** `[ ]`. المعرّفات مستقرة للإحالة من `docs/plan/TASKS.md`. التحقق في `docs/plan/VERIFICATION.md`. الملفات نسبةً لجذر المشروع.

---

## A. صحة خط البناء والإخراج المولّد (Data pipeline correctness)

| ID | خطورة | المشكلة | دليل | الإصلاح |
|---|---|---|---|---|
| **P-DATA-01** | P0 | `&amp;`→`&<bdi dir="ltr" class="en-term"...>amp</bdi>;` (+`lt`,`gt`,`quot`) | `splitBidiText` `src/lib/markdown.ts` ~L262‑298; **222** في `questions.json`, **18** `formulas.json`, **37** `dist`; `hintHtml`,`stepsHtml`,`formulas`. | لا تلتفّ على `amp/lt/gt/quot`; أصلح ترتيب escaping في `renderRichText`. |
| **P-DATA-02** | P0 | `extract-formulas.mjs` يقسم خلايا الجداول على `\|` دون احترام `\|`. | `scripts/extract-formulas.mjs` ~L59/L66; `part-01` `\|x\|`,`\begin{cases}`; `formulas.json` module-1 row4 → **8 cells**; `numCols 4,4,4,8,10,6,6,4`. | تقسيم escape-aware؛ لا split على `\|`; `math-normalizer` **بعد** التقسيم. |
| **P-DATA-03** | P0 | `build-anki.mjs` نفس تقسيم `split('|')`. | `scripts/build-anki.mjs` ~L74; `MAT114_Module_01_Anki.txt`. | كـP-DATA-02. |
| **P-DATA-04** | P0 | `process-questions.mjs` `cleanOptions` لا يزيل `**وصف الشكل البياني / Figure Description**`. | `scripts/process-questions.mjs` ~L126‑132 (يُزيل 3 فقط); **23** سؤالاً `Q-TB-006…Q-TB-038`; `key:''`. | أزل العلامة; لا `key:''`; تحقّق. |
| **P-DATA-05** | P1 | ترتيب escaping: `escapeHtml` ثم Latin-`\b`. | `process-questions` l.100→106‑116; `extract-formulas`. | `amp/lt/gt/quot`; escape `data-term`. |
| **P-DATA-06** | P1 | `KaTeX trust:true` + `throwOnError:false` + `strict:'ignore'`. | `markdown.ts` l.417; `process-questions`; `extract-formulas`. | `trust:false` إن أمكن; أعد عدّ `katex-error`; لا إخفاء. |
| **P-DATA-07** | P1 | `extract-formulas` لا يفحص `katex-error`. | `throwOnError:false`. | أعد عدّ + `exitCode`. |
| **P-DATA-08** | P1 | KaTeX يطبع `No character metrics` للعربية (**126**). | `strict:'ignore'`; `\text{}` sites. | أخرج Arabic خارج `\text{}`/`$…$`; `strict`. |
| **P-DATA-09** | P1 | `allowDangerousHtml` + `set:html`. | `markdown.ts` l.415/419; `formulas.astro`. | sanitize. |
| **P-DATA-10** | P1 | `process-questions` يكتب المخرج **قبل** `exitCode=1`. | l.182→201. | لا كتابة عند فشل؛ atomic. |
| **P-DATA-11** | P1 | `inject-pagefind-sw` **غير idempotent** + `process.exit(0)`. | ~l.9‑41. | marker; `exitCode`. |
| **P-DATA-12** | P2 | `generatedAt` غير حتمي. | `questions/glossary/formulas/anki`. | `SOURCE_DATE_EPOCH`. |
| **P-DATA-13** | P2 | لا atomic writes, لا `try`, لا تنظيف stale. | الكل. | temp+rename; mkdir; clean. |
| **P-DATA-14** | P2 | لا schema للمخرجات. | `questions.json`,`glossary`,`formulas`. | `zod`. |
| **P-DATA-15** | P2 | `localeCompare('en')` ICU. | `extract-glossary`. | sort مستقر. |
| **P-DATA-16** | P3 | KaTeX ليس dependency مباشر؟ (`katex` dep ✓). `npx` `pagefind`. | `package.json`. | pin `pagefind`. |

## B. أخطاء رياضية ومحتوى

| ID | خطورة | المشكلة | ملف | الإصلاح |
|---|---|---|---|---|
| **P-MATH-01** | P0 | مثال4.4 `x^3+2` معكوسه `\sqrt[3]{x-2}` لا `\sqrt{x-2}` (+تحقق). | `part-04.md` L130‑144 | `\sqrt[3]`. |
| **P-MATH-02** | P0 | مثال6.1(2) `\frac{5}{\sqrt{x}}=\frac{5}{x^{1/3}}=5x^{-1/3}`. | `part-06.md` L188‑190 | `x^{1/2}`/`5x^{-1/2}` أو `\sqrt[3]`. |
| **P-MATH-03** | P0 | مثال6.2(2) `8^{2/3}=(\sqrt{8})^2=(2)^2=4`. | `part-06.md` L207‑208 | `(\sqrt[3]{8})^2=\sqrt[3]{64}=4`. |
| **P-MATH-04** | P0 | `**Solution Set:** $$x \in$$`. | `part-01.md` L550 | `x\in[1,7]`. |
| **P-MATH-05** | P0 | `**Solution Set:** $$x \in$$`. | `part-01.md` L565 | `x\in[6,12]`. |
| **P-MATH-06** | P0 | `\text{Range}(f)=`. | `part-03.md` L191 | `[0,3]`. |
| **P-MATH-07** | P1 | `Problem 10.3` `طريقة C` بلا `B`. | `part-10.md` L191/193 | `طريقة B`. |
| **P-MATH-08** | P1 | `m_2=-\frac{1}{0}`. | `part-07.md` L45 | `m_2` غير معرّف. |
| **P-MATH-09** | P1 | `طريقة A/C`. | `part-10`. | A/B. |
| **P-MATH-10** | P2 | `### 3. Three-Step` vs 4. | `part-04`. | 4. |
| **P-MATH-11** | P2 | `Scope & Covered Topics`→نظرية. | `part-07`. +`classifyCallout`. | rename/`note`. |
| **P-MATH-12** | P3 | إجابات حرفية بلا خيارات. | M1,M3-6. | أضف الخيارات/الإجابة. |
| **P-MATH-13** | P1 | **مراجع رسوم غير موجودة.** | `part-08` مسألة8.1، `part-09`9.5، M3 VLT، M4, M5, `unnamed.jpg`. | أضف رسوم/`StaticBookDiagrams`/أعد الصياغة. |
| **P-MATH-14** | P2 | `**وصف الشكل البياني**`. | بنك الأسئلة + `cleanOptions`. | كـP-DATA-04 + `figure`. |
| **P-MATH-15** | P3 | `part-08` `Limits & Continuity (Part 1...)`. | `part-08` + `modules-meta`. | حاصف. |
| **P-MATH-16** | P2 | `part-06` `，`. | `part-06.md` L74 | `،`. |
| **P-MATH-17** | P2 | `Solution Set/Final Answer/...` تصبح خطوات. | `isStepSeparatorNode`. | ضبط العلامات. |

## C. KaTeX / RTL في المحتوى

| ID | خطورة | المشكلة | الإصلاح |
|---|---|---|---|
| **P-KATEX-01** | P1 | Arabic داخل `\text{}` (126 تحذير). | خارج الرياضيات. |
| **P-KATEX-02** | P1 | Arabic في `<pre dir="ltr">`. | `part-09`. |
| **P-KATEX-03** | P2 | `\|x\|` في الجداول + `\vert`. | `\|x\|`. (المُطبَّق يصلح). |
| **P-KATEX-04** | P2 | `\(…\)`,`\[…\]`,`$$`,`$`. | `math-normalizer`. ok. |
| **P-KATEX-05** | P3 | `&` `\begin{cases}` `<br>`. | كـP-DATA. |
| **P-RTL-01** | P1 | `text-left`. | `text-start`. |
| **P-RTL-02** | P1 | `ml-2`,`pr-*`,`pl-*`. | `ms-`,`pe-`,`ps-`. |
| **P-RTL-03** | P2 | `border-r-4`,`border-l`. | `border-inline-start`. |
| **P-RTL-04** | P2 | `right-0`,`left`. | inline. |
| **P-RTL-05** | P3 | `uppercase tracking-wider`. | — |
| **P-RTL-06** | P3 | `←→` semantic. | `aria`. |
| **P-I18N-01** | P1 | no `lang="en"`. | add. |
| **P-I18N-02** | P1 | no i18n layer. | `src/i18n`. |
| **P-I18N-03** | P3 | mixed terms. | glossary. |

## D. الامتحان (ExamSimulator / MistakeBank / ScratchpadCanvas / process-questions)

| ID | خطورة | المشكلة | الإصلاح |
|---|---|---|---|
| **P-EXAM-01** | P0 | انتهاء المؤقت `setExamSubmitted(true)` لا `submitExam`. | `ExamSimulator.tsx` ~L99‑108 → `submitExam`. |
| **P-EXAM-02** | P0 | `key:''`. | P-DATA-04. |
| **P-EXAM-03** | P1 | `scoring` `total` `N`, unanswered excluded, no `%`, written self. | اعرض. |
| **P-EXAM-04** | P1 | written no normalization/auto-grade. | optional. |
| **P-EXAM-05** | P1 | `timer` `NaN`, `max`, `step`, `fraction`, `setInterval` drift, `secondsLeft` dep, no `Date.now`, no pause. | `Number.isFinite`, clamp, cleanup. |
| **P-EXAM-06** | P1 | `submitExam` loops localStorage. | batch. |
| **P-EXAM-07** | P1 | `setItem` outside `try`. | try. |
| **P-EXAM-08** | P1 | `setState` inside `setState` updater. | `toggleBookmark`. |
| **P-EXAM-09** | P1 | no `version` + no shape validation + `catch{}` + partial + orphan + `null`. | `parseStorage`. |
| **P-EXAM-10** | P1 | `mat114-progress-updated` not dispatched by exam/mistakes. | dispatch. |
| **P-EXAM-11** | P2 | `showScratchpad` not reset. | reset. |
| **P-EXAM-12** | P2 | no session persistence + scratchpad. | optional. |
| **P-EXAM-13** | P2 | `retest=mistakes` inside catch + no shuffle. | separate. |
| **P-EXAM-14** | P2 | `savedMistakeIds` saved+auto; no removal. | reconcile. |
| **P-EXAM-15** | P3 | `slice(0,25)`, no `aria`, no keyboard canvas, no `prefers`. | +a11y. |
| **P-EXAM-16** | P3 | `dangerouslySetInnerHTML`. | trusted. |
| **P-EXAM-17** | P3 | hardcoded `159`, `10`,`1-7/8-10`,`mat114_*`, colors. | consts. |
| **P-EXAM-18** | P2 | scratchpad O(n²), no DPR, no undo, `getContext` per event. | rAF. |

## E. المختبرات (labs + FunctionSandbox + ModuleLabHost)

| ID | خطورة | المشكلة | ملف |
|---|---|---|---|
| **P-LAB-01** | P0 | ثقب قابل للإزالة يرسم الخط + `(2,4)`. | `ContinuityAsymptotesLab` L46‑52. |
| **P-LAB-02** | P0 | hole يرسم الخط. | `LimitExplorerLab`. |
| **P-LAB-03** | P1 | `m_N` عند `m_T=0` → null. | `DerivativeTangentLab`. |
| **P-LAB-04** | P1 | `m1=m2` vs Mafs + `NaN` coincident. | `SlopeLab`. |
| **P-LAB-05** | P1 | perp of vertical. | `SlopeLab`. |
| **P-LAB-06** | P1 | `Math.hypot(x,y)\|\|1`→`[0,0]`. | `UnitCircleLab`. |
| **P-LAB-07** | P1 | `a=0`. | `ExpLogTransformLab`. |
| **P-LAB-08** | P1 | `sinc` 1e-4 vs 1e-3. | `LimitExplorerLab`. |
| **P-LAB-09** | P0 | mathjs **unrestricted** + no limit + every keystroke. | `FunctionSandbox`. |
| **P-LAB-10** | P1 | `\bln\(`. | `FunctionSandbox`. |
| **P-LAB-11** | P1 | `Number(...)\|\|0`, no `isFinite`. | `FunctionSandbox`. |
| **P-LAB-12** | P1 | `mathjs` symbolic + central-diff, no differentiable check. | `FunctionSandbox`. |
| **P-LAB-13** | P2 | **no ARIA**, `Mafs` no name, movables no name, no `aria-live`, `aria-pressed`, `role=tab`. | الكل. |
| **P-LAB-14** | P2 | contrast dark, no `prefers`. | hardcoded. |
| **P-LAB-15** | P2 | RTL `<bdi>`,`dir`. | الكل. |
| **P-LAB-16** | P1 | `mathjs` static + `client:load` + one chunk + no memo. | `FunctionSandbox`,`ModuleLabHost`. |
| **P-LAB-17** | P2 | `@types/mathjs@9`. | package. |
| **P-LAB-18** | P3 | `moduleNum` unknown silent. `labId`. | `ModuleLabHost`. |
| **P-LAB-19** | P3 | duplicated buttons/`accent`,`figure`,`toFixed`. | shared. |

## F. إمكانية الوصول (A11y) — `BaseLayout`,`Sidebar`,`[slug]`,`formulas`,`glossary`,`full-book`,`index`

| ID | خطورة | المشكلة |
|---|---|---|
| **P-A11Y-01** | P1 | no skip-link / `#main`. |
| **P-A11Y-02** | P1 | no `aria-current`. |
| **P-A11Y-03** | P1 | no `aria-pressed`/`aria-expanded`/`aria-controls`. |
| **P-A11Y-04** | P1 | no `aria-live`. |
| **P-A11Y-05** | P1 | no `role=tab`. |
| **P-A11Y-06** | P1 | no focus trap/restoration; `inert`. |
| **P-A11Y-07** | P1 | `focus:outline-none`. |
| **P-A11Y-08** | P1 | no `prefers-reduced-motion`. |
| **P-A11Y-09** | P2 | no `prefers-contrast`,`forced-colors`,`color-scheme`. |
| **P-A11Y-10** | P1 | `<h1>` dup; `h1→h3`. |
| **P-A11Y-11** | P2 | `role=dialog`/`aria-modal`. |
| **P-A11Y-12** | P2 | no `<caption>`,`scope`,`tabindex`. |
| **P-A11Y-13** | P2 | `role=tooltip`. |
| **P-A11Y-14** | P3 | no `<noscript>`,`<footer>`. |
| **P-A11Y-15** | P3 | no keyboard scratchpad. |
| **P-A11Y-16** | P3 | `English aria`. |

## G. SEO / PWA

| ID | خطورة | المشكلة |
|---|---|---|
| **P-SEO-01** | P1 | no `canonical`. |
| **P-SEO-02** | P1 | no `site`. |
| **P-SEO-03** | P1 | no `robots.txt`. |
| **P-SEO-04** | P1 | no `sitemap`. |
| **P-SEO-05** | P2 | no OG/Twitter. |
| **P-SEO-06** | P2 | no JSON-LD. |
| **P-SEO-07** | P2 | no `hreflang`. |
| **P-SEO-08** | P2 | no `noindex`. |
| **P-SEO-09** | P1 | no `404.astro`. |
| **P-SEO-10** | P2 | `lang=en`, `theme-color`. |
| **P-PWA-01** | P2 | no `maskable`. |
| **P-PWA-02** | P2 | no `apple-touch-icon`,`apple-*`. |
| **P-PWA-03** | P2 | no `.ico`. |
| **P-PWA-04** | P2 | no `navigateFallback`,`offline`. |
| **P-PWA-05** | P2 | `theme-color` dark. |
| **P-PWA-06** | P3 | `registerSW`. |

## H. الأداء (Performance)

| ID | خطورة | المشكلة |
|---|---|---|
| **P-PERF-01** | P1 | `mathjs` static + `client:load` + 667kB. |
| **P-PERF-02** | P1 | `ModuleLabHost` one chunk. |
| **P-PERF-03** | P1 | `KaTeX/Mafs/Cairo` every page. |
| **P-PERF-04** | P1 | no memo/debounce/Worker. |
| **P-PERF-05** | P2 | `setInterval` per second. |
| **P-PERF-06** | P2 | PWA precache. |
| **P-PERF-07** | P2 | `full-book`,`formulas`. |
| **P-PERF-08** | P2 | `networkidle`. |
| **P-PERF-09** | P3 | no `content-visibility`,`prefetch`. |
| **P-PERF-10** | P3 | chunk warning. |

## I. الأنواع والبنية (TypeScript / structure)

| ID | خطورة | المشكلة |
|---|---|---|
| **P-TS-01** | P0 | `npx tsc` **3 errors `markdown.ts`**. |
| **P-TS-02** | P1 | no `check`. |
| **P-TS-03** | P1 | `@astrojs/check`. |
| **P-TS-04** | P1 | `@types/mathjs@9`. |
| **P-TS-05** | P1 | no `schema`. |
| **P-TS-06** | P1 | `getCollection` unused. |
| **P-TS-07** | P1 | `modules-meta` dup. |
| **P-TS-08** | P2 | `strict` holes. |
| **P-TS-09** | P3 | `.mjs` untyped. |

## J. `audit-build` + قابلية التكرار + export-pdf + السكربتات

| ID | خطورة | المشكلة |
|---|---|---|
| **P-AUDIT-01** | P0 | hardcoded `2538/159/173/92/200/110/10`. |
| **P-AUDIT-02** | P1 | self-referential. |
| **P-AUDIT-03** | P1 | يمرّ رغم التلف. |
| **P-AUDIT-04** | P1 | no schema. |
| **P-AUDIT-05** | P1 | `read` after `assert`. |
| **P-AUDIT-06** | P1 | `katex-error`. |
| **P-AUDIT-07** | P2 | no freshness. |
| **P-AUDIT-08** | P2 | `latin1`. |
| **P-AUDIT-09** | P2 | no PDF check. |
| **P-REPRO-01** | P1 | `inject-pagefind-sw`. |
| **P-REPRO-02** | P1 | `export-pdf` not atomic + `katex`. |
| **P-REPRO-03** | P1 | `networkidle`+Google Fonts. |
| **P-REPRO-04** | P2 | `npx pagefind`. |
| **P-REPRO-05** | P2 | Playwright Chromium. |
| **P-REPRO-06** | P1 | `generatedAt`. |
| **P-REPRO-07** | P2 | static server. |
| **P-REPRO-08** | P2 | `generate-pwa-icons`. |
| **P-REPRO-09** | P1 | no `try`. |
| **P-REPRO-10** | P1 | `trust`. |

## K. نظافة المستودع (Repo hygiene)

| ID | خطورة | المشكلة |
|---|---|---|
| **P-REPO-01** | P1 | not git. |
| **P-REPO-02** | P1 | no `.gitignore`. |
| **P-REPO-03** | P1 | no `.gitattributes`. |
| **P-REPO-04** | P1 | no README. |
| **P-REPO-05** | P1 | no LICENSE. |
| **P-REPO-06** | P2 | no CONTRIBUTING/CHANGELOG. |
| **P-REPO-07** | P1 | no CI. |
| **P-REPO-08** | P0 | no `test`. |
| **P-REPO-09** | P1 | no `lint`. |
| **P-REPO-10** | P1 | no `typecheck`. |
| **P-REPO-11** | P2 | no `engines`. |
| **P-REPO-12** | P2 | generated committed. |
| **P-REPO-13** | P2 | `assets/part-*`. |
| **P-REPO-14** | P2 | `repomix-output`. |
| **P-REPO-15** | P2 | `qa-screenshots`,`dist`,`.astro`. |
| **P-REPO-16** | P2 | no `.nvmrc`. |

## L. تقرير repomix
انظر [`REPOMIX-REPORT-ANALYSIS.md`](REPOMIX-REPORT-ANALYSIS.md) + [`WHATS-MISSING.md`](WHATS-MISSING.md). 

## M. عيوب صغيرة معلّقة
`part-04` `انعكاس/إنعكاس`, `المعكوس الجمعي/الضربي`, `part-05`,`part-03`,`part-06` terms; `الدورة/الزمن`; `Dom/Ran`,`or/OR`,`LHS/RHS`,`DNE/D.N.E`; `-`vs`–`; `space :`; `or/and`; `Even/Even`; `n∈N/Z`; `[-A,A]`; `part-08` meta; `jsonModuleNames`. → `P3`, يمكن دمجها في مهمة المحتوى. 
