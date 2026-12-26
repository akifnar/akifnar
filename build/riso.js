// Bilkent Activities' poster: three inks printed over each other, slightly out of register, with dots for the shades.
const n=v=>+v.toFixed(1);
const dots=(x0,y0,x1,y1,step,ang,shade)=>{const c=Math.cos(ang),s=Math.sin(ang),R=Math.hypot(x1-x0,y1-y0)/2,cx=(x0+x1)/2,cy=(y0+y1)/2;let d="";for(let i=-R;i<=R;i+=step)for(let j=-R;j<=R;j+=step){const x=cx+i*c-j*s,y=cy+i*s+j*c;if(x<x0||x>x1||y<y0||y>y1)continue;const r=Math.sqrt(Math.max(0,Math.min(1,shade(x,y))))*step*.62;if(r>.5)d+=`M${n(x-r)} ${n(y)}a${n(r)} ${n(r)} 0 1 0 ${n(2*r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2*r)} 0`}return d};
const inks={light:{paper:"#f6eddb",blend:"multiply",pink:"#ff5470",blue:"#2b50d6",line:"#2b50d6",yellow:"#ffc52e",ink:"#1c2f8f",soft:"#3c4fa8"},dark:{paper:"#17163a",blend:"normal",pink:"#f4486a",blue:"#4a6df0",line:"#17163a",yellow:"#ffbf3a",ink:"#fff0d2",soft:"#cfc4dc"}};
// 760 wide, 290 high; it runs off its edges on purpose
const print=c=>{const L=(col,b,dx=0,dy=0)=>`<g style="mix-blend-mode:${c.blend}" fill="${col}" transform="translate(${dx} ${dy})">${b}</g>`;
 const arch=(x,w,h)=>`<path d="M${x} 300V${290-h+w/2}a${w/2} ${w/2} 0 0 1 ${w} 0V300z"/>`;
 // a guitar, standing on its neck's line
 const G='transform="translate(520 176) rotate(38)"';
 const gbody='<path d="M0-62c30 0 46 16 46 40 0 16-10 22-10 34s24 24 24 56c0 36-28 56-60 56s-60-20-60-56c0-32 24-44 24-56s-10-18-10-34c0-24 16-40 46-40z"/>';
 return L(c.yellow,`<circle cx="128" cy="136" r="118"/>`+arch(236,104,214)+arch(352,104,150)+`<g ${G}>${gbody}</g>`,0,0)
 +L(c.pink,`<path d="${dots(10,18,246,254,11,.26,(x,y)=>Math.hypot(x-128,y-136)<114?.18+.85*((x-128)+(y-136)+150)/300:0)}"/>`+arch(294,104,250)+`<g ${G}><path d="${dots(-70,-70,70,130,9,.5,(x,y)=>{const inb=(Math.hypot(x,(y+22)*1.05)<42)||(Math.hypot(x,(y-68)*1.05)<56);return inb?.12+.8*(x+60)/120:0})}"/><path d="M-9-230h18v176h-18z"/></g><circle cx="676" cy="98" r="62"/>`,3,-2)
 +L(c.line,`<g fill="none" stroke="${c.line}" stroke-width="7"><circle cx="128" cy="136" r="114"/><path d="M14 136h228M128 22v228M46 56q58 80 0 160M210 56q-58 80 0 160"/></g>`
  +`<path d="${dots(352,140,456,300,9,.9,(x,y)=>(y>215||Math.hypot(x-404,y-192)<50)?.15+.75*(300-y)/160:0)}"/>`+arch(262,52,150)
  +`<g ${G}><circle cx="0" cy="22" r="19"/><path d="M-26 78h52v11h-52z"/><g stroke="${c.line}" stroke-width="2.4"><path d="M-5-222V82M0-222V82M5-222V82"/></g></g>`,-2,2)
 +L(c.blue,`<g ${G}><path d="M-16-262h32v44h-32z"/></g><path d="M596 292v-92q42-26 82 0 40-26 82 0v92q-42-24-82 0-40-24-82 0z"/>`,-2,2)
 +`<g fill="none" stroke="${c.paper}" stroke-width="4" stroke-linecap="round"><path d="M676 206v80M612 222q26-13 48 0M612 242q26-13 48 0M612 262q26-13 48 0M692 222q26-13 48 0M692 242q26-13 48 0M692 262q26-13 48 0"/></g>`};
const grain=(c,W,H)=>`<filter id="g" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 ${c.blend==="normal"?".09":".96"} 0 0 0 0 ${c.blend==="normal"?".086":".93"} 0 0 0 0 ${c.blend==="normal"?".23":".86"} 0 0 0 -9 4.300"/></filter><rect width="${W}" height="${H}" filter="url(#g)" opacity=".55"/>`;
module.exports={inks,poster:(m,W,H,x,y,s)=>{const c=inks[m];return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><g style="isolation:isolate"><rect width="${W}" height="${H}" fill="${c.paper}"/><g style="mix-blend-mode:${c.blend}"></g><g transform="translate(${x} ${y}) scale(${s})">${print(c)}</g></g>${grain(c,W,H)}</svg>`}};
