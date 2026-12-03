// ================= ART =================
// Palettes: sky gradient, fog (atmospheric depth), terrain colours
const AREAS={
 crypt:{sky:['#07080d','#1a1e2b'],fog:'#262b3b',sil:'#0b0c12',dark:.6,parts:'dust',music:'crypt',ray:'rgba(150,170,220,.05)',
  pal:{ol:'#060509',deep:'#0c0b12',dark:'#1d1c27',base:'#2f2d3c',light:'#474459',hi:'#5f5b74',top:'#6e6a80',top2:'#4c4a5c',moss:'#3e4651',plank:'#3c3026'}},
 village:{sky:['#170c14','#c4592a'],fog:'#7a3a26',sil:'#120809',dark:.08,parts:'embers',music:'village',ray:'rgba(255,150,80,.06)',
  pal:{ol:'#0a0606',deep:'#130c0b',dark:'#2a1d1a',base:'#45332b',light:'#634a3a',hi:'#7d604a',top:'#8a7a44',top2:'#5e5232',moss:'#6a6236',plank:'#4e3826'}},
 fields:{sky:['#140909','#bc4c1e'],fog:'#83391b',sil:'#110707',dark:.12,parts:'ash',music:'fields',ray:'rgba(255,140,60,.07)',
  pal:{ol:'#0a0505',deep:'#120a08',dark:'#271914',base:'#3e2b22',light:'#5a3f30',hi:'#76563e',top:'#6e5a30',top2:'#4a3c22',moss:'#5a4a28',plank:'#4a3424'}},
 tower:{sky:['#060a17','#2e3a66'],fog:'#33406a',sil:'#0a0d1a',dark:.32,parts:'dust',music:'tower',ray:'rgba(170,190,255,.06)',
  pal:{ol:'#05060b',deep:'#0b0d16',dark:'#1e2232',base:'#323a52',light:'#4a5574',hi:'#66729a',top:'#7d88a8',top2:'#525c78',moss:'#3e5a58',plank:'#4a3a2c'}},
 well:{sky:['#03080a','#0f3236'],fog:'#1b4c4c',sil:'#041012',dark:.5,parts:'drip',music:'well',ray:'rgba(120,230,210,.06)',
  pal:{ol:'#030809',deep:'#071112',dark:'#142a2b',base:'#22403f',light:'#33605c',hi:'#4a807a',top:'#4fa36a',top2:'#2f7050',moss:'#3a8a5a',plank:'#3e3428'}},
 mill:{sky:['#100716','#542a52'],fog:'#5c2e5e',sil:'#0e0612',dark:.28,parts:'motes',music:'mill',ray:'rgba(220,150,255,.05)',
  pal:{ol:'#080409',deep:'#100a12',dark:'#241a28',base:'#3a2e40',light:'#56445c',hi:'#725c78',top:'#7a6a3a',top2:'#55482a',moss:'#5a5a3a',plank:'#523a28'}},
 chapel:{sky:['#0c0806','#3a2416'],fog:'#4a2e1c',sil:'#0a0604',dark:.45,parts:'dust',music:'chapel',ray:'rgba(255,190,110,.07)',
  pal:{ol:'#070504',deep:'#0e0a08',dark:'#221812',base:'#3a2a1e',light:'#54402c',hi:'#6e563c',top:'#7a6440',top2:'#56462e',moss:'#5a4a2e',plank:'#4a3424'}},
 camp:{sky:['#1a1e30','#d89a6a'],fog:'#8a6a6a',sil:'#14141e',dark:.05,parts:'ash',music:'camp',ray:'rgba(255,220,170,.08)',
  pal:{ol:'#0a0a0e',deep:'#12121a',dark:'#262634',base:'#3c3c4e',light:'#56566a',hi:'#727088',top:'#7a7a46',top2:'#545432',moss:'#5e6a3a',plank:'#4a3a2c'}},
 bridge:{sky:['#0e141e','#5a6a7e'],fog:'#6a7684',sil:'#0c1016',dark:.15,parts:'mist',music:'bridge',ray:'rgba(200,220,255,.06)',
  pal:{ol:'#06080a',deep:'#0c1014',dark:'#1c232c',base:'#2e3844',light:'#46525e',hi:'#626e7a',top:'#6a7a6a',top2:'#4a5a4c',moss:'#4e6a52',plank:'#4a3e30'}},
 road:{sky:['#1a2833','#a8b4b0'],fog:'#7f9294',sil:'#1a2228',dark:.04,parts:'mist',music:'road',ray:'rgba(255,240,220,.06)',
  pal:{ol:'#070a0b',deep:'#0e1314',dark:'#202a2b',base:'#36433f',light:'#4f615a',hi:'#6a8076',top:'#6a8a5a',top2:'#4a6a44',moss:'#5a7a52',plank:'#4a3e30'}},
 // Chapter II: the Drowned Coast
 coast:{sky:['#1c2630','#9aa8a4'],fog:'#6f8486',sil:'#141c22',dark:.1,parts:'mist',music:'coast',ray:'rgba(230,240,230,.06)',water:'rgba(46,84,96,.55)',
  pal:{ol:'#06090b',deep:'#0c1216',dark:'#1c262c',base:'#2e3c42',light:'#465a5e',hi:'#62787a',top:'#7a8a6a',top2:'#56644c',moss:'#4e6a5a',plank:'#4e3e30'}},
 deep:{sky:['#040c12','#13404a'],fog:'#1a4a52',sil:'#05121a',dark:.42,parts:'drip',music:'cathedral',ray:'rgba(120,220,230,.07)',water:'rgba(20,70,84,.6)',
  pal:{ol:'#03080b',deep:'#081218',dark:'#14262e',base:'#223c46',light:'#335660',hi:'#4a7480',top:'#5a8a86',top2:'#3a6464',moss:'#3e7a6e',plank:'#3a3428'}},
 tide:{sky:['#03070a','#0c2230'],fog:'#12343e',sil:'#030a0e',dark:.55,parts:'drip',music:'tide',ray:'rgba(80,230,220,.05)',water:'rgba(16,56,70,.62)',
  pal:{ol:'#02060a',deep:'#060e14',dark:'#101e26',base:'#1c303a',light:'#2a4652',hi:'#3c6070',top:'#3a7a72',top2:'#285a56',moss:'#2e8a7a',plank:'#3a3026'}},
 // Chapter III: the Frost Peaks
 snow:{sky:['#1a2236','#c8d4e4'],fog:'#a8b6c8',sil:'#1a2230',dark:.08,parts:'snow',music:'peaks',ray:'rgba(240,248,255,.08)',
  pal:{ol:'#080a10',deep:'#10141e',dark:'#262e3e',base:'#3e4a5e',light:'#5c6a80',hi:'#7e8ca2',top:'#e8eef6',top2:'#b8c4d4',moss:'#c8d4e2',plank:'#4a3a2c'}},
 abbey:{sky:['#0a0a12','#2c2a38'],fog:'#3a3646',sil:'#08080e',dark:.4,parts:'dust',music:'abbey',ray:'rgba(255,210,150,.07)',
  pal:{ol:'#060508',deep:'#0e0c12',dark:'#211e28',base:'#36323e',light:'#4e4858',hi:'#686274',top:'#c8ccd6',top2:'#8a8e9a',moss:'#7a8290',plank:'#4a3626'}},
 glacier:{sky:['#040a14','#16324a'],fog:'#24485e',sil:'#040a12',dark:.38,parts:'snow',music:'glacier',ray:'rgba(170,220,255,.07)',
  pal:{ol:'#03070c',deep:'#08121c',dark:'#14283a',base:'#21405a',light:'#335c7c',hi:'#4c7c9e',top:'#cfe6f6',top2:'#8ab4d0',moss:'#9ac8e0',plank:'#3a3428'}},
 // Chapter IV: Castle Varek. A red moon, Corran burning below, rain on the walls
 castle:{sky:['#0c0608','#4a1a1c'],fog:'#5a2a28',sil:'#0a0506',dark:.22,parts:'rain',music:'castle',ray:'rgba(255,120,90,.05)',
  pal:{ol:'#060404',deep:'#0e0a0a',dark:'#211a1c',base:'#383032',light:'#504648',hi:'#6a5e60',top:'#5e5a4a',top2:'#403c32',moss:'#4a4a3a',plank:'#4a3226'}},
 keep:{sky:['#0a0608','#2a1418'],fog:'#3a1e22',sil:'#080406',dark:.4,parts:'dust',music:'keep',ray:'rgba(255,190,120,.06)',
  pal:{ol:'#060405',deep:'#0e0a0c',dark:'#22181c',base:'#3a2a2e',light:'#544044',hi:'#6e585c',top:'#8a6a4a',top2:'#5e4a36',moss:'#5a4a3a',plank:'#4a3024'}},
 wall:{sky:['#08060a','#3a1418'],fog:'#4a2024',sil:'#060406',dark:.2,parts:'rain',music:'castle',ray:'rgba(255,150,100,.05)',
  pal:{ol:'#050404',deep:'#0c0a0a',dark:'#1e1a1c',base:'#342e30',light:'#4c4446',hi:'#665c5e',top:'#5a564a',top2:'#3e3a32',moss:'#46463a',plank:'#4a3226'}},
 light:{sky:['#05070e','#1e2a40'],fog:'#2a3650',sil:'#06080e',dark:.34,parts:'mist',music:'lighthouse',ray:'rgba(255,220,150,.06)',water:'rgba(30,50,70,.6)',
  pal:{ol:'#05060a',deep:'#0a0c14',dark:'#1a1e2a',base:'#2c3242',light:'#424a5e',hi:'#5c6478',top:'#6a7262',top2:'#4a5244',moss:'#4a5e52',plank:'#4a3a2c'}}
};
function mkCanvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function hexRGB(h){const n=parseInt(h.slice(1),16);return[(n>>16)&255,(n>>8)&255,n&255]}
function mixC(a,b,t){const A=hexRGB(a),B=hexRGB(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')}
function vnoise(x,y,s=0){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
 const a=hash2(xi+s*131,yi),b=hash2(xi+1+s*131,yi),c=hash2(xi+s*131,yi+1),d=hash2(xi+1+s*131,yi+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16);

// ---------- Background silhouettes ----------
function ridge(g,W,base,amp,freq,col,seed){g.fillStyle=col;g.beginPath();g.moveTo(0,400);for(let x=0;x<=W;x+=4){const n=vnoise(x/freq,0,seed)*amp+vnoise(x/(freq/3),5,seed)*amp*.3;g.lineTo(x,base-n)}g.lineTo(W,400);g.fill()}
function branch(g,x,y,a,len,w,d,seed,col,leaf){if(d<=0||len<3)return;const ex=x+Math.sin(a)*len,ey=y-Math.cos(a)*len;g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';
 g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.sin(a+.3)*len*.5,y-Math.cos(a+.3)*len*.5,ex,ey);g.stroke();
 const n=d>3?2:pick([2,3]);for(let i=0;i<n;i++){const h=hash2(seed*7+i,d*13);branch(g,ex,ey,a+(h-.5)*1.4+(i-(n-1)/2)*.5,len*(.62+h*.18),w*.66,d-1,seed*3+i+1,col,leaf)}
 if(leaf&&d<=2){g.fillStyle=leaf;for(let i=0;i<5;i++){const h=hash2(seed+i,d);g.beginPath();g.arc(ex+(h-.5)*len*.9,ey+(hash2(i,seed)-.6)*len*.6,len*(.35+h*.3),0,7);g.fill()}}}
function tree(g,x,base,h,col,seed,leaf){g.fillStyle=col;g.beginPath();g.moveTo(x-h*.07,base);g.quadraticCurveTo(x+h*.05,base-h*.4,x-h*.02,base-h*.55);g.lineTo(x+h*.03,base-h*.55);g.quadraticCurveTo(x+h*.1,base-h*.3,x+h*.08,base);g.fill();
 g.beginPath();g.moveTo(x-h*.12,base);g.quadraticCurveTo(x,base-h*.1,x+h*.13,base);g.fill();
 for(let i=0;i<3;i++)branch(g,x,base-h*.5,(i-1)*.55+(hash2(seed,i)-.5)*.3,h*.3,h*.04,4,seed+i,col,leaf)}
function bigTree(g,x,base,h,tc,thi,leaves,seed){const sway=(i)=>Math.sin(i*.35+seed)*h*.03;
 for(let k=0;k<3;k++){g.strokeStyle=k===1?thi:tc;g.lineWidth=h*(.06-k*.011);g.lineCap='round';g.lineJoin='round';g.beginPath();
  for(let i=0;i<=24;i++){const y=base-h*.62*i/24,xx=x+Math.sin(i*.42+k*2.1+seed)*h*.03*(1-i/40)+sway(i);i?g.lineTo(xx,y):g.moveTo(xx,y)}g.stroke()}
 g.fillStyle=tc;g.beginPath();g.moveTo(x-h*.16,base);g.quadraticCurveTo(x,base-h*.12,x+h*.17,base);g.fill();
 const top=[x+sway(8),base-h*.62];for(let i=0;i<5;i++)branch(g,top[0],top[1],(i-2)*.5+(hash2(seed,i)-.5)*.3,h*.22,h*.035,3,seed*5+i,tc,null);
 if(!leaves)return;const cl=[];for(let i=0;i<30;i++){const a=hash2(seed,i*3)*Math.PI*2,r=h*(.05+hash2(i,seed)*.2);cl.push([top[0]+Math.cos(a)*r*1.9,top[1]-h*.06+Math.sin(a)*r*.55,h*(.04+hash2(seed+i,7)*.045)])}
 for(const [cx,cy,r] of cl){g.fillStyle=leaves[0];g.beginPath();g.arc(cx,cy+r*.35,r*1.05,0,7);g.fill()}
 for(const [cx,cy,r] of cl){g.fillStyle=leaves[1];g.beginPath();g.arc(cx,cy,r*.82,0,7);g.fill()}
 for(const [cx,cy,r] of cl){g.fillStyle=leaves[2];for(let j=0;j<10;j++){const hx=cx+(hash2(cx|0,j)-.6)*r*1.3,hy=cy-r*.5+hash2(j,cy|0)*r*.7;g.fillRect(hx|0,hy|0,2,1)}}
 g.fillStyle=leaves[0];for(let j=0;j<60;j++){const hx=top[0]+(hash2(seed,j+50)-.5)*h*.75,hy=top[1]+hash2(j,seed+50)*h*.22;g.fillRect(hx|0,hy|0,1+(j%2),1)}}
// a castle on the skyline: curtain walls with crenels, towers with conical roofs, pennants and slit windows, a lit left edge on each
function castleSil(g,x,base,k,col,win){const lt=mixC(col,'#ffffff',.07),K=Math.max(1,k*.8);
 const T=(tx,w,h,roof,flag)=>{const X=x+tx*k,Y=base-h*k,Wd=w*k;g.fillStyle=col;g.fillRect(X,Y,Wd,h*k+2);g.fillRect(X-k,base-h*k*.22,Wd+2*k,h*k*.22+2);
  if(roof){g.beginPath();g.moveTo(X-1.4*k,Y+k);g.quadraticCurveTo(X+Wd*.38,Y-roof*k*.4,X+Wd/2,Y-roof*k);g.quadraticCurveTo(X+Wd*.62,Y-roof*k*.4,X+Wd+1.4*k,Y+k);g.fill();
   g.fillRect(X+Wd/2-K/2,Y-(roof+5)*k,K,5*k);if(flag){g.beginPath();g.moveTo(X+Wd/2,Y-(roof+5)*k);g.quadraticCurveTo(X+Wd/2+3*k,Y-(roof+5.4)*k,X+Wd/2+6*k,Y-(roof+3.8)*k);g.lineTo(X+Wd/2,Y-(roof+3)*k);g.fill()}}
  else{g.fillRect(X-k,Y-k*1.4,Wd+2*k,k*1.6);for(let i=-1;i<w;i+=2.5)g.fillRect(X+i*k,Y-k*3.2,k*1.4,k*2)}
  g.fillStyle=lt;g.fillRect(X,Y,K,h*k);if(roof){g.beginPath();g.moveTo(X-1.4*k,Y+k);g.quadraticCurveTo(X+Wd*.38,Y-roof*k*.4,X+Wd/2,Y-roof*k);g.lineTo(X+Wd*.3,Y);g.fill()}
  if(win){g.fillStyle=win;for(let j=0;j*14+8<h-6;j++)if(hash2(tx*5+j,w*3+h)<.6)g.fillRect(X+Wd*(.3+hash2(j,tx)*.4)-K/2,Y+(6+j*14)*k,K,Math.max(2,k*2.6))}};
 g.fillStyle=col;g.fillRect(x-8*k,base-22*k,76*k,22*k+2);for(let i=-8;i<68;i+=3)g.fillRect(x+i*k,base-24.5*k,k*1.6,2.5*k);
 g.fillRect(x+12*k,base-11*k,6*k,11*k);g.fillStyle=win||col;if(win){g.globalAlpha=.6;g.beginPath();g.arc(x+15*k,base-8*k,2*k,Math.PI,0);g.rect(x+13*k,base-8*k,4*k,8*k);g.fill();g.globalAlpha=1}
 T(-8,8,30,9,1);T(4,8,46,12,0);T(18,10,60,0);T(34,9,74,20,1);T(27,5,54,9,0);T(50,8,42,0);T(60,6,34,8,1);T(40,4,82,10,1)}
// a far mountain: a jagged ridgeline, the face toward the light a shade paler, a snow cap with a torn lower edge
function peak(g,x,base,h,w,col,lit,snow,seed){const P=new Path2D(),n=22;P.moveTo(x-w,base+2);
 for(let i=0;i<=n;i++){const u=i/n*2-1,j=(hash2(seed,i)-.5)*h*.11*(1-Math.abs(u)),py=base-h*(1-Math.pow(Math.abs(u),1.18))+j+(i%2?h*.02:0);P.lineTo(x+u*w+(hash2(i,seed)-.5)*w*.04,py)}P.lineTo(x+w,base+2);P.closePath();
 g.save();g.fillStyle=col;g.fill(P);g.clip(P);g.fillStyle=lit;g.beginPath();g.moveTo(x-w,base+2);g.lineTo(x,base-h-4);for(let k=1;k<=8;k++)g.lineTo(x+w*.06*(k%2?1:-.5)+k*w*.025,base-h+k*h/8);g.lineTo(x-w*.2,base+2);g.fill();
 if(snow){const sh=mixC(snow,col,.45);for(const [c2,clipLit] of [[sh,0],[snow,1]]){g.save();if(clipLit){g.beginPath();g.moveTo(x-w,base+2);g.lineTo(x,base-h-4);for(let k=1;k<=8;k++)g.lineTo(x+w*.06*(k%2?1:-.5)+k*w*.025,base-h+k*h/8);g.lineTo(x-w*.2,base+2);g.clip()}
   g.fillStyle=c2;g.beginPath();g.moveTo(x-w,base-h-10);g.lineTo(x+w,base-h-10);for(let i=16;i>=0;i--){const u=i/16*2-1,d=h*(.34+.18*hash2(seed+3,i))*(1-Math.abs(u)*.5);g.lineTo(x+u*w*.7,base-h+d*(i%2?1:.55))}g.fill();g.restore()}
  g.strokeStyle=sh;g.lineWidth=1;for(let i=0;i<5;i++){const sx=x+(hash2(seed,i+40)-.5)*w*.7,sy=base-h*.6+hash2(i,seed+40)*h*.2;g.beginPath();g.moveTo(sx,sy);g.lineTo(sx+(hash2(i,seed)-.5)*8,sy+h*(.08+hash2(seed,i+9)*.12));g.stroke()}}
 g.restore()}
// a fir: drooping tiers of boughs, snow resting on their upper sides
function pine(g,x,base,h,col,snow,seed){g.fillStyle=col;g.fillRect(x-1,base-h*.3,2.5,h*.3);const n=6;
 for(let k=0;k<n;k++){const t=k/n,y=base-h*.12-t*h*.82,w=h*(.3*(1-t)+.06)*(.85+hash2(seed,k)*.3),dr=h*.07;
  g.fillStyle=col;g.beginPath();g.moveTo(x,y-h*.2);g.quadraticCurveTo(x-w*.3,y-h*.06,x-w,y+dr);g.lineTo(x-w*.55,y+dr*.55);g.lineTo(x-w*.3,y+dr*.9);g.lineTo(x,y+dr*.4);g.lineTo(x+w*.3,y+dr*.9);g.lineTo(x+w*.55,y+dr*.55);g.lineTo(x+w,y+dr);g.quadraticCurveTo(x+w*.3,y-h*.06,x,y-h*.2);g.fill();
  if(snow){g.fillStyle=snow;g.beginPath();g.moveTo(x,y-h*.2+1);g.quadraticCurveTo(x-w*.3,y-h*.06+1,x-w*.92,y+dr*.9);g.quadraticCurveTo(x-w*.4,y-h*.02,x,y-h*.12);g.quadraticCurveTo(x+w*.3,y-h*.03,x+w*.7,y+dr*.6);g.quadraticCurveTo(x+w*.25,y-h*.08,x,y-h*.2+1);g.fill()}}
 g.fillStyle=col;g.beginPath();g.moveTo(x-1,base-h*.95);g.lineTo(x+.5,base-h*1.04);g.lineTo(x+2,base-h*.95);g.fill()}
// a timber-framed cottage: steep roof with an overhang, chimney and smoke, plaster panels between the beams, lit windows with mullions
function cottage(g,x,b,w,h,col,panel,win,seed){g.fillStyle=col;g.fillRect(x,b-h,w,h);const rh=w*.5+hash2(seed,1)*w*.2,rx=x+w*(.45+hash2(seed,2)*.1);
 g.fillStyle=panel;const bays=Math.max(2,Math.round(w/26));for(let i=0;i<bays;i++){const bx=x+3+i*(w-6)/bays,bw=(w-6)/bays-3;g.fillRect(bx,b-h+4,bw,h*.42-5);g.fillRect(bx,b-h*.55,bw,h*.55-3)}
 g.fillStyle=col;for(let i=0;i<bays;i++){const bx=x+3+i*(w-6)/bays,bw=(w-6)/bays-3;g.save();g.strokeStyle=col;g.lineWidth=2;g.beginPath();if(i%2){g.moveTo(bx,b-h*.55);g.lineTo(bx+bw,b-3)}else{g.moveTo(bx+bw,b-h*.55);g.lineTo(bx,b-3)}g.stroke();g.restore()}
 if(win){for(let i=0;i<bays;i++)if(hash2(seed,i+5)<.65){const bx=x+3+i*(w-6)/bays+((w-6)/bays-3)/2-5,by=b-h+7;g.fillStyle=win;g.fillRect(bx,by,10,11);g.fillStyle=col;g.fillRect(bx+4.5,by,1.5,11);g.fillRect(bx,by+5,10,1.5)}}
 g.fillStyle=col;g.fillRect(x+w*.72,b-h-rh*.8,8,rh*.6);g.fillRect(x+w*.72-1.5,b-h-rh*.8-2,11,3);
 g.beginPath();g.moveTo(x-9,b-h+4);g.lineTo(rx,b-h-rh);g.lineTo(x+w+9,b-h+4);g.lineTo(x+w+6,b-h+6);g.lineTo(rx,b-h-rh+5);g.lineTo(x-6,b-h+6);g.fill();g.beginPath();g.moveTo(x-6,b-h+2);g.lineTo(rx,b-h-rh+1);g.lineTo(x+w+6,b-h+2);g.fill();
 g.save();g.globalAlpha=.18;for(let j=0;j<12;j++){const sx=x+w*.72+4+Math.sin(j*.7+seed)*4+j*2.2,sy=b-h-rh*.8-6-j*8;g.beginPath();g.arc(sx,sy,3+j*.9,0,7);g.fill()}g.restore()}
function rays(g,W,H,col,n,seed){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const x=hash2(i,seed)*W,w=20+hash2(i,seed+1)*50,sk=60+hash2(i,2)*60;
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.moveTo(x,0);g.lineTo(x+w,0);g.lineTo(x+w+sk,H);g.lineTo(x+sk,H);g.fill()}g.restore()}
const BG={};
// each far layer: a rim of horizon light on its upper edges, haze rising from its foot, a painterly grain
function bgFinish(c,g,A,depth){const W=c.width,H=c.height,e=mkCanvas(W,H),eg=e.getContext('2d');eg.drawImage(c,0,0);eg.globalCompositeOperation='destination-out';eg.drawImage(c,-1,3);
 eg.globalCompositeOperation='source-in';eg.fillStyle=mixC(A.sky[1],'#ffffff',.3);eg.fillRect(0,0,W,H);g.save();g.globalAlpha=.22+.25*(1-depth);g.drawImage(e,0,0);
 g.globalAlpha=1;g.globalCompositeOperation='source-atop';const hz=g.createLinearGradient(0,H*.3,0,H);hz.addColorStop(0,A.fog+'00');hz.addColorStop(1,A.fog+Math.round((.2+.35*(1-depth))*255).toString(16).padStart(2,'0'));g.fillStyle=hz;g.fillRect(0,0,W,H);
 const sd=Math.round(depth*97);for(let i=0;i<1800;i++){const x=hash2(i,sd)*W,y=hash2(sd,i)*H;g.fillStyle=i%3?'rgba(0,0,0,.07)':'rgba(255,255,255,.04)';g.fillRect(x,y,2+hash2(i,sd+1)*5,1)}g.restore()}
function buildBG(area){if(BG[area])return BG[area];const A=AREAS[area],W=1024,H=340;const L=[];
 const layer=(f,depth,draw)=>{const c=mkCanvas(W,H),g=c.getContext('2d');const col=mixC(A.sil,A.fog,depth);draw(g,col,depth);bgFinish(c,g,A,depth);L.push({c,f})};
 const S=A.sil,F=A.fog;
 if(area==='crypt'){
  layer(.1,.78,(g,c)=>{g.fillStyle=c;for(let i=0;i<8;i++){const x=i*128;g.fillRect(x+8,60,18,H);g.beginPath();g.arc(x+64,140,56,Math.PI,0);g.lineTo(x+120,H);g.lineTo(x+110,H);g.lineTo(x+110,140);g.arc(x+64,140,46,0,Math.PI,true);g.lineTo(x+18,H);g.lineTo(x+8,H);g.fill()}});
  layer(.28,.55,(g,c)=>{g.fillStyle=c;for(let i=0;i<5;i++){const x=i*205+40;g.fillRect(x,0,34,H);g.fillRect(x-8,90,50,10);g.fillRect(x-8,250,50,12);
   for(let j=0;j<4;j++){g.fillStyle=mixC(c,'#000000',.4);g.fillRect(x+8,110+j*34,18,16);g.fillStyle=mixC(c,'#cfc6b0',.25);g.fillRect(x+12,116+j*34,4,3);g.fillRect(x+18,116+j*34,4,3);g.fillStyle=c}}});
  layer(.55,.25,(g,c)=>{g.strokeStyle=c;g.lineWidth=2;for(let i=0;i<7;i++){const x=hash2(i,4)*W,l=40+hash2(i,5)*120;for(let y=0;y<l;y+=5){g.strokeRect(x-1.5,y,3,4)}}});
 }else if(area==='village'||area==='fields'){
  const vil=area==='village';
  layer(.06,.85,(g,c)=>{ridge(g,W,250,90,180,c,1);castleSil(g,vil?640:330,230,vil?1.2:2.1,mixC(c,S,.25),'#ffb060')});
  layer(.14,.7,(g,c)=>{ridge(g,W,280,50,120,c,2);for(let i=0;i<5;i++){const x=hash2(i,2)*W;g.save();g.globalAlpha=.35;g.fillStyle=mixC(c,'#000',.2);for(let j=0;j<26;j++){g.beginPath();g.arc(x+Math.sin(j*.5)*12+j*3,250-j*9,8+j*1.1,0,7);g.fill()}g.restore()}});
  layer(.3,.5,(g,c)=>{ridge(g,W,300,26,90,c,3);for(let i=0;i<7;i++)tree(g,hash2(i,7)*W,300-vnoise(hash2(i,7)*W/90,0,3)*26,90+hash2(i,8)*70,c,i+10,null)});
  layer(.55,.28,(g,c)=>{if(vil){for(let i=0;i<4;i++){const x=i*256+30+hash2(i,1)*60,w=96+hash2(i,5)*40,h=54+hash2(i,6)*24;cottage(g,x,330,w,h,c,mixC(c,F,.22),'rgba(255,130,50,.5)',i+3)}}
   else{for(let i=0;i<4;i++)tree(g,hash2(i,9)*W,336,150+hash2(i,3)*60,c,i+30,null)}
   g.fillStyle=c;for(let x=0;x<W;x+=2){const h=6+hash2(x,11)*16;g.fillRect(x,336-h,1,h)}});
  layer(.74,.06,(g,c)=>{const tc=mixC(c,'#3a3036',.35),thi=mixC(c,'#6a5a60',.4);for(let i=0;i<3;i++){const x=120+i*340+hash2(i,area.length)*80;bigTree(g,x,350,290+hash2(i,4)*40,tc,thi,vil?['#24070c','#3c0a12','#5e141c']:['#2c080e','#4a0e16','#7a1a22'],i+7)}});
 }else if(area==='tower'){
  layer(.04,.85,(g,c)=>{g.fillStyle='#e8e4cf';g.beginPath();g.arc(300,90,22,0,7);g.fill();g.fillStyle=A.sky[0];g.beginPath();g.arc(291,84,20,0,7);g.fill();
   g.fillStyle='#c8cbe0';for(let s=0;s<60;s++)g.fillRect(hash2(s,1)*W,hash2(s,2)*200,1,1);ridge(g,W,300,80,160,c,4)});
  layer(.2,.55,(g,c)=>{g.fillStyle=c;g.fillRect(0,0,W,H);g.globalCompositeOperation='destination-out';for(let i=0;i<4;i++){const x=i*256+50;g.beginPath();g.arc(x+78,120,62,Math.PI,0);g.rect(x+16,120,124,170);g.fill()}
   g.globalCompositeOperation='source-over';g.fillStyle=mixC(c,'#000',.3);for(let i=0;i<4;i++){const x=i*256+50;g.fillRect(x+76,58,4,232);g.fillRect(x+16,190,124,4)}});
  layer(.5,.22,(g,c)=>{g.fillStyle=c;for(let i=0;i<3;i++){const x=i*340+60;g.fillRect(x,0,30,H);g.fillRect(x-120,70+i*30,300,12)}g.fillStyle='#7a6040';for(let i=0;i<3;i++)g.fillRect(i*340+200,0,2,H)});
 }else if(area==='well'){
  layer(.08,.82,(g,c)=>{g.fillStyle=c;g.fillRect(0,0,W,H);g.globalCompositeOperation='destination-out';for(let i=0;i<5;i++){g.beginPath();g.ellipse(hash2(i,1)*W,170+hash2(i,2)*60,110+hash2(i,3)*80,90,0,0,7);g.fill()}g.globalCompositeOperation='source-over'});
  layer(.22,.6,(g,c)=>{g.fillStyle=c;for(let x=0;x<W;x+=6){const h=hash2(x,4)<.3?20+hash2(x,5)*90:6+hash2(x,6)*14;g.beginPath();g.moveTo(x,0);g.lineTo(x+6,0);g.lineTo(x+3,h);g.fill()}ridge(g,W,310,40,70,c,6)});
  layer(.45,.35,(g,c)=>{g.strokeStyle=c;for(let i=0;i<14;i++){const x=hash2(i,8)*W,l=60+hash2(i,9)*180;g.lineWidth=1+hash2(i,10)*2;g.beginPath();g.moveTo(x,0);for(let y=0;y<l;y+=10)g.lineTo(x+Math.sin(y/20+i)*6,y);g.stroke()}
   g.fillStyle=c;for(let i=0;i<4;i++){const x=i*256+80;g.fillRect(x,150,64,120);g.fillStyle=mixC(c,'#000',.5);for(let b=0;b<7;b++)g.fillRect(x+5+b*9,156,3,108);g.fillStyle=c}});
  layer(.6,.1,(g,c)=>{for(let i=0;i<2;i++)bigTree(g,200+i*520,352,300,mixC(c,'#1a3a3a',.3),mixC(c,'#3a6a66',.3),['#061c1c','#0e3430','#1e5a50'],i+21)});
  layer(.7,.12,(g,c)=>{g.strokeStyle=c;for(let i=0;i<8;i++){const x=hash2(i,18)*W,l=30+hash2(i,19)*90;g.lineWidth=2+hash2(i,20)*3;g.beginPath();g.moveTo(x,0);for(let y=0;y<l;y+=8)g.lineTo(x+Math.sin(y/14+i)*4,y);g.stroke()}});
 }else if(area==='mill'){
  layer(.06,.82,(g,c)=>{ridge(g,W,290,60,150,c,7);g.fillStyle=c;g.save();g.translate(720,150);for(let i=0;i<8;i++){g.rotate(Math.PI/4);g.fillRect(-5,0,10,120);g.fillRect(-16,104,32,10)}g.beginPath();g.arc(0,0,24,0,7);g.fill();g.restore();g.fillRect(680,150,80,H);g.beginPath();g.moveTo(668,150);g.lineTo(720,96);g.lineTo(772,150);g.fill()});
  layer(.25,.55,(g,c)=>{g.fillStyle=c;for(let i=0;i<3;i++){const x=i*340+90;g.save();g.translate(x,150);for(let k=0;k<12;k++){g.rotate(Math.PI/6);g.fillRect(-6,34,12,16)}g.beginPath();g.arc(0,0,38,0,7);g.fill();g.fillStyle=mixC(c,S,.6);g.beginPath();g.arc(0,0,10,0,7);g.fill();g.restore();g.fillStyle=c;g.fillRect(x-3,0,6,112)}});
  layer(.5,.28,(g,c)=>{g.fillStyle=c;for(let i=0;i<6;i++){const x=hash2(i,5)*W;g.beginPath();g.roundRect(x,300,26,36,6);g.fill()}g.fillRect(0,40,W,10);for(let i=0;i<5;i++)g.fillRect(i*210+20,40,10,H)});
 }else if(area==='road'){
  layer(.04,.85,(g,c)=>{g.fillStyle=mixC(F,'#ffffff',.15);g.fillRect(0,250,W,H);castleSil(g,780,250,.9,c,'#ffc080');for(let i=0;i<5;i++){const x=i*200+60,h=30+hash2(i,4)*50;g.fillStyle=c;g.fillRect(x,250-h,10,h);g.beginPath();g.moveTo(x-4,250-h);g.lineTo(x+5,250-h-20);g.lineTo(x+14,250-h);g.fill()}});
  layer(.3,.5,(g,c)=>{g.fillStyle=c;for(let i=0;i<4;i++){const x=i*256+70;g.fillRect(x,220,18,120);g.fillRect(x-5,214,28,8)}g.fillStyle=mixC(F,'#ffffff',.3);for(let i=0;i<30;i++)g.fillRect(hash2(i,1)*W,264+hash2(i,2)*60,20+hash2(i,3)*40,1)});
  layer(.6,.2,(g,c)=>{g.fillStyle=c;for(let x=0;x<W;x+=3){const h=5+hash2(x,6)*20;g.fillRect(x,336-h,1,h)}});
 }else if(area==='chapel'){
  // tall arched windows lit amber from within, a colonnade, censers on chains
  layer(.06,.8,(g,c)=>{g.fillStyle=c;g.fillRect(0,0,W,H);g.globalCompositeOperation='destination-out';for(let i=0;i<4;i++){const x=i*256+90;g.beginPath();g.moveTo(x,300);g.lineTo(x,130);g.quadraticCurveTo(x+38,60,x+76,130);g.lineTo(x+76,300);g.fill()}
   g.globalCompositeOperation='source-over';for(let i=0;i<4;i++){const x=i*256+90,gr=g.createLinearGradient(0,90,0,300);gr.addColorStop(0,'rgba(255,170,90,.55)');gr.addColorStop(1,'rgba(120,50,20,.15)');g.fillStyle=gr;g.beginPath();g.moveTo(x,300);g.lineTo(x,130);g.quadraticCurveTo(x+38,60,x+76,130);g.lineTo(x+76,300);g.fill();
    g.fillStyle=c;g.fillRect(x+36,90,4,210);g.fillRect(x,190,76,4);g.beginPath();g.arc(x+38,150,14,0,7);g.lineWidth=3;g.strokeStyle=c;g.stroke()}});
  layer(.25,.5,(g,c)=>{g.fillStyle=c;for(let i=0;i<5;i++){const x=i*205+30;g.fillRect(x,0,30,H);g.fillRect(x-8,60,46,10);g.fillRect(x-8,300,46,12);g.fillStyle=mixC(c,'#ffb060',.35);for(let k=0;k<3;k++)g.fillRect(x+40+k*6,286-k*3,2,10);g.fillStyle=c}});
  layer(.55,.22,(g,c)=>{g.strokeStyle=c;g.fillStyle=c;for(let i=0;i<5;i++){const x=hash2(i,31)*W,l=60+hash2(i,32)*110;g.lineWidth=1.5;g.beginPath();g.moveTo(x,0);g.lineTo(x,l);g.stroke();g.beginPath();g.ellipse(x,l+8,9,8,0,0,7);g.fill();g.fillStyle='rgba(255,150,70,.45)';g.fillRect(x-5,l+8,10,2);g.fillStyle=c}});
 }else if(area==='camp'){
  // dawn over the March: far peaks and the Prince's castle, tents and sun banners on the hill
  layer(.04,.85,(g,c)=>{ridge(g,W,250,70,170,c,13);castleSil(g,820,236,.8,mixC(c,S,.3),'#ffc080');g.fillStyle='rgba(255,220,170,.5)';g.beginPath();g.arc(300,250,40,Math.PI,0);g.fill()});
  layer(.16,.65,(g,c)=>{ridge(g,W,290,40,110,c,14)});
  layer(.34,.42,(g,c)=>{for(let i=0;i<5;i++){const x=i*210+40+hash2(i,6)*50,w=70+hash2(i,7)*30,h=46+hash2(i,8)*12,b=328;g.fillStyle=c;g.beginPath();g.moveTo(x,b);g.lineTo(x+w*.5,b-h);g.lineTo(x+w,b);g.fill();
    g.fillStyle=mixC(c,'#000',.35);g.beginPath();g.moveTo(x+w*.42,b);g.lineTo(x+w*.5,b-h*.55);g.lineTo(x+w*.58,b);g.fill();g.fillStyle=c;g.fillRect(x+w*.5-1,b-h-14,2,16);
    if(i%2===0){const bx=x+w+20;g.fillRect(bx,b-96,3,96);g.fillStyle='#2c3a5a';g.fillRect(bx+3,b-94,22,34);g.fillStyle='#d9b45a';g.beginPath();g.arc(bx+14,b-78,6,0,7);g.fill();g.fillStyle=c}}
   g.fillStyle=c;for(let x=0;x<W;x+=2){const h=4+hash2(x,15)*12;g.fillRect(x,336-h,1,h)}});
  layer(.7,.08,(g,c)=>{for(let i=0;i<3;i++)tree(g,140+i*360+hash2(i,16)*60,350,150+hash2(i,17)*50,c,i+40,null)});
 }else if(area==='bridge'){
  // a gorge: far cliffs, a misty river, the bridge's own arches marching into the fog
  layer(.05,.85,(g,c)=>{ridge(g,W,230,110,140,c,17);g.fillStyle=mixC(F,'#ffffff',.2);g.globalAlpha=.5;g.fillRect(0,300,W,40);g.globalAlpha=1;for(let i=0;i<3;i++){const x=hash2(i,18)*W;g.fillStyle=mixC(F,'#ffffff',.35);g.fillRect(x,120,3,190)}});
  layer(.2,.6,(g,c)=>{g.fillStyle=c;g.fillRect(0,150,W,12);for(let i=0;i<5;i++){const x=i*205;g.fillRect(x+80,150,26,H);g.beginPath();g.moveTo(x,162);g.quadraticCurveTo(x+40,230,x+80,162);g.lineTo(x+80,170);g.quadraticCurveTo(x+40,236,x,170);g.fill()}});
  layer(.45,.3,(g,c)=>{g.fillStyle=c;for(let i=0;i<4;i++){const x=hash2(i,21)*W;g.fillRect(x,0,8,H);g.fillRect(x-16,0,40,24)}g.strokeStyle=c;g.lineWidth=2;for(let i=0;i<6;i++){const x=hash2(i,22)*W;g.beginPath();g.moveTo(x,0);g.quadraticCurveTo(x+40,90,x+80,0);g.stroke()}});
 }else if(area==='coast'){
  // the drowned harbour at dawn: grey sea, the sunken cathedral's spires, masts of the scuttled fleet, the lighthouse on its cliff
  layer(.04,.86,(g,c)=>{g.fillStyle=mixC(F,'#ffffff',.18);g.fillRect(0,236,W,H);g.fillStyle=c;g.beginPath();g.moveTo(820,236);g.lineTo(860,150);g.lineTo(940,120);g.lineTo(1000,236);g.fill();
   g.fillRect(902,60,14,64);g.fillStyle='rgba(255,220,150,.75)';g.fillRect(904,66,10,8);g.fillStyle=c;g.beginPath();g.moveTo(898,60);g.lineTo(909,46);g.lineTo(920,60);g.fill();
   for(let i=0;i<3;i++){const x=300+i*60,h=60+i*24;g.fillRect(x,236-h,10,h);g.beginPath();g.moveTo(x-3,236-h);g.lineTo(x+5,236-h-30);g.lineTo(x+13,236-h);g.fill()}});
  layer(.16,.66,(g,c)=>{g.fillStyle=c;for(let i=0;i<7;i++){const x=hash2(i,40)*W,h=90+hash2(i,41)*70,tilt=(hash2(i,42)-.5)*.5;g.save();g.translate(x,262);g.rotate(tilt);g.fillRect(-2,-h,4,h);g.fillRect(-22,-h*.7,44,3);g.fillRect(-16,-h*.4,32,2);
    g.strokeStyle=c;g.lineWidth=1;g.beginPath();g.moveTo(0,-h);g.lineTo(26,-h*.2);g.moveTo(0,-h);g.lineTo(-24,-h*.25);g.stroke();g.restore()}
   g.fillStyle=mixC(F,'#ffffff',.3);for(let i=0;i<40;i++)g.fillRect(hash2(i,43)*W,262+hash2(i,44)*70,10+hash2(i,45)*40,1)});
  layer(.38,.42,(g,c)=>{for(let i=0;i<5;i++){const x=i*210+30+hash2(i,46)*60,w=70+hash2(i,47)*40,h=50+hash2(i,48)*30;cottage(g,x,320,w,h,c,mixC(c,F,.16),i%2?null:'rgba(255,200,130,.35)',i+40)}g.fillStyle=c;g.fillRect(0,318,W,22);
   for(let i=0;i<14;i++){const x=hash2(i,47)*W;g.fillRect(x,300,4,30)}});
  layer(.66,.12,(g,c)=>{g.fillStyle=c;for(let i=0;i<8;i++){const x=hash2(i,49)*W;g.fillRect(x,250,7,H);g.fillRect(x-3,248,13,4)}g.strokeStyle=c;g.lineWidth=1.5;for(let i=0;i<5;i++){const x=hash2(i,50)*W;g.beginPath();g.moveTo(x,0);g.quadraticCurveTo(x+30,60,x+70,40);g.stroke()}});
 }else if(area==='deep'){
  // the sunken cathedral: a great rose window, columns standing in green water, chains and drowned banners
  layer(.06,.82,(g,c)=>{g.fillStyle=c;g.fillRect(0,0,W,H);g.globalCompositeOperation='destination-out';g.beginPath();g.arc(512,120,90,0,7);g.fill();for(let i=0;i<2;i++){const x=i===0?170:770;g.beginPath();g.moveTo(x,310);g.lineTo(x,120);g.quadraticCurveTo(x+45,30,x+90,120);g.lineTo(x+90,310);g.fill()}
   g.globalCompositeOperation='source-over';const gr=g.createRadialGradient(512,120,10,512,120,95);gr.addColorStop(0,'rgba(150,240,230,.5)');gr.addColorStop(1,'rgba(30,90,100,.2)');g.fillStyle=gr;g.beginPath();g.arc(512,120,90,0,7);g.fill();
   g.strokeStyle=c;g.lineWidth=4;for(let k=0;k<12;k++){const a=k*Math.PI/6;g.beginPath();g.moveTo(512,120);g.lineTo(512+Math.cos(a)*90,120+Math.sin(a)*90);g.stroke()}g.beginPath();g.arc(512,120,40,0,7);g.stroke();
   for(const x of[170,770]){const gg=g.createLinearGradient(0,40,0,310);gg.addColorStop(0,'rgba(120,220,220,.35)');gg.addColorStop(1,'rgba(20,60,70,.1)');g.fillStyle=gg;g.beginPath();g.moveTo(x,310);g.lineTo(x,120);g.quadraticCurveTo(x+45,30,x+90,120);g.lineTo(x+90,310);g.fill()}});
  layer(.24,.52,(g,c)=>{g.fillStyle=c;for(let i=0;i<5;i++){const x=i*205+60;g.fillRect(x,0,36,H);g.fillRect(x-10,40,56,10);g.beginPath();g.moveTo(x,50);g.quadraticCurveTo(x+100,120,x+205,50);g.lineTo(x+205,40);g.quadraticCurveTo(x+100,100,x,40);g.fill()}});
  layer(.5,.25,(g,c)=>{g.strokeStyle=c;g.fillStyle=c;for(let i=0;i<6;i++){const x=hash2(i,51)*W,l=50+hash2(i,52)*140;g.lineWidth=1.5;g.beginPath();g.moveTo(x,0);for(let y=0;y<l;y+=6)g.lineTo(x+Math.sin(y/9+i)*1.5,y);g.stroke();if(i%2){g.fillRect(x-7,l,14,22);g.beginPath();g.moveTo(x-7,l+22);g.lineTo(x,l+30);g.lineTo(x+7,l+22);g.fill()}}});
  layer(.7,.1,(g,c)=>{g.fillStyle=c;for(let i=0;i<3;i++){const x=hash2(i,53)*W;g.fillRect(x,180,30,H);g.fillRect(x-6,176,42,8)}});
 }else if(area==='tide'){
  // sea caves: teeth of rock, kelp, and anemones that glow in the dark water
  layer(.08,.82,(g,c)=>{g.fillStyle=c;g.fillRect(0,0,W,H);g.globalCompositeOperation='destination-out';for(let i=0;i<4;i++){g.beginPath();g.ellipse(hash2(i,60)*W,190,150,100,0,0,7);g.fill()}g.globalCompositeOperation='source-over'});
  layer(.26,.56,(g,c)=>{g.fillStyle=c;for(let x=0;x<W;x+=7){const h=hash2(x,61)<.35?30+hash2(x,62)*100:5+hash2(x,63)*20;g.beginPath();g.moveTo(x,0);g.lineTo(x+7,0);g.lineTo(x+3.5,h);g.fill();const b=hash2(x,64)<.3?20+hash2(x,65)*70:4;g.beginPath();g.moveTo(x,H);g.lineTo(x+7,H);g.lineTo(x+3.5,H-b);g.fill()}});
  layer(.5,.3,(g,c)=>{g.strokeStyle=c;for(let i=0;i<14;i++){const x=hash2(i,66)*W,l=60+hash2(i,67)*150;g.lineWidth=2+hash2(i,68)*2;g.beginPath();g.moveTo(x,H);for(let y=0;y<l;y+=8)g.lineTo(x+Math.sin(y/16+i)*6,H-y);g.stroke()}
   g.save();g.globalCompositeOperation='lighter';for(let i=0;i<26;i++){const x=hash2(i,69)*W,y=H-10-hash2(i,70)*80;g.fillStyle='rgba(80,230,210,.35)';g.beginPath();g.arc(x,y,2+hash2(i,71)*3,0,7);g.fill();g.fillStyle='rgba(255,140,200,.25)';g.beginPath();g.arc(x+6,y+3,1.5,0,7);g.fill()}g.restore()});
 }else if(area==='snow'){
  // the high peaks: far summits, a frozen pass, wind-bent pines, prayer flags strung from the monastery walls
  layer(.03,.85,(g,c)=>{const m=mixC(F,'#3a4660',.35);for(let i=0;i<6;i++){const x=i*190+hash2(i,90)*80-40,h=130+hash2(i,91)*110;peak(g,x,304,h,120+hash2(i,92)*60,m,mixC(m,'#ffffff',.14),mixC(F,'#ffffff',.85),i+90)}
   for(let i=0;i<5;i++){const x=i*240+120+hash2(i,93)*60,h=70+hash2(i,94)*60;peak(g,x,310,h,110,mixC(m,F,.3),mixC(m,'#ffffff',.2),mixC(F,'#ffffff',.7),i+110)}});
  layer(.12,.6,(g,c)=>{ridge(g,W,290,70,130,c,24);g.fillStyle=c;g.fillRect(620,170,90,130);for(let i=0;i<4;i++)g.fillRect(612+i*26,160,12,14);g.fillRect(650,120,22,50);g.beginPath();g.moveTo(644,120);g.lineTo(661,92);g.lineTo(678,120);g.fill();g.fillStyle='rgba(255,200,120,.6)';g.fillRect(660,135,4,8)});
  layer(.32,.4,(g,c)=>{ridge(g,W,320,30,80,c,25);for(let i=0;i<12;i++){const x=hash2(i,92)*W,h=60+hash2(i,93)*70,b=324-vnoise(x/80,0,25)*30;pine(g,x,b,h,c,mixC(F,'#ffffff',.55),i+92)}});
  layer(.6,.15,(g,c)=>{g.strokeStyle=c;g.lineWidth=1;for(let i=0;i<3;i++){const x=hash2(i,94)*W;g.beginPath();g.moveTo(x,40);g.quadraticCurveTo(x+120,80,x+240,50);g.stroke();for(let k=0;k<10;k++){const t=k/10,fx=x+240*t,fy=40+(1-Math.abs(t*2-1))*30*1.1+10*t;g.fillStyle=['#a83a2a','#d8b040','#3a6a9a','#e8e8e0'][k%4];g.fillRect(fx,fy,5,7)}}});
 }else if(area==='abbey'){
  // Hallowmere: tall stone, snow on the sills, rows of candles, the great bell rope
  layer(.06,.8,(g,c)=>{g.fillStyle=c;g.fillRect(0,0,W,H);g.globalCompositeOperation='destination-out';for(let i=0;i<4;i++){const x=i*256+80;g.beginPath();g.moveTo(x,280);g.lineTo(x,110);g.lineTo(x+30,70);g.lineTo(x+60,110);g.lineTo(x+60,280);g.fill()}
   g.globalCompositeOperation='source-over';for(let i=0;i<4;i++){const x=i*256+80,gr=g.createLinearGradient(0,70,0,280);gr.addColorStop(0,'rgba(200,215,240,.5)');gr.addColorStop(1,'rgba(80,90,120,.15)');g.fillStyle=gr;g.beginPath();g.moveTo(x,280);g.lineTo(x,110);g.lineTo(x+30,70);g.lineTo(x+60,110);g.lineTo(x+60,280);g.fill();g.fillStyle='#e8eef6';g.fillRect(x-4,278,68,5)}});
  layer(.25,.5,(g,c)=>{g.fillStyle=c;for(let i=0;i<5;i++){const x=i*205+40;g.fillRect(x,0,28,H);g.fillRect(x-6,50,40,10);g.fillStyle='rgba(255,190,110,.55)';for(let k=0;k<5;k++){g.fillRect(x+36+k*7,296-k%2*2,2,8);g.fillRect(x+36+k*7,292-k%2*2,2,2)}g.fillStyle=c}});
  layer(.5,.22,(g,c)=>{g.strokeStyle=c;g.lineWidth=2;for(let i=0;i<3;i++){const x=hash2(i,95)*W;g.beginPath();g.moveTo(x,0);for(let y=0;y<220;y+=8)g.lineTo(x+Math.sin(y/30+i)*2,y);g.stroke();g.fillStyle=c;g.fillRect(x-3,218,6,14)}});
 }else if(area==='glacier'){
  // inside the glacier: blue ice walls, frozen shapes in the ice, light from far above
  layer(.06,.8,(g,c)=>{g.fillStyle=c;g.fillRect(0,0,W,H);g.globalCompositeOperation='destination-out';for(let i=0;i<5;i++){g.beginPath();g.ellipse(hash2(i,96)*W,170,130,110,0,0,7);g.fill()}g.globalCompositeOperation='source-over';
   for(let i=0;i<8;i++){const x=hash2(i,97)*W,y=120+hash2(i,98)*120;g.fillStyle='rgba(20,40,60,.5)';g.beginPath();g.ellipse(x,y,6,12,hash2(i,99)-.5,0,7);g.fill();g.beginPath();g.arc(x,y-14,4,0,7);g.fill()}});
  layer(.26,.55,(g,c)=>{g.fillStyle=c;for(let x=0;x<W;x+=9){const h=hash2(x,100)<.4?30+hash2(x,101)*120:8+hash2(x,102)*20;g.beginPath();g.moveTo(x,0);g.lineTo(x+9,0);g.lineTo(x+4.5,h);g.fill()}g.fillStyle='rgba(200,240,255,.18)';for(let i=0;i<20;i++)g.fillRect(hash2(i,103)*W,0,1+hash2(i,104)*3,60+hash2(i,105)*100)});
  layer(.55,.25,(g,c)=>{g.fillStyle=c;for(let i=0;i<6;i++){const x=hash2(i,106)*W;g.beginPath();g.moveTo(x-30,H);g.lineTo(x-8,180+hash2(i,107)*60);g.lineTo(x+12,H);g.fill()}});
 }else if(area==='castle'||area==='wall'){
  // the red moon, the castle's towers, and far below the city of Corran still burning
  const wl=area==='wall';
  layer(.03,.86,(g,c)=>{g.fillStyle='rgba(255,120,100,.12)';g.beginPath();g.arc(760,132,48,0,7);g.fill();g.fillStyle='#c84a40';g.beginPath();g.arc(760,132,26,0,7);g.fill();g.fillStyle='rgba(255,170,150,.25)';g.beginPath();g.arc(754,126,20,0,7);g.fill();
   g.fillStyle=c;for(let i=0;i<4;i++){g.globalAlpha=.5;g.beginPath();g.ellipse(hash2(i,120)*W,50+hash2(i,121)*60,160,22,0,0,7);g.fill()}g.globalAlpha=1;
   if(!wl)castleSil(g,180,300,2.4,mixC(c,S,.2),'#ffb070')});
  layer(.12,.62,(g,c)=>{g.fillStyle=c;g.fillRect(0,262,W,H);for(let i=0;i<34;i++){const x=hash2(i,122)*W,h=8+hash2(i,123)*40;g.fillRect(x,262-h,10+hash2(i,124)*16,h)}
   g.save();g.globalCompositeOperation='lighter';for(let i=0;i<26;i++){const x=hash2(i,125)*W,y=262-hash2(i,126)*30;const gr=g.createRadialGradient(x,y,0,x,y,26);gr.addColorStop(0,'rgba(255,130,50,.45)');gr.addColorStop(1,'rgba(255,80,30,0)');g.fillStyle=gr;g.fillRect(x-26,y-26,52,52)}
   g.restore();for(let i=0;i<6;i++){const x=hash2(i,127)*W;for(let k=0;k<14;k++){const px=x+k*5+(hash2(i,k+200)-.5)*16,py=256-k*14,r=10+k*2.4,gr=g.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,'rgba(50,34,36,.16)');gr.addColorStop(1,'rgba(50,34,36,0)');g.fillStyle=gr;g.fillRect(px-r,py-r,r*2,r*2)}}});
  layer(.4,.35,(g,c)=>{g.fillStyle=c;for(let i=0;i<5;i++){const x=i*210+hash2(i,128)*40;g.fillRect(x,120,40,H);for(let k=0;k<4;k++)g.fillRect(x-4+k*12,110,8,12);g.fillStyle='rgba(255,170,90,.5)';g.fillRect(x+16,160,6,10);g.fillStyle=c}
   if(wl){g.fillRect(0,300,W,40);for(let i=0;i<W;i+=40)if(hash2(i,129)<.6)g.fillRect(i,288,26,14)}});
 }else if(area==='keep'){
  // the keep: tall red banners with the horned crown, portraits, candles, a cold hearth
  layer(.08,.8,(g,c)=>{g.fillStyle=c;g.fillRect(0,0,W,H);g.fillStyle=mixC(c,'#000',.35);for(let i=0;i<6;i++){const x=i*170+40;g.fillRect(x,60,90,240);g.fillStyle=mixC(c,'#ffb070',.08);g.fillRect(x+6,66,78,228);g.fillStyle=mixC(c,'#000',.35)}});
  layer(.24,.5,(g,c)=>{for(let i=0;i<5;i++){const x=i*205+60;g.fillStyle='#5a1418';g.fillRect(x,40,44,170);g.beginPath();g.moveTo(x,210);g.lineTo(x+22,196);g.lineTo(x+44,210);g.fill();g.fillStyle='#c8a050';g.fillRect(x+18,90,8,22);
    g.beginPath();g.moveTo(x+10,92);g.lineTo(x+14,78);g.lineTo(x+18,90);g.moveTo(x+26,90);g.lineTo(x+30,78);g.lineTo(x+34,92);g.fill();g.fillStyle=c;g.fillRect(x-10,30,64,10)}});
  layer(.5,.25,(g,c)=>{g.fillStyle=c;for(let i=0;i<4;i++){const x=hash2(i,130)*W;g.fillRect(x,0,30,H)}g.fillStyle='rgba(255,190,110,.55)';for(let i=0;i<14;i++){const x=hash2(i,131)*W;g.fillRect(x,290+hash2(i,132)*20,2,6);g.fillRect(x,288+hash2(i,132)*20,2,2)}});
 }else if(area==='light'){
  // the lighthouse cliff at night: a storm sea far below, the beam sweeping the clouds
  layer(.03,.86,(g,c)=>{g.fillStyle='#c8cbe0';for(let s=0;s<40;s++)g.fillRect(hash2(s,80)*W,hash2(s,81)*140,1,1);g.fillStyle=c;g.globalAlpha=.6;for(let i=0;i<6;i++){g.beginPath();g.ellipse(hash2(i,82)*W,60+hash2(i,83)*90,140,26,0,0,7);g.fill()}g.globalAlpha=1;
   g.fillStyle=mixC(F,'#000',.2);g.fillRect(0,270,W,H);g.fillStyle=mixC(F,'#ffffff',.15);for(let i=0;i<50;i++)g.fillRect(hash2(i,84)*W,272+hash2(i,85)*60,8+hash2(i,86)*30,1)});
  layer(.2,.6,(g,c)=>{ridge(g,W,280,60,100,c,20)});
  layer(.48,.3,(g,c)=>{g.fillStyle=c;for(let i=0;i<4;i++){const x=hash2(i,87)*W;g.fillRect(x,180,6,H);g.beginPath();g.moveTo(x-14,186);g.lineTo(x+3,170);g.lineTo(x+20,186);g.fill()}});
 }
 BG[area]={layers:L};return BG[area]}
