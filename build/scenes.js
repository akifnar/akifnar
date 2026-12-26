// Four scenes. Each stands on a ground line at y 0 and is 660 wide; y goes up into minus.
const {T,n}=require("./kit");
const r=(x,y,w,h,f,rx=0,o="")=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${f}"${rx?` rx="${rx}"`:""} ${o}/>`;
const o=(x,y,q,f)=>`<circle cx="${n(x)}" cy="${n(y)}" r="${q}" fill="${f}"/>`;
const p=(d,f)=>`<path d="${d}" fill="${f}"/>`;
const l=(d,s,w)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const pix=(rows,x,y,s,key)=>rows.map((row,j)=>{let b="",i=0;while(i<row.length){let k=i;while(k<row.length&&row[k]===row[i])k++;if(key[row[i]])b+=r(x+i*s,y+j*s,(k-i)*s,s,key[row[i]]);i=k}return b}).join("");
const noise=(i,j)=>{const v=Math.sin(i*127.1+j*311.7)*43758.5453;return v-Math.floor(v)};
const crisp=b=>`<g shape-rendering="crispEdges">${b}</g>`;

// Minecraft: a camera films a pig by the campfire.
const mc={
 light:{ink:"#10263a",soft:"#2b4860",sky:"#a9d3f5",far:"#8fc0dc",near:"#7db08a",grass:["#6fae45","#5f9c3a","#7dbd50"],dirt:["#8a6142","#7a5438","#976c4b"],leaf:["#4c8a3a","#3f7a31","#5a9a45"],star:0},
 dark:{ink:"#f2f5ff",soft:"#bccae8",sky:"#141d3d",far:"#1e2b54",near:"#22413f",grass:["#3f7338","#35652f","#4a8142"],dirt:["#533b2b","#483224","#5e4432"],leaf:["#2d5a30","#264e29","#366838"],star:1}};
function minecraft(m,W,G,H){const c=mc[m];let b=r(0,0,W,H,c.sky);
 if(c.star)for(let i=0;i<34;i++){const x=Math.floor(noise(i,3)*W/8)*8,y=Math.floor(noise(i,9)*(G-100)/8)*8;if(W>900?(x<500&&y>70):(x<440&&y<125))continue;b+=r(x,y,4,4,"#cdd9ff",0,`opacity="${n(.35+noise(i,5)*.6)}"`)}
 const hill=(base,amp,s,f,k)=>{let d=`M0 ${G}`;for(let x=0;x<W;x+=s){const u=(x-W)/1280;const h=Math.round((base+amp*(Math.sin(u*9+k)+.5*Math.sin(u*21+k*2)))/20)*20;d+=`V${G-h}H${x+s}`}return p(d+`V${G}z`,f)};
 b+=hill(66,24,40,c.far,1)+hill(34,18,40,c.near,3.4);
 for(let x=0;x<W;x+=10)for(let y=G;y<H;y+=10){const j=(y-G)/10,q=noise(x/10,j+1);const g=j<1||(j<2&&q>.45);const set=g?c.grass:c.dirt;b+=r(x,y,10,10,set[q>.72?2:q>.4?0:1])}
 return crisp(b)}
