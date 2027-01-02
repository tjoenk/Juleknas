// Tjekker, at alle temaer siger det samme overalt: point, bagetid, tal, kortnavne, antal kort og ting i hver række.
// Kør fra projektets mappe: node assets/kilder/kongruens.js [tema ...]   Uden temaer tjekkes de alle på fem sprog og i begge udgaver
// Teksterne sammenlignes med Juleknas på det samme sprog, og visningerne (spil, regler, øvelse og print) med reglerne i koden
const { chromium } = require('playwright'), path = require('path'), { pathToFileURL } = require('url');
const side = pathToFileURL(process.env.KNAS_SIDE || path.join(__dirname, '../../index.html')).href, valgt = process.argv.slice(2);
const SPOR = 4; // så mange temaer ad gangen

// Kører i siden. Giver en liste af [art, sprog, hvor, besked]
function tjek(id) {
  const ud = [], rens = t => String(t).replace(/\u00ad/g, '').replace(/\u00a0/g, ' '), lav = t => rens(t).toLowerCase().replace(/<[^>]+>/g, '').replace(/[.!?]+$/, '');
  // Tallene i en sætning. 24 og finsk 12 er datoer, som temaerne skriver på deres egen måde, og 1 kan være "en"
  const tal = t => [...new Set((rens(t).replace(/\{\d\}/g, '').replace(/<[^>]+>/g, '').match(/\d+(?:[.,  ]\d{3}(?!\d))*/g) || []).map(x => x.replace(/[.,  ]/g, '')))].filter(x => !['0', '1', '24', ...(lang === 'fi' ? ['12'] : [])].includes(x)).sort().join(' ');
  const huller = t => [...new Set(t.match(/\{\d\}/g) || [])].sort().join(' '), tags = t => (t.match(/<\/?[a-z]+/g) || []).sort().join(' ');
  const boks = html => { const d = document.createElement('div'); d.innerHTML = html; return d; }, txt = e => rens(e ? e.textContent : '').replace(/\s+/g, ' ').trim();
  const nyt = new Set(CHANGELOG.flatMap(c => c.items)), keys = I18N_ROWS.map(r => r[0]).filter(k => !nyt.has(k) && !THEME_KEEP.test(k));
  const HJERTER = [2, 4, 6, 9], URE = [0, 1, 2, 2], hjerter = t => { const m = /(\d+)\s*❤/.exec(t); return m ? +m[1] : (t.match(/❤/g) || []).length; };
  document.querySelectorAll('dialog[open]').forEach(d => d.close());
  window.renderPrintPreview = () => {}; // arkene bygges herunder, så forhåndsvisningen er kun ventetid
  // Siden om testene er altid om Juleknas, indledningen er skrevet frit i hvert tema, og på finsk nævnes et kort kun én gang
  const FRI = /blev prøvet\. De|bunke blev prøvet|^Hvert kort blev byttet|^Saml ingredienser, bag julekager, og få|^<em>Risengrød<\/em> kan spilles på/;
  // Et navn må gerne være forkortet eller bøjet: ét af ordene i det skal kunne kendes
  const kendes = (navn, t) => navn.split(/[\s-]+/).some(o => o.length > 2 && t.replace(/- /g, '').includes(o.slice(0, 4)));
  const bestilt = new Set(ORDER_CARDS.map(o => Object.getOwnPropertyDescriptor(o, 'name').get && plain(() => { const g = lang; lang = 'da'; const n = o.name; lang = g; return n; })));
  for (const [g] of LANGS) {
    const sig = (art, hvor, t) => ud.push([art, g, hvor, t]);
    setLang(g);
    setPref('theme', '');
    const jul = new Map(keys.map(k => [k, L(k)])), julKort = CARD_DEFS.map(c => [c.id, lav(c.title)]), julKorte = { ...SHORT_NAME };
    setPref('theme', id);
    const kort = Object.fromEntries(CARD_DEFS.map(c => [c.id, lav(c.title)]));
    // 1. Teksterne: samme tal, pladsholdere og markeringer som i Juleknas, og de rigtige kortnavne
    if (id) for (const c in SHORT_NAME) if (rens(SHORT_NAME[c]) === rens(julKorte[c]) && lav(julKorte[c]) !== kort[c]) sig('kortnavn', 'på hånden: ' + c, `hedder stadig "${rens(SHORT_NAME[c])}" og ikke "${kort[c]}"`);
    if (id) for (const k of keys) {
      if (FRI.test(k) || bestilt.has(k)) continue;
      const a = jul.get(k), b = L(k);
      if (huller(a) !== huller(b)) sig('pladsholder', k, `${huller(a)} blev til ${huller(b)}: ${b}`);
      if (tal(a) !== tal(b)) sig('tal', k, `${tal(a)} blev til ${tal(b)}: ${b}`);
      if (tags(a) !== tags(b)) sig('markering', k, b);
      const la = lav(a), lb = lav(b);
      for (const [c, n] of julKort) if (!INGREDIENT_SET.has(c) && n.length > 7 && la.includes(n) && !kendes(kort[c], lb)) sig('kortnavn', k, `mangler "${kort[c]}": ${b}`);
    }
    // 2. Navne: ingen ens navne, og kort og rækker hedder noget
    const navne = [...Object.values(kort), ...COOKIE_DEFS.map(c => lav(c.name)), ...ORDER_CARDS.map(o => lav(o.name))];
    navne.forEach((n, i) => { if (!n || /\b(undefined|null)\b/.test(n)) sig('navn', 'nr. ' + i, 'mangler'); else if (navne.indexOf(n) !== i) sig('navn', n, 'bruges to gange'); });
    // 3. Visningerne i begge udgaver
    for (const ed of ['optimized', 'generous_base']) {
      selectEdition(ed);
      const sted = s => `${ed === 'optimized' ? 'stor' : 'lille'} udgave, ${s}`, ens = (hvor, a, b) => { if (String(a) !== String(b)) sig('visning', sted(hvor), `${a} skulle være ${b}`); };
      ens('indstillinger ❤', COOKIE_DEFS.map(c => c.hearts), HJERTER); ens('indstillinger tid', COOKIE_DEFS.map(c => c.clocks), URE);
      ens('felterne i indstillinger', COOKIE_DEFS.map(c => document.getElementById('heart-' + c.id).value), HJERTER);
      const regler = boks(buildRulesSheetsHTML(false).join('')), kager = [...regler.querySelectorAll('.cake')];
      ens('regler, antal rækker', kager.length, 4);
      kager.forEach((e, i) => {
        const c = COOKIE_DEFS[i % 4];
        ens('regler, navn', lav(txt(e.querySelector('strong'))), lav(c.name)); ens('regler, ❤ for ' + c.name, hjerter(txt(e.querySelector('b'))), HJERTER[i % 4]);
        ens('regler, ting til ' + c.name, e.querySelector('.cake-req').children.length, c.reqs.length);
        const u = txt(e.querySelector('small')); ens('regler, tid for ' + c.name, +(/\d+/.exec(u) || [0])[0], URE[i % 4]);
      });
      const alt = txt(regler), rk = COOKIE_DEFS.map(c => hjerter(txt(boks(renderRecipeCardHTML(c, false)).querySelector('.p-card-hearts'))));
      ens('kort til rækkerne', rk, HJERTER);
      if (ed === 'optimized') for (const o of ORDER_CARDS) {
        const e = boks(renderOrderCardHTML(o, false)); ens('bestilling ' + o.name, hjerter(txt(e.querySelector('.order-hearts')) + '❤'), o.hearts);
        if (!alt.includes(rens(o.name))) sig('visning', sted('regler'), 'bestillingen mangler: ' + o.name);
      }
      // Hvert kort i udgaven står i reglerne med sit navn, og teksten på kortet har de samme tal som i Juleknas
      CARD_DEFS.filter(c => (state.baseCounts[c.id] || 0) + (state.expCounts[c.id] || 0)).forEach(c => {
        if (!alt.toLowerCase().includes(kort[c.id])) sig('visning', sted('regler'), 'kortet mangler: ' + c.title);
        const t = boks(renderCardHTML(c, false, false)).querySelector('.p-card-title'), vist = lav(txt(t) || t.querySelector('[aria-label]')?.getAttribute('aria-label') || '');
        if (vist.replace(/\s/g, '') !== kort[c.id].replace(/\s/g, '')) sig('visning', sted('printet kort'), `"${vist}" skulle være "${kort[c.id]}"`);
      });
      // Printet: scoreboard og hemmelige sedler, også når begge udgaver printes samlet
      for (const all of [null, allEditions()]) {
        const sb = boks(buildScoreBoardHTML(all, false)); ens('scoreboard', sb.querySelector('.sb-cakes') ? [...sb.querySelectorAll('.sb-cakes strong')].map(x => parseInt(txt(x))) : txt(sb.querySelector('.sb-help')).match(/\d+(?= ·)|\d+(?=\D*100)/g).slice(0, 4), HJERTER);
        const s = boks(buildSecretSlipsHTML(all)); ens('sedler', [...new Set([...s.querySelectorAll('.score-line')].map(x => x.querySelector('i').textContent))], HJERTER);
      }
      // Spillet i begge udseender
      for (const look of ['app', 'table']) {
        setPref('look', look); switchTab('play'); startNewGame();
        ens(`spil (${look}) ❤`, COOKIE_DEFS.map(c => G.hearts[c.id]), HJERTER); ens(`spil (${look}) tid`, COOKIE_DEFS.map(c => G.clocks[c.id]), URE);
        const f = [...document.querySelectorAll('#tab-play .p-card.recipe-card .p-card-hearts')].map(e => hjerter(txt(e))), r = [...document.querySelectorAll('#tab-play .ui-cookie-row .row-name')].map(e => hjerter(txt(e.querySelector('span'))));
        const set = look === 'table' && f.length ? f : r;
        if (!set.length) sig('visning', sted(`spil (${look})`), 'fandt ingen rækker'); set.forEach((h, i) => { if (h !== HJERTER[i % 4]) sig('visning', sted(`spil (${look})`), `række ${i % 4 + 1} viser ${h} ❤`); });
      }
      // Øvelsen
      openTutorial();
      const ting = PEB.map(c => lav(SHORT_NAME[c]).replace(/[^\p{L}]/gu, '').slice(0, 4));
      TUT_STEPS.forEach((s, i) => s.text.forEach((t, n) => {
        Object.assign(tut, { step: i, n, laid: i === 1 && n ? PEB.slice() : [], pick: false, hint: false }); renderTutorial();
        const d = document.getElementById('tutorial'), tekst = lav(d.querySelector('#tut-text').textContent);
        d.querySelectorAll('.tut-cake').forEach(e => { const c = COOKIE_DEFS.find(c => txt(e).includes(rens(c.name))); if (!c || hjerter(txt(e.querySelector('span'))) !== HJERTER[COOKIE_DEFS.indexOf(c)]) sig('visning', sted('øvelsen, trin ' + (i + 1)), txt(e)); });
        if (i === 1 && !n) ting.forEach((x, j) => { if (!tekst.replace(/[^\p{L}]/gu, '').includes(x)) sig('øvelse', sted('trin 2'), `"${SHORT_NAME[PEB[j]]}" er ikke nævnt: ${tekst}`); });
        const h = (tekst.match(/(\d+) ❤/) || [])[1]; if (h && +h !== [0, 0, 2, 4, 0, 0, 0, 6][i]) sig('øvelse', sted('trin ' + (i + 1)), tekst);
      }));
      tutClose();
    }
  }
  return ud;
}

