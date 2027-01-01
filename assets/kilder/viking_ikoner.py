"""Tegner ikonerne til temaet Vikingetogt: assets/viking/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner,
så 🍪 bliver et langskib, og 👵 bliver Vølven. Kør: python3 assets/kilder/viking_ikoner.py (kræver det samme som ikoner.py)
"""
import os
import ikoner as k
from ikoner import F, C, L, rr, ell, rotate, unary_union

RED, BLUE, YELLOW, GREEN, STEEL, WOOD, DARK, SKIN, CREAM, SEA = '#c43d32', '#2f5f9e', '#f0bd45', '#4f8a4a', '#aab7c2', '#b9743a', '#7a4526', '#f0b58c', '#fff3d9', '#4b94c2'

hjerte = F('M32 60C4 40 2 26 4 18C8 4 24 4 32 17C40 4 56 4 60 18C62 26 60 40 32 60Z', '#e0433f') + C('M12 24C12 14 18 11 24 13C18 16 16 20 16 27Z', '#f4a39d')
skib = L('M32 6V46', 7, k.INK) + L('M32 6V46', 3, WOOD) + F('M13 9H51C47 18 47 26 51 36H13C17 26 17 18 13 9Z', CREAM) + C('M20 10.5H27V34.5H20ZM37 10.5H44V34.5H37Z', RED) + F('M4 28C10 26 12 34 12 41H52C52 34 54 26 60 28C58 32 58 38 56 46C53 57 45 60 32 60C19 60 11 57 8 46C6 38 6 32 4 28Z', WOOD) + C(unary_union([ell(21, 48, 4), ell(32, 48, 4), ell(43, 48, 4)]), YELLOW)
aarer = L('M12 12L52 56M52 12L12 56', 10, k.INK) + L('M12 12L52 56M52 12L12 56', 4.6, WOOD) + F(rotate(rr(4, 3, 12, 22, 5), -42, origin=(12, 12)), RED) + F(rotate(rr(48, 3, 12, 22, 5), 42, origin=(52, 12)), RED)
boelge = F('M3 56V38C8 16 30 6 46 14C56 20 56 32 46 33C50 24 38 20 32 28C27 36 34 46 46 46C54 46 58 42 61 38V56Z', SEA) + L('M10 46C18 52 26 50 30 47M18 28C22 20 30 17 37 18', 3, k.WHITE)
horn = F('M8 8C20 4 24 6 27 11C25 28 34 40 56 38C60 42 58 48 52 50C26 56 8 38 8 8Z', CREAM) + F('M6 7C14 2 24 3 29 9L27 17C20 12 13 13 7 17Z', YELLOW, 2.2) + F('M50 36L60 38C62 44 58 50 51 52L47 45Z', YELLOW, 2.2) + L('M16 27Q24 27 29 23M27 42Q33 39 36 34', 3, YELLOW)
hammer = F(rr(27, 30, 10, 31, 3), DARK) + F('M8 8H56L60 14V30L55 35H9L4 30V14Z', STEEL) + C('M11 12H52L54 16H9Z', k.WHITE) + L('M22 22L28 28L34 22L40 28', 2.6, '#617080') + C(rr(28, 50, 8, 3, 0), YELLOW)
taage = F(unary_union([ell(20, 24, 13), ell(36, 18, 14), ell(48, 27, 11), rr(9, 24, 48, 13, 6)]), '#e3e8ee') + L('M6 46H50M14 57H58', 10, k.INK) + L('M6 46H50M14 57H58', 5, '#c6d0da')
voelve = F('M6 60C2 26 12 4 32 4C52 4 62 26 58 60Z', BLUE) + F(ell(32, 36, 17, 19), SKIN) + C('M15 33C15 18 24 16 32 16C40 16 49 18 49 33C44 24 38 22 32 22C26 22 20 24 15 33Z', '#e9e6e0') + C(unary_union([ell(25, 37, 2.8), ell(39, 37, 2.8)]), k.INK) + L('M25 46Q32 51 39 46', 3, k.INK) + F('M32 23L36 28L32 33L28 28Z', YELLOW, 1.8)
kiste = F('M6 28C6 8 58 8 58 28Z', WOOD) + F(rr(6, 28, 52, 28, 2), WOOD) + C(unary_union([rr(13, 29.5, 6, 25, 0), rr(45, 29.5, 6, 25, 0)]), YELLOW) + F(rr(25, 24, 14, 16, 3), YELLOW, 2.2) + C(ell(32, 31, 2.6), k.INK) + C('M12 22C16 16 24 14 30 14C24 17 20 20 18 24Z', '#dba066')

k.ICONS.clear()
k.ICONS.update({'❤': hjerte, '🍪': skib, '🔥': aarer, '🌊': boelge, '🎄': horn, '🎅': horn, '🎉': horn, '🥣': hammer, '🍯': taage, '👵': voelve, '🥫': kiste})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'viking', 'ikoner.woff2'))
