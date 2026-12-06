# حزمة التوثيق والتخطيط — MAT114

> مُولّدة استناداً إلى التقرير `repomix-output.md` + **تحقق مباشر على المشروع الفعلي** (`npm run build`, `npm run audit`, `npx tsc --noEmit`, فحوصات `grep/diff/Get-FileHash`, و5 مراجعات عميقة). أولوية القراءة: `AGENTS.md` → هذا الملف.

## للتقييم (ما حدث وما وجدناه)
- [`review/REVIEW-REPORT.md`](review/REVIEW-REPORT.md) — **التقييم الحيادي الكامل** (ما المشروع، نقاط القوة، المشاكل، النواقص).
- [`review/PROBLEMS.md`](review/PROBLEMS.md) — **كتالوج المشاكل** (معرّف، خطورة، دليل، ملف:سطر، الإصلاح، التحقق).
- [`review/WHATS-MISSING.md`](review/WHATS-MISSING.md) — **ما الذي ينقص**: التقرير + المشروع.
- [`review/REPOMIX-REPORT-ANALYSIS.md`](review/REPOMIX-REPORT-ANALYSIS.md) — تقييم **التقرير نفسه** + إعداد `repomix` محسّن.
- [`review/EVIDENCE.md`](review/EVIDENCE.md) — **دليل**: أوامر نُفّذت + مخرجات + ما تحقّق مقابل ما استُنبط.

## للتنفيذ
- [`plan/EXECUTION-PLAN.md`](plan/EXECUTION-PLAN.md) — **خطة التنفيذ**: مراحل، ترتيب، تبعيات، قبول، تحقق، تراجع، PR slicing.
- [`plan/TASKS.md`](plan/TASKS.md) — **المهام العشر التالية** + backlog كامل (قابل للنسخ `[ ]`).
- [`plan/DEFINITION-OF-DONE.md`](plan/DEFINITION-OF-DONE.md).
- [`plan/VERIFICATION.md`](plan/VERIFICATION.md) — أوامر وفحوصات التحقق.
- [`plan/GIT-AND-BRANCHING.md`](plan/GIT-AND-BRANCHING.md) — المستودع ليس git؛ خطوات `git init` + فروع + `.gitignore` + CI.

## لوكلاء AI
- `AGENTS.md` (الجذر).
- [`agents/AGENT-GUIDE.md`](agents/AGENT-GUIDE.md).
- [`agents/SKILLS-INDEX.md`](agents/SKILLS-INDEX.md) + `.claude/skills/*/SKILL.md`.
- [`agents/PROMPTS.md`](agents/PROMPTS.md) — prompts جاهزة للصق.
- [`agents/HANDOFF.md`](agents/HANDOFF.md) — حالة البدء وما التالي.

## ملاحظات حول الافتراضات المختارة
- المشروع **ليس git repo** حالياً؛ أوصي بـ `git init` (لا أفعلها بنفسي هنا).
- اللغة: المخرجات عربية (لغة المستخدم)، المصطلحات التقنية بالإنجليزية.
- لا أسئلة مطروحة؛ افتراضاتي: `docs/`, `.claude/skills/`, `AGENTS.md`, `CONVENTIONAL_COMMITS`, `main`, لا بدء بالتنفيذ (فقط تجهيز).
