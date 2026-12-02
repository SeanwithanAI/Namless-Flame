// AI agent harness for The Nameless Flame.
//
//   node tools/agent.js serve [port]       Run the game headless and accept actions over HTTP (default port 8377):
//     curl -s localhost:8377/state                          -> JSON state readout
//     curl -s -d '{"hold":["KeyD"],"frames":30}' localhost:8377/act      hold keys for N frames
//     curl -s -d '{"tap":["KeyJ"],"frames":12,"shot":true}' localhost:8377/act   tap keys, step, screenshot
//     curl -s -d '{"js":"__api.startPlay(\"village\",1500,256)"}' localhost:8377/eval   setup / teleport
//   node tools/agent.js run [report.md]    Play Chapter I in order with the combat bot and write a report
//                                          (plus report_saves.json: the save at each boss door). TRIES=n sets tries.
//   node tools/agent.js bosses report_saves.json brann 10   Fight one boss 10 times from that save: win rate
//                                          (LEVEL=n raises the save to level n first).
//
// The game runs in manual mode (window.__manual): it only advances when the harness steps it, at 60 frames
// per second of game time, so the bot or an AI driving it can react frame by frame.
const path = require('path'), fs = require('fs'), http = require('http');
const { chromium } = require('playwright');
const URL = 'file://' + path.resolve(__dirname, '../desktop/app/index.html');

