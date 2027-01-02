// Landmand: fire afgrøder, der gror på marken i nogle dage, før høstfesten begynder på dag 24. Glemmer man marken, er køerne løs
const { EGNE, TABT } = require('./skabelon');
const egne = [
  "Høstkalender",
  "Høstfesten begynder om 24 dage, og markerne er tomme. Landmand er et tema, hvor I samler frø, vand og maskiner, dyrker jorden og driller hinanden, til høstfesten begynder. Den med flest ❤ vinder.",
  "Få den bedste høst, du kan. Jo større afgrøde, jo flere ❤. Flest ❤, når høstfesten begynder, vinder.",
  "Om 24 dage begynder høstfesten. Start traktoren, og dyrk alt fra radiser til en hel solsikkemark. Ræven stjæler fra din plade, og haglen trommer på taget. Få hyrdehunden til at vogte, Bedstefar på gården til at hjælpe, og håb på Solskin. Og pas på, hvad du får på Byttemarkedet. Når høstfesten begynder, vinder den med flest ❤.",
  "Den, der sidst har spist en gulerod, begynder. Turen går til venstre.",
  "Høstfesten begynder om 24 dage. Og der er allerede hul i hegnet.",
  "Nogen ved dette bord har tænkt sig at slippe græshopperne løs på din mark.",
  "Hanen galer, det dufter af nyslået hø, og alle smiler lidt for venligt. Frøene forsvinder, så snart du vender ryggen til. Der står en tyr på marken uden forklaring. Nogen giver Ræven skylden. Nogen har jord under neglene.",
  "Og ovre fra marken lyder der et ganske svagt muh.",
  "Gårdens mester", "Årets landmand"
];
module.exports = {
  id: 'gaard', navn: 'Landmand', version: '2.85.0',
  readme: 'grow crops on the farm before the harvest festival',
  nyt: [
    "Nyt tema: Landmand. Dyrk jorden med traktor, plov og mejetærsker, og høst alt fra radiser til en hel solsikkemark, før høstfesten begynder. Pas på Ræven, og hold øje med køerne. Vælg det med knappen Tema.",
    "Nytt tema: Bonden. Bruka jorden med traktor, plog och skördetröska och skörda allt från rädisor till ett helt solrosfält innan skördefesten börjar. Se upp för Räven och håll ett öga på korna. Välj det med knappen Tema.",
    "Nytt tema: Bonden. Dyrk jorda med traktor, plog og skurtresker, og høst alt fra reddiker til en hel solsikkeåker før høstfesten begynner. Pass på Reven, og hold øye med kyrne. Velg det med knappen Tema.",
    "Uusi teema: Maatila. Viljele maata traktorilla, auralla ja leikkuupuimurilla ja korjaa kaikkea retiiseistä kokonaiseen auringonkukkapeltoon ennen sadonkorjuujuhlaa. Varo Kettua ja pidä lehmiä silmällä. Valitse se Teema-painikkeella.",
    "New theme: Farmer. Work the land with a tractor, plough and combine harvester, and grow everything from radishes to a whole sunflower field before the harvest festival. Watch out for the Fox, and keep an eye on the cows. Choose it with the Theme button."
  ],
  css: {
    accent: ['#39722f', '#21501c'], knap: ['#3a7030', '#234c1d', '#e9f3dd'], top: ['#3c7333', '#1f431b'], titel: ['#ffd84f', '#fff6d2'],
    kort: { MEL: '#c0392f', SUKKER: '#8f6a2c', SMØR: '#4f6b86', MANDLER: '#2f83b8', KRYDDERI: '#4f8a35', ÆG: '#c98a1e' }
  },
  ovn: [14, 16, 186, 116],
  da: {
    N: 'Landmand|Køkken­haven', B: 'en afgrøde|afgrøden|afgrøder|afgrøderne', V: 'dyrke afgrøden|dyrk afgrøden|dyrket', O: 'en mark|marken|marker|på marken', U: 'en groedag|groedagen|groedage|groedagene', tid: 'groetid|groetiden',
    D: 'saml frø, vand og maskiner, og dyrk jorden', T: 'en høstkasse|høstkassen|høstkasser|høstkasserne', rk: 'høstkort', I: 'forsyninger|forsyningskort', A: 'markedsdag|når der er markedsdag', F: 'høstfesten|når høstfesten begynder|høstfesten begynder', W: 'dag|dage|på dag', S: 'Køerne er løs', ikon: '🐄',
    C: 'Bedste­far på gården|Solskin|Drivhus|Hyrde­hunden vogter|Møg retur|Bytte­marked|Guld­traktoren|Ræven|Hagl|Rod i laden|Tyvagtig krage|Græs­hopper|Tyren på marken|Forbyttede frø|Mudder',
    M: 'traktor|frø|plov|vand|gødning|meje­tærsker', Md: 'traktoren|frøene|ploven|vandet|gødningen|mejetærskeren', K: 'Radiser|Majs|Hvede|Solsikke­mark', Kd: 'radiserne|majsen',
    Q: 'Hele gården|Bonde­familien|Mølleren|Bageren|Gård­butikken|Borgmesteren|Bedste­forældrene|Skole­klassen|Naboerne|Høstfestens jury',
    stop: 'lad hyrdehunden vogte', saet: 'dyrk', igang: 'på marken', faerdig: 'afgrøden er klar',
    braendt: { kort: 'en afgrøde bliver ædt', felt: 'der skal ædes af græshopper', inf: 'ødelægge', datid: 'ødelagde', saa: 'er tabt' },
    ekstra: { inf: 'sende hagl over', datid: 'sendte hagl over' },
    laas: { inf: 'sætte en tyr ud på', datid: 'satte en tyr ud på', knap: 'lok tyren væk' },
    klister: { kort: 'der er mudder på rækken', er: 'har mudder på rækken', felt: 'der skal have mudder på rækken', inf: 'smøre mudder på rækken hos', datid: 'smurte mudder på rækken hos', fri: 'vaske mudderet af', knap: 'vask mudderet af' },
    roeg: { datid: 'afgrøden blev trampet ned', nutid: 'bliver trampet ned', ramt: 'trampet ned' },
    tekst: {
      ...Object.fromEntries(EGNE.map((k, i) => [k, egne[i]])),
      "Bagetid (ure)": "Groetid (groedage)",
      "5 nye slags kort, hemmelige missioner og røg i køkkenet.": "5 nye slags kort, hemmelige missioner og køer, der kan slippe løs.",
      "Få drillekort og ingen røg i køkkenet.": "Få drillekort, og køerne bliver bag hegnet.",
      "<strong>Første gang?</strong> Start med Småknas. Det har færre slags kort og ingen røg i køkkenet, så du lærer hurtigt at bage. Bagefter er du klar til det fulde Juleknas.": "<strong>Første gang?</strong> Start med Køkkenhaven. Den har færre slags kort, og køerne bliver bag hegnet, så du lærer hurtigt at dyrke jorden. Bagefter er du klar til hele Landmand."
    }
  },
  sv: {
    N: "Bonden|Köks­trädgården", B: "gröda|grödan|grödor|grödorna", V: "odla|Odla", O: "på åkern|åkern|åker", U: "växtdag|växtdagar", R: "en odlingsplan|odlingsplanen|odlingsplaner|skördekort", I: "sak|saken|saker", T: "skördelåda|skördelådan|skördelådorna", A: "marknadsdag|marknadsdagar", F: "skördefesten|när skördefesten börjar", W: "dag", S: "Korna är lösa", w: "Räven",
    C: "Farfar på gården|Solsken|Växthus|Vall­hunden vaktar|Gödsel i retur|Byt­marknad|Guld­traktorn|Räven|Hagel|Röra i ladan|Tjuvaktig kråka|Gräs­hoppor|Tjuren på åkern|För­växlade frön|Lera", M: "traktor|frön|plog|vatten|gödsel|skörde­tröska", K: "Rädisor|Majs|Vete|Solros­fält",
    Q: "Hela gården|Bonde­familjen|Mjölnaren|Bagaren|Gårds­butiken|Borg­mästaren|Far- och morföräldrar|Skolklassen|Grannarna|Skördefestens jury", X: "Skördefesten börjar om 24 dagar. Och det är redan hål i staketet.", D: "samla frön, vatten och maskiner, odla grödor", Y: "Den som senast åt en morot börjar. Turen går åt vänster.", Z: "Någon vid det här bordet tänker släppa lös gräshopporna på din åker.", L: "nyslaget hö", H: "jord under naglarna",
    soft: [["En gröda förstörs", "En gröda äts upp"], ["🔥 KORNA", "🐄 KORNA"], ["🔥 Korna", "🐄 Korna"], ["Skördetröska passar inte i Rädisor", "Skördetröskan behövs inte till rädisor"], ["Skörde­tröska passar", "Skördetröskan passar"], ["🔥 {0} ropade", "🐄 {0} ropade"], ["blir klara i din nästa", "blir klar i din nästa"], ...TABT.sv(["trampades ned", "trampas ned"], ["trampa ned", "trampade ned"])]
  },
  no: {
    N: "Bonden|Kjøkken­hagen", B: "avling|avlingen|avlinger|avlingene", V: "dyrke|Dyrk", O: "på åkeren|åkeren|åker", U: "vekstdag|vekstdager", R: "en dyrkingsplan|dyrkingsplanen|dyrkingsplaner|avlingskort", I: "ting|tingen|ting", T: "høstkasse|høstkassen|høstkassene", A: "markedsdag|markedsdager", F: "høstfesten|når høstfesten begynner", W: "dag", S: "Kyrne er løse", w: "Reven",
    C: "Bestefar på gården|Solskinn|Drivhus|Gjeter­hunden vokter|Møkk i retur|Bytte­marked|Gull­traktoren|Reven|Hagl|Rot på låven|Tyvaktig kråke|Gress­hopper|Oksen på åkeren|Forbyttede frø|Gjørme", M: "traktor|frø|plog|vann|gjødsel|skur­tresker", K: "Reddiker|Mais|Hvete|Solsikke­åker",
    Q: "Hele gården|Bonde­familien|Mølleren|Bakeren|Gårds­butikken|Ordføreren|Beste­foreldrene|Skole­klassen|Naboene|Høstfestens jury", X: "Høstfesten begynner om 24 dager. Og det er allerede hull i gjerdet.", D: "samle frø, vann og maskiner, dyrk avlinger", Y: "Den som sist spiste en gulrot, begynner. Turen går til venstre.", Z: "Noen ved dette bordet har tenkt å slippe gresshoppene løs på åkeren din.", L: "nyslått høy", H: "jord under neglene",
    soft: [["En avling blir ødelagt", "En avling blir spist opp"], ["🔥 KYRNE", "🐄 KYRNE"], ["🔥 Kyrne", "🐄 Kyrne"], ["blir ferdige i din neste", "blir ferdig i din neste"], ["Høstfesten telles", "Når høstfesten begynner, telles"], ["høstfesten begynner får", "høstfesten begynner, får"], ["høstfesten begynner flytter", "høstfesten begynner, flytter"], ["begynner vinner", "begynner, vinner"],
      ...TABT.no(["tråkket ned", "blir tråkket ned"], ["tråkke ned", "tråkket ned"]), ["og {1} tråkket ned!", "og {1} ble tråkket ned!"], ["– {0} tråkket ned!", "– {0} ble tråkket ned!"], ["{1} tråkket ned hos", "{1} ble tråkket ned hos"], ["🔥 {0} ropte", "🐄 {0} ropte"]]
  },
  fi: {
    N: "Maatila|Kasvimaa", B: "sato|sadot", V: "Viljele", O: "pellolla|pelto", U: "kasvupäivä|kasvupäivää", R: "satokortti|satokorttia", I: "tarvike|tarvikkeet", T: "satolaatikko", A: "markkinapäivä|Markkinapäivät", F: "sadonkorjuujuhla|sadonkorjuujuhlan alkaessa", W: "päivä", S: "Lehmät karkasivat", w: "Kettu",
    C: "Ukki auttaa tilalla|Aurinko paistaa|Kasvi­huone|Paimen­koira vahtii|Lanta takaisin|Vaihto­markkinat|Kulta­traktori|Kettu varastaa|Rae­kuuro|Sotku ladossa|Varas­varis|Heinä­sirkat|Sonni pellolla|Vaihtuneet siemenet|Muta", M: "traktori|siemenet|aura|vesi|lannoite|leikkuu­puimuri", K: "retiisit|maissi|vehnä|auringon­kukat",
    Q: "Koko maatila|Maatilan perhe|Mylläri|Leipuri|Tila­puoti|Pormestari|Iso­vanhemmat|Koululuokka|Naapurit|Juhlan raati", X: "Sadonkorjuujuhla alkaa 24 päivän päästä. Ja aidassa on jo reikä.", D: "kerää tarvikkeita, viljele satoa", Y: "Aloittaja on se, joka on viimeksi syönyt porkkanan. Vuoro siirtyy vasemmalle.", Z: "Joku tässä pöydässä aikoo päästää heinäsirkat pellollesi.", L: "vastaniitetty heinä", H: "multaa kynsien alla",
    soft: [["Sato menee pilalle", "Sato syödään"], ["🔥 LEHMÄT", "🐄 LEHMÄT"], ["🔥 Lehmät", "🐄 Lehmät"], ["🔥 {0} huusi", "🐄 {0} huusi"], ["lisäsi 1 kasvupäivä:", "lisäsi 1 kasvupäivän:"], ["lisäsi sinulle 1 kasvupäivä:", "lisäsi sinulle 1 kasvupäivän:"], ["Lisäsit 1 kasvupäivä:", "Lisäsit 1 kasvupäivän:"], ["joten ne valmistuvat seuraavalla", "joten se valmistuu seuraavalla"], ["maissi antavat", "maissi antaa"], ...TABT.fi(["tallautui", "tallautuu"], ["heinäsirkkaparvi syö"])]
  },
  en: {
    N: "Farmer|Kitchen Garden", B: "crop|crops", V: "grow|Grow", O: "in the field|the field|field", U: "growing day|growing days", R: "field plan|the field plan|field plans|harvest card|harvest cards", I: "supply|supplies", T: "harvest crate|the harvest crate|harvest crates", A: "a market day|Market days", F: "the harvest festival|when the harvest festival begins", W: "day", S: "The cows are out", w: "the Fox",
    C: "Grandpa on the Farm|Sunshine|Greenhouse|Sheepdog on Guard|Muck Right Back|Swap Market|The Golden Tractor|The Fox|Hailstorm|Messy Barn|Thieving Crow|Locusts|Bull in the Field|Mixed-up Seeds|Mud", M: "tractor|seeds|plough|water|ferti­liser|combine", K: "Radishes|Sweet­corn|Wheat|Sun­flowers",
    Q: "The Whole Farm|The Farm Family|The Miller|The Baker|The Farm Shop|The Mayor|The Grand­parents|The School Class|The Neighbours|The Festival Jury", X: "The harvest festival begins in 24 days. And there is already a hole in the fence.", D: "collect seeds, water and machines, grow crops", Y: "Whoever ate a carrot most recently starts. Play passes to the left.", Z: "Someone at this table is planning to let the locusts loose on your field.", L: "fresh hay", H: "soil under their nails",
    soft: [["Crop ruined", "A crop is eaten"], ["🔥 THE COWS", "🐄 THE COWS"], ["🔥 The cows", "🐄 The cows"], ["🔥 {0} shouted", "🐄 {0} shouted"], ["that should be ruined", "that should be eaten"], ["Radishes need tractor", "Radishes need a tractor"], ["Combine does not go in Radishes", "The combine is not needed for radishes"], ["Combine does not", "The combine does not"], ["Sweet­corn have", "Sweet­corn has"], ["Sweet­corn give ", "Sweet­corn gives "], ["only need plough", "only need a plough"], ["Tap plough", "Tap the plough"], ["takes plough", "takes the plough"], ...TABT.en(["was trampled", "are trampled", "is trampled"], ["trample", "trampled"])]
  }
};
