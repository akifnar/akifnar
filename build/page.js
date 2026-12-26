// The opening, the other projects and what they're made with.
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

// Small pictures for the sentence, 168 x 104: one for each thing it says.
const small={
 board:c=>{const g=mix(c.panel,c.primary,.14);return `<path fill="${g}" d="M0 0h168v104H0z"/>`+ring(84,52,27,13,"progress",{...c,progress:c.primary},g)},
 web:c=>`<path fill="${c.primary}" d="M0 0h168v104H0z"/><g fill="${c.onP}"><circle cx="25" cy="22" r="4.5"/><circle cx="40" cy="22" r="4.5"/><circle cx="55" cy="22" r="4.5"/><rect x="20" y="40" width="74" height="13" rx="4"/><rect x="20" y="62" width="50" height="9" rx="4" opacity=".6"/><rect x="20" y="78" width="60" height="9" rx="4" opacity=".6"/><rect x="108" y="40" width="42" height="47" rx="8" opacity=".85"/></g>`,
 film:c=>`<path fill="${c.sky}" d="M0 0h168v104H0z"/>${hills([30,44,58,44,30,30,44,30,30,44,58,58],14,104,c.far)}${hills([16,16,30,16,16,16,16,30,16,16,16,30],14,104,c.near)}<path d="M22 66C54 14 104 14 146 38" fill="none" stroke="${c.ink}" stroke-width="4" stroke-linecap="round"/>${diamond(22,66,9,c.ink)}${diamond(82,27,9,c.ink)}${diamond(146,38,9,c.ink)}`,
 campus:c=>`<path fill="${mix(c.panel,c.suggestion,.2)}" d="M0 0h168v104H0z"/><rect x="26" y="26" width="72" height="13" rx="4" fill="${c.suggestion}"/><rect x="26" y="47" width="46" height="9" rx="4" fill="${c.suggestion}" opacity=".55"/>`+seats(c,33,76,7,20.5,6,4,c.suggestion),
 okey:c=>`<path fill="${c.rack}" d="M0 0h168v104H0z"/>`+tile(c,30,18,48,"7",c.red)+tile(c,90,18,48,"8",c.red)};
const says=[["board","a board for safety at work."],["web","web apps in Rails."],["film","a film crew for Minecraft."],["campus","a board for campus life."],["okey","Okey for your browser."]];
// The picture and its words roll up together, one line at a time, and the first comes round again at the end, so nothing
// jumps. Each line rests far longer than it moves.
function opening(c,w,h,x,fs,y1,y2,row,s){const N=says.length,D=N*6,one=100/N,move=one*.2,all=[...says,says[0]],pr=132;
 const kf=(name,r)=>`@keyframes ${name}{`+all.map((_,i)=>i===0?`0%,${n(one-move)}%{transform:none}`:i<N?`${n(i*one)}%,${n((i+1)*one-move)}%{transform:translateY(${n(-i*r)}px)}`:`100%{transform:translateY(${n(-i*r)}px)}`).join("")+"}";
 const gx=x+W("I make",fs,B,-.036)+fs*.28;
 const css=kf("say",row)+kf("see",pr)+still(`.say{animation:say ${D}s ${E} infinite}.see{animation:see ${D}s ${E} infinite}`);
 let b=T("I make",x,y1,fs,c.soft,{track:-.036});
 b+=`<clipPath id="see"><rect width="168" height="104" rx="22"/></clipPath><g transform="translate(${n(gx)} ${n(y1-fs*.36-52*s)}) scale(${s})"><g clip-path="url(#see)"><g class="see">${all.map(([k],i)=>`<g transform="translate(0 ${i*pr})">${small[k](c)}</g>`).join("")}</g></g></g>`;
 b+=`<clipPath id="say"><rect y="${n(y2-fs*.86)}" width="${w}" height="${n(fs*1.16)}"/></clipPath><g clip-path="url(#say)"><g class="say">${all.map(([,t],i)=>T(t,x,y2+i*row,fs,c.ink,{track:-.036})).join("")}</g></g>`;
 return svg(w,h,"I make "+says.map(s=>s[1]).join(" "),b,css)}

