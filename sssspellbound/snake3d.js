/* Sssid in 3D: scaly skin, springy neck, blinking eyes, and silly reactions.
   SS.mount(el) puts him in a box, SS.do('yes'|'no'|name) makes him react. Without WebGL the flat drawing stays. */
const SS={ready:false,host:null,opt:{},
/* what to show: {} is the snake the child plays as, {skin:s,hat:h} tries another one on, {egg:n} puts his egg beside him with n cracks, {egg:n,big:i} is the egg of baby i alone, {baby:i} is a hatched baby */
mount(el,opt={}){SS.host=el;SS.opt=opt;SS.onTap=null;if(!el)return;if(SS.ready)SS.place();else el.innerHTML=opt.big!=null?eggArt():opt.baby!=null?hero('b'+opt.baby,'none'):hero(S.skin,S.hat)},do(){return ''},loud:()=>false,time:()=>1750,crack(){},hatch(){},babyPic:i=>hero('b'+i,'none'),pic:(s,h)=>hero(s,h)};
{const sc=document.createElement('script');sc.src='three.min.js';sc.async=true;sc.onload=()=>{try{build3d()}catch(e){console.warn('3D off',e)}};document.head.append(sc)}
function build3d(){
const T=THREE,V3=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),smooth=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
const lin=c=>new T.Color(c).convertSRGBToLinear();
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches?.35:1;
const rd=new T.WebGLRenderer({antialias:true,alpha:true});rd.outputEncoding=T.sRGBEncoding;rd.shadowMap.enabled=true;rd.shadowMap.type=T.PCFSoftShadowMap;rd.setClearColor(0,0);
const scene=new T.Scene,cam=new T.PerspectiveCamera(34,1,.1,60);
scene.add(new T.HemisphereLight('#ffffff','#a08c78',.5));
/* a bright sky with a window of light, so wet eyes and scales have something to reflect */
{const e=new T.Scene,g=new T.SphereGeometry(10,32,16),cl=[],p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i)/10,c=y>0?new T.Color(.62,.8,1).lerp(new T.Color(.25,.5,.9),y):new T.Color(.5,.42,.3).lerp(new T.Color(.12,.1,.07),-y);cl.push(c.r,c.g,c.b)}
 g.setAttribute('color',new T.Float32BufferAttribute(cl,3));e.add(new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide})));
 for(const [x,y,z,w,h,k] of[[-5,6,5,4,3,9],[6,5,2,2,4,4],[0,8,-3,5,2,4]]){const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(k,k,k*.94),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)}
 const pm=new T.PMREMGenerator(rd);scene.environment=pm.fromScene(e,.03).texture;pm.dispose()}
const sun=new T.DirectionalLight('#fff1d6',1.15);sun.position.set(-3.5,7,5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-4,right:4,top:5,bottom:-3,near:1,far:18});sun.shadow.bias=-.002;sun.shadow.normalBias=.03;scene.add(sun);
const rim=new T.DirectionalLight('#bfe8ff',.35);rim.position.set(4,3,-4);scene.add(rim);
const ground=new T.Mesh(new T.PlaneGeometry(30,30),new T.ShadowMaterial({opacity:.24}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
const snake=new T.Group;scene.add(snake);

/* skin: overlapping scales, a pattern down the back and a pale belly */
const cvs=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const shade=(hex,k)=>{const c=new T.Color(hex);k>0?c.lerp(new T.Color('#ffffff'),k):c.lerp(new T.Color('#000000'),-k);return '#'+c.getHexString()};
/* real snakes to borrow from: [base, saddles, outline, belly, pattern] */
const NAT={coral:['#ee8340','#c02f1a','#3f0f0a','#fbe9cf','saddle'],lime:['#69b82f','#d9ec7a','#2f6a17','#eef5b0','saddle'],ocean:['#3593c4','#123f6e','#0a2442','#dcf0f3','saddle'],tiger:['#f0a92c','#3b1a0b','#1d0c05','#fbe9bd','band'],berry:['#c2417f','#5e1240','#320620','#fbd9e4','saddle'],zebra:['#f1ecdd','#1d1a1c','#0c0a0b','#fffaf0','band'],lava:['#2b2023','#e2451a','#ffb02e','#e98a4a','saddle'],gold:['#e9bd4d','#a86a17','#5a3407','#fff2c9','saddle']};
const NX=34,NY=26,frac=x=>x-Math.floor(x),hash=(a,b)=>frac(Math.sin(a*127.1+b*311.7)*43758.5);
const scales=(g,w,h,fill)=>{const dx=w/NX,dy=h/NY;for(let j=NY;j>=-1;j--)for(let i=-1;i<=NX;i++)fill(g,(i+(j&1?.5:0)+.5)*dx,(j+.5)*dy,dx,dy,hash((i+NX)%NX,(j+NY)%NY))};
const scale=(g,x,y,dx,dy)=>{g.beginPath();g.moveTo(x-dx*.5,y-dy*.55);g.quadraticCurveTo(x-dx*.56,y+dy*.4,x,y+dy*.95);g.quadraticCurveTo(x+dx*.56,y+dy*.4,x+dx*.5,y-dy*.55);g.closePath()};
/* the wide plates a snake walks on */
const belly=(g,w,h,f)=>{const n=16,dy=h/n,x0=w*.375,x1=w*.625;for(let j=n;j>=-1;j--){const y=j*dy;g.beginPath();g.moveTo(x0,y-dy*.3);g.lineTo(x1,y-dy*.3);g.quadraticCurveTo(x1-w*.01,y+dy*.8,w/2,y+dy*1.02);g.quadraticCurveTo(x0+w*.01,y+dy*.8,x0,y-dy*.3);g.closePath();f(g,y,dy,((j%n)+n)%n)}};
const rep=t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
const bump=rep(new T.CanvasTexture(cvs(1024,1024,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);scales(g,w,h,(g,x,y,dx,dy)=>{const q=g.createLinearGradient(0,y-dy*.5,0,y+dy*.95);q.addColorStop(0,'#3a3a3a');q.addColorStop(.7,'#e8e8e8');q.addColorStop(1,'#fff');g.fillStyle=q;scale(g,x,y,dx,dy);g.fill();g.strokeStyle='#000';g.lineWidth=2.4;g.stroke()});belly(g,w,h,(g,y,dy)=>{const q=g.createLinearGradient(0,y-dy*.3,0,y+dy);q.addColorStop(0,'#666');q.addColorStop(1,'#fff');g.fillStyle=q;g.fill();g.strokeStyle='#000';g.lineWidth=4;g.stroke()})})));
const skinTex=([a,b,c,d,kind],size=1024)=>{const t=rep(new T.CanvasTexture(cvs(size,size,(g,w,h)=>{
 const col=(u,v)=>{const s=Math.abs(frac(u+.5)-.5)*2,wob=.05*Math.sin(v*Math.PI*6+u*19)+.04*Math.sin(u*31-v*Math.PI*4);
  if(kind==='mech'){const k=frac(v*6);return k<.07?c:k>.42&&k<.58&&s>.25?b:s<.1?shade(a,-.3):a}
  if(kind==='star'){const z=hash(Math.floor(u*NX)+7,Math.floor(v*NY)+3);if(z>.93)return z>.975?'#fff6c4':'#ffffff';const q=.5+.5*Math.sin(u*Math.PI*4+Math.sin(v*Math.PI*4)*1.6);return q>.82?b:q>.66?shade(b,-.35):q<.22?c:a}
  if(kind==='flame'){const e=.3+.2*Math.abs(frac(v*7)-.5)*2+.05*Math.sin(v*Math.PI*6);return s<e-.12?b:s<e?shade(b,-.25):s<e+.1?c:a}
  if(kind==='band'){const k=frac(v*3+.06*Math.sin(u*Math.PI*4)),e=Math.abs(k-.5)*2+wob;return e<.44?b:e<.54?c:a}
  const n=Math.floor(v*3),k=Math.abs(frac(v*3)-.5)*2,r=Math.hypot(s/(.46+.07*hash(n,3)),k/.74)+wob*1.6;if(r<.86)return r<.42?shade(b,.1):b;if(r<1.06)return c;
  const k2=Math.abs(frac(v*3+.5)-.5)*2,r2=Math.hypot((s-.6)/.13,k2/.34)+wob;return r2<.8?b:r2<1.12?c:a};
 scales(g,w,h,(g,x,y,dx,dy,z)=>{const k=col((x/w+1)%1,(y/h+1)%1),q=g.createLinearGradient(0,y-dy*.5,0,y+dy*.95);q.addColorStop(0,shade(k,-.34));q.addColorStop(.5,shade(k,z*.14-.07));q.addColorStop(1,shade(k,.13));g.fillStyle=q;scale(g,x,y,dx,dy);g.fill()});
 belly(g,w,h,(g,y,dy,j)=>{const q=g.createLinearGradient(0,y,0,y+dy);q.addColorStop(0,shade(d,-.2));q.addColorStop(.5,d);q.addColorStop(1,shade(d,.4));g.fillStyle=q;g.fill();if(hash(j,9)>.45){g.save();g.clip();g.globalAlpha=.55;g.fillStyle=b;g.fillRect(w*(hash(j,4)>.5?.385:.555),y-dy,w*.06,dy*3);g.restore()}})})));t.encoding=T.sRGBEncoding;return t};