const SKY={};
function drawSky(area){const A=AREAS[area];let g=SKY[area];if(!g){g=ctx.createLinearGradient(0,0,0,VH);g.addColorStop(0,A.sky[0]);g.addColorStop(1,A.sky[1]);SKY[area]=g}ctx.fillStyle=g;ctx.fillRect(0,0,VW,VH)}
function drawBG(area,cx,cy,room){const B=buildBG(area),ry=room.oy*TILE,rh=room.h*TILE,A=AREAS[area];
 const prog=rh>VH?clamp((cy-ry)/(rh-VH),0,1):0.5;
 for(const l of B.layers){const yoff=(VH-310)+(0.5-prog)*80*l.f-((cy-ry)*l.f*0.15);let ox=-((cx*l.f)%1024);if(ox>0)ox-=1024;for(let x=ox;x<VW;x+=1024)ctx.drawImage(l.c,x,yoff)}
 const fg=ctx.createLinearGradient(0,VH*.4,0,VH);fg.addColorStop(0,'rgba(0,0,0,0)');fg.addColorStop(1,A.fog+'55');ctx.fillStyle=fg;ctx.fillRect(0,0,VW,VH)}

// ---------- Room terrain (organic, prerendered) ----------
const TERRAIN_MAT={crypt:'stone',tower:'stone',chapel:'stone',abbey:'stone',keep:'stone',castle:'stone',wall:'stone',well:'stone',light:'stone',village:'earth',fields:'earth',camp:'earth',road:'earth',mill:'earth'};
const MASONRY={crypt:[8,15],chapel:[8,14],abbey:[9,16],well:[7,12],tower:[9,18],light:[8,16],castle:[10,21],keep:[10,19],wall:[11,22]};
const mixRGB=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
function terrainShade(r,C,S,D,UP,DN,mw,mh,M,W,H,o){
 // materials: dressed masonry, boulders and earth strata. Tones are chosen per block, cell or band (no dither), lit from the upper left
 const mat=TERRAIN_MAT[r.area]||'rock',T=[C.hi,C.light,C.base,C.dark,C.deep,C.ol],MS=MASONRY[r.area]||[9,17],ice=r.area==='glacier',crust=r.area==='coast'||r.area==='tide'||r.area==='deep';
 const ox=r.ox*TILE-M,oy=r.oy*TILE-M,snowy=r.area==='snow'||r.area==='glacier'||r.area==='abbey';
 const vsx=mat==='earth'?11:ice?22:19,vsy=mat==='earth'?8:ice?15:13,vsd=mat==='earth'?31:ice?57:43;
 const V=terVorInit(r.ox*TILE,r.oy*TILE,W,H,vsx,vsy,vsd);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=x+M,Y=y+M,i=Y*mw+X;if(!S[i])continue;const d=D[i],u=UP[i],dn=DN[i];
  const wx=x+r.ox*TILE,wy=y+r.oy*TILE,n=vnoise(wx/9,wy/9,1),n2=vnoise(wx/3,wy/3,2);let c;
  const lip=(snowy?4:2)+Math.floor(vnoise(wx/4,0,3)*(snowy?4:3)),hc=wx>>1,hang=hash2(hc,7)<(snowy?.3:.2)?1+Math.floor(hash2(hc,9)*hash2(hc,11)*(snowy?9:7)):0;
  if(d<=1.2)c=C.ol;
  else if(u<=lip+hang&&u<=dn)c=u<=1.5+n2?C.top:C.top2;
  else if(u===lip+hang+1&&u<=dn)c=C.deep;
  else if(dn<=3&&dn<u)c=dn<=2?C.dark:C.deep;
  else if(d<=2.6&&(terEmp(S,mw,mh,X-3,Y)||terEmp(S,mw,mh,X-3,Y-2)))c=n>.6?C.hi:C.light;
  else if(d<=2.6&&(terEmp(S,mw,mh,X+3,Y)||terEmp(S,mw,mh,X+3,Y+2)))c=C.dark;
  else if(d>44){c=hash2(wx>>2,wy>>2)<.05?C.dark:C.deep}
  else{let l;
   if(mat==='stone'){const rh=MS[0],bw=MS[1],row=Math.floor(wy/rh),ly=wy-row*rh,off=Math.floor(hash2(row,77)*bw),bi=Math.floor((wx+off)/bw),lx=wx+off-bi*bw,h=hash2(bi,row*7+1);
    l=terDl(terD(D,mw,mh,bi*bw-off+bw/2-ox,row*rh+rh/2-oy)||d)+(h-.5)*.9;const chip=(lx<3&&ly<3||lx>bw-3&&ly>rh-3)&&hash2(bi*3,row)<.35;
    if(ly<1||lx<1||chip)l+=2.2;else if(ly<2||lx<2)l-=1;else if(ly>rh-2||lx>bw-2)l+=.9;
    else if(h<.14&&Math.abs(lx-bw*.3-(ly*(h*9-.6)))<.7)l+=1.6;else if(hash2(wx,wy)<.04)l+=.8;
    if(u<26&&u<=dn&&vnoise(wx/7,wy/5,9)>.62-u*.004&&ly>=1&&lx>=1){c=l<2.2?C.moss:mixRGB(C.moss,C.dark,.55)}}
   else if(mat==='earth'){const sy=wy+vnoise(wx/34,0,5)*14,band=Math.floor(sy/7),bh=hash2(band,3);l=terDl(d+(n-.5)*7)+(bh-.5)*.7;
    if(sy-band*7<1.2&&vnoise(wx/7,band,6)>.42)l+=.9;
    terVor(V,wx,wy);if(V.id<.3&&V.f1<2.6+V.id*7){const dx=wx-V.qx,dy=wy-V.qy;l=terDl(d)-.6+V.id;if(V.f1>1.6+V.id*7)l+=dx+dy>0?1.6:-.2;else if(dx+dy<-1.5)l-=.8}
    else if(hash2(wx,wy)<.025)l-=.8;else if(hash2(wx+3,wy)<.02)l+=1}
   else{terVor(V,wx,wy);l=terDl(terD(D,mw,mh,V.qx-ox,V.qy-oy)||d)+(V.id-.5)*.8;
    if(V.e<.85)l+=1.8;else if(V.e<2.3)l+=V.s<0?-.9:.8;else if(ice&&((wx*.7+wy)%19+19)%19<1.1&&V.id>.45)l-=1.1;else if(hash2(wx>>1,wy>>1)<.05)l+=.8;
    if(crust&&u<20&&u<=dn&&V.e>=.85&&vnoise(wx/6,wy/4,8)>.7+u*.006){c=C.moss}}
   if(!c)c=T[clamp(Math.round(l),0,5)]}
  const j=(y*W+x)*4;o[j]=c[0];o[j+1]=c[1];o[j+2]=c[2];o[j+3]=255}
}
function terDl(d){return 1.15+clamp((d-3)/30,0,1)*3.05}
function terEmp(S,mw,mh,x,y){return x<0||y<0||x>=mw||y>=mh||!S[y*mw+x]}
function terD(D,mw,mh,x,y){const xx=Math.round(x),yy=Math.round(y);return xx<0||yy<0||xx>=mw||yy>=mh?0:D[yy*mw+xx]}
// feature points for the boulder/pebble cells, one table per room; terVor leaves the nearest cell and the distance to its edge in V
function terVorInit(x0,y0,W,H,sx,sy,sd){const g0x=Math.floor(x0/sx)-2,g0y=Math.floor(y0/sy)-2,gw=Math.ceil(W/sx)+5,gh=Math.ceil(H/sy)+5,FX=new Float32Array(gw*gh),FY=new Float32Array(gw*gh),FI=new Float32Array(gw*gh);
 for(let j=0;j<gh;j++)for(let i=0;i<gw;i++){const cx=g0x+i,cy=g0y+j,k=j*gw+i,h=hash2(cx*7+sd,cy*13),h2=hash2(cx*3+sd,cy*29+5);FX[k]=(cx+.12+h*.76)*sx;FY[k]=(cy+.12+h2*.76)*sy;FI[k]=h2}
 return{g0x,g0y,gw,sx,sy,FX,FY,FI,e:0,s:0,id:0,qx:0,qy:0,f1:0}}
