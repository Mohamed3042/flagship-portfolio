// Inside a room. Blender made one picture for each light and one for the depth (tools/windows/room.py, pack.py); here they become a place again:
// the line of sight goes through the depth, so the room moves rightly when the visitor moves his head, and every light can live on its own.
import { BEND, M, NOISE } from "./wall.js";
import { WATER } from "./night.js";
import { cross, dot, sub, unit } from "./gl.js";

// The room is drawn in two pieces while he goes in: in the place of the pane, behind its bars and its water, and over everything else (spread=1), when the wall and the bars melt away. No point is worked out twice (the stencil in inside.js); whole = how far it has become the whole picture.
export const ROOM_VS = `${BEND}
in vec2 pos; out vec2 L; uniform vec4 pane,hole; uniform float spread; const float OW=${M.ow}, OZ=${M.oz}, OH=${M.oh.toFixed(2)};
void main(){ vec2 q=vec2(pos.x*OW*.5,OZ+OH*(pos.y*.5+.5)); L=spread>.5?vec2((pos.x-hole.x)/hole.z*OW*.5,OZ+OH*((pos.y-hole.y)/hole.w*.5+.5)):q; gl_Position=spread>.5?vec4(pos,0.,1.):view*vec4(bent(vec3(pane.x+q.x,pane.y+q.y,-${M.deep}+.034)),1.); }`;

