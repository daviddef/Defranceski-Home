/* Play together: two players take turns on one device. Each spells words from their own level, so a younger child can win fairly.
   A child's answers go in that child's own record. A grown-up gets hard words, and nothing is saved for them. */
const GROWN='grown',DUO_N=5,DUO_TOP=DUO_N*2;
const HARD=()=>WORDS.filter(x=>LEVELS[x.l].g===5&&x.w.length>7&&!/[ '-]/.test(x.w));
const duoName=id=>id===GROWN?'Grown-up':callName(who.list.find(p=>p.id===id));
const duoSkin=id=>id===GROWN?['coco','none']:(o=>[o.skin,fitOf(o)])(peek(id));
const duoPic=id=>SS.pic(...duoSkin(id));
let duoWas=null,DG=null;
V.duo=()=>{world(3);const P=players(),all=[...P.map(p=>p.id),GROWN];let on=(duoWas||[]).filter(id=>all.includes(id));if(on.length<2)on=P.length>1?P.slice(0,2).map(p=>p.id):[P[0].id,GROWN];
 const draw=()=>{const f=document.activeElement?.dataset?.do;show(bar('Play together','who')+`<div class="stage duo">${place(3)}<div class="in"><p class="tell pillow" role="status">${on.length<2?'Tap one more player.':'Take turns to spell. Everyone gets words from their own level.'}</p><div class="faces">${all.map(id=>`<div><button data-do="sit ${id}" aria-pressed="${on.includes(id)}"><span>${duoPic(id)}</span><b>${esc(duoName(id))}</b><small>${id===GROWN?'Hard words':'Year '+year(peek(id))}</small></button></div>`).join('')}</div><button class="go huge" data-do="start" ${on.length<2?'disabled':''}>Start</button></div></div>`);if(f)document.querySelector(`[data-do="${f}"]`)?.focus()};
 act={sit(id){SFX.pop();if(on.includes(id))on=on.filter(q=>q!==id);else on=[...on.slice(-1),id];draw()},start(){if(on.length<2)return;const l=duoWas&&duoWas.length===2&&on.every(id=>duoWas.includes(id))?[duoWas[1],duoWas[0]]:all.filter(id=>on.includes(id));duoWas=l;go('duogame',l)}};
 keyFn=k=>{if(k==='Enter')act.start()};draw();if(!SS.ready)SS.after=()=>{if(at[0]==='duo')draw()}};
V.duogame=ids=>{const home=who.cur,kid=ids.find(id=>id!==GROWN);stops.push(()=>{DG=null;use(home)});
 /* a child's words are chosen while that child is playing, so their own practice words come up */
 const P=ids.map(id=>{if(id!==GROWN)use(id);return{id,name:duoName(id),list:id===GROWN?shuf(HARD()).slice(0,DUO_N):choose(nowLevel(),DUO_N,x=>x.w.length>1),lv:id===GROWN?LEVELS.length-1:nowLevel(),pts:0,clean:0,res:Array(DUO_N).fill('')}});
 let t=0,p,x,v,ok,miss,busy=true;ahead(P[0].list.flatMap((w,j)=>[w,P[1].list[j]]).filter(Boolean));
 const lane=q=>`<div class="lane${q===p?' on':''}"><b>${esc(q.name)}</b><div class="run"><i style="left:${q.pts/DUO_TOP*100}%">${duoPic(q.id)}</i></div></div>`;
 const track=()=>`<div class="race" role="img" aria-label="${P.map(q=>`${esc(q.name)}: ${q.pts} of ${DUO_TOP} steps`).join('. ')}">${P.map(lane).join('')}</div>`;
 const race=()=>{const o=document.querySelector('.race');if(!o)return;o.setAttribute('aria-label',P.map(q=>`${q.name}: ${q.pts} of ${DUO_TOP} steps`).join('. '));o.querySelectorAll('.run i').forEach((e,j)=>e.style.left=P[j].pts/DUO_TOP*100+'%')};
 /* the device changes hands here, so the next word is not heard or seen until its speller is ready */
 const pass=()=>{const k=t>>1;if(k>=DUO_N)return end();p=P[t%2];hush();TM=null;$('flash').innerHTML='';if(p.id!==GROWN)use(p.id);x=p.list[k];busy=true;world(3);keyFn=q=>{if(q==='Enter')turn()};act={ready:turn};
  show(bar('Play together','duo')+`<div class="stage duo">${place(3)}<div class="in">${track()}<div class="host" id="host"></div><h2 class="pillow">${esc(p.name)}, it’s your turn!</h2><button class="go huge" data-do="ready">I’m ready</button></div></div>`);sit()};
 const sit=()=>{const [skin,hat]=duoSkin(p.id);SS.mount($('host'),{skin,hat})};
 const cells=(cls='')=>{$('slots').innerHTML=[...x.w].map((c,j)=>`<span class="${ok[j]?'ok':v[j]?'f':''} ${cls&&!ok[j]?cls:''}${miss&&!ok[j]?boxOf(x,j):''}">${v[j]?esc(v[j]):''}</span>`).join('')};
 const turn=()=>{v=[...x.w].map(()=>'');ok=v.map(()=>0);miss=0;busy=false;DG={x:()=>x,busy:()=>busy,P,who:()=>p.id};
  show(bar(dots(p.res,t>>1),'duo',HEAR,1)+`<div class="game spell scn duo">${place(3)}<div class="in">${track()}<div class="host" id="host"></div><div id="sb">${sentBox(x)}</div><div class="slots big" id="slots" role="status"></div>${kb(x.w.includes("'"))}</div></div>`);sit();cells();
  act={hear:()=>hear(x)};keyFn=key;hear(x);clock(14+3.5*x.w.length,()=>!!WY)};
 const key=k=>{if(WY&&k==='Enter')return act.why();if(busy||k==='Enter')return;if(k==='Backspace'){const j=v.findLastIndex((c,j)=>c&&!ok[j]);if(j>=0){v[j]='';SFX.tick();cells()}return}
  if(k.length>1)return;const j=v.indexOf('');if(j<0)return;v[j]=tall(x.w,j,k);SFX.tick();cells();if(!v.includes(''))check();else SS.watch(v.indexOf(''),v.length)};
 /* right first time is two steps, right on the second try is one */
 const check=()=>{busy=true;const typed=v.join(''),all=typed===x.w;if(!miss&&p.id!==GROWN)recall(x.w,all,typed);if(!miss&&all)p.clean++;v.forEach((c,j)=>ok[j]=c===x.w[j]?1:0);
  if(all){beat();p.pts+=miss?1:2;p.res[t>>1]=miss?'b':'a';if(p.id!==GROWN)save();cells();race();SFX.yes();const m=SS.yes(x.w);t++;moment(pass,Math.max(1500,SS.time(m)));return}
  if(p.id!==GROWN)save();cells('bad');SFX.no();const m=SS.do('no');
  if(++miss>1){p.res[t>>1]='c';later(()=>{v=[...x.w];ok=v.map(()=>1);cells()},900);t++;later(pass,3200);return}
  later(()=>whyShow(x,typed,()=>{v=v.map(()=>'');ok=v.map(()=>0);busy=false;cells();hear(x,1)}),SS.loud(m)?1700:1100)};
 /* everyone who spelt gets coins for their own words. Winning adds nothing, so it is safe to lose. */
 const end=()=>{hush();TM=null;const [a,b]=P,win=a.pts===b.pts?null:a.pts>b.pts?a:b;for(const q of P)if(q.id!==GROWN){use(q.id);q.gm=q.clean*2+2;S.gem+=q.gm;did('duo',nowLevel());warm();save()}
  p=win||P[0];SFX.win();confetti(win?48:80);act={};keyFn=q=>{if(q==='Enter')go('duo')};
  show(bar('Play together','who')+`<div class="stage duo fin">${place(3)}<div class="in">${track()}<div class="host" id="host"></div><section class="card"><h1>${win?`${esc(win.name)} wins!`:'It’s a draw!'}</h1><ul class="duos">${P.map(q=>`<li><b>${esc(q.name)}</b><span>${q.clean} of ${DUO_N} right first time</span>${q.gm?`<span class="cn">+${q.gm} coins</span>`:''}</li>`).join('')}</ul><div class="row mid"><button class="go" data-go="duo">Play again</button><button data-go="who">Done</button></div></section></div></div>`);sit();later(()=>SS.do('yes'),400);DG={over:1,win:win?.id,P}};
 pass()};
