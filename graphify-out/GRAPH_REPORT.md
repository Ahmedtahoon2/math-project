# Graph Report - math project  (2026-12-03)

## Corpus Check
- Large corpus: 142 files · ~610,898 words. Semantic extraction will be expensive (many Claude tokens). Consider running on a subfolder.

## Summary
- 469 nodes · 638 edges · 41 communities (20 shown, 21 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 37 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- KaTeX + Mafs + Book Diagrams
- Glossary + Continuity Labs
- Repomix Config
- Playwright + PDF Export
- AGENTS Rules + Skills
- Astro Content Collections
- KaTeX + Anki Builder
- Exam Simulator
- Platform Overview + Skills
- Dependencies (runtime)
- rehype-katex + Markdown
- devDependencies + Types
- Math Content + Skills
- Audit Build
- NPM Scripts
- TypeScript Config
- Astro Config
- OpenCode MCP Config
- Astro Content Config
- mathjs + hast-util
- Anki Decks
- Formula Sheet + QA
- Module 5 + QA
- remark-math
- Tailwind CSS
- Agent Guide
- Handoff
- Prompts
- Skills Index
- Git Branching
- Docs README
- Evidence
- Problems Catalog
- A11y Problems
- Performance Problems
- What Missing
- Unnamed Asset

## God Nodes (most connected - your core abstractions)
1. `output` - 18 edges
2. `react` - 17 edges
3. `Tasks (10 tasks)` - 17 edges
4. `MAT114 Platform Overview` - 13 edges
5. `mafs` - 12 edges
6. `ModuleLabHost()` - 10 edges
7. `normalizeMathDelimiters()` - 9 edges
8. `scripts` - 8 edges
9. `ExamSimulator()` - 8 edges
10. `ScratchpadCanvas()` - 8 edges

## Surprising Connections (you probably didn't know these)
- `Full Study Book (PDF)` --conceptually_related_to--> `QA: Book Cover`  [INFERRED]
  AGENTS.md → qa-screenshots/07-book-cover.png
- `Full Study Book (PDF)` --conceptually_related_to--> `QA: Book Module 01`  [INFERRED]
  AGENTS.md → qa-screenshots/09-book-mod01.png
- `Full Study Book (PDF)` --conceptually_related_to--> `QA: Book Module 09 Table`  [INFERRED]
  AGENTS.md → qa-screenshots/10-book-mod09-table.png
- `Full Study Book (PDF)` --conceptually_related_to--> `QA: Book TOC`  [INFERRED]
  AGENTS.md → qa-screenshots/08-book-toc.png
- `MAT114 Complete Study Book PDF` --references--> `Module 1: Real Number System`  [INFERRED]
  MAT114_Complete_Study_Book.pdf → src/content/modules/part-01.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Exam Simulator Flow** — concept_exam_simulator, concept_mistake_bank, qa_exam_scratchpad, agents_skills_mat114_exam_persistence_fix_skill_exam_persistence_fix [INFERRED 0.85]
- **Math Content Pipeline** — concept_katex, agents_skills_mat114_content_math_fix_skill_content_math_fix, agents_skills_mat114_pipeline_data_fix_skill_pipeline_data_fix, docs_review_problems_data_pipeline, docs_review_problems_math_errors [INFERRED 0.85]
- **Calculus Learning Sequence** — module_08_limits, module_09_continuity, module_10_derivatives, module_08_limit_concept [INFERRED 0.85]

## Communities (41 total, 21 thin omitted)

### Community 0 - "KaTeX + Mafs + Book Diagrams"
Cohesion: 0.06
Nodes (23): Props, Props, finalModules, midtermModules, Props, tools, loadPagefind(), openSearch() (+15 more)

### Community 1 - "Glossary + Continuity Labs"
Cohesion: 0.10
Nodes (20): mafs, react, GlossaryEntry, ContinuityAsymptotesLab(), DiscKind, DerivativeTangentLab(), ExpLogTransformLab(), PRESETS (+12 more)

### Community 2 - "Repomix Config"
Cohesion: 0.05
Nodes (36): includeDiffs, includeLogs, includeLogsCount, sortByChanges, sortByChangesMaxCommits, ignore, customPatterns, useDefaultPatterns (+28 more)

### Community 3 - "Playwright + PDF Export"
Cohesion: 0.07
Nodes (25): playwright@^1.51.1, playwright, DIST_DIR, MIME_TYPES, OUT_PDF, ROOT, server, CURATED_TERMS (+17 more)

### Community 4 - "AGENTS Rules + Skills"
Cohesion: 0.07
Nodes (29): MAT114 Project (AGENTS.md), A11y + RTL + i18n Skill, Audit + Reproducibility Skill, Pipeline Data Fix Skill, Repo Hygiene Skill, Test + Build Skill, Typecheck Skill, KaTeX (+21 more)

### Community 5 - "Astro Content Collections"
Cohesion: 0.06
Nodes (30): astro:content, AllValuesOf, AnyEntryMap, CollectionEntry, CollectionKey, ContentCollectionKey, ContentConfig, ContentEntryMap (+22 more)

### Community 6 - "KaTeX + Anki Builder"
Cohesion: 0.09
Nodes (26): katex@^0.16.21, katex, allCards, allTsv, ANKI_HEADER, extractCalloutCards(), extractFormulaCards(), formatAnkiHtml() (+18 more)

### Community 7 - "Exam Simulator"
Cohesion: 0.09
Nodes (14): ExamSimulator(), saveMistake(), selectMcqOption(), submitExam(), MISTAKE_TAGS, MistakeRecord, QuestionItem, QuestionOption (+6 more)

### Community 8 - "Platform Overview + Skills"
Cohesion: 0.10
Nodes (25): MAT114 Platform Overview, Exam + Persistence Fix Skill, Performance + SEO + PWA Skill, Astro 5, Exam Simulator, Full Study Book (PDF), Bilingual Glossary, Interactive Labs (+17 more)

### Community 9 - "Dependencies (runtime)"
Cohesion: 0.10
Nodes (21): dependencies, lucide-react@^0.487.0, mafs@^0.21.0, react@^19.1.0, react-dom@^19.1.0, rehype-stringify@^10.0.1, remark-gfm@^4.0.1, remark-parse@^11.0.0 (+13 more)

### Community 10 - "rehype-katex + Markdown"
Cohesion: 0.15
Nodes (19): rehype-katex@^7.0.1, rehype-katex, CALLOUT_ICONS, CALLOUT_LABELS_AR, CalloutKind, classifyCallout(), hasClass(), headingPlainText() (+11 more)

### Community 11 - "devDependencies + Types"
Cohesion: 0.14
Nodes (19): devDependencies, pagefind@^1.3.0, @types/katex@^0.16.7, @types/mathjs@^9.4.2, @types/node@^22.13.10, @types/react@^19.1.0, @types/react-dom@^19.1.0, typescript@^5.8.2 (+11 more)

### Community 12 - "Math Content + Skills"
Cohesion: 0.12
Nodes (17): Content Math Fix Skill, Content Source of Truth Skill, Inequalities & Absolute Value, Module 1: Real Number System, Module 2: Functions, Module 3: Domain & Range, Module 4: Inverse Functions, One-to-One Functions (+9 more)

### Community 13 - "Audit Build"
Cohesion: 0.15
Nodes (11): allAnki, ankiManifest, DIST, formulas, glossary, pdfBytes, pdfPath, pdfStr (+3 more)

### Community 14 - "NPM Scripts"
Cohesion: 0.25
Nodes (8): scripts, audit, build, dev, export-pdf, generate-data, prebuild, preview

### Community 15 - "TypeScript Config"
Cohesion: 0.25
Nodes (7): astro/tsconfigs/strict, compilerOptions, baseUrl, jsx, jsxImportSource, paths, extends

### Community 16 - "Astro Config"
Cohesion: 0.29
Nodes (6): @astrojs/react@^4.2.1, @tailwindcss/vite@^4.1.4, @vite-pwa/astro@^1.0.1, @astrojs/react, @tailwindcss/vite, @vite-pwa/astro

### Community 17 - "OpenCode MCP Config"
Cohesion: 0.29
Nodes (6): mcp, servers, command, type, $schema, playwright

### Community 18 - "Astro Content Config"
Cohesion: 0.33
Nodes (4): astro@^5.7.10, astro, collections, modules

### Community 19 - "mathjs + hast-util"
Cohesion: 0.33
Nodes (4): hast-util-to-string@^3.0.1, mathjs@^14.2.1, hast-util-to-string, mathjs

## Knowledge Gaps
- **41 isolated node(s):** `astro/tsconfigs/strict`, `Definition of Done`, `Git and Branching`, `Problems Catalog`, `Evidence` (+36 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 242 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Glossary + Continuity Labs` to `Dependencies (runtime)`, `devDependencies + Types`, `Exam Simulator`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **What connects `astro/tsconfigs/strict`, `Definition of Done`, `Git and Branching` to the rest of the system?**
  _41 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `KaTeX + Mafs + Book Diagrams` be split into smaller, more focused modules?**
  _Cohesion score 0.05952380952380952 - nodes in this community are weakly interconnected._
- **Why does `katex` connect `KaTeX + Anki Builder` to `KaTeX + Mafs + Book Diagrams`, `devDependencies + Types`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **Should `Glossary + Continuity Labs` be split into smaller, more focused modules?**
  _Cohesion score 0.09851551956815115 - nodes in this community are weakly interconnected._
- **Why does `playwright` connect `Playwright + PDF Export` to `devDependencies + Types`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `Repomix Config` be split into smaller, more focused modules?**
  _Cohesion score 0.05405405405405406 - nodes in this community are weakly interconnected._