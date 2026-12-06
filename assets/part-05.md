## Module 5: Trigonometric and Inverse Trigonometric Functions
### (الدوال المثلثية، مفهوم الدوال الدورية، دائرة الوحدة، والمتطابقات، والدوال المثلثية العكسية)

---

### 1. Periodic Functions & Fundamental Period (الدوال الدورية والزمن الدوري الأساسي)

> **Definition 5.1 (Periodic Function - الدالة الدورية):**
> تُسمى الدالة $f$ **دالة دورية (Periodic Function)** إذا وُجد عدد حقيقي موجب قطوعاً $T > 0$ بحيث يتحقق الشرط الآتي:
> $$f(x + T) = f(x)$$
> لكل قيم $x$ بحيث يكون كل من $x$ و $x + T$ واقعين في مجال الدالة $\text{Domain}(f)$.
>
> - يُسمى العدد $T$ **دورة (Period)** للدالة.
> - **Fundamental Period (الدورة الأساسية):**
>   أصغر عدد حقيقي موجب قطوعاً $T > 0$ يحقق المعادلة $f(x + T) = f(x)$ يُسمى **الدورة الأساسية (Fundamental Period)** للدالة.
> - إذا كانت الدالة دورية بدورة أساسية $T$، فإن أي مضاعف صحيح موجب لها $nT$ (حيث $n \in \mathbb{N}$) يُعد أيضاً دورة لنفس الدالة:
>   $$f(x + nT) = f(x), \quad \forall n \in \mathbb{Z}$$

> **Note (تنبيه مفهومي من محاضرة الدكتور أحمد صلاح):**
> - هندسياً، الدالة الدورية هي الدالة التي يُكرر رسمها البياني نفس الشكل تماماً وبنفس الارتفاع والانخفاض كلما تحركنا أفقياً على محور السينات بمسافة مقدارها $T$.
> - لو عندك دالة مثل $\sin x$، فإن $2\pi$ هي الدورة الأساسية (Fundamental Period)، لكن $4\pi$ و $6\pi$ و $8\pi$ تعتبر أيضاً دورات (Periods) للدالة، ولكن لما نسأل في الامتحان عن الـ Period بنقصد دائماً أصغر قيمة موجبة وهي الـ Fundamental Period.

---

### 2. The Unit Circle, Radian Measure & The Six Trigonometric Functions (دائرة الوحدة، القياس الدائري، والدوال الست)

> **Definition 5.2 (Radian Measure and Conversion Rules):**
> في حساب المثلثات الجامعي، تُقاس الزوايا دائماً **بالتقدير الدائري (Radians)** ما لم يُنص صراحة على خلاف ذلك.
> - زاوية مقدارها $1\text{ rad}$ هي الزاوية المركزية التي تقابل قوساً طوله مساوٍ تماماً لنصف قطر الدائرة ($s = r$).
> - العلاقة الأساسية للتحويل بين التقدير الستيني (Degrees) والدائري (Radians):
>   $$\pi \text{ rad} = 180^\circ$$
> 1. **التحويل من درجات إلى راديان (Degrees to Radians):**
>    $$\theta_{\text{rad}} = \theta_{\text{deg}} \times \frac{\pi}{180^\circ}$$
> 2. **التحويل من راديان إلى درجات (Radians to Degrees):**
>    $$\theta_{\text{deg}} = \theta_{\text{rad}} \times \frac{180^\circ}{\pi}$$

> **Table 5.1: Benchmark Angles Conversion (جدول الزوايا القياسية المشهورة):**
>
> | Degree ($\theta^\circ$) | $0^\circ$ | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ | $120^\circ$ | $135^\circ$ | $150^\circ$ | $180^\circ$ | $270^\circ$ | $360^\circ$ |
> |---|---|---|---|---|---|---|---|---|---|---|---|
> | Radian ($\theta\text{ rad}$) | $0$ | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ | $\frac{2\pi}{3}$ | $\frac{3\pi}{4}$ | $\frac{5\pi}{6}$ | $\pi$ | $\frac{3\pi}{2}$ | $2\pi$ |

> **Definition 5.3 (The Unit Circle Definition of Sine and Cosine):**
> لتكن دائرة الوحدة (Unit Circle) هي الدائرة المتركزة في نقطة الأصل ونصف قطرها $r = 1$، ومعادلتها:
> $$x^2 + y^2 = 1$$
> إذا رسمنا زاوية موجهة قياسها $\theta$ في الوضع القياسي (ضلع الابتداء هو محور السينات الموجب)، وكان ضلع الانتهاء يقطع دائرة الوحدة في نقطة وحيدة $P(x, y)$، فإننا نُعرّف:
> 1. **جيب تمام الزاوية (Cosine Function):**
>    $$\cos \theta = x \quad (\text{the } x\text{-coordinate of point } P)$$
> 2. **جيب الزاوية (Sine Function):**
>    $$\sin \theta = y \quad (\text{the } y\text{-coordinate of point } P)$$
> 
> وبما أن النقطة $P(x, y)$ واقعة على محيط دائرة الوحدة $x^2 + y^2 = 1$، ينتج مباشرة المتطابقة الفيثاغورسية الأساسية:
> $$\cos^2 \theta + \sin^2 \theta = 1$$

