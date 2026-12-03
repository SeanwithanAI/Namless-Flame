# Regenerates the Chapter IV rooms (Castle Varek) in game/src/10_world.js from this layout.
# Edit the drawings below, run python3 tools/gen_ch4.py, then node tools/validate.js and tools/reach.js
# (REACH_ROOM=id node tools/reach.js prints a room with its reachable tiles marked).
# The bell-chamber's east gate (H, open once Lady Isolde is beaten) is drawn in gen_ch3.py.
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

# ---- The Rope Bridge: from the bell-tower ledge across the gorge to the castle. Crows, and two gaps in the planks.
r = Room('ropebridge', 'The Rope Bridge', 'castle', 866, -78, 60, 17, extra=",lore:['bridge_rope']")
side(r, 0, (11, 14)); side(r, 59, (11, 14))
r.rect(0, 15, 59, 15, '#'); r.rect(0, 16, 59, 16, '.'); r.rect(0, 15, 3, 16, '#'); r.rect(56, 15, 59, 16, '#')
r.rect(17, 15, 18, 15, '.'); r.rect(35, 15, 37, 15, '.')      # broken planks over the drop
r.put(5, 14, 'L'); r.put(2, 12, 'T'); r.put(57, 12, 'T')
r.put(12, 8, 'c'); r.put(30, 6, 'c'); r.put(46, 8, 'c'); r.put(44, 14, 'x'); r.put(54, 14, 'a')
R.append(r)

# ---- The Castle Gate: the shrine, Sister Agna's last visit, and Loyalists on their knees
r = Room('castlegate', 'The Castle Gate', 'castle', 926, -78, 44, 17, extra=",lore:['gate_banner'],npcs:['agna_k','kneel_a','kneel_b']")
side(r, 0, (11, 14)); side(r, 43, (11, 14)); r.rect(0, 15, 43, 16, '#')
r.rect(16, 0, 42, 3, '#')                                     # the gatehouse arch
r.put(8, 14, 'S'); r.put(11, 14, 'n'); r.put(24, 14, 'n'); r.put(32, 14, 'n'); r.put(19, 14, 'L')
r.put(17, 11, 'T'); r.put(40, 11, 'T'); r.put(28, 6, 'b'); r.put(4, 14, 'F')
R.append(r)

# ---- The Outer Bailey: the Dawnguard hold it. Steps climb to the ramparts; a grate drops to the oubliette.
r = Room('bailey', 'The Outer Bailey', 'castle', 970, -78, 60, 17, extra=",lore:['bailey_orders'],npcs:['kneel_c']")
side(r, 0, (11, 14)); side(r, 59, (3, 6)); r.rect(0, 15, 59, 16, '#')
r.rect(40, 11, 59, 16, '#'); r.rect(50, 7, 59, 16, '#')     # the steps up to the wall-walk
r.rect(18, 10, 26, 10, '-')                                   # a siege scaffold
r.rect(30, 15, 32, 15, '-'); r.rect(30, 16, 32, 16, '.')     # the oubliette grate: drop through it
r.put(6, 14, 'n'); r.put(15, 14, 'L'); r.put(36, 14, 'F'); r.put(9, 6, 'b')
r.put(12, 14, 'u'); r.put(22, 14, 'p'); r.put(46, 10, 'x'); r.put(55, 6, 'a')
R.append(r)

# ---- The Oubliette: optional, under the bailey grate. A sigil, ore and the names. Climb the shaft to get out.
r = Room('oubliette', 'The Oubliette', 'keep', 992, -61, 24, 17, extra=",lore:['oubliette_names'],items:[{id:'sigil_oub',type:'sigil'},{id:'ore_oub',type:'ore'}]")
r.rect(0, 0, 23, 0, '#'); r.rect(8, 0, 10, 0, '.'); side(r, 0, None); side(r, 23, None); r.rect(0, 15, 23, 16, '#')
r.rect(1, 1, 7, 9, '#'); r.rect(11, 1, 22, 9, '#')           # the shaft down from the grate (climb its walls)
r.put(4, 14, 'I'); r.put(19, 14, 'I'); r.put(16, 14, 'L')
r.put(7, 14, 'h'); r.put(14, 14, 'h'); r.put(20, 11, 'e')
R.append(r)

