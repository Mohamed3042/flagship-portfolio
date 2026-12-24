// SHADERS. World = the page in CSS pixels: x right, y down, z up out of the paper. E = size of the name's letters, the unit of everything wet.
export const VS = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

const HEAD = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
out vec4 O;
`;
const NOISE = `
uint hu(uvec2 v){ v = v*1664525u + 1013904223u; v.x += v.y*1664525u; v.y += v.x*1664525u; v ^= v>>16u; v.x += v.y*1664525u; v.y += v.x*1664525u; v ^= v>>16u; return v.x ^ (v.y<<1u); }
float h1(vec2 p){ return float(hu(uvec2(ivec2(floor(p)))) >> 8) / 16777215.; }
vec2 h2(vec2 p){ uint h = hu(uvec2(ivec2(floor(p)))); return vec2(float(h & 65535u), float(h >> 16)) / 65535.; }
vec2 gr(vec2 i, float t){ uint h = hu(uvec2(ivec2(i))); float a = float(h & 4095u) * .00153398 + t * (.5 + float((h >> 12) & 15u) * .06); return vec2(cos(a), sin(a)); }
// gradient noise whose gradients turn: it boils in place and never slides
float gn(vec2 p, float t){ vec2 i = floor(p), f = p - i, u = f*f*f*(f*(f*6.-15.)+10.); return 1.4*mix(mix(dot(gr(i,t),f), dot(gr(i+vec2(1,0),t),f-vec2(1,0)),u.x), mix(dot(gr(i+vec2(0,1),t),f-vec2(0,1)), dot(gr(i+vec2(1,1),t),f-vec2(1,1)),u.x),u.y); }
`;
// uR uV uW: right, down, forward of the lens (it can shift like a view camera, so they need not be square to each other), uRi uVi uWi: their duals, for the way back from a place to a pixel
// uMg: how much more than the window the height picture holds (x, y) and where its middle lies: near waves stand up into the picture from below the frame.  uH0: the level of the calm surface. Heights are kept relative to it, or half floats draw contour lines in every calm mirror
const CAM = `
uniform vec3 uC, uR, uV, uW, uRi, uVi, uWi; uniform float uF, uE, uH0; uniform vec3 uMg; uniform vec2 uView, uHeadA; uniform vec4 uSheet, uPg;
vec2 toH(vec2 q){ vec3 d = vec3(q, 0.) - uC; float z = max(dot(d, uWi), 1.); return vec2(.5, uMg.z) + vec2(dot(d, uRi), dot(d, uVi)) * uF / (z * uView * uMg.xy); }
vec2 toP(vec2 q){ return (q - uSheet.xy) / uSheet.zw; }
vec2 toG(vec2 q){ return clamp((q - uPg.xy) / uPg.zw, 0., 1.); }
`;
const MIX = `
float smax(float a, float b, float k){ float h = max(k - abs(a - b), 0.) / k; return max(a, b) + h*h*k*.25; }
float sat(float x){ return clamp(x, 0., 1.); }
float sm(float x){ x = sat(x); return x*x*(3.-2.*x); }
`;
const CUBIC = `
vec4 cubic(sampler2D s, vec2 uv, vec2 n){ uv = uv*n - .5; vec2 i = floor(uv), f = uv - i, f2 = f*f, f3 = f2*f;
  vec2 w0 = (1.-3.*f+3.*f2-f3)/6., w1 = (4.-6.*f2+3.*f3)/6., w3 = f3/6., w2 = 1.-w0-w1-w3, a = w0+w1, b = w2+w3, x = (i-.5+w1/a)/n, y = (i+1.5+w3/b)/n;
  return (textureLod(s,vec2(x.x,x.y),0.)*a.x + textureLod(s,vec2(y.x,x.y),0.)*b.x)*a.y + (textureLod(s,vec2(x.x,y.y),0.)*a.x + textureLod(s,vec2(y.x,y.y),0.)*b.x)*b.y; }
