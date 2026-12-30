/* Two games for older children: Word detective builds a word from its parts, and Find the mistake is the editor's job. */

/* ---------- Word detective ----------
   r: the case, m: what the part means, y: the first school year it suits, note: the one thing worth remembering.
   w: parts joined with + | the clue. ">" gives the spelling when joining changes it, and "~" a tempting wrong join. */
const CASES=[
{r:'happy',m:'glad',y:4,note:'The y turns into i before an ending, unless the ending starts with i.',w:`un+happy | Feeling sad.
happy+ness>happiness~happyness | The feeling you get from good news.
happy+ly>happily~happyly | How a fairy tale ends: ever after.
happy+est>happiest~happyest | More happy than anyone else.`},
{r:'hope',m:'to wish',y:4,note:'The e stays before ful and less, but it goes before ing.',w:`hope+ful | Thinking that things will go well.
hope+less | With no chance at all.
hope+ing>hoping~hopeing | Wishing for something right now.
hope+ful+ly | If all goes well.`},
{r:'act',m:'to do',y:4,note:'Every word here has doing in it.',w:`act+ion | The exciting part of a film.
act+or | A person who plays a part on stage.
act+ive | Always busy and moving.
re+act | To do something because something else happened.
active+ity>activity~activeity | Something fun to do, such as painting.`},
{r:'agree',m:'to think the same',y:4,note:'Nothing is lost when these parts join, so agreement keeps both of its e’s.',w:`dis+agree | To have a different opinion.
agree+ment~agrement | A deal that both sides say yes to.
agree+able | Pleasant and easy to get along with.
dis+agree+ment | A small argument.`},
{r:'appear',m:'to come into sight',y:4,note:'Dis plus appear: one s, two p’s.',w:`dis+appear~dissapear | To vanish from sight.
re+appear | To come back into view.
appear+ance | The way someone looks.
dis+appear+ance | A mystery: someone has gone missing.`},
{r:'press',m:'to push',y:4,note:'Press keeps its double s in every word.',w:`press+ure | What builds up when you keep pushing.
im+press | To make someone say wow.
ex+press | A very fast train.
com+press | To squash something smaller.
ex+press+ion | The look on your face.`},
{r:'form',m:'a shape',y:4,note:'Form keeps its spelling, whatever you put around it.',w:`uni+form | Clothes that are the same for the whole team.
trans+form | To change into a new shape.
in+form | To tell someone what is going on.
per+form | To sing or dance for a crowd.
in+form+ation | Facts about something.`},
{r:'cycle',m:'a wheel or circle',y:4,note:'Cycle is Greek for wheel. The front part counts the wheels.',w:`bi+cycle | It has two wheels.
tri+cycle | It has three wheels.
uni+cycle | It has one wheel, so do not fall off!
motor+cycle | It has two wheels and an engine.
re+cycle | To use something again, round and round.`},
{r:'numbers',m:'counting parts',y:4,note:'Uni is one, bi is two, tri is three, octo is eight and dec is ten.',w:`uni+corn | One horn on its head.
tri+angle | A shape with three corners.
tri+pod | A camera stand with three legs.
octo+pus | A sea creature with eight arms.
dec+ade | A time that lasts ten years.`},
{r:'courage',m:'bravery',y:4,note:'The e stays before ous, to keep the g soft.',w:`courage+ous~couragous | Not afraid of danger.
en+courage | To cheer someone on.
dis+courage | To make someone want to give up.
en+courage+ment | Kind words that help you keep going.`},
{r:'move',m:'to change place',y:4,note:'The e goes before a vowel, but stays before ment.',w:`move+ment~movment | A wave, a step or a wriggle.
re+move | To take something away.
move+ing>moving~moveing | Not staying still.
remove+al>removal~removeal | Taking something away for good.`},
{r:'medic',m:'to heal',y:4,note:'You can hear the hard c in medical. It goes soft in medicine, but the c stays.',w:`medic+ine | You take it when you are sick.
medic+al | To do with doctors and hospitals.
para+medic | They arrive in an ambulance.
medic+ation | Pills and drops from the chemist.`},
{r:'sign',m:'a mark',y:5,note:'The g is silent in sign and design, but it wakes up in signal and signature.',w:`sign+al | A flash or a beep that sends a message.
sign+ature | Your own name, the way only you write it.
de+sign | To plan how something will look.
re+sign | To quit a job.
sign+post | It tells travellers which way to go.`},
{r:'port',m:'to carry',y:5,note:'Port is Latin for carry. Look for it in anything that gets moved.',w:`trans+port | Buses, trains and trams.
ex+port | To send goods out to another country.
im+port | To bring goods in from another country.
port+able | Small enough to carry around.
sup+port | To hold something up, or to help someone.`},
{r:'rupt',m:'to break',y:5,note:'Interrupt has two r’s, because inter ends with r and rupt starts with r.',w:`e+rupt | What a volcano does when it breaks open.
inter+rupt~interupt | To break in while someone is talking.
bank+rupt | With no money left at all.
dis+rupt | To break up a class with silly noises.
ab+rupt | Very sudden, like a snapped twig.`},
{r:'struct',m:'to build',y:5,note:'Struct is Latin for build. Even destruction is building, undone.',w:`con+struct | To build something big.
struct+ure | Something that has been built, such as a bridge.
in+struct | To teach someone, step by step.
de+struct+ion | What a cyclone leaves behind.
con+struct+ion | The noisy site with all the cranes.`},
{r:'spect',m:'to look',y:5,note:'Spect is Latin for look. Glasses used to be called spectacles.',w:`in+spect | To look very closely.
spect+ator | Someone who watches a match.
re+spect | To look up to someone.
spect+acular | Amazing to look at.
spect+acles | An old word for glasses.`},
{r:'dict',m:'to say',y:5,note:'Dict is Latin for say. A dictionary is full of things people say.',w:`pre+dict | To say what will happen before it does.
contra+dict | To say the opposite of someone.
dict+ate | To say words for someone else to write down.
ver+dict | What the jury says at the end of a trial.
dict+ion+ary | Where you look up what words mean.`},
{r:'graph',m:'to write',y:5,note:'Graph is Greek for write or draw. Greek words spell the f sound with ph.',w:`auto+graph | A famous person writes this for a fan.
photo+graph | A picture made with light.
para+graph | A group of sentences.
photo+graph+er | A person with a camera and a job to do.
bio+graph+y | The written story of someone’s life.`},
{r:'scope',m:'to look at',y:5,note:'Tele means far, micro means small and peri means around.',w:`tele+scope | You look at far away planets with it.
micro+scope | You look at tiny things with it.
peri+scope | A submarine crew looks around with it.
stetho+scope | A doctor listens to your heart with it.`},
{r:'phone',m:'a sound',y:5,note:'Phone is Greek for sound. That is why it has ph.',w:`tele+phone | It carries your voice far away.
micro+phone | You sing into it.
mega+phone | It makes your voice enormous.
head+phones | You wear them to listen to music.
saxo+phone | A shiny instrument, made by Mr Sax.`},
{r:'create',m:'to make',y:5,note:'The e at the end goes before a vowel.',w:`create+ive>creative~createive | Full of new ideas.
create+ion>creation~createion | Something you have made.
create+or>creator~createor | The person who made it.
create+ure>creature~createure | Any living animal, or a monster!
re+create | To make something all over again.`},
{r:'sion',m:'decide, explode and friends',y:5,note:'When a doing word ends in de, the de goes and sion takes its place.',w:`decide+sion>decision~decidsion | You make one when you choose.
explode+sion>explosion~explodsion | A very loud bang.
divide+sion>division~dividsion | Sharing into equal groups, in maths.
invade+sion>invasion~invadsion | When an army marches in.
collide+sion>collision~collidsion | When two bikes crash into each other.`},
{r:'ian',m:'a person with a skill',y:5,note:'The c from magic stays, so the ending is cian and never shun.',w:`magic+ian~magition | Someone who pulls rabbits out of hats.
music+ian~musition | Someone who plays in a band.
electric+ian~electrition | Someone who fixes the wires in your house.
optic+ian~optition | Someone who makes your glasses.`},
{r:'not',m:'four ways to say not',y:5,note:'In changes to match the next letter: il before l, ir before r, im before m and p.',w:`il+legal~ilegal | Against the law.
ir+regular~iregular | Not in a steady pattern.
im+possible | It cannot be done.
in+visible | Nobody can see it.
im+patient | Hates waiting.
ir+responsible~iresponsible | Leaves the gate open and lets the dog out.`},
{r:'logy',m:'the study of',y:5,note:'Bio is life, geo is the Earth and zoo is animals.',w:`bio+logy | The study of living things.
geo+logy | The study of rocks and the Earth.
zoo+logy | The study of animals.
techno+logy | Computers, robots and clever machines.
geo+graphy | Learning about countries, rivers and maps.`},
{r:'nation',m:'a country',y:5,note:'Say nation, then national. The a changes its sound, but the spelling stays.',w:`nation+al | Belonging to the whole country.
inter+nation+al | Between many countries.
nation+al+ity | It says which country you belong to.
multi+nation+al | A company that works in many countries.`},
{r:'serve',m:'to help',y:5,note:'The e goes before ice and ant.',w:`serve+ice>service~serveice | What you get from a good waiter.
serve+ant>servant~serveant | Someone who works in a palace.
de+serve | To earn something, such as a rest.
re+serve | To keep a table for later.
ob+serve | To watch closely, like a scientist.`},
{r:'admire',m:'to look up to',y:5,note:'The e goes before a vowel.',w:`admire+able>admirable~admireable | Worth looking up to.
admire+ation>admiration~admireation | The feeling you have for a hero.
admire+er>admirer~admireer | Someone who thinks you are wonderful.
admire+ing>admiring~admireing | Looking at something and loving it.`},
{r:'believe',m:'to think it is true',y:5,note:'There is a lie in believe, and it stays in every word.',w:`believe+able>believable~believeable | Easy to think is true.
un+believable | So amazing that you doubt your eyes.
believe+er>believer~believeer | Someone who is sure that it is true.
dis+belief | The feeling when you cannot accept the news.`}];
CASES.forEach(c=>c.w=c.w.split('\n').map(l=>{const [a,clue]=l.split(' | '),[b,fake]=a.split('~'),[p,to]=b.split('>'),parts=p.split('+');return{parts,w:to||parts.join(''),fake,clue}}));
/* parts that go in front and parts that go behind, for tiles that do not belong */
const FRONT='re un dis in im de pre ex trans inter con sub'.split(' '),BACK='ful less ness ment able ion ous ly ive al er ity'.split(' ');
const casePick=()=>{const y=year(),d=today(),s=c=>S.cs?.[c.r]||0,ok=CASES.filter(c=>c.y<=y);return shuf(ok).sort((a,b)=>(s(a)===d)-(s(b)===d)||s(a)-s(b)||b.y-a.y)[0]};
let CD=null;
V.case=i=>{const F=casePick();if(!F)return go('snake',i);const W=LEVELS[i].world,old=shuf(CASES.filter(c=>c!==F&&S.cs?.[c.r])).slice(0,2);world(W);bank('case'+(VOICE.cases?.[F.r]?.f??0)).catch(()=>{});
 const list=[...F.w.map(o=>({o,c:F})),...old.map(c=>({o:any(c.w),c}))],res=Array(list.length).fill('');let n=0,cur,put,tiles,miss,busy,mode,errs=0,clean=0;(S.cs??={})[F.r]=today();
 show(bar('<span id="cnt"></span>','home',HEAR,1)+`<div class="game spell scn case">${place(W)}<div class="in"><div class="host" id="host"></div><p class="file">Case of <b>${esc(F.r)}</b>: ${esc(F.m)}</p><p class="sent" id="clue"></p><div class="pcs" id="pcs" role="status"></div><p class="tell pillow" id="tip" role="status"></p><div class="ptl" id="ptl"></div><p class="found" id="found"></p></div></div>`);SS.mount($('host'));
 const tip=t=>$('tip').innerHTML=t,o=()=>cur.o,part1=k=>{const c=VOICE.cases?.[cur.c.r],l=c?.[o().w];again=()=>part1(k);if(l)speak('case'+c.f,[l[k]])},say1=()=>part1(0),sayW=()=>part1(1);
 const slots=cls=>$('pcs').innerHTML=o().parts.map((p,j)=>`<span class="${put[j]==null?'':cls&&tiles[put[j]].t!==p?'bad':tiles[put[j]].ok?'ok':'f'}">${put[j]==null?'':esc(tiles[put[j]].t)}</span>`).join('<i>+</i>');
 const draw=()=>{slots();$('ptl').innerHTML=tiles.map((t,j)=>`<button data-do="part ${j}" ${put.includes(j)?'disabled':''} class="${miss>1&&o().parts.includes(t.t)?'hint':''}">${esc(t.t)}</button>`).join('')};
 const next=()=>{if(n>=list.length)return finish(i,'case',errs,clean,2);cur=list[n];miss=0;busy=false;mode='parts';put=o().parts.map(()=>null);
  const have=[...o().parts],fam=shuf(cur.c.w.flatMap(q=>q.parts)),pool=[...fam,...shuf([...FRONT,...BACK])].filter((p,j,a)=>!have.includes(p)&&a.indexOf(p)===j);tiles=shuf([...have,...pool.slice(0,6-have.length)]).map(t=>({t}));
  $('cnt').innerHTML=dots(res,n);$('clue').textContent=o().clue;tip(n?'Which parts make this word?':'You are the detective. Which parts make the word in the clue?');draw();say1();clock(18)};
 const done=()=>{busy=true;beat();res[n]=miss?'b':'a';if(!miss)clean++;$('cnt').innerHTML=dots(res,n);$('pcs').innerHTML=`<span class="all">${esc(o().w)}</span>`;$('ptl').innerHTML='';SFX.yes();SS.do('yes');sayW();tip(n===F.w.length-1||cur.c!==F?`<b>Case note:</b> ${esc(cur.c.note)}`:any(['Case closed.','Solved it.','Sharp work.','Nothing gets past you.']));if(cur.c===F)$('found').innerHTML+=`<b>${esc(o().w)}</b>`;save();const long=n===F.w.length-1||cur.c!==F;n++;later(next,long?5200:2100)};
 const lose=()=>{busy=true;res[n]='c';$('cnt').innerHTML=dots(res,n);$('pcs').innerHTML=`<span class="all">${esc(o().w)}</span>`;$('ptl').innerHTML='';sayW();tip(`It is ${o().parts.map(esc).join(' + ')}: <b>${esc(o().w)}</b>.`);if(cur.c===F)$('found').innerHTML+=`<b>${esc(o().w)}</b>`;n++;later(next,3600)};
 /* two ways to join the parts: only one is spelt right */
 const join=()=>{mode='join';tip('Good. Now, how do they join?');const l=shuf([o().w,o().fake]);$('ptl').innerHTML=l.map(w=>`<button class="jn" data-do="join ${w}">${esc(w)}</button>`).join('')};
 CD={cur:()=>cur,tiles:()=>tiles,busy:()=>busy,mode:()=>mode};stops.push(()=>CD=null);
 act={hear:()=>say1(),part(j){j=+j;if(busy||mode!=='parts'||put.includes(j))return;put[put.indexOf(null)]=j;SFX.tick();draw();if(put.includes(null))return;
   if(put.every((q,k)=>tiles[q].t===o().parts[k])){put.forEach(q=>tiles[q].ok=1);draw();SFX.eat(3);return o().fake?join():done()}
   miss++;errs++;busy=true;SFX.no();SS.do('no');slots(1);if(miss>2)return later(lose,900);const mix=[...put].map(q=>tiles[q].t).sort().join()===[...o().parts].sort().join();
   tip(mix?'Right parts, wrong order.':miss>1?'The gold ones are your suspects.':'Not that one. Read the clue again.');later(()=>{put=put.map((q,k)=>tiles[q].t===o().parts[k]?q:null);put.forEach(q=>q!=null&&(tiles[q].ok=1));busy=false;draw()},900)},
  join(w){if(busy||mode!=='join')return;if(w===o().w)return done();miss++;errs++;SFX.no();[...$('ptl').children].forEach(b=>{if(b.textContent===w)b.disabled=true});tip(esc(cur.c.note))}};
 keyFn=()=>{};next()};

