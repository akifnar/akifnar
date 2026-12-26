// The page: a sentence, and the four things it's about. Each stands in a scene of its own: day in light, night in dark.
const {T,n,C,M,svg,save,B}=require("./kit");
const E="cubic-bezier(.65,0,.2,1)";
const still=css=>`@media (prefers-reduced-motion:no-preference){${css}}`;
const says=["a board for safety at work.","a film crew for Minecraft.","a board for campus life.","Okey for your browser."];
// The words roll up one line at a time, and the first comes round again at the end, so nothing jumps. Each line rests far
// longer than it moves.
function opening(c,w,h,fs,y1,y2,row){const N=says.length,one=100/N,move=one*.2;
 const kf="@keyframes say{"+[...says,0].map((_,i)=>i===0?`0%,${n(one-move)}%{transform:none}`:i<N?`${n(i*one)}%,${n((i+1)*one-move)}%{transform:translateY(${n(-i*row)}px)}`:`100%{transform:translateY(${n(-i*row)}px)}`).join("")+"}";
 return svg(w,h,"I make "+says.join(" "),T("I make",2,y1,fs,c.soft,{track:-.036})+`<clipPath id="say"><rect y="${n(y2-fs*.86)}" width="${w}" height="${n(fs*1.16)}"/></clipPath><g clip-path="url(#say)"><g class="say">${[...says,says[0]].map((t,i)=>T(t,2,y2+i*row,fs,c.ink,{track:-.036})).join("")}</g></g>`,kf+still(`.say{animation:say ${N*5}s ${E} infinite}`))}
const scenes=require("./scenes");
const work=[["safetyaction","SafetyAction",["Where a workplace reports","problems and sees them fixed."]],
 ["campfire","Campfire Director",["Your AI films Minecraft."]],
 ["bilkent","Bilkent Activities",["What’s on around campus."]],
 ["okey","Okey",["The Turkish tile game,","with ens159."]]];
const at=(x,y,s,b)=>`<g transform="translate(${n(x)} ${n(y)}) scale(${s})">${b}</g>`;
const flicker=`<style>.f2{opacity:0}@media (prefers-reduced-motion:no-preference){.f1{animation:f 1.1s steps(1) infinite}.f2{animation:f 1.1s steps(1) -.55s infinite}@keyframes f{0%{opacity:1}50%,to{opacity:0}}}</style>`;
for(const m of ["light","dark"]){const c=C[m];
 save(`opening-${m}.svg`,opening(c,1280,226,72,68,162,104));
 save(`opening-${m}-narrow.svg`,opening(c,640,150,46,43,105,66));
 for(const [k,name,says] of work){const [set,back,front]=scenes[k],e=set[m],label=`${name}. ${says.join(" ")}`,two=says.length>1;
  const row=(W,H,G,s,x,rx,words)=>svg(W,H+16,label,(k==="campfire"?flicker:"")+`<clipPath id="p"><rect width="${W}" height="${H}" rx="${rx}"/></clipPath><g clip-path="url(#p)">${back(m,W,G,H)}${at(x,G,s,front(m))}${words}</g>`);
  save(`${k}-${m}.svg`,row(1280,290,246,1,596,26,T(name,48,two?112:130,46,e.ink,{track:-.032})+says.map((t,j)=>T(t,48,(two?158:176)+j*37,28,e.soft,{font:M,track:-.008})).join("")));
  save(`${k}-${m}-narrow.svg`,row(640,370,334,.86,40,24,T(name,34,60,40,e.ink,{track:-.03})+says.map((t,j)=>T(t,34,98+j*34,27,e.soft,{font:M,track:-.008})).join("")));}
}
