# MAT114 - University Mathematics Study Book: Part 10
## Module 10: The Derivative, Differentiation Rules & Tangent/Normal Lines
### (مفهوم المشتقة رياضياً وهندسياً، قواعد التفاضل الأساسية، قاعدة السلسلة، مشتقات الدوال المثلثية والأسية واللوغاريتمية والعكسية، ومعادلتا المماس والعمودي)

---

### 1. Geometric & Physical Motivation of the Derivative (الدافع الهندسي والفيزيائي لمفهوم المشتقة)

نشأ حساب التفاضل تاريخياً للإجابة عن معضلتين أساسيتين:
1. **المعضلة الهندسية (The Tangent Line Problem):** كيفية إيجاد ميل خط المماس لمنحنى منحنٍ عند نقطة محددة.
2. **المعضلة الفيزيائية (The Velocity / Rate of Change Problem):** كيفية حساب السرعة اللحظية (Instantaneous Velocity) أو معدل التغير اللحظي لجسم متحرك عند لحظة زمنية معينة بدلاً من متوسط السرعة على فترة زمنية.

> **From Secant Line to Tangent Line (من القاطع إلى المماس):**
> لتكن \\(P(x, f(x))\\) نقطة ثابتة على منحنى الدالة \\(y = f(x)\\)، ولتكن \\(Q(x + h, f(x + h))\\) نقطة مجاورة لها على المنحنى حيث تفصل بينهما مسافة أفقية مقدارها \\(h \ne 0\\).
>
> 1. **ميل خط القاطع (Slope of the Secant Line \\(m_{\text{sec}}\\)):**
>    الخط المستقيم الواصل بين النقطتين \\(P\\) و \\(Q\\) هو خط قاطع للدالة، وميله يُعطى بمعدل التغير المتوسط (Average Rate of Change / Difference Quotient):
>    \\[m_{\text{sec}} = \frac{\Delta y}{\Delta x} = \frac{f(x + h) - f(x)}{(x + h) - x} = \frac{f(x + h) - f(x)}{h}\\]
> 2. **ميل خط المماس (Slope of the Tangent Line \\(m_{\text{tan}}\\)):**
>    عندما تقترب النقطة \\(Q\\) من النقطة \\(P\\) بلا حدود، فإن المسافة الأفقية تتلاشى (\\(h \to 0\\))؛ ويتحول خط القاطع تدريجياً ليصبح **خط المماس (Tangent Line)** للمنحنى عند النقطة \\(P\\):
>    \\[m_{\text{tan}} = \lim_{Q \to P} m_{\text{sec}} = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}\\]

---

### 2. Definition of the Derivative & Standard Notations (تعريف المشتقة والرموز الرياضية المعتمدة)

