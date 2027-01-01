// Frisør: fire frisurer, der skal sidde, før gallaen begynder på dag 24. Glemte curlere giver pudelhår
const { EGNE, TABT } = require('./skabelon');
const egne = [
  "Gallakalender",
  "Byen holder galla om 24 dage, og alle vil have nyt hår. Frisør er et tema, hvor I samler udstyr, sætter hår og driller hinanden frem til gallaen. Den med flest ❤ vinder.",
  "Lav så mange flotte frisurer, du kan. Jo vildere hår, jo flere ❤. Flest ❤, når gallaen begynder, vinder.",
  "Om 24 dage begynder gallaen. Saml udstyr, og lav alt fra pandehår til en kæmpe gallafrisure. Lusen stjæler fra din plade, og nogen har sat tyggegummi i håret. Meld optaget, få Mesterfrisøren til at hjælpe, og skru op for Turbotørreren. Og pas på, hvad du får i Salonsladder. Når gallaen begynder, vinder den med flest ❤.",
  "Den, der sidst er blevet klippet, begynder. Turen går til venstre.",
  "Byen holder galla om 24 dage. Og der er noget, der klør.",
  "Nogen ved dette bord har tænkt sig at farve dine kunder grønne.",
  "Der dufter af shampoo, føntørreren summer, og alle smiler lidt for venligt. Rundbørsten forsvinder, så snart du vender ryggen til. Strømmen går uden forklaring. Nogen giver lusen skylden. Nogen har hårfarve på fingrene.",
  "Og ude under tørrehætten er nogen ved at ligne en puddel.",
  "Gallaens stjerne", "Årets frisør"
];
module.exports = {
  id: 'frisor', navn: 'Frisør', version: '2.70.0', ental: true,
  readme: 'style hair for the town gala',
  nyt: [
    "Nyt tema: Frisør. Lav alt fra pandehår til gallafrisurer, før byens galla begynder. Pas på Lusen og det grønne hår. Vælg det med knappen Tema.",
    "Nytt tema: Frisör. Gör allt från lugg till galafrisyrer innan stadens gala börjar. Se upp för Lusen och det gröna håret. Välj det med knappen Tema.",
    "Nytt tema: Frisør. Lag alt fra pannelugg til gallafrisyrer før byens galla begynner. Pass på Lusa og det grønne håret. Velg det med knappen Tema.",
    "Uusi teema: Kampaamo. Tee kaikkea otsatukasta gaalakampauksiin ennen kaupungin gaalaa. Varo Täitä ja vihreää tukkaa. Valitse se Teema-painikkeella.",
    "New theme: Hair Salon. Do everything from a fringe to gala hairdos before the town gala begins. Watch out for the Louse and the green hair. Choose it with the Theme button."
  ],
  css: {
    accent: ['#b02a6b', '#7d1a4b'], knap: ['#7a2c6e', '#561c4d', '#f6e6f1'], top: ['#c2478a', '#5f2160'], titel: ['#f7a8cf', '#fff0f8'],
    kort: { MEL: '#5b6470', SUKKER: '#2f86a8', SMØR: '#c2417c', MANDLER: '#8a5a24', KRYDDERI: '#6a4fa8', ÆG: '#d0661f' }
  },
  ovn: [14, 16, 186, 146],
  da: {
    N: 'Frisør|Hurtigklip', B: 'en frisure|frisuren|frisurer|frisurerne', V: 'sætte hår|sæt håret|sat hår', O: 'en tørrehætte|tørrehætten|tørrehætter|under tørrehætten', U: 'en curler|curleren|curlere|curlerne', tid: 'krølletid|krølletiden',
    D: 'saml udstyr, og lav flotte frisurer', T: 'kundebog|kundebogen|kundebøger|kundebøgerne', rk: 'frisurekort', I: 'udstyr|udstyrskort', A: 'varelevering|når der er varelevering', F: 'gallaen begynder|når gallaen begynder|galla', W: 'dag|dage|på dag', S: 'pudelhår', ikon: '🐩',
    C: 'Mester­frisøren|Turbotørrer|Ekstra hænder|Optaget|Spejlet|Salon­sladder|Guldsaksen|Lusen|Fugtigt vejr|Rod i skuffen|Salonhunden|Grønt hår|Sprængt sikring|Forbyttede frisurer|Tyggegummi i håret',
    M: 'kam og saks|shampoo|føntørrer|rundbørste|hårspray|hårfarve', Md: 'kammen og saksen|shampooen|føntørreren|rundbørsten|hårsprayen|hårfarven', K: 'Pandehår|Klip og føn|Regnbuehår|Gallafrisure', Kd: 'pandehåret|Klip og føn',
    Q: 'Hele gallaen|Filmstjernerne|Rockbandet|Brudefølget|Børnehaven|Teatret|Fodboldholdet|Cirkusset|Modeugen|Skolefotoet',
    stop: 'meld optaget', saet: 'sæt curlere i', igang: 'under tørrehætten', faerdig: 'klar til gallaen',
    braendt: { kort: 'håret bliver grønt', felt: 'hvor håret skal blive grønt', inf: 'farve håret grønt hos', datid: 'farvede håret grønt hos', saa: 'må begynde forfra' },
    ekstra: { inf: 'sende fugtigt vejr mod', datid: 'sendte fugtigt vejr mod' },
    laas: { inf: 'sprænge sikringen til', datid: 'sprængte sikringen til', knap: 'skift sikring' },
    klister: { kort: 'rækken sidder fast i tyggegummi', er: 'sidder fast i tyggegummi', felt: 'der skal sidde fast i tyggegummi', inf: 'sætte tyggegummi i håret hos', datid: 'satte tyggegummi i håret hos', fri: 'få rækken fri af tyggegummiet', knap: 'få den fri' },
    roeg: { datid: 'det blev til pudelhår', nutid: 'bliver til pudelhår', ramt: 'blevet til pudelhår' },
    tekst: {
      ...Object.fromEntries(EGNE.map((k, i) => [k, egne[i]])),
      "Få drillekort og ingen røg i køkkenet.": "Få drillekort og intet pudelhår.",
      "5 nye slags kort, hemmelige bestillinger og røg i køkkenet.": "5 nye slags kort, hemmelige bestillinger og pudelhår.",
      "<strong>Første gang?</strong> Start med Småknas. Det har færre slags kort og ingen røg i køkkenet, så du lærer hurtigt at bage. Bagefter er du klar til det fulde Juleknas.": "<strong>Første gang?</strong> Start med Hurtigklip. Det har færre slags kort og intet pudelhår, så du lærer hurtigt at sætte hår. Bagefter er du klar til hele Frisør.",
      "Lås en andens tomme ovn. Rækken kan stadig fyldes, men ikke bages. Ejeren låser op i sin egen tur med 2 ens ingredienser fra hånd eller plade. Kortet ligger på ovnen, til der er betalt, og kasseres så.": "Spræng sikringen til en andens tomme tørrehætte. Rækken kan stadig fyldes, men håret kan ikke sættes. Ejeren skifter sikringen i sin egen tur med 2 ens ting fra hånd eller plade. Kortet ligger på tørrehætten, til der er betalt, og kasseres så."
    }
  },
  sv: {
    N: "Frisör|Snabb­klipp", B: "frisyr|frisyren|frisyrer|frisyrerna", V: "fixa hår|Fixa håret", O: "under torkhuven|torkhuven|torkhuv", U: "papiljott|papiljotter", R: "en frisyrskiss|frisyrskissen|frisyrskisser|frisyrkort", I: "sak|saken|saker", T: "kundbok|kundboken|kundböckerna", A: "leveransdag|leveransdagar", F: "galan|när galan börjar", W: "dag", S: "Pudelhår", w: "Lusen",
    C: "Mästar­frisören|Turbotork|Extra händer|Upptaget|Spegeln|Salongs­skvaller|Guldsaxen|Lusen|Fuktigt väder|Röra i lådan|Salongs­hunden|Grönt hår|Säkringen har gått|För­växlade frisyrer|Tuggummi i håret", M: "kam och sax|schampo|hårtork|rundborste|hårspray|hårfärg", K: "Lugg|Klipp och fön|Regnbågshår|Galafrisyr",
    Q: "Hela galan|Filmstjärnorna|Rockbandet|Brudföljet|Förskolan|Teatern|Fotbollslaget|Cirkusen|Modeveckan|Skolfotot", X: "Staden håller gala om 24 dagar. Och det är något som kliar.", D: "samla utrustning, gör fina frisyrer", Y: "Den som blev klippt senast börjar. Turen går åt vänster.", Z: "Någon vid det här bordet tänker färga dina kunder gröna.", L: "schampo och hårspray", H: "hårfärg på fingrarna",
    soft: [["En frisyr förstörs", "Håret blir grönt"], ["🔥 PUDELHÅR", "🐩 PUDELHÅR"], ["🔥 Pudelhår", "🐩 Pudelhår"], ["Lugg kräver kam", "Luggen kräver kam"], ["Hårfärg passar inte i Lugg", "Hårfärgen behövs inte till luggen"], ["Hårfärg passar", "Hårfärgen passar"], ["Lugg har", "Luggen har"], ["på hårtork på", "på hårtorken på"], ["tar hårtork", "tar en hårtork"], ["den frisyr som ska förstöras", "den frisyr som ska bli grön"], ["då förstörs din frisyr och slängs", "då blir din frisyr pudelhår och slängs"], ...TABT.sv(["blev pudelhår", "blir pudelhår"], ["färga håret grönt på", "färgade håret grönt på"])]
  },
  no: {
    N: "Frisør|Hurtig­klipp", B: "frisyre|frisyren|frisyrer|frisyrene", V: "ordne hår|Ordne håret", O: "under tørkehetten|tørkehetten|tørkehette", U: "hårrull|hårruller", R: "en frisyreskisse|frisyreskissen|frisyreskisser|frisyrekort", I: "ting|tingen|ting", T: "kundebok|kundeboken|kundebøkene", A: "leveringsdag|leveringsdager", F: "gallaen|når gallaen begynner", W: "dag", S: "Puddelhår", w: "Lusa",
    C: "Mester­frisøren|Turbotørker|Ekstra hender|Opptatt|Speilet|Salongsladder|Gullsaksen|Lusa|Fuktig vær|Rot i skuffen|Salonghunden|Grønt hår|Sikringen har gått|Forbyttede frisyrer|Tyggegummi i håret", M: "kam og saks|sjampo|hårføner|rundbørste|hårspray|hårfarge", K: "Pannelugg|Klipp og føn|Regnbuehår|Gallafrisyre",
    Q: "Hele gallaen|Filmstjernene|Rockebandet|Brudefølget|Barnehagen|Teateret|Fotballaget|Sirkuset|Moteuken|Skolebildet", X: "Byen holder galla om 24 dager. Og det er noe som klør.", D: "samle utstyr, lag flotte frisyrer", Y: "Den som sist ble klippet, begynner. Turen går til venstre.", Z: "Noen ved dette bordet har tenkt å farge kundene dine grønne.", L: "sjampo og hårspray", H: "hårfarge på fingrene",
    soft: [["En frisyre blir ødelagt", "Håret blir grønt"], ["🔥 PUDDELHÅR", "🐩 PUDDELHÅR"], ["🔥 Puddelhår", "🐩 Puddelhår"], ["Pannelugg krever", "Panneluggen krever"], ["Hårfarge passer ikke i Pannelugg", "Hårfargen trengs ikke til panneluggen"], ["Hårfarge passer", "Hårfargen passer"], ["Pannelugg har", "Panneluggen har"], ["på hårføner på", "på hårføneren på"], ["tar hårføner", "tar en hårføner"], ["den som skal bli ødelagt", "den som skal bli grønn"], ["da blir det ødelagt og kastet", "da blir det puddelhår, og frisyren kastes"], ...TABT.no(["ble puddelhår", "blir puddelhår"], ["farge håret grønt på", "farget håret grønt på"])]
  },
  fi: {
    N: "Kampaamo|Pika­leikkaus", B: "kampaus|kampaukset", V: "Laita hiukset", O: "kuivaushuuvassa|kuivaushuuva", U: "papiljotti|papiljottia", R: "kampauskortti|kampauskorttia", I: "väline|välineet", T: "asiakaskirja", A: "toimituspäivä|Toimituspäivät", F: "gaala|gaalassa", W: "päivä", S: "Puudelitukka", w: "Täi",
    C: "Mestari­kampaaja|Turbokuivain|Lisäkädet|Varattu|Peili|Kampaamo­juorut|Kultasakset|Täi|Kostea sää|Sotku laatikossa|Kampaamon koira|Vihreä tukka|Sulake paloi|Vaihtuneet kampaukset|Purkkaa hiuksissa", M: "kampa ja sakset|shampoo|hiusten­kuivain|pyöröharja|hiuslakka|hiusväri", K: "otsatukka|föönaus|sateenkaari|gaalakampaus",
    Q: "Koko gaala|Elokuvatähdet|Rockbändi|Hääseurue|Päiväkoti|Teatteri|Jalkapallo­joukkue|Sirkus|Muotiviikko|Koulukuva", X: "Kaupungissa on gaala 24 päivän päästä. Ja jokin kutittaa.", D: "kerää välineitä, tee hienoja kampauksia", Y: "Aloittaja on se, jonka hiukset on viimeksi leikattu. Vuoro siirtyy vasemmalle.", Z: "Joku tässä pöydässä aikoo värjätä asiakkaasi vihreiksi.", L: "shampoo ja hiuslakka", H: "hiusväriä sormissa",
    soft: [["Kampaus menee pilalle", "Tukka muuttuu vihreäksi"], ["🔥 PUUDELITUKKA", "🐩 PUUDELITUKKA"], ["🔥 Puudelitukka", "🐩 Puudelitukka"], ...TABT.fi(["puudelitukaksi muuttui", "muuttuu puudelitukaksi"], ["värjätään vihreäksi"])]
  },
  en: {
    N: "Hair Salon|Quick Cut", B: "hairdo|hairdos", V: "style hair|Style the hair", O: "under the dryer|the hood dryer|hood dryer", U: "curler|curlers", R: "style sketch|the style sketch|style sketches|style card|style cards", I: "item|items", T: "client book|the client book|client books", A: "a delivery day|Delivery days", F: "the gala|when the gala begins", W: "day", S: "Poodle hair", w: "the Louse",
    C: "The Master Stylist|Turbo Dryer|Extra Hands|Occupied|The Mirror|Salon Gossip|Golden Scissors|The Louse|Humid Weather|Messy Drawer|The Salon Dog|Green Hair|Blown Fuse|Swapped Hairdos|Gum in the Hair", M: "comb and scissors|shampoo|hair dryer|round brush|hairspray|hair dye", K: "Fringe|Cut and Blow-Dry|Rainbow Hair|Gala Hairdo",
    Q: "The Whole Gala|The Film Stars|The Rock Band|The Bridal Party|The Nursery|The Theatre|The Football Team|The Circus|Fashion Week|The School Photo", X: "The town gala is in 24 days. And something is itching.", D: "collect gear, create great hairdos", Y: "Whoever had a haircut most recently starts. Play passes to the left.", Z: "Someone at this table is planning to dye your clients green.", L: "shampoo and hairspray", H: "hair dye on their fingers",
    soft: [["Hairdo ruined", "The hair turns green"], ["🔥 POODLE HAIR", "🐩 POODLE HAIR"], ["🔥 Poodle hair", "🐩 Poodle hair"], ["only need", "only need a"], ["Fringe need comb", "The fringe needs a comb"], ["Hair dye does not go in Fringe", "The hair dye does not go with the fringe"], ["Hair dye does", "The hair dye does"], ["Fringe have", "The fringe has"], ["Tap hair dryer", "Tap the hair dryer"], ["takes hair dryer", "takes a hair dryer"], ["that should be ruined", "that should turn green"], ...TABT.en(["turned into poodle hair", "turn into poodle hair", "turns into poodle hair"], ["dye the hair green on", "dyed the hair green on"])]
  }
};
