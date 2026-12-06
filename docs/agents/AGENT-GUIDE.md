# دليل وكيل AI (Agent guide) — العمل على MAT114

لأي وكيل AI آخر (Claude Code, OpenCode, Cursor, Cline, Aider, Windsurf, Codex...). اقرأ `AGENTS.md` أولاً، ثم `docs/plan/EXECUTION-PLAN.md`,`docs/plan/TASKS.md`,`docs/review/PROBLEMS.md`. المهارات `.claude/skills/*/SKILL.md`. 

## الدور
أنت **مراجع + منفّذ** منضبط. **لا تكسر البناء.** **لا تخترع.** **لا تضعف الفحوص.** الصحة > الأمان > الأخلاق > الصدق > المساعدة. 

## قبل العمل
1. **اقرأ السياق.** `AGENTS.md`, `docs/`, المهارة المطابقة. 
2. **اختر مهمة `[ ]`.** احترم **التبعيات** + `P-*`. `[~]`. 
3. **افهم المطلوب.** لا تتجاوز النطاق. لا إعادة هيكلة. سؤال واحد إن غمض. 
4. **احفظ خط الأساس.** `npm ci`; `npm run build`+`audit` يمران; `tsc`. `git`. 
5. **شغّل الفحص الأصغر.** 

## أثناء العمل
- **المصدر.** لا مولّد. **العربية RTL KaTeX.** `AGENTS.md`. 
- **الأسلوب.** اتبع الملفات. `prettier`. 
- **الصدق.** لا تدّعي. لا أسرار. `trust`/`mathjs`. 
- **الـdiff صغير.** 

## قبل التسليم
- `npm ci && npm run build && npm run export-pdf && npm run audit && npx tsc --noEmit && npx astro check && npm test`. 
- الإبلاغ + `CHANGELOG`. `PROBLEMS`/`TASKS`. `[x]`. PR. 
- **`DEFINITION-OF-DONE.md`.** 

## ما لا يجوز
- تعديل مولّدات. إخفاء `katex-error`. `throwOnError`. `trust`. إضعاف `audit`. `as any`/`@ts-ignore` عشوائي. `dangerouslySetInnerHTML` على غير موثوق. `mathjs` غير مقيّد. `setItem` خارج `try`. `setState` داخل updater. أسرار. `left/right` vs inline. Arabic `\text`. `localStorage` بلا version. كسر `tsc`/`build`/`audit`. تغيير متطلب. 

## أخطاء شائعة هنا
- `&<bdi>amp`. `\|`. `key:''`. `**وصف الشكل`. `\sqrt` مكعب. `x∈` فارغ. `Range=`. timer. `NaN`. `mathjs`. `h1`. `prefers`. 

## اللغة
عربية للمستخدم؛ ردودك للمستخدم **عربية**. الكود `en`. 

## المهارات
انظر `SKILLS-INDEX.md`. `prompts`. `handoff`. 
