// The film Not the Bulb. One lamp over the ink, the only light in the room, and it flickers. A tap changes the bulb: the old one drops and pops in the ink, a new one is blown out of the socket and flickers just the same.
// After the second one sparks fall from high up: follow the wire, there is the loose joint. Press it: the light stands still, the room is there for the first time, the film runs on its wall.
// Everything solid is one mesh in two parts (the cord, the lamp). Units are about metres; the camera is the sheared one of rest.js, so the act starts and ends in exactly that sea.
import { ROOM, QUAD } from "../stage.js";
import { SEA, seaHand } from "./rest.js";
import { createLens, programs, pictures } from "./lens-a.js";
import { mix, clamp, smooth, page, dice, ears, onPic, on } from "./tools-c.js";
import { add, sub, unit, curve, tube, turn, mesh, spring, rot, by, back } from "./solid-a.js";

const LZ = 1.77, TOP = 5.2, JOINT = 2.35, LONG = .418;             // how far away the lamp hangs, where the cord is fastened, where the joint is, how long the glass is
const BACK = 5.2, SIDE = 3.1, ROOF = 3.7;                         // the room
const LOOP = () => location.pathname.startsWith("/flagship-portfolio/") ? "/flagship-portfolio/works/media/not-the-bulb.mp4" : "https://mohamed3042.github.io/flagship-portfolio/works/media/not-the-bulb.mp4";
const NUM = { en: ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"] };
const DONE = { en: (n) => `${NUM.en[n] || n} bulbs changed. One wire fixed.`, ar: (n) => (n === 2 ? "تغيّرت لمبتان، والعيب كان في سلك واحد." : `تغيّرت ${n} ${n % 100 > 10 ? "لمبة" : "لمبات"}، والعيب كان في سلك واحد.`) };
const luck = (i) => { const x = Math.sin(i*127.1 + 311.7)*43758.5453; return x - Math.floor(x); };

// ---- light: the lamp, the spark, and the shared softbox, which steps back while the lamp is there
const LIGHT = ROOM + `
uniform vec3 eye, lampP, arcP, warm; uniform vec2 cam; uniform float glow, arc, amb, below;       // cam: pitch, focal length. glow: light of the lamp. arc: of the spark. amb: how far the shared light is on
const vec3 COLD = vec3(.62, .80, 1.);
`;
const WALLS = `
uniform sampler2D plaster, film; uniform float open_, show, tall_; uniform vec4 pane;             // open_: how far the light has run through the room (m); show: the film; pane: its middle and half size on the back wall
float roomT(vec3 o, vec3 d, out vec3 n){ d += vec3(1e-5); vec3 a = (vec3(${SIDE}*sign(d.x), d.y > 0. ? ${ROOF} : -9., ${BACK}) - o)/d; if(d.z <= 0.) a.z = 1e5; float t = min(a.x, min(a.y, a.z)); n = t == a.z ? vec3(0., 0., -1.) : t == a.x ? vec3(-sign(d.x), 0., 0.) : vec3(0., -1., 0.); return t; }
vec3 wall(vec3 p, vec3 n, float fine){
  vec2 u = n.z != 0. ? p.xy : n.x != 0. ? p.zy + 7. : p.xz + 3.; float L = max(0., log2(235.*length(p - eye)/(cam.y*tall_))) + (fine > .5 ? 0. : 2.); vec3 g = textureLod(plaster, u*.23, L).rgb; vec3 m = n;
  if(fine > .5){ float e = .004; vec2 b = vec2(textureLod(plaster, (u + vec2(e, 0.))*.23, L).r - g.r, textureLod(plaster, (u + vec2(0., e))*.23, L).r - g.r)/e*.030; m = normalize(n - (n.z != 0. ? vec3(b, 0.) : n.x != 0. ? vec3(0., b.y, b.x) : vec3(b.x, 0., b.y))); }
  vec3 l = lampP - p; float d = length(l); l /= d; float low = 1. - smoothstep(1.02, 1.025, p.y + .003*g.b), line = smoothstep(.012, .006, abs(p.y - 1.035));
  float alb = mix(.52, .19, low)*(1. - .8*line)*(.72 + .5*g.g)*(.86 + .28*g.b); alb *= mix(.35, 1., smoothstep(.02, .30 + .25*g.g, p.y)); if(n.y < 0.) alb = .5*(.8 + .3*g.g);
  float corner = min(min(${BACK} - p.z, ${SIDE} - abs(p.x)), ${ROOF} - p.y); vec3 a = vec3(${BACK} - p.z, ${SIDE} - abs(p.x), ${ROOF} - p.y); corner = n.z != 0. ? min(a.y, a.z) : n.x != 0. ? min(a.x, a.z) : min(a.x, a.y);
  float ao = .45 + .55*smoothstep(0., .9, corner), nl = max(dot(m, l), 0.), up = -l.y, veins = .90 + .20*noise(vec2(atan(l.x, l.z)*5., l.y*9.)*2.);     // blown glass is never even: the light on a wall has soft veins
  float hood = 1. - smoothstep(.93, .985, up); vec3 c = warm*glow*alb*(nl*4.4/(d*d + .6)*veins*hood + .035*ao)*ao; c *= smoothstep(open_, open_ - 1.6, d);
  if(n.z != 0. && show > 0.){ vec2 f = (p.xy - pane.xy)/pane.zw, q = abs(f); float in_ = smoothstep(1.004, .975, q.x + .004*g.b)*smoothstep(1.006, .955, q.y + .006*g.g); if(in_ > 0.) c = c*mix(1., .55, in_*show) + textureLod(film, f*.5 + .5, 0.).rgb*in_*show*(.70 + .25*g.g)*(.90 + .14*g.b)*(1. - .16*dot(f, f))*4.2; }
  return c; }`;

// ---- the back of the picture: the sea with its rings, and behind it the room
const BACKFS = LIGHT + SEA + WALLS + `in vec2 uv; out vec4 o; uniform vec4 rings[4]; uniform sampler2D mirror; uniform float flat_, wide_, seaOn;
vec2 swell(vec2 p){ vec2 s = vec2(0.); for(int i = 0; i < 4; i++){ vec4 r = rings[i]; if(r.w <= .001) continue; vec2 d = p - r.xy; float l = length(d) + 1e-4, x = l - r.z*.85 - .02, w = .035 + r.z*.13; s += d/l*r.w*exp(-x*x/(w*w))*sin(x*46./(1. + r.z*2.2))/(1. + r.z*2.2); } return s; }
vec2 seen(vec3 x){ float w = max(x.z - eye.z, .05); return vec2((x.x - eye.x)*cam.y/aspect, ((x.y - eye.y)*cam.y + cam.x*w)/.95)/w + .5; }
void main(){ vec2 q = (uv - .5)*vec2(aspect, 1.); vec3 d = normalize(vec3(q.x, q.y*.95 - cam.x, cam.y)), wn; float tw = roomT(eye, d, wn), t = d.y < -.0008 ? -eye.y/d.y : 1e5; float in_ = smoothstep(.0, .6, open_);
  if(t > tw && open_ > 0. || t > 1e4){ o = vec4(open_ > 0. ? wall(eye + d*tw, wn, 1.) : vec3(0.), min(tw*d.z, 40.)); if(open_ > 0. || d.y > -.004) return; }
  if(d.y > -.004 && eye.y > .4) { o.a = 40.; if(open_ <= 0.) { o.rgb = vec3(0.); return; } }
  vec2 p = eye.xz + d.xz*t; vec3 n = seaN(p, t); n.xz *= flat_; n.xz += swell(p); n = normalize(n); vec3 r = reflect(d, n); r.y = abs(r.y) + 1e-4; float soft = .015 + t*.010, c = max(dot(n, -d), 0.);
  vec3 col = room(r, soft)*wide_*exp(-t*.045)*(t > tw ? 1. - in_ : 1.);
  if(p.y < ${LZ} && r.z > .02){ vec3 x = vec3(p.x, 0., p.y) + r*((${LZ} - p.y)/r.z); vec2 m = seen(vec3(x.x, -x.y, ${LZ})); vec2 k = smoothstep(vec2(.5), vec2(.46), abs(m - .5)); col += textureLod(mirror, m, .4 + t*.8).rgb*k.x*k.y; }
  vec3 l = lampP - vec3(p.x, 0., p.y); float dl = length(l); float hit = max(dot(r, l/dl), 0.); col += warm*glow*(pow(hit, 900.)*7. + pow(hit, 70.)*.34 + pow(hit, 16.)*.045)*smoothstep(3.9, .4, dl);   // the glass itself, broad, on every small wave: the path of light over the ink
  if(open_ > 0.){ vec3 rn; float tr = roomT(vec3(p.x, 0., p.y), r, rn); col += wall(vec3(p.x, 0., p.y) + r*tr, rn, 0.); }
  o = vec4(col*fresnel(c, .045)*seaOn, min(t*d.z, 40.)); }`;
const PLASTER = ROOM + `in vec2 uv; out vec4 o; float tile(vec2 p, float n){ vec2 f = fract(p); vec2 w = smoothstep(.0, .12, f)*(1. - 0.*f); vec2 q = f*n; return mix(mix(fbm(q + n + 7.), fbm(vec2(q.x + n, q.y) + 7. + vec2(0., n)), 0.), fbm(q + 7.), 1.); }
void main(){ vec2 p = uv*9.; float a = fbm(p*1.0 + 3.), b = fbm(p*vec2(3.2, 2.6) + a*2.), c = noise(p*26.)*.5 + noise(p*61.)*.5, crack = smoothstep(.020, .0, abs(fbm(p*.55 + 11. + .35*vec2(b, a)) - .47))*smoothstep(.45, .7, fbm(p*.4 + 31.)); vec2 e = smoothstep(vec2(0.), vec2(.06), uv)*smoothstep(vec2(1.), vec2(.94), uv); float k = e.x*e.y; o = vec4(mix(.5, b*.55 + c*.10 - crack*.35, k), mix(.48, a, k), mix(.5, b, k)*(1. - crack*.7*k), 1.); }`;

// ---- the solid things
const PLACE = `uniform vec3 eye; uniform vec2 cam; uniform float aspect, flip; vec4 lay(vec3 w){ if(flip > .5) w.y = -w.y; vec3 d = w - eye; return vec4(2.*cam.y*d.x/aspect, 2.*(cam.y*d.y + cam.x*d.z)/.95, d.z*1.002 - .0801, d.z); }`;
const VS = `#version 300 es
precision highp float; layout(location = 0) in vec3 P; layout(location = 1) in vec3 N; layout(location = 2) in vec4 T; layout(location = 3) in vec3 Q;   // T: material, along, around, part. Q: where the point is when the joint is tight
uniform mat3 A, B; uniform vec3 a0, b0; uniform float tight; ${PLACE} out vec3 world, normal, loc; out vec4 at;
void main(){ vec3 p = mix(P, Q, tight); if(T.w < .5){ world = A*p + a0; normal = A*N; } else { world = B*p + b0; normal = B*N; } loc = p; at = T; gl_Position = lay(world); }`;
const SOLID = LIGHT + `in vec3 world, normal, loc; in vec4 at; out vec4 o; uniform float heat, flip, tight; uniform vec3 hot;
vec3 lit(vec3 n, vec3 v, vec3 alb, vec3 f0, float rough){ vec3 c = vec3(0.), r = reflect(-v, n); float nv = max(dot(n, v), 0.); vec3 F = f0 + (1. - f0)*pow(1. - nv, 5.)*max(0., 1. - rough*1.6);
  for(int i = 0; i < 2; i++){ vec3 l = (i == 0 ? lampP : arcP) - world; float d2 = dot(l, l); l *= inversesqrt(d2); float nl = dot(n, l), k = (i == 0 ? glow*.034 : arc*.0018)/(d2 + (i == 0 ? .006 : .00006)); vec3 h = normalize(l + v); float s = pow(max(dot(n, h), 0.), mix(700., 9., sqrt(rough)))*mix(9., .35, sqrt(rough)); c += (i == 0 ? warm : COLD)*k*(alb*(max(nl, 0.)*.9 + .10*max(nl + .5, 0.)) + F*s*smoothstep(-.05, .15, nl)); }
  c += alb*vec3(1., .985, .96)*amb*(1.5*pow(max(dot(n, normalize(vec3(-.62, .52, -.45))), 0.), 1.6) + .35*pow(max(dot(n, normalize(vec3(.8, .1, -.15))), 0.), 2.)); if(below > 0.){ vec3 l = normalize(vec3(.06, -1., -.28)); c += warm*glow*below*(alb*pow(max(dot(n, l)*.8 + .2, 0.), 1.5) + F*pow(max(dot(r, l), 0.), 10.)*.8); }
  return c + room(r, .05 + rough*.6)*max(amb, .16)*F*(1. - rough*.45); }
void main(){ if(world.y < 0.) discard; float m = at.x, z = world.z - eye.z; vec3 v = normalize(eye - world), n = normalize(normal), c; if(flip > .5) { v = normalize(vec3(eye.x, -eye.y, eye.z) - world); } float fv = dot(n, v); if(fv < .02) n = normalize(n + v*(.02 - fv)*1.02);
  if(m < .5){ vec2 g = vec2(at.y*3.1, at.z*7.); float a = g.x + g.y, b = g.x - g.y, w = max(fwidth(a), fwidth(b)), over = step(.5, fract((floor(a) + floor(b))*.5 + .25)), x = (over > .5 ? fract(a) : fract(b)) - .5, y = (over > .5 ? fract(b) : fract(a)) - .5, k = (1. - smoothstep(.25, .8, w))*smoothstep(.10, .55, dot(n, v)); vec3 t = normalize(vec3(0., 1., 0.) - n*n.y), s = cross(n, t); vec3 e = normalize((t + (over > .5 ? s : -s))*x*1.7 + (t - (over > .5 ? s : -s))*y*.5); n = normalize(n + k*(t*(x + (over > .5 ? y : y)*.3)*1.1 + s*(over > .5 ? x : -x)*1.1)); float pit = mix(.7, 1.15 - 1.3*x*x*2. - y*y, k), fib = .8 + .4*noise(vec2(at.y*90., at.z*260.)); c = lit(n, v, vec3(.090, .080, .072)*pit*fib, vec3(.028), .62)*(.55 + .45*pit)*smoothstep(-.02, .20, fv); }
  else if(m < 1.5) c = lit(n, v, vec3(.012), vec3(.05), .10) + room(reflect(-v, n), .16)*.07*fresnel(max(dot(n, v), 0.), .05);                                    // bakelite
  else if(m < 2.5){ float q = .5 + .5*sin(at.y*400.); c = lit(n, v, vec3(0.), vec3(.60, .44, .25)*.8, .22 + .1*noise(loc.xz*300.)); }          // brass
  else if(m < 3.5){ c = lit(n, v, vec3(.30, .105, .045), vec3(1., .56, .34), .30); c += vec3(1., .22, .04)*arc*.09*smoothstep(.02, .0, abs(world.y - arcP.y)); }          // copper
  else if(m < 4.5){ float s = clamp(at.y, 0., 1.), e = heat*mix(.62, 1., pow(max(sin(s*3.14159), 0.), .35)); c = mix(vec3(.012), mix(vec3(1., .10, .012), hot, smoothstep(.25, .95, e))*pow(e, 3.2)*15., smoothstep(.02, .16, e)); }          // the filament
  else if(m < 5.5){ float f = pow(1. - abs(dot(n, v)), 2.2); c = warm*glow*(.05 + .55*f) + room(reflect(-v, n), .05)*amb*fresnel(abs(dot(n, v)), .05); }          // the glass foot inside
  else c = lit(n, v, vec3(.02), vec3(.35), .35);                                                  // thin steel
  o = vec4(c, z); }`;

// ---- the glass, blown out of a drop of ink: first the far half, then the near one
const GLASSVS = `#version 300 es
precision highp float; layout(location = 0) in vec3 P; layout(location = 1) in vec3 N; uniform mat3 B; uniform vec3 b0; uniform vec2 blow; ${PLACE} out vec3 world, normal, loc;
void main(){ float k = smoothstep(-.01, -.11, P.y), sx = mix(1., mix(.30, 1., blow.x), k)*(1. + blow.y*.10*k), sy = mix(.32, 1., blow.x)*(1. - blow.y*.10); loc = vec3(P.x*sx, P.y*sy, P.z*sx); normal = B*normalize(vec3(N.x/sx, N.y/sy, N.z/sx)); world = B*loc + b0; gl_Position = lay(world); }`;
const GLASS = LIGHT + `in vec3 world, normal, loc; out vec4 o; uniform vec3 fil[15], eyeL, hot; uniform mat3 B; uniform float heat, side, ink, flip, live;    // fil: the bends of the filament; eyeL: the eye in the lamp's own space; ink: how far down the black still covers the glass
float d2(vec3 p, vec3 d, vec3 a, vec3 b){ vec3 ab = b - a, ao = a - p; float A = dot(ab, ab), B_ = dot(ab, d), C = dot(ab, ao), D = dot(d, ao), s = clamp((B_*D - C)/max(A - B_*B_, 1e-6), 0., 1.), t = max(D + B_*s, 0.); vec3 q = ao + ab*s - d*t; return dot(q, q); }
void main(){ if(world.y < 0.) discard; vec3 e = flip > .5 ? vec3(eye.x, -eye.y, eye.z) : eye, v = normalize(e - world), n = normalize(normal); if(dot(n, v) < 0.) n = -n; float nv = max(dot(n, v), 0.), rim = 1. - nv, F = fresnel(nv, .045); vec3 r = reflect(-v, n), c = vec3(0.); float a = 0.;
  vec3 vl = normalize(loc - eyeL), nl = normalize(n*B);                                         // B is a rotation: n*B turns back
  float I = pow(heat, 2.6), wob = pow(noise(vec2(atan(loc.x, loc.z)*1.6 + 9., 2.)), 2.)*.055 + noise(vec2(atan(loc.x, loc.z)*5., 7.))*.010, edge = ink + wob, black = smoothstep(edge + .003, edge - .003, loc.y), lip = smoothstep(.012, .0, abs(loc.y - edge))*step(ink, -.004)*step(-.415, ink);
  float haze = 0., line = 0.; vec3 rl = side > .5 ? reflect(vl, nl) : vl; for(int i = 0; i < 14; i++){ float q = d2(loc, rl, fil[i], fil[i + 1]); if(side > .5) line += .0000055/(q + .0000035); else haze += .0000105/(q + .000030); }
  if(side > .5){ c += hot*I*line*.55*(.3 + .7*rim) + warm*I*.10*pow(rim, 1.4); a = .10 + .35*pow(rim, 3.); }
  else { float dirt = noise(loc.xy*90.)*noise(loc.yz*47. + 3.); c += hot*I*haze*.30 + warm*I*(.045 + .62*pow(rim, 3.) + .16*dirt*rim + .12*smoothstep(-.10, .0, loc.y)*rim); a = .05 + .75*pow(rim, 4.); }
  c += room(r, .02)*F*max(amb, .22)*(side > .5 ? .5 : 1.); c += room(reflect(-v, normalize(n + vec3(.0, .05, 0.))), .10)*F*.05;
  if(black > 0.){ vec3 b = room(r, .02)*F*max(amb, .55); c = mix(c, b, black); a = mix(a, 1., black); } c += (warm*I*.7 + .10*room(r, .1)*F)*lip; a = max(a, lip*.8);
  o = vec4(c*live, a*live); }`;
const DEEP = `in vec3 world; uniform vec3 eye; out vec4 o; void main(){ if(world.y < 0.) discard; o = vec4(0., 0., 0., world.z - eye.z); }`;     // the glass tells the lens how far away it is

// ---- sparks, drops, splinters, the flash
const BITVS = `#version 300 es
precision highp float; layout(location = 0) in vec4 p; layout(location = 1) in vec4 w; layout(location = 2) in vec4 k; ${PLACE} out vec2 q; flat out vec4 kind; out float dist;
void main(){ q = vec2(gl_VertexID & 1, gl_VertexID >> 1)*2. - 1.; kind = k; vec4 a = lay(p.xyz), b = lay(w.xyz); if(a.w < .06 || k.x < -.5){ gl_Position = vec4(2., 2., 2., 1.); return; } vec2 s = vec2(aspect, 1.), A = a.xy/a.w*s, D = A - b.xy/max(b.w, .06)*s; float l = length(D), r = p.w*cam.y*2./a.w; vec2 y = l > 1e-5 ? D/l : vec2(0., 1.), x = vec2(y.y, -y.x); float len = r + l*.5; vec2 at = A - D*.5 + x*q.x*r + y*q.y*len; q.y *= len/r; kind.w = len/r; dist = a.w; gl_Position = vec4(at/s*a.w, a.z, a.w); }`;
const BIT = LIGHT + `in vec2 q; flat in vec4 kind; in float dist; out vec4 o; void main(){ float y = max(abs(q.y) - kind.w + 1., 0.), d = length(vec2(q.x, y)); if(d > 1.) discard; float k = kind.x, h = kind.y;
  if(k < .5){ float t = q.y/kind.w*.5 + .5; d = length(vec2(q.x/mix(.12, 1., t*t), y)); if(d > 1.) discard; vec3 c = mix(vec3(1., .22, .03), mix(vec3(1., .62, .25), vec3(.92, .95, 1.), smoothstep(.7, 1.1, h)), smoothstep(.1, .7, h)); o = vec4(c*pow(1. - d, 1.4)*h*(.25 + t*1.6)*16., 0.); }
  else if(k < 1.5){ float b = sqrt(max(1. - d*d, 0.)); vec3 n = normalize(vec3(q.x, q.y/kind.w, -b)); float e = smoothstep(1., .75, d), g = pow(max(dot(n, normalize(vec3(-.25, .75, -.55))), 0.), 24.), f = pow(1. - b, 3.); o = vec4((warm*(g*2.4 + f*.45)*h + room(vec3(n.x, abs(n.y), .5), .2)*.10*f)*e, e*.96); }
  else if(k < 2.5){ o = vec4(mix(warm, vec3(1.), .4)*pow(1. - d, 2.)*h*7., 0.); }
  else { float g = exp(-d*d*5.) - .0067; o = vec4((k < 3.5 ? mix(warm, vec3(1., .93, .80), .55) : COLD)*(g*.5 + exp(-d*d*60.)*4.)*h*3., 0.); } }`;
// the arc between the two ends: a thin torn line that is another one every twentieth of a second
const ARCVS = `#version 300 es
precision highp float; uniform vec3 from, to; uniform float seed; ${PLACE} out vec2 q; void main(){ q = vec2(gl_VertexID & 1, gl_VertexID >> 1)*2. - 1.; vec4 a = lay(from), b = lay(to); vec2 s = vec2(aspect, 1.), A = a.xy/a.w*s, D = b.xy/b.w*s - A; float l = length(D) + 1e-4; vec2 y = D/l, x = vec2(y.y, -y.x); q.x *= 1.; vec2 at = A + D*(q.y*.62 + .5) + x*q.x*max(l*.5, .08); gl_Position = vec4(at/s*a.w, a.z*.98, a.w); }`;
const ARC = LIGHT + `in vec2 q; out vec4 o; uniform float seed; void main(){ float y = clamp(q.y*.62 + .5, 0., 1.), e = sin(y*3.1416), g = 0.; for(int i = 0; i < 3; i++){ float s = seed*7.3 + float(i)*31., x = (noise(vec2(y*5. + s, s)) - .5)*.9*e + (noise(vec2(y*17. + s, s*2.)) - .5)*.34*e, d = abs(q.x - x); g += (.010/(d + .010) - .012)*(i == 0 ? 1. : .35*step(.45, hash12(vec2(s, 2.)))); } float end = smoothstep(1., .80, abs(q.y))*pow(max(1. - q.x*q.x, 0.), 3.); o = vec4(mix(COLD, vec3(1.), .35)*max(g, 0.)*end*arc*9., 0.); }`;

// ---- the shapes. v: place 3, normal 3, (material, along, around, part) 4, place when tight 3
const PEAR = curve([[.047, .0, 0], [.047, -.035, 0], [.053, -.08, 0], [.078, -.14, 0], [.120, -.20, 0], [.148, -.258, 0], [.153, -.30, 0], [.141, -.345, 0], [.108, -.385, 0], [.056, -.410, 0], [.0001, -LONG, 0]], 34);
// the filament: a cage of seven bows between the holders above and below
const CAGE = Array.from({ length: 15 }, (_, i) => { const a = i/14*Math.PI*2*.93 + .35, up = i % 2 === 0; return [Math.cos(a)*(up ? .026 : .050), (up ? -.150 : -.318) + .006*(luck(i + 3) - .5), Math.sin(a)*(up ? .026 : .050)]; });

function lampMesh() {   // origin: the lower rim of the socket. Part 1
  const M = { v: [], i: [] }; for (let i = 0; i < 14; i++) { const a = CAGE[i], b = CAGE[i + 1], out = unit([a[0] + b[0], 0, a[2] + b[2]]); tube(M, curve([a, add(add(a.map((x) => x*.5), b, .5), out, .010), b], 8), .00125, 5, 4, 1, null, 0); }
  tube(M, [[0, -.02, 0], [0, -.09, 0], [0, -.125, 0], [0, -.33, 0]], (t) => t < .5 ? .020 - .012*t : .0032, 10, 5, 1); turn(M, [[0, -.322], [.0075, -.326], [.0075, -.334], [0, -.338]], 10, 5, 1);
  CAGE.forEach((p, i) => { const y = i % 2 ? -.326 : -.142; tube(M, [[0, y, 0], [p[0]*.55, y + (i % 2 ? -.004 : .006), p[2]*.55], p], .0006, 4, 6, 1); }); for (const s of [-1, 1]) tube(M, curve([[s*.012, -.03, 0], [s*.014, -.10, .004], s < 0 ? CAGE[0] : CAGE[14]], 8), .0009, 5, 6, 1);
  return M;
}
function holderMesh(M = { v: [], i: [] }) {   // the socket: it stays when the bulb falls
  turn(M, [[.0, .004], [.046, .004], [.0485, .0], [.0495, -.006], [.0525, -.008], [.0545, -.004], [.0545, .012], [.0525, .016], [.0500, .017]], 40, 2, 1);
  turn(M, [[.0500, .016], [.0515, .022], [.0515, .060], [.0535, .064], [.0535, .074], [.0510, .078], [.0490, .090], [.0400, .112], [.0270, .128], [.0200, .134], [.0190, .150], [.0165, .156], [.0, .157]], 40, 1, 1); return M;
}
const FLEX = .0062, PITCH_ = .085, helix = (y, s) => { const a = y/PITCH_*Math.PI*2 + (s ? Math.PI : 0); return [Math.cos(a)*FLEX*1.02, y, Math.sin(a)*FLEX*1.02]; };
function cordMesh(M) {   // two cloth covered wires, twisted. Part 0, y is the height in the room, the middle of the joint is at JOINT
  const S0 = .575, gap = .13, run = (y0, y1, s) => { const n = Math.max(2, Math.round((y1 - y0)/PITCH_*13)); return Array.from({ length: n + 1 }, (_, i) => helix(y0 + (y1 - y0)*i/n, s)); };
  const lo = JOINT - gap, hi = JOINT + gap; for (const s of [0, 1]) { tube(M, run(S0, lo, s), FLEX, 8, 0, 0, null, FLEX*2); tube(M, run(hi, TOP, s), FLEX, 8, 0, 0, null, FLEX*2); }
  // the whole wire makes a bow round the broken one
  const a0 = helix(lo, 0), a1 = helix(hi, 0), b0 = helix(lo, 1), b1 = helix(hi, 1), J = (x, y, z = 0) => [x, JOINT + y, z]; const bow = (k) => curve([helix(lo - .02, 0), a0, J(-.020 - .012*k, -.075, .004), J(-.030 - .016*k, 0, .008), J(-.022 - .012*k, .075, .004), a1, helix(hi + .02, 0)], 40); tube(M, bow(1), FLEX, 12, 0, 0, bow(0), FLEX*2);
  // the broken one: cloth to its ends, then seven copper hairs on each side. Loose they only just miss each other, tight they are wound round one another
  const end = [J(.012, .044, -.004), J(.020, -.040, -.002)], endT = [J(.007, .030, -.003), J(.007, -.030, -.003)];
  for (const [k, from, more] of [[0, b1, helix(hi + .02, 1)], [1, b0, helix(lo - .02, 1)]]) { const s = k ? -1 : 1, way = (e, w) => curve([more, from, add(e, [.004*w, s*.045, .002]), e], 18); tube(M, way(end[k], 1), (t) => FLEX*(t > .97 ? .86 : 1), 12, 0, 0, way(endT[k], 0), FLEX*2);
    for (let i = 0; i < 7; i++) { const a = i/7*Math.PI*2 + k, R = i ? .0030 : 0, o = [Math.cos(a)*R, 0, Math.sin(a)*R], r = (n) => luck(i*13 + k*71 + n) - .5, len = .030 + .020*luck(i + k*9), e = add(end[k], o), t = add(endT[k], o);
      const loose = curve([add(e, [0, s*.010, 0]), e, add(e, [r(1)*.006 + s*.002, -s*len*.45, r(2)*.006]), add(e, [r(3)*.016 + s*.005, -s*len*.86, r(4)*.012]), add(e, [r(5)*.024 + s*.008, -s*len*(1.12 + .3*r(6)), r(7)*.018])], 16);
      const wound = Array.from({ length: 17 }, (_, n) => { const u = n/16, g = a + s*u*Math.PI*2*2.2, q = .0016 + .0030*smooth(0, .3, u); return add(add(t, [-o[0] + Math.cos(g)*q, s*.010*(1 - u*6 > 0 ? 1 - u*6 : 0) - s*u*.052, -o[2] + Math.sin(g)*q]), [0, 0, 0]); }); tube(M, loose, (x) => .00105*(x > .96 ? .7 : 1), 6, 3, 0, wound); }
    for (let i = 0; i < 9; i++) { const a = i/9*6.283, r = (n) => luck(i*17 + k*37 + n) - .5, f = (e, w) => [add(e, [Math.cos(a)*FLEX*.8, s*.004, Math.sin(a)*FLEX*.8]), add(e, [Math.cos(a)*FLEX*(1.1 + r(1)*w), -s*.006, Math.sin(a)*FLEX*1.1]), add(e, [Math.cos(a)*FLEX*(1.5 + r(2)*2*w), -s*(.012 + .010*r(3)), Math.sin(a)*FLEX*(1.4 + r(4))])]; tube(M, curve(f(end[k], 1), 6), .00042, 4, 0, 0, curve(f(endT[k], .4), 6), FLEX); } }
  return M;
}

const BITS = 120;

export default {
  id: "bulb", work: "not-the-bulb", gesture: { en: "follow the wire", ar: "تتبّع السلك" }, get href() { return page("/films/?film=not-the-bulb"); },
  words: { en: ["Not the Bulb", "A film. The lamp flickers. Ask why."], ar: ["العيب مش في اللمبة", "فيلم. مصباح يرتعش، وواحد يسأل: لماذا؟"] },
  steps: { en: ["Tap to change the bulb.", "Same again. Follow the wire up.", "A loose wire. Press it together."], ar: ["المس المصباح لتغيّره.", "ما زال يرتعش. تتبّع السلك إلى أعلى.", "السلك مرتخٍ. اضغط عليه."] },
  open: { en: "Watch the film · 1:59", ar: "شاهد الفيلم · 1:59" },
  knobs: { nervous: { en: "How nervous the lamp is", ar: "مقدار ارتعاش المصباح", min: 0, max: 1, step: .05, is: .6 }, warm: { en: "How warm the light is", ar: "دفء الضوء", min: 0, max: 1, step: .05, is: .55 }, waves: { en: "How restless the ink is", ar: "حركة الحبر", min: 0, max: 1, step: .05, is: .4 } },
  demo: [[2.3, .5, .42, "down"], [2.4, .5, .42, "up"], [4.5, .5, .42, "down"], [4.6, .5, .42, "up"], [6.7, .52, .62, "down"], [7.4, .52, .20, "move"], [7.5, .52, .20, "up"], [8.9, .5, .5, "down"], [9.2, .5, .5, "up"], [13.5, .5, .5, "move"]], still: 12.6,

  async load(S) {
    this.free(S); this.was = S.gl.getParameter(34229); const gl = S.gl, R = this.R = {}; this.S = S; this.lens = createLens(S, S.tall ? 2 : 4); R.mirror = S.target(S.w/2, S.h/2, { mips: true }); R.plaster = S.target(1024, 1024, { fmt: "rgba8", mips: true, wrap: gl.REPEAT }); this.move = seaHand();
    const cord = cordMesh({ v: [], i: [] }), holder = holderMesh(), lamp = lampMesh(), glass = { v: [], i: [] }; turn(glass, PEAR.map(([r, y]) => [r, y]), 56, 0, 1);
    R.none = { vao: gl.createVertexArray(), free() { gl.deleteVertexArray(this.vao); } }; for (const [k, M] of Object.entries({ cord, holder, lamp, glass })) R[k] = mesh(gl, M, R.none.vao);
    { const vao = gl.createVertexArray(), buf = gl.createBuffer(); this.bitData = new Float32Array(BITS*12); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, this.bitData.byteLength, gl.DYNAMIC_DRAW); [0, 1, 2].forEach((i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 48, i*16); gl.vertexAttribDivisor(i, 1); }); gl.bindVertexArray(null); R.bits = { vao, buf, free() { gl.deleteVertexArray(vao); gl.deleteBuffer(buf); } }; }
    gl.bindVertexArray(R.none.vao); const tri = (p, x) => { S.set(p, x || {}); gl.drawArrays(gl.TRIANGLES, 0, 3); }, both = [(p) => { S.onto(R.mirror); tri(p); }, (p) => { this.lens.begin(); tri(p); }];
    const all = await programs(S, { plasterP: [PLASTER, QUAD, (p) => S.pass(p, R.plaster, {})], back: [BACKFS, QUAD, both[1]], solid: [SOLID, VS, both], glassP: [GLASS, GLASSVS, both], deep: [DEEP, GLASSVS, both[1]], bit: [BIT, BITVS, both], arcP: [ARC, ARCVS, both[1]], ...this.lens.list() }, "bulb"); this.lens.take(all); for (const k of ["plasterP", "back", "solid", "glassP", "deep", "bit", "arcP"]) R[k] = all[k];
    S.pass(R.plasterP, R.plaster, {}); S.mips(R.plaster); R.film = S.film(LOOP()); this.fresh = pictures(R.film, 30); this.enter(S);
  },
  enter(S) { this.E?.still();
    Object.assign(this, { t: 0, n: 0, tall: S.tall, rnd: dice(11), bulb: { born: 1.05, g: { x: 0, v: 0 }, ink: 0, heat: 0, tw: 0, off: 0 }, old: [], bits: [], rings: [], ringAt: 0, swing: [{ x: 0, v: 0 }, { x: 0, v: 0 }], tilt: [{ x: 0, v: 0 }, { x: 0, v: 0 }], cam: 0, want: 0, rise: { x: 0, v: 0 }, drag: null, tight: { x: 0, v: 0 }, fixed: 0, pulse: 0, open: 0, show: 0, gone: 0, volt: 1, last: 1, arc: 0, arcSeed: 0, told: 0, idle: 0, tug: { x: 0, v: 0 }, down: { x: 1, v: 0 }, hum: 0, at: null, tip: null, pane: null, playing: false }); this.R?.film?.stop();
  },
  ring(x, z, a) { this.rings[this.ringAt++ % 4] = [x, z, 0, a]; },
  bit(kind, p, v, size, life, heat, g) { if (this.bits.length < BITS) this.bits.push({ kind, p: [...p], q: [...p], v, size, life, age: 0, heat, g, s: this.rnd() }); },

  // ---- the hand
  hand(S, e) {
    if (this.gone) return; this.idle = 0; const key = !!e.key; if (e.type === "wheel") { if (this.n >= 2 && !this.fixed && this.lit() && e.event && e.event.deltaY < 0 && this.want < 1) { this.want = 1; return true; } return false; }
    if (e.type === "down") {
      this.drag = { x: e.x, y: e.y, t: this.t, way: 0, want: this.want, s: 0 }; if (this.t < 1) this.t = Math.max(this.t, .75);
      if (this.fixed) { if (this.fixed > 1.6) { this.swing[0].v += (e.x - .5)*.10 || .05; this.tilt[0].v += .8; } return; }
      if (this.rise.x > .72 && this.want > .5) return void this.fix(S);
      this.tilt[0].v += (.5 - e.x)*1.4 + .35; this.tilt[1].v += .5; if (key) { if (this.n >= 2 && this.lit()) this.want = 1; else this.change(S); }
    } else if (e.type === "move" && this.drag && S.hand.down && !this.fixed) {
      const D = this.drag; D.way = Math.max(D.way, Math.hypot((e.x - D.x)*S.w/S.h, e.y - D.y)); if (this.n >= 2 && D.way > .03) { if (!D.s) D.s = D.want > .5 ? -1 : e.y < D.y ? 1 : D.y < .45 ? -1 : 0; if (D.s) this.want = clamp(D.want + (D.y - e.y)*2.1*(D.want > .5 ? 1 : D.s)); }
    } else if (e.type === "up" && this.drag) {
      const D = this.drag; this.drag = null; if (key || this.fixed) { if (this.fixed > 2.2 && !key && D.way < .03 && S.go) S.go(this.href); return; }
      if (D.way > .05 && this.n >= 2) { this.want = this.want > (D.want > .5 ? .7 : .28) ? 1 : 0; return; } if (this.want > .5 || this.rise.x > .3) return; if (this.n >= 2 && this.lit() && e.y < .24) this.want = 1; else this.change(S);
    }
  },
  lit() { const b = this.bulb; return !b.off && b.ink < -LONG && b.heat > .02; },
  change(S) { const b = this.bulb; if (b.off || b.ink > -LONG*.9) return; b.off = 1e-6; this.n++; this.tick(.5); if (S) this.tilt[0].v += .5; },
  fix(S) { if (this.fixed) return; this.fixed = 1e-6; this.zap(1); for (let i = 0; i < 64; i++) { const a = this.rnd()*6.283, v = .06 + this.rnd()**2*1.0; this.bit(0, [.010, this.jy, LZ - .008], [Math.cos(a)*v, Math.sin(a)*v + .18, (this.rnd() - .6)*.4], .0008 + .0019*this.rnd()**2, .22 + .75*this.rnd(), .75 + .5*this.rnd(), 2.0); } this.arc = 2.2; if (this.n < 2) this.n = 2; },

  // the current: the same broken pattern for every bulb, counted from the moment it is lit
  current(t) { const n = this.S.knob ? this.S.knob(this, "nervous") : .6, k = Math.floor(t/.115), h = luck(k*1.7 + 3), long = luck(Math.floor(t/.92)*3.1 + 5) < .16 + .42*n && t % .92 < .16 + .26*n; if (t < .30) return t < .05 ? .9 : t < .12 ? .1 : 1; return long ? .03 + .1*luck(k + 60) : h < .10 + .34*n ? .22 + .4*luck(k + 9) : .92 + .08*luck(k + 31); },

  // the lamp is changed by a tap. Its wire is followed upwards: the lamp and the cord, and up there only the loose place
  wire(S) { if (this.n < 2 || this.fixed || this.gone || !this.eye || !this.at) return null; const see = (p) => onPic(S, this.eye, this.pitch, p), top = [this.at[0], TOP, LZ]; return this.rise.x > .72 && this.want > .5 ? { joint: see([.012, this.jy, LZ]) } : { lamp: [see(this.tip), see(this.at)], cord: [see(this.at), see([this.at[0]*.5, this.jy, LZ]), see(top)] }; },
  takes(S, x, y) { const w = this.wire(S); return !!w && (w.joint ? on(S, x, y, [w.joint], 44) : on(S, x, y, w.lamp, S.tall ? 62 : 90) || on(S, x, y, w.cord, 30)); },

  // the fingertip on the picture (ghost.js)
  hintAt(S, step) { const b = this.bulb, w = this.wire(S); if (this.fixed || this.gone || !this.at || !this.eye) return null; if (step > 1) return w?.joint ? { do: "tap", at: [w.joint] } : null; if (b.off || b.ink > -LONG*.9) return null; const q = onPic(S, this.eye, this.pitch, this.tip.map((v, i) => mix(v, this.at[i], .4))); return !step ? { do: "tap", at: [q] } : w?.lamp ? { do: "stroke", at: [q, [q[0], .13]] } : null; },

  frame(S, time, dt) {
    const gl = S.gl, R = this.R, tall = S.tall, a = S.w/S.h, H = S.hand; this.t += dt; this.idle += dt; const t = this.t, b = this.bulb, knob = (k, d) => (S.knob ? S.knob(this, k) : d), rnd = this.rnd;
    // ---- the bulb: out of the socket, black first, then the ink runs off it, then it burns
    if (b.off) { b.off += dt; b.tw = smooth(0, .20, b.off)*4.2; if (b.off > .21) { const w = this.at || [0, .63, LZ]; this.old.push({ p: [...w], v: [this.vx || 0, -.25, 0], m: this.B, spin: [(rnd() - .5)*2.4, (rnd() - .5)*1.6], a: [this.tl || 0, 0, 4.2], heat: b.heat, age: 0 }); this.bulb = { born: t + .10, g: { x: 0, v: 0 }, ink: 0, heat: 0, tw: 0, off: 0 }; this.tilt[0].v -= 1.1; this.tug.v += .55; this.blowNow = true; } }
    const B = this.bulb, age = t - B.born; if (age > 0) { spring(B.g, 1, 60, 9.5, dt); const run = smooth(.34, .95, age); B.ink = age > .34 ? -run*(LONG + .06) : .02; if (run > .8 && !B.drip) { B.drip = 1; this.bit(1, [this.tip ? this.tip[0] : 0, this.tip ? this.tip[1] : .2, LZ], [0, -.1, 0], .010, 2, .8, 5); } }
    const on = age > .62 && !b.off; if (on && !B.lit) { B.lit = t; this.tick(.35); } const alive = on ? this.fixed > .35 ? Math.min(1, .3 + (this.fixed - .35)*2.4) : this.current(t - B.lit) : 0, volt = this.gone ? this.gone > .16 ? 0 : 1 : this.fixed && this.fixed < .35 ? .08 : alive; if (Math.abs(volt - this.last) > .35 && on && !this.fixed) this.jolt(S, volt); this.last = volt;
    B.heat += (volt - B.heat)*(1 - Math.exp(-dt*(volt > B.heat ? 17 : this.gone ? 3.4 : 11))); if (!on && !this.gone) B.heat *= Math.exp(-dt*20); this.volt = volt;
    // ---- what the hand does to it: it hangs on five metres of cord and swings
    const near = !this.fixed || this.fixed > 1.5 ? clamp(1 - Math.abs(H.x - .5)*2.2)*clamp(H.v*.12, 0, .6) : 0; this.swing[0].v += H.dx*a*near*.7; this.tilt[0].v += H.dx*a*near*7;
    spring(this.swing[0], .0035*Math.sin(t*.7), 3.6, .35, dt); spring(this.swing[1], .003*Math.sin(t*.53 + 1), 3.6, .35, dt); spring(this.tilt[0], 0, 62, 2.6, dt); spring(this.tilt[1], 0, 62, 2.6, dt); spring(this.tug, 0, 90, 8, dt);
    // ---- follow the wire
    if (this.n >= 2 && !this.fixed && this.lit() && !this.told) { this.told = 1; this.idle = 0; S.step && S.step(1); } if (this.told && !this.fixed && this.idle > 3 && !this.drag) { const k = (this.idle - 3) % 5; this.want = this.want > .9 ? 1 : k < 1.3 ? .22 : 0; }
    if (this.fixed) { this.fixed += dt; if (this.fixed > .42) this.want = 0; if (this.fixed > .55 && this.told < 3) { this.told = 3; S.step && S.step(3); S.say && S.say((DONE[S.lang] || DONE.en)(this.n)); } }
    const r = this.rise, goal = this.want; r.v += ((goal - r.x)*(this.fixed ? 17 : 26) - r.v*(this.fixed ? 7.6 : 9.4))*dt; r.v = clamp(r.v, -2.2, 1.5); r.x += r.v*dt; if (!goal && Math.abs(r.x) < .0006 && Math.abs(r.v) < .002) r.x = r.v = 0; if (this.told === 1 && r.x > .75) { this.told = 2; S.step && S.step(2); } else if (this.told === 2 && r.x < .4 && !this.fixed) { this.told = 1; S.step && S.step(1); }
    spring(this.tight, this.fixed ? 1 : this.want > .5 && this.rise.x > .7 ? .10*clamp(1 - Math.hypot((H.x - .5)*a, H.y - .5)*2) : 0, this.fixed ? 210 : 60, this.fixed ? 17 : 9, dt);
    // ---- the light runs through the room, the film comes
    if (this.fixed > .75) { this.open += dt*(this.fixed < 2 ? 5.2 : 7); if (this.fixed > 1.5) { if (!this.playing && !this.gone) { this.playing = true; R.film.play(); } this.show = Math.min(1, this.show + (R.film.el.readyState > 1 ? dt/1.3 : 0)); } } if (this.gone) { this.gone += dt; this.show = Math.max(0, this.show - dt*7); } if (this.show > 0) this.fresh();
    // ---- the camera: down from the sea of rest.js to the lamp; up along the wire; back into the room
    const come = smooth(.05, 1.35, t)*(1 - smooth(.35, 1.35, this.gone)), u = clamp(r.x, 0, 1.03), wide = smooth(.7, 2.5, this.fixed), E0 = [mix(0, tall ? 0 : .56, wide), .15, mix(tall ? .50 : .72, tall ? -.80 : -.10, wide)], pit = mix(tall ? -.110 : -.119, tall ? -.112 : -.095, wide), hang = mix(tall ? 0 : -.112, tall ? .50 : 0, wide);   // first the lamp fills half the picture, then the room gets its place
    this.jy = JOINT + hang; let ey = mix(E0[1], this.jy, u), ez = mix(E0[2], LZ - (tall ? .40 : .36), smooth(.25, 1, u)), ex = mix(E0[0], tall ? .004 : .004, u), pi = mix(pit, 0, smooth(0, .8, u)); const eye = [mix(0, ex, come), mix(.85, ey, come), mix(0, ez, come)], cam = [mix(.30, pi, come), 1.15]; this.eye = eye; this.pitch = cam[0];
    // ---- where everything hangs. The cord comes down out of the dark first
    const drop = (this.gone ? smooth(.45, 1.15, this.gone)*1.6 : 0) + (1 - smooth(.35, 1.15, t))*1.5, lift = drop + this.tug.x*.12 - (this.gone > 0 && this.gone < .3 ? Math.sin(this.gone/.3*Math.PI)*.05 : 0), A = rot(this.swing[0].x, this.swing[1].x), piv = [0, TOP, LZ], sock = add(by(A, [0, hang + .625 - TOP, 0]), [0, TOP + lift, LZ]), la = this.swing[0].x + this.tilt[0].x*.06, lb = this.swing[1].x + this.tilt[1].x*.05, Bm = rot(la, lb, this.bulb.tw + .4), a0 = add(piv, add(by(A, [0, hang - TOP, 0]), [0, lift, 0])), H0 = rot(la, lb, .4);
    this.vx = this.at ? (sock[0] - this.at[0])/Math.max(dt, .004) : 0; this.at = sock; this.B = Bm; this.tl = la; this.tip = add(sock, by(Bm, [0, -LONG, 0]));
    let J; const cordAt = (y) => add(by(A, [0, y + hang - TOP, 0]), [0, TOP, LZ]); J = add(cordAt(JOINT), [.012, 0, 0]);
    // the joint is fastened high up: the cord above does not move when the lamp is let down on a phone
    const warmth = knob("warm", .55), warm = [1, mix(.70, .50, warmth), mix(.44, .15, warmth)], hot = [1, mix(.80, .66, warmth), mix(.55, .30, warmth)], lit = Math.pow(B.heat, 2.4), dimmed = this.show > 0 ? mix(1, .62, smooth(0, 1, this.show)) : 1, glow = lit*dimmed, lampP = add(sock, by(Bm, [0, -.24, 0]));
    // ---- the spark at the joint
    this.arc *= Math.exp(-dt*(this.fixed ? 9 : 22)); this.arcSeed = Math.floor(time*24);
    // ---- old bulbs fall, sparks fly
    for (const o of this.old) { o.age += dt; o.v[1] -= 5.4*dt; o.p = add(o.p, o.v, dt); o.a[0] += o.spin[0]*dt; o.a[1] += o.spin[1]*dt; o.heat *= Math.exp(-dt*3.2); const low = add(o.p, by(rot(...o.a), [0, -LONG*.85, 0])); if (low[1] < 0 && !o.hit) { o.hit = true; this.pop(S, low[0], low[2]); } } this.old = this.old.filter((o) => !o.hit);
    for (const p of this.bits) { p.age += dt; p.q = [...p.p]; p.v[1] -= p.g*dt; if (p.kind === 0) p.v = p.v.map((x) => x*Math.exp(-dt*.9)); p.p = add(p.p, p.v, dt); if (p.p[1] < 0 && p.kind < 3) { p.age = 99; if (p.size > .004 || p.kind === 0 && p.s > .6) this.ring(p.p[0], p.p[2], p.kind ? .10 : .035); if (p.kind === 1 && p.size > .009) this.plip(); } } this.bits = this.bits.filter((p) => p.age < p.life);
    for (const x of this.rings) x[2] += dt;
    // ---- the picture
    const calm = knob("waves", .4), dark = smooth(.5, 1.3, t)*(1 - smooth(.55, 1.4, this.gone)), amb = mix(1, mix(.10, .85, smooth(.06, .62, u)), dark), wide_ = mix(1, .010*(1 - .8*smooth(0, .8, this.open)), dark), rings = new Float32Array(16); this.rings.forEach((x, i) => rings.set([x[0], x[1], x[2], x[2] > 2.6 ? 0 : x[3]*(1 - smooth(1.2, 2.6, x[2]))], i*4)); const h = this.move(S, t > .4 && !this.gone); h[2] *= 1 - come;
    const sc = tall ? 6.0/1.15 : 5.3/1.15, pane = tall ? [0, .15 + .107*sc, .212*sc*(a/.462), .212*sc*(a/.462)*9/16] : [E0[0] + .165*sc, eye[1] + (.165 + .10)*.95*sc, .355*sc, .355*sc*9/16]; if (this.fixed && !this.pane) this.pane = pane; if (wide >= 1 || !this.pane) this.pane = pane;
    const run = this.fixed > .30 && this.fixed < 1.15 ? (this.fixed - .30)/.80 : 0; if (run) { J = cordAt(mix(JOINT, .8, Math.min(1, run*run*.4 + run*.6))); J[2] -= .02; this.arc = Math.max(this.arc, 1.3*(1 - smooth(.8, 1, run))); }
    const U = { eye, cam, aspect: a, lampP, arcP: J, warm, hot, glow, arc: this.arc, amb, wide_, seaOn: 1 - smooth(.35, .8, u), below: smooth(.05, .5, u)*(1 - .4*smooth(.6, 1, u))*.85, A, a0, B: Bm, b0: sock, tight: clamp(this.tight.x, -.2, 1.1), heat: B.heat, fil: CAGE.flat(), hand: h, rings, mirror: R.mirror, flat_: mix(1, mix(.16 + .8*calm, .05 + .26*calm, smooth(.5, 5, this.open)), dark), plaster: R.plaster, film: R.film, open_: this.open && !(this.gone > .7) ? this.open : 0, show: this.show, pane: this.pane, tall_: S.h };
    const lens = this.lens, solids = (flip) => {
      const o = { ...U, flip }; gl.disable(gl.CULL_FACE); S.set(R.solid, { ...o, a0: [a0[0], a0[1], a0[2]] }); if (flip < .5 || !u) R.cord.draw(); if (eye[1] < 1.6) { S.set(R.solid, { ...o, B: H0 }); R.holder.draw(); if (!b.off || this.bulb === b) if (B.ink < -.30) { S.set(R.solid, o); R.lamp.draw(); }
        for (const x of this.old) { const m = rot(...x.a); S.set(R.solid, { ...o, B: m, b0: x.p, heat: x.heat, lampP: add(x.p, by(m, [0, -.24, 0])), glow: Math.pow(x.heat, 2.4) }); R.lamp.draw(); } } };
    const glasses = (flip) => { if (eye[1] > 1.6) return; const list = [...this.old.map((x) => ({ m: rot(...x.a), p: x.p, heat: x.heat, ink: -1, blow: [1, 0] }))]; if (age > 0) list.push({ m: Bm, p: sock, heat: B.heat, ink: B.ink, blow: [clamp(B.g.x, 0, 1.12), clamp(-B.g.v*.10, -.6, .6)] });
      const e = flip ? [eye[0], -eye[1], eye[2]] : eye; for (const x of list) { const o = { ...U, flip, B: x.m, b0: x.p, heat: x.heat, ink: x.ink, blow: x.blow, live: 1, eyeL: back(x.m, sub(e, x.p)) }; gl.enable(gl.CULL_FACE); for (const side of [1, 0]) { gl.cullFace(side !== flip ? gl.BACK : gl.FRONT); S.set(R.glassP, { ...o, side }); R.glass.draw(); } gl.disable(gl.CULL_FACE);
        if (!flip) { gl.colorMask(false, false, false, true); gl.disable(gl.BLEND); S.set(R.deep, o); R.glass.draw(); gl.enable(gl.BLEND); gl.colorMask(true, true, true, true); } } };
    const over = () => { gl.enable(gl.BLEND); gl.blendEquation(gl.FUNC_ADD); gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); }, D = this.bitData; let n = 0; for (const p of this.bits) { const k = 1 - p.age/p.life, s = p.kind === 0 ? 1.7 : 1; const f = p.kind === 0 ? p.heat*(.15 + .95*k) : p.kind === 2 ? p.heat*Math.pow(Math.abs(Math.sin(p.age*(9 + p.s*14) + p.s*6)), 10)*k : p.kind >= 3 ? p.heat*k*k : p.heat*Math.min(1, glow + .25); D.set([...p.p, p.size*(p.kind >= 3 ? .5 + p.age/p.life : p.kind ? 1 : mix(1, .34, u)), ...p.p.map((x, i) => x - (x - p.q[i])*s), p.kind, f, p.s, 0].slice(0, 4), n*12); D.set([...p.p.map((x, i) => x - (x - p.q[i])*s), 0, p.kind, f, p.s, 0], n*12 + 4); n++; }
    if (n) { gl.bindBuffer(gl.ARRAY_BUFFER, R.bits.buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, D, 0, n*12); } const bits = (flip) => { if (!n) return; S.set(R.bit, { ...U, flip }); gl.bindVertexArray(R.bits.vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n); gl.bindVertexArray(R.none.vao); };
    gl.bindVertexArray(R.none.vao); if (u < .6) { S.onto(R.mirror); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); solids(1); over(); glasses(1); bits(1); gl.disable(gl.BLEND); S.mips(R.mirror); }
    lens.begin(); S.set(R.back, U); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); solids(0); over(); gl.depthMask(false); glasses(0);  gl.depthMask(true); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST);
    const far = BACK - eye[2], close = LZ - eye[2], pull = smooth(.2, .9, this.show)*(1 - smooth(0, .3, this.gone)); lens.end({ sharp: mix(close - .02*(1 - u), far, pull), power: mix(0, mix(1.7, tall ? .16 : .20, u) - .5*pull, come), taps: tall ? 18 : 30, wide: .0125 });
    S.onto(null); over(); if (this.arc > .02 && u > .3 && !run) { const p = cordAt(JOINT); S.set(R.arcP, { ...U, flip: 0, from: add(p, [.024, .014, -.006]), to: add(p, [.010, -.012, -.006]), seed: this.arcSeed }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } bits(0); gl.disable(gl.BLEND);
    this.listen(S);
  },
  jolt(S, v) {   // the current breaks or comes back: at that very moment it sparks up there
    const strong = .5 + .5*this.rnd(); this.arc = Math.max(this.arc, (this.n >= 2 ? 1.1 : .7)*strong); this.zap(v > .5 ? .35 : .22); if (this.n < 2) return; const n = 3 + Math.floor(this.rnd()*5); for (let i = 0; i < n; i++) { const a = this.rnd()*6.283, s = this.rnd()*.32; this.bit(0, [.014, this.rise.x > .4 ? this.jy : 1.62 + (S.tall ? .33 : 0), LZ - .01], [Math.cos(a)*s, this.rise.x > .4 ? Math.sin(a)*s + .12 : -.55 - this.rnd()*.8, (this.rnd() - .6)*.3], .0007 + .0011*this.rnd()**2, .9 + .8*this.rnd(), .8 + .35*this.rnd(), 2.6); }
  },
  pop(S, x, z) { this.ring(x, z, .95); this.ring(x + .01, z, .5); this.bit(3, [x, .05, z], [0, 0, 0], .20, .16, 1.7, 0); this.crash(); for (let i = 0; i < 30; i++) { const a = this.rnd()*6.283, v = .10 + this.rnd()*.42; this.bit(1, [x + Math.cos(a)*.03, .012, z + Math.sin(a)*.03], [Math.cos(a)*v, .55 + this.rnd()*1.15, Math.sin(a)*v], .0028 + .0065*this.rnd()**2, 2, 1, 5); } for (let i = 0; i < 26; i++) { const a = this.rnd()*6.283, v = .2 + this.rnd()*.8; this.bit(2, [x, .05, z], [Math.cos(a)*v, .3 + this.rnd()*1.3, Math.sin(a)*v*.6], .0024 + .0032*this.rnd(), 1.1, .7 + .5*this.rnd(), 4.4); } },

  // ---- sound, all made here: the hum of the filament, contacts, glass, ink, the spark
  sound(ctx, to) { this.E?.hush(); const out = ctx.createGain(); out.gain.value = 1.5; out.connect(to); const E = this.E = ears(ctx, out); this.ears = { hum: E.tone(100), hum2: E.tone(200), buzz: E.line("bandpass", 3100, 1.2), air: E.line("lowpass", 180, .4) }; this.ears.hum2.s.type = "triangle"; },
  listen() { const E = this.E; if (!E) return; const h = this.bulb.heat, near = clamp(this.rise.x), quiet = this.gone > .16 ? 0 : 1; E.to(this.ears.hum, h*.028*quiet, .02); E.to(this.ears.hum2, h*(this.fixed ? .004 : .012)*quiet, .02); E.to(this.ears.buzz, Math.min(.3, this.arc*(.03 + .16*near)), .006); E.to(this.ears.air, .02*quiet, .2); },
  burst(f, q, len, v, wait = 0, type = "bandpass") { const E = this.E; if (!E || E.ctx.state !== "running") return; const c = E.ctx, t = c.currentTime + wait, s = c.createBufferSource(), k = c.createBiquadFilter(), g = c.createGain(); s.buffer = E.b; k.type = type; k.frequency.value = f; k.Q.value = q; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0004, t + len); s.connect(k).connect(g).connect(E.out); s.start(t, Math.random()*1.5, len + .02); },
  tick(v) { this.burst(2600, 2.5, .022, v); this.burst(900, 3, .03, v*.6, .008); },
  zap(v) { for (let i = 0; i < 4; i++) this.burst(2200 + Math.random()*4200, .8, .018 + Math.random()*.03, v*(.25 + .5*Math.random())*(.35 + this.rise.x), i*.021); },
  crash() { const E = this.E; this.burst(240, .8, .16, .55, 0, "lowpass"); this.burst(5200, .7, .09, .34); if (!E || E.ctx.state !== "running") return; for (let i = 0; i < 7; i++) E.plip(2600 + Math.random()*4200, 2300 + Math.random()*3600, .05 + Math.random()*.09, .035, .01 + Math.random()*.16); E.plip(190, 620, .10, .16, .05); },
  plip() { const E = this.E; if (E && E.ctx.state === "running") E.plip(420, 1300, .055, .10); },

  leave() { if (!this.gone) { this.gone = 1e-6; this.tick(.9); this.R.film.stop(); } return new Promise((ok) => { const w = () => (this.gone >= 1.45 ? ok() : setTimeout(w, 16)); w(); }); },
  size(S) { const R = this.R; if (!R) return; R.mirror.free(); R.mirror = S.target(S.w/2, S.h/2, { mips: true }); this.pane = null; if (this.tall !== S.tall) { this.tall = S.tall; this.lens.free(); this.lens = createLens(S, S.tall ? 2 : 4); } },
  free(S) { this.E && this.E.hush(); this.E = null; if (!this.R || !S) return; const gl = S.gl; gl.bindVertexArray(null); this.R.film && this.R.film.stop(); this.lens.free(); for (const k in this.R) { const x = this.R[k]; if (!x) continue; if (x.p && x.u) gl.deleteProgram(x.p); else x.free && x.free(); } this.R = null; this.pane = null; this.playing = false; gl.bindVertexArray(this.was && gl.isVertexArray(this.was) ? this.was : gl.createVertexArray()); },
  test() { return { act: "bulb", bulbs: this.n, state: this.gone ? "goes" : this.fixed ? "steady" : this.rise.x > .7 ? "joint" : "flickers", rise: +this.rise.x.toFixed(2), light: +Math.pow(this.bulb.heat, 2.4).toFixed(2), progress: this.fixed ? 1 : +Math.min(.9, this.n*.3 + this.rise.x*.3).toFixed(2) }; },
};
