/* Saving, voice, sounds, and moving between screens. */
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const KEY='sssspellbound-v1',GAP=[0,1,3,14,30];
/* w: each word's record {b:strength 0-4, d:day it is due, t:day last tried, n:tries, m:misses, g:golden, u:updated,
   a:times asked from memory, c:times right first go, x:last wrong tries [day, what was written]}
   days: {day:[right first go, wrong first go]}
   lv: per level {story,potion,snake,cross,jumble,duel: stars; open: beaten}
   A word's record also keeps l:day first learnt, gd:day it turned golden, s:day it was last in any game,
   k:1 if it was right last time and 0 if not, and cl, cd and md: see Practice until secure.
   last: the game finished last {k:game, i:level, d:day}, so Play never offers the same thing twice in a row
   egg: games finished for the egg (3 means ready to hatch), hatch: babies hatched, hday: day of the last one
   spd: how fast the snake goes, 0 to 10. timer: 1 when the clock is on, pace: how much time it gives (1 is normal)
   jk: games since the last joke, joke: the next one to tell
   fit: what the snake has on beside its hat {face,neck,body,prop,ring}, gift: 1 once the free snake is picked
   perf: rounds with no mistakes, five: days with all five right, for the trophies
   fun: the game to play next as a treat after a quick check
   fd: the day each set of lookalike patterns was last played */
const blank=()=>({w:{},lv:{},days:{},gem:0,spent:0,tix:0,used:0,own:{coral:1,none:1,wizard:1},skin:'coral',col:'coral',hat:'wizard',prizes:PRIZES.map(([n,t])=>({id:String(n),n,t})),pu:0,claim:{},given:{},all:false,best:{},egg:0,hatch:0,hday:0,spd:3,pri:{},mine:{},dc:null,dh:[],fit:{},gift:0,perf:0,five:0,sp:{},v:10,u:0});
/* what one go of a bonus game costs. Bonus tickets were a separate reward before version 10: each one left over turned into the coins for one go */
const GO=10;
/* saves from before snakes could be decorated: lime, ocean and berry became free, so coins spent on them come back, and the last colour worn is remembered */
const fair=o=>{if(!o)return o;o.prizes?.forEach?.(p=>p.id??=String(p.n));if(COLOURS.includes(o.skin))o.col=o.skin;if(!(o.v>=9)){const own=o.own||{};o.spent=Math.max(0,(o.spent||0)-(own.lime?20:0)-(own.ocean?30:0)-(own.berry?70:0));if(!o.col)o.col='coral'}
 if(!(o.v>=10)){const c=Math.max(0,(o.tix||0)-(o.used||0))*GO;o.gem=(o.gem||0)+c;if(o.gs!=null)o.gs+=c;o.used=o.tix||0;o.v=10}return o};
/* Players. who.list holds {id, n:name, u:changed, x:removed} and who.cur is the one playing on this device.
   The first player's progress stays under KEY, where it was before there were players, so old saves carry on. */
const WHO=KEY+'-players',FIRST='p0',slot=id=>id===FIRST?KEY:KEY+'-'+id,mem={};
let who={cur:FIRST,list:[{id:FIRST,n:'',u:0}]};
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
{const o=read(WHO);if(o?.list?.some(p=>!p.x)){who=o;if(!who.list.some(p=>p.id===who.cur&&!p.x))who.cur=who.list.find(p=>!p.x).id}}
const players=()=>who.list.filter(p=>!p.x),many=()=>players().length>1,callName=p=>p.n||'Player '+(players().indexOf(p)+1),me=()=>who.list.find(p=>p.id===who.cur);
const peek=id=>id===who.cur?S:mem[id]||={...blank(),...fair(read(slot(id)))};
let S={...blank(),...fair(read(slot(who.cur)))},DB=null,refOf=null,whoRef=null,dbRef=null,dbT,dirty=false;
const local=()=>write(slot(who.cur),S);
/* what else to do after a save */
const saved=[];
function save(){S.u=Date.now();dirty=true;local();push();saved.forEach(f=>f())}
async function send(r,s){dirty=false;try{await r.set({json:JSON.stringify(s)})}catch{if(r===dbRef)dirty=true}}
function push(){if(!dbRef)return;clearTimeout(dbT);dbT=setTimeout(()=>send(dbRef,S),1200)}
function flush(){clearTimeout(dbT);return dirty&&dbRef?send(dbRef,S):null}
const saveWho=()=>{write(WHO,who);whoRef?.set({json:JSON.stringify(who.list)}).catch(()=>{})};
function use(id){if(id===who.cur)return;flush();mem[who.cur]=S;S=peek(id);who.cur=id;dirty=false;dbRef=null;write(WHO,who);if(refOf)attach()}
/* a new player starts in the next colour, so the children can tell their snakes apart */
function addPlayer(n='',s,y=2){const p={id:'p'+Date.now().toString(36)+(Math.random()*1296|0).toString(36),n,u:Date.now()};who.list.push(p);const k=COLOURS,c=k[(players().length-1)%k.length];mem[p.id]=s||{...blank(),prizes:S.prizes.map(q=>({...q})),pu:Date.now(),skin:c,col:c,own:{...blank().own,[c]:1},yr:y,from:START[y-1]};write(slot(p.id),mem[p.id]);saveWho();return p}
async function dropPlayer(id){const p=who.list.find(q=>q.id===id);if(!p||!many())return;const sent=id===who.cur?flush():null;p.x=1;p.n='';p.u=Date.now();if(id===who.cur){dirty=false;use(players()[0].id)}delete mem[id];try{localStorage.removeItem(slot(id))}catch{}saveWho();try{await sent;await refOf?.(id).delete()}catch{}}
/* the same player list on two devices: the newest word on each player wins */
function mergeWho(l){const m=new Map(who.list.map(p=>[p.id,p]));for(const p of l)if(!m.has(p.id)||(p.u||0)>(m.get(p.id).u||0))m.set(p.id,p);const was=who.cur;who.list=[...m.values()];
 for(const p of who.list)if(p.x&&p.id!==was)delete mem[p.id];if(!players().length)who.list[0].x=0;if(me().x)use(players()[0].id);write(WHO,who)}
/* Coins on matched devices. cn = {device: [turn, coins earned, coins spent, perfect rounds]}, and each device writes only its own line,
   so what two devices earn while apart adds up. ledger puts anything new here on this device's line. */
const PURSE=['gem','spent','perf'];
function ledger(s,dev){const cn=s.cn||={},l=cn[dev]||[0,0,0,0],n=PURSE.map((k,i)=>(s[k]||0)-Object.keys(cn).reduce((t,d)=>d===dev?t:t+cn[d][i+1],0));if(n.some((v,i)=>v!==l[i+1]))cn[dev]=[l[0]+1,...n]}
/* two records of one word. The newer one wins, but a day it was learnt or turned golden, and the higher counts, are never lost */
function bestWord(a,b){const[n,o]=(b.u||0)>(a.u||0)?[b,a]:[a,b],r={...o,...n},low=(x,y)=>x&&y?Math.min(x,y):x||y;if(a.g||b.g)r.g=1;for(const k of['l','gd'])if(low(a[k],b[k]))r[k]=low(a[k],b[k]);
 for(const k of['n','m','a','c'])if(a[k]!=null||b[k]!=null)r[k]=Math.max(a[k]||0,b[k]||0);if((n.m||0)<=(o.m||0)&&(o.b||0)>(n.b||0)){r.b=o.b;r.d=Math.max(o.d||0,n.d||0)}return r}
