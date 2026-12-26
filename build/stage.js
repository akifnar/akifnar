// The page: one sentence and one scene, changing together. Put together from the pictures top.js and rows.js have drawn; nothing is rendered here.
const {svg,n}=require("./kit"),fs=require("fs"),path=require("path");
const CACHE=process.env.CACHE||path.join(__dirname,".cache"),ROWS=path.join(__dirname,"../rows"),OUT=path.join(__dirname,"../stage");fs.mkdirSync(OUT,{recursive:true});
// S: seconds for each project, M of them moving on to the next
const S=4.5,M=.85,N=4,D=S*N,EASE="cubic-bezier(.7,0,.2,1)",at=t=>n(((t%D)+D)%D/D*100)+"%";
const ORDER=[["clay","safetyaction"],["blocks","campfire"],["print","bilkent"],["tiles","okey"]];
const SIZE={wide:{w:1280,top:236,row:112,lines:2,h:290,rx:26},narrow:{w:640,top:288,row:92,lines:3,h:370,rx:24}};
const says="I make a board for safety at work, a film crew for Minecraft, a board for campus life and Okey for your browser.";
const rise=(name,step)=>`@keyframes ${name}{`+Array.from({length:N},(_,i)=>`${n(i*S/D*100)}%,${n(((i+1)*S-M)/D*100)}%{transform:translateY(${-i*step}px);animation-timing-function:${EASE}}`).join("")+`to{transform:translateY(${-N*step}px)}}`;
// a strip that plays forward at t0, rests on its last frame, and plays back at t1
const there=(name,w,frames,t0,t1,tick)=>{let k="0%{transform:none}";for(let i=1;i<frames;i++)k+=`${at(t0+i*tick)}{transform:translateX(${-i*w}px)}`;for(let i=frames-2;i>=0;i--)k+=`${at(t1+(frames-1-i)*tick)}{transform:translateX(${-i*w}px)}`;return `.${name}{animation:${name} ${D}s step-end infinite}@keyframes ${name}{${k}}`};
const loop=(name,w,frames,secs)=>`.${name}{animation:${name} ${secs}s steps(${frames}) infinite}@keyframes ${name}{to{transform:translateX(${-w*frames}px)}}`;
function scene(k,m,v){const s=fs.readFileSync(path.join(ROWS,`${k}-${m}${v==="wide"?"":"-narrow"}.svg`),"utf8");const body=s.slice(s.indexOf('<g clip-path="url(#p)">')+23,s.lastIndexOf("</g></svg>"));const width=(c,f)=>+s.match(new RegExp(`<image class="${c}"[^>]*? width="(\\d+)"`))[1]/f;let css="";
 if(k==="safetyaction"){css+=loop("m",width("m",20),20,2.6)+loop("w",width("w",20),20,2.6);const old=[...s.match(/@keyframes q\{(.*?)97%/)[1].matchAll(/%\{transform:(translate\([^)]*\))\}/g)].map(x=>x[1]);
  // typed as soon as its scene stands still, wiped while another one is showing
  const key=i=>.45+i*.125;let i=0;for(const c of new Set([...body.matchAll(/class="c k(\d+)"/g)].map(x=>+x[1])))css+=`.k${c}{animation:k${c} ${D}s step-end infinite}@keyframes k${c}{0%{opacity:0}${at(key(c))}{opacity:1}${at(S*2)}{opacity:0}}`;
  css+=`.q{animation:q ${D}s step-end infinite}@keyframes q{0%{transform:none}${old.map((t,i)=>`${at(key(i))}{transform:${t}}`).join("")}${at(S*2)}{transform:none}}.z{animation:z .9s step-end infinite}@keyframes z{50%{opacity:0}}`}
 if(k==="campfire")css+=there("h",width("h",16),16,S+.45,S+2.75,.045)+loop("f",width("f",8),8,.96);
 if(k==="okey")css+=there("t",width("t",14),14,3*S+.5,3*S+2.6,.045);
 return {body,css}}
for(const m of ["light","dark"])for(const v of ["wide","narrow"]){const z=SIZE[v],gap=24,step=z.h+gap;let css="",b="",defs="";
 ORDER.forEach(([k],i)=>defs+=`<image id="p${i}" width="${z.w}" height="${z.top}" href="data:image/webp;base64,${fs.readFileSync(path.join(CACHE,`${k}-${m}-${v}.webp`)).toString("base64")}"/>`);
 for(let l=0;l<z.lines;l++){const y=l*z.row,h=l===z.lines-1?z.top-y:z.row;b+=`<svg y="${y}" width="${z.w}" height="${h}" viewBox="0 0 ${z.w} ${h}"><g class="r" style="animation-delay:${n(l*.06)}s">${[0,1,2,3,0].map((i,k)=>`<svg y="${k*(z.row+16)}" width="${z.w}" height="${h}" viewBox="0 ${y} ${z.w} ${h}"><use href="#p${i}"/></svg>`).join("")}</g></svg>`}
 defs+=`<clipPath id="p"><rect width="${z.w}" height="${z.h}" rx="${z.rx}"/></clipPath>`;
 let scenes="";ORDER.forEach(([,k],i)=>{const s=scene(k,m,v);css+=s.css;const g=`<g transform="translate(0 ${i*step})"><g clip-path="url(#p)">${s.body}</g></g>`;
  // the first scene waits below the last one for the second half, so the round closes without a second copy
  scenes+=i?g:`<g class="again">${g}</g>`});
 b+=`<svg y="${z.top}" width="${z.w}" height="${z.h}" viewBox="0 0 ${z.w} ${z.h}"><g class="s" style="animation-delay:${n(z.lines*.06)}s">${scenes}</g></svg>`;
 css=`.r{animation:r ${D}s infinite both}${rise("r",z.row+16)}.s{animation:s ${D}s infinite both}${rise("s",step)}.again{animation:again ${D}s ${n(z.lines*.06)}s step-end infinite both}@keyframes again{0%{transform:none}50%{transform:translateY(${N*step}px)}}`+css;
 const file=path.join(OUT,`stage-${m}${v==="wide"?"":"-narrow"}.svg`),out=svg(z.w,z.top+z.h+8,says,`<style>@media (prefers-reduced-motion:no-preference){${css}}</style><defs>${defs}</defs>${b}`);fs.writeFileSync(file,out);console.log(path.basename(file),Math.round(out.length/1024)+"K")}
