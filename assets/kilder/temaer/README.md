# Sådan laves et nyt tema

Alt om et tema står i fire filer. Resten sætter værktøjerne ind selv.

| Fil | Indhold |
|---|---|
| `temaer/<id>.js` | Navne, farver og ord på fem sprog |
| `<id>.js` | Tegningerne |
| `<id>_ikoner.py` | De små ikoner |
| `../<id>/` | De færdige billeder, som laves af de to filer ovenfor |

## Trin

1. **Kortliste.** Navne, roller, skurk og tegninger godkendes, før noget bliver tegnet. Der skal bruges 4 rækker, 6 ting, 15 kort, 10 bestillinger og et ord for tid, sted og slutning.
2. **Ord.** Udfyld `temaer/<id>.js`. `skabelon.js` har sætningerne, og `tema_ind.js` siger til, hvis et ord mangler. Nederst i `skabelon.js` står de sætninger, som hvert tema skriver selv.
3. **Tegninger.** `node assets/kilder/<id>.js && python3 assets/kilder/tema.py <id>`. Ansigter, krone, stjerner og andet, der går igen, hentes i `tema.js`.
4. **Ikoner.** `python3 assets/kilder/<id>_ikoner.py`
5. **Sæt ind.** `node assets/kilder/tema_ind.js <id> && node assets/kilder/deling.js`. Det retter også antallet af temaer, nyhederne og README. Kør det igen, hver gang ordene er rettet.
6. **Kontrol.** `node assets/kilder/kontrol.js <id>`. Læs listen "Se på", og se billederne igennem. Læs også `tekst-<sprog>.txt`, for værktøjet kan ikke høre, om en sætning lyder rigtigt. Kør også `node assets/kilder/kongruens.js <id>`. Den ser efter, at navne, ❤, tid og ingredienser er ens i regler, øvelse, spil og print i begge udgaver på alle sprog. Uden id prøver den alle temaer. Det gør man, når reglerne eller standardværdierne er ændret.

De ældre temaer står direkte i `index.html` og har ingen fil her.

## Felter i `temaer/<id>.js`

- `id`, `navn`, `version`, `nyt` (nyheden på dansk, svensk, norsk, finsk og engelsk), `readme` (engelsk, efter "where you")
- `css`: `accent` [farve, mørk], `knap` [farve, mørk, valgt], `top` [fra, til], `titel` [farve, lys], `kort` (de 6 tings farver)
- `ovn`: feltet på ovnens tegning, hvor urene står [x1, y1, x2, y2]. Væggen skal være tom dér
- `ental`: `true`, når rækkernes navne er ental, fx Mammut og ikke Mammutter
- `da`: danske ord. Pladserne står i `PLADSER` i `tema_ind.js`. Navneord skrives som `en udgravning|udgravningen|udgravninger|udgravningerne`, så sætningerne kan rette sig efter en og et
- `da.braendt`, `da.ekstra`, `da.laas`, `da.klister`, `da.roeg`: korte sætningsled om det, der sker
- `da.tekst`: temaets egne sætninger. Nøglen er teksten fra Juleknas
- `sv`, `no`, `fi`, `en`: ord til pladserne i `THEME_SLOTS` i `index.html`, og `soft`: rettelser på færdige sætninger