function terVor(V,px,py){const gx=Math.floor(px/V.sx)-V.g0x,gy=Math.floor(py/V.sy)-V.g0y,gw=V.gw,FX=V.FX,FY=V.FY;let f1=1e9,f2=1e9,ax=0,ay=0,bx=0,by=0,id=0;
 for(let j=gy-1;j<=gy+1;j++)for(let i=gx-1;i<=gx+1;i++){const k=j*gw+i,qx=FX[k],qy=FY[k],dx=px-qx,dy=py-qy,q=dx*dx+dy*dy;
  if(q<f1){f2=f1;bx=ax;by=ay;f1=q;ax=qx;ay=qy;id=V.FI[k]}else if(q<f2){f2=q;bx=qx;by=qy}}
 V.e=(f2-f1)/(2*Math.sqrt((bx-ax)*(bx-ax)+(by-ay)*(by-ay))+1e-6);V.s=(bx-ax)+(by-ay)*1.4;V.id=id;V.qx=ax;V.qy=ay;V.f1=Math.sqrt(f1)}
// distance to the open air (D) and solid run lengths from above (UP) and below (DN); kept apart from renderRoom so V8 optimises these loops
function terField(S,D,UP,DN,mw,mh){const N=mw*mh;for(let i=0;i<N;i++)D[i]=S[i]?99:0;
 for(let y=1;y<mh;y++)for(let x=1;x<mw-1;x++){const i=y*mw+x;if(!S[i])continue;D[i]=Math.min(D[i],D[i-1]+1,D[i-mw]+1,D[i-mw-1]+1.41,D[i-mw+1]+1.41)}
 for(let y=mh-2;y>=0;y--)for(let x=mw-2;x>0;x--){const i=y*mw+x;if(!S[i])continue;D[i]=Math.min(D[i],D[i+1]+1,D[i+mw]+1,D[i+mw+1]+1.41,D[i+mw-1]+1.41)}
 for(let x=0;x<mw;x++){let c=0;for(let y=0;y<mh;y++){const i=y*mw+x;c=S[i]?Math.min(255,c+1):0;UP[i]=c}c=0;for(let y=mh-1;y>=0;y--){const i=y*mw+x;c=S[i]?Math.min(255,c+1):0;DN[i]=c}}}
function renderRoom(r){
 const P=AREAS[r.area].pal,M=16,W=r.w*TILE,H=r.h*TILE,mw=W+2*M,mh=H+2*M;
 const sol=(tx,ty)=>rawTile(tx,ty)==='#';
 const mc=mkCanvas(mw,mh),mg=mc.getContext('2d');mg.fillStyle='#fff';
 for(let ty=r.oy-1;ty<=r.oy+r.h;ty++)for(let tx=r.ox-1;tx<=r.ox+r.w;tx++){if(!sol(tx,ty))continue;
  const u=!sol(tx,ty-1),d=!sol(tx,ty+1),l=!sol(tx-1,ty),rt=!sol(tx+1,ty);const px=(tx-r.ox)*TILE+M,py=(ty-r.oy)*TILE+M;
  mg.beginPath();mg.roundRect(px,py,16,16,[u&&l?7:0,u&&rt?7:0,d&&rt?6:0,d&&l?6:0]);mg.fill();
  if(d&&hash2(tx,ty*3)<.45){mg.beginPath();mg.ellipse(px+4+hash2(tx,ty)*8,py+15,3+hash2(ty,tx)*3,2+hash2(tx+1,ty)*3,0,0,7);mg.fill()}
  if((l||rt)&&hash2(tx*5,ty)<.35){mg.beginPath();mg.ellipse(l?px:px+16,py+8,2+hash2(tx,ty+2)*2,4,0,0,7);mg.fill()}}
 const md=mg.getImageData(0,0,mw,mh).data,N=mw*mh,S=new Uint8Array(N);for(let i=0;i<N;i++)S[i]=md[i*4+3]>127?1:0;
 const D=new Float32Array(N),UP=new Uint8Array(N),DN=new Uint8Array(N);terField(S,D,UP,DN,mw,mh);
 const C={};for(const k in P)if(P[k][0]==='#')C[k]=hexRGB(P[k]);
 const out=new ImageData(W,H),o=out.data;
 terrainShade(r,C,S,D,UP,DN,mw,mh,M,W,H,o);
 const c=mkCanvas(W,H),g=c.getContext('2d');g.putImageData(out,0,0);
 // grass, moss, roots, pebbles, platforms, spikes
 const mat=TERRAIN_MAT[r.area]||'rock',snowyA=r.area==='snow'||r.area==='glacier'||r.area==='abbey';
 for(let ty=0;ty<r.h;ty++)for(let tx=0;tx<r.w;tx++){const ch=r.t[ty][tx],px=tx*TILE,py=ty*TILE,wx=tx+r.ox,wy=ty+r.oy;
  if(ch==='#'&&!sol(wx,wy-1)&&rawTile(wx,wy-1)!=='-'){for(let i=0;i<7;i++){const h=hash2(wx*7+i,wy);if(h<.55){const bx=px+Math.floor(hash2(i,wx)*16),bh=1+Math.floor(h*7);g.fillStyle=h<.25?P.top:P.top2;g.fillRect(bx,py-bh+1,1,bh);if(h<.12){g.fillStyle=P.hi;g.fillRect(bx,py-bh,1,1)}}}
   if(r.area==='village'||r.area==='fields'){if(hash2(wx,wy*5)<.08){g.fillStyle='#ff7a2a';g.fillRect(px+6,py-2,1,1)}for(let i=0;i<5;i++){const h=hash2(wx*13+i,wy*3);if(h<.5){g.fillStyle=h<.2?'#b0262c':h<.35?'#7a1420':'#4a0c12';g.fillRect(px+Math.floor(hash2(i,wx*7)*15),py+Math.floor(hash2(wy,i)*2),2,1)}}}
   if(r.area==='well'&&hash2(wx*3,wy)<.12){g.fillStyle='#9fe0b0';g.fillRect(px+8,py-3,1,2);g.fillRect(px+7,py-4,3,1)}
   if(r.area==='crypt'&&hash2(wx*3,wy)<.06){g.fillStyle='#d8d0b8';g.fillRect(px+5,py-2,4,2);g.fillRect(px+4,py-3,2,1)}
   const ph=hash2(wx*17,wy*3);if(ph<.16&&!snowyA&&rawTile(wx,wy-1)!=='-'){const bx=px+2+Math.floor(hash2(wy,wx*5)*11),big=ph<.05&&mat!=='earth',w=big?5:3,h=big?3:2;
    g.fillStyle=P.ol;g.fillRect(bx-1,py-h-1,w+2,h+1);g.fillRect(bx,py-h-2,w,1);g.fillStyle=big?P.base:P.light;g.fillRect(bx,py-h-1,w,h+1);g.fillStyle=P.hi;g.fillRect(bx,py-h-1,big?2:1,1);g.fillStyle=P.dark;g.fillRect(bx+w-1,py-h,1,h)}}
  if(ch==='#'&&mat==='earth'&&!sol(wx,wy+1)&&rawTile(wx,wy+1)!=='#'&&hash2(wx*9,wy*5)<.35){let rx=px+2+Math.floor(hash2(wx,wy*9)*12),ry=py+15;const l=4+Math.floor(hash2(wy,wx*3)*12);g.fillStyle='#2a1a10';
   for(let k=0;k<l;k++){g.fillRect(rx,ry+k,1,1);if(hash2(wx+k,wy)<.3)rx+=hash2(k,wx)<.5?-1:1;if(k===3&&l>8){g.fillRect(rx+1,ry+k+1,1,1);g.fillRect(rx+2,ry+k+2,1,2)}}g.fillStyle='#4a3020';g.fillRect(rx,ry+l,1,1)}
  if(ch==='#'&&!sol(wx,wy+1)&&rawTile(wx,wy+1)!=='#'){for(let i=0;i<3;i++){const h=hash2(wx*11+i,wy*7);if(h<.42){const bx=px+Math.floor(hash2(i,wy)*15),l=2+Math.floor(h*h*60);g.fillStyle=i%2?P.moss:P.top2;
    for(let k=0;k<l;k++)g.fillRect(bx+Math.round(Math.sin(k/4+i)*1),py+16+k,1,1);if(l>6){g.fillStyle=P.top;g.fillRect(bx,py+16+l,1,1)}}}}
  if(ch==='-'){const stone=r.area==='well'||r.area==='road';
   if(stone){g.fillStyle=P.ol;g.fillRect(px,py-1,16,7);g.fillStyle=P.light;g.fillRect(px,py,16,5);g.fillStyle=P.hi;g.fillRect(px,py,16,1);g.fillStyle=P.top;for(let i=0;i<16;i+=2)if(hash2(wx*16+i,wy)<.5)g.fillRect(px+i,py-1-Math.floor(hash2(i,wx)*3),1,2);g.fillStyle=P.dark;g.fillRect(px,py+4,16,1)}
   else{g.fillStyle=P.ol;g.fillRect(px,py-1,16,6);g.fillStyle=P.plank;g.fillRect(px,py,16,4);g.fillStyle=mixC(P.plank,'#ffffff',.18);g.fillRect(px,py,16,1);g.fillStyle=mixC(P.plank,'#000000',.4);g.fillRect(px+((wx*5)%13)+1,py+1,1,3);
    if(rawTile(wx-1,wy)!=='-'||hash2(wx,wy)<.25){g.fillStyle=P.ol;g.fillRect(px+3,py+4,3,6);g.fillStyle=P.plank;g.fillRect(px+4,py+4,1,5)}}}
  if(ch==='^'){const fire=r.area==='fields';for(let i=0;i<4;i++){const sx=px+i*4,top=py+3+(i%2)*3;g.fillStyle=P.ol;g.beginPath();g.moveTo(sx-.5,py+16);g.lineTo(sx+2,top-1);g.lineTo(sx+4.5,py+16);g.fill();
    g.fillStyle=fire?'#7a2a0e':'#5a5866';g.beginPath();g.moveTo(sx+.5,py+16);g.lineTo(sx+2,top);g.lineTo(sx+3.5,py+16);g.fill();g.fillStyle=fire?'#ffb050':'#b8b4c4';g.fillRect(sx+2,top+1,1,2)}
   g.fillStyle=fire?'#3a0e04':P.dark;g.fillRect(px,py+13,16,3)}}
 for(const d of r.decor){const x=d.x-r.ox*TILE,y=d.y-r.oy*TILE;
  if(d.k==='+'){g.fillStyle=P.ol;g.beginPath();g.roundRect(x-7,y-17,14,18,[6,6,0,0]);g.fill();g.fillStyle=P.light;g.beginPath();g.roundRect(x-6,y-16,12,16,[5,5,0,0]);g.fill();g.fillStyle=P.hi;g.fillRect(x-5,y-15,4,1);g.fillStyle=P.dark;g.fillRect(x-1,y-12,2,7);g.fillRect(x-3,y-10,6,2);g.fillStyle=P.top2;g.fillRect(x-6,y-2,12,2)}
  if(d.k==='b'){g.fillStyle=P.ol;g.fillRect(x-2,y-50,4,50);g.fillStyle='#3a2a20';g.fillRect(x-1,y-50,2,50);g.fillStyle='#2a080e';g.beginPath();g.moveTo(x+1,y-48);g.lineTo(x+17,y-48);g.lineTo(x+17,y-22);g.lineTo(x+13,y-26);g.lineTo(x+9,y-18);g.lineTo(x+5,y-25);g.lineTo(x+1,y-21);g.fill();
   g.fillStyle='#6e1622';g.beginPath();g.moveTo(x+2,y-47);g.lineTo(x+16,y-47);g.lineTo(x+16,y-24);g.lineTo(x+13,y-27);g.lineTo(x+9,y-20);g.lineTo(x+5,y-26);g.lineTo(x+2,y-23);g.fill();
   g.fillStyle='#d8ccb0';g.fillRect(x+6,y-38,6,2);g.fillRect(x+6,y-41,1,3);g.fillRect(x+11,y-41,1,3);g.fillRect(x+8,y-40,2,2)}}
 r.canvas=c}

// ---------- Lighting ----------
function drawLighting(lights,dark,cx,cy){
 if(SET.light==='simple'){dark*=.6}
 if(dark>0.01){lg.globalCompositeOperation='source-over';lg.clearRect(0,0,VW,VH);lg.fillStyle=`rgba(4,2,8,${dark})`;lg.fillRect(0,0,VW,VH);
  lg.globalCompositeOperation='destination-out';
  for(const L of lights){const x=L.x-cx,y=L.y-cy;if(x<-L.r||y<-L.r||x>VW+L.r||y>VH+L.r)continue;const gr=lg.createRadialGradient(x,y,0,x,y,L.r);
   gr.addColorStop(0,`rgba(0,0,0,${L.i??1})`);gr.addColorStop(.55,`rgba(0,0,0,${(L.i??1)*.5})`);gr.addColorStop(1,'rgba(0,0,0,0)');lg.fillStyle=gr;lg.fillRect(x-L.r,y-L.r,L.r*2,L.r*2)}
  ctx.imageSmoothingEnabled=true;ctx.drawImage(lc,0,0);ctx.imageSmoothingEnabled=false}
 if(SET.light==='simple')return;
 ctx.globalCompositeOperation='lighter';
 for(const L of lights){if(!L.c)continue;const x=L.x-cx,y=L.y-cy;if(x<-L.r||y<-L.r||x>VW+L.r||y>VH+L.r)continue;const gr=ctx.createRadialGradient(x,y,0,x,y,L.r*.8);gr.addColorStop(0,L.c);gr.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=gr;ctx.fillRect(x-L.r,y-L.r,L.r*2,L.r*2)}
 ctx.globalCompositeOperation='source-over'}

// ---------- Sprite compositor: draws a character at 2x detail, then outlines it ----------
const SCREEN_CTX=cv.getContext('2d');   // sprites off camera are skipped only when drawing to the screen (tools draw elsewhere)
const SPR_R=2,SC=mkCanvas(560,360),scx=SC.getContext('2d'),SC2=mkCanvas(560,360),scx2=SC2.getContext('2d'),SC3=mkCanvas(560,360),scx3=SC3.getContext('2d');
function sprite(ex,ey,bw,bh,fn,o={}){const W=bw*SPR_R,H=bh*SPR_R,ax=bw/2,ay=bh-(o.foot??6);
 if(G.cull&&ctx===SCREEN_CTX){const c=G.cull,x0=ex-ax,y0=ey-ay;if(x0+bw<c.x||x0>c.x2||y0+bh<c.y||y0>c.y2)return}   // off camera: skip it
 scx.setTransform(1,0,0,1,0,0);scx.clearRect(0,0,W,H);scx.setTransform(SPR_R,0,0,SPR_R,(ax-ex)*SPR_R,(ay-ey)*SPR_R);
 const prev=ctx;ctx=scx;try{fn()}finally{ctx=prev}
 if(G.ghost){const g=G.ghost,dx=ex-ax,dy=ey-ay;scx2.setTransform(1,0,0,1,0,0);scx2.globalCompositeOperation='copy';scx2.drawImage(SC,0,0,W,H,0,0,W,H);scx2.globalCompositeOperation='source-in';scx2.fillStyle=g.c;scx2.fillRect(0,0,W,H);scx2.globalCompositeOperation='source-over';
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=g.a;ctx.drawImage(SC2,0,0,W,H,dx,dy,bw,bh);ctx.globalAlpha=g.a*.5;ctx.drawImage(SC,0,0,W,H,dx,dy,bw,bh);ctx.restore();return}   /* a Heroic echo: the shape in light, no outline */
 // Lighting pass: a pale rim on every upward-facing edge and a little shade toward the feet give the flat shapes volume.
 if(o.rim!==false){scx.setTransform(1,0,0,1,0,0);scx3.globalCompositeOperation='copy';scx3.drawImage(SC,0,0,W,H,0,0,W,H);scx3.globalCompositeOperation='source-in';scx3.fillStyle=o.rimC||areaRim();scx3.fillRect(0,0,W,H);
  scx3.globalCompositeOperation='destination-out';scx3.drawImage(SC,0,0,W,H,0,2,W,H);scx3.globalCompositeOperation='source-over';
  scx.globalCompositeOperation='source-atop';scx.globalAlpha=o.rimA??.42;scx.drawImage(SC3,0,0,W,H,0,0,W,H);scx.globalAlpha=1;
  const L=ctx===SCREEN_CTX&&atmoOn()?rimLight(ex,ey-bh*.4):null;
  if(L){scx3.globalCompositeOperation='copy';scx3.drawImage(SC,0,0,W,H,0,0,W,H);scx3.globalCompositeOperation='source-in';scx3.fillStyle=L.c;scx3.fillRect(0,0,W,H);
   scx3.globalCompositeOperation='destination-out';scx3.drawImage(SC,0,0,W,H,-L.dx*3,-L.dy*3,W,H);scx3.globalCompositeOperation='source-over';
   scx.globalCompositeOperation='source-atop';scx.globalAlpha=L.a;scx.drawImage(SC3,0,0,W,H,0,0,W,H);scx.globalAlpha=1}
  const sg=scx.createLinearGradient(0,H*.35,0,H);sg.addColorStop(0,'rgba(8,4,14,0)');sg.addColorStop(1,'rgba(8,4,14,.24)');scx.fillStyle=sg;scx.fillRect(0,0,W,H);scx.globalCompositeOperation='source-over'}
 // the outline: the silhouette shifted one world pixel each way, built small here so the screen gets two draws, not five
 scx2.setTransform(1,0,0,1,0,0);scx2.globalCompositeOperation='source-over';scx2.clearRect(0,0,W+SPR_R,H+SPR_R);
 for(const [ox,oy] of [[-1,0],[1,0],[0,-1],[0,1]])scx2.drawImage(SC,0,0,W,H,ox*SPR_R,oy*SPR_R,W,H);
 scx2.globalCompositeOperation='source-in';scx2.fillStyle=o.ol||'#07050a';scx2.fillRect(0,0,W,H);scx2.globalCompositeOperation='source-over';
 const dx=ex-ax,dy=ey-ay,a=o.alpha??1;ctx.globalAlpha=a;
 ctx.drawImage(SC2,0,0,W,H,dx,dy,bw,bh);ctx.drawImage(SC,0,0,W,H,dx,dy,bw,bh);
 if(o.flash&&SET.flash!==false){scx2.globalCompositeOperation='copy';scx2.drawImage(SC,0,0,W,H,0,0,W,H);scx2.globalCompositeOperation='source-in';scx2.fillStyle=o.flashC||'#fff6e8';scx2.fillRect(0,0,W,H);scx2.globalCompositeOperation='source-over';ctx.globalAlpha=a*.85;ctx.drawImage(SC2,0,0,W,H,dx,dy,bw,bh)}
 ctx.globalAlpha=1}
function seg(x,y,a,len,w,col){ctx.save();ctx.translate(x,y);ctx.rotate(-a);ctx.fillStyle=col;ctx.beginPath();ctx.roundRect(-w/2,-w*.3,w,len+w*.6,w*.45);ctx.fill();ctx.restore();return[x+Math.sin(a)*len,y+Math.cos(a)*len]}
function poly(pts,col){ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)ctx.lineTo(pts[i],pts[i+1]);ctx.closePath();ctx.fill()}
function circ(x,y,r,col){ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}
// ---------- Organic drawing primitives ----------
const _shadeC={};function shade(c,t){const k=c+t;return _shadeC[k]||(_shadeC[k]=t>0?mixC(c,'#ffffff',t):mixC(c,'#000000',-t))}
// Tapered limb from (x,y) along angle a (0 = down, + = forward): rounded ends, back side shaded, front side lit.
function tseg(x,y,a,len,w0,w1,col,sh=1){const S=Math.sin(a),Cc=Math.cos(a),ex=x+S*len,ey=y+Cc*len,r0=w0/2,r1=w1/2;
 const band=(f0,f1,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x+Cc*r0*f0,y-S*r0*f0);ctx.lineTo(ex+Cc*r1*f0,ey-S*r1*f0);ctx.lineTo(ex+Cc*r1*f1,ey-S*r1*f1);ctx.lineTo(x+Cc*r0*f1,y-S*r0*f1);ctx.fill()};
 ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,r0,0,7);ctx.fill();ctx.beginPath();ctx.arc(ex,ey,r1,0,7);ctx.fill();band(1,-1,col);
 if(sh&&col[0]==='#'){band(-1,-.3,shade(col,-.25));band(.35,.8,shade(col,.14))}return[ex,ey]}
// A tapered, curling strand (hair, mane, tatters): base (x,y), angle a, length, base width, total bend.
function strand(x,y,a,len,w,col,bend=0,n=6){const L=[],Rr=[];let px=x,py=y,an=a;
 for(let i=0;i<=n;i++){const f=i/n,hw=w*(1-f*.92)/2,S=Math.sin(an),Cc=Math.cos(an);L.push(px+Cc*hw,py-S*hw);Rr.push(px-Cc*hw,py+S*hw);px+=S*len/n;py+=Cc*len/n;an+=bend/n}
 const pts=L;for(let i=Rr.length-2;i>=0;i-=2)pts.push(Rr[i],Rr[i+1]);poly(pts,col)}
// Smooth closed shape through points (x0,y0,x1,y1,...), as a curve through the midpoints.
function blob(pts,col){const n=pts.length/2,P=i=>[pts[(i%n)*2],pts[(i%n)*2+1]];ctx.fillStyle=col;ctx.beginPath();
 let [ax,ay]=P(0),[bx,by]=P(1);ctx.moveTo((ax+bx)/2,(ay+by)/2);for(let i=1;i<=n;i++){const [cx,cy]=P(i),[dx,dy]=P(i+1);ctx.quadraticCurveTo(cx,cy,(cx+dx)/2,(cy+dy)/2)}ctx.fill()}
// Generic humanoid. Angles: 0 = straight down, positive = forward. Origin at feet, facing right.
// Pose springs (drawing only; hit timing never changes). pz(o,key,v) follows a target value v for owner o on o's own anim clock,
// so hitstop and slow motion hold it too. A jump at the start of a state (a wind-up, or the settle back to rest) eases in with a
// small overshoot and keeps coiling a little while held; a jump in the middle of a state (the strike) whips through with follow-through.
// Pass soft (a spring rate) for a plain gentle ease. pzP smooths a humanoid pose (lean, bob, legs, head); pzA a [angle,bend] arm.
const PZ_REST=['walk','recover','idle','kneel','prowl','float','swim','rest','chase','hover'];
function pz(o,key,v,soft){const S=o._pz||(o._pz={}),now=o.anim||0;let p=S[key];
 if(!p||!isFinite(p.x)||now<p.now-1){S[key]={x:v,v:0,tg:v,w:22,z:.62,dir:0,hold:0,wind:0,now};return v}
 let d=v-p.tg;if(Math.abs(d)>5){const n=Math.round(d/6.2832)*6.2832;p.x+=n;p.tg+=n;d-=n}   /* a spin wraps round instead of unwinding */
 const dt=Math.min(.05,now-p.now);if(dt<=0){if(Math.abs(d)>1e-6){p.x=p.tg=v;p.v=0}return p.x}   /* a still frame drawn twice (gallery, icons) shows the pose asked for */
 if(soft){p.w=soft;p.z=.8}else if(Math.abs(d)>.2){const fast=o.t>.07&&!o.kneel;p.w=fast?48:22;p.z=fast?.46:.62;p.dir=Math.sign(d);p.hold=0;p.wind=!fast&&!PZ_REST.includes(o.state)}
 p.tg=v;p.now=now;
 const g=v+(p.wind?p.dir*.14*(1-Math.exp(-p.hold*4)):0),n=Math.ceil(dt/.004),h=dt/n;
 for(let i=0;i<n;i++){p.v+=(-p.w*p.w*(p.x-g)-2*p.z*p.w*p.v)*h;p.x+=p.v*h}p.hold+=dt;return p.x}
function pzA(o,key,A){return[pz(o,key+'0',A[0]),pz(o,key+'1',A[1])]}
function pzP(o,P){if(!o)return P;P.bob=pz(o,'hb',P.bob||0,24);P.lean=pz(o,'hl',P.lean||0,22);P.headTilt=pz(o,'ht',P.headTilt||0,20);
 if(P.legF)P.legF=[pz(o,'lf0',P.legF[0],30),pz(o,'lf1',P.legF[1],30)];if(P.legB)P.legB=[pz(o,'lb0',P.legB[0],30),pz(o,'lb1',P.legB[1],30)];return P}
// a steel cuirass: a lit ridge, two belly lames, gold rivets and a gilt gorget (Loyalists, Captain Garran)
function plateChest(k){ctx.strokeStyle='#9aa0b4';ctx.lineWidth=.4*k;ctx.beginPath();ctx.moveTo(3*k,-10*k);ctx.quadraticCurveTo(3.9*k,-6*k,2.9*k,-2.2*k);ctx.stroke();
 ctx.strokeStyle='#2a2d36';ctx.lineWidth=.45*k;for(let i=0;i<2;i++){ctx.beginPath();ctx.moveTo(-3.6*k,(-4.2+i*1.6)*k);ctx.lineTo(3.8*k,(-4.6+i*1.6)*k);ctx.stroke()}
 for(let i=0;i<3;i++)circ(3.1*k,(-8.6+i*2.2)*k,.32*k,'#d8b860');R(-3.6*k,-10.8*k,7.6*k,.7*k,'#b8902a');R(-3.6*k,-10.8*k,7.6*k,.25*k,'#f0d080')}
function shd(c,t){return typeof c==='string'&&c.length===7&&c[0]==='#'?shade(c,t):c}
function humanoid(P,C){const hip=[0,-12*P.k+P.bob],k=P.k,lean=P.lean||0;
 const neck=[hip[0]+Math.sin(lean)*10*k,hip[1]-Math.cos(lean)*10*k],sh=[neck[0]-.5*k,neck[1]+1.5*k];
 const leg=(L,col,dx,front)=>{const kn=tseg(hip[0]+dx*k,hip[1],L[0],6*k,4*k,2.9*k,col);const ft=tseg(kn[0],kn[1],L[0]-L[1],6*k,2.9*k,2.1*k,front?(C.shin||col):(C.shinDk||C.shin&&shade(C.shin,-.18)||col));
  const bc=front?(C.boot||col):shd(C.boot||col,-.15);
  if(C.boot&&C.boot!==col){const bx=kn[0]+(ft[0]-kn[0])*.5,by=kn[1]+(ft[1]-kn[1])*.5;tseg(bx,by,L[0]-L[1],3.1*k,2.9*k,2.3*k,bc);ctx.fillStyle=shd(bc,.22);ctx.beginPath();ctx.ellipse(bx,by,1.55*k,.5*k,-(L[0]-L[1]),0,7);ctx.fill()}
  if(C.knee!==false){ctx.fillStyle=C.knee||shd(col,front?.14:-.04);ctx.beginPath();ctx.ellipse(kn[0]+.3*k,kn[1],1.35*k,1.5*k,0,0,7);ctx.fill();ctx.fillStyle=shd(col,front?.32:.1);ctx.beginPath();ctx.ellipse(kn[0]+.6*k,kn[1]-.5*k,.6*k,.45*k,0,0,7);ctx.fill()}ctx.fillStyle=bc;ctx.beginPath();ctx.moveTo(ft[0]-1.6*k,ft[1]+1.1*k);ctx.lineTo(ft[0]-1.4*k,ft[1]-1.2*k);ctx.quadraticCurveTo(ft[0]+1.4*k,ft[1]-1.3*k,ft[0]+3.4*k,ft[1]+.4*k);ctx.lineTo(ft[0]+3.4*k,ft[1]+1.1*k);ctx.fill();return ft};
 const arm=(A,col,front)=>{const el=tseg(sh[0]+(front?1:-1)*.8*k,sh[1],A[0],5*k,3*k,2.3*k,col);const fc=front?(C.fore||col):(C.foreDk||C.fore&&shade(C.fore,-.18)||col);const hd=tseg(el[0],el[1],A[0]-A[1],5*k,2.4*k,1.8*k,fc);
  if(C.bracer!==false){const u=.42;tseg(el[0]+(hd[0]-el[0])*u,el[1]+(hd[1]-el[1])*u,A[0]-A[1],2.2*k,2.65*k,2.25*k,C.bracer||shd(fc,-.28));}
  circ(sh[0]+(front?1:-1)*.8*k,sh[1]+.3*k,1.75*k,shd(col,front?.1:-.06));circ(hd[0],hd[1],1.35*k,C.hand||col);return hd};
 if(P.cape)P.cape(neck,sh);
 let hb=null;if(!P.shieldFront){hb=arm(P.armB,C.armUpDk||C.limbDk,false);P.backItem&&P.backItem(hb)}
 leg(P.legB,C.limbDk,-1.2,false);
 if(!P.robe&&C.skirt!==false)tseg(hip[0]-.9*k,hip[1]-.8*k,P.legB[0]*.5-.1,4.6*k,4.4*k,3.4*k,C.skirtDk||C.bodyDk);
 ctx.save();ctx.translate(hip[0],hip[1]);ctx.rotate(lean);
 if(P.robe){poly([-4.5*k,-10*k,4.5*k,-10*k,6.5*k,12*k-P.bob,-6.5*k,12*k-P.bob],C.robe);poly([-4.5*k,-10*k,-1*k,-10*k,-2*k,12*k-P.bob,-6.5*k,12*k-P.bob],C.robeDk||C.robe)}
 // torso: a curved chest tapering to the waist, back half in shadow, a lit edge down the front
 ctx.fillStyle=C.body;ctx.beginPath();ctx.moveTo(-3*k,.4*k);ctx.lineTo(3*k,.4*k);ctx.quadraticCurveTo(4.9*k,-5*k,4.2*k,-10.3*k);ctx.quadraticCurveTo(0,-11.7*k,-4.2*k,-10.3*k);ctx.quadraticCurveTo(-4.6*k,-5*k,-3*k,.4*k);ctx.fill();
 ctx.fillStyle=C.bodyDk;ctx.beginPath();ctx.moveTo(-3*k,.4*k);ctx.lineTo(-.9*k,.4*k);ctx.quadraticCurveTo(-1.8*k,-5*k,-1.2*k,-11*k);ctx.quadraticCurveTo(-3.2*k,-11*k,-4.2*k,-10.3*k);ctx.quadraticCurveTo(-4.6*k,-5*k,-3*k,.4*k);ctx.fill();
 ctx.strokeStyle=C.bodyHi;ctx.lineWidth=.8*k;ctx.beginPath();ctx.moveTo(2.6*k,-.6*k);ctx.quadraticCurveTo(4.1*k,-5*k,3.4*k,-9.6*k);ctx.stroke();
 if(C.folds!==false){ctx.strokeStyle=C.bodyDk;ctx.lineWidth=.5*k;ctx.beginPath();ctx.moveTo(.6*k,-3.2*k);ctx.quadraticCurveTo(2*k,-4.6*k,3.3*k,-3.9*k);ctx.moveTo(-.2*k,-5.9*k);ctx.quadraticCurveTo(1.4*k,-7.1*k,3*k,-6.6*k);ctx.stroke();
  ctx.fillStyle=C.bodyHi;ctx.globalAlpha=.35;ctx.beginPath();ctx.ellipse(2*k,-8.6*k,1.6*k,1*k,-.3,0,7);ctx.fill();ctx.globalAlpha=1}
 if(C.tabard)poly([-2*k,-8*k,2.6*k,-8*k,2.2*k,3*k,-1.6*k,3*k],C.tabard);
 ctx.fillStyle=C.belt||C.bodyDk;ctx.beginPath();ctx.moveTo(-3.4*k,-1.6*k);ctx.lineTo(3.5*k,-1.9*k);ctx.lineTo(3.4*k,0);ctx.lineTo(-3.2*k,.2*k);ctx.fill();if(C.buckle)R(1.6*k,-1.7*k,1.4*k,1.5*k,C.buckle);
 if(C.chest)C.chest(k);
 if(C.scarf){blob([-4.4*k,-10.2*k,-1*k,-12.4*k,3.6*k,-11.6*k,4.4*k,-9.6*k,.6*k,-9.4*k,-3.4*k,-8.6*k],C.scarfDk);blob([-3.6*k,-10.6*k,-.6*k,-12.2*k,3.4*k,-11.4*k,3.8*k,-10.2*k,.4*k,-10.2*k],C.scarf)}
 if(C.pauldron){ctx.fillStyle=shd(C.pauldron,-.2);ctx.beginPath();ctx.ellipse(-.3*k,-7.9*k,2.9*k,1.6*k,0,0,7);ctx.fill();ctx.fillStyle=shd(C.pauldron,-.08);ctx.beginPath();ctx.ellipse(-.4*k,-8.7*k,3.2*k,1.8*k,0,0,7);ctx.fill();
  ctx.fillStyle=C.pauldron;ctx.beginPath();ctx.ellipse(-.5*k,-9.6*k,3.4*k,2.2*k,0,0,7);ctx.fill();ctx.fillStyle=C.bodyHi;ctx.fillRect(-2*k,-11*k,3*k,.8*k);if(C.trim){ctx.strokeStyle=C.trim;ctx.lineWidth=.4*k;ctx.beginPath();ctx.ellipse(-.5*k,-9.6*k,3.2*k,2*k,0,.2,2.9);ctx.stroke()}circ(1.6*k,-9*k,.35*k,C.trim||C.bodyHi)}
 ctx.restore();
 if(!P.robe){leg(P.legF,C.limb,1.2,true);if(C.skirt!==false){const fl=tseg(hip[0]+.9*k,hip[1]-.8*k,P.legF[0]*.5+.05,4.4*k,4.4*k,3.2*k,C.skirt||C.body);ctx.fillStyle=C.belt||C.bodyDk;ctx.globalAlpha=.6;ctx.beginPath();ctx.ellipse(fl[0],fl[1],1.6*k,.45*k,-(P.legF[0]*.5),0,7);ctx.fill();ctx.globalAlpha=1}}
 if(P.collar)P.collar(neck,sh);
 ctx.save();ctx.translate(neck[0],neck[1]);ctx.rotate((P.headTilt||0)+lean*.4);if(P.hs)ctx.scale(P.hs,P.hs);P.head(k);ctx.restore();
 if(P.shieldFront){hb=arm(P.armB,C.armUpDk||C.limbDk,false);P.backItem&&P.backItem(hb)}
 const hf=arm(P.armF,C.armUp||C.limb,true);P.frontItem&&P.frontItem(hf);return{hip,neck,hf,hb}}

