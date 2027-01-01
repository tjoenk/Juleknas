"""Tegner sidens ikoner og samler dem i farveskriften assets/juleikoner.woff2.

Kør: pip install fonttools brotli shapely svgelements && python3 assets/kilder/ikoner.py

Hvert ikon hører til en emoji, så teksterne i index.html stadig skriver fx 🔥.
Tegnefladen er 64 x 64. F = flade med blækkant og skygge, L = blækstreg, C = flade uden kant.
"""
import os
from svgelements import Path, Move, Close, Line
from shapely.geometry import Polygon, LineString, box, Point
from shapely.ops import unary_union
from shapely.affinity import translate, scale, rotate
from shapely import segmentize, transform
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools.colorLib.builder import buildCOLR, buildCPAL

# Farverne er taget fra tegningerne på kortene
INK, RED, GREEN, GOLD, CREAM = '#1d1512', '#c62a30', '#3f7a4c', '#e2a53d', '#f8ebcf'
BROWN, WOOD, SKIN, GREY, BLUE, WHITE = '#a9642c', '#c98f4e', '#f0b58c', '#8d8f8f', '#5b86a6', '#fffaf0'
STEEL, FIRE, YELLOW, PINK = '#55585a', '#f07a22', '#ffd257', '#dd6f66'
TEXT = None  # følger tekstens farve


def subs(d):
    out, cur = [], []
    for seg in Path(d):
        if isinstance(seg, Move):
            if len(cur) > 1: out.append(cur)
            cur = [(seg.end.x, seg.end.y)]
        elif isinstance(seg, (Line, Close)):
            if seg.end is not None: cur.append((seg.end.x, seg.end.y))
        else:
            cur += [(p.x, p.y) for p in (seg.point(i / 14) for i in range(1, 15))]
    if len(cur) > 1: out.append(cur)
    return out


def shape(s):
    return unary_union([Polygon(p).buffer(0) for p in subs(s)]) if isinstance(s, str) else s


def line(d, w=2.6):
    return unary_union([LineString(p).buffer(w / 2) for p in subs(d)])


def ell(x, y, rx, ry=None, rot=0):
    return rotate(scale(Point(x, y).buffer(1, 24), rx, ry or rx), rot)


def rr(x, y, w, h, r=3):
    return box(x + r, y + r, x + w - r, y + h - r).buffer(r)


def mix(a, b, t):
    v = [round(int(a[i:i + 2], 16) * (1 - t) + int(b[i:i + 2], 16) * t) for i in (1, 3, 5)]
    return '#%02x%02x%02x' % tuple(v)


def F(s, col, w=2.4, sh=3.2):
    """Flade: blækkant (tykkest nederst til højre), farve, skygge og et lyst strøg"""
    s = shape(s)
    ink = unary_union([s.buffer(w), translate(s, .5, .7).buffer(w)])
    out = [(ink, INK), (s, col)]
    if sh:
        out.append((s.difference(translate(s, -sh, -sh * .9)), mix(col, '#4a1c08', .34)))
        out.append((s.buffer(-1.3).difference(translate(s.buffer(-1.3), 1.7, 1.9)), mix(col, '#ffffff', .45)))
    return out


def C(s, col): return [(shape(s), col)]
def L(d, w=2.6, col=INK): return [(line(d, w), col)]



def heart(x, y, k):
    return translate(scale(shape('M0 10C-14 0 -12 -10 -6 -10C-3 -10 -1 -8 0 -5.5C1 -8 3 -10 6 -10C12 -10 14 0 0 10Z'), k, k, origin=(0, 0)), x, y)


def star(x, y, r, k=.45, n=5):
    from math import sin, cos, pi
    return Polygon([(x + (r if i % 2 == 0 else r * k) * sin(i * pi / n), y - (r if i % 2 == 0 else r * k) * cos(i * pi / n)) for i in range(2 * n)])


def gear():
    g = ell(32, 32, 18)
    for i in range(8):
        g = g.union(rotate(rr(26.5, 6.5, 11, 14, 2), i * 45, origin=(32, 32)))
    return g.buffer(-1).buffer(1).difference(ell(32, 32, 7.5))


