// Campfire Director's scene: blocks, a filmmaker who keeps looking up at the sun, a camera and a campfire. Every texture is painted here.
const N=(i,j,k=0)=>{const v=Math.sin(i*127.1+j*311.7+k*74.7)*43758.5453;return v-Math.floor(v)};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const pick=(a,q)=>hex(a[Math.min(a.length-1,Math.floor(q*a.length))]);
// blocks: top, side, bottom, 16 by 16 each
const GR=["#5d9a35","#67a83b","#72b544","#7cc04c","#558f30"],DI=["#7d5637","#8a6141","#976c4a","#6f4b2f","#866044"],ST=["#7c7f84","#878a8f","#909499","#73767b"],BK=["#5b4329","#6a4f32","#4d3822","#735739"],LF=["#3f8130","#4a9138","#56a042","#35712a"],SA=["#dfd09a","#e7daa8","#d6c58b"];
const block=(id,f,x,y)=>{const q=N(x+f*17,y+id*31);if(id===1)return f===0?pick(GR,q):f===1?(y<3+Math.floor(N(x,7)*3)?pick(GR,q):pick(DI,q)):pick(DI,q);if(id===2)return pick(DI,q);if(id===3)return pick(ST,N(x>>1,y,f+3));if(id===4)return f===1?pick(BK,N(x,y>>2,5)):(Math.max(Math.abs(x-7.5),Math.abs(y-7.5))|0)%3===1?hex("#a9814f"):hex("#bf9862");if(id===5)return q<.2?null:pick(LF,N(x,y,f+9));if(id===6)return pick(SA,q);if(id===7)return hex("#2f6f9e");if(id===8){if(f!==1)return null;const t=y>8&&(x*7%5===0||x%6===2)&&N(x,3)*8+8<y;return t?pick(GR,q):null}return hex("#ffffff")};
function blocks(){const w=48,h=16*9,d=Buffer.alloc(w*h*4);for(let id=0;id<9;id++)for(let f=0;f<3;f++)for(let y=0;y<16;y++)for(let x=0;x<16;x++){const c=block(id,f,x,y),i=((id*16+y)*w+f*16+x)*4;if(c){d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];d[i+3]=255}}return {w,h,data:d.toString("base64")}}
const D=[112,40,80],O=[-50,-10,-54];
function height(x,z){if(z>-6)return -1;const u=-6-z;const h=-.6+Math.sin(x*.13+.6)*.9+Math.sin(x*.05+z*.13+1)*.9+u*.045+Math.max(0,x)*.03;return Math.max(-1,Math.min(x<-4?0:u<16?1:2,Math.floor(h)))}
function world(){const d=Buffer.alloc(D[0]*D[1]*D[2]);const set=(x,y,z,v,over=1)=>{const i=x-O[0],j=y-O[1],k=z-O[2];if(i<0||j<0||k<0||i>=D[0]||j>=D[1]||k>=D[2])return;const p=(k*D[1]+j)*D[0]+i;if(over||!d[p])d[p]=v};
 for(let x=O[0];x<O[0]+D[0];x++)for(let z=O[2];z<O[2]+D[2];z++){const h=height(x,z);for(let y=O[1];y<=h;y++)set(x,y,z,y===h?(h===-2?6:1):y>h-3?2:3);if(h===-2)set(x,-1,z,0)}
 const tree=(x,z,t,big=2)=>{const b=height(x,z)+1;for(let i=0;i<t;i++)set(x,b+i,z,4);for(let y=t-2;y<=t+1;y++){const q=y<t?big:1;for(let i=-q;i<=q;i++)for(let k=-q;k<=q;k++){if(Math.abs(i)===q&&Math.abs(k)===q&&(y===t+1||N(x+i,z+k,y)>.45))continue;set(x+i,b+y,z+k,5,0)}}};
 for(const t of [[2,-38,3],[-3,-45,3],[26,-41,4]])tree(...t);
 for(const [x,z] of [[-6,-3],[-3,-5],[7,-4],[-9,-1],[0,-6],[10,-6],[-1,-2]])set(x,0,z,8);
 return {w:D[0],h:D[1],d:D[2],data:d.toString("base64")}}