// ---------- Player ----------
// No armour: a travelling tunic, a crimson scarf and ash-white hair with a cold blue sheen. Gear can layer over this later.
const PC={skin:'#ecd0b8',skinDk:'#c99f88',hair:'#d4e0f2',hairHi:'#f7faff',hairDk:'#97aacb',hairDeep:'#62759b',
 tunic:'#34405a',tunicDk:'#232b3f',tunicHi:'#5a6c92',pants:'#3a3235',pantsDk:'#2a2427',boot:'#2c211c',wrap:'#d2c4aa',wrapDk:'#a89a82',belt:'#5e3c24',
 cape:'#9a1e2e',capeDk:'#560f1c',ember:'#ffb45e',bone:'#e2d6ba',armorDk:'#1c1f2a',armorHi:'#7c86a0',plate:'#454c62'};
function weaponShape(kind,a,len){ctx.save();ctx.rotate(a);
 if(kind==='greatsword'){R(-4,-1.5,4,3,'#3a2a1c');R(-1,-4.5,2,9,'#8a7a5a');poly([1,-2.4,len,-2,len+4,0,len,2,1,2.4],'#a89a80');R(1,-2.2,len,1,'#ece0c4');R(3,-.3,len-4,.6,'#7a6e5a')}
 else if(kind==='spear'){R(-8,-1,len+6,2,'#5a4430');R(-8,-1,len+6,.6,'#7a6040');poly([len-4,-2.4,len+5,0,len-4,2.4],'#d8d2c0');R(len-4,-.4,8,.8,'#fffaf0')}
 else if(kind==='daggers'){R(-2.4,-.8,2.6,1.6,'#3a2a1c');R(.1,-2,1,4,'#8a7a5a');poly([1,-1.1,len,-.7,len+2.6,0,len,.7,1,1.1],'#c4cad4');R(1,-.95,len,.5,'#f4f6fa')}
 else if(kind==='scythe'){R(-7,-.9,len+8,1.8,'#4a3828');R(-7,-.9,len+8,.5,'#6e5640');R(len-1,-1.6,2.4,3.2,'#2a2a30');poly([len+1,-1.2,len-3,-7,len-11,-10.5,len-19,-10,len-10,-6.4,len-2,1],'#d6e2ec');poly([len-1,-2,len-5,-7,len-12,-9.6,len-17,-9.6,len-11,-7.6,len-3,-1],'#f6fbff');R(len-15,-10.2,6,.6,'#ffffff')}
 else if(kind==='fists'){blob([-2.6,-2.4,2.2,-2.8,3.4,-.6,3,2.4,-1.4,2.8,-2.8,.8],'#3a2c26');R(-2.2,-2.6,4.4,.8,'#5a4436');for(let i=0;i<3;i++){circ(2.6,-1.6+i*1.4,.75,'#ffb060');circ(2.8,-1.6+i*1.4,.35,'#fff0c0')}ctx.globalCompositeOperation='lighter';circ(2.6,0,2.6,'rgba(255,140,60,.25)');ctx.globalCompositeOperation='source-over'}
 else if(kind==='bow'){ctx.strokeStyle='#6a4a2a';ctx.lineWidth=1.8;ctx.beginPath();ctx.arc(0,0,9,-1.3,1.3);ctx.stroke();ctx.strokeStyle='#e8e0d0';ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(2.4,-8.7);ctx.lineTo(2.4,8.7);ctx.stroke()}
 else{R(-3.4,-.9,3.4,1.8,'#3a2a1c');for(let i=0;i<3;i++)R(-3+i*1.1,-.9,.45,1.8,'#5a4430');circ(-3.8,0,1.1,'#b8904a');circ(-4,-.3,.4,'#f0d080');
  R(-.6,-3.4,1.8,6.8,'#8a7444');circ(.3,-3.6,.8,'#b8904a');circ(.3,3.6,.8,'#b8904a');R(-.2,-3.2,.5,6.4,'#d8c080');
  poly([1,-1.5,len,-1.1,len+3.4,0,len,1.1,1,1.5],'#a8a294');poly([1,-1.5,len,-1.1,len+3.4,0,len*.6,-.2,1,-.2],'#d4cec0');R(1.6,-.25,len*.72,.5,'#6e6a62');R(1,-1.35,len,.45,'#fbf6ea');R(len+.6,-.5,1.4,.5,'#ffffff')}
 ctx.restore()}
