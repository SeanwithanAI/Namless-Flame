// ================= EMBER ARTS: active skills with cooldowns =================
// The list, names, costs and cooldowns are in ARTS (50_story.js). Here: what each art does (ART_DO), how the hero
// stands while casting it (artPose), its projectiles and effects (drawArtProj, artRing, drawArtFx) and its HUD icon.
// Cast with the Art action: alone for slot 1, holding Up for slot 2, holding Down for slot 3 (touch: its own button).

// hit every foe (and the boss) inside a box once per cast: p.hitSet is cleared by the art when it wants to hit again
function artHit(p,box,dmg,o={}){let n=0;const L=G.enemies.filter(e=>!e.dead);if(G.boss&&G.boss.active&&!G.boss.dead)L.push(G.boss);
 for(const e of L){const hb=e===G.boss?e.hurtbox():e;if(!hb||!ov(box,hb)||p.hitSet.has(e))continue;p.hitSet.add(e);G.dealHit(e,dmg,sign(e.cx-p.cx)||p.face,Object.assign({art:1},o),p.cx);n++}return n}
// the nearest foe ahead (or around), for arts that seek: {x, y, found}
function artTarget(p,range){let best=null,bd=range;const L=G.enemies.filter(e=>!e.dead);if(G.boss&&G.boss.active&&!G.boss.dead&&!G.boss.kneel)L.push(G.boss);
 for(const e of L){const d=Math.hypot(e.cx-p.cx,(e.cy-p.cy)*1.4)-(Math.sign(e.cx-p.cx)===p.face?20:0);if(d<bd){bd=d;best=e}}
 return best?{x:best.cx,y:best.cy,found:true}:{x:p.cx+p.face*90,y:p.cy,found:false}}
// highest open point above (x,y), up to n tiles: where things can fall from without starting inside a ceiling
function artSky(x,y,n){let sy=y;for(let k=0;k<n;k++){if(solidTile(tileAt(Math.floor(x/TILE),Math.floor((sy-16)/TILE))))break;sy-=16}return sy}
function artRing(x,y,max,rgb,dur=.35){(G.artRings=G.artRings||[]).push({x,y,max,rgb,dur,t0:G.time})}
const fproj=o=>G.proj.push(Object.assign({g:0,friendly:true,hits:new Set()},o));

