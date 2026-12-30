// The wall: real stone, iron and frames, one bay repeated for every window, bent round the visitor on a PC.
// Same measures as tools/windows/wall.py (metres). Here x runs along the wall, y goes up, z comes towards the visitor; the face of the wall is z=0.
export const M = { bay: 3, floor: 3.7, base: 1.1, ow: 1.36, oh: 2.3, oz: 0.72, deep: 0.46 };

export class Boxes {
  constructor() { this.p = []; this.n = []; this.m = []; this.i = []; this.made = []; }
  /** m: 0 brick, 1 cut stone, 2 iron, 3 painted wood. skip: sides nobody can see, as a string of f b l r t u. */
  box(x0, x1, y0, y1, z0, z1, m, skip = "b") {
    this.made.push([x0, x1, y0, y1, m]); const c = []; for (const z of [z0, z1]) for (const y of [y0, y1]) for (const x of [x0, x1]) c.push([x, y, z]);
    const q = { f: [[0, 0, 1], [4, 5, 7, 6]], b: [[0, 0, -1], [1, 0, 2, 3]], l: [[-1, 0, 0], [0, 4, 6, 2]], r: [[1, 0, 0], [5, 1, 3, 7]], t: [[0, 1, 0], [6, 7, 3, 2]], u: [[0, -1, 0], [0, 1, 5, 4]] };
    for (const k in q) { if (skip.includes(k)) continue; const a = this.p.length / 3; for (const v of q[k][1]) { this.p.push(...c[v]); this.n.push(...q[k][0]); this.m.push(m); } this.i.push(a, a + 1, a + 2, a, a + 2, a + 3); }
    return this;
  }
  parts() { return [[new Float32Array(this.p), 3], [new Float32Array(this.n), 3], [new Float32Array(this.m), 1]]; }
  index() { return new Uint32Array(this.i); }
}

/** One bay with its opening; the origin is its lower left corner on the face of the wall. ledge = the stone band under it. */
export function bay(ledge = true) {
  const b = new Boxes(), { bay: B, floor: F, ow, oh, oz, deep } = M, l = (B - ow) / 2, r = l + ow, lo = oz, hi = oz + oh, mid = (l + r) / 2, d = -deep;
  b.box(0, l, 0, F, d, 0, 0, "bltu").box(r, B, 0, F, d, 0, 0, "brtu").box(l, r, 0, lo, d, 0, 0, "blru").box(l, r, hi, F, d, 0, 0, "blrt");
  b.box(l - 0.16, r + 0.16, lo - 0.11, lo, d, 0.17, 1).box(l - 0.2, r + 0.2, hi + 0.04, hi + 0.3, 0, 0.13, 1).box(l - 0.27, r + 0.27, hi + 0.3, hi + 0.38, 0, 0.24, 1).box(l - 0.14, l, lo, hi + 0.04, 0, 0.07, 1).box(r, r + 0.14, lo, hi + 0.04, 0, 0.07, 1);
  if (ledge) band(b);
  const z = d + 0.02, y = d + 0.08; for (const q of [[l, l + 0.07, lo, hi], [r - 0.07, r, lo, hi], [l, r, lo, lo + 0.09], [l, r, hi - 0.07, hi], [l, r, hi - 0.66, hi - 0.6], [mid - 0.232, mid - 0.202, hi - 0.6, hi], [mid + 0.202, mid + 0.232, hi - 0.6, hi]]) b.box(q[0], q[1], q[2], q[3], z, y, 3);
  return b;
}

const band = (b) => b.box(0, M.bay, -0.12, 0.02, 0, 0.16, 1, "blr").box(0, M.bay, 0.02, 0.09, 0, 0.25, 1, "blr");
/** A bay without a window: brick, and the stone band under it. His name is painted on some of these. */
export const blank = () => band(new Boxes().box(0, M.bay, 0, M.floor, -0.1, 0, 0, "bltu"));

