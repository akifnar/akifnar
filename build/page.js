// The page: a sentence, and the four things it's about. Each is made in a way of its own: blocks, clay, print and photograph.
const {T,n,C,M,svg,save,B}=require("./kit");
const E="cubic-bezier(.65,0,.2,1)";
const still=css=>`@media (prefers-reduced-motion:no-preference){${css}}`;
const says=["a board for safety at work.","a film crew for Minecraft.","a board for campus life.","Okey for your browser."];
// The words roll up one line at a time, and the first comes round again at the end, so nothing jumps. Each line rests far
// longer than it moves.
function opening(c,w,h,fs,y1,y2,row){const N=says.length,one=100/N,move=one*.2;
 const kf="@keyframes say{"+[...says,0].map((_,i)=>i===0?`0%,${n(one-move)}%{transform:none}`:i<N?`${n(i*one)}%,${n((i+1)*one-move)}%{transform:translateY(${n(-i*row)}px)}`:`100%{transform:translateY(${n(-i*row)}px)}`).join("")+"}";
 return svg(w,h,"I make "+says.join(" "),T("I make",2,y1,fs,c.soft,{track:-.036})+`<clipPath id="say"><rect y="${n(y2-fs*.86)}" width="${w}" height="${n(fs*1.16)}"/></clipPath><g clip-path="url(#say)"><g class="say">${[...says,says[0]].map((t,i)=>T(t,2,y2+i*row,fs,c.ink,{track:-.036})).join("")}</g></g>`,kf+still(`.say{animation:say ${N*5}s ${E} infinite}`))}
for(const m of ["light","dark"]){save(`opening-${m}.svg`,opening(C[m],1280,226,72,68,162,104));save(`opening-${m}-narrow.svg`,opening(C[m],640,150,46,43,105,66))}
