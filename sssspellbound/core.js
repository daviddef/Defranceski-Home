/* Saving, voice, sounds, and moving between screens. */
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const KEY='sssspellbound-v1',GAP=[0,1,3,14,30];
/* w: each word's record {b:strength 0-4, d:day it is due, t:day last tried, n:tries, m:misses, g:golden, u:updated}
   lv: per level {story,potion,snake,cross,duel: stars; open: beaten} */
const blank=()=>({w:{},lv:{},gem:0,spent:0,tix:0,used:0,own:{coral:1,none:1,wizard:1},skin:'coral',hat:'wizard',prizes:PRIZES.map(([n,t])=>({n,t})),pu:0,claim:{},given:{},all:false,best:{},u:0});
let S=blank(),DB=null,dbRef=null,dbT,dirty=false;
const local=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
try{const o=JSON.parse(localStorage.getItem(KEY));if(o)S={...S,...o}}catch{}
function save(){S.u=Date.now();dirty=true;local();push()}
function push(){if(!dbRef)return;clearTimeout(dbT);dbT=setTimeout(async()=>{dirty=false;try{await dbRef.set({json:JSON.stringify(S)})}catch{dirty=true}},1200)}
/* two devices: keep the best of both */
function merge(o){const n=(o.u||0)>(S.u||0)?o:S,r={...blank(),...n};
 for(const k of['gem','spent','tix','used'])r[k]=Math.max(S[k]||0,o[k]||0);
 r.w={...S.w};for(const k in o.w||{}){const a=S.w[k],b=o.w[k];r.w[k]=a?{...((b.u||0)>(a.u||0)?b:a),g:a.g||b.g||0}:b}
 r.lv={};for(const k of new Set([...Object.keys(S.lv),...Object.keys(o.lv||{})])){r.lv[k]={};for(const x of[S.lv[k]||{},o.lv?.[k]||{}])for(const y in x)r.lv[k][y]=Math.max(r.lv[k][y]||0,+x[y])}
 for(const k of['own','claim','given'])r[k]={...S[k],...o[k]};
 r.best={...S.best};for(const k in o.best||{})r.best[k]=Math.max(r.best[k]||0,o.best[k]);
 const p=(o.pu||0)>(S.pu||0)?o:S;r.prizes=p.prizes;r.pu=p.pu;r.all=p.all;r.skip1=p.skip1;return r}
async function pull(){if(!dbRef)return;try{const s=await dbRef.get();if(s.metadata?.fromCache)return;if(s.exists)S=merge(JSON.parse(s.data().json));local();return true}catch{}}
async function connect(){try{const c=window.claude;if(!c?.use)return;const [db,user]=await Promise.all([c.use('db'),c.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
 const ref=db.doc('data/users/'+id+'/save');dbRef=ref;if(!await pull()){dbRef=null;return}DB=db;push();if(['home','level','book','map','rewards'].includes(at[0]))go(...at)}catch{}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!dirty)pull()});

/* word records */
const rec=w=>S.w[w]||={b:0,d:0,t:0,n:0,m:0,u:0};
const stage=w=>{const r=S.w[w];return !r?0:r.g?3:r.b>0?2:1};
const golden=()=>WORDS.filter(x=>stage(x.w)===3).length,known=(l=GRADE2WORDS)=>l.filter(x=>stage(x.w)>=2).length;
function met(w){const r=rec(w);r.n++;r.u=Date.now()}
/* spelt from memory. A word turns golden after three right answers on three different days. */
function recall(w,ok){const r=rec(w),d=today();r.n++;r.u=Date.now();let gold=false;
 if(ok){if(!r.b||(d>=r.d&&r.t!==d)){r.b=Math.min(4,r.b+1);r.d=d+GAP[r.b];if(r.b>=3&&!r.g){r.g=1;gold=true;S.gem+=5}}}
 else{r.m++;r.b=Math.min(r.b,1);r.d=d+1}
 r.t=d;return gold}
const due=()=>{const d=today();return WORDS.filter(x=>{const r=S.w[x.w];return r&&r.t&&r.d<=d&&r.t!==d&&(r.b||r.m)}).sort((a,b)=>S.w[a.w].d-S.w[b.w].d)};
const lvl=i=>S.lv[LEVELS[i].id]||={},open=i=>!!S.lv[LEVELS[i].id]?.open;
const nowLevel=()=>{const i=LEVELS.findIndex(l=>!open(l.i)&&!(S.skip1&&l.g===1));return i<0?LEVELS.length-1:i};
const unlocked=i=>S.all||open(i)||i===nowLevel();
const beaten=()=>LEVELS.filter(l=>open(l.i)).length;
/* The one Play button: old words first, then the next step of the next level. */
const puzzle=i=>i%2?'cross':'potion';
function step(i){const s=lvl(i),z=puzzle(i);if(LEVELS[i].g===1&&!s.chk&&!s.story)return['duel',i,1];if(!s.story)return['story',i];if(!s.snake)return['snake',i];if(!s.potion&&!s.cross)return[z,i];return['duel',i]}
function playNext(){const n=due().length;if(n>=5&&S.rev!==today())return go('duel','due');go(...step(nowLevel()))}
const gems=()=>S.gem-S.spent,tickets=()=>S.tix-S.used;