(async () => {
  const start = Date.now(), b = await chromium.launch(), alle = [], fejl = [];
  const ny = async () => { const p = await b.newPage({ viewport: { width: 1280, height: 800 } }); await p.route(/goatcounter/, r => r.abort()); p.on('pageerror', e => fejl.push(e.message)); await p.goto(side); await p.waitForFunction(() => typeof setPref === 'function' && document.readyState === 'complete'); await p.waitForTimeout(300); return p; };
  const f = await ny(), koe = valgt.length ? valgt : ['', ...await f.evaluate(() => Object.keys(THEMES))], antal = koe.length; await f.close();
  await Promise.all(Array.from({ length: SPOR }, async () => { while (koe.length) { const id = koe.shift(), p = await ny(); try { (await p.evaluate(tjek, id)).forEach(x => alle.push([id || 'jul', ...x])); } catch (e) { fejl.push(`${id || 'jul'}: ${e.message.split('\n').slice(0, 3).join(' ')}`); } await p.close(); } }));
  await b.close();
  // Ens fund i flere temaer samles
  const grupper = new Map(); alle.forEach(([t, art, g, hvor, x]) => { const n = `${art} | ${hvor}`; if (!grupper.has(n)) grupper.set(n, []); grupper.get(n).push(`${t}/${g}: ${x}`); });
  [...grupper].sort().forEach(([n, l]) => console.log(`\n${n}\n  ` + l.slice(0, +process.env.VIS || 4).join('\n  ') + (l.length > (+process.env.VIS || 4) ? `\n  … og ${l.length - (+process.env.VIS || 4)} mere` : '')));
  const t = {}; alle.forEach(x => { t[x[1]] = (t[x[1]] || 0) + 1; });
  console.log(`\n${antal} temaer, 5 sprog, 2 udgaver: ${alle.length} fund ${JSON.stringify(t)}${fejl.length ? '\nFEJL: ' + [...new Set(fejl)].join('\n') : ''}\nTid: ${Math.round((Date.now() - start) / 1000)} s`);
  process.exitCode = alle.length || fejl.length ? 1 : 0;
})();
