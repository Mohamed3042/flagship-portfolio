// MK Cleaner. A thick pane comes up out of the ink, tarred over. Wipe: the tar goes where the hand goes and collects in a heavy bead; let go and the bead runs down. Behind the glass is deep water and the light.
// What is yours sticks to the glass and stays: a print, a letter, a strip of film, a cassette, an instant photo. When most of it is free the rest slides off by itself, and the line says how much (counted from the picture, never made up).
// The tar is a field on the glass: r = the set coat (only a hand moves it), g = the thin smear it leaves (amber against the light), b = loose tar (runs down), a = the way it was wiped. Units are metres; the camera is the sheared one of rest.js.
import { ROOM, QUAD } from "../stage.js";
import { SEA, seaHand } from "./rest.js";
import { createLens, programs } from "./lens-a.js";
import { mix, clamp, smooth, dice, ears, free_, onPic } from "./tools-c.js";

const THICK = .10, REL = .022;                                       // the glass; one unit of tar height in metres
const PANE = { wide: { W: 2.6, H: 1.28, z: 2.3, x: 0, yaw: -.10, eye: [.70, .115], cells: [640, 315] }, tall: { W: 1.02, H: 1.48, z: 2.9, x: 0, yaw: -.07, eye: [.80, .127], cells: [320, 464] } };
// where the five things hang: place in the picture of them (3 x 2 cells), middle x and y on the pane, size of a cell, turn
const THINGS = { wide: [[0, -.80, .84, .66, .02], [2, .93, .66, .74, .03], [3, .02, .36, .92, -.10], [4, .27, .93, .52, -.04], [5, -.98, .33, .46, -.10]], tall: [[0, -.15, 1.20, .62, .02], [4, .24, .92, .44, .05], [3, -.02, .66, .84, -.06], [2, .25, .31, .54, .02], [5, -.24, .36, .44, -.06]] };
const SAID = { en: (n) => `${n}% free again. Your five things stayed.`, ar: (n) => `عادت ${n}٪ من المساحة، وأشياؤك الخمسة بقيت.` };

const PLACE = ROOM + `
uniform vec3 eye, O, U, N, size; uniform vec2 cam;                   // cam: pitch, focal length. The pane: its foot, its right, towards the eye; width, height, thickness
vec2 seen(vec3 w, float asp){ vec3 d = w - eye; return vec2(d.x*cam.y/d.z/asp, (d.y*cam.y/d.z + cam.x)/.95) + .5; }
`;
// the tar that the hand pushes in front of it: a bent roll. bead: place, how wide the hand is, how thick the roll
const BEAD = `
uniform vec4 bead; uniform vec2 way;
float beadH(vec2 p){ if(bead.w <= .0005) return 0.; vec2 q = p - bead.xy; if(dot(q, q) > bead.z*bead.z*5.) return 0.; float u = dot(q, way), v = dot(q, vec2(-way.y, way.x)), R = bead.z, c = v/(R*1.06); if(abs(c) >= 1. || u < -R || u > R*2.2) return 0.; float t = sqrt(1. - c*c), w = bead.w*(.60 + .40*t)*(1. + .34*(noise(vec2(v*26. + 3., 1.)) - .5)), x = u - R*(.30 + .58*sqrt(max(1. - c*c*.86, 0.))); x /= x > 0. ? w*.82 : w*1.05; return sqrt(max(1. - x*x, 0.))*w/${REL}*.95*smoothstep(0., .62, t); }
`;
// ---- the field
const COAT = ROOM + `in vec2 uv; out vec4 o; uniform vec3 size;
float tongue(vec2 p, float n, float s){ float i = floor(p.x*n), f = fract(p.x*n) - .5, a = hash12(vec2(i, s)), b = hash12(vec2(i, s + 9.)); f += (b - .5)*.35; float foot = size.y*(.02 + .95*a*a), w = .30 + .17*b, top = p.y - foot, r = top < 0. ? length(vec2(f/w, top*n/w*.8)) : abs(f/w)*mix(1.18, .92, exp(-top*9.)); return sqrt(max(1. - r*r, 0.))*mix(.75, 1.25, exp(-max(top, 0.)*6.)); }   // one run of tar: a long back and a thick round front
void main(){ vec2 p = uv*size.xy, q = p + vec2(.012, 0.)*(noise(p*vec2(9., 5.)) - .5)*2.; float a = noise(vec2(p.x*5., p.y*1.7 + 4.)), b = noise(p*vec2(13., 7.) + a*3.);
  float h = .42 + .40*a + .20*b + 1.25*max(tongue(q, 5.2, 1.), .85*tongue(q + vec2(.31, 0.), 8.3, 5.)) + .40*tongue(q + vec2(.17, 0.), 17., 3.); float crack = abs(noise(p*vec2(1.9, 2.4) + 21.)*.7 + noise(p*vec2(5.2, 6.4) + 3.)*.3 - .47); h *= mix(.10, 1., smoothstep(.0, .016, crack + .05*smoothstep(.62, .45, noise(p*2. + 5.)))); vec2 e = min(p, size.xy - p); h *= .75 + .25*smoothstep(0., .04, min(e.x, e.y)); o = vec4(h, 1., 0., 0.); }`;
