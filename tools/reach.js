const fs=require('fs');const src=fs.readFileSync(__dirname+'/../game/src/10_world.js','utf8');
const TILE=16;const G={save:{bosses:{}}};const EXTRA_LORE={};
const story=fs.readFileSync(__dirname+'/../game/src/50_story.js','utf8');const XI=story.match(/const EXTRA_ITEMS=(\{[\s\S]*?\});/);
eval((XI?'const EXTRA_ITEMS='+XI[1]+';':'')+src+';globalThis.init=initRooms;globalThis.RL=ROOM_LIST;globalThis.raw=rawTile;globalThis.roomAt=roomAt;globalThis.ROOMS=ROOMS');
init();
function run(dj,dash,hOpen){
 const solid=(x,y)=>{const c=raw(x,y);return c==='#'||c==='H'&&!hOpen||c==='V'&&!dash};
 const ground=(x,y)=>{const c=raw(x,y);return c==='#'||c==='-'||c==='V'||(c==='H'&&!hOpen)};
 const empty=(x,y)=>!solid(x,y)&&raw(x,y)!=='^';
 const stand=(x,y)=>empty(x,y)&&empty(x,y-1)&&ground(x,y+1)&&roomAt(x,y);
 const s=ROOMS.crypt.start;const st=[Math.floor(s.x/16),Math.floor(s.y/16)-1];
 const seen=new Set([st.join()]);const q=[st];
 const H=dj?6:3,RX=dj?6:4;
 const colClear=(x,y0,y1)=>{for(let y=Math.min(y0,y1);y<=Math.max(y0,y1);y++)if(solid(x,y)||solid(x,y-1))return false;return true};
 while(q.length){const [x,y]=q.shift();const push=(a,b)=>{const k=a+','+b;if(!seen.has(k)&&stand(a,b)){seen.add(k);q.push([a,b])}};
  for(const d of[-1,1]){ if(stand(x+d,y))push(x+d,y);
   // walk off/fall
   if(empty(x+d,y)&&empty(x+d,y-1)&&!ground(x+d,y+1)){for(const drift of [0,d,2*d]){let yy=y;const xx=x+d+drift;if(!empty(xx,y)||!empty(xx,y-1))continue;while(yy<y+60&&!ground(xx,yy+1)&&empty(xx,yy+1))yy++;push(xx,yy)}}
   // dash across (horizontal 7 tiles) through veils
   if(dash){for(let k=1;k<=7;k++){const xx=x+d*k;if(solid(xx,y)||solid(xx,y-1))break;push(xx,y)}}
  }
  // drop through one-way
  if(raw(x,y+1)==='-'){let yy=y+1;while(yy<y+60&&!ground(x,yy+1))yy++;push(x,yy)}
  // jumps
  for(let dy=-H;dy<=0;dy++)for(let dx=-RX;dx<=RX;dx++){const x2=x+dx,y2=y+dy;if(!stand(x2,y2))continue;
    if(!colClear(x,y,y2-0))continue; // rise in own column
    // horizontal path at top height
    let ok=true;const top=y2;for(let xx=Math.min(x,x2);xx<=Math.max(x,x2);xx++)if(solid(xx,top)||solid(xx,top-1)){ok=false;break}
    if(ok)push(x2,y2)}
 }
 const rooms={};for(const k of seen){const [x,y]=k.split(',').map(Number);const r=roomAt(x,y);rooms[r.id]=(rooms[r.id]||0)+1}
 // check items/bosses
 const reachPt=(px,py)=>{const tx=Math.floor(px/16),ty=Math.floor(py/16)-1;for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++)if(seen.has((tx+dx)+','+(ty+dy)))return true;return false};
 const items=[];for(const r of RL)for(const it of r.itemList){let ok=false;for(let dy=0;dy<4;dy++)if(reachPt(it.x,it.y+dy*16))ok=true;items.push(it.id+':'+ok)}
 const shr=RL.filter(r=>r.shrine).map(r=>r.id+':'+reachPt(r.shrine.x,r.shrine.y));
 const npc=RL.flatMap(r=>r.npcList.map(n=>n.id+':'+reachPt(n.x,n.y)));
 return {rooms:Object.keys(rooms).join(' '),items:items.join(' '),shr:shr.join(' '),npc:npc.join(' ')};
}
console.log('NONE',run(false,false,false));
console.log('DJ',run(true,false,false));
const full=run(true,true,true);console.log('DJ+DASH',full);
// With every ability, the whole map must be reachable: every room, item, sigil, shrine and villager.
const bad=[],reached=new Set(full.rooms.split(' '));for(const r of RL)if(!reached.has(r.id))bad.push('room '+r.id);
for(const k of ['items','shr','npc'])for(const x of full[k].split(' '))if(x.endsWith(':false'))bad.push(k+' '+x);
if(bad.length){console.log('FAIL, unreachable with every ability:',bad.join(', '));process.exit(1)}
