import type { Locale } from './types';

/** Copy for the two home-page directions. Same facts as the site, tighter. */
export const directionCopy = {
  en: {
    nav: 'Direction A',
    eyebrow: 'Egypt · United Arab Emirates',
    heroLines: ['One group.', 'Six sectors.', 'One standard.'],
    heroNote: 'Scroll — the page is cut, not stacked.',
    heroNoteB: 'Scroll — the drawing completes as you go.',
    sectorsLabel: 'The sectors',
    sectors: [
      { n: '01', title: 'Shipping and chartering', line: 'A vessel chosen for the cargo, not the other way round.' },
      { n: '02', title: 'Transport and logistics', line: 'The distance between the port and the site is where schedules are lost.' },
      { n: '03', title: 'Energy', line: 'From the study that decides where to drill to the plant that turns it into power.' },
      { n: '04', title: 'Technology and communications', line: 'Systems that have to survive a real operating day.' },
      { n: '05', title: 'Project investment', line: 'Capital, structure and the group’s own capability.' },
      { n: '06', title: 'Rehladone', line: 'Scheduled trips, shared seats, a price set before anyone gets in the car.' },
    ],
    companiesLabel: 'Two licensed companies',
    companies: [
      { name: 'EBI Transport & Logistics', place: 'Cairo, Egypt', line: 'Shipping, transport and logistics.', href: '/transport-logistics' },
      { name: 'EBI Smart Investments', place: 'Dubai, UAE · licence 944507', line: 'Holding and investment.', href: '/smart-investments' },
    ],
    closing: ['Start with the company', 'that fits the work.'],
    cta: 'Contact the group',
    markNote: 'The mark is the grid: 279 × 127, stroke 30, counters 18.5, chamfer 46.7°.',
  },
  ar: {
    nav: 'الاتجاه أ',
    eyebrow: 'مصر · الإمارات العربية المتحدة',
    heroLines: ['مجموعة واحدة.', 'ستة قطاعات.', 'معيار واحد.'],
    heroNote: 'انزل — الصفحة مقطوعة، لا مكدّسة.',
    heroNoteB: 'انزل — يكتمل الرسم مع النزول.',
    sectorsLabel: 'القطاعات',
    sectors: [
      { n: '01', title: 'الشحن واستئجار السفن', line: 'سفينة تُختار للحمولة، لا العكس.' },
      { n: '02', title: 'النقل والخدمات اللوجستية', line: 'المسافة بين الميناء والموقع هي حيث تُفقد المواعيد.' },
      { n: '03', title: 'الطاقة', line: 'من الدراسة التي تحدد أين يُحفر، إلى المحطة التي تحوّله إلى كهرباء.' },
      { n: '04', title: 'التقنية والاتصالات', line: 'أنظمة عليها أن تصمد في يوم تشغيل حقيقي.' },
      { n: '05', title: 'استثمار المشروعات', line: 'رأس مال وهيكل وقدرة المجموعة نفسها.' },
      { n: '06', title: 'رحلادون', line: 'رحلات مجدولة، ومقاعد مشتركة، وسعر يُحدد قبل أن يستقل أحد السيارة.' },
    ],
    companiesLabel: 'شركتان مرخّصتان',
    companies: [
      { name: 'إي بي آي للنقل والخدمات اللوجستية', place: 'القاهرة، مصر', line: 'الشحن والنقل والخدمات اللوجستية.', href: '/transport-logistics' },
      { name: 'إي بي آي سمارت للاستثمار', place: 'دبي، الإمارات · رخصة 944507', line: 'أنشطة قابضة واستثمارية.', href: '/smart-investments' },
    ],
    closing: ['ابدأ من الشركة', 'التي تناسب العمل.'],
    cta: 'تواصل مع المجموعة',
    markNote: 'العلامة هي الشبكة: 279 × 127، سُمك 30، فراغات 18.5، قطع 46.7°.',
  },
} as const;

export type DirectionContent = (typeof directionCopy)[Locale];
