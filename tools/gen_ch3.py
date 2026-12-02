# Regenerates the Chapter III rooms (the Frost Peaks) in game/src/10_world.js from this layout.
# Edit the drawings below, run python3 tools/gen_ch3.py, then node tools/validate.js and tools/reach.js
# (REACH_ROOM=id node tools/reach.js prints a room with its reachable tiles marked).
import os
W = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'game', 'src', '10_world.js')

class Room:
    def __init__(s, id, name, area, ox, oy, w, h, fill='.', extra=''):
        s.id, s.name, s.area, s.ox, s.oy, s.w, s.h, s.extra = id, name, area, ox, oy, w, h, extra
        s.g = [[fill] * w for _ in range(h)]
    def rect(s, x0, y0, x1, y1, c):  # inclusive
        for y in range(max(0, y0), min(s.h - 1, y1) + 1):
            for x in range(max(0, x0), min(s.w - 1, x1) + 1):
                s.g[y][x] = c
    def put(s, x, y, c): s.g[y][x] = c
    def text(s):
        rows = [''.join(r) for r in s.g]
        nm = '"%s"' % s.name if "'" in s.name else "'%s'" % s.name
        return "{id:'%s',name:%s,area:'%s',ox:%d,oy:%d%s,map:[\n" % (s.id, nm, s.area, s.ox, s.oy, s.extra) + ',\n'.join('"%s"' % r for r in rows) + ']},'

def side(r, col, open_rows):
    for y in range(r.h):
        if not (open_rows and open_rows[0] <= y <= open_rows[1]): r.g[y][col] = '#'

def remove_rooms(src, ids):
    """Take out the given rooms' blocks, wherever they are in ROOM_DEFS."""
    for rid in ids:
        key = "{id:'%s'" % rid
        if key not in src: continue
        i = src.index(key); j = src.index(']}', i) + 2
        if src[j:j+1] == ',': j += 1
        src = src[:i] + src[j:].lstrip('\n')
    return src.replace(',\n];', '\n];').replace(']}\n];', ']}\n];')
R = []

# ---- The Frozen Stair: up from the lighthouse into the peaks
r = Room('frozenstair', 'The Frozen Stair', 'snow', 718, -27, 50, 17, extra=",lore:['tobin_letter','pass_orders'],npcs:['morrow_c']")
r.rect(0, 15, 49, 16, '#'); r.rect(16, 13, 49, 16, '#'); r.rect(31, 11, 49, 16, '#')
side(r, 0, (11, 14)); side(r, 49, (7, 10))
r.rect(20, 9, 23, 12, 'Z')                     # a gust of freezing wind over the middle step
r.put(6, 14, 'S'); r.put(10, 14, 'n'); r.put(3, 14, 'L'); r.put(27, 12, 'L'); r.put(12, 14, 'F')
r.put(24, 12, 'f'); r.put(40, 10, 'f'); r.put(46, 10, 'x')
R.append(r)

# ---- The High Pass: the long road over the top; Hroth's glacier lies under an ice plug in the floor
r = Room('highpass', 'The High Pass', 'snow', 768, -27, 60, 17, extra=",lore:['hroth_mark','pass_cairn'],items:[{id:'ash_pass',type:'ashes',n:900,desc:'A pathfinder\\'s pay, in a frozen purse. He will not need it.'}]")
r.rect(0, 11, 14, 16, '#'); r.rect(15, 9, 28, 16, '#'); r.rect(29, 11, 59, 16, '#')
side(r, 0, (7, 10)); side(r, 59, (7, 10))
r.rect(6, 11, 8, 16, 'Y')                      # ice plug: melt it to drop into the glacier heart
r.rect(33, 7, 35, 10, 'Z')
r.rect(18, 2, 22, 2, '#'); r.put(24, 3, 'O')   # a high ledge only the grapple reaches
r.put(4, 10, 'L'); r.put(40, 10, 'L'); r.put(56, 10, 'I')
r.put(20, 8, 'x'); r.put(50, 10, 'x'); r.put(36, 4, 'r'); r.put(11, 10, 'f')
R.append(r)

