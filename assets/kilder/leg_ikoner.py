"""Tegner ikonerne til temaet Møgunger: assets/leg/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner,
så ❤ bliver en glad stjerne og 🔥 en pude. Kør: python3 assets/kilder/leg_ikoner.py (kræver det samme som ikoner.py)
"""
import math
import os
import ikoner as k
from ikoner import F, C, L, rr, ell, box, unary_union

RED, BLUE, YELLOW, GREEN, ORANGE, PINK, HAIR, TEAL = '#d8443a', '#3b86c4', '#f6c637', '#55a548', '#ee8a33', '#f08bb0', '#9a5a30', '#3f9a94'


def stjerne(x, y, r):
    """Omridset af en stjerne som SVG-sti."""
    p = [(x + q * math.cos(a), y + q * math.sin(a)) for i in range(10) for a, q in [(-math.pi / 2 + i * math.pi / 5, r * .56 if i % 2 else r)]]
    return 'M' + 'L'.join(f'{a:.1f} {b:.1f}' for a, b in p) + 'Z'


oejne = lambda x, y, d, r=2.6: C(unary_union([ell(x - d, y, r), ell(x + d, y, r)]), k.INK)
glad = F(stjerne(32, 34, 32), YELLOW) + C('M30 10L24 25L10 27L17 31L28 28Z', '#fdeeb0') + oejne(32, 33, 7) + F('M23 40Q32 45 41 40Q39 50 32 50Q25 50 23 40Z', '#8a2f34', 1.8, 0)
pude = F('M4 14C20 8 44 8 60 14C56 26 56 38 60 50C44 56 20 56 4 50C8 38 8 26 4 14Z', BLUE) + C(unary_union([ell(x, y, 3.6) for x, y in ((18, 22), (32, 20), (46, 22), (25, 32), (39, 32), (18, 43), (32, 45), (46, 43))]), k.WHITE)
bamse = F(unary_union([ell(14, 14, 10), ell(50, 14, 10)]), '#b97a3f') + F(ell(32, 34, 27, 26), '#b97a3f') + C(ell(32, 43, 13, 10), '#ecc894') + oejne(32, 29, 10, 3) + C(ell(32, 38, 5, 3.6), k.INK) + L('M26 47Q32 52 38 47', 2.4, k.INK)
ballon = L('M32 46C28 52 37 55 32 63', 3, k.INK) + F('M32 2C52 2 56 20 50 32C46 41 38 45 36 48H28C26 45 18 41 14 32C8 20 12 2 32 2Z', RED) + C('M18 24C16 14 22 8 29 7C25 13 24 20 24 28Z', '#f7b0a6')
tunge = F(unary_union([ell(7, 20, 7), ell(57, 20, 7)]), '#c9622c') + F(ell(32, 34, 24, 25), k.SKIN) + F('M8 32C6 0 58 0 56 32C48 20 40 16 32 12C24 16 16 20 8 32Z', '#c9622c', 2.4) + oejne(32, 32, 9, 3) + F('M21 42Q32 46 43 42Q41 50 32 50Q23 50 21 42Z', '#8a2f34', 1.8, 0) + F('M27 46H37V55C37 62 27 62 27 55Z', '#f0708a', 2, 0)
gummi = F('M9 36C2 24 14 14 24 20C28 8 46 10 46 22C60 22 62 40 50 43C54 54 40 60 33 52C30 64 20 62 22 50C10 52 4 44 9 36Z', PINK) + F(ell(46, 18, 14, 14), '#f7aac6') + C('M38 18C38 11 42 8 47 8C43 12 42 16 42 21Z', k.WHITE)
paed = F(ell(32, 8, 8, 8), HAIR) + F(ell(32, 36, 22, 24), k.SKIN) + F('M10 36C6 4 58 4 54 36C48 20 16 20 10 36Z', HAIR, 2.4) + F(ell(22, 36, 8, 8), k.WHITE, 2.4, 0) + F(ell(42, 36, 8, 8), k.WHITE, 2.4, 0) + L('M30 36H34', 2.4, k.INK) + oejne(32, 36, 10, 2.8) + F('M24 48Q32 52 40 48Q38 56 32 56Q26 56 24 48Z', '#8a2f34', 1.8, 0)
rygsaek = L('M22 12V4H42V12', 7, k.INK) + L('M22 12V4H42V12', 3, YELLOW) + F('M8 60V28C8 4 56 4 56 28V60Z', RED) + F(rr(14, 34, 36, 24, 5), ORANGE, 2.4, 0) + L('M14 42H50', 2.4, k.INK) + F(stjerne(32, 22, 8), YELLOW, 1.8, 0) + F(rr(28, 40, 8, 8, 2), YELLOW, 2, 0)

k.ICONS.clear()
k.ICONS.update({'❤': glad, '🔥': pude, '🍪': bamse, '🧸': bamse, '🎄': ballon, '🎅': ballon, '🎈': ballon, '🥣': tunge, '😝': tunge, '🍯': gummi, '👵': paed, '🥫': rygsaek})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'leg', 'ikoner.woff2'))
