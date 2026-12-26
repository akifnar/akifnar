// The page: one sentence and one scene, changing together. Put together from the pictures top.js and rows.js have drawn; nothing is rendered here.
const {svg,n}=require("./kit"),fs=require("fs"),path=require("path");
const CACHE=process.env.CACHE||path.join(__dirname,".cache"),ROWS=path.join(__dirname,"../rows"),OUT=path.join(__dirname,"../stage");fs.mkdirSync(OUT,{recursive:true});
// S: seconds for each project, M of them moving on to the next
const S=4.5,M=1.05,N=4,D=S*N,at=t=>n(((t%D)+D)%D/D*100)+"%";
const ORDER=[["clay","safetyaction"],["blocks","campfire"],["print","bilkent"],["tiles","okey"]];
const SIZE={wide:{w:1280,top:236,row:112,lines:2,h:290,rx:26},narrow:{w:640,top:288,row:92,lines:3,h:370,rx:24}};
const says="I make a board for safety at work, a film crew for Minecraft, a board for campus life and Okey for your browser.";
// How each project arrives, in what it is made of. Each gives the shape that is already new at q, from just after 0 to just before 1.
// solid: the same shape without overlaps, to cut out of the sentence that leaves.
const noise=(i,j)=>{const v=Math.sin(i*127.1+j*311.7)*43758.5453;return v-Math.floor(v)},I=Math.round,cl=v=>Math.max(0,Math.min(1,v)),io=t=>t<.5?2*t*t:1-(-2*t+2)**2/2;
const box=(x,y,w,h)=>`M${I(x)} ${I(y)}h${I(x+w)-I(x)}v${I(y+h)-I(y)}h${I(x)-I(x+w)}z`;
const arrive={
 // blocks are laid from the ground up
 campfire:(W,H,q)=>{const c=W/(W>900?22:11),R=Math.ceil(H/c);let d="";for(let j=0;j<R;j++)for(let i=0;i*c<W-1;i++)if((1-(j+1)/R)*.72+noise(i,j)*.26<q)d+=box(i*c,j*c,c,c);return d},
 // printed dots grow until they meet
 bilkent:(W,H,q,solid)=>{const s=W>900?80:64;let d="";for(let j=0;j*s/2<H+s;j++)for(let i=0;i*s<W+s;i++){const x=I(i*s+(j%2)*s/2),y=I(j*s/2),r=s*.52*cl(q*1.75-(x/W*.6+y/H*.15));if(r<2)continue;const t=s*.3535;if(r<=t||!solid)d+=`M${I(x-r)} ${y}a${I(r)} ${I(r)} 0 1 0 ${2*I(r)} 0a${I(r)} ${I(r)} 0 1 0 ${-2*I(r)} 0`;else d+=`M${x-s/2} ${y}l${s/2} ${-s/2} ${s/2} ${s/2} ${-s/2} ${s/2}z`}return d},
 // tiles turn over, one after another
 okey:(W,H,q)=>{const K=W>900?14:7,w=W/K,h=H/(W>900?4:5);let d="";for(let j=0;j*h<H-1;j++)for(let i=0;i<K;i++){const t=io(cl(q*1.9-(i/K*.75+j*.05)));if(t>.02)d+=box((i+.5-t/2)*w,j*h,t*w,h)}return d},
 // the floor is mopped: along, back, and along again
 safetyaction:(W,H,q)=>{const K=W>900?3:4,h=H/K;let d="";for(let k=0;k<K;k++){const t=io(cl(q*K-k));if(t<=0)continue;const y0=I(k*h),y1=I((k+1)*h),r=(y1-y0)/2,x=I(t*(W+r)),e=k%2;d+=e?`M${W} ${y0}H${W-x+I(r)}a${r} ${r} 0 0 0 0 ${y1-y0}H${W}z`:`M0 ${y0}H${x-I(r)}a${r} ${r} 0 0 1 0 ${y1-y0}H0z`}return d}};
