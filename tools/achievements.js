// Steam achievement icons and the Steamworks setup sheet, made from the game's own art.
// For every achievement in ACH (game/src/50_story.js) it renders a 256x256 PNG (the size Steamworks recommends) and a
// grey "locked" version, writes steam/achievements/, a contact sheet for review, and docs/STEAM_ACHIEVEMENTS.md.
// Usage:  ./build.sh && node tools/achievements.js
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(ROOT, 'steam', 'achievements');
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage(); const errs = []; pg.on('pageerror', e => errs.push(String(e)));
  await pg.goto('file://' + path.join(ROOT, 'desktop/app/index.html')); await pg.waitForTimeout(300);
  const res = await pg.evaluate(() => {
    const A = __api, G = __G, X = A.art; A.SET.tips = false; G.slot = 0; G.save = A.newSave(); G.save.hasDash = true;
    const r0 = A.ROOMS.village; A.startPlay('village', r0.shrine.x + 30, r0.shrine.y); G.ui = null;
    const S = 256, COL = { boss: [216, 88, 74], story: [255, 207, 138], mercy: [138, 184, 232], explore: [154, 208, 138], combat: [216, 208, 192] };
    // subjects are drawn with their feet at world (0, 0); `fit` is the size in world units that should fill the medallion
    const player = (setup, x = 0) => () => { const p = new A.Player(x, 0); G.player = p; p.onGround = true; p.anim = .4; setup && setup(p); for (let i = 0; i < 40; i++) { G.time += 1 / 60; X.updateCape(p, 1 / 60) } X.drawPlayer(p) };
    const boss = (id, setup, x = 0) => () => { const o = A.makeBoss(id, x, 0); o.active = true; o.anim = .5; setup && setup(o); o.flash = 0; G.player = new A.Player(x - 200, 0); try { o.draw(.5) } finally { G.ghost = null } };
    const npc = (id, x = 0) => () => X.drawNPC({ id, x, y: 0 }, .5);
    const lore = (id, x = 0) => () => X.drawLore({ id, x, y: 0 }, .5);
    const ctx = () => window.__actx;
    const ember = (r = 18, y = -16) => () => { const c = ctx(); c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 26; i++) { const a = i * 2.4, d = (i % 7) * r / 7; c.fillStyle = i % 3 ? 'rgba(255,140,50,.5)' : 'rgba(255,220,150,.7)'; c.fillRect(Math.cos(a) * d - 1, y + Math.sin(a) * d * 1.3 - 1, 2, 2) }
      const g = c.createRadialGradient(0, y, 0, 0, y, r); g.addColorStop(0, 'rgba(255,240,200,.95)'); g.addColorStop(.35, 'rgba(255,150,60,.6)'); g.addColorStop(1, 'rgba(255,90,30,0)'); c.fillStyle = g; c.fillRect(-r, y - r, r * 2, r * 2); c.restore() };
    const flask = (lit) => () => { const c = ctx(); c.fillStyle = '#2a2026'; c.beginPath(); c.ellipse(0, -7, 7, 7, 0, 0, 7); c.fill(); c.fillRect(-2.5, -19, 5, 7); c.fillStyle = '#6a4a2a'; c.fillRect(-3, -21, 6, 3);
      if (lit) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = 'rgba(255,140,50,.85)'; c.beginPath(); c.ellipse(0, -6, 5.6, 5, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(255,230,170,.9)'; c.beginPath(); c.ellipse(-1.5, -8, 2, 1.6, 0, 0, 7); c.fill(); c.restore() }
      else { c.strokeStyle = '#8a7a6a'; c.lineWidth = .6; c.beginPath(); c.moveTo(-3, -11); c.lineTo(0, -7); c.lineTo(-2, -3); c.lineTo(1, 0); c.stroke() } };
    const label = (t, y = -2, size = 13) => () => { const c = ctx(); c.save(); c.font = `bold ${size}px monospace`; c.textAlign = 'center'; c.lineWidth = 3; c.strokeStyle = '#120c0e'; c.strokeText(t, 0, y); c.fillStyle = '#fff0d8'; c.fillText(t, 0, y); c.restore() };
    const weapons = () => () => { const c = ctx(); for (const [w, a, len, dx] of [['scythe', -2.5, 20, -9], ['greatsword', -2.2, 19, -6], ['spear', -1.57, 24, 0], ['sword', -.95, 13, 6], ['daggers', -.7, 8, 10]]) { c.save(); c.translate(dx, -2); X.weaponShape(w, a, len); c.restore() } };
    const sun = () => () => { const c = ctx(); c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = 'rgba(255,220,150,.9)'; c.beginPath(); c.arc(0, -10, 7, Math.PI, 0); c.fill(); for (let i = 0; i < 9; i++) { const a = Math.PI + i * Math.PI / 8; c.fillRect(Math.cos(a) * 11 - .8, -10 + Math.sin(a) * 11 - .8, 1.6, 1.6); c.fillStyle = 'rgba(255,190,110,.8)'; c.fillRect(Math.cos(a) * 15 - .6, -10 + Math.sin(a) * 15 - .6, 1.2, 1.2); c.fillStyle = 'rgba(255,220,150,.9)' } c.restore(); c.fillStyle = '#1a1214'; c.fillRect(-22, -10, 44, 12) };
    const rune = () => () => { const c = ctx(); c.save(); c.strokeStyle = '#ffe0a0'; c.lineWidth = 1.6; c.translate(0, -12); c.rotate(Math.PI / 4); c.strokeRect(-8, -8, 16, 16); c.rotate(-Math.PI / 4); c.beginPath(); c.moveTo(0, -9); c.lineTo(0, 9); c.moveTo(-5, -3); c.lineTo(5, 3); c.stroke(); c.globalCompositeOperation = 'lighter'; c.fillStyle = 'rgba(255,200,120,.25)'; c.beginPath(); c.arc(0, 0, 13, 0, 7); c.fill(); c.restore() };
    const many = (...fs) => () => fs.forEach(f => f());
    const SPEC = {
      BOSS_BRANN: [boss('brann', o => { o.phase = 2 }), 78], BOSS_OSSIAN: [boss('ossian', o => { o.state = 'heavy'; o.t = .5 }), 56], BOSS_GNASHER: [boss('gnasher', o => { o.state = 'howl'; o.t = .4 }), 70],
      BOSS_CAPTAIN: [boss('captain', o => { o.state = 'horn' }), 64], BOSS_SALLOW: [boss('sallow', o => { o.state = 'lullaby'; o.t = .5 }), 70], BOSS_MORROW: [boss('morrow', o => { o.state = 'anchor'; o.t = .5 }), 70],
      BOSS_MATRON: [boss('matron', o => { o.state = 'requiem'; o.t = .5 }), 78], BOSS_TWINS: [boss('twins', o => { o.x = 4; o.o.x = -22; o.o.y = o.y; o.o.face = 1 }), 72], BOSS_GULLET: [boss('gullet', o => { o.state = 'lure'; o.t = 1 }), 92],
      BOSS_ELDA: [boss('elda', o => { o.state = 'beam'; o.t = .7 }), 64], BOSS_KERRIN: [boss('kerrin', o => { o.state = 'censer'; o.t = .1 }), 70], BOSS_STAG: [boss('stag', o => { o.phase = 2 }), 92],
      BOSS_HROTH: [boss('hroth', o => { o.state = 'fist'; o.t = .3 }), 108], BOSS_SENTINEL: [boss('sentinel', o => { o.state = 'burst'; o.t = .6 }), 66], BOSS_ISOLDE: [boss('isolde', o => { o.state = 'stance' }), 58],
      BOSS_CORVIN: [boss('corvin', o => { o.state = 'crosscut'; o.jumped = 1 }), 60], BOSS_SHADOW: [boss('shadow', o => { o.state = 'heavy'; o.t = .3 }), 46], BOSS_ALDREN: [boss('aldren', o => { o.phase = 2; o.state = 'dawnbreak'; o.t = .5 }), 74],
      STORY_NAME: [() => { G.save.flags.revealed = 1; lore('gallery_portrait')(); G.save.flags.revealed = 0 }, 30],
      END_ASH: [many(player(p => { p.state = 'kneel'; p.face = 1 }, -14), boss('aldren', o => { o.state = 'lower'; o.helmOff = true; o.active = false }, 16)), 64],
      END_FALL: [many(lore('tomb'), ember(10, -14)), 34], END_TYRANT: [boss('shadow', o => { o.phase = 2; o.state = 'guard' }), 44], END_ALL: [sun(), 40],
      MERCY_FIRST: [npc('kneel_b'), 34], MERCY_ALL: [many(npc('kneel_a', -18), npc('kneel_b', 0), npc('kneel_c', 18)), 56], TAKE_ALL: [many(ember(22, -14), player(p => { p.state = 'heal' })), 46],
      SIGILS_ALL: [rune(), 34], LORE_ALL: [lore('cata_ledger'), 22], WEAPONS_ALL: [weapons(), 40], ORE_MAX: [many(ember(12, -12), () => { const c = ctx(); c.save(); c.translate(-4, -4); X.weaponShape('sword', -.8, 16); c.restore() }, label('+6', 0)), 40],
      FLASK_MAX: [many(flask(true), label('10', 1)), 30], LEVEL_20: [many(ember(16, -14), label('20', -6)), 40], TALENT_CAP: [many(rune(), label('V', -7, 11)), 34], ARTS_ALL: [many(ember(20, -14), rune(), label('XII', -6, 9)), 40],
      PARRY_50: [player(p => { p.state = 'block'; p.parryFx = .18; p.face = 1 }), 36], FLAWLESS: [player(p => { p.state = 'attack'; p.atk = { w: .06, a: .1, r: .2, arc: 'big1', heavy: true }; p.t = .14; p.face = 1 }), 40],
      ARMOUR_ALL: [many(player(p => { G.save.armour = 'bellward'; p.state = 'block'; p.face = 1 }), () => { G.save.armour = 'tunic' }), 36],
      HEROIC_FIRST: [boss('brann', o => { o.phase = 2; o.heroic = true; G.ghost = { a: .8, c: '#ffd9a0' } }), 78], HEROIC_ALL: [boss('aldren', o => { o.phase = 2; o.state = 'stance'; G.ghost = { a: .7, c: '#ffd9a0' } }), 66],
      NO_DRAUGHT: [flask(false), 30], DEATHS_50: [many(lore('tomb'), label('50', -11)), 34], NGPLUS: [many(lore('tomb'), ember(9, -16), label('NG+', -24, 9)), 40]
    };
    const out = {};
    for (const a of A.ACH) {
      const sp = SPEC[a.id]; if (!sp) { out[a.id] = { err: 'no icon spec' }; continue }
      const c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'); window.__actx = x; const prev = X.setCtx(x);
      const [r, g, bl] = COL[a.cat], k = S / 2;
      const bg = x.createRadialGradient(k, k * .9, 10, k, k, k); bg.addColorStop(0, `rgb(${r * .32 | 0},${g * .26 | 0},${bl * .26 | 0})`); bg.addColorStop(1, '#0a0608'); x.fillStyle = bg; x.fillRect(0, 0, S, S);
      x.save(); x.beginPath(); x.arc(k, k, k - 14, 0, 7); x.clip();
      const sc = (S - 64) / sp[1]; x.setTransform(sc, 0, 0, sc, k, k + sp[1] * sc * .4); x.imageSmoothingEnabled = false;
      try { sp[0]() } catch (e) { out[a.id] = { err: String(e) } }
      x.restore(); x.setTransform(1, 0, 0, 1, 0, 0);
      x.lineWidth = 10; x.strokeStyle = '#120c0e'; x.beginPath(); x.arc(k, k, k - 12, 0, 7); x.stroke();
      x.lineWidth = 5; x.strokeStyle = `rgb(${r},${g},${bl})`; x.beginPath(); x.arc(k, k, k - 12, 0, 7); x.stroke();
      x.lineWidth = 1.5; x.strokeStyle = 'rgba(255,240,220,.5)'; x.beginPath(); x.arc(k, k, k - 16, 0, 7); x.stroke();
      X.setCtx(prev);
      const on = c.toDataURL('image/png'), d = x.getImageData(0, 0, S, S), p = d.data;
      for (let i = 0; i < p.length; i += 4) { const v = (p[i] * .3 + p[i + 1] * .59 + p[i + 2] * .11) * .5; p[i] = p[i + 1] = p[i + 2] = v }
      x.putImageData(d, 0, 0); out[a.id] = Object.assign(out[a.id] || {}, { on, off: c.toDataURL('image/png') });
    }
    return { out, list: A.ACH };
  });
  fs.mkdirSync(OUT, { recursive: true });
  const bad = [];
  for (const [id, r] of Object.entries(res.out)) { if (r.err) bad.push(id + ': ' + r.err); if (!r.on) continue;
    fs.writeFileSync(path.join(OUT, id + '.png'), Buffer.from(r.on.split(',')[1], 'base64'));
    fs.writeFileSync(path.join(OUT, id + '_locked.png'), Buffer.from(r.off.split(',')[1], 'base64')) }
  // a contact sheet of every icon, for review
  const sheet = await pg.evaluate(async (out) => { const ids = Object.keys(out).filter(k => out[k].on), n = 8, s = 128, c = document.createElement('canvas'); c.width = n * s; c.height = Math.ceil(ids.length / n) * s; const x = c.getContext('2d');
    for (let i = 0; i < ids.length; i++) { const im = new Image(); im.src = out[ids[i]].on; await im.decode(); x.drawImage(im, (i % n) * s, Math.floor(i / n) * s, s, s) } return c.toDataURL('image/png') }, res.out);
  fs.writeFileSync(path.join(OUT, '..', 'achievements_sheet.png'), Buffer.from(sheet.split(',')[1], 'base64'));
  // the Steamworks sheet
  const rows = res.list.map(a => `| \`${a.id}\` | ${a.name} | ${a.desc} | ${a.hidden ? 'yes' : ''} | \`${a.id}.png\` / \`${a.id}_locked.png\` |`).join('\n');
  fs.writeFileSync(path.join(ROOT, 'docs', 'STEAM_ACHIEVEMENTS.md'), `# Steam achievements

Generated by \`node tools/achievements.js\` from \`ACH\` in \`game/src/50_story.js\`. Do not edit by hand: change \`ACH\`
(and its check in \`ACH_TEST\`, \`game/src/60_game.js\`) and run the tool again.

## Setting them up in Steamworks
1. In the Steamworks partner site open the app, then **Stats & Achievements → Achievements**.
2. Add one achievement per row below. **API Name** must match exactly (the game unlocks them by that name).
   Fill in the display name and description. Tick **Hidden** where the table says so: those spoil the twist.
3. Upload \`steam/achievements/<API name>.png\` as the achieved icon and \`<API name>_locked.png\` as the unachieved
   one (256x256 PNG; Steamworks can also generate the grey one from the achieved icon).
4. Publish the changes (**Publish** tab). Achievements only reach players once published.

## How the game reports them
The game keeps its own record of achievements (field menu → Achievements, or the title screen) and, when it runs on
Steam, the desktop shell (\`desktop/main.js\`) unlocks the same API names through steamworks.js. It sees Steam when
Steam starts the game (Steam sets \`SteamAppId\`), or, for testing outside Steam, from a \`steam_appid.txt\` holding the
App ID next to the executable or in \`desktop/\` (never ship that file). Achievements earned before Steam was available
are sent the next time the game starts on Steam.

## The list (${res.list.length})
| API name | Name | Description | Hidden | Icons |
|---|---|---|---|---|
${rows}
`);
  console.log('wrote', Object.keys(res.out).length, 'icons to', path.relative(ROOT, OUT), bad.length ? bad : '', errs.length ? errs : '');
  await b.close(); process.exit(bad.length || errs.length ? 1 : 0);
})();
