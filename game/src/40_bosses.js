// ================= BOSSES =================
// New Game+: each cycle adds this much boss HP (and ENEMY_NG for foes; NG_DMG to the damage you take)
const BOSS_NG=.5,ENEMY_NG=.4,NG_DMG=.3;
// Heroic Echoes (a rematch started at a shrine once a chapter is done): more health, harder hits, a faster pace,
// less rest between moves, and the echo strike (spawnEcho) on top of the guardian's own moves.
const HEROIC_HP=1.45,HEROIC_DMG=1.3,HEROIC_SPD=.88;
const BOSSDEF={
 brann:{name:'BRANN',title:'The Burned Shepherd',w:32,h:60,hp:900,shards:420},
 sallow:{name:'MOTHER SALLOW',title:'Witch of the Mill',w:22,h:50,hp:1700,shards:620,fly:true,dm:1.7,phases:3},
 ossian:{name:'SER OSSIAN',title:'The Bell-Knight',w:20,h:44,hp:1220,shards:520,dm:1.8},
 gnasher:{name:'GNASHER',title:'The Prince\'s Hound',w:54,h:33,hp:2900,shards:520,dm:2.7},
 captain:{name:'CAPTAIN GARRAN',title:'The Bridge-Ward',w:20,h:46,hp:2700,shards:560,dm:2.0,phases:3},
 // Chapter II
 morrow:{name:'ADMIRAL MORROW',title:'The Drowned Admiral',w:24,h:52,hp:3900,shards:900,dm:2.6},
 matron:{name:'THE CHOIR MATRON',title:'Who Kept Them Singing',w:22,h:64,hp:1650,shards:1000,fly:true,dm:1.5},
 elda:{name:'SAINT ELDA',title:'Keeper of the Light',w:20,h:44,hp:4200,shards:1300,dm:3.0,phases:3},
 twins:{name:'NESS AND ODO',title:'The Brine Twins',w:14,h:36,hp:4100,shards:1000,dm:2.5},
 gullet:{name:'OLD GULLET',title:'The Harbour\'s Mouth',w:60,h:24,hp:2500,shards:1100,fly:true,dm:1.65},
 // Chapter III
 kerrin:{name:'ABBOT KERRIN',title:'The Frozen Penitent',w:22,h:52,hp:7600,shards:1500,dm:5.0},
 stag:{name:'THE RIMEHART STAG',title:'Who Followed the Hunt Home',w:60,h:46,hp:8000,shards:1600,dm:5.4},
 isolde:{name:'LADY ISOLDE',title:'The White Widow',w:18,h:46,hp:7700,shards:2000,dm:4.6,phases:3},
 hroth:{name:'HROTH',title:'The Frost-Giant',w:44,h:84,hp:9000,shards:1700,dm:7.0},
 sentinel:{name:'THE HOLLOW SENTINEL',title:'Keeper of the Reliquary',w:22,h:54,hp:5300,shards:1700,dm:3.9},
 // Chapter IV
 corvin:{name:'SENESCHAL CORVIN',title:'The Last Loyalist',w:18,h:46,hp:9400,shards:2600,dm:6.0},
 shadow:{name:'THE CROWNED SHADOW',title:'Who Sits the Empty Throne',w:12,h:34,hp:8000,shards:3200,dm:5.6,nomercy:true},
 aldren:{name:'ALDREN',title:'The Dawnblade',w:20,h:48,hp:19000,shards:5000,dm:8.4,phases:3}
};
class Boss{
 constructor(id,x,y){const D=BOSSDEF[id];Object.assign(this,{id,D,x:x-D.w/2,y:y-D.h,w:D.w,h:D.h,vx:0,vy:0,face:-1,hp:D.hp,maxHp:D.hp,active:false,dead:false,deathT:0,
  state:'idle',t:0,cool:1.2,phase:1,flash:0,anim:0,hitDone:false,onGround:false,alpha:1,spd:1,hpGhost:D.hp,stunT:0,burn:0,bt:0,kneel:false});this.homeY=this.y;
  const ng=(G.save&&G.save.ng)||0;if(ng)this.hp=this.maxHp=this.hpGhost=Math.round(D.hp*(1+BOSS_NG*ng));this._px=this.x;this._py=this.y}
 get cx(){return this.x+this.w/2} get by(){return this.y+this.h} get cy(){return this.y+this.h/2}
 hurtbox(){return this.alpha<0.5||this.kneel?null:this}
 hurt(dmg,dir,o={}){if(!this.active||this.dead||this.kneel)return 'none';this.hp-=dmg*(this.stunT>0?1.5:1);this.flash=.1;if(!o.noStagger)this.onHurt&&this.onHurt(dmg);
  if(this.hp<=0){this.hp=0;this.toKneel();return 'kill'}
  if(this.D.phases===3&&this.phase===2&&this.hp<this.maxHp*.33){this.phase=3;this.spd=.72;Music.phase(3);if(SET.flash)G.white=Math.max(G.white,.55);G.slowT=Math.max(G.slowT,.45);G.addShake(10);this.onPhase3&&this.onPhase3();return 'hit'}
  if(this.phase===1&&this.hp<this.maxHp*(this.D.phases===3?.66:.5)){this.phase=2;this.spd=0.82;Music.phase(2);if(SET.flash)G.white=Math.max(G.white,.45);G.slowT=Math.max(G.slowT,.35);G.addShake(8);this.onPhase2&&this.onPhase2()}return 'hit'}
 parried(){if(this.kneel||this.dead)return;this.end&&this.end();this.stunT=.9;this.flash=.15;this.vx=-this.face*60;G.ftxt.push({x:this.cx,y:this.y-8,text:'STAGGERED',t:0,c:'#ffcf8a'})}
 toKneel(){this.kneel=true;this.state='kneel';this.t=0;this.vx=0;this.stunT=0;this.burn=0;SFX.roar();G.addShake(10);G.slowT=.5;G.haz=[];G.proj=G.proj.filter(q=>q.friendly);
  for(const e of G.enemies)if(e.summon)e.dead=true;Music.finish()}   /* the score ends on the killing blow */
 take(){this.dead=true;this.deathT=0;SFX.boom()}
 spare(){this.spared=true;this.deathT=0}
 // Heroic: every few seconds an echo of the guardian appears beside you and strikes (more often, and in pairs, later)
 echoTick(dt){const p=G.player;if(Math.random()<dt*10)Parts.add(this.cx+rand(-this.w/2,this.w/2),this.by-rand(0,this.h),{c:Math.random()<.5?'#ffd9a0':'#fff0d0',vx:rand(-10,10),vy:rand(-50,-20),g:-10,life:rand(.5,1),s:1.5});
  if(p.dead||G.haz.some(h=>h.kind==='echo'))return;this.echoT=(this.echoT??4)-dt;if(this.echoT>0)return;
  this.echoT=this.phase>2?rand(4,5.5):this.phase>1?rand(5.5,7):rand(7,9);
  const drop=!!(this.D.fly||this.id==='gullet'||(this.phase>1&&Math.random()<.45));spawnEcho(this,drop);if(this.phase>2&&!this.D.fly&&Math.random()<.5)spawnEcho(this,!drop)}
 go(s){this.state=s;this.t=0;this.hitDone=false;if(this.perilous&&this.perilous(s))G.peril(this)}
 face2(){this.face=G.player.cx<this.cx?-1:1}
 strike(hb,dmg,o){if(SYNC.a===this&&(this.onGround||this.D.fly||this.noGrav))SYNC.land('strike');if(!this.hitDone&&ov(hb,G.player)){if(G.player.takeHit(dmg,this.cx,1,this,o))this.hitDone=true}}
 fhb(ox,oy,w,h){return{x:this.face>0?this.cx+ox:this.cx-ox-w,y:this.by+oy,w,h}}
 update(dt){this.anim+=dt;this.t+=dt;if(this.flash>0)this.flash-=dt;this.hpGhost=this.hpGhost>this.hp?Math.max(this.hp,this.hpGhost-dt*60):this.hp;
  if(this.dead){this.deathT+=dt;this.alpha=Math.max(0,1-this.deathT/2.2);if(Math.random()<.5)Parts.burst(this.cx+rand(-this.w/2,this.w/2),this.cy+rand(-this.h/2,this.h/2),3,{c:['#ff8a2a','#ffd080','#2a1a1a'],sp0:20,sp1:80,g:-40,l0:.4,l1:1,s:2,keep:1});
   if(Math.random()<.06){SFX.boom();G.addShake(4)}if(this.deathT>2.2&&!this.done){this.done=true;G.onBossDefeated(this,'take')}return}
  if(this.spared){this.deathT+=dt;this.alpha=Math.max(0,1-this.deathT/1.6);if(this.deathT>1.6&&!this.done){this.done=true;G.onBossDefeated(this,'spare')}return}
  if(this.kneel){this.vx=approach(this.vx,0,600*dt);if(this.D.fly){this.y=lerp(this.y,floorY()-this.h,.05)}else{this.vy=Math.min(this.vy+GRAV*dt,MAXFALL);moveEntity(this,dt)}
   if(this.t>1.3&&!this.asked){this.asked=true;G.onBossKneel(this)}return}
  if(this.burn>0){this.burn-=dt;this.bt-=dt;if(this.bt<=0){this.bt=.5;this.hurt(5,0,{noStagger:1})}}
  if(!this.active){this.idle&&this.idle(dt);if(!this.D.fly){this.vy=Math.min(this.vy+GRAV*dt,MAXFALL);moveEntity(this,dt)}return}
  if(this.stunT>0){this.stunT-=dt;this.vx=approach(this.vx,0,600*dt)}
  else if(G.player.dead){this.vx=approach(this.vx,0,500*dt)}else{if(this.phase>2&&this.cool>0)this.cool-=dt*.6;if(this.heroic){if(this.cool>0)this.cool-=dt*.3;this.echoTick(dt)}this.ai(dt)}   // phase 3: less rest between moves
  if(!this.D.fly&&!this.noGrav)this.vy=Math.min(this.vy+GRAV*dt,MAXFALL);
  moveEntity(this,dt);const b=roomBounds(G.room);this.x=clamp(this.x,b.x+32,b.x+b.w-32-this.w)}
}
function floorY(){const r=G.room;return (r.oy+15)*TILE}
function makeHeroic(b){b.heroic=true;b.hp=b.maxHp=b.hpGhost=Math.round(b.maxHp*HEROIC_HP);let sp=b.spd;
 Object.defineProperty(b,'spd',{get(){return sp*HEROIC_SPD},set(v){sp=v},configurable:true});b.echoT=5;return b}
// The echo strike. On the ground it appears behind you and cuts across (blockable); flying guardians, and grounded ones
// from phase 2, may instead hover over you, follow for a moment, and drop (it cannot be blocked: roll).
function spawnEcho(b,drop){const p=G.player,rb=roomBounds(G.room),gy=floorBelow(p.cx,p.cy-4),hh=clamp(b.h*.85,40,64);SFX.magic();
 if(drop){G.haz.push({kind:'echo',drop:1,b,gx:p.cx,gy,warn:1,act:.12,t:0,dmg:24,x:p.cx-26,y:gy-hh,w:52,h:hh,face:p.cx<b.cx?1:-1});return}
 let side=p.cx<b.cx?-1:1,gx=p.cx+side*54;if(gx<rb.x+40||gx>rb.x+rb.w-40){side=-side;gx=p.cx+side*54}
 const f=-side;G.haz.push({kind:'echo',b,gx,gy,warn:.85,act:.14,t:0,dmg:20,face:f,x:f>0?gx-8:gx-72,y:gy-hh,w:80,h:hh})}
function updateEcho(h,dt){const p=G.player;
 if(h.drop&&h.t<h.warn*.55){h.gx=lerp(h.gx,p.cx,1-Math.exp(-dt*6));h.x=h.gx-26}   /* it follows you, then commits */
 if(h.t>=h.warn&&!h.boomed){h.boomed=1;if(h.drop){SFX.boom();G.addShake(5);Parts.burst(h.gx,h.gy,18,{c:['#ffe0a0','#fff6e0','#ff9a3a'],sp0:30,sp1:140,a0:Math.PI,a1:Math.PI*2,g:300})}else{SFX.swing();SFX.heavy()}}
 if(h.t>=h.warn&&h.t<h.warn+h.act&&!h.hit&&!p.dead&&ov(h,p)){h.hit=true;p.takeHit(h.dmg,h.gx,1,null,h.drop?{unblock:true}:{})}
 if(h.t>h.warn+h.act+.4||G.boss!==h.b||h.b.kneel)h.done=true}
// the echo is the guardian's own shape, drawn in shrine-fire (sprite() reads G.ghost)
function drawEcho(h,t){const b=h.b;if(!b)return;const k=Math.min(1,h.t/h.warn),af=h.t-h.warn,a=af<0?Math.min(1,k*1.6)*.75:Math.max(0,.9-af*2.2);
 const gx=h.gx,gy=h.drop&&af<0?h.gy-74+Math.sin(t*6)*3:h.gy;
 if(af<0){ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.25+.5*k*(Math.sin(t*30)*.5+.5);R(h.x,h.gy-2,h.w,2,'#ffe0a0');if(h.drop){ctx.globalAlpha=.12+.2*k;R(h.gx-1,gy,2,h.gy-gy,'#ffe0a0')}ctx.restore()}
 const sv={x:b.x,y:b.y,face:b.face,flash:b.flash,alpha:b.alpha,_pz:b._pz},so=b.o?{x:b.o.x,y:b.o.y,face:b.o.face,_pz:b.o._pz}:null;
 b.x=gx-b.w/2;b.y=gy-b.h;b.face=h.face;b.flash=0;b.alpha=1;b._pz=h.pz||(h.pz={});if(so){b.o.x=b.x+(h.face>0?-22:22);b.o.y=b.y+b.h-b.o.h;b.o.face=h.face;b.o._pz=h.pzo||(h.pzo={})}   /* its own pose springs */
 G.ghost={a,c:'#ffd9a0'};try{b.draw(t)}catch(e){}finally{G.ghost=null;Object.assign(b,sv);if(so)Object.assign(b.o,so)}
 if(af>=0&&af<.25){ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=1-af/.25;
  if(h.drop){ctx.fillStyle='rgba(255,220,150,.6)';ctx.beginPath();ctx.ellipse(gx,h.gy,40+af*120,8,0,0,7);ctx.fill()}
  else{ctx.translate(gx,h.gy-h.h*.5);ctx.scale(h.face,1);ctx.fillStyle='rgba(255,220,150,.7)';ctx.beginPath();ctx.ellipse(36,0,44,h.h*.3,0,0,7);ctx.fill();ctx.fillStyle='#fff6e0';ctx.fillRect(0,-1,76,2)}ctx.restore()}}
function heroicAura(b,t){if(!b.heroic||b.dead||b.kneel)return;glow(b.cx,b.cy,b.h*.75,.22+.08*Math.sin(t*3),'255,205,130')}