// The bigger pictures, 500 x 340, on the projects' cards. In every 24 seconds each moves once and the three take turns, so
// only one is ever moving and all of them rest most of the time.
const PATH="M46 226C110 60 236 44 318 92S404 178 452 132";
const big={
 campfire:c=>[`<path fill="${c.sky}" d="M0 0h500v340H0z"/>`+hills([96,122,148,174,148,122,96,96,122,148,122,96,70,96,122,148,174,200,174,148],25,340,c.far)+hills([70,70,96,96,70,44,44,44,70,70,44,44,44,44,70,96,96,122,96,96],25,340,c.near)+
  `<path d="${PATH}" fill="none" stroke="${c.ink}" stroke-width="4" stroke-dasharray="2 11" stroke-linecap="round"/>`+[[46,226],[318,92],[452,132]].map(([x,y])=>diamond(x,y,12,c.ink,c.sky,4)).join("")+
  // The camera's frame goes along its path, and the playhead below goes with it.
  `<g class="cam"><path d="M-46-14v-14h16M46-14v-14H30M-46 14v14h16M46 14v14H30" fill="none" stroke="${c.primary}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle r="7" fill="${c.primary}"/></g>`+
  `<rect x="28" y="290" width="444" height="26" rx="9" fill="${c.surface}"/><path d="M48 303h404" stroke="${c.lineS}" stroke-width="3" stroke-linecap="round"/>${diamond(48,303,8,c.soft)}${diamond(290,303,8,c.soft)}${diamond(452,303,8,c.soft)}<rect class="head" x="45" y="286" width="6" height="34" rx="3" fill="${c.primary}"/>`,
  `.cam{offset-path:path("${PATH}");offset-rotate:0deg;offset-distance:38%}.head{transform:translateX(154px)}@keyframes cam{0%,4%{offset-distance:38%}22%{offset-distance:88%}30%,100%{offset-distance:38%}}@keyframes head{0%,4%{transform:translateX(154px)}22%{transform:translateX(356px)}30%,100%{transform:translateX(154px)}}`+still(`.cam{animation:cam 24s ${E} infinite}.head{animation:head 24s ${E} infinite}`)],
 bilkent:c=>{const one=(x,y,t,when,all,full,col,cls)=>`<rect x="${x}" y="${y}" width="208" height="126" rx="16" fill="${c.surface}" stroke="${c.lineS}" stroke-width="2"/>`+T(t,x+20,y+42,25,c.ink)+T(when,x+20,y+70,18.5,c.soft,{font:M})+seats(c,x+28,y+100,7.5,24,all,full,col,cls);
  return [`<path fill="${mix(c.panel,c.suggestion,.16)}" d="M0 0h500v340H0z"/>`+one(32,34,"Sports","Today, 18:00",7,5,c.suggestion,"seat")+one(260,34,"Study","Tomorrow, 10:00",4,2,c.open)+one(32,180,"Music","Friday, 20:00",6,6,c.hazard)+one(260,180,"Games","Saturday, 15:00",5,3,c.progress),
  `.seat{transform-box:fill-box;transform-origin:center}@keyframes seat{0%,36%{transform:scale(1)}40%,44%{transform:scale(0)}50%,100%{transform:scale(1)}}`+still(`.seat{animation:seat 24s ${E} infinite}`)]},
 okey:c=>{const w=90,g=10,x0=55,row=(y,a)=>a.map(([k,col],i)=>tile(c,x0+i*(w+g),y,w,k,c[col])).join(""),bar=y=>`<path fill="${c.rack}" d="M0 ${y}h500v26H0z"/><path fill="${c.rackTop}" d="M0 ${y}h500v6H0z"/>`;
  return [`<path fill="${mix(c.panel,c.primary,.16)}" d="M0 0h500v340H0z"/>`+row(18,[["5","red"],["6","red"],["7","red"],["8","red"]])+bar(145)+row(187,[["11","blue"],["11","red"],["11","black"]])+`<g class="last">${tile(c,x0+3*(w+g),187,w,"11",c.gold)}</g>`+bar(314),
  `@keyframes last{0%,60%{transform:none}67%,71%{transform:translateX(${w+g}px)}78%,100%{transform:none}}`+still(`.last{animation:last 24s ${E} infinite}`)]}};
const work=[["campfire","Campfire Director","Your AI films Minecraft.",["Camera paths, screenshots and","benchmarks, asked for in a sentence."]],
 ["bilkent","Bilkent Activities","What’s on around campus.",["Post something to do, say how many","can come, and let people join."]],
 ["okey","Okey","The Turkish tile game, with ens159.",["Against three bots, in the Chrome","toolbar. It works offline."]]];
