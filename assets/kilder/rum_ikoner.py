"""Tegner ikonerne til temaet Rummet: assets/rum/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner.
Kør: python3 assets/kilder/rum_ikoner.py (kræver det samme som ikoner.py)
"""
import math, os
import ikoner as k
from ikoner import F, C, L, rr, ell, rotate, unary_union

RED, STEEL, GREY, ICE, NAVY, YELLOW, ORANGE, SLIME, VIOLET, BLUE = '#d5483c', '#cdd6de', '#9aa3b0', '#bfe6f2', '#262a5c', '#fbcb45', '#f0802c', '#9bd84a', '#7d5cb8', '#4a8fd0'
star = lambda x, y, r: 'M' + 'L'.join(f'{x + (r if i % 2 == 0 else r * .48) * math.sin(i * math.pi / 5):.1f} {y - (r if i % 2 == 0 else r * .48) * math.cos(i * math.pi / 5):.1f}' for i in range(10)) + 'Z'

hjerte = F('M32 60C4 40 2 26 4 18C8 4 24 4 32 17C40 4 56 4 60 18C62 26 60 40 32 60Z', '#e0433f') + C('M12 24C12 14 18 11 24 13C18 16 16 20 16 27Z', '#f4a39d')
raket = F('M23 40C14 44 11 52 12 60L25 54Z', RED) + F('M41 40C50 44 53 52 52 60L39 54Z', RED) + F('M32 2C46 13 48 36 42 55H22C16 36 18 13 32 2Z', '#fffaf0') + F('M32 2C39 7 43 14 44 21Q32 25 20 21C21 14 25 7 32 2Z', RED) + F(ell(32, 32, 6.5), ICE, 2.6) + F(rr(29.5, 44, 5, 15, 2), RED, 2)
# Startrampen: raket ved tårnet
rampe = F(rr(43, 10, 10, 44, 2), GREY) + L('M43 24L53 14M43 36L53 26M43 48L53 38', 2.4, k.INK) + F('M14 38C8 42 7 48 8 53L16 50ZM32 38C38 42 39 48 38 53L30 50Z', RED, 2.6) + F('M23 6C33 14 34 32 30 50H16C12 32 13 14 23 6Z', '#fffaf0') + F(ell(23, 26, 4.5), ICE, 2.4) + F(rr(4, 52, 56, 9, 2), YELLOW) + C(unary_union([rr(12, 53.5, 7, 6, 0), rr(28, 53.5, 7, 6, 0), rr(44, 53.5, 7, 6, 0)]), '#33363f')
alarm = F(rr(12, 48, 40, 11, 3), GREY) + F('M17 48V32C17 12 47 12 47 32V48Z', RED) + C('M22 44V32C22 25 25 22 29 21C27 26 27 30 27 44Z', '#f2998f') + L('M32 12V4M14 18L8 12M50 18L56 12', 4, ORANGE)
stjerne = F(star(32, 34, 29), YELLOW) + C(star(28, 30, 9), '#fff0b0')
hul = F(ell(32, 34, 30, 15), ORANGE) + F(ell(32, 34, 24, 10), YELLOW, 2) + F(ell(32, 31, 14), '#15132c') + L('M9 37C18 47 46 47 55 37', 5, YELLOW)
slim = F('M6 48C6 36 16 38 20 34C18 22 26 14 30 24C32 30 34 30 36 20C40 8 50 14 46 30C50 36 60 36 58 48C58 58 46 54 42 58C34 62 24 60 20 56C12 60 6 56 6 48Z', SLIME) + C(ell(22, 44, 5, 3), '#dcf7b0') + C(ell(42, 44, 3.5), '#dcf7b0')
robot = F(ell(32, 7, 4.5), RED, 2.6) + L('M32 11V17', 3.4, k.INK) + F(rr(3, 28, 8, 16, 3), GREY) + F(rr(53, 28, 8, 16, 3), GREY) + F(rr(9, 16, 46, 42, 10), STEEL) + F(rr(15, 24, 34, 26, 6), NAVY, 2) + C(unary_union([ell(25, 34, 4), ell(39, 34, 4)]), '#7ff0e0') + L('M25 43Q32 48 39 43', 3, '#7ff0e0')
log = F(rr(10, 5, 44, 54, 5), BLUE) + C(rr(13, 8, 7, 48, 2), '#2f62a0') + F(star(37, 32, 13), YELLOW, 2.4)

k.ICONS.clear()
k.ICONS.update({'❤': hjerte, '🍪': raket, '🔥': rampe, '🚨': alarm, '🎄': stjerne, '🎅': stjerne, '🎉': stjerne, '🥣': hul, '🍯': slim, '👵': robot, '🥫': log})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'rum', 'ikoner.woff2'))
