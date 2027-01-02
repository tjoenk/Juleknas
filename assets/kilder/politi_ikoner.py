"""Tegner ikonerne til temaet Politi: assets/politi/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner.
Kør: python3 assets/kilder/politi_ikoner.py (kræver det samme som ikoner.py)
"""
import math, os
import ikoner as k
from ikoner import F, C, L, rr, ell, unary_union

RED, STEEL, GREY, NAVY, BLUE, YELLOW, GOLD, OAK, PINK, ORANGE, SKIN = '#d0453b', '#cdd6dc', '#949da6', '#2a4a82', '#4a90cf', '#f8c944', '#dda43c', '#d8a765', '#ef92b4', '#f0802c', '#f0b58c'
star = lambda x, y, r: 'M' + 'L'.join(f'{x + (r if i % 2 == 0 else r * .48) * math.sin(i * math.pi / 5):.1f} {y - (r if i % 2 == 0 else r * .48) * math.cos(i * math.pi / 5):.1f}' for i in range(10)) + 'Z'

hjerte = F('M32 60C4 40 2 26 4 18C8 4 24 4 32 17C40 4 56 4 60 18C62 26 60 40 32 60Z', '#e0433f') + C('M12 24C12 14 18 11 24 13C18 16 16 20 16 27Z', '#f4a39d')
# Forbryderen: maske og hue
tyv = F(ell(32, 38, 23), SKIN) + F('M9 33C20 29 28 32 32 35C36 32 44 29 55 33V43C46 49 37 47 32 42C27 47 18 49 9 43Z', '#2b2f36', 2) + C(unary_union([ell(22, 38, 5), ell(42, 38, 5)]), '#ffffff') + C(unary_union([ell(23.5, 38, 2.4), ell(43.5, 38, 2.4)]), k.INK) + F('M9 26C9 -3 55 -3 55 26Z', '#41474f') + F(rr(6, 21, 52, 9, 4), GREY) + L('M25 52Q33 57 41 50', 3.4, '#8a2f34')
# Fængslet: tremmer med lås
celle = F(rr(6, 6, 52, 52, 4), '#5d666e') + F(unary_union([rr(13, 8, 6, 48, 1), rr(25, 8, 6, 48, 1), rr(37, 8, 6, 48, 1), rr(48, 8, 5, 48, 1)]), STEEL, 2.2) + F(rr(3, 3, 58, 9, 2), GREY) + F(rr(3, 52, 58, 9, 2), GREY) + F(rr(33, 24, 20, 20, 3), GOLD) + C(ell(43, 32, 3.4), k.INK) + C(rr(41.4, 32, 3.2, 7, 1), k.INK)
alarm = F(rr(12, 48, 40, 11, 3), GREY) + F('M17 48V32C17 12 47 12 47 32V48Z', BLUE) + C('M22 44V32C22 25 25 22 29 21C27 26 27 30 27 44Z', '#c9e6f2') + L('M32 12V4M14 18L8 12M50 18L56 12', 4, ORANGE)
stjerne = F(star(32, 34, 29), YELLOW) + C(star(28, 30, 9), '#fff0b0')
ikkemig = F(ell(32, 32, 25), YELLOW) + C(unary_union([ell(23, 27, 3.6), ell(41, 27, 3.6)]), k.INK) + F(ell(32, 43, 5), '#8a2f34', 2.4) + L('M17 18L26 15M47 18L38 15', 3, k.INK) + F('M2 44C8 36 14 40 12 48L8 58H1Z', SKIN, 2.6) + F('M62 44C56 36 50 40 52 48L56 58H63Z', SKIN, 2.6)
donut = F(ell(32, 32, 28), OAK) + F('M32 8C46 8 56 19 56 31C56 37 52 37 51 42C49 49 44 46 40 51C36 55 32 50 27 53C21 55 19 48 14 45C8 42 8 36 8 31C8 19 18 8 32 8Z', PINK, 2.4) + F(ell(32, 31, 8.5), '#fffaf0') + L('M17 23L21 20M42 17L47 20M48 33L45 37M22 42L26 44', 4, YELLOW) + L('M30 14H34M15 32L17 36M37 45L41 43', 4, BLUE)
mester = F(ell(32, 40, 20), SKIN) + C(unary_union([ell(25, 36, 3), ell(39, 36, 3)]), k.INK) + F('M32 46C26 40 18 42 15 49C22 53 28 52 32 49C36 52 42 53 49 49C46 42 38 40 32 46Z', '#f2efe6', 2.4) + F('M10 24C-2 14 14 3 32 3C50 3 66 14 54 24Z', NAVY) + F(rr(10, 21, 44, 8, 2), '#1c3158', 2.4) + F(star(32, 14, 8), YELLOW, 2)
skab = F(rr(11, 4, 42, 56, 3), GREY) + F(rr(16, 9, 32, 13, 2), STEEL, 2.4) + F(rr(16, 25, 32, 13, 2), STEEL, 2.4) + F(rr(16, 41, 32, 13, 2), STEEL, 2.4) + C(unary_union([rr(27, 14, 10, 4, 1), rr(27, 30, 10, 4, 1), rr(27, 46, 10, 4, 1)]), k.INK)

k.ICONS.clear()
k.ICONS.update({'❤': hjerte, '🍪': tyv, '🔥': celle, '🚨': alarm, '🎄': stjerne, '🎅': stjerne, '🎉': stjerne, '🥣': ikkemig, '🍯': donut, '👵': mester, '🥫': skab})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'politi', 'ikoner.woff2'))
