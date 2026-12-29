/* The five spelling games. Each one can only be won by spelling. */
const starFor=e=>e<=1?3:e<=4?2:1;
/* ---------- The clock: off unless the child or a parent turns it on, in any spelling game ----------
   Each word gets time to listen, think and type every letter. When it runs out nothing is wrong or lost:
   the word goes on without it. A word finished in time is a clock win. It never touches the spelling report. */
let TM=null,TW=0;
/* secs is for a child who is getting used to it. After a few wins the time gets a little shorter, after a miss longer. */
const clock=(secs,hold)=>{TM={all:secs*(S.pace||1),left:secs*(S.pace||1),lead:2.2,hold,w:0}};
const ring=()=>{const b=document.querySelector('.clk');if(!b)return;const on=!!S.timer,f=on&&TM?Math.max(0,TM.left/TM.all):1;b.classList.toggle('on',on);b.classList.toggle('low',on&&f<.25);b.setAttribute('aria-pressed',on);b.style.setProperty('--tl',f);$('secs')&&($('secs').textContent=on&&TM&&TM.left>0?Math.ceil(TM.left):'')};
const beat=()=>{if(!TM||TM.w)return;TM.w=1;if(S.timer&&TM.left>0){TW++;S.gem++;S.pace=Math.max(.7,(S.pace||1)-.02);const b=document.querySelector('.clk');b?.classList.add('won')}};
setInterval(()=>{if(!S.timer||!TM||TM.w||document.hidden||!document.querySelector('.clk'))return ring();if(TM.hold?.())return ring();if(TM.lead>0){TM.lead-=.1;return ring()}
 if(TM.left>0){TM.left-=.1;if(TM.left<=0){TM.left=0;S.pace=Math.min(1.8,(S.pace||1)+.1);SFX.boing();flash("Time's up! Keep going.",1)}}ring()},100);
function flipClock(){S.timer=S.timer?0:1;if(TM&&!TM.w){TM.left=TM.all;TM.lead=.5}SFX.tick();save();ring();flash(S.timer?'Clock on':'Clock off',1)}
function finish(i,g,errs,clean,per,extra={}){did(g,i);const st=starFor(errs),L=lvl(i);L[g]=Math.max(L[g]||0,st);if(S.fun?.g===g&&S.fun.i===i)S.fun=null;const gm=clean*per+st;S.gem+=gm;warm();const won=perfect(!errs);save();SFX.win();confetti();go('result',{i,g,st,gm,...won,...extra})}
/* a round with no mistakes counts towards the trophies. five: today's five were all right as well */
const cups=t=>t.fam?WORDS.filter(x=>FAMILY[t.fam].re.test(x.w)&&solid(x)).length:t.five?S.five||0:S.perf||0;
/* outfits won by learning words. Once won they are owned, so forgetting a word never takes one away */
const wonFits=()=>{const l=Object.entries(FITS.out).filter(([k,v])=>v[2]&&!S.own[k]&&cups(v[2])>=v[2].need).map(([k])=>k);if(l.length){for(const k of l)S.own[k]=1;save()}return l};
function perfect(ok,five){if(!ok)return{};S.perf=(S.perf||0)+1;if(five)S.five=(S.five||0)+1;return{ok:1,tro:Object.keys(TROPHY).filter(k=>cups(TROPHY[k])===TROPHY[k].need&&(five||!TROPHY[k].five))}}

/* ---------- Potion: build the word from sound chunks ---------- */
const potSvg=(f,c)=>`<div class="cauldron"><img src="img/c0.webp" alt=""><svg viewBox="0 0 480 480" aria-hidden="true"><defs><radialGradient id="brew"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".6" stop-color="${c}" stop-opacity=".2"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient><radialGradient id="bub" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="${c}"/><stop offset="1" stop-color="${c}"/></radialGradient></defs><ellipse cx="240" cy="141" rx="129" ry="24" fill="${c}"/><ellipse cx="240" cy="141" rx="129" ry="24" fill="url(#brew)"/>${[[170,136,20],[300,132,24],[236,120,17],[200,96,12],[284,84,14]].slice(0,1+f*4|0).map(([x,y,r],i)=>`<circle class="bubble" style="animation-delay:${-i*.37}s" cx="${x}" cy="${y}" r="${r}" fill="url(#bub)"/>`).join('')}</svg></div>`;
V.potion=i=>{const L=LEVELS[i],list=choose(i,5);ahead(list);let n=0,k,miss,tiles,res=[],errs=0,clean=0,bad=0,hintT='';const cols=['#8fd62e','#ffd23f','#ff4f7b','#2fb6e8','#c08bff'];world(L.world);
 const x=()=>list[n];
 /* a long word is cut into fewer, bigger pieces, so the tiles fit on a phone */
 let pt=[],ptw='';const part=()=>{if(ptw===x().w)return pt;ptw=x().w;pt=x().c.map(c=>({...c}));for(const most of[2,3])while(pt.length>7){const j=pt.findIndex((c,i)=>i&&!c.hot&&!pt[i-1].hot&&(c.t+pt[i-1].t).length<=most);if(j<0)break;pt.splice(j-1,2,{t:pt[j-1].t+pt[j].t})}return pt};
 const word=()=>{k=0;miss=0;bad=0;hintT='';const have=part().map(c=>c.t);clock(12+3*part().length);tiles=shuf([...have,...shuf(LEVELS[x().l].fakes.filter(f=>!have.includes(f))).slice(0,L.d<9?1:L.d<17?2:3)]).map(t=>({t}));draw();hear(x())};
 const draw=()=>show(bar(dots(Array.from(list,(_,j)=>res[j]),n),'home',HEAR,1)+`<div class="game scn">${place(L.world)}<div class="in">${sentBox(x())}<div class="pot">${potSvg(k/part().length,cols[n%5])}</div><div class="slots" id="slots">${part().map((c,j)=>`<span class="${j<k?'ok':''} ${c.t.length>1?'w':''} ${c.hot?'hot':''}">${j<k?esc(c.t):c.t.length>1?'&nbsp;'.repeat(c.t.length*2):''}</span>`).join('')}</div><p class="tell pillow" role="status">${hintT||'Tap the letters in order. Watch out for fakes!'}</p><div class="tiles ${tiles.length>8?'many':''}">${tiles.map((t,j)=>`<button data-do="tap ${j}" ${t.used?'disabled':''} ${bad>1&&t.t===part()[k]?.t&&!t.used?'style="background:var(--gold)"':''}>${esc(t.t)}</button>`).join('')}</div></div></div>`);
 act={hear:()=>hear(x()),tap(j){if(k>=part().length)return;const t=tiles[j],c=part()[k];
  if(t.t===c.t){t.used=1;k++;bad=0;hintT='';SFX.eat(k);if(k===part().length){beat();met(x().w);if(!miss)clean++;res[n]=miss?'b':'a';SFX.yes();hintT=`<b>${hotWord(x()).replace(/<mark/g,'<mark style="text-decoration:underline"')}</b>`;draw();const ms=ALIVE[x().w]?popWord(x().w):0;moment(()=>{$('flash').innerHTML='';if(++n<list.length)word();else finish(i,'potion',errs,clean,1)},ms||1300);return}}
  else{miss++;errs++;bad++;SFX.no();if(miss>2){res[n]='c';park(x().w);k=part().length;hintT=`It is <b>${esc(x().w)}</b>. We'll come back to that one.`;draw();cheer('skip');later(()=>{if(++n<list.length)word();else finish(i,'potion',errs,clean,1)},2600);return}hintT=alike(t.t,c.t)?`${letter1(t.t)} can sound the same, but not here.`:c.hot?esc(LEVELS[x().l].chant):'Not that one yet. Say the word slowly.'}
  draw();if(bad)$('slots').classList.add('no')}};
 keyFn=q=>{const j=tiles.findIndex(t=>!t.used&&t.t.toLowerCase()===q);if(j>=0)act.tap(j)};word()};