function minecraftFront(m){const c=mc[m],s=5;let b="";
 // sun or moon
 b+=m==="dark"?r(440,-212,44,44,"#e9eefc")+r(450,-202,10,10,"#c9d3ee")+r(466,-188,10,10,"#c9d3ee"):r(438,-214,48,48,"#fff3b0")+r(444,-208,36,36,"#ffe169");
 // tree
 b+=r(576,-90,30,90,"#6b4a2e")+r(576,-90,10,90,"#5a3d25");
 for(let i=0;i<13;i++)for(let j=0;j<8;j++){if((j<3&&(i<3||i>9))||(j===3&&(i===0||i===12)))continue;b+=r(526+i*10,-160+j*10,10,10,c.leaf[Math.floor(noise(i+3,j+8)*3)])}
 // the filmmaker, 16 by 32 pixels
 const man=["....HHHHHHHH....","....HHHHHHHH....","...hhhhhhhhhh...","....SSSSSSSS....","....SSSSSSSS....","....SWESSEWS....","....SSSssSSS....","....SSSSSSSS....",
  ...Array(3).fill("CCCCRRRRRRRRCCCC"),"CCCCCCCRRCCCCCCC",...Array(4).fill("CCCcCCCRRCCCcCCC"),...Array(2).fill("SSScCCCCCCCCcSSS"),"SSS.bbbbbbbb.SSS","....CCCCCCCC....",
  ...Array(9).fill("....JJJjjJJJ...."),...Array(3).fill("....BBBBBBBB....")];
 b+=pix(man,20,-160,s,{H:"#2c3340",h:"#1f2530",S:"#d9a27c",s:"#bb8460",W:"#ffffff",E:"#2f4f8f",R:"#e0533d",C:"#2f7f86",c:"#24666c",b:"#3a2a1e",J:"#3f4f86",j:"#34426f",B:"#3a3f4a"});
 // camera on its legs
 b+=pix(["..KKKK..KKKK....","..KkkK..KkkK....","..KKKK..KKKK....","KKKKKKKKKKKK..GG","KkkkkkkkkkKKGGGG","KkRkkkkkkkKKGGGG","KkkkkkkkkkKKGGGG","KKKKKKKKKKKK..GG","....KKKK........"],124,-125,s,{K:"#2a2f3a",k:"#454c5a",R:"#ff5a48",G:"#8fb6d8"});
 for(let i=0;i<16;i++)b+=r(150-Math.floor(i/3)*5,-80+i*5,5,5,"#6b4a2e")+r(160+Math.floor(i/3)*5,-80+i*5,5,5,"#5a3d25");
 // campfire, its flame in two frames
 if(m==="dark")for(const R of [130,100,70])for(let y=0;y<R;y+=10){const w=Math.round(Math.sqrt(R*R-y*y)/10)*10;b+=r(325-w,-y-10,w*2,10,"#ffb347",0,'opacity=".07"')}
 b+=pix(["LLLLLLLLLLLLLLLL","lLLlLLLLlLLLLlLL"],285,-10,s,{L:"#7a5433",l:"#5c3e25"})+pix(["..LLL......LLL..","..LlL......LlL.."],285,-20,s,{L:"#8a623d",l:"#c49a66"});
 const key={O:"#f2762e",Y:"#ffb83d",W:"#fff0a8"};
 b+=`<g class="f1">${pix([".....O......",".....OO.....","...O.OO..O..","...OOYO..O..","..OOYYOOOO..","..OYYYYOYO..",".OOYWWYYYOO.",".OYYWWWWYYO.",".OYWWWWWYYO.","..OYWWWWYO.."],295,-65,s,key)}</g><g class="f2">${pix([".......O....","......OO....","..O..OOO....","..O..OYO.O..","..OOOOYYOO..","..OYOYYYYO..",".OOYYYWWYOO.",".OYYWWWWYYO.",".OYYWWWWWYO.","..OYWWWWYO.."],295,-65,s,key)}</g>`;
 // the pig
 b+=pix(["......PPPPPPPPPPPPPP","PPPPPPPPPPPPPPPPPPPP","PPPPPPPPPPPPPPPPPPPp","WEPPEWPPPPPPPPPPPPPp","PNNNNPPPPPPPPPPPPPPP","PNnnNPPPPPPPPPPPPPPP","PNNNNPPPPPPPPPPPPPPP","PPPPPPpppppppppppppp","......PPP......PPP..","......PPP......PPP..","......PPP......PPP..","......ppp......ppp.."],405,-60,s,{P:"#f0a3a3",p:"#dc8a8c",N:"#f7bcbc",n:"#a8575c",W:"#ffffff",E:"#2b2230"});
 return crisp(b)}

// SafetyAction: a warehouse, a worker with a hard hat and boxes in front of the way out.
const wh={
 light:{ink:"#14233f",soft:"#40557a",wall:"#d7e5fa",beam:"#c5d7f3",floor:"#a9bcd9",line:"#f1bd3f",rack:"#2f66c9",box:["#d9a466","#c68f52","#e6b77d"],tape:"#f3dcb8",door:"#f6f9ff",frame:"#7f95b8",glass:"#b3cdf2"},
 dark:{ink:"#eef4ff",soft:"#b3c5e6",wall:"#152543",beam:"#1c3056",floor:"#25375a",line:"#c99a35",rack:"#3d6fcf",box:["#a97a48","#94683a","#bb8c58"],tape:"#d1b48a",door:"#2d4470",frame:"#526b99",glass:"#7da2dd"}};