`;

// ---------- once per layout: the distance to every printed edge
export const SEED = HEAD + `uniform sampler2D tC; uniform vec2 uN;
float c(ivec2 p){ return texelFetch(tC, clamp(p, ivec2(0), ivec2(uN)-1), 0).r; }
void main(){ ivec2 p = ivec2(gl_FragCoord.xy); float v = c(p), l = c(p-ivec2(1,0)), r = c(p+ivec2(1,0)), u = c(p-ivec2(0,1)), d = c(p+ivec2(0,1));
  O = vec4(-1.); bool edge = (v > .02 && v < .98) || (v >= .5 && min(min(l,r),min(u,d)) < .5);
  if (edge) { vec2 g = vec2(r-l + .5*(c(p+ivec2(1,1))-c(p+ivec2(-1,1)) + c(p+ivec2(1,-1))-c(p+ivec2(-1,-1))), d-u + .5*(c(p+ivec2(1,1))-c(p+ivec2(1,-1)) + c(p+ivec2(-1,1))-c(p+ivec2(-1,-1)))); float n = length(g); if (n > .05) O.xy = gl_FragCoord.xy + g/n*(.5-v); } }`;
export const JUMP = HEAD + `uniform sampler2D tA; uniform vec2 uN; uniform float uStep;
void main(){ vec2 me = gl_FragCoord.xy, best = vec2(-1.); float bd = 1e9; for (int j=-1;j<=1;j++) for (int i=-1;i<=1;i++) { ivec2 q = ivec2(me + vec2(i,j)*uStep); if (q.x<0||q.y<0||q.x>=int(uN.x)||q.y>=int(uN.y)) continue; vec2 s = texelFetch(tA, q, 0).xy; if (s.x < 0.) continue; float d = dot(s-me, s-me); if (d < bd) { bd = d; best = s; } } O = vec4(best, 0., 1.); }`;
export const DIST = HEAD + `uniform sampler2D tA, tC; uniform vec2 uN; uniform float uPx, uMax;
float f(ivec2 p){ p = clamp(p, ivec2(0), ivec2(uN)-1); vec2 s = texelFetch(tA, p, 0).xy; float d = s.x < 0. ? uMax : min(uMax, length(s - vec2(p) - .5) * uPx); return texelFetch(tC, p, 0).r > .5 ? -d : d; }
void main(){ ivec2 p = ivec2(gl_FragCoord.xy); O = vec4((4.*f(p) + 2.*(f(p+ivec2(1,0))+f(p-ivec2(1,0))+f(p+ivec2(0,1))+f(p-ivec2(0,1))) + f(p+ivec2(1,1))+f(p-ivec2(1,1))+f(p+ivec2(1,-1))+f(p-ivec2(1,-1)))/16., 0., 0., 1.); }`;

// ---------- once per layout: the threads. Soft round spots that add up: one string of them is a rope, two that meet grow a web between them
export const THREAD_SIGMA = .062;   // in E
export const DOT_VS = `#version 300 es
in vec4 p; uniform vec4 uSheet; uniform vec2 uN; uniform float uSig; out vec2 v; out float r; void main(){ v = p.zw; vec2 u = (p.xy - uSheet.xy)/uSheet.zw; gl_Position = vec4(u*2. - 1., 0., 1.); r = uSig*3.4*uN.x/uSheet.z; gl_PointSize = r*2.; }`;
export const DOT = HEAD + `in vec2 v; in float r; uniform float uNorm; void main(){ vec2 d = (gl_PointCoord - .5)*2.*3.4; float f = exp(-.5*dot(d, d))*uNorm; O = vec4(f, f*v.x, f*v.y, 0.); }`;

// ---------- every frame: the height of the ink, in a picture that is laid over the page exactly as the camera sees it (fine where you look closely, coarse far away)
export const HEIGHT = HEAD + NOISE + CAM + MIX + CUBIC + `
uniform sampler2D tA, tB, tS, tN; uniform vec2 uHS, uAN, uNN; uniform float uT, uBody, uName, uDeep, uLead, uReach, uBulb, uThick, uSunk, uLift; uniform vec4 uHand; uniform float uSd;
void main(){
  vec2 uv = gl_FragCoord.xy/uHS, s = (uv - vec2(.5, uMg.z))*uView*uMg.xy; vec3 d = uF*uW + s.x*uR + s.y*uV; float far = uE*160.;
  float t = d.z < -1e-3 ? uC.z/-d.z : 1e9; t = min(t, far/length(d.xy + 1e-6)); vec2 q = uC.xy + d.xy*t; float fp = t*uMg.y*uView.y/uHS.y;
  vec2 pv = toP(q), cp = clamp(pv, .002, .998);
  vec4 A = cubic(tA, cp, uAN); vec2 Bc = cubic(tB, cp, uAN).rg; float gT = max(Bc.r/1000., 1e-6), low = Bc.g;
  // outside the sheet: it was black there all along
  vec2 o2 = max(uSheet.xy - q, q - uSheet.xy - uSheet.zw); float dOut = max(o2.x, o2.y);
  float hand = uHand.z*exp(-dot(q-uHand.xy, q-uHand.xy)/(uHand.w*uHand.w));
  float dB = uBody > 0. ? clamp((uBody - A.x)/gT, -9.*uE, 9.*uE) + hand : -9.*uE; dB = max(dB, (uLift*14. - 1.)*2.*uE);
  // threads: N = strength, when it gets here, how thick
  vec4 N = cubic(tN, cp, uNN); float sg = uE*${THREAD_SIGMA.toFixed(4)}, tv = N.y/max(N.x, 1e-5), wv = N.z/max(N.x, 1e-5), e2 = N.x > 2e-4 ? -2.*log(N.x)*sg*sg : 1e6;
  float tip = (uBody + uReach - tv)/gT + hand*.35, w = tip > 0. && uBody > 0. ? wv*(.30 + .95*(1. - exp(-tip/(uE*2.6))))*sm(tip/(uE*.10)) + wv*uBulb*exp(-pow((tip - uE*.20)/(uE*.15), 2.)) : -uE*.05;
  w += uE*.10*sm(1. + dB/(uE*.55))*step(0., tip);                               // thick where it leaves the body
  float ev = e2 > 0. ? sqrt(e2 + .0001*uE*uE) : -sqrt(-e2), dV = tip > 0. && uBody > 0. ? min(w - ev, tip) : min(max(tip*.5, -2.*uE), 0.) - uE*.02, ht = w > 0. ? sqrt(max(w*w - e2, 0.))*1.15 : 0.;
  float dU = max(smax(dB, dV - uE*.05, uE*.36), dOut);
  // letters. One fills like a drop: its foot first
  bool nam = A.w < 2.; float wk = nam ? sm((uName*1.18 - A.w)/.18*1.5 - .5*(1. - low)) : (uBody > 0. ? sm((uBody + uReach - A.y)/uLead) : 0.);
  float em = A.z, lodS = max(0., log2(fp/uSd)), sd = mix(textureLod(tS, toG(q), max(lodS, log2(max(1., em*.012/uSd)))).r, textureLod(tS, toG(q), max(lodS, log2(max(1., em*.05/uSd)))).r, .8*wk);
  float beat = 1. + .05*sin(uT*1.7 - A.w*5.)*wk, foot = 1.;   // foot: 0 where a letter meets what it lies in. No light gets down there, so no letter ever has an outline
  // the body
  float thick = uThick*uE, lip = thick*1.25, x = max(dU, 0.), hU = lip*(1. - exp(-1.9*x/lip))*.8 + thick*.34*exp(-pow((x - lip*1.5)/(lip*1.0), 2.));
  vec2 hq = vec2(dot(q, uHeadA), dot(q, vec2(-uHeadA.y, uHeadA.x)))/uE; hU += (1. - uDeep)*thick*.16*gn(hq*vec2(.16, .52) + .5*gn(hq*.3 + 7., uT*.2), uT*.3)*sm(x/(uE*.7));
  float h = smax(hU, ht, uE*.05*sm(max(dU, 0.)/(uE*.08)) + .02), dI = max(dU, dV);
  // the letters: ropes, round, lying in the body up to their backs
  if (wk > .003) {
    float half_ = em*.042, G = em*(nam ? mix(.058*mix(.45, 1.75, low*low), .088, sm(uSunk*2.6)) : .052)*wk*beat, R = half_ + G, rho = max(sd + half_, 0.), dL = G - sd;
    if (nam) { float zc = hU - R*mix(.05, uSunk, sm(dU/(uE*.22))), t2 = R*R - rho*rho, rope = t2 > 0. ? sqrt(t2) : -(rho - R)*2.4, on = sm(dU/(uE*.12)); foot = mix(sm((R - rho)/(R*.85) - .12), sm((zc + rope - hU)/(R*.50) - .10)*step(hU, zc + rope) + sm((hU - zc - rope)/(R*1.1) - .15)*(1. - step(hU, zc + rope)), on); foot = mix(foot, 1., sm(uSunk*2. - 1.8)); h = smax(h, zc + rope*mix(.75, 1.12, sm(wk*1.6)), uE*.10*sm(dU/(uE*.15)) + .02); }
    else { float sink = 1. - sm(dB/(uE*.20)), t2 = R*R - rho*rho; if (t2 > 0.) { foot = mix(1., sm((R - rho)/(R*.8) - .1), sink); h = smax(h, h*.35 + sqrt(t2)*.95*sm(wk*1.8)*sink, em*.05); } }
    dI = smax(dI, dL, uE*.03);
  }
  if (dI <= 0.) h = dI*1.8;   // below the paper: the edge is a real crossing, not a step
  O = vec4(h - uH0, dI, foot, max(h, 0.));
}`;

// ---------- the sea all later acts stand on. ROOM and H are word for word those of ../acts/stage.js and ../acts/works/rest.js: the last picture of the opening is the first picture of that sea.
// uRoom: the lamps of that room open like shutters, from a hair to their full width (1). uPage: how much of the white page is still to be seen in the black
// uSea: the place on the page where that camera stands (x, y), uSeaR uSeaG: its right and forward, per unit of the sea; uSeaH: the hand in the water
const SEA = `
uniform vec2 uSea, uSeaR, uSeaG; uniform vec3 uSeaH; uniform float uDeep, uSeaU, uRoom, uPage, uCalm;
float hash12(vec2 p){ vec3 q = fract(vec3(p.xyx)*.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y)*q.z); }
float noise(vec2 p){ vec2 i = floor(p), f = p - i; f = f*f*f*(f*(f*6. - 15.) + 10.); return mix(mix(hash12(i), hash12(i + vec2(1,0)), f.x), mix(hash12(i + vec2(0,1)), hash12(i + vec2(1,1)), f.x), f.y); }
float lampA(vec3 r, float soft){ if(r.y <= .001) return 0.; vec2 p = r.xz/r.y - vec2(.42, 3.1); p = mat2(.966, .259, -.259, .966)*p; vec2 d = abs(p) - vec2(.12, 2.7)*uRoom; float e = .012 + soft*.55; return (1. - smoothstep(-e, e, d.x))*(1. - smoothstep(-e*2., e*2. + .3, d.y)); }
float lampB(vec3 r, float soft){ float az = atan(r.x, r.z) + .62, el = r.y; float w = .10 + soft*.5; float a = .40*uRoom - .30*(1. - uRoom); return smoothstep(a + w, a - w, abs(az))*smoothstep(-.01, .05 + soft*.1, el)*smoothstep(.34 + w, .16, el)*1.5*mix(.25, 1., smoothstep(-.45, .35, az))*mix(.30, 1., smoothstep(0., .24, el)); }
float room(vec3 r, float soft){ return lampA(r, soft)*7. + lampB(r, soft)*.85 + .010*uRoom*smoothstep(-.1, .6, r.y); }
float seaH(vec2 p, float time){ vec2 q = p*.34 + vec2(time*.012, -time*.03); q += .9*vec2(noise(q*1.3 + 3.), noise(q*1.1 + 9.)); float a = noise(q), c = noise(q*2.3 + 5.), h = .42*a*a + .13*c*c + .022*noise(p*3.1 - time*.06); vec2 d = p - uSeaH.xy; return h - uSeaH.z*.14*exp(-dot(d, d)*2.); }
vec2 seaSlope(vec2 q, float t, float time){ q -= uSea; vec2 p = vec2(dot(q, uSeaR), dot(q, uSeaG)); float s = .004 + t*.0028, h = seaH(p, time); return ((seaH(p + vec2(s, 0.), time) - h)/s*uSeaR + (seaH(p + vec2(0., s), time) - h)/s*uSeaG)*uSeaU; }
vec3 seaDir(vec3 r){ return vec3(dot(r.xy, uSeaR)*uSeaU, r.z, dot(r.xy, uSeaG)*uSeaU); }
`;

// ---------- the picture: a real ray into the height, a real mirror ray out of it
export const SCENE = HEAD + NOISE + CAM + MIX + CUBIC + SEA + `
uniform sampler2D tH, tC, tS; uniform vec2 uHS, uRes; uniform float uZ, uLit, uFocus, uAp, uSd, uT, uSk, uBlack; uniform int uSteps;
uniform vec4 uKD[5], uKR[5], uKI[5]; uniform vec3 uSun; uniform vec3 uFillD; uniform float uFill, uCap, uFog, uLeaf, uFar;
float hAt(vec2 q){ return textureLod(tH, toH(q), 0.).r + uH0; }
float cards(vec3 r, float rough){ float sum = 0.; for (int i = 0; i < 5; i++) { float k = dot(r, uKD[i].xyz); if (k <= .03 || uKI[i].x <= 0.) continue; vec3 up = cross(uKD[i].xyz, uKR[i].xyz); vec2 e = vec2(dot(r, uKR[i].xyz), dot(r, up))/k, hw = vec2(uKR[i].w, uKI[i].y); float s = uKD[i].w + rough*(.1 + 1.5*rough); vec2 m = (1. - smoothstep(hw - min(vec2(s), hw), hw + s, abs(e)))*hw/(hw + .5*s); float g = mix(1., uKI[i].z, sm(.5 + .5*e.y/hw.y)); sum += uKI[i].x*m.x*m.y*g; } return sum; }
// the last piece of the page: a torn strip that comes up out of the black and stands there. uQo = its lower left corner (x, z, page y), uQa = its up direction (y, z), uQs = width, height
uniform vec3 uQo; uniform vec2 uQa, uQs; uniform float uLift;
vec2 leaf(vec3 o, vec3 d, out vec2 at){ at = vec2(0.); if (uLift <= 0.) return vec2(-1., 0.); vec3 n = vec3(0., uQa.y, -uQa.x), Q = vec3(uQo.x, uQo.z, uQo.y); float t = dot(Q - o, n)/dot(d, n); if (t <= 0.) return vec2(-1., 0.); vec3 r = o + d*t - Q; at = vec2(r.x, dot(r.yz, uQa));
  float a = .5*gn(at/uE*vec2(1.1, 1.4) + 5., 0.) + .28*gn(at/uE*vec2(3.7, 3.1) + 15., 0.) + .14*gn(at/uE*vec2(11., 9.) + 25., 0.) + .06*gn(at/uE*vec2(31., 27.), 0.), e = min(min(at.x, uQs.x - at.x), uQs.y - at.y) - uE*(.16 + .55*a); return vec2(t, e); }
