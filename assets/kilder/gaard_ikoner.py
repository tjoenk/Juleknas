"""Tegner ikonerne til temaet Landmand: assets/gaard/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner.
Kør: python3 assets/kilder/gaard_ikoner.py (kræver det samme som ikoner.py)
"""
import os
import ikoner as k
from ikoner import F, C, L, rr, ell, rotate, unary_union

RED, BLUE, YELLOW, LEAF, GREEN, SOIL, CREAM, GOLD, WHITE, SKIN, OAK, DARK, PINK, HAY = '#cf3f35', '#4b93cc', '#fbcb43', '#7db84b', '#5f9a3c', '#8a5c38', '#f8ebcf', '#dda43c', '#fffaf0', '#f0b58c', '#d3a164', '#3b3f4a', '#eda0a8', '#e9bf55'

hjerte = F('M32 60C4 40 2 26 4 18C8 4 24 4 32 17C40 4 56 4 60 18C62 26 60 40 32 60Z', '#e0433f') + C('M12 24C12 14 18 11 24 13C18 16 16 20 16 27Z', '#f4a39d')
blade = [rotate(ell(32, 11, 5.5, 10), a * 36, origin=(32, 32)) for a in range(10)]
blomst = F(unary_union(blade), YELLOW) + F(ell(32, 32, 12), SOIL, 2.6)
ko = F('M16 21C6 15 1 20 1 25C6 31 13 30 17 28ZM48 21C58 15 63 20 63 25C58 31 51 30 47 28Z', PINK, 2.6) + F('M22 13C15 11 15 4 18 2C20 7 24 8 27 10ZM42 13C49 11 49 4 46 2C44 7 40 8 37 10Z', CREAM, 2.4) + F('M16 22C16 5 48 5 48 22L45 48H19Z', WHITE) + C('M36 10C45 11 47 16 46.5 24L45 32C38 32 33 24 36 10Z', DARK) + C(unary_union([ell(25, 27, 3.2), ell(40, 27, 3.2)]), k.INK) + C(ell(39.5, 26, 1.2), WHITE) + F(ell(32, 48, 18, 12), PINK) + C(unary_union([ell(25, 46, 2.4, 3), ell(39, 46, 2.4, 3)]), '#a8545f')
klokke = F('M25 12C25 3 39 3 39 12L35 14H29Z', GOLD, 2.6) + F('M18 15H46L56 50H8Z', GOLD) + C('M21 20H27L20 45H14Z', '#f6dc96') + F(ell(32, 54, 7), DARK, 2.6)
moeg = F('M4 54C3 43 9 40 14 40C12 30 20 25 26 27C26 19 31 15 33 8C37 14 41 19 39 27C47 26 52 32 50 40C57 41 61 46 60 54C50 62 14 62 4 54Z', SOIL) + C('M14 41C24 46 40 46 50 41L50 44C40 49 24 49 14 44ZM26 28C30 31 36 31 39 28V31C35 34 30 34 26 31Z', '#5f3c22') + C('M10 52C10 47 13 45 17 44C15 48 15 51 16 55Z', '#b98a5f')
mudder = F('M3 46C2 36 12 35 17 37C21 30 30 32 34 36C41 30 51 32 53 38C60 37 63 42 61 48C57 60 7 60 3 46Z', SOIL) + C('M9 46C12 41 17 41 20 42C16 44 13 47 12 50Z', '#b98a5f') + F(ell(18, 20, 6), SOIL, 2.6) + F(ell(40, 14, 7.5), SOIL, 2.6) + F(ell(56, 25, 4), SOIL, 2.4)
far = F(ell(32, 42, 17), SKIN) + C(unary_union([ell(26, 38, 2.6), ell(38, 38, 2.6)]), k.INK) + C('M32 46C26 41 19 43 17 47C21 53 28 52 32 49C36 52 43 53 47 47C45 43 38 41 32 46Z', WHITE) + F('M18 28C17 8 24 5 32 5C40 5 47 8 46 28Z', HAY) + C('M18 20H46V27H18Z', RED) + F('M3 27C20 33 44 33 61 27C60 20 46 24 32 24C18 24 4 20 3 27Z', HAY)
kasse = F(ell(18, 21, 9), RED, 2.6) + F(ell(46, 21, 9), YELLOW, 2.6) + F(ell(32, 18, 10), LEAF, 2.6) + F(rr(4, 26, 56, 32, 3), OAK) + C(unary_union([rr(6, 36, 52, 2.4, 0), rr(6, 46, 52, 2.4, 0)]), '#8a5a34')

k.ICONS.clear()
k.ICONS.update({'❤': hjerte, '🍪': blomst, '🔥': klokke, '🐄': ko, '🎄': blomst, '🎅': blomst, '🎉': blomst, '🥣': moeg, '🍯': mudder, '👵': far, '🥫': kasse})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'gaard', 'ikoner.woff2'))
