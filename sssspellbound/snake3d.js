/* Sssid in 3D: scaly skin, springy neck, blinking eyes, and silly reactions.
   SS.mount(el) puts him in a box, SS.do('yes'|'no'|name) makes him react. Without WebGL the flat drawing stays. */
const SS={ready:false,host:null,mount(el){SS.host=el;if(!el)return;if(SS.ready)SS.place();else el.innerHTML=hero(S.skin,S.hat)},do(){return ''},pic:(s,h)=>hero(s,h)};
{const sc=document.createElement('script');sc.src='three.min.js';sc.async=true;sc.onload=()=>{try{build3d()}catch(e){console.warn('3D off',e)}};document.head.append(sc)}
function build3d(){
const T=THREE,V3=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),smooth=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
const lin=c=>new T.Color(c).convertSRGBToLinear();
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches?.35:1;
const rd=new T.WebGLRenderer({antialias:true,alpha:true});rd.outputEncoding=T.sRGBEncoding;rd.shadowMap.enabled=true;rd.shadowMap.type=T.PCFSoftShadowMap;rd.setClearColor(0,0);
const scene=new T.Scene,cam=new T.PerspectiveCamera(34,1,.1,60);
scene.add(new T.HemisphereLight('#ffffff','#b9a48f',.95));
const sun=new T.DirectionalLight('#fff4dd',1.25);sun.position.set(-3.5,7,5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-4,right:4,top:5,bottom:-3,near:1,far:18});sun.shadow.bias=-.002;sun.shadow.normalBias=.03;scene.add(sun);
const rim=new T.DirectionalLight('#bfe8ff',.35);rim.position.set(4,3,-4);scene.add(rim);
const ground=new T.Mesh(new T.PlaneGeometry(30,30),new T.ShadowMaterial({opacity:.24}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
const snake=new T.Group;scene.add(snake);

/* skin: overlapping scales, a pattern down the back and a pale belly */
const cvs=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const shade=(hex,k)=>{const c=new T.Color(hex);k>0?c.lerp(new T.Color('#ffffff'),k):c.lerp(new T.Color('#000000'),-k);return '#'+c.getHexString()};
const scales=(g,w,h,fill)=>{const nx=22,ny=16,dx=w/nx,dy=h/ny;for(let j=ny;j>=-1;j--)for(let i=-1;i<=nx;i++){const x=(i+(j&1?.5:0)+.5)*dx,y=(j+.5)*dy;fill(g,x,y,dx,dy)}};
const scale=(g,x,y,dx,dy)=>{g.beginPath();g.moveTo(x-dx*.52,y-dy*.5);g.quadraticCurveTo(x-dx*.5,y+dy*.55,x,y+dy*.85);g.quadraticCurveTo(x+dx*.5,y+dy*.55,x+dx*.52,y-dy*.5);g.closePath()};
const bump=new T.CanvasTexture(cvs(512,512,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);scales(g,w,h,(g,x,y,dx,dy)=>{const q=g.createLinearGradient(0,y-dy*.5,0,y+dy*.85);q.addColorStop(0,'#555');q.addColorStop(1,'#fff');g.fillStyle=q;scale(g,x,y,dx,dy);g.fill();g.strokeStyle='#000';g.lineWidth=2.5;g.stroke()})}));bump.wrapS=bump.wrapT=T.RepeatWrapping;
const skinTex=([a,b,c])=>{const t=new T.CanvasTexture(cvs(512,512,(g,w,h)=>{
 const col=(u,v)=>{const s=Math.abs(((u+.5)%1)-.5)*2;const belly=smooth(.74,.84,s);if(belly>.5)return shade(a,.72);const d=Math.abs(((v*2)%1)-.5)*2;if(s<.42-d*.36)return b;if(s<.5-d*.36)return c;const e=Math.abs(((v*2+.5)%1)-.5)*2;if(Math.hypot((s-.6)*2.2,e*.7)<.17)return b;return a};
 scales(g,w,h,(g,x,y,dx,dy)=>{const k=col((x/w+1)%1,(y/h+1)%1),q=g.createLinearGradient(0,y-dy*.5,0,y+dy*.85);q.addColorStop(0,shade(k,-.16));q.addColorStop(.75,k);q.addColorStop(1,shade(k,.14));g.fillStyle=q;scale(g,x,y,dx,dy);g.fill()})}));t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
const bodyMat=new T.MeshStandardMaterial({roughness:.42,metalness:.02,bumpMap:bump,bumpScale:.02}),headMat=new T.MeshStandardMaterial({roughness:.45,bumpMap:bump,bumpScale:.007}),jawMat=new T.MeshStandardMaterial({roughness:.5}),lidMat=new T.MeshStandardMaterial({roughness:.5}),cheekMat=new T.MeshStandardMaterial({color:lin('#ff8fa8'),transparent:true,opacity:0,roughness:.9});

/* body: a tube rebuilt every frame around a moving spine */
const N=150,M=22,pos=new Float32Array((N+1)*(M+1)*3),nor=new Float32Array(pos.length),uv=new Float32Array((N+1)*(M+1)*2),idx=[];
for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=i*(M+1)+j,b=a+M+1;idx.push(a,a+1,b,b,a+1,b+1)}
const geo=new T.BufferGeometry;geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('normal',new T.BufferAttribute(nor,3));geo.setAttribute('uv',new T.BufferAttribute(uv,2));geo.setIndex(idx);
const body=new T.Mesh(geo,bodyMat);body.castShadow=body.receiveShadow=true;body.frustumCulled=false;snake.add(body);
const CP=Array.from({length:27},()=>V3()),curve=new T.CatmullRomCurve3(CP,false,'centripetal'),P=Array.from({length:N+1},()=>V3()),tan=V3(),up=V3(),side=V3(),dir=V3();
const radius=t=>t<.36?mix(.035,.33,Math.pow(t/.36,.75)):t<.72?.33:mix(.33,.26,smooth(.72,.97,t));