/* ---------- Sneeze scramble: every letter is there, in the wrong order ---------- */
const RUDE=/shit|fuck|tits|piss|cunt|arse|crap|cock|dick|slut|twat|wank/i;
/* the order with the fewest letters already in place */
const mix=w=>{let best=null,few=99;for(let z=0;z<80&&few;z++){const m=shuf([...w].map((ch,id)=>({ch,id}))),n=m.filter((t,j)=>t.ch===w[j]).length;if(n<few&&!RUDE.test(m.map(t=>t.ch).join(''))){best=m;few=n}}return best};
let JU=null;
V.jumble=i=>{const L=LEVELS[i],list=choose(i,5,x=>x.w.length>2);ahead(list);world(L.world);
 let n=0,arr,lock,miss,sel,busy,drag=null,skip=0,res=[],errs=0,clean=0;const x=()=>list[n],calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 show(bar('<span id="cnt"></span>','home',HEAR,1)+`<div class="game spell scn">${place(L.world)}<div class="in"><div class="host" id="host"></div><div id="sb"></div><div class="jum" id="jum"></div><p class="tell pillow" id="tip" role="status"></p></div></div>`);SS.mount($('host'));const J=$('jum');
 JU={get arr(){return arr},get lock(){return lock},word:()=>x().w,busy:()=>busy};
 const tip=t=>$('tip').innerHTML=t,all=()=>[...J.children];
 const draw=(from)=>{const old=from||new Map(all().map(b=>[b.dataset.id,b.getBoundingClientRect()])),len=arr.length,wide=J.clientWidth>=560;
  J.style.setProperty('--n',wide||len<7?len:Math.ceil(len/2));
  J.innerHTML=arr.map((t,j)=>`<button data-id="${t.id}" data-do="tap ${j}" aria-label="${esc(t.ch)}, place ${j+1}${lock[j]?', right':''}" class="${lock[j]?'ok':''} ${lock[j]===2?'flash':''} ${sel===j?'sel':''}" ${lock[j]?'disabled':''}>${esc(t.ch)}${miss>1&&!lock[j]?`<i aria-hidden="true">${esc(x().w[j])}</i>`:''}</button>`).join('');
  if(!calm)all().forEach(b=>{const o=old.get(b.dataset.id),r=b.getBoundingClientRect();if(o&&(Math.abs(o.left-r.left)>2||Math.abs(o.top-r.top)>2))b.animate([{transform:`translate(${o.left-r.left}px,${o.top-r.top}px)`},{transform:'none'}],{duration:from?520:200,easing:'cubic-bezier(.2,1.3,.4,1)'})})};
 const word=()=>{miss=0;sel=null;busy=true;const w=x().w;$('cnt').innerHTML=dots(Array.from(list,(_,j)=>res[j]),n);$('sb').innerHTML=sentBox(x());J.innerHTML='';tip('Uh oh, here comes a sneeze!');SS.do('sneeze');
  /* the letters fly out of his nose */
  later(()=>{clock(12+4*w.length);arr=mix(w);lock=arr.map((t,j)=>t.ch===w[j]?1:0);const h=$('host').getBoundingClientRect(),from=new Map(arr.map(t=>[String(t.id),{left:h.left+h.width/2,top:h.top+h.height/2}]));busy=false;draw(from);tip('Drag the letters into the right order.');hear(x())},650)};
 const next=()=>{if(++n<list.length)word();else finish(i,'jumble',errs,clean,1)};
 const swap=(a,b)=>{const w=x().w;[arr[a],arr[b]]=[arr[b],arr[a]];sel=null;lock=lock.map(l=>l?1:0);let hit=0;for(const j of[a,b])if(arr[j].ch===w[j]){lock[j]=2;hit++}
  if(lock.every(Boolean)){busy=true;beat();draw();met(w);if(!miss)clean++;res[n]=miss?'b':'a';save();SFX.yes();tip(`<b>${hotWord(x())}</b>`);const m=SS.yes(w);if(!SS.loud(m))later(()=>cheer('yes'),380);moment(next,SS.time(m));return}
  if(hit){draw();SFX.eat(lock.filter(Boolean).length);tip('Yes! Keep going.');return}
  miss++;errs++;SFX.no();
  if(miss>2){busy=true;park(w);res[n]='c';const pool=[...arr];arr=[...w].map(c=>pool.splice(pool.findIndex(t=>t.ch===c),1)[0]);lock=arr.map(()=>1);draw();SS.do('palm');tip(`It is <b>${esc(w)}</b>. We'll come back to that one.`);cheer('skip');later(next,3000);return}
  draw();SS.do('no');const T=x().t.find(t=>[a,b].some(j=>j>=t.i&&j<t.i+t.n));tip(T?`Not there. Listen for ${tile(T)}`:miss>1?'The little letters show you the way.':'Not there. Say the word slowly.');if(T){const X=x();later(()=>X===x()&&!busy&&teamAgain(X,T,()=>document.querySelectorAll('.tell .tm')),900)}};
 act={hear:()=>hear(x()),tap(j){j=+j;if(busy||skip||lock[j])return;if(sel==null){sel=j;SFX.tick();draw();tip('Now tap where it goes.')}else if(sel===j){sel=null;draw()}else swap(sel,j)}};
 /* drag a letter onto another and the two trade places. A tap picks a letter up instead. */
 const centre=b=>{const r=b.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
 const over=e=>{const cx=drag.c[0]+e.clientX-drag.x,cy=drag.c[1]+e.clientY-drag.y;let best=-1,d=drag.size;drag.at.forEach(([a,b],j)=>{const q=Math.hypot(a-cx,b-cy);if(q<d){d=q;best=j}});return best<0||best===drag.j||lock[best]?-1:best};
 J.onpointerdown=e=>{const b=e.target.closest('button');if(!b||b.disabled||busy||drag||e.button)return;const bs=all(),at=bs.map(centre),j=bs.indexOf(b);drag={b,j,id:e.pointerId,x:e.clientX,y:e.clientY,at,c:at[j],size:b.offsetWidth,on:false,to:-1};try{b.setPointerCapture(e.pointerId)}catch{}};
 J.onpointermove=e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.on){if(Math.hypot(dx,dy)<7)return;drag.on=true;drag.b.classList.add('up');SFX.tick()}
  drag.b.style.transform=`translate(${dx}px,${dy}px) scale(1.14)`;const t=over(e);if(t!==drag.to){const bs=all();bs[drag.to]?.classList.remove('aim');bs[t]?.classList.add('aim');drag.to=t}};
 J.onpointerup=e=>{if(!drag||e.pointerId!==drag.id)return;const d=drag,t=d.on?over(e):-1;drag=null;if(!d.on)return;skip=1;setTimeout(()=>skip=0,60);if(t<0){d.b.classList.remove('up');d.b.style.transform='';all()[d.to]?.classList.remove('aim')}else swap(d.j,t)};
 J.onpointercancel=()=>{if(drag){drag=null;draw()}};
 word()};