/* voice: Claude's voice if the page has it, else the device's, else show the word */
let TTS=null;const ttsUp=window.claude?.use?window.claude.use('tts').then(t=>{TTS=t},()=>{}):Promise.resolve();
const nice=v=>(/premium|natural|neural/i.test(v.name+v.voiceURI)?8:/enhanced/i.test(v.name+v.voiceURI)?6:0)+(/en.AU/i.test(v.lang)?3:/en.GB/i.test(v.lang)?2:0)-(/compact|eloquence|espeak/i.test(v.voiceURI)?4:0);
const synth=window.speechSynthesis;let voices=[];const getV=()=>{try{voices=synth?synth.getVoices().filter(v=>/^en/i.test(v.lang)):[]}catch{}};getV();try{synth?.addEventListener('voiceschanged',getV)}catch{}
let sayN=0;
async function say(t,rate=.85){const n=++sayN;try{synth?.cancel()}catch{}
 if(!TTS)await Promise.race([ttsUp,new Promise(r=>setTimeout(r,1500))]);if(n!==sayN)return true;
 if(TTS)try{await TTS.speak(t,{language:'en',rate});return true}catch(e){if(n!==sayN||e?.code==='viewer_stopped')return true}
 if(n!==sayN)return true;getV();if(!synth||!voices.length)return false;
 try{const u=new SpeechSynthesisUtterance(t);u.voice=[...voices].sort((a,b)=>nice(b)-nice(a))[0];u.lang=u.voice.lang;u.rate=rate;synth.speak(u);return true}catch{return false}}
let clip=null;const hush=()=>{sayN++;clip?.pause();try{synth?.cancel();TTS?.stop()}catch{}};
async function hear(x){if(CLIPS[x.w])try{hush();clip=new Audio(CLIPS[x.w]);await clip.play();return}catch{}
 const n=sayN+1,ok=await say(`${x.w}. ${x.s.replace('___',x.w)} ${x.w}.`);if(!ok&&n===sayN)flash(x.w)}
let ac;function tone(fs,type='triangle',v=.1,len=.18,gap=.08){try{ac??=new AudioContext;fs.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*gap;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+len)})}catch{}}
/* rude and silly noises, made from scratch */
function noise(len){const b=ac.createBuffer(1,ac.sampleRate*len|0,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=ac.createBufferSource();s.buffer=b;return s}
function toot(len=.6){try{ac??=new AudioContext;const t=ac.currentTime,o=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain(),am=ac.createGain(),p=85+Math.random()*55;len*=.85+Math.random()*.4;
 o.type='sawtooth';o.frequency.setValueAtTime(p*1.25,t);o.frequency.linearRampToValueAtTime(p,t+len*.3);o.frequency.linearRampToValueAtTime(p*.8,t+len*.75);o.frequency.exponentialRampToValueAtTime(p*1.7,t+len);
 l.type='square';l.frequency.setValueAtTime(34,t);l.frequency.linearRampToValueAtTime(17,t+len);lg.gain.value=.45;am.gain.value=.55;l.connect(lg).connect(am.gain);f.type='lowpass';f.frequency.value=620;f.Q.value=5;
 g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.42,t+.03);g.gain.setValueAtTime(.42,t+len*.8);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(f).connect(am).connect(g).connect(ac.destination);
 const n=noise(len),nf=ac.createBiquadFilter(),ng=ac.createGain();nf.type='bandpass';nf.frequency.value=420;ng.gain.value=.1;n.connect(nf).connect(ng).connect(am);for(const x of[o,l,n]){x.start(t);x.stop(t+len)}}catch{}}
