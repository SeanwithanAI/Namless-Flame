// Progression budget along the story route: how much Ash, ore, talent points and healing the game hands out, and what a
// player who spends it sensibly has at each boss door (level, stats, weapon reinforcement, draughts, talents).
//   node tools/economy.js                 table, boss by boss
//   node tools/economy.js --json out.json the same, as saves-to-be for `agent.js bosses` (EXPECT=out.json)
// Assumptions: every room is cleared once and half its foes again (they return when you rest); every boss is Taken;
// Pell's wares are bought when he has them and you can pay; ore goes into the main weapon; the rest buys levels.
const fs = require('fs'), src = f => fs.readFileSync(__dirname + '/../game/src/' + f, 'utf8');
const TILE = 16, G = { save: { bosses: {} } }, EXTRA_LORE = {};
// read one `const NAME={...}` or `[...]` out of a source file by matching brackets (skipping strings)
const grab = (file, name) => { const t = src(file), i = t.indexOf('const ' + name + '=') + name.length + 7; let d = 0, q = null;
  for (let j = i; j < t.length; j++) { const c = t[j]; if (q) { if (c === '\\') j++; else if (c === q) q = null; continue }
    if (c === "'" || c === '"' || c === '`') q = c; else if (c === '{' || c === '[') d++; else if (c === '}' || c === ']') { if (--d === 0) return eval('(' + t.slice(i, j + 1) + ')') } } };
const EXTRA_ITEMS = grab('50_story.js', 'EXTRA_ITEMS'), SHOP = grab('50_story.js', 'SHOP'), EDEF = grab('30_entities.js', 'EDEF'), BOSSDEF = grab('40_bosses.js', 'BOSSDEF');
eval(src('10_world.js') + ';globalThis.init=initRooms;globalThis.ROOMS=ROOMS'); init();
// the game's own curves (keep in step with 30_entities.js and 60_game.js)
const soft = (n, a, b, c) => Math.min(n, 10) * a + Math.max(0, Math.min(n, 20) - 10) * b + Math.max(0, n - 20) * c;
const lvCost = L => Math.round(60 + 30 * L + 1.6 * L * L), WLV = .06, FORGE_ASH = 150, TCOST = [1, 1, 2, 2, 3];
// the route, in the order a player meets things; boss rooms are named by their boss
const ROUTE = ['crypt', 'catacombs', 'village', 'well', 'chapel', 'fields1', 'fields2', 'brann', 'undercroft', 'tower', 'belfry', 'camp', 'bridge', 'tollgate',
  'millroad', 'mill', 'sallow', 'kennels', 'pit', 'roadsend',
  'strand', 'saltgate', 'docks', 'fleet', 'flagship', 'cliffs', 'nave', 'loft', 'drowned', 'tide', 'grotto', 'harbour', 'lair', 'seagate', 'stair', 'lantern',
  'frozenstair', 'highpass', 'abbeygate', 'cloister', 'cellars', 'icefall', 'penance', 'shaft', 'whitewood', 'hollow', 'reliquary', 'glacierheart', 'belltower', 'bellchamber',
  'ropebridge', 'castlegate', 'bailey', 'oubliette', 'ramparts', 'hall', 'gallery', 'throne', 'wallstair', 'wall'];
// what Taking each boss gives beyond Ash and ore (REWARDS in 50_story.js)
const TAKE = { brann: { bonusHp: 20 }, sallow: { bonusSt: 15, bonusDmg: .08 }, ossian: { flask: 1 }, gnasher: { bonusHp: 25 }, captain: { bonusHp: 20, bonusDmg: .08 },
  morrow: { bonusHp: 20 }, matron: { bonusSt: 15, bonusDmg: .08 }, elda: { bonusHp: 25, flask: 1 }, twins: { bonusDmg: .1, tp: 1 }, gullet: { bonusHp: 20, flask: 1 },
  kerrin: { bonusHp: 25 }, stag: { bonusSt: 20, bonusDmg: .08 }, isolde: { bonusHp: 30, flask: 1, tp: 1 }, hroth: { bonusHp: 30, flask: 1 }, sentinel: { bonusDmg: .1, tp: 1 },
  corvin: { bonusHp: 30, bonusDmg: .08, flask: 1 }, shadow: { bonusHp: 40, bonusDmg: .1, flask: 1, tp: 1 } };