export const ROOM_FS = `#define FAR_KNOWN
${NOISE}
in vec2 L; out vec4 o; uniform sampler2D night,lamp,screen,door,deep,movie,words,label,sub_; uniform vec4 subAt; uniform float subLod; uniform vec4 gain,power,has,hole; uniform vec3 at,eyeOf; uniform vec2 open_,off,pic,range,size,fit,lod,soft; uniform float hall,time,ev,shown,wet,ink,called,whole,dusty,seed,lift; uniform vec3 hc,hr,hu,fc,fr,fu,wc,wr,wu,gc,gr,gu;
${WATER}
// everything in the eye of the Blender camera: x right, y up, z into the room
float far_(vec2 u){ return 1./mix(1./range.y,1./range.x,textureLod(deep,u,0.).r); }
vec2 on(vec3 p){ return p.xy/(p.z*pic)*vec2(.5,-.5)+.5; }
// Past the edge of a thing he looks at a place the photograph never saw. If it can be seen on the other side of a narrow thing, that is it; else the ground behind goes on there: its depth in a straight line, its colour mirrored at the edge. e = one step of the depth picture along the line of sight, n = so far from the edge that it does not colour the ground, s = how far the place lies behind the edge
vec2 behind_(vec3 d,vec2 u,inout float z){ vec2 tx=2./vec2(textureSize(deep,0)), e=(on(at+d*(z*1.03-at.z))-on(at+d*(z*.97-at.z)))/tx; float el=length(e); if(el<.05) return u; e*=tx/el; if(far_(u-e*2.5)<z*1.06||far_(u+e*2.5)>z*.95) return u;
  float n=1.5+.8*exp2(soft.x), i1=1./far_(u-e*n), k=0., s=0., m=1., top=1./(range.y*1.04); vec2 et=e/tx, q=u, v=u; bool good=false;
  for(int j=0;j<5;j++){ q=on(at+d*(1./max(i1+k*(n+s),top)-at.z)); s=clamp(dot((q-u)/tx,et),0.,400.); float w=max(s,14.), i2=1./far_(u-e*(n+w)); k=abs(i2-i1)<.25*i1?(i1-i2)/w:0.; }
  z=max(z,1./max(i1+k*(n+s),top)); q=on(at+d*(z-at.z)); if(abs(far_(q)/z-1.)<.04) return q;
  for(int j=0;j<4;j++){ if(!good){ v=u-e*(n+s*m); vec2 r=min(v,1.-v); good=min(r.x,r.y)>.002&&abs(max(i1-k*s*m,top)*far_(v)-1.)<.12; if(!good) m*=.5; } } return v; }
// soft.x = how far the picture is out of focus (a level of the small copies), soft.y = how wide an edge gets by it. A small copy is looked at in four places, so that its steps are not seen
vec3 raw_(sampler2D t,vec2 u,float l){ if(soft.x<=0.) return textureLod(t,u,l).rgb; vec2 q=.5*exp2(l)/vec2(textureSize(t,0)); return .25*(textureLod(t,u+q,l).rgb+textureLod(t,u-q,l).rgb+textureLod(t,u+vec2(q.x,-q.y),l).rgb+textureLod(t,u+vec2(-q.x,q.y),l).rgb); }
vec3 light(sampler2D t,vec2 u,float g,float l){ return pow(raw_(t,u,l),vec3(2.2))*g; }
vec3 burn(vec3 m){ return m/(1.+.4*max(m.r,max(m.g,m.b))); }
void cut_(float A,float B,inout float a,inout float b){ if(B>1e-6) b=min(b,-A/B); else if(B<-1e-6) a=max(a,-A/B); else if(A>0.) b=a-1.; }
vec3 seen(vec2 v,float l){ vec2 q=(v-.5)*fit+.5; return all(lessThan(abs(q-.5),vec2(.5)))?pow(raw_(movie,q,l),vec3(2.2)):vec3(0.); }
// where the line meets a flat thing in the room: its own coordinates (-1 to 1) and the distance
vec3 flat_(vec3 d,vec3 c,vec3 r,vec3 u){ vec3 n=cross(r,u); float t=dot(c-at,n)/dot(d,n); vec3 q=at+d*t-c; return vec3(dot(q,r)/dot(r,r),dot(q,u)/dot(u,u),t+at.z); }
// the staircase behind the gap of the door: walls painted to the height of the hip, a floor of boards, steps that go up, one lamp. s0 = where the line of sight enters, e = its direction (right, up, away from the room)
vec3 stairs_(vec3 s0,vec3 e,float lu){ e+=vec3(1e-5); vec3 lo=vec3(-.74,-lu,-1.), hi=vec3(.74,lu+.42,2.7), t3=(mix(lo,hi,step(vec3(0.),e))-s0)/e; float t=min(t3.x,min(t3.y,t3.z)); vec3 h=s0+e*t, n=t==t3.z?vec3(0.,0.,-1.):t==t3.x?vec3(-sign(e.x),0.,0.):vec3(0.,-sign(e.y),0.);
  vec3 bulb=vec3(.0,lu-.02,1.35), b=bulb-h; float b2=dot(b,b), lam=max(dot(n,b),0.)/sqrt(b2)*1.5/(.22+b2)+.05, hip=smoothstep(-.02,.0,h.y+.12); vec3 c;
  if(n.y>.5){ c=vec3(.24,.17,.13)*(.75+.5*fract(floor(h.x*9.)*.37)); lam*=mix(.36,1.,smoothstep(.0,1.,h.z)); }   // the threshold lies in the shadow of the wall
   else if(n.y<-.5) c=vec3(.55); else if(n.z>-.5) c=mix(vec3(.13,.19,.17),vec3(.60,.61,.54),hip)*(1.-.6*smoothstep(.02,.0,abs(h.y+.12)))*(.85+.3*fbm(h.zy*3.)); else { float k=(h.y+lu)/.17, f=fract(k); c=abs(h.x)<.58?vec3(.30,.22,.17)*(mix(.35,1.,f)+1.4*smoothstep(.86,.97,f))*(1.-.06*floor(k)):vec3(.42,.43,.38); lam=lam*.8+.05; }
  vec3 w=bulb-s0; float al=dot(w,e)/dot(e,e), miss=length(w-e*al); return vec3(.86,1.,.90)*(c*lam*1.75+step(al,t)*(smoothstep(.055,.035,miss)*5.+.012/(miss*miss+.012))); }
// how far the thing at this place of the photograph stands from a flat wall
float off_(vec2 u,vec3 c,vec3 n){ float z=far_(u); return abs(dot(vec3((u-.5)*vec2(2.,-2.)*pic*z,z)-c,n)); }
// how far the line of sight goes until it meets something
float trace_(vec3 d){ float a=1./(range.x*.82), b=1./(range.y*1.04), last=1./a, z=last; bool hit=false;
  for(int i=0;i<28;i++){ if(!hit){ last=z; z=1./mix(a,b,(float(i)+1.)/28.); vec3 p=at+d*(z-at.z); if(z>far_(on(p))) hit=true; } }
  float lo=last, hi=z; for(int i=0;i<6;i++){ float m=(lo+hi)*.5; if(m>far_(on(at+d*(m-at.z)))) hi=m; else lo=m; } return hi; }
void main(){
  vec2 s=gl_FragCoord.xy/size*2.-1.; vec3 drop=vec3(0.); if(wet>0.){ PX=max(fwidth(L.x),fwidth(L.y)); SOFT=1.-wet; drop=water(L,time,seed*31.); drop.z*=smoothstep(0.,.35,wet); }
  // At rest before the very place of the camera the photograph itself is seen, with its own soft edges. As soon as he moves his head, the edge of a thing in front slides over the ground behind it; there one look for each point of the screen makes stairs, so there it is four looks.
  vec3 sum_=vec3(0.), d=vec3(0.), c=vec3(0.), glow=vec3(0.); vec2 u=vec2(0.); float z=0., z0=trace_(vec3(s*open_+off,1.)), there=0., page=1.25, looks=soft.x<=0.&&dot(at,at)>1e-7&&fwidth(z0)>.05*z0?4.:1., all_=0., z_=0.;
  for(int k=0;k<4;k++){ if(float(k)<looks){ vec2 o_=k==0?vec2(0.):k==1?vec2(.36,-.16):k==2?vec2(-.33,-.24):vec2(-.06,.38); if(k>0) s=(gl_FragCoord.xy+o_)/size*2.-1.;
  d=vec3(s*open_+off,1.); z=k==0?z0:trace_(d); u=on(at+d*(z-at.z)); vec2 rim_=min(u,1.-u); if(k==0){ vec2 e_=1.3*abs(open_/(pic*size)); vec4 n4=vec4(far_(u+vec2(e_.x,0.)),far_(u-vec2(e_.x,0.)),far_(u+vec2(0.,e_.y)),far_(u-vec2(0.,e_.y))); float hi_=max(max(n4.x,n4.y),max(n4.z,n4.w)), lo_=min(min(n4.x,n4.y),min(n4.z,n4.w)); if(soft.x<=0.&&dot(at,at)>1e-7&&hi_>lo_*1.05) looks=4.; }
  there=mix(smoothstep(-.004,.05,min(rim_.x,rim_.y)),1.,whole); u=clamp(behind_(d,u,z),vec2(.001),vec2(.999)); if(k==0) z_=z; vec3 P=at+d*(z-at.z);   // beside the photograph: the small one from the street, that lies under this one, stays
  glow=vec3(0.); if(has.x>.5){ page=mix(1.25,.6,smoothstep(.22,.75,dot(pow(textureLod(movie,vec2(.5),12.).rgb,vec3(2.2)),vec3(.21,.72,.07))));   // a white page would burn out, a dark film may shine
    vec2 g=clamp(vec2(dot(P-fc,fr)/dot(fr,fr),-dot(P-fc,fu)/dot(fu,fu))*.16+.5,vec2(.2),vec2(.8)); glow=mix(pow(textureLod(movie,vec2(.5),12.).rgb,vec3(2.2)),seen(g,lod.x+5.),.45); }
  vec3 own=light(screen,u,gain.z,soft.x)*power.z*(glow*1.7+.012); c=light(night,u,gain.x,soft.x)*power.x+light(lamp,u,gain.y,soft.x)*power.y+light(door,u,gain.w,soft.x)*power.w+own;
  if(hall>0.){ vec3 f=flat_(d,hc,hr,hu); if(f.z>0.&&abs(f.y)<1.06&&abs(f.x)<1.06){ float lr=length(hr), lu=length(hu); vec3 gx=hr/lr, gy=hu/lu, gz=cross(gx,gy), dr=raw_(door,u,soft.x); gz*=sign(dot(gz,d)); float there_=abs(dot(P-hc,gz))<.12?1.:0., white=min(dr.r,min(dr.g,dr.b)), open=smoothstep(mix(.70,.42,there_),mix(.86,.72,there_),white), past=step(1.02,max(abs(f.x),abs(f.y))); open*=1.-past;   // beside a thing that stands before the gap the depth is that of the thing: there only full white counts
    // At the rim of the gap a point of the photograph is half white, half the thing beside it. It takes that much staircase and that much of the thing: no bright line is left. The light on the thing itself is the one of its darker neighbour. Only white that lies in the opening itself counts, not a curtain in the light or the bright floor before it.
    if(soft.x<=0.&&white>.05){ vec2 t_=1./vec2(textureSize(door,0)); float most=0., least=white; vec3 dark=dr; for(int i=0;i<8;i++){ float a_=float(i)*.7854; vec2 e=vec2(cos(a_),sin(a_))*t_, uq=u+e*(i%2==0?1.9:1.3); vec3 q=textureLod(door,uq,0.).rgb; float w=min(q.r,min(q.g,q.b)); if(min(off_(uq,hc,gz),off_(u+e*4.5,hc,gz))<.07) most=max(most,w); if(w<least){ least=w; dark=q; } }
      float rim=smoothstep(.93,.98,most)*step(least,.90)*mix(1.,smoothstep(.45,.25,least),past), part=pow(clamp((white-least)/max(.985-least,.02),0.,1.),2.2); c-=(pow(dr,vec3(2.2))-pow(dark,vec3(2.2)))*gain.w*power.w*rim; open=mix(open,part*(1.-past),rim); }
    if(open>0.) c=mix(c,stairs_(vec3(clamp(f.xy,vec2(-.999),vec2(.999))*vec2(lr,lu),0.),vec3(dot(d,gx),dot(d,gy),dot(d,gz)),lu)*gain.w*power.w,open); } }
  if(has.x>.5){ vec3 f=flat_(d,fc,fr,fu); float e=has.w>.5?length(f.xy):max(abs(f.x),abs(f.y)); if(f.z>0.&&e<1.12+soft.y){ vec3 s3=raw_(screen,u,soft.x); float white=min(s3.r,min(s3.g,s3.b)), w=smoothstep(.52,.86,white);   // the screen itself is white in the picture of its own light, nothing else is: so the film ends exactly where a thing stands before it
      vec3 m=seen(clamp(f.xy,vec2(-.999),vec2(.999))*vec2(.5,-.5)+.5,lod.x+soft.x)*(1.-.10*dot(f.xy,f.xy)); float in_=smoothstep(1.02,.995,e); c=(c-own)*(1.-.955*w)+own*max(1.-mix(smoothstep(.25,.6,white),smoothstep(.06,.24,white),in_),.012)+burn(m*page)*power.z*w;   // the light it throws does not lie on the picture itself: black stays black
      if(subAt.w>0.){ vec2 q=(f.xy-vec2(0.,subAt.z))/max(subAt.xy,vec2(.001)); if(all(lessThan(abs(q),vec2(1.)))){ vec2 l=textureLod(sub_,q*vec2(.5,-.5)+.5,subLod).rg*w*subAt.w; c*=1.-.86*l.g; c=mix(c,min(c,vec3(.09)),l.g); c+=vec3(.78,.75,.68)*l.r; } }   // the word on the film: what stands before the film stands before the word too
    } }
  if(has.y>.5){ vec3 f=flat_(d,wc,wr,wu); if(ink<.5&&abs(f.z-z)<.045&&max(abs(f.x),abs(f.y))<1.085){ float lum=max(dot(c,vec3(.21,.72,.07)),.004), on_=smoothstep(.042,.022,f.z-z)*smoothstep(1.085,1.066,max(abs(f.x),abs(f.y))); c*=mix(1.,pow(clamp(.13/lum,1.,9.),.72),lift*on_); }   // a paper in a dark corner can still be read
    if(f.z>0.&&f.z<z+.07&&max(abs(f.x),abs(f.y))<1.){ float w=min(textureLod(words,f.xy*vec2(.5,-.5)+.5,lod.y+soft.x).r*1.3,1.); c*=ink>.5?1.+13.*w:1.-.93*w; } }
  if(called>0.){ vec3 f=flat_(d,gc,gr,gu); if(f.z>0.&&f.z<z+.16&&max(abs(f.x),abs(f.y))<1.) c+=vec3(.86,1.,.90)*textureLod(label,f.xy*vec2(.5,-.5)+.5,0.).r*called*(1.-min(soft.x*.5,1.)); }
  float w_=looks>1.?1./(1.+3.*max(c.r,max(c.g,c.b))):1.; sum_+=c*w_; all_+=w_; } } c=sum_/all_; z=z_;   // a lamp is so bright that one look of four would already be white: so each look counts by what the eye makes of it
  // the beam of the projector hangs in the dust between the lens and the picture
  if(has.z>.5){ vec3 n=cross(fr,fu), ap=fc-eyeOf, w0=at-eyeOf, sum=vec3(0.); float all=dot(ap,n), j=fract(52.9829189*fract(dot(gl_FragCoord.xy+fract(time)*vec2(37.,17.),vec2(.06711056,.00583715)))), t0=dot(w0,n)/all, t1=dot(d,n)/all, R1=dot(fr,fr)*1.06, R2=dot(fu,fu)*1.06, x0=dot(w0,fr)-t0*dot(ap,fr), x1=dot(d,fr)-t1*dot(ap,fr), y0=dot(w0,fu)-t0*dot(ap,fu), y1=dot(d,fu)-t1*dot(ap,fu), a_=max(.15-at.z,.1), b_=min(z,fc.z+.2)-at.z;
    // only the piece of the line of sight that lies inside the beam is counted, so nothing flickers
    cut_(x0-R1*t0,x1-R1*t1,a_,b_); cut_(-x0-R1*t0,-x1-R1*t1,a_,b_); cut_(y0-R2*t0,y1-R2*t1,a_,b_); cut_(-y0-R2*t0,-y1-R2*t1,a_,b_); cut_(.015-t0,-t1,a_,b_); cut_(t0-.995,t1,a_,b_); float step_=max(b_-a_,0.)/14.;
    if(step_>0.) for(int i=0;i<14;i++){ vec3 p=at+d*(a_+(float(i)+j)*step_); float t=dot(p-eyeOf,n)/all; if(t>.015&&t<.995){ vec3 q=eyeOf+(p-eyeOf)/t-fc; vec2 v=vec2(dot(q,fr)/dot(fr,fr),dot(q,fu)/dot(fu,fu)); float in_=smoothstep(1.06,.80,max(abs(v.x),abs(v.y))); if(in_>0.) sum+=in_*seen(clamp(v*vec2(.5,-.5)+.5,.02,.98),lod.x+6.)*min(1./(t*t),3.6)*(.35+1.3*fbm(p.xy*2.6+vec2(p.z*1.7+time*.021,time*-.013))); } } c+=sum*step_*dusty*power.z; }
  // a drop is a small lens: it holds the whole room, small and upside down
  if(drop.z>0.){ vec2 v=clamp(u+drop.xy*vec2(-.34,.34),vec2(.04),vec2(.96)); float l=clamp(log2(420./max(DROP,1.)),0.,6.); vec3 e=light(night,v,gain.x,l)*power.x+light(lamp,v,gain.y,l)*power.y+light(door,v,gain.w,l)*power.w+light(screen,v,gain.z,l)*power.z*(glow*1.7+.012); if(has.x>.5){ vec3 f=flat_(vec3((v-.5)*vec2(2.,-2.)*pic,1.),fc,fr,fu); float b_=clamp(9./max(DROP,1.),.15,.8); e=mix(e,seen(clamp(f.xy*vec2(.5,-.5)+.5,.1,.9),lod.x+5.)*page*power.z*.85,smoothstep(1.+b_,1.-b_,max(abs(f.x),abs(f.y)))); } c=mix(c,(e*.9+c*.2)*edge_(drop.xy)+vec3(.30,.38,.52)*spark_(drop.xy)*.14,drop.z*.9); }
  c*=1.-.15*dot(s,s)*whole;
  o=vec4(film(c*ev)+(h1(gl_FragCoord.xy+fract(time)*61.)-.5)*.016,shown*there);
}`;

