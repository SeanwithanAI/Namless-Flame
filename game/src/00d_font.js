// ================= PIXEL FONT (5x7, descenders) =================
const GLYPHS={
A:'.###.|#...#|#...#|#####|#...#|#...#|#...#',B:'####.|#...#|#...#|####.|#...#|#...#|####.',C:'.###.|#...#|#....|#....|#....|#...#|.###.',
D:'####.|#...#|#...#|#...#|#...#|#...#|####.',E:'#####|#....|#....|####.|#....|#....|#####',F:'#####|#....|#....|####.|#....|#....|#....',
G:'.###.|#...#|#....|#.###|#...#|#...#|.####',H:'#...#|#...#|#...#|#####|#...#|#...#|#...#',I:'###|.#.|.#.|.#.|.#.|.#.|###',
J:'..###|...#.|...#.|...#.|#..#.|#..#.|.##..',K:'#...#|#..#.|#.#..|##...|#.#..|#..#.|#...#',L:'#....|#....|#....|#....|#....|#....|#####',
M:'#...#|##.##|#.#.#|#.#.#|#...#|#...#|#...#',N:'#...#|##..#|#.#.#|#..##|#...#|#...#|#...#',O:'.###.|#...#|#...#|#...#|#...#|#...#|.###.',
P:'####.|#...#|#...#|####.|#....|#....|#....',Q:'.###.|#...#|#...#|#...#|#.#.#|#..#.|.##.#',R:'####.|#...#|#...#|####.|#.#..|#..#.|#...#',
S:'.####|#....|#....|.###.|....#|....#|####.',T:'#####|..#..|..#..|..#..|..#..|..#..|..#..',U:'#...#|#...#|#...#|#...#|#...#|#...#|.###.',
V:'#...#|#...#|#...#|#...#|#...#|.#.#.|..#..',W:'#...#|#...#|#...#|#.#.#|#.#.#|##.##|#...#',X:'#...#|#...#|.#.#.|..#..|.#.#.|#...#|#...#',
Y:'#...#|#...#|.#.#.|..#..|..#..|..#..|..#..',Z:'#####|....#|...#.|..#..|.#...|#....|#####',
a:'....|....|.###.|....#|.####|#...#|.####',b:'#....|#....|####.|#...#|#...#|#...#|####.',c:'....|....|.###.|#....|#....|#....|.###.',
d:'....#|....#|.####|#...#|#...#|#...#|.####',e:'....|....|.###.|#...#|#####|#....|.###.',f:'..##|.#..|###.|.#..|.#..|.#..|.#..',
g:'.....|.....|.####|#...#|#...#|.####|....#|.###.',h:'#....|#....|####.|#...#|#...#|#...#|#...#',i:'.#.|...|##.|.#.|.#.|.#.|###',
j:'...#|....|..##|...#|...#|...#|...#|#..#|.##.',k:'#...|#...|#..#|#.#.|##..|#.#.|#..#',l:'##.|.#.|.#.|.#.|.#.|.#.|###',
m:'.....|.....|##.#.|#.#.#|#.#.#|#.#.#|#...#',n:'.....|.....|####.|#...#|#...#|#...#|#...#',o:'.....|.....|.###.|#...#|#...#|#...#|.###.',
p:'.....|.....|####.|#...#|#...#|####.|#....|#....',q:'.....|.....|.####|#...#|#...#|.####|....#|....#',r:'....|....|#.##|##..|#...|#...|#...',
s:'.....|.....|.####|#....|.###.|....#|####.',t:'.#..|.#..|###.|.#..|.#..|.#..|..##',u:'.....|.....|#...#|#...#|#...#|#..##|.##.#',
v:'.....|.....|#...#|#...#|#...#|.#.#.|..#..',w:'.....|.....|#...#|#...#|#.#.#|#.#.#|.#.#.',x:'.....|.....|#...#|.#.#.|..#..|.#.#.|#...#',
y:'.....|.....|#...#|#...#|#...#|.####|....#|.###.',z:'.....|.....|#####|...#.|..#..|.#...|#####',
'0':'.###.|#...#|#..##|#.#.#|##..#|#...#|.###.','1':'.#.|##.|.#.|.#.|.#.|.#.|###','2':'.###.|#...#|....#|...#.|..#..|.#...|#####',
'3':'####.|....#|....#|.###.|....#|....#|####.','4':'...#.|..##.|.#.#.|#..#.|#####|...#.|...#.','5':'#####|#....|####.|....#|....#|#...#|.###.',
'6':'.###.|#....|#....|####.|#...#|#...#|.###.','7':'#####|....#|...#.|..#..|.#...|.#...|.#...','8':'.###.|#...#|#...#|.###.|#...#|#...#|.###.',
'9':'.###.|#...#|#...#|.####|....#|....#|.###.',
'.':'.|.|.|.|.|.|#',',':'..|..|..|..|..|.#|.#|#.',':':'.|.|#|.|.|#|.',';':'..|..|.#|..|..|.#|.#|#.','!':'#|#|#|#|#|.|#',
'?':'.###.|#...#|....#|...#.|..#..|.....|..#..',"'":'#|#|.|.|.|.|.','"':'#.#|#.#|...|...|...|...|...','-':'...|...|...|###|...|...|...',
'+':'...|...|.#.|###|.#.|...|...','/':'....#|...#.|...#.|..#..|.#...|.#...|#....','(':'.#|#.|#.|#.|#.|#.|.#',')':'#.|.#|.#|.#|.#|.#|#.',
'[':'##|#.|#.|#.|#.|#.|##',']':'##|.#|.#|.#|.#|.#|##','%':'##..#|##.#.|...#.|..#..|.#...|.#.##|#..##','&':'.##..|#..#.|#.#..|.#...|#.#.#|#..#.|.##.#',
'*':'...|#.#|.#.|#.#|...|...|...','=':'...|...|###|...|###|...|...','<':'...|..#|.#.|#..|.#.|..#|...','>':'...|#..|.#.|..#|.#.|#..|...',
'_':'.....|.....|.....|.....|.....|.....|#####','#':'.....|.#.#.|#####|.#.#.|#####|.#.#.|.....','—':'.....|.....|.....|#####|.....|.....|.....',
'·':'.|.|.|#|.|.|.','◆':'.....|..#..|.###.|#####|.###.|..#..|.....','▼':'.....|.....|#####|.###.|..#..|.....|.....','▲':'.....|.....|..#..|.###.|#####|.....|.....',
'▸':'...|#..|##.|###|##.|#..|...','◀':'...|..#|.##|###|.##|..#|...','▶':'...|#..|##.|###|##.|#..|...','☠':'.....|.###.|#.#.#|#####|.###.|.#.#.|.....','✕':'.....|#...#|.#.#.|..#..|.#.#.|#...#|.....',
'←':'.....|..#..|.#...|#####|.#...|..#..|.....','→':'.....|..#..|...#.|#####|...#.|..#..|.....','↑':'..#..|.###.|#.#.#|..#..|..#..|..#..|.....','↓':'.....|..#..|..#..|..#..|#.#.#|.###.|..#..',
'é':'...#.|..#..|.###.|#...#|#####|#....|.###.','✓':'.....|....#|...#.|#.#..|.#...|.....|.....','♪':'..##.|..#.#|..#..|..#..|###..|###..|.....',
'■':'.....|#####|#####|#####|#####|#####|.....','□':'.....|#####|#...#|#...#|#...#|#####|.....','○':'.....|.###.|#...#|#...#|#...#|.###.|.....',
'△':'.....|..#..|.#.#.|.#.#.|#...#|#####|.....','−':'...|...|...|###|...|...|...','×':'...|...|#.#|.#.|#.#|...|...',
'…':'.....|.....|.....|.....|.....|.....|#.#.#','✦':'..#..|..#..|.###.|#####|.###.|..#..|..#..'};
const FG={};
for(const k in GLYPHS){const rows=GLYPHS[k].split('|');const w=Math.max(...rows.map(r=>r.length));FG[k]={rows,w}}
FG[' ']={rows:[],w:3};
const GC={};
function glyphCanvas(ch,col){const key=ch+'|'+col;let c=GC[key];if(c)return c;const g=FG[ch]||FG['?'];c=document.createElement('canvas');c.width=Math.max(1,g.w);c.height=9;const x=c.getContext('2d');x.fillStyle=col;
 g.rows.forEach((r,y)=>{for(let i=0;i<r.length;i++)if(r[i]==='#')x.fillRect(i,y,1,1)});GC[key]=c;return c}