/* ---------- Snake: eat the letters in order ---------- */
const heads={};const headImg=()=>{const k=S.skin+S.hat;if(!heads[k]){const m=new Image;m.src='data:image/svg+xml,'+encodeURIComponent(headR(S.skin,S.hat));heads[k]=m}return heads[k]};
const DIR={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]};
let SN=null;
const pics2={},pic=k=>pics2[k]||=Object.assign(new Image,{src:`img/${k}.webp`});
/* a smooth line through the middle of each segment: points every few pixels, with their direction and distance from the head */
const smoothTrail=(P,c)=>{const out=[];let d=0,last=null,cut=true;const put=(x,y)=>{if(last){const dx=x-last[0],dy=y-last[1],n=Math.hypot(dx,dy);if(n<2.6)return;if(!cut)d+=n;out.push({x,y,a:Math.atan2(dy,dx)-Math.PI/2,d,cut});cut=false}last=[x,y]};
 for(let j=0;j<P.length;j++){const p=P[j],n=P[j+1],b=P[j-1],far=q=>!q||Math.hypot(q[0]-p[0],q[1]-p[1])>c*2.3,s=far(b)?p:[(p[0]+b[0])/2,(p[1]+b[1])/2],e=far(n)?p:[(p[0]+n[0])/2,(p[1]+n[1])/2];if(far(b)&&j){last=null;cut=true}
  for(let k=0;k<=10;k++){const t=k/10,u=1-t;put(u*u*s[0]+2*u*t*p[0]+t*t*e[0],u*u*s[1]+2*u*t*p[1]+t*t*e[1])}}out.len=d;return out};
/* The snake moves at the child's own pace, the same on every level: it tests spelling, not speed.
   The speed button stops the game and opens a slider, 0 (slowest) to 10. Each player's choice is remembered.
   Steering is not spelling either: rocks and wrong turns cost nothing, and nothing here goes in the spelling record. */
const PACE=n=>760*.86**n;
const SNAIL='<svg viewBox="0 0 40 30" width="34" aria-hidden="true"><path d="M3 27h28c5 0 6-6 5-13" fill="none" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/><path d="M35 13l-3-8M37 13l2-8" stroke="#8a5a2b" stroke-width="2.2" stroke-linecap="round"/><circle cx="16" cy="15" r="11" fill="#ff9a5c"/><path d="M16 15a3 3 0 1 1 3 3 6 6 0 1 1 5-6" fill="none" stroke="#a8481a" stroke-width="2.6" stroke-linecap="round"/></svg>';
const HARE='<svg viewBox="0 0 40 34" width="34" aria-hidden="true"><path d="M27 13L20 2M31 12L29 1" stroke="#8d94a6" stroke-width="5" stroke-linecap="round"/><ellipse cx="17" cy="21" rx="13" ry="8.500" fill="#aab1c2"/><circle cx="31" cy="16" r="6.500" fill="#aab1c2"/><circle cx="33" cy="15" r="1.500" fill="#1b1f2a"/><circle cx="4" cy="18" r="3.500" fill="#fff"/><path d="M10 28l-7 4M25 28l8 4" stroke="#8d94a6" stroke-width="5" stroke-linecap="round"/></svg>';
/* The control stick, like the one in Loam Island: put a thumb down anywhere below the board and push the way to go. */
function stick(turn){const z=$('stk'),r=z.firstChild,k=r.firstChild;let o=null,last='';
 const move=e=>{const x=e.clientX-o[0],y=e.clientY-o[1],d=Math.hypot(x,y),m=Math.min(1,40/(d||1));k.style.transform=`translate(${x*m}px,${y*m}px)`;if(d<14){last='';return}
  /* near a diagonal it keeps the way it was going, so a shaky thumb does not zigzag */
  const a=Math.abs(x),b=Math.abs(y);if(last&&Math.abs(a-b)<d*.16)return;const v=a>b?[Math.sign(x),0]:[0,Math.sign(y)];if(v+''!==last){last=v+'';turn(v)}};
 const done=()=>{o=null;last='';k.style.transform=r.style.transform='';z.classList.remove('on')};
 z.onpointerdown=e=>{e.preventDefault();e.stopPropagation();if(o)return;try{z.setPointerCapture(e.pointerId)}catch{}const q=z.getBoundingClientRect(),w=r.offsetWidth/2,cx=q.left+q.width/2,cy=q.top+q.height/2,near=Math.hypot(e.clientX-cx,e.clientY-cy)<w;
  /* a touch on the stick pushes it that way at once. A touch beside it brings the stick to the thumb. */
  const x=near?cx:Math.max(q.left+w,Math.min(q.right-w,e.clientX));o=[x,cy,e.pointerId];r.style.transform=`translateX(${x-cx}px)`;z.classList.add('on');move(e)};
 z.onpointermove=e=>{if(o&&e.pointerId===o[2]){e.stopPropagation();move(e)}};z.onpointerup=z.onpointercancel=e=>{if(o&&e.pointerId===o[2]){e.stopPropagation();done()}}}
function speedBar(set){const b=$('spd'),t=b.querySelector('.tr'),draw=()=>{$('spf').style.width=$('spk').style.left=S.spd*10+'%';b.setAttribute('aria-valuenow',S.spd);b.setAttribute('aria-valuetext',S.spd<4?'slow':S.spd<7?'medium':'fast')};
 const to=n=>{n=Math.max(0,Math.min(10,Math.round(n)));if(n===S.spd)return;S.spd=n;set(n);SFX.tick();draw();save()},at=e=>{const r=t.getBoundingClientRect();to((e.clientX-r.left)/r.width*10)};
 b.onpointerdown=e=>{e.preventDefault();e.stopPropagation();try{b.setPointerCapture(e.pointerId)}catch{}b.on=1;at(e)};b.onpointermove=e=>{if(b.on){e.stopPropagation();at(e)}};b.onpointerup=b.onpointercancel=()=>b.on=0;
 b.onkeydown=e=>{const d={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();e.stopPropagation();to(S.spd+d)}};draw()}