/** The stone foot of the house, one piece for each bay; the origin is the lowest floor, so it hangs below it. */
export function plinth() { const b = new Boxes(); return b.box(0, M.bay, -M.base, -0.12, 0, 0.13, 1, "blru").box(0, M.bay, -M.base, -M.base + 0.16, 0.13, 0.2, 1, "blru"); }

/** The bay with the house door: two leaves, a window over them, a step, and the plate with the bells on its right. */
export function entrance() {
  const b = new Boxes(), { bay: B, floor: F, base, deep } = M, l = 0.72, r = B - 0.72, lo = -base, top = 2.42, mid = B / 2, d = -deep; b.box(0, l, lo, F, d, 0, 0, "bltu").box(r, B, lo, F, d, 0, 0, "brtu").box(l, r, top, F, d, 0, 0, "blrt").box(0, l - 0.14, lo, -0.12, 0, 0.13, 1, "blu").box(r + 0.14, B, lo, -0.12, 0, 0.13, 1, "bru");
  b.box(l - 0.2, l, lo, top + 0.05, 0, 0.12, 1).box(r, r + 0.2, lo, top + 0.05, 0, 0.12, 1).box(l - 0.3, r + 0.3, top + 0.05, top + 0.4, 0, 0.2, 1).box(l - 0.42, r + 0.42, top + 0.4, top + 0.5, 0, 0.42, 1).box(l - 0.1, r + 0.1, lo, lo + 0.17, d, 0.5, 1);
  for (const [x0, x1] of [[l + 0.03, mid - 0.008], [mid + 0.008, r - 0.03]]) { b.box(x0, x1, lo + 0.17, 1.62, d + 0.04, d + 0.1, 3); for (const [y0, y1] of [[lo + 0.36, -0.12], [0.02, 0.62], [0.78, 1.46]]) b.box(x0 + 0.13, x1 - 0.13, y0, y1, d + 0.1, d + 0.13, 3).box(x0 + 0.2, x1 - 0.2, y0 + 0.07, y1 - 0.07, d + 0.13, d + 0.155, 3); }
  b.box(l, r, 1.62, 1.72, d + 0.02, d + 0.16, 3).box(l, r, top - 0.06, top, d + 0.02, d + 0.12, 3).box(mid - 0.09, mid - 0.045, 0.1, 0.52, d + 0.17, d + 0.2, 4).box(mid + 0.045, mid + 0.09, 0.1, 0.52, d + 0.17, d + 0.2, 4);
  b.box(r + 0.27, r + 0.6, -0.02, 0.66, 0, 0.025, 4); for (let j = 0; j < 11; j++) for (let i = 0; i < 2; i++) b.box(r + 0.3 + i * 0.255, r + 0.318 + i * 0.255, 0.02 + j * 0.057, 0.038 + j * 0.057, 0.025, 0.036, 2); return b;
}

/** A small iron balcony that some bays carry. */
export function balcony(bars = 13) {
  const b = new Boxes(), { bay: B, ow, oz } = M, l = (B - ow) / 2 - 0.3, r = l + ow + 0.6, y = oz - 0.2, w = r - l - 0.06; b.box(l, r, y, y + 0.1, 0, 0.72, 1);
  for (let i = 0; i <= bars; i++) { const x = l + 0.03 + i * w / bars; b.box(x - 0.008, x + 0.008, y + 0.1, y + 1.05, 0.684, 0.7, 2, "tu"); }
  for (const h of [y + 0.18, y + 1.03]) b.box(l + 0.01, r - 0.01, h, h + 0.035, 0.672, 0.712, 2).box(l + 0.01, l + 0.045, h, h + 0.035, 0, 0.7, 2).box(r - 0.045, r - 0.01, h, h + 0.035, 0, 0.7, 2);
  return b;
}

// Shared by everything that stands on the wall. bend = 1 / radius, 0 = a flat wall.
export const BEND = `uniform mat4 view; uniform float bend;
vec3 bent(vec3 p){ if(bend<1e-5) return p; float a=p.x*bend, k=1.-p.z*bend; return vec3(sin(a)*k, 0., 1.-cos(a)*k)/bend + vec3(0.,p.y,0.); }
vec3 turned(vec3 n,float x){ float a=x*bend, s=sin(a), c=cos(a); return vec3(c*n.x-s*n.z, n.y, s*n.x+c*n.z); }`;