function shieldShape(up,k){ctx.save();ctx.rotate(up?0:.2);poly([-3,-6,4,-6,4,2,.5,6,-3,2],PC.armorDk);poly([-2.2,-5.2,3.2,-5.2,3.2,1.6,.5,5,-2.2,1.6],'#3e4456');poly([-1,-4,2,-4,2,1,.5,3,-1,1],'#2a1418');R(-.2,-3,1.4,4,'#5a2a20');R(-2.2,-5.2,5.4,.8,PC.armorHi);ctx.restore()}
function slashFx(kind,k,big){ctx.save();ctx.globalCompositeOperation='lighter';const al=Math.max(0,1-k);
 if(kind==='t'){const L=big?70:48;const g=ctx.createLinearGradient(4,0,4+L,0);g.addColorStop(0,'rgba(255,160,80,0)');g.addColorStop(.5,`rgba(255,235,210,${.75*al})`);g.addColorStop(1,`rgba(255,255,255,${al})`);
  ctx.fillStyle=g;const e=L*(.55+.45*Math.min(1,k*2));ctx.beginPath();ctx.moveTo(4,-18.5);ctx.lineTo(4+e,-15.8);ctx.lineTo(4+e+7,-14.5);ctx.lineTo(4+e,-13.2);ctx.lineTo(4,-10.5);ctx.fill()}
 else if(kind==='air'){ctx.fillStyle=`rgba(255,245,230,${.7*al})`;ctx.beginPath();ctx.arc(1,-14,30,0,Math.PI*2);ctx.arc(1,-14,21,Math.PI*2,0,true);ctx.fill()}
 else if(kind==='spin'){const e=Math.min(1,k*1.6),r=44;ctx.fillStyle=`rgba(225,240,255,${.55*al})`;ctx.beginPath();ctx.ellipse(1,-17,r,r*.42,0,0,Math.PI*2);ctx.ellipse(1,-17,r-11,r*.42-6,0,Math.PI*2,0,true);ctx.fill();
  ctx.strokeStyle=`rgba(255,255,255,${al})`;ctx.lineWidth=1.4;ctx.beginPath();ctx.ellipse(1,-17,r-1,r*.42-.5,0,e*6.28-1.6,e*6.28);ctx.stroke()}
 else if(kind==='p'||kind==='p2'||kind==='blast'){const B=kind==='blast',x0=B?26:19,y0=kind==='p2'?-16:-15,s=(B?16:8)*(.6+.4*Math.min(1,k*3));   /* a punch lands: a starburst at the knuckles */
  ctx.fillStyle=`rgba(255,220,160,${.8*al})`;ctx.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5,rr=i%2?s*.4:s;ctx.lineTo(x0+Math.cos(a)*rr,y0+Math.sin(a)*rr*.8)}ctx.fill();ctx.fillStyle=`rgba(255,255,255,${al})`;ctx.beginPath();ctx.arc(x0,y0,s*.28,0,7);ctx.fill();
  if(B){ctx.strokeStyle=`rgba(255,170,90,${al})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(x0,y0,s*1.4*(.5+k),0,7);ctx.stroke()}}
 else if(kind==='upper'){const g=ctx.createLinearGradient(0,-4,0,-58);g.addColorStop(0,'rgba(255,160,80,0)');g.addColorStop(1,`rgba(255,240,215,${.85*al})`);ctx.fillStyle=g;const h=58*Math.min(1,k*2.2);ctx.beginPath();ctx.moveTo(8,-4);ctx.quadraticCurveTo(20,-h*.5,12,-h);ctx.lineTo(16,-h+4);ctx.quadraticCurveTo(26,-h*.5,14,-4);ctx.fill()}
 else if(kind==='x'){slashFx('d',k,big);slashFx('d2',Math.max(0,k-.08),big)}
 else{const B=kind.startsWith('big')||kind==='reap',D=kind==='d'||kind==='d2',S=kind==='sc'||kind==='sc2',R0=kind==='reap'?62:S?56:D?27:B?52:40,th=kind==='reap'?22:S?11:D?9:B?20:15,up=kind==='h2'||kind==='big2'||kind==='rise'||kind==='d2'||kind==='sc2';const r=kind==='rise'?R0+8:R0,cy=kind==='rise'?-18:S?-16:D?-14:-13;
  const a0=up?(S?2.3:1.5):(S?-2.6:-1.75),sw=(up?-1:1)*(S?4.6:3.25),e=1-(1-Math.min(1,k*1.7))**3,a1=a0+sw*e,a0b=a0+sw*Math.max(0,e-.7);   /* the scythe sweeps on round behind you */
  // soft outer glow, then the crescent, then a thin white-hot core along its outer edge (the afterimage fades from the tail)
  ctx.beginPath();ctx.arc(3,cy,r+3,a0b,a1,sw<0);ctx.arc(7,cy,r-th-2,a1,a0b,sw>0);ctx.closePath();ctx.fillStyle=`rgba(255,170,90,${.12*al})`;ctx.fill();
  ctx.beginPath();ctx.arc(3,cy,r,a0b,a1,sw<0);ctx.arc(9,cy,r-th,a1,a0b,sw>0);ctx.closePath();const g=ctx.createRadialGradient(3,cy,r-th,3,cy,r);g.addColorStop(0,`rgba(255,150,70,${.15*al})`);g.addColorStop(.5,`rgba(255,236,215,${.75*al})`);g.addColorStop(1,`rgba(255,255,255,${al})`);ctx.fillStyle=g;ctx.fill();
  ctx.strokeStyle=`rgba(255,255,255,${al})`;ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(3,cy,r-1,a0+sw*Math.max(0,e-.35),a1,sw<0);ctx.stroke()}
 ctx.restore()}
function playerPose(p){const st=p.state==='spiked'?'hurt':p.state,t=p.anim,P={k:1,bob:0,lean:.06,legF:[.12,.15],legB:[-.12,.15],armF:[.35,.55],armB:[-.15,.7],wa:1.2,headTilt:0,shieldFront:false};
 const run=p.onGround&&Math.abs(p.vx)>14&&(st==='normal'||st==='block');
 if(run){const ph=p.runPh,k=Math.min(1,Math.abs(p.vx)/RUN);P.legF=[Math.sin(ph)*.8*k,(Math.max(0,-Math.cos(ph))*1.3+.15)*k];P.legB=[Math.sin(ph+Math.PI)*.8*k,(Math.max(0,-Math.cos(ph+Math.PI))*1.3+.15)*k];
  P.bob=-Math.abs(Math.sin(ph))*1.4*k+.6;P.lean=.24*k;P.armB=[-Math.sin(ph)*.7*k,.8];P.armF=[Math.sin(ph)*.5*k+.4,.9];P.wa=.4;P.headTilt=-.1}
 else if(!p.onGround){if(p.vy<-60){P.legF=[.9,1.5];P.legB=[-.1,.7];P.armB=[-1,.5];P.armF=[1.1,.8];P.wa=-.2}else{P.legF=[.45,.5];P.legB=[-.35,.4];P.armB=[-1.4,.4];P.armF=[1.3,.5];P.wa=.2}P.lean=.12}
 else{P.bob=Math.sin(t*2.4)*.5;P.armF=[.35+Math.sin(t*2.4)*.04,.6]}
 if(p.swim&&(st==='normal'||st==='swimdash')){const k=Math.sin(t*(st==='swimdash'?16:7));P.lean=Math.abs(p.vx)>20||st==='swimdash'?.75:.25;P.legF=[.5+k*.35,.4];P.legB=[-.2-k*.35,.4];P.armF=[1.2+k*.3,.3];P.armB=[-1.1-k*.3,.3];P.bob=Math.sin(t*2)*1;P.wa=.5}
 if(p.wallT>0&&!p.onGround&&st==='normal'){P.lean=-.25;P.armF=[2.6,.3];P.armB=[2.2,.5];P.legF=[.9,1];P.legB=[.4,.8]}
 if(st==='grapple'){P.armF=[2.2,.1];P.armB=[-.6,.6];P.legF=[.6,.9];P.legB=[-.3,.6];P.lean=.2}
 if(st==='block'){P.shieldFront=true;P.armB=[1.45,.3];P.legF=[.35,.55];P.legB=[-.35,.4];P.bob+=1;P.lean=.12;P.armF=[.1,1.2];P.wa=1.5}
 if(st==='attack'){const d=p.atk,tt=p.t,w=d.w,a=d.a,arc=d.arc;const q=tt<w?0:tt<w+a?(tt-w)/a:1,e=1-(1-q)**3,pre=Math.min(1,tt/Math.max(.01,w));
  P.legF=[.55,.4];P.legB=[-.55,.25];P.bob=1;
  if(arc==='t'||arc==='p'||arc==='blast'){P.armF=[lerp(.4,1.6,e)-.3*(1-pre)*(q===0),lerp(1.5,0,e)];P.wa=0;P.lean=lerp(-.05,arc==='blast'?.5:.35,e);if(arc!=='t')P.armB=[.6,1.6]}
  else if(arc==='p2'){P.armB=[lerp(.4,1.6,e),lerp(1.5,0,e)];P.armF=[.9,1.7];P.wa=.4;P.lean=lerp(-.05,.38,e)}   /* the other fist */
  else if(arc==='upper'){P.armF=[lerp(.2,3,e),lerp(1.6,.2,e)];P.wa=lerp(.6,-1.5,e);P.lean=lerp(.4,-.2,e);P.legF=[.5,.7];P.bob=lerp(2.5,-1.5,e)}
  else if(arc==='spin'){P.armF=[1.55,.15];P.armB=[-1.4,.3];P.wa=-2.3+e*6.28;P.lean=.08;P.legF=[.7,.5];P.legB=[-.7,.3]}
  else if(arc==='x'){P.armF=[lerp(2.9,.6,e),.25];P.armB=[lerp(.6,2.6,e),.3];P.wa=lerp(-2.2,1.3,e);P.lean=lerp(-.05,.4,e)}
  else if(arc==='h2'||arc==='big2'||arc==='d2'||arc==='sc2'){P.armF=[lerp(.4,3.1,e),.25];P.wa=lerp(1.5,-1.9,e);P.lean=lerp(.3,-.05,e)}
  else if(arc==='air'){P.armF=[1.6,.2];P.wa=-2.3+e*6.28;P.legF=[1,1.4];P.legB=[.2,1]}
  else if(arc==='rise'){P.armF=[lerp(.3,3.2,e),lerp(.6,.1,e)];P.wa=lerp(1.6,-1.7,e);P.lean=lerp(.35,-.15,e);P.legF=[.5,.6];P.legB=[-.6,.3];P.bob=lerp(2,-1,e)}
  else{P.armF=[lerp(3.5,.9,e),lerp(.4,.2,e)];P.wa=lerp(-2.5,1.15,e);P.lean=lerp(-.12,.32,e);if(q===0){P.armF=[lerp(.9,3.5,pre),.4];P.wa=lerp(.8,-2.5,pre)}}}
 if(st==='attack'&&p.atk.heavy&&p.t<p.atk.w){P.lean-=.18;P.bob+=1.2}  // heavy wind-up: rear back further
 if(st==='plunge'||st==='plungeR'){P.armF=[.25,.05];P.wa=1.45;P.legF=st==='plunge'?[.9,1.6]:[.7,1.2];P.legB=st==='plunge'?[-.2,1.1]:[-.5,.6];P.lean=.1;P.bob=st==='plungeR'?2:0}
 if(st==='skill'){P.armF=[1.4,.3];P.wa=p.skillA??0;P.lean=.3}
 if(st==='art')artPose(P,p);
 if(st==='kneel'){P.legF=[1.5,2.6];P.legB=[-.3,.1];P.bob=4.5;P.armB=[.7,1.3];P.armF=[.35,.5];P.wa=1.57;P.headTilt=.5;P.lean=.3}   // the sword planted point-down
 if(st==='heal'){P.legF=[1.3,2.2];P.legB=[-.3,.1];P.bob=4;P.armB=[2.6,1.2];P.armF=[1.9,1.7];P.wa=1.3;P.headTilt=.3;P.lean=.2}
 if(st==='hurt'){P.lean=-.35;P.armF=[-.6,.4];P.armB=[-1,.3];P.headTilt=-.3;P.legF=[.4,.3];P.legB=[-.2,.2]}
 if(st==='bow'){P.armF=[1.6,0];P.armB=[1.5,-.1];P.lean=.05}
 return P}
// Verlet chain: node 0 pinned at (ax,ay); bias pushes the chain back and up so hair flows instead of hanging like rope.
function chainStep(c,ax,ay,L,dt,wind,bx,by,floorY){c[0].x=ax;c[0].y=ay;
 for(let i=1;i<c.length;i++){const q=c[i],f=1-i/c.length,vx=(q.x-q.px)*.88,vy=(q.y-q.py)*.88;q.px=q.x;q.py=q.y;q.x+=vx+(wind*60+bx*f)*dt*dt;q.y+=vy+(520+by*f)*dt*dt}
 for(let it=0;it<3;it++)for(let i=1;i<c.length;i++){const a=c[i-1],b=c[i],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,ff=(d-L)/d;b.x-=dx*ff;b.y-=dy*ff}
 if(floorY!=null)for(const q of c)if(q.y>floorY)q.y=floorY}
// A roll: dip (crouch), tumble (tucked, one full turn over the shoulder), rise. ang is the body's rotation; tuck 0..1.
function rollPose(p){const k=Math.min(1,p.t/ROLL_T),u=clamp((k-.14)/.7,0,1),e=u<.5?2*u*u:1-2*(1-u)**2;return{k,ang:e*Math.PI*2,tuck:Math.sin(Math.min(1,k/.92)*Math.PI)}}
function headAnchor(p){const st=p.state;if(st==='roll'){const R=rollPose(p),lx=2.5,ly=-7+R.tuck*1.5,c=Math.cos(R.ang),s=Math.sin(R.ang);return[p.cx+p.face*(c*lx-s*ly),p.by-8+(s*lx+c*ly)]}if(p.dead||st==='dead')return[p.cx+p.face*5,p.by-4];
 return[p.cx-p.face*1.6,p.by-27+(st==='heal'?5:st==='block'||st==='attack'?1:0)+(st==='hurt'?1:0)]}
function updateCape(p,dt){const ax=p.cx-p.face*2,ay=p.by-20+(p.state==='heal'?4:0)-(p.state==='roll'?-9:0);if(!p.cape){p.cape=[];for(let i=0;i<7;i++)p.cape.push({x:ax,y:ay+i*3,px:ax,py:ay+i*3})}
 {const [hx,hy]=headAnchor(p),wind=Math.sin(G.time*1.3+p.cx*.01)*3;if(!p.hair)p.hair=[0,1,2].map(j=>{const c=[];for(let i=0;i<(j===1?7:6);i++)c.push({x:hx,y:hy+i*1.5,px:hx,py:hy+i*1.5});return c});
  // three locks fall down the back of the head; they trail behind on their own when you run, jump or roll
  p.hair.forEach((c,j)=>chainStep(c,hx-p.face*(.8+j*.5),hy-1.6+j*1.5,1.7,dt,wind,-p.face*(110-j*25),-(200-j*40),p.by-1))}
 const c=p.cape;c[0].x=ax;c[0].y=ay;const wind=Math.sin(G.time*1.7)*6-p.vx*.02;
 for(let i=1;i<c.length;i++){const q=c[i],vx=(q.x-q.px)*.9,vy=(q.y-q.py)*.9;q.px=q.x;q.py=q.y;q.x+=vx+wind*dt*dt*60;q.y+=vy+520*dt*dt}
 for(let it=0;it<3;it++)for(let i=1;i<c.length;i++){const a=c[i-1],b=c[i],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,L=3.1,f=(d-L)/d;b.x-=dx*f;b.y-=dy*f}
 for(let i=1;i<c.length;i++){const q=c[i];if(q.y>p.by-1)q.y=p.by-1;const fx=p.cx-p.face*(1+i*.4);if(p.face>0?q.x>fx:q.x<fx)q.x=fx}}
function chainShape(c,w0,w1,col,notch){const L=[],Rr=[],n=c.length;for(let i=0;i<n;i++){const w=w0+(w1-w0)*i/(n-1);const a=c[Math.max(0,i-1)],b=c[Math.min(n-1,i+1)];const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1;
  L.push(c[i].x-dy/d*w,c[i].y+dx/d*w);Rr.push(c[i].x+dy/d*w,c[i].y-dx/d*w)}const pts=L.slice();if(notch){const e=c[n-1],f=c[n-2];pts.push(e.x*.6+f.x*.4,e.y*.6+f.y*.4)}for(let i=Rr.length-2;i>=0;i-=2)pts.push(Rr[i],Rr[i+1]);poly(pts,col)}
function drawHairWorld(p){const h=p.hair;if(!h)return;const C=PC;chainShape(h[2],1.9,.3,C.hairDeep);chainShape(h[0],2.1,.35,C.hairDk);chainShape(h[1],2,.3,C.hair);
 const m=h[1];ctx.strokeStyle=C.hairHi;ctx.lineWidth=.55;ctx.beginPath();ctx.moveTo(m[0].x,m[0].y-.6);for(let i=1;i<m.length-2;i++)ctx.lineTo(m[i].x,m[i].y-.6);ctx.stroke()}
function drawCapeWorld(p){const c=p.cape;if(!c)return;chainShape(c,1.5,.9,PC.capeDk,true);const L=[],Rr=[];for(let i=0;i<c.length;i++){const w=.9+i*.08;const a=c[Math.max(0,i-1)],b=c[Math.min(c.length-1,i+1)];const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1;
  L.push(c[i].x-dy/d*w,c[i].y+dx/d*w);Rr.push(c[i].x+dy/d*w,c[i].y-dx/d*w)}
 const p2=[];for(let i=0;i<L.length;i+=2)p2.push((L[i]*.35+c[i/2].x*.65),(L[i+1]*.35+c[i/2].y*.65));for(let i=Rr.length-2;i>=0;i-=2)p2.push(Rr[i],Rr[i+1]);poly(p2,PC.cape)}
function playerHead(k,C=PC){const bl=Math.sin(G.time*.9)>.985;
 R(-.9,-1.6,2.4,2.6,C.skinDk);                                                     // neck
 ctx.fillStyle=C.skin;ctx.beginPath();ctx.moveTo(-2.6,-1.6);ctx.quadraticCurveTo(-3.6,-7.6,.6,-7.8);ctx.quadraticCurveTo(3.8,-7.6,3.7,-4.6);
 ctx.lineTo(4.5,-3.3);ctx.lineTo(3.6,-2.9);ctx.quadraticCurveTo(3.5,-1.4,2,-.9);ctx.quadraticCurveTo(-.4,-.4,-2.6,-1.6);ctx.fill();   // skull, brow, nose, jaw
 ctx.fillStyle=C.skinDk;ctx.beginPath();ctx.moveTo(-1.2,-1.1);ctx.quadraticCurveTo(1.4,-.6,2.6,-1.3);ctx.lineTo(2.2,-.9);ctx.quadraticCurveTo(.2,-.3,-1.2,-1.1);ctx.fill();
 R(2,-4.5,1.2,bl?.4:1.1,'#1c1622');if(!bl)R(2.6,-4.5,.5,.5,C.ember);R(1.7,-5.4,1.8,.45,C.hairDk); // eye with an ember glint, brow
 // hair: a swept cap with a ragged fringe over the brow and a lock falling past the ear
 ctx.fillStyle=C.hairDk;ctx.beginPath();ctx.moveTo(-3.6,-1.4);ctx.quadraticCurveTo(-5.2,-6,-1.6,-8.6);ctx.lineTo(-.4,-4);ctx.fill();
 ctx.fillStyle=C.hair;ctx.beginPath();ctx.moveTo(-3.4,-2.6);ctx.quadraticCurveTo(-4.4,-8.8,.8,-8.9);ctx.quadraticCurveTo(4.8,-8.7,4.4,-5.2);
 ctx.lineTo(3.5,-5.9);ctx.lineTo(3.1,-4.6);ctx.lineTo(2.3,-6.1);ctx.lineTo(1.2,-4.9);ctx.lineTo(.6,-6.3);ctx.lineTo(-.6,-4.6);ctx.lineTo(-1.2,-2.2);ctx.fill();
 strand(-.6,-5,.15,5.2,1.6,C.hairDk,-.5,4);strand(-.2,-5.4,.05,4.4,1.1,C.hair,-.6,4);
 ctx.strokeStyle=C.hairHi;ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(-2.6,-6.6);ctx.quadraticCurveTo(.2,-8.6,3,-7.6);ctx.stroke()}
// How each armour (ARMOUR, 30_entities.js) changes the body: colour overrides for the humanoid rig, plus a chest
// detail drawn in the torso's own space. The scarf and the ash-white hair always show; no armour has a helmet.
const ARMOUR_LOOK={
 ashcloth:{body:'#6e665c',bodyDk:'#4c463f',bodyHi:'#9a9082',armUp:'#6e665c',armUpDk:'#4c463f',fore:'#d8ccb4',foreDk:'#b0a48c',
  chest:k=>{ctx.strokeStyle='#8e8474';ctx.lineWidth=.7*k;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-3.8*k,(-9+i*2.2)*k);ctx.lineTo(3.8*k,(-7.6+i*2.2)*k);ctx.stroke()}}},
 oilskin:{body:'#2c3836',bodyDk:'#1c2624',bodyHi:'#5a7a74',armUp:'#2c3836',armUpDk:'#1c2624',limb:'#2a2e2c',tabard:'#232e2c',
  chest:k=>{R(-.5*k,-10*k,1*k,10*k,'#3e4e4a');for(let i=0;i<3;i++)circ(1.6*k,(-8+i*2.6)*k,.45*k,'#b0986a')}},
 brigandine:{body:'#5e2e24',bodyDk:'#3e1c16',bodyHi:'#9a5a40',armUp:'#5e2e24',armUpDk:'#3e1c16',pauldron:'#6c6e76',shin:'#4c4e56',fore:'#4a3a30',foreDk:'#382a22',
  chest:k=>{for(let r=0;r<4;r++)for(let c=0;c<3;c++)circ((-2.4+c*2.2+(r%2)*.6)*k,(-9+r*2.3)*k,.38*k,'#c8c0a8')}},
 penitent:{body:'#6a7078',bodyDk:'#474c54',bodyHi:'#b4bcc8',armUp:'#6a7078',armUpDk:'#474c54',fore:'#5a6068',foreDk:'#464a52',tabard:'#c8ccd2',
  chest:k=>{ctx.fillStyle='rgba(30,34,40,.45)';for(let r=0;r<5;r++)for(let c=0;c<4;c++)ctx.fillRect((-3.4+c*1.9+(r%2)*.9)*k,(-10+r*2)*k,.7*k,.7*k);ctx.strokeStyle='#5a3a44';ctx.lineWidth=.7*k;ctx.beginPath();ctx.arc(.3*k,-5.6*k,1.5*k,0,7);ctx.stroke()}},
 bellward:{body:'#7a808c',bodyDk:'#4a4e58',bodyHi:'#d0d6e0',armUp:'#6e7480',armUpDk:'#464a54',pauldron:'#8a909c',fore:'#5a5e68',foreDk:'#464a54',shin:'#6a707a',limb:'#3e3a3c',belt:'#7a5a2a',buckle:'#d8a850',
  chest:k=>{ctx.strokeStyle='#b08a4a';ctx.lineWidth=.8*k;ctx.beginPath();ctx.moveTo(-3.6*k,-10*k);ctx.quadraticCurveTo(0,-6*k,3.8*k,-10*k);ctx.stroke();ctx.beginPath();ctx.moveTo(.2*k,-8*k);ctx.lineTo(.2*k,-1.6*k);ctx.stroke();R(1.6*k,-9*k,1.4*k,6*k,'rgba(255,255,255,.18)')}},
 loyalist:{body:'#2a2a32',bodyDk:'#18181e',bodyHi:'#7a7a8a',armUp:'#2a2a32',armUpDk:'#18181e',pauldron:'#34343e',fore:'#26262e',foreDk:'#1a1a20',shin:'#2e2e36',limb:'#26222a',belt:'#3a2a1a',buckle:'#d8b050',
  chest:k=>{ctx.strokeStyle='#c8a050';ctx.lineWidth=.7*k;ctx.beginPath();ctx.moveTo(-3.8*k,-10.2*k);ctx.lineTo(3.9*k,-10.2*k);ctx.moveTo(-3.2*k,-1*k);ctx.quadraticCurveTo(.2*k,-4.4*k,3.4*k,-1*k);ctx.stroke();R(1.8*k,-9.4*k,1.2*k,7*k,'rgba(200,200,230,.12)')}}};
// the traveller's baldric: a leather strap from shoulder to hip with a brass buckle, and a pouch on the belt
function playerStrap(k){ctx.strokeStyle='#3e2618';ctx.lineWidth=1.3*k;ctx.beginPath();ctx.moveTo(3.4*k,-10.2*k);ctx.quadraticCurveTo(.4*k,-6*k,-3.2*k,-1.8*k);ctx.stroke();
 ctx.strokeStyle='#6e4a2c';ctx.lineWidth=.4*k;ctx.beginPath();ctx.moveTo(3.6*k,-10*k);ctx.quadraticCurveTo(.7*k,-6*k,-2.9*k,-2*k);ctx.stroke();
 R(.4*k,-6.6*k,1.5*k,1.5*k,'#b8904a');R(.7*k,-6.3*k,.9*k,.9*k,'#3e2618');R(.4*k,-6.6*k,1.5*k,.35*k,'#f0d080');
 ctx.fillStyle='#4a2e1c';ctx.beginPath();ctx.roundRect(-4.4*k,-1.8*k,2.4*k,2.8*k,.6*k);ctx.fill();R(-4.4*k,-1.8*k,2.4*k,.8*k,'#6a4428');circ(-3.2*k,-.9*k,.3*k,'#c8a060');
 ctx.strokeStyle=PC.tunicHi;ctx.globalAlpha=.5;ctx.lineWidth=.3*k;ctx.setLineDash([.6*k,.5*k]);ctx.beginPath();ctx.moveTo(-3.4*k,-9.6*k);ctx.quadraticCurveTo(0,-8.4*k,3.6*k,-9.6*k);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1}
function playerColors(C){const base={limb:C.pants,limbDk:C.pantsDk,shin:C.boot,shinDk:shade(C.boot,-.2),body:C.tunic,bodyDk:C.tunicDk,bodyHi:C.tunicHi,belt:C.belt,buckle:C.ember,boot:'#1e1612',
  fore:C.wrap,foreDk:C.wrapDk,hand:C.skin,armUp:C.tunic,armUpDk:C.tunicDk,scarf:C.cape,scarfDk:C.capeDk,bracer:'#4a3222',chest:playerStrap},L=ARMOUR_LOOK[G.save&&G.save.armour];
 if(!L)return base;const o=Object.assign(base,L);if(L.shin&&!L.shinDk)o.shinDk=shade(L.shin,-.2);if(L.limb&&!L.limbDk)o.limbDk=shade(L.limb,-.2);return o}
function drawPlayerBody(p){const C=PC;const P=playerPose(p);const W=G.save.weapon,len=WEAPON_LEN[W]??13;
 const sq=p.squash||0;ctx.save();ctx.translate(p.cx,p.by);
 if(p.state==='roll'){const R=rollPose(p),tk=R.tuck;ctx.scale(p.face,1);ctx.translate(0,-8);ctx.rotate(R.ang);ctx.translate(0,8);
  humanoid({k:1,bob:2+tk*4.5,lean:.25+tk*.75,headTilt:tk*.5,legF:[lerp(.5,2.1,tk),lerp(.6,2.7,tk)],legB:[lerp(-.2,1.6,tk),lerp(.5,2.4,tk)],armF:[lerp(.8,1.5,tk),lerp(.6,1.4,tk)],armB:[lerp(.4,1.1,tk),lerp(.5,1.2,tk)],
   head:playerHead,backItem:hb=>{ctx.save();ctx.translate(hb[0],hb[1]-1);shieldShape(false,1);ctx.restore()},frontItem:hf=>{ctx.save();ctx.translate(hf[0],hf[1]);weaponShape(G.save.weapon,2.5,WEAPON_LEN[G.save.weapon]??13);ctx.restore()}},
   playerColors(C));
  ctx.restore();return}
 if(p.dead){ctx.scale(p.face,1);ctx.fillStyle=C.capeDk;ctx.beginPath();ctx.ellipse(-3,-1.6,10,2,0,0,7);ctx.fill();
  ctx.fillStyle=C.pants;ctx.beginPath();ctx.roundRect(-13,-3.4,8,3.2,1.4);ctx.fill();ctx.fillStyle=C.tunic;ctx.beginPath();ctx.roundRect(-6,-5,11,4.6,2);ctx.fill();
  ctx.fillStyle=C.skin;ctx.beginPath();ctx.arc(7.2,-3.4,2.9,0,7);ctx.fill();strand(5,-5.6,-1.9,9,2.6,C.hairDk,.5,5);strand(5.4,-5.2,-1.6,8,2,C.hair,.4,5);
  R(-15,-1.4,1.4,1.4,C.boot);R(-22,-1.2,9,1.4,'#9a948a');ctx.restore();return}
 ctx.scale(p.face*(1+sq*.5),1-sq);ctx.translate(-p.cx,-p.by);ctx.translate(p.cx,p.by);
 humanoid(Object.assign(P,{
  head:playerHead,
  backItem:hb=>{ctx.save();ctx.translate(hb[0]+(P.shieldFront?1.5:0),hb[1]-1);shieldShape(P.shieldFront,1);ctx.restore()},
  frontItem:hf=>{ctx.save();ctx.translate(hf[0],hf[1]);if(p.state==='bow')weaponShape('bow',0,0);else weaponShape(W,P.wa,len);
   if(p.state==='attack'&&p.atk.heavy&&p.t>p.atk.w-.12&&p.t<p.atk.w){const tx=Math.cos(P.wa)*len,ty=Math.sin(P.wa)*len,g=1-(p.atk.w-p.t)/.12;ctx.globalCompositeOperation='lighter';circ(tx,ty,2.6*g,'rgba(255,220,160,.5)');R(tx-4*g,ty-.3,8*g,.6,'#fff6e0');R(tx-.3,ty-4*g,.6,8*g,'#fff6e0');ctx.globalCompositeOperation='source-over'}
   if(p.state==='heal'){ctx.globalCompositeOperation='lighter';circ(0,-2,2.5+Math.sin(G.time*20)*.5,'#ffb45e');circ(0,-2,1.2,'#fff0c0')}ctx.restore()}}),
  playerColors(C));
 ctx.restore()}
// Ice walls (until the ember shield) and freezing wind, drawn over the room each frame
function drawIce(r,t,cx,cy){const x0=Math.max(r.ox,Math.floor(cx/TILE)),x1=Math.min(r.ox+r.w-1,Math.floor((cx+VW)/TILE)),y0=Math.max(r.oy,Math.floor(cy/TILE)),y1=Math.min(r.oy+r.h-1,Math.floor((cy+VH)/TILE)),shield=G.save.hasShield;
 for(let ty=y0;ty<=y1;ty++){const row=r.t[ty-r.oy];for(let tx=x0;tx<=x1;tx++){const c=row[tx-r.ox],X=tx*TILE,Y=ty*TILE;
  if(c==='Y'&&!shield){ctx.fillStyle='#9ac8e0';ctx.fillRect(X,Y,TILE,TILE);ctx.fillStyle='#d8f0ff';ctx.fillRect(X+2,Y+2,3,TILE-4);ctx.fillRect(X+8,Y+1,2,6);ctx.fillStyle='rgba(60,110,150,.5)';ctx.fillRect(X+11,Y+6,4,9);ctx.fillStyle='#e8f8ff';if(hash2(tx,ty)<.5)ctx.fillRect(X+5,Y+10,1,4)}
  else if(c==='Z'){ctx.fillStyle=shield?'rgba(255,190,120,.05)':'rgba(220,240,255,.07)';ctx.fillRect(X,Y,TILE,TILE);ctx.fillStyle='rgba(235,245,255,.45)';for(let i=0;i<2;i++){const k=(t*(1.6+hash2(tx,i))+hash2(ty,tx+i))%1;ctx.fillRect(X+TILE-k*TILE,Y+3+i*7+hash2(tx+i,ty)*3,4,1)}}}}}
// The ember shield: a ring of fire around the player in the cold
function drawShield(p,t){ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<10;i++){const a=t*3+i*.63,r=13+Math.sin(t*7+i)*1.5;ctx.fillStyle=i%2?'rgba(255,150,60,.5)':'rgba(255,210,120,.45)';ctx.fillRect(p.cx+Math.cos(a)*r-1,p.cy-2+Math.sin(a)*r*1.2-1,2,2)}ctx.restore()}
// Iron grapple ring on a bracket; it glints when it is the one the grapple would take.
function drawAnchor(a,t,hot){const x=a.x,y=a.y;ctx.fillStyle='#2a2622';ctx.fillRect(x-1,y-10,2,6);ctx.strokeStyle=hot?'#ffe0a0':'#8a8478';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,4.5,0,7);ctx.stroke();
 ctx.strokeStyle='#3a342c';ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,y,6,0,7);ctx.stroke();if(hot){ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle=`rgba(255,200,120,${.25+Math.sin(t*6)*.1})`;ctx.beginPath();ctx.arc(x,y,9,0,7);ctx.fill();ctx.restore()}}
// Water: a translucent body with a moving surface line and drifting light.
function drawWater(r,t,cx,cy){const A=AREAS[r.area],col=A.water||'rgba(40,90,110,.5)',x0=Math.max(r.ox,Math.floor(cx/TILE)),x1=Math.min(r.ox+r.w-1,Math.floor((cx+VW)/TILE)),y0=Math.max(r.oy,Math.floor(cy/TILE)),y1=Math.min(r.oy+r.h-1,Math.floor((cy+VH)/TILE));
 ctx.fillStyle=col;for(let ty=y0;ty<=y1;ty++){const row=r.t[ty-r.oy];for(let tx=x0;tx<=x1;tx++){if(row[tx-r.ox]!=='~')continue;const surf=rawTile(tx,ty-1)!=='~'&&rawTile(tx,ty-1)!=='#';
   if(surf){const w=Math.sin(t*2+tx*.9)*1.2;ctx.fillRect(tx*TILE,ty*TILE+3+w,TILE,TILE-3-w);ctx.fillStyle='rgba(210,235,240,.55)';ctx.fillRect(tx*TILE,ty*TILE+3+w,TILE,1);ctx.fillStyle=col}else ctx.fillRect(tx*TILE,ty*TILE,TILE,TILE)}}
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(150,210,230,.06)';for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++){if(r.t[ty-r.oy][tx-r.ox]!=='~')continue;const h=hash2(tx,ty);if(h<.7)continue;const k=(t*.3+h*7)%1;ctx.fillRect(tx*TILE+h*12,ty*TILE+16-k*16,1,2)}ctx.restore()}
function drawPlayer(p){if(p.inv>0&&!p.dead&&p.state!=='roll'&&p.state!=='dash'&&p.state!=='hurt'&&Math.floor(p.inv*16)%2===0)return;
 if(p.state==='dash'){for(let i=1;i<4;i++){ctx.globalAlpha=.3/i;sprite(p.cx-p.face*i*9,p.by,60,56,()=>drawPlayerBody(p),{ol:'#2a0e3a'});}ctx.globalAlpha=1}
 if(!p.dead)sprite(p.cx,p.by,60,56,()=>{drawCapeWorld(p);drawHairWorld(p)},{ol:'#07050a'});
 sprite(p.cx,p.by,60,56,()=>drawPlayerBody(p),{flash:p.flash>0});
 ctx.save();ctx.translate(p.cx,p.by);ctx.scale(p.face,1);
 if(p.state==='attack'){const d=p.atk,k=(p.t-d.w)/(d.a+0.16);if(k>=0&&k<=1)slashFx(d.arc,k,G.save.weapon!=='sword'||d.heavy);if(d.twin&&(d.arc==='d'||d.arc==='d2')){const k2=(p.t-d.w-d.a*.5)/(d.a+.16);if(k2>=0&&k2<=1)slashFx(d.arc==='d'?'d2':'d',k2,false)}}
 if(p.state==='plunge'){ctx.globalCompositeOperation='lighter';const g=ctx.createLinearGradient(0,-40,0,0);g.addColorStop(0,'rgba(255,200,140,0)');g.addColorStop(1,'rgba(255,240,220,.7)');ctx.fillStyle=g;ctx.fillRect(4,-40,3,40);ctx.globalCompositeOperation='source-over'}
 if(p.state==='skill'&&p.skillFx)slashFx(p.skillFx,p.skillK||0,true);
 if(p.parryFx>0){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=p.parryFx/0.3;ctx.strokeStyle='#fff0c0';ctx.lineWidth=2;ctx.beginPath();ctx.arc(6,-14,8+(0.3-p.parryFx)*60,-1.2,1.2);ctx.stroke();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}
 ctx.restore();if(!p.dead)drawArtFx(p)}

// ---------- Enemies ----------
// Quadruped (Cinder Hounds and Gnasher): deep chest, jointed hind legs, a snapping jaw and a mane of
// ember-tipped strands that streams back when it runs. k scales everything; C: body, dk, mane, maneTip, eye.
function quad(e,k,C,pose){const ph=pose.ph||0,run=pose.run||0,cr=pose.crouch||0,t=G.time,by=-9*k+cr,hy=pose.headY||0;
 ctx.save();if(pose.tilt){ctx.translate(0,by);ctx.rotate(-pose.tilt);ctx.translate(0,-by)}
 const paw=(x,y,col)=>{ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(x+.7*k,y+.2*k,1.7*k,.9*k,0,0,7);ctx.fill()};
 const hind=(o,col)=>{const sw=Math.sin(ph+o)*run;const a=tseg(-7*k,by+1*k,.32+sw*.75+cr*.05/k,4.3*k,4.2*k,2.4*k,col);const b=tseg(a[0],a[1],-.62+sw*.45-cr*.08/k,3.9*k,2.2*k,1.5*k,col);paw(b[0],b[1],col)};
 const fore=(o,col)=>{const sw=Math.sin(ph+o)*run,lift=Math.max(0,Math.sin(ph+o+1.2))*run;const a=tseg(6.4*k,by+1.6*k,-.05+sw*.8+cr*.06/k,4*k,3.3*k,2*k,col);const b=tseg(a[0],a[1],.02+sw*.3-lift*1.1-cr*.12/k,3.6*k,2*k,1.4*k,col);paw(b[0],b[1],col)};
 const wag=Math.sin(t*(run?11:3)+e.x*.1)*.22;strand(-9.6*k,by-.8*k,-2.15+wag-run*.35,7.2*k,2.8*k,C.dk,.9,6);strand(-9.6*k,by-1*k,-2.15+wag-run*.35,6.2*k,1.5*k,C.mane,.9,5);
 hind(Math.PI,C.dk);fore(Math.PI*1.5,C.dk);
 blob([-10.6*k,by-.4*k,-5*k,by-3.4*k,4*k,by-4.3*k,9.6*k,by-1.3*k,8*k,by+3.3*k,2*k,by+3.5*k,-3*k,by+1.8*k,-9.6*k,by+2.7*k],C.body);
 blob([-9.4*k,by+1*k,-3*k,by+.8*k,3*k,by+1.8*k,8*k,by+1.6*k,7*k,by+3.4*k,2*k,by+3.5*k,-3*k,by+2.1*k,-9*k,by+2.7*k],C.dk);
 ctx.strokeStyle=C.dk;ctx.lineWidth=.55*k;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo((1+i*1.9)*k,by-1.6*k);ctx.quadraticCurveTo((.3+i*1.9)*k,by+.8*k,(1.4+i*1.9)*k,by+2.6*k);ctx.stroke()}
 hind(0,C.body);fore(Math.PI*.5,C.body);
 ctx.lineWidth=.45*k;for(let i=0;i<14;i++){const x=(-9+i*1.35)*k,y=by+(-2.8+Math.sin(i*1.7)*.6+(Math.abs(i-7)/7)*.9)*k,a=.5+Math.sin(i*2.3+t*3*run)*.15;ctx.strokeStyle=i%3?shd(C.body,.16):C.dk;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-Math.cos(a)*1.8*k,y+Math.sin(a)*1.3*k);ctx.stroke()}
 for(let i=0;i<7;i++){const x=(-7+i*2)*k,y=by+3*k;ctx.strokeStyle=C.dk;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-1*k,y+1.4*k);ctx.stroke()}
 if(C.barding){for(let i=0;i<4;i++){const x=(-7+i*4.2)*k,y=by-(3.1+Math.sin(i*.9)*.5)*k;blob([x-2.6*k,y+1.6*k,x-2.2*k,y-1.4*k,x+2.8*k,y-1.8*k,x+3*k,y+1.4*k,x,y+2.6*k],C.barding);
   ctx.strokeStyle=C.trim;ctx.lineWidth=.35*k;ctx.beginPath();ctx.moveTo(x-2.4*k,y-1.2*k);ctx.lineTo(x+2.8*k,y-1.6*k);ctx.stroke();if(C.rivets){circ(x-1.6*k,y+.6*k,.28*k,C.trim);circ(x+2*k,y+.4*k,.28*k,C.trim);ctx.strokeStyle=shd(C.barding,.18);ctx.lineWidth=.25*k;ctx.beginPath();ctx.moveTo(x-1.8*k,y-.6*k);ctx.lineTo(x+2.4*k,y-1*k);ctx.stroke()}if(C.hot){ctx.globalCompositeOperation='lighter';R(x+2.8*k,y-1*k,.5*k,2.4*k,'#ff7a2a');ctx.globalCompositeOperation='source-over'}}
  if(C.scars){ctx.strokeStyle=C.scars;ctx.lineWidth=.35*k;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo((-6+i*1.2)*k,by+(.4+i*.3)*k);ctx.lineTo((-3.4+i*1.4)*k,by+(2+i*.2)*k);ctx.stroke()}}
  const sx=6*k,sy=by-2.6*k;blob([sx-3*k,sy+2.4*k,sx-2.6*k,sy-1.6*k,sx+3.4*k,sy-1.4*k,sx+3.6*k,sy+2.6*k],C.barding);R(sx-.6*k,sy-.2*k,1.6*k,1.2*k,C.trim);poly([sx-.8*k,sy-.2*k,sx-1.2*k,sy-1.6*k,sx-.2*k,sy-.2*k],C.trim);poly([sx+.8*k,sy-.2*k,sx+1.4*k,sy-1.6*k,sx+.4*k,sy-.2*k],C.trim)}
 if(C.chain){const cx0=8.6*k,cy0=by+.6*k,cx1=-15*k,cy1=-.6*k,sw=Math.sin(t*(run?12:2))*(run?2:.6)*k;for(let i=0;i<=14;i++){const u=i/14,x=lerp(cx0,cx1,u),y=lerp(cy0,cy1,u)+Math.sin(u*Math.PI)*3*k*(1-run*.6)+sw*u;
   ctx.strokeStyle=C.chain;ctx.lineWidth=.45*k;ctx.beginPath();ctx.ellipse(x,y,.9*k,.55*k,i%2?.6:-.6,0,7);ctx.stroke()}}
 const hx=11*k,hY=by-4.4*k+hy;blob([4.6*k,by-3.8*k,9*k,hY-1.8*k,12.6*k,hY+1*k,10*k,by+1.4*k,5.6*k,by+1.8*k],C.body);
 if(C.collar){ctx.strokeStyle=C.collar;ctx.lineWidth=1.6*k;ctx.beginPath();ctx.moveTo(7.4*k,by-3.2*k);ctx.quadraticCurveTo(10.4*k,by-.6*k,9.4*k,by+1.8*k);ctx.stroke();for(let i=0;i<4;i++)circ((8+i*.55)*k,by+(-2.6+i*1.4)*k,.5*k,'#e8dcc0')}
 ctx.save();ctx.translate(hx,hY);ctx.rotate(pose.jaw?-.14:0);
 poly([-1.4*k,-2.2*k,-4.6*k,-5.4*k,-.4*k,-3*k],C.dk);
 blob([-3*k,-1.6*k,-.6*k,-3.4*k,2.4*k,-3*k,5*k,-1.7*k,8*k,-.8*k,8.4*k,.2*k,5*k,1*k,2*k,1.4*k,-2.6*k,1.9*k],C.body);
 ctx.strokeStyle=shade(C.body,.18);ctx.lineWidth=.5*k;ctx.beginPath();ctx.moveTo(-.4*k,-3*k);ctx.quadraticCurveTo(3*k,-3*k,7.6*k,-1*k);ctx.stroke();
 blob([-2.4*k,.4*k,1*k,-.2*k,3.6*k,.9*k,1*k,1.8*k,-2.2*k,1.8*k],C.dk);
 ctx.save();ctx.translate(2*k,.9*k);ctx.rotate(pose.jaw?.6:.08);blob([-.4*k,.2*k,3*k,-.1*k,6*k,.1*k,5.6*k,1.1*k,2.4*k,1.6*k,-.2*k,1.6*k],C.dk);if(pose.jaw)for(let i=0;i<3;i++)poly([(1.6+i*1.4)*k,.1*k,(2.1+i*1.4)*k,-1*k,(2.6+i*1.4)*k,.1*k],'#efe4cc');ctx.restore();
 if(pose.jaw){R(2*k,.5*k,6*k,.9*k,'#3a0c0c');for(let i=0;i<3;i++)poly([(3.6+i*1.3)*k,.6*k,(4.1+i*1.3)*k,1.8*k,(4.6+i*1.3)*k,.6*k],'#efe4cc')}
 R(7.2*k,-1*k,1*k,.8*k,'#120c0c');if(C.scars){ctx.strokeStyle=C.scars;ctx.lineWidth=.35*k;ctx.beginPath();ctx.moveTo(1*k,-3*k);ctx.lineTo(2.2*k,-.6*k);ctx.moveTo(4.4*k,-2.4*k);ctx.lineTo(5.4*k,-1*k);ctx.stroke()}
 if(C.muzzle){ctx.strokeStyle=C.muzzle;ctx.lineWidth=.7*k;for(const mx of[3.6,5.8]){ctx.beginPath();ctx.moveTo(mx*k,-2.4*k);ctx.lineTo((mx+.4)*k,1.2*k);ctx.stroke()}ctx.beginPath();ctx.moveTo(3*k,-2.2*k);ctx.lineTo(7.8*k,-.8*k);ctx.stroke();
  for(let i=0;i<3;i++)poly([(3.8+i*1.6)*k,-2.3*k,(4.3+i*1.6)*k,-3.8*k,(4.8+i*1.6)*k,-2*k],'#7a7c86');circ(3.6*k,-.6*k,.4*k,'#9a9ca6');circ(5.8*k,-.2*k,.4*k,'#9a9ca6')}
 if(pose.fire){ctx.globalCompositeOperation='lighter';circ(7*k,1.6*k,2.4*k,'rgba(255,120,30,.4)');circ(7*k,1.6*k,1.2*k,'#ffd080');ctx.globalCompositeOperation='source-over'}
 ctx.globalCompositeOperation='lighter';circ(2.6*k,-1.5*k,1.1*k,'rgba(255,110,40,.25)');circ(2.6*k,-1.5*k,.5*k,C.eye);ctx.globalCompositeOperation='source-over';
 ctx.restore();
 for(let i=0;i<4;i++)strand(hx-2.4*k+i*.5*k,hY+(-1+i*1.1)*k,-1.4-i*.2+Math.sin(t*4+i)*.1-run*.3,(4.2-i*.5)*k,2.4*k,i%2?C.mane:C.dk,.6,4); // ruff behind the jaw
 for(let i=0;i<9;i++){const f=i/8,x=lerp(10*k,-4.5*k,f),y=lerp(hY-2*k,by-3.3*k,f),a=-1.95-run*.4+Math.sin(t*5+i*.9+e.x*.05)*.12,len=(5.4-f*2.4)*k;
  strand(x,y,a,len,2.5*k*(1-f*.4),C.maneTip||C.mane,.5,5);strand(x,y,a,len*.7,2.6*k*(1-f*.4),C.mane,.45,5)}
 ctx.restore()}
// Ember glow (telegraphs): additive blur-free glow drawn inside the sprite.
function glow(x,y,r,a,c='255,120,40'){ctx.globalCompositeOperation='lighter';circ(x,y,r,`rgba(${c},${a*.35})`);circ(x,y,r*.45,`rgba(${c},${a})`);ctx.globalCompositeOperation='source-over'}
function drawEnemy(e){const t=e.anim,T0=G.time,st=e.state,wind=st==='windup',atk=st==='attack'||st==='leap'||st==='swoop';
 const big=e.type==='knight'||e.type==='paladin',bw=big?96:72,bh=big?70:58;
 sprite(e.cx,e.by,bw,bh,()=>{ctx.save();ctx.translate(e.cx,e.by);ctx.scale(e.face,1);
 switch(e.type){
 case 'husk':{const w=Math.abs(e.vx)>4,ph=t*7,cmb=e.step===1,lunge=st==='lunge'||st==='lungeW',up=wind||st==='lungeW',heat=up?Math.min(1,e.t/0.4):0;
  const P={k:1.1,bob:w?-Math.abs(Math.sin(ph))*.8:Math.sin(t*1.5)*.4,lean:lunge?.95:up?.25:atk?.85:.55,
   legF:lunge?[.9,.6]:w?[Math.sin(ph)*.5,.5+Math.max(0,-Math.cos(ph))*.6]:[.2,.4],legB:lunge?[-.7,.4]:w?[Math.sin(ph+3.1)*.5,.5]:[-.2,.4],
   armF:up?(cmb?[3.1,.2]:[3.3,.7]):atk?[cmb?.6:1.3,.1]:lunge?[1.7,.1]:[.5+Math.sin(t*2)*.12,.35],armB:up?(cmb?[2.9,.2]:[2.6,.9]):atk?[cmb?.4:.9,.2]:lunge?[1.5,.2]:[.25,.3],headTilt:up?-.1:.4,
   cape:(nk,sh)=>{for(let i=0;i<3;i++)strand(sh[0]-2.4+i*.8,sh[1]+1,-.5+Math.sin(T0*3+i+e.x)*.15,8-i,2.2,i%2?'#4a3e32':'#33291f',.3,4)},
   head:()=>{for(let i=0;i<3;i++)strand(-2.4+i*.9,-6.2,.25+Math.sin(T0*2+i)*.06,6-i*.7,1.3,'#26221f',-.3,4);
    blob([-2.6,-1,-2.9,-5.4,0,-7.4,3.1,-6.4,3.9,-3.6,3.2,-2.4,2.6,-.6],'#9a8e7e');blob([-2.6,-1,-2.9,-5.4,-1,-6.8,-.6,-1.6],'#62584c');R(.6,-5.6,2.8,.6,'#6a6054');
    poly([.6,-1.3,3.7,-1.8,3.2,.8,.8,.5],'#4e463e');R(1.6,-1.1,1.6,.6,'#d8ccb0');
    circ(1.9,-4,1.15,'#241c16');glow(1.9,-4,1.2+heat*1.2,.7+heat*.3,'255,170,70');
    for(let i=0;i<3;i++)strand(-1+i*1.2,-7,.4-i*.1+Math.sin(T0*2.4+i)*.08,5.4-i*.5,1.1,'#34302c',-.25,4)},
   frontItem:h=>{for(let i=-1;i<=1;i++)strand(h[0]+.6,h[1]+.4,1.2+i*.32,2.6,.9,'#cfc0a0',.3,3)},
   backItem:h=>{for(let i=-1;i<=1;i++)strand(h[0]+.6,h[1]+.4,1.1+i*.32,2.2,.8,'#a89880',.3,3)}};
  const H=humanoid(P,{limb:'#7c7266',limbDk:'#564c43',body:'#5c5248',bodyDk:'#3e362e',bodyHi:'#8e8270',belt:'#2a2018',hand:'#8a7e70',fore:'#857a6c',shin:'#6a6056',boot:'#3a322a',skirt:'#3a3026',skirtDk:'#2a2219',bracer:'#3a3028',folds:false,
   chest:k=>{ctx.strokeStyle='#352d25';ctx.lineWidth=.55*k;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-1*k,(-8.6+i*1.7)*k);ctx.quadraticCurveTo(1.8*k,(-9.4+i*1.7)*k,3.6*k,(-8+i*1.6)*k);ctx.stroke()}
    ctx.strokeStyle='#9a8e7c';ctx.lineWidth=.3*k;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-.6*k,(-9+i*1.7)*k);ctx.quadraticCurveTo(1.8*k,(-9.8+i*1.7)*k,3.4*k,(-8.5+i*1.6)*k);ctx.stroke()}}});
  for(let i=0;i<4;i++)strand(H.hip[0]-2.6+i*1.6,H.hip[1]-.6,-.15+i*.12+Math.sin(T0*3+i*1.7)*.12,5.6-(i%2)*1.4,2.3,i%2?'#4e4234':'#382e24',.15,4);
  ctx.save();ctx.translate(H.hip[0],H.hip[1]);ctx.rotate(P.lean);ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,110,30,${.35+heat*.6})`;ctx.lineWidth=.7;
  ctx.beginPath();ctx.moveTo(1.6,-2);ctx.lineTo(.4,-4.6);ctx.lineTo(1.8,-6.4);ctx.lineTo(.8,-8.6);ctx.stroke();ctx.globalCompositeOperation='source-over';ctx.restore();break}
 case 'hound':quad(e,1,{body:'#352a24',dk:'#211915',mane:'#3e2418',maneTip:'#c8501e',eye:'#ffb060'},{ph:t*14,run:(st==='chase'||st==='leap'||st==='retreat'||st==='snap')?1:0,crouch:wind?3:st==='snapW'?2:0,jaw:atk||wind||st==='snap'||st==='snapW',tilt:st==='leap'?(e.vy<0?.25:-.2):st==='retreat'?-.15:0});break;
 case 'archer':{const draw=wind||st==='volleyW',k2=draw?Math.min(1,e.t/0.45):0,hop=st==='hop';
  const P={k:1.05,bob:Math.sin(t*2)*.3,lean:hop?-.2:.06,legF:hop?[.8,1.2]:[.22,.2],legB:hop?[-.5,.9]:[-.28,.15],armF:[1.6,0],armB:draw?[1.5,1.6+k2*.2]:[1.3,.8],
   cape:(nk,sh)=>{blob([sh[0]-2.2,sh[1]-1.4,sh[0]+1.4,sh[1]-1,-1,-5,-4.6,-3.2,-6,-6,-4.4,-11],'#2a2820');for(let i=0;i<4;i++)strand(-5.4+i*1.3,-4.6+i*.4,-.35+Math.sin(T0*3.2+i*1.3+e.x)*.16-(hop?.5:0),4.6-i*.5,2,i%2?'#33302a':'#24221c',.25,4)},
   head:()=>{poly([-3.6,-6.2,-7.6,-4.2,-4.2,-2.4],'#2a2820');blob([-4,-.4,-4.6,-6,-1,-9.8,3.2,-8,4.7,-3.4,3.4,.2],'#36332a');blob([-.4,-1,0,-6.2,2.8,-6.6,3.9,-3,3,-.4],'#0c0a08');
    blob([.8,-1.6,1.2,-5.6,3,-5.8,3.6,-3.2,2.8,-1.4],'#d4ccb6');R(1.4,-2.4,1.6,.4,'#8a8270');glow(2.5,-3.9,.9,.9,'255,90,60')},
   backItem:h=>{ctx.save();ctx.translate(-2.6,-17);ctx.rotate(-.35);R(-1.4,-1,2.8,9,'#4a3220');R(-1.4,-1,2.8,1,'#6a4a2a');for(let i=0;i<3;i++)poly([-1.2+i*1.1,-1,-.7+i*1.1,-3.6,-.2+i*1.1,-1],'#d8d0c0');ctx.restore()},
   frontItem:h=>{ctx.save();ctx.translate(h[0],h[1]);const bend=draw?k2*1.6:0;
    for(const sg of[-1,1]){ctx.strokeStyle='#5a3a20';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(.4,sg*.8);ctx.quadraticCurveTo(3.4+bend*.3,sg*6,1.2-bend*.4,sg*10.4);ctx.quadraticCurveTo(.2,sg*11.4,-.8,sg*11);ctx.stroke();
     ctx.strokeStyle='#8a6038';ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(1,sg*1);ctx.quadraticCurveTo(3.6+bend*.3,sg*6,1.6-bend*.4,sg*10);ctx.stroke()}
    R(-.4,-1.2,1.6,2.4,'#2a1a10');ctx.strokeStyle='#e8e0d0';ctx.lineWidth=.4;ctx.beginPath();ctx.moveTo(-.7,-10.9);ctx.lineTo(-1-(draw?k2*3.6:0),0);ctx.lineTo(-.7,10.9);ctx.stroke();ctx.scale(1.35,1.35);if(draw){const pull=k2*3.6;R(-1-pull,-.3,5+pull,.6,'#e8e0d0');poly([3.6,-1,5.4,0,3.6,1],'#d8d8e0');if(st==='volleyW')for(const d of[-1.2,1.2])R(-1-pull,d-.3,5+pull,.5,'#cfc6b0')}ctx.restore()}};
  humanoid(P,{limb:'#3d3a2c',limbDk:'#2a281e',body:'#47432f',bodyDk:'#302d1f',bodyHi:'#625d44',belt:'#5a3a20',hand:'#c8bea6',fore:'#5a5444',boot:'#241c14',skirt:'#3a3628',skirtDk:'#24221c',bracer:'#5a3a20',folds:false,
   chest:k=>{ctx.strokeStyle='#5a3a20';ctx.lineWidth=.9*k;ctx.beginPath();ctx.moveTo(-3.4*k,-10*k);ctx.lineTo(3.4*k,-2.4*k);ctx.stroke();R(-.2*k,-6.6*k,1.2*k,1.2*k,'#8a7a5a');
    R(1.2*k,-9.4*k,1.8*k,1.6*k,'#3a3628');for(let i=0;i<3;i++)circ((1.4+i*.6)*k,-9.6*k,.14*k,'#8a8270')}});break}
 case 'crow':{const sw=st==='swoop'||st==='dive',f=sw?-.6:Math.sin(t*18),body='#17131b',hi='#30283a';
  for(let i=0;i<3;i++)strand(-3.6,-4.4,-1.5+(i-1)*.22+(sw?.2:0),5.4,2.2,i===1?hi:body,0,3);
  blob([-5,-4,-2,-6.6,3,-6.4,5.2,-4.6,2,-2.2,-3,-2.6],body);circ(4.8,-6,2.5,body);for(let i=0;i<4;i++)strand(2.8+i*.7,-4.4,.5+i*.15,2.4,1,i%2?hi:'#0e0b12',.3,3);strand(-4.4,-5.4,-2.2,2.4,.7,hi,.4,3);R(3.4,-7.6,2.6,.6,hi);poly([6.4,-6.9,10.6,-5.8,6.6,-5],'#c9a24a');poly([6.4,-5.6,9,-5.4,6.6,-5],'#8a6a2a');glow(5.6,-6.5,.7,.9,'255,60,60');
  const base=sw?-1.7:lerp(-2.8,-.7,(f+1)/2),spread=sw?.12:.24;
  for(let i=0;i<5;i++)strand(1.2,-6,base+.25+(i-2)*spread,8.4-i*.7,2.4,'#0e0b12',-.3,4);  // far wing
  for(let i=0;i<5;i++)strand(-.6,-5.6,base+(i-2)*spread,9.4-i*.8,2.6,i%2?'#3a3048':body,-.3,4);break}
 case 'dawnguard':{const ph=t*5,w=st==='chase'&&Math.abs(e.vx)>4,lunge=st==='lunge',lw=st==='lungeW',stg=st==='stagger';let spA=-.3,armF=[.6,1.1],lean=.14;
  if(wind){armF=[.3,1.6];spA=-.25;lean=-.05}else if(st==='attack'||lunge){armF=[1.6,0];spA=0;lean=lunge?.45:.3}else if(lw){armF=[.9,.9];spA=-.1;lean=.35}
  const P={k:1.08,bob:w?-Math.abs(Math.sin(ph))*.8:0,lean,legF:lw?[.9,1.1]:w?[Math.sin(ph)*.5,.4+Math.max(0,-Math.cos(ph))*.5]:[.35,.3],legB:lw?[-.6,.5]:w?[Math.sin(ph+3)*.5,.4]:[-.4,.3],armF,armB:stg?[.2,.3]:[1.3,.5],shieldFront:!stg,
   head:()=>{blob([-2.6,-1,-2.9,-5.4,0,-7.2,3.1,-6.4,3.8,-3.4,3,-.6],'#8a8478');circ(1.9,-3.8,1.1,'#1e1812');glow(1.9,-3.8,1,.8,'255,140,50');R(1.2,-1.2,2.2,.7,'#4e463e');
    ctx.fillStyle='#6a7080';ctx.beginPath();ctx.ellipse(.4,-5.6,5.6,1.3,-.08,0,7);ctx.fill();blob([-3.4,-5.6,-3,-8.6,.6,-9.8,4,-8.4,4.2,-5.6],'#5a6070');R(-1,-9.6,2.4,1,'#4a4e5a');circ(.3,-10.4,1,'#b8902a')},
   backItem:h=>{ctx.save();ctx.translate(h[0]+2,h[1]-3);circ(0,0,6.6,'#26282e');circ(0,0,5.6,'#a8842a');for(let i=0;i<6;i++){const a=i*1.05;R(Math.cos(a)*3.6-.4,Math.sin(a)*3.6-.4,.8,.8,'#f0d27a')}circ(0,0,1.8,'#f0d27a');
    for(let i=0;i<4;i++)circ(hash2(i,3)*8-4,hash2(i,4)*8-4,.7+hash2(i,5)*.6,'#5a4416');ctx.restore()},
   frontItem:h=>{ctx.save();ctx.translate(h[0],h[1]);weaponShape('spear',spA,20);ctx.restore()}};
  const H=humanoid(P,{limb:'#5a6070',limbDk:'#40444f',body:'#4e5462',bodyDk:'#383c47',bodyHi:'#8a90a0',tabard:'#2c3a5a',belt:'#3a2a1a',buckle:'#b8902a',hand:'#8a8478',fore:'#5a6070',shin:'#5a6070',boot:'#26282e',
   trim:'#b8902a',skirt:'#40444f',skirtDk:'#2a2d36',bracer:'#40444f',knee:'#6a7080',folds:false,
   chest:k=>{for(let i=0;i<6;i++)circ((-2.6+i*1.1)*k,(-10.2+(i%2)*.4)*k,.32*k,'#7a8090');for(const [x,y] of[[-2.6,-5],[3,-7.4]]){ctx.globalAlpha=.5;circ(x*k,y*k,.6*k,'#7a4a2a');ctx.globalAlpha=1}
    ctx.save();ctx.translate(1.2*k,-6.4*k);ctx.rotate(-.5);R(0,-.25*k,4*k,.5*k,'#5a4430');poly([4*k,-.8*k,5.2*k,0,4*k,.8*k],'#c8c2b0');ctx.restore();R(1*k,-6.8*k,.8*k,.8*k,'#2a1010')}});
  for(let i=0;i<2;i++)strand(H.hip[0]+(i?1.4:-.6),H.hip[1]+.4,(i?.05:-.25)-lean*.6+Math.sin(T0*3+i*2)*.1,6.4,2.8,i?'#2c3a5a':'#22304a',.1,4);break}
 case 'warden':{const aim=st==='aim',k2=aim?Math.min(1,e.t/.85):0,kick=st==='kick',kw=st==='kickW',stg=st==='stagger';
  const P={k:1.1,bob:0,lean:kick?-.12:aim?.08:.04,legF:kick?[1.45,.1]:kw?[.6,.9]:[.3,.3],legB:[-.35,.3],armF:aim?[1.55,.05]:[.8,1.2],armB:aim?[1.45,.4]:[1.1,1.1],
   head:()=>{npcFace('#b8a090','#90786a');R(1.6,-4.6,2.2,1.4,'#1c1416');glow(2.4,-4,.7,.7,'255,80,50');ctx.fillStyle='#3a3f4a';ctx.beginPath();ctx.ellipse(.6,-6.2,7,1.5,-.06,0,7);ctx.fill();
    blob([-3.2,-6.2,-2.8,-9.2,.6,-10.4,3.8,-9,4,-6.2],'#4a505e');R(-.4,-8.6,2,1.6,'#c8a03a')},
   frontItem:h=>{ctx.save();ctx.translate(h[0],h[1]);ctx.rotate(aim?0:.35);R(-4,-1,13,2,'#4a3424');R(-4,-1,13,.6,'#6a4a30');ctx.strokeStyle='#5a5f6b';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(7,-6);ctx.quadraticCurveTo(9,0,7,6);ctx.stroke();
    ctx.strokeStyle='#d8d0c0';ctx.lineWidth=.4;ctx.beginPath();ctx.moveTo(7,-6);ctx.lineTo(7-3*(1-k2),0);ctx.lineTo(7,6);ctx.stroke();if(aim){R(-2,-.6,12,1,'#5a5048');poly([10,-1.4,12.6,-.1,10,1.2],'#c8c8d0');if(k2>.75)glow(12.6,0,1.6,1,'255,230,200')}ctx.restore()}};
  humanoid(P,{limb:'#3e3236',limbDk:'#2c2226',body:'#4a3a3a',bodyDk:'#352828',bodyHi:'#6a5050',belt:'#2a1a12',buckle:'#c8a03a',hand:'#3b3f4a',fore:'#3b3f4a',shin:'#3b3f4a',boot:'#22252c',pauldron:'#4a505e',
   trim:'#c8a03a',skirt:'#352828',skirtDk:'#22181a',bracer:'#2c2226',folds:false,
   chest:k=>{ctx.strokeStyle='#c8a03a';ctx.lineWidth=.3*k;ctx.beginPath();ctx.moveTo(-2.4*k,-10.4*k);ctx.quadraticCurveTo(.4*k,-6.4*k,3.2*k,-10.4*k);ctx.stroke();circ(.4*k,-6.6*k,.9*k,'#c8a03a');circ(.4*k,-6.6*k,.4*k,'#6e1b24');
    blob([-3*k,-.4*k,-1*k,-.4*k,-.8*k,2.4*k,-2*k,3*k,-3.2*k,2.2*k],'#5a3a24');circ(-2*k,1*k,.35*k,'#e8c860');R(-2.6*k,-.6*k,1.4*k,.4*k,'#c8a03a')}});
  if(!stg){ctx.save();ctx.translate(10,0);ctx.rotate(-.05);blob([-3,-1,-3.4,-19,4.6,-20,5,-1],'#2a2228');blob([-2.2,-2,-2.6,-18,3.8,-19,4.2,-2],'#6e1b24');R(-1.6,-19.2,6,1,'#c8a03a');
   R(-.2,-12,3,2.2,'#d8b860');strand(0,-12,-2.6,3.6,1.1,'#d8b860',.9,3);strand(2.6,-12,2.6,3.6,1.1,'#d8b860',-.9,3);R(.6,-9.9,1.4,3.4,'#d8b860');R(-6,-5,6,1,'#3a2a1a');ctx.restore()}break}
 case 'wisp':{const fl=st==='flare',k2=fl?Math.min(1,e.t/.75):0,sh=fl?Math.sin(T0*60)*k2*1.2:0,r=3.6+k2*2.8;ctx.translate(sh,-5+Math.sin(T0*3+e.x)*1);
  ctx.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const a=Math.PI+Math.sin(T0*6+i*1.3)*.5+(i-2)*.25;strand(0,1,a,7+Math.sin(T0*9+i)*2+k2*4,4.4-i*.3,i%2?'#ff6a1a':'#ffa040',Math.sin(T0*5+i)*.5,4)}
  circ(0,0,r+3,`rgba(255,120,40,${.25+k2*.3})`);circ(0,0,r,fl&&Math.floor(T0*20)%2?'#fff4e0':'#ffb050');circ(0,-.4,r*.55,'#fff0c8');for(let i=0;i<3;i++){const a=T0*(4+i)+i*2.1;circ(Math.cos(a)*(r+2.8),Math.sin(a)*(r+2.8)*.6,.55,'#ffd080')}ctx.globalCompositeOperation='source-over';
  R(-1.6,-1.2,1,1.3,'#5a1a08');R(.8,-1.2,1,1.3,'#5a1a08');if(fl)R(-.8,1,1.6,.8,'#5a1a08');break}
 // ---- Chapter II ----
 // Drowned Deckhand: sea-grey skin, a rag bandana, barnacles, a notched cutlass; water drips from him
 case 'deckhand':{const w=Math.abs(e.vx)>4,ph=t*6.5,cw=st==='chopW',chop=st==='chop',up=wind||cw,sw=st==='attack'||chop;
  const P={k:1.1,bob:w?-Math.abs(Math.sin(ph))*.8:Math.sin(t*1.3)*.4,lean:cw?.4:chop?.7:up?.1:sw?.6:.3,
   legF:cw?[.9,1]:w?[Math.sin(ph)*.5,.5+Math.max(0,-Math.cos(ph))*.6]:[.3,.35],legB:cw?[-.6,.5]:w?[Math.sin(ph+3.1)*.5,.5]:[-.3,.35],
   armF:up?[e.step?2.6:3.1,.4]:sw?[e.step?.3:1.5,.1]:[.6+Math.sin(t*1.6)*.1,.5],armB:up?[-.9,.8]:[-.4,.6],headTilt:up?-.15:.25,
   head:()=>{blob([-2.6,-1,-2.9,-5.4,0,-7.4,3.1,-6.4,3.9,-3.6,3.2,-2.2,2.6,-.6],'#7a8a84');blob([-2.6,-1,-2.9,-5.4,-1,-6.8,-.6,-1.6],'#4e5c58');
    circ(2,-4,1.1,'#10181a');glow(2,-4,1.1+(up?1:0),.8,'120,230,210');R(.8,-1.4,2.6,.7,'#2a3432');
    blob([-3.2,-5,-2.8,-8,.6,-8.6,3.8,-7.2,3.4,-5.6,0,-6.2],'#6a2a26');strand(-3,-6.4,-1.9+Math.sin(T0*3)*.2,4,1.4,'#5a221e',.3,4);
    circ(-1.6,-2.4,.7,'#b8b49c');circ(-.6,-1.6,.5,'#a8a48c')},
   frontItem:h=>{ctx.save();ctx.translate(h[0],h[1]);weaponShape('sword',up?-.4:sw?0:.9,13);ctx.restore()}};
  const H=humanoid(P,{limb:'#6a7a74',limbDk:'#4a5652',body:'#3e4a52',bodyDk:'#2a3238',bodyHi:'#6a7a84',belt:'#2a2018',hand:'#7a8a84',fore:'#6a7a74',shin:'#3a3a34',boot:'#1e2224',
   skirt:'#2a3438',skirtDk:'#1e2628',bracer:'#8a7a5a',folds:false,
   chest:k=>{ctx.strokeStyle='#6a7a84';ctx.lineWidth=.45*k;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-3.8*k,(-9+i*2)*k);ctx.lineTo(3.9*k,(-9.3+i*2)*k);ctx.stroke()}
    for(const [x,y,r] of[[-2.6,-6,.6],[-2,-4.8,.45],[2.8,-3.2,.5]]){circ(x*k,y*k,r*k,'#a8a490');circ(x*k,y*k,r*.45*k,'#2a3432')}}});
  strand(H.hip[0]+2.6,H.hip[1]-1.4,.1+Math.sin(T0*2.4)*.1,5,.9,'#8a7a5a',.2,3);
  for(let i=0;i<3;i++)strand(H.hip[0]-2+i*1.8,H.hip[1]-.4,-.1+i*.1+Math.sin(T0*2.6+i)*.1,5.4-(i%2),2.2,i%2?'#3a4648':'#2a3438',.12,4);
  if(Math.random()<.08)Parts.add(e.cx+rand(-4,4),e.y+rand(4,18),{c:'#9ac8d8',vy:30,g:300,life:.4,s:1});break}
 // Choir Acolyte: a drowned chorister in a waterlogged surplice; the mouth glows cold blue as it sings
 case 'acolyte':{const sing=st==='sing',hw=st==='hymnW',hy=st==='hymn',k2=sing?Math.min(1,e.t/.7):hw?Math.min(1,e.t/.6):hy?1:0,bob=Math.sin(T0*2+e.x)*1;
  ctx.translate(0,bob-1);
  blob([-5.5,0,-4.6,-9,-3.4,-14,0,-16,3.4,-14,4.8,-9,5.8,0],'#b8c2c4');blob([-5.5,0,-4.6,-9,-3.4,-14,-1,-15,-1.6,-6,-2.6,0],'#8a9698');
  for(let i=0;i<5;i++)strand(-5+i*2.5,-.5,Math.sin(T0*2.2+i)*.18,3+hash2(i,e.x|0)*2,2.2,i%2?'#a8b2b4':'#94a0a2',.2,3);
  R(.4,-13.4,1.4,12.6,'#2a3640');R(.4,-1.6,1.4,.6,'#c8a050');for(let i=0;i<8;i++)circ(-4.8+i*1.45,-1,.32,'#e8eef0');strand(-4,-9,.2+Math.sin(T0*2+e.x)*.15,6,.9,'#3a5a3a',.3,4);
  blob([-3.6,-13,-2.2,-16.4,2.6,-16.4,3.8,-13,0,-12],'#2a3640');
  ctx.save();ctx.translate(.4,-16);npcFace('#a8b4b8','#7a868a',{closed:!(sing||hw||hy)});ctx.restore();
  circ(2.6,-17.4,(sing||hw||hy)?.9+k2*.5:.5,'#0c1418');if(sing||hw||hy)glow(2.6,-17.4,1.2+k2*2.2,.6+k2*.4,'150,210,255');
  for(let i=0;i<4;i++)strand(-2+i*1.2,-23,.3-i*.2+Math.sin(T0*1.8+i)*.08,4.5-i*.4,1.2,'#3a3028',-.2,4);
  tseg(-3,-12,hw||hy?-2.4:-.3,6,2,1.6,'#b0babc');tseg(3,-12,hw||hy?2.4:(sing?1.3:.3),6,2,1.6,'#a8b2b4');
  if((hw||hy)&&Math.random()<.5)Parts.add(e.cx+rand(-8,8),e.y+rand(-4,14),{c:pick(['#cfe6ff','#8ac8e8']),vy:-30,life:.5,s:1.5});break}
 // Lamprey: a long eel with a round mouth of teeth; the tail ripples behind it
 case 'lamprey':{const lw=st==='lungeW',ln=st==='lunge',open=lw||ln;ctx.translate(0,-4);
  for(let i=9;i>=1;i--){const x=-i*2.8,y=Math.sin(T0*(ln?14:8)-i*.7)*Math.min(2.4,i*.35),r=Math.max(.9,3-i*.22);circ(x,y,r,'#3a4a44');circ(x,y-r*.35,r*.6,'#5a6a5a')}
  poly([-26,0,-31,-3,-30,3],'#3a4a44');
  poly([-4,-2.6,-1,-4.6,3,-3],'#2e3c36');blob([-4,-2.8,0,-3.4,5,-2.8,8,-1,8,1,5,2.8,0,3.4,-4,2.8],'#46564e');for(let i=0;i<5;i++)circ(-2.6+i*1.8,1.8,.35,'#8a9a7a');blob([-4,-2.8,0,-3.4,5,-2.8,6,-1,-1,-1],'#6a7a6a');
  for(let i=0;i<4;i++)circ(-1+i*1.6,-.6,.4,'#1a2220');circ(4.4,-1.4,.8,'#0a0e0c');glow(4.4,-1.4,.9+(lw?1:0),.8,'200,255,150');
  if(open){circ(8.2,0,2.6,'#2a0e10');for(let i=0;i<8;i++){const a=i*Math.PI/4;R(8.2+Math.cos(a)*1.8-.3,Math.sin(a)*1.8-.3,.6,.6,'#e8e0c8')}}else blob([7,-1,9.4,0,7,1],'#2a3430');break}
 // Dawnguard Sentry: a living vanguard soldier, sun-gilt shield and spear; in doubt the spear dips
 case 'sentry':{const ph=t*5,w=st==='chase'&&Math.abs(e.vx)>4,doubt=st==='doubt',bw=st==='bashW',bash=st==='bash',stg=st==='stagger';let spA=-.3,armF=[.6,1.1],lean=.12;
  if(doubt){spA=1.2;armF=[.2,.4];lean=-.04}else if(wind){armF=[.3,1.6];spA=-.25;lean=-.05}else if(st==='attack'){armF=[1.6,0];spA=0;lean=.3}else if(bw){lean=-.1}else if(bash)lean=.5;
  const P={k:1.08,bob:w?-Math.abs(Math.sin(ph))*.8:0,lean,legF:bw?[.8,1]:w?[Math.sin(ph)*.5,.4+Math.max(0,-Math.cos(ph))*.5]:[.35,.3],legB:bw?[-.6,.5]:w?[Math.sin(ph+3)*.5,.4]:[-.4,.3],armF,armB:stg||doubt?[.2,.3]:[1.3,.5],shieldFront:!stg&&!doubt,headTilt:doubt?.3:0,
   head:()=>{npcFace('#c8a890','#9a7a68');R(2.2,-4.6,1.1,doubt?1.1:.5,'#1c1622');blob([-3.2,-5,-3,-8.4,.6,-9.4,4,-8,4.2,-5.4,.4,-6.2],'#c8c8d0');R(-3.2,-5.4,7.6,1,'#a8a8b4');circ(.4,-9.8,1,'#e8c060');strand(.4,-10,-1.4+Math.sin(T0*3)*.2,5,1.6,'#c83a2a',.3,4)},
   backItem:h=>{ctx.save();ctx.translate(h[0]+2,h[1]-3);circ(0,0,6.6,'#2a2c34');circ(0,0,5.6,'#d8b040');for(let i=0;i<8;i++){const a=i*.785;R(Math.cos(a)*3.8-.4,Math.sin(a)*3.8-.4,.8,.8,'#fff0b0')}circ(0,0,2,'#fff0b0');ctx.restore()},
   frontItem:h=>{ctx.save();ctx.translate(h[0],h[1]);weaponShape('spear',spA,20);ctx.restore()}};
  const H=humanoid(P,{limb:'#7a8090',limbDk:'#5a6070',body:'#6a7284',bodyDk:'#4a5060',bodyHi:'#b0b8c8',tabard:'#2a4a8a',belt:'#4a3420',buckle:'#e0b040',hand:'#c8a890',fore:'#8a90a0',shin:'#7a8090',boot:'#2e2a28',
   trim:'#e0b040',skirt:'#5a6070',skirtDk:'#3e4250',bracer:'#4a3420',knee:'#a8b0c0',folds:false,
   chest:k=>{for(let i=0;i<6;i++)circ((-2.6+i*1.1)*k,(-10.2+(i%2)*.4)*k,.32*k,'#9aa0b0');circ(.4*k,-6.4*k,1*k,'#e0b040');for(let i=0;i<6;i++){const a=i*1.05;R((.4+Math.cos(a)*1.6-.2)*k,(-6.4+Math.sin(a)*1.6-.2)*k,.4*k,.4*k,'#e0b040')}
    blob([-3.2*k,-.4*k,-1.2*k,-.4*k,-1.2*k,2.2*k,-3.2*k,2.2*k],'#5a4430');R(-2.6*k,.2*k,.8*k,.5*k,'#c8a040')}});
  for(let i=0;i<2;i++)strand(H.hip[0]+(i?1.4:-.6),H.hip[1]+.4,(i?.05:-.25)-lean*.6+Math.sin(T0*3+i*2)*.1,6.4,2.8,i?'#2a4a8a':'#22407a',.1,4);break}
 // Dawnguard Paladin: gilded plate, a white tower shield with the sun, a war-hammer
 case 'paladin':{const ph=t*4,w=st==='chase'&&Math.abs(e.vx)>4,sw=st==='slamW',sl=st==='slam',bash=st==='bash',stg=st==='stagger',ha=sw?-2.7:sl?1.5:.7;
  const P={k:1.2,bob:w?-Math.abs(Math.sin(ph))*.8:sl?2:0,lean:sw?-.12:sl?.45:bash?.5:.12,legF:w?[Math.sin(ph)*.45,.4+Math.max(0,-Math.cos(ph))*.45]:sl?[.8,1.2]:[.35,.3],legB:w?[Math.sin(ph+3)*.45,.4]:[-.4,.3],
   armF:[ha+Math.PI/2,.15],armB:stg?[.2,.3]:[1.3,.5],shieldFront:!stg&&!sw&&!sl,headTilt:0,
   head:()=>{blob([-3.6,.2,-4,-5.8,-1,-8.6,3,-8,4.4,-4.6,4,.2],'#e0c878');blob([-3.6,.2,-4,-5.8,-1.4,-8.2,-.6,.2],'#a89048');R(1,-5,3.4,1,'#1a140c');R(2.4,-5.6,.9,4,'#1a140c');
    for(let i=0;i<5;i++){const an=-Math.PI/2+(i-2)*.35;poly([.2,-8.4,.2+Math.cos(an)*4,-8.4+Math.sin(an)*4,.2+Math.cos(an+.12)*3,-8.4+Math.sin(an+.12)*3],'#fff0b0')}},
   backItem:h=>{ctx.save();ctx.translate(h[0]+2.4,h[1]-4);blob([-4,-9,5,-9,5.4,7,.6,11,-4.4,7],'#c8c2b0');blob([-3,-8,4.2,-8,4.4,6.2,.6,9.6,-3.4,6.2],'#f4f0e6');
    circ(.6,-1,2.4,'#d8b040');for(let i=0;i<8;i++){const a=i*.785;R(.6+Math.cos(a)*3.8-.4,-1+Math.sin(a)*3.8-.4,.8,.8,'#d8b040')}
    R(2.6,-7.4,.8,4.4,'#e8dcc0');R(3.6,-7.4,.7,3.4,'#d8ccb0');circ(3.3,-7.6,1.1,'#a8201c');circ(3.3,-7.6,.45,'#d84a3a');ctx.restore()},
   frontItem:h=>{ctx.save();ctx.translate(h[0],h[1]);ctx.rotate(ha);R(-2,-.8,16,1.6,'#5a4430');R(12,-3.6,5,7.2,'#8a8a96');R(12,-3.6,5,1.2,'#d8d8e0');if(sw&&e.t>.5){ctx.globalCompositeOperation='lighter';circ(14.5,0,4,'rgba(255,220,150,.4)');ctx.globalCompositeOperation='source-over'}ctx.restore()}};
  const H=humanoid(P,{limb:'#c8b070',limbDk:'#9a8448',body:'#dcc27c',bodyDk:'#b09450',bodyHi:'#fff6d8',tabard:'#f4f0e6',belt:'#4a3420',buckle:'#e0b040',pauldron:'#e8d08a',hand:'#c8b070',fore:'#d8c080',shin:'#c8b070',boot:'#4a3e30',
   trim:'#fff0b0',skirt:'#dcc27c',skirtDk:'#9a8448',bracer:'#b09450',knee:'#e8d08a',folds:false,
   chest:k=>{ctx.strokeStyle='#fff6d8';ctx.lineWidth=.35*k;ctx.beginPath();ctx.moveTo(3*k,-10*k);ctx.quadraticCurveTo(3.9*k,-6*k,2.9*k,-2.4*k);ctx.stroke();for(let i=0;i<3;i++)circ(3.3*k,(-8.6+i*2.2)*k,.28*k,'#fff0b0');
    R(-3*k,-8.4*k,1.6*k,3.6*k,'#e8dcc0');R(-2.4*k,-8.4*k,.3*k,3.6*k,'#b8aa88');circ(-2.2*k,-8.6*k,.9*k,'#a8201c');circ(-2.2*k,-8.6*k,.4*k,'#d84a3a')}});
  for(let i=0;i<2;i++)strand(H.hip[0]+(i?1.4:-.6),H.hip[1]+.4,(i?.05:-.25)+Math.sin(T0*3+i*2)*.1,7,3,i?'#f4f0e6':'#d8d4c8',.1,4);break}
 // ---- Chapter III ----
 // Penitent: a monk bound in chains, hood frosted white, swinging an iron flail; when it rages its back bleeds light
 case 'penitent':{const ph=t*5,w=st==='chase'&&Math.abs(e.vx)>4,rage=e.hp<e.maxHp*.5,sw=st==='attack';const fa=wind?-2.6:sw?1.4:.6+Math.sin(t*2)*.2;
  const P={k:1.1,bob:w?-Math.abs(Math.sin(ph))*.8:0,lean:wind?-.1:sw?.5:.25,legF:w?[Math.sin(ph)*.5,.4+Math.max(0,-Math.cos(ph))*.5]:[.3,.3],legB:w?[Math.sin(ph+3)*.5,.4]:[-.35,.3],armF:[fa+Math.PI/2,.2],armB:wind?[2.4,.5]:[.4,.9],headTilt:.35,
   head:()=>{blob([-3.4,0,-3.8,-6,-.4,-8.8,3.6,-7.6,4.6,-3.4,3.8,.4],'#d8dce4');blob([-3.4,0,-3.8,-6,-1,-8.4,-.6,0],'#a8aebc');circ(2,-3.6,1,'#0e1014');glow(2,-3.6,1,rage?1:.5,'180,220,255')},
   frontItem:h=>{ctx.save();ctx.translate(h[0],h[1]);for(let i=0;i<5;i++){const a2=fa*.3+i*.12;circ(Math.cos(a2)*i*3,Math.sin(a2)*i*3,.9,'#6a6e78')}const ex=Math.cos(fa*.3+.5)*16,ey=Math.sin(fa*.3+.5)*16;circ(ex,ey,3.4,'#3a3e48');for(let i=0;i<6;i++){const a3=i*1.05;R(ex+Math.cos(a3)*3.4-.6,ey+Math.sin(a3)*3.4-.6,1.2,1.2,'#8a8e98')}ctx.restore()}};
  const H=humanoid(P,{limb:'#5a5662',limbDk:'#3e3a46',body:'#4a4652',bodyDk:'#34303c',bodyHi:'#7a7686',belt:'#2a2620',hand:'#c8b8a8',fore:'#5a5662',shin:'#3a3640',boot:'#1e1c22',skirt:'#3e3a46',skirtDk:'#2a2630',bracer:'#6a6e78'});
  ctx.strokeStyle='#7a7e88';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(H.hip[0]-4,H.hip[1]-10);ctx.lineTo(H.hip[0]+4,H.hip[1]-2);ctx.moveTo(H.hip[0]+4,H.hip[1]-10);ctx.lineTo(H.hip[0]-4,H.hip[1]-2);ctx.stroke();
  R(H.hip[0]-1,H.hip[1]-6.4,2,1.8,'#5a5e68');ctx.strokeStyle='#5a5e68';ctx.lineWidth=.5;ctx.beginPath();ctx.arc(H.hip[0],H.hip[1]-6.4,.8,Math.PI,0);ctx.stroke();
  strand(H.hip[0]+2.4,H.hip[1]-1.2,.1+Math.sin(T0*2)*.1,5,.8,'#a89878',.2,3);circ(H.hip[0]+2.9,H.hip[1]+1.6,.5,'#a89878');
  for(let i=0;i<4;i++)strand(H.hip[0]-3+i*2,H.hip[1],-.1+i*.07+Math.sin(T0*2+i)*.1,7-i%2,2.6,i%2?'#3e3a46':'#4a4652',.1,4);
  if(rage&&Math.random()<.3)Parts.add(e.cx+rand(-4,4),e.y+rand(4,12),{c:'#cfe6ff',vy:-20,life:.5,s:1});break}
 case 'wolf':quad(e,1,{body:'#d8dce4',dk:'#9aa2b2',mane:'#e8ecf4',maneTip:'#ffffff',eye:'#9ad8ff',scars:'#8a92a2'},{ph:t*16,run:(st==='chase'||st==='leap'||st==='feint')?1:0,crouch:wind?3:st==='snapW'?2:0,jaw:atk||wind||st==='snap'||st==='snapW',tilt:st==='leap'?(e.vy<0?.25:-.2):st==='feint'?-.2:0});break;
 // Rime Wraith: a ragged cold shape with a mask of ice and trailing frost
 case 'wraith':{const v=st==='volley',dv=st==='diveW'||st==='dive',k2=v?Math.min(1,e.t/.6):0;ctx.translate(0,-8+Math.sin(T0*2.4+e.x)*1.5);
  for(let i=0;i<6;i++)strand(-1+i*.4,2,Math.PI*.0+(i-2.5)*.18+Math.sin(T0*4+i)*.25,9+Math.sin(T0*5+i)*2,2.8-i*.2,i%2?'#a8c4dc':'#d8e8f4',Math.sin(T0*3+i)*.6,4);
  blob([-5,2,-5.5,-4,-2,-8,3,-7.5,5,-3,4.5,2],'#d8e8f4');blob([-5,2,-5.5,-4,-2.5,-7.6,-2,2],'#a8c4dc');
  blob([-2.6,-6,2.8,-6.2,3.4,-2,0,1,-3,-2],'#eef8ff');R(-1.6,-4.4,1.2,1.4,'#0c1820');R(1,-4.4,1.2,1.4,'#0c1820');ctx.strokeStyle='#9ab8d0';ctx.lineWidth=.3;ctx.beginPath();ctx.moveTo(.4,-6);ctx.lineTo(-.2,-4.8);ctx.lineTo(.5,-3.4);ctx.moveTo(-.2,-4.8);ctx.lineTo(-1.2,-5.4);ctx.stroke();
  for(const [x,y] of[[-4.4,-1],[4.2,-.4],[-1,1.6]])poly([x,y-1.2,x+.6,y,x,y+1.2,x-.6,y],'#eef8ff');if(v||dv)glow(0,-3.8,2+k2*2,.8,'170,220,255');
  for(let i=0;i<4;i++)tseg(-3+i*2,1,(i-1.5)*.3+(dv?-.6:0),5,1.4,.6,'#cfe0ee');break}
 // Dawnguard Pathfinder: living vanguard in furs and a sun-marked hood, crossbow on the back, hand-axe
 case 'pathfinder':{const ph=t*5.5,w=st==='chase'&&Math.abs(e.vx)>4,aim=st==='aim',sw=st==='attack';
  const P={k:1.08,bob:w?-Math.abs(Math.sin(ph))*.8:0,lean:aim?.05:sw?.4:.15,legF:w?[Math.sin(ph)*.5,.4+Math.max(0,-Math.cos(ph))*.5]:[.35,.3],legB:w?[Math.sin(ph+3)*.5,.4]:[-.4,.3],
   armF:aim?[1.55,.05]:wind?[3,.4]:sw?[1.2,.1]:[.7,.9],armB:aim?[1.45,.4]:[.3,.9],
   head:()=>{npcFace('#c8a890','#9a7a68');R(2.2,-4.6,1.1,.6,'#1c1622');blob([-3.6,-4,-3.4,-8.6,1,-9.6,4.4,-7.6,4,-4.6,.4,-6],'#6a5a48');circ(.6,-7.8,1.2,'#d8b040');for(let i=0;i<4;i++)strand(-3+i*1.2,-4,-2.4+i*.1,3,1.4,'#e8e0d0',.2,3)},
   frontItem:h=>{ctx.save();ctx.translate(h[0],h[1]);if(aim){ctx.rotate(0);R(-2,-1,14,2,'#5a4430');R(8,-4,1.4,8,'#3a3028');ctx.strokeStyle='#d8d0c0';ctx.lineWidth=.4;ctx.beginPath();ctx.moveTo(8.7,-4);ctx.lineTo(4,0);ctx.lineTo(8.7,4);ctx.stroke()}else{ctx.rotate(wind?-.6:sw?.3:.9);R(-1,-.7,11,1.4,'#5a4430');poly([9,-1,13,-4,14,1,10,2],'#b8bcc6')}ctx.restore()}};
  if(!aim){ctx.save();ctx.translate(-2.6,-14);ctx.rotate(-2.1);R(-1,-.7,12,1.4,'#5a4430');R(8,-4,1.2,8,'#3a3028');ctx.strokeStyle='#d8d0c0';ctx.lineWidth=.3;ctx.beginPath();ctx.moveTo(8.6,-4);ctx.lineTo(6,0);ctx.lineTo(8.6,4);ctx.stroke();ctx.restore()}
  const H=humanoid(P,{limb:'#6a5a48',limbDk:'#4a3e30',body:'#5a6472',bodyDk:'#3e4652',bodyHi:'#8a94a2',tabard:'#2a4a8a',belt:'#3a2a1a',buckle:'#e0b040',hand:'#c8a890',fore:'#6a5a48',shin:'#5a4a3a',boot:'#2a2420',
   skirt:'#6a5a48',skirtDk:'#4a3e30',bracer:'#4a3e30',folds:false,
   chest:k=>{ctx.strokeStyle='#4a3420';ctx.lineWidth=.8*k;ctx.beginPath();ctx.moveTo(3.4*k,-10*k);ctx.lineTo(-3.2*k,-2.2*k);ctx.stroke();for(let i=0;i<4;i++){const f=i/3;R(lerp(2.2,-1.8,f)*k,lerp(-9,-4.2,f)*k-.6*k,.4*k,1.2*k,'#c8c2b0')}
    circ(1.6*k,-4.4*k,.8*k,'#e0b040')}});
  for(let i=0;i<5;i++)strand(H.neck[0]-3+i*1.2,H.neck[1]+.4,.1+Math.sin(T0*2+i)*.1,2.2,1.5,i%2?'#d8d0c0':'#a89a84',.3,3);break}
 case 'knight':{const k=1.22,ph=t*6,run=st==='chase'||st==='charge',stg=st==='stagger',q=Math.min(1,e.t/0.14),
   sweepW=st==='sweepW',sweep=st==='sweep',bashW=st==='bashW',bash=st==='bash',chg=st==='charge'||st==='chargeW';
  let spA=-.3,armF=[.6,1.1],armB=[1.3,.5],lean=.05;
  if(wind){armF=[.3,1.6];spA=-.25;lean=-.12}else if(st==='attack'){armF=[1.6,0];spA=0;lean=.3}
  else if(sweepW){armF=[3,.4];spA=-2.2;lean=-.2}else if(sweep){armF=[lerp(3,1.1,q),lerp(.4,.1,q)];spA=lerp(-2.2,.7,q);lean=lerp(-.2,.35,q)}
  else if(bashW){armB=[-.5,1.5];lean=-.28}else if(bash){armB=[1.7,.2];lean=.4}else if(chg){armF=[1.5,0];spA=0;lean=st==='charge'?.35:.1}
  if(stg){armB=[.2,.3];lean=-.25}
  const crest=run?.5:0,P={k,bob:run?-Math.abs(Math.sin(ph))*1:0,lean,legF:run?[Math.sin(ph)*.6,.4+Math.max(0,-Math.cos(ph))*.5]:sweep||bash?[.6,.3]:[.35,.3],legB:run?[Math.sin(ph+3)*.6,.4]:[-.4,.3],armF,armB,shieldFront:!stg,
   head:()=>{for(let i=0;i<5;i++)strand(-1.2-i*.4,-8.4+i*.6,-1.95-i*.12+Math.sin(T0*4+i+e.x)*.1-crest,8.4-i*.7,2,i%2?'#6a1420':'#2c0a10',.75,5);
    blob([-3.8,.2,-4.3,-6,-1,-9,3.1,-8.2,4.7,-4.4,4.3,.2],'#4a505e');blob([-3.8,.2,-4.3,-6,-1.6,-8.6,-.6,.2],'#30343f');
    R(.8,-4.8,3.7,1,'#100c10');glow(2.6,-4.3,1.2,wind||sweepW||bashW||st==='chargeW'?1:.55,'255,70,40');
    R(-3.8,-7.6,7.8,1.3,'#b8902a');R(-3.8,-7.6,7.8,.4,'#e8c870');for(let i=0;i<3;i++)poly([-2.6+i*2.4,-7.5,-1.9+i*2.4,-9.4,-1.2+i*2.4,-7.5],'#b8902a');
    strand(-2.6,-7.2,-2.5,6.4,2.2,'#e6dac0',1.25,6);strand(2.8,-7.4,2.75,6,2,'#e6dac0',-1.2,6)},
   backItem:h=>{ctx.save();ctx.translate(h[0]+(bash?4:2.4),h[1]-3.4);ctx.rotate(bash?-.1:0);blob([-3.6,-9,5.6,-9.2,5.8,5,1,10.8,-3.8,5],'#2a2c34');blob([-2.6,-8,4.6,-8.2,4.8,4.5,1,9.4,-2.8,4.5],'#59606e');
    ctx.strokeStyle='#b8902a';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(-2.6,-8);ctx.lineTo(4.6,-8.2);ctx.lineTo(4.8,4.5);ctx.lineTo(1,9.4);ctx.lineTo(-2.8,4.5);ctx.closePath();ctx.stroke();
    R(0,-3,2.2,1.6,'#d8b860');strand(.3,-3,-2.6,3,1,'#d8b860',.9,3);strand(1.9,-3,2.6,3,1,'#d8b860',-.9,3);R(.6,-1.4,1,3,'#d8b860');ctx.restore()},
   frontItem:h=>{ctx.save();ctx.translate(h[0],h[1]);weaponShape('spear',spA,22);if(sweep&&q<1){ctx.rotate(spA);glow(24,0,2,.8,'255,200,140')}ctx.restore()}};
  const H=humanoid(P,{limb:'#3b3f4a',limbDk:'#2a2d36',body:'#4a4f5c',bodyDk:'#353944',bodyHi:'#8a90a4',tabard:'#7a1b24',belt:'#2a1a12',buckle:'#b8902a',pauldron:'#5a6070',hand:'#3b3f4a',fore:'#4a505c',shin:'#4a505c',boot:'#22252c',
   trim:'#b8902a',skirt:'#555b68',skirtDk:'#33363f',bracer:'#2a2d36',knee:'#6a7080',folds:false,
   chest:plateChest});
  for(let i=0;i<2;i++)strand(H.hip[0]+(i?1.6:-.6)*k,H.hip[1]+.4,(i?.05:-.25)-lean*.6+Math.sin(T0*3+i*2)*.08-(run?.25:0),7*k,3*k,i?'#7a1b24':'#5a141c',.1,4);
  break}
 }ctx.restore()},{flash:e.flash>0,rim:e.type!=='wisp',ol:e.type==='wisp'?'#3a0a04':undefined});
 if(e.hp<e.maxHp&&!e.dead){const w=18,yb=e.y-(e.type==='knight'?19:12);R(e.cx-w/2-.5,yb-.5,w+1,3,'#0a0406');R(e.cx-w/2,yb,w,2,'#3a0a0e');R(e.cx-w/2,yb,w*e.hp/e.maxHp,2,'#c0303a')}
 if(e.burn>0&&Math.random()<.4)Parts.add(e.cx+rand(-4,4),e.cy+rand(-6,6),{c:pick(['#ff8a2a','#ffd080']),vy:-30,life:.3,s:1})}

