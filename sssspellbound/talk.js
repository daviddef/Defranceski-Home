/* Say it with Sssid: about three minutes of sound practice, one sound at a time. Hear it, copy it, join it, say it in a word, say a silly line.
   A grown-up judges, or the child does. No microphone and no score: nothing here touches words, coins, levels or the egg.
   Single sounds and part-words are real recordings (VOICE.snd). Without one, a grown-up says it first. */
/* a mouth seen from the front. ch and sh: round lips, teeth close. th: the tongue tip rests between the teeth. */
const mouth=k=>{const r=k==='sh'||k==='ch',lip=r?'M100 32C108 22 124 24 134 36C148 50 152 62 152 76C152 108 126 128 100 128S48 108 48 76C48 62 52 50 66 36C76 24 92 22 100 32Z':'M100 40C112 28 132 32 150 46C164 56 176 68 184 76C168 104 138 120 100 120S32 104 16 76C24 68 36 56 50 46C68 32 88 28 100 40Z';
 const hole=r?'<ellipse cx="100" cy="76" rx="29" ry="24"/>':'<path d="M36 76C56 60 80 56 100 60S144 60 164 76C146 94 124 101 100 101S54 94 36 76Z"/>';
 const row=(y,h,up)=>(r?[74,83,100,117,126]:[52,68,83,100,117,132,148]).map((x,i,l)=>{const w=i===l.length>>1?16:15;return `<rect x="${x-w/2}" y="${up?y:y+Math.abs(x-100)*(r?0:-.05)}" width="${w}" height="${h}" rx="4"/>`}).join('');
 const air=k==='ch'?'<path class="air pop" d="M158 50l16-12M166 76h20M158 102l16 12"/>':`<path class="air" d="${r?'M154 62c10-6 16 6 28 0M156 78c10-6 16 6 28 0M154 94c10-6 16 6 28 0':'M84 128c-6 8 6 12 0 20M100 130c-6 8 6 12 0 20M116 128c-6 8 6 12 0 20'}"/>`;
 return `<svg class="mou ${k}" viewBox="${r?'36 14 154 124':'0 14 200 138'}" role="img" aria-label="${r?'A mouth with round lips and the teeth close together':'A mouth with the tip of the tongue between the teeth'}"><defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c4606a"/><stop offset=".42" stop-color="#a8434f"/><stop offset=".6" stop-color="#d77a80"/><stop offset="1" stop-color="#b04d58"/></linearGradient><radialGradient id="tg" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#f59aa2"/><stop offset="1" stop-color="#cf5a69"/></radialGradient><clipPath id="mc">${hole}</clipPath></defs><g class="lips"><path d="${lip}" fill="url(#lg)"/><path d="${r?'M74 106c14 10 38 10 52 0':'M62 108c22 8 54 8 76 0'}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/><g fill="#3a0f18">${hole}</g><g clip-path="url(#mc)"><g fill="#fffaf0" stroke="#d9cdbb" stroke-width=".8">${row(r?52:56,r?21:20,1)}${row(r?79:88,r?22:18)}</g></g>${r?'':'<path class="ton" d="M70 80C74 72 126 72 130 80C132 96 120 107 100 107S68 96 70 80Z" fill="url(#tg)"/><path d="M100 82v14" stroke="#b9495a" stroke-width="2" stroke-linecap="round" opacity=".6"/>'}</g>${air}${k==='dh'?'<path class="buz" d="M14 28l8 8-8 8 8 8M186 28l-8 8 8 8-8 8" />':''}</svg>`};
const STEPS=['Listen','Copy','Join','Say the word','Silly line'],SAYT=k=>`${TALK[k].k}, as in ${TALK[k].as}`;
const lineOf=k=>TALK[k].line.replace(/\[(\w+)\]/g,`<span class="tm t-${k}">$1</span>`);
/* choose who listens, then a sound */
V.talk=(solo=0)=>{world(0);show(bar('Say it with Sssid','teams sh')+`<div class="in" style="padding-block:20px 40px;display:grid;gap:16px"><section class="card"><h2>Who is listening?</h2><div class="row" style="margin-top:12px" role="group">${['A grown-up','Just me'].map((t,j)=>`<button data-go="talk ${j}" aria-pressed="${+solo===j}" class="${+solo===j?'go':''}">${t}</button>`).join('')}</div><p style="margin:12px 0 0">${solo?'Hear it, say it, then decide if yours sounds the same.':'Sit together. The child says it, and you tap Got it or Nearly.'}</p></section>
 <section class="card"><h2>Pick a sound</h2><div class="pks">${Object.keys(TALK).map(k=>`<button data-go="sayit ${k} ${solo}"><span class="tm t-${k}">${TALK[k].k}</span><span>as in <b>${TALK[k].as}</b></span></button>`).join('')}</div></section><p class="pillow">This is sound practice, just for fun. It takes about three minutes and never changes a spelling score.</p></div>`)};
