// Job Orbit: the liquid sinks into the ground and leaves black sand at night. Set a light down and something under the sand goes for it, takes it, and it comes back as a number.
// The ground is one height map bent towards the eye (near = fine): still dunes + what the body has pushed. The picture is one ray against that map.
import { ROOM } from "../stage.js";
import { SEA, seaHand } from "./rest.js";
import { still } from "./tools-c.js";
import { programs, breathe } from "./lens-a.js";

// What comes back: words, because the public front page shows no count. A number would stand here like this: { en: ["1234"], ar: ["1234"] }
const FOUND = { en: ["a job", "that fits you"], ar: ["وظيفة", "تناسبك"] }, LINE = { en: "And nothing is sent without your yes.", ar: "ولا يُرسل شيء إلا بموافقتك." };
const TOLD = { en: "Black sand at night. Something under it takes the light you set down and brings back: a job that fits you. Nothing is sent without your yes.", ar: "رمل أسود في الليل. شيء تحته يأخذ النور الذي تضعه ويعود بوظيفة تناسبك. ولا يُرسل شيء إلا بموافقتك." };   // for those who listen to the page
const FACES = [["Stix", "stix-latin.woff2"], ["Amiri", "amiri-arabic.woff2"]], face = (f) => new URL("../../fonts/" + f, import.meta.url).href;
const LINKS = 34, GAP = .15, Z0 = .55, Z1 = 60;                             // the body: joints and the way between them (m); the map: nearest and farthest metre
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), smooth = (a, b, x) => { x = clamp((x - a)/(b - a), 0, 1); return x*x*(3 - 2*x); }, mix = (a, b, k) => a + (b - a)*k;

const MAP = `
uniform vec2 K;                                                             // half width of the map at depth z: z*K.x + K.y
const float Z0 = ${Z0.toFixed(3)}, Z1 = ${Z1.toFixed(1)}, LN = ${Math.log(Z1/Z0).toFixed(5)};
vec3 placeOf(vec2 m){ float z = Z0*exp(m.y*LN); return vec3((m.x*2. - 1.)*(z*K.x + K.y), 0., z); }
vec2 mapOf(vec2 p){ return vec2(p.x/(p.y*K.x + K.y)*.5 + .5, log(max(p.y, .02)/Z0)/LN); }
`;
// ---- dunes: low and close together near the eye, high and far apart behind
const DUNES = ROOM + MAP + `in vec2 uv; out vec4 o;
float crest(vec2 p, float s){ vec2 w = vec2(noise(p*.5 + s), noise(p*.5 + s + 40.)) - .5; p += w*1.1; float n = noise(p*vec2(.62, 1.) + s*7.); float r = 1. - abs(n*2. - 1.); return pow(r, 1.7)*smoothstep(.05, .6, noise(p*.37 + s*3.)); }
float dune(vec2 p){ float z = p.y, far = smoothstep(4., 24., z);
  return crest(p*.105 + vec2(.3, 1.7), 2.)*1.75*far + crest(p*.24 + vec2(5.1, .6), 5.)*.62*smoothstep(2.8, 9., z) + (noise(p*.55 + 2.)*.12 + noise(p*1.3 + 8.)*.028)*mix(1., 2., far) + .02; }
uniform vec2 cell; void main(){ float h = 0.; for(int i = 0; i < 9; i++) h += dune(placeOf(uv + (vec2(i%3, i/3) - 1.)*cell).xz); o = vec4(h/9., 0., 0., 1.); }`;
// ---- what the body does to it. r: pushed up or fallen in, gb: how far the sand was dragged along, a: just moved
const PUSH = MAP + `in vec2 uv; out vec4 o; uniform sampler2D A; uniform vec4 body[${LINKS}]; uniform vec4 pit; uniform vec4 box; uniform float dt, pace, keep; // box: where the body is. body: x, z, height, half width. pit: x, z, radius, depth
void main(){ vec4 a = textureLod(A, uv, 0.)*keep; vec2 p = placeOf(uv).xz, dir = vec2(0.); float g = 0., e = 0.;
  if(p.x > box.x && p.y > box.y && p.x < box.z && p.y < box.w) for(int i = 0; i < ${LINKS - 1}; i++){ vec4 b = body[i], c = body[i + 1]; if(b.z < .002) continue; vec2 s = b.xy - c.xy; float l = max(dot(s, s), 1e-5), f = clamp(dot(p - c.xy, s)/l, 0., 1.), w = mix(c.w, b.w, f), d = length(p - c.xy - s*f)/w; if(d >= 1.) continue;
    float k = mix(c.z, b.z, f)*pow(1. - pow(d, 1.55), 1.35); if(k > g){ g = k; dir = s/sqrt(l); e = 1. - d*d; } }
  vec2 px = 1./vec2(textureSize(A, 0)); a.r = mix(a.r, .25*(textureLod(A, uv + vec2(px.x, 0.), 0.).r + textureLod(A, uv - vec2(px.x, 0.), 0.).r + textureLod(A, uv + vec2(0., px.y), 0.).r + textureLod(A, uv - vec2(0., px.y), 0.).r), min(.5, dt*8.));   // it slumps a little all the time
  float was = a.r, pull = length(a.gb), floor_ = max(g, -.105*smoothstep(.02, .30, pull)*(1. - .35*smoothstep(.25, .5, pull)));
  float dp = length(p - pit.xy)/pit.z; if(pit.w > 0.) floor_ = min(floor_, pit.w*(dp - 1.)*(dp < 1. ? 1. : 1. + .4*(dp - 1.)));   // a funnel: it goes on outwards, so what stands beside it slides in
  a.r = floor_ > a.r ? a.r + (floor_ - a.r)*min(1., dt*13.) : max(floor_, a.r - dt*mix(.16, .75, smoothstep(0., .2, a.r - floor_)));
  a.gb += dir*e*pace*dt*.62*clamp(1. - pull/.46, 0., 1.);
  a.a = clamp(max(a.a*exp(-dt*.55), abs(a.r - was)/max(dt, .001)*2.6), 0., 1.); o = a; }`;
