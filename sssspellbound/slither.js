/* The snake game. One rule: Sssid follows your finger. He turns smoothly, speeds up when the finger is far away and stops when it lifts,
   so there is no speed to set and nothing to crash into. It tests spelling, not steering: only a letter the child is really pointing at
   gets bitten. The others bob out of the way, rocks are slid around, and nothing here goes in the spelling record.
   He swallows each right letter, and the lump slides down his body until the word can be read along his back. */
let SN=null;
const chilliPic=()=>drawn('chilli',70,70,g=>{g.lineCap='round';g.strokeStyle='#2f8f3a';g.lineWidth=7;g.beginPath();g.moveTo(50,16);g.quadraticCurveTo(54,8,62,8);g.stroke();const q=g.createLinearGradient(14,20,54,56);q.addColorStop(0,'#ff6a4a');q.addColorStop(.5,'#e01b24');q.addColorStop(1,'#9c0f1c');g.fillStyle=q;g.beginPath();g.moveTo(40,14);g.quadraticCurveTo(60,10,58,28);g.quadraticCurveTo(52,58,8,60);g.quadraticCurveTo(34,46,40,14);g.fill();g.fillStyle='#3fae4a';g.beginPath();g.ellipse(50,17,11,6,.3,0,7);g.fill();g.strokeStyle='rgb(255 255 255/.6)';g.lineWidth=4;g.beginPath();g.moveTo(49,28);g.quadraticCurveTo(45,42,33,50);g.stroke()});
V.snake=i=>{const list=choose(i,5),k=seen(LEVELS[i].world);ahead(list);world(k);
 show(bar('<span id="nth"></span>','home',undefined,1)+`<div class="game sng slith"><canvas id="cv" tabindex="0" aria-label="Letters on the ground. Sssid follows your finger, or the arrow keys."></canvas><div class="in"><div class="hd"><div id="sb"></div><div class="slots" id="slots" role="status"></div></div></div><div class="tools" id="tools">${HEAR}</div></div>`);
 const cv=$('cv'),area=cv.parentElement,g=cv.getContext('2d'),d=Math.min(2,devicePixelRatio||1),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let tall=0;$('slots').innerHTML='<span></span>';for(const q of list){$('sb').innerHTML=sentBox(q);tall=Math.max(tall,$('sb').offsetHeight)}$('sb').style.minHeight=tall+'px';
 const box=area.getBoundingClientRect(),w=box.width,h=Math.max(260,innerHeight-box.top-scrollY),top=$('slots').getBoundingClientRect().bottom-box.top+6;area.style.height=h+'px';cv.width=w*d;cv.height=h*d;cv.style.width=w+'px';cv.style.height=h+'px';
 const room=Math.min(w,(h-top)*1.15),s=Math.max(44,Math.min(74,room*.142)),th=s*.66,D=LEVELS[i].d,TL=$('tools').getBoundingClientRect(),tx=TL.left-box.left-s*.6,ty=TL.top-box.top-s*.6;
 const L=s*.6,Rt=w-s*.6,Tp=top+s*.78,Bt=h-s*.62,mid=[w*.3,(top+h)/2];
 const G={n:0,need:0,errs:0,clean:0,miss:0,bad:0,tiles:[],rocks:[],body:[],lets:[],gas:[],bits:[],say:[],ring:[],aim:null,x:mid[0],y:mid[1],ang:0,v:0,gone:0,len:th*4.5,want:th*4.5,t:0,turbo:0,gulp:0,yuck:0,idle:0,over:false,go:false,res:Array(list.length).fill(''),w,h};SN=G;const x=()=>list[G.n];
 G.body=Array.from({length:90},(_,j)=>[G.x-j*4,G.y]);
 const dist=(a,b,p,q)=>Math.hypot(a-p,b-q),inTools=(a,b)=>a>tx&&b>ty,held={};
 /* plants stand at the edges, and he slides under them. They shiver as he goes by */
 const props=pic('g0'),PZ=s*3.1,deco=[],lone=(a,b,q)=>deco.every(o=>dist(a,b,o.x,o.y)>q);for(const [a,b,f] of[[-.03,.03,0],[1.03,.34,1],[-.04,.6,1],[1.02,-.04,0],[.42,1.05,0],[0,1.04,1],...(w>700?[[.25,-.1,1],[.72,1.12,1],[1.08,.62,0]]:[])]){const X=a*w,Y=top+b*(h-top);if(lone(X,Y,PZ*.8))deco.push({x:X,y:Y,f,z:PZ*(.85+Math.random()*.3),big:1,wob:0,r:Math.random()*6})}
 const plant=o=>{if(!props.naturalWidth)return;g.save();g.translate(o.x,o.y);if(o.big)g.rotate(Math.sin(G.t*1.3+o.r)*.025+Math.sin(G.t*22)*.05*o.wob);if(o.big){g.fillStyle='rgb(0 0 0/.22)';g.beginPath();g.ellipse(o.z*.04,o.z*.08,o.z*.27,o.z*.22,0,0,7);g.fill()}g.drawImage(props,o.f*260,k*260,260,260,-o.z/2,-o.z/2,o.z,o.z);g.restore()};
 const spot=()=>{let best=[w/2,(Tp+Bt)/2],far=-1;for(let z=0;z<70;z++){const a=L+Math.random()*(Rt-L),b=Tp+Math.random()*(Bt-Tp);if(inTools(a,b)||!G.n&&!G.go&&b>h-s*.6-66||deco.some(o=>o.big&&dist(a,b,o.x,o.y)<o.z*.42+s*.45))continue;let q=dist(a,b,G.x,G.y)*.7;for(const o of deco)if(o.big)q=Math.min(q,dist(a,b,o.x,o.y)*1.35);for(const t of[...G.tiles,...G.rocks])q=Math.min(q,dist(a,b,t.x,t.y));if(q>far){far=q;best=[a,b]}if(q>s*2.1)break}return best};
 const put=(ch,j=0)=>{const [a,b]=spot();G.tiles.push({ch,x:a,y:b,vx:0,vy:0,r:Math.random()*6,a:-j*.09,hop:0,blink:Math.random()*4})};
 const say=(t,a,b,big)=>G.say.push({t,x:a,y:b,a:1,big}),burst=(a,b,c,n=12,v0=160)=>{if(calm)n=4;for(let j=0;j<n;j++){const q=Math.random()*7,v=v0*(.4+Math.random());G.bits.push({x:a,y:b,vx:Math.cos(q)*v,vy:Math.sin(q)*v,c:Array.isArray(c)?any(c):c,a:1,r:2+Math.random()*4})}};
 const puff=(a,b,n=1,z=1)=>{for(let j=0;j<n;j++)G.gas.push({x:a+(Math.random()-.5)*th,y:b+(Math.random()-.5)*th,a:1,z:z*(.7+Math.random()*.6),r:Math.random()*6})};
 const slots=()=>$('slots').innerHTML=[...x().w].map((ch,j)=>`<span class="${j<G.need?'ok'+joined(x(),j):needsBox(x(),G.bad||G.miss)?boxOf(x(),j):''}">${j<G.need?esc(ch):''}</span>`).join('');
 for(let r=0;r<Math.min(3,Math.floor(Math.max(0,D-5)/4));r++){const [a,b]=spot();G.rocks.push({x:a,y:b,r:s*.5,wob:0})}
 for(let j=0,z=0;j<(w>700?6:3)&&z<60;z++){const a=L+Math.random()*(Rt-L),b=Tp+Math.random()*(Bt-Tp);if(lone(a,b,s*2.4)&&G.rocks.every(q=>dist(a,b,q.x,q.y)>s*1.6)){deco.push({x:a,y:b,f:2,z:s*1.15});j++}}
 const SOON=6,word=()=>{Object.assign(G,{need:0,miss:0,bad:0,over:false,lets:[],tiles:[],aim:null,chilli:null,want:th*(4.5+G.n*1.1)});const ww=x().w,dec=shuf([...'aeiourtnslkfgjy'].filter(q=>!ww.includes(q))).slice(0,D<6?1:2);
  for(const [j,ch] of shuf([...ww.slice(0,SOON),...dec]).entries())put(ch,j);$('nth').innerHTML=dots(G.res,G.n);$('sb').innerHTML=sentBox(x());slots();hear(x());clock(10+x().w.length*3,()=>!G.go)};
 const eat=t=>{G.tiles.splice(G.tiles.indexOf(t),1);G.need++;G.miss=0;G.gulp=1;G.lets.unshift({ch:t.ch,d:0});G.want+=th*.95;G.ring.push({x:t.x,y:t.y,a:1});burst(t.x,t.y,['#ffe14a','#fffdf4','#7be08a'],14);SFX.eat(G.need);later(()=>SFX.gulp(),70);slots();const nl=x().w[G.need+SOON-1];if(nl)put(nl);
  if(G.need===x().w.length)return win();if(G.need===2&&x().w.length>4&&(G.n%2||G.n===0)&&!G.chilli){const [a,b]=spot();G.chilli={x:a,y:b,a:0}}if(!(G.need%4))later(()=>SN===G&&SFX.burp(1),260)};
 const win=()=>{G.over=true;G.go=false;G.aim=null;G.chilli=null;G.t0=G.t;beat();met(x().w);if(!G.bad)G.clean++;G.res[G.n]=G.bad?'b':'a';$('nth').innerHTML=dots(G.res,G.n);SFX.yes();for(const t of G.tiles){burst(t.x,t.y,'#fffdf4',5);}G.tiles=[];later(()=>{if(SN!==G)return;SFX.toot(1);const q=G.body[Math.min(G.body.length-1,G.len/4|0)];puff(q[0],q[1],9,1.6)},620);
  afterSpell(x());const ms=popWord(x().w);moment(()=>{$('flash').innerHTML='';if(++G.n<list.length)word();else finish(i,'snake',G.errs,G.clean,2)},ms||1900)};
 /* a letter that is not next tastes awful: he spits it out and it hops somewhere else. The right one glows after two */
 const spit=t=>{const [a,b]=spot();Object.assign(t,{fx:t.x,fy:t.y,tx:a,ty:b,fly:.001});G.aim=G.pick=null;G.v=0;G.yuck=1;SFX.boing();say(any(['Yuck!','Bleh!','Ptooey!']),G.x,G.y-s*.9);if(++G.miss===2){G.errs++;G.bad=1}};
 const step=dt=>{G.t+=dt;for(const q of['gulp','yuck'])G[q]=Math.max(0,G[q]-dt*2.6);G.turbo=Math.max(0,G.turbo-dt);
  let aim=G.aim;const kx=(held.ArrowRight||0)-(held.ArrowLeft||0),ky=(held.ArrowDown||0)-(held.ArrowUp||0);if(kx||ky){aim=[G.x+kx*150,G.y+ky*150];G.go=true;G.aim=null}
  if(G.over){const q=(G.t-G.t0)*2.6,rx=(Rt-L)*.36,ry=(Bt-Tp)*.36;aim=[w/2+Math.sin(q)*rx,(Tp+Bt)/2+Math.sin(q*2)*ry]}
  let to=0;if(aim){const dx=aim[0]-G.x,dy=aim[1]-G.y,far=Math.hypot(dx,dy);if(far>th*.35||G.over){const q=Math.atan2(dy,dx)-G.ang,df=Math.atan2(Math.sin(q),Math.cos(q)),turn=(G.turbo?15:12)*dt;G.ang+=Math.max(-turn,Math.min(turn,df));to=Math.min((120+room*.68+w*.12)*(G.turbo?1.65:1),far*6+30)*(.3+.7*Math.max(0,Math.cos(df)))}else if(G.aim&&!G.down)G.aim=null}
  G.v+=(to-G.v)*Math.min(1,dt*13);if(G.v<4&&!to)G.v=0;G.idle=G.v?0:G.idle+dt;
  let nx=G.x+Math.cos(G.ang)*G.v*dt,ny=G.y+Math.sin(G.ang)*G.v*dt;
  for(const r of G.rocks){const q=dist(nx,ny,r.x,r.y),m=r.r+th*.5;if(q<m){if(r.wob<=0)SFX.tick();r.wob=1;nx=r.x+(nx-r.x)/(q||1)*m;ny=r.y+(ny-r.y)/(q||1)*m}r.wob-=dt*3}
  nx=Math.max(L*.8,Math.min(w-L*.8,nx));ny=Math.max(Tp-s*.1,Math.min(h-L*.8,ny));
  /* the body follows the very path the head took, one point every 4 pixels */
  {let [a,b]=G.body[0];const q=dist(nx,ny,a,b);for(let z=4;z<=q;z+=4){G.body.unshift([a+(nx-a)*z/q,b+(ny-b)*z/q]);G.gone+=4}}G.x=nx;G.y=ny;G.len+=(G.want-G.len)*Math.min(1,dt*4);const most=Math.ceil((G.len+th*3)/4);if(G.body.length>most)G.body.length=most;
  if(G.turbo&&G.v>60&&Math.random()<dt*26){const q=G.body[Math.min(G.body.length-1,G.len/4|0)];puff(q[0],q[1],1,1.1)}
  if(G.v>160&&!calm&&Math.random()<dt*22)G.bits.push({x:G.x,y:G.y,vx:(Math.random()-.5)*70,vy:(Math.random()-.5)*70,c:'rgb(255 255 255/.5)',a:.7,r:2+Math.random()*3});
  const fx=G.x+Math.cos(G.ang)*th*.7,fy=G.y+Math.sin(G.ang)*th*.7,need=x().w[G.need];
  if(!G.over)for(const t of[...G.tiles]){if(t.fly){t.fly+=dt*1.7;const u=Math.min(1,t.fly);t.x=t.fx+(t.tx-t.fx)*u;t.y=t.fy+(t.ty-t.fy)*u;t.hop=Math.sin(u*Math.PI)*s*1.6;if(u>=1){t.fly=0;t.hop=0}continue}
   if(t.a<1){t.a+=dt*3.4;continue}const q=Math.min(dist(fx,fy,t.x,t.y),dist(G.x,G.y,t.x,t.y));
   if(q<s*.74&&(G.v||aim)){if(t.ch===need){eat(t);if(G.over)break;continue}
    const meant=G.pick===t;if(meant&&q<s*.62){spit(t);continue}
    if(!meant){const a=Math.atan2(t.y-G.y,t.x-G.x)-G.ang,side=Math.sin(a)>=0?1:-1,p=G.ang+side*1.25;t.vx+=Math.cos(p)*1500*dt;t.vy+=Math.sin(p)*1500*dt;t.nud=1}}
   if(t.nud){t.x+=t.vx*dt;t.y+=t.vy*dt;t.vx*=1-Math.min(1,dt*6);t.vy*=1-Math.min(1,dt*6);if(Math.hypot(t.vx,t.vy)<5&&q>s)t.nud=0}
   for(const o of[...G.tiles,...G.rocks])if(o!==t&&!o.fly){const e=dist(t.x,t.y,o.x,o.y);if(e<s*1.08&&e>0){t.x+=(t.x-o.x)/e*(s*1.08-e)*Math.min(1,dt*9);t.y+=(t.y-o.y)/e*(s*1.08-e)*Math.min(1,dt*9)}}
   if(inTools(t.x,t.y))t.y-=dt*140;t.x=Math.max(L,Math.min(Rt,t.x));t.y=Math.max(Tp,Math.min(Bt,t.y))}
  if(G.chilli){G.chilli.a=Math.min(1,G.chilli.a+dt*3);if(dist(fx,fy,G.chilli.x,G.chilli.y)<s*.72){burst(G.chilli.x,G.chilli.y,['#ff5a2a','#ffd23f'],16);G.chilli=null;G.turbo=3.2;SFX.toot(1);later(()=>SFX.slide(),200);say('TURBO TOOT!',G.x,G.y-s,1)}}
  for(const [j,l] of G.lets.entries()){const at=th*(1.75+j*1.02);l.d+=(at-l.d)*Math.min(1,dt*5)}
  G.say=G.say.filter(q=>(q.a-=dt*1.1)>0);G.gas=G.gas.filter(q=>(q.a-=dt*.9)>0);G.ring=G.ring.filter(q=>(q.a-=dt*2.4)>0);G.bits=G.bits.filter(q=>{q.a-=dt*1.8;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=.97;q.vy*=.97;return q.a>0})};
 /* the ground is painted once. A second, small canvas holds the track he leaves, which fades */
 const bg=document.createElement('canvas'),gr=pic('b'+k),stone=pic('r'+k);bg.width=cv.width;bg.height=cv.height;const paint=()=>{const b=bg.getContext('2d');b.setTransform(d,0,0,d,0,0);b.fillStyle=WORLDS[k].sky;b.fillRect(0,0,w,h);if(gr.naturalWidth){const m=Math.max(w,h);b.drawImage(gr,(w-m)/2,(h-m)/2,m,m)}const q=b.createRadialGradient(w/2,(top+h)/2,Math.min(w,h)*.3,w/2,(top+h)/2,Math.max(w,h)*.75);q.addColorStop(0,'rgb(255 255 255/.12)');q.addColorStop(1,`rgb(0 10 30/${toony()?.1:.38})`);b.fillStyle=q;b.fillRect(0,0,w,h)};paint();gr.addEventListener('load',paint);
 const mk=document.createElement('canvas'),mg=mk.getContext('2d');mk.width=w/2;mk.height=h/2;let fade=0,was=null;
 /* the points of the body from head to tail, with the side to side wave a real snake makes. The wave stays put on the ground as he slides through it */
 const line=()=>{const out=[],gap=Math.max(4,th*.42),n=Math.max(3,Math.ceil(G.len/gap));for(let j=0;j<=n;j++){const q=Math.min(G.body.length-2,j*gap/4),a=G.body[q|0],b=G.body[Math.min(G.body.length-1,(q|0)+2)],e=dist(a[0],a[1],b[0],b[1])||1,u=q-(q|0),c=G.body[(q|0)+1]||a,am=th*.34*Math.min(1,j*gap/(th*2))*(calm?.4:1),z=Math.sin((G.gone-j*gap)/(th*.95)+(G.v?0:Math.sin(G.t*1.6)*.12))*am;out.push([a[0]+(c[0]-a[0])*u-(b[1]-a[1])/e*z,a[1]+(c[1]-a[1])*u+(b[0]-a[0])/e*z])}return out};
 const tile=(t,glow)=>{const e=Math.max(0,t.a),z=e<1?1-(1-e)**2*Math.cos(e*9):1,bob=t.fly?0:Math.sin(G.t*3+t.r)*2,Y=t.y-t.hop-bob-2,q=s*.5;g.save();g.fillStyle=`rgb(0 0 0/${t.hop?.18:.3})`;g.beginPath();g.ellipse(t.x+2,t.y+q*.92,q*.9,q*.3,0,0,7);g.fill();g.translate(t.x,Y);if(t.fly)g.rotate(t.fly*9);const near=Math.max(0,1-dist(G.x,G.y,t.x,t.y)/(s*2.6));if(!t.fly)g.rotate(Math.sin(G.t*(3+near*16)+t.r)*(.05+near*.05));g.scale(z,z);
  /* little feet, a tile, and two eyes that watch Sssid */
  g.strokeStyle='#e8590c';g.lineWidth=s*.075;g.lineCap='round';const st=Math.sin(G.t*(near?22:4)+t.r)*q*.12;g.beginPath();g.moveTo(-q*.4,q*.7);g.lineTo(-q*.45,q*1.02+st);g.moveTo(q*.4,q*.7);g.lineTo(q*.45,q*1.02-st);g.stroke();
  g.fillStyle='#c9c3ad';g.beginPath();g.roundRect(-q,-q+s*.07,s,s,s*.28);g.fill();g.fillStyle=glow?'#ffd23f':'#fffdf4';g.beginPath();g.roundRect(-q,-q,s,s,s*.28);g.fill();if(glow){g.strokeStyle='#fff';g.lineWidth=4;g.stroke()}g.fillStyle='#1b1f2a';g.font=`700 ${s*.76}px Andika,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(t.ch,0,s*.05);
  const la=Math.atan2(G.y-Y,G.x-t.x),bl=(G.t+t.blink)%4<.13;for(const m of[-1,1]){const ex=m*q*.36,ey=-q*1.02,er=s*.135*(1+near*.25);g.fillStyle='#fff';g.beginPath();g.arc(ex,ey,er,0,7);g.fill();g.strokeStyle='rgb(0 0 0/.35)';g.lineWidth=1.5;g.stroke();if(bl){g.fillStyle='#e9dfc2';g.fill()}else{g.fillStyle='#1b1f2a';g.beginPath();g.arc(ex+Math.cos(la)*er*.4,ey+Math.sin(la)*er*.4,er*.52,0,7);g.fill()}}g.restore()};
 const draw=dt=>{g.setTransform(d,0,0,d,0,0);g.save();if(!calm&&G.gulp>.05){const z=1+G.gulp*.012;g.translate(w/2,h/2);g.scale(z,z);g.translate(-w/2,-h/2)}g.drawImage(bg,0,0,w,h);const P=line();
  if(G.v>20){const q=P[3]||P.at(-1);if(was&&dist(...was,...q)<th*3){mg.lineCap='butt';for(const [m,al] of[[.42,.1],[.24,.1]]){mg.strokeStyle=`rgb(0 0 0/${al})`;mg.lineWidth=th*m;mg.beginPath();mg.moveTo(was[0]/2,was[1]/2);mg.lineTo(q[0]/2,q[1]/2);mg.stroke()}}was=q}else was=null;if((fade+=dt)>.1){fade=0;mg.save();mg.globalCompositeOperation='destination-out';mg.fillStyle='rgb(0 0 0/.09)';mg.fillRect(0,0,mk.width,mk.height);mg.restore()}g.drawImage(mk,0,0,w,h);
  for(const o of deco)if(!o.big)plant(o);
  if(G.aim&&G.down){g.strokeStyle='rgb(255 255 255/.75)';g.lineWidth=3;g.beginPath();g.arc(...G.aim,s*(.55+Math.sin(G.t*7)*.06),0,7);g.stroke()}
  for(const r of G.rocks){const z=r.r*2.7*(1+Math.max(0,r.wob)*Math.sin(G.t*40)*.05);if(stone.naturalWidth){g.fillStyle='rgb(0 0 0/.3)';g.beginPath();g.ellipse(r.x+3,r.y+r.r*.5,r.r*1.05,r.r*.7,0,0,7);g.fill();g.drawImage(stone,r.x-z/2,r.y-z/2,z,z)}}
  if(G.chilli){const q=G.chilli,z=s*1.05*q.a*(1+Math.sin(G.t*6)*.06);g.fillStyle='rgb(255 210 60/.35)';g.beginPath();g.arc(q.x,q.y,z*.7,0,7);g.fill();g.drawImage(chilliPic(),q.x-z/2,q.y-z/2,z,z)}
  for(const q of G.ring){g.globalAlpha=q.a;g.strokeStyle='#fff';g.lineWidth=5*q.a;g.beginPath();g.arc(q.x,q.y,s*(1.7-q.a),0,7);g.stroke()}g.globalAlpha=1;
  const under=G.tiles.filter(t=>t.y<G.y&&!t.hop),glow=t=>G.miss>1&&t.ch===x().w[G.need];for(const t of under)tile(t,glow(t));
  g.strokeStyle='rgb(0 0 0/.25)';g.lineWidth=th*.86;g.lineCap=g.lineJoin='round';g.beginPath();P.forEach((q,j)=>j<P.length-2&&g[j?'lineTo':'moveTo'](q[0]+th*.14,q[1]+th*.24));g.stroke();
  const gap=Math.max(4,th*.42),at=z=>{const q=Math.min(P.length-1.01,z/gap),a=P[q|0],b=P[(q|0)+1];return[a[0]+(b[0]-a[0])*(q%1),a[1]+(b[1]-a[1])*(q%1)]},wag=G.yuck?Math.sin(G.t*38)*.35*G.yuck:G.idle>.6?Math.sin(G.t*1.9)*.22:0;
  snakeOn(g,P,th,G.ang+wag,1,{head:1+Math.sin(G.gulp*Math.PI)*.22,fat:z=>{let m=1;for(const l of G.lets)m=Math.max(m,1+.42*Math.exp(-(((z-l.d)/(th*.5))**2)));return m},mid(){for(const l of G.lets){if(l.d<th*.8)continue;const [a,b]=at(l.d),r=th*.5;g.fillStyle='rgb(0 0 0/.3)';g.beginPath();g.arc(a,b+2,r,0,7);g.fill();g.fillStyle='#fffdf4';g.beginPath();g.arc(a,b,r*.95,0,7);g.fill();g.fillStyle='#1b1f2a';g.font=`700 ${th*.78}px Andika,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(l.ch,a,b+th*.03)}}});
  for(const o of deco)if(o.big){const q=dist(G.x,G.y,o.x,o.y)<o.z*.55&&G.v>40;if(q&&o.wob<.2)SFX.tick();o.wob+=((q?1:0)-o.wob)*Math.min(1,dt*7);
   /* a letter pushed under a plant can still be read */
   const lt=G.tiles.some(t=>dist(t.x,t.y,o.x,o.y)<o.z*.42+s*.45);o.a=(o.a??1)+((lt?.35:1)-(o.a??1))*Math.min(1,dt*8);g.globalAlpha=o.a;plant(o);g.globalAlpha=1}
  for(const t of G.tiles)if(!under.includes(t))tile(t,glow(t));
  for(const q of G.gas){const z=th*(2.6-q.a*1.3)*q.z;g.globalAlpha=q.a*.85;g.drawImage(puffPic(),q.x-z/2,q.y-z/2-(1-q.a)*18,z,z)}for(const q of G.bits){g.globalAlpha=Math.min(1,q.a);g.fillStyle=q.c;g.beginPath();g.arc(q.x,q.y,q.r,0,7);g.fill()}g.globalAlpha=1;
  g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';for(const q of G.say){const z=q.big?Math.min(44,w*.1):Math.min(30,w*.075);g.font=`800 ${z}px Grandstander,Andika,sans-serif`;const m=g.measureText(q.t).width/2+8;g.globalAlpha=Math.min(1,q.a*2.5);const a=Math.max(m,Math.min(w-m,q.x)),b=Math.max(top+z,q.y-(1-q.a)*26);g.lineWidth=z*.24;g.strokeStyle='#1b1f2a';g.strokeText(q.t,a,b);g.fillStyle='#ffe14a';g.fillText(q.t,a,b)}g.globalAlpha=1;g.restore();
  if(!G.go&&!G.over&&!G.n){const m=['Sssid follows','your finger'],Y=h-46;g.font=`700 ${Math.min(21,w*.05)}px Andika,sans-serif`;const q=Math.max(...m.map(l=>g.measureText(l).width))+30;g.fillStyle='rgb(10 20 40/.8)';g.beginPath();g.roundRect(12,Y-32,q,64,18);g.fill();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';m.forEach((l,i)=>g.fillText(l,12+q/2,Y-13+i*27))}};
 /* the letter under the finger is the one the child means */
 G.under=()=>G.tiles.filter(t=>deco.some(o=>o.big&&dist(t.fly?t.tx:t.x,t.fly?t.ty:t.y,o.x,o.y)<o.z*.42+s*.4)).length;
 G.point=(a,b)=>{G.go=true;G.pick=G.tiles.find(t=>!t.fly&&dist(a,b,t.x,t.y)<s*.62);
  /* only ever send him somewhere he can reach, or he would circle */
  a=Math.max(L*.8,Math.min(w-L*.8,a));b=Math.max(Tp-s*.1,Math.min(h-L*.8,b));for(const o of G.rocks){const q=dist(a,b,o.x,o.y),m=o.r+th*.55;if(q<m){const u=q?(a-o.x)/q:1,v=q?(b-o.y)/q:0;a=o.x+u*m;b=o.y+v*m}}G.aim=[a,b]};
 const at=e=>{const r=cv.getBoundingClientRect();G.point(e.clientX-r.left,e.clientY-r.top)};let id=null;
 let from=null;area.onpointerdown=e=>{if(e.target.closest('button,.tools')||G.over)return;e.preventDefault();id=e.pointerId;try{area.setPointerCapture(id)}catch{}G.down=1;G.go=true;from=[e.clientX,e.clientY];at(e)};area.onpointermove=e=>{if(e.pointerId===id&&!G.over&&G.down&&!(G.yuck>.4))at(e)};area.onpointerup=area.onpointercancel=e=>{if(e.pointerId===id){id=null;G.down=0;
  /* after a drag he only glides on a little. A tap, or a letter that was pointed at, is still somewhere to go */
  if(G.aim&&!G.pick&&from&&Math.hypot(e.clientX-from[0],e.clientY-from[1])>24){const dx=G.aim[0]-G.x,dy=G.aim[1]-G.y,q=Math.hypot(dx,dy);if(q>70)G.aim=[G.x+dx/q*70,G.y+dy/q*70]}}};
 const kd=e=>{if(DIR[e.key]){held[e.key]=e.type==='keydown'?1:0;e.preventDefault()}};for(const n of['keydown','keyup'])document.addEventListener(n,kd,true);stops.push(()=>{for(const n of['keydown','keyup'])document.removeEventListener(n,kd,true)});
 keyFn=()=>{};act={hear:()=>hear(x())};press($('tools'));G.step=step;G.next=()=>x().w[G.need];
 let last=0,raf;const fr=t=>{raf=requestAnimationFrame(fr);const dt=Math.min(.034,(t-last)/1000||0);last=t;step(dt);draw(dt)};word();raf=requestAnimationFrame(fr);stops.push(()=>{cancelAnimationFrame(raf);SN=null})};