// ---------- NPCs & objects ----------
// Profile face shared by the villagers (neck at 0,0, facing right). o: closed eyes, old (lined), nose size.
function npcFace(skin,skinDk,o={}){R(-.9,-1.6,2.4,2.6,skinDk);
 ctx.fillStyle=skin;ctx.beginPath();ctx.moveTo(-2.6,-1.6);ctx.quadraticCurveTo(-3.6,-7.6,.6,-7.8);ctx.quadraticCurveTo(3.8,-7.6,3.7,-4.6);
 ctx.lineTo(4.4+(o.nose||0),-3.3);ctx.lineTo(3.6,-2.9);ctx.quadraticCurveTo(3.5,-1.4,2,-.9);ctx.quadraticCurveTo(-.4,-.4,-2.6,-1.6);ctx.fill();
 ctx.fillStyle=skinDk;ctx.beginPath();ctx.moveTo(-1.2,-1.1);ctx.quadraticCurveTo(1.4,-.6,2.6,-1.3);ctx.lineTo(2.2,-.9);ctx.quadraticCurveTo(.2,-.3,-1.2,-1.1);ctx.fill();
 R(2,-4.5,1.1,o.closed?.35:1.1,'#1c1622');if(o.old){R(2.9,-3.8,.9,.35,skinDk);R(1.4,-3.2,1.2,.35,skinDk)}}
