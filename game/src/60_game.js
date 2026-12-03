// ================= GAME =================
const SLOT_KEY=i=>'namelessflame_slot_'+i,META_KEY='namelessflame_meta';
const G={state:'title',save:null,player:null,room:null,enemies:[],proj:[],haz:[],objs:[],boss:null,cam:{x:0,y:0,_x:0,_y:0},shake:0,hitstop:0,slowT:0,fade:0,white:0,ui:null,time:0,
 banner:null,card:null,tip:null,shardPop:null,weaponPop:0,soulWarn:0,ftxt:[],perils:[],fx:[],near:null,fps:0,critters:[],lightning:0,hbPulse:0};
// Red "!" over an attacker: the move it is starting cannot be blocked. Roll.
G.peril=(e,dy=0)=>{G.perils.push({e,t:0,dy});SFX.peril();if(G.boss&&(e===G.boss||e===G.boss.o))SYNC.cue(G.boss,e);if(!G.save.flags.perilTip){G.save.flags.perilTip=1;showTip('peril')}};
G.addShake=n=>{const m=SET.shake==='off'?0:SET.shake==='reduced'?.4:1;G.shake=Math.max(G.shake,n*m);if(n>=5&&SYNC.inB)SYNC.land('shake')};
// The fight score follows the guardian (Music.drop/impact in 00e_music.js). A telegraphed attack (G.peril) empties the music;
// the moment it lands brings it back on a downbeat. Landing is the first of: its hitbox goes live (Boss.strike), a heavy shake
// from the guardian's own update, a new projectile or hazard (at the end of its warning, if it has one), or the move giving way
// to rest; never in its first 0.2 s. A hit taken in the air (a leap) waits for the landing. Dawnbreak always drops; other
// attacks at most every 9-13 s. Aldren's kneel after Dawnbreak hushes the score while the choice is open.
// each guardian's last and biggest move: the music always clears for it, and its hit brings the choir and bell
const SYNC_ULT={sallow:'witching',captain:'brandcharge',elda:'wildfire',aldren:'dawnbreak'};
// b: the guardian; a: the body making the attack (the guardian, or a part of it such as Odo)
const SYNC={b:null,a:null,s:'',why:'',inB:0,np:0,nh:0,wait:0,
 cue(b,a=b){if(!b.active||b.kneel||a.state==='riposte'||this.b)return;const big=SYNC_ULT[b.id]===a.state;
  if(Music.held){if(!Music.adopt(big?4.5:3))return;if(big)Music.big=true}   /* a phase drop still held lands on this attack */
  else if(!Music.drop({force:big&&Snd.ac&&Snd.ac.currentTime-Music.lastHit>1.5,gap:rand(9,13),max:big?4.5:3,big}))return;this.b=b;this.a=a;this.s=a.state;this.why='';this.wait=0},
 land(why){const b=this.b,a=this.a;if(!b||a.t<.2)return;this.b=this.a=null;this.why=why;Music.impact()},
 pre(){this.inB=1;this.np=G.proj.length;this.nh=G.haz.length},
 tick(dt){this.inB=0;const b=this.b,a=this.a,B=G.boss;if(B)Music.hush(B.id==='aldren'&&B.state==='spent'&&!B.kneel);if(!b)return;
  if(b!==B||b.kneel||b.dead||a.fallen||!G.player||G.player.dead){this.b=this.a=null;return}
  if(a.state!==this.s){if(PZ_REST.includes(a.state)||a.state==='stun'){this.b=this.a=null;this.why='next';Music.impact();return}this.s=a.state}   /* a follow-up move: still coming */
  if(a!==b)return;   /* a part of the guardian lands by its strike or its shake; what the rest of it throws is not this attack */
  let d=99;for(const q of G.proj.slice(this.np))if(!q.friendly)d=Math.min(d,q.wait||0);for(const h of G.haz.slice(this.nh))d=Math.min(d,(h.warn||0)+Math.max(0,-(h.t||0)));
  if(d<.1)this.land('spawn');else if(d<99&&!this.wait)this.wait=d;   /* it lands when its warning ends */
  if(this.wait>0){this.wait-=dt;if(this.wait<=0)this.land('timed')}}};
function newSave(){return{v:2,vit:0,end:0,might:0,level:1,shards:0,flasks:3,maxFlasks:3,bonusHp:0,bonusSt:0,bonusDmg:0,oathEmber:false,hasDJ:false,hasDash:false,hasGrapple:false,hasDive:false,hasClimb:false,hasShield:false,ore:0,wlv:{},flaskPow:0,hasBow:false,tp:0,talents:{},mercy:{},lockedHeal:false,
 weapons:['sword'],weapon:'sword',bosses:{},items:{},bought:{},flags:{},visited:{},talk:{},shrine:{room:'crypt'},echo:null,killed:{},time:0,deaths:0,lore:{},met:{},seen:{},roomName:'The Nameless Tomb',savedAt:0,ng:0,cleared:0,endings:{},arts:{},artSlots:[null,null,null],heroic:{},armour:'tunic',armours:['tunic']}}
function readMeta(){try{return JSON.parse(localStorage.getItem(META_KEY)||'{}')}catch(e){return{}}}
function writeMeta(m){try{localStorage.setItem(META_KEY,JSON.stringify(m))}catch(e){}}
function loadSlot(i){try{const s=localStorage.getItem(SLOT_KEY(i));if(!s)return null;return Object.assign(newSave(),JSON.parse(s))}catch(e){return null}}
function deleteSlot(i){try{localStorage.removeItem(SLOT_KEY(i))}catch(e){}const m=readMeta();if(m.last===i){m.last=[1,2,3].find(k=>k!==i&&loadSlot(k))||0;writeMeta(m)}}
function copySlot(a,b){try{const s=localStorage.getItem(SLOT_KEY(a));if(s)localStorage.setItem(SLOT_KEY(b),s)}catch(e){}}
(function migrate(){try{const old=localStorage.getItem('cinderwake_save_v2');if(old&&!localStorage.getItem(SLOT_KEY(1))){localStorage.setItem(SLOT_KEY(1),old);writeMeta({last:1})}}catch(e){}})();
function saveGame(){if(!G.save||!G.slot)return;const s=G.save;s.savedAt=Date.now();if(G.room)s.roomName=G.room.name;try{localStorage.setItem(SLOT_KEY(G.slot),JSON.stringify(s))}catch(e){}const m=readMeta();m.last=G.slot;writeMeta(m)}
function fmtTime(sec){sec=Math.floor(sec||0);const h=Math.floor(sec/3600),m=Math.floor(sec/60)%60;return h?`${h}h ${String(m).padStart(2,'0')}m`:`${m}m`}
function openUI(u){G.ui=u;Input.flush()}
function closeUI(){G.ui=null;Input.flush()}
function fmtBinds(s){return s.replace(/\{(\w+)\}/g,(_,a)=>'['+bindLabel(a)+']')}
function showTip(k,force){if(!SET.tips&&!force)return;const t=TIPS[k];if(!t)return;G.tip={text:t,t:0}}
// Ember Draughts: at most ten. Past that, every new one makes each draught heal 8% more instead. Returns true if a draught was added.
const FLASK_CAP=10;function addFlask(s){if(s.maxFlasks<FLASK_CAP){s.maxFlasks++;s.flasks=Math.min(s.maxFlasks,s.flasks+1);return true}s.flaskPow=(s.flaskPow||0)+1;return false}
function effMaxFlasks(){const s=G.save;return s.maxFlasks-(s.lockedHeal?1:0)}

// A boss fight seals its arena (r.fight). Nothing may carry that seal past a death, a load or a new game.
function unsealArenas(){for(const r of ROOM_LIST)r.fight=false;G.cine=null}
function startPlay(roomId,x,y){G.heroic=null;unsealArenas();G.state='play';G.player=new Player(x,y);G.room=null;enterRoom(ROOMS[roomId]);camUpdate(1,true);G.fade=1}
function newGame(slot){G.slot=slot;G.save=newSave();saveGame();Music.set('title');
 openUI(Cutscene(INTRO,()=>{const r=ROOMS.crypt;startPlay('crypt',r.start.x,r.start.y);G.fade=1;openUI(Dialog(WAKE.map(N)))}))}
function continueGame(slot){G.slot=slot;G.save=loadSlot(slot)||newSave();const r=ROOMS[G.save.shrine.room]||ROOMS.crypt;const sh=r.shrine||r.start;startPlay(r.id,sh.x+16,sh.y)}

function enterRoom(r,quiet){const s=G.save,prev=G.room,first=!s.visited[r.id];G.room=r;G.perils=[];s.visited[r.id]=true;if(!r.canvas)renderRoom(r);
 if(!r.veils){r.veils=[];for(let y=0;y<r.h;y++)for(let x=0;x<r.w;x++)if(r.t[y][x]==='V')r.veils.push([r.ox+x,r.oy+y])}
 G.enemies=[];G.proj=[];G.haz=[];G.objs=[];G.boss=null;r.fight=false;
 r.spawns.forEach((sp,i)=>{const k=r.id+':'+i;if(!s.killed[k])G.enemies.push(new Enemy(sp.type,sp.x,sp.y,k))});
 if(r.shrine)G.objs.push({kind:'shrine',x:r.shrine.x,y:r.shrine.y});
 const hero=G.heroic&&!G.heroic.won&&G.heroic.id===r.boss;   /* a Heroic echo fight: the room holds only the echo */
 for(const n of hero?[]:r.npcList){const w=NPC_WHEN[n.id];if(w&&!w(s))continue;const bid=NPC_BOSS[n.id];if(bid){const b=makeBoss(bid,n.x,n.y);b.kneel=bid==='gnasher';if(bid==='aldren')b.helmOff=true;G.objs.push({kind:'npc',id:n.id,x:n.x,y:n.y,boss:b})}else G.objs.push({kind:'npc',id:n.id,x:n.x,y:n.y})}
 for(const l of r.loreList)G.objs.push({kind:'lore',id:l.id,x:l.x,y:l.y});
 for(const it of r.itemList)if(!s.items[it.id])G.objs.push({kind:'item',id:it.id,type:it.type,n:it.n,x:it.x,y:it.y});
 if(s.echo&&s.echo.room===r.id)G.objs.push({kind:'echo',x:s.echo.x,y:s.echo.y});
 if(r.boss){if(!s.bosses[r.boss]||hero){G.boss=makeBoss(r.boss,r.bossPos.x,r.bossPos.y);if(hero)makeHeroic(G.boss)}
  else if(s.mercy[r.boss]==='spare'&&!NO_NPC.includes(r.boss)){const b=makeBoss(r.boss,r.bossPos.x,r.bossPos.y);b.kneel=!STANDING.includes(r.boss);G.objs.push({kind:'npc',id:r.boss,x:r.bossPos.x,y:r.bossPos.y,boss:b})}}
 Music.set(AREAS[r.area].music);Amb.set(r.area);spawnCritters(r);if(r.boss==='shadow'&&s.bosses.shadow&&!s.flags.revealed&&G.player)startReveal();
 if(!quiet){if(first||!prev||prev.area!==r.area)G.banner={text:r.name,t:0};G.fade=Math.max(G.fade,.5);if(first&&TIPS[r.id])showTip(r.id)}
 if(G.player&&prev&&prev!==r)G.player.safe=null;
 for(const o of ROOM_LIST)if(!o.canvas&&Math.abs(o.ox+o.w/2-(r.ox+r.w/2))<r.w/2+o.w/2+30&&Math.abs(o.oy+o.h/2-(r.oy+r.h/2))<r.h/2+o.h/2+20)renderRoom(o)}

function camUpdate(dt,snap){const p=G.player,r=G.room;const rx=r.ox*TILE,ry=r.oy*TILE,rw=r.w*TILE,rh=r.h*TILE;
 G.look=lerp(G.look||0,p.face*26+clamp(p.vx*.12,-16,16),1-Math.exp(-dt*3));
 let tx=p.cx-VW/2+G.look,ty=p.cy-VH/2-14+(p.vy>250?30:0);
 if(G.cine&&G.cine.b){const k=Math.min(1,G.cine.t/1.1),e=k*k*(3-2*k),b=G.cine.b;tx=lerp(tx,b.cx-VW/2,e*.85);ty=lerp(ty,b.cy-VH/2-10,e*.85)}
 tx=rw<=VW?rx+(rw-VW)/2:clamp(tx,rx,rx+rw-VW);ty=rh<=VH?ry+(rh-VH)/2:clamp(ty,ry,ry+rh-VH);
 if(snap){G.cam.x=tx;G.cam.y=ty;G.cam._x=tx;G.cam._y=ty}else{G.cam.x+=(tx-G.cam.x)*(1-Math.exp(-dt*9));G.cam.y+=(ty-G.cam.y)*(1-Math.exp(-dt*(p.vy>250?12:7)))}}

G.dealHit=(t,dmg,dir,o,sx)=>{o=o||{};if(T('c5')&&t.burn>0)dmg*=1.15;const res=t.hurt(dmg,dir,o);if(T('c5')&&o.heavy&&res!=='kill'&&res!=='block'&&res!=='none'){t.burn=3;t.bt=.5}if(res==='block'){SFX.clang();G.hitstop=.04;return}if(res==='none')return;
 const p=G.player;p.soul=Math.min(100,p.soul+(o.art?2:o.proj?3:o.small?4:(o.brk?11:7))*(T('c1')?1.4:1));SFX.hit();if(o.heavy)SFX.heavy();if(!o.tick){G.hitstop=Math.max(G.hitstop,o.heavy?.1:o.brk?.08:.05);G.addShake(o.heavy?5:o.brk?4:2)}   /* rapid ticks (Inferno) do not stop time */
 if(!o.proj&&T('c2')&&Math.random()<.2&&res!=='kill'){t.burn=3;t.bt=.5}
 G.fx.push({x:t.cx-dir*Math.min(10,t.w*.35),y:t.cy-3,t:0,big:!!(o.heavy||o.brk),dir});if(o.heavy&&t.maxHp>=500&&SET.flash)G.white=Math.max(G.white,.22);
 Parts.burst(t.cx,t.cy,9,{c:['#fff0c0','#ffb060','#7a0e18'],sp0:40,sp1:150,l0:.1,l1:.3,g:200});Parts.burst(t.cx,t.cy-2,5,{c:'#ffffff',sp0:120,sp1:260,l0:.05,l1:.12,s:1.5,keep:1});
 if(SET.dmgNums)G.ftxt.push({x:t.cx+rand(-5,5),y:t.y-2,text:String(Math.round(dmg)),t:0,c:o.brk?'#ffd080':'#ffffff',dmg:1});
 if(!G.save.flags.soulTip&&p.soul>=40){G.save.flags.soulTip=1;showTip('soul')}};
G.addShards=(n,x,y)=>{G.save.shards+=n;G.shardPop={n:(G.shardPop&&G.shardPop.t<1.2?G.shardPop.n:0)+n,t:0};
 for(let i=0;i<Math.min(12,2+n/8);i++)Parts.add(x,y,{c:'#ffd080',vx:rand(-60,60),vy:rand(-120,-40),g:200,life:rand(.4,.8),s:1.5,keep:1});SFX.shard()};
G.respawnSafe=()=>{const p=G.player,sf=p.safe;G.fade=1;if(sf&&sf.room===G.room.id){p.x=sf.x;p.y=sf.y}else{const r=ROOMS[G.save.shrine.room],sh=r.shrine;if(r!==G.room)enterRoom(r);p.x=sh.x+11;p.y=sh.y-p.h}
 p.vx=p.vy=0;p.state='normal';p.inv=1;p.cape=null;camUpdate(1,true)};
// ---------- Boss intro cutscene ----------
// The arena seals, black bars close in, the camera travels to the boss, it shows its signature move, its name comes up,
// and it speaks. Then the bars open and the fight starts. Confirm or attack skips ahead to the dialogue.
const INTRO_POSE={brann:['flock','bellshake'],sallow:['lullaby','lullaby'],ossian:['toll','bell'],gnasher:['howl','roar'],captain:['horn','horn'],
 morrow:['anchor','chain'],matron:['requiem','note'],elda:['beam','rise'],twins:['throw','thrust'],gullet:['lure','magic'],
 corvin:['whirl','chain'],shadow:['guard','parry'],aldren:['stance','bell']};
function startBoss(){const b=G.boss,r=G.room;r.fight=true;G.fight={b,hurt:0,heals:0};SFX.boom();G.addShake(4);G.cine={b,t:0};G.bars=G.bars||0;Music.set(null);const p=G.player;p.vx=0;if(p.state!=='normal')p.state='normal'}
function updateCine(dt){const c=G.cine,b=c.b;c.t+=dt;if(c.scene){c.scene(dt,c);return}
 if(c.t>.9&&!c.posed){c.posed=1;const pz=INTRO_POSE[b.id];if(pz){b.state=pz[0];b.t=0;b.hitDone=true;if(SFX[pz[1]])SFX[pz[1]]()}}
 if(c.t>1.7&&!c.carded){c.carded=1;G.card={name:b.D.name,title:b.heroic?'Heroic Echo':b.D.title,t:0};SFX.roar();G.addShake(5)}
 if(c.t>3.6||(c.t>.4&&(Input.confirm()||Input.pressed.attack))){Input.flush();if(!c.carded)G.card={name:b.D.name,title:b.heroic?'Heroic Echo':b.D.title,t:0};
  openUI(Dialog(b.heroic?[HEROIC_INTRO(b.D)]:BOSSLINES[b.id].intro,()=>{G.cine=null;b.state=b.D.fly?'float':'walk';if(b.id==='gullet')b.state='swim';b.t=0;b.hitDone=false;b.active=true;b.cool=1;Music.set(BOSS_MUSIC[b.id]||'boss')}))}}
// each chapter's guardians have their own fight theme; Chapter I's use 'boss'
const BOSS_MUSIC={morrow:'boss2',matron:'boss2',twins:'boss2',gullet:'boss2',elda:'boss2',
 kerrin:'boss3',stag:'boss3',sentinel:'boss3',hroth:'boss3',isolde:'boss3',corvin:'boss4',shadow:'boss4',aldren:'finale'};
function startBossNow(){const b=G.boss;G.cine=null;b.active=true;b.cool=1}
G.onBossKneel=b=>{if(b.heroic)return b.take();const L=BOSSLINES[b.id].kneel;if(b.D.nomercy)return openUI(Dialog(L,()=>b.take()));   // the Shadow: no choice, it comes home
 if(b.id==='aldren')return openUI(Dialog(L,()=>openUI(FinalMenu(b))));openUI(Dialog(L,()=>openUI(MercyMenu(b))))};
function MercyMenu(b){const Rw=REWARDS[b.id];return Menu('Their flame is yours',()=>[
 {label:'Take the flame',sub:`Full power: ${Rw.take}`,act:()=>{closeUI();b.take()}},
 {label:'Spare them',sub:'They live. Your choice will be remembered.',act:()=>{closeUI();b.spare()}}],{sub:true,w:640,noBack:true,header:()=>'What remains of their fire waits for your hand.'})}
G.onBossDefeated=(b,choice)=>{if(b.heroic)return heroicWon(b);const s=G.save,Rw=REWARDS[b.id];if(G.fight&&G.fight.b===b&&!G.fight.hurt)Ach.give('FLAWLESS');s.bosses[b.id]=true;s.seen[b.id]=1;s.mercy[b.id]=choice;G.room.fight=false;G.boss=null;
 G.addShards(choice==='take'?b.D.shards:Math.round(b.D.shards*.5),b.cx,b.cy);Rw.apply(s);s.ore=(s.ore||0)+1;if(choice==='take')Rw.takeApply(s);saveGame();
 if(choice==='spare'&&!NO_NPC.includes(b.id)){const nb=makeBoss(b.id,G.room.bossPos.x,G.room.bossPos.y);nb.kneel=!STANDING.includes(b.id);G.objs.push({kind:'npc',id:b.id,x:G.room.bossPos.x,y:G.room.bossPos.y,boss:nb})}
 G.white=.6;SFX.pickup();Parts.burst(G.player.cx,G.player.cy,40,{c:['#ffd080','#ff8a2a','#fff0c0'],sp0:30,sp1:140,l0:.4,l1:1.1,keep:1});
 const pop=Object.assign({},Rw,{gain:fmtBinds(Rw.gain)+(choice==='take'?'\n'+Rw.take:'')+'\n+1 Cinder Ore'});
 openUI(Dialog(BOSSLINES[b.id][choice],()=>openUI(Popup(pop,()=>{Music.set(AREAS[G.room.area].music);G.card={big:choice==='take'?'FLAME RECLAIMED':'MERCY SHOWN',t:0};
  if(b.id==='sallow')openUI(Cutscene(VISION,()=>openUI(Cutscene(chapterEnd(),()=>Music.set(AREAS[G.room.area].music))),{music:'vision',white:true}));
  if(b.id==='elda')openUI(Cutscene(VISION2,()=>openUI(Cutscene(chapterEnd2(),()=>Music.set(AREAS[G.room.area].music))),{music:'vision',white:true}));
  if(b.id==='isolde')openUI(Cutscene(VISION3,()=>openUI(Cutscene(chapterEnd3(),()=>Music.set(AREAS[G.room.area].music))),{music:'vision',white:true}));
  if(b.id==='shadow')startReveal()}))))};
