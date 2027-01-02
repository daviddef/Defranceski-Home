/* Your own school words: a grown-up types or pastes any word and says it out loud. They are asked like the teacher's words, for one child.
   S.mine[word] = {u: day added, c: [start, length] of the word in its recording}. The recordings stay on this device, in IndexedDB. */
const OWNOK=/^[a-z][a-z'-]{0,13}[a-z]$/i;
let mineOf,OWN=[];
function own(){if(mineOf===S.mine)return OWN;mineOf=S.mine;OWN.forEach(x=>{if(BY[x.w]===x)delete BY[x.w]});
 OWN=Object.keys(S.mine||{}).filter(w=>OWNOK.test(w)&&!Object.hasOwn(BY,w)).map(w=>{const x={w,own:1,s:'Your own word: ___.',c:[...w].map(t=>({t})),get l(){return nowLevel()}};setTeams(x);BY[w]=x;return x});return OWN}
const pool=()=>[...WORDS,...own()];
/* recordings, by word, shared by the children on this device */
const clipBox=(mode,f)=>new Promise((y,n)=>{const o=indexedDB.open('sssspellbound-voice',1);o.onupgradeneeded=()=>o.result.createObjectStore('clips');o.onerror=()=>n(o.error);
 o.onsuccess=()=>{const d=o.result,t=d.transaction('clips',mode),q=f(t.objectStore('clips'));t.oncomplete=()=>{d.close();y(q.result)};t.onerror=t.onabort=()=>{d.close();n(t.error)}}});
const clipKey=w=>w.toLowerCase(),clipGet=w=>clipBox('readonly',s=>s.get(clipKey(w))).then(b=>{if(!b)throw 0;return b.slice(0)}),clipPut=(w,b)=>clipBox('readwrite',s=>s.put(b,clipKey(w))),clipDrop=w=>clipBox('readwrite',s=>s.delete(clipKey(w))).catch(()=>{});
async function hearOwn(x){again=()=>hearOwn(x);const c=S.mine?.[x.w]?.c,n=sayN+1;if(c&&await speak('me:'+x.w,[c]))return;if(n!==sayN)return;if(!await say(`${x.w}. ${x.w}.`)&&n+1===sayN){flash(x.w);note('This word has no recording yet.')}}
/* the part of a recording that has a voice in it, with a little room on each side */
function voiced(b){const d=b.getChannelData(0),n=Math.round(b.sampleRate*.02),e=[];for(let i=0;i+n<=d.length;i+=n){let s=0;for(let j=i;j<i+n;j++)s+=d[j]*d[j];e.push(Math.sqrt(s/n))}
 const top=Math.max(0,...e),on=Math.max(.004,top*.08),a=e.findIndex(v=>v>on);if(top<.01||a<0)return null;let z=e.length-1;while(e[z]<=on)z--;if(z-a<6)return null;const s=Math.max(0,a*.02-.08);return[+s.toFixed(2),+(Math.min(b.duration,z*.02+.2)-s).toFixed(2)]}
let REC=null;
const recStop=()=>{if(REC){const r=REC;REC=null;r.stop()}};
/* say() gets short messages for the grown-up. True once a recording is kept. */
async function record(w,tell){quiet();if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){tell('This page can’t use the microphone. The word will use your device’s own voice.');return false}
 const mode=t=>{try{if(navigator.audioSession)navigator.audioSession.type=t}catch{}};mode('play-and-record');let st;try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){mode('playback');tell(e?.name==='NotAllowedError'?'The microphone is switched off for this page. The word will use your device’s own voice until you allow it.':'No microphone was found. The word will use your device’s own voice.');return false}
 const free=()=>{st.getTracks().forEach(t=>t.stop());mode('playback')};let buf;
 try{const m=new MediaRecorder(st),parts=[];m.ondataavailable=e=>e.data.size&&parts.push(e.data);const end=new Promise((y,n)=>{m.onstop=y;m.onerror=n});let t;
  REC={w,stop(){clearTimeout(t);if(m.state!=='inactive')m.stop()}};t=setTimeout(recStop,12000);m.start();tell('Listening. Say the word, use it in a sentence, then say it again. Tap Stop when you are done.');await end;buf=await new Blob(parts,{type:m.mimeType}).arrayBuffer()}
 catch{tell('That did not record. Please try again.');return false}finally{REC=null;free()}
 try{const b=await unpack(buf.slice(0)),c=voiced(b);if(!c){tell('I couldn’t hear anything. Hold the phone closer and try again.');return false}
  await clipPut(w,buf);banks.delete('me:'+w);files.delete('me:'+w);if(!S.mine?.[w])return false;S.mine={...S.mine,[w]:{...S.mine[w],c}};S.pu=Date.now();save();return true}
 catch{tell('This device could not keep the recording.');return false}}
function addOwn(l){const m={...S.mine};S.pri={...S.pri};for(const w of l){m[w]??={u:today()};S.pri[w]=today()}S.mine=m;S.pu=Date.now();save()}
function dropOwn(w){const m={...S.mine};delete m[w];S.pri={...S.pri};delete S.pri[w];S.mine=m;S.pu=Date.now();save();
 if(!players().some(p=>p.id!==who.cur&&peek(p.id).mine?.[w]))clipDrop(w)}
const MIC='<svg viewBox="0 0 24 24" width="22" aria-hidden="true"><path d="M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z" fill="currentColor"/><path d="M6 11v1a6 6 0 0 0 12 0v-1M12 18v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const ownCard=()=>{const l=Object.keys(S.mine||{}).filter(w=>own().some(x=>x.w===w));return `<section class="card mw" id="mw" ${l.length?'':'hidden'}><h2>Your own words</h2><p>Say each word in your own voice. Recordings stay on this device.</p><ul>${l.map(w=>{const on=S.pri[w]!=null,c=S.mine[w].c,r=REC?.w===w;return `<li><button class="ow" data-do="own ${w}" aria-pressed="${on}">${esc(w)}</button><button class="${r?'go':''}" data-do="rec ${w}">${r?'Stop':MIC+(c?'Again':'Record')}</button>${c&&!r?`<button data-do="play ${w}" aria-label="Hear ${esc(w)}">Hear it</button>`:''}<button data-do="lose ${w}" aria-label="Remove ${esc(w)}">${X}</button></li>`}).join('')}</ul><p id="mm" role="status"></p></section>`};
/* the buttons of that card, for the word picker */
const ownActs=done=>{const draw=m=>{const o=$('mw');if(!o)return;o.outerHTML=ownCard();if(m)$('mm').textContent=m;done()};stops.push(recStop);
 return{addw(...l){if(/\S\s+\S/.test($('pf').value.trim()))act.list();addOwn(l);draw(l.length>1?'Added. Now say each one.':'Added. Now say it.');$('pf').value='';$('pf').oninput();$('mw').scrollIntoView({block:'start'})},
  own(w){if(S.pri[w]!=null)delete S.pri[w];else S.pri[w]=today();S.pu=Date.now();save();draw()},play(w){hearOwn(BY[w])},lose(w){if(REC)recStop();hush();dropOwn(w);draw()},
  async rec(w){if(REC){recStop();return}let last='';const ok=await record(w,m=>{last=m;draw(m)});if(!$('mw'))return;draw(ok?'Saved.':last);if(ok)hearOwn(BY[w])}}};
