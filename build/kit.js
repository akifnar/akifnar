const {execFileSync}=require("child_process"),fs=require("fs"),path=require("path");
const cache={};
const B="HelveticaNeue-Bold",M="HelveticaNeue-Medium",R="HelveticaNeue";
function glyphs(text,size,font=B,track=font===B?-.02:0){const k=[text,size,font,track].join("|");
  return cache[k]??=JSON.parse(execFileSync(path.join(__dirname,"outline"),{input:JSON.stringify([{k:"a",font,size,track,text}])})).a}
// anchor: s | m | e. Left edges are set by the ink, so big and small lines share one edge.
function T(text,x,y,size,fill,o={}){const g=glyphs(text,size,o.font,o.track);const dx=o.a==="m"?-(g.x0+g.x1)/2:o.a==="e"?-g.x1:-(o.ink===false?0:g.x0);
  return `<path fill="${fill}" transform="translate(${n(x+dx)} ${n(y)})" d="${g.d}"/>`}
const W=(t,s,f,tr)=>{const g=glyphs(t,s,f,tr);return g.x1-g.x0};
const n=v=>String(+v.toFixed(2));
const mix=(a,b,t)=>"#"+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,"0")).join("");
const C={light:{page:"#ffffff",canvas:"#f4f7fc",surface:"#ffffff",ink:"#18202b",soft:"#485261",muted:"#616b7b",line:"#dbe2ee",lineS:"#bec6d4",primary:"#2267d3",strong:"#0f58c2",tint:"#deeaff",onP:"#ffffff",open:"#165cc7",progress:"#016f82",hold:"#855904",resolved:"#2a7449",hazard:"#7847a6",near:"#026a9d",accident:"#9f3960",suggestion:"#3e7232",onTone:"#ffffff",logo:"#2a2e34",spark:"#7fb2ff"},
dark:{page:"#0d1117",canvas:"#121418",surface:"#1a1e25",ink:"#e3eefe",soft:"#b2bfd2",muted:"#8f9bad",line:"#2b323c",lineS:"#404855",primary:"#99bffb",strong:"#b7d3ff",tint:"#22324b",onP:"#0f1b2d",open:"#88b5fe",progress:"#75c2d4",hold:"#d5ac74",resolved:"#8bc49e",hazard:"#c6a0f2",near:"#79bdeb",accident:"#ef95b1",suggestion:"#97c28d",onTone:"#14181a",logo:"#b9bec6",spark:"#dbe9ff"}};
// A state's ring: partly drawn, further drawn, dashed, whole with a check.
function ring(cx,cy,r,w,state,c,bg){const p=`cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke-width="${w}" pathLength="100"`,rot=`transform="rotate(-90 ${cx} ${cy})"`;
  if(state==="resolved"){const R=+r+w/2,s=R/24;return `<circle cx="${cx}" cy="${cy}" r="${n(R)}" fill="${c.resolved}"/><path d="M${n(cx-9.5*s)} ${n(+cy+.5*s)}l${n(6.5*s)} ${n(6.5*s)} ${n(13*s)} ${n(-14*s)}" fill="none" stroke="${bg}" stroke-width="${n(5.2*s)}" stroke-linecap="round" stroke-linejoin="round"/>`}
  if(state==="hold")return `<circle ${p} ${rot} stroke="${c.hold}" stroke-dasharray="8.333"/>`;
  const at=state==="open"?16:60,col=c[state];return `<circle ${p} stroke="${mix(bg,col,.22)}"/><circle ${p} ${rot} stroke="${col}" stroke-dasharray="${at} 200" stroke-linecap="round"/>`}
const PIN='M12 21s-7-6.200-7-11.300a7 7 0 0 1 14 0C19 14.800 12 21 12 21ZM12 12.200a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z';
const pin=(x,y,s,col)=>`<path transform="translate(${n(x)} ${n(y)}) scale(${n(s/24)})" d="${PIN}" fill="none" stroke="${col}" stroke-width="1.8" stroke-linejoin="round"/>`;
// The photo on the report: an exit, with the pallets in front of it or without them.
function photo(c,blocked){let s="";if(!blocked)s+=`<path fill="${c.tint}" d="M0 0h160v84H0z"/><path fill="${mix(c.surface,c.ink,.16)}" d="M0 64h160v20H0z"/><path fill="${c.surface}" stroke="${c.ink}" stroke-width="1.5" d="M58 20h44v44H58z"/><path fill="none" stroke="${c.ink}" stroke-width="1.5" d="M80 20v44M74 42v5M86 42v5"/><path fill="${c.resolved}" d="M69 7h22v8H69z"/><path fill="none" stroke="${c.onTone}" stroke-width="1.4" d="M75 11h10m-3-2 3 2-3 2"/>`;
  else for(const [x,y] of [[40,58],[40,49],[40,40],[79,60],[79,51]])s+=`<path fill="${mix(c.surface,c.hold,.78)}" stroke="${c.surface}" stroke-width=".6" d="M${x} ${y}h37v3H${x}zM${x+2} ${y+3}h5v4h-5zM${x+16} ${y+3}h5v4h-5zM${x+30} ${y+3}h5v4h-5z"/>`;return s}
const avatar=(cx,cy,r,t,c)=>`<circle cx="${n(cx)}" cy="${n(cy)}" r="${r}" fill="${c.tint}"/>`+T(t,cx,cy+r*.27,r*.76,c.strong,{a:"m",track:0});
const svg=(w,h,label,body,style="")=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}">${style?`<style>${style}</style>`:""}${body}</svg>\n`;
const OUT=path.join(__dirname,"../pictures");
const save=(f,s)=>{fs.writeFileSync(path.join(OUT,f),s);console.log(f,(s.length/1024).toFixed(1)+"K")};
module.exports={T,W,n,mix,C,B,M,R,ring,pin,photo,avatar,svg,save,glyphs};