// ---------- in-page library: state readout, stepping, and the combat bot ----------
const LIB = String.raw`(() => {
const A = __api, G = __G, K = { left: 'KeyA', right: 'KeyD', jump: 'Space', attack: 'KeyJ', heavy: 'KeyH', block: 'KeyU', dodge: 'KeyK', heal: 'KeyR', up: 'KeyW', interact: 'KeyF', down: 'KeyS' };
const H = window.__H = { log: [], anomalies: [], passed: {} };
H.step = (hold = [], tap = [], frames = 1) => {
  for (let i = 0; i < frames; i++) { A.Input.down = {}; for (const k of hold) A.Input.down[k] = true; if (i === 0) for (const k of tap) { A.Input.down[k] = true; A.Input.taps[k] = true }
    A.update(1 / 60); A.Input.endFrame(); H.watch() } };
H.state = () => { const p = G.player, s = G.save, r = G.room; if (!p || !r) return { screen: G.state };
  const near = G.enemies.filter(e => !e.dead && Math.abs(e.cx - p.cx) < 320).map(e => ({ type: e.type, dx: Math.round(e.cx - p.cx), dy: Math.round(e.by - p.by), state: e.state, hp: Math.round(e.hp) }));
  const b = G.boss && !G.boss.dead ? { id: G.boss.id, active: G.boss.active, hp: Math.round(G.boss.hp), maxHp: G.boss.maxHp, phase: G.boss.phase, state: G.boss.state, dx: Math.round(G.boss.cx - p.cx), kneel: G.boss.kneel } : null;
  return { room: r.id, x: Math.round(p.cx), y: Math.round(p.by), tile: [Math.floor(p.cx / 16) - r.ox, Math.floor(p.by / 16) - r.oy - 1], hp: Math.round(p.hp), maxHp: p.maxHp(), st: Math.round(p.st), soul: Math.round(p.soul),
    pstate: p.state, onGround: p.onGround, dead: p.dead, flasks: s.flasks, shards: s.shards, level: s.level, tp: s.tp, ui: G.ui ? (G.ui.lines ? 'dialog' : 'menu') : null,
    enemies: near, boss: b, perils: G.perils.length, hazards: G.haz.length, bosses: Object.keys(s.bosses) } };
H.watch = () => { const p = G.player, r = G.room; if (!p || !r) return;
  if (!isFinite(p.x) || !isFinite(p.y)) H.anomaly('player position is not a number');
  const tx0 = Math.floor((p.x + 2) / 16), tx1 = Math.floor((p.x + p.w - 2) / 16), ty = Math.floor((p.y + p.h / 2) / 16);
  for (let tx = tx0; tx <= tx1; tx++) { const c = r.t[ty - r.oy] && r.t[ty - r.oy][tx - r.ox]; if (c === '#') { H.stuck = (H.stuck || 0) + 1; if (H.stuck === 30) H.anomaly('player inside a solid tile at tile ' + (tx - r.ox) + ',' + (ty - r.oy) + ' in ' + r.id); return } }
  H.stuck = 0;
  for (const e of G.enemies) if (!e.dead && (!isFinite(e.x) || !isFinite(e.y))) H.anomaly(e.type + ' position is not a number in ' + r.id) };
H.anomaly = m => { if (!H.anomalies.includes(m)) H.anomalies.push(m) };

// --- the combat bot ---
const BOSS_ATK = { brann: ['sweep', 'sweep2', 'slam', 'leap', 'hook', 'rain', 'flock'], sallow: ['volley', 'roots', 'beam', 'lullaby', 'crows'], ossian: ['combo', 'lunge', 'heavy', 'riposte', 'knell', 'spin', 'toll'],
  gnasher: ['bite', 'charge', 'pounce', 'howl', 'breath', 'frenzy'], captain: ['thrust', 'sweep', 'bash', 'horn', 'brand'],
  morrow: ['cutlass', 'anchor', 'chain', 'hook', 'broadside', 'surge'], matron: ['hymn', 'requiem', 'choir', 'high', 'swoop'], elda: ['swing', 'slam', 'beam', 'flare', 'wick'],
  twins: ['throw', 'double', 'thrust'], gullet: ['bite', 'lure', 'gulp', 'spit', 'thrash'],
  kerrin: ['censer', 'spikes', 'hail', 'encase', 'shatter'], stag: ['sweep', 'charge', 'stamp', 'leap'], isolde: ['flurry', 'lunge', 'riposte', 'veil', 'knell', 'danse'],
  hroth: ['fist', 'slam', 'boulder', 'breath'], sentinel: ['halberd', 'spin', 'charge', 'burst'],
  corvin: ['cuts', 'knives', 'lunge', 'crosscut', 'whirl', 'hearth'], shadow: ['combo', 'heavy', 'rise', 'airdash', 'bow', 'riposte', 'quake', 'hlunge'],
  aldren: ['combo', 'dash', 'crescent', 'riposte', 'blades', 'orbs', 'dive', 'dawnbreak', 'ring'] };
const E_TELL = ['windup', 'lungeW', 'snapW', 'kickW', 'bashW', 'sweepW', 'chargeW', 'attack', 'lunge', 'leap', 'snap', 'swoop', 'bash', 'sweep', 'charge', 'kick', 'flare'];
H.brain = { t: 0, cdRoll: 0 };
H.think = (focus) => { const p = G.player, b = G.boss && G.boss.active && !G.boss.kneel ? G.boss : null, B = H.brain, s = G.save; B.t++;
  if (B.cdRoll > 0) B.cdRoll--;
  const hold = [], tap = [];
  if (G.ui) { tap.push('Enter'); return { hold, tap } }
  if (p.dead) return { hold, tap };
  // pick a target
  let tg = b; if (!tg) { let best = 1e9; for (const e of G.enemies) { if (e.dead || (focus && !focus(e))) continue; const dy = e.cy - p.cy, d = Math.abs(e.cx - p.cx) + Math.abs(dy) * 1.5 + (dy < -70 ? 600 : 0); if (d < best) { best = d; tg = e } } }
  const away = d => d > 0 ? K.left : K.right, toward = d => d > 0 ? K.right : K.left;
  const roll = dir => { if (B.cdRoll > 0 || p.st < 18) return false; hold.push(dir); tap.push(K.dodge); B.cdRoll = 26; return true };
  // ground hazards: step out of their columns
  for (const h of G.haz) { if (h.kind === 'ring') { const d = Math.hypot(p.cx - h.x, p.cy - h.y); if (h.r < d && d - h.r < 22 && roll(toward(h.x - p.cx))) return { hold, tap }; continue }
    if (h.kind === 'scythe') { if (Math.abs(h.x + h.w / 2 - p.cx) < 70 && Math.sign(h.vx) === Math.sign(p.cx - h.x)) { if (h.y + h.h > p.by - 6) { tap.push(K.jump); hold.push(K.jump) } else { roll(away(h.x - p.cx)) } return { hold, tap } } continue }
    if (p.cx > h.x - 8 && p.cx < h.x + h.w + 8) { hold.push(p.cx < h.x + h.w / 2 ? K.left : K.right); return { hold, tap } } }
  // projectiles
  for (const q of G.proj) { if (q.friendly) continue; const dx = q.x - p.cx, close = Math.abs(dx) < 60 && Math.abs(q.y - p.cy) < 30 && Math.sign(q.vx || 1) === -Math.sign(dx || 1);
    if (!close) continue; if (q.kind === 'sheep' || q.kind === 'wave') { if (p.onGround) { tap.push(K.jump); hold.push(K.jump) } return { hold, tap } }
    if (q.kind !== 'hook') { hold.push(K.block); return { hold, tap } } else if (roll(away(dx))) return { hold, tap } }
  if (!tg && G.boss && !G.boss.active && !G.boss.kneel && !G.boss.dead) { hold.push(toward(G.boss.cx - p.cx)); return { hold, tap } }  // walk in to start the fight
  if (!tg) return { hold, tap };
  const dx = tg.cx - p.cx, adx = Math.abs(dx), ady = tg.by - p.by, hpF = p.hp / p.maxHp();
  // heal when low and there is room to drink
  const busy = b ? BOSS_ATK[b.id].includes(b.state) : E_TELL.includes(tg.state);
  if (hpF < .4 && s.flasks > 0 && p.onGround && (!busy || adx > 110) && p.state === 'normal') { if (adx < 90) hold.push(away(dx)); else tap.push(K.heal); return { hold, tap } }
  // defend
  if (b) { const atk = BOSS_ATK[b.id].includes(b.state), peril = b.perilous && b.perilous(b.state);
    if (atk && adx < (peril ? 140 : 100)) { if (peril || b.state === 'hook' || b.state === 'flock') { if (!roll(away(dx))) hold.push(away(dx)); return { hold, tap } } if (p.st > 15) { hold.push(K.block); if (dx) hold.push(toward(dx)); return { hold, tap } } roll(away(dx)); return { hold, tap } }
    if (b.state === 'stance' || (b.state === 'wall' && !(p.st > 40))) { if (adx < 70) hold.push(away(dx)); return { hold, tap } } }
  else if (E_TELL.includes(tg.state) && adx < (tg.type === 'wisp' ? 70 : 60) && Math.abs(ady) < 40) {
    if (tg.state === 'bashW' || tg.state === 'bash' || tg.type === 'wisp') { if (!roll(away(dx))) hold.push(away(dx)); return { hold, tap } }
    if (p.st > 12) { hold.push(K.block); return { hold, tap } } }
  // underwater: swim level with the target; get away from Gullet's lure before it shuts
  if (p.swim) { const vy = tg.cy - p.cy; if (vy < -10) hold.push(K.up); else if (vy > 10) hold.push(K.down);
    if (b && (b.state === 'lure' || b.state === 'gulp')) { hold.push(away(dx)); if (b.state === 'lure' && b.t > 1.2) roll(away(dx)); return { hold, tap } } }
  // attack or approach
  const reach = G.save.weapon === 'spear' ? 50 : 38, open = b ? (!BOSS_ATK[b.id].includes(b.state) || b.stunT > 0) : (!E_TELL.includes(tg.state) || tg.stunT > 0);
  if (adx < reach && Math.abs(ady) < 50) { if (p.state === 'normal' || p.state === 'attack') { if (dx) hold.push(toward(dx));
      const heavyOK = p.st > 35 && (tg.stunT > 0 || tg.state === 'recover' || tg.state === 'stun' || (tg.D && tg.D.guard) || (b && b.state === 'wall'));
      if (p.st > 14 && open || p.st > 30) tap.push(heavyOK && B.t % 3 === 0 ? K.heavy : K.attack) } return { hold, tap } }
  if (tg.D && tg.D.fly && ady < -24 && ady > -130 && adx < 50) { if (dx) hold.push(toward(dx));
    if (p.onGround) { tap.push(K.jump); hold.push(K.jump) } else if (p.vy > -20 && G.save.hasDJ && ady < -60 && !B.dj) { tap.push(K.jump); hold.push(K.jump); B.dj = 1 } else { hold.push(K.jump); if (Math.abs(tg.cy - p.cy) < 40) tap.push(K.attack) }
    if (p.onGround) B.dj = 0; return { hold, tap } }
  if (ady > 40 && adx < 140 && p.onGround && p.onOneWay && p.onOneWay()) { hold.push(K.down); if (B.t % 8 === 0) tap.push(K.jump); return { hold, tap } }
  if (adx > reach - 8) { const dir = Math.sign(dx), T = (x, y) => { const r = G.room, row = r.t[Math.floor(y / 16) - r.oy]; return row ? (row[Math.floor(x / 16) - r.ox] || '#') : '#' };
    hold.push(toward(dx));
    // jump spikes and gaps between the bot and its target; double-jump over wide ones
    const g1 = T(p.cx + dir * 14, p.by + 4), g2 = T(p.cx + dir * 30, p.by + 4), bad = c => c === '^' || c === '.';
    if (p.onGround && (bad(g1) || (g1 === '#' && bad(g2) && adx > 40)) && ady < 40) { tap.push(K.jump); hold.push(K.jump) }
    else if (!p.onGround && p.vy > 40 && G.save.hasDJ && bad(T(p.cx, p.by + 20)) && bad(T(p.cx, p.by + 40))) { tap.push(K.jump); hold.push(K.jump) }
    else if (!p.onGround && p.vy < 0) hold.push(K.jump) }
  if (p.hitWall && p.onGround && B.t % 20 === 0) { tap.push(K.jump); hold.push(K.jump) }
  return { hold, tap } };
// play until the predicate is true or the time runs out; returns a summary
H.play = (until, secs, focus) => { const p0 = G.player, s = G.save, f0 = s.flasks; let dmg = 0, hits = 0, deaths = 0, lastHp = p0.hp, frames = 0, perils = 0, wasDead = false;
  for (; frames < secs * 60; frames++) { const d = H.think(focus); H.step(d.hold, d.tap, 1); const p = G.player;
    if (p.dead && !wasDead) { deaths++; wasDead = true } if (!p.dead) wasDead = false;
    if (p.hp < lastHp) { dmg += lastHp - p.hp; hits++ } lastHp = p.hp; if (G.boss && G.boss.active) H.bossPct = Math.round(100 * G.boss.hp / G.boss.maxHp); perils += G.perils.filter(q => q.t === 0).length;
    if (until()) break }
  return { secs: +(frames / 60).toFixed(1), done: until(), dmg: Math.round(dmg), hits, deaths, flasksUsed: Math.max(0, f0 - s.flasks), perils } };
return 'ok' })()`;

