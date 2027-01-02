// Sætter et tema ind alle steder i index.html, README.md og billedet til deling. Alt om temaet står i temaer/<id>.js.
// Kør fra projektets mappe: node assets/kilder/tema_ind.js <id>
// Kan køres igen, når temaet er rettet: det, der blev sat ind sidst, bliver byttet ud. Ret derfor aldrig direkte mellem mærkerne
const fs = require('fs'), path = require('path');
const { TEKST, ORD, EGNE, ENTAL, ALLE, ET } = require('./temaer/skabelon');
const root = path.join(__dirname, '../..'), q = JSON.stringify, SPROG = ['sv', 'no', 'fi', 'en'];
const KORT = 'grand hot turbo door porr parcel royal steal open mix pick burn fuse swap stick', VARER = 'mel suk smo man kry aeg', KAGER = 'peb fin van bru';
// Pladserne på dansk. Navneord står som "en udgravning|udgravningen|udgravninger|udgravningerne"
const PLADSER = { N: 'G g', B: 'b bd B Bd', V: 'v go vt', O: 'oa oo O o', U: 'u ud U Ud', tid: 'tid0 tid', D: 'do', T: 't td T Td', rk: 'rk', I: 'I ik', A: 'a an', F: 'f fw dag24', W: 'W Wf pd', S: 'S', ikon: 'ikon', C: KORT, M: VARER, Md: VARER.replace(/\w+/g, '$&d'), K: KAGER, Kd: 'pebd find', Q: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => 'q' + i).join(' '), stop: 'stop', saet: 'saet', igang: 'igang', faerdig: 'faerdig' };
const BOEJ = { en: 'en et', den: 'den det', din: 'din dit', sin: 'sin sit', hver: 'hver hvert', tom: 'tom tomt', 'færdig': 'færdig færdigt' };
const fejl = [];

function dansk(t) {
  const ord = {}, koen = {};
  for (const [gruppe, navne] of Object.entries(PLADSER)) {
    const n = navne.split(' '), v = (t.da[gruppe] || '').split('|');
    if (v.length !== n.length || v.some(x => !x)) { fejl.push(`da.${gruppe} skal have ${n.length} ord: ${navne}`); continue; }
    v.forEach((x, i) => { const m = /^(en|et) (.+)/.exec(x); if (m) koen[n[i]] = m[1]; ord[n[i]] = m ? m[2] : x; });
  }
  for (const k of ['b', 'oa', 'u']) if (!koen[k]) fejl.push(`da: "${ord[k]}" skal begynde med en eller et`);
  const et = (k, glat) => {
    const [a, b] = k.split(':');
    if (b) return BOEJ[a.toLowerCase()] && koen[b] ? BOEJ[a.toLowerCase()].split(' ')[koen[b] === 'et' ? 1 : 0] : fejl.push(`Ukendt plads {${k}}`) && '';
    const v = k.includes('.') ? k.split('.').reduce((o, x) => (o || {})[x], t.da) : ord[k];
    if (typeof v !== 'string') { fejl.push(`da.${k} mangler`); return ''; }
    return glat ? v.replace(/\u00ad/g, '') : v;
  };
  // Bløde bindestreger hører kun til på kortene, ikke inde i sætninger
  const fyld = (s, kort) => s.replace(/\{([\^!]?)([a-zæøå][\wæøå.:]*)\}/gi, (m, hvordan, k) => {
    const v = et(k, !kort || hvordan === '!' || m !== s);
    return hvordan === '!' ? v.toUpperCase() : hvordan === '^' && v ? v[0].toUpperCase() + v.slice(1) : v;
  });
  const tekst = Object.fromEntries(Object.entries({ ...TEKST, ...t.da.tekst }).map(([k, v]) => [k, fyld(v, true)]));
  EGNE.filter(k => !tekst[k]).forEach(k => fejl.push('da.tekst mangler: ' + k));
  const tid = { uge: x => x, dag: 'dayText', time: 'hourText', minut: 'minuteText' }[ord.W];
  if (!tid) fejl.push('da.W skal begynde med uge, dag, time eller minut');
  const et1 = (mange, en) => mange === en ? '' : `[/(?<![\\d.,])1 ${mange}/g, ${q('1 ' + en)}]`;
  return {
    uge: typeof tid === 'string' ? tid : '', tekst, ord: [...(t.da.ord || []), ...ORD, ...(koen.b === 'et' ? ET : []), ...(koen.oa === 'et' ? [['en {oa}', 'et {oa}'], ['den {oa}', 'det {oa}']] : [])].map(([a, b]) => [fyld(a), fyld(b)]),
    en: [et1(ord.B, ord.b), et1(ord.U, ord.u)].filter(Boolean).join(', ')
  };
}