// the black drinks its way up into the paper: black at the foot, then damp, then dry
uniform float uDive;
float soaked(vec2 at){ float s = at.y/uE - uDive*1.6 - (.07 + .17*gn(vec2(at.x/uE*1.3, uT*.12), 0.) + .06*gn(at/uE*vec2(5., 4.), 0.) + .018*gn(at/uE*vec2(17., 13.), 0.)); return mix(.004, 1., smoothstep(-.01, .035, s))*mix(.60, 1., smoothstep(0., .34, s)); }
float shade(vec2 q, float z0){ float occ = 0.; vec2 l = uSun.xy; for (int i = 0; i < 9; i++) { float s = uE*(.05 + .16*float(i) + .04*float(i*i)); vec2 u = toH(q + l*s); float r = s*.34 + uE*.02, zc = max(dot(vec3(q, 0.) - uC, uW), 1.), lod = log2(max(1., r*uF/zc*uHS.y/(uView.y*uMg.y))); float h = textureLod(tH, u, lod).a - z0; occ = max(occ, sm((h - uSun.z*s)/(r*.55 + uE*.02) + .12)); } return occ; }
float ink01(vec2 q, float fp){ return smoothstep(-.6*fp, .6*fp, textureLod(tH, toH(q), 0.).g); }
float printed(vec2 q, float blur){ vec2 u = toG(q); if (blur < uSd*.9) { float s = textureLod(tS, u, 0.).r + .10*gn(q*2.3, 3.)*min(1., .5/max(blur, .01)); float w = max(blur*.62, uSd*.35); return 1. - smoothstep(-w, w, s); } return textureLod(tC, u, log2(blur/uSd)).r; }
vec3 paper(vec2 q, float fp, float rough, bool full){
  float base = .925, tone = 1.; vec2 o2 = max(uSheet.xy - q, q - uSheet.xy - uSheet.zw); if (max(o2.x, o2.y) > 0.) return vec3(0.);
  float p = printed(q, max(fp, rough));
  if (full) {
    float near = sm(1. - fp/.9)*uLit;
    float fib = gn(q*vec2(.55,.9), 1.) *.5 + gn(q*vec2(1.7,1.1) + 9., 2.)*.35 + gn(q*vec2(3.7,4.1) + 3., 3.)*.25;
    float fib2 = gn((q + uSun.xy*.35)*vec2(.55,.9), 1.)*.5 + gn((q + uSun.xy*.35)*vec2(1.7,1.1) + 9., 2.)*.35 + gn((q + uSun.xy*.35)*vec2(3.7,4.1) + 3., 3.)*.25;
    tone += near*((fib - fib2)*.16 + fib*.018);
    float sh = shade(q, 0.), ao = sat(textureLod(tH, toH(q), 5.).a/(uE*.22)); tone *= 1. - uLit*(.86*sh + .30*ao*(1.-sh));
    p *= 1. - .12*near*sm(gn(q*1.3 + 20., 5.)*1.5 + .2);
  }
  return vec3(base*tone*mix(1., .030, p));
}
void main(){
  vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y)/uRes*uView - uView*.5; vec3 d = normalize(uF*uW + px.x*uR + px.y*uV);
  vec3 col = vec3(0.); float depth = uE*200.;
  if (d.z < -2e-4) {
    float t1 = uC.z/-d.z, t0 = max(0., (uC.z - uZ)/-d.z), t = t1, lo = t0; bool hit = false;
    if (uZ > .01) for (int i = 1; i <= uSteps; i++) { float tt = mix(t0, t1, float(i)/float(uSteps)); vec3 P = uC + d*tt; if (P.z <= hAt(P.xy)) { t = tt; hit = true; break; } lo = tt; }
    if (hit) { float a = lo, b = t; for (int i = 0; i < 6; i++) { float m = .5*(a+b); vec3 P = uC + d*m; if (P.z <= hAt(P.xy)) b = m; else a = m; } t = b; }
    vec3 P = uC + d*t; if (uDeep > .999) { t = (uC.z - uH0)/-d.z; P = uC + d*t; hit = true; } depth = dot(P - uC, uWi); float far = depth*uF/(uSeaU*uView.y*1.3225); float fp = depth/uF*uView.y/uRes.y, gz = max(-d.z, .02);
    float k = P.z > .02*uE*.2 && hit ? 1. : ink01(P.xy, fp);
    vec3 pc = k < 1. ? paper(P.xy, fp, 0., true) : vec3(0.);
    // light falls off across the page
    pc *= mix(1., .80 + .26*sm(.55 - dot(px/uView, normalize(vec2(uSk*.8, .55)))*.9), uLit);
    vec3 ic = vec3(0.);
    if (k > 0.) {
      float tx = depth/uF*uView.y*uMg.y/uHS.y, da = tx*1.1, dg = da/max(gz, .16); vec2 ax = normalize(uR.xy), ay = vec2(-ax.y, ax.x);
      float hl = cubic(tH, toH(P.xy - ax*da), uHS).r, hr = cubic(tH, toH(P.xy + ax*da), uHS).r, hd = cubic(tH, toH(P.xy - ay*dg), uHS).r, hg = cubic(tH, toH(P.xy + ay*dg), uHS).r;
      float hc = cubic(tH, toH(P.xy), uHS).r, lap = ((hl + hr - 2.*hc)/(da*da) + (hg + hd - 2.*hc)/(dg*dg))*(1. - uCalm), hollow = 1./(1. + 3.*pow(max(lap, 0.)*uE*.08, 2.)), rough = .015 + min(.7, abs(lap)*da*.45);   // a crease sees mostly itself; what turns too fast for one pixel gets averaged, not sparkling
      vec2 slope = (ax*(hr-hl)/(2.*da) + ay*(hg-hd)/(2.*dg))*(1. - uCalm); if (uDeep > 0.) slope += uDeep*seaSlope(P.xy, far, uT); vec3 n = normalize(vec3(-slope, 1.));
      float nv = max(dot(n, -d), .03); vec3 r = reflect(d, n);
      // follow the mirror ray: into other ink (black), onto the page (white), or out to the lamps
      float open = 1.; vec3 S = P + n*tx*.8; float st = uE*.045; vec2 Q = P.xy; bool ground = false;
      for (int i = 0; i < 12; i++) { S += r*st; st *= 1.32; if (S.z > uZ) break; if (S.z <= 0.) { ground = true; Q = S.xy - r.xy*(S.z/r.z); break; } float hh = hAt(S.xy); if (S.z < hh) { open = 1. - sm((hh - S.z)/(uE*.03)); if (open < .05) break; } }
      if (!ground && r.z < 0. && open > .5) { ground = true; Q = S.xy + r.xy*(S.z/-r.z); }
      vec2 at, lf = leaf(P, r, at); if (lf.x > 0. && lf.y > 0. && open > .5) { ground = false; open = 1.; }
      float F = .045 + .955*pow(1.-nv, 5.), L;
      open = mix(open, 1., sm(uDeep*4. - 2.8)); if (ground) { float ik = ink01(Q, fp*2.); float gap = -textureLod(tH, toH(Q), 1.).g; L = uPage <= 0. ? 0. : uPage*(1.-ik)*paper(Q, fp*3., uE*.05, false).x*.9*(1. - .6*sat(length(Q-P.xy)/(uE*6.)))*mix(.06, 1., sm(gap/(uE*.42)))*mix(.05, 1., sm(.42 + 1.1*dot(normalize(r.xy), normalize(uSun.xy)))); } else L = cards(r, rough) + uFill*pow(sat(dot(r, uFillD)), 16.);
      if (uRoom > 0.) L += room(seaDir(r), .015 + far*.010);
      if (lf.x > 0. && lf.y > -uE*.02) L = uLeaf*soaked(at)*(1. - .9*printed(vec2(uQo.x + at.x, uQo.z - at.y), 2.)*step(uE*.42, at.y));
      float body = .0004*(1. - uDeep);
      ic = vec3((L*open*hollow)*textureLod(tH, toH(P.xy), 0.).b*F*uCap + body);
    }
    ic *= mix(exp(-pow(depth/(uE*uFog), 2.)), d.z > -.004*length(d) ? 0. : exp(-far*.045), uDeep);
    col = mix(pc, ic, k);
  }
  if (uLift > 0.) { vec2 at, lf = leaf(uC, d, at); float fz = lf.x*dot(d, uWi); if (lf.x > 0. && fz < depth) { float fp = fz/uF*uView.y/uRes.y, k = smoothstep(-fp*.7, fp*.7, lf.y); if (k > 0.) { vec2 q = vec2(uQo.x + at.x, uQo.z - at.y); float rim = sm(1. - lf.y/(uE*.05)); vec3 c = vec3(soaked(at)*(1. + .45*uDeep)*mix(.95, .012, smoothstep(.0, .75, printed(q, fp))*step(uE*.42, at.y))*(1. - .22*sm(1. - at.y/uQs.y)) + rim*.04); col = mix(col, c, k); if (k > .5) depth = fz; } } }
  float coc = uAp*(depth - uFocus)/depth; if (coc > 0.) coc *= uFar;
  O = vec4(min(col, 6.), clamp(coc, -40., 40.));
}`;

export const DOWN = HEAD + `uniform sampler2D tI; uniform vec2 uN; uniform float uDeep; void main(){ vec2 u = gl_FragCoord.xy/uN, e = .5/uN; vec3 c = vec3(0.); float w = 0.; for (int j=0;j<2;j++) for (int i=0;i<2;i++) { vec3 s = textureLod(tI, u + e*(vec2(i,j)*2.-1.)*.5, 1.).rgb; float k = mix(1./(1.+max(s.r-1.,0.)), 1., uDeep); c += s*k; w += k; } c /= w; O = vec4(max(c - mix(.96, .9, uDeep), 0.), 1.); }`;
export const POST = HEAD + NOISE + MIX + `uniform sampler2D tI, tB; uniform vec2 uRes; uniform float uPx, uLit, uSeed, uTaps, uVig, uDeep, uFade; vec3 film(vec3 x){ x *= .82; return clamp((x*(2.51*x + .03))/(x*(2.43*x + .59) + .14), 0., 1.); }
vec3 wide(vec2 u, float l){ vec2 e = .75*exp2(l)/vec2(textureSize(tB, 0)); return (textureLod(tB, u + e, l).rgb + textureLod(tB, u - e, l).rgb + textureLod(tB, u + vec2(e.x, -e.y), l).rgb + textureLod(tB, u + vec2(-e.x, e.y), l).rgb)*.25; }
float lu(vec2 u){ return min(textureLod(tI, u, 0.).g, 1.); }
// edges: look along the edge instead of across it
vec3 clean(vec2 u, vec3 c){ vec2 e = 1./uRes; float a = lu(u + vec2(-.5,-.5)*e*2.), b = lu(u + vec2(.5,-.5)*e*2.), d = lu(u + vec2(-.5,.5)*e*2.), f = lu(u + vec2(.5,.5)*e*2.), m = min(c.g, 1.), lo = min(m, min(min(a,b),min(d,f))), hi = max(m, max(max(a,b),max(d,f))); if (hi - lo < max(.04, hi*.12)) return c;
  vec2 g = vec2(-((a+b)-(d+f)), (a+d)-(b+f)); g = clamp(g/(min(abs(g.x),abs(g.y)) + max((a+b+d+f)*.03, .008)), -8., 8.)*e; vec3 p = .5*(textureLod(tI, u - g/6., 0.).rgb + textureLod(tI, u + g/6., 0.).rgb), q = p*.5 + .25*(textureLod(tI, u - g*.5, 0.).rgb + textureLod(tI, u + g*.5, 0.).rgb); float l = min(q.g, 1.); return l < lo || l > hi ? p : q; }