> **Definition 5.4 (The Four Secondary Trigonometric Functions):**
> تُعرف الدوال المثلثية الأربع المتبقية بدلالة $\sin \theta$ و $\cos \theta$:
> 1. **ظل الزاوية (Tangent):**
>    $$\tan \theta = \frac{\sin \theta}{\cos \theta}, \quad (\cos \theta \ne 0)$$
> 2. **ظل تمام الزاوية (Cotangent):**
>    $$\cot \theta = \frac{\cos \theta}{\sin \theta} = \frac{1}{\tan \theta}, \quad (\sin \theta \ne 0)$$
> 3. **قاطع الزاوية (Secant):**
>    $$\sec \theta = \frac{1}{\cos \theta}, \quad (\cos \theta \ne 0)$$
> 4. **قاطع تمام الزاوية (Cosecant):**
>    $$\csc \theta = \frac{1}{\sin \theta}, \quad (\sin \theta \ne 0)$$

---

### 3. Detailed Properties of the Six Functions (خواص ومجالات ومدايات الدوال الست)

> **Theorem 5.1 (Comprehensive Domain, Range, Periodicity & Parity):**
>
> 1. **دالة الجيب (Sine Function) $f(x) = \sin x$:**
>    - **Domain:** $\mathbb{R} = (-\infty, \infty)$
>    - **Range:** $[-1, 1]$ (دالة محدودة Bounded: $-1 \le \sin x \le 1$)
>    - **Fundamental Period:** $T = 2\pi$
>    - **Parity:** دالة فردية (Odd Function): $\sin(-x) = -\sin x$
>    - **Zeros (الأصفار):** $x = n\pi$ حيث $n \in \mathbb{Z}$
>
> 2. **دالة جيب التمام (Cosine Function) $f(x) = \cos x$:**
>    - **Domain:** $\mathbb{R} = (-\infty, \infty)$
>    - **Range:** $[-1, 1]$ (دالة محدودة Bounded: $-1 \le \cos x \le 1$)
>    - **Fundamental Period:** $T = 2\pi$
>    - **Parity:** دالة زوجية (Even Function): $\cos(-x) = \cos x$
>    - **Zeros (الأصفار):** $x = (2n + 1)\frac{\pi}{2}$ حيث $n \in \mathbb{Z}$
>    - **العلاقة البيانية بالساين:** منحنى الكوزين هو نفس منحنى الساين بإزاحة أفقية لليسار بمقدار $\frac{\pi}{2}$:
>      $$\cos x = \sin\left(x + \frac{\pi}{2}\right)$$
>
> 3. **دالة الظل (Tangent Function) $f(x) = \tan x$:**
>    - **Domain:** جميع الأعداد الحقيقية ما عدا أصفار الكوزين:
>      $$\text{Domain}(\tan) = \mathbb{R} \setminus \left\{(2n + 1)\frac{\pi}{2} \;\middle|\; n \in \mathbb{Z}\right\}$$
>    - **Range:** $(-\infty, \infty)$ (غير محدودة Unbounded)
>    - **Fundamental Period:** $T = \pi$
>    - **Parity:** دالة فردية (Odd Function): $\tan(-x) = -\tan x$
>    - **Vertical Asymptotes (خطوط التقارب الرأسية):**
>      $$x = (2n + 1)\frac{\pi}{2}, \quad n \in \mathbb{Z}$$
>
> 4. **دالة القاطع (Secant Function) $f(x) = \sec x = \frac{1}{\cos x}$:**
>    - **Domain:** $\mathbb{R} \setminus \left\{(2n + 1)\frac{\pi}{2} \;\middle|\; n \in \mathbb{Z}\right\}$
>    - **Range:** $(-\infty, -1] \cup [1, \infty) \iff |\sec x| \ge 1$
>    - **Fundamental Period:** $T = 2\pi$
>    - **Parity:** دالة زوجية (Even): $\sec(-x) = \sec x$
>
> 5. **دالة قاطع التمام (Cosecant Function) $f(x) = \csc x = \frac{1}{\sin x}$:**
>    - **Domain:** $\mathbb{R} \setminus \{n\pi \mid n \in \mathbb{Z}\}$
>    - **Range:** $(-\infty, -1] \cup [1, \infty) \iff |\csc x| \ge 1$
>    - **Fundamental Period:** $T = 2\pi$
>    - **Parity:** دالة فردية (Odd): $\csc(-x) = -\csc x$
>
> 6. **دالة ظل التمام (Cotangent Function) $f(x) = \cot x = \frac{\cos x}{\sin x}$:**
>    - **Domain:** $\mathbb{R} \setminus \{n\pi \mid n \in \mathbb{Z}\}$
>    - **Range:** $(-\infty, \infty)$
>    - **Fundamental Period:** $T = \pi$
>    - **Parity:** دالة فردية (Odd): $\cot(-x) = -\cot x$

---

### 4. Amplitude, Period & Scaling Transformations (السعة والتردد والتحويلات الهندسية)

