# Handoff — حالة البدء وما التالي

## حالة البدء
- المشروع **MAT114** عند الجذر. **ليس git.** `node_modules`,`dist` موجودان. **Node 24.** 
- **خط الأساس:** `npm run build` **يمرّ**; `npm run audit` **يمرّ**; `npx tsc --noEmit` **3 errors `markdown.ts`**; **لا `astro check`,`test`,`lint`.** 
- **مُنتَجات:** الحزمة `AGENTS.md`,`docs/`,`.claude/skills/`. 
- **لم يُنفَّذ أي إصلاح.** 

## ما تحقّقته
`docs/review/EVIDENCE.md`. **أخطاء:** `docs/review/PROBLEMS.md`. 

## البدء بالتنفيذ (اقتراح)
1. **`git init`** + baseline + `.gitignore`. (`docs/plan/GIT-AND-BRANCHING.md`.) 
2. **مهمة8** بنية. 
3. **مهمة5** typecheck + **مهمة1** pipeline. 
4. **مهمة3/4** امتحان. **مهمة2** محتوى. **مهمة7** مصدر. 
5. **مهمة9/10** A11y/SEO/أداء. **مهمة6** audit. 
**`docs/plan/TASKS.md`.** 

## Prompt بداية (جاهز)
انظر `docs/agents/PROMPTS.md`. 

## للوكيل التالي
اقرأ `AGENTS.md`,`docs/README.md`,`docs/plan/TASKS.md`,`docs/review/PROBLEMS.md`. اختر `[ ]`. اتبع `EXECUTION-PLAN`. المهارة `.claude/skills/`. `VERIFICATION`. `DEFINITION-OF-DONE`. لا مولّد. `npm ci`. 

## ملاحظات بيئة
- Windows. المسار **عربي+مسافات**. quotes. UTF‑8. 
- `repomix` output مرجع فقط. 