const ART_DO={
 wave:{dur:.42,upd(p,t){if(p.artAt(.16)){SFX.heavy();G.addShake(3);fproj({x:p.cx+p.face*8-5,y:p.by-14,w:10,h:14,vx:p.face*280,vy:0,dmg:22*p.dmgMul(),life:1.1,kind:'quake',pierce:true,ground:true})}}},
 step:{dur:.22,air:1,inv:1,start(p){p.noGrav=true;SFX.dash();artRing(p.cx,p.cy,18,'255,170,90',.25)},
  upd(p,t){p.vx=p.face*360;p.vy=0;if(Math.random()<.8)Parts.add(p.cx-p.face*4,p.cy+rand(-8,8),{c:pick(['#ff8a2a','#ffd080']),vx:-p.face*40,life:.3,s:2})},end(p){p.noGrav=false;p.vx=p.face*RUN*.5}},
 shot:{dur:.38,air:1,upd(p,t){if(p.artAt(.14)){SFX.fire();for(const a of[-.16,0,.16])fproj({x:p.cx+p.face*8-3,y:p.cy-7,w:6,h:6,vx:Math.cos(a)*p.face*340,vy:Math.sin(a)*340,dmg:10*p.dmgMul(),life:.9,kind:'cinder'})}}},
 kindle:{dur:.5,air:1,upd(p,t){if(p.artAt(.25)){p.kindleT=2;SFX.heal();artRing(p.cx,p.cy-4,22,'255,210,140',.5)}}},
 burst:{dur:.55,air:1,start(p){if(!p.onGround)p.vy=Math.min(p.vy,0)},upd(p,t){p.vx=0;if(!p.onGround&&t<.3)p.vy=Math.min(p.vy,20);
  if(p.artAt(.24)){SFX.boom();G.addShake(6);p.hitSet=new Set();artHit(p,{x:p.cx-58,y:p.cy-52,w:116,h:86},32*p.dmgMul(),{brk:1});
   G.proj=G.proj.filter(q=>q.friendly||Math.hypot(q.x-p.cx,q.y-p.cy)>72);artRing(p.cx,p.cy-4,64,'255,160,70',.4);Parts.burst(p.cx,p.cy,30,{c:['#ff8a2a','#ffd080','#fff0c0'],sp0:60,sp1:200,l0:.2,l1:.5})}}},
 lance:{dur:.5,air:1,upd(p,t){if(p.artAt(.26)){SFX.thrust();SFX.fire();fproj({x:p.cx+p.face*10-12,y:p.cy-9,w:24,h:4,vx:p.face*440,vy:0,dmg:42*p.dmgMul(),life:1.1,kind:'lance',pierce:true})}}},
 pyre:{dur:.52,air:1,upd(p,t){if(p.artAt(.1)){p.vy=-330;p.onGround=false;SFX.fire();G.addShake(3)}
  if(t>.1&&t<.42){artHit(p,{x:p.cx-34,y:p.by-66,w:68,h:74},35*p.dmgMul(),{});for(let i=0;i<2;i++)Parts.add(p.cx+rand(-10,10),p.by+rand(-6,10),{c:pick(['#ff6a1a','#ffb040','#fff0c0']),vy:-rand(80,200),vx:rand(-20,20),life:.4,s:2})}}},
 ward:{dur:.4,air:1,upd(p,t){if(p.artAt(.18)){p.wardT=4;SFX.clank();artRing(p.cx,p.cy-2,26,'200,220,255',.4)}}},
 blades:{dur:.45,air:1,upd(p,t){if(p.artAt(.2)){SFX.magic();const tg=artTarget(p,280);
  for(let i=0;i<4;i++){const sx=tg.x+(i-1.5)*16,sy=artSky(sx,tg.y,5),a=Math.atan2(tg.y-sy,tg.x-sx);fproj({x:sx-4,y:sy-4,w:8,h:8,vx:Math.cos(a)*460,vy:Math.sin(a)*460,dmg:11*p.dmgMul(),life:.5,kind:'pblade',wait:.08+i*.12})}}}},
 rally:{dur:.6,upd(p,t){if(p.artAt(.3)){p.rallyT=8;SFX.horn();artRing(p.cx,p.cy-4,40,'255,200,110',.5);Parts.burst(p.cx,p.cy,20,{c:['#ffd080','#ff8a2a'],sp0:30,sp1:120,g:-60,l0:.3,l1:.7})}}},
 meteor:{dur:.6,upd(p,t){if(p.artAt(.3)){SFX.rise();const tg=artTarget(p,320),cx=tg.found?tg.x:p.cx+p.face*70;
  for(let i=0;i<4;i++){const x=cx+(i-1.5)*10,sy=artSky(x,p.by-8,10);fproj({x:x-6,y:sy-6,w:12,h:12,vx:-p.face*15,vy:260,g:520,dmg:22*p.dmgMul(),life:3,kind:'meteor',wait:i*.14})}}}},
 inferno:{dur:2,start(p){p.tick=0},upd(p,t,dt){p.vx=0;if(p.artAt(.25))SFX.fire();
  if(t>.25){p.tick-=dt;if(p.tick<=0){p.tick=.1;p.hitSet=new Set();artHit(p,{x:p.face>0?p.cx:p.cx-96,y:p.cy-24,w:96,h:30},10*p.dmgMul(),{noStagger:1,tick:1})}
   for(let i=0;i<3;i++)Parts.add(p.cx+p.face*(10+Math.random()*86),p.cy-8+rand(-7,7),{c:pick(['#ff6a1a','#ffb040','#fff0c0']),vx:p.face*rand(60,170),vy:rand(-40,10),life:.35,s:2})}}}
};

