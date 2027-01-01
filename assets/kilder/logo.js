/* Tegner logoet og app-ikonerne. Kør: node assets/kilder/logo.js (kræver Playwright og Pillow)
   Spillets mærke er en brunkage med et bid af. Juletemaet Juleknas har den samme kage med nissens hue på.
   Der er to udgaver af hver:
   en malet til store størrelser og en forenklet uden papirstruktur til under 64 px */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const root = path.join(__dirname, '../..'), INK = '#1d1512';

// Kagen: en ujævn cirkel med et bid af i højre side
const N = 72, cx = 500, cy = 610, pts = [];
for (let i = 0; i < N; i++) {
  const a = i / N * 2 * Math.PI, r = 318 + 7 * Math.sin(3 * a + 1) + 5 * Math.sin(7 * a) + 3 * Math.sin(11 * a + 2);
  pts.push([cx + r * Math.cos(a) * 1.04, cy + r * Math.sin(a) * .97]);
}
const cookie = 'M' + pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L') + 'Z';
const bites = [[812, 505, 74], [752, 618, 88], [792, 742, 84], [880, 620, 110]];

const almonds = [[330, 600, 62, 34, -28], [505, 560, 60, 33, 18], [385, 775, 60, 34, 22], [560, 730, 62, 34, -38], [585, 868, 44, 24, 8]];
const HAT = 'M212 505C214 400 268 268 402 198C330 176 254 196 196 262C176 284 150 300 122 296C146 268 152 232 184 192C262 96 420 62 556 112C690 162 764 286 786 432C650 380 380 400 212 505Z';
const BRIM = 'M196 470C330 372 640 326 782 384C822 402 830 470 794 490C660 440 392 480 246 570C202 586 164 506 196 470Z';

