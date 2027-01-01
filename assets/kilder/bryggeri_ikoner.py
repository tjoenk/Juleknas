"""Tegner ikonerne til temaet Bryggeri: assets/bryggeri/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner.
Kør: python3 assets/kilder/bryggeri_ikoner.py (kræver det samme som ikoner.py)
"""
import os
import ikoner as k
from ikoner import F, C, L, rr, ell, rotate, unary_union

BEER, FOAM, GREEN, LEAF, WOOD, COPPER, STEEL, RED, SKIN, HONEY, GLASS = '#f5b32e', '#fff8e8', '#7db445', '#4b7f34', '#c98f4e', '#c9743a', '#c9d2d9', '#cf3f2e', '#f0b58c', '#e8930f', '#dcecf2'

def krus(farve, skum):
    return L('M42 30C62 26 62 52 41 50', 10, k.INK) + L('M42 30C62 26 62 52 41 50', 4.4, GLASS) + F('M8 22H44L42 56C42 61 10 61 10 56Z', farve) + C('M14 30h5l1.5 24h-5Z', '#ffffff') + F(unary_union([ell(11, 20, 7.5), ell(20, 13, 9), ell(32, 13, 9), ell(42, 20, 7.5), rr(9, 17, 35, 10, 4), ell(33, 30, 4.5, 8)]), skum)

hjerte = F('M32 60C4 40 2 26 4 18C8 4 24 4 32 17C40 4 56 4 60 18C62 26 60 40 32 60Z', '#e0433f') + C('M12 24C12 14 18 11 24 13C18 16 16 20 16 27Z', '#f4a39d')
oel = krus(BEER, FOAM)
# Surt øl: grønligt med et utilfreds ansigt
surt = krus('#b9c24a', '#eef0c4') + C(unary_union([ell(20, 40, 2.8), ell(33, 40, 2.8)]), k.INK) + L('M20 52Q26.5 45 33 52', 3.2, k.INK)
tank = F(rr(16, 48, 8, 13, 2), STEEL) + F(rr(40, 48, 8, 13, 2), STEEL) + F(rr(28, 2, 8, 12, 2), COPPER) + F('M8 26C8 6 56 6 56 26V46C56 58 8 58 8 46Z', COPPER) + C('M14 27C14 18 20 14 26 13C21 18 20 24 20 30V47C17 47 14 46 14 43Z', '#f2b184') + F(ell(33, 35, 11), GLASS, 2.6) + C('M25 35Q33 30 41 35C41 46 25 46 25 35Z', BEER) + C(unary_union([ell(30, 38, 1.8), ell(36, 39, 2)]), '#fff0b0')
humle = L('M32 14C32 8 28 4 24 3', 4.4, k.INK) + F('M34 13C40 1 54 3 60 9C56 11 57 15 52 17C46 20 38 18 34 13Z', LEAF) + F(unary_union([ell(32, 50, 8, 11)]), GREEN) + F(ell(21, 41, 9, 11), '#8fc558') + F(ell(43, 41, 9, 11), '#8fc558') + F(ell(32, 37, 9, 12), GREEN) + F(ell(22, 25, 9, 10), '#8fc558') + F(ell(42, 25, 9, 10), '#8fc558') + F(ell(32, 20, 9, 11), GREEN)
skum = F(ell(32, 37, 21, 22), SKIN) + F(unary_union([ell(14, 22, 9), ell(25, 14, 11), ell(40, 14, 11), ell(51, 23, 9), ell(32, 24, 15, 8), ell(16, 32, 6, 9)]), FOAM) + C(unary_union([ell(25, 38, 3), ell(41, 38, 3)]), k.INK) + F(ell(33, 50, 5, 4.5), '#8a2f34', 2)
malt = F('M14 24C4 36 4 54 12 60H52C60 54 60 36 50 24Z', '#d9b583') + F('M12 22C16 4 48 4 52 22Z', '#e9b649') + F(rr(9, 18, 46, 9, 4), '#ecd0a4') + F('M32 55C23 49 23 39 32 31C41 39 41 49 32 55Z', '#e9b649', 2.4) + L('M32 36V52', 2.2, k.INK)
mester = F(ell(32, 30, 19, 18), SKIN) + F('M13 32C12 52 22 62 32 62C42 62 52 52 51 32C46 37 42 36 38 37C34 34 30 34 26 37C22 36 18 37 13 32Z', '#b5562e', 2.4) + F('M11 24C6 2 58 2 53 24C40 17 24 17 11 24Z', LEAF) + C(unary_union([ell(25, 30, 2.8), ell(39, 30, 2.8)]), k.INK) + F('M25 43Q32 48 39 43Q36 50 32 50Q28 50 25 43Z', '#8a2f34', 1.6)
kasse = F(rr(10, 8, 10, 26, 3), '#6b4020') + F(rr(27, 8, 10, 26, 3), LEAF) + F(rr(44, 8, 10, 26, 3), '#6b4020') + F(rr(4, 26, 56, 34, 4), '#d9a25e') + L('M6 43H58', 2.8, k.INK) + F(rr(23, 31, 18, 7, 3), '#5a3218', 2)

k.ICONS.clear()
k.ICONS.update({'❤': hjerte, '🍪': oel, '🔥': tank, '🍺': surt, '🎄': humle, '🎅': humle, '🎉': humle, '🥣': skum, '🍯': malt, '👵': mester, '🥫': kasse})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'bryggeri', 'ikoner.woff2'))
