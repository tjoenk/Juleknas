"""Tegner ikonerne til temaet Fortidsfund: assets/ark/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner,
så 🍪 bliver en knogle, og 👵 bliver Professoren. Kør: python3 assets/kilder/ark_ikoner.py (kræver det samme som ikoner.py)
"""
import os
import ikoner as k
from ikoner import F, C, L, rr, ell, rotate, unary_union

RED, BLUE, YELLOW, TEAL, STEEL, BONE, SAND, WOOD, SKIN, HOLE = '#cf4a36', '#3f86b5', '#f3c44a', '#3f9c97', '#a9b6bf', '#f6ead0', '#ecc987', '#b9743a', '#e7b48e', '#5a3a28'

hjerte = F('M32 60C4 40 2 26 4 18C8 4 24 4 32 17C40 4 56 4 60 18C62 26 60 40 32 60Z', '#e0433f') + C('M12 24C12 14 18 11 24 13C18 16 16 20 16 27Z', '#f4a39d')
knogle = F(unary_union([ell(12, 42, 9), ell(21, 52, 9), ell(43, 12, 9), ell(52, 22, 9), rotate(rr(10, 25, 44, 14, 3), -45, origin=(32, 32))]), BONE) + L('M22 38L38 22', 3.4, k.WHITE)
hammer = L('M14 58L38 26', 11, k.INK) + L('M14 58L38 26', 5.6, WOOD) + F(rotate(rr(18, 8, 38, 19, 3), 37, origin=(37, 17)), STEEL) + C(rotate(rr(23, 11, 26, 4, 1), 37, origin=(37, 17)), k.WHITE)
storm = L('M8 14H56M14 25H50M20 36H46M26 47H42M31 57H36', 10, k.INK) + L('M8 14H56M14 25H50M20 36H46M26 47H42M31 57H36', 5, SAND)
flag = L('M14 6V60', 8, k.INK) + L('M14 6V60', 3.6, WOOD) + F('M17 8C30 2 42 14 58 8V36C42 42 30 30 17 36Z', TEAL) + C('M36 13L39 19L45 20L40.5 24L42 30L36 27L30 30L31.5 24L27 20L33 19Z', YELLOW)
mumie = F('M8 32C6 10 18 3 32 3C46 3 58 10 56 32C56 52 46 61 32 61C18 61 8 52 8 32Z', '#f5ecd6') + F('M9 25C20 20 44 20 55 25V37C44 42 20 42 9 37Z', HOLE, 2.2, 0) + C(unary_union([ell(23, 31, 4.6), ell(41, 31, 4.6)]), '#aef06a') + L('M13 16C26 20 38 10 50 14M12 46C26 52 38 44 53 47M20 56C30 52 38 58 44 55', 2.6, '#a8946a')
sand = F(ell(32, 47, 30, 14), SAND) + F(ell(32, 44, 22, 8), '#c9964c', 2.2, 0) + F('M15 42C13 12 51 12 49 42C40 47 24 47 15 42Z', '#e8d3a0') + C('M16 35C26 41 38 41 48 35L49 42C40 46 24 46 15 42Z', RED) + F(ell(32, 17, 4.5), '#e8d3a0', 2.2, 0) + C('M21 30C22 23 26 20 30 20C26 25 25 28 25 33Z', k.WHITE) + F(ell(12, 50, 3.4), '#e2bd78', 2, 0) + F(ell(50, 51, 4), '#e2bd78', 2, 0)
prof = F(unary_union([ell(10, 42, 8), ell(54, 42, 8)]), '#e9e6e0') + F(ell(32, 39, 21, 22), SKIN) + F(ell(23, 39, 8), k.WHITE, 2.4, 0) + F(ell(41, 39, 8), k.WHITE, 2.4, 0) + C(unary_union([ell(23, 39, 3.2), ell(41, 39, 3.2)]), k.INK) + L('M24 52Q32 57 40 52', 3.2, k.INK) + F('M12 25C12 -4 52 -4 52 25Z', '#e8d3a0') + C('M13 20C26 16 38 16 51 20V26C38 21 26 21 13 26Z', RED) + F('M3 31C14 20 50 20 61 31C46 27 18 27 3 31Z', '#e8d3a0')
montre = F(rr(8, 5, 48, 40, 3), '#d9eff7') + F('M16 42C16 24 24 20 32 20C40 20 48 24 46 32C52 32 52 42 46 42Z', BONE, 2.2, 0) + C(ell(37, 28, 4), HOLE) + L('M14 12L22 9', 3, k.WHITE) + F(rr(4, 43, 56, 9, 2), YELLOW, 2.2) + F(rr(9, 51, 46, 10, 2), WOOD, 2.2, 0)

k.ICONS.clear()
k.ICONS.update({'❤': hjerte, '🍪': knogle, '🔥': hammer, '🌪': storm, '🎄': flag, '🎅': flag, '🎉': flag, '🥣': mumie, '🍯': sand, '👵': prof, '🥫': montre})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'ark', 'ikoner.woff2'))
