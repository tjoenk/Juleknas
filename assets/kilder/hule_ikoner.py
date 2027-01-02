"""Tegner ikonerne til temaet Huler: assets/hule/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner.
Kør: python3 assets/kilder/hule_ikoner.py (kræver det samme som ikoner.py)
"""
import os
import ikoner as k
from ikoner import F, C, L, rr, ell, rotate, unary_union

RED, BLUE, YELLOW, GLOW, LILLA, TEAL, CREAM, GOLD, ORANGE, SKIN, OAK, BARK, PINK, GREY, NIGHT, WHITE = '#cf4a42', '#4a86c5', '#fbcb4d', '#ffe79a', '#8b62b5', '#3fa396', '#f8ebcf', '#dda43c', '#ee8a3a', '#f0b58c', '#cf9d62', '#8a5a34', '#f2a7b8', '#a5acb8', '#2d2f66', '#fffaf0'

hjerte = F('M32 60C4 40 2 26 4 18C8 4 24 4 32 17C40 4 56 4 60 18C62 26 60 40 32 60Z', '#e0433f') + C('M12 24C12 14 18 11 24 13C18 16 16 20 16 27Z', '#f4a39d')
stj = 'M32 {0}L36 {1}L45 {1}L38 {2}L41 {3}L32 {4}L23 {3}L26 {2}L19 {1}L28 {1}Z'
tipi = L('M24 3L35 20M40 3L29 20', 6, k.INK) + L('M24 3L35 20M40 3L29 20', 2, OAK) + F('M32 12L60 58C42 63 22 63 4 58Z', CREAM) + C('M18 35C27 38 37 38 46 35L50 42C38 46 26 46 14 42Z', RED) + F('M32 30L44 61H20Z', GLOW, 2.6)
hjelm = F('M8 46C6 18 20 8 32 8C44 8 58 18 56 46Z', YELLOW) + F('M26 9C28 4 36 4 38 9V30H26Z', ORANGE, 2.6) + F('M3 44C20 50 44 50 61 44C62 54 46 57 32 57C18 57 2 54 3 44Z', YELLOW) + C('M14 38C14 26 18 18 23 15C20 24 20 32 20 39Z', '#fff0b8')
sten = F(ell(32, 32, 28), NIGHT) + C('M32 11L38 25L53 26L41 36L45 51L32 43L19 51L23 36L11 26L26 25Z', YELLOW)
pude = F('M6 16C2 8 10 8 15 11C26 15 38 15 49 11C54 8 62 8 58 16C54 26 54 38 58 48C62 56 54 56 49 53C38 49 26 49 15 53C10 56 2 56 6 48C10 38 10 26 6 16Z', LILLA) + C('M13 18C24 21 34 21 42 19C34 25 22 26 14 30C14 25 14 22 13 18Z', '#bda0d8') + C(stj.format(24, 31, 36, 44, 40), YELLOW)
fidus = L('M32 62V40', 6, k.INK) + L('M32 62V40', 2.4, OAK) + F('M12 18V40C12 52 20 50 22 54C25 58 29 50 32 50C36 50 38 56 42 53C46 49 52 50 52 40V18Z', PINK) + F(ell(32, 17, 20, 9), '#fbd3dc') + C(unary_union([ell(25, 34, 2.6), ell(39, 34, 2.6)]), k.INK) + L('M26 40Q32 45 38 40', 2.4, k.INK)
pige = F('M10 26C2 30 0 46 6 52C14 50 16 38 16 30ZM54 26C62 30 64 46 58 52C50 50 48 38 48 30Z', BARK) + F(ell(32, 34, 21), SKIN) + C(unary_union([ell(25, 35, 2.8), ell(39, 35, 2.8)]), k.INK) + L('M25 43Q32 50 39 43', 2.8, k.INK) + F('M11 32C9 8 24 6 32 6C40 6 55 8 53 32C46 24 40 20 33 19C26 22 17 24 11 32Z', BARK)
bog = F('M6 10H52C57 10 58 14 58 18V56H12C6 56 6 50 6 46Z', TEAL) + F('M12 48H58V56H12C8 56 8 48 12 48Z', CREAM, 2.6) + C('M33 16L46 41H20Z', CREAM) + C('M33 27L39 41H27Z', NIGHT)

k.ICONS.clear()
k.ICONS.update({'❤': hjerte, '🍪': tipi, '🔥': hjelm, '🛖': tipi, '🎄': sten, '🎅': sten, '🎉': sten, '🥣': pude, '🍯': fidus, '👵': pige, '🥫': bog})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'hule', 'ikoner.woff2'))