function respawn(){const s=G.save,p=G.player,hero=!!G.heroic;G.heroic=null;s.deaths++;let ex=p.cx,ey=p.by;if(p.safe&&p.safe.room===G.room.id){ex=p.safe.x+5;ey=p.safe.y+p.h}else ey=floorBelow(p.cx,p.cy);
 if(!SET.keepAsh&&!hero){   /* falling to a Heroic echo costs nothing */s.echo={room:G.room.id,x:ex,y:ey,n:s.shards};s.shards=0;s.lockedHeal=true}s.killed={};s.flasks=effMaxFlasks();
 const r=ROOMS[s.shrine.room]||ROOMS.crypt,sh=r.shrine||r.start;saveGame();unsealArenas();G.boss=null;G.player=new Player(sh.x+16,sh.y);G.room=null;enterRoom(r,true);camUpdate(1,true);G.fade=1;
 if(!s.flags.echoTip){s.flags.echoTip=1;G.tip={text:'Your Ash Shards and one Ember Draught lie where you fell. Reclaim them before you fall again.',t:0}}}
function rest(){Music.sting('rest');const s=G.save,p=G.player;s.flags.unbroken=0;p.hp=p.maxHp();p.hpGhost=p.hp;p.st=p.maxSt();s.flasks=effMaxFlasks();s.killed={};s.shrine={room:G.room.id};SFX.shrine();if(SET.flash)G.white=.45;
 enterRoom(G.room,true);saveGame();Parts.burst(G.room.shrine.x,G.room.shrine.y-24,30,{c:['#ffd080','#ff8a2a','#fff0c0'],sp0:20,sp1:80,g:-40,l0:.5,l1:1.2,keep:1});openUI(ShrineMenu())}
// Story stage: Chapter I's two great bosses, then Chapter II's three. Chapter II NPCs start counting at 2 (NPCOFF).
function stage(){const s=G.save;return['brann','sallow','morrow','matron','elda','kerrin','stag','isolde','corvin','shadow'].filter(b=>s.bosses[b]).length}
const NPCOFF={tobin_c:2,agna_c:2,agna_d:5,agna_k:8,corvin:9};
// Bosses that stay where you spared them (standing, or kneeling), and those that leave no one behind
const STANDING=['ossian','captain','morrow','matron','elda','twins','kerrin','isolde','corvin'],NO_NPC=['sallow','gullet','shadow','aldren'];
// Who is where, and when. Tobin and Agna follow you to the coast; spared bosses turn up later as witnesses.
const NPC_WHEN={tobin:s=>!s.visited.saltgate,agna:s=>!s.visited.nave,agna_c:s=>!s.visited.cloister,morrow_c:s=>s.mercy.morrow==='spare',matron_c:s=>s.mercy.matron==='spare',tobin_c:s=>!s.bosses.elda,tobin_l:s=>!!s.bosses.elda,
 captain_c:s=>s.mercy.captain==='spare',aldren_n:s=>s.ending==='ash',ossian_c:s=>s.mercy.ossian==='spare',gnasher_c:s=>s.mercy.gnasher==='spare'};
const NPC_BOSS={aldren_n:'aldren',captain_c:'captain',ossian_c:'ossian',gnasher_c:'gnasher',morrow_c:'morrow',matron_c:'matron'};
function talk(id){const s=G.save;
 if(id==='wynn'&&s.flags.wynn)return openUI(Dialog([N('Corporal Wynn is gone. His hand still grips a dented shield painted with a rising sun.')]));
 const sets=id==='tobin_l'?TOBIN_AFTER[s.mercy.elda||'spare']:NPCTALK[id],st=sets[Math.min(Math.max(0,stage()-(NPCOFF[id]||0)),sets.length-1)],key=id+stage(),n=s.talk[key]||0,lines=n===0||st.length===1?st[0]:st[1+(n-1)%(st.length-1)];s.talk[key]=n+1;s.met[id]=1;
 openUI(Dialog(lines.map(t=>[NPCNAME[id],t]),()=>{if(id==='pell'||id==='pell_c')openUI(ShopMenu());if(id==='wynn'){s.flags.wynn=1;saveGame()}}))}
function interact(o){if(o.kind==='shrine')rest();else if(o.kind==='npc')talk(o.id);else if(o.kind==='lore'){const first=!G.save.lore[o.id];
  if(o.id==='nave_relic'){const p=G.player;p.hp=Math.max(1,p.hp-8);p.flash=.2;SFX.fire();G.addShake(3);Parts.burst(p.cx+p.face*6,p.cy-4,14,{c:['#ffd080','#ff8a2a','#fff0c0'],sp0:20,sp1:80,l0:.2,l1:.5})}G.save.lore[o.id]=1;openUI(Dialog((o.id==='gallery_portrait'&&G.save.flags.revealed?PORTRAIT_AFTER:LORE[o.id]).map(t=>['',t]),()=>{if(first){G.ftxt.push({x:o.x,y:o.y-30,text:'Added to Journal',t:0,c:'#c8b890'})}}))}}
function touchObj(o){const s=G.save;
 if(o.kind==='echo'){o.gone=true;const n=s.echo?s.echo.n:0;s.echo=null;if(s.lockedHeal){s.lockedHeal=false;s.flasks=Math.min(s.maxFlasks,s.flasks+1)}G.addShards(n,o.x,o.y-10);SFX.pickup();
  G.ftxt.push({x:o.x,y:o.y-20,text:'RECLAIMED',t:0,c:'#ffd080'});saveGame()}
 else if(o.kind==='item'){o.gone=true;s.items[o.id]=true;SFX.pickup();
  if(o.type==='fragment'){const more=addFlask(s);openUI(Popup({name:'Ember Fragment',desc:'A sliver of old fire, warm as a heartbeat.',gain:more?'+1 Ember Draught (healing charge)':'Your Ember Draughts heal 8% more'}))}
  else if(o.type==='sigil3'){s.tp+=3;openUI(Popup({name:'Greater Ember Sigil',desc:'A great rune of old fire, burned deep into the stone where only someone who came back for it would look.',gain:'+3 Talent points'}))}
  else if(o.type==='sigil'){s.tp++;openUI(Popup({name:'Ember Sigil',desc:'A rune of old fire, burned into stone. Touching it, you remember a way of fighting you never learned.',gain:'+1 Talent point'}))}
  else if(o.type==='ore'){s.ore=(s.ore||0)+1;openUI(Popup({name:'Cinder Ore',desc:'A lump of dark ore, still warm, as if it had been near the Prince\'s fire.',gain:'+1 Cinder Ore. Reinforce a weapon with it at a shrine.'}))}
  else if(o.type==='ashes'){G.addShards(o.n||200,o.x,o.y-10);openUI(Popup({name:'Pouch of Ash',desc:o.desc||'A soldier\'s savings, kept for after the war.',gain:`+${o.n||200} Ash Shards`}))}
  else if(o.type==='armour'){const a=o.id.slice(4);s.armours=s.armours||['tunic'];if(!s.armours.includes(a))s.armours.push(a);openUI(Popup({name:ARMOUR[a].name,desc:ARMOUR_FIND[a]||'',gain:fmtBinds(`${WEIGHT[ARMOUR[a].w].name} armour. Wear it from the Inventory ({map}).`)}))}
  else if(o.type==='weapon'){const w=o.id.slice(4);if(!s.weapons.includes(w))s.weapons.push(w);openUI(Popup({name:WEAPONS[w].name,desc:WEAPON_FIND[w]||'',gain:fmtBinds(`New weapon. Equip it from the Inventory ({map}). Skill: ${WEAPONS[w].skill}.`)}))}
  else if(o.type==='bow'){s.hasBow=true;openUI(Popup({name:"Hunter's Bow",desc:'A Dawnguard longbow, its string still taut. Its owner did not need it any more.',gain:fmtBinds('Fire arrows with {bow}. Costs a little stamina.')}))}saveGame()}}
function chapterEnd2(){const s=G.save,sp=Object.values(s.mercy).filter(v=>v==='spare').length,left=['twins','gullet'].filter(b=>!s.bosses[b]).length;
 return['CHAPTER II: THE DROWNED COAST\nComplete',s.mercy.elda==='spare'?'The lamp still burns at the end of the coast. Its beam follows you down the cliff path, the way a mother watches a child to the end of the street.':'The lighthouse is dark. Ships will wreck on this coast now. You carry its light inside you, and it does not feel stolen.',
  `You have shown mercy ${sp} time${sp===1?'':'s'}. The Drowned Coast will remember.`,'North, above the clouds, lies Hallowmere and the Frost Peaks. Somewhere ahead, the golden knight is climbing too.',
  left?`The road climbs from the lighthouse into the snow.\n${left===2?'Two hidden guardians still wait':'One hidden guardian still waits'} beneath Saltmere.`:'The road climbs from the lighthouse into the snow.\nEvery guardian of the coast has fallen.']}
function chapterEnd3(){const s=G.save,sp=Object.values(s.mercy).filter(v=>v==='spare').length,left=['hroth','sentinel'].filter(b=>!s.bosses[b]).length;
 return['CHAPTER III: THE FROST PEAKS\nComplete',s.mercy.isolde==='spare'?'The bell rang once, softly, as you went down the tower. She did not come to the window. She did not need to.':'The bell rang once as you went down. The bell-tower is empty now, and very quiet.',
  `You have shown mercy ${sp} time${sp===1?'':'s'}. The mountain will remember.`,'Below the peaks, on its cliff above the sea, the castle waits. The golden knight is already inside. So is everything you have been carrying back.',
  left?`From the bell-tower ledge a rope bridge crosses to the castle.\n${left===2?'Two hidden guardians still wait':'One hidden guardian still waits'} in the peaks.`:'From the bell-tower ledge a rope bridge crosses to the castle.\nEvery guardian of the peaks has fallen.']}
function chapterEnd(){const s=G.save,left=['ossian','gnasher','captain'].filter(b=>!s.bosses[b]).length,sp=Object.values(s.mercy).filter(v=>v==='spare').length;
 return['CHAPTER I: THE CINDER MARCH\nComplete','The Shepherd and the Witch are fallen. Their flames burn in you now, and you are more yourself than you have been since Corran.',
  `You have shown mercy ${sp} time${sp===1?'':'s'}. The March will remember.`,'East lies the Drowned Coast. Beyond it, the Prince\'s castle. And somewhere on that road, a stranger in golden armour wears your colours.\n\nYou follow.',
  left?`The coast road opens past the mill.\n${left===2?'Two hidden guardians still wait':'One hidden guardian still waits'} in the March.`:'The coast road opens past the mill.\nEvery guardian of the March has fallen.']}

// ---------- Chapter IV: the reveal, the wall, the endings ----------
// The true ending needs Saint Elda and Lady Isolde spared, and at least half of the other guardians you defeated.
function mercyMet(s){const m=s.mercy;if(m.elda!=='spare'||m.isolde!=='spare')return false;const o=Object.keys(m).filter(b=>!['elda','isolde','shadow','aldren'].includes(b));return o.filter(b=>m[b]==='spare').length*2>=o.length}
// A scripted scene: the boss intro's black bars and camera, with a function that runs it frame by frame
function scene(fn,focus){G.cine={scene:fn,t:0,b:focus};G.bars=G.bars||0}
const midOf=(a,b,dy=0)=>({get cx(){return(a.cx+b.cx)/2},get cy(){return a.cy+dy}});
// After the Shadow: Aldren walks in, takes off his helm and says your name. The fourth memory. Then he goes to the wall.
function startReveal(){const p=G.player,rb=roomBounds(G.room),a=makeBoss('aldren',rb.x+rb.w-40,floorY());a.face=-1;
 const o={kind:'npc',id:'aldren_r',x:a.cx,y:a.by,boss:a,actor:1};G.objs.push(o);p.vx=0;p.state='normal';Music.set(null);
 scene((dt,c)=>{c.st=c.st||0;
  if(c.st===0){if(c.t>.8){a.state='walk';a.vx=-62;a.face=-1;a.x+=a.vx*dt;if(Math.abs(a.cx-p.cx)<50||c.t>7){c.st=1;c.t0=c.t;a.vx=0;a.state='idle';p.face=a.cx>p.cx?1:-1}}}
  else if(c.st===1){if(c.t>c.t0+.9&&!a.helmOff){a.helmOff=true;SFX.clank()}
   if(c.t>c.t0+1.8){c.st=2;openUI(Dialog(REVEAL_LINES.slice(0,2),()=>openUI(Cutscene(VISION4,()=>{Music.set(null);openUI(Dialog(REVEAL_LINES.slice(2),()=>{c.st=3;c.t0=c.t;G.save.flags.revealed=1;saveGame()}))},{music:'vision',white:true}))))}}
  else if(c.st===3){a.state='walk';a.vx=70;a.face=1;a.x+=a.vx*dt;a.alpha=Math.max(0,1-(c.t-c.t0)/1.6);if(c.t>c.t0+1.7){o.gone=true;G.cine=null;Music.set(AREAS[G.room.area].music)}}
  o.x=a.cx;o.y=a.by},midOf(a,p,-10))}
// Holding {interact} while Aldren is spent after a Dawnbreak: you plant your sword and kneel.
G.lowerSword=b=>{const p=G.player,ok=mercyMet(G.save);b.active=false;b.state='walk';b.noGrav=false;G.haz=[];G.proj=G.proj.filter(q=>q.friendly);for(const e of G.enemies)if(e.summon)e.dead=true;
 p.state='kneel';p.vx=0;p.t=0;SFX.clank();Music.set(null);
 scene((dt,c)=>{c.st=c.st||0;b.face=p.cx<b.cx?-1:1;
  if(c.st===0){if(Math.abs(b.cx-p.cx)>36&&c.t<4){b.vx=b.face*80;b.state='walk'}else{b.vx=0;b.state='held';c.st=1;c.t0=c.t;SFX.rise()}}
  else if(c.st===1&&c.t>c.t0+1.5){c.st=2;c.t0=c.t;if(ok){b.state='lower';b.helmOff=true;SFX.bell()}else{b.state='strike';SFX.heavy();G.addShake(10);G.white=SET.flash?1:.4}}
  else if(c.st===2&&c.t>c.t0+(ok?2.8:1.2)){G.cine=null;finale(ok?'ash':'fall','lower')}},midOf(b,p,-6))};
function FinalMenu(b){return Menu('His flame is yours',()=>[
 {label:'Take his flame',sub:'End it. Everything that was yours, and his.',act:()=>{closeUI();b.done=true;finaleBeat(b,'take')}},
 {label:'Spare him',sub:'Lay down the blade.',act:()=>{closeUI();b.done=true;finaleBeat(b,'spare')}}],{sub:true,w:640,noBack:true,header:()=>'Aldren kneels on the broken wall, in the rain.'})}
function finaleBeat(b,path){const p=G.player,kind=path==='take'?'tyrant':mercyMet(G.save)?'ash':'fall';
 scene((dt,c)=>{if(path==='take'){b.alpha=Math.max(.25,1-c.t/2);if(Math.random()<.7)Parts.add(b.cx+rand(-8,8),b.cy+rand(-14,14),{c:pick(['#fff0c0','#ffd080']),vx:(p.cx-b.cx)*1.6,vy:(p.cy-b.cy)*1.6-20,life:.6,s:1.5})}
  if(c.t>2.2){G.cine=null;finale(kind,path)}},midOf(b,p))}
function finale(kind,path){const s=G.save,E=ENDINGS[kind];if(G.fight&&G.fight.b&&G.fight.b.id==='aldren'){if(!G.fight.heals)Ach.give('NO_DRAUGHT');if(path!=='lower'&&!G.fight.hurt)Ach.give('FLAWLESS')}s.bosses.aldren=true;s.seen.aldren=1;s.mercy.aldren=path==='take'?'take':'spare';s.ending=kind;s.endings=s.endings||{};s.endings[kind]=1;s.cleared=(s.cleared||0)+1;saveGame();
 openUI(Cutscene([...(E.pages[path]||[]),...E.pages.common,E.title,E.epilogue],()=>openUI(CreditsUI(kind)),{music:'ending',white:kind==='ash',big:[E.title]}))}
// Credits: the maker, and thanks to whoever played. Then back into the world.
const CRED_T=4.5;
function CreditsUI(kind){const end=CREDITS.length*CRED_T;return{t:0,update(dt){this.t+=dt;const go=Input.confirm()||Input.pressed.attack||Input.pressed.jump||Input.pressed.interact;
  if(this.t>end+1.5&&go){closeUI();afterEnding(kind)}else if(this.t>1&&this.t<end&&(go||Input.back()))this.t=Math.ceil(this.t/CRED_T)*CRED_T},
 draw(){uiRect(0,0,UW,UH,'#050306');const i=Math.floor(this.t/CRED_T),k=(this.t%CRED_T)/CRED_T;
  for(let j=0;j<30;j++){const x=(hash2(j,1)*UW+G.time*8*(hash2(j,2)-.5)+UW)%UW,yy=UH-((G.time*18*hash2(j,3)+hash2(j,4)*UH)%(UH+20));uiRect(x,yy,2,2,'rgba(255,150,70,.45)')}
  if(i<CREDITS.length){const a=k<.2?k/.2:k>.82?Math.max(0,(1-k)/.18):1,ls=CREDITS[i].split('\n');let y=275-ls.length*22;for(const l of ls){const name=i===1&&l!=='A game by';txt(l,UW/2,y,{size:i===0?34:name?32:20,align:'center',a,w:i===0||name?700:400,c:i===0||name?'#ffcf8a':'#e8dcc8'});y+=46}}
  else{const a=Math.min(1,(this.t-end)*1.2);txt(ENDINGS[kind].title,UW/2,220,{size:24,align:'center',a,w:700,c:'#ffcf8a'});txt('Your story is saved.',UW/2,276,{align:'center',a,c:'#d8cbb8'});
   txt('New Game+ waits on the title screen, whenever you want it.',UW/2,306,{align:'center',a,c:'#a89880'});if(this.t>end+1.5)txt('Press any button to return to the March',UW/2,400,{align:'center',a:.6+Math.sin(G.time*3)*.3,c:'#ffe0b0'})}}}}
function afterEnding(kind){const s=G.save;s.shrine={room:'castlegate'};s.killed={};s.lockedHeal=false;s.flasks=s.maxFlasks;s.echo=null;saveGame();unsealArenas();G.boss=null;
 const r=ROOMS.castlegate,sh=r.shrine;G.player=new Player(sh.x+16,sh.y);G.room=null;enterRoom(r,true);camUpdate(1,true);G.fade=1;
 G.tip={text:'The March is still yours to walk. New Game+ starts from the title screen: keep your level, talents and weapons, and every guardian waits again, stronger.',t:0}}
// New Game+: keep what you grew into, lose what you found. Guardians and foes are tougher each time (BOSS_NG / ENEMY_NG).
function newGamePlus(i){const o=loadSlot(i),s=newSave();
 for(const k of['level','vit','end','might','bonusHp','bonusSt','bonusDmg','wlv','ore','tp','talents','arts','artSlots','weapons','weapon','maxFlasks','flaskPow','bought','hasBow','shards','lore','seen','endings','cleared','time','deaths','heroic','armour','armours'])if(o[k]!==undefined)s[k]=JSON.parse(JSON.stringify(o[k]));
 s.ng=(o.ng||0)+1;s.flasks=s.maxFlasks;
 G.slot=i;G.save=s;saveGame();Input.flush();startPlay('crypt',ROOMS.crypt.start.x,ROOMS.crypt.start.y);G.banner={text:'New Game+'+(s.ng>1?s.ng:''),t:0}}

// ---------- UI: dialog / popup / cutscene ----------
function Dialog(lines,onDone){lines=lines.map(l=>Array.isArray(l)?{who:l[0],text:l[1]}:(typeof l==='string'?{who:'',text:l}:l));
 const spd={slow:30,normal:60,fast:130,instant:1e5}[SET.textSpeed]||60;
 return{i:0,ch:0,update(dt){const L=lines[this.i];this.ch+=dt*spd;
  if(Input.confirm()||Input.pressed.attack||Input.pressed.jump||Input.pressed.interact){if(this.ch<L.text.length)this.ch=L.text.length;else{this.i++;this.ch=0;SFX.menu();if(this.i>=lines.length){closeUI();onDone&&onDone()}}}},
 draw(){const L=lines[this.i];if(!L)return;const w=Math.min(880,UW-80),x=UW/2-w/2;panel(x,380,w,144);let y=416;
  if(L.who){txt(L.who,x+34,y,{c:'#e8a860',w:600});y+=28}
  const ls=wrapText(L.text,w-70,16);let left=Math.floor(this.ch);for(const l of ls){if(left<=0)break;txt(l.slice(0,left),x+34,y,{c:L.who?'#eadfcf':'#cfc2d8'});left-=l.length+1;y+=24}
  if(this.ch>=L.text.length&&Math.floor(G.time*3)%2)txt('▼',x+w-36,506,{c:'#e8a860'})}}}
function Popup(Rw,onDone){return{t:0,update(dt){this.t+=dt;if(this.t>.7&&(Input.confirm()||Input.back()||Input.pressed.attack)){closeUI();onDone&&onDone()}},
 draw(){const k=Math.min(1,this.t*3),cx=UW/2;uiRect(0,0,UW,UH,`rgba(0,0,0,${.6*k})`);panel(cx-320,140,640,270,.95*k);txt('— OBTAINED —',cx,186,{align:'center',c:'#a89880',a:k});
  txt(Rw.name,cx,234,{size:34,align:'center',w:700,c:'#ffcf8a',a:k});let y=278;for(const l of wrapText(Rw.desc,560,16)){txt(l,cx,y,{align:'center',c:'#cfc2b0',a:k});y+=22}y+=8;
  for(const l of wrapText(Rw.gain,580,16)){txt(l,cx,y,{align:'center',c:'#ffb45e',a:k});y+=22}if(this.t>.7)txt('Continue',cx,396,{align:'center',c:'#8a7a6a'})}}}