// Tal som ord, til overskrifter
const DA = 'nul et to tre fire fem seks syv otte ni ti elleve tolv tretten fjorten femten seksten sytten atten nitten tyve enogtyve toogtyve treogtyve fireogtyve femogtyve seksogtyve syvogtyve otteogtyve niogtyve tredive enogtredive toogtredive'.split(' ');
const EN = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty twenty-one twenty-two twenty-three twenty-four twenty-five twenty-six twenty-seven twenty-eight twenty-nine thirty thirty-one thirty-two'.split(' ');
const stor = s => s[0].toUpperCase() + s.slice(1);

// Rettelser på de færdige sætninger på et af de andre sprog: temaets egne først og så de fælles
function bloede(t, g) {
  const egne = t[g].soft || [], c = t[g].C.split('|'), ord = { g: t[g].N.split('|')[1], parcel: c[5], mix: c[9], pick: c[10], fin: t[g].K.split('|')[1], b: t[g].B.split('|')[0] }, fyld = s => s.replace(/\{(g|parcel|mix|pick|fin|b)\}/g, (m, k) => ord[k].replace(/\u00ad/g, ''));
  return [...egne, ...[...ALLE[g], ...(t.ental ? ENTAL[g] : [])].filter(([a]) => !egne.some(([b]) => b === a)).map(([a, b]) => [a.replace('{fin}', () => ord.fin).replace('{b}', () => ord.b), fyld(b)])];
}

