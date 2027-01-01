"""Tegner ikonerne til temaet Skibsreder: assets/skib/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner,
så ❤ bliver en guldmønt med anker og 🔥 et skib. Kør: python3 assets/kilder/skib_ikoner.py (kræver det samme som ikoner.py)
"""
import os
import ikoner as k
from ikoner import F, C, L, rr, ell, box, unary_union

NAVY, SEA, RED, SAIL, DARKGOLD = '#24456b', '#4f9ec4', '#c9412f', '#f8ecd0', '#96601a'
boelge = lambda y: F(f'M2 {y}Q8 {y - 6} 14 {y}Q20 {y + 6} 26 {y}Q32 {y - 6} 38 {y}Q44 {y + 6} 50 {y}Q56 {y - 6} 62 {y}V61H2Z', SEA, 2.2, 0)
ankerform = 'M29 24H35V47C41 46 45 42 46 37L42 39L48 29L53 40L50 39C48 48 41 54 32 56C23 54 16 48 14 39L11 40L16 29L22 39L18 37C19 42 23 46 29 47Z'
moent = F(ell(32, 32, 28), k.GOLD) + C(ell(32, 32, 22), '#fbe3a3') + C(unary_union([ell(32, 17, 5).difference(ell(32, 17, 2.2))]), DARKGOLD) + C('M30 21H34V27H40V31H34V43C38 42 41 40 42 36L39 37L44 30L48 38L45 37C43 44 38 47 32 49C26 47 21 44 19 37L16 38L20 30L25 37L22 36C23 40 26 42 30 43V31H24V27H30Z', DARKGOLD)
anker = F(ell(32, 11, 8).difference(ell(32, 11, 3)), k.GOLD, 2.2, 0) + F(rr(20, 20, 24, 7, 3), k.GOLD, 2.2, 0) + F(ankerform, k.GOLD, 2.4, 0)
skib = L('M31 6V46', 4, k.WOOD) + F('M34 7C50 13 54 28 52 40H34Z', SAIL, 2.4) + F('M28 11C20 20 14 32 12 40H28Z', RED, 2.4) + F('M6 43H58C56 52 50 57 42 57H22C14 57 8 52 6 43Z', '#a8683a', 2.4) + boelge(54)
kompas = F(ell(32, 32, 28), k.GOLD) + F(ell(32, 32, 21), SAIL, 2, 0) + C('M32 13L37 32H27Z', RED) + C('M32 51L37 32H27Z', NAVY) + C(ell(32, 32, 3), k.INK) + L('M50 20C47 13 41 9 33 9', 3.4, RED)
skilt = F(box(29, 36, 35, 62), k.WOOD, 2, 0) + F(rr(4, 8, 56, 32, 4), k.WHITE) + C(unary_union([box(12, 15, 16, 32), box(21, 15, 25, 32), box(30, 15, 34, 32), box(39, 15, 43, 32), box(48, 15, 52, 32)]), RED)
kaptajn = (F('M12 32C6 52 20 61 32 61C44 61 58 52 52 32Z', k.WHITE, 2.4) + F(ell(32, 34, 17, 16), k.SKIN, 2.2, 0) + C(unary_union([ell(25, 33, 2.4), ell(39, 33, 2.4)]), k.INK) + F('M15 36C15 54 24 58 32 58C40 58 49 54 49 36C46 42 42 44 38 43Q32 39 26 43C22 44 18 42 15 36Z', k.WHITE, 1.6, 0) + C('M26 48Q32 45 38 48Q36 53 32 53Q28 53 26 48Z', '#8a3a34')
           + F('M9 24C4 8 18 3 32 3C46 3 60 8 55 24C42 18 22 18 9 24Z', k.WHITE, 2.4) + C('M12 23C22 16 42 16 52 23V18C42 12 22 12 12 18Z', NAVY) + C('M13 24C22 30 42 30 51 24C42 19 22 19 13 24Z', k.INK) + C(ell(32, 11, 3.4), k.GOLD))
kiste = F('M6 30C6 10 58 10 58 30Z', '#a8683a') + F(rr(6, 29, 52, 27, 2), '#8f5630') + F(box(6, 27, 58, 33), k.GOLD, 2, 0) + F(rr(26, 26, 12, 14, 2), k.GOLD, 2.2, 0) + C(ell(32, 32, 2), k.INK) + L('M15 34V55M49 34V55', 2.2)

k.ICONS.clear()
k.ICONS.update({'❤': moent, '🔥': skib, '🍪': anker, '⚓': anker, '🎄': anker, '🎅': anker, '🥣': kompas, '🍯': skilt, '👵': kaptajn, '🥫': kiste})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'skib', 'ikoner.woff2'))