const BED = ROOM + `in vec2 uv; out vec4 o; uniform vec3 size; void main(){ vec2 p = uv*size.xy, q = p + vec2(.03, 0.)*(noise(p*vec2(12., 7.)) - .5); o = vec4(noise(vec2(q.x*12., q.y*1.2))*.55 + noise(vec2(q.x*31. + 7., q.y*2.4))*.45, .30 + .95*pow(noise(vec2(p.x*9. + 5., p.y*.9)), 1.3), noise(p*vec2(20., 7.)), 1.); }`;
const SWEEP = PLACE + BEAD + `in vec2 uv; out vec4 o; uniform sampler2D A, things; uniform vec4 from; uniform vec2 press; uniform float stamp, ridge;      // from: the last place of the hand and this one; press: its radius, how hard
void main(){ vec4 s = texture(A, uv); vec2 p = uv*size.xy, w = from.zw - from.xy; float L = length(w), k = L > 1e-5 ? dot(p - from.xy, w)/(L*L) : 0.; vec2 q = p - from.xy - w*clamp(k, 0., 1.), D = L > 1e-4 ? w/L : way, S = vec2(-D.y, D.x); float d = length(q), side = dot(p - from.xy, S), along = dot(p, D);
  if(press.y > 0.){ float R = press.x*(1. - .10*noise(vec2(along*24., side > 0. ? 3. : 9.)) - .05*noise(p*70.)), k0 = smoothstep(R, R*.82, d)*press.y;
    float fine = noise(vec2(side*95. + 4., along*3.))*.6 + noise(vec2(side*240., along*5.))*.4, keep = .045 + .62*pow(fine, 3.2); vec2 e = vec2(.006, 0.); float a = texture(things, uv).a, rim = clamp((abs(texture(things, uv + e.xy/size.xy).a - texture(things, uv - e.xy/size.xy).a) + abs(texture(things, uv + e.yx/size.xy).a - texture(things, uv - e.yx/size.xy).a))*.8, 0., 1.);
    s.r *= 1. - k0*.985; s.b *= 1. - k0*.97; s.g *= 1. - k0*(1. - min(1., keep + rim*.35 - a*.02)); if(k0 > .3) s.a = atan(D.y, D.x);
    if(k > 0. && k <= 1.){ float x = (abs(side) - R*1.10)/(press.x*.13); s.b += ridge*exp(-x*x)*(.45 + 1.1*noise(p*19.)); } }
  s.b += beadH(p)*stamp; if(stamp > 0.) s.g = max(s.g, step(.05, beadH(p)*stamp)); o = s; }`;
const FLOW = `in vec2 uv; out vec4 o; uniform sampler2D A, B; uniform float dt, slip, loosen;     // slip: everything lets go; loosen: down to where the coat has come loose (0 to 1 of the height)
vec4 S(ivec2 c){ return texelFetch(A, clamp(c, ivec2(0), textureSize(A, 0) - 1), 0); } vec4 G(ivec2 c){ return texelFetch(B, clamp(c, ivec2(0), textureSize(B, 0) - 1), 0); }
float fx(vec4 a, vec4 b, vec4 ga, vec4 gb){ float v = (gb.r - ga.r)*1.6 + (a.b - b.b)*.30, h = min(v > 0. ? a.b : b.b, 1.6); return clamp(v*h, -.22, .22)*h*.45; }
float fy(vec4 a, vec4 g){ float h = max(a.b - .045 - .05*step(.12, a.r), 0.), q = h*h; return min(h*mix(.34, .46, slip), (.62 + 2.*slip)*q*h/(q + .55)*g.g*(1. - .45*smoothstep(.1, .5, a.r))); }
void main(){ ivec2 c = ivec2(gl_FragCoord.xy), X = ivec2(1, 0), Y = ivec2(0, 1), M = textureSize(A, 0) - 1; vec4 s = S(c), g = G(c); float h = s.b;
  if(c.x > 0) h += fx(S(c - X), s, G(c - X), g); if(c.x < M.x) h -= fx(s, S(c + X), g, G(c + X)); if(c.y < M.y) h += fy(S(c + Y), G(c + Y)); h -= fy(s, g); s.b = max(h, 0.);
  if(slip > 0.){ float k = smoothstep(loosen - .02, loosen + .10, uv.y + .14*(g.b - .5))*min(1., dt*9.); s.b += s.r*k; s.r -= s.r*k; if(s.b < .30) s.b *= 1. - dt*3.; s.g += (.030 - s.g)*min(1., dt*2.2)*step(s.b, .10)*step(s.r, .05); }
  if(s.b > .06) s.g = max(s.g, min(1., s.b*2.5)); else if(s.r < .05) s.g += (min(s.g, .26) - s.g)*dt*.9; o = s; }`;
const SKIN = `in vec2 uv; out vec4 o; uniform sampler2D A; uniform vec3 size; void main(){ vec2 e = 1./vec2(textureSize(A, 0)); float h[9]; for(int i = 0; i < 9; i++){ vec4 s = texture(A, uv + e*1.15*vec2(i%3 - 1, i/3 - 1)); h[i] = s.r + s.b; } vec2 c = 8.*1.15*e*size.xy; o = vec4(h[4]*.36 + (h[1] + h[3] + h[5] + h[7])*.11 + (h[0] + h[2] + h[6] + h[8])*.05, (h[2] + 2.*h[5] + h[8] - h[0] - 2.*h[3] - h[6])/c.x, (h[6] + 2.*h[7] + h[8] - h[0] - 2.*h[1] - h[2])/c.y, 1.); }`;
const HANG = `in vec2 uv; out vec4 o; uniform sampler2D atlas; uniform vec3 size; uniform vec4 at[5]; uniform float cell[5]; void main(){ vec4 c = vec4(0.); vec2 p = uv*size.xy; for(int i = 0; i < 5; i++){ vec2 q = p - at[i].xy; float a = at[i].w; q = vec2(q.x*cos(a) + q.y*sin(a), q.y*cos(a) - q.x*sin(a))/at[i].z; vec2 u = (q + .5 + vec2(mod(cell[i], 3.), cell[i] < 2.5 ? 1. : 0.))/vec2(3., 2.); vec4 t = textureLod(atlas, u, log2(${(512).toFixed(1)}/at[i].z*size.x/float(textureSize(atlas, 0).x)*.5)); if(max(abs(q.x), abs(q.y)) < .497) c = mix(c, vec4(t.rgb*t.a, t.a), 1.)*t.a + c*(1. - t.a)*(1. - step(1., 0.)); } o = c; }`;