// boxes: size in texels, a painter per face (0 right, 1 left, 2 top, 3 bottom, 4 front, 5 back)
const SK=["#d8a27a","#d39b72","#dca982"],HR=["#3b2618","#452d1d","#331f13"],HO=["#e46a2e","#ec7538","#d96026","#e87033"],JE=["#37497c","#3e5189","#304070"],SH=["#ece7dd","#e2dccf"],MT=["#2c3038","#343943","#262a31"];
const flat=a=>(f,x,y)=>pick(a,N(x+f*9,y,a.length));
const head=(f,x,y)=>{if(f===2)return pick(HR,N(x,y));if(f===3)return pick(SK,N(x,y));if(f===5)return y<7?pick(HR,N(x,y)):pick(SK,N(x,y));if(f<2){const b=f===0?7-x:x;return y<2||(b>=4&&y<6)||(b===3&&y<4)?pick(HR,N(x,y,f)):b===5&&y===5?hex("#c58a63"):pick(SK,N(x,y,f))}
 if(y<2||(y===2&&(x<3||x>6)))return pick(HR,N(x,y));if(y===4)return x===1||x===6?hex("#ffffff"):x===2||x===5?hex("#2f6b52"):pick(SK,N(x,y));if(y===3&&(x===1||x===2||x===5||x===6))return hex("#4a2f1e");if(y===5&&(x===3||x===4))return hex("#c1855f");if(y===6&&x>1&&x<6)return x>2&&x<5?hex("#a9604c"):pick(SK,N(x,y));return pick(SK,N(x,y))};