function saetInd(t, filer) {
  const { id, css } = t, da = dansk(t);
  for (const g of SPROG) {
    for (const k of 'N B V O U R I T A F W S w C M K Q X D Y Z L H'.split(' ')) if (!(t[g] || {})[k]) fejl.push(`${g}.${k} mangler`);
    for (const [k, n] of [['C', 15], ['M', 6], ['K', 4], ['Q', 10]]) if (((t[g] || {})[k] || '').split('|').length !== n) fejl.push(`${g}.${k} skal have ${n} ord`);
  }
  if (!t.nyt || t.nyt.length !== 5) fejl.push('nyt skal have 5 sprog');
  // De tegn, som temaets ikoner erstatter, læses i <id>_ikoner.py
  const py = path.join(__dirname, id + '_ikoner.py');
  const tegn = fs.existsSync(py) ? [...new Set([...fs.readFileSync(py, 'utf8').split('ICONS.update(').pop().matchAll(/'(\p{Extended_Pictographic})\ufe0f?':/gu)].map(m => m[1].codePointAt(0)).concat(0xfe0f))].sort((a, b) => a - b).map(c => 'U+' + c.toString(16).toUpperCase()).join(', ') : '';
  if (!tegn) fejl.push(`ikoner mangler: lav assets/kilder/${id}_ikoner.py`);
  if (fejl.length) return;

  let s = filer.index;
  const A = (k, css) => css ? `/* >>> tema ${id}: ${k}. Lavet af assets/kilder/tema_ind.js */` : `// >>> tema ${id}: ${k}. Lavet af assets/kilder/tema_ind.js`, B = (k, css) => css ? `/* <<< tema ${id}: ${k} */` : `// <<< tema ${id}: ${k}`;
  const put = (k, efter, kode, iCss) => {
    const a = s.indexOf(A(k, iCss)), b = B(k, iCss);
    if (a >= 0) { const e = s.indexOf(b, a) + b.length; s = s.slice(0, a) + A(k, iCss) + '\n' + kode + '\n' + b + s.slice(e); return; }
    const i = efter(); if (i < 1) throw new Error('Fandt ikke stedet til ' + k);
    s = s.slice(0, i) + A(k, iCss) + '\n' + kode + '\n' + b + '\n' + s.slice(i);
  };
  const linjeEfter = i => s.indexOf('\n', i) + 1;
  // Efter en konstant og de temaer, der allerede er sat ind efter den
  const efterKonst = (navn, slut, k) => () => { let i = s.indexOf(slut, s.indexOf(`const ${navn} = `)) + slut.length; for (let m; (m = new RegExp(`^// >>> tema \\w+: ${k}\\.[\\s\\S]*?// <<< tema \\w+: ${k}\\n`).exec(s.slice(i)));) i += m[0].length; return i; };
  const F = stor(id) + 'ikoner', h = `[data-theme="${id}"]`;
  put('farver', () => { const i = s.lastIndexOf('] .lang-bar { background:'), n = linjeEfter(i); return s.startsWith('/* <<<', n) ? linjeEfter(n) : n; }, `  @font-face { font-family: ${F}; src: url(assets/${id}/ikoner.woff2) format('woff2'); font-display: swap; unicode-range: ${tegn}; }
  ${h} { --accent: ${css.accent[0]}; --accent-dark: ${css.accent[1]}; --green: ${css.knap[0]}; --green-dark: ${css.knap[1]}; --sel-bg: ${css.knap[2]}; }
  ${h} :is(body, button, input, select, textarea) { font-family: ${F}, Juleikoner, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; }
  ${h} .app-header { background: linear-gradient(135deg, ${css.top[0]} 0%, ${css.top[1]} 100%); }
  ${h} .lang-bar { background: ${css.top[1]}; }`, true);
  const U = id.toUpperCase(), uge = v => da.uge ? `${da.uge}(${v})` : v;
  put('tekster', efterKonst('THEMES', '\n};\n', 'tekster'), `const ${U}_TEXT = {
  ...Object.fromEntries(Object.entries(UGE_TEXT).map(([k, v]) => [k, ${uge('v')}])),
${Object.entries(da.tekst).map(([k, v]) => `  ${q(k)}: ${q(v)}`).join(',\n')}
};
const ${U}_WORDS = [
${da.ord.map(([a, b]) => `  [${q(a)}, ${q(b)}]` + (a === 'i ovnen den 24.' ? `, ...UGE_WORDS.map(([a, b]) => [a, ${uge('b')}])` : '')).join(',\n')}
];
THEMES.${id} = {
  dir: '${id}', title: ${q(css.titel)}, text: ${U}_TEXT, words: themeWords(${U}_WORDS), art: THEME_ART,
  one: [${da.en}],
  colors: ${q(css.kort)}
};
THEME_WORDS.${id} = {
${SPROG.map(g => `  ${g}: { ${Object.entries(t[g]).filter(([k]) => k !== 'soft').map(([k, v]) => `${k}: ${q(v)}`).join(', ')} }`).join(',\n')}
};`);
  put('rettelser', efterKonst('THEME_SOFT', '\n};\n', 'rettelser'), `THEME_SOFT.${id} = {
${SPROG.map(g => `  ${g}: ${q(bloede(t, g))}`).join(',\n')}
};`);
  put('ovn', efterKonst('OVEN_SPACE', '\n', 'ovn'), `OVEN_SPACE.${id} = ${q(t.ovn)};`);
  put('navn', efterKonst('THEME_NAMES', '\n', 'navn'), `THEME_NAMES.${id} = ${q(t.navn)};`);
  put('nyhed', () => s.search(/^\/\/ >>> tema \w+: nyhed|^  \["Nyt tema: /m), '  ' + q(t.nyt) + ',');
  put('version', () => linjeEfter(s.indexOf('const CHANGELOG = [')), `  { v: ${q(t.version)}, items: [${q(t.nyt[0])}] },`);
  const n = temaer(s).length;
  s = s.replace(/\b\d+ temaer(?=: julekager)/g, n + ' temaer').replace(/(Knas: )[A-ZÆØÅ]\w+(?= temaer, samme spil)/, '$1' + stor(DA[n]));
  s = s.replace(/deling\.jpg\?v=\d+/g, `deling.jpg?v=${n - 9}`); // nyt nummer, så Facebook og andre henter det nye billede
  filer.index = s;

  let r = filer.readme;
  r = r.replace(/\*[A-Z][\w-]+ themes, one game\.\*/, `*${stor(EN[n])} themes, one game.*`).replace(/one of [\w-]+ other themes/, `one of ${EN[n - 3]} other themes`);
  if (!r.includes(`*${t.navn}*`)) r = r.replace(/, or (\*[^*]+\*, where you [^.]*?)\. The rules are the same/, `, $1, or *${t.navn}*, where you ${t.readme}. The rules are the same`);
  if (!r.includes('`' + id + '.js`')) r = r.replace(/ and (`\w+\.js`) \(shared parts/, `, $1 and \`${id}.js\` (shared parts`);
  if (!r.includes(`*${t.navn}*`) || !r.includes('`' + id + '.js`')) fejl.push('README.md: fandt ikke stedet til temaet');
  filer.readme = r;
}
// Temaernes id i den rækkefølge, de vises. '' er Juleknas
function temaer(s = fs.readFileSync(path.join(root, 'index.html'), 'utf8')) {
  return [...[...s.match(/const THEME_NAMES = \{(.*?)\};/)[1].matchAll(/(?:^|, )\s*(''|\w+): /g)].map(m => m[1] === "''" ? '' : m[1]), ...[...s.matchAll(/^THEME_NAMES\.(\w+) = /gm)].map(m => m[1])];
}
module.exports = { temaer, talord: n => stor(DA[n]), saetInd, fejl };

if (require.main === module) {
  const id = process.argv[2], til = process.argv[3] || root; // et andet sted at skrive til, når værktøjet skal prøves
  const filer = { index: fs.readFileSync(path.join(root, 'index.html'), 'utf8'), readme: fs.readFileSync(path.join(root, 'README.md'), 'utf8') };
  saetInd(require(path.resolve(__dirname, 'temaer', id + '.js')), filer);
  if (fejl.length) { console.error([...new Set(fejl)].join('\n') + '\nIntet er ændret.'); process.exit(1); }
  fs.writeFileSync(path.join(til, 'index.html'), filer.index);
  fs.writeFileSync(path.join(til, 'README.md'), filer.readme);
  console.log(`${id} er sat ind. Der er nu ${temaer(filer.index).length} temaer. Kør så: node assets/kilder/deling.js og node assets/kilder/kontrol.js ${id}`);
}
