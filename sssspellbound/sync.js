/* Match my devices: the same progress on iPhone and iPad.
   Every player's save goes into one record, locked on this device with a key made from the family code, then kept online. The store sees only the locked record.
   Names and voice recordings are never put in it. Each device keeps its own full copy, and what comes back is joined to it, never put in its place.
   M = {code, dev: this device, rev: the record last seen, h: a print of what was in it, t: when, gone: 1 when the code stopped working}. */
const STORE='https://sssspellbound-sync.defranceski.workers.dev',MKEY=KEY+'-match',ABC32='0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const canMatch=!window.claude&&!!globalThis.crypto?.subtle;
let M=canMatch?read(MKEY):null,INV=read(MKEY+'-inv'),JOIN=null,syncing=null,syncT;
{const m=/^#match=([\w-]{6,40})$/.exec(location.hash);if(m&&canMatch){INV=m[1];write(MKEY+'-inv',INV);history.replaceState(null,'',location.pathname+location.search)}}
const keepM=()=>{if(M)write(MKEY,M);else try{localStorage.removeItem(MKEY)}catch{}};
const newCode=()=>[...crypto.getRandomValues(new Uint8Array(20))].map(b=>ABC32[b&31]).join('');
/* what a parent types: any case, spaces or dashes, and O, I or L where 0 or 1 is meant */
const tidyCode=s=>String(s).toUpperCase().replace(/O/g,'0').replace(/[IL]/g,'1').replace(/[^0-9A-Z]/g,''),okCode=s=>s.length===20&&[...s].every(c=>ABC32.includes(c)),showCode=s=>s.match(/.{4}/g).join(' ');
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const keysOf=async code=>{const e=new TextEncoder(),m=await crypto.subtle.importKey('raw',e.encode(code),'HKDF',false,['deriveBits','deriveKey']),h=i=>({name:'HKDF',hash:'SHA-256',salt:e.encode(KEY),info:e.encode(i)});
 return{id:hex(await crypto.subtle.deriveBits(h('id'),m,128)),token:hex(await crypto.subtle.deriveBits(h('token'),m,256)),key:await crypto.subtle.deriveKey(h('key'),m,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}};
const through=async(b,s)=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(s)).arrayBuffer());
/* locked = 12 random bytes, then the record. Its first byte says whether it was squeezed */
async function lockUp(t,k){let b=new TextEncoder().encode(t),z=0;if(window.CompressionStream){b=await through(b,new CompressionStream('gzip'));z=1}const p=new Uint8Array(b.length+1);p[0]=z;p.set(b,1);
 const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:new TextEncoder().encode(k.id)},k.key,p)),a=new Uint8Array(12+c.length);a.set(iv);a.set(c,12);let s='';for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(s)}
async function openUp(s,k){const a=Uint8Array.from(atob(s),c=>c.charCodeAt()),p=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:a.subarray(0,12),additionalData:new TextEncoder().encode(k.id)},k.key,a.subarray(12)));
 return JSON.parse(new TextDecoder().decode(p[0]?await through(p.subarray(1),new DecompressionStream('gzip')):p.subarray(1)))}
/* the answer from the store, with its status in s. s is 0 without internet */
async function ask(path,k,method='GET',o){const c=new AbortController,t=setTimeout(()=>c.abort(),15000);
 try{const r=await fetch(STORE+path,{method,signal:c.signal,headers:{...(k?{authorization:'Bearer '+k.token}:{}),...(o?{'content-type':'application/json'}:{})},body:o&&JSON.stringify(o)});return{s:r.status,...await r.json()}}catch{return{s:0}}finally{clearTimeout(t)}}
