"""Tegner ikonerne til temaet Ridderborg: assets/borg/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner,
så ❤ bliver en ædelsten og 🔥 en borg. Kør: python3 assets/kilder/borg_ikoner.py (kræver det samme som ikoner.py)
"""
import os
import ikoner as k
from ikoner import F, C, L, rr, ell, star, unary_union

RED, BLUE, YELLOW, GREEN, STEEL, STONE, WOOD, PURPLE, CREAM = '#c93a3a', '#3b74b8', '#f3c33c', '#58a862', '#aab7c2', '#b3aca4', '#a8703c', '#8a5cb0', '#fbf0d0'

aedelsten = F('M16 7H48L62 26L32 61L2 26Z', '#d9304a') + C('M16 9L22 26H5ZM48 9L42 26H59Z', '#ee6a7c') + C('M19 9H45L40 25H24Z', '#f7a3ae') + C('M24 28H40L32 55Z', '#ee6a7c') + L('M4 26H60M16 8L23 26L32 59L41 26L48 8', 1.8, '#8c1a2e')
borg = F('M4 60V24H13V31H20V24H29V31H35V24H44V31H51V24H60V60Z', STONE) + L('M32 24V8', 3, k.INK) + F('M33 4L50 9L33 15Z', RED, 2, 0) + F('M23 60V48C23 36 41 36 41 48V60Z', WOOD, 2.2, 0) + L('M9 40H16M48 42H55M10 52H16M49 53H55', 2.2, '#857d75')
hjelm = F('M24 14C10 -2 2 8 4 18C10 14 16 16 20 22Z', RED) + F('M10 58C4 10 60 10 54 58L42 62V38H22V62Z', STEEL) + F(rr(14, 30, 36, 11, 4), '#4a4f63', 2.2, 0) + L('M20 35.5H44', 2.2, STEEL) + C(ell(13, 44, 2.6), YELLOW) + C(ell(51, 44, 2.6), YELLOW)
flag = L('M14 62V4', 5, k.INK) + L('M14 62V6', 2, WOOD) + F('M17 7C30 0 40 16 60 7L52 22L60 37C40 46 30 30 17 37Z', RED) + F(star(34, 22, 9, .5), YELLOW, 2, 0)
skjold = F('M7 10C20 12 28 8 32 3C36 8 44 12 57 10C60 34 50 52 32 62C14 52 4 34 7 10Z', YELLOW) + C('M14 17C22 18 28 15 32 12C36 15 42 18 50 17C51 34 44 46 32 54C20 46 13 34 14 17Z', '#cfe6f2') + C('M15 30L30 14L40 16L19 40ZM26 48L49 24L49 32L31 52Z', k.WHITE)
snot = F('M8 30C4 14 20 8 27 14C34 4 54 8 53 22C64 26 60 42 49 40C50 50 46 60 41 58C36 56 39 46 34 44C32 50 30 54 26 52C21 50 24 44 20 42C10 42 6 36 8 30Z', '#a5cc4a') + C('M15 27C18 18 26 20 32 17C26 22 21 25 19 32Z', k.WHITE) + C(ell(45, 30, 2.6), '#dcf0a0')
fe = F(ell(32, 8, 8, 8), '#e9e4ee') + F(ell(32, 36, 22, 24), k.SKIN) + F('M10 38C6 4 58 4 54 38C48 24 40 18 32 16C24 18 16 24 10 38Z', '#e9e4ee', 2.4) + F(star(32, 18, 8, .5), YELLOW, 1.8, 0) + C(unary_union([ell(23, 36, 3), ell(41, 36, 3)]), k.INK) + F('M22 45Q32 50 42 45Q40 55 32 55Q24 55 22 45Z', '#8a2f34', 1.8, 0)
kiste = F('M5 30C2 8 14 6 32 6C50 6 62 8 59 30Z', '#8f5c2e') + F('M4 30H60L57 60H7Z', WOOD) + F('M11 30H19V60H13ZM53 30H45V60H51Z', YELLOW, 2, 0) + F(rr(25, 24, 14, 18, 3), YELLOW, 2.2, 0) + C(ell(32, 31, 2.8), k.INK) + L('M32 31V37', 2.4, k.INK)

k.ICONS.clear()
k.ICONS.update({'❤': aedelsten, '🔥': borg, '🍪': hjelm, '🛡': hjelm, '🎄': flag, '🎅': flag, '🚩': flag, '🥣': skjold, '🪞': skjold, '🍯': snot, '👵': fe, '🥫': kiste})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'borg', 'ikoner.woff2'))
