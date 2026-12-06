# التحقق (Verification) — أوامر

**البيئة:** PowerShell Windows + UTF‑8؛ المسار بين `"..."`. `node`. **من جذر المشروع.**

## خط كامل (يجب أن ينجح قبل الدمج)
```bash
npm ci
npm run build            # generate-data + astro build + pagefind + inject-pagefind-sw
npm run export-pdf       # Playwright (npx playwright install chromium)
npm run audit            # dist + PDF
npx tsc --noEmit -p tsconfig.json
npx astro check          # @astrojs/check
npm test
npm run lint
```
**إعادة حتمية:** شغّل `npm run build` مرتين؛ `diff` `public/data`/`public/anki`، `dist` (عدا `generatedAt`,`sw` revision). 

## محدد
```bash
npm run generate-data
npm run audit
# KaTeX:
#   audit output; katex-error=0; katexErrors=0; leaks=0
#   grep 'No character metrics' (build stderr)
# pipeline talaf:
#   ! grep -R 'amp</bdi>' public dist
#   ! grep -R '\<bdi dir="ltr" class="en-term">begin' public dist
#   ! grep -R '\<bdi dir="ltr" class="en-term">amp' public dist
# key '':
#   node -e "const d=require('./public/data/questions.json');console.log(d.questions.flatMap(q=>(q.optionsHtml||[]).filter(o=>!o.key)).length)"
# schema:
npx astro check
npx tsc --noEmit
```

## المحتوى (KaTeX)
- ابنِ؛ `katex-error`=0; `audit`. 
- لا `$$x \in$$`,`\text{Range...}=`,`\text{...Arabic...}`,Arabic `pre[dir=ltr]`. 
- `grep` `part-04` `\sqrt[3]`,`part-06`,`part-01`,`part-03`,`part-10`. 
- `part-01/10` `h1` count. 

## الامتحان (يدوي + وحدة)
- reload; submit; timer expiry; instant/end; MCQ; written self; bookmark; mistake; retest `/exam?retest=mistakes`; `/mistakes`. 
- corrupt `localStorage` `mat114_mistakes`/`mat114_bookmarks`. 
- `key:''`=0. `mat114-progress-updated`. 

## PWA/SEO/A11y/الأداء
- `dist/manifest.webmanifest`,`sw.js`,`pagefind`. `audit`. 
- `404`,`robots`,`sitemap`. canonical. OG. 
- keyboard; skip; `aria`; `prefers-reduced-motion`. 
- `dist/_astro` sizes. `visual-qa` + `export-pdf`. `screenshot`. 

## `git` (بعد `git init`)
```bash
git status --porcelain    # لا مولّدات tracked
git diff --check
```