/* These buttons act when a finger lands: a phone sends no click for a second finger while the first holds the stick. */
function press(z){let t=0;z.onpointerdown=e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();t=Date.now();b.click()};
 z.addEventListener('click',e=>{if(e.isTrusted&&Date.now()-t<900){e.stopPropagation();e.preventDefault()}},true)}
/* how many of the word's letters are out at once: a long word would fill the board */
const SOON=6;
V.snake=i=>{const list=choose(i,5),w=seen(LEVELS[i].world),W=WORLDS[w],[ca,cb,cc]=SKINS[S.skin]||SKINS.coral,img=headImg();ahead(list);world(w);
 show(bar('<span id="nth"></span>','home',undefined,1)+`<div class="game sng"><div class="in"><div class="hd"><div id="sb"></div><div class="slots" id="slots"></div></div><div class="brd"><canvas id="cv" aria-label="Snake board. Steer with the arrow keys."></canvas></div><div class="ctl"><div class="stk" id="stk" aria-hidden="true"><div><i></i></div></div><div class="tools" id="tools"><button class="spb" data-do="speed" aria-label="Snake speed">${HARE}</button>${HEAR}</div></div></div></div>
 <div class="spo" id="spo" hidden><div class="card" role="dialog" aria-label="Snake speed"><h2>Snake speed</h2><div class="spd" id="spd" role="slider" tabindex="0" aria-label="Snake speed" aria-valuemin="0" aria-valuemax="10">${SNAIL}<div class="tr"><i id="spf"></i><b id="spk"></b></div>${HARE}</div><button class="go" data-do="play">Keep playing</button></div></div>`);$('app').querySelector('.game').style.touchAction='none';
 /* the board takes the whole width, and all the height that the longest sentence leaves */
 const cv=$('cv'),brd=cv.parentElement,side=innerHeight<500&&innerWidth>innerHeight;let tall=0;$('slots').innerHTML='<span></span>';for(const q of list){$('sb').innerHTML=sentBox(q);tall=Math.max(tall,$('sb').offsetHeight)}$('sb').style.minHeight=tall+'px';
 const box=brd.clientWidth,free=innerHeight-(brd.getBoundingClientRect().top+scrollY)-(side?8:innerHeight<620?128:158),cols=Math.max(8,Math.floor(box/Math.max(34,Math.min(58,free/7.5)))),c=box/cols,rows=Math.max(side?5:6,Math.min(13,Math.floor(free/c))),dpr=Math.min(2,devicePixelRatio||1);
 cv.width=cols*c*dpr;cv.height=rows*c*dpr;cv.style.width=cols*c+'px';cv.style.height=rows*c+'px';const g=cv.getContext('2d');g.scale(dpr,dpr);
 const D=LEVELS[i].d,mid=rows>>1,g0={n:0,need:0,errs:0,clean:0,miss:0,tiles:[],rocks:[],segs:[],lets:[],dir:[1,0],q:[],wait:true,hold:false,over:false,shake:0,cols,rows};SN=g0;const G=g0,x=()=>list[G.n];let ms=PACE(S.spd);
 G.pace=()=>ms;speedBar(n=>{ms=PACE(n)});
 const taken=(a,b)=>G.tiles.some(t=>t.x===a&&t.y===b)||G.rocks.some(t=>t.x===a&&t.y===b)||G.segs.some(s=>Math.abs(s.x-a)+Math.abs(s.y-b)<3);
 /* letters keep a gap between them, so there is always a way past the ones that are not wanted yet */
 const near=(a,b)=>[...G.tiles,...G.rocks].some(t=>Math.abs(t.x-a)<2&&Math.abs(t.y-b)<2),spot=()=>{for(let z=0;z<600;z++){const a=Math.random()*cols|0,b=Math.random()*rows|0;if(!taken(a,b)&&!(G.wait&&b>rows-3&&Math.abs(a+.5-cols/2)<130/c)&&(z>300||!near(a,b)))return{x:a,y:b}}return{x:0,y:0}};
 const home=()=>{const len=G.segs.length;G.segs=Array.from({length:len},()=>({x:3,y:mid,px:3,py:mid}));G.dir=[1,0];G.q=[];G.wait=true};
 G.segs=Array(3).fill(0);home();
 for(let r=0;r<Math.min(3,Math.floor(Math.max(0,D-5)/4));r++){let p;do p=spot();while(p.y===mid);G.rocks.push(p)}
 const slots=()=>$('slots').innerHTML=[...x().w].map((ch,j)=>`<span class="${j<G.need?'ok'+joined(x(),j):''}">${j<G.need?esc(ch):''}</span>`).join('');
 const word=()=>{G.need=0;G.miss=0;G.lets=[];G.tiles=[];G.over=false;G.wait=true;G.segs.length=Math.min(G.segs.length,3+G.n);G.wait=true;G.q=[];
  const ww=x().w,dec=shuf([...'aeiourtnslkfgjy'].filter(q=>!ww.includes(q))).slice(0,D<6?1:2);
  for(const ch of[...ww.slice(0,SOON),...dec])G.tiles.push({...spot(),ch,r:Math.random()*6});G.res??=Array(list.length).fill('');$('nth').innerHTML=dots(G.res,G.n);$('sb').innerHTML=sentBox(x());slots();hear(x());clock(10+x().w.length*Math.max(3,ms*.0075),()=>G.wait||G.hold)};
 const step=()=>{const nd=G.q.shift();if(nd)G.dir=nd;const h=G.segs[0],nx=(h.x+G.dir[0]+cols)%cols,ny=(h.y+G.dir[1]+rows)%rows;
  /* a rock only turns the snake aside. It can also cross its own body. */
  const rock=(a,b)=>G.rocks.some(r=>r.x===(a+cols)%cols&&r.y===(b+rows)%rows);
  if(rock(nx,ny)){SFX.boing();const [a,b]=G.dir,v=[[b,a],[-b,-a]].find(v=>!rock(h.x+v[0],h.y+v[1]));G.dir=v||[-a,-b];G.q=[];return step()}
  for(let j=G.segs.length-1;j>0;j--){const s=G.segs[j],p=G.segs[j-1];s.px=s.x;s.py=s.y;s.x=p.x;s.y=p.y}h.px=h.x;h.py=h.y;h.x=nx;h.y=ny;
  const t=G.tiles.find(t=>t.x===nx&&t.y===ny);if(!t)return;
  if(t.ch===x().w[G.need]){G.tiles.splice(G.tiles.indexOf(t),1);G.need++;G.miss=0;G.lets.unshift(t.ch);const nl=x().w[G.need+SOON-1];if(nl)G.tiles.push({...spot(),ch:nl,r:Math.random()*6});const l=G.segs.at(-1);G.segs.push({...l,x:l.px,y:l.py});SFX.eat(G.need);slots();
   if(G.need===x().w.length){G.over=true;beat();met(x().w);if(!G.bad)G.clean++;G.res[G.n]=G.bad?'b':'a';G.bad=0;SFX.yes();const ms=popWord(x().w);moment(()=>{$('flash').innerHTML='';if(++G.n<list.length)word();else finish(i,'snake',G.errs,G.clean,2)},ms||1700)}}
  /* A letter that is not next just hops out of the way: the snake may only have been passing. The right one glows after two. */
  else{SFX.boing();G.tiles.splice(G.tiles.indexOf(t),1);G.tiles.push({...spot(),ch:t.ch,r:t.r});if(++G.miss===2){G.errs++;G.bad=1}}};
 /* A turn happens almost at once: the snake finishes its step early instead of waiting for the next beat. */
 const turnNow=()=>{const f=Math.min(1,acc/ms),vis=G.segs.map(s=>[s.x,s.y].map((v,j)=>{const p=j?s.py:s.px;return Math.abs(v-p)>2.5?v:p+(v-p)*f}));step();if(!G.wait)vis.forEach(([a,b],j)=>{G.segs[j].px=a;G.segs[j].py=b});acc=0};
 const turn=d=>{const last=G.q.at(-1)||G.dir;if(G.over||G.hold)return;if(G.wait){G.wait=false;acc=ms;if(d[0]!==-G.dir[0]||d[1]!==-G.dir[1]||G.segs.every(s=>s.x===G.segs[0].x&&s.y===G.segs[0].y)){G.dir=d;return}}
  if(d[0]===last[0]&&d[1]===last[1]||G.q.length>1)return;
  if(d[0]===-last[0]&&d[1]===-last[1]){const h=G.segs[0],free=v=>{const a=(h.x+v[0]+cols)%cols,b=(h.y+v[1]+rows)%rows;return!G.rocks.some(r=>r.x===a&&r.y===b)&&!G.segs.some(s=>s.x===a&&s.y===b)},side=[[d[1],d[0]],[-d[1],-d[0]]];G.q.push(side.find(free)||side[0])}
  G.q.push(d)};
 stick(turn);G.turn=turn;keyFn=k=>{if(DIR[k])turn(DIR[k])};act={hear:()=>hear(x()),speed:()=>{G.hold=true;G.at=Date.now();$('spo').hidden=false;SFX.tick()},play:()=>{if(Date.now()-G.at<400)return;$('spo').hidden=true;G.hold=false;G.wait=true}};press($('tools'));$('spo').onclick=e=>{if(e.target===$('spo'))act.play()};
 const area=$('app').querySelector('.game');let p0=null;area.onpointerdown=e=>{if(!e.target.closest('button,.stk,.tools'))p0=[e.clientX,e.clientY]};
 area.onpointermove=e=>{if(!p0)return;const a=e.clientX-p0[0],b=e.clientY-p0[1];if(Math.hypot(a,b)<13)return;turn(Math.abs(a)>Math.abs(b)?[Math.sign(a),0]:[0,Math.sign(b)]);p0=[e.clientX,e.clientY,1]};
 area.onpointercancel=()=>p0=null;area.onpointerup=e=>{if(p0&&!p0[2]&&e.target===cv){const r=cv.getBoundingClientRect(),h=G.segs[0],a=(e.clientX-r.left)/c-h.x-.5,b=(e.clientY-r.top)/c-h.y-.5;
   if(G.wait)turn(Math.abs(a)>Math.abs(b)?[Math.sign(a)||1,0]:[0,Math.sign(b)||1]);else turn(G.dir[0]?[0,Math.sign(b)||1]:[Math.sign(a)||1,0])}p0=null};
 let lastT=0,acc=0,raf,face=0;
 /* drawn once, reused every frame: phones are slow at redrawing vector art */
 const bg=document.createElement('canvas');bg.width=cv.width;bg.height=cv.height;{const b=bg.getContext('2d');b.scale(dpr,dpr);const paint=()=>{b.fillStyle=W.sky;b.fillRect(0,0,cols*c,rows*c);if(gr.naturalWidth){const k=Math.max(cols,rows)*c;b.drawImage(gr,(cols*c-k)/2,(rows*c-k)/2,k,k)}b.fillStyle='rgb(255 255 255/.13)';for(let a=0;a<cols;a++)for(let q=0;q<rows;q++)if(!((a+q)%2))b.fillRect(a*c,q*c,c,c)};const gr=pic('b'+w);paint();gr.addEventListener('load',paint)}
 const stone=pic('r'+w),sk=S.skin,coat=SS.ready?SS.coat(S.fit?.body):null,band=TROPHY[S.fit?.ring]?.c;
 const hs=c*1.35/100,hd=document.createElement('canvas');let hdOk=false;const mkHead=()=>{if(!img.complete||!img.naturalWidth)return;hd.width=Math.ceil(120*hs*dpr);hd.height=Math.ceil(150*hs*dpr);hd.getContext('2d').drawImage(img,0,0,hd.width,hd.height);hdOk=true};
 const R=(a,b,ww,h,r,f)=>{g.fillStyle=f;g.beginPath();g.roundRect(a,b,ww,h,r);g.fill()};
 const frame=t=>{raf=requestAnimationFrame(frame);const dt=Math.min(100,t-lastT);lastT=t;if(!G.wait&&!G.hold&&!G.over){acc+=dt;if(G.q.length&&acc>=ms*.3)turnNow();while(acc>=ms){acc-=ms;step();if(G.wait||G.over)break}}
  const f=G.wait||G.over?1:Math.min(1,acc/ms);g.save();if(G.shake>.05){g.translate(Math.sin(t/18)*7*G.shake,0);G.shake*=.9}
  g.drawImage(bg,0,0,cols*c,rows*c);
  for(const r of G.rocks){if(stone.naturalWidth){g.fillStyle='rgb(0 0 0/.28)';g.beginPath();g.ellipse(r.x*c+c*.6,r.y*c+c*.66,c*.46,c*.34,0,0,7);g.fill();g.drawImage(stone,r.x*c-c*.2,r.y*c-c*.22,c*1.4,c*1.4);continue}g.fillStyle='#4a4f5c';g.beginPath();g.ellipse(r.x*c+c/2,r.y*c+c*.56,c*.46,c*.38,0,0,7);g.fill();g.fillStyle='#8b91a1';g.beginPath();g.ellipse(r.x*c+c*.43,r.y*c+c*.43,c*.28,c*.2,-.3,0,7);g.fill()}
  g.textAlign='center';g.textBaseline='middle';
  for(const q of G.tiles){const y=Math.sin(t/300+q.r)*c*.05,hint=G.miss>1&&q.ch===x().w[G.need];R(q.x*c+c*.03,q.y*c+c*.12+y,c*.94,c*.92,c*.26,'rgb(0 0 0/.28)');R(q.x*c+c*.03,q.y*c+c*.03+y,c*.94,c*.92,c*.26,hint?'#ffd23f':'#fffdf4');g.fillStyle='#1b1f2a';g.font=`700 ${c*.72}px Andika,sans-serif`;g.fillText(q.ch,q.x*c+c/2,q.y*c+c*.5+y)}
  const pos=s=>{const dx=s.x-s.px,dy=s.y-s.py,j=Math.abs(dx)>2.5||Math.abs(dy)>2.5;return j?[s.x*c+c/2,s.y*c+c/2]:[(s.px+dx*f)*c+c/2,(s.py+dy*f)*c+c/2]};
  const P=G.segs.map(pos),trail=smoothTrail(P,c),strip=SS.ready?SS.strip(sk):null,wide=d=>c*.78*Math.min(1,.2+(trail.len-d)/(c*2.2));
  if(trail.length){g.lineCap='round';g.strokeStyle='rgb(0 0 0/.22)';g.lineWidth=c*.7;g.beginPath();trail.forEach((q,j)=>g[q.cut||!j?'moveTo':'lineTo'](q.x+c*.1,q.y+c*.16));g.stroke();
   for(let j=trail.length-1;j>=0;j--){const q=trail[j],ww=wide(q.d);if(strip){const v=(q.d/c*105)%1000;g.save();g.translate(q.x,q.y);g.rotate(q.a);g.drawImage(strip,0,v,96,24,-ww/2,-4,ww,8);const u=(q.d/c-.35)/1.5;if(coat&&u>0&&u<.97)g.drawImage(coat,0,u*300,96,9,-ww*.56,-4,ww*1.12,8);if(band&&Math.abs(trail.len-q.d-c*.8)<c*.13){g.fillStyle=band;g.fillRect(-ww*.62,-2.6,ww*1.24,5.2);g.fillStyle='rgb(255 255 255/.6)';g.fillRect(-ww*.2,-2.6,ww*.22,5.2)}g.restore()}else{g.fillStyle=(q.d/c|0)%2?ca:cb;g.beginPath();g.arc(q.x,q.y,ww/2,0,7);g.fill()}}}
  for(let j=P.length-1;j>0;j--){const ch=G.lets[j-1];if(!ch)continue;const [x,y]=P[j];g.fillStyle='rgb(0 0 0/.3)';g.beginPath();g.arc(x,y+c*.03,c*.34,0,7);g.fill();g.fillStyle='#fffdf4';g.beginPath();g.arc(x,y,c*.32,0,7);g.fill();g.fillStyle='#1b1f2a';g.font=`700 ${c*.52}px Andika,sans-serif`;g.fillText(ch,x,y+c*.03)}
  {const top=SS.ready?SS.top(S.skin,fitOf(S)):null,[x,y]=P[0],[a,b]=G.dir;if(top){const k=c*2.5,to=Math.atan2(b,a);face+=Math.atan2(Math.sin(to-face),Math.cos(to-face))*Math.min(1,dt/70);g.save();g.translate(x,y);g.rotate(face);g.drawImage(top,-k*.5,-k*.5,k,k);g.restore()}
   else{if(!hdOk)mkHead();if(hdOk){g.save();g.translate(x,y);if(a<0)g.scale(-1,1);else if(b)g.rotate(b*Math.PI/2*.55);g.drawImage(hd,-60*hs,-95*hs,120*hs,150*hs);g.restore()}}}
  g.restore();
  if(G.wait){const m='Push the stick to go';g.textAlign='center';g.textBaseline='middle';g.font=`700 ${Math.max(17,c*.42)}px Andika,sans-serif`;const ww=g.measureText(m).width+34;R(cols*c/2-ww/2,rows*c-c*1.35,ww,c*.95,c*.4,'#1b1f2a');g.fillStyle='#fff';g.fillText(m,cols*c/2,rows*c-c*.86)}};
 raf=requestAnimationFrame(frame);stops.push(()=>{cancelAnimationFrame(raf);SN=null});word()};

