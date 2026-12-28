/* The five spelling games. Each one can only be won by spelling. */
const pick=(i,n)=>shuf(LEVELS[i].w).sort((a,b)=>(S.w[a.w]?.n||0)-(S.w[b.w]?.n||0)).slice(0,n);
const starFor=e=>e<=1?3:e<=4?2:1;
function finish(i,g,errs,clean,per,extra={}){const st=starFor(errs),L=lvl(i);L[g]=Math.max(L[g]||0,st);if(S.fun?.g===g&&S.fun.i===i)S.fun=null;const gm=clean*per+st;S.gem+=gm;S.tix++;warm();save();SFX.win();confetti();go('result',{i,g,st,gm,...extra})}

/* ---------- Potion: build the word from sound chunks ---------- */
const potSvg=(f,c)=>`<div class="cauldron"><img src="img/c0.webp" alt=""><svg viewBox="0 0 480 480" aria-hidden="true"><defs><radialGradient id="brew"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".6" stop-color="${c}" stop-opacity=".2"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient><radialGradient id="bub" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="${c}"/><stop offset="1" stop-color="${c}"/></radialGradient></defs><ellipse cx="240" cy="141" rx="129" ry="24" fill="${c}"/><ellipse cx="240" cy="141" rx="129" ry="24" fill="url(#brew)"/>${[[170,136,20],[300,132,24],[236,120,17],[200,96,12],[284,84,14]].slice(0,1+f*4|0).map(([x,y,r],i)=>`<circle class="bubble" style="animation-delay:${-i*.37}s" cx="${x}" cy="${y}" r="${r}" fill="url(#bub)"/>`).join('')}</svg></div>`;
V.potion=i=>{const L=LEVELS[i],list=pick(i,5);let n=0,k,miss,tiles,res=[],errs=0,clean=0,bad=0,hintT='';const cols=['#8fd62e','#ffd23f','#ff4f7b','#2fb6e8','#c08bff'];world(L.world);
 const x=()=>list[n];
 const word=()=>{k=0;miss=0;bad=0;hintT='';const have=x().c.map(c=>c.t);tiles=shuf([...have,...shuf(L.fakes.filter(f=>!have.includes(f))).slice(0,L.d<9?1:L.d<17?2:3)]).map(t=>({t}));draw();hear(x())};
 const draw=()=>show(bar(dots(Array.from(list,(_,j)=>res[j]),n),'home',HEAR,1)+`<div class="game scn">${place(L.world)}<div class="in">${sentBox(x())}<div class="pot">${potSvg(k/x().c.length,cols[n%5])}</div><div class="slots" id="slots">${x().c.map((c,j)=>`<span class="${j<k?'ok':''} ${c.t.length>1?'w':''} ${c.hot?'hot':''}">${j<k?esc(c.t):c.t.length>1?'&nbsp;'.repeat(c.t.length*2):''}</span>`).join('')}</div><p class="tell pillow" role="status">${hintT||'Tap the letters in order. Watch out for fakes!'}</p><div class="tiles">${tiles.map((t,j)=>`<button data-do="tap ${j}" ${t.used?'disabled':''} ${bad>1&&t.t===x().c[k]?.t&&!t.used?'style="background:var(--gold)"':''}>${esc(t.t)}</button>`).join('')}</div></div></div>`);
 act={hear:()=>hear(x()),tap(j){if(k>=x().c.length)return;const t=tiles[j],c=x().c[k];
  if(t.t===c.t){t.used=1;k++;bad=0;hintT='';SFX.eat(k);if(k===x().c.length){met(x().w);if(!miss)clean++;res[n]=miss?'b':'a';SFX.yes();hintT=`<b>${hotWord(x()).replace(/<mark/g,'<mark style="text-decoration:underline"')}</b>`;draw();later(()=>{if(++n<list.length)word();else finish(i,'potion',errs,clean,1)},1300);return}}
  else{miss++;errs++;bad++;SFX.no();if(miss>2){res[n]='c';park(x().w);k=x().c.length;hintT=`It is <b>${esc(x().w)}</b>. We'll come back to that one.`;draw();cheer('skip');later(()=>{if(++n<list.length)word();else finish(i,'potion',errs,clean,1)},2600);return}hintT=c.hot?esc(L.chant):'Not that one yet. Say the word slowly.'}
  draw();if(bad)$('slots').classList.add('no')}};
 keyFn=q=>{const j=tiles.findIndex(t=>!t.used&&t.t.toLowerCase()===q);if(j>=0)act.tap(j)};word()};

