// What is not stone: the rooms behind the panes seen from outside, the wet street, the haze round the lights, the rain.
import { BEND, M, NOISE } from "./wall.js";

// Water on the pane, for the pane seen from outside and for the way through it.
export const WATER = `// Water on the pane: beads that sit, and drops that run in jerks and leave a trail of small ones. Gives where in its drop a point lies (xy, -1 to 1) and how much water there is (z).
// PX = metres for one point of the screen, SOFT = how far the drops are out of focus (0 to 1), DROP = the radius of the drop just met, in points: what is smaller than a point is not drawn at all.
float PX=.002, SOFT=0., DROP=1.;
vec3 bead(vec2 p,float n,float size,float full){ p*=n; vec2 c=floor(p), f=fract(p)-.5; float r=h1(c), s=h1(c+17.3); if(r>full) return vec3(0.); vec2 o=(vec2(h1(c+3.1),h1(c+7.7))-.5)*.5, d=(f-o)*vec2(1.,.84+.16*s); d.x*=1.+.35*(d.y+.2)*s; float R=size*(.34+.66*s*s), l=length(d), px=PX*n, e=clamp(max(px*1.6,R*.16)+SOFT*R*.8,.0,R*.95); float a=smoothstep(R,R-e,l)*smoothstep(.7,2.,R/px)*(1.-.5*SOFT); if(a>0.) DROP=R/px; return vec3(d/R,a); }
vec3 runs(vec2 p,float t){ float k=floor(p.x), r=h1(vec2(k,5.)); if(r>.5) return vec3(0.); float sp=.10+.22*h1(vec2(k,9.)), y=p.y+t*sp+.09*sin(t*sp*9.+r*40.), c=floor(y/5.), v=y-c*5.-2.5, x=p.x-k-.5-(h1(vec2(k,c))-.5)*.5-.06*sin(p.y*2.1+r*30.); vec2 d=vec2(x,v*(v>0.?.34:.95)); float px=PX*8., R=.13+.09*h1(vec2(c,k)), l=length(d), a=smoothstep(R,R-clamp(max(px*1.6,R*.18)+SOFT*R*.8,.0,R*.95),l); if(a>0.){ DROP=R/px; return vec3(d/R,a*smoothstep(.7,2.,R/px)); } float w=.045, tr=smoothstep(w+px,w*.4,abs(x))*smoothstep(0.,.3,v)*smoothstep(2.3,.6,v); DROP=max(1.,w/px); return vec3(x/w*tr,0.,tr*.45*(1.-SOFT)); }
vec3 water(vec2 l,float t,float k){ vec2 g=l+vec2(0.,k); vec3 w=runs(g*vec2(9.,7.),t); if(w.z<.3){ vec3 b=bead(g,15.,.36,.40); if(b.z<=0.) b=bead(g+.37,34.,.34,.42); if(b.z>w.z) w=b; } return w; }
// what a drop does to the light it gathers: dark at its edge, a small spark of the street on its shoulder
float edge_(vec2 d){ float r=dot(d,d); return 1.-.62*smoothstep(.35,1.05,r); }
float spark_(vec2 d){ return smoothstep(.34,.10,length(d-vec2(-.34,.42)))*smoothstep(3.,7.,DROP)*(1.-SOFT); }`;

export const PANE_VS = `${BEND}
in vec2 pos; in vec3 cell; in vec4 lamp; in vec4 kind; in vec3 home; in vec4 screen_; out vec3 P,W; out vec2 L; out vec4 lit; flat out vec4 K; flat out float seed; flat out vec3 A; flat out vec4 S;
void main(){ A=home; S=screen_; L=pos; P=vec3(pos,-${M.deep}+.03)+vec3(cell.xy,0.); lit=lamp; K=kind; seed=cell.z; W=bent(P); gl_Position=view*vec4(W,1.); }`;

