// ================= CORE =================
const TILE=16,UH=540,DT=1/60;
let VW=356,VH=200,UW=960,RS=2;
const ZOOMS={close:200,medium:234,far:270};
const cv=document.getElementById('c');
let ctx=cv.getContext('2d');
const rand=(a,b)=>a+Math.random()*(b-a),irand=(a,b)=>Math.floor(rand(a,b+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,sign=v=>v<0?-1:v>0?1:0;
const approach=(v,t,d)=>v<t?Math.min(v+d,t):Math.max(v-d,t);
function hash2(x,y){let h=(x*374761393+y*668265263)|0;h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967295}
function ov(a,b){return a&&b&&a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y}
function R(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
function uiT(){const k=RS*VH/UH;ctx.setTransform(k,0,0,k,0,0)}
function vT(){ctx.setTransform(RS,0,0,RS,0,0)}
function wT(cx,cy){ctx.setTransform(RS,0,0,RS,-cx*RS,-cy*RS)}
const DESKTOP=typeof window.desktop==='object'&&window.desktop;

// ---------- Settings ----------
const SET_KEY='namelessflame_settings_v1';
// Keyboard and mouse (v0.6): everything sits under the left hand around WASD, the right hand stays on the mouse.
// The second key of each action is a keyboard-only alternative for the right hand (J K L U H I O).
const DEF_KEYS={art:['KeyX','Semicolon'],left:['KeyA','ArrowLeft'],right:['KeyD','ArrowRight'],up:['KeyW','ArrowUp'],down:['KeyS','ArrowDown'],jump:['Space','KeyZ'],attack:['Mouse0','KeyJ'],heavy:['Mouse2','KeyH'],
 block:['KeyQ','KeyU'],dodge:['ShiftLeft','KeyK'],skill:['KeyE','KeyL'],bow:['KeyC','KeyI'],heal:['KeyR','KeyO'],grapple:['KeyG','Mouse1'],interact:['KeyF','KeyN'],map:['Tab','KeyM'],pause:['Escape','KeyP']};
// The defaults before v0.6. A saved binding that still equals its old default moves to the new layout; changed ones are kept.
const OLD_KEYS={attack:['KeyJ','Mouse0'],heavy:['KeyH','KeyC'],block:['KeyU','Mouse2'],dodge:['KeyK','ShiftLeft'],skill:['KeyL','KeyV'],bow:['KeyI','KeyB'],heal:['KeyF','KeyR'],swap:['KeyQ','Tab'],grapple:['KeyG','KeyO'],interact:['KeyE',''],map:['KeyM','']};
const DEF_PAD={jump:0,dodge:1,attack:2,heavy:3,heal:4,art:5,block:6,skill:7,map:8,pause:9,interact:12,grapple:10,bow:11};
function defSettings(){return{border:0,mode:'windowed',win:'1600x900',aspect:'auto',zoom:'close',dmgNums:true,scaling:'smooth',rscale:'auto',fps:'vsync',bright:0,light:'full',parts:'high',shake:'full',flash:true,showFps:false,
 vol:{master:8,music:6,sfx:8},bgMute:true,textSpeed:'normal',tips:true,dmgTaken:100,foeSpeed:100,parryWide:false,keepAsh:false,keyLayout:2,keys:JSON.parse(JSON.stringify(DEF_KEYS)),pad:Object.assign({},DEF_PAD)}}
let SET=defSettings();
try{const o=JSON.parse(localStorage.getItem(SET_KEY)||localStorage.getItem('cinderwake_settings_v1')||'null');if(o){const D=defSettings();SET=Object.assign(defSettings(),o);SET.vol=Object.assign(D.vol,o.vol||{});SET.keys=Object.assign(D.keys,o.keys||{});SET.pad=Object.assign(D.pad,o.pad||{}); // fresh defaults, so actions added later get their bindings
 if(!o.keyLayout){for(const a in OLD_KEYS)if(JSON.stringify((o.keys||{})[a])===JSON.stringify(OLD_KEYS[a]))SET.keys[a]=DEF_KEYS[a].slice()}SET.keyLayout=2;
 if(o.pad&&o.pad.art===undefined&&SET.pad.bow===5)SET.pad.bow=11;   /* v0.9 put Ember Arts on RB; the bow moved to R3 */
 if(o.pad&&o.pad.heavy===undefined){if(SET.pad.swap===3)SET.pad.swap=11;if(Object.entries(SET.pad).some(([a,i])=>a!=='heavy'&&i===3))SET.pad.heavy=-1}}}catch(e){} // v0.5 added Heavy attack on Y; swap moved to R3
function saveSettings(){try{localStorage.setItem(SET_KEY,JSON.stringify(SET))}catch(e){}}

// ---------- Display ----------
let lc=null,lg=null,VIG=null;
// The game's version, shown on the title screen. Keep in step with desktop/package.json and android/app/build.gradle.
const VERSION='0.10.4';
// Phones and tablets: 'Auto' render quality stops at 4x, since their screens are dense and their GPUs share power with the rest
const MOBILE=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||(window.matchMedia&&matchMedia('(pointer: coarse)').matches);
function resize(){
 // Screen border (Options > Display): the game fits inside a margin of 1% per step on every side, for screens whose
 // edges are hidden (rounded corners, a bezel, a TV's overscan). Android also keeps its bars and cutout clear (MainActivity).
 const bm=1-2*clamp(SET.border||0,0,10)/100,iw=innerWidth*bm,ih=innerHeight*bm;
 let ar;if(SET.aspect==='auto')ar=iw/Math.max(1,ih);else ar={'16:9':16/9,'16:10':16/10,'21:9':64/27,'32:9':32/9}[SET.aspect]||16/9;
 ar=clamp(ar,4/3,32/9);VH=ZOOMS[SET.zoom]||200;VW=Math.round(VH*ar/2)*2;UW=Math.round(UH*VW/VH);
 if(typeof SKY==='object')for(const k in SKY)delete SKY[k];
 const dpr=window.devicePixelRatio||1,aw=iw*dpr,ah=ih*dpr;let k;
 if(SET.scaling==='pixel'){const f=Math.max(1,Math.floor(Math.min(aw/VW,ah/VH)));RS=SET.rscale==='auto'?f:Math.min(f,+SET.rscale);k=f/dpr;cv.style.imageRendering='pixelated'}
 else{RS=SET.rscale==='auto'?clamp(Math.ceil(Math.min(aw/VW,ah/VH)),1,MOBILE?4:8):+SET.rscale;k=Math.min(iw/VW,ih/VH);cv.style.imageRendering='auto'}
 cv.width=VW*RS;cv.height=VH*RS;ctx=cv.getContext('2d');ctx.imageSmoothingEnabled=false;
 cv.style.width=Math.floor(VW*k)+'px';cv.style.height=Math.floor(VH*k)+'px';
 lc=document.createElement('canvas');lc.width=VW;lc.height=VH;lg=lc.getContext('2d');VIG=null;
}
addEventListener('resize',resize);
function applyDisplay(){if(DESKTOP){const [w,h]=SET.win.split('x').map(Number);DESKTOP.display({mode:SET.mode,w,h}).catch(()=>{})}
 else if(SET.mode==='fullscreen'){if(!document.fullscreenElement&&document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{})}
 else if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen().catch(()=>{});
 setTimeout(resize,120)}
function toggleFullscreen(){SET.mode=SET.mode==='fullscreen'?'windowed':'fullscreen';saveSettings();applyDisplay()}
document.addEventListener('fullscreenchange',()=>{if(!DESKTOP){SET.mode=document.fullscreenElement?'fullscreen':'windowed'}setTimeout(resize,60)});

// ---------- Input ----------
const ACTIONS=['left','right','up','down','jump','attack','heavy','block','dodge','skill','art','bow','heal','grapple','interact','map','pause'];  // weapons are equipped from the Inventory
const ACTION_NAMES={left:'Move left',right:'Move right',up:'Up / Interact',down:'Down / Drop',jump:'Jump',attack:'Light attack',heavy:'Heavy attack',block:'Block / Parry',dodge:'Roll / Air dash',skill:'Weapon skill',art:'Ember Art',bow:'Bow',heal:'Heal',swap:'Swap weapon',grapple:'Grapple',interact:'Interact',map:'Map & journal',pause:'Pause'};
const MENU_KEYS={up:['ArrowUp','KeyW'],down:['ArrowDown','KeyS'],left:['ArrowLeft','KeyA'],right:['ArrowRight','KeyD'],ok:['Enter','NumpadEnter','Space','KeyE','KeyJ'],back:['Escape','Backspace','KeyK']};
const BUF_T=0.2; // how long a press is remembered (s)
const Input={artSlot:null,down:{},taps:{},pad:{},padRaw:[],padPrevRaw:[],touch:{},touchTap:{},held:{},prev:{},pressed:{},buf:{},usedPad:false,menu:{},mHeld:{},mT:{},
 mouse:{x:0,y:0,moved:false,click:false,rclick:false,wheel:0,dx:0,dy:0,pinch:1,px:0,py:0},capture:null,   // dx/dy: drag this frame (left button or a finger held); pinch: two-finger zoom factor around px,py
 // frozen: true during hit-stop, so a press made on impact is still buffered when play resumes
 update(dt,frozen){this.poll();const K=SET.keys;
  for(const a of ACTIONS){let h=!!(this.pad[a]||this.touch[a]),tap=!!this.touchTap[a];for(const c of (K[a]||[])){if(!c)continue;if(this.down[c])h=true;if(this.taps[c])tap=true}
   const p=(h&&!this.prev[a])||tap;this.pressed[a]=p;this.held[a]=h;this.prev[a]=h;if(p)this.buf[a]=BUF_T;else if(this.buf[a]>0&&!frozen)this.buf[a]-=dt}
  const P=this.padMenu||{},T=this.touch;
  const tm={};
  for(const m in MENU_KEYS){let h=!!(P[m]||tm[m]),tap=false;for(const c of MENU_KEYS[m]){if(this.down[c])h=true;if(this.taps[c])tap=true}
   let p=(h&&!this.mHeld[m])||tap;if(h&&'updownleftright'.includes(m)){this.mT[m]=(this.mT[m]||0)+dt;if(this.mT[m]>0.4){this.mT[m]-=0.07;p=true}}else this.mT[m]=0;
   this.menu[m]=p;this.mHeld[m]=h}
  this.taps={};this.touchTap={}},
 endFrame(){const M=this.mouse;M.click=false;M.rclick=false;M.moved=false;M.wheel=0;M.dx=0;M.dy=0;M.pinch=1},
 take(a){if(this.buf[a]>0){this.buf[a]=0;return true}return false},
 flush(){this.buf={};for(const a of ACTIONS)this.pressed[a]=false;for(const m in this.menu)this.menu[m]=false;this.mouse.click=false},
 confirm(){return this.menu.ok||this.mouse.click},
 back(){return this.menu.back||this.mouse.rclick},
 // Every connected pad is read and merged, so it does not matter which one the system lists first. Steam (Steam Controller,
 // Steam Deck, and any pad under Steam Input) shows up as a virtual Xbox-layout pad, sometimes beside the physical device.
 poll(){const pads=[...(navigator.getGamepads?navigator.getGamepads():[])].filter(p=>p&&p.connected&&p.mapping!=='xr-standard');if(this.vpad)pads.push(this.vpad);   // vpad: the Android app's controller (58_touch.js)
  this.padConnected=pads.length>0||!!this.nativePad;
  this.pad={};this.padMenu={};this.padPrevRaw=this.padRaw;this.padRaw=[];if(!pads.length)return;
  const live=p=>p.buttons.some(q=>q&&(q.pressed||q.value>0.5))||p.axes.slice(0,4).some(v=>Math.abs(v)>.5);
  const gp=pads.find(live)||this.lastPad&&pads.find(p=>p.index===this.lastPad)||pads[0];if(live(gp))this.lastPad=gp.index;
  const b=i=>pads.some(p=>p.buttons[i]&&(p.buttons[i].pressed||p.buttons[i].value>0.5));for(let i=0;i<17;i++)this.padRaw[i]=b(i);
  const id=(gp.id||'').toLowerCase();this.padType=/28de|steam|valve/.test(id)?'steam':/054c|playstation|dualsense|dualshock|wireless controller/.test(id)?'ps':/057e|nintendo|pro controller|joy-con/.test(id)?'nin':'xbox';
  const ax=pads.reduce((m,p)=>Math.abs(p.axes[0]||0)>Math.abs(m)?p.axes[0]:m,0),ay=pads.reduce((m,p)=>Math.abs(p.axes[1]||0)>Math.abs(m)?p.axes[1]:m,0),P=this.pad;
  P.left=b(14)||ax<-0.4;P.right=b(15)||ax>0.4;P.up=b(12)||ay<-0.6;P.down=b(13)||ay>0.6;
  for(const a in SET.pad){const i=SET.pad[a];if(i>=0&&b(i))P[a]=true}
  this.padMenu={up:b(12)||ay<-0.6,down:b(13)||ay>0.6,left:b(14)||ax<-0.6,right:b(15)||ax>0.6,ok:b(0),back:b(1)||b(9)};
  if(this.padRaw.some(Boolean)||Math.abs(ax)>.5||Math.abs(ay)>.5){if(!this.usedPad)this.usedPad=true;Snd.init()}}
};
function keyLabel(c){if(!c)return '—';if(c.startsWith('Key'))return c.slice(3);if(c.startsWith('Digit'))return c.slice(5);
 return({Mouse0:'Left Mouse',Mouse1:'Middle Mouse',Mouse2:'Right Mouse',ArrowLeft:'←',ArrowRight:'→',ArrowUp:'↑',ArrowDown:'↓',Space:'Space',ShiftLeft:'L-Shift',ShiftRight:'R-Shift',ControlLeft:'L-Ctrl',ControlRight:'R-Ctrl',AltLeft:'L-Alt',Escape:'Esc',Enter:'Enter',Tab:'Tab',Backspace:'Backspace',CapsLock:'Caps'})[c]||c}
const PAD_NAMES=['A','B','X','Y','LB','RB','LT','RT','Back','Start','L-Stick','R-Stick','D-Up','D-Down','D-Left','D-Right','Home'];
function padLabel(i){return i==null||i<0?'—':(PAD_NAMES[i]||('Button '+i))}
function bindLabel(a){if(Input.usedPad)return padLabel(SET.pad[a]);const k=SET.keys[a]||[];return keyLabel(k[0]||k[1])}
addEventListener('keydown',e=>{Snd.init();if(e.code==='F11'||(e.code==='Enter'&&e.altKey)){e.preventDefault();toggleFullscreen();return}
 if(Input.capture){e.preventDefault();Input.capture(e.code);return}
 if(e.code==='Tab'||e.code==='Space'||e.code.startsWith('Arrow')||e.code==='Backspace')e.preventDefault();
 if(!e.repeat)Input.taps[e.code]=true;Input.down[e.code]=true;Input.usedPad=false;Input.usedTouch=false});
addEventListener('keyup',e=>{Input.down[e.code]=false});
addEventListener('blur',()=>{Input.down={};Input.touch={};if(SET.bgMute)Snd.applyVol(true)});
addEventListener('focus',()=>Snd.applyVol());
function toUI(e){const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*UW,(e.clientY-r.top)/r.height*UH]}
cv.addEventListener('mousemove',e=>{const[x,y]=toUI(e);if(Input.down.Mouse0){Input.mouse.dx+=x-Input.mouse.x;Input.mouse.dy+=y-Input.mouse.y}Input.mouse.x=x;Input.mouse.y=y;Input.mouse.moved=true;Input.mouseActive=true});
cv.addEventListener('mousedown',e=>{Snd.init();cv.focus();if(e.button===1)e.preventDefault();const c='Mouse'+e.button;if(Input.capture){e.preventDefault();Input.capture(c);return}
 Input.down[c]=true;Input.taps[c]=true;Input.usedTouch=false;const[x,y]=toUI(e);Input.mouse.x=x;Input.mouse.y=y;if(e.button===0)Input.mouse.click=true;if(e.button===2)Input.mouse.rclick=true;Input.usedPad=false});
addEventListener('mouseup',e=>{Input.down['Mouse'+e.button]=false});
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('wheel',e=>{Input.mouse.wheel+=sign(e.deltaY);e.preventDefault()},{passive:false});
// UI hit areas, rebuilt every frame by whatever UI is drawn
let HITS=[];
function hit(x,y,w,h,id){HITS.push({x,y,w,h,id})}
function hover(){if(!Input.mouseActive)return null;const m=Input.mouse;for(let i=HITS.length-1;i>=0;i--){const h=HITS[i];if(m.x>=h.x&&m.x<h.x+h.w&&m.y>=h.y&&m.y<h.y+h.h)return h.id}return null}

