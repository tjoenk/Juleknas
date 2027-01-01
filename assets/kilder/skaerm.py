"""Laver de udgaver af tegningerne, som kun spillet på skærmen bruger. Kræver Pillow.

    python3 assets/kilder/skaerm.py

graa/   motiverne på de tomme felter. CSS-filtre på hvert felt brugte så meget hukommelse, at iPhone genindlæste siden.
        Motiverne er sort blæk, hvor lyse farver er gennemsigtige, så bunden kan ses igennem. Banneret er dækkende.
skaerm/ korttegninger i en størrelse, der passer til skærme, og spillepladens bund som ét billede (tegnes først af skaerm.js).
        Print bruger de store.
"""
from pathlib import Path
from PIL import Image, ImageChops, ImageOps

ASSETS = Path(__file__).resolve().parent.parent


def save(img, folder, name, quality=82):
    (ASSETS / folder).mkdir(exist_ok=True)
    img.save(ASSETS / folder / f'{name}.webp', quality=quality, method=6)


for name in ['mel', 'sukker', 'smoer', 'mandler', 'krydderi', 'aeg']:
    img = Image.open(ASSETS / f'{name}.webp').convert('RGBA').resize((300, 300), Image.LANCZOS)
    ink = ImageChops.multiply(ImageOps.invert(img.convert('L')), img.getchannel('A'))
    out = Image.new('RGBA', img.size, (0, 0, 0, 0))
    out.putalpha(ink)
    save(out, 'graa', name)

banner = Image.open(ASSETS / 'banner.webp').convert('RGBA').resize((600, 132), Image.LANCZOS)
gray = banner.convert('L')
save(Image.merge('RGBA', (gray, gray, gray, banner.getchannel('A'))), 'graa', 'banner')

# Korttegningerne og banneret i en størrelse, der passer til skærme
for name in ['mel', 'sukker', 'smoer', 'mandler', 'krydderi', 'aeg', 'pebernoedder', 'finskbroed', 'vaniljekranse', 'brunkager',
             'ovn', 'ovn-aaben', 'bedstes-hjaelp', 'varmluft', 'turbo-bagning', 'doeren-er-lukket', 'risengroed', 'pakkeleg', 'hofleverandoer',
             'nissen-stjaeler', 'nissen-aabner-ovnen', 'rod-i-opskriften', 'lommetyv-nissen', 'braendt-paa', 'spraengt-sikring',
             'klistrede-sider', 'forvekslede-plader', 'banner', 'kal-tal', 'titel-juleknas-flad', 'titel-smaaknas-flad']:
    img = Image.open(ASSETS / f'{name}.webp').convert('RGBA')
    k = 1 / 2 if name == 'banner' or name.startswith(('kal-', 'titel-')) else 2 / 3
    save(img.resize((round(img.width * k), round(img.height * k)), Image.LANCZOS), 'skaerm', name)

# Spillepladens bund, som skaerm.js har tegnet
for png in sorted((ASSETS / 'skaerm').glob('plade-*.png')):
    # Spillernes plader er gennemsigtige, så grundfarven på siden ses gennem papiret
    save(Image.open(png).convert('RGB' if png.stem == 'plade-bund' else 'RGBA'), 'skaerm', png.stem)
    png.unlink()
