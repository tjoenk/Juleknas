"""Tegner ikonerne til temaet Skattejagt: assets/skat/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner.
Kør: python3 assets/kilder/skat_ikoner.py (kræver det samme som ikoner.py)
"""
import os
import ikoner as k
from ikoner import F, C, L, rr, ell, rotate, unary_union

RED, TEAL, GULD, LYS, BARK, SOIL, CREAM, GOLD, WHITE, SKIN, OAK, DARK, GREY, SILVER, RUST, ORANGE = '#c9473a', '#2f8f8a', '#f5bb35', '#ffd873', '#8a5a34', '#5f3d25', '#f8ebcf', '#dda43c', '#fffaf0', '#f0b58c', '#cf9d62', '#3b3f4a', '#8d96a1', '#dfe6ec', '#b3673a', '#f08a2c'

hjerte = F('M32 60C4 40 2 26 4 18C8 4 24 4 32 17C40 4 56 4 60 18C62 26 60 40 32 60Z', '#e0433f') + C('M12 24C12 14 18 11 24 13C18 16 16 20 16 27Z', '#f4a39d')
kiste = F('M6 30C4 10 14 5 32 5C50 5 60 10 58 30Z', BARK) + C('M13 30C12 17 18 12 32 12C46 12 52 17 51 30Z', SOIL) + F(ell(20, 27, 8), GULD, 2.4) + F(ell(44, 27, 8), GULD, 2.4) + F(ell(32, 23, 9), GULD, 2.4) + F(rr(5, 31, 54, 28, 3), BARK) + C(unary_union([rr(12, 33, 7, 24, 0), rr(45, 33, 7, 24, 0)]), GOLD) + F(rr(25, 28, 14, 15, 2), GOLD, 2.4) + C(ell(32, 35, 2.4), k.INK)
moent = F(ell(32, 32, 28), GULD) + C(ell(32, 32, 20), LYS) + F('M20 41L17 22L26 30L32 18L38 30L47 22L44 41Z', GULD, 2.6)
spaerring = F(rr(12, 38, 7, 22, 1), GREY, 2.6) + F(rr(45, 38, 7, 22, 1), GREY, 2.6) + F(rr(4, 16, 56, 24, 3), WHITE) + C('M9 38L21 18H31L19 38ZM31 38L43 18H53L41 38Z', RED) + F(ell(15, 10, 6), ORANGE, 2.6) + F(ell(49, 10, 6), ORANGE, 2.6)
klokke = F('M6 24V42H18L36 56V10L18 24Z', RED) + C('M10 28H18L32 18V24L20 32H10Z', '#ec9a90') + L('M44 24C49 29 49 37 44 42M51 16C60 26 60 40 51 50', 4, ORANGE)
daase = F('M12 16V52C12 62 52 62 52 52V16Z', SILVER) + C('M14 28C26 34 38 34 50 28V46C38 52 26 52 14 46Z', RUST) + F(ell(32, 16, 20, 7), GREY) + F('M15 13C10 0 34 -1 46 8C48 12 38 14 32 14Z', SILVER, 2.6)
batteri = F(rr(25, 3, 14, 9, 2), GREY, 2.6) + F(rr(14, 10, 36, 50, 5), DARK) + C(rr(16, 12, 32, 9, 2), GOLD) + C(rr(20, 48, 24, 7, 1), RED) + L('M22 29L28 35M28 29L22 35M36 29L42 35M42 29L36 35', 2.8, WHITE)
kurator = F(ell(32, 9, 9), '#d9d4c8') + F(ell(32, 37, 22), SKIN) + F('M10 34C8 14 20 10 32 10C44 10 56 14 54 34C46 26 40 24 32 23C24 24 18 26 10 34Z', '#d9d4c8') + F(ell(22, 38, 8), WHITE, 2.6) + F(ell(42, 38, 8), WHITE, 2.6) + C(unary_union([ell(22, 38, 2.8), ell(42, 38, 2.8)]), k.INK) + L('M26 50Q32 55 38 50', 2.6, k.INK)

k.ICONS.clear()
k.ICONS.update({'❤': hjerte, '🍪': moent, '🔥': klokke, '🚧': spaerring, '🎄': moent, '🎅': moent, '🎉': moent, '🥣': daase, '🍯': batteri, '👵': kurator, '🥫': kiste})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'skat', 'ikoner.woff2'))
