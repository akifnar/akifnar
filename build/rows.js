// The four rows. node rows.js [name ...]; SPP is how much light is gathered per pixel, higher is cleaner and slower.
const {T,W,n,M,B,svg,save}=require("./kit"),{open}=require("./render"),fs=require("fs");
const mc=require("./minecraft"),lift=require("./lift"),okey=require("./okey"),riso=require("./riso"),label=require("./label"),path=require("path");
const SPP=+(process.env.SPP||200),lin=h=>[1,3,5].map(i=>(parseInt(h.slice(i,i+2),16)/255)**2.2),unit=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)};
const SIZE={wide:[1280,290,1.5,26],narrow:[640,370,2,24]};
const ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;
// where a point of the scene lands, in the row's own units
const land=(cam,[w,h],p)=>{const s=(a,b)=>a.map((v,i)=>v-b[i]),d=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],x=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];const f=unit(s(cam.uAt,cam.uEye)),r=unit(x(f,[0,1,0])),u=x(r,f),q=s(p,cam.uEye),k=2*Math.tan(cam.uFov/2)*d(q,f);return [((d(q,r)/k-cam.uShift[0])*h)+w/2,h/2-(d(q,u)/k-cam.uShift[1])*h]};
const box=(cam,size,lo,hi)=>{const P=[];for(const x of [lo[0],hi[0]])for(const y of [lo[1],hi[1]])for(const z of [lo[2],hi[2]])P.push(land(cam,size,[x,y,z]));const X=P.map(p=>p[0]),Y=P.map(p=>p[1]);const g=v=>Math.round(v/4)*4;const x0=Math.max(0,g(Math.min(...X))),y0=Math.max(0,g(Math.min(...Y))),x1=Math.min(size[0],g(Math.max(...X))),y1=Math.min(size[1],g(Math.max(...Y)));return [x0,y0,x1-x0,y1-y0]};
const F=(k,f)=>Array.from({length:k},(_,i)=>f(i,k));
const TURN=16,A={yaw:-.12,pitch:.02},Z={yaw:.74,pitch:-.34};
const scenes={
 campfire:{key:"mc",glsl:mc.glsl,samplers:mc.samplers,setup:async r=>{await r.texture(0,"",mc.world());await r.texture(1,"",mc.blocks());await r.texture(2,"",mc.skins())},exposure:.85,spp:1,
  cam:{wide:{uEye:[0,.75,13],uAt:[0,.75,0],uFov:.244,uShift:[0,.19]},narrow:{uEye:[2.75,.75,13],uAt:[2.75,.75,0],uFov:.325,uShift:[0,.29]}},
  still:mc.pose(A),
  light:{uSun:unit([.55,.62,.6]),uSunC:[9.5,8.2,6.2],uZen:[.10,.30,.92],uHor:[.42,.70,1.12],uFire:[2.4,1.0,.3]},
  dark:{uSun:unit([.75,.3,.42]),uSunC:[7.5,3.1,1.05],uZen:[.05,.06,.26],uHor:[.62,.24,.28],uFire:[4.2,1.7,.45]},
  extra:v=>({uDisc:v==="wide"?[1.66,.53,.085,.006]:[.6,.56,.075,.006]}),
  // the head turns to the sun, stays, and comes back; the fire never rests
  moves:[{name:"h",lo:[2.05,1.25,.7],hi:[3.35,2.12,1.7],frames:F(TURN,(i,k)=>{const t=ease(i/(k-1));return mc.pose({yaw:A.yaw+(Z.yaw-A.yaw)*t,pitch:A.pitch+(Z.pitch-A.pitch)*t})}),
    css:w=>{const D=9,step=.045/D*100,go=12,back=62;let k="0%{transform:none}";for(let i=1;i<TURN;i++)k+=`${n(go+i*step)}%{transform:translateX(${-i*w}px)}`;for(let i=TURN-2;i>=0;i--)k+=`${n(back+(TURN-1-i)*step)}%{transform:translateX(${-i*w}px)}`;return `.h{animation:h ${D}s step-end infinite}@keyframes h{${k}}`}},
   {name:"f",lo:[4.35,.4,.95],hi:[5.15,1.42,1.65],frames:F(8,i=>mc.pose({...A,flame:i})),css:w=>`.f{animation:f .96s steps(8) infinite}@keyframes f{to{transform:translateX(${-8*w}px)}}`}]},
 safetyaction:{key:"lift",glsl:lift.glsl,samplers:{},setup:async()=>{},exposure:.9,spp:.8,
  cam:{wide:{uEye:[0,2.5,14],uAt:[0,1.06,.6],uFov:.2,uShift:[0,0]},narrow:{uEye:[2.35,2.5,14],uAt:[2.35,1.80,.6],uFov:.315,uShift:[0,0]}},
  still:{uT:0},
  light:{uKey:[-.6,.95,.8],uKeyR:.16,uKeyC:[4.4,4.0,3.5],uSky:[.55,.64,.8],uLow:[.38,.42,.5],uWall:lin("#9fc2f6"),uWall2:lin("#9fc2f6")},
  dark:{uKey:[-.6,.95,.8],uKeyR:.2,uKeyC:[1.9,1.75,1.7],uSky:[.17,.2,.29],uLow:[.10,.12,.17],uWall:lin("#4d5c7c"),uWall2:lin("#4d5c7c")},
  extra:()=>({}),
  moves:[{name:"m",lo:[2.05,0,.9],hi:[3.75,1.5,1.9],frames:F(20,(i,k)=>({uT:i/k})),css:w=>`.m{animation:m 2.6s steps(20) infinite}@keyframes m{to{transform:translateX(${-20*w}px)}}`},
   {name:"w",lo:[.2,.9,1.2],hi:[.85,1.3,1.75],frames:F(20,(i,k)=>({uT:i/k})),css:w=>`.w{animation:w 2.6s steps(20) infinite}@keyframes w{to{transform:translateX(${-20*w}px)}}`}]},
 okey:{key:"okey",glsl:okey.glsl,samplers:okey.samplers,setup:r=>r.svgTexture(3,okey.faces(T),...okey.size),exposure:.85,spp:1,
  cam:{wide:{uEye:[-2.75,4.2,13],uAt:[-2.75,1.08,0],uFov:.212,uShift:[0,0]},narrow:{uEye:[0,6.6,12.4],uAt:[0,2.02,0],uFov:.342,uShift:[0,0]}},
  still:{uT:0},
  light:{uKey:[-1,.95,.35],uKeyR:.1,uKeyC:[6.2,5.3,4.1],uSky:[.26,.3,.36],uLow:[.12,.14,.15],uFelt:lin("#1a7a52"),uWood:lin("#9a5628")},
  dark:{uKey:[-1,.95,.35],uKeyR:.1,uKeyC:[3.1,2.25,1.4],uSky:[.08,.10,.14],uLow:[.03,.04,.05],uFelt:lin("#1a7a52"),uWood:lin("#9a5628")},
  extra:()=>({uLens:.1,uFocus:13.1}),
  // the last tile is lifted, thought about, and put back
  moves:[{name:"t",lo:[2.05,.2,-.1],hi:[3.12,1.62,.75],frames:F(14,(i,k)=>({uT:.36*ease(i/(k-1))})),css:w=>{const D=8,s=.045/D*100;let k="0%{transform:none}";for(let i=1;i<14;i++)k+=`${n(30+i*s)}%{transform:translateX(${-i*w}px)}`;for(let i=12;i>=0;i--)k+=`${n(58+(13-i)*s*.8)}%{transform:translateX(${-i*w}px)}`;return `.t{animation:t ${D}s step-end infinite}@keyframes t{${k}}`}}]},
};
// a report being typed: letters come one after another, the caret keeps up, then it starts again
function report(m,x,y){const c=m==="light"?{bg:"#ffffff",ink:"#18202b",soft:"#616b7b",blue:"#2267d3",line:"#dbe2ee"}:{bg:"#1d2738",ink:"#eef3fb",soft:"#a3b1c8",blue:"#8fbcff",line:"#33415a"};
 const lines=["Wet floor","by the lift"],fs=25,D=10;let b="",css="",i=0;const at=k=>n(8+k*1.55),stops=[];
 lines.forEach((l,r)=>{for(let k=0;k<l.length;k++){const w0=k?W(l.slice(0,k).trimEnd(),fs,B,-.02)+(l[k-1]===" "?fs*.27:.5):0,px=x+20+w0,py=y+66+r*31;if(l[k]!==" "){b+=`<g class="c k${i}">${T(l[k],px,py,fs,c.ink,{track:0})}</g>`;css+=`.k${i}{animation-name:k${i}}@keyframes k${i}{0%{opacity:0}${at(i)}%,96%{opacity:1}97%,to{opacity:0}}`}i++;stops.push([at(i-1),px+W(l[k]===" "?"n":l[k],fs,B,0)+3-(x+20),r*31])}});
 const end=stops[stops.length-1];
 css=`.c{animation:${D}s step-end infinite}`+css+`.q{animation:q ${D}s step-end infinite}@keyframes q{0%{transform:none}${stops.map(([p,a,d])=>`${p}%{transform:translate(${n(a)}px,${d}px)}`).join("")}97%{transform:none}}.z{animation:z 1s step-end infinite}@keyframes z{50%{opacity:0}}`;
 return {css,body:`<g><rect x="${x}" y="${y}" width="176" height="116" rx="14" fill="${c.bg}" stroke="${c.line}" stroke-width="1.500"/>${T("New report",x+20,y+31,14,c.soft,{font:M,track:0})}${b}<g class="q" style="transform:translate(${n(end[1])}px,${end[2]}px)"><rect class="z" x="${x+18}" y="${y+46}" width="2.500" height="25" rx="1" fill="${c.blue}"/></g></g>`}}
