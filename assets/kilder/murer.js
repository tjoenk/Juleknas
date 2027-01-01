// Tegner billederne til temaet Murermester: assets/murer/*.png, som murer.py laver om til webp.
// Kør fra projektets mappe: node assets/kilder/murer.js && python3 assets/kilder/murer.py (kræver Playwright og Pillow)
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const root = path.join(__dirname, '../..'), out = path.join(root, 'assets/murer');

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

// Hoveder. 0,0 er midt i ansigtet, cirka 60 højt
const fuskerHead = (look = 1) => E(-25, 2, 6, 9, SKIN) + P('M-24 -14C-26 20 -14 31 2 31C18 31 27 18 25 -14Z', SKIN)
  + S('M-20 6C-20 22 -10 28 2 28C12 28 20 22 21 8C14 14 -12 14 -20 6Z', '#8c6a58', .45)
  + E(-8, -3, 6.5, 6, WHITE, 2.2) + E(11, -3, 6.5, 6, WHITE, 2.2) + `<circle cx="${-8 + look * 3}" cy="-2" r="2.7" fill="${INK}"/><circle cx="${11 + look * 3}" cy="-2" r="2.7" fill="${INK}"/>`
  + L('M-17 -13L-2 -8M20 -13L6 -8', 4.2) + P('M2 -2C9 2 12 9 6 11C0 12 -3 10 -2 7Z', '#e58f6a', 2.4)
  + P('M3 13C-4 9 -14 12 -20 19C-12 21 -4 20 3 17C10 20 17 20 23 17C18 11 10 9 3 13Z', '#3a2619', 2) + L('M-4 23Q8 28 15 21', 2.4)
  + P('M-31 -12C-36 -36 -10 -44 8 -40C26 -37 34 -26 29 -15C12 -22 -10 -21 -31 -12Z', '#8a6b47') + P('M-4 -18C10 -24 30 -20 41 -9C28 -12 12 -12 -2 -10Z', '#6d5235') + L('M-18 -33l6 15M2 -39l1 18M20 -34l-3 13M-27 -24q28 -10 54 -2', 1.3, '#5a4128');
const mesterHead = () => E(-25, 0, 6, 9, SKIN) + E(25, 0, 6, 9, SKIN) + P('M-24 -16C-26 18 -14 26 0 26C14 26 26 18 24 -16Z', SKIN)
  + P('M-25 2C-30 26 -18 46 0 50C18 46 30 26 25 2C18 12 10 8 0 9C-10 8 -18 12 -25 2Z', '#f4f0e8') + L('M-14 22q2 12 8 18M14 22q-2 12 -8 18M0 30v14', 1.6, '#b9b0a2')
  + S('M-22 6q6 4 9 -1M22 6q-6 4 -9 -1', '#e58f6a', .6) + P('M0 -4C7 0 7 9 0 9C-7 9 -7 0 0 -4Z', '#e58f6a', 2.2) + P('M0 10C-8 7 -16 11 -19 17C-10 20 -4 18 0 15C4 18 10 20 19 17C16 11 8 7 0 10Z', WHITE, 2) + L('M-5 21Q0 25 5 21', 2.4)
  + `<circle cx="-10" cy="-5" r="8" fill="#eef6f8" stroke="${INK}" stroke-width="2.4"/><circle cx="10" cy="-5" r="8" fill="#eef6f8" stroke="${INK}" stroke-width="2.4"/><circle cx="-10" cy="-5" r="2.6" fill="${INK}"/><circle cx="10" cy="-5" r="2.6" fill="${INK}"/>` + L('M-2 -6q2 -2 4 0', 2) + L('M-17 -16q7 -4 12 0M17 -16q-7 -4 -12 0', 3.4, '#cfc8bb')
  + P('M-29 -17C-27 -46 27 -46 29 -17C10 -23 -10 -23 -29 -17Z', '#f3ead8') + P('M-33 -14C-12 -25 12 -25 33 -14C30 -9 -30 -9 -33 -14Z', '#d8cbb0');

const wagon = (x, y, k, load) => G(`translate(${x} ${y}) scale(${k})`, load + P('M-42 0H42L36 20H-36Z', WOOD) + L('M-38 10H38', 1.8) + L('M42 6L60 -2', 5) + [-24, 24].map(a => `<circle cx="${a}" cy="26" r="14" fill="${DARKWOOD}" stroke="${INK}" stroke-width="3"/><circle cx="${a}" cy="26" r="9" fill="${CREAM}" stroke="${INK}" stroke-width="2"/>` + L(`M${a - 9} 26h18M${a} 17v18M${a - 6} 20l12 12M${a + 6} 20l-12 12`, 1.8) + `<circle cx="${a}" cy="26" r="3" fill="${INK}"/>`).join(''));
const house = (x, y, k = 1) => G(`translate(${x} ${y}) scale(${k})`, chimney(-4, -52, 9, 14) + rect(-28, -24, 56, 24, 8, 4) + roof('M-33 -22L-20 -44H20L33 -22Z', [-34, -46, 68, 26], 6) + win(-22, -18, 9, 11) + win(13, -18, 9, 11) + door(-5, -17, 10, 17));

