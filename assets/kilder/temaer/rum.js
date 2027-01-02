// Rummet: fire rumrejser med udstyr og nedtælling, før der er fest på rumstationen på dag 24. Glemmer man startrampen, bliver opsendelsen aflyst
const { EGNE, TABT } = require('./skabelon');
const egne = [
  "Rumkalender",
  "Der er fest på rumstationen om 24 dage, og rejseloggen er tom. Rummet er et tema, hvor I samler udstyr, tager på rumrejser og driller hinanden frem til rumfesten. Den med flest ❤ vinder.",
  "Tag på så mange rumrejser, du kan. Jo længere ud, jo flere ❤. Flest ❤, når rumfesten begynder, vinder.",
  "Om 24 dage er der fest på rumstationen. Tank rumskibet, og tag på alt fra en tur til månen til et galaksecruise. Rumvæsenet stjæler fra din plade, og der er en solstorm på vej. Hæv skjoldet, få Robotten til at hjælpe, og find et Ormehul. Og pas på, hvad du får med Stjerneskud. Når rumfesten begynder, vinder den med flest ❤.",
  "Den, der sidst har set et stjerneskud, begynder. Turen går til venstre.",
  "Rumfesten begynder om 24 dage. Og der blinker noget grønt bag månen.",
  "Nogen ved dette bord har tænkt sig at sende meteorregn mod dig.",
  "Motorerne varmer op, stjernerne blinker, og alle smiler lidt for venligt. Ilten forsvinder, så snart du vender ryggen til. Startrampen bliver spærret uden forklaring. Nogen giver Rumvæsenet skylden. Nogen har stjernestøv på fingrene.",
  "Og ude på startrampen er en lampe ganske stille begyndt at blinke rødt.",
  "Galaksens helt", "Årets astronaut"
];
module.exports = {
  id: 'rum', navn: 'Rummet', version: '2.75.0', ental: true,
  readme: 'launch space missions before the party on the space station',
  nyt: [
    "Nyt tema: Rummet. Tank rumskibet, og tag på alt fra en tur til månen til et galaksecruise, før der er fest på rumstationen. Pas på Rumvæsenet og meteorregnen. Vælg det med knappen Tema.",
    "Nytt tema: Rymden. Tanka rymdskeppet och res på allt från en månresa till en galaxkryssning innan festen på rymdstationen. Se upp för Rymdvarelsen och meteorregnet. Välj det med knappen Tema.",
    "Nytt tema: Verdensrommet. Tank romskipet, og dra på alt fra en måneferd til et galaksecruise før festen på romstasjonen. Pass på Romvesenet og meteorregnet. Velg det med knappen Tema.",
    "Uusi teema: Avaruus. Tankkaa avaruusalus ja lähde matkoille kuumatkasta galaksiristeilyyn ennen avaruusaseman juhlaa. Varo Avaruusoliota ja meteorisadetta. Valitse se Teema-painikkeella.",
    "New theme: Space. Fuel the spaceship and go on everything from a moon trip to a galaxy cruise before the party on the space station. Watch out for the Alien and the meteor shower. Choose it with the Theme button."
  ],
  css: {
    accent: ['#b23a6b', '#7d2449'], knap: ['#3d4fa3', '#283575', '#e5e8f7'], top: ['#3f3a86', '#1c1a45'], titel: ['#ffcf4d', '#fff6d6'],
    kort: { MEL: '#c0453a', SUKKER: '#c77a1c', SMØR: '#5a6b86', MANDLER: '#2b5fa8', KRYDDERI: '#2a8f8a', ÆG: '#7a4fa8' }
  },
  ovn: [14, 16, 186, 128],
  da: {
    N: 'Rummet|Månehop', B: 'en rumrejse|rumrejsen|rumrejser|rumrejserne', V: 'tage på rumrejse|tag på rumrejse|gennemført', O: 'en startrampe|startrampen|startramper|på startrampen', U: 'en nedtælling|nedtællingen|nedtællinger|nedtællingerne', tid: 'ventetid|ventetiden',
    D: 'saml udstyr, og tag på rumrejse', T: 'rejselog|rejseloggen|rejselogge|rejseloggene', rk: 'rejsekort', I: 'udstyr|udstyrskort', A: 'forsyningsraket|når der kommer forsyningsraket', F: 'rumfesten begynder|når rumfesten begynder|rumfesten begynder', W: 'dag|dage|på dag', S: 'Houston, vi har et problem', ikon: '🚨',
    C: 'Robotten|Ormehul|Raketmotor|Skjoldet er oppe|Sort hul|Stjerneskud|Guldraketten|Rumvæsenet|Solstorm|Vægtløst rod|Rumpirat|Meteorregn|Startrampen er spærret|Forbyttede rumskibe|Rumslim',
    M: 'rumskib|brændstof|astronaut|sol­paneler|ilt|rum­teleskop', Md: 'rumskibet|brændstoffet|astronauten|solpanelerne|ilten|rumteleskopet', K: 'Tur til månen|Koloni på Mars|Exoplanet|Galaksecruise', Kd: 'turen til månen|kolonien på Mars',
    Q: 'Hele rumstationen|Rum­agenturet|Stjerne­kiggerne|Opfinderne|Rumturisterne|Forskerholdet|Månebasen|Observatoriet|Kometklubben|Galaksens Råd',
    stop: 'hæv skjoldet', saet: 'gør klar til start', igang: 'på startrampen', faerdig: 'vel gennemført',
    braendt: { kort: 'der kommer meteorregn', felt: 'der skal rammes af meteorregn', inf: 'sende meteorregn mod', datid: 'sendte meteorregn mod', saa: 'må begynde forfra' },
    ekstra: { inf: 'sende en solstorm mod', datid: 'sendte en solstorm mod' },
    laas: { inf: 'spærre', datid: 'spærrede', knap: 'åbn startrampen' },
    klister: { kort: 'rækken sidder fast i rumslim', er: 'sidder fast i rumslim', felt: 'der skal sidde fast i rumslim', inf: 'spilde rumslim hos', datid: 'spildte rumslim hos', fri: 'tørre slimen af', knap: 'tør den af' },
    roeg: { datid: 'opsendelsen blev aflyst', nutid: 'bliver aflyst', ramt: 'aflyst' },
    tekst: {
      ...Object.fromEntries(EGNE.map((k, i) => [k, egne[i]])),
      "5 nye slags kort, hemmelige bestillinger og røg i køkkenet.": "5 nye slags kort, hemmelige bestillinger og opsendelser, der bliver aflyst.",
      "Få drillekort og ingen røg i køkkenet.": "Få drillekort og ingen aflyste opsendelser.",
      "<strong>Første gang?</strong> Start med Småknas. Det har færre slags kort og ingen røg i køkkenet, så du lærer hurtigt at bage. Bagefter er du klar til det fulde Juleknas.": "<strong>Første gang?</strong> Start med Månehop. Det har færre slags kort og ingen aflyste opsendelser, så du lærer hurtigt at tage på rumrejse. Bagefter er du klar til hele Rummet.",
      "Lås en andens tomme ovn. Rækken kan stadig fyldes, men ikke bages. Ejeren låser op i sin egen tur med 2 ens ingredienser fra hånd eller plade. Kortet ligger på ovnen, til der er betalt, og kasseres så.": "Spær en andens tomme startrampe. Rækken kan stadig fyldes, men rumskibet kan ikke lette. Ejeren åbner startrampen i sin egen tur med 2 ens ting fra hånd eller plade. Kortet ligger på startrampen, til der er betalt, og kasseres så."
    }
  },
  sv: {
    N: "Rymden|Månhopp", B: "rymdresa|rymdresan|rymdresor|rymdresorna", V: "starta|Starta", O: "på startrampen|startrampen|startramp", U: "nedräkning|nedräkningar", R: "en färdplan|färdplanen|färdplaner|resekort", I: "sak|saken|saker", T: "reselogg|reseloggen|reseloggarna", A: "förrådsraket|dagar med förrådsraket", F: "rymdfesten|när rymdfesten börjar", W: "dag", S: "Houston, vi har ett problem", w: "Rymdvarelsen",
    C: "Roboten|Maskhål|Raketmotor|Skölden är uppe|Svart hål|Stjärnfall|Guldraketen|Rymd­varelsen|Solstorm|Tyngdlös röra|Rymdpirat|Meteorregn|Startrampen är spärrad|För­växlade rymdskepp|Rymdslem", M: "rymd­skepp|bränsle|astronaut|sol­paneler|syre|rymd­teleskop", K: "Månresa|Marskoloni|Exoplanet|Galax­kryssning",
    Q: "Hela rymdstationen|Rymdstyrelsen|Stjärn­skådarna|Uppfinnarna|Rymdturisterna|Forskarlaget|Månbasen|Observatoriet|Kometklubben|Galaxens råd", X: "Rymdfesten börjar om 24 dagar. Och något grönt blinkar bakom månen.", D: "samla utrustning, res ut i rymden", Y: "Den som senast såg ett stjärnfall börjar. Turen går åt vänster.", Z: "Någon vid det här bordet tänker skicka meteorregn mot dig.", L: "raketbränsle och stjärnstoft", H: "stjärnstoft på fingrarna",
    soft: [["En rymdresa förstörs", "Det blir meteorregn"], ["🔥 HOUSTON", "🚨 HOUSTON"], ["🔥 Houston", "🚨 Houston"], ["Månresa kräver", "Månresan kräver"], ["Rymd­teleskop passar inte i Månresa", "Rymdteleskopet behövs inte till månresan"], ["Rymd­teleskop passar", "Rymdteleskopet passar"], ["Månresa har", "Månresan har"], ["på astronaut på", "på astronauten på"], ["tar astronaut", "tar en astronaut"], ["den rymdresa som ska förstöras", "den rymdresa som ska träffas av meteorregn"], ["då förstörs din rymdresa och slängs", "då ställs din rymdresa in och slängs"], ...TABT.sv(["blev inställd", "ställs in"], ["skicka meteorregn mot", "skickade meteorregn mot"])]
  },
  no: {
    N: "Verdensrommet|Månehopp", B: "romreise|romreisen|romreiser|romreisene", V: "starte|Start", O: "på startrampen|startrampen|startrampe", U: "nedtelling|nedtellinger", R: "en reiseplan|reiseplanen|reiseplaner|reisekort", I: "ting|tingen|ting", T: "reiselogg|reiseloggen|reiseloggene", A: "forsyningsrakett|dager med forsyningsrakett", F: "romfesten|når romfesten begynner", W: "dag", S: "Houston, vi har et problem", w: "Romvesenet",
    C: "Roboten|Ormehull|Rakettmotor|Skjoldet er oppe|Svart hull|Stjerneskudd|Gullraketten|Romvesenet|Solstorm|Vektløst rot|Rompirat|Meteorregn|Startrampen er sperret|Forbyttede romskip|Romslim", M: "romskip|drivstoff|astronaut|sol­paneler|oksygen|rom­teleskop", K: "Måneferd|Marskoloni|Eksoplanet|Galaksecruise",
    Q: "Hele rom­stasjonen|Rom­senteret|Stjerne­kikkerne|Oppfinnerne|Romturistene|Forskerlaget|Månebasen|Observatoriet|Kometklubben|Galaksens råd", X: "Romfesten begynner om 24 dager. Og noe grønt blinker bak månen.", D: "samle utstyr, dra på romreiser", Y: "Den som sist så et stjerneskudd, begynner. Turen går til venstre.", Z: "Noen ved dette bordet har tenkt å sende meteorregn mot deg.", L: "rakettdrivstoff og stjernestøv", H: "stjernestøv på fingrene",
    soft: [["En romreise blir ødelagt", "Det blir meteorregn"], ["🔥 HOUSTON", "🚨 HOUSTON"], ["🔥 Houston", "🚨 Houston"], ["Romfesten telles", "Når romfesten begynner, telles"], ["romfesten begynner får", "romfesten begynner, får"], ["romfesten begynner flytter", "romfesten begynner, flytter"], ["den fulle Verdensrommet", "hele Verdensrommet"], ["Måneferd krever", "Måneferden krever"], ["Rom­teleskop passer ikke i Måneferd", "Romteleskopet trengs ikke til måneferden"], ["Rom­teleskop passer", "Romteleskopet passer"], ["Måneferd har", "Måneferden har"], ["på astronaut på", "på astronauten på"], ["tar astronaut", "tar en astronaut"], ["den som skal bli ødelagt", "den som skal treffes av meteorregn"], ["da blir det ødelagt og kastet", "da blir reisen avlyst og kastet"], ...TABT.no(["ble avlyst", "blir avlyst"], ["sende meteorregn mot", "sendte meteorregn mot"])]
  },
  fi: {
    N: "Avaruus|Kuuhyppy", B: "avaruusmatka|avaruusmatkat", V: "Laukaise", O: "laukaisualustalla|laukaisualusta", U: "lähtölaskenta|lähtölaskentaa", R: "matkakortti|matkakorttia", I: "varuste|varusteet", T: "matkaloki", A: "huoltoraketti|Huoltoraketit", F: "avaruusjuhla|avaruusjuhlan alkaessa", W: "päivä", S: "Houston, meillä on ongelma", w: "Avaruusolio",
    C: "Robotti|Madonreikä|Raketti­moottori|Suojakilpi päällä|Musta aukko|Tähdenlento|Kultaraketti|Avaruusolio|Aurinko­myrsky|Painoton sotku|Avaruus­rosvo|Meteorisade|Laukaisualusta suljettu|Vaihtuneet alukset|Avaruuslima", M: "avaruus­alus|polttoaine|astronautti|aurinko­paneelit|happi|avaruus­teleskooppi", K: "kuumatka|Mars-siirtokunta|eksoplaneetta|galaksi­risteily",
    Q: "Koko avaruusasema|Avaruuskeskus|Tähtien­tarkkailijat|Keksijät|Avaruusturistit|Tutkijaryhmä|Kuuasema|Observatorio|Komeettakerho|Galaksin neuvosto", X: "Avaruusjuhla alkaa 24 päivän päästä. Ja jokin vihreä vilkkuu kuun takana.", D: "kerää varusteita, lähde avaruuteen", Y: "Aloittaja on se, joka on viimeksi nähnyt tähdenlennon. Vuoro siirtyy vasemmalle.", Z: "Joku tässä pöydässä aikoo lähettää meteorisateen sinua kohti.", L: "rakettipolttoaine ja tähtipöly", H: "tähtipölyä sormissa",
    soft: [["Avaruusmatka menee pilalle", "Tulee meteorisade"], ["🔥 HOUSTON", "🚨 HOUSTON"], ["🔥 Houston", "🚨 Houston"], ["Avaruus -pel", "Avaruus-pel"], ["lisäsi 1 lähtölaskenta:", "lisäsi 1 lähtölaskennan:"], ["lisäsi sinulle 1 lähtölaskenta:", "lisäsi sinulle 1 lähtölaskennan:"], ["Lisäsit 1 lähtölaskenta:", "Lisäsit 1 lähtölaskennan:"], ...TABT.fi(["peruttiin", "perutaan"], ["meteorisade tuhoaa"])]
  },
  en: {
    N: "Space|Moon Hop", B: "mission|missions", V: "launch|Launch", O: "on the launch pad|the launch pad|launch pad", U: "countdown|countdowns", R: "flight plan|the flight plan|flight plans|mission card|mission cards", I: "item|items", T: "mission log|the mission log|mission logs", A: "a supply rocket|Supply rockets", F: "the space party|when the space party begins", W: "day", S: "Houston, we have a problem", w: "the Alien",
    C: "The Robot|Wormhole|Rocket Engine|Shields Up|Black Hole|Shooting Star|The Golden Rocket|The Alien|Solar Storm|Weightless Mess|Space Pirate|Meteor Shower|Launch Pad Closed|Swapped Spaceships|Space Slime", M: "spaceship|fuel|astronaut|solar panels|oxygen|space tele­scope", K: "Moon Trip|Mars Colony|Exoplanet|Galaxy Cruise",
    Q: "The Whole Station|The Space Agency|The Stargazers|The Inventors|The Space Tourists|The Research Team|The Moon Base|The Observatory|The Comet Club|The Galactic Council", X: "The space party begins in 24 days. And something green is blinking behind the moon.", D: "collect gear, fly space missions", Y: "Whoever saw a shooting star most recently starts. Play passes to the left.", Z: "Someone at this table is planning to send a meteor shower your way.", L: "rocket fuel and stardust", H: "stardust on their fingers",
    soft: [["Mission ruined", "A meteor shower is coming"], ["🔥 HOUSTON", "🚨 HOUSTON"], ["🔥 Houston", "🚨 Houston"], ["Moon Trip need spaceship", "The moon trip needs a spaceship"], ["Space tele­scope does not go in Moon Trip", "The space telescope does not go with the moon trip"], ["Space tele­scope does", "The space telescope does"], ["Moon Trip have", "The moon trip has"], ["only need astronaut", "only need an astronaut"], ["Tap astronaut", "Tap the astronaut"], ["takes astronaut", "takes an astronaut"], ["that should be ruined", "that the meteors should hit"], ["countdowns in the launch pad", "countdowns on the launch pad"], ["Missions in the launch pad", "Missions on the launch pad"], ...TABT.en(["was cancelled", "are cancelled", "is cancelled"], ["send a meteor shower at", "sent a meteor shower at"])]
  }
};
