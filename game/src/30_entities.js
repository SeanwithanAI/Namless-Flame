// ================= PLAYER =================
const RUN=128,JUMPV=420,DJV=380,G_UP=1500,G_DOWN=2100,G_CUT=3200;
const SWIM=100,SWIM_DASH=270,GRAPPLE_R=150,GRAPPLE_V=460;
const WALL_SLIDE=55,WALL_JUMP_X=125,WALL_JUMP_LOCK=.08; // wall climb: slide speed, wall-jump push and how long it ignores steering // swimming speed and burst; grapple reach and pull speed
// Combat feel (seconds). Attack wind-ups stay committed; recovery, rolls and light hit-stun can be cancelled.
const ROLL_T=0.30,ROLL_V=250,ROLL_IF=0.23,ROLL_IF_H1=0.28, // roll length, speed, i-frame end (base / Light Step)
 ROLL_ATK=0.16,ROLL_ACT=0.20,  // roll can turn into an attack / a roll, block or jump after this
 ATK_BLOCK=0.2,ATK_JUMP=0.25,   // fraction of an attack's recovery before block / jump can cancel it
 HURT_ESC=0.14,                 // roll or dash out of a light hit after this
 ST_DELAY=0.42;                 // stamina starts refilling this long after spending it
const WEAPONS={
 sword:{name:'Rusted Longsword',skill:'Ember Rise',snd:'swing',
  combo:[{w:.05,a:.08,r:.17,d:16,st:11,hb:[0,-27,32,26],lg:95,arc:'h'},{w:.05,a:.08,r:.17,d:16,st:11,hb:[0,-27,32,26],lg:95,arc:'h2'},{w:.09,a:.1,r:.26,d:27,st:15,hb:[2,-21,36,14],lg:200,arc:'t'}],
  air:{w:.04,a:.12,r:.12,d:16,st:9,hb:[-14,-35,42,40],lg:0,arc:'air'},
  heavy:{w:.3,a:.1,r:.3,d:38,st:22,hb:[-2,-36,42,38],lg:150,arc:'big',brk:1,heavy:1},plunge:{d:30,st:16},
  rise:{w:.06,a:.11,r:.22,d:20,st:12,hb:[-6,-58,36,58],lg:50,arc:'rise'}},
 greatsword:{name:'Tollbreaker',skill:'Cinder Quake',snd:'heavy',
  combo:[{w:.22,a:.12,r:.32,d:46,st:23,hb:[-2,-40,46,42],lg:70,arc:'big',brk:1},{w:.2,a:.12,r:.38,d:56,st:25,hb:[-2,-40,48,42],lg:80,arc:'big2',brk:1}],
  air:{w:.13,a:.15,r:.22,d:42,st:19,hb:[-14,-38,50,44],lg:0,arc:'air',brk:1},
  heavy:{w:.48,a:.12,r:.42,d:88,st:34,hb:[-4,-44,56,46],lg:110,arc:'big',brk:1,heavy:1,quake:1},plunge:{d:52,st:22}},
 spear:{name:'Houndfang',skill:"Hound's Lunge",snd:'thrust',
  combo:[{w:.07,a:.08,r:.15,d:18,st:10,hb:[4,-20,50,10],lg:60,arc:'t'},{w:.07,a:.08,r:.15,d:19,st:10,hb:[4,-20,50,10],lg:60,arc:'t'},{w:.1,a:.12,r:.26,d:31,st:14,hb:[4,-22,58,14],lg:220,arc:'t'}],
  air:{w:.05,a:.11,r:.13,d:20,st:9,hb:[2,-21,48,14],lg:0,arc:'t'},
  heavy:{w:.34,a:.12,r:.3,d:42,st:20,hb:[4,-23,68,16],lg:290,arc:'t',brk:1,heavy:1},plunge:{d:32,st:16}},
 // Twin daggers: very fast, every cut lands twice (twin), little stamina, short reach. Heavy dashes through a foe.
 daggers:{name:'Saltfangs',skill:'Undertow',snd:'swing',
  combo:[{w:.03,a:.07,r:.11,d:6,st:6,hb:[0,-25,27,21],lg:70,arc:'d',twin:1},{w:.03,a:.07,r:.11,d:6,st:6,hb:[0,-25,27,21],lg:70,arc:'d2',twin:1},{w:.03,a:.07,r:.11,d:7,st:6,hb:[0,-25,27,21],lg:70,arc:'d',twin:1},
   {w:.07,a:.1,r:.22,d:11,st:9,hb:[0,-27,33,24],lg:180,arc:'x',twin:1}],
  air:{w:.03,a:.14,r:.12,d:9,st:7,hb:[-14,-34,40,38],lg:0,arc:'air',twin:1},
  heavy:{w:.16,a:.14,r:.26,d:30,st:18,hb:[-6,-25,44,22],lg:330,arc:'x',brk:1,heavy:1,twin:1},plunge:{d:24,st:14},
  rise:{w:.04,a:.1,r:.18,d:9,st:7,hb:[-6,-54,32,54],lg:40,arc:'rise',twin:1}},
 // Scythe: wide sweeps that also catch what is behind you; the third cut is a full turn.
 scythe:{name:'Rimereaper',skill:'Grave Wind',snd:'swing',
  combo:[{w:.12,a:.12,r:.26,d:24,st:15,hb:[-26,-36,76,36],lg:60,arc:'sc'},{w:.12,a:.12,r:.26,d:26,st:15,hb:[-26,-40,76,40],lg:60,arc:'sc2'},{w:.16,a:.2,r:.34,d:34,st:19,hb:[-48,-42,96,42],lg:30,arc:'spin'}],
  air:{w:.06,a:.16,r:.16,d:22,st:12,hb:[-34,-42,68,48],lg:0,arc:'spin'},
  heavy:{w:.36,a:.14,r:.36,d:58,st:26,hb:[-10,-64,78,64],lg:90,arc:'reap',brk:1,heavy:1},plunge:{d:40,st:18},
  rise:{w:.08,a:.12,r:.24,d:24,st:14,hb:[-12,-64,50,64],lg:40,arc:'rise'}},
 // Gauntlets: a five-blow chain ending in an uppercut, a charged blast that breaks guards, and a plunge that shakes the ground.
 fists:{name:'Forgehands',skill:'Ember Burst',snd:'swing',
  combo:[{w:.03,a:.06,r:.1,d:8,st:5,hb:[2,-23,23,15],lg:50,arc:'p'},{w:.03,a:.06,r:.1,d:8,st:5,hb:[2,-23,23,15],lg:50,arc:'p2'},{w:.03,a:.06,r:.1,d:9,st:5,hb:[2,-23,23,15],lg:50,arc:'p'},
   {w:.04,a:.06,r:.12,d:9,st:6,hb:[2,-23,23,15],lg:50,arc:'p2'},{w:.08,a:.1,r:.24,d:20,st:10,hb:[0,-44,27,44],lg:60,arc:'upper'}],
  air:{w:.03,a:.1,r:.1,d:12,st:7,hb:[0,-29,27,25],lg:0,arc:'p'},
  heavy:{w:.32,a:.1,r:.3,d:54,st:22,hb:[0,-27,36,23],lg:240,arc:'blast',brk:1,heavy:1,boom:1},plunge:{d:34,st:16,quake:1},
  rise:{w:.06,a:.1,r:.2,d:14,st:8,hb:[-4,-50,28,50],lg:30,arc:'upper'}}
};
// Armour (v0.10): protection against how you move. Light keeps rolls quick (and some lengthen the i-frames); medium
// rolls a little shorter and costs more stamina; heavy rolls short, runs and recovers stamina slower, but you are
// barely moved or stunned by hits. def is the share of damage taken away.
const ARMOUR={tunic:{name:"Traveller's Tunic",w:0,def:0},ashcloth:{name:'Ashcloth Wraps',w:0,def:.06,iframe:.03},oilskin:{name:'Saltmere Oilskin',w:0,def:.09,swim:1.2},
 brigandine:{name:'Dawnguard Brigandine',w:1,def:.15},penitent:{name:"Penitent's Mail",w:1,def:.16,cold:.6},bellward:{name:'Bellwarden Plate',w:2,def:.25},loyalist:{name:'Loyalist Plate',w:2,def:.28}};
const WEIGHT=[{name:'Light',roll:1,rollSt:0,run:1,regen:1,stag:1,kb:1},{name:'Medium',roll:.92,rollSt:3,run:.98,regen:.94,stag:.8,kb:.8},{name:'Heavy',roll:.8,rollSt:6,run:.92,regen:.86,stag:.6,kb:.55}];
const armour=()=>ARMOUR[(G.save&&G.save.armour)||'tunic']||ARMOUR.tunic,weight=()=>WEIGHT[armour().w];
const WEAPON_LEN={sword:13,greatsword:19,spear:24,daggers:7,scythe:24,fists:0};
const T=id=>!!(G.save&&G.save.talents[id]);
// ---------- Progression (v0.7) ----------
// A stat gives full value for its first 10 points, less up to 20, and a little after, so levels always help but never run away.
function softStat(n,a,b,c){return Math.min(n,10)*a+Math.max(0,Math.min(n,20)-10)*b+Math.max(0,n-20)*c}
const vitHP=n=>softStat(n,12,8,4),endSt=n=>softStat(n,8,5,2),mightDmg=n=>softStat(n,.08,.05,.02);
// Weapon reinforcement with Cinder Ore at a shrine: +6% damage per level, up to +6. Level n costs n ore and 150*n Ash.
const WLV_DMG=.06,WLV_MAX=6,wlv=(s,w)=>(s.wlv&&s.wlv[w])||0;
// Sound tells, played when an enemy starts a move (only if it is within about a screen of the player).
const CUES={'penitent:windup':()=>SFX.clank(),'wolf:windup':()=>SFX.snarl(),'wolf:snapW':()=>SFX.snarl(),'wraith:volley':()=>SFX.whine(),'wraith:diveW':()=>SFX.hiss(),'pathfinder:aim':()=>SFX.creak(),'pathfinder:windup':()=>SFX.groan(),'deckhand:windup':()=>SFX.groan(),'deckhand:chopW':()=>SFX.hiss(),'acolyte:sing':()=>SFX.lullaby(),'lamprey:lungeW':()=>SFX.hiss(),'sentry:windup':()=>SFX.clank(),'sentry:bashW':()=>SFX.stamp(),'dawnguard:windup':()=>SFX.clank(),'dawnguard:lungeW':()=>SFX.groan(),'warden:aim':()=>SFX.creak(),'warden:kickW':()=>SFX.clank(),'wisp:flare':()=>SFX.whine(),'husk:windup':e=>e.step?SFX.heavy():SFX.groan(),'husk:lungeW':()=>SFX.hiss(),'hound:windup':()=>SFX.snarl(),'hound:snapW':()=>SFX.snarl(),
 'archer:windup':()=>SFX.creak(),'archer:volleyW':()=>SFX.creak(true),'crow:windup':()=>SFX.caw(),'knight:windup':()=>SFX.clank(),'knight:sweepW':()=>SFX.rise(),'knight:chargeW':()=>SFX.stamp(),'paladin:slamW':()=>SFX.rise(),'paladin:bashW':()=>SFX.stamp()};
