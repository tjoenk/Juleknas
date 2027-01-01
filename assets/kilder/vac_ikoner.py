"""Tegner ikonerne til temaet Epidemi: assets/vac/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner,
så ❤ får et plaster på og 🔥 bliver en kolbe. Kør: python3 assets/kilder/vac_ikoner.py (kræver det samme som ikoner.py)
"""
import math
import os
import ikoner as k
from ikoner import F, C, L, rr, ell, star, rotate, unary_union

RED, BLUE, YELLOW, GERM, TEAL, STEEL, GLASS, PURPLE = '#d2453f', '#3f8cc9', '#f3c63f', '#8cbf4a', '#2b8f7c', '#a9b6bf', '#d9eff7', '#8a63b5'

hjerte = F('M32 60C4 40 2 26 4 18C8 4 24 4 32 17C40 4 56 4 60 18C62 26 60 40 32 60Z', '#e0433f') + F(rotate(rr(12, 26, 40, 15, 7), -28, origin=(32, 33)), '#f6d3a2', 2, 0) + F(rotate(rr(25, 26, 14, 15, 1), -28, origin=(32, 33)), '#fdebcf', 1.6, 0)
kolbe = F('M24 6H40V24L58 52C61 58 58 61 52 61H12C6 61 3 58 6 52L24 24Z', GLASS) + C('M17 38H47L56 53C58 57 56 59 52 59H12C8 59 6 57 8 53Z', PURPLE) + F(rr(20, 3, 24, 7, 3), GLASS, 2.2, 0) + C(unary_union([ell(24, 50, 4), ell(38, 46, 3), ell(44, 54, 2.6)]), k.WHITE)
glas = F('M20 14H44V20C52 22 54 27 54 32V58C54 61 52 62 50 62H14C12 62 10 61 10 58V32C10 27 12 22 20 20Z', BLUE) + F(rr(17, 3, 30, 13, 3), '#2f6c9e', 2.2, 0) + F(rr(10, 30, 44, 22, 0), '#fffaf0', 2, 0) + C('M29 33H35V38H40V44H35V49H29V44H24V38H29Z', RED)
fest = F(star(32, 34, 31), YELLOW) + C('M30 12L24 25L10 27L17 31L28 28Z', '#fdeeb0')
pigge = [(32 + 26 * math.cos(a), 32 + 26 * math.sin(a), 32 + 14 * math.cos(a), 32 + 14 * math.sin(a)) for a in [i * math.pi / 4 for i in range(8)]]
virus = F(unary_union([ell(32, 32, 19)] + [ell(a, b, 5) for a, b, _, _ in pigge] + [rotate(rr(30, 7, 4, 20, 1), i * 45 + 90, origin=(32, 32)) for i in range(8)]), GERM) + C(unary_union([ell(25, 30, 4.6), ell(39, 30, 4.6)]), k.WHITE) + C(unary_union([ell(26, 31, 2.6), ell(40, 31, 2.6)]), k.INK) + L('M19 22L28 26M45 22L36 26', 2.8, k.INK) + F('M23 38Q32 42 41 37Q40 46 32 46Q24 46 23 38Z', '#7a2b30', 1.6, 0)
skjold = F('M7 10C20 12 28 8 32 3C36 8 44 12 57 10C60 34 50 52 32 62C14 52 4 34 7 10Z', TEAL) + C('M14 17C22 18 28 15 32 12C36 15 42 18 50 17C51 34 44 46 32 54C20 46 13 34 14 17Z', k.WHITE) + C('M27 19H37V28H46V37H37V46H27V37H18V28H27Z', RED)
forsker = F('M10 62C2 40 4 4 32 4C60 4 62 40 54 62H42V30H22V62Z', '#3a241c') + F(ell(32, 34, 20, 22), '#a86a44') + F('M11 32C10 4 54 4 53 32C46 24 38 20 34 14C28 22 20 26 11 32Z', '#3a241c', 2.4) + F(ell(23, 35, 8, 8), k.WHITE, 2.4, 0) + F(ell(41, 35, 8, 8), k.WHITE, 2.4, 0) + C(unary_union([ell(23, 35, 3), ell(41, 35, 3)]), k.INK) + F('M24 46Q32 50 40 46Q38 54 32 54Q26 54 24 46Z', '#8a2f34', 1.8, 0)
taske = L('M22 18V8H42V18', 7, k.INK) + L('M22 18V8H42V18', 3, STEEL) + F(rr(4, 18, 56, 42, 7), RED) + F(ell(32, 39, 14), k.WHITE, 2.2, 0) + C('M28.5 29H35.5V35.5H42V42.5H35.5V49H28.5V42.5H22V35.5H28.5Z', RED)

k.ICONS.clear()
k.ICONS.update({'❤': hjerte, '🔥': kolbe, '🍪': glas, '💉': glas, '🎄': fest, '🎅': fest, '🎉': fest, '🥣': skjold, '🛡': skjold, '🍯': virus, '🦠': virus, '👵': forsker, '🥫': taske})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'vac', 'ikoner.woff2'))
