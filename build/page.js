// The page: a sentence, and the four things it's about, each with a small picture.
const {T,W,n,mix,C,B,M,ring,svg,save}=require("./kit");
const E="cubic-bezier(.65,0,.2,1)";
const still=css=>`@media (prefers-reduced-motion:no-preference){${css}}`;
const K={light:{...C.light,panel:"#f1f5fc",edge:"#d6e0f0",sky:"#e1ebf9",far:"#bcd3da",near:"#7fa8a6",tile:"#ffffff",tileEdge:"#cbd4e1",rack:"#44506a",rackTop:"#5a6885",red:"#c0363c",black:"#1f2733",blue:"#1f5fc4",gold:"#a87400"},
 dark:{...C.dark,panel:"#141a24",edge:"#283242",sky:"#1a2638",far:"#28444f",near:"#3a6a69",tile:"#e6ecf5",tileEdge:"#9aa6b8",rack:"#4a5872",rackTop:"#5f6f8d",red:"#b52f36",black:"#1b222d",blue:"#1c55b0",gold:"#966700"}};
const diamond=(x,y,r,f,s,w=0)=>`<path d="M${n(x)} ${n(y-r)}l${r} ${r}-${r} ${r}-${r}-${r}z" fill="${f}"${w?` stroke="${s}" stroke-width="${w}"`:""}/>`;
const tile=(c,x,y,w,num,col)=>{const h=w*1.42;return `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(w*.16)}" fill="${c.tile}" stroke="${c.tileEdge}" stroke-width="${n(w*.03)}"/>`+T(num,x+w/2,y+w*.72,w*.62,col,{a:"m",track:-.05})+`<circle cx="${n(x+w/2)}" cy="${n(y+w*1.05)}" r="${n(w*.12)}" fill="none" stroke="${col}" stroke-width="${n(w*.07)}"/>`};
// Hills built of blocks: a height for each step.
const hills=(hs,step,base,f)=>`<path fill="${f}" d="M0 ${base}${hs.map(h=>`V${base-h}h${step}`).join("")}V${base}z"/>`;
const seats=(c,x,y,r,gap,all,full,col,cls="")=>Array.from({length:all},(_,i)=>`<circle cx="${n(x+i*gap)}" cy="${y}" r="${r}" fill="${i<full?col:"none"}" stroke="${i<full?col:c.lineS}" stroke-width="2.5"/>`+(i===full&&cls?`<circle class="${cls}" cx="${n(x+i*gap)}" cy="${y}" r="${r+1}" fill="${col}"/>`:"")).join("");

// The small pictures, 168 x 104.
const small={
 board:c=>{const g=mix(c.panel,c.primary,.14);return `<path fill="${g}" d="M0 0h168v104H0z"/>`+ring(84,52,27,13,"progress",{...c,progress:c.primary},g)},
 film:c=>`<path fill="${c.sky}" d="M0 0h168v104H0z"/>${hills([30,44,58,44,30,30,44,30,30,44,58,58],14,104,c.far)}${hills([16,16,30,16,16,16,16,30,16,16,16,30],14,104,c.near)}<path d="M22 66C54 14 104 14 146 38" fill="none" stroke="${c.ink}" stroke-width="4" stroke-linecap="round"/>${diamond(22,66,9,c.ink)}${diamond(82,27,9,c.ink)}${diamond(146,38,9,c.ink)}`,
 campus:c=>`<path fill="${mix(c.panel,c.suggestion,.2)}" d="M0 0h168v104H0z"/><rect x="26" y="26" width="72" height="13" rx="4" fill="${c.suggestion}"/><rect x="26" y="47" width="46" height="9" rx="4" fill="${c.suggestion}" opacity=".55"/>`+seats(c,33,76,7,20.5,6,4,c.suggestion),
 okey:c=>`<path fill="${c.rack}" d="M0 0h168v104H0z"/>`+tile(c,30,18,48,"7",c.red)+tile(c,90,18,48,"8",c.red)};
const says=["a board for safety at work.","a film crew for Minecraft.","a board for campus life.","Okey for your browser."];
// The words roll up one line at a time, and the first comes round again at the end, so nothing jumps. Each line rests far
// longer than it moves.
function opening(c,w,h,fs,y1,y2,row){const N=says.length,one=100/N,move=one*.2;
 const kf="@keyframes say{"+[...says,0].map((_,i)=>i===0?`0%,${n(one-move)}%{transform:none}`:i<N?`${n(i*one)}%,${n((i+1)*one-move)}%{transform:translateY(${n(-i*row)}px)}`:`100%{transform:translateY(${n(-i*row)}px)}`).join("")+"}";
 return svg(w,h,"I make "+says.join(" "),T("I make",2,y1,fs,c.soft,{track:-.036})+`<clipPath id="say"><rect y="${n(y2-fs*.86)}" width="${w}" height="${n(fs*1.16)}"/></clipPath><g clip-path="url(#say)"><g class="say">${[...says,says[0]].map((t,i)=>T(t,2,y2+i*row,fs,c.ink,{track:-.036})).join("")}</g></g>`,kf+still(`.say{animation:say ${N*5}s ${E} infinite}`))}
const work=[["safetyaction","board","SafetyAction","Where a workplace reports problems and sees them fixed."],
 ["campfire","film","Campfire Director","Your AI films Minecraft."],
 ["bilkent","campus","Bilkent Activities","What’s on around campus."],
 ["okey","okey","Okey","The Turkish tile game, with ens159."]];
const narrowLines={safetyaction:["Where a workplace reports","problems and sees them fixed."]};
for(const m of ["light","dark"]){const c=K[m];
 save(`opening-${m}.svg`,opening(c,1280,252,84,80,190,120));
 save(`opening-${m}-narrow.svg`,opening(c,640,160,49,46,112,70));
 work.forEach(([k,pic,name,line],i)=>{const rule=w=>i?`<path stroke="${c.line}" stroke-width="2" d="M0 1h${w}"/>`:"";
  const thumb=(x,y,s)=>`<clipPath id="p"><rect width="168" height="104" rx="18"/></clipPath><g transform="translate(${x} ${y}) scale(${s})" clip-path="url(#p)">${small[pic](c)}</g>`;
  save(`${k}-${m}.svg`,svg(1280,176,`${name}. ${line}`,rule(1280)+thumb(0,36,1)+T(name,208,82,40,c.ink,{track:-.032})+T(line,208,126,29,c.soft,{font:M,track:-.01})));
  const ls=narrowLines[k]||[line];
  save(`${k}-${m}-narrow.svg`,svg(640,168,`${name}. ${line}`,rule(640)+thumb(0,39,.87)+T(name,176,ls.length>1?66:80,36,c.ink,{track:-.032})+ls.map((t,j)=>T(t,176,(ls.length>1?104:120)+j*34,26,c.soft,{font:M,track:-.01})).join("")))});
}