function hiss(len,freq,v){try{ac??=new AudioContext;const t=ac.currentTime,n=noise(len),f=ac.createBiquadFilter(),g=ac.createGain();f.type='bandpass';f.frequency.value=freq;f.Q.value=.7;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+len);n.connect(f).connect(g).connect(ac.destination);n.start(t)}catch{}}
const SFX={toot,sneeze:()=>hiss(.4,1900,.5),thud:()=>{tone([70],'sine',.4,.2);hiss(.18,240,.3)},wobble:()=>tone([420,360,440,340,420,320,380,280],'sine',.09,.2,.13),eat:n=>tone([420+n*60]),yes:()=>tone([523,659,784,1047]),no:()=>tone([190,140],'square',.05),win:()=>tone([523,659,784,659,784,1047,1319],'triangle',.12,.3,.11),pop:()=>tone([700],'sine',.08,.08)};
let flT;function flash(t,small){$('flash').innerHTML=`<b class="${small?'sm':''}">${esc(t)}</b>`;clearTimeout(flT);flT=setTimeout(()=>$('flash').innerHTML='',small?1500:2200)}
function confetti(n=36){$('fx').innerHTML=Array.from({length:n},(_,i)=>`<i style="left:${Math.random()*100}vw;top:${-5-Math.random()*20}vh;--dx:${(Math.random()*200-100)|0}px;animation-delay:${Math.random()*.4}s;background:${['#ff4f7b','#ffd23f','#2fb6e8','#8fd62e','#fff'][i%5]}"></i>`).join('');setTimeout(()=>$('fx').innerHTML='',2400)}

/* screens */
const V={};let at=['home'],keyFn=null,act={},stops=[];
const later=(f,ms)=>{const t=setTimeout(f,ms);stops.push(()=>clearTimeout(t));return t};
function go(v,...a){stops.forEach(f=>f());stops=[];keyFn=null;act={};hush();$('flash').innerHTML='';at=[v,...a];V[v](...a);scrollTo(0,0)}
const world=w=>{const s=document.documentElement.style,W=WORLDS[w];s.setProperty('--sky',W.sky);s.setProperty('--mid',W.mid);s.setProperty('--deep',W.deep);s.setProperty('--dark',W.ink)};
const show=h=>$('app').innerHTML=h;
const bar=(title,back='home',right='<span style="width:64px"></span>')=>`<div class="bar"><div class="in"><button data-go="${back}">Back</button><b>${esc(title)}</b>${right}</div></div>`;
/* keys act the moment a finger lands, not when it lifts */
document.addEventListener('pointerdown',e=>{const b=e.target.closest?.('button[data-k]');if(b&&!b.disabled&&e.button===0){e.preventDefault();keyFn?.(b.dataset.k)}});
for(const n of['pointerup','touchend'])document.addEventListener(n,()=>{if(ac?.state==='suspended')ac.resume()});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;
 if(b.dataset.go){const [v,...a]=b.dataset.go.split(' ');go(v,...a.map(x=>/^\d+$/.test(x)?+x:x))}
 else if(b.dataset.k!=null){if(!e.detail)keyFn?.(b.dataset.k)}
 else if(b.id==='play')playNext();
 else if(b.dataset.do){const [f,...a]=b.dataset.do.split(' ');act[f]?.(...a)}});
document.addEventListener('keydown',e=>{if(!keyFn||e.ctrlKey||e.metaKey||e.altKey||e.target.tagName==='INPUT')return;const k=e.key;
 if(k==='Enter'||k===' '){if(e.target.tagName==='BUTTON')return;e.preventDefault();keyFn('Enter')}
 else if(/^Arrow/.test(k)||k==='Backspace'){e.preventDefault();keyFn(k)}
 else if(/^[a-z'’]$/i.test(k))keyFn(k==='’'?"'":k.toLowerCase())});
/* letters only: answers check themselves */
const kb=ap=>`<div class="kb">${[...'qwertyuiopasdfghjklzxcvbnm'].map(c=>`<button data-k="${c}" ${c==='a'?`style="grid-column:${ap?1:2}/span 2"`:c==='z'?'style="grid-column:4/span 2"':''}>${c}</button>`).join('').replace('<button data-k="z"',(ap?`<button data-k="'">'</button>`:'')+'<button data-k="z"')}<button data-k="Backspace" class="rub" aria-label="Rub out"><svg viewBox="0 0 30 24" width="30"><path d="M10 3h17v18H10L2 12z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M14 8l8 8M22 8l-8 8" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg></button></div>`;
const hotWord=x=>x.c.map(c=>c.hot?`<mark${LEVELS[x.l].heart?' class="h"':''}>${esc(c.t)}</mark>`:esc(c.t)).join('');
const gapText=x=>esc(x.s).replace('___','<b aria-label="gap">_____</b>');
const sentBox=x=>`<p class="sent" id="sent">${gapText(x)}</p>`;
/* the speaker lives in the top corner of every spelling game */
const HEAR=`<button class="ear" data-do="hear" aria-label="Hear it again"><svg viewBox="0 0 30 30" width="32"><path d="M3 11h6l8-7v22l-8-7H3z" fill="currentColor"/><path d="M21 10q4 5 0 10M24.5 6q7 9 0 18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg></button>`;
const stars=n=>'★'.repeat(n)+`<span style="opacity:.28">${'★'.repeat(3-n)}</span>`;