// ---- the hero's side of it: cooldowns, casting, timed effects ----
Object.assign(Player.prototype,{
 artAt(time){if(this.t>=time&&!this.artFlags[time]){this.artFlags[time]=1;return true}return false},
 artTick(dt){const cd=this.artCD||(this.artCD={});for(const k in cd)if(cd[k]>0)cd[k]-=dt;
  if(this.wardT>0)this.wardT-=dt;if(this.rallyT>0){this.rallyT-=dt;if(Math.random()<dt*14)Parts.add(this.cx+rand(-6,6),this.by-rand(0,20),{c:pick(['#ff8a2a','#ffd080']),vy:-rand(20,50),life:.5,s:1.5})}
  if(this.kindleT>0&&!this.dead){this.kindleT-=dt;this.hp=Math.min(this.maxHp(),this.hp+this.maxHp()*.09*dt);if(Math.random()<dt*20)Parts.add(this.cx+rand(-7,7),this.by-rand(0,18),{c:pick(['#ffd8a0','#fff0c0']),vy:-rand(20,50),life:.6,s:1.5})}},
 tryArt(){const I=Input,s=G.save,slot=I.artSlot!=null?I.artSlot:I.held.up?1:I.held.down?2:0;I.artSlot=null;const id=(s.artSlots||[])[slot];
  if(!id){SFX.no();G.ftxt.push({x:this.cx,y:this.y-6,text:Object.keys(s.arts||{}).length?'NO ART IN THAT SLOT':'LEARN ARTS WITH TALENT POINTS',t:0,c:'#a89880'});return}
  const A=ART_BY[id],D=ART_DO[id];if((this.artCD[id]||0)>0){SFX.no();G.artWarn={slot,t:.4};return}
  if(!D.air&&!this.onGround){SFX.no();return}
  this.state='art';this.t=0;this.art=id;this.artFlags={};this.hitSet=new Set();this.artInv=!!D.inv;this.artCD[id]=A.cd;D.start&&D.start(this)},
 artUpd(dt){const D=ART_DO[this.art];D.upd(this,this.t,dt);if(this.t>=D.dur){D.end&&D.end(this);this.state='normal';this.artInv=false;this.noGrav=false}}});

// ---- how the hero stands while casting ----
function artPose(P,p){const t=p.t,id=p.art;
 if(id==='wave'){if(t<.16){P.armF=[3.2,.4];P.wa=-2.4;P.lean=-.1}else{P.armF=[1,.2];P.wa=1.3;P.lean=.35;P.bob=1.5;P.legF=[.6,.8]}}
 else if(id==='step'){P.lean=.55;P.legF=[.9,1.2];P.legB=[-.8,.4];P.armF=[.6,.3];P.wa=.9;P.armB=[-1.2,.3]}
 else if(id==='shot'){P.armB=[1.6,0];P.armF=[.3,.5];P.wa=1.1;P.lean=.15}
 else if(id==='kindle'){P.armF=[1.9,1.7];P.armB=[2.4,1.1];P.wa=1.3;P.headTilt=.25;P.lean=.05}
 else if(id==='burst'){if(t<.24){P.bob=3;P.legF=[1.2,2];P.legB=[-.4,1.2];P.armF=[2.2,2.4];P.armB=[2,2.4];P.wa=1.6;P.lean=.3}else{P.armF=[2.5,.2];P.armB=[2.6,.2];P.wa=-1.9;P.bob=-1;P.lean=-.08}}
 else if(id==='lance'){if(t<.26){P.armB=[-2.5,.3];P.lean=-.15;P.armF=[.3,.6];P.wa=1.2}else{P.armB=[1.5,0];P.lean=.35;P.legF=[.7,.6];P.armF=[.2,.5];P.wa=1.3}}
 else if(id==='pyre'){if(t<.1){P.bob=3;P.legF=[1.1,1.8];P.armF=[1,.6];P.wa=.6}else{P.armF=[3,.2];P.wa=-1.6;P.legF=[.9,1.6];P.legB=[-.1,.9];P.lean=-.05}}
 else if(id==='ward'){P.armF=[1.3,.3];P.wa=-.4;P.shieldFront=true;P.lean=-.05;P.legF=[.4,.3];P.legB=[-.5,.3]}
 else if(id==='blades'){P.armB=[2.9,.2];P.headTilt=-.3;P.armF=[.5,.6];P.wa=1.1}
 else if(id==='rally'){P.armF=[2.9,.1];P.wa=-1.57;P.bob=-1;P.headTilt=-.2}
 else if(id==='meteor'){P.armF=[3,.3];P.armB=[2.8,.3];P.wa=-1.4;P.headTilt=-.35;P.lean=-.06}
 else if(id==='inferno'){P.armB=[1.57,0];P.armF=[.8,.8];P.wa=1;P.lean=.22;P.legF=[.55,.35];P.legB=[-.55,.3];P.bob=1+Math.sin(t*40)*.3}}