function drawNPC(n,t){const face=G.player&&G.player.cx<n.x?-1:1,T0=G.time;const AL={tobin_c:'tobin',tobin_l:'tobin',agna_c:'agna',agna_d:'agna',agna_k:'agna',pell_c:'pell'};if(AL[n.id])n=Object.assign({},n,{id:AL[n.id]});
 if(n.id==='wynn'){const dead=G.save.flags.wynn,br=dead?0:Math.sin(t*1.1)*.4;sprite(n.x,n.y,64,44,()=>{ctx.save();ctx.translate(n.x,n.y);
  // Corporal Wynn, propped against a rock with a wound in his side
  blob([-14,0,-15,-6,-11,-10,-6,-9,-4,-3,-5,0],'#3a3540');blob([-14,0,-15,-6,-13,-8.6,-11,-1],'#2a2630');
  tseg(-2,-2.4,1.5,6.4,3.6,2.8,'#2a2a30');tseg(4.2,-2.2,1.45,5.4,2.8,2.2,'#2a2a30');R(9,-3.2,2.6,3.2,'#1e1a1a');
  tseg(-1.6,-1.6,1.62,6,3.2,2.6,'#23232a');tseg(4.2,-1.4,1.6,5,2.5,2,'#23232a');R(9.4,-2.4,2.4,2.4,'#1a1616');
  ctx.save();ctx.translate(-3,-3);ctx.rotate(-.42+br*.02);
  blob([-3,0,3.4,0,4.4,-6,3.6,-11,-1,-12,-3.8,-10.4,-4.2,-5],'#2c3a5a');blob([-3,0,-.6,0,-1.4,-11.6,-3.8,-10.4,-4.2,-5],'#22304a');
  circ(1,-6.6,1.6,'#d9b45a');for(let i=0;i<6;i++){const a=i*1.05;R(1+Math.cos(a)*2.4-.3,-6.6+Math.sin(a)*2.4-.3,.6,.6,'#d9b45a')}
  R(-.4,-3.6,4.4,1.8,'#e8e0d0');R(1.6,-3.4,1.4,1.2,'#9a1a1a');
  tseg(.8,-10.4,dead?.2:2.2,4.6,2.4,1.9,'#2c3a5a');circ(dead?1.6:2.2,dead?-5.8:-3.2,1.2,'#b08a6a');
  ctx.translate(.4,-11.4);ctx.rotate(dead?.75:.18+br*.05);npcFace('#b08a6a','#8a6a50',{closed:dead});
  ctx.fillStyle='#4a3020';ctx.beginPath();ctx.moveTo(-3.2,-2);ctx.quadraticCurveTo(-4,-8.6,1,-8.2);ctx.quadraticCurveTo(3.8,-8,3.6,-6);ctx.lineTo(1,-6.2);ctx.lineTo(-1,-4.4);ctx.fill();
  if(!dead)R(2.4,-2,1.2,.4,'#6a4a3a');ctx.restore();
  tseg(-6,-12,-.2,5,2.6,2,'#2c3a5a');
  ctx.save();ctx.translate(14,-.2);ctx.rotate(.5);blob([-3,0,-3,-2.6,0,-4,3,-2.6,3,0],'#5a6070');blob([-3,0,-3,-2.6,-1,-3.6,-1,0],'#3a3f4a');R(-3,-.6,6,.6,'#d9b45a');R(.6,-3,.4,1.4,'#2a2a30');ctx.restore();
  ctx.save();ctx.translate(-20,-.6);ctx.rotate(-.08);R(0,0,13,.9,'#5a4430');poly([13,-.4,15,.5,13,1.4],'#5a4430');ctx.restore();R(-24,-.3,3.2,.9,'#4a3826');
  ctx.restore()});return}
 // Loyalists in the castle, on one knee, heads bowed. They do not get up when you pass.
 if(n.id.startsWith('kneel_')){const v=n.id.charCodeAt(6)-97;sprite(n.x,n.y,64,48,()=>{ctx.save();ctx.translate(n.x,n.y);ctx.scale(face,1);
  const P={k:1.05,bob:4.5+Math.sin(t*1.3+v)*.2,lean:.45,legF:[1.5,2.6],legB:[-.2,.2],armF:v===2?[.25,.4]:[.9,1.5],armB:v===2?[1.4,.2]:[.6,1.1],headTilt:.65,
   head:()=>{blob([-3.4,.4,-4,-5.6,-1,-8.4,3,-7.8,4.4,-4.4,4,.4],'#5a6070');blob([-3.4,.4,-4,-5.6,-1.4,-8,-.6,.4],'#3a3f4a');R(1,-4.8,3.2,1,'#100c10');R(-3.6,-7.6,7.4,1.2,'#c8a03a');
    for(let i=0;i<3;i++)poly([-2.8+i*2.4,-7.5,-2.2+i*2.4,-9.6,-1.6+i*2.4,-7.5],'#c8a03a')},
   frontItem:h=>{if(v===1)return;ctx.save();ctx.translate(h[0],h[1]);weaponShape('sword',1.5,14);ctx.restore()}};
  humanoid(P,{limb:'#3b3f4a',limbDk:'#2a2d36',body:'#4a4f5c',bodyDk:'#353944',bodyHi:'#c8a03a',tabard:'#7a1b24',belt:'#2a1a12',buckle:'#c8a03a',hand:'#3b3f4a',fore:'#4a505c',shin:'#4a505c',boot:'#22252c',
   trim:'#b8902a',skirt:'#4a4f5c',skirtDk:'#2a2d36',bracer:'#2a2d36',knee:'#6a7080',folds:false,chest:plateChest});
  if(v===1){R(4,-1.4,16,1.4,'#bdb6a8');R(2,-2.4,3,3,'#9a8a5a')}   // her sword, laid flat before her
  ctx.restore()});return}
 sprite(n.x,n.y,56,52,()=>{ctx.save();ctx.translate(n.x,n.y);ctx.scale(face,1);const br=Math.sin(t*1.6+n.x)*.4;
  const base={k:1,bob:br,lean:.04,legF:[.12,.15],legB:[-.12,.15],armF:[.3,.5],armB:[-.1,.5]};
  if(n.id==='agna'){const fl=Math.sin(t*9)*.4;   // Sister Agna: blind, hunched, a candle in her hand
   const H=humanoid(Object.assign(base,{robe:1,lean:.2,armF:[1.25,1.25],armB:[.6,.7],
    cape:(nk,sh)=>{blob([nk[0]-4.6,nk[1]+.4,nk[0]-1.4,nk[1]-1.4,nk[0]+1,nk[1]+1.6,nk[0]-3.4,nk[1]+5],'#2e2e3a')},
    head:()=>{blob([-4.6,-1,-5,-6.6,-1.8,-10,2.4,-9.6,4.6,-6.6,4.4,-2,1,.8],'#3a3a48');npcFace('#d8c4b0','#b09a88',{old:1});
     ctx.strokeStyle='#e8e2d6';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(-2.6,-1.6);ctx.quadraticCurveTo(-3.4,-7.4,.6,-8.2);ctx.quadraticCurveTo(3.6,-8,3.8,-5.6);ctx.stroke();R(-.6,-5.2,4.8,1.5,'#ece6da');R(-2.4,-5,2,1,'#d8d0c4')},
    frontItem:h=>{R(h[0]-.8,h[1]-5.4,1.6,5.6,'#e8dcc0');R(h[0]-1,h[1]-4.8,.5,2.2,'#f4ecd8');R(h[0]+.5,h[1]-3.6,.5,1.6,'#f4ecd8');R(h[0]-1.6,h[1],3.2,.8,'#8a7a5a');ctx.globalCompositeOperation='lighter';ctx.fillStyle='#ff9a3a';ctx.beginPath();ctx.ellipse(h[0],h[1]-7+fl*.2,1.1,2+fl*.3,0,0,7);ctx.fill();circ(h[0],h[1]-6.6,.6,'#fff0c0');circ(h[0],h[1]-6.6,3,'rgba(255,170,80,.2)');ctx.globalCompositeOperation='source-over'}}),
    {limb:'#3a3a48',limbDk:'#2a2a36',body:'#3e3e4e',bodyDk:'#2c2c3a',bodyHi:'#5a5a6e',robe:'#3a3a48',robeDk:'#2a2a36',belt:'#8a7a5a',hand:'#d8c4b0',fore:'#3e3e4e',armUp:'#3e3e4e',
     chest:k=>{for(let i=0;i<12;i++)circ((-5.6+i*1.05)*k,(10.4+Math.sin(i*1.7)*.25)*k,.32*k,i%2?'#c87a3a':'#e8a050');ctx.strokeStyle='#2a2a36';ctx.lineWidth=.4*k;ctx.beginPath();ctx.moveTo(1*k,1*k);ctx.lineTo(1.6*k,9.6*k);ctx.moveTo(3.4*k,1*k);ctx.lineTo(4.6*k,9.6*k);ctx.stroke()}});
   for(let i=0;i<6;i++)circ(H.hip[0]+1+i*.5,H.hip[1]+1+i*1.3,.55,i===5?'#c8a040':'#6a5a4a')}
  if(n.id==='halvard'){const sw=Math.sin(t*1.3);
   const H=humanoid(Object.assign(base,{robe:1,lean:.1,armF:[1.2+sw*.12,.9],armB:[.2,.4],
    cape:(nk,sh)=>{blob([nk[0]-4,nk[1]+.4,nk[0]-1,nk[1]-1.4,nk[0]+1,nk[1]+.8,nk[0]-2.4,nk[1]+3],'#46361f')},
    collar:(nk,sh)=>{strand(nk[0]+1.2,nk[1]+.6,.18,13,1.8,'#8a3418',.1,4);strand(nk[0]-.6,nk[1]+.4,.08,12,1.6,'#6e2a14',.1,4);R(nk[0]+.8,nk[1]+7,1.6,1.2,'#d9a24a');poly([nk[0]+2.6,nk[1]+12.2,nk[0]+3.1,nk[1]+10.4,nk[0]+3.6,nk[1]+12.2],'#e8a040')},
    head:()=>{npcFace('#c9a27e','#a07a5a',{old:1,nose:.3});ctx.fillStyle='#d6d0c4';ctx.beginPath();ctx.moveTo(-3.2,-2.2);ctx.quadraticCurveTo(-4,-5,-2.4,-6.6);ctx.lineTo(-1.4,-5);ctx.quadraticCurveTo(-1.8,-3,-1.4,-2);ctx.fill();
     R(1.4,-5.5,2.2,.7,'#e6e0d4');strand(1,-1.4,.12+Math.sin(T0*1.4)*.04,6.4,3.2,'#e6e0d4',-.15,5);strand(2.4,-1.8,.25,4.6,1.4,'#c8c2b6',-.1,4)},
    frontItem:h=>{ctx.save();ctx.translate(h[0],h[1]);R(-.4,0,.8,2.4,'#3a3530');ctx.translate(0,2.4);ctx.rotate(sw*.22);
     R(-2.2,0,4.4,1,'#2a2420');R(-2.2,6.2,4.4,1,'#2a2420');R(-2.2,0,.7,7,'#2a2420');R(1.5,0,.7,7,'#2a2420');ctx.globalCompositeOperation='lighter';circ(0,3.6,3.2,'rgba(255,190,100,.35)');circ(0,3.6,1.7,'#ffcf7a');circ(0,3.4,.8,'#fff4d8');ctx.globalCompositeOperation='source-over';
     poly([-2.4,0,0,-2.2,2.4,0],'#2a2420');ctx.restore()}}),
    {limb:'#5a4630',limbDk:'#4a3826',body:'#5a4630',bodyDk:'#46361f',bodyHi:'#7a6044',robe:'#5a4630',robeDk:'#44341f',belt:'#b8a070',hand:'#c9a27e',fore:'#5a4630',armUp:'#5a4630',
     chest:k=>{ctx.strokeStyle='#44341f';ctx.lineWidth=.45*k;ctx.beginPath();ctx.moveTo(.6*k,1*k);ctx.lineTo(.4*k,10*k);ctx.moveTo(3.2*k,1*k);ctx.lineTo(4.4*k,10*k);ctx.stroke();R(-5.8*k,10*k,12*k,1*k,'#3a2c18');
      R(1.4*k,4.4*k,2.2*k,2.2*k,'#6e5a3c');for(let i=0;i<4;i++){circ((1.5+i*.66)*k,4.4*k,.16*k,'#c8b890');circ((1.5+i*.66)*k,6.6*k,.16*k,'#c8b890')}
      for(let i=0;i<6;i++)circ((-2.2+Math.sin(i*.6)*.4)*k,(.8+i*.9)*k,.4*k,i===5?'#b8a070':'#7a5a34')}});
   for(let i=0;i<3;i++)strand(H.hip[0]-2+i*2.2,H.hip[1]+11.4-br,.1*(i-1)+Math.sin(T0*2+i)*.06,1.6,3.2,'#44341f',0,2)}
  if(n.id==='maren'){const st=Math.sin(t*2.2);
   const H=humanoid(Object.assign(base,{robe:1,lean:.15+st*.03,armF:[1.1+st*.35,1.5],armB:[.6,1.1],
    collar:(nk,sh)=>{blob([nk[0]-4.6,nk[1]+.6,nk[0]-1,nk[1]-1.2,nk[0]+3.8,nk[1]+.4,nk[0]+3.4,nk[1]+4,nk[0]-.6,nk[1]+5.4,nk[0]-4.4,nk[1]+4],'#6e3a40');blob([nk[0]-4.6,nk[1]+.6,nk[0]-1,nk[1]-1.2,nk[0]-.6,nk[1]+5.2,nk[0]-4.4,nk[1]+4],'#55282e');for(let i=0;i<6;i++)strand(nk[0]-4+i*1.45,nk[1]+4.2+Math.sin(i/5*Math.PI)*1.2,.05,1.5,.45,'#8a4a52',0,2)},
    head:()=>{npcFace('#d2b090','#b08a70');for(let i=0;i<3;i++)strand(-2.8+i*.5,-4.6,-.25-i*.08,3.4,1,'#b4b0b6',.15,3);
     ctx.fillStyle='#7a5a3a';ctx.beginPath();ctx.moveTo(-3.6,-2.6);ctx.quadraticCurveTo(-4.6,-8.8,.6,-8.6);ctx.quadraticCurveTo(4.2,-8.4,3.8,-5.6);ctx.quadraticCurveTo(1,-6.6,-1.4,-5.4);ctx.quadraticCurveTo(-2.6,-4,-3.6,-2.6);ctx.fill();
     R(-1.4,-8.2,4,.6,'#9a7a52');for(let i=0;i<2;i++)strand(-3.8,-5.4+i,-1.9+i*.3+Math.sin(T0*2.5+i)*.18,4.4-i,1.6,'#6a4a2e',.4,4)},
    frontItem:h=>{ctx.save();ctx.translate(h[0],h[1]);ctx.rotate(.5+st*.25);R(-.4,-1,.8,11,'#7a5a3a');ctx.fillStyle='#5a4028';ctx.beginPath();ctx.ellipse(0,10.4,1.6,1,0,0,7);ctx.fill();ctx.restore()}}),
    {limb:'#4e4256',limbDk:'#3e3446',body:'#6b5a6e',bodyDk:'#4e4256',bodyHi:'#8a7a8e',robe:'#4e4256',robeDk:'#3a3042',hand:'#d2b090',fore:'#6b5a6e',armUp:'#6b5a6e'});
   ctx.save();ctx.translate(H.hip[0],H.hip[1]);ctx.rotate(.15+st*.03);blob([-1.6,-2,3.6,-2.4,4.6,4,4.2,10.6,0,11,-1.4,4],'#c8b898');R(-1.4,-2.2,5,1,'#a89878');
   R(.6,4,2.8,2.4,'#b8a888');R(.6,4,2.8,.4,'#9a8a6a');circ(2.4,8,.9,'rgba(120,90,60,.3)');for(let i=0;i<6;i++)circ(.2+i*.7,10.2,.16,'#8a7a5a');
   strand(-1.4,-1.6,-1.9+Math.sin(T0*2)*.15,3.4,.6,'#a89878',.4,3);ctx.restore()}
  const tph=(t*.33+n.x*.013)%1;
  if(n.id==='tobin'){const swing=tph<.15;
   const H=humanoid(Object.assign(base,{k:.72,bob:tph<.2?-Math.abs(Math.sin(tph*31))*1.5:Math.abs(Math.sin(t*3))*-.5,armF:swing?[lerp(3,.5,tph/.15),.2]:[.5,.4],armB:swing?[.8,.5]:[-.1,.5],
    head:()=>{npcFace('#e0b890','#c09470');R(2.6,-3,.5,.5,'#c07a5a');R(3.4,-3.2,.5,.5,'#c07a5a');R(1.6,-2,1.6,.8,'#f0e0c0');R(2.2,-2.1,.3,1,'#d8c4a0');
     ctx.fillStyle='#6a4a2a';ctx.beginPath();ctx.moveTo(-3.4,-2.4);ctx.quadraticCurveTo(-4.4,-8.8,.6,-8.6);ctx.quadraticCurveTo(4.4,-8.4,4,-5.4);ctx.lineTo(2.6,-6);ctx.lineTo(1.6,-5.2);ctx.lineTo(.4,-6.2);ctx.lineTo(-1,-5);ctx.lineTo(-1.6,-2.4);ctx.fill();
     for(let i=0;i<4;i++)strand(-2.6+i*1.4,-8,Math.PI+(i-1.5)*.35+Math.sin(T0*3+i)*.08,2+(i%2),1.4,'#6a4a2a',0,3)},
    frontItem:h=>{ctx.save();ctx.translate(h[0],h[1]);ctx.rotate(swing?-.4:-.2);R(-.6,-9,1.4,10,'#9a7a54');R(-.6,-9,.5,10,'#b8946a');R(-2.2,-.6,4.4,1.1,'#6a4a2a');ctx.restore()}}),
    {limb:'#7a5a3a',limbDk:'#5a4228',body:'#8a6a44',bodyDk:'#6a4e30',bodyHi:'#a6845a',hand:'#e0b890',fore:'#e0b890',armUp:'#8a6a44',shin:'#5a4228',boot:'#3a2a1c',scarf:'#9a1e2e',scarfDk:'#560f1c',
     chest:k=>{R(-2.6*k,-7*k,2.4*k,2.2*k,'#6a7a4a');for(let i=0;i<3;i++)circ((-2.2+i*.8)*k,-7.2*k,.2*k,'#e8d8b0');R(.4*k,-4.6*k,2*k,1.8*k,'#5a6a8a');
      ctx.strokeStyle='#5a3a20';ctx.lineWidth=.6*k;ctx.beginPath();ctx.moveTo(-2.4*k,1.6*k);ctx.lineTo(-2.4*k,-1*k);ctx.lineTo(-3.4*k,-3*k);ctx.moveTo(-2.4*k,-1*k);ctx.lineTo(-1.4*k,-3*k);ctx.stroke()}});
   ctx.save();ctx.translate(H.hip[0],H.hip[1]);ctx.rotate(.04);circ(1.2,-4.6,1.4,'#d9b45a');for(let i=0;i<6;i++){const a=i*1.05;R(1.2+Math.cos(a)*2.2-.25,-4.6+Math.sin(a)*2.2-.25,.5,.5,'#d9b45a')}ctx.restore();
   strand(H.neck[0]-1.6,H.neck[1]+.8,-1.9+Math.sin(T0*4)*.2-(swing?.4:0),5,1.6,'#9a1e2e',.5,4)}
  if(n.id==='dace'){
   humanoid(Object.assign(base,{armF:[1.35,1.95],armB:[.9,1.6],headTilt:Math.sin(t*.5)*.15,
    backItem:()=>{R(-7.6,-30,1.2,30,'#5a4430');for(let i=0;i<3;i++)R(-7.8,-24+i*1.1,1.6,.5,'#2a1e14');R(-7.8,-30.6,1.6,.8,'#d9b45a');poly([-8.6,-30,-7,-35,-5.4,-30],'#c8c2b0');strand(-7,-29,-1.9+Math.sin(T0*2)*.2,5,2.6,'#2c3a5a',.4,4)},
    head:()=>{npcFace('#c09070','#9a7050',{old:1,nose:.2});R(-2.8,-7.4,5.6,1.6,'#e6e6e6');R(-3,-6.2,1.6,3,'#d8d8d8');
     R(-2.4,-6.4,6.2,1.4,'#e8e0d0');R(-1.2,-6.2,1,.9,'#9a1a1a');strand(2.6,-2.6,.6,3.6,1.8,'#e8e8e8',-.5,4);strand(3,-2.4,-.4,2.4,1.2,'#d0d0d0',.3,3);R(1.4,-4.2,.4,2.2,'#8a5a40')}}),
    {limb:'#2a2a30',limbDk:'#202026',body:'#2c3a5a',bodyDk:'#22304a',bodyHi:'#d9b45a',belt:'#3a2a1a',buckle:'#d9b45a',hand:'#c09070',fore:'#2c3a5a',armUp:'#2c3a5a',shin:'#2a2a30',boot:'#1a1a1e',pauldron:'#3a4a6a',trim:'#d9b45a',skirt:'#22304a',bracer:'#22304a',
     chest:k=>{for(const [x,c] of[[-2.8,'#9a1a1a'],[-1.8,'#d9b45a'],[-.8,'#2c6a4a']]){R(x*k,-6.6*k,.9*k,.6*k,c);R(x*k,-6.6*k,.9*k,.15*k,'#e8e0d0')}
      for(let i=0;i<3;i++)circ(2.6*k,(-7+i*2)*k,.3*k,'#d9b45a')}});
   circ(1.4,-17,1.5,'#d9b45a');for(let i=0;i<6;i++){const a=i*1.05;R(1.4+Math.cos(a)*2.4-.3,-17+Math.sin(a)*2.4-.3,.6,.6,'#d9b45a')}}
  if(n.id==='pell'){
   humanoid(Object.assign(base,{lean:.25+Math.sin(t*.8)*.05,armF:[.5,1.2],
    cape:(nk,sh)=>{for(let i=0;i<2;i++)strand(nk[0]-3+i*1.4,nk[1]+9,-.3+Math.sin(T0*2+i)*.1,10-i*2,3.4,i?'#46522c':'#3a4424',.2,4)},
    head:()=>{npcFace('#d2a080','#b08060',{nose:.6});for(let i=0;i<5;i++)R(1+i*.6,-1.6+(i%2)*.4,.35,.35,'#7a5a40');
     ctx.fillStyle='#4a3020';ctx.beginPath();ctx.ellipse(.6,-6.4,6.6,1.4,-.08,0,7);ctx.fill();blob([-2.6,-6.4,-2.4,-10,.8,-10.8,3.6,-9.8,3.6,-6.4],'#5a3a24');R(-2.6,-7.4,6.2,.9,'#8a2a1a');strand(-2,-7.4,-2.4+Math.sin(T0*1.6)*.1,5,.9,'#c8a040',.4,4);strand(-1.8,-7.2,-2.2,3.6,.5,'#6a4a2a',.3,3)},
    backItem:()=>{ctx.save();ctx.rotate(-.06);blob([-12,-26,-3,-27,-2,-10,-11,-9],'#6e5236');blob([-12,-26,-8,-27,-8,-9.4,-11,-9],'#57402a');R(-11.6,-22,9.4,1.2,'#8a6a46');R(-11.6,-15,9.4,1.2,'#8a6a46');
     circ(-13,-17,2.2,'#4a4a4e');circ(-13,-17,1.2,'#2a2a2e');R(-13.4,-21,.8,3,'#3a3a3e');circ(-7,-28.6,2.4,'#3a3a3a');R(-4.6,-30,1,4,'#6a5a3a');
     for(let i=0;i<3;i++){const sw=Math.sin(T0*2.4+i)*.3;ctx.save();ctx.translate(-3.4,-24+i*5);ctx.rotate(sw);R(-.2,0,.4,2,'#8a8a8a');circ(0,2.6,1,'#a8a8b0');ctx.restore()}ctx.restore()}}),
    {limb:'#3a2e22',limbDk:'#2a2018',body:'#5a6a3a',bodyDk:'#46522c',bodyHi:'#6e7e4a',belt:'#3a2a1a',buckle:'#c8a040',hand:'#d2a080',fore:'#5a6a3a',armUp:'#5a6a3a',boot:'#2a1e14',skirt:'#5a6a3a',skirtDk:'#3a4424',bracer:'#3a2e22',
     chest:k=>{const bc=['#c8a040','#a8a8b0','#7a4a2a','#c8a040'];for(let i=0;i<4;i++)circ(2.4*k,(-8.6+i*1.8)*k,.32*k,bc[i]);R(-2.8*k,-6*k,2.2*k,2.4*k,'#7a6a3a');for(let i=0;i<3;i++)R((-2.6+i*.8)*k,-6.2*k,.2*k,2.8*k,'#3a3020');
      blob([-3.2*k,-.4*k,-1*k,-.4*k,-.8*k,2.6*k,-2*k,3.2*k,-3.2*k,2.4*k],'#6e5236');circ(-2*k,1.2*k,.35*k,'#e8c860');blob([3.4*k,-.4*k,4.8*k,-.2*k,4.6*k,2*k,3.4*k,2*k],'#57402a')}})}
  ctx.restore()})}
function drawShrine(o,t,lit){sprite(o.x,o.y,40,40,()=>{ctx.save();ctx.translate(o.x,o.y);ctx.fillStyle='#3a3540';ctx.beginPath();ctx.roundRect(-10,-4,20,4,1);ctx.fill();ctx.fillStyle='#4e4856';ctx.beginPath();ctx.roundRect(-5,-19,10,15,1);ctx.fill();
 R(-5,-19,10,1,'#6a6476');ctx.fillStyle='#5a5462';ctx.beginPath();ctx.ellipse(0,-20,8,2.5,0,0,7);ctx.fill();R(-2,-14,4,1,'#d8ccb0');R(-2,-16,1,2,'#d8ccb0');R(1,-16,1,2,'#d8ccb0');ctx.restore()});
 ctx.save();ctx.translate(o.x,o.y);const f=Math.sin(t*9)*1.2,h=lit?11:7;ctx.globalCompositeOperation='lighter';
 ctx.fillStyle='#ff5a14';ctx.beginPath();ctx.ellipse(0,-23-h/2+f*.3,3.4,h/2+1,0,0,7);ctx.fill();ctx.fillStyle='#ffa040';ctx.beginPath();ctx.ellipse(0,-23-h/2.4,2.2,h/2.6,0,0,7);ctx.fill();ctx.fillStyle='#fff0c0';ctx.beginPath();ctx.ellipse(0,-22.5-h/4,1,h/4,0,0,7);ctx.fill();
 ctx.globalCompositeOperation='source-over';ctx.restore()}
