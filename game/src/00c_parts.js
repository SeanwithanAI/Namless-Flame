// ---------- Particles ----------
const Parts={a:[],
 add(x,y,o){const lim=SET.parts==='off'?(o.keep?80:0):SET.parts==='low'?220:700;if(this.a.length>=lim)return;if(SET.parts==='low'&&!o.keep&&Math.random()<.45)return;const p=Object.assign({x,y,vx:0,vy:0,life:.5,c:'#fff',s:1,g:0,drag:0},o);p.max=p.life;this.a.push(p)},
 burst(x,y,n,o){for(let i=0;i<n;i++){const an=rand(o.a0??0,o.a1??Math.PI*2),sp=rand(o.sp0??20,o.sp1??100);
  this.add(x+rand(-(o.rx||0),o.rx||0),y+rand(-(o.ry||0),o.ry||0),Object.assign({},o,{vx:Math.cos(an)*sp,vy:Math.sin(an)*sp,life:rand(o.l0??.3,o.l1??.7),c:Array.isArray(o.c)?pick(o.c):o.c}))}},
 update(dt){for(const p of this.a){p.life-=dt;p.vy+=p.g*dt;if(p.drag){const k=Math.max(0,1-p.drag*dt);p.vx*=k;p.vy*=k}p.x+=p.vx*dt;p.y+=p.vy*dt}
  if(this.a.some(p=>p.life<=0))this.a=this.a.filter(p=>p.life>0)},
 draw(){for(const p of this.a){const k=p.life/p.max;ctx.globalAlpha=Math.min(1,k*1.6);const s=p.shrink?Math.max(.5,p.s*k):p.s;
  ctx.fillStyle=p.c;ctx.fillRect(Math.round(p.x-s/2),Math.round(p.y-s/2),Math.ceil(s),Math.ceil(s))}ctx.globalAlpha=1}
};

// ---------- Text ----------