void main(){ vec2 u = gl_FragCoord.xy/uRes; vec4 c0 = textureLod(tI, u, 0.); vec3 c = clean(u, c0.rgb);
  float me = abs(c0.a)*uPx, mx = me; mx = max(mx, abs(textureLod(tI, u, 4.).a)*uPx);
  if (mx > .6) { vec3 s = c; float w = 1.; float a0 = h1(gl_FragCoord.xy + 7.)*6.2832; for (float i = 1.; i <= uTaps; i++) { float r = sqrt(i/uTaps)*mx, a = a0*.0 + i*2.39996; vec2 o = vec2(cos(a), sin(a))*r/uRes; vec4 q = textureLod(tI, u + o, log2(max(1., mx*.28))); float cr = abs(q.a)*uPx; if (q.a > c0.a) cr = min(cr, me*1.6 + .5); float k = sm(cr - r + 1.); s += q.rgb*k; w += k; } c = s/w; }
  vec3 b = textureLod(tB, u, 1.).rgb*.30 + textureLod(tB, u, 2.5).rgb*.30 + textureLod(tB, u, 4.).rgb*.25; if (uDeep > 0.) b = mix(b, wide(u, 0.)*1.8 + wide(u, 1.)*.64 + wide(u, 2.)*.512 + wide(u, 3.)*.41 + wide(u, 4.)*.328, uDeep); c += b*.16*uLit;   // in the deep the glow of ../acts/stage.js
  vec2 v = u - .5; float foot = uRes.y > uRes.x ? .30 : .20; vec3 cd = pow(film(c*vec3(1., .985, .96)*(1. - .5*dot(v, v))*uFade)*mix(.13, 1., smoothstep(foot*.35, foot, u.y)), vec3(1./2.2)); c *= 1. - uVig*sm(dot(v, v)*1.9 - .12);   // cd: the finish of ../acts/stage.js
  c = c/(1. + max(c - .93, 0.)*.55); c = clamp(c, 0., 1.); c = mix(12.92*c, 1.055*pow(c, vec3(1./2.4)) - .055, step(.0031308, c)); c = mix(c, cd, uDeep);
  float g = h1(gl_FragCoord.xy + uSeed*91.) + h1(gl_FragCoord.xy + uSeed*37. + 400.) - 1.; c += g*(.0022 + .012*uLit*(1. - .5*c.r)); O = vec4(c, 1.); }`;
