// The page: a sentence, and the four things it's about. Each has a line drawing in the words' ink, with one blue.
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
 ["okey","Okey",["The Turkish tile game, with ens159."],["The Turkish tile game,","with ens159."]]];
// Line drawings, each in a 240 x 150 box.
const dia=(x,y,r,f)=>`<path d="M${x} ${y-r}l${r} ${r}-${r} ${r}-${r}-${r}z" fill="${f}"/>`;
const draw=[c=>`<circle cx="120" cy="75" r="50" fill="none" stroke="${c.lineS}" stroke-width="9"/><circle cx="120" cy="75" r="50" fill="none" stroke="${c.primary}" stroke-width="9" stroke-linecap="round" pathLength="100" stroke-dasharray="68 100" transform="rotate(-90 120 75)"/><path d="M100 76l14 14 27-30" fill="none" stroke="${c.ink}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
 c=>`<path d="M22 118C62 22 118 18 152 58S196 92 220 44" fill="none" stroke="${c.ink}" stroke-width="5" stroke-linecap="round"/>${dia(22,118,10,c.ink)}${dia(220,44,10,c.ink)}<path d="M84 24V12h14M132 24V12h-14M84 48v12h14M132 48v12h-14" fill="none" stroke="${c.primary}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
 c=>[0,1,2].map(r=>[0,1,2,3,4].map(i=>{const k=r*5+i,x=40+i*40,y=35+r*40;return k<9?`<circle cx="${x}" cy="${y}" r="12" fill="${k===8?c.primary:c.ink}"/>`:`<circle cx="${x}" cy="${y}" r="10.500" fill="none" stroke="${c.lineS}" stroke-width="3"/>`}).join("")).join(""),
 c=>[["7",22],["8",88],["9",154]].map(([t,x],i)=>{const col=i===2?c.primary:c.ink;return `<rect x="${x}" y="${i===2?16:28}" width="58" height="90" rx="11" fill="none" stroke="${i===2?c.primary:c.ink}" stroke-width="4"/>`+T(t,x+29,(i===2?16:28)+50,38,col,{a:"m"})+`<circle cx="${x+29}" cy="${(i===2?16:28)+69}" r="6" fill="none" stroke="${col}" stroke-width="4"/>`}).join("")+`<path d="M8 134h224" stroke="${c.ink}" stroke-width="5" stroke-linecap="round"/>`];
const at=(x,y,s,b)=>`<g transform="translate(${n(x)} ${n(y)}) scale(${s})">${b}</g>`;
for(const m of ["light","dark"]){const c=C[m];
 save(`opening-${m}.svg`,opening(c,1280,226,72,68,162,104));
 save(`opening-${m}-narrow.svg`,opening(c,640,150,46,43,105,66));
 work.forEach(([k,name,wide,small=wide],i)=>{const label=`${name}. ${wide[0]}`,rule=w=>`<path stroke="${c.line}" stroke-width="2" d="M0 1h${w}"/>`;
  save(`${k}-${m}.svg`,svg(1280,190,label,rule(1280)+T(name,2,90,40,c.ink,{track:-.03})+T(wide[0],2,135,28,c.soft,{font:M,track:-.008})+at(1040,21,1,draw[i](c))));
  const two=small.length>1;
  save(`${k}-${m}-narrow.svg`,svg(640,172,label,rule(640)+T(name,2,two?64:80,34,c.ink,{track:-.026})+small.map((t,j)=>T(t,2,(two?103:120)+j*35,27,c.soft,{font:M,track:-.008})).join("")+at(462,34,.72,draw[i](c))));});
}