async function boot(b) {
  const pg = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = []; pg.on('pageerror', e => errs.push(String(e)));
  await pg.goto(URL); await pg.waitForTimeout(400);
  await pg.evaluate(() => { window.__manual = true; __api.SET.tips = false });
  await pg.evaluate(LIB);
  return { pg, errs };
}

async function serve(port) {
  const b = await chromium.launch(), { pg, errs } = await boot(b);
  await pg.evaluate(() => { const A = __api, G = __G; G.slot = 1; G.save = A.newSave(); A.startPlay('crypt', A.ROOMS.crypt.start.x, A.ROOMS.crypt.start.y); G.ui = null });
  let n = 0;
  http.createServer(async (req, res) => { let body = ''; req.on('data', c => body += c); req.on('end', async () => {
    try { const q = body ? JSON.parse(body) : {}; let out;
      if (req.url === '/act') { await pg.evaluate(q => __H.step(q.hold || [], q.tap || [], q.frames || 1), q); out = await pg.evaluate(() => __H.state()) }
      else if (req.url === '/eval') { out = await pg.evaluate(q.js) }
      else out = await pg.evaluate(() => __H.state());
      if (q.shot) { await pg.evaluate(() => __api.draw(1)); const f = path.resolve(`agent_shot_${++n}.png`); await pg.screenshot({ path: f }); out = Object.assign({ shot: f }, out) }
      if (errs.length) out = Object.assign({ pageErrors: errs.splice(0) }, out);
      res.end(JSON.stringify(out)) } catch (e) { res.statusCode = 500; res.end(String(e)) } }) }).listen(port, () => console.log('agent harness on http://localhost:' + port));
}

