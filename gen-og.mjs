/**
 * Renders the social preview card for every page, from the built HTML.
 *
 * One 1200x630 JPEG per page per language, written to public/og/.
 * Naming matches the layout: og/{locale}-{slug with "/" as "-"}.jpg
 *
 * Run after `npm run build`, then rebuild so the files ship:
 *   node gen-og.mjs && npm run build
 */
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('dist');
const outDir = path.resolve('public/og');
fs.mkdirSync(outDir, { recursive: true });

const fontDir = path.resolve('public/fonts');
const font = (file) => `url("file://${path.join(fontDir, file)}") format("woff2")`;

function collect(dir, base = '') {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...collect(p, base ? `${base}/${entry.name}` : entry.name));
    else if (entry.name === 'index.html') out.push({ file: p, route: base });
  }
  return out;
}

const decode = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ');

function readPage(file) {
  const html = fs.readFileSync(file, 'utf8');
  const lang = (html.match(/<html[^>]*lang="([^"]+)"/) || [, 'en'])[1];
  const title = decode((html.match(/<title>([\s\S]*?)<\/title>/) || [, ''])[1].trim());
  const eyebrow = decode((html.match(/<p class="eyebrow"[^>]*>([\s\S]*?)<\/p>/) || [, ''])[1].replace(/<[^>]+>/g, '').trim());
  const h1 = decode(
    (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [, ''])[1]
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim(),
  );
  const noindex = /name="robots" content="noindex/.test(html);
  return { lang, title, eyebrow, h1, noindex };
}

const mark = fs.readFileSync(path.resolve('public/brand/ebi-mark-gold.svg'), 'utf8');

function card({ lang, eyebrow, h1, title, route }) {
  const ar = lang === 'ar';
  const dir = ar ? 'rtl' : 'ltr';
  const heading = h1 || title;
  // Fit the headline: long lines drop a step so nothing clips.
  const size = heading.length > 62 ? 58 : heading.length > 44 ? 68 : 82;
  const kicker = eyebrow || (ar ? 'إي بي آي يونايتد' : 'EBI UNITED');
  const url = `/${route}`;
  const brand = ar ? 'إي بي آي يونايتد' : 'EBI UNITED';
  const tagline = ar ? 'متحدون من أجل النمو' : 'United for Growth';
  return `<!doctype html><html lang="${lang}" dir="${dir}"><head><meta charset="utf-8">
<style>
@font-face{font-family:'Grotesk';src:${font('space-grotesk-700-latin.woff2')};font-weight:700}
@font-face{font-family:'Grotesk';src:${font('space-grotesk-500-latin.woff2')};font-weight:500}
@font-face{font-family:'Manrope';src:${font('manrope-600-latin.woff2')};font-weight:600}
@font-face{font-family:'Arabic';src:${font('ibm-plex-sans-arabic-600-arabic.woff2')};font-weight:600}
@font-face{font-family:'Arabic';src:${font('ibm-plex-sans-arabic-500-arabic.woff2')};font-weight:500}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#101c30;color:#f4f1ea;overflow:hidden;
  font-family:${ar ? "'Arabic'" : "'Manrope'"};position:relative}
.field{position:absolute;inset:0;background:
  radial-gradient(120% 90% at 82% 8%, rgba(47,125,116,.34), transparent 58%),
  radial-gradient(90% 80% at 8% 96%, rgba(176,106,59,.26), transparent 60%),
  #101c30}
.cut{position:absolute;inset:0;clip-path:polygon(0 0,100% 0,100% 100%,0 100%)}
.rule{position:absolute;top:0;${ar ? 'right' : 'left'}:0;width:58%;height:1px;background:linear-gradient(90deg,rgba(244,241,234,.45),transparent)}
${ar ? '' : ''}
.grid{position:absolute;inset:0;opacity:.16;
  background-image:linear-gradient(rgba(244,241,234,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(244,241,234,.5) 1px,transparent 1px);
  background-size:120px 120px;
  clip-path:polygon(100% 0,100% 100%,62% 100%,62% 34%)}
.frame{position:absolute;inset:0;padding:64px 72px 58px;display:flex;flex-direction:column;justify-content:space-between}
.top{display:flex;align-items:center;gap:18px}
.mark{width:64px;color:#c9a45c}
.mark svg{width:100%;height:auto;display:block}
.kicker{font-size:21px;letter-spacing:.16em;text-transform:uppercase;color:#c9a45c;font-weight:600}
${ar ? '.kicker{letter-spacing:0;text-transform:none;font-size:23px}' : ''}
h1{font-family:${ar ? "'Arabic'" : "'Grotesk'"};font-weight:${ar ? 600 : 700};font-size:${size}px;line-height:1.14;
  max-width:15.5em;${ar ? 'line-height:1.34' : ''}}
.bottom{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;border-top:1px solid rgba(244,241,234,.22);padding-top:22px}
.who{font-size:24px;font-weight:600;letter-spacing:.02em}
.who span{display:block;font-size:17px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:rgba(244,241,234,.66);margin-top:6px}
${ar ? '.who span{letter-spacing:0;text-transform:none;font-size:18px}' : ''}
.url{font-family:'Grotesk';font-size:19px;color:rgba(244,241,234,.62);letter-spacing:.04em;direction:ltr}
.cutmark{position:absolute;bottom:0;${ar ? 'left' : 'right'}:0;width:132px;height:132px;background:rgba(201,164,92,.18);
  clip-path:polygon(100% 0,100% 100%,0 100%)}
</style></head><body>
<div class="field"></div><div class="grid"></div><div class="rule"></div><div class="cutmark"></div>
<div class="frame">
  <div class="top"><div class="mark">${mark}</div><div class="kicker">${kicker}</div></div>
  <h1>${heading.replace(/</g, '&lt;')}</h1>
  <div class="bottom">
    <div class="who">${brand}<span>${tagline}</span></div>
    <div class="url">${url}</div>
  </div>
</div></body></html>`;
}

const pages = collect(root).filter((p) => {
  const meta = readPage(p.file);
  return !meta.noindex;
});

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none'],
  headless: 'new',
});

const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });

let made = 0;
for (const p of pages) {
  const meta = readPage(p.file);
  const slug = p.route.replace(/^ar\/?/, '') || 'home';
  const name = `${meta.lang}-${slug.replace(/\//g, '-')}.jpg`;
  await page.setContent(card({ ...meta, route: p.route.replace(/^ar\/?/, '') }), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 60));
  await page.screenshot({ path: path.join(outDir, name), type: 'jpeg', quality: 92 });
  made++;
  console.log(name);
}

await browser.close();

// Remove cards that no longer belong to a page.
const expected = new Set(pages.map((p) => {
  const meta = readPage(p.file);
  const slug = p.route.replace(/^ar\/?/, '') || 'home';
  return `${meta.lang}-${slug.replace(/\//g, '-')}.jpg`;
}));
for (const f of fs.readdirSync(outDir)) {
  if ((f.endsWith('.png') || f.endsWith('.jpg')) && !expected.has(f)) {
    fs.unlinkSync(path.join(outDir, f));
    console.log('removed stale', f);
  }
}
console.log(`\n${made} cards written to public/og/`);