> **Theorem 5.2 (General Sinusoidal Forms):**
> للدوال التي تأخذ الصورة:
> $$f(x) = A \sin(cx) \quad \text{or} \quad f(x) = A \cos(cx), \quad (A, c \ne 0)$$
> 1. **السعة (Amplitude):**
>    أقصى إزاحة رأسية للمنحنى عن خط الاتزان، وتُعطى بالقيمة المطلقة للمعامل الخارجي:
>    $$\text{Amplitude} = |A|$$
>    وبالتالي يتغير المدى ليصبح:
>    $$\text{Range} = [-|A|, |A|]$$
> 2. **الدورة الأساسية (Fundamental Period):**
>    المعامل $c$ المضروب في المتغير المستقل $x$ يُسبب ضغطاً أو تمدداً أفقياً، والدورة الجديدة تُحسب بالعلاقة:
>    $$\text{Period } (P) = \frac{2\pi}{|c|}$$
> 
> أما بالنسبة لدالة الظل $f(x) = A \tan(cx)$:
> - ليس لها سعة (لأن مداها غير محدود من $-\infty$ إلى $\infty$).
> - دورتها الأساسية تُحسب بالقسمة على دورة التان الأصلية ($\pi$):
>   $$\text{Period } (P) = \frac{\pi}{|c|}$$

> **Note (تنبيه المعيد في سكشن 05 حول رسم دورتين متتاليتين Two Successive Periods):**
> - لما السؤال يطلب: "Sketch in two complete successive periods"، لازم تحدد الدورة $P = \frac{2\pi}{|c|}$ أولاً، ثم تضربها في $2$ لتعرف طول المسافة الأفقية الإجمالية التي يجب رسمها على محور $x$.
> - مثلاً للدالة $f(x) = 2\cos x$: الدورة $2\pi$، إذن دورتان متتاليتان تشغلان مسافة طولها $4\pi$ (مثلاً من $x = 0$ إلى $x = 4\pi$ أو من $-2\pi$ إلى $2\pi$).
> - السعة $A = 2$ تعني أن قمة المنحنى تصل لـ $+2$ وقاعه يصل لـ $-2$.

---

### 5. Essential Trigonometric Identities (المتطابقات المثلثية الأساسية المقررة)

> **Theorem 5.3 (Core Trigonometric Identities):**
> 1. **المتطابقات الفيثاغورسية (Pythagorean Identities):**
>    $$\sin^2 x + \cos^2 x = 1$$
>    $$1 + \tan^2 x = \sec^2 x \quad (\text{بقسمة الطرفين على } \cos^2 x)$$
>    $$1 + \cot^2 x = \csc^2 x \quad (\text{بقسمة الطرفين على } \sin^2 x)$$
>
> 2. **متطابقات مجموع وفرق زاويتين (Sum and Difference Formulas):**
>    $$\sin(a \pm b) = \sin a \cos b \pm \cos a \sin b$$
>    $$\cos(a \pm b) = \cos a \cos b \mp \sin a \sin b$$
>    *(انتبه: في متطابقة الكوزين تنعكس إشارة الجمع والطرح في المنتصف).*
>
> 3. **متطابقات ضعف الزاوية (Double-Angle Formulas):**
>    $$\sin(2x) = 2\sin x \cos x$$
>    $$\cos(2x) = \cos^2 x - \sin^2 x = 2\cos^2 x - 1 = 1 - 2\sin^2 x$$

> **Theorem 5.4 (Signs of Trigonometric Functions by Quadrants - قاعدة إشارات الأرباع ASTC):**
> - **الربع الأول ($0 < \theta < \frac{\pi}{2}$):** جميع الدوال ومقلوباتها موجبة (**All** are positive).
> - **الربع الثاني ($\frac{\pi}{2} < \theta < \pi$):** فقط الساين ومقلوبها الكوسيك موجبان (**Sin** & $\csc > 0$).
> - **الربع الثالث ($\pi < \theta < \frac{3\pi}{2}$):** فقط التان ومقلوبها الكوتان موجبان (**Tan** & $\cot > 0$).
> - **الربع الرابع ($\frac{3\pi}{2} < \theta < 2\pi$):** فقط الكوزين ومقلوبها السيك موجبان (**Cos** & $\sec > 0$).

---

### 6. Solving Trigonometric Equations (حل المعادلات المثلثية)

> **Theorem 5.5 (General Solution for Elementary Trigonometric Equations):**
> 1. المعادلة $\sin x = k$ (حيث $-1 \le k \le 1$):
>    إذا كانت $\theta$ هي الحل الأساسي في الربع الأول أو الرابع، فإن الحل العام هو:
>    $$x = \theta + 2n\pi \quad \text{or} \quad x = (\pi - \theta) + 2n\pi, \quad n \in \mathbb{Z}$$
> 2. المعادلة $\cos x = k$ (حيث $-1 \le k \le 1$):
>    $$x = \theta + 2n\pi \quad \text{or} \quad x = -\theta + 2n\pi \iff x = \pm \theta + 2n\pi, \quad n \in \mathbb{Z}$$
> 3. المعادلة $\tan x = k$:
>    $$x = \theta + n\pi, \quad n \in \mathbb{Z}$$