/* ---------- Sneeze scramble: every letter is there, in the wrong order ---------- */
const RUDE=/shit|fuck|tits|piss|cunt|arse|crap|cock|dick|slut|twat|wank/i;
/* the order with the fewest letters already in place */
const mix=w=>{let best=null,few=99;for(let z=0;z<80&&few;z++){const m=shuf([...w].map((ch,id)=>({ch,id}))),n=m.filter((t,j)=>t.ch===w[j]).length;if(n<few&&!RUDE.test(m.map(t=>t.ch).join(''))){best=m;few=n}}return best};
let JU=null;
V.jumble=i=>{const L=LEVELS[i],list=pick(i,99).filter(x=>x.w.length>2).slice(0,5);world(L.world);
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
  later(()=>{arr=mix(w);lock=arr.map((t,j)=>t.ch===w[j]?1:0);const h=$('host').getBoundingClientRect(),from=new Map(arr.map(t=>[String(t.id),{left:h.left+h.width/2,top:h.top+h.height/2}]));busy=false;draw(from);tip('Drag the letters into the right order.');hear(x())},650)};
 const next=()=>{if(++n<list.length)word();else finish(i,'jumble',errs,clean,1)};
 const swap=(a,b)=>{const w=x().w;[arr[a],arr[b]]=[arr[b],arr[a]];sel=null;lock=lock.map(l=>l?1:0);let hit=0;for(const j of[a,b])if(arr[j].ch===w[j]){lock[j]=2;hit++}
  if(lock.every(Boolean)){busy=true;draw();met(w);if(!miss)clean++;res[n]=miss?'b':'a';save();SFX.yes();tip(`<b>${hotWord(x())}</b>`);const m=SS.do('yes');if(!SS.loud(m))later(()=>cheer('yes'),380);later(next,SS.time(m));return}
  if(hit){draw();SFX.eat(lock.filter(Boolean).length);tip('Yes! Keep going.');return}
  miss++;errs++;SFX.no();
  if(miss>2){busy=true;park(w);res[n]='c';const pool=[...arr];arr=[...w].map(c=>pool.splice(pool.findIndex(t=>t.ch===c),1)[0]);lock=arr.map(()=>1);draw();SS.do('palm');tip(`It is <b>${esc(w)}</b>. We'll come back to that one.`);cheer('skip');later(next,3000);return}
  draw();SS.do('no');tip(miss>1?'The little letters show you the way.':'Not there. Say the word slowly.')};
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
V.snake=i=>{const list=pick(i,5),w=LEVELS[i].world,W=WORLDS[w],[ca,cb,cc]=SKINS[S.skin]||SKINS.coral,img=headImg();world(w);
 show(bar('<span id="nth"></span>','home',HEAR,1)+`<div class="game"><div class="in"><div id="sb"></div><div class="slots" id="slots"></div><canvas id="cv" aria-label="Snake board. Steer with the arrow keys."></canvas><div class="pad">${[['ArrowLeft',180],['ArrowUp',270],['ArrowDown',90],['ArrowRight',0]].map(([k,r])=>`<button data-k="${k}" aria-label="${k.slice(5)}"><svg viewBox="0 0 30 30"><path transform="rotate(${r} 15 15)" d="M8 5l14 10L8 25z" fill="currentColor"/></svg></button>`).join('')}</div></div></div>`);$('app').querySelector('.game').style.touchAction='none';
 const cv=$('cv'),box=cv.parentElement.clientWidth-32,cols=box>=560?17:list.every(x=>x.w.length<8)?9:11,free=Math.max(260,innerHeight-345),c=Math.floor(Math.min(box/cols,64,Math.max(28,free/8))),rows=Math.max(8,Math.min(12,Math.floor(free/c))),dpr=Math.min(2,devicePixelRatio||1);
 cv.width=cols*c*dpr;cv.height=rows*c*dpr;cv.style.width=cols*c+'px';cv.style.height=rows*c+'px';const g=cv.getContext('2d');g.scale(dpr,dpr);
 const D=LEVELS[i].d,ms=Math.max(165,300-D*5),mid=rows>>1,g0={n:0,need:0,errs:0,clean:0,miss:0,tiles:[],rocks:[],segs:[],lets:[],dir:[1,0],q:[],wait:true,over:false,msg:'',shake:0,cols,rows};SN=g0;const G=g0,x=()=>list[G.n];
 const taken=(a,b)=>G.tiles.some(t=>t.x===a&&t.y===b)||G.rocks.some(t=>t.x===a&&t.y===b)||G.segs.some(s=>Math.abs(s.x-a)+Math.abs(s.y-b)<3);
 const spot=()=>{for(let z=0;z<400;z++){const a=Math.random()*cols|0,b=Math.random()*rows|0;if(!taken(a,b))return{x:a,y:b}}return{x:0,y:0}};
 const home=()=>{const len=G.segs.length;G.segs=Array.from({length:len},()=>({x:3,y:mid,px:3,py:mid}));G.dir=[1,0];G.q=[];G.wait=true};
 G.segs=Array(3).fill(0);home();
 for(let r=0;r<Math.min(6,Math.floor(Math.max(0,D-5)/3));r++){let p;do p=spot();while(p.y===mid);G.rocks.push(p)}
 const slots=()=>$('slots').innerHTML=[...x().w].map((ch,j)=>`<span class="${j<G.need?'ok':''}">${j<G.need?esc(ch):''}</span>`).join('');
 const word=()=>{G.need=0;G.miss=0;G.lets=[];G.tiles=[];G.over=false;G.segs.length=Math.min(G.segs.length,3+G.n);G.wait=true;G.q=[];
  const ww=x().w,dec=shuf([...'aeiourtnslkfgjy'].filter(q=>!ww.includes(q))).slice(0,1+Math.min(4,D/6|0));
  for(const ch of[...ww,...dec])G.tiles.push({...spot(),ch,r:Math.random()*6});G.wrong=0;G.res??=Array(list.length).fill('');$('nth').innerHTML=dots(G.res,G.n);$('sb').innerHTML=sentBox(x());slots();hear(x())};
 const step=()=>{const nd=G.q.shift();if(nd)G.dir=nd;const h=G.segs[0],nx=(h.x+G.dir[0]+cols)%cols,ny=(h.y+G.dir[1]+rows)%rows;
  if(G.rocks.some(r=>r.x===nx&&r.y===ny)||G.segs.slice(1,-1).some(s=>s.x===nx&&s.y===ny&&!(s.x===h.x&&s.y===h.y))){G.errs++;G.shake=1;SFX.boing();G.msg='Ouch! Tap to go again.';home();return}
  for(let j=G.segs.length-1;j>0;j--){const s=G.segs[j],p=G.segs[j-1];s.px=s.x;s.py=s.y;s.x=p.x;s.y=p.y}h.px=h.x;h.py=h.y;h.x=nx;h.y=ny;
  const t=G.tiles.find(t=>t.x===nx&&t.y===ny);if(!t)return;
  if(t.ch===x().w[G.need]){G.tiles.splice(G.tiles.indexOf(t),1);G.need++;G.miss=0;G.lets.unshift(t.ch);const l=G.segs.at(-1);G.segs.push({...l,x:l.px,y:l.py});SFX.eat(G.need);slots();
   if(G.need===x().w.length){G.over=true;met(x().w);if(!G.bad)G.clean++;G.res[G.n]=G.bad?'b':'a';G.bad=0;SFX.yes();flash(x().w);later(()=>{if(++G.n<list.length)word();else finish(i,'snake',G.errs,G.clean,2)},1700)}}
  else{G.errs++;G.miss++;G.bad=1;G.shake=1;SFX.no();G.tiles.splice(G.tiles.indexOf(t),1);G.tiles.push({...spot(),ch:t.ch,r:t.r});
   if(++G.wrong>2){G.over=true;G.bad=0;G.res[G.n]='c';park(x().w);flash(x().w);cheer('skip');later(()=>{if(++G.n<list.length)word();else finish(i,'snake',G.errs,G.clean,2)},2400)}}};
 /* A turn happens almost at once: the snake finishes its step early instead of waiting for the next beat. */
 const turnNow=()=>{const f=Math.min(1,acc/ms),vis=G.segs.map(s=>[s.x,s.y].map((v,j)=>{const p=j?s.py:s.px;return Math.abs(v-p)>2.5?v:p+(v-p)*f}));step();if(!G.wait)vis.forEach(([a,b],j)=>{G.segs[j].px=a;G.segs[j].py=b});acc=0};
 const turn=d=>{const last=G.q.at(-1)||G.dir;if(G.over)return;if(G.wait){G.wait=false;G.msg='';if(d[0]!==-1||G.segs.every(s=>s.x===G.segs[0].x&&s.y===G.segs[0].y))G.dir=d;acc=ms;return}
  if(d[0]===last[0]&&d[1]===last[1]||G.q.length>1)return;
  if(d[0]===-last[0]&&d[1]===-last[1]){const h=G.segs[0],free=v=>{const a=(h.x+v[0]+cols)%cols,b=(h.y+v[1]+rows)%rows;return!G.rocks.some(r=>r.x===a&&r.y===b)&&!G.segs.some(s=>s.x===a&&s.y===b)},side=[[d[1],d[0]],[-d[1],-d[0]]];G.q.push(side.find(free)||side[0])}
  G.q.push(d)};
 G.turn=turn;keyFn=k=>{if(DIR[k])turn(DIR[k])};act={hear:()=>hear(x())};
 const area=$('app').querySelector('.game');let p0=null;area.onpointerdown=e=>{if(!e.target.closest('button'))p0=[e.clientX,e.clientY]};
 area.onpointermove=e=>{if(!p0)return;const a=e.clientX-p0[0],b=e.clientY-p0[1];if(Math.hypot(a,b)<13)return;turn(Math.abs(a)>Math.abs(b)?[Math.sign(a),0]:[0,Math.sign(b)]);p0=[e.clientX,e.clientY,1]};
 area.onpointercancel=()=>p0=null;area.onpointerup=e=>{if(p0&&!p0[2]&&e.target===cv){const r=cv.getBoundingClientRect(),h=G.segs[0],a=(e.clientX-r.left)/c-h.x-.5,b=(e.clientY-r.top)/c-h.y-.5;
   if(G.wait)turn(Math.abs(a)>Math.abs(b)?[Math.sign(a)||1,0]:[0,Math.sign(b)||1]);else turn(G.dir[0]?[0,Math.sign(b)||1]:[Math.sign(a)||1,0])}p0=null};
 let lastT=0,acc=0,raf,face=0;
 /* drawn once, reused every frame: phones are slow at redrawing vector art */
 const bg=document.createElement('canvas');bg.width=cv.width;bg.height=cv.height;{const b=bg.getContext('2d');b.scale(dpr,dpr);const paint=()=>{b.fillStyle=W.sky;b.fillRect(0,0,cols*c,rows*c);if(gr.naturalWidth){const k=Math.max(cols,rows)*c;b.drawImage(gr,(cols*c-k)/2,(rows*c-k)/2,k,k)}b.fillStyle='rgb(255 255 255/.13)';for(let a=0;a<cols;a++)for(let q=0;q<rows;q++)if(!((a+q)%2))b.fillRect(a*c,q*c,c,c)};const gr=pic('b'+w);paint();gr.addEventListener('load',paint)}
 const stone=pic('r'+w),sk=S.skin;
 const hs=c*1.35/100,hd=document.createElement('canvas');let hdOk=false;const mkHead=()=>{if(!img.complete||!img.naturalWidth)return;hd.width=Math.ceil(120*hs*dpr);hd.height=Math.ceil(150*hs*dpr);hd.getContext('2d').drawImage(img,0,0,hd.width,hd.height);hdOk=true};
 const R=(a,b,ww,h,r,f)=>{g.fillStyle=f;g.beginPath();g.roundRect(a,b,ww,h,r);g.fill()};
 const frame=t=>{raf=requestAnimationFrame(frame);const dt=Math.min(100,t-lastT);lastT=t;if(!G.wait&&!G.over){acc+=dt;if(G.q.length&&acc>=ms*.3)turnNow();while(acc>=ms){acc-=ms;step();if(G.wait||G.over)break}}
  const f=G.wait||G.over?1:Math.min(1,acc/ms);g.save();if(G.shake>.05){g.translate(Math.sin(t/18)*7*G.shake,0);G.shake*=.9}
  g.drawImage(bg,0,0,cols*c,rows*c);
  for(const r of G.rocks){if(stone.naturalWidth){g.fillStyle='rgb(0 0 0/.28)';g.beginPath();g.ellipse(r.x*c+c*.6,r.y*c+c*.66,c*.46,c*.34,0,0,7);g.fill();g.drawImage(stone,r.x*c-c*.2,r.y*c-c*.22,c*1.4,c*1.4);continue}g.fillStyle='#4a4f5c';g.beginPath();g.ellipse(r.x*c+c/2,r.y*c+c*.56,c*.46,c*.38,0,0,7);g.fill();g.fillStyle='#8b91a1';g.beginPath();g.ellipse(r.x*c+c*.43,r.y*c+c*.43,c*.28,c*.2,-.3,0,7);g.fill()}
  g.textAlign='center';g.textBaseline='middle';
  for(const q of G.tiles){const y=Math.sin(t/300+q.r)*c*.05,hint=G.miss>1&&q.ch===x().w[G.need];R(q.x*c+c*.03,q.y*c+c*.12+y,c*.94,c*.92,c*.26,'rgb(0 0 0/.28)');R(q.x*c+c*.03,q.y*c+c*.03+y,c*.94,c*.92,c*.26,hint?'#ffd23f':'#fffdf4');g.fillStyle='#1b1f2a';g.font=`700 ${c*.72}px Andika,sans-serif`;g.fillText(q.ch,q.x*c+c/2,q.y*c+c*.5+y)}
  const pos=s=>{const dx=s.x-s.px,dy=s.y-s.py,j=Math.abs(dx)>2.5||Math.abs(dy)>2.5;return j?[s.x*c+c/2,s.y*c+c/2]:[(s.px+dx*f)*c+c/2,(s.py+dy*f)*c+c/2]};
  const P=G.segs.map(pos),trail=smoothTrail(P,c),strip=SS.ready?SS.strip(sk):null,wide=d=>c*.78*Math.min(1,.2+(trail.len-d)/(c*2.2));
  if(trail.length){g.lineCap='round';g.strokeStyle='rgb(0 0 0/.22)';g.lineWidth=c*.7;g.beginPath();trail.forEach((q,j)=>g[q.cut||!j?'moveTo':'lineTo'](q.x+c*.1,q.y+c*.16));g.stroke();
   for(let j=trail.length-1;j>=0;j--){const q=trail[j],ww=wide(q.d);if(strip){const v=(q.d/c*105)%1000;g.save();g.translate(q.x,q.y);g.rotate(q.a);g.drawImage(strip,0,v,96,18,-ww/2,-2.6,ww,5.2);g.restore()}else{g.fillStyle=(q.d/c|0)%2?ca:cb;g.beginPath();g.arc(q.x,q.y,ww/2,0,7);g.fill()}}}
  for(let j=P.length-1;j>0;j--){const ch=G.lets[j-1];if(!ch)continue;const [x,y]=P[j];g.fillStyle='rgb(0 0 0/.3)';g.beginPath();g.arc(x,y+c*.03,c*.34,0,7);g.fill();g.fillStyle='#fffdf4';g.beginPath();g.arc(x,y,c*.32,0,7);g.fill();g.fillStyle='#1b1f2a';g.font=`700 ${c*.52}px Andika,sans-serif`;g.fillText(ch,x,y+c*.03)}
  {const top=SS.ready?SS.top(S.skin,S.hat):null,[x,y]=P[0],[a,b]=G.dir;if(top){const k=c*2.5,to=Math.atan2(b,a);face+=Math.atan2(Math.sin(to-face),Math.cos(to-face))*Math.min(1,dt/70);g.save();g.translate(x,y);g.rotate(face);g.drawImage(top,-k*.5,-k*.5,k,k);g.restore()}
   else{if(!hdOk)mkHead();if(hdOk){g.save();g.translate(x,y);if(a<0)g.scale(-1,1);else if(b)g.rotate(b*Math.PI/2*.55);g.drawImage(hd,-60*hs,-95*hs,120*hs,150*hs);g.restore()}}}
  g.restore();
  if(G.wait){const m=G.msg||'Swipe to steer';g.textAlign='center';g.textBaseline='middle';g.font=`700 ${Math.max(17,c*.42)}px Andika,sans-serif`;const ww=g.measureText(m).width+34;R(cols*c/2-ww/2,rows*c-c*1.35,ww,c*.95,c*.4,'#1b1f2a');g.fillStyle='#fff';g.fillText(m,cols*c/2,rows*c-c*.86)}};
 raf=requestAnimationFrame(frame);stops.push(()=>{cancelAnimationFrame(raf);SN=null});word()};