function fpx(size){return size<=22?2:size<=30?3:size<=42?4:size<=60?6:9}
function textW(s,size){const p=typeof size==='number'&&size<10?size:fpx(size||16);let w=0;for(const ch of s){const g=FG[ch]||FG['?'];w+=(g.w+1)*p}return Math.max(0,w-p)}
function txt(s,x,y,o={}){s=String(s);if(!s)return;const p=o.px||fpx(o.size||16),bold=(o.w||400)>=600&&p>=3;
 ctx.save();uiT();ctx.imageSmoothingEnabled=false;ctx.globalAlpha=o.a??1;let w=textW(s,p)+(bold?Math.round(p/3):0);
 let x0=Math.round(o.align==='center'?x-w/2:o.align==='right'?x-w:x);let top=Math.round(o.base==='middle'?y-3.5*p:o.base==='top'?y:y-7*p);
 const col=o.c||'#eadfcf',pass=[];if(o.sh!==false)pass.push([o.shc||'rgba(0,0,0,.85)',Math.max(1,p/2),Math.max(1,p/2)]);pass.push([col,0,0]);
 for(const [c,dx,dy] of pass){let cx=x0;for(const ch of s){const g=FG[ch]||FG['?'];if(g.rows.length){const gc=glyphCanvas(FG[ch]?ch:'?',c);ctx.drawImage(gc,cx+dx,top+dy,gc.width*p,9*p);if(bold)ctx.drawImage(gc,cx+dx+Math.round(p/3),top+dy,gc.width*p,9*p)}cx+=(g.w+1)*p}}
 ctx.restore();return w}