class Player{
 constructor(x,y){Object.assign(this,{x:x-5,y:y-24,w:10,h:24,vx:0,vy:0,face:1,onGround:false,state:'normal',t:0,isPlayer:true,soul:0,stCd:0,inv:0,coyote:0,jumps:0,airDash:true,
  dropT:0,anim:0,atk:null,step:0,queued:false,hitSet:new Set(),flash:0,dead:false,deadT:0,safe:null,jumping:false,airAtk:false,inVeil:false,hpGhost:0,runPh:0,squash:0,
  blockT:0,parryFx:0,ripT:0,pdT:0,atkBonus:1,hurtDur:.28});
  this.hp=this.maxHp();this.st=this.maxSt();this.hpGhost=this.hp;this._px=this.x;this._py=this.y}
 maxHp(){const s=G.save;return Math.round((100+vitHP(s.vit)+s.bonusHp)*(T('o3')?1.15:1))}
 maxSt(){const s=G.save;return Math.round(80+endSt(s.end)+s.bonusSt)}
 dmgMul(){const s=G.save;return(1+mightDmg(s.might)+(s.bonusDmg||0))*(s.bought.whet?1.12:1)*(s.bought.whet2?1.08:1)*(1+WLV_DMG*wlv(s,s.weapon))*(this.rallyT>0?1.3:1)}
 get cx(){return this.x+this.w/2} get by(){return this.y+this.h} get cy(){return this.y+this.h/2}
 shadow(){return this.state==='dash'||(this.state==='roll'&&G.save.hasDash)||this.inVeil}
 rollIF(){return this.state==='roll'&&this.t>0.02&&this.t<(T('h1')?ROLL_IF_H1:ROLL_IF)+(armour().iframe||0)}
 isInv(){return (this.state==='art'&&this.artInv)||this.state==='spiked'||this.inv>0||this.rollIF()||this.state==='dash'||(this.state==='swimdash'&&this.t<.18)||(this.state==='skill'&&this.skillInv)}
 canAct(){return this.st>0}
 useSt(n){this.st-=n;this.stCd=ST_DELAY}
 update(dt){const I=Input,s=G.save;this.anim+=dt;this.t+=dt;
  for(const k of['inv','flash','dropT','parryFx','ripT','pdT','nsT','wallT','wjT'])if(this[k]>0)this[k]-=dt;
  this.artTick(dt);
  this.squash=approach(this.squash,0,dt*2.2);
  this.hpGhost=this.hpGhost>this.hp?Math.max(this.hp,this.hpGhost-dt*40):this.hp;
  if(this.dead){this.deadT+=dt;this.vx*=0.9;this.vy=Math.min(this.vy+G_DOWN*dt,MAXFALL);moveEntity(this,dt);return}
  if(this.stCd>0)this.stCd-=dt;else if(this.state!=='roll'&&this.state!=='dash')this.st=Math.min(this.maxSt(),this.st+(this.state==='normal'?70:this.state==='block'?22:32)*(T('h3')?1.25:1)*(this.rallyT>0?1.4:1)*weight().regen*dt);
  this.inVeil=overlapsTile(this,'V',1);
  this.cold=G.room&&G.room.cold&&!s.hasShield&&!this.dead&&overlapsTile(this,'Z',2);
  if(this.cold){this.coldT=(this.coldT||0)+dt;this.stCd=Math.max(this.stCd,.1);if(this.coldT>.6){this.hp-=7*dt*SET.dmgTaken/100*(1-(armour().cold||0));if(this.hp<=0){this.hp=0;this.die();return}}if(Math.random()<dt*20)Parts.add(this.cx+rand(-8,8),this.y+rand(0,20),{c:'#e8f4ff',vx:rand(-60,-20),vy:rand(-10,10),life:.4,s:1});if(!s.flags.coldTip){s.flags.coldTip=1;showTip('cold')}}else this.coldT=0;
  // water: without Dive you float and can't go under; with it you swim freely
  const wasW=this.inWater;this.inWater=isWater(this.cx,this.cy);this.headUnder=isWater(this.cx,this.y+3);this.swim=this.inWater&&s.hasDive;
  if(this.inWater!==!!wasW&&Math.abs(this.vy)>60){SFX.splash();Parts.burst(this.cx,this.inWater?this.cy:this.by,10,{c:['#cfe6ee','#7aa6b8','#ffffff'],sp0:30,sp1:110,a0:Math.PI,a1:Math.PI*2,g:400,l0:.3,l1:.6})}
  if(this.inWater){this.airAtk=false;this.airDash=true;this.jumps=0;
   if(!s.hasDive){if(this.headUnder){this.underT=(this.underT||0)+dt;this.vy=approach(this.vy,-170,2200*dt);
     if(this.underT>1.1){this.underT=0;G.respawnSafe();showTip('deep');return}}else{this.underT=0;this.coyote=0.1;if(this.vy>0)this.vy=approach(this.vy,0,3000*dt)}
    this.vx=clamp(this.vx,-RUN*.6,RUN*.6)}}else this.underT=0;
  const mx=(I.held.right?1:0)-(I.held.left?1:0);
  if(this.onGround){this.coyote=0.1;this.jumps=0;this.airDash=true;this.airAtk=false}else if(this.coyote>0)this.coyote-=dt;
  const st=this.state;
  if(st==='normal'){if(this.swim)this.swimUpd(dt,mx);else this.normal(dt,mx)}
  else if(st==='grapple')this.grappleUpd(dt);
  else if(st==='swimdash'){this.vx=this.sdx*SWIM_DASH*(1-this.t*2);this.vy=this.sdy*SWIM_DASH*(1-this.t*2);if(Math.random()<.6)Parts.add(this.cx,this.cy,{c:'#cfe6ee',life:.4,s:1.5,vy:-20});if(this.t>=0.3||!this.swim)this.state='normal'}
  else if(st==='block')this.blockUpd(dt,mx);
  else if(st==='attack')this.attackUpd(dt,mx);
  else if(st==='roll'){const k=this.t/ROLL_T;this.vx=this.face*ROLL_V*weight().roll*(1-k*k*.6);if(Math.random()<.5)Parts.add(this.cx-this.face*4,this.by,{c:'#6a5a4a',life:.3,vy:-12,vx:-this.face*30});
   if(this.t>=ROLL_T){this.state='normal';const mx=(I.held.right?1:0)-(I.held.left?1:0);if(mx&&mx!==this.face){this.face=mx;this.vx=mx*RUN*.5}else this.vx=this.face*RUN*.7}   /* holding the other way: come out of the roll already turned */
   else if(this.t>ROLL_ATK&&(Input.buf.attack>0||Input.buf.heavy>0)&&this.canAct()){const mx=(I.held.right?1:0)-(I.held.left?1:0);if(mx)this.face=mx;   /* a roll cancels into a hit facing the way you hold */
    if(Input.buf.attack>0){I.take('attack');this.startAttack(false)}else{I.take('heavy');this.startHeavy()}}
   else if(this.t>ROLL_ACT&&this.onGround){if(Input.buf.dodge>0&&this.canAct()){I.take('dodge');this.startRoll()}else if(Input.buf.block>0){I.take('block');this.toBlock()}else if(Input.buf.jump>0)this.state='normal'}}
  else if(st==='dash'){this.vx=this.face*430;this.vy=0;Parts.add(this.cx,this.cy+rand(-8,8),{c:pick(['#6a2a8a','#2a0e3a','#b070ff']),life:.3,s:2,vx:-this.face*30});
   if(this.t>=0.17){this.state='normal';this.vx=this.face*RUN}}
  else if(st==='heal'){this.vx=approach(this.vx,0,1200*dt);if(!this.healed&&this.t>=0.4){this.healed=true;s.flasks--;this.hp=Math.min(this.maxHp(),Math.round(this.hp+this.maxHp()*(T('c3')?0.56:0.45)*(1+.08*(s.flaskPow||0))));SFX.heal();
    Parts.burst(this.cx,this.cy,22,{c:['#ffd080','#ff9a4a','#fff0c0'],sp0:10,sp1:50,l0:.4,l1:.9,g:-60,s:1.5})}
   if(this.t>=0.7)this.state='normal';else if(this.healed&&this.t>=0.5)this.cancelInto()}
  // caught on spikes: hold still while the screen goes dark, then back to the last safe ground
  else if(st==='spiked'){this.vx=0;this.vy=0;G.fade=Math.max(G.fade,Math.min(1,this.t/.8));if(this.t>=1.2){G.respawnSafe();G.fadeSpd=1.4}}
  else if(st==='hurt'){this.vx=approach(this.vx,0,320*dt);if(this.t>=this.hurtDur)this.state='normal';else if(this.hurtDur<0.5&&this.t>=HURT_ESC)this.cancelInto(true)}
  else if(st==='skill')this.skillUpd(dt);
  else if(st==='art')this.artUpd(dt);
  else if(st==='plunge'){this.vx=approach(this.vx,0,900*dt);this.vy=Math.max(this.vy,420);const P=WEAPONS[s.weapon].plunge;this.doHits({},{x:this.cx-9,y:this.by-10,w:18,h:16},P.d*this.dmgMul());
   if(this.onGround){this.state='plungeR';this.t=0;SFX.boom();G.addShake(5);this.doHits({brk:1,heavy:1},{x:this.cx-28,y:this.by-16,w:56,h:18},P.d*.9*this.dmgMul());   /* the landing burst only hits foes the blade missed */
    if(P.quake){G.addShake(4);for(const dir of[-1,1])G.proj.push({x:this.cx-6+dir*10,y:this.by-12,w:12,h:12,vx:dir*220,vy:0,g:0,dmg:18*this.dmgMul(),life:.4,friendly:true,kind:'quake',hits:new Set(),pierce:true,ground:true})}
    Parts.burst(this.cx,this.by,22,{c:['#ffd080','#ff8a2a','#8a7a6a'],sp0:40,sp1:150,a0:Math.PI,a1:Math.PI*2,g:300,l0:.2,l1:.5,s:1.5})}else if(this.t>1.4)this.state='normal'}
  else if(st==='plungeR'){this.vx=approach(this.vx,0,1200*dt);if(this.t>=0.3)this.state='normal';else if(this.t>=0.14)this.cancelInto()}
  else if(st==='bow'){this.vx=approach(this.vx,0,(this.onGround?1200:250)*dt);if(!this.fired&&this.t>=0.13){this.fired=true;SFX.bow();
    G.proj.push({x:this.cx+this.face*8,y:this.y+8,w:8,h:2,vx:this.face*360,vy:-12,g:110,dmg:13*this.dmgMul()*(T('h2')?1.3:1),life:1.2,friendly:true,kind:'arrow',hits:new Set()})}
   if(this.t>=0.28)this.state='normal';else if(this.fired&&this.t>=0.18)this.cancelInto()}
  // gravity: snappy arcs with a little hang at the apex
  if(this.state!=='dash'&&this.state!=='grapple'&&this.state!=='swimdash'&&this.state!=='spiked'&&!this.noGrav&&!this.swim){let g=this.vy>0?G_DOWN:(this.jumping?G_UP:G_CUT);if(this.jumping&&Math.abs(this.vy)<45)g*=.5;this.vy=Math.min(this.vy+g*dt,MAXFALL)}
  if(this.jumping&&(!I.held.jump||this.vy>=0))this.jumping=false;
  const vyB=this.vy,wasG=this.onGround;
  moveEntity(this,dt);
  if(this.onGround&&!wasG){this.squash=Math.min(.22,vyB/1900);if(vyB>200){SFX.land();Parts.burst(this.cx,this.by,7,{c:'#8a7a6a',sp0:15,sp1:50,a0:Math.PI,a1:Math.PI*2,l0:.2,l1:.4})}}
  if(this.onGround&&Math.abs(this.vx)>10)this.runPh+=Math.abs(this.vx)*dt*.125;
  if(overlapsTile(this,'^',3)&&!this.dead&&this.state!=='spiked')this.spiked();
  if(this.onGround&&this.state==='normal')this.updateSafe();
  updateCape(this,dt)}
 // Underwater (with Dive): swim in any direction; attacks use the ground moves; Roll is a swimming burst.
 swimUpd(dt,mx){const I=Input,my=(I.held.down?1:0)-((I.held.up||I.held.jump)?1:0);
  this.vx=approach(this.vx,mx*SWIM*(armour().swim||1),520*dt);this.vy=approach(this.vy,my*SWIM*(armour().swim||1)+14,520*dt);if(mx)this.face=mx;
  if(!this.headUnder&&I.take('jump')){this.jump();this.vy=-JUMPV*.9;return}
  if(I.take('attack')&&this.canAct())return this.startAttack(false);
  if(I.take('heavy')&&this.canAct())return this.startHeavy();
  if(I.take('dodge')&&this.canAct()){const l=Math.hypot(mx,my)||1;this.state='swimdash';this.t=0;this.sdx=mx?mx/l:(my?0:this.face);this.sdy=my/l;this.useSt(14);SFX.dash();return}
  if(I.take('grapple'))this.tryGrapple();
}
 // Grapple: throw a chain at the nearest anchor in reach and haul yourself to it. Jump lets go early.
 grappleTarget(){let best=null,bs=1e9;for(const a of G.room.anchors||[]){const dx=a.x-this.cx,dy=a.y-this.cy,d=Math.hypot(dx,dy);if(d>GRAPPLE_R||d<16||dy>48)continue;
   if(!clearLine(this.cx,this.cy-4,a.x,a.y))continue;const sc=d+(Math.sign(dx)===-this.face&&Math.abs(dx)>20?90:0)+(dy>0?40:0);if(sc<bs){bs=sc;best=a}}return best}
 tryGrapple(){if(!G.save.hasGrapple){SFX.no();return false}const a=this.grappleTarget();if(!a){SFX.no();return false}
  this.state='grapple';this.t=0;this.gp=a;this.jumping=false;this.face=a.x>=this.cx?1:-1;SFX.chain();return true}
 grappleUpd(dt){const a=this.gp,dx=a.x-this.cx,dy=a.y+10-this.cy,d=Math.hypot(dx,dy);
  if(this.t<.1){this.vx*=.8;this.vy*=.8;return}   // the chain flies out
  if(Input.take('jump')){this.state='normal';this.vy=-JUMPV*.85;this.jumping=true;this.airDash=true;this.jumps=0;this.airAtk=false;return}
  const v=GRAPPLE_V;this.vx=dx/d*v;this.vy=dy/d*v;
  if(d<12||this.t>1.1||(this.t>.2&&(this.hitWall||this.bonk))){this.bonk=false;this.state='normal';this.vy=-250;this.vx=this.face*RUN*.8;this.jumping=true;this.airDash=true;this.jumps=0;this.airAtk=false;
   Parts.burst(a.x,a.y,8,{c:['#c8c0b0','#8a8070'],sp0:20,sp1:60,l0:.2,l1:.4})}}
 jump(){this.vy=-JUMPV;this.coyote=0;this.onGround=false;this.jumping=true;this.squash=-.14;SFX.jump();Parts.burst(this.cx,this.by,5,{c:'#7a6a5a',sp0:10,sp1:30,a0:Math.PI,a1:Math.PI*2})}
 normal(dt,mx){const I=Input,s=G.save;
  const acc=this.onGround?(mx&&sign(mx)!==sign(this.vx)?3400:2300):1500;if(!(this.wjT>0)){this.vx=approach(this.vx,mx*RUN*weight().run,acc*dt);if(mx)this.face=mx}
  if(this.onGround&&Math.abs(this.vx)>40&&Math.random()<dt*7)Parts.add(this.cx-this.face*3,this.by,{c:'#6a5a4a',life:.3,vy:-10,vx:-this.face*14});
  if(I.held.down&&this.onGround&&this.onOneWay()&&I.take('jump')){this.dropT=0.25;this.y+=2;this.onGround=false;return}
  if(s.hasClimb&&!this.onGround&&mx&&!(this.wjT>0)&&this.touchWall(mx)){this.wallT=.12;this.wallDir=mx}
  if(this.wallT>0&&!this.onGround){this.vy=Math.min(this.vy,WALL_SLIDE);if(Math.random()<dt*12)Parts.add(this.cx+this.wallDir*5,this.y+4,{c:'#cfc6b0',vy:-10,life:.3,s:1});
   if(I.take('jump')){const d=this.wallDir;this.vx=-d*WALL_JUMP_X;this.vy=-JUMPV*.95;this.jumping=true;this.face=-d;this.wjT=WALL_JUMP_LOCK;this.wallT=0;this.jumps=0;this.airDash=true;this.airAtk=false;SFX.jump();
    Parts.burst(this.cx+d*5,this.cy,8,{c:'#cfc6b0',sp0:20,sp1:60,l0:.2,l1:.4});return}}
  const canJ=this.onGround||this.coyote>0,canDJ=s.hasDJ&&this.jumps<1&&!canJ;
  if((canJ||canDJ)&&I.take('jump')){if(canJ)this.jump();else{this.jumps=1;this.vy=-DJV;this.jumping=true;this.squash=-.12;SFX.dj();Parts.burst(this.cx,this.by,14,{c:['#ffb45e','#ff7a2a','#fff0c0'],sp0:30,sp1:70,a0:0,a1:Math.PI,l0:.2,l1:.4})}}
  if(I.take('attack')&&this.canAct())return this.startAttack(false);
  if(I.take('heavy')&&this.canAct())return this.startHeavy();
  if(Input.buf.dodge>0){if(this.onGround&&this.canAct()){I.take('dodge');return this.startRoll()}
   if(!this.onGround&&s.hasDash&&this.airDash&&this.canAct()){I.take('dodge');return this.startDash()}}
  if(I.held.block&&this.onGround){this.toBlock();return}
  if(I.take('heal')){if(s.flasks>0&&this.onGround&&this.hp<this.maxHp()){this.state='heal';this.t=0;this.healed=false;if(G.fight&&G.boss&&G.boss.active)G.fight.heals++}else SFX.no()}
  const cost=T('c4')?30:40;
  if(I.take('skill')){if(this.soul>=cost)return this.startSkill();this.noSoul()}
  if(I.take('art'))return this.tryArt();
  if(I.take('bow')){if(s.hasBow&&(this.canAct()||T('h2'))){this.state='bow';this.t=0;this.fired=false;if(!T('h2'))this.useSt(9);if(mx)this.face=mx}else if(!s.hasBow)SFX.no()}
  if(I.take('grapple'))this.tryGrapple()}
 blockUpd(dt,mx){const I=Input;this.blockT+=dt;this.vx=approach(this.vx,mx*RUN*.3,1800*dt);
  if(!I.held.block||!this.onGround){this.state='normal';return}
  if(Input.buf.dodge>0&&this.canAct()){I.take('dodge');return this.startRoll()}
  if(I.take('attack')&&this.canAct())return this.startAttack(false);
  if(I.take('heavy')&&this.canAct())return this.startHeavy();
  if(I.take('jump')){this.state='normal';this.jump()}}
 onOneWay(){const ty=Math.floor((this.by+1)/TILE);const a=tileAt(Math.floor(this.x/TILE),ty),b=tileAt(Math.floor((this.x+this.w-1)/TILE),ty);return(a==='-'||a==='.')&&(b==='-'||b==='.')&&(a==='-'||b==='-')}
 // Weapon skill without enough Soul: flash the Soul bar and say so (once in a while), so it never feels broken.
 noSoul(){G.soulWarn=0.8;SFX.no();if(!(this.nsT>0)){this.nsT=2.5;G.ftxt.push({x:this.cx,y:this.y-10,text:`Need ${T('c4')?30:40} Soul: land hits to fill it`,t:0,c:'#9ad8ff'})}}
 touchWall(d){const x=d>0?this.x+this.w+1:this.x-1;for(const y of[this.y+4,this.y+this.h-6])if(solidTile(tileAt(Math.floor(x/TILE),Math.floor(y/TILE)),this))return true;return false}
 toBlock(){this.state='block';this.t=0;this.blockT=0}
 // Leave a recovery state early: roll (ground), air dash (air) or, unless dodgeOnly, jump.
 cancelInto(dodgeOnly){const I=Input;
  if(I.buf.skill>0&&this.soul>=(T('c4')?30:40)&&this.onGround){I.take('skill');this.startSkill();return true}
  if(I.buf.dodge>0&&this.canAct()){if(this.onGround){I.take('dodge');this.startRoll();return true}
   if(G.save.hasDash&&this.airDash){I.take('dodge');this.startDash();return true}}
  if(!dodgeOnly&&I.buf.jump>0&&this.onGround){this.state='normal';return true}
  return false}
 startRoll(){const mx=(Input.held.right?1:0)-(Input.held.left?1:0);if(mx)this.face=mx;this.state='roll';this.t=0;this.pdDone=false;if(this.freeRoll)this.freeRoll=false;else this.useSt((T('h1')?12:17)+weight().rollSt);SFX.roll()}
 startDash(){const mx=(Input.held.right?1:0)-(Input.held.left?1:0);if(mx)this.face=mx;this.state='dash';this.t=0;this.airDash=false;this.useSt(13);SFX.dash();this.jumping=false}
 startAttack(chain){const W=WEAPONS[G.save.weapon];const air=!this.onGround&&!this.swim;let d;
  if(air){if(this.airAtk)return;d=W.air;this.airAtk=true}
  else if(!chain&&Input.held.up&&W.rise){d=W.rise;this.step=W.combo.length-1}   // rising slash: catches what is above you
  else{this.step=chain?this.step+1:0;d=W.combo[this.step]}
  const mx=(Input.held.right?1:0)-(Input.held.left?1:0);if(mx&&mx!==this.face&&!air)this.vx=0;if(mx)this.face=mx;   // turning into a hit kills the old momentum, so it lands where you face
  this.atkBonus=1;if(this.ripT>0){this.atkBonus*=1.6;this.ripT=0}if(this.pdT>0){this.atkBonus*=1.5;this.pdT=0}
  this.useSt(d.st);this.state='attack';this.t=0;this.atk=d;this.atkAir=air;this.hitSet=new Set();this.queued=false;this.queuedH=false;this.queuedS=false;this.swung=false;this.lunged=false;this.quaked=false;this.twinDone=false;this.boomed=false}
 // Heavy attack: a slower, committed swing that hits harder and breaks guards. In the air it becomes a plunge.
 startHeavy(){const W=WEAPONS[G.save.weapon],mx=(Input.held.right?1:0)-(Input.held.left?1:0);if(mx&&mx!==this.face&&this.onGround)this.vx=0;if(mx)this.face=mx;
  this.atkBonus=1;if(this.ripT>0){this.atkBonus*=1.6;this.ripT=0}if(this.pdT>0){this.atkBonus*=1.5;this.pdT=0}
  if(!this.onGround&&!this.swim){if(this.airAtk)return;this.airAtk=true;this.useSt(W.plunge.st);this.state='plunge';this.t=0;this.vy=-60;this.hitSet=new Set();SFX.swing();return}
  const d=W.heavy;this.step=W.combo.length-1;this.useSt(d.st);this.state='attack';this.t=0;this.atk=d;this.atkAir=false;this.hitSet=new Set();this.queued=false;this.queuedH=false;this.queuedS=false;this.swung=false;this.lunged=false;this.quaked=false;this.twinDone=false;this.boomed=false}
 attackUpd(dt,mx){const d=this.atk,t=this.t,W=WEAPONS[G.save.weapon];
  if(!this.atkAir){this.vx=approach(this.vx,0,1300*dt);if(t>=d.w&&!this.lunged){this.lunged=true;this.vx=this.face*d.lg}}
  else this.vx=approach(this.vx,mx*RUN,700*dt);
  if(t>=d.w&&!this.swung){this.swung=true;SFX[W.snd]()}
  if(d.twin&&!this.twinDone&&t>=d.w+d.a*.5){this.twinDone=true;this.hitSet=new Set();SFX.swing()}   /* twin blades: the second cut can land on the same foe */
  if(d.boom&&t>=d.w&&!this.boomed){this.boomed=true;SFX.boom();G.addShake(4);const fx=this.cx+this.face*26;Parts.burst(fx,this.by-16,18,{c:['#fff0c0','#ffb060','#ff6a1a'],sp0:40,sp1:170,l0:.15,l1:.4,keep:1});artRing(fx,this.by-16,30,'255,170,90',.25)}
  if(t>=d.w&&t<d.w+d.a)this.doHits(d,this.hitbox(d));
  if(t>d.w*0.3&&Input.take('attack'))this.queued=true;
  if(t>d.w*0.3&&Input.take('skill')){if(this.soul>=(T('c4')?30:40))this.queuedS=true;else this.noSoul()}
  if(t>d.w*0.3&&!this.atkAir&&Input.take('heavy'))this.queuedH=true;
  if(d.quake&&t>=d.w+.04&&!this.quaked){this.quaked=true;SFX.boom();G.addShake(6);for(const dir of[-1,1])G.proj.push({x:this.cx-6+dir*14,y:this.by-14,w:12,h:14,vx:dir*240,vy:0,g:0,dmg:30*this.dmgMul(),life:.45,friendly:true,kind:'quake',hits:new Set(),pierce:true,ground:true})}
  if(t>=d.w+d.a){
   if(Input.buf.dodge>0&&this.canAct()){if(this.onGround){Input.take('dodge');return this.startRoll()}
    if(this.atkAir&&G.save.hasDash&&this.airDash){Input.take('dodge');return this.startDash()}}
   if(this.onGround&&!this.queued&&Input.held.block&&t>=d.w+d.a+d.r*ATK_BLOCK)return this.toBlock();
   if(Input.buf.jump>0&&this.onGround&&t>=d.w+d.a+d.r*ATK_JUMP){this.state='normal';return}
   if(this.queuedS&&t>=d.w+d.a){this.queuedS=false;return this.startSkill()}
   if(this.queuedH&&!this.atkAir&&this.canAct()&&t>=d.w+d.a+d.r*0.3)return this.startHeavy();
   if(this.queued&&!this.atkAir&&this.step<W.combo.length-1&&this.canAct()&&t>=d.w+d.a+d.r*0.25)return this.startAttack(true)}
  if(t>=d.w+d.a+d.r||(this.atkAir&&this.onGround&&t>=d.w+d.a)){this.state='normal';if(this.queued&&this.canAct()&&!this.atkAir)this.startAttack(false)}}
 hitbox(d){const[ox,oy,w,h]=d.hb;return{x:this.face>0?this.cx+ox:this.cx-ox-w,y:this.by+oy,w,h}}
 doHits(d,hb,dmgOverride){const dmg=(dmgOverride||d.d*this.dmgMul())*this.atkBonus;
  for(const e of G.enemies)if(!e.dead&&!this.hitSet.has(e)&&ov(hb,e)){this.hitSet.add(e);G.dealHit(e,dmg,this.face,{brk:d.brk,heavy:d.heavy,small:d.twin},this.cx)}
  const b=G.boss;if(b&&b.active&&!b.dead&&!b.kneel&&!this.hitSet.has(b)){const hb2=b.hurtbox();if(hb2&&ov(hb,hb2)){this.hitSet.add(b);G.dealHit(b,dmg,this.face,{brk:d.brk,heavy:d.heavy,small:d.twin},this.cx)}}}
 startSkill(){const W=G.save.weapon;this.soul-=T('c4')?30:40;this.state='skill';this.t=0;this.hitSet=new Set();this.skillDone=false;this.skillInv=true;this.noGrav=false;this.skillMul=T('c4')?1.25:1;
  if(W==='sword'){this.vy=-340;this.vx=this.face*70;this.onGround=false;SFX.dash();this.skillFx='air'}
  else if(W==='greatsword'){this.skillFx=null;SFX.heavy();if(!this.onGround)this.vy=540}
  else if(W==='daggers'){this.skillFx=null;this.vy=-280;this.vx=-this.face*150;this.onGround=false;SFX.dash()}   /* Undertow: flip back and throw three knives */
  else if(W==='scythe'){this.skillFx='spin';SFX.swing()}   /* Grave Wind: a spinning advance */
  else if(W==='fists'){this.skillFx=null;this.vx=0;SFX.rise()}   /* Ember Burst: gather, then explode */
  else{this.skillFx='t';SFX.dash()}}
 skillUpd(dt){const W=G.save.weapon,t=this.t,m=this.dmgMul()*this.skillMul;
  if(W==='sword'){this.skillA=-2.3+t*16;this.skillK=t/0.42;Parts.add(this.cx+rand(-10,10),this.cy+rand(-10,10),{c:pick(['#ff8a2a','#ffd080']),life:.3,s:2,vy:-20});
   if(t<0.4)this.doHits({},{x:this.cx-23,y:this.y-22,w:46,h:50},42*m);
   if(t>0.25)this.skillInv=false;if(t>0.45&&(this.onGround||t>0.75))this.state='normal'}
  else if(W==='greatsword'){this.skillA=t<0.26?-2.6:1.4;this.vx=approach(this.vx,0,1000*dt);
   if(t>=0.26&&this.onGround&&!this.skillDone){this.skillDone=true;SFX.boom();G.addShake(7);this.skillInv=false;
    for(const dir of[-1,1])G.proj.push({x:this.cx-6,y:this.by-18,w:12,h:18,vx:dir*290,vy:0,g:0,dmg:44*m,life:.6,friendly:true,kind:'quake',hits:new Set(),pierce:true,ground:true});
    this.doHits({brk:1},{x:this.cx-34,y:this.by-30,w:68,h:30},50*m);
    Parts.burst(this.cx,this.by,30,{c:['#ff8a2a','#ffd080','#6a4a3a'],sp0:40,sp1:160,a0:Math.PI,a1:Math.PI*2,g:300,l0:.3,l1:.7,s:2})}
   if(this.skillDone&&t>0.65)this.state='normal';if(!this.skillDone&&t>1.2)this.state='normal'}
  else if(W==='daggers'){this.skillA=t*24;this.vx=approach(this.vx,0,300*dt);
   if(t>=.12&&!this.skillDone){this.skillDone=true;SFX.swing();for(const i of[-1,0,1])G.proj.push({x:this.cx-4+this.face*6,y:this.cy-3,w:8,h:3,vx:this.face*400*Math.cos(i*.14),vy:Math.sin(i*.14)*400,g:0,dmg:22*m,life:.8,friendly:true,kind:'knife',hits:new Set(),pierce:false})}
   if(t>.3)this.skillInv=false;if(t>.32&&(this.onGround||t>.9))this.state='normal'}
  else if(W==='scythe'){this.skillA=t*22;this.skillK=(t%.24)/.24;if(t<.72){this.vx=this.face*120;const tk=Math.floor(t/.12);if(tk!==this.lastTick){this.lastTick=tk;this.hitSet=new Set();if(tk%2===0)SFX.swing()}
    this.doHits({},{x:this.cx-44,y:this.by-42,w:88,h:42},13*m);if(Math.random()<.5)Parts.add(this.cx+rand(-40,40),this.by-rand(4,36),{c:pick(['#e8f4ff','#a8d0f0','#ffd080']),vx:rand(-60,60),vy:rand(-40,10),life:.35,s:1.5})}
   else this.vx=approach(this.vx,0,1200*dt);if(t>.2)this.skillInv=false;if(t>.84)this.state='normal'}
  else if(W==='fists'){this.vx=approach(this.vx,0,1200*dt);this.skillA=t<.28?-1:1;
   if(t<.28){if(Math.random()<.7){const a=rand(0,6.28);Parts.add(this.cx+Math.cos(a)*30,this.cy+Math.sin(a)*30,{c:pick(['#ffb060','#fff0c0']),vx:-Math.cos(a)*110,vy:-Math.sin(a)*110,life:.25,s:1.5})}}
   else if(!this.skillDone){this.skillDone=true;SFX.boom();G.addShake(7);if(SET.flash)G.white=Math.max(G.white,.18);this.doHits({brk:1,heavy:1},{x:this.cx-46,y:this.by-52,w:92,h:58},58*m);artRing(this.cx,this.cy,56,'255,170,90',.35);
    Parts.burst(this.cx,this.cy,34,{c:['#fff0c0','#ffb060','#ff6a1a'],sp0:60,sp1:220,l0:.2,l1:.5,keep:1})}
   if(t>.42)this.skillInv=false;if(t>.62)this.state='normal'}
  else{this.skillA=0;this.skillK=(t%0.12)/0.12;if(t<0.32){this.vx=this.face*360;this.vy=0;this.noGrav=true;if(Math.floor(t/0.09)!==this.lastTick){this.lastTick=Math.floor(t/0.09);this.hitSet=new Set()}
    this.doHits({},{x:this.face>0?this.cx:this.cx-42,y:this.by-22,w:42,h:16},17*m)}
   else{this.noGrav=false;this.skillInv=false;this.vx=approach(this.vx,0,1300*dt);if(t>0.5)this.state='normal'}}
  if(this.state==='normal'){this.noGrav=false;this.skillInv=false;this.skillFx=null}}
 takeHit(dmg,sx,kb=1,src=null,o={}){if(this.dead||G.ui)return false;
  if(G.boss&&G.boss.active&&!G.boss.dead){if(G.boss.D.dm)dmg=Math.round(dmg*G.boss.D.dm);if(G.boss.heroic)dmg=Math.round(dmg*HEROIC_DMG)}   /* per-boss damage tuning (BOSSDEF.dm); Heroic echoes hit harder */
  if(G.save.ng)dmg=Math.round(dmg*(1+NG_DMG*G.save.ng));   // New Game+
  if(SET.dmgTaken!==100)dmg=Math.max(1,Math.round(dmg*SET.dmgTaken/100));   /* assist */
  if(armour().def)dmg=Math.max(1,Math.round(dmg*(1-armour().def)));   /* armour */
  if(this.isInv()){if(this.rollIF()&&!this.pdDone&&this.inv<=0){this.pdDone=true;G.slowT=.18;if(T('h4'))this.pdT=2;if(T('h5')){this.st=Math.min(this.maxSt(),this.st+15);this.freeRoll=true}Parts.burst(this.cx,this.cy,10,{c:['#b070ff','#fff0d8'],sp0:20,sp1:60,l0:.2,l1:.4})}return false}
  const front=(sx-this.cx)*this.face>0;
  if(this.state==='block'&&front&&!o.unblock){
   const win=(.17+(T('o4')?.08:0))*(SET.parryWide?1.6:1);
   if(this.blockT<=win){SFX.parry();G.hitstop=.11;G.slowT=.12;G.addShake(3);this.parryFx=.3;this.soul=Math.min(100,this.soul+15);this.blockT=0;
    if(G.save.oathEmber)this.st=Math.min(this.maxSt(),this.st+12);if(T('o2'))this.ripT=1.6;if(T('o4'))this.hp=Math.min(this.maxHp(),this.hp+this.maxHp()*.08);
    Parts.burst(this.cx+this.face*8,this.cy-4,16,{c:['#fff6e0','#ffd080','#ffffff'],sp0:60,sp1:180,l0:.12,l1:.3,keep:1});if(src&&src.parried)src.parried(this);
    G.ftxt.push({x:this.cx,y:this.y-6,text:'PARRY',t:0,c:'#fff0c0'});Ach.stats.parries++;Ach.save();return 'parry'}
   this.useSt(dmg*1.1*(T('o1')?.7:1)*(G.save.oathEmber?.8:1));this.hp-=Math.round(dmg*.12);this.vx=-this.face*110*kb;SFX.clang();G.addShake(2);
   Parts.burst(this.cx+this.face*8,this.cy-4,8,{c:['#fff0c0','#ffb060'],sp0:40,sp1:120,l0:.1,l1:.25});
   if(this.st<=0){this.state='hurt';this.t=0;this.hurtDur=.65;SFX.heavy();G.ftxt.push({x:this.cx,y:this.y-6,text:'GUARD BROKEN',t:0,c:'#ff8a6a'})}
   if(this.hp<=0){this.hp=0;this.die()}return 'block'}
  if(this.wardT>0){dmg=Math.round(dmg*.5);this.hp-=dmg;this.flash=.08;this.inv=Math.max(this.inv,.45);SFX.clang();Parts.burst(this.cx,this.cy,8,{c:['#d8e4ff','#ffffff'],sp0:30,sp1:90,l0:.1,l1:.3});if(G.fight&&G.boss&&G.boss.active)G.fight.hurt++;if(this.hp<=0){this.hp=0;this.die()}return 'hit'}   /* Ward of Ash: half damage, no stagger */
  this.hp-=dmg;if(G.fight&&G.boss&&G.boss.active)G.fight.hurt++;if(this.hp<=0&&T('o5')&&!G.save.flags.unbroken){G.save.flags.unbroken=1;this.hp=1;this.inv=1.5;G.ftxt.push({x:this.cx,y:this.y-8,text:'UNBROKEN',t:0,c:'#9ab4e0'});SFX.parry()}
  this.inv=Math.max(this.inv,0.85);this.flash=0.12;const dir=this.cx<sx?-1:1;
  const wt=weight();this.vx=dir*160*kb*wt.kb;this.vy=-170*kb*wt.kb;this.state='hurt';this.t=0;this.hurtDur=.28*wt.stag;this.onGround=false;this.noGrav=false;this.jumping=false;
  SFX.hurt();G.addShake(5);G.hitstop=0.07;Parts.burst(this.cx,this.cy,12,{c:['#7a0e18','#b02028','#3a0608'],sp0:30,sp1:110,g:300,l0:.3,l1:.6,s:1.5});
  if(this.hp<=0){this.hp=0;this.die()}return 'hit'}
 die(){this.dead=true;this.deadT=0;this.state='dead';SFX.die();G.addShake(8);Parts.burst(this.cx,this.cy,40,{c:['#ff8a2a','#ffd080','#3a0e18'],sp0:20,sp1:90,g:-40,l0:.6,l1:1.4,s:1.5,keep:1})}
 spiked(){this.hp-=Math.round(22*SET.dmgTaken/100);SFX.hurt();G.addShake(6);Parts.burst(this.cx,this.by,14,{c:['#b02028','#ff8a2a'],sp0:30,sp1:100,g:300});
  if(this.hp<=0){this.hp=0;this.die();return}this.state='spiked';this.t=0;this.vx=0;this.vy=0;this.jumping=false}
 updateSafe(){const ty=Math.floor((this.by+1)/TILE);const a=tileAt(Math.floor(this.x/TILE),ty),b=tileAt(Math.floor((this.x+this.w-1)/TILE),ty);
  if(a!=='#'||b!=='#'||(G.room&&G.room.fight))return;for(let dx=-2;dx<=2;dx++)if(rawTile(Math.floor(this.cx/TILE)+dx,ty)==='^'||rawTile(Math.floor(this.cx/TILE)+dx,ty-1)==='^')return;
  this.safe={x:this.x,y:this.y,room:G.room.id}}
}

