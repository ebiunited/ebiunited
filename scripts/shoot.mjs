import puppeteer from 'puppeteer-core';
const base = process.env.BASE || 'http://127.0.0.1:8099/ebi-united';
const targets = (process.env.TARGETS || '/,/ar/,/group,/ar/group,/sectors/energy,/ar/sectors/energy,/contact,/ar/contact').split(',');
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--font-render-hinting=none'] });
const page = await browser.newPage();
for (const t of targets) {
  for (const [w,h,label] of [[1440,900,'desktop'],[390,844,'mobile']]) {
    await page.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
    await page.goto(base + t, { waitUntil: 'networkidle0' });
    await page.evaluate(() => new Promise(r => setTimeout(r, 700)));
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.evaluate(() => new Promise(r => setTimeout(r, 600)));
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.evaluate(() => new Promise(r => setTimeout(r, 400)));
    const name = (t === '/' ? 'home' : t === '/ar/' ? 'home-ar' : t.replace(/^\//,'').replace(/\//g,'-'));
    await page.screenshot({ path: `/downloads/shots/${name}-${label}.png`, fullPage: true });
  }
}
await browser.close();
console.log('shots done');
