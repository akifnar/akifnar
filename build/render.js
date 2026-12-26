// A small path tracer in a browser's WebGL2. A scene gives GLSL with trace(), sky() and the lights; this adds up the light and hands back pictures.
// REST: how long to wait after each piece of work, as a multiple of it, so the computer stays usable.
// BROWSER: a Chromium's executable. PLAYWRIGHT: where playwright-core is.
const {chromium}=require(process.env.PLAYWRIGHT||"playwright-core");
const HEAD=`#version 300 es
precision highp float;precision highp int;precision highp usampler3D;
out vec4 outc;uniform vec2 uFull,uOff;uniform int uFrame;uniform vec3 uEye,uAt;uniform float uFov,uLens,uFocus;uniform vec2 uShift;uniform float uT,uClear;
uint S;uint pcg(){S=S*747796405u+2891336453u;uint w=((S>>((S>>28u)+4u))^S)*277803737u;return (w>>22u)^w;}
float rnd(){return float(pcg())/4294967296.;}
struct Hit{float t;vec3 n;vec3 col;vec3 emit;float rough;float metal;float spec;};
const float PI=3.14159265;
vec3 cosdir(vec3 n){float a=rnd()*2.*PI,z=rnd()*2.-1.,q=sqrt(max(0.,1.-z*z));return normalize(n+vec3(q*cos(a),q*sin(a),z)*.999);}
vec3 cone(vec3 d,float r){vec3 u=normalize(cross(d,abs(d.y)<.9?vec3(0,1,0):vec3(1,0,0))),v=cross(d,u);float a=rnd()*2.*PI,q=sqrt(rnd())*r;return normalize(d+u*cos(a)*q+v*sin(a)*q);}
`;
const TAIL=`
void main(){S=uint(gl_FragCoord.x+uOff.x)*1973u+uint(gl_FragCoord.y+uOff.y)*9277u+uint(uFrame)*26699u|1u;pcg();pcg();
 vec2 px=gl_FragCoord.xy+uOff+vec2(rnd()+rnd()-1.,rnd()+rnd()-1.)*.6;vec2 q=(px-.5*uFull)/uFull.y+uShift;
 vec3 f=normalize(uAt-uEye),rt=normalize(cross(f,vec3(0,1,0))),up=cross(rt,f);float k=2.*tan(uFov*.5);
 vec3 rd=normalize(f+k*(q.x*rt+q.y*up)),ro=uEye;
 if(uLens>0.){float a=rnd()*2.*PI,l=sqrt(rnd())*uLens;vec3 fp=ro+rd*(uFocus/dot(rd,f));ro+=(rt*cos(a)+up*sin(a))*l;rd=normalize(fp-ro);}
 vec3 thr=vec3(1),L=vec3(0);bool spec=true;
 for(int b=0;b<BOUNCES;b++){Hit h;if(!trace(ro,rd,h)){if(b==0&&uClear>.5){outc=vec4(0);return;}L+=thr*(b==0?skySeen(rd,q):sky(rd,spec));break;}
  vec3 p=ro+rd*h.t;if(b==0||spec)L+=thr*h.emit;else L+=thr*h.emit*INDIRECT;
  if(b==0){vec4 z=haze(h.t,rd,q);L+=thr*z.rgb*z.a;thr*=1.-z.a;}
  vec3 n=dot(h.n,rd)>0.?-h.n:h.n;ro=p+n*EPS;
  float fr=h.spec+(1.-h.spec)*pow(clamp(1.+dot(n,rd),0.,1.),5.);if(h.spec<=0.)fr=0.;
  if(h.metal>.5||rnd()<fr){if(h.metal>.5)thr*=h.col;rd=reflect(rd,n);rd=normalize(rd+(cosdir(n)-n*.0)*h.rough*h.rough);if(dot(rd,n)<0.)rd=reflect(rd,n);spec=h.rough<.6;if(!spec)L+=thr*direct(ro,n)*.25;continue;}
  thr*=h.col;L+=thr*direct(ro,n);rd=cosdir(n);spec=false;
  if(b>2){float m=max(thr.r,max(thr.g,thr.b));if(rnd()>m)break;thr/=m;}}
 if(any(isnan(L))||any(isinf(L)))L=vec3(0);outc=vec4(min(L,vec3(CLAMP)),1);}`;
