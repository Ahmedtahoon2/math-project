import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, 'public/data/glossary.json');

// Authoritative bilingual MAT114 dictionary entries
const CURATED_TERMS = [
  { term: 'Real Numbers', arTitle: 'الأعداد الحقيقية', explanation: 'مجموعة كل الأعداد النسبية وغير النسبية التي تُمثَّل بنقاط خط الأعداد الحقيقي.', moduleNum: 1 },
  { term: 'Rational Numbers', arTitle: 'الأعداد النسبية', explanation: 'الأعداد التي يمكن كتابتها على صورة كسر p/q حيث p و q أعداد صحيحة و q ≠ 0، وتمثيلها العشري منتهٍ أو دوري.', moduleNum: 1 },
  { term: 'Irrational Numbers', arTitle: 'الأعداد غير النسبية', explanation: 'الأعداد الحقيقية التي لا يمكن كتابتها ككسر بسيط بين عددين صحيحين، مثل π و √2 و e.', moduleNum: 1 },
  { term: 'Inequality', arTitle: 'المتباينة', explanation: 'علاقة مقارنة جبرية بين مقدارين باستخدام الرموز < أو > أو ≤ أو ≥.', moduleNum: 1 },
  { term: 'Absolute Value', arTitle: 'القيمة المطلقة', explanation: 'المسافة غير السالبة بين العدد x والصفر على خط الأعداد الحقيقي، وتُعرف كدالة متفرعة.', moduleNum: 1 },
  { term: 'Euclidean Distance', arTitle: 'المسافة الإقليدية', explanation: 'الطول الأقصر للقطعة المستقيمة الواصلة بين نقطتين في المستوى الديكارتي.', moduleNum: 1 },
  { term: 'Critical Points', arTitle: 'النقاط الحرجة', explanation: 'قيم x التي تجعل البسط صفراً أو المقام صفراً عند تحليل إشارة المتباينات الكسرية والتربيعية.', moduleNum: 1 },
  { term: 'Slope', arTitle: 'الميل', explanation: 'معدل تغيّر الإحداثي الصادي بالنسبة لتغيّر الإحداثي السيني (Δy/Δx)، ويساوي ظل زاوية الميل tan θ.', moduleNum: 2 },
  { term: 'Parallel', arTitle: 'متوازيان', explanation: 'مستقيمان غير رأسيين لهما نفس الميل تماماً (m₁ = m₂) ولا يتقاطعان.', moduleNum: 2 },
  { term: 'Perpendicular', arTitle: 'متعامدان', explanation: 'مستقيمان يتقاطعان بزاوية 90° وحاصل ضرب ميليهما يساوي -1 (m₁ · m₂ = -1).', moduleNum: 2 },
  { term: 'Collinear', arTitle: 'على استقامة واحدة', explanation: 'ثلاث نقاط أو أكثر تقع جميعها على نفس الخط المستقيم، أي يتساوى الميل بين كل زوج منها.', moduleNum: 2 },
  { term: 'Slope-Intercept Form', arTitle: 'صيغة الميل والمقطع', explanation: 'معادلة الخط المستقيم بالصورة y = mx + b حيث m الميل و b المقطع الصادي.', moduleNum: 2 },
  { term: 'Point-Slope Form', arTitle: 'صيغة النقطة والميل', explanation: 'معادلة المستقيم المار بالنقطة (x₁, y₁) وبميل m: y - y₁ = m(x - x₁).', moduleNum: 2 },
  { term: 'Function', arTitle: 'الدالة', explanation: 'علاقة رياضية تربط كل عنصر في المجال (Domain) بمخرج واحد فقط في المجال المقابل.', moduleNum: 3 },
  { term: 'Domain', arTitle: 'المجال', explanation: 'مجموعة كل المدخلات الحقيقية المسموح بتعويضها في الدالة دون قسمة على صفر أو جذر زوجي سالب.', moduleNum: 3 },
  { term: 'Range', arTitle: 'المدى', explanation: 'مجموعة كل القيم الفعلية للمخرجات f(x) الناتجة عن تطبيق الدالة على مجالها.', moduleNum: 3 },
  { term: 'Vertical Line Test', arTitle: 'اختبار الخط الرأسي (VLT)', explanation: 'اختبار هندسي يحدد إن كان المنحنى دالة: إذا قطعه أي خط رأسي في أكثر من نقطة فليس دالة.', moduleNum: 3 },
  { term: 'Even Function', arTitle: 'الدالة الزوجية', explanation: 'دالة متماثلة حول محور الصادات y وتحقق f(-x) = f(x) لكل x في مجال متماثل.', moduleNum: 3 },
  { term: 'Odd Function', arTitle: 'الدالة الفردية', explanation: 'دالة متماثلة حول نقطة الأصل (0,0) وتحقق f(-x) = -f(x) لكل x في مجال متماثل.', moduleNum: 3 },
  { term: 'Factor Theorem', arTitle: 'نظرية العامل', explanation: 'يكون (x - c) عاملاً لكثيرة الحدود P(x) إذا وفقط إذا كان P(c) = 0.', moduleNum: 3 },
  { term: 'One-to-One Function', arTitle: 'الدالة الأحادية', explanation: 'دالة لا يتكرر فيها نفس المخرج لمدخلين مختلفين: f(x₁) = f(x₂) ⇒ x₁ = x₂.', moduleNum: 4 },
  { term: 'Horizontal Line Test', arTitle: 'اختبار الخط الأفقي (HLT)', explanation: 'اختبار هندسي يحدد إن كانت الدالة أحادية: كل خط أفقي يقطع المنحنى في نقطة واحدة على الأكثر.', moduleNum: 4 },
  { term: 'Inverse Function', arTitle: 'الدالة العكسية', explanation: 'دالة تعكس تأثير f بحيث f⁻¹(f(x)) = x، ويكون رسمها البياني انعكاساً حول المستقيم y = x.', moduleNum: 4 },
  { term: 'Composite Function', arTitle: 'الدالة المركبة', explanation: 'تركيب دالتين (f ∘ g)(x) = f(g(x)) بتمرير مخرجات g كمدخلات للدالة f.', moduleNum: 4 },
  { term: 'Periodic Function', arTitle: 'الدالة الدورية', explanation: 'دالة تكرر قيمها بانتظام كل مسافة T موجبة: f(x + T) = f(x).', moduleNum: 5 },
  { term: 'Unit Circle', arTitle: 'دائرة الوحدة', explanation: 'دائرة مركزها نقطة الأصل ونصف قطرها 1 (x² + y² = 1) وتُعرّف عليها cos θ و sin θ.', moduleNum: 5 },
  { term: 'Amplitude', arTitle: 'السعة', explanation: 'نصف المسافة الرأسية بين القمة والقاع في الموجة الجيبية، وتساوي |A|.', moduleNum: 5 },
  { term: 'Principal Branch', arTitle: 'الفرع الأساسي', explanation: 'تقييد مجال الدالة المثلثية لتصبح أحادية وقابلة للعكس مثل [-π/2, π/2] لدالة sin⁻¹.', moduleNum: 5 },
  { term: 'Exponential Function', arTitle: 'الدالة الأسية', explanation: 'دالة على الصورة f(x) = bˣ حيث الأساس b > 0 و b ≠ 1، ومجالها ℝ ومداها (0, ∞).', moduleNum: 6 },
  { term: 'Logarithm', arTitle: 'اللوغاريتم', explanation: 'الدالة العكسية للدالة الأسية: y = log_b(x) تكافئ x = bʸ بشرط x > 0.', moduleNum: 6 },
  { term: 'Natural Logarithm', arTitle: 'اللوغاريتم الطبيعي', explanation: 'اللوغاريتم ذو الأساس الطبيعي e ويُرمز له ln(x) = log_e(x).', moduleNum: 6 },
  { term: 'Transformation', arTitle: 'التحويل الهندسي', explanation: 'إزاحة أو انعكاس أو تمدد/انكماش يُجرى على منحنى الدالة الأم عبر تعديل المدخلات أو المخرجات.', moduleNum: 6 },
  { term: 'Extraneous Solution', arTitle: 'الحل الدخيل', explanation: 'قيمة ناتجة جبرياً عند حل المعادلات اللوغاريتمية أو الجذرية لكنها لا تحقق مجال المعادلة الأصلية.', moduleNum: 7 },
  { term: 'Limit', arTitle: 'النهاية', explanation: 'القيمة التي يقترب منها f(x) كلما اقتربت x من a من الجهتين دون اشتراط تعريف الدالة عند a.', moduleNum: 8 },
  { term: 'Indeterminate Form', arTitle: 'الصيغة غير المعينة', explanation: 'صيغة مثل 0/0 أو ∞/∞ لا تكفي وحدها لتحديد قيمة النهاية وتتطلب تحليلاً جبرياً أو مرافقاً.', moduleNum: 8 },
  { term: 'Conjugate', arTitle: 'المرافق الجبري', explanation: 'تغيير الإشارة الوسطى في مقدار جذري مثل (√A - B) إلى (√A + B) للتخلص من الجذر.', moduleNum: 8 },
  { term: 'Continuity', arTitle: 'الاتصال', explanation: 'تحقق شروط الاتصال الثلاثة عند a: تعريف f(a)، وجود النهاية، وتساوي النهاية مع f(a).', moduleNum: 9 },
  { term: 'Removable Discontinuity', arTitle: 'انفصال قابل للإزالة', explanation: 'ثقب (Hole) في المنحنى حيث النهاية موجودة لكنها لا تساوي f(a) أو تكون f(a) غير معرفة.', moduleNum: 9 },
  { term: 'Jump Discontinuity', arTitle: 'انفصال قفزي', explanation: 'اختلاف النهاية اليمنى عن النهاية اليسرى عند نقطة مع كونهما قيمتين منتهيتين.', moduleNum: 9 },
  { term: 'Vertical Asymptote', arTitle: 'خط التقارب الرأسي (V.A.)', explanation: 'مستقيم رأسي x = a تؤول عنده الدالة إلى +∞ أو -∞ من أحد الجانبين أو كليهما.', moduleNum: 9 },
  { term: 'Horizontal Asymptote', arTitle: 'خط التقارب الأفقي (H.A.)', explanation: 'مستقيم أفقي y = L تقترب منه قيم الدالة عندما تؤول x إلى +∞ أو -∞.', moduleNum: 9 },
  { term: 'Derivative', arTitle: 'المشتقة', explanation: 'معدل التغير اللحظي وميل المماس للمنحنى، ويُعرّف كنهاية نسبة التغير عند h → 0.', moduleNum: 10 },
  { term: 'Secant Line', arTitle: 'الخط القاطع', explanation: 'مستقيم يمر بنقطتين على منحنى الدالة ويقيس متوسط معدل التغير بينهما.', moduleNum: 10 },
  { term: 'Tangent Line', arTitle: 'خط المماس', explanation: 'مستقيم يمس المنحنى عند نقطة واحدة وميله يساوي قيمة المشتقة f\'(x₀).', moduleNum: 10 },
  { term: 'Normal Line', arTitle: 'الخط العمودي', explanation: 'المستقيم العمودي على المماس عند نقطة التماس، وميله يساوي -1 / f\'(x₀).', moduleNum: 10 },
  { term: 'Chain Rule', arTitle: 'قاعدة السلسلة', explanation: 'قاعدة اشتقاق الدوال المركبة: مشتقة الدالة الخارجية مضروبة في مشتقة الدالة الداخلية.', moduleNum: 10 },
  { term: 'Differentiability', arTitle: 'قابلية الاشتقاق', explanation: 'وجود المشتقة عند نقطة؛ وتقتضي الاتصال دائماً لكنها تفشل عند الأركان الحادة والمماسات الرأسية.', moduleNum: 10 },
];

