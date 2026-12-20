/**
 * Site-wide configuration: brand, contact details, navigation.
 *
 * The company name is deliberately a single switch. The official profile uses
 * the plural "Easy Business Interactions"; an earlier print package used the
 * singular. Flip NAME_FORM and every occurrence follows — see README for the
 * list of places it renders.
 */
import type { Link, Locale, Nav } from './types';
import { href } from '../lib/url';

export const NAME_FORM: 'plural' | 'singular' = 'plural';

const LEGAL_NAME: Record<Locale, Record<'plural' | 'singular', string>> = {
  en: {
    plural: 'Easy Business Interactions',
    singular: 'Easy Business Interaction',
  },
  ar: {
    plural: 'إيزي بزنس إنتراكشنز',
    singular: 'إيزي بزنس إنتراكشن',
  },
};

export const legalName = (locale: Locale) => LEGAL_NAME[locale][NAME_FORM];

export const site = {
  groupName: { en: 'EBI UNITED', ar: 'إي بي آي يونايتد' },
  groupNameLong: {
    en: 'EBI UNITED Group',
    ar: 'مجموعة إي بي آي يونايتد',
  },
  tagline: {
    en: 'United for Growth',
    ar: 'متحدون من أجل النمو',
  },
  foundedYear: 2020,
  locales: ['en', 'ar'] as Locale[],
  defaultLocale: 'en' as Locale,
};

/** Single editable contact block. Change it here, nowhere else. */
export const contact = {
  dubai: {
    label: { en: 'Dubai office', ar: 'مكتب دبي' },
    lines: { en: ['Dubai, United Arab Emirates'], ar: ['دبي، الإمارات العربية المتحدة'] },
    phone: '+971 55 724 3353',
    email: 'info@ebicompany.com',
    website: 'ebiunited.com',
    websiteUrl: 'https://ebiunited.com',
  },
  egypt: {
    label: { en: 'Cairo office', ar: 'مكتب القاهرة' },
    lines: {
      en: ['49 Abbas El Akkad Street', 'Nasr City, Cairo, Egypt'],
      ar: ['٤٩ شارع عباس العقاد', 'مدينة نصر، القاهرة، مصر'],
    },
    phone: '+20 115 085 9031',
    email: 'info@ebicompany.com',
    /** Recorded in the public register cited in the December 2026 review. */
    source: 'public-record',
  },
};

/** Registry facts used on the entity pages. */
export const registries = {
  egyptEntity: { en: 'E B I for Transportation and Logistics Services', ar: 'إي بي آي للنقل والخدمات اللوجستية' },
  uaeEntity: { en: 'E B I Smart Investment L.L.C', ar: 'إي بي آي سمارت للاستثمار ش.ذ.م.م' },
  uaeLicence: '944507',
};

export const nav = (locale: Locale): Nav => {
  // Every internal link goes through the base-aware helper so the site works
  // under /ebi-united/ today and at the root on the day the domain lands.
  const p = (path: string) => href(path, locale);
  const t = locale === 'ar';
  return {
    group: [
      { label: t ? 'المجموعة' : 'The group', href: p('/group') },
      { label: t ? 'القطاعات' : 'Sectors', href: p('/sectors') },
      { label: t ? 'التقنية' : 'Technology', href: p('/technology') },
      { label: t ? 'رحلادون' : 'Rehladone', href: p('/rehladone') },
    ],
    companies: [
      { label: t ? 'النقل والخدمات اللوجستية' : 'Transport & Logistics', href: p('/transport-logistics') },
      { label: t ? 'سمارت للاستثمار' : 'Smart Investments', href: p('/smart-investments') },
    ],
    company: [
      { label: t ? 'الأدلة' : 'Evidence', href: p('/evidence') },
      { label: t ? 'علاقات المستثمرين' : 'Investors', href: p('/investors') },
      { label: t ? 'العملاء' : 'Clients', href: p('/clients') },
      { label: t ? 'مقالات' : 'Insights', href: p('/insights') },
      { label: t ? 'الوظائف' : 'Careers', href: p('/careers') },
      { label: t ? 'تواصل معنا' : 'Contact', href: p('/contact') },
    ],
    legal: [
      { label: t ? 'الخصوصية' : 'Privacy', href: p('/legal/privacy') },
      { label: t ? 'الشروط' : 'Terms', href: p('/legal/terms') },
      { label: t ? 'ملفات تعريف الارتباط' : 'Cookies', href: p('/legal/cookies') },
    ],
  };
};

export const primaryNav = (locale: Locale): Link[] => {
  const t = locale === 'ar';
  const p = (path: string) => href(path, locale);
  return [
    { label: t ? 'المجموعة' : 'Group', href: p('/group') },
    { label: t ? 'القطاعات' : 'Sectors', href: p('/sectors') },
    { label: t ? 'التقنية' : 'Technology', href: p('/technology') },
    { label: t ? 'الأدلة' : 'Evidence', href: p('/evidence') },
    { label: t ? 'المستثمرون' : 'Investors', href: p('/investors') },
    { label: t ? 'تواصل' : 'Contact', href: p('/contact') },
  ];
};

export const ui = {
  en: {
    langName: 'English',
    otherLangName: 'العربية',
    otherLangPath: 'ar',
    menu: 'Menu',
    close: 'Close',
    skip: 'Skip to content',
    home: 'Home',
    readMore: 'Read more',
    explore: 'Explore',
    contactCta: 'Start a conversation',
    placeholder: 'Placeholder',
    pending: 'To be confirmed',
    updated: 'Last updated',
    breadcrumb: 'Breadcrumb',
    onThisPage: 'On this page',
    switchTo: 'Switch language',
  },
  ar: {
    langName: 'العربية',
    otherLangName: 'English',
    otherLangPath: 'en',
    menu: 'القائمة',
    close: 'إغلاق',
    skip: 'تخطَّ إلى المحتوى',
    home: 'الرئيسية',
    readMore: 'اقرأ المزيد',
    explore: 'استكشف',
    contactCta: 'ابدأ محادثة',
    placeholder: 'موضع محجوز للصورة',
    pending: 'بانتظار التأكيد',
    updated: 'آخر تحديث',
    breadcrumb: 'مسار التنقّل',
    onThisPage: 'في هذه الصفحة',
    switchTo: 'تغيير اللغة',
  },
} as const;
