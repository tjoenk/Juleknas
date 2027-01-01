"""Tegner ikonerne til temaet Køkkenhaven: assets/have/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner,
så ❤ bliver en roset og 🔥 en spire i en potte. Kør: python3 assets/kilder/have_ikoner.py (kræver det samme som ikoner.py)
"""
import os
import ikoner as k
from ikoner import F, C, L, rr, ell, rotate, box, unary_union

LEAF, ORANGE = '#5f9a45', '#e5832c'
roset = (F('M22 38L15 61L24 56L30 62L33 42Z', '#b5382c', 2, 0) + F('M42 38L49 61L40 56L34 62L31 42Z', '#b5382c', 2, 0) + F(unary_union([ell(32, 11.5, 7, 9).buffer(0)] + [rotate(ell(32, 11.5, 7, 9), a, origin=(32, 25)) for a in range(45, 360, 45)]), k.RED, 2.4, 2)
         + F(ell(32, 25, 11.5), k.GOLD, 2.2, 0))
spire = F('M32 30C18 30 8 21 9 9C23 8 32 16 32 30Z', '#8cc063', 2.4, 1.6) + F('M32 30C32 15 42 5 56 6C57 20 47 30 32 30Z', LEAF, 2.4, 1.6) + L('M32 28V42', 3.4) + F('M16 40H48L44 60H20Z', '#cf6a3c', 2.4, 2) + F(rr(12, 36, 40, 9, 2), '#cf6a3c', 2.4, 0)
gulerod = F('M30 22C18 18 16 8 20 3C28 6 32 12 32 20C32 10 36 4 44 3C48 11 44 19 34 22Z', LEAF, 2.4, 2) + F('M18 24C22 18 42 18 46 24C48 36 38 54 32 62C26 54 16 36 18 24Z', ORANGE) + L('M44 30H36M20 36H28M40 43H34', 2)
solsikke = F(unary_union([rotate(ell(32, 11, 6.4, 10), a, origin=(32, 31)) for a in range(0, 360, 36)]), k.YELLOW, 2.4, 2) + F(ell(32, 31, 11), '#6b4326', 2.2, 0) + C(unary_union([ell(x, y, 1.5) for x, y in [(28, 28), (35, 27), (32, 32), (27, 34), (37, 34)]]), '#a87a47')
krus = F(rr(42, 24, 16, 24, 8).difference(rr(46.5, 29, 7, 14, 3.5)), k.GOLD, 2.2, 0) + F('M12 20H46L43 60H15Z', k.GOLD) + F('M10 22C6 14 14 8 20 11C23 4 34 4 37 10C45 7 52 14 47 21C43 27 38 20 33 26C28 30 24 23 19 26C15 27 11 26 10 22Z', k.WHITE, 2.4, 1.6) + L('M22 34V52M29 34V52M36 34V52', 2)
toerke = F('M32 4C43 20 50 29 50 40C50 52 42 60 32 60C22 60 14 52 14 40C14 29 21 20 32 4Z', '#8fb5c9') + L('M10 56L54 12', 8) + L('M10 56L54 12', 4, k.RED)
havemor = (F(ell(32, 41, 18, 19), k.SKIN) + F(ell(24.5, 40, 6), k.WHITE, 1.8, 0) + F(ell(39.5, 40, 6), k.WHITE, 1.8, 0) + C(ell(24.5, 40, 1.8).union(ell(39.5, 40, 1.8)), k.INK) + L('M25 51Q32 56 39 51', 2.2)
           + F('M15 27C15 4 49 4 49 27Z', '#e9c46f') + F(ell(32, 28, 29, 5.5), '#e9c46f', 2.4, 0) + L('M16 22Q32 27 48 22', 3.4, k.RED))
kurv = L('M12 32C14 2 50 2 52 32', 6) + L('M12 32C14 2 50 2 52 32', 2.4, '#c9945a') + F('M8 32H56L50 58H14Z', '#c9945a') + L('M20 34L23 57M32 34V57M44 34L41 57M12 44H52', 2) + F(rr(5, 27, 54, 8, 3), '#c9945a', 2.4, 0)

k.ICONS.clear()
k.ICONS.update({'❤': roset, '🔥': spire, '🍪': gulerod, '🥕': gulerod, '🎄': solsikke, '🎅': solsikke, '🌻': solsikke, '🥣': krus, '🍯': toerke, '👵': havemor, '🥫': kurv})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'have', 'ikoner.woff2'))