/* ---------- Find the mistake: read, tap the word that is wrong, then spell it right ----------
   Mistakes the child has really made come first. Nothing is read out until the word is found, because the job is to read closely.
   It never touches the spelling record. */
const OOPS=Object.fromEntries('separate:seperate because:becuase friend:freind necessary:neccessary embarrass:embarass government:goverment environment:enviroment beautiful:beautifull different:diffrent interesting:intresting favourite:favrite surprise:suprise library:libary February:Febuary Wednesday:Wensday people:poeple believe:beleive weird:wierd receive:recieve accommodate:accomodate committee:comittee disappoint:dissapoint recommend:reccomend immediately:immediatly parliament:parlament temperature:temprature vegetable:vegtable lightning:lightening twelfth:twelth desperate:desprate average:avrage marvellous:marvelluos organise:orgonise realise:reallise apologise:appologise recognise:reconise memorise:memmorise travelled:travled cancelled:cancled yoghurt:yougurt promise:promiss exercise:excercise bruise:brooze busy:bizzy character:caracter machine:masheen quarter:qarter chaos:kaos anchor:ancor stomach:stumach chorus:corus orchestra:orkestra chemist:kemist medicine:medecine strength:strenth length:lenth calendar:calender popular:populer particular:particuler muscle:mussle ocean:oshun boomerang:bommerang pyjamas:pijamas mosquitoes:mosqitoes geese:geece safari:safarri thermometer:thermomiter spectator:spectater centimetre:centermetre chimney:chimny honey:huney money:muney monkey:munkey donkey:donky fruit:froot colour:coler sign:sighn design:desine sure:shure journey:jurney heart:hart ballet:balay buffet:buffay bouquet:bokay aisle:ile oases:oasises mosque:mosk antique:anteek unique:uneek league:leeg vague:vaig picture:pickture structure:struckture halves:harves calves:carves height:hight weight:wate neighbour:naybour cough:coff dough:doe plough:plow knowledge:nolidge island:iland answer:anser forehead:forhead describe:discribe manuscript:manuscript telescope:telliscope microscope:microscoap automatic:automatick rescue:rescew argue:argew group:groop thorough:thurough souvenir:soovenir tricycle:trycycle bicycle:bycicle triangle:triangel celebrate:cellebrate decorate:decarate multiply:multaply translate:tranzlate technology:tecnology antidote:antedote submarine:submareen internet:internett October:Octobur perfect:perfict dictionary:dictionery secretary:secretery memory:memery category:catagory restaurant:restarant queue:que yacht:yatch soldier:soilder awkward:akward familiar:familar ancient:anchient guarantee:garantee conscience:concience conscious:concious rhythm:rythm tomorrow:tommorow business:buisness address:adress until:untill truly:truely argument:arguement probably:probaly definitely:definately said:siad their:thier parallel:paralell exaggerate:exagerate success:sucess occurred:occured aggressive:agressive minute:minuit through:thruogh thought:thougt enough:enuogh kangaroo:kangeroo koala:kola potatoes:potatos tomatoes:tomatos heroes:heros foreign:foriegn'.split(' ').map(q=>q.split(':')).filter(q=>q[1]));
const TURNS=[[/able$/,'ible'],[/ible$/,'able'],[/ance$/,'ence'],[/ence$/,'ance'],[/ant$/,'ent'],[/ent$/,'ant'],[/cian$/,'tion'],[/tion$/,'sion'],[/sion$/,'tion'],[/cial$/,'tial'],[/tial$/,'cial'],[/cious$/,'tious'],[/tious$/,'cious'],[/ary$/,'ery'],[/ery$/,'ary'],[/ory$/,'ery'],[/ous$/,'us'],[/ful$/,'full'],[/ify$/,'ifie'],[/graph$/,'graf'],[/ph/,'f'],[/^kn/,'n'],[/^wr/,'r'],[/mb$/,'m'],[/([bcdfglmnprst])\1/,'$1'],[/ie/,'ei'],[/ei/,'ie'],[/que$/,'ck'],[/gue$/,'g'],[/([aeioun])ture$/,'$1cher'],[/cture$/,'ckture'],[/ear(?=[lnt])/,'er'],[/ear$/,'air'],[/air/,'are'],[/ight$/,'ite'],[/ai([lnt])$/,'a$1e'],[/ought/,'ort'],[/aught/,'ort'],[/tch/,'ch'],[/dge/,'ge'],[/^sc/,'s'],[/wh/,'w'],[/ea/,'ee'],[/ou(nd|t|d|se)/,'ow$1'],[/own$/,'oun'],[/oa([dtslm])/,'o$1e'],[/ir/,'er'],[/ur/,'er'],[/au/,'or'],[/aw/,'or'],[/oy/,'oi'],[/oi/,'oy'],[/ck/,'k'],[/([bcdfgkpt])le$/,'$1el'],[/ied$/,'yed'],[/ies$/,'ys']];
/* one believable wrong spelling, or nothing */
function slipOf(x){const w=x.w,lo=w.toLowerCase(),good=t=>t&&t.toLowerCase()!==lo&&!RUDE.test(t)&&!/^beer|^ass/i.test(t)&&!BY[t]&&!BY[t.toLowerCase()];
 const mine=(S.w[w]?.x||[]).map(q=>q[1]).filter(t=>good(t)&&t[0].toLowerCase()===lo[0]&&Math.abs(t.length-w.length)<2&&!/(.)\1$/.test(t)&&[...t].filter((c,j)=>c.toLowerCase()!==lo[j]).length<=2&&why(x,t).k!=='guess').pop();
 if(mine)return mine;if(good(OOPS[w]))return OOPS[w];
 const l=TURNS.filter(([a])=>a.test(w)).map(([a,b])=>w.replace(a,b)),h=HUSH[w];if(h&&w.includes(h))l.unshift(w.slice(0,w.lastIndexOf(h))+w.slice(w.lastIndexOf(h)+h.length));return l.find(good)}