const words={safetyaction:["SafetyAction",["Where a workplace reports","problems and sees them fixed."],{light:["#12264a","#2c4470"],dark:["#ffffff","#cfdbf2"]}],campfire:["Campfire Director",["Your AI films Minecraft."],{light:["#0b2340","#17395f"],dark:["#ffffff","#f3d9df"]}],bilkent:["Bilkent Activities",["What\u2019s on around campus."],{light:["#1c2f8f","#3c4fa8"],dark:["#fff0d2","#cfc4dc"]}],okey:["Okey",["The Turkish tile game,","with ens159."],{light:["#ffffff","#d9f1e4"],dark:["#ffffff","#b9d6c6"]}]};
// node rows.js words: only writes the names and lines again, into the pictures already drawn
if(process.argv[2]==="words"){const dir=process.env.OUT||path.join(process.cwd(),"rows");for(const k in words)for(const m of ["light","dark"])for(const v of ["wide","narrow"]){const f=path.join(dir,`${k}-${m}${v==="wide"?"":"-narrow"}.svg`),s=fs.readFileSync(f,"utf8"),[name,says,ink]=words[k];
 let cut=s.indexOf('<g class="say">');if(cut<0){cut=s.lastIndexOf("</g></svg>");for(let i=0;i<=says.length;i++)cut=s.lastIndexOf("<path",cut-1)}
 fs.writeFileSync(f,s.slice(0,cut)+label(k,v,name,says,...ink[m])+"</g></svg>\n")}process.exit()}
