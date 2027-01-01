// Tegner spillepladens bund (papir, kant, nisse, hjerte og titel) som ét billede til spillet på skærmen: skaerm/plade-*.webp.
// Fem store billeder med udklip på hver plade brugte så meget hukommelse, at iPhone genindlæste siden.
// Kør fra projektets mappe: node assets/kilder/skaerm.js && python3 assets/kilder/skaerm.py (kræver Playwright og Pillow)
const { chromium } = require('playwright');
const path = require('path');
const root = path.join(__dirname, '../..'), W = 1400, H = Math.round(W * 209.5 / 297);

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  await page.addInitScript(() => localStorage.setItem('juleknas_prefs', '{"look":"table"}'));
  await page.goto('file://' + path.join(root, 'index.html'));
  for (const [file, edition] of [['juleknas', 'optimized'], ['smaaknas', 'generous_base'], ['bund', '']]) {
    await page.evaluate(([edition, W, H]) => {
      const svg = edition ? withEdition(edition, () => boardArtHTML(false, 'bar')) : `<svg viewBox="0 0 2970 2095">${boardPaperHTML(false)}</svg>`;
      document.querySelectorAll('dialog[open]').forEach(d => d.close());
      document.documentElement.style.background = document.body.style.background = 'transparent';
      document.body.innerHTML = `<div id="ud" style="position:fixed; inset:0; background:${edition ? 'transparent' : '#fff'};">${svg}</div>`;
      Object.assign(document.querySelector('#ud svg').style, { position: 'static', display: 'block', width: W + 'px', height: H + 'px' });
    }, [edition, W, H]);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(root, 'assets/skaerm', `plade-${file}.png`), omitBackground: true });
  }
  await browser.close();
})();
