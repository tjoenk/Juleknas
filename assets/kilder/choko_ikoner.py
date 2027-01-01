"""Tegner ikonerne til temaet Chokoladeriet: assets/choko/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner,
så ❤ bliver et chokoladehjerte og 🔥 et køleskab. Kør: python3 assets/kilder/choko_ikoner.py (kræver det samme som ikoner.py)
"""
import os
import ikoner as k
from ikoner import F, C, L, rr, ell, box, unary_union

CHOC, PINK, MINT, ICE, MARZIPAN, CARAMEL, RED = '#6b3d24', '#e88aa6', '#a9dacb', '#cfeaf4', '#eed9a6', '#dd962f', '#cf3f4c'
hjerte = F('M32 60C2 40 0 22 6 13C14 2 27 6 32 17C37 6 50 2 58 13C64 22 62 40 32 60Z', CHOC) + C('M11 29C8 20 12 12 20 11C15 17 14 23 16 31Z', '#a87450') + L('M14 36Q22 46 32 37T50 32', 3.4, PINK)
koel = (F(rr(11, 2, 42, 56, 7), MINT) + F(box(16, 57, 23, 62), k.INK, .4, 0) + F(box(41, 57, 48, 62), k.INK, .4, 0) + F(rr(16, 9, 32, 43, 3), ICE, 2.2, 0) + L('M17 24H47M17 38H47', 2.4, '#5ba3c9')
        + C('M19 23C17 12 30 12 28 23ZM34 23C33 15 45 15 44 23ZM20 37C19 29 30 29 29 37ZM35 37C34 27 46 27 44 37ZM19 51C17 40 30 40 28 51ZM34 51C33 43 45 43 44 51Z', CHOC) + L('M52 24V37', 4.4, k.INK))
bolle = F(ell(32, 54, 27, 6), MARZIPAN, 2.4, 0) + F('M8 53C2 24 15 4 32 4C49 4 62 24 56 53C44 59 20 59 8 53Z', CHOC) + C('M14 42C11 26 17 13 25 10C20 20 18 30 20 43Z', '#a87450') + L('M30 14L36 17M41 20L45 25M27 24L33 22M38 31L44 30M28 34L32 39M42 41L46 38M34 46L39 47', 3.2, k.WHITE)
aeg = F('M32 3C48 3 57 26 57 40C57 53 46 61 32 61C18 61 7 53 7 40C7 26 16 3 32 3Z', CHOC) + C('M11 25Q18 19 25 25T39 25T53 25L55 33Q46 27 39 33T25 33T9 33Z', PINK) + C('M9 43H55C55 47 53 50 51 52H13C11 50 9 47 9 43Z', MINT) + C(unary_union([ell(18, 47.5, 2.3), ell(32, 47.5, 2.3), ell(46, 47.5, 2.3), ell(32, 15, 2.4)]), '#f5cf5c')
chili = F('M34 18C48 14 58 24 54 36C49 52 30 62 8 60C22 52 24 44 25 34C26 26 27 20 34 18Z', '#e02f2f') + C('M37 23C44 21 50 26 49 33C46 43 36 50 26 54C34 46 34 38 34 30C34 26 35 24 37 23Z', '#f58a7a') + F('M29 21C32 12 39 11 41 3L48 6C47 12 51 16 55 23C47 18 36 18 29 21Z', '#5d9a4a', 2.2, 0)
karamel = F('M6 18C6 6 58 6 58 18C59 28 54 30 52 36C52 45 44 45 43 37C42 32 37 32 36 38C37 48 37 60 30 60C23 60 24 48 24 39C23 32 18 32 17 38C16 48 8 46 9 37C9 30 5 28 6 18Z', CARAMEL) + C('M12 18C14 12 24 11 32 12C24 14 18 17 17 23C14 24 12 22 12 18Z', '#ffe0a0')
konditor = (F(ell(32, 40, 18, 18), k.SKIN, 2.4, 0) + C(unary_union([ell(25, 40, 2.3), ell(39, 40, 2.3)]), k.INK) + C('M24 47Q32 50 40 47Q38 55 32 55Q26 55 24 47Z', '#8a3a34') + F('M14 32C0 26 4 10 17 12C21 0 43 0 47 12C60 10 64 26 50 32Z', k.WHITE) + F('M14 33V24Q32 29 50 24V33Q32 38 14 33Z', k.WHITE, 2.2, 0))
aeske = F(rr(7, 24, 50, 35, 3), PINK) + F(rr(3, 15, 58, 12, 3), '#f2aabf', 2.4) + F(box(27, 15, 37, 59), RED, 2, 0) + F('M32 15C26 2 10 2 12 9C13 15 24 16 32 15ZM32 15C38 2 54 2 52 9C51 15 40 16 32 15Z', RED, 2.2, 0)

k.ICONS.clear()
k.ICONS.update({'❤': hjerte, '🔥': koel, '🍪': bolle, '🍫': bolle, '🎄': aeg, '🎅': aeg, '🐣': aeg, '🥣': chili, '🌶': chili, '🍯': karamel, '👵': konditor, '🥫': aeske})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'choko', 'ikoner.woff2'))
