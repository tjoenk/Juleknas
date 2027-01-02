"""Tegner ikonerne til temaet Snedker: assets/snedker/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner.
Kør: python3 assets/kilder/snedker_ikoner.py (kræver det samme som ikoner.py)
"""
import os
import ikoner as k
from ikoner import F, C, L, rr, ell, rotate, unary_union

RED, STEEL, GREEN, BLUE, YELLOW, OAK, PINE, WALNUT, GLUE = '#c8463a', '#cdd6dc', '#3f7a62', '#3f7fb5', '#f6c245', '#dca765', '#f0cf94', '#96602f', '#fff8e6'

hjerte = F('M32 60C4 40 2 26 4 18C8 4 24 4 32 17C40 4 56 4 60 18C62 26 60 40 32 60Z', '#e0433f') + C('M12 24C12 14 18 11 24 13C18 16 16 20 16 27Z', '#f4a39d')
# Møblet: en kommode
kommode = F(rr(12, 54, 7, 7, 1), WALNUT, 2.4) + F(rr(45, 54, 7, 7, 1), WALNUT, 2.4) + F(rr(8, 10, 48, 46, 3), OAK) + F(rr(4, 5, 56, 9, 3), WALNUT) + F(rr(14, 19, 36, 14, 2), PINE, 2.4) + F(rr(14, 37, 36, 14, 2), PINE, 2.4) + F(ell(32, 26, 3), YELLOW, 2) + F(ell(32, 44, 3), YELLOW, 2)
# Høvlebænken med en høvl
baenk = F(rr(10, 36, 8, 24, 1), WALNUT) + F(rr(44, 36, 8, 24, 1), WALNUT) + F(rr(3, 30, 58, 10, 2), OAK) + F('M16 15C10 6 20 4 23 9L26 18H18Z', RED, 2.6) + F(rr(10, 17, 42, 12, 4), GREEN) + F(ell(42, 13, 5.5), RED, 2.6)
# Skamlen vakler
skammel = F('M18 22L9 52L17 54L28 24ZM42 24L46 50L54 47L51 22Z', WALNUT) + F(rotate(rr(8, 12, 48, 12, 5), 8, origin=(32, 18)), OAK) + L('M4 36Q0 43 4 50M60 34Q64 41 60 48', 3.4, RED)
hammer = F('M28 22H38L40 58C40 62 26 62 26 58Z', WALNUT) + F('M16 6H42C52 6 58 12 60 22C52 17 46 18 40 23H16V25H5V4H16Z', STEEL) + C(rr(9, 8, 30, 4, 2), '#ffffff')
boom = F('M10 8C28 2 50 12 56 34C58 46 54 56 46 60C40 62 36 58 39 53C45 42 42 32 33 26C27 22 20 22 12 22C4 22 3 11 10 8Z', OAK) + L('M19 7L16 21M50 46L41 43', 4, RED)
lim = F('M28 20L30 4H34L36 20Z', RED) + F('M22 18H42C50 23 51 30 51 36V56C51 60 48 61 45 61H19C16 61 13 60 13 56V36C13 30 14 23 22 18Z', GLUE) + F(rr(13, 34, 38, 17, 0), BLUE, 2.6) + C('M32 36C36 41 37 43 37 45C37 50 27 50 27 45C27 43 28 41 32 36Z', GLUE)
mester = F(ell(32, 34, 20), '#f0b58c') + F('M15 38C20 34 28 37 32 39C36 37 44 34 49 38C50 54 42 62 32 62C22 62 14 54 15 38Z', '#eeeae0') + F('M10 26C0 8 22 1 36 4C56 6 62 18 54 26C40 20 24 20 10 26Z', GREEN) + C(unary_union([ell(25, 31, 3), ell(39, 31, 3)]), k.INK) + L('M28 48Q32 51 36 48', 3, '#8a2f34')
ordre = F(rr(10, 5, 44, 54, 4), WALNUT) + C(rr(13, 8, 7, 48, 2), '#6a4020') + F(rr(25, 14, 22, 16, 2), '#fff8e6', 2.4) + L('M29 20H43M29 25H39', 2.4, k.INK)

k.ICONS.clear()
k.ICONS.update({'❤': hjerte, '🍪': kommode, '🔥': baenk, '🪑': skammel, '🎄': hammer, '🎅': hammer, '🎉': hammer, '🥣': boom, '🍯': lim, '👵': mester, '🥫': ordre})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'snedker', 'ikoner.woff2'))
