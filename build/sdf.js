// Shared by the two rounded scenes: marching along a distance field, soft studio light.
module.exports=(o)=>`#define BOUNCES ${o.bounces||4}
#define EPS .002
#define CLAMP 8.
#define INDIRECT 0.
uniform vec3 uKey,uKeyC,uFill,uSky,uLow;uniform float uKeyR;
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
vec3 rgb(int h){return lin(vec3(float((h>>16)&255),float((h>>8)&255),float(h&255))/255.);}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 q=p-a,c=b-a;return length(q-c*clamp(dot(q,c)/dot(c,c),0.,1.))-r;}
float cone2(vec3 p,vec3 a,vec3 b,float r,float s){vec3 q=p-a,c=b-a;float h=clamp(dot(q,c)/dot(c,c),0.,1.);return (length(q-c*h)-mix(r,s,h))*.9;}
float rbox(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float cyl(vec3 p,float r,float h,float k){vec2 q=abs(vec2(length(p.xz),p.y))-vec2(r,h)+k;return min(max(q.x,q.y),0.)+length(max(q,0.))-k;}
vec3 ry(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x-s*p.z,p.y,s*p.x+c*p.z);}
vec3 rx(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z);}
vec3 rz(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x-s*p.y,s*p.x+c*p.y,p.z);}
float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float gD;int gM;void add(float d,int m){if(d<gD){gD=d;gM=m;}}
${o.scene}
float map(vec3 p){gD=1e9;gM=0;scene(p);return gD;}
bool march(vec3 ro,vec3 rd,float tm,out float t){t=0.;for(int i=0;i<${o.steps||130};i++){float d=map(ro+rd*t);if(d<.0007+t*.00006){return true;}t+=d;if(t>tm)return false;}return false;}
bool trace(vec3 ro,vec3 rd,out Hit h){float t;h.emit=vec3(0);h.rough=1.;h.metal=0.;h.spec=.03;if(!march(ro,rd,40.,t))return false;vec3 p=ro+rd*t;map(p);int m=gM;h.t=t;vec2 e=vec2(.0009,0);float d=map(p);h.n=normalize(vec3(map(p+e.xyy)-d,map(p+e.yxy)-d,map(p+e.yyx)-d));shade(p,m,h);return true;}
vec3 sky(vec3 d,bool s){return mix(uLow,uSky,smoothstep(-.3,.9,d.y))+(s?uKeyC*smoothstep(.93,.97,dot(d,normalize(uKey)))*.5:vec3(0));}
vec3 skySeen(vec3 d,vec2 q){return sky(d,false);}
vec4 haze(float t,vec3 d,vec2 q){return vec4(0);}
vec3 direct(vec3 p,vec3 n){vec3 d=cone(normalize(uKey),uKeyR);float c=dot(n,d),t;if(c<=0.||march(p+n*.002,d,14.,t))return vec3(0);return uKeyC*c*.32;}
`;