export const WALL_VS = `${BEND}
in vec3 pos,nor; in float mat; in vec3 cell; in vec4 lamp; out vec3 P,N,L,W; out vec4 lit; flat out int M; out float seed;
void main(){ L=pos; P=pos+vec3(cell.xy,0.); N=nor; M=int(mat+.5); lit=lamp; seed=cell.z; W=bent(P); gl_Position=view*vec4(W,1.); }`;

/** Grain for stone, water and paper: one picture made once (r = loose grains, g = clouds of grains), instead of counting it for every point of the
 *  screen. Counting it made Windows need so long to prepare the shaders that the browser gave up. It repeats without a seam. */
export function dust(n = 512, units = 16) {
  const r = new Float32Array(n * n), data = new Uint8Array(n * n * 4); let s = 1234567; for (let i = 0; i < r.length; i++) { s = (Math.imul(s, 1664525) + 1013904223) | 0; r[i] = ((s >>> 8) & 65535) / 65535; }
  const at = (x, y, p, o) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v), g = (k, l) => r[(((l % p) + p) % p + o) * n + ((k % p) + p) % p + o]; return (g(i, j) * (1 - a) + g(i + 1, j) * a) * (1 - b) + (g(i, j + 1) * (1 - a) + g(i + 1, j + 1) * a) * b; };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let c = 0, a = 0.5, p = units; for (let k = 0; k < 4; k++) { c += a * at(x / n * p, y / n * p, p, k * 37); a /= 2; p *= 2; } const q = (y * n + x) * 4; data[q] = r[y * n + x] * 255; data[q + 1] = c / 0.9375 * 255; data[q + 3] = 255; }
  return { w: n, h: n, data };
}
export const NOISE = `uniform sampler2D dust; float h1(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
#ifdef FAR_KNOWN
float LOD=0.; float vn(vec2 p){ return textureLod(dust,p/512.,LOD).r; } float fbm(vec2 p){ return textureLod(dust,p/16.,LOD+1.).g*.9375; }
#else
float vn(vec2 p){ return texture(dust,p/512.).r; } float fbm(vec2 p){ return texture(dust,p/16.).g*.9375; }
#endif
vec3 film(vec3 x){ x=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14); return pow(clamp(x,0.,1.),vec3(1./2.2)); }`;

