"""Tegner ikonerne til temaet Skadestuen: assets/skade/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner,
så ❤ får en puls, og 🔥 bliver en hospitalsseng. Kør: python3 assets/kilder/skade_ikoner.py (kræver det samme som ikoner.py)
"""
import os
import ikoner as k
from ikoner import F, C, L, rr, ell, rotate, unary_union

RED, BLUE, YELLOW, GREEN, STEEL, GAUZE, SKIN, KAFFE = '#d2453f', '#4a90c4', '#f3c63f', '#5aa567', '#a9b6bf', '#fbf3df', '#eab08a', '#8b5a34'
KRYDS = 'M{a} {b}h7v6.500h6.500v7h-6.500v6.500h-7v-6.500h-6.500v-7h6.500Z'

hjerte = F('M32 60C4 40 2 26 4 18C8 4 24 4 32 17C40 4 56 4 60 18C62 26 60 40 32 60Z', '#e0433f') + L('M8 30H20L26 18L35 42L41 30H56', 5, k.WHITE)
seng = L('M6 14V56M58 30V56M6 46H58', 9, k.INK) + F('M10 34C10 24 24 24 24 34V42H10Z', k.WHITE, 2.2, 0) + F('M22 42V30C32 24 48 26 58 32V42Z', BLUE) + L('M6 14V54M58 30V54M6 46H58', 4.6, STEEL)
patient = F(ell(32, 34, 27), SKIN) + C(unary_union([ell(23, 36, 3.6), ell(42, 36, 3.6)]), k.INK) + L('M22 51Q32 42 42 51', 3.6, k.INK) + F('M5 28C6 2 58 2 59 28C44 18 20 18 5 28Z', GAUZE) + C(ell(44, 15, 4.6), RED)
ballon = L('M32 44C26 52 38 56 32 63', 3.4, k.INK) + F('M32 47C4 36 6 2 32 2C58 2 60 36 32 47Z', RED) + C('M16 22C16 12 22 8 29 8C22 14 19 20 20 28Z', '#f2a29d')
flaske = F('M20 14H44V21C52 24 54 29 54 34V57C54 60 52 62 49 62H15C12 62 10 60 10 57V34C10 29 12 24 20 21Z', KAFFE) + F(rr(17, 3, 30, 13, 3), k.WHITE, 2.2, 0) + F(rr(10, 31, 44, 22, 0), k.WHITE, 2, 0) + C(KRYDS.format(a=28.5, b=32), RED)
kop = F('M44 24C64 20 64 52 42 46L43 39C53 42 53 29 44 32Z', k.WHITE) + F('M6 18H48V46C48 62 6 62 6 46Z', k.WHITE) + F(ell(27, 18, 21, 7), KAFFE, 2.4, 0) + C(KRYDS.format(a=23.5, b=30), RED)
laege = F(unary_union([ell(a, b, 11) for a, b in [(13, 22), (22, 12), (33, 9), (44, 13), (51, 22), (53, 34), (11, 34)]]), '#d9dde0') + F(ell(32, 36, 21, 23), SKIN) + F(ell(23, 35, 8), k.WHITE, 2.4, 0) + F(ell(41, 35, 8), k.WHITE, 2.4, 0) + C(unary_union([ell(23, 35, 3), ell(41, 35, 3)]), k.INK) + F('M24 47Q32 51 40 47Q38 55 32 55Q26 55 24 47Z', '#8a2f34', 1.8, 0)
mappe = F('M4 12C4 9 6 8 8 8H24L30 15H56C58 15 60 17 60 19V54C60 57 58 58 56 58H8C6 58 4 57 4 54Z', '#d99a3a') + F('M4 24H60V54C60 57 58 58 56 58H8C6 58 4 57 4 54Z', YELLOW, 2.2) + C(KRYDS.format(a=28.5, b=31), RED)

k.ICONS.clear()
k.ICONS.update({'❤': hjerte, '🔥': seng, '🍪': patient, '🤕': patient, '🎄': ballon, '🎅': ballon, '🎉': ballon, '🥣': flaske, '💊': flaske, '🍯': kop, '☕': kop, '👵': laege, '🥫': mappe})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'skade', 'ikoner.woff2'))