// ---- behind the glass: deep water, the light high up on the right, seen from below
const DEEP = PLACE + `in vec2 uv; out vec4 o; uniform float time, aspect, on, wide_; uniform vec2 sun;
void main(){ vec2 q = (uv - .5)*vec2(aspect, 1.), s = vec2(q.x, q.y*.95 - cam.x)/cam.y, r = s - sun; float l = length(r*vec2(1., 1.12))*wide_, up = smoothstep(-.42, .34, s.y);
  vec3 c = mix(vec3(.0010, .0065, .0125), vec3(.006, .056, .088), up*up); c += vec3(.030, .170, .235)*exp(-l*4.6)*1.35 + vec3(.34, .74, .82)*exp(-l*13.)*1.25 + vec3(1., .985, .93)*(exp(-l*l*900.)*7. + exp(-l*34.)*1.6);
  vec2 f = s - sun - vec2(.02, .22); float a = atan(f.x, -f.y), w = noise(vec2(a*13. + 4., time*.10))*noise(vec2(a*29. - time*.07, 3. + time*.05)) + .5*noise(vec2(a*61. + 8., time*.16))*noise(vec2(a*17., 9. - time*.06)); c += vec3(.08, .33, .43)*pow(w, 1.9)*3.0*exp(-length(f)*2.3)*smoothstep(.02, .28, length(f));
  if(s.y > .004){ float t = .30/s.y; vec2 p = vec2(s.x*t, t); p += .35*vec2(noise(p*.9 + time*.10), noise(p*.8 - time*.08 + 5.)); float k = 1. - abs(noise(p*vec2(2.1, 1.5) + vec2(time*.05, -time*.10))*2. - 1.), m = 1. - abs(noise(p*vec2(4.7, 3.1) + 7. - time*.09)*2. - 1.); float near = exp(-abs(s.x - sun.x)*2.6); c += vec3(.24, .62, .72)*(pow(k, 9.)*.8 + pow(k*m, 6.)*1.5)*exp(-t*.20)*(.12 + near)*smoothstep(.02, .16, s.y); }
  o = vec4(c*on, 1.); }`;
// what the pane gives to the hall, seen from the pane itself: for the mirror of the sea and for the light in the air. a: 1 where the glass is free
const PAPER = `vec3 paper(vec4 t, vec3 far, vec3 near){ far /= 1. + dot(far, vec3(.3, .55, .15))*.75; return t.rgb*(far*1.2 + dot(far, vec3(.3, .55, .15))*vec3(1.15, .98, .80)) + near*t.rgb; }
vec3 through(float e){ return exp(-e*vec3(.80, 1.95, 4.4)); }`;
const FACE = PLACE + BEAD + PAPER + `in vec2 uv; out vec4 o; uniform float aspect; uniform sampler2D skin, tar, things, deep; void main(){ vec2 p = uv*size.xy; vec3 w = O + U*(p.x - size.x*.5) + vec3(0., p.y, 0.); vec2 s = seen(w, aspect); vec4 t = texture(tar, uv), h = texture(things, uv); float e = (texture(skin, uv).x + beadH(p))*9. + t.g*.55; vec3 c = textureLod(deep, s, 1.5 + 2.*t.g).rgb; c = mix(c, paper(h/max(h.a, .001), textureLod(deep, s, 5.).rgb, vec3(0.)), h.a);
  vec2 b = smoothstep(vec2(0.), vec2(.01), min(p, size.xy - p)); o = vec4(c*through(e)*b.x*b.y, smoothstep(.16, .05, t.r + t.b)*smoothstep(.95, .55, t.g)); }`;
const COUNT = `in vec2 uv; out vec4 o; uniform sampler2D face; void main(){ vec4 c = vec4(0.); vec2 f = (floor(uv*4.) + .5)/4.; for(int i = 0; i < 16; i++) c += textureLod(face, f + (vec2(i%4, i/4) - 1.5)/16., log2(float(textureSize(face, 0).x)/16.)); c /= 16.; o = vec4(c.a, dot(c.rgb, vec3(.3, .55, .15))*.25, 0., 1.); }`;
// the light that falls through what is free, in the air of the hall: every point asks along the way to the sun what stands in the glass there
const AIR = PLACE + `in vec2 uv; out vec4 o; uniform float aspect; uniform vec2 sun; uniform sampler2D face; void main(){ vec2 q = (uv - .5)*vec2(aspect, 1.); vec3 d = normalize(vec3(q.x, q.y*.95 - cam.x, cam.y)), L = normalize(vec3(sun, 1.)), a = eye - O; vec3 lo = vec3(dot(a, U), a.y, dot(a, N)), ld = vec3(dot(d, U), d.y, dot(d, N)), ll = vec3(dot(L, U), L.y, dot(L, N)); float far = -lo.z/ld.z; if(d.y < -.002) far = min(far, -eye.y/d.y); far = max(far, .2); vec3 c = vec3(0.);
  for(int i = 0; i < 18; i++){ float t = far*(.10 + .90*(float(i) + .5)/18.); vec3 p = lo + ld*t; float s = p.z/-ll.z; vec2 f = (p + ll*s).xy/size.xy + vec2(.5, 0.); vec2 k = smoothstep(vec2(-.05), vec2(.05), f)*smoothstep(vec2(1.05), vec2(.95), f); vec3 x = textureLod(face, f, 1.4 + s*1.6).rgb; c += x/(1. + dot(x, vec3(.3, .55, .15))*.9)*k.x*k.y*exp(-s*1.7); } o = vec4(c*far/18., 1.); }`;

