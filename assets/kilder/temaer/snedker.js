// Snedker: fire møbler med byggetid, før møbelmessen åbner på dag 24. Glemmer man høvlebænken, falder møblet fra hinanden
const { EGNE, TABT } = require('./skabelon');
const egne = [
  "Snedkerkalender",
  "Møbelmessen åbner om 24 dage, og ordrebogen er tom. Snedker er et tema, hvor I samler værktøj, bygger møbler og driller hinanden frem til møbelmessen. Den med flest ❤ vinder.",
  "Byg så mange møbler, du kan. Jo større møbel, jo flere ❤. Flest ❤, når møbelmessen åbner, vinder.",
  "Om 24 dage åbner møbelmessen. Find træet og saven frem, og byg alt fra en skuffe til et vitrineskab. Træormen stjæler fra din plade, og der er en knast i træet. Tag høreværn på, få Snedkermesteren til at hjælpe, og find det rette Elværktøj. Og pas på, hvad du får, når Værktøjet går på omgang. Når møbelmessen åbner, vinder den med flest ❤.",
  "Den, der sidst har samlet et møbel, begynder. Turen går til venstre.",
  "Møbelmessen åbner om 24 dage. Og der er små, runde huller i dit bedste bræt.",
  "Nogen ved dette bord har tænkt sig at save for kort hos dig.",
  "Der dufter af nyhøvlet træ, savene synger, og alle smiler lidt for venligt. Skruerne forsvinder, så snart du vender ryggen til. Høvlebænken er optaget uden forklaring. Nogen giver Træormen skylden. Nogen har savsmuld på fingrene.",
  "Og henne fra høvlebænken lyder der et ganske svagt knirk.",
  "Snedkernes helt", "Årets snedker"
];
module.exports = {
  id: 'snedker', navn: 'Snedker', version: '2.76.0', ental: true,
  readme: 'build furniture before the furniture fair',
  nyt: [
    "Nyt tema: Snedker. Byg alt fra en skuffe til et vitrineskab, før møbelmessen åbner. Pas på Træormen, og mål to gange, før du saver. Vælg det med knappen Tema.",
    "Nytt tema: Snickeriet. Bygg allt från en låda till ett vitrinskåp innan möbelmässan öppnar. Se upp för Trämasken och mät två gånger innan du sågar. Välj det med knappen Tema.",
    "Nytt tema: Snekkeriet. Bygg alt fra en skuff til et vitrineskap før møbelmessen åpner. Pass på Tremarken, og mål to ganger før du sager. Velg det med knappen Tema.",
    "Uusi teema: Puuseppä. Rakenna kaikkea laatikosta vitriinikaappiin ennen huonekalumessuja. Varo Puumatoa ja mittaa kahdesti ennen kuin sahaat. Valitse se Teema-painikkeella.",
    "New theme: Carpenter. Build everything from a drawer to a display cabinet before the furniture fair. Watch out for the Woodworm, and measure twice before you saw. Choose it with the Theme button."
  ],
  css: {
    accent: ['#b0562a', '#7a3715'], knap: ['#33695a', '#1f463b', '#e4f0ec'], top: ['#8a5730', '#4c2c15'], titel: ['#f0c060', '#fff3d0'],
    kort: { MEL: '#9a6230', SUKKER: '#b23a34', SMØR: '#3a7a5c', MANDLER: '#5b626c', KRYDDERI: '#2f6fa8', ÆG: '#7a4fa0' }
  },
  ovn: [14, 16, 186, 128],
  da: {
    N: 'Snedker|Lærling', B: 'et møbel|møblet|møbler|møblerne', V: 'bygge møblet|byg møblet|bygget', O: 'en høvlebænk|høvlebænken|høvlebænke|på høvlebænken', U: 'en byggedag|byggedagen|byggedage|byggedagene', tid: 'byggetid|byggetiden',
    D: 'saml værktøj, og byg møbler', T: 'ordrebog|ordrebogen|ordrebøger|ordrebøgerne', rk: 'møbelkort', I: 'udstyr|udstyrskort', A: 'trælast|når der kommer trælast', F: 'møbelmessen åbner|når møbelmessen åbner|møbelmessen åbner', W: 'dag|dage|på dag', S: 'Det vakler', ikon: '🪑',
    C: 'Snedker­mesteren|Elværktøj|Skrue­tvinger|Høreværn på|Boomerang|Værktøjet går på omgang|Guldhammeren|Træormen|Knast i træet|Rod i værktøjs­kassen|Langfingret lærling|Savet for kort|Høvlebænken er optaget|Forbyttede tegninger|Spildt lim',
    M: 'træ|sav|høvl|skruer|lim|spejl', Md: 'træet|saven|høvlen|skruerne|limen|spejlet', K: 'Skuffe|Reol|Sminkebord|Vitrineskab', Kd: 'skuffen|reolen',
    Q: 'Hele møbelhuset|Slottet|Teatret|Biblioteket|Skuespillerne|Hotellet|Skolen|Museet|Naboerne|Antikvitets­handleren',
    stop: 'tag høreværn på', saet: 'begynd at bygge', igang: 'på høvlebænken', faerdig: 'færdigbygget',
    braendt: { kort: 'der bliver savet for kort', felt: 'der skal saves for kort', inf: 'save for kort hos', datid: 'savede for kort hos', saa: 'må begynde forfra' },
    ekstra: { inf: 'finde en knast hos', datid: 'fandt en knast hos' },
    laas: { inf: 'optage', datid: 'optog', knap: 'ryd høvlebænken' },
    klister: { kort: 'rækken klistrer fast', er: 'klistrer fast', felt: 'der skal klistre fast', inf: 'spilde lim hos', datid: 'spildte lim hos', fri: 'vaske limen af', knap: 'vask den af' },
    roeg: { datid: 'møblet faldt fra hinanden', nutid: 'falder fra hinanden', ramt: 'faldet fra hinanden' },
    tekst: {
      ...Object.fromEntries(EGNE.map((k, i) => [k, egne[i]])),
      "5 nye slags kort, hemmelige bestillinger og røg i køkkenet.": "5 nye slags kort, hemmelige bestillinger og møbler, der vakler.",
      "Få drillekort og ingen røg i køkkenet.": "Få drillekort og ingen møbler, der vakler.",
      "<strong>Første gang?</strong> Start med Småknas. Det har færre slags kort og ingen røg i køkkenet, så du lærer hurtigt at bage. Bagefter er du klar til det fulde Juleknas.": "<strong>Første gang?</strong> Start med Lærling. Det har færre slags kort og ingen møbler, der vakler, så du lærer hurtigt at bygge. Bagefter er du klar til hele Snedker.",
      "Lås en andens tomme ovn. Rækken kan stadig fyldes, men ikke bages. Ejeren låser op i sin egen tur med 2 ens ingredienser fra hånd eller plade. Kortet ligger på ovnen, til der er betalt, og kasseres så.": "Optag en andens tomme høvlebænk. Rækken kan stadig fyldes, men møblet kan ikke bygges. Ejeren rydder høvlebænken i sin egen tur med 2 ens ting fra hånd eller plade. Kortet ligger på høvlebænken, til der er betalt, og kasseres så."
    }
  },
  sv: {
    N: "Snickeriet|Lärling", B: "möbel|möbeln|möbler|möblerna", V: "bygga|Bygg", O: "på hyvelbänken|hyvelbänken|hyvelbänk", U: "byggdag|byggdagar", R: "en ritning|ritningen|ritningar|möbelkort", I: "sak|saken|saker", T: "orderbok|orderboken|orderböckerna", A: "virkesleverans|dagar med virkesleverans", F: "möbelmässan|när möbelmässan öppnar", W: "dag", S: "Det vinglar", w: "Trämasken",
    C: "Snickar­mästaren|Elverktyg|Skruvtvingar|Hörselskydd på|Bumerang|Verktygen går runt|Guld­hammaren|Trämasken|Kvist i träet|Röra i verktygs­lådan|Långfingrad lärling|Sågat för kort|Hyvelbänken är upptagen|För­växlade ritningar|Utspillt lim", M: "trä|såg|hyvel|skruvar|lim|spegel", K: "Låda|Bokhylla|Sminkbord|Vitrinskåp",
    Q: "Hela möbelhuset|Slottet|Teatern|Biblioteket|Skåde­spelarna|Hotellet|Skolan|Museet|Grannarna|Antik­handlaren", X: "Möbelmässan öppnar om 24 dagar. Och det finns små runda hål i din bästa bräda.", D: "samla verktyg, bygg möbler", Y: "Den som senast monterade en möbel börjar. Turen går åt vänster.", Z: "Någon vid det här bordet tänker såga för kort hos dig.", L: "nyhyvlat trä", H: "sågspån på fingrarna",
    soft: [["En möbel förstörs", "Det sågas för kort"], ["🔥 DET", "🪑 DET"], ["🔥 Det", "🪑 Det"], ["Låda kräver", "Lådan kräver"], ["Spegel passar inte i Låda", "Spegeln behövs inte till lådan"], ["Spegel passar", "Spegeln passar"], ["Låda har", "Lådan har"], ["på hyvel på", "på hyveln på"], ["tar hyvel", "tar en hyvel"], ["den möbel som ska förstöras", "den möbel som ska sågas för kort"], ["då förstörs din möbel och slängs", "då faller din möbel isär och slängs"], ...TABT.sv(["föll isär", "faller isär"], ["såga för kort på", "sågade för kort på"])]
  },
  no: {
    N: "Snekkeriet|Lærling", B: "møbel|møbelet|møbler|møblene", V: "bygge|Bygg", O: "på høvelbenken|høvelbenken|høvelbenk", U: "byggedag|byggedager", R: "en tegning|tegningen|tegninger|møbelkort", I: "ting|tingen|ting", T: "ordrebok|ordreboken|ordrebøkene", A: "trelast|dager med trelast", F: "møbelmessen|når møbelmessen åpner", W: "dag", S: "Det vakler", w: "Tremarken",
    C: "Snekker­mesteren|Elverktøy|Skrutvinger|Hørselvern på|Bumerang|Verktøyet går på rundgang|Gullhammeren|Tremarken|Kvist i treet|Rot i verktøy­kassen|Langfingret lærling|Saget for kort|Høvelbenken er opptatt|Forbyttede tegninger|Sølt lim", M: "tre|sag|høvel|skruer|lim|speil", K: "Skuff|Bokhylle|Sminkebord|Vitrineskap",
    Q: "Hele møbelhuset|Slottet|Teateret|Biblioteket|Skuespillerne|Hotellet|Skolen|Museet|Naboene|Antikvitets­handleren", X: "Møbelmessen åpner om 24 dager. Og det er små, runde hull i den beste planken din.", D: "samle verktøy, bygg møbler", Y: "Den som sist satte sammen et møbel, begynner. Turen går til venstre.", Z: "Noen ved dette bordet har tenkt å sage for kort hos deg.", L: "nyhøvlet tre", H: "sagflis på fingrene",
    soft: [["En møbel blir ødelagt", "Det blir saget for kort"], ["En møbel ", "Et møbel "], ["en møbel ", "et møbel "], ["Hver møbel", "Hvert møbel"], ["Hver ferdig møbel", "Hvert ferdig møbel"], ["Hvilken møbel", "Hvilket møbel"], ["unntatt den billigste", "unntatt det billigste"], ["den mest verdifulle møbelet", "det mest verdifulle møbelet"], ["fra hver av dine møbler", "fra hvert av dine møbler"], ["fra en av dine møbler på høvelbenken. Den", "fra et av dine møbler på høvelbenken. Det"], ["fra en av dine møbler", "fra et av dine møbler"], ["én av dine møbler", "ett av dine møbler"], ["er den ferdig med en gang", "er det ferdig med en gang"], ["møbel på høvelbenken hvis den har", "møbel på høvelbenken hvis det har"], ["byggedager. Den gir ingen", "byggedager. Det gir ingen"], ["er den reddet", "er det reddet"], ["på en av dine møbler", "på et av dine møbler"], ["Er det 0 igjen, er den ferdig", "Er det 0 igjen, er det ferdig"], ["❤ den er verdt", "❤ det er verdt"], ["kryss ved den på", "kryss ved det på"], ["Ved 0 er den ferdig", "Ved 0 er det ferdig"], ["🔥 DET", "🪑 DET"], ["🔥 Det", "🪑 Det"], ["Møbelmessen telles", "Når møbelmessen åpner, telles"], ["møbelmessen åpner får", "møbelmessen åpner, får"], ["møbelmessen åpner flytter", "møbelmessen åpner, flytter"], ["den fulle Snekkeriet", "hele Snekkeriet"], ["Skuff krever", "Skuffen krever"], ["Speil passer ikke i Skuff", "Speilet trengs ikke til skuffen"], ["Speil passer", "Speilet passer"], ["Skuff har", "Skuffen har"], ["på høvel på", "på høvelen på"], ["tar høvel", "tar en høvel"], ["den som skal bli ødelagt", "det som skal sages for kort"], ["da blir det ødelagt og kastet", "da faller møbelet fra hverandre og kastes"], ...TABT.no(["falt fra hverandre", "faller fra hverandre"], ["sage for kort på", "saget for kort på"])]
  },
  fi: {
    N: "Puuseppä|Oppipoika", B: "huonekalu|huonekalut", V: "Rakenna", O: "höyläpenkillä|höyläpenkki", U: "rakennuspäivä|rakennuspäivää", R: "huonekalukortti|huonekalukorttia", I: "tarvike|tarvikkeet", T: "tilauskirja", A: "puutavara­toimitus|Puutavara­toimitukset", F: "huonekalumessut|messujen avautuessa", W: "päivä", S: "Se huojuu", w: "Puumato",
    C: "Puusepän­mestari|Sähkö­työkalut|Ruuvi­puristimet|Kuulosuojaimet päähän|Bumerangi|Työkalut kiertävät|Kultavasara|Puumato|Oksa puussa|Sotkuinen työkalu­pakki|Pitkäkyntinen oppipoika|Sahattu liian lyhyeksi|Höyläpenkki varattu|Vaihtuneet piirustukset|Läikkynyt liima", M: "puu|saha|höylä|ruuvit|liima|peili", K: "laatikko|kirjahylly|meikkipöytä|vitriini­kaappi",
    Q: "Koko huonekalu­kauppa|Linna|Teatteri|Kirjasto|Näyttelijät|Hotelli|Koulu|Museo|Naapurit|Antiikki­kauppias", X: "Huonekalumessut avautuvat 24 päivän päästä. Ja parhaassa laudassasi on pieniä pyöreitä reikiä.", D: "kerää tarvikkeita, rakenna huonekaluja", Y: "Aloittaja on se, joka on viimeksi koonnut huonekalun. Vuoro siirtyy vasemmalle.", Z: "Joku tässä pöydässä aikoo sahata lautasi liian lyhyeksi.", L: "vasta höylätty puu", H: "sahanpurua sormissa",
    soft: [["Huonekalu menee pilalle", "Sahataan liian lyhyeksi"], ["🔥 SE HUOJUU", "🪑 SE HUOJUU"], ["🔥 Se huojuu", "🪑 Se huojuu"], ["lisäsi 1 rakennuspäivä:", "lisäsi 1 rakennuspäivän:"], ["lisäsi sinulle 1 rakennuspäivä:", "lisäsi sinulle 1 rakennuspäivän:"], ["Lisäsit 1 rakennuspäivä:", "Lisäsit 1 rakennuspäivän:"], ...TABT.fi(["hajosi", "hajoaa"], ["sahaus liian lyhyeksi pilaa"])]
  },
  en: {
    N: "Carpenter|Apprentice", B: "piece|pieces", V: "build|Build", O: "on the workbench|the workbench|workbench", U: "build day|build days", R: "plan|the plan|plans|furniture card|furniture cards", I: "item|items", T: "order book|the order book|order books", A: "a timber delivery|Timber deliveries", F: "the furniture fair|when the furniture fair opens", W: "day", S: "It wobbles", w: "the Woodworm",
    C: "The Master Carpenter|Power Tools|Clamps|Ear Protection On|Boomerang|Pass the Tools|The Golden Hammer|The Woodworm|Knot in the Wood|Toolbox Mess|Light-Fingered Apprentice|Sawn Too Short|Workbench Taken|Swapped Plans|Spilled Glue", M: "wood|saw|plane|screws|glue|mirror", K: "Drawer|Bookcase|Vanity Table|Display Cabinet",
    Q: "The Whole Store|The Castle|The Theatre|The Library|The Actors|The Hotel|The School|The Museum|The Neighbours|The Antique Dealer", X: "The furniture fair opens in 24 days. And there are small, round holes in your best board.", D: "collect tools, build furniture", Y: "Whoever most recently put a piece of furniture together starts. Play passes to the left.", Z: "Someone at this table is planning to saw your boards too short.", L: "freshly planed wood", H: "sawdust on their fingers",
    soft: [["Piece ruined", "Something gets sawn too short"], ["🔥 IT WOBBLES", "🪑 IT WOBBLES"], ["🔥 It wobbles", "🪑 It wobbles"], ["Drawer need wood, saw", "The drawer needs wood, a saw"], ["Drawer need", "The drawer needs"], ["Mirror does not go in Drawer", "The mirror does not go with the drawer"], ["Mirror does", "The mirror does"], ["Drawer have", "The drawer has"], ["only need plane", "only need a plane"], ["Tap plane", "Tap the plane"], ["takes plane", "takes a plane"], ["that should be ruined", "that gets sawn too short"], ["build days in the workbench", "build days on the workbench"], ["Pieces in the workbench", "Pieces on the workbench"], ...TABT.en(["fell apart", "fall apart", "falls apart"], ["saw a piece off", "sawed a piece off"])]
  }
};