/* head */
const head=new T.Group;head.scale.setScalar(1.42);snake.add(head);
const shape=(g,low)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const f=clamp((z+.25)/1.25),X=x*.62*(1-.3*f*f)*(z<.1?1+.1*Math.sin(clamp((z+.9)/1)*Math.PI):1.06),lift=.17*x*x+.05*f;let Y;
  if(low)Y=y>0?y*.05:y*.21*(1-.25*f);else Y=y<0?y*.05:y*(.47-.2*f*f)+(Math.abs(x)>.35&&z>0&&z<.7?y*.05:0);
  p.setXYZ(i,X,Y+lift,z*(low?.8:.84))}g.computeVertexNormals();return g};
const add=(p,g,m,x=0,y=0,z=0,sh=true)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=sh;p.add(o);return o};
const skull=add(head,shape(new T.SphereGeometry(1,48,36)),headMat);skull.receiveShadow=true;
const jaw=new T.Group;jaw.position.set(0,-.02,-.45);head.add(jaw);add(jaw,shape(new T.SphereGeometry(1,40,28),true),jawMat,0,0,.45);
const pink=new T.MeshStandardMaterial({color:lin('#b3264a'),roughness:.35}),gum=add(jaw,new T.SphereGeometry(1,28,14),pink,0,.1,.48,false);gum.scale.set(.5,.035,.7);
const roof=add(head,new T.SphereGeometry(1,28,14),pink,0,.07,.02,false);roof.scale.set(.5,.03,.72);
const dark=new T.MeshStandardMaterial({color:lin('#231318'),roughness:.6});for(const s of[-1,1]){const n=add(head,new T.SphereGeometry(.032,10,8),dark,s*.13,.235,.77,false);n.scale.set(1,.75,.6)}
const irisT=new T.CanvasTexture(cvs(512,256,(g,w,h)=>{g.fillStyle='#fffdf6';g.fillRect(0,0,w,h);const x=128,y=128;let q=g.createRadialGradient(x,y,8,x,y,56);q.addColorStop(0,'#ffe15a');q.addColorStop(.7,'#f29a1f');q.addColorStop(1,'#7a3b06');g.fillStyle=q;g.beginPath();g.arc(x,y,56,0,7);g.fill();g.strokeStyle='rgb(90 40 0/.35)';for(let a=0;a<40;a++){g.beginPath();g.moveTo(x+Math.cos(a/6.4)*24,y+Math.sin(a/6.4)*24);g.lineTo(x+Math.cos(a/6.4)*53,y+Math.sin(a/6.4)*53);g.stroke()}g.fillStyle='#140b08';g.beginPath();g.ellipse(x,y,25,40,0,0,7);g.fill()}));irisT.encoding=T.sRGBEncoding;
const eyeMat=new T.MeshPhysicalMaterial({map:irisT,roughness:.12,clearcoat:1,clearcoatRoughness:.05}),glint=new T.MeshBasicMaterial({color:lin('#ffffff')});
const eyes=[-1,1].map(s=>{const g=new T.Group;g.position.set(s*.33,.35,.36);g.scale.setScalar(1.12);head.add(g);const ball=add(g,new T.SphereGeometry(.215,32,24),eyeMat),lid=add(g,new T.SphereGeometry(.232,28,14,0,Math.PI*2,0,Math.PI/2),lidMat),low=add(g,new T.SphereGeometry(.228,28,14,0,Math.PI*2,0,Math.PI/2),lidMat);add(g,new T.SphereGeometry(.036,10,8),glint,-.075,.1,.178,false);const ch=add(head,new T.SphereGeometry(.15,18,12),cheekMat,s*.44,.13,.42,false);ch.scale.set(1,.7,.55);return{g,ball,lid,low,s}});
const tongue=new T.Group;tongue.position.set(0,.09,.55);head.add(tongue);const tm=new T.MeshStandardMaterial({color:lin('#e0294f'),roughness:.35});{const tube=(pts,r)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V3(...p))),16,r,8);add(tongue,tube([[0,0,0],[0,.02,.25],[0,-.03,.5]],.032),tm);for(const s of[-1,1])add(tongue,tube([[0,-.03,.48],[s*.05,-.05,.6],[s*.13,-.03,.72]],.022),tm)}

