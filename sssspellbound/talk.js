/* Say it with Sssid: about three minutes of sound practice, one sound at a time. Hear it, copy it, join it, say it in a word, say a silly line.
   A grown-up judges, or the child does. No microphone and no score: nothing here touches words, coins, levels or the egg.
   Single sounds and part-words are real recordings (VOICE.snd). Without one, a grown-up says it first.
   Words come from SPEECH in speech.js, not from the spelling book.
   Memory match is three identical pairs, one sound and one place. The child says each card. A pair is a memory result, not a speech score.
   Sssid's hidden board is a grown-up barrier game. The grown-up speaks and listens. The game never plays a computer voice for a word the child copies. */
/* a mouth seen from the front. ch and sh: round lips, teeth close. th: the tongue tip rests between the teeth.
   These pictures and the tips beside them have not been checked by a speech pathologist. */
const mouth=k=>{const r=k==='sh'||k==='ch',lip=r?'M100 32C108 22 124 24 134 36C148 50 152 62 152 76C152 108 126 128 100 128S48 108 48 76C48 62 52 50 66 36C76 24 92 22 100 32Z':'M100 40C112 28 132 32 150 46C164 56 176 68 184 76C168 104 138 120 100 120S32 104 16 76C24 68 36 56 50 46C68 32 88 28 100 40Z';
 const hole=r?'<ellipse cx="100" cy="76" rx="29" ry="24"/>':'<path d="M36 76C56 60 80 56 100 60S144 60 164 76C146 94 124 101 100 101S54 94 36 76Z"/>';
 const row=(y,h,up)=>(r?[74,83,100,117,126]:[52,68,83,100,117,132,148]).map((x,i,l)=>{const w=i===l.length>>1?16:15;return `<rect x="${x-w/2}" y="${up?y:y+Math.abs(x-100)*(r?0:-.05)}" width="${w}" height="${h}" rx="4"/>`}).join('');
 const air=k==='ch'?'<path class="air pop" d="M158 50l16-12M166 76h20M158 102l16 12"/>':`<path class="air" d="${r?'M154 62c10-6 16 6 28 0M156 78c10-6 16 6 28 0M154 94c10-6 16 6 28 0':'M84 128c-6 8 6 12 0 20M100 130c-6 8 6 12 0 20M116 128c-6 8 6 12 0 20'}"/>`;
 return `<svg class="mou ${k}" viewBox="${r?'36 14 154 124':'0 14 200 138'}" role="img" aria-label="${r?'A mouth with round lips and the teeth close together':'A mouth with the tip of the tongue between the teeth'}"><defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c4606a"/><stop offset=".42" stop-color="#a8434f"/><stop offset=".6" stop-color="#d77a80"/><stop offset="1" stop-color="#b04d58"/></linearGradient><radialGradient id="tg" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#f59aa2"/><stop offset="1" stop-color="#cf5a69"/></radialGradient><clipPath id="mc">${hole}</clipPath></defs><g class="lips"><path d="${lip}" fill="url(#lg)"/><path d="${r?'M74 106c14 10 38 10 52 0':'M62 108c22 8 54 8 76 0'}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/><g fill="#3a0f18">${hole}</g><g clip-path="url(#mc)"><g fill="#fffaf0" stroke="#d9cdbb" stroke-width=".8">${row(r?52:56,r?21:20,1)}${row(r?79:88,r?22:18)}</g></g>${r?'':'<path class="ton" d="M70 80C74 72 126 72 130 80C132 96 120 107 100 107S68 96 70 80Z" fill="url(#tg)"/><path d="M100 82v14" stroke="#b9495a" stroke-width="2" stroke-linecap="round" opacity=".6"/>'}</g>${air}${k==='dh'?'<path class="buz" d="M14 28l8 8-8 8 8 8M186 28l-8 8 8 8-8 8" />':''}</svg>`};
