// Cocktailparty: fire drinks uden alkohol, der skal rystes, før festen på tagterrassen begynder på dag 24
const { EGNE, TABT } = require('./skabelon');
const egne = [
  "Festkalender",
  "Der er fest på tagterrassen om 24 dage, og køletasken er tom. Cocktailparty er et tema, hvor I samler ingredienser, blander drinks uden alkohol og driller hinanden frem til festen. Den med flest ❤ vinder.",
  "Bland så mange gode drinks, du kan. Jo flottere drink, jo flere ❤. Flest ❤, når festen begynder, vinder.",
  "Om 24 dage er der fest på tagterrassen. Saml ingredienser, og bland alt fra hindbærbrus til en solnedgang i lag. Alle drinks er uden alkohol. Barabekatten stjæler fra din plade, og låget på shakeren sidder fast. Hold privat fest, få Bartenderen til at hjælpe, og tænd for Turboblenderen. Og pas på, hvad du får i Skål rundt. Når festen begynder, vinder den med flest ❤.",
  "Den, der sidst har drukket af sugerør, begynder. Turen går til venstre.",
  "Der er fest på tagterrassen om 24 dage. Og der hænger en abe i lampen over baren.",
  "Nogen ved dette bord har tænkt sig at tabe din bakke.",
  "Der dufter af lime og hindbær, lyskæderne er tændt, og alle smiler lidt for venligt. Isen smelter, så snart du vender ryggen til. Låget sidder fast uden forklaring. Nogen giver aben skylden. Nogen har sirup på fingrene.",
  "Og ovre bag baren begynder noget ganske stille at bruse.",
  "Festens stjerne", "Årets bartender"
];
module.exports = {
  id: 'cocktail', navn: 'Cocktailparty', version: '2.71.0', ental: true,
  readme: 'mix alcohol-free drinks for a rooftop party',
  nyt: [
    "Nyt tema: Cocktailparty. Bland drinks uden alkohol, før festen på tagterrassen begynder. Pas på Barabekatten og den tabte bakke. Vælg det med knappen Tema.",
    "Nytt tema: Cocktailparty. Blanda alkoholfria drinkar innan festen på takterrassen börjar. Se upp för Barapan och den tappade brickan. Välj det med knappen Tema.",
    "Nytt tema: Cocktailparty. Bland alkoholfrie drinker før festen på takterrassen begynner. Pass på Barapen og det mistede brettet. Velg det med knappen Tema.",
    "Uusi teema: Cocktailjuhlat. Sekoita alkoholittomia juomia ennen kattoterassin juhlia. Varo Baariapinaa ja pudonnutta tarjotinta. Valitse se Teema-painikkeella.",
    "New theme: Cocktail Party. Mix alcohol-free drinks before the rooftop party begins. Watch out for the Bar Monkey and the dropped tray. Choose it with the Theme button."
  ],
  css: {
    accent: ['#c2452d', '#87291a'], knap: ['#0f6b6b', '#0a4a4b', '#e0f2f0'], top: ['#1f8a86', '#0d4350'], titel: ['#ff9f5a', '#fff3c9'],
    kort: { MEL: '#2f7fa8', SUKKER: '#2c8a8a', SMØR: '#d9791c', MANDLER: '#4f8a2f', KRYDDERI: '#b8264f', ÆG: '#8a4fa0' }
  },
  ovn: [14, 16, 186, 138],
  da: {
    N: 'Cocktailparty|Minibar', B: 'en drink|drinken|drinks|drinksene', V: 'blande drinks|bland drinks|blandet', O: 'en shaker|shakeren|shakere|i shakeren', U: 'et ryst|rystet|ryst|rystene', tid: 'rystetid|rystetiden',
    D: 'saml ingredienser, og bland drinks', T: 'køletaske|køletasken|køletasker|køletaskerne', rk: 'drinkkort', I: 'ingredienser|ingredienskort', A: 'happy hour|når der er happy hour', F: 'festen begynder|når festen begynder|skål', W: 'dag|dage|på dag', S: 'det bruser over', ikon: '🌊',
    C: 'Bartenderen|Turboblender|Ryste­maskinen|Privat fest|Citronsprøjt|Skål rundt|Guldshakeren|Barabe­katten|Smeltet is|Rod i baren|Tørstig gæst|Tabt bakke|Låget sidder fast|Forbyttede glas|Klistret bardisk',
    M: 'glas med is|danskvand|juice|lime|sirup|papir­paraply', Md: 'glasset med is|danskvanden|juicen|limen|siruppen|papirparaplyen', K: 'Hindbærbrus|Citrusfizz|Palmestrand|Solnedgang', Kd: 'hindbærbrusen|Citrusfizz',
    Q: 'Hele festen|Strandklubben|Havefesten|Jazzbandet|Fødselaren|Naboerne|Danseholdet|Surferne|Karaokeholdet|Børnebordet',
    stop: 'hold privat fest', saet: 'ryst', igang: 'i shakeren', faerdig: 'klar til festen',
    braendt: { kort: 'en bakke bliver tabt', felt: 'der skal tabes', inf: 'tabe bakken hos', datid: 'tabte bakken hos', saa: 'må blandes forfra' },
    ekstra: { inf: 'smelte isen hos', datid: 'smeltede isen hos' },
    laas: { inf: 'sætte låget fast på', datid: 'satte låget fast på', knap: 'få låget af' },
    klister: { kort: 'rækken klistrer fast til baren', er: 'klistrer fast til baren', felt: 'der skal klistre fast', inf: 'klistre bardisken til hos', datid: 'klistrede bardisken til hos', fri: 'tørre bardisken af', knap: 'tør af' },
    roeg: { datid: 'det bruste over', nutid: 'bruser over', ramt: 'bruset over' },
    tekst: {
      ...Object.fromEntries(EGNE.map((k, i) => [k, egne[i]])),
      "Få drillekort og ingen røg i køkkenet.": "Få drillekort og intet, der bruser over.",
      "5 nye slags kort, hemmelige bestillinger og røg i køkkenet.": "5 nye slags kort, hemmelige bestillinger og shakere, der bruser over.",
      "<strong>Første gang?</strong> Start med Småknas. Det har færre slags kort og ingen røg i køkkenet, så du lærer hurtigt at bage. Bagefter er du klar til det fulde Juleknas.": "<strong>Første gang?</strong> Start med Minibar. Det har færre slags kort og intet, der bruser over, så du lærer hurtigt at blande drinks. Bagefter er du klar til hele Cocktailparty.",
      "Lås en andens tomme ovn. Rækken kan stadig fyldes, men ikke bages. Ejeren låser op i sin egen tur med 2 ens ingredienser fra hånd eller plade. Kortet ligger på ovnen, til der er betalt, og kasseres så.": "Sæt låget fast på en andens tomme shaker. Rækken kan stadig fyldes, men drinken kan ikke rystes. Ejeren får låget af i sin egen tur med 2 ens ingredienser fra hånd eller plade. Kortet ligger på shakeren, til der er betalt, og kasseres så."
    }
  },
  sv: {
    N: "Cocktailparty|Minibar", B: "drink|drinken|drinkar|drinkarna", V: "blanda|Blanda", O: "i shakern|shakern|shaker", U: "skakning|skakningar", R: "en drinkskiss|drinkskissen|drinkskisser|drinkkort", I: "ingrediens|ingrediensen|ingredienser", T: "kylväska|kylväskan|kylväskorna", A: "happy hour|dagar med happy hour", F: "festen|när festen börjar", W: "dag", S: "Det skummar över", w: "Barapan",
    C: "Bartendern|Turbomixer|Skak­maskinen|Privat fest|Citron­sprut|Skåla runt|Guldshakern|Barapan|Smält is|Röra i baren|Törstig gäst|Tappad bricka|Locket sitter fast|För­växlade glas|Klibbig bardisk", M: "glas med is|kolsyrat vatten|juice|lime|saft|pappers­paraply", K: "Hallonbubbel|Citrusfizz|Palmstrand|Solnedgång",
    Q: "Hela festen|Strandklubben|Trädgårds­festen|Jazzbandet|Födelsedags­barnet|Grannarna|Dansgruppen|Surfarna|Karaoke­gänget|Barnbordet", X: "Det är fest på takterrassen om 24 dagar. Och det hänger en apa i lampan över baren.", D: "samla ingredienser, blanda drinkar", Y: "Den som senast drack med sugrör börjar. Turen går åt vänster.", Z: "Någon vid det här bordet tänker tappa din bricka.", L: "lime och hallon", H: "saft på fingrarna",
    soft: [["En drink förstörs", "En bricka tappas"], ["🔥 DET SKUMMAR ÖVER", "🌊 DET SKUMMAR ÖVER"], ["🔥 Det skummar över", "🌊 Det skummar över"], ["Hallonbubbel kräver", "Hallonbubblet kräver"], ["Pappers­paraply passar inte i Hallonbubbel", "Pappersparaplyet behövs inte till hallonbubblet"], ["Pappers­paraply passar", "Pappersparaplyet passar"], ["Hallonbubbel har", "Hallonbubblet har"], ["på juice på", "på juicen på"], ["den drink som ska förstöras", "den drink som ska tappas"], ["då förstörs din drink och slängs", "då skummar din drink över och slängs"], ...TABT.sv(["skummade över", "skummar över"], ["tappa brickan med", "tappade brickan med"])]
  },
  no: {
    N: "Cocktailparty|Minibar", B: "drink|drinken|drinker|drinkene", V: "blande|Bland", O: "i shakeren|shakeren|shaker", U: "rist|rist", R: "en drinkskisse|drinkskissen|drinkskisser|drinkkort", I: "ingrediens|ingrediensen|ingredienser", T: "kjølebag|kjølebagen|kjølebagene", A: "happy hour|dager med happy hour", F: "festen|når festen begynner", W: "dag", S: "Det bruser over", w: "Barapen",
    C: "Bartenderen|Turbo­blender|Riste­maskinen|Privat fest|Sitronsprut|Skål rundt|Gullshakeren|Barapen|Smeltet is|Rot i baren|Tørst gjest|Mistet brett|Lokket sitter fast|Forbyttede glass|Klissete bardisk", M: "glass med is|kullsyrevann|juice|lime|saft|papir­paraply", K: "Bringebærbrus|Sitrusfizz|Palmestrand|Solnedgang",
    Q: "Hele festen|Strandklubben|Hagefesten|Jazzbandet|Bursdagsbarnet|Naboene|Dansegruppa|Surferne|Karaokegjengen|Barnebordet", X: "Det er fest på takterrassen om 24 dager. Og det henger en ape i lampen over baren.", D: "samle ingredienser, bland drinker", Y: "Den som sist drakk med sugerør, begynner. Turen går til venstre.", Z: "Noen ved dette bordet har tenkt å miste brettet ditt.", L: "lime og bringebær", H: "saft på fingrene",
    soft: [["En drink blir ødelagt", "Et brett går i gulvet"], ["🔥 DET BRUSER OVER", "🌊 DET BRUSER OVER"], ["🔥 Det bruser over", "🌊 Det bruser over"], ["Bringebærbrus krever", "Bringebærbrusen krever"], ["Papir­paraply passer ikke i Bringebærbrus", "Papirparaplyen trengs ikke til bringebærbrusen"], ["Papir­paraply passer", "Papirparaplyen passer"], ["Bringebærbrus har", "Bringebærbrusen har"], ["på juice på", "på juicen på"], ["den som skal bli ødelagt", "den som skal gå i gulvet"], ["da blir det ødelagt og kastet", "da bruser det over, og drinken kastes"], ...TABT.no(["bruste over", "bruser over"], ["miste brettet med", "mistet brettet med"])]
  },
  fi: {
    N: "Cocktail­juhlat|Minibaari", B: "juoma|juomat", V: "Sekoita juoma", O: "sekoittimessa|sekoitin", U: "ravistus|ravistusta", R: "juomakortti|juomakorttia", I: "ainesosa|ainesosat", T: "kylmälaukku", A: "happy hour|Happy hour -päivät", F: "kattojuhlat|kattojuhlissa", W: "päivä", S: "Kuohuu yli", w: "Baariapina",
    C: "Baarimikko|Turbo­sekoitin|Ravistus­kone|Yksityis­juhlat|Sitruuna­suihku|Malja kiertämään|Kulta­sekoitin|Baariapina|Sulanut jää|Sotku baarissa|Janoinen vieras|Pudonnut tarjotin|Kansi on jumissa|Vaihtuneet lasit|Tahmea baaritiski", M: "jäälasi|kivennäis­vesi|mehu|lime|siirappi|paperi­varjo", K: "vadelma­pore|sitrusfizz|palmuranta|auringon­lasku",
    Q: "Koko juhlat|Rantakerho|Puutarhajuhlat|Jazzbändi|Päivänsankari|Naapurit|Tanssiryhmä|Surffaajat|Karaokeporukka|Lasten pöytä", X: "Kattoterassilla on juhlat 24 päivän päästä. Ja baarin lampussa roikkuu apina.", D: "kerää ainesosia, sekoita juomia", Y: "Aloittaja on se, joka on viimeksi juonut pillillä. Vuoro siirtyy vasemmalle.", Z: "Joku tässä pöydässä aikoo pudottaa tarjottimesi.", L: "lime ja vadelma", H: "siirappia sormissa",
    soft: [["Juoma menee pilalle", "Tarjotin putoaa"], ["🔥 KUOHUU YLI", "🌊 KUOHUU YLI"], ["🔥 Kuohuu yli", "🌊 Kuohuu yli"], ...TABT.fi(["yli kuohui", "kuohuu yli"], ["pudotetaan"])]
  },
  en: {
    N: "Cocktail Party|Mini Bar", B: "drink|drinks", V: "mix|Mix", O: "in the shaker|the shaker|shaker", U: "shake|shakes", R: "drink sketch|the drink sketch|drink sketches|drink card|drink cards", I: "ingredient|ingredients", T: "cooler box|the cooler box|cooler boxes", A: "a happy hour|Happy hours", F: "the party|when the party begins", W: "day", S: "It’s fizzing over", w: "the Bar Monkey",
    C: "The Bartender|Turbo Blender|Shaking Machine|Private Party|Lemon Squirt|Cheers All Round|Golden Shaker|The Bar Monkey|Melted Ice|Messy Bar|Thirsty Guest|Dropped Tray|Stuck Lid|Swapped Glasses|Sticky Bar", M: "glass of ice|sparkling water|juice|lime|syrup|paper umbrella", K: "Raspberry Fizz|Citrus Fizz|Palm Beach|Sunset",
    Q: "The Whole Party|The Beach Club|The Garden Party|The Jazz Band|The Birthday Guest|The Neighbours|The Dance Team|The Surfers|The Karaoke Crew|The Kids’ Table", X: "The rooftop party is in 24 days. And there is a monkey hanging from the lamp above the bar.", D: "collect ingredients, mix drinks", Y: "Whoever last drank through a straw starts. Play passes to the left.", Z: "Someone at this table is planning to drop your tray.", L: "lime and raspberries", H: "syrup on their fingers",
    soft: [["Drink ruined", "A tray is dropped"], ["🔥 IT’S FIZZING OVER", "🌊 IT’S FIZZING OVER"], ["🔥 It’s fizzing over", "🌊 It’s fizzing over"], ["Raspberry Fizz need glass", "The raspberry fizz needs a glass"], ["Paper umbrella does not go in Raspberry Fizz", "The paper umbrella does not go in the raspberry fizz"], ["Paper umbrella does", "The paper umbrella does"], ["Raspberry Fizz have", "The raspberry fizz has"], ["Tap juice", "Tap the juice"], ["that should be ruined", "that should be dropped"], ...TABT.en(["fizzed over", "fizz over", "fizzes over"], ["drop the tray with", "dropped the tray with"])]
  }
};