> **Definition 10.1 (The Derivative as a Limit of Difference Quotient - التعريف الرسمي للمشتقة):**
> تُعرف **مشتقة الدالة (Derivative of \\(f\\))** بالنسبة للمتغير \\(x\\)، وتُكتب \\(f'(x)\\)، بأنها النهاية الآتية:
> \\[f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}\\]
> بشرط أن تكون هذه النهاية موجودة (Exists).
> - إذا كانت النهاية موجودة عند قيمة معينة \\(x = a\\)، يُقال إن الدالة **قابلة للاشتقاق عند \\(a\\) (Differentiable at \\(a\\))**، وتكون قيمة المشتقة \\(f'(a)\\) هي بالضبط **ميل خط المماس** لمنحنى الدالة عند النقطة \\((a, f(a))\\).
>
> **صيغة بديلة مكافئة عند نقطة محددة \\(x = a\\):**
> بوضع \\(x = a + h \implies h = x - a\\)؛ فعندما \\(h \to 0\\) فإن \\(x \to a\\):
> \\[f'(a) = \lim_{x \to a} \frac{f(x) - f(a)}{x - a}\\]

> **Theorem 10.1 (Equivalent Notations for the Derivative - رموز التفاضل المتكافئة):**
> إذا كانت \\(y = f(x)\\) دالة قابلة للاشتقاق، فإن جميع الرموز الآتية متكافئة تماماً وتُعبر عن المشتقة الأولى:
> \\[f'(x) = y' = \frac{df}{dx} = \frac{dy}{dx} = \frac{d}{dx}\big(f(x)\big) = D f(x)\\]
> - الرمز \\(f'(x)\\) و \\(y'\\) يُنسب إلى العالم **لاغرانج (Lagrange Notation)**.
> - الرمز \\(\frac{dy}{dx}\\) و \\(\frac{d}{dx}\\) يُنسب إلى العالم **لايبنتز (Leibniz Notation)**.
> - الرمز \\(D f(x)\\) يمثل **مؤثر التفاضل (Differential Operator)**.

> **Theorem 10.2 (Differentiability Implies Continuity - قابلية الاشتقاق تقتضي الاتصال):**
> إذا كانت الدالة \\(f\\) قابلة للاشتقاق عند \\(x = a\\)، فإنها تكون **حتماً متصلة عند \\(x = a\\)**:
> \\[f \text{ is differentiable at } a \implies f \text{ is continuous at } a\\]
> 
> **تحذير حاسم (The Converse is NOT True):**
> عكس هذه النظرية ليس صحيحاً بالضرورة؛ فالطبيعي أن تكون الدالة متصلة تماماً عند نقطة ولكنها غير قابلة للاشتقاق عندها.
> **الحالات التي تفشل فيها الدالة في أن تكون قابلة للاشتقاق هندسياً:**
> 1. **الركن أو الزاوية الحادة (Corner Point):** مثل دالة المقياس \\(f(x) = |x|\\) عند \\(x = 0\\)، حيث تكون المشتقة من اليمين \\(+1\\) ومن اليسار \\(-1\\) (المشتقتان الأحاديتان غير متساويتين).
> 2. **السن المدبب (Cusp):** حيث تقترب المماسات من جهة إلى \\(+\infty\\) ومن الجهة الأخرى إلى \\(-\infty\\).
> 3. **المماس الرأسي (Vertical Tangent Line):** حيث تكون النهاية \\(\lim_{h \to 0} \frac{f(a+h)-f(a)}{h} = \pm\infty\\) (الميل غير معرّف).
> 4. **نقاط عدم الاتصال (Discontinuities):** أي نقطة انقطاع تجعل المشتقة غير موجودة مباشرة.

---

### 3. Master Differentiation Rules (قواعد الاشتقاق الجبرية الكلية)

لتكن \\(f(x)\\) و \\(g(x)\\) دوالاً قابلة للاشتقاق، وليكن \\(c\\) و \\(n\\) أعداداً حقيقية ثابتة:

> **Theorem 10.3 (Basic Properties & Algebraic Rules):**
>
> 1. **مشتقة الدالة الثابتة (Constant Rule):**
>    \\[\frac{d}{dx}(c) = 0\\]
> 2. **المعامل الثابت المضروب في دالة (Constant Multiple Rule):**
>    \\[\big(c \cdot f(x)\big)' = c \cdot f'(x)\\]
> 3. **قاعدة القوة (The Power Rule):**
>    \\[\frac{d}{dx}(x^n) = n x^{n - 1}, \quad \forall n \in \mathbb{R}\\]
>    - حالة خاصة: \\(\frac{d}{dx}(x) = 1 \cdot x^0 = 1\\).
> 4. **مشتقة الجمع والطرح (Sum and Difference Rule):**
>    \\[\big(f(x) \pm g(x)\big)' = f'(x) \pm g'(x)\\]
> 5. **قاعدة حاصل ضرب دالتين (The Product Rule):**
>    \\[\big(f(x) \cdot g(x)\big)' = f'(x) \cdot g(x) + f(x) \cdot g'(x)\\]
>    *(لفظياً: مشتقة الأولى × الثانية + الأولى × مشتقة الثانية).*
> 6. **قاعدة خارج قسمة دالتين (The Quotient Rule):**
>    \\[\left(\frac{f(x)}{g(x)}\right)' = \frac{f'(x) \cdot g(x) - f(x) \cdot g'(x)}{\big(g(x)\big)^2}, \quad \big(g(x) \ne 0\big)\\]
>    *(لفظياً: [مشتقة البسط × المقام − البسط × مشتقة المقام] ÷ [مربع المقام]).*

---

### 4. The Chain Rule & Generalized Power Rule (قاعدة السلسلة وقوة الدالة)

> **Theorem 10.4 (The Chain Rule for Composite Functions - قاعدة السلسلة):**
> إذا كانت \\(y = f(u)\\) قابلة للاشتقاق بالنسبة إلى \\(u\\)، وكانت \\(u = g(x)\\) قابلة للاشتقاق بالنسبة إلى \\(x\\)، فإن الدالة المركبة \\((f \circ g)(x) = f(g(x))\\) تكون قابلة للاشتقاق بالنسبة إلى \\(x\\)، وتُعطى مشتقتها بـ:
> \\[\frac{d}{dx}\big[f(g(x))\big] = f'\big(g(x)\big) \cdot g'(x)\\]
> وبالصيغة الرمزية للايبنتز:
> \\[\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx}\\]

> **Theorem 10.5 (Generalized Power Rule - مشتقة القوس المرفوع لأس):**
> بتطبيق قاعدة السلسلة على دالة داخلية مرفوعة لأس:
> \\[\frac{d}{dx}\left([g(x)]^n\right) = n [g(x)]^{n-1} \cdot g'(x)\\]
> - **قاعدة مشتقة الجذر التربيعي السريعة (Square Root Rule):**
>   بما أن \\(\sqrt{g(x)} = [g(x)]^{1/2}\\):
>   \\[\frac{d}{dx}\left(\sqrt{g(x)}\right) = \frac{1}{2\sqrt{g(x)}} \cdot g'(x) = \frac{g'(x)}{2\sqrt{g(x)}}\\]
>   *(مشتقة ما تحت الجذر مقسومة على ضعف الجذر) .*

---

### 5. Derivatives of Transcendental Functions (مشتقات الدوال المتسامية)

#### أ. مشتقات الدوال المثلثية (Derivatives of Trigonometric Functions):
\\[\frac{d}{dx}(\sin x) = \cos x \qquad\qquad \frac{d}{dx}(\cos x) = -\sin x\\]
\\[\frac{d}{dx}(\tan x) = \sec^2 x \qquad\qquad \frac{d}{dx}(\cot x) = -\csc^2 x\\]
\\[\frac{d}{dx}(\sec x) = \sec x \tan x \qquad\qquad \frac{d}{dx}(\csc x) = -\csc x \cot x\\]
*(ملاحظة للاستذكار: كل دالة تبدأ بحرف "C" تكون مشتقتها سالبة الإشارة).*

#### ب. مشتقات الدوال الأسية (Derivatives of Exponential Functions):
1. **الأساس العام \\(a > 0\\) مع \\(a \ne 1\\):**
   \\[\frac{d}{dx}(a^x) = a^x \ln a\\]
   وباستخدام قاعدة السلسلة لأس مركب \\(g(x)\\):
   \\[\frac{d}{dx}\big(a^{g(x)}\big) = a^{g(x)} \cdot \ln a \cdot g'(x)\\]
2. **الأساس الطبيعي \\(e\\) (The Natural Exponential):**
   بما أن \\(\ln e = 1\\):
   \\[\frac{d}{dx}(e^x) = e^x\\]
   \\[\frac{d}{dx}\big(e^{g(x)}\big) = e^{g(x)} \cdot g'(x)\\]

#### ج. مشتقات الدوال اللوغاريتمية (Derivatives of Logarithmic Functions):
1. **اللوغاريتم الطبيعي \\(\ln x\\):**
   \\[\frac{d}{dx}(\ln x) = \frac{1}{x}, \quad (x > 0)\\]
   \\[\frac{d}{dx}\big(\ln(g(x))\big) = \frac{g'(x)}{g(x)}\\]
2. **اللوغاريتم ذو الأساس العام \\(\log_a x\\):**
   \\[\frac{d}{dx}(\log_a x) = \frac{1}{x \ln a}\\]
   \\[\frac{d}{dx}\big(\log_a(g(x))\big) = \frac{g'(x)}{g(x) \ln a}\\]

#### د. مشتقات الدوال المثلثية العكسية (Derivatives of Inverse Trig Functions):
\\[\frac{d}{dx}(\sin^{-1} x) = \frac{1}{\sqrt{1 - x^2}} \qquad\qquad \frac{d}{dx}(\cos^{-1} x) = \frac{-1}{\sqrt{1 - x^2}}\\]
\\[\frac{d}{dx}(\tan^{-1} x) = \frac{1}{1 + x^2} \qquad\qquad \frac{d}{dx}(\cot^{-1} x) = \frac{-1}{1 + x^2}\\]
\\[\frac{d}{dx}(\sec^{-1} x) = \frac{1}{|x|\sqrt{x^2 - 1}} \qquad\qquad \frac{d}{dx}(\csc^{-1} x) = \frac{-1}{|x|\sqrt{x^2 - 1}}\\]

---

### 6. Equations of Tangent and Normal Lines (معادلتا خط المماس والخط العمودي)

> **Definition 10.2 (Equations of Tangent & Normal Lines):**
> لتكن \\(y = f(x)\\) دالة قابلة للاشتقاق عند النقطة \\(P(x_0, y_0)\\) الواقعة على منحناها، حيث \\(y_0 = f(x_0)\\):
>
> 1. **ميل خط المماس (\\(m_T\\) - Slope of Tangent Line):**
>    \\[m_T = f'(x_0)\\]
> 2. **معادلة خط المماس (\\(L_T\\) - Tangent Line Equation):**
>    \\[y - y_0 = m_T (x - x_0) \iff y = f'(x_0)(x - x_0) + f(x_0)\\]
>
> 3. **ميل الخط العمودي على المماس (\\(m_N\\) - Slope of Normal Line):**
>    بما أن خط المماس والخط العمودي متعامدان هندسياً (\\(L_T \perp L_N \implies m_T \cdot m_N = -1\\)):
>    \\[m_N = -\frac{1}{m_T} = -\frac{1}{f'(x_0)}, \quad \big(f'(x_0) \ne 0\big)\\]
> 4. **معادلة الخط العمودي (\\(L_N\\) - Normal Line Equation):**
>    \\[y - y_0 = -\frac{1}{f'(x_0)} (x - x_0)\\]

---

### 7. Step-by-Step Worked Problems from Lecture 10 & Tutorial 10 (الأمثلة المحلولة بالخطوات الكاملة)

#### المحور الأول: مسائل حساب المشتقة الأساسية والمضروبة والمقسومة (Tutorial 10) 

> **Problem 10.1 (Tutorial 10, Problem 1 - Polynomial Differentiation):**
> أوجد مشتقة الدالة :
> \\[f(x) = x^2 - 3x + 10\\]
>
> **خطوات الحل التفصيلية :**
> نطبق قاعدتي القوة والثابت:
> - \\(\frac{d}{dx}(x^2) = 2x^{2-1} = 2x\\)
> - \\(\frac{d}{dx}(-3x) = -3(1) = -3\\)
> - \\(\frac{d}{dx}(10) = 0\\)
>
> \\[f'(x) = 2x - 3\\]

> **Problem 10.2 (Tutorial 10, Problem 2 - Product Rule & Expansion Comparison):**
> أوجد مشتقة الدالة :
> \\[f(x) = (x^2 - 1)(x^3 - 2x + 1)\\]
>
> **الحل بطريقتين نموذجيتين:**
> - **الطريقة الأولى (تطبيق قاعدة حاصل الضرب Product Rule):**
>   نفرض \\(u = x^2 - 1 \implies u' = 2x\\)، ونفرض \\(v = x^3 - 2x + 1 \implies v' = 3x^2 - 2\\) :
>   \\[f'(x) = u' v + u v' = (2x)(x^3 - 2x + 1) + (x^2 - 1)(3x^2 - 2)\\]
>   بفك الأقواس وتبسيط الحدود:
>   \\[(2x^4 - 4x^2 + 2x) + (3x^4 - 2x^2 - 3x^2 + 2) = (2x^4 - 4x^2 + 2x) + (3x^4 - 5x^2 + 2)\\]
>   \\[f'(x) = 5x^4 - 9x^2 + 2x + 2\\]
>
> - **الطريقة الثانية (الفك الجبري أولاً ثم الاشتقاق Algebraic Expansion):**
>   نضرب القوسين قبل إجراء التفاضل :
>   \\[f(x) = x^2(x^3 - 2x + 1) - 1(x^3 - 2x + 1) = x^5 - 2x^3 + x^2 - x^3 + 2x - 1 = x^5 - 3x^3 + x^2 + 2x - 1\\]
>   نشتق كل حد مباشرة باستخدام قاعدة القوة :
>   \\[f'(x) = 5x^4 - 3(3x^2) + 2x + 2 - 0 = 5x^4 - 9x^2 + 2x + 2\\]
>   *(نفس الناتج تماماً).*

> **Problem 10.3 (Tutorial 10, Problem 3 - Quotient Rule vs. Term-by-Term Division):**
> أوجد مشتقة الدالة :
> \\[f(x) = \frac{x^3 + 2x^2 - 1}{x}\\]
>
> **الحل بطريقتين:**
> - **طريقة A (قاعدة القسمة Quotient Rule) :**
>   \\[f'(x) = \frac{(3x^2 + 4x)(x) - (x^3 + 2x^2 - 1)(1)}{x^2} = \frac{3x^3 + 4x^2 - x^3 - 2x^2 + 1}{x^2} = \frac{2x^3 + 2x^2 + 1}{x^2}\\]
> - **طريقة C (توزيع البسط على المقام Term-by-Term Division) :**
>   \\[f(x) = \frac{x^3}{x} + \frac{2x^2}{x} - \frac{1}{x} = x^2 + 2x - x^{-1}\\]
>   نشتق مباشرة بقاعدة القوة:
>   \\[f'(x) = 2x + 2 - (-1)x^{-2} = 2x + 2 + \frac{1}{x^2} = \frac{2x^3 + 2x^2 + 1}{x^2}\\]

> **Problem 10.4 (Tutorial 10, Problem 4 - Negative Exponent & Chain Rule):**
> أوجد مشتقة الدالة :
> \\[f(x) = \frac{1}{(x^2 + 4)^3}\\]
>
> **خطوات الحل التفصيلية :**
> 1. إعادة كتابة الدالة برفع المقام إلى البسط بأس سالب :
>    \\[f(x) = (x^2 + 4)^{-3}\\]
> 2. تطبيق قاعدة القوة المعممة (قاعدة السلسلة) :
>    \\[f'(x) = -3(x^2 + 4)^{-3 - 1} \cdot \frac{d}{dx}(x^2 + 4) = -3(x^2 + 4)^{-4} \cdot (2x)\\]
> 3. تجميع العوامل وإعادة الأس السالب إلى المقام:
>    \\[f'(x) = \frac{-6x}{(x^2 + 4)^4}\\]

> **Problem 10.5 (Tutorial 10, Problem 5 - Radical Chain Rule):**
> أوجد مشتقة الدالة :
> \\[f(x) = \sqrt{x^3 + 1}\\]
>
> **خطوات الحل التفصيلية :**
> - كتابة الجذر في صورة أس كسري: \\(f(x) = (x^3 + 1)^{1/2}\\) .
> - المشتقة:
>   \\[f'(x) = \frac{1}{2}(x^3 + 1)^{-1/2} \cdot (3x^2) = \frac{3x^2}{2\sqrt{x^3 + 1}}\\]

> **Problem 10.6 (Tutorial 10, Problem 6 - Fractional Radical Power Rule):**
> أوجد مشتقة الدالة :
> \\[f(x) = \frac{x^2}{\sqrt{x^3 + 1}}\\]
>
> **خطوات الحل التفصيلية :**
> 1. نكتب الدالة على صورة حاصل ضرب: \\(f(x) = x^2 \cdot (x^3 + 1)^{-1/2}\\) .
> 2. نطبق قاعدة حاصل الضرب :
>    \\[f'(x) = (x^2)' \cdot (x^3 + 1)^{-1/2} + x^2 \cdot \left[(x^3 + 1)^{-1/2}\right]'\\]
>    \\[= 2x (x^3 + 1)^{-1/2} + x^2 \left[-\frac{1}{2}(x^3 + 1)^{-3/2} \cdot (3x^2)\right]\\]
> 3. التبسيط وتوحيد المقامات :
>    \\[f'(x) = \frac{2x}{\sqrt{x^3 + 1}} - \frac{3x^4}{2\sqrt{(x^3 + 1)^3}} = \frac{2x \cdot 2(x^3 + 1) - 3x^4}{2(x^3 + 1)^{3/2}} = \frac{4x^4 + 4x - 3x^4}{2(x^3 + 1)^{3/2}} = \frac{x^4 + 4x}{2\sqrt{(x^3 + 1)^3}}\\]

---

#### المحور الثاني: مسائل معادلات خط المماس والعمودي (Tangent & Normal Lines) 

> **Problem 10.7 (Tutorial 10, Problem 1 - Tangent and Normal to Radical Function):**
> أوجد معادلتي خط المماس والخط العمودي لمنحنى الدالة:
> $$f(x) = \sqrt{x^2 + 16}$$
> عند النقطة المحددة بـ $x_0 = a = 3$ .
>
> **خطوات الحل التفصيلية :**
> 1. **إيجاد الإحداثي الصادي لنقطة التماس (\\(y_0\\)):**
>    $$y_0 = f(3) = \sqrt{3^2 + 16} = \sqrt{9 + 16} = \sqrt{25} = 5$$
>    إذن نقطة التماس هي: $P(3, 5)$ .
>
> 2. **إيجاد دالة المشتقة $f'(x)$:**
>    $$f'(x) = \frac{d}{dx}\left(\sqrt{x^2 + 16}\right) = \frac{2x}{2\sqrt{x^2 + 16}} = \frac{x}{\sqrt{x^2 + 16}}$$
>
> 3. **حساب ميل المماس (\\(m_T\\)):**
>    بالتعويض عن $x = 3$ في المشتقة :
>    $$m_T = f'(3) = \frac{3}{\sqrt{3^2 + 16}} = \frac{3}{5}$$
>
> 4. **معادلة خط المماس (\\(L_T\\)):**
>    $$y - y_0 = m_T (x - x_0) \implies y - 5 = \frac{3}{5}(x - 3)$$
>    $$y = \frac{3}{5}x - \frac{9}{5} + 5 = \frac{3}{5}x + \frac{16}{5}$$
>
> 5. **حساب ميل العمودي (\\(m_N\\)):**
>    $$m_N = -\frac{1}{m_T} = -\frac{1}{3/5} = -\frac{5}{3}$$
>
> 6. **معادلة الخط العمودي (\\(L_N\\)):**
>    $$y - y_0 = m_N (x - x_0) \implies y - 5 = -\frac{5}{3}(x - 3)$$
>    $$y = -\frac{5}{3}x + 5 + 5 = -\frac{5}{3}x + 10$$

> **Problem 10.8 (Tutorial 10, Problem 2 - Tangent and Normal to Rational Function):**
> أوجد معادلتي خط المماس والخط العمودي لمنحنى الدالة:
> $$f(x) = \frac{6}{x^2 + 4}$$
> عند النقطة $x_0 = a = -2$ .
>
> **خطوات الحل التفصيلية:**
> 1. **نقطة التماس (\\(P\\)):**
>    $$y_0 = f(-2) = \frac{6}{(-2)^2 + 4} = \frac{6}{4 + 4} = \frac{6}{8} = \frac{3}{4} \implies P\left(-2, \frac{3}{4}\right)$$
> 2. **مشتقة الدالة:**
>    $$f(x) = 6(x^2 + 4)^{-1} \implies f'(x) = 6(-1)(x^2 + 4)^{-2}(2x) = \frac{-12x}{(x^2 + 4)^2}$$
> 3. **حساب ميل المماس (\\(m_T\\)):**
>    $$m_T = f'(-2) = \frac{-12(-2)}{((-2)^2 + 4)^2} = \frac{24}{(8)^2} = \frac{24}{64} = \frac{3}{8}$$
> 4. **معادلة خط المماس (\\(L_T\\)):**
>    $$y - \frac{3}{4} = \frac{3}{8}(x - (-2)) \implies y = \frac{3}{8}(x + 2) + \frac{3}{4} = \frac{3}{8}x + \frac{6}{8} + \frac{6}{8} = \frac{3}{8}x + \frac{3}{2}$$
> 5. **ميل ومعادلة العمودي (\\(L_N\\)):**
>    $$m_N = -\frac{1}{m_T} = -\frac{8}{3}$$
>    $$y - \frac{3}{4} = -\frac{8}{3}(x + 2) \implies y = -\frac{8}{3}x - \frac{16}{3} + \frac{3}{4} = -\frac{8}{3}x - \frac{55}{12}$$

---

#### المحور الثالث: مسائل المحاضرة 10 (Transcendental & Chain Rule Problems)

> **Problem 10.9 (Lecture 10 Part 1, Example 6.1 - Product of Power & Cosine):**
> احسب مشتقة الدالة:
> $$f(x) = x^5 \cos x$$
>
> **خطوات الحل التفصيلية:**
> نطبق قاعدة حاصل الضرب:
> $$f'(x) = \frac{d}{dx}(x^5) \cdot \cos x + x^5 \cdot \frac{d}{dx}(\cos x)$$
> بما أن $\frac{d}{dx}(x^5) = 5x^4$ و $\frac{d}{dx}(\cos x) = -\sin x$:
> $$f'(x) = 5x^4 \cos x + x^5 (-\sin x) = 5x^4 \cos x - x^5 \sin x$$

> **Problem 10.10 (Lecture 10 Part 2, Example 7.2 - Exponential Chain Rule):**
> احسب مشتقة كل من الدوال الآتية:
> 
> 1. $f(x) = 3e^{x^2}$:
>    $$f'(x) = 3 \cdot e^{x^2} \cdot \frac{d}{dx}(x^2) = 3 e^{x^2} (2x) = 6x e^{x^2}$$
> 
> 2. $g(x) = x e^{2/x}$:
>    نطبق قاعدة حاصل الضرب حيث الدالة الثانية مركبة:
>    $$g'(x) = (x)' \cdot e^{2/x} + x \cdot \frac{d}{dx}(e^{2x^{-1}})$$
>    $$= 1 \cdot e^{2/x} + x \cdot \left[e^{2/x} \cdot (-2x^{-2})\right] = e^{2/x} - \frac{2x e^{2/x}}{x^2} = e^{2/x}\left(1 - \frac{2}{x}\right)$$
> 
> 3. $h(x) = 3^{2x^2}$:
>    نطبق قاعدة الأساس العام $a^{g(x)}$:
>    $$h'(x) = 3^{2x^2} \cdot \ln 3 \cdot \frac{d}{dx}(2x^2) = 3^{2x^2} \cdot \ln 3 \cdot (4x) = 4x (\ln 3) 3^{2x^2}$$

> **Problem 10.11 (Lecture 10 Part 2, Example 8.5 - Inverse Trig Chain Rule):**
> احسب مشتقة كل مما يأتي:
> 
> 1. $\frac{d}{dx}\left(\cos^{-1}(3x^2)\right)$:
>    نطبق قاعدة مشتقة الكوزين العكسية مع ضرب مشتقة الزاوية في البسط:
>    $$\frac{d}{dx}\left(\cos^{-1}(u)\right) = \frac{-u'}{\sqrt{1 - u^2}}$$
>    حيث $u = 3x^2 \implies u' = 6x$ و $u^2 = (3x^2)^2 = 9x^4$:
>    $$\frac{d}{dx}\left(\cos^{-1}(3x^2)\right) = \frac{-6x}{\sqrt{1 - 9x^4}}$$
> 
> 2. $\frac{d}{dx}\left(\tan^{-1}(x^3)\right)$:
>    $$\frac{d}{dx}\left(\tan^{-1}(u)\right) = \frac{u'}{1 + u^2}$$
>    حيث $u = x^3 \implies u' = 3x^2$ و $u^2 = (x^3)^2 = x^6$:
>    $$\frac{d}{dx}\left(\tan^{-1}(x^3)\right) = \frac{3x^2}{1 + x^6}$$
> 
> 3. $\frac{d}{dx}\left((\sec^{-1} x)^2\right)$:
>    تطبيق قاعدة القوة المعممة مع مشتقة القاطع العكسي:
>    $$= 2(\sec^{-1} x)^{2 - 1} \cdot \frac{d}{dx}(\sec^{-1} x) = \frac{2\sec^{-1} x}{|x|\sqrt{x^2 - 1}}$$

---

### 8. Master Formula Summary Table for Module 10 (جدول القوانين الشامل للتفاضل والمشتقات)

| # | الدالة الأصلية \\(f(x)\\) | المشتقة الأولى \\(f'(x) = \frac{df}{dx}\\) | القاعدة أو النظرية المطبقة |
|---|---|---|---|
| 1 | \\(c\\) (ثابت) | \\(0\\) | Constant Rule |
| 2 | \\(x^n\\) | \\(n x^{n-1}\\) | Power Rule |
| 3 | \\(c \cdot u(x)\\) | \\(c \cdot u'(x)\\) | Constant Multiple |
| 4 | \\(u(x) \pm v(x)\\) | \\(u'(x) \pm v'(x)\\) | Sum & Difference |
| 5 | \\(u(x) \cdot v(x)\\) | \\(u'(x)v(x) + u(x)v'(x)\\) | Product Rule |
| 6 | \\(\frac{u(x)}{v(x)}\\) | \\(\frac{u'(x)v(x) - u(x)v'(x)}{[v(x)]^2}\\) | Quotient Rule |
| 7 | \\([g(x)]^n\\) | \\(n [g(x)]^{n-1} g'(x)\\) | Generalized Power / Chain Rule |
| 8 | \\(\sqrt{g(x)}\\) | \\(\frac{g'(x)}{2\sqrt{g(x)}}\\) | Square Root Chain Rule  |
| 9 | \\(\sin x\\) | \\(\cos x\\) | Trig Derivative |
| 10 | \\(\cos x\\) | \\(-\sin x\\) | Trig Derivative |
| 11 | \\(\tan x\\) | \\(\sec^2 x\\) | Trig Derivative |
| 12 | \\(\sec x\\) | \\(\sec x \tan x\\) | Trig Derivative |
| 13 | \\(e^{g(x)}\\) | \\(e^{g(x)} \cdot g'(x)\\) | Natural Exponential Chain Rule |
| 14 | \\(a^{g(x)}\\) | \\(a^{g(x)} \ln a \cdot g'(x)\\) | General Exponential Derivative |
| 15 | \\(\ln(g(x))\\) | \\(\frac{g'(x)}{g(x)}\\) | Natural Logarithm Derivative |
| 16 | \\(\sin^{-1}(g(x))\\) | \\(\frac{g'(x)}{\sqrt{1 - [g(x)]^2}}\\) | Inverse Sine Chain Rule |
| 17 | \\(\cos^{-1}(g(x))\\) | \\(\frac{-g'(x)}{\sqrt{1 - [g(x)]^2}}\\) | Inverse Cosine Chain Rule |
| 18 | \\(\tan^{-1}(g(x))\\) | \\(\frac{g'(x)}{1 + [g(x)]^2}\\) | Inverse Tangent Chain Rule |
| 19 | معادلة خط المماس | \\(y - y_0 = f'(x_0)(x - x_0)\\) | Tangent Line Equation  |
| 20 | معادلة خط العمودي | \\(y - y_0 = -\frac{1}{f'(x_0)}(x - x_0)\\) | Normal Line Equation (\\(m_T \cdot m_N = -1\\)) |

---