// The depth picture has half the size of the photograph and hard steps at every edge. This draws it once for each room at the full size: near an edge the photograph says on which side a point lies, and where it says nothing the steps are at least rounded.
export const FINE_VS = `in vec2 pos; void main(){ gl_Position=vec4(pos,0.,1.); }`;
export const FINE_FS = `out vec4 o; uniform sampler2D deep,night,lamp,door; uniform vec2 full,range;
vec3 g_(vec2 u,float l){ const vec3 w=vec3(.35,.45,.20); return vec3(dot(textureLod(night,u,l).rgb,w),dot(textureLod(lamp,u,l).rgb,w),dot(textureLod(door,u,l).rgb,w)); }
void main(){
  vec2 u=gl_FragCoord.xy/full, lo=vec2(textureSize(deep,0)), c=u*lo-.5; ivec2 b=ivec2(floor(c+.5)), last=textureSize(deep,0)-1; float v[25], w[25]; vec3 g[25]; float mn=2., mx=-1.;
  for(int i=0;i<25;i++){ ivec2 q=clamp(b+ivec2(i%5-2,i/5-2),ivec2(0),last); float k=texelFetch(deep,q,0).r; vec2 e=vec2(q)-c; v[i]=k; w[i]=exp(-dot(e,e)*.42); g[i]=g_((vec2(q)+.5)/lo,1.); mn=min(mn,k); mx=max(mx,k); }
  float mid=(mn+mx)*.5, up=2., down=-1.; for(int i=0;i<25;i++){ if(v[i]>mid) up=min(up,v[i]); else down=max(down,v[i]); }
  float y=textureLod(deep,u,0.).r, back=1./range.y, front=1./range.x, jump=(up-down)*(front-back)/mix(back,front,mx);
  if(jump>.035&&up-down>.4*(mx-mn)){   // two things meet here. A point that is half the thing and half the ground goes with the thing: it is its soft edge, and on the ground it would stay behind as a bright line
    float A=0., B=0., va=0., vb=0.; vec3 ga=vec3(0.), gb=vec3(0.); for(int i=0;i<25;i++){ if(v[i]>mid){ A+=w[i]; va+=w[i]*v[i]; ga+=w[i]*g[i]; } else { B+=w[i]; vb+=w[i]*v[i]; gb+=w[i]*g[i]; } }
    float part=A/(A+B); vec3 da=ga/max(A,1e-4), db=gb/max(B,1e-4), df=da-db; float dd=dot(df,df), says=clamp(dot(g_(u,0.)-db,df)/max(dd,1e-5),0.,1.), sure=dd/(dd+.0025)*smoothstep(.04,.22,part)*smoothstep(.96,.80,part); y=mix(part,says,sure)>mix(.5,.14,sure)?va/max(A,1e-4):vb/max(B,1e-4); }
  o=vec4(y,y,y,1.); }`;

