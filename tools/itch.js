// Store-page images for itch.io, Steam or the README: a 630x500 cover (PNG), a 1280x720 banner of the title art (JPEG)
// and 1920x1080 screenshots (JPEG), rendered from the game. Only Chapters I-III appear, so nothing spoils the castle.
// Usage: ./build.sh && node tools/itch.js
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(ROOT, 'itch');
const SHOTS = [
  // [file, room, where the player stands (tiles from the room's left, or 'shrine'/'boss'), setup run before the frames, frames to run]
  ['1_wenhollow', 'village', 'shrine', `G.player.face=1`, 40],
  ['2_brann', 'brann', 'boss', `const b=G.boss;b.state='flock';b.t=0;b.hitDone=true`, 150],
  ['3_elda', 'lantern', 'boss', `const b=G.boss;b.phase=2;b.state='beam';b.t=.6`, 40],
  ['4_matron', 'loft', 'boss', `const b=G.boss;b.state='requiem';b.t=.5`, 50],
  ['5_isolde', 'bellchamber', 'boss', `const b=G.boss;b.phase=2;b.state='knell';b.t=.5`, 45],
  ['6_peaks', 'highpass', [21, 8], `G.player.face=1`, 70],
  ['7_docks', 'docks', [14, 12], `G.player.face=1`, 60],
  // the field menu: Ember Arts with three slotted, and the map of Chapters I-II zoomed in on the village
  ['8_arts', 'village', 'shrine', `for(const id of ['wave','shot','kindle','burst','lance','ward','blades'])G.save.arts[id]=true;G.save.artSlots=['wave','lance','ward'];G.fieldTab=3;A.openUI(A.FieldMenu())`, 30],
  ['9_map', 'village', 'shrine', `for(const r of A.ROOM_LIST.slice(0,36))G.save.visited[r.id]=true;G.mapView={z:2.4};G.fieldTab=1;A.openUI(A.FieldMenu())`, 40],
];
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch(); const errs = [];
  const pg = await b.newPage({ viewport: { width: 1920, height: 1080 } }); pg.on('pageerror', e => errs.push(String(e)));
  await pg.goto('file://' + path.join(ROOT, 'desktop/app/index.html')); await pg.waitForTimeout(400);
  await pg.evaluate(() => { window.__manual = true });
  for (const [file, room, at, setup, frames] of SHOTS) {
    await pg.evaluate(([room, at, setup, frames]) => {
      const A = __api, G = __G; A.SET.tips = false; G.ui = null; G.slot = 0; G.save = A.newSave();
      Object.assign(G.save, { level: 12, vit: 5, hasDJ: true, hasDash: true, hasGrapple: true, hasDive: true, hasClimb: true, hasBow: true, shards: 2480, maxFlasks: 6, flasks: 5 });
      const r = A.ROOMS[room]; let x, y;
      if (at === 'shrine') { x = r.shrine.x + 40; y = r.shrine.y } else if (at === 'boss') { x = r.bossPos.x - 120; y = r.bossPos.y } else { x = (r.ox + at[0]) * 16; y = (r.oy + at[1] + 1) * 16 }
      A.startPlay(room, x, y); G.ui = null; G.banner = null; G.tip = null;
      if (G.boss) { G.cine = null; G.boss.active = true; G.boss.cool = 99 }
      for (let i = 0; i < 20; i++) { A.update(1 / 60); A.Input.endFrame() }
      eval(setup);
      const p = G.player; for (let i = 0; i < frames; i++) { p.inv = .5; A.update(1 / 60); A.Input.endFrame(); p.hp = Math.max(p.hp, p.maxHp() * .8); G.banner = null }
      p.inv = 0; p.flash = 0; if (p.state === 'hurt') p.state = 'normal'; A.draw(1);   // the hero untouched in every shot
    }, [room, at, setup, frames]);
    await pg.screenshot({ path: path.join(OUT, file + '.jpg'), type: 'jpeg', quality: 92 });
  }
  // the cover: the title screen (castle, red moon, the ash-haired figure on the hill), cropped to 630x500
  const cp = await b.newPage({ viewport: { width: 1600, height: 1200 } });
  await cp.goto('file://' + path.join(ROOT, 'desktop/app/index.html')); await cp.waitForTimeout(400);
  await cp.evaluate(() => { window.__manual = true; const A = __api, G = __G; G.state = 'title'; G.ui = null; for (let i = 0; i < 135; i++) { A.update(1 / 60); A.Input.endFrame() } A.draw(1) });   // 135 frames: the 'press any key' blink is off
  const full = await cp.screenshot();
  const cover = await cp.evaluate(async (png) => { const im = new Image(); im.src = 'data:image/png;base64,' + png; await im.decode();
    const c = document.createElement('canvas'); c.width = 630; c.height = 500; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high';
    const sh = 1110, sw = sh * 630 / 500; x.drawImage(im, 0, 0, sw, sh, 0, 0, 630, 500); return c.toDataURL('image/png').split(',')[1] }, full.toString('base64'));
  fs.writeFileSync(path.join(OUT, 'cover.png'), Buffer.from(cover, 'base64'));
  // the banner (README header): the whole title art with the game's name, without the prompt or the version line
  const bp = await b.newPage({ viewport: { width: 1280, height: 720 } });
  await bp.goto('file://' + path.join(ROOT, 'desktop/app/index.html')); await bp.waitForTimeout(400);
  await bp.evaluate(() => { window.__manual = true; const A = __api, G = __G; G.state = 'title'; G.ui = null; A.Title.clean = true; for (let i = 0; i < 135; i++) { A.update(1 / 60); A.Input.endFrame() } A.draw(1) });
  await bp.screenshot({ path: path.join(OUT, 'banner.jpg'), type: 'jpeg', quality: 90 });
  console.log('wrote', SHOTS.length, 'screenshots, cover.png and banner.jpg to itch/', errs.length ? errs : '');
  await b.close(); process.exit(errs.length ? 1 : 0);
})();
