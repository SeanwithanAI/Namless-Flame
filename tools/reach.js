const fs=require('fs');const src=fs.readFileSync(__dirname+'/../game/src/10_world.js','utf8');
const TILE=16;const G={save:{bosses:{}}};const EXTRA_LORE={};
const story=fs.readFileSync(__dirname+'/../game/src/50_story.js','utf8');const XI=story.match(/const EXTRA_ITEMS=(\{[\s\S]*?\});/);
eval((XI?'const EXTRA_ITEMS='+XI[1]+';':'')+src+';globalThis.init=initRooms;globalThis.RL=ROOM_LIST;globalThis.raw=rawTile;globalThis.roomAt=roomAt;globalThis.ROOMS=ROOMS');
init();
// a: {dj, dash, grapple, dive, hOpen}. Tile-level flood fill of where the player can stand (or swim).
function run(a){
 const {dj,dash,grapple,dive,hOpen,climb,shield}=a;
 const wat=(x,y)=>raw(x,y)==='~';
 const solid=(x,y)=>{const c=raw(x,y);return c==='#'||c==='H'&&!hOpen||c==='V'&&!dash||c==='Y'&&!shield};
 // without Dive the surface of deep water holds you up like a floor
 const ground=(x,y)=>{const c=raw(x,y);return c==='#'||c==='-'||c==='V'||(c==='H'&&!hOpen)||(c==='Y'&&!shield)||(!dive&&c==='~'&&!wat(x,y-1))};
 const empty=(x,y)=>!solid(x,y)&&raw(x,y)!=='^'&&(dive||!wat(x,y))&&(shield||raw(x,y)!=='Z');
 const stand=(x,y)=>empty(x,y)&&empty(x,y-1)&&ground(x,y+1)&&roomAt(x,y);
 const swimOK=(x,y)=>dive&&wat(x,y)&&roomAt(x,y);
 const s=ROOMS.crypt.start;const st=[Math.floor(s.x/16),Math.floor(s.y/16)-1];
 const seen=new Set([st.join()]);const q=[st];
 const H=dj?6:3,RX=dj?6:4;
 const colClear=(x,y0,y1)=>{for(let y=Math.min(y0,y1);y<=Math.max(y0,y1);y++)if(solid(x,y)||solid(x,y-1))return false;return true};
 const anchors=RL.flatMap(r=>r.anchors.map(p=>[Math.floor(p.x/16),Math.floor(p.y/16)]));
 const clear=(x0,y0,x1,y1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))*3+1;for(let i=1;i<n;i++){const x=Math.floor(x0+.5+(x1-x0)*i/n),y=Math.floor(y0+.5+(y1-y0)*i/n);if(raw(x,y)==='#')return false}return true};
 const push=(x,y,force)=>{const k=x+','+y;if(seen.has(k))return;if(force||stand(x,y)||swimOK(x,y)){seen.add(k);q.push([x,y])}};
 // from a point in the air (or on the ground), where can you land or swim to?
 const jumpsFrom=(x,y)=>{for(let dy=-H;dy<=0;dy++)for(let dx=-RX;dx<=RX;dx++){const x2=x+dx,y2=y+dy;if(!stand(x2,y2)&&!swimOK(x2,y2))continue;
    if(!colClear(x,y,y2))continue;let ok=true;for(let xx=Math.min(x,x2);xx<=Math.max(x,x2);xx++)if(solid(xx,y2)||solid(xx,y2-1)){ok=false;break}if(ok)push(x2,y2)}};
 const fallFrom=(x,y,d)=>{for(const drift of [0,d,2*d,3*d]){const xx=x+drift;if(!empty(xx,y)||!empty(xx,y-1))continue;let ok=true;for(let k=Math.min(x,xx);k<=Math.max(x,xx);k++)if(!empty(k,y)||!empty(k,y-1))ok=false;if(!ok)continue;let yy=y;while(yy<y+80&&!ground(xx,yy+1)&&empty(xx,yy+1)&&!swimOK(xx,yy))yy++;push(xx,yy)}};
 while(q.length){const [x,y]=q.shift();
  if(swimOK(x,y)){for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){push(x+dx,y+dy);if(!wat(x+dx,y+dy)&&!solid(x+dx,y+dy))fallFrom(x+dx,y+dy,dx)}
   if(!wat(x,y-1))jumpsFrom(x,y-1)}                       // from the surface you can jump out
  for(const d of[-1,1]){push(x+d,y);
   if(empty(x+d,y)&&empty(x+d,y-1)&&!ground(x+d,y+1))fallFrom(x+d,y,d);
   if(dash){for(let k=1;k<=7;k++){const xx=x+d*k;if(solid(xx,y)||solid(xx,y-1))break;push(xx,y);fallFrom(xx,y,d)}}}
  if(raw(x,y+1)==='-'){let yy=y+1;while(yy<y+60&&!ground(x,yy+1))yy++;push(x,yy)}
  if(swimOK(x,y+1))push(x,y+1);                           // dive in
  jumpsFrom(x,y);
  // wall climb: cling to a wall and wall-jump up it, as high as the wall goes
  // a climb can start anywhere a jump reaches beside a wall, then goes up the wall as far as it runs
  if(climb)for(let jy=0;jy<=H;jy++)for(let jx=-RX;jx<=RX;jx++){const x0=x+jx,y0=y-jy;if(!empty(x0,y0)||!empty(x0,y0-1))continue;
   if(!colClear(x,y,y0)){continue}{let ok=true;for(let xx=Math.min(x,x0);xx<=Math.max(x,x0);xx++)if(solid(xx,y0)||solid(xx,y0-1)){ok=false;break}if(!ok)continue}   // the jump to the wall must be clear
   for(const d of[-1,1]){if(!(solid(x0+d,y0)||solid(x0+d,y0-1)))continue;for(let k=0;k<40;k++){const yy=y0-k;if(!empty(x0,yy)||!empty(x0,yy-1))break;if(!solid(x0+d,yy)&&!solid(x0+d,yy-1))break;
    const kk=x0+','+yy+'g';if(seen.has(kk))continue;seen.add(kk);jumpsFrom(x0,yy);fallFrom(x0-d,yy,-d)}}}
  // grapple: haul to any anchor in reach with a clear line, then jump or fall from there
  if(grapple)for(const [ax,ay] of anchors){const dx=ax-x,dy=ay-y;if(dx*dx+dy*dy>9.4*9.4||dy>3)continue;if(!clear(x,y-1,ax,ay))continue;
   const k=ax+','+(ay+1)+'g';if(seen.has(k))continue;seen.add(k);
   for(let yy=ay+1;yy>=ay-1;yy--)if(empty(ax,yy)&&empty(ax,yy-1)){jumpsFrom(ax,yy);for(const d of[-1,1])fallFrom(ax+d,yy,d);if(dash)for(const d of[-1,1])for(let kk=1;kk<=7;kk++){const xx=ax+d*kk;if(solid(xx,yy)||solid(xx,yy-1))break;fallFrom(xx,yy,d)}break}}
 }
 const pts=[...seen].filter(k=>!k.endsWith('g'));
 // REACH_ROOM=id prints that room's map with reachable tiles marked '*' (for the last stage run)
 if(process.env.REACH_ROOM&&a.shield){const r=ROOMS[process.env.REACH_ROOM];for(let y=0;y<r.h;y++){let row='';for(let x=0;x<r.w;x++){const k=(r.ox+x)+','+(r.oy+y);row+=seen.has(k)?'*':seen.has(k+'g')?'@':r.t[y][x]}console.log(String(y).padStart(2),row)}}
 const rooms={};for(const k of pts){const [x,y]=k.split(',').map(Number);const r=roomAt(x,y);if(r)rooms[r.id]=(rooms[r.id]||0)+1}
 const reachPt=(px,py)=>{const tx=Math.floor(px/16),ty=Math.floor(py/16)-1;for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++)if(seen.has((tx+dx)+','+(ty+dy)))return true;return false};
 const items=[];for(const r of RL)for(const it of r.itemList){let ok=false;for(let dy=0;dy<4;dy++)if(reachPt(it.x,it.y+dy*16))ok=true;items.push(it.id+':'+ok)}
 const shr=RL.filter(r=>r.shrine).map(r=>r.id+':'+reachPt(r.shrine.x,r.shrine.y));
 const npc=RL.flatMap(r=>r.npcList.map(n=>n.id+':'+reachPt(n.x,n.y)));
 const boss=RL.filter(r=>r.boss).map(r=>r.boss+':'+reachPt(r.bossPos.x,r.bossPos.y));
 return {rooms:Object.keys(rooms).join(' '),items:items.join(' '),shr:shr.join(' '),npc:npc.join(' '),boss:boss.join(' ')};
}
const STAGES=[['NONE',{}],['DJ',{dj:1}],['DJ+DASH',{dj:1,dash:1,hOpen:1}],['+GRAPPLE',{dj:1,dash:1,grapple:1,hOpen:1}],['+DIVE',{dj:1,dash:1,grapple:1,dive:1,hOpen:1}],
 ['+CLIMB',{dj:1,dash:1,grapple:1,dive:1,climb:1,hOpen:1}],['+SHIELD (all)',{dj:1,dash:1,grapple:1,dive:1,climb:1,shield:1,hOpen:1}]];
let full;for(const [n,a] of STAGES){const r=run(a);console.log(n,r);full=r}
// With every ability, the whole map must be reachable: every room, item, sigil, shrine, villager and boss.
const bad=[],reached=new Set(full.rooms.split(' '));for(const r of RL)if(!reached.has(r.id))bad.push('room '+r.id);
for(const k of ['items','shr','npc','boss'])for(const x of full[k].split(' '))if(x&&x.endsWith(':false'))bad.push(k+' '+x);
if(bad.length){console.log('FAIL, unreachable with every ability:',bad.join(', '));process.exit(1)}