const go=(c,x,y)=>`<rect x="${x}" y="${y}" width="52" height="52" rx="13" fill="none" stroke="${c.lineS}" stroke-width="2.5"/><path d="M${x+16} ${y+26}h20m-7-7l7 7-7 7" fill="none" stroke="${c.ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
const frame=(c,w,h)=>`<rect x="1" y="1" width="${w-2}" height="${h-2}" rx="27" fill="none" stroke="${c.edge}" stroke-width="2"/>`;
// What it's all made with, in the opening's voice but quieter.
const withWords=[["Made with","Ruby, Rails, Hotwire, PostgreSQL,"],["JavaScript, Java, Python and Docker."]],withNarrow=[["Made with","Ruby, Rails, Hotwire,"],["PostgreSQL, JavaScript, Java,"],["Python and Docker."]];
for(const m of ["light","dark"]){const c=K[m];
 save(`opening-${m}.svg`,opening(c,1280,306,2,98,104,240,142,1));
 save(`opening-${m}-narrow.svg`,opening(c,640,186,2,49,56,132,72,.52));
 for(const [k,name,line,more] of work){const [a,css]=big[k](c),label=`${name}. ${line} ${more.join(" ")}`;
  save(`${k}-${m}.svg`,svg(1280,340,label,`<clipPath id="f"><rect width="1280" height="340" rx="28"/></clipPath><g clip-path="url(#f)"><path fill="${c.panel}" d="M0 0h1280v340H0z"/><g transform="translate(780 0)">${a}</g></g>${frame(c,1280,340)}`+T(name,48,92,52,c.ink,{track:-.034})+T(line,48,140,30,c.soft,{track:-.02})+more.map((t,i)=>T(t,48,190+i*36,25,c.muted,{font:M})).join("")+go(c,48,252),css));
  save(`${k}-${m}-narrow.svg`,svg(640,690,label,`<clipPath id="f"><rect width="640" height="690" rx="28"/></clipPath><g clip-path="url(#f)"><path fill="${c.panel}" d="M0 0h640v690H0z"/><g transform="scale(1.28)">${a}</g></g>${frame(c,640,690)}`+T(name,36,510,50,c.ink,{track:-.034})+T(line,36,556,31,c.soft,{track:-.02})+more.map((t,i)=>T(t,36,610+i*40,28,c.muted,{font:M})).join("")+go(c,552,468),css));}
 for(const [w,suf,fs,lh,rows] of [[1280,"",46,64,withWords],[640,"-narrow",38,52,withNarrow]]){let b="";rows.forEach(([a,r],i)=>{const y=fs*.86+i*lh;b+=T(a,2,y,fs,i?c.ink:c.soft,{track:-.036});if(r)b+=T(r,2+W(a,fs,B,-.036)+fs*.3,y,fs,c.ink,{track:-.036})});
  save(`with-${m}${suf}.svg`,svg(w,Math.round(fs*.86+(rows.length-1)*lh+fs*.28),"Made with "+rows.map(r=>r[1]||r[0]).join(" "),b))}
}
// Contrast of every pair of words and ground.
const L=h=>{const v=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(x=>x<=.03928?x/12.92:((x+.055)/1.055)**2.4);return .2126*v[0]+.7152*v[1]+.0722*v[2]},R=(a,b)=>{const [x,y]=[L(a),L(b)].sort((p,q)=>q-p);return ((x+.05)/(y+.05)).toFixed(1)};
if(process.argv[2]==="contrast")for(const m of ["light","dark"]){const c=K[m];console.log(m,Object.entries({inkPage:[c.ink,c.page],softPage:[c.soft,c.page],inkPanel:[c.ink,c.panel],softPanel:[c.soft,c.panel],mutedPanel:[c.muted,c.panel],button:[c.onP,c.primary],hazard:[c.onTone,c.hazard],softCard:[c.soft,c.surface],openCard:[c.open,c.surface],progressCard:[c.progress,c.surface],holdCard:[c.hold,c.surface],resolvedCard:[c.resolved,c.surface],goldTile:[c.gold,c.tile],redTile:[c.red,c.tile],arrowEdge:[c.lineS,c.panel]}).map(([k,[a,b]])=>k+" "+R(a,b)).join(", "))}