// which hand glows while casting (the back hand is the shield hand, the front one holds the weapon)
const ART_HAND={shot:'back',lance:'back',blades:'back',inferno:'back',kindle:'front',burst:'both',meteor:'both',rally:'front'};

// ---- effects ----
function drawArtProj(q,x,y,t){const k=q.kind;
 if(k==='cinder'){ctx.save();ctx.translate(x+3,y+3);ctx.globalCompositeOperation='lighter';const a=Math.atan2(q.vy,q.vx);for(let i=1;i<4;i++)circ(-Math.cos(a)*i*3,-Math.sin(a)*i*3,2.6-i*.5,`rgba(255,${140-i*20},40,${.5-i*.1})`);circ(0,0,3.2,'#ff8a2a');circ(0,0,1.6,'#fff0c0');ctx.restore();return true}
 if(k==='lance'){ctx.save();ctx.translate(x+q.w/2,y+2);ctx.scale(q.vx>0?1:-1,1);ctx.globalCompositeOperation='lighter';R(-16,-2,28,4,'rgba(255,120,40,.35)');R(-14,-1,26,2,'#ffb040');R(-12,-.5,22,1,'#fff0c0');poly([12,-3,18,0,12,3],'#fff0c0');
  for(let i=0;i<3;i++)R(-18-i*5,-1+Math.sin(t*30+i)*1.5,4,1.5,'rgba(255,140,60,.5)');ctx.restore();return true}
 if(k==='pblade'){ctx.save();ctx.translate(x+4,y+4);ctx.rotate(Math.atan2(q.vy,q.vx));ctx.globalCompositeOperation='lighter';ctx.globalAlpha=q.wait>0?.5+.4*Math.sin((q.t||0)*30):1;
  poly([-8,-1.6,8,-1.2,12,0,8,1.2,-8,1.6],'rgba(255,190,120,.9)');R(-8,-.4,18,.8,'#fff4e0');R(-10,-3,2,6,'rgba(255,150,70,.9)');ctx.restore();return true}
 if(k==='meteor'){if(q.wait>0)return true;ctx.save();ctx.translate(x+6,y+6);ctx.globalCompositeOperation='lighter';const a=Math.atan2(q.vy,q.vx);for(let i=1;i<6;i++)circ(-Math.cos(a)*i*4,-Math.sin(a)*i*4,5-i*.7,`rgba(255,${150-i*15},40,${.45-i*.07})`);ctx.globalCompositeOperation='source-over';
  ctx.rotate((q.t||0)*8);blob([-6,-2,-3,-6,4,-5,6,0,3,6,-4,5],'#3a2a24');ctx.globalCompositeOperation='lighter';circ(0,0,3,'#ff8a2a');ctx.restore();return true}
 return false}
