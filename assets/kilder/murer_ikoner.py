"""Tegner ikonerne til temaet Murermester: assets/murer/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner,
så ❤ bliver en murske i guld og 🔥 en mørtelspand. Kør: python3 assets/kilder/murer_ikoner.py (kræver det samme som ikoner.py)
"""
import os
import ikoner as k
from ikoner import F, C, L, rr, ell, rotate, box

brick = '#b5482f'
house = (F(rr(42, 6, 8, 18, 1), brick, 2.2, 0) + F('M11 28H53V57H11Z', brick) + F('M3 32L16 11H48L61 32Z', '#cf5632') + F(box(27, 39, 37, 57), k.GREEN, 1.8, 0)
         + F(box(15.5, 38, 23, 47), k.WHITE, 1.6, 0) + F(box(41, 38, 48.5, 47), k.WHITE, 1.6, 0) + L('M19.2 38V47M44.8 38V47', 1.4))
trowel = F(rotate(rr(27.5, 1, 9, 23, 4), 0), k.WOOD, 2.4, 2) + F(box(30, 22, 34, 31), k.GREY, 1.8, 0) + F('M32 62C22 53 12 38 13 31C20 27 44 27 51 31C52 38 42 53 32 62Z', k.GOLD)
bucket = L('M11 24C12 0 52 0 53 24', 3.4) + F('M10 24H54L48 56C40 61 24 61 16 56Z', '#9aa2a6') + F('M12 24C14 12 24 17 28 10C36 7 40 15 47 14C51 17 53 21 52 24C42 30 22 30 12 24Z', '#f4ecdb', 2.2, 2) + L('M13 36C24 41 40 41 51 36', 2)
coffee = L('M24 3C20 7 27 10 23 15M36 3C32 7 39 10 35 15', 2.6, k.GREY) + F(rr(42, 26, 17, 20, 8).difference(rr(47, 31, 7, 10, 3)), k.BLUE, 2.2, 0) + F('M8 22H48L45 54C40 59 16 59 11 54Z', k.BLUE) + F(ell(28, 22, 20, 5.5), '#5a3216', 2.4, 0)
stop = F(rr(12, 24, 6, 36, 1), k.BROWN, 2, 0) + F(rr(46, 24, 6, 36, 1), k.BROWN, 2, 0) + F(rr(4, 14, 56, 17, 2), k.WHITE, 2.4, 0) + C('M8 31L18 14H29L19 31ZM30 31L40 14H51L41 31Z', k.RED) + F(rr(4, 39, 56, 10, 2), k.RED, 2.2, 0)
mester = (F(ell(32, 40, 20, 20), k.SKIN) + F('M12 42C12 66 52 66 52 42C46 50 40 47 32 48C24 47 18 50 12 42Z', k.WHITE, 2.2, 1.6) + F(ell(24, 36, 6), k.WHITE, 1.8, 0) + F(ell(40, 36, 6), k.WHITE, 1.8, 0)
          + C(ell(24, 36, 1.8).union(ell(40, 36, 1.8)), k.INK) + F('M9 27C10 6 54 6 55 27Z', '#efe4cd') + F(rr(6, 23, 52, 7, 3.5), '#d3c4a6', 2.2, 0))
tavle = F(rr(7, 9, 50, 48, 4), k.WOOD) + F(box(13, 15, 51, 51), k.CREAM, 1.8, 0) + L('M19 42H45M22 42V31H42V42M19 32L27 23H37L45 32', 2.4)
kort = F(rotate(rr(9, 13, 29, 42, 3), -12), k.CREAM, 2.4, 0) + F(rotate(rr(25, 9, 30, 44, 3), 9), '#8c3423', 2.4, 2.5) + F(ell(40, 31, 9), k.GOLD, 1.8, 0)

k.ICONS.clear()
k.ICONS.update({'❤': trowel, '🔥': bucket, '🍪': house, '🎄': house, '🎅': house, '🏠': house, '🥣': coffee, '🍯': stop, '👵': mester, '🥫': tavle, '🃏': kort})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'murer', 'ikoner.woff2'))