function Cutscene(pages,onDone,o={}){if(o.music)Music.set(o.music);
 const next=u=>{u.i++;u.t=0;SFX.menu();if(u.i>=pages.length){closeUI();G.fade=1;onDone&&onDone()}};
 return{i:0,t:0,update(dt){this.t+=dt;if(this.t>.6&&(Input.confirm()||Input.back()||Input.pressed.attack||Input.pressed.jump))next(this);else if(this.t>10)next(this)},
 draw(){uiRect(0,0,UW,UH,o.white?'#0c0a0e':'#050306');const p=pages[this.i];if(!p)return;const a=Math.min(1,this.t*1.5),big=p.includes('CHAPTER')||!!(o.big&&o.big.includes(p));const ls=wrapText(p,Math.min(760,UW-120),big?26:18);
  let y=270-ls.length*(big?22:15);for(const l of ls){const title=big&&(l.includes('CHAPTER')||!!(o.big&&o.big.includes(l)));txt(l,UW/2,y,{size:title?28:18,align:'center',a,w:title?700:400,c:title?'#ffcf8a':(o.white?'#e8dcc8':'#d8cbb8')});y+=big?44:30}
  for(let i=0;i<24;i++){const x=(hash2(i,1)*UW+G.time*10*(hash2(i,2)-.5)+UW)%UW,yy=540-((G.time*20*hash2(i,3)+hash2(i,4)*540)%560);uiRect(x,yy,2,2,'rgba(255,150,70,.5)')}
  if(this.t>.6)txt('▸',UW-60,510,{c:'#6a5a4a'})}}}

// ---------- UI: menus (keyboard, controller and mouse) ----------
function Menu(title,items,o={}){return{sel:0,t:0,update(dt){this.t+=dt;const its=items();if(Input.menu.up){this.sel=(this.sel+its.length-1)%its.length;SFX.menu()}if(Input.menu.down){this.sel=(this.sel+1)%its.length;SFX.menu()}
  if(this.sel>=its.length)this.sel=0;const h=hover();if(h!=null&&typeof h==='number'&&Input.mouse.moved&&h!==this.sel){this.sel=h;SFX.menu()}
  if((Input.menu.ok)||(Input.mouse.click&&h===this.sel)){const it=its[this.sel];if(it.dis)SFX.no();else{SFX.ok();it.act()}}else if(Input.back()&&!o.noBack){o.onBack?o.onBack():closeUI()}},
 draw(){const its=items(),rowH=o.sub?52:40,w=o.w||480,h=96+its.length*rowH+(o.footer?28:0)+(o.header?10:0),x=UW/2-w/2,y=Math.max(24,270-h/2);if(o.dim!==false)uiRect(0,0,UW,UH,'rgba(0,0,0,.55)');
  panel(x,y,w,h,.95);txt(title,UW/2,y+46,{size:26,align:'center',w:700,c:'#ffcf8a'});if(o.header)txt(o.header(),UW/2,y+72,{align:'center',c:'#a89880'});
  its.forEach((it,i)=>{const yy=y+(o.header?110:96)+i*rowH,s=i===this.sel;hit(x+16,yy-24,w-32,rowH-4,i);if(s){uiRect(x+16,yy-24,w-32,rowH-6,'rgba(232,168,96,.14)');txt('◆',x+32,yy,{c:'#ffb45e'})}
   txt(it.label,x+54,yy,{c:it.dis?'#6a5f58':(s?'#fff0d8':'#cfc2b0')});if(it.right)txt(it.right,x+w-32,yy,{align:'right',c:it.dis?'#6a5f58':'#ffcf8a'});if(o.sub&&it.sub)txt(it.sub,x+54,yy+20,{c:'#8a7a6a'})});
  if(o.footer)txt(o.footer(),UW/2,y+h-22,{align:'center',c:'#8a7a6a'})}}}
// Level costs climb steeply (about 2,600 Ash to reach 10, 9,400 to 20, 22,000 to 30), so later levels are earned
function lvCost(){const L=G.save.level;return Math.round(60+30*L+1.6*L*L)}
// ---------- Heroic Echoes ----------
// Once a chapter's last guardian has fallen, any shrine can wake that chapter's guardians as Heroic echoes: harder
// versions with the echo strike (40_bosses.js). The first win against each pays well; falling costs nothing.
const HEROIC_CH=[{n:'I',name:'The Cinder March',b:['brann','ossian','gnasher','captain','sallow'],last:'sallow'},{n:'II',name:'The Drowned Coast',b:['morrow','matron','twins','gullet','elda'],last:'elda'},
 {n:'III',name:'The Frost Peaks',b:['kerrin','stag','hroth','sentinel','isolde'],last:'isolde'},{n:'IV',name:'Castle Varek',b:['corvin','shadow','aldren'],last:'aldren'}];
const heroicOpen=()=>HEROIC_CH.some(c=>G.save.bosses[c.last]);
const heroicDone=()=>Object.keys(G.save.heroic||{}).length;
const bossNm=D=>D.name.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase()).replace(' And ',' and ');
function HeroicMenu(){const s=G.save;return Menu('Heroic Echoes',()=>[...HEROIC_CH.map(c=>{const open=!!s.bosses[c.last],n=c.b.filter(b=>(s.heroic||{})[b]).length;
  return{label:open?`${c.n}.  ${c.name}`:`${c.n}.  ???`,right:open?`${n}/${c.b.length}`:'Sealed',dis:!open,act:()=>openUI(HeroicChapter(c))}}),{label:'Back',act:()=>openUI(ShrineMenu())}],
 {header:()=>'The shrine-fire remembers every guardian, at their fiercest.',onBack:()=>openUI(ShrineMenu())})}
function HeroicChapter(c){const s=G.save;return Menu(c.name,()=>[...c.b.map(id=>{const D=BOSSDEF[id],met=!!s.bosses[id];
  return{label:met?bossNm(D):'???',sub:met?D.title:'Not yet faced',right:(s.heroic||{})[id]?'Defeated':'',dis:!met,act:()=>startHeroic(id)}}),{label:'Back',act:()=>openUI(HeroicMenu())}],
 {sub:true,w:560,header:()=>'Falling to an echo costs nothing. The first victory over each pays well.',onBack:()=>openUI(HeroicMenu())})}
// where to stand for the rematch: open floor a little way from the guardian, clear of the arena's gates
function heroicSpot(r){const bx=r.bossPos.x,by=r.bossPos.y,rb=roomBounds(r),ty=Math.round(by/TILE);
 for(const d of[-150,150,-120,120,-90,90,-60,60]){const x=bx+d,tx=Math.floor(x/TILE);if(x<rb.x+48||x>rb.x+rb.w-48)continue;
  if(r.gates.some(g=>Math.abs(g.x*TILE+8-x)<56&&Math.abs(g.y*TILE+8-by)<80))continue;
  if(!solidTile(tileAt(tx,ty))||solidTile(tileAt(tx,ty-1))||solidTile(tileAt(tx,ty-2)))continue;return{x,y:by}}
 return{x:bx-90,y:by}}
function startHeroic(id){const r=ROOM_LIST.find(q=>q.boss===id);if(!r)return;closeUI();Input.flush();G.heroic={id};const p=G.player,sp=heroicSpot(r);
 unsealArenas();enterRoom(r,true);p.x=sp.x-p.w/2;p.y=sp.y-p.h;p.vx=p.vy=0;p.state='normal';p.face=sp.x<r.bossPos.x?1:-1;p.inv=1;p.safe=null;camUpdate(1,true);G.fade=1;G.banner=null;if(G.boss)startBoss()}
function heroicWon(b){const s=G.save;s.heroic=s.heroic||{};const first=!s.heroic[b.id];s.heroic[b.id]=1;G.heroic.won=true;G.room.fight=false;G.boss=null;
 if(G.fight&&G.fight.b===b&&!G.fight.hurt)Ach.give('FLAWLESS');const ash=Math.round(b.D.shards*(first?1.5:.3));G.addShards(ash,b.cx,b.cy);if(first)s.ore=(s.ore||0)+2;saveGame();
 G.white=.5;SFX.pickup();G.card={big:'ECHO STILLED',t:0};
 openUI(Popup({name:'Heroic Echo Defeated',desc:`The echo of ${bossNm(b.D)} gutters out, and the shrine-fire burns a little brighter.`,gain:`${ash} Ash`+(first?'\n+2 Cinder Ore':'')},heroicReturn))}
function heroicReturn(){G.heroic=null;const p=G.player,r=ROOMS[G.save.shrine.room]||ROOMS.crypt,sh=r.shrine||r.start;unsealArenas();enterRoom(r,true);
 p.x=sh.x+16-p.w/2;p.y=sh.y-p.h;p.vx=p.vy=0;p.state='normal';p.inv=1;camUpdate(1,true);G.fade=1}
function ShrineMenu(){const s=G.save;return Menu('Ember Shrine',()=>[{label:'Level Up',act:()=>openUI(LevelMenu())},{label:'Reinforce Weapons',right:s.ore?`${s.ore} ore`:'',act:()=>openUI(ForgeMenu())},{label:'Talents',right:s.tp?`${s.tp} point${s.tp>1?'s':''}`:'',act:()=>openUI(TalentUI(()=>openUI(ShrineMenu())))},
 ...(heroicOpen()?[{label:'Heroic Echoes',right:`${heroicDone()}/${HEROIC_CH.reduce((n,c)=>n+c.b.length,0)}`,act:()=>openUI(HeroicMenu())}]:[]),
 {label:'Reset Talents and Arts',right:Object.keys(s.talents).length||Object.keys(s.arts||{}).length?'Free':'',dis:!Object.keys(s.talents).length&&!Object.keys(s.arts||{}).length,act:()=>{const n=talentSpent()+artSpent();s.tp+=n;s.talents={};s.arts={};s.artSlots=[null,null,null];const p=G.player;p.hp=Math.min(p.hp,p.maxHp());saveGame();SFX.shrine();
  openUI(Popup({name:'Talents Reset',desc:'The shrine-fire takes back what it taught you, and waits to teach it again.',gain:`${n} talent point${n===1?'':'s'} returned`},()=>openUI(ShrineMenu())))}},{label:'Leave',act:()=>closeUI()}],{header:()=>'Health restored. Draughts refilled. The dead stir again.',w:560})}
// Reinforce a weapon with Cinder Ore: level n costs n ore and 150*n Ash; each level is +6% damage with that weapon.
function ForgeMenu(){const s=G.save;return Menu('Reinforce',()=>s.weapons.map(w=>{const n=wlv(s,w),max=n>=WLV_MAX,ore=n+1,ash=150*(n+1),no=s.ore<ore||s.shards<ash;
  return{label:`${WEAPONS[w].name}  +${n}`,sub:max?'Fully reinforced':`To +${n+1}: ${ore} Cinder Ore, ${ash} Ash  ·  damage x${(1+WLV_DMG*(n+1)).toFixed(2)}`,right:max?'Max':'',dis:max||no,
   act:()=>{s.ore-=ore;s.shards-=ash;s.wlv=s.wlv||{};s.wlv[w]=n+1;SFX.shrine();saveGame();G.ftxt.push({x:G.player.cx,y:G.player.y-10,text:WEAPONS[w].name+' +'+(n+1),t:0,c:'#ffcf8a'})}}}).concat([{label:'Back',act:()=>openUI(ShrineMenu())}]),
  {sub:true,w:640,header:()=>`Cinder Ore ${s.ore}  ·  Ash Shards ${s.shards}`,onBack:()=>openUI(ShrineMenu())})}
function LevelMenu(){const s=G.save,buy=k=>{const c=lvCost();if(s.shards<c){SFX.no();return}s.shards-=c;s[k]++;s.level++;const p=G.player;p.hp=p.maxHp();p.st=p.maxSt();saveGame();G.ftxt.push({x:p.cx,y:p.y-10,text:'LEVEL '+s.level,t:0,c:'#ffcf8a'})};
 return Menu('Strengthen',()=>{const c=lvCost(),no=s.shards<c;return[
  {label:`Vitality  ${s.vit}`,sub:`+${vitHP(s.vit+1)-vitHP(s.vit)} max health`,right:`${c}`,dis:no,act:()=>buy('vit')},
  {label:`Endurance  ${s.end}`,sub:`+${endSt(s.end+1)-endSt(s.end)} max stamina`,right:`${c}`,dis:no,act:()=>buy('end')},
  {label:`Might  ${s.might}`,sub:`+${Math.round((mightDmg(s.might+1)-mightDmg(s.might))*100)}% damage`,right:`${c}`,dis:no,act:()=>buy('might')},
  {label:'Back',act:()=>openUI(ShrineMenu())}]},{sub:true,w:540,header:()=>`Level ${s.level}  ·  Ash Shards ${s.shards}`,onBack:()=>openUI(ShrineMenu())})}
function ShopMenu(){const s=G.save;return Menu("Pell's Wares",()=>SHOP.filter(it=>stage()>=it.st).map(it=>{const sold=s.bought[it.id];return{label:it.name,sub:it.desc,right:sold?'Sold':`${it.cost}`,dis:sold||s.shards<it.cost,act:()=>{
  s.shards-=it.cost;s.bought[it.id]=1;if(it.id.startsWith('vessel'))addFlask(s);if(it.id==='charm')s.bonusSt+=15;if(it.id==='charm2')s.bonusSt+=20;if(it.ore)s.ore++;if(it.armour){s.armours=s.armours||['tunic'];if(!s.armours.includes(it.armour))s.armours.push(it.armour)}if(it.weapon&&!s.weapons.includes(it.weapon)){s.weapons.push(it.weapon);openUI(Popup({name:WEAPONS[it.weapon].name,desc:'Pell wraps them in an old cloth. "Mind the coals."',gain:fmtBinds(`New weapon. Equip it from the Inventory ({map}). Skill: ${WEAPONS[it.weapon].skill}.`)},()=>openUI(ShopMenu())))}saveGame()}}}).concat([{label:'Leave',act:()=>closeUI()}]),{sub:true,w:600,header:()=>`Ash Shards: ${s.shards}`})}
function talentSpent(){const s=G.save;let n=0;for(const B of TALENTS)B.items.forEach((it,r)=>{if(s.talents[it.id])n+=TALENT_COST[r]});return n}
function TalentUI(back,emb){const s=G.save,NR=TALENT_COST.length;return{c:0,r:0,update(){if(Input.menu.left){this.c=(this.c+2)%3;SFX.menu()}if(Input.menu.right){this.c=(this.c+1)%3;SFX.menu()}if(Input.menu.up){this.r=(this.r+NR-1)%NR;SFX.menu()}if(Input.menu.down){this.r=(this.r+1)%NR;SFX.menu()}
  const h=hover();if(h&&h.t&&Input.mouse.moved){this.c=h.c;this.r=h.r}
  if(Input.menu.ok||(Input.mouse.click&&h&&h.t)){const it=TALENTS[this.c].items[this.r],prev=this.r===0||s.talents[TALENTS[this.c].items[this.r-1].id];
   const cost=TALENT_COST[this.r];if(s.talents[it.id])SFX.no();else if(!prev||s.tp<cost)SFX.no();else{s.talents[it.id]=true;s.tp-=cost;SFX.ok();if(it.id==='o3'){G.player.hp=G.player.maxHp()}saveGame()}}
  else if(Input.back()){closeUI();back&&back()}},
 draw(){const w=Math.min(900,UW-60),x=UW/2-w/2;if(!emb){uiRect(0,0,UW,UH,'rgba(0,0,0,.65)');panel(x,30,w,480,.96);txt('Talents',UW/2,76,{size:26,align:'center',w:700,c:'#ffcf8a'})}
  txt(`Points: ${s.tp}`,UW/2,100,{align:'center',c:'#a89880'});const cw=(w-60)/3;
  TALENTS.forEach((B,c)=>{const bx=x+30+c*cw;txt(B.branch,bx+cw/2,138,{size:24,align:'center',c:B.color,w:700});
   B.items.forEach((it,r)=>{const by=152+r*52,own=s.talents[it.id],avail=!own&&(r===0||s.talents[B.items[r-1].id]),sel=c===this.c&&r===this.r;hit(bx+8,by,cw-16,42,{t:1,c,r});
    uiRect(bx+8,by,cw-16,42,own?'rgba(232,168,96,.22)':sel?'rgba(255,255,255,.08)':'rgba(255,255,255,.03)');if(sel){ctx.save();uiT();ctx.strokeStyle='#ffcf8a';ctx.lineWidth=2;ctx.strokeRect(bx+8,by,cw-16,42);ctx.restore()}
    if(r<NR-1)uiRect(bx+cw/2-1,by+42,2,10,own?B.color:'#3a3230');
    txt(it.name,bx+cw/2,by+27,{align:'center',c:own?'#ffe0b0':avail?'#eadfcf':'#6a5f58'});if(own)txt('✓',bx+cw-30,by+27,{c:B.color});else txt('◆'.repeat(TALENT_COST[r]),bx+18,by+27,{c:avail&&s.tp>=TALENT_COST[r]?'#9ab4e0':'#4a4450'})})});
  const it=TALENTS[this.c].items[this.r];txt(it.desc,UW/2,436,{align:'center',c:'#eadfcf'});
  const own=s.talents[it.id],prev=this.r===0||s.talents[TALENTS[this.c].items[this.r-1].id];const cost=TALENT_COST[this.r];txt(own?'Learned':!prev?'Learn the talent above it first':s.tp<cost?`Needs ${cost} point${cost>1?'s':''}. Ember Sigils hidden in the world grant them.`:`Confirm to learn (${cost} point${cost>1?'s':''})`,UW/2,466,{align:'center',c:'#8a7a6a'});
  if(!emb)txt('Back',UW/2,494,{align:'center',c:'#6a5a4a'})}}}
function PauseMenu(){const its=()=>{const a=[{label:'Resume',act:()=>closeUI()},{label:'Options',act:()=>openUI(OptionsUI(()=>openUI(PauseMenu())))},
 {label:'Quit to title',act:()=>{saveGame();closeUI();G.state='title';Title.sel=0;Music.set('title')}}];if(DESKTOP)a.push({label:'Quit to desktop',act:()=>{saveGame();DESKTOP.quit()}});return a};
 return Menu('Paused',its,{footer:()=>`Save slot ${G.slot} · saves when you rest or defeat a guardian`,w:660})}
function DeathScreen(){return{t:0,update(dt){this.t+=dt;if((this.t>1.8&&(Input.confirm()||Input.back()||Input.pressed.attack||Input.pressed.jump))||this.t>5){closeUI();respawn()}},
 draw(){const k=Math.min(1,this.t/1.2);uiRect(0,0,UW,UH,`rgba(6,2,4,${.85*k})`);txt('THE EMBER ENDURES',UW/2,262,{size:48,align:'center',w:900,c:'#c8402a',a:k});txt('You cannot die. Not yet.',UW/2,304,{align:'center',c:'#b8a898',a:Math.max(0,k*1.5-.5)})}}}