const top = [[395, 420, 60, 34, 14], [615, 425, 58, 32, -24]]; // uden hue er der plads til to mandler mere
function mark(simple, hat) {
  const w = simple ? 34 : 21;
  const al = (simple ? (hat ? [[330, 640, 82, 48, -40], [530, 690, 86, 50, 24], [360, 838, 70, 42, 14]] : [[345, 480, 88, 50, -34], [560, 440, 76, 44, 20], [400, 690, 88, 50, 20], [590, 800, 74, 42, -30]]) : hat ? almonds : [...almonds, ...top]).map(([x, y, a, b, r]) =>
    `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M${-a} 0C${-a * .7} ${-b * 1.25} ${a * .45} ${-b * 1.2} ${a} 0C${a * .45} ${b * 1.2} ${-a * .7} ${b * 1.25} ${-a} 0Z" fill="#f4dcae" stroke="${INK}" stroke-width="${w * .62}"/>${simple ? '' : `<path d="M${-a * .7} ${b * .25}C${-a * .2} ${b * .8} ${a * .4} ${b * .7} ${a * .75} ${b * .1}" stroke="#c99a5a" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M${-a * .5} ${-b * .3}L${a * .4} ${-b * .35}" stroke="#fff6e0" stroke-width="7" stroke-linecap="round"/>`}</g>`).join('');
  const biteC = grow => bites.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + grow}"/>`).join('');
  return `<defs>
    <mask id="bite"><rect width="1024" height="1024" fill="#fff"/><g fill="#000">${biteC(0)}</g></mask>
    <mask id="biteInk"><rect width="1024" height="1024" fill="#fff"/><g fill="#000">${biteC(-w)}</g></mask>
    <clipPath id="ck"><path d="${cookie}"/></clipPath><clipPath id="ht"><path d="${HAT}"/></clipPath><clipPath id="br"><path d="${BRIM}"/></clipPath>
    <filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="26"/></filter>
    <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>
    <filter id="wash" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".011" numOctaves="5" seed="8"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2.4 0 0 0 -1"/></filter>
    <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="3" seed="3"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .08  0 0 0 0 0  0 2.6 0 0 -1.25"/></filter>
  </defs>
  <g mask="url(#bite)"><path d="${cookie}" fill="${INK}" stroke="${INK}" stroke-width="${w * 2}" stroke-linejoin="round"/></g>
  <g mask="url(#biteInk)"><path d="${cookie}" fill="${INK}" stroke="${INK}" stroke-width="${w * .5}"/></g>
  <g mask="url(#bite)"><g clip-path="url(#ck)">
    <rect width="1024" height="1024" fill="${simple ? '#b8712f' : '#b26a2e'}"/>
    <ellipse cx="400" cy="560" rx="230" ry="190" fill="#d18f4a" ${simple ? 'opacity=".6"' : 'filter="url(#blur)" opacity=".85"'}/>
    ${simple ? '' : `<path d="M170 640C210 860 420 960 640 900C760 860 800 760 840 700V1024H100Z" fill="#6f3714" opacity=".6" filter="url(#blur)"/>
    <g fill="none" stroke="#7d4219" stroke-width="13" stroke-linecap="round" opacity=".75"><path d="M236 690q34 22 30 60M270 830q40 6 58 40M440 660q34-22 66 0M430 868q26-18 56 4M640 612q-20 30 6 52M690 850q-18-30 6-56M232 560q22-12 26-36M470 480q34 14 60-6"/></g>
    <g fill="#e7b06a" opacity=".8"><circle cx="258" cy="640" r="9"/><circle cx="450" cy="712" r="11"/><circle cx="310" cy="720" r="7"/><circle cx="620" cy="520" r="9"/><circle cx="500" cy="905" r="8"/><circle cx="655" cy="800" r="8"/></g>
    <rect width="1024" height="1024" filter="url(#grain)" opacity=".5"/>`}
  </g></g>
  <g mask="url(#bite)">${al}</g>
  ${simple ? '' : `<g fill="#b26a2e" stroke="${INK}" stroke-width="13" stroke-linejoin="round"><path d="M838 612l38-14 18 30-26 24-34-12Z"/><path d="M872 726l26-4 8 24-24 10Z"/><path d="M800 700l20-10 14 18-16 16Z"/></g>`}
  ${hat ? `<path d="${HAT}" fill="#c4262d" stroke="${INK}" stroke-width="${w * 1.9}" stroke-linejoin="round" paint-order="stroke"/>
  <g clip-path="url(#ht)">
    ${simple ? '<path d="M560 110C700 170 780 300 800 450H640C660 330 640 200 560 110Z" fill="#96191f"/>' : `
    <path d="M600 100C740 170 800 320 800 460H640C680 330 660 200 600 100Z" fill="#7d1218" opacity=".75" filter="url(#blur)"/>
    <path d="M402 198C290 260 230 400 212 505L330 440C330 340 350 260 402 198Z" fill="#8a141b" opacity=".6" filter="url(#soft)"/>
    <path d="M300 160C390 104 480 110 556 150C470 140 380 150 300 190Z" fill="#ee6a62" opacity=".75" filter="url(#soft)"/>
    <rect width="1024" height="1024" filter="url(#wash)" opacity=".16"/>`}
  </g>
  ${simple ? '' : `<path d="M402 198C440 214 470 240 484 276M402 198C388 232 384 262 390 292M610 190C640 230 654 270 658 312" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>`}
  <path d="${BRIM}" fill="${simple ? '#d8353b' : '#cf2d33'}" stroke="${INK}" stroke-width="${w * 1.9}" stroke-linejoin="round" paint-order="stroke"/>
  ${simple ? '' : `<g clip-path="url(#br)"><path d="M200 590C380 480 640 430 830 500V600H200Z" transform="translate(0 -34)" fill="#7d1218" opacity=".6" filter="url(#soft)"/><path d="M210 480C350 386 640 348 770 398" stroke="#f0807a" stroke-width="18" fill="none" opacity=".7" filter="url(#soft)"/><rect width="1024" height="1024" filter="url(#wash)" opacity=".14"/></g>`}
  <path d="M150 ${simple ? 262 : 268}C112 246 74 268 72 300C70 334 108 350 134 336C160 322 172 290 150 ${simple ? 262 : 268}Z" fill="${simple ? '#f1b84b' : '#e6a73c'}" stroke="${INK}" stroke-width="${w}"/>
  ${simple ? '' : '<path d="M96 290q12-14 30-10" stroke="#fbe3a4" stroke-width="10" fill="none" stroke-linecap="round"/>'}` : ''}`;
}
const green = 'data:image/webp;base64,' + fs.readFileSync(path.join(root, 'assets/kort-bagside.webp')).toString('base64');
// Det malede papir fra kortenes bagside: stykket over og under stjernen
const paper = `<linearGradient id="fade" x2="0" y2="1"><stop offset=".44" stop-color="#fff"/><stop offset=".53" stop-color="#000"/></linearGradient><mask id="top"><rect width="1024" height="1024" fill="url(#fade)"/></mask>
  <radialGradient id="glow"><stop offset="0" stop-color="#8fb596" stop-opacity=".6"/><stop offset="1" stop-color="#8fb596" stop-opacity="0"/></radialGradient>`;
