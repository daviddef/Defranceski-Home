/* The living places behind the game. tools/worlds.py renders each one by day, at sunset (e) and at night (n), with a mask (k)
   that says what is water (red), leaves (green) and sky (blue). A small shader then moves the water, sways the trees, drifts the
   clouds and fades from day to night. Animals from tools/critters.py cross now and then. Without WebGL it is a still picture. */
const SC=(()=>{
const LOOP=240,ease=x=>x*x*(3-2*x),still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
/* seconds into the loop -> how much [day, sunset, night] */
const light=s=>{const K=[[0,0],[85,0],[103,1],[120,1],[138,2],[205,2],[218,1],[226,1],[240,0]];let i=0;while(K[i+1][0]<=s)i++;const [a,p]=K[i],[b,q]=K[i+1],v=p+(q-p)*ease((s-a)/(b-a));return [Math.max(0,1-v),1-Math.abs(1-v),Math.max(0,v-1)]};
const now=()=>still()?0:(me.at??performance.now()/1000)%LOOP;
const tag=()=>{const l=light(now());return l[2]>.5?'n':l[1]>.5?'e':''};
/* who lives where. a: picture, y: feet in the wide and the tall picture, h: height, v: speed, when: d day, n night */
const LIVE=[[{a:0,y:[.70,.47],h:.085,v:.055},{a:0,y:[.83,.60],h:.11,v:.075},{a:1,y:[.565,.36],h:.10,leap:1},{a:2,y:[.2,.12],h:.07,v:.09,fly:1,when:'d'}],
[{a:3,y:[.71,.5],h:.075,v:.07},{a:4,y:[.45,.33],h:.055,v:.05,fly:3,when:'d'},{a:4,y:[.6,.42],h:.05,v:.045,fly:3,when:'d'},{a:9,y:[.2,.1],h:.06,v:.1,fly:2,when:'n'}],
[{a:5,y:[.72,.48],h:.08,v:.022},{a:6,y:[.7,.47],h:.075,v:.1},{a:2,y:[.17,.1],h:.055,v:.08,fly:1,when:'d'},{a:9,y:[.2,.1],h:.055,v:.1,fly:2,when:'n'}],
[{a:7,y:[.7,.48],h:.1,v:.032},{a:7,y:[.78,.55],h:.12,v:.036},{a:2,y:[.15,.1],h:.055,v:.08,fly:1,when:'d'}],
[{a:8,y:[.5,.34],h:.1,v:.05,fly:2,when:'n'},{a:9,y:[.2,.12],h:.07,v:.1,fly:2,when:'n'},{a:4,y:[.55,.4],h:.055,v:.05,fly:3,when:'d'},{a:3,y:[.72,.5],h:.07,v:.07}],
[{a:10,y:[.24,.16],h:.09,v:.09,fly:2},{a:10,y:[.45,.3],h:.14,v:.12,fly:2}],
[{a:11,y:[.3,.2],h:.1,v:.09,fly:2},{a:11,y:[.5,.34],h:.15,v:.12,fly:2},{a:9,y:[.18,.12],h:.055,v:.1,fly:2,when:'n'}],
[{a:12,y:[.36,.24],h:.09,v:.07,fly:2},{a:12,y:[.55,.38],h:.13,v:.09,fly:2},{a:2,y:[.16,.1],h:.05,v:.08,fly:1,when:'d'}]];
const VS='attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D D,E,N,K;uniform vec4 F;uniform vec3 L;uniform float t,w,tall;
float h(vec2 p){p=fract(p*vec2(127.1,311.7));p+=dot(p,p+34.5);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n(p)*.5+n(p*2.1+7.)*.27+n(p*4.3+3.)*.15+n(p*8.7)*.08;}
vec3 pic(vec2 u){return texture2D(D,u).rgb*L.x+(L.y>0.?texture2D(E,u).rgb*L.y:vec3(0))+(L.z>0.?texture2D(N,u).rgb*L.z:vec3(0));}
void main(){vec2 u=F.xy+v*F.zw,o=vec2(0);vec4 k=texture2D(K,u);float hz=tall>.5?.245:.42,d=clamp((u.y-hz)*(tall>.5?4.5:3.8),0.,1.),asp=tall>.5?.6:1.;
/* leaves: slow gusts, and a flutter on top. The mask is soft, so nothing tears */
float gust=.55+.45*sin(t*.35+u.x*2.);o+=k.g*gust*vec2(sin(t*1.25+u.x*8.+u.y*5.)*.0038+sin(t*3.1+u.y*60.+u.x*40.)*.0009,sin(t*1.7+u.x*22.)*.0014);
/* water: ripples get smaller towards the horizon */
float pw=w<.5?d:.55,q=1./(pw+.06);vec2 r=vec2(u.x*asp,u.y);
if(k.r>.02){float a=sin(r.y*150.*sqrt(q)-t*1.7+n(r*vec2(9.,30.)*q*.5+t*.25)*5.),b=n(vec2(r.x*26.*q*.4+t*.35,r.y*110.*q*.35-t*.6))-.5;o+=k.r*vec2(b*.012*pw+a*.0012,(a*.0022+b*.004)*pw);}
vec2 s=u+o;vec4 ks=texture2D(K,s);if(k.r>.5&&ks.r<.5)s=u;vec3 c=pic(s);
if(k.r>.3){float g=n(vec2(r.x*150.*q*.35+t*.5,r.y*420.*q*.3-t*1.1))*n(vec2(r.x*90.*q*.35-t*.7,r.y*300.*q*.3+t*.5));vec3 sun=w==6.?vec3(.7,.3,.05):vec3(1.,.98,.9)*L.x+vec3(1.,.72,.42)*L.y+vec3(.62,.75,1.)*.7*L.z;c+=k.r*sun*smoothstep(.5,.78,g)*.75;c*=1.+.07*k.r*(n(vec2(r.x*7.*q*.4,r.y*36.*q*.4-t*.5))-.5);
if(w<.5)c+=k.r*vec3(.5)*L.x*smoothstep(.62,.8,n(vec2(r.x*22.,(d*13.-t*.42)))*smoothstep(.55,1.,d)*1.25);}
/* sky: drifting cloud, twinkling stars, a shooting star */
if(k.b>.4){float up=clamp((hz-u.y)/hz,0.,1.);if(w!=5.){float cl=smoothstep(.5,.78,fb(vec2(u.x*asp*3.2+t*.012,u.y*(tall>.5?13.:8.))/(1.15-up*.55)+w*9.))*smoothstep(.02,.3,up)*k.b;vec3 cc=vec3(1.)*L.x+vec3(1.,.72,.62)*L.y+vec3(.2,.27,.45)*L.z;c=mix(c,cc,cl*(.6*L.x+.5*L.y+.32*L.z));}
float br=smoothstep(.45,.8,min(c.r,c.b));vec3 c2=pic(u+vec2(.012,.004)),c3=pic(u-vec2(.012,.004));br*=1.-smoothstep(.3,.5,max(min(c2.r,c2.b),min(c3.r,c3.b)));vec2 g=floor(u*vec2(asp,1.7*asp)*70.);if(L.z>.2||w==5.)c*=1.-br*.5*(w==5.?max(L.z,.0):L.z)*(.5+.5*sin(t*(1.+3.*h(g))+h(g+3.)*6.3));
float nn=w==5.?1.:L.z,T=t/7.,id=floor(T),f=fract(T)*4.;if(nn>.3&&f<1.&&h(vec2(id,2.))>.35){vec2 a=vec2(.15+.6*h(vec2(id,1.)),.03+.10*h(vec2(id,5.))),dr=normalize(vec2(h(vec2(id,9.))>.5?1.:-1.,.42)),m=(u-a)*vec2(1.,tall>.5?1.7:1.);float x=dot(m,dr),y=abs(dot(m,vec2(-dr.y,dr.x))),e=f*.36;c+=nn*vec3(.9,.95,1.)*smoothstep(.0028,0.,y)*smoothstep(e-.14,e,x)*step(x,e)*(1.-f)*1.3*k.b;}}
if(w==3.){for(int i=0;i<3;i++){float z=float(i)+1.;vec2 p=vec2(u.x*asp*(26.-z*5.)+sin(t*.5+u.y*5.+z)*.5,u.y*(tall>.5?1.02:1.)*(26.-z*5.)-t*(.9+z*.35)+z*7.);vec2 i2=floor(p);float e=h(i2+z*11.);vec2 cc=fract(p)-.5-(vec2(h(i2+3.),h(i2+5.))-.5)*.6;if(e>.72)c=mix(c,vec3(1.)*(1.-.45*L.z),smoothstep(.05+.03*z,.01,length(cc))*.75);}}
if(w==4.){vec2 p=vec2(u.x*asp*15.+t*.35+sin(t*.7+u.y*9.)*.4,u.y*15.-t*.55),i2=floor(p);float e=h(i2+4.);vec2 cc=fract(p)-.5-(vec2(h(i2+3.),h(i2+5.))-.5)*.5;float an=t*(1.+e*2.)+e*9.;cc=mat2(cos(an),-sin(an),sin(an),cos(an))*cc;if(e>.8)c=mix(c,vec3(.93,.52,.72)*(1.-.5*L.z),smoothstep(.09,.05,length(cc*vec2(1.,2.1))));}
/* sparks rise over the volcano */
if(w==6.)for(int i=0;i<16;i++){float z=float(i),s=fract(t*(.05+.06*h(vec2(z,4.)))+h(vec2(z,6.)));vec2 a=vec2(h(vec2(z,1.))+.03*sin(t*(.6+h(vec2(z,2.)))+z*3.),(tall>.5?.62:.9)-s*(tall>.5?.5:.75));float x=length((u-a)*vec2(asp,1.));c+=vec3(1.,.45,.1)*(1.-s)*(.55+.45*sin(t*5.+z*2.))*(smoothstep(.004,.001,x)+.25*smoothstep(.02,0.,x));}
if((w==1.||w==4.)&&L.z>.1)for(int i=0;i<11;i++){float z=float(i);vec2 a=vec2(h(vec2(z,1.))+.05*sin(t*(.3+h(vec2(z,2.))*.4)+z),(tall>.5?.27:.42)+(tall>.5?.25:.35)*h(vec2(z,3.))+.03*sin(t*.5+z*2.));float x=length((u-a)*vec2(asp,1.));c+=vec3(.85,1.,.35)*L.z*(.5+.5*sin(t*1.4+z*2.4))*(smoothstep(.0045,.001,x)+.28*smoothstep(.03,0.,x));}
gl_FragColor=vec4(c,1.);}`;
let tick=0,gl,cv,pr,U,host=null,cur=null,raf=0,last=0,slow=0,cr=null,wait=4,prev=-1;const sets={};
const init=()=>{if(cv)return !!gl;cv=document.createElement('canvas');cv.className='lv';gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return false;
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(pr,o)};
 try{pr=gl.createProgram();sh(gl.VERTEX_SHADER,VS);sh(gl.FRAGMENT_SHADER,FS);gl.linkProgram(pr);gl.useProgram(pr)}catch(e){console.warn(e);gl=null;return false}
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 U={};'D E N K F L t w tall'.split(' ').forEach(k=>U[k]=gl.getUniformLocation(pr,k));['D','E','N','K'].forEach((k,i)=>gl.uniform1i(U[k],i));
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();cv.remove();gl=null});return true};
const load=key=>{let s=sets[key];if(s){s.use=Date.now();return s}
 const old=Object.keys(sets);if(old.length>2){const k=old.sort((a,b)=>sets[a].use-sets[b].use)[0];sets[k].tex.forEach(t=>t&&gl.deleteTexture(t));sets[k].dead=true;delete sets[k]}
 s=sets[key]={tex:[],use:Date.now(),n:0};
 ['','e','n','k'].forEach((g,i)=>{const m=new Image;m.onload=()=>{if(s.dead||!gl)return;const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,m);for(const [a,b] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);s.tex[i]=t;if(!g)s.asp=m.width/m.height;s.n++};m.src=`img/${key}${g}.webp`});return s};
/* where the picture sits in its box, the same as the CSS behind it */
const fit=(W,H,A,tall)=>{const s=Math.max(W/A,H),w=s*A;return {w,h:s,x:(W-w)/2,y:(H-s)*(tall?0:.62)}};
const critter=(dt,f,l,W)=>{if(!cr){wait-=dt;if(wait>0||document.hidden)return;const night=l[2]>.5,set=LIVE[cur.w].filter((c,i)=>i!==prev&&(!c.when||(c.when==='n')===night));if(!set.length)return;const c=me.pick!=null?LIVE[cur.w][me.pick]:set[Math.random()*set.length|0];prev=LIVE[cur.w].indexOf(c);
  const el=document.createElement('i');el.className='crit';el.innerHTML='<b></b>';el.firstChild.style.backgroundImage=`url(img/a${c.a}.webp)`;cr={c,el,t:0,dir:Math.random()<.5?-1:1,x0:.25+Math.random()*.5};host.appendChild(el)}
 const {c,el}=cr,b=el.firstChild,T=cur.tall;if(el.parentNode!==host)host.appendChild(el);cr.t+=dt;const H=f.w*c.h*(T?1.9:1),w=H*1.5,y0=me.lane!=null&&!c.fly&&!c.leap?me.lane:f.y+f.h*c.y[T?1:0];let x,y,rot=0,done;
 if(c.leap){const p=cr.t/1.7;done=p>=1;x=f.x+f.w*(cr.x0+cr.dir*(p-.5)*.16*(T?1.5:1))-w/2;const up=Math.sin(p*Math.PI)*H*1.35;rot=(p-.5)*95;el.style.cssText=`left:0;top:0;width:100%;height:${y0}px;overflow:hidden`;b.style.cssText+=`;width:${w}px;height:${H}px`;y=y0-up+H*.15}
 else{const span=W+w,p=cr.t*c.v*f.w*(T?1.25:1)/span;done=p>=1;x=cr.dir>0?-w+p*span:W-p*span;y=y0-H*.985;if(c.fly)y+=Math.sin(cr.t*(c.fly===3?2.6:1.2))*H*(c.fly===3?.5:.16);b.style.width=w+'px';b.style.height=H+'px'}
 const fr=Math.floor(cr.t*(c.a===4?14:c.a===5?6:c.a===7?9:11))%8;b.style.backgroundPosition=fr*100/7+'% 0';b.style.transform=`translate(${x}px,${y}px) scaleX(${cr.dir}) rotate(${rot}deg)`;b.style.filter=c.a===8||c.a===10?'':`brightness(${1-.42*l[2]-.1*l[1]}) saturate(${1-.25*l[2]})`;
 if(done){el.remove();cr=null;wait=me.gap??5+Math.random()*8}};
const frame=ms=>{raf=requestAnimationFrame(frame);if(!host?.isConnected){cancelAnimationFrame(raf);raf=0;return}const gapMs=ms-last;if(gapMs<30)return;const dt=Math.min(.1,gapMs/1000);last=ms;
 const W=host.clientWidth,H=host.clientHeight;if(!W||!H)return;const l=light(now()),s=cur.set,f=fit(W,H,s?.asp||(cur.tall?1/1.7:1),cur.tall);critter(dt,f,l,W);
 const g=l[2]>.5?'n':l[1]>.5?'e':'';if(g!==cur.g){cur.g=g;if(!gl)host.style.cssText=css(cur.w,g)}
 if(!gl||!s||s.n<4)return;if(gapMs>70&&gapMs<900){if(++slow>40&&me.k>.35){me.k*=.7;slow=0}}else slow=Math.max(0,slow-.3);
 const k=Math.min(1.5,devicePixelRatio||1,1100/Math.max(W,H))*me.k,cw=Math.round(W*k),ch=Math.round(H*k);if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch;gl.viewport(0,0,cw,ch)}
 s.tex.forEach((t,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t)});gl.uniform4f(U.F,-f.x/f.w,-f.y/f.h,W/f.w,H/f.h);gl.uniform3f(U.L,...l);gl.uniform1f(U.t,(me.at??ms/1000)%3000+(me.at!=null?ms/1000:0));gl.uniform1f(U.w,cur.w);gl.uniform1f(U.tall,cur.tall?1:0);gl.drawArrays(gl.TRIANGLES,0,3);if(!cv.classList.contains('on'))cv.classList.add('on')};
const css=(w,g)=>`--t:url(img/p${w}${g}.webp);--w:url(img/w${w}${g}.webp)`;
/* called after every screen change: move the one canvas into the new place */
const wake=()=>{host=document.querySelector('.plc');if(!host)return;if(host.classList.contains('tn')){if(cr){cr.el.remove();cr=null}clearInterval(tick);const h=host;tick=setInterval(()=>{if(!h.isConnected)return clearInterval(tick);h.dataset.g=tag()},3000);host=null;return}if(still()){return}const w=+host.dataset.w,tall=matchMedia('(max-aspect-ratio:1/1)').matches&&!!host.closest('.home,.hat,.full,.game'),key=(tall?'p':'w')+w;if(cr&&cur?.w!==w){cr.el.remove();cr=null;wait=2}
 cur={w,tall,g:tag(),set:init()?load(key):null};if(gl){const ok=cur.set.n>3;cv.classList.toggle('on',ok);host.prepend(cv)}if(cr)host.appendChild(cr.el);if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}};
addEventListener('resize',()=>{if(host?.isConnected)wake()});
const me={lane:null,wake,tag,light,k:1,at:null,LIVE,css,get cr(){return cr},get gl(){return !!gl},get cur(){return cur}};return me})();
