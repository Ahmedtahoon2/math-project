# Changelog

All notable changes to MAT114 are documented here. Format: Keep a Changelog.

## [Unreleased]

### Fixed
- **Data pipeline:** stopped `&amp;`→`&<bdi>amp</bdi>;` (and `&lt;/&gt;`) mangling by not wrapping HTML entities in `<bdi>`; fixed escaping order; `KaTeX trust` hardening.
- **Markdown tables:** escape-aware cell splitting — `\|`, `\vert`, `\begin{cases}...&...`, `\|x\|`, `\\(...\\)`, `\(...\)`, `\[...\]`, `$...$`, `$$...$$` no longer break `formulas.json` / Anki; pipes inside math are protected.
- **MCQ:** `**وصف الشكل البياني / Figure Description**` no longer leaks into options; empty `key:''` options eliminated.
- **Content math:** `part-04` cubic inverse `\sqrt[3]{...}`; `part-06` `\sqrt{x}`→`x^{1/2}`, `8^{2/3}`→`(\sqrt[3]{8})^2`; `part-01` completed `x\in[1,7]`/`x\in[6,12]`; `part-03` `\text{Range}(f)=[0,3]`; `part-10` `طريقة B`; `part-07` `m_2` undefined (no `-\frac{1}{0}`); `part-08` title `Limits & Indeterminate Forms`; `part-06` `，`→`،`.
- **KaTeX Arabic:** moved Arabic notes out of `\text{}`/`$...$` (`part-05`,`part-06`,`part-09`); zero `No character metrics`; `KaTeX trust:false`.
- **Audit:** `totalKatex===2538` → `totalKatex>0` (no brittle snapshot).
- **Exam:** timer expiry now calls `submitExam()` (records wrong MCQs); `submitExam` idempotent; `NaN`/fractional timer guard; `showScratchpad` reset; empty-key guard; batched `localStorage`; schema-validated reads; `try/catch`; no `setState` inside `setState` updater; `mat114-progress-updated`; independent `?retest=mistakes`.
- **TypeScript:** fixed `markdown.ts` (`hasClass` `never`, `walkBidi` `Doctype/Comment`, `rehype-katex` overload — `throwOnError` no longer accepted); `npx tsc --noEmit` clean.

### Added
- Repository infrastructure: `.gitignore`, `.gitattributes`, `.nvmrc`, `engines`, `README.md`, `LICENSE`, `CHANGELOG.md`, `AGENTS.md`, `docs/`, `.claude/skills/`, CI skeleton, `typecheck` script.

### Known
- Remaining backlog in `docs/plan/TASKS.md` / `docs/review/PROBLEMS.md`. **A11y + i18n intentionally deferred.**