// ---------- Brann, the Burned Shepherd ----------
class Brann extends Boss{
 perilous(s){return s==='leap'||s==='rain'||s==='flock'||(s==='slam'&&this.phase>1)}
 // The hook caught the player: reel them in and slam. A quick roll out of the stagger escapes it.
 onHook(){if(this.state!=='hook')return;const p=G.player;p.vx=(this.cx>p.cx?1:-1)*300;p.vy=-90;p.hurtDur=.42;this.thrown=0;this.go('slam');this.t=Math.max(0,.85*this.spd-.5);SFX.heavy()}
 ai(dt){const p=G.player,dx=p.cx-this.cx,adx=Math.abs(dx),k=this.spd;
  switch(this.state){
  case 'idle':case 'walk':this.face2();this.vx=this.face*(this.phase>1?68:50);if(adx<36)this.vx=0;this.cool-=dt;
   if(this.cool<=0){let opts=adx<80?['sweep','slam','sweep']:['leap','hook'];if(Math.random()<(this.phase>1?.35:.15)&&!this.rained)opts=['rain'];else if(Math.random()<(this.phase>1?.3:.18)&&!this.flocked)opts=['flock'];this.rained=opts[0]==='rain';this.flocked=opts[0]==='flock';this.go(pick(opts));this.vx=0}break;
  case 'sweep':this.vx=0;if(this.t<.72*k){if(this.t<dt*1.5)SFX.heavy()}else if(this.t<.72*k+.2){if(!this.sw){this.sw=1;SFX.heavy();this.vx=this.face*60}this.strike(this.fhb(-14,-22,86,22),26)}else if(this.t>.72*k+.85){this.sw=0;if(Math.random()<(this.phase>1?.75:.5)){this.face2();this.go('sweep2')}else this.end()}break;
  // the back-swing: the crook comes up again, high enough to catch a jump over the first sweep
  case 'sweep2':this.vx=0;if(this.t>=.38*k&&this.t<.38*k+.2){if(!this.sw){this.sw=1;SFX.heavy();this.vx=this.face*50}this.strike(this.fhb(-10,-54,82,54),24)}else if(this.t>.38*k+.75){this.sw=0;this.end()}break;
  case 'slam':this.vx=0;if(this.t>=.85*k&&!this.slammed){this.slammed=1;SFX.boom();G.addShake(7);const x=this.face>0?this.cx+18:this.cx-64;this.strike({x,y:this.by-62,w:46,h:62},32);
    Parts.burst(this.cx+this.face*40,this.by,20,{c:['#ff8a2a','#ffd080','#4a3a30'],sp0:40,sp1:140,a0:Math.PI,a1:Math.PI*2,g:350,s:2});
    if(this.phase>1)for(let i=-1;i<=1;i++)G.haz.push({kind:'fire',x:this.cx+this.face*40+i*30-14,y:this.by-10,w:28,h:10,warn:0,act:3,t:0,dmg:12,multi:true})}
   if(this.t>.85*k&&this.t<.85*k+.1)this.strike({x:this.face>0?this.cx+18:this.cx-64,y:this.by-62,w:46,h:62},32);
   if(this.t>.85*k+.9){this.slammed=0;this.end()}break;
  case 'leap':if(this.t<.5*k){this.vx=0}else if(!this.jumped){this.jumped=1;this.vy=-500;this.onGround=false;this.vx=clamp((G.player.cx-this.cx)/0.66,-300,300);SFX.heavy()}
   else{this.strike(this,26);if(this.onGround&&this.t>.6*k){this.jumped=0;this.vx=0;SFX.boom();G.addShake(8);
     for(const d of[-1,1])G.proj.push({x:this.cx-5+d*16,y:this.by-14,w:10,h:14,vx:d*190,vy:0,g:0,dmg:18,life:1.6,friendly:false,kind:'wave',pierce:true,ground:true});
     if(this.phase>1&&!this.leap2&&Math.random()<.45){this.leap2=1;this.go('leap');this.t=.22*k}else{this.leap2=0;this.go('recover');this.rt=.5}}}break;
  case 'hook':this.vx=0;if(this.t>=.6*k&&!this.thrown){this.thrown=1;SFX.swing();this.hook={x:this.cx+this.face*16,y:this.by-34,w:12,h:12,vx:this.face*360,vy:0,g:0,dmg:20,life:3,friendly:false,kind:'hook',pierce:false,owner:this};G.proj.push(this.hook)}
   if(this.thrown&&(this.hook.life<=0||!G.proj.includes(this.hook))){this.thrown=0;this.go('recover');this.rt=.35}break;
  case 'rain':this.vx=0;if(this.t<dt*1.5){SFX.roar();G.addShake(5)}if(this.t>.8&&!this.rainDone){this.rainDone=1;const b=roomBounds(G.room);for(let i=0;i<8;i++){const x=clamp(G.player.cx+rand(-150,150),b.x+36,b.x+b.w-48);G.haz.push({kind:'ember',x:x-7,y:floorY()-22,w:14,h:22,warn:.9+i*.12,act:.15,t:0,dmg:16})}}
   if(this.t>2){this.rainDone=0;this.end()}break;
  // The Flock Answers: he shakes the bell with no clapper, and the burned flock stampedes across the fold. Jump them.
  case 'flock':{this.vx=0;const rb=roomBounds(G.room);if(this.t<dt*1.5){SFX.bellshake();this.fdir=G.player.cx<this.cx?-1:1;this.fq=this.phase>1?6:4;this.fnext=.9*k}
   if(this.fq>0&&this.t>=this.fnext){this.fq--;this.fnext+=this.phase>1?.42:.55;const d=this.fdir,x=d>0?rb.x+18:rb.x+rb.w-32;
    G.proj.push({x,y:floorY()-13,w:14,h:13,vx:d*175,vy:0,g:0,dmg:16,life:3.6,friendly:false,kind:'sheep',pierce:true,ground:true,ph:Math.random()*6});SFX.fire()}
   if(this.fq<=0&&this.t>this.fnext+.4)this.end();break}
  case 'recover':this.vx=approach(this.vx,0,800*dt);if(this.t>this.rt)this.end();break;
  case 'roar':this.vx=0;if(this.t>1.3)this.end();break}}
 end(){this.go('walk');this.cool=this.phase>1?rand(.05,.35):rand(.3,.7)}
 onPhase2(){this.go('roar');SFX.roar();G.addShake(8);Parts.burst(this.cx,this.cy,40,{c:['#ff8a2a','#ffd080'],sp0:40,sp1:160,l0:.4,l1:.9})}
 draw(t){const s=this.state,k=this.spd,b=this;sprite(this.cx,this.by,240,150,()=>{ctx.save();ctx.translate(b.cx,b.by);ctx.scale(b.face,1);
  const walk=s==='walk'&&Math.abs(b.vx)>5,ph=b.anim*5.5,kn=b.kneel;let a=0.35;
  if(s==='sweep')a=b.t<.72*k?-2.6:lerp(-2.6,1.4,Math.min(1,(b.t-.72*k)/.2));else if(s==='sweep2')a=b.t<.38*k?1.4:lerp(1.4,-2.3,Math.min(1,(b.t-.38*k)/.2));else if(s==='slam')a=b.t<.85*k?-2.1:1.45;else if(s==='hook')a=b.thrown?0:-0.5;else if(s==='rain'||s==='roar')a=-1.6;else if(s==='leap')a=-1;else if(s==='flock')a=.6;a=pz(b,'a',a);
  const crouch=(s==='leap'&&b.t<.5*k)||(s==='slam'&&b.t>.85*k);
  const P={k:2.45,hs:1.5,bob:kn?7:crouch?3:walk?-Math.abs(Math.sin(ph))*1.5:Math.sin(t*1.5)*.5,lean:kn?.6:crouch?.35:.18,legF:kn?[1.5,2.6]:walk?[Math.sin(ph)*.5,.3+Math.max(0,-Math.cos(ph))*.6]:[.25,.3],legB:kn?[-.2,.2]:walk?[Math.sin(ph+3.1)*.5,.3]:[-.25,.3],
   armB:pzA(b,'B',s==='flock'?[2.9+Math.sin(t*34)*.12,.3]:[-.3,.5]),armF:[a+Math.PI/2-.2,.15],headTilt:kn?.5:s==='flock'?-.25:0,
   backItem:hb=>{if(s!=='flock')return;ctx.save();ctx.translate(hb[0],hb[1]);ctx.rotate(Math.sin(t*34)*.4);R(-.4,-1,.8,4,'#5a3a20');ctx.fillStyle='#b8902a';ctx.beginPath();ctx.moveTo(-3.6,8);ctx.quadraticCurveTo(-3.4,2.6,0,2.4);ctx.quadraticCurveTo(3.4,2.6,3.6,8);ctx.fill();R(-4,7.4,8,1.2,'#d8b04a');R(-.6,3.6,1.2,3.6,'#e8cc70');ctx.restore()},
   // a heavy fleece mantle, scorched at the hem (the edge smoulders once he burns in phase 2)
   cape:(n)=>{const sw=Math.sin(t*2)*2.4,hot=b.phase>1;
    if(hot&&!kn){ctx.globalCompositeOperation='lighter';for(let i=0;i<8;i++){const f=Math.sin(t*11+i*1.7);strand(n[0]-14+i*3.4,n[1]+8+Math.abs(i-3.5)*1.4,Math.PI+(i-3.5)*.14+f*.12,13+f*5,4.2,i%2?'#ff6a1a':'#ffb040',f*.4,4)}ctx.globalCompositeOperation='source-over'}  // he burns from behind
blob([n[0]-5,n[1]-3,n[0]+4,n[1]-3,n[0]+3,n[1]+14,n[0]-8+sw,n[1]+38,n[0]-22+sw,n[1]+32,n[0]-17,n[1]+10],'#3a2c24');
    for(let i=0;i<11;i++){const u=i/10,x=lerp(n[0]-3,n[0]-17+sw,u)+(i%2)*3,y=lerp(n[1]+1,n[1]+28,u);circ(x,y,1.7,'#4a3a2e');circ(x+.4,y-.4,.7,'#2a1e18')}
    for(let i=0;i<7;i++){const x=n[0]-20+i*2.8+sw,y=n[1]+30+i*1.1,a=-.3+Math.sin(t*2.6+i)*.14;strand(x,y,a,9-i*.6,4.4,i%2?'#2c201a':'#3a2c24',.3,4);if(hot)strand(x,y+6,a,3.4,2.4,'#ff6a1a',.2,3)}},
   collar:(n,sh)=>{for(let i=0;i<9;i++){const a=-2.6+i*.55,r=5.4+(i%3)*.9;circ(n[0]-1+Math.sin(a)*r,n[1]+2+Math.cos(a)*r*.55,2.6+(i%2)*.6,i%2?'#8c7c66':'#a8977c')}for(let i=0;i<4;i++)circ(n[0]-3+i*2.4,n[1]+.6,1.4,'#c2b294')},
   head:()=>{strand(1.6,-10.2,-2.3,16,4.4,'#4a3e2c',4.1,10);  // far horn
    strand(1.4,-9.6,-2.3,9,3.2,'#8a7e68',2.7,8);
    blob([-4,-1,-4.6,-7.6,-1.4,-11,3,-10.6,5.4,-7.4,7,-4,6.4,-2.2,4,-1,1,.6],'#dccfb2');blob([-4,-1,-4.6,-7.6,-2.4,-10.4,-1.4,-1],'#b0a488');
    ctx.fillStyle='rgba(30,14,8,.55)';ctx.beginPath();ctx.ellipse(1,-6.4,2.5,2.1,0,0,7);ctx.ellipse(4.3,-6.4,2,1.8,0,0,7);ctx.fill();   /* soot round the sockets */
    {const cr=()=>{ctx.beginPath();ctx.moveTo(-.6,-10.9);ctx.lineTo(.5,-9.3);ctx.lineTo(-.5,-8.4);ctx.lineTo(.3,-7.9);ctx.moveTo(5.8,-7.6);ctx.lineTo(4.8,-5.6);ctx.lineTo(5.6,-4.4);ctx.moveTo(-3.6,-4);ctx.lineTo(-2.4,-3.2);ctx.stroke()};
     ctx.strokeStyle='#5e4e3a';ctx.lineWidth=.5;cr();if(b.phase>1){ctx.globalCompositeOperation='lighter';ctx.strokeStyle='#ff8a3a';ctx.lineWidth=.3;cr();ctx.globalCompositeOperation='source-over'}}
    R(-3.2,-9.4,2.4,.4,'#f4ead4');
    circ(1,-6.6,1.5,'#1a0a06');circ(4.2,-6.6,1.2,'#1a0a06');glow(1,-6.6,b.phase>1?1.4:1,b.phase>1?1:.7,'255,140,40');glow(4.2,-6.6,b.phase>1?1.1:.8,b.phase>1?1:.6,'255,140,40');
    R(5.4,-3,1,.8,'#3a2a1a');for(let i=0;i<4;i++)R(1.6+i*1.1,-1.6,.6,1.2,'#efe6d0');
    // the great curled ram horn: back, down and round past the jaw
    strand(-2.6,-9.6,-2.5,19,5,'#6e5e44',4.3,12);strand(-2.6,-9.8,-2.5,18,3.8,'#a8946e',4.3,12);
    ctx.strokeStyle='#d8c8a0';ctx.lineWidth=.7;ctx.beginPath();ctx.arc(-7.2,-7.2,4.2,3.3,5.6);ctx.stroke();for(let i=0;i<5;i++){const a=3.6+i*.5;R(-7.2+Math.cos(a)*4.2,-7.2+Math.sin(a)*4.2,.6,.6,'#4e4230')}},
   frontItem:h=>{ctx.save();ctx.translate(h[0],h[1]);ctx.rotate(a);R(-14,-1.6,64,3.2,'#4a3220');R(-14,-1.6,64,1,'#6a4a2a');
    for(let i=0;i<5;i++)R(-4+i*1.5,-1.9,.7,3.8,i%2?'#7a6040':'#9a7c50');for(let i=0;i<3;i++)R(36+i*2,-1.8,.6,3.6,'#3a2414');
    strand(6,1.4,.3+Math.sin(t*3)*.2,8,1.8,'#6a1c14',.4,4);strand(6.6,1.4,.05+Math.sin(t*3+1)*.2,6,1.2,'#8a2a1a',.3,4);
    if(!(s==='hook'&&b.thrown)){ctx.strokeStyle='#4a3220';ctx.lineWidth=3;ctx.beginPath();ctx.arc(46,-7,7,Math.PI*.5,Math.PI*1.9,true);ctx.stroke();
     if(b.phase>1||s==='slam'||s==='sweep'){ctx.globalCompositeOperation='lighter';ctx.strokeStyle='#ff7a2a';ctx.lineWidth=2;ctx.beginPath();ctx.arc(46,-7,7+Math.sin(t*20)*.6,Math.PI*.5,Math.PI*1.9,true);ctx.stroke();ctx.globalCompositeOperation='source-over'}}
    ctx.restore()}};
  const H=humanoid(pzP(b,P),{limb:'#2a2220',limbDk:'#1c1715',body:'#2e2522',bodyDk:'#201a18',bodyHi:b.phase>1?'#ff7a2a':'#a83a10',belt:'#3a2a1a',robe:null,hand:'#3a2e26',fore:'#3a2e26',shin:'#241c18',boot:'#18120e',bracer:'#4a3a24',skirt:'#2c221c',skirtDk:'#1e1714',
   chest:k=>{ctx.strokeStyle='#5a4a30';ctx.lineWidth=1*k;ctx.beginPath();ctx.moveTo(3.6*k,-10.2*k);ctx.quadraticCurveTo(.6*k,-6*k,-3.4*k,-1.6*k);ctx.stroke();ctx.strokeStyle='#8a7448';ctx.lineWidth=.3*k;ctx.setLineDash([.5*k,.4*k]);ctx.stroke();ctx.setLineDash([]);
    for(const u of[.12,.82]){const x=lerp(3.4*k,-3.2*k,u),y=lerp(-9.8*k,-1.8*k,u),sw=Math.sin(t*4+u*9)*.3;ctx.save();ctx.translate(x,y);ctx.rotate(sw);ctx.fillStyle='#8a7444';ctx.beginPath();ctx.moveTo(-1*k,1.8*k);ctx.quadraticCurveTo(-.9*k,.2*k,0,.2*k);ctx.quadraticCurveTo(.9*k,.2*k,1*k,1.8*k);ctx.fill();R(-1.1*k,1.6*k,2.2*k,.35*k,'#c8a860');circ(0,2.1*k,.3*k,'#2a1a10');ctx.restore()}}});
  for(let i=0;i<5;i++)strand(H.hip[0]-5+i*2.6,H.hip[1]-1,-.2+i*.1+Math.sin(t*2.4+i*1.3)*.1,11-(i%2)*3,4.6,i%2?'#2a201a':'#382a22',.15,4);
  // the ember heart: the flame he kept safe, burning behind charred ribs
  {const hot=b.phase>1,pu=Math.sin(t*(hot?9:5))*.5+.5;ctx.save();ctx.translate(H.hip[0],H.hip[1]);ctx.rotate(P.lean);ctx.translate(1.4*P.k,-6.2*P.k);
   blob([-5,-3,0,-5.5,5,-3.4,5.2,2.6,0,4.6,-4.8,2.6],'#120806');glow(0,-.4,4.2+pu*1.6,kn?.35:.75+pu*.25,hot?'255,120,30':'255,90,30');circ(0,-.4,1.6+pu*.6,hot?'#fff0c0':'#ffb060');
   ctx.strokeStyle='#2a1c16';ctx.lineWidth=1.3;for(let i=-1;i<=1;i++){ctx.beginPath();ctx.moveTo(-5,i*2.6-.4);ctx.quadraticCurveTo(0,i*2.6+1.4,5,i*2.6-.8);ctx.stroke()}ctx.restore()}

  ctx.restore()},{flash:this.flash>0,alpha:this.alpha,foot:10});
  if(s==='sweep'&&this.t>.72*k&&this.t<.72*k+.2){ctx.save();ctx.translate(this.cx,this.by);ctx.scale(this.face,1);ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(255,140,60,.45)';ctx.beginPath();ctx.ellipse(30,-10,48,11,0,0,7);ctx.fill();ctx.restore()}}
}

// ---------- Mother Sallow ----------
class Sallow extends Boss{
 onPhase3(){SFX.lullaby();G.ftxt.push({x:this.cx,y:this.y-10,text:'Hush now, lamb. Hush.',t:0,c:'#d8b0ff'});this.go('tele')}
 perilous(s){return s==='roots'||s==='beam'||s==='lullaby'}
 constructor(...a){super(...a);this.noGrav=true;this.hits=[];this.hover=0}
 idle(dt){this.vy=0;this.y=this.homeY+Math.sin(this.anim*2)*3}
 onHurt(){const n=G.time;this.hits=this.hits.filter(x=>n-x<1.4);this.hits.push(n);if(this.hits.length>=4&&this.state!=='tele'&&this.state!=='beam'){this.hits=[];this.go('tele')}}
 ai(dt){const p=G.player,fy=floorY(),adx=Math.abs(p.cx-this.cx),k=this.spd,b=roomBounds(G.room);this.vy=0;
  const hoverY=fy-this.h-8+Math.sin(this.anim*2.2)*4;
  switch(this.state){
  case 'idle':case 'float':{this.face2();const tx=p.cx+(this.cx<p.cx?-1:1)*120;this.vx=approach(this.vx,clamp((tx-this.cx)*1.2,-70,70),200*dt);this.y=lerp(this.y,hoverY,.08);this.cool-=dt;
   if(this.cool<=0){let o=['volley','roots','volley','tele'];if(G.enemies.filter(e=>!e.dead).length<2)o.push('crows');o.push('lullaby');if(this.phase>1)o.push('beam','volley');if(this.phase>2)o.push('witching','witching');this.go(pick(o));this.vx=0}break}
  case 'witching':this.vx=0;this.y=lerp(this.y,hoverY-24,.06);if(this.t<dt*1.5){SFX.lullaby();G.peril(this)}if(this.t>.7&&!this.cast){this.cast=1;const d=this.cx<b.x+b.w/2?1:-1,x0=d>0?b.x+40:b.x+b.w-64;
    for(let i=0;i*28<b.w-80;i++)G.haz.push({kind:'root',x:x0+d*i*28,y:fy-42,w:24,h:42,warn:.55+i*.07,act:.35,t:0,dmg:20})}if(this.t>2.6){this.cast=0;this.end()}break;
  case 'volley':this.vx=0;this.face2();this.y=lerp(this.y,hoverY,.08);if(this.t<dt*1.5)SFX.magic();
   if(this.t>=.6*k&&!this.fired){this.fired=1;const n=this.phase>1?5:3,a0=Math.atan2(p.cy-(this.y+14),p.cx-this.cx);
    for(let i=0;i<n;i++){const a=a0+(i-(n-1)/2)*0.2;G.proj.push({x:this.cx-3,y:this.y+12,w:6,h:6,vx:Math.cos(a)*165,vy:Math.sin(a)*165,g:0,dmg:15,life:3,friendly:false,kind:'thorn'})}}
   if(this.t>.6*k+.6){this.fired=0;this.end()}break;
  case 'roots':this.vx=0;this.y=lerp(this.y,hoverY-20,.06);if(this.t>.3&&this.n===undefined){this.n=0;this.nt=0}
   if(this.n!==undefined){this.nt-=dt;if(this.nt<=0&&this.n<(this.phase>1?4:3)){this.n++;this.nt=.5;G.haz.push({kind:'root',x:p.cx-12,y:fy-42,w:24,h:42,warn:.7,act:.4,t:0,dmg:18})}if(this.n>=(this.phase>1?4:3)&&this.nt<-.6){this.n=undefined;this.end()}}break;
  case 'crows':this.vx=0;if(this.t<dt*1.5)SFX.magic();if(this.t>.8&&!this.summoned){this.summoned=1;for(const d of[-1,1]){const e=new Enemy('crow',this.cx+d*30,this.y+4,'summon');e.summon=true;e.aggro=true;e.cd=rand(.3,1);G.enemies.push(e);Parts.burst(e.cx,e.cy,12,{c:['#2a0e3a','#7a3aaa'],sp0:20,sp1:60})}}
   if(this.t>1.3){this.summoned=0;this.end()}break;
  case 'tele':this.vx=0;if(this.t<.35)this.alpha=1-this.t/.35;else if(!this.moved){this.moved=1;const side=Math.random()<.5?-1:1;let nx=p.cx+side*130;if(nx<b.x+50||nx>b.x+b.w-50)nx=p.cx-side*130;this.x=clamp(nx,b.x+40,b.x+b.w-60)-this.w/2;this.y=hoverY;SFX.magic()}
   else{this.alpha=Math.min(1,(this.t-.35)/.35);if(this.t>.8){this.moved=0;this.alpha=1;this.end(.3)}}break;
  case 'beam':{this.vx=0;const cxr=b.x+b.w/2;if(this.t<.5){this.x=lerp(this.x,cxr-this.w/2,.1);this.y=lerp(this.y,fy-110,.1)}
   if(this.t>=.5&&!this.sc){this.sc=1;this.low=Math.random()<.5;SFX.magic();this.warnT=1}
   if(this.sc===1&&this.t>=1.5){this.sc=2;const dir=Math.random()<.5?1:-1;const h=this.low?{y:fy-18,h:18}:{y:fy-58,h:30};
    G.haz.push({kind:'scythe',x:dir>0?b.x-30:b.x+b.w-10,y:h.y,w:40,h:h.h,vx:dir*260,dmg:20,t:0});SFX.swing()}
   if(this.t>2.9){this.sc=0;this.end()}break}
  // Lullaby: she sings, rings of song roll outward (roll through them), and the dead get up
  case 'lullaby':{this.vx=0;this.face2();this.y=lerp(this.y,hoverY-14,.06);if(this.t<dt*1.5){SFX.lullaby();this.rq=this.phase>1?3:2;this.rnext=.7;this.raised=0}
   if(this.rq>0&&this.t>=this.rnext){this.rq--;this.rnext+=.8;G.haz.push({kind:'ring',col:'v',x:this.cx,y:this.cy,r:6,spd:125,max:300,dmg:15,t:0});SFX.magic()}
   if(!this.raised&&this.t>1.1&&G.enemies.filter(e=>!e.dead).length<2){this.raised=1;for(const d of[-1,1]){const x=clamp(this.cx+d*rand(70,120),b.x+40,b.x+b.w-40),e=new Enemy('husk',x,fy,'summon');e.summon=true;e.aggro=true;e.state='chase';G.enemies.push(e);
     Parts.burst(x,fy-6,14,{c:['#2a0e3a','#7a3aaa','#6e6252'],sp0:20,sp1:70,a0:Math.PI,a1:Math.PI*2,g:200})}}
   if(this.rq<=0&&this.t>this.rnext+.5)this.end();break}}}
 end(c){this.go('float');this.cool=c??(this.phase>1?rand(.22,.6):rand(.55,1.05))}
 onPhase2(){SFX.roar();G.addShake(5);this.go('tele')}
 draw(t){const b=this,s=this.state,cast=s==='volley'||s==='roots'||s==='crows'||s==='beam'||s==='lullaby',ph2=b.phase>1&&!b.kneel;sprite(this.cx,this.by,110,120,()=>{ctx.save();ctx.translate(b.cx,b.by+(b.kneel?6:0));ctx.scale(b.face,1);ctx.scale(1.25,1.25);
  // phase 2: shadow arms unfold from her back
  if(ph2)for(const d of[-1,1]){const w=Math.sin(t*2.4+d)*.15;strand(d*3,-33,d>0?2.4+w:-2.4-w,26,6,'#140818',d*-.9,8);strand(d*3,-33,d>0?2.4+w:-2.4-w,24,3,'#4a2260',d*-.9,8)}
  // smoke she floats on
  for(let i=0;i<7;i++){ctx.globalAlpha=.85-i*.09;strand(Math.sin(t*2+i)*2.4-4+i*1.4,-13,.2*Math.sin(t*1.6+i*1.7),12-i,6-i*.4,i%2?'#2a1a32':'#3b2a45',.6*Math.sin(t*1.3+i),5)}ctx.globalAlpha=1;
  // long grey hair, falling behind her to the waist
  for(let i=0;i<8;i++){const a=ph2?Math.PI-.55+(i-3.5)*.16+Math.sin(t*1.6+i)*.16:-.28+(i-3.5)*.06+Math.sin(t*2+i*.8)*.1-(cast?.35:0);strand(-4.6+i*1.2,-41.5,a,23-Math.abs(i-3.5)*1.6,3.2,i%2?'#8c848e':'#625a68',ph2?.6:.35,6)}  // hair rises as if underwater in phase 2
  // robe with a tattered hem
  blob([-5,-35.4,5,-35.4,6.4,-28,4,-22,8.6,-16,11.4,-11.6,0,-10.6,-11.4,-11.6,-8.6,-16,-4.4,-22,-6.4,-28],'#3b2a45');blob([-5,-35.4,-1.4,-35.4,-1.6,-22,-2.6,-11,-11.4,-11.6,-8.6,-16,-4.4,-22,-6.4,-28],'#2a1a32');
  ctx.strokeStyle='#22142a';ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(-1.6,-26);ctx.quadraticCurveTo(-3.6,-19,-5.4,-13);ctx.moveTo(3.4,-26);ctx.quadraticCurveTo(5.2,-19,7.4,-13.4);ctx.moveTo(.8,-21);ctx.lineTo(.4,-12);ctx.stroke();
  R(3.6,-19.6,2.4,2.2,'#4a3456');ctx.strokeStyle='#9a88aa';ctx.lineWidth=.25;ctx.beginPath();for(let i=0;i<4;i++){ctx.moveTo(3.4+i*.8,-19.9);ctx.lineTo(3.6+i*.8,-19.3)}ctx.stroke();
  {const hem=()=>{ctx.beginPath();for(let i=0;i<=13;i++)ctx.lineTo(-10.2+i*1.6,-12.8+(i%2)*1.1);ctx.stroke()};ctx.strokeStyle='#7a4e94';ctx.lineWidth=.5;hem();if(ph2){ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(190,120,255,${.5+.3*Math.sin(t*5)})`;ctx.lineWidth=.8;hem();ctx.globalCompositeOperation='source-over'}}
  blob([-6.6,-35.2,6.4,-35.2,7.6,-30.4,3,-27.8,-2,-28.6,-7.4,-30.4],'#22142a');R(-6.4,-35.4,12.8,.6,'#4a3258');for(let i=0;i<7;i++)strand(-6.6+i*2.2,-29.8+Math.abs(i-3)*.3,.05+Math.sin(t*2+i)*.1,2.6,.7,'#4a3258',.2,3);
  R(-4.2,-23,8.4,1.2,'#1a0e20');
  {const sw=Math.sin(t*2.2)*.15;strand(-2.6,-22,.1+sw,4.6,.4,'#5a4a3a',0,3);R(-3.3,-17.6,1.4,.6,'#d8ccb4');R(-3.2,-17.8,.4,1,'#d8ccb4');
   strand(1.2,-22,-.05+sw,3.2,.4,'#5a4a3a',0,3);ctx.strokeStyle='#6a5030';ctx.lineWidth=.45;ctx.beginPath();ctx.moveTo(1.3,-19);ctx.lineTo(1.4,-15.6);ctx.moveTo(.4,-18);ctx.lineTo(2.3,-18.2);ctx.moveTo(1.4,-15.8);ctx.lineTo(.6,-14.6);ctx.moveTo(1.4,-15.8);ctx.lineTo(2.2,-14.6);ctx.stroke();circ(1.3,-19.4,.6,'#8a6a44');
   strand(3.4,-22,.0+sw,2.4,.35,'#5a4a3a',0,3);circ(3.5,-19.4,.55,'#b8a0c8')}
  for(let i=0;i<7;i++)strand(-9.6+i*3.2,-13.4,.15*(i-3)+Math.sin(t*2.6+i)*.16,8-(i%2)*2.4,3.6,i%2?'#2a1a32':'#3b2a45',.25,4);
  ctx.strokeStyle='#6a4a7a';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(1.8,-33);ctx.quadraticCurveTo(4,-24,3,-12);ctx.stroke();
  // arms in wide sleeves; hands end where the casting glow is drawn
  const arm=(sx,sy,hx,hy,ex)=>{const mx=(sx+hx)/2+ex,my=(sy+hy)/2+2,a1=Math.atan2(mx-sx,my-sy),a2=Math.atan2(hx-mx,hy-my);
   const el=tseg(sx,sy,a1,Math.hypot(mx-sx,my-sy),2.6,2,'#3b2a45');strand(el[0],el[1],.15*Math.sign(ex||1),7,3.6,'#2a1a32',.3,4);tseg(el[0],el[1],a2,Math.hypot(hx-mx,hy-my),1.6,1.2,'#d8d0c6');
   for(let i=-1;i<=1;i++)strand(hx,hy,a2+i*.3,2.2,.6,'#d8d0c6',0,2)};
  const ay=pz(b,'ay',cast?-41:-22);arm(-5,-32,-9,ay,-2.4);
  // face: gaunt, long-nosed, hollow eyes lit violet
  blob([-4.2,-36,-5,-41,-2.6,-44.4,1.8,-44.2,4.6,-40.6,6.2,-38.6,4.4,-36.8,2.4,-34.4,-1.6,-34.2],'#ddd5cc');blob([-4.2,-36,-5,-41,-3,-43.6,-2.2,-34.4],'#b8aea6');
  ctx.strokeStyle='#a0968e';ctx.lineWidth=.3;ctx.beginPath();ctx.arc(-.6,-38.4,1.5,.3,2.8);ctx.moveTo(1.6,-37.6);ctx.quadraticCurveTo(1,-36.4,1.4,-35.6);ctx.moveTo(4.2,-37.8);ctx.quadraticCurveTo(4.6,-36.6,4.2,-35.8);ctx.moveTo(-3.4,-41.6);ctx.lineTo(-1.4,-42);ctx.stroke();
  circ(-.6,-39.4,1.2,'#1a0a1a');circ(2.8,-39.4,1.1,'#1a0a1a');glow(-.6,-39.4,.9,.9,'200,140,255');glow(2.8,-39.4,.8,.9,'200,140,255');R(.6,-35.8,3,.6,'#6a5a5a');
  // crown of blackened twigs
  for(let i=0;i<6;i++)strand(-4+i*1.8,-43.4,Math.PI+(i-2.5)*.22,5+(i%2)*2.6,1.2,'#2e2014',(i-2.5)*.3,4);
  for(let i=0;i<4;i++)strand(-4.8+i*1.4,-42.6,-.2+(i-1.5)*.08,4.6,2.4,i%2?'#9a92a0':'#7a7280',.2,4);
  for(let i=0;i<3;i++)strand(2.6+i*.9,-38,.12+i*.05+Math.sin(t*2+i)*.06,12-i*2,2.4,i%2?'#a8a0aa':'#8c848e',-.25,5); // locks over the shoulder
  arm(5,-32,8,pz(b,'ay2',cast?-44:-22),2.4);
  if(s==='lullaby'){blob([2.6,-36.6,4.6,-37.2,4.4,-35.2,2.6,-35],'#1a0a1a');for(let i=0;i<3;i++){const u=((t*.9+i/3)%1),nx=6+u*10,ny=-38-u*14+Math.sin(u*9)*2;ctx.globalAlpha=1-u;circ(nx,ny,1.1,'#d8b8ff');R(nx+.8,ny-4,.5,4,'#d8b8ff');ctx.globalAlpha=1}}
  ctx.restore()},{flash:this.flash>0,alpha:this.alpha,foot:4});
  if(cast&&!this.kneel){ctx.save();ctx.translate(this.cx,this.by);ctx.scale(this.face,1);ctx.scale(1.25,1.25);ctx.globalCompositeOperation='lighter';const r=2.6+Math.sin(t*20);circ(8,-44,r+1.5,'rgba(176,112,255,.5)');circ(-9,-41,r+1.5,'rgba(176,112,255,.5)');circ(8,-44,1.4,'#f0d8ff');circ(-9,-41,1.4,'#f0d8ff');ctx.restore()}}
}

// ---------- Ser Ossian, the Bell-Knight ----------
class Ossian extends Boss{
 perilous(s){return s==='toll'||s==='knell'}
 constructor(...a){super(...a);this.tolls=[.75,.5,.25]}
 onHurt(dmg){if(this.state==='stance'&&!this.countered){this.countered=1;this.hp+=dmg;SFX.clang();this.go('riposte');G.hitstop=.08;Parts.burst(this.cx,this.cy-6,14,{c:['#fff0c0','#ffd080'],sp0:40,sp1:140,l0:.1,l1:.3})}}
 ai(dt){const p=G.player,dx=p.cx-this.cx,adx=Math.abs(dx),k=this.spd,b=roomBounds(G.room);
  if(this.tolls.length&&this.hp<this.maxHp*this.tolls[0]&&['walk','idle','recover'].includes(this.state)){this.tolls.shift();this.go('toll');this.vx=0}
  switch(this.state){
  case 'idle':case 'walk':this.face2();this.vx=adx>50?this.face*70:0;this.cool-=dt;
   if(this.cool<=0){const o=adx<90?['combo','combo','stance','lunge','knell']:['lunge','lunge','combo','knell'];if(this.phase>1)o.push('spin','spin');this.go(pick(o));this.vx=0;this.ci=0}break;
  case 'combo':{const n=this.phase>1?4:3,wd=[.38,.26,.3,.24][this.ci]*k;this.vx=approach(this.vx,0,700*dt);
   if(this.t<wd){if(this.t<dt*1.5)this.face2()}else if(this.t<wd+.12){if(!this.sw){this.sw=1;this.hitDone=false;SFX.swing();this.vx=this.face*150}this.strike(this.fhb(-6,-46,58,46),19)}
   else if(this.t>wd+.2){this.sw=0;this.ci++;if(this.ci>=n){this.go('recover');this.rt=.7}else{this.t=0}}break}
  case 'lunge':if(this.t<.25){this.vx=-this.face*190}else if(this.t<.25+.45*k){this.vx=0;this.face2()}else if(this.t<.25+.45*k+.3){if(!this.sw){this.sw=1;SFX.dash()}this.vx=this.face*360;this.strike(this.fhb(-6,-34,46,20),24)}
   else{this.sw=0;this.vx=approach(this.vx,0,1400*dt);if(this.t>.25+.45*k+.9){this.go('recover');this.rt=.3}}break;
  case 'stance':this.vx=0;this.countered=0;if(this.t>1.0){this.go('heavy')}break;
  case 'riposte':case 'heavy':{const wd=this.state==='riposte'?.12:.3;this.vx=0;if(this.t<wd){this.face2()}else if(this.t<wd+.14){if(!this.sw){this.sw=1;SFX.heavy();this.vx=this.face*80}this.strike(this.fhb(-16,-56,82,56),30)}
   else if(this.t>wd+.8){this.sw=0;this.go('recover');this.rt=.3}break}
  case 'toll':{this.vx=0;const cx=b.x+b.w/2;if(this.t<.6){this.x=lerp(this.x,cx-this.w/2,.08)}if(this.t>1.0&&!this.tolled){this.tolled=1;SFX.bell();G.addShake(8);
    const n=this.phase>1?2:1;for(let i=0;i<n;i++)G.haz.push({kind:'ring',x:this.cx,y:this.cy,r:6-i*90,spd:150,max:340,dmg:22,t:0})}
   if(this.t>2.4){this.tolled=0;this.go('recover');this.rt=.2}break}
  // Knell: he leaps and brings the sword down like a bell's clapper; the impact rings out
  case 'knell':if(this.t<.5*k){this.vx=0;this.face2()}else if(!this.jumped){this.jumped=1;this.vy=-430;this.onGround=false;this.vx=clamp((p.cx-this.cx)/0.6,-260,260);SFX.heavy()}
   else if(this.onGround&&this.t>.6*k){this.jumped=0;this.vx=0;SFX.bell();G.addShake(9);this.strike(this.fhb(-10,-40,70,40),28);G.haz.push({kind:'ring',x:this.cx+this.face*30,y:this.by-6,r:6,spd:190,max:160,dmg:20,t:0});this.go('recover');this.rt=.75}break;
  // Toll of Ages (phase 2): a spinning advance, the greatsword sweeping all around him
  case 'spin':if(this.t<.55*k){this.vx=0;this.face2();if(this.t<dt*1.5)SFX.rise()}else if(this.t<.55*k+1.1){const ph=Math.floor((this.t-.55*k)/.28);if(ph!==this.sph){this.sph=ph;this.hitDone=false;SFX.swing()}
   this.face2();this.vx=this.face*95;this.strike({x:this.cx-46,y:this.by-44,w:92,h:44},20)}else{this.vx=approach(this.vx,0,900*dt);if(this.t>.55*k+1.9){this.sph=-1;this.go('recover');this.rt=.2}}break;
  case 'recover':this.vx=approach(this.vx,0,800*dt);if(this.t>this.rt)this.end();break}}
 end(){this.go('walk');this.cool=this.phase>1?rand(.05,.3):rand(.3,.7)}
 onPhase2(){Parts.burst(this.cx,this.cy,24,{c:['#ffd080','#fff0c0'],sp0:30,sp1:120})}
 // A towering knight of the old king: steel plate with gold trim, a bronze bell-helm, a greatsword of bell-bronze
 draw(t){const b=this,s=this.state,k=b.spd;sprite(this.cx,this.by,180,120,()=>{ctx.save();ctx.translate(b.cx,b.by);ctx.scale(b.face,1);
  const walk=Math.abs(b.vx)>10&&s==='walk',ph=b.anim*8,kn=b.kneel;const wd=s==='combo'?[.38,.26,.3,.24][b.ci||0]*k:s==='riposte'?.12:.3;let a=.5;
  if(s==='combo'||s==='heavy'||s==='riposte'){a=b.t<wd?((b.ci||0)%2?1.4:-2.3):((b.ci||0)%2?-1.7:1.2)}else if(s==='lunge')a=0;else if(s==='stance')a=-.7;else if(s==='toll')a=-1.57;
  else if(s==='knell')a=b.jumped?-2.5:-2.1;else if(s==='spin')a=b.t<.55*k?-2.8:(b.t*14)%(Math.PI*2);a=pz(b,'a',a);
  const glowS=s==='stance'||s==='spin'||s==='knell';
  const P={k:1.75,hs:1.35,bob:kn?5:walk?-Math.abs(Math.sin(ph))*1.2:0,lean:kn?.5:s==='lunge'&&b.sw?.4:s==='knell'&&!b.jumped?.3:.08,legF:kn?[1.5,2.6]:walk?[Math.sin(ph)*.6,.3+Math.max(0,-Math.cos(ph))*.8]:[.4,.35],legB:kn?[-.2,.2]:walk?[Math.sin(ph+3.1)*.6,.3]:[-.4,.3],
   armB:[a+1.2,.4],armF:[a+Math.PI/2,.1],headTilt:kn?.5:0,
   cape:(n)=>{const sw=Math.sin(t*3)*2-(walk?6:0);blob([n[0]-5,n[1]-2,n[0]+2.6,n[1],n[0]-5,n[1]+22,n[0]-19+sw,n[1]+40,n[0]-22+sw,n[1]+14],'#22305a');blob([n[0]-5,n[1]-2,n[0]-1,n[1],n[0]-7,n[1]+22,n[0]-19+sw,n[1]+40,n[0]-22+sw,n[1]+14],'#1a2648');
    for(let i=0;i<5;i++)strand(n[0]-21+i*3+sw,n[1]+32+i*1.4,-.3+Math.sin(t*3+i)*.14,9-i*.8,4.6,i%2?'#1a2648':'#22305a',.3,4);ctx.strokeStyle='#d8b070';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(n[0]-4,n[1]+20);ctx.quadraticCurveTo(n[0]-12+sw,n[1]+32,n[0]-19+sw,n[1]+39);ctx.stroke();
    for(const [u,v] of[[.3,.4],[.6,.65]]){const x=lerp(n[0]-6,n[0]-18+sw,u),y=lerp(n[1]+6,n[1]+34,v);ctx.fillStyle='#b08a40';ctx.beginPath();ctx.moveTo(x-1.8,y+2.4);ctx.quadraticCurveTo(x-1.6,y-1,x,y-1.2);ctx.quadraticCurveTo(x+1.6,y-1,x+1.8,y+2.4);ctx.fill();R(x-2,y+2.2,4,.5,'#e0b870');circ(x,y+3,.5,'#e0b870')}},
   collar:(n,sh)=>{blob([n[0]-6,n[1]+1,n[0]-2,n[1]-3,n[0]+5,n[1]-2,n[0]+6,n[1]+3,n[0]-1,n[1]+5],'#5a6478');ctx.strokeStyle='#d8b070';ctx.lineWidth=.9;ctx.beginPath();ctx.arc(n[0],n[1]+1,5.6,3.3,6.1);ctx.stroke()},
   head:()=>{for(let i=0;i<4;i++)strand(-.4-i*.5,-13.6+i*.6,-2.15-i*.1+Math.sin(t*4+i)*.12-(walk?.3:0),9-i*.6,2.2,i%2?'#e8dcc0':'#bfb294',.8,5);
    blob([-4.6,.4,-5.6,-5.4,-3.4,-10.8,0,-12.8,3.4,-11,5.8,-5.6,5.2,.4],'#a8844a');blob([-4.6,.4,-5.6,-5.4,-3.4,-10.8,-1.2,-12.4,-1,.4],'#6e5428');
    ctx.strokeStyle='#e8c680';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(-3,-10);ctx.quadraticCurveTo(0,-12.2,3,-10.2);ctx.stroke();
    R(-5.2,-1.8,10.8,1.7,'#e0b870');for(let i=0;i<5;i++)circ(-4.2+i*2.2,-1,.35,'#7a5a28');for(let r=0;r<2;r++)for(let c=0;c<3;c++)circ(3.4+c*.8,-3.4+r*.8,.25,'#140e08');
    ctx.strokeStyle='#d4b47a';ctx.lineWidth=.3;ctx.beginPath();ctx.moveTo(-3.4,-7.4);ctx.lineTo(-2.2,-6.4);ctx.moveTo(4.4,-9);ctx.lineTo(3.6,-7.6);ctx.stroke();R(.8,-5.8,4.8,1.1,'#140e08');R(2.8,-8.6,1.1,6.4,'#140e08');glow(3.2,-5.2,1.4,glowS?.9:.35,'255,210,120');R(-.6,-15.4,1.8,2.8,'#e0b870');circ(.3,-15.8,1.3,'#e0b870')},
   frontItem:h=>{ctx.save();ctx.translate(h[0],h[1]);ctx.rotate(a);R(-7,-1.3,9,2.6,'#3a2a1a');circ(-7.6,0,1.8,'#e0b870');
    ctx.fillStyle='#c89a50';ctx.beginPath();ctx.moveTo(2,-6.5);ctx.quadraticCurveTo(5.6,-5.6,4.6,0);ctx.quadraticCurveTo(5.6,5.6,2,6.5);ctx.lineTo(3,0);ctx.fill();
    poly([4.6,-3.4,42,-2.8,49,0,42,2.8,4.6,3.4],'#b08a50');R(4.6,-3.4,37,1,'#f4dea8');R(7,-.5,31,1,'#6a5028');for(let i=0;i<4;i++)R(-6+i*2,-1.4,.8,2.8,'#6a4a28');for(let i=0;i<3;i++)circ(9+i*3,1.6,.4,'#f4dea8');
    if(glowS){ctx.globalCompositeOperation='lighter';poly([4.6,-3.4,42,-2.8,49,0,42,2.8,4.6,3.4],'rgba(255,210,130,.35)');ctx.globalCompositeOperation='source-over'}ctx.restore()}};
  const H=humanoid(pzP(b,P),{trim:'#e0b870',skirt:'#4a5470',skirtDk:'#2e3448',knee:'#c8a060',bracer:'#363e56',folds:false,limb:'#46506a',limbDk:'#333a4e',body:'#56607a',bodyDk:'#3e4660',bodyHi:'#e0b870',tabard:'#22305a',belt:'#6a5028',buckle:'#e0b870',pauldron:'#6a7490',hand:'#46506a',fore:'#5a6480',shin:'#5a6480',boot:'#262a36'});
  ctx.save();ctx.translate(H.hip[0],H.hip[1]);ctx.rotate(P.lean);ctx.strokeStyle='#e0b870';ctx.lineWidth=.9;for(let i=1;i<=3;i++){ctx.beginPath();ctx.moveTo(-4*P.k,-i*2.8*P.k);ctx.quadraticCurveTo(0,-i*2.8*P.k+1.4,4.2*P.k,-i*2.8*P.k);ctx.stroke()}
   ctx.translate(2.6*P.k,.6*P.k);ctx.rotate(Math.sin(t*6)*(walk?.5:.15));R(-.3,0,.6,2,'#6a5028');ctx.fillStyle='#c8a04a';ctx.beginPath();ctx.moveTo(-2.4,6);ctx.quadraticCurveTo(-2.2,1.8,0,1.8);ctx.quadraticCurveTo(2.2,1.8,2.4,6);ctx.fill();R(-2.6,5.6,5.2,1,'#e8c870');ctx.restore();
  for(let i=0;i<2;i++)strand(H.hip[0]+(i?1.8:-.4)*P.k,H.hip[1]+.4,(i?.05:-.25)-P.lean*.6+Math.sin(t*3+i*2)*.08-(walk?.25:0),13,5,i?'#22305a':'#1a2648',.1,4);ctx.restore()},{flash:this.flash>0,alpha:this.alpha,foot:8});
  if(s==='stance'){ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.3+.25*Math.sin(t*20);ctx.fillStyle='#ffd080';ctx.beginPath();ctx.ellipse(this.cx,this.cy-2,18,30,0,0,7);ctx.fill();ctx.restore()}}
}

// ---------- Gnasher, the Prince's Hound ----------
class Gnasher extends Boss{
 perilous(s){return s==='howl'||s==='breath'}
 ai(dt){const p=G.player,dx=p.cx-this.cx,adx=Math.abs(dx),k=this.spd,b=roomBounds(G.room);
  switch(this.state){
  case 'idle':case 'prowl':this.face2();this.vx=adx>70?this.face*60:0;this.cool-=dt;
   if(this.cool<=0){let o=adx<80?['bite','bite','pounce','breath']:['charge','pounce','charge','breath'];if(this.phase>1)o.push('frenzy');if(this.phase>1&&Math.random()<.22)o=['howl'];this.go(pick(o));this.vx=0}break;
  case 'charge':if(this.t<.65*k){this.vx=0;if(Math.random()<.4)Parts.add(this.cx-this.face*18,this.by,{c:'#6a5a4a',vx:-this.face*60,vy:-30,life:.3,s:2})}
   else{if(!this.sw){this.sw=1;SFX.roar()}this.vx=this.face*290;this.strike(this,24);
    if(this.hitWall||this.cx<b.x+50||this.cx>b.x+b.w-50){this.sw=0;this.vx=-this.face*60;this.vy=-150;SFX.boom();G.addShake(9);
     if(this.phase>1)for(let i=0;i<5;i++)G.haz.push({kind:'rock',x:b.x+40+rand(0,b.w-90),y:floorY()-12,w:12,h:12,warn:.7+i*.15,act:.2,t:0,dmg:16});this.go('stun')}
    if(this.t>3){this.sw=0;this.end()}}break;
  case 'stun':this.vx=approach(this.vx,0,300*dt);if(this.t>1.4)this.end();break;
  case 'pounce':if(this.t<.45*k){this.vx=0;this.face2()}else if(!this.jumped){this.jumped=1;this.vy=-400;this.onGround=false;this.vx=clamp(dx/0.55,-280,280);SFX.heavy()}
   else{this.strike(this,22);if(this.onGround&&this.t>.55*k){this.jumped=0;SFX.land();G.addShake(4);if(this.frenzy>0){this.frenzy--;this.go('pounce');this.t=.24*k}else{this.go('recover');this.rt=.55}}}break;
  case 'frenzy':this.frenzy=2;this.go('pounce');SFX.roar();break;
  // Ember Breath: the coals the Prince fed it, breathed out along the ground ahead
  case 'breath':this.vx=0;if(this.t<.65*k){this.face2();if(this.t<dt*1.5)SFX.snarl()}else if(!this.bre){this.bre=1;SFX.breath();const fy=floorY();for(let i=0;i<6;i++){const x=this.cx+this.face*(34+i*24)-12;if(x>b.x+20&&x<b.x+b.w-40)G.haz.push({kind:'fire',x,y:fy-12,w:24,h:12,warn:.12+i*.07,act:.9,t:0,dmg:14})}}
   else{if(Math.random()<.7)Parts.add(this.cx+this.face*30,this.by-26,{c:pick(['#ff8a2a','#ffd080','#ff4a1a']),vx:this.face*rand(120,220),vy:rand(-20,40),life:.5,s:2});if(this.t>.65*k+1.3){this.bre=0;this.go('recover');this.rt=.4}}break;
  case 'bite':{const wd=.4*k;this.vx=0;if(this.t<wd)this.face2();else if(this.t<wd+.12){if(!this.sw){this.sw=1;this.hitDone=false;SFX.heavy();this.vx=this.face*120}this.strike(this.fhb(10,-32,46,30),20)}
   else if(this.t<wd+.35){this.sw=0}else if(this.t<wd+.47){if(!this.sw2){this.sw2=1;this.hitDone=false;SFX.heavy();this.vx=this.face*120}this.strike(this.fhb(10,-32,46,30),20)}
   else if(this.t>wd+1){this.sw2=0;this.go('recover');this.rt=.2}break}
  case 'howl':this.vx=0;if(this.t<dt*1.5){SFX.roar();G.addShake(6)}if(this.t>.8&&!this.howled){this.howled=1;if(G.enemies.filter(e=>!e.dead).length<2)for(const d of[-1,1]){const e=new Enemy('hound',clamp(this.cx+d*80,b.x+40,b.x+b.w-40),this.by,'summon');e.summon=true;e.aggro=true;G.enemies.push(e)}
    for(let i=0;i<4;i++)G.haz.push({kind:'rock',x:clamp(p.cx+rand(-120,120),b.x+40,b.x+b.w-52),y:floorY()-12,w:12,h:12,warn:.8+i*.2,act:.2,t:0,dmg:16})}
   if(this.t>1.8){this.howled=0;this.end()}break;
  case 'recover':this.vx=approach(this.vx,0,900*dt);if(this.t>this.rt)this.end();break}}
 end(){this.go('prowl');this.cool=this.phase>1?rand(.04,.22):rand(.18,.5)}
 onPhase2(){this.go('howl')}
 draw(t){const b=this,s=this.state;sprite(this.cx,this.by,180,96,()=>{ctx.save();ctx.translate(b.cx,b.by+(b.kneel?4:0));ctx.scale(b.face,1);
  const run=(s==='charge'&&b.t>.65*b.spd)||(s==='prowl'&&Math.abs(b.vx)>5);quad(b,2.75,{body:'#2a201c',dk:'#181210',mane:'#2e1a14',maneTip:b.phase>1?'#ff7a2a':'#a8401c',collar:'#4a3220',rivets:1,scars:'#5a4038',eye:s==='stun'||b.kneel?'#6a5a4a':'#ff7a2a',barding:'#3a3c46',trim:'#b8902a',muzzle:'#4e505a',chain:'#5e5e66',hot:b.phase>1&&!b.kneel},
   {ph:b.anim*(s==='charge'?17:8),run:run?1:0,crouch:pz(b,'cr',(s==='charge'&&b.t<.65*b.spd)||(s==='pounce'&&b.t<.45*b.spd)?4:b.kneel?6:0),jaw:(s==='bite'&&(b.sw||b.sw2))||s==='howl'||(s==='breath'&&b.t>.4*b.spd),fire:s==='breath'&&b.t>.3*b.spd,headY:pz(b,'hy',s==='stun'?5:b.kneel?6:s==='breath'&&b.t<.65*b.spd?-3:0),tilt:pz(b,'tl',s==='pounce'&&b.jumped?(b.vy<0?.25:-.2):0,26)});
  ctx.restore()},{flash:this.flash>0,alpha:this.alpha,foot:4})}
}
// ---------- Captain Garran, the Bridge-Ward ----------
// A towering Loyalist officer: horned crown great-helm, crimson crest and cape, tower shield, halberd, and a fist
// closed around his oath-coal. Shield Wall blocks frontal hits (heavy attacks break through); three blocked hits earn a counter-charge.
class Captain extends Boss{
 onPhase3(){SFX.horn();G.ftxt.push({x:this.cx,y:this.y-10,text:'Banner up! The bridge holds!',t:0,c:'#ffb090'});this.volleyT=2}
 // Last Stand: the bridge's crossbows keep firing on their own
 tick3(dt){if(this.phase<3||!this.active||this.kneel)return;this.volleyT-=dt;if(this.volleyT<=0){this.volleyT=5;const b=roomBounds(G.room),p=G.player;SFX.horn();for(let i=0;i<4;i++){const x=clamp(p.cx+rand(-110,110),b.x+40,b.x+b.w-52);G.haz.push({kind:'bolt',x:x-4,y:floorY()-22,w:8,h:22,warn:.7+i*.15,act:.15,t:0,dmg:14})}}}
 perilous(s){return s==='bash'||s==='horn'||s==='brand'}
 hurt(dmg,dir,o={}){if(this.state==='wall'&&dir===-this.face&&!o.brk&&this.active&&!this.kneel){SFX.clang();this.flash=.05;this.walled=(this.walled||0)+1;
   Parts.burst(this.cx+this.face*16,this.cy-8,10,{c:['#fff0c0','#ffb060'],sp0:40,sp1:140,l0:.1,l1:.25});return 'block'}return super.hurt(dmg,dir,o)}
 ai(dt){const p=G.player,dx=p.cx-this.cx,adx=Math.abs(dx),k=this.spd,b=roomBounds(G.room);this.tick3(dt);
  switch(this.state){
  case 'idle':case 'walk':this.face2();this.vx=adx>60?this.face*(this.phase>1?72:58):0;this.cool-=dt;
   if(this.cool<=0){const o=adx<80?['thrust','thrust','sweep','wall','bash']:['bash','horn','thrust','wall'];if(this.phase>1)o.push('brand','sweep');if(this.phase>2)o.push('brandcharge','brandcharge');this.ci=0;this.go(pick(o));this.vx=0}break;
  case 'brandcharge':if(this.t<.55*k){this.vx=0;if(this.t<dt*1.5){this.face2();SFX.roar();G.peril(this)}}else if(this.t<.55*k+.7){if(!this.sw){this.sw=1;SFX.heavy()}this.vx=this.face*300;this.strike(this.fhb(-4,-44,30,44),24,{unblock:true});
    if(Math.random()<dt*16)G.haz.push({kind:'fire',x:this.cx-12,y:floorY()-12,w:24,h:12,warn:0,act:1.4,t:0,dmg:10,multi:1});if(this.hitWall)this.t=.55*k+.7}else{this.sw=0;this.vx=approach(this.vx,0,900*dt);if(this.t>.55*k+1.2){this.go('recover');this.rt=.4}}break;
  case 'thrust':{const n=this.phase>1?3:2,wd=(this.ci?.3:.48)*k;this.vx=approach(this.vx,0,700*dt);
   if(this.t<wd){if(this.t<dt*1.5)this.face2()}else if(this.t<wd+.14){if(!this.sw){this.sw=1;this.hitDone=false;SFX.thrust();this.vx=this.face*170}this.strike(this.fhb(0,-30,64,14),22)}
   else if(this.t>wd+.26){this.sw=0;this.ci++;if(this.ci>=n){this.go('recover');this.rt=.6}else this.t=0}break}
  case 'sweep':this.vx=0;if(this.t<.7*k){if(this.t<dt*1.5)SFX.rise()}else if(this.t<.7*k+.2){if(!this.sw){this.sw=1;SFX.heavy();G.addShake(3)}this.strike(this.fhb(-20,-56,84,56),28)}else if(this.t>.7*k+.8){this.sw=0;this.go('recover');this.rt=.4}break;
  case 'bash':if(this.t<.5*k){this.vx=0;this.face2()}else if(this.t<.5*k+.42){if(!this.sw){this.sw=1;SFX.heavy()}this.vx=this.face*280;this.strike(this.fhb(-4,-44,30,44),20,{unblock:true});if(this.hitWall)this.t=.5*k+.42}
   else{this.sw=0;this.vx=approach(this.vx,0,900*dt);if(this.t>.5*k+1.1){this.go('recover');this.rt=.3}}break;
  case 'horn':this.vx=0;if(this.t<dt*1.5)SFX.horn();if(this.t>.9&&!this.blown){this.blown=1;const fy=floorY();for(let i=0;i<(this.phase>1?7:5);i++){const x=clamp(p.cx+rand(-140,140),b.x+40,b.x+b.w-52);G.haz.push({kind:'bolt',x:x-4,y:fy-22,w:8,h:22,warn:.6+i*.16,act:.15,t:0,dmg:16})}}
   if(this.t>2.2){this.blown=0;this.go('recover');this.rt=.2}break;
  case 'wall':this.vx=0;if(this.t<dt*1.5){this.walled=0;SFX.clank()}if(this.walled>=3||this.t>1.8){const c=this.walled>=3;this.walled=0;if(c){this.go('bash');this.t=.25*k}else{this.go('recover');this.rt=.1}}break;
  case 'brand':this.vx=0;if(this.t<.8*k){if(this.t<dt*1.5)SFX.roar()}else if(!this.branded){this.branded=1;SFX.boom();G.addShake(9);const fy=floorY();
    for(let i=1;i<=7;i++)for(const d of[-1,1]){const x=this.cx+d*i*26-12;if(x>b.x+20&&x<b.x+b.w-40)G.haz.push({kind:'fire',x,y:fy-12,w:24,h:12,warn:.08*i,act:.9,t:0,dmg:14})}this.strike(this.fhb(-10,-40,60,40),26)}
   else if(this.t>.8*k+1.2){this.branded=0;this.go('recover');this.rt=.4}break;
  case 'recover':this.vx=approach(this.vx,0,800*dt);if(this.t>this.rt)this.end();break}}
 end(){this.go('walk');this.cool=this.phase>1?rand(.05,.3):rand(.28,.65)}
 onPhase2(){SFX.roar();G.addShake(6);Parts.burst(this.cx-this.face*6,this.cy,30,{c:['#ff8a2a','#ffd080'],sp0:30,sp1:140,l0:.4,l1:1})}
 draw(t){const b=this,s=this.state,k=b.spd,kn=b.kneel,hot=b.phase>1&&!kn;sprite(this.cx,this.by,190,120,()=>{ctx.save();ctx.translate(b.cx,b.by);ctx.scale(b.face,1);
  const walk=Math.abs(b.vx)>10&&s==='walk',ph=b.anim*7;let a=.45;
  if(s==='thrust'){const wd=(b.ci?.3:.48)*k;a=b.t<wd?-.35:0}else if(s==='sweep')a=b.t<.7*k?-2.6:lerp(-2.6,1.2,Math.min(1,(b.t-.7*k)/.2));else if(s==='brand')a=b.t<.8*k?-2.4:1.5;else if(s==='bash'||s==='wall')a=.9;else if(s==='horn')a=.5;a=pz(b,'a',a);
  const shieldUp=s==='wall'||s==='bash'||kn===false&&s==='thrust'&&b.t<.1;
  const P={k:1.8,hs:1.4,bob:kn?6:walk?-Math.abs(Math.sin(ph))*1.2:0,lean:kn?.55:s==='bash'&&b.sw?.4:s==='wall'?.18:.06,legF:kn?[1.5,2.6]:walk?[Math.sin(ph)*.6,.3+Math.max(0,-Math.cos(ph))*.8]:s==='wall'?[.6,.5]:[.4,.35],legB:kn?[-.2,.2]:walk?[Math.sin(ph+3.1)*.6,.3]:[-.45,.3],
   armF:s==='thrust'?[a+1.57,0]:[a+Math.PI/2,.15],armB:pzA(b,'B',s==='horn'?[2.7,2.2]:shieldUp?[1.3,.3]:[.3,1.4]),shieldFront:shieldUp,headTilt:kn?.5:s==='horn'?-.3:0,
   cape:(n)=>{const sw=Math.sin(t*2.6)*2-(walk?6:0);blob([n[0]-5,n[1]-2,n[0]+2,n[1],n[0]-4,n[1]+26,n[0]-20+sw,n[1]+44,n[0]-24+sw,n[1]+16],'#6e1820');blob([n[0]-5,n[1]-2,n[0]-1,n[1],n[0]-7,n[1]+26,n[0]-20+sw,n[1]+44,n[0]-24+sw,n[1]+16],'#4a0e16');
    for(let i=0;i<6;i++)strand(n[0]-23+i*3+sw,n[1]+36+i*1.4,-.3+Math.sin(t*3+i)*.15,10-i*.8,4.4,i%2?'#4a0e16':'#6e1820',.3,4);
    ctx.strokeStyle='#3a0a10';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(n[0]-8,n[1]+4);ctx.quadraticCurveTo(n[0]-12+sw*.5,n[1]+20,n[0]-15+sw,n[1]+34);ctx.stroke()},
   collar:(n,sh)=>{for(const d of[0,1]){blob([n[0]-6.5+d*1.5,n[1]+1+d,n[0]-3,n[1]-3.5+d,n[0]+5,n[1]-2.5+d,n[0]+6.5,n[1]+2.5+d,n[0]-1,n[1]+5+d],d?'#4a505e':'#3a3f4a')}ctx.strokeStyle='#b8902a';ctx.lineWidth=.8;ctx.beginPath();ctx.arc(n[0],n[1]+1.5,6,3.4,6);ctx.stroke()},
   head:()=>{for(let i=0;i<6;i++)strand(-1.4-i*.45,-9.2+i*.7,-1.95-i*.12+Math.sin(t*4+i)*.12-(walk?.35:0),11-i*.8,2.4,i%2?'#7a1820':'#3a0a10',.8,5);
    blob([-4,.2,-4.6,-6.2,-1,-9.4,3.3,-8.6,5,-4.6,4.6,.2],'#454b58');blob([-4,.2,-4.6,-6.2,-1.6,-9,-.6,.2],'#2c313c');
    R(.8,-5,4,1.1,'#100c10');glow(2.8,-4.5,1.4,['bash','horn','brand','wall'].includes(s)?1:.6,'255,70,40');
    R(-4,-8,8.2,1.5,'#c8a03a');R(-4,-8,8.2,.5,'#f0d27a');for(let i=0;i<4;i++)poly([-3.2+i*2.2,-7.9,-2.5+i*2.2,-10.6,-1.8+i*2.2,-7.9],'#c8a03a');
    strand(-2.8,-7.6,-2.5,8,2.6,'#e6dac0',1.3,6);strand(3,-7.8,2.75,7.4,2.4,'#e6dac0',-1.25,6)},
   backItem:hb=>{if(s==='horn'){ctx.save();ctx.translate(hb[0],hb[1]);ctx.rotate(-.6);strand(0,0,1.9,9,3.2,'#d8c8a0',-.9,6);R(-.6,-1,1.6,1.6,'#b8902a');ctx.restore();return}
    if(shieldUp){ctx.save();ctx.translate(hb[0]+5,hb[1]-6);blob([-4,-12,7,-12.4,7.4,8,1.6,15,-4.4,8],'#24262e');blob([-3,-11,6,-11.4,6.4,7.2,1.6,13.4,-3.4,7.2],'#5a2026');
     ctx.strokeStyle='#c8a03a';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-3,-11);ctx.lineTo(6,-11.4);ctx.lineTo(6.4,7.2);ctx.lineTo(1.6,13.4);ctx.lineTo(-3.4,7.2);ctx.closePath();ctx.stroke();
     R(.4,-4,2.6,2,'#e0bc60');strand(.6,-4,-2.6,4,1.2,'#e0bc60',.9,3);strand(2.8,-4,2.6,4,1.2,'#e0bc60',-.9,3);R(1.1,-2,1.2,4,'#e0bc60');ctx.restore()}
    // the fist around the oath-coal
    ctx.save();ctx.translate(hb[0],hb[1]);circ(0,0,2.2,'#3a3f4a');glow(.4,-.4,2.6+Math.sin(t*7)*.4,.9,'255,110,30');if(Math.random()<.3)Parts.add(b.cx+b.face*hb[0],b.by+hb[1]-2,{c:'rgba(90,80,80,.6)',vy:-20,vx:rand(-5,5),life:.8,s:1});ctx.restore()},
   frontItem:h=>{ctx.save();ctx.translate(h[0],h[1]);ctx.rotate(a);R(-16,-1.2,62,2.4,'#4a3424');R(-16,-1.2,62,.7,'#6a4a30');
    ctx.fillStyle='#9aa0ac';ctx.beginPath();ctx.moveTo(38,-1);ctx.quadraticCurveTo(42,-11,50,-10);ctx.quadraticCurveTo(46,-4,47,0);ctx.lineTo(38,1.4);ctx.fill();R(38,-10.4,12,.8,'#e8ecf2');
    poly([44,-1.4,56,0,44,1.4],'#c8ccd6');poly([38,1,34,6,40,2],'#9aa0ac');R(36,-2,3,4,'#b8902a');
    if(hot||s==='brand'){ctx.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const f=Math.sin(t*12+i*1.9);strand(40+i*3,-6+f,Math.PI+f*.2,6+f*2,3,i%2?'#ff6a1a':'#ffb040',f*.3,3)}ctx.globalCompositeOperation='source-over'}ctx.restore()}};
  const H=humanoid(pzP(b,P),{limb:'#3b3f4a',limbDk:'#2a2d36',body:'#4a4f5c',bodyDk:'#353944',bodyHi:'#c8a03a',tabard:'#7a1b24',belt:'#2a1a12',buckle:'#c8a03a',pauldron:'#5a6070',hand:'#3b3f4a',fore:'#4a505c',shin:'#4a505c',boot:'#22252c',
   trim:'#c8a03a',skirt:'#555b68',skirtDk:'#33363f',bracer:'#2a2d36',knee:'#6a7080',folds:false,
   chest:k=>{plateChest(k);ctx.strokeStyle='#c8a03a';ctx.lineWidth=.35*k;ctx.beginPath();ctx.moveTo(-3.4*k,-10*k);ctx.quadraticCurveTo(-1*k,-6.6*k,1.2*k,-6.2*k);ctx.stroke();circ(1.2*k,-5.8*k,.9*k,'#c8a03a');circ(1.2*k,-5.8*k,.45*k,'#7a1b24');circ(1*k,-6.1*k,.25*k,'#f0d27a')}});
  // ring of toll-keys at the belt, tabard tails
  ctx.save();ctx.translate(H.hip[0]-1.5*P.k,H.hip[1]+.6*P.k);ctx.rotate(Math.sin(t*5)*(walk?.4:.1));ctx.strokeStyle='#9a8050';ctx.lineWidth=.8;ctx.beginPath();ctx.arc(0,2.2,2,0,7);ctx.stroke();for(let i=0;i<3;i++)R(-1.4+i*1.2,3.6,.6,3+i%2,'#b8a060');ctx.restore();
  for(let i=0;i<2;i++)strand(H.hip[0]+(i?1.8:-.4)*P.k,H.hip[1]+.4,(i?.05:-.25)-P.lean*.6+Math.sin(t*3+i*2)*.08-(walk?.25:0),14,5,i?'#7a1b24':'#5a141c',.1,4);
  ctx.restore()},{flash:this.flash>0,alpha:this.alpha,foot:8})}
}
// ================= CHAPTER II BOSSES =================
// ---------- Captain Morrow, the Drowned Admiral (sea-green) ----------
// Scuttled his own fleet across Saltmere's harbour mouth so no Dawnguard ship could reach the castle, and went down with it.
class Morrow extends Boss{
 perilous(s){return s==='chain'||s==='broadside'||s==='surge'}
 onHook(){if(this.state!=='hook')return;const p=G.player;p.vx=(this.cx>p.cx?1:-1)*320;p.vy=-80;p.hurtDur=.4;this.thrown=0;this.go('cutlass');this.ci=0;this.t=-.15;SFX.heavy()}
 ai(dt){const p=G.player,dx=p.cx-this.cx,adx=Math.abs(dx),k=this.spd,b=roomBounds(G.room),fy=floorY();
  switch(this.state){
  case 'idle':case 'walk':this.face2();this.vx=adx>70?this.face*(this.phase>1?70:56):0;this.cool-=dt;
   if(this.cool<=0){const o=adx<90?['cutlass','cutlass','anchor','chain']:['hook','broadside','surge','anchor'];if(this.phase>1)o.push('surge','broadside');this.ci=0;this.go(pick(o));this.vx=0}break;
  case 'cutlass':{const n=this.phase>1?3:2,wd=(this.ci?.26:.42)*k;this.vx=approach(this.vx,0,700*dt);
   if(this.t<wd){if(this.t<dt*1.5)this.face2()}else if(this.t<wd+.14){if(!this.sw){this.sw=1;this.hitDone=false;SFX.swing();this.vx=this.face*150}this.strike(this.fhb(-4,-40,54,30),20)}
   else if(this.t>wd+.24){this.sw=0;this.ci++;if(this.ci>=n){this.go('recover');this.rt=.55}else this.t=0}break}
  case 'anchor':this.vx=0;if(this.t<.8*k){if(this.t<dt*1.5)SFX.rise()}else if(!this.slammed){this.slammed=1;SFX.boom();G.addShake(8);this.strike(this.fhb(6,-54,62,54),30);
    for(const d of[-1,1])G.proj.push({x:this.cx+this.face*40-6+d*10,y:fy-14,w:12,h:14,vx:d*220,vy:0,g:0,dmg:16,life:.7,friendly:false,kind:'tide',ground:true});
    Parts.burst(this.cx+this.face*40,fy,24,{c:['#cfe6ee','#7aa6b8','#ffffff'],sp0:40,sp1:160,a0:Math.PI,a1:Math.PI*2,g:400,l0:.3,l1:.7})}
   else if(this.t>.8*k+.9){this.slammed=0;this.go('recover');this.rt=.5}break;
  // the anchor whirls around him on its chain: get out of reach
  case 'chain':{this.vx=approach(this.vx,this.face*24,200*dt);const sp=this.t>.7*k;if(sp){if(!this.sw){this.sw=1;SFX.chain()}if(Math.floor(this.t*3)!==this.cyc){this.cyc=Math.floor(this.t*3);this.hitDone=false;SFX.swing()}
    this.strike({x:this.cx-72,y:this.by-46,w:144,h:40},22,{unblock:true})}if(this.t>.7*k+1.5){this.sw=0;this.go('recover');this.rt=.6}break}
  case 'hook':this.vx=0;if(this.t>=.55*k&&!this.thrown){this.thrown=1;SFX.chain();this.hook={x:this.cx+this.face*16,y:this.by-34,w:12,h:12,vx:this.face*360,vy:0,g:0,dmg:16,life:3,friendly:false,kind:'hook',pierce:false,owner:this};G.proj.push(this.hook)}
   if(this.thrown&&(this.hook.life<=0||!G.proj.includes(this.hook))){this.thrown=0;this.go('recover');this.rt=.4}break;
  // he raises the cutlass and the drowned fleet fires: shot falls on the marked deck
  case 'broadside':this.vx=0;if(this.t<dt*1.5){SFX.horn()}if(this.t>.8&&!this.fired){this.fired=1;for(let i=0;i<(this.phase>1?8:6);i++){const x=clamp(p.cx+rand(-150,150),b.x+40,b.x+b.w-52);G.haz.push({kind:'ball',x:x-7,y:fy-16,w:14,h:16,warn:.7+i*.15,act:.14,t:0,dmg:20})}}
   if(this.t>2.4){this.fired=0;this.go('recover');this.rt=.2}break;
  // a stamp, and the sea answers: a wave runs across the deck. Jump it.
  case 'surge':this.vx=0;if(this.t>.6*k&&!this.surged){this.surged=1;SFX.boom();G.addShake(4);const ds=this.phase>1?[-1,1]:[this.face];
    for(const d of ds)G.proj.push({x:this.cx-8,y:fy-20,w:16,h:20,vx:d*230,vy:0,g:0,dmg:18,life:2.4,friendly:false,kind:'tide',ground:true})}
   if(this.t>.6*k+.7){this.surged=0;this.go('recover');this.rt=.3}break;
  case 'recover':this.vx=approach(this.vx,0,800*dt);if(this.t>this.rt)this.end();break}}
 end(){this.go('walk');this.cool=this.phase>1?rand(.1,.4):rand(.35,.75)}
 onPhase2(){SFX.roar();G.addShake(7);const b=roomBounds(G.room);for(const d of[-1,1]){const e=new Enemy('deckhand',clamp(this.cx+d*120,b.x+40,b.x+b.w-40),floorY(),'summon');e.summon=true;e.aggro=true;e.state='chase';G.enemies.push(e);
   Parts.burst(e.cx,e.by,16,{c:['#cfe6ee','#7aa6b8'],sp0:30,sp1:100,a0:Math.PI,a1:Math.PI*2,g:300})}}
 draw(t){const b=this,s=this.state,k=b.spd,kn=b.kneel,ph2=b.phase>1&&!kn;sprite(this.cx,this.by,200,130,()=>{ctx.save();ctx.translate(b.cx,b.by);ctx.scale(b.face,1);
  const walk=Math.abs(b.vx)>10&&s==='walk',p=b.anim*6;let a=.5,ab=.4;
  if(s==='cutlass'){const wd=(b.ci?.26:.42)*k;a=b.t<wd?-2.2:1.1}else if(s==='anchor')ab=b.t<.8*k?-2.8:1.3;else if(s==='chain')ab=b.t>.7*k?b.t*14:-.6;else if(s==='hook')ab=b.t<.55*k?-1.4:1.4;else if(s==='broadside')a=-2.9;else if(s==='surge')ab=.2;a=pz(b,'a',a);ab=pz(b,'ab',ab);
  const P={k:1.85,hs:1.35,bob:kn?6:walk?-Math.abs(Math.sin(p))*1.2:Math.sin(t*1.4)*.5,lean:kn?.6:s==='anchor'&&b.t>.8*k?.45:s==='surge'?.2:.08,
   legF:kn?[1.5,2.6]:walk?[Math.sin(p)*.6,.3+Math.max(0,-Math.cos(p))*.8]:s==='surge'?[1.1,1.3]:[.4,.35],legB:kn?[-.2,.2]:walk?[Math.sin(p+3.1)*.6,.3]:[-.45,.3],
   armF:[ab+Math.PI/2,.2],armB:[a+Math.PI/2,.15],headTilt:kn?.5:0,
   cape:(n)=>{const sw=Math.sin(t*2.2)*2-(walk?5:0);blob([n[0]-5,n[1]-2,n[0]+3,n[1],n[0]-2,n[1]+30,n[0]-18+sw,n[1]+48,n[0]-22+sw,n[1]+18],'#2a4a46');blob([n[0]-5,n[1]-2,n[0]-1,n[1],n[0]-5,n[1]+30,n[0]-18+sw,n[1]+48,n[0]-22+sw,n[1]+18],'#1c3432');
    for(let i=0;i<7;i++)strand(n[0]-21+i*3+sw,n[1]+38+i*1.2,-.2+Math.sin(t*3+i)*.18,10-i*.7,3.6,i%2?'#1c3432':'#3a5a3a',.3,4);
    for(let i=0;i<9;i++){const u=hash2(i,41),v=hash2(i,42),x=lerp(n[0]-4,n[0]-19+sw,v)+u*3,y=n[1]+6+v*36;circ(x,y,.8+u*.6,'#8a9a8a');circ(x,y,.35,'#1c2a28')}},
   collar:(n)=>{blob([n[0]-6,n[1]+1,n[0]-3,n[1]-3,n[0]+5,n[1]-2.4,n[0]+6.4,n[1]+2.4,n[0]-1,n[1]+5],'#c8b070');for(let i=0;i<3;i++)circ(n[0]-3+i*3,n[1]+3,.8,'#d8d0b0')},
   head:()=>{blob([-3.6,.2,-4.2,-6,-1,-8.6,3.3,-8,4.8,-4.4,4.4,.2],'#6a807a');blob([-3.6,.2,-4.2,-6,-1.6,-8.2,-.6,.2],'#46564f');
    for(let i=0;i<6;i++)strand(-3+i*1.3,-1,.1+i*.05+Math.sin(t*2+i)*.08,5+hash2(i,3)*3,1.3,i%2?'#d8d4c4':'#a8a494',-.2,4);
    circ(2.6,-4.6,1.2,'#0a1414');glow(2.6,-4.6,1.6,ph2||['chain','broadside','surge'].includes(s)?1:.7,'120,240,200');
    blob([-7,-7.4,-3,-11.6,4,-12,8.6,-7.6,4,-8.4,-2,-8.6],'#1e2626');R(-6,-8.2,14,1.2,'#c8a050');circ(1,-10.2,1.3,'#e8d8a0');
    for(let i=0;i<3;i++)circ(-3+i*2.6,-11.2+Math.sin(i)*.4,.6,'#b8b49c');
    for(const [x,y] of[[6,-8.6],[7,-8],[-5.4,-8.4]]){circ(x,y,.7,'#a8a490');circ(x,y,.3,'#2a3430')}strand(-6.4,-7.8,.2+Math.sin(t*1.8)*.15,5,.9,'#3a6a3a',.4,4);strand(7.6,-7.6,-.1+Math.sin(t*1.8+1)*.15,4,.8,'#2e5a30',-.3,4)},
   frontItem:h=>{ctx.save();ctx.translate(h[0],h[1]);ctx.rotate(ab);   // the anchor on its chain
    for(let i=0;i<6;i++){ctx.strokeStyle=i%2?'#5a5a52':'#3a3a34';ctx.lineWidth=1.4;ctx.beginPath();ctx.ellipse(i*3.2+2,0,1.8,1.1,0,0,7);ctx.stroke()}
    ctx.translate(22,0);R(-1.2,-2,2.4,22,'#3a4644');R(-6,-2,12,2.4,'#46524f');ctx.strokeStyle='#3a4644';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,14,11,.25,Math.PI-.25);ctx.stroke();
    poly([-11.4,12,-14,8,-8,11],'#46524f');poly([11.4,12,14,8,8,11],'#46524f');circ(0,-3,2.4,'#5a6a66');R(-1,4,1,14,'#6a7a76');for(let i=0;i<4;i++)circ(-2+i*1.6,8+i*3,.7,'#b8b49c');
    if(ph2){ctx.globalCompositeOperation='lighter';circ(0,14,7,'rgba(120,240,200,.2)');ctx.globalCompositeOperation='source-over'}ctx.restore()},
   backItem:h=>{ctx.save();ctx.translate(h[0],h[1]);weaponShape('sword',a-Math.PI/2+1.5,17);ctx.restore()}};
  const H=humanoid(pzP(b,P),{limb:'#2c3c3a',limbDk:'#1e2a28',body:'#2c4440',bodyDk:'#1c2e2c',bodyHi:'#5a7a70',tabard:'#1e3a3a',belt:'#2a1e14',buckle:'#c8a050',pauldron:'#c8a050',hand:'#6a807a',fore:'#2c4440',shin:'#3a3a34',boot:'#141818',
   trim:'#e8d090',skirt:'#24403c',skirtDk:'#162826',bracer:'#c8a050',folds:false,
   chest:k=>{for(let r=0;r<4;r++)for(const c of[-1.2,1.8]){circ(c*k,(-9+r*2)*k,.42*k,'#c8a050');circ((c+.15)*k,(-9.15+r*2)*k,.15*k,'#f0e0a0')}
    ctx.strokeStyle='#e8d090';ctx.lineWidth=.3*k;ctx.beginPath();ctx.moveTo(-1.8*k,-10.4*k);ctx.lineTo(-1.6*k,-1.8*k);ctx.moveTo(2.4*k,-10.4*k);ctx.lineTo(2.6*k,-1.8*k);ctx.stroke();
    for(const [x,y,r] of[[-3*k,-6*k,.7],[-2.6*k,-4.6*k,.5],[-3.4*k,-3.6*k,.6],[3.4*k,-2.6*k,.5]]){circ(x,y,r*k,'#a8a490');circ(x,y,r*.45*k,'#3a4640')}
    strand(-3.2*k,-8*k,.1+Math.sin(t*2)*.1,3.4*k,.6*k,'#3a6a3a',.3,4)}});
  {ctx.save();ctx.translate(H.neck[0]-1.6*P.k,H.neck[1]+1.6*P.k);for(let i=0;i<6;i++)strand(-2.2+i*.9,0,.1+Math.sin(t*3+i)*.08,3.2,.6,'#e8d090',.1,3);ctx.restore()}
  for(let i=0;i<5;i++)strand(H.hip[0]-3+i*1.6*P.k,H.hip[1]+.6,-.1+i*.06+Math.sin(t*2.2+i)*.12-(walk?.25:0),16-i*1.4,4,i%2?'#1c3432':'#2a4a46',.15,4);
  for(let i=0;i<3;i++)strand(H.hip[0]+(i-1)*4,H.hip[1]-10,.1+Math.sin(t*1.7+i*2)*.15,8+i*2,1.2,'#3a6a3a',.4,5);  // kelp
  if(Math.random()<.15)Parts.add(b.cx+rand(-10,10),b.y+rand(10,60),{c:'#9ac8d8',vy:40,g:300,life:.5,s:1});
  ctx.restore()},{flash:this.flash>0,alpha:this.alpha,foot:8})}
}

// ---------- The Choir Matron, Who Kept Them Singing (pale blue) ----------
// Led the cathedral choir at the coronation. The night the sea came in she told them not to stop. She is still conducting.
class Matron extends Boss{
 perilous(s){return s==='requiem'||s==='high'}
 ai(dt){const p=G.player,dx=p.cx-this.cx,adx=Math.abs(dx),b=roomBounds(G.room),fy=floorY(),hover=fy-this.h-40;
  if(this.state!=='swoop')this.y=lerp(this.y,hover+Math.sin(this.anim*1.4)*6,.05);
  switch(this.state){
  case 'idle':case 'float':this.face2();this.vx=approach(this.vx,(adx>140?this.face:adx<70?-this.face:0)*50,120*dt);this.cool-=dt;
   if(this.cool<=0){const o=['hymn','hymn','requiem','swoop','glide'];if(G.enemies.filter(e=>!e.dead).length<2)o.push('choir');o.push('high');if(this.phase>1)o.push('requiem','high');this.go(pick(o));this.vx=0}break;
  case 'hymn':{this.vx=0;this.face2();const n=this.phase>1?5:3;if(this.t>.6&&!this.sang){this.sang=1;SFX.note(true);for(let i=0;i<n;i++){const a=Math.atan2(p.cy-this.cy,dx)+(i-(n-1)/2)*.32;
     G.proj.push({x:this.cx-3,y:this.cy-10,w:7,h:7,vx:Math.cos(a)*80,vy:Math.sin(a)*80,g:0,dmg:15,life:3.4,friendly:false,kind:'note',home:1})}}if(this.t>1.3){this.sang=0;this.end()}break}
  // pillars of cold light fall where you stand, then march outward
  case 'requiem':this.vx=0;if(this.t>.5&&!this.cast){this.cast=1;SFX.magic();const n=this.phase>1?7:5,x0=p.cx;for(let i=0;i<n;i++){const x=clamp(x0+(i-(n-1)/2)*30*(this.phase>1?1.4:1),b.x+30,b.x+b.w-42);
     G.haz.push({kind:'pillar',x:x-9,y:fy-90,w:18,h:90,warn:.75+Math.abs(i-(n-1)/2)*.12,act:.3,t:0,dmg:20})}}if(this.t>2){this.cast=0;this.end()}break;
  case 'choir':this.vx=0;if(this.t>.8&&!this.raised){this.raised=1;SFX.lullaby();for(const d of[-1,1]){const x=clamp(this.cx+d*rand(70,120),b.x+40,b.x+b.w-40),e=new Enemy('acolyte',x,fy,'summon');e.summon=true;e.aggro=true;e.state='chase';G.enemies.push(e);
     Parts.burst(x,fy-10,14,{c:['#cfe6ff','#8ac8e8'],sp0:20,sp1:70,g:-60,l0:.3,l1:.7})}}if(this.t>1.4){this.raised=0;this.end()}break;
  // a held high note: a ring of sound rolls out from her
  case 'high':this.vx=0;if(this.t>.7&&!this.sung){this.sung=1;SFX.note(true);G.addShake(3);G.haz.push({kind:'ring',col:'b',x:this.cx,y:this.cy,r:6,spd:150,max:280,dmg:18,t:0});
    if(this.phase>1)G.haz.push({kind:'ring',col:'b',x:this.cx,y:this.cy,r:6,spd:110,max:280,dmg:18,t:-.4})}if(this.t>1.6){this.sung=0;this.end()}break;
  // she drops on you, baton first, then rises again
  case 'swoop':if(this.t<.5){this.vx=0;this.face2();this.y=lerp(this.y,hover-20,.08)}else if(this.t<.95){if(!this.sw){this.sw=1;SFX.swing();const a=Math.atan2(p.cy-this.cy,dx);this.vx=Math.cos(a)*300;this.vy=Math.sin(a)*300}
    this.y+=this.vy*dt;this.strike({x:this.cx-14,y:this.y+10,w:28,h:this.h},22);if(this.y+this.h>fy){this.y=fy-this.h;this.vy=0;this.vx*=.5}}
   else{this.sw=0;this.vx=approach(this.vx,0,500*dt);if(this.t>1.5)this.end()}break;
  case 'glide':{if(this.t<dt*1.5){this.gx=G.player.cx<b.x+b.w/2?b.x+b.w-90:b.x+90;SFX.magic()}this.vx=approach(this.vx,clamp((this.gx-this.cx)*2,-220,220),600*dt);if(this.t>1.2||Math.abs(this.gx-this.cx)<8){this.end(.2)}break}}}
 end(c){this.go('float');this.cool=c??(this.phase>1?rand(.2,.55):rand(.5,1))}
 onPhase2(){SFX.roar();G.addShake(6);this.go('choir')}
 draw(t){const b=this,s=this.state,kn=b.kneel,ph2=b.phase>1&&!kn,sing=s==='hymn'||s==='high'||s==='choir'||s==='requiem';sprite(this.cx,this.by,160,140,()=>{ctx.save();ctx.translate(b.cx,b.by);ctx.scale(b.face,1);
  const up=s==='requiem'||s==='choir'||s==='high'?Math.min(1,b.t/.5):0,sw=s==='swoop',fl=Math.sin(t*1.6);ctx.scale(2.3,2.3);
  // hair drifts behind her as if underwater; in phase 2 it rises
  for(let i=0;i<9;i++)strand(-1+i*.3,-33,(ph2?Math.PI*.85:-1.9)+(i-4)*.12+Math.sin(t*1.2+i*.7)*.18,12+(ph2?8:0)+hash2(i,9)*6,1.6,i%2?'#3a4652':'#2a343e',Math.sin(t*.8+i)*.6,6);
  // the gown: tall, drowned, its hem dissolving into drifting water-light
  blob([-9,0,-8,-12,-5,-24,-2.6,-29,2.6,-29,5,-24,8,-12,10,0],'#cfd8dc');blob([-9,0,-8,-12,-5,-24,-2.6,-29,-.6,-28,-2,-14,-3,0],'#9aa8b0');
  ctx.strokeStyle='#aab6bc';ctx.lineWidth=.35;ctx.beginPath();for(const [x0,x1] of[[-4,-6],[-1,-1.4],[2.4,3.6],[4.6,7]]){ctx.moveTo(x0,-20);ctx.quadraticCurveTo((x0+x1)/2+.6,-10,x1,-1)}ctx.stroke();
  blob([-2.6,-29,2.6,-29,3.6,-25,0,-20,-3.6,-25],'#2a3a4a');for(let i=0;i<3;i++)R(-.6+i*0-.4,-27+i*5,1.8,1.6,'#c8a050');
  ctx.strokeStyle='#c8a050';ctx.lineWidth=.4;ctx.beginPath();ctx.moveTo(-2.8,-28.6);ctx.lineTo(-3.8,-24.8);ctx.lineTo(0,-19.8);ctx.lineTo(3.8,-24.8);ctx.lineTo(2.8,-28.6);ctx.stroke();for(let i=0;i<5;i++)circ(-3.2+i*1.6,-28.8,.25,'#f0e0a0');
  ctx.save();ctx.translate(-5.6,-11);ctx.rotate(-.25+Math.sin(t*1.4)*.05);R(0,0,3.4,4.4,'#e8e2cc');ctx.fillStyle='rgba(60,70,80,.7)';for(let i=0;i<4;i++){ctx.fillRect(.3,.6+i*1,2.8,.12);circ(.8+i*.6,.9+i*.9,.22,'rgba(40,50,60,.8)')}ctx.restore();
  for(let i=0;i<6;i++){const x=-8+i*3.2+hash2(i,5),y=-2.4-hash2(i,6)*2;circ(x,y,.5,'#7a8a86');circ(x,y,.2,'#2a3430')}
  for(let i=0;i<8;i++)strand(-8.5+i*2.6,-.5,Math.sin(t*1.8+i)*.3,5+hash2(i,7)*5,2.8,i%2?'#b8c4ca':'#a0aeb6',.3*fl,4);
  // arms: the right holds the conductor's baton, the left beats time
  const aF=pz(b,'aF',sw?1.6:up?-2.7+Math.sin(t*6)*.2:sing?-.5+Math.sin(t*5)*.45:.5+Math.sin(t*2)*.15),aB=pz(b,'aB',up?2.7:sing?.4+Math.sin(t*5+1)*.4:-.3);
  tseg(2.6,-27,aF,7,2.2,1.6,'#b8c4ca');const ex=2.6+Math.sin(aF)*7,ey=-27+Math.cos(aF)*7;tseg(ex,ey,aF*.7,6,1.6,1.2,'#d8e0e4');const hx=ex+Math.sin(aF*.7)*6,hy=ey+Math.cos(aF*.7)*6;
  ctx.save();ctx.translate(hx,hy);ctx.rotate(-aF*.7+Math.PI*.85);R(-.4,0,.8,13,'#f0e8d0');circ(0,0,.9,'#c8a050');ctx.restore();
  tseg(-2.6,-27,-aB,7,2.2,1.6,'#a8b4ba');tseg(-2.6+Math.sin(-aB)*7,-27+Math.cos(-aB)*7,-aB*.7,6,1.6,1.2,'#c8d0d4');
  // a small veiled head; a cold light where the mouth should be
  ctx.save();ctx.translate(.4,-30);blob([-2.4,0,-2.8,-3.8,-.4,-5.4,2.4,-4.8,3,-2.2,2.4,.6],'#dfe6ea');circ(1.8,-1.6,sing?.8:.45,'#0c1418');if(sing||ph2)glow(1.8,-1.6,1+(sing?1.6:0),.8,'150,210,255');
  ctx.globalAlpha=.8;blob([-3.4,-5.4,-1,-7,2.6,-6.4,3.8,-4,3.2,-2,1,-3,-1.4,-1,-3.8,2,-5.6,6],'#33465a');ctx.globalAlpha=1;ctx.fillStyle='#8a9aa8';for(let i=0;i<5;i++)circ(-3.4-i*.5,-4.6+i*2.1,.28,'#8a9aa8');R(-3.2,-6.4,6.2,1,'#c8a050');ctx.restore();
  if(ph2&&Math.random()<.4)Parts.add(b.cx+rand(-14,14),b.cy+rand(-20,30),{c:pick(['#cfe6ff','#8ac8e8']),vy:-30,life:.8,s:1.5});
  ctx.restore()},{flash:this.flash>0,alpha:this.alpha,foot:4})}
}

// ---------- Saint Elda, Keeper of the Light (lamp-gold) ----------
// Halvard's sister, keeper of Saltmere's lighthouse, and once the Prince's nurse. She took his ember "so the boy can find his way home",
// and burns it in the great lamp. Half-blind from the light, she speaks to the lamp more than to you.
class Elda extends Boss{
 onPhase3(){SFX.boom();G.addShake(8);G.ftxt.push({x:this.cx,y:this.y-10,text:'Then let it all burn! He will see it from the sea!',t:0,c:'#ffe0a0'})}
 perilous(s){return s==='beam'||s==='flare'}
 ai(dt){const p=G.player,dx=p.cx-this.cx,adx=Math.abs(dx),k=this.spd,b=roomBounds(G.room),fy=floorY();
  switch(this.state){
  case 'idle':case 'walk':this.face2();this.vx=adx>64?this.face*(this.phase>1?62:48):0;this.cool-=dt;
   if(this.cool<=0){const o=adx<80?['swing','swing','slam','flare']:['beam','slam','swing','wick'];if(this.phase>1)o.push('beam','flare');if(!this.called&&this.hp<this.maxHp*.7){this.called=1;o.length=0;o.push('call')}
    if(this.phase>2)o.push('wildfire');this.ci=0;this.go(pick(o));this.vx=0}break;
  case 'wildfire':this.vx=0;if(this.t<dt*1.5){SFX.rise();G.peril(this)}if(this.t>.8&&!this.thrown){this.thrown=1;SFX.fire();G.addShake(5);const safe=Math.floor(rand(0,4));
    for(let i=0,x=b.x+36;x<b.x+b.w-60;i++,x+=26){if(i%5===safe)continue;G.haz.push({kind:'fire',x,y:fy-12,w:24,h:12,warn:.5,act:1.8,t:0,dmg:12,multi:1})}}if(this.t>2.4){this.thrown=0;this.go('recover');this.rt=.2}break;
  case 'swing':{const n=this.phase>1?3:2,wd=(this.ci?.3:.5)*k;this.vx=approach(this.vx,0,700*dt);
   if(this.t<wd){if(this.t<dt*1.5)this.face2()}else if(this.t<wd+.16){if(!this.sw){this.sw=1;this.hitDone=false;SFX.swing();this.vx=this.face*130}this.strike(this.fhb(-8,-48,62,40),22)}
   else if(this.t>wd+.3){this.sw=0;this.ci++;if(this.ci>=n){this.go('recover');this.rt=.55}else this.t=0}break}
  case 'slam':this.vx=0;if(this.t<.75*k){}else if(!this.slammed){this.slammed=1;SFX.boom();SFX.fire();G.addShake(7);this.strike(this.fhb(8,-40,50,40),28);
    for(let i=1;i<=3;i++)for(const d of[-1,1]){const x=this.cx+this.face*34+d*i*24-12;if(x>b.x+20&&x<b.x+b.w-40)G.haz.push({kind:'fire',x,y:fy-12,w:24,h:12,warn:.06*i,act:1.4,t:0,dmg:12,multi:1})}}
   else if(this.t>.75*k+.9){this.slammed=0;this.go('recover');this.rt=.5}break;
  // the lamp is raised and its beam sweeps the floor: roll through it
  case 'beam':this.vx=0;if(this.t<dt*1.5)SFX.rise();if(this.t>.8&&!this.lit){this.lit=1;SFX.magic();const ds=this.phase>1?[-1,1]:[this.face];for(const d of ds)G.haz.push({kind:'lamp',x:this.cx-10,y:fy-64,w:20,h:64,vx:d*210,t:0,dmg:22});if(this.phase>2)for(const d of ds)G.haz.push({kind:'lamp',x:d>0?b.x+b.w-30:b.x+10,y:fy-64,w:20,h:64,vx:-d*190,t:-1.1,dmg:22})}
   if(this.t>2){this.lit=0;this.go('recover');this.rt=.3}break;
  // she unshutters the lamp: a blinding flare, then the heat
  case 'flare':this.vx=0;if(this.t>.95&&!this.flared){this.flared=1;SFX.boom();if(SET.flash)G.white=Math.max(G.white,.55);G.addShake(6);this.strike({x:this.cx-78,y:this.by-70,w:156,h:70},26,{unblock:true});
    Parts.burst(this.cx,this.cy-20,40,{c:['#fff0c0','#ffd080','#ff8a2a'],sp0:60,sp1:220,l0:.3,l1:.8})}if(this.t>1.7){this.flared=0;this.go('recover');this.rt=.4}break;
  // she throws lamp-oil: three burning splashes where you stand
  case 'wick':this.vx=0;if(this.t>.55&&!this.thrown){this.thrown=1;SFX.swing();for(let i=0;i<3;i++){const x=clamp(p.cx+(i-1)*40+rand(-8,8),b.x+30,b.x+b.w-54);G.haz.push({kind:'fire',x,y:fy-12,w:24,h:12,warn:.5+i*.12,act:1.6,t:0,dmg:12,multi:1})}}
   if(this.t>1.3){this.thrown=0;this.go('recover');this.rt=.3}break;
  // once, she stops and talks to the lamp. An opening, if you take it.
  case 'call':this.vx=0;if(this.t<dt*1.5)G.ftxt.push({x:this.cx,y:this.y-10,text:pick(ELDA_CALLS),t:0,c:'#ffe0a0'});if(this.t>1.8){this.go('recover');this.rt=.1}break;
  case 'recover':this.vx=approach(this.vx,0,800*dt);if(this.t>this.rt)this.end();break}}
 end(){this.go('walk');this.cool=this.phase>1?rand(.1,.4):rand(.4,.8)}
 onPhase2(){SFX.boom();G.addShake(8);if(SET.flash)G.white=Math.max(G.white,.5);G.ftxt.push({x:this.cx,y:this.y-10,text:'Not the glass! Not the glass...',t:0,c:'#ffe0a0'});
  Parts.burst(this.cx+this.face*20,this.cy-30,30,{c:['#fff0c0','#ffd080','#d8e8f0'],sp0:40,sp1:160,l0:.3,l1:.8})}
 draw(t){const b=this,s=this.state,k=b.spd,kn=b.kneel,ph2=b.phase>1&&!kn;sprite(this.cx,this.by,190,140,()=>{ctx.save();ctx.translate(b.cx,b.by);ctx.scale(b.face,1);
  const walk=Math.abs(b.vx)>10&&s==='walk',p=b.anim*5;let a=.6;
  if(s==='swing'){const wd=(b.ci?.3:.5)*k;a=b.t<wd?(b.ci%2?1.8:-2.2):(b.ci%2?-1:1.4)}else if(s==='slam')a=b.t<.75*k?-2.9:1.5;else if(s==='beam'||s==='flare')a=-2.6;else if(s==='wick')a=b.t<.55?-1.6:1;else if(s==='call')a=-1.9;a=pz(b,'a',a);
  const lit=s==='beam'||s==='flare'?Math.min(1,b.t/.8):0;
  const P={k:1.75,hs:1.3,bob:kn?6:walk?-Math.abs(Math.sin(p))*1:Math.sin(t*1.2)*.4,lean:kn?.6:s==='call'?-.1:.18,legF:kn?[1.5,2.6]:walk?[Math.sin(p)*.5,.3+Math.max(0,-Math.cos(p))*.6]:[.3,.3],legB:kn?[-.2,.2]:walk?[Math.sin(p+3.1)*.5,.3]:[-.35,.3],
   armF:[a+Math.PI/2,.2],armB:pzA(b,'B',s==='call'?[1.2,.6]:[.4,1.2]),headTilt:kn?.5:s==='call'?-.45:.1,
   cape:(n)=>{const sw=Math.sin(t*2)*2-(walk?4:0);blob([n[0]-5,n[1]-2,n[0]+3,n[1],n[0]+1,n[1]+32,n[0]-14+sw,n[1]+46,n[0]-20+sw,n[1]+16],'#8a6a2a');blob([n[0]-5,n[1]-2,n[0]-1,n[1],n[0]-3,n[1]+32,n[0]-14+sw,n[1]+46,n[0]-20+sw,n[1]+16],'#5e4818')},
   head:()=>{npcFace('#d8c0a8','#a88c78',{old:1,closed:false});circ(2.5,-4,.9,'#e8eef0');glow(2.5,-4,.9,.4,'255,230,170');
    blob([-3.6,-1.4,-4,-6.6,-.4,-8.6,3.4,-7.8,4,-6.4,0,-6.6,-1.6,-2],'#e8e4dc');strand(-3.4,-3,-.3+Math.sin(t*1.4)*.1,9,2,'#d8d4cc',.3,6);
    blob([-4.6,-6.6,-3,-9.4,2,-9.8,4.8,-7.2,1,-7.8],'#2a3a4a')},
   frontItem:h=>{ctx.save();ctx.translate(h[0],h[1]);ctx.rotate(a);R(-14,-1.2,50,2.4,'#2a2622');R(-14,-1.2,50,.7,'#4a4238');   // the great lamp on its iron pole
    ctx.translate(40,0);R(-1,-6,2,4,'#2a2622');blob([-7,-4,-7,8,-4,12,4,12,7,8,7,-4],'#3a342c');
    ctx.strokeStyle='#2a2622';ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,-7,2.4,Math.PI*1.1,Math.PI*1.9);ctx.stroke();const glass=ph2?'rgba(255,200,120,.55)':'rgba(255,230,170,.7)';blob([-5.6,-2.6,-5.6,7,-3,10,3,10,5.6,7,5.6,-2.6],glass);if(ph2){ctx.strokeStyle='#2a2622';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(-4,0);ctx.lineTo(1,4);ctx.lineTo(-2,9);ctx.moveTo(1,4);ctx.lineTo(4,2);ctx.stroke()}
    circ(0,4,4+lit*2+Math.sin(t*8)*.5,'#fff0c0');if(lit&&Math.random()<.5)Parts.add(b.cx+b.face*40,b.cy-30,{c:'#fff0c0',vx:rand(-30,30),vy:rand(-30,30),life:.4,s:1.5});
    R(-7,-6,14,2,'#3a342c');poly([-5,-6,0,-11,5,-6],'#3a342c');ctx.restore()}};
  const H=humanoid(pzP(b,P),{limb:'#3a3a30',limbDk:'#2a2a22',body:'#7a6a3a',bodyDk:'#5a4a26',bodyHi:'#b0a060',tabard:'#cfc4a4',belt:'#2a1e14',buckle:'#c8a050',hand:'#d8c0a8',fore:'#7a6a3a',shin:'#3a3a30',boot:'#1e1a16',skirt:'#6a5a30',skirtDk:'#4a3c1e',bracer:'#cfc4a4',
   chest:k=>{R(-1.6*k,-4.6*k,3.6*k,2.6*k,'#b8ac8a');R(-1.6*k,-4.6*k,3.6*k,.4*k,'#a89c7a');ctx.strokeStyle='#8a2a20';ctx.lineWidth=.35*k;ctx.beginPath();ctx.moveTo(.2*k,-8.6*k);ctx.lineTo(.2*k,-6.2*k);ctx.moveTo(-1*k,-7.4*k);ctx.lineTo(1.4*k,-7.4*k);ctx.stroke();
    ctx.fillStyle='rgba(60,40,20,.25)';ctx.beginPath();ctx.ellipse(1.2*k,-2*k,1.2*k,.8*k,0,0,7);ctx.fill()}});
  {ctx.save();ctx.translate(H.hip[0]-2*P.k,H.hip[1]+.4*P.k);ctx.rotate(Math.sin(t*3)*(walk?.4:.12));ctx.strokeStyle='#8a7a50';ctx.lineWidth=.7;ctx.beginPath();ctx.arc(0,2.2,1.8,0,7);ctx.stroke();for(let i=0;i<4;i++){R(-1.6+i*1,3.4,.5,3+(i%2),'#a89058');R(-1.8+i*1,5.8+(i%2),.9,.5,'#a89058')}ctx.restore()}
  for(let i=0;i<4;i++)strand(H.hip[0]-2+i*1.6*P.k,H.hip[1]+.4,-.08+i*.06+Math.sin(t*2+i)*.1-(walk?.2:0),17-i,4,i%2?'#5e4818':'#8a6a2a',.12,4);
  ctx.restore()},{flash:this.flash>0,alpha:this.alpha,foot:8})}
 // the lamp lights the arena
 light(){return{x:this.cx+this.face*40,y:this.cy-30,r:150,c:'rgba(255,210,140,.35)'}}
}

// ---------- Ness and Odo, the Brine Twins ----------
// Smugglers who ran the Prince's letters through the sea caves. Ness hangs back with a harpoon; Odo closes in with two hooks.
// One life between them. At half, Odo falls, and Ness stops holding back.
class Twins extends Boss{
 constructor(id,x,y){super(id,x,y);this.x=x+50;this.o={x:x-70,y:this.y,w:16,h:38,vx:0,vy:0,face:1,state:'idle',t:0,anim:0,onGround:false,fallen:false}}
 perilous(s){return s==='odoLeap'}
 hurtbox(){if(this.alpha<.5||this.kneel)return null;const o=this.o,p=G.player;if(o.fallen)return this;return Math.abs(o.x+o.w/2-p.cx)<Math.abs(this.cx-p.cx)?o:this}
 idle(dt){this.moveOdo(dt)}
 moveOdo(dt){const o=this.o;o.vy=Math.min(o.vy+GRAV*dt,MAXFALL);moveEntity(o,dt);const b=roomBounds(G.room);o.x=clamp(o.x,b.x+24,b.x+b.w-24-o.w);o.t+=dt;o.anim+=dt}
 ai(dt){const p=G.player,dx=p.cx-this.cx,adx=Math.abs(dx),b=roomBounds(G.room),fy=floorY(),o=this.o,odx=p.cx-(o.x+o.w/2),oadx=Math.abs(odx),rage=this.phase>1;
  // Odo: hooks up close, a leaping slam from range
  if(!o.fallen){o.face=odx<0?-1:1;const go=st=>{o.state=st;o.t=0;o.hit=false};
   switch(o.state){case 'idle':case 'chase':o.vx=oadx>26?o.face*62:0;if(oadx<34&&o.t>.5){go('hookW')}else if(oadx>90&&oadx<170&&o.t>1.2&&Math.random()<dt*.8){go('odoLeap');G.peril(o)}break;
    case 'hookW':o.vx=0;if(o.t>.38){go('hooks');o.n=2;SFX.swing()}break;
    case 'hooks':o.vx=approach(o.vx,0,500*dt);if(!o.hit&&ov({x:o.face>0?o.x+o.w/2:o.x+o.w/2-28,y:o.y+6,w:28,h:18},p)&&p.takeHit(17,o.x+o.w/2,1,this))o.hit=true;if(o.t>.18){if(--o.n>0){o.state='hookW';o.t=.2;o.hit=false}else go('rest')}break;
    case 'odoLeap':o.vx=0;if(o.t>.5&&!o.jumped){o.jumped=1;o.vx=clamp(odx*1.8,-240,240);o.vy=-300;o.onGround=false;SFX.jump()}if(o.jumped&&o.onGround&&o.t>.6){o.jumped=0;SFX.boom();G.addShake(5);
      if(Math.abs(p.cx-(o.x+o.w/2))<40&&p.by>o.y)p.takeHit(22,o.x+o.w/2,1.2,this,{unblock:true});Parts.burst(o.x+o.w/2,o.y+o.h,14,{c:['#7aa6b8','#cfe6ee'],sp0:30,sp1:110,a0:Math.PI,a1:Math.PI*2,g:300});go('rest')}break;
    case 'rest':o.vx=approach(o.vx,0,700*dt);if(o.t>.8)go('chase');break}}
  this.moveOdo(dt);
  // Ness: keeps her distance and throws; enraged, she closes in with the harpoon
  switch(this.state){
  case 'idle':case 'walk':this.face2();const want=rage?40:150;this.vx=adx>want+20?this.face*(rage?78:50):adx<want-30&&!rage?-this.face*60:0;this.cool-=dt;
   if(this.cool<=0){const opts=rage?(adx<60?['thrust','thrust','throw']:['throw','throw','thrust']):adx<60?['hop','throw']:['throw','throw','double'];this.go(pick(opts));this.vx=0}break;
  case 'throw':this.vx=0;if(this.t<dt*1.5)this.face2();if(this.t>.5&&!this.thrown){this.thrown=1;SFX.thrust();const a=Math.atan2(p.cy-(this.y+10),dx);G.proj.push({x:this.cx,y:this.y+10,w:14,h:3,vx:Math.cos(a)*330,vy:Math.sin(a)*330,g:60,dmg:18,life:2,friendly:false,kind:'harpoon'})}
   if(this.t>.9){this.thrown=0;this.end()}break;
  case 'double':this.vx=0;if(this.t>.45&&!this.thrown){this.thrown=1;SFX.thrust();for(const off of[-.12,.12]){const a=Math.atan2(p.cy-(this.y+10),dx)+off;G.proj.push({x:this.cx,y:this.y+10,w:14,h:3,vx:Math.cos(a)*320,vy:Math.sin(a)*320,g:60,dmg:16,life:2,friendly:false,kind:'harpoon'})}}
   if(this.t>1){this.thrown=0;this.end()}break;
  case 'hop':if(this.t<dt*1.5&&groundAhead(this,-this.face)){this.vx=-this.face*150;this.vy=-220;this.onGround=false;SFX.jump()}if(this.onGround&&this.t>.15){this.vx=0;this.go('throw')}break;
  case 'thrust':{const wd=.36*(rage?.8:1);this.vx=approach(this.vx,0,700*dt);if(this.t>wd&&this.t<wd+.14){if(!this.sw){this.sw=1;SFX.thrust();this.vx=this.face*200}this.strike(this.fhb(0,-22,50,10),20)}else if(this.t>wd+.4){this.sw=0;this.end()}break}}}
 end(){this.go('walk');this.cool=this.phase>1?rand(.1,.4):rand(.5,1)}
 onPhase2(){const o=this.o;o.fallen=true;o.state='fallen';o.vx=0;SFX.roar();G.addShake(6);G.ftxt.push({x:o.x+o.w/2,y:o.y-10,text:'ODO!',t:0,c:'#e8d8c0'});this.spd=.75}
 drawTwin(x,by,face,pose,t,col,b){sprite(x,by,110,90,()=>{ctx.save();ctx.translate(x,by);ctx.scale(face,1);
   const P={k:1.5,bob:pose.bob||0,lean:pose.lean||.1,legF:pose.legF||[.3,.3],legB:pose.legB||[-.3,.3],armF:pose.armF||[.6,.6],armB:pose.armB||[-.3,.6],headTilt:pose.headTilt||0,
    head:()=>{npcFace(col.skin,col.skinDk);blob([-3.4,-5,-3,-8.6,1,-9.4,4,-7.6,3.6,-5.8],col.cap);strand(-3,-6.4,-1.8+Math.sin(t*3)*.2,5,1.4,col.cap,.3,4);if(col.patch)R(1.6,-5,2.4,1.6,'#1a1416');else{circ(2.4,-4.3,.6,'#9ad8e8')}},
    frontItem:pose.front,backItem:pose.back};if(b){P.armF=pzA(b,'F',P.armF);P.armB=pzA(b,'B',P.armB)}
   if(!col.patch)P.cape=(n)=>{ctx.strokeStyle='#8a7450';ctx.lineWidth=1.1;for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(n[0]-3.4,n[1]+6,2.6-i*.3,3.4-i*.3,.3,0,7);ctx.stroke()}};
   humanoid(pzP(b,P),{limb:col.limb,limbDk:col.dk,body:col.body,bodyDk:col.dk,bodyHi:col.hi,belt:'#2a1e14',hand:col.skin,fore:col.limb,shin:col.limb,boot:'#1a1816',bracer:'#6a5a40',skirt:col.body,skirtDk:col.dk,
    chest:k=>{ctx.strokeStyle='#4a3424';ctx.lineWidth=.8*k;ctx.beginPath();ctx.moveTo(3.2*k,-10*k);ctx.lineTo(-3.2*k,-2*k);ctx.stroke();
     ctx.fillStyle='#5a4028';ctx.beginPath();ctx.roundRect(-4.6*k,-3*k,3*k,2.6*k,.5*k);ctx.fill();R(-4.6*k,-3*k,3*k,.9*k,'#6e5034');R(-4*k,-3.8*k,1.8*k,1.1*k,'#e8dcc0');circ(-3.1*k,-3.2*k,.4*k,'#a01c1c')}});ctx.restore()},{flash:this.flash>0,alpha:this.alpha,foot:6})}
 draw(t){const b=this,s=this.state,o=this.o,kn=b.kneel;
  // Odo
  const os=o.state,ow=Math.abs(o.vx)>8,op=o.anim*7,hk=os==='hooks',hw=os==='hookW';
  const hook=h=>{ctx.save();ctx.translate(h[0],h[1]);ctx.rotate(hk?.2:-.6);R(-.6,-1,1.2,6,'#4a3a2a');ctx.strokeStyle='#a8a8a0';ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(2,6,3,Math.PI*.9,Math.PI*2.4);ctx.stroke();ctx.restore()};
  if(o.fallen)this.drawTwin(o.x+o.w/2,o.y+o.h,o.face,{bob:8,lean:1.3,legF:[1.6,2.6],legB:[1.2,2.2],armF:[1.4,.3],armB:[1.2,.3],headTilt:.8,front:hook},t,TW_ODO,o);
  else this.drawTwin(o.x+o.w/2,o.y+o.h,o.face,{bob:ow?-Math.abs(Math.sin(op))*.8:0,lean:os==='odoLeap'?.5:hk?.5:.2,legF:ow?[Math.sin(op)*.5,.4+Math.max(0,-Math.cos(op))*.5]:[.4,.4],legB:ow?[Math.sin(op+3)*.5,.4]:[-.4,.4],
   armF:hw?[2.8,.4]:hk?[1.4,.1]:[.7,.8],armB:hw?[2.4,.5]:hk?[1.2,.2]:[.3,.9],front:hook,back:hook},t,TW_ODO,o);
  // Ness
  const nw=Math.abs(b.vx)>8&&s==='walk',np=b.anim*7,aim=s==='throw'||s==='double',th=s==='thrust';
  const harp=h=>{if(aim&&this.thrown)return;ctx.save();ctx.translate(h[0],h[1]);weaponShape('spear',aim?-.5:th?0:-.9,18);ctx.restore()};
  this.drawTwin(b.cx,b.by,b.face,{bob:kn?5:nw?-Math.abs(Math.sin(np))*.8:0,lean:kn?.6:aim?-.12:th?.35:.12,legF:kn?[1.5,2.6]:nw?[Math.sin(np)*.5,.4+Math.max(0,-Math.cos(np))*.5]:[.4,.3],legB:kn?[-.2,.2]:nw?[Math.sin(np+3)*.5,.4]:[-.4,.3],
   armF:aim?[-2.4+Math.min(1,b.t/.5)*.4,.3]:th?[1.55,0]:[.7,.9],armB:[.3,1],headTilt:kn?.5:0,front:harp},t,TW_NESS,b)}
}
const TW_NESS={skin:'#c8b0a0',skinDk:'#9a8070',cap:'#2a4a5a',limb:'#3a4a50',dk:'#26323a',body:'#4a5a60',hi:'#7a8a90'},TW_ODO={skin:'#b8a090',skinDk:'#8a7262',cap:'#5a2a26',limb:'#4a3a32',dk:'#302620',body:'#5a4a3a',hi:'#8a7a60',patch:1};

// ---------- Old Gullet, the Harbour's Mouth (underwater) ----------
// The great eel of the harbour floor. The drowned feed it sparks, and it has grown fat and slow and very old.
class Gullet extends Boss{
 constructor(id,x,y){super(id,x,y);this.noGrav=true;this.y-=40;this.seg=[]}
 perilous(s){return s==='gulp'}
 hurtbox(){return this.alpha<0.5||this.kneel?null:{x:this.x-6,y:this.y-4,w:this.w+12,h:this.h+8}}
 idle(dt){this.y=lerp(this.y,this.homeY-40+Math.sin(this.anim*.8)*8,.03)}
 ai(dt){const p=G.player,dx=p.cx-this.cx,dy=p.cy-this.cy,d=Math.hypot(dx,dy),b=roomBounds(G.room),k=this.spd,mouth=()=>({x:this.cx+this.face*30,y:this.cy});
  const sw=(tx,ty,v)=>{const a=Math.atan2(ty-this.cy,tx-this.cx);this.vx=approach(this.vx,Math.cos(a)*v,260*dt);this.vy=approach(this.vy,Math.sin(a)*v,260*dt)};
  switch(this.state){
  case 'idle':case 'swim':{this.face=this.vx<-5?-1:this.vx>5?1:this.face;const a=this.anim*.7,tx=p.cx-Math.cos(a)*140,ty=p.cy-50+Math.sin(a*1.3)*50;sw(tx,ty,this.phase>1?110:85);this.cool-=dt;
   if(this.cool<=0){const o=d<130?['bite','bite','thrash','spit']:['bite','lure','spit'];if(this.phase>1)o.push('lure','thrash');this.go(pick(o))}break}
  case 'bite':if(this.t<.6*k){this.face=dx<0?-1:1;this.vx=approach(this.vx,0,300*dt);this.vy=approach(this.vy,0,300*dt)}else if(this.t<.6*k+.5){if(!this.sw){this.sw=1;SFX.snarl();const a=Math.atan2(dy,dx);this.vx=Math.cos(a)*330;this.vy=Math.sin(a)*330}
    const m=mouth();this.strike({x:m.x-14,y:m.y-12,w:28,h:24},24)}else{this.sw=0;this.vx=approach(this.vx,0,400*dt);this.vy=approach(this.vy,0,400*dt);if(this.t>.6*k+1.1)this.end()}break;
  // the lure glows and the water pulls you toward the mouth. Swim hard away before it shuts.
  case 'lure':{this.vx=approach(this.vx,0,300*dt);this.vy=approach(this.vy,0,300*dt);this.face=dx<0?-1:1;const m=mouth();if(this.t<2&&p.inWater&&!p.dead){const a=Math.atan2(m.y-p.cy,m.x-p.cx),f=this.phase>1?150:120;p.vx+=Math.cos(a)*f*dt*3;p.vy+=Math.sin(a)*f*dt*3}
   if(this.t>2&&!this.gulped){this.gulped=1;this.go('gulp')}break}
  case 'gulp':{const m=mouth();if(this.t<.15){SFX.boom();G.addShake(7)}if(this.t<.25)this.strike({x:m.x-30,y:m.y-26,w:60,h:52},34,{unblock:true});if(this.t>.8){this.gulped=0;this.end()}break}
  case 'spit':this.vx=approach(this.vx,0,300*dt);this.vy=approach(this.vy,0,300*dt);this.face=dx<0?-1:1;if(this.t>.5&&!this.spat){this.spat=1;SFX.fire();const m=mouth();for(let i=0;i<(this.phase>1?5:3);i++){const a=Math.atan2(p.cy-m.y,p.cx-m.x)+(i-1)*.35;
     G.proj.push({x:m.x-4,y:m.y-4,w:8,h:8,vx:Math.cos(a)*90,vy:Math.sin(a)*90,g:0,dmg:15,life:3.2,friendly:false,kind:'spark',home:1})}}if(this.t>1.2){this.spat=0;this.end()}break;
  // the tail whips round
  case 'thrash':this.vx=approach(this.vx,0,300*dt);this.vy=approach(this.vy,0,300*dt);if(this.t>.55*k&&this.t<.55*k+.3){if(!this.sw){this.sw=1;SFX.swing()}this.strike({x:this.cx-80,y:this.cy-36,w:160,h:72},20)}if(this.t>.55*k+.8){this.sw=0;this.end()}break}
  this.x=clamp(this.x,b.x+20,b.x+b.w-20-this.w);this.y=clamp(this.y,b.y+24,floorY()-this.h-2)}
 end(){this.go('swim');this.cool=this.phase>1?rand(.2,.6):rand(.6,1.2)}
 onPhase2(){SFX.roar();G.addShake(8)}
 draw(t){const b=this,s=this.state,kn=b.kneel,ph2=b.phase>1&&!kn,open=s==='bite'&&b.t>.4||s==='gulp'||s==='lure'||s==='spit'&&b.t<.6;sprite(this.cx,this.by,260,140,()=>{ctx.save();ctx.translate(b.cx,b.cy);ctx.scale(b.face,1);
  const wav=i=>Math.sin(t*(s==='thrash'?10:3)-i*.55)*(3+i*.9)*(s==='thrash'?2.2:1);
  for(let i=14;i>=1;i--){const x=-i*7,y=wav(i),r=Math.max(2.5,12-i*.6);circ(x,y,r,'#2a3430');circ(x,y-r*.3,r*.7,'#3e4c44');if(i%3===0)circ(x,y+r*.4,r*.35,'#6a6a50');
   ctx.strokeStyle='#1e2622';ctx.lineWidth=.5;ctx.beginPath();ctx.arc(x+r*.3,y,r*.8,-1.2,1.2);ctx.stroke();ctx.strokeStyle='#5a6a5e';ctx.lineWidth=.35;ctx.beginPath();ctx.arc(x+r*.2,y-r*.35,r*.45,-1.6,-.4);ctx.stroke();
   if(i%4===1){circ(x-2,y-r*.6,1,'#9a9a86');circ(x-2,y-r*.6,.4,'#1e2622');circ(x+1,y-r*.7,.7,'#9a9a86')}}
  for(const [i,a0] of[[5,-2.2],[9,-1.9]]){const x=-i*7,y=wav(i)-Math.max(2.5,12-i*.6)*.6;ctx.save();ctx.translate(x,y);ctx.rotate(a0);R(-.5,0,1,14,'#5a4630');R(-.5,0,1,14*.2,'#7a6040');poly([-1.2,14,0,16.5,1.2,14],'#2a2622');ctx.restore();strand(x,y,a0+Math.PI*.5+Math.sin(t*2+i)*.2,9,.6,'#8a7a5a',.4,5)}
  poly([-104,wav(15),-120,wav(15)-12,-116,wav(15)+12],'#2a3430');
  for(let i=1;i<12;i+=2)poly([-i*7-3,wav(i)-10,-i*7,wav(i)-17,-i*7+3,wav(i)-10],'#1e2622');
  const j=pz(b,'j',open?(s==='gulp'?1:Math.min(1,b.t/.5)):0);
  blob([-10,-12,6,-14,26,-10,32,-4,22,-2,8,-2,-10,0],'#3e4c44');blob([-10,0,8,2,22,2+j*10,30,6+j*12,20,12,0,13,-10,10],'#4a5a4e');
  if(j>0){blob([10,-1,28,-4+0,30,5+j*11,12,4+j*6],'#2a0e10');for(let i=0;i<6;i++){poly([12+i*3,-2,13.5+i*3,2,15+i*3,-2],'#e8e0c8');poly([12+i*3,4+j*6,13.5+i*3,0+j*6,15+i*3,4+j*6],'#e8e0c8')}}
  circ(14,-7,2.6,'#0a0e0c');glow(14,-7,2.2+(ph2?1:0),.9,'200,255,150');for(let i=0;i<2;i++)strand(26+i*2,2+j*6,.2+i*.3+Math.sin(t*2.4+i)*.25,9-i*2,1.1,'#2a3430',.6,5);
  for(const [x,y,r] of[[2,-13],[5,-13.4],[-4,-12.4]]){circ(x,y,1.2,'#9a9a86');circ(x,y,.5,'#1e2622')}ctx.strokeStyle='#6a7a6e';ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(18,-11);ctx.lineTo(22,-8);ctx.moveTo(19,-12);ctx.lineTo(23,-9.4);ctx.stroke();
  // the lure, swinging on its stalk
  const lx=24+Math.sin(t*2)*3,ly=-28+Math.cos(t*2.3)*2;ctx.strokeStyle='#2a3430';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(4,-13);ctx.quadraticCurveTo(14,-34,lx,ly);ctx.stroke();
  const lg=s==='lure'?1:.5;circ(lx,ly,3+lg*2+Math.sin(t*6)*.5,'#ffe8a0');circ(lx,ly,1.6,'#ffffff');
  ctx.restore()},{flash:this.flash>0,alpha:this.alpha,foot:0})}
 light(){const lx=this.cx+this.face*24,ly=this.cy-28;return{x:lx,y:ly,r:this.state==='lure'?150:90,c:'rgba(255,220,140,.35)'}}
}

// ================= CHAPTER III BOSSES =================
// ---------- Abbot Kerrin, the Frozen Penitent (ice-blue) ----------
// He heard the Prince's last confession and absolved him. In penance he walked into the glacier and let it close over him.
class Kerrin extends Boss{
 perilous(s){return s==='spikes'||s==='shatter'}
 hurt(dmg,dir,o={}){if(this.state==='encase'&&this.t<1.3&&this.active&&!this.kneel){SFX.clang();this.flash=.05;Parts.burst(this.cx,this.cy,6,{c:['#e8f8ff','#9ac8e0'],sp0:30,sp1:90,l0:.1,l1:.2});return 'block'}return super.hurt(dmg,dir,o)}
 ai(dt){const p=G.player,dx=p.cx-this.cx,adx=Math.abs(dx),k=this.spd,b=roomBounds(G.room),fy=floorY();
  switch(this.state){
  case 'idle':case 'walk':this.face2();this.vx=adx>60?this.face*(this.phase>1?64:48):0;this.cool-=dt;
   if(this.cool<=0){const o=adx<90?['censer','censer','encase','spikes']:['spikes','hail','censer'];if(this.phase>1)o.push('spikes','hail');this.ci=0;this.go(pick(o));this.vx=0}break;
  case 'censer':{const n=this.phase>1?3:2,wd=(this.ci?.32:.52)*k;this.vx=approach(this.vx,0,700*dt);
   if(this.t<wd){if(this.t<dt*1.5)this.face2()}else if(this.t<wd+.18){if(!this.sw){this.sw=1;this.hitDone=false;SFX.swing();SFX.chain();this.vx=this.face*120}this.strike(this.fhb(-10,-46,74,40),24)}
   else if(this.t>wd+.3){this.sw=0;this.ci++;if(this.ci>=n){this.go('recover');this.rt=.6}else this.t=0}break}
  // ice grows from the floor where you stand, then in a line toward you
  case 'spikes':this.vx=0;if(this.t>.45&&!this.cast){this.cast=1;SFX.magic();const n=this.phase>1?6:4;for(let i=0;i<n;i++){const x=clamp(this.phase>1?this.cx+this.face*(40+i*30):p.cx+(i-(n-1)/2)*34,b.x+30,b.x+b.w-46);
     G.haz.push({kind:'icicle',x:x-8,y:fy-34,w:16,h:34,warn:.6+i*.12,act:.35,t:0,dmg:22})}}if(this.t>1.8){this.cast=0;this.go('recover');this.rt=.3}break;
  // icicles drop from the vault
  case 'hail':this.vx=0;if(this.t<dt*1.5)SFX.rise();if(this.t>.7&&!this.cast){this.cast=1;for(let i=0;i<(this.phase>1?8:6);i++){const x=clamp(p.cx+rand(-150,150),b.x+40,b.x+b.w-52);G.haz.push({kind:'ember',ice:1,x:x-7,y:fy-22,w:14,h:22,warn:.8+i*.12,act:.15,t:0,dmg:18})}}
   if(this.t>2.2){this.cast=0;this.go('recover');this.rt=.2}break;
  // he closes himself in ice (blocks everything), then it bursts outward
  case 'encase':this.vx=0;if(this.t<dt*1.5)SFX.clank();if(this.t>1.3&&!this.burst){this.burst=1;this.go('shatter')}break;
  case 'shatter':if(this.t<dt*1.5){SFX.boom();G.addShake(7);Parts.burst(this.cx,this.cy,40,{c:['#e8f8ff','#9ac8e0','#ffffff'],sp0:60,sp1:220,l0:.3,l1:.7})}if(this.t>.35&&this.t<.55)this.strike({x:this.cx-72,y:this.by-64,w:144,h:64},26,{unblock:true});
   if(this.t>1.1){this.burst=0;this.go('recover');this.rt=.3}break;
  case 'recover':this.vx=approach(this.vx,0,800*dt);if(this.t>this.rt)this.end();break}}
 end(){this.go('walk');this.cool=this.phase>1?rand(.1,.4):rand(.4,.8)}
 onPhase2(){SFX.boom();G.addShake(8);Parts.burst(this.cx,this.cy,40,{c:['#e8f8ff','#9ac8e0'],sp0:60,sp1:200,l0:.3,l1:.8});G.ftxt.push({x:this.cx,y:this.y-10,text:'I absolved you once.',t:0,c:'#cfe6ff'})}
 draw(t){const b=this,s=this.state,k=b.spd,kn=b.kneel,ph2=b.phase>1&&!kn,enc=s==='encase';sprite(this.cx,this.by,190,140,()=>{ctx.save();ctx.translate(b.cx,b.by);ctx.scale(b.face,1);
  const walk=Math.abs(b.vx)>10&&s==='walk',p=b.anim*5;let a=.5;
  if(s==='censer'){const wd=(b.ci?.32:.52)*k;a=b.t<wd?-2.4:1.3}else if(s==='spikes'||s==='hail')a=-2.8;else if(enc)a=.2;a=pz(b,'a',a);
  const P={k:1.8,hs:1.3,bob:kn?6:walk?-Math.abs(Math.sin(p))*1:Math.sin(t*1.1)*.4,lean:kn?.6:s==='spikes'?-.1:.12,legF:kn?[1.5,2.6]:walk?[Math.sin(p)*.5,.3+Math.max(0,-Math.cos(p))*.6]:[.3,.3],legB:kn?[-.2,.2]:walk?[Math.sin(p+3.1)*.5,.3]:[-.35,.3],
   armF:[a+Math.PI/2,.2],armB:pzA(b,'B',s==='hail'||s==='spikes'?[2.9,.3]:enc?[2,.4]:[.4,1.1]),headTilt:kn?.5:.2,
   cape:(n)=>{const sw=Math.sin(t*2)*2-(walk?4:0);blob([n[0]-5,n[1]-2,n[0]+3,n[1],n[0]+2,n[1]+34,n[0]-14+sw,n[1]+50,n[0]-20+sw,n[1]+16],'#5a6a82');blob([n[0]-5,n[1]-2,n[0]-1,n[1],n[0]-3,n[1]+34,n[0]-14+sw,n[1]+50,n[0]-20+sw,n[1]+16],'#3e4a5e');
    for(let i=0;i<14;i++){const u=hash2(i,51),v=hash2(i,52);circ(lerp(n[0]-3,n[0]-17+sw,v)+u*4-2,n[1]+4+v*40,.5+u*.7,'rgba(220,238,250,.55)')}
    for(let i=0;i<5;i++)poly([n[0]-18+i*4+sw,n[1]+44+i,n[0]-16+i*4+sw,n[1]+52+i,n[0]-14+i*4+sw,n[1]+44+i],'#cfe6f6')},
   head:()=>{npcFace('#9ab0c4','#6a8094',{old:1,closed:true});blob([-3.8,-1,-4.2,-6.6,-.4,-8.8,3.6,-7.8,4.4,-6,0,-6.8,-1.6,-2],'#3e4a5e');for(let i=0;i<5;i++)strand(-1+i*1,-.4,.05+i*.04,4+i*.4,1.2,'#e8f0f8',-.2,4);for(const [x,l] of[[-.4,1.8],[1.3,2.4],[2.8,1.6]])poly([x-.35,3.4,x,3.4+l,x+.35,3.4],'#eef8ff');
    for(let i=0;i<5;i++)circ(-3.9+i*.5,-6.6+i*1.3,.32,'#dceef8');
    for(let i=0;i<4;i++)poly([-3+i*2.2,-8.4,-2.2+i*2.2,-11+Math.sin(i)*.6,-1.4+i*2.2,-8.4],'#cfe6f6');if(ph2||enc||s==='spikes')glow(2.4,-4.4,1.6,.9,'170,220,255')},
   frontItem:h=>{ctx.save();ctx.translate(h[0],h[1]);ctx.rotate(a);for(let i=0;i<7;i++)circ(i*3.2+2,Math.sin(i*.7+t*4)*.6,.9,'#8a96a6');ctx.translate(26,0);   // the censer on its chain
    blob([-5,-3,0,-6,5,-3,5,4,0,7,-5,4],'#6a7486');blob([-3.6,-3.4,0,-7.4,3.6,-3.4],'#56606f');circ(0,-7.8,1,'#a8b4c6');R(-4,-1,8,1.2,'#a8b4c6');R(-4.4,3.4,8.8,.7,'#8a96a6');
    for(const [x,y] of[[-2.6,1.6],[0,3.6],[2.6,1.6],[-1.4,5],[1.4,5],[0,-4.4]])circ(x,y,.6,'#1e2430');ctx.globalCompositeOperation='lighter';circ(0,1,3+Math.sin(t*9)*.6,'rgba(170,220,255,.8)');ctx.globalCompositeOperation='source-over';
    if(Math.random()<.4)Parts.add(b.cx+b.face*(h[0]+26),b.by+h[1],{c:'rgba(200,230,255,.6)',vy:-25,vx:rand(-8,8),life:.8,s:1.5});ctx.restore()}};
  const H=humanoid(pzP(b,P),{limb:'#46546a',limbDk:'#2e3a4c',body:'#4e5c74',bodyDk:'#36425a',bodyHi:'#8a9ab2',tabard:'#2a3448',belt:'#2a2620',buckle:'#cfe6f6',hand:'#9ab0c4',fore:'#4e5c74',shin:'#3a3a44',boot:'#1e1c22',
   skirt:'#4a586e',skirtDk:'#36425a',bracer:'#6a7486',
   chest:k=>{ctx.globalCompositeOperation='lighter';circ(-.2*k,-7*k,1.8*k,'rgba(255,150,70,.16)');circ(-.2*k,-7*k,.7*k,'rgba(255,180,100,.5)');ctx.globalCompositeOperation='source-over';   /* the ember that keeps him alive */
    for(let i=0;i<10;i++){const f=i/9;circ(lerp(-2.6,2.4,f)*k-Math.sin(f*3.1)*.9*k,lerp(-10.2,-3.6,f)*k,.32*k,i%3?'#b8c8d8':'#e8f2fa')}poly([2.6*k,-3.4*k,3.3*k,-2.2*k,2.6*k,-.6*k,1.9*k,-2.2*k],'#dceef8');
    for(const [x,y] of[[-3*k,-9.8*k],[-2.4*k,-10.2*k],[3.2*k,-9.6*k]])circ(x,y,.5*k,'rgba(225,240,250,.6)');
    if(ph2){ctx.strokeStyle='rgba(190,235,255,.9)';ctx.lineWidth=.22*k;ctx.beginPath();ctx.moveTo(-3*k,-9*k);ctx.lineTo(-1.4*k,-7.6*k);ctx.lineTo(-1.8*k,-5.8*k);ctx.lineTo(-.4*k,-4.2*k);ctx.moveTo(-1.4*k,-7.6*k);ctx.lineTo(.6*k,-8.4*k);ctx.stroke()}}});
  for(let i=0;i<2;i++)strand(H.hip[0]+(1+i*.9)*P.k,H.hip[1]-.6,.04+i*.08+Math.sin(t*2.4+i)*.12-(walk?.2:0),12-i*2,.9,'#b8aa88',.1,4);
  for(let i=0;i<4;i++)strand(H.hip[0]-2+i*1.6*P.k,H.hip[1]+.4,-.08+i*.06+Math.sin(t*2+i)*.1-(walk?.2:0),18-i,4,i%2?'#3e4a5e':'#5a6a82',.12,4);
  if(enc){ctx.globalAlpha=.7;ctx.fillStyle='#bfe2f6';ctx.beginPath();ctx.moveTo(-18,0);ctx.lineTo(-22,-40);ctx.lineTo(-12,-80);ctx.lineTo(6,-92);ctx.lineTo(22,-70);ctx.lineTo(20,-20);ctx.lineTo(16,0);ctx.fill();ctx.globalAlpha=1}
  ctx.restore()},{flash:this.flash>0,alpha:this.alpha,foot:8})}
}

// ---------- The Rimehart Stag (white and gold) ----------
// The sacred stag of the peaks. As a boy the Prince would not shoot it, and it followed the hunt home. Its antlers burn with his ember.
class Stag extends Boss{
 perilous(s){return s==='charge'||s==='leap'}
 ai(dt){const p=G.player,dx=p.cx-this.cx,adx=Math.abs(dx),k=this.spd,b=roomBounds(G.room),fy=floorY();
  switch(this.state){
  case 'idle':case 'walk':this.face2();this.vx=adx>90?this.face*(this.phase>1?80:60):adx<50?-this.face*40:0;this.cool-=dt;
   if(this.cool<=0){const o=adx<100?['sweep','sweep','stamp','leap']:['charge','charge','leap','stamp'];if(this.phase>1)o.push('charge');this.go(pick(o));this.vx=0}break;
  case 'sweep':this.vx=0;if(this.t<.5*k){if(this.t<dt*1.5){this.face2();SFX.snarl()}}else if(this.t<.5*k+.2){if(!this.sw){this.sw=1;SFX.heavy();this.vx=this.face*90}this.strike(this.fhb(0,-46,70,46),26)}else if(this.t>.5*k+.7){this.sw=0;this.go('recover');this.rt=.4}break;
  // lowers its burning antlers and charges the length of the arena
  case 'charge':if(this.t<.7*k){this.vx=0;if(this.t<dt*1.5){this.face2();SFX.stamp()}}else{if(!this.sw){this.sw=1;SFX.roar()}this.vx=this.face*(this.phase>1?330:290);this.strike(this.fhb(-6,-40,56,40),28,{unblock:true});
    if(this.phase>1&&Math.random()<dt*14)G.haz.push({kind:'fire',x:this.cx-12,y:fy-12,w:24,h:12,warn:0,act:1.2,t:0,dmg:10,multi:1});
    if(this.hitWall||this.t>.7*k+1.4){this.sw=0;if(this.hitWall){SFX.boom();G.addShake(8);this.stunT=.6}this.vx=0;this.go('recover');this.rt=.7}}break;
  // a stamp that shakes icicles from the crags above
  case 'stamp':this.vx=0;if(this.t>.55&&!this.cast){this.cast=1;SFX.boom();G.addShake(6);for(let i=0;i<(this.phase>1?7:5);i++){const x=clamp(p.cx+rand(-140,140),b.x+40,b.x+b.w-52);G.haz.push({kind:'ember',ice:1,x:x-7,y:fy-22,w:14,h:22,warn:.6+i*.14,act:.15,t:0,dmg:18})}}
   if(this.t>1.8){this.cast=0;this.go('recover');this.rt=.2}break;
  case 'leap':if(this.t<.55*k){this.vx=0;if(this.t<dt*1.5)this.face2()}else if(!this.jumped){this.jumped=1;this.vx=clamp(dx*1.4,-300,300);this.vy=-430;this.onGround=false;SFX.jump()}
   else if(this.onGround&&this.t>.65*k){this.jumped=0;SFX.boom();G.addShake(8);this.strike({x:this.cx-50,y:this.by-30,w:100,h:30},26,{unblock:true});for(const d of[-1,1])G.proj.push({x:this.cx-8,y:fy-14,w:16,h:14,vx:d*210,vy:0,g:0,dmg:14,life:.6,friendly:false,kind:'wave',ground:true});this.vx=0;this.go('recover');this.rt=.6}break;
  case 'recover':this.vx=approach(this.vx,0,800*dt);if(this.t>this.rt)this.end();break}}
 end(){this.go('walk');this.cool=this.phase>1?rand(.1,.35):rand(.35,.75)}
 onPhase2(){SFX.roar();G.addShake(8);Parts.burst(this.cx+this.face*20,this.y,40,{c:['#ffd080','#ff8a2a','#fff0c0'],sp0:40,sp1:160,l0:.3,l1:.8})}
 draw(t){const b=this,s=this.state,k=b.spd,kn=b.kneel,ph2=b.phase>1&&!kn,run=Math.abs(b.vx)>40,low=s==='charge'||s==='sweep'&&b.t<.5*k,ph=b.anim*(run?12:5);
  sprite(this.cx,this.by,240,150,()=>{ctx.save();ctx.translate(b.cx,b.by);ctx.scale(b.face,1);const K=1.6;ctx.scale(K,K);
   const legs=[[-12,0],[-8,3.1],[10,1.6],[14,4.7]];for(const [lx,o] of legs){const sw=run?Math.sin(ph+o)*.6:kn?1.3:0;tseg(lx,-20,sw,11,3,2.2,o%2?'#b8bcc6':'#e8ecf2');tseg(lx+Math.sin(sw)*11,-20+Math.cos(sw)*11,sw*.3-.1,10,2.2,1.6,o%2?'#9aa0aa':'#d8dce4');const fx=lx+Math.sin(sw)*11+Math.sin(sw*.3)*10;R(fx-1.5,-1.2,3,1.5,'#3a3430');R(fx-1.4,-2,2.8,.55,'#c8a050');strand(fx+1,-3.4,.7,2,1,o%2?'#9aa0aa':'#c8ccd6',.2,3)}
   blob([-18,-22,-14,-30,0,-32,14,-30,20,-24,16,-16,0,-15,-14,-16],'#eef0f4');blob([-18,-22,-14,-30,0,-32,6,-30,-2,-24,-16,-18],'#c8ccd6');
   for(let i=0;i<5;i++)strand(-17,-24+i,-1.6+i*.1+Math.sin(t*3+i)*.1,4,1.6,'#d8dce4',.3,3);
   ctx.strokeStyle='rgba(150,156,176,.32)';ctx.lineWidth=.4;for(let i=0;i<9;i++){const x=-13+i*3.4+hash2(i,63)*1.4,y=-27.6+hash2(i,64)*3;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-1.6,y+2.2);ctx.stroke()}
   for(let i=0;i<8;i++)strand(-12+i*3.4,-16.2+Math.abs(i-3.5)*.2,.15+Math.sin(t*2+i)*.06,2.6,1.2,'#d8dce4',.2,3);
   for(let i=0;i<6;i++)circ(-12+i*4.4+hash2(i,61)*2,-30.4+Math.abs(i-2.5)*.3,.45+hash2(i,62)*.35,'#ffffff');
   ctx.strokeStyle=ph2?'rgba(255,190,90,.95)':'rgba(214,176,96,.75)';ctx.lineWidth=.55;ctx.beginPath();ctx.arc(11,-24,3.2,-2.2,1.2);ctx.stroke();ctx.beginPath();ctx.arc(11,-24,1.6,-1.2,2.4);ctx.stroke();
   ctx.beginPath();ctx.moveTo(8.4,-21.2);ctx.quadraticCurveTo(0,-19,-9,-22.4);ctx.quadraticCurveTo(-12,-23.4,-13,-25.6);ctx.stroke();for(let i=0;i<4;i++)circ(4-i*4.2,-19.6-i*.6-(i>2?1:0),.45,ph2?'#ffd080':'#d6b060');
   if(ph2)glow(11,-24,3,.5,'255,190,90');
   const hd=pz(b,'hd',low?.75:kn?1:0),hx=24+hd*6,hy=-44+hd*22;   // head position: lowered for a charge
   blob([10,-30,16,-32,hx+1,hy-3,hx+4,hy+3,18,-20,12,-18],'#e8ecf2');blob([10,-30,14,-31,hx,hy-2,hx+1,hy+2,14,-24],'#c8ccd6');
   for(let i=0;i<4;i++)strand(14+i*2,-24+i*.5+hd*4,.4,4,1.6,'#d8dce4',.3,3);
   ctx.save();ctx.translate(hx,hy);ctx.rotate(hd*.5);blob([-3,-3,5,-3,11,0,10,3,2,4,-3,2],'#eef0f4');R(10,0,2,1.6,'#3a3430');circ(3.5,-.8,1,'#1a1a20');glow(3.5,-.8,1,ph2?1:.5,'255,200,120');
   blob([-2,-3,-4,-7,-1,-5],'#d8dce4');poly([-2,-3.6,-3.2,-6,-1.5,-4.8],'#c8aaa4');circ(10.6,.4,.4,'#1a1a20');
   for(let i=0;i<2;i++)strand(-.4+i*.8,-4.2,-1.25-i*.3+Math.sin(t*3.4+i)*.25-(run?.4:0),8-i*1.6,1.1,i?'#8a2e2a':'#a83a30',.5,5);circ(.2,-4.2,.9,'#c8a050');
   // the antlers: two great curving beams with tines, burning gold at the tips
   for(const sd of[0,1]){const c1=sd?'#e8e2d2':'#c8c0ae',base=-.35-sd*.25;ctx.save();ctx.translate(-1+sd*2,-3);
    strand(0,0,Math.PI+base,22,2.4,c1,-.9,8);const pts=[[.25,-.4],[.45,-.2],[.65,0],[.85,.15]];
    for(const [f,o] of pts){const a=Math.PI+base,bx=Math.sin(a)*22*f-f*f*7*(sd?1:1.1),by=Math.cos(a)*22*f;strand(bx,by,Math.PI+base+.9+o,6+f*4,1.4,c1,.4,4);
     const tx=bx+Math.sin(Math.PI+base+.9+o)*(6+f*4),ty=by+Math.cos(Math.PI+base+.9+o)*(6+f*4);ctx.globalCompositeOperation='lighter';circ(tx,ty,.8+(ph2?1:.3)+Math.sin(t*9+f*7)*.3,ph2?'rgba(255,170,70,.9)':'rgba(255,220,140,.7)');ctx.globalCompositeOperation='source-over'}
    ctx.restore()}
   ctx.restore();
   ctx.restore();R(-20,-24,3,2,'#e8ecf2');ctx.restore()},{flash:this.flash>0,alpha:this.alpha,foot:6})}
 light(){return{x:this.cx+this.face*28,y:this.y,r:this.phase>1?120:80,c:'rgba(255,200,120,.3)'}}
}

// ---------- Lady Isolde, the White Widow (silver and black) ----------
// She was to marry the Prince. Since Corran she has kept vigil in Hallowmere's bell-tower in her wedding mourning. She knows you.
class Isolde extends Boss{
 onPhase3(){SFX.bell();G.ftxt.push({x:this.cx,y:this.y-10,text:'Then dance with me. One last time.',t:0,c:'#e8e8f0'})}
 perilous(s){return s==='knell'||s==='veil'}
 hurt(dmg,dir,o={}){if(this.state==='stance'&&this.active&&!this.kneel&&!o.proj){this.go('riposte');SFX.parry();G.ftxt.push({x:this.cx,y:this.y-8,text:'PARRIED',t:0,c:'#e8e8f0'});return 'block'}return super.hurt(dmg,dir,o)}
 ai(dt){const p=G.player,dx=p.cx-this.cx,adx=Math.abs(dx),k=this.spd,b=roomBounds(G.room),fy=floorY();
  switch(this.state){
  case 'idle':case 'walk':this.face2();this.vx=adx>50?this.face*(this.phase>1?82:66):0;this.cool-=dt;
   if(this.cool<=0){const o=adx<80?['flurry','flurry','stance','veil']:['lunge','lunge','veil','knell'];if(this.phase>1)o.push('knell','veil');if(this.phase>2){o.push('danse','danse')}this.ci=0;this.go(pick(o));this.vx=0}break;
  case 'danse':this.dance=3;this.go('veil');break;
  case 'flurry':{const n=this.phase>1?5:4,wd=(this.ci?.16:.38)*k;this.vx=approach(this.vx,0,800*dt);
   if(this.t<wd){if(this.t<dt*1.5)this.face2()}else if(this.t<wd+.1){if(!this.sw){this.sw=1;this.hitDone=false;SFX.thrust();this.vx=this.face*110}this.strike(this.fhb(0,-32,56,10),17)}
   else if(this.t>wd+.16){this.sw=0;this.ci++;if(this.ci>=n){this.go('recover');this.rt=.6}else this.t=0}break}
  case 'lunge':if(this.t<.5*k){this.vx=0;if(this.t<dt*1.5){this.face2();SFX.rise()}}else if(this.t<.5*k+.36){if(!this.sw){this.sw=1;SFX.dash()}this.vx=this.face*380;this.strike(this.fhb(0,-34,40,14),24)}else{this.sw=0;this.vx=approach(this.vx,0,1200*dt);if(this.t>.5*k+.9){this.go('recover');this.rt=.3}}break;
  // she stands with the blade low: strike her and she answers
  case 'stance':this.vx=0;if(this.t>1.4){this.go('recover');this.rt=.2}break;
  case 'riposte':this.vx=0;if(this.t>.18&&this.t<.34){if(!this.sw){this.sw=1;SFX.swing();this.vx=this.face*160}this.strike(this.fhb(-6,-40,60,40),28,{unblock:true})}if(this.t>.8){this.sw=0;this.go('recover');this.rt=.4}break;
  // she is gone in a swirl of veil, and comes back behind you
  case 'veil':if(this.t<.4){this.vx=0;this.alpha=1-this.t/.4}else if(!this.moved){this.moved=1;const side=p.face>0?-1:1;this.x=clamp(p.cx+side*40-this.w/2,b.x+40,b.x+b.w-40-this.w);this.face2();SFX.magic()}
   else if(this.t<.7){this.alpha=(this.t-.4)/.3}else if(this.t<.86){this.alpha=1;if(!this.sw){this.sw=1;SFX.swing()}this.strike(this.fhb(-8,-40,56,40),24)}else{this.sw=0;this.moved=0;this.alpha=1;if(this.dance>1){this.dance--;this.go('veil')}else{this.dance=0;this.go('recover');this.rt=.5}}break;
  // the funeral bell: silver rings roll out from her
  case 'knell':this.vx=0;if(this.t>.6&&!this.rung){this.rung=1;SFX.bell();G.haz.push({kind:'ring',col:'b',x:this.cx,y:this.cy,r:6,spd:160,max:300,dmg:20,t:0});if(this.phase>1)G.haz.push({kind:'ring',col:'b',x:this.cx,y:this.cy,r:6,spd:120,max:300,dmg:20,t:-.35})}
   if(this.t>1.4){this.rung=0;this.go('recover');this.rt=.2}break;
  case 'recover':this.vx=approach(this.vx,0,900*dt);if(this.t>this.rt)this.end();break}}
 end(){this.go('walk');this.alpha=1;this.cool=this.phase>1?rand(.08,.3):rand(.3,.65)}
 onPhase2(){SFX.bell();G.addShake(6);G.ftxt.push({x:this.cx,y:this.y-10,text:'You wore it dark, once.',t:0,c:'#e8e8f0'})}
 draw(t){const b=this,s=this.state,k=b.spd,kn=b.kneel,ph2=b.phase>1&&!kn;sprite(this.cx,this.by,170,130,()=>{ctx.save();ctx.translate(b.cx,b.by);ctx.scale(b.face,1);
  const walk=Math.abs(b.vx)>10&&s==='walk',p=b.anim*6;let a=.9;
  if(s==='flurry'){const wd=(b.ci?.16:.38)*k;a=b.t<wd?-.1:0}else if(s==='lunge')a=b.t<.5*k?-.3:0;else if(s==='stance')a=1.9;else if(s==='riposte')a=b.t<.18?-2.4:1;else if(s==='veil')a=1.3;else if(s==='knell')a=-2.6;a=pz(b,'a',a);
  const P={k:1.65,hs:1.25,bob:kn?6:walk?-Math.abs(Math.sin(p))*.8:Math.sin(t*1.3)*.3,lean:kn?.6:s==='lunge'&&b.t>.5*k?.5:s==='stance'?-.08:.06,legF:kn?[1.5,2.6]:walk?[Math.sin(p)*.5,.3+Math.max(0,-Math.cos(p))*.5]:[.3,.3],legB:kn?[-.2,.2]:walk?[Math.sin(p+3.1)*.5,.3]:[-.3,.3],
   armF:s==='flurry'||s==='lunge'?[1.57,0]:[a+Math.PI/2,.15],armB:pzA(b,'B',s==='knell'?[2.8,.4]:[-.4,.8]),headTilt:kn?.6:-.05,
   cape:(n)=>{for(let i=0;i<6;i++)strand(n[0]-2+i*.5,n[1]-6,-.25-i*.05+Math.sin(t*1.6+i)*.08-(walk?.25:0),26+i*2,3.4,i%2?'#1a1a22':'#2a2a36',.15,6)},
   head:()=>{npcFace('#e0d0c8','#b8a49c');R(2.2,-4.6,1.1,1,'#4a4c5a');for(let i=0;i<6;i++)strand(-3+i*.4,-7,.2+i*.05+Math.sin(t*1.2+i)*.06,10+i,1.6,i%2?'#e8eaf0':'#c8ccd6',-.2,5);
    ctx.globalAlpha=.55;blob([-4.4,-8.4,3,-9.6,5.6,-6,5,4,0,8,-5,4],'#14141c');ctx.globalAlpha=1;R(-3.6,-9.4,8,1,'#c8ccd6');for(let i=0;i<5;i++)circ(-3+i*1.7,-9,.38,'#f6f6fc');for(let i=0;i<7;i++){const x=-4.6+i*1.55;circ(x,4.4+(1-Math.abs(x)/5.2)*3.2,.32,'#c8ccd6')}if(ph2)glow(3,-4.4,1.4,.8,'220,230,255')},
   frontItem:h=>{ctx.save();ctx.translate(h[0],h[1]);ctx.rotate(s==='flurry'||s==='lunge'?0:a);R(-3,-1.4,4,2.8,'#c8ccd6');for(let i=0;i<3;i++)R(-2.6+i*1.1,-1.4,.35,2.8,'#7a7c8a');circ(-3.6,0,1,'#e8eaf0');ctx.strokeStyle='#e8eaf0';ctx.lineWidth=.6;ctx.beginPath();ctx.arc(-1,0,3,-1.4,1.4);ctx.stroke();
    ctx.beginPath();ctx.arc(2.4,0,2,-1.9,1.9);ctx.stroke();R(.7,-3.6,.6,7.2,'#c8ccd6');circ(1,-3.8,.5,'#f6f6fc');circ(1,3.8,.5,'#f6f6fc');R(1,-.45,30,.9,'#eef0f6');R(1,-.45,30,.3,'#ffffff');ctx.restore()}};
  humanoid(pzP(b,P),{limb:'#1e1e28',limbDk:'#121218',body:'#22222c',bodyDk:'#16161e',bodyHi:'#8a8a9a',tabard:'#2a2a36',belt:'#c8ccd6',buckle:'#e8eaf0',hand:'#e0d0c8',fore:'#22222c',shin:'#1e1e28',boot:'#101014',bracer:'#8a8c9a',
   chest:k=>{ctx.strokeStyle='#6a6a7c';ctx.lineWidth=.25*k;ctx.beginPath();ctx.moveTo(-3*k,-10*k);ctx.quadraticCurveTo(-1*k,-6*k,.4*k,-2.6*k);ctx.quadraticCurveTo(1.8*k,-6*k,3.8*k,-10*k);ctx.stroke();
    for(let i=0;i<4;i++){circ(-1.6*k+i*.25*k,(-8.4+i*1.5)*k,.22*k,'#9a9aac');circ(2.6*k-i*.4*k,(-8.4+i*1.5)*k,.22*k,'#9a9aac')}
    for(let i=0;i<7;i++){const f=i/6;circ(lerp(-2.4,3.2,f)*k,(-10.4+Math.sin(f*Math.PI)*1.5)*k,.3*k,'#f4f4fa')}
    poly([-2.8*k,-6.2*k,-3.6*k,-4.6*k,-2*k,-5.4*k],'#4a4c3a');for(let i=0;i<5;i++){const a2=i*1.26;circ(-2*k+Math.cos(a2)*.6*k,-7*k+Math.sin(a2)*.6*k,.45*k,i%2?'#b8aa98':'#d8ccb8')}circ(-2*k,-7*k,.3*k,'#7a5a40')}});
  // the mourning gown, falling to the floor
  blob([-8,0,-6,-16,0,-20,6,-16,9,0],'#1a1a24');ctx.strokeStyle='#2c2c3a';ctx.lineWidth=.5;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-3+i*2.2,-17);ctx.quadraticCurveTo(-4+i*3,-9,-5.6+i*4.2,-.8);ctx.stroke()}
  for(let i=0;i<9;i++)circ(-7.2+i*1.95,-1.4,.42,'#8a8c9a');for(let i=0;i<6;i++)strand(-8+i*3.2,-.5,Math.sin(t*1.8+i)*.15,3,3,i%2?'#24242e':'#16161e',.2,3);
  ctx.restore()},{flash:this.flash>0,alpha:this.alpha,foot:6})}
}

// ---------- ★ Hroth the Frost-Giant ----------
// He held the high pass for the old king, and still does. He does not know the old king is dead.
class Hroth extends Boss{
 perilous(s){return s==='breath'||s==='slam'}
 ai(dt){const p=G.player,dx=p.cx-this.cx,adx=Math.abs(dx),k=this.spd,b=roomBounds(G.room),fy=floorY();
  switch(this.state){
  case 'idle':case 'walk':this.face2();this.vx=adx>80?this.face*(this.phase>1?44:34):0;this.cool-=dt;
   if(this.cool<=0){const o=adx<110?['fist','fist','slam','breath']:['boulder','boulder','breath','slam'];if(this.phase>1)o.push('boulder','slam');this.go(pick(o));this.vx=0}break;
  case 'fist':this.vx=0;if(this.t<.7*k){}else if(this.t<.7*k+.2){if(!this.sw){this.sw=1;SFX.heavy();G.addShake(4)}this.strike(this.fhb(0,-60,80,60),30)}else if(this.t>.7*k+.8){this.sw=0;this.go('recover');this.rt=.5}break;
  case 'slam':this.vx=0;if(this.t>.95*k&&!this.slammed){this.slammed=1;SFX.boom();G.addShake(10);this.strike({x:this.cx-80,y:this.by-30,w:160,h:30},30,{unblock:true});for(const d of[-1,1])G.proj.push({x:this.cx-8,y:fy-16,w:16,h:16,vx:d*240,vy:0,g:0,dmg:16,life:1,friendly:false,kind:'wave',ground:true})}
   if(this.t>.95*k+.9){this.slammed=0;this.go('recover');this.rt=.6}break;
  case 'boulder':this.vx=0;if(this.t>.8&&!this.thrown){this.thrown=1;SFX.swing();const tt=.9,vx=(p.cx-this.cx)/tt;G.proj.push({x:this.cx-8,y:this.y,w:18,h:18,vx,vy:-300,g:600,dmg:26,life:2,friendly:false,kind:'boulder',pierce:true})}
   if(this.t>1.5){this.thrown=0;this.go('recover');this.rt=.3}break;
  // a freezing breath along the ground in front of him
  case 'breath':this.vx=0;if(this.t>.7&&!this.cast){this.cast=1;SFX.whine();for(let i=0;i<6;i++){const x=this.cx+this.face*(30+i*24)-12;if(x>b.x+20&&x<b.x+b.w-40)G.haz.push({kind:'pillar',cold:1,x,y:fy-40,w:24,h:40,warn:.06*i,act:.7,t:0,dmg:14})}}
   if(this.t>1.8){this.cast=0;this.go('recover');this.rt=.3}break;
  case 'recover':this.vx=approach(this.vx,0,800*dt);if(this.t>this.rt)this.end();break}}
 end(){this.go('walk');this.cool=this.phase>1?rand(.06,.28):rand(.22,.55)}   // a giant, but not a patient one
 onPhase2(){SFX.roar();G.addShake(10)}
 draw(t){const b=this,s=this.state,k=b.spd,kn=b.kneel;sprite(this.cx,this.by,250,190,()=>{ctx.save();ctx.translate(b.cx,b.by);ctx.scale(b.face,1);
  const walk=Math.abs(b.vx)>8&&s==='walk',p=b.anim*3;let a=.6;if(s==='fist')a=b.t<.7*k?-2.4:1.2;else if(s==='slam')a=b.t<.95*k?1.75:-.8;else if(s==='boulder')a=b.t<.8?-2.8:1;a=pz(b,'a',a);
  const sl=s==='slam'&&!kn?(b.t<.95*k?-1:1):0;
  const P={k:3,hs:.95,bob:kn?8:sl>0?5:walk?-Math.abs(Math.sin(p))*1.5:Math.sin(t)*.6,lean:kn?.6:sl?(sl<0?-.14:.55):s==='breath'?.3:.2,legF:kn?[1.5,2.6]:walk?[Math.sin(p)*.4,.3+Math.max(0,-Math.cos(p))*.5]:[.3,.3],legB:kn?[-.2,.2]:walk?[Math.sin(p+3.1)*.4,.3]:[-.3,.3],
   armF:[a+Math.PI/2,.3],armB:pzA(b,'B',s==='slam'?[a+Math.PI/2+.15,.3]:[.3,1]),headTilt:s==='breath'?-.2:.1,
   head:()=>{blob([-4,0,-4.6,-6,-1,-8.4,3.6,-7.4,5,-3.6,4,.6],'#8aa0b4');blob([-4,0,-4.6,-6,-1.6,-8,-1,0],'#6a8094');circ(2.4,-4.4,1,'#0e1418');glow(2.4,-4.4,1,.8,'170,220,255');
    for(let i=0;i<7;i++)strand(-3+i*1.1,-1,.1+i*.03,6+hash2(i,2)*3,1.6,'#e8f0f8',-.2,4);for(const [x,l] of[[-1.6,2],[.4,2.8],[2.2,1.8]])poly([x-.35,4.6,x,4.6+l,x+.35,4.6],'#eef8ff');
    ctx.strokeStyle='#5a6e80';ctx.lineWidth=.35;ctx.beginPath();ctx.moveTo(.4,-7.6);ctx.lineTo(3.4,-3.2);ctx.moveTo(1.2,-7.4);ctx.lineTo(1.8,-6.4);ctx.stroke();
    ctx.strokeStyle='#3e5a8a';ctx.lineWidth=.3;ctx.beginPath();ctx.moveTo(-1.6,-6.8);ctx.lineTo(-.4,-5.6);ctx.lineTo(-1.6,-4.4);ctx.moveTo(-2.4,-6.2);ctx.lineTo(-2.4,-4.8);ctx.stroke();for(let i=0;i<4;i++)poly([-3+i*2.2,-7.6,-2.4+i*2.2,-10,-1.6+i*2.2,-7.6],'#cfe6f6');
    if(s==='breath'&&b.t>.5){ctx.globalCompositeOperation='lighter';circ(5,-1,2,'rgba(200,240,255,.6)');ctx.globalCompositeOperation='source-over'}}};
  const H=humanoid(pzP(b,P),{limb:'#7a90a4',limbDk:'#5a6e82',body:'#6a7e92',bodyDk:'#4e6276',bodyHi:'#a8bccc',belt:'#3a3028',hand:'#8aa0b4',fore:'#7a90a4',shin:'#5a6a78',boot:'#3a3a40',
   bracer:'#5a4636',knee:'#4a3a2c',skirt:false,folds:false,
   chest:k=>{ctx.strokeStyle='#3e5a8a';ctx.lineWidth=.3*k;ctx.beginPath();ctx.arc(1.4*k,-7*k,1.2*k,0,4.6);ctx.moveTo(-2.6*k,-5*k);ctx.lineTo(-1.4*k,-4*k);ctx.lineTo(-2.6*k,-3*k);ctx.lineTo(-1.4*k,-2*k);ctx.stroke();
    ctx.strokeStyle='#9ab0c0';ctx.lineWidth=.22*k;ctx.beginPath();ctx.moveTo(-1*k,-9*k);ctx.lineTo(2.4*k,-4.6*k);ctx.moveTo(3*k,-6*k);ctx.lineTo(3.6*k,-3.4*k);ctx.stroke();
    for(const [x,y,r] of[[-2.8,-9.8,.9],[-2,-10.4,.6],[3.4,-9.6,.7]])circ(x*k,y*k,r*k,'rgba(225,240,250,.5)');
    ctx.strokeStyle='#a8823a';ctx.lineWidth=.8*k;ctx.beginPath();ctx.arc(.4*k,-11.4*k,2.6*k,.35,2.8);ctx.stroke();circ(-1.9*k,-10.4*k,.6*k,'#c8a050');circ(2.8*k,-10.5*k,.6*k,'#c8a050')}});
  for(let i=0;i<8;i++)strand(H.neck[0]-1*P.k-i*2,H.neck[1]-1+i*.5,-.08-i*.04+Math.sin(t*1.4+i)*.05-(walk?.1:0),16-i*.8+hash2(i,7)*5,5.6,i%2?'#5a4a38':'#7a6650',.15,5);   /* a fur pelt over the back shoulder */
  for(let i=0;i<6;i++)circ(H.neck[0]-1.4*P.k-i*2.4,H.neck[1]-.6+i*.6,1.3,'#e4ecf2');
  for(let i=0;i<6;i++)strand(H.hip[0]-4+i*2*P.k*.5,H.hip[1]-1,-.1+i*.05+Math.sin(t*1.6+i)*.06,9-i%2*2,4,i%2?'#4a3e32':'#5e5040',.1,4);
  ctx.restore()},{flash:this.flash>0,alpha:this.alpha,foot:10})}
}

// ---------- ★ The Hollow Sentinel ----------
// An empty suit of the royal guard, filled with nothing but an ember. It guards the reliquary of the Prince's boyhood.
class Sentinel extends Boss{
 perilous(s){return s==='spin'||s==='burst'}
 ai(dt){const p=G.player,dx=p.cx-this.cx,adx=Math.abs(dx),k=this.spd,b=roomBounds(G.room);
  switch(this.state){
  case 'idle':case 'walk':this.face2();this.vx=adx>70?this.face*(this.phase>1?66:50):0;this.cool-=dt;
   if(this.cool<=0){const o=adx<90?['halberd','halberd','spin','burst']:['charge','charge','burst','spin'];if(this.phase>1)o.push('spin','charge');this.ci=0;this.go(pick(o));this.vx=0}break;
  case 'halberd':{const n=this.phase>1?3:2,wd=(this.ci?.3:.55)*k;this.vx=approach(this.vx,0,700*dt);
   if(this.t<wd){if(this.t<dt*1.5)this.face2()}else if(this.t<wd+.18){if(!this.sw){this.sw=1;this.hitDone=false;SFX.heavy();this.vx=this.face*120}this.strike(this.fhb(-10,-50,80,50),26)}
   else if(this.t>wd+.32){this.sw=0;this.ci++;if(this.ci>=n){this.go('recover');this.rt=.6}else this.t=0}break}
  // it whirls its halberd and advances
  case 'spin':if(this.t<.6*k){this.vx=0}else if(this.t<.6*k+1.4){if(!this.sw){this.sw=1;SFX.chain()}this.vx=this.face*90;if(Math.floor(this.t*4)!==this.cyc){this.cyc=Math.floor(this.t*4);this.hitDone=false;SFX.swing()}this.strike({x:this.cx-50,y:this.by-50,w:100,h:46},20,{unblock:true})}
   else{this.sw=0;this.vx=0;this.go('recover');this.rt=.8}break;
  case 'charge':if(this.t<.55*k){this.vx=0;if(this.t<dt*1.5)this.face2()}else if(this.t<.55*k+.6){if(!this.sw){this.sw=1;SFX.stamp()}this.vx=this.face*300;this.strike(this.fhb(0,-40,46,30),24);if(this.hitWall)this.t=.55*k+.6}
   else{this.sw=0;this.vx=approach(this.vx,0,900*dt);if(this.t>.55*k+1.1){this.go('recover');this.rt=.3}}break;
  // the ember in the empty helm flares out in a ring of fire
  case 'burst':this.vx=0;if(this.t>.8&&!this.blown){this.blown=1;SFX.fire();G.addShake(5);G.haz.push({kind:'ring',x:this.cx,y:this.cy-10,r:6,spd:170,max:260,dmg:22,t:0})}if(this.t>1.4){this.blown=0;this.go('recover');this.rt=.2}break;
  case 'recover':this.vx=approach(this.vx,0,800*dt);if(this.t>this.rt)this.end();break}}
 end(){this.go('walk');this.cool=this.phase>1?rand(.1,.35):rand(.35,.75)}
 onPhase2(){SFX.roar();G.addShake(6);Parts.burst(this.cx,this.y+8,30,{c:['#ff8a2a','#ffd080'],sp0:40,sp1:140,l0:.3,l1:.8})}
 draw(t){const b=this,s=this.state,k=b.spd,kn=b.kneel,ph2=b.phase>1&&!kn;sprite(this.cx,this.by,200,140,()=>{ctx.save();ctx.translate(b.cx,b.by);ctx.scale(b.face,1);
  const walk=Math.abs(b.vx)>10&&s==='walk',p=b.anim*5;let a=.5;if(s==='halberd'){const wd=(b.ci?.3:.55)*k;a=b.t<wd?-2.6:1.3}else if(s==='spin')a=b.t*14;else if(s==='charge')a=1.57;else if(s==='burst')a=-.2;a=pz(b,'a',a);
  const P={k:1.85,hs:1.2,bob:kn?6:walk?-Math.abs(Math.sin(p))*1:0,lean:kn?.6:s==='charge'&&b.sw?.4:.08,legF:kn?[1.5,2.6]:walk?[Math.sin(p)*.5,.3+Math.max(0,-Math.cos(p))*.6]:[.35,.3],legB:kn?[-.2,.2]:walk?[Math.sin(p+3.1)*.5,.3]:[-.4,.3],
   armF:[a+Math.PI/2,.15],armB:[a+Math.PI/2+.3,.3],headTilt:kn?.5:0,
   head:()=>{blob([-4,.4,-4.4,-6.4,-1,-9.4,3.6,-8.6,5,-4.6,4.4,.4],'#8a8e9a');blob([-4,.4,-4.4,-6.4,-1.6,-9,-.6,.4],'#5a5e6a');R(.6,-5.4,4.2,1.4,'#0c0a0c');for(let i=0;i<3;i++)circ(2.8+i*.7,-2.4+i*.4,.3,'#0c0a0c');for(const [x,y] of[[-3.3,-6.6],[-3,-3.2],[-1.6,-8.2],[4.2,-1.4]])circ(x,y,.42,'#c8a03a');
    ctx.strokeStyle='#3a3e4a';ctx.lineWidth=.3;ctx.beginPath();ctx.moveTo(-.4,-8.6);ctx.lineTo(.5,-7);ctx.lineTo(-.2,-6);ctx.stroke();
    const fl=s==='burst'?1:ph2?.8:.5;glow(2.6,-4.8,1.6+fl,fl,'255,140,50');R(-4,-9,8.4,1.4,'#c8a03a');strand(-1,-9.6,-1.9+Math.sin(t*3)*.2,8,2.4,'#7a1b24',.6,5)},
   frontItem:h=>{ctx.save();ctx.translate(h[0],h[1]);ctx.rotate(a);R(-14,-1.1,58,2.2,'#4a3424');ctx.fillStyle='#b8bcc6';ctx.beginPath();ctx.moveTo(40,-1);ctx.quadraticCurveTo(46,-12,54,-10);ctx.quadraticCurveTo(50,-3,52,1);ctx.lineTo(40,1.4);ctx.fill();poly([46,-1.4,58,0,46,1.4],'#d8dce4');R(38,-2,3,4,'#c8a03a');R(30,-1.5,8,.5,'#8a8e9a');R(30,1,8,.5,'#8a8e9a');for(let i=0;i<4;i++)R(-6+i*2.2,-1.3,.7,2.6,'#2a1a12');poly([40,1.4,37.4,6.6,42.4,1.4],'#9aa0aa');
    strand(39,2,.2+Math.sin(t*4)*.3,6,1.4,'#7a1b24',.4,4);ctx.restore()}};
  const H=humanoid(pzP(b,P),{limb:'#6a6e7a',limbDk:'#4a4e5a',body:'#7a7e8a',bodyDk:'#5a5e6a',bodyHi:'#c8a03a',tabard:'#7a1b24',belt:'#2a1a12',buckle:'#c8a03a',pauldron:'#8a8e9a',hand:'#6a6e7a',fore:'#7a7e8a',shin:'#7a7e8a',boot:'#3a3a44',
   trim:'#c8a03a',skirt:'#6a6e7a',skirtDk:'#4a4e5a',knee:'#c8a03a',bracer:'#8a8e9a',folds:false,
   chest:k=>{ctx.strokeStyle='#a8acb8';ctx.lineWidth=.35*k;ctx.beginPath();ctx.moveTo(3*k,-10*k);ctx.quadraticCurveTo(3.8*k,-6*k,2.9*k,-2.4*k);ctx.stroke();
    poly([-.4*k,-6*k,-.4*k,-8*k,.2*k,-7*k,.8*k,-8.5*k,1.4*k,-7*k,2*k,-8*k,2*k,-6*k],'#c8a03a');R(-.4*k,-6*k,2.4*k,.4*k,'#e8c860');
    for(const [x,l] of[[-2.6,2.6],[2.4,3.4]]){ctx.globalAlpha=.45;R(x*k,-9*k,.35*k,l*k,'#8a5a3a');ctx.globalAlpha=1}
    blob([-2.6*k,-4.6*k,-1.4*k,-5.6*k,-.6*k,-4.4*k,-1.4*k,-3.2*k],'#140806');glow(-1.5*k,-4.4*k,.9*k,.7+Math.sin(t*6)*.2,'255,130,50');
    ctx.strokeStyle='#2a2d36';ctx.lineWidth=.3*k;ctx.beginPath();ctx.moveTo(-3.4*k,-3*k);ctx.lineTo(3.6*k,-3.3*k);ctx.stroke()}});
  glow(H.neck[0],H.neck[1]+1,3,.45+Math.sin(t*4)*.15,'255,130,50');
  // the gaps in the armour show nothing but a faint orange light
  ctx.globalCompositeOperation='lighter';circ(H.hip[0],H.hip[1]-14,4+Math.sin(t*5),'rgba(255,120,40,.25)');ctx.globalCompositeOperation='source-over';
  for(let i=0;i<2;i++)strand(H.hip[0]+(i?1.8:-.4)*P.k,H.hip[1]+.4,(i?.05:-.25)+Math.sin(t*3+i*2)*.08-(walk?.25:0),15,5,i?'#7a1b24':'#5a141c',.1,4);
  ctx.restore()},{flash:this.flash>0,alpha:this.alpha,foot:8})}
}

// ================= CHAPTER IV BOSSES =================
// ---------- Seneschal Corvin, the Last Loyalist (crimson and black) ----------
// The castle's steward. For three years he has swept the throne room, laid the Prince's place at table and kept the hearth lit.
// Two sabres, thrown knives, a leaping cross-cut. Once he calls the guard; no one has answered for three years. Later the hearth answers instead.
function sabreShape(a){ctx.save();ctx.rotate(a);R(-3,-1,3.4,2,'#2a1a12');ctx.strokeStyle='#c8a03a';ctx.lineWidth=.8;ctx.beginPath();ctx.arc(-1,0,2.6,-1.6,1.6);ctx.stroke();
 ctx.fillStyle='#c8ccd6';ctx.beginPath();ctx.moveTo(.6,-1.1);ctx.quadraticCurveTo(14,-3.2,24,-6.4);ctx.quadraticCurveTo(15,-.6,.6,1.1);ctx.fill();
 ctx.strokeStyle='#f4f6fa';ctx.lineWidth=.4;ctx.beginPath();ctx.moveTo(1,-1);ctx.quadraticCurveTo(14,-3,23.4,-6.2);ctx.stroke();ctx.restore()}
class Corvin extends Boss{
 perilous(s){return s==='crosscut'||s==='whirl'}
 ai(dt){const p=G.player,dx=p.cx-this.cx,adx=Math.abs(dx),k=this.spd,b=roomBounds(G.room),fy=floorY();
  switch(this.state){
  case 'idle':case 'walk':this.face2();this.vx=adx>56?this.face*(this.phase>1?88:72):0;this.cool-=dt;this.hearthT=(this.hearthT||0)-dt;
   if(this.cool<=0){const o=adx<80?['cuts','cuts','backstep','crosscut']:['knives','crosscut','lunge','knives'];if(this.phase>1)o.push('whirl','knives','cuts');
    if(!this.called&&this.hp<this.maxHp*.8){this.called=1;o.length=0;o.push('call')}
    else if(this.phase>1&&this.hearthT<=0&&G.enemies.filter(e=>!e.dead).length<2){this.hearthT=14;o.length=0;o.push('hearth')}
    this.ci=0;this.go(pick(o));this.vx=0}break;
  // two sabres, one after the other
  case 'cuts':{const n=this.phase>1?4:3,wd=(this.ci?.2:.42)*k;this.vx=approach(this.vx,0,800*dt);
   if(this.t<wd){if(this.t<dt*1.5)this.face2()}else if(this.t<wd+.12){if(!this.sw){this.sw=1;this.hitDone=false;SFX.swing();this.vx=this.face*130}this.strike(this.fhb(-6,-40,54,32),18)}
   else if(this.t>wd+.22){this.sw=0;this.ci++;if(this.ci>=n){this.go('recover');this.rt=.5}else this.t=0}break}
  // a hop back, then the knives
  case 'backstep':if(this.t<dt*1.5){this.face2();this.vx=-this.face*230;this.vy=-200;this.onGround=false;SFX.dash()}if((this.onGround&&this.t>.15)||this.t>1.2){this.go('knives');this.t=.25*k}break;
  case 'knives':this.vx=approach(this.vx,0,900*dt);if(this.t<dt*1.5)this.face2();
   if(this.t>.5*k&&!this.thrown){this.thrown=1;SFX.swing();const n=this.phase>1?5:3,a0=Math.atan2(p.cy-(this.y+14),p.cx-this.cx);
    for(let i=0;i<n;i++){const a=a0+(i-(n-1)/2)*.13;G.proj.push({x:this.cx-4,y:this.y+14,w:8,h:3,vx:Math.cos(a)*330,vy:Math.sin(a)*330,g:0,dmg:14,life:1.8,friendly:false,kind:'knife'})}}
   if(this.t>.5*k+.45){this.thrown=0;this.go('recover');this.rt=.3}break;
  case 'lunge':if(this.t<.4*k){this.vx=0;if(this.t<dt*1.5){this.face2();SFX.rise()}}else if(this.t<.4*k+.26){if(!this.sw){this.sw=1;SFX.thrust()}this.vx=this.face*380;this.strike(this.fhb(0,-36,40,14),22)}
   else{this.sw=0;this.vx=approach(this.vx,0,1200*dt);if(this.t>.4*k+.7){this.go('recover');this.rt=.3}}break;
  // he leaps with both blades high and comes down in an X
  case 'crosscut':if(!this.jumped){this.vx=0;if(this.t<dt*1.5)this.face2();if(this.t>=.45*k){this.jumped=1;this.vy=-430;this.onGround=false;this.vx=clamp((p.cx-this.cx)/.62,-300,300);SFX.dash()}}
   else if(!this.landT){if((this.onGround&&this.t>.45*k+.1)||this.t>3){this.landT=this.t;this.vx=0;SFX.heavy();G.addShake(5);this.hitDone=false}}
   else{if(this.t<this.landT+.14)this.strike({x:this.cx-34,y:this.by-44,w:68,h:44},26,{unblock:true});if(this.t>this.landT+.6){this.jumped=0;this.landT=0;this.go('recover');this.rt=.4}}break;
  // both sabres whirling, advancing
  case 'whirl':if(this.t<.5*k){this.vx=0;if(this.t<dt*1.5)this.face2()}else if(this.t<.5*k+1.1){if(!this.sw){this.sw=1;SFX.chain()}this.vx=this.face*(this.phase>2?130:100);
    const c=Math.floor(this.t*6);if(c!==this.cyc){this.cyc=c;this.hitDone=false;SFX.swing()}this.strike({x:this.cx-34,y:this.by-44,w:68,h:40},14,{unblock:true});if(this.hitWall)this.face=-this.face}
   else{this.sw=0;this.vx=0;this.go('recover');this.rt=.7}break;
  // once, he calls for the guard. No one has come for three years. An opening, if you take it.
  case 'call':this.vx=0;if(this.t<dt*1.5){SFX.horn();G.ftxt.push({x:this.cx,y:this.y-10,text:'Guard! To me! GUARD!',t:0,c:'#ffb090'})}
   if(this.t>1.2&&!this.said){this.said=1;G.ftxt.push({x:this.cx,y:this.y-10,text:'...No one. Still no one.',t:0,c:'#c8b8a8'})}if(this.t>2.2){this.said=0;this.go('recover');this.rt=.1}break;
  // the hearth he kept lit answers him instead
  case 'hearth':this.vx=0;if(this.t<dt*1.5){SFX.fire();G.ftxt.push({x:this.cx,y:this.y-10,text:'The fire, then. The fire never left.',t:0,c:'#ffb090'})}
   if(this.t>.9&&!this.raised){this.raised=1;for(const d of[-1,1]){const e=new Enemy('wisp',clamp(this.cx+d*rand(60,110),b.x+40,b.x+b.w-40),fy-60,'summon');e.summon=true;e.aggro=true;e.state='chase';G.enemies.push(e);Parts.burst(e.cx,e.cy,14,{c:['#ff8a2a','#ffd080'],sp0:20,sp1:80})}}
   if(this.t>1.4){this.raised=0;this.go('recover');this.rt=.2}break;
  case 'recover':this.vx=approach(this.vx,0,800*dt);if(this.t>this.rt)this.end();break}}
 end(){this.go('walk');this.cool=this.phase>1?rand(.06,.3):rand(.28,.6)}
 onPhase2(){SFX.roar();G.addShake(6);G.ftxt.push({x:this.cx,y:this.y-10,text:'Three years I have kept this house. Not for a thief.',t:0,c:'#ffb090'});
  Parts.burst(this.cx,this.cy,24,{c:['#ff8a2a','#ffd080','#7a1b24'],sp0:30,sp1:120,l0:.3,l1:.8})}
 draw(t){const b=this,s=this.state,k=b.spd,kn=b.kneel;sprite(this.cx,this.by,190,130,()=>{ctx.save();ctx.translate(b.cx,b.by);ctx.scale(b.face,1);
  const walk=Math.abs(b.vx)>10&&s==='walk',p=b.anim*6.5;let a=.7,a2=1;
  if(s==='cuts'){const wd=(b.ci?.2:.42)*k,on=b.t>=wd;if(b.ci%2){a2=on?1.3:-2.3;a=.4}else{a=on?1.3:-2.3}}
  else if(s==='knives'||s==='backstep')a=b.t<.5*k?-2.6:.8;else if(s==='lunge')a=0;
  else if(s==='crosscut'){if(b.landT){a=1.4;a2=1.6}else{a=-2.6;a2=-2.3}}else if(s==='whirl'){a=b.t*16;a2=b.t*16+3.1}else if(s==='hearth')a=-1.2;a=pz(b,'a',a);a2=pz(b,'a2',a2);
  const air=s==='crosscut'&&b.jumped&&!b.landT;
  const P={k:1.7,hs:1.3,bob:kn?6:walk?-Math.abs(Math.sin(p))*1:Math.sin(t*1.3)*.3,lean:kn?.6:s==='lunge'&&b.sw?.45:s==='call'?-.12:.1,
   legF:kn?[1.5,2.6]:air?[.9,1.6]:walk?[Math.sin(p)*.55,.3+Math.max(0,-Math.cos(p))*.6]:[.35,.3],legB:kn?[-.2,.2]:air?[-.3,1.2]:walk?[Math.sin(p+3.1)*.55,.3]:[-.4,.3],
   armF:s==='lunge'?[1.57,0]:[a+Math.PI/2,.15],armB:s==='call'?[2.8,.4]:[a2+Math.PI/2,.15],headTilt:kn?.55:s==='call'?-.35:0,
   cape:(n)=>{const sw=Math.sin(t*2.4)*1.6-(walk?4:0);for(let i=0;i<5;i++)strand(n[0]-1+i*.6,n[1]+14,-.15-i*.06+Math.sin(t*2+i)*.06-(walk?.3:0),16+i,3.6,i%2?'#141014':'#24181e',.1,5);
    blob([n[0]-4,n[1]-1,n[0]+2,n[1],n[0]+1,n[1]+16,n[0]-6+sw,n[1]+24,n[0]-9+sw,n[1]+10],'#1e161a')},
   collar:(n)=>{ctx.strokeStyle='#c8a03a';ctx.lineWidth=1;ctx.beginPath();ctx.arc(n[0],n[1]+1,5.4,.2,2.9);ctx.stroke();for(let i=0;i<5;i++){const an=.4+i*.55;R(n[0]+Math.cos(an)*5.4-.7,n[1]+1+Math.sin(an)*5.4-.7,1.4,1.4,'#e8c860')}
    R(n[0]-1.2,n[1]+6.2,2.4,2.6,'#e8c860');R(n[0]-.6,n[1]+6.8,1.2,1.2,'#7a1b24')},
   head:()=>{npcFace('#d8c0b0','#a89080',{old:1});blob([-3.6,-2,-4.4,-6.4,-1.6,-8.8,2.4,-8.6,4,-6.6,1,-7,-1.8,-5.6,-2.4,-2.2],'#e8e4e0');
    strand(-3.8,-3,-.3,7,1.8,'#d8d4d0',.4,5);strand(2.4,-2.4,1.9,3.6,1,'#f0ece8',.3,4);strand(2.6,-2.4,2.6,3,1,'#f0ece8',-.3,4);
    if(b.phase>1&&!kn)glow(2.4,-4,.9,.7,'255,120,60')},
   backItem:hb=>{if(s==='call')return;ctx.save();ctx.translate(hb[0],hb[1]);ctx.scale(1.4,1.4);sabreShape(a2);ctx.restore()},
   frontItem:h=>{ctx.save();ctx.translate(h[0],h[1]);ctx.scale(1.4,1.4);if(s==='knives'&&b.t<.5*k){R(-1,-1,7,2,'#c8ccd6');ctx.restore();return}sabreShape(s==='lunge'?0:a);ctx.restore()}};
  const H=humanoid(pzP(b,P),{limb:'#241c20',limbDk:'#181216',body:'#2a2026',bodyDk:'#1a1418',bodyHi:'#c8a03a',tabard:'#7a1b24',belt:'#1a1014',buckle:'#c8a03a',hand:'#d8c0b0',fore:'#2a2026',shin:'#2a2026',boot:'#100c0e',
   trim:'#c8a03a',skirt:'#2a2026',skirtDk:'#1a1418',bracer:'#7a1b24',folds:false,
   chest:k=>{ctx.strokeStyle='#c8a03a';ctx.lineWidth=.25*k;for(let r=0;r<4;r++){const y=(-8.6+r*1.8)*k;ctx.beginPath();ctx.moveTo(-1.3*k,y);ctx.quadraticCurveTo(.2*k,y-.5*k,1.7*k,y);ctx.stroke();circ(-1.4*k,y,.36*k,'#e8c860');circ(1.8*k,y,.36*k,'#e8c860')}
    ctx.strokeStyle='#4a1018';ctx.lineWidth=.3*k;ctx.beginPath();ctx.moveTo(-2*k,-1.8*k);ctx.lineTo(2.6*k,-1.9*k);ctx.stroke()}});
  {ctx.save();ctx.translate(H.hip[0]-2*P.k,H.hip[1]+.4*P.k);ctx.rotate(Math.sin(t*3)*(walk?.4:.12));ctx.strokeStyle='#8a7a50';ctx.lineWidth=.8;ctx.beginPath();ctx.arc(0,2.2,1.9,0,7);ctx.stroke();for(let i=0;i<5;i++){R(-2+i*1,3.6,.5,3.2+(i%2)*.8,i===2?'#c8a03a':'#7a7a70');R(-2.2+i*1,6.2+(i%2)*.8,.9,.5,i===2?'#c8a03a':'#7a7a70')}ctx.restore()}
  strand(H.hip[0]+2.4*P.k,H.hip[1]-.8,.12+Math.sin(t*2.2)*.08-(walk?.3:0),6.4,2.6,'#d8d0c0',.3,4);
  for(let i=0;i<2;i++)strand(H.hip[0]+(i?1.4:-.6)*P.k,H.hip[1]+.4,(i?.08:-.3)-P.lean*.5+Math.sin(t*2.6+i*2)*.08-(walk?.3:0),16,4.6,i?'#7a1b24':'#24181e',.1,4);
  ctx.restore()},{flash:this.flash>0,alpha:this.alpha,foot:8})}
}

// ---------- The Crowned Shadow ----------
// The last ember of the pact, grown on the empty throne into the Prince's shape and wearing his crown.
// It fights the way you do: your combo, your heavy, your roll, your Ember Rise, your draughts. When pressed, your other weapons.
const SHC={skin:'#9a8a88',skinDk:'#6a5a5c',hair:'#2a2228',hairHi:'#4a3a44',hairDk:'#161216',hairDeep:'#0c0a0c',ember:'#ff6a2a'};
class Shadow extends Boss{
 constructor(id,x,y){super(id,x,y);this.wpn='sword';this.draughts=2}
 hurtbox(){return this.state==='roll'&&this.t<.3?null:super.hurtbox()}
 perilous(s){return s==='heavy'||s==='quake'||s==='riposte'}
 hurt(dmg,dir,o={}){if(this.state==='guard'&&this.active&&!this.kneel&&!o.proj){this.go('riposte');SFX.parry();G.ftxt.push({x:this.cx,y:this.y-8,text:'PARRIED',t:0,c:'#ff9a6a'});return 'block'}return super.hurt(dmg,dir,o)}
 // hit it while it drinks and the draught is spilled
 onHurt(){if(this.state==='draught'&&this.t<.7){this.go('recover');this.rt=.5;G.ftxt.push({x:this.cx,y:this.y-8,text:'SPILLED',t:0,c:'#ffb070'})}}
 ai(dt){const p=G.player,dx=p.cx-this.cx,adx=Math.abs(dx),k=this.spd,fy=floorY();
  switch(this.state){
  case 'idle':case 'walk':this.face2();this.wpn='sword';this.vx=adx>36?this.face*(this.phase>1?120:100):0;this.cool-=dt;
   if(this.cool<=0){let o=adx<60?['combo','combo','heavy','guard','roll']:adx<150?['roll','airdash','rise','combo']:['bow','airdash','roll'];
    if(this.phase>1)o.push(adx<90?'quake':'hlunge','hlunge');
    if(this.draughts>0&&this.hp<this.maxHp*(this.draughts>1?.6:.3)&&adx>80)o=['draught'];
    this.ci=0;this.go(pick(o));this.vx=0}break;
  case 'combo':{const n=this.phase>1?4:3,wd=(this.ci?.16:.3)*k;this.vx=approach(this.vx,0,800*dt);
   if(this.t<wd){if(this.t<dt*1.5)this.face2()}else if(this.t<wd+.12){if(!this.sw){this.sw=1;this.hitDone=false;SFX.swing();this.vx=this.face*120}this.strike(this.fhb(-4,-32,42,30),17)}
   else if(this.t>wd+.2){this.sw=0;this.ci++;if(this.ci>=n){this.go('recover');this.rt=.45}else this.t=0}break}
  case 'heavy':this.vx=0;if(this.t<dt*1.5)this.face2();if(this.t>=.6*k&&this.t<.6*k+.14){if(!this.sw){this.sw=1;SFX.heavy();G.addShake(3);this.vx=this.face*90}this.strike(this.fhb(-6,-42,52,42),32)}
   if(this.t>.6*k+.6){this.sw=0;this.go('recover');this.rt=.4}break;
  // it rolls through you, and comes up swinging
  case 'roll':if(this.t<dt*1.5){this.face2();SFX.roll()}if(this.t<.36)this.vx=this.face*280;else{this.vx=0;this.face2();if(adx<60){this.go('combo')}else{this.go('recover');this.rt=.15}}break;
  // Ember Rise
  case 'rise':if(this.t<.18*k){this.vx=0;if(this.t<dt*1.5)this.face2()}else if(!this.jumped){this.jumped=1;this.vy=-360;this.vx=this.face*90;this.onGround=false;SFX.dash();this.hitDone=false}
   else{if(this.t<.18*k+.36)this.strike({x:this.cx-24,y:this.cy-24,w:48,h:48},20);if(Math.random()<.6)Parts.add(this.cx+rand(-10,10),this.cy+rand(-10,10),{c:pick(['#ff6a2a','#2a0a10']),life:.3,s:2,vy:-20});
    if((this.onGround&&this.t>.18*k+.25)||this.t>2.5){this.jumped=0;this.go('recover');this.rt=.35}}break;
  // a jump, then the shadow dash across the air at you
  case 'airdash':if(!this.jumped){this.jumped=1;this.face2();this.vy=-320;this.onGround=false;SFX.jump()}
   else if(this.t>.32&&this.t<.54){if(!this.sw){this.sw=1;this.face2();SFX.dash();this.hitDone=false}this.noGrav=true;this.vy=0;this.vx=this.face*420;this.strike(this,20)}
   else if(this.t>=.54){this.noGrav=false;this.vx=approach(this.vx,0,900*dt);if(this.onGround||this.t>2.5){this.jumped=0;this.sw=0;this.go('recover');this.rt=.3}}break;
  case 'bow':{this.vx=0;const n=this.phase>1?3:1;if(this.t<dt*1.5){this.face2();this.shots=0}if(this.shots<n&&this.t>.5*k+this.shots*.28){this.shots++;SFX.bow();this.face2();
    G.proj.push({x:this.cx+this.face*8,y:this.y+12,w:10,h:2,vx:this.face*380,vy:0,g:0,dmg:14,life:1.6,friendly:false,kind:'arrow'})}if(this.t>.5*k+n*.28+.3){this.go('recover');this.rt=.2}break}
  // it holds its guard as you do. Strike it and it answers
  case 'guard':this.vx=0;if(this.t>1){this.go('recover');this.rt=.15}break;
  case 'riposte':this.vx=0;if(this.t>.16&&this.t<.3){if(!this.sw){this.sw=1;SFX.swing();this.vx=this.face*150}this.strike(this.fhb(-6,-38,52,38),26,{unblock:true})}if(this.t>.75){this.sw=0;this.go('recover');this.rt=.35}break;
  // it drinks from a draught of its own
  case 'draught':this.vx=0;if(this.t<dt*1.5)SFX.heal();if(this.t>.75&&!this.drank){this.drank=1;this.draughts--;const h=Math.round(this.maxHp*.09);this.hp=Math.min(this.maxHp,this.hp+h);this.hpGhost=this.hp;
    G.ftxt.push({x:this.cx,y:this.y-8,text:'+'+h,t:0,c:'#ffb070'});Parts.burst(this.cx,this.cy,14,{c:['#ff6a2a','#ffb070'],sp0:10,sp1:50,g:-40,l0:.3,l1:.7})}if(this.t>1.1){this.drank=0;this.go('recover');this.rt=.2}break;
  // Cinder Quake, with your greatsword
  case 'quake':this.wpn='greatsword';this.vx=0;if(this.t<dt*1.5)this.face2();if(this.t>=.58*k&&!this.slammed){this.slammed=1;SFX.boom();G.addShake(6);this.strike(this.fhb(4,-40,46,40),30);
    for(const d of[-1,1])G.proj.push({x:this.cx-5+d*14,y:this.by-14,w:10,h:14,vx:d*220,vy:0,g:0,dmg:18,life:1.4,friendly:false,kind:'wave',pierce:true,ground:true})}
   if(this.t>.58*k+.7){this.slammed=0;this.go('recover');this.rt=.4}break;
  // Hound's Lunge, with your spear: a dash that bites three times
  case 'hlunge':this.wpn='spear';if(this.t<.42*k){this.vx=0;if(this.t<dt*1.5){this.face2();SFX.rise()}}else if(this.t<.42*k+.32){if(!this.sw){this.sw=1;SFX.dash()}this.vx=this.face*360;const c=Math.floor(this.t/.09);if(c!==this.cyc){this.cyc=c;this.hitDone=false}this.strike(this.fhb(0,-30,40,16),10)}
   else{this.sw=0;this.vx=approach(this.vx,0,1200*dt);if(this.t>.42*k+.7){this.go('recover');this.rt=.3}}break;
  case 'recover':this.noGrav=false;this.vx=approach(this.vx,0,900*dt);if(this.t>this.rt)this.end();break}}
 end(){this.go('walk');this.noGrav=false;this.cool=this.phase>1?rand(.04,.26):rand(.2,.5)}
 onPhase2(){SFX.fire();G.addShake(7);G.ftxt.push({x:this.cx,y:this.y-10,text:'You would take it all? Then take it.',t:0,c:'#ff9a6a'});
  Parts.burst(this.cx,this.y,30,{c:['#ff6a2a','#ffd080','#2a0a10'],sp0:30,sp1:140,l0:.3,l1:.9})}
 draw(t){const b=this,s=this.state,k=b.spd,kn=b.kneel,ph2=b.phase>1&&!kn,S=1.35;
  if((s==='airdash'&&b.sw)||(s==='roll'&&b.t<.36)||(s==='hlunge'&&b.sw)){ctx.save();for(let i=1;i<4;i++){ctx.globalAlpha=.3/i*b.alpha;ctx.fillStyle=i%2?'#2a0a14':'#5a1a14';ctx.beginPath();ctx.ellipse(b.cx-b.face*i*9,b.cy+2,6-i,15-i*2,0,0,7);ctx.fill()}ctx.restore()}
  let a=.9,arc=null,ak=-1;
  if(s==='combo'){const wd=(b.ci?.16:.3)*k;a=b.t<wd?-2.4:1.2;arc=['h1','h2','big1','h2'][b.ci%4];ak=(b.t-wd)/.32}
  else if(s==='heavy'){a=b.t<.6*k?-2.7:1.3;arc='big1';ak=(b.t-.6*k)/.36}else if(s==='riposte'){a=b.t<.16?-2.4:1.1;arc='big2';ak=(b.t-.16)/.32}
  else if(s==='guard')a=1.9;else if(s==='quake')a=b.t<.58*k?-2.8:1.5;else if(s==='hlunge'){a=0;if(b.sw){arc='t';ak=(b.t%.12)/.12}}
  else if(s==='rise'&&b.jumped){a=-2.3+(b.t-.18*k)*16;arc='air';ak=(b.t-.18*k)/.42}else if(s==='airdash'&&b.sw){a=0;arc='t';ak=(b.t-.32)/.22}else if(s==='draught')a=1.3;a=pz(b,'a',a);
  const rolling=s==='roll'&&b.t<.36;
  sprite(this.cx,this.by,120,100,()=>{ctx.save();ctx.translate(b.cx,b.by);ctx.scale(b.face,1);
   if(rolling){ctx.translate(0,-10);ctx.rotate(b.t/.36*Math.PI*2);ctx.translate(0,10)}
   const walk=Math.abs(b.vx)>10&&s==='walk',p=b.anim*9,air=!b.onGround&&!kn;
   const P={k:S,hs:1,bob:kn?5:rolling?6:s==='draught'?4:walk?-Math.abs(Math.sin(p))*1.2:Math.sin(t*2)*.3,lean:kn?.6:rolling?1.1:s==='draught'?.2:walk?.22:.1,
    legF:kn||s==='draught'?[1.3,2.2]:rolling?[2,2.6]:air?[.8,1.4]:walk?[Math.sin(p)*.7,.3+Math.max(0,-Math.cos(p))*.8]:[.35,.35],legB:kn||s==='draught'?[-.3,.1]:rolling?[1.5,2.4]:air?[-.3,1]:walk?[Math.sin(p+3.1)*.7,.3]:[-.4,.3],
    armF:s==='bow'?[1.6,0]:s==='draught'?[1.9,1.7]:s==='hlunge'?[1.57,0]:[a+Math.PI/2,.2],armB:pzA(b,'B',s==='bow'?[1.5,-.1]:s==='draught'?[2.6,1.2]:[.4,.9]),headTilt:kn?.5:s==='draught'?.3:0,
    cape:(n)=>{const sw=Math.sin(t*3)*2-(walk?5:0);blob([n[0]-3,n[1]-1,n[0]+2,n[1],n[0],n[1]+12,n[0]-8+sw,n[1]+20,n[0]-11+sw,n[1]+8],'#1a0a10');
     ctx.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const f=Math.sin(t*9+i*1.7);strand(n[0]-10+i*2.4+sw,n[1]+17+i,Math.PI*.1+f*.2,3+f,1.6,i%2?'#ff4a1a':'#ff8a3a',.2,3)}ctx.globalCompositeOperation='source-over'},
    head:()=>{playerHead(1,SHC);
     // the crown: blackened gold, horned, burning
     R(-3.4,-9.4,7.4,1.4,'#6a4a1a');R(-3.4,-9.4,7.4,.5,'#c8902a');for(let i=0;i<4;i++)poly([-3+i*2.1,-9.3,-2.4+i*2.1,-11.8-(i%3?0:.8),-1.8+i*2.1,-9.3],'#8a6a2a');
     ctx.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const f=Math.sin(t*12+i*2.1);strand(-3+i*1.7,-10.6,Math.PI+f*.25,(ph2?5:3)+f*1.4,1.8,i%2?'#ff5a1a':'#ffb040',f*.3,3)}ctx.globalCompositeOperation='source-over'},
    backItem:hb=>{if(s==='bow')return;ctx.save();ctx.translate(hb[0],hb[1]-1);ctx.scale(S,S);ctx.rotate(.2);poly([-3,-6,4,-6,4,2,.5,6,-3,2],'#120c10');poly([-2.2,-5.2,3.2,-5.2,3.2,1.6,.5,5,-2.2,1.6],'#2a1a20');R(-.2,-3,1.4,4,'#ff4a1a');ctx.restore()},
    frontItem:h=>{ctx.save();ctx.translate(h[0],h[1]);ctx.scale(S,S);if(s==='bow')weaponShape('bow',0,0);else weaponShape(b.wpn,s==='hlunge'?0:a,{sword:13,greatsword:19,spear:24}[b.wpn]);
     if(s==='draught'){ctx.globalCompositeOperation='lighter';circ(0,-2,2.5+Math.sin(t*20)*.5,'#ff6a2a');circ(0,-2,1.2,'#ffd080')}ctx.restore()}};
   const H=humanoid(pzP(b,P),{limb:'#1c1a20',limbDk:'#121016',shin:'#16121a',boot:'#0c0a0c',body:'#201c26',bodyDk:'#14121a',bodyHi:'#ff5a2a',belt:'#2a1418',buckle:'#ff6a2a',fore:'#2a2228',foreDk:'#1c161a',hand:SHC.skin,armUp:'#201c26',armUpDk:'#14121a',scarf:'#3a0a14',scarfDk:'#22060c',
    bracer:'#2a1a20',skirt:'#1a0a10',skirtDk:'#120610',
    chest:k=>{const pu=Math.min(1,.5+Math.sin(t*5)*.2+(ph2?.35:0));ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,110,40,${pu})`;ctx.lineWidth=.3*k;ctx.beginPath();
     ctx.moveTo(.6*k,-10*k);ctx.lineTo(-.6*k,-7.4*k);ctx.lineTo(.9*k,-5.6*k);ctx.lineTo(-.2*k,-2.6*k);ctx.moveTo(-.6*k,-7.4*k);ctx.lineTo(-2.4*k,-6.4*k);ctx.moveTo(.9*k,-5.6*k);ctx.lineTo(2.9*k,-6.6*k);ctx.stroke();
     circ(-.4*k,-7.2*k,.9*k,`rgba(255,150,60,${pu*.6})`);ctx.globalCompositeOperation='source-over'}});
   for(let i=0;i<3;i++){const f=Math.sin(t*3+i*2.1);ctx.globalAlpha=.45;strand(H.neck[0]-2.4+i*1.4,H.neck[1]+2.4,Math.PI+f*.35-.2,4+f*1.2,1.5,'#2a1820',.3,3);ctx.globalAlpha=1}
   ctx.restore()},{flash:this.flash>0,alpha:this.alpha,foot:6,ol:'#1a0408'});
  if(arc&&ak>=0&&ak<=1){ctx.save();ctx.translate(b.cx,b.by);ctx.scale(b.face*S,S);slashFx(arc,ak,true);ctx.restore()}}
 light(){return{x:this.cx,y:this.y,r:70,c:'rgba(255,90,40,.25)'}}
}

// ---------- Aldren, the Dawnblade ----------
// On the broken wall, in the rain, where it began. Phase 1 is a swordsman's fight. At 66% his wings open: blades of light,
// homing orbs, a dive from the air and Dawnbreak. At 33%, a ring of blades and no rest between. At 10% he will not fall: "Not yet!"
// From phase 2, after each Dawnbreak he goes down on one knee for a breath, and you may hold {interact} to lower your sword.
class Aldren extends Boss{
 constructor(id,x,y){super(id,x,y);this.dbT=99;this.helmOff=false;this.dv=0}
 hurtbox(){return this.state==='laststand'||(this.state==='dive'&&this.dv>0&&this.dv<3)?null:super.hurtbox()}
 perilous(s){return s==='dawnbreak'||s==='dive'||s==='ring'||s==='riposte'}
 get lowerOK(){return this.active&&!this.kneel&&!this.heroic&&this.phase>1&&this.state==='spent'}
 strike(hb,dmg,o){super.strike(hb,Math.round(dmg*(this.last?1.2:1)),o)}
 hurt(dmg,dir,o={}){if(!this.active||this.kneel||this.dead)return 'none';
  if(this.state==='stance'&&!o.proj){this.go('riposte');SFX.parry();G.ftxt.push({x:this.cx,y:this.y-8,text:'PARRIED',t:0,c:'#fff0c0'});return 'block'}
  // the last stand always comes: no single blow takes him past 10% before it
  if(!this.last&&this.phase===3){const m=this.stunT>0?1.5:1;if(this.hp-dmg*m<=this.maxHp*.1){const r=super.hurt(Math.max(0,(this.hp-this.maxHp*.1+1)/m),dir,Object.assign({},o,{noStagger:1}));this.lastStand();return r}}
  return super.hurt(dmg,dir,o)}
 lastStand(){this.last=1;this.spd=.6;this.stunT=0;this.noGrav=false;this.dv=0;this.go('laststand');G.slowT=Math.max(G.slowT,.6);G.addShake(12);if(SET.flash)G.white=Math.max(G.white,.7);SFX.roar();SFX.bell();
  G.ftxt.push({x:this.cx,y:this.y-12,text:'Not yet!',t:0,c:'#fff0c0'});Music.phase(4,{hitIn:1.15});G.haz.push({kind:'ring',col:'g',x:this.cx,y:this.cy,r:6,spd:200,max:360,dmg:20,t:0});this.dbT=4}
 ai(dt){const p=G.player,dx=p.cx-this.cx,adx=Math.abs(dx),k=this.spd,b=roomBounds(G.room),fy=floorY();
  if(this.last&&Math.random()<.5)Parts.add(this.cx+rand(-12,12),this.by-rand(0,this.h),{c:pick(['#fff0c0','#ffd080']),vy:-rand(20,60),life:.5,s:1.5});
  switch(this.state){
  case 'idle':case 'walk':this.face2();this.vx=adx>60?this.face*(this.last?118:this.phase>2?104:this.phase>1?90:74):0;this.cool-=dt;this.dbT-=dt;
   if(this.cool<=0){let o=adx<80?['combo','combo','stance','crescent','dash']:['dash','crescent','dash','combo'];
    if(this.phase>1){o.push('blades','orbs','dive');if(adx>100)o.push('blades','orbs')}
    if(this.phase>2)o.push('ring','ring','dash');
    if(this.phase>1&&this.dbT<=0)o=['dawnbreak'];
    this.ci=0;this.go(pick(o));this.vx=0}break;
  // sword-work: three cuts, four with wings, five at the end; the last cut with wings rises
  case 'combo':{const n=3+(this.phase>1?1:0)+(this.last?1:0),wd=(this.ci?.2:.42)*k,up=this.ci===n-1&&this.phase>1;this.vx=approach(this.vx,0,800*dt);
   if(this.t<wd){if(this.t<dt*1.5)this.face2()}else if(this.t<wd+.13){if(!this.sw){this.sw=1;this.hitDone=false;SFX.swing();this.vx=this.face*150}this.strike(up?this.fhb(-6,-66,50,66):this.fhb(-8,-44,60,40),up?24:20)}
   else if(this.t>wd+.24){this.sw=0;this.ci++;if(this.ci>=n){this.go('recover');this.rt=this.phase>2?.3:.55}else this.t=0}break}
  // a dash-slash the length of the wall; with wings it leaves a trail of light that bursts
  case 'dash':if(this.t<.48*k){this.vx=0;if(this.t<dt*1.5){this.face2();SFX.rise()}}
   else if(this.t<.48*k+.3){if(!this.sw){this.sw=1;SFX.dash();this.lx=this.cx}this.vx=this.face*470;this.strike(this.fhb(-4,-42,36,36),24);
    if(this.phase>1&&Math.abs(this.cx-this.lx)>30){this.lx=this.cx;G.haz.push({kind:'pillar',gold:1,x:this.cx-9,y:fy-52,w:18,h:52,warn:.45,act:.22,t:0,dmg:14})}if(this.hitWall)this.t=.48*k+.3}
   else{this.sw=0;this.vx=approach(this.vx,0,1300*dt);if(this.t>.48*k+.75){if(this.phase>2&&Math.random()<.5){this.go('combo');this.face2()}else{this.go('recover');this.rt=.35}}}break;
  // a crescent of light off the blade, along the ground; with wings a second, low one follows
  case 'crescent':this.vx=0;if(this.t<dt*1.5)this.face2();
   if(this.t>.55*k&&!this.thrown){this.thrown=1;SFX.swing();G.proj.push({x:this.cx+this.face*10-7,y:this.by-36,w:14,h:30,vx:this.face*300,vy:0,g:0,dmg:20,life:1.8,friendly:false,kind:'crescent',pierce:true})}
   if(this.phase>1&&this.t>.85*k&&!this.thrown2){this.thrown2=1;SFX.swing();G.proj.push({x:this.cx+this.face*10-7,y:this.by-18,w:14,h:16,vx:this.face*370,vy:0,g:0,dmg:18,life:1.6,friendly:false,kind:'crescent',pierce:true,low:1})}
   if(this.t>1.2*k){this.thrown=this.thrown2=0;this.go('recover');this.rt=.25}break;
  // he reads you: strike his guard and he answers
  case 'stance':this.vx=0;if(this.t>1.2){this.go('recover');this.rt=.15}break;
  case 'riposte':this.vx=0;if(this.t>.16&&this.t<.32){if(!this.sw){this.sw=1;SFX.swing();this.vx=this.face*170}this.strike(this.fhb(-6,-44,62,44),30,{unblock:true})}if(this.t>.8){this.sw=0;this.go('recover');this.rt=.35}break;
  // blades of light hang in a line above you and fall one after another
  case 'blades':this.vx=0;if(this.t<dt*1.5){SFX.magic();const n=this.phase>2?7:5,sp=30,hw=sp*(n-1)/2,x0=clamp(p.cx,b.x+40+hw,b.x+b.w-40-hw),dir=Math.random()<.5?1:-1;
    for(let i=0;i<n;i++){const j=dir>0?i:n-1-i;G.haz.push({kind:'sblade',x:x0+(j-(n-1)/2)*sp-5,y:fy-34,w:10,h:34,warn:.75+i*.16*k,act:.14,t:0,dmg:18})}}
   if(this.t>2){this.go('recover');this.rt=.1}break;
  // orbs of light that follow you: parry one to send it back
  case 'orbs':this.vx=0;if(this.t>.55*k&&!this.thrown){this.thrown=1;SFX.magic();const n=this.phase>2?4:3;
    for(let i=0;i<n;i++){const a=-Math.PI/2+(i-(n-1)/2)*.6;G.proj.push({x:this.cx-4,y:this.y+6,w:8,h:8,vx:Math.cos(a)*150,vy:Math.sin(a)*150,g:0,dmg:16,life:4,friendly:false,kind:'orb',home:true})}}
   if(this.t>1.1){this.thrown=0;this.go('recover');this.rt=.2}break;
  // up into the rain, a mark on the stones that follows you, then down like a falling star
  case 'dive':if(!this.dv){this.dv=1;this.noGrav=true;this.vy=-560;this.vx=0;this.onGround=false;SFX.rise()}
   if(this.dv===1){if(this.y<=fy-170||this.t>.45){this.vy=0;this.dv=2;this.d0=this.t;this.mx=p.cx}}
   else if(this.dv===2){this.vy=0;this.mx=lerp(this.mx,p.cx,Math.min(1,dt*6));this.x=lerp(this.x,this.mx-this.w/2,Math.min(1,dt*5));if(this.t>this.d0+.8*k){this.dv=3;this.vy=780;this.hitDone=false;SFX.dash()}}
   else if(this.dv===3){this.vy=780;this.strike(this,28,{unblock:true});if(this.onGround||this.t>this.d0+2.5){this.dv=4;this.noGrav=false;this.d0=this.t;SFX.boom();G.addShake(9);
     for(const d of[-1,1])G.proj.push({x:this.cx-5+d*14,y:this.by-16,w:10,h:16,vx:d*230,vy:0,g:0,dmg:16,life:1.6,friendly:false,kind:'wave',gold:1,pierce:true,ground:true});
     Parts.burst(this.cx,this.by,24,{c:['#fff0c0','#ffd080'],sp0:40,sp1:160,a0:Math.PI,a1:Math.PI*2,g:300})}}
   else if(this.t>this.d0+.6){this.dv=0;this.go('recover');this.rt=.35}break;
  // Dawnbreak: the light gathers, the whole wall goes white, and a ring of it bursts out. Then he is spent for a breath.
  case 'dawnbreak':this.vx=0;if(this.t<dt*1.5){SFX.rise();G.peril(this);G.ftxt.push({x:this.cx,y:this.y-12,text:'Dawn breaks!',t:0,c:'#fff0c0'})}
   if(this.t<1.3*k){if(Math.random()<.8){const a=rand(0,7),r=rand(40,90);Parts.add(this.cx+Math.cos(a)*r,this.cy-10+Math.sin(a)*r,{c:pick(['#fff0c0','#ffd080']),vx:-Math.cos(a)*r*2,vy:-Math.sin(a)*r*2,life:.45,s:1.5})}}
   else if(!this.broke){this.broke=1;SFX.boom();SFX.bell();G.addShake(12);G.white=Math.max(G.white,SET.flash?1:.4);
    G.haz.push({kind:'ring',col:'g',x:this.cx,y:this.cy-6,r:6,spd:240,max:460,dmg:26,t:0});if(this.phase>2)G.haz.push({kind:'ring',col:'g',x:this.cx,y:this.cy-6,r:6,spd:170,max:460,dmg:26,t:-.45})}
   else if(this.t>1.3*k+.9){this.broke=0;this.go('spent');this.lowerT=0}break;
  // spent: on one knee, breathing. An opening. Or a chance to stop.
  case 'spent':this.vx=0;if(Input.held.interact&&this.phase>1&&!G.player.dead){this.lowerT=(this.lowerT||0)+dt;if(this.lowerT>1.1){this.lowerT=0;G.lowerSword&&G.lowerSword(this);break}}else this.lowerT=Math.max(0,(this.lowerT||0)-dt*2);
   if(this.t>(this.last?1.8:3.2)){this.lowerT=0;this.dbT=this.last?7:this.phase>2?9:11;this.go('recover');this.rt=.1}break;
  // a ring of blades around you, that close all at once
  case 'ring':this.vx=0;if(this.t<dt*1.5){SFX.magic();const n=8;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,r=84;
     G.proj.push({x:p.cx+Math.cos(a)*r-4,y:p.cy+Math.sin(a)*r-4,w:8,h:8,vx:-Math.cos(a)*360,vy:-Math.sin(a)*360,g:0,dmg:18,life:.6,friendly:false,kind:'sblade',pierce:true,wait:.85*k})}}
   if(this.t>1.3){this.go('recover');this.rt=.2}break;
  case 'laststand':this.vx=0;if(this.t>1.6){this.go('recover');this.rt=.05}break;
  case 'recover':this.vx=approach(this.vx,0,800*dt);if(this.t>this.rt)this.end();break}}
 end(){this.go('walk');this.noGrav=false;this.cool=this.last?rand(0,.14):this.phase>2?rand(.04,.24):this.phase>1?rand(.1,.34):rand(.3,.6)}
 onPhase2(){SFX.bell();G.addShake(8);if(SET.flash)G.white=Math.max(G.white,.6);this.dbT=0;Music.wait(3);   /* Dawnbreak comes as soon as he is free: the silence waits for it */
 G.ftxt.push({x:this.cx,y:this.y-12,text:'Then I won\'t hold back. I never could, with you.',t:0,c:'#fff0c0'});
  Parts.burst(this.cx,this.cy-10,40,{c:['#fff0c0','#ffd080','#ffffff'],sp0:40,sp1:180,l0:.4,l1:1})}
 onPhase3(){SFX.bell();this.dbT=Math.min(this.dbT,3);G.ftxt.push({x:this.cx,y:this.y-12,text:'I buried you once. Don\'t make me do it twice.',t:0,c:'#fff0c0'})}
 draw(t){const b=this,s=this.state,k=b.spd,kn=b.kneel,ph2=b.phase>1&&!kn&&b.active||s==='held';
  // the mark on the stones under a dive
  if(s==='dive'&&b.dv===2){const fy=floorY(),q=(b.t-b.d0)/(.8*k);ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle=`rgba(255,230,160,${.25+q*.5})`;ctx.beginPath();ctx.ellipse(b.mx,fy-1,22-q*10,3,0,0,7);ctx.fill();
   R(b.mx-1,fy-220,2,220,`rgba(255,240,200,${.15+q*.3})`);ctx.restore()}
  // the wings: light, not feathers
  if(ph2&&b.alpha>.3){ctx.save();ctx.translate(b.cx,b.y+12);ctx.globalCompositeOperation='lighter';const fl=Math.sin(t*(b.last?7:4))*.18,sp=s==='dawnbreak'?1.25:1;
   for(const d of[-1,1])for(let i=0;i<6;i++){const an=-Math.PI/2+d*(.5+i*.2+fl),L=(28+i*5)*sp;ctx.strokeStyle=`rgba(255,${230-i*8},${170-i*12},${.55-i*.06})`;ctx.lineWidth=3-i*.3;ctx.beginPath();ctx.moveTo(-b.face*2,0);
    ctx.quadraticCurveTo(Math.cos(an-d*.4)*L*.6-b.face*2,Math.sin(an-d*.4)*L*.6,Math.cos(an)*L-b.face*2,Math.sin(an)*L);ctx.stroke()}
   if(b.last){circ(0,8,30+Math.sin(t*9)*3,'rgba(255,220,150,.08)')}ctx.restore()}
  const spent=s==='spent'||s==='lower';
  sprite(this.cx,this.by,210,150,()=>{ctx.save();ctx.translate(b.cx,b.by);ctx.scale(b.face,1);
   const walk=Math.abs(b.vx)>10&&s==='walk',p=b.anim*6.5,air=!b.onGround&&!kn;let a=.6;
   if(s==='combo'){const wd=(b.ci?.2:.42)*k,n=3+(b.phase>1?1:0)+(b.last?1:0),up=b.ci===n-1&&b.phase>1;a=b.t<wd?(up?1.6:b.ci%2?1.8:-2.3):(up?-2.4:b.ci%2?-1:1.4)}
   else if(s==='dash')a=b.t<.48*k?-2.6:.2;else if(s==='crescent')a=b.t<.55*k?-2.7:1.5;else if(s==='stance')a=1.9;else if(s==='riposte')a=b.t<.16?-2.4:1.1;
   else if(s==='blades'||s==='orbs'||s==='ring')a=-2.9;else if(s==='strike')a=.9;else if(s==='dive')a=b.dv===3?.2:-2.9;else if(s==='dawnbreak')a=-3;else if(spent)a=1.55;else if(s==='laststand')a=-2.6;else if(s==='held')a=-1.75;a=pz(b,'a',a);
   const P={k:1.85,hs:1.25,bob:kn?7:spent?6:walk?-Math.abs(Math.sin(p))*1:Math.sin(t*1.4)*.4,lean:kn?.6:spent?.35:s==='dash'&&b.sw?.45:s==='dawnbreak'?-.1:.1,
    legF:kn||spent?[1.5,2.6]:air?[.8,1.5]:walk?[Math.sin(p)*.55,.3+Math.max(0,-Math.cos(p))*.6]:[.35,.3],legB:kn||spent?[-.2,.2]:air?[-.3,1.1]:walk?[Math.sin(p+3.1)*.55,.3]:[-.4,.3],
    armF:s==='held'?[2.9,.5]:spent?[.75,.45]:s==='strike'?[1.25,.15]:[a+Math.PI/2,.15],armB:pzA(b,'B',s==='dawnbreak'||s==='orbs'||s==='held'?[2.7,.3]:spent?[.6,1.6]:[.35,1.1]),headTilt:kn?.5:spent?.35:s==='dawnbreak'?-.4:0,
    cape:(n)=>{const sw=Math.sin(t*2.6)*2.4-(walk?5:0);blob([n[0]-5,n[1]-2,n[0]+3,n[1],n[0]+1,n[1]+24,n[0]-12+sw,n[1]+34,n[0]-18+sw,n[1]+14],'#e8e4d8');blob([n[0]-5,n[1]-2,n[0]-1,n[1],n[0]-3,n[1]+24,n[0]-12+sw,n[1]+34,n[0]-18+sw,n[1]+14],'#b8b2a4');
     for(let i=0;i<4;i++)strand(n[0]-16+i*3+sw,n[1]+29+i,-.6+Math.sin(t*3+i)*.14,5-i*.5,3.4,i%2?'#b8b2a4':'#e8e4d8',.2,4)},
    collar:(n)=>{blob([n[0]-6,n[1]+1,n[0]-2,n[1]-3,n[0]+5,n[1]-2,n[0]+6,n[1]+2.4,n[0],n[1]+4.6],'#e8c860');ctx.strokeStyle='#fff0c0';ctx.lineWidth=.6;ctx.beginPath();ctx.arc(n[0],n[1]+1,5.6,3.5,5.9);ctx.stroke()},
    head:()=>{if(b.helmOff){npcFace('#d8b8a0','#a88870');blob([-3.8,-2.4,-4.4,-6.8,-1.4,-8.8,2.6,-8.6,4.2,-6.4,2,-6.8,-1.2,-6.2,-2.6,-2.6],'#5a3a22');R(-3.4,-8.6,6,1,'#6a4a2a');
      R(3,-6.4,.4,3,'#b88878');for(let i=0;i<5;i++)R(.6+i*.7,-1.6,.4,.5,'#7a5a42');return}
     blob([-4,.6,-4.6,-6.4,-1.2,-9.6,3.4,-9,5.2,-5,4.8,.6],'#e8c860');blob([-4,.6,-4.6,-6.4,-1.8,-9.2,-.8,.6],'#b8902a');R(1.4,-5.6,3.8,1.1,'#2a1e0e');R(3,-6.2,1,4.6,'#2a1e0e');for(const [x,y] of[[-3.6,-5.4],[-3.4,-2],[-1.6,-8.4],[4.4,-1]])circ(x,y,.42,'#fff0c0');
     ctx.strokeStyle='#b8902a';ctx.lineWidth=.3;ctx.beginPath();ctx.moveTo(-2.4,-8);ctx.quadraticCurveTo(-3.6,-4,-2,-.4);ctx.stroke();for(let i=0;i<3;i++)circ(-.2+i*.7,-2+i*.5,.28,'#2a1e0e');
     glow(3.2,-5,1.2,ph2?.9:.4,'255,240,200');
     // the sun crest
     for(let i=0;i<7;i++){const an=-Math.PI/2+(i-3)*.32;poly([.4,-9,.4+Math.cos(an-.08)*5,-9+Math.sin(an-.08)*5,.4+Math.cos(an)*(i%2?4:7),-9+Math.sin(an)*(i%2?4:7),.4+Math.cos(an+.08)*5,-9+Math.sin(an+.08)*5],i%2?'#fff0c0':'#e8c860')}},
    frontItem:h=>{ctx.save();ctx.translate(h[0],h[1]);ctx.rotate(a);R(-5,-1.3,6,2.6,'#5a3a1a');for(let i=0;i<3;i++)R(-4.4+i*1.8,-1.3,.5,2.6,'#3a2410');circ(-5.6,0,1.6,'#e8c860');circ(-5.6,0,.7,'#fff0c0');R(.4,-4.6,2.2,9.2,'#e8c860');circ(1.5,-4.8,.8,'#fff0c0');circ(1.5,4.8,.8,'#fff0c0');
     poly([2.6,-1.8,40,-1.4,45,0,40,1.4,2.6,1.8],'#f4f0e4');R(2.6,-1.6,38,.7,'#ffffff');R(3.4,-.25,28,.5,'#c8c4b4');
     if(ph2||s==='dash'||s==='crescent'){ctx.globalCompositeOperation='lighter';R(2,-3,42,6,'rgba(255,230,160,.22)');R(2,-1,42,2,'rgba(255,245,210,.5)');ctx.globalCompositeOperation='source-over'}ctx.restore()}};
   const H=humanoid(pzP(b,P),{limb:'#c8ab62',limbDk:'#977a3c',body:'#e4cd8a',bodyDk:'#b89c58',bodyHi:'#fffaf0',tabard:'#f4f0e6',belt:'#6a4a22',buckle:'#fff0c0',pauldron:'#f0dc96',hand:'#d4b46a',fore:'#e4cd8a',shin:'#dcc27c',boot:'#8a7040',
    trim:'#fff0c0',skirt:'#e4cd8a',skirtDk:'#977a3c',knee:'#f0dc96',bracer:'#b89c58',folds:false,
    chest:k=>{ctx.strokeStyle='#fff6d8';ctx.lineWidth=.4*k;ctx.beginPath();ctx.moveTo(3*k,-10*k);ctx.quadraticCurveTo(3.9*k,-6*k,2.9*k,-2.4*k);ctx.stroke();
     ctx.strokeStyle='#977a3c';ctx.lineWidth=.35*k;for(let i=0;i<2;i++){ctx.beginPath();ctx.moveTo(-3.6*k,(-3.6+i*1.4)*k);ctx.lineTo(3.8*k,(-3.9+i*1.4)*k);ctx.stroke()}
     for(let i=0;i<3;i++)circ(3.3*k,(-8.6+i*2.2)*k,.3*k,'#fff0c0');ctx.strokeStyle='#c8a040';ctx.lineWidth=.2*k;ctx.beginPath();ctx.arc(-2.6*k,-9*k,1.4*k,0,1.6);ctx.arc(-2.6*k,-6.6*k,1*k,4.7,6.2);ctx.stroke()}});
   {const x=H.hip[0]-1.8*P.k,y=H.hip[1]-.6,sw=Math.sin(t*2.6)*.12-(walk?.25:0);strand(x,y,sw,4.6,.5,'#6a4a22',0,2);circ(x+Math.sin(sw)*4.8,y+Math.cos(sw)*4.8,1.1,'#8a6a3a');R(x+Math.sin(sw)*4.8-1,y+Math.cos(sw)*4.8-.2,2,.4,'#4a3018')}
   // the rising sun on the surcoat
   ctx.save();ctx.translate(H.hip[0],H.hip[1]);ctx.rotate(P.lean);circ(.4*P.k,-5.4*P.k,1.6*P.k,'#e8c860');for(let i=0;i<5;i++){const an=-Math.PI+i*Math.PI/4;R(.4*P.k+Math.cos(an)*2.6*P.k-.4,-5.4*P.k+Math.sin(an)*2.6*P.k-.4,.8,.8,'#e8c860')}ctx.restore();
   for(let i=0;i<2;i++)strand(H.hip[0]+(i?1.6:-.4)*P.k,H.hip[1]+.4,(i?.06:-.25)-P.lean*.5+Math.sin(t*3+i*2)*.08-(walk?.25:0),15,4.6,i?'#f0ece0':'#c8c2b4',.1,4);
   ctx.restore()},{flash:this.flash>0,alpha:this.alpha,foot:8});
  if(s==='dash'&&b.sw){ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(255,235,180,.35)';ctx.fillRect(Math.min(b.lx,b.cx)-6,b.by-34,Math.abs(b.cx-b.lx)+12,6);ctx.restore()}}
 light(){return{x:this.cx,y:this.cy-6,r:this.phase>1?150:100,c:this.last?'rgba(255,230,170,.4)':'rgba(255,220,150,.3)'}}
}

function makeBoss(id,x,y){return new({brann:Brann,sallow:Sallow,ossian:Ossian,gnasher:Gnasher,captain:Captain,morrow:Morrow,matron:Matron,elda:Elda,twins:Twins,gullet:Gullet,kerrin:Kerrin,stag:Stag,isolde:Isolde,hroth:Hroth,sentinel:Sentinel,corvin:Corvin,shadow:Shadow,aldren:Aldren}[id])(id,x,y)}
