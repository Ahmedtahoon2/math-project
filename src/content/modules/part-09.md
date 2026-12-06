## Module 9: Continuity, Infinite Limits & Asymptotes
### (الاتصال وشروطه الثلاثة، تصنيف نقاط الانفصال، النهايات اللانهائية، ونظريات خطوط التقارب الرأسية والأفقية)

---

### 1. The Concept of Continuity (مفهوم الاتصال: المفهوم التوضيحي والمفهوم الرياضي الدقيق)

> **Definition 9.1 (Informal Definition of Continuity - المفهوم التوضيحي البصري):**
> بالمعنى الهندسي التوضيحي، يُقال إن الدالة \\(f(x)\\) **متصلة (Continuous)** عند نقطة أو على فترة معينة، إذا كان بالإمكان رسم منحنى الدالة عبر تلك النقطة بضربة فرشاة أو خط قلم واحد مستمر **دون الحاجة لرفع القلم عن سطح الورقة (Without lifting the pen)**.
> - إذا اضطررنا لرفع القلم لوجود ثقب (Hole)، أو قفزة رأسية (Jump)، أو خط تقارب يتجه إلى اللانهاية (Vertical Asymptote)، فإن الدالة تكون **غير متصلة (Discontinuous)** عند تلك النقطة.

> **Definition 9.2 (Formal Definition of Continuity at a Point - التعريف الرياضي الدقيق للاتصال عند نقطة):**
> لتكن الدالة \\(f(x)\\) معرفة على فترة مفتوحة تحوي النقطة \\(x = a\\). تكون الدالة \\(f\\) **متصلة عند \\(x = a\\) (Continuous at \\(x = a\\))** إذا وفقط إذا تحققت **الشروط الثلاثة الآتية مجتمعة**:
>
> 1. **الشرط الأول (Existence of Function Value):**
>    الدالة معرفة عند \\(a\\)؛ أي أن \\(a\\) ينتمي إلى مجال الدالة:
>    \\[a \in \text{Domain}(f) \iff f(a) \text{ is defined and is a real finite number}\\]
>
> 2. **الشرط الثاني (Existence of the Limit):**
>    نهاية الدالة عندما تقترب \\(x\\) من \\(a\\) موجودة وقيمتها عدد حقيقي محدد:
>    \\[\lim_{x \to a} f(x) \text{ exists} \iff \lim_{x \to a^+} f(x) = \lim_{x \to a^-} f(x) = L \in \mathbb{R}\\]
>
> 3. **الشرط الثالث (Equivalence of Limit and Value):**
>    قيمة النهاية المحسوبة تساوي تماماً قيمة الدالة المعرفة عند تلك النقطة:
>    \\[\lim_{x \to a} f(x) = f(a)\\]
>
> *إذا اختل أي شرط من هذه الشروط الثلاثة، تُعتبر الدالة فوراً منفصلة (Discontinuous) عند \\(x = a\\).*

---

### 2. Classification of Discontinuities (تصنيف نقاط الانفصال وعدم الاتصال)

إذا فشلت الدالة في تحقيق شرط أو أكثر من شروط الاتصال عند \\(x = a\\)، فإن نقطة الانفصال تُصنف رياضياً إلى أحد الأنواع الثلاثة الآتية:

<figure dir="ltr" class="math-figure discontinuity-diagram" role="img" aria-label="أنواع نقاط عدم الاتصال: انفصال قابل للإزالة، انفصال قفزي، انفصال لانهائي">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 340" width="100%" font-family="Cairo, 'Segoe UI', sans-serif" style="display:block;max-width:100%;height:auto;background:var(--bg-surface, #ffffff);border:1px solid var(--border-subtle, #e4e4e7);border-radius:14px">
<title>أنواع نقاط عدم الاتصال (Discontinuities)</title>
<desc>مخطط يصنّف نقاط عدم الاتصال إلى ثلاثة أنواع: انفصال قابل للإزالة، انفصال قفزي، انفصال لانهائي.</desc>
<defs>
<marker id="dcArrow" viewBox="0 0 10 10" refX="5" refY="9" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,0 L5,10 z" fill="#6b7280"/></marker>
</defs>
<!-- root -->
<rect x="240" y="14" width="480" height="46" rx="10" fill="#FDF2F2" stroke="#8F1A1D" stroke-width="1.5"/>
<text x="480" y="43" text-anchor="middle" font-size="16" font-weight="700" fill="#8F1A1D" direction="rtl">أنواع نقاط عدم الاتصال (Discontinuities)</text>
<!-- connectors -->
<line x1="480" y1="60" x2="480" y2="92" stroke="#9ca3af" stroke-width="1.5"/>
<line x1="150" y1="92" x2="810" y2="92" stroke="#9ca3af" stroke-width="1.5"/>
<line x1="150" y1="92" x2="150" y2="142" stroke="#9ca3af" stroke-width="1.5" marker-end="url(#dcArrow)"/>
<line x1="480" y1="92" x2="480" y2="142" stroke="#9ca3af" stroke-width="1.5" marker-end="url(#dcArrow)"/>
<line x1="810" y1="92" x2="810" y2="142" stroke="#9ca3af" stroke-width="1.5" marker-end="url(#dcArrow)"/>
<!-- panels -->
<g>
<rect x="20" y="148" width="280" height="168" rx="12" fill="#F0FDF4" stroke="#047857" stroke-width="1.6"/>
<rect x="20" y="148" width="280" height="34" rx="12" fill="#047857"/>
<text x="160" y="170" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffffff" direction="rtl">1. انفصال قابل للإزالة</text>
<text x="160" y="204" text-anchor="middle" font-size="10.5" fill="#065f46">(Removable Discontinuity)</text>
<line x1="32" y1="214" x2="288" y2="214" stroke="#a7f3d0" stroke-width="1"/>
<text x="276" y="232" text-anchor="start" font-size="11.5" fill="#1f2937" direction="rtl">• النهاية موجودة وقيمتها L</text>
<text x="276" y="249" text-anchor="start" font-size="11.5" fill="#1f2937" direction="rtl">• لكن f(a) غير معرفة أو تختلف:</text>
<text x="276" y="266" text-anchor="end" font-size="11.5" fill="#1f2937">lim f(x) ≠ f(a)</text>
<text x="276" y="283" text-anchor="start" font-size="11.5" fill="#1f2937" direction="rtl">• يظهر بيانياً كثقب (Hole)</text>
</g>
<g>
<rect x="330" y="148" width="280" height="168" rx="12" fill="#FFFBEB" stroke="#B45309" stroke-width="1.6"/>
<rect x="330" y="148" width="280" height="34" rx="12" fill="#B45309"/>
<text x="470" y="170" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffffff" direction="rtl">2. انفصال قفزي</text>
<text x="470" y="204" text-anchor="middle" font-size="10.5" fill="#92400e">(Jump Discontinuity)</text>
<line x1="342" y1="214" x2="598" y2="214" stroke="#fde68a" stroke-width="1"/>
<text x="586" y="232" text-anchor="start" font-size="11.5" fill="#1f2937" direction="rtl">• النهاية من اليمين موجودة</text>
<text x="586" y="249" text-anchor="start" font-size="11.5" fill="#1f2937" direction="rtl">• النهاية من اليسار موجودة</text>
<text x="586" y="266" text-anchor="start" font-size="11.5" fill="#1f2937" direction="rtl">• لكنهما غير متساويتين:</text>
<text x="586" y="283" text-anchor="end" font-size="11.5" fill="#1f2937">lim⁻ f(x) ≠ lim⁺ f(x)</text>
</g>
<g>
<rect x="640" y="148" width="280" height="168" rx="12" fill="#FEF2F2" stroke="#8F1A1D" stroke-width="1.6"/>
<rect x="640" y="148" width="280" height="34" rx="12" fill="#8F1A1D"/>
<text x="780" y="170" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffffff" direction="rtl">3. انفصال لانهائي</text>
<text x="780" y="204" text-anchor="middle" font-size="10.5" fill="#991b1b">(Infinite Discontinuity)</text>
<line x1="652" y1="214" x2="908" y2="214" stroke="#fecaca" stroke-width="1"/>
<text x="896" y="232" text-anchor="start" font-size="11.5" fill="#1f2937" direction="rtl">• إحدى النهايتين الأحاديتين</text>
<text x="896" y="249" text-anchor="start" font-size="11.5" fill="#1f2937" direction="rtl">• أو كلتاهما تتجه إلى اللانهاية:</text>
<text x="896" y="266" text-anchor="end" font-size="11.5" fill="#1f2937">lim f(x) = ±∞</text>
<text x="896" y="283" text-anchor="start" font-size="11.5" fill="#1f2937" direction="rtl">• يمثل خط تقارب رأسي (V.A.)</text>
</g>
<!-- visual hints row (hole / jump / asymptote) -->
<g stroke="#374151" stroke-width="1.2" fill="none" stroke-linecap="round">
<!-- removable: curve with a gap + hole -->
<path d="M70,322 Q110,300 150,322" /><circle cx="130" cy="313" r="3" fill="#ffffff" stroke="#000000" stroke-width="1.2"/>
<!-- jump -->
<path d="M352,320 H452" /><path d="M500,304 H600" /><circle cx="470" cy="320" r="3" fill="#ffffff" stroke="#000000" stroke-width="1.2"/><circle cx="500" cy="304" r="3" fill="#B45309" stroke="#000000" stroke-width="1"/>
<!-- infinite: vertical asymptote -->
<path d="M782,322 Q818,300 852,322" /><path d="M818,296 V328" stroke-dasharray="3 3" /><circle cx="818" cy="313" r="0"/>
</g>
</svg>
<figcaption dir="rtl" style="padding-right: 10px;">أنواع نقاط عدم الاتصال (Discontinuities): قابل للإزالة، قفزي، لانهائي.</figcaption>
</figure>

> **Definition 9.3 (Detailed Classification Criteria):**
>
> 1. **انفصال قابل للإزالة (Removable Discontinuity):**
>    يحدث عندما تكون \\(\lim_{x \to a} f(x) = L\\) موجودة وحقيقية، ولكن:
>    - إما \\(f(a)\\) غير معرّفة (\\(a \notin \text{Domain}(f)\\)).
>    - أو \\(f(a)\\) معرّفة ولكن \\(f(a) \ne L\\).
>    - *سبب التسمية:* يمكن "إزالة" الانفصال وجعل الدالة متصلة تماماً بإعادة تعريف قيمة الدالة عند تلك النقطة المنفردة بوضع \\(f(a) = L\\).
>
> 2. **انفصال قفزي (Jump Discontinuity):**
>    يحدث عندما تكون كلتا النهايتين الأحاديتين (من اليمين ومن اليسار) موجودتين وحقيقيتين، ولكنهما غير متساويتين:
>    \\[\lim_{x \to a^+} f(x) = L_1 \quad \text{and} \quad \lim_{x \to a^-} f(x) = L_2 \quad \text{where } L_1 \ne L_2\\]
>    - يُقاس مقدار القفزة رأسياً بالقيمة المطلقة للفرق: \\(\text{Jump Size} = |L_1 - L_2|\\).
>    - لا يمكن إزالة هذا الانفصال بتغيير نقطة واحدة؛ لأن طرفي المنحنى لا يلتقيان أبداً.
>
> 3. **انفصال لانهائي (Infinite Discontinuity):**
>    يحدث عندما تتجه الدالة إلى \\(+\infty\\) أو \\(-\infty\\) عند الاقتراب من \\(x = a\\) من أحد الجانبين أو كليهما:
>    \\[\lim_{x \to a^+} f(x) = \pm\infty \quad \text{or} \quad \lim_{x \to a^-} f(x) = \pm\infty\\]
>    - يُمثل هندسياً خط تقارب رأسي (Vertical Asymptote) عند المستقيم \\(x = a\\).

---

### 3. Continuity of Standard Functions (اتصال عائلات الدوال القياسية)

> **Theorem 9.1 (Universal Continuity Theorem):**
> الفئات الآتية من الدوال تكون **متصلة اتصالاً تاماً عند كل نقطة في مجالها الطبيعي (Continuous on their entire Domains)**:
> 1. **كثيرات الحدود (Polynomials):** متصلة في كل مكان على خط الأعداد الحقيقية بالكامل: \\((-\infty, \infty) = \mathbb{R}\\).
> 2. **الدوال الكسرية / النسبية (Rational Functions):** \\(R(x) = \frac{P(x)}{Q(x)}\\) متصلة عند كل الأعداد الحقيقية باستثناء أصفار المقام \\(\{x \mid Q(x) = 0\}\\).
> 3. **الدوال الجذرية (Radical Functions):** متصلة عند كل نقطة تجعل المقدار داخل الجذر موجباً (أو صفراً للجذور الزوجية).
> 4. **الدوال المثلثية (Trigonometric Functions):**
>    - \\(\sin x\\) و \\(\cos x\\) متصلتان على كامل \\(\mathbb{R}\\).
>    - \\(\tan x\\) و \\(\sec x\\) متصلتان على مجالهما \\(\mathbb{R} \setminus \{(2n+1)\frac{\pi}{2}\}\\).
>    - \\(\cot x\\) و \\(\csc x\\) متصلتان على مجالهما \\(\mathbb{R} \setminus \{n\pi\}\\).
> 5. **الدوال الأسية واللوغاريتمية (Exponential & Logarithmic Functions):**
>    - \\(b^x\\) متصلة على كامل \\(\mathbb{R}\\).
>    - \\(\log_b x\\) متصلة على مجالها المفتوح \\((0, \infty)\\).
> 6. **الدوال المثلثية العكسية (Inverse Trigonometric Functions):** متصلة على مجالاتها المحددة (مثل \\(\sin^{-1} x\\) متصلة على \\([-1, 1]\\)، و \\(\tan^{-1} x\\) متصلة على \\(\mathbb{R}\\)).

> **Theorem 9.2 (Continuity of Combinations & Compositions):**
> إذا كانت الدالتان \\(f\\) و \\(g\\) متصلتين عند النقطة \\(x = a\\):
> - فإن الدوال \\(f \pm g\\) و \\(f \cdot g\\) و \\(c \cdot f\\) تكون متصلة عند \\(a\\).
> - ودالة القسمة \\(\frac{f}{g}\\) تكون متصلة عند \\(a\\) بشرط \\(g(a) \ne 0\\).
> - ودالة التركيب \\((f \circ g)(x) = f(g(x))\\) تكون متصلة عند \\(a\\) إذا كانت \\(g\\) متصلة عند \\(a\\) وكانت \\(f\\) متصلة عند \\(g(a)\\).

---

### 4. Infinite Limits & Vertical Asymptotes (النهايات اللانهائية وخطوط التقارب الرأسية)

> **Definition 9.4 (Vertical Asymptote - خط التقارب الرأسي):**
> يُسمى الخط المستقيم الرأسي ذو المعادلة:
> \\[x = a\\]
> **خط تقارب رأسي (Vertical Asymptote - V.A.)** لمنحنى الدالة \\(y = f(x)\\) إذا تحقق **واحد على الأقل** من الشروط الستة الآتية:
> 1. \\(\lim_{x \to a^+} f(x) = +\infty\\)
> 2. \\(\lim_{x \to a^+} f(x) = -\infty\\)
> 3. \\(\lim_{x \to a^-} f(x) = +\infty\\)
> 4. \\(\lim_{x \to a^-} f(x) = -\infty\\)
> 5. \\(\lim_{x \to a} f(x) = +\infty\\)
> 6. \\(\lim_{x \to a} f(x) = -\infty\\)

> **Theorem 9.3 (Finding Vertical Asymptotes for Rational Functions):**
> للدالة الكسرية \\(f(x) = \frac{P(x)}{Q(x)}\\) المكتوبة في **أبسط صورة (Simplest Reduced Form)** (أي بعد تحليل واختصار جميع العوامل المشتركة بين البسط والمقام):
> - المستقيم \\(x = a\\) يكون خط تقارب رأسي (V.A.) إذا وفقط إذا كان المقام صفراً والبسط لا يساوي صفراً:
>   \\[Q(a) = 0 \quad \text{and} \quad P(a) \ne 0\\]
> - أما إذا كان \\(P(a) = 0\\) و \\(Q(a) = 0\\) وتلاشى العامل الصفري المشترك \\((x - a)\\) تماماً من المقام بعد الاختصار، فإن النقطة تمثل **ثقباً قابلاً للإزالة (Hole / Removable Discontinuity)** وليست خط تقارب رأسي.

> **Note (تنبيه المحاضر من التسجيل الصوتي - عدد خطوط التقارب الرأسية):**
> - هل يمكن لدالة أن تمتلك **عدداً لانهائياً** من خطوط التقارب الرأسية؟
> - **الإجابة:** نعم تماماً! أبسط مثال هي دالة الظل \\(f(x) = \tan x = \frac{\sin x}{\cos x}\\)؛ حيث ينعدم المقام عند كل أصفار الكوزين، وتمتلك خطوط تقارب رأسية عند \\(x = \pm \frac{\pi}{2}, \pm \frac{3\pi}{2}, \pm \frac{5\pi}{2}, \dots\\) أي عند \\(x = (2n + 1)\frac{\pi}{2}\\) لجميع \\(n \in \mathbb{Z}\\).

---

### 5. Limits at Infinity & Horizontal Asymptotes (النهايات عند اللانهاية وخطوط التقارب الأفقية)

> **Definition 9.5 (Horizontal Asymptote - خط التقارب الأفقي):**
> يُسمى الخط المستقيم الأفقي ذو المعادلة:
> \\[y = L\\]
> **خط تقارب أفقي (Horizontal Asymptote - H.A.)** لمنحنى الدالة \\(y = f(x)\\) إذا تحقق أحد الشرطين:
> \\[\lim_{x \to \infty} f(x) = L \quad \text{or} \quad \lim_{x \to -\infty} f(x) = L\\]
> حيث \\(L\\) عدد حقيقي منتهٍ (\\(L \in \mathbb{R}\\)).

> **Theorem 9.4 (The Maximum Number of Horizontal Asymptotes - نقاش المحاضرة المحوري):**
> - **سؤال الدكتور في المحاضرة:** *"كم أقصى عدد من خطوط التقارب الأفقية يمكن أن تمتلكه أي دالة ذات متغير حقيقي؟ هل يمكن أن تمتلك 3 خطوط تقارب أفقية؟"*
> - **البرهان الرياضي القاطع:**
>   المتغير المستقل \\(x\\) على خط الأعداد الحقيقية ليس أمامه إلا اتجاهان اثنان فقط ليتجه إلى اللانهاية: إما إلى أقصى اليمين نحو \\(+\infty\\)، أو إلى أقصى اليسار نحو \\(-\infty\\).
>   وبما أن الدالة أحادية القيمة تعطي نهاية واحدة على الأكثر عند كل اتجاه:
>   - اتجاه اليمين يعطي خط تقارب أفقي واحد على الأكثر: \\(y = L_1 = \lim_{x \to \infty} f(x)\\).
>   - اتجاه اليسار يعطي خط تقارب أفقي واحد على الأكثر: \\(y = L_2 = \lim_{x \to -\infty} f(x)\\).
>   **النتيجة القطعية:**
>   أي دالة \\(y = f(x)\\) يمكن أن تمتلك:
>   - **صفر (0):** لا توجد خطوط تقارب أفقية (مثل كثيرات الحدود \\(y = x^2\\) أو \\(y = x^3\\)).
>   - **واحد فقط (1):** إذا تساوت النهايتان في الاتجاهين (مثل أغلب الدوال الكسرية \\(y = \frac{1}{x} \implies y = 0\\)).
>   - **اثنان كحد أقصى (2):** إذا اختلفت النهاية يميناً عن يساراً (مثل الدالة الشهيرة \\(y = \tan^{-1} x\\) التي تملك خطين هما \\(y = \frac{\pi}{2}\\) و \\(y = -\frac{\pi}{2}\\)).
>   **يستحيل رياضياً لأي دالة أن تمتلك 3 خطوط تقارب أفقية أو أكثر!**

> **Theorem 9.5 (Limits at Infinity for Reciprocal Powers):**
> لأي عدد نسبي موجب \\(r > 0\\):
> \\[\lim_{x \to \infty} \frac{1}{x^r} = 0\\]
> وإذا كانت \\(x^r\\) معرفة للأعداد السالبة:
> \\[\lim_{x \to -\infty} \frac{1}{x^r} = 0\\]

> **Theorem 9.6 (End-Behavior of Rational Functions as \\(x \to \pm\infty\\)):**
> لدراسة نهاية دالة كسرية \\(R(x) = \frac{a_n x^n + \dots + a_1 x + a_0}{b_m x^m + \dots + b_1 x + b_0}\\) حيث \\(a_n, b_m \ne 0\\):
> نقسم حدود البسط والمقام على أعلى قوة لـ \\(x\\) موجودة في المقام، أو نطبق قاعدة المقارنة بين درجات البسط \\(n\\) والمقام \\(m\\):
>
> 1. **إذا كانت درجة البسط أصغر من درجة المقام (\\(n < m\\)):**
>    \\[\lim_{x \to \pm\infty} \frac{P(x)}{Q(x)} = 0\\]
>    ويكون محور السينات **\\(y = 0\\) هو خط التقارب الأفقي الوحيد (H.A.)**.
>
> 2. **إذا كانت درجة البسط مساوية لدرجة المقام (\\(n = m\\)):**
>    \\[\lim_{x \to \pm\infty} \frac{P(x)}{Q(x)} = \frac{a_n}{b_m} = \frac{\text{Leading Coefficient of Numerator}}{\text{Leading Coefficient of Denominator}}\\]
>    ويكون الخط المستقيم الأفقي **\\(y = \frac{a_n}{b_m}\\) هو خط التقارب الأفقي (H.A.)**.
>
> 3. **إذا كانت درجة البسط أكبر من درجة المقام (\\(n > m\\)):**
>    \\[\lim_{x \to \pm\infty} \frac{P(x)}{Q(x)} = \pm\infty\\]
>    **لا يوجد خط تقارب أفقي (No Horizontal Asymptote)**.

---

### 6. Fully Worked Problems from Lecture 09 & Tutorial 09 (الأمثلة المحلولة خطوة بخطوة)

#### المحور الأول: فحص الاتصال جبرياً للدوال المعرفة بأجزاء (Continuity of Piecewise Functions)

> **Problem 9.1 (Tutorial 09, Problem 21 - Full Continuity Investigation):**
> لتكن الدالة:
> $$f(x) = \begin{cases} 2x, & x < 2 \\ x^2, & x \ge 2 \end{cases}$$
> ادرس اتصال الدالة $f(x)$ عند النقطة $x = 2$.
>
> **خطوات الحل النموذجية (فحص الشروط الثلاثة):**
> 1. **فحص الشرط الأول (قيمة الدالة $f(2)$):**
>    نبحث عن القاعدة التي تحوي علامة المساواة (\\(\ge\\)):
>    القاعدة هي $f(x) = x^2 \implies f(2) = (2)^2 = 4$.
>    الدالة معرفة وقيمتها عدد حقيقي منتهٍ ($f(2) = 4$). $\checkmark$
>
> 2. **فحص الشرط الثاني (نهاية الدالة $\lim_{x \to 2} f(x)$):**
>    بما أن تعريف الدالة يتغير قبل النقطة $2$ وبعدها، نحسب النهايتين الأحاديتين:
>    - النهاية اليسرى: $\text{LHL} = \lim_{x \to 2^-} (2x) = 2(2) = 4$.
>    - النهاية اليمنى: $\text{RHL} = \lim_{x \to 2^+} (x^2) = (2)^2 = 4$.
>    - بما أن $\text{LHL} = \text{RHL} = 4$:
>      $$\lim_{x \to 2} f(x) = 4 \quad \checkmark$$
>      (النهاية موجودة وتساوي $4$).
>
> 3. **فحص الشرط الثالث (مطابقة النهاية مع القيمة):**
>    $$\lim_{x \to 2} f(x) = 4 = f(2)$$
> 
> **الاستنتاج النهائي:**
> الشروط الثلاثة متحققة بالكامل، إذن الدالة $f(x)$ **متصلة تماماً عند النقطة $x = 2$ (Continuous at $x = 2$)**.

> **Problem 9.2 (Tutorial 09, Problem 22 - Discontinuity Justification):**
> لتكن الدالة:
> $$f(x) = \begin{cases} x^2 + 1, & x < -1 \\ 3x + 1, & x \ge -1 \end{cases}$$
> ادرس اتصال الدالة عند $x = -1$ مع التعليل الدقيق.
>
> **خطوات الحل التفصيلية:**
> 1. قيمة الدالة: علامة المساواة عند القاعدة الثانية:
>    $$f(-1) = 3(-1) + 1 = -3 + 1 = -2$$
>    (الدالة معرَّفة عند $x=-1$).
> 2. حساب النهاية الكلية:
>    - $\text{LHL} = \lim_{x \to -1^-} (x^2 + 1) = (-1)^2 + 1 = 1 + 1 = 2$.
>    - $\text{RHL} = \lim_{x \to -1^+} (3x + 1) = 3(-1) + 1 = -2$.
>    - بما أن $\text{LHL} \ne \text{RHL}$ حيث $2 \ne -2$:
>      $$\lim_{x \to -1} f(x) \text{ Does Not Exist (D.N.E)}$$
> 
> **الاستنتاج والتصنيف:**
> الدالة **غير متصلة عند $x = -1$ (Discontinuous at $x = -1$)** لعدم وجود النهاية.
> نوع الانفصال: **انفصال قفزي (Jump Discontinuity)** لأن النهايتين الأحاديتين أرقام منتهية ولكن غير متساوية، ومقدار القفزة $= |2 - (-2)| = 4$.

> **Problem 9.3 (Tutorial 09, Advanced Problem - Continuity at Multiple Transition Points):**
> لتكن الدالة المعرفة بثلاث قواعد:
> $$f(x) = \begin{cases} 2x, & x < 0 \\ \sin x, & 0 \le x \le \pi \\ x - \pi, & x > \pi \end{cases}$$
> ادرس اتصال الدالة $f(x)$ عند كل من النقطتين: $x = 0$ و $x = \pi$.
>
> **خطوات الحل التفصيلية:**
> 
> **أولاً: الدراسة عند $x = 0$:**
> 1. $f(0) = \sin(0) = 0$ (معرفة).
> 2. النهاية اليسرى: $\lim_{x \to 0^-} (2x) = 2(0) = 0$.
> 3. النهاية اليمنى: $\lim_{x \to 0^+} (\sin x) = \sin(0) = 0$.
> 4. بما أن $\text{LHL} = \text{RHL} = 0 \implies \lim_{x \to 0} f(x) = 0$.
> 5. نلاحظ أن $\lim_{x \to 0} f(x) = f(0) = 0$.
> **النتيجة:** الدالة $f(x)$ **متصلة عند $x = 0$ (Continuous at $x = 0$)**.
>
> **ثانياً: الدراسة عند $x = \pi$:**
> 1. $f(\pi) = \sin(\pi) = 0$ (معرفة).
> 2. النهاية اليسرى: $\lim_{x \to \pi^-} (\sin x) = \sin(\pi) = 0$.
> 3. النهاية اليمنى: $\lim_{x \to \pi^+} (x - \pi) = \pi - \pi = 0$.
> 4. بما أن $\text{LHL} = \text{RHL} = 0 \implies \lim_{x \to \pi} f(x) = 0$.
> 5. نلاحظ أن $\lim_{x \to \pi} f(x) = f(\pi) = 0$.
> **النتيجة:** الدالة $f(x)$ **متصلة أيضاً عند $x = \pi$ (Continuous at $x = \pi$)**.
> وبالتالي فإن الدالة متصلة على كامل $\mathbb{R}$.

> **Problem 9.4 (Lecture 09 & Tutorial 09 - The Challenging Piecewise Reciprocal):**
> سؤال التحدي الذي طرحه الأستاذ:
> لتكن الدالة:
> $$f(x) = \begin{cases} \frac{1}{x}, & x \ne 0 \\ \sin x, & x = 0 \end{cases}$$
> ادرس اتصال الدالة على $\mathbb{R}$ وحدد نوع أي انفصال.
>
> **خطوات الحل والتحليل:**
> 1. عند أي $x \ne 0$: الدالة هي $f(x) = \frac{1}{x}$ وهي متصلة على $(-\infty, 0) \cup (0, \infty)$ لأنها دالة نسبية.
> 2. عند النقطة الحرجة $x = 0$:
>    - قيمة الدالة: $f(0) = \sin(0) = 0$ (الدالة معرفة).
>    - النهاية من اليمين: $\lim_{x \to 0^+} \frac{1}{x} = +\infty$.
>    - النهاية من اليسار: $\lim_{x \to 0^-} \frac{1}{x} = -\infty$.
> 3. بما أن النهايتين تتجهان إلى اللانهاية، فإن النهاية $\lim_{x \to 0} f(x)$ غير موجودة وتؤول للّانهاية.
> **النتيجة:** الدالة **غير متصلة عند $x = 0$**، ونوع الانفصال **انفصال لانهائي (Infinite Discontinuity)**، والمستقيم $x = 0$ يمثل خط تقارب رأسي (V.A.).

---

#### المحور الثاني: مسائل القراءة والاستنتاج البياني (Graphical Continuity & Limits)

> **Problem 9.5 (Tutorial 09, Comprehensive Graphical Analysis):**
> بالاعتماد على المنحنى البياني المعطى في ورقة التوتوريال 9، أجب عن الأسئلة الآتية مع التعليل العلمي:
>
> 1. **احسب $f(0)$:**
>    - بالنظر إلى المحور الصادي عند $x = 0$، نجد نقطة مظللة مغلقة عند الإحداثي $y = -2$:
>      $$f(0) = -2$$
>
> 2. **احسب $\lim_{x \to 0.5^-} f(x)$:**
>    - بتتبع مسار المنحنى عند الاقتراب من النقطة $x = 0.5$ من جهة اليسار، نجد أن ارتفاع المنحنى يهبط مقترباً من القيمة الصادية:
>      $$\lim_{x \to 0.5^-} f(x) \approx -1.6$$
>
> 3. **احسب قيمة الدالة $f(0.5)$:**
>    - توجد نقطة مغلقة منفردة أعلى المنحنى عند الارتفاع $y = 1$:
>      $$f(0.5) = 1$$
>
> 4. **هل الدالة متصلة عند $x = 0.5$؟ علل إجابتك رياضياً (Justify your answer):**
>    - **الإجابة:** **لا (No)**، الدالة غير متصلة عند $x = 0.5$.
>    - **التعليل العلمي المطلوب امتحانياً:**
>      $$\lim_{x \to 0.5} f(x) \approx -1.6 \ne f(0.5) = 1$$
>      اختل الشرط الثالث للاتصال؛ حيث إن نهاية الدالة موجودة ولكنها لا تساوي قيمة الدالة المعرفة عند النقطة (نقطة انفصال قابلة للإزالة Removable Discontinuity).

---

#### المحور الثالث: حساب النهايات عند اللانهاية وتحديد خطوط التقارب (Asymptotes Computations)

> **Problem 9.6 (Tutorial 09, Equal Degree Rational Limit):**
> احسب النهاية الآتية:
> $$\lim_{x \to \infty} \frac{2x^2 + 3}{6x^2 - x + 1}$$
> وحدد معادلة خط التقارب الأفقي الناتج.
>
> **خطوات الحل التفصيلية:**
> 1. درجة البسط تساوي $2$، ودرجة المقام تساوي $2$ (الدرجتان متساويتان $n = m = 2$).
> 2. الطريقة النظامية بالقسمة على أعلى قوة في المقام $x^2$:
>    $$\lim_{x \to \infty} \frac{\frac{2x^2}{x^2} + \frac{3}{x^2}}{\frac{6x^2}{x^2} - \frac{x}{x^2} + \frac{1}{x^2}} = \lim_{x \to \infty} \frac{2 + \frac{3}{x^2}}{6 - \frac{1}{x} + \frac{1}{x^2}}$$
> 3. بتطبيق النظرية $\lim_{x \to \infty} \frac{1}{x^k} = 0$:
>    $$L = \frac{2 + 0}{6 - 0 + 0} = \frac{2}{6} = \frac{1}{3}$$
> 4. **خط التقارب الأفقي (Horizontal Asymptote):**
>    المستقيم ذو المعادلة:
>    $$y = \frac{1}{3}$$

> **Problem 9.7 (Numerator Degree Smaller):**
> احسب النهاية:
> $$\lim_{x \to \infty} \frac{5x + 7}{3x^2 - 2x + 4}$$
> **الحل:**
> بما أن درجة البسط (\\(1\\)) أقل من درجة المقام (\\(2\\)):
> $$\lim_{x \to \infty} \frac{\frac{5}{x} + \frac{7}{x^2}}{3 - \frac{2}{x} + \frac{4}{x^2}} = \frac{0 + 0}{3 - 0 + 0} = \frac{0}{3} = 0$$
> وخط التقارب الأفقي هو محور السينات: $y = 0$.

> **Problem 9.8 (Numerator Degree Larger):**
> احسب النهاية:
> $$\lim_{x \to \infty} \frac{4x^3 - 1}{2x^2 + 5}$$
> **الحل:**
> درجة البسط (\\(3\\)) أكبر من درجة المقام (\\(2\\)):
> $$\lim_{x \to \infty} \frac{4x - \frac{1}{x^2}}{2 + \frac{5}{x^2}} = \frac{\infty - 0}{2 + 0} = +\infty$$
> النهاية تؤول إلى $+\infty$، ولا يوجد خط تقارب أفقي (No Horizontal Asymptote).

> **Problem 9.9 (Comprehensive Asymptote Extraction for Rational Function):**
> أوجد جميع خطوط التقارب الرأسية والأفقية للدالة:
> $$f(x) = \frac{x^2 - 4}{x^2 - x - 2}$$
>
> **خطوات الحل التفصيلية:**
> 1. **التبسيط والتحليل إلى عوامل أولية أولاً:**
>    - البسط (فرق بين مربعين): $x^2 - 4 = (x - 2)(x + 2)$.
>    - المقام (مقدار ثلاثي): $x^2 - x - 2 = (x - 2)(x + 1)$.
>    $$f(x) = \frac{(x - 2)(x + 2)}{(x - 2)(x + 1)} = \frac{x + 2}{x + 1}, \quad \text{for } x \ne 2$$
> 2. **خطوط التقارب الرأسية (Vertical Asymptotes):**
>    - نساوي مقام الكسر المبسط بالصفر:
>      $$x + 1 = 0 \implies x = -1$$
>      عند $x = -1$: البسط $(-1 + 2) = 1 \ne 0$ بينما المقام صفر.
>      إذن: **$x = -1$ هو خط تقارب رأسي (Vertical Asymptote)**.
>    - ماذا عن القيمة $x = 2$؟
>      العامل $(x - 2)$ تم اختصاره بالكامل من المقام، وقيمة النهاية عند $x = 2$ هي:
>      $$\lim_{x \to 2} f(x) = \frac{2 + 2}{2 + 1} = \frac{4}{3}$$
>      وبالتالي عند $x = 2$ يوجد **ثقب قابل للإزالة (Hole at $(2, \frac{4}{3})$) وليس خط تقارب رأسي!**
> 3. **خطوط التقارب الأفقية (Horizontal Asymptotes):**
>    درجة البسط تساوي درجة المقام (\\(n = m = 2\\)):
>    $$y = \lim_{x \to \pm\infty} \frac{x^2 - 4}{x^2 - x - 2} = \frac{1}{1} = 1$$
>    إذن: **$y = 1$ هو خط التقارب الأفقي الوحيد (Horizontal Asymptote)**.

---

### 7. Master Comparison Matrix for Module 9 (مصفوفة القوانين والمقارنات الشاملة لموديول 9)

| المفهوم الرياضي (Concept) | الشرط والمعادلة الرياضية (Condition & Formula) | الأثر البياني والهندسي (Geometric Meaning) |
|---|---|---|
| **الاتصال عند نقطة** | \\(\lim_{x \to a} f(x) = f(a)\\) (بتحقق الشروط الثلاثة) | منحنى ناعم مستمر يمر بالنقطة \\((a, f(a))\\) دون رفع القلم |
| **انفصال قابل للإزالة** | \\(\lim_{x \to a} f(x) = L\\) موجودة، لكن \\(f(a) \ne L\\) أو غير معرّفة | ثقب أو فجوة مفرغة (Hole) يمكن سدها بتعريف نقطة واحدة |
| **انفصال قفزي** | \\(\lim_{x \to a^+} f(x) \ne \lim_{x \to a^-} f(x)\\) وكلتاهما حقيقية | انقطاع حاد وقفزة رأسية بين فرعي المنحنى |
| **انفصال لانهائي** | \\(\lim_{x \to a^\pm} f(x) = \pm\infty\\) | خط تقارب رأسي عند \\(x = a\\) |
| **خط التقارب الرأسي (V.A.)** | أصفار مقام الكسر المبسط (\\(Q(a) = 0\\) و \\(P(a) \ne 0\\)) | مستقيم رأسي \\(x = a\\) يقترب منه المنحنى رأسياً دون أن يمسه |
| **خط التقارب الأفقي (H.A.)** | \\(y = \lim_{x \to \pm\infty} f(x) = L\\) | مستقيم أفقي \\(y = L\\) يوضح السلوك الطرفي للمنحنى (بحد أقصى خطين) |

