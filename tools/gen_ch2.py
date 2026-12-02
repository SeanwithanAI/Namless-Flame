# Kept for reference: regenerates the Chapter II rooms in game/src/10_world.js from this layout.
# Edit the room drawings below, run python3 tools/gen_ch2.py, then node tools/validate.js and tools/reach.js.
# Generates the Chapter II room maps and splices them into game/src/10_world.js.
import re, sys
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
        head = "{id:'%s',name:%s,area:'%s',ox:%d,oy:%d%s,map:[" % (s.id, repr(s.name).replace('"', "'") if "'" not in s.name else '"%s"' % s.name, s.area, s.ox, s.oy, s.extra)
        return head + '\n' + ',\n'.join('"%s"' % r for r in rows) + ']},'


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
def edges(r, west=None, east=None):
    """Walls on the side columns except the given open row ranges."""
    for col, rng in ((0, west), (r.w - 1, east)):
        for y in range(r.h):
            if not (rng and rng[0] <= y <= rng[1]) and r.g[y][col] == '.':
                r.g[y][col] = '#'

# ---- The Drowned Strand: beach after the Drowned Road
r = Room('strand', 'The Drowned Strand', 'coast', 424, 0, 60, 17, extra=",lore:['strand_boots','strand_orders']")
r.rect(0, 15, 59, 16, '#'); edges(r, (11, 14), (11, 14))
r.rect(24, 15, 31, 15, '~')               # a tide pool in the sand
r.rect(10, 14, 13, 14, '#'); r.rect(44, 13, 47, 14, '#')   # dunes and a rock
r.rect(35, 11, 41, 11, '-')               # a stranded rowing boat
r.put(8, 14, 'L'); r.put(38, 14, 'L')
r.put(18, 14, 's'); r.put(52, 14, 's'); r.put(30, 6, 'c'); r.put(55, 14, 'u'); r.put(50, 14, 'F')
R.append(r)

# ---- Saltmere Gate: the town wall, a shrine, Garran if spared
r = Room('saltgate', 'Saltmere Gate', 'coast', 484, 0, 40, 17, extra=",lore:['salt_notice'],npcs:['captain_c'],items:[{id:'ash_saltgate',type:'ashes',n:500,desc:'A fisherman\\'s savings, hidden in the wall. He never came back for them.'}]")
r.rect(0, 15, 39, 16, '#'); edges(r, (11, 14), (11, 14))
r.rect(14, 0, 17, 9, '#')                 # the gatehouse over the road
r.rect(18, 9, 30, 9, '-')                 # wall-walk
r.put(8, 14, 'L'); r.put(32, 14, 'S'); r.put(36, 14, 'n'); r.put(26, 8, 'I')
r.put(10, 14, 'u'); r.put(22, 14, 'u'); r.put(24, 8, 'a'); r.put(12, 14, 'T'); r.put(29, 14, 'T')
R.append(r)

# ---- Saltmere Docks: the hub. Piers over deep water; the shaft down to the caves needs Dive.
r = Room('docks', 'Saltmere Docks', 'coast', 524, 0, 64, 20, extra=",lore:['docks_ledger','halvard_letter'],npcs:['tobin_c','pell_c','gnasher_c'],items:[{id:'frag_docks',type:'fragment'}]")
r.rect(39, 0, 63, 2, '#')                 # the cliff overhang above the east docks
r.rect(0, 15, 9, 19, '#')                 # the quay
r.rect(10, 15, 63, 18, '~'); r.rect(10, 19, 63, 19, '#'); r.rect(30, 19, 33, 19, '~')
edges(r, (11, 14), (11, 18))
for a, b in ((10, 20), (26, 36), (44, 54)): r.rect(a, 13, b, 13, '-')
r.rect(10, 5, 15, 5, '#')                 # a warehouse roof: the first step of the climb
r.put(17, 4, 'O')
r.put(5, 14, 'S'); r.put(7, 14, 'n'); r.put(9, 14, 'n'); r.put(30, 12, 'n'); r.put(3, 14, 'L'); r.put(48, 12, 'L'); r.put(60, 18, 'I')
r.put(34, 12, 's'); r.put(52, 12, 'u'); r.put(40, 17, 'l'); r.put(2, 14, 'T')
R.append(r)

# ---- The Scuttled Fleet: hulls in the harbour mouth
r = Room('fleet', 'The Scuttled Fleet', 'coast', 588, 0, 56, 20, extra=",lore:['fleet_log']")
r.rect(0, 0, 25, 0, '#'); r.rect(0, 15, 55, 18, '~'); r.rect(0, 19, 55, 19, '#')
r.rect(6, 12, 17, 18, '#'); r.rect(24, 10, 35, 18, '#'); r.rect(42, 15, 55, 19, '#')
edges(r, (11, 18), (11, 14))
r.rect(27, 6, 32, 6, '-'); r.rect(9, 3, 14, 3, '-'); r.put(19, 4, 'O')
r.put(30, 9, 'L')
r.put(10, 11, 's'); r.put(28, 9, 's'); r.put(40, 5, 'c'); r.put(39, 17, 'l'); r.put(48, 14, 's')
R.append(r)
r.extra += ''