// Map (v0.10.4): opens fitted to the rooms you have walked, centred on you. Zoom with the mouse wheel, + and -, the triggers,
// a pinch or the on-screen buttons; pan by dragging or with the stick, d-pad or arrow keys; Confirm centres on you again.
// The zoom level is kept for the session (G.mapView).
const MAP_KMAX=12;   // most UI pixels per tile, fully zoomed in
function MapUI(){const s=G.save,V=G.mapView||(G.mapView={z:1}),P=G.player||{cx:0,cy:0};
 const view=()=>{const w=Math.min(1000,UW-30)-60;return{x:UW/2-w/2,y:112,w,h:344}};
 const bounds=()=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const r of ROOM_LIST)if(s.visited[r.id]||r===G.room){x0=Math.min(x0,r.ox);y0=Math.min(y0,r.oy);x1=Math.max(x1,r.ox+r.w);y1=Math.max(y1,r.oy+r.h)}return{x0,y0,x1,y1}};
 return{z:V.z,cx:P.cx/TILE,cy:P.cy/TILE,piv:null,grab:false,
 k0(){const v=view(),b=bounds();return Math.min(MAP_KMAX,(v.w-40)/(b.x1-b.x0),(v.h-40)/(b.y1-b.y0))},
 // keep the walked rooms in view: centred when they fit, otherwise no further than a margin past their edge
 fit(k){const v=view(),b=bounds(),m=20/k,ax=(lo,hi,c,half)=>hi-lo+2*m<=2*half?(lo+hi)/2:clamp(c,lo-m+half,hi+m-half);this.cx=ax(b.x0,b.x1,this.cx,v.w/2/k);this.cy=ax(b.y0,b.y1,this.cy,v.h/2/k)},
 zoom(f,sx,sy){const v=view(),z=clamp(V.z*f,1,Math.max(1,MAP_KMAX/this.k0()));if(z===V.z)return;V.z=z;SFX.menu();
  if(sx==null){const k=this.k0()*this.z;sx=v.x+v.w/2+(P.cx/TILE-this.cx)*k;sy=v.y+v.h/2+(P.cy/TILE-this.cy)*k;if(!(sx>v.x&&sx<v.x+v.w&&sy>v.y&&sy<v.y+v.h)){sx=v.x+v.w/2;sy=v.y+v.h/2}}   // keys, triggers, buttons: zoom on you while you are in view
  this.piv=[sx,sy]},
 update(dt){if(Input.pressed.map||Input.back()){closeUI();return}
  const M=Input.mouse,D=Input.down,pr=Input.padRaw,pp=Input.padPrevRaw,v=view(),h=hover(),inV=M.x>=v.x&&M.x<=v.x+v.w&&M.y>=v.y&&M.y<=v.y+v.h,
   key=(...c)=>{let p=false;for(const k of c){if(D[k]&&!this['_'+k])p=true;this['_'+k]=!!D[k]}return p};
  if(M.wheel&&inV)this.zoom(M.wheel<0?1.25:0.8,M.x,M.y);   // wheel up zooms in, towards the pointer
  if(M.pinch!==1)this.zoom(M.pinch,M.px,M.py);
  if(key('Equal','NumpadAdd')||pr[7]&&!pp[7])this.zoom(2);if(key('Minus','NumpadSubtract')||pr[6]&&!pp[6])this.zoom(.5);
  if(M.click&&h&&h.mapz)this.zoom(h.mapz>0?2:.5);else if(M.click&&inV)this.grab=true;
  if(!D.Mouse0&&!Object.keys(TOUCH.menu).length)this.grab=false;
  const z0=this.z,t=Math.min(1,dt*14);this.z=Math.exp(lerp(Math.log(this.z),Math.log(V.z),t));if(Math.abs(this.z-V.z)<1e-3)this.z=V.z;
  const k0=this.k0(),k=k0*this.z;
  if(this.z!==z0&&this.piv){const qx=this.piv[0]-(v.x+v.w/2),qy=this.piv[1]-(v.y+v.h/2);this.cx+=qx/(k0*z0)-qx/k;this.cy+=qy/(k0*z0)-qy/k}   // the point under the pointer stays put
  if(this.grab){this.cx-=M.dx/k;this.cy-=M.dy/k}
  const H=Input.mHeld,sp=420*dt/k;this.cx+=((H.right?1:0)-(H.left?1:0))*sp;this.cy+=((H.down?1:0)-(H.up?1:0))*sp;
  if(Input.menu.ok){this.cx=P.cx/TILE;this.cy=P.cy/TILE}
  this.fit(k)},
 draw(){const v=view(),k=this.k0()*this.z;this.fit(k);const ox=v.x+v.w/2-this.cx*k,oy=v.y+v.h/2-this.cy*k,pt=(wx,wy)=>[ox+wx/TILE*k,oy+wy/TILE*k],
   seen=(a,b)=>a>v.x-6&&a<v.x+v.w+6&&b>v.y-6&&b<v.y+v.h+6;
  ctx.save();uiT();ctx.beginPath();ctx.rect(v.x,v.y,v.w,v.h);ctx.clip();ctx.imageSmoothingEnabled=false;
  for(const r of ROOM_LIST){if(!s.visited[r.id])continue;const rx=ox+r.ox*k,ry=oy+r.oy*k,rw=r.w*k,rh=r.h*k;if(rx>v.x+v.w||ry>v.y+v.h||rx+rw<v.x||ry+rh<v.y)continue;
   if(!r.mini){const c=mkCanvas(r.w,r.h),g=c.getContext('2d');for(let y=0;y<r.h;y++)for(let x=0;x<r.w;x++){const ch=r.t[y][x];g.fillStyle=ch==='#'?'#2a2224':ch==='^'?'#7a2a1a':ch==='V'?'#5a2a7a':'#6a5648';g.fillRect(x,y,1,1)}r.mini=c}
   ctx.globalAlpha=r===G.room?1:.75;ctx.drawImage(r.mini,rx,ry,rw,rh);ctx.globalAlpha=1;
   if(r===G.room){ctx.strokeStyle='#ffcf8a';ctx.lineWidth=1.5;ctx.strokeRect(rx,ry,rw,rh)}}
  ctx.restore();ctx.save();uiT();ctx.strokeStyle='rgba(200,150,100,.22)';ctx.lineWidth=1;ctx.strokeRect(v.x-.5,v.y-.5,v.w+1,v.h+1);ctx.restore();
  for(const r of ROOM_LIST){if(!s.visited[r.id])continue;if(r.shrine){const[a,b]=pt(r.shrine.x,r.shrine.y-8);if(seen(a,b))txt('◆',a,b+7,{align:'center',c:'#ffb45e'})}
   if(r.boss){const[a,b]=pt(r.bossPos.x,r.bossPos.y-10);if(seen(a,b))txt(s.bosses[r.boss]?'✕':'☠',a,b+7,{align:'center',c:s.bosses[r.boss]?'#6a5a4a':'#e0483a'})}}
  if(s.echo&&s.visited[s.echo.room]){const[a,b]=pt(s.echo.x,s.echo.y-8);if(seen(a,b))txt('◆',a,b+7,{align:'center',c:'#fff0c0'})}
  {const[a,b]=pt(P.cx,P.cy),px=clamp(a,v.x+4,v.x+v.w-4),py=clamp(b,v.y+4,v.y+v.h-4);uiRect(px-3,py-3,6,6,Math.floor(G.time*4)%2?'#fff':'#ffcf8a')}   // held at the edge when you are off the map's view
  txt(`The Cinder March  ·  ${G.room.name}`,UW/2,98,{align:'center',c:'#a89880'});
  // zoom buttons, bottom right of the map
  const bs=30,by=v.y+v.h-bs-8;[[-1,'−',v.x+v.w-2*bs-14],[1,'+',v.x+v.w-bs-8]].forEach(([d,l,bx])=>{const on=d<0?V.z>1:V.z<Math.max(1,MAP_KMAX/this.k0()),hv=hover();
   uiRect(bx,by,bs,bs,hv&&hv.mapz===d?'rgba(60,44,36,.95)':'rgba(20,14,16,.88)');ctx.save();uiT();ctx.strokeStyle='rgba(200,150,100,.45)';ctx.strokeRect(bx+.5,by+.5,bs-1,bs-1);ctx.restore();
   txt(l,bx+bs/2,by+bs/2,{align:'center',base:'middle',size:24,c:on?'#ffcf8a':'#5a4a3a'});hit(bx,by,bs,bs,{mapz:d})});
  txt(`${(Math.round(this.z*10)/10)}×`,v.x+v.w-2*bs-22,by+bs/2,{align:'right',base:'middle',c:'#8a7a6a'});
  txt('◆ Shrine    ☠ Guardian    ✕ Fallen    ◆ Your lost shards',UW/2,478,{align:'center',c:'#8a7a6a'});
  const pt2=Input.padType,T=pt2==='ps'||pt2==='steam'?['L2','R2']:pt2==='nin'?['ZL','ZR']:['LT','RT'],A=(pt2==='ps'?PS_FACE:pt2==='nin'?NIN_FACE:XB_FACE)[0][0];
  const H=Input.usedPad?[`${T[0]} / ${T[1]} zoom    Stick pan    ${A} centre on you`,`${T[0]}/${T[1]} zoom  ${A} centre`]:Input.usedTouch?['Pinch or + / − to zoom    Drag to move','Pinch to zoom  Drag to move']:['Wheel or + / − zoom    Drag or arrows move    Enter centre on you','Wheel zoom  Drag move  Enter centre'];
  txt(textW(H[0],16)>v.w-20?H[1]:H[0],UW/2,502,{align:'center',c:'#6a5a4a'})}}}

// ---------- Field menu: Map, Talents and Journal in one screen. Q/E or the shoulder buttons switch sections. ----------
const FIELD_SHORT=['Items','Map','Talents','Arts','Journal','Feats'];   // tab names when the screen is too narrow for the full ones
const FIELD_TABS=[['Inventory',()=>InventoryUI()],['Map',()=>MapUI()],['Talents',()=>TalentUI(null,true)],['Arts',()=>ArtsUI()],['Journal',()=>JournalUI(null)],['Achievements',()=>AchUI(null)]];
// ---------- Inventory: equip weapons, and see every tool, ember, keepsake and supply you carry ----------
function invEntries(){const s=G.save,L=[];for(const cat of INV_ORDER)for(const a of ARMS){if(INV_CAT[a.id]!==cat||!a.have(s))continue;const W=WEAPONS[a.id],Ar=ARMOUR[a.id];
  if(Ar){const wt=WEIGHT[Ar.w];L.push({cat,id:a.id,name:a.name,sub:(s.armour===a.id?'Worn':'Confirm to wear')+`  ·  ${wt.name}`,arm:true,equip:true,on:(s.armour||'tunic')===a.id,
   body:fmtBinds(a.desc)+`\n\nProtection: ${Math.round(Ar.def*100)}% less damage taken.\n${WEIGHT_DESC[Ar.w]}`});continue}
  let sub='',body=fmtBinds(a.desc);if(W){const n=wlv(s,a.id);sub=(s.weapon===a.id?'Equipped':'Confirm to equip')+(n?`  ·  Reinforced +${n}`:'');body+=`\n\nDamage x${(1+WLV_DMG*n).toFixed(2)} from reinforcement.`}
  if(a.id==='draught')sub=`${s.flasks} / ${effMaxFlasks()}`+(s.flaskPow?`  ·  each heals ${Math.round(45*(1+.08*s.flaskPow))}%`:'');if(a.id==='ore')sub=`${s.ore||0} carried`;L.push({cat,id:a.id,name:a.name+(W&&wlv(s,a.id)?' +'+wlv(s,a.id):''),sub,body,equip:!!W,on:s.weapon===a.id})}
 L.push({cat:'Supplies',id:'ash',name:'Ash Shards',sub:`${s.shards}`,body:'What is left of the fire in everything you have put down. Spend it at a shrine to grow stronger, or with Pell.'});return L}
function InventoryUI(){const s=G.save;return{sel:0,update(){const L=invEntries(),M=Input.menu,h=hover();if(this.sel>=L.length)this.sel=0;
  if(M.up){this.sel=(this.sel+L.length-1)%L.length;SFX.menu()}if(M.down){this.sel=(this.sel+1)%L.length;SFX.menu()}
  if(h&&h.inv!=null&&Input.mouse.moved)this.sel=h.inv;
  if(M.ok||(Input.mouse.click&&h&&h.inv===this.sel)){const e=L[this.sel];if(e&&e.equip&&!e.on){if(e.arm)s.armour=e.id;else{s.weapon=e.id;G.weaponPop=1.6}SFX.ok();saveGame()}else SFX.no()}
  else if(Input.back())closeUI()},
 draw(){const L=invEntries(),w=Math.min(1000,UW-30),x=UW/2-w/2,lw=Math.min(340,w*.38),top=112,bot=486;
  // lay the list out, then scroll it so the selected row stays in view
  let y=0,cat='';const pos=L.map(e=>{let h=0;if(e.cat!==cat){cat=e.cat;h=22}const r={head:h?e.cat:null,hy:y,y:y+h};y+=h+24;return r});
  const sy=pos[this.sel]?pos[this.sel].y:0;this.off=clamp(this.off||0,sy-(bot-top)+24,sy-(pos[this.sel]&&pos[this.sel].head?22:0));this.off=Math.max(0,this.off);
  L.forEach((e,i)=>{const P=pos[i],hy=top+P.hy-this.off,yy=top+P.y-this.off;if(P.head&&hy>=top-4&&hy<=bot)txt(P.head.toUpperCase(),x+40,hy,{c:'#8a7a6a'});if(yy<top-4||yy>bot)return;const sel=i===this.sel;hit(x+30,yy-18,lw,24,{inv:i});
   if(sel)uiRect(x+30,yy-19,lw,25,'rgba(232,168,96,.14)');txt(e.name,x+50,yy,{c:sel?'#fff0d8':'#cfc2b0'});if(e.on)txt('◆',x+38,yy,{c:'#e8a860'})});
  if(this.off>0)txt('▲',x+30+lw-12,top-4,{c:'#6a5a4a'});if(y-this.off>bot-top+24)txt('▼',x+30+lw-12,bot+10,{c:'#6a5a4a'});
  const e=L[this.sel];if(!e)return;const bx=x+lw+70,bw=w-lw-110;uiRect(bx-24,104,1,390,'rgba(200,150,100,.25)');
  txt(e.name,bx,136,{size:24,c:'#ffcf8a',w:700});if(e.sub)txt(e.sub,bx,162,{c:e.on?'#e8a860':'#8a7a6a'});let yy=196;for(const l of wrapText(e.body,bw,16)){if(yy>490)break;txt(l,bx,yy,{c:'#e0d4c4'});yy+=22}
  txt(Input.usedPad?'A equip   B back':'Enter equip   Esc back',x+w-40,500,{align:'right',c:'#6a5a4a'})}}}
// ---------- Ember Arts (a field-menu tab) ----------
function artSpent(){const s=G.save;return Object.keys(s.arts||{}).reduce((n,id)=>n+(ART_BY[id]?ART_BY[id].cost:0),0)}
const ART_SLOT_NAMES=['Art button','Up + Art','Down + Art'];
function ArtsUI(){const s=G.save;s.arts=s.arts||{};s.artSlots=s.artSlots||[null,null,null];
 const equip=a=>openUI(Menu(a.name,()=>[0,1,2].map(i=>({label:`Slot ${i+1}: ${ART_SLOT_NAMES[i]}`,right:s.artSlots[i]?ART_BY[s.artSlots[i]].name:'empty',
   act:()=>{const j=s.artSlots.indexOf(a.id);if(j>=0)s.artSlots[j]=null;s.artSlots[i]=a.id;saveGame();SFX.ok();openUI(FieldMenu())}})).concat([
   {label:'Unequip',dis:!s.artSlots.includes(a.id),act:()=>{const j=s.artSlots.indexOf(a.id);if(j>=0)s.artSlots[j]=null;saveGame();openUI(FieldMenu())}},{label:'Back',act:()=>openUI(FieldMenu())}]),{w:600,onBack:()=>openUI(FieldMenu())}));
 return{sel:0,
 update(){const M=Input.menu,n=ARTS.length,h=hover();if(M.left){this.sel=(this.sel+n-1)%n;SFX.menu()}if(M.right){this.sel=(this.sel+1)%n;SFX.menu()}
  if(M.up){this.sel=(this.sel+n-3)%n;SFX.menu()}if(M.down){this.sel=(this.sel+3)%n;SFX.menu()}
  if(h&&typeof h==='object'&&h.art!=null&&Input.mouse.moved)this.sel=h.art;
  if(M.ok||(Input.mouse.click&&h&&h.art===this.sel)){const a=ARTS[this.sel];
   if(!s.arts[a.id]){if(s.tp>=a.cost){s.tp-=a.cost;s.arts[a.id]=true;const free=s.artSlots.indexOf(null);if(free>=0)s.artSlots[free]=a.id;SFX.ok();saveGame()}else SFX.no()}else equip(a)}
  else if(Input.back())closeUI()},
 draw(){const w=Math.min(1000,UW-30),x=UW/2-w/2,cw=Math.min(150,(w*.56-60)/3),ch=80,gx=x+30,gy=104;
  txt(`Talent points: ${s.tp}`,gx,94,{c:'#9ab4e0'});
  ARTS.forEach((a,i)=>{const cx=gx+(i%3)*(cw+8),cy=gy+Math.floor(i/3)*(ch+8),own=!!s.arts[a.id],sel=i===this.sel,sl=s.artSlots.indexOf(a.id);hit(cx,cy,cw,ch,{art:i});
   uiRect(cx,cy,cw,ch,own?'rgba(232,168,96,.18)':sel?'rgba(255,255,255,.07)':'rgba(255,255,255,.03)');if(sel){ctx.save();uiT();ctx.strokeStyle='#ffcf8a';ctx.lineWidth=2;ctx.strokeRect(cx,cy,cw,ch);ctx.restore()}
   ctx.save();uiT();ctx.translate(cx+cw/2,cy+26);ctx.scale(1.7,1.7);artIcon(a.id,own||s.tp>=a.cost);ctx.restore();
   {const nc=own?'#ffe0b0':s.tp>=a.cost?'#eadfcf':'#6a5f58';if(textW(a.name,16)<=cw-8)txt(a.name,cx+cw/2,cy+58,{align:'center',c:nc});
    else{const sp=a.name.indexOf(' ');txt(a.name.slice(0,sp),cx+cw/2,cy+52,{align:'center',c:nc});txt(a.name.slice(sp+1),cx+cw/2,cy+68,{align:'center',c:nc})}}
   if(sl>=0)txt(['A','↑','↓'][sl],cx+cw-12,cy+18,{align:'center',c:'#ffcf8a'});else if(!own)txt('◆'.repeat(a.cost),cx+8,cy+18,{c:s.tp>=a.cost?'#9ab4e0':'#4a4450'})});
  const a=ARTS[this.sel],own=!!s.arts[a.id],bx=gx+3*(cw+8)+24,bw=x+w-30-bx,sl=s.artSlots.indexOf(a.id);uiRect(bx-14,96,1,390,'rgba(200,150,100,.25)');
  ctx.save();uiT();ctx.translate(bx+22,140);ctx.scale(2.6,2.6);artIcon(a.id,true);ctx.restore();txt(a.name,bx+54,148,{size:textW(a.name,24)>bw-54?16:24,c:'#ffcf8a',w:700});
  const stat=`${a.cd}s cooldown`+(a.dmg?`  ·  ${a.dmg} damage`:'')+`  ·  ${a.cost} pt`;let y=184;for(const l of wrapText(stat,bw,16)){txt(l,bx,y,{c:'#a89880'});y+=22}
  y+=8;for(const l of wrapText(a.desc,bw,16)){txt(l,bx,y,{c:'#e0d4c4'});y+=22}y+=12;
  for(const l of wrapText(own?(sl>=0?`Learned. Equipped: ${ART_SLOT_NAMES[sl]}. Confirm to move it.`:'Learned. Confirm to equip it.'):s.tp>=a.cost?`Confirm to learn (${a.cost} point${a.cost>1?'s':''}).`:`Needs ${a.cost} point${a.cost>1?'s':''}. Ember Sigils hidden in the world grant them.`,bw,16)){if(y>380)break;txt(l,bx,y,{c:own?'#9ad08a':'#8a7a6a'});y+=22}
  // the three slots and how to cast each
  for(let i=0;i<3;i++){const id=s.artSlots[i],yy=400+i*30;richTxt(['{art}','{up} + {art}','{down} + {art}'][i],bx,yy,{c:'#a89880'});txt(id?ART_BY[id].name:'empty',bx+150,yy,{c:id?'#eadfcf':'#5a504a'})}
  txt('Arts reset for free with talents at any shrine.',x+44,500,{c:'#6a5a4a'})}}}

// ---------- Achievements ----------
// Earned once per player, across save slots: kept in localStorage, listed in the field menu and on the title screen,
// and passed to Steam by the desktop shell when the game runs on Steam (desktop/main.js). Most are checked from the
// save twice a second (ACH_TEST); a few are given at the moment they happen (Ach.give).
const ACH_KEY='namelessflame_achievements_v1';
const ACH_MERCY=['brann','sallow','ossian','gnasher','captain','morrow','matron','elda','twins','gullet','kerrin','stag','isolde','hroth','sentinel','corvin'];
const ACH_TEST={ARMOUR_ALL:s=>Object.keys(ARMOUR).every(a=>(s.armours||[]).includes(a)),HEROIC_FIRST:s=>Object.keys(s.heroic||{}).length>0,HEROIC_ALL:s=>Object.keys(BOSSDEF).every(b=>(s.heroic||{})[b]),STORY_NAME:s=>!!s.flags.revealed,END_ASH:s=>!!s.endings.ash,END_FALL:s=>!!s.endings.fall,END_TYRANT:s=>!!s.endings.tyrant,
 END_ALL:s=>['ash','fall','tyrant'].every(k=>s.endings[k]),MERCY_FIRST:s=>ACH_MERCY.some(b=>s.mercy[b]==='spare'),
 MERCY_ALL:s=>ACH_MERCY.every(b=>s.mercy[b]==='spare'),TAKE_ALL:s=>ACH_MERCY.every(b=>s.mercy[b]==='take'),
 SIGILS_ALL:s=>ROOM_LIST.every(r=>r.itemList.every(it=>(it.type!=='sigil'&&it.type!=='sigil3')||s.items[it.id])),LORE_ALL:s=>ROOM_LIST.every(r=>r.loreList.every(l=>s.lore[l.id])),
 WEAPONS_ALL:s=>Object.keys(WEAPONS).every(w=>s.weapons.includes(w)),ORE_MAX:s=>Object.values(s.wlv||{}).some(v=>v>=WLV_MAX),
 FLASK_MAX:s=>s.maxFlasks>=10,ARTS_ALL:s=>ARTS.every(a=>s.arts&&s.arts[a.id]),LEVEL_20:s=>s.level>=20,TALENT_CAP:s=>['o5','c5','h5'].some(k=>s.talents[k]),
 PARRY_50:()=>Ach.stats.parries>=50,DEATHS_50:s=>s.deaths>=50,NGPLUS:s=>s.ng>=1};