// ================= ENEMIES =================
const EDEF={
 husk:{w:10,h:22,hp:42,spd:36,sight:150,dmg:15,shards:14},
 hound:{w:18,h:11,hp:30,spd:120,sight:170,dmg:13,shards:11},
 archer:{w:10,h:22,hp:30,spd:42,sight:230,dmg:12,shards:16},
 crow:{w:12,h:8,hp:14,spd:155,sight:170,dmg:10,shards:6,fly:true},
 knight:{w:12,h:26,hp:95,spd:44,sight:170,dmg:20,shards:42,heavy:true,guard:true},
 dawnguard:{w:11,h:24,hp:80,spd:32,sight:160,dmg:17,shards:34,heavy:true,guard:true},   // Fallen Dawnguard: shield up, spear
 warden:{w:12,h:24,hp:66,spd:28,sight:250,dmg:14,shards:38,heavy:true,guard:true,pavise:true}, // Toll-Warden: crossbow behind a pavise (blocks arrows too)
 wisp:{w:10,h:10,hp:14,spd:40,sight:170,dmg:20,shards:12,fly:true},                   // Ember Wisp: drifts close, flares, bursts
 // Chapter II: the Drowned Coast
 deckhand:{w:10,h:22,hp:58,spd:40,sight:160,dmg:18,shards:24},                          // Drowned Deckhand: cutlass combo, leaping chop
 acolyte:{w:10,h:20,hp:40,spd:24,sight:210,dmg:14,shards:26},                           // Choir Acolyte: sings slow notes, a burst of hymn up close
 lamprey:{w:18,h:8,hp:32,spd:85,sight:150,dmg:16,shards:20,fly:true,swim:true},          // Lamprey: water only; circles, then lunges
 sentry:{w:11,h:24,hp:92,spd:36,sight:170,dmg:19,shards:42,heavy:true,guard:true},        // Dawnguard Sentry: living; hesitates, then fights
 // Chapter III: the Frost Peaks
 penitent:{w:11,h:24,hp:130,spd:34,sight:160,dmg:24,shards:64,heavy:true},              // Penitent: chained monk, flail; rages when hurt
 wolf:{w:18,h:11,hp:62,spd:150,sight:190,dmg:20,shards:44},                             // White Wolf: circles, feints, lunges
 wraith:{w:12,h:14,hp:54,spd:60,sight:210,dmg:18,shards:48,fly:true},                   // Rime Wraith: shard volley, freezing dive
 paladin:{w:13,h:27,hp:190,spd:30,sight:190,dmg:30,shards:110,heavy:true,guard:true,open:['slam','recover']},   // Chapter IV. Dawnguard Paladin: shield; open while the hammer is down
 pathfinder:{w:11,h:24,hp:115,spd:42,sight:250,dmg:22,shards:72,heavy:true}              // Dawnguard Pathfinder: crossbow, then a hand-axe
};
class Enemy{
 constructor(type,x,y,key){const D=EDEF[type];Object.assign(this,{type,key,D,x:x-D.w/2,y:y-D.h,w:D.w,h:D.h,vx:0,vy:0,face:-1,hp:D.hp,maxHp:D.hp,state:'idle',t:rand(0,1),flash:0,dead:false,
  homeX:x,homeY:y-D.h-10,anim:rand(0,10),aggro:false,cd:rand(.5,1.5),guard:40,hitDone:false,onGround:false,summon:false,stunT:0,burn:0,bt:0});this._px=this.x;this._py=this.y;
  const ng=(G.save&&G.save.ng)||0;if(ng)this.hp=this.maxHp=Math.round(D.hp*(1+ENEMY_NG*ng))}
 get cx(){return this.x+this.w/2} get by(){return this.y+this.h} get cy(){return this.y+this.h/2}
 parried(){this.stunT=1.1;this.state='stagger';this.t=0;this.vx=-this.face*90;this.flash=.15;this.guard=0}
 hurt(dmg,dir,o={}){if(this.dead)return 'none';
  if(this.D.guard&&this.stunT<=0&&this.state!=='stagger'&&!(this.D.open&&this.D.open.includes(this.state))&&!o.brk&&dir===-this.face&&(!o.proj||this.D.pavise)&&!o.noStagger){this.guard-=dmg;this.vx=dir*50;this.aggro=true;
   Parts.burst(this.cx+this.face*7,this.cy-4,8,{c:['#fff0c0','#ffb060'],sp0:40,sp1:120,l0:.1,l1:.25});
   if(this.guard<=0){this.state='stagger';this.t=0;this.stunT=1;this.guard=40;SFX.heavy()}return 'block'}
  this.hp-=dmg*(this.stunT>0?1.4:1);this.flash=.12;this.aggro=true;
  if(this.hp<=0){this.kill();return 'kill'}
  if(o.noStagger)return 'hit';
  if(!this.D.heavy||o.brk){this.vx=dir*(this.D.fly?150:115);if(this.state!=='leap'||o.brk){this.state='stagger';this.t=0;if(this.D.fly)this.vy=-40}}
  return 'hit'}
 kill(){this.dead=true;SFX.kill();Parts.burst(this.cx,this.cy,24,{c:['#3a2a2a','#6a5a4a','#ff8a2a','#1a1010'],sp0:20,sp1:120,g:150,l0:.3,l1:.8,s:2,keep:1});
  if(this.type==='wisp')for(let i=0;i<8;i++)Parts.add(this.cx+rand(-2,2),this.cy-i*3,{c:pick(['#fff0c0','#ffd080']),vy:-60-i*12,life:.9,s:1});  // the spark rises, briefly
  if(!this.summon){G.save.killed[this.key]=true;G.addShards(this.D.shards,this.cx,this.cy)}if(G.save.seen)G.save.seen[this.type]=1}
 update(dt){if(this.dead){this.gone=true;return}const p=G.player,D=this.D;this.anim+=dt;this.t+=dt;if(this.flash>0)this.flash-=dt;if(this.cd>0)this.cd-=dt;
  if(this.burn>0){this.burn-=dt;this.bt-=dt;if(this.bt<=0){this.bt=.5;this.hurt(5,0,{noStagger:1});if(this.dead)return}}
  if(this.stunT>0){this.stunT-=dt;this.vx=approach(this.vx,0,400*dt);if(D.fly)this.vy=approach(this.vy,30,200*dt)}
  else{const dx=p.cx-this.cx,adx=Math.abs(dx),ady=Math.abs(p.cy-this.cy);
   if(!p.dead&&adx<D.sight&&ady<(D.fly?120:70))this.aggro=true;if(p.dead||adx>D.sight*1.8)this.aggro=false;
   const face=()=>{this.face=dx<0?-1:1};this['ai_'+this.type](dt,dx,adx,face,p)}
  if(!D.fly)this.vy=Math.min(this.vy+GRAV*dt,MAXFALL);
  moveEntity(this,dt);
  const b=roomBounds(G.room);if(this.x<b.x){this.x=b.x;this.vx=0}if(this.x+this.w>b.x+b.w){this.x=b.x+b.w-this.w;this.vx=0}
  if(this.y>b.y+b.h+40)this.dead=true}
 strike(hb,dmg){if(!this.hitDone&&ov(hb,G.player)){if(G.player.takeHit(dmg,this.cx,1,this))this.hitDone=true}}
 walk(dir,spd){if(groundAhead(this,dir)&&!wallAhead(this,dir)){this.vx=dir*spd;return true}this.vx=0;return false}
 // Moves commit with a clear tell (pose + glow) and end in a recovery the player can punish.
 strikeO(hb,dmg,o){if(!this.hitDone&&ov(hb,G.player)){if(G.player.takeHit(dmg,this.cx,1,this,o))this.hitDone=true}}
 go(s,t=0){this.state=s;this.t=t;this.hitDone=false;const c=CUES[this.type+':'+s];if(c&&!t&&Math.abs(G.player.cx-this.cx)<300)c(this)}
 safeDash(dir,spd){this.vx=groundAhead(this,dir)&&!wallAhead(this,dir)?dir*spd:0}
 ai_husk(dt,dx,adx,face,p){const s=this.state;
  if(s==='idle'){if(this.aggro){this.state='chase';return}this.vx=0;if(this.t>2){this.t=0;this.face*=-1}if(this.t>1.2&&!this.walk(this.face,14))this.face*=-1}
  else if(s==='chase'){face();if(!this.aggro){this.state='idle';return}
   if(adx<28&&this.cd<=0){this.step=0;this.go('windup');this.vx=0;this.combo=Math.random()<.45;return}
   if(adx>44&&adx<90&&this.cd<=0&&this.onGround&&Math.random()<dt*.8){this.go('lungeW');this.vx=0;return}
   if(adx>14)this.walk(this.face,this.D.spd);else this.vx=0}
  else if(s==='windup'){this.vx=0;if(this.t>(this.step?0.34:0.5)){this.go('attack');this.safeDash(this.face,this.step?60:110);SFX.swing()}}
  else if(s==='attack'){this.vx=approach(this.vx,0,500*dt);
   if(this.step===0)this.strike({x:this.face>0?this.cx:this.cx-24,y:this.y+2,w:24,h:16},this.D.dmg);
   else{if(this.t<dt*1.5){G.addShake(3);SFX.heavy();Parts.burst(this.cx+this.face*16,this.by,10,{c:['#8a7a6a','#ff8a2a'],sp0:20,sp1:70,a0:Math.PI,a1:Math.PI*2,g:200})}this.strike({x:this.face>0?this.cx:this.cx-28,y:this.y-4,w:28,h:26},Math.round(this.D.dmg*1.3))}
   if(this.t>0.18){if(this.step===0&&this.combo){face();this.step=1;this.go('windup')}else{this.go('recover')}}}
  else if(s==='lungeW'){this.vx=0;face();if(this.t>0.55){this.go('lunge');if(groundAhead(this,this.face)){this.vx=this.face*175;this.vy=-130;this.onGround=false}SFX.swing()}}
  else if(s==='lunge'){this.strike({x:this.face>0?this.cx:this.cx-22,y:this.y,w:22,h:20},this.D.dmg);if(this.onGround&&this.t>0.12){this.vx=0;this.go('recover');this.t=-.25}}
  else if(s==='recover'){this.vx=0;if(this.t>0.55){this.state='chase';this.step=0;this.cd=rand(.3,.9)}}
  else if(s==='stagger'){this.vx=approach(this.vx,0,600*dt);if(this.t>0.3){this.state='chase';this.step=0}}}
 ai_hound(dt,dx,adx,face,p){const s=this.state;
  if(s==='idle'){this.vx=0;if(this.aggro)this.state='chase'}
  else if(s==='chase'){face();if(!this.aggro){this.state='idle';return}
   if(adx<=24&&this.cd<=0&&this.onGround){this.go('snapW');this.vx=0;this.bites=Math.random()<.45?2:1;return}
   if(adx<80&&adx>20&&this.cd<=0&&this.onGround){this.go('windup');this.vx=0;return}if(adx>18)this.walk(this.face,this.D.spd);else this.vx=0}
  else if(s==='windup'){this.vx=0;face();if(this.t>0.36){this.go('leap');this.vx=this.face*225;this.vy=-215;this.onGround=false}}
  else if(s==='leap'){this.strike(this,this.D.dmg);if(this.onGround&&this.t>0.1){this.go('recover');this.after=Math.random()<.5}}
  else if(s==='snapW'){this.vx=0;face();if(this.t>0.22){this.go('snap');this.safeDash(this.face,90);SFX.swing()}}
  else if(s==='snap'){this.vx=approach(this.vx,0,600*dt);this.strike({x:this.face>0?this.cx:this.cx-20,y:this.y-2,w:20,h:14},Math.round(this.D.dmg*.7));
   if(this.t>0.16){if(--this.bites>0)this.go('snapW',0.1);else{this.go('retreat');if(groundAhead(this,-this.face)){this.vx=-this.face*150;this.vy=-140;this.onGround=false}}}}
  else if(s==='retreat'){if(this.onGround&&this.t>0.1){this.vx=0;this.state='chase';this.cd=rand(1,1.7)}}
  else if(s==='recover'){this.vx=approach(this.vx,0,900*dt);if(this.t>0.5){if(this.after&&groundAhead(this,-this.face)){this.go('retreat');this.vx=-this.face*150;this.vy=-140;this.onGround=false;this.after=false}else{this.state='chase';this.cd=rand(.6,1.4)}}}
  else if(s==='stagger'){this.vx=approach(this.vx,0,600*dt);if(this.t>0.3)this.state='chase'}}
 ai_archer(dt,dx,adx,face,p){const s=this.state;if(this.hopCd>0)this.hopCd-=dt;
  const shoot=(vyOff)=>{const tt=Math.max(.2,adx/220);const vy=clamp((p.cy-(this.y+7))/tt-0.5*80*tt,-160,120)+vyOff;
   G.proj.push({x:this.cx+this.face*6,y:this.y+7,w:8,h:2,vx:this.face*220,vy,g:80,dmg:this.D.dmg,life:2,friendly:false,kind:'arrow'})};
  if(s==='idle'){this.vx=0;if(this.aggro)this.state='chase'}
  else if(s==='chase'){face();if(!this.aggro){this.state='idle';return}
   if(adx<46&&this.onGround&&!(this.hopCd>0)&&groundAhead(this,-this.face)){this.go('hop');this.vx=-this.face*125;this.vy=-210;this.onGround=false;this.hopCd=2.4;SFX.jump();return}
   if(adx<60){if(!this.walk(-this.face,this.D.spd))this.vx=0}else this.vx=0;
   if(this.cd<=0&&adx<230){this.vx=0;this.go(adx>110&&Math.random()<.35?'volleyW':'windup')}}
  else if(s==='hop'){if(this.onGround&&this.t>0.1){this.vx=0;face();this.go('windup',0.25)}}
  else if(s==='windup'){face();this.vx=0;if(this.t>0.65){shoot(0);SFX.bow();this.go('recover')}}
  else if(s==='volleyW'){face();this.vx=0;if(this.t>0.95){for(const o of[-55,0,55])shoot(o);SFX.bow();this.go('recover',-.3)}}
  else if(s==='recover'){if(this.t>0.4){this.state='chase';this.cd=rand(1.4,2.2)}}
  else if(s==='stagger'){this.vx=approach(this.vx,0,600*dt);if(this.t>0.3)this.state='chase'}}
 ai_crow(dt,dx,adx,face,p){const s=this.state;
  if(s==='idle'){this.vx=approach(this.vx,0,200*dt);this.vy=Math.sin(this.anim*3)*12+(this.homeY-this.y)*1.5;if(this.aggro&&this.cd<=0){this.go('windup');this.again=Math.random()<.4}}
  else if(s==='windup'){face();this.vx=0;this.vy=-20;if(this.t>(this.again===2?0.25:0.4)){const a=Math.atan2(p.cy-this.cy,p.cx-this.cx);this.vx=Math.cos(a)*this.D.spd;this.vy=Math.sin(a)*this.D.spd;this.go('swoop')}}
  else if(s==='swoop'){this.strike(this,this.D.dmg);this.face=this.vx<0?-1:1;if(this.t>0.9||this.hitWall||this.onGround){
    if(this.again===true&&!this.hitDone){this.again=2;this.vy=-60;this.go('windup')}else{this.go('rise');this.again=false}}}
  else if(s==='rise'){this.vx=approach(this.vx,0,300*dt);this.vy=-70;if(this.t>0.6||this.y<this.homeY){this.state='idle';this.cd=rand(.8,1.8);this.homeY=clamp(p.y-50,roomBounds(G.room).y+20,p.y-30)}}
  else if(s==='stagger'){this.vx=approach(this.vx,0,300*dt);this.vy=approach(this.vy,0,300*dt);if(this.t>0.35){this.go('rise')}}}
 ai_dawnguard(dt,dx,adx,face,p){const s=this.state;if(this.guard<40)this.guard=Math.min(40,this.guard+6*dt);
  if(s==='idle'){this.vx=0;if(this.aggro)this.state='chase'}
  else if(s==='chase'){face();if(!this.aggro){this.state='idle';return}
   if(adx<40&&this.cd<=0){this.vx=0;this.combo=Math.random()<.45?2:1;this.go('windup');return}
   if(adx>70&&adx<130&&this.cd<=0&&this.onGround&&Math.random()<dt*.8){this.vx=0;this.go('lungeW');return}
   if(adx>30)this.walk(this.face,this.D.spd);else this.vx=0}
  else if(s==='windup'){this.vx=0;if(this.t>.5){this.go('attack');this.safeDash(this.face,120);SFX.thrust()}}
  else if(s==='attack'){this.vx=approach(this.vx,0,500*dt);this.strike({x:this.face>0?this.cx:this.cx-36,y:this.y+7,w:36,h:10},this.D.dmg);if(this.t>.16){if(--this.combo>0){face();this.go('windup',.22)}else this.go('recover')}}
  else if(s==='lungeW'){this.vx=0;face();if(this.t>.6){this.go('lunge');SFX.dash()}}
  else if(s==='lunge'){this.safeDash(this.face,260);this.strike({x:this.face>0?this.cx:this.cx-34,y:this.y+7,w:34,h:10},Math.round(this.D.dmg*1.2));if(this.t>.42||this.vx===0||this.hitDone){this.vx=0;this.go('recover',-.25)}}
  else if(s==='recover'){this.vx=approach(this.vx,0,800*dt);if(this.t>.65){this.state='chase';this.cd=rand(.5,1.1)}}
  else if(s==='stagger'){this.vx=approach(this.vx,0,300*dt);if(this.t>.6)this.state='chase'}}
 ai_warden(dt,dx,adx,face,p){const s=this.state;if(this.guard<40)this.guard=Math.min(40,this.guard+5*dt);if(this.cd2>0)this.cd2-=dt;
  if(s==='idle'){this.vx=0;if(this.aggro)this.state='chase'}
  else if(s==='chase'){face();this.vx=0;if(!this.aggro){this.state='idle';return}
   if(adx<34&&!(this.cd2>0)){this.go('kickW');return}
   if(this.cd<=0&&adx<250&&Math.abs(p.cy-this.cy)<60)this.go('aim')}
  else if(s==='aim'){face();this.vx=0;if(this.t>.85){G.proj.push({x:this.cx+this.face*8,y:this.y+8,w:10,h:2,vx:this.face*320,vy:0,g:0,dmg:this.D.dmg,life:1.6,friendly:false,kind:'bolt'});SFX.bow();this.go('reload')}}
  else if(s==='reload'){if(this.t>.9){this.state='chase';this.cd=rand(1,1.6)}}
  else if(s==='kickW'){this.vx=0;face();if(this.t>.32){this.go('kick');SFX.heavy()}}
  else if(s==='kick'){this.strike({x:this.face>0?this.cx:this.cx-20,y:this.y+10,w:20,h:12},10);if(this.t>.2){this.cd2=1.4;this.go('reload',.3)}}
  else if(s==='stagger'){this.vx=approach(this.vx,0,300*dt);if(this.t>.6)this.state='chase'}}
 ai_wisp(dt,dx,adx,face,p){const s=this.state,dy=p.cy-this.cy,d=Math.hypot(dx,dy);
  if(s==='idle'){this.vx=approach(this.vx,0,100*dt);this.vy=Math.sin(this.anim*2)*8+(this.homeY-this.y)*1.2;if(this.aggro)this.state='chase'}
  else if(s==='chase'){if(!this.aggro){this.state='idle';return}face();const a=Math.atan2(dy,dx);
   this.vx=approach(this.vx,Math.cos(a)*this.D.spd+Math.sin(this.anim*3)*14,120*dt);this.vy=approach(this.vy,Math.sin(a)*this.D.spd+Math.cos(this.anim*2.4)*10,120*dt);
   if(d<44&&this.cd<=0)this.go('flare')}
  else if(s==='flare'){this.vx=approach(this.vx,0,300*dt);this.vy=approach(this.vy,0,300*dt);if(this.t>.75){
    if(!p.dead&&ov({x:this.cx-28,y:this.cy-28,w:56,h:56},p))p.takeHit(this.D.dmg,this.cx,1.2,this);SFX.fire();G.addShake(3);
    Parts.burst(this.cx,this.cy,26,{c:['#ff8a2a','#ffd080','#fff0c0'],sp0:40,sp1:170,l0:.2,l1:.6,s:2});G.save.killed[this.key]=true;this.dead=true}}
  else if(s==='stagger'){this.vx=approach(this.vx,0,300*dt);this.vy=approach(this.vy,0,300*dt);if(this.t>.35)this.state='chase'}}
 // ---- Chapter II ----
 ai_deckhand(dt,dx,adx,face,p){const s=this.state;
  if(s==='idle'){this.vx=0;if(this.aggro)this.state='chase';else if(Math.random()<dt*.3)this.face*=-1}
  else if(s==='chase'){face();if(!this.aggro){this.state='idle';return}
   if(adx<30&&this.cd<=0){this.vx=0;this.step=0;this.combo=Math.random()<.55;this.go('windup');return}
   if(adx>56&&adx<110&&this.cd<=0&&this.onGround&&Math.random()<dt*.9){this.vx=0;this.go('chopW');return}
   if(adx>18)this.walk(this.face,this.D.spd);else this.vx=0}
  else if(s==='windup'){this.vx=0;if(this.t>(this.step?.28:.42)){this.go('attack');this.safeDash(this.face,90);SFX.swing()}}
  else if(s==='attack'){this.vx=approach(this.vx,0,500*dt);this.strike({x:this.face>0?this.cx:this.cx-26,y:this.y+2,w:26,h:16},this.D.dmg);
   if(this.t>.16){if(this.step===0&&this.combo){face();this.step=1;this.go('windup')}else this.go('recover')}}
  else if(s==='chopW'){this.vx=0;face();if(this.t>.55){this.go('chop');if(groundAhead(this,this.face)){this.vx=this.face*Math.min(200,adx*2.4);this.vy=-240;this.onGround=false}SFX.swing()}}
  else if(s==='chop'){if(this.vy>0)this.strike({x:this.face>0?this.cx-2:this.cx-24,y:this.y-2,w:26,h:28},Math.round(this.D.dmg*1.35));
   if(this.onGround&&this.t>.12){this.vx=0;SFX.heavy();G.addShake(3);Parts.burst(this.cx+this.face*10,this.by,10,{c:['#7aa6b8','#cfe6ee'],sp0:20,sp1:80,a0:Math.PI,a1:Math.PI*2,g:250});this.go('recover',-.2)}}
  else if(s==='recover'){this.vx=approach(this.vx,0,800*dt);if(this.t>.55){this.state='chase';this.step=0;this.cd=rand(.3,.9)}}
  else if(s==='stagger'){this.vx=approach(this.vx,0,600*dt);if(this.t>.32){this.state='chase';this.step=0}}}
 ai_acolyte(dt,dx,adx,face,p){const s=this.state,dy=p.cy-this.cy;
  if(s==='idle'){this.vx=0;if(this.aggro)this.state='chase'}
  else if(s==='chase'){face();if(!this.aggro){this.state='idle';return}
   if(adx<34&&this.cd<=0){this.vx=0;this.go('hymnW');G.peril(this);return}
   if(adx<190&&this.cd<=0&&Math.random()<dt*1.2){this.vx=0;this.go('sing');return}
   if(adx<70&&groundAhead(this,-this.face))this.walk(-this.face,this.D.spd);else if(adx>150)this.walk(this.face,this.D.spd);else this.vx=0}
  else if(s==='sing'){this.vx=0;face();if(this.t>.7&&!this.sang){this.sang=1;SFX.note();const a=Math.atan2(dy-4,dx);G.proj.push({x:this.cx-3,y:this.y+4,w:7,h:7,vx:Math.cos(a)*75,vy:Math.sin(a)*75,g:0,dmg:this.D.dmg,life:3.2,friendly:false,kind:'note',home:1})}
   if(this.t>1.1){this.sang=0;this.go('recover')}}
  else if(s==='hymnW'){this.vx=0;if(this.t>.6){this.go('hymn');SFX.note(true);G.addShake(2);Parts.burst(this.cx,this.cy,18,{c:['#cfe6ff','#8ac8e8','#ffffff'],sp0:60,sp1:140,l0:.2,l1:.4})}}
  else if(s==='hymn'){if(this.t<.15)this.strikeO({x:this.cx-30,y:this.y-14,w:60,h:42},Math.round(this.D.dmg*1.3),{unblock:1});if(this.t>.3)this.go('recover')}
  else if(s==='recover'){this.vx=0;if(this.t>.8){this.state='chase';this.cd=rand(.6,1.4)}}
  else if(s==='stagger'){this.vx=approach(this.vx,0,600*dt);if(this.t>.35)this.state='chase'}}
 ai_lamprey(dt,dx,adx,face,p){const s=this.state,dy=p.cy-this.cy,d=Math.hypot(dx,dy),wet=isWater(this.cx,this.cy),pw=p.inWater;
  if(!wet){this.vy=approach(this.vy,140,500*dt);this.vx*=.95;if(s!=='stagger')this.state='idle';return}
  if(s==='idle'){this.vx=approach(this.vx,Math.sin(this.anim*.7)*30,60*dt);this.vy=approach(this.vy,(this.homeY-this.y)*.8+Math.sin(this.anim*1.3)*10,80*dt);if(this.vx)this.face=sign(this.vx);if(this.aggro&&pw)this.state='chase'}
  else if(s==='chase'){if(!this.aggro||!pw){this.state='idle';return}face();const a=Math.atan2(dy,dx)+Math.sin(this.anim*2)*.6;
   this.vx=approach(this.vx,Math.cos(a)*this.D.spd,200*dt);this.vy=approach(this.vy,Math.sin(a)*this.D.spd,200*dt);if(d<70&&this.cd<=0){this.go('lungeW');this.vx*=.3;this.vy*=.3}}
  else if(s==='lungeW'){face();this.vx=approach(this.vx,0,300*dt);this.vy=approach(this.vy,0,300*dt);if(this.t>.42){const a=Math.atan2(dy,dx);this.go('lunge');this.vx=Math.cos(a)*230;this.vy=Math.sin(a)*230;SFX.dash()}}
  else if(s==='lunge'){this.strike(this,this.D.dmg);this.vx=approach(this.vx,0,260*dt);this.vy=approach(this.vy,0,260*dt);if(this.t>.5||this.hitDone){this.go('recover');this.cd=rand(.9,1.6)}}
  else if(s==='recover'){this.vx=approach(this.vx,-this.face*40,200*dt);this.vy=approach(this.vy,0,200*dt);if(this.t>.6)this.state='chase'}
  else if(s==='stagger'){this.vx=approach(this.vx,0,300*dt);this.vy=approach(this.vy,0,300*dt);if(this.t>.35)this.state='chase'}}
 // The Dawnguard's living vanguard. The first time one sees you it falters, spear lowered, before its orders win.
 ai_sentry(dt,dx,adx,face,p){const s=this.state;if(this.guard<40)this.guard=Math.min(40,this.guard+6*dt);
  if(s==='idle'){this.vx=0;if(this.aggro){face();if(!this.doubted){this.doubted=1;this.go('doubt');G.ftxt.push({x:this.cx,y:this.y-8,text:pick(SENTRY_LINES),t:0,c:'#d8d0b8'})}else this.state='chase'}}
  else if(s==='doubt'){this.vx=0;face();if(this.t>1.4){this.state='chase';this.cd=.3}}
  else if(s==='chase'){face();if(!this.aggro){this.state='idle';return}
   if(adx<40&&this.cd<=0){this.vx=0;this.combo=Math.random()<.5?3:2;this.go('windup');return}
   if(adx>70&&adx<130&&this.cd<=0&&this.onGround&&Math.random()<dt*.9){this.vx=0;this.go('bashW');G.peril(this);return}
   if(adx>30)this.walk(this.face,this.D.spd);else this.vx=0}
  else if(s==='windup'){this.vx=0;if(this.t>.42){this.go('attack');this.safeDash(this.face,120);SFX.thrust()}}
  else if(s==='attack'){this.vx=approach(this.vx,0,500*dt);this.strike({x:this.face>0?this.cx:this.cx-38,y:this.y+7,w:38,h:10},this.D.dmg);if(this.t>.15){if(--this.combo>0){face();this.go('windup',.2)}else this.go('recover')}}
  else if(s==='bashW'){this.vx=0;face();if(this.t>.62){this.go('bash');SFX.dash()}}
  else if(s==='bash'){this.safeDash(this.face,240);this.strikeO({x:this.face>0?this.cx:this.cx-22,y:this.y,w:22,h:24},Math.round(this.D.dmg*1.15),{unblock:1});if(this.t>.4||this.vx===0||this.hitDone){this.vx=0;this.go('recover',-.2)}}
  else if(s==='recover'){this.vx=approach(this.vx,0,800*dt);if(this.t>.62){this.state='chase';this.cd=rand(.4,1)}}
  else if(s==='stagger'){this.vx=approach(this.vx,0,300*dt);if(this.t>.55)this.state='chase'}}
 // ---- Chapter III ----
 ai_penitent(dt,dx,adx,face,p){const s=this.state,rage=this.hp<this.maxHp*.5,k=rage?.7:1;
  if(rage&&!this.raged){this.raged=1;G.ftxt.push({x:this.cx,y:this.y-8,text:'MEA CULPA',t:0,c:'#c8d8f0'});SFX.groan()}
  if(s==='idle'){this.vx=0;if(this.aggro)this.state='chase'}
  else if(s==='chase'){face();if(!this.aggro){this.state='idle';return}
   if(adx<46&&this.cd<=0){this.vx=0;this.swings=rage?3:2;this.go('windup');return}
   if(adx>18)this.walk(this.face,this.D.spd*(rage?1.5:1));else this.vx=0}
  else if(s==='windup'){this.vx=0;if(this.t>.55*k){this.go('attack');this.safeDash(this.face,70);SFX.swing();G.addShake(2)}}
  else if(s==='attack'){this.vx=approach(this.vx,0,500*dt);this.strike({x:this.face>0?this.cx-6:this.cx-40,y:this.y-6,w:46,h:30},this.D.dmg);if(this.t>.2){if(--this.swings>0){face();this.go('windup',.2)}else this.go('recover')}}
  else if(s==='recover'){this.vx=0;if(this.t>.75*k){this.state='chase';this.cd=rand(.4,1)*k}}
  else if(s==='stagger'){this.vx=approach(this.vx,0,600*dt);if(this.t>.4)this.state='chase'}}
 ai_wolf(dt,dx,adx,face,p){const s=this.state;
  if(s==='idle'){this.vx=0;if(this.aggro)this.state='chase'}
  else if(s==='chase'){face();if(!this.aggro){this.state='idle';return}
   if(adx<90&&adx>30&&this.cd<=0&&this.onGround){if(Math.random()<.35&&!this.feinted){this.feinted=1;this.go('feint');this.vx=-this.face*120;this.vy=-120;this.onGround=false}else{this.feinted=0;this.go('windup');this.vx=0}return}
   if(adx>24)this.walk(this.face,this.D.spd);else{this.vx=0;if(this.cd<=0){this.go('snapW')}}}
  else if(s==='feint'){if(this.onGround&&this.t>.1){this.state='chase';this.cd=.15}}
  else if(s==='windup'){this.vx=0;face();if(this.t>.32){this.go('leap');this.vx=this.face*260;this.vy=-200;this.onGround=false}}
  else if(s==='leap'){this.strike(this,this.D.dmg);if(this.onGround&&this.t>.1){this.go('recover')}}
  else if(s==='snapW'){this.vx=0;face();if(this.t>.2){this.go('snap');this.safeDash(this.face,90);SFX.swing()}}
  else if(s==='snap'){this.vx=approach(this.vx,0,600*dt);this.strike({x:this.face>0?this.cx:this.cx-20,y:this.y-2,w:20,h:14},Math.round(this.D.dmg*.8));if(this.t>.18)this.go('recover')}
  else if(s==='recover'){this.vx=approach(this.vx,0,900*dt);if(this.t>.45){this.state='chase';this.cd=rand(.5,1.2)}}
  else if(s==='stagger'){this.vx=approach(this.vx,0,600*dt);if(this.t>.3)this.state='chase'}}
 ai_wraith(dt,dx,adx,face,p){const s=this.state,dy=p.cy-this.cy,d=Math.hypot(dx,dy);
  if(s==='idle'){this.vx=approach(this.vx,0,100*dt);this.vy=Math.sin(this.anim*1.6)*10+(this.homeY-this.y)*1.2;if(this.aggro)this.state='chase'}
  else if(s==='chase'){if(!this.aggro){this.state='idle';return}face();const want=90,a=Math.atan2(dy-50,dx);const sp=d>want?this.D.spd:-this.D.spd*.6;
   this.vx=approach(this.vx,Math.cos(a)*sp,150*dt);this.vy=approach(this.vy,Math.sin(a)*sp+Math.sin(this.anim*2)*10,150*dt);
   if(this.cd<=0&&d<200){if(d<70&&Math.random()<.5){this.go('diveW')}else this.go('volley')}}
  else if(s==='volley'){this.vx=approach(this.vx,0,300*dt);this.vy=approach(this.vy,0,300*dt);face();if(this.t>.6&&!this.shot){this.shot=1;SFX.magic();for(const o of[-.25,0,.25]){const a=Math.atan2(dy,dx)+o;G.proj.push({x:this.cx-3,y:this.cy-2,w:7,h:3,vx:Math.cos(a)*200,vy:Math.sin(a)*200,g:0,dmg:this.D.dmg,life:1.6,friendly:false,kind:'shard'})}}
   if(this.t>1){this.shot=0;this.state='chase';this.cd=rand(1.2,2)}}
  else if(s==='diveW'){this.vx=approach(this.vx,0,300*dt);this.vy=approach(this.vy,-20,300*dt);if(this.t>.5){const a=Math.atan2(dy,dx);this.go('dive');this.vx=Math.cos(a)*240;this.vy=Math.sin(a)*240;SFX.whine()}}
  else if(s==='dive'){this.strike(this,this.D.dmg);this.vx=approach(this.vx,0,200*dt);this.vy=approach(this.vy,0,200*dt);if(this.t>.6||this.hitDone){this.state='chase';this.cd=rand(1,1.6)}}
  else if(s==='stagger'){this.vx=approach(this.vx,0,300*dt);this.vy=approach(this.vy,0,300*dt);if(this.t>.35)this.state='chase'}}
 // The Dawnguard's pathfinders. Their new orders say kill on sight; they do not hesitate.
 ai_pathfinder(dt,dx,adx,face,p){const s=this.state;if(this.cd2>0)this.cd2-=dt;
  if(s==='idle'){this.vx=0;if(this.aggro)this.state='chase'}
  else if(s==='chase'){face();if(!this.aggro){this.state='idle';return}
   if(adx<40&&this.cd<=0){this.vx=0;this.chops=Math.random()<.5?2:1;this.go('windup');return}
   if(adx>90&&adx<260&&!(this.cd2>0)&&Math.abs(p.cy-this.cy)<60){this.vx=0;this.go('aim');return}
   if(adx>30)this.walk(this.face,this.D.spd);else this.vx=0}
  else if(s==='aim'){face();this.vx=0;if(this.t>.8){G.proj.push({x:this.cx+this.face*8,y:this.y+8,w:10,h:2,vx:this.face*340,vy:0,g:0,dmg:this.D.dmg,life:1.6,friendly:false,kind:'bolt'});SFX.bow();this.cd2=1.8;this.go('recover',.2)}}
  else if(s==='windup'){this.vx=0;if(this.t>.4){this.go('attack');this.safeDash(this.face,110);SFX.swing()}}
  else if(s==='attack'){this.vx=approach(this.vx,0,500*dt);this.strike({x:this.face>0?this.cx:this.cx-28,y:this.y+2,w:28,h:18},this.D.dmg);if(this.t>.16){if(--this.chops>0){face();this.go('windup',.18)}else this.go('recover')}}
  else if(s==='recover'){this.vx=approach(this.vx,0,800*dt);if(this.t>.6){this.state='chase';this.cd=rand(.4,1)}}
  else if(s==='stagger'){this.vx=approach(this.vx,0,300*dt);if(this.t>.5)this.state='chase'}}
 // The Dawnguard's heavy foot: tower shield up, war-hammer down. The slam sends a shockwave both ways and leaves the hammer in the stones.
 ai_paladin(dt,dx,adx,face,p){const s=this.state;if(this.guard<40&&s!=='slamW')this.guard=Math.min(40,this.guard+5*dt);
  if(s==='idle'){this.vx=0;if(this.aggro)this.state='chase'}
  else if(s==='chase'){face();if(!this.aggro){this.state='idle';return}
   if(adx<46&&this.cd<=0){this.vx=0;if(Math.random()<.62)this.go('slamW');else{this.go('bashW');G.peril(this,-6)}return}
   if(adx>90&&adx<200&&this.cd<=0&&Math.random()<dt*.6){this.vx=0;this.go('slamW');return}
   if(adx>30)this.walk(this.face,this.D.spd);else this.vx=0}
  else if(s==='slamW'){this.vx=0;if(this.t>.85){this.go('slam');SFX.boom();G.shake=Math.max(G.shake,4);this.strike({x:this.face>0?this.cx:this.cx-36,y:this.y-6,w:36,h:this.h+6},this.D.dmg);
    for(const d of[-1,1])G.proj.push({x:this.cx-5+d*10,y:this.by-12,w:10,h:12,vx:d*190,vy:0,g:0,dmg:14,life:1.1,friendly:false,kind:'wave',gold:1,pierce:true,ground:true})}}
  else if(s==='slam'){this.vx=0;if(this.t>.9)this.go('recover')}
  else if(s==='bashW'){this.vx=0;face();if(this.t>.5){this.go('bash');this.safeDash(this.face,200);SFX.heavy()}}
  else if(s==='bash'){this.vx=approach(this.vx,0,700*dt);this.strikeO({x:this.face>0?this.cx+2:this.cx-22,y:this.y,w:20,h:28},16,{unblock:true});if(this.t>.26)this.go('recover',.1)}
  else if(s==='recover'){this.vx=approach(this.vx,0,800*dt);if(this.t>.6){this.state='chase';this.cd=rand(.6,1.2)}}
  else if(s==='stagger'){this.vx=approach(this.vx,0,300*dt);if(this.t>.5)this.state='chase'}}
 ai_knight(dt,dx,adx,face,p){const s=this.state;if(this.guard<40&&s!=='windup')this.guard=Math.min(40,this.guard+8*dt);
  if(s==='idle'){this.vx=0;if(this.aggro)this.state='chase'}
  else if(s==='chase'){face();if(!this.aggro){this.state='idle';return}
   if(adx<38&&this.cd<=0){this.vx=0;const r=Math.random();if(r<.45){this.go('windup');this.combo=Math.random()<.4?2:1}else if(r<.7){this.go('bashW');G.peril(this,-6)}else this.go('sweepW');return}
   if(adx>70&&adx<150&&this.cd<=0&&this.onGround&&Math.random()<dt*.9){this.vx=0;this.go('chargeW');return}
   if(adx>26)this.walk(this.face,this.D.spd);else this.vx=0}
  else if(s==='windup'){this.vx=0;if(this.t>0.6){this.go('attack');this.safeDash(this.face,140);SFX.thrust()}}
  else if(s==='attack'){this.vx=approach(this.vx,0,500*dt);this.strike({x:this.face>0?this.cx:this.cx-34,y:this.y+8,w:34,h:10},this.D.dmg);
   if(this.t>0.16){if(--this.combo>0){face();this.go('windup',0.3)}else this.go('recover')}}
  else if(s==='bashW'){this.vx=0;face();if(this.t>0.45){this.go('bash');this.safeDash(this.face,170);SFX.heavy()}}
  else if(s==='bash'){this.vx=approach(this.vx,0,700*dt);this.strikeO({x:this.face>0?this.cx+2:this.cx-22,y:this.y,w:20,h:26},12,{unblock:true});if(this.t>0.22)this.go('recover',.15)}
  else if(s==='sweepW'){this.vx=0;face();if(this.t>0.75){this.go('sweep');SFX.heavy()}}
  else if(s==='sweep'){this.vx=0;if(this.t<0.2)this.strike({x:this.face>0?this.cx-6:this.cx-40,y:this.y-14,w:46,h:40},24);if(this.t>0.26){G.addShake(2);this.go('recover',-.15)}}
  else if(s==='chargeW'){this.vx=0;face();if(this.t>0.6){this.go('charge');SFX.thrust()}}
  else if(s==='charge'){this.safeDash(this.face,175);this.strike({x:this.face>0?this.cx:this.cx-34,y:this.y+8,w:34,h:10},this.D.dmg);if(this.t>0.7||this.vx===0||this.hitDone){this.vx=0;this.go('recover',-.2)}}
  else if(s==='recover'){this.vx=approach(this.vx,0,800*dt);if(this.t>0.7){this.state='chase';this.cd=rand(.4,1)}}
  else if(s==='stagger'){this.vx=approach(this.vx,0,300*dt);if(this.t>0.4)this.state='chase'}}
}

