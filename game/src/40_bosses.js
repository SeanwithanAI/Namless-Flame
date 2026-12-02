// ================= BOSSES =================
const BOSSDEF={
 brann:{name:'BRANN',title:'The Burned Shepherd',w:32,h:60,hp:740,shards:420},
 sallow:{name:'MOTHER SALLOW',title:'Witch of the Mill',w:22,h:50,hp:700,shards:620,fly:true,dm:1.15},
 ossian:{name:'SER OSSIAN',title:'The Bell-Knight',w:20,h:44,hp:760,shards:520,dm:1.1},
 gnasher:{name:'GNASHER',title:'The Prince\'s Hound',w:54,h:33,hp:860,shards:520,dm:1.15},
 captain:{name:'CAPTAIN GARRAN',title:'The Bridge-Ward',w:20,h:46,hp:1080,shards:560,dm:1.1}
};
class Boss{
 constructor(id,x,y){const D=BOSSDEF[id];Object.assign(this,{id,D,x:x-D.w/2,y:y-D.h,w:D.w,h:D.h,vx:0,vy:0,face:-1,hp:D.hp,maxHp:D.hp,active:false,dead:false,deathT:0,
  state:'idle',t:0,cool:1.2,phase:1,flash:0,anim:0,hitDone:false,onGround:false,alpha:1,spd:1,hpGhost:D.hp,stunT:0,burn:0,bt:0,kneel:false});this.homeY=this.y;this._px=this.x;this._py=this.y}
 get cx(){return this.x+this.w/2} get by(){return this.y+this.h} get cy(){return this.y+this.h/2}
 hurtbox(){return this.alpha<0.5||this.kneel?null:this}
 hurt(dmg,dir,o={}){if(!this.active||this.dead||this.kneel)return 'none';this.hp-=dmg*(this.stunT>0?1.5:1);this.flash=.1;if(!o.noStagger)this.onHurt&&this.onHurt(dmg);
  if(this.hp<=0){this.hp=0;this.toKneel();return 'kill'}
  if(this.phase===1&&this.hp<this.maxHp*.5){this.phase=2;this.spd=0.82;Music.intensity=2;if(SET.flash)G.white=Math.max(G.white,.45);G.slowT=Math.max(G.slowT,.35);G.addShake(8);this.onPhase2&&this.onPhase2()}return 'hit'}
 parried(){if(this.kneel||this.dead)return;this.end&&this.end();this.stunT=.9;this.flash=.15;this.vx=-this.face*60;G.ftxt.push({x:this.cx,y:this.y-8,text:'STAGGERED',t:0,c:'#ffcf8a'})}
 toKneel(){this.kneel=true;this.state='kneel';this.t=0;this.vx=0;this.stunT=0;this.burn=0;SFX.roar();G.addShake(10);G.slowT=.5;G.haz=[];G.proj=G.proj.filter(q=>q.friendly);
  for(const e of G.enemies)if(e.summon)e.dead=true;Music.set(null)}
 take(){this.dead=true;this.deathT=0;SFX.boom()}
 spare(){this.spared=true;this.deathT=0}
 go(s){this.state=s;this.t=0;this.hitDone=false;if(this.perilous&&this.perilous(s))G.peril(this)}
 face2(){this.face=G.player.cx<this.cx?-1:1}
 strike(hb,dmg,o){if(!this.hitDone&&ov(hb,G.player)){if(G.player.takeHit(dmg,this.cx,1,this,o))this.hitDone=true}}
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
  else if(G.player.dead){this.vx=approach(this.vx,0,500*dt)}else this.ai(dt);
  if(!this.D.fly&&!this.noGrav)this.vy=Math.min(this.vy+GRAV*dt,MAXFALL);
  moveEntity(this,dt);const b=roomBounds(G.room);this.x=clamp(this.x,b.x+32,b.x+b.w-32-this.w)}
}
function floorY(){const r=G.room;return (r.oy+15)*TILE}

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
 end(){this.go('walk');this.cool=this.phase>1?rand(.12,.42):rand(.35,.75)}
 onPhase2(){this.go('roar');SFX.roar();G.addShake(8);Parts.burst(this.cx,this.cy,40,{c:['#ff8a2a','#ffd080'],sp0:40,sp1:160,l0:.4,l1:.9})}
 draw(t){const s=this.state,k=this.spd,b=this;sprite(this.cx,this.by,240,150,()=>{ctx.save();ctx.translate(b.cx,b.by);ctx.scale(b.face,1);
  const walk=s==='walk'&&Math.abs(b.vx)>5,ph=b.anim*5.5,kn=b.kneel;let a=0.35;
  if(s==='sweep')a=b.t<.72*k?-2.6:lerp(-2.6,1.4,Math.min(1,(b.t-.72*k)/.2));else if(s==='sweep2')a=b.t<.38*k?1.4:lerp(1.4,-2.3,Math.min(1,(b.t-.38*k)/.2));else if(s==='slam')a=b.t<.85*k?-2.1:1.45;else if(s==='hook')a=b.thrown?0:-0.5;else if(s==='rain'||s==='roar')a=-1.6;else if(s==='leap')a=-1;else if(s==='flock')a=.6;
  const crouch=(s==='leap'&&b.t<.5*k)||(s==='slam'&&b.t>.85*k);
  const P={k:2.45,hs:1.5,bob:kn?7:crouch?3:walk?-Math.abs(Math.sin(ph))*1.5:Math.sin(t*1.5)*.5,lean:kn?.6:crouch?.35:.18,legF:kn?[1.5,2.6]:walk?[Math.sin(ph)*.5,.3+Math.max(0,-Math.cos(ph))*.6]:[.25,.3],legB:kn?[-.2,.2]:walk?[Math.sin(ph+3.1)*.5,.3]:[-.25,.3],
   armB:s==='flock'?[2.9+Math.sin(t*34)*.12,.3]:[-.3,.5],armF:[a+Math.PI/2-.2,.15],headTilt:kn?.5:s==='flock'?-.25:0,
   backItem:hb=>{if(s!=='flock')return;ctx.save();ctx.translate(hb[0],hb[1]);ctx.rotate(Math.sin(t*34)*.4);R(-.4,-1,.8,4,'#5a3a20');ctx.fillStyle='#b8902a';ctx.beginPath();ctx.moveTo(-3.6,8);ctx.quadraticCurveTo(-3.4,2.6,0,2.4);ctx.quadraticCurveTo(3.4,2.6,3.6,8);ctx.fill();R(-4,7.4,8,1.2,'#d8b04a');R(-.6,3.6,1.2,3.6,'#e8cc70');ctx.restore()},
   // a heavy fleece mantle, scorched at the hem (the edge smoulders once he burns in phase 2)
   cape:(n)=>{const sw=Math.sin(t*2)*2.4,hot=b.phase>1;
    if(hot&&!kn){ctx.globalCompositeOperation='lighter';for(let i=0;i<8;i++){const f=Math.sin(t*11+i*1.7);strand(n[0]-14+i*3.4,n[1]+8+Math.abs(i-3.5)*1.4,Math.PI+(i-3.5)*.14+f*.12,13+f*5,4.2,i%2?'#ff6a1a':'#ffb040',f*.4,4)}ctx.globalCompositeOperation='source-over'}  // he burns from behind
blob([n[0]-5,n[1]-3,n[0]+4,n[1]-3,n[0]+3,n[1]+14,n[0]-8+sw,n[1]+38,n[0]-22+sw,n[1]+32,n[0]-17,n[1]+10],'#3a2c24');
    for(let i=0;i<7;i++){const x=n[0]-20+i*2.8+sw,y=n[1]+30+i*1.1,a=-.3+Math.sin(t*2.6+i)*.14;strand(x,y,a,9-i*.6,4.4,i%2?'#2c201a':'#3a2c24',.3,4);if(hot)strand(x,y+6,a,3.4,2.4,'#ff6a1a',.2,3)}},
   collar:(n,sh)=>{for(let i=0;i<9;i++){const a=-2.6+i*.55,r=5.4+(i%3)*.9;circ(n[0]-1+Math.sin(a)*r,n[1]+2+Math.cos(a)*r*.55,2.6+(i%2)*.6,i%2?'#8c7c66':'#a8977c')}for(let i=0;i<4;i++)circ(n[0]-3+i*2.4,n[1]+.6,1.4,'#c2b294')},
   head:()=>{strand(1.6,-10.2,-2.3,16,4.4,'#4a3e2c',4.1,10);  // far horn
    strand(1.4,-9.6,-2.3,9,3.2,'#8a7e68',2.7,8);
    blob([-4,-1,-4.6,-7.6,-1.4,-11,3,-10.6,5.4,-7.4,7,-4,6.4,-2.2,4,-1,1,.6],'#dccfb2');blob([-4,-1,-4.6,-7.6,-2.4,-10.4,-1.4,-1],'#b0a488');
    circ(1,-6.6,1.5,'#1a0a06');circ(4.2,-6.6,1.2,'#1a0a06');glow(1,-6.6,b.phase>1?1.4:1,b.phase>1?1:.7,'255,140,40');glow(4.2,-6.6,b.phase>1?1.1:.8,b.phase>1?1:.6,'255,140,40');
    R(5.4,-3,1,.8,'#3a2a1a');for(let i=0;i<4;i++)R(1.6+i*1.1,-1.6,.6,1.2,'#efe6d0');
    // the great curled ram horn: back, down and round past the jaw
    strand(-2.6,-9.6,-2.5,19,5,'#6e5e44',4.3,12);strand(-2.6,-9.8,-2.5,18,3.8,'#a8946e',4.3,12);
    ctx.strokeStyle='#d8c8a0';ctx.lineWidth=.7;ctx.beginPath();ctx.arc(-7.2,-7.2,4.2,3.3,5.6);ctx.stroke();for(let i=0;i<5;i++){const a=3.6+i*.5;R(-7.2+Math.cos(a)*4.2,-7.2+Math.sin(a)*4.2,.6,.6,'#4e4230')}},
   frontItem:h=>{ctx.save();ctx.translate(h[0],h[1]);ctx.rotate(a);R(-14,-1.6,64,3.2,'#4a3220');R(-14,-1.6,64,1,'#6a4a2a');
    if(!(s==='hook'&&b.thrown)){ctx.strokeStyle='#4a3220';ctx.lineWidth=3;ctx.beginPath();ctx.arc(46,-7,7,Math.PI*.5,Math.PI*1.9,true);ctx.stroke();
     if(b.phase>1||s==='slam'||s==='sweep'){ctx.globalCompositeOperation='lighter';ctx.strokeStyle='#ff7a2a';ctx.lineWidth=2;ctx.beginPath();ctx.arc(46,-7,7+Math.sin(t*20)*.6,Math.PI*.5,Math.PI*1.9,true);ctx.stroke();ctx.globalCompositeOperation='source-over'}}
    ctx.restore()}};
  const H=humanoid(P,{limb:'#2a2220',limbDk:'#1c1715',body:'#2e2522',bodyDk:'#201a18',bodyHi:b.phase>1?'#ff7a2a':'#a83a10',belt:'#3a2a1a',robe:null,hand:'#3a2e26',fore:'#3a2e26',shin:'#241c18',boot:'#18120e'});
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
 perilous(s){return s==='roots'||s==='beam'||s==='lullaby'}
 constructor(...a){super(...a);this.noGrav=true;this.hits=[];this.hover=0}
 idle(dt){this.vy=0;this.y=this.homeY+Math.sin(this.anim*2)*3}
 onHurt(){const n=G.time;this.hits=this.hits.filter(x=>n-x<1.4);this.hits.push(n);if(this.hits.length>=4&&this.state!=='tele'&&this.state!=='beam'){this.hits=[];this.go('tele')}}
 ai(dt){const p=G.player,fy=floorY(),adx=Math.abs(p.cx-this.cx),k=this.spd,b=roomBounds(G.room);this.vy=0;
  const hoverY=fy-this.h-8+Math.sin(this.anim*2.2)*4;
  switch(this.state){
  case 'idle':case 'float':{this.face2();const tx=p.cx+(this.cx<p.cx?-1:1)*120;this.vx=approach(this.vx,clamp((tx-this.cx)*1.2,-70,70),200*dt);this.y=lerp(this.y,hoverY,.08);this.cool-=dt;
   if(this.cool<=0){let o=['volley','roots','volley','tele'];if(G.enemies.filter(e=>!e.dead).length<2)o.push('crows');o.push('lullaby');if(this.phase>1)o.push('beam','volley');this.go(pick(o));this.vx=0}break}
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
  case 'lullaby':{this.vx=0;this.face2();this.y=lerp(this.y,hoverY-14,.06);if(this.t<dt*1.5){SFX.lullaby();this.rq=this.phase>1?4:3;this.rnext=.7;this.raised=0}
   if(this.rq>0&&this.t>=this.rnext){this.rq--;this.rnext+=.6;G.haz.push({kind:'ring',col:'v',x:this.cx,y:this.cy,r:6,spd:125,max:300,dmg:18,t:0});SFX.magic()}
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
  R(-4.2,-23,8.4,1.2,'#1a0e20');
  for(let i=0;i<7;i++)strand(-9.6+i*3.2,-13.4,.15*(i-3)+Math.sin(t*2.6+i)*.16,8-(i%2)*2.4,3.6,i%2?'#2a1a32':'#3b2a45',.25,4);
  ctx.strokeStyle='#6a4a7a';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(1.8,-33);ctx.quadraticCurveTo(4,-24,3,-12);ctx.stroke();
  // arms in wide sleeves; hands end where the casting glow is drawn
  const arm=(sx,sy,hx,hy,ex)=>{const mx=(sx+hx)/2+ex,my=(sy+hy)/2+2,a1=Math.atan2(mx-sx,my-sy),a2=Math.atan2(hx-mx,hy-my);
   const el=tseg(sx,sy,a1,Math.hypot(mx-sx,my-sy),2.6,2,'#3b2a45');strand(el[0],el[1],.15*Math.sign(ex||1),7,3.6,'#2a1a32',.3,4);tseg(el[0],el[1],a2,Math.hypot(hx-mx,hy-my),1.6,1.2,'#d8d0c6');
   for(let i=-1;i<=1;i++)strand(hx,hy,a2+i*.3,2.2,.6,'#d8d0c6',0,2)};
  const ay=cast?-44:-22;arm(-5,-32,-9,cast?ay+3:ay,-2.4);
  // face: gaunt, long-nosed, hollow eyes lit violet
  blob([-4.2,-36,-5,-41,-2.6,-44.4,1.8,-44.2,4.6,-40.6,6.2,-38.6,4.4,-36.8,2.4,-34.4,-1.6,-34.2],'#ddd5cc');blob([-4.2,-36,-5,-41,-3,-43.6,-2.2,-34.4],'#b8aea6');
  circ(-.6,-39.4,1.2,'#1a0a1a');circ(2.8,-39.4,1.1,'#1a0a1a');glow(-.6,-39.4,.9,.9,'200,140,255');glow(2.8,-39.4,.8,.9,'200,140,255');R(.6,-35.8,3,.6,'#6a5a5a');
  // crown of blackened twigs
  for(let i=0;i<6;i++)strand(-4+i*1.8,-43.4,Math.PI+(i-2.5)*.22,5+(i%2)*2.6,1.2,'#2e2014',(i-2.5)*.3,4);
  for(let i=0;i<4;i++)strand(-4.8+i*1.4,-42.6,-.2+(i-1.5)*.08,4.6,2.4,i%2?'#9a92a0':'#7a7280',.2,4);
  for(let i=0;i<3;i++)strand(2.6+i*.9,-38,.12+i*.05+Math.sin(t*2+i)*.06,12-i*2,2.4,i%2?'#a8a0aa':'#8c848e',-.25,5); // locks over the shoulder
  arm(5,-32,8,cast?-44:-22,2.4);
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
  else if(s==='knell')a=b.jumped?-2.5:-2.1;else if(s==='spin')a=b.t<.55*k?-2.8:(b.t*14)%(Math.PI*2);
  const glowS=s==='stance'||s==='spin'||s==='knell';
  const P={k:1.75,hs:1.35,bob:kn?5:walk?-Math.abs(Math.sin(ph))*1.2:0,lean:kn?.5:s==='lunge'&&b.sw?.4:s==='knell'&&!b.jumped?.3:.08,legF:kn?[1.5,2.6]:walk?[Math.sin(ph)*.6,.3+Math.max(0,-Math.cos(ph))*.8]:[.4,.35],legB:kn?[-.2,.2]:walk?[Math.sin(ph+3.1)*.6,.3]:[-.4,.3],
   armB:[a+1.2,.4],armF:[a+Math.PI/2,.1],headTilt:kn?.5:0,
   cape:(n)=>{const sw=Math.sin(t*3)*2-(walk?6:0);blob([n[0]-5,n[1]-2,n[0]+2.6,n[1],n[0]-5,n[1]+22,n[0]-19+sw,n[1]+40,n[0]-22+sw,n[1]+14],'#22305a');blob([n[0]-5,n[1]-2,n[0]-1,n[1],n[0]-7,n[1]+22,n[0]-19+sw,n[1]+40,n[0]-22+sw,n[1]+14],'#1a2648');
    for(let i=0;i<5;i++)strand(n[0]-21+i*3+sw,n[1]+32+i*1.4,-.3+Math.sin(t*3+i)*.14,9-i*.8,4.6,i%2?'#1a2648':'#22305a',.3,4);ctx.strokeStyle='#d8b070';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(n[0]-4,n[1]+20);ctx.quadraticCurveTo(n[0]-12+sw,n[1]+32,n[0]-19+sw,n[1]+39);ctx.stroke()},
   collar:(n,sh)=>{blob([n[0]-6,n[1]+1,n[0]-2,n[1]-3,n[0]+5,n[1]-2,n[0]+6,n[1]+3,n[0]-1,n[1]+5],'#5a6478');ctx.strokeStyle='#d8b070';ctx.lineWidth=.9;ctx.beginPath();ctx.arc(n[0],n[1]+1,5.6,3.3,6.1);ctx.stroke()},
   head:()=>{for(let i=0;i<4;i++)strand(-.4-i*.5,-13.6+i*.6,-2.15-i*.1+Math.sin(t*4+i)*.12-(walk?.3:0),9-i*.6,2.2,i%2?'#e8dcc0':'#bfb294',.8,5);
    blob([-4.6,.4,-5.6,-5.4,-3.4,-10.8,0,-12.8,3.4,-11,5.8,-5.6,5.2,.4],'#a8844a');blob([-4.6,.4,-5.6,-5.4,-3.4,-10.8,-1.2,-12.4,-1,.4],'#6e5428');
    ctx.strokeStyle='#e8c680';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(-3,-10);ctx.quadraticCurveTo(0,-12.2,3,-10.2);ctx.stroke();
    R(-5.2,-1.8,10.8,1.7,'#e0b870');R(.8,-5.8,4.8,1.1,'#140e08');R(2.8,-8.6,1.1,6.4,'#140e08');glow(3.2,-5.2,1.4,glowS?.9:.35,'255,210,120');R(-.6,-15.4,1.8,2.8,'#e0b870');circ(.3,-15.8,1.3,'#e0b870')},
   frontItem:h=>{ctx.save();ctx.translate(h[0],h[1]);ctx.rotate(a);R(-7,-1.3,9,2.6,'#3a2a1a');circ(-7.6,0,1.8,'#e0b870');
    ctx.fillStyle='#c89a50';ctx.beginPath();ctx.moveTo(2,-6.5);ctx.quadraticCurveTo(5.6,-5.6,4.6,0);ctx.quadraticCurveTo(5.6,5.6,2,6.5);ctx.lineTo(3,0);ctx.fill();
    poly([4.6,-3.4,42,-2.8,49,0,42,2.8,4.6,3.4],'#b08a50');R(4.6,-3.4,37,1,'#f4dea8');R(7,-.5,31,1,'#6a5028');
    if(glowS){ctx.globalCompositeOperation='lighter';poly([4.6,-3.4,42,-2.8,49,0,42,2.8,4.6,3.4],'rgba(255,210,130,.35)');ctx.globalCompositeOperation='source-over'}ctx.restore()}};
  const H=humanoid(P,{limb:'#46506a',limbDk:'#333a4e',body:'#56607a',bodyDk:'#3e4660',bodyHi:'#e0b870',tabard:'#22305a',belt:'#6a5028',buckle:'#e0b870',pauldron:'#6a7490',hand:'#46506a',fore:'#5a6480',shin:'#5a6480',boot:'#262a36'});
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
 end(){this.go('prowl');this.cool=this.phase>1?rand(.12,.45):rand(.35,.85)}
 onPhase2(){this.go('howl')}
 draw(t){const b=this,s=this.state;sprite(this.cx,this.by,180,96,()=>{ctx.save();ctx.translate(b.cx,b.by+(b.kneel?4:0));ctx.scale(b.face,1);
  const run=(s==='charge'&&b.t>.65*b.spd)||(s==='prowl'&&Math.abs(b.vx)>5);quad(b,2.75,{body:'#2a201c',dk:'#181210',mane:'#2e1a14',maneTip:b.phase>1?'#ff7a2a':'#a8401c',collar:'#4a3220',eye:s==='stun'||b.kneel?'#6a5a4a':'#ff7a2a',barding:'#3a3c46',trim:'#b8902a',muzzle:'#4e505a',chain:'#5e5e66',hot:b.phase>1&&!b.kneel},
   {ph:b.anim*(s==='charge'?17:8),run:run?1:0,crouch:(s==='charge'&&b.t<.65*b.spd)||(s==='pounce'&&b.t<.45*b.spd)?4:b.kneel?6:0,jaw:(s==='bite'&&(b.sw||b.sw2))||s==='howl'||(s==='breath'&&b.t>.4*b.spd),fire:s==='breath'&&b.t>.3*b.spd,headY:s==='stun'?5:b.kneel?6:s==='breath'&&b.t<.65*b.spd?-3:0,tilt:s==='pounce'&&b.jumped?(b.vy<0?.25:-.2):0});
  ctx.restore()},{flash:this.flash>0,alpha:this.alpha,foot:4})}
}
// ---------- Captain Garran, the Bridge-Ward ----------
// A towering Loyalist officer: horned crown great-helm, crimson crest and cape, tower shield, halberd, and a fist
// closed around his oath-coal. Shield Wall blocks frontal hits (heavy attacks break through); three blocked hits earn a counter-charge.
class Captain extends Boss{
 perilous(s){return s==='bash'||s==='horn'||s==='brand'}
 hurt(dmg,dir,o={}){if(this.state==='wall'&&dir===-this.face&&!o.brk&&this.active&&!this.kneel){SFX.clang();this.flash=.05;this.walled=(this.walled||0)+1;
   Parts.burst(this.cx+this.face*16,this.cy-8,10,{c:['#fff0c0','#ffb060'],sp0:40,sp1:140,l0:.1,l1:.25});return 'block'}return super.hurt(dmg,dir,o)}
 ai(dt){const p=G.player,dx=p.cx-this.cx,adx=Math.abs(dx),k=this.spd,b=roomBounds(G.room);
  switch(this.state){
  case 'idle':case 'walk':this.face2();this.vx=adx>60?this.face*(this.phase>1?72:58):0;this.cool-=dt;
   if(this.cool<=0){const o=adx<80?['thrust','thrust','sweep','wall','bash']:['bash','horn','thrust','wall'];if(this.phase>1)o.push('brand','sweep');this.ci=0;this.go(pick(o));this.vx=0}break;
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
  if(s==='thrust'){const wd=(b.ci?.3:.48)*k;a=b.t<wd?-.35:0}else if(s==='sweep')a=b.t<.7*k?-2.6:lerp(-2.6,1.2,Math.min(1,(b.t-.7*k)/.2));else if(s==='brand')a=b.t<.8*k?-2.4:1.5;else if(s==='bash'||s==='wall')a=.9;else if(s==='horn')a=.5;
  const shieldUp=s==='wall'||s==='bash'||kn===false&&s==='thrust'&&b.t<.1;
  const P={k:1.8,hs:1.4,bob:kn?6:walk?-Math.abs(Math.sin(ph))*1.2:0,lean:kn?.55:s==='bash'&&b.sw?.4:s==='wall'?.18:.06,legF:kn?[1.5,2.6]:walk?[Math.sin(ph)*.6,.3+Math.max(0,-Math.cos(ph))*.8]:s==='wall'?[.6,.5]:[.4,.35],legB:kn?[-.2,.2]:walk?[Math.sin(ph+3.1)*.6,.3]:[-.45,.3],
   armF:s==='thrust'?[a+1.57,0]:[a+Math.PI/2,.15],armB:s==='horn'?[2.7,2.2]:shieldUp?[1.3,.3]:[.3,1.4],shieldFront:shieldUp,headTilt:kn?.5:s==='horn'?-.3:0,
   cape:(n)=>{const sw=Math.sin(t*2.6)*2-(walk?6:0);blob([n[0]-5,n[1]-2,n[0]+2,n[1],n[0]-4,n[1]+26,n[0]-20+sw,n[1]+44,n[0]-24+sw,n[1]+16],'#6e1820');blob([n[0]-5,n[1]-2,n[0]-1,n[1],n[0]-7,n[1]+26,n[0]-20+sw,n[1]+44,n[0]-24+sw,n[1]+16],'#4a0e16');
    for(let i=0;i<6;i++)strand(n[0]-23+i*3+sw,n[1]+36+i*1.4,-.3+Math.sin(t*3+i)*.15,10-i*.8,4.4,i%2?'#4a0e16':'#6e1820',.3,4)},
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
  const H=humanoid(P,{limb:'#3b3f4a',limbDk:'#2a2d36',body:'#4a4f5c',bodyDk:'#353944',bodyHi:'#c8a03a',tabard:'#7a1b24',belt:'#2a1a12',buckle:'#c8a03a',pauldron:'#5a6070',hand:'#3b3f4a',fore:'#4a505c',shin:'#4a505c',boot:'#22252c'});
  // ring of toll-keys at the belt, tabard tails
  ctx.save();ctx.translate(H.hip[0]-1.5*P.k,H.hip[1]+.6*P.k);ctx.rotate(Math.sin(t*5)*(walk?.4:.1));ctx.strokeStyle='#9a8050';ctx.lineWidth=.8;ctx.beginPath();ctx.arc(0,2.2,2,0,7);ctx.stroke();for(let i=0;i<3;i++)R(-1.4+i*1.2,3.6,.6,3+i%2,'#b8a060');ctx.restore();
  for(let i=0;i<2;i++)strand(H.hip[0]+(i?1.8:-.4)*P.k,H.hip[1]+.4,(i?.05:-.25)-P.lean*.6+Math.sin(t*3+i*2)*.08-(walk?.25:0),14,5,i?'#7a1b24':'#5a141c',.1,4);
  ctx.restore()},{flash:this.flash>0,alpha:this.alpha,foot:8})}
}
function makeBoss(id,x,y){return new({brann:Brann,sallow:Sallow,ossian:Ossian,gnasher:Gnasher,captain:Captain}[id])(id,x,y)}
