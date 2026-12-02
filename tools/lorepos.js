const fs=require('fs');const src=['10_world.js','50_story.js'].map(f=>fs.readFileSync(__dirname+'/../game/src/'+f,'utf8')).join('\n');
const TILE=16;const G={save:{bosses:{}}};
eval(src+';globalThis.init=initRooms;globalThis.RL=ROOM_LIST;');
init();let n=0;for(const r of RL){for(const l of r.loreList){n++;const near=[...r.npcList,...r.spawns,...r.itemList,...(r.shrine?[r.shrine]:[])].filter(o=>Math.abs(o.x-l.x)<24&&Math.abs(o.y-l.y)<20).map(o=>o.id||o.type||'shrine');console.log(r.id.padEnd(10),l.id.padEnd(16),'tile',(l.x/16|0)-r.ox,(l.y/16|0)-r.oy, near.length?'NEAR '+near.join(','):'')}}
const all=Object.keys(require('vm').runInNewContext('('+src.match(/const LORE=(\{[\s\S]*?\n\});/)[1]+')'));console.log('placed',n,'defined',all.length);
if(n!==all.length){console.log('FAIL: every lore text needs exactly one placement');process.exit(1)}