def flame(x=0, y=0, k=1):
    f = lambda d: translate(scale(shape(d), k, k, origin=(32, 56)), x, y)
    return (F(f('M32 57C15 57 9 44 15 31C17 36 19 38 22 38C18 24 26 12 36 6C35 17 43 20 46 29C48 26 49 23 48 19C58 31 56 57 32 57Z'), FIRE)
            + C(f('M33 53C22 53 20 44 25 37C27 41 29 41 30 40C29 33 32 28 36 25C36 32 44 36 43 44C42 50 38 53 33 53Z'), YELLOW))


def cookie(x, y, r):
    bite = unary_union([ell(x + r * .95, y - r * .62, r * .36), ell(x + r * .62, y - r * .9, r * .32), ell(x + r * .62, y - r * .5, r * .26)])
    return F(ell(x, y, r, r * .97).difference(bite), '#b8712f')


def lock(d):
    return (F(line(d, 5.4), GREY, sh=0) + F(rr(12, 29, 40, 28, 5), GOLD)
            + C(unary_union([ell(32, 40, 4.4), Polygon([(30.2, 41), (33.8, 41), (35.3, 50), (28.7, 50)])]), INK))




def hat():
    return (F('M13 28C14 12 26 4 36 6C48 8 53 18 53 28Z', RED) + F('M30 7C20 4 12 8 8 18C14 17 20 14 28 14Z', RED, sh=0)
            + F(ell(8, 20, 3.4), GOLD, 2.2, 0) + F(rr(9, 24, 46, 9, 4.5), '#d8393f'))


def book_lines(x0, x1, ys, w=1.9): return L(''.join(f'M{x0} {y}H{x1}' for y in ys), w, '#8a6a4a')


def arrows(col1, col2):
    top = 'M10 30C11 16 24 8 37 11L39 5L52 17L36 26L37 19C29 17 20 21 18 31Z'
    return F(top, col1) + F(rotate(shape(top), 180, origin=(32, 32)), col2)


def recycle():
    one = Polygon([(20.5, 27), (28, 13), (36, 13), (41, 21), (45.5, 18.5), (44, 32), (31.5, 27), (35.5, 24.3), (32, 19), (26.5, 29.8)])
    return sum((F(scale(rotate(one, a, origin=(32, 35)), 1.22, 1.22, origin=(32, 33)), GREEN, 2.2, 2) for a in (0, 120, 240)), [])


def flag(bg, *parts):
    """Flag, der bølger let. parts er (flade, farve) på en dug fra (3, 12) til (61, 52)"""
    from numpy import column_stack, sin, pi
    wave = lambda g: transform(segmentize(g, 1.5), lambda c: column_stack([c[:, 0], c[:, 1] + 2.2 * sin((c[:, 0] - 3) / 58 * 2 * pi)]))
    cloth = rr(3, 12, 58, 40, 2)
    w = wave(cloth)
    out = [(unary_union([w.buffer(2.4), translate(w, .5, .7).buffer(2.4)]), INK), (w, bg)]
    out += [(wave(g.intersection(cloth)), c) for g, c in parts]
    # folder: lys på bølgetoppen og skygge i bølgedalen, tegnet som smalle kanter så farverne holdes rene
    return out + [(w.difference(translate(w, 0, -2.2)), mix(bg, '#4a1c08', .38))]


def cross(w, x=23):
    return unary_union([box(0, 32 - w / 2, 64, 32 + w / 2), box(x - w / 2, 0, x + w / 2, 64)])


def union_jack():
    blue, x1, x2 = '#27407c', LineString([(3, 12), (61, 52)]), LineString([(61, 12), (3, 52)])
    return flag(blue, (unary_union([x1.buffer(4.6), x2.buffer(4.6)]), WHITE), (unary_union([x1.buffer(1.7), x2.buffer(1.7)]), RED), (cross(14, 32), WHITE), (cross(7.5, 32), RED))