function warehouse(m,W,G,H){const c=wh[m];let b=r(0,0,W,H,c.wall);for(let x=W-1200;x<W;x+=160)b+=r(x,0,14,G,c.beam);b+=r(0,G-H*.0-8,W,8,c.beam)+r(0,G,W,H-G,c.floor)+r(0,G+18,W,7,c.line);return b}
const crate=(c,x,y,w,h,i)=>r(x,y,w,h,c.box[i],3)+r(x+w/2-6,y,12,h*.42,c.tape)+r(x+8,y+h-15,w*.28,6,c.tape,2);
function warehouseFront(m){const c=wh[m];let b="";
 // shelves
 b+=crate(c,452,-190,58,46,0)+crate(c,516,-182,48,38,1)+crate(c,576,-194,60,50,2)+crate(c,456,-118,70,50,2)+crate(c,536,-108,44,40,0)+crate(c,588,-114,50,46,1)+crate(c,460,-46,54,46,1)+crate(c,524,-54,66,54,0);
 b+=r(436,-144,212,10,c.rack,2)+r(436,-68,212,10,c.rack,2)+r(436,-208,10,208,c.rack,2)+r(640,-208,10,208,c.rack,2);
 // the way out
 b+=r(230,-172,136,172,c.frame,5)+r(238,-164,58,164,c.door)+r(300,-164,58,164,c.door)+r(250,-148,34,56,c.glass,3)+r(312,-148,34,56,c.glass,3)+r(262,-208,72,28,"#24834f",5)+l("M278-194h36M304-203l10 9-10 9","#fff",5);
 // a pallet of boxes in front of it
 b+=r(272,-14,140,7,"#8a6238",1)+[272,335,398].map(x=>r(x,-8,14,8,"#74512d",1)).join("")+crate(c,280,-66,62,52,0)+crate(c,346,-62,58,48,1)+crate(c,306,-110,58,44,2);
 // the worker, telling it on a phone
 const skin="#c98d68",vest="#f28a2e",navy=m==="dark"?"#5674ad":"#2d4470";
 b+=r(104,-76,20,70,navy,6)+r(130,-76,20,70,navy,6)+r(100,-10,28,10,"#2a2f3a",4)+r(129,-10,28,10,"#2a2f3a",4);
 b+=l("M106-128L94-92L100-74",navy,16)+r(100,-140,54,70,vest,12)+r(111,-140,7,70,"#fff2b8")+r(137,-140,7,70,"#fff2b8")+r(100,-100,54,8,"#fff2b8");
 b+=l("M148-126L168-104L186-120",navy,16)+o(187,-122,9,skin)+`<g transform="rotate(12 192 -138)">${r(183,-158,19,34,"#1b2333",4)}${r(186,-154,13,24,"#8fc0ff",1)}</g>`;
 b+=r(119,-152,16,18,"#b57b58",4)+o(128,-168,20,skin)+o(137,-168,2.6,"#1b2333")+p("M105-172a23 23 0 0 1 46 0z","#ffc93c")+r(101,-175,60,7,"#eab02a",3.500)+r(124,-197,9,22,"#eab02a",4);
 // a cone
 b+=p("M20-8L36-62h8L60-8z","#ee6c2f")+p("M26.500-30L31-45h18l4.500 15z","#fff4e6")+r(10,-9,60,9,"#cf5520",3);
 return b}

// Bilkent Activities: an afternoon on the lawn.
const cp={
 light:{ink:"#3c2413",soft:"#6d4a30",sky:"#ffe0b5",far:"#f3c795",lawn:"#86b35c",path:"#77a34f",wall:"#f7efe3",side:"#e2d3bf",roof:"#b9593c",win:"#7fa7bd",tree:"#5d9150",tree2:"#4c7d43",sun:"#ff9f56"},
 dark:{ink:"#fff1e2",soft:"#e0bfae",sky:"#38233f",far:"#4a2f4e",lawn:"#33543f",path:"#2b4937",wall:"#8d7a86",side:"#73626f",roof:"#7c3f3f",win:"#ffd27a",tree:"#2f5a46",tree2:"#28503e",sun:"#f6e6c8"}};