/* two devices: keep the best of both */
function merge(o){fair(o);const n=(o.u||0)>(S.u||0)?o:S,r={...blank(),...n};
 for(const k of['gem','spent','tix','used','perf','five','gift'])r[k]=Math.max(S[k]||0,o[k]||0);
 r.w={...S.w};for(const k in o.w||{}){const a=S.w[k],b=o.w[k];r.w[k]=a?bestWord(a,b):b}
 delete r.cn;if(S.cn){r.cn={...S.cn};if(o.cn){ledger(S,read(KEY+'-match')?.dev||'d');r.cn={...S.cn};for(const d in o.cn)if(!r.cn[d]||o.cn[d][0]>r.cn[d][0])r.cn[d]=o.cn[d];PURSE.forEach((k,i)=>r[k]=Object.values(r.cn).reduce((t,l)=>t+l[i+1],0))}}
 r.lv={};for(const k of new Set([...Object.keys(S.lv),...Object.keys(o.lv||{})])){r.lv[k]={};for(const x of[S.lv[k]||{},o.lv?.[k]||{}])for(const y in x)r.lv[k][y]=Math.max(r.lv[k][y]||0,+x[y])}
 r.hatch=Math.max(S.hatch||0,o.hatch||0);r.hday=Math.max(S.hday||0,o.hday||0);r.egg=Math.max(0,...[S,o].filter(x=>(x.hatch||0)===r.hatch).map(x=>x.egg||0));
 if(S.pl||o.pl){r.pl={...S.pl};for(const k in o.pl||{}){const a=r.pl[k],b=o.pl[k];r.pl[k]=!a||b.t>a.t||b.t===a.t&&(b.md>a.md||b.md===a.md&&b.h.length>a.h.length)?b:a}}
 for(const k of['own','claim','given'])r[k]={...S[k],...o[k]};
 r.days={...S.days};for(const k in o.days||{}){const a=r.days[k]||[0,0],b=o.days[k];r.days[k]=[Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
 /* today's five words: the same list on both devices, so add the answers together. A miss on either one counts */
 {const a=S.dc,b=o.dc;r.dc=!a||!b?a||b||null:a.d!==b.d?(a.d>b.d?a:b):a.w.join()===b.w.join()?{...a,r:Object.fromEntries(a.w.map(w=>[w,a.r[w]==='n'||b.r[w]==='n'?'n':a.r[w]||b.r[w]]).filter(q=>q[1])),f:{...a.f,...b.f},done:a.done||b.done||0}:Object.keys(b.r).length>Object.keys(a.r).length?b:a;
  const m=new Map([...(o.dh||[]),...(S.dh||[])].map(h=>[h[0],h]));r.dh=[...m.values()].filter(h=>h[0]!==r.dc?.d).sort((x,y)=>x[0]-y[0]).slice(-60)}
 r.best={...S.best};for(const k in o.best||{})r.best[k]=Math.max(r.best[k]||0,o.best[k]);
 const p=(o.pu||0)>(S.pu||0)?o:S;r.prizes=p.prizes;r.goal=n.goal;r.pu=p.pu;r.all=p.all;r.pri=p.pri||{};r.mine=p.mine||{};r.skip1=p.skip1;r.from=p.from;r.yr=p.yr;return r}
async function pull(r){const id=who.cur;try{const s=await r.get();if(s.metadata?.fromCache||id!==who.cur)return;if(s.exists)S=merge(JSON.parse(s.data().json));local();return true}catch{}}
/* start saving the current player online, but only once what is there has been read and merged */
async function attach(){const id=who.cur,r=refOf(id);if(await pull(r)&&id===who.cur){dbRef=r;push();if(['home','level','book','map','rewards','who','hello'].includes(at[0]))go(...at);return true}}
async function connect(){try{const c=window.claude;if(!c?.use)return;const [db,user]=await Promise.all([c.use('db'),c.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
 const base='data/users/'+id,w=db.doc(base+'/players'),l=await w.get();if(l.metadata?.fromCache)return;const had=many(),old=l.exists?l.data().json:'[]';mergeWho(JSON.parse(old));whoRef=w;if(JSON.stringify(who.list)!==old&&(many()||l.exists))saveWho();
 refOf=p=>db.doc(base+(p===FIRST?'/save':'/save-'+p));if(await attach())DB=db;if(!had&&many()&&['home','hello'].includes(at[0]))go('who')}catch{}}
document.addEventListener('visibilitychange',()=>{if(document.hidden||dirty||!refOf)return;if(dbRef)pull(dbRef);else attach()});

/* word records */
const rec=w=>S.w[w]||={b:0,d:0,t:0,n:0,m:0,u:0};
const stage=w=>{const r=S.w[w];return !r?0:r.g?3:r.b>0?2:1};
const golden=()=>WORDS.filter(x=>stage(x.w)===3).length,known=l=>l.filter(x=>stage(x.w)>=2).length;
/* the words of this game, and of the two before it (S.lw), so the next game can ask for others */
let nowW=new Set;const lately=w=>nowW.has(w)||S.lw?.[0]?.includes(w)?2:S.lw?.[1]?.includes(w)?1:0;
/* sort words so that the ones just used come last. A word that went wrong today may come back sooner */
const rested=l=>{const d=today(),r=x=>{const q=S.w[x.w],n=lately(x.w);return n>1?3:q?.md===d?0:n||q?.s===d?1+n:0};return shuf(l).sort((a,b)=>r(a)-r(b))};
function met(w){nowW.add(w);const r=rec(w);r.n++;r.s=today();r.u=Date.now()}
/* the last eight tries at a word, oldest first: 1 is right, 0 is wrong */
const mark=(r,ok)=>{r.h=((r.h||'')+(ok?1:0)).slice(-8)};
/* ---------- Practice until secure ----------
   A word that has gone wrong needs clean days before it leaves practice: days it was right with no miss that day.
   One miss needs 1, two to four need 2, five or more need 3. A new miss starts the count again.
   In a word's record cl is the clean days since the last miss, cd the last clean day, md the day of the last miss. */
/* Lines up what the child wrote with the word, so one missing letter does not make every letter after it look wrong.
   w: which letters of the word were right. t: which letters they wrote were right. */
const lineUp=(w,t)=>{const n=w.length,m=t.length,D=Array.from({length:n+1},(_,i)=>Array.from({length:m+1},(_,j)=>i&&j?0:i+j));for(let i=1;i<=n;i++)for(let j=1;j<=m;j++)D[i][j]=Math.min(D[i-1][j-1]+(w[i-1]!==t[j-1]?1:-.01),D[i-1][j]+1,D[i][j-1]+1);
 const o={w:Array(n).fill(false),t:Array(m).fill(false)};for(let i=n,j=m;i&&j;){const hit=w[i-1]===t[j-1];const is=v=>Math.abs(D[i][j]-v)<1e-6;if(is(D[i-1][j-1]+(hit?-.01:1))){if(hit)o.w[i-1]=o.t[j-1]=true;i--;j--}else if(is(D[i-1][j]+1))i--;else j--}return o};
/* the parts of a word: its tricky part, its letter teams, and single letters */
const bits=x=>x.bits||=(()=>{const o=[],hot=[];x.c.forEach(c=>{for(const _ of c.t)hot.push(c.hot)});const S0=new Map;let at=0;x.c.forEach(c=>{if(c.hot)S0.set(at,c.t.length);at+=c.t.length});
 for(let i=0;i<x.w.length;){const t=x.t.find(t=>t.i===i&&!hot.slice(i,i+t.n).some(Boolean)),n=S0.get(i)||(t?t.n:1);o.push(x.w.slice(i,i+n));i+=n}return o})();
/* the parts of a word that were wrong in a try, such as "ai" in rain */
const slips=(x,t)=>{const o=lineUp(x.w,t).w;let at=0;return bits(x).filter(c=>{const a=at;at+=c.length;return o.slice(a,at).includes(false)})};
const CLEAN=m=>m>4?3:m>1?2:m?1:0;
/* records from before clean days were counted: the right answers since the last miss, going by the word's strength */
const cleanOf=(w,r=S.w[w])=>r.cl??(status(w)==='needs'?0:Math.max(1,Math.min(r.b||0,r.h?/1*$/.exec(r.h)[0].length||9:9)));
const owes=w=>{const r=S.w[w];return !r?.m||r.cl==null&&r.g&&r.k!==0?0:Math.max(0,CLEAN(r.m)-cleanOf(w))};
/* Practice letters: a letter, team or tricky part (k) that went wrong in two of its last eight tries, over all words. It clears with clean days, like a word.
   S.pl[k]: h last tries, on 1 while it needs practice, m misses, c clean days, cd last clean day, md last miss, t last try */
const parts=x=>[...new Set(bits(x).map(c=>c.toLowerCase()))],lettersNeed=o=>CLEAN(Math.max(2,o.m));
/* a try with under a third of its letters right is a guess and says little about any one letter */
const wrongParts=(x,t)=>{if(!t)return null;const o=lineUp(x.w,t).w;return o.filter(Boolean).length*3<o.length?null:new Set(slips(x,t).map(c=>c.toLowerCase()))};
/* saves from before this: work it out from the wrong tries that were kept */
function letters(){if(S.pl)return S.pl;const L={};for(const x of WORDS){const r=S.w[x.w];if(!r||!(r.b||r.m))continue;const P=parts(x),yes=Math.max(r.c||0,r.a==null?r.b||0:0);
  for(const k of P){const o=L[k]||={h:'',on:0,m:0,c:0,cd:0,md:0,t:0,y:0,R:[]};o.y+=yes;if(r.t&&status(x.w)!=='needs')o.R.push(r.t)}
  for(const [d,t] of r.x||[]){const b=wrongParts(x,t);b?.forEach(k=>{const o=L[k];if(o){o.m++;o.md=Math.max(o.md,d)}})}}
 for(const k in L){const o=L[k],D=[...new Set(o.R.filter(d=>d>o.md))].sort((a,b)=>a-b);o.on=+(o.m>1&&o.m*4>=o.m+o.y);if(o.on){o.c=D.length;o.cd=D.at(-1)||0;if(o.c>=lettersNeed(o))o.on=0}
  o.h=o.on?'0'.repeat(Math.min(8,o.m)):o.m&&!D.length?'0':'';if(!o.on)o.m=o.c=0;o.t=Math.max(o.md,0,...o.R);delete o.y;delete o.R}
 return S.pl=L}
function markLetters(w,ok,typed){const x=BY[w],bad=!x?null:ok?new Set:wrongParts(x,typed);if(!bad)return;const L=letters(),d=today();
 for(const k of parts(x)){const o=L[k]||={h:'',on:0,m:0,c:0,cd:0,md:0,t:0};o.t=d;o.h=(o.h+(bad.has(k)?0:1)).slice(-8);
  if(bad.has(k)){o.md=d;o.cd=0;o.c=0;if(o.on)o.m++;else{const n=o.h.split('0').length-1;if(n>1){o.on=1;o.m=n}}}
  else if(o.on&&o.md!==d&&o.cd!==d){o.cd=d;if(++o.c>=lettersNeed(o)){o.on=0;o.m=o.c=0;o.h=''}}}}
const practice=()=>new Set(Object.entries(letters()).filter(q=>q[1].on).map(q=>q[0])),hasAny=(x,P)=>P.size>0&&parts(x).some(k=>P.has(k));
/* spelt from memory. A word turns golden after three right answers on three different days, once it needs no more practice. */
function recall(w,ok,typed){nowW.add(w);letters();const r=rec(w),d=today();if(r.m&&r.cl==null&&!(r.g&&r.k!==0)){r.cl=cleanOf(w);r.cd=r.t}const day=S.days[d]||=[0,0];r.n++;r.a=(r.a||0)+1;if(ok)r.c=(r.c||0)+1;else r.x=[...r.x||[],[d,typed]].slice(-6);mark(r,ok);r.s=d;day[ok?0:1]++;r.k=ok?1:0;r.u=Date.now();markLetters(w,ok,typed);let gold=false;
 if(ok){if(r.cl!=null&&r.md!==d&&r.cd!==d){r.cl++;r.cd=d}if(!r.b&&!r.l)r.l=d;if(!r.b||(d>=r.d&&r.t!==d)){r.b=Math.min(4,r.b+1);r.d=d+(r.b===1&&!r.m?3:GAP[r.b]);}if(r.b>=3&&!r.g&&!owes(w)){r.g=1;r.gd=d;gold=true;S.gem+=5}}
 else{r.m++;r.cl=0;r.cd=0;r.md=d;r.b=Math.min(r.b,1);r.d=d+1}
 r.t=d;return gold}
/* three misses in a game: leave the word and bring it back another day */
function park(w){const r=rec(w);letters();r.m++;r.cl=0;r.cd=0;r.md=today();r.k=0;mark(r,0);r.b=Math.min(r.b,1);r.t=r.s=today();r.d=r.t+1;r.u=Date.now();save()}
const due=()=>{const d=today();return pool().filter(x=>{const r=S.w[x.w];return r&&r.t&&(r.d<=d||owes(x.w)>0)&&r.t!==d&&(r.b||r.m)})};
const lvl=i=>S.lv[LEVELS[i].id]||={},open=i=>!!S.lv[LEVELS[i].id]?.open;
/* A level from before the child's own year is checked with a few of its words. If one is wrong the level waits, and Play moves on:
   its missed words come back among other words until they are right, and then its monster is caught. */
/* The child's school year (yr) sets where Play starts (from): the year before, and two years before for Year 5.
   Levels from before that are left out. Levels before their own year begin with a quick check, so known words go fast. */
const START=[1,1,2,3,3],from=(s=S)=>s.from||(s.skip1?2:1),skip=l=>l.g<from(),year=(s=S)=>s.yr||Math.max(2,from(s)),quick=l=>l.g===1||l.g<(S.yr||0);
function setYear(id,y){const s=peek(id);s.yr=y;s.from=START[y-1];s.pu=Date.now();if(id===who.cur)save();else{s.u=Date.now();write(slot(id),s)}}
/* the year whose word list Home and the charts count. On quick checks that is the child's own year, not the one being checked */
const aim=()=>{const L=LEVELS[nowLevel()];return quick(L)&&year()>1?year():L.g};
const waiting=()=>LEVELS.filter(l=>quick(l)&&!skip(l)&&!open(l.i)&&(lvl(l.i).chk||lvl(l.i).story)).map(l=>l.i);
/* Levels added to the game after a child was already past that spot. They must not pull Play back: a quick check of three
   comes by once a day, and any from the child's own year come before the next year starts. */
const begun=l=>open(l.i)||lvl(l.i).chk||lvl(l.i).story,late=()=>{const far=LEVELS.findLastIndex(begun);return LEVELS.filter(l=>/^[yz]/.test(l.id)&&l.i<far&&!skip(l)&&!begun(l))};
const nowLevel=()=>{const L=late(),l=LEVELS.filter(l=>!open(l.i)&&!skip(l)&&!L.includes(l)),n=l.find(l=>quick(l)&&!lvl(l.i).chk&&!lvl(l.i).story)||l[0],o=L.find(l=>!n||!quick(l)&&l.g<n.g);return(o||n||LEVELS.at(-1)).i};
const unlocked=i=>S.all||open(i)||i===nowLevel()||!!(lvl(i).chk||lvl(i).story)||late().includes(LEVELS[i]);
const beaten=()=>LEVELS.filter(l=>open(l.i)).length;
/* The one Play button: old words first, then the next step of the next level. */
/* The puzzle changes from level to level. The scramble comes up most from Year 2 on, where words are longer. */
const canPlay=(g,i)=>{const w=LEVELS[i].w.map(x=>x.w);return g==='jumble'?w.filter(x=>x.length>2).length>4:g==='feed'?!!feedPick():g==='case'?year()>3:g==='write'?lineFor(i).length>2:g==='slip'?year()>2&&LEVELS[i].w.filter(slipFit).length>3:g==='cross'?w.filter(x=>x.length>1&&x===x.toLowerCase()).length>4:true};
const puzzle=i=>{const g=LEVELS[i].g===1?['potion','cross','jumble'][i%3]:i%2?'jumble':i%4?'cross':'potion';return canPlay(g,i)?g:'potion'};
/* where a word is up to: gold, ok (right last time), needs (wrong last time) or none (not tested) */
const status=w=>{const r=S.w[w];if(!r||!(r.b||r.m))return 'none';if(r.g)return 'gold';return !r.b||(r.k==null?r.x?.at(-1)?.[0]===r.t:!r.k)?'needs':'ok'};
const solid=x=>['ok','gold'].includes(status(x.w));
/* The same for practice and for grown-ups, where being right once is not the end of it: part is right last time, but not yet on enough days.
   Levels and monsters go by status, so a child is not held back. */
const stand=w=>{const s=status(w);return s==='none'?s:S.w[w].k===0&&owes(w)?'needs':s==='needs'?s:owes(w)?'part':s},toDo=x=>['needs','part'].includes(stand(x.w));
/* The words a grown-up chose, such as the teacher's list. Up to two come up in each game, whatever level they are from,
   until the grown-up clears them. The words from the game before sit one out, unless few are chosen, so games still differ. */
const chosen=()=>pool().filter(x=>S.pri?.[x.w]!=null),doneP=x=>solid(x)&&!owes(x.w)&&S.w[x.w].t>=S.pri[x.w];
let lastP=[];
function teacher(n,fit=()=>true){const R=new Map(chosen().map(x=>{const q=S.w[x.w]||{};return[x,(lastP.includes(x.w)?50:0)+(q.s===today()?3:0)+(doneP(x)?4:0)-(toDo(x)?3:0)+Math.min(3,q.n||0)+Math.random()*5]})),r=x=>R.get(x),l=chosen().filter(fit).sort((a,b)=>r(a)-r(b)).filter((x,_,a)=>a.length>4||!lastP.includes(x.w)).slice(0,n);lastP=l.map(x=>x.w);return l}
/* The words for a game: mostly this level's, with old words that need another go mixed in.
   Words the child has not seen today come first, so the same word does not keep turning up. The ones saved for Today's 5 wait for it.
   Words with a practice letter come sooner, and one from another level joins each game. */
function choose(i,n,fit=()=>true){const d=today(),L=LEVELS[i],P=practice(),five=new Set(fiveLeft()),fresh=x=>S.w[x.w]?.s!==d&&S.w[x.w]?.t!==d&&!five.has(x.w),
  rank=x=>(fresh(x)?0:solid(x)?40:20)+(five.has(x.w)?30:lately(x.w)*20)+({needs:0,part:1,none:3,ok:6,gold:9})[stand(x.w)]-(hasAny(x,P)?3:0)+Math.min(2,S.w[x.w]?.n||0),
  sort=l=>shuf(l.filter(fit)).sort((a,b)=>rank(a)-rank(b)),own=sort(L.w),
  back=shuf(pool().filter(x=>x.l!==i&&fit(x)&&fresh(x)&&S.w[x.w]&&(toDo(x)||S.w[x.w].t&&S.w[x.w].d<=d))).sort((a,b)=>toDo(b)-toDo(a)),
  near=sort(LEVELS.filter(l=>l.g===L.g&&l.i!==i&&Math.abs(l.i-i)<4&&unlocked(l.i)).flatMap(l=>l.w)).filter(fresh),
  first=teacher(Math.min(2,n),fit),out=[...first,...back.filter(x=>!first.includes(x)).slice(0,Math.max(0,Math.round(n*.4)-first.length))],add=(l,m=n)=>{for(const x of l)if(m>0&&out.length<n&&!out.includes(x)){out.push(x);m--}};
 if(n>3&&P.size)add(sort(LEVELS.filter(l=>l.i!==i&&l.g<=L.g&&!skip(l)&&unlocked(l.i)).flatMap(l=>l.w)).filter(x=>fresh(x)&&hasAny(x,P)),1);
 add(own.filter(fresh));add(near);add(back);add(own);return shuf(out)}
/* The daily challenge: five words a day. A word leaves the list only when it is right first time. One that was missed, or never
   reached, is back the next day with new words to make five. A word that left stays away for three weeks, or until it is wrong in another game.
   A missed day costs nothing. The list is worked out from the day, not by chance, so two devices agree on it.
   S.dc: d day, w words, r answers (y right first time, n missed), f missed words put right the same day, done. S.dh: the days before it. */
const FIVE=5,seeded=(w,d)=>{let h=d*2654435761|0;for(const c of w)h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>13;h=Math.imul(h,1540483477);return(h^h>>>15)>>>0};
function daily(){own();const d=today(),D=S.dc;if(D&&D.d>=d)return D;if(D)S.dh=[...(S.dh||[]).filter(h=>h[0]!==D.d),[D.d,D.w,D.r]].slice(-60);
 const out=D?D.w.filter(w=>BY[w]&&D.r[w]!=='y'):[],left=n=>new Set((S.dh||[]).filter(h=>h[0]>=d-n).flatMap(h=>h[1].filter(w=>h[2][w]==='y'))),new3=left(3),gone=left(21),i=nowLevel(),L=LEVELS[i],
  mix=l=>[...l].sort((a,b)=>seeded(a.w,d)-seeded(b.w,d)),add=(l,not,n=FIVE)=>{for(const x of l){if(out.length>=FIVE||!n)return;if(!not.has(x.w)&&!out.includes(x.w)&&(x.w.length>2||S.pri[x.w]!=null)){out.push(x.w);n--}}},
  P=practice(),fit=l=>mix(l).filter(x=>status(x.w)!=='gold'&&!solid(x)).sort((a,b)=>hasAny(b,P)-hasAny(a,P)||!S.w[a.w]?.n-!S.w[b.w]?.n),near=LEVELS.filter(l=>l.g===L.g&&l.i!==i&&!skip(l));
 add(mix(chosen().filter(x=>!doneP(x))),new3);add(mix(pool().filter(x=>stand(x.w)==='needs')),new3,2);add(mix(pool().filter(x=>stand(x.w)==='part'&&S.w[x.w].t<d)),new3,1);add(fit(L.w),gone);
 add(fit(near.filter(l=>unlocked(l.i)).flatMap(l=>l.w)),gone);add(mix(due()),gone);add(fit(near.filter(l=>l.i>i&&l.i<i+4).flatMap(l=>l.w)),gone);add(mix(LEVELS.filter(l=>!skip(l)&&unlocked(l.i)).flatMap(l=>l.w)),gone);add(mix(WORDS),new3);
 return S.dc={d,w:out,r:{},f:{},done:0}}
/* the words still to ask today */
const fiveLeft=()=>{const D=daily();return D.done?[]:D.w.filter(w=>D.r[w]!=='y'&&!D.f[w])};
/* a treat after each quick check: a different game each time, mostly with words the check did not ask */
const other=(i,not)=>any(['snake','jumble','potion','cross','feed','case','slip','write','write','toot','line'].filter(g=>g!==not&&canPlay(g,i)&&!(year()===1&&g==='write')));
/* the level a crossword is made from: the one the child is up to, or the nearest one before or after it that has enough words */
const crossAt=()=>{const n=nowLevel(),l=LEVELS.map(l=>l.i).filter(i=>unlocked(i)&&canPlay('cross',i)).sort((a,b)=>Math.abs(a-n)-Math.abs(b-n));return l[0]??LEVELS.findIndex((_,i)=>canPlay('cross',i))};
const treat=set=>{const i=any(set);return{g:other(i,S.last?.k),i}};
function step(i){const s=lvl(i),z=puzzle(i),k=S.last?.k;if(quick(LEVELS[i])&&!s.chk&&!s.story)return['duel',i,1];if(!s.story)return['story',i];
 const todo=[!s.snake&&'snake',!s.potion&&!s.cross&&!s.jumble&&z].filter(Boolean);if(todo.length)return[todo.find(g=>g!==k&&(todo.length<2||g===todo[i%2]))||todo[0],i];
 return k==='duel'?[other(i),i]:['duel',i]}
/* A child who has just started learns a rule and plays a game with it before anything is tested. The level keeps its own
   place in the order, so nothing is skipped. From Year 3 on it is a rule from their own year, not one from the years before. */
const fresh=(s=S)=>!s.last&&!Object.keys(s.w).length&&!Object.values(s.lv).some(o=>Object.keys(o).length)&&!s.hatch;
const firstRule=()=>year()>2&&S.yr?LEVELS.find(l=>l.g===year()).i:nowLevel();
function playNext(){if(fresh()){const i=firstRule();S.fun={g:'snake',i};return go('story',i)}if(S.egg>=3)return go('hatch');if(S.jk>=3)return go('joke');if(S.fun)return go(S.fun.g,S.fun.i);const d=today(),n=nowLevel(),W=waiting(),k=S.last?.k;
 /* today's five words, unless the child has done them already. Never the first thing, and never two spelling tests in a row */
 if(S.last?.d===d&&k!=='duel'&&Object.keys(S.days).length&&fiveLeft().length)return go('duel','day');
 /* a crossword once a day, after a spelling test */
 if(S.last?.d===d&&k==='duel'&&S.cwd!==d){const c=crossAt();if(c>=0){S.cwd=d;return go('cross',c)}}
 /* a short round of old words, once a day, but never the first thing */
 if(S.last?.d===d&&k!=='duel'&&S.rev!==d&&due().length>=6)return go('duel','due');
 const L=late().find(quick);if(L&&S.last?.d===d&&k!=='duel'&&S.lt!==d){S.lt=d;return go('duel',L.i,1)}
 if(!W.length||W.includes(n)&&W.length<2)return go(...step(n));
 const front=!W.includes(n);
 if(front&&W.length<4){const s=k!=='story'&&W.find(i=>!lvl(i).story);return s||s===0?go('story',s):go(...step(n))}
 const o=shuf(W).map(step);go(...o.find(q=>q[0]!==k&&q[1]!==S.last?.i)||o.find(q=>q[0]!==k)||o[0])}
const did=(k,i)=>{if(nowW.size){S.lw=[[...nowW],...S.lw||[]].slice(0,2);nowW=new Set}S.last={k,i,d:today()};if(k!=='story')S.jk=(S.jk||0)+1};
/* monsters caught because every word asked from their level is now right */
const settle=()=>waiting().filter(i=>{const l=LEVELS[i].w,t=l.filter(x=>status(x.w)!=='none');if(t.length<3||!t.every(solid))return false;lvl(i).open=1;S.gem+=5;return true});
/* Sssid's egg: three finished games make it ready, and one hatches a day. It never spoils, so a missed day costs nothing. */
const eggOn=()=>S.egg>=3||S.hday!==today(),warm=()=>{if(eggOn())S.egg=Math.min(3,(S.egg||0)+1)};
const coins=()=>S.gem-S.spent;

/* sound: recordings in voice/, played through one audio context. voice.js says where each clip starts. */
const VKEY=KEY+'-voice',HOLD=id=>/^(sfx|jokes|silly|sounds)$/.test(id);
const altReady=()=>typeof VOICE_ALT==='object'&&VOICE_ALT&&VOICE_ALT.n0;
const altOn=()=>altReady()&&read(VKEY)==='alt';
const VP=()=>altOn()?VOICE_ALT:VOICE;
const teachId=id=>!id||id.startsWith('me:')||id.startsWith('alt/')||HOLD(id)?id:altOn()?'alt/'+id:id;
function setVoice(k){write(VKEY,k==='alt'&&altReady()?'alt':'emma');files.clear();banks.clear();fxBuf=null}
let ac;const audio=()=>{if(!ac)try{try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}ac=new(window.AudioContext||window.webkitAudioContext);const c=ac;c.addEventListener('statechange',()=>{if(c===ac&&c.state==='interrupted')stuck=true})}catch{}return ac};
/* unpacking a voice file does not need the live context, so that one can be closed at any time */
const unpack=d=>Promise.race([new Promise((y,n)=>new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,44100).decodeAudioData(d.slice(0),y,n)),wait(8000).then(()=>{throw 0})]);
const mp3=d=>{const b=new Uint8Array(d);return b.length>3&&(b[0]==73&&b[1]==68&&b[2]==51||b[0]==255&&(b[1]&224)==224)};
/* bytes: a file on its way or waiting. A failed download is tried three times. banks: files ready to play */
const files=new Map,banks=new Map,wait=ms=>new Promise(y=>setTimeout(y,ms));
function bytes(id){id=teachId(id);let p=files.get(id);if(p)return p;
 if(id.startsWith('me:')){p=clipGet(id.slice(3));files.set(id,p);p.catch(()=>files.delete(id));return p}
 const get=async()=>{const c=new AbortController,t=setTimeout(()=>c.abort(),45000);try{const r=await fetch(`voice/${id}.mp3`,{priority:'high',credentials:'include',signal:c.signal});if(!r.ok||/text\/html/i.test(r.headers.get('content-type')||''))throw 0;const d=await r.arrayBuffer();if(!mp3(d))throw 0;return d}finally{clearTimeout(t)}};
 p=get().catch(()=>wait(600).then(get)).catch(()=>wait(1500).then(get));files.set(id,p);p.catch(()=>{if(files.get(id)===p)files.delete(id)});return p}
function bank(id){id=teachId(id);let b=banks.get(id);if(b){banks.delete(id);banks.set(id,b);return b}
 b=bytes(id).then(d=>{files.delete(id);return unpack(d)});
 b.catch(()=>{if(banks.get(id)===b)banks.delete(id)});banks.set(id,b);
 /* word files are small, so more of them stay ready than the long ones */
 const small=k=>/w$/.test(k),old=[...banks.keys()].filter(k=>!/^(sfx|extra|sounds)$/.test(k)&&small(k)===small(id));while(old.length>(small(id)?14:6))banks.delete(old.shift());return b}
/* fetch the word files a game is about to need, one at a time and in order, so no word has to wait for its voice */
let aheadN=0;async function ahead(l){const n=++aheadN;for(const id of [...new Set(l.map(x=>x.own?'me:'+x.w:LEVELS[x.l].id+'w'))].slice(0,12)){if(n!==aheadN)return;if(!banks.has(teachId(id)))try{await bytes(id)}catch{}}}
/* A phone can leave the sound switched off or frozen, after a call or another app. True once it really runs. */
let stuck=false;
async function awake(){if(!audio())return false;const live=async()=>{const c=audio();if(c?.state!=='running')return false;const t=c.currentTime;for(let k=0;k<6;k++){await wait(50);if(c.currentTime>t)return c===ac}return false};
 if(await live())return true;try{await Promise.race([audio().resume(),wait(500)])}catch{}if(await live())return true;stuck=true;return false}
/* a note under the bar when the voice is late or silent, with a button to try again */
let again=null;const note=(t,b)=>{const o=$('vo');if(!o)return;const c=document.querySelector('.sent')?.getBoundingClientRect();
 /* never over the sentence, which a child needs most when there is no sound */
 o.style.top=t&&c&&c.top<125&&c.bottom>70?Math.max(c.bottom,$('slots')?.getBoundingClientRect().bottom||0)+10+'px':'';o.innerHTML=t?`<b>${t}</b>${b?`<button id="vb">${b}</button>`:''}`:''};
document.addEventListener('click',e=>{if(e.target.id!=='vb')return;note('');const f=again;f?.()});
function clipAt(buf,[s,len],when,o={}){const n=ac.createBufferSource(),g=ac.createGain();n.buffer=buf;n.playbackRate.value=o.rate||1;g.gain.value=o.vol||1;n.connect(g).connect(ac.destination);n.start(when,Math.max(0,s+(o.shift||0)),len+.1);return n}
/* The other way to play the voice, for a phone where the first way stays silent: the clips are joined into one small sound file
   and played by an ordinary audio tag. viaTag turns on when someone keeps asking to hear a word. */
let viaTag=false,tag=null,tagUrl='';
function joinUp1(l,gap){const R=l[0][0].sampleRate,n=l.map(([,c])=>Math.ceil((c[1]+gap)*R)),N=n.reduce((a,b)=>a+b,Math.ceil(.12*R)),v=new DataView(new ArrayBuffer(44+N*2)),s=(o,t)=>[...t].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));
 s(0,'RIFF');v.setUint32(4,36+N*2,true);s(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,R,true);v.setUint32(28,R*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);s(36,'data');v.setUint32(40,N*2,true);
 let at=Math.ceil(.12*R);l.forEach(([b,c],k)=>{const d=b.getChannelData(0),o=Math.round(c[0]*R),m=Math.min(d.length-o,Math.ceil((c[1]+.1)*R),N-at);for(let i=0;i<m;i++)v.setInt16(44+(at+i)*2,Math.max(-1,Math.min(1,d[o+i]))*32767,true);at+=n[k]});return new Blob([v.buffer],{type:'audio/wav'})}
