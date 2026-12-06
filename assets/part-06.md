## Module 6: Exponential, Logarithmic Functions & Transformations of Functions
### (الدوال الأسية، الدوال اللوغاريتمية، حل المعادلات، وجبر وتحويلات الدوال الهندسية)

---

### 1. Rules of Exponents & Exponential Functions (قوانين الأسس والدوال الأسية)

> **Theorem 6.1 (Rules of Exponents - قوانين الأسس الجبرية):**
> لأي أساسات حقيقية موجبة $x, y > 0$ وأي أعداد حقيقية $p, q \in \mathbb{R}$، وأي أعداد صحيحة $m, n \in \mathbb{Z}$ مع $n \ge 2$:
> 1. **الأسس الكسرية والجذور (Fractional Exponents & Radicals):**
>    $$x^{m/n} = \sqrt[n]{x^m} = (\sqrt[n]{x})^m$$
> 2. **الأسس السالبة والمعكوس الضربي (Negative Exponents):**
>    $$x^{-p} = \frac{1}{x^p}, \quad \text{and} \quad \frac{1}{x^{-p}} = x^p$$
> 3. **ضرب وقسمة الأساسات المتشابهة (Product & Quotient with Same Base):**
>    $$x^p \cdot x^q = x^{p+q}$$
>    $$\frac{x^p}{x^q} = x^{p-q}$$
> 4. **رفع القوة إلى قوة (Power of a Power):**
>    $$(x^p)^q = x^{p \cdot q}$$
> 5. **توزيع الأس على الضرب والقسمة (Distribution over Multiplication & Division):**
>    $$(xy)^p = x^p \cdot y^p$$
>    $$\left(\frac{x}{y}\right)^p = \frac{x^p}{y^p}, \quad (y \ne 0)$$
>    *(تحذير حاسم: الأسس لا تتوزع نهائياً على الجمع والطرح: $(x \pm y)^p \ne x^p \pm y^p$).*

> **Definition 6.1 (Exponential Function - الدالة الأسية):**
> لأي ثابت $a \ne 0$ وأي أساس حقيقي موجب وثابت $b > 0$ مع $b \ne 1$، تُعرف **الدالة الأسية (Exponential Function)** بالصورة:
> $$f(x) = a \cdot b^x$$
> - يُسمى الثابت $b$ **الأساس (Base)**، بينما المتغير المستقل $x$ هو **الأس (Exponent)**.
> - **Domain (المجال):** جميع الأعداد الحقيقية $\mathbb{R} = (-\infty, \infty)$.
> - **Range (المدى):** الفترة المفتوحة الموجبة $(0, \infty)$ (بشرط $a > 0$)؛ لأن المقدار $b^x > 0$ دائماً لجميع قيم $x \in \mathbb{R}$.
> - **المقطع الصادي ($y$-intercept):** عند $x = 0 \implies f(0) = a \cdot b^0 = a \cdot 1 = a \implies (0, a)$. بالنسبة للدالة القياسية $y = b^x$ فإن المقطع الصادي دائماً هو $(0, 1)$.
> - **المقطع السيني ($x$-intercept):** لا يوجد (None)؛ لأن $b^x \ne 0$ لأي قيمة حقيقية لـ $x$.
> - **خط التقارب الأفقي (Horizontal Asymptote):** المستقيم $y = 0$ (محور السينات).

> **Geometric Behavior of $y = b^x$ (السلوك البياني حسب قيمة الأساس $b$):**
> 1. **حالة النمو الأسي ($b > 1$ - Exponential Growth):**
>    - الدالة تزايدية تماماً (Strictly Increasing) على كامل مجالها.
>    - كلما كبر الأساس $b$، كان صعود المنحنى أشد حدة في الربع الأول.
>    - $\lim_{x \to \infty} b^x = \infty$ و $\lim_{x \to -\infty} b^x = 0$.
> 2. **حالة الاضمحلال الأسي ($0 < b < 1$ - Exponential Decay):**
>    - الدالة تناقصية تماماً (Strictly Decreasing).
>    - بما أن $b = \frac{1}{c} = c^{-1}$ حيث $c > 1$، فإن $b^x = (c^{-1})^x = c^{-x}$، وهو يمثل انعكاساً بيانياً لمنحنى النمو الأسي حول محور الصادات ($y$-axis).