# ---- The Admiral's Deck: Morrow
r = Room('flagship', "The Admiral's Deck", 'coast', 644, 0, 34, 17, extra=",boss:'morrow'")
r.rect(0, 0, 33, 1, '#'); r.rect(0, 15, 33, 16, '#'); edges(r, (11, 14), None)
r.rect(1, 11, 1, 14, 'G'); r.rect(8, 10, 12, 10, '-'); r.rect(21, 10, 25, 10, '-'); r.put(24, 14, 'B')
R.append(r)

# ---- Gull Cliffs: above the docks. Too high to jump: the grapple's first test.
r = Room('cliffs', 'Gull Cliffs', 'coast', 524, -30, 40, 30, extra=",lore:['cliff_cairn'],items:[{id:'frag_cliff',type:'fragment'}]")
r.rect(0, 0, 39, 1, '#'); r.rect(0, 0, 3, 24, '#'); r.rect(0, 25, 0, 29, '#')
for y in range(30):
    if not (11 <= y <= 14) and y not in (29,): r.g[y][39] = '#'
r.rect(39, 15, 39, 29, '#')
r.rect(27, 15, 39, 16, '#')               # the ledge into the cathedral
r.rect(20, 27, 26, 27, '#'); r.put(18, 26, 'O')     # first cliff ledge (y -3) and the ring beside it
r.rect(10, 19, 16, 19, '#'); r.put(18, 20, 'O')     # second ledge (y -11)
r.put(22, 14, 'O')                                  # the ring that reaches the top ledge
r.rect(22, 9, 26, 9, '#'); r.put(24, 8, 'I')        # a fragment above the top ledge
r.put(24, 26, 'L'); r.put(8, 12, 'c'); r.put(34, 6, 'c')
R.append(r)

# ---- Cathedral Nave: the oldest Hearth, half above the sea
r = Room('nave', 'The Sunken Cathedral', 'deep', 564, -30, 50, 17, extra=",lore:['nave_hymn','nave_relic'],npcs:['agna_c','ossian_c']")
r.rect(0, 0, 49, 1, '#'); r.rect(0, 15, 49, 16, '#'); edges(r, (11, 14), (11, 14))
r.rect(20, 15, 27, 16, '~')               # the flooded crossing: the drowned nave lies below
r.rect(30, 10, 37, 10, '-')               # choir gallery
r.put(6, 14, 'S'); r.put(12, 14, 'L'); r.put(15, 14, 'n'); r.put(42, 14, 'n'); r.put(33, 9, 'L')
r.put(31, 14, 'q'); r.put(45, 14, 'q'); r.put(35, 9, 'q'); r.put(9, 14, 'T'); r.put(39, 14, 'T')
R.append(r)

# ---- The Choir Loft: the Matron
r = Room('loft', 'The Choir Loft', 'deep', 614, -30, 34, 17, extra=",boss:'matron'")
r.rect(0, 0, 33, 1, '#'); r.rect(0, 15, 33, 16, '#'); edges(r, (11, 14), None); r.rect(1, 11, 1, 14, 'G'); r.put(22, 14, 'B')
R.append(r)

# ---- The Drowned Nave: under the cathedral (Dive)
r = Room('drowned', 'The Drowned Nave', 'deep', 564, -13, 50, 13, fill='~', extra=",lore:['drowned_font']")
r.rect(0, 0, 49, 0, '#'); r.rect(20, 0, 27, 0, '~'); r.rect(0, 12, 49, 12, '#'); edges(r)
r.rect(0, 0, 0, 12, '#'); r.rect(49, 0, 49, 12, '#')
r.rect(8, 4, 10, 11, '#'); r.rect(36, 3, 38, 11, '#'); r.rect(16, 8, 22, 9, '#')
r.put(14, 11, 'L'); r.put(12, 5, 'l'); r.put(30, 8, 'l'); r.put(42, 5, 'l')
R.append(r)

# ---- Tide Caves: under the docks (Dive)
r = Room('tide', 'The Tide Caves', 'tide', 524, 20, 50, 17, fill='~', extra=",lore:['tide_letters']")
r.rect(0, 0, 49, 0, '#'); r.rect(30, 0, 33, 0, '~'); r.rect(0, 16, 49, 16, '#')
r.rect(0, 0, 0, 16, '#'); r.rect(0, 11, 0, 14, '~'); r.rect(49, 0, 49, 16, '#'); r.rect(49, 3, 49, 6, '~')
r.rect(8, 1, 16, 6, '#'); r.rect(20, 10, 26, 15, '#'); r.rect(38, 8, 44, 15, '#'); r.rect(3, 15, 6, 15, '#')
r.put(34, 15, 'L'); r.put(14, 10, 'l'); r.put(36, 4, 'l')
R.append(r)