(async()=>{const want=process.argv.slice(2).length?process.argv.slice(2):Object.keys(words);const r=await open();try{for(const k of want){const s=scenes[k];if(s)await s.setup(r);
 for(const m of ["light","dark"])for(const v of ["wide","narrow"]){const size=SIZE[v],[w,h,d,rx]=size,H=h+16;let pics="",css="",over="";
  const img=(b,x,y,iw,ih,cls="")=>`<image${cls} x="${x}" y="${y}" width="${iw}" height="${ih}" preserveAspectRatio="none" href="data:image/webp;base64,${b.toString("base64")}"/>`;
  if(k==="bilkent")pics=img(await r.picture(riso.poster(m,w,h,v==="wide"?520:12,v==="wide"?0:h-290*.82+2,v==="wide"?1:.82),w*d,h*d,.86),0,0,w,h);
  else{const cam=s.cam[v],base={key:s.key,glsl:s.glsl,samplers:s.samplers,full:[w*d,h*d],exposure:s.exposure,uniforms:{uLens:0,uFocus:1,...cam,...s[m],...s.extra(v)}},spp=Math.max(8,Math.round(SPP*s.spp));
   pics=img(await r.shoot({...base,uniforms:{...base.uniforms,...s.still},spp,quality:.88}),0,0,w,h);
   // each window is a little smaller than its frames, so the next frame never shows at the edge
   for(const q of s.moves){const [x,y,bw,bh]=box(cam,size,q.lo,q.hi);const strip=await r.shoot({...base,rect:[x*d,y*d,bw*d,bh*d],frames:q.frames,spp,quality:.84});
    pics+=`<svg x="${x+2}" y="${y+2}" width="${bw-4}" height="${bh-4}" viewBox="2 2 ${bw-4} ${bh-4}">${img(strip,0,0,bw*q.frames.length,bh,` class="${q.name}"`)}</svg>`;css+=q.css(bw)}}
  if(k==="safetyaction"){const c=report(m,v==="wide"?452:440,v==="wide"?40:20);over+=c.body;css+=c.css}
  const [name,says,ink]=words[k],text=label(k,v,name,says,...ink[m]);
  save(`${k}-${m}${v==="wide"?"":"-narrow"}.svg`,svg(w,H,`${name}. ${says.join(" ")}`,`${css?`<style>@media (prefers-reduced-motion:no-preference){${css}}</style>`:""}<clipPath id="p"><rect width="${w}" height="${h}" rx="${rx}"/></clipPath><g clip-path="url(#p)">${pics}${over}${text}</g>`));}}
 }catch(e){console.log(String(e.stack||e).slice(0,1500));process.exitCode=1}await r.close()})();
