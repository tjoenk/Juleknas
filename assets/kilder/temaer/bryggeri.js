// Bryggeri: fire øl, der skal gære færdig, før ølfestivalen åbner på dag 24. Glemmer man gæringstanken, bliver øllet surt
const { EGNE, TABT } = require('./skabelon');
const egne = [
  "Festivalkalender",
  "Byens ølfestival åbner om 24 dage, og alle tanke er tomme. Bryggeri er et tema, hvor I samler råvarer, brygger øl og driller hinanden frem til festivalen. Den med flest ❤ vinder.",
  "Bryg så mange gode øl, du kan. Jo mørkere øl, jo flere ❤. Flest ❤, når festivalen åbner, vinder.",
  "Om 24 dage åbner ølfestivalen. Saml råvarer, og bryg alt fra fadøl til en mørk lagerøl. Rotten stjæler fra din plade, og der er alt for koldt i kælderen. Lås kælderen, få Brygmesteren til at hjælpe, og hæld Turbogær i tanken. Og pas på, hvad du får i Smagsprøver. Når festivalen åbner, vinder den med flest ❤.",
  "Den, der sidst har skålet, begynder. Turen går til venstre.",
  "Ølfestivalen åbner om 24 dage. Og der pusler noget bag maltsækkene.",
  "Nogen ved dette bord har tænkt sig at slå hul i din tønde.",
  "Der dufter af malt og humle, kobberkedlerne er pudset, og alle smiler lidt for venligt. Gæren forsvinder, så snart du vender ryggen til. Ventilen stopper uden forklaring. Nogen giver rotten skylden. Nogen har skum på overlæben.",
  "Og nede i gæringstanken er noget ganske stille ved at blive surt.",
  "Festivalens stjerne", "Årets brygger"
];
module.exports = {
  id: 'bryggeri', navn: 'Bryggeri', version: '2.73.0', ental: true,
  readme: 'brew beer for the town festival',
  nyt: [
    "Nyt tema: Bryggeri. Bland malt og humle, og bryg alt fra fadøl til mørk lagerøl, før ølfestivalen åbner. Pas på Rotten og hullet i tønden. Vælg det med knappen Tema.",
    "Nytt tema: Bryggeriet. Blanda malt och humle och brygg allt från fatöl till mörk lager innan ölfestivalen öppnar. Se upp för Råttan och hålet i tunnan. Välj det med knappen Tema.",
    "Nytt tema: Bryggeriet. Bland malt og humle, og brygg alt fra fatøl til mørk lagerøl før ølfestivalen åpner. Pass på Rotta og hullet i tønna. Velg det med knappen Tema.",
    "Uusi teema: Panimo. Sekoita mallasta ja humalaa ja pane kaikkea tynnyrioluesta tummaan lageriin ennen olutfestivaalia. Varo Rottaa ja reikää tynnyrissä. Valitse se Teema-painikkeella.",
    "New theme: Brewery. Mix malt and hops and brew everything from draught beer to dark lager before the beer festival opens. Watch out for the Rat and the leaking barrel. Choose it with the Theme button."
  ],
  css: {
    accent: ['#a8481a', '#74300f'], knap: ['#3c6b34', '#284a23', '#e9f1e2'], top: ['#b8692a', '#5c2f14'], titel: ['#f8c044', '#fff4d0'],
    kort: { MEL: '#b07a24', SUKKER: '#4f8a2f', SMØR: '#2a78a8', MANDLER: '#8a5fa8', KRYDDERI: '#7a4a26', ÆG: '#d08a0c' }
  },
  ovn: [14, 16, 186, 128],
  da: {
    N: 'Bryggeri|Mikrobryg', B: 'en øl|øllen|øl|øllene', V: 'brygge øl|bryg øllen|brygget', O: 'en gæringstank|gæringstanken|gæringstanke|i gæringstanken', U: 'en gæringsdag|gæringsdagen|gæringsdage|gæringsdagene', tid: 'gæringstid|gæringstiden',
    D: 'saml råvarer, og bryg øl', T: 'ølkasse|ølkassen|ølkasser|ølkasserne', rk: 'ølkort', I: 'råvarer|råvarekort', A: 'maltlevering|når der er maltlevering', F: 'festivalen åbner|når festivalen åbner|festivalen åbner', W: 'dag|dage|på dag', S: 'surt øl', ikon: '🍺',
    C: 'Brygmesteren|Turbogær|Ekstra varme|Kælderen er låst|Skum i hovedet|Smagsprøver|Guldkruset|Rotten|Kold kælder|Rod på lageret|Tørstig turist|Hul i tønden|Stoppet ventil|Forbyttede etiketter|Klistret malt',
    M: 'malt|humle|kildevand|gær|træfad|honning', Md: 'malten|humlen|kildevandet|gæren|træfadet|honningen', K: 'Fadøl|Pilsner|Honningøl|Mørk lagerøl', Kd: 'fadøllen|pilsneren',
    Q: 'Hele festivalen|Kroen|Stamgæsterne|Ølsmagerne|Spillemændene|Fiskerne|Slots­kælderen|Bryllups­festen|Høstfesten|Fagforeningen',
    stop: 'lås kælderen', saet: 'bryg', igang: 'i gæringstanken', faerdig: 'klar til festivalen',
    braendt: { kort: 'der går hul i en tønde', felt: 'der skal have hul i tønden', inf: 'slå hul i tønden hos', datid: 'slog hul i tønden hos', saa: 'må brygges forfra' },
    ekstra: { inf: 'køle kælderen ned hos', datid: 'kølede kælderen ned hos' },
    laas: { inf: 'stoppe ventilen på', datid: 'stoppede ventilen på', knap: 'rens ventilen' },
    klister: { kort: 'rækken klistrer fast i malt', er: 'klistrer fast i malt', felt: 'der skal klistre fast', inf: 'spilde klistret malt hos', datid: 'spildte klistret malt hos', fri: 'vaske malten af', knap: 'vask den af' },
    roeg: { datid: 'øllet blev surt', nutid: 'bliver til surt øl', ramt: 'sur' },
    tekst: {
      ...Object.fromEntries(EGNE.map((k, i) => [k, egne[i]])),
      "Få drillekort og ingen røg i køkkenet.": "Få drillekort og intet surt øl.",
      "<strong>Første gang?</strong> Start med Småknas. Det har færre slags kort og ingen røg i køkkenet, så du lærer hurtigt at bage. Bagefter er du klar til det fulde Juleknas.": "<strong>Første gang?</strong> Start med Mikrobryg. Det har færre slags kort og intet surt øl, så du lærer hurtigt at brygge. Bagefter er du klar til hele Bryggeri.",
      "Lås en andens tomme ovn. Rækken kan stadig fyldes, men ikke bages. Ejeren låser op i sin egen tur med 2 ens ingredienser fra hånd eller plade. Kortet ligger på ovnen, til der er betalt, og kasseres så.": "Stop ventilen på en andens tomme gæringstank. Rækken kan stadig fyldes, men øllen kan ikke brygges. Ejeren renser ventilen i sin egen tur med 2 ens ting fra hånd eller plade. Kortet ligger på gæringstanken, til der er betalt, og kasseres så."
    }
  },
  sv: {
    N: "Bryggeriet|Mikrobrygd", B: "öl|ölen|öl|ölen", V: "brygga|Brygg", O: "i jästanken|jästanken|jästank", U: "jäsdag|jäsdagar", R: "en bryggplan|bryggplanen|bryggplaner|ölkort", I: "råvara|råvaran|råvaror", T: "ölback|ölbacken|ölbackarna", A: "maltleverans|dagar med maltleverans", F: "ölfestivalen|när festivalen öppnar", W: "dag", S: "Sur öl", w: "Råttan",
    C: "Brygg­mästaren|Turbojäst|Extra värme|Källaren är låst|Skum i ansiktet|Smakprov|Guldsejdeln|Råttan|Kall källare|Röra i lagret|Törstig turist|Hål i tunnan|Igensatt ventil|För­växlade etiketter|Klibbig malt", M: "malt|humle|källvatten|jäst|träfat|honung", K: "Fatöl|Pilsner|Honungsöl|Mörk lager",
    Q: "Hela festivalen|Värdshuset|Stam­gästerna|Ölprovarna|Spelmännen|Fiskarna|Slotts­källaren|Bröllops­festen|Skördefesten|Fack­föreningen", X: "Ölfestivalen öppnar om 24 dagar. Och det prasslar bakom maltsäckarna.", D: "samla råvaror, brygg öl", Y: "Den som skålade senast börjar. Turen går åt vänster.", Z: "Någon vid det här bordet tänker slå hål i din tunna.", L: "malt och humle", H: "skum på överläppen",
    soft: [["En öl förstörs", "Det blir hål i en tunna"], ["🔥 SUR ÖL", "🍺 SUR ÖL"], ["🔥 Sur öl", "🍺 Sur öl"], ["Fatöl kräver", "Fatölen kräver"], ["Honung passar inte i Fatöl", "Honungen behövs inte till fatölen"], ["Honung passar", "Honungen passar"], ["Fatöl har", "Fatölen har"], ["på källvatten på", "på källvattnet på"], ["saknar bara en källvatten", "saknar bara källvatten"], ["den öl som ska förstöras", "den öl som ska få hål i tunnan"], ["då förstörs din öl och slängs", "då blir din öl sur och slängs"], ...TABT.sv(["blev sur", "blir sura"], ["slå hål i tunnan med", "slog hål i tunnan med"])]
  },
  no: {
    N: "Bryggeriet|Mikrobrygg", B: "øl|ølen|øl|ølene", V: "brygge|Brygg", O: "i gjæringstanken|gjæringstanken|gjæringstank", U: "gjæringsdag|gjæringsdager", R: "en bryggeplan|bryggeplanen|bryggeplaner|ølkort", I: "råvare|råvaren|råvarer", T: "ølkasse|ølkassen|ølkassene", A: "maltlevering|dager med maltlevering", F: "ølfestivalen|når festivalen åpner", W: "dag", S: "Surt øl", w: "Rotta",
    C: "Brygge­mesteren|Turbogjær|Ekstra varme|Kjelleren er låst|Skum i ansiktet|Smaksprøver|Gullkruset|Rotta|Kald kjeller|Rot på lageret|Tørst turist|Hull i tønna|Tett ventil|Forbyttede etiketter|Klissete malt", M: "malt|humle|kildevann|gjær|trefat|honning", K: "Fatøl|Pilsner|Honningøl|Mørk lagerøl",
    Q: "Hele festivalen|Vertshuset|Stamgjestene|Ølsmakerne|Spelemennene|Fiskerne|Slotts­kjelleren|Bryllups­festen|Høstfesten|Fagforeningen", X: "Ølfestivalen åpner om 24 dager. Og noe rasler bak maltsekkene.", D: "samle råvarer, brygg øl", Y: "Den som sist skålte, begynner. Turen går til venstre.", Z: "Noen ved dette bordet har tenkt å slå hull i tønna di.", L: "malt og humle", H: "skum på overleppen",
    soft: [["En øl blir ødelagt", "Det blir hull i en tønne"], ["🔥 SURT ØL", "🍺 SURT ØL"], ["🔥 Surt øl", "🍺 Surt øl"], ["Ølfestivalen telles", "Når festivalen åpner, telles"], ["festivalen åpner får", "festivalen åpner, får"], ["festivalen åpner flytter", "festivalen åpner, flytter"], ["den fulle Bryggeriet", "det fulle Bryggeriet"], ["Fatøl krever", "Fatølen krever"], ["Honning passer ikke i Fatøl", "Honningen trengs ikke til fatølen"], ["Honning passer", "Honningen passer"], ["Fatøl har", "Fatølen har"], ["på kildevann på", "på kildevannet på"], ["mangler bare en kildevann", "mangler bare kildevann"], ["den som skal bli ødelagt", "den som skal få hull i tønna"], ["da blir det ødelagt og kastet", "da blir ølet surt og kastes"], ...TABT.no(["ble sur", "blir sure"], ["slå hull i tønna med", "slo hull i tønna med"])]
  },
  fi: {
    N: "Panimo|Pienpanimo", B: "olut|oluet", V: "Pane olut", O: "käymistankissa|käymistankki", U: "käymispäivä|käymispäivää", R: "olutkortti|olutkorttia", I: "raaka-aine|raaka-aineet", T: "olutkori", A: "mallastoimitus|Mallastoimitukset", F: "olutfestivaali|festivaalin avautuessa", W: "päivä", S: "Olut happanee", w: "Rotta",
    C: "Panimo­mestari|Turbohiiva|Lisälämpö|Kellari lukossa|Vaahtoa naamaan|Maistiaiset|Kultatuoppi|Rotta|Kylmä kellari|Sotku varastossa|Janoinen turisti|Reikä tynnyrissä|Tukkeutunut venttiili|Vaihtuneet etiketit|Tahmea mallas", M: "mallas|humala|lähdevesi|hiiva|puutynnyri|hunaja", K: "tynnyri­olut|pilsneri|hunajaolut|tumma lager",
    Q: "Koko festivaali|Majatalo|Kanta-asiakkaat|Oluen­maistajat|Pelimannit|Kalastajat|Linnan­kellari|Hääjuhla|Sadonkorjuu­juhla|Ammattiliitto", X: "Olutfestivaali avautuu 24 päivän päästä. Ja mallassäkkien takana rapisee.", D: "kerää raaka-aineita, pane olutta", Y: "Aloittaja on se, joka on viimeksi kohottanut maljan. Vuoro siirtyy vasemmalle.", Z: "Joku tässä pöydässä aikoo lyödä reiän tynnyriisi.", L: "mallas ja humala", H: "vaahtoa ylähuulessa",
    soft: [["Olut menee pilalle", "Tynnyriin tulee reikä"], ["🔥 OLUT HAPPANEE", "🍺 OLUT HAPPANEE"], ["🔥 Olut happanee", "🍺 Olut happanee"], ...TABT.fi(["happamaksi meni", "happanee"], ["puhkaistaan tynnyri"])]
  },
  en: {
    N: "Brewery|Microbrew", B: "beer|beers", V: "brew|Brew", O: "in the fermenting tank|the fermenting tank|fermenting tank", U: "fermenting day|fermenting days", R: "brew sheet|the brew sheet|brew sheets|beer card|beer cards", I: "item|items", T: "beer crate|the beer crate|beer crates", A: "a malt delivery|Malt deliveries", F: "the beer festival|when the festival opens", W: "day", S: "Sour beer", w: "the Rat",
    C: "The Brewmaster|Turbo Yeast|Extra Heat|Cellar Locked|Foam in the Face|Tasting Round|Golden Tankard|The Rat|Cold Cellar|Messy Storeroom|Thirsty Tourist|Leaking Barrel|Blocked Valve|Swapped Labels|Sticky Malt", M: "malt|hops|spring water|yeast|wooden barrel|honey", K: "Draught Beer|Pilsner|Honey Beer|Dark Lager",
    Q: "The Whole Festival|The Inn|The Regulars|The Beer Tasters|The Fiddlers|The Fishermen|The Castle Cellar|The Wedding Party|The Harvest Feast|The Trade Union", X: "The beer festival opens in 24 days. And something is rustling behind the malt sacks.", D: "collect ingredients, brew beer", Y: "Whoever last said cheers starts. Play passes to the left.", Z: "Someone at this table is planning to knock a hole in your barrel.", L: "malt and hops", H: "foam on their upper lip",
    soft: [["place, beer or", "place, brew or"], ["Beer ruined", "A barrel springs a leak"], ["🔥 SOUR BEER", "🍺 SOUR BEER"], ["🔥 Sour beer", "🍺 Sour beer"], ["Draught Beer need malt", "The draught beer needs malt"], ["and wooden barrel", "and a wooden barrel"], ["Honey does not go in Draught Beer", "The honey does not go in the draught beer"], ["Honey does", "The honey does"], ["Draught Beer have", "The draught beer has"], ["Tap spring", "Tap the spring"], ["that should be ruined", "that should spring a leak"], ...TABT.en(["turned sour", "turn sour", "turns sour"], ["knock a hole in the barrel with", "knocked a hole in the barrel with"])]
  }
};
