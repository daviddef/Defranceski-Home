/* Sssid's One Line, from the family's own game TraceLine!: draw one thin line, anywhere on an open board, without crossing it.
   The line is Sssid, and it goes exactly where the finger goes. Here it has to catch the letters of the word, in order.
   Crossing the line, or taking the finger off, does not end the round as it does in TraceLine!: a crossing springs him back to his
   last letter. Other letters and rocks are only in the way, and nothing here is a spelling mistake. */
const HOP=5,cross2=(a,b,c,d)=>{const o=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);return o(a,b,c)*o(a,b,d)<0&&o(c,d,a)*o(c,d,b)<0};
/* put the letters anywhere in the box, as far apart as they will go, so there is always a way between them */
function scatter(n,x0,y0,x1,y1,r){let best=null,bd=-1;for(let z=0;z<40;z++){const P=[];let low=1e9;for(let k=0;k<n;k++){let b=null,m=-1;for(let q=0;q<14;q++){const p=[x0+Math.random()*(x1-x0),y0+Math.random()*(y1-y0)],e=P.length?Math.min(...P.map(o=>Math.hypot(o[0]-p[0],o[1]-p[1]))):999;if(e>m){m=e;b=p}}P.push(b);if(k)low=Math.min(low,m)}if(low>bd){bd=low;best=P}if(z>8&&bd>r*3.6)break}return best}
/* deal out the places so that straight lines from him through the letters, in order, do not cross and mostly miss the rest: then there is always a way */
function untangle(P,s,n,r){let best=P,low=1e9;for(let z=0;z<500&&low>0;z++){const q=shuf(P),way=[s,...q.slice(0,n)];let bad=0;for(let a=1;a<way.length;a++){for(let b=1;b<a-1;b++)if(cross2(way[a-1],way[a],way[b-1],way[b]))bad+=10;const [x,y]=way[a-1],dx=way[a][0]-x,dy=way[a][1]-y,m=dx*dx+dy*dy;for(const o of [s,...q]){if(o===way[a]||o===way[a-1])continue;const t=((o[0]-x)*dx+(o[1]-y)*dy)/m;if(t>0&&t<1&&Math.hypot(x+dx*t-o[0],y+dy*t-o[1])<r+12)bad++}}if(bad<low){low=bad;best=q}}return best}
let LN=null;
V.line=i=>{const k=seen(LEVELS[i].world),fits=x=>x.w===x.w.toLowerCase()&&/^[a-z]+$/.test(x.w)&&x.w.length>1&&unitsOf(x).length<10,list=choose(i,5,fits);ahead(list);world(k);
 show(bar('<span id="cnt"></span>','home',`<button class="ear" data-do="back" aria-label="Go back one letter"><svg viewBox="0 0 28 26" width="28" aria-hidden="true"><path d="M5 9A10 10 0 1 1 4 15M5 2v7h7" fill="none" stroke="#1b1f2a" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"/></svg></button>${HEAR}`,1)+`<div class="game slith oneline"><canvas id="cv" tabindex="0" aria-label="Letters on an open board. Draw with a finger, or steer with the arrow keys."></canvas><div class="in"><div class="hd"><div id="sb"></div><div class="slots" id="slots" role="status"></div></div></div><p class="tell pillow" id="tip" role="status"></p></div>`);
 const START='Draw from Sssid to each letter.',cv=$('cv'),area=cv.parentElement,g=cv.getContext('2d'),d=Math.min(2,devicePixelRatio||1),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let tall=0;$('slots').innerHTML='<span></span>';for(const q of list){$('sb').innerHTML=sentBox(q);tall=Math.max(tall,$('sb').offsetHeight)}$('sb').style.minHeight=tall+'px';$('tip').textContent=START;
 const box=area.getBoundingClientRect(),w=box.width,h=Math.max(260,innerHeight-box.top-scrollY),top=$('slots').getBoundingClientRect().bottom-box.top+8,low=h-$('tip').offsetHeight-22;area.style.height=h+'px';cv.width=w*d;cv.height=h*d;cv.style.width=w+'px';cv.style.height=h+'px';
 const res=Array(list.length).fill(''),x=()=>list[n],W=WORLDS[k],skin=SKINS[S.skin]||SKINS.coral,look=SS.ready?SS.top(S.skin,fitOf(S)):headImg();
 let n=0,U,T,G,L,marks,need,miss,bad,busy,errs=0,clean=0,t0=0,shake=0,ang=-Math.PI/2,Q=[],back=0,out=0,oops=null,pops=[],on=false,idle=0,last=null,R=28,H=46,said=0;
 const tip=t=>{$('tip').innerHTML=t;said=t0},head=()=>L.at(-1),slots=()=>{let a=0;$('slots').innerHTML=U.map((u,j)=>{const at=a;a+=u.length;return`<span class="${j<need?'ok'+(u.length<2?joined(x(),at):''):needsBox(x(),bad||miss>1)?(u.length<2?boxOf(x(),at):unitBox(x(),at,u.length)):''} ${u.length>1?'w':''}">${j<need?esc(u):u.length>1?'&nbsp;'.repeat(u.length*2):''}</span>`}).join('')};
 const word=()=>{U=unitsOf(x());need=0;miss=0;bad=0;busy=false;out=0;back=0;oops=null;pops=[];Q=[];on=false;idle=0;last=null;const D=LEVELS[i].d,y=year(),size=Math.min(3,(U.length>4)+(y>2||D>12?1:0)+(y>3?1:0)),wrong=wrongUnits(x(),1+size),room=()=>Math.sqrt((w-20)*(low-top)/N)*.27;let rocks=size>1?size-1:0,gems=3,N=U.length+wrong.length+rocks+gems+1;
  /* on a small phone, a long word gets fewer things in the way */
  while(room()<24&&(rocks||wrong.length>1||gems)){if(rocks)rocks--;else if(wrong.length>1)wrong.pop();else gems--;N--}R=Math.max(20,Math.min(34,room()));H=R*1.75;const P=scatter(N,R+14,top+R+8,w-R-14,low-R-6,R);
  /* he starts from the lowest free place, near the thumb */
  const s0=P.reduce((a,p,j)=>p[1]>P[a][1]?j:a,0),[sx,sy]=P.splice(s0,1)[0];const O=untangle(P,[sx,sy],U.length,R);T=[...U.map(u=>({u})),...wrong.map(u=>({u})),...Array.from({length:rocks},()=>({rock:1}))].map((t,j)=>({...t,x:O[j][0],y:O[j][1],p:Math.random()*7}));G=O.slice(T.length).map(([a,b])=>({x:a,y:b,p:Math.random()*7}));
  L=[[sx,sy]];marks=[1];ang=-Math.PI/2;$('cnt').innerHTML=dots(res,n);$('sb').innerHTML=sentBox(x());slots();tip(START);hear(x());clock(24+U.length*6,()=>busy)};
 const spring=t=>{Q=[];on=false;back=marks.at(-1);shake=1;SFX.boing();SFX.slide();tip(t)};
 const wall=t=>{if(last===t)return;last=t;t.hit=1;SFX.boing();if(t.rock)return tip('A rock is in the way. Go around it.');miss++;if(miss===3){errs++;bad=1;slots()}tip(`<b>${esc(t.u)}</b> is not next. Go around it.`)};
 /* one short step towards a point. False when he can not get any closer */
 const step=(fx,fy)=>{const a=head(),m=Math.hypot(fx-a[0],fy-a[1]);if(m<HOP*.8)return false;const s=Math.min(1,HOP/m);let p=[a[0]+(fx-a[0])*s,a[1]+(fy-a[1])*s];
  for(const t of T){if(t.got)continue;const r=t.rock?R*.95:R,q=Math.hypot(p[0]-t.x,p[1]-t.y);if(!t.rock&&t.u===U[need]){if(q<r+4){L.push(p);t.got=1;need++;miss=0;last=null;marks.push(L.length);slots();SFX.eat(need);pops.push({x:t.x,y:t.y,a:1});if(need===U.length)win();else tip(need===U.length-1?'One more letter!':'Yes! What comes next?');return !busy}continue}
   /* slide around whatever is in the way */
   if(q<r+5){wall(t);const f=(r+5.2)/(q||1);p=[t.x+(p[0]-t.x)*f,t.y+(p[1]-t.y)*f]}}
  p=[Math.max(8,Math.min(w-8,p[0])),Math.max(top,Math.min(h-8,p[1]))];if(Math.hypot(p[0]-a[0],p[1]-a[1])<HOP*.3)return false;
  for(let j=L.length-6;j>0;j--)if(cross2(a,p,L[j-1],L[j])){oops={x:a[0],y:a[1],a:1};spring('Tangled! Sssid can’t cross himself.');return false}
  if(last&&Math.hypot(p[0]-last.x,p[1]-last.y)>R+26)last=null;L.push(p);for(const s of G)if(!s.got&&Math.hypot(s.x-p[0],s.y-p[1])<24){s.got=1;SFX.gold();pops.push({x:s.x,y:s.y,a:1})}ang=Math.atan2(p[1]-a[1],p[0]-a[0]);return true};
 const win=()=>{busy=true;Q=[];on=false;beat();met(x().w);if(!bad)clean++;res[n]=bad?'b':'a';$('cnt').innerHTML=dots(res,n);SFX.yes();if(G.length&&G.every(s=>s.got)){S.gem++;save();confetti();tip('<b>All the sparkles!</b> One extra coin.')}else tip(any(['Lovely line!','Smooth!','Sssuper!','What a wriggle!']));
  later(()=>{out=.001;SFX.slide()},500);later(()=>{const ms=popWord(x().w);moment(()=>{$('flash').innerHTML='';if(++n<list.length)word();else finish(i,'line',errs,clean,2)},ms||800)},1600)};
 const undo=()=>{if(busy||back)return;Q=[];on=false;if(L.length<=marks.at(-1)+Math.ceil(R/HOP)+3&&need){need--;marks.pop();T.filter(t=>t.got).sort((a,b)=>Math.hypot(a.x-head()[0],a.y-head()[1])-Math.hypot(b.x-head()[0],b.y-head()[1]))[0].got=0;slots()}back=marks.at(-1);SFX.slide()};
 const at=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 cv.onpointerdown=e=>{e.preventDefault();if(busy||back)return;const p=at(e),a=head();if(Math.hypot(p[0]-a[0],p[1]-a[1])>Math.max(58,H*1.3)){idle=9;return tip('Start from Sssid’s head.')}cv.setPointerCapture?.(e.pointerId);on=true;Q=[p]};
 cv.onpointermove=e=>{if(!on)return;for(const q of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e])Q.push(at(q))};cv.onpointerup=cv.onpointercancel=()=>{on=false;idle=0;last=null};
 const run=dt=>{idle=on?0:idle+dt;if(back){const m=Math.max(1,Math.ceil(dt*Math.max(260,(L.length-back)*5)));for(let q=0;q<m&&L.length>back;q++)L.pop();if(L.length<=back){back=0;idle=2}return}
  /* he hurries along the path the finger drew, never cutting through anything */
  let m=Math.max(5,Math.ceil(dt*2200/HOP));while(Q.length&&m>0&&!busy&&!back){if(step(...Q[0]))m--;else Q.shift()}};
 keyFn=q=>{if(q==='Backspace')return undo();if(!DIR[q]||busy||back)return;const a=Q.at(-1)||head();Q.push([a[0]+DIR[q][0]*18,a[1]+DIR[q][1]*18]);last=null};
 act={hear:()=>hear(x()),back:undo};
 LN={get T(){return T},get L(){return L},get need(){return need},get R(){return R},get Q(){return Q},get U(){return U},get gems(){return G},w,h,top,low,busy:()=>busy||back>0,word:()=>x().w,run};stops.push(()=>LN=null);
 /* the board is plain and dark, so the bright line is what you see */
 const deep=g.createRadialGradient(w/2,h*.55,20,w/2,h*.55,Math.max(w,h)*.75);deep.addColorStop(0,W.deep);deep.addColorStop(1,W.ink);
 const path=(a,b=L.length,P=L)=>{g.beginPath();g.moveTo(...P[a]);for(let j=a+1;j<b-1;j++)g.quadraticCurveTo(P[j][0],P[j][1],(P[j][0]+P[j+1][0])/2,(P[j][1]+P[j+1][1])/2);g.lineTo(...P[b-1])};
 const stroke=(c,z)=>{g.strokeStyle=c;g.lineWidth=z;g.stroke()};
 const draw=dt=>{t0+=dt;run(dt);g.setTransform(d,0,0,d,0,0);g.fillStyle=deep;g.fillRect(0,0,w,h);g.fillStyle='rgb(255 255 255/.09)';for(let a=14;a<w;a+=28)for(let b=14;b<h;b+=28)g.fillRect(a-1,b-1,2,2);
  g.save();if(shake>.05&&!calm)g.translate(Math.sin(t0*55)*5*shake,0);shake*=.9;
  for(const s of G)if(!s.got){const z=1+(calm?0:Math.sin(t0*3+s.p)*.16);g.save();g.translate(s.x,s.y);g.scale(z,z);g.fillStyle='rgb(255 226 110/.2)';g.beginPath();g.arc(0,0,15,0,7);g.fill();g.fillStyle='#ffe26e';g.beginPath();for(let q=0;q<8;q++){const r=q%2?3.4:10.5,a=q*Math.PI/4-Math.PI/2;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.fill();g.restore()}
  let P=L;if(out){out+=dt;const a=head(),ex=[],go=out*out*900;for(let q=HOP;q<go;q+=HOP)ex.push([a[0]+Math.cos(ang)*q+Math.sin(q/22)*Math.sin(ang)*9,a[1]+Math.sin(ang)*q-Math.sin(q/22)*Math.cos(ang)*9]);P=[...L,...ex].slice(Math.min(L.length-2,ex.length*1.4|0))}
  g.lineCap=g.lineJoin='round';if(P.length>2){const m=Math.min(8,P.length-2);
   /* a thin body with a soft glow and bands, and a finer tail */
   path(0,P.length,P);stroke(skin[0]+'40',20);path(m,P.length,P);stroke('rgb(0 0 0/.45)',12);path(0,m+2,P);stroke(skin[0],5);path(m,P.length,P);stroke(skin[0],9);g.setLineDash([7,13]);g.lineCap='butt';g.lineDashOffset=calm?0:-t0*(on||out?26:0);stroke(skin[1],9);g.setLineDash([]);g.lineCap='round';stroke('rgb(255 255 255/.4)',2)}
  for(const t of T){const y=t.y,r=t.rock?R*.95:R,hit=t.hit>0?(t.hit-=dt*2.4,Math.sin(t.hit*22)*4*t.hit):0,X=t.x+(calm?0:hit);if(t.rock){const im=pic('r'+k);if(im.naturalWidth)g.drawImage(im,X-r*1.45,y-r*1.45,r*2.9,r*2.9);else{g.fillStyle='#7a7f8c';g.beginPath();g.arc(X,y,r,0,7);g.fill()}continue}
   if(t.got){if(out)continue;g.fillStyle='#2f9e58';g.beginPath();g.arc(X,y,r*.72,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=2.5;g.stroke()}else{const glow=miss>1&&t.u===U[need];g.fillStyle=glow?'#ffd23f':'#fffdf4';if(glow){g.save();g.globalAlpha=.35;g.beginPath();g.arc(X,y,r*(1.25+(calm?0:Math.sin(t0*5)*.1)),0,7);g.fill();g.restore()}g.beginPath();g.arc(X,y,r,0,7);g.fill()}
   g.fillStyle=t.got?'#fff':'#1b1f2a';let z=r*(t.got?1.05:1.45);g.font=`700 ${z}px Andika,sans-serif`;const m=g.measureText(t.u).width,mx=r*(t.got?1.15:1.6);if(m>mx){z*=mx/m;g.font=`700 ${z}px Andika,sans-serif`}g.textAlign='center';g.textBaseline='middle';g.fillText(t.u,X,y+z*.04)}
  const a=P.at(-1);if(!on&&!busy&&!back&&idle>.5){const z=calm?.5:(t0*.9)%1;g.strokeStyle=`rgb(255 255 255/${.85*(1-z)})`;g.lineWidth=4;g.beginPath();g.arc(a[0],a[1],H*(.55+z*.6),0,7);g.stroke()}
  g.save();g.translate(...a);g.rotate(ang);if(SS.ready||look.naturalWidth)g.drawImage(look,-H*.85,-H*.85,H*1.7,H*1.7);g.restore();
  if(oops){oops.a-=dt*1.3;if(oops.a>0){g.strokeStyle=`rgb(255 90 90/${oops.a})`;g.lineWidth=6;g.beginPath();g.arc(oops.x,oops.y,14+(1-oops.a)*34,0,7);g.stroke()}else oops=null}
  pops=pops.filter(p=>{p.a-=dt*2;if(p.a<=0)return false;g.globalAlpha=p.a;g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.arc(p.x,p.y,R*(2.3-p.a*1.3),0,7);g.stroke();g.globalAlpha=1;return true});g.restore()};
 let then=0,raf;const fr=t=>{raf=requestAnimationFrame(fr);const dt=Math.min(.033,(t-then)/1000||0);then=t;draw(dt)};word();raf=requestAnimationFrame(fr);stops.push(()=>cancelAnimationFrame(raf))};
