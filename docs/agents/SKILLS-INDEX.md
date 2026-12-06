# فهرس المهارات (Skills index)

> مهارات `SKILL.md` تحت `.claude/skills/<id>/SKILL.md`. تُحمَّل عند المطابقة. أولوية: اقرأ `AGENTS.md`,`docs/review/PROBLEMS.md`,`docs/plan/`. **لا مولّد. لا إضعاف فحص.** 

| id | متى | الملفات |
|---|---|---|
| `mat114-pipeline-data-fix` | `&amp;`,`\|`,`key:''`,`**وصف الشكل**`,`trust`,`katex-error`,P-DATA,`generatedAt`,`inject`,`cleanOptions`,`renderRichText`,`splitBidiText`,`extract-formulas`,`build-anki`,`process-questions`. | `markdown.ts`,`math-normalizer`,`scripts/process-questions`,`extract-formulas`,`build-anki`,`formulas.astro`,`inject-pagefind-sw`. |
| `mat114-content-math-fix` | P-MATH/P-KATEX، `\sqrt`,`\sqrt[3]`,`x∈`,`Range=`,`طريقة`,`،`,Arabic `\text`,`pre[dir=ltr]`, `classifyCallout`, content. | `src/content/modules/part-*.md`. |
| `mat114-exam-persistence-fix` | P-EXAM، `ExamSimulator`,`MistakeBank`,`ScratchpadCanvas`,`submitExam`,timer,`localStorage`,`version`,`scoring`,`mat114_*`,`retest`,`scratchpad`. | `src/components/exam/*`. |
| `mat114-typecheck` | `tsc`,`astro check`,`@types`,`schema`,`markdown.ts` errors,`@astrojs/check`,`@types/mathjs`. | `src/lib/markdown.ts`,`package.json`,`tsconfig`,`content.config.ts`. |
| `mat114-audit-reproducibility` | `audit-build`,`generatedAt`,`inject`,`export-pdf`,`pagefind`,`reproducible`,`trust`,no hardcoded,`SOURCE_DATE_EPOCH`. | `scripts/audit-build`,`inject-pagefind-sw`,`export-pdf`,`process-questions`,`extract-*`,`build-anki`. |
| `mat114-content-source-of-truth` | `content.config`,`schema`,`getCollection`,`frontmatter`,`modules-meta`,`assets/part-*`,`h1`,`part-08`,`getStaticPaths`. | `src/content*`,`modules-meta`,`[slug]`,`full-book`,`assets`. |
| `mat114-repo-hygiene` | `git init`,`.gitignore`,`README`,`LICENSE`,CI,`test`,`lint`,`typecheck`,`engines`,`.gitattributes`. | root,`.github`,`docs`,`package`. |
| `mat114-a11y-rtl-i18n` | WCAG,`aria-*`,`role`,`focus`,`prefers-*`,`forced-colors`,`color-scheme`,`lang=en`,RTL `text-start`,`ms-`,`pe-`,i18n,`caption`,`noscript`,`skip`. | `BaseLayout`,`Sidebar`,`global.css`,`[slug]`,pages,labs. |
| `mat114-performance-seo-pwa` | perf,`mathjs`,`client:*`,split,`Cairo`,`KaTeX`,`Mafs`,`prefetch`,memo,`networkidle`,PWA,`canonical`,`sitemap`,`robots`,OG,JSON-LD,`hreflang`,`404`,`maskable`,`apple-*`,`theme-color`. | `FunctionSandbox`,`ModuleLabHost`,`BaseLayout`,`astro.config`,`public`,`global.css`,`404`. |
| `mat114-test-build` | `npm test`,`vitest`,`audit`,`tsc`,`astro check`,CI,test `math-normalizer`,`markdown`,scoring,`mathjs`,`process-questions`. | `scripts`,`src`,`.github`,`package`. |

**المهارة مطابقة؟** اقرأ `SKILL.md`. 
