"""Tegner ikonerne til temaet Heksegryden: assets/heks/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner,
så ❤ bliver et græskar og 🔥 en heksegryde. Kør: python3 assets/kilder/heks_ikoner.py (kræver det samme som ikoner.py)
"""
import os
import ikoner as k
from ikoner import F, C, L, rr, ell, rotate, box, unary_union

ORANGE, IRON, SLIME, PURPLE, GLOW = '#e5832c', '#3d3c47', '#8cc63f', '#6d4596', '#ffe27a'
graeskar = (F('M29 18C28 11 24 8 25 4L33 3C33 8 37 12 37 18Z', '#6f8a3c', 2.2, 0) + F(ell(15, 38, 12, 18), '#cf7020', 2.4, 2) + F(ell(49, 38, 12, 18), '#cf7020', 2.4, 2) + F(ell(32, 38, 17, 21), ORANGE, 2.4, 2)
            + C('M14 35L21 26L27 35ZM50 35L43 26L37 35ZM12 42C20 46 44 46 52 42C48 54 40 56 32 56C24 56 16 54 12 42Z', k.INK) + C('M17 34L21 29L25 34ZM47 34L43 29L39 34ZM15 45C23 48 41 48 49 45C45 52 39 54 32 54C25 54 19 52 15 45Z', GLOW))
gryde = (F('M17 50L11 61H19L25 54ZM47 50L53 61H45L39 54Z', IRON, 2, 0) + F('M9 27C2 44 12 57 32 57C52 57 62 44 55 27Z', IRON) + F(ell(32, 26, 26, 7), SLIME, 2.6, 0)
         + F(ell(22, 20, 5), '#b4e070', 1.8, 0) + F(ell(36, 15, 7), '#b4e070', 1.8, 0) + F(ell(27, 6, 3.5), '#b4e070', 1.6, 0) + F(ell(46, 22, 3.6), '#b4e070', 1.6, 0))
flaske = F('M25 13H39V26C52 31 58 40 54 50C51 59 42 61 32 61C22 61 13 59 10 50C6 40 12 31 25 26Z', '#dcecec') + C('M11 42C20 37 30 46 53 41C55 52 47 58 32 58C17 58 9 52 11 42Z', '#b763c9') + C(unary_union([ell(24, 50, 2.6), ell(38, 48, 3.2)]), '#e9c2f0') + F(rr(21, 11, 22, 6, 2), '#c9d6d8', 2, 0) + F(box(26, 3, 38, 12), k.WOOD, 2, 0)
spejl = F('M22 50L17 61H47L42 50Z', k.GOLD, 2.2, 0) + F(ell(32, 29, 22, 26), k.GOLD) + F(ell(32, 29, 15.5, 19.5), '#bcd9e6', 2, 0) + C('M22 24C24 16 30 13 34 13L24 36C22 32 21 28 22 24Z', k.WHITE)
vaev = L('M32 4V60M4 32H60M12 12L52 52M52 12L12 52', 2.4, '#6c6979') + L('M32 12Q36 21 46 18Q43 28 52 32Q43 36 46 46Q36 43 32 52Q28 43 18 46Q21 36 12 32Q21 28 18 18Q28 21 32 12M32 21Q34 26 39 25Q38 30 43 32Q38 34 39 39Q34 38 32 43Q30 38 25 39Q26 34 21 32Q26 30 25 25Q30 26 32 21', 2.2, '#6c6979') + F(ell(40, 39, 6, 7), k.INK, .6, 0) + C(unary_union([ell(38, 41, 1.3), ell(42, 41, 1.3)]), k.WHITE)
kat = (F('M12 30L10 8L25 18H39L54 8L52 30C56 48 46 59 32 59C18 59 8 48 12 30Z', '#2b2831') + F(ell(22, 36, 6.4, 7), '#f4d35e', 1.4, 0) + F(ell(42, 36, 6.4, 7), '#f4d35e', 1.4, 0) + C(ell(22, 36, 1.8, 5.5).union(ell(42, 36, 1.8, 5.5)), k.INK)
       + C('M28 45H36L32 49Z', '#e88aa0') + L('M4 44L16 46M5 53L17 50M60 44L48 46M59 53L47 50', 1.8, '#8a8596'))
kiste = F('M6 30C6 10 58 10 58 30Z', '#a8763c') + F(rr(6, 29, 52, 27, 2), '#8f5a2c') + F(box(6, 27, 58, 33), k.GOLD, 2, 0) + F(rr(26, 26, 12, 14, 2), k.GOLD, 2.2, 0) + C(ell(32, 32, 2), k.INK) + L('M15 34V55M49 34V55', 2.2)

k.ICONS.clear()
k.ICONS.update({'❤': graeskar, '🔥': gryde, '🍪': flaske, '🧪': flaske, '🎄': graeskar, '🎅': graeskar, '🎃': graeskar, '🥣': spejl, '🍯': vaev, '👵': kat, '🥫': kiste})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'heks', 'ikoner.woff2'))