for(const a of ACH)if(a.b)ACH_TEST[a.id]=s=>!!s.bosses[a.b];
const ACH_COL={boss:'#d8584a',story:'#ffcf8a',mercy:'#8ab8e8',explore:'#9ad08a',combat:'#d8d0c0'};
const Ach={got:{},stats:{parries:0},q:[],t:0,steam:false,
 load(){try{const o=JSON.parse(localStorage.getItem(ACH_KEY)||'{}');this.got=o.got||{};this.stats=Object.assign({parries:0},o.stats||{})}catch(e){}
  if(DESKTOP&&DESKTOP.steam)DESKTOP.steam().then(v=>{this.steam=!!v;if(v)this.sync(Object.keys(this.got))}).catch(()=>{})},
 save(){try{localStorage.setItem(ACH_KEY,JSON.stringify({got:this.got,stats:this.stats}))}catch(e){}},
 sync(ids){if(DESKTOP&&DESKTOP.achieve&&ids.length)DESKTOP.achieve(ids).catch(()=>{})},
 give(id){if(this.got[id]||!ACH.some(a=>a.id===id))return;this.got[id]=Date.now();this.save();this.q.push({id,t:0});this.sync([id])},
 check(){const s=G.save;if(!s||G.state!=='play')return;for(const a of ACH){const f=ACH_TEST[a.id];let ok=false;try{ok=!this.got[a.id]&&f&&f(s)}catch(e){}if(ok)this.give(a.id)}},   /* a save missing a newer field never stops the game */
 count(){return ACH.filter(a=>this.got[a.id]).length},
 update(dt){if(this.q.length){const q=this.q[0];q.d=this.q.length>2?2.4:4.6;q.t+=dt;if(q.t>q.d)this.q.shift()}this.t+=dt;if(this.t>.5){this.t=0;this.check()}}};
Ach.load();
// a small diamond badge in the achievement's colour (grey while locked)
function achBadge(x,y,a,on,r=11){ctx.save();uiT();ctx.translate(x,y);ctx.rotate(Math.PI/4);const c=on?ACH_COL[a.cat]:'#4a4246';ctx.fillStyle='#120c0e';ctx.fillRect(-r-2,-r-2,(r+2)*2,(r+2)*2);ctx.fillStyle=c;ctx.fillRect(-r,-r,r*2,r*2);
 ctx.fillStyle=on?'rgba(255,255,255,.35)':'rgba(255,255,255,.08)';ctx.fillRect(-r,-r,r*2,r*.5);ctx.fillStyle='#120c0e';ctx.fillRect(-r*.35,-r*.35,r*.7,r*.7);ctx.restore()}
// the unlock pop-up, top right, over everything
function drawAchPop(){const q=Ach.q[0];if(!q)return;const a=ACH.find(x=>x.id===q.id),k=q.t,al=k<.3?k/.3:k>(q.d||4.6)-.6?Math.max(0,((q.d||4.6)-k)/.6):1,w=330,x=UW-w-18+(1-Math.min(1,k/.3))*40,y=G.ui?UH-84:18;   // under an open menu it sits at the bottom, clear of the tabs
 ctx.save();ctx.globalAlpha=al;panel(x,y,w,62,.96);achBadge(x+34,y+31,a,true,13);txt('ACHIEVEMENT UNLOCKED',x+62,y+24,{c:'#a89880'});txt(a.name,x+62,y+48,{size:20,c:'#ffcf8a',w:700});ctx.restore()}
function AchUI(back){return{sel:0,scroll:0,
 update(){const M=Input.menu,n=ACH.length,h=hover();if(M.up){this.sel=(this.sel+n-1)%n;SFX.menu()}if(M.down){this.sel=(this.sel+1)%n;SFX.menu()}
  if(Input.mouse.wheel)this.sel=clamp(this.sel+Input.mouse.wheel,0,n-1);if(h&&typeof h==='object'){if(h.arow!=null&&Input.mouse.moved)this.sel=h.arow;if(Input.mouse.click&&h.back){closeUI();back&&back();return}}
  if(Input.back()){closeUI();back&&back()}},
 draw(){if(back)uiRect(0,0,UW,UH,'rgba(4,3,6,.85)');const w=Math.min(1000,UW-30),x=UW/2-w/2;if(back){panel(x,18,w,504,.97);txt('Achievements',UW/2,62,{size:26,align:'center',w:700,c:'#ffcf8a'})}
  const lw=Math.min(380,w*.42),rowH=30,vis=12;if(this.sel<this.scroll)this.scroll=this.sel;if(this.sel>=this.scroll+vis)this.scroll=this.sel-vis+1;
  for(let i=this.scroll;i<Math.min(ACH.length,this.scroll+vis);i++){const a=ACH[i],on=!!Ach.got[a.id],yy=112+(i-this.scroll)*rowH,sel=i===this.sel;hit(x+28,yy-20,lw,rowH-2,{arow:i});
   if(sel)uiRect(x+28,yy-21,lw,rowH-3,'rgba(232,168,96,.14)');achBadge(x+44,yy-6,a,on,7);txt(a.hidden&&!on?'???':a.name,x+62,yy,{c:on?(sel?'#fff0d8':'#cfc2b0'):'#6a5f58'})}
  if(this.scroll>0)txt('▲',x+28+lw/2,96,{align:'center',c:'#6a5a4a'});if(this.scroll+vis<ACH.length)txt('▼',x+28+lw/2,478,{align:'center',c:'#6a5a4a'});
  const a=ACH[this.sel],on=!!Ach.got[a.id],bx=x+lw+70,bw=w-lw-110;uiRect(bx-24,96,1,390,'rgba(200,150,100,.25)');
  achBadge(bx+22,150,a,on,20);const hid=a.hidden&&!on;{const nm=hid?'Hidden achievement':a.name;txt(nm,bx+60,148,{size:textW(nm,24)>bw-60?16:24,c:on?'#ffcf8a':'#8a7a6a',w:700})}
  let y=196;for(const l of wrapText(hid?'Keep going. This one stays a secret until it happens.':a.desc,bw,16)){txt(l,bx,y,{c:on?'#e0d4c4':'#8a7f76'});y+=22}
  txt(on?'Unlocked '+new Date(Ach.got[a.id]).toLocaleDateString([], {year:'numeric',month:'short',day:'numeric'}):'Locked',bx,y+14,{c:on?'#9ad08a':'#6a5f58'});
  if(a.id==='PARRY_50'&&!on)txt(`${Ach.stats.parries} / 50`,bx,y+40,{c:'#8a7a6a'});
  txt(`${Ach.count()} / ${ACH.length} unlocked`+(Ach.steam?'   ·   Steam connected':''),x+44,500,{c:'#8a7a6a'});
  hit(UW/2-60,500,120,26,{back:1});if(back)txt(Input.usedPad?'B back':'Esc back',x+w-40,500,{align:'right',c:'#6a5a4a'})}}}

function FieldMenu(){const m={tab:G.fieldTab||0,kid:null,
 set(i){this.tab=(i+FIELD_TABS.length)%FIELD_TABS.length;G.fieldTab=this.tab;this.kid=FIELD_TABS[this.tab][1]()},
 update(dt){const pr=Input.padRaw,pp=Input.padPrevRaw,h=hover();let d=0;
  if(Input.down.KeyQ&&!this._q)d=-1;this._q=!!Input.down.KeyQ;if(Input.down.KeyE&&!this._e)d=1;this._e=!!Input.down.KeyE;
  if(pr[4]&&!pp[4])d=-1;if(pr[5]&&!pp[5])d=1;
  if(Input.mouse.click&&h&&h.ftab!=null){d=h.ftab-this.tab;if(!d)return}
  if(d){this.set(this.tab+d);SFX.menu();Input.flush();return}
  if(Input.pressed.map){closeUI();return}
  this.kid.update(dt)},
 draw(){uiRect(0,0,UW,UH,'rgba(4,3,6,.78)');const w=Math.min(1000,UW-30),x=UW/2-w/2;panel(x,18,w,504,.97);
  // tab widths follow their labels, so they never run together on a narrow screen (4:3, a handheld's second screen)
  const n=FIELD_TABS.length,room=Math.min(n*170,w-120);let fs=26,names=FIELD_TABS.map(t=>t[0]);const lw=()=>names.map(s=>textW(s,fs)),fits=()=>lw().reduce((a,b)=>a+b,0)+n*20<=room;
  if(!fits())fs=18;if(!fits())names=FIELD_SHORT;const ws=lw(),gap=(room-ws.reduce((a,b)=>a+b,0))/n,bx=UW/2-room/2;let tx=bx;
  FIELD_TABS.forEach((t,i)=>{const tw=ws[i]+gap,on=i===this.tab;hit(tx+4,34,tw-8,38,{ftab:i});txt(names[i],tx+tw/2,62,{size:fs,align:'center',w:700,c:on?'#ffcf8a':'#6e6052'});
   if(on){uiRect(tx+tw/2-ws[i]/2+8,72,Math.max(8,ws[i]-16),2,'#e8a860');uiRect(tx+tw/2-3,70,6,6,'#e8a860')}tx+=tw});const tw=room/n;
  const [L,Rt]=Input.usedPad?({ps:['L1','R1'],nin:['L','R']}[Input.padType]||['LB','RB']):['Q','E'];
  if(!(Input.usedTouch&&!Input.usedPad)){txt('◀ '+L,bx-10,62,{align:'right',c:'#8a7a6a'});txt(Rt+' ▶',bx+n*tw+10,62,{c:'#8a7a6a'})}   // with touch, tap the tabs
  this.kid.draw()}};
 m.set(m.tab);return m}

// ---------- Options ----------
function cyc(list,cur,d){const i=list.indexOf(cur);return list[(i+d+list.length)%list.length]}
function OptionsUI(back){const tabs=['Display','Audio','Controls','Gameplay'];
 const SIZES=['1280x720','1600x900','1920x1080','2560x1080','2560x1440','3440x1440','3840x1600','3840x2160'];
 const ch=(f)=>{f();saveSettings()};
 const opt=(label,get,set,list)=>({label,get,left:()=>ch(()=>set(cyc(list,get(),-1))),right:()=>ch(()=>set(cyc(list,get(),1)))});
 const slider=(label,get,set,min,max)=>({label,get:()=>{const v=get();return '■'.repeat(v-min)+'□'.repeat(max-v)+'  '+v},left:()=>ch(()=>set(Math.max(min,get()-1))),right:()=>ch(()=>set(Math.min(max,get()+1)))});
 const name=(m)=>m;
 const DISPLAY=()=>[
  opt('Display mode',()=>SET.mode==='fullscreen'?'Fullscreen':'Windowed',v=>{SET.mode=v==='Fullscreen'?'fullscreen':'windowed';applyDisplay()},['Windowed','Fullscreen']),
  DESKTOP?opt('Window size',()=>SET.win.replace('x',' × '),v=>{SET.win=v.replace(' × ','x');applyDisplay()},SIZES.map(s=>s.replace('x',' × '))):{label:'Window size',get:()=>'Set by browser',dis:1},
  opt('Aspect ratio',()=>({auto:'Auto (fill screen)','16:9':'16:9','16:10':'16:10','21:9':'21:9 ultrawide','32:9':'32:9 super-ultrawide'})[SET.aspect],v=>{SET.aspect={'Auto (fill screen)':'auto','16:9':'16:9','16:10':'16:10','21:9 ultrawide':'21:9','32:9 super-ultrawide':'32:9'}[v];resize()},['Auto (fill screen)','16:9','16:10','21:9 ultrawide','32:9 super-ultrawide']),
  opt('Camera',()=>({close:'Close (recommended)',medium:'Medium',far:'Far'})[SET.zoom],v=>{SET.zoom={'Close (recommended)':'close','Medium':'medium','Far':'far'}[v];resize();if(G.room)camUpdate(1,true)},['Close (recommended)','Medium','Far']),
  opt('Scaling',()=>SET.scaling==='pixel'?'Pixel-perfect':'Smooth',v=>{SET.scaling=v==='Pixel-perfect'?'pixel':'smooth';resize()},['Smooth','Pixel-perfect']),
  opt('Render quality',()=>SET.rscale==='auto'?'Auto':SET.rscale+'x',v=>{SET.rscale=v==='Auto'?'auto':v.replace('x','');resize()},['Auto','1x','2x','3x','4x','6x']),
  opt('Frame limit',()=>SET.fps==='vsync'?'V-Sync':SET.fps+' fps',v=>{SET.fps=v==='V-Sync'?'vsync':v.split(' ')[0]},['V-Sync','30 fps','60 fps','120 fps','144 fps','240 fps']),
  slider('Screen border',()=>SET.border||0,v=>{SET.border=v;resize()},0,10),
  slider('Brightness',()=>SET.bright,v=>SET.bright=v,-5,5),
  opt('Lighting',()=>SET.light==='full'?'Full':'Simple',v=>SET.light=v==='Full'?'full':'simple',['Full','Simple']),
  opt('Particles',()=>({high:'High',low:'Low',off:'Off'})[SET.parts],v=>SET.parts=v.toLowerCase(),['High','Low','Off']),
  opt('Screen shake',()=>({full:'Full',reduced:'Reduced',off:'Off'})[SET.shake],v=>SET.shake=v.toLowerCase(),['Full','Reduced','Off']),
  opt('Flash effects',()=>SET.flash?'On':'Off',v=>SET.flash=v==='On',['On','Off']),
  opt('Show FPS',()=>SET.showFps?'On':'Off',v=>SET.showFps=v==='On',['Off','On'])];
 const AUDIO=()=>[slider('Master volume',()=>SET.vol.master,v=>{SET.vol.master=v;Snd.applyVol()},0,10),slider('Music',()=>SET.vol.music,v=>{SET.vol.music=v;Snd.applyVol()},0,10),
  slider('Sound effects',()=>SET.vol.sfx,v=>{SET.vol.sfx=v;Snd.applyVol();SFX.menu()},0,10),opt('Mute when unfocused',()=>SET.bgMute?'On':'Off',v=>SET.bgMute=v==='On',['On','Off'])];
 const GAMEPLAY=()=>[opt('Text speed',()=>({slow:'Slow',normal:'Normal',fast:'Fast',instant:'Instant'})[SET.textSpeed],v=>SET.textSpeed=v.toLowerCase(),['Slow','Normal','Fast','Instant']),
  opt('Tutorial tips',()=>SET.tips?'On':'Off',v=>SET.tips=v==='On',['On','Off']),
  opt('Damage numbers',()=>SET.dmgNums?'On':'Off',v=>SET.dmgNums=v==='On',['On','Off']),
  {label:'Assists never change the story or the endings.',dis:1,get:()=>''},
  opt('Damage taken',()=>SET.dmgTaken+'%',v=>SET.dmgTaken=parseInt(v),['100%','75%','50%']),
  opt('Enemy speed',()=>SET.foeSpeed+'%',v=>SET.foeSpeed=parseInt(v),['100%','85%','70%']),
  opt('Parry window',()=>SET.parryWide?'Wide':'Normal',v=>SET.parryWide=v==='Wide',['Normal','Wide']),
  opt('Keep Ash on death',()=>SET.keepAsh?'On':'Off',v=>SET.keepAsh=v==='On',['Off','On'])];
 const BINDABLE=ACTIONS;
 return{tab:0,sel:0,col:0,scroll:0,cap:null,msg:'',msgT:0,
 rows(){if(this.tab===0)return DISPLAY();if(this.tab===1)return AUDIO();if(this.tab===3)return GAMEPLAY();
  return BINDABLE.map(a=>({bind:a,label:ACTION_NAMES[a]})).concat([{label:'Reset controls to default',act:()=>{SET.keys=JSON.parse(JSON.stringify(DEF_KEYS));SET.pad=Object.assign({},DEF_PAD);saveSettings();this.say('Controls reset.')}}])},
 say(m){this.msg=m;this.msgT=2.5},
 startCap(a,col){const self=this;this.cap={a,col};SFX.menu();
  if(col<2)Input.capture=code=>{Input.capture=null;if(code==='Escape'){self.cap=null;return}if(code==='Backspace'||code==='Delete'){SET.keys[a][col]='';saveSettings();self.cap=null;return}
   for(const k in SET.keys){const i=SET.keys[k].indexOf(code);if(i>=0&&!(k===a&&i===col)){SET.keys[k][i]='';self.say(`${keyLabel(code)} was removed from ${ACTION_NAMES[k]}.`)}}
   SET.keys[a][col]=code;saveSettings();self.cap=null;SFX.ok();Input.down={}}},
 update(dt){if(this.msgT>0)this.msgT-=dt;
  if(this.cap){if(this.cap.col===2){if(Input.down.Escape||Input.menu.back&&!Input.padRaw[1]){this.cap=null;return}
    for(let i=0;i<Input.padRaw.length;i++)if(Input.padRaw[i]&&!Input.padPrevRaw[i]){for(const k in SET.pad)if(SET.pad[k]===i&&k!==this.cap.a){SET.pad[k]=-1;this.say(`${padLabel(i)} was removed from ${ACTION_NAMES[k]}.`)}
     SET.pad[this.cap.a]=i;saveSettings();this.cap=null;SFX.ok();Input.flush();return}}return}
  const rows=this.rows(),M=Input.menu,h=hover();
  if(M.up){this.sel=(this.sel+rows.length-1)%rows.length;SFX.menu()}if(M.down){this.sel=(this.sel+1)%rows.length;SFX.menu()}
  if(Input.mouse.wheel){this.sel=clamp(this.sel+Input.mouse.wheel,0,rows.length-1)}
  if(h!=null&&Input.mouse.moved){if(typeof h==='object'&&h.tab!=null){}else if(typeof h==='object'&&h.row!=null){this.sel=h.row;if(h.col!=null)this.col=h.col}}
  if(Input.mouse.click&&h!=null&&typeof h==='object'){if(h.tab!=null){this.tab=h.tab;this.sel=0;this.scroll=0;SFX.menu();return}if(h.arrow){const r=rows[h.row];r[h.arrow]&&r[h.arrow]();SFX.menu();return}
   if(h.row!=null){const r=rows[h.row];if(r.bind){const c=h.col??0;if(c===2&&['left','right','up','down'].includes(r.bind))return;this.startCap(r.bind,c);return}if(r.act){r.act();SFX.ok();return}r.right&&r.right();SFX.menu();return}if(h.back){closeUI();back&&back();return}}
  if(this.sel>=rows.length)this.sel=rows.length-1;const r=rows[this.sel];
  if(Input.down.KeyQ&&!this._q){this._q=1;this.tab=(this.tab+3)%4;this.sel=0;this.scroll=0;SFX.menu()}if(!Input.down.KeyQ)this._q=0;
  if(Input.down.KeyE&&!this._e){this._e=1;this.tab=(this.tab+1)%4;this.sel=0;this.scroll=0;SFX.menu()}if(!Input.down.KeyE)this._e=0;
  const pr=Input.padRaw,pp=Input.padPrevRaw;if(pr[4]&&!pp[4]){this.tab=(this.tab+3)%4;this.sel=0;this.scroll=0;SFX.menu()}if(pr[5]&&!pp[5]){this.tab=(this.tab+1)%4;this.sel=0;this.scroll=0;SFX.menu()}
  if(r.bind){const nc=['left','right','up','down'].includes(r.bind)?2:3;if(this.col>=nc)this.col=0;if(M.left){this.col=(this.col+nc-1)%nc;SFX.menu()}if(M.right){this.col=(this.col+1)%nc;SFX.menu()}if(M.ok&&!Input.down.KeyE)this.startCap(r.bind,this.col)}
  else{if(M.left&&r.left){r.left();SFX.menu()}if(M.right&&r.right){r.right();SFX.menu()}if(M.ok&&!Input.down.KeyE){if(r.act){r.act();SFX.ok()}else if(r.right){r.right();SFX.menu()}}}
  if(Input.menu.back&&!Input.down.KeyK){closeUI();back&&back()}},
 draw(){uiRect(0,0,UW,UH,'rgba(0,0,0,.7)');const w=Math.min(940,UW-40),x=UW/2-w/2,y=24,h=492;panel(x,y,w,h,.97);txt('Options',UW/2,66,{size:26,align:'center',w:700,c:'#ffcf8a'});
  const tw=(w-80)/4;tabs.forEach((t,i)=>{const tx=x+40+i*tw;hit(tx,80,tw-8,32,{tab:i});uiRect(tx,80,tw-8,32,i===this.tab?'rgba(232,168,96,.25)':'rgba(255,255,255,.04)');txt(t,tx+tw/2-4,103,{align:'center',c:i===this.tab?'#fff0d8':'#a89880'})});
  const rows=this.rows(),kx=this.tab===2?Math.max(x+w-470,x+52+Math.max(...rows.filter(r=>r.bind).map(r=>textW(r.label,16)))+14):0,narrow=kx>x+w-470,cs=(x+w-20-kx)/3,cx=!kx?[]:narrow?[kx,kx+cs,kx+2*cs]:[x+w-470,x+w-330,x+w-170];   /* on a narrow screen the key columns share what the labels leave */
  {const hint=Input.usedPad?'LB / RB: switch tab':'Q / E: switch tab';if(!kx||x+40+textW(hint,16)<cx[0]-12)txt(hint,x+40,138,{c:'#6a5a4a'})}
  const rowH=30,vis=Math.floor(300/rowH);if(this.sel<this.scroll)this.scroll=this.sel;if(this.sel>=this.scroll+vis)this.scroll=this.sel-vis+1;
  if(this.tab===2){txt(narrow?'Keyboard':'Keyboard / Mouse',narrow?cx[0]:x+w-440,138,{c:'#a89880'});txt(narrow?'Pad':'Controller',narrow?cx[2]:x+w-150,138,{c:'#a89880'})}
  for(let i=this.scroll;i<Math.min(rows.length,this.scroll+vis);i++){const r=rows[i],yy=166+(i-this.scroll)*rowH,s=i===this.sel;hit(x+30,yy-20,w-60,rowH-2,{row:i});
   if(s)uiRect(x+30,yy-21,w-60,rowH-3,'rgba(232,168,96,.12)');txt(r.label,x+52,yy,{c:r.dis?'#6a5f58':s?'#fff0d8':'#cfc2b0'});
   if(r.bind){const mv=['left','right','up','down'].includes(r.bind);const cells=[keyLabel(SET.keys[r.bind][0]),keyLabel(SET.keys[r.bind][1]),mv?(narrow?'Stick/D-pad':'Stick / D-pad'):padLabel(SET.pad[r.bind])];
    cells.forEach((c,ci)=>{const on=s&&this.col===ci,capt=this.cap&&this.cap.a===r.bind&&this.cap.col===ci;const cw=Math.min(130,(ci<2?cx[ci+1]:x+w-14)-cx[ci]);hit(cx[ci]-6,yy-20,cw,rowH-2,{row:i,col:ci});
     if(on||capt)uiRect(cx[ci]-6,yy-20,cw,rowH-4,capt?'rgba(255,180,90,.35)':'rgba(255,255,255,.1)');txt(capt?'Press…':c,cx[ci],yy,{c:capt?'#ffb45e':'#ffcf8a'})})}
   else if(r.get){const v=r.get();txt(v,x+w-60,yy,{align:'right',c:r.dis?'#6a5f58':'#ffcf8a'});if(s&&!r.dis){const vw=textW(v,16);hit(x+w-90-vw,yy-20,24,rowH-2,{row:i,arrow:'left'});hit(x+w-50,yy-20,24,rowH-2,{row:i,arrow:'right'});txt('◀',x+w-84-vw,yy,{c:'#e8a860'});txt('▶',x+w-48,yy,{c:'#e8a860'})}}}
  if(rows.length>vis)txt(`${this.scroll+1}-${Math.min(rows.length,this.scroll+vis)} of ${rows.length}`,x+w-40,476,{align:'right',c:'#6a5a4a'});
  const help=this.cap?(this.cap.col===2?'Press a controller button. Esc cancels.':'Press a key or mouse button. Esc cancels, Backspace clears.'):this.tab===2?((rows[this.sel]||{}).bind==='art'?'Hold Up or Down with it for Art slots 2 and 3.':'Select a slot and confirm to remap it.'):'◀ ▶ to change. Changes save automatically.';
  txt(this.msgT>0?this.msg:help,x+40,476,{c:this.msgT>0?'#ffb45e':'#8a7a6a'});hit(UW/2-60,484,120,28,{back:1});txt('Back',UW/2,504,{align:'center',c:'#a89880'})}}}

