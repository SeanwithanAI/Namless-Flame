// ================= BOSSES =================
const BOSSDEF={
 brann:{name:'BRANN',title:'The Burned Shepherd',w:30,h:52,hp:900,shards:420},
 sallow:{name:'MOTHER SALLOW',title:'Witch of the Mill',w:20,h:40,hp:580,shards:620,fly:true},
 ossian:{name:'SER OSSIAN',title:'The Bell-Knight',w:14,h:30,hp:620,shards:520},
 gnasher:{name:'GNASHER',title:'The Prince\'s Hound',w:46,h:28,hp:700,shards:520}
};
class Boss{
 constructor(id,x,y){const D=BOSSDEF[id];Object.assign(this,{id,D,x:x-D.w/2,y:y-D.h,w:D.w,h:D.h,vx:0,vy:0,face:-1,hp:D.hp,maxHp:D.hp,active:false,dead:false,deathT:0,
  state:'idle',t:0,cool:1.2,phase:1,flash:0,anim:0,hitDone:false,onGround:false,alpha:1,spd:1,hpGhost:D.hp,stunT:0,burn:0,bt:0,kneel:false});this.homeY=this.y;this._px=this.x;this._py=this.y}
 get cx(){return this.x+this.w/2} get by(){return this.y+this.h} get cy(){return this.y+this.h/2}
 hurtbox(){return this.alpha<0.5||this.kneel?null:this}
 hurt(dmg,dir,o={}){if(!this.active||this.dead||this.kneel)return 'none';this.hp-=dmg*(this.stunT>0?1.5:1);this.flash=.1;if(!o.noStagger)this.onHurt&&this.onHurt(dmg);
  if(this.hp<=0){this.hp=0;this.toKneel();return 'kill'}
  if(this.phase===1&&this.hp<this.maxHp*.5){this.phase=2;this.spd=0.82;Music.intensity=2;this.onPhase2&&this.onPhase2()}return 'hit'}
 parried(){if(this.kneel||this.dead)return;this.end&&this.end();this.stunT=.9;this.flash=.15;this.vx=-this.face*60;G.ftxt.push({x:this.cx,y:this.y-8,text:'STAGGERED',t:0,c:'#ffcf8a'})}
 toKneel(){this.kneel=true;this.state='kneel';this.t=0;this.vx=0;this.stunT=0;this.burn=0;SFX.roar();G.addShake(10);G.slowT=.5;G.haz=[];G.proj=G.proj.filter(q=>q.friendly);
  for(const e of G.enemies)if(e.summon)e.dead=true;Music.set(null)}
 take(){this.dead=true;this.deathT=0;SFX.boom()}
 spare(){this.spared=true;this.deathT=0}
 go(s){this.state=s;this.t=0;this.hitDone=false;if(this.perilous&&this.perilous(s))G.peril(this)}
 face2(){this.face=G.player.cx<this.cx?-1:1}
 strike(hb,dmg){if(!this.hitDone&&ov(hb,G.player)){if(G.player.takeHit(dmg,this.cx,1,this))this.hitDone=true}}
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
 perilous(s){return s==='leap'||s==='rain'||(s==='slam'&&this.phase>1)}
 ai(dt){const p=G.player,dx=p.cx-this.cx,adx=Math.abs(dx),k=this.spd;
  switch(this.state){
  case 'idle':case 'walk':this.face2();this.vx=this.face*(this.phase>1?68:50);if(adx<36)this.vx=0;this.cool-=dt;
   if(this.cool<=0){let opts=adx<80?['sweep','slam','sweep']:['leap','hook'];if(Math.random()<(this.phase>1?.35:.15)&&!this.rained)opts=['rain'];this.rained=opts[0]==='rain';this.go(pick(opts));this.vx=0}break;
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
  case 'recover':this.vx=approach(this.vx,0,800*dt);if(this.t>this.rt)this.end();break;
  case 'roar':this.vx=0;if(this.t>1.3)this.end();break}}
 end(){this.go('walk');this.cool=this.phase>1?rand(.05,.35):rand(.3,.7)}
 onPhase2(){this.go('roar');SFX.roar();G.addShake(8);Parts.burst(this.cx,this.cy,40,{c:['#ff8a2a','#ffd080'],sp0:40,sp1:160,l0:.4,l1:.9})}
 draw(t){const s=this.state,k=this.spd,b=this;sprite(this.cx,this.by,190,110,()=>{ctx.save();ctx.translate(b.cx,b.by);ctx.scale(b.face,1);
  const walk=s==='walk'&&Math.abs(b.vx)>5,ph=b.anim*5.5,kn=b.kneel;let a=0.35;
  if(s==='sweep')a=b.t<.72*k?-2.6:lerp(-2.6,1.4,Math.min(1,(b.t-.72*k)/.2));else if(s==='sweep2')a=b.t<.38*k?1.4:lerp(1.4,-2.3,Math.min(1,(b.t-.38*k)/.2));else if(s==='slam')a=b.t<.85*k?-2.1:1.45;else if(s==='hook')a=b.thrown?0:-0.5;else if(s==='rain'||s==='roar')a=-1.6;else if(s==='leap')a=-1;
  const crouch=(s==='leap'&&b.t<.5*k)||(s==='slam'&&b.t>.85*k);
  const P={k:2.05,bob:kn?7:crouch?3:walk?-Math.abs(Math.sin(ph))*1.5:Math.sin(t*1.5)*.5,lean:kn?.6:crouch?.35:.18,legF:kn?[1.5,2.6]:walk?[Math.sin(ph)*.5,.3+Math.max(0,-Math.cos(ph))*.6]:[.25,.3],legB:kn?[-.2,.2]:walk?[Math.sin(ph+3.1)*.5,.3]:[-.25,.3],
   armB:[-.3,.5],armF:[a+Math.PI/2-.2,.15],headTilt:kn?.5:0,
   // a heavy fleece mantle, scorched at the hem (the edge smoulders once he burns in phase 2)
   cape:(n)=>{const sw=Math.sin(t*2)*2.4,hot=b.phase>1;blob([n[0]-5,n[1]-3,n[0]+4,n[1]-3,n[0]+3,n[1]+14,n[0]-8+sw,n[1]+38,n[0]-22+sw,n[1]+32,n[0]-17,n[1]+10],'#3a2c24');
    for(let i=0;i<7;i++){const x=n[0]-20+i*2.8+sw,y=n[1]+30+i*1.1,a=-.3+Math.sin(t*2.6+i)*.14;strand(x,y,a,9-i*.6,4.4,i%2?'#2c201a':'#3a2c24',.3,4);if(hot)strand(x,y+6,a,3.4,2.4,'#ff6a1a',.2,3)}},
   collar:(n,sh)=>{for(let i=0;i<9;i++){const a=-2.6+i*.55,r=5.4+(i%3)*.9;circ(n[0]-1+Math.sin(a)*r,n[1]+2+Math.cos(a)*r*.55,2.6+(i%2)*.6,i%2?'#8c7c66':'#a8977c')}for(let i=0;i<4;i++)circ(n[0]-3+i*2.4,n[1]+.6,1.4,'#c2b294')},
   head:()=>{strand(1.4,-9.6,-2.3,9,3.2,'#8a7e68',2.7,8);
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
  if(b.phase>1&&!kn){ctx.globalCompositeOperation='lighter';for(let i=0;i<6;i++)R(-8+i*3.5,-36+((i*7)%13),1,5,'#ff6a1a');ctx.globalCompositeOperation='source-over'}
  ctx.restore()},{flash:this.flash>0,alpha:this.alpha,foot:10});
  if(s==='sweep'&&this.t>.72*k&&this.t<.72*k+.2){ctx.save();ctx.translate(this.cx,this.by);ctx.scale(this.face,1);ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(255,140,60,.45)';ctx.beginPath();ctx.ellipse(30,-10,48,11,0,0,7);ctx.fill();ctx.restore()}}
}

// ---------- Mother Sallow ----------
class Sallow extends Boss{
 perilous(s){return s==='roots'||s==='beam'}
 constructor(...a){super(...a);this.noGrav=true;this.hits=[];this.hover=0}
 idle(dt){this.vy=0;this.y=this.homeY+Math.sin(this.anim*2)*3}
 onHurt(){const n=G.time;this.hits=this.hits.filter(x=>n-x<1.4);this.hits.push(n);if(this.hits.length>=4&&this.state!=='tele'&&this.state!=='beam'){this.hits=[];this.go('tele')}}
 ai(dt){const p=G.player,fy=floorY(),adx=Math.abs(p.cx-this.cx),k=this.spd,b=roomBounds(G.room);this.vy=0;
  const hoverY=fy-this.h-8+Math.sin(this.anim*2.2)*4;
  switch(this.state){
  case 'idle':case 'float':{this.face2();const tx=p.cx+(this.cx<p.cx?-1:1)*120;this.vx=approach(this.vx,clamp((tx-this.cx)*1.2,-70,70),200*dt);this.y=lerp(this.y,hoverY,.08);this.cool-=dt;
   if(this.cool<=0){let o=['volley','roots','volley','tele'];if(G.enemies.filter(e=>!e.dead).length<2)o.push('crows');if(this.phase>1)o.push('beam','beam');this.go(pick(o));this.vx=0}break}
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
   if(this.t>2.9){this.sc=0;this.end()}break}}}
 end(c){this.go('float');this.cool=c??(this.phase>1?rand(.3,.8):rand(.7,1.3))}
 onPhase2(){SFX.roar();G.addShake(5);this.go('tele')}
 draw(t){const b=this,s=this.state,cast=s==='volley'||s==='roots'||s==='crows'||s==='beam';sprite(this.cx,this.by,70,80,()=>{ctx.save();ctx.translate(b.cx,b.by+(b.kneel?6:0));ctx.scale(b.face,1);
  // smoke she floats on
  for(let i=0;i<7;i++){ctx.globalAlpha=.85-i*.09;strand(Math.sin(t*2+i)*2.4-4+i*1.4,-13,.2*Math.sin(t*1.6+i*1.7),12-i,6-i*.4,i%2?'#2a1a32':'#3b2a45',.6*Math.sin(t*1.3+i),5)}ctx.globalAlpha=1;
  // long grey hair, falling behind her to the waist
  for(let i=0;i<8;i++)strand(-4.6+i*1.2,-41.5,-.28+(i-3.5)*.06+Math.sin(t*2+i*.8)*.1-(cast?.35:0),23-Math.abs(i-3.5)*1.6,3.2,i%2?'#8c848e':'#625a68',.35,6);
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
  ctx.restore()},{flash:this.flash>0,alpha:this.alpha,foot:4});
  if(cast&&!this.kneel){ctx.save();ctx.translate(this.cx,this.by);ctx.scale(this.face,1);ctx.globalCompositeOperation='lighter';const r=2.6+Math.sin(t*20);circ(8,-44,r+1.5,'rgba(176,112,255,.5)');circ(-9,-41,r+1.5,'rgba(176,112,255,.5)');circ(8,-44,1.4,'#f0d8ff');circ(-9,-41,1.4,'#f0d8ff');ctx.restore()}}
}

// ---------- Ser Ossian, the Bell-Knight ----------
class Ossian extends Boss{
 perilous(s){return s==='toll'}
 constructor(...a){super(...a);this.tolls=[.75,.5,.25]}
 onHurt(dmg){if(this.state==='stance'&&!this.countered){this.countered=1;this.hp+=dmg;SFX.clang();this.go('riposte');G.hitstop=.08;Parts.burst(this.cx,this.cy-6,14,{c:['#fff0c0','#ffd080'],sp0:40,sp1:140,l0:.1,l1:.3})}}
 ai(dt){const p=G.player,dx=p.cx-this.cx,adx=Math.abs(dx),k=this.spd,b=roomBounds(G.room);
  if(this.tolls.length&&this.hp<this.maxHp*this.tolls[0]&&['walk','idle','recover'].includes(this.state)){this.tolls.shift();this.go('toll');this.vx=0}
  switch(this.state){
  case 'idle':case 'walk':this.face2();this.vx=adx>40?this.face*75:0;this.cool-=dt;
   if(this.cool<=0){const o=adx<70?['combo','combo','stance','lunge']:['lunge','lunge','combo'];this.go(pick(o));this.vx=0;this.ci=0}break;
  case 'combo':{const n=this.phase>1?4:3,wd=[.38,.26,.3,.24][this.ci]*k;this.vx=approach(this.vx,0,700*dt);
   if(this.t<wd){if(this.t<dt*1.5)this.face2()}else if(this.t<wd+.12){if(!this.sw){this.sw=1;this.hitDone=false;SFX.swing();this.vx=this.face*150}this.strike(this.fhb(-4,-32,42,32),19)}
   else if(this.t>wd+.2){this.sw=0;this.ci++;if(this.ci>=n){this.go('recover');this.rt=.7}else{this.t=0}}break}
  case 'lunge':if(this.t<.25){this.vx=-this.face*190}else if(this.t<.25+.45*k){this.vx=0;this.face2()}else if(this.t<.25+.45*k+.3){if(!this.sw){this.sw=1;SFX.dash()}this.vx=this.face*360;this.strike(this.fhb(-6,-24,34,14),24)}
   else{this.sw=0;this.vx=approach(this.vx,0,1400*dt);if(this.t>.25+.45*k+.9){this.go('recover');this.rt=.3}}break;
  case 'stance':this.vx=0;this.countered=0;if(this.t>1.0){this.go('heavy')}break;
  case 'riposte':case 'heavy':{const wd=this.state==='riposte'?.12:.3;this.vx=0;if(this.t<wd){this.face2()}else if(this.t<wd+.14){if(!this.sw){this.sw=1;SFX.heavy();this.vx=this.face*80}this.strike(this.fhb(-14,-38,62,38),30)}
   else if(this.t>wd+.8){this.sw=0;this.go('recover');this.rt=.3}break}
  case 'toll':{this.vx=0;const cx=b.x+b.w/2;if(this.t<.6){this.x=lerp(this.x,cx-this.w/2,.08)}if(this.t>1.0&&!this.tolled){this.tolled=1;SFX.bell();G.addShake(8);
    const n=this.phase>1?2:1;for(let i=0;i<n;i++)G.haz.push({kind:'ring',x:this.cx,y:this.cy,r:6-i*90,spd:150,max:340,dmg:22,t:0})}
   if(this.t>2.4){this.tolled=0;this.go('recover');this.rt=.2}break}
  case 'recover':this.vx=approach(this.vx,0,800*dt);if(this.t>this.rt)this.end();break}}
 end(){this.go('walk');this.cool=this.phase>1?rand(.1,.4):rand(.4,.9)}
 onPhase2(){Parts.burst(this.cx,this.cy,24,{c:['#ffd080','#fff0c0'],sp0:30,sp1:120})}
 draw(t){const b=this,s=this.state;sprite(this.cx,this.by,110,64,()=>{ctx.save();ctx.translate(b.cx,b.by);ctx.scale(b.face,1);
  const walk=Math.abs(b.vx)>10&&s==='walk',ph=b.anim*10,kn=b.kneel;const wd=s==='combo'?[.38,.26,.3,.24][b.ci||0]*b.spd:s==='riposte'?.12:.3;let a=.5;
  if(s==='combo'||s==='heavy'||s==='riposte'){a=b.t<wd?((b.ci||0)%2?1.4:-2.3):((b.ci||0)%2?-1.7:1.2)}else if(s==='lunge')a=0;else if(s==='stance')a=-.7;else if(s==='toll')a=-1.57;
  const P={k:1.15,bob:kn?5:walk?-Math.abs(Math.sin(ph))*1:0,lean:kn?.5:s==='lunge'&&b.sw?.4:.08,legF:kn?[1.5,2.6]:walk?[Math.sin(ph)*.7,.3+Math.max(0,-Math.cos(ph))*.9]:[.4,.35],legB:kn?[-.2,.2]:walk?[Math.sin(ph+3.1)*.7,.3]:[-.4,.3],
   armB:[a+1.2,.4],armF:[a+Math.PI/2,.1],headTilt:kn?.5:0,
   cape:(n)=>{const sw=Math.sin(t*3)*1.4-(walk?4:0);blob([n[0]-3,n[1]-1,n[0]+1.6,n[1],n[0]-3,n[1]+14,n[0]-12+sw,n[1]+25,n[0]-14+sw,n[1]+9],'#22305a');
    for(let i=0;i<4;i++)strand(n[0]-13+i*2.6+sw,n[1]+20+i*1.2,-.3+Math.sin(t*3+i)*.14,6-i*.6,3.4,i%2?'#1a2648':'#22305a',.3,4);ctx.strokeStyle='#c8a06a';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(n[0]-2.6,n[1]+12);ctx.quadraticCurveTo(n[0]-8+sw,n[1]+20,n[0]-12+sw,n[1]+24);ctx.stroke()},
   head:()=>{for(let i=0;i<4;i++)strand(-.4-i*.5,-13.2+i*.6,-2.15-i*.1+Math.sin(t*4+i)*.12-(walk?.3:0),7.6-i*.6,1.9,i%2?'#e8dcc0':'#bfb294',.8,5);
    blob([-4.4,.4,-5.2,-5.4,-3.2,-10.6,0,-12.6,3.2,-10.8,5.4,-5.6,4.8,.4],'#9c7a42');blob([-4.4,.4,-5.2,-5.4,-3.2,-10.6,-1.2,-12.2,-1,.4],'#6e5428');
    R(-4.8,-1.6,10,1.5,'#d8b070');R(.8,-5.6,4.6,1,'#140e08');R(2.6,-8.4,1,6.2,'#140e08');R(-.6,-15,1.8,2.8,'#d8b070');circ(.3,-15.4,1.2,'#d8b070')},
   frontItem:h=>{ctx.save();ctx.translate(h[0],h[1]);ctx.rotate(a);R(-10,-1,40,2,'#5a4430');poly([26,-6,34,-2,34,3,26,6],'#c8c2b0');R(26,-6,1,12,'#f0ead8');poly([33,-1,40,0,33,1],'#e0dacc');ctx.restore()}};
  const H=humanoid(P,{limb:'#4a4d58',limbDk:'#363944',body:'#5a5d68',bodyDk:'#43464f',bodyHi:'#c8a06a',tabard:'#22305a',belt:'#6a5028',buckle:'#d8b070',pauldron:'#8a6a3a',hand:'#4a4d58',fore:'#5a5d68',shin:'#5a5d68',boot:'#2a2c34'});
  for(let i=0;i<2;i++)strand(H.hip[0]+(i?1.8:-.4)*1.15,H.hip[1]+.4,(i?.05:-.25)-P.lean*.6+Math.sin(t*3+i*2)*.08-(walk?.25:0),8,3.4,i?'#22305a':'#1a2648',.1,4);ctx.restore()},{flash:this.flash>0,alpha:this.alpha});
  if(s==='stance'){ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.3+.25*Math.sin(t*20);ctx.fillStyle='#ffd080';ctx.beginPath();ctx.ellipse(this.cx,this.cy-2,12,20,0,0,7);ctx.fill();ctx.restore()}}
}

// ---------- Gnasher, the Prince's Hound ----------
class Gnasher extends Boss{
 perilous(s){return s==='howl'}
 ai(dt){const p=G.player,dx=p.cx-this.cx,adx=Math.abs(dx),k=this.spd,b=roomBounds(G.room);
  switch(this.state){
  case 'idle':case 'prowl':this.face2();this.vx=adx>70?this.face*60:0;this.cool-=dt;
   if(this.cool<=0){let o=adx<70?['bite','bite','pounce']:['charge','pounce','charge'];if(this.phase>1&&Math.random()<.25)o=['howl'];this.go(pick(o));this.vx=0}break;
  case 'charge':if(this.t<.65*k){this.vx=0;if(Math.random()<.4)Parts.add(this.cx-this.face*18,this.by,{c:'#6a5a4a',vx:-this.face*60,vy:-30,life:.3,s:2})}
   else{if(!this.sw){this.sw=1;SFX.roar()}this.vx=this.face*290;this.strike(this,24);
    if(this.hitWall||this.cx<b.x+50||this.cx>b.x+b.w-50){this.sw=0;this.vx=-this.face*60;this.vy=-150;SFX.boom();G.addShake(9);
     if(this.phase>1)for(let i=0;i<5;i++)G.haz.push({kind:'rock',x:b.x+40+rand(0,b.w-90),y:floorY()-12,w:12,h:12,warn:.7+i*.15,act:.2,t:0,dmg:16});this.go('stun')}
    if(this.t>3){this.sw=0;this.end()}}break;
  case 'stun':this.vx=approach(this.vx,0,300*dt);if(this.t>1.4)this.end();break;
  case 'pounce':if(this.t<.45*k){this.vx=0;this.face2()}else if(!this.jumped){this.jumped=1;this.vy=-400;this.onGround=false;this.vx=clamp(dx/0.55,-280,280);SFX.heavy()}
   else{this.strike(this,22);if(this.onGround&&this.t>.55*k){this.jumped=0;SFX.land();G.addShake(4);this.go('recover');this.rt=.55}}break;
  case 'bite':{const wd=.4*k;this.vx=0;if(this.t<wd)this.face2();else if(this.t<wd+.12){if(!this.sw){this.sw=1;this.hitDone=false;SFX.heavy();this.vx=this.face*120}this.strike(this.fhb(8,-26,38,24),20)}
   else if(this.t<wd+.35){this.sw=0}else if(this.t<wd+.47){if(!this.sw2){this.sw2=1;this.hitDone=false;SFX.heavy();this.vx=this.face*120}this.strike(this.fhb(8,-26,38,24),20)}
   else if(this.t>wd+1){this.sw2=0;this.go('recover');this.rt=.2}break}
  case 'howl':this.vx=0;if(this.t<dt*1.5){SFX.roar();G.addShake(6)}if(this.t>.8&&!this.howled){this.howled=1;if(G.enemies.filter(e=>!e.dead).length<2)for(const d of[-1,1]){const e=new Enemy('hound',clamp(this.cx+d*80,b.x+40,b.x+b.w-40),this.by,'summon');e.summon=true;e.aggro=true;G.enemies.push(e)}
    for(let i=0;i<4;i++)G.haz.push({kind:'rock',x:clamp(p.cx+rand(-120,120),b.x+40,b.x+b.w-52),y:floorY()-12,w:12,h:12,warn:.8+i*.2,act:.2,t:0,dmg:16})}
   if(this.t>1.8){this.howled=0;this.end()}break;
  case 'recover':this.vx=approach(this.vx,0,900*dt);if(this.t>this.rt)this.end();break}}
 end(){this.go('prowl');this.cool=this.phase>1?rand(.2,.6):rand(.5,1.1)}
 onPhase2(){this.go('howl')}
 draw(t){const b=this,s=this.state;sprite(this.cx,this.by,130,64,()=>{ctx.save();ctx.translate(b.cx,b.by+(b.kneel?4:0));ctx.scale(b.face,1);
  const run=(s==='charge'&&b.t>.65*b.spd)||(s==='prowl'&&Math.abs(b.vx)>5);quad(b,2.35,{body:'#2a201c',dk:'#181210',mane:'#2e1a14',maneTip:b.phase>1?'#ff7a2a':'#a8401c',collar:'#4a3220',eye:s==='stun'||b.kneel?'#6a5a4a':'#ff7a2a'},
   {ph:b.anim*(s==='charge'?17:8),run:run?1:0,crouch:(s==='charge'&&b.t<.65*b.spd)||(s==='pounce'&&b.t<.45*b.spd)?4:b.kneel?6:0,jaw:(s==='bite'&&(b.sw||b.sw2))||s==='howl',headY:s==='stun'?5:b.kneel?6:0,tilt:s==='pounce'&&b.jumped?(b.vy<0?.25:-.2):0});
  ctx.restore()},{flash:this.flash>0,alpha:this.alpha,foot:4})}
}
function makeBoss(id,x,y){return new({brann:Brann,sallow:Sallow,ossian:Ossian,gnasher:Gnasher}[id])(id,x,y)}
