# Artwork

One image per motif. The same file is used on cards, player boards, rules and in the digital game. Frames, titles, texts, ❤ and numbers are added by `index.html`, so they must not be in the images.

## Add or change an image

- **Change:** replace the file and raise the version in `CHANGELOG`, so browsers fetch the new one.
- **Add:** save the file here with the name below and add its id to `ART_READY` in `index.html`.

The images are shown when **Artwork** is set to **New artwork**, in the print section or in Play. A wide motif can be made larger on the cards with `ART_SIZE`. A motif that is not in `ART_READY`, or whose file is missing, uses the built-in drawing. Black & white prints are made from the same file.

Use **1 of each** in the print section to check everything on paper.

## Requirements

- WebP with a transparent background, about 600 × 600 px and preferably below 60 KB
- One centred motif that fills most of the image
- Bold, simple shapes: the drawing is only about 15–24 mm on a card, and 9 mm on some orders
- No text, frame or ground shadow

Source images from an AI tool should be PNG, at least 1024 × 1024 px.

## Prompt

Attach `mel.webp`, `nissen-stjaeler.webp` or `brunkager.webp` as style reference and use the same prompt every time:

> Illustration of **[motif]** for a small Christmas card game. Same style as the attached reference: hand-painted watercolour on paper, thick black ink outlines, warm colours with red and green Christmas accents. One centred object, simple bold shapes readable at 15 mm. Plain white background. No text, no frame, no border, no ground shadow.

## Motifs

| Id | File | Motif |
|---|---|---|
| `MEL` | `mel.webp` | a pile of flour in front of a sack, with two ears of wheat |
| `SUKKER` | `sukker.webp` | a pile of cane sugar with a wooden scoop and a few sugar lumps |
| `SMØR` | `smoer.webp` | a block of butter with a slice cut off, on its opened wrapping paper |
| `MANDLER` | `mandler.webp` | a small pile of almonds, two of them blanched |
| `KRYDDERI` | `krydderi.webp` | two cinnamon sticks, a star anise and a few cloves |
| `ÆG` | `aeg.webp` | a brown egg on a little straw |
| `MORMOR` | `bedstes-hjaelp.webp` | a kind grandmother with glasses and a bun, rolling out dough |
| `VARMLUFT` | `varmluft.webp` | an oven fan blowing hot air |
| `TURBO` | `turbo-bagning.webp` | two winged clocks flying away: time flies |
| `DØREN_LUKKET` | `doeren-er-lukket.webp` | a barred and locked door with a wreath, and an elf hat caught in it |
| `RISENGRØD` | `risengroed.webp` | a happy elf behind a big bowl of rice porridge with butter and cinnamon |
| `PAKKELEG` | `pakkeleg.webp` | a present passed from hand to hand, with an arrow pointing left (the direction of play) |
| `HOFLEVERANDØR` | `hofleverandoer.webp` | a royal crown on a gold medal with a gingerbread heart and two recipe scrolls |
| `NISSEN_STJÆLER` | `nissen-stjaeler.webp` | a cheeky Danish Christmas elf sneaking off with flour, butter and cinnamon |
| `NISSEN_OVN` | `nissen-aabner-ovnen.webp` | the elf opens the stove door and lets cold air in to the cookies |
| `ROD_OPSKRIFT` | `rod-i-opskriften.webp` | the elf with crossed arms, moving an egg and a block of butter to each other's places on a shelf |
| `LOMMETYV` | `lommetyv-nissen.webp` | the elf hushing with a finger to his lips while he pulls a card from someone's hand |
| `BRÆNDT_PÅ` | `braendt-paa.webp` | a tray of charred cookies with smoke and a flame, held in oven mitts |
| `SPRÆNGT_SIKRING` | `spraengt-sikring.webp` | a cracked porcelain fuse with sparks, smoke and a brass padlock with holly |
| `KLISTRET` | `klistrede-sider.webp` | an open cookbook with thick syrup gluing the pages together, and a green bookmark |
| `FORVEKSLEDE` | `forvekslede-plader.webp` | two baking trays, one with ring-shaped butter cookies and one with brown cookies, and a red and a green arrow swapping them |
| `PEBERNØDDER` | `pebernoedder.webp` | a pile of small round brown cookies on the same plate with a red bow |
| `FINSKBRØD` | `finskbroed.webp` | golden shortbread fingers with chopped almonds and pearl sugar on the same plate with a red bow |
| `VANILJEKRANSE` | `vaniljekranse.webp` | golden ridged ring-shaped butter cookies on the same plate with a red bow |
| `BRUNKAGER` | `brunkager.webp` | a plate of round brown cookies with almonds, with a red and green rim and a red bow |
| `OVN` | `ovn.webp` | the same tall stove, closed, with a large, empty, glowing window. About 600 × 880 px |
| `OVN_0` | `ovn-aaben.webp` | a tall cast-iron stove with the door open, two trays of cookies and steam. About 600 × 880 px |
| `UR` | `ur.webp` | a round gold clock with a cream dial, drawn 1–6 times in the window of `ovn.webp` |
| `BANNER` | `banner.webp` | an empty cream ribbon with a slight arch, behind the title on all cards |
| `BAGSIDE` | `kort-bagside.webp` | the back of all cards except recipe cards and orders: a gold star on dark green. 568 × 940 px, no transparency. The page adds the cream edge and the black line, and trims the image to the card size |
| `BAGSIDE_OPSKRIFT` | `opskrift-bagside.webp` | the back of the recipe cards: a gold heart on dark red. Same format as `kort-bagside.webp` |
| `BAGSIDE_BESTILLING` | `bestilling-bagside.webp` | the back of the secret orders: a gold royal crown on dark blue. Same format as `kort-bagside.webp` |
| `SPILLEPLADE` | `spilleplade.webp` | the elf with the open cookie tins, on the player board |
| `PLADE_HJERTE` | `spilleplade-hjerte.webp` | the braided paper heart with fir branches, on the player board |
| `TITEL_JULEKNAS` | `titel-juleknas.webp` | the painted title "Juleknas" at the top of the board |
| `TITEL_SMÅKNAS` | `titel-smaaknas.webp` | the painted title "Småknas". Names in other languages are written by the page |
| `PLADE_KANT` | `spilleplade-kant.webp` | the green border around the board (the whole A4 page, transparent inside and outside) |
| `PLADE_PAPIR` | `spilleplade-papir.webp` | the paper behind the board, left out in black and white |
| `ADVENTSLYS` | `adventslys.webp` | one lit candle with fir and a red ribbon. The calendar repeats it 1 to 4 times |
| `TAL` | `kal-tal.webp` | the numbers 1 to 24 for the calendar in one image: 6 × 4 cells of 280 × 245 px, each number in the middle of its cell |
| `PLUS_KORT` | `kal-plus-kort.webp` | "+1 kort" to "+4 kort" in one image: 2 × 2 cells of 400 × 128 px. Other numbers and languages use the font |
| (font) | `juleskrift.woff2` | the handwriting as a font, made from the painted alphabet and numbers: A–Å, a–å, Ä, Ö, 0–9 and + |
| `ADVENT` | `kal-advent.webp` | the painted word "Advent" on the four Advent days, in every language but Finnish, which uses the font |
| `JULEAFTEN` | `kal-juleaften.webp` | the painted word "Juleaften" on 24 December, used in Danish only. Other languages use the font |
| `TITEL_FLAD` | `titel-juleknas-flad.webp` | the title "Juleknas" without the arch, on the calendar |
| `TITEL_FLAD_SMÅKNAS` | `titel-smaaknas-flad.webp` | the title "Småknas" without the arch, on the calendar for the simple version |
| `SNIRKEL` | `snirkel.webp` | the golden swirls to the left of the calendar title. The page mirrors them on the right |