function wrapText(s,maxW,size){const out=[];for(const para of String(s).split('\n')){let line='';for(const word of para.split(' ')){const t=line?line+' '+word:word;if(textW(t,size)>maxW&&line){out.push(line);line=word}else line=t}out.push(line)}return out}
function panel(x,y,w,h,a=.9){ctx.save();uiT();ctx.fillStyle=`rgba(10,7,10,${a})`;ctx.fillRect(x,y,w,h);
 ctx.strokeStyle='rgba(200,150,100,.55)';ctx.lineWidth=2;ctx.strokeRect(x+1,y+1,w-2,h-2);ctx.strokeStyle='rgba(120,70,40,.5)';ctx.strokeRect(x+6,y+6,w-12,h-12);
 ctx.fillStyle='#c98a4a';for(const [cx,cy] of [[x,y],[x+w,y],[x,y+h],[x+w,y+h]])ctx.fillRect(cx-4,cy-4,8,8);ctx.restore()}
function uiRect(x,y,w,h,c){ctx.save();uiT();ctx.fillStyle=c;ctx.fillRect(x,y,w,h);ctx.restore()}

// ---------- Button glyphs (keyboard, Xbox, PlayStation, Nintendo) and rich text with {action} tokens ----------
const PS_FACE=[['✕','#7a9ae8'],['○','#e8707a'],['□','#e890c8'],['△','#6ad0a8']],XB_FACE=[['A','#6ab04a'],['B','#d84a3a'],['X','#4a8ae0'],['Y','#e8c04a']],NIN_FACE=[['B','#c8c0b8'],['A','#c8c0b8'],['Y','#c8c0b8'],['X','#c8c0b8']];
function glyphW(a,h){const H=h||22;if(Input.usedTouch&&!Input.usedPad)return touchGlyphW(a,H);if(Input.usedPad){const i=SET.pad[a];if(['left','right','up','down'].includes(a))return H;if(i>=4&&i<=9)return H*1.7;return H}
 const c=(SET.keys[a]||[])[0]||(SET.keys[a]||[])[1];if(!c)return H;if(c.startsWith('Mouse'))return H*.8;return Math.max(H,textW(keyLabel(c),16)+12)}