// ---------- Journal ----------
function journalEntries(tab){const s=G.save,st=stage();
 if(tab===0){const out=[];for(const r of ROOM_LIST)for(const l of r.loreList)out.push({title:s.lore[l.id]?LORE_META[l.id][0]:'???',sub:s.visited[r.id]?r.name:'Unexplored',body:s.lore[l.id]?LORE[l.id].join('\n\n'):'Not yet found.',has:!!s.lore[l.id]});return out}
 if(tab===1){const ids=['aldren','varek','halvard','maren','tobin','dace','pell','wynn','agna','brann','ossian','captain','morrow','matron','elda','twins','kerrin','isolde','hroth','corvin'];return ids.filter(id=>id==='aldren'||id==='varek'||s.met[id]||(s.mercy[id]==='spare')).map(id=>{const P=PEOPLE[id];let b=P.bio.join('\n\n');if(id==='aldren'&&st>=2)b+='\n\n'+P.bio2.join(' ');if(id==='varek'&&s.flags.revealed)b+='\n\n'+P.bio3.join('\n\n');if(id==='wynn'&&s.flags.wynn)b+='\n\nHe died on the mill road, holding the line.';return{title:P.name,sub:'',body:b,has:true}})}
 if(tab===2){const ids=['husk','hound','archer','crow','knight','dawnguard','warden','wisp','deckhand','acolyte','lamprey','sentry','penitent','wolf','wraith','pathfinder','paladin','brann','sallow','ossian','gnasher','captain','morrow','matron','elda','twins','gullet','kerrin','stag','isolde','hroth','sentinel','corvin','shadow','aldren'].filter(id=>FOES[id]);return ids.map(id=>{const F=FOES[id],k=!!s.seen[id];let b=F.desc;if(k&&s.mercy[id])b+='\n\n'+(s.mercy[id]==='take'?'Flame taken. ':'Spared. ')+F[s.mercy[id]];return{title:k?F.name:'???',sub:BOSSDEF[id]?'Guardian':'',body:k?b:'Defeat this foe to learn more.',has:k}})}
 return ARMS.filter(a=>a.have(s)).map(a=>({title:a.name,sub:'',body:a.desc,has:true}))}
function JournalUI(back){const tabs=['Lore','People','Foes'];return{tab:0,sel:0,scroll:0,
 update(){const M=Input.menu,list=journalEntries(this.tab),h=hover();
  if(M.up){this.sel=(this.sel+list.length-1)%list.length;SFX.menu()}if(M.down){this.sel=(this.sel+1)%list.length;SFX.menu()}
  if(M.left){this.tab=(this.tab+2)%3;this.sel=0;this.scroll=0;SFX.menu()}if(M.right){this.tab=(this.tab+1)%3;this.sel=0;this.scroll=0;SFX.menu()}
  if(Input.mouse.wheel)this.sel=clamp(this.sel+Input.mouse.wheel,0,list.length-1);
  if(h&&typeof h==='object'){if(h.row!=null&&Input.mouse.moved)this.sel=h.row;if(Input.mouse.click){if(h.tab!=null){this.tab=h.tab;this.sel=0;this.scroll=0;SFX.menu()}else if(h.back){closeUI();back&&back();return}}}
  if(Input.back()){closeUI();back&&back()}},
 draw(){const s=G.save;const w=Math.min(1000,UW-30),x=UW/2-w/2;
  const tw=(w-80)/3;tabs.forEach((t,i)=>{const tx=x+40+i*tw;hit(tx,80,tw-8,30,{tab:i});uiRect(tx,80,tw-8,30,i===this.tab?'rgba(232,168,96,.25)':'rgba(255,255,255,.04)');txt(t,tx+tw/2-4,102,{align:'center',c:i===this.tab?'#fff0d8':'#a89880'})});
  const list=journalEntries(this.tab);if(this.sel>=list.length)this.sel=Math.max(0,list.length-1);const lw=Math.min(330,w*.36),rowH=30,vis=12;
  if(this.sel<this.scroll)this.scroll=this.sel;if(this.sel>=this.scroll+vis)this.scroll=this.sel-vis+1;
  for(let i=this.scroll;i<Math.min(list.length,this.scroll+vis);i++){const e=list[i],yy=134+(i-this.scroll)*rowH,sel=i===this.sel;hit(x+28,yy-20,lw,rowH-2,{row:i});
   if(sel)uiRect(x+28,yy-21,lw,rowH-3,'rgba(232,168,96,.14)');txt(e.title,x+44,yy,{c:!e.has?'#5a504a':sel?'#fff0d8':'#cfc2b0'})}
  if(this.tab===0){const n=list.filter(e=>e.has).length;txt(`${n} / ${list.length} found`,x+44,500,{c:'#8a7a6a'})}
  const e=list[this.sel];const bx=x+lw+60,bw=w-lw-100;uiRect(bx-20,116,1,380,'rgba(200,150,100,.25)');
  if(e){txt(e.title,bx,140,{size:24,c:'#ffcf8a',w:700});if(e.sub)txt(e.sub,bx,164,{c:'#8a7a6a'});let y=e.sub?196:180;for(const l of wrapText(e.body,bw,16)){if(y>490)break;txt(l,bx,y,{c:e.has?'#e0d4c4':'#6a5f58'});y+=22}}
  hit(UW/2-60,500,120,26,{back:1});txt(Input.usedPad?'◀ ▶ tabs   B back':'◀ ▶ tabs   Esc back',x+w-40,500,{align:'right',c:'#6a5a4a'})}}}

// ---------- Save slots ----------
function slotSummary(i){const s=loadSlot(i);if(!s)return null;const n=Object.keys(s.bosses).length;
 return{s,area:(s.ng?`NG+${s.ng>1?s.ng:''}  `:'')+(s.roomName||'The Nameless Tomb'),line:`Level ${s.level}  ·  ${n} guardian${n===1?'':'s'}  ·  ${fmtTime(s.time)}${s.cleared?'  ·  ✦':''}`,date:s.savedAt?new Date(s.savedAt).toLocaleString([], {month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}):''}}
function SlotsUI(mode){const self={sel:0,
 pick(i){const sum=slotSummary(i);
  if(mode==='ng'){if(!sum||!sum.s.cleared){SFX.no();return}openUI(Menu(`Begin New Game+ in slot ${i}?`,()=>[{label:'Yes, begin again',sub:'Keep your level, stats, talents, weapons and their reinforcement. Every guardian waits again, stronger.',act:()=>{closeUI();newGamePlus(i)}},{label:'No',act:()=>openUI(SlotsUI('ng'))}],{sub:true,header:()=>`${sum.area} · ${sum.line}`,w:680,onBack:()=>openUI(SlotsUI('ng'))}));return}
  if(mode==='new'){if(sum)openUI(Menu(`Overwrite slot ${i}?`,()=>[{label:'Yes, begin anew',act:()=>{closeUI();newGame(i)}},{label:'No',act:()=>openUI(SlotsUI('new'))}],{header:()=>`${sum.area} · ${sum.line}`,w:620}));else{closeUI();newGame(i)}return}
  if(!sum){SFX.no();return}
  openUI(Menu(`Slot ${i}`,()=>[{label:'Load',act:()=>{closeUI();continueGame(i)}},
   {label:'Copy to another slot',act:()=>openUI(Menu('Copy to',()=>[1,2,3].filter(k=>k!==i).map(k=>{const t=slotSummary(k);return{label:`Slot ${k}`,right:t?'Overwrite':'Empty',act:()=>{copySlot(i,k);SFX.ok();openUI(SlotsUI('load'))}}}).concat([{label:'Back',act:()=>openUI(SlotsUI('load'))}]),{w:520,onBack:()=>openUI(SlotsUI('load'))}))},
   {label:'Delete',act:()=>openUI(Menu(`Delete slot ${i}?`,()=>[{label:'Yes, delete it forever',act:()=>{deleteSlot(i);SFX.ok();openUI(SlotsUI('load'))}},{label:'No',act:()=>openUI(SlotsUI('load'))}],{header:()=>'This cannot be undone.',w:560,onBack:()=>openUI(SlotsUI('load'))}))},
   {label:'Back',act:()=>openUI(SlotsUI('load'))}],{header:()=>`${sum.area} · ${sum.line}`,w:620,onBack:()=>openUI(SlotsUI('load'))}))},
 update(){const M=Input.menu,h=hover();if(M.up){this.sel=(this.sel+2)%3;SFX.menu()}if(M.down){this.sel=(this.sel+1)%3;SFX.menu()}
  if(typeof h==='number'&&Input.mouse.moved)this.sel=h;if(M.ok||(Input.mouse.click&&h===this.sel)){SFX.ok();this.pick(this.sel+1)}else if(Input.back())closeUI()},
 draw(){uiRect(0,0,UW,UH,'rgba(0,0,0,.6)');const w=Math.min(720,UW-60),x=UW/2-w/2;panel(x,40,w,460,.96);txt(mode==='new'?'New Game: choose a slot':mode==='ng'?'New Game+: choose a finished story':'Load Game',UW/2,86,{size:26,align:'center',w:700,c:'#ffcf8a'});
  for(let i=0;i<3;i++){const y=112+i*118,sel=i===this.sel,sum=slotSummary(i+1);hit(x+30,y,w-60,104,i);uiRect(x+30,y,w-60,104,sel?'rgba(232,168,96,.16)':'rgba(255,255,255,.04)');
   if(sel){ctx.save();uiT();ctx.strokeStyle='#ffcf8a';ctx.lineWidth=2;ctx.strokeRect(x+30,y,w-60,104);ctx.restore()}
   txt(`SLOT ${i+1}`,x+54,y+32,{c:sel?'#ffcf8a':'#a89880',w:700});
   if(sum){txt(sum.area,x+170,y+32,{size:24,c:'#f0e0c8'});txt(sum.line,x+170,y+62,{c:'#cfc2b0'});txt(`Deaths: ${sum.s.deaths}   ·   ${sum.date}`,x+170,y+88,{c:'#8a7a6a'})}
   else txt('Empty',x+170,y+58,{c:'#6a5f58'})}
  txt(mode==='new'?'Choose where to begin your journey.':mode==='ng'?'Only a slot whose story has ended (✦) can begin again.':'Confirm a slot to load, copy or delete it.',UW/2,486,{align:'center',c:'#8a7a6a'})}};return self}

// ---------- Title ----------
let TART=null;
function buildTitleArt(){const W=VW,H=VH;const mk=()=>{const c=mkCanvas(W,H);return[c,c.getContext('2d')]};
 const [sky,g]=mk();let gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#07040a');gr.addColorStop(.45,'#2a0b12');gr.addColorStop(.75,'#7a2416');gr.addColorStop(1,'#c4562a');g.fillStyle=gr;g.fillRect(0,0,W,H);
 for(let i=0;i<120;i++){g.fillStyle=`rgba(230,220,255,${.2+hash2(i,9)*.6})`;g.fillRect(hash2(i,1)*W|0,hash2(i,2)*H*.45|0,1,1)}
 // The moon: a crisp pixel disc with three-tone shading and soft maria. Its glow is drawn at full resolution in Title.draw.
 const mr=Math.round(H*.1),mx=Math.round(W*.7),my=Math.round(H*.2),moon=mkCanvas(mr*2+2,mr*2+2),mc=moon.getContext('2d'),mi=mc.createImageData(mr*2+2,mr*2+2);
 const MT=[[250,236,218],[232,206,186],[206,168,152],[168,122,116]].map(c=>c);
 for(let y=0;y<mr*2+2;y++)for(let x=0;x<mr*2+2;x++){const dx=(x+.5-mr-1)/mr,dy=(y+.5-mr-1)/mr,r2=dx*dx+dy*dy;if(r2>1)continue;const nz=Math.sqrt(1-r2);
  let l=dx*.42-dy*.34+nz*.84;const mare=vnoise(x*.13+3,y*.13+7,5)*.75+vnoise(x*.32,y*.32,9)*.25;if(mare>.6)l-=.2;
  const tone=l>.82?0:l>.58?1:l>.3?2:3,c=MT[Math.min(3,tone+(r2>.86&&tone<3?1:0))],i=(y*(mr*2+2)+x)*4;mi.data[i]=c[0];mi.data[i+1]=c[1];mi.data[i+2]=c[2];mi.data[i+3]=255}
 mc.putImageData(mi,0,0);
 const [far,f]=mk();ridge(f,W,H*.78,H*.22,W*.18,'#3a1116',11);ridge(f,W,H*.86,H*.12,W*.1,'#2a0c10',12);
 // the castle on its cliff
 const [cas,c]=mk();const cx0=W*.6,base=H*.66,k=H/215;const col='#16070b',rim='#8a3a34';
 const hz=c.createRadialGradient(cx0+20*k,base,10,cx0+20*k,base,H*.6);hz.addColorStop(0,'rgba(255,110,50,.35)');hz.addColorStop(1,'rgba(255,80,40,0)');c.fillStyle=hz;c.fillRect(0,0,W,H);
 c.fillStyle=col;c.beginPath();c.moveTo(cx0-55*k,H);c.lineTo(cx0-48*k,base+18*k);c.lineTo(cx0-30*k,base+4*k);c.lineTo(cx0+70*k,base);c.lineTo(cx0+92*k,base+22*k);c.lineTo(cx0+110*k,H);c.fill();
 const tower=(x,w,h,roof,spire)=>{c.fillStyle=col;c.fillRect(cx0+x*k,base-h*k,w*k,h*k+2);for(let i=0;i<w;i+=3)c.fillRect(cx0+(x+i)*k,base-(h+2.5)*k,1.6*k,2.5*k);
  if(roof){c.beginPath();c.moveTo(cx0+(x-2)*k,base-h*k);c.lineTo(cx0+(x+w/2)*k,base-(h+roof)*k);c.lineTo(cx0+(x+w+2)*k,base-h*k);c.fill()}
  if(spire){c.fillRect(cx0+(x+w/2-.4)*k,base-(h+roof+spire)*k,.8*k,spire*k)}c.fillStyle=rim;c.fillRect(cx0+(x+w-1)*k,base-h*k,1*k,h*k)};
 tower(-24,90,26,0,0);tower(-22,10,52,16,0);tower(-6,12,70,20,6);tower(12,16,96,30,14);tower(32,11,64,18,0);tower(48,10,48,14,5);tower(62,8,38,10,0);tower(26,5,80,12,0);
 c.fillStyle=col;c.beginPath();c.moveTo(cx0-40*k,base-6*k);c.lineTo(cx0-24*k,base-6*k);c.lineTo(cx0-24*k,base-2*k);c.arc(cx0-32*k,base-2*k,8*k,0,Math.PI,true);c.fill();c.fillRect(cx0-52*k,base-34*k,10*k,40*k);c.beginPath();c.moveTo(cx0-54*k,base-34*k);c.lineTo(cx0-47*k,base-48*k);c.lineTo(cx0-40*k,base-34*k);c.fill();
 c.fillStyle='#5a0c14';c.fillRect(cx0+20.2*k,base-140*k,6*k,3.5*k);
 c.strokeStyle=rim;c.lineWidth=1;c.beginPath();c.moveTo(cx0+70*k,base);c.lineTo(cx0+92*k,base+22*k);c.lineTo(cx0+110*k,H);c.stroke();for(let i=0;i<40;i++){c.fillStyle=i%2?'#24090e':'#0e0407';c.fillRect(cx0+(-45+hash2(i,4)*150)*k,base+(6+hash2(i,5)*60)*k,(3+hash2(i,6)*8)*k,1*k)}
 const wins=[];for(let i=0;i<26;i++){const tx=[[-22,10,52],[-6,12,70],[12,16,96],[32,11,64],[48,10,48],[62,8,38],[-24,90,26]][i%7];wins.push([cx0+(tx[0]+1.5+hash2(i,1)*(tx[1]-3))*k,base-(4+hash2(i,2)*(tx[2]-8))*k,hash2(i,3)])}
 const [mid,m]=mk();for(let i=0;i<7;i++){if(i===3||i===4)continue;bigTree(m,W*(i*.16)+hash2(i,7)*20,H*1.04,H*(.34+hash2(i,8)*.12),'#14050a','#240a0e',['#1c0508','#30080e','#4e1018'],i+40)}
 const [fg,q]=mk();q.fillStyle='#050203';q.beginPath();q.moveTo(0,H*.88);q.quadraticCurveTo(W*.1,H*.82,W*.2,H*.865);q.lineTo(W*.28,H*.92);q.quadraticCurveTo(W*.33,H*.95,W*.38,H);q.lineTo(0,H);q.fill();
 q.strokeStyle='#050203';q.lineWidth=2;branch(q,W*.05,H*.82,.25,H*.16,3,4,99,'#050203',null);
 // a soft smoke puff, so rising smoke never draws hard rings over the moon
 const puff=mkCanvas(64,64),pc=puff.getContext('2d'),pg=pc.createRadialGradient(32,32,0,32,32,32);pg.addColorStop(0,'rgba(30,12,14,1)');pg.addColorStop(.55,'rgba(30,12,14,.55)');pg.addColorStop(1,'rgba(30,12,14,0)');pc.fillStyle=pg;pc.fillRect(0,0,64,64);
 TART={W,H,sky,far,cas,mid,fg,wins,knight:[W*.245,H*.895],moon,mx,my,mr,puff}}
