// Prøver et tema af på alle fem sprog og gemmer skærmbilleder. Kør fra projektets mappe: node assets/kilder/kontrol.js <id> [dele]
// dele er en eller flere af: tekst tegn skaerm oevelse parti print. Uden dele køres alt, og det tager omkring et minut.
// Resultatet lægges i en midlertidig mappe (eller i KNAS_UD), så intet havner i projektet
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), os = require('os'), { pathToFileURL } = require('url');
const id = process.argv[2], dele = process.argv.slice(3), med = d => !dele.length || dele.includes(d);
const root = path.join(__dirname, '../..'), side = pathToFileURL(process.env.KNAS_SIDE || path.join(root, 'index.html')).href, mappe = path.join(root, 'assets', id);
const ud = process.env.KNAS_UD || path.join(os.tmpdir(), 'knas-' + id);
fs.mkdirSync(ud, { recursive: true });
const SPROG = ['da', 'sv', 'no', 'fi', 'en'], fejl = [], se = [];
const meld = (del, t) => fejl.push(`${del}: ${t}`);
// Ord fra Juleknas, som ikke må stå tilbage i et tema. Temaer om mad kan bruge nogle af dem med vilje
const REST = {
  da: /(?<![a-zæøå])(små|jule|pepper)?(kagerne?|kagen?|kagedåse\w*|ovn(en|e)?|bagetid\w*|bager?|bagt\w*|nissen?|juleaften|opskrift\w*|ingrediens\w*|advent\w*|risengrød|pakkeleg|bedstes hjælp|hofleverandør|mel|sukker|smør\w*|mandler|krydderi|pebernødder|finskbrød|vaniljekranse|brunkager)(?![a-zæøå])/i,
  sv: /(?<![a-zåäö])(kakor\w*|kakan?|ugn(en)?|gräddningstid\w*|baka\w*|tomten?|julafton|recept\w*|ingrediens\w*|advent\w*|gröt|paketlek\w*|mormor\w*|mjöl|socker|smör\w*|mandel|krydda|pepparkakor)(?![a-zåäö])/i,
  no: /(?<![a-zæøå])(kaker?|kaken\w*|ovn(en)?|steketid\w*|bake\w*|nissen?|julaften|oppskrift\w*|ingrediens\w*|advent\w*|grøt|pakkelek|bestemor\w*|mel|sukker|smør\w*|mandler|krydder|pepperkaker)(?![a-zæøå])/i,
  fi: /(pipar|uuni|leivon|joulu|tonttu|mummo|puuro|pakettileik|jauho|sokeri|kaardemum|advent|ainesosa|ainekset)/i,
  en: /\b(cookies?|bak(e|es|ed|ing)|oven|christmas|elf|recipes?|ingredients?|advent|porridge|grandma|flour|sugar|butter|almonds?|gingerbread)\b/i
};

const aabn = async (b, opt = {}) => {
  const p = await b.newPage(opt), navn = opt.navn || '';
  p.on('pageerror', e => meld('side ' + navn, e.message));
  p.on('requestfailed', r => /goatcounter/.test(r.url()) || meld('fil mangler', r.url().split('/assets/').pop()));
  await p.route(/goatcounter/, r => r.abort());
  await p.goto(side);
  await p.waitForFunction(() => typeof setPref === 'function' && document.readyState === 'complete');
  await p.waitForTimeout(300);
  return p;
};
const luk = () => document.querySelectorAll('dialog[open]').forEach(d => d.close());