/* the same text for the same progress, whatever order it was saved in */
const plainText=v=>JSON.stringify(v,(k,x)=>x&&typeof x==='object'&&!Array.isArray(x)?Object.fromEntries(Object.keys(x).sort().map(y=>[y,x[y]])):x);
const stamp=async t=>hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)));
const noClips=m=>Object.fromEntries(Object.entries(m||{}).map(([w,x])=>[w,{u:x.u}]));
/* everything that goes online: no names, no recordings */
const record0=()=>{players().forEach(p=>ledger(peek(p.id),M.dev));return plainText({v:1,who:who.list.map(p=>({id:p.id,x:p.x?1:0})),saves:Object.fromEntries(players().map(p=>[p.id,{...peek(p.id),mine:noClips(peek(p.id).mine)}]))})};
const isKid=id=>/^p[\w]{1,24}$/.test(id);
/* join one child's record to what is here */
function joinKid(id,o){const t=S,was=peek(id);S=was;const clips=was.mine||{};let r=merge(o);r.mine={...r.mine};for(const w in r.mine)if(clips[w]?.c)r.mine[w]={...r.mine[w],c:clips[w].c};S=t;if(id===who.cur)S=r;else mem[id]=r;write(slot(id),r)}
function take(o){for(const p of o.who||[]){if(!isKid(p.id))continue;const me1=who.list.find(q=>q.id===p.id);
  if(p.x){if(me1&&!me1.x&&many()){me1.x=1;me1.n='';if(p.id===who.cur){mem[who.cur]=S;use(players()[0].id)}delete mem[p.id];try{localStorage.removeItem(slot(p.id))}catch{}}else if(!me1)who.list.push({id:p.id,n:'',u:0,x:1});continue}
  if(me1?.x||!o.saves?.[p.id])continue;
  if(!me1){who.list.push({id:p.id,n:'',u:0});mem[p.id]={...blank(),...fair(o.saves[p.id])};write(slot(p.id),mem[p.id])}else joinKid(p.id,o.saves[p.id])}
 write(WHO,who)}
/* only between games, so a record never changes under a word being spelt */
const calm=()=>['home','who','level','book','map','rewards','parent','match','shop','result','bonus','day','hello','gate'].includes(at[0]);
const redraw=()=>{if(['home','who','map','rewards'].includes(at[0]))go(...at)};
async function syncOnce(){if(!M||M.gone||!calm())return;const k=await keysOf(M.code),m=M;let moved=false;
 let r=await ask(`/f/${k.id}?rev=${M.rev||0}`,k);
 for(let i=0;i<5;i++){if(M!==m)return;if(r.s===404){M.gone=1;keepM();return}if(r.s!==200&&r.s!==409||!r.rev)return;
  if(r.body){let o;try{o=await openUp(r.body,k)}catch{return}if(M!==m||!calm())return;take(o);M.rev=r.rev;M.h=await stamp(plainText(o));moved=true;keepM()}
  const t=record0(),h=await stamp(t);if(h===M.h){M.t=Date.now();keepM();break}
  const b=await lockUp(t,k);if(M!==m)return;r=await ask('/f/'+k.id,k,'PUT',{rev:M.rev,body:b});
  if(r.s===200){M.rev=r.rev;M.h=h;M.t=Date.now();keepM();break}}
 if(moved)redraw()}
/* one at a time. A second ask while one is running runs once more after it */
function sync(){clearTimeout(syncT);if(!M||M.gone)return Promise.resolve();if(syncing){syncing.more=true;return syncing.p}const o={};syncing=o;return o.p=syncOnce().catch(()=>{}).then(()=>{syncing=null;const n=$('mst');if(n)n.textContent=matchSays();if(o.more)syncSoon(500)})}
function syncSoon(ms=4000){if(!M||M.gone)return;clearTimeout(syncT);syncT=setTimeout(()=>calm()?sync():syncSoon(),ms)}
saved.push(()=>syncSoon());addEventListener('online',()=>sync());document.addEventListener('visibilitychange',()=>sync());

/* ---------- Settings ---------- */
const matchSays=()=>!M?'':M.gone?'This code no longer works. It was changed or the online copy was deleted. Progress on this device is safe.':M.t?`Matched ${new Date(M.t).toLocaleString([],{weekday:'short',hour:'numeric',minute:'2-digit'})}.`:'Waiting for internet.';
const matchCard=()=>!canMatch?'':`<section id="mt"><h2>Match my devices</h2>${M?`<p id="mst" role="status" style="margin-top:8px">${matchSays()}</p><button data-go="match">${M.gone?'Fix matching':'Family code and options'}</button>`:`<p style="margin-top:8px">Share progress between your iPhone and iPad by itself, whenever there is internet.</p><button class="go" data-go="match">Set up</button>`}</section>`;
const inMatch=(t,h)=>{world(4);show(bar(t,'parent set')+`<div class="in rep match" style="padding-block:18px 40px">${h}</div>`)},tellM=s=>{const n=$('mm2');if(n)n.textContent=s};
const LATE='No internet, or the store is not answering. Nothing has changed. Please try again.';
const field=(id,l,v='')=>`<label class="fl" for="${id}">${l}</label><input id="${id}" value="${esc(v)}" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="40">`;
const says='<p id="mm2" role="status" class="sayb"></p>';
let working=false;
const work=f=>async(...a)=>{if(working)return;working=true;tellM('One moment…');try{await f(...a)}catch{tellM(LATE)}finally{working=false}};
/* start a new record from this device */
const begin=work(async()=>{const code=newCode(),k=await keysOf(code),inv=(INV||$('mi')?.value||'').trim();if(!inv)return tellM('Type the setup code first.');M={code,dev:newDev(),rev:0};let r;
 try{players().forEach(p=>{delete peek(p.id).cn});const t=record0();r=await ask('/new',null,'POST',{invite:inv,id:k.id,token:k.token,body:await lockUp(t,k)});if(r.s===200){M.rev=r.rev;M.h=await stamp(t);M.t=Date.now()}}finally{if(r?.s!==200){M=null;players().forEach(p=>{delete peek(p.id).cn;write(slot(p.id),peek(p.id))})}}
 if(!M)return tellM(r.s===403?'That setup code is not right.':r.s===409?'Matching is already on. Use the family code from your other device.':LATE);
 players().forEach(p=>write(slot(p.id),peek(p.id)));keepM();go('match','new')});