const Title={sel:0,started:false,t:0,pre:0,
 items(){const m=readMeta(),last=m.last&&loadSlot(m.last)?m.last:([1,2,3].find(k=>loadSlot(k))||0);const any=[1,2,3].some(k=>loadSlot(k));const o=[];
  if(last)o.push({l:'Continue',a:()=>{Input.flush();continueGame(last)}});if(any)o.push({l:'Load Game',a:()=>openUI(SlotsUI('load'))});
  o.push({l:'New Game',a:()=>openUI(SlotsUI('new'))});if([1,2,3].some(k=>{const s=loadSlot(k);return s&&s.cleared}))o.push({l:'New Game+',a:()=>openUI(SlotsUI('ng'))});o.push({l:'Achievements',a:()=>openUI(AchUI(()=>{}))});o.push({l:'Options',a:()=>openUI(OptionsUI())});if(DESKTOP)o.push({l:'Quit',a:()=>DESKTOP.quit()});return o},
 update(dt){this.t+=dt;if(this.pre<ROOM_LIST.length){const r=ROOM_LIST[this.pre++];if(!r.canvas)renderRoom(r)}
  if(G.ui){G.ui.update(dt);return}
  if(!this.started){if(ACTIONS.some(a=>Input.pressed[a])||Input.menu.ok||Input.mouse.click){this.started=true;Snd.init();Music.set('title');SFX.ok();Input.flush()}return}
  const its=this.items();if(Input.menu.up){this.sel=(this.sel+its.length-1)%its.length;SFX.menu()}if(Input.menu.down){this.sel=(this.sel+1)%its.length;SFX.menu()}
  if(this.sel>=its.length)this.sel=0;const h=hover();if(typeof h==='number'&&Input.mouse.moved)this.sel=h;
  if(Input.menu.ok||(Input.mouse.click&&h===this.sel)){SFX.ok();its[this.sel].a()}},
 draw(){const t=this.t;if(!TART||TART.W!==VW||TART.H!==VH)buildTitleArt();const A=TART;vT();
  ctx.drawImage(A.sky,0,0);
  {const gl=ctx.createRadialGradient(A.mx,A.my,A.mr*.8,A.mx,A.my,A.mr*4.4);gl.addColorStop(0,'rgba(255,222,200,.38)');gl.addColorStop(.12,'rgba(255,196,165,.22)');gl.addColorStop(.35,'rgba(255,150,110,.09)');gl.addColorStop(.7,'rgba(255,120,80,.025)');gl.addColorStop(1,'rgba(255,110,70,0)');
   ctx.fillStyle=gl;ctx.fillRect(A.mx-A.mr*4.4,A.my-A.mr*4.4,A.mr*8.8,A.mr*8.8);ctx.drawImage(A.moon,A.mx-A.mr-1,A.my-A.mr-1)}
  for(let i=0;i<5;i++){const y=A.H*(.12+i*.07),x=((t*(3+i)*1.5+hash2(i,1)*A.W*2)%(A.W*1.6))-A.W*.3;ctx.fillStyle=`rgba(20,6,10,${.35+i*.05})`;ctx.beginPath();ctx.ellipse(x,y,A.W*.22,A.H*.018,0,0,7);ctx.fill()}
  ctx.drawImage(A.far,0,0);ctx.drawImage(A.cas,0,0);
  ctx.globalCompositeOperation='lighter';for(const [wx,wy,h] of A.wins){const f=.6+.4*Math.sin(t*(2+h*5)+h*20);ctx.fillStyle=`rgba(255,${150+h*60|0},70,${f})`;ctx.fillRect(wx,wy,Math.max(1.2,A.H/160),Math.max(2,A.H/100))}
  ctx.globalCompositeOperation='source-over';
  for(let i=0;i<3;i++){const sx=A.W*(.6+i*.05),sy=A.H*(.3+i*.04);ctx.imageSmoothingEnabled=true;for(let j=0;j<14;j++){const k=((t*.08+j/14+i*.3)%1),r=4+k*18;ctx.globalAlpha=.2*(1-k)*Math.min(1,k*6);ctx.drawImage(A.puff,sx+Math.sin(k*6+i)*8+k*30-r,sy-k*A.H*.35-r,r*2,r*2)}ctx.globalAlpha=1;ctx.imageSmoothingEnabled=false}
  ctx.drawImage(A.mid,0,0);
  const fogY=A.H*.88;const fgr=ctx.createLinearGradient(0,fogY-30,0,A.H);fgr.addColorStop(0,'rgba(120,40,30,0)');fgr.addColorStop(1,'rgba(120,40,30,.45)');ctx.fillStyle=fgr;ctx.fillRect(0,fogY-30,A.W,A.H);
  ctx.drawImage(A.fg,0,0);
  if(!this.dummy)this.dummy={face:1,anim:0,state:'normal',vx:0,vy:0,onGround:true,inv:0,dead:false,flash:0,runPh:0,squash:0,parryFx:0,x:0,y:0,w:10,h:24,cape:null};
  const d=this.dummy;d.anim=t;d.cx=A.knight[0];d.by=A.knight[1];if(!G.save)G.save=newSave();updateCape(d,1/60);if(d.cape)for(const c of d.cape){c.x+=Math.sin(t*2)*.05+.06}drawPlayer(d);
  ctx.globalCompositeOperation='lighter';for(let i=0;i<70;i++){const x=(hash2(i,1)*A.W+Math.sin(t*.5+i)*20+A.W)%A.W,y=A.H-((t*(8+hash2(i,2)*26)+hash2(i,3)*A.H)%A.H);R(x,y,1,1,hash2(i,5)<.5?'#ff8a2a':'#ffd080')}ctx.globalCompositeOperation='source-over';
  for(let i=0;i<14;i++){const x=(hash2(i,11)*A.W*1.4-t*(12+hash2(i,12)*14))%(A.W*1.4),y=((t*(10+hash2(i,13)*10)+hash2(i,14)*A.H)%A.H);R((x+A.W*1.4)%(A.W*1.4)-A.W*.2,y,2,1,hash2(i,15)<.5?'#7a1420':'#b0262c')}
  const v=ctx.createRadialGradient(A.W/2,A.H/2,A.H*.3,A.W/2,A.H/2,A.W*.7);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.6)');ctx.fillStyle=v;ctx.fillRect(0,0,A.W,A.H);
  const a=Math.min(1,t/1.5),L=Math.max(40,UW*.05);txt('THE NAMELESS',L,96,{size:60,w:900,c:'#f0d0a0',shc:'#2a0a04',a});txt('FLAME',L,160,{size:60,w:900,c:'#f0d0a0',shc:'#2a0a04',a});
  txt('What does the ash remember?',L+4,200,{c:'#c88a5a',a:a*.9});
  if(this.clean)return;   // tools/itch.js: the title art alone, for the store banner
  if(!this.started){if(Math.floor(t*2)%2)txt(MOBILE?'Tap to start':'Press any key or button',L+4,300,{c:'#eadfcf'})}
  else this.items().forEach((it,i)=>{const s=i===this.sel,yy=266+i*34;hit(L-10,yy-24,300,30,i);txt((s?'◆ ':'')+it.l,L+4,yy,{size:22,c:s?'#ffcf8a':'#b8a090'})});
  txt('v'+VERSION,20,UH-14,{c:'#5a4a3a'});if(!MOBILE)txt('F11 / Alt+Enter: fullscreen',UW-20,UH-14,{align:'right',c:'#5a4a3a'})}};
// ---------- Update ----------
function ambient(dt){const r=G.room,A=AREAS[r.area],cx=G.cam.x,cy=G.cam.y;const k=A.parts;if(Math.random()>dt*26*(VW/480))return;
 if(k==='embers'&&Math.random()<.25)Parts.add(cx+rand(0,VW+60),cy-4,{c:pick(['#7a1420','#b0262c']),vx:rand(-22,-6),vy:rand(12,24),life:rand(6,10),s:2});
 if(k==='embers')Parts.add(cx+rand(0,VW),cy+VH+4,{c:pick(['#ff8a2a','#ffb060','#ff5a1a']),vx:rand(-10,10),vy:rand(-40,-15),life:rand(3,6),s:1});
 else if(k==='ash'){Parts.add(cx+rand(0,VW+60),cy-4,{c:pick(['#8a7a70','#5a4c46','#ff7a2a']),vx:rand(-20,-6),vy:rand(8,22),life:rand(6,10),s:1});if(Math.random()<.35)Parts.add(cx+rand(0,VW+60),cy-4,{c:pick(['#7a1420','#b0262c','#4a0c12']),vx:rand(-26,-8),vy:rand(12,26),life:rand(6,10),s:2})}
 else if(k==='rain'){for(let i=0;i<3;i++)Parts.add(cx+rand(0,VW+60),cy-4,{c:'rgba(170,180,200,.55)',vx:-60,vy:rand(360,440),life:.8,s:1})}
 else if(k==='snow'){Parts.add(cx+rand(0,VW+80),cy-4,{c:pick(['#ffffff','#e8f0f8','#cfd8e6']),vx:rand(-34,-10),vy:rand(14,30),life:rand(6,10),s:pick([1,1,2])})}
 else if(k==='dust')Parts.add(cx+rand(0,VW),cy+rand(0,VH),{c:'rgba(200,190,220,.5)',vx:rand(-4,4),vy:rand(-4,4),life:rand(2,4),s:1});
 else if(k==='drip'){if(Math.random()<.4)Parts.add(cx+rand(0,VW),cy,{c:'#6ab0a8',vy:120,g:200,life:1.2,s:1})}
 else if(k==='motes')Parts.add(cx+rand(0,VW),cy+rand(0,VH),{c:pick(['#b070ff','#7a4aa0']),vx:rand(-6,6),vy:rand(-10,0),life:rand(2,4),s:1});
 else if(k==='mist')Parts.add(cx+VW+4,cy+rand(VH*.5,VH),{c:'rgba(200,215,220,.25)',vx:rand(-30,-15),life:rand(6,12),s:2})}
function snapPrev(){const p=G.player;if(p){p._px=p.x;p._py=p.y}for(const e of G.enemies){e._px=e.x;e._py=e.y}if(G.boss){G.boss._px=G.boss.x;G.boss._py=G.boss.y}G.cam._x=G.cam.x;G.cam._y=G.cam.y}
function update(rdt){Input.update(rdt,G.hitstop>0&&!G.ui);Music.update();G.time+=rdt;Ach.update(rdt);
 if(G.fade>0){G.fade=Math.max(0,G.fade-rdt*(G.fadeSpd||3));if(!G.fade)G.fadeSpd=0}if(G.white>0)G.white=Math.max(0,G.white-rdt*1.2);
 for(const f of G.ftxt)f.t+=rdt;G.ftxt=G.ftxt.filter(f=>f.t<1.2);for(const q of G.perils)q.t+=rdt;G.perils=G.perils.filter(q=>q.t<.7);for(const q of G.fx)q.t+=rdt;G.fx=G.fx.filter(q=>q.t<.22);
 if(G.state==='title'){Amb.set(null);return Title.update(rdt)}
 Amb.update(rdt);if(G.lightning>0)G.lightning=Math.max(0,G.lightning-rdt*2.5);
 snapPrev();
 if(G.ui){G.ui.update(rdt);return}
 G.bars=approach(G.bars||0,G.cine?1:0,rdt*2.5);
 if(G.cine){updateCine(rdt);if(G.boss)G.boss.update(rdt);Parts.update(rdt);camUpdate(rdt,false);for(const k of['card'])if(G[k]){G[k].t+=rdt}return}
 if(G.hitstop>0){G.hitstop-=rdt;return}
 let dt=rdt;if(G.slowT>0){G.slowT-=rdt;dt=rdt*.3}
 const p=G.player,s=G.save;s.time+=rdt;
 if(Input.pressed.pause&&!p.dead)return openUI(PauseMenu());
 if(Input.pressed.map&&!p.dead)return openUI(FieldMenu());
 // Slow-motion (perfect dodge, parry, a boss falling) slows the world, never the player.
 const edt=dt*SET.foeSpeed/100; // assist: enemy speed
 p.update(rdt);if(!s.flags.dropTip&&p.onGround&&p.onOneWay()&&G.room.id==='village'){s.flags.dropTip=1;showTip('drop')}
 for(const e of G.enemies)e.update(edt);G.enemies=G.enemies.filter(e=>!e.gone);
 if(G.boss){SYNC.pre();G.boss.update(edt);SYNC.tick(edt);const b=G.boss;
  if(b&&!b.active&&!b.kneel&&!G.cine&&!p.dead&&(p.onGround||p.swim)&&G.room.gates.every(g=>Math.abs(g.x*TILE+8-p.cx)>40||Math.abs(g.y*TILE+8-p.cy)>40))startBoss()}
 if(G.ui)return;
 updateProj(edt);updateHaz(edt);Parts.update(dt);ambient(dt);updateCritters(dt);
 if(!p.dead&&p.hp<p.maxHp()*.25){G.hbT=(G.hbT||0)-rdt;if(G.hbT<=0&&Snd.ac){G.hbT=.9;G.hbPulse=1;const t=Snd.ac.currentTime;INST.heart(0,t,.3,.22,{}).connect(Snd.sfx);INST.heart(0,t+.22,.3,.15,{}).connect(Snd.sfx)}}if(G.hbPulse>0)G.hbPulse-=rdt*1.6;
 for(const o of G.objs){if(o.gone)continue;const near=Math.abs(p.cx-o.x)<14&&Math.abs(p.by-o.y)<22;if((o.kind==='echo'||o.kind==='item')&&near&&!p.dead){touchObj(o);if(G.ui)break}}
 G.objs=G.objs.filter(o=>!o.gone);
 G.near=null;if(!p.dead&&p.onGround&&(p.state==='normal'||p.state==='block')&&!(G.boss&&G.boss.active)){let best=22;for(const o of G.objs){if(!['shrine','npc','lore'].includes(o.kind))continue;const d=Math.abs(p.cx-o.x);if(d<best&&Math.abs(p.by-o.y)<20){best=d;G.near=o}}}
 if(G.near&&!G.ui&&(Input.take('interact')||(Input.pressed.up&&Input.take('up')))){interact(G.near);return}
 if(!p.dead){const r=roomAt(Math.floor(p.cx/TILE),Math.floor(p.cy/TILE));if(r&&r!==G.room&&!G.room.fight){enterRoom(r);camUpdate(1,true);snapPrev()}}
 if(p.dead&&p.deadT>1.4&&!G.ui)openUI(DeathScreen());
 const rb=roomBounds(G.room);if(p.y>rb.y+rb.h+64&&!p.dead){p.hp-=Math.round(20*SET.dmgTaken/100);if(p.hp<=0){p.hp=0;p.die()}else G.respawnSafe()}
 camUpdate(rdt,false);
 if(G.shake>0)G.shake=Math.max(0,G.shake-rdt*22);
 if(s.tp>0&&!s.flags.tpTip){s.flags.tpTip=1;showTip('talent')}
 for(const k of['banner','card','tip','shardPop'])if(G[k]){G[k].t+=rdt;if(G[k].t>(k==='tip'?7:k==='card'?3.6:k==='shardPop'?2:3.2))G[k]=null}
 if(G.weaponPop>0)G.weaponPop-=rdt;if(G.soulWarn>0)G.soulWarn-=rdt;if(G.artWarn&&G.artWarn.t>0)G.artWarn.t-=rdt}

function tutFloor(r,col){r.tf=r.tf||{};if(r.tf[col]==null){let y=r.h-2;for(;y>=1;y--)if(r.t[y][col]==='.'&&r.t[y-1][col]==='.'&&'#-'.includes(r.t[y+1][col]))break;r.tf[col]=(r.oy+y+1)*TILE}return r.tf[col]}
// ---------- Draw ----------
// Impact spark: a white star and rays at the point of contact, bigger for heavy and guard-breaking hits
function drawFx(){ctx.save();ctx.globalCompositeOperation='lighter';for(const q of G.fx){const k=q.t/.22,a=1-k,s=(q.big?1.5:1)*(.6+k*.9);ctx.save();ctx.translate(q.x,q.y);ctx.rotate(q.dir*.35);
 ctx.fillStyle=`rgba(255,255,255,${a})`;ctx.beginPath();ctx.moveTo(-12*s,0);ctx.lineTo(0,-1.6*s);ctx.lineTo(12*s,0);ctx.lineTo(0,1.6*s);ctx.fill();ctx.beginPath();ctx.moveTo(0,-7*s);ctx.lineTo(1.2*s,0);ctx.lineTo(0,7*s);ctx.lineTo(-1.2*s,0);ctx.fill();
 ctx.strokeStyle=`rgba(255,220,170,${a*.8})`;ctx.lineWidth=1;for(let i=0;i<6;i++){const an=i*1.05+.3,r0=4*s+k*6,r1=r0+5*s;ctx.beginPath();ctx.moveTo(Math.cos(an)*r0,Math.sin(an)*r0);ctx.lineTo(Math.cos(an)*r1,Math.sin(an)*r1);ctx.stroke()}
 if(q.big){ctx.strokeStyle=`rgba(255,240,220,${a*.6})`;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,0,6+k*18,0,7);ctx.stroke()}ctx.restore()}ctx.restore()}
function drawPerils(){for(const q of G.perils){const e=q.e,k=q.t/.7,a=k<.1?k/.1:Math.max(0,1-(k-.55)/.45),s=1+Math.max(0,.15-k)*3,x=e.cx,y=e.y-11+q.dy;
 ctx.save();ctx.translate(x,y);ctx.globalAlpha=a;ctx.globalCompositeOperation='lighter';circ(0,0,10*s,'rgba(255,40,30,.22)');
 ctx.strokeStyle='rgba(255,110,90,.85)';ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,0,5+k*16,0,7);ctx.stroke();
 for(let i=0;i<4;i++){const an=i*Math.PI/2;R(Math.cos(an)*(6+k*6)-.5,Math.sin(an)*(6+k*6)-.5,1,1,'#ffd0c0')}ctx.globalCompositeOperation='source-over';
 ctx.rotate(Math.PI/4);R(-4.4*s,-4.4*s,8.8*s,8.8*s,'#2a0406');R(-3.6*s,-3.6*s,7.2*s,7.2*s,'#e0241c');R(-3.6*s,-3.6*s,7.2*s,1.2,'#ff6a50');ctx.rotate(-Math.PI/4);
 R(-.6,-2.8,1.2,3.4,'#fff4e8');R(-.6,1.4,1.2,1.2,'#fff4e8');ctx.restore()}}
function withInterp(a,fn){const L=[G.player,...G.enemies];if(G.boss)L.push(G.boss);const saved=L.map(e=>[e.x,e.y]);
 for(const e of L){if(e._px!==undefined&&Math.abs(e.x-e._px)<40&&Math.abs(e.y-e._py)<40){e.x=lerp(e._px,e.x,a);e.y=lerp(e._py,e.y,a)}}
 try{fn()}finally{L.forEach((e,i)=>{e.x=saved[i][0];e.y=saved[i][1]})}}
function draw(alpha){HITS=[];ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.imageSmoothingEnabled=false;ctx.fillStyle='#000';ctx.fillRect(0,0,cv.width,cv.height);
 if(G.state==='title'){Title.draw();if(G.ui)G.ui.draw();overlayFade();drawTouch();drawAchPop();drawFps();return}
 withInterp(alpha,()=>drawWorld(alpha));G.cull=null;
 if(G.bars>0){vT();const h=Math.round(VH*.12*G.bars*G.bars*(3-2*G.bars));ctx.fillStyle='#000';ctx.fillRect(0,0,VW,h);ctx.fillRect(0,VH-h,VW,h)}
 if(!G.cine)drawHUD();else drawCard();if(G.ui)G.ui.draw();overlayFade();drawTouch();drawAchPop();drawFps()}