// ---- one ground: height, slope, and how much of the far light arrives
const GROUND = ROOM + MAP + `in vec2 uv; out vec4 o; uniform sampler2D D, A; uniform float lift, up; uniform vec4 sign_;
float soft4(sampler2D t, vec2 m, vec2 e){ return .25*(textureLod(t, m + e, 0.).r + textureLod(t, m - e, 0.).r + textureLod(t, m + vec2(e.x, -e.y), 0.).r + textureLod(t, m + vec2(-e.x, e.y), 0.).r); }
float bank(vec2 p){ vec2 q = (p - sign_.xy)/sign_.zw; return smoothstep(-1.15, 1.0, q.y)*(1. - smoothstep(1.0, 1.75, q.y))*exp(-pow(abs(q.x)*.74, 4.)); }                       // it lifts the sand on its back, so that the words lean towards the eye
float H(vec2 m){ return textureLod(D, m, 0.).r + textureLod(A, m, 0.).r + (up > 0. ? up*bank(placeOf(m).xz) : 0.); }
void main(){ vec2 e = 1./vec2(textureSize(A, 0)); vec3 q = placeOf(uv); vec2 p = q.xz; float h = H(uv), half_ = p.y*K.x + K.y, u = uv.x*2. - 1.;
  float hx = (H(uv + vec2(e.x, 0.)) - H(uv - vec2(e.x, 0.)))/(4.*e.x*half_), hv = (H(uv + vec2(0., e.y)) - H(uv - vec2(0., e.y)))/(2.*e.y), hz = hv/(p.y*LN) - hx*u*K.x;
  float s = 1.; vec2 l = vec2(-.60, .80); float x = .03*p.y + .02; for(int i = 0; i < 13; i++){ float b = H(mapOf(p + l*x)) - h - x*.20; s = min(s, 1. - b/(.012 + x*.075)); x *= 1.42; }
  o = vec4(soft4(D, uv, e*.75) + soft4(A, uv, e*.75) + up*bank(p) + lift, hx, hz, clamp(s, 0., 1.)); }`;
