# AGENTS.md — تعليمات لوكلاء الذكاء الاصطناعي العاملين على MAT114

> هذا الملف هو نقطة الدخول لأي وكيل AI (Claude Code, OpenCode, Cursor, Cline, Aider, إلخ). اقرأه قبل أي تعديل. النسخة العربية أولاً؛ المصطلحات التقنية بالإنجليزية.

---

## 1. ما هذا المشروع؟

**MAT114** — منصة تعليمية **ثابتة (Static)** بـ **Astro 5 + React 19 + TypeScript + Tailwind CSS 4**، عربية **RTL**، لكورس رياضيات جامعي *Analytical Geometry & Calculus I*. الميزات: 10 وحدات Markdown بـ **KaTeX**، **محاكي امتحانات**، **مختبرات تفاعلية** (Mafs + mathjs)، **بنك أخطاء**، **معجم ثنائي اللغة**، **ورقة قوانين + Anki**، **كتاب كامل للطباعة/PDF**، **PWA + Pagefind**، **مزامنة JSON**. التفاصيل: `docs/review/REVIEW-REPORT.md`.

## 2. الخطة والمهام

- خطة التنفيذ الكاملة: `docs/plan/EXECUTION-PLAN.md`.
- المهام العشر الأولى + الـ backlog: `docs/plan/TASKS.md`.
- معايير الإنجاز: `docs/plan/DEFINITION-OF-DONE.md`.
- كيف تتحقق: `docs/plan/VERIFICATION.md`.
- بيئة الوكيل: `docs/agents/AGENT-GUIDE.md`. المهارات: `.claude/skills/*/SKILL.md` (فهرس `docs/agents/SKILLS-INDEX.md`). Prompts جاهزة: `docs/agents/PROMPTS.md`.
- لا تبدأ إلا من **مهمة غير مكتملة**، واتبع **التبعيات** في `docs/plan/EXECUTION-PLAN.md`. عند البدء علام `[ ]`→`[~]`, وعند الإنجاز `[x]` مع ملاحظة التحقق.

## 3. قواعد صارمة (لا تُكسر)

1. **لا تعدّل الملفات المولّدة يدوياً.** تُولَّد بـ `npm run generate-data` / `npm run build`:
   - `public/data/questions.json`, `public/data/glossary.json`, `public/data/formulas.json`
   - `public/anki/*`, `public/pwa-192x192.png`, `public/pwa-512x512.png`
   - `dist/`, `.astro/`, `dist/pagefind`, `dist/sw.js`, `dist/workbox-*`
   - `MAT114_Complete_Study_Book.pdf` (عبر `npm run export-pdf`)
   عدّل **المصدر** ثم أعد التوليد.