> **Note (تنبيه امتحاني حاسم - الفرق بين الحل العام والحل في فترة محددة):**
> - إذا لم يُحدد السؤال فترة، يجب كتابة الحل العام وإضافة $+ 2n\pi$ أو $+ n\pi$ حيث $n \in \mathbb{Z}$.
> - أما إذا حدد السؤال فترة مثل $x \in [0, \pi]$ أو $x \in [0, 2\pi]$، فنختار فقط الزوايا الواقعة بدقة داخل حدود هذه الفترة ونرفض أي زاوية تخرج عنها، ولا نضيف $2n\pi$.

---

### 7. Inverse Trigonometric Functions (الدوال المثلثية العكسية)

بما أن جميع الدوال المثلثية الست دوال دورية، فإنها تفشل في اختبار الخط الأفقي (HLT) وليست أحادية (Not One-to-One) على مجالاتها الطبيعية. لذلك، لكي نُعرّف دوالاً عكسية لها، **يجب تقييد مجالاتها (Domain Restriction)** إلى فترات جزئية تكون فيها الدالة أحادية وتغطي كامل مداها.

> **Definition 5.5 (Inverse Sine Function - دالة الجيب العكسية $\sin^{-1} x$ أو $\arcsin x$):**
> بتقييد دالة الساين إلى الفترة $[-\frac{\pi}{2}, \frac{\pi}{2}]$:
> $$y = \sin^{-1} x \iff \sin y = x \quad \text{and} \quad -\frac{\pi}{2} \le y \le \frac{\pi}{2}$$
> - **Domain:** $[-1, 1]$
> - **Range:** $[-\frac{\pi}{2}, \frac{\pi}{2}]$
> - **Parity:** دالة فردية: $\sin^{-1}(-x) = -\sin^{-1}(x)$
> - **معادلات التركيب:**
>   $$\sin(\sin^{-1} x) = x, \quad \forall x \in [-1, 1]$$
>   $$\sin^{-1}(\sin x) = x, \quad \forall x \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$$

> **Definition 5.6 (Inverse Cosine Function - دالة جيب التمام العكسية $\cos^{-1} x$ أو $\arccos x$):**
> بتقييد دالة الكوزين إلى الفترة $[0, \pi]$:
> $$y = \cos^{-1} x \iff \cos y = x \quad \text{and} \quad 0 \le y \le \pi$$
> - **Domain:** $[-1, 1]$
> - **Range:** $[0, \pi]$
> - **خاصية المدخلات السالبة (Negative Arguments):**
>   $$\cos^{-1}(-x) = \pi - \cos^{-1}(x)$$
> - **معادلات التركيب:**
>   $$\cos(\cos^{-1} x) = x, \quad \forall x \in [-1, 1]$$
>   $$\cos^{-1}(\cos x) = x, \quad \forall x \in [0, \pi]$$

> **Definition 5.7 (Inverse Tangent Function - دالة الظل العكسية $\tan^{-1} x$ أو $\arctan x$):**
> بتقييد دالة التان إلى الفترة المفتوحة $(-\frac{\pi}{2}, \frac{\pi}{2})$:
> $$y = \tan^{-1} x \iff \tan y = x \quad \text{and} \quad -\frac{\pi}{2} < y < \frac{\pi}{2}$$
> - **Domain:** $\mathbb{R} = (-\infty, \infty)$
> - **Range:** $(-\frac{\pi}{2}, \frac{\pi}{2})$
> - **Horizontal Asymptotes (خطوط التقارب الأفقية):**
>   $$\lim_{x \to \infty} \tan^{-1}(x) = \frac{\pi}{2}$$
>   $$\lim_{x \to -\infty} \tan^{-1}(x) = -\frac{\pi}{2}$$
> - **Parity:** دالة فردية: $\tan^{-1}(-x) = -\tan^{-1}(x)$

> **Definition 5.8 (Other Inverse Trigonometric Functions):**
> 1. **$\sec^{-1} x$:** معرفة على $|x| \ge 1$، ومداها $[0, \frac{\pi}{2}) \cup (\frac{\pi}{2}, \pi]$.
> 2. **$\csc^{-1} x$:** معرفة على $|x| \ge 1$، ومداها $[-\frac{\pi}{2}, 0) \cup (0, \frac{\pi}{2}]$.
> 3. **$\cot^{-1} x$:** معرفة على $(-\infty, \infty)$، ومداها $(0, \pi)$.

---

### 8. Complete Worked Examples from Lecture 05 & Tutorial 05 (الأمثلة المحلولة خطوة بخطوة)

> **Example 5.1 (Lecture 05, Slide 8 - General Solution for Sine Equation):**
> حل المعادلة المثلثية الآتية وأوجد حلها العام:
> $$\sin(x) = \frac{1}{2}$$
>
> **خطوات الحل التفصيلية:**
> 1. نسأل أنفسنا: ما هي الزوايا التي جيبها يساوي $+\frac{1}{2}$؟
> 2. من دائرة الوحدة، الساين موجبة في الربعين الأول والثاني:
>    - زاوية الربع الأول: $x_1 = 30^\circ = \frac{\pi}{6}$
>    - زاوية الربع الثاني: $x_2 = 180^\circ - 30^\circ = 150^\circ = \frac{5\pi}{6}$
> 3. لإيجاد الحل العام (General Solution)، نضيف أطوال الدورات الكاملة $+ 2n\pi$ حيث $n \in \mathbb{Z}$:
>
> **General Solution:**
> $$x = \frac{\pi}{6} + 2n\pi \quad \text{and} \quad x = \frac{5\pi}{6} + 2n\pi, \quad (n \in \mathbb{Z})$$

