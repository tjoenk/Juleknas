"""Tegner ikonerne til temaet Opfinder: assets/opf/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner,
så ❤ bliver en medalje og 🔥 en arbejdsbænk. Kør: python3 assets/kilder/opf_ikoner.py (kræver det samme som ikoner.py)
"""
import math
import os
import ikoner as k
from ikoner import F, C, L, rr, ell, box, unary_union

BRASS, COPPER, STEEL, DARK, GLASS, RED, WOOD, LEATHER, PAPER, NIGHT = '#d9a441', '#c8743f', '#8b98a1', '#4b4450', '#cdeaf0', '#b5392f', '#a8683a', '#8c5531', '#efdcae', '#2c2838'


def tand(x, y, r, n):
    """Omridset af et tandhjul som SVG-sti."""
    p = [(x + q * r * math.cos((i + f) * 2 * math.pi / n), y + q * r * math.sin((i + f) * 2 * math.pi / n))
         for i in range(n) for f, q in ((-.27, .78), (-.17, 1), (.17, 1), (.27, .78))]
    return 'M' + 'L'.join(f'{a:.1f} {b:.1f}' for a, b in p) + 'Z'


hjul = lambda x, y, r, n, col: F(tand(x, y, r, n), col, 2.6) + C(ell(x, y, r * .3, r * .3), k.INK)
medalje = F('M14 2H30L36 26H24Z', RED, 2.6) + F('M50 2H34L28 26H40Z', '#d65a4c', 2.6) + F(ell(32, 41, 21, 21), BRASS) + C(ell(32, 41, 14, 14), '#f7dc97') + C(tand(32, 41, 10, 8), LEATHER) + C(ell(32, 41, 3, 3), '#f7dc97') + C('M16 38C18 29 24 25 30 25C24 28 20 33 19 41Z', '#fdf0c8')
baenk = hjul(20, 19, 15, 8, BRASS) + F(rr(38, 12, 17, 20, 2), STEEL, 2.6) + L('M46 12V4H56', 3.6, k.INK) + F(rr(2, 31, 60, 10, 2), WOOD) + F(box(7, 41, 16, 62), '#7d4a2a', 2.4) + F(box(48, 41, 57, 62), '#7d4a2a', 2.4) + F(box(21, 41, 43, 52), '#c48a55', 2.4) + C(ell(32, 46.5, 2.2), k.INK)
maskine = hjul(25, 27, 24, 10, BRASS) + C(ell(25, 27, 13, 13), '#f5d68c') + C(ell(25, 27, 6, 6), k.INK) + hjul(48, 48, 15, 8, COPPER)
hat = F(rr(13, 4, 38, 42, 4), NIGHT) + C(box(18, 9, 24, 34), '#6b6480') + F(box(13, 33, 51, 42), RED, 2.2, 0) + F(ell(32, 48, 30, 9), NIGHT) + F(ell(23, 37, 8, 8), BRASS, 2.2, 0) + C(ell(23, 37, 4.4, 4.4), GLASS) + F(ell(41, 37, 8, 8), BRASS, 2.2, 0) + C(ell(41, 37, 4.4, 4.4), GLASS)
spejl = F(rr(14, 54, 36, 8, 3), BRASS, 2.6) + F(box(27, 46, 37, 56), LEATHER, 2.4) + F(ell(32, 27, 22, 25), BRASS) + F(ell(32, 27, 15, 18), GLASS, 2.2, 0) + C('M22 28C22 18 27 12 32 11C28 18 27 24 27 34Z', k.WHITE)
blaek = F('M5 44C2 32 14 28 22 32C26 20 44 22 46 32C56 28 64 38 58 48C52 60 40 54 34 58C24 64 18 56 12 56C6 56 4 50 5 44Z', NIGHT) + C('M16 42C22 36 32 37 38 39C30 41 24 43 20 48Z', '#7a72a0') + F('M40 2C48 12 51 16 51 21C51 31 30 31 30 21C30 16 33 11 40 2Z', NIGHT) + F(ell(9, 20, 5, 5), NIGHT, 2)
prof = F(unary_union([ell(12, 34, 10), ell(52, 34, 10), ell(13, 48, 9), ell(51, 48, 9)]), k.WHITE, 2.6) + F(ell(32, 40, 17, 20), k.SKIN, 2.6, 0) + F('M14 32C8 -4 56 -4 50 32C42 20 22 20 14 32Z', k.WHITE) + C(unary_union([ell(25, 41, 2.4), ell(39, 41, 2.4)]), k.INK) + C('M25 50Q32 54 39 50Q36 57 32 57Q28 57 25 50Z', '#8a3a34') + F(box(13, 17, 51, 22), LEATHER, 2, 0) + F(ell(24, 20, 8, 8), BRASS, 2.2, 0) + C(ell(24, 20, 4.4, 4.4), GLASS) + F(ell(40, 20, 8, 8), BRASS, 2.2, 0) + C(ell(40, 20, 4.4, 4.4), GLASS)
kuffert = L('M22 18V8H42V18', 9, k.INK) + L('M22 18V8H42V18', 4, BRASS) + F(rr(3, 16, 58, 44, 6), LEATHER) + F(box(12, 16, 20, 60), '#b97c4a', 2, 0) + F(box(44, 16, 52, 60), '#b97c4a', 2, 0) + F(rr(25, 30, 14, 14, 2), BRASS, 2.4, 0) + C(ell(32, 37, 2.6), k.INK)

k.ICONS.clear()
k.ICONS.update({'❤': medalje, '🔥': baenk, '🍪': maskine, '🎄': hat, '🎅': hat, '🎩': hat, '🥣': spejl, '🪞': spejl, '🍯': blaek, '👵': prof, '🥫': kuffert})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'opf', 'ikoner.woff2'))