/** The opening in the wall behind the leaf of the door, that stands ajar by 0.2 (kit.py, way): the walls stand along the axes, so the leaf tells where its wall is and on which side it hangs. */
export function gapOf([a, b, c, d]) {
  const r = [0, 1, 2].map((i) => (b[i] + c[i] - a[i] - d[i]) / 4), u = [0, 1, 2].map((i) => (a[i] + b[i] - c[i] - d[i]) / 4), m = [0, 1, 2].map((i) => (a[i] + b[i] + c[i] + d[i]) / 4), w = Math.hypot(...r), k = Math.abs(r[0]) > Math.abs(r[1]) ? 0 : 1, X = [0, 0, 0], Y = [0, 0, 0]; X[k] = Math.sign(r[k]); Y[1 - k] = k ? Math.sign(m[0]) : 1;
  const hangs = -Math.sign(r[1 - k] * Y[1 - k]) || 1, mid = m.map((v, i) => v + X[i] * hangs * w * (1 - Math.cos(0.2)) + Y[i] * (0.063 + w * Math.sin(0.2))); return [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([p, q]) => mid.map((v, i) => v + p * w * X[i] + q * u[i]));
}
/** The numbers of a packed room in the eye of its camera. */
export function measure(info) {
  const f = unit(sub(info.look, info.eye)), r = unit(cross(f, [0, 0, 1])), u = cross(r, f), into = (p) => { const q = sub(p, info.eye); return [dot(q, r), dot(q, u), dot(q, f)]; }, [w, h] = info.size, t = Math.tan(info.fov * Math.PI / 360), pic = info.axis === "x" ? [t, t * h / w] : [t * w / h, t];
  const flat = (q) => { if (!q) return null; const [a, b, c, d] = q.map(into), mid = [0, 1, 2].map((i) => (a[i] + b[i] + c[i] + d[i]) / 4); return { c: mid, r: [0, 1, 2].map((i) => (b[i] + c[i] - a[i] - d[i]) / 4), u: [0, 1, 2].map((i) => (a[i] + b[i] - c[i] - d[i]) / 4) }; };
  return { pic, range: [info.near, info.far], screen: flat(info.spots.screen), words: flat(info.spots.words), door: flat(info.spots.door), gap: info.spots.door ? flat(gapOf(info.spots.door)) : null, lens: info.spots.lens ? into(info.spots.lens) : null, gain: ["night", "lamp", "screen", "door"].map((n) => (info.gain && info.gain[n]) || 0), ink: info.ink === "light" ? 1 : 0, turn: { eye: info.eye, r, u, f }, round: info.shape ? 1 : 0, mix: info.mix || [1, 1, 1, 1], red: !!info.red };
}
/** The visitor outside, in the eye of the room's camera: where he stands (x to the right, y above the middle of the pane, z = metres before the glass, negative) and which way is straight ahead.
 *  The middle of the pane is 1.65 m above the floor of every room (PASS in room.py), so the photograph from the street and the one of the room lie exactly on each other. */
