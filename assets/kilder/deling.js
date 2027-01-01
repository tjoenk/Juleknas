// Tegner assets/deling.jpg (1200 × 630), billedet der vises, når linket deles på fx Facebook.
// Kør fra projektets rod: node assets/kilder/deling.js (kræver playwright)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const assets = path.join(__dirname, '..');
const data = (f, type) => `data:${type};base64,${fs.readFileSync(path.join(assets, f)).toString('base64')}`;
const img = (f, style) => `<img src="${data(f, 'image/webp')}" style="${style}">`;
const { temaer, talord } = require('./tema_ind');
// Et logo for hvert tema på én linje. Jo flere temaer, jo mindre logoer
const ids = temaer(), trin = Math.min(72, 1156 / ids.length), bred = Math.round(trin * .86);
const html = `<!DOCTYPE html><meta charset="UTF-8"><style>
  @font-face { font-family: Juletitel; font-weight: 700; src: url(${data('juleknas-bold.woff2', 'font/woff2')}); }
  body { margin: 0; width: 1200px; height: 630px; position: relative; overflow: hidden; background: radial-gradient(circle at 50% 40%, #fffaf0, #f1e4cb); }
  img { position: absolute; }
  p { position: absolute; left: 0; right: 0; margin: 0; text-align: center; font-family: Juletitel; font-weight: 700; }
</style>
${img('logo-bred.webp', 'left:215px;top:18px;width:740px')}
<p style="top:352px;font-size:46px;color:#9e2a2b">${talord(ids.length)} temaer, samme spil.</p>
<p style="top:410px;font-size:34px;color:#23533a">Saml, byg, og dril hinanden.</p>
<p style="top:458px;font-size:28px;color:#231f1c">Kortspil for 2–4 spillere</p>
${ids.map((t, i) => img(`${t && t + '/'}logo.webp`, `left:${((1200 - trin * ids.length + trin - bred) / 2 + i * trin).toFixed(1)}px;bottom:34px;width:${bred}px;border-radius:14px`)).join('')}`;
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(html);
  await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map(i => i.decode())]));
  await page.screenshot({ path: path.join(assets, 'deling.jpg'), type: 'jpeg', quality: 88 });
  await browser.close();
})();
