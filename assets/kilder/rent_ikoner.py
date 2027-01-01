"""Tegner ikonerne til temaet Chores!: assets/rent/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner,
så 🧹 får temaets kost, og 👵 bliver den professionelle. Kør: python3 assets/kilder/rent_ikoner.py (kræver det samme som ikoner.py)
"""
import os
import ikoner as k
from ikoner import F, C, L, rr, ell, rotate, unary_union

RED, BLUE, YELLOW, GREEN, PINK, STEEL, STRAW, WOOD, SKIN = '#d2453f', '#4a90c4', '#f6cb45', '#5aa567', '#ec6f9f', '#a9b6bf', '#e8bd62', '#b9743a', '#c98a5e'

hjerte = F('M32 60C4 40 2 26 4 18C8 4 24 4 32 17C40 4 56 4 60 18C62 26 60 40 32 60Z', '#e0433f') + C('M12 24C12 14 18 11 24 13C18 16 16 20 16 27Z', '#f4a39d')
kost = L('M56 6L34 32', 8.5, k.INK) + L('M56 6L34 32', 3.8, WOOD) + F('M22 30L38 44C38 54 30 62 18 62C10 60 5 54 4 46C12 46 18 40 22 30Z', STRAW) + L('M23 42L12 52M30 46L20 58', 2.4, '#a8741a') + F('M24 24L44 42L37 48L18 31Z', RED, 2.2)
spand = L('M11 26C8 2 56 2 53 26', 7, k.INK) + L('M11 26C8 2 56 2 53 26', 3, STEEL) + F(unary_union([ell(20, 22, 9), ell(32, 17, 10), ell(44, 22, 9)]), k.WHITE, 2.4, 0) + F('M9 28H55L50 58C49 62 15 62 14 58Z', BLUE) + F(rr(5, 23, 54, 9, 3), '#8cc3e6', 2.2, 0)
ballon = L('M32 44C26 52 38 56 32 63', 3.4, k.INK) + F('M32 47C4 36 6 2 32 2C58 2 60 36 32 47Z', PINK) + C('M16 22C16 12 22 8 29 8C22 14 19 20 20 28Z', '#fbd0e0')
honning = F('M12 16H52C60 24 60 52 52 60H12C4 52 4 24 12 16Z', '#eda32f') + F('M6 30C12 28 16 30 18 40C20 46 26 46 27 38C29 30 36 32 37 44C39 52 46 50 46 40C47 32 52 28 58 30C58 22 56 18 52 16H12C8 18 6 22 6 30Z', YELLOW, 2.2, 0) + F(rr(10, 4, 44, 13, 3), RED, 2.2, 0)
pro = F(ell(32, 38, 23, 24), SKIN) + C(unary_union([ell(24, 38, 3.6), ell(41, 38, 3.6)]), k.INK) + F('M20 47Q32 51 44 47Q42 58 32 58Q22 58 20 47Z', k.WHITE, 2, 0) + F('M8 26C8 0 56 0 56 24L62 30C50 34 30 26 8 32Z', YELLOW) + C('M32 6L34.5 13L41 15L34.5 17.5L32 24L29.5 17.5L23 15L29.5 13Z', k.WHITE)
kurv = L('M14 30C14 2 50 2 50 30', 8, k.INK) + L('M14 30C14 2 50 2 50 30', 3.6, WOOD) + F('M6 30H58L52 58C51 61 13 61 12 58Z', '#e0b070') + L('M12 41H52M14 50H50M24 33L26 57M40 33L38 57', 2.4, '#9a6430') + F(rr(3, 25, 58, 9, 3), '#f0cb92', 2.2, 0)

k.ICONS.clear()
k.ICONS.update({'❤': hjerte, '🍪': kost, '🧹': kost, '🥣': kost, '🔥': spand, '🪣': spand, '🎄': ballon, '🎅': ballon, '🎉': ballon, '🍯': honning, '👵': pro, '🥫': kurv})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'rent', 'ikoner.woff2'))
