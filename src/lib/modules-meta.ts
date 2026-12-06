export interface ModuleMeta {
  num: number;
  padded: string;
  slug: string;
  file: string;
  titleEn: string;
  titleAr: string;
  subtitleAr: string;
  group: 'midterm' | 'final';
  labId: string | null;
  labTitleAr: string | null;
  jsonModuleNames: string[];
}

export const MODULES: ModuleMeta[] = [
  {
    num: 1,
    padded: '01',
    slug: 'module-01',
    file: 'part-01.md',
    titleEn: 'The Real Number System, Inequalities & Absolute Value',
    titleAr: 'الأعداد الحقيقية، المتباينات والقيمة المطلقة',
    subtitleAr: 'المجموعات العددية، المتباينات، القيمة المطلقة، والمسافة الأقليدية',
    group: 'midterm',
    labId: 'number-line',
    labTitleAr: 'مختبر خط الأعداد وتحليل الإشارات',
    jsonModuleNames: ['Module 1: Real Numbers & Inequalities'],
  },
  {
    num: 2,
    padded: '02',
    slug: 'module-02',
    file: 'part-02.md',
    titleEn: 'Analytic Geometry of Straight Lines',
    titleAr: 'الهندسة التحليلية للخط المستقيم',
    subtitleAr: 'الميل، الصور المختلفة للمعادلة، والتوازي والتعامد',
    group: 'midterm',
    labId: 'slope-lab',
    labTitleAr: 'مختبر الميل والتوازي والتعامد',
    jsonModuleNames: ['Module 2: Straight Lines'],
  },
  {
    num: 3,
    padded: '03',
    slug: 'module-03',
    file: 'part-03.md',
    titleEn: 'Functions, Domains, Ranges & Parity Symmetries',
    titleAr: 'الدوال، المجال والمدى والتماثل',
    subtitleAr: 'مفهوم الدوال، تحديد المجال والمدى، اختبار الخط الرأسي، والزوجية والفردية',
    group: 'midterm',
    labId: 'vlt-parity',
    labTitleAr: 'مختبر اختبار الخط الرأسي والتماثل',
    jsonModuleNames: ['Module 3: Functions & Polynomials'],
  },
  {
    num: 4,
    padded: '04',
    slug: 'module-04',
    file: 'part-04.md',
    titleEn: 'One-to-One Functions & Inverse Functions',
    titleAr: 'الدوال الأحادية والدوال العكسية',
    subtitleAr: 'الدوال أحادية التناظر، اختبار الخط الأفقي، والانعكاس حول y = x',
    group: 'midterm',
    labId: 'inverse-lab',
    labTitleAr: 'مختبر اختبار الخط الأفقي والدالة العكسية',
    jsonModuleNames: ['Module 4: Inverse Functions'],
  },
  {
    num: 5,
    padded: '05',
    slug: 'module-05',
    file: 'part-05.md',
    titleEn: 'Trigonometric & Inverse Trigonometric Functions',
    titleAr: 'الدوال المثلثية والمثلثية العكسية',
    subtitleAr: 'دائرة الوحدة، الدوال الدورية، المتطابقات، والفروع الأساسية للدوال العكسية',
    group: 'midterm',
    labId: 'unit-circle',
    labTitleAr: 'مختبر دائرة الوحدة والموجات المثلثية',
    jsonModuleNames: ['Module 5: Periodic Functions & Trigonometry'],
  },
  {
    num: 6,
    padded: '06',
    slug: 'module-06',
    file: 'part-06.md',
    titleEn: 'Exponential, Logarithmic Functions & Transformations',
    titleAr: 'الدوال الأسية واللوغاريتمية والتحويلات الهندسية',
    subtitleAr: 'الأسس واللوغاريتمات، المعادلات، والإزاحة والتمدد والانعكاس',
    group: 'midterm',
    labId: 'exp-log-transform',
    labTitleAr: 'مختبر التحويلات الهندسية والدالة الأسية واللوغاريتمية',
    jsonModuleNames: ['Module 6: Exponents, Logarithms & Transformations'],
  },
  {
    num: 7,
    padded: '07',
    slug: 'module-07',
    file: 'part-07.md',
    titleEn: 'Midterm Comprehensive Review & Masterclass',
    titleAr: 'المراجعة الشاملة لاختبار منتصف الفصل (Midterm)',
    subtitleAr: 'ملخص تجميعي، مصفوفات المقارنة، وأفخاخ امتحانات الميدتيرم',
    group: 'midterm',
    labId: null,
    labTitleAr: null,
    jsonModuleNames: ['Module 7: Midterm Synthesis & Review'],
  },
  {
    num: 8,
    padded: '08',
    slug: 'module-08',
    file: 'part-08.md',
    titleEn: 'Limits & Indeterminate Forms',
    titleAr: 'النهايات والصيغ غير المعينة',
    subtitleAr: 'النهاية اليمنى واليسرى، قوانين النهايات، التحليل والمرافق، ونهايات الدوال المثلثية',
    group: 'final',
    labId: 'limit-explorer',
    labTitleAr: 'مختبر استكشاف النهايات اليمنى واليسرى',
    jsonModuleNames: ['Module 8: Limits & Indeterminate Forms'],
  },
  {
    num: 9,
    padded: '09',
    slug: 'module-09',
    file: 'part-09.md',
    titleEn: 'Continuity, Infinite Limits & Asymptotes',
    titleAr: 'الاتصال، النهايات اللانهائية وخطوط التقارب',
    subtitleAr: 'شروط الاتصال، تصنيف نقاط الانفصال، وخطوط التقارب الرأسية والأفقية',
    group: 'final',
    labId: 'continuity-asymptotes',
    labTitleAr: 'مختبر نقاط الانفصال وخطوط التقارب',
    jsonModuleNames: ['Module 9: Continuity, Infinite Limits & Asymptotes'],
  },
  {
    num: 10,
    padded: '10',
    slug: 'module-10',
    file: 'part-10.md',
    titleEn: 'The Derivative, Differentiation Rules & Tangent/Normal Lines',
    titleAr: 'المشتقة، قواعد التفاضل، والمماس والعمودي',
    subtitleAr: 'تعريف المشتقة، قواعد الاشتقاق، قاعدة السلسلة، ومعادلتا المماس والعمودي',
    group: 'final',
    labId: 'derivative-tangent',
    labTitleAr: 'مختبر القاطع والمماس والمشتقة',
    jsonModuleNames: ['Module 10: The Derivative & Tangent Lines'],
  },
];

export function getModuleByNum(num: number): ModuleMeta | undefined {
  return MODULES.find((m) => m.num === num);
}

export function getModuleBySlug(slug: string): ModuleMeta | undefined {
  return MODULES.find((m) => m.slug === slug);
}

export function parseModuleNumber(moduleStr: string): number {
  const m = moduleStr.match(/Module\s+(\d+)/i);
  return m ? parseInt(m[1], 10) : 1;
}
