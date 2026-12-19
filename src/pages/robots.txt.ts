import type { APIRoute } from 'astro';
import { absoluteFile } from '../lib/url';

export const GET: APIRoute = () => {
  const body = [
    '# EBI UNITED — everything on this site is public.',
    'User-agent: *',
    'Allow: /',
    '',
    '# Redirect stubs and the error page stay out of the index.',
    'Disallow: /404',
    '',
    `Sitemap: ${absoluteFile('sitemap.xml')}`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