/* ---------- Crossword ---------- */
function weave(ws){let best=null;for(let z=0;z<260;z++){const cells={},put=[];const at=(a,b)=>cells[a+','+b];
  for(const x of shuf(ws.filter(x=>x.w.length>1&&x.w===x.w.toLowerCase()))){if(put.length>=6)break;const w=x.w;let opts=[];if(!put.length)opts=[[0,0,z%2]];else for(const k in cells){const [a,b]=k.split(',').map(Number);for(let j=0;j<w.length;j++)if(w[j]===cells[k])for(const d of[0,1])opts.push(d?[a,b-j,1]:[a-j,b,0])}
   opts=shuf(opts).filter(([a,b,d])=>{const dx=d?0:1,dy=d?1:0;if(at(a-dx,b-dy)||at(a+dx*w.length,b+dy*w.length))return false;let cross=0;
    for(let j=0;j<w.length;j++){const p=a+dx*j,q=b+dy*j,v=at(p,q);if(v){if(v!==w[j])return false;cross++}else if(at(p+dy,q+dx)||at(p-dy,q-dx))return false}
    const xs=[...put.map(o=>o.a),a,...put.map(o=>o.d?o.a:o.a+o.x.w.length-1),d?a:a+w.length-1],ys=[...put.map(o=>o.b),b,...put.map(o=>o.d?o.b+o.x.w.length-1:o.b),d?b+w.length-1:b];
    return cross<w.length&&Math.max(...xs)-Math.min(...xs)<11&&Math.max(...ys)-Math.min(...ys)<10});
   if(opts.length){const [a,b,d]=opts[0];put.push({x,a,b,d});for(let j=0;j<w.length;j++)cells[(d?a:a+j)+','+(d?b+j:b)]=w[j]}}
  const sc=put.length;if(!best||sc>best.sc)best={sc,put,cells};if(sc>=6)break}return best}