// One fight or room, played by the bot in the page. [isBoss, id, where]
const ATTEMPT = ([boss, id, where]) => { const A = __api, G = __G, s = G.save, H = __H;
        const room = boss ? A.ROOM_LIST.find(r => r.boss === id) : A.ROOMS[id];
        if (boss && s.bosses[id]) return { skip: true };
        // abilities arrive in story order even if the bot meets things out of order
        if (s.bosses.brann || H.passed.brann) s.hasDJ = true; if (s.bosses.sallow || H.passed.sallow) s.hasDash = true;
        let x, y; if (boss) { y = room.bossPos.y; const solid = xx => { const row = room.t[Math.floor(y / 16) - room.oy]; return row && row[Math.floor(xx / 16) - room.ox] === '#' };
          x = [-110, -140, -80, 110, 140, 80].map(o => room.bossPos.x + o).find(xx => solid(xx) && solid(xx - 6) && solid(xx + 6)) ?? room.bossPos.x - 110 }
        else if (where === 'shrine' && room.shrine) { x = room.shrine.x + 20; y = room.shrine.y }
        else if (where === 'start' && room.start) { x = room.start.x; y = room.start.y }
        else { const ok = yy => room.t[yy][col] === '.' && room.t[yy - 1][col] === '.' && '#-'.includes(room.t[yy + 1][col]), fl = col => { if (where === 'deck') { for (let yy = 1; yy < room.h - 1; yy++) if (ok(yy)) return yy } for (let yy = room.h - 2; yy >= 1; yy--) if (room.t[yy][col] === '.' && room.t[yy - 1][col] === '.' && '#-'.includes(room.t[yy + 1][col])) return yy; return room.h - 2 };
          const col = where === 'east' ? room.w - 3 : where === 'top' ? Math.floor(room.w / 2) : 2, yy = where === 'top' ? 2 : fl(col); x = (room.ox + col) * 16 + 8; y = (room.oy + yy + 1) * 16 }
        G.ui = null; G.room = null; A.enterRoom(room); G.player.x = x - 5; G.player.y = y - 24; G.player.vx = G.player.vy = 0; A.camUpdate(1, true); G.boss && (G.boss.cool = 1);
        if (boss) { s.flasks = s.maxFlasks; G.player.hp = G.player.maxHp() }  // rest before a boss, as a player would
        // rest at the room's shrine like a player would, and spend Ash at it
        if (room.shrine && !boss) { s.shrine = { room: room.id }; s.flasks = s.maxFlasks; G.player.hp = G.player.maxHp(); s.killed = {}; A.enterRoom(room, true);
          G.player.x = x - 5; G.player.y = y - 24; while (s.shards >= 200 + s.level * 60) { s.shards -= 200 + s.level * 60; s.level++; s[['vit', 'might', 'end'][s.level % 3]]++ }
          for (const id of ['o1', 'c1', 'h1', 'o2', 'o3', 'h3', 'c3']) if (s.tp > 0 && !s.talents[id]) { s.talents[id] = true; s.tp-- } }
        // pick up anything in the room (sigils, fragments, caches) as a thorough player would
        for (const o of G.objs) if (o.kind === 'item') { G.player.x = o.x - 5; G.player.y = o.y - 24; H.step([], [], 2); while (G.ui) H.step([], ['Enter'], 2) }
        if (!boss) { G.player.x = x - 5; G.player.y = y - 24 }
        const start = { hp: G.player.hp, maxHp: G.player.maxHp(), lvl: s.level, flasks: s.flasks };
        const res = boss ? H.play(() => !!s.bosses[id] || G.player.dead, 480) : H.play(() => G.enemies.every(e => e.dead || Math.abs(e.cy - G.player.cy) > 90) || G.player.dead, 75);
        // let the death screen or the boss's mercy menu resolve
        for (let i = 0; i < 600 && (G.ui || G.player.dead); i++) H.step([], G.ui ? ['Enter'] : [], 1);
        const bh = boss ? (s.bosses[id] ? 0 : H.bossPct ?? null) : null; H.bossPct = null;
        return Object.assign({ id, start, bossHpLeftPct: bh, mercy: s.mercy[id] || null, enemiesLeft: G.enemies.filter(e => !e.dead).map(e => e.type).join(' ') }, res) };

