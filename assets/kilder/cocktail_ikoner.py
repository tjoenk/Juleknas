"""Tegner ikonerne til temaet Cocktailparty: assets/cocktail/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner.
Kør: python3 assets/kilder/cocktail_ikoner.py (kræver det samme som ikoner.py)
"""
import os
import ikoner as k
from ikoner import F, C, L, rr, ell, rotate, unary_union

RED, PINK, ORANGE, YELLOW, GREEN, LIME, STEEL, ICE, TEAL, SKIN = '#d8344f', '#f27ba5', '#f79a2e', '#f9d04a', '#4f9a3c', '#9ccc3c', '#c3ced8', '#d9f0f7', '#2f9c98', '#c98a5c'

hjerte = F('M32 60C4 40 2 26 4 18C8 4 24 4 32 17C40 4 56 4 60 18C62 26 60 40 32 60Z', '#e0433f') + C('M12 24C12 14 18 11 24 13C18 16 16 20 16 27Z', '#f4a39d')
# Færdig drink i lag med citrusskive
drink = L('M36 34L46 4', 7, k.INK) + L('M36 34L46 4', 3.4, k.WHITE) + F('M10 16H50L44 56C44 61 16 61 16 56Z', ICE) + C('M12.5 25H47.5L44.5 40H15.5Z', YELLOW) + C('M15 38H45L44 48H16Z', ORANGE) + C('M15.8 47H44.2L43 56C43 59 17 59 17 56Z', RED) + C('M17 20h5l3 36h-4Z', k.WHITE) + F(ell(50, 17, 11), GREEN) + C(ell(50, 17, 7.5), '#f6fbdc') + C('M50 17L44 12L50 10ZM50 17L56 12L57 18ZM50 17L54 23L48 24ZM50 17L43 20L43 15Z', LIME)
shaker = F('M15 26H49L44 57C44 61 20 61 20 57Z', STEEL) + F('M15 24C16 12 22 10 26 9H38C42 10 48 12 49 24Z', STEEL) + F(rr(26, 2, 12, 8, 2), STEEL, 2.6) + C('M21 30h6l3 27h-5Z', k.WHITE) + L('M6 22Q1 34 6 46M58 22Q63 34 58 46', 4, TEAL)
bruser = F('M14 28H50L45 57C45 61 19 61 19 57Z', STEEL) + C('M21 34h6l3 22h-5Z', k.WHITE) + F(unary_union([ell(17, 25, 9), ell(28, 18, 10), ell(41, 19, 9), ell(50, 27, 7), rr(13, 24, 41, 10, 5), ell(14, 40, 4.5, 11), ell(50, 36, 4, 8)]), PINK) + C('M20 22C22 15 30 13 36 15C30 17 26 19 24 24Z', '#fbd0de') + F(ell(46, 6, 4.5), PINK, 2.2) + F(ell(33, 5, 3.2), PINK, 2.2)
citron = F('M4 40C0 18 20 4 38 10C46 6 58 8 60 16C60 22 56 26 54 28C56 46 38 60 20 54C10 52 5 48 4 40Z', YELLOW) + C('M12 34C14 22 24 16 34 17C24 21 19 28 18 38Z', '#fff3b8') + C('M44 44C48 50 50 54 50 57C50 63 38 63 38 57C38 54 41 50 44 44Z', '#ffe680')
skaal = L('M33 18L28 6M40 15V3M47 18L53 7', 4, ORANGE) + F(rotate(unary_union([rr(8, 24, 18, 32, 4)]), -12, origin=(17, 40)), PINK) + F(rotate(rr(38, 24, 18, 32, 4), 12, origin=(47, 40)), YELLOW) + F(rotate(rr(8, 24, 18, 9, 3), -12, origin=(17, 40)), ICE, 2.4) + F(rotate(rr(38, 24, 18, 9, 3), 12, origin=(47, 40)), ICE, 2.4)
sirup = F('M6 22C6 8 58 8 58 22V34C58 42 50 42 50 34C50 30 44 30 44 36V50C44 60 32 60 32 50V40C32 34 26 34 26 40C26 48 16 48 16 40V36C14 32 6 34 6 22Z', PINK) + C('M14 21C22 16 36 16 42 18C32 20 22 22 16 27Z', '#fbd0de')
bartender = F('M12 62C12 50 52 50 52 62Z', k.WHITE) + F(ell(32, 30, 18, 20), SKIN) + F('M13 30C8 2 56 2 51 30C46 20 40 17 32 18C24 17 18 20 13 30Z', '#3a2a24', 2.6) + C(unary_union([ell(25, 31, 2.8), ell(39, 31, 2.8)]), k.INK) + F('M32 38C27 35 22 37 20 41C25 43 29 42 32 40C35 42 39 43 44 41C42 37 37 35 32 38Z', '#3a2a24', 1.6) + F('M32 56L20 49V62ZM32 56L44 49V62Z', RED, 2.2)
taske = L('M18 22C18 4 46 4 46 22', 8, k.INK) + L('M18 22C18 4 46 4 46 22', 3.6, '#8a5a24') + F(rr(6, 28, 52, 32, 5), TEAL) + F(rr(4, 19, 56, 13, 4), '#f2694e') + C(rr(8, 42, 48, 5, 0), k.WHITE) + F(rr(26, 26, 12, 11, 2), YELLOW, 2.2)

k.ICONS.clear()
k.ICONS.update({'❤': hjerte, '🍪': drink, '🔥': shaker, '🌊': bruser, '🎄': skaal, '🎅': skaal, '🎉': skaal, '🥣': citron, '🍯': sirup, '👵': bartender, '🥫': taske})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'cocktail', 'ikoner.woff2'))