const MAIN = PLACE + SEA + BEAD + PAPER + `in vec2 uv; out vec4 o; uniform vec2 res; uniform sampler2D skin, tar, things, deep, face, air; uniform vec4 rings[4]; uniform float amb, flat_, hall, dust, wet_;
vec2 swell(vec2 p){ vec2 s = vec2(0.); for(int i = 0; i < 4; i++){ vec4 r = rings[i]; if(r.w <= .001) continue; vec2 d = p - r.xy; float l = length(d) + 1e-4, x = l - r.z*.85 - .02, w = .035 + r.z*.13; s += d/l*r.w*exp(-x*x/(w*w))*sin(x*46./(1. + r.z*2.2))/(1. + r.z*2.2); } return s; }
// the hall in front of the pane: a tall soft window behind you on the left, the long lamp overhead, nothing else
float pane_(vec2 p, vec2 at, vec2 hw, float e, float w){ vec2 d = abs(p - at) - hw; e += w; return (1. - smoothstep(-e, e, d.x))*(1. - smoothstep(-e, e, d.y))*min(1., hw.x/(hw.x + w))*min(1., hw.y/(hw.y + w)); }
vec3 front(vec3 r, float e, float body){ float z = max(dot(r, N), .05); vec2 p = vec2(dot(r, U), r.y)/z, fw = fwidth(p); float w = min(length(fw), 1.5); return vec3(1., .985, .96)*hall*(pane_(p, vec2(-.74, .80), vec2(.20, .44), .07 + e, w)*3.2 + pane_(p, vec2(-.45, .42), vec2(.34, .46), .42, w)*1.05*body + pane_(p, vec2(1.35, .25), vec2(.10, .95), .05 + e, w)*1.5 + pane_(p, vec2(.1, -1.3), vec2(1.2, .2), .25, w)*.12 + .004); }
void main(){ vec2 q = (uv - .5)*vec2(aspect, 1.); vec3 d = normalize(vec3(q.x, q.y*.95 - cam.x, cam.y)), a = eye - O, lo = vec3(dot(a, U), a.y, dot(a, N)), ld = vec3(dot(d, U), d.y, dot(d, N)), col = vec3(0.); float ts = d.y < -.004 ? -eye.y/d.y : 1e4, tp = -lo.z/ld.z, far = 40.; vec2 P = (lo + ld*tp).xy; float px = tp/(cam.y*res.y);
  float edge = min(size.x*.5 - abs(P.x), size.y - P.y), cover = smoothstep(-px*.7, px*.7, edge + .0*P.y)*step(tp, ts)*step(0., tp);
  if(ts < 1e3 && cover < 1.){ vec2 p = eye.xz + d.xz*ts; vec3 n = seaN(p, ts); n.xz = n.xz*flat_ + swell(p); n = normalize(n); vec3 r = reflect(d, n); r.y = abs(r.y) + 1e-4; float soft = .015 + ts*.010, c = max(dot(n, -d), 0.); col = room(r, soft)*amb;
    vec3 b = vec3(p.x, 0., p.y) - O, bo = vec3(dot(b, U), b.y, dot(b, N)), bd = vec3(dot(r, U), r.y, dot(r, N)); if(bo.z > 0. && bd.z < -.01){ float t = -bo.z/bd.z; vec2 f = (bo + bd*t).xy/size.xy + vec2(.5, 0.); float e = .004 + t*.03; vec2 k = smoothstep(vec2(-e), vec2(e), f)*smoothstep(vec2(1. + e), vec2(1. - e), f); col = mix(col, vec3(0.), k.x*k.y*(1. - amb)) + textureLod(face, f, .8 + t*1.5).rgb*k.x*k.y*1.7; }
    col *= fresnel(c, .045)*exp(-ts*.045); far = ts*d.z; }
  if(cover > 0.){ vec2 f = P/size.xy + vec2(.5, 0.), cell = 1./vec2(textureSize(skin, 0)); vec4 K = texture(skin, f), T = texture(tar, f); vec2 p = f*size.xy; float bh = beadH(p), e = .003; if(bead.w > .0005){ vec2 g = vec2(beadH(p + vec2(e, 0.)) - beadH(p - vec2(e, 0.)), beadH(p + vec2(0., e)) - beadH(p - vec2(0., e)))/(2.*e); float m = smoothstep(-.25, .25, bh - K.x*.7); K.x = mix(K.x, bh + K.x*.3, m); K.yz = mix(K.yz, g, m); }
    vec2 D = vec2(cos(T.a), sin(T.a)); float ac = dot(p, vec2(-D.y, D.x)), al = dot(p, D), str = noise(vec2(ac*430., al*7.))*.55 + noise(vec2(ac*1100., al*13.))*.45, smear = T.g*(.45 + 1.1*str); smear *= .8 + .4*noise(p*60.);
    float tarred = smoothstep(.015, .11, K.x), soft = .035 + .04*noise(p*9.); vec2 g = K.yz*${REL}*mix(1., 2.9, tarred); g /= 1. + length(g)*.85; g += (vec2(noise(p*21.), noise(p*21. + 17.)) - .5)*.07*tarred; vec3 n = normalize(N - U*g.x - vec3(0., g.y, 0.)), v = -d;
    // through the glass: a ray that would leave by the narrow side is thrown back, that is the bright edge of a thick pane
    vec3 rl = refract(ld, vec3(0., 0., 1.), 1./1.5); vec2 E = P + rl.xy/-rl.z*size.z; float over = max(abs(E.x) - size.x*.5, max(E.y - size.y, 0.)), inside = smoothstep(0., .004, max(abs(E.x) - size.x*.5, E.y - size.y)); vec2 su = uv; if(inside > 0.){ su = seen(O + U*(sign(E.x)*(size.x*.5 - max(over, 0.)*3.) ) + vec3(0., min(E.y, 2.*size.y - E.y), 0.), aspect); }
    vec2 bend = -g*.05*(1. - tarred) + (vec2(noise(p*5.), noise(p*5. + 9.)) - .5)*.004; vec3 far_ = textureLod(deep, uv, 5.5).rgb, bg = textureLod(deep, mix(uv, su, inside) + bend, .4 + smear*4.5).rgb; bg = mix(bg, bg*vec3(.52, .86, .84) + far_*vec3(.10, .26, .25), inside);
    vec4 h = texture(things, f); vec2 te = vec2(.004)/size.xy; float lee = texture(things, f + vec2(-te.x, te.y)*2.4).a; bg *= 1. - .38*lee*(1. - h.a); vec3 nr = vec3(.016)*hall; vec3 th = paper(h/max(h.a, .001), textureLod(deep, uv, 4.5).rgb, nr); bg = mix(bg, th, h.a);
    
    vec3 c = bg*through(K.x*9. + smear*.55); float nv = max(dot(n, v), 0.); vec3 r = reflect(d, n);
    c += front(r, soft, mix(.30, 1., smoothstep(.25, 1.35, K.x)))*fresnel(nv, .05)*mix(.8*(1. - h.a*.7), 4.6, tarred); c += far_*through(K.x*2.2)*tarred*.05; float rim_ = smoothstep(.0085, .0045, edge)*smoothstep(-.001, .0015, edge)*mix(1., .10 + .55*smoothstep(.50, .30, noise(p*vec2(13., 9.) + 3.)), tarred); c += (far_*1.5 + textureLod(deep, uv, 3.).rgb*1.1 + vec3(.010, .030, .035)*hall)*rim_;
    col = mix(col, c, cover); far = mix(far, tp*d.z, step(.5, cover)); }
  col += texture(air, uv).rgb*dust; o = vec4(col, far); }`;

