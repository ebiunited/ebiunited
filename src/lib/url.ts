import type { Locale } from '../data/types';

const base = import.meta.env.BASE_URL; // e.g. '/ebi-united/'

const clean = (p: string) => p.replace(/^\/+|\/+$/g, '');

/** Absolute path on this deployment for a page, in a given language. */
export function href(path: string, locale: Locale = 'en'): string {
  const parts = [clean(base), locale === 'ar' ? 'ar' : '', clean(path)].filter(Boolean);
  return `/${parts.join('/')}${parts.length ? '/' : ''}`.replace(/\/+/g, '/');
}

/** Absolute path for a static asset in /public. */
export function asset(path: string): string {
  return `/${[clean(base), clean(path)].filter(Boolean).join('/')}`;
}

/** Full URL, for canonical and social metadata. */
export function absolute(path: string, locale: Locale = 'en'): string {
  const site = import.meta.env.SITE.replace(/\/$/, '');
  return site + href(path, locale);
}

/** Full URL for a file (sitemap, feed, image): no trailing slash. */
export function absoluteFile(path: string): string {
  const site = import.meta.env.SITE.replace(/\/$/, '');
  return site + asset(path);
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'ar' ? 'en' : 'ar';
}

/** Full URL for a static asset, for metadata that must be absolute. */
export function absoluteAsset(path: string): string {
  const site = import.meta.env.SITE.replace(/\/$/, '');
  return site + asset(path);
}
