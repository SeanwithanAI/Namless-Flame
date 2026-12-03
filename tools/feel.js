// Combat feel check: drives the built game with real key presses and prints, in 60 fps frames,
// how quickly each action can follow another. Needs Node's playwright (npm i -g playwright, or the desktop/ install).
// Usage:  ./build.sh && node tools/feel.js
const path = require('path');
const { chromium } = require('playwright');
const URL = 'file://' + path.resolve(__dirname, '../desktop/app/index.html');
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage();
  const errs = []; pg.on('pageerror', e => errs.push(String(e)));
  await pg.goto(URL); await pg.waitForTimeout(400);
  const R = await pg.evaluate(() => {
    const A = __api, G = __G; A.SET.tips = false;
    const step = n => { for (let i = 0; i < n; i++) { G.ui = null; A.update(1 / 60); A.Input.endFrame(); } };
    const fresh = () => { G.ui = null; G.slot = 1; G.save = A.newSave(); const r = A.ROOMS.crypt; A.startPlay('crypt', r.shrine.x + 60, r.shrine.y); G.enemies = []; step(30); };
    const press = k => { A.Input.down[k] = true; A.Input.taps[k] = true; }, rel = k => { delete A.Input.down[k]; };
    const tap = k => { press(k); step(1); rel(k); };
    const until = (cond, max = 90) => { for (let i = 1; i <= max; i++) { step(1); if (cond()) return i; } return null; };
    const P = () => G.player, R = {};
    fresh(); tap('KeyJ'); press('KeyU'); R['attack -> shield up'] = until(() => P().state === 'block') + 1; rel('KeyU');
    fresh(); tap('KeyJ'); tap('KeyK'); R['attack -> roll'] = until(() => P().state === 'roll') + 2;
    fresh(); tap('KeyK'); step(6); tap('KeyK'); let last = 0; R['roll -> second roll (pressed at frame 7)'] = null;
    for (let i = 1; i <= 40; i++) { step(1); if (P().state === 'roll' && P().t < last) { R['roll -> second roll (pressed at frame 7)'] = 8 + i; break } last = P().t; }
    fresh(); P().takeHit(10, P().cx + 10); step(3); tap('KeyK'); const h = until(() => P().state === 'roll', 60); R['hit -> roll out'] = h === null ? null : h + 4;
    fresh(); tap('KeyK'); step(2); const x0 = P().x; G.slowT = 0.2; step(6); R['roll px in 6 slow-mo frames'] = Math.round(Math.abs(P().x - x0));
    // roll one way, then hold the other way and attack: how soon does a hit come out facing back?
    fresh(); press('KeyD'); tap('KeyK'); step(4); rel('KeyD'); press('KeyA'); tap('KeyJ'); const rh = until(() => P().state === 'attack' && P().face === -1); R['roll right -> hit facing left'] = rh === null ? 'never' : rh + 6;
    R['  ...drift the old way during that hit (px)'] = Math.round(Math.max(0, (() => { const x0 = P().x; step(10); return P().x - x0 })())); rel('KeyA');
    fresh(); press('KeyD'); tap('KeyK'); step(8); rel('KeyD'); press('KeyA'); R['roll right, hold left -> facing left'] = until(() => P().state === 'normal' && P().face === -1) + 9; rel('KeyA');
    return R;
  });
  for (const [k, v] of Object.entries(R)) console.log(k.padEnd(42), v === null ? 'never' : v);
  if (errs.length) console.log('page errors:', errs);
  const broken = Object.entries(R).filter(([k, v]) => v === null).map(([k]) => k);
  if (broken.length) console.log('FAIL, these never happen:', broken.join(', '));
  await b.close(); process.exit(errs.length || broken.length ? 1 : 0);
})();
