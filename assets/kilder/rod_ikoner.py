"""Tegner ikonerne til temaet Hotrod: assets/rod/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner,
så ❤ bliver en pokal og 🔥 en garage. Kør: python3 assets/kilder/rod_ikoner.py (kræver det samme som ikoner.py)
"""
import os
import ikoner as k
from ikoner import F, C, L, rr, ell, box, unary_union

RED, ORANGE, YELLOW, GOLD, CHROME, STEEL, DARK, OIL, WALL, TEAL = '#cf3a2b', '#ee8a2c', '#f7c83f', '#e8b030', '#dbe4ea', '#8d9aa3', '#4a5059', '#29262f', '#c9b79a', '#3d9a95'
hjul = lambda x, y, r: F(ell(x, y, r, r), '#34323b', 2.4, 0) + C(ell(x, y, r * .56, r * .56), CHROME) + C(ell(x, y, r * .2, r * .2), RED)
pokal = L('M16 12C0 10 2 32 20 32M48 12C64 10 62 32 44 32', 9, k.INK) + L('M16 12C0 10 2 32 20 32M48 12C64 10 62 32 44 32', 4, GOLD) + F('M26 38H38L40 52H24Z', GOLD, 2.4) + F(rr(14, 50, 36, 11, 2), '#7a4b2a', 2.4) + F('M13 4H51C51 28 44 42 32 42C20 42 13 28 13 4Z', GOLD) + C('M18 8H25C24 20 26 30 30 37C21 32 18 20 18 8Z', '#fdeeba')
garage = F('M3 22L32 3L61 22V60H3Z', '#9c6b4a') + F(box(12, 26, 52, 60), WALL, 2.4, 0) + F('M14 46H24L29 35H40L45 46L51 48V55H13Z', RED, 2.4) + C('M31 38H38L41 46H28Z', '#cfe8ee') + hjul(22, 55, 6) + hjul(44, 55, 6)
bil = F(rr(42, 15, 12, 12, 2), CHROME, 2.4, 0) + F('M5 34H13L19 16H35L41 30L59 32V50H3Z', RED) + C('M22 20H32L37 31H18Z', '#cfe8ee') + C('M59 35C45 32 42 40 28 38C36 42 26 43 20 44C34 47 48 46 59 45Z', ORANGE) + hjul(17, 48, 13) + hjul(48, 51, 10)
flag = L('M10 4V61', 8, k.INK) + L('M10 4V61', 3.4, '#a8683a') + F('M12 6C26 0 38 14 60 6V38C38 46 26 32 12 38Z', '#fdfaf2') + C(unary_union([box(14 + 11 * i, 7 + 8 * j, 25 + 11 * i, 15 + 8 * j) for i in range(4) for j in range(4) if (i + j) % 2]).intersection(ell(36, 22, 23, 15)), k.INK)
gear = F('M12 61C14 50 24 48 32 48C40 48 50 50 52 61Z', DARK) + L('M32 50V34', 9, k.INK) + L('M32 50V34', 4, CHROME) + F(ell(32, 20, 19, 17), RED) + L('M26 29V11H33C41 11 41 21 33 21H26M33 21L39 29', 4, k.WHITE)
olie = F('M4 50C2 38 14 36 20 42C26 34 42 34 46 42C56 38 64 46 60 54C54 62 42 56 36 60C28 64 20 56 14 58C8 60 4 56 4 50Z', OIL) + C('M14 48C22 43 32 44 38 47C30 48 22 49 17 52Z', '#8b7fb8') + F('M34 2C44 14 48 20 48 27C48 42 20 42 20 27C20 20 26 12 34 2Z', OIL) + C('M30 18C26 24 25 28 28 33C23 30 23 24 30 18Z', '#8b7fb8')
mand = F(ell(32, 32, 17, 18), k.SKIN, 2.4, 0) + F('M14 32C14 52 22 62 32 62C42 62 50 52 50 32C46 40 42 40 38 39C34 37 30 37 26 39C22 40 18 40 14 32Z', '#9a9489') + C(unary_union([ell(25, 29, 2.4), ell(39, 29, 2.4)]), k.INK) + C('M26 45Q32 48 38 45Q36 52 32 52Q28 52 26 45Z', '#8a3a34') + F('M13 23C10 -2 54 -2 51 23Z', TEAL) + F('M11 23C26 17 48 17 62 23C60 29 48 27 42 26C30 24 20 25 11 28Z', '#2f7a76', 2.4)
kasse = L('M22 20V10H42V20', 9, k.INK) + L('M22 20V10H42V20', 4, CHROME) + F('M4 30L10 18H54L60 30Z', '#a82c20') + F(rr(4, 28, 56, 30, 3), RED) + F(rr(25, 24, 14, 13, 2), CHROME, 2.4, 0) + C(box(9, 34, 13, 52), '#ee8a7c')

k.ICONS.clear()
k.ICONS.update({'❤': pokal, '🔥': garage, '🍪': bil, '🚗': bil, '🎄': flag, '🎅': flag, '🏁': flag, '🥣': gear, '🍯': olie, '👵': mand, '🥫': kasse})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'rod', 'ikoner.woff2'))