const STORY = ['brann', 'sallow', 'morrow', 'matron', 'elda', 'kerrin', 'stag', 'isolde', 'corvin', 'shadow'], TALENT_ORDER = ['o1', 'c1', 'h1', 'o2', 'h2', 'c2', 'o3', 'h3', 'c3', 'o4', 'h4', 'c4', 'o5', 'h5', 'c5'];
const st = { ash: 0, level: 1, vit: 0, end: 0, might: 0, ore: 0, wl: 0, tp: 0, maxFlasks: 3, bonusHp: 0, bonusSt: 0, bonusDmg: 0, bought: {}, talents: {}, bosses: {} };
const addF = () => { if (st.maxFlasks < 10) st.maxFlasks++; else st.flaskPow = (st.flaskPow || 0) + 1 };   // FLASK_CAP in 60_game.js
const stage = () => STORY.filter(b => st.bosses[b]).length;
function spend() {
  for (const it of SHOP) if (!st.bought[it.id] && stage() >= it.st && st.ash >= it.cost) { st.ash -= it.cost; st.bought[it.id] = 1; if (it.id.startsWith('vessel')) addF(); if (it.id === 'charm') st.bonusSt += 15; if (it.id === 'charm2') st.bonusSt += 20; if (it.ore) st.ore++ }
  while (st.wl < 6 && st.ore >= st.wl + 1 && st.ash >= FORGE_ASH * (st.wl + 1)) { st.ore -= st.wl + 1; st.ash -= FORGE_ASH * (st.wl + 1); st.wl++ }
  while (st.ash >= lvCost(st.level)) { st.ash -= lvCost(st.level); st.level++; st[['vit', 'might', 'end'][st.level % 3]]++ }
  for (const id of TALENT_ORDER) { const r = +id[1] - 1, prev = r === 0 || st.talents[id[0] + r]; if (!st.talents[id] && prev && st.tp >= TCOST[r]) { st.talents[id] = true; st.tp -= TCOST[r] } }
}
const rows = [], expect = {};
for (const id of ROUTE) {
  const r = ROOMS[id]; for (const sp of r.spawns) st.ash += Math.round(EDEF[sp.type].shards * 1.5);
  for (const it of r.itemList) { if (it.type === 'sigil') st.tp++; if (it.type === 'sigil3') st.tp += 3; if (it.type === 'fragment') addF(); if (it.type === 'ore') st.ore++; if (it.type === 'ashes') st.ash += it.n || 200 }
  spend();   // rest at the shrine before the boss
  if (r.boss && BOSSDEF[r.boss]) {
    const b = r.boss, hp = 100 + soft(st.vit, 12, 8, 4) + st.bonusHp, dmg = (1 + soft(st.might, .08, .05, .02) + st.bonusDmg) * (st.bought.whet ? 1.12 : 1) * (st.bought.whet2 ? 1.08 : 1) * (1 + WLV * st.wl);
    rows.push({ boss: b, level: st.level, HP: Math.round(hp * (st.talents.o3 ? 1.15 : 1)), 'damage x': +dmg.toFixed(2), 'weapon +': st.wl, draughts: st.maxFlasks + (st.flaskPow ? ' (+' + st.flaskPow * 8 + '% heal)' : ''), 'talents learned': Object.keys(st.talents).length, 'boss HP': BOSSDEF[b].hp });
    expect[b] = { level: st.level, vit: st.vit, end: st.end, might: st.might, wlv: { sword: st.wl }, maxFlasks: st.maxFlasks, flasks: st.maxFlasks, flaskPow: st.flaskPow || 0, bonusHp: st.bonusHp, bonusSt: st.bonusSt, bonusDmg: st.bonusDmg, bought: { ...st.bought }, talents: { ...st.talents } };
    st.bosses[b] = 1; st.ash += BOSSDEF[b].shards; st.ore++; const T = TAKE[b] || {};
    st.bonusHp += T.bonusHp || 0; st.bonusSt += T.bonusSt || 0; st.bonusDmg += T.bonusDmg || 0; if (T.flask) addF(); st.tp += T.tp || 0;
  }
}
console.table(rows);
console.log(`At the end: level ${st.level}, weapon +${st.wl}, ${Object.keys(st.talents).length} of 15 talents, ${st.tp} talent points unspent, ${st.ore} ore and ${st.ash} Ash left.`);
const j = process.argv.indexOf('--json'); if (j > 0) { fs.writeFileSync(process.argv[j + 1], JSON.stringify(expect, null, 1)); console.log('wrote', process.argv[j + 1]) }