// Chapter I in order. Travel between rooms is by teleport; all combat is played by the bot.
const ROUTE = [
  ['crypt', 'start'], ['catacombs', 'west'], ['village', 'shrine'], ['well', 'top'], ['chapel', 'shrine'], ['fields1', 'west'], ['fields2', 'shrine'],
  ['BOSS', 'brann'], ['undercroft', 'east'], ['tower', 'bottom'], ['BOSS', 'ossian'], ['camp', 'shrine'], ['bridge', 'deck'], ['BOSS', 'captain'],
  ['millroad', 'west'], ['mill', 'shrine'], ['BOSS', 'sallow'], ['kennels', 'west'], ['BOSS', 'gnasher'], ['roadsend', 'west']];
async function run(reportPath) {
  const b = await chromium.launch(), { pg, errs } = await boot(b), rows = [], saves = {};
  await pg.evaluate(() => { const A = __api, G = __G; G.slot = 1; G.save = A.newSave(); A.startPlay('crypt', A.ROOMS.crypt.start.x, A.ROOMS.crypt.start.y); G.ui = null });
  for (const [what, where] of ROUTE) {
    const boss = what === 'BOSS', id = boss ? where : what;
    for (let attempt = 1; attempt <= (+process.env.TRIES || 3); attempt++) {
      if (boss && !saves[id]) saves[id] = await pg.evaluate(() => JSON.stringify(__G.save));
      const r = await pg.evaluate(ATTEMPT, [boss, id, where]);
      if (r.skip) break;
      if (boss) await pg.evaluate(id => { __H.passed[id] = 1 }, id);  // if the bot can't beat a boss, grant its ability anyway so the rest of the route still gets tested
      rows.push(Object.assign({ attempt }, r)); console.log(JSON.stringify(Object.assign({ attempt }, r)));
      if (!r.deaths) break;
    }
  }
  const anomalies = await pg.evaluate(() => __H.anomalies), final = await pg.evaluate(() => __H.state());
  await pg.screenshot({ path: path.resolve('agent_final.png') });
  const md = ['# Agent playthrough of Chapter I', '', '| Room / boss | Try | Result | Time (s) | Damage taken | Hits | Deaths | Draughts used | Start HP | Level | Boss HP left | Enemies left |', '|---|---|---|---|---|---|---|---|---|---|---|---|',
    ...rows.map(r => `| ${r.id} | ${r.attempt} | ${r.deaths ? 'died' : r.done ? 'cleared' : 'timed out'} | ${r.secs} | ${r.dmg} | ${r.hits} | ${r.deaths} | ${r.flasksUsed} | ${r.start.hp}/${r.start.maxHp} | ${r.start.lvl} | ${r.bossHpLeftPct ?? ''} | ${r.enemiesLeft} |`),
    '', '## Anomalies', ...(anomalies.length ? anomalies.map(a => '- ' + a) : ['- none']), '', '## Page errors', ...(errs.length ? errs.map(e => '- ' + e) : ['- none']), '', '## Final state', '```', JSON.stringify(final, null, 1), '```'];
  fs.writeFileSync(reportPath, md.join('\n')); console.log('wrote', reportPath);
  const sf = reportPath.replace(/\.md$/, '') + '_saves.json'; fs.writeFileSync(sf, JSON.stringify(saves)); console.log('wrote', sf, '(the save at each boss door, for: bosses)'); await b.close();
}