// The room from outside: a real box behind the pane, hit by the visitor's own line of sight, so it moves rightly when he passes.
// kind: x = picture cell in the sheet (-1 none), y = curtain, z = how much brighter or darker the photograph has to be, w = warmer because he was there
export const PANE_FS = `#define FAR_KNOWN
${NOISE}
in vec3 P,W; in vec2 L; in vec4 lit; flat in vec4 K; flat in float seed; flat in vec3 A; flat in vec4 S; uniform vec4 pages,reel; uniform vec2 soft; uniform sampler2D roomC,roomD,roomS,movie; uniform vec3 eye; uniform float time,bend,rain,ev; uniform vec4 sheet; uniform sampler2D films; out vec4 o;
const float B=${M.bay.toFixed(1)}, F=${M.floor}, OW=${M.ow}, OZ=${M.oz}, OH=${M.oh.toFixed(2)};
vec3 back(vec3 n,float x){ float a=x*bend, s=sin(a), c=cos(a); return vec3(c*n.x+s*n.z, n.y, -s*n.x+c*n.z); }
${WATER}
// The real room: Blender photographed it from the street (room.py, view=pass; atlas.py), with its depth. A.x = which picture, A.y = how much of it is there, S = where its film hangs. A.z = 1, and up to 2 when he comes to this very window: then it has the light of the room itself and the living film runs in it
vec2 cell_(vec2 u,float m){ vec2 g=pages.xy; return (vec2(mod(A.x,g.x),floor(A.x/g.x))+clamp(u,vec2(m),vec2(1.-m)))/g; }
vec2 on_(vec3 p){ return p.xy/(p.z*vec2(${(1.25 / 4.5 * 300 / 508).toFixed(5)},${(1.25 / 4.5).toFixed(5)}))*vec2(.5,-.5)+.5; }
float deep_(vec2 u){ return 4.4+7.6*(1.-textureLod(roomD,cell_(u,.006),0.).r); }
vec3 look_(vec2 u,vec3 mean,float lod){ float k=min(.12,.004*exp2(lod)); vec2 c=cell_(u,k), q=.5*exp2(lod)/vec2(222.,376.); vec3 t=lod<.8?textureLod(roomC,c,lod).rgb:.25*(textureLod(roomC,cell_(u+q,k),lod).rgb+textureLod(roomC,cell_(u-q,k),lod).rgb+textureLod(roomC,cell_(u+vec2(q.x,-q.y),k),lod).rgb+textureLod(roomC,cell_(u+vec2(-q.x,q.y),k),lod).rgb); return t*t*1.6+mean*textureLod(roomS,c,0.).r*1.3; }
// From steep below he would only see ceilings. The photograph reaches so far to the sides; a line of sight bends back into it, the more the steeper it is, so every window shows its room.
vec4 film_(vec2 u){ vec2 f=(u-S.xy)/S.zw; float w=S.z*.5906/max(S.w,.001); if(w>1.2||w<.8) return vec4(f,max(abs(f.x),abs(f.y)),1.); vec2 q=vec2(f.x,f.y*1.778/w); return vec4(q,length(f),step(abs(q.y),1.)); }
vec3 living(vec2 f,float l){ float k=reel.x/max(S.z*.5906/max(S.w,.001),.01); vec2 fit=abs(log(k))<.12?(k>1.?vec2(1./k,1.):vec2(1.,k)):(k>1.?vec2(1.,k):vec2(1./k,1.)); vec2 q=vec2(f.x,f.y)*.5*fit; vec2 j=.5*exp2(l)/vec2(textureSize(movie,0)); q+=.5; return all(lessThan(abs(q-.5),vec2(.5)))?pow(.25*(textureLod(movie,q+j,l).rgb+textureLod(movie,q-j,l).rgb+textureLod(movie,q+vec2(j.x,-j.y),l).rgb+textureLod(movie,q+vec2(-j.x,j.y),l).rgb),vec3(2.2)):vec3(0.); }
vec2 real_(vec3 d,float far){ vec3 p=vec3(L.x-B*.5,L.y-OZ-OH*.5,4.5), v=vec3(d.xy,-d.z)/max(-d.z,.12); vec2 most=mix(vec2(.105,.07),vec2(3.),smoothstep(8.,4.6,far)), own=p.xy/4.5, off=v.xy-own; off/=sqrt(1.+off*off/(most*most)); v.xy=own+off; float a=0., b=7.2, s=0.; bool hit=false; for(int i=0;i<12;i++){ if(!hit){ a=s; s=7.2*(float(i)+1.)/12.; vec3 q=p+v*s; if(q.z>deep_(on_(q))){ hit=true; b=s; } } } for(int i=0;i<4;i++){ float m=(a+b)*.5; vec3 q=p+v*m; if(q.z>deep_(on_(q))) b=m; else a=m; } return on_(p+v*b); }
void main(){
  vec3 R=normalize(W-eye); float far=length(W-eye); LOD=max(0.,log2(far*.12)); vec3 d=back(R,P.x), Vn=-d; float near=smoothstep(17.,6.,far)*rain; PX=max(fwidth(L.x),fwidth(L.y)); vec3 wet=vec3(0.); if(near>0.){ wet=water(L,time,seed*31.); wet.z*=near; } vec3 lens=lit.rgb*.16; float r1=fract(seed*7.31), r2=fract(seed*13.7), r3=fract(seed*29.3), r4=fract(seed*53.9);
  float deep=3.2+1.6*r1; vec3 lo=vec3(.02,.0,-deep), hi=vec3(B-.02,F-.35,0.), p=vec3(L,0.); vec3 t3=max((lo-p)/d,(hi-p)/d); float t=min(t3.x,min(t3.y,t3.z)); vec3 q=p+d*t;
  vec3 n=t==t3.z?vec3(0.,0.,1.):t==t3.x?vec3(-sign(d.x),0.,0.):vec3(0.,-sign(d.y),0.);
  vec3 paper=mix(vec3(.25,.235,.21),mix(vec3(.16,.19,.175),vec3(.13,.15,.18),step(.6,r3)),step(.45,r2)); vec2 u=abs(n.x)>.5?q.zy:abs(n.y)>.5?q.xz:q.xy; vec3 col=paper*(.6+.6*fbm(u*1.6+seed*40.)); col*=1.-.25*step(.5,fract(u.x*(3.+4.*r4)))*step(abs(n.y),.5); if(n.y>.5) col=vec3(.085,.068,.055)*(.6+.7*vn(u*vec2(9.,1.2)));
  // furniture as dark standing shapes: a wardrobe, a table, somebody's shelf
  float cut=0.; for(int i=0;i<3;i++){ float fi=float(i), a=fract(seed*(17.+fi*9.)), zc=-deep*(.35+.5*fract(a*5.7)), tt=(zc-p.z)/d.z; if(tt<=0.||tt>t) continue; vec3 s=p+d*tt; float cx=.3+a*2.4, w=.18+.4*fract(a*11.), h=.55+1.35*fract(a*23.); if(abs(s.x-cx)<w&&s.y<h){ t=tt; q=s; n=vec3(0.,0.,1.); col=vec3(.040,.034,.031)*(.6+.8*vn(s.xy*8.)); cut=1.; } }
  vec3 lampAt=vec3(.6+1.8*r4,1.5+1.2*r3,-deep*(.35+.3*r1)), e=lampAt-q; float e2=dot(e,e); vec3 light=lit.rgb*(max(dot(n,e)/sqrt(e2),0.)*2.2/(e2+.25)+.10), c=col*light;
  vec3 pl=lampAt-p; float along=dot(pl,d), miss=length(pl-d*along); float seen=step(along,t+.1); c+=lit.rgb*seen*(smoothstep(.1,.05,miss)*3.2+.012/(miss*miss+.02));
  // a film runs on the far wall and lights the room
  if(K.x>=0.){ vec2 g=sheet.xy, ce=vec2(mod(K.x,g.x),floor(K.x/g.x)), mid=(vec2(.5)+ce)/g; vec3 mean=textureLod(films,mid,6.).rgb; float beat=.75+.25*vn(vec2(time*2.3,seed*90.)); c=c*.35+col*mean*beat*1.6*max(.25,n.z)/(1.+.12*t*t);
    vec2 s=(q.xy-vec2(B*.5,1.62))/vec2(1.12,.63); if(cut<.5&&n.z>.5&&all(lessThan(abs(s),vec2(1.)))){ vec2 v=clamp(s*.5+.5,.01,.99); v.y=1.-v.y; c=textureLod(films,(ce+v)/g,max(0.,log2(far*.13))).rgb*1.9*beat; } }
  if(A.y>.0){ vec2 u, g=sheet.xy, ce=vec2(mod(K.x,g.x),floor(K.x/g.x)); vec3 mean=vec3(0.); float beat=.8+.2*vn(vec2(time*2.3,seed*90.)); if(K.x>=0.) mean=textureLod(films,(vec2(.5)+ce)/g,6.).rgb*beat; else mean=vec3(.35,.38,.40); float close=clamp(A.z-1.,0.,1.), sx=soft.x*close, sy=soft.y*close; vec3 own=mix(lit.rgb/max(max(lit.r,lit.g),max(lit.b,.2)),vec3(1.),close)*K.z; u=real_(d,far); float w_=sx>0.?exp2(sx)/max(S.z*222.,1.):0.; vec2 over=max(abs(u-.5)-.5,0.); vec3 r=look_(u,mean,max(0.,log2(far*.13))+sx)*own*exp(-(over.x+over.y)*9.); vec4 f=film_(u); if(K.x>=0.&&f.z<1.+w_) r=mix(r,textureLod(films,(ce+clamp(f.xy*.5+.5,vec2(.01+.03*close),vec2(.99-.03*close)))/g,max(0.,log2(far*.13))+sx).rgb*1.8*beat*f.w+.006,sx>0.?smoothstep(1.+w_,1.-w_,f.z):1.); if(reel.y*close>0.&&f.z<1.+w_){ float bright=dot(pow(textureLod(movie,vec2(.5),12.).rgb,vec3(2.2)),vec3(.21,.72,.07)); vec3 m=living(clamp((u-S.xy)/S.zw,vec2(-.999),vec2(.999)),max(0.,log2(reel.z*PX/(2.72*S.z)))+sy)*mix(1.25,.6,smoothstep(.22,.75,bright)); r=mix(r,m/(1.+.4*max(m.r,max(m.g,m.b)))*reel.w,reel.y*close*(sx>0.?smoothstep(1.+w_,1.-w_,f.z):1.)); }
    // a drop is a small lens: it holds the whole room, small and upside down
    if(wet.z>0.){ vec2 q2=u+wet.xy*vec2(-.42,.42); float l2=clamp(log2(150./max(DROP,1.)),0.,4.5); lens=look_(q2,mean,l2)*own; f=film_(q2); if(K.x>=0.){ float b_=clamp(7./max(DROP,1.),.12,.8); lens=mix(lens,textureLod(films,(ce+clamp(f.xy*.5+.5,vec2(.12),vec2(.88)))/g,clamp(l2,2.,5.)).rgb*1.3*beat,smoothstep(1.+b_,1.-b_,f.z)); } }
    c=mix(c,r,A.y); }
  c*=lit.a;
  // half a curtain, breathing a little
  float side=step(.5,r2), w=K.y*OW*(1.+.05*sin(time*.5+seed*50.))*(1.-clamp(A.z-1.,0.,1.)), x=(L.x-(B-OW)*.5), cx=side>.5?x:OW-x; if(cx<w){ float f=.5+.30*sin(cx*88.+sin(L.y*2.+time*.4+seed*9.)*1.3)+.20*sin(cx*203.+L.y*1.3+seed*20.); c=mix(c,lit.rgb*lit.a*mix(vec3(.42,.40,.37),vec3(.20,.25,.25),step(.72,r3))*(.13+.20*f)*smoothstep(0.,.4,w-cx+.25),.90*smoothstep(0.,.012+.02*f,w-cx)); }
  // the glass: old, wet, with a bit of the night in it
  float fog=smoothstep(.5,0.,min(L.y-OZ,1.))*.35*fbm(L*5.+seed*9.); c=mix(c,lit.rgb*lit.a*.10,fog*.7*(1.-wet.z)); c=mix(c,(lens*lit.a*.85+c*.25)*edge_(wet.xy),wet.z*.9)+vec3(.30,.38,.52)*spark_(wet.xy)*wet.z*.16;
  float fr=.04+.96*pow(1.-max(Vn.z,0.),5.); c=mix(c,vec3(.018,.025,.04)*(1.+.6*fbm(L*2.+seed*30.)),fr*.8+.02); c*=mix(vec3(1.),vec3(1.22,1.06,.86),K.w*(1.-clamp(A.z-1.,0.,1.)));
  float haze=1.-exp(-far*.006); c=mix(c,vec3(.010,.013,.02),haze); o=vec4(film(c*ev)+(h1(gl_FragCoord.xy+fract(time)*61.)-.5)*.012,1.);
}`;

