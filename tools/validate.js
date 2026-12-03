const fs=require('fs');const src=fs.readFileSync(__dirname+'/../game/src/10_world.js','utf8');
const TILE=16;const G={save:{bosses:{}}};const EXTRA_LORE={};
eval(src+';globalThis.R=ROOM_DEFS;globalThis.init=initRooms;globalThis.RL=ROOM_LIST;globalThis.raw=rawTile;globalThis.roomAt=roomAt');
let bad=0;
for(const d of R){const w=d.map[0].length;d.map.forEach((row,i)=>{if(row.length!==w){console.log(d.id,'row',i,'len',row.length,'expected',w);bad++}});}
init();
// overlap check
for(const a of RL)for(const b of RL)if(a!==b&&a.ox<b.ox+b.w&&a.ox+a.w>b.ox&&a.oy<b.oy+b.h&&a.oy+a.h>b.oy){console.log('OVERLAP',a.id,b.id);bad++}
// edge mismatch: open edge cell whose neighbor is in another room and solid, or vice versa
const open=c=>c!=='#';
for(const r of RL){
  const edges=[];
  for(let y=0;y<r.h;y++){edges.push([r.ox,r.oy+y,-1,0]);edges.push([r.ox+r.w-1,r.oy+y,1,0]);}
  for(let x=0;x<r.w;x++){edges.push([r.ox+x,r.oy,0,-1]);edges.push([r.ox+x,r.oy+r.h-1,0,1]);}
  for(const [x,y,dx,dy] of edges){const c=r.t[y-r.oy][x-r.ox];const nr=roomAt(x+dx,y+dy);
    if(!nr)continue;const nc=nr.t[y+dy-nr.oy][x+dx-nr.ox];
    const o1=c!=='#'&&c!=='^',o2=nc!=='#'&&nc!=='^';
    if(o1&&!o2&&c!=='-'&&!(c==='.'&&false))console.log('half-open',r.id,'->',nr.id,'at',x,y,JSON.stringify(c),JSON.stringify(nc));
  }
}
console.log('rooms',RL.length,'bad',bad);
process.exit(bad?1:0);