const body=(f,x,y)=>f===4&&y<1&&x>2&&x<5?hex("#d39b72"):f===4&&(x===3||x===4)&&y<4?(y===1||y===3?hex("#fff4e2"):pick(HO,N(x,y))):f===4&&y>6&&y<10&&x>0&&x<7?hex("#c9541f"):y>10?hex("#b94c1c"):pick(HO,N(x+f*8,y));
const arm=(f,x,y)=>f===3||(f!==2&&y>9)?pick(SK,N(x,y,f)):f!==2&&y===9?hex("#b94c1c"):pick(HO,N(x+f*4,y,2));
const leg=(f,x,y)=>f===3||(f!==2&&y>9)?(y===11?hex("#d8493a"):pick(SH,N(x,y))):pick(JE,N(x+f*4,y,4));
const rot=(ax,a)=>{const c=Math.cos(a),s=Math.sin(a);return ax==="x"?[1,0,0,0,c,-s,0,s,c]:ax==="y"?[c,0,s,0,1,0,-s,0,c]:[c,-s,0,s,c,0,0,0,1]};
const mul=(a,b)=>[0,1,2].flatMap(i=>[0,1,2].map(j=>a[i*3]*b[j]+a[i*3+1]*b[3+j]+a[i*3+2]*b[6+j]));const ap=(m,v)=>[0,1,2].map(i=>m[i*3]*v[0]+m[i*3+1]*v[1]+m[i*3+2]*v[2]);const add=(a,b)=>a.map((v,i)=>v+b[i]);
const I=[1,0,0,0,1,0,0,0,1],U=1/16;
// at: feet; turn: body; yaw and pitch: the head's own
function people({yaw=0,pitch=0,flame=0}){const L=[];const put=(size,c,m,paint,emit=0,grow=0)=>L.push({size,c,m,paint,emit,half:size.map(s=>s*U/2+grow)});
 const at=[2.7,0,1.2],B=rot("y",-.42),W=(v,m=B)=>add(at,ap(m,v.map(q=>q*U)));
 const limb=(px,py,l,a,s)=>{const m=mul(B,mul(rot("z",s||0),rot("x",a)));return [add(W([px,py,0]),ap(m,[0,-l/2*U,0])),m]};
 const H=mul(B,mul(rot("y",yaw),rot("x",pitch))),hc=add(W([0,24,0]),ap(H,[0,4*U,0]));
 put([8,8,8],hc,H,head);
 put([8,12,4],W([0,18,0]),B,body);
 let [c,m]=limb(-6,23,10,.12,-.06);put([4,12,4],c,m,arm);[c,m]=limb(6,23,10,-.1,.06);put([4,12,4],c,m,arm);
 [c,m]=limb(-2,12,12,-.05);put([4,12,4],c,m,leg);[c,m]=limb(2,12,12,.05);put([4,12,4],c,m,leg);
 // headphones round the neck of the job
 const hp=(v,s,p)=>put(s,add(W([0,24,0]),ap(H,v.map(q=>q*U))),H,p);hp([0,8.500,0],[10,1,2],flat(MT));hp([4.500,6,0],[1,5,2],flat(MT));hp([-4.500,6,0],[1,5,2],flat(MT));hp([5,3.500,0],[2,4,4],flat(["#f2efe8","#e6e2d8"]));hp([-5,3.500,0],[2,4,4],flat(["#f2efe8","#e6e2d8"]));
 // the camera, on three legs
 const K=[.75,0,1.7],R=rot("y",-.95),kp=(v,s,p,mm=R)=>put(s,add(K,ap(R,v.map(q=>q*U))),mm,p);
 kp([0,23,0],[7,8,13],(f,x,y)=>f===0&&y===2&&x===2?hex("#ff4b3a"):pick(MT,N(x+f*3,y)));kp([0,23,-9],[5,5,5],(f,x,y)=>f===5&&x>0&&x<4&&y>0&&y<4?hex("#6fa9d6"):hex("#1c1f25"));kp([0,30,-2],[3,6,6],flat(["#3c424e","#454b58"]));kp([0,30,4.500],[3,6,6],flat(["#3c424e","#454b58"]));kp([0,18,0],[5,2,5],flat(["#8a6a45"]));
 for(const a of [0,2.1,4.2]){const mm=mul(R,mul(rot("y",a),rot("x",.3)));put([2,18,2],add(K,add(ap(R,[0,17*U,0]),ap(mm,[0,-9*U,0]))),mm,flat(BK))}
 // the campfire
 const F=[4.75,0,1.3];const fp=(v,s,p,mm=I,e=0)=>put(s,add(F,v.map(q=>q*U)),mm,p,e);
 fp([-4,2,0],[4,4,16],flat(BK));fp([4,2,0],[4,4,16],flat(BK));fp([0,5.500,-4],[16,3,4],flat(BK));fp([0,5.500,4],[16,3,4],flat(BK));
 const h=i=>N(i,flame,3);for(let i=0;i<9;i++){const a=i*.7+flame*.4,q=i<4?2.500:4,H2=(i<4?9:5)+Math.floor(h(i)*5);fp([Math.round(Math.cos(a)*q),7+H2/2,Math.round(Math.sin(a)*q)],[2,H2,2],flat(i<4?["#ffd45e","#ffc247"]:["#ff8a2b","#ff7420"]),I,1)}
 return L}