# ---- Hallowmere Gate: the abbey courtyard; a narrow shaft climbs into the bell-tower
r = Room('abbeygate', 'Hallowmere Gate', 'abbey', 828, -27, 40, 17, extra=",lore:['abbey_rule']")
r.rect(0, 0, 39, 1, '#'); r.rect(18, 0, 20, 1, '.'); r.rect(0, 11, 39, 16, '#')
side(r, 0, (7, 10)); side(r, 39, (7, 10))
r.rect(17, 2, 17, 8, '#'); r.rect(21, 2, 21, 8, '#')   # the tower's flue: climb its walls
r.put(8, 10, 'S'); r.put(4, 10, 'L'); r.put(26, 10, 'm'); r.put(34, 10, 'm'); r.put(12, 10, 'T'); r.put(30, 10, 'T')
R.append(r)

# ---- The Cloister: Agna's chapel, the confessional; stairs down to the cellars
r = Room('cloister', 'The Cloister of Hallowmere', 'abbey', 868, -27, 50, 17, extra=",lore:['confession_grille','aldren_note'],npcs:['agna_d','matron_c'],items:[{id:'frag_abbey',type:'fragment'}]")
r.rect(0, 0, 49, 1, '#'); r.rect(0, 11, 49, 16, '#'); r.rect(40, 11, 43, 16, '.')
side(r, 0, (7, 10)); side(r, 49, None)
r.rect(30, 7, 36, 7, '-')                       # the choir gallery
r.put(10, 10, 'n'); r.put(22, 10, 'n'); r.put(14, 10, 'L'); r.put(30, 10, 'L'); r.put(34, 6, 'I')
r.put(26, 10, 'm'); r.put(37, 10, 'm'); r.put(45, 4, 'r'); r.put(6, 10, 'T'); r.put(18, 10, 'T')
R.append(r)

# ---- The Cellars: under the abbey, into the ice. A sigil waits behind an ice wall.
r = Room('cellars', 'The Cellars', 'glacier', 868, -10, 50, 17, extra=",lore:['frozen_monks','cellar_ledger']")
r.rect(0, 0, 49, 0, '#'); r.rect(40, 0, 43, 0, '.'); r.rect(0, 15, 49, 16, '#')
side(r, 0, None); side(r, 49, (11, 14))
r.rect(1, 10, 6, 10, '#'); r.rect(6, 11, 6, 14, 'Y')   # the walled alcove
r.rect(36, 9, 44, 9, '#'); r.rect(14, 9, 20, 9, '-')
r.put(10, 14, 'L'); r.put(24, 14, 'L'); r.put(20, 5, 'r'); r.put(30, 14, 'm'); r.put(16, 14, 'm')
R.append(r)

# ---- The Icefall: a frozen cascade; the climbing shaft opens in its ceiling
r = Room('icefall', 'The Icefall', 'glacier', 918, -10, 40, 17)
r.rect(0, 0, 39, 0, '#'); r.rect(1, 0, 12, 0, '.'); r.rect(0, 15, 39, 16, '#')
side(r, 0, (11, 14)); side(r, 39, (11, 14))
r.rect(13, 0, 13, 9, '#')                       # the shaft's east wall comes down to here
r.rect(31, 9, 36, 9, '#'); r.put(34, 8, 'I')
r.put(24, 5, 'r'); r.put(30, 14, 'm'); r.put(20, 14, 'f')
R.append(r)
r.extra = ",items:[{id:'frag_icefall',type:'fragment'}]"

# ---- The Penance: Abbot Kerrin in the glacier
r = Room('penance', 'The Penance', 'glacier', 958, -10, 34, 17, extra=",boss:'kerrin'")
r.rect(0, 0, 33, 1, '#'); r.rect(0, 15, 33, 16, '#'); side(r, 0, (11, 14)); side(r, 33, None); r.rect(1, 11, 1, 14, 'G'); r.put(24, 14, 'B')
R.append(r)

# ---- The Climbing Shaft: straight up through the glacier (wall climb)
r = Room('shaft', 'The Climbing Shaft', 'glacier', 918, -44, 14, 34)
r.rect(0, 0, 13, 0, '#'); side(r, 0, (11, 14)); side(r, 13, (11, 14))
r.rect(5, 26, 8, 26, '-'); r.rect(5, 16, 8, 16, '-')   # resting platforms, clear of the walls
r.put(6, 20, 'r')
R.append(r)