export const WALL_FS = `${NOISE}
in vec3 P,N,L,W; in vec4 lit; flat in int M; in float seed; uniform vec3 eye; uniform float time,bend,rain,ev; uniform sampler2D name0,name1,name2,name3,brickC,brickN,stoneC,stoneN; uniform float real; uniform vec4 at0,at1,at2,at3,tint0,tint1,tint2,tint3; uniform sampler2D sign_,brickO; uniform vec4 signAt; uniform vec2 blank_; out vec4 o;
// a name is light that falls on the wall, so the stone under it stays stone
// (the picture is asked everywhere and only counted inside: asked inside alone, a card of Apple guesses wrong at the rim and draws a thin line round every name)
float told(sampler2D t,vec4 at){ vec2 u=(P.xy-at.xy)/max(at.zw,vec2(.001)); float l=texture(t,vec2(u.x*.5+.5,.5-u.y*.5),-.9).r; return at.z>0.&&all(lessThan(abs(u),vec2(1.)))?l:0.; }
const float OW=${M.ow}, OZ=${M.oz}, OH=${M.oh.toFixed(2)}, BAY=${M.bay.toFixed(1)}, DEEP=${M.deep};
vec3 turned(vec3 n,float x){ float a=x*bend, s=sin(a), c=cos(a); return vec3(c*n.x-s*n.z, n.y, s*n.x+c*n.z); }
float stoneH(vec2 q){ return fbm(q*7.)*.6+vn(q*46.)*.25; }
void main(){
  vec3 n=N, V=normalize(eye-W); float far=length(eye-W), sharp=clamp(1.-far/34.,0.,1.);
  vec2 q = abs(N.x)>.5 ? P.zy+vec2(P.x*3.1,0.) : abs(N.y)>.5 ? P.xz+vec2(0.,P.y*2.7) : P.xy;
  float g=fbm(q*2.3+3.), soot=smoothstep(.25,.75,fbm(vec2(q.x*.7,q.y*.23)+9.)), rough=.62, metal=0.; vec3 col=mix(vec3(.013,.013,.015),vec3(.05,.047,.046),g*g*1.7)*mix(1.,.55,soot);
  vec2 slope=vec2(0.), bq=q/1.24, sq=q/2.1+vec2(seed*.37,0.); float ba=pow(texture(brickC,bq).r,2.2), sa=pow(texture(stoneC,sq).r,2.2); vec2 bn=texture(brickN,bq).rg*2.-1., sn=texture(stoneN,sq).rg*2.-1.;
  if(M==0&&real>.5){ col=mix(vec3(.0035,.0036,.0042),vec3(.085,.080,.078),ba)*mix(1.15,.5,soot)*(.75+.5*g); slope+=bn*.95*mix(.45,1.,sharp); rough=mix(.42,.8,ba)+.08; }
  else if(M==1&&real>.5){ col=mix(vec3(.010,.0105,.012),vec3(.088,.086,.084),sa)*mix(1.1,.55,soot)*(.7+.6*g); slope+=sn*.8*mix(.4,1.,sharp); rough=.52+.2*sa; }
  else if(M==0){ vec2 b=q/vec2(.25,.075); b.x+=.5*mod(floor(b.y),2.); vec2 f=fract(b), e=min(f,1.-f)*vec2(.25,.075); float joint=smoothstep(.0025,.009,min(e.x,e.y)), one=h1(floor(b)); col*=mix(.42,.7+.6*one,joint); rough=mix(.85,.5+.2*one,joint);
    vec2 s=sign(f-.5)*vec2(step(e.x,e.y),step(e.y,e.x))*(1.-joint); slope+=s*.9*sharp; }
  else if(M==1){ col*=1.55; rough=.55; } else if(M==2){ col=vec3(.014); rough=.26; metal=.85; } else if(M==4){ col=vec3(.34,.235,.10)*(.6+.6*vn(q*30.)); rough=.3; metal=.7; } else { col=vec3(.02,.018,.017)*(.7+.6*vn(q*vec2(60.,3.))); rough=.4; }
  if(M<2&&real<.5){ float s=stoneH(q); slope+=vec2(stoneH(q+vec2(.012,0.))-s,stoneH(q+vec2(0.,.012))-s)*mix(3.4,1.5,float(M))*sharp; }
  // his name in old white paint. It lies on the brick, so rain, moon and haze do with it what they do with the wall: a brush that was not quite steady, bricks that have lost it (brickO leads to the middle of the brick), thin over the joints, a little of it washed down
  vec2 su=(P.xy+(vec2(fbm(q*1.9+40.),fbm(q*1.9+71.))-.5)*.05-signAt.xy)/max(signAt.zw,vec2(.001)), st=texture(sign_,su*vec2(.5,-.5)+.5).rg, bc=real>.5?q+(texture(brickO,bq).rg-.5)*.744:q;
  if(M==0&&N.z>.5&&L.z>=-.001&&signAt.z>0.&&all(lessThan(abs(su),vec2(1.)))){
    float near=clamp(1.-far/26.,0.,1.), soft=mix(.5,.20,near), rub=real>.5?sqrt(ba):.35, there=smoothstep(.5-soft,.5+soft,st.r+((rub-.4)*.5+(vn(q*31.)-.5)*.6)*near);
    float age=fbm(bc*.5+11.)*.62+vn(bc*vec2(8.7,17.3)+5.)*.38+(rub-.42)*.30*near; there*=mix(.16,1.,smoothstep(.24,.52,age))*mix(1.,smoothstep(.08,.40,rub),.85);
    float down=st.g*(.25+.75*smoothstep(.40,.85,vn(vec2(q.x*13.,q.y*.5)+3.)))*(.35+rub)*.20; there=clamp(max(there,down),0.,1.)*.95;
    col=mix(col,vec3(.50,.485,.45)*(.50+.85*rub)*mix(1.,.62,soot),there); rough=mix(rough,.88,there); slope*=1.-.25*there; }
  // water runs down in long bands and in single quick threads
  float band=smoothstep(.42,.66,fbm(vec2(q.x*1.7+4.,q.y*.11))), thread=smoothstep(.72,.95,vn(vec2(q.x*24.,q.y*.9+time*1.4)))*rain; float wet=clamp(band*.8+thread*.22*sharp+step(.5,N.y)*.8,0.,1.); rough=mix(rough,.13,wet); col*=mix(1.,.6,wet); slope*=mix(1.,.4,wet)*(L.z<-.002?.22:1.);
  vec3 tx=abs(N.x)>.5?vec3(0.,0.,1.):vec3(1.,0.,0.), ty=abs(N.y)>.5?vec3(0.,0.,1.):vec3(0.,1.,0.); n=normalize(n-tx*slope.x-ty*slope.y); vec3 nw=normalize(turned(n,P.x));
  // night: a little cold light from above and in front, none in the corners
  float x=L.x-BAY*.5, inside=step(abs(x),OW*.5+.001)*step(OZ-.001,L.y)*step(L.y,OZ+OH+.001), ao=mix(1.,mix(.12,.6,smoothstep(-DEEP,0.,L.z)),inside*step(L.z,-.001)); ao*=mix(.55+.45*smoothstep(0.,.35,abs(L.y-3.12)),1.,smoothstep(0.,1.8,min(P.x-blank_.x,blank_.y-P.x))*step(lit.a,-.5)); ao*=N.y<-.5?.25:1.;
  vec3 sky=vec3(.30,.40,.62), moon=normalize(vec3(-.55,.62,.56)); vec3 c=col*(sky*(.10+.09*max(nw.y,0.)+.03*nw.z)+vec3(.55,.68,1.)*.42*max(dot(nw,moon),0.))*ao;
  vec3 H=normalize(moon+V); float a2=max(rough*rough,.02); a2*=a2; float nh=max(dot(nw,H),0.), dd=nh*nh*(a2-1.)+1., spec=min(a2/(3.1416*dd*dd),5.), fr=mix(.04,.9,metal)+(1.-mix(.04,.9,metal))*pow(1.-max(dot(nw,V),0.),5.);
  c+=vec3(.55,.68,1.)*spec*fr*.10*ao*max(dot(nw,moon),0.); c+=sky*fr*(1.-rough)*(1.-rough)*.16*ao*mix(1.,.16,metal);
  // the light of its own window: on the reveal, the sill, the frame and the balcony
  vec3 S=vec3(clamp(L.x,(BAY-OW)*.5,(BAY+OW)*.5),clamp(L.y,OZ+.2,OZ+OH-.2),-DEEP-.35), d=S-L; float r2=dot(d,d); d/=sqrt(r2); float out_=max(-d.z,0.)*0.+max(dot(normalize(vec3(0.,0.,1.)),-d),0.), k=max(dot(n,d),0.)*out_/(r2+.12), back=(M>=2)?pow(max(dot(-V,normalize(turned(-d,P.x))),0.)*.5+.5,3.)*.05:0.;
  c+=lit.rgb*lit.a*(col*6.*k + fr*(1.-rough)*k*.5 + back*.06);
  if((N.z>.5||N.y>.5)&&L.z>=-.001){ vec3 w=tint0.rgb*tint0.a*told(name0,at0)+tint1.rgb*tint1.a*told(name1,at1)+tint2.rgb*tint2.a*told(name2,at2)+tint3.rgb*tint3.a*told(name3,at3); c+=w*(mix(col,vec3(.030),.62)*20.+.022+.05*wet); }
  float haze=1.-exp(-far*.006); c=mix(c,vec3(.010,.013,.02),haze); o=vec4(film(c*ev)+(h1(gl_FragCoord.xy+fract(time)*61.)-.5)*.012,1.);
}`;