/* head: big smooth plates, a dark arrow on top and a stripe through each eye, as on a corn snake */
const PL=[];for(let i=0;i<420;i++){const y=1-(i+.5)/210,r=Math.sqrt(1-y*y),f=i*2.39996,x=Math.cos(f)*r,z=Math.sin(f)*r;if(y<-.05||(z>-.15&&y>.45&&i%4))continue;PL.push([x,y,z])}
const HW=512,HH=256,plate=new Uint16Array(HW*HH),edge=new Float32Array(HW*HH);
for(let j=0;j<HH;j++)for(let i=0;i<HW;i++){const ph=(i+.5)/HW*Math.PI*2,th=(j+.5)/HH*Math.PI,x=-Math.cos(ph)*Math.sin(th),y=Math.cos(th),z=Math.sin(ph)*Math.sin(th);let m1=9,m2=9,b=0;if(y>-.2)for(let k=0;k<PL.length;k++){const p=PL[k],d=(p[0]-x)**2+(p[1]-y)**2+(p[2]-z)**2;if(d<m1){m2=m1;m1=d;b=k}else if(d<m2)m2=d}plate[j*HW+i]=b;edge[j*HW+i]=Math.sqrt(m2)-Math.sqrt(m1)}
const headMap=f=>{const t=new T.CanvasTexture(cvs(HW,HH,g=>{const im=g.createImageData(HW,HH);for(let j=0;j<HH;j++)for(let i=0;i<HW;i++){const n=j*HW+i,ph=(i+.5)/HW*Math.PI*2,th=(j+.5)/HH*Math.PI,c=f(-Math.cos(ph)*Math.sin(th),Math.cos(th),Math.sin(ph)*Math.sin(th),edge[n],plate[n]);im.data.set([c[0],c[1],c[2],255],n*4)}g.putImageData(im,0,0)}));t.anisotropy=4;return t};
const headBump=headMap((x,y,z,e)=>{const k=clamp(e/.045)**.6*255;return[k,k,k]});
const rgb=h=>{const c=new T.Color(h);return[c.r*255,c.g*255,c.b*255]},blend=(p,q,k)=>p.map((v,i)=>v+(q[i]-v)*k);
const headTex=([a,b,c,d])=>{const A=rgb(a),B=rgb(b),C=rgb(c),D=rgb(d),t=headMap((x,y,z,e,n)=>{const X=Math.abs(x);let m=0;
 m=Math.max(m,1-Math.abs(X-(.16+Math.max(0,.15-z)*.42))/.13)*(z<.3&&y>.3?1:0);                       /* arrow */
 m=Math.max(m,(1-Math.abs(z-.52+X*.35)/.12)*(y>.35&&X<.62?1:0));                                      /* bar between the eyes */
 m=Math.max(m,(1-Math.abs(y-.36-(z-.3)*.34)/.13)*(X>.5&&z<.62?1:0));                                   /* stripe behind the eye */
 let k=A;if(m>.28)k=B;else if(m>0)k=C;if(y<.2)k=blend(D,A,smooth(.1,.2,y)*.7);
 k=blend(k,[255,255,255],hash(n,1)*.09);if(y<-.03)return[122,30,52];return blend(blend(k,C,.34),k,clamp(e/.035)**.7)});t.encoding=T.sRGBEncoding;return t};
const bodyMat=new T.MeshStandardMaterial({roughness:.36,metalness:0,bumpMap:bump,bumpScale:.016,envMapIntensity:.62}),headMat=new T.MeshStandardMaterial({roughness:.34,bumpMap:headBump,bumpScale:.012,envMapIntensity:.62}),jawMat=new T.MeshStandardMaterial({roughness:.42,envMapIntensity:.6}),lidMat=new T.MeshStandardMaterial({roughness:.5,envMapIntensity:.4,bumpMap:headBump,bumpScale:.006}),cheekMat=new T.MeshStandardMaterial({color:lin('#ff7f9c'),transparent:true,opacity:0,roughness:.9});

/* body: a tube rebuilt every frame around a moving spine */
const N=150,M=22,pos=new Float32Array((N+1)*(M+1)*3),nor=new Float32Array(pos.length),uv=new Float32Array((N+1)*(M+1)*2),idx=[];
for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=i*(M+1)+j,b=a+M+1;idx.push(a,a+1,b,b,a+1,b+1)}
const geo=new T.BufferGeometry;geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('normal',new T.BufferAttribute(nor,3));geo.setAttribute('uv',new T.BufferAttribute(uv,2));geo.setIndex(idx);
const body=new T.Mesh(geo,bodyMat);body.castShadow=body.receiveShadow=true;body.frustumCulled=false;snake.add(body);
const CP=Array.from({length:27},()=>V3()),curve=new T.CatmullRomCurve3(CP,false,'centripetal'),P=Array.from({length:N+1},()=>V3()),tan=V3(),up=V3(),Q=V3(),side=V3(),dir=V3();
const radius=t=>t<.36?mix(.035,.33,Math.pow(t/.36,.75)):t<.72?.33:mix(.33,.26,smooth(.72,.97,t));

/* head */
const head=new T.Group;head.scale.setScalar(1.42);snake.add(head);
const shape=(g,low)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const f=clamp((z+.25)/1.25),X=x*.6*(1-.34*f*f)*(1+.16*Math.exp(-((z+.42)**2)*9)),lift=.15*x*x+.05*f;let Y;
  if(low)Y=y>0?y*.05:y*.21*(1-.25*f);else Y=y<0?y*.05:y*(.45-.2*f*f)+(Math.abs(x)>.35&&z>.05&&z<.75?y*.07:0);
  p.setXYZ(i,X,Y+lift,z*(low?.9:.94))}g.computeVertexNormals();return g};
const add=(p,g,m,x=0,y=0,z=0,sh=true)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=sh;p.add(o);return o};
const skull=add(head,shape(new T.SphereGeometry(1,48,36)),headMat);skull.receiveShadow=true;
const jaw=new T.Group;jaw.position.set(0,-.02,-.45);head.add(jaw);add(jaw,shape(new T.SphereGeometry(1,40,28),true),jawMat,0,0,.45);
const pink=new T.MeshStandardMaterial({color:lin('#b3264a'),roughness:.35}),gum=add(jaw,new T.SphereGeometry(1,28,14),pink,0,.1,.48,false);gum.scale.set(.48,.035,.79);
const roof=add(head,new T.SphereGeometry(1,28,14),pink,0,.07,.02,false);roof.scale.set(.48,.03,.82);
const dark=new T.MeshStandardMaterial({color:lin('#231318'),roughness:.6});for(const s of[-1,1]){const n=add(head,new T.SphereGeometry(.03,10,8),dark,s*.13,.24,.865,false);n.scale.set(1,.75,.6)}
const irisT=new T.CanvasTexture(cvs(512,256,(g,w,h)=>{g.fillStyle='#fffdf6';g.fillRect(0,0,w,h);const x=128,y=128;let q=g.createRadialGradient(x,y,8,x,y,56);q.addColorStop(0,'#ffe15a');q.addColorStop(.7,'#f29a1f');q.addColorStop(1,'#7a3b06');g.fillStyle=q;g.beginPath();g.arc(x,y,56,0,7);g.fill();g.strokeStyle='rgb(90 40 0/.35)';for(let a=0;a<40;a++){g.beginPath();g.moveTo(x+Math.cos(a/6.4)*24,y+Math.sin(a/6.4)*24);g.lineTo(x+Math.cos(a/6.4)*53,y+Math.sin(a/6.4)*53);g.stroke()}g.fillStyle='#140b08';g.beginPath();g.ellipse(x,y,25,40,0,0,7);g.fill()}));irisT.encoding=T.sRGBEncoding;
const eyeMat=new T.MeshPhysicalMaterial({map:irisT,roughness:.12,clearcoat:1,clearcoatRoughness:.05}),glint=new T.MeshBasicMaterial({color:lin('#ffffff')});
const eyes=[-1,1].map(s=>{const g=new T.Group;g.position.set(s*.32,.325,.38);g.scale.setScalar(1.06);head.add(g);const ball=add(g,new T.SphereGeometry(.215,32,24),eyeMat),lid=add(g,new T.SphereGeometry(.232,28,14,0,Math.PI*2,0,Math.PI/2),lidMat),low=add(g,new T.SphereGeometry(.228,28,14,0,Math.PI*2,0,Math.PI/2),lidMat);const gl=add(g,new T.SphereGeometry(.036,10,8),glint,-.075,.1,.178,false);const ch=add(head,new T.SphereGeometry(.15,18,12),cheekMat,s*.44,.13,.46,false);ch.scale.set(1,.7,.55);return{g,ball,lid,low,s,gl}});
const browMat=new T.MeshStandardMaterial({color:lin('#3a1a12'),roughness:.8}),brows=[-1,1].map(s=>{const m=add(head,new T.TubeGeometry(new T.CatmullRomCurve3([V3(-.17,-.02,0),V3(0,.045,.02),V3(.17,-.02,0)]),12,.032,8),browMat,s*.33,.6,.42);return{m,s}});
const tongue=new T.Group;tongue.position.set(0,.09,.64);head.add(tongue);const tm=new T.MeshStandardMaterial({color:lin('#e0294f'),roughness:.35});{const tube=(pts,r)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V3(...p))),16,r,8);add(tongue,tube([[0,0,0],[0,.02,.25],[0,-.03,.5]],.032),tm);for(const s of[-1,1])add(tongue,tube([[0,-.03,.48],[s*.05,-.05,.6],[s*.13,-.03,.72]],.022),tm)}

