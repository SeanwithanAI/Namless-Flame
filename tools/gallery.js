// Character gallery: renders the player, every enemy, boss and NPC in key poses, enlarged,
// so art changes can be reviewed side by side. Needs Node's playwright.
// Usage:  ./build.sh && node tools/gallery.js [out.png] [scale] [rows, e.g. Player,Husk]
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const URL = 'file://' + path.resolve(__dirname, '../desktop/app/index.html');
const OUT = process.argv[2] || path.resolve(__dirname, '../shots/gallery.png');
const SCALE = +(process.argv[3] || 4), ONLY = process.argv[4] ? process.argv[4].split(',') : null;
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage();
  const errs = []; pg.on('pageerror', e => errs.push(String(e)));
  await pg.goto(URL); await pg.waitForTimeout(300);
  const data = await pg.evaluate(([S, ONLY]) => {
    const A = __api, G = __G, X = A.art; A.SET.tips = false;
    G.slot = 1; G.save = A.newSave(); G.save.hasDash = true; const r0 = A.ROOMS.village; A.startPlay('village', r0.shrine.x + 30, r0.shrine.y); G.ui = null;
    const CW = 64, CH = 70;                         // cell size in world px
    const P = (setup) => ({ kind: 'player', setup }), E = (type, setup) => ({ kind: 'enemy', type, setup }),
      B = (id, setup, w) => ({ kind: 'boss', id, setup, w }), N = (id) => ({ kind: 'npc', id });
    const atk = (arc, q) => p => { p.state = 'attack'; p.atk = { w: .06, a: .1, r: .2, arc }; p.t = .06 + .1 * q; };
    const rows = [
      ['Player', [P(p => {}), P(p => { p.vx = 128; p.runPh = 1.2 }), P(p => { p.vx = 128; p.runPh = 2.8 }), P(p => { p.onGround = false; p.vy = -200 }), P(p => { p.onGround = false; p.vy = 150 }),
        P(atk('h', 0)), P(atk('h', .6)), P(atk('h2', .6)), P(atk('t', .7)), P(p => { p.state = 'block' }), P(p => { p.state = 'roll'; p.t = .03 }), P(p => { p.state = 'roll'; p.t = .1 }), P(p => { p.state = 'roll'; p.t = .15 }), P(p => { p.state = 'roll'; p.t = .2 }), P(p => { p.state = 'roll'; p.t = .27 }), P(p => { p.state = 'heal'; p.t = .3 }), P(p => { p.state = 'hurt' }), P(p => { p.state = 'bow' }), P(p => { p.state = 'attack'; p.atk = { w: .3, a: .1, r: .3, arc: 'big', heavy: 1 }; p.t = .25 }), P(p => { p.state = 'attack'; p.atk = { w: .3, a: .1, r: .3, arc: 'big', heavy: 1 }; p.t = .36 }), P(p => { p.state = 'plunge'; p.onGround = false; p.vy = 400 })]],
      ['Husk', [E('husk', e => {}), E('husk', e => { e.vx = 30; e.anim = .3 }), E('husk', e => { e.state = 'windup' }), E('husk', e => { e.state = 'attack' }), E('husk', e => { e.state = 'windup'; e.step = 1 }), E('husk', e => { e.state = 'lungeW'; e.t = .4 }), E('husk', e => { e.state = 'lunge' })]],
      ['Hound', [E('hound', e => {}), E('hound', e => { e.state = 'chase'; e.anim = .2 }), E('hound', e => { e.state = 'windup' }), E('hound', e => { e.state = 'leap'; e.vy = -100 }), E('hound', e => { e.state = 'snapW' }), E('hound', e => { e.state = 'snap' }), E('hound', e => { e.state = 'retreat' })]],
      ['Archer', [E('archer', e => {}), E('archer', e => { e.state = 'windup'; e.t = .5 }), E('archer', e => { e.state = 'volleyW'; e.t = .8 }), E('archer', e => { e.state = 'hop' })]],
      ['Crow', [E('crow', e => {}), E('crow', e => { e.anim = .1 }), E('crow', e => { e.state = 'swoop' })]],
      ['Loyalist', [E('knight', e => {}), E('knight', e => { e.state = 'chase'; e.anim = .4 }), E('knight', e => { e.state = 'windup' }), E('knight', e => { e.state = 'attack' }), E('knight', e => { e.state = 'stagger' }), E('knight', e => { e.state = 'bashW' }), E('knight', e => { e.state = 'bash' }), E('knight', e => { e.state = 'sweepW' }), E('knight', e => { e.state = 'sweep'; e.t = .07 }), E('knight', e => { e.state = 'chargeW' }), E('knight', e => { e.state = 'charge'; e.anim = .3 })]],
      ['Dawnguard', [E('dawnguard', e => {}), E('dawnguard', e => { e.state = 'chase'; e.vx = 30; e.anim = .3 }), E('dawnguard', e => { e.state = 'windup' }), E('dawnguard', e => { e.state = 'lungeW' }), E('dawnguard', e => { e.state = 'lunge' })]],
      ['Warden', [E('warden', e => {}), E('warden', e => { e.state = 'aim'; e.t = .8 }), E('warden', e => { e.state = 'kick' })]],
      ['Wisp', [E('wisp', e => {}), E('wisp', e => { e.state = 'flare'; e.t = .5 })]],
      ['Deckhand', [E('deckhand', e => {}), E('deckhand', e => { e.state = 'chase'; e.vx = 30; e.anim = .3 }), E('deckhand', e => { e.state = 'windup' }), E('deckhand', e => { e.state = 'attack' }), E('deckhand', e => { e.state = 'chopW' })]],
      ['Acolyte', [E('acolyte', e => {}), E('acolyte', e => { e.state = 'sing'; e.t = .6 }), E('acolyte', e => { e.state = 'hymnW'; e.t = .5 })]],
      ['Lamprey', [E('lamprey', e => {}), E('lamprey', e => { e.state = 'lungeW' })]],
      ['Paladin', [E('paladin', e => {}), E('paladin', e => { e.state = 'chase'; e.vx = 30; e.anim = .3 }), E('paladin', e => { e.state = 'slamW'; e.t = .6 }), E('paladin', e => { e.state = 'slam' }), E('paladin', e => { e.state = 'bashW' })]],
      ['Penitent', [E('penitent', e => {}), E('penitent', e => { e.state = 'windup' }), E('penitent', e => { e.state = 'attack' }), E('penitent', e => { e.hp = 10 })]],
      ['Wolf', [E('wolf', e => {}), E('wolf', e => { e.state = 'chase'; e.vx = 60 }), E('wolf', e => { e.state = 'windup' }), E('wolf', e => { e.state = 'snapW' })]],
      ['Wraith', [E('wraith', e => {}), E('wraith', e => { e.state = 'volley'; e.t = .5 }), E('wraith', e => { e.state = 'diveW' })]],
      ['Pathfinder', [E('pathfinder', e => {}), E('pathfinder', e => { e.state = 'aim' }), E('pathfinder', e => { e.state = 'windup' }), E('pathfinder', e => { e.state = 'attack' })]],
      ['Sentry', [E('sentry', e => {}), E('sentry', e => { e.state = 'doubt' }), E('sentry', e => { e.state = 'windup' }), E('sentry', e => { e.state = 'attack' }), E('sentry', e => { e.state = 'bashW' })]],
      ['Morrow', [B('morrow', b => {}, 3), B('morrow', b => { b.state = 'cutlass'; b.t = .1 }, 3), B('morrow', b => { b.state = 'anchor'; b.t = .5 }, 3), B('morrow', b => { b.state = 'chain'; b.t = 1 }, 3), B('morrow', b => { b.state = 'broadside' }, 3), B('morrow', b => { b.phase = 2 }, 3)]],
      ['Matron', [B('matron', b => {}, 3), B('matron', b => { b.state = 'hymn'; b.t = .4 }, 3), B('matron', b => { b.state = 'requiem'; b.t = .5 }, 3), B('matron', b => { b.state = 'swoop'; b.t = .7 }, 3), B('matron', b => { b.phase = 2 }, 3)]],
      ['Elda', [B('elda', b => {}, 3), B('elda', b => { b.state = 'swing'; b.t = .1 }, 3), B('elda', b => { b.state = 'beam'; b.t = .7 }, 3), B('elda', b => { b.state = 'call' }, 3), B('elda', b => { b.phase = 2 }, 3)]],
      ['Twins', [B('twins', b => {}, 4), B('twins', b => { b.state = 'throw'; b.t = .3; b.o.state = 'hookW' }, 4), B('twins', b => { b.phase = 2; b.o.fallen = true }, 4)]],
      ['Gullet', [B('gullet', b => {}, 4), B('gullet', b => { b.state = 'bite'; b.t = .5 }, 4), B('gullet', b => { b.state = 'lure'; b.t = 1 }, 4)]],
      ['Kerrin', [B('kerrin', b => {}, 3), B('kerrin', b => { b.state = 'censer'; b.t = .1 }, 3), B('kerrin', b => { b.state = 'encase' }, 3), B('kerrin', b => { b.phase = 2 }, 3)]],
      ['Stag', [B('stag', b => {}, 4), B('stag', b => { b.state = 'charge'; b.t = .2 }, 4), B('stag', b => { b.phase = 2 }, 4)]],
      ['Isolde', [B('isolde', b => {}, 3), B('isolde', b => { b.state = 'lunge'; b.t = .6 }, 3), B('isolde', b => { b.state = 'stance' }, 3), B('isolde', b => { b.state = 'knell'; b.t = .3 }, 3)]],
      ['Hroth', [B('hroth', b => {}, 4), B('hroth', b => { b.state = 'fist'; b.t = .3 }, 4), B('hroth', b => { b.state = 'breath'; b.t = .6 }, 4)]],
      ['Sentinel', [B('sentinel', b => {}, 3), B('sentinel', b => { b.state = 'halberd'; b.t = .1 }, 3), B('sentinel', b => { b.state = 'burst'; b.t = .6 }, 3)]],
      ['Captain', [B('captain', b => {}, 3), B('captain', b => { b.state = 'thrust'; b.t = .6 }, 3), B('captain', b => { b.state = 'wall' }, 3), B('captain', b => { b.state = 'horn' }, 3), B('captain', b => { b.state = 'sweep'; b.t = .2 }, 3), B('captain', b => { b.phase = 2; b.state = 'brand'; b.t = .3 }, 3)]],
      ['Brann', [B('brann', b => {}, 3), B('brann', b => { b.state = 'sweep'; b.t = .5 }, 3), B('brann', b => { b.state = 'slam'; b.t = .8 }, 3), B('brann', b => { b.state = 'flock'; b.t = .3 }, 3), B('brann', b => { b.phase = 2 }, 3)]],
      ['Sallow', [B('sallow', b => {}, 2), B('sallow', b => { b.state = 'volley'; b.t = .3 }, 2), B('sallow', b => { b.state = 'roots'; b.t = .3 }, 2), B('sallow', b => { b.state = 'lullaby'; b.t = .5 }, 2), B('sallow', b => { b.phase = 2; b.state = 'volley' }, 2)]],
      ['Ossian', [B('ossian', b => {}, 2), B('ossian', b => { b.state = 'combo'; b.t = .3 }, 2), B('ossian', b => { b.state = 'heavy'; b.t = .5 }, 2), B('ossian', b => { b.state = 'stance'; b.t = .2 }, 2), B('ossian', b => { b.state = 'knell'; b.jumped = 1 }, 2), B('ossian', b => { b.state = 'spin'; b.t = .9; b.phase = 2 }, 2)]],
      ['Gnasher', [B('gnasher', b => {}, 2), B('gnasher', b => { b.state = 'prowl'; b.t = .3 }, 2), B('gnasher', b => { b.state = 'pounce'; b.t = .2 }, 2), B('gnasher', b => { b.state = 'howl'; b.t = .4 }, 2), B('gnasher', b => { b.state = 'breath'; b.t = .7 }, 3), B('gnasher', b => { b.phase = 2; b.state = 'prowl'; b.vx = 60 }, 3)]],
      ['Corvin', [B('corvin', b => {}, 3), B('corvin', b => { b.state = 'cuts'; b.t = .5 }, 3), B('corvin', b => { b.state = 'crosscut'; b.jumped = 1 }, 3), B('corvin', b => { b.state = 'whirl'; b.t = .8 }, 3), B('corvin', b => { b.state = 'call' }, 3)]],
      ['Shadow', [B('shadow', b => {}, 2), B('shadow', b => { b.state = 'combo'; b.t = .35 }, 2), B('shadow', b => { b.state = 'heavy'; b.t = .3 }, 2), B('shadow', b => { b.state = 'roll'; b.t = .12 }, 2), B('shadow', b => { b.state = 'draught' }, 2), B('shadow', b => { b.state = 'quake'; b.wpn = 'greatsword'; b.phase = 2; b.t = .2 }, 2), B('shadow', b => { b.state = 'bow' }, 2)]],
      ['Aldren', [B('aldren', b => {}, 3), B('aldren', b => { b.state = 'combo'; b.t = .5 }, 3), B('aldren', b => { b.phase = 2; b.state = 'dawnbreak'; b.t = .5 }, 3), B('aldren', b => { b.phase = 2; b.state = 'spent' }, 3), B('aldren', b => { b.helmOff = true; b.active = false }, 3), B('aldren', b => { b.phase = 3; b.last = 1; b.state = 'dash'; b.t = .1 }, 3), B('aldren', b => { b.state = 'held' }, 3), B('aldren', b => { b.state = 'lower'; b.helmOff = true }, 3)]],
      ['NPCs', ['halvard', 'maren', 'tobin', 'dace', 'pell', 'wynn', 'agna', 'kneel_a', 'kneel_b', 'kneel_c'].map(N)]].filter(r => !ONLY || ONLY.includes(r[0]));
    const big = ['Brann', 'Sallow', 'Ossian', 'Gnasher', 'Captain', 'Morrow', 'Matron', 'Elda', 'Twins', 'Gullet', 'Kerrin', 'Stag', 'Isolde', 'Hroth', 'Sentinel', 'Corvin', 'Shadow', 'Aldren'], RH = r => big.includes(r[0]) ? 120 : CH, Y0 = rows.map((r, i) => rows.slice(0, i).reduce((n, q) => n + RH(q), 0));
    const LW = 70, cols = Math.max(...rows.map(r => r[1].reduce((n, c) => n + (c.w || 1), 0)));
    const c = document.createElement('canvas'); c.width = (LW + cols * CW) * S; c.height = rows.reduce((n, r) => n + RH(r), 0) * S; const x = c.getContext('2d');
    x.fillStyle = '#5a5866'; x.fillRect(0, 0, c.width, c.height);
    const prev = X.setCtx(x);
    rows.forEach(([label, cells], ri) => {
      x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = ri % 2 ? '#625f6e' : '#57545f'; x.fillRect(0, Y0[ri] * S, c.width, RH(rows[ri]) * S);
      x.fillStyle = '#f0e6d8'; x.font = `${6 * S}px monospace`; x.fillText(label, 4 * S, (Y0[ri] + 12) * S);
      let col = 0;
      for (const cell of cells) {
        const w = cell.w || 1, wx = LW + (col + w / 2) * CW, wy = Y0[ri] + RH(rows[ri]) - 8; col += w;
        x.setTransform(S, 0, 0, S, 0, 0); x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(wx - CW * w / 2 + 2, wy, CW * w - 4, 1);
        x.imageSmoothingEnabled = false;
        if (cell.kind === 'player') { const p = new A.Player(wx, wy); G.player = p; p.onGround = true; p.anim = .4; cell.setup(p); for (let i = 0; i < 40; i++) { G.time += 1 / 60; X.updateCape(p, 1 / 60) } X.drawPlayer(p) }
        else if (cell.kind === 'enemy') { const e = new A.Enemy(cell.type, wx, wy, 'g'); e.anim = e.anim || 0; e.t = 0; cell.setup(e); e.hp = e.maxHp; e.flash = 0; X.drawEnemy(e) }
        else if (cell.kind === 'boss') { const bo = A.makeBoss(cell.id, wx, wy); bo.active = true; bo.anim = .5; cell.setup(bo); bo.flash = 0; G.player = new A.Player(wx - 200, wy); bo.draw(.5) }
        else X.drawNPC({ id: cell.id, x: wx, y: wy }, .5);
      }
    });
    X.setCtx(prev); return c.toDataURL('image/png');
  }, [SCALE, ONLY]);
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, Buffer.from(data.split(',')[1], 'base64'));
  console.log('wrote', OUT, errs.length ? errs : '');
  await b.close();
})();