const FRAMES={campfire:20,bilkent:18,okey:26,safetyaction:28};
const shift=(d,X)=>d.replace(/M(-?\d+) /g,(_,x)=>`M${+x+X} `).replace(/H(-?\d+)/g,(_,x)=>`H${+x+X}`);
// One path holds every moment side by side and is stepped past the picture: nothing, the frames, then everything.
function cut(id,k,W,H,start,end){const F=FRAMES[k],P=W+200;let d="",o="";for(let f=1;f<F;f++){const q=f/F;d+=shift(arrive[k](W,H,q),f*P);o+=shift(`M0 0H${W}V${H}H0z`+arrive[k](W,H,q,true),(f)*P)}d+=box(F*P,0,W,H);
 const T=f=>start-M+M*f/F;
 return {in:`<clipPath id="i${id}"><path class="i${id}" d="${d}"/></clipPath>`,out:`<clipPath id="o${id}"><path class="o${id}" clip-rule="evenodd" d="${box(0,0,W,H)+o}"/></clipPath>`,P,F,T}}
// where a stepped path stands through the round: [time, frame] pairs
const steps=(name,P,list)=>{const a=list.map(([t,f])=>[((t%D)+D)%D,f]).sort((x,y)=>x[0]-y[0]);const first=a[a.length-1][1];return `.${name}{animation:${name} ${D}s step-end infinite both}@keyframes ${name}{${a[0][0]>.001?`0%{transform:translateX(${-first*P}px)}`:""}${a.map(([t,f])=>`${n(t/D*100)}%{transform:translateX(${-f*P}px)}`).join("")}}`};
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
for(const m of ["light","dark"])for(const v of ["wide","narrow"]){const z=SIZE[v],H=z.top+z.h;let css="",defs=`<clipPath id="p"><rect width="${z.w}" height="${z.h}" rx="${z.rx}"/></clipPath>`,heads="",scenes="";
 const cuts=ORDER.map(([,k],i)=>cut(i,k,z.w,H,i?i*S:D));
 cuts.forEach((c,i)=>{const next=cuts[(i+1)%N],leave=(i+1)*S,F=c.F,G=next.F;defs+=c.in+c.out;
  // in: comes over M seconds, stays until the next has covered it. The path of the first project rests on "everything".
  css+=steps(`i${i}`,c.P,[...Array.from({length:F},(_,f)=>[c.T(f),f]),[i?i*S:0,F],[i<N-1?leave+.02:0,0]]);
  // out: what the arriving project has not reached yet; the arriving one is i, the leaving one before it
  css+=steps(`o${i}`,c.P,[...Array.from({length:F},(_,f)=>[c.T(f),f]),[(i?i*S:D)+.06,0]])});
 // without motion only the first project shows
 ORDER.forEach(([l,k],i)=>{const s=scene(k,m,v),x=(i+1)%N;css+=s.css;
  heads+=`<g clip-path="url(#i${i})"${i?' class="later"':""}><g clip-path="url(#o${x})"><image width="${z.w}" height="${z.top}" href="data:image/webp;base64,${fs.readFileSync(path.join(CACHE,`${l}-${m}-${v}.webp`)).toString("base64")}"/></g></g>`;
  const g=`<g transform="translate(0 ${z.top})"><g clip-path="url(#p)">${s.body}</g></g>`;
  scenes+=i===0?g:i===N-1?`<g clip-path="url(#i${i})" class="later"><g clip-path="url(#o0)">${g}</g></g>`:`<g clip-path="url(#i${i})" class="later">${g}</g>`});
 const still=`@media (prefers-reduced-motion:reduce){.later{display:none}.i0{transform:translateX(${-cuts[0].F*cuts[0].P}px)}}`;
 const file=path.join(OUT,`stage-${m}${v==="wide"?"":"-narrow"}.svg`),out=svg(z.w,H+8,says,`<style>@media (prefers-reduced-motion:no-preference){${css}}${still}</style><defs>${defs}</defs>${scenes}${heads}`);fs.writeFileSync(file,out);console.log(path.basename(file),Math.round(out.length/1024)+"K")}
