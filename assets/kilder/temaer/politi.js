// Politi: fire forbrydere med straf i måneder, før byfesten begynder på dag 24. Glemmer man fængslet, stikker fangen af
const { EGNE, TABT } = require('./skabelon');
const egne = [
  "Politikalender",
  "Byfesten begynder om 24 dage, og arkivboksen er tom. Politi er et tema, hvor I samler udstyr, fanger forbrydere og driller hinanden frem til byfesten. Den med flest ❤ vinder.",
  "Fang så mange forbrydere, du kan. Jo større fangst, jo flere ❤. Flest ❤, når byfesten begynder, vinder.",
  "Om 24 dage er der byfest, og byen er fuld af skurke. Tænd det blå blink, og fang alt fra en fartsynder til en bankrøver. Mestertyven stjæler fra din plade, og der er uro på cellegangen. Råb Stop, politi!, få Politimesteren til at hjælpe, og beløn God opførsel. Og pas på, hvad du får ved Vagtskifte. Når byfesten begynder, vinder den med flest ❤.",
  "Den, der sidst har set en politibil, begynder. Turen går til venstre.",
  "Byfesten begynder om 24 dage. Og nogen har taget nøglerne fra krogen.",
  "Nogen ved dette bord har tænkt sig at hjælpe dine fanger på flugt.",
  "Sirenerne hyler, kaffen er varm, og alle smiler lidt for venligt. Håndjernene forsvinder, så snart du vender ryggen til. Cellenøglen er væk uden forklaring. Nogen giver Mestertyven skylden. Nogen har donutglasur på fingrene.",
  "Og nede fra cellegangen lyder der en ganske svag filen.",
  "Byens helt", "Årets betjent"
];
module.exports = {
  id: 'politi', navn: 'Politi', version: '2.77.0', ental: true,
  readme: 'catch crooks before the town party',
  nyt: [
    "Nyt tema: Politi. Fang alt fra en fartsynder til en bankrøver, før byfesten begynder. Pas på Mestertyven, og hold øje med fangeflugten. Vælg det med knappen Tema.",
    "Nytt tema: Polisen. Grip allt från en fartsyndare till en bankrånare innan stadsfesten börjar. Se upp för Mästertjuven och håll ögonen på rymningen. Välj det med knappen Tema.",
    "Nytt tema: Politiet. Fang alt fra en fartssynder til en bankraner før byfesten begynner. Pass på Mestertyven, og hold øye med fangeflukten. Velg det med knappen Tema.",
    "Uusi teema: Poliisi. Nappaa kaikki ylinopeuskuskista pankkiryöstäjään ennen kaupunkijuhlaa. Varo Mestarivarasta ja vankipakoa. Valitse se Teema-painikkeella.",
    "New theme: Police. Catch everyone from a speeder to a bank robber before the town party. Watch out for the Master Thief, and beware of the jailbreak. Choose it with the Theme button."
  ],
  css: {
    accent: ['#b4473c', '#7f2a22'], knap: ['#23518f', '#153560', '#e3ebf7'], top: ['#2c4d85', '#142a50'], titel: ['#ffd35a', '#fff6d6'],
    kort: { MEL: '#2c4f8f', SUKKER: '#2f86b5', SMØR: '#5b626c', MANDLER: '#a8722a', KRYDDERI: '#3d7f5c', ÆG: '#9a4f34' }
  },
  ovn: [14, 16, 186, 128],
  da: {
    N: 'Politi|Politiskolen', B: 'en forbryder|forbryderen|forbrydere|forbryderne', V: 'fange forbryderen|fang forbryderen|fanget', O: 'et fængsel|fængslet|fængsler|i fængslet', U: 'en måned|måneden|måneder|månederne', tid: 'straf|straffen',
    D: 'saml udstyr, og fang forbrydere', T: 'arkivboks|arkivboksen|arkivbokse|arkivboksene', rk: 'sagskort', I: 'udstyr|udstyrskort', A: 'forstærkning|når der kommer forstærkning', F: 'byfesten begynder|når byfesten begynder|byfesten begynder', W: 'dag|dage|på dag', S: 'Celledøren står åben', ikon: '🚨',
    C: 'Politi­mesteren|God opførsel|Samfunds­tjeneste|Stop, politi|Det var ikke mig|Vagtskifte|Guldskiltet|Mestertyven|Uro på cellegangen|Rod i bevis­rummet|Tasketyven|Fangeflugt|Cellenøglen er væk|Forbyttede sagsmapper|Donut­glasur',
    M: 'betjent|politibil|håndjern|beviser|radio|politihund', Md: 'betjenten|politibilen|håndjernene|beviserne|radioen|politihunden', K: 'Fartsynder|Lommetyv|Indbrudstyv|Bankrøver', Kd: 'fartsynderen|lommetyven',
    Q: 'Hele byen|Banken|Juveléren|Togstationen|Færdselspolitiet|Storcentret|Museet|Villakvarteret|Lufthavnen|Borgmesteren',
    stop: 'råb stop', saet: 'sæt bag tremmer', igang: 'i fængslet', faerdig: 'sagen er lukket',
    braendt: { kort: 'en fange flygter', felt: 'der skal flygte', inf: 'hjælpe en fange på flugt hos', datid: 'hjalp en fange på flugt hos', saa: 'er sluppet væk' },
    ekstra: { inf: 'lave uro på cellegangen hos', datid: 'lavede uro på cellegangen hos' },
    laas: { inf: 'gemme nøglen til', datid: 'gemte nøglen til', knap: 'find nøglen' },
    klister: { kort: 'rækken klistrer fast', er: 'klistrer fast', felt: 'der skal klistre fast', inf: 'tabe en donut hos', datid: 'tabte en donut hos', fri: 'tørre glasuren af', knap: 'tør den af' },
    roeg: { datid: 'fangen stak af', nutid: 'stikker af', ramt: 'stukket af' },
    tekst: {
      ...Object.fromEntries(EGNE.map((k, i) => [k, egne[i]])),
      "Hvilken kage samles først?": "Hvilken forbryder fanges først?",
      "Bagetid (ure)": "Straf (måneder)",
      "5 nye slags kort, hemmelige bestillinger og røg i køkkenet.": "5 nye slags kort, hemmelige bestillinger og fanger, der stikker af.",
      "Få drillekort og ingen røg i køkkenet.": "Få drillekort og ingen fanger, der stikker af.",
      "<strong>Første gang?</strong> Start med Småknas. Det har færre slags kort og ingen røg i køkkenet, så du lærer hurtigt at bage. Bagefter er du klar til det fulde Juleknas.": "<strong>Første gang?</strong> Start med Politiskolen. Den har færre slags kort og ingen fanger, der stikker af, så du lærer hurtigt at fange forbrydere. Bagefter er du klar til hele Politi.",
      "Lås en andens tomme ovn. Rækken kan stadig fyldes, men ikke bages. Ejeren låser op i sin egen tur med 2 ens ingredienser fra hånd eller plade. Kortet ligger på ovnen, til der er betalt, og kasseres så.": "Gem nøglen til en andens tomme fængsel. Rækken kan stadig fyldes, men forbryderen kan ikke fanges. Ejeren finder nøglen i sin egen tur med 2 ens ting fra hånd eller plade. Kortet ligger på fængslet, til der er betalt, og kasseres så."
    }
  },
  sv: {
    N: "Polisen|Polisskolan", B: "skurk|skurken|skurkar|skurkarna", V: "gripa|Grip", O: "i fängelset|fängelset|fängelse", U: "månad|månader", R: "en akt|akten|akter|fallkort", I: "sak|saken|saker", T: "arkivlåda|arkivlådan|arkivlådorna", A: "förstärkning|dagar med förstärkning", F: "stadsfesten|när stadsfesten börjar", W: "dag", S: "Celldörren står öppen", w: "Mästertjuven",
    C: "Polis­mästaren|Gott uppförande|Samhälls­tjänst|Stopp, polis|Det var inte jag|Skiftbyte|Guld­brickan|Mästertjuven|Bråk i korridoren|Röra i bevis­rummet|Väsk­ryckaren|Rymning|Cellnyckeln är borta|För­växlade akter|Munk­glasyr", M: "polis|polisbil|handbojor|bevis|radio|polishund", K: "Fartsyndare|Ficktjuv|Inbrottstjuv|Bankrånare",
    Q: "Hela staden|Banken|Juveleraren|Tågstationen|Trafikpolisen|Köpcentret|Museet|Villakvarteret|Flygplatsen|Borg­mästaren", X: "Stadsfesten börjar om 24 dagar. Och någon har tagit nycklarna från kroken.", D: "samla utrustning, grip skurkar", Y: "Den som senast såg en polisbil börjar. Turen går åt vänster.", Z: "Någon vid det här bordet tänker hjälpa dina fångar att rymma.", L: "varmt kaffe", H: "munkglasyr på fingrarna",
    soft: [["En skurk förstörs", "En fånge rymmer"], ["🔥 CELL", "🚨 CELL"], ["🔥 Cell", "🚨 Cell"], ["din fängelse", "ditt fängelse"], ["Din fängelse", "Ditt fängelse"], ["en tom fängelse", "ett tomt fängelse"], ["Fartsyndare kräver", "Fartsyndaren kräver"], ["Polishund passar inte i Fartsyndare", "Polishunden behövs inte till fartsyndaren"], ["Polishund passar", "Polishunden passar"], ["Fartsyndare har", "Fartsyndaren har"], ["på handbojor på", "på handbojorna på"], ["saknar bara", "saknar bara"], ["den skurk som ska förstöras", "den skurk som ska rymma"], ["då förstörs din skurk och slängs", "då rymmer din skurk och slängs"], ...TABT.sv(["rymde", "rymmer"], ["frita", "fritog"])]
  },
  no: {
    N: "Politiet|Politiskolen", B: "forbryter|forbryteren|forbrytere|forbryterne", V: "fange|Fang", O: "i fengselet|fengselet|fengsel", U: "måned|måneder", R: "en saksmappe|saksmappen|saksmapper|sakskort", I: "ting|tingen|ting", T: "arkivboks|arkivboksen|arkivboksene", A: "forsterkning|dager med forsterkning", F: "byfesten|når byfesten begynner", W: "dag", S: "Celledøren står åpen", w: "Mestertyven",
    C: "Politi­mesteren|God oppførsel|Samfunns­tjeneste|Stopp, politi|Det var ikke meg|Vaktskifte|Gullskiltet|Mestertyven|Uro i cellegangen|Rot i bevis­rommet|Veske­napperen|Fangeflukt|Cellenøkkelen er borte|Forbyttede saksmapper|Smultring­glasur", M: "betjent|politibil|håndjern|bevis|radio|politihund", K: "Fartssynder|Lommetyv|Innbruddstyv|Bankraner",
    Q: "Hele byen|Banken|Gullsmeden|Togstasjonen|Trafikkpolitiet|Kjøpesenteret|Museet|Villastrøket|Flyplassen|Ordføreren", X: "Byfesten begynner om 24 dager. Og noen har tatt nøklene fra kroken.", D: "samle utstyr, fang forbrytere", Y: "Den som sist så en politibil, begynner. Turen går til venstre.", Z: "Noen ved dette bordet har tenkt å hjelpe fangene dine på flukt.", L: "varm kaffe", H: "smultringglasur på fingrene",
    soft: [["En forbryter blir ødelagt", "En fange rømmer"], ["🔥 CELLE", "🚨 CELLE"], ["🔥 Celle", "🚨 Celle"], ["Fengselet din", "Fengselet ditt"], ["en tom fengsel", "et tomt fengsel"], ["Byfesten telles", "Når byfesten begynner, telles"], ["byfesten begynner får", "byfesten begynner, får"], ["byfesten begynner flytter", "byfesten begynner, flytter"], ["den fulle Politiet", "hele Politiet"], ["Fartssynder krever", "Fartssynderen krever"], ["Politihund passer ikke i Fartssynder", "Politihunden trengs ikke til fartssynderen"], ["Politihund passer", "Politihunden passer"], ["Fartssynder har", "Fartssynderen har"], ["på håndjern på", "på håndjernene på"], ["mangler bare", "mangler bare"], ["den som skal bli ødelagt", "den som skal rømme"], ["da blir det ødelagt og kastet", "da rømmer forbryteren og kastes"], ...TABT.no(["rømte", "rømmer"], ["befri", "befridde"])]
  },
  fi: {
    N: "Poliisi|Poliisikoulu", B: "roisto|roistot", V: "Pidätä", O: "vankilassa|vankila", U: "kuukausi|kuukautta", R: "rikoskortti|rikoskorttia", I: "varuste|varusteet", T: "arkistokaappi", A: "vahvistus|Vahvistukset", F: "kaupunkijuhla|kaupunkijuhlan alkaessa", W: "päivä", S: "Sellin ovi on auki", w: "Mestarivaras",
    C: "Poliisi­päällikkö|Hyvä käytös|Yhdyskunta­palvelu|Seis, poliisi|En se minä ollut|Vuoron­vaihto|Kultainen virkamerkki|Mestarivaras|Levoton sellikäytävä|Todiste­huoneen sotku|Laukku­varas|Vankipako|Selliavain hukassa|Vaihtuneet kansiot|Donitsi­kuorrute", M: "poliisi|poliisiauto|käsiraudat|todisteet|radio|poliisi­koira", K: "ylinopeus­kuski|taskuvaras|murtovaras|pankki­ryöstäjä",
    Q: "Koko kaupunki|Pankki|Kulta­seppä|Rautatie­asema|Liikenne­poliisi|Ostos­keskus|Museo|Omakotialue|Lentokenttä|Pormestari", X: "Kaupunkijuhla alkaa 24 päivän päästä. Ja joku on vienyt avaimet naulasta.", D: "kerää varusteita, pidätä roistoja", Y: "Aloittaja on se, joka on viimeksi nähnyt poliisiauton. Vuoro siirtyy vasemmalle.", Z: "Joku tässä pöydässä aikoo auttaa vankejasi pakenemaan.", L: "kuuma kahvi", H: "donitsikuorrutetta sormissa",
    soft: [["Roisto menee pilalle", "Vanki pakenee"], ["🔥 SELLIN", "🚨 SELLIN"], ["🔥 Sellin", "🚨 Sellin"], ["Poliisi -pel", "Poliisi-pel"], ["lisäsi 1 kuukausi:", "lisäsi 1 kuukauden:"], ["lisäsi sinulle 1 kuukausi:", "lisäsi sinulle 1 kuukauden:"], ["Lisäsit 1 kuukausi:", "Lisäsit 1 kuukauden:"], ["käsiraudat, ja Bolla on se", "käsiraudat, ja Bolla on ne"], ["puuttuu vain käsiraudat", "puuttuvat vain käsiraudat"], ...TABT.fi(["pakeni", "pakenee"], ["vankipako vie"])]
  },
  en: {
    N: "Police|Cadet School", B: "crook|crooks", V: "arrest|Arrest", O: "in prison|the prison|prison", U: "month|months", R: "case file|the case file|case files|case card|case cards", I: "item|items", T: "filing cabinet|the filing cabinet|filing cabinets", A: "backup|Backup", F: "the town party|when the town party begins", W: "day", S: "The cell door is open", w: "the Master Thief",
    C: "The Police Chief|Good Behaviour|Community Service|Stop, Police|It Was Not Me|Shift Change|The Golden Badge|The Master Thief|Cell Block Trouble|Evidence Room Mess|The Bag Snatcher|Jailbreak|Cell Key Missing|Swapped Case Files|Doughnut Glaze", M: "officer|police car|handcuffs|evidence|radio|police dog", K: "Speeder|Pickpocket|Burglar|Bank Robber",
    Q: "The Whole Town|The Bank|The Jeweller|The Train Station|The Traffic Police|The Shopping Centre|The Museum|The Suburbs|The Airport|The Mayor", X: "The town party begins in 24 days. And someone has taken the keys from the hook.", D: "collect gear, catch crooks", Y: "Whoever saw a police car most recently starts. Play passes to the left.", Z: "Someone at this table is planning to help your prisoners escape.", L: "hot coffee", H: "doughnut glaze on their fingers",
    soft: [["Crook ruined", "A prisoner escapes"], ["🔥 THE CELL", "🚨 THE CELL"], ["🔥 The cell", "🚨 The cell"], ["Speeder need officer, police car and radio", "The speeder needs an officer, a police car and a radio"], ["Police dog does not go in Speeder", "The police dog does not go with the speeder"], ["Police dog does", "The police dog does"], ["Speeder have", "The speeder has"], ["handcuffs, and Bo has it", "handcuffs, and Bo has them"], ["Tap handcuffs", "Tap the handcuffs"], ["that should be ruined", "that gets to escape"], ["months in the prison", "months in prison"], ["in the prison", "in prison"], ...TABT.en(["escaped", "escape", "escapes"], ["free", "freed"])]
  }
};