// Alle sætninger på alle sprog: mangler der noget, er der rester fra Juleknas, og er der navne fra andre temaer?
async function tekst(b) {
  const p = await aabn(b);
  await p.evaluate(luk);
  for (const g of SPROG) {
    const o = await p.evaluate(([g, id]) => {
      setLang(g); setPref('theme', id);
      const nyt = new Set(CHANGELOG.flatMap(c => c.items)), egne = Object.keys(THEMES[id].text);
      const keys = [...new Set([...I18N_ROWS.map(r => r[0]), ...egne])].filter(k => !nyt.has(k) && !THEME_KEEP.test(k));
      const navne = g === 'da' ? t => ["BEDSTES HJÆLP", "VARMLUFT", "RISENGRØD PÅ LOFTET", "PAKKELEG", "KGL. HOFLEVERANDØR", "NISSEN STJÆLER", "KLISTREDE SIDER"].map(k => THEMES[t].text[k]) : t => THEME_WORDS[t][g].C.split('|');
      const mine = new Set(navne(id).filter(Boolean).map(x => x.toLowerCase().replace(/\u00ad/g, '')));
      const andre = Object.keys(THEMES).filter(t => t !== id).flatMap(t => navne(t).filter(Boolean).map(n => [n.toLowerCase().replace(/\u00ad/g, ''), t])).filter(([n]) => n.length > 7 && !mine.has(n));
      const alle = JSON.stringify(g === 'da' ? THEMES[id].text : THEME_WORDS[id][g]).toLowerCase().replace(/\u00ad/g, '');
      return keys.map(k => { const ud = L(k, ...[0, 1, 2, 3, 4, 5].map(i => '{' + i + '}')); const fra = andre.find(([n]) => ud.toLowerCase().replace(/\u00ad/g, '').includes(n) && !alle.includes(n)); return [k, ud, fra && fra.join(' fra ')]; });
    }, [g, id]);
    fs.writeFileSync(path.join(ud, `tekst-${g}.txt`), o.map(([k, v]) => `${v}\n    (${k})`).join('\n'));
    let n = 0;
    for (const [k, v, fra] of o) {
      const glat = v.replace(/\u00ad/g, '').replace(/<[^>]+>/g, '');
      const grund = /\b(undefined|null|NaN)\b|\{[^\d}]/.test(v) ? 'hul i sætningen' : fra ? 'navn fra et andet tema (' + fra + ')' : (/(?<![\p{L}}])(\p{L}+) \1(?!\p{L})/iu.exec(glat) || [])[1] ? 'samme ord to gange' : /[^.]\.\.(?!\.)|[!?]\.(?!\.)|,,| ,| \.(?!\.)/.test(glat) ? 'tegnsætning' : REST[g].test(glat) ? 'ord fra Juleknas: ' + REST[g].exec(glat)[0] : '';
      if (grund && ++n) se.push(`tekst ${g}, ${grund}: ${v.slice(0, 170)}`);
    }
    console.log(`tekst ${g}: ${o.length} sætninger, ${n} at se på`);
  }
  await p.close();
}

// Hvilke punkter i et billede er tegnet? 100 × 100 felter
async function masker(b, filer) {
  const p = await b.newPage(), ud = {};
  for (const f of filer) ud[path.basename(f, '.webp')] = await p.evaluate(async src => {
    const i = new Image(); i.src = src; await i.decode();
    const c = new OffscreenCanvas(100, 100), x = c.getContext('2d'); x.drawImage(i, 0, 0, 100, 100);
    const d = x.getImageData(0, 0, 100, 100).data; let s = ''; for (let k = 3; k < d.length; k += 4) s += d[k] > 90 ? 1 : 0; return s;
  }, 'data:image/webp;base64,' + fs.readFileSync(f).toString('base64'));
  await p.close();
  return ud;
}
const KORTMOTIV = 'mel sukker smoer mandler krydderi aeg bedstes-hjaelp varmluft turbo-bagning doeren-er-lukket risengroed pakkeleg hofleverandoer nissen-stjaeler nissen-aabner-ovnen rod-i-opskriften lommetyv-nissen braendt-paa spraengt-sikring klistrede-sider forvekslede-plader'.split(' ');

