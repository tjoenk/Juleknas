// Cirkus: fire numre, der øves i manegen i nogle dage, før cirkusfestivalen begynder på dag 24. Glemmer man manegen, falder teltet sammen
const { EGNE, TABT } = require('./skabelon');
const egne = [
  "Festivalkalender",
  "Cirkusfestivalen begynder om 24 dage, og manegen er tom. Cirkus er et tema, hvor I samler artister og rekvisitter, øver numre og driller hinanden, til cirkusfestivalen begynder. Den med flest ❤ vinder.",
  "Lav den flotteste forestilling, du kan. Jo større nummer, jo flere ❤. Flest ❤, når cirkusfestivalen begynder, vinder.",
  "Om 24 dage begynder cirkusfestivalen. Rejs teltet, og øv alt fra jonglering til den store finale. Vaskebjørnen stjæler fra din plade, og lampefeberen breder sig. Få løven til at vogte, Cirkusdirektøren til at hjælpe, og håb på Stående bifald. Og pas på, hvad du får i Bolde i luften. Når cirkusfestivalen begynder, vinder den med flest ❤.",
  "Den, der bedst kan stå på ét ben, begynder. Turen går til venstre.",
  "Cirkusfestivalen begynder om 24 dage. Og der er allerede nogen, der har spist af popcornene.",
  "Nogen ved dette bord har tænkt sig at lave dit nummer om til en fiasko.",
  "Orkestret spiller, det dufter af popcorn, og alle smiler lidt for venligt. Kostumet forsvinder, så snart du vender ryggen til. Der ligger en elefant i manegen uden forklaring. Nogen giver Vaskebjørnen skylden. Nogen har savsmuld på skoene.",
  "Og ovre fra manegen lyder der en ganske svag knagen.",
  "Manegens mester", "Årets cirkusstjerne"
];
module.exports = {
  id: 'cirkus', navn: 'Cirkus', version: '2.84.0', ental: true,
  readme: 'rehearse circus acts before the circus festival',
  nyt: [
    "Nyt tema: Cirkus. Saml artister og rekvisitter, og øv alt fra jonglering til den store finale, før cirkusfestivalen begynder. Pas på Vaskebjørnen, og hold øje med teltet. Vælg det med knappen Tema.",
    "Nytt tema: Cirkus. Samla artister och rekvisita och öva allt från jonglering till den stora finalen innan cirkusfestivalen börjar. Se upp för Tvättbjörnen och håll ett öga på tältet. Välj det med knappen Tema.",
    "Nytt tema: Sirkus. Samle artister og rekvisitter, og øv på alt fra sjonglering til den store finalen før sirkusfestivalen begynner. Pass på Vaskebjørnen, og hold øye med teltet. Velg det med knappen Tema.",
    "Uusi teema: Sirkus. Kerää esiintyjiä ja tarvikkeita ja harjoittele kaikkea jongleerauksesta suureen finaaliin ennen sirkusfestivaalia. Varo Pesukarhua ja pidä silmällä telttaa. Valitse se Teema-painikkeella.",
    "New theme: Circus. Collect performers and props, and rehearse everything from juggling to the grand finale before the circus festival. Watch out for the Raccoon, and keep an eye on the tent. Choose it with the Theme button."
  ],
  css: {
    accent: ['#b3262e', '#7c151d'], knap: ['#a8232c', '#6f141b', '#fbe3dc'], top: ['#a3222b', '#5f1118'], titel: ['#ffd45a', '#fff3cf'],
    kort: { MEL: '#c2383a', SUKKER: '#8a4aa0', SMØR: '#c9912a', MANDLER: '#2f79b5', KRYDDERI: '#2f8f74', ÆG: '#4d5668' }
  },
  ovn: [14, 16, 186, 116],
  da: {
    N: 'Cirkus|Børnecirkus', B: 'et nummer|nummeret|numre|numrene', V: 'øve nummeret|øv nummeret|øvet', O: 'en manege|manegen|maneger|i manegen', U: 'en øvedag|øvedagen|øvedage|øvedagene', tid: 'øvetid|øvetiden',
    D: 'saml artister og rekvisitter, og øv numre', T: 'en turnékuffert|turnékufferten|turnékufferter|turnékufferterne', rk: 'numrekort', I: 'rekvisitter|rekvisitkort', A: 'generalprøve|når der er generalprøve', F: 'cirkusfestivalen|når cirkusfestivalen begynder|cirkusfestivalen begynder', W: 'dag|dage|på dag', S: 'Teltet falder sammen', ikon: '🎪',
    C: 'Cirkus­direktøren|Stående bifald|Ekstra prøve|Løven vogter|Lagkage retur|Bolde i luften|Guld­hatten|Vaske­bjørnen|Lampe­feber|Rod i garderoben|Trylle­kunstneren|Fiasko|Elefant i manegen|Forbyttede kostumer|Candy­floss',
    M: 'artist|kostume|projek­tør|tromme|kegler|kanon', Md: 'artisten|kostumet|projektøren|trommen|keglerne|kanonen', K: 'Jonglering|Linedans|Kanon­kongen|Stor finale', Kd: 'jongleringen|linedansen',
    Q: 'Hele cirkusset|Cirkus­familien|Børne­familierne|Pressen|Kritikeren|Borgmesteren|Bedste­forældrene|Skole­klassen|Naboerne|Festival­juryen',
    stop: 'lad løven vogte', saet: 'øv', igang: 'i manegen', faerdig: 'nummeret er klar',
    braendt: { kort: 'et nummer bliver en fiasko', felt: 'der skal blive en fiasko', inf: 'ødelægge', datid: 'ødelagde', saa: 'er tabt' },
    ekstra: { inf: 'give lampefeber til', datid: 'gav lampefeber til' },
    laas: { inf: 'sende en elefant ind i', datid: 'sendte en elefant ind i', knap: 'lok elefanten ud' },
    klister: { kort: 'der er candyfloss på rækken', er: 'har candyfloss på rækken', felt: 'der skal have candyfloss på rækken', inf: 'smøre candyfloss på rækken hos', datid: 'smurte candyfloss på rækken hos', fri: 'vaske candyflossen af', knap: 'vask candyflossen af' },
    roeg: { datid: 'nummeret blev aflyst', nutid: 'bliver aflyst', ramt: 'aflyst' },
    tekst: {
      ...Object.fromEntries(EGNE.map((k, i) => [k, egne[i]])),
      "Bagetid (ure)": "Øvetid (øvedage)",
      "Hvilken kage samles først?": "Hvilket nummer samles først?",
      "5 nye slags kort, hemmelige missioner og røg i køkkenet.": "5 nye slags kort, hemmelige missioner og et telt, der kan falde sammen.",
      "Få drillekort og ingen røg i køkkenet.": "Få drillekort, og teltet bliver stående.",
      "<strong>Første gang?</strong> Start med Småknas. Det har færre slags kort og ingen røg i køkkenet, så du lærer hurtigt at bage. Bagefter er du klar til det fulde Juleknas.": "<strong>Første gang?</strong> Start med Børnecirkus. Det har færre slags kort, og teltet bliver stående, så du lærer hurtigt at øve numre. Bagefter er du klar til hele Cirkus."
    }
  },
  sv: {
    N: "Cirkus|Barncirkus", B: "nummer|numret|nummer|numren", V: "öva|Öva", O: "i manegen|manegen|manege", U: "övningsdag|övningsdagar", R: "en nummerplan|nummerplanen|nummerplaner|nummerkort", I: "sak|saken|saker", T: "turnéväska|turnéväskan|turnéväskorna", A: "generalrepetition|dagar med generalrepetition", F: "cirkusfestivalen|när cirkusfestivalen börjar", W: "dag", S: "Tältet rasar", w: "Tvättbjörnen",
    C: "Cirkus­direktören|Stående ovationer|Extra repetition|Lejonet vaktar|Tårta i retur|Bollar i luften|Guld­hatten|Tvätt­björnen|Ramp­feber|Röra i kläd­logen|Trolleri­konstnären|Fiasko|Elefant i manegen|För­växlade kostymer|Socker­vadd", M: "artist|kostym|strål­kastare|trumma|käglor|kanon", K: "Jonglering|Lindans|Kanon­kungen|Stor final",
    Q: "Hela cirkusen|Cirkus­familjen|Barn­familjerna|Pressen|Kritikern|Borg­mästaren|Far- och morföräldrar|Skolklassen|Grannarna|Festival­juryn", X: "Cirkusfestivalen börjar om 24 dagar. Och någon har redan ätit av popcornen.", D: "samla artister och rekvisita, öva nummer", Y: "Den som är bäst på att stå på ett ben börjar. Turen går åt vänster.", Z: "Någon vid det här bordet tänker göra ditt nummer till ett fiasko.", L: "popcorn", H: "sågspån på skorna",
    soft: [["En nummer förstörs", "Ett nummer ställs in"], ["Ett nummer förstörs", "Ett nummer ställs in"], ["🔥 TÄLTET", "🎪 TÄLTET"], ["🔥 Tältet", "🎪 Tältet"], ["Vilken nummer samlas", "Vilket nummer samlas"], ["och öva:", "och öva:"], ["och det har Bo", "och den har Bo"], ["Jonglering kräver", "Jongleringen kräver"], ["Kanon passar inte i Jonglering", "Kanonen behövs inte till jongleringen"], ["Kanon passar", "Kanonen passar"], ["Jonglering har", "Jongleringen har"], ["den nummer som ska förstöras", "det nummer som ska ställas in"], ["då förstörs din nummer och slängs", "då ställs ditt nummer in"],
      ["en av dina nummer", "ett av dina nummer"], ["var och en av dina nummer", "vart och ett av dina nummer"], ["var och ett av dina nummer", "vart och ett av dina nummer"], ["Varje gång ett av dina nummer är klar", "Varje gång ett av dina nummer är klart"], ["en nummer är klar", "ett nummer är klart"], ["numret är klar", "numret är klart"], ["Numret är klar", "Numret är klart"], ["varje klar nummer", "varje klart nummer"], ["Varje klar nummer", "Varje klart nummer"], ["per klar nummer", "per klart nummer"], ["den på din hemliga lapp", "det på din hemliga lapp"], ["den billigaste", "det billigaste"], ["Bara den mest", "Bara det mest"], ["den nummer", "det nummer"], ["bli klar snabbare", "bli klart snabbare"], ["En nummer utan övningsdagar är klar", "Ett nummer utan övningsdagar är klart"], ["En nummer", "Ett nummer"], [" en nummer", " ett nummer"], ["om den är klar före", "om det är klart före"], ["om den har 3", "om det har 3"], ["Den ger inga ❤", "Det ger inga ❤"], ["numret klar", "numret klart"], ["är den räddad", "är det räddat"], ["Vid 0 är den klar", "Vid 0 är det klart"],
      ...TABT.sv(["ställdes in", "ställs in"], ["ställa in", "ställde in"])]
  },
  no: {
    N: "Sirkus|Barnesirkus", B: "nummer|nummeret|numre|numrene", V: "øve|Øv", O: "i manesjen|manesjen|manesje", U: "øvedag|øvedager", R: "en nummerplan|nummerplanen|nummerplaner|nummerkort", I: "ting|tingen|ting", T: "turnékoffert|turnékofferten|turnékoffertene", A: "generalprøve|dager med generalprøve", F: "sirkusfestivalen|når sirkusfestivalen begynner", W: "dag", S: "Teltet faller sammen", w: "Vaskebjørnen",
    C: "Sirkus­direktøren|Stående applaus|Ekstra prøve|Løven vokter|Kake i retur|Baller i lufta|Gull­hatten|Vaske­bjørnen|Scene­skrekk|Rot i garderoben|Trylle­kunstneren|Fiasko|Elefant i manesjen|Forbyttede kostymer|Sukker­spinn", M: "artist|kostyme|lys­kaster|tromme|kjegler|kanon", K: "Sjonglering|Linedans|Kanon­kongen|Stor finale",
    Q: "Hele sirkuset|Sirkus­familien|Barne­familiene|Pressen|Kritikeren|Ordføreren|Beste­foreldrene|Skole­klassen|Naboene|Festival­juryen", X: "Sirkusfestivalen begynner om 24 dager. Og noen har allerede spist av popkornet.", D: "samle artister og rekvisitter, øv på numre", Y: "Den som er best til å stå på ett bein, begynner. Turen går til venstre.", Z: "Noen ved dette bordet har tenkt å gjøre nummeret ditt til en fiasko.", L: "popkorn", H: "sagflis på skoene",
    soft: [["En nummer blir ødelagt", "Et nummer blir avlyst"], ["Et nummer blir ødelagt", "Et nummer blir avlyst"], ["🔥 TELTET", "🎪 TELTET"], ["🔥 Teltet", "🎪 Teltet"], ["Hvilken nummer samles", "Hvilket nummer samles"], ["Sirkusfestivalen telles", "Når sirkusfestivalen begynner, telles"], ["sirkusfestivalen begynner får", "sirkusfestivalen begynner, får"], ["sirkusfestivalen begynner flytter", "sirkusfestivalen begynner, flytter"], ["Sjonglering krever", "Sjongleringen krever"], ["Kanon passer ikke i Sjonglering", "Kanonen trengs ikke til sjongleringen"], ["Kanon passer", "Kanonen passer"], ["Sjonglering har", "Sjongleringen har"], ["den som skal bli ødelagt", "den som skal bli avlyst"], ["da blir det ødelagt og kastet", "da blir nummeret avlyst"], ["og det har Bo", "og den har Bo"],
      ["hver av dine numre", "hvert av dine numre"], ["én av dine numre", "ett av dine numre"], ["en av dine numre", "ett av dine numre"], ["Hver ferdig nummer", "Hvert ferdige nummer"], ["hver ferdig nummer", "hvert ferdige nummer"], ["Hver nummer", "Hvert nummer"], ["den billigste", "det billigste"], ["Bare den mest", "Bare det mest"], ["den er verdt", "det er verdt"], ["ved den på den hemmelige", "ved det på den hemmelige"], ["Er det 0 igjen, er den ferdig", "Er det 0 igjen, er det ferdig"], ["Den er ferdig med en gang", "Det er ferdig med en gang"], ["Ved 0 er den ferdig", "Ved 0 er det ferdig"], ["hvis den er ferdig før", "hvis det er ferdig før"], ["hvis den har 3", "hvis det har 3"], ["Den gir ingen ❤", "Det gir ingen ❤"], ["er den reddet", "er det reddet"], ["En nummer", "Et nummer"], [" en nummer", " et nummer"], ["den fulle Sirkus", "hele Sirkus"], ["begynner vinner", "begynner, vinner"],
      ...TABT.no(["avlyst", "blir avlyst"], ["avlyse", "avlyste"]), ["og {1} avlyst!", "og {1} ble avlyst!"], ["– {0} avlyst!", "– {0} ble avlyst!"]]
  },
  fi: {
    N: "Sirkus|Lasten­sirkus", B: "esitys|esitykset", V: "Harjoittele", O: "areenalla|areena", U: "harjoituspäivä|harjoituspäivää", R: "esityskortti|esityskorttia", I: "tarvike|tarvikkeet", T: "kiertuelaukku", A: "kenraaliharjoitus|Kenraaliharjoitukset", F: "sirkusfestivaali|sirkusfestivaalin alkaessa", W: "päivä", S: "Teltta romahtaa", w: "Pesukarhu",
    C: "Sirkus­tirehtööri|Seisovat aplodit|Lisä­harjoitus|Leijona vahtii|Kakku takaisin|Pallot ilmassa|Kulta­hattu|Pesu­karhu varastaa|Ramppi­kuume|Sotku puku­kopissa|Taikuri|Fiasko|Norsu areenalla|Vaihtuneet puvut|Hattara", M: "esiintyjä|puku|valon­heitin|rumpu|keilat|tykki", K: "jonglee­raus|nuoralla­tanssi|tykki­kuningas|suuri finaali",
    Q: "Koko sirkus|Sirkus­perhe|Lapsi­perheet|Lehdistö|Kriitikko|Pormestari|Iso­vanhemmat|Koululuokka|Naapurit|Festivaali­raati", X: "Sirkusfestivaali alkaa 24 päivän päästä. Ja joku on jo maistellut popcornia.", D: "kerää tarvikkeita, harjoittele esityksiä", Y: "Aloittaja on se, joka seisoo parhaiten yhdellä jalalla. Vuoro siirtyy vasemmalle.", Z: "Joku tässä pöydässä aikoo tehdä esityksestäsi fiaskon.", L: "popcorn", H: "sahanpurua kengissä",
    soft: [["Esitys menee pilalle", "Esitys perutaan"], ["🔥 TELTTA", "🎪 TELTTA"], ["🔥 Teltta", "🎪 Teltta"], ["Sirkus -pel", "Sirkus-pel"], ["lisäsi 1 harjoituspäivä:", "lisäsi 1 harjoituspäivän:"], ["lisäsi sinulle 1 harjoituspäivä:", "lisäsi sinulle 1 harjoituspäivän:"], ["Lisäsit 1 harjoituspäivä:", "Lisäsit 1 harjoituspäivän:"], ...TABT.fi(["peruttiin", "perutaan"], ["fiasko pilaa"])]
  },
  en: {
    N: "Circus|Little Circus", B: "act|acts", V: "rehearse|Rehearse", O: "in the ring|the ring|ring", U: "rehearsal day|rehearsal days", R: "act plan|the act plan|act plans|act card|act cards", I: "prop|props", T: "touring trunk|the touring trunk|touring trunks", A: "a dress rehearsal|Dress rehearsals", F: "the circus festival|when the circus festival begins", W: "day", S: "The tent is falling down", w: "the Raccoon",
    C: "The Ringmaster|Standing Ovation|Extra Rehearsal|Lion on Guard|Pie Right Back|Balls in the Air|The Golden Hat|The Raccoon|Stage Fright|Wardrobe Mess|The Magician|Flop|Elephant in the Ring|Swapped Costumes|Candy­floss", M: "performer|costume|spot­light|drum|juggling clubs|cannon", K: "Juggling|Tightrope|Human Cannon­ball|Grand Finale",
    Q: "The Whole Circus|The Circus Family|The Young Families|The Press|The Critic|The Mayor|The Grand­parents|The School Class|The Neighbours|The Festival Jury", X: "The circus festival begins in 24 days. And someone has already been at the popcorn.", D: "collect performers and props, rehearse acts", Y: "Whoever is best at standing on one leg starts. Play passes to the left.", Z: "Someone at this table is planning to turn your act into a flop.", L: "popcorn", H: "sawdust on their shoes",
    soft: [["Act ruined", "An act is cancelled"], ["🔥 THE TENT", "🎪 THE TENT"], ["🔥 The tent", "🎪 The tent"], ["Juggling need performer, costume", "Juggling needs a performer, a costume"], ["Cannon does not go in Juggling", "The cannon does not go with juggling"], ["Cannon does", "The cannon does"], ["Juggling have", "Juggling has"], ["Tap spot­light", "Tap the spotlight"], ["Tap spotlight", "Tap the spotlight"], ["takes spotlight", "takes the spotlight"], ["only need spotlight", "only need a spotlight"], ["that should be ruined", "that should flop"], ...TABT.en(["was cancelled", "are cancelled", "is cancelled"], ["cancel", "cancelled"])]
  }
};