function campus(m,W,G,H){const c=cp[m];return r(0,0,W,H,c.sky)+p(`M0 ${G}V${G-34}Q${W*.2} ${G-74} ${W*.42} ${G-40}T${W*.8} ${G-66}T${W} ${G-50}V${G}z`,c.far)+r(0,G,W,H-G,c.lawn)+p(`M0 ${G+26}Q${W*.5} ${G+8} ${W} ${G+30}V${H}H0z`,c.path)}
const person=(x,shirt,skin,hair,arms,legs,trousers)=>l(legs,trousers,12)+r(x-16,-88,32,48,shirt,12)+l(arms,skin,9)+r(x-5,-98,10,14,skin)+o(x,-108,15,skin)+p(`M${x-16}-108a16 16 0 0 1 32 0q-8-8-16-8t-16 8z`,hair);
function campusFront(m){const c=cp[m];let b=o(20,-190,24,c.sun);
 // the building
 b+=r(300,-150,260,150,c.wall)+r(520,-150,40,150,c.side)+r(290,-162,280,14,c.roof,3)+p("M352-162L420-204l68 42z",c.roof)+o(420,-178,9,c.wall);
 for(let i=0;i<5;i++)for(let j=0;j<2;j++)if(!(j===1&&(i===2)))b+=r(316+i*42,-132+j*58,24,34,c.win,3);
 b+=r(396,-76,32,76,c.roof,4)+r(386,-4,52,4,c.side);
 const tree=(x,s)=>r(x-6*s,-60*s,12*s,60*s,"#7a5236",2)+o(x,-104*s,38*s,c.tree)+o(x-24*s,-80*s,28*s,c.tree2)+o(x+25*s,-78*s,29*s,c.tree);
 b+=tree(238,1.08)+tree(610,1.35);
 // lights between the trees
 const pt=t=>{const u=1-t;return [u*u*262+2*u*t*430+t*t*580,u*u*-122+2*u*t*-62+t*t*-140]};
 b+=l("M262-122Q430-62 580-140",c.ink,2);for(let i=1;i<10;i++){const [x,y]=pt(i/10);b+=o(x,y+6,5.500,["#ffd45c","#ff8364","#7fd1c1"][i%3])}
 // two with a ball, one with a guitar
 b+=person(50,"#e2574c","#e0ab86","#3a2418","M64-78L88-104","M43-44L34-6M57-44L68-6","#35507c")+person(176,"#2f8f8a","#a86d49","#1f1713","M162-78L138-102","M169-44L158-6M183-44L192-6","#544066");
 b+=o(112,-134,14,"#f08a35")+l("M98-134h28M112-148v28","#8b4212",2);
 b+=l("M470-34L502-30L498-4M486-34L520-28L520-4","#35507c",12)+r(462,-82,34,50,"#f2b63c",12)+r(480,-92,10,14,"#d79a73")+o(484,-102,15,"#d79a73")+p("M467-100a17 17 0 0 1 34-4q-10-5-18-2t-6 22q-10 0-10-16z","#5a2d1a");
 b+=l("M504-52L548-74","#6d4022",7)+o(502,-50,14,"#b86a32")+o(488,-45,17,"#b86a32")+o(499,-50,5,"#4b2813")+l("M472-70L468-52L494-46M490-70L520-58","#d79a73",8)+r(446,-32,60,9,"#8a5c3a",3)+r(454,-24,7,24,"#74492c")+r(490,-24,7,24,"#74492c");
 return b}

// Okey: the rack on a green table.
const ok={
 light:{ink:"#ffffff",soft:"#d3ecdc",felt:"#1f7a55",mark:"#2a8a62",rim:"#8a4f2a",rim2:"#a5643a",wood:["#c07f49","#a96a38","#8d542a"],tile:"#fff7e6",edge:"#dccba9"},
 dark:{ink:"#f3fff8",soft:"#a9cfba",felt:"#0f3d2c",mark:"#154b37",rim:"#55301a",rim2:"#6b3f23",wood:["#93592f","#7e4a26","#663a1c"],tile:"#f2e6cd",edge:"#bfac88"}};
function table(m,W,G,H){const c=ok[m];let b=r(0,0,W,H,c.felt);for(let x=W-1240;x<W+60;x+=80)for(let y=20,j=0;y<G;y+=40,j++)b+=p(`M${x+(j%2)*40} ${y-7}l7 7-7 7-7-7z`,c.mark);return b+r(0,G,W,H-G,c.rim)+r(0,G,W,8,c.rim2)}
function rack(m){const c=ok[m],R="#d23b34",B="#2766c4",K="#22262e",Y="#d98a08";
 const tile=(x,y,t,f)=>r(x,y+4,54,80,c.edge,8)+r(x,y,54,79,c.tile,8)+T(t,x+27,y+41,34,f,{a:"m",track:-.03})+`<circle cx="${x+27}" cy="${y+60}" r="7.500" fill="none" stroke="${f}" stroke-width="4"/>`;
 let b=p("M22-120h616l14 120H8z",c.wood[2]);
 b+=[["5",R],["6",R],["7",R],["8",R]].map(([t,f],i)=>tile(48+i*57,-204,t,f)).join("")+[["11",B],["11",R],["11",K],["11",Y]].map(([t,f],i)=>tile(376+i*57,-204,t,f)).join("");
 b+=r(22,-121,616,17,c.wood[0],5)+r(22,-109,616,6,c.wood[1],3);
 b+=[["1",K],["2",K],["3",K]].map(([t,f],i)=>tile(76+i*57,-99,t,f)).join("")+[["9",Y],["10",Y],["11",Y],["12",Y],["13",Y]].map(([t,f],i)=>tile(302+i*57,-99,t,f)).join("");
 return b+r(6,-17,648,21,c.wood[0],6)+r(6,-3,648,8,c.wood[1],4)}

module.exports={safetyaction:[wh,warehouse,warehouseFront],campfire:[mc,minecraft,minecraftFront],bilkent:[cp,campus,campusFront],okey:[ok,table,rack]};
