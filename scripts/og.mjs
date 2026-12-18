/**
 * Generates the 1200×630 social preview images, one per page per language,
 * into public/og/. Run with: node scripts/og.mjs  (after `astro build`).
 *
 * Reads the built HTML so the image always matches the page it belongs to.
 */
import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const OUT = path.join(ROOT, 'public', 'og');
const FONT_BASE = process.env.FONT_BASE || 'http://127.0.0.1:8099/fonts';
const CHROME = process.env.CHROME_PATH || '/usr/bin/google-chrome';

const markPath = (await readFile(path.join(ROOT, 'public', 'brand', 'ebi-mark-white.svg'), 'utf8')).match(/ d="([^"]+)"/)[1];

const stripTags = (s) => s.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();

function template({ h1, eyebrow, locale }) {
  const ar = locale === 'ar';
  const title = h1.length > 78 ? h1.slice(0, 76).trimEnd() + '…' : h1;
  return `<!doctype html><html lang="${locale}" dir="${ar ? 'rtl' : 'ltr'}"><head><meta charset="utf-8">
<style>
@font-face{font-family:'SG';src:url('${FONT_BASE}/space-grotesk-500-latin.woff2') format('woff2');font-weight:500}
@font-face{font-family:'SG';src:url('${FONT_BASE}/space-grotesk-700-latin.woff2') format('woff2');font-weight:700}
@font-face{font-family:'MR';src:url('${FONT_BASE}/manrope-400-latin.woff2') format('woff2');font-weight:400}
@font-face{font-family:'MR';src:url('${FONT_BASE}/manrope-600-latin.woff2') format('woff2');font-weight:600}
@font-face{font-family:'PA';src:url('${FONT_BASE}/ibm-plex-sans-arabic-600-arabic.woff2') format('woff2');font-weight:600}
@font-face{font-family:'PA';src:url('${FONT_BASE}/ibm-plex-sans-arabic-400-arabic.woff2') format('woff2');font-weight:400}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#101c30;color:#fff;position:relative;overflow:hidden;font-family:${ar ? "'PA'" : "'MR'"}}
.rule{position:absolute;inset-block-start:0;inset-inline:0;height:4px;background:#d5b575}
.hairline{position:absolute;inset-block:0;inset-inline-end:352px;width:1px;background:rgba(255,255,255,.10)}
.corner{position:absolute;inset-inline-end:64px;inset-block-start:64px;width:120px;height:120px;border-inline-start:1px solid rgba(213,181,117,.45);border-block-start:1px solid rgba(213,181,117,.45);clip-path:polygon(0 0,100% 0,100% 100%,0 100%)}
.inner{position:absolute;inset:72px 72px 64px;display:flex;flex-direction:column}
.top{display:flex;align-items:center;gap:28px}
.mark{width:150px;color:#d5b575}
.wordmark{font-family:'SG';font-weight:700;letter-spacing:.16em;font-size:15px;color:#fff}
.eyebrow{margin-block-start:46px;font-size:17px;letter-spacing:.18em;text-transform:uppercase;color:#d5b575;font-weight:600;${ar ? 'letter-spacing:0;text-transform:none;font-size:19px;' : ''}}
h1{margin-block-start:18px;font-family:${ar ? "'PA'" : "'SG'"};font-weight:${ar ? 600 : 500};font-size:${title.length > 52 ? 50 : title.length > 34 ? 58 : 66}px;line-height:1.14;max-width:1010px;letter-spacing:${ar ? 0 : '-0.02em'}}
.foot{margin-block-start:auto;display:flex;justify-content:space-between;align-items:flex-end;font-size:18px;color:rgba(255,255,255,.62)}
.foot .site{color:#d5b575;font-weight:600;letter-spacing:.06em}
</style></head><body>
<div class="rule"></div><div class="hairline"></div>
<div class="inner">
  <div class="top"><svg class="mark" viewBox="0 0 279 127" fill="currentColor" fill-rule="evenodd"><path d="${markPath}"/></svg><span class="wordmark">EBI UNITED</span></div>
  <p class="eyebrow">${eyebrow || (ar ? 'مجموعة نقل وطاقة واستثمار' : 'Transport · Energy · Investment')}</p>
  <h1>${title}</h1>
  <div class="foot"><span>${ar ? 'مصر · الإمارات العربية المتحدة' : 'Egypt · United Arab Emirates'}</span><span class="site">ebicompany.com</span></div>
</div></body></html>`;
}

async function collect() {
  const pages = [];
  const walk = async (dir, prefix) => {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) await walk(full, `${prefix}${entry.name}/`);
      else if (entry.name === 'index.html') pages.push({ file: full, slug: prefix.replace(/\/$/, '') || 'home' });
    }
  };
  await walk(DIST, '');
  return pages;
}

if (!existsSync(DIST)) {
  console.error('Run `astro build` first.');
  process.exit(1);
}
await mkdir(OUT, { recursive: true });

const pages = await collect();
const browser = await puppeteer.launch({
  executablePath: CHROME,
  args: ['--no-sandbox', '--allow-file-access-from-files', '--font-render-hinting=none'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });

let count = 0;
for (const p of pages) {
  const html = await readFile(p.file, 'utf8');
  const locale = p.slug === 'ar' || p.slug.startsWith('ar/') ? 'ar' : 'en';
  const h1 = stripTags((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '');
  const eyebrow = stripTags((html.match(/class="eyebrow"[^>]*>([\s\S]*?)<\/p>/) || [])[1] || '');
  const slug = p.slug.replace(/^ar\/?/, '') || 'home';
  const name = `${locale}-${slug.replace(/\//g, '-')}.png`;
  const file = path.join(OUT, name);
  const tmp = path.join(ROOT, 'public', '_og', `${locale}-${slug.replace(/\//g, '-')}.html`);
  await mkdir(path.dirname(tmp), { recursive: true });
  await writeFile(tmp, template({ h1, eyebrow, locale }));
  await page.goto(`http://127.0.0.1:8099/_og/${path.basename(tmp)}`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: file });
  count++;
}
await browser.close();
console.log(`og: wrote ${count} images to public/og/`);
