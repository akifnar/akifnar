const {T,W,n,mix,C,B,M,ring,pin,photo,svg,save}=require("./kit");
const LABEL="SafetyAction. Spot it. Say it. Fix it. Open safetyaction.app";
const D=20; // seconds for one report's whole way round
const E="cubic-bezier(.65,0,.2,1)";
function style(c,rowH,panel){
 // Without motion everything is as at the end: resolved. With it, the ring goes through the four states and rests there.
 const k=(name,steps)=>`@keyframes ${name}{${steps.map(([a,b])=>`${a}{${b}}`).join("")}}`;
 const y=i=>`transform:translateY(${n(-i*rowH)}px)`,t=x=>mix(panel,x,.16);
 return `@media (prefers-reduced-motion:no-preference){`+["arc","cut","tr","disc","chk","roll","roll2","wipe"].map(a=>`.${a}{animation:${a} ${D}s ${E} infinite}`).join("")+"}"+
 k("arc",[["0%",`stroke-dasharray:0 200;stroke:${c.open}`],["7%,15%",`stroke-dasharray:16 200;stroke:${c.open}`],["24%,33%",`stroke-dasharray:60 200;stroke:${c.progress}`],["41%,52%",`stroke-dasharray:100 200;stroke:${c.hold}`],["59%,92%",`stroke-dasharray:100 200;stroke:${c.resolved}`],["100%",`stroke-dasharray:0 200;stroke:${c.open}`]])+
 k("tr",[["0%,15%",`stroke:${t(c.open)}`],["24%,33%",`stroke:${t(c.progress)}`],["41%,52%",`stroke:${t(c.hold)}`],["59%,92%",`stroke:${t(c.resolved)}`],["100%",`stroke:${t(c.open)}`]])+
 k("cut",[["0%,38%","stroke-dasharray:0 16.6667;stroke-dashoffset:0"],["45%,52%","stroke-dasharray:7.6 9.0667;stroke-dashoffset:-4.5333"],["58%,100%","stroke-dasharray:0 16.6667;stroke-dashoffset:0"]])+
 k("disc",[["0%,56%","transform:scale(0)"],["63%,92%","transform:scale(1)"],["97%,100%","transform:scale(0)"]])+
 k("chk",[["0%,61%","stroke-dashoffset:1.02"],["67%,92%","stroke-dashoffset:0"],["96%,100%","stroke-dashoffset:1.02"]])+
 k("roll",[["0%,16%",y(0)],["22%,34%",y(1)],["40%,53%",y(2)],["59%,93%",y(3)],["99%,100%",y(4)]])+
 k("roll2",[["0%,17%",y(0)],["23%,54%",y(1)],["60%,94%",y(2)],["100%",y(3)]])+
 k("wipe",[["0%,54%","transform:scaleX(0)"],["64%,94%","transform:scaleX(1)"],["100%","transform:scaleX(0)"]]);
}
// The ring with the report in it. 520 x 520, centre 260 260.
function scene(c,panel){
 const cx=260,cy=260,r=214,w=54,p=`cx="${cx}" cy="${cy}" r="${r}" fill="none"`,rot=`transform="rotate(-90 ${cx} ${cy})"`;
 let s=`<circle class="tr" ${p} stroke-width="${w}" stroke="${mix(panel,c.resolved,.16)}"/>`;
 s+=`<circle class="arc" ${p} stroke-width="${w}" pathLength="100" ${rot} stroke="${c.resolved}" stroke-dasharray="100 200" stroke-linecap="round"/>`;
 s+=`<circle class="cut" ${p} stroke-width="${w+3}" pathLength="100" ${rot} stroke="${panel}" stroke-dasharray="0 16.6667"/>`;
 const x=112,y=112,cw=296,ch=296,rx=18,rowH=30;
 s+=`<rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="${rx}" fill="${c.surface}" filter="url(#lift)"/>`;
 s+=`<clipPath id="card"><rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="${rx}"/></clipPath><g clip-path="url(#card)">`;
 s+=`<path d="M${x} ${y}h112v22a14 14 0 0 1-14 14h-98z" fill="${c.hazard}"/><path d="M${x+22} ${y+11.5}l6.500 6.500-6.500 6.500-6.500-6.500z" fill="${c.onTone}"/>`+T("Hazard",x+37,y+24,16.5,c.onTone)+"</g>";
 // The photo: the pallets are there until it's fixed; then the clear exit is wiped over them.
 s+=`<clipPath id="ph"><rect y="4" width="160" height="70" rx="4"/></clipPath><clipPath id="wp"><path class="wipe" d="M0 0h160v84H0z"/></clipPath><g transform="translate(${x+16} ${y+44}) scale(1.65)"><g clip-path="url(#ph)">${photo(c,false)}${photo(c,true)}<g clip-path="url(#wp)">${photo(c,false)}</g></g></g>`;
 s+=T("Pallets blocking the exit",x+16,y+198,20.5,c.ink);
 s+=pin(x+14,y+209,18,c.muted)+T("Warehouse",x+36,y+224,15.5,c.soft,{font:M});
 s+=`<path d="M${x} ${y+243}h${cw}" stroke="${c.line}" stroke-width="1.5"/>`;
 const base=y+275,st=[["Open","open"],["In progress","progress"],["On hold","hold"],["Resolved","resolved"],["Open","open"]];
 s+=`<clipPath id="row"><rect x="${x}" y="${base-22}" width="${cw}" height="${rowH}"/></clipPath><g clip-path="url(#row)"><g class="roll" transform="translate(0 ${-3*rowH})">`;
 st.forEach(([t,k],i)=>{const yy=base+i*rowH;s+=ring(x+25,yy-6,6.6,3.6,k,c,c.surface)+T(t,x+43,yy,17,c[k])});
 s+=`</g><g class="roll2" transform="translate(0 ${-2*rowH})">`;
 ["Ali, today","Maria has it","by Maria","Ali, today"].forEach((t,i)=>{s+=T(t,x+cw-16,base+i*rowH,15.5,c.soft,{font:M,a:"e"})});
 s+="</g></g>";
 const a=.385,br=44,rr=r+8; // beside the card, never over it
 s+=`<g transform="translate(${n(cx+rr*Math.cos(a))} ${n(cy+rr*Math.sin(a))})"><g class="disc"><circle r="${br+8}" fill="${panel}"/><circle r="${br}" fill="${c.resolved}"/><path class="chk" d="M-17.500 1l12 12 23.500-25.500" fill="none" stroke="${panel}" stroke-width="10.5" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1.02 1.02"/></g></g>`;
 return s;
}
const defs=dark=>{const f=dark?"#000":"#102026";return `<filter id="lift" color-interpolation-filters="sRGB" x="-30%" y="-30%" width="160%" height="175%"><feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="${f}" flood-opacity="${dark?.35:.08}"/><feDropShadow dx="0" dy="22" stdDeviation="22" flood-color="${f}" flood-opacity="${dark?.55:.2}"/></filter>`};
// The button: heavy words at the left, the arrow cut out of its tile at the right.
function button(c,x,y,w,h,fs,text){const g=h*.133,t=h-2*g,rx=h*.267,cx=x+w-g-t/2,cy=y+h/2,s=t/44;
 return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${n(rx)}" fill="${c.primary}"/><rect x="${n(x+w-g-t)}" y="${n(y+g)}" width="${n(t)}" height="${n(t)}" rx="${n(rx-g)}" fill="${c.onP}"/><path d="M${n(cx-8*s)} ${n(cy)}h${n(16*s)}m${n(-5.5*s)} ${n(-5.5*s)}l${n(5.5*s)} ${n(5.5*s)} ${n(-5.5*s)} ${n(5.5*s)}" fill="none" stroke="${c.primary}" stroke-width="${n(2.4*s)}" stroke-linecap="round" stroke-linejoin="round"/>`+T(text,x+h*.38,cy+fs*.345,fs,c.onP,{track:-.03})}
const lines=(c,panel,x,y,fs,lh)=>[["Spot it","open"],["Say it","progress"],["Fix it","resolved"]].map(([t,k],i)=>{const yy=y+i*lh,g=W(t,fs,B,-.036),d=fs*.29;return T(t,x,yy,fs,c.ink,{track:-.036})+ring(n(x+g+fs*.075+d/2),n(yy-d/2-fs*.005),n(d*.396),n(d*.2),k,c,panel)}).join("");
for(const m of ["light","dark"]){const c=C[m],dark=m==="dark",panel=dark?"#141a24":"#f1f5fc",edge=dark?"#283242":"#d6e0f0";
 const frame=(w,h)=>`<defs>${defs(dark)}</defs><rect x="1" y="1" width="${w-2}" height="${h-2}" rx="34" fill="${panel}" stroke="${edge}" stroke-width="2"/>`;
 { const w=1280,h=840,fs=200*1128/W("SafetyAction",200,B,-.034);
  save(`safetyaction-${m}.svg`,svg(w,h,LABEL,frame(w,h)+T("SafetyAction",76,226,fs,c.ink,{track:-.034})+lines(c,panel,78,412,98,100)+button(c,78,684,452,84,32,"Open safetyaction.app")+`<g transform="translate(700 288)">${scene(c,panel)}</g>`,style(c,30,panel)));}
 { const w=640,h=1190,fs=100*560/W("SafetyAction",100,B,-.034);
  save(`safetyaction-${m}-narrow.svg`,svg(w,h,LABEL,frame(w,h)+T("SafetyAction",40,134,fs,c.ink,{track:-.034})+lines(c,panel,40,250,84,86)+`<g transform="translate(51 480) scale(1.035)">${scene(c,panel)}</g>`+button(c,40,1056,560,96,38,"Open safetyaction.app"),style(c,30,panel)));}
}