let CW=null;
V.cross=i=>{world(LEVELS[i].world);const {put,cells}=weave(LEVELS[i].w),ks=Object.keys(cells).map(k=>k.split(',').map(Number)),x0=Math.min(...ks.map(k=>k[0])),y0=Math.min(...ks.map(k=>k[1])),cols=Math.max(...ks.map(k=>k[0]))-x0+1,rows=Math.max(...ks.map(k=>k[1]))-y0+1;
 const C={};ks.forEach(([a,b])=>C[a+','+b]={ch:cells[a+','+b],v:'',ok:0,bad:0});put.forEach(p=>{p.k=[...p.x.w].map((_,j)=>(p.d?p.a:p.a+j)+','+(p.d?p.b+j:p.b));p.miss=0;p.done=0;p.res=''});
 let cur=put[0],pos=0,errs=0,busy=false;CW={put,cur:()=>cur};
 const ap=put.some(p=>p.x.w.includes("'"));
 show(bar('<span id="nth"></span>','home',HEAR,1)+`<div class="game"><div class="in"><div id="sb"></div><div class="cw" id="cw" style="grid-template-columns:repeat(${cols},minmax(0,1fr));max-width:min(${cols*50}px,${cols/rows*44}vh)"></div>${kb(ap)}</div></div>`);
 const draw=()=>{$('nth').innerHTML=dots(put.map(p=>p.res),put.indexOf(cur));$('sb').innerHTML=sentBox(cur.x);$('cw').innerHTML=ks.map(([a,b])=>{const k=a+','+b,q=C[k],on=cur.k.includes(k);return `<button data-do="cell ${k}" style="grid-area:${b-y0+1}/${a-x0+1}" class="${q.ok?'ok':q.bad?'bad':on?'on':''} ${cur.k[pos]===k?'cur':''}" aria-label="${q.v||'empty'}">${esc(q.v)}</button>`}).join('')};
 const free=()=>{pos=cur.k.findIndex(k=>!C[k].v);if(pos<0)pos=0};
 const sel=p=>{cur=p;free();draw();hear(p.x)};
 const test=p=>{if(p.done||p.k.some(k=>!C[k].v))return;
  if(p.k.every(k=>C[k].v===C[k].ch)){p.done=1;p.res=p.res||(p.miss?'b':'a');p.k.forEach(k=>C[k].ok=1);met(p.x.w);SFX.yes()}
  else{p.miss++;errs++;busy=true;p.k.forEach(k=>{if(C[k].v!==C[k].ch)C[k].bad=1});SFX.no();if(p.miss>1)flash(p.x.w);const out=p.miss>2;if(out){park(p.x.w);cheer('skip')}later(()=>{for(const k in C)if(C[k].bad){C[k].bad=0;C[k].v=''}busy=false;
    if(out){p.done=1;p.res='c';p.k.forEach(k=>{C[k].v=C[k].ch;C[k].ok=1});put.forEach(o=>{if(!o.done&&o.k.every(k=>C[k].ok)){o.done=1;o.res='b'}});if(over())return;sel(put.find(o=>!o.done));return}free();draw()},out?2300:900)}};
 const over=()=>{if(!put.every(p=>p.done))return false;draw();later(()=>finish(i,'cross',errs,put.filter(p=>p.res==='a').length,2),900);return true};
 act={hear:()=>hear(cur.x),cell(k){const ps=put.filter(p=>p.k.includes(k)&&!p.done);if(!ps.length)return;const p=ps.includes(cur)&&ps.length>1&&cur.k[pos]===k?ps.find(p=>p!==cur):ps.includes(cur)?cur:ps[0];const nw=p!==cur;cur=p;pos=C[k].ok?p.k.findIndex(k=>!C[k].ok):p.k.indexOf(k);draw();if(nw)hear(p.x)}};
 keyFn=k=>{if(busy)return;if(k==='Enter'){const left=put.filter(p=>!p.done);if(left.length)sel(left[(left.indexOf(cur)+1)%left.length]);return}
  if(k==='Backspace'){if(!C[cur.k[pos]].v||C[cur.k[pos]].ok)for(let j=pos-1;j>=0;j--)if(!C[cur.k[j]].ok){pos=j;break}const q=C[cur.k[pos]];if(!q.ok)q.v='';draw();return}
  if(k.length>1||cur.done)return;const q=C[cur.k[pos]];if(q.ok)return;q.v=k;SFX.tick();const here=cur.k[pos];const nx=cur.k.findIndex((k,j)=>j>pos&&!C[k].ok);if(nx>0)pos=nx;
  put.filter(p=>p.k.includes(here)).sort((a,b)=>(b===cur)-(a===cur)).forEach(p=>{if(!busy)test(p)});
  if(over())return;
  if(cur.done){draw();later(()=>sel(put.find(p=>!p.done)),700)}else draw()};
 draw();hear(cur.x)};