# ---- The Ramparts: the wall-walk in the rain, over burning Corran. A grapple ring to the watchtower roof.
r = Room('ramparts', 'The Ramparts', 'castle', 1030, -84, 64, 17, extra=",lore:['rampart_view'],items:[{id:'ash_ramp',type:'ashes',n:1600,desc:'A Dawnguard quartermaster\\'s strongbox, wedged in the watchtower roof.'}]")
side(r, 0, (9, 12)); side(r, 63, (11, 14))
r.rect(0, 13, 23, 16, '#'); r.rect(24, 15, 63, 16, '#')
for x in (30, 38, 46, 54): r.rect(x, 14, x + 1, 14, '#')     # merlons fallen across the walk
r.rect(34, 6, 40, 7, '#'); r.put(44, 2, 'O')                  # the watchtower roof; a ring above it
r.put(37, 5, 'I'); r.put(4, 12, 'L')
r.put(10, 12, 'u'); r.put(20, 12, 'x'); r.put(42, 14, 'p'); r.put(58, 14, 'a'); r.put(26, 6, 'c'); r.put(50, 5, 'c')
R.append(r)

# ---- The Steward's Hall: Seneschal Corvin. The table laid for one, the hearth lit.
r = Room('hall', "The Steward's Hall", 'keep', 1094, -84, 40, 17, extra=",boss:'corvin',lore:['hall_table','steward_book']")
r.rect(0, 0, 39, 1, '#'); r.rect(0, 15, 39, 16, '#'); side(r, 0, (11, 14)); side(r, 39, None)
r.rect(1, 11, 1, 14, 'G'); r.rect(39, 11, 39, 14, 'H')
r.put(28, 14, 'B'); r.put(6, 14, 'L'); r.put(16, 14, 'L'); r.put(22, 14, 'F'); r.put(10, 9, 'T'); r.put(34, 9, 'T'); r.put(22, 5, 'b')
R.append(r)

# ---- The Portrait Gallery: a shrine, the royal family, and one portrait still under its cloth
r = Room('gallery', 'The Portrait Gallery', 'keep', 1134, -84, 50, 17, extra=",lore:['gallery_family','gallery_portrait'],items:[{id:'ore_gallery',type:'ore'}]")
r.rect(0, 0, 49, 1, '#'); r.rect(0, 15, 49, 16, '#'); side(r, 0, (11, 14)); side(r, 49, (11, 14))
r.rect(10, 10, 20, 10, '-'); r.rect(28, 10, 38, 10, '-')     # the upper walk along the frames
r.put(5, 14, 'S'); r.put(18, 14, 'L'); r.put(33, 14, 'L'); r.put(15, 9, 'I')
r.put(26, 14, 'u'); r.put(42, 14, 'p'); r.put(24, 6, 'e'); r.put(36, 6, 'e'); r.put(12, 5, 'b'); r.put(30, 5, 'b')
R.append(r)

# ---- The Throne Room: the Crowned Shadow on the empty throne
r = Room('throne', 'The Throne Room', 'keep', 1184, -84, 40, 17, extra=",boss:'shadow',lore:['throne_crown']")
r.rect(0, 0, 39, 1, '#'); r.rect(0, 15, 39, 16, '#'); side(r, 0, (11, 14)); side(r, 39, None)
r.rect(1, 11, 1, 14, 'G'); r.rect(39, 11, 39, 14, 'H')
r.put(30, 14, 'B'); r.put(35, 14, 'L'); r.put(8, 9, 'T'); r.put(26, 9, 'T'); r.put(16, 5, 'b'); r.put(32, 5, 'b')
R.append(r)

# ---- The Wall Stair: a last shrine before the wall
r = Room('wallstair', 'The Wall Stair', 'castle', 1224, -84, 20, 17)
side(r, 0, (11, 14)); side(r, 19, (11, 14)); r.rect(0, 15, 19, 16, '#'); r.rect(0, 0, 19, 2, '#')
r.put(9, 14, 'S'); r.put(3, 11, 'T')
R.append(r)

# ---- The Broken Wall: Aldren, in the rain, where it began
r = Room('wall', 'The Broken Wall', 'wall', 1244, -84, 44, 17, extra=",boss:'aldren',lore:['wall_stone'],npcs:['aldren_n']")
r.rect(0, 15, 43, 16, '#'); side(r, 0, (11, 14)); side(r, 43, None); r.rect(1, 11, 1, 14, 'G')
r.rect(40, 12, 42, 14, '#')                                   # the broken parapet
r.put(30, 14, 'B'); r.put(6, 14, 'L'); r.put(36, 14, 'n')   # after Ash and Dawn, Aldren sits here with his helm off
R.append(r)

src = open(W).read()
src = remove_rooms(src, [r.id for r in R])
ins = src.index('\n];', src.index("{id:'bellchamber'"))
src = src[:ins].rstrip(',') + ',\n' + '\n'.join(r.text() for r in R)[:-1] + src[ins:]
open(W, 'w').write(src)
print('rooms', len(R))