const ART = {
  mel: () => brick(28, 170) + brick(86, 176) + brick(50, 148) + brick(106, 153) + brick(20, 126) + brick(78, 131) + brick(58, 104) + G('rotate(-16 120 90)', brick(98, 100)),
  sukker: () => P('M112 66C104 54 110 42 122 46C132 40 148 40 156 47C168 44 172 56 164 66C186 92 190 140 180 168C160 178 116 178 98 168C90 138 92 90 112 66Z', '#d9b482') + S('M108 92C102 116 102 146 108 166C116 170 122 171 126 171C116 146 116 112 124 76Z', '#f2dcb4', .7) + L('M110 67C126 74 150 74 165 67', 5, '#6a4a2a') + L('M126 102l12 -14l12 14v24h-24ZM138 126v-12', 3, '#6a4a2a')
    + P('M8 172C26 152 34 122 52 110C62 100 76 104 84 116C100 130 112 152 126 172C92 184 40 184 8 172Z', WHITE) + S('M30 164C44 146 50 126 62 116C64 136 58 156 60 172C48 172 38 170 30 164Z', '#d8d2c5', .55) + L('M70 130q4 8 2 14M88 148q6 6 6 14M40 156q6 -8 8 -14', 1.8, '#a79d8c') + trowel(66, 138, .88, -28),
  smoer: () => { // vingetegl: en stak af svungne sten
    const t = (x, y) => { const c = shade(TILE, rnd() * .24 - .12); return G(`translate(${x} ${y})`, P('M0 0C10 -16 26 -18 38 -6C46 2 54 2 62 -6L86 -32C78 -24 70 -24 62 -32C50 -44 34 -42 24 -26Z', shade(c, .12)) + P('M0 0C10 -16 26 -18 38 -6C46 2 54 2 62 -6V4C54 12 46 12 38 4C26 -8 10 -6 0 10Z', shade(c, -.25)) + L('M14 -12L36 -38', 2, shade(c, .4))); };
    return [0, 1, 2, 3, 4].map(i => t(14 + i * 2, 166 - i * 17)).join('') + [0, 1, 2].map(i => t(92 + i * 2, 172 - i * 17)).join('') + G('rotate(-9 100 80)', t(66, 82));
  },
  mandler: () => { // bjælker med endetræ
    const beam = (x, y, l = 128) => { const c = shade(WOOD, rnd() * .24 - .1); return G(`translate(${x} ${y})`, P(`M0 0L${l * .8} ${-l * .36}V${-l * .36 - 24}L0 -24Z`, c) + P(`M0 -24L${l * .8} ${-l * .36 - 24}L${l * .8 - 22} ${-l * .36 - 33}L-22 -33Z`, shade(c, .3)) + P('M0 0V-24L-22 -33V-9Z', shade(c, .12)) + L('M-4 -9q-7 -6 -14 -9M-4 -15q-7 -5 -14 -9', 1.6, '#7b4c22') + L(`M12 -12L${l * .5} ${-l * .225 - 12}M30 -24L${l * .7} ${-l * .315 - 10}`, 1.6, '#7b4c22')); };
    return beam(38, 176) + beam(76, 180) + beam(56, 148) + beam(94, 152) + beam(76, 120);
  },
  krydderi: () => { // granitblokke med kløvemærker
    const b = (x, y, w, h, c) => P(`M${x} ${y}v${-h}h${w}v${h}Z`, c) + P(`M${x} ${y - h}l16 -14h${w}l-16 14Z`, shade(c, .3)) + P(`M${x + w} ${y}v${-h}l16 -14v${h}Z`, shade(c, -.25)) + Array.from({ length: 26 }, () => `<circle cx="${x + 5 + rnd() * (w - 10)}" cy="${y - 5 - rnd() * (h - 10)}" r="${.8 + rnd() * 1.5}" fill="${rnd() > .5 ? '#4c4f52' : '#e9eaea'}"/>`).join('') + L(`M${x + w * .25} ${y - h}v9M${x + w * .5} ${y - h}v9M${x + w * .75} ${y - h}v9`, 3);
    return b(16, 172, 76, 44, '#9b9ea0') + b(100, 176, 68, 46, '#a99b95') + b(50, 124, 82, 44, '#8f979c') + G('translate(150 104) rotate(30)', R(-4, -44, 8, 62, WOOD, 3, 3) + P('M-18 -54H18L21 -38H-21Z', '#6b7276'));
  },
  aeg: () => E(100, 158, 68, 18, '#8d4a22') + P('M30 76C22 120 26 150 46 166C72 180 128 180 154 166C174 150 178 120 170 76Z', COPPER) + S('M42 84C36 120 40 146 56 160C66 166 76 168 82 169C66 144 62 114 66 86Z', '#f5b985', .75) + S('M150 88C158 120 154 148 140 166C158 156 168 132 164 86Z', '#7c3a18', .5)
    + L('M27 108C60 124 140 124 173 108', 3) + E(100, 74, 74, 22, '#e39a5c', 4) + E(100, 75, 62, 15, '#fbf6e8', 3) + S('M52 74C70 62 120 62 140 68C120 70 80 72 52 74Z', '#ffffff', .9) + [44, 72, 100, 128, 156].map(x => `<circle cx="${x}" cy="${110 + 9 * (1 - ((x - 100) / 60) ** 2)}" r="3" fill="#f5c594" stroke="${INK}" stroke-width="1.6"/>`).join('')
    + L('M26 84C2 84 4 124 28 122M174 84C198 84 196 124 172 122', 9) + L('M26 84C2 84 4 124 28 122M174 84C198 84 196 124 172 122', 4, GOLD) + L('M128 70L160 20', 8) + L('M128 70L160 20', 4, WOOD) + S('M78 40q-8 -10 0 -18t0 -16M104 38q-8 -10 0 -18t0 -16', 'none') + L('M78 50q-9 -10 0 -19t0 -17M104 48q-9 -10 0 -19t0 -17', 3.4, '#cfc8bb'),

  pebernoedder: () => grass(14, 186, 176) + wall('M42 92V164C60 184 140 184 158 164V92Z', [40, 90, 120, 92], 20, 10) + S('M134 100V180C150 176 158 168 158 164V92Z', '#4a170d', .3) + S('M46 100V166C50 170 56 172 62 174V104Z', '#ffd9b8', .28)
    + E(100, 90, 66, 22, GREY, 4) + E(100, 88, 50, 14, '#2c3a44', 3) + S('M58 92C76 102 124 102 142 92C130 98 74 98 58 92Z', '#7fa5b8', .7) + L('M44 84l9 4M62 73l6 6M100 67v6M138 73l-6 6M156 84l-9 4M60 106l6 -6M100 111v-7M140 106l-6 -6', 2)
    + L('M44 88V34C44 8 156 8 156 34V88', 9) + L('M44 88V34C44 8 156 8 156 34V88', 4, '#5d6468') + L('M100 15V48', 3.4, '#6a4a2a') + `<circle cx="100" cy="18" r="8" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>` + G('translate(100 84) scale(.44)', bucket(0, 0, 1, false)),
  finskbroed: () => grass(4, 196, 168) + tree(18, 166, .8)
    + rect(118, 106, 72, 60, 12, 5.5) + roof('M112 108L126 74H184L196 108Z', [110, 72, 90, 38]) + P('M138 166V128Q155 116 172 128V166Z', GREEN) + L('M155 121V166M141 132l12 30M169 132l-12 30', 2)
    + chimney(66, 46, 15, 28) + rect(22, 110, 108, 56, 12, 5.5) + roof('M14 112L34 66H116L138 112Z', [12, 64, 128, 50]) + P('M64 88L76 76L88 88V100H64Z', WHITE, 2.4) + win(69, 87, 14, 11, 2, 2) + S(box(22, 112, 108, 4), '#f4ead6')
    + win(30, 124, 17, 24) + win(53, 124, 17, 24) + door(78, 122, 18, 44) + win(104, 124, 17, 24) + granite(20, 160, 56, 8, 0, 2) + granite(98, 160, 34, 8, 0, 2) + granite(74, 163, 26, 7),
  vaniljekranse: () => grass(2, 198, 174) + rect(150, 20, 20, 120, 10, 5) + R(146, 14, 28, 9, '#8d3120', 2.6) + S('M156 8q-10 -8 2 -14', 'none') + L('M160 9q-8 -6 2 -12', 4, '#bdb6ab')
    + rect(112, 104, 78, 68, 12, 5.5) + roof('M106 106L118 80H184L196 106Z', [104, 78, 94, 30]) + P('M122 172V134Q136 122 150 134V172Z', WHITE, 2.4) + P('M126 172V136Q136 128 146 136V172Z', '#55707f', 1.6) + L('M136 131V172M126 146H146M126 158H146', 2, WHITE) + P('M158 156V134Q169 124 180 134V156Z', '#55707f', 2.4) + L('M169 129V156M158 144H180', 2, WHITE)
    + wall('M14 172V84L64 30L114 84V172Z', [12, 28, 104, 146], 12, 5.5) + L('M8 88L64 28L120 88', 9) + L('M8 88L64 28L120 88', 4.6, TILE) + P('M40 82V70L64 46L88 70V82Z', '#f6efdf', 2.4) + `<circle cx="64" cy="67" r="9" fill="${COPPER}" stroke="${INK}" stroke-width="2.4"/>`
    + [26, 54, 82].map(x => P(`M${x} 124V102Q${x + 10} 92 ${x + 20} 102V124Z`, '#55707f', 2.4) + L(`M${x + 10} 97V124M${x} 112H${x + 20}`, 2, WHITE)).join('') + win(24, 138, 18, 22) + win(86, 138, 18, 22) + door(52, 134, 24, 38) + granite(12, 164, 38, 9, 0, 2) + granite(78, 164, 38, 9, 0, 2)
    + [102, 118].map(x => P(`M${x} 182V160L${x + 4} 154V148H${x + 10}V154L${x + 14} 160V182Z`, '#c5cbce', 2.4) + L(`M${x} 164h14`, 1.8)).join(''),
  brunkager: () => grass(0, 200, 172) + tree(12, 168, .95) + tree(189, 168, .95) + chimney(56, 32, 14, 30) + chimney(130, 32, 14, 30)
    + rect(22, 96, 156, 70, 12, 5.5) + roof('M12 98L42 48H158L188 98Z', [10, 46, 180, 54]) + S(box(22, 98, 156, 5), '#f4ead6')
    + wall('M76 166V76L100 54L124 76V166Z', [74, 52, 52, 116], 12, 5.5) + L('M70 80L100 50L130 80', 8) + L('M70 80L100 50L130 80', 4, TILE) + win(93, 74, 14, 20) + S(box(77, 101, 46, 4), '#f4ead6')
    + [30, 52, 132, 154].map(x => win(x, 112, 16, 28)).join('') + win(79, 114, 8, 24, 1, 3) + win(113, 114, 8, 24, 1, 3) + P('M90 156V118Q100 108 110 118V156Z', GREEN, 2.6) + L('M100 113V156M90 124H110', 2) + granite(20, 156, 66, 11, 0, 2) + granite(114, 156, 66, 11, 0, 2) + granite(84, 156, 32, 8) + granite(78, 163, 44, 9),

  'ovn': () => scaffold(true), 'ovn-aaben': () => scaffold(false),
  ur: () => bucket(100, 190, 2.04),
  'bedstes-hjaelp': () => P('M28 196C26 142 58 124 100 124C142 124 174 142 172 196Z', '#f1ead9') + L('M100 150V196M76 130L100 156L124 130', 2.8) + `<circle cx="107" cy="168" r="2.6" fill="${INK}"/><circle cx="107" cy="182" r="2.6" fill="${INK}"/>` + G('translate(100 80) scale(1.35)', mesterHead()) + trowel(36, 84, .95, 196) + hand(39, 158, 12, 1.25) + P('M176 196V120L160 126V196Z', GOLD, 2.6) + L('M162 138h7M162 150h10M162 162h7M162 174h10', 1.8) + hand(166, 166, -8, 1.25),
  varmluft: () => Array.from({ length: 12 }, (_, i) => G(`translate(76 72) rotate(${i * 30})`, P('M-7 -46L0 -68L7 -46Z', '#f2b33c', 2.6))).join('') + `<circle cx="76" cy="72" r="40" fill="#ffd257" stroke="${INK}" stroke-width="4"/>` + S('M46 62C50 46 66 38 82 40C68 46 58 56 54 72Z', '#fff3c0', .9) + L('M62 66q5 -6 10 0M84 66q5 -6 10 0M62 82Q77 98 94 82', 3.4) + E(57, 80, 5, 3.4, '#f09a5a', 0) + E(98, 80, 5, 3.4, '#f09a5a', 0)
    + L('M98 128H168C186 128 186 104 170 106M112 144H186M94 160H150C166 160 166 180 152 178', 9) + L('M98 128H168C186 128 186 104 170 106M112 144H186M94 160H150C166 160 166 180 152 178', 4.6, '#a9d3e8') + rect(16, 138, 72, 46, 22, 11.5),
  'turbo-bagning': () => L('M12 64H46M6 92H36M14 120H42', 6, '#b9b0a2') + G('translate(104 92) rotate(0)', trowel(-34, 78, 1.35, 42)) + G('translate(96 92) rotate(-42)', R(-6, -40, 12, 124, WOOD, 3.4, 5) + P('M-30 -62H20C30 -62 34 -50 34 -40H-30Z', '#6b7276') + S('M-26 -58H18V-54H-26Z', '#c9cdd0', .8)) + E(152, 160, 20, 9, GOLD) + E(152, 153, 20, 9, '#f2c766') + E(152, 146, 20, 9, GOLD) + E(152, 139, 20, 9, '#f2c766') + L('M146 139h12', 2.6),
  'doeren-er-lukket': () => granite(6, 34, 30, 152) + granite(164, 34, 30, 152) + P('M2 36L21 18L40 36Z', GREY) + P('M160 36L179 18L198 36Z', GREY) + P('M38 60Q100 24 162 60V184H38Z', GREEN) + L('M58 50V184M79 43V184M100 41V184M121 43V184M142 50V184', 2.4) + P('M38 78H162V92H38Z', WOOD) + P('M38 150H162V164H38Z', WOOD) + `<g fill="${INK}"><circle cx="48" cy="85" r="2.6"/><circle cx="152" cy="85" r="2.6"/><circle cx="48" cy="157" r="2.6"/><circle cx="152" cy="157" r="2.6"/></g>`
    + L('M82 112V98C82 72 118 72 118 98V112', 13) + L('M82 112V98C82 72 118 72 118 98V112', 7, '#b9c0c4') + R(68, 108, 64, 50, GOLD, 4, 8) + S('M73 114h12v38h-12Z', '#f7d98d', .8) + `<circle cx="100" cy="128" r="7" fill="${INK}"/>` + L('M100 130V144', 6),
  risengroed: () => P('M60 76L66 168C76 180 116 180 126 168L132 76Z', BLUE, 4) + S('M68 84L74 164C78 168 82 170 86 170L82 84Z', '#a5c6da', .7) + E(96, 74, 37, 11, '#3a586e', 4) + P('M62 70C66 54 126 54 130 70C118 78 74 78 62 70Z', BLUE, 3.4) + `<circle cx="96" cy="52" r="6" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>` + P('M62 92L26 70L20 82L63 126Z', BLUE, 3.4) + L('M131 88C166 80 166 148 128 146', 11) + L('M131 88C166 80 166 148 128 146', 5.4, BLUE) + S(box(72, 106, 50, 8), WHITE, .9)
    + P('M138 142H190L184 182H144Z', WHITE) + L('M189 150C204 148 202 172 186 170', 4.4) + E(164, 142, 26, 7, '#5a3216') + L('M34 56q-8 -9 0 -17t0 -15M158 128q-8 -9 0 -17t0 -15M174 126q-8 -9 0 -17', 4, '#bdb6ab') + P('M8 184H62V172H8Z', WOOD, 2.6) + P('M14 172C16 158 54 158 56 172Z', '#d9984f', 2.6) + L('M26 163l4 6M38 162l4 6', 2),
  pakkeleg: () => P('M52 88H152V160H52Z', WOOD, 4) + L('M52 112H152M52 136H152M70 88V160M134 88V160', 2.6) + brick(64, 90, .9) + brick(98, 92, .9) + G('translate(82 72)', brick(0, 0, .9)) + P('M52 88H152V100H52Z', shade(WOOD, .2)) + hand(48, 134, 90, 1.5) + P('M30 120L4 108V166L32 150Z', GREEN) + hand(156, 128, -90, 1.5) + P('M174 114L198 102V162L172 146Z', '#8a4a3a') + arrow('M158 184C120 198 84 196 54 184', 'M34 176L62 168L56 198Z', GOLD),
  hofleverandoer: () => P('M70 120L48 192L74 180L90 196L104 130Z', '#9e2a2b') + P('M130 120L152 192L126 180L110 196L96 130Z', '#9e2a2b') + Array.from({ length: 16 }, (_, i) => G(`translate(100 84) rotate(${i * 22.5})`, P('M-15 -60Q0 -84 15 -60Z', '#b5332f', 2.6))).join('') + `<circle cx="100" cy="84" r="62" fill="${GOLD}" stroke="${INK}" stroke-width="4"/><circle cx="100" cy="84" r="51" fill="#f4cf78" stroke="${INK}" stroke-width="2.4"/>` + house(100, 114, 1.25),

  'nissen-stjaeler': () => P('M62 148L40 176L22 182L26 192L58 192L86 158Z', '#6d5235') + P('M96 148L112 172L106 190L144 190L142 180L128 174L122 142Z', '#6d5235') + P('M16 194C16 180 34 180 46 184L60 194Z', '#2c2220') + P('M104 194V182C118 180 144 182 148 194Z', '#2c2220') + P('M58 92C40 108 42 148 60 160C84 168 120 160 128 146L126 92Z', BLUE) + L('M64 120C80 128 100 128 126 118', 2.2) + P('M62 92C78 104 104 104 120 90L114 78H70Z', '#b5332f') + G('translate(86 50) scale(1.15)', fuskerHead())
    + brick(104, 146, .92) + brick(118, 130, .92) + brick(104, 115, .92) + brick(120, 100, .92) + P('M60 104C46 122 70 144 104 146L108 132C90 128 80 120 82 106Z', shade(BLUE, .14)) + hand(110, 140, 80, 1.1) + L('M14 96h22M8 116h24M16 136h18', 5, '#b9b0a2'),
  'nissen-aabner-ovnen': () => bucket(146, 184, 1.12) + P('M20 194C14 142 34 116 64 116C94 116 110 142 106 194Z', BLUE) + P('M40 118C54 130 76 130 88 116L82 104H46Z', '#b5332f') + G('translate(64 76) scale(1.2)', fuskerHead()) + P('M96 138L128 92L142 102L112 160Z', shade(BLUE, .14)) + P('M128 60L172 46L182 78L140 94Z', '#7d8a90') + L('M134 62C120 36 160 20 170 46', 5) + P('M174 50L190 52L182 74Z', '#7d8a90') + hand(134, 90, -40, 1.1) + S('M182 66C192 84 180 104 168 118H152C168 100 176 84 178 68Z', '#7cb8d8', .95) + L('M184 66C194 86 182 104 170 118M178 70C176 86 166 102 152 116', 2.4),
  'rod-i-opskriften': () => brick(22, 92, 1.25) + G('translate(102 176) scale(1.05)', P('M0 0C10 -16 26 -18 38 -6C46 2 54 2 62 -6L86 -32C78 -24 70 -24 62 -32C50 -44 34 -42 24 -26Z', TILE) + P('M0 0C10 -16 26 -18 38 -6C46 2 54 2 62 -6V4C54 12 46 12 38 4C26 -8 10 -6 0 10Z', shade(TILE, -.25))) + arrow('M106 46C148 42 162 70 160 98', 'M160 124L142 94L178 94Z', '#9e2a2b') + arrow('M90 166C48 168 38 142 40 130', 'M40 106L22 134L58 134Z', GREEN),
  'lommetyv-nissen': () => P('M14 196C12 142 40 122 76 122C112 122 136 142 134 196Z', BLUE) + P('M50 124C64 136 90 136 104 122L98 108H56Z', '#b5332f') + G('translate(76 76) scale(1.4)', fuskerHead(-1)) + P('M108 196L120 132L140 138L136 196Z', shade(BLUE, .14)) + G('translate(160 96) rotate(14)', R(-24, -38, 48, 74, CREAM, 3.4, 5) + R(-18, -32, 36, 62, '#8f3322', 2, 3) + trowel(0, 22, .5, 0)) + hand(136, 134, 20, 1.35) + L('M168 30l10 -10M180 44l14 -4M154 24l2 -14', 4, GOLD),
  'braendt-paa': () => rect(20, 70, 160, 112, 32, 16, RED, 4) + P('M104 68L92 94L110 112L90 138L106 158L96 184L116 184L124 158L108 138L128 112L112 94L120 68Z', '#2c2220', 2.6) + L('M92 94L66 100L54 118M110 112L140 120L152 142M90 138L62 150', 3.4) + P('M16 72C22 54 44 62 54 52C70 40 86 58 100 52C120 42 134 60 148 52C168 48 184 58 184 72L176 88L168 74L158 96L148 76L134 86L124 74H78L70 92L60 76L46 98L38 76L28 86Z', '#eaf5fa') + snow(44, 26, 18) + snow(108, 24, 22, 3.6) + snow(162, 30, 16),
  'spraengt-sikring': () => granite(6, 178, 188, 12) + G('rotate(-24 60 180)', R(28, 30, 9, 150, WOOD) + R(100, 30, 9, 150, WOOD) + R(14, 66, 110, 9, DARKWOOD) + R(14, 124, 110, 9, DARKWOOD) + L('M34 128L104 74', 6) + L('M34 128L104 74', 2.6, WOOD)) + G('rotate(38 150 150)', R(96, 92, 96, 10, WOOD) + R(112, 58, 9, 100, WOOD)) + brick(112, 180, .8) + brick(152, 184, .7) + G('rotate(30 90 168)', brick(66, 176, .8)) + P('M100 20L109 42L132 32L122 54L146 62L122 72L130 92L108 82L98 104L90 80L68 88L78 66L56 56L80 50L72 28L92 42Z', '#ffd257') + L('M100 46V66', 7) + `<circle cx="100" cy="77" r="4" fill="${INK}"/>`,
  'klistrede-sider': () => R(38, 92, 12, 98, DARKWOOD) + R(150, 92, 12, 98, DARKWOOD) + [64, 132].map(y => clip(box(12, y, 176, 28), S(box(12, y, 176, 28), WHITE) + Array.from({ length: 8 }, (_, i) => S(`M${i * 34 - 20} ${y + 28}l20 -28h17l-20 28Z`, '#b5332f')).join('')) + `<path d="${box(12, y, 176, 28)}" fill="none" stroke="${INK}" stroke-width="3.6"/>`).join('') + P('M78 20H122L152 50V94L122 124H78L48 94V50Z', '#c7302b', 4) + P('M78 27H122L145 52V91L120 117H80L55 91V52Z', '#c7302b', 1.6) + P('M80 104V72C74 64 78 56 84 62V46C84 38 92 38 92 46V40C92 32 101 32 101 40V46C102 38 111 40 110 48V54C112 46 120 48 119 56V84C118 100 110 106 104 108H88C84 108 80 106 80 104Z', SKIN, 3) + L('M92 46V66M101 46V66M110 54V68', 2.4),
  'forvekslede-plader': () => wagon(66, 46, .88, [0, 1, 2].map(i => brick(-32 + i * 14, -1 - (i % 2) * 12, .62)).join('') + brick(-14, -24, .62)) + wagon(122, 138, .88, P('M-34 0L-30 -14H30L34 0Z', shade(WOOD, .2)) + P('M-30 -14L-24 -27H24L30 -14Z', shade(WOOD, .1)) + L('M-20 0v-26M0 0v-26M20 0v-26', 2)) + arrow('M138 46C172 50 176 78 166 92', 'M158 114L150 84L182 92Z', '#9e2a2b') + arrow('M56 160C22 156 18 126 28 112', 'M36 90L14 110L46 120Z', GREEN),
  banner: null,
  adventslys: () => '' // tegnes for sig i høj størrelse
};
// Stillads foran en mur (200 × 296). Med frisk mørtel i midten er der plads til 1–6 spande
function scaffold(wet) {
  const plank = y => R(12, y, 176, 10, WOOD, 3.4) + L(`M20 ${y + 5}H92M108 ${y + 4}H176`, 1.4, '#7b4c22');
  return granite(28, 268, 144, 16) + (wet ? rect(34, 62, 132, 206, 22, 11) + S('M58 84C90 76 116 80 142 84C150 120 146 190 144 236C116 246 84 244 56 236C50 190 52 120 58 84Z', '#f3ecdc', .96) + L('M58 84C90 76 116 80 142 84C150 120 146 190 144 236C116 246 84 244 56 236C50 190 52 120 58 84Z', 2, '#b8ab94')
      : rect(34, 112, 132, 156, 22, 11) + roof('M22 116L54 56H146L178 116Z', [20, 54, 160, 64], 13) + win(48, 140, 30, 48) + win(122, 140, 30, 48) + P('M84 268V176Q100 160 116 176V268Z', GREEN) + L('M100 168V268', 2.4) + L('M100 56V14', 6) + L('M100 56V14', 2.6, WOOD)
        + P('M100 12C122 12 126 40 100 40C74 40 78 12 100 12ZM100 20C88 20 88 32 100 32C112 32 112 20 100 20Z', '#5f8a4e').replace('/>', ' fill-rule="evenodd"/>') + `<g fill="#c7302b" stroke="${INK}" stroke-width="1.6"><circle cx="82" cy="24" r="4"/><circle cx="118" cy="24" r="4"/><circle cx="100" cy="38" r="4"/></g>`)
    + [16, 176].map(x => R(x, wet ? 22 : 92, 9, wet ? 262 : 192, DARKWOOD, 3.4, 2)).join('') + (wet ? plank(50) + L('M25 62L54 92M176 62L146 92', 5) + L('M25 62L54 92M176 62L146 92', 2.2, WOOD) : '') + plank(250);
}
const load = () => L('M50 0V70', 5) + L('M50 0V70', 2, '#b08a52') + P('M50 66C64 68 64 88 50 90C42 90 40 84 42 80', 'none', 5) + L('M50 88L14 150M50 88L86 150', 4) + [0, 1, 2, 3, 4].map(r => [0, 1].map(c => R(12 + c * 39 - (r % 2 ? 4 : 0), 150 + r * 17, 39, 17, shade(RED, rnd() * .3 - .15), 3)).join('')).join('') + R(4, 236, 92, 12, WOOD, 3.4) + L('M8 242H90', 1.4, '#7b4c22');