const FW=16;function skins(list){const w=FW*6,h=FW*list.length,d=Buffer.alloc(w*h*4);list.forEach((b,i)=>{for(let f=0;f<6;f++){const [sx,sy,sz]=b.size,fw=f<2?sz:sx,fh=f===2||f===3?sz:sy;for(let y=0;y<(b.emit?FW:Math.min(FW,fh));y++)for(let x=0;x<Math.min(FW,fw);x++){const c=b.paint(f,x,y),k=((i*FW+y)*w+f*FW+x)*4;d[k]=c[0];d[k+1]=c[1];d[k+2]=c[2];d[k+3]=255}}});return {w,h,data:d.toString("base64")}}
const pose=o=>{const L=people(o);return {vC:L.flatMap(b=>b.c),vH:L.flatMap(b=>b.half),mR:L.flatMap(b=>[b.m[0],b.m[1],b.m[2],b.m[3],b.m[4],b.m[5],b.m[6],b.m[7],b.m[8]]),vS:L.flatMap(b=>[b.size[0],b.size[1],b.size[2]])}};
const COUNT=people({}).length,FLAMES=people({}).findIndex(b=>b.emit);
const shader=(O,D)=>`#define BOUNCES 5
#define EPS .0008
#define CLAMP 14.
#define INDIRECT 0.
const int K=${COUNT},FL=${FLAMES};uniform vec3 vC[K],vH[K],vS[K];uniform mat3 mR[K];uniform usampler3D uW;uniform sampler2D uB,uP;uniform vec3 uSun,uSunC,uZen,uHor,uFire;uniform vec4 uDisc;
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
vec3 sky(vec3 d,bool s){float h=clamp(d.y,0.,1.);vec3 c=mix(uHor,uZen,pow(h,.55));return c;}
float cloud(vec3 d){if(d.y<.02)return 0.;vec2 p=d.xz/d.y*1.6+vec2(3.2,1.);vec2 c=floor(p*1.4);vec2 b=floor(c/3.);float a=fract(sin(dot(b,vec2(12.98,78.23)))*43758.5);float e=fract(sin(dot(c,vec2(39.3,11.1)))*24634.6);return (a>.56&&e>.22)?smoothstep(.02,.16,d.y):0.;}
vec3 skySeen(vec3 d,vec2 q){vec3 c=mix(uHor,uZen,smoothstep(-.1,.75,q.y));vec2 s=q-uDisc.xy;float r=max(abs(s.x),abs(s.y));float g=length(s);c+=uSunC*.045*exp(-g*3.2)+uSunC*.03*exp(-g*9.);if(r<uDisc.z)c=uSunC*(r<uDisc.z*.74?1.3:.8);return c;}
vec4 haze(float t,vec3 d,vec2 q){float a=1.-exp(-max(0.,t-17.)*uDisc.w);vec2 s=q-uDisc.xy;return vec4(uHor+uSunC*.035*exp(-length(s)*2.6),a);}
bool boxes(vec3 ro,vec3 rd,float tm,bool sh,inout Hit h){bool ok=false;for(int i=0;i<K;i++){if(sh&&i>=FL)break;vec3 o=ro-vC[i];float br=dot(vH[i],vH[i]);float bb=dot(o,rd);if(dot(o,o)-bb*bb>br)continue;mat3 m=mR[i];o=m*o;vec3 d=m*rd;vec3 iv=1./d,a=(-sign(d)*vH[i]-o)*iv,b=(sign(d)*vH[i]-o)*iv;float t0=max(a.x,max(a.y,a.z)),t1=min(b.x,min(b.y,b.z));if(t0>t1||t0<1e-4||t0>tm)continue;tm=t0;ok=true;if(sh)return true;
  vec3 nn=vec3(0);vec3 p=(o+d*t0)/vH[i]*.5+.5;int f;vec2 u;vec3 s=vS[i];if(t0==a.x){nn.x=-sign(d.x);f=nn.x>0.?0:1;u=vec2(nn.x>0.?1.-p.z:p.z,1.-p.y)*s.zy;}else if(t0==a.y){nn.y=-sign(d.y);f=nn.y>0.?2:3;u=vec2(p.x,p.z)*s.xz;}else{nn.z=-sign(d.z);f=nn.z>0.?4:5;u=vec2(nn.z>0.?p.x:1.-p.x,1.-p.y)*s.xy;}
  ivec2 tx=ivec2(clamp(u,vec2(0),vec2(15.99)));h.col=lin(texelFetch(uP,ivec2(f*16,i*16)+tx,0).rgb);h.n=transpose(m)*nn;h.t=t0;h.emit=i>=FL?h.col*uFire*.16:vec3(0);h.rough=1.;h.metal=0.;h.spec=0.;}return ok;}
bool grid(vec3 ro,vec3 rd,float tm,bool sh,inout Hit h){vec3 O=vec3(${O.join(".,")}.),D=vec3(${D.join(".,")}.);vec3 o=ro-O;vec3 iv=1./rd;vec3 a=(vec3(0)-o)*iv,b=(D-o)*iv,mn=min(a,b),mx=max(a,b);float t0=max(0.,max(mn.x,max(mn.y,mn.z))),t1=min(mx.x,min(mx.y,mx.z));if(t0>=t1)return false;
 vec3 p=o+rd*(t0+1e-4);ivec3 c=ivec3(floor(p)),st=ivec3(sign(rd));vec3 dt=abs(iv),nx=((vec3(c)+max(vec3(st),0.))-o)*iv;float t=t0;vec3 n=vec3(0,1,0);
 for(int i=0;i<150;i++){if(any(lessThan(c,ivec3(0)))||any(greaterThanEqual(c,ivec3(D)))||t>tm)return false;uint id=texelFetch(uW,c,0).r;
  if(id>0u){vec3 q=clamp(o+rd*t-vec3(c),0.,.9999);vec2 u;int f=1;if(n.y!=0.){u=q.xz;f=n.y>0.?0:2;}else if(n.x!=0.)u=vec2(q.z,1.-q.y);else u=vec2(q.x,1.-q.y);vec4 k=texelFetch(uB,ivec2(f*16,int(id)*16)+ivec2(clamp(u,0.,.9999)*16.),0);if(k.a>.5){if(sh)return true;h.t=t;h.n=n;h.col=lin(k.rgb);h.emit=vec3(0);h.rough=1.;h.metal=0.;h.spec=0.;return true;}}
  if(nx.x<nx.y&&nx.x<nx.z){t=nx.x;nx.x+=dt.x;c.x+=st.x;n=vec3(-st.x,0,0);}else if(nx.y<nx.z){t=nx.y;nx.y+=dt.y;c.y+=st.y;n=vec3(0,-st.y,0);}else{t=nx.z;nx.z+=dt.z;c.z+=st.z;n=vec3(0,0,-st.z);}}return false;}
bool pond(vec3 ro,vec3 rd,float tm,inout Hit h){float t=(-.14-ro.y)/rd.y;if(t<1e-3||t>tm)return false;vec3 p=ro+rd*t;if(p.x<-13.||p.x>-3.||p.z<2.||p.z>7.5)return false;ivec3 c=ivec3(floor(p-vec3(${O.join(".,")}.)));if(texelFetch(uW,c,0).r>0u)return false;h.t=t;vec2 w=floor(p.xz*16.)/16.;h.n=normalize(vec3(sin(w.x*7.+w.y*4.)*.022,1.,sin(w.y*9.-w.x*3.)*.022));h.col=lin(vec3(.16,.42,.55));h.emit=vec3(0);h.rough=.05;h.metal=0.;h.spec=.12;return true;}
bool trace(vec3 ro,vec3 rd,out Hit h){h.t=1e9;h.n=vec3(0);h.col=vec3(1);h.emit=vec3(0);h.rough=1.;h.metal=0.;h.spec=0.;bool a=grid(ro,rd,1e9,false,h);bool w=pond(ro,rd,h.t,h);bool b=boxes(ro,rd,h.t,false,h);return a||w||b;}
bool dark(vec3 ro,vec3 rd,float tm){Hit h;return boxes(ro,rd,tm,true,h)||grid(ro,rd,tm,true,h);}
vec3 direct(vec3 p,vec3 n){vec3 L=vec3(0),d=cone(uSun,.022);float c=dot(n,d);if(c>0.&&!dark(p,d,1e9))L+=uSunC*c*.32;vec3 f=vec3(4.75,.85,1.3)+(vec3(rnd(),rnd(),rnd())-.5)*vec3(.4,.6,.4)-p;float r=length(f);f/=r;c=dot(n,f);if(c>0.&&!dark(p,f,r))L+=uFire*c/(r*r+.15);return L;}
`;
module.exports={glsl:shader(O,D),shader,world,blocks,skins:()=>skins(people({})),pose,samplers:{uW:0,uB:1,uP:2}};
