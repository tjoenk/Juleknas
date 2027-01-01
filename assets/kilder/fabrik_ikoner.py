"""Tegner ikonerne til temaet Fabrik: assets/fabrik/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner,
så ❤ bliver en guldmønt og 🔥 en lastbil. Kør: python3 assets/kilder/fabrik_ikoner.py (kræver det samme som ikoner.py)
"""
import os
import ikoner as k
from ikoner import F, C, L, rr, ell, rotate, box, star

STEEL, ORANGE = '#8fa3b0', '#e07b2a'
moent = F(ell(32, 32, 27), k.GOLD) + F(ell(32, 32, 19), '#f3c55c', 2, 0) + C(star(32, 32, 12), '#a8701c')
lastbil = (F(rr(3, 13, 35, 32, 2), k.WHITE, 2.4, 2) + C(box(5, 30, 36, 37), ORANGE) + F('M38 23H49C53 23 56 32 61 34V45H38Z', ORANGE, 2.4, 2) + F('M42 27H48C50 27 51 31 53 34H42Z', '#cfe3ea', 1.6, 0)
           + F(ell(15, 47, 7.5), k.INK, 1, 0) + C(ell(15, 47, 3), STEEL) + F(ell(48, 47, 7.5), k.INK, 1, 0) + C(ell(48, 47, 3), STEEL))
kasse = F('M5 21L32 11L59 21L32 32Z', '#e0b987', 2.4, 2) + F('M5 21L32 32V60L5 48Z', '#d0a06a', 2.4, 2) + F('M59 21L32 32V60L59 48Z', '#a97b49', 2.4, 2) + F('M17 16.5L44 27V37L49 35V25L22 14.6Z', k.CREAM, 1.4, 0)
fabrik = F(rr(45, 7, 9, 30, 1), k.RED, 2.2, 0) + F('M5 57V31L18 20V31L31 20V31L44 20V31H59V57Z', '#b5482f') + sum((F(box(x, 37, x + 8, 44), k.WHITE, 1.6, 0) for x in (11, 24, 37)), []) + F(box(25, 48, 39, 57), STEEL, 1.8, 0)
retur = F('M8 29L32 20L56 29V54L32 62L8 54Z', '#d0a06a', 2.4, 2) + L('M8 29L32 38L56 29M32 38V61', 2.2) + F('M24 1V7C40 6 52 11 54 24L47 22C44 15 36 13 24 14V20L10 10.5Z', k.GREEN, 2.2, 1.6)
advarsel = F('M32 6L60 56H4Z', '#f2c230', 2.6, 2) + F(rr(29, 23, 6, 18, 3), k.INK, .6, 0) + C(ell(32, 48, 3.4), k.INK)
mester = (F(ell(32, 40, 19, 20), k.SKIN) + F('M13 44C13 67 51 67 51 44C45 50 39 47 32 48C25 47 19 50 13 44Z', '#a8713f', 2.2, 1.6) + C(ell(25, 38, 2.3).union(ell(39, 38, 2.3)), k.INK)
          + F('M11 29C11 5 53 5 53 29Z', '#f2c230') + F(rr(28, 8, 8, 20, 3), '#dda92a', 1.8, 0) + F(rr(5, 26, 54, 7, 3.5), '#f2c230', 2.2, 0))
pengekasse = F(rr(5, 13, 54, 42, 4), STEEL) + F(rr(12, 20, 40, 28, 2), '#c3ccd1', 2, 0) + F(ell(32, 34, 9), k.GOLD, 2.2, 0) + L('M32 27V41M25 34H39', 2)

k.ICONS.clear()
k.ICONS.update({'❤': moent, '🔥': lastbil, '🍪': kasse, '📦': kasse, '🎄': fabrik, '🎅': fabrik, '🏭': fabrik, '🥣': retur, '🍯': advarsel, '👵': mester, '🥫': pengekasse})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'fabrik', 'ikoner.woff2'))
