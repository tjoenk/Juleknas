"""Laver billederne fra et tema (murer.js eller have.js) om til webp, og de grå udgaver til tomme felter. Kræver Pillow.

    python3 assets/kilder/tema.py <mappe>

Billederne i <mappe>/print er de store udgaver til print. Kun dem: node assets/kilder/<tema>.js print. Kun pladen på skærmen: plade
"""
import sys
from pathlib import Path
from PIL import Image, ImageChops, ImageOps

OUT = Path(__file__).resolve().parent.parent / sys.argv[1]
(OUT / 'graa').mkdir(exist_ok=True)
for png in sorted((OUT / 'print').glob('*.png')):
    Image.open(png).convert('RGB' if png.stem.endswith('bagside') else 'RGBA').save(png.with_suffix('.webp'), quality=84, method=6)
    png.unlink()
for png in sorted(OUT.glob('*.png')):
    img = Image.open(png).convert('RGB' if png.stem.startswith('plade-') else 'RGBA')
    img.save(OUT / f'{png.stem}.webp', quality=84, method=6)
    if png.stem in ('mel', 'sukker', 'smoer', 'mandler', 'krydderi', 'aeg'):
        small = img.resize((300, 300), Image.LANCZOS)
        ink = ImageChops.multiply(ImageOps.invert(small.convert('L')), small.getchannel('A'))
        out = Image.new('RGBA', small.size, (0, 0, 0, 0))
        out.putalpha(ink)
        out.save(OUT / 'graa' / f'{png.stem}.webp', quality=82, method=6)
    png.unlink()