ICONS = {
    '🍪': cookie(31, 33, 25) + sum((F(ell(x, y, 5.6, 3.3, a), CREAM, 1.7, 0) for x, y, a in [(20, 27, -30), (36, 34, 25), (22, 43, 20), (38, 48, -25), (30, 17, 10)]), []) + C(ell(56, 24, 2.6), INK),
    '🎄': (F(rr(27, 48, 10, 11, 1.5), BROWN) + F('M32 25L52 47C45 52 39 47 32 51C25 47 19 52 12 47Z', GREEN) + F('M32 15L46 34C41 38 36 34 32 37C28 34 23 38 18 34Z', GREEN)
          + F(star(32, 11, 8.5), GOLD, 2, 0) + sum((C(ell(x, y, 2.7), c) for x, y, c in [(27, 31, RED), (37, 42, RED), (24, 44, YELLOW), (36, 29, YELLOW)]), [])),
    '🎁': (F(rr(10, 30, 44, 28, 2), GREEN) + F(rr(6, 21, 52, 11, 2), GREEN) + F(box(27.5, 22, 36.5, 57.5), RED, 1.4, 0)
          + F('M32 21C22 23 13 20 14 12C15 4 28 8 32 21Z', RED, 2.4, 2) + F('M32 21C42 23 51 20 50 12C49 4 36 8 32 21Z', RED, 2.4, 2) + F(ell(32, 20, 4), RED, 2, 0)),
    '🔥': flame(),
    '🥣': (L('M23 5C19 9 26 11 22 16M34 3C30 8 37 11 33 16M45 5C41 9 48 11 44 16', 2.6, GREY) + F('M8 30H56C56 46 47 56 32 56C17 56 8 46 8 30Z', BROWN)
          + F(ell(32, 29, 25, 8), WHITE, 2.4, 0) + F('M28 26L36 24.5L39 29L31 31Z', YELLOW, 1.4, 0) + C(unary_union([ell(18, 29, 1.7), ell(22, 32.5, 1.5), ell(45, 28, 1.7), ell(42, 32, 1.5)]), BROWN)),
    '🍯': (F('M14 24H50C56 32 56 48 49 57H15C8 48 8 32 14 24Z', GOLD) + F('M11 17C11 11 53 11 53 17V24C53 28 48 26 48 31C48 36 42 36 42 31C42 27 37 27 37 33C37 41 30 41 30 33C30 27 25 28 24 31C23 34 18 34 18 30C18 26 11 28 11 24Z', '#f3c55c', 2.4, 0)
          + F(rr(15, 6, 34, 9, 3), RED) + F(heart(32, 48, .55), RED, 1.5, 0)),
    '🌀': (F(ell(32, 32, 25), '#8fb5c9', 2.4, 2.5) + L('M33 33C29 30 34 25 38 28C45 33 39 43 30 41C18 38 20 21 34 19C50 18 55 36 45 47', 4)),
    '⚠': (F(Polygon([(32, 9), (56, 53), (8, 53)]).buffer(2.5), GOLD) + C(unary_union([Polygon([(28.6, 22), (35.4, 22), (33.8, 39), (30.2, 39)]).buffer(.8), ell(32, 46.5, 3.2)]), INK)),
    '💨': (F('M6 23H36C41 23 42 16 37 15C34 14 32 17 32 19L26 18C26 11 32 7 38 8C52 10 50 30 37 30H6Z', '#cfe0e6', 2.2, 2) + F('M13 35H47C60 35 61 54 47 55C41 55 37 51 38 46L44 46C44 49 50 50 50 45C50 42 48 42 46 42H13Z', '#cfe0e6', 2.2, 2) + F(rr(5, 47, 25, 6, 3), '#cfe0e6', 2.2, 1.4)),
    '📜': (F('M16 12H48V52H16Z', CREAM) + F(rr(9, 6, 46, 10, 5), '#ecd3a0') + F(rr(9, 48, 46, 10, 5), '#ecd3a0') + book_lines(22, 42, [23, 29]) + F(heart(32, 39, .55), RED, 1.4, 0)),
    '💡': (F('M32 6C19 6 12 15 12 25C12 34 20 37 22 46H42C44 37 52 34 52 25C52 15 45 6 32 6Z', YELLOW) + L('M26 44L25 29L32 34L39 29L38 44', 2) + F(rr(22, 45, 20, 7, 2), GREY, 2.2, 1.6) + F(rr(26, 52, 12, 6, 2.5), STEEL, 2, 0)),
    '🐞': (L('M8 24L16 28M5 38H14M9 53L17 47M56 24L48 28M59 38H50M55 53L47 47M25 12L20 5M39 12L44 5', 3) + F(ell(32, 17, 11, 9), STEEL, 2.4, 0) + F(ell(32, 37, 20, 21), RED) + L('M32 17V57', 2.6) + C(unary_union([ell(23, 30, 3.6), ell(41, 30, 3.6), ell(22, 43, 3.6), ell(42, 43, 3.6)]), INK) + C(unary_union([ell(27.5, 12.5, 2), ell(36.5, 12.5, 2)]), WHITE)),
    '📖': (F('M5 15C15 11 25 12 32 17C39 12 49 11 59 15V55C49 51 39 52 32 57C25 52 15 51 5 55Z', RED, 2.4, 0) + F('M9 12C17 8 26 9 32 14V52C26 47 17 46 9 50Z', CREAM, 1.8, 0) + F('M55 12C47 8 38 9 32 14V52C38 47 47 46 55 50Z', CREAM, 1.8, 2.5)
          + book_lines(15, 26, [21, 27, 33, 39]) + F(heart(43.5, 28, .6), RED, 1.4, 0)),
    '🙈': (F(ell(32, 36, 23, 22), SKIN) + L('M25 50C29 53.5 35 53.5 39 50', 2.8) + F('M12 24C14 9 26 3 36 5C46 7 51 14 52 24C40 17 24 17 12 24Z', RED, 2.4, 2)
          + sum((F(m(shape('M2 60C1 49 2 44 5 40L15 45C13 50 13 55 13 60Z')), GREEN, 2.2, 1.6) + F(m(unary_union([rr(6, 23 + 5.6 * i, w, 6.4, 3.2) for i, w in enumerate((21, 24, 24, 20))] + [rr(3, 25, 14, 20, 6)])), '#f8cba6', 2.2, 1.6)
                 + L(d, 1.8) for m, d in [(lambda g: g, 'M16 29.3H27M16 34.9H29M16 40.5H27'), (lambda g: scale(g, -1, 1, origin=(32, 32)), 'M48 29.3H37M48 34.9H35M48 40.5H37')]), [])),
    '📌': (F('M29 38H35L32 60Z', GREY, 1.8, 0) + F('M20 6H44C46 10 43 13 41 14L42 26C49 28 52 33 51 39H13C12 33 15 28 22 26L23 14C21 13 18 10 20 6Z', RED)),
    '🔒': lock('M21 32V21C21 7 43 7 43 21V32'),
    '🔓': lock('M21 32V19C21 5 43 4 44 17'),
    '👑': (F('M9 50L5 20L19 32L32 9L45 32L59 20L55 50Z', GOLD) + F(rr(9, 47, 46, 10, 2), RED, 2.2, 1.6) + sum((F(ell(x, y, 4), c, 1.8, 0) for x, y, c in [(5.5, 18, GOLD), (32, 9, RED), (58.5, 18, GOLD)]), []) + F(heart(32, 38, .5), RED, 1.4, 0)),
    '👆': (F('M22 8C22 2 32 2 32 8V28C36 25 41 27 41 31C45 29 49 31 49 35C53 34 56 37 55 41C54 47 53 50 49 54H24C19 48 14 42 9 36C7 31 12 28 16 31L22 36Z', SKIN) + L('M32 28V36M41 31V38M49 35V40', 2) + F(rr(20, 52, 32, 9, 2), RED, 2.2, 1.6)),
    '✋': (F('M14 34V17C14 11 22 11 22 17V11C22 5 31 5 31 11V9C31 3 40 3 40 10V14C40 9 48 9 48 15V34C51 29 53 25 57 26C61 28 57 35 54 41C50 49 46 53 45 54H20C16 48 14 42 14 34Z', SKIN) + L('M22 17V31M31 11V30M40 13V31', 2) + F(rr(17, 52, 32, 9, 2), RED, 2.2, 1.6)),
    '🔄': arrows(RED, GREEN),
    '♻': recycle(),
    '📅': (F(rr(8, 11, 48, 47, 3), CREAM) + F('M8 14C8 12 9 11 11 11H53C55 11 56 12 56 14V25H8Z', RED, 2.2, 0) + F(rr(18, 5, 6, 12, 3), GREY, 1.8, 0) + F(rr(40, 5, 6, 12, 3), GREY, 1.8, 0) + F(star(32, 42, 13), GOLD, 2, 2)),
    '🎅': (F('M12 31H52C55 48 44 60 32 60C20 60 9 48 12 31Z', WHITE) + F('M17 31H47V39C42 45 37 43 32 45C27 43 22 45 17 39Z', SKIN, 1.6, 0) + C(unary_union([ell(25, 36.5, 2), ell(39, 36.5, 2)]), INK) + F(ell(32, 42, 4.4), PINK, 1.8, 0) + L('M27 51C30 54 34 54 37 51', 2.4) + hat()),
    '😈': (F('M14 38L3 28L15 29Z', SKIN, 2.2, 0) + F('M50 38L61 28L49 29Z', SKIN, 2.2, 0) + F('M12 31H52C54 48 43 59 32 59C21 59 10 48 12 31Z', SKIN) + L('M20 34L28 38M44 34L36 38', 3) + C(unary_union([ell(25, 41, 2.2), ell(39, 41, 2.2)]), INK) + F('M20 46C28 50 36 50 44 46C43 57 21 57 20 46Z', WHITE, 1.6, 0) + hat()),
    '👵': (F(ell(32, 9, 9, 7), '#d9d6d0') + F('M10 36C7 16 20 11 32 11C44 11 57 16 54 36Z', '#d9d6d0') + F('M15 32C22 30 27 25 30 20C35 27 43 31 49 32C50 48 42 57 32 57C22 57 14 48 15 32Z', SKIN) + F(ell(24, 37, 6), WHITE, 1.8, 0) + F(ell(40, 37, 6), WHITE, 1.8, 0) + L('M30 37H34', 2.2) + C(unary_union([ell(24, 37.5, 2.2), ell(40, 37.5, 2.2)]), INK) + L('M26 48C29 51 35 51 38 48', 2.6) + C(unary_union([ell(20, 46, 2.6), ell(44, 46, 2.6)]), PINK)),
    '🃏': (F(rotate(rr(9, 13, 29, 42, 3), -12), CREAM, 2.4, 0) + F(rotate(rr(25, 9, 30, 44, 3), 9), GREEN, 2.4, 2.5) + F(rotate(star(40, 31, 11), 9, origin=(40, 31)), GOLD, 1.8, 0)),
    '📥': (F('M7 35H19C21 42 43 42 45 35H57V57H7Z', WOOD) + F('M26 5H38V20H48L32 37L16 20H26Z', GREEN)),
    '⏳': (F('M15 10H49C49 24 39 27 36 32C39 37 49 40 49 54H15C15 40 25 37 28 32C25 27 15 24 15 10Z', '#dcebee', 2.4, 0) + C('M20 19H44C42 25 36 27 32 32C28 27 22 25 20 19Z', GOLD) + C('M18 53C19 46 27 43 32 41C37 43 45 46 46 53Z', GOLD) + L('M32 32V42', 1.8, GOLD)
          + F(rr(10, 5, 44, 8, 3), RED, 2.4, 2) + F(rr(10, 51, 44, 8, 3), RED, 2.4, 2)),
    '⚡': F('M37 4L11 36H28L22 60L53 25H35L45 4Z', YELLOW),
    '🚪': (F(rr(11, 5, 42, 54, 3), WOOD) + L('M25 7V57M39 7V57', 1.8) + F(rr(9, 13, 20, 5, 1.5), STEEL, 1.6, 0) + F(rr(9, 47, 20, 5, 1.5), STEEL, 1.6, 0) + F(ell(32, 25, 10).difference(ell(32, 25, 4.6)), GREEN, 2, 1.6) + F(ell(32, 34, 3.2), RED, 1.6, 0) + F(ell(46, 40, 3), GOLD, 1.8, 0)),
    '🏆': (F(line('M18 14H8C7 27 14 32 22 33M46 14H56C57 27 50 32 42 33', 4), GOLD, 1.8, 0) + F('M28 38H36V49H28Z', GOLD, 2.2, 1.6) + F('M15 7H49C50 27 45 41 32 41C19 41 14 27 15 7Z', GOLD) + F(rr(17, 48, 30, 10, 2), RED, 2.2, 1.6) + F(heart(32, 22, .75), RED, 1.6, 0)),
    '✂': (F('M29 34L46 5C51 9 49 17 45 22L35 37Z', '#c9cccc', 2, 1.6) + F('M35 34L18 5C13 9 15 17 19 22L29 37Z', '#c9cccc', 2, 1.6) + F(ell(19, 48, 10, 9).difference(ell(19, 48, 4.6, 4)), RED, 2, 1.6) + F(ell(45, 48, 10, 9).difference(ell(45, 48, 4.6, 4)), RED, 2, 1.6) + C(ell(32, 32, 2.2), INK)),
    '📋': (F(rr(10, 9, 44, 50, 4), WOOD) + F(rr(16, 16, 32, 37, 1), CREAM, 1.8, 0) + F(rr(22, 4, 20, 11, 3), GOLD, 2, 1.6) + book_lines(29, 43, [26, 35, 44]) + C(unary_union([heart(22.5, y, .36) for y in (26, 35, 44)]), RED)),
    '🥫': (F('M9 20H55V50C55 62 9 62 9 50Z', RED) + F('M9 32C20 38 44 38 55 32V43C44 49 20 49 9 43Z', CREAM, 1.8, 0) + F(heart(32, 42, .62), RED, 1.4, 0) + F('M6 15H58V23C52 31 12 31 6 23Z', GOLD, 2.4, 0) + F(ell(32, 14, 26, 8), GOLD, 2.4, 0) + F(ell(32, 9, 5, 4), RED, 2, 0)),
    '🤖': (L('M32 6V16', 3) + F(ell(32, 6.5, 3.8), RED, 2, 0) + F(rr(3, 28, 9, 14, 3), GOLD, 2, 0) + F(rr(52, 28, 9, 14, 3), GOLD, 2, 0) + F(rr(10, 15, 44, 42, 8), '#a9b8bd') + F(ell(23, 31, 6), YELLOW, 2, 0) + F(ell(41, 31, 6), YELLOW, 2, 0) + C(unary_union([ell(23, 31, 2.4), ell(41, 31, 2.4)]), INK) + F(rr(20, 43, 24, 7, 2), CREAM, 1.8, 0) + L('M28 43V50M36 43V50', 1.8)),
    '🔗': (F(rotate(rr(1, 20, 36, 24, 12).difference(rr(7, 26, 24, 12, 6)), -40, origin=(32, 32)), GOLD, 2.2, 1.8) + F(rotate(rr(27, 20, 36, 24, 12).difference(rr(33, 26, 24, 12, 6)), -40, origin=(32, 32)), RED, 2.2, 1.8)),
    '⚙': F(gear(), GOLD),
    '🎲': (F('M32 5L57 18V45L32 59L7 45V18Z', RED, 2.4, 0) + C('M32 5L57 18L32 32L7 18Z', '#dc4a4e') + C('M32 32L57 18V45L32 59Z', '#94191f') + L('M7 18L32 32L57 18M32 32V59', 2.4) + C(unary_union([ell(32, 18.5, 4.6, 2.8), ell(15, 31, 2.8, 3.6), ell(24, 45, 2.8, 3.6), ell(39, 36.5, 2.6, 3.4), ell(50, 30.5, 2.6, 3.4), ell(39, 48.5, 2.6, 3.4), ell(50, 42.5, 2.6, 3.4)]), CREAM)),
    '👥': (F('M31 58C31 42 37 36 45 36C54 36 61 42 61 58Z', GREEN) + F(ell(45, 26, 9.5), SKIN) + F('M34 24C34 12 41 7 46 8C54 9 57 17 56 24C49 20 41 20 34 24Z', GREEN, 2.2, 1.6)
          + F('M3 58C3 43 9 37 20 37C31 37 38 43 38 58Z', RED) + F(ell(20, 26, 10.5), SKIN) + F('M8 24C8 11 15 5 21 6C30 7 33 16 32 24C25 19 15 19 8 24Z', RED, 2.2, 1.6)),
    '🖨': (F(rr(15, 5, 34, 22, 2), CREAM) + F(rr(5, 21, 54, 27, 5), RED) + F(rr(14, 37, 36, 22, 2), CREAM) + book_lines(20, 33, [44, 51]) + F(heart(42, 48, .5), RED, 1.3, 0) + F(ell(50, 29, 2.6), YELLOW, 1.4, 0)),
    '🇩🇰': flag(RED, (cross(7), WHITE)),
    '🇸🇪': flag('#2f6ca3', (cross(8), '#f6c945')),
    '🇳🇴': flag(RED, (cross(11.5), WHITE), (cross(5.5), '#27407c')),
    '🇫🇮': flag(WHITE, (cross(10), '#2d5c9c')),
    '🇬🇧': union_jack(),
    '✔': C(unary_union([line('M15 35L27 48', 8), line('M27 48C32 34 39 24 50 14', 7)]), TEXT),
    '▶': C(Polygon([(20, 15), (48, 32), (20, 49)]).buffer(3.5), TEXT),
}