2. **مصدر الحقيقة للمحتوى:** `src/content/modules/part-*.md`. `assets/part-*.md` نسخ مطابقة **غير مستخدمة**. `src/content.config.ts` + `modules-meta.ts` للبيانات. بنك الأسئلة: `assets/MAT114_Question_Bank_Part1.json` + `Part2.json`.
3. **KaTeX:** `$...$`/`$$...$$`, `\(...\)`/`\[...\]`; لا تضع نص عربي داخل `\text{}` أو `$...$`; `|x|` داخل الجداول `\|x\|` أو `\vert`; لا تعتمد على `throwOnError:false` لإخفاء خطأ. راجع `src/lib/markdown.ts` + `src/lib/math-normalizer.mjs`.
4. **RTL/Arabic:** `dir="rtl" lang="ar"`؛ `<bdi dir="ltr">` للرياضيات والإنجليزية؛ استخدم `padding-inline-start`, `margin-inline-start`, `border-inline-start`, `text-start`، لا `left/right`, `pl/pr`, `ml/mr`, `text-left`. لا `uppercase tracking-wider` على عربي. `lang="en"` على الإنجليزي. رقم السنة/العد في `<bdi>`.
5. **A11y / i18n:** **مؤجَّلة حالياً بطلب المستخدم** (لا تنفيذ A11y + i18n الآن). القاعدة المستقبلية: أزرار `<button type="button">`, `aria-*`, `aria-live`, `aria-current`, `aria-pressed`, `aria-expanded`, `role="tab"`, `<caption>/scope`, `<label>`, `alt`, `<noscript>`, `prefers-reduced-motion`, `forced-colors`, `color-scheme`، وطبقة `lang="en"`/i18n. لا `focus:outline-none`. (RTL العربية القاعدة 4 ليست «i18n».) المهارة `.claude/skills/mat114-a11y-rtl-i18n` متاحة لاحقاً.
6. **localStorage:** مفاتيح `mat114_*`; **version + تحقق من الشكل + try/catch**; لا `setItem` داخل `setState` updater; أرسل `mat114-progress-updated`. لا تغيّر أسماء المفاتيح بدون migration.
7. **الأمان:** `trust:false` للـ KaTeX إن أمكن; لا `dangerouslySetInnerHTML` على بيانات غير موثوقة; `mathjs` مقيّد (`import` whitelist, `limitSize`, no `evaluate`, timeout); لا أسرار في الكود/السجلات/commits. هذه منصة ثابتة.
8. **الحدود:** لا تكسر `npm run build`, `npm run audit`, `npx tsc --noEmit`, `npx astro check`. لا تضعف فحصاً لتمريره؛ إذا كان الفحص خاطئاً، أصلحه علناً واشرح لماذا. لا تغيّر متطلباً دون موافقة.
9. **الأسلوب:** عربية صحيحة، أسلوب علمي، عناوين واضحة، `خطوات الحل`, callouts `> **Definition…**`, `المثال/مسألة`, `النظرية`, `البرهان`. لا تترك `TODO` بدون مهمة في `docs/plan/TASKS.md`.
10. **التغيير الصغير:** التزم بأسلوب المشروع؛ لا إعادة هيكلة غير مطلوبة؛ أبقِ الـ diff صغيراً. اشرح الأثر وكيف تحققت. لا تدّعي نجاحاً لم تشغّله.

## 4. الأوامر

```bash
npm ci                         # التثبيت (node_modules موجود عادةً)
npm run dev                    # خادم التطوير
npm run generate-data          # process-questions + build-anki + extract-glossary + extract-formulas
npm run build                  # generate-data + astro build + pagefind + inject-pagefind-sw
npm run audit                  # فحوصات ما بعد البناء (يتطلب dist + PDF)
npm run export-pdf             # Playwright → MAT114_Complete_Study_Book.pdf
npx tsc --noEmit -p tsconfig.json
npx astro check                # يتطلب @astrojs/check
node scripts/generate-pwa-icons.mjs
node scripts/visual-qa.mjs [outDir]
```

**بيئة نظيفة:** `npm ci && npm run build && npm run export-pdf && npm run audit`. على Windows استخدم PowerShell مع UTF‑8؛ مسارات المشروع تحتوي عربية ومسافات (`D:\الكلية\math\project\New folder\math project`) استخدم quotes.

## 5. المهارات (Skills)

راجع `.claude/skills/*/SKILL.md`. كل مهارة توضّح: متى تستخدمها، الملفات، الخطوات، التحقق، ما لا تفعله. (انظر `docs/agents/SKILLS-INDEX.md`.)

## 6. الحذف/النظافة

لا تحذف `src/content`, `assets` (bank), `scripts`, `public`, `docs`. المولّدات (`dist`,`.astro`,`public/data`,`public/anki`,`qa-screenshots`,PDF) غير مُتتبَّعة في `.gitignore` المقترح. لا تُزل `package-lock.json`. لا تُضم `node_modules`.

## 7. الإبلاغ

أعطِ: ما غيّرته (ملفات)، لماذا، كيف تحققت (أوامر + النتيجة), ما لم تفعله، خطوات متبقية. لا تقل «تم» بدون تشغيل الفحص.
