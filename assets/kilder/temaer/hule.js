// Huler: fire huler, der bygges på byggepladsen i nogle dage, før hulenatten begynder på dag 24. Glemmer man byggepladsen, vælter hulen
const { EGNE, TABT } = require('./skabelon');
const egne = [
  "Hulekalender",
  "Den store hulenat er om 24 dage, og alle skal have et sted at sove. Huler er et tema, hvor I samler grene og tæpper, bygger huler og driller hinanden, til hulenatten begynder. Den med flest ❤ vinder.",
  "Byg de hyggeligste huler, du kan. Jo større hule, jo flere ❤. Flest ❤, når hulenatten begynder, vinder.",
  "Om 24 dage begynder hulenatten. Find grene og tæpper, og byg alt fra en sofahule til en hel huleborg. Egernet stjæler fra din plade, og vinden rusker i tæpperne. Spørg om kodeordet, få Storesøster til at hjælpe, og håb på, at Alle hjælper til. Og pas på, hvad du får, når Slikposen går rundt. Når hulenatten begynder, vinder den med flest ❤.",
  "Den, der sidst har sovet i en hule, begynder. Turen går til venstre.",
  "Hulenatten begynder om 24 dage. Og nogen har allerede taget din yndlingspude.",
  "Nogen ved dette bord har tænkt sig at starte en pudekamp i din hule.",
  "Lommelygterne blinker, det dufter af skumfiduser, og alle smiler lidt for venligt. Tæppet forsvinder, så snart du vender ryggen til. Der sover en kat på byggepladsen uden forklaring. Nogen giver Egernet skylden. Nogen har dun i håret.",
  "Og ovre fra byggepladsen lyder der en ganske svag knagen.",
  "Hulernes mester", "Årets hulebygger"
];
module.exports = {
  id: 'hule', navn: 'Huler', version: '2.86.0', ental: true,
  readme: 'build cosy dens before the big den night',
  nyt: [
    "Nyt tema: Huler. Saml grene, tæpper, snor, puder, lanterner og stiger, og byg alt fra en sofahule til en hel huleborg, før hulenatten begynder. Pas på Egernet, og hold øje med, om hulen vælter. Vælg det med knappen Tema.",
    "Nytt tema: Kojor. Samla grenar, filtar, snören, kuddar, lyktor och stegar och bygg allt från en soffkoja till en hel kojborg innan kojnatten börjar. Se upp för Ekorren och håll ett öga på kojan. Välj det med knappen Tema.",
    "Nytt tema: Hytter. Samle greiner, tepper, snorer, puter, lykter og stiger, og bygg alt fra en sofahytte til en hel hytteborg før hyttenatten begynner. Pass på Ekornet, og hold øye med hytten. Velg det med knappen Tema.",
    "Uusi teema: Majat. Kerää oksia, peittoja, narua, tyynyjä, lyhtyjä ja tikkaita ja rakenna kaikkea sohvamajasta kokonaiseen majalinnaan ennen majayötä. Varo Oravaa ja pidä majaa silmällä. Valitse se Teema-painikkeella.",
    "New theme: Dens. Collect sticks, blankets, string, cushions, lanterns and ladders, and build everything from a sofa den to a whole blanket castle before den night. Watch out for the Squirrel, and keep an eye on your den. Choose it with the Theme button."
  ],
  css: {
    accent: ['#4b4a94', '#302f68'], knap: ['#4a4a92', '#2d2d63', '#e9e8f7'], top: ['#3b3b7c', '#212150'], titel: ['#ffd76a', '#fff4d0'],
    kort: { MEL: '#8a5a34', SUKKER: '#c2413c', SMØR: '#b8862b', MANDLER: '#7a54a8', KRYDDERI: '#d17a1e', ÆG: '#3f8a63' }
  },
  ovn: [14, 16, 186, 116],
  da: {
    N: 'Huler|Tæppe­hulen', B: 'en hule|hulen|huler|hulerne', V: 'bygge hulen|byg hulen|bygget', O: 'en byggeplads|byggepladsen|byggepladser|på byggepladsen', U: 'en byggedag|byggedagen|byggedage|byggedagene', tid: 'byggetid|byggetiden',
    D: 'saml grene og tæpper, og byg huler', T: 'en hulebog|hulebogen|hulebøger|hulebøgerne', rk: 'hulekort', I: 'materialer|materialekort', A: 'regnvejrsdag|når det er regnvejrsdag', F: 'hulenatten|når hulenatten begynder|hulenatten begynder', W: 'dag|dage|på dag', S: 'Hulen vælter', ikon: '🛖',
    C: 'Store­søster|Alle hjælper til|Dobbelt­knob|Kode­ordet, tak|Pude retur|Slik­posen går rundt|Guld­lanternen|Egernet|Vind­stød|Rod i hulen|Lille­bror lister|Pude­kamp|Katten sover her|Forbyttede tæpper|Skum­fidus­klister',
    M: 'grene|tæppe|snor|puder|lanterne|stige', Md: 'grenene|tæppet|snoren|puderne|lanternen|stigen', K: 'Sofa­hule|Tipi|Træhule|Hule­borg', Kd: 'sofahulen|tipien',
    Q: 'Hele hule­byen|Hule­familien|Den hemmelige klub|Sø­røverne|Skov­troldene|Bamserne|Bedste­forældrene|Skole­klassen|Naboerne|Natte­ravnene',
    stop: 'spørg om kodeordet', saet: 'byg', igang: 'på byggepladsen', faerdig: 'hulen er klar',
    braendt: { kort: 'en hule vælter', felt: 'der skal vælte i pudekampen', inf: 'vælte', datid: 'væltede', saa: 'er tabt' },
    ekstra: { inf: 'sende et vindstød til', datid: 'sendte et vindstød til' },
    laas: { inf: 'lægge en kat på', datid: 'lagde en kat på', knap: 'lok katten væk' },
    klister: { kort: 'der er skumfidus på rækken', er: 'har skumfidus på rækken', felt: 'der skal have skumfidus på rækken', inf: 'smøre skumfidus på rækken hos', datid: 'smurte skumfidus på rækken hos', fri: 'vaske skumfidusen af', knap: 'vask skumfidusen af' },
    roeg: { datid: 'hulen væltede', nutid: 'vælter', ramt: 'væltet' },
    tekst: {
      ...Object.fromEntries(EGNE.map((k, i) => [k, egne[i]])),
      "Bagetid (ure)": "Byggetid (byggedage)",
      "5 nye slags kort, hemmelige missioner og røg i køkkenet.": "5 nye slags kort, hemmelige missioner og huler, der kan vælte.",
      "Få drillekort og ingen røg i køkkenet.": "Få drillekort, og hulerne bliver stående.",
      "<strong>Første gang?</strong> Start med Småknas. Det har færre slags kort og ingen røg i køkkenet, så du lærer hurtigt at bage. Bagefter er du klar til det fulde Juleknas.": "<strong>Første gang?</strong> Start med Tæppehulen. Den har færre slags kort, og hulerne bliver stående, så du lærer hurtigt at bygge. Bagefter er du klar til hele Huler."
    }
  },
  sv: {
    N: "Kojor|Filtkojan", B: "koja|kojan|kojor|kojorna", V: "bygga|Bygg", O: "på byggplatsen|byggplatsen|byggplats", U: "byggdag|byggdagar", R: "en kojritning|kojritningen|kojritningar|kojkort", I: "sak|saken|saker", T: "kojbok|kojboken|kojböckerna", A: "regndag|regndagar", F: "kojnatten|när kojnatten börjar", W: "dag", S: "Kojan rasar", w: "Ekorren",
    C: "Storasyster|Alla hjälper till|Dubbel­knut|Lösen­ordet, tack|Kudde i retur|Godis­påsen går runt|Guld­lyktan|Ekorren|Vind­by|Röra i kojan|Lillebror smyger|Kudd­krig|Katten sover här|För­växlade filtar|Marsh­mallow­klister", M: "grenar|filt|snöre|kuddar|lykta|stege", K: "Soffkoja|Tipi|Trädkoja|Kojborg",
    Q: "Hela koj­byn|Koj­familjen|Hemliga klubben|Pi­raterna|Skogs­trollen|Nallarna|Far- och morföräldrar|Skolklassen|Grannarna|Natt­ugglorna", X: "Kojnatten börjar om 24 dagar. Och någon har redan tagit din favoritkudde.", D: "samla grenar och filtar, bygg kojor", Y: "Den som senast sov i en koja börjar. Turen går åt vänster.", Z: "Någon vid det här bordet tänker starta ett kuddkrig i din koja.", L: "rostade marshmallows", H: "dun i håret",
    soft: [["En koja förstörs", "En koja rasar"], ["🔥 KOJAN", "🛖 KOJAN"], ["🔥 Kojan", "🛖 Kojan"], ["🔥 {0} ropade", "🛖 {0} ropade"], ["Soffkoja kräver", "Soffkojan kräver"], ["Stege passar inte i Soffkoja", "Stegen behövs inte till soffkojan"], ["Stege passar", "Stegen passar"], ["Soffkoja har", "Soffkojan har"], ["bara en snöre", "bara ett snöre"], ["Tipi har", "Tipin har"], ["och Tipi ger", "och tipin ger"], ...TABT.sv(["rasade", "rasar"], ["välta", "välte"])]
  },
  no: {
    N: "Hytter|Teppe­hytten", B: "hytte|hytten|hytter|hyttene", V: "bygge|Bygg", O: "på byggeplassen|byggeplassen|byggeplass", U: "byggedag|byggedager", R: "en hyttetegning|hyttetegningen|hyttetegninger|hyttekort", I: "ting|tingen|ting", T: "hyttebok|hytteboken|hyttebøkene", A: "regnværsdag|regnværsdager", F: "hyttenatten|når hyttenatten begynner", W: "dag", S: "Hytten velter", w: "Ekornet",
    C: "Storesøster|Alle hjelper til|Dobbelt­knute|Kode­ordet, takk|Pute i retur|Godte­posen går rundt|Gull­lykten|Ekornet|Vind­kast|Rot i hytten|Lillebror lister|Pute­krig|Katten sover her|Forbyttede tepper|Marsh­mallow­klister", M: "greiner|teppe|snor|puter|lykt|stige", K: "Sofa­hytte|Tipi|Trehytte|Hytte­borg",
    Q: "Hele hytte­byen|Hytte­familien|Den hemmelige klubben|Sjø­røverne|Skogs­trollene|Bamsene|Beste­foreldrene|Skole­klassen|Naboene|Natte­ravnene", X: "Hyttenatten begynner om 24 dager. Og noen har allerede tatt yndlingsputen din.", D: "samle greiner og tepper, bygg hytter", Y: "Den som sist sov i en hytte, begynner. Turen går til venstre.", Z: "Noen ved dette bordet har tenkt å starte en putekrig i hytten din.", L: "grillede marshmallows", H: "dun i håret",
    soft: [["En hytte blir ødelagt", "En hytte velter"], ["🔥 HYTTEN", "🛖 HYTTEN"], ["🔥 Hytten", "🛖 Hytten"], ["🔥 {0} ropte", "🛖 {0} ropte"], ["Hyttenatten telles", "Når hyttenatten begynner, telles"], ["hyttenatten begynner får", "hyttenatten begynner, får"], ["hyttenatten begynner flytter", "hyttenatten begynner, flytter"], ["begynner vinner", "begynner, vinner"], ["Sofa­hytte krever", "Sofahytten krever"], ["Stige passer ikke i Sofa­hytte", "Stigen trengs ikke til sofahytten"], ["Stige passer", "Stigen passer"], ["Sofa­hytte har", "Sofahytten har"], ["Tipi har", "Tipien har"], ["og Tipi gir", "og tipien gir"],
      ...TABT.no(["veltet", "velter"], ["velte", "veltet"])]
  },
  fi: {
    N: "Majat|Peitto­maja", B: "maja|majat", V: "Rakenna", O: "rakennuspaikalla|rakennuspaikka", U: "rakennuspäivä|rakennuspäivää", R: "majakortti|majakorttia", I: "tarvike|tarvikkeet", T: "majakirja", A: "sadepäivä|Sadepäivät", F: "majayö|majayön alkaessa", W: "päivä", S: "Maja sortuu", w: "Orava",
    C: "Isosisko auttaa|Kaikki auttavat|Tupla­solmu|Tunnus­sana, kiitos|Tyyny takaisin|Karkki­pussi kiertää|Kulta­lyhty|Orava varastaa|Tuulen­puuska|Sotku majassa|Pikku­veli hiipii|Tyyny­sota|Kissa nukkuu tässä|Vaihtuneet peitot|Vaahto­karkki­liima", M: "oksat|peitto|naru|tyynyt|lyhty|tikkaat", K: "sohva­maja|tiipii|puumaja|maja­linna",
    Q: "Koko maja­kylä|Maja­perhe|Salainen kerho|Meri­rosvot|Metsän­peikot|Nallet|Iso­vanhemmat|Koululuokka|Naapurit|Yökyöpelit", X: "Majayö alkaa 24 päivän päästä. Ja joku on jo vienyt lempityynysi.", D: "kerää tarvikkeita, rakenna majoja", Y: "Aloittaja on se, joka on viimeksi nukkunut majassa. Vuoro siirtyy vasemmalle.", Z: "Joku tässä pöydässä aikoo aloittaa tyynysodan majassasi.", L: "paahdetut vaahtokarkit", H: "untuvia hiuksissa",
    soft: [["Maja menee pilalle", "Maja kaatuu"], ["🔥 MAJA", "🛖 MAJA"], ["🔥 Maja", "🛖 Maja"], ["🔥 {0} huusi", "🛖 {0} huusi"], ["lisäsi 1 rakennuspäivä:", "lisäsi 1 rakennuspäivän:"], ["lisäsi sinulle 1 rakennuspäivä:", "lisäsi sinulle 1 rakennuspäivän:"], ["Lisäsit 1 rakennuspäivä:", "Lisäsit 1 rakennuspäivän:"], ["joten ne valmistuvat seuraavalla", "joten se valmistuu seuraavalla"], ["tiipii antavat", "tiipii antaa"], ["joten ne ovat heti valmiita. Ne antavat", "joten se on heti valmis. Se antaa"], ...TABT.fi(["sortui", "sortuu"], ["tyynysota kaataa"])]
  },
  en: {
    N: "Dens|Blanket Den", B: "den|dens", V: "build|Build", O: "on the building site|the building site|building site", U: "building day|building days", R: "den plan|the den plan|den plans|den card|den cards", I: "item|items", T: "den book|the den book|den books", A: "a rainy day|Rainy days", F: "den night|when den night begins", W: "day", S: "The den is falling down", w: "the Squirrel",
    C: "Big Sister|Everyone Helps|Double Knot|Password, Please|Cushion Right Back|Pass the Sweets|The Golden Lantern|The Squirrel|Gust of Wind|Messy Den|Sneaky Little Brother|Pillow Fight|The Cat Sleeps Here|Swapped Blankets|Marsh­mallow Goo", M: "sticks|blanket|string|cushions|lantern|ladder", K: "Sofa Den|Tepee|Tree House|Blanket Castle",
    Q: "The Whole Den Village|The Den Family|The Secret Club|The Pirates|The Forest Trolls|The Teddy Bears|The Grand­parents|The School Class|The Neighbours|The Night Owls", X: "Den night begins in 24 days. And someone has already taken your favourite cushion.", D: "collect sticks and blankets, build dens", Y: "Whoever slept in a den most recently starts. Play passes to the left.", Z: "Someone at this table is planning to start a pillow fight in your den.", L: "toasted marshmallows", H: "feathers in their hair",
    soft: [["Den ruined", "A den falls down"], ["🔥 THE DEN", "🛖 THE DEN"], ["🔥 The den", "🛖 The den"], ["🔥 {0} shouted", "🛖 {0} shouted"], ["Now there are 0 left, and Tepee", "Now there are 0 left, and the tepee"], ["Sofa Den need sticks, blanket and lantern", "The sofa den needs sticks, a blanket and a lantern"], ["Ladder does not go in Sofa Den", "The ladder is not needed for the sofa den"], ["Ladder does not", "The ladder does not"], ["Sofa Den have no building days, so they are done at once. They are worth", "The sofa den has no building days, so it is done at once. It is worth"], ["Tepee have", "The tepee has"], ["Tepee has", "The tepee has"], ["Tepee give ", "the tepee gives "], ["the tepee give ", "the tepee gives "], ["Sofa Den has no", "The sofa den has no"], ["Sofa Den have no building days, so it is", "The sofa den has no building days, so it is"], ["Tap string", "Tap the string"], ["takes string", "takes the string"], ["that should be ruined", "that should be knocked down"], ...TABT.en(["fell down", "fall down", "falls down"], ["knock down", "knocked down"])]
  }
};