async function tagPlay(blob){tag||=new Audio;const u=URL.createObjectURL(blob);tag.src=u;if(tagUrl)URL.revokeObjectURL(tagUrl);tagUrl=u;await tag.play()}
/* If the phone cannot unpack the recording, play that clip from the file itself. */
async function playPart(id,part){tag||=new Audio;if(tagUrl){URL.revokeObjectURL(tagUrl);tagUrl=''}tag.src=`voice/${teachId(id)}.mp3`;await new Promise((y,n)=>{tag.onloadedmetadata=y;tag.onerror=()=>n(0)});tag.currentTime=Math.max(0,part[0]);await tag.play();await wait((part[1]+.12)*1000);try{tag.pause()}catch{}}
let sayN=0,playing=[];
/* Play clips one after another with a short breath between them. The first clip starts as soon as its own file is in.
   False means there is no recording to play. shy: say nothing when it fails, for cheers. */
async function speak(id,parts,gap=.42,shy){const n=++sayN;quiet();if(!parts?.every(c=>c?.length>1)||!parts.length)return false;
 const late=shy?0:setTimeout(()=>n===sayN&&note('The voice is loading…'),1800);let end=0,k=0;const all=parts.map(c=>bank(c[2]||id));all.forEach(b=>b.catch(()=>{}));
 try{if(viaTag){const B=await Promise.all(all);if(n!==sayN)return true;clearTimeout(late);if(!shy)note('');const ok=await tagPlay(joinUp1(B.map((b,j)=>[b,parts[j]]),gap)).then(()=>1,e=>e?.name==='AbortError');if(ok)return true;viaTag=false}
  for(;k<parts.length;k++){let b;try{b=await all[k]}catch{if(n!==sayN)return true;if(!k&&!await awake()){if(n===sayN&&!shy)note('The sound is off.','Turn it on');return true}clearTimeout(late);if(!shy)note('');await playPart(parts[k][2]||id,parts[k]);if(n!==sayN)return true;continue}if(n!==sayN)return true;if(!k&&!await awake()){if(n===sayN&&!shy)note('The sound is off.','Turn it on');return true}if(n!==sayN)return true;
  clearTimeout(late);if(!shy)note('');const t=Math.max(end,ac.currentTime+.04);playing.push(clipAt(b,parts[k],t));end=t+parts[k][1]+gap}return true}
 catch{if(n===sayN&&!shy)note('');return n!==sayN||k>0}finally{clearTimeout(late)}}
