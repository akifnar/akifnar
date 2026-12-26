// The opening sentence. It names one thing at a time and is made the way that thing's row is: clay, blocks, print, tiles.
// node top.js [clay blocks print tiles] draws those pictures into .cache; the page's files are then put together from all four.
// node top.js join only puts them together again, for a change of timing.
const {T,W,n,M,B,svg,save}=require("./kit"),{open}=require("./render"),mc=require("./minecraft"),riso=require("./riso"),fs=require("fs"),path=require("path");
const SPP=+(process.env.SPP||48),CACHE=process.env.CACHE||path.join(__dirname,".cache");fs.mkdirSync(CACHE,{recursive:true});
const lin=h=>[1,3,5].map(i=>(parseInt(h.slice(i,i+2),16)/255)**2.2),unit=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)};
// Each project speaks in its own typeface. FONTS holds the files the products use themselves: Bricolage Grotesque (Bilkent Activities) and Nunito (Okey).
// SafetyAction's site uses the system's face; Inter is its nearest open relative. All three are SIL OFL. Minecraft's letters are built from blocks below.
const FONTS=process.env.FONTS||path.join(__dirname,"fonts"),FACE={clay:[path.join(FONTS,"Inter-800.ttf")+"@800",-.03],print:[path.join(FONTS,"BricolageGrotesque-800.ttf")+"@800",-.012],tiles:[path.join(FONTS,"nunito-latin.woff2")+"@900",0]};
const says={clay:["a board for","safety at work."],blocks:["a film crew","for Minecraft."],print:["a board for","campus life."],tiles:["Okey for","your browser."]};
const ORDER=["clay","blocks","print","tiles"];
// wide: two lines; narrow: three
const SIZE={wide:{w:1280,h:236,d:1.5,row:112,fs:76},narrow:{w:640,h:288,d:2,row:92,fs:74}};
const lines=(k,v)=>v==="wide"?["I make",says[k].join(" ")]:["I make",...says[k]];
// a camera that keeps the front of the letters where they are drawn and shows their tops
const camera=(s,per,up,side=0)=>{const H=s.h/per,D=H*7;return {uEye:[s.w/2/per+side*H,H/2+up*H,D],uAt:[s.w/2/per+side*H,H/2+up*H,0],uFov:2*Math.atan(.5/7),uShift:[-side,-up],uLens:0,uFocus:1,uClear:1}};
const page=(s,b)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${s.w}" height="${s.h}" viewBox="0 0 ${s.w} ${s.h}">${b}</svg>`;
const base=(s,i)=>s.row*i+s.fs*1.02;
const plain=(k,v,ink)=>{const s=SIZE[v];return lines(k,v).map((t,i)=>T(t,8,base(s,i),s.fs,ink(i),{font:FACE[k][0],track:FACE[k][1]})).join("")};
const glyph={a:"..... ..... .###. ....# .#### #...# .####",b:"#.... #.... ####. #...# #...# #...# ####.",c:"..... ..... .#### #.... #.... #.... .####",e:"..... ..... .###. #...# ##### #.... .####",f:"..## .#.. #### .#.. .#.. .#.. .#..",i:"# . # # # # #",k:"#... #... #..# #.#. ##.. #.#. #..#",l:"# # # # # # #",m:"..... ..... ##.#. #.#.# #.#.# #.#.# #.#.#",n:"..... ..... ####. #...# #...# #...# #...#",o:"..... ..... .###. #...# #...# #...# .###.",r:".... .... #.## ##.. #... #... #...",t:".#. .#. ### .#. .#. .#. .##",w:"..... ..... #...# #...# #.#.# #.#.# .#.#.",I:"### .#. .#. .#. .#. .#. ###",M:"#...# ##.## #.#.# #...# #...# #...# #...#",".":". . . . . . #"};
const make={
 async clay(r,m,v){const s=SIZE[v],per=100,q=4;const L=m==="light"?["#8fa6cf","#2f6bdd","#ffc629"]:["#93a9d4","#4d86f0","#ffc629"];
  const last=lines("clay",v).length-1;const body=ink=>plain("clay",v,ink);
  await r.fieldTexture(1,page(s,body(()=>"#000")),s.w*q/2,s.h*q/2);
  // colours reach past the letters, so their round edges have them too
  const end=lines("clay",v)[last],dot=8+W(end.slice(0,-1),s.fs,...FACE.clay)+3;
  await r.svgTexture(2,page(s,lines("clay",v).map((t,i)=>`<rect x="0" y="${s.row*i-6}" width="${s.w}" height="${s.row+8}" fill="${L[i?1:0]}"/>`).join("")+`<rect x="${dot}" y="${s.row*last}" width="60" height="${s.row}" fill="${L[2]}"/>`),s.w,s.h);
  return r.shoot({key:"clay"+v,glsl:require("./sdf")({bounces:4,scene:`uniform sampler2D uField,uInk;const vec2 Z=vec2(${s.w}.,${s.h}.)/100.;
float flatd(vec2 p){vec2 u=vec2(p.x,Z.y-p.y)/Z;return texture(uField,clamp(u,0.,1.)).r/${q/2}./100.+length(max(max(-p,p-Z),0.));}
void scene(vec3 p){float a=flatd(p.xy);vec2 w=vec2(a+.045,abs(p.z+.13)-.13+.045);add((min(max(w.x,w.y),0.)+length(max(w,0.))-.045)*.85,1);}
void shade(vec3 p,int m,inout Hit h){h.col=lin(texture(uInk,vec2(p.x,Z.y-p.y)/Z).rgb);h.spec=.04;h.rough=.5;vec3 q=p*13.;float a=vn(q);h.n=normalize(h.n+.22*(vec3(vn(q+vec3(.35,0,0)),vn(q+vec3(0,.35,0)),vn(q+vec3(0,0,.35)))-a));}
`}),samplers:{uField:1,uInk:2},full:[s.w*s.d,s.h*s.d],spp:SPP,exposure:.95,soft:.05,quality:.9,uniforms:{...camera(s,per,.9,.25),uKey:[-.5,1,.9],uKeyR:.16,uKeyC:[4.6,4.2,3.7],uSky:[.7,.78,.95],uLow:[.35,.38,.46]}})},
 async blocks(r,m,v){const s=SIZE[v],ls=lines("blocks",v),px=v==="wide"?8:7.5;const D=[Math.ceil(s.w/px),Math.ceil(s.h/px),4],d=Buffer.alloc(D[0]*D[1]*D[2]);
  ls.forEach((t,i)=>{let x=1;const y0=Math.round((s.h-base(s,i))/px);for(const ch of t){if(ch===" "){x+=4;continue}const g=glyph[ch].split(" ");g.forEach((row,j)=>[...row].forEach((c,k)=>{if(c!=="#")return;const open=j===0||g[j-1][k]!=="#";for(let z=1;z<3;z++)d[(z*D[1]+y0+6-j)*D[0]+x+k]=i===0?(open?1:3):open?1:2}));x+=g[0].length+1}});
  await r.texture(0,"",{w:D[0],h:D[1],d:D[2],data:d.toString("base64")});await r.texture(1,"",mc.blocks());await r.texture(2,"",mc.skins());
  const away=mc.pose({});away.vC=away.vC.map((c,i)=>i%3===1?-900:c);
  return r.shoot({key:"blocks"+v,glsl:mc.shader([0,0,-3],D),samplers:mc.samplers,full:[s.w*s.d,s.h*s.d],spp:SPP,exposure:m==="light"?.5:.8,quality:.9,uniforms:{...camera(s,px,.75,-.22),uSun:unit([.5,.75,.8]),uSunC:m==="light"?[8.5,7.4,5.8]:[9.5,7.4,5.2],uZen:[.45,.62,1],uHor:[.6,.72,.9],uFire:[0,0,0],uDisc:[9,9,0,0],...away}})},
 async print(r,m,v){const s=SIZE[v],c=riso.inks[m],ls=lines("print",v);const text=(i,col,dx,dy)=>T(ls[i],8+dx,base(s,i)+dy,s.fs,col,{font:FACE.print[0],track:FACE.print[1]});let b="";
  let dots="";const st=6.4;for(let j=0;j*st*.5<s.h;j++)for(let i=0;i*st<s.w;i++){const x=i*st+(j%2)*st/2,y=j*st*.5,q=((y-20+s.row)%s.row)/s.fs;const rr=st*.62*Math.sqrt(Math.max(0,Math.min(1,(q-.46)*1.25)));if(rr>.4)dots+=`M${n(x-rr)} ${n(y)}a${n(rr)} ${n(rr)} 0 1 0 ${n(2*rr)} 0a${n(rr)} ${n(rr)} 0 1 0 ${n(-2*rr)} 0`}
  ls.forEach((t,i)=>{const [a,z]=m==="light"?(i===0?[c.pink,c.blue]:[c.yellow,c.pink]):(i===0?[c.blue,c.ink]:[c.pink,c.yellow]);b+=text(i,a,5,4)+`<g style="mix-blend-mode:${c.blend}">${text(i,z,0,0)}</g>`});
  b+=`<mask id="k" maskUnits="userSpaceOnUse" x="0" y="0" width="${s.w}" height="${s.h}">${ls.map((t,i)=>i?text(i,"#fff",0,0):"").join("")}</mask><g mask="url(#k)" style="mix-blend-mode:${c.blend}"><path d="${dots}" fill="${m==="light"?c.blue:c.pink}"/></g>`;
  // worn ink: specks where the paper shows
  b=`<filter id="g" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="7" result="t"/><feColorMatrix in="t" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -9 6.500" result="k"/><feComposite in="SourceGraphic" in2="k" operator="in"/></filter><g filter="url(#g)"><g style="isolation:isolate">${b}</g></g>`;
  return r.picture(page(s,b),s.w*s.d,s.h*s.d,.9)},
 async tiles(r,m,v){const s=SIZE[v],per=100,ls=lines("tiles",v),K=["#d3302b","#1f63c6","#1d2026","#c27200"];const w=v==="wide"?52:43,h=v==="wide"?76:66,gap=3;const tiles=[];let ink="",word=2;
  ls.forEach((t,i)=>{let x=8;for(const ch of t){if(ch===" "){x+=w*.42;word++;continue}const cy=s.row*i+s.row*.5,col=K[word%4];tiles.push([(x+w/2)/per,(s.h-cy)/per,(Math.sin(tiles.length*12.9)*.5)*.05]);if(ch===".")ink+=`<path transform="translate(${n(x+w/2)} ${n(cy-w*.3)}) scale(${n(w/44)})" d="M0 28c-9-9-17-14-17-22a9.500 9.500 0 0 1 17-5.500a9.500 9.500 0 0 1 17 5.500c0 8-8 13-17 22z" fill="${K[0]}"/>`;else ink+=T(ch,x+w/2,cy+w*.33,w*1.02,col,{a:"m",font:FACE.tiles[0],track:0});x+=w+gap}word++});
  await r.svgTexture(3,page(s,ink),s.w*2,s.h*2);const N=tiles.length;
  return r.shoot({key:"tiles"+v,glsl:require("./sdf")({bounces:4,scene:`uniform sampler2D uFace;uniform vec3 vT[${N}];const vec2 Z=vec2(${s.w}.,${s.h}.)/100.;
void scene(vec3 p){for(int i=0;i<${N};i++){vec3 t=p-vec3(vT[i].xy,-.1);if(abs(t.x)>.6||abs(t.y)>.7){add(max(abs(t.x)-.4,abs(t.y)-.5),1);continue;}add(rbox(rz(t,vT[i].z),vec3(${w/200},${h/200},.1),.045),1);}}
void shade(vec3 p,int m,inout Hit h){vec3 c=rgb(0xF8EED8);h.spec=.045;h.rough=.2;if(p.z>-.03){vec4 k=texture(uFace,vec2(p.x,Z.y-p.y)/Z);c=mix(c,lin(k.rgb/max(k.a,.001)),k.a);}h.col=c;}
`}),samplers:{uFace:3},full:[s.w*s.d,s.h*s.d],spp:SPP,exposure:.92,soft:.03,quality:.9,uniforms:{...camera(s,per,.9,.25),vT:tiles.flat(),uKey:[-.5,1,.9],uKeyR:.12,uKeyC:[4.4,3.9,3.3],uSky:[.6,.66,.78],uLow:[.3,.3,.34]}})},
};
// every line sits in a window of its own; the pictures roll through it, the lower lines a moment later
function roll(m,v){const s=SIZE[v],N=4,ls=v==="wide"?2:3,D=12,go=.6;const pics=ORDER.map((k,i)=>`<image id="p${i}" width="${s.w}" height="${s.h}" href="data:image/webp;base64,${fs.readFileSync(path.join(CACHE,`${k}-${m}-${v}.webp`)).toString("base64")}"/>`).join("");
 const H=s.row,kf="@keyframes r{"+[0,1,2,3,4].map(i=>i<N?`${n(i*25)}%,${n((i+1)*25-go/D*100)}%{transform:translateY(${-i*H}px);animation-timing-function:cubic-bezier(.7,0,.2,1)}`:`100%{transform:translateY(${-N*H}px)}`).join("")+"}";let b="";
 for(let l=0;l<ls;l++){const y=l*H,h=l===ls-1?s.h-y:H;b+=`<svg y="${y}" width="${s.w}" height="${h}" viewBox="0 0 ${s.w} ${h}"><g class="r" style="animation-delay:${n(l*.07)}s">${[0,1,2,3,0].map((i,k)=>`<svg y="${k*H}" width="${s.w}" height="${H}" viewBox="0 ${y} ${s.w} ${H}"><use href="#p${i}"/></svg>`).join("")}</g></svg>`}
 save(`top-${m}${v==="wide"?"":"-narrow"}.svg`,svg(s.w,s.h,"I make "+ORDER.map(k=>says[k].join(" ")).join(" "),`<style>@media (prefers-reduced-motion:no-preference){.r{animation:r ${D}s infinite both}${kf}}</style><defs>${pics}</defs>${b}`))}
(async()=>{const want=(process.argv.slice(2).length?process.argv.slice(2):ORDER).filter(k=>make[k]);if(want.length){const r=await open();try{for(const k of want)for(const v of ["wide","narrow"])for(const m of ["light","dark"])fs.writeFileSync(path.join(CACHE,`${k}-${m}-${v}.webp`),await make[k](r,m,v))}catch(e){console.log(String(e.stack||e).slice(0,1500));process.exitCode=1}await r.close()}
 if(ORDER.every(k=>fs.existsSync(path.join(CACHE,`${k}-dark-narrow.webp`))))for(const m of ["light","dark"])for(const v of ["wide","narrow"])roll(m,v)})();
