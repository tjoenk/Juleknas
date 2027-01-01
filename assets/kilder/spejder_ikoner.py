"""Tegner ikonerne til temaet Spejderturen: assets/spejder/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner.
Kør: python3 assets/kilder/spejder_ikoner.py (kræver det samme som ikoner.py)
"""
import os
import ikoner as k
from ikoner import F, C, L, rr, ell, rotate, unary_union

CANVAS, LEAF, PINE, WOOD, STEEL, RED, SKIN, YELLOW, BROWN, BLUE, ROPE = '#e9a13b', '#86b25a', '#3f7a4c', '#c98f4e', '#c9d2d9', '#cf4a30', '#f0b58c', '#f8ca45', '#94592c', '#4a93c4', '#e6c68b'

hjerte = F('M32 60C4 40 2 26 4 18C8 4 24 4 32 17C40 4 56 4 60 18C62 26 60 40 32 60Z', '#e0433f') + C('M12 24C12 14 18 11 24 13C18 16 16 20 16 27Z', '#f4a39d')
# Turen er et vejskilt
tur = F(rr(28, 6, 8, 54, 2), WOOD) + F('M8 12H46L58 21L46 30H8Z', YELLOW) + F('M56 34H20L8 42L20 50H56Z', '#dcae72')
telt = F('M32 10L60 56H4Z', CANVAS) + C('M29 18L10 52H17L30 24Z', '#f8cf8b') + F('M32 24C29 38 25 48 20 56H44C39 48 35 38 32 24Z', '#5a3a2a', 2.6) + L('M28 4L35 14M36 4L29 14', 3.6, k.INK)
braende = F(rotate(rr(8, 46, 48, 10, 4), 12), WOOD) + F(rotate(rr(8, 46, 48, 10, 4), -12), '#b57c40')
slukket = L('M26 38C16 32 34 26 25 17C20 11 26 6 30 4M40 38C32 33 48 28 41 20', 9, k.INK) + L('M26 38C16 32 34 26 25 17C20 11 26 6 30 4M40 38C32 33 48 28 41 20', 4, '#e3e9ec') + braende
gran = F(rr(27, 48, 10, 13, 2), BROWN) + F('M32 2L46 20H40L52 36H45L58 52H6L19 36H12L24 20H18Z', PINE) + C('M31 9L23 19H28L18 34H25L15 48H24L31 30Z', '#6ba374')
bumerang = F('M10 50C12 26 28 10 50 8C60 8 60 20 52 22C36 25 26 36 24 54C22 62 10 60 10 50Z', WOOD) + L('M13 40L26 44M37 11L41 23', 4, RED)
stoevle = F(rr(8, 50, 50, 9, 4), '#4a3a34') + F('M12 12C18 15 28 15 34 12C33 24 36 30 42 32C52 34 57 40 57 51H9C9 38 15 28 12 12Z', BROWN) + F(rr(9, 7, 28, 9, 4), ROPE) + L('M26 24L35 23M28 31L38 29', 3, RED)
leder = F(ell(32, 38, 20, 20), SKIN) + F('M2 27C14 17 50 17 62 27C52 35 12 35 2 27Z', '#b98a4f') + F('M16 22C14 4 24 1 30 6Q32 8 34 6C40 1 50 4 48 22C38 17 26 17 16 22Z', '#b98a4f') + L('M17 21Q32 15 47 21', 3.6, BROWN) + C(unary_union([ell(25, 39, 2.9), ell(39, 39, 2.9)]), k.INK) + F('M24 47Q32 51 40 47Q37 55 32 55Q27 55 24 47Z', '#8a2f34', 1.8)
bog = F(rr(10, 5, 44, 54, 5), '#4f8a5a') + C(rr(13, 8, 7, 48, 2), '#386845') + F('M36 18L48 40H24Z', CANVAS, 2.4) + F(rr(48, 27, 12, 10, 3), ROPE, 2.6)

k.ICONS.clear()
k.ICONS.update({'❤': hjerte, '🍪': tur, '🔥': telt, '💨': slukket, '🎄': gran, '🎅': gran, '🎉': gran, '🥣': bumerang, '🍯': stoevle, '👵': leder, '🥫': bog})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'spejder', 'ikoner.woff2'))
