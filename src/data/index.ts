import type { Locale, Page } from './types';
import { core as enCore } from './en/core';
import { sectors as enSectors } from './en/sectors';
import { more as enMore } from './en/more';
import { core as arCore } from './ar/core';
import { sectors as arSectors } from './ar/sectors';
import { more as arMore } from './ar/more';

const build = (pages: Page[]) => new Map(pages.map((p) => [p.slug, p]));

export const pages: Record<Locale, Map<string, Page>> = {
  en: build([...enCore, ...enSectors, ...enMore]),
  ar: build([...arCore, ...arSectors, ...arMore]),
};

export const slugs = [...pages.en.keys()];

export function getPage(locale: Locale, slug: string): Page | undefined {
  return pages[locale].get(slug);
}

/** Fails the build when the two languages drift apart. */
export function assertParity(): void {
  const en = [...pages.en.keys()].sort();
  const ar = [...pages.ar.keys()].sort();
  const missingInAr = en.filter((s) => !pages.ar.has(s));
  const missingInEn = ar.filter((s) => !pages.en.has(s));
  if (missingInAr.length || missingInEn.length) {
    throw new Error(
      `Content parity error — missing in ar: [${missingInAr.join(', ')}], missing in en: [${missingInEn.join(', ')}]`,
    );
  }
}