/* ---------- Crossword ---------- */
/* tries many layouts and keeps the one with the most words in the smallest square, so the boxes are big */
function weave(ws){let best=null;for(let z=0;z<220;z++){const cells={},put=[];const at=(a,b)=>cells[a+','+b];
  for(const x of shuf(ws.filter(x=>x.w.length>1&&x.w===x.w.toLowerCase()))){if(put.length>=6)break;const w=x.w;let opts=[];if(!put.length)opts=[[0,0,z%2]];else for(const k in cells){const [a,b]=k.split(',').map(Number);for(let j=0;j<w.length;j++)if(w[j]===cells[k])for(const d of[0,1])opts.push(d?[a,b-j,1]:[a-j,b,0])}
   opts=shuf(opts).filter(([a,b,d])=>{const dx=d?0:1,dy=d?1:0;if(at(a-dx,b-dy)||at(a+dx*w.length,b+dy*w.length))return false;let cross=0;
    for(let j=0;j<w.length;j++){const p=a+dx*j,q=b+dy*j,v=at(p,q);if(v){if(v!==w[j])return false;cross++}else if(at(p+dy,q+dx)||at(p-dy,q-dx))return false}
    const xs=[...put.map(o=>o.a),a,...put.map(o=>o.d?o.a:o.a+o.x.w.length-1),d?a:a+w.length-1],ys=[...put.map(o=>o.b),b,...put.map(o=>o.d?o.b+o.x.w.length-1:o.b),d?b+w.length-1:b];
    return cross<w.length&&Math.max(...xs)-Math.min(...xs)<11&&Math.max(...ys)-Math.min(...ys)<10});
   if(opts.length){const [a,b,d]=opts[0];put.push({x,a,b,d});for(let j=0;j<w.length;j++)cells[(d?a:a+j)+','+(d?b+j:b)]=w[j]}}
  const K=Object.keys(cells).map(k=>k.split(',').map(Number)),wd=q=>Math.max(...K.map(k=>k[q]))-Math.min(...K.map(k=>k[q]))+1,sc=put.length*4-Math.max(wd(0),wd(1)*1.1);if(!best||sc>best.sc)best={sc,put,cells}}return best}
