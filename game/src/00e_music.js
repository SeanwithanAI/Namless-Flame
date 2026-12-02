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

const INST={
 strings(f,t,d,v,o){const ac=Snd.ac,g=ac.createGain(),lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=o.lp||1500;lp.Q.value=.5;
  for(const dt of[-7,7]){const os=ac.createOscillator();os.type='sawtooth';os.frequency.value=f;os.detune.value=dt;os.connect(lp);os.start(t);os.stop(t+d+1.6)}
  const a=o.a??.35;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setTargetAtTime(.0001,t+d,(o.r??.8)/3);lp.connect(g);return g},
 cello(f,t,d,v){const ac=Snd.ac,g=ac.createGain(),lp=ac.createBiquadFilter(),os=ac.createOscillator(),lfo=ac.createOscillator(),lg=ac.createGain();
  lp.type='lowpass';lp.frequency.value=f*3.2;lp.Q.value=.8;os.type='sawtooth';os.frequency.value=f;lfo.frequency.value=5.2;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*.006,t+.4);
  lfo.connect(lg);lg.connect(os.frequency);os.connect(lp);lp.connect(g);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.09);g.gain.setTargetAtTime(v*.8,t+.1,.3);g.gain.setTargetAtTime(.0001,t+d,.18);
  os.start(t);lfo.start(t);os.stop(t+d+1);lfo.stop(t+d+1);return g},
 choir(f,t,d,v){const ac=Snd.ac,g=ac.createGain(),m=ac.createGain();m.gain.value=1;
  for(const dt of[-11,0,12]){const os=ac.createOscillator();os.type='sawtooth';os.frequency.value=f;os.detune.value=dt;os.connect(m);os.start(t);os.stop(t+d+2.5)}
  for(const [ff,q,gv] of[[650,5,1],[1100,6,.6],[2500,8,.2]]){const b=ac.createBiquadFilter();b.type='bandpass';b.frequency.value=ff;b.Q.value=q;const bg=ac.createGain();bg.gain.value=gv;m.connect(b);b.connect(bg);bg.connect(g)}
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v*2.2,t+.7);g.gain.setTargetAtTime(.0001,t+d,.6);return g},
 bell(f,t,d,v){const ac=Snd.ac,g=ac.createGain();g.gain.value=1;
  for(const [r,gv,dc] of[[1,1,3.2],[2.76,.45,1.6],[5.4,.22,.8],[.5,.3,4]]){const os=ac.createOscillator(),og=ac.createGain();os.type='sine';os.frequency.value=f*r;og.gain.setValueAtTime(.0001,t);og.gain.linearRampToValueAtTime(v*gv,t+.004);og.gain.exponentialRampToValueAtTime(.0001,t+dc);os.connect(og);og.connect(g);os.start(t);os.stop(t+dc+.1)}return g},
 pluck(f,t,d,v,o){const ac=Snd.ac,g=ac.createGain(),lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(o.bright||3500,t);lp.frequency.exponentialRampToValueAtTime(600,t+.5);
  for(const [r,ty,gv] of[[1,'triangle',1],[2,'sine',.35],[1.003,'square',.08]]){const os=ac.createOscillator(),og=ac.createGain();os.type=ty;os.frequency.value=f*r;og.gain.value=gv;os.connect(og);og.connect(lp);os.start(t);os.stop(t+(o.dec||1.6)+.1)}
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+(o.dec||1.6));lp.connect(g);return g},
 musicbox(f,t,d,v,o){const ac=Snd.ac,g=ac.createGain();for(const [r,gv] of[[1,1],[4,.18],[6.1,.05]]){const os=ac.createOscillator(),og=ac.createGain();os.type='sine';os.frequency.value=f*r;os.detune.value=(o.detune||0)+(Math.random()-.5)*8;
  og.gain.setValueAtTime(.0001,t);og.gain.linearRampToValueAtTime(v*gv,t+.003);og.gain.exponentialRampToValueAtTime(.0001,t+1.8/r**.3);os.connect(og);og.connect(g);os.start(t);os.stop(t+2)}return g},
 flute(f,t,d,v){const ac=Snd.ac,g=ac.createGain(),os=ac.createOscillator(),lfo=ac.createOscillator(),lg=ac.createGain();os.type='sine';os.frequency.value=f;lfo.frequency.value=5;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*.008,t+.35);
  lfo.connect(lg);lg.connect(os.frequency);const o2=ac.createOscillator();o2.type='triangle';o2.frequency.value=f*2;const g2=ac.createGain();g2.gain.value=.12;o2.connect(g2);g2.connect(g);os.connect(g);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.1);g.gain.setTargetAtTime(.0001,t+d,.12);for(const x of[os,o2,lfo]){x.start(t);x.stop(t+d+.8)}
  Snd.noise(.12,{ft:'bandpass',f:f*2,q:2,v:v*.25,at:t-Snd.ac.currentTime,dest:g});return g},
 brass(f,t,d,v){const ac=Snd.ac,g=ac.createGain(),lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(300,t);lp.frequency.linearRampToValueAtTime(2400,t+.12);lp.frequency.setTargetAtTime(1300,t+.15,.2);
  for(const dt of[-5,5]){const os=ac.createOscillator();os.type='sawtooth';os.frequency.value=f;os.detune.value=dt;os.connect(lp);os.start(t);os.stop(t+d+.6)}
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.06);g.gain.setTargetAtTime(v*.75,t+.08,.2);g.gain.setTargetAtTime(.0001,t+d,.12);lp.connect(g);return g},
 organ(f,t,d,v){const ac=Snd.ac,g=ac.createGain();for(const [r,gv] of[[1,.6],[2,.3],[4,.12],[.5,.25]]){const os=ac.createOscillator(),og=ac.createGain();os.type='sine';os.frequency.value=f*r;og.gain.value=gv;os.connect(og);og.connect(g);os.start(t);os.stop(t+d+1)}
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.12);g.gain.setTargetAtTime(.0001,t+d,.3);return g},
 bass(f,t,d,v){const ac=Snd.ac,g=ac.createGain(),lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=500;for(const [ty,r,gv] of[['triangle',1,1],['sine',.5,.6]]){const os=ac.createOscillator(),og=ac.createGain();os.type=ty;os.frequency.value=f*r;og.gain.value=gv;os.connect(og);og.connect(lp);os.start(t);os.stop(t+d+.6)}
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.setTargetAtTime(v*.7,t+.02,.2);g.gain.setTargetAtTime(.0001,t+d,.08);lp.connect(g);return g},
 drone(f,t,d,v){const ac=Snd.ac,g=ac.createGain(),lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=320;lp.Q.value=2;
  for(const [ty,r,dt] of[['sawtooth',1,-4],['sawtooth',1,4],['sine',.5,0]]){const os=ac.createOscillator();os.type=ty;os.frequency.value=f*r;os.detune.value=dt;os.connect(lp);os.start(t);os.stop(t+d+3)}
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+2.5);g.gain.setTargetAtTime(.0001,t+d,1);lp.connect(g);return g},
 keys(f,t,d,v){const ac=Snd.ac,g=ac.createGain(),lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(2600,t);lp.frequency.exponentialRampToValueAtTime(700,t+1.2);
  for(const [ty,r,gv] of[['triangle',1,1],['sine',2,.3],['sine',3,.08]]){const os=ac.createOscillator(),og=ac.createGain();os.type=ty;os.frequency.value=f*r;og.gain.value=gv;os.connect(og);og.connect(lp);os.start(t);os.stop(t+2.6)}
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+2.4);lp.connect(g);return g},
 taiko(f,t,d,v){const ac=Snd.ac,g=ac.createGain(),os=ac.createOscillator();os.type='sine';os.frequency.setValueAtTime(95,t);os.frequency.exponentialRampToValueAtTime(42,t+.35);os.connect(g);os.start(t);os.stop(t+.8);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v*1.6,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+.7);Snd.noise(.12,{f:400,v:v*.6,at:t-ac.currentTime,dest:g});return g},
 kick(f,t,d,v){const ac=Snd.ac,g=ac.createGain(),os=ac.createOscillator();os.type='sine';os.frequency.setValueAtTime(150,t);os.frequency.exponentialRampToValueAtTime(46,t+.09);os.connect(g);os.start(t);os.stop(t+.3);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.002);g.gain.exponentialRampToValueAtTime(.0001,t+.24);Snd.noise(.02,{ft:'highpass',f:2500,v:v*.25,at:t-ac.currentTime,dest:g});return g},
 tom(f,t,d,v){const ac=Snd.ac,g=ac.createGain(),os=ac.createOscillator();os.type='sine';os.frequency.setValueAtTime(190,t);os.frequency.exponentialRampToValueAtTime(90,t+.18);os.connect(g);os.start(t);os.stop(t+.4);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.003);g.gain.exponentialRampToValueAtTime(.0001,t+.3);return g},
 snare(f,t,d,v){const ac=Snd.ac,g=ac.createGain();g.gain.value=1;Snd.noise(.2,{ft:'bandpass',f:1900,q:.7,v,at:t-ac.currentTime,dest:g});Snd.tone(210,.08,{type:'triangle',v:v*.5,at:t-ac.currentTime,dest:g});return g},
 hat(f,t,d,v){const ac=Snd.ac,g=ac.createGain();g.gain.value=1;Snd.noise(.05,{ft:'highpass',f:7500,v,at:t-ac.currentTime,dest:g});return g},
 heart(f,t,d,v){const ac=Snd.ac,g=ac.createGain(),os=ac.createOscillator();os.type='sine';os.frequency.setValueAtTime(62,t);os.frequency.exponentialRampToValueAtTime(38,t+.2);os.connect(g);os.start(t);os.stop(t+.4);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.3);return g}
};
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
 finale:{bpm:186,parts:[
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
 // Boss: fast and driving. The Nameless motif on brass every bar; phase 2 (layer 2) adds choir, toms, a high brass line and double-time drums.
 boss:{bpm:152,parts:[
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
  P('strings',.016,arpSeq([[74,77,81],[70,74,77],[72,76,79],[69,73,76]],[0,1,2,1,2,1,0,1],2),{layer:2,a:.02,r:.08})]},
 vision:{bpm:46,parts:[
  P('choir',0.034,'D3+A3+F4:32 Bb2+F3+D4:32 G2+D3+Bb3:32 A2+E3+C#4:32',{verb:.9}),
  P('bell',0.065,'D5:8 F5:8 E5:16 D5:8 C5:8 D5:16 r:64',{verb:.95}),
  P('drone',0.052,'D2:128')]}
};
for(const k in SCORE)for(const p of SCORE[k].parts){const r=parseSeq(p.seq);p.ev={};p.len=r.len;for(const e of r.ev)(p.ev[e.pos]||(p.ev[e.pos]=[])).push(e)}
const Music={cur:null,step:0,next:0,gain:null,intensity:1,
 set(n){if(this.cur===n)return;this.cur=n;this.step=0;this.intensity=1;const ac=Snd.ac;if(!ac)return;
  if(this.gain){const g=this.gain;g.gain.cancelScheduledValues(ac.currentTime);g.gain.setValueAtTime(g.gain.value,ac.currentTime);g.gain.linearRampToValueAtTime(0,ac.currentTime+1.4);setTimeout(()=>{try{g.disconnect()}catch(e){}},6000)}
  this.gain=ac.createGain();this.gain.gain.setValueAtTime(0,ac.currentTime);this.gain.gain.linearRampToValueAtTime(1,ac.currentTime+1.2);this.gain.connect(Snd.mus);
  this.next=ac.currentTime+.12},
 mv(){if(!this.mverb){const ac=Snd.ac;this.mverb=ac.createConvolver();this.mverb.buffer=Snd.verb.buffer;const g=ac.createGain();g.gain.value=.55;this.mverb.connect(g);g.connect(Snd.mus)}return this.mverb},
 update(){const ac=Snd.ac;if(!ac)return;if(this.cur&&!this.gain){const c=this.cur;this.cur=null;this.set(c)}if(!this.cur)return;const tr=SCORE[this.cur];if(!tr)return;
  const sd=60/tr.bpm/4;if(this.next<ac.currentTime-.5)this.next=ac.currentTime+.05;
  while(this.next<ac.currentTime+.3){for(const p of tr.parts){if(p.layer&&this.intensity<p.layer)continue;const loop=Math.floor(this.step/p.len);if(p.every&&loop%p.every!==(p.off||0))continue;
    const evs=p.ev[this.step%p.len];if(!evs)continue;for(const e of evs)for(const m of e.notes){try{const t=Math.max(ac.currentTime,this.next),node=INST[p.inst](hz(m),t,e.len*sd,p.v,p);node.connect(this.gain);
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