// Alle billeder findes, og ingen tegning er skåret af i kanten. Oversigten viser dem samlet
async function tegn(b) {
  const facit = fs.readdirSync(path.join(root, 'assets/rent'), { recursive: true }).map(String), har = fs.readdirSync(mappe, { recursive: true }).map(String);
  facit.filter(f => !har.includes(f)).forEach(f => meld('fil mangler', f));
  har.filter(f => !facit.includes(f)).forEach(f => se.push('ekstra fil: ' + f));
  const m = await masker(b, KORTMOTIV.map(n => path.join(mappe, n + '.webp')).filter(fs.existsSync));
  for (const [n, s] of Object.entries(m)) {
    const kant = { oppe: [...s.slice(0, 100)], nede: [...s.slice(-100)], 'til venstre': [...s].filter((_, i) => i % 100 === 0), 'til højre': [...s].filter((_, i) => i % 100 === 99) };
    for (const [hvor, l] of Object.entries(kant)) { const c = l.filter(x => x === '1').length; if (c > 3) se.push(`tegning ${n} er skåret af ${hvor} (${c} % af kanten)`); }
  }
  const p = await b.newPage({ viewport: { width: 1600, height: 1500 } });
  const uri = f => 'data:image/webp;base64,' + fs.readFileSync(path.join(mappe, f)).toString('base64');
  const navne = [...KORTMOTIV, 'pebernoedder', 'finskbroed', 'vaniljekranse', 'brunkager', 'ur', 'logo', 'ovn', 'ovn-aaben', 'adventslys', 'spilleplade', 'print/spilleplade-hjerte', 'dag24', 'kort-bagside', 'print/opskrift-bagside', 'print/bestilling-bagside', 'plade-bund', 'plade-scene'].filter(n => fs.existsSync(path.join(mappe, n + '.webp')));
  const ikon = path.join(mappe, 'ikoner.woff2'), kilde = path.join(__dirname, id + '_ikoner.py');
  const emoji = fs.existsSync(kilde) ? [...fs.readFileSync(kilde, 'utf8').split('ICONS.update(').pop().matchAll(/'(\p{Extended_Pictographic})\ufe0f?':/gu)].map(x => x[1]).join('') : '';
  await p.setContent(`<style>@font-face{font-family:x;src:url(data:font/woff2;base64,${fs.existsSync(ikon) ? fs.readFileSync(ikon).toString('base64') : ''})}body{margin:8px;background:#fff;font:12px sans-serif;display:flex;flex-wrap:wrap;gap:6px}figure{margin:0;text-align:center}img{height:170px;display:block}p{font:60px x;margin:0;width:100%}small{font:20px x}</style>${navne.map(n => `<figure><img src="${uri(n + '.webp')}">${n}</figure>`).join('')}<p>${emoji} <small>${emoji}</small></p>`);
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.join(ud, 'tegninger.png'), fullPage: true });
  await p.close();
  console.log('tegninger: oversigt gemt');
}

// Spillet på telefon og computer, med det printede look
async function skaerm(b) {
  await Promise.all([['telefon', 390, 844, 'da'], ['telefon', 360, 740, 'fi'], ['computer', 1280, 800, 'da']].map(async ([navn, width, height, g]) => {
    const p = await aabn(b, { viewport: { width, height }, navn });
    await p.evaluate(([g, id]) => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); setLang(g); setPref('look', 'table'); setPref('turn', false); setPref('theme', id); switchTab('play'); startNewGame(); }, [g, id]);
    await p.waitForTimeout(700);
    await p.screenshot({ path: path.join(ud, `${navn}-${g}-spil.png`) });
    await p.evaluate(() => { openThemes(); document.getElementById('themes').scrollTop = 900; });
    await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(ud, `${navn}-${g}-tema.png`) });
    await p.evaluate(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); scrollBy(0, 600); });
    await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(ud, `${navn}-${g}-ned.png`) });
    // Mod slutningen har alle mange færdige rækker, og de må ikke gøre siden bredere
    for (const n of [0, 7, 20]) {
      const bred = await p.evaluate(n => { const ids = COOKIE_DEFS.map(c => c.id); G.players.forEach(x => { x.open = Array.from({ length: n }, (_, i) => ids[i % 4]); }); renderGameUI(); return document.documentElement.scrollWidth - screen.width; }, n);
      if (bred > 1) meld('skærm ' + navn, `siden er ${bred} px for bred med ${n} færdige rækker`);
    }
    await p.close();
  }));
  console.log('skærm: 9 billeder gemt');
}

// Øvelsens trin 2: kortet lægges ved at trykke på de ledige, grønne felter
async function oevelse(b) {
  const p = await aabn(b, { viewport: { width: 390, height: 844 }, navn: 'øvelse' });
  await p.evaluate(id => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); setPref('theme', id); openTutorial(); tutGo(1); }, id);
  const felt = (r, k) => p.locator('#tut-stage .tut-row').nth(r).locator(`[data-card="${k}"]`).click({ timeout: 4000 });
  await p.waitForTimeout(450);
  await p.screenshot({ path: path.join(ud, 'oevelse.png') });
  await felt(0, 'SUKKER'); await p.waitForTimeout(450); await felt(0, 'MEL'); await p.waitForTimeout(450); await felt(0, 'KRYDDERI'); await p.waitForTimeout(450);
  const tomme = await p.locator('#tut-stage .tut-row').nth(0).locator('.empty').count();
  if (tomme) meld('øvelse', `${tomme} felter er stadig tomme i trin 2`);
  await p.screenshot({ path: path.join(ud, 'oevelse-fuld.png') });
  await p.close();
  console.log('øvelse: trin 2 er prøvet');
}