function quiet(){playing.forEach(p=>{try{p.stop()}catch{}});playing=[];try{tag?.pause();synth?.cancel();TTS?.stop?.()}catch{}}
const hush=()=>{sayN++;aheadN++;note('');quiet()};
/* without a recording: Claude's voice if the page has it, else the device's */
let TTS=null;if(window.claude?.use)window.claude.use('tts').then(t=>{TTS=t},()=>{});
const synth=window.speechSynthesis,nice=v=>(/premium|natural|neural/i.test(v.name+v.voiceURI)?8:/enhanced/i.test(v.name+v.voiceURI)?6:0)+(/en.AU/i.test(v.lang)?3:/en.GB/i.test(v.lang)?2:0)-(/compact|eloquence|espeak/i.test(v.voiceURI)?4:0);
async function say(t,rate=.85){const n=++sayN;quiet();if(TTS)try{await TTS.speak(t,{language:'en',rate});return true}catch(e){if(n!==sayN||e?.code==='viewer_stopped')return true}
 try{const vs=synth.getVoices().filter(v=>/^en/i.test(v.lang));if(!vs.length)return false;const u=new SpeechSynthesisUtterance(t);u.voice=vs.sort((a,b)=>nice(b)-nice(a))[0];u.lang=u.voice.lang;u.rate=rate;synth.speak(u);return true}catch{return false}}