export const GLOW_VS = `${BEND}
in vec2 pos; in vec3 cell; in vec4 lamp; out vec2 q; out vec4 lit; uniform vec2 px; void main(){ q=pos; lit=lamp; vec4 c=view*vec4(bent(vec3(cell.x+${M.bay / 2},cell.y+${M.oz + M.oh / 2},.35)),1.); gl_Position=c+vec4(pos*vec2(3.1,3.4)*px,0.,0.); }`;
export const GLOW_FS = `${NOISE}
in vec2 q; in vec4 lit; uniform float ev,time; out vec4 o; void main(){ float r=dot(q,q), g=exp(-r*3.6)*(1.-smoothstep(.75,1.,r)); vec3 c=lit.rgb*lit.a*g*.055*ev; o=vec4(c+(h1(gl_FragCoord.xy+fract(time)*37.)-.5)*.004*g,0.); }`;

export const STREET_VS = `uniform mat4 view; in vec2 pos; out vec3 W; void main(){ W=vec3(pos.x,0.,pos.y); gl_Position=view*vec4(W,1.); }`;
export const STREET_FS = `${NOISE}
in vec3 W; uniform vec3 eye; uniform float time,bend,rain,ev; uniform vec4 grid; uniform sampler2D lights,road0,road1; uniform vec4 lie0,lie1; uniform vec2 lit_; out vec4 o;
// a word that lies on the wet road as light, long like the letters that are painted on a road, so that it reads rightly from where he stands; the drops shake it a little. lie = its middle (x, z) and half its size
float lies(sampler2D t,vec4 at,vec2 sh){ vec2 u=(W.xz+sh-at.xy)/max(at.zw,vec2(.001)); float l=texture(t,u*.5+.5,-.7).r; return at.z>0.&&all(lessThan(abs(u),vec2(1.)))?l:0.; }
// a wet road draws every light out into a long upright streak: narrow across, long towards the visitor
vec3 streak(vec2 cell,float rough){ vec3 s=vec3(0.); float c=floor(cell.x), g=floor(cell.y), tall=.26+rough*1.7, x=abs(cell.x-c-.5), wide=.13+rough*.12; for(int i=-2;i<=2;i++){ float f=g+float(i), d=(cell.y-f-.52)/tall; s+=textureLod(lights,vec2(c+.5,clamp(f,0.,grid.y-1.)+.5)/grid.xy,0.).rgb*exp(-d*d)*step(0.,f)*step(f,grid.y-1.); } return s*(.26/tall+.25)*smoothstep(wide+.09,wide-.07,x); }
void main(){
  vec3 d=normalize(W-eye); float far=length(W-eye); vec2 q=W.xz; float pud=smoothstep(.42,.62,fbm(q*.35+2.)); vec2 st=q/vec2(.34,.24); st.x+=.5*mod(floor(st.y),2.); vec2 f=min(fract(st),1.-fract(st)); float joint=smoothstep(0.,.13,min(f.x,f.y)); float up=mix(.055,.012,pud);
  vec2 rip=vec2(vn(q*9.+time*1.7)-.5,vn(q*9.-time*1.5+7.)-.5)*rain; vec2 cel=floor(q*2.2), fc=fract(q*2.2)-.5; float ph=fract(time*.9+h1(cel)*7.), rr=length(fc-(vec2(h1(cel+3.),h1(cel+9.))-.5)*.5); float ring=sin((rr-ph*.45)*60.)*exp(-pow((rr-ph*.45)*16.,2.))*(1.-ph)*rain; vec3 n=normalize(vec3(((fbm(q*6.)-.5)*up*3.+(fbm(q*.9+5.)-.5)*.10)+rip.x*.05+ring*.10*pud,1.,(fbm(q*6.+31.)-.5)*up*3.+rip.y*.05+ring*.10*pud)); vec3 r=reflect(d,n); r.y=abs(r.y);
  // where does the mirrored line of sight meet the wall?
  vec2 hit; if(bend<1e-5){ float t=-W.z/min(r.z,-1e-3); hit=vec2(W.x+r.x*t,r.y*t); if(r.z>=0.) hit=vec2(-1e4); } else { float R=1./bend; vec2 c=vec2(W.x,W.z-R), e=normalize(r.xz); float b=dot(c,e), s=b*b-dot(c,c)+R*R, t=-b+sqrt(max(s,0.)); vec2 h=c+e*t; hit=vec2(atan(h.x,-h.y)*R,r.y/max(length(r.xz),1e-3)*t); if(h.y>0.) hit=vec2(-1e4); }
  vec2 cell=vec2((hit.x-grid.z)/${M.bay.toFixed(1)},(hit.y-${M.base})/${M.floor}); float rough=mix(.62,.10,pud), behind=bend<1e-5?-W.z:length(vec2(W.x,W.z-1./bend))-1./bend, house=smoothstep(-1.6,.6,cell.x)*smoothstep(grid.x+1.6,grid.x-.6,cell.x)*smoothstep(1.5,0.,behind); vec3 m=streak(clamp(cell,vec2(0.),grid.xy-.001),rough)*step(0.,cell.x)*step(cell.x,grid.x)*step(-.6,cell.y)*step(cell.y,grid.y+.6);
  float fr=.03+.97*pow(1.-max(dot(-d,n),0.),5.); vec3 col=mix(vec3(.012,.012,.014),vec3(.028,.028,.031),fbm(q*3.))*mix(.5,1.,joint); vec3 c=col*vec3(.3,.4,.62)*.06+m*fr*mix(.6,1.25,pud)*mix(.8,1.,joint)+vec3(.012,.017,.028)*fr*mix(.12,1.,house); { vec2 sh=rip*vec2(.045,.20)+ring*pud*vec2(.01,.06); float l=lies(road0,lie0,sh)*lit_.x+lies(road1,lie1,sh)*lit_.y; c+=vec3(1.,.93,.80)*l*mix(.62,1.,pud)*mix(.70,1.,joint)*(.8+.4*fbm(q*5.+9.))*.42; } float haze=1.-exp(-far*.006); c=mix(c,vec3(.010,.013,.02),haze); c=mix(c,vec3(.0011,.0013,.0018),(1.-house)*smoothstep(3.,13.,far)); o=vec4(film(c*ev)+(h1(gl_FragCoord.xy+fract(time)*61.)-.5)*.012,1.);
}`;

// Rain between him and the wall: thin lines that are only seen where light is behind them.
export const RAIN_VS = `uniform mat4 view; uniform vec3 eye; uniform float time,rain; in vec2 pos; in vec4 drop; out float a; out vec2 q;
void main(){ float dist=1.6+drop.z*drop.z*17., sp=8.5+drop.w*3.5; vec3 c=eye+vec3((drop.x-.5)*dist*2.6,0.,-dist); c.y=eye.y+(fract(drop.y-time*sp/22.+floor(eye.y)*0.)-.5)*22.; vec3 fall=normalize(vec3(.07,-1.,.02)), side=normalize(cross(fall,vec3(0.,0.,1.))); vec3 p=c+fall*pos.y*(.22+.16*drop.w)+side*pos.x*(.0013+.00052*dist); a=rain*(.35+.65*drop.w)/(1.+dist*.10); q=pos; gl_Position=view*vec4(p,1.); }`;
export const RAIN_FS = `in float a; in vec2 q; out vec4 o; void main(){ float k=(1.-abs(q.x))*(1.-q.y*q.y)*a; o=vec4(vec3(.42,.50,.62)*k*.075,0.); }`;