function drawGlyph(a,x,y,h){const H=h||22;if(Input.usedTouch&&!Input.usedPad)return touchGlyph(a,x,y,H);ctx.save();uiT();const cy=y;
 if(Input.usedPad){const i=SET.pad[a],pt=Input.padType||'xbox';
  if(['left','right','up','down'].includes(a)){ctx.fillStyle='#1a1418';ctx.fillRect(x+H*.35,cy-H*.45,H*.3,H*.9);ctx.fillRect(x+H*.05,cy-H*.15,H*.9,H*.3);ctx.fillStyle='#e8dcc8';
   if(a==='left')ctx.fillRect(x+H*.05,cy-H*.15,H*.3,H*.3);if(a==='right')ctx.fillRect(x+H*.65,cy-H*.15,H*.3,H*.3);if(a==='up')ctx.fillRect(x+H*.35,cy-H*.45,H*.3,H*.3);if(a==='down')ctx.fillRect(x+H*.35,cy+H*.15,H*.3,H*.3);ctx.restore();return H}
  if(i>=0&&i<=3){const F=pt==='ps'?PS_FACE:pt==='nin'?NIN_FACE:XB_FACE;const [l,c]=F[i];ctx.fillStyle='#0a0608';ctx.beginPath();ctx.arc(x+H/2,cy,H/2,0,7);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.arc(x+H/2,cy,H/2-2,0,7);ctx.fill();ctx.restore();
   if(pt==='ps'){ctx.save();uiT();ctx.strokeStyle='#120a0e';ctx.lineWidth=2;const r=H*.2,X=x+H/2;ctx.beginPath();if(i===0){ctx.moveTo(X-r,cy-r);ctx.lineTo(X+r,cy+r);ctx.moveTo(X+r,cy-r);ctx.lineTo(X-r,cy+r)}else if(i===1){ctx.arc(X,cy,r,0,7)}else if(i===2){ctx.rect(X-r,cy-r,r*2,r*2)}else{ctx.moveTo(X,cy-r);ctx.lineTo(X+r,cy+r*.8);ctx.lineTo(X-r,cy+r*.8);ctx.closePath()}ctx.stroke();ctx.restore()}
   else txt(l,x+H/2,cy,{align:'center',base:'middle',c:'#120a0e',sh:false});return H}
  const lab=pt==='ps'?['','','','','L1','R1','L2','R2','Share','Options','L3','R3','↑','↓','←','→']:pt==='nin'?['','','','','L','R','ZL','ZR','−','+','LS','RS','↑','↓','←','→']:pt==='steam'?['','','','','L1','R1','L2','R2','View','Menu','L3','R3','↑','↓','←','→']:['','','','','LB','RB','LT','RT','View','Menu','LS','RS','↑','↓','←','→'];
  const t=lab[i]||padLabel(i),w=i>=4&&i<=9?H*1.7:H;ctx.fillStyle='#0a0608';ctx.beginPath();ctx.roundRect(x,cy-H/2,w,H,i===6||i===7?[H/2,H/2,3,3]:H/2);ctx.fill();ctx.fillStyle='#d8ccb8';ctx.beginPath();ctx.roundRect(x+2,cy-H/2+2,w-4,H-4,i===6||i===7?[H/2,H/2,2,2]:H/2-2);ctx.fill();ctx.restore();
  txt(t,x+w/2,cy,{align:'center',base:'middle',c:'#120a0e',sh:false});return w}
 const c=(SET.keys[a]||[])[0]||(SET.keys[a]||[])[1];
 if(c&&c.startsWith('Mouse')){const w=H*.8;ctx.fillStyle='#0a0608';ctx.beginPath();ctx.roundRect(x,cy-H/2,w,H,w/2);ctx.fill();ctx.fillStyle='#d8ccb8';ctx.beginPath();ctx.roundRect(x+2,cy-H/2+2,w-4,H-4,w/2-2);ctx.fill();
  ctx.fillStyle='#e8a860';const L=c==='Mouse0';if(c==='Mouse1')ctx.fillRect(x+w/2-2,cy-H/2+4,4,H*.3);else ctx.fillRect(L?x+3:x+w/2,cy-H/2+3,w/2-3,H*.38);ctx.fillStyle='#120a0e';ctx.fillRect(x+w/2-1,cy-H/2+2,2,H*.42);ctx.restore();return w}
 const lab=keyLabel(c),w=Math.max(H,textW(lab,16)+12);ctx.fillStyle='#0a0608';ctx.beginPath();ctx.roundRect(x,cy-H/2,w,H,4);ctx.fill();ctx.fillStyle='#d8ccb8';ctx.beginPath();ctx.roundRect(x+2,cy-H/2+2,w-4,H-6,3);ctx.fill();
 ctx.fillStyle='#8a7e70';ctx.fillRect(x+2,cy+H/2-5,w-4,3);ctx.restore();txt(lab,x+w/2,cy-1.5,{align:'center',base:'middle',c:'#120a0e',sh:false});return w}
function richParts(s){const out=[];const re=/\{(\w+)\}/g;let i=0,m;while((m=re.exec(s))){if(m.index>i)out.push({t:s.slice(i,m.index)});out.push({a:m[1]});i=m.index+m[0].length}if(i<s.length)out.push({t:s.slice(i)});return out}
function richW(s,size){return richParts(s).reduce((w,p)=>w+(p.a?glyphW(p.a)+4:textW(p.t,size||16)),0)}
function richTxt(s,x,y,o={}){const parts=richParts(s),w=richW(s,o.size);let cx=o.align==='center'?x-w/2:o.align==='right'?x-w:x;
 for(const p of parts){if(p.a){ctx.save();ctx.globalAlpha=o.a??1;cx+=drawGlyph(p.a,cx,y-7)+4;ctx.restore()}else{txt(p.t,cx,y,Object.assign({},o,{align:'left'}));cx+=textW(p.t,o.size||16)}}return w}
