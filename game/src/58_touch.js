// ================= TOUCH CONTROLS (phones and tablets; the Android build) =================
// They appear the first time the screen is touched. Left thumb: a d-pad (it also drops through platforms and, pushed
// up, talks and reads). Right thumb: Jump and Attack big, Roll, Heavy, Block, Skill and Heal around them, Bow and
// Grapple once you have them, and a context button (Talk, Rest, Read, Lower) when there is something to do.
// Map and Pause sit top right. In menus, cutscenes and on the title a tap works like a mouse click, and a Back
// button appears top left (the Android back button does the same).
const TOUCH={on:false,act:{},pad:null,menu:{}};   // menu: fingers down on a menu screen, for dragging and pinching the map
// on narrow screens (4:3 tablets) the cluster shrinks so it never covers more than the right-hand side
const touchScale=()=>clamp(UW/960,.74,1);
function touchButtons(){const s=G.save||{},B=[],k=touchScale(),b=(a,dx,dy,r,l)=>B.push({a,x:UW-dx*k,y:UH-dy*k,r:r*k,l});
 b('jump',80,90,46,'JUMP');b('attack',190,78,42,'ATK');b('dodge',110,200,34,'ROLL');b('heavy',285,100,32,'HVY');
 b('block',215,185,30,'BLOCK');b('skill',42,210,26,'SKILL');b('heal',290,190,28,'HEAL');
 if(s.hasBow)b('bow',200,270,22,'BOW');if(s.hasGrapple)b('grapple',130,290,22,'HOOK');
 const ctxL=G.boss&&G.boss.lowerOK?'LOWER':G.near?(G.near.kind==='shrine'?'REST':G.near.kind==='npc'?'TALK':'READ'):null;if(ctxL)b('interact',50,300,28,ctxL);
 (s.artSlots||[]).forEach((id,i)=>{if(id&&ART_BY[id])B.push({a:'art',slot:i,art:id,x:TPAD.x+[-58,0,58][i]*k,y:UH-[262,286,262][i]*k,r:22*k,l:ART_BY[id].short})});   /* the three Ember Arts, above the d-pad */
 B.push({a:'map',x:UW-120,y:34,r:22,l:'MAP'},{a:'pause',x:UW-50,y:34,r:22,l:'II'});return B}
const TPAD={get x(){return 40+100*touchScale()},get r(){return 78*touchScale()},get y(){return UH-150*touchScale()}};
function touchMenuMode(){return G.state!=='play'||!!G.ui||!!G.cine||!G.player||G.player.dead}
// rebuild Input.touch from every finger still down
function touchApply(){const T={};for(const id in TOUCH.act){const c=TOUCH.act[id];if(c.a)T[c.a]=true;else if(c.pad){const dx=c.x-TPAD.x,dy=c.y-TPAD.y;
  if(dx<-20)T.left=true;if(dx>20)T.right=true;if(dy<-34)T.up=true;if(dy>34)T.down=true}}Input.touch=T}
function touchStart(e){e.preventDefault();Snd.init();TOUCH.on=true;const pad=Input.padConnected;if(!pad){Input.usedTouch=true;Input.usedPad=false}
 for(const t of e.changedTouches){const[x,y]=toUI(t);
  if(touchMenuMode()||pad){if(!touchMenuMode())continue;   // with a controller, the screen only works as a pointer in menus
   Input.mouse.x=x;Input.mouse.y=y;Input.mouseActive=true;Input.mouse.moved=true;
   if(x<70&&y<70&&G.ui){Input.taps.Escape=true;continue}   // the Back button
   Input.mouse.click=true;TOUCH.menu[t.identifier]=[x,y];continue}
  let hitB=null;for(const b of touchButtons())if(Math.hypot(x-b.x,y-b.y)<b.r*1.2){hitB=b;break}
  if(hitB){TOUCH.act[t.identifier]={a:hitB.a,x,y};Input.touchTap[hitB.a]=true;if(hitB.a==='art')Input.artSlot=hitB.slot}
  else if(x<UW*.42&&y>UH*.3)TOUCH.act[t.identifier]={pad:true,x,y}}
 touchApply()}
function touchMove(e){e.preventDefault();const F=TOUCH.menu,ids=Object.keys(F),M=Input.mouse,two=ids.length===2?ids.map(i=>F[i].slice()):null;
 for(const t of e.changedTouches){const c=TOUCH.act[t.identifier];const[x,y]=toUI(t);if(c){c.x=x;c.y=y;continue}if(!touchMenuMode())continue;
  const f=F[t.identifier];if(f){if(ids.length===1){M.dx+=x-f[0];M.dy+=y-f[1]}f[0]=x;f[1]=y}
  if(!two){M.x=x;M.y=y;M.moved=true}}
 if(two){const a=F[ids[0]],b=F[ids[1]],d0=Math.hypot(two[0][0]-two[1][0],two[0][1]-two[1][1]),mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;   // two fingers: pinch to zoom, move together to pan
  if(d0>8)M.pinch*=Math.hypot(a[0]-b[0],a[1]-b[1])/d0;M.dx+=mx-(two[0][0]+two[1][0])/2;M.dy+=my-(two[0][1]+two[1][1])/2;M.px=mx;M.py=my}
 touchApply()}
