// SafetyAction's scene, as a little clay model: the floor by a lift is mopped while someone writes it up.
module.exports={glsl:require("./sdf")({bounces:5,scene:`
vec3 mopAt(){return vec3(2.62+.42*sin(uT*6.28318),.0,1.62+.12*cos(uT*6.28318));}
void body(vec3 p,int shirt,int pants,int skin,float lean){
 vec3 q=p;q.x*=.86;add(cone2(q,vec3(0,.80,0),vec3(0,1.2,lean*.5),.165,.15)/1.05,shirt);
 float l=min(cone2(p,vec3(.085,.76,0),vec3(.115,.12,0),.1,.072),cone2(p,vec3(-.085,.76,0),vec3(-.115,.12,0),.1,.072));add(l,pants);
 add(max(min(cap(p,vec3(.12,.05,.0),vec3(.13,.05,.12),.072),cap(p,vec3(-.12,.05,.0),vec3(-.13,.05,.12),.072)),-p.y+.005),9);
 vec3 h=p-vec3(0,1.52,lean);add(cap(p,vec3(0,1.25,lean*.6),vec3(0,1.42,lean),.062),skin);
 vec3 g=h;g.y*=.93;add(smin(length(g)-.172,length(h-vec3(0,-.03,.17))-.018,.03),skin);add(length(vec3(abs(h.x),h.yz)-vec3(.172,-.01,0))-.035,skin);
 add(length(vec3(abs(h.x),h.yz)-vec3(.062,.02,.163))-.0165,9);}
void scene(vec3 p){
 add(p.y,2);add(p.z+.05,1);
 // skirting and handrail
 if(p.z<.4){float gap=max(-(abs(p.x-2.2)-1.02),0.);add(max(rbox(p-vec3(0,.07,-.02),vec3(30,.07,.06),.02),1.02-abs(p.x-2.2)),11);
 vec3 q=p-vec3(2.2,0,0);float o=max(rbox(q-vec3(0,1.13,-.02),vec3(1.0,1.15,.14),.03),-rbox(q-vec3(0,1.02,.1),vec3(.8,1.06,.5),.02));add(o,3);
 add(rbox(vec3(abs(q.x)-.4,q.y-1.04,q.z+.0),vec3(.393,1.04,.03),.008),4);
 add(rbox(q-vec3(0,2.19,.13),vec3(.26,.06,.02),.02),18);
 add(rbox(q-vec3(1.24,1.12,.0),vec3(.085,.17,.03),.03),3);add(cyl(rx(q-vec3(1.24,1.19,.03),1.5708),.034,.015,.006),16);add(cyl(rx(q-vec3(1.24,1.06,.03),1.5708),.034,.015,.006),11);}else add(p.z-.2,0);
 // the one who writes
 vec3 w=p-vec3(.42,0,1.15);if(length(w-vec3(0,.9,0))<1.35){w=ry(w,-.62);body(w,7,8,5,.03);
  vec3 h=w-vec3(0,1.52,.03);
  float hr=max(length(h-vec3(0,.02,-.02))-.192,h.z*.8-h.y*.75-.03);hr=smin(hr,length(h-vec3(0,.17,-.16))-.085,.05);add(hr,10);
  float k=.012*sin(uT*37.7),k2=.02*sin(uT*12.566);vec3 hand=vec3(.05+k2,1.045+k,.36);
  add(smin(cap(w,vec3(.2,1.2,0),vec3(.29,.96,.12),.062),cap(w,vec3(.29,.96,.12),hand+vec3(.03,-.01,-.05),.054),.03),7);add(length(w-hand)-.056,5);
  add(smin(cap(w,vec3(-.2,1.2,0),vec3(-.28,.95,.1),.062),cap(w,vec3(-.28,.95,.1),vec3(-.16,.95,.3),.054),.03),7);add(length(w-vec3(-.13,.95,.34))-.056,5);
  vec3 b=rx(w-vec3(0,1.0,.4),-.62);add(rbox(b,vec3(.17,.012,.225),.01),14);add(rbox(b-vec3(0,.016,.012),vec3(.15,.005,.195),.004),20);add(rbox(b-vec3(0,.03,-.2),vec3(.06,.014,.02),.008),3);
  add(cap(w,hand+vec3(-.03,-.035,.035),hand+vec3(.045,.11,-.03),.011),9);}else add(length(w-vec3(0,.9,0))-1.2,0);
 // the one who mops
 vec3 M=mopAt();vec3 jp=vec3(3.32,0,1.0);vec3 j=p-jp;vec3 top=jp+vec3(-.16,1.42,.36)+vec3((M.x-2.62)*-.18,0,0);
 if(length(p-vec3(3.0,.9,1.2))<1.6){float a=.62;vec3 g=ry(j,a);body(g,17,17,6,.07);
  vec3 h=g-vec3(0,1.52,.07);add(max(length(h-vec3(0,.012,-.01))-.186,-(h.y-.055+h.z*.1)),12);add(rbox(rx(h-vec3(0,.075,.2),.12),vec3(.12,.012,.09),.012),12);
  vec3 s=vec3(M.x,.1,M.z),ax=normalize(top-s);vec3 h1=s+ax*1.02,h2=s+ax*1.36;
  vec3 sr=jp+ry(vec3(.2,1.2,.04),-a),sl=jp+ry(vec3(-.2,1.2,.04),-a);vec3 e1=(sl+h1)*.5+vec3(-.05,-.1,.04),e2=(sr+h2)*.5+vec3(.1,-.14,.08);
  add(smin(cap(p,sl,e1,.062),cap(p,e1,h1,.054),.03),17);add(smin(cap(p,sr,e2,.062),cap(p,e2,h2,.054),.03),17);add(length(p-h1)-.06,6);add(length(p-h2)-.06,6);
  add(cap(p,s,top+ax*.1,.019),14);vec3 m=p-s;float an=atan(m.z,m.x),r=length(m.xz);float st=(length(vec2(r-.12-.1*clamp(.09-m.y,0.,.1)*10.,(m.y+.035)*1.15))-.052-.012*sin(an*17.))*.6;add(st,15);add(cyl(m-vec3(0,.02,0),.07,.045,.02),13);}else add(length(p-vec3(3.0,.9,1.2))-1.42,0);
 // bucket
 vec3 b=p-vec3(4.28,0,1.35);if(length(b)<1.){float r=length(b.xz)-.05*b.y;add(max(abs(r-.2)-.016,abs(b.y-.21)-.2)*.95,13);add(max(r-.2,abs(b.y-.03)-.02),13);add(max(r-.19,abs(b.y-.28)-.004),19);add(max(abs(length(rx(b-vec3(0,.4,0),.75).xy)-.225)-.007,max(abs(rx(b-vec3(0,.4,0),.75).z)-.007,-rx(b-vec3(0,.4,0),.75).y))*.8,3);}else add(length(b)-.8,0);
 // the folding sign
 vec3 f=p-vec3(1.45,0,1.95);if(length(f)<1.){f=ry(f,.35);f.z=abs(f.z);vec3 g=rx(f-vec3(0,.62,.02),.24);float t=.15+.05*(-g.y);add(max(rbox(g-vec3(0,-.31,0),vec3(.2,.32,.014),.012),abs(g.x)-t)*.95,12);add(rbox(g-vec3(0,-.24,.014),vec3(.02,.075,.006),.006),9);add(length((g-vec3(0,-.375,.014))*vec3(1,1,2.5))-.024,9);}else add(length(f)-.85,0);
}
float puddle(vec2 p){vec2 q=(p-vec2(2.5,1.72))*vec2(.75,1.5);float a=atan(q.y,q.x);return length(q)-(.62+.07*sin(a*3.+1.)+.04*sin(a*5.));}
uniform vec3 uWall,uWall2;
void shade(vec3 p,int m,inout Hit h){vec3 c=vec3(.8);float bump=.0;
 if(m==1){c=p.y<.98?uWall2:uWall;h.spec=.0;}
 else if(m==2){vec2 q=p.xz*1.25;vec2 g=abs(fract(q)-.5);float s=step(.488,max(g.x,g.y));float t=h3(vec3(floor(q),1.));c=rgb(0xE3E6EA)*(.93+.07*t);float k=vn(vec3(p.xz*38.,2.));c=mix(c,rgb(0x9FB2CC),step(.8,k)*.6);c=mix(c,rgb(0xC2C8D2),s);h.spec=.04;h.rough=.32;if(puddle(p.xz)<0.){c*=.72;h.spec=.09;h.rough=.03;h.n=normalize(h.n+vec3(vn(p*9.)-.5,0,vn(p*9.+7.)-.5)*.03);}}
 else if(m==3){c=vec3(.62,.65,.70);h.metal=1.;h.rough=.42;}
 else if(m==4){c=vec3(.66,.70,.76);h.metal=1.;h.rough=.46;h.n=normalize(h.n+vec3((h3(vec3(floor(p.x*420.),1.,1.))-.5)*.10,0,0));}
 else{bump=1.;h.spec=.035;h.rough=.55;
  if(m==5)c=rgb(0xE2A987);else if(m==6)c=rgb(0x9A6446);else if(m==7)c=rgb(0x2F6BDD);else if(m==8)c=rgb(0x2B3550);else if(m==9)c=rgb(0x23262E);else if(m==10)c=rgb(0x5A3322);else if(m==11)c=rgb(0xF4F4F1);else if(m==12)c=rgb(0xFFC629);else if(m==13)c=rgb(0xE8503A);else if(m==14)c=rgb(0xC99A62);else if(m==15)c=rgb(0xF1ECE0);else if(m==17)c=rgb(0x2E9C8C);else if(m==18){c=rgb(0x15181F);h.spec=.05;h.rough=.2;bump=0.;vec2 q=p.xy-vec2(2.2,2.19);float a=max(abs(q.x)*1.3+q.y*1.,-q.y)-.028;if(a<0.)h.emit=vec3(1.,.45,.1)*2.5;}
  else if(m==16){c=rgb(0xFFD9A0);h.emit=vec3(1.,.62,.2)*1.6;}else if(m==19){c=rgb(0x7FB6D6);h.rough=.05;h.spec=.08;bump=0.;}else if(m==20){c=rgb(0xFBFAF5);bump=0.;vec3 w=rx(ry(p-vec3(.42,0,1.15),-.62)-vec3(0,1.0,.4),-.62);float r=(w.z+.13)/.045;if(r>0.&&r<6.&&fract(r)>.55&&abs(w.x+.01)<.115-.05*h3(vec3(floor(r),3.,1.)))c=rgb(0x8A97B0);}
 }
 if(bump>0.){vec3 q=p*26.;float a=vn(q);h.n=normalize(h.n+bump*.10*(vec3(vn(q+vec3(.35,0,0)),vn(q+vec3(0,.35,0)),vn(q+vec3(0,0,.35)))-a));}
 h.col=c;}
`})};