const newDev=()=>'d'+hex(crypto.getRandomValues(new Uint8Array(4)));
/* read the other device's record, then ask which child is which. Nothing here changes until that is answered */
const find=work(async()=>{const code=tidyCode($('mc').value);if(!okCode(code))return tellM('A family code has 20 letters and numbers. Please check it.');const k=await keysOf(code),r=await ask('/f/'+k.id,k);
 if(r.s===404)return tellM('That code does not match anything. Please check each letter.');if(r.s!==200)return tellM(LATE);const o=await openUp(r.body,k);
 JOIN={code,rev:r.rev,o,kids:o.who.filter(p=>!p.x&&isKid(p.id)&&o.saves[p.id])};if(fresh1())return joinUp({});go('match','which')});
/* a device nobody has played on yet */
const fresh1=()=>!many()&&!Object.keys(S.w).length&&!coins();
/* pick: {child here: the same child in the record, or 'new'}. Both devices call their first child p0, so ids alone cannot say who is who */
function joinUp(pick){const J=JOIN,here=players().map(p=>({p,s:peek(p.id)})),empty=fresh1();const list=J.o.who.filter(p=>isKid(p.id)).map(p=>({id:p.id,n:'',u:0,...(p.x?{x:1}:{})})),sv={};let cur;
 for(const q of J.kids)sv[q.id]={...blank(),...fair(J.o.saves[q.id])};
 if(!empty)for(const{p,s}of here){delete s.cn;const to=pick[p.id];if(to!=='new'&&sv[to]){const t=S,far=sv[to],clips=s.mine||{};S=s;const r=merge(far),g=Math.max(s.gem||0,far.gem||0),left=Math.max((s.gem||0)-(s.spent||0),(far.gem||0)-(far.spent||0));S=t;r.gem=g;r.spent=g-left;r.cn=far.cn;r.mine={...r.mine};for(const w in r.mine)if(clips[w]?.c)r.mine[w]={...r.mine[w],c:clips[w].c};sv[to]=r;const e=list.find(q=>q.id===to);e.n=p.n;e.u=p.u;if(p.id===who.cur)cur=to}
  else{const id='p'+Date.now().toString(36)+hex(crypto.getRandomValues(new Uint8Array(3)));list.push({id,n:p.n,u:p.u});sv[id]=s;if(p.id===who.cur)cur=id}}
 for(const{p}of here)try{localStorage.removeItem(slot(p.id))}catch{}
 for(const k in mem)delete mem[k];who={list,cur:cur||J.kids[0].id};for(const id in sv){mem[id]=sv[id];write(slot(id),sv[id])}S=mem[who.cur];write(WHO,who);
 M={code:J.code,dev:newDev(),rev:J.rev,h:''};JOIN=null;keepM();sync();go('match','names')}