async function hear(x,short){if(x.own)return hearOwn(x);if(year()===1){short=1;showPic(x)}again=()=>hear(x,short);const id=LEVELS[x.l].id,c=VP()[id]?.w[x.w],n=sayN+1;if(c?.length===4){const one=[c[0],c[1],id+'w'];if(await speak(id,short?[one]:[one,c.slice(2),one],.55))return}
 if(n!==sayN)return;const ok=await say(short?x.w:`${x.w}. ${x.s.replace('___',x.w)} ${x.w}.`);if(n+1!==sayN)return;if(!ok)flash(x.w);note('The voice didn’t load.','Try again')}
/* Year 1: hear the word, see a picture when there is one, and hear the word again after spelling */
const picWord=x=>typeof ALIVE!=='undefined'&&!!ALIVE[x.w];
const showPic=x=>{if(year()!==1||!picWord(x)||!$('host')||!SS.ready)return;SS.yes(x.w)};
const afterSpell=x=>{if(year()===1)hear(x,1)};
/* One letter team's sound. VOICE.snd holds real recordings, made by tools/sounds.py. Until one exists the tile still lights up and a note says the sound. */
const hasSnd=k=>VOICE.snd?.[k]?.length>1,sndClip=k=>[...VOICE.snd[k],'sounds'],SAYS={sh:'shh',ch:'ch',th:'a soft blowing sound',dh:'a buzzing sound',f:'f',k:'k',w:'w',kw:'kw',h:'h',ng:'ng',j:'j',n:'n',r:'r',m:'m'};
const glow=(els,s=.9)=>{els=[...els];els.forEach(e=>e.classList.add('lit'));setTimeout(()=>els.forEach(e=>e.classList.remove('lit')),s*1000)};
async function sound(k,els=()=>[]){again=()=>sound(k,els);if(!hasSnd(k)){glow(els());note(`These letters say: ${SAYS[k]}`);const n=sayN;later(()=>n===sayN&&note(''),2600);return}
 const c=sndClip(k);if(await speak('sounds',[c]))glow(els(),c[1])}
