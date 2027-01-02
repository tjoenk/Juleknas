// Brandmand: fire brande med slukketid i timer, før der er åbent hus på brandstationen på dag 24. Glemmer man brandstedet, blusser branden op igen
const { EGNE, TABT } = require('./skabelon');
const egne = [
  "Brandkalender",
  "Der er åbent hus på brandstationen om 24 dage, og logbogen er tom. Brandmand er et tema, hvor I samler udstyr, slukker brande og driller hinanden, til åbent hus begynder. Den med flest ❤ vinder.",
  "Sluk så mange brande, du kan. Jo større brand, jo flere ❤. Flest ❤, når åbent hus begynder, vinder.",
  "Om 24 dage er der åbent hus på brandstationen. Spring i støvlerne, og sluk alt fra en skraldespand til en skovbrand. Gnisten stjæler fra din plade, og der er kraftig blæst på vej. Luk brandspjældet, få Brandchefen til at hjælpe, og send en Vandflyver af sted. Og pas på, hvad du får i Spandekæden. Når åbent hus begynder, vinder den med flest ❤.",
  "Den, der sidst har pustet et lys ud, begynder. Turen går til venstre.",
  "Der er åbent hus på brandstationen om 24 dage. Og der lugter en lille smule brændt.",
  "Nogen ved dette bord har tænkt sig at lade det brænde helt ud hos dig.",
  "Klokken ringer, støvlerne står klar, og alle smiler lidt for venligt. Slangen forsvinder, så snart du vender ryggen til. Vejen er spærret uden forklaring. Nogen giver Gnisten skylden. Nogen har sod på fingrene.",
  "Og ovre fra brandstedet lyder der en ganske svag knitren.",
  "Brandstationens helt", "Årets brandmand"
];
module.exports = {
  id: 'brand', navn: 'Brandmand', version: '2.78.0', ental: true,
  readme: 'put out fires before the open day at the fire station',
  nyt: [
    "Nyt tema: Brandmand. Sluk alt fra en skraldespand til en skovbrand, før der er åbent hus på brandstationen. Pas på Gnisten, og hold øje med gløderne. Vælg det med knappen Tema.",
    "Nytt tema: Brandkåren. Släck allt från en papperskorg till en skogsbrand innan brandstationen har öppet hus. Se upp för Gnistan och håll ett öga på glöden. Välj det med knappen Tema.",
    "Nytt tema: Brannvesenet. Slukk alt fra en søppelbøtte til en skogbrann før brannstasjonen har åpent hus. Pass på Gnisten, og hold øye med glørne. Velg det med knappen Tema.",
    "Uusi teema: Palokunta. Sammuta kaikki roskiksesta metsäpaloon ennen paloaseman avoimia ovia. Varo Kipinää ja pidä silmällä hiillosta. Valitse se Teema-painikkeella.",
    "New theme: Firefighter. Put out everything from a bin fire to a forest fire before the open day at the fire station. Watch out for the Spark, and keep an eye on the embers. Choose it with the Theme button."
  ],
  css: {
    accent: ['#2f6f9e', '#1d4b6e'], knap: ['#b5302a', '#7e1d19', '#fbe6e2'], top: ['#b23a2e', '#6e1d18'], titel: ['#ffcf4d', '#fff4cf'],
    kort: { MEL: '#bd382e', SUKKER: '#c9851f', SMØR: '#8a6a1c', MANDLER: '#4b6672', KRYDDERI: '#2d7fb8', ÆG: '#77539c' }
  },
  ovn: [14, 16, 186, 116],
  da: {
    N: 'Brandmand|Juniorbrandmand', B: 'en brand|branden|brande|brandene', V: 'slukke branden|sluk branden|slukket', O: 'et brandsted|brandstedet|brandsteder|på brandstedet', U: 'en time|timen|timer|timerne', tid: 'slukketid|slukketiden',
    D: 'saml udstyr, og sluk brande', T: 'logbog|logbogen|logbøger|logbøgerne', rk: 'brandkort', I: 'udstyr|udstyrskort', A: 'tankvogn|når tankvognen kommer', F: 'åbent hus begynder|når åbent hus begynder|åbent hus begynder', W: 'dag|dage|på dag', S: 'Der er gløder endnu', ikon: '🧯',
    C: 'Brandchefen|Vandflyver|Skum­slukker|Brandspjældet er lukket|Vinden vender|Spandekæden|Guldhjelmen|Gnisten|Kraftig blæst|Rod i brandbilen|Nysgerrig nabo|Totalt udbrændt|Vejen er spærret|Forbyttede adresser|Knude på slangen',
    M: 'brandbil|slange|hjelm|ilt­maske|vand|stige', Md: 'brandbilen|slangen|hjelmen|iltmasken|vandet|stigen', K: 'Skraldespand|Bilbrand|Husbrand|Skovbrand', Kd: 'skraldespanden|bilbranden',
    Q: 'Hele kommunen|Skovfogeden|Husejerne|Camping­pladsen|Motorvejen|Borgmesteren|Skolen|Spejderne|Bilklubben|Sommerhusene',
    stop: 'luk spjældet', saet: 'ryk ud', igang: 'på brandstedet', faerdig: 'branden er slukket',
    braendt: { kort: 'en brand brænder helt ud', felt: 'der skal brænde helt ud', inf: 'lade det brænde helt ud hos', datid: 'lod det brænde helt ud hos', saa: 'er tabt' },
    ekstra: { inf: 'puste til ilden hos', datid: 'pustede til ilden hos' },
    laas: { inf: 'spærre vejen til', datid: 'spærrede vejen til', knap: 'ryd vejen' },
    klister: { kort: 'der er knude på slangen', er: 'har knude på slangen', felt: 'der skal have knude på slangen', inf: 'slå knude på slangen hos', datid: 'slog knude på slangen hos', fri: 'binde knuden op', knap: 'bind den op' },
    roeg: { datid: 'branden blussede op igen', nutid: 'blusser op igen', ramt: 'blusset op' },
    tekst: {
      ...Object.fromEntries(EGNE.map((k, i) => [k, egne[i]])),
      "Bagetid (ure)": "Slukketid (timer)",
      "Hvilken kage samles først?": "Hvilken brand slukkes først?",
      "5 nye slags kort, hemmelige bestillinger og røg i køkkenet.": "5 nye slags kort, hemmelige bestillinger og brande, der blusser op igen.",
      "Få drillekort og ingen røg i køkkenet.": "Få drillekort og ingen brande, der blusser op igen.",
      "<strong>Første gang?</strong> Start med Småknas. Det har færre slags kort og ingen røg i køkkenet, så du lærer hurtigt at bage. Bagefter er du klar til det fulde Juleknas.": "<strong>Første gang?</strong> Start med Juniorbrandmand. Det har færre slags kort og ingen brande, der blusser op igen, så du lærer hurtigt at slukke. Bagefter er du klar til hele Brandmand.",
      "Lås en andens tomme ovn. Rækken kan stadig fyldes, men ikke bages. Ejeren låser op i sin egen tur med 2 ens ingredienser fra hånd eller plade. Kortet ligger på ovnen, til der er betalt, og kasseres så.": "Spær vejen til en andens tomme brandsted. Rækken kan stadig fyldes, men branden kan ikke slukkes. Ejeren rydder vejen i sin egen tur med 2 ens ting fra hånd eller plade. Kortet ligger på brandstedet, til der er betalt, og kasseres så."
    }
  },
  sv: {
    N: "Brandkåren|Juniorbrandkår", B: "brand|branden|bränder|bränderna", V: "släcka|Släck", O: "på brandplatsen|brandplatsen|brandplats", U: "timme|timmar", R: "en insatsplan|insatsplanen|insatsplaner|brandkort", I: "sak|saken|saker", T: "loggbok|loggboken|loggböckerna", A: "tankbil|dagar med tankbil", F: "öppet hus|när öppet hus börjar", W: "dag", S: "Det glöder fortfarande", w: "Gnistan",
    C: "Brandchefen|Vattenflygplan|Skumsläckare|Brandspjället är stängt|Vinden vänder|Hinkkedjan|Guldhjälmen|Gnistan|Kraftig blåst|Röra i brandbilen|Nyfiken granne|Totalt utbränt|Vägen är spärrad|För­växlade adresser|Knut på slangen", M: "brandbil|slang|hjälm|syrgas­mask|vatten|stege", K: "Papperskorg|Bilbrand|Husbrand|Skogsbrand",
    Q: "Hela kommunen|Skogvaktaren|Husägarna|Camping­platsen|Motorvägen|Borg­mästaren|Skolan|Scouterna|Bilklubben|Sommar­stugorna", X: "Brandstationen har öppet hus om 24 dagar. Och det luktar lite bränt.", D: "samla utrustning, släck bränder", Y: "Den som senast blåste ut ett ljus börjar. Turen går åt vänster.", Z: "Någon vid det här bordet tänker låta det brinna ut hos dig.", L: "våt sand", H: "sot på fingrarna",
    soft: [["En brand förstörs", "En brand brinner ut"], ["🔥 DET", "🧯 DET"], ["🔥 Det", "🧯 Det"], ["Vilken brand samlas", "Vilken brand släcks"], ["och släcka:", "och släck:"], ["och det har Bo", "och den har Bo"], ["när det är tankbil", "när tankbilen kommer"], ["då det är tankbil", "då tankbilen kommer"], ["Papperskorg kräver", "Papperskorgen kräver"], ["Stege passar inte i Papperskorg", "Stegen behövs inte till papperskorgen"], ["Stege passar", "Stegen passar"], ["Papperskorg har", "Papperskorgen har"], ["på hjälm på", "på hjälmen på"], ["tar hjälm", "tar en hjälm"], ["den brand som ska förstöras", "den brand som ska brinna ut"], ["då förstörs din brand och slängs", "då blossar din brand upp igen och slängs"], ...TABT.sv(["blossade upp igen", "blossar upp igen"], ["låta allt brinna ut i", "lät allt brinna ut i"])]
  },
  no: {
    N: "Brannvesenet|Juniorbrannvesen", B: "brann|brannen|branner|brannene", V: "slukke|Slukk", O: "på brannstedet|brannstedet|brannsted", U: "time|timer", R: "en innsatsplan|innsatsplanen|innsatsplaner|brannkort", I: "ting|tingen|ting", T: "loggbok|loggboken|loggbøkene", A: "tankbil|dager med tankbil", F: "åpent hus|når åpent hus begynner", W: "dag", S: "Det gløder ennå", w: "Gnisten",
    C: "Brannsjefen|Vannfly|Skumslukker|Brannspjeldet er lukket|Vinden snur|Bøttekjeden|Gullhjelmen|Gnisten|Kraftig vind|Rot i brannbilen|Nysgjerrig nabo|Totalt utbrent|Veien er sperret|Forbyttede adresser|Knute på slangen", M: "brannbil|slange|hjelm|oksygen­maske|vann|stige", K: "Søppelbøtte|Bilbrann|Husbrann|Skogbrann",
    Q: "Hele kommunen|Skogvokteren|Huseierne|Camping­plassen|Motorveien|Ordføreren|Skolen|Speiderne|Bilklubben|Hyttene", X: "Brannstasjonen har åpent hus om 24 dager. Og det lukter litt brent.", D: "samle utstyr, slukk branner", Y: "Den som sist blåste ut et lys, begynner. Turen går til venstre.", Z: "Noen ved dette bordet har tenkt å la det brenne ut hos deg.", L: "våt sand", H: "sot på fingrene",
    soft: [["En brann blir ødelagt", "En brann brenner ut"], ["🔥 DET", "🧯 DET"], ["🔥 Det", "🧯 Det"], ["Hvilken brann samles", "Hvilken brann slukkes"], ["når det er tankbil", "når tankbilen kommer"], ["den runden det er tankbil", "den runden tankbilen kommer"], ["Noen ganger er det tankbil", "Noen ganger kommer tankbilen"], ["og det har Bo", "og den har Bo"], ["Åpent hus telles", "Når åpent hus begynner, telles"], ["åpent hus begynner får", "åpent hus begynner, får"], ["åpent hus begynner flytter", "åpent hus begynner, flytter"], ["den fulle Brannvesenet", "hele Brannvesenet"], ["Søppelbøtte krever", "Søppelbøtten krever"], ["Stige passer ikke i Søppelbøtte", "Stigen trengs ikke til søppelbøtten"], ["Stige passer", "Stigen passer"], ["Søppelbøtte har", "Søppelbøtten har"], ["på hjelm på", "på hjelmen på"], ["tar hjelm", "tar en hjelm"], ["den som skal bli ødelagt", "den som skal brenne ut"], ["da blir det ødelagt og kastet", "da blusser brannen opp igjen og kastes"], ["et tom brannsted", "et tomt brannsted"], ["en tom brannsted", "et tomt brannsted"], ["Brannstedet din", "Brannstedet ditt"], ...TABT.no(["blusset opp igjen", "blusser opp igjen"], ["la alt brenne ut i", "lot alt brenne ut i"])]
  },
  fi: {
    N: "Palokunta|Nuoriso­palokunta", B: "palo|palot", V: "Sammuta", O: "palopaikalla|palopaikka", U: "tunti|tuntia", R: "palokortti|palokorttia", I: "varuste|varusteet", T: "lokikirja", A: "säiliöauto|Säiliöautot", F: "avoimet ovet|avointen ovien alkaessa", W: "päivä", S: "Se kytee yhä", w: "Kipinä",
    C: "Palo­päällikkö|Sammutus­lentokone|Vaahto­sammutin|Palopelti kiinni|Tuuli kääntyy|Ämpäriketju|Kultakypärä|Kipinä|Kova tuuli|Sotku paloautossa|Utelias naapuri|Täysin palanut|Tie poikki|Vaihtuneet osoitteet|Solmu letkussa", M: "paloauto|letku|kypärä|happi­naamari|vesi|tikkaat", K: "roskis|autopalo|talopalo|metsäpalo",
    Q: "Koko kunta|Metsän­vartija|Talon­omistajat|Leirintä­alue|Moottoritie|Pormestari|Koulu|Partiolaiset|Autokerho|Kesämökit", X: "Paloasemalla on avoimet ovet 24 päivän päästä. Ja jokin haisee vähän palaneelta.", D: "kerää varusteita, sammuta paloja", Y: "Aloittaja on se, joka on viimeksi puhaltanut kynttilän sammuksiin. Vuoro siirtyy vasemmalle.", Z: "Joku tässä pöydässä aikoo antaa palosi palaa loppuun.", L: "märkä hiekka", H: "nokea sormissa",
    soft: [["Palo menee pilalle", "Palaa loppuun asti"], ["🔥 SE KYTEE", "🧯 SE KYTEE"], ["🔥 Se kytee", "🧯 Se kytee"], ["Palokunta -pel", "Palokunta-pel"], ["lisäsi 1 tunti:", "lisäsi 1 tunnin:"], ["lisäsi sinulle 1 tunti:", "lisäsi sinulle 1 tunnin:"], ["Lisäsit 1 tunti:", "Lisäsit 1 tunnin:"], ...TABT.fi(["syttyi uudelleen", "syttyy uudelleen"], ["tuli polttaa loppuun"])]
  },
  en: {
    N: "Firefighter|Junior Crew", B: "fire|fires", V: "put it out|Put it out", O: "at the fire scene|the fire scene|fire scene", U: "hour|hours", R: "response plan|the response plan|response plans|fire card|fire cards", I: "item|items", T: "logbook|the logbook|logbooks", A: "a water tanker|Water tankers", F: "the open day|when the open day begins", W: "day", S: "It is still glowing", w: "the Spark",
    C: "The Fire Chief|Water Bomber|Foam Extinguisher|Fire Damper Closed|The Wind Turns|Bucket Chain|The Golden Helmet|The Spark|Strong Wind|Fire Engine Mess|Nosy Neighbour|Burnt to the Ground|Road Blocked|Swapped Addresses|Knot in the Hose", M: "fire engine|hose|helmet|oxygen mask|water|ladder", K: "Bin Fire|Car Fire|House Fire|Forest Fire",
    Q: "The Whole Town|The Forester|The Homeowners|The Campsite|The Motorway|The Mayor|The School|The Scouts|The Car Club|The Holiday Cottages", X: "The fire station holds an open day in 24 days. And something smells a little burnt.", D: "collect gear, put out fires", Y: "Whoever blew out a candle most recently starts. Play passes to the left.", Z: "Someone at this table is planning to let your fires burn out.", L: "wet sand", H: "soot on their fingers",
    soft: [["Fire ruined", "A fire burns out"], ["🔥 IT IS", "🧯 IT IS"], ["🔥 It is", "🧯 It is"], ["Bin Fire need fire engine, hose", "The bin fire needs a fire engine, a hose"], ["Ladder does not go in Bin Fire", "The ladder does not go with the bin fire"], ["Ladder does", "The ladder does"], ["Bin Fire have", "The bin fire has"], ["only need helmet", "only need a helmet"], ["Tap helmet", "Tap the helmet"], ["takes helmet", "takes a helmet"], ["that should be ruined", "that gets to burn out"], ["and put it out:", "and put out fires:"], ["hours in the fire scene", "hours at the fire scene"], ["in the fire scene", "at the fire scene"], ...TABT.en(["flared up again", "flare up again", "flares up again"], ["burn out", "burned out"]), ["burned out your <strong>{3}</strong>", "let your <strong>{3}</strong> burn out"], ["burned out {1}'s <strong>{3}</strong>", "let {1}'s <strong>{3}</strong> burn out"], ["burn out your <strong>{3}</strong>", "let your <strong>{3}</strong> burn out"]]
  }
};
