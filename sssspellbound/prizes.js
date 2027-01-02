/* Real rewards: what a grown-up promises, how a child wins it, and the ticket that shows it was won.
   S.prizes holds {id, t text, k how, n how many, s the day it was set, b where the count began}. How it is won, k:
   (none) n golden words in all. week: Today's 5 finished on n days of one week, and it can be won again every week.
   both: n new golden words between all the children. A shared reward is kept in every child's save, under the same id.
   S.claim and S.given hold the tickets, by id, or id@week for a weekly one. S.goal: the reward this child is aiming for. */
/* Time together and books come first on purpose: rewards close to the learning do least harm to wanting to learn. */
const IDEAS=[['Time together',['Bake something together','A board game, you choose','A bike or scooter ride','An extra bedtime story','A camp-out in the lounge room']],
['Books and making',['A new book you choose','A library trip, you pick every book','A joke book','A craft afternoon','New pencils and paper']],
['You are the boss',['Pick what we have for dinner','Choose the movie on movie night','Choose the music in the car','Swap a job with a grown-up','Stay up 15 minutes later']],
['Out and about',['A trip for ice cream','A swim or a beach trip','A picnic at a new park','A friend over to play','A day out you choose']]];
/* small ideas start as a weekly reward, bigger ones as golden words */
const BIG={'A new book you choose':15,'A craft afternoon':15,'A camp-out in the lounge room':20,'A trip for ice cream':15,'A swim or a beach trip':20,'A friend over to play':20,'A day out you choose':50};
const weekOf=d=>Math.floor((d+3)/7);
const asKid=(id,f)=>{if(id===who.cur)return f();const t=S;S=peek(id);try{return f()}finally{S=t}};
/* change every child's save, for a shared reward */
const allKids=f=>players().forEach(p=>{const s=peek(p.id);f(s);if(p.id===who.cur)save();else{s.u=Date.now();write(slot(p.id),s)}});
const goldAll=()=>players().reduce((n,p)=>n+asKid(p.id,golden),0);
/* the days Today's 5 was finished, right or wrong: turning up is what a weekly reward is for */
const fiveDays=()=>[...(S.dh||[]).filter(h=>h[0]!==S.dc?.d&&h[1].every(w=>h[2][w])).map(h=>h[0]),...(S.dc&&(S.dc.done||S.dc.w.every(w=>S.dc.r[w]))?[S.dc.d]:[])];
const prizeAt=(p,wk=weekOf(today()))=>{const a=p.k==='week'?fiveDays().filter(d=>d>=(p.s||0)&&weekOf(d)===wk).length:p.k==='both'?Math.max(0,goldAll()-(p.b||0)):golden();return{p,a:Math.min(a,p.n),of:p.n,won:a>=p.n,key:p.k==='week'?p.id+'@'+wk:p.id}};
const isDone=o=>!!(S.claim[o.key]||S.given[o.key]);
/* won and no ticket yet. A weekly reward from an earlier week waits too, so nothing won is ever lost */
const readyPrizes=()=>S.prizes.flatMap(p=>p.k==='week'?[...new Set(fiveDays().filter(d=>d>=(p.s||0)).map(weekOf))].map(w=>prizeAt(p,w)):[prizeAt(p)]).filter(o=>o.won&&!isDone(o));
const prizeOf=key=>S.prizes.find(p=>p.id===key.split('@')[0]);
/* tickets a grown-up has not ticked off */
const waitingPrizes=()=>Object.keys(S.claim).filter(k=>!S.given[k]).map(key=>({key,p:prizeOf(key),t:S.claim[key].t||prizeOf(key)?.t})).filter(o=>o.t);
const howWon=(p,done)=>p.k==='week'?`Today’s 5 on ${p.n} day${p.n===1?'':'s'} in one week`:p.k==='both'?`${p.n} new golden words ${players().length>2?'between everyone':'between you both'}`:`${p.n} golden word${p.n===1?'':'s'}${done?'':' in all'}`;
const toGo=o=>o.p.k==='week'?`${o.a} of ${o.of} days this week`:o.p.k==='both'?`${o.a} of ${o.of} together`:`${o.of-o.a} to go`;
const GIFT=(c='#d81b60')=>`<svg viewBox="0 0 48 48" width="48" aria-hidden="true"><path d="M6 20h36v24H6z" fill="${c}"/><path d="M3 13h42v9H3z" fill="${c}"/><path d="M3 20h42v2H3z" fill="rgb(0 0 0/.18)"/><path d="M20 13h8v31h-8z" fill="#ffd23f"/><path d="M24 13C18 2 7 5 12 11q4 3 12 2C30 2 41 5 36 11q-4 3-12 2" fill="none" stroke="#e0a800" stroke-width="3.500" stroke-linejoin="round"/></svg>`;
const GC={week:'#1f78c8',both:'#0f7d4f'};
/* the child's list: won first, then the one they chose, then the nearest */
const aimAt=l=>l.find(o=>o.p.id===S.goal)||[...l].sort((x,y)=>y.a/y.of-x.a/x.of)[0];
function realPrizes(){const won=readyPrizes(),out=waitingPrizes(),l=S.prizes.filter(p=>p.k!=='both'||many()).map(p=>prizeAt(p)).filter(o=>!o.won&&!isDone(o)),aim=aimAt(l),
 rest=l.filter(o=>o!==aim).sort((x,y)=>(x.of-x.a)-(y.of-y.a)),row=o=>`<div class="prize">${GIFT(GC[o.p.k])}<div><b>${esc(o.p.t)}</b><small>${howWon(o.p)}</small></div><button data-do="aim ${o.p.id}">Aim for this</button></div>`;
 return won.map(o=>`<div class="prize won">${GIFT(GC[o.p.k])}<div><b>${esc(o.p.t)}</b><small>You won it!</small></div><button class="go" data-go="ticket ${esc(o.key)}">Get my ticket</button></div>`).join('')
 +out.map(o=>`<div class="prize">${GIFT(GC[o.p?.k])}<div><b>${esc(o.t)}</b><small>Waiting for a grown-up</small></div><button data-go="ticket ${esc(o.key)}">My ticket</button></div>`).join('')
 +(aim?`<div class="aimed"><p>${S.goal===aim.p.id?'You are aiming for':'Nearest reward'}</p><div class="prize">${GIFT(GC[aim.p.k])}<div><b>${esc(aim.p.t)}</b><small>${howWon(aim.p)}</small></div></div><div class="meter" role="img" aria-label="${aim.a} of ${aim.of}"><i style="width:${aim.a/aim.of*100}%"></i></div><p><b>${toGo(aim)}</b></p></div>`:'')
 +rest.slice(0,2).map(row).join('')+(rest.length>2?`<details class="rest"><summary>More rewards: ${rest.length-2}</summary>${rest.slice(2).map(row).join('')}</details>`:'')
 +(won.length||out.length||l.length?'':'<p>Ask a grown-up to add a reward in Settings.</p>')}