// ---- the picture
const NIGHT = ROOM + SEA + MAP + `in vec2 uv; out vec4 o; uniform sampler2D G, A, T; uniform vec4 lamp, sign_, dig, eye, under; uniform float lift, age, open_, glow, black, brow, flat_, near_; uniform vec2 res; // eye: height, pitch, sideways, -. lamp: x, z, height over the ground, strength
const vec3 MOON = vec3(1., .985, .96), FIRE = vec3(1., .47, .13);
float one(float a){ return sin(a) + .36*sin(a*2. + .9); }
float rise(float a){ return cos(a) + .72*cos(a*2. + .9); }                  // how steep one() is
vec3 noised(vec2 p){ vec2 i = floor(p), f = p - i, u = f*f*f*(f*(f*6. - 15.) + 10.), du = 30.*f*f*(f*(f - 2.) + 1.); float a = hash12(i), b = hash12(i + vec2(1, 0)) - a, c = hash12(i + vec2(0, 1)) - a, d = hash12(i + vec2(1, 1)) - a - b - c; return vec3(a + b*u.x + c*u.y + d*u.x*u.y, du*(vec2(b, c) + d*u.yx)); }   // noise() and its slope. p - i, not fract(p): the two round differently on a cell's border, and then a thin line stands in the middle of every picture with an odd width
vec2 by(vec2 a, vec2 b){ return vec2(a.x*b.x - a.y*b.y, a.x*b.y + a.y*b.x); }
float forks(vec2 p){ const vec2 M = vec2(1., -1.); vec2 a = by(by(by(p - vec2(-.34, 1.18), (p - vec2(.21, 1.42))*M), by(p - vec2(.62, 1.13), (p - vec2(-.83, 1.60))*M)), by(by(p - vec2(.05, 1.92), (p - vec2(1.12, 1.71))*M), p - vec2(-.42, 2.35))); return atan(a.y, a.x); }   // round such a point the stripes gain one: there a ripple ends and its two neighbours close up. Angles add when the points are multiplied: one atan for seven
vec2 ripples(vec2 p, float f){ vec3 a = noised(p*.9 + 3.), b = noised(p*3.7), c = noised(p*2.3 + 31.); vec2 u = vec2(.13, .95)*104., v = vec2(.24, .92)*88., dw = (a.yz*2.79 + b.yz*2.775)*6.283; float w = (a.x*3.1 + b.x*.75)*6.283 + f, A = dot(p, u) + w, B = dot(p, v) + w + 1.7, t = clamp((c.x - .42)/.16, 0., 1.), k = t*t*(3. - 2.*t);
  return mix(rise(A)*(u + dw), rise(B)*(v + dw), k) + (one(B) - one(A))*6.*t*(1. - t)/.16*2.3*c.yz; }   // two sets that meet: so they fork like real ones
vec3 sandAt(vec2 p, float t, vec3 d, vec4 g, vec2 m){
  vec4 a = textureLod(A, m, 0.); float dry = max(smoothstep(.0, .12, g.x)*min(age*2., 1.), smoothstep(.5, 1., age)), px = t*1.5e-3/max(-d.y + .12, .1), up = smoothstep(.02, .22, a.r);
  vec2 q = p - a.gb; float fine = (1. - smoothstep(.0045, .015, px))*(1. - .55*a.a*(1. - up)), amp = .0034*fine*(1. + 1.5*up)*mix(.18, 1.2, smoothstep(.22, .62, noised(p*vec2(1.5, 2.6) + 20.).x));
  vec2 sl = g.yz; if(fine > .002) sl += amp*ripples(q, forks(q));
  // every grain is a small mirror of its own
  float cell = exp2(ceil(log2(t*.75/res.y))); vec2 c = floor(q/cell); float g1 = hash12(c), g2 = hash12(c + 71.3), fresh = .45 + .55*a.a;
  vec3 n = normalize(vec3(-sl.x, 1., -sl.y)), v = -d, k = normalize(n + (vec3(g1, .5, g2) - .5)*mix(.18, .62, dry));
  vec3 L0 = normalize(vec3(-.56, .30, .77)); float face = max(dot(n, L0) - .20, 0.)/.80, big = max(dot(normalize(vec3(-g.y, 1., -g.z)), L0) - .12, 0.), graze = pow(1. - max(dot(n, v), 0.), 2.), far = smoothstep(1.5, 9., t);
  vec3 sheen = MOON*g.w*(.0035 + face*(.07 + 1.5*face)*(.35 + .9*graze) + big*big*(.40 + .55*far)*(.5 + graze));
  float spark = pow(max(dot(k, normalize(L0 + v)), 0.), 60.)*mix(1., .08, smoothstep(.22, .60, -d.x/d.z));      // looking right under the moon every grain would flash: snow, not sand
  sheen += MOON*g.w*spark*(.10 + 3.*pow(g1, 14.))*(.35 + .9*fresh)*(.25 + 2.*face + big)*mix(1., .30, smoothstep(3., 9., t)); sheen *= mix(1., .62 + .76*g2, smoothstep(5., 1.5, t));
  sheen *= dry; sheen += room(reflect(d, normalize(mix(vec3(0., 1., 0.), n, .6))), mix(.05, .5, dry))*fresnel(max(dot(n, v), 0.), .045)*(1. - dry);
  vec3 P = vec3(p.x, g.x, p.y);
  if(lamp.w > 0.){ vec3 L = vec3(lamp.x, textureLod(G, mapOf(lamp.xy), 0.).x + lamp.z*.7 + .075, lamp.y) - P; float r2 = dot(L, L); vec3 l = L/sqrt(r2); float b = max(dot(n, l), 0.) + .10*max(dot(k, l), 0.); sheen += FIRE*lamp.w*b/(.012 + r2)*(.030 + .10*pow(max(dot(k, normalize(l + v)), 0.), 18.))*exp(-r2*.35); }
  if(under.w > 0.){ vec2 r = p - under.xy; sheen += FIRE*under.w*exp(-dot(r, r)*13.)*(.10 + .5*g1*g1 + 1.4*spark)*(.35 + .65*smoothstep(.0, .2, a.r)); }   // carried under the sand: it shows through between the grains
  if(dig.x > 0.){ vec2 w = (p - sign_.xy)/sign_.zw*.5 + .5, w2 = w + d.xz/max(-dot(d, normalize(vec3(-g.y, 1., -g.z))), .10)*dig.z/sign_.zw*.5; if(w.x > 0. && w.y > 0. && w.x < 1. && w.y < 1.){ vec3 y = textureLod(T, w, 0.).rgb, f = textureLod(T, w2, 0.).rgb;
      float way = noise(p*30.)*.55 + noise(p*8.)*.45, op = smoothstep(way*.8, way*.8 + .2, dig.x*1.2 - .14*(1. - y.g)), in_ = smoothstep(.40, .60, y.r)*op, deep = smoothstep(.35, .65, f.r);      // the ray goes on down to the coals; where it misses them it meets the wall
      float coal = noise((p + 9.)*46.)*.6 + noise((p + 3.)*17.)*.5, beat = .85 + .15*sin(time*2.3 + coal*9.); vec3 hot = mix(vec3(.55, .075, .008), vec3(3.4, 1.75, .62), pow(clamp(coal*.95 + f.g*.35 - .18, 0., 1.), 1.7))*beat;
      vec3 inside = mix(FIRE*(.10 + .55*f.g)*(.4 + .9*g1), hot, deep); sheen = mix(sheen, inside*dig.y, in_); sheen += FIRE*(1. - in_)*op*dig.y*(y.g*y.g*(.10 + .9*max(dot(n, normalize(vec3(0., .35, .6))), 0.))*.6 + y.b*(.10 + .6*max(dot(n, normalize(vec3(0., .5, .8))), 0.)*(.6 + .8*g1) + .5*spark)*.55); } }
  return sheen*exp(-t*.030); }
float over(float z, float y, float k, float side){ return eye.x + k*z - textureLod(G, vec2((eye.z + side*z)/(z*K.x + K.y)*.5 + .5, y), 0.).x; }   // y: the same depth on the map
void main(){ vec2 q = (uv - .5)*vec2(aspect, 1.); vec3 d = normalize(vec3(q.x, q.y*.95 - eye.y, FOCAL)); vec3 c = vec3(0.); float k = d.y/d.z, side = d.x/d.z, zs = d.y < -.004 && age < .99 ? -eye.x/k : 1e5, hit = 0., z = 0.;
  if(open_ > 0.){ float a = Z0, b = Z1; if(k < 0.) b = min(b, -(eye.x - lift + .2)/k + .05); else b = min(b, (2.9 + lift - eye.x)/max(k, 1e-4)); a = max(a, k < 0. ? min((lift + flat_ - eye.x)/k, near_) : 2.7);      // nearer than near_ nothing is higher than flat_, and no dune is higher than 2.9: the air in between needs no step
    if(b > a){ float all = log(b/a), n = clamp(ceil(all/.055), 12., 56.), g = all/n, by_ = exp(g), dy = g/LN, my = log(a/Z0)/LN, z0 = a, m0 = my, y0 = 1., zz = a, mm = my, yy = 2., lo = 0., hi = 0., ml = 0.; z = a;
      for(int i = 0; i <= 56; i++){ if(float(i) > n) break; float y = over(z, my, k, side);
        if(y < 0.){ lo = z0; ml = m0; hi = z; hit = 1.; break; }
        float za = zz, ma = mm, zb = z0, mb = m0, zc = z, mc = my, yb = y0; bool dip = y0 < yy && y0 < y && y0 < z*.05;
        if(!dip && z < 12. && y < z*.03 && y0 < z*.05){ float a1 = z0, n1 = m0, w1 = y0; for(int j = 1; j < 5; j++){ float h = float(j)*.25, a2 = z0*pow(z/z0, h), n2 = mix(m0, my, h), w2 = j < 4 ? over(a2, n2, k, side) : y; if(w2 < 0.){ lo = a1; ml = n1; hi = a2; hit = 1.; break; }
            if(j > 1 && w2 > w1){ zb = a1; mb = n1; yb = w1; zc = a2; mc = n2; dip = true; break; } if(j > 1){ za = a1; ma = n1; } else { za = z0; ma = m0; } a1 = a2; n1 = n2; w1 = w2; } if(hit > 0.) break; }      // a narrow back with rising ground behind it: the ray comes nearer all the time and yet a crest stood in between
        if(dip){ for(int j = 0; j < (z < 12. ? 8 : 2) && yb < (zc - za)*1.2; j++){ float z1 = sqrt(za*zb), m1 = (ma + mb)*.5, y1 = over(z1, m1, k, side); if(y1 < 0.){ lo = za; ml = ma; hi = z1; hit = 1.; break; } float z2 = sqrt(zb*zc), m2 = (mb + mc)*.5, y2 = over(z2, m2, k, side); if(y2 < 0.){ lo = zb; ml = mb; hi = z2; hit = 1.; break; }
            if(y1 < yb && y1 <= y2){ zc = zb; mc = mb; zb = z1; mb = m1; yb = y1; } else if(y2 < yb){ za = zb; ma = mb; zb = z2; mb = m2; yb = y2; } else { za = z1; ma = m1; zc = z2; mc = m2; } } if(hit > 0.) break; }   // it just passed a crest between two steps: halve towards the lowest point, or the crest gets teeth (far away only twice: slivers thinner than a pixel would glitter)
        zz = z0; mm = m0; yy = y0; z0 = z; m0 = my; y0 = y; z *= by_; my += dy; }
      if(hit > 0.){ float mh = ml + log(hi/lo)/LN; for(int j = 0; j < 6; j++){ float m = sqrt(lo*hi), w = (ml + mh)*.5; if(over(m, w, k, side) < 0.){ hi = m; mh = w; } else { lo = m; ml = w; } } z = hi; } } }
  if(hit > 0. && z < zs){ vec2 p = vec2(eye.z + side*z, z), m = mapOf(p); vec4 g = textureLod(G, m, 0.); float t = z/d.z; c = sandAt(p, t, d, g, m); c *= smoothstep(0., .012, g.x)*.75 + .25; }
  else if(zs < 9e4){ float t = zs/d.z; vec2 p = vec2(eye.z + side*zs, zs); c = wet(seaN(p, t), -d, .015 + t*.010)*exp(-t*.045); }
  if(lamp.w > 0.){ vec3 L = vec3(lamp.x - eye.z, textureLod(G, mapOf(lamp.xy), 0.).x + lamp.z - eye.x, lamp.y); float along = dot(L, d), r = length(L - d*along); vec3 w3 = d*along - L; float seen = hit > 0. && z/d.z < along - .06 ? 0. : 1.; vec2 u = mat2(.88, .47, -.47, .88)*vec2(w3.x, w3.y*1.45)/.062; float in_ = 0.; if(r < .13){ float q1 = length(u), rad = .52 + .62*noise(u/max(q1, .01)*1.15 + 7.) + .16*noise(u/max(q1, .01)*3.3 + 2.), qq = q1/rad; in_ = 1. - smoothstep(.90, 1.02, qq);
    float bulge = sqrt(max(1. - qq*qq, 0.)), f = fbm(u*2.4 + 3.) + .22*noise(u*11.) - .11, heat = smoothstep(.30, .98, f + .30*bulge - .16*u.y + .03*sin(time*2.7 + f*20.));      // a lump with a crust; the fire is underneath and shows where the crust is thin
    c = mix(c, (mix(vec3(.022, .003, .001), vec3(1.25, .24, .025), smoothstep(.0, .55, heat)) + vec3(3.0, 1.55, .55)*pow(heat, 2.6))*lamp.w, in_*seen); } c += FIRE*lamp.w*seen*(.0013/(r*r + .0022)*.42*exp(-r*5.) + .03*exp(-r*r*14.))*glow*(1. - in_*.8); }
  // leaving: the last dune comes up in front of the eye, its dark side towards us
  if(brow > 0.){ float x = q.x, top = -.16 + brow*1.42 + .20*(noise(vec2(x*1.1 + 2.2, 0.)) - .5) - .16*(x + .2)*(x + .2), e = uv.y - top, lit = max(-.10 + 1.1*noise(vec2(x*1.1 + 2.0, 0.)) - noise(vec2(x*1.1 + 2.4, 0.))*.55, 0.); c *= smoothstep(-.0015, .0015, e); c += MOON*(1. - smoothstep(-.0015, .0015, e))*exp(e*46.)*lit*(.05 + .55*pow(hash12(floor(vec2(uv.x*aspect, e)*900.)), 7.)); }
  o = vec4(c*black, 1.); }`;