let CW=null;
V.cross=i=>{world(LEVELS[i].world);const {put,cells}=weave(choose(i,10,x=>x.w.length>1&&x.w===x.w.toLowerCase())),_=ahead(put.map(p=>p.x)),ks=Object.keys(cells).map(k=>k.split(',').map(Number)),x0=Math.min(...ks.map(k=>k[0])),y0=Math.min(...ks.map(k=>k[1])),cols=Math.max(...ks.map(k=>k[0]))-x0+1,rows=Math.max(...ks.map(k=>k[1]))-y0+1;
 const C={};ks.forEach(([a,b])=>C[a+','+b]={ch:cells[a+','+b],v:'',ok:0,bad:0});put.forEach(p=>{p.k=[...p.x.w].map((_,j)=>(p.d?p.a:p.a+j)+','+(p.d?p.b+j:p.b));p.miss=0;p.done=0;p.res=''});
 let cur=put[0],pos=0,errs=0,busy=false;CW={put,cur:()=>cur};
 const ap=put.some(p=>p.x.w.includes("'"));
 /* numbers run from the top left, as in a printed crossword */
 const nums={};{let n=0;const st=new Set(put.map(p=>p.k[0]));for(const k of ks.map(q=>q.join()).filter(k=>st.has(k)).sort((a,b)=>{const [p,q]=a.split(','),[r,s]=b.split(',');return q-s||p-r}))nums[k]=++n}
 show(bar('<span id="nth"></span>','home',HEAR,1)+`<div class="game scn">${place(LEVELS[i].world)}<div class="in"><div id="sb"></div><div class="cw" id="cw" style="--cr:${(cols/rows).toFixed(3)};grid-template-columns:repeat(${cols},minmax(0,1fr));max-width:min(${cols*50}px,${cols/rows*44}vh)"></div>${kb(ap)}</div></div>`);
 const draw=()=>{$('nth').innerHTML=dots(put.map(p=>p.res),put.indexOf(cur));$('sb').innerHTML=sentBox(cur.x).replace('id="sent">',`id="sent"><b class="cn" aria-label="${nums[cur.k[0]]} ${cur.d?'down':'across'}">${nums[cur.k[0]]}<i>${cur.d?'↓':'→'}</i></b>`);$('cw').innerHTML=ks.map(([a,b])=>{const k=a+','+b,q=C[k],on=cur.k.includes(k);return `<button data-do="cell ${k}" style="grid-area:${b-y0+1}/${a-x0+1}" class="${q.ok?'ok':q.bad?'bad':on?'on':''} ${cur.k[pos]===k?'cur':''}" aria-label="${q.v||'empty'}">${nums[k]?`<small>${nums[k]}</small>`:''}${esc(q.v)}</button>`}).join('')};
 /* going back to a word carries on with the time it had left */
 const tick1=p=>{if(p.tm)TM=p.tm;else{clock(14+3.5*p.x.w.length,()=>!!WY);p.tm=TM}};
 const free=()=>{pos=cur.k.findIndex(k=>!C[k].v);if(pos<0)pos=0};
 const sel=p=>{cur=p;free();draw();hear(p.x);tick1(p)};
 const test=p=>{if(p.done||p.k.some(k=>!C[k].v))return;
  if(p.k.every(k=>C[k].v===C[k].ch)){p.done=1;if(p===cur)beat();p.res=p.res||(p.miss?'b':'a');p.k.forEach(k=>C[k].ok=1);met(p.x.w);SFX.yes()}
  else{p.miss++;errs++;busy=true;p.k.forEach(k=>{if(C[k].v!==C[k].ch)C[k].bad=1});SFX.no();const out=p.miss>2,wrote=p.k.map(k=>C[k].v).join('');if(!out){later(()=>whyShow(p.x,wrote,()=>{p.k.forEach(k=>{if(!C[k].ok)C[k].v='';C[k].bad=0});for(const k in C)if(C[k].bad){C[k].bad=0;C[k].v=''}busy=false;cur=p;free();draw()}),900);return}flash(p.x.w);if(out){park(p.x.w);cheer('skip')}later(()=>{for(const k in C)if(C[k].bad){C[k].bad=0;C[k].v=''}busy=false;
    if(out){p.done=1;p.res='c';p.k.forEach(k=>{C[k].v=C[k].ch;C[k].ok=1});put.forEach(o=>{if(!o.done&&o.k.every(k=>C[k].ok)){o.done=1;o.res='b'}});if(over())return;sel(put.find(o=>!o.done));return}free();draw()},out?2300:900)}};
 const over=()=>{if(!put.every(p=>p.done))return false;draw();later(()=>finish(i,'cross',errs,put.filter(p=>p.res==='a').length,2),900);return true};
 act={hear:()=>hear(cur.x),cell(k){const ps=put.filter(p=>p.k.includes(k)&&!p.done);if(!ps.length)return;const p=ps.includes(cur)&&ps.length>1&&cur.k[pos]===k?ps.find(p=>p!==cur):ps.includes(cur)?cur:ps[0];const nw=p!==cur;cur=p;pos=C[k].ok?p.k.findIndex(k=>!C[k].ok):p.k.indexOf(k);draw();if(nw)hear(p.x)}};
 keyFn=k=>{if(WY&&k==='Enter')return act.why();if(busy)return;if(k==='Enter'){const left=put.filter(p=>!p.done);if(left.length)sel(left[(left.indexOf(cur)+1)%left.length]);return}
  if(k==='Backspace'){if(!C[cur.k[pos]].v||C[cur.k[pos]].ok)for(let j=pos-1;j>=0;j--)if(!C[cur.k[j]].ok){pos=j;break}const q=C[cur.k[pos]];if(!q.ok)q.v='';draw();return}
  if(k.length>1||cur.done)return;const q=C[cur.k[pos]];if(q.ok)return;q.v=k;SFX.tick();const here=cur.k[pos];const nx=cur.k.findIndex((k,j)=>j>pos&&!C[k].ok);if(nx>0)pos=nx;
  put.filter(p=>p.k.includes(here)).sort((a,b)=>(b===cur)-(a===cur)).forEach(p=>{if(!busy)test(p)});
  if(over())return;
  if(cur.done){draw();later(()=>sel(put.find(p=>!p.done)),700)}else draw()};
 draw();hear(cur.x);tick1(cur)};

