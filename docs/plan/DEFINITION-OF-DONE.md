# معايير الإنجاز (Definition of Done)

مهمة لا تُغلَق `[x]` ما لم تتحقق **الكل**. (`AGENTS.md`,`VERIFICATION.md`.)

## الكود
- [ ] `npm ci`. 
- [ ] `npm run build` **يمرّ**. 
- [ ] `npm run generate-data` **يمرّ**. 
- [ ] `npm run audit` **ALL BUILD AUDIT CHECKS PASSED** (يتطلب `npm run export-pdf`). 
- [ ] `npx tsc --noEmit -p tsconfig.json` **exit 0**. 
- [ ] `npx astro check` **0 errors**. 
- [ ] `npm test` **يمرّ**. `npm run lint`. 
- [ ] **لم يُكسر أي اختبار/فحص.** لم يُضعف فحص. لم تُعدّل بيانات اختبار لإخفاء مشكلة. 
- [ ] `npm run build` **مرتين** → حتمي (عدا `generatedAt`). 
- [ ] **KaTeX:** `katex-error=0`, `katexErrors=0`, `leaks=0`, **no `No character metrics`** (للنطاق المتأثر), `amp</bdi>`=0. 
- [ ] **RTL/A11y/الأنواع** كـ`AGENTS.md`. 
- [ ] **localStorage** version+schema+try. **mathjs** مقيّد. **KaTeX** `trust`. 
- [ ] **المصدر المولّد** غير معدّل يدوياً. 

## المحتوى
- [ ] عربي صحيح. **KaTeX** سليم. `خطوات الحل`. callouts. 
- [ ] لا `\sqrt` بدل `\sqrt[3]`، لا `x∈` فارغ، لا `Range=` فارغ. `طريقة`. 
- [ ] **لا Arabic `\text{}`/`$`/`pre[dir=ltr]`.** `，`. `schema`. 

## الوثائق
- [ ] `CHANGELOG`. `docs/review/PROBLEMS.md` يحدّث الحالة. `TASKS.md`. `AGENTS.md` إن تغيّرت القواعد. 
- [ ] لا `TODO` بدون مهمة. 

## التقرير
- [ ] ما غيّرته، لماذا، كيف تحققت (أوامر+النتيجة), ما لم تفعله، المتبقي. 

## بنية
- [ ] `.gitignore`,`README`,`LICENSE`,CI. `git`. `engines`. `package-lock`. 
