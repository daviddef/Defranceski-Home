/* Bonus side games: no spelling, just fun. They open as monsters are beaten, and one go costs a few coins. */
const ARCADE=[{id:'fly',n:'Sky Slither',need:1,how:'Tap or press space to flap. Fly through the gaps.'},{id:'catch',n:'Gem Rain',need:3,how:'Slide to catch gems. Dodge the rocks.'},{id:'brick',n:'Wall Whacker',need:6,how:'Slide the bat. Smash every brick.'}];
let AR=null;
V.arcade=id=>{const A=ARCADE.find(a=>a.id===id);if(beaten()<A.need&&!S.all||coins()<GO)return go('bonus');S.spent+=GO;save();const wd=ARCADE.indexOf(A)+2,W=WORLDS[wd];world(wd);
 show(bar(A.n,'bonus',`<span class="pill" id="sc">0</span>`)+`<div class="game"><div class="in"><p class="sent">${A.how}</p><canvas id="cv" aria-label="${A.n}"></canvas></div></div>`);
 const cv=$('cv'),w=Math.min(560,cv.parentElement.clientWidth-32),h=innerHeight<500?Math.max(190,innerHeight-124):Math.max(300,Math.min(560,innerHeight-170)),d=Math.min(2,devicePixelRatio||1),g=cv.getContext('2d');cv.width=w*d;cv.height=h*d;cv.style.width=w+'px';cv.style.height=h+'px';g.scale(d,d);
 const img=headImg(),G={score:0,t:0,run:false,x:w/2,y:h/2,vy:0,items:[],life:3,next:0};AR=G;const cols=['#ff4f7b','#ffd23f','#8fd62e','#2fb6e8','#c08bff'];
 const score=n=>{G.score+=n;$('sc').textContent=G.score};
 const over=()=>{if(G.done)return;G.done=true;const b=Math.max(S.best[id]||0,G.score);const rec=G.score>(S.best[id]||0);S.best[id]=b;save();SFX.win();later(()=>go('bonus',{id,score:G.score,rec}),900)};
 const head=(x,y,s,r=0)=>{if(!img.complete)return;g.save();g.translate(x,y);g.rotate(r);g.drawImage(img,-s*.6,-s*.95,s*1.2,s*1.5);g.restore()};
 const disc=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
 const hearts=()=>{for(let i=0;i<G.life;i++)disc(20+i*24,20,8,'#e0185f')};
 const gem=(x,y,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x,y-14);g.lineTo(x+13,y-3);g.lineTo(x,y+15);g.lineTo(x-13,y-3);g.fill();g.fillStyle='rgb(255 255 255/.5)';g.beginPath();g.moveTo(x,y-14);g.lineTo(x+4,y-3);g.lineTo(x-13,y-3);g.fill()};
 if(id==='brick'){const n=7;for(let r=0;r<5;r++)for(let c=0;c<n;c++)G.items.push({x:c*w/n+3,y:44+r*27,w:w/n-6,h:21,c:cols[r]});Object.assign(G,{bx:w/2,by:h*.6,vx:h*.24,vyy:h*.42})}
 const M={
 fly(dt){G.vy+=h*2.1*dt;G.y+=G.vy*dt;const sp=w*.34+G.score*3;if(G.t>G.next){G.next=G.t+Math.max(1.25,1.9-G.score*.03);G.items.push({x:w+40,y:h*(.25+Math.random()*.5),gap:Math.max(h*.31,h*.42-G.score*2)})}
  for(const p of G.items){p.x-=sp*dt;if(!p.ok&&p.x<w*.25-30){p.ok=1;score(1);SFX.eat(G.score%8)}if(Math.abs(p.x-w*.25)<42&&Math.abs(G.y-p.y)>p.gap/2-15)return over()}G.items=G.items.filter(p=>p.x>-60);if(G.y>h||G.y<-30)over()},
 catch(dt){if(G.t>G.next){G.next=G.t+Math.max(.32,.85-G.score*.012);G.items.push({x:24+Math.random()*(w-48),y:-20,rock:Math.random()<.27,c:cols[Math.random()*5|0]})}
  for(const p of G.items){p.y+=h*(.36+G.score*.006)*dt;if(!p.hit&&p.y>h-66&&p.y<h-14&&Math.abs(p.x-G.x)<42){p.hit=1;if(p.rock){G.life--;SFX.no();if(!G.life)return over()}else{score(1);SFX.pop()}}}G.items=G.items.filter(p=>!p.hit&&p.y<h+30);if(G.t>60)over()},
 brick(dt){G.bx+=G.vx*dt;G.by+=G.vyy*dt;if(G.bx<9||G.bx>w-9){G.vx=Math.abs(G.vx)*(G.bx<9?1:-1)}if(G.by<9)G.vyy=Math.abs(G.vyy);
  if(G.vyy>0&&G.by>h-40&&G.by<h-14&&Math.abs(G.bx-G.x)<56){G.vyy=-Math.abs(G.vyy)*1.02;G.vx=(G.bx-G.x)*7;SFX.pop()}
  const b=G.items.find(b=>G.bx>b.x-8&&G.bx<b.x+b.w+8&&G.by>b.y-8&&G.by<b.y+b.h+8);if(b){G.items.splice(G.items.indexOf(b),1);G.vyy*=-1;score(1);SFX.eat(G.score%9);if(!G.items.length)return over()}
  if(G.by>h+20){G.life--;SFX.no();if(!G.life)return over();G.bx=w/2;G.by=h*.6;G.vx=h*.2;G.vyy=h*.42;G.run=false}}};
 const draw=()=>{g.fillStyle=W.sky;g.fillRect(0,0,w,h);g.fillStyle=W.mid;g.globalAlpha=.45;g.beginPath();g.moveTo(0,h);for(let i=0;i<=40;i++)g.lineTo(i*w/40,h*(.78+.05*Math.sin(i*.33)));g.lineTo(w,h);g.fill();g.globalAlpha=1;
  if(id==='fly'){for(const p of G.items){g.fillStyle=W.deep;g.beginPath();g.roundRect(p.x-26,-20,52,p.y-p.gap/2+20,14);g.roundRect(p.x-26,p.y+p.gap/2,52,h,14);g.fill()}const [a,b]=SKINS[S.skin];for(let i=4;i>0;i--)disc(w*.25-i*15,G.y+Math.sin(G.t*7-i)*7,14-i*1.6,i%2?a:b);head(w*.25,G.y,46,Math.max(-.4,Math.min(.6,G.vy/h)))}
  if(id==='catch'){for(const p of G.items)p.rock?disc(p.x,p.y,16,'#4a4f5c'):gem(p.x,p.y,p.c);head(G.x,h-42,68);hearts()}
  if(id==='brick'){for(const b of G.items){g.fillStyle=b.c;g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,6);g.fill()}g.fillStyle=SKINS[S.skin][0];g.beginPath();g.roundRect(G.x-48,h-30,96,16,8);g.fill();disc(G.bx,G.by,9,'#1b1f2a');hearts()}
  if(!G.run){g.fillStyle='#1b1f2a';g.font='700 24px Andika,sans-serif';g.textAlign='center';g.fillText('Tap to start',w/2,h*.42)}};
 const tap=()=>{if(G.done)return;G.run=true;if(id==='fly'){G.vy=-h*.62;SFX.pop()}},move=x=>G.x=Math.max(45,Math.min(w-45,x));
 cv.onpointerdown=e=>{move(e.clientX-cv.getBoundingClientRect().left);tap()};cv.onpointermove=e=>move(e.clientX-cv.getBoundingClientRect().left);
 keyFn=k=>{if(k==='ArrowLeft')move(G.x-34);else if(k==='ArrowRight')move(G.x+34);else tap()};
 let last=0,raf;const fr=t=>{raf=requestAnimationFrame(fr);const dt=Math.min(.033,(t-last)/1000);last=t;if(G.run&&!G.done){G.t+=dt;M[id](dt)}draw()};raf=requestAnimationFrame(fr);stops.push(()=>{cancelAnimationFrame(raf);AR=null})};
V.bonus=r=>{world(2);const b=beaten();show(bar('Bonus games','rewards',purse())+`<div class="in" style="padding-block:18px 40px">${r?`<div class="card" style="margin-bottom:16px"><h2>You scored ${r.score}!</h2><p style="margin:6px 0 0">${r.rec?'That is your best ever.':`Your best is ${S.best[r.id]}.`}</p></div>`:''}<h1>Bonus games</h1><p style="margin-top:10px">One go costs ${coin}${GO} coins. You earn coins by spelling.</p><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,220px),1fr))">${ARCADE.map((a,i)=>{const ok=b>=a.need||S.all;return `<div class="card ${ok?'':'lock'}">${monster([4,2,1][i])}<h3>${a.n}</h3><p style="margin:6px 0 10px">${ok?`Best score: ${S.best[a.id]||0}`:`Beat ${a.need} monster${a.need>1?'s':''} to open`}</p><button class="go" data-go="arcade ${a.id}" ${ok&&coins()>=GO?'':'disabled'}>${ok?coins()>=GO?`Play for ${coin}${GO}`:`${GO-coins()} more coins`:'Locked'}</button></div>`}).join('')}</div></div>`)};