const STEPS=['Listen','Copy','Join','Say the word','Silly line'],SAYT=k=>`${SPEECH[k].k}, as in ${SPEECH[k].as}`;
const lineOf=k=>SPEECH[k].line.replace(/\[(\w+)\]/g,`<span class="tm t-${k}">$1</span>`);
const spellClip=w=>{const x=BY[w];if(!x)return null;const id=LEVELS[x.l].id,c=VP()[id]?.w[w];return c?.length===4?[c[0],c[1],id+'w']:null};
const wordCard=w=>`<span class="spk">${speechPic(w)}<b>${esc(w)}</b></span>`;
const unchecked='These mouth tips have not been checked by a speech pathologist.';
/* choose who listens, then a sound */
V.talk=(solo=0)=>{world(0);show(bar('Say it with Sssid','book')+`<div class="in" style="padding-block:20px 40px;display:grid;gap:16px"><section class="card"><h2>Who is listening?</h2><div class="row" style="margin-top:12px" role="group">${['A grown-up','Just me'].map((t,j)=>`<button data-go="talk ${j}" aria-pressed="${+solo===j}" class="${+solo===j?'go':''}">${t}</button>`).join('')}</div><p style="margin:12px 0 0">${solo?'Hear it, say it, then decide if yours sounds the same. A grown-up is the better listener.':'Sit together. The child says it, and you tap Got it or Nearly.'}</p></section>
 <section class="card"><h2>Pick a sound</h2><div class="pks">${Object.keys(SPEECH).map(k=>`<button data-go="pick ${k} ${solo}"><span class="tm t-${k}">${SPEECH[k].k}</span><span>as in <b>${SPEECH[k].as}</b></span></button>`).join('')}</div></section>
 ${solo?'':`<section class="card"><h2>Sssid’s hidden board</h2><p>A grown-up game. One of you says where a picture goes, and the other listens. Then you swap.</p><div class="pks">${Object.keys(SPEECH).map(k=>`<button data-go="hide ${k}"><span class="tm t-${k}">${SPEECH[k].k}</span><span>hidden board</span></button>`).join('')}</div></section>`}
 <p class="pillow">This is sound practice, just for fun. It never changes a spelling score. ${unchecked}</p></div>`)};
/* after who is listening and which sound: the usual round, or memory match */
V.pick=(k,solo=0)=>{const D=SPEECH[k];if(!D)return go('talk',solo);solo=+solo||0;world(0);
 show(bar(SAYT(k),'talk '+solo)+`<div class="in" style="padding-block:20px 40px;display:grid;gap:16px"><section class="card"><h2>What shall we play?</h2><p style="margin-top:10px">${solo?'A grown-up is the better listener.':'Sit together. The child says it, and you tap Got it or Nearly.'}</p><div class="row" style="margin-top:14px"><button class="go huge" data-go="sayit ${k} ${solo}">Say it with Sssid</button><button class="huge" data-go="memory ${k} ${solo}">Memory match</button></div><p style="margin:12px 0 0">Memory match uses three pairs of the same picture. Say each card. Finding a pair is not a speech score.</p></section>
 <p class="pillow">This is sound practice, just for fun. It never changes a spelling score. ${unchecked}</p></div>`)};