/* hats */
const hat=new T.Group;hat.position.set(0,.4,-.16);hat.scale.setScalar(.74);head.add(hat);const std=(c,o={})=>new T.MeshStandardMaterial({color:lin(c),roughness:.7,side:T.DoubleSide,...o});
const lathe=(pts,m,seg=36)=>new T.Mesh(new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),seg),m);
const HAT3={none(){},
wizard(h){const m=std('#3f33b0'),cone=lathe([[.42,0],[.37,.12],[.27,.45],[.15,.82],[.03,1.12],[0,1.14]],m),p=cone.geometry.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);p.setX(i,p.getX(i)+.2*y*y*y*.8);p.setZ(i,p.getZ(i)-.16*y*y)}cone.geometry.computeVertexNormals();h.add(cone,lathe([[.4,.03],[.7,-.03],[.72,0],[.42,.07]],m),lathe([[.424,.05],[.4,.16],[.41,.05]],std('#ffd23f',{metalness:.3,roughness:.35})));const st=new T.Shape;for(let i=0;i<10;i++){const r=i%2?.055:.12,a=Math.PI/2+i*Math.PI/5;st[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}const s=new T.Mesh(new T.ExtrudeGeometry(st,{depth:.02,bevelEnabled:false}),std('#ffd23f',{metalness:.3,roughness:.35}));s.position.set(.02,.45,.235);s.rotation.x=-.3;h.add(s)},
cap(h){h.add(new T.Mesh(new T.SphereGeometry(.45,32,16,0,Math.PI*2,0,Math.PI/2),std('#e8364f')));const v=new T.Mesh(new T.CylinderGeometry(.34,.34,.04,28,1,false,0,Math.PI),std('#b8203a'));v.rotation.y=Math.PI/2;v.position.set(0,.03,-.36);h.add(v);const b=new T.Mesh(new T.SphereGeometry(.05,12,8),std('#ffffff'));b.position.y=.45;h.add(b)},
party(h){const t=new T.CanvasTexture(cvs(128,128,(g)=>{g.fillStyle='#24c2a5';g.fillRect(0,0,128,128);g.fillStyle='#ffd23f';for(let i=0;i<4;i++)g.fillRect(0,i*32,128,13)}));const c=new T.Mesh(new T.ConeGeometry(.33,.85,32,1,true),std('#ffffff',{map:t}));c.position.y=.42;const b=new T.Mesh(new T.IcosahedronGeometry(.1,1),std('#ff4f7b'));b.position.y=.87;h.add(c,b)},
pirate(h){const m=std('#23262e');const br=lathe([[.36,0],[.72,.05],[.74,.09],[.38,.06]],m),p=br.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),r=Math.hypot(x,z);if(r>.5)p.setY(i,p.getY(i)+Math.abs(z/r)*.42)}br.geometry.computeVertexNormals();h.add(br,new T.Mesh(new T.SphereGeometry(.42,28,14,0,Math.PI*2,0,Math.PI/2),m));const s=new T.Mesh(new T.SphereGeometry(.1,16,12),std('#ffffff'));s.scale.z=.35;s.position.set(0,.3,.72);h.add(s)},
crown(h){const g=std('#ffcb2e',{metalness:.65,roughness:.28});h.add(lathe([[.4,0],[.42,.0],[.44,.24],[.41,.24],[.39,0]],g));for(let i=0;i<8;i++){const a=i*Math.PI/4,c=new T.Mesh(new T.ConeGeometry(.1,.24,4),g);c.position.set(Math.cos(a)*.425,.34,Math.sin(a)*.425);const b=new T.Mesh(new T.SphereGeometry(.045,12,8),std(i%2?'#ff4f7b':'#2fb6e8',{roughness:.2}));b.position.set(Math.cos(a+.39)*.445,.12,Math.sin(a+.39)*.445);h.add(c,b)}}};
let worn='';const texes={};
const dress=(sk,h)=>{const k=sk+h;if(k===worn)return;worn=k;const c=SKINS[sk]||SKINS.coral;const t=texes[sk]||=skinTex(c);bodyMat.map=t;headMat.map=null;headMat.color.copy(lin(c[0]));jawMat.color.copy(lin(shade(c[0],.72)));lidMat.color.copy(lin(shade(c[0],-.14)));bodyMat.needsUpdate=headMat.needsUpdate=true;hat.clear();(HAT3[h]||HAT3.none)(hat);hat.scale.setScalar(h==='wizard'?.74:.92);hat.children.forEach(o=>o.position.y+=h==='wizard'?0:.09);hat.traverse(o=>{o.castShadow=true})};