function touchEnd(e){e.preventDefault();for(const t of e.changedTouches){delete TOUCH.act[t.identifier];delete TOUCH.menu[t.identifier]}touchApply()}
for(const [ev,f] of [['touchstart',touchStart],['touchmove',touchMove],['touchend',touchEnd],['touchcancel',touchEnd]])cv.addEventListener(ev,f,{passive:false});
// the Android shell calls these (android/app/src/main/java/.../MainActivity.java)
// A controller read natively by the app (a WebView does not reliably expose gamepads): a standard-layout pad that
// Input.poll merges with any the browser reports. While one is connected the touch controls stay hidden.
window.__androidPad=(b,a,name)=>{Input.vpad={id:name||'Android controller',index:90,connected:true,mapping:'standard',buttons:b.map(v=>({pressed:!!v,value:v?1:0})),axes:a}};
window.__androidPadConnected=(on,name)=>{Input.nativePad=!!on;if(on){Input.usedPad=true;Input.usedTouch=false;TOUCH.act={};touchApply()}else{Input.vpad=null;Input.usedPad=false}};
window.__androidBack=()=>{Input.taps.Escape=true};
window.__androidPause=()=>{try{if(Snd.ac)Snd.ac.suspend()}catch(e){}TOUCH.act={};TOUCH.menu={};touchApply();if(G.state==='play'&&!G.ui&&!G.cine&&G.player&&!G.player.dead)openUI(PauseMenu())};
window.__androidResume=()=>{try{if(Snd.ac)Snd.ac.resume()}catch(e){}};
function drawTouch(){if(!TOUCH.on||Input.padConnected)return;   // hidden while a controller is connected
ctx.save();uiT();
 const ring=(x,y,r,on)=>{ctx.fillStyle=on?'rgba(255,190,110,.32)':'rgba(10,6,8,.34)';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.lineWidth=2;ctx.strokeStyle=on?'rgba(255,224,170,.8)':'rgba(232,200,150,.45)';ctx.stroke()};
 if(touchMenuMode()){if(G.ui){ring(34,34,22,false);ctx.restore();txt('BACK',34,34,{align:'center',base:'middle',size:12,c:'#e8dcc8'});return}ctx.restore();return}
 // d-pad
 const px=TPAD.x,py=TPAD.y,pc=Object.values(TOUCH.act).find(c=>c.pad);ring(px,py,TPAD.r,false);
 ctx.fillStyle='rgba(232,200,150,.55)';for(const [dx,dy,a] of [[-1,0,'left'],[1,0,'right'],[0,-1,'up'],[0,1,'down']]){const on=Input.touch[a];ctx.fillStyle=on?'rgba(255,224,170,.9)':'rgba(232,200,150,.5)';
  ctx.beginPath();const cx=px+dx*TPAD.r*.68,cy=py+dy*TPAD.r*.68;ctx.moveTo(cx+dx*10,cy+dy*10);ctx.lineTo(cx-dy*10-dx*4,cy+dx*10-dy*4);ctx.lineTo(cx+dy*10-dx*4,cy-dx*10-dy*4);ctx.fill()}
 if(pc){const dx=pc.x-px,dy=pc.y-py,d=Math.hypot(dx,dy),m=Math.min(1,46/(d||1));ring(px+dx*m,py+dy*m,22,true)}
 const B=touchButtons();for(const b of B)ring(b.x,b.y,b.r,!!Input.touch[b.a]);ctx.restore();
 for(const b of B){if(b.art){const p=G.player,cd=p&&p.artCD?Math.max(0,p.artCD[b.art]||0):0;if(cd>0){ctx.save();uiT();ctx.fillStyle='rgba(0,0,0,.5)';ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.arc(b.x,b.y,b.r,-Math.PI/2,-Math.PI/2+cd/ART_BY[b.art].cd*Math.PI*2);ctx.fill();ctx.restore()}}
  txt(b.l,b.x,b.y,{align:'center',base:'middle',size:b.r>36?18:b.r>24?15:b.art?10:12,c:Input.touch[b.a]?'#fff4e0':'#e8dcc8',w:b.r>36?700:400})}}
// how {action} prompts look with touch: the d-pad, or the button's own label
function touchGlyphW(a,H){if(['left','right','up','down'].includes(a))return H;const b=a==='art'?null:touchButtons().find(x=>x.a===a);return Math.max(H,textW(b?b.l:a==='art'?'ART':a.toUpperCase(),12)+12)}
function touchGlyph(a,x,cy,H){ctx.save();uiT();
 if(['left','right','up','down'].includes(a)){ctx.fillStyle='#1a1418';ctx.fillRect(x+H*.35,cy-H*.45,H*.3,H*.9);ctx.fillRect(x+H*.05,cy-H*.15,H*.9,H*.3);ctx.fillStyle='#e8dcc8';
  if(a==='left')ctx.fillRect(x+H*.05,cy-H*.15,H*.3,H*.3);if(a==='right')ctx.fillRect(x+H*.65,cy-H*.15,H*.3,H*.3);if(a==='up')ctx.fillRect(x+H*.35,cy-H*.45,H*.3,H*.3);if(a==='down')ctx.fillRect(x+H*.35,cy+H*.15,H*.3,H*.3);ctx.restore();return H}
 const b=a==='art'?null:touchButtons().find(q=>q.a===a),l=b?b.l:({interact:'TALK',grapple:'HOOK',bow:'BOW',art:'ART'}[a]||a.toUpperCase()),w=Math.max(H,textW(l,12)+12);
 ctx.fillStyle='#0a0608';ctx.beginPath();ctx.roundRect(x,cy-H/2,w,H,H/2);ctx.fill();ctx.fillStyle='#d8ccb8';ctx.beginPath();ctx.roundRect(x+2,cy-H/2+2,w-4,H-4,H/2-2);ctx.fill();ctx.restore();
 txt(l,x+w/2,cy,{align:'center',base:'middle',size:12,c:'#120a0e',sh:false});return w}
