"""Tegner ikonerne til temaet Pizzeria: assets/pizza/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner,
så ❤ bliver et pizzastykke og 🔥 en stenovn. Kør: python3 assets/kilder/pizza_ikoner.py (kræver det samme som ikoner.py)
"""
import math, os
import ikoner as k
from ikoner import F, C, L, rr, ell, box, unary_union

SAUCE, CHEESE, CRUST, BRICK, GREEN = '#c8402a', '#f5cf6b', '#dba054', '#b5532f', '#2f7a46'
stykke = F('M9 17Q32 6 55 17L35 59C33 62 31 62 29 59Z', CHEESE) + F('M5 19C4 11 9 8 14 7Q32 -1 50 7C55 8 60 11 59 19C56 22 52 20 50 18Q32 10 14 18C12 20 8 22 5 19Z', CRUST) + C(unary_union([ell(25, 26, 5), ell(40, 29, 5), ell(32, 44, 4.4)]), SAUCE) + C(ell(33, 20, 3, 2), GREEN)
ovn = (F('M5 53V34C5 14 18 7 32 7C46 7 59 14 59 34V53Z', BRICK) + L('M10 22H54M6 33H16M48 33H58M6 43H14M50 43H58M22 9V21M42 9V21M32 8V14', 1.8, '#e9d8b8') + F('M17 53V39C17 23 47 23 47 39V53Z', '#2a1a16', 2.2, 0)
       + C('M22 53C18 45 24 42 24 36C28 39 29 41 30 44C31 39 32 35 35 31C36 37 40 38 40 43C43 46 43 50 41 53Z', '#e5742a') + C('M28 53C26 49 29 47 30 46C31 47 32 48 33 46C36 48 37 51 35 53Z', '#ffd257') + F(rr(2, 52, 60, 8, 2), k.GREY if hasattr(k, 'GREY') else '#a9a9ae', 2.2, 0))
pizza = F(ell(32, 32, 28), CRUST) + C(ell(32, 32, 22), SAUCE) + C(ell(32, 32, 20), CHEESE) + C(unary_union([ell(32 + 12 * math.cos(a), 32 + 12 * math.sin(a), 4.2) for a in (.3, 1.6, 2.9, 4.2, 5.4)]), SAUCE) + C(unary_union([ell(33, 32, 4, 2.4), ell(24, 24, 2.4, 3.6)]), GREEN)
ananas = (F('M32 24C24 20 18 12 16 5C23 6 27 9 29 13C29 8 30 4 32 1C34 4 35 8 35 13C37 9 41 6 48 5C46 12 40 20 32 24Z', '#4f8f3c', 2.2, 0) + F(ell(32, 41, 16, 20), '#f2b92f') + L('M19 32L41 57M28 23L47 46M45 32L23 57M36 23L17 46', 1.8, '#9c6a14'))
dej = F('M5 21C4 8 20 5 32 8C44 4 61 8 59 23C58 30 54 31 53 36C53 44 46 45 45 37C44 32 39 32 38 37C39 46 38 58 32 58C25 58 26 47 26 38C25 32 20 32 19 37C18 48 10 47 11 37C10 31 6 29 5 21Z', '#f3dfb6') + C('M11 20C12 12 20 11 27 13C20 15 17 19 16 24C13 25 11 24 11 20Z', k.WHITE)
nonna = (F(ell(32, 10, 8), '#d5d2cc', 2.2, 0) + F('M11 38C6 20 18 13 32 13C46 13 58 20 53 38Z', '#d5d2cc') + F(ell(32, 37, 17, 18), k.SKIN, 2.2, 0) + C('M14 31C16 18 48 18 50 31C42 24 38 23 32 23C26 23 22 24 14 31Z', '#d5d2cc')
         + F(ell(24, 36, 5.6), k.WHITE, 2, 0) + F(ell(40, 36, 5.6), k.WHITE, 2, 0) + C(unary_union([ell(24, 37, 2), ell(40, 37, 2)]), k.INK) + L('M25 47Q32 52 39 47', 2.4))
bakke = F('M10 12H54L60 42H4Z', '#e6cfa4') + F(rr(4, 42, 56, 13, 2), '#c9a873') + C('M22 20Q32 15 42 20L33 37H31Z', SAUCE)
fest = F('M20 22L43 45L8 59C6 59 5 58 5 56Z', k.GOLD) + C('M15 36L30 50L24 53L12 42Z', SAUCE) + L('M34 24Q34 14 42 8M42 32Q50 30 56 34M38 28L50 16', 3, SAUCE) + C(unary_union([ell(24, 9, 3), ell(54, 24, 3), ell(54, 46, 3)]), GREEN) + C(unary_union([ell(52, 8, 3), ell(33, 7, 2.4), ell(46, 52, 2.6)]), k.GOLD)

k.ICONS.clear()
k.ICONS.update({'❤': stykke, '🔥': ovn, '🍪': pizza, '🍕': pizza, '🎄': stykke, '🎅': fest, '🎉': fest, '🥣': ananas, '🍍': ananas, '🍯': dej, '👵': nonna, '🥫': bakke})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'pizza', 'ikoner.woff2'))
