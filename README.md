<img src="assets/logo-bred.webp" alt="" width="460">

# Knas

**▶️ Play and print here: https://tjoenk.github.io/Juleknas/**

*Thirty-two themes, one game.*

Knas is a card game for 2–4 players. Collect, build and tease each other, and choose what the game is about: Christmas cookies, pizzas, hot rods or one of twenty-nine other themes. The rules are the same in all of them.

It began as the Christmas game *Juleknas* (*Christmas Crunch* in English), which is still the first theme. Collect ingredients, bake Christmas cookies and get them in the tin before Christmas Eve. Meanwhile, the others steal from your board and open your oven. Whoever has the most ❤ on Christmas Eve wins.

On the site you can print the whole game or play it against the computer. It is free for private use.

The site opens in Danish. Tap a flag at the top to switch to English, Swedish, Norwegian or Finnish.

## Two editions

| | 🍪 Little Crunch (*Småknas*) | 🎄 Christmas Crunch (*Juleknas*) |
|---|---|---|
| For | Ages 7+ and first games | When you know the game |
| Playing cards | 72 | 106 |
| Cards per turn | 2 | 3 |
| Special | Few mischief cards, and Pass the Parcel | 5 new kinds of cards, secret missions and smoke in the kitchen |

## Print the game

1. Open [the site](https://tjoenk.github.io/Juleknas/) and choose an edition.
2. Print the portrait sheets: rules, cards and missions.
3. Switch to **Landscape A4** and print the player boards, the Advent calendar and the scoreboard.
4. Cut out the cards. They measure 3.0 × 4.5 cm.

Want bigger cards? Set **Card size** to **Mini European** (44 × 68 mm, fits standard sleeves). The player boards are scaled up to match and print on **Landscape A3**. Everything else stays on A4.

Want a smaller rulebook? Set **Rulebook** to an A5 booklet, printed two-sided on A4 and flipped on the short edge, or to A5 paper. **Rulebook cover** adds a front page.

Want a slightly smaller set? Open **More options** and set **Scale the set** to, for example, 95%. Cards, boards and all other sheets are scaled alike, and you still print at 100%.

Want a back on the cards? Turn on **Card backs** and print two-sided, flipped on the long edge.

Always print at 100% / actual size, so the cards fit the boards. You also need a marker for the calendar, small tokens for baking time and a token for each player on the scoreboard. If you choose recipe cards instead of the scoreboard, turn on **Recipe cards** when you print. With hidden points, each player also needs a closed tin for them.

The rules are included in the print.

## What else the site can do

- **Learn to play:** A short hands-on lesson in eight steps. Find it in the welcome, under ⚙️ or at the bottom of the page.
- **Play:** Play against 1–3 computer players.
- **Play online:** Open ⚙️ under Play, create a room and share the link. 2–4 people can play, each on their own phone or computer, and the computer can take the empty seats. The host's page runs the game, so it must stay open.
- **Looks like the printed game:** Under **Theme and display** at the top of the page you can choose to play with the real boards, cards and calendar. On a tablet or computer the whole table fits on one screen.
- **Themes:** With the same button, **Theme and display** (**Theme** on phones), you can switch from *Juleknas* to *Murermester*, where you build a Danish village, *Køkkenhaven*, where you grow vegetables, *Fabrik*, where you ship goods to customers, *Heksegryden*, where you brew potions for Halloween, *Pizzeria*, where you bake pizzas, *Skibsreder*, where you send ships around the world, *Chokoladeriet*, where you make chocolates, *Diligencen*, where you carry valuables across the prairie, *Hotrod*, where you build hot rods from scrap, *Opfinder*, where you build steampunk machines, *Møgunger*, where you collect things for games at nursery and after-school club, *Ridderborg*, where you train knights, princesses, unicorns and dragons, *Epidemi*, where you develop vaccines, *Skadestuen*, where you treat patients in the emergency room, *Chores!*, where you get the house ready for guests, *Fortidsfund*, where you dig up prehistoric animals, *Vikingetogt*, where you sail on voyages before the jarl’s feast, *Frisør*, where you style hair for the town gala, *Cocktailparty*, where you mix alcohol-free drinks for a rooftop party, *Madpakker*, where you pack lunches before the school bus leaves, *Bryggeri*, where you brew beer for the town festival, *Spejderturen*, where you go on scout trips before the summer camp, *Rummet*, where you launch space missions before the party on the space station, *Snedker*, where you build furniture before the furniture fair, *Politi*, where you catch crooks before the town party, *Brandmand*, where you put out fires before the open day at the fire station, *Sandslotte*, where you build sandcastles before the sand festival, *Cirkus*, where you rehearse circus acts before the circus festival, *Landmand*, where you grow crops on the farm before the harvest festival, *Huler*, where you build cosy dens before the big den night, or *Skattejagt*, where you dig up coins, silver and gold with a metal detector. The rules are the same, only names and artwork change. Themes work in all five languages, on screen and in print.
- **Home Screen:** On iPhone and iPad, a short guide under ⚙️ and at the bottom of the page shows how to add the game as an icon.
- **Customise:** Change the number of cards, the value and baking time of the cookies, and how you keep score. You can save your settings to a file and load them again.
- **Strategies:** Decide how the computer players play.
- **Test:** Simulate many games and see how your changes affect the balance. The same page explains in detail how the standard rules were tested.

## Bugs and ideas

[Open an issue on GitHub](https://github.com/tjoenk/Juleknas/issues/new/choose). Please include the version number shown at the bottom of the site.

## For developers

The whole site is `index.html`, with no build step. The only dependency is [PeerJS](https://peerjs.com) (`assets/peerjs.min.js`), which is loaded when someone plays online. Artwork can be added as image files in [`assets`](assets/README.md). Clone the project and open the file in a browser.

- Versions and news are in `CHANGELOG` in `index.html`, newest first.
- Online play uses WebRTC. PeerJS' public server helps the players find each other. Players send moves to the host, and each guest only receives what their seat may see.
- Anonymous statistics are counted by [GoatCounter](https://www.goatcounter.com). Set `STATS_CODE` in `index.html` to the name of the account. While it is empty, nothing is sent. Turn off **Settings → Data collection → Sessions** in GoatCounter, or two games by the same person within 8 hours count as one. Themes are counted as `Tema spillet: …` (games started), `Tema valgt: …` and `Tema printet: …`, so GoatCounter can show how popular each theme is over time. The bottom of the page shows the number of visits, and the number of games from 100 games (`GAMES_MIN`). Both need **Allow adding visitor counts on your website** in the GoatCounter settings. Event names must never contain anything the user has typed.
- Themes are in `THEMES` in `index.html`: a list of texts, word replacements and artwork in `assets/<dir>`. They never touch card ids or rules. The other four languages use fixed sentences with slots (`THEME_ROWS`), word pairs (`THEME_PAIRS`) and each theme's own words (`THEME_WORDS`). The artwork is drawn by `murer.js`, `have.js`, `fabrik.js`, `heks.js`, `pizza.js`, `skib.js`, `choko.js`, `west.js`, `rod.js`, `opf.js`, `leg.js`, `borg.js`, `vac.js`, `skade.js`, `rent.js`, `ark.js`, `viking.js`, `frisor.js`, `cocktail.js`, `madpakke.js`, `bryggeri.js`, `spejder.js`, `rum.js`, `snedker.js`, `politi.js`, `brand.js`, `sand.js`, `cirkus.js`, `gaard.js`, `hule.js` and `skat.js` (shared parts in `tema.js`), `tema.py` and `*_ikoner.py` in `assets/kilder/`. `assets/<dir>/print` holds the large versions for print.
- New themes are made from one file in `assets/kilder/temaer/`. `tema_ind.js` inserts it into `index.html`, and `kontrol.js` tests texts, artwork, print and gameplay in all five languages. See the [guide](assets/kilder/temaer/README.md) (in Danish).
- `webrtc-test/` is a page for testing the connection between devices.
- Translations are in `I18N_ROWS`: Danish, Swedish, Norwegian, Finnish and English.
- **1 of each** in the print section makes one of each card, one player board for each edition and one calendar. It is meant for working on the graphics.

## License

© 2026 Thorbjørn Gude Weber. All rights reserved.

You may play and print Knas for private use and share the link to the site. You may not sell, publish or adapt the game without permission. See [LICENSE](LICENSE).

Made with Claude Code. Graphics by Nano Banana 3.