// Et parti fra dag 23 til slutningen. De andre styres af computeren, og her trykkes der tilfældigt på det, der kan spilles
async function parti(b) {
  await Promise.all(SPROG.map(async g => {
    const p = await aabn(b, { viewport: { width: 1280, height: 800 }, navn: 'parti ' + g });
    await p.evaluate(([id, g]) => {
      document.querySelectorAll('dialog[open]').forEach(d => d.close()); setLang(g); setPref('theme', id); setPref('auto', true); setPref('turn', false); switchTab('play'); startNewGame(); G.day = 23;
      const o = window.setTimeout; window.setTimeout = (f, t, ...a) => o(f, Math.min(t || 0, 15), ...a);
    }, [id, g]);
    const start = Date.now(); let slut = false;
    while (Date.now() - start < 40000 && !slut) {
      slut = await p.evaluate(() => {
        if (G.phase === 'GAME_OVER') return true;
        const ok = e => e.offsetParent && !e.disabled, alle = [...document.querySelectorAll('[onclick]')].filter(ok), en = l => l[Math.floor(Math.random() * l.length)];
        const find = r => en(alle.filter(e => r.test(e.getAttribute('onclick'))));
        const boks = [...document.querySelectorAll('#game-modal.open button')].filter(ok), d = boks.length ? boks : alle.filter(e => e.closest('dialog[open]'));
        const c = d.length ? en(d) : find(/^hitTarget/) || find(/^humanClickSlot|^humanStartRowOven|^pickOrder/) || find(/^humanCheckOven|^humanPlayMandatory/) || (Math.random() < .5 && G.phase === 'ACTION' && find(/^humanClickHandCard|^humanUnlock|^humanFree|^humanSwap/)) || find(/^humanDrawCards|^humanEndTurn|^startTurn|^human/);
        if (c) c.click();
        return false;
      });
      await p.waitForTimeout(12);
    }
    if (!slut) meld('parti ' + g, 'nåede ikke til slutningen på 40 sekunder');
    await p.screenshot({ path: path.join(ud, `slut-${g}.png`) });
    await p.close();
  }));
  console.log('parti: dag 23 til slutningen er prøvet på 5 sprog');
}

