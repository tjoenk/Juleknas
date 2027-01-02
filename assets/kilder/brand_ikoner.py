"""Tegner ikonerne til temaet Brandmand: assets/brand/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner.
Kør: python3 assets/kilder/brand_ikoner.py (kræver det samme som ikoner.py)
"""
import os
import ikoner as k
from ikoner import F, C, L, rr, ell, rotate, unary_union

RED, DRED, STEEL, GREY, DGREY, BLUE, ICE, YELLOW, GOLD, ORANGE, SKIN, WHITE = '#cf3b30', '#8f241d', '#cdd6dc', '#949da6', '#3f464e', '#4a9ad4', '#c9e8f4', '#fbc93f', '#dda43c', '#f0812c', '#f0b58c', '#fffaf0'

hjerte = F('M32 60C4 40 2 26 4 18C8 4 24 4 32 17C40 4 56 4 60 18C62 26 60 40 32 60Z', '#e0433f') + C('M12 24C12 14 18 11 24 13C18 16 16 20 16 27Z', '#f4a39d')
bil = F(rr(3, 11, 38, 7, 2), STEEL, 2.6) + C(unary_union([rr(10 + i * 8, 13, 2.5, 3, 0) for i in range(4)]), k.INK) + F('M3 21H38V15H50C56 15 58 20 60 30L62 38V48H3Z', RED) + F('M42 20H49C53 20 54 24 55 31H42Z', ICE, 2.4) + F(rr(8, 26, 24, 10, 1), STEEL, 2.4) + C(rr(5, 40, 54, 4, 0), WHITE) + F(ell(17, 49, 8), DGREY) + F(ell(47, 49, 8), DGREY) + C(unary_union([ell(17, 49, 3), ell(47, 49, 3)]), STEEL) + F(rr(42, 9, 9, 6, 2), BLUE, 2.4)
ild = F('M32 61C12 61 5 46 9 31C12 23 18 20 17 10C24 13 26 18 26 24C28 14 32 9 39 2C40 12 45 17 48 24C50 21 51 18 51 14C59 25 62 37 58 46C54 57 44 61 32 61Z', ORANGE) + C('M32 57C18 57 14 46 18 37C20 32 24 31 24 26C29 28 30 32 30 35C33 29 35 25 37 20C39 27 44 31 46 37C50 48 44 57 32 57Z', YELLOW) + C('M32 55C25 55 23 49 27 42C29 39 31 38 32 34C36 39 40 43 39 48C38 53 36 55 32 55Z', '#fff2b0')
slukker = L('M33 11C48 6 54 20 51 34', 5, DGREY) + F('M46 33H55L58 45H43Z', DGREY, 2.6) + F(rr(23, 8, 10, 9, 2), GREY, 2.6) + F('M23 9L10 4L9 10L23 15Z', DGREY, 2.4) + F('M12 30C12 12 44 12 44 30V56C44 61 12 61 12 56Z', RED) + F(rr(16, 32, 24, 16, 2), WHITE, 2.4) + C('M28 34C32 38 34 40 33 43C32 47 24 47 23 43C23 40 26 38 28 34Z', ORANGE)
hjelm = F('M10 42C8 4 56 4 54 42Z', RED) + F('M28 9C27 2 37 2 36 9V42H28Z', DRED, 2.4) + F('M2 42C14 35 50 35 62 42C58 53 48 49 32 49C16 49 6 53 2 42Z', '#b8342a') + F('M32 16L43 20V29C43 36 37 39 32 42C27 39 21 36 21 29V20Z', GOLD, 2.6) + C('M32 22C36 27 37 29 37 32C37 37 27 37 27 32C27 29 29 27 32 22Z', RED)
vind = L('M5 24H36C48 24 48 8 37 9C31 10 31 16 35 17M3 35H48C61 35 61 52 50 51C43 50 43 43 48 42M11 46H29C39 46 39 59 30 58C25 57 25 52 29 51', 8, k.INK) + L('M5 24H36C48 24 48 8 37 9C31 10 31 16 35 17M3 35H48C61 35 61 52 50 51C43 50 43 43 48 42M11 46H29C39 46 39 59 30 58C25 57 25 52 29 51', 3.6, BLUE)
knude = L('M4 50C18 62 38 56 42 38C45 22 30 14 23 24C17 34 30 44 44 40C56 36 60 22 56 10', 14, k.INK) + L('M4 50C18 62 38 56 42 38C45 22 30 14 23 24C17 34 30 44 44 40C56 36 60 22 56 10', 8, YELLOW) + F(rotate(rr(49, 3, 13, 9, 2), -8, origin=(55, 8)), RED, 2.6)
mester = F(ell(32, 42, 19), SKIN) + C(unary_union([ell(25, 38, 3), ell(39, 38, 3)]), k.INK) + F('M32 47C26 41 18 43 15 50C22 54 28 53 32 50C36 53 42 54 49 50C46 43 38 41 32 47Z', '#f2efe6', 2.4) + F('M12 28C10 -2 54 -2 52 28Z', WHITE) + F('M4 28C14 22 50 22 60 28C56 36 46 33 32 33C18 33 8 36 4 28Z', WHITE) + F('M32 8L40 11V18C40 23 36 25 32 27C28 25 24 23 24 18V11Z', RED, 2.4)
log = F(rr(10, 5, 44, 54, 4), DRED) + C(rr(13, 8, 7, 48, 2), '#5e1713') + C('M37 16C42 23 48 28 46 37C44 46 30 46 28 37C27 31 33 26 37 16Z', YELLOW)

k.ICONS.clear()
k.ICONS.update({'❤': hjerte, '🍪': bil, '🔥': ild, '🧯': slukker, '🎄': hjelm, '🎅': hjelm, '🎉': hjelm, '🥣': vind, '🍯': knude, '👵': mester, '🥫': log})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'brand', 'ikoner.woff2'))
