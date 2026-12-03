// ================= MUSIC: a small score engine and the soundtrack =================
// Notation: tokens "D4:4" (note:length in 16th steps), "D3+F3+A3:16" (chord), "r:8" (rest), "X:4" (unpitched hit). "|" is ignored.
const NOTE_I={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
function midiOf(n){const m=/^([A-G])([#b]?)(-?\d)$/.exec(n);if(!m)return 36;return 12*(+m[3]+1)+NOTE_I[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)}
function parseSeq(str){const ev=[];let pos=0;for(const tk of str.split(/\s+/)){if(!tk||tk==='|')continue;const [n,d]=tk.split(':');const len=+(d||4);
  if(n!=='r')ev.push({pos,len,notes:n==='X'?[48]:n.split('+').map(midiOf)});pos+=len}return{ev,len:pos}}
// helpers for writing parts
function arpSeq(chords,pat,step){return chords.map(c=>pat.map(i=>c[i%c.length]+':'+step).join(' ')).join(' ')}
function repSeq(tok,n){return Array(n).fill(tok).join(' ')}
const hz=m=>440*Math.pow(2,(m-69)/12);

// ---------- Sampled instruments, made here ----------
// No audio files. Each "sample" is synthesised once into a buffer and then played back at a rate, as a sampler would:
// harp and bass strings by Karplus-Strong (a plucked delay line), a hammered piano string with stretched partials and two
// slightly detuned strings, a cast bell with paired partials that beat, a drum skin with its own modes. One sample covers
// four semitones. Sustained voices (strings, cello, choir, brass) are a harmonic spectrum shaped by the body of the
// instrument or by the vowel, played by a small detuned ensemble across the stereo field with a delayed vibrato.
const SMP={SR:32000,bank:{},waves:{},wctx:null,
 part(d,sr,fr,amp,tau,ph){if(fr>=sr*.47)return;const w=2*Math.PI*fr/sr,c=Math.cos(w),s=Math.sin(w),k=Math.exp(-1/(tau*sr)),n=Math.min(d.length,Math.ceil(tau*sr*7));
  let x=Math.cos(ph||0),y=Math.sin(ph||0),e=amp;for(let i=0;i<n;i++){d[i]+=e*y;const nx=x*c-y*s;y=x*s+y*c;x=nx;e*=k}},
 ks(d,f,sr,T,soft,pos){const N=Math.max(2,Math.round(sr/f-.5)),R=Math.min(.99995,Math.pow(.001,1/(f*T))/Math.cos(Math.PI*f/sr)),ex=new Float32Array(N);let s=0;
  for(let i=0;i<N;i++){s+=((Math.random()*2-1)-s)*soft;ex[i]=s}const pp=Math.max(1,Math.round(N*pos));for(let i=0;i<N;i++)d[i]=ex[i]-ex[(i+pp)%N]*.75;
  d[N]=R*d[0];for(let i=N+1;i<d.length;i++)d[i]=R*.5*(d[i-N]+d[i-N-1]);let x1=0,y1=0;for(let i=0;i<d.length;i++){const y=d[i]-x1+.995*y1;x1=d[i];d[i]=y1=y}return sr/(N+.5)},
 GEN:{
  harp(d,f,sr){return SMP.ks(d,f,sr,Math.min(4,.6+2.6*Math.pow(220/f,.45)),.5,.14)},
  bassp(d,f,sr){return SMP.ks(d,f,sr,1.5,.22,.2)},
  piano(d,f,sr){const B=.0001+.0004*Math.min(1,f/260),tau=Math.min(5,1+3*Math.pow(220/f,.5))/6.9;
   for(let n=1;n<=18;n++){const fn=f*n*Math.sqrt(1+B*n*n),x=Math.PI*n/8,h=n===1?1:Math.abs(Math.sin(x)/x)*1.3,a=h*Math.pow(n,-.9)*(fn>4000?Math.pow(4000/fn,1.5):1),tn=tau/(1+.35*(n-1)),ph=Math.random()*6.3;
    SMP.part(d,sr,fn*.9997,a*.45,tn,ph);SMP.part(d,sr,fn*1.0003,a*.45,tn,ph+.3);SMP.part(d,sr,fn,a*.12,tn*3,ph)}
   let s=0;for(let i=0;i<sr*.03;i++){s+=((Math.random()*2-1)-s)*.25;d[i]+=s*.5*Math.exp(-i/(sr*.006))}},   /* the hammer */
  bell(d,f,sr){for(const [r,a,T] of[[.5,.35,1.5],[1,.55,1.05],[1.19,.4,.8],[1.5,.22,.6],[2,.65,.55],[2.51,.22,.38],[2.66,.18,.34],[3.01,.2,.27],[4.16,.12,.17],[5.43,.08,.12],[6.8,.05,.08]]){
    const ph=Math.random()*6.3;SMP.part(d,sr,f*r*.9994,a*.5,T,ph);SMP.part(d,sr,f*r*1.0006,a*.5,T,ph+1)}
   let x1=0;for(let i=0;i<sr*.02;i++){const x=Math.random()*2-1;d[i]+=(x-x1)*.25*Math.exp(-i/(sr*.003));x1=x}},   /* the clapper */
  taiko(d,f,sr){for(const [r,a,T] of[[1,1,.42],[1.59,.55,.22],[2.14,.4,.15],[2.3,.3,.13],[2.65,.22,.1],[2.92,.16,.08],[3.16,.12,.07]]){let ph=0;const k=Math.exp(-1/(T*sr));let e=a;
    for(let i=0;i<d.length&&e>1e-4;i++){ph+=2*Math.PI*f*r*(1+.45*Math.exp(-i/(sr*.05)))/sr;d[i]+=e*Math.sin(ph);e*=k}}
   let s=0;for(let i=0;i<sr*.08;i++){s+=((Math.random()*2-1)-s)*.3;d[i]+=s*.9*Math.exp(-i/(sr*.012))}}},   /* the skin's slap */
 LEN:{harp:f=>Math.min(4,.8+2.6*Math.pow(220/f,.45)),bassp:()=>1.8,piano:f=>Math.min(4.5,1.4+3*Math.pow(220/f,.5)),bell:()=>4.6,taiko:()=>1.2},
 get(name,m){const fix=name==='taiko',r=fix?0:Math.round(m/4)*4,B=this.bank[name]||(this.bank[name]={});if(B[r])return B[r];
  const f=fix?62:hz(r),sr=this.SR,len=Math.ceil(this.LEN[name](f)*sr),d=new Float32Array(len),rf=this.GEN[name](d,f,sr)||f;
  let pk=0;for(let i=0;i<len;i++)pk=Math.max(pk,Math.abs(d[i]));const k=pk>0?.9/pk:1,fo=sr*.08|0;
  for(let i=0;i<len;i++)d[i]*=k*Math.min(1,i/48,(len-i)/fo);
  const buf=Snd.ac.createBuffer(1,len,sr);buf.getChannelData(0).set(d);return B[r]={buf,rf:fix?0:rf}},
 play(name,f,t,v,dest){const ac=Snd.ac,m=69+12*Math.log2(f/440),s=this.get(name,m),src=ac.createBufferSource(),g=ac.createGain();src.buffer=s.buf;
  if(s.rf)src.playbackRate.value=f/s.rf;g.gain.value=v;src.connect(g);g.connect(dest);src.start(t);return src},
 // spectra: harmonic n at x Hz
 SPEC:{bow:(x,n)=>(.3+.9*SPK(x,280,.28)+.55*SPK(x,520,.22)+.5*SPK(x,1150,.28)+.6*SPK(x,2600,.32))/n*SRO(x,5200),
  cello:(x,n)=>(.3+.6*SPK(x,110,.3)+.9*SPK(x,220,.28)+.7*SPK(x,420,.25)+.45*SPK(x,1000,.3)+.3*SPK(x,2200,.3))/n*SRO(x,3800),
  ahF:(x,n)=>Math.pow(n,-.85)*(.025+SFM(x,800,120)+.5*SFM(x,1150,130)+.25*SFM(x,2900,170)+.12*SFM(x,3900,220)),
  ahM:(x,n)=>Math.pow(n,-.85)*(.025+SFM(x,650,100)+.55*SFM(x,1080,120)+.25*SFM(x,2650,160)+.1*SFM(x,3500,200)),
  brass:(x,n)=>Math.pow(n,-.55)*(.4+SPK(x,1200,.45))*SRO(x,4500)},
 wave(kind,f){const ac=Snd.ac;if(this.wctx!==ac){this.wctx=ac;this.waves={}}const m=Math.round(69+12*Math.log2(f/440)),key=kind+m;if(this.waves[key])return this.waves[key];
  const f0=hz(m),N=Math.max(2,Math.min(64,Math.floor(11000/f0))),re=new Float32Array(N+1),im=new Float32Array(N+1);for(let n=1;n<=N;n++)im[n]=this.SPEC[kind](n*f0,n);
  return this.waves[key]=ac.createPeriodicWave(re,im)},
 // an ensemble: one voice per detune (cents), each panned and sharing one vibrato at its own depth; returns the oscillators
 ens(kind,f,t,stop,dets,pans,vib,dest,scoop){const ac=Snd.ac,w=this.wave(kind,f),oss=[],lfo=vib&&stop-t>.6?ac.createOscillator():null;if(lfo){lfo.frequency.value=4.7+Math.random()*.9;lfo.start(t);lfo.stop(stop)}   /* short notes have no time to waver */
  
  dets.forEach((dt,i)=>{const os=ac.createOscillator(),lg=ac.createGain(),dp=f*vib*[1,-.8,.9,-.7][i%4];os.setPeriodicWave(w);os.frequency.value=f;
   const c=dt+(Math.random()-.5)*3;os.detune.setValueAtTime(c-(scoop||0),t);if(scoop)os.detune.linearRampToValueAtTime(c,t+.07);
   if(lfo){lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(0,t+.25);lg.gain.linearRampToValueAtTime(dp,t+.7);lfo.connect(lg);lg.connect(os.frequency)}
   let out=os;if(ac.createStereoPanner&&pans[i]){const pn=ac.createStereoPanner();pn.pan.value=pans[i];os.connect(pn);out=pn}out.connect(dest);os.start(t);os.stop(stop);oss.push(os)});return oss},
 // render the samples the score will ask for, a few at a time, so no note waits on one
 warm(){if(this.warmed||!Snd.ac)return;this.warmed=true;const want=[],MAP={pluck:'harp',keys:'piano',bell:'bell',taiko:'taiko',bass:'bassp'};
  for(const k in SCORE)for(const p of SCORE[k].parts){const nm=MAP[p.inst];if(!nm)continue;for(const evs of p.ev)if(evs)for(const e of evs)for(const m of e.notes){const r=nm==='taiko'?0:Math.round(m/4)*4;if(!want.some(w=>w[0]===nm&&w[1]===r))want.push([nm,r])}}
  const tick=()=>{for(let i=0;i<1&&want.length;i++){const [nm,r]=want.shift();try{this.get(nm,r)}catch(e){}}if(want.length)setTimeout(tick,30)};setTimeout(tick,200)}};
const SPK=(x,F,w)=>Math.exp(-Math.pow(Math.log(x/F),2)/(2*w*w)),SFM=(x,F,B)=>1/(1+Math.pow((x-F)/B,2)),SRO=(x,F)=>1/(1+Math.pow(x/F,4));

const INST={
 strings(f,t,d,v,o){const ac=Snd.ac,g=ac.createGain(),lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=(o.lp||1500)*1.2;lp.Q.value=.5;
  const short=d<.4,end=t+d+Math.max(.15,(o.r??.8)*2.2);SMP.ens('bow',f,t,end,short?[-7,7]:[-9,-1,8],short?[-.3,.3]:[-.4,.05,.4],.0045,lp);v*=IK.strings*(short?1.2:1);   /* a stab needs two desks, and stops once its release is done */
  if(!short)Snd.noise(Math.min(.3,d*.5+.08),{ft:'bandpass',f:Math.min(6000,f*4),q:1.4,v:v*.1,a:.04,at:t-ac.currentTime,dest:g});
  const a=o.a??.35;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setTargetAtTime(.0001,t+d,(o.r??.8)/3);lp.connect(g);return g},
 cello(f,t,d,v){const ac=Snd.ac,g=ac.createGain(),lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=Math.max(1100,f*4.5);lp.Q.value=.6;
  SMP.ens('cello',f,t,t+d+1,[-5,5],[-.18,.18],.006,lp,14);lp.connect(g);v*=IK.cello*Math.pow(f/110,-.3);
  Snd.noise(.12,{ft:'bandpass',f:Math.min(4000,f*5),q:1.6,v:v*.22,a:.01,at:t-ac.currentTime,dest:g});
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.09);g.gain.setTargetAtTime(v*.8,t+.1,.3);g.gain.setTargetAtTime(.0001,t+d,.18);return g},
 choir(f,t,d,v){const ac=Snd.ac,g=ac.createGain();v*=IK.choir;
  SMP.ens(f<300?'ahM':'ahF',f,t,t+d+2.5,[-12,0,11],[-.35,0,.35],.005,g);
  Snd.noise(.5,{ft:'bandpass',f:f<300?1400:2400,q:.9,v:v*.07,a:.25,at:t-ac.currentTime,dest:g});
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.7);g.gain.setTargetAtTime(.0001,t+d,.6);return g},
 bell(f,t,d,v){const ac=Snd.ac,g=ac.createGain();g.gain.value=1;SMP.play('bell',f,t,v*IK.bell,g);return g},
 pluck(f,t,d,v,o){const ac=Snd.ac,g=ac.createGain(),lp=ac.createBiquadFilter(),dec=o.dec||1.6;lp.type='lowpass';lp.frequency.setValueAtTime((o.bright||3500)*1.6,t);lp.frequency.exponentialRampToValueAtTime(1400,t+.6);
  const src=SMP.play('harp',f,t,v*IK.pluck*Math.pow(f/150,.25),lp);src.stop(t+dec+.6);g.gain.setValueAtTime(1,t);g.gain.setTargetAtTime(.0001,t+dec*.7,dec*.12);lp.connect(g);return g},
 musicbox(f,t,d,v,o){const ac=Snd.ac,g=ac.createGain();for(const [r,gv] of[[1,1],[4,.18],[6.1,.05]]){const os=ac.createOscillator(),og=ac.createGain();os.type='sine';os.frequency.value=f*r;os.detune.value=(o.detune||0)+(Math.random()-.5)*8;
  og.gain.setValueAtTime(.0001,t);og.gain.linearRampToValueAtTime(v*gv,t+.003);og.gain.exponentialRampToValueAtTime(.0001,t+1.8/r**.3);os.connect(og);og.connect(g);os.start(t);os.stop(t+2)}return g},
 flute(f,t,d,v){const ac=Snd.ac,g=ac.createGain(),os=ac.createOscillator(),lfo=ac.createOscillator(),lg=ac.createGain();os.type='sine';os.frequency.value=f;lfo.frequency.value=5;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*.008,t+.35);
  lfo.connect(lg);lg.connect(os.frequency);const o2=ac.createOscillator();o2.type='triangle';o2.frequency.value=f*2;const g2=ac.createGain();g2.gain.value=.12;o2.connect(g2);g2.connect(g);os.connect(g);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.1);g.gain.setTargetAtTime(.0001,t+d,.12);for(const x of[os,o2,lfo]){x.start(t);x.stop(t+d+.8)}
  Snd.noise(.12,{ft:'bandpass',f:f*2,q:2,v:v*.25,at:t-Snd.ac.currentTime,dest:g});return g},
 brass(f,t,d,v){const ac=Snd.ac,g=ac.createGain(),lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(300,t);lp.frequency.linearRampToValueAtTime(2800,t+.1);lp.frequency.setTargetAtTime(1500,t+.15,.2);
  SMP.ens('brass',f,t,t+d+.6,[-6,6],[-.22,.22],.003,lp,30);v*=IK.brass*Math.pow(f/262,-.4);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.06);g.gain.setTargetAtTime(v*.75,t+.08,.2);g.gain.setTargetAtTime(.0001,t+d,.12);lp.connect(g);return g},
 organ(f,t,d,v){const ac=Snd.ac,g=ac.createGain();for(const [r,gv] of[[1,.6],[2,.3],[4,.12],[.5,.25]]){const os=ac.createOscillator(),og=ac.createGain();os.type='sine';os.frequency.value=f*r;og.gain.value=gv;os.connect(og);og.connect(g);os.start(t);os.stop(t+d+1)}
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.12);g.gain.setTargetAtTime(.0001,t+d,.3);return g},
 bass(f,t,d,v){v*=IK.bass;const ac=Snd.ac,g=ac.createGain(),lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=500;for(const [ty,r,gv] of[['triangle',1,.8],['sine',.5,.6]]){const os=ac.createOscillator(),og=ac.createGain();os.type=ty;os.frequency.value=f*r;og.gain.value=gv;os.connect(og);og.connect(lp);os.start(t);os.stop(t+d+.6)}
  SMP.play('bassp',f,t,.5,g).stop(t+d+.6);   /* a plucked string over the round bass, for definition */
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.setTargetAtTime(v*.7,t+.02,.2);g.gain.setTargetAtTime(.0001,t+d,.08);lp.connect(g);return g},
 drone(f,t,d,v){const ac=Snd.ac,g=ac.createGain(),lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=320;lp.Q.value=2;
  for(const [ty,r,dt] of[['sawtooth',1,-4],['sawtooth',1,4],['sine',.5,0]]){const os=ac.createOscillator();os.type=ty;os.frequency.value=f*r;os.detune.value=dt;os.connect(lp);os.start(t);os.stop(t+d+3)}
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+2.5);g.gain.setTargetAtTime(.0001,t+d,1);lp.connect(g);return g},
 keys(f,t,d,v){const ac=Snd.ac,g=ac.createGain(),lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(5200,t);lp.frequency.exponentialRampToValueAtTime(1600,t+1.4);
  const src=SMP.play('piano',f,t,v*IK.keys*Math.pow(f/262,.15),lp);src.stop(t+Math.max(d,.2)+3);g.gain.setValueAtTime(1,t);g.gain.setTargetAtTime(.0001,t+Math.max(d,.2)+.9,.3);lp.connect(g);return g},
 taiko(f,t,d,v){const ac=Snd.ac,g=ac.createGain();g.gain.value=1;SMP.play('taiko',f,t,v*IK.taiko,g);return g},
 kick(f,t,d,v){const ac=Snd.ac,g=ac.createGain(),os=ac.createOscillator();os.type='sine';os.frequency.setValueAtTime(150,t);os.frequency.exponentialRampToValueAtTime(46,t+.09);os.connect(g);os.start(t);os.stop(t+.3);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.002);g.gain.exponentialRampToValueAtTime(.0001,t+.24);Snd.noise(.02,{ft:'highpass',f:2500,v:v*.25,at:t-ac.currentTime,dest:g});return g},
 tom(f,t,d,v){const ac=Snd.ac,g=ac.createGain(),os=ac.createOscillator();os.type='sine';os.frequency.setValueAtTime(190,t);os.frequency.exponentialRampToValueAtTime(90,t+.18);os.connect(g);os.start(t);os.stop(t+.4);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.003);g.gain.exponentialRampToValueAtTime(.0001,t+.3);return g},
 snare(f,t,d,v){const ac=Snd.ac,g=ac.createGain();g.gain.value=1;Snd.noise(.2,{ft:'bandpass',f:1900,q:.7,v,at:t-ac.currentTime,dest:g});Snd.tone(210,.08,{type:'triangle',v:v*.5,at:t-ac.currentTime,dest:g});return g},
 hat(f,t,d,v){const ac=Snd.ac,g=ac.createGain();g.gain.value=1;Snd.noise(.05,{ft:'highpass',f:7500,v,at:t-ac.currentTime,dest:g});return g},
 sub(f,t,d,v){const ac=Snd.ac,g=ac.createGain();for(const [ty,r,gv] of[['sine',1,1],['triangle',2,.18]]){const os=ac.createOscillator(),og=ac.createGain();os.type=ty;os.frequency.value=f*r;og.gain.value=gv;os.connect(og);og.connect(g);os.start(t);os.stop(t+d+.5)}
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.setTargetAtTime(v*.75,t+.02,.15);g.gain.setTargetAtTime(.0001,t+d,.07);return g},
 heart(f,t,d,v){const ac=Snd.ac,g=ac.createGain(),os=ac.createOscillator();os.type='sine';os.frequency.setValueAtTime(62,t);os.frequency.exponentialRampToValueAtTime(38,t+.2);os.connect(g);os.start(t);os.stop(t+.4);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.3);return g}
};
// loudness of each new voice against the synth it replaced (measured, so the mix stays as it was)
const IK={strings:1,cello:.86,choir:.9,bell:2.3,pluck:2,keys:1.2,bass:1.12,taiko:1.93,brass:1.9};
const P=(inst,v,seq,o={})=>Object.assign({inst,v,seq},o);
// ---- the score. Leitmotif (the Nameless theme): D F E | D C D
const DM=[50,53,57],BB=[46,50,53],GM=[43,46,50],AM=[45,49,52],CM=[48,52,55];
// The final battle (8 bars: Dm Bb C A | Dm Gm Bb A)
const FIN_CH=[[50,53,57,62],[46,50,53,58],[48,52,55,60],[45,49,52,57],[50,53,57,62],[43,46,50,55],[46,50,53,58],[45,49,52,57]];
const FIN_NM=m=>['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'][m%12]+(Math.floor(m/12)-1);
const FIN_ROOT=['D','Bb','C','A','D','G','Bb','A'];
// the bass pumps in octaves on every sixteenth; chord stabs land on every off-beat
const FIN_BASS=FIN_ROOT.map((n,i)=>{const lo=n+(i===3||i===5||i===7||n==='Bb'?1:2),hi=n+(i===3||i===5||i===7||n==='Bb'?2:3);return repSeq(lo+':1 '+hi+':1',8)}).join(' ');
const FIN_STAB=FIN_CH.map(c=>repSeq('r:2 '+c.slice(0,3).map(m=>FIN_NM(m+12)).join('+')+':2',4)).join(' ');
const FIN_LEAD='D5:2 D5:1 E5:1 F5:2 A5:2 G5:2 F5:2 E5:2 D5:2 | F5:6 D5:2 Bb4:4 D5:4 | E5:2 E5:1 F5:1 G5:2 C6:2 Bb5:2 A5:2 G5:2 E5:2 | A5:6 G5:2 E5:4 C#5:4 | '+
 'D5:2 D5:1 E5:1 F5:2 A5:2 G5:2 F5:2 E5:2 D5:2 | Bb5:6 A5:2 G5:4 D5:4 | F5:2 G5:2 A5:2 Bb5:2 A5:2 G5:2 F5:2 E5:2 | E5:4 F5:4 G#5:4 A5:4';