/* hats */
const hat=new T.Group;hat.position.set(0,.4,-.16);hat.scale.setScalar(.74);head.add(hat);const std=(c,o={})=>new T.MeshStandardMaterial({color:lin(c),roughness:.7,side:T.DoubleSide,...o});
const lathe=(pts,m,seg=36)=>new T.Mesh(new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),seg),m);
const HAT3={none(){},
wizard(h){const m=std('#3f33b0'),cone=lathe([[.42,0],[.37,.12],[.27,.45],[.15,.82],[.03,1.12],[0,1.14]],m),p=cone.geometry.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);p.setX(i,p.getX(i)+.2*y*y*y*.8);p.setZ(i,p.getZ(i)-.16*y*y)}cone.geometry.computeVertexNormals();h.add(cone,lathe([[.4,.03],[.7,-.03],[.72,0],[.42,.07]],m),lathe([[.424,.05],[.4,.16],[.41,.05]],std('#ffd23f',{metalness:.3,roughness:.35})));const st=new T.Shape;for(let i=0;i<10;i++){const r=i%2?.055:.12,a=Math.PI/2+i*Math.PI/5;st[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}const s=new T.Mesh(new T.ExtrudeGeometry(st,{depth:.02,bevelEnabled:false}),std('#ffd23f',{metalness:.3,roughness:.35}));s.position.set(.02,.45,.235);s.rotation.x=-.3;h.add(s)},
cap(h){h.add(new T.Mesh(new T.SphereGeometry(.45,32,16,0,Math.PI*2,0,Math.PI/2),std('#e8364f')));const v=new T.Mesh(new T.CylinderGeometry(.34,.34,.04,28,1,false,0,Math.PI),std('#b8203a'));v.rotation.y=Math.PI/2;v.position.set(0,.03,-.36);h.add(v);const b=new T.Mesh(new T.SphereGeometry(.05,12,8),std('#ffffff'));b.position.y=.45;h.add(b)},
party(h){const t=new T.CanvasTexture(cvs(128,128,(g)=>{g.fillStyle='#24c2a5';g.fillRect(0,0,128,128);g.fillStyle='#ffd23f';for(let i=0;i<4;i++)g.fillRect(0,i*32,128,13)}));const c=new T.Mesh(new T.ConeGeometry(.33,.85,32,1,true),std('#ffffff',{map:t}));c.position.y=.42;const b=new T.Mesh(new T.IcosahedronGeometry(.1,1),std('#ff4f7b'));b.position.y=.87;h.add(c,b)},
pirate(h){const m=std('#23262e');const br=lathe([[.36,0],[.72,.05],[.74,.09],[.38,.06]],m),p=br.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),r=Math.hypot(x,z);if(r>.5)p.setY(i,p.getY(i)+Math.abs(z/r)*.42)}br.geometry.computeVertexNormals();h.add(br,new T.Mesh(new T.SphereGeometry(.42,28,14,0,Math.PI*2,0,Math.PI/2),m));const s=new T.Mesh(new T.SphereGeometry(.1,16,12),std('#ffffff'));s.scale.z=.35;s.position.set(0,.3,.72);h.add(s)},
flowers(h){const c=['#ff7fb0','#ffd23f','#ffffff','#9b7bff'];for(let i=0;i<10;i++){const a=i*Math.PI/5,x=Math.cos(a)*.44,z=Math.sin(a)*.44,f=new T.Group;for(let j=0;j<5;j++){const p=new T.Mesh(new T.SphereGeometry(.06,10,8),std(c[i%4]));p.position.set(Math.cos(j*1.257)*.075,Math.sin(j*1.257)*.075,0);p.scale.z=.45;f.add(p)}const m=new T.Mesh(new T.SphereGeometry(.045,10,8),std(i%4===1?'#ff8a1f':'#ffc928'));m.position.z=.03;f.add(m);f.position.set(x,.08,z);f.lookAt(x*3,.5,z*3);h.add(f)}const v=new T.Mesh(new T.TorusGeometry(.42,.035,8,40),std('#4f9a3a'));v.rotation.x=Math.PI/2;v.position.y=.06;h.add(v)},
chef(h){const m=std('#ffffff',{roughness:.9});h.add(lathe([[.36,0],[.38,.02],[.37,.34],[.34,.36]],m));for(let i=0;i<7;i++){const a=i*Math.PI*2/6,b=new T.Mesh(new T.SphereGeometry(i<6?.24:.32,18,14),m);b.position.set(i<6?Math.cos(a)*.24:0,i<6?.5:.6,i<6?Math.sin(a)*.24:0);h.add(b)}},
phones(h){const k=std('#23262e',{roughness:.35}),p=std('#ff4f7b',{roughness:.4}),b=new T.Mesh(new T.TorusGeometry(.74,.055,12,40,Math.PI),k);b.position.y=-.28;h.add(b);for(const s of[-1,1]){const c=new T.Mesh(new T.CylinderGeometry(.24,.24,.16,28),p);c.rotation.z=Math.PI/2;c.position.set(s*.76,-.3,0);const r=new T.Mesh(new T.TorusGeometry(.2,.07,10,28),k);r.rotation.y=Math.PI/2;r.position.set(s*.68,-.3,0);h.add(c,r)}},
crown(h){const g=std('#ffcb2e',{metalness:.65,roughness:.28});h.add(lathe([[.4,0],[.42,.0],[.44,.24],[.41,.24],[.39,0]],g));for(let i=0;i<8;i++){const a=i*Math.PI/4,c=new T.Mesh(new T.ConeGeometry(.1,.24,4),g);c.position.set(Math.cos(a)*.425,.34,Math.sin(a)*.425);const b=new T.Mesh(new T.SphereGeometry(.045,12,8),std(i%2?'#ff4f7b':'#2fb6e8',{roughness:.2}));b.position.set(Math.cos(a+.39)*.445,.12,Math.sin(a+.39)*.445);h.add(c,b)}}};
/* a baby wears the top of its own egg */
HAT3.shell=h=>{const m=new T.Mesh(shellGeo(1),new T.MeshPhysicalMaterial({map:eggTex(eggOf,0),side:T.DoubleSide,roughness:.5}));m.scale.setScalar(.62);m.position.y=-.02;m.rotation.z=.12;h.add(m)};
/* the eggs: two shells that meet in a zigzag, so a whole egg can break open */
const EN=56,SEAM=1.72,zig=i=>{i=((i%EN)+EN)%EN;return i%4===0?-.075-.05*hash(i,2):i%4===2?.075+.05*hash(i,5):0};
const shellGeo=top=>{const R=16,p=[],n=[],t=[],ix=[],at=f=>{const y=-Math.cos(f);return[.76*Math.sin(f)*(1-.13*y),y]};
 for(let r=0;r<=R;r++)for(let i=0;i<=EN;i++){const cut=SEAM+zig(i),f=top?mix(cut,Math.PI,r/R):mix(0,cut,r/R),a=i/EN*Math.PI*2,[x,y]=at(f),[x0,y0]=at(f-.01),[x1,y1]=at(f+.01),L=Math.hypot(x1-x0,y1-y0);p.push(Math.cos(a)*x,y,Math.sin(a)*x);n.push(Math.cos(a)*(y1-y0)/L,-(x1-x0)/L,Math.sin(a)*(y1-y0)/L);t.push(i/EN,f/Math.PI)}
 for(let r=0;r<R;r++)for(let i=0;i<EN;i++){const a=r*(EN+1)+i,b=a+EN+1;ix.push(a,b,a+1,b,b+1,a+1)}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(t,2));g.setIndex(ix);return g};
/* pale shell with speckles in the baby's own colours, and cracks that spread from the front */
const eggCols=i=>{const [a,b]=baby(i).skin;return[shade(a,.5),shade(a,-.08),b]};let eggTexs={};
const eggTex=(i,cr)=>{const k=i+'/'+cr;if(eggTexs[k])return eggTexs[k];const ks=Object.keys(eggTexs);if(ks.length>7){eggTexs[ks[0]].dispose();delete eggTexs[ks[0]]}
 const [c0,c1,c2]=eggCols(i),t=new T.CanvasTexture(cvs(1024,512,(g,w,h)=>{g.fillStyle=c0;g.fillRect(0,0,w,h);
  for(let s=0;s<150;s++){const x=hash(s,i+1)*w,y=h*(.1+.8*hash(s,i+40)),r=2+hash(s,i+80)**4*24,squeeze=1/Math.max(.3,Math.sin(y/h*Math.PI));g.fillStyle=hash(s,3)>.62?c2:c1;g.globalAlpha=.55+.4*hash(s,6);for(const o of[-w,0,w]){g.beginPath();for(let a=0;a<12;a++){const q=r*(.75+.4*hash(s*13+a,7)),z=a/12*Math.PI*2;g[a?'lineTo':'moveTo'](x+o+Math.cos(z)*q*squeeze,y+Math.sin(z)*q)}g.fill()}}
  g.globalAlpha=1;const reach=[0,3,7,EN/2][cr];if(reach){const pt=j=>[j/EN*w,(1-(SEAM+zig(j))/Math.PI)*h];g.lineJoin=g.lineCap='round';for(const [lw,col] of[[9,'rgb(255 255 255/.7)'],[5,'#2a1a12']]){g.strokeStyle=col;g.lineWidth=lw;for(const o of[-w,0,w]){g.beginPath();for(let j=EN/4-reach;j<=EN/4+reach;j++){const [x,y]=pt(j);g[j===EN/4-reach?'moveTo':'lineTo'](x+o,y)}for(let j=EN/4-reach+2;j<EN/4+reach;j+=4){const [x,y]=pt(j),s=hash(j,8)>.5?1:-1;g.moveTo(x+o,y);g.lineTo(x+o+16*s,y-26-20*hash(j,4));g.lineTo(x+o+4*s,y-50-30*hash(j,9))}g.stroke()}}}}));
 t.encoding=T.sRGBEncoding;t.wrapS=T.RepeatWrapping;t.anisotropy=4;return eggTexs[k]=t};
const EG=new T.Group,eggMat=new T.MeshPhysicalMaterial({roughness:.42,clearcoat:.35,clearcoatRoughness:.3,side:T.DoubleSide});EG.visible=false;scene.add(EG);
const eggLow=new T.Mesh(shellGeo(0),eggMat),eggTop=new T.Mesh(shellGeo(1),eggMat);for(const m of[eggLow,eggTop]){m.castShadow=true;EG.add(m)}
/* a baby wears the top of its own egg */
const capGeo=shellGeo(1);HAT3.shell=(h,sk)=>{const m=new T.Mesh(capGeo,new T.MeshPhysicalMaterial({map:eggTex(+sk.slice(1),0),side:T.DoubleSide,roughness:.45}));m.scale.setScalar(.6);m.position.y=-.06;m.rotation.set(-.1,0,-.16);h.add(m)};
/* parts that make each snake its own animal: gear moves with the head, rear with the tip of the tail, back with the neck. Each returns what to do every frame. */
const gear=new T.Group,rear=new T.Group,back=new T.Group;head.add(gear);snake.add(rear,back);let kit=null;
const spike=(r,h,m,x,y,z,rx=0,rz=0)=>{const o=new T.Mesh(new T.ConeGeometry(r,h,14),m);o.position.set(x,y,z);o.rotation.set(rx,0,rz);return o};
const see=k=>{for(const m of[bodyMat,headMat,jawMat,lidMat]){m.transparent=k<.999;m.opacity=k}body.castShadow=skull.castShadow=k>.5};
const KIT={
rattles(){const m=std('#d8bd86',{roughness:.45}),d=std('#8d6a37',{roughness:.5});for(let i=0;i<7;i++){const r=.105-i*.008,o=new T.Mesh(new T.SphereGeometry(r,16,12),i%2?d:m);o.scale.y=.62;o.position.y=.04+i*.085;rear.add(o)}return c=>{rear.rotateZ(Math.sin(c*75)*(.05+.4*K.part.x));rear.scale.setScalar(1.25)}},
splash(){const m=std('#153f86',{roughness:.4}),o=new T.Mesh(new T.SphereGeometry(1,24,16),m);o.scale.set(.2,.36,.035);o.position.y=.26;rear.add(o);for(let i=0;i<5;i++){const f=new T.Mesh(new T.SphereGeometry(1,14,10),std(i%2?'#ffd23f':'#ff7f5c',{roughness:.45}));f.scale.set(.035,.2-.03*Math.abs(i-2),.12);f.position.set(0,.6-.015*i*i,.12-i*.2);f.rotation.x=-.35;gear.add(f)}return c=>{rear.rotateY(Math.sin(c*3)*.6)}},
dusty(){const m=std('#8a6234',{roughness:.6});for(const s of[-1,1]){const h=spike(.075,.42,m,s*.33,.72,.3,-.25,-s*.22);gear.add(h)}},
coco(c0){const g=new T.SphereGeometry(1,40,28),p=g.attributes.position,cl=[],A=new T.Color(c0[0]).convertSRGBToLinear(),B=new T.Color(c0[1]).convertSRGBToLinear(),D=new T.Color(c0[3]).convertSRGBToLinear(),E=new T.Color(c0[2]).convertSRGBToLinear();
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);let k=z>0?(frac(y*3.2)<.16?E:D):(Math.abs(Math.hypot(Math.abs(x)-.42,y-.15)-.2)<.07?B:A);if(Math.hypot(x,y)>.93)k=E;cl.push(k.r,k.g,k.b);p.setXYZ(i,x*(1-.22*Math.max(0,-y)),y,z+.9*x*x)}
 g.setAttribute('color',new T.Float32BufferAttribute(cl,3));g.computeVertexNormals();const h=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.45,side:T.DoubleSide}));h.position.set(0,-.42,-.5);gear.add(h);
 for(const s of[-1,0,1]){const j=new T.Mesh(new T.OctahedronGeometry(s?.075:.1),std(s?'#ffcb2e':'#ff4f7b',{metalness:.4,roughness:.2}));j.position.set(s*.2,.55-(s?.02:0),.5);gear.add(j)}
 return()=>{const k=clamp(K.part.x,0,1.15);h.scale.set(mix(.78,1.16,k),mix(.8,1.02,k),.13)}},