export default {
  id: "hunt", href: "https://orbit.mkcloudapp.com",
  work: "job-orbit", gesture: { en: "set a light down", ar: "ضع نورًا" },
  words: { en: ["Job Orbit", "It finds the jobs that fit your CV."], ar: ["Job Orbit", "يجد الوظائف التي تناسب سيرتك."] },
  steps: { en: ["Press the sand for light.", "Let go. Something comes for it."], ar: ["المس الرمل لتضع نورًا.", "اترك النور. شيء قادم إليه."] },
  open: { en: "Find your jobs", ar: "ابحث عن وظائفك" },
  knobs: { size: { en: "How big the thing in the sand is", ar: "حجم ما تحت الرمل", min: .7, max: 1.35, step: .05, is: 1 }, haste: { en: "How fast it comes for the light", ar: "سرعته نحو النور", min: .7, max: 1.6, step: .05, is: 1 } },
  demo: [[2.6, .40, .66, "down"], [3.1, .43, .68, "move"], [3.6, .43, .68, "up"], [12.5, .43, .68, "move"]], still: 9.6,

  html(box, lang) { const p = document.createElement("p"); p.textContent = TOLD[lang] || TOLD.en; p.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);margin:0"; box.replaceChildren(p); },

  async load(S) {
    if (typeof FontFace !== "undefined") await Promise.race([new Promise((k) => setTimeout(k, 1500)), Promise.all(FACES.map(async ([n, f]) => { try { const x = new FontFace(n, `url(${face(f)})`); document.fonts.add(await x.load()); } catch {} }))]);   // a font that hangs does not hold the act back
    this.p = this.type = null; this.hollow = seaHand(); this.make(S); await breathe();
    this.p = await programs(S, { dunes: [DUNES, undefined, (p) => S.pass(p, this.resting, {})], push: [PUSH, undefined, (p) => S.pass(p, this.moved.write, {})], ground: [GROUND, undefined, (p) => S.pass(p, this.ground, {})], night: [NIGHT, undefined, (p) => S.pass(p, null, {})] }, "hunt"); this.lay(S); await breathe(); this.sign(S);
  },
  wideAt: (S) => Math.max(S.tall ? .33 : .80, S.w/S.h*.5/1.15*1.05),
  make(S) {
    for (const x of ["resting", "moved", "ground"]) this[x] && this[x].free(); this.was = S.tall; const k0 = S.tall ? .33 : .80, k = this.wideAt(S), w = Math.min(1600, Math.round((S.tall ? 384 : 768)*k/k0/8)*8), h = S.tall ? 960 : 1152; this.K = [k, .30];   // as wide as the picture sees, at every depth
    this.resting = S.target(w, h); this.moved = S.pair(w, h); this.ground = S.target(w, h); if (this.p) this.lay(S);
  },
  lay(S) { const { w, h } = this.resting; S.pass(this.p.dunes, this.resting, { K: this.K, cell: [.9/w, .9/h] }); },
  sign(S) {   // the number: red sharp, green soft, blue softer still
    const gl = S.gl, c = Object.assign(document.createElement("canvas"), { width: 1024, height: 512 }), x = c.getContext("2d"), t = FOUND[S.lang] || FOUND.en, ar = S.lang === "ar"; x.direction = ar ? "rtl" : "ltr"; x.textAlign = "center"; x.textBaseline = "alphabetic";
    const font = (px) => `${px}px Stix, Amiri, Georgia, serif`; let px = (t.length > 1 ? 230 : 430)*(ar ? .86 : 1); x.font = font(px); px = Math.min(px, px*860/Math.max(...t.map((l) => x.measureText(l).width))); x.font = font(px);
    const draw = (blur, col) => { x.filter = blur ? `blur(${blur}px)` : "none"; x.globalCompositeOperation = "lighter"; x.fillStyle = col; t.forEach((l, i) => x.fillText(l, 512, 256 + px*(ar ? .25 : .30) + (i - (t.length - 1)/2)*px*(ar ? 1.06 : .98))); };
    x.fillStyle = "#000"; x.fillRect(0, 0, 1024, 512); draw(1.5, "#f00"); draw(12, "#0f0"); draw(46, "#00f"); x.filter = "none";
    if (this.type) this.type.free(); const tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tx); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    const an = gl.getExtension("EXT_texture_filter_anisotropic"); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4); this.type = { t: tx, free() { gl.deleteTexture(tx); } };
  },

  enter(S, how = this.how) { this.how = how; if (this.ear) still(this.ear.ctx, this.ear.low.g, this.ear.run.g);
    const gl = S.gl; for (let i = 0; i < 2; i++) { gl.bindFramebuffer(gl.FRAMEBUFFER, this.moved.write.f); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); this.moved.swap(); }
    this.t = how?.from && how.from !== "page" ? 4.4 : 0; this.quiet = 0; this.left = 0;   // from the page the sea sinks into the sand; from another work its picture has shown the dunes already, so they stay
    this.lamp = null; this.taken = 0; this.gave = 0; this.heard = 0; this.ember = 0; this.back = 0; this.dig = 0; this.told = false; this.times = 0; this.touched = this.fill = false; this.thump = this.top = 0; this.near = 2.7; this.rest(S, true);
  },
  // somewhere far out it goes its own way; nobody sees more than a low back
  rest(S, first) { const w = S.tall ? 1 : 2.2, s = Math.random() < .5 || first ? -1 : 1; if (first || !this.head) { this.head = { x: s*(S.tall ? 1.6 : 4.2), z: S.tall ? 6.0 : 6.2, a: s < 0 ? 1.45 : -1.45, v: .75 }; this.trail = Array.from({ length: LINKS }, (_, i) => ({ x: this.head.x - Math.sin(this.head.a)*i*GAP, z: this.head.z - Math.cos(this.head.a)*i*GAP, up: 0 })); this.gone = 0; } this.big = .35; this.swell = 0; this.phase = 0; this.wide = w; },

  floor(S, x, y) { const e = this.eye, dy = (.5 - y)*.95 - e[1], dx = (x - .5)*S.w/S.h; if (dy > -.05) return null; const z = (e[0] - .07)/-dy*1.15, X = dx*z/1.15; return [X, z]; },
  hand(S, e) {
    if (this.left) return;
    if (e.type === "key" && /^Arrow(Left|Right|Up|Down)$/.test(e.key) && this.lamp && !this.lamp.sunk) { const L = this.lamp; L.tx += { ArrowLeft: -.3, ArrowRight: .3 }[e.key] || 0; L.tz += { ArrowUp: .35, ArrowDown: -.35 }[e.key] || 0; return true; }
    if (e.type === "down" || (e.type === "move" && S.hand.down && this.lamp && !this.lamp.sunk)) { let y = e.y; const p = this.floor(S, e.x, y) || this.floor(S, e.x, .5); if (!p) return; const zz = clamp(p[1], 1.45, S.tall ? 3.9 : 4.0), X = clamp(p[0]*zz/p[1], -(zz*(S.tall ? .22 : .68)), zz*(S.tall ? .22 : .68)); this.quiet = 0; this.touched = true;
      if (e.type === "down" && (!this.lamp || this.lamp.sunk)) { this.lamp = { x: X, z: zz, tx: X, tz: zz, y: .16, v: 0, on: 0, sunk: 0 }; this.taken = 0; this.gave = 0; this.heard = 0; this.fill = true; this.times++; this.t = Math.max(this.t, 2.2); if (!this.told) S.step?.(1); } else { this.lamp.tx = X; this.lamp.tz = zz; } }
  },

  // a tap and a hold reach it from everywhere: it needs no stroke, so every flick leads on
  takes: () => false,

  // the fingertip on the picture (ghost.js)
  hintAt(S, step) { const L = this.lamp; return step || this.left || this.t < 1.6 || L && !L.spark && !L.sunk ? null : { do: "hold", s: .9, at: [[.42, .66]] }; },

  frame(S, time, dt) {
    if (this.was !== S.tall) { this.make(S); this.enter(S); } this.t += dt; this.quiet += dt; if (this.left) this.left = Math.min(1, this.left + dt/1.9);
    const L1 = this.left, L = this.lamp, h = this.head;
    // the liquid goes down, the ground stands up out of it
    const rise = smooth(.15, 3.3, this.t), lift = L1 > .5 ? -3 : mix(-1.95, .012, 1 - Math.pow(1 - rise, 2.2)), age = smooth(2.2, 4.4, this.t);
    // the eye comes down a little, and at the end sinks behind the nearest dune; on the other side is the sea again
    const calm = smooth(.6, 3.4, this.t), low = smooth(0, .5, L1), up = smooth(.5, 1, L1); this.eye = L1 > .5 ? [mix(.03, .85, up), .30, 0, 0] : [mix(.85, S.tall ? .80 : .70, calm)*(1 - low*.38), mix(.30, S.tall ? .27 : .245, calm), 0, 0];
    // nobody does anything for four seconds: a spark falls, far off, and it turns towards that
    if (!this.touched && this.quiet > 6.5 && (!L || L.sunk > 1) && this.dig <= 0) { this.quiet = 0; const z = S.tall ? 3.6 : 4.0; this.lamp = { x: S.tall ? .22 : .9, z, tx: S.tall ? .22 : .9, tz: z, y: 1.1, v: 0, on: 0, sunk: 0, spark: true, life: 0 }; }

    // the light in the hand, then on the sand
    if (L) { const k = Math.min(1, dt*18); L.x += (L.tx - L.x)*k; L.z += (L.tz - L.z)*k; L.on += ((L.sunk ? 0 : 1) - L.on)*Math.min(1, dt*(L.sunk ? 7 : 30)); if (!L.sunk) { const held = S.hand.down && !L.spark, rest = held ? .13 : .022; if (held) { L.y += (rest - L.y)*Math.min(1, dt*14); L.v = 0; } else { L.v -= 5.2*dt; L.y += L.v*dt; if (L.y < rest) { L.y = rest; L.v = L.v < -.3 ? -L.v*.24 : 0; } } } else { L.sunk += dt; L.y -= dt*.34; }
      if (L.spark && !L.sunk) { L.life += dt; if (L.life > 2.6) { L.sunk = .001; this.quiet = 1.5; } } }

    // the runner: it wants the light and swings from side to side on its way, less and less
    const prey = L && !L.sunk ? L : null, dx = prey ? prey.x - h.x : 0, dz = prey ? prey.z - h.z : 0, dist = Math.hypot(dx, dz); this.phase += dt*(.9 + h.v*.42); let want, pace, quick = 3.4;
    if (prey && !(prey.spark && prey.life < .5)) {   // near it, it stops, swells and listens; then it strikes
      if (dist < 1.05 && !this.heard && !prey.spark && !S.hand.down) this.heard = .001; if (dist > 1.6) this.heard = 0; if (this.heard) this.heard += dt; const hush = this.heard && this.heard < .75, strike = this.heard >= .75;
      want = Math.atan2(dx, dz) + Math.sin(this.phase*1.25)*(strike || hush ? 0 : 1.2)*smooth(.6, 2.4, dist)*(S.tall ? .8 : 1); pace = prey.spark ? .8 : hush ? .10 : strike ? 2.7 : mix(.9, 1.75, smooth(.8, 3.2, dist))*(S.knob ? S.knob(this, "haste") : 1); if (strike) quick = 7; this.big += ((prey.spark ? .45 : hush ? 1.22 : 1) - this.big)*Math.min(1, dt*(hush ? 3 : 1.5)); this.gone += (0 - this.gone)*Math.min(1, dt*2);
    } else if (this.taken) {   // off with it, under the sand, to the place where it gives it back
      const x = 0 - h.x, z = (S.tall ? 2.35 : 2.5) - h.z, r = Math.hypot(x, z); if (!this.gave && (r < .30 || this.taken > 3)) this.gave = .001; if (this.gave) this.gave += dt; want = this.gave ? h.a : Math.atan2(x, z); quick = 6; pace = this.taken < .35 ? .5 : this.gave ? .6 : 1.7; this.big += (.52 - this.big)*Math.min(1, dt*4); if (this.gave) this.gone = Math.min(1, this.gone + dt*1.3);
    } else { const X = Math.sin(this.t*.23 + 1)*this.wide*1.6, Z = (S.tall ? 5.8 : 6.0) + Math.sin(this.t*.31)*.8; want = Math.atan2(X - h.x, Z - h.z) + Math.sin(this.phase*1.3)*.5; pace = .8; quick = 1.4; this.big += (.40 - this.big)*Math.min(1, dt); this.gone = Math.max(0, this.gone - dt*.5); }
    let turn = want - h.a; turn = Math.atan2(Math.sin(turn), Math.cos(turn)); h.a += clamp(turn, -1, 1)*dt*quick; h.v += (pace - h.v)*Math.min(1, dt*(pace > h.v ? 3.2 : 4.5)); h.x += Math.sin(h.a)*h.v*dt; h.z = Math.max(1.0, h.z + Math.cos(h.a)*h.v*dt);
    const T = this.trail; T[0].x = h.x; T[0].z = h.z; for (let i = 1; i < LINKS; i++) { const a = T[i - 1], b = T[i], x = b.x - a.x, z = b.z - a.z, l = Math.hypot(x, z) || 1; if (l > GAP) { b.x = a.x + x/l*GAP; b.z = a.z + z/l*GAP; } }
    if (prey && !prey.spark && dist < .16 && !S.hand.down) { prey.sunk = .001; this.taken = .001; this.gave = 0; this.heard = 0; this.thump = 1; this.at = [prey.x, prey.z]; }
    if (prey && S.hand.down && dist < .3) h.v = Math.min(h.v, .5);
    if (this.taken) this.taken += dt;
    const b = new Float32Array(LINKS*4), size = (S.tall ? .27 : .38)*(S.knob ? S.knob(this, "size") : 1); for (let i = 0; i < LINKS; i++) { const s = i/(LINKS - 1), up = smooth(-.02, .10, s)*.35 + .65*smooth(-.04, .16, s), tail = Math.pow(1 - s, .75), wave = 1 + .16*Math.sin(s*15 - this.phase*4.2), sink = clamp(1.25 - this.gone*2.2 + (s - .5)*.5, 0, 1), k = up*tail*wave*this.big*sink; b.set([T[i].x, T[i].z, size*k, (.24 + .30*Math.sqrt(Math.max(k, 0)))*(S.tall ? .70 : 1)], i*4); }
    const box = [1e3, 1e3, -1e3, -1e3]; let top = 0, near = 2.7; for (let i = 0; i < LINKS; i++) { const [x, z, y, w] = b.subarray(i*4, i*4 + 4); if (y < .002) continue; box[0] = Math.min(box[0], x - w); box[1] = Math.min(box[1], z - w); box[2] = Math.max(box[2], x + w); box[3] = Math.max(box[3], z + w); if (z < 3.4) { top = Math.max(top, y); near = Math.min(near, z - w); } } this.top = Math.max(top, (this.top || 0) - dt*.10); this.near = this.top > .01 ? Math.min(near, this.near || 2.7) : near;   // what it pushed up sinks at least this fast. near: how close to the eye that can stand

    // the light comes back as a number
    if (this.gave > .25 && this.dig < 1) { this.fill = false; this.dig = Math.min(1, this.dig + dt/1.7); if (!this.told && this.dig > .45) { this.told = true; if (S.say) S.say(LINE[S.lang] || LINE.en); S.step?.(2); } } if (this.fill) this.dig = Math.max(0, this.dig - dt*1.6);
    this.back += (smooth(0, .7, this.gave ? this.gave : 0)*(this.taken ? 1 : 0) - this.back)*Math.min(1, dt*1.7); const w = S.tall ? Math.min(.49, .93*S.w/S.h) : Math.min(1, .82*S.w/S.h), sg = [0, S.tall ? 2.30 : 2.45, w, w*(S.tall ? 1.6 : 1.42)], pit = this.taken && this.taken < 1.3 ? [...this.at, .26, .16*smooth(0, .2, this.taken)*(1 - smooth(.5, 1.3, this.taken))] : [0, 0, 1, 0];
    this.ember += ((this.taken > .3 && this.dig < .8 ? 1 : 0) - this.ember)*Math.min(1, dt*(this.dig > .5 ? 2.5 : 4)); const K = this.K, dig = [this.dig, this.dig*(1.05 + .07*Math.sin(this.t*2.1) + .04*Math.sin(this.t*5.3)), .050*smooth(.2, 1, this.dig), 0];
    S.pass(this.p.push, this.moved.write, { A: this.moved.read, K, body: b, box, pit, dt, pace: h.v, keep: Math.exp(-dt*.022) }); this.moved.swap();
    S.pass(this.p.ground, this.ground, { D: this.resting, A: this.moved.read, K, lift, sign_: sg, up: (S.tall ? .30 : .50)*this.back });
    S.pass(this.p.night, null, { G: this.ground, A: this.moved.read, T: this.type, K, lamp: L && L.on > .004 ? [L.x, L.z, L.y, L.on*(1 + .05*Math.sin(this.t*9) + .04*Math.sin(this.t*23))*(L.spark ? .6 : 1)] : [0, 2, 0, 0], sign_: sg, dig: [dig[0], dig[1], dig[2], 0], eye: this.eye, under: [h.x - Math.sin(h.a)*.12, h.z - Math.cos(h.a)*.12, this.ember, 0].map((v, i, a) => i === 2 ? 0 : i === 3 ? a[2] : v), lift, age: L1 > .5 ? 0 : age, open_: rise > 0 && L1 <= .5 ? 1 : 0, glow: 1, flat_: .20 + (S.tall ? .06 : .10)*this.back, near_: Math.min(this.near, this.back > .002 ? (S.tall ? 1.85 : 1.65) : 2.7), brow: L1 > .5 ? 0 : smooth(.04, .47, L1), black: L1 > .5 ? smooth(.5, .62, L1) : 1, hand: this.hollow(S, this.t > .4 && !(L1 > .8)) });
    if (this.ear) this.hear(h.v, dist, this.big*(1 - this.gone)); this.thump = 0;
  },
  leave() { this.left = 1e-4; return new Promise((ok) => { const w = () => (this.left >= 1 ? ok() : setTimeout(w, 30)); w(); }); },
  size(S) { if (S.tall !== this.was) { this.make(S); this.enter(S); } else if (Math.abs(this.wideAt(S)/this.K[0] - 1) > .02) this.make(S); },   // wider or narrower: the same dunes on a new map, only the tracks are gone
  free(S) { if (this.ear) { for (const k of ["low", "run"]) { this.ear[k].s.stop(); this.ear[k].g.disconnect(); } this.ear = null; } for (const k in this.p || {}) S && S.gl.deleteProgram(this.p[k].p); for (const x of [this.resting, this.moved, this.ground, this.type]) x && x.free(); this.resting = this.moved = this.ground = this.type = this.p = null; },
  // sound: weight under the ground (follows its speed and how near it is), grains running, one dull blow when it strikes. All made here
  sound(ctx, out) {
    const n = ctx.sampleRate*2, make = (f) => { const b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); let z = 0; for (let i = 0; i < n; i++) d[i] = z = f(z); return b; }, deep = make((z) => z*.99 + (Math.random()*2 - 1)*.09), dust = make(() => (Math.random()*2 - 1)*(Math.random() < .02 ? 1 : .12));
    const chain = (buffer, type, f, q) => { const s = ctx.createBufferSource(), k = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = buffer; s.loop = true; k.type = type; k.frequency.value = f; k.Q.value = q; g.gain.value = 0; s.connect(k).connect(g).connect(out); s.start(); return { s, k, g }; }; this.ear = { ctx, out, low: chain(deep, "lowpass", 90, 2.2), run: chain(dust, "bandpass", 3400, .5) };
  },
  hear(v, near, big) { const E = this.ear, t = E.ctx.currentTime, c = 1/(1 + near*near*.35), a = Math.min(1, v*.55)*big; E.low.g.gain.setTargetAtTime(a*(.15 + 1.1*c), t, .10); E.low.k.frequency.setTargetAtTime(60 + 90*c, t, .1); E.run.g.gain.setTargetAtTime(a*(.03 + .30*c) + (this.dig > 0 && this.dig < 1 ? .10 : 0), t, .06);
    if (this.thump) { const o = E.ctx.createOscillator(), g = E.ctx.createGain(); o.frequency.setValueAtTime(84, t); o.frequency.exponentialRampToValueAtTime(30, t + .35); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.9, t + .006); g.gain.exponentialRampToValueAtTime(.0005, t + .6); o.connect(g).connect(E.out); o.start(t); o.stop(t + .62); } },
  test() { return { act: "hunt", taken: +this.taken.toFixed(2), dig: +this.dig.toFixed(2), told: this.told, head: [+this.head.x.toFixed(2), +this.head.z.toFixed(2)], brings: FOUND.en.join(" ") }; },
};