/* ---------- Duel: spell from memory. i is a level, or "due" for review words.
   chk is a quick check of up to three Year 1 levels at once, three words from each, so a child who knows
   them can skip the lessons. Every level needs all three of its words right first go.
   Miss 1 clears the wrong letters, miss 2 shows them faintly, miss 3 leaves the word for another day. ---------- */
/* the next Year 1 levels that have not been checked, taught or beaten */
const checkSet=i=>LEVELS.filter(l=>l.i>=i&&l.g===1&&!open(l.i)&&!lvl(l.i).chk&&!lvl(l.i).story).slice(0,3).map(l=>l.i);
let DU=null;
V.duel=(i,chk)=>{const rev=i==='due',set=chk?checkSet(i):[i],list=(rev?due().slice(0,8):chk?shuf(set.flatMap(j=>shuf(LEVELS[j].w).slice(0,3))):shuf(LEVELS[i].w).slice(0,10)).map((x,at)=>({x,at,first:true}));if(!list.length)return go('home');
 const lv=rev?list[0].x.l:i;world(LEVELS[lv].world);const total=list.length;if(rev)S.rev=today();const k0=known(yearWords(LEVELS[lv].g));let q=[...list],cur,v,ok,ghost=0,busy=false,solo=0,res=Array(total).fill(''),missed=[],golds=[],later2=[];
 DU={cur:()=>cur.x,busy:()=>busy,left:()=>[...cur.x.w].filter((_,j)=>!ok[j]).join('')};
 show(bar('<span id="cnt"></span>','home',HEAR,1)+`<div class="game spell scn">${place(LEVELS[lv].world)}<div class="in"><div class="host" id="host"></div><div id="sb"></div><div class="slots big" id="slots" role="status"></div>${kb(list.some(o=>o.x.w.includes("'")))}</div></div>`);SS.mount($('host'));
 const cells=(cls='')=>{$('slots').innerHTML=[...cur.x.w].map((c,j)=>`<span class="${ok[j]?'ok':v[j]?'f':''} ${cls&&!ok[j]?cls:''} ${cls&&ok[j]===2?'flash':''}">${v[j]?esc(v[j]):ghost?`<i>${esc(c)}</i>`:''}</span>`).join('')};
 const count=()=>$('cnt').innerHTML=dots(res,cur.at);
 const next=()=>{if(!q.length)return end();cur=q.shift();cur.miss=0;v=Array(cur.x.w.length).fill('');ok=v.map(()=>0);ghost=0;busy=false;count();$('sb').innerHTML=sentBox(cur.x);cells();hear(cur.x)};
 act={hear:()=>hear(cur.x)};
 keyFn=k=>{if(busy||k==='Enter')return;
  if(k==='Backspace'){for(let j=v.length-1;j>=0;j--)if(v[j]&&!ok[j]){v[j]='';SFX.tick();break}cells();return}
  if(k.length>1)return;const j=v.indexOf('');if(j<0)return;v[j]=tall(cur.x.w,j,k);SFX.tick();cells();if(!v.includes(''))check()};
 const check=()=>{const ww=cur.x.w,all=v.join('')===ww;let gold=false;busy=true;
  if(cur.first&&!cur.seen){cur.seen=1;gold=recall(ww,all,v.join(''));if(all)solo++;else missed.push(ww);if(gold)golds.push(ww);save()}
  v.forEach((c,j)=>{if(!ok[j]&&c===ww[j])ok[j]=2});
  if(all){cells();res[cur.at]=cur.first&&!cur.miss?'a':'b';count();if(cur.first&&cur.miss)q.push({x:cur.x,at:cur.at});
   gold?SFX.gold():SFX.yes();const w=SS.do('yes');if(gold){flash('Golden word!',1);confetti();later(()=>cheer('gold'),500)}else if(!SS.loud(w))later(()=>cheer('yes'),380);later(next,SS.time(w));return}
  cells('bad');SFX.no();const w=SS.do('no');cur.miss++;
  if(cur.miss>2){later(()=>{v=[...ww];ok=v.map(()=>0);cells();res[cur.at]='c';count();later2.push(ww);cheer('skip')},1000);later(next,3600);return}
  later(()=>{v=v.map((c,j)=>ok[j]?c:'');ok=ok.map(o=>o?1:0);if(cur.miss>1)ghost=1;busy=false;cells();hear(cur.x,1)},SS.loud(w)?1700:1100)};
 const end=()=>{const pass=rev||solo>=Math.ceil(total*.7),x={k0,solo,total,missed,golds,parked:later2};
  if(rev){S.gem+=solo*3;S.tix++;warm();save();SFX.win();confetti();return go('result',{i:lv,g:'due',st:starFor(total-solo),gm:solo*3,...x})}
  if(chk){const won=set.filter(j=>!LEVELS[j].w.some(w=>missed.includes(w.w)));set.forEach(j=>{const L=lvl(j);L.chk=1;if(won.includes(j)){L.open=1;L.duel=Math.max(L.duel||0,3);S.tix++;S.gem+=5}});S.gem+=solo;S.fun=treat(set,won);warm();save();if(won.length){SFX.win();confetti()}return go('result',{i:won[0]??i,g:'chk',st:3,gm:solo,won,set,...x})}
  const L=lvl(i),first=pass&&!L.open;if(pass)L.open=1;if(first){S.tix+=2;S.gem+=10}finish(i,'duel',total-solo,solo,3,{...x,pass,caught:first,bonus:first?10:0})};
 next()};