/* after a mistake in a letter team: its own sound with the tile lit, then the word again */
async function teamAgain(x,t,els=()=>[]){const id=LEVELS[x.l].id,c=VP()[id]?.w[x.w],k=sndOf(t);if(!hasSnd(k)||c?.length!==4){glow(els());return hear(x,1)}again=()=>teamAgain(x,t,els);
 const s=sndClip(k);if(await speak(id,[s,[c[0],c[1],id+'w']],.35))glow(els(),s[1]);else hear(x,1)}
/* a tap on any letter team tile, in a game or on a page, plays only that sound */
document.addEventListener('click',e=>{const b=e.target.closest?.('.slots .tl,button.tm');const k=b&&/ s-(\w+)/.exec(b.className)?.[1];if(!k)return;
 sound(k,()=>{if(b.matches('button'))return [b];const l=[...document.querySelectorAll('.slots>span')];let i=l.indexOf(b);if(i<0)return [];while(i>0&&!l[i].classList.contains('ta'))i--;const o=[l[i]];while(!l[i].classList.contains('tz')&&l[++i])o.push(l[i]);return o})});
async function tell(i,b){again=()=>tell(i,b);const l=LEVELS[i],n=sayN+1;if(!await speak(l.id,[VP()[l.id]?.b[b]])&&n===sayN){say(b<3?l.beats[b][1]:l.chant,.86);note('The voice didn’t load.','Try again')}}
const CHEER={yes:[0,1,2,3,4,5],no:[6,7,8,9],skip:[10],gold:[11]};
const cheer=k=>{const c=older()?CHEER[k].filter(j=>![3,4,9].includes(j)):CHEER[k];return speak('extra',[VP().extra?.c[c[Math.random()*c.length|0]]],.42,1)};
/* sound effects. The first sound in the file tells how far this browser's decoder shifts it. */
let fxBuf=null,fxShift=0;const fxLoad=()=>fxBuf||bank('sfx').then(b=>{const d=b.getChannelData(0);let i=0;while(i<d.length&&Math.abs(d[i])<.03)i++;fxShift=Math.min(.08,Math.max(-.08,i/b.sampleRate-VOICE.sfx.on));fxBuf=b},()=>{});
function fx(k,o={}){const c=VOICE.sfx?.[k];if(!c)return;if(!fxBuf){fxLoad();return}try{clipAt(fxBuf,c,ac.currentTime,{...o,shift:fxShift-.004}).addEventListener('ended',()=>{})}catch{}}
const any=a=>a[Math.random()*a.length|0],vary=()=>.94+Math.random()*.14;
const SFX={tick:()=>fx('tick',{rate:vary()}),pop:()=>fx('pop'),eat:n=>fx('pluck',{rate:2**([0,2,4,7,9,12,14,16,19,21][Math.min(9,n)]/12)}),yes:()=>fx('yes'),no:()=>fx('no'),win:()=>fx('win'),gold:()=>fx('gold'),
 toot:big=>fx(big?any(['big1','big2']):any(['toot1','toot2','toot3','toot4']),{rate:vary()}),sneeze:()=>fx('sneeze'),thud:()=>fx('thud'),boing:()=>fx('boing'),wobble:()=>fx('wobble'),slide:()=>fx('slide'),burp:small=>fx(small?'burp2':any(['burp1','burp2','burp3']),{rate:vary()}),gulp:()=>fx('gulp'),buzz:()=>fx('buzz'),hiss:()=>fx('hiss',{rate:vary()}),line:k=>fx('s_'+k,{rate:SNAKES[k]?1:SS.pitch||1}),rattle:()=>fx('rattle',{rate:vary()}),splash:()=>fx('splash'),boo:()=>fx('boo'),beep:n=>fx('beep',{rate:2**([0,4,7,12,5,9][n%6]/12)}),twinkle:()=>fx('twinkle'),roar:()=>fx('roar')};
