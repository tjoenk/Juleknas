// Spejderturen: fire ture med udstyr og overnatninger, før sommerlejren åbner på dag 24. Glemmer man lejrpladsen, går bålet ud
const { EGNE, TABT } = require('./skabelon');
const egne = [
  "Lejrkalender",
  "Sommerlejren åbner om 24 dage, og logbogen er tom. Spejderturen er et tema, hvor I samler udstyr, tager på spejderture og driller hinanden frem til sommerlejren. Den med flest ❤ vinder.",
  "Tag på så mange spejderture, du kan. Jo længere væk, jo flere ❤. Flest ❤, når sommerlejren åbner, vinder.",
  "Om 24 dage åbner sommerlejren. Pak rygsækken, snør vandrestøvlerne, og tag på alt fra et hike til en bjergekspedition. Ræven stjæler fra din plade, og der er regn på vej. Lyn teltet, få Spejderlederen til at hjælpe, og find Genvejen. Og pas på, hvad du får på Byttemarked. Når sommerlejren åbner, vinder den med flest ❤.",
  "Den, der sidst har sovet i telt, begynder. Turen går til venstre.",
  "Sommerlejren åbner om 24 dage. Og der pusler noget uden for teltet.",
  "Nogen ved dette bord har tænkt sig at lade dit telt blæse væk.",
  "Der dufter af bål og grannåle, rygsækkene er pakket, og alle smiler lidt for venligt. Provianten forsvinder, så snart du vender ryggen til. Lejrpladsen står under vand uden forklaring. Nogen giver Ræven skylden. Nogen har skumfidus på fingrene.",
  "Og ude mellem træerne er et bål ganske stille ved at gå ud.",
  "Lejrens helt", "Årets spejder"
];
module.exports = {
  id: 'spejder', navn: 'Spejderturen', version: '2.74.0', ental: true,
  readme: 'go on scout trips before the summer camp',
  nyt: [
    "Nyt tema: Spejderturen. Pak rygsækken, og tag på alt fra et hike til en bjergekspedition, før sommerlejren åbner. Pas på Ræven og blæsten. Vælg det med knappen Tema.",
    "Nytt tema: Scoututflykten. Packa ryggsäcken och ge dig ut på allt från en hajk till en bergsexpedition innan sommarlägret öppnar. Se upp för Räven och blåsten. Välj det med knappen Tema.",
    "Nytt tema: Speiderturen. Pakk sekken, og dra på alt fra en haik til en fjellekspedisjon før sommerleiren åpner. Pass på Reven og vinden. Velg det med knappen Tema.",
    "Uusi teema: Partioretki. Pakkaa reppu ja lähde retkille päivävaelluksesta vuorivaellukseen ennen kesäleiriä. Varo Kettua ja tuulta. Valitse se Teema-painikkeella.",
    "New theme: Scout Trip. Pack your backpack and go on everything from a hike to a mountain trek before the summer camp opens. Watch out for the Fox and the wind. Choose it with the Theme button."
  ],
  css: {
    accent: ['#b8481f', '#803012'], knap: ['#24608a', '#17425f', '#e2eff6'], top: ['#4d8050', '#234a30'], titel: ['#f6b53c', '#fff4d0'],
    kort: { MEL: '#b5482f', SUKKER: '#80522a', SMØR: '#2f7d5b', MANDLER: '#a8782c', KRYDDERI: '#c9661c', ÆG: '#2a6f9e' }
  },
  ovn: [14, 16, 186, 128],
  da: {
    N: 'Spejderturen|Spirerne', B: 'en spejdertur|spejderturen|spejderture|spejderturene', V: 'tage på spejdertur|tag på spejdertur|gennemført', O: 'en lejrplads|lejrpladsen|lejrpladser|på lejrpladsen', U: 'en overnatning|overnatningen|overnatninger|overnatningerne', tid: 'lejrtid|lejrtiden',
    D: 'saml udstyr, og tag på spejdertur', T: 'logbog|logbogen|logbøger|logbøgerne', rk: 'turkort', I: 'udstyr|udstyrskort', A: 'pakke hjemmefra|når der er pakke hjemmefra', F: 'sommerlejren åbner|når sommerlejren åbner|sommerlejren åbner', W: 'dag|dage|på dag', S: 'bålet går ud', ikon: '💨',
    C: 'Spejderlederen|Genvejen|Natløb|Teltet er lynet|Bumerang|Byttemarked|Guldmærket|Ræven|Regnvejr|Rod i rygsækken|Sulten kammerat|Teltet blæser væk|Oversvømmet lejrplads|Forbyttede rygsække|Støvler i mudderet',
    M: 'rygsæk|vandre­støvler|telt|Rafter & Reb|proviant|kort og kompas', Md: 'rygsækken|vandrestøvlerne|teltet|rafterne og rebet|provianten|kortet og kompasset', K: 'Hike|Weekendtur|Ødemarkstur|Bjergekspedition', Kd: 'hiket|weekendturen',
    Q: 'Hele spejdergruppen|Patruljen|Ulveungerne|Roverne|Familiespejderne|Stifinderne|Bjergbestigerne|Natur­vejlederen|Forældrene|Gruppelederen',
    stop: 'lyn teltet', saet: 'slå lejr', igang: 'på lejrpladsen', faerdig: 'hjemme igen',
    braendt: { kort: 'teltet blæser væk', felt: 'hvor teltet skal blæse væk', inf: 'blæse teltet væk hos', datid: 'blæste teltet væk hos', saa: 'må begynde forfra' },
    ekstra: { inf: 'sende regnvejr til', datid: 'sendte regnvejr til' },
    laas: { inf: 'oversvømme', datid: 'oversvømmede', knap: 'tør lejrpladsen' },
    klister: { kort: 'støvlerne sidder fast i mudderet', er: 'sidder fast i mudderet', felt: 'der skal sidde fast i mudderet', inf: 'lave mudder hos', datid: 'lavede mudder hos', fri: 'få støvlerne fri', knap: 'få dem fri' },
    roeg: { datid: 'bålet gik ud', nutid: 'må opgives', ramt: 'opgivet' },
    tekst: {
      ...Object.fromEntries(EGNE.map((k, i) => [k, egne[i]])),
      "5 nye slags kort, hemmelige bestillinger og røg i køkkenet.": "5 nye slags kort, hemmelige bestillinger og bål, der går ud.",
      "Få drillekort og ingen røg i køkkenet.": "Få drillekort og ingen bål, der går ud.",
      "<strong>Første gang?</strong> Start med Småknas. Det har færre slags kort og ingen røg i køkkenet, så du lærer hurtigt at bage. Bagefter er du klar til det fulde Juleknas.": "<strong>Første gang?</strong> Start med Spirerne. Det har færre slags kort og ingen bål, der går ud, så du lærer hurtigt at tage på spejdertur. Bagefter er du klar til hele Spejderturen.",
      "Lås en andens tomme ovn. Rækken kan stadig fyldes, men ikke bages. Ejeren låser op i sin egen tur med 2 ens ingredienser fra hånd eller plade. Kortet ligger på ovnen, til der er betalt, og kasseres så.": "Oversvøm en andens tomme lejrplads. Rækken kan stadig fyldes, men der kan ikke slås lejr. Ejeren tørrer lejrpladsen i sin egen tur med 2 ens ting fra hånd eller plade. Kortet ligger på lejrpladsen, til der er betalt, og kasseres så."
    }
  },
  sv: {
    N: "Scout­utflykten|Spårarna", B: "utflykt|utflykten|utflykter|utflykterna", V: "slå läger|Slå läger", O: "på lägerplatsen|lägerplatsen|lägerplats", U: "övernattning|övernattningar", R: "en färdplan|färdplanen|färdplaner|utflyktskort", I: "sak|saken|saker", T: "loggbok|loggboken|loggböckerna", A: "paket hemifrån|dagar med paket hemifrån", F: "sommarlägret|när sommarlägret öppnar", W: "dag", S: "Elden slocknar", w: "Räven",
    C: "Scout­ledaren|Genvägen|Nattlöpning|Tältet är stängt|Bumerang|Bytesmarknad|Guldmärket|Räven|Regnväder|Röra i ryggsäcken|Hungrig kamrat|Tältet blåser bort|Översvämmad lägerplats|För­växlade ryggsäckar|Kängorna i leran", M: "ryggsäck|vandrings­kängor|tält|slanor & rep|matsäck|karta och kompass", K: "Hajk|Helgtur|Vildmarkstur|Bergs­expedition",
    Q: "Hela scoutkåren|Patrullen|Vargungarna|Roverscouterna|Familje­scouterna|Stigfinnarna|Bergs­klättrarna|Naturguiden|Föräldrarna|Kårchefen", X: "Sommarlägret öppnar om 24 dagar. Och det prasslar utanför tältet.", D: "samla utrustning, ge er ut på utflykter", Y: "Den som senast sov i tält börjar. Turen går åt vänster.", Z: "Någon vid det här bordet tänker låta ditt tält blåsa bort.", L: "lägereld och granbarr", H: "marshmallow på fingrarna",
    soft: [["En utflykt förstörs", "Tältet blåser bort"], ["🔥 ELDEN SLOCKNAR", "💨 ELDEN SLOCKNAR"], ["🔥 Elden slocknar", "💨 Elden slocknar"], ["Hajk kräver", "Hajken kräver"], ["Karta och kompass passar inte i Hajk", "Kartan och kompassen behövs inte till hajken"], ["Karta och kompass passar", "Kartan och kompassen passar"], ["Hajk har", "Hajken har"], ["på tält på", "på tältet på"], ["saknar bara", "saknar bara ett"], ["tar tält", "tar ett tält"], ["den utflykt som ska förstöras", "den utflykt där tältet ska blåsa bort"], ["då förstörs din utflykt och slängs", "då avbryts din utflykt och slängs"], ...TABT.sv(["blev avbruten", "avbryts"], ["låta tältet blåsa bort från", "lät tältet blåsa bort från"])]
  },
  no: {
    N: "Speiderturen|Små­speiderne", B: "speidertur|speiderturen|speiderturer|speiderturene", V: "slå leir|Slå leir", O: "på leirplassen|leirplassen|leirplass", U: "overnatting|overnattinger", R: "en turplan|turplanen|turplaner|turkort", I: "ting|tingen|ting", T: "loggbok|loggboken|loggbøkene", A: "pakke hjemmefra|dager med pakke hjemmefra", F: "sommerleiren|når sommerleiren åpner", W: "dag", S: "Bålet slukner", w: "Reven",
    C: "Speider­lederen|Snarveien|Nattløp|Teltet er lukket|Bumerang|Byttemarked|Gullmerket|Reven|Regnvær|Rot i sekken|Sulten kamerat|Teltet blåser bort|Oversvømt leirplass|Forbyttede sekker|Støvlene i gjørma", M: "ryggsekk|turstøvler|telt|rajer & tau|proviant|kart og kompass", K: "Haik|Helgetur|Villmarkstur|Fjell­ekspedisjon",
    Q: "Hele speider­gruppen|Patruljen|Ulveungene|Roverne|Familie­speiderne|Stifinnerne|Fjell­klatrerne|Naturguiden|Foreldrene|Gruppelederen", X: "Sommerleiren åpner om 24 dager. Og noe rasler utenfor teltet.", D: "samle utstyr, dra på speiderturer", Y: "Den som sist sov i telt, begynner. Turen går til venstre.", Z: "Noen ved dette bordet har tenkt å la teltet ditt blåse bort.", L: "bål og granbar", H: "marshmallow på fingrene",
    soft: [["En speidertur blir ødelagt", "Teltet blåser bort"], ["🔥 BÅLET SLUKNER", "💨 BÅLET SLUKNER"], ["🔥 Bålet slukner", "💨 Bålet slukner"], ["Sommerleiren telles", "Når sommerleiren åpner, telles"], ["sommerleiren åpner får", "sommerleiren åpner, får"], ["sommerleiren åpner flytter", "sommerleiren åpner, flytter"], ["Haik krever", "Haiken krever"], ["Kart og kompass passer ikke i Haik", "Kartet og kompasset trengs ikke til haiken"], ["Kart og kompass passer", "Kartet og kompasset passer"], ["Haik har", "Haiken har"], ["på telt på", "på teltet på"], ["mangler bare", "mangler bare et"], ["tar telt", "tar et telt"], ["den som skal bli ødelagt", "den der teltet skal blåse bort"], ["da blir det ødelagt og kastet", "da blir turen avbrutt og kastet"], ...TABT.no(["ble avbrutt", "blir avbrutt"], ["la teltet blåse bort fra", "lot teltet blåse bort fra"])]
  },
  fi: {
    N: "Partio­retki|Sudenpennut", B: "retki|retket", V: "Leiriydy", O: "leiripaikalla|leiripaikka", U: "yö|yötä", R: "retkikortti|retkikorttia", I: "varuste|varusteet", T: "lokikirja", A: "paketti kotoa|Paketit kotoa", F: "kesäleiri|kesäleirin alkaessa", W: "päivä", S: "Nuotio sammuu", w: "Kettu",
    C: "Partio­johtaja|Oikotie|Yösuunnistus|Teltta on kiinni|Bumerangi|Vaihtotori|Kultamerkki|Kettu|Sadesää|Sotku repussa|Nälkäinen kaveri|Teltta lentää pois|Tulviva leiripaikka|Vaihtuneet reput|Kengät mudassa", M: "reppu|vaellus­kengät|teltta|riu’ut & köysi|eväät|kartta ja kompassi", K: "päivä­vaellus|viikonloppu­retki|erämaaretki|vuori­vaellus",
    Q: "Koko lippukunta|Vartio|Seikkailijat|Vaeltajat|Perhe­partio|Polun­löytäjät|Vuorikiipeilijät|Luonto-opas|Vanhemmat|Lippukunnan­johtaja", X: "Kesäleiri alkaa 24 päivän päästä. Ja teltan ulkopuolella rapisee.", D: "kerää varusteita, lähde retkille", Y: "Aloittaja on se, joka on viimeksi nukkunut teltassa. Vuoro siirtyy vasemmalle.", Z: "Joku tässä pöydässä aikoo antaa telttasi lentää pois.", L: "nuotio ja kuusenneulaset", H: "vaahtokarkkia sormissa",
    soft: [["Retki menee pilalle", "Teltta lentää pois"], ["🔥 NUOTIO SAMMUU", "💨 NUOTIO SAMMUU"], ["🔥 Nuotio sammuu", "💨 Nuotio sammuu"], ...TABT.fi(["kesken jäi", "jää kesken"], ["lennätetään teltta"])]
  },
  en: {
    N: "Scout Trip|Little Scouts", B: "trip|trips", V: "set up camp|Set up camp", O: "at the campsite|the campsite|campsite", U: "night|nights", R: "trip plan|the trip plan|trip plans|trip card|trip cards", I: "item|items", T: "logbook|the logbook|logbooks", A: "a parcel from home|Parcels from home", F: "the summer camp|when the summer camp opens", W: "day", S: "The fire goes out", w: "the Fox",
    C: "The Scout Leader|The Shortcut|Night Hike|Tent Zipped Up|Boomerang|Swap Market|The Golden Badge|The Fox|Rainy Weather|Messy Backpack|Hungry Friend|Tent Blown Away|Flooded Campsite|Mixed-up Backpacks|Boots in the Mud", M: "backpack|hiking boots|tent|poles & rope|provisions|map and compass", K: "Hike|Weekend Trip|Wilderness Trip|Mountain Trek",
    Q: "The Whole Scout Group|The Patrol|The Cubs|The Rovers|The Family Scouts|The Pathfinders|The Mountaineers|The Nature Guide|The Parents|The Group Leader", X: "The summer camp opens in 24 days. And something is rustling outside the tent.", D: "collect gear, go on scout trips", Y: "Whoever slept in a tent most recently starts. Play passes to the left.", Z: "Someone at this table is planning to let your tent blow away.", L: "campfire and pine needles", H: "marshmallow on their fingers",
    soft: [["Trip ruined", "A tent blows away"], ["🔥 THE FIRE GOES OUT", "💨 THE FIRE GOES OUT"], ["🔥 The fire goes out", "💨 The fire goes out"], ["nights in the campsite", "nights at the campsite"], ["Trips in the campsite", "Trips at the campsite"], ["2 The Shortcut cards", "2 Shortcut cards"], ["Hike need backpack", "The hike needs a backpack"], ["Map and compass does not go in Hike", "The map and compass do not go with the hike"], ["Map and compass does", "The map and compass do"], ["Hike have", "The hike has"], ["only need tent", "only need a tent"], ["Tap tent", "Tap the tent"], ["takes tent", "takes a tent"], ["that should be ruined", "whose tent should blow away"], ...TABT.en(["were abandoned", "are abandoned", "is abandoned"], ["blow away the tent from", "blew away the tent from"])]
  }
};