const L_ = 48, M_ = 24;                                              // the small copy of the coat that the hand asks how much it has moved
export default {
  id: "wipe", work: "mk-cleaner", gesture: { en: "wipe it clean", ar: "امسح حتى يصفو" }, href: "https://media.mkcloudapp.com/motion/mk-cleaner/window-1.mp4",
  words: { en: ["MK Cleaner", "Frees your disk. What is yours stays."], ar: ["MK Cleaner", "يوفّر مساحة على جهازك، وما يخصّك يبقى."] },
  steps: { en: ["Wipe the glass clean.", "Keep wiping. Your things stay."], ar: ["امسح السواد عن الزجاج.", "واصل المسح. أشياؤك تبقى."] },
  open: { en: "Watch it work · 0:51", ar: "شاهده يعمل · 0:51" },
  knobs: { hand: { en: "How wide the hand wipes", ar: "عرض المسحة", min: .7, max: 1.5, step: .05, is: 1 }, heavy: { en: "How heavy the tar is", ar: "ثقل القطران", min: .4, max: 1.6, step: .1, is: 1 }, light: { en: "How bright it is behind the glass", ar: "قوة الضوء خلف الزجاج", min: .6, max: 1.5, step: .05, is: 1 } },
  get demo() { return innerHeight > innerWidth ? [[1.9, .22, .20, "down"], [2.6, .80, .17, "move"], [3.3, .20, .29, "move"], [4.0, .82, .33, "move"], [4.8, .18, .42, "move"], [5.5, .84, .47, "move"], [6.0, .70, .52, "up"], [6.7, .14, .56, "down"], [7.5, .86, .60, "move"], [8.3, .20, .66, "move"], [8.8, .50, .68, "up"], [13, .5, .6, "move"]]
    : [[1.9, .22, .22, "down"], [2.8, .60, .17, "move"], [3.4, .80, .26, "move"], [4.3, .42, .36, "move"], [4.9, .20, .43, "move"], [5.8, .55, .50, "move"], [6.3, .82, .46, "move"], [6.8, .84, .60, "move"], [7.7, .50, .63, "move"], [8.5, .17, .62, "move"], [8.8, .16, .52, "up"], [13.4, .5, .6, "move"]]; },
  still: 6.5,

  async load(S) {
    this.free(S); const gl = S.gl, R = this.R = {}; this.S = S; this.lens = createLens(S, 0); this.move = seaHand(); this.shape(S);
    R.atlas = await S.picture(new URL(`../pictures/wipe-things${S.lang === "ar" ? "-ar" : ""}.webp`, import.meta.url).href); const P = this.pane, U = { size: this.size3() }, on = (t) => (p) => S.pass(p, t(), U);
    const all = await programs(S, { coat: [COAT, QUAD, on(() => R.tar.write)], bedP: [BED, QUAD, on(() => R.bed)], hang: [HANG, QUAD, on(() => R.things)], sweep: [SWEEP, QUAD, on(() => R.tar.write)], flow: [FLOW, QUAD, on(() => R.tar.write)], skinP: [SKIN, QUAD, on(() => R.skin)], deepP: [DEEP, QUAD, on(() => R.deep)], faceP: [FACE, QUAD, on(() => R.face)], count: [COUNT, QUAD, on(() => R.few)], airP: [AIR, QUAD, on(() => R.air)], main: [MAIN, QUAD, (p) => { this.lens.begin(true); S.set(p, U); gl.drawArrays(gl.TRIANGLES, 0, 3); }], ...this.lens.list() }, "wipe");
    this.lens.take(all); for (const k in all) if (k !== "gather" && k !== "lay") R[k] = all[k]; this.pbo = gl.createBuffer(); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, this.pbo); gl.bufferData(gl.PIXEL_PACK_BUFFER, 64, gl.STREAM_READ); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); this.hang(S); this.enter(S);
  },
  shape(S) {   // everything that depends on the form of the picture
    const R = this.R, P = this.pane = PANE[S.tall ? "tall" : "wide"], [a, b] = P.cells; this.tall = S.tall; for (const k of ["tar", "skin", "bed", "things", "face", "few", "deep", "air"]) R[k] && R[k].free();
    R.tar = S.pair(a, b); R.skin = S.target(a, b); R.bed = S.target(a, b); const w = S.tall ? 720 : 1440; R.things = S.target(w, w*P.H/P.W, { mips: true }); R.face = S.target(S.tall ? 256 : 512, S.tall ? 384 : 256, { mips: true }); R.few = S.target(4, 4, { fmt: "rgba8" }); this.screen(S);
  },
  screen(S) { const R = this.R; R.deep && R.deep.free(); R.air && R.air.free(); R.deep = S.target(S.w/2, S.h/2, { mips: true }); R.air = S.target(S.w/4, S.h/4); },
  size3() { return [this.pane.W, this.pane.H, THICK]; },
  hang(S) { const R = this.R, L = THINGS[S.tall ? "tall" : "wide"]; S.pass(R.hang, R.things, { atlas: R.atlas, size: this.size3(), at: L.flatMap(([, x, y, s, a]) => [x + this.pane.W/2, y, s, a]), cell: L.map((x) => x[0]) }); S.mips(R.things); },
  enter(S) { this.E?.still();
    const R = this.R, U = { size: this.size3() }; S.pass(R.coat, R.tar.write, U); R.tar.swap(); S.pass(R.bedP, R.bed, U);
    Object.assign(this, { t: 0, rnd: dice(5), P: null, on: false, way: [1, 0], V: 0, R0: 0, free_: 0, lit: 0, seenN: 0, done: 0, gone: 0, idle: 0, hint: 0, auto: null, row: 0, rings: [], ringAt: 0, due: [], told: 0, exp: 1, sq: 0, owe: 0, sync: null, down0: null, last: null, cells: new Float32Array(L_*M_).fill(.62), touched: false });
  },
  ring(x, a) { const P = this.pane; this.rings[this.ringAt++ % 4] = [P.x + Math.cos(P.yaw)*x, P.z + Math.sin(P.yaw)*x - .02, 0, a]; },

  // ---- the hand. at(): where it lies on the pane, metres from its lower left
  at(x, y) { const C = this.cam; if (!C) return null; const P = this.pane, S = this.S, d = [(x - .5)*S.w/S.h, (.5 - y)*.95 - C.cam[0], C.cam[1]], n = C.N, a = C.eye.map((v, i) => v - C.O[i]), t = -(a[0]*n[0] + a[1]*n[1] + a[2]*n[2])/(d[0]*n[0] + d[1]*n[1] + d[2]*n[2]), p = a.map((v, i) => v + d[i]*t); return [p[0]*C.U[0] + p[2]*C.U[2] + P.W/2, p[1]]; },
  hand(S, e) {
    if (this.gone) return; this.idle = 0; this.hint = 0; const key = !!e.key;
    if (e.type === "down") { this.touched = true; this.t = Math.max(this.t, .9); this.down0 = { x: e.x, y: e.y, t: this.t }; if (key) { if (!this.auto && !this.done) this.auto = { t: 0, y: this.pane.H - (this.row + .5)*this.pane.H/(S.tall ? 6 : 5), s: this.row % 2 ? -1 : 1 }; return; } this.auto = null; this.on = true; this.P = null; this.press = 0; }
    else if (e.type === "up") { const D = this.down0; this.on = false; if (this.done && this.t - this.done > 2.4 && D && this.t - D.t < .4 && Math.hypot(e.x - D.x, e.y - D.y) < .03 && S.go && !key) S.go(this.href); this.down0 = null; }
  },
  // the hand goes from a to b: the coat goes, the bead grows, the rest is pressed out to both sides
  stroke(S, a, b, r, hard) {
    const P = this.pane, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), R = this.R; if (L > 1e-4) { const k = 1 - Math.exp(-L/(.05 + this.V*.6)), w = this.way, x = w[0] + (dx/L - w[0])*k, y = w[1] + (dy/L - w[1])*k, l = Math.hypot(x, y); this.way = l > .05 ? [x/l, y/l] : [dx/L, dy/L]; }
    const T = L > 1e-4 ? [dx/L, dy/L] : this.last || [1, 0], even = this.last && L > 1e-4 ? Math.pow(clamp(T[0]*this.last[0] + T[1]*this.last[1]), 400) : 0; if (L > 1e-4) this.last = T; let got = 0; const cx = P.W/L_, cy = P.H/M_; for (let j = Math.max(0, Math.floor((Math.min(a[1], b[1]) - r)/cy)); j < Math.min(M_, (Math.max(a[1], b[1]) + r)/cy); j++) for (let i = Math.max(0, Math.floor((Math.min(a[0], b[0]) - r)/cx)); i < Math.min(L_, (Math.max(a[0], b[0]) + r)/cx); i++) { const x = (i + .5)*cx, y = (j + .5)*cy, k = L > 1e-5 ? clamp(((x - a[0])*dx + (y - a[1])*dy)/(L*L)) : 0, d = Math.hypot(x - a[0] - dx*k, y - a[1] - dy*k), w = (1 - smooth(r*.75, r*1.05, d))*hard, c = this.cells; got += c[j*L_ + i]*w*cx*cy; c[j*L_ + i] *= 1 - w; }
    this.V += got; const thick = L > 1e-4 ? got/(L*2*r) : 0; S.pass(R.sweep, R.tar.write, { ...this.U, A: R.tar.read, things: R.things, from: [...a, ...b], press: [r, hard], bead: [0, 0, 1, 0], way: this.way, stamp: 0, ridge: even*Math.min(.9, thick*(.55 + Math.min(1, this.V*2)*.8)) }); R.tar.swap(); this.sq += L; return got;
  },
  bead(r) { return this.V > .0004 && this.P ? [...this.P, r, .012 + .052*(1 - Math.exp(-this.V*5.5/(r*2)))] : [0, 0, 1, 0]; },
  put(S, r) {   // it lets the bead go: from now on that tar is loose
    const b = this.bead(r); if (b[3] && this.P) { S.pass(this.R.sweep, this.R.tar.write, { ...this.U, A: this.R.tar.read, things: this.R.things, from: [0, 0, 0, 0], press: [1, 0], bead: b, way: this.way, stamp: 1, ridge: 0 }); this.R.tar.swap(); this.due.push([this.P[0] - this.pane.W/2, this.t + this.P[1]/.27, .14]); this.thud(b[3]); } this.V = 0; this.P = null; this.last = null;
  },

  // a stroke on the glass wipes it
  takes(S, x, y) { const P = this.pane, p = this.told < 2 && !this.gone && !free_(x, y) && this.at(x, y); return !!p && p[0] > 0 && p[0] < P.W && p[1] > 0 && p[1] < P.H; },

  // the fingertip on the picture (ghost.js): at the top, and later where most of the tar is left
  hintAt(S, step) { const C = this.cam, P = this.pane; if (!C || this.done || this.gone || this.t < 1.5) return null; const left = (c) => { let s = 0; for (let j = 0; j < M_; j++) if (Math.abs((j + .5)/M_ - c) < .18) for (let i = 0; i < L_; i++) s += this.cells[j*L_ + i]; return s; }, k = step ? .70 - [.70, .50, .30].reduce((m, c) => (left(c) > left(m) ? c : m)) : 0; return { do: "stroke", s: 1.5, at: [[.2, .82], [.8, .76], [.2, .60], [.8, .54]].map(([x, y]) => onPic(S, C.eye, C.cam[0], [C.O[0] + C.U[0]*(x - .5)*P.W, C.O[1] + (y - k)*P.H, C.O[2] + C.U[2]*(x - .5)*P.W])) }; },

  frame(S, time, dt) {
    const gl = S.gl, R = this.R, P = this.pane, H = S.hand, knob = (k, d) => (S.knob ? S.knob(this, k) : d); this.t += dt; this.idle += dt; const t = this.t, tall = S.tall; if (this.gone) this.gone += dt; const G = this.gone;
    // ---- the camera, the pane coming up out of the ink and going back
    const come = smooth(.05, 1.35, t)*(1 - smooth(.35, 1.35, G)), rise = (1 - Math.pow(1 - clamp((t - .15)/1.35), 3))*(1 - smooth(.10, 1.05, G)), eye = [0, mix(.85, P.eye[0], come), 0], cam = [mix(.30, P.eye[1], come), 1.15], yaw = P.yaw, U = [Math.cos(yaw), 0, Math.sin(yaw)], N = [Math.sin(yaw), 0, -Math.cos(yaw)], O = [P.x, -(1 - rise)*(P.H + .06), P.z]; this.cam = { eye, cam, U, N, O };
    if (t > .16 && !this.r0) { this.r0 = 1; } if (rise < .98 && !G && Math.floor(t*5) !== this.r1) { this.r1 = Math.floor(t*5); if (t > .1 && t < 1.3) this.ring((this.rnd() - .5)*P.W, .10); } if (G > .15 && G < .8 && Math.floor(G*5) !== this.r2) { this.r2 = Math.floor(G*5); this.ring((this.rnd() - .5)*P.W, .10); }
    // ---- the hand: it lags behind in thick tar, and the first touch leaves its print at once
    const r = (tall ? .125 : .172)*knob("hand", 1), base = this.U = { size: this.size3() }; let aim = null, rad = r;
    if (this.auto) { const A = this.auto; A.t += dt; const k = smooth(0, 1, A.t/.95); aim = [P.W/2 + A.s*(k - .5)*(P.W + .1), A.y + .02*Math.sin(k*9)]; if (A.t > 1) { this.auto = null; this.row++; if (this.row > (tall ? 5 : 4)) this.row = 0; aim = null; } }
    else if (this.on && H.down) { this.press = Math.min(1, (this.press || .55) + dt*5); aim = this.at(H.x, H.y); rad = r*this.press; }
    else if (!this.touched && !this.done && !G && S.tip) { if (S.tip.hand) { aim = this.at(...S.tip.hand); rad = r*.22; } } else if (!this.touched && !this.done && !G && this.idle > 3.4) { this.hint += dt; const k = this.hint % 5.2; if (k < 2.3) { const n = Math.floor(this.hint/5.2); aim = [P.W*[.62, .34, .78][n % 3] + .012*Math.sin(k*5), P.H*(.93 - .30*k*k*.45 - .10*k)]; rad = r*.27; } }   // nobody touches it: a lump lets go by itself and shows what is behind
    if (aim && !this.done) { aim = [clamp(aim[0], -.12, P.W + .12), clamp(aim[1], -.10, P.H + .10)]; if (!this.P) { this.P = aim; this.stroke(S, aim, aim, rad, .9); } const k = 1 - Math.exp(-dt*(30/(1 + Math.min(this.V, .6)*1.5*knob("heavy", 1)))), a = this.P, b = [mix(a[0], aim[0], k), mix(a[1], aim[1], k)]; this.vx = Math.hypot(b[0] - a[0], b[1] - a[1])/Math.max(dt, .004); this.stroke(S, a, b, rad, 1); this.P = b; this.rad = rad; } else { this.vx = 0; if (this.P) this.put(S, this.rad || r); }
    if (this.done && this.on && H.down) { const p = this.at(H.x, H.y); if (p) { this.stroke(S, this.Q || p, p, r, 1); this.V = 0; this.Q = p; } } else this.Q = null;
    // ---- the tar runs. When most is free, the rest lets go by itself, from the top
    const slip = this.done ? smooth(.15, 1.0, t - this.done) : 0, loosen = this.done ? 1.12 - (t - this.done - .1)*.95 : 2, n = this.done && t - this.done < 4.5 ? 8 : 3; this.owe = Math.min(n*2, this.owe + dt*60*n*knob("heavy", 1)*(slip ? 1/knob("heavy", 1) : 1)); for (; this.owe >= 1; this.owe--) { S.pass(R.flow, R.tar.write, { A: R.tar.read, B: R.bed, dt: 1/60/n, slip, loosen }); R.tar.swap(); }
    for (const x of this.rings) x[2] += dt; this.due = this.due.filter((x) => { if (x[1] > t) return true; this.ring(x[0], x[2]); this.plip(); return false; }); if (this.done && t - this.done > .9 && t - this.done < 2.6 && Math.floor(t*4) !== this.r3) { this.r3 = Math.floor(t*4); this.ring((this.rnd() - .5)*P.W, .12); this.plip(); }
    // ---- light. The eye gets used to it
    this.exp += (1/(.62 + 2.6*this.lit) - this.exp)*Math.min(1, dt*2.2); const on = smooth(.2, 1.2, t)*(1 - smooth(0, .75, G))*knob("light", 1)*this.exp, sun = tall ? [.105, .185] : [.235, .150], bead = this.bead(this.rad || r), geo = { ...base, eye, cam, O, U, N, aspect: S.w/S.h, sun };
    S.pass(R.skinP, R.skin, { ...base, A: R.tar.read }); S.pass(R.deepP, R.deep, { ...geo, on, wide_: tall ? 1.9 : 1 }); S.mips(R.deep); const pics = { skin: R.skin, tar: R.tar.read, things: R.things, deep: R.deep, face: R.face, air: R.air, bead, way: this.way }; S.pass(R.faceP, R.face, { ...geo, ...pics, face: null, air: null }); S.mips(R.face); S.pass(R.airP, R.air, { ...geo, face: R.face }); this.measure(S);
    const h = this.move(S, !!G || t > .4); h[2] *= 1 - come; const rings = new Float32Array(16); this.rings.forEach((x, i) => rings.set([x[0], x[1], x[2], (x[2] > 2.6 ? 0 : x[3]*(1 - smooth(1.2, 2.6, x[2])))*(G ? 1 - smooth(.9, 1.35, G) : 1)], i*4));
    this.lens.begin(true); S.set(R.main, { ...geo, ...pics, rings, hand: h, amb: mix(1, .055, come), flat_: mix(1, .55, come), hall: smooth(.1, .9, t)*(1 - smooth(.5, 1.2, G)), dust: .26*come, wet_: 1 }); gl.drawArrays(gl.TRIANGLES, 0, 3); this.lens.end({ sharp: P.z, power: come*1.1, taps: tall ? 12 : 16, wide: .011 });
    // ---- how far
    if (this.told < 1 && this.free_ > .16 && this.touched) { this.told = 1; S.step?.(1); } if (!this.done && this.free_ > .45) { this.done = t; this.sigh(); if (this.told < 1) S.step?.(1); this.told = 1; } if (this.done && this.told < 2 && t - this.done > 2.3 && this.free_ > .975) { this.told = 2; S.say?.((SAID[S.lang] || SAID.en)(Math.min(99, Math.round(this.free_*100)))); S.step?.(2); } if (this.told === 1 && this.done && t - this.done > 4) { this.told = 2; S.say?.((SAID[S.lang] || SAID.en)(Math.round(this.free_*100))); S.step?.(2); }
    this.listen();
  },
  // how much of the glass is free, read from the picture itself, a moment later, without holding up the card
  measure(S) {
    const gl = S.gl; if (this.sync) { const ok = gl.getSyncParameter(this.sync, gl.SYNC_STATUS) === gl.SIGNALED; if (!ok) return; gl.deleteSync(this.sync); this.sync = null; const b = new Uint8Array(64); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, this.pbo); gl.getBufferSubData(gl.PIXEL_PACK_BUFFER, 0, b); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); let f = 0, l = 0; for (let i = 0; i < 16; i++) { f += b[i*4]; l += b[i*4 + 1]; } this.free_ = f/16/255; this.lit = l/16/255*4/Math.max(.2, this.exp); }
    S.pass(this.R.count, this.R.few, { face: this.R.face }); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, this.pbo); gl.readPixels(0, 0, 4, 4, gl.RGBA, gl.UNSIGNED_BYTE, 0); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); this.sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush();
  },

  // ---- sound, all made here: the drag of thick tar, the squeak of clean glass under the palm, the lump that lets go, drops, and the water behind the glass that you hear only when it is free
  sound(ctx, to) { this.E?.hush(); const out = ctx.createGain(); out.gain.value = 1.3; out.connect(to); const E = this.E = ears(ctx, out); this.ear = { drag: E.line("lowpass", 260, 1.1), stick: E.line("bandpass", 620, 2.5), glass: E.line("bandpass", 2300, 14), deep: E.line("lowpass", 190, .5), tone: E.tone(55), high: E.tone(82.5) }; },
  listen() { const E = this.E, a = this.ear; if (!E) return; const v = Math.min(1, (this.vx || 0)/1.6), wet = Math.min(1, this.V*6), quiet = this.gone ? 0 : 1, f = this.free_*quiet; E.to(a.drag, v*(.25 + .55*wet), .04); a.drag.k.frequency.setTargetAtTime(180 + 420*v, E.ctx.currentTime, .05); E.to(a.stick, v*wet*.20, .05); E.to(a.glass, v*(1 - wet*.6)*.05*(v > .15 ? 1 : 0), .03); a.glass.k.frequency.setTargetAtTime(1500 + 1500*v, E.ctx.currentTime, .04); E.to(a.deep, .02 + f*.16, .4); E.to(a.tone, f*.10, .5); E.to(a.high, f*.035, .6); },
  thud(w) { const E = this.E; if (E && E.ctx.state === "running") E.plip(130, 48, .22, Math.min(.34, w*6)); }, plip() { const E = this.E; if (E && E.ctx.state === "running") E.plip(300, 820, .07, .10); }, sigh() { const E = this.E; if (E && E.ctx.state === "running") { E.plip(90, 34, 1.1, .36, .13); E.plip(165, 330, 1.6, .05, .4); } },

  leave(S) { if (!this.gone) { this.gone = 1e-6; this.on = false; this.auto = null; } return new Promise((ok) => { const w = () => (this.gone >= 1.45 ? ok() : setTimeout(w, 16)); w(); }); },
  size(S) {   // a phone that is turned: the pane has another form, but what was wiped stays wiped, and the line stays true
    if (!this.R) return; if (this.tall === S.tall) return this.screen(S); const gl = S.gl, R = this.R, old = R.tar, w = old.read, { free_, lit, done, told, gone, cells, touched, t } = this; R.tar = null; this.shape(S); this.hang(S); this.enter(S); const n = R.tar.read;
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, w.f); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, n.f); gl.blitFramebuffer(0, 0, w.w, w.h, 0, 0, n.w, n.h, gl.COLOR_BUFFER_BIT, gl.LINEAR); old.free(); Object.assign(this, { free_, lit, done, told, gone, cells, touched, t: Math.max(t, 1.5) });
  },
  free(S) { this.E && this.E.hush(); this.E = null; S = S || this.S; if (!this.R || !S) return; const gl = S.gl; this.sync && gl.deleteSync(this.sync); this.sync = null; gl.deleteBuffer(this.pbo); this.lens.free(); for (const k in this.R) { const x = this.R[k]; if (!x) continue; if (x.p && x.u) gl.deleteProgram(x.p); else x.free && x.free(); } this.R = null; },
  test() { return { act: "wipe", state: this.gone ? "goes" : this.done ? "free" : this.P ? "wipes" : "tarred", free: +this.free_.toFixed(3), bead: +this.V.toFixed(3), light: +this.lit.toFixed(2), progress: this.done ? 1 : +Math.min(.95, this.free_/.45).toFixed(2) }; },
};