# ---- The Smugglers' Grotto: the Brine Twins (optional)
r = Room('grotto', "The Smugglers' Grotto", 'tide', 490, 20, 34, 17, extra=",boss:'twins',lore:['grotto_tally']")
r.rect(0, 0, 33, 1, '#'); r.rect(0, 15, 33, 16, '#'); edges(r, None, (11, 14)); r.rect(32, 11, 32, 14, 'G'); r.put(10, 14, 'B'); r.put(26, 14, 'L')
R.append(r)

# ---- The Harbour Floor (Dive)
r = Room('harbour', 'The Harbour Floor', 'tide', 574, 20, 40, 17, fill='~', extra=",lore:['harbour_bell']")
r.rect(0, 0, 39, 0, '#'); r.rect(0, 16, 39, 16, '#'); r.rect(18, 16, 21, 16, '~')
r.rect(0, 0, 0, 16, '#'); r.rect(0, 3, 0, 6, '~'); r.rect(39, 0, 39, 16, '#'); r.rect(39, 9, 39, 12, '~')
r.rect(6, 9, 12, 15, '#'); r.rect(26, 2, 31, 6, '#')
r.put(28, 15, 'L'); r.put(16, 8, 'l'); r.put(34, 6, 'l')
R.append(r)

# ---- Gullet's Lair (optional), below the harbour floor
r = Room('lair', "Gullet's Lair", 'tide', 574, 37, 40, 17, fill='~', extra=",boss:'gullet'")
r.rect(0, 0, 39, 0, '#'); r.rect(18, 0, 21, 0, '~'); r.rect(18, 1, 21, 1, 'G'); r.rect(0, 15, 39, 16, '#'); r.rect(0, 0, 0, 16, '#'); r.rect(39, 0, 39, 16, '#'); r.put(26, 14, 'B')
R.append(r)

# ---- The Sea Gate (Dive)
r = Room('seagate', 'The Sea Gate', 'tide', 614, 20, 70, 17, fill='~', extra=",lore:['seagate_chain']")
r.rect(0, 0, 69, 0, '#'); r.rect(0, 16, 69, 16, '#'); r.rect(0, 0, 0, 16, '#'); r.rect(0, 9, 0, 12, '~'); r.rect(69, 0, 69, 16, '#'); r.rect(69, 9, 69, 12, '~')
r.rect(18, 1, 20, 11, '#'); r.rect(34, 6, 36, 15, '#'); r.rect(50, 1, 52, 10, '#')   # the sunken gate's pillars
r.put(42, 15, 'L'); r.put(12, 8, 'l'); r.put(28, 4, 'l'); r.put(44, 10, 'l'); r.put(60, 6, 'l')
R.append(r)

# ---- Lighthouse Stair: from the sea up the cliff to the lamp
r = Room('stair', 'The Lighthouse Stair', 'light', 684, -10, 30, 47, extra=",lore:['stair_marks']")
r.rect(0, 0, 29, 0, '#'); r.rect(13, 0, 15, 0, '.')
r.rect(0, 0, 0, 46, '#'); r.rect(29, 0, 29, 46, '#'); r.rect(0, 39, 0, 42, '~')
r.rect(1, 37, 28, 45, '~'); r.rect(0, 46, 29, 46, '#'); r.rect(17, 36, 28, 36, '#')   # the sea at the bottom, and a landing
for i, y in enumerate(range(32, 3, -4)):
    a, b = ((3, 12) if i % 2 else (16, 26))
    r.rect(a, y, b, y, '-')
r.rect(12, 3, 16, 3, '-')
r.rect(1, 17, 3, 17, '#'); r.put(8, 14, 'O')     # the sigil, on a ledge only the grapple reaches
r.put(24, 35, 'S'); r.put(20, 27, 'L')
r.put(22, 23, 'u'); r.put(6, 19, 'u'); r.put(14, 10, 'c'); r.put(20, 6, 'c')
R.append(r)

# ---- The Lantern: Saint Elda
r = Room('lantern', 'The Lantern', 'light', 684, -27, 34, 17, extra=",boss:'elda',lore:['lamp_log'],npcs:['tobin_l']")
r.rect(0, 0, 33, 1, '#'); r.rect(0, 15, 33, 16, '#'); r.rect(13, 15, 15, 15, 'G'); r.rect(13, 16, 15, 16, '.'); edges(r, None, (11, 14))
r.put(24, 14, 'B'); r.put(5, 14, 'L'); r.put(8, 14, 'n')
R.append(r)

src = open(W).read()
src = remove_rooms(src, [r.id for r in R])
# open the Drowned Road's east end
rs = src.index("{id:'roadsend'"); re_ = src.index(']}', rs)
block = src[rs:re_]; rows = block.split('\n')
for i in range(1, len(rows)):
    row = rows[i]
    if row.startswith('"') and 11 <= i - 1 <= 14: rows[i] = row[:-3] + '.",' if row.endswith('#",') else row
block = '\n'.join(rows); src = src[:rs] + block + src[re_:]
ins = src.index('\n];', rs)
src = src[:ins].rstrip(',') + ',\n' + '\n'.join(r.text() for r in R)[:-1] + src[ins:]
open(W, 'w').write(src)
print('rooms', len(R))
