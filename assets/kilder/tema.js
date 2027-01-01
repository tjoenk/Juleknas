// Fælles for temaernes tegninger (murer.js og have.js): farver, streger, små motiver og render(), der gemmer billederne som png.
// tema.py laver dem bagefter om til webp
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const root = path.join(__dirname, '../..');

const INK = '#1d1512', RED = '#b5482f', TILE = '#c8502f', GREEN = '#3f6b4c', GOLD = '#dda43c', CREAM = '#f8ebcf', WOOD = '#c98f4e', DARKWOOD = '#8f5a2c';
const SKIN = '#f0b58c', GREY = '#9a9c9b', BLUE = '#4f7696', COPPER = '#c9743a', WHITE = '#fffaf0', LIME = '#efe7d6';
let seed = 1, uid = 0;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
const shade = (c, t) => mix(c, t < 0 ? '#1d1512' : '#ffffff', Math.abs(t));

// P = flade med blækkant, L = blækstreg, S = skygge eller lys uden kant
const P = (d, fill, w = 3) => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${w}"/>`;
const L = (d, w = 2.4, col = INK) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}"/>`;
const S = (d, fill, o = 1) => `<path d="${d}" fill="${fill}" opacity="${o}"/>`;
const R = (x, y, w, h, fill, sw = 3, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${INK}" stroke-width="${sw}"/>`;
const E = (x, y, rx, ry, fill, sw = 3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${INK}" stroke-width="${sw}"/>`;
const G = (t, s) => `<g transform="${t}">${s}</g>`;
const clip = (d, s) => { const id = 'c' + (++uid); return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${s}</g>`; };
const box = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}Z`;

// Murværk i forbandt inden for en form
function wall(d, [x, y, w, h], bw = 13, bh = 5.5, col = RED, sw = 3) {
  let s = S(box(x, y, w, h), '#e2c8ab');
  for (let r = 0; r * bh < h; r++) for (let c = -1; c * bw < w; c++)
    s += S(box(x + c * bw + (r % 2 ? bw / 2 : 0) + .5, y + r * bh + .5, bw - 1, bh - 1), shade(col, rnd() * .36 - .2));
  return clip(d, s) + `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${sw}"/>`;
}
// Tag af vingetegl
function roof(d, [x, y, w, h], k = 8, col = TILE) {
  let s = S(box(x, y, w, h), col);
  for (let r = 0; r * k < h; r++) for (let c = -1; c * k < w; c++) {
    const a = x + c * k, b = y + r * k;
    s += S(`M${a} ${b}h${k}v${k * .8}q${-k / 2} ${k * .5} ${-k} 0Z`, shade(col, rnd() * .3 - .17)) + L(`M${a} ${b + k * .8}q${k / 2} ${k * .5} ${k} 0`, .9, '#6d2415');
  }
  return clip(d, s) + `<path d="${d}" fill="none" stroke="${INK}" stroke-width="3"/>`;
}
const rect = (x, y, w, h, ...a) => wall(box(x, y, w, h), [x, y, w, h], ...a);
// Hvidt sprossevindue med muret stik over
function win(x, y, w, h, cols = 2, rows = 3) {
  let s = S(`M${x - 2} ${y - 1}l-1.5 -5h${w + 7}l-1.5 5Z`, '#8d3120') + R(x, y, w, h, WHITE, 1.8);
  const pw = (w - 2) / cols, ph = (h - 2) / rows;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) s += S(box(x + 1 + i * pw + .8, y + 1 + j * ph + .8, pw - 1.6, ph - 1.6), j ? '#55707f' : '#86a3ae');
  return s + R(x - 1.5, y + h, w + 3, 2.4, '#d9d2c4', 1);
}
const door = (x, y, w, h, col = GREEN) => R(x, y, w, h, col, 2.2) + L(`M${x + w / 2} ${y}v${h}M${x + 2} ${y + h * .55}h${w - 4}`, 1.3) + S(box(x + 2.5, y + 3, w / 2 - 4, h * .3), '#bcd0d4') + S(box(x + w / 2 + 1.5, y + 3, w / 2 - 4, h * .3), '#bcd0d4');
const chimney = (x, y, w, h) => rect(x, y, w, h, 6, 4, RED, 2.4) + R(x - 2, y - 3, w + 4, 5, '#8d3120', 2);
const granite = (x, y, w, h, r = 2, sw = 2.4) => R(x, y, w, h, GREY, sw, r) + Array.from({ length: Math.round(w * h / 28) }, () => `<circle cx="${(x + 3 + rnd() * (w - 6)).toFixed(1)}" cy="${(y + 2.5 + rnd() * (h - 5)).toFixed(1)}" r="${(.5 + rnd() * .7).toFixed(1)}" fill="${rnd() > .5 ? '#5d5f61' : '#d9dada'}"/>`).join('');
const grass = (x0, x1, y) => S(`M${x0} ${y}Q${(x0 + x1) / 2} ${y - 7} ${x1} ${y}Q${(x0 + x1) / 2} ${y + 12} ${x0} ${y}Z`, '#8fa865', .9);
const tree = (x, y, k = 1) => G(`translate(${x} ${y}) scale(${k})`, R(-3, -18, 6, 20, DARKWOOD, 2) + P('M0 -70C18 -72 26 -56 20 -46C30 -38 24 -20 10 -19C2 -12 -14 -14 -18 -22C-30 -28 -26 -42 -18 -46C-24 -60 -12 -70 0 -70Z', '#5f8a4e', 2.6) + S('M-4 -62C6 -64 12 -56 8 -50C2 -54 -6 -50 -10 -46C-14 -52 -10 -60 -4 -62Z', '#9bbb6f', .7));

// En mursten set skråt fra oven. x, y er forreste nederste venstre hjørne
const brick = (x, y, k = 1, col = RED) => { const c = shade(col, rnd() * .24 - .12); return G(`translate(${x} ${y}) scale(${k})`, P('M0 0V-15H44V0Z', c) + P('M0 -15L11 -24H55L44 -15Z', shade(c, .22)) + P('M44 0V-15L55 -24V-9Z', shade(c, -.28)) + L('M7 -5h9M26 -10h8', 1.4, shade(c, -.35))); };
// Murske: spidsen peger mod 0,0 og skaftet opad til højre
const trowel = (x, y, k, rot) => G(`translate(${x} ${y}) rotate(${rot}) scale(${k})`, L('M0 -46V-60', 7) + L('M0 -46V-60', 3, '#c9cdd0') + R(-5.5, -92, 11, 33, WOOD, 3, 5) + S('M-2.5 -88h3v26h-3Z', '#ecc58b', .8) + R(-6, -64, 12, 6, GOLD, 2.4, 2) + P('M0 0C-10 -10 -24 -34 -21 -44C-14 -50 14 -50 21 -44C24 -34 10 -10 0 0Z', '#b9c0c4') + S('M-2 -8C-10 -18 -18 -34 -16 -41C-10 -44 -4 -45 -2 -45Z', '#eef1f2', .8));
const bucket = (x, y, k = 1, full = true) => G(`translate(${x} ${y}) scale(${k})`, L('M-34 -52C-34 -96 34 -96 34 -52', 6) + L('M-34 -52C-34 -96 34 -96 34 -52', 2.4, '#c9cdd0') + P('M-36 -54L-26 2C-14 10 14 10 26 2L36 -54Z', '#8b9195', 4) + S('M-30 -46L-22 0C-18 3 -14 4 -11 4L-15 -42Z', '#d3d8da', .7) + L('M-33 -36C-14 -27 14 -27 33 -36', 2.6) + E(0, -54, 36, 12, full ? LIME : '#565b5e', 4) + (full ? P('M-28 -56C-22 -74 -10 -66 -4 -78C6 -84 12 -66 22 -66C28 -62 30 -56 28 -54C14 -46 -16 -46 -28 -56Z', '#f6f0e3', 3) + L('M-12 -62q8 -4 12 0M6 -68q6 2 8 6', 1.8, '#b8ab94') : ''));
const snow = (x, y, r, w = 3) => [0, 60, 120].map(a => G(`translate(${x} ${y}) rotate(${a})`, L(`M0 ${-r}V${r}M${-r * .3} ${-r * .8}L0 ${-r * .5}L${r * .3} ${-r * .8}M${-r * .3} ${r * .8}L0 ${r * .5}L${r * .3} ${r * .8}`, w + 2.6) + L(`M0 ${-r}V${r}M${-r * .3} ${-r * .8}L0 ${-r * .5}L${r * .3} ${-r * .8}M${-r * .3} ${r * .8}L0 ${r * .5}L${r * .3} ${r * .8}`, w, '#a9d3e8'))).join('');
const arrow = (d, tip, col) => L(d, 11) + P(tip, col, 3) + L(d, 6, col);
const hand = (x, y, rot = 0, k = 1) => G(`translate(${x} ${y}) rotate(${rot}) scale(${k})`, P('M-12 -6C-13 -14 12 -15 14 -6C17 4 12 12 2 12C-8 12 -12 6 -12 -6Z', SKIN, 2.8) + L('M-5 -11v8M1 -12v9M7 -11v8', 1.8));

// Hængelås i stedet for ordet lukket, så tegningen kan bruges på alle sprog
const lock = (x, y, k = 1) => G(`translate(${x} ${y}) scale(${k})`, L('M-8 -2V-9A8 8 0 0 1 8 -9V-2', 8) + L('M-8 -2V-9A8 8 0 0 1 8 -9V-2', 4, WHITE) + R(-14, -3, 28, 20, GOLD, 3, 4) + E(0, 6, 3, 3, INK, 0));

// Motiver, der går igen i de nyeste temaer. w(k) holder stregen lige tyk, når noget skaleres med k.
// face: ansigt med 64 enheders bredde. HAIR har frisurerne, og more er det, der tegnes ovenpå, fx en hat
const w = k => 1 / Math.sqrt(k);
const dot = (x, y, r, fill, s = 3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="${s}"/>`;
const txt = (x, y, s, t, fill = INK) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Juletitel" font-weight="700" font-size="${s}" fill="${fill}">${t}</text>`;
const star = (x, y, r, col = '#f6cb45', s = 3) => P(Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .48 : r; return `${i ? 'L' : 'M'}${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('') + 'Z', col, s);
const spark = (x, y, r, col = '#fff3b8') => P(`M${x} ${y - r}L${x + r * .24} ${y - r * .24}L${x + r} ${y}L${x + r * .24} ${y + r * .24}L${x} ${y + r}L${x - r * .24} ${y + r * .24}L${x - r} ${y}L${x - r * .24} ${y - r * .24}Z`, col, 2.4);
const cloud = (x, y, k = 1, col = WHITE) => G(`translate(${x} ${y}) scale(${k})`, P('M-26 12C-42 10 -40 -10 -24 -10C-22 -26 2 -28 8 -16C22 -24 38 -8 28 4C28 14 16 14 10 12Z', col, 3.4 * w(k)));
const HAIR = {
  ingen: () => '',
  kort: c => P('M-32 -2C-40 -46 40 -46 32 -2C26 -16 16 -22 4 -20C-6 -26 -24 -18 -32 -2Z', c, 3.4),
  rotter: c => dot(-36, -14, 13, c, 3.4) + dot(36, -14, 13, c, 3.4) + P('M-32 -2C-40 -46 40 -46 32 -2C24 -20 8 -24 0 -30C-8 -24 -24 -20 -32 -2Z', c, 3.4),
  krol: c => [[-30, -10], [-26, -26], [-11, -36], [7, -37], [23, -28], [31, -12]].map(([a, b]) => dot(a, b, 13, c, 3.2)).join('') + S('M-28 -8C-24 -30 24 -30 28 -8C14 -22 -14 -22 -28 -8Z', c),
  langt: c => P('M-33 0C-42 -46 42 -46 33 0C28 -14 12 -20 4 -24C-6 -16 -22 -12 -33 0Z', c, 3.6)
};
const glad = P('M-13 11Q0 17 13 11Q10 25 0 25Q-10 25 -13 11Z', '#8a2f34', 2.6) + S('M-9 13Q0 17 9 13L8 17Q0 19 -8 17Z', WHITE);
const face = (skin, hair, col, mouth = glad, more = '') => dot(-31, 4, 7, skin, 3) + dot(31, 4, 7, skin, 3) + E(0, 2, 31, 31, skin, 3.6) + HAIR[hair](col) + [-11, 12].map(a => dot(a, 1, 4, INK, 0) + dot(a + 1, -.5, 1.5, WHITE, 0)).join('') + L('M-17 -8q6 -4 11 -1M7 -9q6 -3 11 1', 2.6) + S('M-26 11a6 4.5 0 1 0 12 0a6 4.5 0 1 0 -12 0M15 11a6 4.5 0 1 0 12 0a6 4.5 0 1 0 -12 0', '#ee7f6e', .6) + mouth + more;
// Kongekrone i guld med rødt fór, bøjler og ædelsten. Bunden ligger i y
const crown = (x, y, k) => G(`translate(${x} ${y}) scale(${k})`, P('M-30 -6C-38 -40 -14 -44 0 -38C14 -44 38 -40 30 -6Z', '#d2453f', 3.6) + S('M-22 -12C-26 -32 -16 -36 -8 -34C-16 -28 -18 -20 -16 -12Z', '#ee8a80', .7)
  + ['M-34 -6C-54 -40 -18 -52 0 -42', 'M34 -6C54 -40 18 -52 0 -42', 'M0 -6V-42'].map(d => L(d, 11) + L(d, 5.4, GOLD)).join('') + [[-41, -26], [-31, -42], [-15, -46], [41, -26], [31, -42], [15, -46], [0, -17], [0, -29]].map(([a, b]) => dot(a, b, 2.5, '#fff3c4', 1.4)).join('')
  + P('M-38 -14Q0 -4 38 -14L35 8Q0 18 -35 8Z', GOLD, 4.2) + L('M-34 -8Q0 2 34 -8', 1.8, '#fff0b8') + E(0, 4, 6, 4.6, '#d2453f', 2.4) + E(-20, 1, 4.6, 4, '#4fae7a', 2.2) + E(20, 1, 4.6, 4, '#4fae7a', 2.2) + dot(0, -47, 7, GOLD, 3.4) + P('M-3 -53V-58H-8V-64H-3V-69H3V-64H8V-58H3V-53Z', GOLD, 3));

// Tegn et tema. art: motiver på 200 × 200 (ovn og ovn-aaben 200 × 296). view: eget udsnit til et motiv
async function render({ dir, art, view = {}, load, day, back, scene, emblem, frame, logo }) {
  const out = path.join(root, 'assets', dir);
  const only = process.argv[2] || ''; // tegn kun de billeder, hvis navn begynder sådan: print (de store udgaver) eller plade (pladen på skærmen)
  fs.mkdirSync(path.join(out, 'print'), { recursive: true });
  const jobs = [];
  const uri = f => `data:${f.endsWith('woff2') ? 'font/woff2' : 'image/webp'};base64,${fs.readFileSync(path.join(root, 'assets', f)).toString('base64')}`;
  const css = `@font-face{font-family:Juletitel;font-weight:700;src:url(${uri('juleknas-bold.woff2')})}body{margin:0}svg{display:block;stroke-linejoin:round;stroke-linecap:round}`;
  // Let ujævne streger og et skær af akvarel, så stilen ligner de andre tegninger
  const filter = (k, f = 1) => `<filter id="w" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="${.03 / f}" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${k}" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency="${.022 / f}" numOctaves="4" seed="8" result="m"/><feColorMatrix in="m" values="0 0 0 0 .2  0 0 0 0 .1  0 0 0 0 .05  1.3 0 0 0 -.58" result="t"/><feComposite in="t" in2="d" operator="in" result="tt"/><feMerge><feMergeNode in="d"/><feMergeNode in="tt"/></feMerge></filter>`;
  const shot = (name, w, h, vb, body, { k = 2.2, f = 1, bg = '' } = {}) => jobs.push({ name, w, h, html: `<style>${css}</style><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb}">${filter(k, f)}${bg}<g filter="url(#w)">${body}</g></svg>` });
  let no = 0;
  for (const [name, draw] of Object.entries(art)) {
    seed = 1000 + ++no * 77;
    if (name.startsWith('ovn')) shot(name, 400, 592, '0 0 200 296', draw());
    else shot(name, 400, 400, view[name] || '-6 -6 212 212', draw());
  }
  shot('adventslys', 130, 360, '-2 -2 104 288', load());
  // Felt 24 i kalenderen, 383 × 338. Tallet (x 107-275, y 97-247) og teksten (under y 262) skrives af siden selv
  const flag = (i, n) => { const a = i / n, x = 383 * a, y = 16 + 30 * 4 * a * (1 - a), w = 383 / n; return P(`M${x + 2} ${y}L${x + w - 2} ${16 + 30 * 4 * (a + 1 / n) * (1 - a - 1 / n)}L${x + w / 2} ${y + 34}Z`, day.flags[i % 3], 2.6); };
  const spark = (x, y, r) => S(`M${x} ${y - r}Q${x} ${y} ${x + r * .7} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r * .7} ${y}Q${x} ${y} ${x} ${y - r}Z`, '#f3cf7a');
  const dayBg = `<radialGradient id="dg"><stop offset="0" stop-color="${day.glow}"/><stop offset="1" stop-color="${day.bg}"/></radialGradient><rect x="-10" y="-10" width="403" height="358" fill="${day.bg}"/><ellipse cx="191" cy="172" rx="200" ry="150" fill="url(#dg)"/>`;
  shot('dag24', 766, 676, '0 0 383 338', L('M-4 14Q191 76 387 14', 3) + Array.from({ length: 11 }, (_, i) => flag(i, 11)).join('') + [[118, 92, 9], [268, 88, 11], [30, 96, 10], [352, 100, 9], [191, 256, 8], [100, 262, 7], [286, 262, 8]].map(a => spark(...a)).join('')
    + G('translate(6 132) scale(.48)', day.left()) + G('translate(284 132) scale(.47)', day.right()), { k: 1.6, bg: dayBg });
  shot('kort-bagside', 426, 705, '0 0 284 470', back());
  // Papiret har Juleknas' ramme malet på. Det forstørres, så kun det rene papir indenfor ses. Samme mål som i index.html
  const paper = G('translate(1485 1047.5) scale(1.15 1.235) translate(-1485 -1047.5)', `<image href="${uri('spilleplade-papir.webp')}" width="2970" height="2095" preserveAspectRatio="none"/>`);
  // Rammen er bredere end Juleknas' og trækkes ud mod kanten, så kortene ikke ligger på den. På skærmen trækkes den mere ud i højden end i print (boardPaperHTML i index.html), hvor printeren skal have sin margen
  const fr = G('translate(1485 1047.5) scale(1.03 1.085) translate(-1485 -1047.5)', frame());
  const H = Math.round(1400 * 209.5 / 297);
  // Titlen skrives af siden selv, så den følger sproget (se titleHTML i index.html)
  for (const [name, more] of [['scene', G('translate(2030 400) scale(1.74)', scene()) + G('translate(2440 1118) scale(1.6)', emblem())], ['bund', '']])
    shot('plade-' + name, 1400, H, '0 0 2970 2095', fr + more, { k: 7, f: 6, bg: name === 'scene' ? `<g opacity=".4">${paper}</g>` : paper }); // spillerens grundfarve ses gennem papiret (PAPER_OVER_COLOR i index.html)
  shot('spilleplade', 420, 462, '-22 -4 420 420', scene());
  shot('logo', 232, 232, '0 0 200 200', `<clipPath id="lg"><rect x="6" y="6" width="188" height="188" rx="42"/></clipPath><g clip-path="url(#lg)">${logo()}</g><rect x="6" y="6" width="188" height="188" rx="42" fill="none" stroke="${INK}" stroke-width="7"/>`);
  // Print: større udgaver af det, der fylder meget på papiret. Rammen er uden papir, så den også kan bruges i sort/hvid
  shot('print/spilleplade-kant', 2970, 2095, '0 0 2970 2095', frame(), { k: 7, f: 6 });
  shot('print/spilleplade', 1100, 1210, '-22 -25 420 462', scene());
  shot('print/spilleplade-hjerte', 600, 600, '-10 -10 220 220', emblem());
  shot('print/adventslys', 312, 864, '-2 -2 104 288', load());
  // Opskrifter og bestillinger har samme mønster i en anden farve og deres eget motiv i midten
  const medal = (tint, motif) => back() + `<rect width="284" height="470" fill="${tint}" style="mix-blend-mode:color"/>` + E(142, 235, 96, 96, GOLD, 4) + E(142, 235, 87, 87, CREAM, 3) + G('translate(70 163) scale(.72)', motif());
  shot('print/kort-bagside', 852, 1410, '0 0 284 470', back());
  shot('print/opskrift-bagside', 852, 1410, '0 0 284 470', medal('#a5473d', art.vaniljekranse));
  shot('print/bestilling-bagside', 852, 1410, '0 0 284 470', medal('#3d7380', art.hofleverandoer));
  jobs.splice(0, jobs.length, ...jobs.filter(j => j.name.startsWith(only)));
  // Alt er tegnet som SVG. Gem det som png, fire ad gangen
  const browser = await chromium.launch();
  await Promise.all([0, 1, 2, 3].map(async () => {
    const page = await browser.newPage();
    for (let j; (j = jobs.pop());) {
      await page.setViewportSize({ width: j.w, height: j.h });
      await page.setContent(j.html);
      await page.evaluate(() => document.fonts.load('700 50px Juletitel'));
      await page.screenshot({ path: path.join(out, j.name + '.png'), omitBackground: true });
    }
  }));
  await browser.close();
}

// Ramme om spillepladen (2970 × 2095): fliser i to farver med hver sin liste af motiver og fire hoveder i hjørnerne.
// Et motiv får flisens midte og nummer. Hjørnerne sidder lidt inde, så hovederne ikke bliver skåret af på skærmen
function ramme({ a, b, motivA, motivB, hoveder, kant = b }) {
  const [x, y, fw, h] = [56, 56, 2858, 1983], t = 138, m = t / 2 + 22;
  const tiles = (x0, y0, len, side, o) => { const n = Math.round(len / 168); return Array.from({ length: n }, (_, i) => { const l = len / n, px = side ? x0 : x0 + i * l, py = side ? y0 + i * l : y0, tw = side ? t : l, th = side ? l : t, odd = (i + o) % 2, list = odd ? motivA : motivB;
    return `<rect x="${px.toFixed(1)}" y="${py.toFixed(1)}" width="${tw.toFixed(1)}" height="${th.toFixed(1)}" rx="10" fill="${shade(odd ? a : b, rnd() * .13)}" stroke="${INK}" stroke-width="5"/>` + S(`M${px + 12} ${py + 11}H${px + tw - 12}V${py + 19}H${px + 12}Z`, WHITE, .28) + list[(i >> 1) % list.length](px + tw / 2, py + th / 2, i); }).join(''); };
  return tiles(x, y, fw, false, 0) + tiles(x, y + h - t, fw, false, 1) + tiles(x, y + t, h - 2 * t, true, 1) + tiles(x + fw - t, y + t, h - 2 * t, true, 0)
    + `<rect x="${x + t}" y="${y + t}" width="${fw - 2 * t}" height="${h - 2 * t}" fill="none" stroke="${INK}" stroke-width="6"/><rect x="${x + t + 14}" y="${y + t + 14}" width="${fw - 2 * t - 28}" height="${h - 2 * t - 28}" fill="none" stroke="${kant}" stroke-width="5"/>`
    + [[x + m, y + m], [x + fw - m, y + m], [x + m, y + h - m], [x + fw - m, y + h - m]].map(([cx, cy], i) => dot(cx, cy, 76, CREAM, 6) + G(`translate(${cx} ${cy + 2})`, hoveder[i]())).join('');
}
// Kortbagside (284 × 470): svagt mønster, kant og en medalje i midten, hvor midt() tegnes i en cirkel med centrum (142, 235) og radius 85
const bagside = ({ bund, kant, monster, himmel, midt }) => `<rect width="284" height="470" fill="${bund}"/>` + Array.from({ length: 40 }, (_, i) => `<g opacity=".3">${monster((i % 5) * 64 + (Math.floor(i / 5) % 2 ? 32 : 0), Math.floor(i / 5) * 64 + 24, i)}</g>`).join('') + `<rect x="9" y="9" width="266" height="452" rx="16" fill="none" stroke="${kant}" stroke-width="5"/>` + E(142, 235, 96, 96, GOLD, 4) + E(142, 235, 87, 87, himmel, 3) + clip('M142 150A85 85 0 1 1 141.9 150Z', midt());
// Felt til en række: farvet bund med afrundede hjørner (200 × 200)
const panel = (bg, d) => R(8, 8, 184, 184, bg, 4.6, 10) + clip('M18 10H182A8 8 0 0 1 190 18V182A8 8 0 0 1 182 190H18A8 8 0 0 1 10 182V18A8 8 0 0 1 18 10Z', d) + R(8, 8, 184, 184, 'none', 4.6, 10);
// Vimpler på tværs af et felt på 200
const vimpler = (y, farver) => L(`M-4 ${y}Q100 ${y + 38} 204 ${y}`, 3) + [[22, 10], [55, 20], [88, 24], [121, 23], [154, 18], [184, 8]].map(([a, b], i) => P(`M${a - 11} ${y + b}H${a + 11}L${a} ${y + b + 21}Z`, farver[i % farver.length], 2.6)).join('');

module.exports = { INK, RED, TILE, GREEN, GOLD, CREAM, WOOD, DARKWOOD, SKIN, GREY, BLUE, COPPER, WHITE, LIME, rnd, mix, shade, P, L, S, R, E, G, clip, box, wall, roof, rect, win, door, chimney, granite, grass, tree, brick, trowel, bucket, snow, arrow, hand, lock, w, dot, txt, star, spark, cloud, HAIR, glad, face, crown, ramme, bagside, panel, vimpler, render };
