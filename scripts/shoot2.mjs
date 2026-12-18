import puppeteer from 'puppeteer-core';
const base = 'http://127.0.0.1:8099/ebi-united';
const jobs = [
  ['/', 'home', 1440, 900], ['/', 'home', 390, 844],
  ['/ar/', 'home-ar', 1440, 900], ['/ar/', 'home-ar', 390, 844],
  ['/group', 'group', 1440, 900], ['/sectors/energy', 'energy', 390, 844],
];
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--font-render-hinting=none'] });
const p = await b.newPage();
for (const [path, name, w, h] of jobs) {
  await p.setViewport({ width: w, height: h, deviceScaleFactor: 1, isMobile: w < 500, hasTouch: w < 500 });
  await p.goto(base + path, { waitUntil: 'networkidle0' });
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await new Promise(r => setTimeout(r, 800));
  await p.evaluate(() => window.scrollTo(0, 0));
  await new Promise(r => setTimeout(r, 400));
  await p.screenshot({ path: `/downloads/shots/${name}-${w}.png`, fullPage: true });
}
await b.close();
console.log('done');
