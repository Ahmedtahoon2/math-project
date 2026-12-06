# Git + Branching + `.gitignore` + CI

> المشروع **ليس git**. هذه خطوات **تجهيز** للمستخدم (لا أفعلها هنا). 

## `git init`
```bash
cd "D:\الكلية\math\project\New folder\math project"
git init -b main
git add .gitignore .gitattributes AGENTS.md README.md LICENSE CHANGELOG.md package.json package-lock.json tsconfig.json astro.config.mjs repomix.config.json src scripts assets docs public/favicon.svg public/pwa-192x192.png public/pwa-512x512.png public/anki public/data
git commit -m "chore: baseline snapshot before MAT114 fixes"
```
**لا `git add` للمولّدات** (`.gitignore` أدناه). 

## `.gitignore` مقترح
```gitignore
node_modules/
dist/
.astro/
.cache/
*.log
.DS_Store
Thumbs.db
# generated artifacts (rebuilt by npm run build/generate-data/export-pdf)
public/data/questions.json
public/data/glossary.json
public/data/formulas.json
public/anki/
public/pwa-192x192.png
public/pwa-512x512.png
qa-screenshots/
MAT114_Complete_Study_Book.pdf
repomix-output.md
docs/repomix-output.md
# secrets
.env
.env.*
!.env.example
```
**القرار:** هل تُتتبَّع `public/data`,`public/anki`,`PDF`؟ الافتراضي المقترح **لا** (مولّدات + `prebuild`). إن أردت توزيعها، أزلها من `.gitignore` + `audit` freshness. 

## `.gitattributes`
```gitattributes
* text=auto eol=lf
*.md text eol=lf
*.json text eol=lf
*.{png,jpg,jpeg,gif,webp,pdf,woff,woff2,ttf,zip} binary
*.astro text eol=lf
*.ts text eol=lf
*.tsx text eol=lf
*.mjs text eol=lf
```
**Arabic UTF‑8.** `.gitignore` `??`. 

## Branching
- `main`. feature `fix/<task-id>-slug`، `feat/`,`chore/`,`docs/`. 
- **مهمة=branch+commit+PR.** Conventional Commits. 
- `PR template`. 

## CI `.github/workflows/ci.yml`
```yaml
name: ci
on: [push, pull_request]
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version-file: '.nvmrc', cache: 'npm' }
      - run: npm ci
      - run: npx playwright install --with-deps chromium
      - run: npm run build
      - run: npm run export-pdf
      - run: npm run audit
      - run: npx tsc --noEmit
      - run: npx astro check
      - run: npm test
      - run: npm run lint
```
**Windows note:** المشروع يعمل على Windows محلياً + UTF‑8; `\n`. 

## `.nvmrc`/`engines`
`.nvmrc`: `24`. `package.json` `"engines":{"node":">=22"}, "packageManager":"npm@12"`. `package-lock`. 

## `repomix`
`REPOMIX-REPORT-ANALYSIS.md`. `.gitignore` `repomix-output`. 