Some files have other proportions:

- **`banner.webp`:** 1200 × 263 px. The page stretches it 25% in height. The title follows the arch, so a new banner needs the same shape, or new positions in `cardTitleHTML`.
- **The corner flourish** is not a file. It is a vector path (`CORNER_CURL` and `CORNER_HEART` in `index.html`), so each card can use its own color. It is drawn for the top left corner and mirrored to the others.
- **`ovn.webp`:** the clocks are drawn on top, so the window must cover 24–76% of the width and 35–77% of the height. If the window moves, change the `art` positions in `ovenClocks`.
- **`spilleplade.webp`:** 1760 × 1520 px (74 × 64 mm in print). It can be up to about 300 KB.
- **`adventslys.webp`:** 240 × 580 px.

## Logo and app icons

The mark is a brown cookie with a bite taken out, wearing the elf's hat. `kilder/logo.js` draws all of these files. Run it with `node assets/kilder/logo.js` (needs Playwright and Pillow).

| File | Use |
|---|---|
| `knas-logo.webp` | the mark of the game, in the menu and the welcome dialog |
| `logo.webp` | the mark of the Christmas theme, Juleknas |
| `logo-bred.webp` | the mark with the painted name, for the README and posts |
| `deling.jpg` | the picture shown when the link is shared, for example on Facebook. Drawn by `kilder/deling.js` |
| `../favicon.svg`, `../favicon.png` | the browser tab: a simpler drawing for small sizes |
| `../apple-touch-icon.png` | the home screen on iPhone and iPad |
| `app-192.png`, `app-512.png`, `app-maskable.png` | the home screen on Android, listed in `site.webmanifest` |

## Lighter copies for the screen

`graa/` and `skaerm/` hold small copies of some images, and the background of the player board as one image. Only the game on the screen uses them, because large images and CSS filters used so much memory that iPhones reloaded the page. After changing an image on the cards or the player board, run `node assets/kilder/skaerm.js && python3 assets/kilder/skaerm.py`.

## Icons

The page writes its icons as emoji, for example 🔥. `juleikoner.woff2` is a colour font that draws those emoji in the style of the cards, so texts and translations stay plain text. An emoji that is not in the font looks as it does on the device.

To add or change one, edit `ICONS` in `kilder/ikoner.py` and run `python3 assets/kilder/ikoner.py`. For a new emoji, copy the printed `unicode-range` to the `Juleikoner` font in `index.html`. ❤ and ★ are ordinary characters, because they take the colour of the text.

## Title font

`juleknas-bold.woff2` is the hand-drawn font for the card titles on the banner. `juleknas-bold.ttf` is the same font for installing on a computer. It has A–Z, ÆØÅÄÖ and common punctuation. The letters are traced from a hand-painted alphabet. The digits and × are drawn to match.
