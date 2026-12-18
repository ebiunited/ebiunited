import type { Locale, Page } from '../data/types';
import { absolute, asset, href } from './url';
import { legalName, site } from '../data/site';

const ORG_ID = (locale: Locale) => absolute('/', locale) + '#organization';

export function organizationSchema(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID(locale),
    name: site.groupName[locale],
    legalName: legalName(locale),
    url: absolute('/', locale),
    logo: asset('brand/ebi-mark-navy.svg'),
    foundingDate: String(site.foundedYear),
    description:
      locale === 'ar'
        ? 'مجموعة نقل وطاقة واستثمار تعمل من مصر والإمارات.'
        : 'A transport, energy and investment group operating from Egypt and the UAE.',
    subOrganization: [
      {
        '@type': 'Organization',
        name: locale === 'ar' ? 'إي بي آي للنقل والخدمات اللوجستية' : 'EBI Transport & Logistics',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Cairo',
          addressCountry: 'EG',
        },
      },
      {
        '@type': 'Organization',
        name: locale === 'ar' ? 'إي بي آي سمارت للاستثمار' : 'EBI Smart Investments',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Dubai',
          addressCountry: 'AE',
        },
      },
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+971557243353',
        email: 'info@ebicompany.com',
        contactType: 'business enquiries',
        areaServed: ['EG', 'AE'],
        availableLanguage: ['en', 'ar'],
      },
    ],
  };
}

export function breadcrumbSchema(page: Page, locale: Locale) {
  const items = [
    {
      '@type': 'ListItem',
      position: 1,
      name: locale === 'ar' ? 'الرئيسية' : 'Home',
      item: absolute('/', locale),
    },
  ];
  if (page.slug) {
    items.push({ '@type': 'ListItem', position: 2, name: page.h1, item: absolute(page.slug, locale) });
  }
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items };
}

export function alternates(page: Page) {
  return {
    en: absolute(page.slug, 'en'),
    ar: absolute(page.slug, 'ar'),
    xDefault: absolute(page.slug, 'en'),
  };
}

export { href };