let flT;function flash(t,small){$('flash').innerHTML=`<b class="${small?'sm':''}">${esc(t)}</b>`;clearTimeout(flT);flT=setTimeout(()=>$('flash').innerHTML='',small?1500:2200)}
/* in a game without Sssid on the screen, he pops up to act the word out. Gives back how long that takes. */
function popWord(w){if(!SS.ready||!ALIVE[w]||matchMedia('(prefers-reduced-motion:reduce)').matches){flash(w);return 0}clearTimeout(flT);$('flash').innerHTML=`<div class="popw"><div class="host" id="pop"></div><b>${esc(w)}</b></div>`;SS.mount($('pop'));const ms=SS.time(SS.yes(w));flT=setTimeout(()=>{if($('pop'))$('flash').innerHTML=''},ms+150);return ms}
function confetti(n=36){$('fx').innerHTML=Array.from({length:n},(_,i)=>`<i style="left:${Math.random()*100}vw;top:${-5-Math.random()*20}vh;--dx:${(Math.random()*200-100)|0}px;animation-delay:${Math.random()*.4}s;background:${['#ff4f7b','#ffd23f','#2fb6e8','#8fd62e','#fff'][i%5]}"></i>`).join('');setTimeout(()=>$('fx').innerHTML='',2400)}

/* screens */
const V={};let at=['home'],keyFn=null,act={},stops=[];
const later=(f,ms)=>{const t=setTimeout(f,ms);stops.push(()=>clearTimeout(t));return t};
/* a win: wait for the fun to finish, or for a tap to skip the rest of it */
const moment=(f,ms)=>{let off=()=>{},t,done=0;const run=()=>{if(done)return;done=1;clearTimeout(t);off();f()},tap=e=>{if(e.target.closest?.('.bar,.tools'))return;e.stopPropagation();e.preventDefault();run()};t=later(run,ms);
 later(()=>{if(done)return;document.addEventListener('click',tap,true);off=()=>document.removeEventListener('click',tap,true);stops.push(()=>off())},350)};
function go(v,...a){own();S.gs??=S.gem;stops.forEach(f=>f());stops=[];keyFn=null;act={};hush();$('flash').innerHTML='';at=[v,...a];TM=null;if(v in NAMES)TW=0;V[v](...a);if(v in NAMES)ring();scrollTo(0,0)}
/* A child in Year 4 or up gets a look of their own: sharper shapes, cooler colours, places from the later worlds, and the longer jokes. */
/* the look this child has chosen: 'toon' for the cartoon one */
const toony=()=>S.look!=='real';
const older=()=>year()>3,seen=w=>older()&&w<5?[5,7,6,4,7][w]:w;
const world=q=>{SC.lane=null;const w=seen(q);document.documentElement.classList.toggle('older',older());document.documentElement.classList.toggle('toon',toony());const s=document.documentElement.style,W=WORLDS[w];s.setProperty('--sky',W.sky);s.setProperty('--mid',W.mid);s.setProperty('--deep',W.deep);s.setProperty('--dark',W.ink)};
const show=h=>{$('app').innerHTML=h;ring();SC.wake()};
const ARROW='<svg viewBox="0 0 30 24" width="28" height="22" aria-hidden="true"><path d="M13 3L4 12l9 9M5 12h21" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const bar=(title,back='home',right='<span style="width:64px"></span>',html)=>`<div class="bar"><div class="in"><button class="bk" data-go="${back}" aria-label="Back">${ARROW}</button><b>${html?title:esc(title)}</b>${right}</div></div>`;
/* keys act the moment a finger lands, not when it lifts */
const down=new Map,lift=e=>{const b=down.get(e.pointerId);if(b){down.delete(e.pointerId);setTimeout(()=>b.classList.remove('dn'),70)}};
document.addEventListener('pointerdown',e=>{if(e.button!==0)return;let b=e.target.closest?.('button[data-k]');const k=!e.target.closest?.('.swk')&&e.target.closest?.('.kb');
 if(k&&!b){let best=1e9;for(const q of k.querySelectorAll('button')){const r=q.getBoundingClientRect(),d=Math.hypot(Math.max(r.left-e.clientX,0,e.clientX-r.right),Math.max(r.top-e.clientY,0,e.clientY-r.bottom));if(d<best){best=d;b=q}}}
 if(b&&!b.disabled){e.preventDefault();if(k){lift(e);b.classList.add('dn');down.set(e.pointerId,b)}keyFn?.(b.dataset.k)}});
for(const n of['pointerup','pointercancel'])document.addEventListener(n,lift);
/* Close the sound for good. The next touch opens a new one. An iPhone only wakes its sound again when the last one has closed,
   so a new one must never open while the old one is still there. */
const shut=()=>{const o=ac;quiet();ac=null;stuck=false;try{if(navigator.audioSession)navigator.audioSession.type='auto'}catch{}try{o?.close()?.catch(()=>{})}catch{}};
/* phones only allow sound after a touch */
/* An iPhone can go silent after another app was open, and still say it is running. So the sound closes when the game comes back, and
   starts afresh on the first touch, and when someone asks to hear a word again within a few seconds. */
let earAt=0,earN=0;
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(ac)stuck=true}else if(stuck)shut()});addEventListener('pageshow',e=>{if(e.persisted&&ac)shut()});
document.addEventListener('pointerup',e=>{if(!e.target.closest?.('.ear[data-do=hear]'))return;const t=Date.now();earN=t-earAt<8000?earN+1:0;earAt=t;if(earN)stuck=true;if(earN>1){viaTag=true;/* a tag must first play inside a touch */tagPlay(joinUp1([[{sampleRate:8000,getChannelData:()=>new Float32Array(800)},[0,.05]]],0)).catch(()=>{})}
 if(earN>1)setTimeout(()=>{if(earAt!==t)return;note('No sound? Turn the volume up.');setTimeout(()=>{if($('vo')?.textContent.startsWith('No sound'))note('')},5000)},1200)},true);
for(const n of['pointerup','touchend','click','keydown'])document.addEventListener(n,e=>{if(stuck&&ac){shut();
  /* the later events of the same touch open the new one. In the snake game the speaker answers as the finger goes down, so the word is said again */
  if(n==='pointerup'){if(e.target.closest?.('#tools .ear'))setTimeout(()=>act.hear?.(),120);return}}if(audio()&&ac.state!=='running')ac.resume?.();if(!fxBuf&&!banks.has('sfx')){fxLoad();bank('extra').catch(()=>{})}},true);
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;
 if(b.dataset.go){const [v,...a]=b.dataset.go.split(' ');go(v,...a.map(x=>/^\d+$/.test(x)?+x:x))}
 else if(b.dataset.k!=null){if(!e.detail)keyFn?.(b.dataset.k)}
 else if(b.id==='play')playNext();
 else if(b.classList.contains('clk'))flipClock();
 else if(b.classList.contains('swk'))swapKeys();
 else if(b.dataset.do){const [f,...a]=b.dataset.do.split(' ');act[f]?.(...a)}});