> **Example 5.2 (Lecture 05, Slide 8 - Cosine Equation):**
> حل المعادلة:
> $$2\cos(x) + \sqrt{3} = 0$$
>
> **خطوات الحل التفصيلية:**
> 1. عزل $\cos x$:
>    $$2\cos x = -\sqrt{3} \implies \cos x = -\frac{\sqrt{3}}{2}$$
> 2. الكوزين سالبة في الربعين الثاني والثالث:
>    - زاوية الإسناد (Reference Angle) لـ $\frac{\sqrt{3}}{2}$ هي $30^\circ = \frac{\pi}{6}$.
>    - زاوية الربع الثاني: $x = \pi - \frac{\pi}{6} = \frac{5\pi}{6}$
>    - زاوية الربع الثالث: $x = \pi + \frac{\pi}{6} = \frac{7\pi}{6}$
> 3. الحل العام بإضافة مضاعفات الدورة:
>
> **General Solution:**
> $$x = \frac{5\pi}{6} + 2n\pi \quad \text{and} \quad x = \frac{7\pi}{6} + 2n\pi, \quad (n \in \mathbb{Z})$$

> **Example 5.3 (Lecture 05, Slide 8 - Tangent Equation):**
> حل المعادلة:
> $$\tan x = 1$$
>
> **خطوات الحل التفصيلية:**
> 1. التان موجبة في الربعين الأول والثالث:
>    - زاوية الربع الأول: $x = \frac{\pi}{4}$
>    - زاوية الربع الثالث: $x = \pi + \frac{\pi}{4} = \frac{5\pi}{4}$
> 2. بما أن دورة دالة الظل هي $\pi$ فقط، فإن إضافة $n\pi$ لزاوية الربع الأول تغطي حلول الربع الثالث تلقائياً:
>
> **General Solution:**
> $$x = \frac{\pi}{4} + n\pi, \quad (n \in \mathbb{Z})$$

> **Example 5.4 (Lecture 05, Slide 9 - Secant Equation):**
> حل المعادلة:
> $$\sqrt{3}\sec(x) - 2 = 0$$
>
> **خطوات الحل التفصيلية:**
> 1. عزل $\sec x$:
>    $$\sqrt{3}\sec x = 2 \implies \sec x = \frac{2}{\sqrt{3}}$$
> 2. التحويل إلى مقلوبها $\cos x$:
>    $$\cos x = \frac{1}{\sec x} = \frac{\sqrt{3}}{2}$$
> 3. الكوزين موجبة في الربعين الأول والرابع:
>    - في الربع الأول: $x = \frac{\pi}{6}$
>    - في الربع الرابع: $x = 2\pi - \frac{\pi}{6} = \frac{11\pi}{6}$ (أو $-\frac{\pi}{6}$)
>
> **General Solution:**
> $$x = \frac{\pi}{6} + 2n\pi \quad \text{and} \quad x = \frac{11\pi}{6} + 2n\pi, \quad (n \in \mathbb{Z})$$

> **Example 5.5 (Tutorial 05, Q2a - Specified Interval):**
> Find all solutions of $2\cos(x) - 1 = 0$ in the specified interval $x \in [0, \pi]$.
>
> **خطوات الحل التفصيلية:**
> 1. عزل الكوزين:
>    $$2\cos x = 1 \implies \cos x = \frac{1}{2}$$
> 2. الزوايا التي جيب تمامها $\frac{1}{2}$ عموماً هي $60^\circ = \frac{\pi}{3}$ و $300^\circ = \frac{5\pi}{3}$.
> 3. لكن الفترة المعطاة محددة بـ $[0, \pi]$ (الربعين الأول والثاني فقط):
>    - الزاوية $\frac{\pi}{3} \in [0, \pi]$ (مقبولة).
>    - الزاوية $\frac{5\pi}{3} \notin [0, \pi]$ (مرفوضة).
>
> **Final Answer:**
> $$x = \frac{\pi}{3}$$

> **Example 5.6 (Tutorial 05, Q2b - Specified Interval):**
> Find all solutions of $2\sin(x) - \sqrt{3} = 0$ in the interval $x \in [0, \pi/2]$.
>
> **خطوات الحل التفصيلية:**
> 1. $$2\sin x = \sqrt{3} \implies \sin x = \frac{\sqrt{3}}{2}$$
> 2. الزوايا في الدورة الأولى: $\frac{\pi}{3}$ و $\frac{2\pi}{3}$.
> 3. الفترة المحددة هي الربع الأول فقط $[0, \frac{\pi}{2}]$:
>    - الزاوية $\frac{\pi}{3} \in [0, \frac{\pi}{2}]$ (مقبولة).
>    - الزاوية $\frac{2\pi}{3} > \frac{\pi}{2}$ (مرفوضة).
>
> **Final Answer:**
> $$x = \frac{\pi}{3}$$