/* the ticket: shown the moment a reward is won, and again until a grown-up ticks it off */
V.ticket=key=>{const p=prizeOf(key),c=S.claim[key];if(!p&&!c?.t)return go('rewards');const first=!c;if(first){const v={t:p.t,d:today()};if(p.k==='both')allKids(s=>s.claim[key]??=v);else{S.claim[key]=v;save()}if(S.goal===p.id&&p.k!=='week'){delete S.goal;save()}}
 const t=S.claim[key].t||p.t,d=S.claim[key].d,who1=p?.k==='both'?players().map(callName).join(' and '):many()||me().n?callName(me()):'';world(4);
 show(bar('My ticket','rewards')+`<div class="stage hat tkv" style="flex:1">${place(4)}<div class="in"><div class="host" id="host"></div><div class="tkt"><p>${who1?esc(who1)+' won':'You won'}</p><h1>${esc(t)}</h1><p class="fr">${p?howWon(p,1):''}${d?`${p?'<br>':''}${dayName(d,{day:'numeric',month:'long'})}`:''}</p></div><p class="pillow">${S.given[key]?'Hope you enjoyed it!':'Show this to a grown-up.'}</p>${S.given[key]?'':'<button data-go="parent set">Grown-ups: tick it off</button>'}</div></div>`);
 SS.mount($('host'));if(first){SFX.win();confetti();later(()=>SS.do('proud'),250)}};
