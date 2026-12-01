// ================= LIFE: critters and reactive grass =================
function floorSpots(r){if(r.floors)return r.floors;const out=[];for(let y=2;y<r.h;y++)for(let x=1;x<r.w-1;x++){if(r.t[y][x]==='#'&&r.t[y-1][x]==='.'&&r.t[y-2][x]==='.')out.push([(r.ox+x)*TILE,(r.oy+y)*TILE])}r.floors=out;return out}
function spawnCritters(r){const A=r.area,F=floorSpots(r),C=[];const b=roomBounds(r),rnd=a=>a[Math.floor(Math.random()*a.length)];
 const n=(k,c)=>{for(let i=0;i<c;i++){const f=rnd(F);if(!f)return;C.push(Object.assign({k,x:f[0]+rand(2,14),y:f[1],t:rand(0,9),vx:0,vy:0,face:Math.random()<.5?-1:1,st:'idle'},k==='fly'?{y:f[1]-rand(10,60),hx:f[0],hy:f[1]-rand(15,50)}:{}))}};
 if(A==='well'||A==='fields'||A==='road')n('fly',A==='well'?16:9);
 if(A==='crypt'||A==='well')n('rat',3);
 if(A==='fields'||A==='village'||A==='mill'||A==='road')n('bird',A==='road'?2:4);
 if(A==='crypt'||A==='tower'||A==='well')for(const d of r.decor)if(d.k==='T')for(let i=0;i<3;i++)C.push({k:'moth',x:d.x,y:d.y-28,ox:d.x,oy:d.y-28,t:rand(0,9),r:rand(6,14)});
 if(A==='village')for(const d of r.decor)if(d.k==='F')for(let i=0;i<5;i++)C.push({k:'moth',x:d.x,y:d.y-14,ox:d.x,oy:d.y-16,t:rand(0,9),r:rand(8,18),spark:1});
 G.critters=C;G.batT=rand(4,10);
 if(!r.tufts){r.tufts=[];if(['village','fields','well','road','mill'].includes(A))for(const [x,y] of F)if(hash2(x,y)<.55)r.tufts.push({x:x+hash2(y,x)*12+2,y,h:4+hash2(x*3,y)*5,n:3+Math.floor(hash2(x,y*7)*3)})}}
function updateCritters(dt){const p=G.player,r=G.room,b=roomBounds(r);
 for(const c of G.critters){c.t+=dt;const dx=c.x-p.cx,dy=c.y-p.by,d=Math.hypot(dx,dy);
  if(c.k==='fly'){c.x+=Math.sin(c.t*.7+c.hy)*12*dt+(c.hx-c.x)*.1*dt;c.y+=Math.cos(c.t*.9+c.hx)*10*dt+(c.hy-c.y)*.1*dt;if(d<30){c.x+=sign(dx)*30*dt;c.y-=20*dt}}
  else if(c.k==='moth'){c.x=c.ox+Math.cos(c.t*(c.spark?1.4:3))*c.r;c.y=c.oy+Math.sin(c.t*(c.spark?2.3:4.2))*c.r*.6-(c.spark?(c.t*14)%30:0)}
  else if(c.k==='rat'){if(c.st==='idle'){c.vx=0;if(d<70&&Math.abs(dy)<20){c.st='run';c.face=sign(dx)||1;SFX&&Snd.tone(2400,.05,{type:'square',v:.015})}else if(Math.random()<dt*.4){c.face*=-1}}
   if(c.st==='run'){c.vx=c.face*95;const ahead=c.x+c.face*4;if(!groundTile(tileAt(Math.floor(ahead/TILE),Math.floor((c.y+2)/TILE)))||solidTile(tileAt(Math.floor(ahead/TILE),Math.floor((c.y-2)/TILE)))){c.gone=true}if(d>220)c.st='idle'}c.x+=c.vx*dt}
  else if(c.k==='bird'){if(c.st==='idle'){if(d<60){c.st='fly';c.vx=(sign(dx)||1)*rand(60,90);c.vy=-rand(90,130);Snd.noise(.25,{ft:'bandpass',f:1800,q:2,v:.03})}}
   else{c.vy+=(-30-c.vy)*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;if(c.y<b.y-20||c.x<b.x-20||c.x>b.x+b.w+20){c.gone=true;G.birdBack=(G.birdBack||0)+1}}}
  else if(c.k==='bat'){c.x+=c.vx*dt;c.y=c.oy+Math.sin(c.t*7)*6;if(c.x<b.x-30||c.x>b.x+b.w+30)c.gone=true}}
 G.critters=G.critters.filter(c=>!c.gone);
 if((r.area==='tower'||r.area==='crypt'||r.area==='well')&&(G.batT-=dt)<=0){G.batT=rand(6,14);const dir=Math.random()<.5?1:-1;const y=G.cam.y+rand(20,VH*.5);G.critters.push({k:'bat',x:dir>0?b.x-20:b.x+b.w+20,y,oy:y,vx:dir*rand(80,120),t:0})}
 if(G.birdBack>0&&Math.random()<dt*.05){const F=floorSpots(r).filter(f=>Math.abs(f[0]-p.cx)>VW*.6);const f=F[Math.floor(Math.random()*F.length)];if(f){G.critters.push({k:'bird',x:f[0]+8,y:f[1],t:0,vx:0,vy:0,face:1,st:'idle'});G.birdBack--}}}