// Also mine parenthetical Arabic-English pairs automatically from all 10 markdown files
const map = new Map();
for (const entry of CURATED_TERMS) {
  map.set(entry.term.toLowerCase(), {
    ...entry,
    moduleSlug: `module-${String(entry.moduleNum).padStart(2, '0')}`,
  });
}

for (let i = 1; i <= 10; i++) {
  const padded = String(i).padStart(2, '0');
  const txt = fs.readFileSync(path.join(ROOT, `src/content/modules/part-${padded}.md`), 'utf8');
  // Match pattern: Arabic phrase (English Term)
  const re = /([\u0600-\u06FF\s]{3,40})\s*\(([A-Z][A-Za-z0-9\s\-&']{2,38})\)/g;
  let m;
  while ((m = re.exec(txt)) !== null) {
    const ar = m[1].trim();
    const en = m[2].trim();
    const key = en.toLowerCase();
    if (!map.has(key) && !/^(testbank|tutorial|problem|example|part|module)/i.test(en)) {
      map.set(key, {
        term: en,
        arTitle: ar,
        explanation: `مصطلح وارد في الوحدة ${padded}: ${ar}.`,
        moduleNum: i,
        moduleSlug: `module-${padded}`,
      });
    }
  }
}

const terms = [...map.values()].sort((a, b) => a.term.localeCompare(b.term, 'en'));

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
fs.writeFileSync(
  OUT_PATH,
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      total: terms.length,
      terms,
    },
    null,
    2
  ),
  'utf8'
);

console.log(`[extract-glossary] Generated ${terms.length} bilingual glossary entries.`);