export function outside({ eye, r, u, f }, [x, y, z]) { const w = sub([x, z, 1.65 + y], eye), n = [0, 1, 0]; return { at: [dot(w, r), dot(w, u), dot(w, f)], off: [dot(n, r) / dot(n, f), dot(n, u) / dot(n, f)] }; }
/** How much of the picture a screen of this shape shows, so that nothing outside of it is ever seen: it covers, with a little left for moving. */
export const opening = (pic, aspect, spare = 0.93) => { const w = pic[0], h = pic[1]; return aspect > w / h ? [w * spare, w * spare / aspect] : [h * spare * aspect, h * spare]; };
/** Where a point of a flat thing stands on the screen, -1 to 1; for the real link that lies on the door. */
export const place = (p, at, open, off = [0, 0]) => { const q = sub(p, at); return [(q[0] / q[2] - off[0]) / open[0], (q[1] / q[2] - off[1]) / open[1]]; };
/** The four corners of a flat thing on the screen: [left, bottom, right, top], -1 to 1. */
export function bounds(flat, at, open, off) { const q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => place([0, 1, 2].map((i) => flat.c[i] + a * flat.r[i] + b * flat.u[i]), at, open, off)); return [Math.min(...q.map((p) => p[0])), Math.min(...q.map((p) => p[1])), Math.max(...q.map((p) => p[0])), Math.max(...q.map((p) => p[1]))]; }
/** Does the line through this point of the screen (-1 to 1) meet the flat thing? */
export function meets(flat, s, at, open, off = [0, 0], more = 1) { const d = [s[0] * open[0] + off[0], s[1] * open[1] + off[1], 1], n = cross(flat.r, flat.u), t = dot(sub(flat.c, at), n) / dot(d, n); if (!(t > 0)) return false; const q = [0, 1, 2].map((i) => at[i] + d[i] * t - flat.c[i]); return Math.abs(dot(q, flat.r) / dot(flat.r, flat.r)) < more && Math.abs(dot(q, flat.u) / dot(flat.u, flat.u)) < more; }
/** To look at one thing from near: the opening and the turn with which it fills this share of the screen, never farther than the picture reaches. */
export function near(flat, pic, open, share = 0.94) {
  const c = [flat.c[0] / flat.c[2], flat.c[1] / flat.c[2]], w = Math.hypot(...flat.r) / flat.c[2], h = Math.hypot(...flat.u) / flat.c[2], k = Math.min(1, Math.max(w / share / open[0], h / share / open[1])), o = [open[0] * k, open[1] * k];
  return { open: o, off: [0, 1].map((i) => Math.min(Math.max(c[i], -pic[i] + o[i]), pic[i] - o[i])) };
}