# ---- The White Wood: the frozen forest above the abbey
r = Room('whitewood', 'The White Wood', 'snow', 932, -44, 60, 17, extra=",lore:['hunt_tapestry']")
r.rect(0, 15, 59, 16, '#'); side(r, 0, (11, 14)); side(r, 59, (11, 14))
r.rect(24, 5, 26, 14, '#')                     # a rock pillar: a sigil on top, for climbers
r.rect(34, 11, 37, 14, 'Z')
r.rect(44, 13, 50, 14, '#')
r.put(20, 14, 'L'); r.put(16, 14, 'f'); r.put(40, 14, 'f'); r.put(30, 6, 'r'); r.put(54, 14, 'x')
R.append(r)

# ---- The Rimehart Hollow: the Stag
r = Room('hollow', 'The Rimehart Hollow', 'snow', 992, -44, 36, 17, extra=",boss:'stag'")
r.rect(0, 0, 35, 1, '#'); r.rect(0, 15, 35, 16, '#'); side(r, 0, (11, 14)); side(r, 35, None); r.rect(1, 11, 1, 14, 'G'); r.put(26, 14, 'B')
R.append(r)

# ---- The Reliquary: the Hollow Sentinel (optional), behind an ice wall off the shaft
r = Room('reliquary', 'The Reliquary', 'abbey', 882, -44, 36, 17, extra=",boss:'sentinel',lore:['relic_portrait','relic_crown']")
r.rect(0, 0, 35, 1, '#'); r.rect(0, 15, 35, 16, '#'); side(r, 0, None); side(r, 35, (11, 14))
r.rect(34, 2, 34, 14, 'Y'); r.rect(33, 11, 33, 14, 'G'); r.put(10, 14, 'B'); r.put(20, 14, 'L'); r.put(25, 14, 'L')
R.append(r)

# ---- The Glacier Heart: Hroth (optional), under the high pass
r = Room('glacierheart', 'The Glacier Heart', 'glacier', 768, -10, 36, 17, extra=",boss:'hroth'")
r.rect(0, 0, 35, 0, '#'); r.rect(6, 0, 8, 0, '.'); r.rect(6, 1, 8, 1, 'G'); r.rect(0, 15, 35, 16, '#'); side(r, 0, None); side(r, 35, None); r.put(24, 14, 'B')
R.append(r)

# ---- The Bell-Tower: climb, then through the freezing wind at the top (the ember shield)
r = Room('belltower', 'The Bell-Tower', 'abbey', 832, -61, 30, 34, extra=",lore:['tower_vows']")
r.rect(0, 0, 29, 0, '#'); r.rect(13, 0, 15, 0, '.'); r.rect(0, 33, 29, 33, '#'); r.rect(14, 33, 16, 33, '.')
side(r, 0, None); side(r, 29, None)
for y, (a, b) in ((28, (3, 12)), (22, (17, 26)), (16, (3, 12)), (11, (17, 26))): r.rect(a, y, b, y, '-')
r.rect(1, 1, 28, 9, 'Z'); r.rect(6, 3, 22, 3, '-')   # the wind that howls through the bell-openings
r.put(22, 10, 'L'); r.put(10, 20, 'r'); r.put(20, 14, 'r')
R.append(r)

# ---- The Bell-Chamber: Lady Isolde
r = Room('bellchamber', 'The Bell-Chamber', 'abbey', 832, -78, 34, 17, extra=",boss:'isolde',lore:['widow_letter']")
r.rect(0, 0, 33, 1, '#'); r.rect(0, 15, 33, 16, '#'); r.rect(13, 15, 15, 15, 'G'); r.rect(13, 16, 15, 16, '.'); side(r, 0, None); side(r, 33, None)
r.put(24, 14, 'B'); r.put(6, 14, 'L')
r.rect(33, 11, 33, 14, 'H')                     # east, to the rope bridge and the castle, once she is beaten
R.append(r)

src = open(W).read()
src = remove_rooms(src, [r.id for r in R])
# open the Lantern's east wall onto the Frozen Stair
ls = src.index("{id:'lantern'"); le = src.index(']}', ls); rows = src[ls:le].split('\n')
for i in range(1, len(rows)):
    if rows[i].startswith('"') and 11 <= i - 1 <= 14 and rows[i].rstrip(',').endswith('#"'):
        rr = rows[i].rstrip(','); rows[i] = rr[:-2] + '."' + (',' if rows[i].endswith(',') else '')
src = src[:ls] + '\n'.join(rows) + src[le:]
ins = src.index('\n];', ls)
src = src[:ins].rstrip(',') + ',\n' + '\n'.join(r.text() for r in R)[:-1] + src[ins:]
open(W, 'w').write(src)
print('rooms', len(R))