const SHOW=`#version 300 es
precision highp float;uniform sampler2D a;uniform float uN,uExp;out vec4 o;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
uniform float uSoft;vec3 at(ivec2 p){return pow(aces(texelFetch(a,clamp(p,ivec2(0),textureSize(a,0)-1),0).rgb/max(texelFetch(a,clamp(p,ivec2(0),textureSize(a,0)-1),0).a,1.)*uExp),vec3(1./2.2));}
// neighbours that look alike are averaged, which takes the last grain out and leaves the edges
void main(){ivec2 p=ivec2(gl_FragCoord.xy);vec3 m=vec3(0);for(int y=-1;y<2;y++)for(int x=-1;x<2;x++)m+=at(p+ivec2(x,y))/9.;vec3 c0=mix(at(p),m,.5),s=vec3(0);float w=0.;for(int y=-3;y<4;y++)for(int x=-3;x<4;x++){vec3 c=at(p+ivec2(x,y)),d=c-c0;float k=exp(-float(x*x+y*y)/7.-dot(d,d)/(2.*uSoft*uSoft+1e-7));s+=c*k;w+=k;}float k=texelFetch(a,p,0).a/uN;o=vec4((uSoft>0.?s/w:at(p))*k,k);}`;
async function open(){const b=await chromium.launch({executablePath:process.env.BROWSER,headless:true,args:["--use-angle=metal","--enable-gpu","--ignore-gpu-blocklist"]});const p=await b.newPage();p.on("console",m=>console.log("page:",m.text().slice(0,900)));await p.setContent("<canvas id=c></canvas>");
 await p.evaluate(()=>{const c=document.getElementById("c"),g=c.getContext("webgl2",{preserveDrawingBuffer:true});g.getExtension("EXT_color_buffer_float");g.getExtension("OES_texture_float_linear");g.getExtension("EXT_float_blend");window.G=g;window.C=c;window.P={};const e=g.getExtension("WEBGL_debug_renderer_info");window.gpu=e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):"?";
  window.prog=(k,fs)=>{if(P[k])return P[k];const mk=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw new Error(k+": "+g.getShaderInfoLog(x));return x};const q=g.createProgram();g.attachShader(q,mk(g.VERTEX_SHADER,`#version 300 es
void main(){vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0,1);}`));g.attachShader(q,mk(g.FRAGMENT_SHADER,fs));g.linkProgram(q);if(!g.getProgramParameter(q,g.LINK_STATUS))throw new Error(g.getProgramInfoLog(q));return P[k]=q};
  window.setU=(q,u)=>{for(const [k,v] of Object.entries(u)){const l=g.getUniformLocation(q,k);if(!l)continue;if(typeof v==="number")(k==="uFrame"||/^i[A-Z]/.test(k))?g.uniform1i(l,v):g.uniform1f(l,v);else if(/^m[A-Z]/.test(k))g.uniformMatrix3fv(l,false,v);else if(/^v[A-Z]/.test(k))g.uniform3fv(l,v);else g["uniform"+v.length+"f"](l,...v)}};
 });console.log(await p.evaluate(()=>gpu));
 return {close:()=>b.close(),
  // tex: {unit, w,h,d?, data(base64 bytes)}; text: canvases drawn in the page
  texture:(unit,name,t)=>p.evaluate(({unit,t})=>{const g=G,x=g.createTexture();g.activeTexture(g.TEXTURE0+unit);const by=t.data?Uint8Array.from(atob(t.data),c=>c.charCodeAt(0)):null;if(t.d){g.bindTexture(g.TEXTURE_3D,x);g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.texImage3D(g.TEXTURE_3D,0,g.R8UI,t.w,t.h,t.d,0,g.RED_INTEGER,g.UNSIGNED_BYTE,by);for(const k of [g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_3D,k,g.NEAREST)}else{g.bindTexture(g.TEXTURE_2D,x);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,t.w,t.h,0,g.RGBA,g.UNSIGNED_BYTE,by);for(const k of [g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,k,g.NEAREST)}},{unit,t}),
  svgTexture:(unit,svg,w,h)=>p.evaluate(async({unit,svg,w,h})=>{const i=new Image();i.src="data:image/svg+xml;base64,"+btoa(unescape(encodeURIComponent(svg)));await i.decode();const c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(i,0,0,w,h);const g=G,x=g.createTexture();g.activeTexture(g.TEXTURE0+unit);g.bindTexture(g.TEXTURE_2D,x);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,g.RGBA,g.UNSIGNED_BYTE,c);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR)},{unit,svg,w,h}),
  // how far each point is from the edge of a drawing (minus inside), in pixels, for lettering with depth
  fieldTexture:(unit,svg,w,h)=>p.evaluate(async({unit,svg,w,h})=>{const i=new Image();i.src="data:image/svg+xml;base64,"+btoa(unescape(encodeURIComponent(svg)));await i.decode();const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");x.drawImage(i,0,0,w,h);const a=x.getImageData(0,0,w,h).data;
   const edt=inside=>{const INF=1e12,g=new Float64Array(w*h),N=Math.max(w,h),f=new Float64Array(N),d=new Float64Array(N),v=new Int32Array(N),z=new Float64Array(N+1);for(let k=0;k<w*h;k++){const q=a[k*4+3]/255,t=inside?q:1-q;g[k]=t>=.999?0:t<=.001?INF:Math.max(0,.5-t+.0)**2}const one=n=>{let k=0;v[0]=0;z[0]=-INF;z[1]=INF;for(let q=1;q<n;q++){let s;do{const r=v[k];s=(f[q]+q*q-f[r]-r*r)/(2*q-2*r)}while(s<=z[k]&&--k>-1);k++;v[k]=q;z[k]=s;z[k+1]=INF}k=0;for(let q=0;q<n;q++){while(z[k+1]<q)k++;d[q]=(q-v[k])**2+f[v[k]]}};
    for(let X=0;X<w;X++){for(let y=0;y<h;y++)f[y]=g[y*w+X];one(h);for(let y=0;y<h;y++)g[y*w+X]=d[y]}for(let y=0;y<h;y++){for(let X=0;X<w;X++)f[X]=g[y*w+X];one(w);for(let X=0;X<w;X++)g[y*w+X]=d[X]}return g};
   const o=edt(true),n=edt(false),out=new Float32Array(w*h);for(let k=0;k<w*h;k++)out[k]=Math.sqrt(o[k])-Math.sqrt(n[k]);const g=G,t=g.createTexture();g.activeTexture(g.TEXTURE0+unit);g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.R32F,w,h,0,g.RED,g.FLOAT,out);for(const k of [g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,k,g.LINEAR);for(const k of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,k,g.CLAMP_TO_EDGE)},{unit,svg,w,h}),
  picture:(svg,w,h,quality=.9)=>p.evaluate(async({svg,w,h,quality})=>{const i=new Image();i.src="data:image/svg+xml;base64,"+btoa(unescape(encodeURIComponent(svg)));await i.decode();const c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(i,0,0,w,h);return c.toDataURL("image/webp",quality)},{svg,w,h,quality}).then(u=>Buffer.from(u.split(",")[1],"base64")),
  // rect: [x,y,w,h] from the top left, in pixels of the whole picture; frames: one uniform set each, side by side in one strip
  shoot:({key,glsl,samplers={},full,rect=[0,0,...full],frames=[{}],uniforms={},spp=64,exposure=1,quality=.9,soft=0})=>p.evaluate(async a=>{const g=G,[W,H]=a.full,[x,y,w,h]=a.rect;const q=prog(a.key,a.fs),s=prog("show",a.show);C.width=w;C.height=h;const out=document.createElement("canvas");out.width=w*a.frames.length;out.height=h;const o2=out.getContext("2d");
   const tex=g.createTexture();g.activeTexture(g.TEXTURE0+7);g.bindTexture(g.TEXTURE_2D,tex);g.texStorage2D(g.TEXTURE_2D,1,g.RGBA32F,w,h);const fb=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,tex,0);const vao=g.createVertexArray();g.bindVertexArray(vao);g.viewport(0,0,w,h);
   let busy=0;for(let f=0;f<a.frames.length;f++){g.bindFramebuffer(g.FRAMEBUFFER,fb);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.useProgram(q);for(const [k,u] of Object.entries(a.samplers))g.uniform1i(g.getUniformLocation(q,k),u);setU(q,{uFull:[W,H],uOff:[x,H-y-h],...a.uniforms,...a.frames[f]});g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);
    for(let i=0;i<a.spp;i++){g.uniform1i(g.getUniformLocation(q,"uFrame"),i);g.drawArrays(g.TRIANGLES,0,3);{const t=performance.now();g.readPixels(0,0,1,1,g.RGBA,g.FLOAT,new Float32Array(4));const took=performance.now()-t;busy+=took;if(busy>12){await new Promise(r=>setTimeout(r,busy*a.rest));busy=0}}}
    g.disable(g.BLEND);g.bindFramebuffer(g.FRAMEBUFFER,null);g.useProgram(s);g.uniform1i(g.getUniformLocation(s,"a"),7);setU(s,{uN:a.spp,uExp:a.exposure,uSoft:a.soft});g.drawArrays(g.TRIANGLES,0,3);o2.drawImage(C,w*f,0)}
   g.deleteTexture(tex);g.deleteFramebuffer(fb);const e=g.getError();if(e)console.log("gl error "+e);return out.toDataURL("image/webp",a.quality)},{key,fs:HEAD+glsl+TAIL,show:SHOW,samplers,full,rect,frames,uniforms,spp,exposure,quality,soft,rest:+(process.env.REST||1.5)}).then(u=>Buffer.from(u.split(",")[1],"base64"))}}
module.exports={open};
