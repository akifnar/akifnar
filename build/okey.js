// Okey's scene: a hand on the wooden rack, as if photographed close up. The numbers come from a picture of the real lettering.
const H=[[["5","r"],["6","r"],["7","r"],["8","r"],0,["11","b"],["11","r"],["11","k"],["11","y"]],[["1","k"],["2","k"],["3","k"],0,["9","b"],["10","b"],["11","b"],["12","b"],["13","b"]]];
const INK={r:"#d3302b",b:"#1f63c6",k:"#1d2026",y:"#d98a00"};
const CW=128,CH=192;
const faces=T=>{let b="";H.forEach((row,r)=>row.forEach((t,i)=>{if(!t)return;const x=i*CW,y=r*CH,c=INK[t[1]];b+=T(t[0],x+CW/2,y+104,84,c,{a:"m",track:-.04})+`<path d="M${x+64} ${y+158}c-9-9-17-14-17-22a9.500 9.500 0 0 1 17-5.500a9.500 9.500 0 0 1 17 5.500c0 8-8 13-17 22z" fill="${c}"/>`}));return `<svg xmlns="http://www.w3.org/2000/svg" width="${CW*9}" height="${CH*2}" viewBox="0 0 ${CW*9} ${CH*2}">${b}</svg>`};
const mask=r=>H[r].reduce((a,t,i)=>a|(t?1<<i:0),0);
module.exports={faces,size:[CW*9,CH*2],samplers:{uFace:3},glsl:require("./sdf")({bounces:4,scene:`
uniform sampler2D uFace;uniform vec3 uFelt,uWood;
const float P=.655,TW=.32,THH=.47,TD=.115;
int gR,gI;
// the rack leans back; a row's own space: x along, y up the tile, z out of its face
vec3 rowSpace(vec3 p,int r){vec3 q=p-(r==0?vec3(0,1.13,-.62):vec3(0,.21,.28));return rx(q,.30);}
float lift(int r,int i){return r==1&&i==8?uT:0.;}
void tiles(vec3 p,int r){vec3 q=rowSpace(p,r);float d=1e9;int mk=r==0?${mask(0)}:${mask(1)};float c=clamp(floor(q.x/P+4.5),0.,8.);for(float k=-1.;k<2.;k++){float j=c+k;if(j<0.||j>8.)continue;int i=int(j);if(((mk>>i)&1)==0)continue;float jt=(h3(vec3(j,float(r),4.))-.5);vec3 t=q-vec3((j-4.)*P,THH+lift(r,i),TD);t=rz(t,jt*.022+lift(r,i)*.25);float e=rbox(t,vec3(TW,THH,TD),.055);if(e<d)d=e;if(e<gD){gR=r;gI=i;}add(e,1);}
 if(((mk>>int(c))&1)==0||true){d=max(d,0.);}}
void scene(vec3 p){add(p.y,2);
 if(p.y<3.2){tiles(p,0);tiles(p,1);
 vec3 a=rowSpace(p,0),b=rowSpace(p,1);
 add(rbox(a-vec3(0,.38,-.07),vec3(3.35,.52,.065),.03),3);add(rbox(b-vec3(0,.42,-.07),vec3(3.35,.50,.065),.03),3);
 add(rbox(a-vec3(0,-.055,.12),vec3(3.35,.05,.25),.035),3);add(rbox(b-vec3(0,-.055,.12),vec3(3.35,.05,.25),.035),3);
 add(rbox(a-vec3(0,.03,.36),vec3(3.35,.09,.035),.03),3);add(rbox(b-vec3(0,.03,.36),vec3(3.35,.09,.035),.03),3);
 vec3 s=vec3(abs(p.x)-3.42,p.y-.55,p.z+.35);float e=max(rbox(s,vec3(.085,.95,.95),.05),dot(vec2(p.y-1.98,p.z+.72),vec2(.62,.78)));add(e,4);}else add(p.y-2.6,0);
}
void shade(vec3 p,int m,inout Hit h){vec3 c;
 if(m==1){c=rgb(0xF6EBD2);h.spec=.045;h.rough=.16;vec3 q=rowSpace(p,gR);float j=float(gI),jt=(h3(vec3(j,float(gR),4.))-.5);vec3 t=q-vec3((j-4.)*P,THH+lift(gR,gI),TD);t=rz(t,jt*.022+lift(gR,gI)*.25);
  if(t.z>TD-.03){vec2 u=vec2(t.x/TW,-t.y/THH)*.5+.5;vec2 uv=(vec2(float(gI),float(gR))+clamp(u,.01,.99))/vec2(9.,2.);vec4 k=textureLod(uFace,uv,0.);c=mix(c,lin(k.rgb/max(k.a,.001)),k.a);vec2 e=vec2(1.5/${CW*9}.,1.5/${CH*2}.);float gx=textureLod(uFace,uv+vec2(e.x,0),0.).a-textureLod(uFace,uv-vec2(e.x,0),0.).a,gy=textureLod(uFace,uv+vec2(0,e.y),0.).a-textureLod(uFace,uv-vec2(0,e.y),0.).a;h.n=normalize(h.n+vec3(gx,-gy,0)*.45);}}
 else if(m==2){float f=vn(p*vec3(90.,1.,90.))*.5+vn(p*vec3(210.,1.,170.))*.5;c=uFelt*(.72+.56*f);h.spec=0.;h.n=normalize(h.n+vec3(vn(p*120.)-.5,0,vn(p*120.+9.)-.5)*.5);}
 else{vec3 q=m==4?p.zyx:p;float g=vn(vec3(q.x*.55,q.y*7.,q.z*7.)+3.);float r=sin((g*7.+q.y*3.+vn(vec3(q.x*2.,q.y*46.,q.z*46.))*1.1)*4.);c=uWood*mix(.62,1.12,.5+.5*r)*(.9+.2*vn(vec3(q.x*6.,q.y*150.,q.z*150.)));h.spec=.05;h.rough=.28;}
 h.col=c;}
`}),tile:null};