const slipFit=x=>!x.own&&x.w.length>3&&!/[ '-]/.test(x.w)&&!!slipOf(x);

let SL=null;
V.slip=i=>{const old=shuf(WORDS.filter(x=>S.w[x.w]?.x?.length&&slipFit(x)&&LEVELS[x.l].g>2)).slice(0,2),own=choose(i,8,slipFit),list=[...new Set([...old,...own,...choose(i,8,slipFit),...shuf(LEVELS.filter(l=>l.g===LEVELS[i].g).flatMap(l=>l.w).filter(slipFit))])].slice(0,6),W=LEVELS[i].world;if(list.length<4)return go('snake',i);ahead(list);world(W);
 const res=Array(list.length).fill('');let n=0,bad,at1,toks,miss,off,busy,v=null,ghost,errs=0,clean=0;const x=()=>list[n];
 show(bar('<span id="cnt"></span>','home',HEAR,1)+`<div class="game spell scn slip">${place(W)}<div class="in"><div class="host" id="host"></div><p class="sent rd" id="sb"></p><div class="slots big" id="slots" role="status"></div><p class="tell pillow" id="tip" role="status"></p><div id="kbx"></div></div></div>`);SS.mount($('host'));
 const tip=t=>{$('tip').innerHTML=t;$('tip').hidden=!t};
 /* the sentence, a button for each word. The marks around a word stay outside it */
 const read=()=>{$('sb').innerHTML=toks.map((t,j)=>`${esc(t.a)}<button data-do="spot ${j}" class="${t.no?'fine':''} ${off>1&&j===at1?'hint':''}">${esc(t.w)}</button>${esc(t.z)}`).join(' ')};
 const cells=cls=>$('slots').innerHTML=v?[...x().w].map((c,j)=>`<span class="${v[j]?cls||'f':''}${miss&&cls!=='ok'?boxOf(x(),j):''}">${v[j]?esc(v[j]):ghost?`<i>${esc(c)}</i>`:''}</span>`).join(''):'';
 const next=()=>{if(n>=list.length)return finish(i,'slip',errs,clean,2);bad=slipOf(x());miss=0;off=0;ghost=0;v=null;busy=false;const s=x().s.trim();at1=-1;
  toks=s.split(/\s+/).map((q,j)=>{const m=/^([^A-Za-z_0-9]*)(.*?)([^A-Za-z_0-9]*)$/.exec(q);if(m[2].includes('___')){at1=j;return{a:m[1],w:m[2].replace(/_+/,bad),z:m[3]}}return{a:m[1],w:m[2],z:m[3]}});
  $('cnt').innerHTML=dots(res,n);$('kbx').innerHTML='';document.querySelector('.slip').classList.remove('typing');cells();read();tip('One word is spelt wrong. Tap it.');clock(14+toks.length)};
 const sent=full=>{$('sb').innerHTML=toks.map((t,j)=>esc(t.a)+(j===at1?full?`<b class="fx">${esc(x().w)}</b>`:`<s>${esc(bad)}</s>`:esc(t.w))+esc(t.z)).join(' ')};
 const type=()=>{v=[...x().w].map(()=>'');document.querySelector('.slip').classList.add('typing');sent();tip('');cells();$('kbx').innerHTML=kb();hear(x(),1);clock(12+3.5*x().w.length,()=>!!WY)};
 const win=()=>{busy=true;beat();met(x().w);save();cells('ok');sent(1);res[n]=miss||off?'b':'a';if(!miss&&!off)clean++;$('cnt').innerHTML=dots(res,n);SFX.yes();const w=SS.yes(x().w);n++;moment(next,Math.max(1500,SS.time(w)))};
 SL={x,bad:()=>bad,at:()=>at1,busy:()=>busy,typing:()=>!!v};stops.push(()=>SL=null);
 act={hear:()=>v?hear(x()):tip('Read it yourself first. That is the job!'),spot(j){j=+j;if(busy||v)return;if(j===at1){SFX.eat(2);return type()}if(toks[j].no)return;toks[j].no=1;off++;errs++;SFX.no();read();tip(off>1?'Look at the gold one. What is wrong with it?':`<b>${esc(toks[j].w)}</b> is right. Keep looking.`)}};
 keyFn=k=>{if(WY&&k==='Enter')return act.why();if(busy||!v||k==='Enter')return;if(k==='Backspace'){for(let j=v.length-1;j>=0;j--)if(v[j]){v[j]='';SFX.tick();break}return cells()}
  if(k.length>1)return;const j=v.indexOf('');if(j<0)return;v[j]=tall(x().w,j,k);SFX.tick();cells();if(v.includes(''))return;
  if(v.join('')===x().w)return win();miss++;errs++;busy=true;cells('bad');SFX.no();SS.do('no');const t=v.join('');
  if(miss>2)return later(()=>{v=[...x().w];cells();sent(1);res[n]='c';$('cnt').innerHTML=dots(res,n);cheer('skip');n++;later(next,2800)},900);
  later(()=>whyShow(x(),t,()=>{v=v.map(()=>'');if(miss>1)ghost=1;busy=false;cells();hear(x(),1)}),1000)};next()};