// ================= PROJECTILES & HAZARDS =================
function updateProj(dt){const p=G.player;
 for(const q of G.proj){if(q.wait>0){q.wait-=dt;q.t=(q.t||0)+dt;continue}q.life-=dt;q.vy+=(q.g||0)*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.t=(q.t||0)+dt;
  if(q.home&&q.t<1.6&&!q.friendly){const a=Math.atan2(p.cy-q.y,p.cx-q.x),sp=Math.hypot(q.vx,q.vy),c=Math.atan2(q.vy,q.vx),da=((a-c+Math.PI*3)%(Math.PI*2))-Math.PI,nc=c+clamp(da,-1.4*dt,1.4*dt);q.vx=Math.cos(nc)*sp;q.vy=Math.sin(nc)*sp}
  if(q.kind==='hook'){const out=q.t<0.55;if(!out){const b=q.owner;const a=Math.atan2(b.cy-12-q.y,b.cx-q.x);q.vx=Math.cos(a)*300;q.vy=Math.sin(a)*300;if(Math.hypot(b.cx-q.x,b.cy-12-q.y)<16)q.life=0}}
  if(q.ground){const tx=Math.floor((q.x+q.w/2+sign(q.vx)*8)/TILE),ty=Math.floor((q.y+q.h-2)/TILE);if(solidTile(tileAt(tx,ty)))q.life=0;
   if(!groundTile(tileAt(Math.floor((q.x+q.w/2)/TILE),Math.floor((q.y+q.h+4)/TILE))))q.life=0;
   if(Math.random()<.6)Parts.add(q.x+q.w/2,q.y+q.h,{c:pick(q.friendly?['#ff8a2a','#ffd080']:['#ff5a1a','#ffb040','#6a2a1a']),vy:-rand(40,120),vx:rand(-20,20),life:.35,s:2})}
  else if(q.kind!=='hook'&&solidTile(tileAt(Math.floor((q.x+q.w/2)/TILE),Math.floor((q.y+q.h/2)/TILE)))){q.life=0;Parts.burst(q.x,q.y,5,{c:'#cfc6b0',sp0:20,sp1:60,l0:.1,l1:.3})}
  if(q.friendly){for(const e of G.enemies)if(!e.dead&&!q.hits.has(e)&&ov(q,e)){q.hits.add(e);G.dealHit(e,q.dmg,sign(q.vx),{proj:1,brk:q.kind==='quake'},q.x);if(!q.pierce)q.life=0}
   const b=G.boss;if(b&&b.active&&!b.dead&&!q.hits.has(b)){const hb=b.hurtbox();if(hb&&ov(q,hb)){q.hits.add(b);G.dealHit(b,q.dmg,sign(q.vx),{proj:1},q.x);if(!q.pierce)q.life=0}}}
  else if(!p.dead&&ov(q,p)){const r=p.takeHit(q.dmg,q.x-q.vx*.05,1,null,{proj:q,unblock:q.kind==='wave'||q.kind==='sheep'||q.kind==='tide'});if(r==='hit'&&q.kind==='hook'&&q.owner&&q.owner.onHook)q.owner.onHook();if(r==='parry'&&!q.pierce&&q.kind!=='hook'){q.friendly=true;q.vx*=-1.3;q.vy=-Math.abs(q.vy)*.3-20;q.dmg*=2;q.hits=new Set();q.life=2}else if(r&&!q.pierce)q.life=0}}
 G.proj=G.proj.filter(q=>q.life>0)}
