import type { APIRoute } from 'astro';
import { slugs } from '../data/index';
import { absolute } from '../lib/url';

export const GET: APIRoute = () => {
  // Build date: every page is regenerated together, so this is honest.
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = slugs
    .map((slug) => {
      const en = absolute(slug, 'en');
      const ar = absolute(slug, 'ar');
      const alternates = [
        `    <xhtml:link rel="alternate" hreflang="en" href="${en}"/>`,
        `    <xhtml:link rel="alternate" hreflang="ar" href="${ar}"/>`,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${en}"/>`,
      ].join('\n');
      return [en, ar]
        .map(
          (loc, i) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${i === 0 ? '1.0' : '0.8'}</priority>
${alternates}
  </url>`,
        )
        .join('\n');
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