> **Example 5.7 (Tutorial 05, Q2c - Factoring Quadratic Trigonometric Equation):**
> Find all solutions of $\sin^2(x) + \sin(x) = 0$ in the interval $x \in [0, 3\pi/2]$.
>
> **خطوات الحل التفصيلية:**
> 1. نأخذ $\sin x$ عاملاً مشتركاً:
>    $$\sin(x) \big(\sin(x) + 1\big) = 0$$
> 2. إما $\sin x = 0$:
>    - في الفترة $[0, \frac{3\pi}{2}]$، الزوايا التي تجعل الساين صفراً هي:
>      $$x = 0, \quad x = \pi$$
> 3. أو $\sin x + 1 = 0 \implies \sin x = -1$:
>    - في الفترة $[0, \frac{3\pi}{2}]$، الساين تساوي $-1$ عند:
>      $$x = \frac{3\pi}{2}$$
> 4. تجميع كافة الحلول المقبولة:
>
> **Final Answer:**
> $$x \in \left\{0, \pi, \frac{3\pi}{2}\right\}$$

> **Example 5.8 (Tutorial 05, Q2d - No Solution Case):**
> Find all solutions of $3\sec(x) = 1$ in the interval $x \in [0, 2\pi]$.
>
> **خطوات الحل التفصيلية:**
> 1. عزل القاطع:
>    $$\sec x = \frac{1}{3}$$
> 2. التحويل إلى جيب التمام:
>    $$\cos x = \frac{1}{\sec x} = \frac{1}{\frac{1}{3}} = 3$$
> 3. نعلم يقيناً أن مدى دالة الكوزين محصور بين $-1$ و $+1$ (أي $-1 \le \cos x \le 1$ لكل قيم $x \in \mathbb{R}$).
> 4. يستحيل أن تكون $\cos x = 3$.
>
> **Final Answer:**
> $$\text{No solution } (\emptyset)$$

> **Example 5.9 (Tutorial 05, Q3 - Amplitude, Period & Asymptotes):**
> لكل من الدوال الآتية: أوجد الدورة، وحدد ما إذا كانت الدالة محدودة (Bounded) أم لا، وأوجد خطوط التقارب إن وُجدت:
> 
> 1. $f(x) = 2\cos x$:
>    - السعة: $|A| = 2$.
>    - الدورة الأساسية: $P = \frac{2\pi}{1} = 2\pi$.
>    - المدى: $[-2, 2]$، إذن الدالة **Bounded (محدودة)**.
>    - خطوط التقارب (Asymptotes): **لا توجد (None)**.
>
> 2. $f(x) = \cos(2x)$:
>    - السعة: $|A| = 1$.
>    - المعامل $c = 2 \implies P = \frac{2\pi}{2} = \pi$.
>    - المدى: $[-1, 1]$، إذن الدالة **Bounded (محدودة)**.
>    - خطوط التقارب: **لا توجد**.
>
> 3. $f(x) = \frac{1}{2}\sin\left(\frac{x}{4}\right)$:
>    - السعة: $|A| = \frac{1}{2}$.
>    - المعامل $c = \frac{1}{4} \implies P = \frac{2\pi}{\frac{1}{4}} = 8\pi$.
>    - المدى: $[-\frac{1}{2}, \frac{1}{2}]$، إذن الدالة **Bounded (محدودة)**.
>    - خطوط التقارب: **لا توجد**.
>
> 4. $f(x) = \tan\left(\frac{x}{2}\right)$:
>    - السعة: غير معرفة (المدى $(-\infty, \infty)$)، إذن الدالة **Not Bounded (غير محدودة)**.
>    - المعامل $c = \frac{1}{2} \implies P = \frac{\pi}{\frac{1}{2}} = 2\pi$.
>    - خطوط التقارب الرأسية (Vertical Asymptotes): تحدث عندما تكون الزاوية $\frac{x}{2} = \pm \frac{\pi}{2}, \pm \frac{3\pi}{2}, \dots$:
>      $$\frac{x}{2} = (2n + 1)\frac{\pi}{2} \implies x = (2n + 1)\pi, \quad n \in \mathbb{Z}$$
>      أي عند $x = \pm \pi, \pm 3\pi, \pm 5\pi, \dots$

