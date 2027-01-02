/* Write it down: Sssid says a silly sentence and the child writes all of it, with the spaces, the capital and the full stop.
   Every word in these is on the list, so a sentence is only used once the child has reached all of its words. tools/voice.py records them as "silly". */
const SILLY=`My cat had a bad nest.
The fish had a ship.
My lunch was on the frog!
Mum ran with the fish.
A duck got on the bus.
The frog had a drum.
Did the dog kiss a fish?
My duck fell off the bed.
The dog did a silly dance.
The moon had my food.
I saw a tree in my bed!
The dog said meow at the moon.
A silly baby ate all the cake.
My sister put a fish in the pool.
Mum drove the cake to school.
There is a panther in the car!
Our house ran over the hill.
The happy bee drove a car.
Why did you kiss the frog?
My teacher is a monster.
The snail won the race.
A wasp sat on my toast.
The knight had a rocket on his knee.
A dolphin took my phone.
The queen ate soap for lunch.
A witch lost her purple pencil.
The puppies were swimming in the juice.
Is there an elephant in my pocket?
The turtle and the wasp danced all night.
My brother put a clock on the police horse.
The lamb jumped over the giant apple.
A dragon was scared of the small lamb.
Which monkey is baking the cake?
Who put honey in my shoe today?
The astronaut lost her shirt on the moon.
A turkey was hopping down the chimney.
The fairy put her muffin on a bicycle.
The wolves watched a movie in the kitchen.
The haunted chair ate my breakfast.
The balloon threw a muffin at a bear.
We bought a castle for our kitten.
An enormous snail stopped at the station.
The invisible unicorn was famous.
The thief put a volcano in his pocket.
The chef had an octopus on his forehead.
A poisonous creature ate my scissors.
The magician turned our neighbour into a muffin.
The superhero was nervous about the weather.
My niece caught a submarine with her thumb.
The naughty ghost ate all the furniture.
Is that a kangaroo in your uniform?
A wombat won the beautiful trophy.
The koala is an excellent plumber.
The soldier bought a bouquet for his kangaroo.
We apologise for the enormous yacht.
The desperate plumber ran through the parliament.
A suspicious kookaburra ate my delicious dessert.
The secretary put a telephone in the desert.
The committee saw some geese in pyjamas.
The ancient vegetable was a mystery.
The orchestra ate a marvellous baguette.
The queue for the volcano was necessary.
The dictionary was awkward at the restaurant.
Lightning is an awkward guest at lunch.`.split('\n');
const BYLOW={};WORDS.forEach(x=>{const k=x.w.toLowerCase();if(!BYLOW[k]||x.l<BYLOW[k].l)BYLOW[k]=x});
const plain=w=>w.toLowerCase().replace(/[^a-z']/g,''),spoken=t=>t.split(' ').map(plain),needs=t=>Math.max(...spoken(t).map(w=>BYLOW[w]?.l??999));
const LINES_S=SILLY.map((t,k)=>({t,k,l:needs(t)})).filter(s=>s.l<999);
/* sentences the child is ready for: the hardest word is no further on than this level, newest first and not seen lately */
const lineFor=i=>LINES_S.filter(s=>s.l<=i).sort((a,b)=>(S.wr?.[a.k]||0)-(S.wr?.[b.k]||0)||b.l-a.l);
/* lines up what was written with what was said, so one missing word does not make the rest wrong */
function matchUp(want,got){const a=want.map(plain),b=got.map(plain),n=a.length,m=b.length,far=(p,q)=>{if(p===q)return 0;let r=[...Array(q.length+1).keys()];for(let i=1;i<=p.length;i++){const s=[i];for(let j=1;j<=q.length;j++)s[j]=Math.min(r[j]+1,s[j-1]+1,r[j-1]+(p[i-1]!==q[j-1]));r=s}return Math.min(1.9,.4+1.6*r[q.length]/Math.max(p.length,q.length))},D=[...Array(n+1)].map((_,i)=>[...Array(m+1)].map((_,j)=>i&&j?0:i+j));
 for(let i=1;i<=n;i++)for(let j=1;j<=m;j++)D[i][j]=Math.min(D[i-1][j-1]+far(a[i-1],b[j-1]),D[i-1][j]+1,D[i][j-1]+1);
 const out=Array(n).fill(null);let i=n,j=m,extra=0;while(i||j){if(i&&j&&Math.abs(D[i][j]-D[i-1][j-1]-far(a[i-1],b[j-1]))<1e-9){out[i-1]=got[j-1];i--;j--}else if(i&&Math.abs(D[i][j]-D[i-1][j]-1)<1e-9)i--;else{j--;extra++}}return{out,extra}}
const kbw=()=>`<div class="kb wkb">${keyRows(1,'<button data-k="Shift" class="shf" aria-label="Capital letter" aria-pressed="false">Aa</button>')}<div>${swk()}${['.','?','!'].map(c=>`<button data-k="${c}">${c}</button>`).join('')}<button data-k=" " class="spc">space</button><button data-k="Enter" class="ent">Done</button></div></div>`;
let WD=null;
/* Year 1: hear a short word, see the picture or sentence, spell it, then hear it again. Full sentences stay for children who are ready. */
const year1Write=i=>{const W=LEVELS[i].world,short=choose(i,8,x=>x.w.length<=6),list=(short.length>=3?short:choose(i,3)).slice(0,3);if(list.length<3)return go('snake',i);ahead(list);world(W);let n=0,v,ok,miss,busy=false,errs=0,clean=0,ghost=0;const res=['','',''],x=()=>list[n];
 const cells=(cls='')=>{$('slots').innerHTML=[...x().w].map((c,j)=>`<span class="${ok[j]?'ok':v[j]?'f':''} ${cls&&!ok[j]?cls:''}${miss?boxOf(x(),j):''}">${v[j]?esc(v[j]):ghost?`<i>${esc(c)}</i>`:''}</span>`).join('')};
 show(bar('<span id="cnt"></span>','home',HEAR,1)+`<div class="game spell scn">${place(W)}<div class="in"><div class="host" id="host"></div><div id="sb"></div><div class="slots big" id="slots" role="status"></div>${lineFor(i).length>2?'<button data-do="full">Write the whole sentence</button>':''}${kb(list.some(q=>q.w.includes("'")))}</div></div>`);SS.mount($('host'));
 const next=()=>{if(n>=3)return finish(i,'write',errs,clean,5);v=[...x().w].map(()=>'');ok=v.map(()=>0);miss=0;ghost=0;busy=false;$('cnt').innerHTML=dots(res,n);$('sb').innerHTML=sentBox(x());cells();hear(x());clock(12+3.5*x().w.length,()=>!!WY)};
 const check=()=>{const ww=x().w,all=v.join('')===ww;busy=true;if(S.w[ww]?.s!==today())recall(ww,all,v.join(''));else if(!all)park(ww);if(all){if(!miss)clean++;res[n]='a';$('cnt').innerHTML=dots(res,n);cells();SFX.yes();afterSpell(x());n++;moment(next,1400);return}
  cells('bad');SFX.no();miss++;errs++;const typed=v.join('');
  if(miss>2){park(ww);res[n]='c';later(()=>{v=[...ww];ok=v.map(()=>0);cells();n++;later(next,900)},900);return}
  later(()=>whyShow(x(),typed,()=>{v=v.map(()=>'');ok=v.map(()=>0);if(miss>1)ghost=1;busy=false;cells();hear(x(),1)}),1100)};
 WD={s:()=>x().w,fixing:()=>'',busy:()=>busy};stops.push(()=>WD=null);
 act={hear:()=>hear(x()),full(){go('write',i,'full')}};
 keyFn=k=>{if(WY&&k==='Enter')return act.why();if(busy||k==='Enter')return;if(k==='Backspace'){for(let j=v.length-1;j>=0;j--)if(v[j]&&!ok[j]){v[j]='';SFX.tick();break}cells();return}if(k.length>1)return;const j=v.indexOf('');if(j<0)return;v[j]=tall(x().w,j,k);SFX.tick();cells();if(!v.includes(''))check()};
 next()};
V.write=(i,full)=>{if(year()===1&&full!=='full')return year1Write(i);const list=lineFor(i).slice(0,3);if(list.length<3)return go('snake',i);const W=LEVELS[i].world;world(W);let n=0,txt,up,fix,at1,v,miss,first,busy,errs=0,clean=0,ghost;const res=['','',''],s=()=>list[n],want=()=>s().t.split(' ');
 bank('silly').catch(()=>{});
 const say1=()=>{if(!s())return;again=say1;const c=VOICE.silly?.s[s().k];speak('silly',[c]).then(ok=>{if(!ok)say(s().t,.78)})};
 const tip=t=>{$('tip').innerHTML=t;$('tip').hidden=!t},shift=on=>{up=on;const b=document.querySelector('.shf');if(b){b.setAttribute('aria-pressed',!!on);b.closest('.kb').classList.toggle('up',!!on)}};
 show(bar('<span id="cnt"></span>','home',HEAR,1)+`<div class="game spell scn wrt">${place(W)}<div class="in"><div class="host" id="host"></div><p class="sent pg" id="sb" role="status"></p><p class="tell pillow" id="tip" role="status"></p><div id="kbx"></div></div></div>`);SS.mount($('host'));
 const page=()=>{$('sb').innerHTML=`${esc(txt)}<i class="car"></i>`||''};
 const next=()=>{if(n>=3){save();return finish(i,'write',errs,clean,5)}txt='';fix=null;busy=false;first=true;$('cnt').innerHTML=dots(res,n);$('kbx').innerHTML=kbw();shift(false);page();tip(n?'Write what Sssid says.':'Listen, then write it all down.');say1();clock(40+want().length*9,()=>!!WY||busy)};
 /* what is right stays, and each wrong or missing word becomes a gap to fill */
 const lines=()=>{$('sb').innerHTML=want().map((w,j)=>{const f=fix[j],[a,z]=[w.replace(/[^A-Za-z'].*$/,''),w.replace(/^[A-Za-z']+/,'')];
   const mark=!j&&f.cap?`<b class="nb">${a[0]}</b>${esc(a.slice(1))}`:esc(a);return f.ok?`<span class="yes">${mark}</span>${j===want().length-1&&fix.end?`<b class="nb">${z}</b>`:esc(z)}`:`<span class="gp ${j===at1?'on':''}">${j===at1?[...a].map((c,k)=>`<u>${v[k]?esc(v[k]):ghost?`<em>${esc(c)}</em>`:'&nbsp;'}</u>`).join(''):'&nbsp;'.repeat(a.length*2)}</span>${esc(z)}`}).join(' ')};
 const bare=j=>want()[j].replace(/[^A-Za-z']/g,''),wordOf=j=>BYLOW[plain(want()[j])];
 const goFix=()=>{at1=fix.findIndex(f=>!f.ok);if(at1<0)return win();v=[...bare(at1)].map(()=>'');miss=0;ghost=0;$('kbx').innerHTML=kb(true);lines();tip('');hear(wordOf(at1),1);busy=false};
 const win=()=>{busy=true;(S.wr??={})[s().k]=today();beat();const good=fix.every(f=>f.ok===1);res[n]=good?'a':'b';if(good)clean++;$('cnt').innerHTML=dots(res,n);at1=-1;lines();save();SFX.yes();
  tip(good?(fix[0].cap||fix.end?'Every word is right! Next time, start with a capital and end with a mark.':'Every word is right!'):'All fixed!');const star1=want().map(plain).filter(w=>ALIVE[w]).pop(),w=SS.yes(star1||'');n++;moment(next,Math.max(2300,SS.time(w)))};
 const check=()=>{const got=txt.trim().split(/\s+/).filter(Boolean),{out}=matchUp(want(),got);busy=true;const last=want().at(-1).replace(/^[A-Za-z']+/,'');
  if(got.length*2<want().length){busy=false;tip('There is more to write. Listen again.');return say1()}
  fix=out.map((g,j)=>({ok:g!=null&&plain(g)===plain(want()[j])?1:0,g:g==null?'':plain(g)}));fix[0].cap=!!(txt.trim()[0]&&txt.trim()[0]!==txt.trim()[0].toUpperCase());fix.end=!txt.trim().endsWith(last);
  /* a word spelt inside a sentence is a real test of it. One that was left out is not a spelling mistake */
  const did1=new Set;fix.forEach((f,j)=>{const x=wordOf(j);if(!x||did1.has(x.w)||x.w.length<3||!f.g)return;did1.add(x.w);if(S.w[x.w]?.s!==today())recall(x.w,!!f.ok,f.g);else if(!f.ok)park(x.w)});
  const bad=fix.filter(f=>!f.ok).length;errs+=bad;save();if(!bad)return win();at1=-1;$('kbx').innerHTML='';lines();SFX.no();SS.do('palm');tip(bad===1?'So close! One word to fix.':`${fix.length-bad} of ${fix.length} words are right. Let’s fix the rest.`);later(goFix,1900)};
 WD={s:()=>s().t,fixing:()=>!!fix&&at1>=0?bare(at1):'',busy:()=>busy};stops.push(()=>WD=null);act={hear:()=>fix&&at1>=0?hear(wordOf(at1),1):say1()};
 keyFn=k=>{if(WY&&k==='Enter')return act.why();if(busy)return;
  if(!fix){if(k==='Shift')return shift(!up);if(k==='Enter')return txt.trim()?check():say1();if(k==='Backspace')txt=txt.slice(0,-1);else if(k.length>1||txt.length>90)return;else if(k===' '&&(!txt||txt.endsWith(' ')))return;else txt+=up&&k.length===1?k.toUpperCase():k;if(up)shift(false);if(txt)tip('');SFX.tick();return page()}
  if(k==='Enter'||k==='Shift')return;if(k==='Backspace'){for(let j=v.length-1;j>=0;j--)if(v[j]){v[j]='';SFX.tick();break}return lines()}
  if(k.length>1||!/[a-z']/i.test(k))return;const j=v.indexOf(''),b=bare(at1);if(j<0)return;v[j]=tall(b,j,k.toLowerCase());SFX.tick();lines();if(v.includes(''))return;
  if(v.join('')===b){fix[at1].ok=2;SFX.eat(4);return goFix()}
  miss++;busy=true;SFX.no();document.querySelector('.gp.on')?.classList.add('no');const t=v.join('');
  if(miss>2)return later(()=>{fix[at1].ok=2;cheer('skip');goFix()},900);
  later(()=>whyShow(wordOf(at1),t,()=>{v=v.map(()=>'');if(miss>1)ghost=1;busy=false;lines();hear(wordOf(at1),1)}),900)};
 keyFn.raw=true;next()};