function drawLore(o,t){const k=(LORE_META[o.id]||['','sign'])[1];sprite(o.x,o.y,64,52,()=>{ctx.save();ctx.translate(o.x,o.y);
 switch(k){
 case 'tomb':ctx.fillStyle='#3a3540';ctx.beginPath();ctx.roundRect(-11,-9,22,9,1);ctx.fill();R(-11,-9,22,1,'#5a5462');poly([-12,-9,-1,-9,-2,-12,-12,-11],'#4a4552');poly([2,-9,12,-9,12,-11,3,-10.5],'#4a4552');R(-5,-6,10,1,'#24212a');break;
 case 'tablet':ctx.fillStyle='#2e2a32';ctx.beginPath();ctx.roundRect(-7,-17,14,17,[5,5,0,0]);ctx.fill();R(-5,-13,10,.8,'#8a8290');R(-5,-10,7,.8,'#8a8290');R(-5,-7,9,.8,'#8a8290');R(-5,-4,6,.8,'#8a8290');break;
 case 'book':R(-6,-6,12,6,'#3a2a20');R(-5,-9,10,3,'#5a3a24');R(-4,-9,8,.8,'#d8ccb0');R(0,-9,.6,3,'#2a1a10');break;
 case 'board':R(-9,-22,2,22,'#3a2a1c');R(7,-22,2,22,'#3a2a1c');R(-10,-22,20,13,'#4a3424');for(let i=0;i<7;i++)R(-9+hash2(i,1)*14,-21+hash2(i,2)*9,4,4,i%3?'#d8ccb0':'#c8b890');break;
 case 'chair':R(-4,-12,2,12,'#5a3a24');R(-4,-12,8,2,'#5a3a24');R(-4,-6,8,2,'#6a4a2a');R(3,-6,1.5,6,'#5a3a24');R(6,-4,6,1.5,'#3a2a1c');R(6,-6,6,2,'#8a7a6a');if(Math.sin(t*2)>0)R(8,-9,1,2,'rgba(220,220,220,.4)');break;
 case 'memorial':ctx.fillStyle='#4a4552';ctx.beginPath();ctx.roundRect(-5,-30,10,30,[4,4,0,0]);ctx.fill();for(let i=0;i<9;i++)R(-3.5,-26+i*3,7*(.6+hash2(i,4)*.4),.8,'#2a2630');R(-7,-2,14,2,'#3a3540');break;
 case 'sign':R(-1,-20,2,20,'#3a2a1c');ctx.fillStyle='#c8b890';ctx.beginPath();ctx.roundRect(-6,-20,12,10,1);ctx.fill();R(-4,-17,8,.8,'#6a5a40');R(-4,-15,6,.8,'#6a5a40');R(-4,-13,7,.8,'#6a5a40');break;
 case 'mask':ctx.save();ctx.translate(0,-3);ctx.rotate(-.35);blob([-4,-1,-3.6,-4.2,0,-5.4,3.6,-4.2,4,-1,2.4,2.2,0,3,-2.4,2.2],'#e4dccb');blob([-4,-1,-3.6,-4.2,-1.2,-5.2,-1.6,2.6],'#bfb6a4');
  R(-2.6,-2.2,1.8,1.2,'#1a1010');R(.8,-2.2,1.8,1.2,'#1a1010');R(-2.2,-1.2,1,.5,'#4a2010');R(1.2,-1.2,1,.5,'#4a2010');ctx.restore();R(-7,-1,4,1,'#4a3220');R(4,-1.2,3,1,'#4a3220');break;
 case 'tent':poly([-13,0,0,-17,13,0],'#7e6e58');poly([0,-17,13,0,4,0],'#5e5040');poly([-3,0,0,-8,3,0],'#1a1410');R(-.5,-21,1,5,'#3a2a1c');R(.5,-21,5,3,'#2c3a5a');circ(3,-19.5,.9,'#d9b45a');
  ctx.strokeStyle='#4a3a2a';ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(-6,-8);ctx.lineTo(-16,0);ctx.moveTo(6,-8);ctx.lineTo(16,0);ctx.stroke();R(-8,-1,3,1,'#3a2a1c');break;
 case 'urns':R(-12,-1.4,24,1.4,'#3a2a1c');R(-12,-13,24,1.2,'#3a2a1c');for(let i=0;i<4;i++){const x=-9+i*6,h=6+(i%2)*2;ctx.fillStyle=i===2?'#5a4a3a':'#6e5e4a';ctx.beginPath();ctx.ellipse(x,-1.4-h/2,2.4,h/2,0,0,7);ctx.fill();R(x-1.4,-1.6-h,2.8,1,'#4a3a2a');
   if(i===2){ctx.strokeStyle='#1a1008';ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(x-1,-6);ctx.lineTo(x+.4,-4);ctx.lineTo(x-.4,-2.4);ctx.stroke()}else{ctx.globalCompositeOperation='lighter';circ(x,-1.4-h/2,1,'rgba(255,150,60,.35)');ctx.globalCompositeOperation='source-over'}}
  for(let i=0;i<3;i++){const x=-8+i*8;ctx.fillStyle='#6e5e4a';ctx.beginPath();ctx.ellipse(x,-13-3.4,2.2,3.4,0,0,7);ctx.fill()}break;
 case 'note':R(-4,-2,8,2,'#d8ccb0');R(-3,-3,6,1,'#e8dcc0');R(-2,-2,4,.6,'#6a5a40');break;
 case 'scarecrow':R(-.8,-30,1.6,30,'#4a3424');R(-10,-24,20,1.6,'#4a3424');poly([-6,-24,6,-24,5,-10,-5,-10],'#2c3a5a');R(-1.5,-20,3,3,'#d9b45a');circ(0,-27,3.5,'#a89060');for(let i=0;i<6;i++)R(-8+hash2(i,9)*14,-22+hash2(i,8)*10,2,2.5,'#e8dcc0');break;
 case 'cart':ctx.save();ctx.rotate(-.12);R(-12,-8,20,6,'#4a3424');R(-12,-8,20,1,'#6a4a30');ctx.restore();ctx.strokeStyle='#3a2a1c';ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(9,-7,6,0,7);ctx.stroke();R(8.5,-13,1,12,'#3a2a1c');R(3,-7.5,12,1,'#3a2a1c');R(-6,-3,5,3,'#8a7a5a');break;
 case 'posts':for(let i=0;i<4;i++){R(-11+i*7,-12+(i%2)*2,2,12-(i%2)*2,'#1e1412');R(-11+i*7,-9,2,1,'#d8ccb0')}R(-12,-8,24,1,'#2a1c16');break;
 case 'smallbell':ctx.fillStyle='#b8902a';ctx.beginPath();ctx.moveTo(-3,-1);ctx.quadraticCurveTo(-3,-7,0,-7);ctx.quadraticCurveTo(3,-7,3,-1);ctx.fill();R(-4,-1.5,8,1.5,'#d8b04a');R(-1,-9,2,2,'#7a1420');break;
 case 'portrait':ctx.save();ctx.rotate(-.18);R(-8,-20,14,19,'#6a4a20');R(-6.5,-18.5,11,16,'#3a2a2a');circ(-2.5,-13,2,'#c8a888');R(-4,-11,3,6,'#5a4a3a');R(1,-14,3,9,'#1a1418');R(1.2,-16,2.6,3,'#0a0808');ctx.restore();break;
 // a painting on an easel in the gallery: the royal family, and one still under its cloth (until the reveal)
 case 'easel':{const cov=o.id==='gallery_portrait'&&!G.save.flags.revealed,fam=o.id==='gallery_family',w=fam?22:14,h=fam?14:20,x=-w/2,y=-4-h;
  R(-7,-4,1.6,4,'#3a2a1c');R(5.4,-4,1.6,4,'#3a2a1c');R(x-1.5,y-1.5,w+3,h+3,'#b8902a');R(x,y,w,h,'#2a2026');
  if(cov){blob([x-2,y-2,x+w+2,y-2,x+w+2.6,y+h*.6,x+w-1,y+h+2,x+w*.5,y+h+.6,x+1,y+h+2.4,x-2.6,y+h*.5],'#c8c0b0');strand(x+w*.3,y-1,.1,h,1.2,'#a8a090',.1,4);strand(x+w*.7,y-1,-.05,h+1,1.2,'#a8a090',-.1,4)}
  else if(fam){for(const [fx,sk,hair,sc] of [[x+5,'#d8c0a8','#b8b8b8',1],[x+11,'#d8c0a8','#1a1418',.7],[x+17,'#e0c8b0','#6a4a2a',1]]){circ(fx,y+5,2*sc,sk);R(fx-2*sc,y+7,4*sc,6,fx<x+8?'#5a1418':'#2a3a6a');R(fx-2*sc,y+3,4*sc,1.4,hair)}R(x+3,y+1.6,4,1,'#c8a03a')}
  else{circ(0,y+7,3.4,'#d8c0a8');blob([-3.8,y+7,-4,y+3,0,y+1.6,4,y+3,3.8,y+7,2,y+4.4,-2,y+4.4],'#1a1418');R(-3.4,y+2,6.8,1.2,'#c8a03a');for(let i=0;i<3;i++)poly([-2.8+i*2.4,y+2,-2.2+i*2.4,y,-1.6+i*2.4,y+2],'#c8a03a');R(-4,y+11,8,8,'#5a1418')}
  break}
 case 'toy':ctx.save();ctx.rotate(1.3);R(-2,-8,4,7,'#a8845a');circ(0,-9,2,'#a8845a');R(1.5,-6,3,3,'#d9b45a');ctx.restore();break;
 case 'collar':ctx.strokeStyle='#3a2a1c';ctx.lineWidth=2.2;ctx.beginPath();ctx.ellipse(0,-2.5,9,2.5,0,0,7);ctx.stroke();for(let i=0;i<6;i++)R(-8+i*3,-3.5,1,1,'#8a8a8a');R(-1.5,-1,3,2,'#c8a040');break;
 case 'bones':for(let i=0;i<4;i++){ctx.save();ctx.translate(-8+i*5,-2);ctx.rotate(hash2(i,3)*3);R(-3,-.5,6,1.2,'#d8d0b8');ctx.restore()}circ(4,-3,2.2,'#d8d0b8');R(3,-3.5,.8,.8,'#1a1410');R(4.8,-3.5,.8,.8,'#1a1410');
  ctx.save();ctx.translate(-5,-4);ctx.rotate(-.5);poly([-3,-4,4,-4,4,2,.5,4,-3,2],'#5a5f6b');R(-.5,-2,2,2,'#d9b45a');ctx.restore();break;
 case 'boat':ctx.fillStyle='#3a2a1c';ctx.beginPath();ctx.moveTo(-14,-6);ctx.lineTo(14,-6);ctx.lineTo(10,0);ctx.lineTo(-10,0);ctx.fill();R(-13,-6,26,1,'#5a4030');R(-4,-8,8,2,'#2c3a5a');R(-1,-8,2,1,'#d9b45a');R(16,-16,2,16,'#3a2a1c');break;
 case 'offering':R(-8,-3,4,3,'#6a5a4a');R(-7,-4,2,1,'#3a1010');R(-2,-5,2,5,'#d8ccb0');R(2,-6,2,6,'#d8ccb0');R(6,-2,4,2,'#4a4040');R(6,-3,4,1,'#6a6060');break;
 default:R(-6,-2,12,2,'#d8ccb0')}
 ctx.restore()});
 const read=G.save&&G.save.lore&&G.save.lore[o.id];ctx.globalAlpha=read?.25:.5+.3*Math.sin(t*3);ctx.globalCompositeOperation='lighter';circ(o.x,o.y-30-Math.sin(t*2)*1.5,1.4,'#ffd08a');ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1}
function drawOrb(x,y,t,c1,c2,r=4){const b=Math.sin(t*3)*2;ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle=c2;ctx.globalAlpha=.35;ctx.beginPath();ctx.arc(x,y-10+b,r+2+Math.sin(t*6),0,7);ctx.fill();ctx.globalAlpha=1;
 ctx.fillStyle=c1;ctx.beginPath();ctx.arc(x,y-10+b,r,0,7);ctx.fill();R(x-1,y-11+b,2,2,'#fff');ctx.restore()}
function drawTorch(d,t){const fl=Math.sin(t*11+d.x)*1.2;R(d.x-1,d.y-22,2,8,'#3a2a1a');R(d.x-3,d.y-24,6,2,'#2a1a10');ctx.globalCompositeOperation='lighter';ctx.fillStyle='#ff7a2a';ctx.beginPath();ctx.ellipse(d.x,d.y-28+fl*.4,2.4,4-fl*.3,0,0,7);ctx.fill();ctx.fillStyle='#ffd080';ctx.beginPath();ctx.ellipse(d.x,d.y-27.5,1.2,2.4,0,0,7);ctx.fill();ctx.globalCompositeOperation='source-over'}
function drawFire(d,t){R(d.x-9,d.y-3,18,3,'#2a1a10');R(d.x-7,d.y-5,6,2,'#4a3020');R(d.x+1,d.y-5,6,2,'#3a2418');ctx.globalCompositeOperation='lighter';
 for(let i=0;i<5;i++){const h=6+Math.sin(t*9+i*2)*3+(i===2?5:0);ctx.fillStyle=i%2?'#ff6a1a':'#ffa040';ctx.beginPath();ctx.ellipse(d.x-6+i*3+1.5,d.y-5-h/2,1.8,h/2,0,0,7);ctx.fill()}ctx.fillStyle='#fff0c0';ctx.beginPath();ctx.ellipse(d.x,d.y-9,1.2,3,0,0,7);ctx.fill();ctx.globalCompositeOperation='source-over'}
function drawGate(gt,t){const x=gt.x*TILE,y=gt.y*TILE;R(x+1,y,14,16,'rgba(10,8,12,.55)');for(let i=0;i<4;i++){R(x+1+i*4,y,2,16,'#4a4552');R(x+1+i*4,y,1,16,'#6a6476')}R(x,y+5,16,2,'#5a5462');R(x,y+12,16,1,'#3a3540')}
function drawVeil(tx,ty,t){const x=tx*TILE,y=ty*TILE;for(let i=0;i<5;i++){const h=hash2(tx*5+i,ty),w=Math.sin(t*3+h*9+ty)*2;R(x+2+i*3+w,y,2,16,i%2?'#2a0e3a':'#160820');if(h<.4)R(x+i*3+w,y+h*14,4,1,'#6a2a8a')}
 ctx.globalAlpha=.25+.15*Math.sin(t*4+tx);R(x,y,16,16,'#7a3aaa');ctx.globalAlpha=1}

// ---------- Atmosphere: drifting mist, light shafts, out-of-focus foreground, floating motes, contact shadows, grading ----------
// Per area: [hanging foreground, ground foreground, mist strength, light shafts]. Drawing only; off with Lighting: Simple.
const ATMO_K={crypt:['chains','rubble',.12,2],village:['leaves','grass',.16,4],fields:['leaves','grass',.2,4],tower:['banners','rubble',.12,3],
 well:['stalac','rocks',.2,2],mill:['leaves','grass',.16,3],chapel:['chains','rubble',.1,4],camp:['banners','grass',.18,3],bridge:['ropes','reeds',.26,3],
 road:['leaves','grass',.24,3],coast:['ropes','reeds',.26,4],deep:['stalac','rocks',.2,2],tide:['stalac','rocks',.22,3],snow:['pines','snowrock',.22,3],
 abbey:['chains','rubble',.12,4],glacier:['icicles','snowrock',.2,3],castle:['banners','rubble',.18,2],keep:['banners','rubble',.08,4],wall:['banners','rubble',.2,2],
 light:['ropes','reeds',.26,0]};
const atmoK=a=>ATMO_K[a]||[null,null,.12,2];
const atmoOn=()=>SET.light!=='simple';
function roomProg(cy,room){const ry=room.oy*TILE,rh=room.h*TILE;return rh>VH?clamp((cy-ry)/(rh-VH),0,1):.5}
const MIST={};
function mistTex(area){if(MIST[area])return MIST[area];const A=AREAS[area],W=512,H=72,c=mkCanvas(W,H),g=c.getContext('2d'),im=g.createImageData(W,H),d=im.data,[r,gg,b]=hexRGB(mixC(A.fog,'#ffffff',.22));
 const n=(x,y)=>vnoise(x/70,y/22,7)*.7+vnoise(x/26,y/12,8)*.3;
 for(let y=0;y<H;y++){const env=Math.pow(Math.sin(Math.PI*y/H),1.6);for(let x=0;x<W;x++){const k=x/W,v=n(x,y)*(1-k)+n(x-W,y)*k,a=clamp((v-.22)*1.4,0,1)*env,j=(y*W+x)*4;d[j]=r;d[j+1]=gg;d[j+2]=b;d[j+3]=a*255}}
 g.putImageData(im,0,0);return MIST[area]=c}
function drawMist(area,cx,cy,room,t,front){const s=atmoK(area)[2];if(!s||!atmoOn())return;const m=mistTex(area),pr=roomProg(cy,room);ctx.save();ctx.imageSmoothingEnabled=true;
 const bands=front?[[1.3,.86,.55,10,1.1]]:[[.45,.6,1.1,5,1.5]];
 for(const [f,y,a,sp,sc] of bands){const w=512*sc,h=72*sc;ctx.globalAlpha=s*a*2.2;let ox=-((cx*f+t*sp)%w);if(ox>0)ox-=w;const yy=VH*y-h/2+(.5-pr)*50*f;for(let x=ox;x<VW;x+=w)ctx.drawImage(m,x,yy,w+1,h)}
 ctx.restore()}
function rayRGB(A){const m=/rgba\((\d+),(\d+),(\d+),([\d.]+)\)/.exec(A.ray||'');return m?[m[1]+','+m[2]+','+m[3],+m[4]]:['255,220,180',.05]}
function drawShafts(area,cx,t){const n=atmoK(area)[3];if(!n||!atmoOn())return;const [rgb,a0]=rayRGB(AREAS[area]);ctx.save();ctx.globalCompositeOperation='lighter';
 for(let i=0;i<n;i++){const span=VW*1.7,x=(((hash2(i,91)*span-cx*.22+t*1.5*(hash2(i,92)-.5))%span)+span)%span-VW*.35,w=8+hash2(i,93)*22,sk=VH*(.25+hash2(i,94)*.35),
  p=.5+.5*Math.sin(t*(.25+hash2(i,95)*.35)+i*2.3),al=a0*(.7+p*1.1),gr=ctx.createLinearGradient(0,0,0,VH*.95);
  gr.addColorStop(0,`rgba(${rgb},${al})`);gr.addColorStop(.6,`rgba(${rgb},${al*.4})`);gr.addColorStop(1,`rgba(${rgb},0)`);ctx.fillStyle=gr;
  ctx.beginPath();ctx.moveTo(x,-2);ctx.lineTo(x+w,-2);ctx.lineTo(x+w+sk,VH);ctx.lineTo(x+sk-w*.4,VH);ctx.closePath();ctx.fill()}
 ctx.restore()}
const MOTE_C={embers:'255,140,60',ash:'210,196,180',snow:'235,242,255',dust:'255,226,190',motes:'220,170,255',drip:'150,230,220',mist:'220,230,240',rain:'190,205,230'};
function drawMotes(area,cx,cy,t){if(!atmoOn()||SET.parts==='low')return;const c=MOTE_C[AREAS[area].parts]||MOTE_C.dust;ctx.save();ctx.globalCompositeOperation='lighter';
 for(let i=0;i<7;i++){const f=1.5+hash2(i,71)*.6,sw=VW+80,sh=VH+80,x=((hash2(i,72)*sw-cx*f+t*(6+hash2(i,73)*10)*(hash2(i,77)<.5?-1:1))%sw+sw)%sw-40,
  y=((hash2(i,74)*sh-cy*f*.5+t*(hash2(i,75)*8-3)+Math.sin(t*.7+i)*6)%sh+sh)%sh-40,r=3+hash2(i,76)*6,a=.05+.05*Math.sin(t*1.3+i*1.7);
  const gr=ctx.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${c},${a+.04})`);gr.addColorStop(.5,`rgba(${c},${a})`);gr.addColorStop(1,`rgba(${c},0)`);ctx.fillStyle=gr;ctx.fillRect(x-r,y-r,r*2,r*2)}
 ctx.restore()}
// out-of-focus silhouettes that pass in front of the scene at the top and bottom edges
const FGC={};
function fgTex(area){if(FGC[area])return FGC[area];const A=AREAS[area],[tk,bk]=atmoK(area),W=1024,S=2,col=mixC(A.sil,'#000000',.45),lit=mixC(A.fog,A.sil,.35),snowC=mixC(A.fog,'#ffffff',.55);
 const mk=(h,fn)=>{if(!fn)return null;const a=mkCanvas(W*S,h*S),g=a.getContext('2d');g.scale(S,S);g.fillStyle=col;g.strokeStyle=col;g.lineCap='round';fn(g,h);
  const b=mkCanvas(W*S,h*S),bg=b.getContext('2d');bg.filter='blur(2.5px)';bg.drawImage(a,0,0);bg.filter='none';return b};
 const E=(g,x,y,rx,ry)=>{g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()};
 const TOP={
  leaves:(g)=>{for(let i=0;i<7;i++){const x=hash2(i,201)*W,l=18+hash2(i,202)*36,bend=(hash2(i,203)-.5)*30;g.lineWidth=2.5;g.beginPath();g.moveTo(x,-4);g.quadraticCurveTo(x+bend,l*.5,x+bend*.6,l);g.stroke();
    for(let j=0;j<9;j++){const k=j/8,px=x+bend*k*.9+(hash2(i*9+j,204)-.5)*16,py=k*l+(hash2(i*9+j,205)-.5)*6;E(g,px,py,4+hash2(j,i)*5,3+hash2(i,j)*4)}
    g.lineWidth=1;for(let j=0;j<3;j++){const vx=x+(hash2(i,206+j)-.5)*30,vl=l+10+hash2(j,i+7)*30;g.beginPath();g.moveTo(vx,0);g.quadraticCurveTo(vx+4,vl*.6,vx-2,vl);g.stroke()}}},
  chains:(g)=>{g.lineWidth=1.4;for(let i=0;i<6;i++){const x=hash2(i,211)*W,l=16+hash2(i,212)*48;for(let y=-2;y<l;y+=4){g.beginPath();i%2?g.ellipse(x,y,1.3,2.4,0,0,7):g.ellipse(x,y,.6,2.4,0,0,7);g.stroke()}
    if(hash2(i,213)<.5){g.beginPath();g.moveTo(x-1,l);g.quadraticCurveTo(x+5,l+4,x+3,l+9);g.stroke()}else{g.fillRect(x-4,l,8,9);g.fillRect(x-5,l-1,10,2)}}
   for(let i=0;i<3;i++){const x=hash2(i,214)*W;g.beginPath();g.moveTo(x-30,0);g.lineTo(x+30,0);g.lineTo(x+22,14+hash2(i,215)*10);g.lineTo(x+8,8);g.lineTo(x-4,22);g.lineTo(x-16,9);g.lineTo(x-26,16);g.fill()}},
  stalac:(g)=>{g.beginPath();g.moveTo(0,0);for(let x=0;x<=W;x+=8)g.lineTo(x,3+vnoise(x/30,0,9)*8);g.lineTo(W,0);g.fill();
   for(let i=0;i<14;i++){const x=hash2(i,221)*W,w=3+hash2(i,222)*7,l=10+hash2(i,223)*34;g.beginPath();g.moveTo(x-w,4);g.quadraticCurveTo(x-w*.2,l*.6,x,l);g.quadraticCurveTo(x+w*.3,l*.6,x+w,4);g.fill()}},
  icicles:(g)=>{TOP.stalac(g);g.fillStyle=snowC;g.globalAlpha=.35;for(let i=0;i<14;i++){const x=hash2(i,221)*W,l=10+hash2(i,223)*34;g.fillRect(x-.5,6,1,l*.7)}g.globalAlpha=1},
  pines:(g)=>{for(let i=0;i<5;i++){const x=hash2(i,231)*W,dir=hash2(i,232)<.5?-1:1,l=60+hash2(i,233)*60,y0=4+hash2(i,234)*14;g.fillStyle=col;g.lineWidth=2;g.beginPath();g.moveTo(x,y0-6);g.lineTo(x+dir*l,y0+6);g.stroke();
    for(let j=0;j<12;j++){const k=j/11,px=x+dir*l*k,py=y0-6+12*k;g.beginPath();g.moveTo(px-5,py);g.lineTo(px+dir*3,py+8+hash2(j,i)*6);g.lineTo(px+5,py);g.fill()}
    g.fillStyle=snowC;g.globalAlpha=.7;for(let j=0;j<10;j++){const k=j/9,px=x+dir*l*k,py=y0-7+12*k;E(g,px,py,5,1.6)}g.globalAlpha=1;g.fillStyle=col}},
  ropes:(g)=>{g.lineWidth=1.6;for(let i=0;i<4;i++){const x=hash2(i,241)*W,w=90+hash2(i,242)*120,sag=14+hash2(i,243)*18;g.beginPath();g.moveTo(x,-2);g.quadraticCurveTo(x+w/2,sag*2,x+w,-2);g.stroke();
    for(let j=0;j<3;j++){const hx=x+w*(.25+j*.25),hy=sag*(1-Math.pow((j*.25+.25)*2-1,2))*.95,l=8+hash2(i,j+244)*20;g.lineWidth=1;g.beginPath();g.moveTo(hx,hy);g.lineTo(hx+1,hy+l);g.stroke();g.lineWidth=1.6}}},
  banners:(g)=>{for(let i=0;i<4;i++){const x=hash2(i,251)*W,w=12+hash2(i,252)*8,l=26+hash2(i,253)*30;g.fillRect(x-w/2-3,0,w+6,2);g.beginPath();g.moveTo(x-w/2,0);g.lineTo(x+w/2,0);g.lineTo(x+w/2,l);g.lineTo(x+w*.15,l-6);g.lineTo(x-w*.1,l+3);g.lineTo(x-w/2,l-4);g.fill()}
   TOP.chains(g)}};
 const BOT={
  grass:(g,h)=>{g.lineWidth=1.4;for(let i=0;i<9;i++){const x=hash2(i,301)*W,n=8+Math.floor(hash2(i,302)*10);for(let j=0;j<n;j++){const bx=x+(hash2(i*20+j,303)-.5)*34,bh=8+hash2(j,i+304)*22,lean=(hash2(j,i+305)-.5)*16;
    g.beginPath();g.moveTo(bx,h+2);g.quadraticCurveTo(bx+lean*.3,h-bh*.6,bx+lean,h-bh);g.stroke()}E(g,x,h+2,22,5)}},
  rubble:(g,h)=>{for(let i=0;i<7;i++){const x=hash2(i,311)*W;for(let j=0;j<4;j++)E(g,x+(hash2(i,j+312)-.5)*40,h-2-hash2(j,i+313)*4,5+hash2(i,j+314)*9,4+hash2(j,i+315)*5);
    if(hash2(i,316)<.3){g.fillRect(x+14,h-26,10,26);g.beginPath();g.moveTo(x+14,h-26);g.lineTo(x+18,h-31);g.lineTo(x+21,h-27);g.lineTo(x+24,h-29);g.lineTo(x+24,h-26);g.fill()}}},
  rocks:(g,h)=>{BOT.rubble(g,h);g.lineWidth=1.3;for(let i=0;i<6;i++){const x=hash2(i,321)*W;for(let j=0;j<4;j++){const bx=x+j*4,bh=12+hash2(i,j+322)*18;g.beginPath();g.moveTo(bx,h);for(let k=1;k<=6;k++)g.lineTo(bx+Math.sin(k+j)*2.5,h-bh*k/6);g.stroke()}}},
  reeds:(g,h)=>{g.lineWidth=1;for(let i=0;i<8;i++){const x=hash2(i,331)*W;for(let j=0;j<7;j++){const bx=x+(hash2(i*9+j,332)-.5)*24,bh=14+hash2(j,i+333)*24,lean=(hash2(j,i+334)-.5)*8;g.beginPath();g.moveTo(bx,h+2);g.lineTo(bx+lean,h-bh);g.stroke();
    if(j%3===0)E(g,bx+lean,h-bh+3,1.4,3.5)}E(g,x,h+2,16,4)}},
  snowrock:(g,h)=>{BOT.rubble(g,h);g.fillStyle=snowC;g.globalAlpha=.6;for(let i=0;i<7;i++){const x=hash2(i,311)*W;for(let j=0;j<4;j++)E(g,x+(hash2(i,j+312)-.5)*40,h-5-hash2(j,i+313)*4-(3+hash2(j,i+315)*4),4+hash2(i,j+314)*6,1.6)}g.globalAlpha=1;g.fillStyle=col}};
 return FGC[area]={top:mk(64,TOP[tk]),bot:mk(36,BOT[bk&&BOT[bk]?bk:''] ),lit}}
function drawFG(area,cx,cy,room){if(!atmoOn())return;const T=fgTex(area),pr=roomProg(cy,room),f=1.45;ctx.save();ctx.imageSmoothingEnabled=true;ctx.globalAlpha=.92;
 const strip=(c,y,h,shift)=>{if(!c)return;let ox=-(((cx+shift)*f)%1024);if(ox>0)ox-=1024;for(let x=ox;x<VW;x+=1024)ctx.drawImage(c,x,y,1024,h)};
 strip(T.top,-6-pr*14,64,0);strip(T.bot,VH-30+(1-pr)*10,36,377);ctx.restore()}
// a soft shadow under a body standing or hovering over the floor
function contactShadow(cx,by,w){const tx=Math.floor(cx/TILE);let ty=Math.floor(by/TILE),fy=null;for(let i=0;i<5;i++,ty++){const c=rawTile(tx,ty);if(c==='#'||c==='-'){fy=ty*TILE;break}}
 if(fy===null)return;const d=fy-by;if(d<-2||d>70)return;const k=1-Math.max(0,d)/70;ctx.fillStyle=`rgba(0,0,0,${.32*k})`;ctx.beginPath();ctx.ellipse(cx,fy+.5,Math.max(3,w*.65*(.5+k*.5)),1.8+k*.8,0,0,7);ctx.fill()}
function drawShadows(p){if(!atmoOn())return;for(const e of G.enemies)if(!e.dead)contactShadow(e.cx,e.by,e.w);if(G.boss&&!G.boss.dead)contactShadow(G.boss.cx,G.boss.by,G.boss.w);if(!p.dead)contactShadow(p.cx,p.by,p.w+2)}
// colour grade: deepen shadows toward the area's fog colour, and a warm/cool lift at the horizon
const GRADE={};function drawGrade(area,dark=0){if(!atmoOn())return;const A=AREAS[area];const gk=area+VH;let g=GRADE[gk];
 if(!g){g=ctx.createLinearGradient(0,0,0,VH);const mid=mixC(A.fog,'#ffffff',.72);g.addColorStop(0,mixC(A.sky[0],'#ffffff',.5));g.addColorStop(.45,mid);g.addColorStop(1,mixC(A.sil,'#ffffff',.62));GRADE[gk]=g}
 ctx.save();ctx.globalCompositeOperation='multiply';ctx.globalAlpha=1-dark*.75;ctx.fillStyle=g;ctx.fillRect(0,0,VW,VH);ctx.restore()}
// the light that touches a character: the strongest coloured light near it gives a coloured edge on the side facing it
const _rimC={};function areaRim(){const a=G.room&&G.room.area;if(!a||!atmoOn())return'#fff0dc';return _rimC[a]||(_rimC[a]=mixC(mixC(AREAS[a].sky[1],'#ffffff',.6),'#fff0dc',.5))}
const _lc={};function lightRGB(c){return _lc[c]||(_lc[c]=(m=>m?`rgb(${Math.min(255,+m[1]+60)},${Math.min(255,+m[2]+60)},${Math.min(255,+m[3]+60)})`:'#ffd8a0')(/rgba?\((\d+),(\d+),(\d+)/.exec(c)))}
function rimLight(x,y){const Ls=G.rimLights;if(!Ls)return null;let best=null,bk=.12;
 for(const L of Ls){if(!L.c)continue;const dx=L.x-x,dy=L.y-y,d=Math.hypot(dx,dy);if(d>L.r*1.1||d<3)continue;const al=+(/,([\d.]+)\)$/.exec(L.c)||[0,.3])[1],k=(1-d/(L.r*1.1))*Math.min(1,al*3);if(k>bk){bk=k;best={c:lightRGB(L.c),dx:Math.abs(dx)>4?Math.sign(dx):0,dy:dy<-6?-1:dy>6?1:0,a:Math.min(.75,k*.9)}}}
 if(best&&!best.dx&&!best.dy)best.dy=-1;return best}