> **Example 5.10 (Tutorial 05, Q4 - Finding Remaining Trig Values):**
> أوجد قيمتي $\cos \theta$ و $\tan \theta$ في الحالات الآتية:
> 
> 1. $\sin \theta = \frac{1}{3}$ حيث $0 \le \theta \le \frac{\pi}{2}$ (الربع الأول):
>    - في الربع الأول، الكوزين والتان موجبتان.
>    - باستخدام المتطابقة $\cos^2 \theta = 1 - \sin^2 \theta$:
>      $$\cos^2 \theta = 1 - \left(\frac{1}{3}\right)^2 = 1 - \frac{1}{9} = \frac{8}{9}$$
>      $$\cos \theta = +\sqrt{\frac{8}{9}} = \frac{2\sqrt{2}}{3}$$
>    - إيجاد التان:
>      $$\tan \theta = \frac{\sin \theta}{\cos \theta} = \frac{\frac{1}{3}}{\frac{2\sqrt{2}}{3}} = \frac{1}{2\sqrt{2}} = \frac{\sqrt{2}}{4}$$
>
> 2. $\sin \theta = \frac{1}{2}$ حيث $\frac{\pi}{2} \le \theta \le \pi$ (الربع الثاني):
>    - في الربع الثاني، الكوزين سالبة والتان سالبة.
>    - $\cos^2 \theta = 1 - (\frac{1}{2})^2 = \frac{3}{4} \implies \cos \theta = -\frac{\sqrt{3}}{2}$.
>    - $\tan \theta = \frac{\frac{1}{2}}{-\frac{\sqrt{3}}{2}} = -\frac{1}{\sqrt{3}} = -\frac{\sqrt{3}}{3}$.
>
> 3. $\sin \theta = -\frac{1}{\sqrt{2}}$ حيث $\pi \le \theta \le 2\pi$ وعلماً بأن $\theta$ في الربع الثالث (أو الرابع):
>    - إذا كانت في الربع الثالث ($\pi \le \theta \le \frac{3\pi}{2}$): الكوزين سالبة والتان موجبة:
>      $$\cos \theta = -\sqrt{1 - \left(-\frac{1}{\sqrt{2}}\right)^2} = -\sqrt{1 - \frac{1}{2}} = -\frac{1}{\sqrt{2}}$$
>      $$\tan \theta = \frac{-\frac{1}{\sqrt{2}}}{-\frac{1}{\sqrt{2}}} = 1$$
>    - إذا كانت في الربع الرابع ($\frac{3\pi}{2} \le \theta \le 2\pi$): الكوزين موجبة والتان سالبة:
>      $$\cos \theta = +\frac{1}{\sqrt{2}}, \quad \tan \theta = -1$$

> **Example 5.11 (Lecture 05 Slide 40 & Tutorial 05 Q5 - Evaluating Inverse Trig Values):**
> احسب القيم الدقيقة للتعبيرات الآتية بدون آلة حاسبة:
>
> 1. $\cos^{-1}(0)$:
>    - نبحث عن الزاوية $\theta \in [0, \pi]$ التي جيب تمامها صفر: $\cos \theta = 0 \implies \theta = \frac{\pi}{2}$.
>    $$\cos^{-1}(0) = \frac{\pi}{2}$$
>
> 2. $\cos^{-1}\left(-\frac{\sqrt{2}}{2}\right)$:
>    - نطبق الخاصية $\cos^{-1}(-x) = \pi - \cos^{-1}(x)$:
>      $$\cos^{-1}\left(\frac{\sqrt{2}}{2}\right) = \frac{\pi}{4}$$
>      $$\cos^{-1}\left(-\frac{\sqrt{2}}{2}\right) = \pi - \frac{\pi}{4} = \frac{3\pi}{4} \quad (135^\circ)$$
>
> 3. $\tan^{-1}(x)$ عند القيم المحددة في جدول التوتوريال 5:
>    - $\tan^{-1}(0) = 0$
>    - $\tan^{-1}\left(\frac{1}{\sqrt{3}}\right) = \frac{\pi}{6}$
>    - $\tan^{-1}(1) = \frac{\pi}{4}$
>    - $\tan^{-1}(\sqrt{3}) = \frac{\pi}{3}$
>    - $\lim_{x \to \infty} \tan^{-1}(x) = \frac{\pi}{2}$
>    - وبالنسبة للقيم السالبة المقابلة (باستخدام الفردية $\tan^{-1}(-x) = -\tan^{-1} x$):
>      $$\tan^{-1}\left(-\frac{1}{\sqrt{3}}\right) = -\frac{\pi}{6}, \quad \tan^{-1}(-1) = -\frac{\pi}{4}, \quad \tan^{-1}(-\sqrt{3}) = -\frac{\pi}{3}, \quad \lim_{x \to -\infty} \tan^{-1}(x) = -\frac{\pi}{2}$$

---

### 9. TestBank Practice Questions for Module 5 (أسئلة بنك الاختبارات المعتمدة)

> **Example 5.12 (TestBank Q16 - Right Triangle & Interval):**
> Given $\sin x = \frac{3}{5}$ where $x \in [\frac{\pi}{2}, \pi]$. Find $\cos x$ and $\tan x$.
>
> **الحل:**
> 1. الفترة هي الربع الثاني، حيث $\cos x < 0$ و $\tan x < 0$.
> 2. $\cos x = -\sqrt{1 - (\frac{3}{5})^2} = -\sqrt{1 - \frac{9}{25}} = -\sqrt{\frac{16}{25}} = -\frac{4}{5}$.
> 3. $\tan x = \frac{\sin x}{\cos x} = \frac{3/5}{-4/5} = -\frac{3}{4}$.
> **الاختيار الصحيح في بنك الأسئلة:** `C`

> **Example 5.13 (TestBank Q19 - Period of $\cos(8x)$):**
> State the period of the function $f(x) = \cos(8x)$.
>
> **الحل:**
> $$P = \frac{2\pi}{|c|} = \frac{2\pi}{8} = \frac{\pi}{4}$$
> **الاختيار الصحيح:** `Period = \pi/4` (Graph A)

