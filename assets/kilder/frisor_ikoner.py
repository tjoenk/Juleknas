"""Tegner ikonerne til temaet Frisør: assets/frisor/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner.
Kør: python3 assets/kilder/frisor_ikoner.py (kræver det samme som ikoner.py)
"""
import os
import ikoner as k
from ikoner import F, C, L, rr, ell, rotate, unary_union

PINK, PLUM, TEAL, YELLOW, STEEL, SKIN, CREAM, BROWN = '#f08cb8', '#6d2f6b', '#4fb3b0', '#f6c94a', '#c3ccd6', '#f0b58c', '#fff3d9', '#8a5230'

hjerte = F('M32 60C4 40 2 26 4 18C8 4 24 4 32 17C40 4 56 4 60 18C62 26 60 40 32 60Z', '#e0433f') + C('M12 24C12 14 18 11 24 13C18 16 16 20 16 27Z', '#f4a39d')
# Færdig frisure: et højt sat hår med tiara
frisure = F(unary_union([ell(32, 12, 10, 8), ell(32, 21, 15, 9), ell(32, 31, 20, 12)]), '#b5562e') + F(ell(32, 44, 16, 17), SKIN) + F('M15 42C13 28 24 27 32 27C40 27 51 28 49 42C44 35 38 33 32 33C26 33 20 35 15 42Z', '#b5562e', 2.4) + C(unary_union([ell(26, 45, 2.5), ell(38, 45, 2.5)]), k.INK) + L('M26 52Q32 57 38 52', 2.8, k.INK) + F('M22 28L24 19L29 24L32 16L35 24L40 19L42 28Z', YELLOW, 1.8)
hette = F('M6 40C0 2 64 2 58 40Z', '#d9508f') + F(rr(4, 36, 56, 9, 4), PLUM) + C('M14 32C14 20 20 14 28 13C22 18 20 26 20 32Z', '#f6b3d2') + L('M16 51q4 4 0 9M32 51q4 4 0 9M48 51q4 4 0 9', 3.4, '#f09040')
puddel = F(unary_union([ell(22, 12, 9), ell(34, 9, 9), ell(44, 15, 8), ell(50, 34, 9, 14)]), PINK) + F('M14 30C14 16 48 16 48 34C48 48 34 52 26 48L8 47C2 44 3 35 10 34Z', '#fbd0e2') + F(ell(50, 36, 8, 14), PINK, 2.4) + C(ell(7, 38, 4), k.INK) + C(ell(26, 32, 3), k.INK) + L('M13 42Q20 46 27 42', 2.6, k.INK) + F('M32 58L20 50V62ZM32 58L44 50V62Z', '#d84a4a', 2.2)
krone = F('M6 52L3 18L18 31L32 8L46 31L61 18L58 52Z', YELLOW) + F(rr(6, 46, 52, 12, 3), YELLOW, 2.4) + C(unary_union([ell(18, 52, 2.8), ell(46, 52, 2.8)]), TEAL) + C(ell(32, 52, 3.6), '#e0433f') + C(ell(32, 36, 4), '#e0433f')
spejl = F(rr(27, 42, 10, 20, 4), PLUM) + F(ell(32, 25, 23), '#d9508f') + F(ell(32, 25, 16), '#cfeaf0', 2.4) + L('M24 28L34 16M31 32L40 22', 3.4, k.WHITE)
gummi = F('M10 26C2 16 14 4 24 11C32 0 48 6 46 18C60 18 62 36 50 40C50 54 34 58 28 48C16 54 4 42 10 26Z', PINK) + C('M16 24C18 16 26 14 32 17C26 19 22 23 21 29Z', '#fbd6e6') + C(unary_union([ell(40, 32, 2.4), ell(30, 38, 2)]), '#d9508f')
mester = F(ell(32, 38, 18, 19), SKIN) + F('M13 40C9 30 11 24 14 21C9 12 17 6 23 9C26 0 38 1 40 7C50 3 57 11 52 19C56 26 54 34 51 40L46 36C46 31 45 28 43 25C35 30 26 29 20 24C17 28 17 32 18 36Z', '#35a0ae', 2.8) + C(unary_union([ell(25, 38, 2.8), ell(39, 38, 2.8)]), k.INK) + F('M32 44C26 40 18 44 16 48C22 52 28 50 32 47C36 50 42 52 48 48C46 44 38 40 32 44Z', '#35a0ae', 1.8)
bog = F(rr(9, 6, 46, 52, 5), PLUM) + F(rr(14, 50, 41, 8, 2), CREAM, 2.2) + C(rr(14, 7.5, 4, 42, 0), '#8f4f8c') + L('M28 20L42 38M42 20L28 38', 4, STEEL) + F(ell(26, 41, 4.4), PINK, 2) + F(ell(44, 41, 4.4), PINK, 2)

k.ICONS.clear()
k.ICONS.update({'❤': hjerte, '🍪': frisure, '🔥': hette, '🐩': puddel, '🎄': krone, '🎅': krone, '🎉': krone, '🥣': spejl, '🍯': gummi, '👵': mester, '🥫': bog})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'frisor', 'ikoner.woff2'))