function drawProj(t){drawArtRings();for(const q of G.proj){const x=Math.round(q.x),y=Math.round(q.y);if(drawArtProj(q,x,y,t))continue;
 if(q.kind==='arrow'){ctx.save();ctx.translate(x+q.w/2,y+1);ctx.rotate(Math.atan2(q.vy,q.vx));R(-6,0,10,1,q.friendly?'#e8dcc0':'#b8a888');R(3,-1,3,3,'#d8d8e0');R(-7,-1,2,3,'#8a2a2a');ctx.restore()}
 else if(q.kind==='bolt'){ctx.save();ctx.translate(x+q.w/2,y+1);ctx.rotate(Math.atan2(q.vy,q.vx));R(-6,-.5,12,1.2,q.friendly?'#e8dcc0':'#5a5048');poly([6,-1.8,9.5,0,6,1.8],'#c8c8d0');R(-7,-1.4,2,2.8,'#7a1b24');ctx.restore()}
 else if(q.kind==='tide'){ctx.save();ctx.globalAlpha=.85;for(let i=0;i<4;i++){const hh=q.h*(.55+.45*Math.sin(t*20+i*1.7));R(x+i*4,y+q.h-hh,4,hh,i%2?'#7aa6b8':'#cfe6ee')}R(x,y+q.h-2,q.w,2,'#ffffff');ctx.restore()}
 else if(q.kind==='harpoon'){ctx.save();ctx.translate(x+q.w/2,y+1);ctx.rotate(Math.atan2(q.vy,q.vx));R(-9,-.7,16,1.4,q.friendly?'#e8dcc0':'#6a5440');poly([7,-2.4,12,0,7,2.4],'#c8c8d0');poly([7,-2.4,5,-3.6,6,-1],'#c8c8d0');ctx.restore()}
 else if(q.kind==='spark'){ctx.save();ctx.translate(x+4,y+4);ctx.globalCompositeOperation='lighter';circ(0,0,5,'rgba(255,200,120,.25)');circ(0,0,2.6,'#ffd080');circ(0,0,1.2,'#ffffff');ctx.restore();ctx.strokeStyle='rgba(210,235,240,.6)';ctx.lineWidth=.6;ctx.beginPath();ctx.arc(x+4,y+4,4.5,0,7);ctx.stroke()}
 else if(q.kind==='boulder'){ctx.save();ctx.translate(x+9,y+9);ctx.rotate((q.t||0)*6);blob([-9,-3,-5,-9,4,-8,9,-2,7,6,-2,9,-8,5],'#5a6a78');blob([-9,-3,-5,-9,4,-8,2,-3,-6,0],'#8a9aa8');R(-3,-6,5,2,'#e8f0f8');ctx.restore()}
 else if(q.kind==='shard'){ctx.save();ctx.translate(x+3,y+1);ctx.rotate(Math.atan2(q.vy,q.vx));poly([-5,0,0,-2,6,0,0,2],'#cfe6f6');R(-3,-.4,7,.8,'#ffffff');ctx.restore()}
 else if(q.kind==='note'){const k=Math.sin((q.t||0)*9)*.8;ctx.save();ctx.translate(x+3.5,y+3.5);ctx.globalCompositeOperation='lighter';circ(0,0,5+k,'rgba(120,190,240,.25)');circ(0,0,3,'#a8dcff');circ(0,0,1.6,'#ffffff');ctx.restore();R(x+5,y-3,1,6,'#d8f0ff');R(x+5,y-3,3,1,'#d8f0ff')}
 else if(q.kind==='sheep'){const b=Math.abs(Math.sin((q.t||0)*18+q.ph))*2,d=q.vx>0?1:-1;ctx.save();ctx.translate(x+7,y+13);ctx.scale(d,1);ctx.globalCompositeOperation='lighter';
  for(let i=0;i<4;i++){const f=Math.sin((q.t||0)*30+i*2)*1.5;R(-7+i*3,-15-f-b,2,6+f,i%2?'#ff6a1a':'#ffb040')}ctx.globalCompositeOperation='source-over';
  circ(-1,-7-b,5.2,'#3a2a22');circ(-3,-8-b,3.6,'#d8ccb4');circ(1,-8.4-b,3.4,'#e8dcc4');circ(-1,-6-b,3.4,'#cfc2a8');circ(5,-8.4-b,2.4,'#2a1e18');R(6,-9-b,.8,.8,'#ffb040');
  R(-5,-3,1.4,3,'#2a1e18');R(3,-3,1.4,3,'#2a1e18');ctx.restore()}
 else if(q.kind==='thorn'){ctx.save();ctx.translate(x+3,y+3);ctx.rotate(Math.atan2(q.vy,q.vx));ctx.globalCompositeOperation='lighter';R(-6,-1,10,3,'#7a3aaa');R(-3,-2,6,5,'#b070ff');R(1,-1,3,3,'#f0d8ff');ctx.restore()}
 else if(q.kind==='hook'){ctx.save();ctx.translate(x+6,y+6);ctx.rotate(q.t*16);R(-6,-1,12,2,'#6a4a2a');R(4,-5,2,6,'#8a6a3a');ctx.globalCompositeOperation='lighter';R(-2,-2,4,4,'#ff8a2a');ctx.restore();
  const b=q.owner;ctx.strokeStyle='rgba(120,90,60,.7)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(b.cx+b.face*14,b.cy-12);ctx.lineTo(x+6,y+6);ctx.stroke()}
 else if(q.kind==='quake'||q.kind==='wave'){ctx.globalCompositeOperation='lighter';const f=q.friendly||q.gold;for(let i=0;i<3;i++){const h=q.h*(0.6+0.4*Math.sin(t*30+i*2));R(x+i*4,y+q.h-h,4,h,q.gold?(i===1?'#fffaf0':'#ffd890'):i===1?(f?'#ffd080':'#ffb040'):(f?'#ff8a2a':'#ff4a1a'))}ctx.globalCompositeOperation='source-over'}
 else if(q.kind==='knife'){ctx.save();ctx.translate(x+4,y+1.5);ctx.rotate(Math.atan2(q.vy,q.vx)+(q.friendly?(q.t||0)*20:0));R(-4,-.6,3,1.2,'#2a1a12');poly([-1,-1.2,5,0,-1,1.2],'#d8dce4');R(-1,-.3,5,.5,'#ffffff');ctx.restore()}
 else if(q.kind==='orb'){const k=Math.sin((q.t||0)*12)*.8;ctx.save();ctx.translate(x+4,y+4);ctx.globalCompositeOperation='lighter';circ(0,0,7+k,q.friendly?'rgba(255,170,90,.25)':'rgba(255,230,150,.22)');circ(0,0,3.4,'#ffe8a8');circ(0,0,1.6,'#ffffff');
  // the warning arrow: which way it is turning to come at you
  const a=Math.atan2(q.vy,q.vx);ctx.rotate(a);ctx.fillStyle='rgba(255,240,200,.75)';ctx.beginPath();ctx.moveTo(11,0);ctx.lineTo(7,-2.6);ctx.lineTo(7.8,0);ctx.lineTo(7,2.6);ctx.fill();ctx.restore()}
 else if(q.kind==='crescent'){ctx.save();ctx.translate(x+q.w/2,y+q.h/2);ctx.scale(q.vx>0?1:-1,1);ctx.globalCompositeOperation='lighter';const hh=q.h/2;
  ctx.fillStyle='rgba(255,220,150,.3)';ctx.beginPath();ctx.ellipse(-2,0,9,hh+2,0,-Math.PI/2,Math.PI/2);ctx.fill();ctx.fillStyle='rgba(255,245,215,.85)';ctx.beginPath();ctx.ellipse(0,0,6,hh,0,-Math.PI/2,Math.PI/2);ctx.ellipse(-3,0,4,hh*.8,0,Math.PI/2,-Math.PI/2,true);ctx.fill();R(5,-hh*.6,1,hh*1.2,'#ffffff');ctx.restore()}
 else if(q.kind==='sblade'){ctx.save();ctx.translate(x+q.w/2,y+q.h/2);ctx.rotate(Math.atan2(q.vy,q.vx));ctx.globalCompositeOperation='lighter';ctx.globalAlpha=q.wait>0?.45+.4*Math.sin((q.t||0)*30):1;
  poly([-8,-1.6,8,-1.2,12,0,8,1.2,-8,1.6],'rgba(255,235,180,.85)');R(-8,-.4,18,.8,'#ffffff');R(-10,-3,2,6,'rgba(255,220,140,.9)');ctx.restore()}
 else if(q.kind==='rock'){R(x,y,q.w,q.h,'#4a4038');R(x,y,q.w,2,'#6a5a4a')}}}
function updateHaz(dt){const p=G.player;
 for(const h of G.haz){h.t+=dt;if(h.kind==='echo'){updateEcho(h,dt);continue}
  if(h.kind==='ring'){h.r+=h.spd*dt;const d=Math.hypot(p.cx-h.x,p.cy-h.y);if(!p.dead&&Math.abs(d-h.r)<9&&!h.hit){if(p.takeHit(h.dmg,h.x,1,null,{unblock:true}))h.hit=true}if(h.r>h.max)h.done=true;continue}
  if(h.kind==='scythe'||h.kind==='lamp'){h.x+=h.vx*dt;if(!p.dead&&ov(h,p)&&!h.hit){if(p.takeHit(h.dmg,h.x-h.vx,1,null,{unblock:true}))h.hit=true}const b=roomBounds(G.room);if(h.x<b.x-40||h.x>b.x+b.w+40)h.done=true;continue}
  const active=h.t>=h.warn&&h.t<h.warn+h.act;
  if(active&&!p.dead&&ov(h,p)&&!h.hit){if(p.takeHit(h.dmg,h.x+h.w/2,1,null,{unblock:true}))h.hit=!h.multi}
  if(h.kind==='fire'&&h.hit&&h.multi)h.hit=false;
  if(active&&h.kind==='ember'&&!h.boomed){h.boomed=true;SFX.fire();Parts.burst(h.x+h.w/2,h.y+h.h,14,{c:['#ff8a2a','#ffd080','#ff4a1a'],sp0:30,sp1:120,a0:Math.PI,a1:Math.PI*2,g:300})}
  if(active&&h.kind==='bolt'&&!h.boomed){h.boomed=true;SFX.thrust()}
  if(active&&h.kind==='ball'&&!h.boomed){h.boomed=true;SFX.boom();G.shake=Math.max(G.shake,4);Parts.burst(h.x+h.w/2,h.y+h.h,16,{c:['#2a2a2a','#ff8a2a','#cfe6ee'],sp0:30,sp1:130,a0:Math.PI,a1:Math.PI*2,g:400})}
  if(active&&h.kind==='pillar'&&!h.boomed){h.boomed=true;if(h.cold)SFX.whine();else SFX.note(true)}
  if(active&&h.kind==='icicle'&&!h.boomed){h.boomed=true;SFX.clank();Parts.burst(h.x+h.w/2,h.y+h.h,10,{c:['#e8f8ff','#9ac8e0'],sp0:30,sp1:90,a0:Math.PI,a1:Math.PI*2,g:300})}
  if(active&&h.kind==='rock'&&!h.boomed){h.boomed=true;SFX.boom();G.shake=Math.max(G.shake,3);Parts.burst(h.x+h.w/2,h.y+h.h,12,{c:['#4a4038','#6a5a4a'],sp0:30,sp1:100,a0:Math.PI,a1:Math.PI*2,g:400})}
  if(h.kind==='root'&&active&&!h.boomed){h.boomed=true;SFX.magic()}
  if(h.t>h.warn+h.act)h.done=true}
 G.haz=G.haz.filter(h=>!h.done)}
// a blade of light, point down, hanging over where it will fall
function sbladeAt(x,fy,h,al){ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=al;poly([x+h.w/2-2.4,fy,x+h.w/2+2.4,fy,x+h.w/2+1.2,fy+h.h-6,x+h.w/2,fy+h.h,x+h.w/2-1.2,fy+h.h-6],'rgba(255,235,180,.9)');R(x+h.w/2-.4,fy,.8,h.h-4,'#ffffff');R(x+h.w/2-4,fy+2,8,2,'rgba(255,220,140,.9)');ctx.restore()}
function drawHaz(t){for(const h of G.haz){if(h.kind==='echo'){drawEcho(h,t);continue}const x=Math.round(h.x),y=Math.round(h.y);const warn=h.t<h.warn,k=warn?h.t/h.warn:(h.t-h.warn)/h.act;
 if(h.kind==='ring'){if(h.r<=6)continue;const vio=h.col==='v',blu=h.col==='b',al=.8*(1-h.r/h.max)+.2;ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=vio?`rgba(210,150,255,${al})`:blu?`rgba(170,220,255,${al})`:`rgba(255,220,150,${al})`;ctx.lineWidth=5;ctx.beginPath();ctx.arc(h.x,h.y,h.r,0,7);ctx.stroke();
  ctx.strokeStyle=vio?'rgba(140,70,220,.5)':blu?'rgba(80,150,230,.5)':'rgba(255,140,60,.5)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(h.x,h.y,h.r-5,0,7);ctx.stroke();ctx.restore();continue}
 if(h.kind==='lamp'){ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createLinearGradient(x,0,x+h.w,0);g.addColorStop(0,'rgba(255,220,140,0)');g.addColorStop(.5,'rgba(255,235,180,.85)');g.addColorStop(1,'rgba(255,220,140,0)');ctx.fillStyle=g;ctx.fillRect(x-6,y-40,h.w+12,h.h+40);R(x+h.w/2-1,y-40,2,h.h+40,'#fffaf0');ctx.restore();continue}
 if(h.kind==='scythe'){ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle='#b070ff';ctx.globalAlpha=.85;ctx.beginPath();ctx.ellipse(x+h.w/2,y+h.h/2,h.w/2,h.h/2,0,0,7);ctx.fill();ctx.fillStyle='#f0d8ff';ctx.fillRect(x+4,y+h.h/2-1,h.w-8,2);ctx.restore();continue}
 if(warn){ctx.globalAlpha=.25+.5*k*(Math.sin(t*30)*.5+.5);const c=h.kind==='root'?'#b070ff':h.kind==='rock'?'#c8b8a0':h.gold||h.kind==='sblade'?'#ffe0a0':h.kind==='pillar'||h.kind==='icicle'||h.ice?'#8ac8ff':h.kind==='ball'?'#e8e0d0':'#ff6a2a';if(h.kind==='icicle'){ctx.globalAlpha=.25+.5*k*(Math.sin(t*30)*.5+.5);R(x,y+h.h-2,h.w,2,c);ctx.globalAlpha=1;continue}if(h.kind==='sblade'){ctx.globalAlpha=1;sbladeAt(x,y-110+Math.sin(t*4+x)*2,h,.55+k*.4);ctx.globalAlpha=.25+.5*k*(Math.sin(t*30)*.5+.5)}R(x,y+h.h-2,h.w,2,c);if(h.kind!=='root')R(x+h.w/2-1,y-120,2,h.h+118,c);ctx.globalAlpha=1;continue}
 if(h.kind==='root'){const rise=Math.min(1,k*4),cx=x+h.w/2,by=y+h.h;ctx.save();ctx.translate(cx,by);   // a grasping shadow hand
  const hh=h.h*rise;tseg(-3,0,Math.PI,hh*.55,9,7,'#2a1236',0);ctx.translate(0,-hh*.55);blob([-6,0,-6.5,-7,-2,-10,3,-9.5,6.5,-6,6,0],'#3a1a4a');
  for(let i=0;i<4;i++)strand(-4.5+i*3,-8.5,Math.PI+(i-1.5)*.22,hh*.4,3,i%2?'#3a1a4a':'#4a2260',(i-1.5)*-.5,4);strand(6,-4,Math.PI*.62,hh*.22,2.6,'#3a1a4a',-.6,3);
  ctx.globalCompositeOperation='lighter';circ(0,-5,5,'rgba(176,112,255,.25)');ctx.globalCompositeOperation='source-over';ctx.restore()}
 else if(h.kind==='icicle'){const rise=Math.min(1,k*5),hh=h.h*rise;poly([x,y+h.h,x+h.w/2,y+h.h-hh,x+h.w,y+h.h],'#cfe6f6');poly([x+h.w*.35,y+h.h,x+h.w/2,y+h.h-hh*.9,x+h.w*.55,y+h.h],'#ffffff')}
 else if(h.kind==='sblade')sbladeAt(x,y-110+Math.min(1,k*6)*110,h,1)
 else if(h.kind==='ember'&&h.ice){const fy=y-120+Math.min(1,k*5)*120;poly([x+h.w/2-4,fy,x+h.w/2+4,fy,x+h.w/2,fy+h.h],'#cfe6f6');R(x+h.w/2-1,fy,1,h.h*.7,'#ffffff')}
 else if(h.kind==='ember'){ctx.globalCompositeOperation='lighter';const fy=y-120+Math.min(1,k*5)*120;R(x+h.w/2-3,fy,6,h.h,'#ff6a1a');R(x+h.w/2-1,fy,2,h.h,'#fff0c0');ctx.globalCompositeOperation='source-over'}
 else if(h.kind==='bolt'){const fy=y-130+Math.min(1,k*6)*130;R(x+3,fy,1.4,h.h,'#5a5048');poly([x+1.4,fy+h.h-3,x+3.7,fy+h.h+2,x+6,fy+h.h-3],'#c8c8d0');R(x+1.6,fy,4,2,'#7a1b24')}
 else if(h.kind==='ball'){const fy=y-130+Math.min(1,k*6)*130;circ(x+h.w/2,fy+h.h/2,6,'#1e1e20');circ(x+h.w/2-2,fy+h.h/2-2,2,'#4a4a4e');R(x+h.w/2,fy-2,1,3,'#ffb040')}
 else if(h.kind==='pillar'){ctx.save();ctx.globalCompositeOperation='lighter';const a=1-k;ctx.fillStyle=h.gold?`rgba(255,225,150,${.5*a+.2})`:h.cold?`rgba(220,240,255,${.45*a+.15})`:`rgba(150,210,255,${.5*a+.2})`;ctx.fillRect(x,y,h.w,h.h);ctx.fillStyle=`rgba(240,250,255,${.8*a})`;ctx.fillRect(x+h.w/2-2,y,4,h.h);ctx.restore()}
 else if(h.kind==='rock'){const fy=y-110+Math.min(1,k*5)*110;R(x,fy,h.w,h.h,'#4a4038');R(x,fy,h.w,3,'#6a5a4a')}
 else if(h.kind==='fire'){ctx.globalCompositeOperation='lighter';for(let i=0;i<h.w;i+=3){const fh=4+Math.sin(t*14+i)*3+3;R(x+i,y+h.h-fh,3,fh,i%6?'#ff6a1a':'#ffb040')}ctx.globalCompositeOperation='source-over'}}}
