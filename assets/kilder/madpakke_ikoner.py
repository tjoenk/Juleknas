"""Tegner ikonerne til temaet Madpakker: assets/madpakke/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner.
Kør: python3 assets/kilder/madpakke_ikoner.py (kræver det samme som ikoner.py)
"""
import os
import ikoner as k
from ikoner import F, C, L, rr, ell, rotate, unary_union

RED, BLUE, YELLOW, RYE, CRUMB, GREEN, WOOD, SKIN, JAM, STEEL = '#d8432f', '#3f8fce', '#f8cb3c', '#7b4826', '#a86a3a', '#5a9e3f', '#d9a25e', '#f0b58c', '#c02a4f', '#cfd8de'

hjerte = F('M32 60C4 40 2 26 4 18C8 4 24 4 32 17C40 4 56 4 60 18C62 26 60 40 32 60Z', '#e0433f') + C('M12 24C12 14 18 11 24 13C18 16 16 20 16 27Z', '#f4a39d')
# Madkassen er også tegnet for en færdig madpakke
kasse = L('M21 18C21 4 43 4 43 18', 9, k.INK) + L('M21 18C21 4 43 4 43 18', 4, '#a83222') + F(rr(4, 17, 56, 42, 8), RED) + F('M4 33V25C4 20 7 17 12 17H52C57 17 60 20 60 25V33Z', '#ee8a78', 2.4) + F(rr(13, 28, 9, 11, 2), YELLOW, 2.2) + F(rr(42, 28, 9, 11, 2), YELLOW, 2.2) + C(ell(32, 47, 5), YELLOW)
braet = F(rr(3, 14, 58, 38, 7), WOOD) + C(ell(53, 22, 3.4), k.INK) + L('M10 22H30M10 45H40', 2.4, '#b47a38') + F(rr(14, 25, 22, 18, 3), RYE, 2.4) + C(rr(17, 28, 16, 12, 2), '#ffe98a') + L('M43 28V46', 7, k.INK) + L('M43 28V38', 3.4, STEEL) + L('M43 40V46', 3.4, RED)
toert = F('M9 16C5 6 16 4 22 6H44C52 4 60 8 56 17V50C56 56 53 58 48 58H16C11 58 9 56 9 50Z', RYE) + C('M14 18C12 11 18 10 23 11H43C49 10 52 13 51 18V49C51 52 50 53 47 53H18C15 53 14 52 14 49Z', CRUMB) + L('M30 10L26 22L36 30L28 42L32 54M36 30L46 34M26 22L18 26', 3, k.INK)
bus = F('M3 46V19C3 14 6 11 11 11H46C51 11 53 13 55 18L58 30L61 33V46Z', YELLOW) + F(rr(9, 18, 11, 11, 2), '#cfeaf5', 2.2) + F(rr(24, 18, 11, 11, 2), '#cfeaf5', 2.2) + F('M39 18H49L52 29H39Z', '#cfeaf5', 2.2) + L('M5 37H59', 2.4, k.INK) + F(ell(17, 48, 7), '#4a525c') + C(ell(17, 48, 2.6), STEEL) + F(ell(47, 48, 7), '#4a525c') + C(ell(47, 48, 2.6), STEEL)
nejtak = F('M14 34V16C14 11 21 11 21 16V12C21 6 29 6 29 12V10C29 4 37 4 37 10V13C37 8 45 8 45 14V34L50 27C54 22 61 26 58 32L48 52C45 58 40 60 32 60C20 60 14 52 14 42Z', SKIN) + L('M21 17V31M29 13V30M37 13V31', 2.4, k.INK)
sylt = F(rr(12, 16, 40, 44, 8), '#f6dfe6') + C(rr(15.5, 25, 33, 31, 5), JAM) + F(rr(9, 5, 46, 13, 4), RED) + F(rr(18, 31, 28, 18, 2), '#fff3d9', 2.2) + C('M32 46C25 41 24 36 27 34C30 33 31 35 32 37C33 35 34 33 37 34C40 36 39 41 32 46Z', JAM)
jomfru = F(ell(32, 40, 18, 19), SKIN) + F('M14 42C10 28 20 24 32 24C44 24 54 28 50 42C46 32 38 30 32 30C26 30 18 32 14 42Z', '#8a4a26', 2.4) + F('M13 27C3 12 16 4 25 8C31 1 44 3 45 10C56 9 58 20 51 27C40 22 24 22 13 27Z', k.WHITE) + L('M14 28C24 23 40 23 50 28', 4, RED) + C(unary_union([ell(25, 41, 2.8), ell(39, 41, 2.8)]), k.INK) + L('M25 49Q32 55 39 49', 2.8, k.INK)
taske = L('M24 12C24 2 40 2 40 12', 7, k.INK) + L('M24 12C24 2 40 2 40 12', 3, '#2a6396') + F('M10 24C10 12 20 10 32 10C44 10 54 12 54 24V52C54 58 51 60 46 60H18C13 60 10 58 10 52Z', BLUE) + F(rr(16, 37, 32, 18, 4), '#86bfe8', 2.4) + F(rr(16, 20, 32, 9, 3), YELLOW, 2.2) + L('M32 37V44', 3.4, k.INK)

k.ICONS.clear()
k.ICONS.update({'❤': hjerte, '🍪': kasse, '🔥': braet, '🍞': toert, '🎄': bus, '🎅': bus, '🎉': bus, '🥣': nejtak, '🍯': sylt, '👵': jomfru, '🥫': taske})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'madpakke', 'ikoner.woff2'))
