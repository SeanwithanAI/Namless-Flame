// ---------- Audio ----------
const Snd={ac:null,out:null,sfx:null,mus:null,verb:null,nb:null,muted:false,
 init(){if(this.ac){if(this.ac.state==='suspended')this.ac.resume();return}
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;try{this.ac=new AC()}catch(e){return}
  const ac=this.ac;this.out=ac.createGain();this.out.connect(ac.destination);
  this.sfx=ac.createGain();this.sfx.connect(this.out);
  this.mus=ac.createGain();this.mus.connect(this.out);this.applyVol();
  const len=(ac.sampleRate*2.4)|0,ir=ac.createBuffer(2,len,ac.sampleRate);
  for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.8)}
  this.verb=ac.createConvolver();this.verb.buffer=ir;const vg=ac.createGain();vg.gain.value=0.4;this.verb.connect(vg);vg.connect(this.out);
  const nl=ac.sampleRate|0;this.nb=ac.createBuffer(1,nl,ac.sampleRate);const nd=this.nb.getChannelData(0);for(let i=0;i<nl;i++)nd[i]=Math.random()*2-1;
  try{SMP.warm()}catch(e){}},
 applyVol(bg){if(!this.out)return;const v=SET.vol;this.out.gain.value=bg?0:(v.master/10)*0.9;this.sfx.gain.value=(v.sfx/10)*0.62;this.mus.gain.value=(v.music/10)*1.05},
 tone(f,d,o={}){const ac=this.ac;if(!ac)return;const t=ac.currentTime+(o.at||0);const os=ac.createOscillator(),g=ac.createGain();
  os.type=o.type||'square';os.frequency.setValueAtTime(f,t);if(o.slide)os.frequency.exponentialRampToValueAtTime(Math.max(20,f+o.slide),t+d);
  const v=o.v??0.15;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+(o.a||0.005));g.gain.exponentialRampToValueAtTime(0.0001,t+d);
  os.connect(g);g.connect(o.dest||this.sfx);if(o.verb){const vs=ac.createGain();vs.gain.value=o.verb;g.connect(vs);vs.connect(this.verb)}
  os.start(t);os.stop(t+d+0.05)},
 noise(d,o={}){const ac=this.ac;if(!ac)return;const t=ac.currentTime+(o.at||0);const s=ac.createBufferSource();s.buffer=this.nb;s.loop=true;
  const f=ac.createBiquadFilter();f.type=o.ft||'lowpass';f.frequency.setValueAtTime(o.f||1200,t);if(o.fs)f.frequency.exponentialRampToValueAtTime(Math.max(40,o.fs),t+d);f.Q.value=o.q||0.8;
  const g=ac.createGain();const v=o.v??0.15;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+(o.a||0.005));g.gain.exponentialRampToValueAtTime(0.0001,t+d);
  s.connect(f);f.connect(g);g.connect(o.dest||this.sfx);if(o.verb){const vs=ac.createGain();vs.gain.value=o.verb;g.connect(vs);vs.connect(this.verb)}
  s.start(t,Math.random()*0.5);s.stop(t+d+0.05)}
};
const SFX={
 swing(){Snd.noise(.13,{ft:'bandpass',f:2400,fs:700,q:1.2,v:.18})},
 // "Can't block this": a low hit, a scrape and a high warning bell, unlike any other sound in the game
 peril(){Snd.tone(70,.22,{type:'square',v:.12,slide:-25});Snd.noise(.22,{ft:'highpass',f:5200,fs:2600,v:.12,at:.03});Snd.tone(2960,.5,{type:'sine',v:.1,verb:.6,at:.04});Snd.tone(1480,.4,{type:'triangle',v:.05,verb:.4,at:.04})},
 // boss signatures
 bellshake(){for(let i=0;i<5;i++)Snd.noise(.07,{ft:'highpass',f:3800,v:.09,at:i*.09});Snd.tone(330,.5,{type:'triangle',v:.05,verb:.6})},
 lullaby(){[1318,1174,1046,988,880,988].forEach((f,i)=>Snd.tone(f,.6,{type:'sine',v:.05,at:i*.16,verb:.8}));Snd.tone(440,1.2,{type:'triangle',v:.03,verb:.8,slide:-30})},
 breath(){Snd.noise(1.1,{f:1400,fs:280,v:.22,a:.08});Snd.tone(58,1,{type:'sawtooth',v:.08,slide:-12})},
 horn(){Snd.tone(110,1.1,{type:'sawtooth',v:.12,slide:-12,a:.12,verb:.6});Snd.tone(165,1,{type:'sawtooth',v:.06,slide:-16,a:.15,verb:.6})},
 whine(){Snd.tone(600,.75,{type:'sine',v:.06,slide:1400,a:.1,verb:.3});Snd.noise(.6,{ft:'bandpass',f:2400,fs:5200,q:3,v:.04,a:.1})},
 // enemy wind-up cues
 groan(){Snd.tone(105,.5,{type:'sawtooth',v:.06,slide:-30,a:.08,verb:.3});Snd.noise(.4,{f:420,fs:240,v:.06,a:.08})},
 hiss(){Snd.noise(.42,{ft:'bandpass',f:1900,fs:3200,q:1.6,v:.1,a:.12})},
 snarl(){for(let i=0;i<3;i++)Snd.tone(90+i*6,.09,{type:'sawtooth',v:.07,at:i*.07});Snd.noise(.24,{ft:'bandpass',f:520,q:2,v:.1})},
 creak(long){Snd.tone(300,long?.8:.42,{type:'triangle',v:.035,slide:long?260:140,a:.1});Snd.noise(long?.7:.35,{ft:'bandpass',f:1500,fs:2600,q:4,v:.035})},
 caw(){Snd.tone(760,.14,{type:'sawtooth',v:.05,slide:-280});Snd.tone(700,.16,{type:'sawtooth',v:.045,slide:-260,at:.17})},
 clank(){Snd.noise(.14,{ft:'bandpass',f:3200,q:2,v:.08});Snd.tone(620,.08,{type:'square',v:.03,at:.03})},
 rise(){Snd.tone(420,.7,{type:'sine',v:.05,slide:900,a:.15,verb:.4});Snd.noise(.6,{ft:'bandpass',f:1200,fs:4200,q:3,v:.05,a:.15})},
 stamp(){Snd.tone(62,.14,{type:'square',v:.1,slide:-20});Snd.noise(.1,{f:300,v:.1});Snd.tone(62,.14,{type:'square',v:.1,slide:-20,at:.22});Snd.noise(.1,{f:300,v:.1,at:.22})},
 heavy(){Snd.noise(.3,{ft:'bandpass',f:900,fs:220,q:1,v:.28})},
 thrust(){Snd.noise(.1,{ft:'bandpass',f:3200,fs:1200,v:.16})},
 hit(){Snd.tone(140,.1,{type:'square',v:.16,slide:-80});Snd.noise(.08,{f:3500,v:.2})},
 parry(){Snd.tone(1500,.35,{type:'sine',v:.12,verb:.6});Snd.tone(2250,.25,{type:'triangle',v:.06,verb:.5});Snd.noise(.12,{ft:'highpass',f:4000,v:.15})},
 clang(){Snd.tone(1100,.2,{type:'square',v:.07,verb:.3});Snd.tone(1650,.16,{type:'sine',v:.08})},
 hurt(){Snd.tone(240,.22,{type:'sawtooth',v:.16,slide:-170});Snd.noise(.12,{f:900,v:.15})},
 jump(){Snd.tone(260,.09,{type:'triangle',v:.1,slide:180})},
 dj(){Snd.tone(420,.2,{type:'sine',v:.12,slide:500,verb:.3});Snd.noise(.15,{ft:'highpass',f:2000,v:.06})},
 land(){Snd.noise(.06,{f:500,v:.12})},
 roll(){Snd.noise(.22,{f:700,fs:300,v:.1})},
 note(big){const f=pick([523,587,659,784]);Snd.tone(f,big?.6:.45,{type:'triangle',v:big?.07:.045,verb:.85,a:.03});Snd.tone(f*1.5,big?.6:.4,{type:'sine',v:.025,verb:.9,a:.05})},
 splash(){Snd.noise(.35,{ft:'lowpass',f:2200,fs:500,v:.22,verb:.25});Snd.noise(.12,{ft:'highpass',f:3000,v:.08})},
 chain(){for(let i=0;i<5;i++)Snd.tone(900+i*140,.05,{type:'square',v:.03,at:i*.025});Snd.noise(.18,{ft:'bandpass',f:2600,v:.08})},
 dash(){Snd.noise(.25,{ft:'bandpass',f:600,fs:2400,v:.18,verb:.3});Snd.tone(110,.25,{type:'sawtooth',v:.06,slide:200})},
 heal(){[523,659,784,1046].forEach((f,i)=>Snd.tone(f,.5,{type:'sine',v:.07,at:i*.07,verb:.5}))},
 shard(){Snd.tone(1250+Math.random()*300,.06,{type:'sine',v:.05})},
 bow(){Snd.noise(.07,{ft:'highpass',f:2500,v:.12});Snd.tone(600,.06,{type:'triangle',v:.06,slide:-200})},
 die(){Snd.tone(150,1.4,{type:'sawtooth',v:.15,slide:-110,verb:.5});Snd.noise(1,{f:600,fs:80,v:.15})},
 kill(){Snd.noise(.25,{f:1400,fs:200,v:.16});Snd.tone(90,.25,{type:'square',v:.08,slide:-40})},
 roar(){Snd.noise(1.2,{f:500,fs:120,v:.3,a:.1,verb:.4});Snd.tone(70,1.2,{type:'sawtooth',v:.12,slide:-30,a:.1})},
 boom(){Snd.noise(.6,{f:700,fs:60,v:.35});Snd.tone(60,.5,{type:'sine',v:.3,slide:-30})},
 shrine(){[262,330,392,523].forEach((f,i)=>Snd.tone(f,2.2,{type:'sine',v:.06,at:i*.12,a:.05,verb:.7}))},
 bell(){[196,247,294,541].forEach((f,i)=>Snd.tone(f,3,{type:'sine',v:i==3?.05:.1,verb:.8}))},
 magic(){Snd.tone(700,.3,{type:'sine',v:.08,slide:-400,verb:.5});Snd.noise(.2,{ft:'highpass',f:3000,v:.05})},
 menu(){Snd.tone(660,.04,{type:'square',v:.04})},
 ok(){Snd.tone(880,.08,{type:'square',v:.05});Snd.tone(1320,.1,{type:'square',v:.04,at:.05})},
 no(){Snd.tone(180,.12,{type:'square',v:.06})},
 fire(){Snd.noise(.4,{f:900,fs:300,v:.12})},
 pickup(){[392,523,659,784,1046].forEach((f,i)=>Snd.tone(f,.7,{type:'triangle',v:.06,at:i*.08,verb:.6}))}
};