> **Example 5.14 (TestBank Q20 - Quadratic Equation $\sin^2 \theta = 1/4$):**
> Solve for $\theta$ where $0 \le \theta < 2\pi$:
> $$\sin^2 \theta = \frac{1}{4}$$
>
> **الحل:**
> بأخذ الجذر التربيعي للطرفين:
> $$\sin \theta = \pm \frac{1}{2}$$
> - حالة $\sin \theta = +\frac{1}{2}$ تعطي زاويتي الربع الأول والثاني: $\theta = \frac{\pi}{6}, \frac{5\pi}{6}$.
> - حالة $\sin \theta = -\frac{1}{2}$ تعطي زاويتي الربع الثالث والرابع: $\theta = \frac{7\pi}{6}, \frac{11\pi}{6}$.
> **مجموعة الحل:** $\theta \in \left\{\frac{\pi}{6}, \frac{5\pi}{6}, \frac{7\pi}{6}, \frac{11\pi}{6}\right\}$.
> **الاختيار الصحيح:** `D`

> **Example 5.15 (TestBank Q22 - Double Angle Factoring):**
> Solve for $\theta \in [0, 2\pi)$:
> $$\sin(2\theta) - \cos \theta = 0$$
>
> **الحل:**
> 1. فك $\sin(2\theta) = 2\sin \theta \cos \theta$:
>    $$2\sin \theta \cos \theta - \cos \theta = 0$$
> 2. أخذ $\cos \theta$ عاملاً مشتركاً:
>    $$\cos \theta (2\sin \theta - 1) = 0$$
> 3. إما $\cos \theta = 0 \implies \theta = \frac{\pi}{2}, \frac{3\pi}{2}$.
> 4. أو $2\sin \theta - 1 = 0 \implies \sin \theta = \frac{1}{2} \implies \theta = \frac{\pi}{6}, \frac{5\pi}{6}$.
> **مجموعة الحل:** $\theta \in \left\{\frac{\pi}{6}, \frac{\pi}{2}, \frac{5\pi}{6}, \frac{3\pi}{2}\right\}$.
> **الاختيار الصحيح:** `A`

> **Example 5.16 (TestBank Q23-Q27 - Rapid Inverse Evaluations):**
> - $\sin^{-1}(0) = 0$ (الاختيار A).
> - $\tan^{-1}(0) = 0$ (الاختيار D).
> - $\tan^{-1}(1) = \frac{\pi}{4}$ (الاختيار B).
> - $\sec^{-1}(\sqrt{2}) = \cos^{-1}(\frac{1}{\sqrt{2}}) = \frac{\pi}{4}$ (الاختيار D).
> - $\cot^{-1}(-1) = \frac{3\pi}{4}$ (الاختيار A).

---

### 10. Summary Formula Table for Module 5 (جدول القوانين الشامل لموديول 5)

| # | المفهوم الرياضي (Concept) | القانون / الصيغة الرياضية (Formula in LaTeX) | الشروط والملاحظات (Conditions & Notes) |
|---|---|---|---|
| 1 | الدالة الدورية | $f(x + T) = f(x)$ | $T > 0$، وأصغر قيمة هي الدورة الأساسية (Fundamental Period) |
| 2 | التحويل بين الدائري والستيني | $\theta_{\text{rad}} = \theta_{\text{deg}} \cdot \frac{\pi}{180^\circ}$ | $\theta_{\text{deg}} = \theta_{\text{rad}} \cdot \frac{180^\circ}{\pi}$ |
| 3 | دورة وسعة الساين والكوزين | $f(x) = A \sin(cx) \implies \text{Amp} = \|A\|, \; P = \frac{2\pi}{\|c\|}$ | المدى يكون $[-A, A]$ |
| 4 | دورة الظل | $f(x) = A \tan(cx) \implies P = \frac{\pi}{\|c\|}$ | ليس لها سعة؛ المدى $(-\infty, \infty)$ |
| 5 | المتطابقة الفيثاغورسية | $\sin^2 x + \cos^2 x = 1$ | مشتقة من معادلة دائرة الوحدة $x^2 + y^2 = 1$ |
| 6 | متطابقة ظل الزاوية | $1 + \tan^2 x = \sec^2 x$ | شرط $\cos x \ne 0$ |
| 7 | متطابقة ضعف زاوية الجيب | $\sin(2x) = 2\sin x \cos x$ | هامة جداً في حل المعادلات المثلثية بالتحليل |
| 8 | مجال ومدى $\sin^{-1} x$ | $\text{Dom} = [-1, 1], \quad \text{Ran} = [-\frac{\pi}{2}, \frac{\pi}{2}]$ | دالة فردية: $\sin^{-1}(-x) = -\sin^{-1}(x)$ |
| 9 | مجال ومدى $\cos^{-1} x$ | $\text{Dom} = [-1, 1], \quad \text{Ran} = [0, \pi]$ | $\cos^{-1}(-x) = \pi - \cos^{-1}(x)$ |
| 10 | خطوط تقارب $\tan^{-1} x$ | $\lim_{x \to \pm \infty} \tan^{-1}(x) = \pm \frac{\pi}{2}$ | المدى هو الفترة المفتوحة $(-\frac{\pi}{2}, \frac{\pi}{2})$ |