boo(){see(.84);const m=new T.MeshBasicMaterial({color:lin('#ffffff'),transparent:true,opacity:.5});const o=[0,1,2].map(i=>{const q=new T.Mesh(new T.SphereGeometry(.07-.015*i,12,8),m);back.add(q);return q});return c=>{const k=clamp(K.part.x);see(mix(.84,.02,k));o.forEach((q,i)=>q.position.set(Math.cos(c*1.1+i*2.1)*1.25,.5+.5*Math.sin(c*1.6+i),Math.sin(c*1.1+i*2.1)*.6));for(const q of[jaw,brows[0].m,brows[1].m])q.visible=k<.6;roof.visible=k<.6;cheekMat.opacity*=1-k}},
bolts(){for(const m of[bodyMat,headMat,jawMat,lidMat]){m.metalness=.62;m.roughness=.3}const k=std('#3b4653',{metalness:.6,roughness:.3}),r=new T.Mesh(new T.CylinderGeometry(.018,.018,.42,8),k);r.position.set(.36,.72,-.12);r.rotation.z=-.35;const b=new T.MeshStandardMaterial({color:lin('#ff5a3c'),emissive:lin('#ff3a1c'),roughness:.3}),l=new T.Mesh(new T.SphereGeometry(.075,16,12),b);l.position.set(.435,.93,-.12);gear.add(r,l);for(const s of[-1,1]){const q=new T.Mesh(new T.CylinderGeometry(.13,.13,.12,6),std('#ff8a1f',{metalness:.5,roughness:.35}));q.rotation.z=Math.PI/2;q.position.set(s*.66,.12,-.38);gear.add(q)}
 return c=>{b.emissiveIntensity=(K.part.x>.4?frac(c*6):frac(c*.8))<.5?1.6:.1}},
cosmo(c0){bodyMat.emissive.set('#ffffff');bodyMat.emissiveMap=texes[c0.k];bodyMat.emissiveIntensity=.42;const m=new T.Mesh(new T.TorusGeometry(1.02,.05,10,60),std('#ffd98a',{roughness:.35,metalness:.2})),n=new T.Mesh(new T.TorusGeometry(1.18,.028,8,60),std('#8fe3ff',{roughness:.35}));for(const o of[m,n]){o.scale.z=.35;o.rotation.x=Math.PI/2}const t=new T.Group;t.add(m,n);t.position.set(0,.62,-.2);t.rotation.set(-.42,0,.2);const st=[0,1,2,3].map(i=>{const q=new T.Mesh(new T.OctahedronGeometry(.075),new T.MeshBasicMaterial({color:lin(['#fff3b0','#8fe3ff','#ff9be0','#ffffff'][i])}));back.add(q);return q});gear.add(t);
 return c=>{st.forEach((q,i)=>{const a=c*.7+i*1.57;q.position.set(Math.cos(a)*1.45,.3+.55*Math.sin(c*.9+i*2),Math.sin(a)*.8);q.rotation.y=c*2;q.scale.setScalar(.7+.4*Math.sin(c*5+i*2))})}},
blaze(c0){const m=std('#ffcf6a',{roughness:.4}),d=std('#7d130d',{roughness:.55});for(const s of[-1,1]){const h=spike(.1,.62,m,s*.3,.62,-.42,-.95,-s*.3);gear.add(h)}for(let i=0;i<4;i++)gear.add(spike(.07,.2,m,0,.56-.02*i*i,.3-i*.24,-.4));
 const sh=new T.Shape;sh.moveTo(0,0);sh.quadraticCurveTo(.5,.95,1.45,1.05);sh.quadraticCurveTo(1.2,.62,1.38,.12);sh.quadraticCurveTo(1.05,.3,.92,-.18);sh.quadraticCurveTo(.66,.12,.46,-.3);sh.quadraticCurveTo(.3,-.05,0,-.22);const wg=new T.ShapeGeometry(sh,10),wm=std('#ff9f1f',{roughness:.5}),bone=p=>new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>V3(...q))),14,.035,8),d);
 const ws=[-1,1].map(s=>{const w=new T.Group;w.add(new T.Mesh(wg,wm),bone([[0,0,0],[.5,.72,0],[1.45,1.05,0]]),bone([[.5,.72,0],[.62,.3,0],[.92,-.18,0]]),bone([[.85,.92,0],[1.1,.5,0],[1.38,.12,0]]));w.scale.x=s;w.position.set(s*.2,0,-.12);back.add(w);return{w,s}});
 return c=>{const k=K.part.x,a=.12+.12*Math.sin(c*2.2)+k*.65*Math.sin(c*17);ws.forEach(({w,s})=>w.rotation.set(0,s*(.35+a),s*a*.55))}}};
/* change of suit: put every material back to plain, then add the new snake's parts */
const suit=(sk,c)=>{for(const g of[gear,rear,back]){g.traverse(o=>{o.geometry?.dispose();o.material?.dispose?.()});g.clear();g.scale.setScalar(1)}see(1);for(const [m,r] of[[bodyMat,.36],[headMat,.34],[jawMat,.42],[lidMat,.5]]){m.metalness=0;m.roughness=r}bodyMat.emissive.set('#000000');bodyMat.emissiveMap=null;bodyMat.emissiveIntensity=1;jaw.visible=roof.visible=true;for(const b of brows)b.m.visible=true;
 kit=KIT[sk]?.(Object.assign([...c],{k:sk}))||null;for(const m of[headMat,jawMat,lidMat])m.needsUpdate=true;for(const g of[gear,rear,back])g.traverse(o=>{o.castShadow=!o.material?.transparent})};
let worn='';const texes={},heads3={},isBaby=k=>/^b\d/.test(k);
/* skins are made when needed and only the last three are kept, to spare a phone's memory */
const natOf=k=>isBaby(k)?baby(+k.slice(1)).skin:SNAKES[k]?.nat||NAT[k]||NAT.coral;
const skins3=[];const skinFor=k=>{const j=skins3.indexOf(k);if(j>=0)skins3.splice(j,1);else{const c=natOf(k);texes[k]=skinTex(c,isBaby(k)?512:1024);heads3[k]=headTex(c)}skins3.push(k);if(skins3.length>3){const o=skins3.shift();for(const m of[texes,heads3]){m[o].dispose();delete m[o]}}};
const dress=(sk,h)=>{const k=sk+h;if(k===worn)return;worn=k;const c=natOf(sk);skinFor(sk);bodyMat.map=texes[sk];headMat.map=heads3[sk];suit(sk,c);jawMat.color.copy(lin(shade(c[3],-.04)));lidMat.color.copy(lin(shade(c[0],-.2)));bodyMat.needsUpdate=headMat.needsUpdate=true;hat.clear();(HAT3[h]||HAT3.none)(hat,sk);hat.scale.setScalar(h==='wizard'?.74:.92);hat.children.forEach(o=>o.position.y+=h==='wizard'?0:.09);hat.traverse(o=>{o.castShadow=true})};