const snakePic=o=>SS.ready?SS.pic(o.skin,fitOf(o)):SS.off?hero(o.skin,fitOf(o)):'';
const kidLine=o=>`${snakePic(o)}<span>Year ${year(o)}<small>${Object.values(o.w||{}).filter(r=>r.n).length} words tried</small></span>`;
V.match=(m,x)=>{if(!grown)return go('gate','set');if(!canMatch)return go('parent','set');
 if(m==='which'&&JOIN){inMatch('Who is who?',`<h2>Is this the same child?</h2><p>Your other device has ${JOIN.kids.length===1?'one child':JOIN.kids.length+' children'}. Pick the snake that belongs to each child here.</p>${players().map((p,i)=>`<fieldset class="card wh"><legend>${esc(callName(p))}</legend>${JOIN.kids.map(q=>`<label><input type="radio" name="w${i}" value="${q.id}">${kidLine({...blank(),...JOIN.o.saves[q.id]})}</label>`).join('')}<label><input type="radio" name="w${i}" value="new"><span>Not on the other device</span></label></fieldset>`).join('')}${says}<button class="go" data-do="joinup">Join them</button>`);
  act={joinup(){const o={},seen={};for(const[i,p]of players().entries()){const v=document.querySelector(`[name="w${i}"]:checked`)?.value;if(!v)return tellM(`Please choose for ${callName(p)}.`);if(v!=='new'&&seen[v])return tellM('Two children have the same snake. Each child needs their own.');seen[v]=1;o[p.id]=v}
   if(Object.keys(o).length+JOIN.kids.length-Object.values(o).filter(v=>v!=='new').length>6)return tellM('That makes more than six players. Remove one first.');joinUp(o)}};return}
 if(m==='names'){inMatch('Matched',`<h2>Your devices match</h2><p>Names stay on each device, so please check them here.</p>${players().map((p,j)=>`<div class="card wh nm"><span class="kl">${kidLine(peek(p.id))}</span><input data-n="${p.id}" value="${esc(p.n)}" placeholder="Name" maxlength="14" autocomplete="off" aria-label="Name of player ${j+1}"></div>`).join('')}<button class="go" data-do="ok">Done</button>`);
  const keep=()=>{document.querySelectorAll('[data-n]').forEach(i=>{const p=who.list.find(q=>q.id===i.dataset.n);if(p&&p.n!==i.value.trim()){p.n=i.value.trim().slice(0,14);p.u=Date.now()}});saveWho()};act={ok(){keep();go(many()?'who':'home')}};document.querySelectorAll('[data-n]').forEach(i=>i.onchange=keep);return}
 if(M&&!M.gone){const ask1=(t,b,d)=>`<div class="card"><p>${t}</p><div class="row" style="margin-top:10px"><button data-do="${d}">${b}</button><button class="go" data-go="match">Keep as it is</button></div></div>`;
  inMatch('Match my devices',`${m==='new'?'<h2>Matching is on</h2>':'<h2>Your family code</h2>'}<p class="code" aria-label="Family code">${showCode(M.code)}</p><p>${m==='new'?'On your other device, open Settings, Match my devices, and type this code once. ':''}Keep it private, and write it down. If you lose it and every device, nobody can open the online copy.</p><p id="mst" role="status">${matchSays()}</p>${says}
   ${x==='code'?ask1('Make a new code? The old one stops working, and your other devices need the new one.','Make a new code','recode'):x==='stop'?ask1('Delete the online copy? Matching stops on every device. Progress already on each device stays there.','Stop and delete','wipe'):`<div class="row"><button data-do="now">Match now</button><button data-go="match - code">New code</button><button data-go="match - stop">Stop and delete</button></div>`}`);
  act={now:work(async()=>{await sync();tellM('')}),
   recode:work(async()=>{await sync();if(!M||M.gone)return go('match');const old=await keysOf(M.code),code=newCode(),k=await keysOf(code),t=record0(),r=await ask(`/f/${old.id}/move`,old,'POST',{id:k.id,token:k.token,rev:M.rev,body:await lockUp(t,k)});if(r.s!==200)return tellM(LATE);M={...M,code,rev:r.rev,h:await stamp(t),t:Date.now()};keepM();go('match','new')}),
   wipe:work(async()=>{const k=await keysOf(M.code),r=await ask('/f/'+k.id,k,'DELETE');if(r.s!==200&&r.s!==404)return tellM(LATE);M=null;keepM();players().forEach(p=>{delete peek(p.id).cn;write(slot(p.id),peek(p.id))});go('match')})};return}
 inMatch('Match my devices',`${M?.gone?`<p>${matchSays()}</p>`:''}<section class="card"><h2>This is the first device</h2><p>Progress is locked on this device before it goes online. Names and voice recordings are never sent.</p>${INV?'':`<p>Making a new family code needs a setup code. Matching is only open to families who were given one.</p>${field('mi','Setup code')}`}<button data-do="begin">Make a family code</button></section>
  <section class="card"><h2>Matching is already on another device</h2><p>All you need is the family code. It is in Settings on that device, under Match my devices.</p>${field('mc','Family code')}<button class="go" data-do="find">Find my progress</button></section>${says}`);
 act={find,begin};if($('mc'))$('mc').onkeydown=e=>{if(e.key==='Enter')find()}};