// Fight one boss N times from the save the bot had at its door; reports the win rate.
async function bosses(saveFile, id, n) {
  const saves = JSON.parse(fs.readFileSync(saveFile, 'utf8'));
  // a boss the run never reached (Chapter II) fights from the last save the run had, with every ability
  if (!saves[id]) { const s = JSON.parse(saves.gnasher || Object.values(saves).pop()); Object.assign(s, { hasDJ: true, hasDash: true, hasGrapple: true, hasDive: true, hasClimb: true, hasShield: true, hasBow: true }); s.maxFlasks = Math.max(s.maxFlasks, 7); s.flasks = s.maxFlasks; saves[id] = JSON.stringify(s) }
  // EXPECT=file.json (from tools/economy.js --json): fight from the state the progression model expects at this boss door
  if (process.env.EXPECT) { const E = JSON.parse(fs.readFileSync(process.env.EXPECT, 'utf8'))[id]; if (E) { const s = JSON.parse(saves[id]); Object.assign(s, E); s.weapon = 'sword'; saves[id] = JSON.stringify(s) } }
  const b = await chromium.launch(), { pg } = await boot(b); let wins = 0; const left = [], secs = []; await pg.evaluate(() => { __H.dmgBy = {} });
  for (let i = 0; i < n; i++) {
    await pg.evaluate(([sv, lv]) => { const A = __api, G = __G; G.slot = 1; G.save = Object.assign(A.newSave(), JSON.parse(sv)); const s = G.save; while (s.level < lv) { s.level++; s[['vit', 'might', 'end'][s.level % 3]]++ } A.startPlay('crypt', A.ROOMS.crypt.start.x, A.ROOMS.crypt.start.y); G.ui = null; __H.passed = {};
      const P = G.player; if (!P._th) { P._th = P.takeHit; P.takeHit = function (d, ...r) { const hp = this.hp, out = this._th(d, ...r); if (G.boss && this.hp < hp) { const k = 'p' + G.boss.phase + ':' + G.boss.state; __H.dmgBy[k] = (__H.dmgBy[k] || 0) + Math.round(hp - this.hp) } return out } } }, [saves[id], +(process.env.LEVEL || 0)]);
    const r = await pg.evaluate(ATTEMPT, [true, id, '']); if (r.bossHpLeftPct === 0 && !r.deaths) wins++; left.push(r.bossHpLeftPct); secs.push(r.deaths ? Math.round(r.secs) : -Math.round(r.secs)) }
  const lvl = Math.max(JSON.parse(saves[id]).level, +(process.env.LEVEL || 0));
  console.log(JSON.stringify({ id, level: lvl, fights: n, wins, winRate: +(wins / n).toFixed(2), bossHpLeftPct: left, secs, damageTakenBy: await pg.evaluate(() => Object.fromEntries(Object.entries(__H.dmgBy).sort((a, b) => b[1] - a[1]))) })); await b.close();
}

const [mode, arg] = process.argv.slice(2);
const rest = process.argv.slice(4);
if (mode === 'serve') serve(+(arg || 8377)); else if (mode === 'run') run(arg || 'agent_report.md'); else if (mode === 'bosses') bosses(arg, rest[0], +(rest[1] || 10));
else console.log('usage: node tools/agent.js serve [port] | run [report.md] | bosses <report_saves.json> <boss> [fights]');
