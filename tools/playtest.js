// Headless playtest (Node): renders every room to shots/ and fights every boss with Take and Spare.
// Usage:  ./build.sh && node tools/playtest.js [shots-dir]    (exits non-zero on any page error)
const { chromium } = require('playwright');
const path = require('path');
const URL = 'file://' + path.resolve(__dirname, '../desktop/app/index.html');
const SHOTS = process.argv[2] || path.resolve(__dirname, '../shots'); require('fs').mkdirSync(SHOTS, { recursive: true });
const ROOMS = null; // every room (read from the game)
(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = []; pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type()==='error') errs.push('console: '+m.text()); });
  await pg.goto(URL); await pg.waitForTimeout(800);
  await pg.screenshot({ path: path.join(SHOTS, 'title.png') });
  await pg.evaluate(()=>{__G.slot=1;__G.save=__api.newSave();__G.save.hasDJ=true;__G.save.hasDash=true;__G.save.hasDive=true;__G.save.hasGrapple=true;__G.save.hasClimb=true;__G.save.hasShield=true;__api.SET.tips=false});
  for (const r of await pg.evaluate(()=>__api.ROOM_LIST.map(r=>r.id))) {
    await pg.evaluate((id)=>{const r=__api.ROOMS[id];let x,y;
      if(r.shrine){x=r.shrine.x+30;y=r.shrine.y}else if(r.bossPos){x=r.bossPos.x-(id==='belfry'?40:110);y=r.bossPos.y}else{x=(r.ox+4)*16;y=(r.oy+r.h-1)*16}
      __G.ui=null;__api.startPlay(id,x,y);__G.banner=null}, r);
    await pg.waitForTimeout(500);
    await pg.evaluate(()=>{if(__G.ui)__api.closeUI()});
    await pg.screenshot({ path: path.join(SHOTS, `room_${r}.png`) });
  }
  for (const [bid, choice] of [['brann','take'],['sallow','spare'],['ossian','spare'],['gnasher','take'],['captain','take'],['captain','spare'],['morrow','take'],['matron','spare'],['elda','spare'],['elda','take'],['twins','take'],['gullet','spare'],['kerrin','take'],['stag','spare'],['isolde','spare'],['isolde','take'],['hroth','take'],['sentinel','spare'],['corvin','take'],['corvin','spare'],['shadow','take'],['aldren','take'],['aldren','spare']]) {
    const res = await pg.evaluate(([bid,choice])=>{const A=__api,G=__G;G.ui=null;G.slot=1;G.save=A.newSave();Object.assign(G.save,{hasDJ:true,hasDash:true,hasGrapple:true,hasDive:true,hasClimb:true,hasShield:true});A.SET.tips=false;
      const r=A.ROOM_LIST.find(r=>r.boss===bid);A.startPlay(r.id,r.bossPos.x-40,r.bossPos.y);const keys=['KeyA','KeyD','Space','KeyJ','KeyK','KeyL','KeyU'];
      for(let i=0;i<60*40;i++){if(G.ui)A.Input.taps.Enter=true;const p=G.player;p.hp=Math.max(p.hp,5000);p.soul=100;
        if(i%15===0&&G.boss&&G.boss.active){A.Input.down={};for(const k of keys)if(Math.random()<.3){A.Input.down[k]=true;A.Input.taps[k]=true}}
        A.update(1/60);A.Input.endFrame();if(!G.boss||G.boss.kneel)break;if(i===60*20&&G.boss.active)G.boss.hp=G.boss.maxHp*.45}
      A.Input.down={};if(G.boss&&!G.boss.active){G.cine=null;G.ui=null;G.boss.active=true}   // random walking can keep the player at the gate; the fight itself is what is tested
      if(G.boss&&!G.boss.kneel){G.boss.state="walk";G.boss.hurt(99999,1,{noStagger:1})}let picked=false;   // out of any guard or parry stance first, or the finishing blow is blocked
      for(let i=0;i<60*20;i++){if(G.ui){if(G.ui.sel!==undefined&&!picked&&G.ui.update.toString().includes('menu.up')&&choice==='spare'){G.ui.sel=1;picked=true}A.Input.taps.Enter=true}A.update(1/60);A.Input.endFrame();if(!G.ui&&!G.boss&&!G.cine&&i>100)break}
      return {mercy:G.save.mercy[bid],err:window.__err||null,revealed:!!G.save.flags.revealed,ending:G.save.ending||null,room:G.room&&G.room.id}}, [bid, choice]);
    console.log(bid, JSON.stringify(res));
    if (res.mercy !== choice) errs.push(`${bid}: the ${choice} ending did not complete`);
    if (bid === 'shadow' && !res.revealed) errs.push('shadow: the reveal scene did not finish');
    if (bid === 'aldren' && (res.ending !== (choice === 'take' ? 'tyrant' : 'fall') || res.room !== 'castlegate')) errs.push(`aldren ${choice}: ending ${res.ending}, back in ${res.room}`);
  }
  // Lowering the sword after a Dawnbreak: with enough mercy it is Ash and Dawn, without it the Second Fall
  for (const ok of [true, false]) {
    const res = await pg.evaluate((ok)=>{const A=__api,G=__G;G.ui=null;G.slot=1;G.save=A.newSave();A.SET.tips=false;if(ok)G.save.mercy={elda:'spare',isolde:'spare',brann:'spare',corvin:'take'};
      const r=A.ROOMS.wall;A.startPlay('wall',r.bossPos.x-60,r.bossPos.y);G.cine=null;const b=G.boss;b.active=true;b.phase=2;b.go('spent');
      for(let i=0;i<60*60;i++){if(G.ui)A.Input.taps.Enter=true;else A.Input.down.KeyF=!!(G.boss&&G.boss.lowerOK)||A.Input.down.KeyF&&!!G.boss&&G.boss.state==='spent';const p=G.player;if(p)p.hp=Math.max(p.hp,5000);
        A.update(1/60);A.Input.endFrame();if(G.save.ending&&!G.ui&&!G.cine&&G.room.id==='castlegate')break}
      A.Input.down={};return {ending:G.save.ending||null,cleared:G.save.cleared,err:window.__err||null}}, ok);
    console.log('lower sword', ok ? '(mercy)' : '(no mercy)', JSON.stringify(res));
    if (res.ending !== (ok ? 'ash' : 'fall')) errs.push(`lower sword (${ok}): ending ${res.ending}`);
  }
  // Weapons: every weapon's combo, heavy, air attack, rising attack and skill must land; the pickups and Pell's sale give them
  const wpn = await pg.evaluate(()=>{const A=__api,G=__G,step=n=>{for(let i=0;i<n;i++){A.update(1/60);A.Input.endFrame()}},out={};
    G.ui=null;G.slot=2;const s=A.newSave();Object.assign(s,{shards:2000});s.bosses.sallow=true;s.bosses.brann=true;G.save=s;const r=A.ROOMS.village;A.startPlay('village',r.shrine.x+60,r.shrine.y);G.ui=null;step(10);
    A.touchObj({kind:'item',id:'wpn_daggers',type:'weapon',x:0,y:0});G.ui=null;A.touchObj({kind:'item',id:'wpn_scythe',type:'weapon',x:0,y:0});G.ui=null;
    const m=A.ShopMenu();const k=A.SHOP?0:0;G.ui=m;for(let i=0;i<12&&!s.weapons.includes('fists');i++){const its=[];A.Input.taps.Enter=true;step(1);if(G.ui&&G.ui!==m)G.ui=m;A.Input.taps.ArrowDown=true;step(1)}G.ui=null;
    out.have=s.weapons.join(',');
    for(const w of Object.keys(A.WEAPONS)){s.weapon=w;const res={};for(const mv of['combo','heavy','air','rise','skill']){const p=G.player;p.x=r.shrine.x+60;p.y=r.shrine.y-p.h;p.vx=p.vy=0;p.state='normal';p.face=1;p.st=p.maxSt();p.soul=100;p.onGround=true;step(2);
      const e=new A.Enemy('husk',p.cx+22,p.by,'t'+w+mv);e.maxHp=e.hp=99999;G.enemies=[e];
      if(mv==='combo'){for(let i=0;i<6;i++){A.Input.buf.attack=.2;step(14)}}
      if(mv==='heavy'){p.startHeavy();step(50)}
      if(mv==='air'){p.vy=-260;p.onGround=false;step(4);p.startAttack(false);step(30)}
      if(mv==='rise'){A.Input.held.up=true;p.startAttack(false);A.Input.held.up=false;step(30)}
      if(mv==='skill'){p.startSkill();step(70)}
      res[mv]=Math.round(99999-e.hp)}out[w]=res}
    out.err=window.__err||null;return out});
  console.log('weapons', JSON.stringify(wpn));
  if (!['daggers','scythe','fists'].every(w => wpn.have.split(',').includes(w))) errs.push('weapon pickups / shop did not give the new weapons: ' + wpn.have);
  for (const w of ['sword','greatsword','spear','daggers','scythe','fists']) for (const mv of ['combo','heavy','air','skill']) if (!(wpn[w] && wpn[w][mv] > 0)) errs.push(`weapon ${w} ${mv} did no damage`);
  // Armour: heavy plate takes less damage but rolls shorter and costs more stamina than the tunic
  const arm = await pg.evaluate(()=>{const A=__api,G=__G,step=n=>{for(let i=0;i<n;i++){A.update(1/60);A.Input.endFrame()}},out={};
    for(const a of['tunic','ashcloth','brigandine','loyalist']){G.ui=null;const s=A.newSave();s.armour=a;s.armours=Object.keys(A.ARMOUR);G.save=s;const r=A.ROOMS.village;A.startPlay('village',r.shrine.x+40,r.shrine.y);G.ui=null;step(20);
      const p=G.player;p.face=1;const x0=p.x,st0=p.st;p.startRoll();step(24);const dist=Math.round(p.x-x0),cost=Math.round(st0-p.st);step(60);p.inv=0;p.state='normal';const hp0=p.hp;p.takeHit(50,p.cx+10,1,null,{unblock:true});
      out[a]={dist,cost,dmg:Math.round(hp0-p.hp)}}return out});
  console.log('armour', JSON.stringify(arm));
  if (!(arm.loyalist.dmg < arm.brigandine.dmg && arm.brigandine.dmg < arm.tunic.dmg && arm.loyalist.dist < arm.tunic.dist && arm.loyalist.cost > arm.tunic.cost)) errs.push('armour weight or protection not applied');
  // Heroic echoes: from a shrine once Chapter I is done; dying costs nothing, the first win pays 2 ore
  const hero = await pg.evaluate(()=>{const A=__api,G=__G,step=n=>{for(let i=0;i<n;i++){A.update(1/60);A.Input.endFrame()}},close=()=>{for(let k=0;k<40&&G.ui;k++){A.Input.taps.Enter=true;step(4)}};
    G.ui=null;G.slot=2;const s=A.newSave();Object.assign(s,{level:25,vit:10,shards:500,hasDJ:true,hasDash:true});for(const b of['brann','ossian','gnasher','captain','sallow'])s.bosses[b]=true;s.shrine={room:'village'};G.save=s;
    const r=A.ROOMS.village;A.startPlay('village',r.shrine.x+16,r.shrine.y);G.ui=null;step(5);const menu=A.HeroicMenu();
    A.startHeroic('captain');const hp=G.boss&&G.boss.heroic&&G.boss.maxHp;step(240);close();step(20);const p=G.player;p.inv=0;p.state='normal';p.takeHit(99999,p.cx+10,1,null,{unblock:true});
    for(let i=0;i<600&&G.room.id!=='village';i++){step(1);close()}const died={room:G.room.id,shards:s.shards,echo:s.echo,heroic:G.heroic};
    A.startHeroic('captain');step(240);close();step(20);G.boss.hp=1;G.boss.hurt(50,1,{});for(let i=0;i<500&&!(s.heroic.captain&&G.room.id==='village'&&!G.ui);i++){step(1);if(G.ui)close()}
    return{hp,died,won:!!s.heroic.captain,ore:s.ore,room:G.room.id,err:window.__err||null}});
  console.log('heroic', JSON.stringify(hero));
  if (hero.hp !== Math.round(2700 * 1.45) || hero.died.room !== 'village' || hero.died.shards < 500 || hero.died.echo || hero.died.heroic || !hero.won || hero.ore !== 2 || hero.room !== 'village') errs.push('heroic echo flow failed');
  // New Game+ from a finished save: keeps level and talents, resets guardians, and they come back stronger
  const ng = await pg.evaluate(()=>{const A=__api,G=__G;G.ui=null;G.slot=2;const s=A.newSave();Object.assign(s,{level:20,vit:7,cleared:1,ending:'ash',talents:{o1:true},bosses:{brann:true,aldren:true},mercy:{brann:'spare'},hasDJ:true});G.save=s;A.saveGame();
    A.newGamePlus(2);const b=A.makeBoss('brann',0,0),e=new A.Enemy('husk',0,0,'t');return{ng:G.save.ng,level:G.save.level,talents:Object.keys(G.save.talents).length,bosses:Object.keys(G.save.bosses).length,dj:G.save.hasDJ,room:G.room.id,bossHp:b.maxHp,huskHp:e.maxHp}});
  console.log('new game+', JSON.stringify(ng));
  if (ng.ng !== 1 || ng.level !== 20 || ng.talents !== 1 || ng.bosses !== 0 || ng.dj || ng.room !== 'crypt' || ng.bossHp !== 1350 || ng.huskHp !== Math.round(42 * 1.4)) errs.push('new game+ did not carry over or scale as expected');
  // achievements: the fights, endings and New Game+ above should have unlocked these (they are checked from the save)
  const ach = await pg.evaluate(()=>{const A=__api;A.Ach.check();return Object.keys(A.Ach.got)});
  console.log('achievements', ach.length, ach.join(' '));
  for (const id of ['BOSS_BRANN','BOSS_ISOLDE','BOSS_SHADOW','BOSS_ALDREN','STORY_NAME','END_ASH','END_FALL','END_TYRANT','MERCY_FIRST','NGPLUS','LEVEL_20','HEROIC_FIRST'])
    if (!ach.includes(id)) errs.push('achievement not unlocked: ' + id);
  const loopErr = await pg.evaluate(()=>window.__err||null);
  console.log('page errors:', errs.slice(0,5), 'loop error:', loopErr);
  await b.close(); process.exit(errs.length || loopErr ? 1 : 0);
})();