// scale: hvor stort mærket er i feltet. round: hjørneradius
const icon = ({ simple, scale = 1.04, round = 0, frame }) => {
  const c = 512, mx = 522, my = 604; // mærkets midte
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><defs>${simple ? '' : paper}<clipPath id="sq"><rect width="1024" height="1024" rx="${round}"/></clipPath></defs>
  <g clip-path="url(#sq)"><rect width="1024" height="1024" fill="${simple ? '#2c6446' : '#2b5f43'}"/>${simple ? '' : `<image href="${green}" width="1024" height="1694.6" y="-670.6"/><g mask="url(#top)"><image href="${green}" width="1024" height="1694.6"/></g><circle cx="512" cy="540" r="560" fill="url(#glow)" opacity=".7"/>`}
  ${frame ? `<rect x="34" y="34" width="956" height="956" rx="${Math.max(0, round - 34)}" fill="none" stroke="${INK}" stroke-width="26"/><rect x="34" y="34" width="956" height="956" rx="${Math.max(0, round - 34)}" fill="none" stroke="#dda544" stroke-width="13"/>` : ''}
  <g transform="translate(${c} ${c}) scale(${scale}) translate(${-mx} ${-my})">${mark(simple)}</g></g></svg>`;
};
const bare = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="36 60 884 884">${mark(false, true)}</svg>`;
const KNAS = `viewBox="146 216 780 780"`, knas = `<svg xmlns="http://www.w3.org/2000/svg" ${KNAS}>${mark(false)}</svg>`;

(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  const shot = async (svg, w, h, file) => {
    await p.setViewportSize({ width: w, height: h });
    await p.setContent(`<style>*{margin:0}svg{display:block;width:${w}px;height:${h}px}</style>${svg}`);
    await p.evaluate(() => Promise.all([...document.querySelectorAll('image')].map(i => i.decode ? i.decode() : 0)).then(() => document.fonts.ready));
    const png = await p.screenshot({ omitBackground: true });
    if (!file.endsWith('.webp')) return fs.writeFileSync(path.join(root, file), png);
    const url = await p.evaluate(async src => { const i = new Image(); i.src = src; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; c.getContext('2d').drawImage(i, 0, 0); return c.toDataURL('image/webp', .9); }, 'data:image/png;base64,' + png.toString('base64'));
    fs.writeFileSync(path.join(root, file), Buffer.from(url.split(',')[1], 'base64'));
  };
  await shot(icon({ simple: true, scale: 1.2, round: 200 }), 48, 48, 'favicon.png');
  fs.writeFileSync(path.join(root, 'favicon.svg'), icon({ simple: true, scale: 1.2, round: 200 }).replace(/\n\s*/g, ''));
  await shot(icon({ scale: 1.16 }), 180, 180, 'apple-touch-icon.png');
  await shot(icon({ scale: 1.04, round: 190, frame: true }), 192, 192, 'assets/app-192.png');
  await shot(icon({ scale: 1.04, round: 190, frame: true }), 512, 512, 'assets/app-512.png');
  await shot(icon({ scale: .84 }), 512, 512, 'assets/app-maskable.png'); // Android skærer hjørnerne af
  await shot(bare, 480, 480, 'assets/logo.webp');
  await shot(knas, 480, 480, 'assets/knas-logo.webp');
  // Mærket sammen med navnet
  const font = fs.readFileSync(path.join(root, 'assets/juleknas-bold.woff2')).toString('base64');
  const word = attrs => `<text x="1150" y="490" text-anchor="middle" font-family="K" font-weight="700" font-size="460" letter-spacing="6" stroke-linejoin="round" ${attrs}>Knas</text>`;
  await shot(`<style>@font-face{font-family:K;font-weight:700;src:url(data:font/woff2;base64,${font})}</style><svg viewBox="0 0 1660 720"><defs><linearGradient id="gold" x2="0" y2="1"><stop offset=".2" stop-color="#f7d68c"/><stop offset=".55" stop-color="#dd9f45"/><stop offset=".9" stop-color="#b8732a"/></linearGradient></defs>
    <svg x="30" y="30" width="660" height="660" ${KNAS}>${mark(false)}</svg>${word(`fill="${INK}" stroke="${INK}" stroke-width="44"`)}${word('fill="url(#gold)" stroke="#f9e3ae" stroke-width="5"')}</svg>`, 1660, 720, 'assets/logo-bred.webp');
  await b.close();
  // Færre farver gør app-ikonerne til en fjerdedel
  require('child_process').execFileSync('python3', ['-c', 'import sys\nfrom PIL import Image\nfor f in sys.argv[1:]: Image.open(f).convert("RGBA").quantize(256, method=2).save(f, optimize=True)', ...['apple-touch-icon.png', 'assets/app-192.png', 'assets/app-512.png', 'assets/app-maskable.png'].map(f => path.join(root, f))]);
})();