UPM, WIDTH, SIDE, K, BASE = 1000, 1250, 35, 1180 / 64, 920  # et ikon er lidt større end teksten og står midt på linjen
NARROW = {'✔': 1000, '▶': 900}


def glyph(g, dx=0):
    pen = TTGlyphPen(None)
    g = g.buffer(0).simplify(.035)
    for p in (g.geoms if hasattr(g, 'geoms') else [g]):
        if p.is_empty or p.geom_type != 'Polygon' or p.area < .15: continue
        for ring, cw in [(p.exterior, True)] + [(r, False) for r in p.interiors]:
            pts = [(round(SIDE + dx + x * K), round(BASE - y * K)) for x, y in ring.coords[:-1]]
            area = sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(pts, pts[1:] + pts[:1]))
            if (area < 0) != cw: pts.reverse()
            pen.moveTo(pts[0])
            for q in pts[1:]: pen.lineTo(q)
            pen.closePath()
    return pen.glyph()


def build(out):
    glyphs, adv, cmap, colr, pal = {'.notdef': TTGlyphPen(None).glyph(), 'vs': TTGlyphPen(None).glyph()}, {'.notdef': WIDTH, 'vs': 0}, {0xFE0F: 'vs'}, {}, []
    flags = []
    for ch, layers in ICONS.items():
        name, w = 'u' + '_'.join('%X' % ord(c) for c in ch), NARROW.get(ch, WIDTH)
        dx = (w - WIDTH) / 2
        if len(ch) == 1: cmap[ord(ch)] = name
        else:  # et flag er to bogstavtegn, som skriften sætter sammen
            for c in ch:
                cmap[ord(c)] = 'u%X' % ord(c)
                glyphs.setdefault('u%X' % ord(c), TTGlyphPen(None).glyph())
                adv['u%X' % ord(c)] = WIDTH // 2
            flags.append(f"sub {' '.join('u%X' % ord(c) for c in ch)} by {name};")
        glyphs[name], adv[name], colr[name] = glyph(unary_union([g for g, _ in layers]), dx), w, []
        merged = []
        for g, col in layers:
            if g.is_empty: continue
            merged.append((g, col))
        for i, (g, col) in enumerate(merged):
            n = f'{name}.{i}'
            glyphs[n], adv[n] = glyph(g, dx), w
            if col is not None and col not in pal: pal.append(col)
            colr[name].append((n, 0xFFFF if col is None else pal.index(col)))
        if layers[0][1] is None: del colr[name]  # almindeligt tegn i tekstens farve
    fb = FontBuilder(UPM, isTTF=True)
    fb.setupGlyphOrder(list(glyphs))
    fb.setupCharacterMap(cmap, uvs=[(ord(c), 0xFE0F, None) for c in ICONS if len(c) == 1])
    fb.setupGlyf(glyphs)
    fb.setupHorizontalMetrics({n: (adv[n], getattr(fb.font['glyf'][n], 'xMin', 0) or 0) for n in glyphs})
    fb.setupHorizontalHeader(ascent=900, descent=-250)
    fb.setupNameTable({'familyName': 'Juleikoner', 'styleName': 'Regular'})
    fb.setupOS2(sTypoAscender=900, sTypoDescender=-250, usWinAscent=900, usWinDescent=250)
    fb.setupPost()
    addOpenTypeFeaturesFromString(fb.font, 'feature ccmp { ' + ' '.join(flags) + ' } ccmp;')
    fb.font['COLR'] = buildCOLR(colr, version=0)
    fb.font['CPAL'] = buildCPAL([[tuple(int(c[i:i + 2], 16) / 255 for i in (1, 3, 5)) + (1,) for c in pal]])
    fb.font.flavor = 'woff2'
    fb.font.save(out)
    print(len(ICONS), 'ikoner,', os.path.getsize(out) // 1024, 'KB')
    print('unicode-range:', ', '.join('U+%X' % c for c in sorted(cmap)))


if __name__ == '__main__':
    build(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'juleikoner.woff2'))