V.sayit=(k,solo)=>{const D=SPEECH[k];if(!D)return go('talk',solo);const rec=n=>hasSnd(n);
 const sayList=['start','middle','end'].flatMap(p=>D.words[p].map(w=>({w,p})));
 /* on their own a child needs something to copy, so steps without a recording are left out */
 const listen=D.pairs.filter(p=>spellClip(p[0])||spellClip(p[1])||!solo);
 const set=[listen.length?[...shuf(listen),...shuf(listen)].slice(0,6):[],Array(5).fill(0),[...D.join,...D.join],sayList,[0,0,0]];
 const can=[listen.length||!solo,rec(k),D.join.every(j=>rec(j[2])),1,1],steps=[0,1,2,3,4].filter(s=>can[s]||!solo);
 let p=0,n=0,near=0,left=0,back=0,want=null,busy=true,said=false;const R=()=>(S.sp??={})[k]??={n:0,t:0,near:{}};
 world(0);show(bar(`<span id="cnt"></span>`,'talk '+solo,HEAR.replace(/<button class="clk"[\s\S]*?<\/button>/,''),1)+`<div class="game talk scn">${place(0)}<div class="in"><div class="host" id="host"></div><div class="card tk" id="tk"></div><div class="row mid tb" id="tb"></div></div></div>`);SS.mount($('host'));
 const st=()=>steps[p],item=()=>set[st()][n%set[st()].length];
 const head=()=>$('cnt').innerHTML=`<span class="dots" role="img" aria-label="Step ${p+1} of ${steps.length}">${steps.map((_,j)=>`<i class="${j<p?'a':''} ${j===p?'on':''}"></i>`).join('')}</span>`;
 const lit=()=>document.querySelectorAll('#tk .tm');
 /* Listen may use a spelling-word recording when that word already has one. Copy steps never use a computer voice. */
 const play=async()=>{again=play;const s=st(),i=item();
  if(s===0){const c=spellClip(want);if(c&&await speak('x',[c]))return;return}
  if(s===1){if(rec(k)&&await speak('sounds',[sndClip(k)]))glow(lit(),VOICE.snd[k][1]);else glow(lit());return}
  if(s===2){const j=i[2];$('tk').querySelector('.jn')?.getAnimations?.({subtree:true}).forEach(a=>{a.cancel();a.play()});if(rec(j))await speak('sounds',[sndClip(j)]);return}
  glow(lit(),1.2)};
 const first=t=>solo?'':`<p class="ask">Grown-up, say it first: <b>${esc(t)}</b></p>`;
 const talkB=()=>{$('tb').innerHTML=!solo?'<button class="huge" data-do="no">Nearly</button><button class="go huge" data-do="yes">Got it</button>':said?'<button class="huge" data-do="no">Try again</button><button class="go huge" data-do="yes">Same</button>':'<button class="go huge" data-do="said">I said it</button>'};
 const draw=()=>{busy=false;said=false;head();const s=st(),i=item(),h=t=>`<h2>${t}</h2>`;document.querySelector('.talk').dataset.s=s;
  if(s===0){want=i[Math.random()*2|0];const heard=!!spellClip(want);$('tk').innerHTML=h('Which word did you hear?')+(heard?'':first(want)||'<p class="ask">Ask a grown-up to say one word.</p>');$('tb').innerHTML=shuf([...i]).map(w=>`<button class="huge wd" data-do="pick ${w}">${wordCard(w)}</button>`).join('');play();return}
  if(s===1)$('tk').innerHTML=h('Copy the sound')+`<div class="cp">${mouth(k)}<div><span class="tm t-${k} hold">${D.hold}</span><p>${D.cue}</p><p class="fine">${unchecked}</p></div></div>${rec(k)?'':first(D.hold)}`;
  if(s===2)$('tk').innerHTML=h('Slide it together')+`<p class="jn"><span class="${i[0]===D.k||i[0].endsWith(D.k)?`tm t-${k}`:'pt'} l">${i[0]}</span><span class="${i[0]===D.k?'pt':`tm t-${k}`} r">${i[1]}</span></p><p>${i[4]?`Like ${i[4]} <b>${i[3]}</b>.`:`Like <b>${i[3]}</b>.`}</p>${rec(i[2])?'':first(i[4]?`${i[4]} ${i[3]}`:i[3])}`;
  if(s===3)$('tk').innerHTML=h('Say the word')+`<p class="fine">${D.k} ${PLACE[i.p]}</p><div class="spk big">${speechPic(i.w)}<b>${esc(i.w)}</b></div>${first(i.w)}`;
  if(s===4)$('tk').innerHTML=h(['Say it with Sssid','Now say it slowly','Now say it at a talking pace'][n%3])+`<p class="sly">${lineOf(k)}</p>${first(D.line.replace(/[\[\]]/g,''))}`;
  if(s)talkB();if(s)play()};
 const total=()=>left||(st()===0&&back?3:set[st()].length);
 const step=d=>{p+=d;n=0;near=0;if(p>=steps.length)return end();draw()};
 /* he cheers for having a go, never for how good it was */
 const next=()=>{busy=true;n++;if(near>1){if(p>0&&!back){back=1;$('tb').innerHTML='';$('tk').innerHTML='<h2>Let’s warm up again first</h2>';p--;n=0;near=0;left=3;later(draw,1500);return}return end()}
  if(n>=total()){left=0;SS.do(any(['dance','twirl','hula','bow']));SFX.gold();$('tb').innerHTML='';later(()=>step(1),1900);return}later(draw,650)};
 const ok=y=>{if(busy)return;SFX.pop();SS.do(any(['proud','stare','bow','peer']));if(!y){near++;if(!solo){const q=R();q.near[st()]=(q.near[st()]||0)+1;q.t=today();q.grown=1;save()}}next()};
 act={hear:()=>{if(!busy)play()},yes:()=>ok(1),no:()=>ok(0),said(){said=true;talkB()},
  pick(w){if(busy)return;const b=[...$('tb').children].find(q=>q.dataset.do==='pick '+w);if(w===want){busy=true;b.classList.add('ok');SFX.yes();later(next,700);return}
   b.classList.add('off');b.disabled=true;SFX.tick();$('tk').innerHTML=`<h2>That one is ${esc(w)}. Hear them both.</h2><p>Tap the other word.</p>`;again=play;const a=spellClip(w),c=spellClip(want);if(a&&c)speak('x',[a,c],.6)}};
 const end=()=>{const q=R();q.n++;q.t=today();q.grown=solo?0:1;q.place='words';save();hush();SFX.win();confetti(40);head();$('tk').innerHTML=`<h2>${near>1?'That was a great try!':'You said it all!'}</h2><p>${near>1?`Some sounds take a while to grow. Come back to <b>${SAYT(k)}</b> another day.`:`You practised <b>${SAYT(k)}</b>.`}</p><p class="fine">This is practice for fun, not a speech check.</p>`;$('tb').innerHTML=`<button data-go="talk ${solo}">Another sound</button><button class="go huge" data-go="home">Done</button>`;act={hear(){}};SS.do('dance')};
 TK={want:()=>want,step:()=>st(),busy:()=>busy,n:()=>n};draw()};