function drawCritters(t,lights){for(const c of G.critters){const x=c.x,y=c.y;
 if(c.k==='fly'){const a=.5+.5*Math.sin(c.t*3+c.hx);ctx.globalCompositeOperation='lighter';ctx.fillStyle=G.room.area==='well'?`rgba(140,255,190,${a})`:`rgba(255,220,120,${a})`;ctx.fillRect(x,y,1.5,1.5);ctx.globalCompositeOperation='source-over';if(a>.6)lights.push({x,y,r:14,i:.4,c:G.room.area==='well'?'rgba(120,255,170,.18)':'rgba(255,200,100,.15)'})}
 else if(c.k==='moth'){ctx.fillStyle=c.spark?'#ffb050':'#d8ccb0';ctx.fillRect(x,y,1,1)}
 else if(c.k==='rat'){ctx.save();ctx.translate(x,y);ctx.scale(c.face,1);const b=c.st==='run'?Math.abs(Math.sin(c.t*30)):0;R(-3,-3-b,6,3,'#3a3436');R(2,-3.5-b,3,2.5,'#4a4446');R(4.5,-3-b,1,1,'#ff9a8a');R(-7,-2,4,.8,'#5a4a4a');ctx.restore()}
 else if(c.k==='bird'){ctx.save();ctx.translate(x,y);ctx.scale(c.vx<0||(!c.vx&&c.face<0)?-1:1,1);if(c.st==='idle'){const pk=Math.sin(c.t*4+x)>.7?1.5:0;R(-3,-4,5,3,'#141016');R(1.5,-5+pk,2.5,2.5,'#141016');R(3.8,-4+pk,1.5,.8,'#c9a24a');R(-5,-4,2,1.5,'#141016');R(-1,-1,1,1,'#3a3a3a')}
  else{const f=Math.sin(c.t*22);R(-2,-1,5,2.5,'#141016');R(-3,-1-f*3,6,1.5,'#241a26');R(3,-1.5,2,2,'#141016')}ctx.restore()}
 else if(c.k==='bat'){const f=Math.sin(c.t*24);ctx.fillStyle='#0e0a10';ctx.fillRect(x-1,y-1,3,2);ctx.fillRect(x-4,y-1-f*2,3,1);ctx.fillRect(x+2,y-1-f*2,3,1)}}}
function drawTufts(r,t,cx){if(!r.tufts||!r.tufts.length)return;const P=AREAS[r.area].pal,movers=[G.player,...G.enemies];if(G.boss)movers.push(G.boss);
 ctx.lineWidth=1;for(const tf of r.tufts){if(tf.x<cx-10||tf.x>cx+VW+10)continue;let bend=0;
  for(const m of movers){if(!m)continue;const dx=tf.x-m.cx;if(Math.abs(dx)<14&&Math.abs(m.by-tf.y)<6)bend+=sign(dx)*(1-Math.abs(dx)/14)*1.1}
  const wind=Math.sin(t*1.6+tf.x*.09)*.18+Math.sin(t*3.1+tf.x*.3)*.06;
  for(let i=0;i<tf.n;i++){const a=wind+bend*(.7+i*.1)+(i-tf.n/2)*.12,h=tf.h*(.7+.3*hash2(i,tf.x|0)),bx=tf.x+i*1.4;ctx.strokeStyle=i%2?P.top:P.top2;ctx.beginPath();ctx.moveTo(bx,tf.y+.5);ctx.quadraticCurveTo(bx+Math.sin(a)*h*.4,tf.y-h*.5,bx+Math.sin(a)*h,tf.y-Math.cos(a)*h);ctx.stroke()}}}