/* ---------- Duel: spell from memory. i is a level, "due" for old words or "fix" for the words that need practice.
   chk is a quick check of up to three levels from earlier years at once, three words from each, so a child who knows
   them can skip the lessons. A level whose three words are all right first go is done.
   Miss 1 shows what went wrong and clears the word, miss 2 does it again and leaves faint letters, miss 3 leaves the word for another day. ---------- */
/* the next quick check levels that have not been checked, taught or beaten */
const checkSet=i=>LEVELS.filter(l=>l.i>=i&&quick(l)&&!skip(l)&&!open(l.i)&&!lvl(l.i).chk&&!lvl(l.i).story).slice(0,3).map(l=>l.i);
let DU=null;
/* a check asks three words from each of three levels, and up to two old words that need another go */
const checkWords=set=>{const d=today(),b=shuf(pool().filter(x=>!set.includes(x.l)&&toDo(x)&&S.w[x.w].t!==d)).slice(0,2);return shuf([...new Set([...set.flatMap(j=>shuf(LEVELS[j].w).slice(0,3)),...teacher(2),...b])])};
/* a level duel leaves out words that are already right */
const duelWords=i=>{const l=shuf(LEVELS[i].w.filter(x=>!solid(x))),n=Math.min(8,l.length+3);return shuf([...l.slice(0,l.length>7?l.length:n),...choose(i,l.length>7?2:n-l.length,x=>x.l!==i)])};
/* words that still need practice, the ones wrong last time and not yet tried today first */
const needsWork=()=>{const T=tonight(),d=today(),r=x=>(S.w[x.w].t===d?2:0)+(stand(x.w)==='part');return [...T,...shuf(pool().filter(x=>toDo(x)&&!T.includes(x))).sort((a,b)=>r(a)-r(b))]};
V.duel=(i,chk)=>{const day=i==='day'?daily():null,rev=!!day||i==='due'||i==='fix',set=chk?checkSet(i):[i],list=(day?fiveLeft().map(w=>BY[w]):i==='fix'?needsWork().slice(0,8):rev?shuf([...new Set([...teacher(2),...shuf(due())])].slice(0,8)):chk?checkWords(set):duelWords(i)).map((x,at)=>({x,at:day?day.w.indexOf(x.w):at,first:!day||!day.r[x.w]}));if(!list.length)return go('home');ahead(list.map(o=>o.x));
 const lv=day?nowLevel():rev?list[0].x.l:i;world(LEVELS[lv].world);const total=day?day.w.length:list.length;if(i==='due')S.rev=today();const k0=known(yearWords(LEVELS[lv].g));let q=[...list],cur,v,ok,won=0,ghost=0,busy=false,solo=0,res=day?day.w.map(w=>day.r[w]==='y'?'a':day.f[w]?'b':''):Array(total).fill(''),missed=[],golds=[],later2=[];
 DU={cur:()=>cur.x,busy:()=>busy,left:()=>[...cur.x.w].filter((_,j)=>!ok[j]).join('')};
 show(bar('<span id="cnt"></span>','home',HEAR,1)+`<div class="game spell scn">${place(LEVELS[lv].world)}<div class="in"><div class="host" id="host"></div><div id="sb"></div><div class="slots big" id="slots" role="status"></div>${kb(list.some(o=>o.x.w.includes("'")))}</div></div>`);SS.mount($('host'));
 const cells=(cls='')=>{$('slots').innerHTML=[...cur.x.w].map((c,j)=>`<span class="${ok[j]?'ok':v[j]?'f':''} ${cls&&!ok[j]?cls:''} ${cls&&ok[j]===2?'flash':''}${cur.miss||won?joined(cur.x,j):''}">${v[j]?esc(v[j]):ghost?`<i>${esc(c)}</i>`:''}</span>`).join('')};
 const count=()=>$('cnt').innerHTML=dots(res,cur.at);
 const next=()=>{if(!q.length)return end();cur=q.shift();cur.miss=0;won=0;v=Array(cur.x.w.length).fill('');ok=v.map(()=>0);ghost=0;busy=false;count();$('sb').innerHTML=sentBox(cur.x);cells();hear(cur.x);clock(12+3.5*cur.x.w.length,()=>!!WY)};
 act={hear:()=>hear(cur.x)};
 keyFn=k=>{if(WY&&k==='Enter')return act.why();if(busy||k==='Enter')return;
  if(k==='Backspace'){for(let j=v.length-1;j>=0;j--)if(v[j]&&!ok[j]){v[j]='';SFX.tick();break}cells();return}
  if(k.length>1)return;const j=v.indexOf('');if(j<0)return;v[j]=tall(cur.x.w,j,k);SFX.tick();cells();if(!v.includes(''))check();else SS.watch(v.indexOf(''),v.length)};
 const check=()=>{const ww=cur.x.w,all=v.join('')===ww;let gold=false;busy=true;
  if(cur.first&&!cur.seen){cur.seen=1;gold=recall(ww,all,v.join(''));if(all)solo++;else missed.push(ww);if(gold)golds.push(ww);if(day)S.dc.r[ww]=all?'y':'n';save()}
  v.forEach((c,j)=>{if(!ok[j]&&c===ww[j])ok[j]=2});
  if(all){beat();won=1;cells();if(cur.x.t.length)$('sb').innerHTML=`<p class="sent">${teamSays(cur.x)}</p>`;res[cur.at]=cur.first&&!cur.miss?'a':'b';count();if(day){if(!cur.miss){if(S.dc.r[ww]==='n'){S.dc.f[ww]=1;save()}}else if((cur.n||0)<2)q.push({x:cur.x,at:cur.at,n:(cur.n||0)+1})}else if(cur.first&&cur.miss)q.push({x:cur.x,at:cur.at});
   gold?SFX.gold():SFX.yes();const w=SS.yes(ww);if(gold){flash('Golden word!',1);confetti();later(()=>cheer('gold'),500)}else if(!SS.loud(w))later(()=>cheer('yes'),380);moment(next,SS.time(w));return}
  cells('bad');SFX.no();const w=SS.do('no');cur.miss++;
  if(cur.miss>2){later(()=>{v=[...ww];ok=v.map(()=>0);cells();res[cur.at]='c';count();later2.push(ww);if(day){S.dc.f[ww]=1;save()}cheer('skip')},1000);later(next,3600);return}
  /* the whole word is cleared, so the next try comes from memory and not from the letters that were right */
  const typed=v.join('');later(()=>whyShow(cur.x,typed,()=>{v=v.map(()=>'');ok=v.map(()=>0);if(cur.miss>1)ghost=1;busy=false;cells();const t=cur.x.t[0];t&&hasSnd(sndOf(t))?teamAgain(cur.x,t,()=>[...$('slots').children].slice(t.i,t.i+t.n)):hear(cur.x,1)}),SS.loud(w)?1700:1100)};
 const end=()=>{const own=rev?[]:LEVELS[i].w,left=Math.ceil(own.length*.7)-own.filter(solid).length,pass=rev||left<=0,x={left,k0,solo,total,missed,golds,parked:later2};
  did('duel',lv);
  if(day){const D=S.dc,y=D.w.filter(w=>D.r[w]==='y').length,back=D.w.filter(w=>D.r[w]!=='y');D.done=1;x.also=settle();const gm=y*3+10;S.gem+=gm;warm();save();SFX.win();const won=perfect(!back.length,1);save();confetti(y===D.w.length?80:36);return go('result',{i:lv,g:'day',st:back.length?starFor(back.length):3,gm,...x,...won,solo:y,missed:back,parked:[],all:!back.length})}
  if(rev){x.also=settle();S.gem+=solo*3;warm();Object.assign(x,perfect(solo===total&&total>2));save();SFX.win();confetti();return go('result',{i:lv,g:'due',st:starFor(total-solo),gm:solo*3,...x})}
  if(chk){const won=set.filter(j=>!LEVELS[j].w.some(w=>missed.includes(w.w)));set.forEach(j=>{const L=lvl(j);L.chk=1;if(won.includes(j)){L.open=1;L.duel=Math.max(L.duel||0,3);S.gem+=5}});S.gem+=solo;Object.assign(x,perfect(solo===total&&total>2));x.also=settle();S.fun=treat(set);warm();save();if(won.length){SFX.win();confetti()}return go('result',{i:won[0]??i,g:'chk',st:3,gm:solo,won,set,...x})}
  const L=lvl(i),first=pass&&!L.open;if(pass)L.open=1;if(first){S.gem+=10}x.also=settle();finish(i,'duel',total-solo,solo,3,{...x,pass,caught:first,bonus:first?10:0})};
 next()};
