"""Tegner ikonerne til temaet Sandslotte: assets/sand/ikoner.woff2. De bruger de samme tegn som sidens andre ikoner.
Kør: python3 assets/kilder/sand_ikoner.py (kræver det samme som ikoner.py)
"""
import os
import ikoner as k
from ikoner import F, C, L, rr, ell, rotate, unary_union

SAND, DSAND, SEA, RED, BLUE, YELLOW, PINK, CRAB, OAK, TEAL, GREY, WHITE, SKIN = '#efcb8a', '#cf9f5c', '#4fb0cf', '#d9503f', '#3f86c4', '#fbce4a', '#ee8fae', '#e4572e', '#d8a765', '#3aa79b', '#a3acb3', '#fffaf0', '#f0b58c'

hjerte = F('M32 60C4 40 2 26 4 18C8 4 24 4 32 17C40 4 56 4 60 18C62 26 60 40 32 60Z', '#e0433f') + C('M12 24C12 14 18 11 24 13C18 16 16 20 16 27Z', '#f4a39d')
slot = L('M32 14V3', 3, k.INK) + F('M32 3L44 7L32 12Z', RED, 2.4) + F('M22 40V14H27V18H30V14H34V18H37V14H42V40Z', SAND) + F('M4 60V26H9V31H13V26H18V31H22V26H26V60Z', SAND) + F('M38 60V26H42V31H46V26H51V31H55V26H60V60Z', SAND) + F('M18 60V38H24V42H29V38H35V42H40V38H46V60Z', SAND) + F('M26 60V52C26 44 38 44 38 52V60Z', '#8a5f38', 2.4)
bunke = F('M4 56C8 40 16 36 22 42C26 30 40 30 44 42C52 38 58 46 60 56C44 62 20 62 4 56Z', SAND) + C(unary_union([ell(18, 50, 1.6), ell(30, 44, 1.6), ell(40, 52, 1.6), ell(50, 50, 1.6)]), DSAND) + F(rr(29, 6, 6, 32, 1), OAK, 2.6) + F('M21 3H43V11H21Z', BLUE, 2.6)
bolge = F('M3 58C1 32 16 6 40 6C54 6 62 16 60 26C58 33 49 33 48 27C47 23 50 21 53 22C50 15 40 16 36 26C31 38 42 50 61 52V60H3Z', SEA) + C('M8 54C8 34 18 16 34 11C24 22 20 38 22 54Z', '#a9dcea') + F('M40 6C54 6 62 16 60 26C58 33 49 33 48 27C47 23 50 21 53 22C50 15 40 16 36 26C33 20 32 12 40 6Z', WHITE, 2.6)
spand = L('M12 24C12 -2 52 -2 52 24', 5, k.INK) + L('M12 24C12 -2 52 -2 52 24', 1.8, WHITE) + F('M7 24H57L50 56C49 61 15 61 14 56Z', RED) + F('M8 24C12 14 24 13 32 14C42 12 53 15 56 24C44 29 20 29 8 24Z', SAND, 2.6) + C('M32 33L35 40L43 40L37 45L39 53L32 48L25 53L27 45L21 40L29 40Z', YELLOW)
boom = F('M5 52C2 42 20 6 34 6C48 6 62 42 59 52C56 60 48 58 46 50C43 38 39 28 33 28C27 28 21 38 18 51C15 59 7 59 5 52Z', '#f0873a') + C(unary_union([rotate(rr(7, 42, 13, 5, 0), 14, origin=(13, 44)), rotate(rr(45, 40, 13, 5, 0), -14, origin=(51, 42))]), YELLOW)
isvaffel = F('M17 30H47L34 60C33 63 31 63 30 60Z', OAK) + F('M12 30C6 -2 58 -2 52 30C50 37 44 35 42 31C40 39 33 39 31 32C28 38 22 37 21 31C18 36 13 35 12 30Z', PINK) + C('M19 24C18 14 25 9 31 8C25 14 24 18 25 25Z', '#f9cfdd')
kunst = F('M10 34C6 52 12 60 16 60H48C52 60 58 52 54 34Z', '#9b4f2a') + F(ell(32, 42, 17), SKIN) + C(unary_union([ell(26, 42, 2.6), ell(38, 42, 2.6)]), k.INK) + C('M24 49C29 56 35 56 40 49C35 51 29 51 24 49Z', '#8a2f34') + F('M14 28C12 2 52 2 50 28Z', '#f2d58e') + F('M14 19C26 24 38 24 50 19V28C38 32 26 32 14 28Z', TEAL, 2.4) + F('M2 30C14 22 50 22 62 30C52 37 42 33 32 33C22 33 12 37 2 30Z', '#f2d58e')
bog = F(rr(9, 6, 46, 52, 4), TEAL) + C(rr(12, 9, 7, 46, 2), '#24766d') + F(rr(23, 17, 27, 26, 1), WHITE, 2.4) + C('M25 41V35C31 31 42 31 48 35V41Z', SAND) + C('M32 36V27H34V29H36V27H38V29H40V27H42V36Z', DSAND) + C(ell(45, 22, 2.6), YELLOW)

k.ICONS.clear()
k.ICONS.update({'❤': hjerte, '🍪': slot, '🔥': bunke, '🌊': bolge, '🎄': spand, '🎅': spand, '🎉': spand, '🥣': boom, '🍯': isvaffel, '👵': kunst, '🥫': bog})
k.build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'sand', 'ikoner.woff2'))