function drawArtRings(){if(!G.artRings||!G.artRings.length)return;ctx.save();ctx.globalCompositeOperation='lighter';
 for(const r of G.artRings){const k=(G.time-r.t0)/r.dur;if(k>1)continue;ctx.strokeStyle=`rgba(${r.rgb},${(1-k)*.85})`;ctx.lineWidth=3-k*2;ctx.beginPath();ctx.arc(r.x,r.y,4+r.max*Math.sqrt(k),0,7);ctx.stroke()}
 ctx.restore();G.artRings=G.artRings.filter(r=>G.time-r.t0<r.dur)}
// drawn over the hero: the ward of ash, and the casting hand's glow
function drawArtFx(p){const t=G.time;ctx.save();ctx.globalCompositeOperation='lighter';
 if(p.wardT>0){const a=Math.min(1,p.wardT)*(.35+Math.sin(t*6)*.1);ctx.strokeStyle=`rgba(210,225,255,${a})`;ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(p.cx,p.cy-2,13,17,0,0,7);ctx.stroke();ctx.fillStyle=`rgba(180,200,240,${a*.25})`;ctx.fill()}
 if(p.state==='art'){const h=ART_HAND[p.art];if(h){const g=(hx)=>{circ(hx,p.cy-6,4+Math.sin(t*30),'rgba(255,150,60,.35)');circ(hx,p.cy-6,2,'#ffd080')};if(h!=='front')g(p.cx+p.face*(p.art==='blades'||p.art==='meteor'?-2:9));if(h!=='back')g(p.cx+p.face*5)}}
 ctx.restore()}
// a small icon for each art, drawn centred at the origin about 14 units across (HUD slots, the Arts tab, touch buttons)
function artIcon(id,on){const c=on?'#ffb060':'#6a5f58',h=on?'#fff0c0':'#8a7f76';ctx.fillStyle=c;ctx.strokeStyle=c;ctx.lineWidth=1.6;
 const L=(pts)=>{ctx.beginPath();ctx.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)ctx.lineTo(pts[i],pts[i+1]);ctx.stroke()};
 if(id==='wave'){L([-7,4,-4,0,-1,4,2,0,5,4,7,1]);R(-7,5,14,1.6,h)}
 else if(id==='step'){L([-6,-5,-1,0,-6,5]);L([0,-5,5,0,0,5])}
 else if(id==='shot'){for(const a of[-.4,0,.4]){circ(Math.cos(a)*6,Math.sin(a)*6,1.8,c)}circ(-5,0,2,h)}
 else if(id==='kindle'){blob([0,6,-5,1,-4,-3,-1,-2,0,-6,2,-2,5,-3,5,1],c);circ(0,1,1.6,h)}
 else if(id==='burst'){for(let i=0;i<8;i++){const a=i*Math.PI/4;L([Math.cos(a)*2.5,Math.sin(a)*2.5,Math.cos(a)*7,Math.sin(a)*7])}circ(0,0,2.2,h)}
 else if(id==='lance'){L([-7,4,6,-4]);poly([6,-4,3,-4.6,5,-1.4],h)}
 else if(id==='pyre'){blob([0,-7,4,0,3,6,-3,6,-4,0],c);blob([0,-3,2,2,0,5,-2,2],h)}
 else if(id==='ward'){ctx.beginPath();ctx.arc(0,0,6,0,7);ctx.stroke();R(-1,-4,2,8,h);R(-4,-1,8,2,h)}
 else if(id==='blades'){for(const dx of[-4,0,4])L([dx,-7,dx,5]);R(-5.5,-2,11,1.4,h)}
 else if(id==='rally'){blob([-3,6,-4,-1,-1,-4,0,-7,1,-4,4,-1,3,6],c);R(-1,-2,2,6,h)}
 else if(id==='meteor'){L([-6,-6,0,0]);L([-3,-7,2,-2]);circ(3,3,3.4,c);circ(3,3,1.5,h)}
 else if(id==='inferno'){blob([-6,3,-2,-6,0,-1,2,-7,4,-1,6,3,0,6],c);blob([-2,3,0,-2,2,3],h)}}
