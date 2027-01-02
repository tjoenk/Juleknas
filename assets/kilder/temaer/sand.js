// Sandslotte: fire byggerier med byggetid i timer, før sandfestivalen begynder på dag 24. Glemmer man byggepladsen, kommer tidevandet
const { EGNE, TABT } = require('./skabelon');
const egne = [
  "Festivalkalender",
  "Sandfestivalen begynder om 24 dage, og fotobogen er tom. Sandslotte er et tema, hvor I samler strandting, bygger sandslotte og driller hinanden, til sandfestivalen begynder. Den med flest ❤ vinder.",
  "Byg så mange sandslotte, du kan. Jo større slot, jo flere ❤. Flest ❤, når sandfestivalen begynder, vinder.",
  "Om 24 dage begynder sandfestivalen. Smøg bukserne op, og byg alt fra en sandkage til et havfrueslot. Krabaten stjæler fra din plade, og der er en regnbyge på vej. Grav en voldgrav, få Sandkunstneren til at hjælpe, og håb på Strandsol. Og pas på, hvad du får i Strandfund. Når sandfestivalen begynder, vinder den med flest ❤.",
  "Den, der sidst har gået med bare tæer i sand, begynder. Turen går til venstre.",
  "Sandfestivalen begynder om 24 dage. Og vandet er vist lidt tættere på end i går.",
  "Nogen ved dette bord har tænkt sig at lade en kæmpebølge ramme dit slot.",
  "Solen skinner, mågerne skriger, og alle smiler lidt for venligt. Spanden forsvinder, så snart du vender ryggen til. Der ligger en sæl på byggepladsen uden forklaring. Nogen giver Krabaten skylden. Nogen har sand mellem fingrene.",
  "Og ovre fra byggepladsen lyder der et ganske svagt plask.",
  "Strandens bygmester", "Årets slotsbygger"
];
module.exports = {
  id: 'sand', navn: 'Sandslotte', version: '2.80.0', ental: true,
  readme: 'build sandcastles before the sand festival',
  nyt: [
    "Nyt tema: Sandslotte. Byg alt fra en sandkage til et havfrueslot, før sandfestivalen begynder. Pas på Krabaten, og hold øje med tidevandet. Vælg det med knappen Tema.",
    "Nytt tema: Sandslott. Bygg allt från en sandkaka till ett sjöjungfruslott innan sandfestivalen börjar. Se upp för Krabban och håll ett öga på tidvattnet. Välj det med knappen Tema.",
    "Nytt tema: Sandslott. Bygg alt fra en sandkake til et havfrueslott før sandfestivalen begynner. Pass på Krabben, og hold øye med tidevannet. Velg det med knappen Tema.",
    "Uusi teema: Hiekkalinnat. Rakenna kaikkea hiekkakakusta merenneidon linnaan ennen hiekkafestivaalia. Varo Rapua ja pidä silmällä vuorovettä. Valitse se Teema-painikkeella.",
    "New theme: Sandcastles. Build everything from a sand pie to a mermaid palace before the sand festival. Watch out for the Crab, and keep an eye on the tide. Choose it with the Theme button."
  ],
  css: {
    accent: ['#1f7f9c', '#14566b'], knap: ['#1b7d8f', '#0f5260', '#dff3f4'], top: ['#1f8aa6', '#115268'], titel: ['#ffd76a', '#fff6d8'],
    kort: { MEL: '#d2543f', SUKKER: '#2f79b5', SMØR: '#2793a8', MANDLER: '#c2497c', KRYDDERI: '#c08a2e', ÆG: '#85603a' }
  },
  ovn: [14, 16, 186, 116],
  da: {
    N: 'Sandslotte|Sandkassen', B: 'et sandslot|sandslottet|sandslotte|sandslottene', V: 'bygge slottet|byg slottet|bygget', O: 'en byggeplads|byggepladsen|byggepladser|på byggepladsen', U: 'en time|timen|timer|timerne', tid: 'byggetid|byggetiden',
    D: 'saml strandting, og byg sandslotte', T: 'fotobog|fotobogen|fotobøger|fotobøgerne', rk: 'fotokort', I: 'strandting|strandkort', A: 'lavvande|når der er lavvande', F: 'sandfestivalen|når sandfestivalen begynder|sandfestivalen begynder', W: 'dag|dage|på dag', S: 'Tidevandet kommer', ikon: '🌊',
    C: 'Sandkunstneren|Strandsol|Hjælpende hænder|Voldgraven holder|Boomerang|Strandfund|Guldskovlen|Krabaten|Regnbyge|Rod i strandtasken|Tyvagtig måge|Kæmpebølge|Optaget byggeplads|Forbyttede spande|Smeltet is',
    M: 'spand|skovl|vand|flag|mus­linger|vinde­bro', Md: 'spanden|skovlen|vandet|flaget|muslingerne|vindebroen', K: 'Sandkage|Sandtårn|Ridderborg|Havfrueslot', Kd: 'sandkagen|sandtårnet',
    Q: 'Hele stranden|Ridderne|Havfruerne|Strand­kiosken|Livredderen|Borgmesteren|Bade­gæsterne|Spejderne|Feriebørnene|Fiskerne',
    stop: 'grav en voldgrav', saet: 'byg', igang: 'på byggepladsen', faerdig: 'slottet er færdigt',
    braendt: { kort: 'et sandslot skylles væk', felt: 'der skal rammes af en kæmpebølge', inf: 'lade en kæmpebølge ramme', datid: 'lod en kæmpebølge ramme', saa: 'er tabt' },
    ekstra: { inf: 'bestille en regnbyge over', datid: 'bestilte en regnbyge over' },
    laas: { inf: 'lægge en sæl på', datid: 'lagde en sæl på', knap: 'lok sælen væk' },
    klister: { kort: 'der er smeltet is på rækken', er: 'har smeltet is på rækken', felt: 'der skal have smeltet is på rækken', inf: 'spilde is på rækken hos', datid: 'spildte is på rækken hos', fri: 'skylle isen væk', knap: 'skyl isen væk' },
    roeg: { datid: 'slottet blev skyllet væk', nutid: 'skylles væk', ramt: 'skyllet væk' },
    tekst: {
      ...Object.fromEntries(EGNE.map((k, i) => [k, egne[i]])),
      "Bagetid (ure)": "Byggetid (timer)",
      "Hvilken kage samles først?": "Hvilket sandslot bygges først?",
      "5 nye slags kort, hemmelige bestillinger og røg i køkkenet.": "5 nye slags kort, hemmelige bestillinger og tidevand.",
      "Få drillekort og ingen røg i køkkenet.": "Få drillekort og intet tidevand.",
      "<strong>Første gang?</strong> Start med Småknas. Det har færre slags kort og ingen røg i køkkenet, så du lærer hurtigt at bage. Bagefter er du klar til det fulde Juleknas.": "<strong>Første gang?</strong> Start med Sandkassen. Den har færre slags kort og intet tidevand, så du lærer hurtigt at bygge. Bagefter er du klar til hele Sandslotte."
    }
  },
  sv: {
    N: "Sandslott|Sandlådan", B: "slott|slottet|slott|slotten", V: "bygga|Bygg", O: "på byggplatsen|byggplatsen|byggplats", U: "timme|timmar", R: "en slottsritning|slottsritningen|slottsritningar|fotokort", I: "strandsak|strandsaken|strandsaker", T: "fotobok|fotoboken|fotoböckerna", A: "ebb|dagar med ebb", F: "sandfestivalen|när sandfestivalen börjar", W: "dag", S: "Tidvattnet kommer", w: "Krabban",
    C: "Sandkonstnären|Strandsol|Hjälpande händer|Vallgraven håller|Bumerang|Strandfynd|Guldspaden|Krabban|Regnskur|Röra i strandväskan|Tjuvaktig mås|Jättevåg|Upptagen byggplats|För­växlade hinkar|Smält glass", M: "hink|spade|vatten|flagga|snäckor|vindbrygga", K: "Sandkaka|Sandtorn|Riddarborg|Sjöjungfruslott",
    Q: "Hela stranden|Riddarna|Sjöjungfrurna|Strand­kiosken|Livräddaren|Borg­mästaren|Bad­gästerna|Scouterna|Semester­barnen|Fiskarna", X: "Sandfestivalen börjar om 24 dagar. Och vattnet är visst lite närmare än i går.", D: "samla strandsaker, bygg sandslott", Y: "Den som senast gick barfota i sand börjar. Turen går åt vänster.", Z: "Någon vid det här bordet tänker låta en jättevåg träffa ditt slott.", L: "våt sand", H: "sand mellan fingrarna",
    soft: [["En slott förstörs", "Ett slott spolas bort"], ["Ett slott förstörs", "Ett slott spolas bort"], ["🔥 TID", "🌊 TID"], ["🔥 Tid", "🌊 Tid"], ["Vilken slott samlas", "Vilket slott byggs"], ["och bygga:", "och bygg:"], ["och det har Bo", "och den har Bo"], ["Sandkaka kräver", "Sandkakan kräver"], ["Vindbrygga passar inte i Sandkaka", "Vindbryggan behövs inte till sandkakan"], ["Vindbrygga passar", "Vindbryggan passar"], ["Sandkaka har", "Sandkakan har"], ["på vatten på", "på vattnet på"], ["den slott som ska förstöras", "det slott som ska spolas bort"], ["då förstörs din slott och slängs", "då spolas ditt slott bort"], ["saknar bara", "saknar bara"], ["en av dina slott", "ett av dina slott"], ["var och en av dina slott", "vart och ett av dina slott"], ["var och ett av dina slott", "vart och ett av dina slott"], ["Varje gång ett av dina slott är klar", "Varje gång ett av dina slott är klart"], ["en slott är klar", "ett slott är klart"], ["slottet är klar", "slottet är klart"], ["Slottet är klar", "Slottet är klart"], ["varje klar slott", "varje klart slott"], ["Varje klar slott", "Varje klart slott"], ["per klar slott", "per klart slott"], ["den på din hemliga lapp", "det på din hemliga lapp"], ["den billigaste", "det billigaste"], ["Bara den mest", "Bara det mest"], ["den slott", "det slott"], ["bli klar snabbare", "bli klart snabbare"], ["En slott utan timmar är klar", "Ett slott utan timmar är klart"], ["En slott", "Ett slott"], ["en slott", "ett slott"], ["om den är klar före", "om det är klart före"], ["om den har 3", "om det har 3"], ["Den ger inga ❤", "Det ger inga ❤"], ["slottet klar", "slottet klart"], ["är den räddad", "är det räddat"], ["Vid 0 är den klar", "Vid 0 är det klart"], ...TABT.sv(["spolades bort", "spolas bort"], ["spola bort", "spolade bort"])]
  },
  no: {
    N: "Sandslott|Sandkassen", B: "slott|slottet|slott|slottene", V: "bygge|Bygg", O: "på byggeplassen|byggeplassen|byggeplass", U: "time|timer", R: "en slottstegning|slottstegningen|slottstegninger|fotokort", I: "strandting|strandtingen|strandting", T: "fotobok|fotoboken|fotobøkene", A: "fjære|dager med fjære", F: "sandfestivalen|når sandfestivalen begynner", W: "dag", S: "Tidevannet kommer", w: "Krabben",
    C: "Sandkunstneren|Strandsol|Hjelpende hender|Vollgraven holder|Bumerang|Strandfunn|Gullspaden|Krabben|Regnskyll|Rot i strandvesken|Tyvaktig måke|Kjempebølge|Opptatt byggeplass|Forbyttede bøtter|Smeltet is", M: "bøtte|spade|vann|flagg|skjell|vindebro", K: "Sandkake|Sandtårn|Ridderborg|Havfrueslott",
    Q: "Hele stranden|Ridderne|Havfruene|Strand­kiosken|Livredderen|Ordføreren|Bade­gjestene|Speiderne|Feriebarna|Fiskerne", X: "Sandfestivalen begynner om 24 dager. Og vannet er visst litt nærmere enn i går.", D: "samle strandting, bygg sandslott", Y: "Den som sist gikk barbeint i sand, begynner. Turen går til venstre.", Z: "Noen ved dette bordet har tenkt å la en kjempebølge treffe slottet ditt.", L: "våt sand", H: "sand mellom fingrene",
    soft: [["En slott blir ødelagt", "Et slott skylles bort"], ["Et slott blir ødelagt", "Et slott skylles bort"], ["🔥 TID", "🌊 TID"], ["🔥 Tid", "🌊 Tid"], ["Hvilken slott samles", "Hvilket slott bygges"], ["Sandfestivalen telles", "Når sandfestivalen begynner, telles"], ["sandfestivalen begynner får", "sandfestivalen begynner, får"], ["sandfestivalen begynner flytter", "sandfestivalen begynner, flytter"], ["Sandkake krever", "Sandkaken krever"], ["Vindebro passer ikke i Sandkake", "Vindebroen trengs ikke til sandkaken"], ["Vindebro passer", "Vindebroen passer"], ["Sandkake har", "Sandkaken har"], ["på vann på", "på vannet på"], ["den som skal bli ødelagt", "den som skal skylles bort"], ["da blir det ødelagt og kastet", "da skylles slottet bort"], ["mangler bare", "mangler bare"], ["hver av dine slott", "hvert av dine slott"], ["én av dine slott", "ett av dine slott"], ["en av dine slott", "ett av dine slott"], ["Hver ferdig slott", "Hvert ferdige slott"], ["hver ferdig slott", "hvert ferdige slott"], ["Hver slott", "Hvert slott"], ["den billigste", "det billigste"], ["Bare den mest", "Bare det mest"], ["den er verdt", "det er verdt"], ["ved den på den hemmelige", "ved det på den hemmelige"], ["Er det 0 igjen, er den ferdig", "Er det 0 igjen, er det ferdig"], ["Den er ferdig med en gang", "Det er ferdig med en gang"], ["Ved 0 er den ferdig", "Ved 0 er det ferdig"], ["hvis den er ferdig før", "hvis det er ferdig før"], ["hvis den har 3", "hvis det har 3"], ["Den gir ingen ❤", "Det gir ingen ❤"], ["er den reddet", "er det reddet"], ["En slott", "Et slott"], [" en slott", " et slott"], ["den fulde Sandslott", "hele Sandslott"], ["den fulle Sandslott", "hele Sandslott"], ["begynner vinner", "begynner, vinner"], ...TABT.no(["skylt bort", "skylles bort"], ["skylle bort", "skylte bort"])]
  },
  fi: {
    N: "Hiekkalinnat|Hiekka­laatikko", B: "linna|linnat", V: "Rakenna", O: "rakennuspaikalla|rakennuspaikka", U: "tunti|tuntia", R: "kuvakortti|kuvakorttia", I: "rantatavara|rantatavarat", T: "valokuvakirja", A: "laskuvesi|Laskuvedet", F: "hiekkafestivaali|hiekkafestivaalin alkaessa", W: "päivä", S: "Vuorovesi nousee", w: "Rapu",
    C: "Hiekka­taiteilija|Ranta-aurinko|Auttavat kädet|Vallihauta pitää|Bumerangi|Rantalöydöt|Kultalapio|Rapu varastaa|Sadekuuro|Sotku rantakassissa|Varasteleva lokki|Jättiaalto|Varattu rakennus­paikka|Vaihtuneet ämpärit|Sulanut jäätelö", M: "ämpäri|lapio|vesi|lippu|simpukat|laskusilta", K: "hiekkakakku|hiekkatorni|ritarilinna|merenneidon linna",
    Q: "Koko ranta|Ritarit|Merenneidot|Ranta­kioski|Rantavahti|Pormestari|Uimarit|Partiolaiset|Lomalapset|Kalastajat", X: "Hiekkafestivaali alkaa 24 päivän päästä. Ja vesi taitaa olla vähän lähempänä kuin eilen.", D: "kerää rantatavaroita, rakenna linnoja", Y: "Aloittaja on se, joka on viimeksi kävellyt paljain jaloin hiekalla. Vuoro siirtyy vasemmalle.", Z: "Joku tässä pöydässä aikoo lähettää jättiaallon linnasi kimppuun.", L: "märkä hiekka", H: "hiekkaa sormissa",
    soft: [["Linna menee pilalle", "Aalto vie linnan"], ["🔥 VUOROVESI", "🌊 VUOROVESI"], ["🔥 Vuorovesi", "🌊 Vuorovesi"], ["Hiekkalinnat -pel", "Hiekkalinnat-pel"], ["lisäsi 1 tunti:", "lisäsi 1 tunnin:"], ["lisäsi sinulle 1 tunti:", "lisäsi sinulle 1 tunnin:"], ["Lisäsit 1 tunti:", "Lisäsit 1 tunnin:"], ...TABT.fi(["huuhtoutui pois", "huuhtoutuu pois"], ["jättiaalto vie"])]
  },
  en: {
    N: "Sandcastles|The Sandbox", B: "castle|castles", V: "build|Build", O: "on the building site|the building site|building site", U: "hour|hours", R: "castle plan|the castle plan|castle plans|photo card|photo cards", I: "beach item|beach items", T: "photo book|the photo book|photo books", A: "a low tide|Low tides", F: "the sand festival|when the sand festival begins", W: "day", S: "The tide is coming in", w: "the Crab",
    C: "The Sand Artist|Beach Sun|Helping Hands|The Moat Holds|Boomerang|Beach Finds|The Golden Spade|The Crab|Rain Shower|Beach Bag Mess|Thieving Gull|Giant Wave|Site Taken|Swapped Buckets|Melted Ice Cream", M: "bucket|spade|water|flag|shells|drawbridge", K: "Sand Pie|Sand Tower|Knight's Castle|Mermaid Palace",
    Q: "The Whole Beach|The Knights|The Mermaids|The Beach Kiosk|The Lifeguard|The Mayor|The Bathers|The Scouts|The Holiday Kids|The Fishermen", X: "The sand festival begins in 24 days. And the water seems a little closer than yesterday.", D: "collect beach items, build sandcastles", Y: "Whoever walked barefoot in sand most recently starts. Play passes to the left.", Z: "Someone at this table is planning to send a giant wave at your castle.", L: "wet sand", H: "sand between their fingers",
    soft: [["Castle ruined", "A castle washes away"], ["🔥 THE TIDE", "🌊 THE TIDE"], ["🔥 The tide", "🌊 The tide"], ["and build:", "and build castles:"], ["Sand Pie need bucket, spade", "The sand pie needs a bucket, a spade"], ["Drawbridge does not go in Sand Pie", "The drawbridge does not go with the sand pie"], ["Drawbridge does", "The drawbridge does"], ["Sand Pie have", "The sand pie has"], ["Tap water", "Tap the water"], ["that should be ruined", "that gets washed away"], ["hours in the building site", "hours on the building site"], ["in the building site", "on the building site"], ...TABT.en(["washed away", "wash away", "washes away"], ["wash away", "washed away"])]
  }
};
