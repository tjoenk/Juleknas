// Madpakker: fire madpakker, der skal smøres, før skolebussen kører i minut 24. Glemmer man skærebrættet, bliver brødet tørt
const { EGNE, TABT } = require('./skabelon');
const egne = [
  "Minutkalender",
  "Skolebussen kører om 24 minutter, og madkasserne er tomme. Madpakker er et tema, hvor I samler mad, smører madpakker og driller hinanden, til bussen kører. Den med flest ❤ vinder.",
  "Smør så mange gode madpakker, du kan. Jo større madpakke, jo flere ❤. Flest ❤, når bussen kører, vinder.",
  "Om 24 minutter kører skolebussen. Saml mad, og smør alt fra en ostemad til en kæmpemadpakke. Mågen stjæler fra din plade, og smørret er hårdt som sten. Hold låget på, få Smørrebrødsjomfruen til at hjælpe, og tænd for Smøremaskinen. Og pas på, hvad du får i Madbytte. Når bussen kører, vinder den med flest ❤.",
  "Den, der sidst har smurt en madpakke, begynder. Turen går til venstre.",
  "Skolebussen kører om 24 minutter. Og der sidder en måge i vindueskarmen.",
  "Nogen ved dette bord har tænkt sig at mase en banan i din madkasse.",
  "Der dufter af rugbrød og leverpostej, uret tikker, og alle smiler lidt for venligt. Osten forsvinder, så snart du vender ryggen til. Skærebrættet bliver beskidt uden forklaring. Nogen giver mågen skylden. Nogen har syltetøj på fingrene.",
  "Og ovre på skærebrættet ligger et stykke brød og bliver ganske langsomt tørt.",
  "Madpakkemester", "Årets madpakkesmører"
];
module.exports = {
  id: 'madpakke', navn: 'Madpakker', version: '2.72.0', ental: true,
  readme: 'pack lunches before the school bus leaves',
  nyt: [
    "Nyt tema: Madpakker. Skolebussen kører om 24 minutter, og madkasserne er tomme. Pas på Mågen og den maste banan. Vælg det med knappen Tema.",
    "Nytt tema: Matsäckar. Skolbussen går om 24 minuter och matlådorna är tomma. Se upp för Fiskmåsen och den mosade bananen. Välj det med knappen Tema.",
    "Nytt tema: Matpakker. Skolebussen går om 24 minutter, og matboksene er tomme. Pass på Måka og den moste bananen. Velg det med knappen Tema.",
    "Uusi teema: Eväät. Koulubussi lähtee 24 minuutin päästä, ja eväsrasiat ovat tyhjiä. Varo Lokkia ja muussattua banaania. Valitse se Teema-painikkeella.",
    "New theme: Packed Lunches. The school bus leaves in 24 minutes, and the lunch boxes are empty. Watch out for the Seagull and the squashed banana. Choose it with the Theme button."
  ],
  css: {
    accent: ['#b5402c', '#812a1c'], knap: ['#2a6396', '#1b466d', '#e3eef8'], top: ['#3a82bd', '#1d4a73'], titel: ['#ffcf4a', '#fff6d2'],
    kort: { MEL: '#2a78a8', SUKKER: '#7a4a26', SMØR: '#a8503c', MANDLER: '#4f8a2f', KRYDDERI: '#c98a10', ÆG: '#7d4fa0' }
  },
  ovn: [14, 16, 186, 150],
  da: {
    N: 'Madpakker|Klemmen', B: 'en madpakke|madpakken|madpakker|madpakkerne', V: 'smøre madpakken|smør madpakken|smurt', O: 'et skærebræt|skærebrættet|skærebrætter|på skærebrættet', U: 'et minut|minuttet|minutter|minutterne', tid: 'smøretid|smøretiden',
    D: 'saml mad, og smør madpakker', T: 'skoletaske|skoletasken|skoletasker|skoletaskerne', rk: 'madpakkekort', I: 'mad|madkort', A: 'fyldt køleskab|når køleskabet er fyldt', F: 'bussen kører|når bussen kører|bussen kører', W: 'minut|minutter|i minut', S: 'tørt brød', ikon: '🍞',
    C: 'Smørrebrøds­jomfruen|Smøre­maskinen|Ekstra hænder|Låget er på|Nej tak, selv tak|Madbytte|Guld­madkassen|Mågen|Hårdt smør|Rod i køleskabet|Sulten lillebror|Mast banan|Beskidt skærebræt|Forbyttede madkasser|Klistret syltetøj',
    M: 'madkasse|rugbrød|leverpostej|gulerod og æble|ost|müslibar', Md: 'madkassen|rugbrødet|leverpostejen|guleroden og æblet|osten|müslibaren', K: 'Ostemad|Skole­madpakke|Turmadpakke|Kæmpe­madpakke', Kd: 'ostemaden|skolemadpakken',
    Q: 'Hele skolen|Spejderne|Skovturen|Håndværkerne|Fritids­hjemmet|Svømmeholdet|Bedste­forældrene|Togturen|Museums­turen|Klasse 3.B',
    stop: 'luk låget', saet: 'smør', igang: 'på skærebrættet', faerdig: 'klar til turen',
    braendt: { kort: 'en banan bliver mast', felt: 'der skal have en mast banan', inf: 'mase en banan hos', datid: 'masede en banan hos', saa: 'må smøres forfra' },
    ekstra: { inf: 'give hårdt smør til', datid: 'gav hårdt smør til' },
    laas: { inf: 'spilde på', datid: 'spildte på', knap: 'vask det af' },
    klister: { kort: 'rækken klistrer fast i syltetøj', er: 'klistrer fast i syltetøj', felt: 'der skal klistre fast', inf: 'spilde syltetøj hos', datid: 'spildte syltetøj hos', fri: 'tørre syltetøjet af', knap: 'tør det af' },
    roeg: { datid: 'brødet blev tørt', nutid: 'får tørt brød', ramt: 'tør' },
    tekst: {
      ...Object.fromEntries(EGNE.map((k, i) => [k, egne[i]])),
      "Få drillekort og ingen røg i køkkenet.": "Få drillekort og intet tørt brød.",
      "5 nye slags kort, hemmelige bestillinger og røg i køkkenet.": "5 nye slags kort, hemmelige bestillinger og brød, der bliver tørt.",
      "<strong>Første gang?</strong> Start med Småknas. Det har færre slags kort og ingen røg i køkkenet, så du lærer hurtigt at bage. Bagefter er du klar til det fulde Juleknas.": "<strong>Første gang?</strong> Start med Klemmen. Det har færre slags kort og intet tørt brød, så du lærer hurtigt at smøre madpakker. Bagefter er du klar til hele Madpakker.",
      "Lås en andens tomme ovn. Rækken kan stadig fyldes, men ikke bages. Ejeren låser op i sin egen tur med 2 ens ingredienser fra hånd eller plade. Kortet ligger på ovnen, til der er betalt, og kasseres så.": "Gør en andens tomme skærebræt beskidt. Rækken kan stadig fyldes, men madpakken kan ikke smøres. Ejeren vasker det af i sin egen tur med 2 ens ting fra hånd eller plade. Kortet ligger på skærebrættet, til der er betalt, og kasseres så."
    }
  },
  sv: {
    N: "Matsäckar|Mackan", B: "matsäck|matsäcken|matsäckar|matsäckarna", V: "packa matsäck|Packa matsäcken", O: "på skärbrädan|skärbrädan|skärbräda", U: "minut|minuter", R: "en matplan|matplanen|matplaner|matsäckskort", I: "sak|saken|saker", T: "skolväska|skolväskan|skolväskorna", A: "fullt kylskåp|minuter med fullt kylskåp", F: "bussens avgång|när bussen går", W: "minut", S: "Torrt bröd", w: "Fiskmåsen",
    C: "Smörgås­mästaren|Bred­maskinen|Extra händer|Locket är på|Nej tack, ta själv|Matbyte|Guldlådan|Fiskmåsen|Hårt smör|Röra i kylen|Hungrig lillebror|Mosad banan|Smutsig skärbräda|För­växlade matlådor|Klibbig sylt", M: "matlåda|rågbröd|leverpastej|morot och äpple|ost|müslibar", K: "Ostmacka|Skol­matsäck|Utflykts­matsäck|Jätte­matsäck",
    Q: "Hela skolan|Scouterna|Skogs­utflykten|Hantverkarna|Fritids|Simgruppen|Mor- och farföräldrarna|Tågresan|Museibesöket|Klass 3B", X: "Skolbussen går om 24 minuter. Och det sitter en mås på fönsterbrädan.", D: "samla mat, packa matsäckar", Y: "Den som senast packade en matsäck börjar. Turen går åt vänster.", Z: "Någon vid det här bordet tänker mosa en banan i din matlåda.", L: "rågbröd och leverpastej", H: "sylt på fingrarna",
    soft: [["En matsäck förstörs", "En banan mosas"], ["🔥 TORRT BRÖD", "🍞 TORRT BRÖD"], ["🔥 Torrt bröd", "🍞 Torrt bröd"], ["Ostmacka kräver matlåda", "Ostmackan kräver matlåda"], ["Müslibar passar inte i Ostmacka", "Müslibaren behövs inte till ostmackan"], ["Müslibar passar", "Müslibaren passar"], ["Ostmacka har", "Ostmackan har"], ["på leverpastej på", "på leverpastejen på"], ["saknar bara en leverpastej", "saknar bara leverpastej"], ["den matsäck som ska förstöras", "den matsäck som ska få en mosad banan"], ["då förstörs din matsäck och slängs", "då blir brödet torrt och matsäcken slängs"], ["24 dagar", "24 minuter"], ["1 dag framåt", "1 minut framåt"], ...TABT.sv(["blev torr", "blir torra"], ["mosa en banan i", "mosade en banan i"])]
  },
  no: {
    N: "Matpakker|Brødskiva", B: "matpakke|matpakken|matpakker|matpakkene", V: "smøre matpakke|Smør matpakken", O: "på skjærebrettet|skjærebrettet|skjærebrett", U: "minutt|minutter", R: "en matplan|matplanen|matplaner|matpakkekort", I: "ting|tingen|ting", T: "skolesekk|skolesekken|skolesekkene", A: "fullt kjøleskap|minutter med fullt kjøleskap", F: "bussens avgang|når bussen går", W: "minutt", S: "Tørt brød", w: "Måka",
    C: "Smørbrød­mesteren|Smøre­maskinen|Ekstra hender|Lokket er på|Nei takk, ta selv|Matbytte|Gull­matboksen|Måka|Hardt smør|Rot i kjøleskapet|Sulten lillebror|Most banan|Skittent skjærebrett|Forbyttede matbokser|Klissete syltetøy", M: "matboks|rugbrød|leverpostei|gulrot og eple|ost|müslibar", K: "Ostebrødskive|Skole­matpakke|Turmatpakke|Kjempe­matpakke",
    Q: "Hele skolen|Speiderne|Skogturen|Håndverkerne|Skolefritids­ordningen|Svømmegruppa|Beste­foreldrene|Togturen|Museumsturen|Klasse 3B", X: "Skolebussen går om 24 minutter. Og det sitter en måke i vinduskarmen.", D: "samle mat, smør matpakker", Y: "Den som sist smurte en matpakke, begynner. Turen går til venstre.", Z: "Noen ved dette bordet har tenkt å mose en banan i matboksen din.", L: "rugbrød og leverpostei", H: "syltetøy på fingrene",
    soft: [["En matpakke blir ødelagt", "En banan blir most"], ["🔥 TØRT BRØD", "🍞 TØRT BRØD"], ["🔥 Tørt brød", "🍞 Tørt brød"], ["Ostebrødskive krever", "Ostebrødskiven krever"], ["Müslibar passer ikke i Ostebrødskive", "Müslibaren trengs ikke til ostebrødskiven"], ["Müslibar passer", "Müslibaren passer"], ["Ostebrødskive har", "Ostebrødskiven har"], ["på leverpostei på", "på leverposteien på"], ["mangler bare en leverpostei", "mangler bare leverpostei"], ["den som skal bli ødelagt", "den som skal få en most banan"], ["da blir det ødelagt og kastet", "da blir brødet tørt, og matpakken kastes"], ["24 dagene", "24 minuttene"], ["1 dag fram", "1 minutt fram"], ["Lås en tom skjærebrett", "Lås et tomt skjærebrett"], ["Bussens avgang telles", "Når bussen går, telles"], ...TABT.no(["ble tørr", "blir tørre"], ["mose en banan i", "moste en banan i"])]
  },
  fi: {
    N: "Eväät|Voileipä", B: "eväspaketti|eväspaketit", V: "Tee eväät", O: "leikkuulaudalla|leikkuulauta", U: "minuutti|minuuttia", R: "eväskortti|eväskorttia", I: "tarvike|tarvikkeet", T: "koulureppu", A: "täysi jääkaappi|Täysi jääkaappi", F: "bussin lähtö|bussin lähtiessä", W: "minuutti", S: "Leipä kuivuu", w: "Lokki",
    C: "Voileipä­mestari|Voitelukone|Lisäkädet|Kansi kiinni|Ei kiitos|Eväiden vaihto|Kultarasia|Lokki|Kova voi|Sotku jääkaapissa|Nälkäinen pikkuveli|Muussattu banaani|Likainen leikkuulauta|Vaihtuneet eväsrasiat|Tahmea hillo", M: "eväsrasia|ruisleipä|maksa­pasteija|porkkana ja omena|juusto|mysli­patukka", K: "juusto­leipä|koulu­paketti|retki­paketti|jätti­paketti",
    Q: "Koko koulu|Partiolaiset|Metsäretki|Remonttimiehet|Iltapäivä­kerho|Uimaryhmä|Isovanhemmat|Junamatka|Museoretki|Luokka 3B", X: "Koulubussi lähtee 24 minuutin päästä. Ja ikkunalaudalla istuu lokki.", D: "kerää tarvikkeita, tee eväitä", Y: "Aloittaja on se, joka on viimeksi tehnyt eväät. Vuoro siirtyy vasemmalle.", Z: "Joku tässä pöydässä aikoo muussata banaanin eväsrasiaasi.", L: "ruisleipä ja maksapasteija", H: "hilloa sormissa",
    soft: [["Eväspaketti menee pilalle", "Banaani muussautuu"], ["🔥 LEIPÄ KUIVUU", "🍞 LEIPÄ KUIVUU"], ["🔥 Leipä kuivuu", "🍞 Leipä kuivuu"], ["24 päivää", "24 minuuttia"], ["1 päivä eteenpäin", "1 minuutti eteenpäin"], ...TABT.fi(["kuivaksi meni", "kuivuu"], ["muussataan banaanilla"])]
  },
  en: {
    N: "Packed Lunches|Quick Sandwich", B: "lunch|lunches", V: "make lunch|Make the lunch", O: "on the chopping board|the chopping board|chopping board", U: "minute|minutes", R: "menu|the menu|menus|lunch card|lunch cards", I: "item|items", T: "school bag|the school bag|school bags", A: "a full fridge|A full fridge", F: "departure|when the bus leaves", W: "minute", S: "Dry bread", w: "the Seagull",
    C: "The Sandwich Master|Spreading Machine|Extra Hands|The Lid Is On|No Thanks, You Have It|Lunch Swap|Golden Lunch Box|The Seagull|Hard Butter|Messy Fridge|Hungry Little Brother|Squashed Banana|Dirty Chopping Board|Swapped Lunch Boxes|Sticky Jam", M: "lunch box|rye bread|liver pâté|carrot and apple|cheese|granola bar", K: "Cheese Sandwich|School Lunch|Trip Lunch|Giant Lunch",
    Q: "The Whole School|The Scouts|The Forest Trip|The Builders|The After-School Club|The Swim Team|The Grandparents|The Train Ride|The Museum Trip|Class 3B", X: "The school bus leaves in 24 minutes. And there is a seagull on the windowsill.", D: "collect food, pack lunches", Y: "Whoever last packed a lunch starts. Play passes to the left.", Z: "Someone at this table is planning to squash a banana in your lunch box.", L: "rye bread and liver pâté", H: "jam on their fingers",
    soft: [["Lunch ruined", "A banana is squashed"], ["🔥 DRY BREAD", "🍞 DRY BREAD"], ["🔥 Dry bread", "🍞 Dry bread"], ["Cheese Sandwich need lunch", "The cheese sandwich needs a lunch"], ["Granola bar does not go in Cheese Sandwich", "The granola bar does not go in the cheese sandwich"], ["Granola bar does", "The granola bar does"], ["Cheese Sandwich have", "The cheese sandwich has"], ["Tap liver", "Tap the liver"], ["that should be ruined", "that should get a squashed banana"], ["start in minute", "start at minute"], ["24 days", "24 minutes"], ["1 day (", "1 minute ("], ["place, lunch or", "place, make lunch or"], ["in the chopping board", "on the chopping board"], ["then it is ruined and discarded", "then the bread dries out and the lunch is discarded"], ...TABT.en(["dried out", "dry out", "dries out"], ["squash a banana in", "squashed a banana in"])]
  }
};