let TK=null;
/* Memory match: six large cards, three identical pairs, one sound and one place.
   The child says each card. A grown-up says the word first when no human recording exists. No computer voice, no speech score. */
V.memory=(k,solo=0)=>{const D=SPEECH[k],M=D?.mem;if(!M?.w?.length)return go('talk',solo);solo=+solo||0;
 const words=M.w.filter(w=>PIC[w]&&speechPlace(k,w)===M.p);if(words.length<3)return go('pick',k,solo);
 const cards=shuf(words.flatMap(w=>[w,w])).map(w=>({w,up:0,got:0}));
 let first=null,now=null,wait=0,busy=0,said=0,pairs=0;
 const R=()=>(S.sp??={})[k]??={n:0,t:0,near:{}};
 /* a copied speech word is never modelled by the spelling voice. A human word recording would play here when one exists. */
 const humanWord=w=>hasSnd(w);
 world(0);show(bar('Memory match','talk '+solo)+`<div class="game talk mem scn">${place(0)}<div class="in"><div class="host" id="host"></div><div class="card tk" id="tk"></div><div class="row mid tb" id="tb"></div></div></div>`);SS.mount($('host'));
 const face=(c,i)=>{const open=c.up||c.got;return `<button class="mc ${open?'up':''} ${c.got?'got':''}" data-do="flip ${i}" aria-label="${open?esc(c.w):`Card ${i+1}, face down`}">${open?`${speechPic(c.w)}<b>${esc(c.w)}</b>`:'<span>S</span>'}</button>`};
 const model=w=>solo?(humanWord(w)?'':`<p class="ask">If you need to hear <b>${esc(w)}</b> first, ask a grown-up to say it.</p>`):(humanWord(w)?'':`<p class="ask">Grown-up, say it first: <b>${esc(w)}</b></p>`);
 const talkB=()=>{if(!wait){$('tb').innerHTML='';return}if(!solo){$('tb').innerHTML='<button class="huge" data-do="no">Nearly</button><button class="go huge" data-do="yes">Got it</button>';return}$('tb').innerHTML=said?'':'<button class="go huge" data-do="said">I said it</button>'};
 const draw=()=>{const w=now!=null?cards[now].w:'';
  $('tk').innerHTML=`<h2>${pairs===3?'You found the pairs':wait?'Say the word':first==null?'Turn a card':'Turn another card'}</h2>
   <p class="fine">${D.k} ${PLACE[M.p]}. Same picture twice. ${solo?'A grown-up is the better listener.':''}</p>
   <div class="mcs">${cards.map(face).join('')}</div>
   ${wait?`<div class="spk big">${speechPic(w)}<b>${esc(w)}</b></div>${model(w)}`:''}
   <p class="fine">This is practice for fun, not a speech check.</p>`;
  talkB()};
 const hearModel=async w=>{if(!humanWord(w))return;await speak('sounds',[sndClip(w)])};
 const afterSay=()=>{wait=0;said=0;const i=now;now=null;
  if(first==null){first=i;draw();return}
  const a=cards[first],b=cards[i];
  if(a.w===b.w){a.got=b.got=1;pairs++;first=null;SFX.yes();SS.do(any(['proud','dance','bow','twirl']));
   if(pairs===3)return end();draw();return}
  busy=1;draw();later(()=>{a.up=b.up=0;first=null;busy=0;draw()},1100)};
 const end=()=>{const q=R();q.mem=(q.mem||0)+1;q.t=today();q.grown=solo?0:1;save();hush();SFX.win();confetti(28);
  $('tk').innerHTML=`<h2>You found the three pairs</h2><p>You practised saying <b>${SAYT(k)}</b> words. Finding the pairs is remembering, not a speech score.</p><p class="fine">This is practice for fun, not a speech check.</p>`;
  $('tb').innerHTML=`<button data-go="memory ${k} ${solo}">Play again</button><button data-go="talk ${solo}">Another sound</button><button class="go huge" data-go="home">Done</button>`;
  act={};SS.do('dance')};
 act={flip(i){i=+i;if(busy||wait||cards[i].up||cards[i].got)return;SFX.pop();cards[i].up=1;now=i;wait=1;said=0;draw();hearModel(cards[i].w)},
  said(){if(!wait||!solo)return;said=1;afterSay()},
  yes(){if(!wait||solo)return;SFX.pop();SS.do(any(['proud','stare','bow','peer']));afterSay()},
  no(){if(!wait||solo)return;SFX.pop();SS.do('peer');afterSay()}};
 draw()};