const FIN_DOWN=str=>str.replace(/([A-G][#b]?)(\d)/g,(m,n,o)=>n+(o-1));
// Chapter II's jig (8 bars of 12/8: Gm F Eb D twice), Chapter III's horn (8 bars of 7/8: Em C D B twice),
// Chapter IV's fanfare (8 bars of 4/4: Cm Ab Fm G twice)
const B2_LEAD='G4:2 G4:1 Bb4:2 C5:1 D5:3 G5:3 | F5:2 Eb5:1 D5:2 C5:1 A4:3 F4:3 | G4:2 Bb4:1 Eb5:2 D5:1 C5:2 Bb4:1 G4:3 | F#4:2 A4:1 D5:2 C5:1 Bb4:2 A4:1 F#4:3 | '+
 'D5:2 D5:1 D5:2 Eb5:1 D5:2 C5:1 Bb4:3 | C5:2 C5:1 C5:2 D5:1 C5:2 Bb4:1 A4:3 | Bb4:2 C5:1 D5:2 Eb5:1 G5:3 F5:2 Eb5:1 | D5:3 C5:2 Bb4:1 A4:6';
const B3_LEAD='E4:6 G4:4 F#4:4 | E4:4 D4:4 C4:6 | D4:4 F#4:4 A4:6 | B4:8 A4:2 G4:2 F#4:2 | '+
 'G4:4 A4:4 B4:6 | C5:4 B4:4 G4:6 | A4:4 B4:4 D5:6 | D#5:6 F#5:4 B4:4';
const B4_LEAD='C4:3 C4:1 Eb4:4 G4:4 C5:4 | C5:3 Bb4:1 Ab4:4 Eb4:8 | F4:3 G4:1 Ab4:4 C5:4 F5:4 | D5:6 B4:2 G4:8 | '+
 'G4:3 G4:1 C5:4 Eb5:4 D5:4 | C5:3 Bb4:1 Ab4:4 C5:4 Eb5:4 | F5:3 Eb5:1 D5:4 C5:4 Ab4:4 | B4:6 C5:2 D5:8';
const SCORE={
 title:{bpm:58,parts:[
  P('drone',.05,'D2:128'),
  P('strings',.035,'D3+F3+A3:16 Bb2+D3+F3:16 G2+Bb2+D3:16 A2+C#3+E3:16 D3+F3+A3:16 Bb2+D3+F3:16 C3+E3+G3:16 A2+C#3+E3:16'),
  P('bass',.09,'D2:16 Bb1:16 G1:16 A1:16 D2:16 Bb1:16 C2:16 A1:16'),
  P('cello',.07,'D4:4 F4:4 E4:8 | D4:4 C4:4 D4:8 | Bb3:4 D4:4 C4:4 Bb3:4 | A3:16 | D4:4 F4:4 A4:8 | G4:4 F4:4 D4:8 | E4:4 F4:4 G4:4 E4:4 | C#4:8 A3:8',{verb:.5}),
  P('pluck',.045,arpSeq([[50,57,62,65],[46,53,58,62],[43,50,55,58],[45,52,57,61],[50,57,62,65],[46,53,58,62],[48,55,60,64],[45,52,57,61]],[0,1,2,3,2,1,2,1],2),{every:2,off:1,verb:.5}),
  P('bell',.05,'D5:64 A4:64',{verb:.8})]},
 crypt:{bpm:46,parts:[
  P('drone',.06,'D2:128'),
  P('choir',.022,'D3+A3+E4:32 Bb2+F3+D4:32 G2+D3+Bb3:32 A2+E3+C#4:32',{verb:.7}),
  P('heart',.16,repSeq('X:3 X:13',8)),
  P('bell',.04,'r:64 D5:8 F5:8 E5:16 D5:32',{verb:.9}),
  P('cello',.035,'r:32 D3:8 F3:8 E3:16 r:16 D3:8 C3:8 D3:32',{every:2,off:1,verb:.6})]},
 village:{bpm:72,parts:[
  P('pluck',.05,arpSeq([[45,52,57,60],[41,48,53,57],[48,55,60,64],[43,50,55,59],[45,52,57,60],[41,48,53,57],[43,50,55,59],[40,47,52,56]],[0,1,2,3,4,3].map(i=>i>3?i-2:i),2),{verb:.4}),
  P('flute',.05,'E5:4 D5:2 C5:2 B4:4 | A4:12 | G4:4 A4:2 B4:2 C5:4 | D5:8 B4:4 | C5:4 B4:2 A4:2 E4:4 | F4:8 A4:4 | G4:4 F4:2 E4:2 D4:4 | E4:12',{every:2,off:0,verb:.5}),
  P('cello',.045,'A3:12 F3:12 C4:12 B3:12 | A3:12 F3:12 G3:12 G#3:12',{every:2,off:1,verb:.5}),
  P('strings',.014,'A3+C4+E4:12 F3+A3+C4:12 C3+E3+G3:12 G3+B3+D4:12 A3+C4+E4:12 F3+A3+C4:12 G3+B3+D4:12 E3+G#3+B3:12'),
  P('bass',.07,'A1:12 F1:12 C2:12 G1:12 A1:12 F1:12 G1:12 E1:12')]},
 fields:{bpm:60,parts:[
  P('strings',0.016,[[55,58,62],[51,55,58],[48,51,55],[50,54,57]].map(c=>repSeq(c.map(m=>['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'][m%12]+(Math.floor(m/12)-1)).join('+')+':2',8)).join(' '),{a:.02,r:.12,lp:1100}),
  P('brass',0.039,'G2+D3:16 Eb2+Bb2:16 C2+G2:16 D2+A2:16',{verb:.5}),
  P('cello',0.078,'G3:4 Bb3:4 A3:8 | G3:4 F3:4 G3:8 | Eb3:4 G3:4 F3:4 Eb3:4 | D3:16',{every:2,off:1,verb:.5}),
  P('taiko',0.156,'X:32',{verb:.4}),
  P('bass',0.104,'G1:16 Eb1:16 C1:16 D1:16')]},
 tower:{bpm:54,parts:[
  P('organ',0.041,'E3+G3+B3:16 C3+E3+G3:16 A2+C3+E3:16 B2+D#3+F#3:16',{verb:.7}),
  P('bell',0.081,'E3:32 r:32',{verb:.9}),
  P('choir',0.027,'B4:8 C5:8 B4:8 A4:8 G4:8 A4:8 F#4:16',{every:2,off:1,verb:.8}),
  P('bass',0.095,'E2:16 C2:16 A1:16 B1:16')]},
 well:{bpm:50,parts:[
  P('drone',.05,'D2:128'),
  P('pluck',.04,'D5:6 A4:4 F5:6 r:16 E5:4 C5:6 r:22 G4:6 A4:4 D5:10 r:28 F5:4 E5:4 D5:8',{dec:2.4,bright:2200,verb:.9}),
  P('choir',.018,'D3+A3:32 C3+G3:32',{every:2,off:0,verb:.8}),
  P('bass',.05,'D1:32 C1:32')]},
 mill:{bpm:88,parts:[
  P('musicbox',0.102,'B4:4 G4:4 E4:4 | F#4:4 G4:4 A4:4 | G4:4 F#4:4 E4:4 | D#4:12 | E4:4 G4:4 B4:4 | C5:4 B4:4 A4:4 | G4:4 F#4:4 D#4:4 | E4:12',{verb:.6}),
  P('musicbox',0.060,'r:1 B3:4 G3:4 E3:4 F#3:4 G3:4 A3:4 G3:4 F#3:4 E3:4 D#3:12 E3:4 G3:4 B3:4 C4:4 B3:4 A3:4 G3:4 F#3:4 D#3:4 E3:11',{detune:22,verb:.6}),
  P('pluck',0.085,'E2:4 G3+B3:4 G3+B3:4 D2:4 F#3+A3:4 F#3+A3:4 E2:4 G3+B3:4 G3+B3:4 B1:4 D#3+F#3:4 D#3+F#3:4 E2:4 G3+B3:4 G3+B3:4 A1:4 C3+E3:4 C3+E3:4 B1:4 D#3+F#3:4 D#3+F#3:4 E2:4 G3+B3:4 G3+B3:4',{dec:.7}),
  P('choir',0.031,'E3+Bb3:48 r:48',{every:2,off:1,verb:.8})]},
 // The Hearth chapel: a slow organ hymn, a high choir, the Nameless motif half-heard on the bell
 chapel:{bpm:48,parts:[
  P('organ',0.045,'D3+F3+A3:16 Bb2+D3+F3:16 G2+Bb2+D3:16 A2+C#3+E3:16',{verb:.8}),
  P('choir',0.03,'A4:8 Bb4:8 A4:8 G4:8 F4:8 G4:8 E4:16',{every:2,off:1,verb:.9}),
  P('bell',0.05,'D5:4 F5:4 E5:8 r:48',{every:2,off:0,verb:.9}),
  P('bass',0.07,'D2:16 Bb1:16 G1:16 A1:16')]},
 // The Dawnguard camp: a lone horn over muffled march drums, in a major key that never quite resolves
 camp:{bpm:64,parts:[
  P('strings',0.024,'G2+D3+B3:16 E2+B2+G3:16 C3+G3+E4:16 D3+A3+F#4:16'),
  P('cello',0.07,'G3:4 B3:4 D4:8 | E4:4 D4:4 B3:8 | C4:4 E4:4 G4:4 E4:4 | F#4:16',{every:2,off:1,verb:.5}),
  P('keys',0.04,arpSeq([[55,62,67,71],[52,59,64,67],[48,55,64,67],[50,57,62,66]],[0,1,2,3,2,1,2,1],2),{verb:.5}),
  P('bass',0.08,'G1:16 E1:16 C2:16 D2:16')]},
 // Edmar's Bridge: wind, a low tremolo and a slow descending line, uneasy
 bridge:{bpm:56,parts:[
  P('drone',.045,'C2:64 Ab1:64'),
  P('strings',0.026,'C3+Eb3+G3:16 Ab2+C3+Eb3:16 F2+Ab2+C3:16 G2+B2+D3:16'),
  P('cello',0.065,'G4:8 F4:8 Eb4:8 D4:8 | C4:8 D4:8 Eb4:4 D4:4 B3:8',{every:2,off:1,verb:.6}),
  P('bass',0.075,'C2:16 Ab1:16 F1:16 G1:16')]},
 road:{bpm:66,parts:[
  P('keys',0.056,arpSeq([[50,57,62,66],[47,54,59,62],[43,50,55,59],[45,52,57,61]],[0,1,2,3,2,1,2,1],2),{verb:.5}),
  P('cello',0.077,'D4:4 F#4:4 E4:8 | D4:4 B3:4 D4:8 | G3:4 B3:4 A3:4 G3:4 | A3:16',{every:2,off:1,verb:.5}),
  P('strings',0.022,'D3+F#3+A3:16 B2+D3+F#3:16 G2+B2+D3:16 A2+C#3+E3:16'),
  P('bass',0.084,'D2:16 B1:16 G1:16 A1:16')]},
 // Saltmere and the strand: a slow shanty in D dorian, flute over plucked strings and a rolling bass, like a tide
 coast:{bpm:72,parts:[
  P('pluck',.045,arpSeq([[50,57,62,65],[48,55,60,64],[46,53,58,62],[45,52,57,64]],[0,1,2,1,3,1],2),{verb:.5}),
  P('flute',.05,'A4:6 G4:2 F4:4 E4:4 | D4:8 C4:4 D4:4 | F4:6 G4:2 A4:4 C5:4 | B4:8 A4:8',{every:2,off:1,verb:.55}),
  P('strings',0.02,'D3+F3+A3:12 C3+E3+G3:12 Bb2+D3+F3:12 A2+C#3+E3:12'),
  P('bass',0.08,'D2:6 A1:6 C2:6 G1:6 Bb1:6 F1:6 A1:6 E1:6')]},
 // The sunken cathedral: organ underwater, a drowned choir, the Nameless motif on a bell far off
 cathedral:{bpm:44,parts:[
  P('organ',0.04,'E3+G3+B3:16 C3+E3+G3:16 A2+C3+E3:16 B2+D#3+F#3:16',{verb:.9,lp:900}),
  P('choir',0.034,'B4:8 C5:8 B4:8 A4:8 G4:8 A4:8 F#4:16',{every:2,off:1,verb:.95}),
  P('bell',0.045,'E5:4 G5:4 F#5:8 r:48',{every:2,off:0,verb:.95}),
  P('drone',0.04,'E2:64 C2:64')]},
 // The tide caves: a music box dripping in the dark over a sea drone
 tide:{bpm:52,parts:[
  P('drone',.05,'A1:64 F1:64'),
  P('musicbox',.04,'E5:4 r:4 C5:4 r:4 A4:8 r:8 | D5:4 r:4 B4:4 r:4 G#4:16',{every:2,off:1,verb:.85}),
  P('strings',0.018,'A2+C3+E3:16 F2+A2+C3:16 D2+F2+A2:16 E2+G#2+B2:16'),
  P('bass',0.06,'A1:16 F1:16 D1:16 E1:16')]},
 // The lighthouse: storm strings, and on the flute the Nameless motif turned major, like a nursery song
 lighthouse:{bpm:60,parts:[
  P('strings',0.028,'D3+F#3+A3:16 B2+D3+F#3:16 G2+B2+D3:16 A2+C#3+E3:16',{a:.8}),
  P('flute',.055,'D5:4 F#5:4 E5:8 | D5:4 C#5:4 D5:8 | B4:4 D5:4 C#5:4 B4:4 | A4:16',{every:2,off:1,verb:.6}),
  P('cello',0.06,'D3:8 A2:8 B2:8 F#2:8 G2:8 D3:8 A2:16'),
  P('bass',0.07,'D2:16 B1:16 G1:16 A1:16')]},
 // The Frost Peaks: thin, high and cold. A solo flute over open fifths, a slow horn, wind in the strings
 peaks:{bpm:58,parts:[
  P('strings',0.022,'E3+B3:16 C3+G3:16 A2+E3:16 B2+F#3:16',{a:1}),
  P('flute',.05,'B4:8 E5:4 D5:4 | B4:12 A4:4 | G4:4 A4:4 B4:4 D5:4 | E5:16',{every:2,off:1,verb:.7}),
  P('cello',0.05,'E3:16 C3:16 A2:16 B2:16'),
  P('bell',0.03,'E5:4 r:60',{every:4,off:2,verb:.95})]},
 // Hallowmere: plainchant. A men's choir in unison, an organ pedal, the monastery bell
 abbey:{bpm:50,parts:[
  P('choir',0.036,'D3:8 E3:8 F3:8 E3:8 | D3:8 C3:8 D3:16',{verb:.95}),
  P('organ',0.03,'D2+A2:32 Bb1+F2:32',{verb:.9,lp:700}),
  P('bell',0.045,'D4:4 r:60',{every:2,off:1,verb:.95})]},
 // Inside the glacier: a glass-harmonica music box and a deep drone; the Nameless motif frozen in place
 glacier:{bpm:46,parts:[
  P('drone',.05,'D2:64 C2:64'),
  P('musicbox',.04,'D6:8 F6:8 E6:16 | D6:8 C6:8 D6:16',{every:2,off:1,verb:.95}),
  P('strings',0.018,'D3+A3+F4:32 C3+G3+E4:32')]},
 // Castle Varek: a slow march on low brass and drums, the Nameless motif in the bass, rain in the strings
 castle:{bpm:60,parts:[
  P('strings',0.024,'D3+F3+A3:16 Bb2+D3+F3:16 C3+E3+G3:16 A2+C#3+E3:16',{a:.6}),
  P('brass',.04,'D3:4 F3:4 E3:8 | D3:4 C3:4 D3:8',{every:2,off:1,verb:.6}),
  P('drone',.04,'D2:64 A1:64'),
  P('bass',0.07,'D2:8 D2:8 Bb1:16 C2:16 A1:16')]},
 // The keep: a cold organ and a music box playing the coronation hymn too slowly
 keep:{bpm:48,parts:[
  P('organ',0.036,'D3+F3+A3:16 C3+E3+G3:16 Bb2+D3+F3:16 A2+C#3+E3:16',{verb:.85,lp:800}),
  P('musicbox',.035,'A5:4 r:4 F5:4 r:4 E5:8 r:8 | D5:4 r:4 C#5:4 r:4 D5:16',{every:2,off:1,verb:.85}),
  P('bell',0.03,'D4:4 r:60',{every:4,off:2,verb:.95})]},
 // THE FINAL BATTLE: Aldren on the broken wall. Fast (186 bpm) and driving: a syncopated kick, a backbeat, the bass
 // pumping in octaves, chord stabs on every off-beat, and a lead that climbs to a sharpened leading tone at the end of
 // each loop so it never settles. The Nameless motif sits low in the brass under it. Each phase adds a layer:
 // 2 the wings (choir, toms, the lead doubled), 3 the ring of blades (the coronation bell, strings an octave up),
 // 4 the last stand (everything, and the snare on every eighth).
 finale:{bpm:186,sync:1,root:38,parts:[
  P('kick',.27,repSeq('X:3 X:3 X:2 X:3 X:3 X:2',7)+' X:2 X:2 X:2 X:2 X:1 X:1 X:1 X:1 X:1 X:1 X:1 X:1'),
  P('snare',.11,repSeq('r:4 X:4 r:4 X:4',7)+' r:4 X:4 X:1 X:1 X:1 X:1 X:1 X:1 X:1 X:1'),
  P('hat',.026,repSeq('X:1 X:1 X:1 X:1',32)),
  P('bass',.13,FIN_BASS),
  P('strings',.037,FIN_STAB,{a:.005,r:.05,lp:3200}),
  P('strings',.02,arpSeq(FIN_CH,[0,1,2,3,2,1,2,3,0,1,2,3,2,3,2,1],1),{a:.01,r:.05,lp:2600}),
  P('brass',.058,FIN_LEAD,{verb:.3}),
  P('brass',.045,'D3:4 F3:4 E3:8 | D3:4 C3:4 D3:8 | E3:4 G3:4 F3:8 | E3:4 C#3:4 A2:8 | D3:4 F3:4 E3:8 | D3:4 Bb2:4 G2:8 | Bb2:4 D3:4 C3:8 | A2:8 C#3:4 E3:4',{verb:.4}),
  P('choir',.04,'D3+A3+F4:16 Bb2+F3+D4:16 C3+G3+E4:16 A2+E3+C#4:16 D3+A3+F4:16 G2+D3+Bb3:16 Bb2+F3+D4:16 A2+E3+C#4:16',{layer:2,verb:.65}),
  P('brass',.05,FIN_DOWN(FIN_LEAD),{layer:2,verb:.3}),
  P('tom',.2,repSeq('r:12 X:1 X:1 X:1 X:1',7)+' X:2 X:2 '+repSeq('X:1',12),{layer:2}),
  P('taiko',.3,repSeq('X:16',8),{layer:2}),
  P('bell',.08,'D5:16 Bb4:16 C5:16 A4:16 D5:16 G4:16 Bb4:16 A4:16',{layer:3,verb:.9}),
  P('strings',.03,arpSeq(FIN_CH.map(c=>c.map(m=>m+24)),[0,1,2,1,0,1,2,1,3,2,1,2,3,2,1,2],1),{layer:3,a:.01,r:.05,lp:3400}),
  P('kick',.22,repSeq('r:14 X:1 X:1',8),{layer:3}),
  P('strings',.05,FIN_LEAD.replace(/([A-G][#b]?)(\d)/g,(m,n,o)=>n+(+o+1)),{layer:4,a:.02,r:.1,lp:4200}),
  P('snare',.12,repSeq('r:2 X:2',32),{layer:4}),
  P('choir',.05,'D2+D3+A3:16 Bb1+Bb2+F3:16 C2+C3+G3:16 A1+A2+E3:16 D2+D3+A3:16 G1+G2+D3:16 Bb1+Bb2+F3:16 A1+A2+E3:16',{layer:4,verb:.6})]},
 // Endings and credits: the Nameless motif, at last in a major key, on choir, cello and bell
 ending:{bpm:52,parts:[
  P('choir',0.032,'D3+F#3+A3:32 B2+D3+F#3:32 G2+B2+D3:32 A2+C#3+E3:32',{verb:.95}),
  P('cello',0.06,'D4:8 F#4:8 E4:16 | D4:8 C#4:8 D4:16',{every:2,off:1,verb:.7}),
  P('bell',0.05,'D5:8 F#5:8 E5:16 r:32',{every:2,off:0,verb:.95})]},
 // Boss: fast and driving. The Nameless motif on brass every bar; phase 2 (layer 2) adds choir, toms, a high brass line and double-time drums;
 // phase 3 (layer 3) a bell, a low choir and kick pickups.
 boss:{bpm:152,sync:1,root:38,parts:[
  P('taiko',.17,repSeq('X:4 X:2 X:2 X:4 X:4',3)+' X:2 X:2 X:2 X:2 X:1 X:1 X:1 X:1 X:2 X:2'),
  P('snare',.08,repSeq('r:4 X:4 r:4 X:2 X:2',3)+' r:4 X:4 X:1 X:1 X:1 X:1 X:2 X:2'),
  P('hat',.022,repSeq('X:1 X:1 X:2',16)),
  P('bass',.1,repSeq('D2:1 D2:1 D3:1 D2:1',4)+' '+repSeq('Bb1:1 Bb1:1 Bb2:1 Bb1:1',4)+' '+repSeq('C2:1 C2:1 C3:1 C2:1',4)+' '+repSeq('A1:1 A1:1 A2:1 A1:1',4)),
  P('strings',.022,arpSeq([[50,53,57,62],[46,50,53,58],[48,52,55,60],[45,49,52,57]],[0,1,2,3,2,1,2,3,0,1,2,3,2,3,2,1],1),{a:.01,r:.06,lp:2600}),
  P('brass',.05,'D4:4 F4:4 E4:8 | D4:4 C4:4 D4:8 | Bb3:4 D4:4 C4:4 E4:4 | A3:8 C#4:8',{verb:.35}),
  P('brass',.034,'D3:4 F3:4 E3:8 | D3:4 C3:4 D3:8 | Bb2:4 D3:4 C3:4 E3:4 | A2:8 C#3:8',{verb:.35}),
  P('choir',.026,'D3+A3+D4:16 Bb2+F3+D4:16 C3+G3+E4:16 A2+E3+C#4:16',{layer:2,verb:.6}),
  P('tom',.11,repSeq('r:8 X:2 X:2 X:1 X:1 X:1 X:1',4),{layer:2}),
  P('brass',.038,'A4:4 C5:4 Bb4:8 | A4:4 G4:4 A4:8 | F4:4 A4:4 G4:4 Bb4:4 | E4:8 G4:8',{layer:2,verb:.35}),
  P('taiko',.11,repSeq('X:2',32),{layer:2}),
  P('strings',.016,arpSeq([[74,77,81],[70,74,77],[72,76,79],[69,73,76]],[0,1,2,1,2,1,0,1],2),{layer:2,a:.02,r:.08}),
  // phase 3 (the three-phase guardians): a bell on each chord, low men's choir under it, kick pickups into every bar
  P('bell',.06,'D5:16 Bb4:16 C5:16 A4:16',{layer:3,verb:.9}),
  P('choir',.03,'D2+D3+A3:16 Bb1+Bb2+F3:16 C2+C3+G3:16 A1+A2+E3:16',{layer:3,verb:.6}),
  P('kick',.18,repSeq('r:14 X:1 X:1',4),{layer:3})]},

 // ---- each chapter's guardians have their own fight theme (Chapter I uses 'boss' above, Aldren 'finale').
 // Every one is sync:1 (it drops out for a big attack and comes back on its hit); `bar` is the bar length in steps,
 // so the hit lands on a downbeat in 12/8 and 7/8 too. Layer 2 comes in at phase 2, layer 3 at phase 3.

 // Chapter II, the Drowned Coast: a sea-fight jig in 12/8, G minor (Gm F Eb D), a fiddle lead doubled by cello,
 // a harp in triplets, drums like waves breaking. Phase 2: drowned choir, a whistle on the tune, rolling toms.
 // Phase 3 (Saint Elda): the lighthouse bell, high strings, kick pickups.
 boss2:{bpm:116,bar:12,sync:1,root:43,parts:[
  P('taiko',.17,repSeq('X:6 X:6',3)+' X:6 X:3 X:3'),
  P('snare',.075,repSeq('r:3 X:3 r:3 X:3',3)+' r:3 X:3 r:3 X:1 X:1 X:1'),
  P('hat',.02,repSeq('X:2 X:1',16)),
  P('bass',.1,['G','F','Eb','D'].map(n=>repSeq(n+'2:2 '+n+'3:1',4)).join(' ')),
  P('pluck',.03,arpSeq([[55,58,62,67],[53,57,60,65],[51,55,58,63],[50,54,57,62]],[0,1,2,3,2,1,0,1,2,3,2,1],1),{verb:.4}),
  P('strings',.045,B2_LEAD,{a:.01,r:.08,lp:3400,verb:.3}),
  P('cello',.045,FIN_DOWN(B2_LEAD),{verb:.3}),
  P('choir',.026,'G3+Bb3+D4:12 F3+A3+C4:12 Eb3+G3+Bb3:12 D3+F#3+A3:12',{layer:2,verb:.6}),
  P('flute',.03,B2_LEAD,{layer:2,verb:.4}),
  P('tom',.1,repSeq('r:9 X:1 X:1 X:1',4),{layer:2}),
  P('taiko',.1,repSeq('X:3',16),{layer:2}),
  P('bell',.055,'G5:12 F5:12 Eb5:12 D5:12',{layer:3,verb:.9}),
  P('strings',.016,arpSeq([[67,70,74],[65,69,72],[63,67,70],[62,66,69]],[0,1,2,1,0,1,2,1,0,1,2,1],1),{layer:3,a:.01,r:.05,lp:3400}),
  P('kick',.18,repSeq('r:10 X:1 X:1',4),{layer:3})]},

 // Chapter III, the Frost Peaks: an uneven march in 7/8 (2+2+3), E minor (Em C D B), a horn over a pulsing bass and
 // a glass music box, strings swelling like wind. Phase 2: the abbey's monks chanting, toms, frozen tremolo.
 // Phase 3 (Lady Isolde): the abbey bell, women's voices above, kick pickups.
 boss3:{bpm:144,bar:14,sync:1,root:40,parts:[
  P('taiko',.17,repSeq('X:4 X:4 X:6',3)+' X:4 X:4 X:2 X:2 X:2'),
  P('snare',.075,repSeq('r:4 X:4 r:6',3)+' r:4 X:4 X:2 X:2 X:2'),
  P('hat',.02,repSeq('X:2',28)),
  P('bass',.1,['E','C','D','B'].map(n=>{const lo=n==='B'?'B1':n+'2',hi=n==='B'?'B2':n+'3';return `${lo}:2 ${lo}:2 ${hi}:2 ${lo}:2 ${lo}:2 ${hi}:2 ${lo}:2`}).join(' ')),
  P('musicbox',.028,arpSeq([[76,79,83],[72,76,79],[74,78,81],[71,75,78]],[0,1,2,1,0,1,2,0,1,2,1,2,1,0],1),{verb:.6}),
  P('strings',.02,'E3+B3+G4:14 C3+G3+E4:14 D3+A3+F#4:14 B2+F#3+D#4:14',{a:.3,verb:.5}),
  P('brass',.05,B3_LEAD,{verb:.4}),
  P('brass',.032,FIN_DOWN(B3_LEAD),{verb:.4}),
  P('choir',.035,'E3:4 F#3:4 G3:6 | E3:4 D3:4 C3:6 | D3:4 E3:4 F#3:6 | B2:8 C#3:2 D3:2 D#3:2',{layer:2,verb:.7}),
  P('tom',.1,repSeq('r:8 X:2 X:2 X:2',4),{layer:2}),
  P('strings',.014,arpSeq([[76,79,83],[72,76,79],[74,78,81],[71,75,78]],[0,2,1,2,0,2,1,2,0,2,1,2,0,2],1),{layer:2,a:.01,r:.05,lp:3400}),
  P('taiko',.09,repSeq('X:2',28),{layer:2}),
  P('bell',.06,'E5:14 C5:14 D5:14 B4:14',{layer:3,verb:.9}),
  P('choir',.02,'B4+E5:14 G4+C5:14 A4+D5:14 F#4+B4:14',{layer:3,verb:.7}),
  P('kick',.18,repSeq('r:12 X:1 X:1',4),{layer:3})]},

 // Chapter IV, Castle Varek: a royal march in C minor (Cm Ab Fm G), a brass fanfare in dotted rhythms over a military
 // snare, organ and timpani. Phase 2: the court choir, the Nameless motif low in the brass, toms and double drums.
 // Phase 3: the coronation bell and kick pickups (no castle guardian before Aldren has three phases; kept for symmetry).
 boss4:{bpm:132,sync:1,root:36,parts:[
  P('taiko',.17,repSeq('X:8 X:8',3)+' X:8 X:4 X:2 X:2'),
  P('snare',.07,repSeq('X:2 X:1 X:1 X:2 X:2 X:2 X:1 X:1 X:2 X:2',3)+' X:2 X:1 X:1 X:2 X:2 '+repSeq('X:1',8)),
  P('hat',.018,repSeq('X:2',32)),
  P('bass',.1,['C2','Ab1','F2','G1'].map(n=>{const hi=n.replace(/\d/,d=>+d+1);return repSeq(`${n}:2 ${n}:2 ${hi}:2 ${n}:2`,2)}).join(' ')),
  P('organ',.03,'C3+Eb3+G3:16 Ab2+C3+Eb3:16 F2+Ab2+C3:16 G2+B2+D3:16',{lp:1800,verb:.5}),
  P('strings',.02,arpSeq([[60,63,67,72],[56,60,63,68],[53,56,60,65],[55,59,62,67]],[0,1,2,3,2,1,2,3,0,1,2,3,2,3,2,1],1),{a:.01,r:.06,lp:2600}),
  P('brass',.05,B4_LEAD,{verb:.35}),
  P('brass',.034,FIN_DOWN(B4_LEAD),{verb:.35}),
  P('choir',.028,'C3+G3+Eb4:16 Ab2+Eb3+C4:16 F2+C3+Ab3:16 G2+D3+B3:16',{layer:2,verb:.6}),
  P('brass',.04,'C3:4 Eb3:4 D3:8 | C3:4 Bb2:4 C3:8 | Ab2:4 C3:4 Bb2:4 D3:4 | G2:8 B2:8',{layer:2,verb:.4}),
  P('tom',.11,repSeq('r:8 X:2 X:2 X:1 X:1 X:1 X:1',4),{layer:2}),
  P('taiko',.1,repSeq('X:2',32),{layer:2}),
  P('bell',.06,'C5:16 Ab4:16 F4:16 G4:16',{layer:3,verb:.9}),
  P('kick',.18,repSeq('r:14 X:1 X:1',4),{layer:3})]},
 vision:{bpm:46,parts:[
  P('choir',0.034,'D3+A3+F4:32 Bb2+F3+D4:32 G2+D3+Bb3:32 A2+E3+C#4:32',{verb:.9}),
  P('bell',0.065,'D5:8 F5:8 E5:16 D5:8 C5:8 D5:16 r:64',{verb:.95}),
  P('drone',0.052,'D2:128')]}
};
for(const k in SCORE)for(const p of SCORE[k].parts){const r=parseSeq(p.seq);p.ev={};p.len=r.len;for(const e of r.ev)(p.ev[e.pos]||(p.ev[e.pos]=[])).push(e)}
const Music={cur:null,step:0,next:0,gain:null,intensity:1,
 set(n,fade){if(this.cur===n)return;this.cur=n;this.step=0;this.intensity=1;this.held=false;this.boostTo=-1;this.hushed=false;const ac=Snd.ac;if(!ac)return;this.killRiser(ac.currentTime);
  this.chain(fade??1.4,1.2);this.next=ac.currentTime+.12},
 // a fresh gain and lowpass for the score; the old ones fade (notes already scheduled into them go with them)
 chain(out,inn){const ac=Snd.ac,now=ac.currentTime;if(this.gain){const g=this.gain,f=this.filt;g.gain.cancelScheduledValues(now);g.gain.setValueAtTime(g.gain.value,now);g.gain.linearRampToValueAtTime(0,now+Math.max(.01,out));setTimeout(()=>{try{g.disconnect();f&&f.disconnect()}catch(e){}},Math.max(out,.3)*1000+5000)}
  this.gain=ac.createGain();this.filt=ac.createBiquadFilter();this.filt.type='lowpass';this.filt.frequency.value=this.top();this.filt.Q.value=.7;this.gain.connect(this.filt);this.filt.connect(Snd.mus);
  if(inn>0){this.gain.gain.setValueAtTime(0,now);this.gain.gain.linearRampToValueAtTime(1,now+inn)}else this.gain.gain.value=1},
 top(){return Math.min(18000,Snd.ac.sampleRate*.45)},
 fxBus(){const ac=Snd.ac;if(!this.fx||this.fxCtx!==ac){this.fxCtx=ac;this.fx=ac.createGain();this.fx.gain.value=1;this.fx.connect(Snd.mus);this.mverb=null}return this.fx},
 // ---- the score follows the fight. A guardian's big telegraphed attack empties the music (a lowpass sweep into silence,
 // a rising swell, a heartbeat); its hit brings everything back on a downbeat with a bass drop, and the first bar after
 // it plays with a sub octave under the bass. Phase changes do the same on a timer; the killing blow ends the score on a hit.
 held:false,holdT:0,lastDrop:-99,lastHit:-99,boostTo:-1,
 syncing(){return !!(Snd.ac&&this.gain&&SCORE[this.cur]&&SCORE[this.cur].sync)},
 drop(o={}){if(!this.syncing()||this.held)return false;const ac=Snd.ac,now=ac.currentTime;if(!o.force&&now-this.lastDrop<(o.gap??11))return false;
  this.held=true;this.holdT=now;this.lastDrop=now;this.holdMax=o.max||3;this.autoHit=o.hitIn?now+o.hitIn:0;this.big=!!o.big;
  const g=this.gain.gain,f=this.filt.frequency;g.cancelScheduledValues(now);g.setValueAtTime(g.value,now);g.linearRampToValueAtTime(0,now+.15);   /* a band stopping dead: quick enough that a fast attack still lands on silence */
  f.cancelScheduledValues(now);f.setValueAtTime(f.value,now);f.exponentialRampToValueAtTime(160,now+.14);this.riser(now);return true},
 riser(t){const ac=Snd.ac,tr=SCORE[this.cur],root=tr.root||38,g=ac.createGain(),hold=6;g.gain.value=1;g.connect(this.fxBus());this.rz={g,t};
  const ns=ac.createBufferSource();ns.buffer=Snd.nb;ns.loop=true;const hp=ac.createBiquadFilter();hp.type='bandpass';hp.Q.value=1.3;hp.frequency.setValueAtTime(350,t);hp.frequency.exponentialRampToValueAtTime(5200,t+1.7);
  const ng=ac.createGain();ng.gain.setValueAtTime(.0001,t);ng.gain.exponentialRampToValueAtTime(.045,t+1.5);ns.connect(hp);hp.connect(ng);ng.connect(g);ns.start(t,Math.random()*.5);ns.stop(t+hold);   /* the swell */
  const os=ac.createOscillator(),og=ac.createGain();os.type='sine';os.frequency.setValueAtTime(hz(root-12),t);os.frequency.linearRampToValueAtTime(hz(root-10),t+1.8);
  og.gain.setValueAtTime(.0001,t);og.gain.linearRampToValueAtTime(.12,t+1.2);os.connect(og);og.connect(g);os.start(t);os.stop(t+hold);   /* a low pull, rising a tone */
  const beat=120/tr.bpm;for(let k=.35;k<hold;k+=beat){const h=INST.heart(0,t+k,.3,.2);h.connect(g)}},   /* a heartbeat at half time */
 killRiser(t){const z=this.rz;if(!z)return;this.rz=null;z.g.gain.cancelScheduledValues(t);z.g.gain.setValueAtTime(z.g.gain.value,t);z.g.gain.linearRampToValueAtTime(0,t+.015);setTimeout(()=>{try{z.g.disconnect()}catch(e){}},5000)},
 // the hit: a falling sub, kick and drum, a low brass power chord on the key note, a crash; bigger on phase changes and the last blow
 hit(t,big,last){const ac=Snd.ac,root=(SCORE[this.cur]||{}).root||38,fx=this.fxBus(),g=ac.createGain();g.gain.value=1;g.connect(fx);const vs=ac.createGain();vs.gain.value=.5;g.connect(vs);vs.connect(this.mv());
  const os=ac.createOscillator(),o2=ac.createOscillator(),sg=ac.createGain(),s2=ac.createGain();os.type='sine';o2.type='triangle';const f0=hz(root-12);
  os.frequency.setValueAtTime(f0*2.6,t);os.frequency.exponentialRampToValueAtTime(f0,t+.18);os.frequency.exponentialRampToValueAtTime(f0*.85,t+1.4);o2.frequency.setValueAtTime(f0*5.2,t);o2.frequency.exponentialRampToValueAtTime(f0*2,t+.18);
  sg.gain.setValueAtTime(.0001,t);sg.gain.linearRampToValueAtTime(.2,t+.012);sg.gain.setTargetAtTime(.0001,t+.25,big?.45:.3);s2.gain.setValueAtTime(.0001,t);s2.gain.linearRampToValueAtTime(.05,t+.006);s2.gain.setTargetAtTime(.0001,t+.1,.2);
  os.connect(sg);o2.connect(s2);sg.connect(g);s2.connect(g);os.start(t);o2.start(t);os.stop(t+3);o2.stop(t+2);   /* the bass drop */
  INST.taiko(0,t,.3,.12).connect(g);   /* the score's own downbeat brings the kick */
  for(const m of[root,root+7,root+12])INST.brass(hz(m),t,big?.9:.45,.035,{}).connect(g);
  if(big){for(const m of[root+12,root+19,root+24])INST.choir(hz(m),t,1.6,.028,{}).connect(g);INST.bell(hz(root+36),t,1,.05,{}).connect(g)}
  if(last)INST.taiko(0,t+.42,.3,.15).connect(g);
  const cs=ac.createBufferSource(),ch=ac.createBiquadFilter(),cg=ac.createGain();cs.buffer=Snd.nb;cs.loop=true;ch.type='highpass';ch.frequency.value=4200;
  cg.gain.setValueAtTime(.0001,t);cg.gain.linearRampToValueAtTime(.055,t+.004);cg.gain.exponentialRampToValueAtTime(.0001,t+(big?2.2:1.5));cs.connect(ch);ch.connect(cg);cg.connect(g);cs.start(t,Math.random()*.5);cs.stop(t+2.4)},   /* the crash */
 impact(big){if(!this.held)return;const ac=Snd.ac,t=ac.currentTime+.012;this.held=false;this.lastHit=t;this.killRiser(t);this.hit(t,big||this.big);
  this.chain(.05,0);const L=(SCORE[this.cur]||{}).bar||16;this.step=Math.ceil(this.step/L)*L;this.next=t;this.boostTo=this.step+L},   /* the next bar starts on the hit */
 // a drop already held (a phase change) takes over the next telegraphed attack, so the music comes back on that hit instead of a timer
 adopt(max){if(!this.held)return false;this.autoHit=0;this.holdMax=Math.max(this.holdMax,Snd.ac.currentTime-this.holdT+max);return true},
 wait(s){if(!this.held||!this.autoHit)return;const now=Snd.ac.currentTime;this.autoHit=Math.max(this.autoHit,now+s);this.holdMax=Math.max(this.holdMax,this.autoHit-this.holdT+.5)},
 resume(){if(!this.held)return;const ac=Snd.ac,t=ac.currentTime+.012;this.held=false;this.killRiser(t);this.chain(.05,.5);const L=(SCORE[this.cur]||{}).bar||16;this.step=Math.ceil(this.step/L)*L;this.next=t},
 phase(n,o={}){this.intensity=Math.max(this.intensity,n);if(this.held&&!this.autoHit){const now=Snd.ac.currentTime;this.big=true;   /* mid-attack: its own landing brings the phase hit; a timer only as a safety */
   this.autoHit=Math.max(now+(o.hitIn||.6),this.holdT+this.holdMax-.05);this.holdMax=Math.max(this.holdMax,this.autoHit-this.holdT+.5);return}
  this.drop({force:true,hitIn:o.hitIn||.6,big:true,max:(o.hitIn||.6)+.5})},
 finish(){if(this.syncing()){const ac=Snd.ac,t=ac.currentTime+.012;this.killRiser(t);this.hit(t,true,true);this.set(null,.05)}else this.set(null)},
 hush(on){if(on===!!this.hushed||!this.syncing())return;this.hushed=on;if(this.held)return;const ac=Snd.ac,now=ac.currentTime,g=this.gain.gain,f=this.filt.frequency;
  g.cancelScheduledValues(now);g.setValueAtTime(g.value,now);g.linearRampToValueAtTime(on?.45:1,now+(on?.6:.35));f.cancelScheduledValues(now);f.setValueAtTime(f.value,now);f.exponentialRampToValueAtTime(on?700:this.top(),now+(on?.6:.35))},
 mv(){if(!this.mverb||this.mvCtx!==Snd.ac){const ac=Snd.ac;this.mvCtx=ac;this.mverb=ac.createConvolver();this.mverb.buffer=Snd.verb.buffer;const g=ac.createGain();g.gain.value=.55;this.mverb.connect(g);g.connect(Snd.mus)}return this.mverb},
 update(){const ac=Snd.ac;if(!ac)return;if(this.cur&&!this.gain){const c=this.cur;this.cur=null;this.set(c)}if(!this.cur)return;const tr=SCORE[this.cur];if(!tr)return;
  if(this.held){const now=ac.currentTime;if(this.autoHit&&now>=this.autoHit)this.impact(true);else if(now-this.holdT>this.holdMax)this.resume();if(this.held)return}
  const sd=60/tr.bpm/4;if(this.next<ac.currentTime-.5)this.next=ac.currentTime+.05;
  while(this.next<ac.currentTime+.3){for(const p of tr.parts){if(p.layer&&this.intensity<p.layer)continue;const loop=Math.floor(this.step/p.len);if(p.every&&loop%p.every!==(p.off||0))continue;
    const evs=p.ev[this.step%p.len];if(!evs)continue;for(const e of evs)for(const m of e.notes){try{const t=Math.max(ac.currentTime,this.next),node=INST[p.inst](hz(m),t,e.len*sd,p.v,p);node.connect(this.gain);
     if(p.inst==='bass'&&this.step<this.boostTo)INST.sub(hz(m)/2,t,e.len*sd,p.v*.9).connect(this.gain);   /* the heavy bar after a hit */
     if(p.verb){const s=ac.createGain();s.gain.value=p.verb;node.connect(s);s.connect(this.mv())}}catch(err){}}}
   this.next+=sd;this.step++}},
 sting(kind){const ac=Snd.ac;if(!ac)return;const t=ac.currentTime+.02;const seq=kind==='rest'?[74,77,76,74]:[62,65,64,62,57,62];
  seq.forEach((m,i)=>{const n=INST[kind==='rest'?'bell':'pluck'](hz(m),t+i*.28,.6,.06,{dec:2});n.connect(Snd.mus);const s=ac.createGain();s.gain.value=.7;n.connect(s);s.connect(this.mv())})}
};

// ---------- Ambience: a looping bed per area plus occasional one-shots ----------
const AMB={chapel:{f:220,q:.7,ty:'lowpass',v:.04,shots:['drip','crackle','scrape']},camp:{f:600,q:.5,ty:'bandpass',v:.05,wind:1,shots:['crackle','crow','crackle']},
 bridge:{f:900,q:.4,ty:'bandpass',v:.08,wind:1,shots:['creak','crow','howl']},crypt:{f:180,q:.7,ty:'lowpass',v:.05,shots:['drip','scrape','drip']},village:{f:700,q:.4,ty:'bandpass',v:.03,shots:['crackle','crackle','crow']},
 fields:{f:520,q:.6,ty:'bandpass',v:.06,wind:1,shots:['crow','howl','crackle']},tower:{f:3200,q:.3,ty:'highpass',v:.05,shots:['thunder','drip']},
 well:{f:240,q:.8,ty:'lowpass',v:.04,shots:['drip','drip','drip','howl']},mill:{f:400,q:.6,ty:'bandpass',v:.04,wind:1,shots:['creak','creak','crow']},road:{f:380,q:.5,ty:'lowpass',v:.07,wave:1,shots:['gull','gull']},
 castle:{f:500,q:.4,ty:'bandpass',v:.08,wind:1,shots:['thunder','crow','crackle']},keep:{f:240,q:.7,ty:'lowpass',v:.04,shots:['crackle','scrape','bell']},wall:{f:600,q:.4,ty:'bandpass',v:.1,wind:1,shots:['thunder','thunder','crackle']},
 snow:{f:900,q:.4,ty:'bandpass',v:.09,wind:1,shots:['howl','creak']},abbey:{f:260,q:.7,ty:'lowpass',v:.04,shots:['bell','choirhum','scrape']},glacier:{f:300,q:.8,ty:'lowpass',v:.05,wind:1,shots:['drip','creak','howl']},
 coast:{f:420,q:.5,ty:'lowpass',v:.08,wave:1,shots:['gull','creak','gull','bell']},deep:{f:200,q:.8,ty:'lowpass',v:.05,shots:['drip','drip','choirhum']},
 tide:{f:160,q:.9,ty:'lowpass',v:.06,wave:1,shots:['drip','drip','howl']},light:{f:700,q:.4,ty:'bandpass',v:.09,wind:1,wave:1,shots:['thunder','gull','creak']}};
const Amb={cur:null,src:null,g:null,f:null,t:0,
 set(a){if(this.cur===a||!Snd.ac)return;this.cur=a;const ac=Snd.ac,A=AMB[a];if(this.g){const g=this.g,s=this.src;g.gain.setTargetAtTime(0,ac.currentTime,.4);setTimeout(()=>{try{s.stop()}catch(e){}},2500)}
  if(!A)return;const s=ac.createBufferSource();s.buffer=Snd.nb;s.loop=true;const f=ac.createBiquadFilter();f.type=A.ty;f.frequency.value=A.f;f.Q.value=A.q;const g=ac.createGain();g.gain.value=0;g.gain.setTargetAtTime(A.v,ac.currentTime,.8);
  s.connect(f);f.connect(g);g.connect(Snd.sfx);s.start();this.src=s;this.g=g;this.f=f},
 update(dt){if(!Snd.ac||!this.cur)return;const A=AMB[this.cur];if(!A)return;this.t+=dt;const ac=Snd.ac;
  if(A.wind&&this.f){this.f.frequency.setTargetAtTime(A.f*(1+.5*Math.sin(this.t*.4)+.25*Math.sin(this.t*1.3)),ac.currentTime,.3);this.g.gain.setTargetAtTime(A.v*(.7+.5*Math.sin(this.t*.3)),ac.currentTime,.5)}
  if(A.wave&&this.g)this.g.gain.setTargetAtTime(A.v*(.4+.6*Math.max(0,Math.sin(this.t*.55))),ac.currentTime,.4);
  if(Math.random()<dt*.22)this.shot(pick(A.shots))},
 shot(k){const S=Snd;if(k==='drip'){const f=rand(900,1600);S.tone(f,.12,{type:'sine',v:.05,slide:f*.6,verb:.8})}
  else if(k==='crackle'){for(let i=0;i<4;i++)S.noise(.03,{ft:'highpass',f:2500,v:.05,at:i*rand(.03,.12)})}
  else if(k==='crow'){S.tone(rand(500,700),.22,{type:'sawtooth',v:.025,slide:-200,verb:.6});S.tone(rand(480,650),.2,{type:'sawtooth',v:.02,slide:-180,at:.28,verb:.6})}
  else if(k==='howl'){S.tone(rand(280,340),2.2,{type:'sine',v:.03,slide:120,a:.6,verb:.9})}
  else if(k==='scrape'){S.noise(1.2,{ft:'bandpass',f:300,fs:180,q:3,v:.04,a:.3,verb:.6})}
  else if(k==='creak'){S.tone(rand(90,140),.9,{type:'sawtooth',v:.02,slide:rand(-40,40),a:.2,verb:.4})}
  else if(k==='gull'){S.tone(rand(1200,1500),.25,{type:'sine',v:.03,slide:-500,verb:.7});S.tone(rand(1100,1400),.3,{type:'sine',v:.025,slide:-400,at:.3,verb:.7})}
  else if(k==='thunder'){S.noise(2.6,{f:300,fs:60,v:.2,a:.05,verb:.6});if(G&&G.room&&['tower','light','castle','wall'].includes(G.room.area)){G.lightning=1}}
  else if(k==='bell'){S.tone(rand(180,220),3,{type:'sine',v:.025,verb:.95,a:.01});S.tone(rand(460,540),2,{type:'sine',v:.012,verb:.95})}
  else if(k==='choirhum'){const f=pick([196,220,247]);S.tone(f,3.5,{type:'triangle',v:.012,a:1.2,verb:.95});S.tone(f*1.5,3.5,{type:'sine',v:.008,a:1.4,verb:.95})}}
};
