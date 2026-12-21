import type { Locale, Page } from '../data/types';
import { absolute, absoluteAsset, asset, href } from './url';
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
    logo: {
      '@type': 'ImageObject',
      url: absoluteAsset('brand/ebi-mark-navy.svg'),
      width: 512,
      height: 512,
    },
    image: absoluteAsset('brand/icon-512.png'),
    foundingDate: String(site.foundedYear),
    description:
      locale === 'ar'
        ? 'مجموعة تنسّق الشحن والخدمات اللوجستية والطاقة والتقنية والاستثمار بمعيار واحد للتسليم.'
        : 'A group coordinating shipping, logistics, energy, technology and investment under one standard of delivery.',
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+971557243353',
        email: 'info@ebiunited.com',
        contactType: 'business enquiries',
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
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': absolute(page.slug, locale) + '#breadcrumb',
    itemListElement: items,
  };
}

export function alternates(page: Page) {
  return {
    en: absolute(page.slug, 'en'),
    ar: absolute(page.slug, 'ar'),
    xDefault: absolute(page.slug, 'en'),
  };
}

export { href };

/* ---------------------------------------------------------------- *
 * Site-level graph
 *
 * Every page carries the same three nodes — WebSite, Organization and
 * the page itself — linked by @id so a crawler reads one graph, not
 * three unrelated fragments. Origin comes from the build config only.
 * ---------------------------------------------------------------- */

const SITE_ID = (locale: Locale) => absolute('/', locale) + '#website';

export function websiteSchema(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': SITE_ID(locale),
    url: absolute('/', locale),
    name: site.groupName[locale],
    alternateName: site.groupNameLong[locale],
    inLanguage: locale,
    publisher: { '@id': ORG_ID(locale) },
  };
}

/** Schema.org page type, by where the page sits in the site. */
function pageType(slug: string): string {
  if (slug === 'contact') return 'ContactPage';
  if (slug === 'group') return 'AboutPage';
  if (slug === 'sectors' || slug.startsWith('sectors/')) return 'CollectionPage';
  if (slug.startsWith('legal/')) return 'WebPage';
  if (slug === 'transport-logistics' || slug === 'smart-investments') return 'AboutPage';
  return 'WebPage';
}

export function webPageSchema(page: Page, locale: Locale, image: string) {
  const url = absolute(page.slug, locale);
  return {
    '@context': 'https://schema.org',
    '@type': pageType(page.slug),
    '@id': url + '#webpage',
    url,
    name: page.title,
    headline: page.h1,
    description: page.description,
    inLanguage: locale,
    isPartOf: { '@id': SITE_ID(locale) },
    about: { '@id': ORG_ID(locale) },
    primaryImageOfPage: { '@type': 'ImageObject', url: image, width: 1200, height: 630 },
    ...(page.slug ? { breadcrumb: { '@id': url + '#breadcrumb' } } : {}),
    ...(page.noindex ? { isAccessibleForFree: true } : {}),
  };
}

/**
 * The company behind a company page, as a node of the graph. Facts come from
 * the page's own record and nothing is added here. The address and the country
 * are deliberately absent: the pages do not publish where the companies are.
 */
export function companySchema(
  page: Page,
  locale: Locale,
  facts: { legalName?: string; identifier?: string; city: string; countryCode: string },
) {
  const url = absolute(page.slug, locale);
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': url + '#organization',
    name: page.h1,
    ...(facts.legalName ? { legalName: facts.legalName } : {}),
    url,
    parentOrganization: { '@id': ORG_ID(locale) },
    ...(facts.identifier
      ? {
          identifier: {
            '@type': 'PropertyValue',
            name: locale === 'ar' ? 'رقم الرخصة' : 'Licence number',
            value: facts.identifier,
          },
        }
      : {}),
    // The registered address, as a legal identifier. Not a coverage claim: no
    // areaServed is published, because the services are offered anywhere.
    address: {
      '@type': 'PostalAddress',
      addressLocality: facts.city,
      addressCountry: facts.countryCode,
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'business enquiries',
        email: 'info@ebiunited.com',
        availableLanguage: ['en', 'ar'],
      },
    ],
  };
}
