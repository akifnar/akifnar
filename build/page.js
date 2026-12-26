// The page: a sentence, and the four things it's about. Words only.
const {T,n,C,M,svg,save,B}=require("./kit");
const E="cubic-bezier(.65,0,.2,1)";
const still=css=>`@media (prefers-reduced-motion:no-preference){${css}}`;
const says=["a board for safety at work.","a film crew for Minecraft.","a board for campus life.","Okey for your browser."];
// The words roll up one line at a time, and the first comes round again at the end, so nothing jumps. Each line rests far
// longer than it moves.
function opening(c,w,h,fs,y1,y2,row){const N=says.length,one=100/N,move=one*.2;
 const kf="@keyframes say{"+[...says,0].map((_,i)=>i===0?`0%,${n(one-move)}%{transform:none}`:i<N?`${n(i*one)}%,${n((i+1)*one-move)}%{transform:translateY(${n(-i*row)}px)}`:`100%{transform:translateY(${n(-i*row)}px)}`).join("")+"}";
 return svg(w,h,"I make "+says.join(" "),T("I make",2,y1,fs,c.soft,{track:-.036})+`<clipPath id="say"><rect y="${n(y2-fs*.86)}" width="${w}" height="${n(fs*1.16)}"/></clipPath><g clip-path="url(#say)"><g class="say">${[...says,says[0]].map((t,i)=>T(t,2,y2+i*row,fs,c.ink,{track:-.036})).join("")}</g></g>`,kf+still(`.say{animation:say ${N*5}s ${E} infinite}`))}
const work=[["safetyaction","SafetyAction",["Where a workplace reports problems and sees them fixed."],["Where a workplace reports","problems and sees them fixed."]],
 ["campfire","Campfire Director",["Your AI films Minecraft."]],
 ["bilkent","Bilkent Activities",["What’s on around campus."]],
 ["okey","Okey",["The Turkish tile game, with ens159."]]];
for(const m of ["light","dark"]){const c=C[m];
 save(`opening-${m}.svg`,opening(c,1280,226,72,68,162,104));
 save(`opening-${m}-narrow.svg`,opening(c,640,150,46,43,105,66));
 for(const [k,name,wide,small=wide] of work){const label=`${name}. ${wide[0]}`,rule=w=>`<path stroke="${c.line}" stroke-width="2" d="M0 1h${w}"/>`;
  save(`${k}-${m}.svg`,svg(1280,96,label,rule(1280)+T(name,2,60,31,c.ink,{track:-.022})+T(wide[0],430,60,29,c.soft,{font:M,track:-.008})));
  const h=small.length>1?168:132;
  save(`${k}-${m}-narrow.svg`,svg(640,h,label,rule(640)+T(name,2,56,33,c.ink,{track:-.022})+small.map((t,j)=>T(t,2,97+j*36,28,c.soft,{font:M,track:-.008})).join("")));}
}
