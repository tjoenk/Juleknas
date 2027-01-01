"""Tegner ikonerne til temaet Diligencen: assets/west/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner,
så ❤ bliver en hestesko og 🔥 en diligence. Kør: python3 assets/kilder/west_ikoner.py (kræver det samme som ikoner.py)
"""
import math
import os
import ikoner as k
from ikoner import F, C, L, rr, ell, box, unary_union

RED, GOLD, LEATHER, DARK, SAND, CREAM, NIGHT = '#b93a2b', '#e0a82e', '#8f5630', '#54341f', '#e3bb7c', '#fdf3dc', '#33303d'
hul = [ell(x, y, 2) for x, y in ((11, 36), (13, 22), (23, 11), (41, 11), (51, 22), (53, 36))]
sko = F('M17 61C-5 40 -2 3 32 3C66 3 69 40 47 61L36 55C50 38 48 18 32 18C16 18 14 38 28 55Z', GOLD) + C('M9 42C2 24 12 8 26 7C14 14 9 26 14 46Z', '#fbe3a3') + C(unary_union(hul), k.INK)
hjul = lambda x, y, r: F(ell(x, y, r, r), GOLD, 2.6, 0) + C(ell(x, y, r - 4, r - 4), k.INK) + C(unary_union([box(x - r + 3, y - 1.3, x + r - 3, y + 1.3), box(x - 1.3, y - r + 3, x + 1.3, y + r - 3), ell(x, y, 3, 3)]), GOLD)
vogn = F(rr(10, 5, 18, 10, 2), LEATHER, 2.2, 0) + F('M4 17H52L60 30V36L54 48H9L4 36Z', RED) + F(box(2, 14, 56, 19), DARK, 2, 0) + F(box(9, 23, 19, 34), '#ffe9a8', 2, 0) + F(box(24, 23, 36, 46), '#d65a45', 2, 0) + C(box(26, 25, 34, 34), '#ffe9a8') + F(box(41, 23, 50, 34), '#ffe9a8', 2, 0) + hjul(17, 50, 11) + hjul(47, 51, 10)
horn = F('M4 26C4 14 22 12 30 20L52 10C58 8 62 14 62 24C62 34 58 42 52 40L30 32C24 40 6 42 4 26Z', GOLD) + C('M12 26C13 20 22 20 24 26C22 32 13 32 12 26Z', k.INK) + C('M34 22L52 14C55 13 57 15 58 18L36 26Z', '#fbe3a3') + F('M20 36L28 34L32 58L24 54L16 59Z', RED, 2.4)
hat = F('M17 40C14 20 17 8 25 9Q32 15 39 9C47 8 50 20 47 40Z', '#c98a4a') + F('M16 32Q32 38 48 32L49 41Q32 47 15 41Z', RED, 2.2, 0) + F('M1 34C8 44 20 46 32 46C44 46 56 44 63 34C62 50 48 54 32 54C16 54 2 50 1 34Z', '#c98a4a') + C('M22 28C21 18 22 14 26 14C25 20 25 24 26 29Z', '#ecc08a')
lasso = F(ell(32, 22, 29, 18), '#dcb77a') + C(ell(32, 22, 21, 11), k.INK) + C(ell(32, 22, 19, 9), CREAM) + L('M38 38C26 46 50 50 34 60', 8, k.INK) + L('M38 38C26 46 50 50 34 60', 4, '#dcb77a') + F(rr(31, 34, 14, 9, 3), LEATHER, 2.2, 0)
storm = F(ell(32, 12, 28, 9), SAND) + F(ell(36, 27, 22, 8), '#d6a55f') + F(ell(31, 40, 16, 7), SAND) + F(ell(35, 51, 10, 6), '#d6a55f') + L('M16 13Q30 19 46 12M24 28Q36 33 48 27', 2.6, '#a8763c')
sherif = F(ell(32, 38, 17, 18), k.SKIN, 2.4, 0) + C(unary_union([ell(25, 35, 2.3), ell(39, 35, 2.3)]), k.INK) + F('M32 42C26 39 17 42 15 52C22 53 28 52 32 47C36 52 42 53 49 52C47 42 38 39 32 42Z', '#8a5a33', 2.2, 0) + F('M18 22C16 8 20 1 26 2Q32 7 38 2C44 1 48 8 46 22Z', '#c99a5c') + F('M2 18C10 26 20 27 32 27C44 27 54 26 62 18C60 31 46 33 32 33C18 33 4 31 2 18Z', '#c99a5c')
kiste = F('M5 30C4 14 10 8 32 8C54 8 60 14 59 30Z', LEATHER) + F(rr(4, 28, 56, 30, 3), '#a8683a') + F(box(12, 10, 19, 58), GOLD, 2, 0) + F(box(45, 10, 52, 58), GOLD, 2, 0) + F(rr(25, 24, 14, 16, 2), GOLD, 2.2, 0) + C(ell(32, 32, 2.6), k.INK)

k.ICONS.clear()
k.ICONS.update({'❤': sko, '🔥': vogn, '🍪': horn, '📯': horn, '🎄': hat, '🎅': hat, '🤠': hat, '🥣': lasso, '🍯': storm, '👵': sherif, '🥫': kiste})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'west', 'ikoner.woff2'))