// Mesteren foran landsbyen, til højre på spillepladen (629 × 692)
const scene = () => S('M10 330C60 250 160 220 230 250C300 210 380 250 380 350C330 420 80 430 10 330Z', '#dfe5cf', .8) + G('translate(-18 92) scale(1.02)', ART.vaniljekranse()) + G('translate(186 110) scale(1.02)', ART.brunkager()) + G('translate(112 190) scale(1.1)', ART['bedstes-hjaelp']()) + G('translate(8 250) scale(.72)', ART.mel()) + G('translate(268 250) scale(.72)', ART.krydderi());
const emblem = () => trowel(38, 176, 1.5, 45) + trowel(162, 176, 1.5, -45) + R(20, 88, 160, 17, GOLD, 3.4, 3) + L(Array.from({ length: 15 }, (_, i) => `M${30 + i * 10} 88v${i % 5 === 2 ? 10 : 6}`).join(''), 2);
// Muret ramme om spilleplade, kalender og scoreboard (2970 × 2095)
function frame() {
  const o = [56, 56, 2858, 1983], t = 138, [x, y, w, h] = o, hole = `M${x} ${y}h${w}v${h}h${-w}ZM${x + t} ${y + t}v${h - 2 * t}h${w - 2 * t}v${-(h - 2 * t)}Z`;
  let s = S(box(...o), '#e2c8ab');
  const run = (x0, y0, len, rows, vertical) => { for (let r = 0; r < rows; r++) for (let c = -1; c * 110 < len; c++) { const a = c * 110 + (r % 2 ? 55 : 0) + 3, b = r * 46 + 3; s += S(vertical ? box(x0 + b, y0 + a, 40, 104) : box(x0 + a, y0 + b, 104, 40), shade('#a8442d', rnd() * .32 - .2)); } };
  run(x, y, w, 3); run(x, y + h - t, w, 3); run(x, y, h, 3, true); run(x + w - t, y, h, 3, true);
  return clip(hole, s).replace('<path d="M56', '<path clip-rule="evenodd" d="M56') + [[x, y], [x + w - t, y], [x, y + h - t], [x + w - t, y + h - t]].map(([a, b]) => granite(a - 7, b - 7, t + 14, t + 14, 8, 6)).join('')
    + `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="6"/><rect x="${x + t}" y="${y + t}" width="${w - 2 * t}" height="${h - 2 * t}" fill="none" stroke="${INK}" stroke-width="6"/><rect x="${x + t + 14}" y="${y + t + 14}" width="${w - 2 * t - 28}" height="${h - 2 * t - 28}" fill="none" stroke="#c68b2c" stroke-width="4"/>`;
}
const title = (t, x, y, size, arc) => { const id = 't' + (++uid); return `<path id="${id}" d="${arc}" fill="none"/><text font-family="Juletitel" font-weight="700" text-anchor="middle" font-size="${size}" fill="#c9702f" stroke="${INK}" stroke-width="${size * .09}" stroke-linejoin="round" paint-order="stroke"><textPath href="#${id}" startOffset="50%">${t}</textPath></text><text font-family="Juletitel" font-weight="700" text-anchor="middle" font-size="${size}" fill="none" stroke="#f3c05a" stroke-width="${size * .016}"><textPath href="#${id}" startOffset="50%">${t}</textPath></text>`; };