/* ---------- For the grown-up: ideas, then how it is won ---------- */
let DR=null;
V.ideas=id=>{if(!grown)return go('gate','set');world(4);const old=S.prizes.find(p=>p.id===id);DR=old?{...old}:null;
 const draw=()=>{if(!DR){show(bar('Add a reward','parent set')+`<div class="in rep ids" style="padding-block:14px 40px"><button class="go" data-do="own">Write my own</button>${IDEAS.map(([h,l],i)=>`<section><h2>${h}</h2><div class="idl">${l.map((t,j)=>`<button data-do="idea ${i} ${j}">${t}</button>`).join('')}</div></section>`).join('')}</div>`);return}
  const k=DR.k||'gold',g=golden(),won=old&&(k==='gold'||k==='both')&&prizeAt(old).won,num=(q,n,max,lab)=>`<input type="number" inputmode="numeric" min="1" max="${max}" id="n-${q}" value="${n}" aria-label="${lab}">`,
   o=(q,h,body)=>`<label class="opt"><input type="radio" name="how" value="${q}" ${k===q?'checked':''}><span><b>${h}</b><br>${body}</span></label>`;
  show(bar(old?'Change reward':'Add a reward','parent set')+`<div class="in rep ids" style="padding-block:14px 40px"><form id="df" class="card"><label for="dt"><b>The reward</b></label><input id="dt" maxlength="80" value="${esc(DR.t)}" autocomplete="off" required>
  ${won?`<p>Already won with ${howWon(old,1)}.</p>`:`<fieldset><legend><b>How is it won?</b></legend>
  ${o('week','A good week',`Finishes Today’s 5 on ${num('week',k==='week'?DR.n:4,7,'Days in the week')} days of the week. Mistakes are fine. It can be won again every week.`)}
  ${o('gold','Golden words',`Turns ${num('gold',k==='gold'&&DR.n>g?DR.n-g:10,200,'More golden words')} more words golden. Each is spelt from memory on three different days.`)}
  ${many()?o('both','All together',`The children turn ${num('both',k==='both'&&old?DR.n:20,400,'Golden words together')} new words golden between them, each at their own level.`):''}</fieldset>`}
  <div class="row"><button class="go">Save</button>${old?'<button type="button" data-do="del">Remove</button>':'<button type="button" data-do="back">Other ideas</button>'}</div></form></div>`);
  document.querySelectorAll('.opt input[type=number]').forEach(i=>i.onfocus=()=>i.closest('.opt').querySelector('[type=radio]').checked=true);
  $('df').onsubmit=e=>{e.preventDefault();const t=$('dt').value.trim();if(!t)return;const q=won?null:document.querySelector('[name=how]:checked').value,v=q&&Math.max(1,Math.min(+$('n-'+q).max,Math.round(+$('n-'+q).value)||1)),was=old?.k||'gold';
   const n=old?{...old,t}:{id:'r'+Date.now().toString(36),t};
   if(q){n.n=q==='gold'?g+v:v;if(q==='gold')delete n.k;else n.k=q;if(!old||q!==was){n.s=today();if(q==='both')n.b=goldAll();else delete n.b}}
   const put=s=>{const j=s.prizes.findIndex(p=>p.id===n.id);j<0?s.prizes.push({...n}):s.prizes[j]={...n};s.pu=Date.now()};
   if(n.k==='both')allKids(put);else{if(was==='both')allKids(s=>{if(s!==S){s.prizes=s.prizes.filter(p=>p.id!==n.id);s.pu=Date.now()}});put(S);save()}
   go('parent','set')}};
 act={own(){DR={t:'',k:'week',n:4};draw();$('dt').focus()},idea(i,j){const t=IDEAS[i][1][j],b=BIG[t];DR=b?{t,n:golden()+b}:{t,k:'week',n:4};draw();scrollTo(0,0)},back(){DR=null;draw();scrollTo(0,0)},
  del(){const cut=s=>{s.prizes=s.prizes.filter(p=>p.id!==id);s.pu=Date.now()};if(old.k==='both')allKids(cut);else{cut(S);save()}go('parent','set')}};draw()};
const prizeRows=()=>`<div id="pl">${S.prizes.map(p=>`<div class="pz"><span><b>${esc(p.t)}</b><small>${howWon(p)}</small></span><button data-go="ideas ${p.id}" aria-label="Change ${esc(p.t)}">Change</button></div>`).join('')||'<p>No rewards yet.</p>'}</div>`;
const givePrize=key=>{const p=prizeOf(key);if(p?.k==='both')allKids(s=>s.given[key]=1);else{S.given[key]=1;save()}};