> **Definition 6.2 (The Natural Exponential Function - الدالة الأسية الطبيعية $e^x$):**
> هي الدالة الأسية التي أساسها هو العدد غير النسبي الطبيعي الشهير $e$ (Euler's Number):
> $$e = \lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n \approx 2.718281828459\dots$$
> وتُكتب الدالة على الصورة $f(x) = e^x$، وتتميز بخصائص تفاضلية وتكاملية فريدة تظهر في الأجزاء القادمة.

---

### 2. Logarithmic Functions (الدوال اللوغاريتمية)

> **Definition 6.3 (Logarithm Function - الدالة اللوغاريتمية كمعكوس للدالة الأسية):**
> لأي أساس موجب $b > 0$ مع $b \ne 1$، تُعرف **الدالة اللوغاريتمية ذات الأساس $b$** وتُكتب $\log_b x$ بأنها المعكوس المباشر للدالة الأسية $b^x$:
> $$y = \log_b x \iff x = b^y$$
> 
> **الترجمة المفاهيمية للوغاريتم:**
> المقدار $\log_b x$ يُجيب بدقة عن السؤال الآتي: *"ما هو الأس الذي يجب أن نرفع إليه الأساس $b$ لكي ينتج العدد $x$؟"*
> 
> **الخصائص التحليلية لدالة اللوغاريتم:**
> - **Domain (المجال):** الأعداد الحقيقية الموجبة قطوعاً:
>   $$\text{Domain}(\log_b) = (0, \infty) = \{x \in \mathbb{R} \mid x > 0\}$$
>   *(ممنوع نهائياً التعويض بصفر أو بأي عدد سالب داخل اللوغاريتم).*
> - **Range (المدى):** جميع الأعداد الحقيقية:
>   $$\text{Range}(\log_b) = \mathbb{R} = (-\infty, \infty)$$
> - **المقطع السيني ($x$-intercept):** عند $y = 0 \implies b^0 = 1 \implies x = 1 \implies (1, 0)$.
> - **المقطع الصادي ($y$-intercept):** لا يوجد (None)؛ لأن $x = 0$ يقع خارج المجال.
> - **خط التقارب الرأسي (Vertical Asymptote):** المستقيم $x = 0$ (محور الصادات).

> **Definition 6.4 (Common & Natural Logarithms - اللوغاريتم المعتاد والطبيعي):**
> 1. **اللوغاريتم المعتاد (Common Logarithm - الأساس 10):**
>    عندما يكون الأساس $b = 10$، يُكتب اختصاراً بدون كتابة الأساس:
>    $$\log_{10} x = \log x$$
> 2. **اللوغاريتم الطبيعي (Natural Logarithm - الأساس $e$):**
>    عندما يكون الأساس هو العدد الطبيعي $e$， يُرمز له بالرمز الخاص $\ln x$:
>    $$\log_e x = \ln x$$
>    العلاقة التكافئية للوغاريتم الطبيعي:
>    $$y = \ln x \iff x = e^y$$

> **Note (تنبيه المحاضر من التسجيل الصوتي - اللوغاريتمات في علوم الحاسب):**
> - في علوم الحاسب (Computer Science)، يُعد الأساس $2$ هو الأكثر استخداماً على الإطلاق ويُكتب أحياناً $\lg x$ أو $\log_2 x$، وهو الأساس المستخدم في حساب التعقيد الزمني للخوارزميات (Algorithm Complexity - Big-O Notation) مثل خوارزميات البحث الثنائي والفرز $O(n \log n)$.
> - اللوغاريتم يُخرج قيماً سالبة وموجبة وصفراً؛ فالاعتقاد الخاطئ بأن ناتج اللوغاريتم لا يكون سالباً خطأ تماماً؛ المدخل $x$ هو الذي يجب أن يكون موجباً قطوعاً ($x > 0$)، أما الناتج فيمكن أن يكون أي عدد حقيقي.

---

### 3. Inverse Relationship & Cancellation Rules (العلاقة التبادلية وقواعد الحذف)

> **Theorem 6.2 (Inverse Cancellation Equations):**
> بما أن الدالة الأسية $f(x) = b^x$ والدالة اللوغاريتمية $g(x) = \log_b x$ تمثل كل منهما معكوساً للأخرى ($f = g^{-1}$ و $g = f^{-1}$):
> 1. **التركيب الأول (Exponential of Logarithm):**
>    $$b^{\log_b x} = x, \quad \forall x \in (0, \infty)$$
> 2. **التركيب الثاني (Logarithm of Exponential):**
>    $$\log_b (b^x) = x, \quad \forall x \in (-\infty, \infty)$$
> 
> وبالتطبيق المباشر على الأساس الطبيعي $e$ واللوغاريتم الطبيعي $\ln$:
> $$e^{\ln x} = x, \quad \forall x > 0$$
> $$\ln(e^x) = x, \quad \forall x \in \mathbb{R}$$
> 
> **قيم مرجعية مباشرة:**
> $$\ln(e) = 1, \quad \ln(1) = 0, \quad \log_b(b) = 1, \quad \log_b(1) = 0$$

---

### 4. Algebraic Properties of Logarithms (قوانين وخواص اللوغاريتمات)

> **Theorem 6.3 (Core Logarithmic Identities):**
> لأي أعداد حقيقية موجبة قطوعاً $x, y > 0$ وأي أساس $b > 0, b \ne 1$، وأي أس حقيقي $n \in \mathbb{R}$:
> 1. **قاعدة الضرب (Product Rule - تحويل الضرب إلى جمع):**
>    $$\log_b (x \cdot y) = \log_b x + \log_b y$$
>    $$\ln(xy) = \ln x + \ln y$$
> 2. **قاعدة القسمة (Quotient Rule - تحويل القسمة إلى طرح):**
>    $$\log_b \left(\frac{x}{y}\right) = \log_b x - \log_b y$$
>    $$\ln\left(\frac{x}{y}\right) = \ln x - \ln y$$
> 3. **قاعدة القوة والأس (Power Rule - إنزال الأس كمعامل):**
>    $$\log_b (x^n) = n \log_b x$$
>    $$\ln(x^n) = n \ln x$$
> 4. **قاعدة تغيير الأساس (Change of Base Formula):**
>    لأي أساس جديد موجب ومقبول $a$:
>    $$\log_b x = \frac{\log_a x}{\log_a b} = \frac{\ln x}{\ln b} = \frac{\log_{10} x}{\log_{10} b}$$

---

### 5. Solving Exponential & Logarithmic Equations (حل المعادلات الأسية واللوغاريتمية)

> **Theorem 6.4 (Systematic Solving Strategies):**
> 1. **المعادلات الأسية (Exponential Equations):**
>    - إذا كان المجهول في الأس (مثل $e^{u(x)} = c$): نعزل المقدار الأسي أولاً، ثم نؤثر باللوغاريتم الطبيعي $\ln$ على الطرفين للاستفادة من خاصية الحذف $\ln(e^{u(x)}) = u(x)$.
> 2. **المعادلات اللوغاريتمية (Logarithmic Equations):**
>    - إذا كان المجهول داخل اللوغاريتم: نجمع اللوغاريتمات في لوغاريتم واحد باستخدام قوانين الجمع والطرح، ثم نرفع الطرفين كأُسُس للأساس المقابل (Exponentiation).
> 3. **The Verification Step (خطوة التحقق واستبعاد الحلول الدخيلة Extraneous Solutions):**
>    - **خطوة إجبارية في المعادلات اللوغاريتمية:** يجب تعويض كل حل ناتج في المعادلة الأصلية، واستبعاد أي حل يجعل ما بداخل أي لوغاريتم عدداً سالباً أو صفراً.

---

### 6. Algebra and Combinations of Functions (جبر وتركيب الدوال ومجالاتها)

> **Definition 6.5 (Arithmetic Combinations of Functions):**
> لتكن $f$ و $g$ دالتين مجالهما $D_1$ و $D_2$ على التوالي:
> 1. **دالة المجموع (Sum Function):**
>    $$(f + g)(x) = f(x) + g(x), \quad \text{Domain} = D_1 \cap D_2$$
> 2. **دالة الفرق (Difference Function):**
>    $$(f - g)(x) = f(x) - g(x), \quad \text{Domain} = D_1 \cap D_2$$
> 3. **دالة الضرب (Product Function):**
>    $$(f \cdot g)(x) = f(x) \cdot g(x), \quad \text{Domain} = D_1 \cap D_2$$
> 4. **دالة القسمة (Quotient Function):**
>    $$\left(\frac{f}{g}\right)(x) = \frac{f(x)}{g(x)}, \quad \text{Domain} = (D_1 \cap D_2) \setminus \{x \mid g(x) = 0\}$$

---

### 7. Transformations of Functions (التحويلات الهندسية للدوال)

لتكن $y = f(x)$ دالة أصلية معلومة الرسم البياني، وليكن $c > 0$ ثابتاً حقيقياً موجباً قطوعاً:

> **Theorem 6.5 (The Master Classification of Function Transformations):**
>
> 1. **Vertical Translations (الإزاحات الرأسية - التأثير خارج الدالة):**
>    - $y = f(x) + c$: إزاحة المنحنى رأسياً **لأعلى (Upward)** بمقدار $c$ من الوحدات.
>    - $y = f(x) - c$: إزاحة المنحنى رأسياً **لأسفل (Downward)** بمقدار $c$ من الوحدات.
>
> 2. **Horizontal Translations (الإزاحات الأفقية - التأثير داخل القوس مع $x$):**
>    - $y = f(x + c)$: إزاحة المنحنى أفقياً **لليسار (To the Left)** بمقدار $c$ من الوحدات (عكس الإشارة).
>    - $y = f(x - c)$: إزاحة المنحنى أفقياً **لليمين (To the Right)** بمقدار $c$ من الوحدات.
>
> 3. **Reflections (الانعكاسات حول المحاور):**
>    - $y = -f(x)$: انعكاس مرآتي للمنحنى **حول محور السينات ($x$-axis)** (ضرب المخرجات في $-1$).
>    - $y = f(-x)$: انعكاس مرآتي للمنحنى **حول محور الصادات ($y$-axis)** (تبديل كل $x$ بـ $-x$).
>
> 4. **Vertical Stretching & Compressing (التمدد والانضغاط الرأسي):**
>    للمنحنى $y = c f(x)$:
>    - إذا كان $c > 1$: تمدد رأسي بعامل مقداره $c$ (**Vertical Stretch** - المنحنى يصبح أكثر ضيقاً وارتفاعاً).
>    - إذا كان $0 < c < 1$: انضغاط رأسي بعامل مقداره $c$ (**Vertical Compression** - المنحنى يتسع ويهبط).
>
> 5. **Horizontal Stretching & Compressing (التمدد والانضغاط الأفقي):**
>    للمنحنى $y = f(c x)$:
>    - إذا كان $c > 1$: انضغاط أفقي بعامل مقداره $\frac{1}{c}$ (**Horizontal Compression** - يقترب من محور $y$).
>    - إذا كان $0 < c < 1$: تمدد أفقي بعامل مقداره $\frac{1}{c}$ (**Horizontal Stretch** - يبتعد عن محور $y$).

---

### 8. Complete Worked Examples from Lecture 06 & Tutorial 06 (الأمثلة المحلولة خطوة بخطوة)

> **Example 6.1 (Lecture 06 Slide 19 & Tutorial 06 - Converting Radical Expressions to Exponential Form):**
> حوّل كلاً من التعبيرات الآتية إلى الصورة الأسية الكسرية في أبسط صورة:
> 
> 1. $3\sqrt{x^5}$:
>    - دليل الجذر التربيعي هو $2$ والأس الداخلي $5$:
>      $$3\sqrt{x^5} = 3 x^{5/2}$$
> 
> 2. $\frac{5}{\sqrt{x}}$:
>    - الجذر التكعيبي في المقام هو $x^{1/3}$، وبرفعه للبسط تتغير إشارة الأس إلى السالب:
>      $$\frac{5}{\sqrt{x}} = \frac{5}{x^{1/3}} = 5 x^{-1/3}$$
> 
> 3. $\frac{3x^2}{2\sqrt{x}}$:
>    - نحول الجذر في المقام إلى أس نسبي: $\sqrt{x} = x^{1/2}$.
>    - عند قسمة الأساسات المتشابهة نطرح الأسس: $2 - \frac{1}{2} = \frac{3}{2}$.
>      $$\frac{3x^2}{2\sqrt{x}} = \frac{3}{2} \cdot \frac{x^2}{x^{1/2}} = \frac{3}{2} x^{2 - 1/2} = \frac{3}{2} x^{3/2}$$
> 
> 4. $(2^x \cdot 2^{3+x})^2$:
>    - نجمع الأسس داخل القوس أولاً: $x + (3 + x) = 2x + 3$.
>    - نضرب الأس الداخلي في الخارجي: $2(2x + 3) = 4x + 6$.
>      $$(2^x \cdot 2^{3+x})^2 = (2^{2x + 3})^2 = 2^{2(2x + 3)} = 2^{4x + 6}$$

> **Example 6.2 (Tutorial 06, Problems 13-16 - Numerical Evaluation without Calculator):**
> احسب القيمة العددية الدقيقة للتعبيرات الآتية بدون آلة حاسبة:
> 
> 1. $4^{3/2}$:
>    $$4^{3/2} = (\sqrt{4})^3 = (2)^3 = 8$$
> 2. $8^{2/3}$:
>    $$8^{2/3} = (\sqrt{8})^2 = (2)^2 = 4$$
> 3. $\frac{\sqrt{8}}{2^{1/2}}$:
>    $$\frac{\sqrt{8}}{\sqrt{2}} = \sqrt{\frac{8}{2}} = \sqrt{4} = 2$$
> 4. $\frac{2}{(1/3)^2}$:
>    $$\frac{2}{\frac{1}{9}} = 2 \times 9 = 18$$

> **Example 6.3 (Lecture 06 Slide 8 - Elementary Exponential Equation):**
> Solve for $x$ and verify:
> $$e^{x - 3} = 4$$
>
> **خطوات الحل التفصيلية:**
> 1. بأخذ اللوغاريتم الطبيعي $\ln$ لطرفي المعادلة:
>    $$\ln(e^{x - 3}) = \ln 4$$
> 2. باستخدام قاعدة الحذف $\ln(e^u) = u$:
>    $$x - 3 = \ln 4 \implies x = \ln 4 + 3$$
> 3. **خطوة التحقق (Verification):**
>    $$\text{L.H.S} = e^{(\ln 4 + 3) - 3} = e^{\ln 4} = 4 = \text{R.H.S} \quad \checkmark$$

> **Example 6.4 (Lecture 06 Slide 9 - Elementary Logarithmic Equation):**
> Solve for $x$ and verify:
> $$\ln(x - 4) = 2$$
>
> **خطوات الحل التفصيلية:**
> 1. برفع الطرفين كأساس للعدد الطبيعي $e$:
>    $$e^{\ln(x - 4)} = e^2$$
> 2. بما أن $e^{\ln u} = u$:
>    $$x - 4 = e^2 \implies x = e^2 + 4$$
> 3. **خطوة التحقق:**
>    $$\text{L.H.S} = \ln((e^2 + 4) - 4) = \ln(e^2) = 2 = \text{R.H.S} \quad \checkmark$$

> **Example 6.5 (Lecture 06 Slide 11 - Logarithmic Equation with Extraneous Root):**
> Solve for $x$ in $\mathbb{R}$:
> $$\ln(x - 1) + \ln(x + 1) = 2$$
>
> **خطوات الحل التفصيلية:**
> 1. تطبيق قاعدة جمع اللوغاريتمات لتحويلها إلى لوغاريتم حاصل ضرب:
>    $$\ln\big((x - 1)(x + 1)\big) = 2 \implies \ln(x^2 - 1) = 2$$
> 2. أخذ الدالة الأسية للطرفين:
>    $$e^{\ln(x^2 - 1)} = e^2 \implies x^2 - 1 = e^2$$
> 3. عزل $x$:
>    $$x^2 = e^2 + 1 \implies x = \pm \sqrt{e^2 + 1}$$
> 4. **خطوة التحقق واختبار المجال (Critical Step):**
>    - نعلم أن قيمة $e \approx 2.718 \implies e^2 + 1 \approx 7.389 + 1 = 8.389 \implies \sqrt{e^2 + 1} \approx 2.89$.
>    - **الحل الموجب $x_1 = +\sqrt{e^2 + 1} \approx 2.89$:**
>      $$x - 1 \approx 1.89 > 0 \quad \text{and} \quad x + 1 \approx 3.89 > 0$$
>      المقادير داخل اللوغاريتم موجبة تماماً، إذن الحل **مقبول (Accepted)**.
>    - **الحل السالب $x_2 = -\sqrt{e^2 + 1} \approx -2.89$:**
>      $$x - 1 \approx -3.89 < 0$$
>      اللوغاريتم غير معرف لكمية سالبة في الأعداد الحقيقية! إذن هذا الحل **مرفوض (Rejected / Extraneous)**.
>
> **Final Solution:**
> $$x = \sqrt{e^2 + 1}$$

> **Example 6.6 (Tutorial 06, Problem 29 - Factoring with Exponential Term):**
> Solve for $x$:
> $$e^x (x^2 - 1) = 0$$
>
> **خطوات الحل التفصيلية:**
> 1. حاصل ضرب مقدارين يساوي صفراً، فإما الأول صفر أو الثاني صفر:
> 2. المقدار $e^x = 0$: مستحيل؛ لأن الدالة الأسية $e^x > 0$ قطوعاً لجميع قيم $x \in \mathbb{R}$ (لا تساوي صفراً أبداً).
> 3. المقدار $x^2 - 1 = 0 \implies x^2 = 1 \implies x = \pm 1$.
>
> **Solution Set:**
> $$x \in \{-1, 1\}$$

> **Example 6.7 (Tutorial 06, Problem 30 - Factoring Common Negative Exponential):**
> Solve for $x$:
> $$x e^{-2x} + 2e^{-2x} = 0$$
>
> **خطوات الحل التفصيلية:**
> 1. نأخذ $e^{-2x}$ عاملاً مشتركاً:
>    $$e^{-2x}(x + 2) = 0$$
> 2. بما أن $e^{-2x} \ne 0$ دائماً:
>    $$x + 2 = 0 \implies x = -2$$
>
> **Solution Set:**
> $$x = -2$$

> **Example 6.8 (Tutorial 06, Problem 32 - Factoring Logarithmic Terms):**
> Solve for $x$:
> $$x^2 \ln x - 9 \ln x = 0$$
>
> **خطوات الحل التفصيلية:**
> 1. نأخذ $\ln x$ عاملاً مشتركاً:
>    $$\ln x (x^2 - 9) = 0$$
> 2. إما $\ln x = 0 \implies x = e^0 = 1$.
> 3. أو $x^2 - 9 = 0 \implies x = \pm 3$.
> 4. التحقق من قيود المجال الأصلي لدالة $\ln x$ (المجال $x > 0$ فقط):
>    - $x = 1 > 0$ (مقبول).
>    - $x = 3 > 0$ (مقبول).
>    - $x = -3 < 0$ (مرفوض قطعاً).
>
> **Solution Set:**
> $$x \in \{1, 3\}$$

> **Example 6.9 (Tutorial 06, Problem 35 - Quadratic Form in Exponential):**
> Solve for $x$:
> $$e^x = 1 + 6e^{-x}$$
>
> **خطوات الحل التفصيلية:**
> 1. نضرب جميع أطراف المعادلة في $e^x$ (وهو عدد موجب لا يساوي صفراً):
>    $$e^x \cdot e^x = 1 \cdot e^x + 6 e^{-x} \cdot e^x$$
>    $$e^{2x} = e^x + 6 \implies (e^x)^2 - e^x - 6 = 0$$
> 2. بوضع المتغير المساعد $u = e^x$ حيث $u > 0$:
>    $$u^2 - u - 6 = 0 \implies (u - 3)(u + 2) = 0$$
> 3. إذن:
>    - إما $u = 3 \implies e^x = 3 \implies x = \ln 3$ (حل مقبول).
>    - أو $u = -2 \implies e^x = -2$ (مرفوض تماماً؛ لأن $e^x$ لا يمكن أن تكون سالبة).
>
> **Solution Set:**
> $$x = \ln 3$$

> **Example 6.10 (Tutorial 06, Problem 36 - Combining Logarithms):**
> Solve for $x$:
> $$\ln x + \ln(x - 1) = \ln 2$$
>
> **خطوات الحل التفصيلية:**
> 1. شرط المجال: $x > 0$ و $x - 1 > 0 \implies x > 1$.
> 2. دمج الطرف الأيسر:
>    $$\ln\big(x(x - 1)\big) = \ln 2$$
> 3. بما أن دالة $\ln$ دالة أحادية (One-to-One):
>    $$x(x - 1) = 2 \implies x^2 - x - 2 = 0$$
> 4. التحليل إلى عوامل:
>    $$(x - 2)(x + 1) = 0 \implies x = 2 \quad \text{or} \quad x = -1$$
> 5. مطابقة شرط المجال ($x > 1$):
>    - $x = 2$ يحقق الشرط (مقبول).
>    - $x = -1$ لا يحقق شرط المجال (مرفوض).
>
> **Final Solution:**
> $$x = 2$$

> **Example 6.11 (Lecture 06 Slide 13 - Domain of Function Combinations):**
> لتكن $f(x) = x^2$ و $g(x) = \ln x$. أوجد كلاً من $(f + g)(x)$ و $\left(\frac{f}{g}\right)(x)$ مع تحديد مجال كل منهما.
>
> **خطوات الحل التفصيلية:**
> 1. مجالات الدوال الأصلية:
>    - مجال $f$: $D_1 = \mathbb{R} = (-\infty, \infty)$.
>    - مجال $g$: $D_2 = (0, \infty)$.
> 2. **دالة المجموع $(f + g)(x)$:**
>    $$(f + g)(x) = x^2 + \ln x$$
>    $$\text{Domain} = D_1 \cap D_2 = \mathbb{R} \cap (0, \infty) = (0, \infty)$$
> 3. **دالة القسمة $\left(\frac{f}{g}\right)(x)$:**
>    $$\left(\frac{f}{g}\right)(x) = \frac{x^2}{\ln x}$$
>    - أصفار المقام: $\ln x = 0 \implies x = e^0 = 1$.
>    - نستبعد أصفار المقام من التقاطع:
>    $$\text{Domain} = (D_1 \cap D_2) \setminus \{1\} = (0, \infty) \setminus \{1\} = (0, 1) \cup (1, \infty)$$

> **Example 6.12 (Lecture 06 Slide 43 - Combinations with Radicals):**
> لتكن $f(x) = x - 3$ و $g(x) = \sqrt{x - 1}$. أوجد $f + g$ و $3f - g$ و $\frac{f}{g}$ ومجالاتها.
>
> **خطوات الحل التفصيلية:**
> 1. $D_1 = \mathbb{R}$، و $D_2 = [1, \infty)$ لأن ما بداخل الجذر $x - 1 \ge 0$.
> 2. تقاطع المجالين: $D_1 \cap D_2 = [1, \infty)$.
> 3. $(f + g)(x) = x - 3 + \sqrt{x - 1}$، ومجالها $[1, \infty)$.
> 4. $(3f - g)(x) = 3(x - 3) - \sqrt{x - 1} = 3x - 9 - \sqrt{x - 1}$، ومجالها $[1, \infty)$.
> 5. $\left(\frac{f}{g}\right)(x) = \frac{x - 3}{\sqrt{x - 1}}$:
>    - صفر المقام هو $\sqrt{x - 1} = 0 \implies x = 1$.
>    - نستبعد $x = 1$ بفتح القوس:
>    $$\text{Domain}\left(\frac{f}{g}\right) = (1, \infty)$$

---

### 9. Comprehensive TestBank Questions for Module 6 (أسئلة بنك الاختبارات المعتمدة)

> **Example 6.13 (TestBank Q47 - Expressing Logarithms):**
> Express $\ln 4.5$ in terms of $\ln 2$ and $\ln 3$.
>
> **الحل التفصيلي:**
> $$4.5 = \frac{9}{2} = \frac{3^2}{2}$$
> $$\ln 4.5 = \ln\left(\frac{3^2}{2}\right) = \ln(3^2) - \ln 2 = 2\ln 3 - \ln 2$$
> **الاختيار الصحيح:** `B`

> **Example 6.14 (TestBank Q50 - Single Logarithm Simplification):**
> Express as a single simplified logarithm:
> $$\ln(x^2 - 4) - \ln(x + 2)$$
>
> **الحل:**
> $$\ln(x^2 - 4) - \ln(x + 2) = \ln\left(\frac{x^2 - 4}{x + 2}\right) = \ln\left(\frac{(x - 2)(x + 2)}{x + 2}\right) = \ln(x - 2)$$
> **الاختيار الصحيح:** `A`

> **Example 6.15 (TestBank Q53-Q56 - Exponential & Logarithmic Simplifications):**
> 1. $e^{-\ln(x^6)} = e^{\ln((x^6)^{-1})} = (x^6)^{-1} = \frac{1}{x^6}$ (الاختيار B).
> 2. $e^{\ln x + \ln y} = e^{\ln(xy)} = xy$ (الاختيار A).
> 3. $e^{\ln(2x) - \ln 3} = e^{\ln\left(\frac{2x}{3}\right)} = \frac{2x}{3}$ (الاختيار A).
> 4. $\ln(e^{5x}) = 5x$ (الاختيار B).

> **Example 6.16 (TestBank Q57-Q61 - Solving for Dependent Variable):**
> 1. $\ln y = 6x + 2 \implies y = e^{6x + 2}$ (الاختيار A).
> 2. $\ln(y - 31) = 2x \implies y - 31 = e^{2x} \implies y = e^{2x} + 31$ (الاختيار D).
> 3. $\ln(3 - 2y) = x \implies 3 - 2y = e^x \implies 2y = 3 - e^x \implies y = \frac{3 - e^x}{2}$ (الاختيار C).
> 4. $\ln(y - 3) - \ln 9 = x + \ln x \implies \ln\left(\frac{y - 3}{9}\right) = \ln(e^x) + \ln x = \ln(x e^x)$:
>    $$\frac{y - 3}{9} = x e^x \implies y - 3 = 9x e^x \implies y = 9x e^x + 3$$
>    *(الاختيار الصحيح: A).*
> 5. $e^{2t} = 49 \implies 2t = \ln 49 \implies t = \frac{\ln 49}{2} = \frac{\ln(7^2)}{2} = \frac{2\ln 7}{2} = \ln 7$ (الاختيار C).

> **Example 6.17 (TestBank Q62-Q64 - Logarithmic Definitions):**
> - $\log_3\left(\frac{1}{3}\right) = \log_3(3^{-1}) = -1$ (الاختيار D).
> - $\log_9\left(\frac{1}{81}\right) = \log_9(9^{-2}) = -2$ (الاختيار A).
> - $\log_{10}(10) = 1$ (الاختيار D).

---

### 10. Summary Formula Table for Module 6 (جدول القوانين الشامل لموديول 6)

| # | المفهوم الرياضي (Concept) | القانون / الصيغة (Formula in LaTeX) | الشروط والملاحظات (Conditions & Notes) |
|---|---|---|---|
| 1 | الدالة الأسية ومجالها | $f(x) = b^x \implies \text{Dom} = \mathbb{R}, \; \text{Ran} = (0, \infty)$ | $b > 0, b \ne 1$ والمقطع الصادي $(0, 1)$ |
| 2 | تعريف الدالة اللوغاريتمية | $y = \log_b x \iff x = b^y$ | $\text{Dom} = (0, \infty), \; \text{Ran} = \mathbb{R}$ |
| 3 | قواعد الحذف التبادلية | $b^{\log_b x} = x \; (x > 0) \quad \text{and} \quad \log_b(b^x) = x$ | $e^{\ln x} = x$ و $\ln(e^x) = x$ |
| 4 | قاعدة ضرب اللوغاريتمات | $\log_b(xy) = \log_b x + \log_b y$ | تحويل الضرب الداخلي إلى جمع لوغاريتمات |
| 5 | قاعدة قسمة اللوغاريتمات | $\log_b\left(\frac{x}{y}\right) = \log_b x - \log_b y$ | تحويل القسمة الداخلية إلى طرح لوغاريتمات |
| 6 | قاعدة القوة اللوغاريتمية | $\log_b(x^n) = n \log_b x$ | إنزال الأس كمعامل أمامي |
| 7 | مجال دالة القسمة | $\text{Domain}\left(\frac{f}{g}\right) = (D_1 \cap D_2) \setminus \{x \mid g(x) = 0\}$ | استبعاد أصفار المقام من تقاطع المجالين |
| 8 | الإزاحة الأفقية | $y = f(x \pm c)$ | $+c$ إزاحة لليسار، $-c$ إزاحة لليمين |
| 9 | الإزاحة الرأسية | $y = f(x) \pm c$ | $+c$ إزاحة لأعلى، $-c$ إزاحة لأسفل |
| 10 | الانعكاس حول المحاور | $y = -f(x) \text{ (حول } x \text{)} \quad \text{and} \quad y = f(-x) \text{ (حول } y \text{)}$ | $-f(x)$ يقلب رأسياً، $f(-x)$ يقلب أفقياً |