function drawWorld(alpha){const r=G.room,A=AREAS[r.area],t=G.time,p=G.player;
 const sh=G.shake>.3?G.shake:0,camx=lerp(G.cam._x,G.cam.x,alpha),camy=lerp(G.cam._y,G.cam.y,alpha);
 const cx=camx+(sh?rand(-sh,sh)*.6:0),cy=camy+(sh?rand(-sh,sh)*.6:0);G.cull={x:cx-24,y:cy-24,x2:cx+VW+24,y2:cy+VH+24};
 vT();drawSky(r.area);drawBG(r.area,cx,cy,r);drawMist(r.area,cx,cy,r,t,false);
 if(r.area==='tower'){ctx.strokeStyle='rgba(170,190,235,.28)';ctx.lineWidth=1;ctx.beginPath();for(let i=0;i<90;i++){const x=(hash2(i,1)*VW*1.3+t*120-cx*.3)%(VW*1.3)-VW*.15,y=(hash2(i,2)*VH+t*(380+hash2(i,3)*120))%(VH+30)-20;ctx.moveTo(x,y);ctx.lineTo(x-3,y+9)}ctx.stroke();
  if(G.lightning>0){ctx.fillStyle=`rgba(220,230,255,${G.lightning*.5})`;ctx.fillRect(0,0,VW,VH)}}
 if(r.area==='light'){const a=Math.sin(t*.6)*.9,bx=VW*.5+Math.sin(t*.6)*VW*.6;ctx.save();ctx.globalCompositeOperation='lighter';const gr=ctx.createLinearGradient(VW*.5,0,bx,VH*.2);gr.addColorStop(0,'rgba(255,230,170,.0)');gr.addColorStop(1,'rgba(255,230,170,.14)');ctx.fillStyle=gr;ctx.beginPath();ctx.moveTo(VW*.5,-10);ctx.lineTo(bx-60*(1-Math.abs(a)),VH*.45);ctx.lineTo(bx+60*(1-Math.abs(a)),VH*.45);ctx.fill();ctx.restore();
  ctx.strokeStyle='rgba(170,190,235,.22)';ctx.lineWidth=1;ctx.beginPath();for(let i=0;i<70;i++){const x=(hash2(i,1)*VW*1.3+t*160-cx*.3)%(VW*1.3)-VW*.15,y=(hash2(i,2)*VH+t*(420+hash2(i,3)*120))%(VH+30)-20;ctx.moveTo(x,y);ctx.lineTo(x-5,y+9)}ctx.stroke();if(G.lightning>0){ctx.fillStyle=`rgba(220,230,255,${G.lightning*.45})`;ctx.fillRect(0,0,VW,VH)}}
 wT(cx,cy);
 for(const o of ROOM_LIST){if(o===r||!o.canvas)continue;const x=o.ox*TILE,y=o.oy*TILE;if(x>cx+VW||y>cy+VH||x+o.w*TILE<cx||y+o.h*TILE<cy)continue;ctx.drawImage(o.canvas,x,y)}
 ctx.drawImage(r.canvas,r.ox*TILE,r.oy*TILE);
 const lights=[{x:p.cx,y:p.cy-4,r:p.dead?50:105,i:1}];
 for(const g of r.gates)if(tileAt(g.x,g.y)==='#')drawGate(g,t);
 if(r.anchors.length){const hot=G.save.hasGrapple&&!p.dead?p.grappleTarget():null;for(const a of r.anchors)drawAnchor(a,t,a===hot)}
 for(const [vx,vy] of r.veils){drawVeil(vx,vy,t);lights.push({x:vx*TILE+8,y:vy*TILE+8,r:22,i:.5,c:'rgba(120,50,170,.25)'})}
 for(const d of r.decor){if(d.k==='T'){drawTorch(d,t);lights.push({x:d.x,y:d.y-28,r:80+Math.sin(t*9+d.x)*4,c:'rgba(255,140,60,.28)'})}if(d.k==='F'){drawFire(d,t);lights.push({x:d.x,y:d.y-8,r:120+Math.sin(t*7)*6,c:'rgba(255,120,40,.35)'})}}
 for(const o of G.objs){if(o.kind==='shrine'){drawShrine(o,t,G.save.shrine.room===r.id);lights.push({x:o.x,y:o.y-26,r:110,c:'rgba(255,150,70,.35)'})}
  else if(o.kind==='npc'){if(o.boss){if(!o.actor)o.boss.face=p.cx<o.x?-1:1;o.boss.anim=t;o.boss.draw(t)}else drawNPC(o,t);if(o.id==='halvard'||o.id.startsWith('agna'))lights.push({x:o.x+6,y:o.y-12,r:50,c:'rgba(255,190,100,.2)'})}
  else if(o.kind==='lore'){drawLore(o,t);lights.push({x:o.x,y:o.y-24,r:30,i:.6})}
  else if(o.kind==='item'){const g3=o.type==='sigil3';drawOrb(o.x,o.y,t,o.type==='bow'||o.type==='weapon'||o.type==='armour'?'#e8dcb0':o.type==='ashes'?'#d8c8a0':g3?'#fff0c0':o.type==='sigil'?'#cfe0ff':o.type==='ore'?'#c8a0a0':'#ff9a4a',o.type==='ashes'?'#8a7a60':g3?'#d8a040':o.type==='sigil'?'#5a7ad0':o.type==='ore'?'#7a2a2a':'#ff6a1a',g3?6:4);lights.push({x:o.x,y:o.y-10,r:g3?70:50,c:g3?'rgba(255,210,120,.4)':'rgba(255,150,70,.3)'})}
  else if(o.kind==='echo'){drawOrb(o.x,o.y,t,'#ffd080','#c86a2a',3);lights.push({x:o.x,y:o.y-10,r:40,c:'rgba(255,200,120,.25)'})}}
 drawCritters(t,lights);drawTufts(r,t,cx);drawShadows(p);
 for(const e of G.enemies)drawEnemy(e);
 if(G.boss){heroicAura(G.boss,t);G.boss.draw(t);lights.push(G.boss.light?G.boss.light():G.boss.id==='brann'&&G.boss.phase>1?{x:G.boss.cx,y:G.boss.cy,r:110,c:'rgba(255,100,30,.3)'}:{x:G.boss.cx,y:G.boss.cy,r:G.boss.id==='gnasher'?110:75,i:.8})}
 if(p.state==='grapple'){const a=p.gp,k=Math.min(1,p.t/.1),hx=p.cx+p.face*4,hy=p.cy-6;ctx.strokeStyle='#5a544a';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(hx,hy);ctx.lineTo(hx+(a.x-hx)*k,hy+(a.y-hy)*k);ctx.stroke();ctx.strokeStyle='#a89e8a';ctx.lineWidth=.6;ctx.stroke()}
 if(G.save.hasShield&&(r.cold||r.ice)&&!p.dead){drawShield(p,t);lights.push({x:p.cx,y:p.cy,r:70,c:'rgba(255,150,70,.25)'})}
 drawPlayer(p);drawProj(t);drawHaz(t);Parts.draw();if(r.water)drawWater(r,t,cx,cy);if(r.ice||r.cold)drawIce(r,t,cx,cy);
 for(const q of G.proj)if(q.kind!=='arrow')lights.push({x:q.x+q.w/2,y:q.y+q.h/2,r:28,c:q.kind==='thorn'?'rgba(170,90,255,.3)':q.kind==='note'?'rgba(120,190,240,.3)':'rgba(255,120,40,.3)'});
 for(const h of G.haz)if(h.kind==='fire'||h.kind==='ember')lights.push({x:h.x+h.w/2,y:h.y+h.h/2,r:36,c:'rgba(255,110,30,.25)'});
 vT();drawMist(r.area,cx,cy,r,t,true);drawLighting(lights,A.dark,cx,cy);G.rimLights=lights;drawGrade(r.area,A.dark);drawShafts(r.area,cx,t);drawMotes(r.area,cx,cy,t);drawFG(r.area,cx,cy,r);
 if(G.perils.length||G.fx.length){wT(cx,cy);drawFx();drawPerils();vT()}
 if(SET.bright){ctx.globalCompositeOperation=SET.bright>0?'screen':'source-over';ctx.fillStyle=SET.bright>0?`rgba(255,255,255,${SET.bright*.045})`:`rgba(0,0,0,${-SET.bright*.08})`;ctx.fillRect(0,0,VW,VH);ctx.globalCompositeOperation='source-over'}
 if(!VIG){VIG=ctx.createRadialGradient(VW/2,VH/2,VH*.4,VW/2,VH/2,Math.max(VW,VH)*.75);VIG.addColorStop(0,'rgba(0,0,0,0)');VIG.addColorStop(1,'rgba(0,0,0,.55)')}ctx.fillStyle=VIG;ctx.fillRect(0,0,VW,VH);
 const K=UH/VH,toUIx=x=>(x-cx)*K,toUIy=y=>(y-cy)*K;
 if(G.near&&!G.ui){const o=G.near,lbl=o.kind==='shrine'?'Rest':o.kind==='npc'?'Talk':'Read';richTxt(`{interact}  ${lbl}`,toUIx(o.x),toUIy(o.y-40),{align:'center',c:'#ffe0b0'})}
 if(SET.tips&&TUTORIAL[r.id]&&!G.ui){let best=null,bd=120;for(const tu of TUTORIAL[r.id]){const d=Math.abs(p.cx-((r.ox+tu[0])*TILE+8));if(d<bd){bd=d;best=tu}}for(const [col,text] of best?[best]:[]){const x=(r.ox+col)*TILE+8,d=Math.abs(p.cx-x);const a=clamp((120-d)/50,0,1);const y=tutFloor(r,col)-46;
  const w=richW(text)+28,ux=toUIx(x),uy=toUIy(y);uiRect(ux-w/2,uy-22,w,32,`rgba(10,6,8,${.72*a})`);uiRect(ux-w/2,uy+9,w,2,`rgba(200,140,80,${.6*a})`);richTxt(text,ux,uy,{align:'center',c:'#f0e4d0',a})}}
 for(const f of G.ftxt)txt(f.text,toUIx(f.x),toUIy(f.y)-f.t*40,{align:'center',c:f.c,a:Math.min(1,(1.2-f.t)*3)})}
function overlayFade(){if(G.fade>0)uiRect(0,0,UW,UH,`rgba(0,0,0,${G.fade})`);if(G.white>0&&SET.flash)uiRect(0,0,UW,UH,`rgba(255,230,190,${G.white*.55})`)}
function drawFpsX(){}
function drawFps(){if(SET.showFps)txt(`${G.fps} FPS`,UW-12,UH-10,{align:'right',c:'#8aff8a'})}
function ornateBar(x,y,w,h,k,c,c2,ghost){uiRect(x-3,y-3,w+6,h+6,'#0a0608');uiRect(x-2,y-2,w+4,h+4,'#5a4430');uiRect(x-1,y-1,w+2,h+2,'#120a0a');uiRect(x,y,w,h,'#1e1012');
 if(ghost!==undefined)uiRect(x,y,Math.round(w*clamp(ghost,0,1)),h,'#e8d8b8');uiRect(x,y,Math.round(w*clamp(k,0,1)),h,c);uiRect(x,y,Math.round(w*clamp(k,0,1)),Math.max(2,h/3),c2);
 uiRect(x+w+2,y-4,4,h+8,'#8a6a40');uiRect(x-6,y-4,4,h+8,'#8a6a40')}
function slot(x,y,label,draw,count,dim){uiRect(x-2,y-2,48,48,'#0a0608');uiRect(x,y,44,44,'#5a4430');uiRect(x+2,y+2,40,40,dim?'#120c0c':'#1e1418');ctx.save();uiT();ctx.translate(x+22,y+22);draw();ctx.restore();
 if(count!==undefined)txt(String(count),x+40,y+42,{align:'right',c:'#fff0d8'});if(label){const gw=glyphW(label,18);drawGlyph(label,x+44-gw,y+2,18)}}
function drawCard(){uiT();if(G.card){const k=G.card.t,a=k<.4?k/.4:k>2.8?Math.max(0,1-(k-2.8)/.8):1;
  if(G.card.big)txt(G.card.big,UW/2,250,{size:48,align:'center',w:900,c:'#ffcf8a',a});
  else{txt(G.card.name,UW/2,240,{size:56,align:'center',w:900,c:'#f0d8b0',a});txt(G.card.title,UW/2,282,{size:22,align:'center',c:'#c88a5a',a})}}}
function drawHUD(){const s=G.save,p=G.player,t=G.time;
 uiRect(14,10,52,52,'#0a0608');uiRect(16,12,48,48,'#5a4430');uiRect(18,14,44,44,'#1a1014');ctx.save();uiT();ctx.translate(40,38);ctx.globalCompositeOperation='lighter';const fl=Math.sin(t*6)*1.5;
 ctx.fillStyle='#ff5a14';ctx.beginPath();ctx.ellipse(0,-2+fl*.3,9,14,0,0,7);ctx.fill();ctx.fillStyle='#ffb040';ctx.beginPath();ctx.ellipse(0,1,5,9,0,0,7);ctx.fill();ctx.fillStyle='#fff0c0';ctx.beginPath();ctx.ellipse(0,4,2,4,0,0,7);ctx.fill();ctx.restore();
 const hw=Math.round(Math.min(440,p.maxHp()*1.6)),sw=Math.round(Math.min(400,p.maxSt()*1.6));
 ornateBar(76,16,hw,14,p.hp/p.maxHp(),'#b3262b','#e04a44',p.hpGhost/p.maxHp());ornateBar(76,38,sw,8,Math.max(0,p.st)/p.maxSt(),p.st<=0?'#5a5a3a':'#7ab04a','#a8d870');
 const cost=T('c4')?30:40,sk=G.soulWarn>0&&Math.floor(t*12)%2;ornateBar(76,54,160,6,p.soul/100,p.soul>=cost?'#5ab0f0':'#2e5a80',sk?'#ff6a6a':'#9ad8ff');uiRect(76+160*cost/100,52,2,10,'#0a0608');uiRect(76+160*cost*2/100,52,2,10,'#0a0608');
 if(s.tp>0)txt(`◆ ${s.tp} talent point${s.tp>1?'s':''}`,TOUCH.on?20:76,TOUCH.on?172:82,{c:'#9ab4e0'});
 if(!G.ui){const by=TOUCH.on?96:UH-62;
  slot(20,by,'heal',()=>{const f=s.flasks>0;poly([-4,-12,4,-12,4,-8,9,-2,9,10,-9,10,-9,-2,-4,-8],'#0a0608');poly([-3,-11,3,-11,3,-7,8,-1,8,9,-8,9,-8,-1,-3,-7],f?'#ff8a2a':'#3a3230');if(f){poly([-6,1,6,1,6,8,-6,8],'#ffb45e');R(-5,-2,3,4,'#fff0c0')}},`${s.flasks}`,s.flasks<=0);
  if(s.lockedHeal){txt('+1',72,by+44,{c:'#c86a5a'})}
  slot(88,by,'skill',()=>{const W=s.weapon;ctx.save();ctx.scale(2,2);weaponShape(W,-.8,{spear:12,greatsword:11,scythe:12,daggers:7,fists:0}[W]||9);ctx.restore()},`${cost}`,p.soul<cost);
  if(s.hasBow)slot(156,by,'bow',()=>{ctx.save();ctx.scale(2,2);weaponShape('bow',0,0);ctx.restore()});
  // the three Ember Art slots: the Art button, Up + Art, Down + Art, each with its cooldown sweeping round
  {const ax0=s.hasBow?224:156;(s.artSlots||[]).forEach((id,i)=>{if(!id||!ART_BY[id])return;const x=ax0+i*40,y=by+6,cd=Math.max(0,(p.artCD&&p.artCD[id])||0),A=ART_BY[id];
   uiRect(x-2,y-2,38,38,'#0a0608');uiRect(x,y,34,34,'#4a3a2c');uiRect(x+2,y+2,30,30,'#1e1418');ctx.save();uiT();ctx.translate(x+17,y+17);ctx.scale(1.3,1.3);artIcon(id,cd<=0);ctx.restore();
   if(cd>0){ctx.save();uiT();ctx.fillStyle='rgba(0,0,0,.55)';ctx.beginPath();ctx.moveTo(x+17,y+17);ctx.arc(x+17,y+17,17,-Math.PI/2,-Math.PI/2+cd/A.cd*Math.PI*2);ctx.fill();ctx.restore();txt(String(Math.ceil(cd)),x+17,y+22,{align:'center',size:14,c:'#fff0d8'})}
   if(G.artWarn&&G.artWarn.slot===i&&G.artWarn.t>0)uiRect(x,y+32,34,2,'#ff6a5a');
   if(i===0){const gw=glyphW('art',16);drawGlyph('art',x+34-gw,y-8,16)}else txt(i===1?'↑':'↓',x+31,y+11,{align:'right',size:14,c:'#cfc2b0'})})}
  if(G.weaponPop>0){const a=Math.min(1,G.weaponPop*2,(1.6-G.weaponPop)*6),nx=s.hasBow?214:146;txt(WEAPONS[s.weapon].name,nx+(1-a)*-8,by+30,{size:18,c:'#ffcf8a',a})}
  const sy=TOUCH.on?92:UH-38;ctx.save();uiT();ctx.translate(UW-150,sy);ctx.fillStyle='#ffd080';ctx.beginPath();ctx.moveTo(0,-10);ctx.lineTo(7,0);ctx.lineTo(0,10);ctx.lineTo(-7,0);ctx.fill();ctx.fillStyle='#fff0c0';ctx.fillRect(-2,-5,3,4);ctx.restore();
  txt(`${s.shards}`,UW-132,sy+12,{size:24,c:'#ffe0b0'});if(G.shardPop)txt(`+${G.shardPop.n}`,UW-24,sy-22,{align:'right',c:'#ffb45e',a:Math.max(0,1-G.shardPop.t/2)})}
 const b=G.boss;if(b&&b.active&&!b.kneel&&!b.dead){const tc=TOUCH.on&&!Input.padConnected,bw=tc?Math.min(620,UW-400):Math.min(620,UW-420),bx=tc?Math.max(230,UW/2-bw/2):UW/2-bw/2,by=tc?140:UH-40;   /* with touch controls it sits at the top, clear of the thumbs */txt((b.heroic?'HEROIC  ·  ':'')+b.D.name+(b.D.title?'  ·  '+b.D.title:''),bx,by-12,{c:b.heroic?'#ffd88a':'#e8d0b0'});ornateBar(bx,by,bw,10,b.hp/b.maxHp,'#a8202a','#d84a4a',b.hpGhost/b.maxHp);
  for(const f of b.D.phases===3?[.66,.33]:[.5])uiRect(bx+bw*f-1,by-3,2,16,b.hp/b.maxHp>f?'#e8d0b0':'#5a3a30');   // phase marks
  if(b.lowerOK){const k=Math.min(1,(b.lowerT||0)/1.1),a=.75+Math.sin(G.time*5)*.25;const py=UH*.37;uiRect(UW/2-170,py-26,340,52,'rgba(0,0,0,.45)');richTxt('Hold {interact}  Lower your sword',UW/2,py-2,{align:'center',c:'#fff0c0',a,size:20});uiRect(UW/2-120,py+12,240,3,'rgba(255,255,255,.15)');uiRect(UW/2-120,py+12,240*k,3,'#fff0c0')}}
 if(G.banner){const k=G.banner.t,a=k<.6?k/.6:k>2.4?Math.max(0,1-(k-2.4)/.8):1;txt(G.banner.text,UW/2,130,{size:34,align:'center',w:700,c:'#f0d8b0',a});uiRect(UW/2-150,144,300,1,`rgba(200,144,90,${a*.7})`)}
 drawCard();
 if(G.tip){const k=G.tip.t,a=k<.5?k*2:k>6?Math.max(0,1-(k-6)):1;const w=Math.min(UW-80,richW(G.tip.text)+40);uiRect(UW/2-w/2,164,w,32,`rgba(10,6,8,${a*.8})`);richTxt(G.tip.text,UW/2,187,{align:'center',c:'#eadfcf',a})}
 if(G.hbPulse>0&&p&&!p.dead){const g=ctx.createRadialGradient(UW/2,UH/2,UH*.35,UW/2,UH/2,UW*.7);g.addColorStop(0,'rgba(120,0,0,0)');g.addColorStop(1,`rgba(140,0,10,${.45*G.hbPulse})`);ctx.save();uiT();ctx.fillStyle=g;ctx.fillRect(0,0,UW,UH);ctx.restore()}}

// ---------- Loop ----------
addEventListener('blur',()=>{if(G.state==='play'&&!G.ui&&G.player&&!G.player.dead)openUI(PauseMenu())});
resize();initRooms();applyDisplay();
let last=performance.now(),acc=0,lastDraw=0,fc=0,fT=0;
// If the game ever keeps failing, say so plainly and offer the way back, instead of freezing.
function drawCrash(){try{ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.fillStyle='#050306';ctx.fillRect(0,0,cv.width,cv.height);
 txt('Something went wrong.',UW/2,200,{size:28,align:'center',w:700,c:'#ffcf8a'});txt('Your progress is saved up to your last rest at a shrine.',UW/2,250,{align:'center',c:'#e0d4c4'});
 txt('Press any key or button, or tap, to return to the title screen.',UW/2,280,{align:'center',c:'#e0d4c4'});txt(String(G.errMsg||'').slice(0,110),UW/2,350,{align:'center',size:12,c:'#6a5f58'})}catch(e){}}
function recoverFromCrash(){G.crashed=false;G.errN=0;try{closeUI();unsealArenas();G.boss=null;G.cine=null;G.state='title';Title.started=true;Music.set('title')}catch(e){}}
function frame(now){let dt=(now-last)/1000;last=now;if(dt>.25)dt=.25;acc+=dt;let n=0;
 if(G.crashed){try{Input.update(0,false);if(ACTIONS.some(a=>Input.pressed[a])||Input.menu.ok||Input.menu.back||Input.mouse.click)recoverFromCrash();Input.endFrame()}catch(e){}drawCrash();requestAnimationFrame(frame);return}
 try{if(window.__manual)acc=0;  // the agent harness steps the game itself
  while(acc>=DT&&n<6){update(DT);Input.endFrame();acc-=DT;n++}if(n>=6)acc=0;
  const lim=SET.fps==='vsync'?0:1000/(+SET.fps);if(!lim||now-lastDraw>=lim-1){lastDraw=now;draw(clamp(acc/DT,0,1));fc++}G.errN=0}
 catch(e){console.error(e);window.__err=String(e&&e.stack||e);G.errMsg=String(e&&e.message||e);G.errN=(G.errN||0)+1;if(G.errN>30&&!window.__manual)G.crashed=true}
 fT+=dt;if(fT>=1){G.fps=fc;fc=0;fT=0}
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
window.__G=G;window.__api={Title,renderRoom,PauseMenu:()=>PauseMenu(),OptionsUI:b=>OptionsUI(b),SlotsUI:m=>SlotsUI(m),Dialog:(l,f)=>Dialog(l,f),SYNC,Music,SMP,ARMOUR,WEIGHT,startHeroic,BOSSDEF,WEAPONS,view:()=>[VW,VH],touchObj,ShopMenu:()=>ShopMenu(),HeroicMenu:()=>HeroicMenu(),HEROIC_CH,touch:{T:TOUCH,buttons:()=>touchButtons(),ui:()=>[UW,UH]},newGamePlus,mercyMet,FieldMenu:()=>FieldMenu(),ForgeMenu:()=>ForgeMenu(),Snd,Music,INST,SCORE,Amb,ROOMS,newSave,saveGame,openUI,closeUI,ROOM_LIST,Enemy,makeBoss,enterRoom,startPlay,newGame,continueGame,Input,update,draw,camUpdate,Player,SET,resize,saveSettings,
 // drawing hooks for tools/gallery.js
 art:{setCtx(c){const p=ctx;ctx=c;return p},drawEnemy,drawPlayer,drawNPC,updateCape,drawLore,weaponShape,drawOrb,glow},Ach,ACH};
