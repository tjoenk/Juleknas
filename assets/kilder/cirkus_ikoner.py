"""Tegner ikonerne til temaet Cirkus: assets/cirkus/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner.
Kør: python3 assets/kilder/cirkus_ikoner.py (kræver det samme som ikoner.py)
"""
import os
import ikoner as k
from ikoner import F, C, L, rr, ell, rotate, unary_union

RED, BLUE, YELLOW, TEAL, PINK, NIGHT, CREAM, GOLD, WHITE, SKIN, OAK, GREY = '#cf3a3f', '#3f86c4', '#fbce4a', '#3aa78f', '#ef8fb5', '#2c2f55', '#f8ebcf', '#dda43c', '#fffaf0', '#f0b58c', '#d8a765', '#c9ced8'

hjerte = F('M32 60C4 40 2 26 4 18C8 4 24 4 32 17C40 4 56 4 60 18C62 26 60 40 32 60Z', '#e0433f') + C('M12 24C12 14 18 11 24 13C18 16 16 20 16 27Z', '#f4a39d')
stj = 'M32 {0}L36 {1}L45 {1}L38 {2}L41 {3}L32 {4}L23 {3}L26 {2}L19 {1}L28 {1}Z'
telt = L('M32 16V3', 3, k.INK) + F('M32 3L45 7L32 12Z', BLUE, 2.4) + F('M7 34H57L54 60H10Z', CREAM) + C(unary_union([rr(13, 37, 6, 22, 0), rr(45, 37, 6, 22, 0)]), RED) + F('M24 60C25 46 29 40 32 36C35 40 39 46 40 60Z', NIGHT, 2.4) + F('M32 14C25 25 14 31 3 34V39H61V34C50 31 39 25 32 14Z', RED) + C('M32 18C29 26 25 32 20 37H28C31 31 32 25 32 18C32 25 33 31 36 37H44C39 32 35 26 32 18Z', CREAM)
pibe = F('M6 26C2 27 2 37 6 38L20 41V23Z', GOLD) + F('M19 23L48 8V56L19 41Z', RED) + F(ell(48, 32, 6, 24), CREAM, 2.6) + C(ell(49, 32, 2.6, 13), NIGHT) + F('M22 43L27 60H37L31 47Z', NIGHT, 2.6)
bold = F(ell(32, 32, 27), TEAL) + C(stj.format(13, 27, 35, 46, 39), YELLOW) + C('M10 30C11 20 17 14 23 12C17 18 15 24 15 31Z', '#a8dfd0')
kage = F('M7 34H57L51 56C50 60 14 60 13 56Z', GREY) + F('M5 34C2 22 14 20 18 22C18 10 30 11 32 16C36 6 48 12 46 21C54 19 62 24 59 34C54 40 48 34 44 37C38 41 36 34 31 37C25 41 22 34 18 37C13 41 8 39 5 34Z', WHITE) + F(ell(36, 9, 5.5), RED, 2.4)
vat = F('M28 36L31 62H33L36 36Z', CREAM, 2.6) + F('M14 38C2 34 4 18 14 16C12 2 26 -1 32 5C39 -1 53 3 50 16C60 19 60 34 50 38C42 44 22 44 14 38Z', PINK) + C('M12 29C10 22 14 19 18 19C15 23 15 27 17 32Z', '#f9cfdd')
dirr = F(ell(32, 42, 17), SKIN) + C(unary_union([ell(26, 40, 2.6), ell(38, 40, 2.6)]), k.INK) + C('M32 47C26 42 19 44 17 48C21 54 28 53 32 50C36 53 43 54 47 48C45 44 38 42 32 47Z', '#5a3a28') + F('M17 28L14 3H50L47 28Z', NIGHT) + C('M16 20H48L47 27H17Z', RED) + F('M6 26C20 33 44 33 58 26C60 34 46 37 32 37C18 37 4 34 6 26Z', NIGHT)
kuf = L('M24 16V9H40V16', 7, k.INK) + L('M24 16V9H40V16', 2.4, OAK) + F(rr(5, 16, 54, 42, 5), '#8a5a34') + C(unary_union([rr(14, 18, 6, 38, 0), rr(44, 18, 6, 38, 0)]), GOLD) + C(stj.format(24, 34, 40, 49, 44), YELLOW)

k.ICONS.clear()
k.ICONS.update({'❤': hjerte, '🍪': telt, '🔥': pibe, '🎪': telt, '🎄': bold, '🎅': bold, '🎉': bold, '🥣': kage, '🍯': vat, '👵': dirr, '🥫': kuf})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'cirkus', 'ikoner.woff2'))