/* Sssid's hidden board: two boards, a curtain, and a grown-up. No microphone, no score, no computer voice. */
V.hide=k=>{const D=SPEECH[k];if(!D)return go('talk');
 const pics=D.board,spots=['on','under'];
 let turn=0,phase='ready',pick='',spot='',wantW='',wantS='',grown={},child={},hold='';
 const R=()=>(S.sp??={})[k]??={n:0,t:0,near:{}};
 const same=()=>pics.every(w=>(grown[w]||'')===(child[w]||''))&&pics.some(w=>child[w]);
 world(0);show(bar('Sssid’s hidden board','talk')+`<div class="game talk hide scn">${place(0)}<div class="in"><div class="host" id="host"></div><div class="card tk" id="tk"></div><div class="row mid tb" id="tb"></div></div></div>`);SS.mount($('host'));
 const board=(who,map,open)=>`<div class="hb ${open?'':'shut'}"><h3>${who}</h3><div class="spots">${spots.map(s=>`<button class="spot" data-do="put ${s}" ${open&&pick?'':'disabled'}>${s} the rock</button>`).join('')}</div><div class="hp">${pics.map(w=>`<button class="hpw ${pick===w?'on':''}" data-do="take ${w}" ${open?'':'disabled'}>${speechPic(w)}<span>${esc(w)}</span>${map[w]?`<i>${map[w]}</i>`:''}</button>`).join('')}</div></div>`;
 const draw=()=>{const tk=$('tk'),tb=$('tb');
  if(phase==='ready'){tk.innerHTML=`<h2>Sssid’s hidden board</h2><p>Sit together. A curtain hides one board. First you say where a picture goes, and the child listens. Then the child tells you.</p><p class="fine">This is talking and listening practice, not a speech check. There is no microphone and no score.</p>`;tb.innerHTML=`<button class="go huge" data-do="start">Start</button>`;return}
  if(phase==='peek'){tk.innerHTML=`<h2>Grown-up, look first</h2><p>Child, look at Sssid for a moment.</p><div class="spk big">${speechPic(wantW)}<b>${esc(wantW)}</b></div><p>Say: <b>Put the ${esc(wantW)} ${wantS} the rock.</b></p>`;tb.innerHTML=`<button class="go huge" data-do="said">I said it</button>`;return}
  if(phase==='listen'){tk.innerHTML=`<h2>Listen, then put the picture</h2><p>Tap a picture, then tap on the rock or under the rock.</p>${board('Your board',child,1)}<div class="curtain">Sssid’s board is hidden</div>`;tb.innerHTML=`<button class="go huge" data-do="check" ${Object.keys(child).length?'':'disabled'}>Lift the curtain</button>`;return}
  if(phase==='compare'){const ok=same();tk.innerHTML=`<h2>${ok?'The boards match':'The boards are different'}</h2><p>${ok?'You listened carefully, and the talking was clear enough to follow.':'Have another turn. The speaker can say it again.'}</p>${board('Your board',child,0)}${board('Sssid’s board',grown,0)}`;tb.innerHTML=`<button class="go huge" data-do="next">${turn>=5?'Finish':'Next turn'}</button>`;SS.do(ok?'dance':'peer');return}
  if(phase==='childsay'){tk.innerHTML=`<h2>Your turn to talk</h2><p>Put a picture on your board, then tell the grown-up where it goes.</p>${board('Your board',child,1)}<div class="curtain">Grown-up, look away until the child has spoken</div>`;tb.innerHTML=`<button class="go huge" data-do="spoke" ${Object.keys(child).length?'':'disabled'}>I told the grown-up</button>`;return}
  if(phase==='hear'){tk.innerHTML=`<h2>Grown-up, place what you heard</h2><p>If you are not sure, ask the child to say it again.</p>${board('Sssid’s board',grown,1)}`;tb.innerHTML=`<button class="huge" data-do="again">Say it again</button><button class="go huge" data-do="check" ${Object.keys(grown).length?'':'disabled'}>Lift the curtain</button>`;return}
  tk.innerHTML=`<h2>You talked and listened</h2><p>That was hidden-board practice for <b>${SAYT(k)}</b>. It is not a speech check, and it does not change the spelling score.</p>`;tb.innerHTML=`<button data-go="talk">Say it with Sssid</button><button class="go huge" data-go="home">Done</button>`;SS.do('dance')};
 const placeNow=(map)=>{if(!pick||!spot)return;for(const w of pics)if(map[w]===spot)delete map[w];map[pick]=spot;pick='';spot=''};
 act={start(){turn=0;grown={};child={};wantW=pics[turn%pics.length];wantS=spots[turn%2];phase='peek';draw()},
  said(){phase='listen';pick='';spot='';draw()},
  take(w){pick=w;draw()},
  put(s){spot=s;if(phase==='listen'){placeNow(child);grown={[wantW]:wantS}}if(phase==='hear')placeNow(grown);if(phase==='childsay')placeNow(child);draw()},
  check(){phase='compare';pick='';spot='';draw()},
  spoke(){hold=JSON.stringify(child);phase='hear';pick='';spot='';grown={};draw()},
  again(){phase='childsay';child=JSON.parse(hold||'{}');pick='';spot='';draw()},
  next(){turn++;pick='';spot='';if(turn>=6){const q=R();q.hide=(q.hide||0)+1;q.t=today();q.grown=1;save();phase='done';hush();SFX.win();confetti(28);draw();return}
   child={};grown={};if(turn<3){wantW=pics[turn%pics.length];wantS=spots[turn%2];phase='peek'}else phase='childsay';draw()}};
 draw()};
/* in the report: which sounds were practised and where the grown-up tapped Nearly. No score and no ages. */
const talkCard=()=>{const l=Object.keys(SPEECH).filter(k=>S.sp?.[k]);return l.length?`<section class="card"><h2>Sounds practised</h2><p style="margin-top:8px">From Say it with Sssid, memory match, and Sssid’s hidden board. This is practice for fun, not a speech check.</p>${l.map(k=>{const q=S.sp[k],m=Object.entries(q.near||{});return `<div class="wk"><h3><span class="tm t-${k}">${SPEECH[k].k}</span> as in ${SPEECH[k].as}</h3><p>${q.n||0} round${q.n===1?'':'s'}${q.mem?`, ${q.mem} memory game${q.mem===1?'':'s'}`:''}${q.hide?`, and ${q.hide} hidden-board game${q.hide===1?'':'s'}`:''}${q.t?`, last on ${dayName(q.t,{weekday:'long',day:'numeric',month:'long'})}`:''}. ${q.grown?'A grown-up was listening. ':''}${m.length?`You tapped Nearly at: ${m.map(([s,c])=>`<b>${STEPS[s]}</b> (${c})`).join(', ')}.`:''}</p></div>`}).join('')}</section>`:''};
