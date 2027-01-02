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

/* the hint for a box that holds a piece of a word: a whole team, or vowels such as ai */
const unitBox=(x,a,n)=>{const t=x.t.find(t=>t.i===a&&t.n===n);return t?` tl ta tz t-${t.c}`:vowelAt(x.w,a,n)?' vb':''},partBox=(x,P,j)=>unitBox(x,P.slice(0,j).reduce((t,c)=>t+c.t.length,0),P[j].t.length);

/* ---------- Potion: build the word from sound chunks ---------- */
const potSvg=(f,c)=>`<div class="cauldron"><img src="img/${art('c0')}.webp" alt=""><svg viewBox="0 0 480 480" aria-hidden="true"><defs><radialGradient id="brew"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".6" stop-color="${c}" stop-opacity=".2"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient><radialGradient id="bub" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="${c}"/><stop offset="1" stop-color="${c}"/></radialGradient></defs><ellipse cx="240" cy="141" rx="129" ry="24" fill="${c}"/><ellipse cx="240" cy="141" rx="129" ry="24" fill="url(#brew)"/>${[[170,136,20],[300,132,24],[236,120,17],[200,96,12],[284,84,14]].slice(0,1+f*4|0).map(([x,y,r],i)=>`<circle class="bubble" style="animation-delay:${-i*.37}s" cx="${x}" cy="${y}" r="${r}" fill="url(#bub)"/>`).join('')}</svg></div>`;
V.potion=i=>{const L=LEVELS[i],list=choose(i,5);ahead(list);let n=0,k,miss,tiles,res=[],errs=0,clean=0,bad=0,hintT='';const cols=['#8fd62e','#ffd23f','#ff4f7b','#2fb6e8','#c08bff'];world(L.world);
 const x=()=>list[n];
 /* a long word is cut into fewer, bigger pieces, so the tiles fit on a phone */
 let pt=[],ptw='';if(list.some(q=>needsBox(q)))later(boxTip,2600);const part=()=>{if(ptw===x().w)return pt;ptw=x().w;pt=x().c.map(c=>({...c}));for(const most of[2,3])while(pt.length>7){const j=pt.findIndex((c,i)=>i&&!c.hot&&!pt[i-1].hot&&(c.t+pt[i-1].t).length<=most);if(j<0)break;pt.splice(j-1,2,{t:pt[j-1].t+pt[j].t})}return pt};
 const word=()=>{k=0;miss=0;bad=0;hintT='';const have=part().map(c=>c.t);clock(12+3*part().length);tiles=shuf([...have,...shuf(LEVELS[x().l].fakes.filter(f=>!have.includes(f))).slice(0,L.d<9?1:L.d<17?2:3)]).map(t=>({t}));draw();hear(x())};
 const draw=()=>show(bar(dots(Array.from(list,(_,j)=>res[j]),n),'home',HEAR,1)+`<div class="game scn">${place(L.world)}<div class="in">${sentBox(x())}<div class="pot">${potSvg(k/part().length,cols[n%5])}</div><div class="slots" id="slots">${part().map((c,j)=>`<span class="${j<k?'ok':''} ${c.t.length>1?'w':''} ${c.hot?'hot':''}${j>=k&&needsBox(x(),miss)?partBox(x(),part(),j):''}">${j<k?esc(c.t):c.t.length>1?'&nbsp;'.repeat(c.t.length*2):''}</span>`).join('')}</div><p class="tell pillow" role="status">${hintT||'Tap the letters in order. Watch out for fakes!'}</p><div class="tiles ${tiles.length>8?'many':''}">${tiles.map((t,j)=>`<button data-do="tap ${j}" ${t.used?'disabled':''} ${bad>1&&t.t===part()[k]?.t&&!t.used?'style="background:var(--gold)"':''}>${esc(t.t)}</button>`).join('')}</div></div></div>`);
 act={hear:()=>hear(x()),tap(j){if(k>=part().length)return;const t=tiles[j],c=part()[k];
  if(t.t===c.t){t.used=1;k++;bad=0;hintT='';SFX.eat(k);if(k===part().length){beat();met(x().w);if(!miss)clean++;res[n]=miss?'b':'a';SFX.yes();hintT=`<b>${hotWord(x()).replace(/<mark/g,'<mark style="text-decoration:underline"')}</b>`;draw();afterSpell(x());const ms=ALIVE[x().w]?popWord(x().w):0;moment(()=>{$('flash').innerHTML='';if(++n<list.length)word();else finish(i,'potion',errs,clean,1)},ms||1300);return}}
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
  if(lock.every(Boolean)){busy=true;beat();draw();met(w);if(!miss)clean++;res[n]=miss?'b':'a';save();SFX.yes();tip(`<b>${hotWord(x())}</b>`);afterSpell(x());const m=SS.yes(w);if(!SS.loud(m))later(()=>cheer('yes'),380);moment(next,SS.time(m));return}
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
const pics2={},pic=q=>{const k=art(q);return pics2[k+toony()]||=Object.assign(new Image,{src:toony()&&/^[prb]\d/.test(k)?drawnPic(k):`img/${k}.webp`})};
/* a smooth line through the middle of each segment: points every few pixels, with their direction and distance from the head */
const smoothTrail=(P,c)=>{const out=[];let d=0,last=null,cut=true;const put=(x,y)=>{if(last){const dx=x-last[0],dy=y-last[1],n=Math.hypot(dx,dy);if(n<2.6)return;if(!cut)d+=n;out.push({x,y,a:Math.atan2(dy,dx)-Math.PI/2,d,cut});cut=false}last=[x,y]};
 for(let j=0;j<P.length;j++){const p=P[j],n=P[j+1],b=P[j-1],far=q=>!q||Math.hypot(q[0]-p[0],q[1]-p[1])>c*2.3,s=far(b)?p:[(p[0]+b[0])/2,(p[1]+b[1])/2],e=far(n)?p:[(p[0]+n[0])/2,(p[1]+n[1])/2];if(far(b)&&j){last=null;cut=true}
  const m=Math.max(10,Math.ceil((Math.hypot(p[0]-s[0],p[1]-s[1])+Math.hypot(e[0]-p[0],e[1]-p[1]))/5));for(let k=0;k<=m;k++){const t=k/m,u=1-t;put(u*u*s[0]+2*u*t*p[0]+t*t*e[0],u*u*s[1]+2*u*t*p[1]+t*t*e[1])}}out.len=d;return out};
function press(z){let t=0;z.onpointerdown=e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();t=Date.now();b.click()};
 z.addEventListener('click',e=>{if(e.isTrusted&&Date.now()-t<900){e.stopPropagation();e.preventDefault()}},true)}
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
  if(p.k.every(k=>C[k].v===C[k].ch)){p.done=1;if(p===cur)beat();p.res=p.res||(p.miss?'b':'a');p.k.forEach(k=>C[k].ok=1);met(p.x.w);SFX.yes();afterSpell(p.x)}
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
const checkWords=set=>{const d=today(),b=shuf(pool().filter(x=>!set.includes(x.l)&&toDo(x)&&S.w[x.w].t!==d)).slice(0,2);return shuf([...new Set([...set.flatMap(j=>rested(LEVELS[j].w).slice(0,3)),...teacher(2),...b])])};
/* a level duel leaves out words that are already right */
/* and the words of the game just played, unless it went wrong there or nothing else is left */
const duelWords=i=>{const all=rested(LEVELS[i].w.filter(x=>!solid(x))),rest=all.filter(x=>lately(x.w)<2||S.w[x.w]?.md===today()),l=rest.length?rest:all.slice(0,3),n=Math.min(8,l.length+3);const o=[...l.slice(0,l.length>7?l.length:n),...choose(i,l.length>7?2:n-l.length,x=>x.l!==i)];for(const x of [...rested(LEVELS.filter(q=>q.i!==i&&!skip(q)&&unlocked(q.i)&&q.i<=i+1).flatMap(q=>q.w)).filter(x=>!lately(x.w)).sort((a,b)=>solid(a)-solid(b)),...all])if(o.length<5&&!o.includes(x))o.push(x);return shuf(o)};
/* words that still need practice, the ones wrong last time and not yet tried today first */
const needsWork=()=>{const T=tonight(),d=today(),r=x=>(S.w[x.w].t===d?2:0)+(stand(x.w)==='part');return [...T,...shuf(pool().filter(x=>toDo(x)&&!T.includes(x))).sort((a,b)=>r(a)-r(b))]};
/* optional speaking practice before a from-memory word. No microphone, no score, and the spelling record is left alone */
V.sayask=(i,chk)=>{world(LEVELS[nowLevel()].world);show(bar(i==='day'?'Today’s 5':'Monster duel','home')+`<div class="stage" style="flex:1">${place(LEVELS[nowLevel()].world)}<div class="in" style="display:grid;justify-items:center;text-align:center;gap:14px;padding-block:24px 40px;align-content:center"><div class="host" id="host"></div><div class="card sayw"><h2>Say the word, then spell it?</h2><p>Hear the word, say it out loud, then spell. A grown-up can tap, or you can tap yourself.</p><p class="pillow">This is speaking practice, not a speech check. There is no microphone, and it does not change the spelling score.</p><div class="row mid"><button class="go huge" data-do="yes">Say it, then spell</button><button class="huge" data-do="no">Just spell</button></div></div></div></div>`);
 act={yes(){go('duel',i,chk,'say')},no(){go('duel',i,chk,'spell')}};SS.mount($('host'));later(()=>SS.do('wave'),400)};
V.duel=(i,chk,ready)=>{if(chk==='')chk=undefined;if(ready!=='say'&&ready!=='spell')return go('sayask',i,chk??'');const sayFirst=ready==='say',day=i==='day'?daily():null,rev=!!day||i==='due'||i==='fix',set=chk?checkSet(i):[i],list=(day?fiveLeft().map(w=>BY[w]):i==='fix'?needsWork().slice(0,8):rev?shuf([...new Set([...teacher(2),...rested(due())])].slice(0,8)):chk?checkWords(set):duelWords(i)).map((x,at)=>({x,at:day?day.w.indexOf(x.w):at,first:!day||!day.r[x.w]}));if(!list.length)return go('home');ahead(list.map(o=>o.x));
 const lv=day?nowLevel():rev?list[0].x.l:i;world(LEVELS[lv].world);const total=day?day.w.length:list.length;if(i==='due')S.rev=today();const k0=known(yearWords(LEVELS[lv].g));const teach=!rev&&!chk;let q=[...list],cur,v,ok,won=0,ghost=0,busy=false,solo=0,res=day?day.w.map(w=>day.r[w]==='y'?'a':day.f[w]?'b':''):Array(total).fill(''),missed=[],golds=[],later2=[];
 DU={cur:()=>cur.x,busy:()=>busy,left:()=>[...cur.x.w].filter((_,j)=>!ok[j]).join('')};
 show(bar('<span id="cnt"></span>','home',HEAR,1)+`<div class="game spell scn">${place(LEVELS[lv].world)}<div class="in"><div class="host" id="host"></div><div id="sb"></div><div class="slots big" id="slots" role="status"></div>${kb(list.some(o=>o.x.w.includes("'")))}</div></div>`);SS.mount($('host'));
 const cells=(cls='')=>{$('slots').innerHTML=[...cur.x.w].map((c,j)=>`<span class="${ok[j]?'ok':v[j]?'f':''} ${cls&&!ok[j]?cls:''} ${cls&&ok[j]===2?'flash':''}${won?joined(cur.x,j):cur.miss||cur.help?boxOf(cur.x,j):''}">${v[j]?esc(v[j]):ghost?`<i>${esc(c)}</i>`:''}</span>`).join('')};
 const count=()=>$('cnt').innerHTML=dots(res,cur.at);
 const kbOn=on=>{const k=document.querySelector('.kb');if(k)k.hidden=!on};
 const sayStep=()=>{busy=true;kbOn(0);$('slots').innerHTML='';$('sayw')?.remove();$('sb').insertAdjacentHTML('afterend',`<div class="card sayw" id="sayw"><h2>Say the word</h2><p>Say it out loud. A grown-up can tap when they hear it, or you can tap yourself.</p><p class="pillow">Speaking practice, not a speech check. It does not change the spelling score.</p><button class="go huge" data-do="said">I said it</button></div>`);hear(cur.x);clock(12+3.5*cur.x.w.length,()=>!!WY||!cur.said)};
 const spellOn=()=>{busy=false;kbOn(1);cells();hear(cur.x);if(cur.help)later(boxTip,2600);clock(12+3.5*cur.x.w.length,()=>!!WY)};
 const next=()=>{if(!q.length)return end();cur=q.shift();cur.miss=0;cur.said=!sayFirst;cur.help=teach&&cur.first&&!cur.bare&&!S.w[cur.x.w]?.n;won=0;v=Array(cur.x.w.length).fill('');ok=v.map(()=>0);ghost=0;busy=false;count();$('sb').innerHTML=sentBox(cur.x);$('sayw')?.remove();if(!cur.said)return sayStep();cells();hear(cur.x);if(cur.help)later(boxTip,2600);clock(12+3.5*cur.x.w.length,()=>!!WY)};
 act={hear:()=>hear(cur.x),said(){if(!cur||cur.said||busy&&!$('sayw'))return;cur.said=1;$('sayw')?.remove();SFX.pop();spellOn()}};
 keyFn=k=>{if(WY&&k==='Enter')return act.why();if(!cur?.said||busy||k==='Enter')return;
  if(k==='Backspace'){for(let j=v.length-1;j>=0;j--)if(v[j]&&!ok[j]){v[j]='';SFX.tick();break}cells();return}
  if(k.length>1)return;const j=v.indexOf('');if(j<0)return;v[j]=tall(cur.x.w,j,k);SFX.tick();cells();if(!v.includes(''))check();else SS.watch(v.indexOf(''),v.length)};
 const check=()=>{const ww=cur.x.w,all=v.join('')===ww;let gold=false;busy=true;
  /* a new word spelt with the hints on is practice. It comes back later in the round with plain boxes, and that try counts */
  const helped=cur.help&&all&&!cur.miss;if(helped){met(ww);save();q.push({x:cur.x,at:cur.at,first:true,bare:1})}
  else if(cur.first&&!cur.seen){cur.seen=1;gold=recall(ww,all,v.join(''));if(all)solo++;else missed.push(ww);if(gold)golds.push(ww);if(day)S.dc.r[ww]=all?'y':'n';save()}
  v.forEach((c,j)=>{if(!ok[j]&&c===ww[j])ok[j]=2});
  if(all){beat();won=1;cells();if(cur.x.t.length)$('sb').innerHTML=`<p class="sent">${teamSays(cur.x)}</p>`;if(!helped)res[cur.at]=cur.first&&!cur.miss?'a':'b';count();if(day){if(!cur.miss){if(S.dc.r[ww]==='n'){S.dc.f[ww]=1;save()}}else if((cur.n||0)<2)q.push({x:cur.x,at:cur.at,n:(cur.n||0)+1})}else if(cur.first&&cur.miss)q.push({x:cur.x,at:cur.at});
   gold?SFX.gold():SFX.yes();afterSpell(cur.x);const w=SS.yes(ww);if(gold){flash('Golden word!',1);confetti();later(()=>cheer('gold'),500)}else if(!SS.loud(w))later(()=>cheer('yes'),380);moment(next,SS.time(w));return}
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