V.sayit=(k,solo)=>{const D=TALK[k],rec=n=>hasSnd(n),W2=w=>WORDS.find(x=>x.w===w),wc=w=>{const x=W2(w),id=LEVELS[x.l].id,c=VP()[id]?.w[w];return c?.length===4?[c[0],c[1],id+'w']:null};
 /* on their own a child needs something to copy, so steps without a recording are left out */
 const set=[[...shuf(D.pairs),...shuf(D.pairs)].slice(0,6),Array(5).fill(0),[...D.join,...D.join],D.words,[0,0,0]],can=[1,rec(k),D.join.every(j=>rec(j[2])),1,1],steps=[0,1,2,3,4].filter(s=>can[s]||!solo);
 let p=0,n=0,near=0,left=0,back=0,hard=null,want=null,busy=true,said=false;const R=()=>(S.sp??={})[k]??={n:0,t:0,near:{}};
 world(0);show(bar(`<span id="cnt"></span>`,'talk '+solo,HEAR.replace(/<button class="clk"[\s\S]*?<\/button>/,''),1)+`<div class="game talk scn">${place(0)}<div class="in"><div class="host" id="host"></div><div class="card tk" id="tk"></div><div class="row mid tb" id="tb"></div></div></div>`);SS.mount($('host'));
 const st=()=>steps[p],item=()=>set[st()][n%set[st()].length];
 const head=()=>$('cnt').innerHTML=`<span class="dots" role="img" aria-label="Step ${p+1} of ${steps.length}">${steps.map((_,j)=>`<i class="${j<p?'a':''} ${j===p?'on':''}"></i>`).join('')}</span>`;
 const lit=()=>document.querySelectorAll('#tk .tm');
 /* play what this step asks for. A missing recording is asked of the grown-up. */
 const play=async()=>{again=play;const s=st(),i=item();if(s===0)return speak('x',[wc(want)]);
  if(s===1){if(rec(k)&&await speak('sounds',[sndClip(k)]))glow(lit(),VOICE.snd[k][1]);else glow(lit());return}
  if(s===2){const j=i[2];$('tk').querySelector('.jn')?.getAnimations?.({subtree:true}).forEach(a=>{a.cancel();a.play()});if(rec(j))await speak('sounds',[sndClip(j)]);return}
  if(s===3){glow(lit(),1.2);return hear(W2(i),1)}const c=VP().lines?.l[k];if(!c||!await speak('lines',[c]))say(D.line.replace(/[[\]]/g,''),.80)};
 const first=t=>solo?'':`<p class="ask">Grown-up, say it first: <b>${t}</b></p>`;
 const talkB=()=>{$('tb').innerHTML=!solo?'<button class="huge" data-do="no">Nearly</button><button class="go huge" data-do="yes">Got it</button>':said?'<button class="huge" data-do="no">Try again</button><button class="go huge" data-do="yes">Same</button>':'<button class="go huge" data-do="said">I said it</button>'};
 const draw=()=>{busy=false;said=false;head();const s=st(),i=item(),h=t=>`<h2>${t}</h2>`;document.querySelector('.talk').dataset.s=s;
  if(s===0){want=i[Math.random()*2|0];$('tk').innerHTML=h('Which word did you hear?');$('tb').innerHTML=shuf([...i]).map(w=>`<button class="huge wd" data-do="pick ${w}">${bigText(W2(w))}</button>`).join('');play();return}
  if(s===1)$('tk').innerHTML=h('Copy the sound')+`<div class="cp">${mouth(k)}<div><span class="tm t-${k} hold">${D.hold}</span><p>${D.cue}</p></div></div>${rec(k)?'':first(D.hold)}`;
  if(s===2)$('tk').innerHTML=h('Slide it together')+`<p class="jn"><span class="${i[0]===D.k||i[0].endsWith(D.k)?`tm t-${k}`:'pt'} l">${i[0]}</span><span class="${i[0]===D.k?'pt':`tm t-${k}`} r">${i[1]}</span></p><p>${i[4]?`Like ${i[4]} <b>${i[3]}</b>.`:`Like <b>${i[3]}</b>.`}</p>${rec(i[2])?'':first(i[4]?`${i[4]} ${i[3]}`:i[3])}`;
  if(s===3)$('tk').innerHTML=h('Say the word')+`<p class="jn">${bigText(W2(i))}</p>`;
  if(s===4)$('tk').innerHTML=h(['Say it with Sssid','Now say it slowly','Now say it fast!'][n%3])+`<p class="sly">${lineOf(k)}</p>`;
  talkB();play()};
 const bigText=x=>{let o='',i=0;for(const t of x.t){o+=esc(x.w.slice(i,t.i))+`<span class="tm t-${t.c}">${esc(x.w.slice(t.i,t.i+t.n))}</span>`;i=t.i+t.n}return o+esc(x.w.slice(i))};
 const total=()=>left||(st()===0&&back?3:set[st()].length);
 const step=d=>{p+=d;n=0;near=0;if(p>=steps.length)return end();draw()};
 /* he cheers for having a go, never for how good it was */
 const next=()=>{busy=true;n++;if(near>1){hard??=st();if(p>0&&!back){back=1;$('tb').innerHTML='';$('tk').innerHTML='<h2>Let’s warm up again first</h2>';p--;n=0;near=0;left=3;later(draw,1500);return}return end()}
  if(n>=total()){left=0;SS.do(any(['dance','twirl','hula','bow']));SFX.gold();$('tb').innerHTML='';later(()=>step(1),1900);return}later(draw,650)};
 const ok=y=>{if(busy)return;SFX.pop();SS.do(any(['proud','stare','bow','peer']));if(!y){near++;if(!solo){const q=R();q.near[st()]=(q.near[st()]||0)+1;q.t=today();save()}}next()};
 act={hear:()=>{if(!busy)play()},yes:()=>ok(1),no:()=>ok(0),said(){said=true;talkB();play()},
  pick(w){if(busy)return;const b=[...$('tb').children].find(q=>q.dataset.do==='pick '+w);if(w===want){busy=true;b.classList.add('ok');SFX.yes();later(next,700);return}
   b.classList.add('off');b.disabled=true;SFX.tick();$('tk').innerHTML=`<h2>That one is ${esc(w)}. Hear them both.</h2><p>Tap the other word.</p>`;again=play;speak('x',[wc(w),wc(want)],.6)}};
 const end=()=>{const q=R();q.n++;q.t=today();save();hush();SFX.win();confetti(40);head();$('tk').innerHTML=`<h2>${near>1?'That was a great try!':'You said it all!'}</h2><p>${near>1?`Some sounds take a while to grow. Come back to <b>${SAYT(k)}</b> another day.`:`You practised <b>${SAYT(k)}</b>.`}</p>`;$('tb').innerHTML=`<button data-go="talk ${solo}">Another sound</button><button class="go huge" data-go="home">Done</button>`;act={hear(){}};SS.do('dance')};
 TK={want:()=>want,step:()=>st(),busy:()=>busy,n:()=>n};draw()};
let TK=null;
/* in the report: which sounds were practised and where the grown-up tapped Nearly. No score and no ages. */
const talkCard=()=>{const l=Object.keys(TALK).filter(k=>S.sp?.[k]);return l.length?`<section class="card"><h2>Sounds practised</h2><p style="margin-top:8px">From Say it with Sssid. This is practice for fun, not a speech check.</p>${l.map(k=>{const q=S.sp[k],m=Object.entries(q.near||{});return `<div class="wk"><h3><span class="tm t-${k}">${TALK[k].k}</span> as in ${TALK[k].as}</h3><p>${q.n} round${q.n===1?'':'s'}, last on ${dayName(q.t,{weekday:'long',day:'numeric',month:'long'})}. ${m.length?`You tapped Nearly at: ${m.map(([s,c])=>`<b>${STEPS[s]}</b> (${c})`).join(', ')}.`:''}</p></div>`}).join('')}</section>`:''};