document.addEventListener('keydown',e=>{if(!keyFn||e.ctrlKey||e.metaKey||e.altKey||e.target.tagName==='INPUT')return;const k=e.key;
 if(keyFn.raw&&k!=='Enter'&&k.length===1){if(e.target.tagName==='BUTTON')e.target.blur();e.preventDefault();const c=k==='’'?"'":k;if(/^[a-z'.?! ]$/i.test(c))keyFn(c)}
 else if(k==='Enter'||k===' '){if(e.target.tagName==='BUTTON')return;e.preventDefault();keyFn('Enter')}
 else if(/^Arrow/.test(k)||k==='Backspace'){e.preventDefault();keyFn(k)}
 else if(/^[a-z'’]$/i.test(k))keyFn(k==='’'?"'":k.toLowerCase())});
/* letters only: answers check themselves. Drawn once per game, so a fast typist never loses a key. */
const RUB='<button data-k="Backspace" class="rub" aria-label="Rub out"><svg viewBox="0 0 30 24" width="30"><path d="M10 3h17v18H10L2 12z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M14 8l8 8M22 8l-8 8" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg></button>';
/* two ways to lay the letters out, remembered for each child: like a computer, or in alphabet order. Vowels have their own colour. */
const keyFor=c=>`<button data-k="${c}"${'aeiou'.includes(c)?' class="vw"':''}>${c}</button>`;
const swk=()=>`<button class="swk" aria-label="${S.abc?'Use the computer keyboard order':'Put the letters in alphabet order'}">${S.abc?'qwe':'abc'}<svg viewBox="0 0 24 10" width="22" aria-hidden="true"><path d="M5 1L1 5l4 4M1 5h22M19 1l4 4-4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
const keyRows=(ap,first)=>(S.abc?['abcdefghij','klmnopqrs','tuvwxyz']:['qwertyuiop','asdfghjkl','zxcvbnm']).map((r,i)=>`<div>${i===2?first:''}${[...r].map(keyFor).join('')}${i===1&&ap?keyFor("'"):''}${i===2?RUB:''}</div>`).join('');
const kb=ap=>`<div class="kb" data-ap="${ap?1:''}">${keyRows(ap,swk())}</div>`;
function swapKeys(){S.abc=S.abc?0:1;save();SFX.pop();const k=document.querySelector('.kb');if(!k)return;const up=k.classList.contains('up'),wide=k.classList.contains('wkb'),t=document.createElement('div');t.innerHTML=wide?kbw():kb(k.dataset.ap);k.innerHTML=t.firstElementChild.innerHTML;if(up)k.querySelector('.shf')?.setAttribute('aria-pressed','true');k.querySelector('.swk')?.focus({preventScroll:true})}
/* names and days keep their capital: a letter typed where a capital belongs turns tall by itself */
const tall=(w,j,k)=>w[j]&&w[j]!==w[j].toLowerCase()?k.toUpperCase():k;
/* one dot for each word: green for right first go, gold for right in the end, grey for another day */
const dots=(res,now)=>`<span class="dots" role="img" aria-label="${res.filter(Boolean).length} of ${res.length} done">${res.map((r,i)=>`<i class="${r||''} ${i===now?'on':''}"></i>`).join('')}</span>`;
/* a word with each letter team on its own coloured tile, and its tricky letters marked if hot is set */
const teamed=(x,hot,P)=>{const H=[];x.c.forEach((c,k)=>{for(const _ of c.t)H.push(hot&&c.hot?k:-1)});const seen=new Set,h=LEVELS[x.l].heart;
 const run=(a,b)=>{let o='';for(let i=a,j;i<b;i=j){for(j=i+1;j<b&&H[j]===H[i];j++);const t=esc(x.w.slice(i,j));o+=H[i]<0?t:`<mark${h&&!seen.has(H[i])?' class="h"':''}>${t}</mark>`;seen.add(H[i])}return o};
 const span=(a,b)=>{let o='',i=a;for(const t of x.t)if(t.i>=a&&t.i+t.n<=b){o+=run(i,t.i)+`<span class="tm t-${t.c}">${run(t.i,t.i+t.n)}</span>`;i=t.i+t.n}return o+run(i,b)};
 /* a ring around each practice letter, stretched over the whole team if it is part of one */
 const G=[];if(P?.size){let at=0;for(const c of bits(x)){let a=at,b=at+=c.length;if(!P.has(c.toLowerCase()))continue;for(const t of x.t)if(t.i<b&&t.i+t.n>a){a=Math.min(a,t.i);b=Math.max(b,t.i+t.n)}if(G.length&&a<G.at(-1)[1])G.at(-1)[1]=Math.max(b,G.at(-1)[1]);else G.push([a,b])}}
 let o='',i=0;for(const [a,b] of G){o+=span(i,a)+`<span class="pl">${span(a,b)}</span>`;i=b}return o+span(i,x.w.length)};
const hotWord=x=>teamed(x,1),ringWord=(x,P)=>teamed(x,1,S.w[x.w]?.a||S.w[x.w]?.m?P:null);
/* for the boxes in a game: which team a letter is in, and whether it is joined to the next box */
const joined=(x,j)=>{const t=x.t.find(t=>j>=t.i&&j<t.i+t.n);return t?` tl t-${t.c} s-${sndOf(t)}${j===t.i?' ta':''}${j===t.i+t.n-1?' tz':''}`:''};
/* Hints on the empty boxes: letters that team up share one box, and vowels are blue like the keyboard.
   They show while a word is new or was wrong last time, and again after a mistake. A first try that counts for the report never has them. */
/* y is the vowel in words with no other, such as my and fly */const vowelAt=(w,a,n=1)=>(/[aeiou]/i.test(w)?/^[aeiou]+$/i:/^y$/i).test(w.slice(a,a+n));
const boxOf=(x,j)=>joined(x,j)||(vowelAt(x.w,j)?' vb':''),needsBox=(x,miss)=>miss>0||!solid(x);
const boxTip=()=>{if($('vo')?.textContent)return;if(S.bx)return;S.bx=1;save();const t='Joined boxes make one sound. Blue boxes are vowels.';note(t);setTimeout(()=>{if($('vo')?.textContent===t)note('')},6000)};
const saysIt=s=>/^b(lows|uzz)/.test(s)?s:`says <b>${s}</b>`;
/* the recording a letter team uses (qu shares its colour with wh, but not its sound), and a tile that plays it */
const sndOf=t=>t.say==='kw'?'kw':t.c,tile=(t,k=t.k)=>`<button class="tm t-${t.c} s-${sndOf(t)}" aria-label="${hasSnd(sndOf(t))?`Hear the sound of ${t.k}`:`${t.k}, ${t.say}`}">${k}</button>`;
const teamSays=x=>x.t.length?`<span class="ts">${x.t.slice(0,2).map(t=>`${tile(t)} ${saysIt(t.say)}`).join(' &nbsp; ')}</span>`:'';
const gapText=x=>x.own?'Your own word':esc(x.s).replace('___','<b aria-label="gap">_____</b>');
const clueLong=x=>(x.s||'').replace('___',x.w).split(/\s+/).filter(Boolean).length>6;
const sentBox=x=>{if(year()!==1||x.own)return `<p class="sent" id="sent">${gapText(x)}</p>`;
 if(picWord(x))return `<p class="sent y1" id="sent">Listen, then spell.</p>`;
 if(clueLong(x))return `<p class="sent y1" id="sent"><b>Listen, then spell.</b><small>${gapText(x)}</small></p>`;
 return `<p class="sent" id="sent">${gapText(x)}</p>`};
/* the speaker lives in the top corner of every spelling game */
const clockIcon='<svg viewBox="0 0 40 40" width="30" aria-hidden="true"><circle cx="20" cy="22" r="13" fill="#fffdf4" stroke="currentColor" stroke-width="3.500"/><path d="M20 14v8l5 4M16 4h8M20 4v5" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const HEAR=`<span class="rt"><button class="clk" aria-label="Clock" aria-pressed="false">${clockIcon}<b id="secs"></b></button><button class="ear" data-do="hear" aria-label="Hear it again"><svg viewBox="0 0 30 30" width="32"><path d="M3 11h6l8-7v22l-8-7H3z" fill="currentColor"/><path d="M21 10q4 5 0 10M24.5 6q7 9 0 18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg></button></span>`;
const stars=n=>'★'.repeat(n)+`<span style="opacity:.28">${'★'.repeat(3-n)}</span>`;