/* green fog, stars and dust */
const soft=new T.CanvasTexture(cvs(128,128,g=>{for(const [x,y,r] of[[64,64,60],[44,52,34],[86,56,32],[62,86,34]]){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgb(255 255 255/.55)');q.addColorStop(1,'rgb(255 255 255/0)');g.fillStyle=q;g.fillRect(0,0,128,128)}}));
const puffs=Array.from({length:70},()=>{const m=new T.Sprite(new T.SpriteMaterial({map:soft,transparent:true,depthWrite:false,opacity:0}));m.visible=false;scene.add(m);return{m,v:V3(),t:9,life:1,size:1}});let pi=0;
const puff=(p,v,c,size,life)=>{const q=puffs[pi++%puffs.length];q.m.position.copy(p);q.v.copy(v);q.m.material.color.copy(lin(c));q.m.material.rotation=Math.random()*6;q.t=0;q.life=life;q.size=size;q.m.visible=true};
const rnd=(a,b)=>a+Math.random()*(b-a),GREEN=['#6fbf1f','#8fd62e','#4c9417','#a8e04a'];
const tailAt=()=>P[4].clone().applyMatrix4(snake.matrixWorld);
const gas=(n,pow=1)=>{const p=tailAt();for(let i=0;i<n;i++)puff(p.clone().add(V3(rnd(-.12,.12),rnd(-.05,.15),rnd(-.1,.1))),V3(rnd(-1.7,1.1)*pow,rnd(.1,1.7)*pow,rnd(-.2,1.1)*pow),GREEN[Math.random()*4|0],rnd(.7,1.5)*(pow>1?1.25:1),rnd(1.3,2.4))};
const snot=(n,s)=>{const p=head.localToWorld(V3(0,0,1));for(let i=0;i<n;i++)puff(p.clone(),V3(rnd(-.9,.9),rnd(-.6,.3),rnd(1,2.4)),'#ffffff',s,.6)};
/* the tip of his tail is his hand: hand(x,y,z) puts it there, measured from the middle of his face */
const breath=()=>{const p=head.localToWorld(V3(0,0,.95));puff(p,V3(rnd(-.7,.7),rnd(-.1,.7),rnd(1,2)),any(['#d9e86a','#b7d84a','#eef2a0']),rnd(.45,.95),rnd(.8,1.3))};
const tear=(s,small)=>{const p=head.localToWorld(V3(s*.4,.36,.5));puff(p,V3(s*rnd(.8,1.7),rnd(.9,2.1),rnd(.2,.7)),'#8fdcff',small?.16:rnd(.2,.34),.8)};
let jolt=0;const shake=(k=1)=>{jolt=k};
const bug=new T.Group;bug.visible=false;scene.add(bug);{const b=new T.Mesh(new T.SphereGeometry(.075,14,10),new T.MeshStandardMaterial({color:lin('#23262e'),roughness:.35}));b.scale.z=1.4;bug.add(b);for(const s of[-1,1]){const w=new T.Mesh(new T.CircleGeometry(.1,14),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.6,side:T.DoubleSide}));w.scale.y=.55;w.position.set(s*.09,.06,0);w.rotation.set(-1.1,0,s*.4);bug.add(w)}}
const hand=(x,y,z,k=1)=>{W.hand=k;W.ax=x;W.ay=y;W.az=z};

/* reactions. Each frame a reaction sets what it wants, and springs carry him there. */
const X={x:0,y:0,z:0,roll:0,pitch:0,yaw:0,mouth:0,lid:0,look:0,lookY:0,tail:0,hop:0,spin:0,squash:1,hatY:0,hatR:0,blush:0,tong:0,cross:0,hand:0,ax:0,ay:0,az:0,hula:0,brow:0,mood:0,eye:1,wink:0,go:0,part:0,sink:0};let W={...X};
/* off he goes: his body stretches out along the ground and follows his head. away.u is how far his head has gone, away.s which way, away.inch crawls like a caterpillar. */
const away={u:0,s:1,inch:0,off:false};
const travel=(A,d,inch)=>{const t=A.t/d;once(A,'a',0,()=>{away.s=Math.random()<.5?-1:1;away.inch=inch;away.u=0;SFX.hiss()});W.go=t<.86?1:0;const n=away.u;away.u=t<.1?0:t<.52?(((t-.1)/.42)**1.35)*15:t<.88?mix(-5.2,.1,smooth(.5,.9,t)):.1;if(n>5&&away.u<0)SFX.hiss();W.lid=-.12;W.tong=(A.t%.7)<.3?1:0;W.mouth=.15;W.brow=.3};
const once=(A,k,at,f)=>{if(A.t>=at&&!A[k]){A[k]=1;f()}};
const ACT={
dance:{d:1.7,f(A){const t=A.t,e=1-smooth(1.35,1.7,t);W.x=Math.sin(t*11)*.62*e;W.y=Math.abs(Math.cos(t*11))*.28*e;W.roll=-Math.sin(t*11)*.5*e;W.mouth=.75*e;W.lid=.35*e;W.hop=Math.abs(Math.sin(t*11))*.13*e;W.squash=1+Math.sin(t*22)*.05*e;W.hatY=Math.max(0,Math.sin(t*22))*.16*e;W.tail=.5+.5*Math.sin(t*22)}},
rocket:{d:2.4,next:2750,loud:1,f(A){const t=A.t;if(t<.42){W.squash=.74;W.lid=1;W.y=-.45;W.tail=.7;W.blush=.5}else{once(A,'a',.42,()=>{SFX.toot(1);gas(28,1.5)});once(A,'l',1.75,()=>SFX.line(any(['excuse','pardon','silly'])));const u=clamp((t-.42)/1.05);W.hop=Math.sin(u*Math.PI)*1.05;W.spin=smooth(0,1,u)*Math.PI*2;W.mouth=u<1?.95:.5;W.y=u<1?.25:0;W.tail=1;W.hatY=u<1?Math.sin(u*Math.PI)*.55:0;if(u<.6&&(A.c=(A.c||0)+1)%3===0)gas(2,.8);if(u>=1){once(A,'b',1.47,()=>{SFX.thud();for(let i=0;i<9;i++)puff(V3(rnd(-1.4,1.4),.12,rnd(.4,1.3)),V3(rnd(-1.2,1.2),rnd(.1,.4),.2),'#ffffff',.6,.7)});W.squash=t<1.6?.72:1;W.lid=.25;if(t>1.7){hand(-.35,-.2,1.2);W.mouth=.35;W.blush=.8;W.lid=.5}}}}},
twirl:{d:1.8,f(A){const t=A.t,u=smooth(.12,1.25,t);W.spin=u*Math.PI*4;W.y=t<1.3?.42:0;W.squash=t<.14?.82:t<1.3?1.1:1;W.mouth=.6;W.lid=.3;W.hatR=t<1.3?.25:0;if(t>1.3)W.pitch=.45*Math.sin((t-1.3)*6.3)}},
toot:{d:2.6,loud:1,f(A){const t=A.t;W.tail=t>.12&&t<1?1:.2;if(t<.2){W.lid=-.3;W.y=.12}else{once(A,'a',.2,()=>{SFX.toot();gas(24)});W.hop=t<.5?Math.sin((t-.2)/.3*Math.PI)*.2:0;W.lid=t<.65?-.35:.45;W.mouth=t<.65?.45:0;W.look=t>.7?(t<1.35?-.75:.75):0;W.yaw=t>.7?(t<1.35?-.35:.35):0;W.y=t>.7?-.22:0;W.blush=t>.6?.75:.2;W.roll=t>.7?.16:0;once(A,'l',.85,()=>SFX.line(any(['whoops','excuse','notme','pardon'])))}
 if(t>1.45){W.look=0;W.yaw=0;W.lid=.55;W.lookY=.2;W.tail=0;hand(-.95+Math.sin(t*17)*.4,.1,1);if((A.c=(A.c||0)+1)%7===0)puff(head.localToWorld(V3(-.7,-.2,.8)),V3(-1.6,.3,.5),GREEN[1],.7,.8)}}},
dizzy:{d:1.7,f(A){const t=A.t,e=1-smooth(1.3,1.7,t);once(A,'a',0,()=>SFX.wobble());W.x=Math.sin(t*9)*.45*e;W.z=Math.cos(t*9)*.3*e;W.roll=Math.sin(t*9+1)*.42*e;W.pitch=Math.cos(t*9)*.25*e;W.cross=e;W.look=Math.sin(t*13)*.6*e;W.lookY=Math.cos(t*13)*.5*e;W.tong=1*e;W.mouth=.3*e;W.hatR=Math.sin(t*9+2)*.3*e}},
sneeze:{d:1.9,f(A){const t=A.t;if(t>1.1&&t<1.7)hand(-.15,-.05+Math.sin(t*20)*.08,1.35);if(t<.6){const u=t/.6;W.z=-.4*u;W.y=.2*u;W.pitch=-.5*u;W.lid=.8*u;W.mouth=.6*u}else{once(A,'a',.6,()=>{SFX.sneeze();snot(9,.42)});W.z=t<.85?.55:0;W.y=t<.85?-.5:0;W.pitch=t<.85?.5:0;W.lid=t<.85?1:-.1;W.mouth=t<.85?.8:.1;W.hatY=t<1.5?-.24:0;W.hatR=t<1.5?.4:0;W.look=t>1&&t<1.5?.4:0}}},
wave:{d:1.6,f(A){const t=A.t;W.roll=Math.sin(t*6)*.16;W.mouth=.65;W.y=.12;W.lid=.15;hand(-1.35+Math.sin(t*13)*.32,.55,.5)}},
bow:{d:2,f(A){const t=A.t,u=smooth(.25,.6,t)*(1-smooth(1.35,1.7,t));hand(-.75,.62+u*.75,.35);W.hatY=u*.75;W.hatR=u*.35;W.pitch=u*.75;W.y=-u*.5;W.z=u*.2;W.lid=u*.8;W.mouth=.4;once(A,'a',.3,()=>SFX.slide())}},
giggle:{d:1.9,f(A){const t=A.t,s=Math.sin(t*34);once(A,'l',.1,()=>SFX.line('silly'));W.y=-.12+s*.09;W.roll=.22*Math.sin(t*5);W.lid=.75;W.mouth=.55;W.blush=.7;W.squash=1+s*.035;W.hatY=Math.max(0,s)*.07;hand(-.3,-.25+s*.05,1.25)}},
hula:{d:1.9,f(A){const t=A.t,e=1-smooth(1.6,1.9,t);W.hula=e;W.x=Math.sin(t*8)*.5*e;W.z=Math.cos(t*8)*.25*e;W.roll=Math.cos(t*8)*.3*e;W.y=.12;W.mouth=.6;W.lid=.35;hand(-1.2+Math.cos(t*8)*.25,.9+Math.sin(t*16)*.12,.3,e)}},
palm:{d:2,f(A){const t=A.t;if(t<.35){W.lid=-.35;W.mouth=.4;hand(-.9,.3,1.3)}else{once(A,'a',.42,()=>SFX.thud());hand(-.12,.16,1.02);W.lid=1;W.pitch=t<.55?-.25:.2;W.yaw=t>.7?Math.sin(t*9)*.3:0;W.y=-.2;W.mouth=0;W.blush=.4}}},
/* one trick that only that snake can do */
rattle:{d:2.3,loud:1,next:2500,own:1,f(A){const t=A.t,e=1-smooth(1.9,2.3,t);once(A,'a',0,()=>SFX.rattle());once(A,'b',.95,()=>{SFX.rattle();SFX.line('rattles')});W.part=e;hand(-1.25+Math.sin(t*24)*.2,.45+Math.sin(t*12)*.12,.55,e);W.x=Math.sin(t*12)*.3*e;W.roll=-Math.sin(t*12)*.26*e;W.mouth=.7*e;W.lid=.35;W.hop=Math.abs(Math.sin(t*12))*.08*e}},
squirt:{d:2.7,loud:1,next:3000,own:1,f(A){const t=A.t;if(t<.7){const u=t/.7;once(A,'g',.1,()=>SFX.gulp());W.squash=1+.14*u;W.eye=1+.3*u;W.blush=u;W.pitch=-.15*u;W.brow=u}else if(t<1.75){once(A,'a',.7,()=>SFX.splash());W.mouth=.45;W.pitch=-.55;W.lid=.4;W.tail=1;if((A.c=(A.c||0)+1)%2)puff(head.localToWorld(V3(0,.05,1)),V3(rnd(-.35,.35),rnd(2,3),rnd(.7,1.5)),any(['#8fe3ff','#c9f4ff','#4fc3ee']),rnd(.28,.5),1)}else{once(A,'b',1.8,()=>{for(let i=0;i<14;i++)puff(V3(rnd(-1,1),rnd(3.6,4.4),rnd(.2,1)),V3(rnd(-.2,.2),rnd(-3,-1.8),0),'#a6e9ff',rnd(.18,.32),.9);SFX.line('splash')});W.lid=.9;W.y=-.2;W.mouth=.6;W.roll=Math.sin(t*22)*.14}}},
burrow:{d:3.4,loud:1,next:3500,own:1,f(A){const t=A.t;const dust=n=>{for(let i=0;i<n;i++)puff(V3(rnd(-1.2,1.2),rnd(.05,.4),rnd(.3,1.3)),V3(rnd(-1.4,1.4),rnd(.4,1.7),rnd(-.1,.9)),any(['#e2c48c','#cfa866','#f2dfb4']),rnd(.4,.9),rnd(.6,1.1))};
 if(t<2.35){W.sink=smooth(.1,.7,t);once(A,'a',.08,()=>SFX.slide());if(t<.75&&(A.c=(A.c||0)+1)%2)dust(1);W.lid=t<.9?.6:-.3;if(t>1){W.look=Math.sin((t-1)*7)*1;W.yaw=W.look*.3;W.brow=.6}}else{once(A,'b',2.35,()=>{SFX.boing();dust(16);SFX.line('dusty')});W.hop=t<2.8?.35:0;W.mouth=.9;W.eye=1.3;W.lid=-.3;W.squash=1.08}}},
hood:{d:2.6,loud:1,next:3000,own:1,f(A){const t=A.t;if(t<.35){W.y=-.4;W.pitch=.3;W.lid=.6}else if(t<1.75){once(A,'a',.35,()=>{SFX.hiss();SFX.twinkle()});W.part=1;W.y=.5;W.pitch=-.1;W.lid=.3;W.brow=.6;W.mouth=.3;W.yaw=Math.sin((t-.35)*4.5)*.42;W.tong=t%.5<.25?1:0}else{once(A,'b',1.75,()=>SFX.line('coco'));W.part=.6;W.pitch=.6*Math.sin(clamp((t-1.75)/.7)*Math.PI);W.lid=.8;W.mouth=.3}}},
vanish:{d:3,loud:1,next:3300,own:1,f(A){const t=A.t;if(t<1.75){once(A,'a',.05,()=>SFX.slide());W.part=1;W.look=t>.6?Math.sin((t-.6)*6):0;W.lid=t>1.4?.7:0;W.y=.05}else{once(A,'b',1.75,()=>{SFX.boo();SFX.line('boo');shake(.5);for(let i=0;i<14;i++)puff(V3(rnd(-1,1),rnd(1.4,3),.8),V3(rnd(-1.6,1.6),rnd(-.4,1.4),.4),'#eef2ff',rnd(.4,.8),.9)});const e=1-smooth(2.5,3,t);W.eye=1+.6*e;W.lid=-.4*e;W.brow=e;W.mouth=e;W.z=.6*e;W.y=.3*e;W.squash=1+.1*e}}},
robot:{d:2.9,loud:1,next:3000,own:1,f(A){const t=A.t,n=Math.floor(t*4.4),q=n%6;if(A.n1!==n&&t<2.6){A.n1=n;SFX.beep(q)}W.part=1;once(A,'b',.9,()=>SFX.line('bolts'));if(t<2.7){W.yaw=[-.6,-.6,0,.6,.6,0][q];W.roll=[.25,-.25,0,-.25,.25,0][q];W.y=[0,.25,0,.25,0,-.3][q];W.mouth=q%2?.6:0;W.brow=q%2;hand([-1.25,-1.25,-.9,-1.25,-1.25,-.9][q],[.7,-.1,.3,-.1,.7,.9][q],.6)}}},
float:{d:3.6,loud:1,next:3400,own:1,f(A){const t=A.t,e=smooth(0,.5,t)*(1-smooth(2.9,3.4,t));once(A,'a',.05,()=>SFX.twinkle());once(A,'b',1.3,()=>{SFX.twinkle();SFX.line('cosmo')});W.hop=(.62+.12*Math.sin(t*4))*e;W.spin=smooth(.3,3,t)*Math.PI*2;W.roll=Math.sin(t*2)*.3*e;W.mouth=.5;W.lid=.2;W.eye=1.12;W.tail=1;if(e>.3&&(A.c=(A.c||0)+1)%5===0)puff(V3(rnd(-1.6,1.6),rnd(.3,3.6),rnd(-.3,1)),V3(0,rnd(.1,.4),0),any(['#fff3b0','#8fe3ff','#ff9be0','#ffffff']),rnd(.16,.34),1.2)}},
fire:{d:3,loud:1,next:3100,own:1,f(A){const t=A.t;if(t<.65){const u=t/.65;W.pitch=-.35*u;W.z=-.35*u;W.squash=1+.12*u;W.lid=.3;W.part=u;W.mouth=.2}else if(t<1.75){once(A,'a',.65,()=>{SFX.roar();shake(.7)});W.part=1;W.yaw=Math.sin((t-.65)*4.2)*.6;W.pitch=.02;W.z=.35;W.mouth=1.1;W.brow=-.2;W.mood=-.8;W.lid=.05;for(let i=0;i<2;i++){const p=head.localToWorld(V3(0,.05,1)),v=head.localToWorld(V3(0,.12,2.6)).sub(p);v.normalize().multiplyScalar(rnd(2.4,4));v.x+=rnd(-.5,.5);v.y+=rnd(-.3,.7);puff(p,v,any(['#ff5a1c','#ff9f1f','#ffd84a','#ff7a1c']),rnd(.45,.95),rnd(.45,.8))}}else{once(A,'b',1.95,()=>SFX.line('blaze'));if(t<2.5&&(A.c=(A.c||0)+1)%8===0)puff(head.localToWorld(V3(0,.1,1)),V3(rnd(-.2,.2),rnd(.5,1),.3),'#8d8d94',rnd(.3,.5),1.2);W.blush=1;W.lid=-.1;W.brow=.7;W.mood=.5;W.mouth=.3;hand(-.2,-.12,1.25)}}},
/* he slides off one side and comes back on the other */
slither:{roam:1,d:4.4,f(A){travel(A,4.4,0)}},
crawl:{roam:1,d:6.2,f(A){travel(A,6.2,1)}},
burp:{d:2.5,next:2600,loud:1,f(A){const t=A.t;if(t<.7){const u=t/.7;once(A,'g',.05,()=>SFX.gulp());W.squash=1-.16*u;W.pitch=.25*u;W.lid=.35;W.blush=u;W.brow=.5*u;W.mood=.5;W.eye=1+.15*u;W.y=-.2*u}
 else if(t<1.45){once(A,'a',.7,()=>{SFX.burp();shake()});W.mouth=1.15;W.pitch=-.35;W.z=.35;W.lid=.75;W.y=.2;W.squash=1.08+Math.sin(t*70)*.03;W.hatY=.3;W.hatR=Math.sin(t*45)*.12;W.tong=.5;if((A.c=(A.c||0)+1)%2===0)breath()}
 else{once(A,'l',1.5,()=>SFX.line(any(['excuse','pardon','silly','whoops'])));hand(-.2,-.12,1.25);W.blush=1;W.lid=-.1;W.brow=.7;W.mood=.6;W.look=Math.sin(t*6)*.5;W.y=-.12}}},
/* a fly buzzes past, and that was a mistake */
fly:{roam:1,d:4.6,f(A){const t=A.t;once(A,'a',0,()=>SFX.buzz());if(t<2.1){const a=t*4.2,h=head.position;bug.visible=true;bug.position.set(h.x+Math.sin(a)*1.15,h.y+.35+Math.cos(a*1.7)*.4,h.z+.95+Math.cos(a)*.25);W.look=Math.sin(a)*1.1;W.lookY=-Math.cos(a*1.7)*.6;W.yaw=Math.sin(a)*.3;W.brow=.4;W.lid=-.2;if(t>1.7){W.mouth=.6;W.z=-.2}}
 else if(t<2.4){W.tong=1.6;W.mouth=.9;W.z=.5;once(A,'b',2.12,()=>{SFX.pop();bug.visible=false})}
 else if(t<3.1){once(A,'g',2.5,()=>SFX.gulp());W.squash=1+Math.sin(t*16)*.05;W.lid=.8;W.blush=.4;W.mouth=0}
 else if(t<3.7){once(A,'c',3.1,()=>{SFX.burp(1);shake(.5)});W.mouth=1;W.lid=.6;W.pitch=-.25;W.hatY=.2;if((A.c2=(A.c2||0)+1)%3===0)breath()}
 else{W.mouth=.55;W.lid=.2;W.brow=.4;W.wink=1;W.roll=.12}}},
laugh:{d:2.4,f(A){const t=A.t,e=1-smooth(2,2.4,t),h=Math.sin(t*30);once(A,'l',.05,()=>SFX.line('silly'));W.roll=(.3+.55*smooth(.4,1,t))*e;W.x=.5*smooth(.4,1,t)*e;W.y=(-.75*smooth(.4,1,t)+h*.07)*e;W.mouth=.95*e;W.lid=.9*e;W.blush=.8;W.brow=.7;W.mood=.4;W.squash=1+h*.05*e;W.hatY=Math.max(0,h)*.15;W.pitch=-.3*e;W.tail=.5+.5*h;if((A.c=(A.c||0)+1)%9===0)tear(any([-1,1]),1)}},
stare:{d:1.8,f(A){const t=A.t;once(A,'a',.05,()=>SFX.boing());const e=1-smooth(1.4,1.8,t);W.eye=1+.55*e*(1+.05*Math.sin(t*26));W.lid=-.5;W.brow=1*e;W.mouth=.85*e;W.hatY=t<.5?.6*Math.sin(t/.5*Math.PI):0;W.y=.3*e;W.z=.3*e;W.squash=1+.1*e}},
proud:{d:2,f(A){const t=A.t;W.y=.3;W.pitch=-.28;W.lid=.55;W.brow=.6;W.mouth=.35;W.squash=1.08;W.yaw=Math.sin(t*3)*.3;hand(-.5,-.55+Math.sin(t*12)*.06,1);W.wink=t>1.2&&t<1.6?1:0}},
/* a fountain of pretend tears */
sob:{d:2.4,f(A){const t=A.t;if(t<1.6){once(A,'a',.1,()=>SFX.wobble());W.mood=1;W.brow=.4;W.lid=.75;W.mouth=.7+Math.sin(t*20)*.15;W.pitch=-.35;W.y=-.2;W.roll=Math.sin(t*9)*.08;if((A.c=(A.c||0)+1)%3===0){tear(-1);tear(1)}}else{W.lid=-.1;W.mouth=.6;W.brow=.8;W.y=.15;W.wink=t>1.8&&t<2.2?1:0;W.tail=.6}}},
think:{d:2.8,f(A){const t=A.t;hand(-.1,-.42+Math.sin(t*9)*.04,1.15);W.roll=.22;W.lookY=-.8;W.look=Math.sin(t*2.2)*.7;W.brow=.5;W.mood=-.35;W.lid=.15;W.mouth=.05}},
faint:{d:2.2,f(A){const t=A.t;if(t<.55){hand(-.35,.75,.7);W.roll=-.2*t;W.lid=.4;W.mouth=.5;W.x=-.15;once(A,'a',.1,()=>SFX.slide())}else if(t<1.55){once(A,'b',.8,()=>{SFX.thud();for(let i=0;i<8;i++)puff(V3(rnd(-.2,1.6),.4,rnd(.4,1.3)),V3(rnd(-1.2,1.2),rnd(.1,.5),.2),'#ffffff',.6,.7)});W.x=1.05;W.y=-1.25;W.z=.45;W.roll=-1.35;W.cross=1;W.tong=1;W.mouth=.35;W.lid=t>1.25?.1:.55;W.hatY=t<.8?.4:0}else{once(A,'c',1.58,()=>SFX.boing());W.y=.35;W.lid=-.35;W.mouth=.2}}},
peek:{d:2.2,f(A){const t=A.t;W.blush=.7;if(t<1){W.y=-1.75;W.z=.1;W.pitch=.2;W.lid=.9;once(A,'a',.05,()=>SFX.slide())}else{W.y=t<1.6?-1.2:0;W.z=.2;W.lid=-.35;W.look=t<1.6?Math.sin((t-1)*10.5)*.9:0;W.yaw=W.look*.35;W.hatY=t<1.12?.3:0}}},
/* quiet things he does while he waits */
yawn:{d:2.6,f(A){const u=Math.sin(clamp(A.t/2.6)*Math.PI);W.mouth=u*1.1;W.lid=u;W.pitch=-u*.4;W.y=u*.15;W.tong=u*.45;if(A.t>.5&&A.t<2.1)hand(-.3,-.35,1.35)}},
scratch:{d:2.4,f(A){const t=A.t;hand(-.62+Math.sin(t*22)*.1,.7,.25);W.roll=.24;W.lookY=-.5;W.look=.5;W.mouth=.12;W.hatR=Math.sin(t*22)*.09}},
peer:{d:2.6,f(A){const t=A.t,s=t<1.3?-1:1;W.x=s*.45;W.look=s*.8;W.yaw=s*.45;W.z=.3;W.lid=-.2}},
doze:{d:3.2,f(A){const t=A.t;if(t<2.3){const u=t/2.3;W.lid=.4+u*.6;W.pitch=u*.45;W.y=-u*.45;W.roll=.12*u}else{W.lid=-.35;W.y=.2;W.pitch=-.1;W.hatY=t<2.5?.3:0}}}};
const SETS={yes:['rocket','dance','twirl','bow','laugh','hula','stare','proud','burp'],no:['toot','sneeze','palm','burp','dizzy','faint','peek','sob','laugh'],hi:['wave','toot','laugh','rocket','burp','slither','fly','stare'],idle:['yawn','scratch','peer','think','doze','fly','slither','crawl']};
let bag={},bagOf='';let still=6;
SS.loud=n=>!!ACT[n]?.loud||['giggle','laugh'].includes(n);SS.time=n=>ACT[n]?.next||1850;let A=null,last='';
SS.do=n=>{const me=SNAKES[SS.opt.baby==null&&SS.opt.big==null?SS.opt.skin||S.skin:''],s=SETS[n]&&(me&&n!=='no'?[...SETS[n],...(n==='idle'&&!['home','shop'].includes(at[0])?[]:[me.act,me.like])].filter((k,i,l)=>l.indexOf(k)===i):SETS[n]);if(s){/* every trick in the set comes up once before any comes again */const roam=SS.opt.baby==null&&SS.opt.big==null;if(bagOf!==worn){bagOf=worn;bag={}}let b=(bag[n]||[]).filter(k=>k!==last&&(roam||!ACT[k].roam));if(!b.length){b=s.filter(k=>k!==last&&(roam||!ACT[k].roam));bag[n]=s.filter(k=>k!==last)}const k=b[Math.random()*b.length|0];bag[n]=bag[n].filter(q=>q!==k);n=k}else if(n==='own')n=me?me.act:any(['dance','twirl','toot','burp']);last=n;bug.visible=false;A={n,t:0};still=9;snake.rotation.y=0;spin=0;return n};

/* springs */
const mk=(k,d,x=0)=>({x,v:0,k,d}),go1=(s,to,dt)=>{s.v+=((to-s.x)*s.k-s.v*s.d)*dt;s.x+=s.v*dt;return s.x};
const K={x:mk(95,9),y:mk(95,9),z:mk(95,9),mx:mk(60,7),mz:mk(60,7),roll:mk(110,10),pitch:mk(110,10),yaw:mk(80,11),mouth:mk(260,20),lid:mk(420,34),look:mk(140,18),lookY:mk(140,18),tail:mk(120,8),hop:mk(420,34),squash:mk(300,13,1),hatY:mk(170,9),hatR:mk(120,8),blush:mk(30,10),tong:mk(200,18),hand:mk(90,15),ax:mk(150,14),ay:mk(150,14),az:mk(150,14),hula:mk(60,12),brow:mk(150,14),mood:mk(120,14),eye:mk(260,14,1),wink:mk(420,34),go:mk(70,15),part:mk(120,13),sink:mk(120,20)};
const floor=[new T.Plane(V3(0,1,0),0)],none=[];let open1=false,openT=0,rise=0,nudge=1.5;const rock=mk(170,5);let camY=2.45,spin=0,blink=2,flick=1.4,clock=0,pt=0;
const frame=dt=>{clock+=dt;const c=clock,opt=SS.opt,small=opt.baby!=null||opt.big!=null;W={...X};if(opt.big!=null&&!open1){A=null;still=9}if(A){A.t+=dt;const a=ACT[A.n];if(A.t>a.d){A=null}else a.f(A)}
 if(!A&&(still-=dt)<0){SS.do('idle');still=rnd(6,11)}
 blink-=dt;if(blink<-.13)blink=rnd(1.8,4.6);flick-=dt;if(flick<-.55)flick=rnd(1.6,4);
 const tongOut=Math.max(W.tong,flick<0&&!A?Math.sin(-flick/.55*Math.PI):0);
 const sub=Math.max(1,Math.ceil(dt/.012));for(let n=0;n<sub;n++){const h=dt/sub;
  go1(K.x,W.x+(Math.sin(c*.9)*.13+Math.sin(c*.37)*.1)*calm,h);go1(K.y,W.y+Math.sin(c*1.7)*.045*calm,h);go1(K.z,W.z+Math.cos(c*.7)*.06*calm,h);go1(K.mx,K.x.x*.35+Math.sin(c*.9-1)*.09,h);go1(K.mz,K.z.x*.4,h);
  go1(K.roll,W.roll+Math.sin(c*.9+.5)*.06*calm,h);go1(K.yaw,W.yaw+Math.sin(c*.45)*.16*calm,h);
  for(const k of['pitch','mouth','look','lookY','tail','hop','squash','hatY','hatR','blush','hand','hula','brow','mood','eye','wink','go','part','sink'])go1(K[k],W[k],h);if(W.hand)for(const k of['ax','ay','az'])go1(K[k],W[k],h);go1(K.lid,blink<0?1:W.lid,h);go1(K.tong,tongOut,h)}
 /* spine */
 const br=1+Math.sin(c*1.7)*.018*calm,nC=21,tl=clamp(K.tail.x,-.3,1.4);
 for(let i=0;i<=nC;i++){const k=i/nC,a=.5+k*Math.PI*2*2.02,R=mix(1.5,.6,Math.pow(k,1.05))*br+(i<4?(4-i)*.13:0)+Math.sin(c*1.1+i*.8)*.012+K.hula.x*.24*Math.sin(c*8-k*7);const wig=i<5?Math.sin(c*2.6+i*.9)*.05*(5-i)/5+(i<5?Math.sin(c*24)*.02*tl*(5-i):0):0;CP[i].set(Math.cos(a)*R,mix(.1,.33,clamp(k*3))+k*k*.62+(i<5?tl*.17*(5-i):0)+wig,Math.sin(a)*R*.94+wig)}
 const hx=K.x.x,hy=2.3+K.y.x,hz=.42+K.z.x;CP[22].set(-.12+K.mx.x*.2,1.13+K.y.x*.2,-.28);CP[23].set(-.02+K.mx.x*.6,1.5+K.y.x*.45,-.36+K.mz.x*.5);CP[24].set(mix(K.mx.x,hx,.45),1.9+K.y.x*.75,-.22+K.mz.x);CP[25].set(mix(K.mx.x,hx,.85),2.24+K.y.x*.95,.02+K.z.x*.85);CP[26].set(hx,hy+.03,hz-.1);
 {const w=clamp(K.hand.x,0,1.1);if(w>.01){const b=CP[4],tx=hx+K.ax.x,ty=hy+K.ay.x,tz=hz+K.az.x;for(let i=0;i<4;i++){const k=1-i/4,j=1-k;Q.set(b.x*j*j+(Math.min(b.x,tx)-.75)*2*j*k+tx*k*k,b.y*j*j+(b.y+(ty-b.y)*.55)*2*j*k+ty*k*k,b.z*j*j+(Math.max(b.z,tz)+.45)*2*j*k+tz*k*k);CP[i].lerp(Q,w)}}}
 const go=clamp(K.go.x),yes=go>.002;if(yes){if(!A&&Math.abs(away.u)>1)away.u*=.8;for(let i=0;i<=26;i++){const b=26-i,x=away.u-b*.37,rise=i>21?(i-21)/5:0,ph=x*1.75;if(away.inch)Q.set(away.s*x,.3+(i>22?0:.62*Math.max(0,Math.sin(b*.62+away.u*2.2))),.35);else Q.set(away.s*x,.27,.35+.5*Math.sin(ph)*(1-rise*.5));Q.y+=rise*rise*1.05;Q.z+=rise*.25;CP[i].lerp(Q,go)}}
 for(let i=0;i<=N;i++)curve.getPoint(i/N,P[i]);
 let len=0;for(let i=0;i<=N;i++){const t=i/N;tan.subVectors(P[Math.min(N,i+1)],P[Math.max(0,i-1)]).normalize();if(i)len+=P[i].distanceTo(P[i-1]);const u=smooth(.76,.88,t)*(1-go);up.set(0,1-u,-u);up.addScaledVector(tan,-up.dot(tan)).normalize();side.crossVectors(tan,up);const r=radius(t)*(1+.035*Math.sin(c*1.7-t*6)*calm);
  for(let j=0;j<=M;j++){const a=j/M*Math.PI*2,q=i*(M+1)+j;dir.copy(up).multiplyScalar(Math.cos(a)).addScaledVector(side,Math.sin(a));pos[q*3]=P[i].x+dir.x*r;pos[q*3+1]=P[i].y+dir.y*r*.94;pos[q*3+2]=P[i].z+dir.z*r;nor[q*3]=dir.x;nor[q*3+1]=dir.y;nor[q*3+2]=dir.z;uv[q*2]=j/M;uv[q*2+1]=len*.62}}
 for(const k of['position','normal','uv'])geo.attributes[k].needsUpdate=true;
 head.position.set(hx,hy-.02,hz);head.rotation.set(.06+K.pitch.x,K.yaw.x-hx*.12,K.roll.x);
 if(yes){const e=CP[26];head.position.lerp(Q.set(e.x+away.s*.12,e.y+.06,e.z+.1),go);head.rotation.y=mix(head.rotation.y,away.s*(1.02+.16*Math.sin(away.u*1.75)),go);head.rotation.x*=1-go}
 jaw.rotation.x=.03+clamp(K.mouth.x,0,1.1)*.55;const L=clamp(K.lid.x,-.5,1);
 const by=K.brow.x,bm=K.mood.x;brows.forEach(({m,s})=>{m.position.y=.615+by*.13-clamp(L,0,1)*.035;m.position.z=.43-by*.05;m.rotation.set(-.25,s*.12,-s*bm*.5)});
 eyes.forEach(e=>{const L0=clamp(K.lid.x,-.5,1),L=e.s>0?mix(L0,1,clamp(K.wink.x)):L0;e.g.scale.setScalar(1.06*clamp(K.eye.x,.8,1.7));e.gl.visible=L<.42;e.lid.rotation.x=mix(-.72,.62,clamp(L,-.35,1));e.low.rotation.x=Math.PI-mix(-.95,-.28,clamp(L,0,1));const cr=W.cross?e.s*-.3:0;e.ball.rotation.set(.04+K.lookY.x*.5,K.look.x*.7-hx*.1+cr-e.s*.06,0)});
 tongue.scale.set(1,1,Math.max(.01,K.tong.x*1.05));tongue.visible=K.tong.x>.04;tongue.rotation.x=Math.sin(c*32)*.22*K.tong.x+(W.tong?.5:0);
 hat.position.y=.45+K.hatY.x;hat.rotation.set(-.24+(K.hatY.x<0?-K.hatY.x*.9:0),0,K.hatR.x-K.x.v*.02);cheekMat.opacity=clamp(K.blush.x)*.8;
 rear.position.copy(P[0]);rear.quaternion.setFromUnitVectors(V3(0,1,0),Q.subVectors(P[0],P[4]).normalize());back.position.copy(P[Math.round(N*.86)]);kit?.(c);
 cam.position.y=camY+Math.max(0,K.hop.x)*.72;spin=W.spin;snake.rotation.y=spin;snake.position.y=Math.max(0,K.hop.x)-Math.max(0,K.sink.x)*2.65;rd.clippingPlanes=K.sink.x>.01?floor:none;const q=clamp(K.squash.x,.6,1.3);snake.scale.set(1/Math.sqrt(q),q,1/Math.sqrt(q));snake.position.x=opt.egg!=null&&!small?-.3:0;head.scale.setScalar(small?1.95:1.42);
 if(small){const s=.45;snake.scale.multiplyScalar(s);snake.position.y=snake.position.y*s+1.06+(opt.big!=null?-1.1*(1-rise):0)}snake.visible=opt.big==null||open1;
 if(jolt>.02){jolt*=Math.exp(-dt*3.2);cam.position.x=Math.sin(c*62)*.09*jolt;cam.rotation.z=Math.sin(c*47)*.012*jolt}else if(jolt){jolt=0;cam.position.x=0;cam.rotation.z=0}
 /* the egg rocks now and then, and hard when it is tapped */
 EG.visible=opt.egg!=null||small;if(EG.visible){const n=opt.big??opt.baby??S.hatch,cr=opt.baby!=null?0:clamp(opt.egg||0,0,3),t=eggTex(n,cr);if(eggMat.map!==t){eggMat.map=t;eggMat.needsUpdate=true}
  nudge-=dt;if(nudge<0){nudge=rnd(2.2,4.5);if(!small||!open1&&opt.big!=null)rock.v+=(Math.random()<.5?-1:1)*(1.1+cr*.7)*calm}
  go1(rock,0,dt);const k=small?1.22:.6;EG.scale.setScalar(k);EG.position.set(small?0:1.32,k*.985,small?0:1.25);EG.rotation.z=clamp(rock.x,-.5,.5);EG.rotation.y=.12;
  if(opt.baby!=null){eggTop.visible=false}else if(open1&&opt.big!=null){openT+=dt;rise+=(1-rise)*Math.min(1,dt*7);const u=openT;eggTop.visible=u<1.1;eggTop.position.set(u*1.5,u*3.4-u*u*2.4,-u*1.4);eggTop.rotation.set(-u*2,0,-u*4.2)}else{eggTop.visible=true;eggTop.position.set(0,0,0);eggTop.rotation.set(0,0,0)}}
 for(const p of puffs)if(p.t<p.life){p.t+=dt;const u=clamp(p.t/p.life);p.m.position.addScaledVector(p.v,dt);p.v.multiplyScalar(1-dt*1.5);p.v.y+=dt*.12;p.m.scale.setScalar(p.size*(.35+1.25*Math.sqrt(u)));p.m.material.opacity=.92*Math.min(1,u*9)*(1-u);p.m.material.rotation+=dt*.35;if(u>=1)p.m.visible=false}};
const fit=(w,h)=>{const a=w/h;cam.aspect=a;const small=SS.opt.baby!=null||SS.opt.big!=null,need=small?Math.max(3.45,2.7/a):Math.max(4.75,(SS.opt.egg!=null?4.3:3.9)/a);cam.position.set(0,small?2.1:2.45,need/2/Math.tan(cam.fov*Math.PI/360)+.6);cam.lookAt(0,small?1.6:2,0);camY=cam.position.y;cam.updateProjectionMatrix()};
let size='';const el=rd.domElement;el.className='sss';el.setAttribute('role','img');el.setAttribute('aria-label','Sssid the snake');el.onclick=()=>SS.onTap?SS.onTap():SS.do('hi');
SS.place=()=>{const h=SS.host;if(!h)return;if(el.parentElement!==h){h.replaceChildren(el);}size='';open1=false;openT=rise=0;rock.x=rock.v=0;wear()};
const wear=()=>{const o=SS.opt,b=o.big??o.baby;b!=null?dress('b'+b,'shell'):dress(o.skin||S.skin,o.hat||S.hat);SS.pitch=b!=null?1:SNAKES[o.skin||S.skin]?.pitch||1};
SS.crack=n=>{SS.opt.egg=n;rock.v+=(n%2?1:-1)*7;nudge=2;for(let i=0;i<5;i++)puff(V3(rnd(-.6,.6),rnd(1.2,1.7),.95),V3(rnd(-.8,.8),rnd(.2,1),.4),'#fff6dc',.28,.6)};
SS.hatch=()=>{if(open1)return;SS.opt.egg=3;open1=true;openT=0;for(let i=0;i<26;i++)puff(V3(rnd(-.7,.7),1.4,rnd(0,.9)),V3(rnd(-2,2),rnd(.3,2.4),rnd(0,1.4)),any(['#fff3b0','#ffffff','#ffd23f']),rnd(.4,.9),rnd(.8,1.5))};
const resize=()=>{const w=SS.host.clientWidth,h=SS.host.clientHeight,k=w+'x'+h;if(k===size||!w||!h)return;size=k;rd.setPixelRatio(Math.min(2,devicePixelRatio||1));rd.setSize(w,h);fit(w,h)};
const pics={};SS.babyPic=i=>SS.pic('b'+i,'shell');SS.pic=(s,h)=>{const k=s+h;if(!pics[k]){const o=A,was=SS.opt,wo=open1;SS.opt=isBaby(s)?{baby:+s.slice(1)}:{};open1=false;A=null;still=9;blink=2;flick=2;for(const k in K){K[k].x=k==='squash'||k==='eye'?1:0;K[k].v=0}const sp=rd.getPixelRatio();rd.setPixelRatio(1);rd.setSize(260,240,false);fit(260,240);dress(s,h);for(const p of puffs)p.m.visible=false;frame(.016);rd.render(scene,cam);pics[k]=el.toDataURL();A=o;rd.setPixelRatio(sp);size='';SS.opt=was;open1=wo;wear()}return `<img alt="" src="${pics[k]}">`};
/* pictures for the snake game: a strip of his back, and his head from above, facing right */
const strips={},tops={};
SS.strip=s=>{if(strips[s])return strips[s];skinFor(s);const src=texes[s].image,W=src.width;return strips[s]=cvs(96,1024,g=>{const n=Math.max(1,Math.round(1024/(src.height*192/W))),h=1024/n;for(let i=0;i<n;i++){g.drawImage(src,W*.75,0,W*.25,src.height,0,i*h,48,h);g.drawImage(src,0,0,W*.25,src.height,48,i*h,48,h)}const q=g.createLinearGradient(0,0,96,0);for(const [k,v] of[[0,'rgb(0 0 0/.42)'],[.16,'rgb(0 0 0/.08)'],[.36,'rgb(255 255 255/.26)'],[.5,'rgb(255 255 255/.24)'],[.76,'rgb(0 0 0/.02)'],[1,'rgb(0 0 0/.46)']])q.addColorStop(k,v);g.fillStyle=q;g.fillRect(0,0,96,1024)})};
SS.top=(s,h)=>{const k=s+h;if(tops[k])return tops[k];const o=A,was=SS.opt,wo=open1,sp=rd.getPixelRatio(),shown=[ground,rim].map(x=>x.visible);SS.opt={};open1=false;A=null;blink=2;flick=-.25;for(const k in K){K[k].x=k==='squash'||k==='eye'?1:0;K[k].v=0}K.tong.x=1;K.lid.x=-.2;
 dress(s,h);for(const p of puffs)p.m.visible=false;frame(.001);body.visible=rear.visible=ground.visible=false;rd.setPixelRatio(1);rd.setSize(320,320,false);const c=new T.PerspectiveCamera(26,1,.1,40),p=head.getWorldPosition(V3());p.z+=.25;c.position.set(p.x,p.y+6.4,p.z+4.6);c.up.set(1,0,0);c.lookAt(p.x,p.y+.12,p.z);c.updateMatrixWorld();rd.render(scene,c);
 const out=cvs(320,320,g=>g.drawImage(el,0,0));body.visible=rear.visible=true;ground.visible=shown[0];A=o;rd.setPixelRatio(sp);size='';SS.opt=was;open1=wo;wear();return tops[k]=out};
SS.step=dt=>{frame(dt);rd.render(scene,cam)};
SS.ready=true;dress(S.skin,S.hat);for(let i=0;i<60;i++)frame(.033);
const loop=t=>{requestAnimationFrame(loop);if(SS.stop||!el.isConnected||document.hidden){pt=t;return}resize();const dt=Math.min(.05,(t-pt)/1000);pt=t;SS.step(dt)};
requestAnimationFrame(loop);SS.place();SS.after?.()}