// Kortene, som de printes: er noget af tegningen gemt bag titlen eller nede i teksten, og er der tekst, der ikke kan være der?
async function print(b) {
  const filer = [...KORTMOTIV, 'pebernoedder', 'finskbroed', 'vaniljekranse', 'brunkager'].map(n => path.join(mappe, n + '.webp')).filter(fs.existsSync);
  const m = { ...await masker(b, filer), ...await masker(b, [path.join(root, 'assets/banner.webp')].filter(fs.existsSync)) };
  const set = new Set();
  await Promise.all(SPROG.map(async g => {
    const p = await aabn(b, { viewport: { width: 1500, height: 1000 }, deviceScaleFactor: 2, navn: 'print ' + g });
    const o = await p.evaluate(async ([g, id]) => {
      document.querySelectorAll('dialog[open]').forEach(d => d.close()); setLang(g); pickTheme(id); switchTab('print'); renderPrintPreview();
      await document.fonts.ready; await new Promise(r => setTimeout(r, 1500));
      const s = document.getElementById('print-preview-stage'), r = e => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.width, b.height]; }, navn = e => e.getAttribute('href').split('/').pop().split(/[.?]/)[0];
      const kort = new Map();
      s.querySelectorAll('.p-card').forEach(k => {
        const a = k.querySelector('.p-card-art .art-img image'), t = k.querySelector('.p-card-title.banner image'), d = k.querySelector('.p-card-desc');
        if (a && t && a.getBoundingClientRect().width && !kort.has(navn(a))) kort.set(navn(a), { a: r(a), t: r(t), d: d && r(d), f: r(k.querySelector('.p-card-art')), b: navn(t) });
      });
      const over = [...s.querySelectorAll('*')].filter(e => typeof e.className === 'string' && !e.children.length && e.textContent.trim() && e.clientWidth && e.scrollWidth > e.clientWidth + 2).map(e => `.${e.className}: ${e.textContent.trim().slice(0, 50)}`);
      // Navnene på bestillingerne skal holde sig inden for kortets ramme
      s.querySelectorAll('.order-art b, .order-art span').forEach(e => {
        const t = document.createRange(); t.selectNodeContents(e);
        const x = t.getBoundingClientRect(), f = e.closest('.p-card-frame').getBoundingClientRect(), luft = f.width * .035;
        if (x.width && (x.left < f.left + luft || x.right > f.right - luft)) over.push('bestilling: ' + e.textContent.trim());
      });
      return { kort: [...kort], over: [...new Set(over)] };
    }, [g, id]);
    o.over.forEach(x => meld('print ' + g, 'teksten er for bred: ' + x));
    for (const [n, { a, t, d, f, b }] of o.kort) {
      const art = m[n], ban = m[b]; if (!art) continue;
      let alle = 0, gemt = 0, ned = 0;
      for (let i = 0; i < 1e4; i++) if (art[i] === '1') {
        alle++;
        const x = a[0] + (i % 100 + .5) * a[2] / 100, y = a[1] + (Math.floor(i / 100) + .5) * a[3] / 100, c = Math.floor((x - t[0]) / t[2] * 100), l = Math.floor((y - t[1]) / t[3] * 100);
        if (x < f[0] || x > f[0] + f[2] || (ban && c >= 0 && c < 100 && l >= 0 && l < 100 && ban[l * 100 + c] === '1')) gemt++;
        if (d && y > d[1] + d[3] * .06 && y < d[1] + d[3]) ned++;
      }
      if (gemt / alle > .006) set.add(`print: ${(gemt / alle * 100).toFixed(1)} % af ${n} er gemt bag titlen eller kanten (${g})`);
      if (ned / alle > .03) set.add(`print: ${(ned / alle * 100).toFixed(1)} % af ${n} ligger bag teksten (${g})`);
    }
    await p.addStyleTag({ content: '#print-preview-stage{max-height:none!important;overflow:visible!important}' });
    await p.locator('#print-preview-stage').screenshot({ path: path.join(ud, `print-${g}.png`) }).catch(e => meld('print ' + g, e.message.split('\n')[0]));
    // Kun kortene, ét af hver slags, så de kan ses på ét billede
    await p.evaluate(() => { const set = new Set(), c = [...document.querySelectorAll('#print-preview-stage .p-card')].filter(k => { const a = k.querySelector('.art-img image'), n = a && a.getAttribute('href'); return n && !set.has(n) && set.add(n); }); const d = document.createElement('div'); d.id = 'alle-kort'; d.style.cssText = 'position:absolute;top:0;left:0;width:1500px;box-sizing:border-box;z-index:9999;background:#fff;display:flex;flex-wrap:wrap;align-content:flex-start;gap:8px;padding:8px'; c.forEach(k => d.append(k)); document.body.append(d); });
    await p.locator('#alle-kort').screenshot({ path: path.join(ud, `kort-${g}.png`) });
    await p.close();
  }));
  se.push(...set);
  console.log('print: alle kort er målt på 5 sprog');
}

(async () => {
  const start = Date.now(), b = await chromium.launch();
  const koer = async (navn, f) => { if (med(navn)) await f(b).catch(e => meld(navn, e.message.split('\n')[0])); };
  // To spor ad gangen, så maskinen ikke bliver overbelastet, og partierne ikke går i stå
  await Promise.all([(async () => { await koer('tekst', tekst); await koer('tegn', tegn); await koer('skaerm', skaerm); await koer('oevelse', oevelse); })(), koer('print', print)]);
  await koer('parti', parti);
  await b.close();
  if (se.length) console.log(`\nSe på (${se.length}), kan være i orden:\n` + se.join('\n'));
  console.log(fejl.length ? `\nFEJL (${fejl.length}):\n` + [...new Set(fejl)].join('\n') : '\nIngen fejl.');
  console.log(`Billeder og tekster ligger i ${ud}. Tid: ${Math.round((Date.now() - start) / 1000)} s`);
  process.exitCode = fejl.length ? 1 : 0;
})();