/* green fog, stars and dust */
const soft=new T.CanvasTexture(cvs(128,128,g=>{for(const [x,y,r] of[[64,64,60],[44,52,34],[86,56,32],[62,86,34]]){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgb(255 255 255/.55)');q.addColorStop(1,'rgb(255 255 255/0)');g.fillStyle=q;g.fillRect(0,0,128,128)}}));
const puffs=Array.from({length:70},()=>{const m=new T.Sprite(new T.SpriteMaterial({map:soft,transparent:true,depthWrite:false,opacity:0}));m.visible=false;scene.add(m);return{m,v:V3(),t:9,life:1,size:1}});let pi=0;
const puff=(p,v,c,size,life)=>{const q=puffs[pi++%puffs.length];q.m.position.copy(p);q.v.copy(v);q.m.material.color.copy(lin(c));q.m.material.rotation=Math.random()*6;q.t=0;q.life=life;q.size=size;q.m.visible=true};
const rnd=(a,b)=>a+Math.random()*(b-a),GREEN=['#6fbf1f','#8fd62e','#4c9417','#a8e04a'];
const tailAt=()=>P[4].clone().applyMatrix4(snake.matrixWorld);
const gas=(n,pow=1)=>{const p=tailAt();for(let i=0;i<n;i++)puff(p.clone().add(V3(rnd(-.12,.12),rnd(-.05,.15),rnd(-.1,.1))),V3(rnd(-1.7,1.1)*pow,rnd(.1,1.7)*pow,rnd(-.2,1.1)*pow),GREEN[Math.random()*4|0],rnd(.7,1.5)*(pow>1?1.25:1),rnd(1.3,2.4))};

/* reactions. Each frame a reaction sets what it wants, and springs carry him there. */
const X={x:0,y:0,z:0,roll:0,pitch:0,yaw:0,mouth:0,lid:0,look:0,lookY:0,tail:0,hop:0,spin:0,squash:1,hatY:0,hatR:0,blush:0,tong:0,cross:0};let W={...X};
const once=(A,k,at,f)=>{if(A.t>=at&&!A[k]){A[k]=1;f()}};
const ACT={
dance:{d:1.7,f(A){const t=A.t,e=1-smooth(1.35,1.7,t);W.x=Math.sin(t*11)*.62*e;W.y=Math.abs(Math.cos(t*11))*.28*e;W.roll=-Math.sin(t*11)*.5*e;W.mouth=.75*e;W.lid=.35*e;W.hop=Math.abs(Math.sin(t*11))*.13*e;W.squash=1+Math.sin(t*22)*.05*e;W.hatY=Math.max(0,Math.sin(t*22))*.16*e;W.tail=.5+.5*Math.sin(t*22)}},
rocket:{d:2.1,f(A){const t=A.t;if(t<.42){W.squash=.74;W.lid=1;W.y=-.45;W.tail=.7;W.blush=.5}else{once(A,'a',.42,()=>{SFX.toot(1.1);gas(28,1.5)});const u=clamp((t-.42)/1.05);W.hop=Math.sin(u*Math.PI)*1.05;W.spin=smooth(0,1,u)*Math.PI*2;W.mouth=u<1?.95:.5;W.y=u<1?.25:0;W.tail=1;W.hatY=u<1?Math.sin(u*Math.PI)*.55:0;if(u<.6&&(A.c=(A.c||0)+1)%3===0)gas(2,.8);if(u>=1){once(A,'b',1.47,()=>{SFX.thud();for(let i=0;i<9;i++)puff(V3(rnd(-1.4,1.4),.12,rnd(.4,1.3)),V3(rnd(-1.2,1.2),rnd(.1,.4),.2),'#ffffff',.6,.7)});W.squash=t<1.6?.72:1;W.lid=.25}}}},
twirl:{d:1.8,f(A){const t=A.t,u=smooth(.12,1.25,t);W.spin=u*Math.PI*4;W.y=t<1.3?.42:0;W.squash=t<.14?.82:t<1.3?1.1:1;W.mouth=.6;W.lid=.3;W.hatR=t<1.3?.25:0;if(t>1.3)W.pitch=.45*Math.sin((t-1.3)*6.3)}},
toot:{d:2.1,f(A){const t=A.t;W.tail=t>.12&&t<1?1:.2;if(t<.2){W.lid=-.3;W.y=.12}else{once(A,'a',.2,()=>{SFX.toot(.55);gas(24)});W.hop=t<.5?Math.sin((t-.2)/.3*Math.PI)*.2:0;W.lid=t<.65?-.35:.45;W.mouth=t<.65?.45:0;W.look=t>.7?(t<1.35?-.75:.75):0;W.yaw=t>.7?(t<1.35?-.35:.35):0;W.y=t>.7?-.22:0;W.blush=t>.6?.75:.2;W.roll=t>.7?.16:0}if(t>1.9)W=Object.assign(W,X)}},
dizzy:{d:1.7,f(A){const t=A.t,e=1-smooth(1.3,1.7,t);once(A,'a',0,()=>SFX.wobble());W.x=Math.sin(t*9)*.45*e;W.z=Math.cos(t*9)*.3*e;W.roll=Math.sin(t*9+1)*.42*e;W.pitch=Math.cos(t*9)*.25*e;W.cross=e;W.look=Math.sin(t*13)*.6*e;W.lookY=Math.cos(t*13)*.5*e;W.tong=1*e;W.mouth=.3*e;W.hatR=Math.sin(t*9+2)*.3*e}},
sneeze:{d:1.9,f(A){const t=A.t;if(t<.6){const u=t/.6;W.z=-.4*u;W.y=.2*u;W.pitch=-.5*u;W.lid=.8*u;W.mouth=.6*u}else{once(A,'a',.6,()=>{SFX.sneeze();const p=head.localToWorld(V3(0,0,1));for(let i=0;i<9;i++)puff(p.clone(),V3(rnd(-.9,.9),rnd(-.6,.3),rnd(1,2.4)),'#ffffff',.42,.6)});W.z=t<.85?.55:0;W.y=t<.85?-.5:0;W.pitch=t<.85?.5:0;W.lid=t<.85?1:-.1;W.mouth=t<.85?.8:.1;W.hatY=t<1.5?-.24:0;W.hatR=t<1.5?.4:0;W.look=t>1&&t<1.5?.4:0}}},
wave:{d:1.2,f(A){const t=A.t;W.roll=Math.sin(t*10)*.3;W.mouth=.6;W.y=.15;W.lid=.2;W.tail=1}}};
const SETS={yes:['rocket','dance','twirl'],no:['toot','sneeze','toot','dizzy'],hi:['wave','toot','dance','rocket']};let A=null,last='';
SS.do=n=>{const s=SETS[n];if(s){const o=s.filter(k=>k!==last);n=o[Math.random()*o.length|0]}last=n;A={n,t:0};snake.rotation.y=0;spin=0;return n};

/* springs */
const mk=(k,d,x=0)=>({x,v:0,k,d}),go1=(s,to,dt)=>{s.v+=((to-s.x)*s.k-s.v*s.d)*dt;s.x+=s.v*dt;return s.x};
const K={x:mk(95,9),y:mk(95,9),z:mk(95,9),mx:mk(60,7),mz:mk(60,7),roll:mk(110,10),pitch:mk(110,10),yaw:mk(80,11),mouth:mk(260,20),lid:mk(420,34),look:mk(140,18),lookY:mk(140,18),tail:mk(120,8),hop:mk(420,34),squash:mk(300,13,1),hatY:mk(170,9),hatR:mk(120,8),blush:mk(30,10),tong:mk(200,18)};
let camY=2.45,spin=0,blink=2,flick=1.4,clock=0,pt=0;
const frame=dt=>{clock+=dt;const c=clock;W={...X};if(A){A.t+=dt;const a=ACT[A.n];if(A.t>a.d){A=null}else a.f(A)}
 blink-=dt;if(blink<-.13)blink=rnd(1.8,4.6);flick-=dt;if(flick<-.55)flick=rnd(1.6,4);
 const tongOut=Math.max(W.tong,flick<0&&!A?Math.sin(-flick/.55*Math.PI):0);
 const sub=Math.max(1,Math.ceil(dt/.012));for(let n=0;n<sub;n++){const h=dt/sub;
  go1(K.x,W.x+(Math.sin(c*.9)*.13+Math.sin(c*.37)*.1)*calm,h);go1(K.y,W.y+Math.sin(c*1.7)*.045*calm,h);go1(K.z,W.z+Math.cos(c*.7)*.06*calm,h);go1(K.mx,K.x.x*.35+Math.sin(c*.9-1)*.09,h);go1(K.mz,K.z.x*.4,h);
  go1(K.roll,W.roll+Math.sin(c*.9+.5)*.06*calm,h);go1(K.yaw,W.yaw+Math.sin(c*.45)*.16*calm,h);
  for(const k of['pitch','mouth','look','lookY','tail','hop','squash','hatY','hatR','blush'])go1(K[k],W[k],h);go1(K.lid,blink<0?1:W.lid,h);go1(K.tong,tongOut,h)}
 /* spine */
 const br=1+Math.sin(c*1.7)*.018*calm,nC=21,tl=clamp(K.tail.x,-.3,1.4);
 for(let i=0;i<=nC;i++){const k=i/nC,a=.5+k*Math.PI*2*2.02,R=mix(1.5,.6,Math.pow(k,1.05))*br+(i<4?(4-i)*.13:0)+Math.sin(c*1.1+i*.8)*.012;const wig=i<5?Math.sin(c*2.6+i*.9)*.05*(5-i)/5+(i<5?Math.sin(c*24)*.02*tl*(5-i):0):0;CP[i].set(Math.cos(a)*R,mix(.1,.33,clamp(k*3))+k*k*.62+(i<5?tl*.17*(5-i):0)+wig,Math.sin(a)*R*.94+wig)}
 const hx=K.x.x,hy=2.3+K.y.x,hz=.42+K.z.x;CP[22].set(-.12+K.mx.x*.2,1.13+K.y.x*.2,-.28);CP[23].set(-.02+K.mx.x*.6,1.5+K.y.x*.45,-.36+K.mz.x*.5);CP[24].set(mix(K.mx.x,hx,.45),1.9+K.y.x*.75,-.22+K.mz.x);CP[25].set(mix(K.mx.x,hx,.85),2.24+K.y.x*.95,.02+K.z.x*.85);CP[26].set(hx,hy+.03,hz-.1);
 for(let i=0;i<=N;i++)curve.getPoint(i/N,P[i]);
 let len=0;for(let i=0;i<=N;i++){const t=i/N;tan.subVectors(P[Math.min(N,i+1)],P[Math.max(0,i-1)]).normalize();if(i)len+=P[i].distanceTo(P[i-1]);const u=smooth(.76,.88,t);up.set(0,1-u,-u);up.addScaledVector(tan,-up.dot(tan)).normalize();side.crossVectors(tan,up);const r=radius(t)*(1+.035*Math.sin(c*1.7-t*6)*calm);
  for(let j=0;j<=M;j++){const a=j/M*Math.PI*2,q=i*(M+1)+j;dir.copy(up).multiplyScalar(Math.cos(a)).addScaledVector(side,Math.sin(a));pos[q*3]=P[i].x+dir.x*r;pos[q*3+1]=P[i].y+dir.y*r*.94;pos[q*3+2]=P[i].z+dir.z*r;nor[q*3]=dir.x;nor[q*3+1]=dir.y;nor[q*3+2]=dir.z;uv[q*2]=j/M;uv[q*2+1]=len*.62}}
 for(const k of['position','normal','uv'])geo.attributes[k].needsUpdate=true;
 head.position.set(hx,hy-.02,hz);head.rotation.set(.06+K.pitch.x,K.yaw.x-hx*.12,K.roll.x);
 jaw.rotation.x=.03+clamp(K.mouth.x,0,1.1)*.55;const L=clamp(K.lid.x,-.5,1);
 eyes.forEach(e=>{e.lid.rotation.x=mix(-.72,.62,clamp(L,-.35,1));e.low.rotation.x=Math.PI-mix(-.95,-.28,clamp(L,0,1));const cr=W.cross?e.s*-.3:0;e.ball.rotation.set(.04+K.lookY.x*.5,K.look.x*.7-hx*.1+cr-e.s*.06,0)});
 tongue.scale.set(1,1,Math.max(.01,K.tong.x*1.05));tongue.visible=K.tong.x>.04;tongue.rotation.x=Math.sin(c*32)*.22*K.tong.x+(W.tong?.5:0);
 hat.position.y=.45+K.hatY.x;hat.rotation.set(-.24+(K.hatY.x<0?-K.hatY.x*.9:0),0,K.hatR.x-K.x.v*.02);cheekMat.opacity=clamp(K.blush.x)*.8;
 cam.position.y=camY+Math.max(0,K.hop.x)*.72;spin=W.spin;snake.rotation.y=spin;snake.position.y=Math.max(0,K.hop.x);const q=clamp(K.squash.x,.6,1.3);snake.scale.set(1/Math.sqrt(q),q,1/Math.sqrt(q));
 for(const p of puffs)if(p.t<p.life){p.t+=dt;const u=clamp(p.t/p.life);p.m.position.addScaledVector(p.v,dt);p.v.multiplyScalar(1-dt*1.5);p.v.y+=dt*.12;p.m.scale.setScalar(p.size*(.35+1.25*Math.sqrt(u)));p.m.material.opacity=.92*Math.min(1,u*9)*(1-u);p.m.material.rotation+=dt*.35;if(u>=1)p.m.visible=false}};
const fit=(w,h)=>{const a=w/h;cam.aspect=a;const need=Math.max(4.75,3.9/a);cam.position.set(0,2.45,need/2/Math.tan(cam.fov*Math.PI/360)+.6);cam.lookAt(0,2.0,0);camY=cam.position.y;cam.updateProjectionMatrix()};
let size='';const el=rd.domElement;el.className='sss';el.setAttribute('role','img');el.setAttribute('aria-label','Sssid the snake');el.onclick=()=>SS.do('hi');
SS.place=()=>{const h=SS.host;if(!h)return;if(el.parentElement!==h){h.replaceChildren(el);size=''}dress(S.skin,S.hat)};
const resize=()=>{const w=SS.host.clientWidth,h=SS.host.clientHeight,k=w+'x'+h;if(k===size||!w||!h)return;size=k;rd.setPixelRatio(Math.min(2,devicePixelRatio||1));rd.setSize(w,h);fit(w,h)};
const pics={};SS.pic=(s,h)=>{const k=s+h;if(!pics[k]){const o=A;A=null;blink=2;flick=2;for(const k in K){K[k].x=k==='squash'?1:0;K[k].v=0}const sp=rd.getPixelRatio();rd.setPixelRatio(1);rd.setSize(260,240,false);fit(260,240);dress(s,h);for(const p of puffs)p.m.visible=false;frame(.016);rd.render(scene,cam);pics[k]=el.toDataURL();A=o;rd.setPixelRatio(sp);size='';dress(S.skin,S.hat)}return `<img alt="" src="${pics[k]}">`};
SS.step=dt=>{frame(dt);rd.render(scene,cam)};
SS.ready=true;dress(S.skin,S.hat);for(let i=0;i<60;i++)frame(.033);
const loop=t=>{requestAnimationFrame(loop);if(SS.stop||!el.isConnected||document.hidden){pt=t;return}resize();const dt=Math.min(.05,(t-pt)/1000);pt=t;SS.step(dt)};
requestAnimationFrame(loop);SS.place()}