(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch(), page = await browser.newPage();
  await page.goto('file://' + path.join(root, 'assets/README.md'));
  const uri = f => `data:${f.endsWith('woff2') ? 'font/woff2' : 'image/webp'};base64,${fs.readFileSync(path.join(root, 'assets', f)).toString('base64')}`;
  const css = `@font-face{font-family:Juletitel;font-weight:700;src:url(${uri('juleknas-bold.woff2')})}body{margin:0}svg{display:block;stroke-linejoin:round;stroke-linecap:round}`;
  // Let ujævne streger og et skær af akvarel, så stilen ligner de andre tegninger
  const filter = (k, f = 1) => `<filter id="w" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="${.03 / f}" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${k}" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency="${.022 / f}" numOctaves="4" seed="8" result="m"/><feColorMatrix in="m" values="0 0 0 0 .2  0 0 0 0 .1  0 0 0 0 .05  1.3 0 0 0 -.58" result="t"/><feComposite in="t" in2="d" operator="in" result="tt"/><feMerge><feMergeNode in="d"/><feMergeNode in="tt"/></feMerge></filter>`;
  const shot = async (name, w, h, vb, body, { k = 2.2, f = 1, bg = '' } = {}) => {
    await page.setViewportSize({ width: w, height: h });
    await page.setContent(`<style>${css}</style><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb}">${filter(k, f)}${bg}<g filter="url(#w)">${body}</g></svg>`);
    await page.evaluate(() => document.fonts.load('700 50px Juletitel'));
    await page.screenshot({ path: path.join(out, name + '.png'), omitBackground: true });
  };
  let no = 0;
  for (const [name, draw] of Object.entries(ART)) {
    if (!draw || name === 'adventslys') continue;
    seed = 1000 + ++no * 77;
    if (name.startsWith('ovn')) await shot(name, 400, 592, '0 0 200 296', draw());
    else await shot(name, 400, 400, { brunkager: '-16 -14 232 232', 'spraengt-sikring': '-34 -18 250 250' }[name] || '-6 -6 212 212', draw());
  }
  await shot('adventslys', 130, 360, '-2 -2 104 288', load());
  const cardback = `<rect width="284" height="470" fill="#7d2b1c"/>` + rect(-4, -4, 292, 478, 40, 18, '#8c3423', 0) + `<circle cx="142" cy="235" r="82" fill="#5d1d12" stroke="${INK}" stroke-width="4"/><circle cx="142" cy="235" r="73" fill="none" stroke="${GOLD}" stroke-width="4"/>` + trowel(116, 290, 1.25, 26);
  await shot('kort-bagside', 426, 705, '0 0 284 470', cardback);
  for (const [file, t] of [['titel-murermester-flad', 'Murermester'], ['titel-laerling-flad', 'Lærling']]) await shot(file, 550, 190, '0 0 1100 381', title(t, 0, 0, t.length > 8 ? 226 : 270, 'M10 265H1090'), { k: 3, f: 4 });
  const paper = `<image href="${uri('spilleplade-papir.webp')}" width="2970" height="2095" preserveAspectRatio="none"/>`, fr = frame();
  const H = Math.round(1400 * 209.5 / 297);
  for (const [file, t] of [['murermester', 'Murermester'], ['laerling', 'Lærling'], ['bund', '']])
    await shot('plade-' + file, 1400, H, '0 0 2970 2095', fr + (t ? title(t, 0, 0, t.length > 8 ? 205 : 260, 'M1740 420Q2250 310 2760 420') + G('translate(2030 400) scale(1.74)', scene()) + G('translate(2440 1118) scale(1.6)', emblem()) : ''), { k: 7, f: 6, bg: paper });
  await shot('spilleplade', 420, 462, '-22 -4 420 420', scene());
  const logo = R(4, 4, 192, 192, '#8c3423', 0, 40) + rect(4, 4, 192, 192, 48, 24, '#a8442d', 0) + trowel(64, 168, 1.62, 32);
  await shot('logo', 232, 232, '0 0 200 200', `<clipPath id="lg"><rect x="6" y="6" width="188" height="188" rx="42"/></clipPath><g clip-path="url(#lg)">${logo}</g><rect x="6" y="6" width="188" height="188" rx="42" fill="none" stroke="${INK}" stroke-width="7"/>`);
  await browser.close();
})();
