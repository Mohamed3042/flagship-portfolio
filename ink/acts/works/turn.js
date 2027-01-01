// Act 6, One Turn. The sea goes smooth and is a record. Turn it by hand: it is heavy, it slips, it keeps spinning. The needle comes down, the camera sinks into the groove,
// and the grooves are the canyons the film begins with. Setting the needle down yourself does the same.
import { ROOM, QUAD } from "../stage.js";
import { SEA, seaHand } from "./rest.js";
import { createLens, programs, pictures } from "./lens-a.js";
const FOC = 1.15, EYE = .85, PITCH = .30, SPEED = 3.49, HIGH = .030;                       // the camera of the common sea; 33 turns a minute; how far the record stands out of the ink
// what plays here is a cut of the film (pictures/turn-loop.mp4): only the wide gold and the night, never the red furrows, seven bars of its music long.
// measured in it: height of the horizon in its first picture; the stone there (x, y from the left bottom, half its width); and what a tall picture has to show, across the film: second, place. A cut is a second that stands twice
const LINE = .70, STONE = [.612, .262, .134], SEEN = [[0, .60], [1.8, .60], [1.8, .56], [3.6, .56], [3.6, .60], [5.4, .60], [5.4, .565], [7.2, .565], [7.2, .20], [8.3, .22], [9.4, .32], [10.4, .42], [12.6, .50]];
const shotAt = (t) => { let i = 0; while (i < SEEN.length - 2 && SEEN[i + 1][0] <= t) i++; const [a, x] = SEEN[i], [b, y] = SEEN[i + 1]; return [lerp(x, y, clamp((t - a)/(b - a || 1), 0, 1)), i]; };
const lerp = (a, b, k) => a + (b - a)*k, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), smooth = (a, b, x) => { x = clamp((x - a)/(b - a), 0, 1); return x*x*(3 - 2*x); };

const BACK = `vec3 back(vec3 y){ y = clamp(y, 0., .955); vec3 a = 2.51 - 2.43*y, b = .03 - .59*y; return (-b + sqrt(b*b + .56*a*y))/(2.*a)/.82; }          // undoes the film curve of the stage: the film keeps its own colours
`;
const COMMON = ROOM + SEA + BACK + `uniform vec3 eye; uniform vec2 look, res, yaw; uniform float line, off, read; uniform vec4 disc; uniform vec4 spin; uniform vec3 tip; uniform vec4 arm; uniform vec3 touch; uniform vec4 glow; uniform sampler2D film, small, label; uniform vec4 pic;
// look: pitch, focal; disc: middle, radius, height; spin: angle, speed, how much groove, relief; tip: point of the needle; arm: direction, size, how lit; touch: where the hand presses; off: how far the arm has let go of its stone; glow: light of the room, of the needle, of the film sky, of the film ground; pic: place of the film in the picture
const vec3 AMBER = vec3(1., .36, .035), LAMP1 = vec3(.62, .62, .42), LAMP2 = vec3(.80, .50, .16), LAMP3 = vec3(-.75, .45, .55);
// what the record mirrors: the room, one narrow window far behind it on the right, and later the sky of the film
vec3 around(vec3 r, float soft){ vec3 c = room(r, soft)*glow.x; float az = atan(r.x, r.z) - .30, w = .10 + soft; c += vec3(1., .985, .96)*smoothstep(.17 + w, .17 - w*.6, abs(az))*smoothstep(-.02, .06, r.y)*smoothstep(1.02, .55, r.y)*2.6*glow.x;
  if(DIVE && glow.z > 0. && r.z > 0.){ c += textureLod(small, vec2(.14, clamp(line + .06 + max(r.y, 0.)/r.z*.8, .0, .96)), 2.5).rgb*glow.z*1.5; } return c; }
float ring(float r){ return 1. - smoothstep(0., .0030 + fwidth(r), abs(r)); }
`;
// two programs: the record that waits, and the same with everything the dive needs. The first is small and quick, and a phone builds both in two halves
const FS = (dive) => `const bool DIVE = ${dive};
` + COMMON + `
in vec2 uv; out vec4 o;
const float WIDE = .046;                                             // one coarse groove
float edge1(float i){ return hash12(vec2(i, 3.7)); }
float ridge(float r){ float x = r/WIDE, i = floor(x), f = x - i - .5; return (1. - smoothstep(.10, .50, abs(f)))*(.72 + .28*edge1(i)); }    // height of the groove walls, 0..1
float tracks(float s){ float a = min(min(abs(s - .5050), abs(s - .6006)), min(abs(s - .6767), min(abs(s - .7882), abs(s - .8551)))); return 1. - smoothstep(.0035, .0055, a); }       // the silent bands between the songs
float fan(vec3 l, vec3 v, vec3 ta, vec3 ra, float w, float lean){ vec3 h = normalize(l + v); float t = dot(h, ta)/w, a = dot(h, ra) - lean; return exp(-t*t)*exp(-a*a*2.2); }
vec3 vinyl(vec2 p, vec3 v, float dist, float relief){ vec2 e = p - disc.xy; float r = length(e), s = r/disc.z; vec2 rr = e/r; float th = atan(e.y, e.x) + spin.x, px = max(fwidth(r), 1e-5), F = fresnel(max(v.y, 0.), .045);
  vec2 dent = p - touch.xy; vec3 up = vec3(0., 1., 0.); up.xz += dent*touch.z*exp(-dot(dent, dent)*22.)*2.2; up = normalize(up);
  float groove = smoothstep(.418, .424, s)*(1. - smoothstep(.962, .967, s))*(1. - tracks(s))*spin.z, still = 1. - smoothstep(.4, 4., abs(spin.y));
  vec3 ra = normalize(vec3(rr.x, 0., rr.y) - up*dot(up.xz, rr)), ta = cross(ra, up);
  // hairs: three sizes of lanes, each fades before it is finer than the picture
  float hair = 0., sum = 0.; for(int i = 0; i < 3; i++){ float f = 34.*pow(2.7, float(i)), k = (1. - smoothstep(.22, .75, px*f))*(i == 0 ? .8 : 1.); if(k <= 0.) break; float along = noise(vec2(r*f, th*mix(1.6, 4.2, still)*(1. + float(i)*.7))); hair += (along - .5)*k*mix(.75, 1., still); sum += k; }
  float lane = clamp(.5 + hair*1.05, 0., 1.), w = .055 + .055*lane, g = lane*lane*(3. - 2.*lane);
  float a1 = fan(normalize(LAMP1), v, ta, ra, w*1.5, .10), a2 = fan(normalize(LAMP2), v, ta, ra, w*.62, .05), a3 = fan(normalize(LAMP3), v, ta, ra, w*.8, 0.);
  vec3 c = vec3(1., .985, .96)*(a1*.62 + a2*.95 + a3*.30)*(.10 + 1.25*g*g)*groove*glow.x;
  c += vec3(1., .985, .96)*groove*glow.x*.010*(.3 + g) + wet(up, v, .05 + .22*groove)*mix(mix(1., .20, spin.z), .11, groove)*glow.x; float run = 0.; for(int i = 0; i < 4; i++) run += ring((s - (.345 + float(i)*.0185))*disc.z); c += vec3(1., .985, .96)*run*spin.z*glow.x*(a1*.9 + a2 + .012); if(DIVE && glow.z > 0.) c += around(reflect(-v, up), .12)*F*glow.z*2.;
  // what turns with it: dust and two old scratches, so that the eye sees it move
  vec2 cell = vec2(r*26., th*r*26./max(floor(r*26.)/26., .02)*.16), id = floor(cell), f = cell - id - .5; f = (f - (vec2(hash12(id), hash12(id + 7.)) - .5)*.7)*vec2(1., 6.2); float speck = step(.935, hash12(id + 3.))*smoothstep(.11, .03, length(f)*(.4 + hash12(id + 5.)))*still*(1. - smoothstep(.3, 1.2, px*40.));
  c += vec3(1., .97, .9)*speck*(.035 + (a1 + a2)*.55)*spin.z*glow.x;
  // the edge: a thin line of light round the far side
  float bead = smoothstep(.966, .975, s)*smoothstep(1.004, .990, s); vec2 way = normalize(vec2(.80, .60)); c += vec3(1., .985, .96)*bead*(3.4*smoothstep(.55, .98, dot(rr, way)) + .05)*glow.x*spin.z;
  if(s < .33){ float b = abs(spin.y)*.010; vec3 l = vec3(0.); for(int i = 0; i < 5; i++){ float a = spin.x + (float(i) - 2.)*b, cs = cos(a), sn = sin(a); l += texture(label, .5 + .5*vec2(e.x*cs - e.y*sn, e.x*sn + e.y*cs)/(disc.z*.33)).rgb/5.; } c = mix(c, (a1*.10 + a3*.10 + .11)*mix(vec3(.011), l, read)*glow.x, spin.z*smoothstep(.018, .022, s)*(1. - smoothstep(.327, .330, s))); }
  vec2 a = p - tip.xz; float lift = max(tip.y - disc.w, 0.); vec2 sh = a - arm.xy*arm.z*.45 + vec2(lift*.3, lift*.35); c *= 1. - .85*exp(-dot(sh, sh)/(arm.z*arm.z*(.10 + lift*2.)))*glow.y;
  float am = dot(a, rr), at_ = dot(a, vec2(-rr.y, rr.x)); c += AMBER*glow.y*(exp(-(am*am*4. + at_*at_*46.)/(arm.z*arm.z*(.42 + lift*7.)))*.34*(.15 + 1.5*g)*groove + exp(-dot(a, a)/(arm.z*arm.z*.006))*1.2*exp(-lift*26.)*(1. - .8*glow.z));
  return c; }

// the arm: black like everything, only the crystal at its end has the colour of the film
vec2 fold(vec2 q){ float a = atan(q.y, q.x), n = .7854; a = mod(a + n*.5, n) - n*.5; return length(q)*vec2(cos(a), abs(sin(a))); }
float box(vec3 p, vec3 b, float r){ p = abs(p) - b; return length(max(p, 0.)) + min(max(p.x, max(p.y, p.z)), 0.) - r; }
float rod(vec3 p, vec3 a, vec3 b, float r){ p -= a; b -= a; return length(p - b*clamp(dot(p, b)/dot(b, b), 0., 1.)) - r; }
float gem(vec3 p){ vec2 q = fold(p.xz); return max(max(q.x*.905 - p.y*.425, q.x*.80 + (p.y - .40)*.60), p.y - .36); }
vec2 thing(vec3 p){ p /= arm.z; float g = gem(p); p.y -= .34 + off; vec3 q = vec3(dot(p.xz, arm.xy), p.y, dot(p.xz, vec2(-arm.y, arm.x)));
  float body = box(q - vec3(.10, .13, 0.), vec3(.20 - .10*smoothstep(.10, -.12, q.y - .06), .115, .125), .015), w = .19 - .06*smoothstep(.35, .80, q.x), h = box(q - vec3(.36, .285, 0.), vec3(.56, .028, w), .016); vec3 k = q - vec3(.44, .285, 0.); k.x -= clamp(floor(k.x/.17 + .5), -1., 1.)*.17; h = max(h, .055 - length(k.xz)); h = min(h, body);
  float a = min(rod(q, vec3(.90, .29, 0.), vec3(1.22, .30, 0.), .100), rod(q, vec3(1.2, .30, 0.), vec3(1.75, .42, .10), .078)); a = min(a, rod(q, vec3(1.75, .42, .10), vec3(16., 3.7, 3.9), .078)); h = min(h, a); return (g < h ? vec2(g, 1.) : vec2(h, 0.))*vec2(arm.z*.90, 1.); }
vec4 needle(vec3 d, float px, out float z){ z = 1e3; if(arm.w <= 0.) return vec4(0.);
  // far away from the arm nothing is asked
  vec3 q = eye - tip, A = vec3(0., .4 + off, 0.)*arm.z, B = vec3(arm.x*16. - arm.y*3.9, 4.04 + off, arm.y*16. + arm.x*3.9)*arm.z, G = q - vec3(0., .2*arm.z, 0.), ab = B - A, w0 = q - A; float b = dot(d, ab), cc = dot(ab, ab), e0 = dot(d, w0), f0 = dot(ab, w0), sB = clamp((f0 - b*e0)/(cc - b*b), 0., 1.), tA = max(0., b*sB - e0); bool stone = off > 0. && length(G - d*dot(G, d)) < arm.z*.30; if(stone) tA = -dot(G, d); else if(length(w0 + d*tA - ab*sB) > arm.z*.62) return vec4(0.);
  float t = max(.02, tA - arm.z*1.3), near = 1e3, tn = t, end = tA + arm.z*1.6; vec2 h = vec2(1., 0.); bool hit = false; for(int i = 0; i < 80; i++){ h = thing(q + d*t); if(h.x/(t*px) < near){ near = h.x/(t*px); tn = t; } if(h.x < t*px*.35){ hit = true; break; } t += max(h.x, t*px*.3); if(t > end) break; }
  if(!hit && near > 1.) return vec4(0.); t = tn; vec3 p = q + d*t; h = thing(p); vec2 e = vec2(arm.z*.010, 0.); vec3 n = normalize(vec3(thing(p + e.xyy).x - thing(p - e.xyy).x, thing(p + e.yxy).x - thing(p - e.yxy).x, thing(p + e.yyx).x - thing(p - e.yyx).x) + 1e-7);
  z = t; vec3 v = -d, r = reflect(d, n); float f = fresnel(max(dot(n, v), 0.), .05); vec3 c, m = vec3(r.x, abs(r.y), r.z);
  if(h.y > .5){ vec3 r2 = refract(d, n, .62); float a = pow(max(dot(r2, normalize(vec3(.35, .55, .75))), 0.), 5.), b2 = pow(max(dot(r2, normalize(vec3(-.55, -.15, .82))), 0.), 9.); vec3 b0 = p/arm.z - vec3(0., .22, 0.) + r2*.20, b1 = b0 + reflect(r2, normalize(vec3(b0.x, -.3, b0.z)))*.16; float s0 = hash12(vec2(floor(atan(b0.z, b0.x)*1.2732 + .5 + b0.y*3.), floor(b0.y*13. + b0.x*4. + 40.))), s1 = hash12(vec2(floor(atan(b1.z, b1.x)*1.2732 + 7. - b1.y*4.), floor(b1.y*11. - b1.x*5. + 90.)));
    vec3 fire = mix(mix(vec3(.50, .030, .005), vec3(1., .24, .015), smoothstep(.12, .55, s0)), vec3(1., .56, .05), smoothstep(.62, .80, s1)); c = fire*(.16 + .50*s0*s1 + .35*s1 + .5*a + 1.1*b2)*(.45 + .85*glow.y)*mix(1., .85, glow.z) + vec3(1., .8, .5)*pow(max(dot(r, normalize(vec3(.5, .6, -.5))), 0.), 30.)*.8 + around(m, .04)*f*mix(.8, .22, glow.z); }
  else { float top = smoothstep(.8, 1., n.y); c = around(m, .10)*min(f, .30)*(r.y < 0. ? .05 : .15 + 1.15*smoothstep(0., .14, r.y))*mix(1., .35, top) + vec3(1., .985, .96)*(.004 + .050*top*smoothstep(1.3, -.4, dot(p.xz, arm.xy)/arm.z) + .10*pow(max(dot(n, normalize(vec3(.3, .8, .3))), 0.), 24.))*glow.x + AMBER*glow.y*.09*exp(-dot(p, p)/(arm.z*arm.z*.22))*max(0., .6 - n.y); }
  return vec4(c, hit ? 1. : clamp(1.2 - near, 0., 1.)); }

void main(){ vec2 q = (uv - .5)*vec2(aspect, 1.); vec3 d0 = normalize(vec3(q.x, q.y*.95 - look.x, look.y)), d = vec3(d0.x*yaw.x + d0.z*yaw.y, d0.y, d0.z*yaw.x - d0.x*yaw.y), c = vec3(0.), v = -d; float z = 40., px = .95/(look.y*res.y); bool ground = false;
  if(d.y < -.0006){ ground = true; float top = disc.w + spin.w, t = (top - eye.y)/d.y, tb = (disc.w - eye.y)/d.y; vec2 p = eye.xz + d.xz*t; float r = length(p - disc.xy), relief = 0.; bool on = r < disc.z && disc.z > .01;
    if(DIVE && on && spin.w > .0004 && t < 3.5){ float s = 0., was = 0., len = min(tb - t, 1.6); vec3 a = eye + d*t; for(int i = 0; i < 26; i++){ vec3 h = a + d*s; float g = ridge(length(h.xz - disc.xy))*spin.w + disc.w - h.y; if(g > 0. || s > len) break; was = s; s += max(-g*.75, .0018 + s*.022); } for(int i = 0; i < 4; i++){ float m = (was + s)*.5; vec3 h = a + d*m; if(ridge(length(h.xz - disc.xy))*spin.w + disc.w > h.y) s = m; else was = m; } t += min(s, len); p = eye.xz + d.xz*t; relief = 1.; }
    if(on){ c = vinyl(p, v, t, 1. + spin.w*60.);
      // the grooves grow, and they take the colour of the ground of the film
      if(DIVE && relief > 0.){ vec2 g = p - disc.xy; float rr = length(g), h = ridge(rr), dh = (ridge(rr + .0015) - ridge(rr - .0015))/.003*spin.w, big = clamp(spin.w*28., 0., 1.); vec3 n = normalize(vec3(-dh*g.x/rr, 1., -dh*g.y/rr)); float sun = max(dot(n, normalize(vec3(.75, .62, .25))), 0.), grit = noise(vec2(rr*90., (atan(g.y, g.x) + spin.x)*70.)); c *= mix(1., .12 + .88*h, big);
        vec3 warm = back(textureLod(small, vec2(.82, .16), 3.).rgb), deep = back(textureLod(small, vec2(.10, .10), 3.).rgb); float rough = .55*grit + .45*noise(vec2(rr*260., (atan(g.y, g.x) + spin.x)*34.)), lit = smoothstep(.10, .95, sun*(.35 + .65*h) + (rough - .5)*.55); c = mix(c, mix(deep*(.25 + .65*h), warm*.92, lit)*(.75 + .4*rough) + c*(.35 - .31*glow.z), big*glow.z*exp(-max(t - .9, 0.)*.30)); } }
    else { // the rim of the record, then the sea
      t = -eye.y/d.y; p = eye.xz + d.xz*t; vec2 e = p - disc.xy; float l = length(e), w = l - disc.z; vec3 n = seaN(p, t); if(disc.z > .01) n = normalize(n + vec3(e.x, 0., e.y)/l*exp(-max(w, 0.)*16.)*.55*smoothstep(0., .02, disc.w));
      c = (w < 0. ? around(normalize(vec3(e.x/l, .35, e.y/l)), .04)*.10 : wet(n, v, .015 + t*.010)*glow.x)*exp(-t*.045); if(DIVE && glow.z > 0.) c += around(reflect(-v, n), .1)*fresnel(max(dot(n, v), 0.), .045)*glow.z; }
    z = t*d0.z; }
  // the sky of the film comes up behind the horizon like a morning; then the ground is its ground, and the stone is its stone
  vec2 f = (uv - pic.xy)/pic.zw; if(DIVE && (glow.z > 0. || glow.w > 0.)){ vec3 s = back(texture(film, clamp(f, .001, .999)).rgb); if(!ground){ vec3 sky = back(textureLod(small, vec2(.12, clamp(f.y + .05, 0., .97)), 1.).rgb); float dawn = smoothstep(0., 1., glow.z*2.6 - (f.y - line)*2.6); c = mix(sky*dawn, s, glow.w); z = 6.; } else { float m = smoothstep(0., .34, glow.w*1.34 - .34*noise(uv*vec2(aspect, 1.)*9.)); c = mix(c, s, m); z = mix(z, 1.2, m); } }
  float zn; vec4 a = needle(d, px, zn); a.a *= 1. - glow.w; if(ground && z < zn*d0.z - .004 && spin.w > .02) a.a = 0.; if(a.a > 0.){ c = mix(c, a.rgb, a.a); if(a.a > .5) z = zn*d0.z; }
  o = vec4(clamp(c, 0., 14.), z); }`;
// the film alone, when the dive has arrived
const SHOW = BACK + `in vec2 uv; out vec4 o; uniform vec4 pic; uniform float lit; uniform sampler2D film; void main(){ o = vec4(back(texture(film, clamp((uv - pic.xy)/pic.zw, .001, .999)).rgb)*lit, 6.); }`;
// dust in the light over the record. When the needle lands it jumps
const DUSTVS = `#version 300 es
precision highp float; uniform vec3 eye, tip; uniform vec2 look, yaw; uniform vec4 arm, puff, glow; uniform float aspect, time; out vec2 q; flat out float k; flat out float warm; float h(float x){ return fract(sin(x*91.345 + 4.7)*47453.545); }
void main(){ float i = float(gl_InstanceID); vec3 p; float s; warm = 0.; if(gl_InstanceID < 110){ p = tip + vec3(h(i) - .45, h(i + .3)*.62, h(i + .6) - .35)*vec3(3.2, 1., 2.6)*arm.z*1.7 + vec3(sin(time*.21 + i), sin(time*.33 + i*2.1)*.6, cos(time*.17 + i*1.3))*arm.z*.16; s = .0020 + .0026*h(i + .8); k = .20*arm.w*(.4 + .6*sin(time*1.3 + i*5.)); }
  else { bool smoke = gl_InstanceID > 150; float born = smoke ? h(i + .15)*.9 : 0., t = max(puff.x - born, 0.), a = h(i)*6.283, v = .4 + 1.2*h(i + .4), e = 1. - exp(-t*2.4); p = tip + vec3(cos(a)*v*e*.34, .03 + (.10 + .5*h(i + .7))*e*.55 - (smoke ? 0. : t*t*.25), sin(a)*v*e*.30)*arm.z + vec3(puff.y, .02, puff.z)*t*(.6 + h(i + .2));
    s = smoke ? .010 + .085*e*(.5 + h(i + .9)) : .0016 + .0022*h(i + .9); k = puff.w*step(.001, t)*(smoke ? .034*exp(-t*1.1)*smoothstep(0., .12, t) : .5*exp(-t*2.2)); warm = exp(-t*2.6); }
  vec3 d0 = p - eye, d = vec3(d0.x*yaw.x - d0.z*yaw.y, d0.y, d0.z*yaw.x + d0.x*yaw.y); q = vec2(gl_VertexID & 1, gl_VertexID >> 1)*2. - 1.; k *= (1. - glow.w)*(1. - .75*glow.z); float z = max(d.z, .05); gl_Position = d.z < .12 || k <= .0004 ? vec4(2., 2., 2., 1.) : vec4(2.*look.y*d.x/aspect, 2.*(look.y*d.y + look.x*d.z)/.95, 0., z); gl_Position.xy += q*vec2(1./aspect, 1.)*s*2.2*gl_Position.w*(s > .006 ? min(1.6/z, 5.) : 1.); }`;
const DUSTFS = `in vec2 q; flat in float k; flat in float warm; out vec4 o; void main(){ float d = max(0., 1. - dot(q, q)); o = vec4(mix(vec3(1., .95, .88), vec3(1., .50, .14), warm*.75)*k*d*d, 0.); }`;

const OWN = ["rest", "main", "dust", "copy", "sink", "show"];
const SAY = { en: { open: "Tap the picture for its sound.", loud: null }, ar: { open: "المس الصورة لتسمع صوتها.", loud: null } };   // loud: back to what the film is

export default {
  id: "turn", get href() { return `/flagship-portfolio/${document.documentElement.lang === "ar" ? "ar" : "en"}/films/?film=one-turn`; },
  work: "one-turn", gesture: { en: "turn the record", ar: "أدِر الأسطوانة" },
  words: { en: ["One Turn", "A film. A desert that is really a record."], ar: ["لفة واحدة", "فيلم. صحراء هي في الحقيقة أسطوانة."] },
  steps: { en: ["Drag, and the record turns."], ar: ["اسحب، فتدور الأسطوانة."] },
  open: { en: "Watch the film · 0:56", ar: "شاهد الفيلم · 0:56" },
  knobs: { speed: { en: "How fast it turns", ar: "سرعة الدوران", min: .6, max: 1.5, step: .1, is: 1 }, dust: { en: "Dust in the light", ar: "الغبار في الضوء", min: 0, max: 420, step: 30, is: 210 } },
  demo: [[1.9, .30, .56, "down"], [2.7, .52, .66, "move"], [3.3, .72, .60, "move"], [3.4, .74, .58, "up"], [10, .74, .58, "move"]], still: 4.6,

  // true while the line asks for the tap that brings the sound
  get asks() { return !!this.told && !this.loud && !this.gone; },
  async load(S) {
    const gl = S.gl; this.free(); this.S = S; const one = () => gl.drawArrays(gl.TRIANGLES, 0, 3), U = { arm: [1, 0, .3, 1], disc: [0, 3, 1, .03], eye: [0, EYE, 0], look: [PITCH, FOC], yaw: [1, 0], glow: [1, 1, 0, 0], pic: [0, 0, 1, 1], hand: [0, 0, 0], tip: [0, 0, 2], puff: [0, 0, 0, 0], lit: 0 };
    this.small = S.target(128, 72, { mips: true }); this.lens = createLens(S, 0); this.label = this.paper(S); Object.assign(U, { film: this.small, small: this.small, label: this.label, a: this.label }); const on = (p) => { this.lens.begin(); S.set(p, U); one(); }, onto = (p) => S.pass(p, null, U);
    const all = await programs(S, { rest: [ROOM + SEA + `in vec2 uv; out vec4 o; uniform float lit; void main(){ o = vec4(sea(uv)*lit, 1.); }`, QUAD, onto], main: [FS(false), QUAD, on], ...this.lens.list(), dust: [DUSTFS, DUSTVS, (p) => { this.lens.begin(); this.motes(S, p, U, 1); }],
      copy: [`in vec2 uv; out vec4 o; uniform sampler2D a; void main(){ o = vec4(texture(a, uv).rgb, 1.); }`, QUAD, (p) => { S.pass(p, this.small, U); S.mips(this.small); }], sink: [FS(true), QUAD, on], show: [SHOW, QUAD, onto] }, "turn"); this.lens.take(all); for (const k of OWN) this[k] = all[k];
    this.film = S.film(`pictures/turn-loop${S.tall ? "" : "-hd"}.mp4`); this.fresh = pictures(this.film);
  },
  motes(S, p, U, n) { const gl = S.gl; gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ZERO, gl.ONE); S.set(p, U); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n); gl.disable(gl.BLEND); },
  // the paper in the middle: the real title, the real length
  paper(S) { const c = document.createElement("canvas"), g = c.getContext("2d"), n = c.width = c.height = 1024, ar = S.lang === "ar", gl = S.gl, T = (t, size, y) => { g.save(); g.translate(n*.752, n*y); g.scale(1, 2.3); g.font = `${size}px Georgia, "Times New Roman", serif`; g.fillText(t, 0, 0); g.restore(); }; g.fillStyle = "#1c1b1a"; g.fillRect(0, 0, n, n); g.textAlign = "center"; g.fillStyle = "#fff8ee"; g.direction = ar ? "rtl" : "ltr"; T(ar ? "لفة واحدة" : "One Turn", ar ? 88 : 92, .53); T("0:56", 40, .68); g.strokeStyle = "#8d8a86"; g.lineWidth = 4; g.beginPath(); g.arc(n/2, n/2, n*.488, 0, 7); g.stroke();
    const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.SRGB8_ALPHA8, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return { t: x, free() { gl.deleteTexture(x); } }; },

  enter(S) { this.S = S; Object.assign(this, { move: seaHand(), t0: S.time, a: -1.1, w: 2.66, used: false, up: 1, vup: 0, grab: null, fallAt: Infinity, turned: 0, on: false, at: null, caught: 0, down: 0, landed: 0, from: 0, sway: 1, gone: 0, loud: false, drop: 0, touch: 0, where: [0, 3], dive: 0, told: false, pan: 0, hint: 0 }); this.film.loud(false); this.film.stop(); try { this.film.el.currentTime = 0; } catch {} },
  // the place on the record under the hand
  spot(S) { const d = Math.min(-.10, (.5 - S.hand.y)*.95 - PITCH), t = (EYE - HIGH)/-d; return [(S.hand.x - .5)*S.w/S.h*t, FOC*t]; },
  place(S) { return S.tall ? { C: [-1.15, 2.70], R: 1.75, tip: [.10, 2.35], size: .30, dir: [.92, .39], yaw: .62 } : { C: [-2.40, 3.00], R: 4.10, tip: [.60, 2.35], size: .43, dir: [.955, .297], yaw: .52 }; },
  hand(S, e) {
    if (this.gone) return; const P = this.place(S);
    if (e.type === "down") { this.press = [S.hand.x, S.hand.y, S.time]; this.hint = 0; if (this.dive >= 1) return; const p = this.spot(S), n = [.5 + P.tip[0]*FOC/P.tip[1]/(S.w/S.h), .5 - (PITCH - (EYE - .12)*FOC/P.tip[1])/.95]; this.key = !!(e.event && e.event.type === "keydown"); this.where = p; this.touch = 1;
      this.used = true; if (Math.hypot((S.hand.x - n[0])*S.w/S.h, S.hand.y - n[1]) < .14 && !this.key && !this.landed) { this.go(S, 1); this.fallAt = Infinity; this.grab = [S.hand.y, this.up, .34*P.size*FOC/P.tip[1]]; return; } this.on = true; this.lag = this.path = 0; this.at = this.key ? null : Math.atan2(p[1] - P.C[1], p[0] - P.C[0]); this.nudge = 0; }
    else if (e.type === "up") { if (this.press && this.dive < 1 && this.film.el.paused) { if (!this.landed) this.film.el.playbackRate = .07; this.film.play(); } const tap = this.press && S.time - this.press[2] < .4 && Math.hypot(S.hand.x - this.press[0], S.hand.y - this.press[1]) < .03; if (this.grab) { this.grab = null; this.fallAt = S.time; } if (this.on) { this.on = false; this.w += (this.lag || 0)*7; this.lag = 0; this.go(S, Math.sign(Math.abs(this.w) > .05 ? this.w : 1)); } if (tap && this.landed && !this.had && S.time - this.landed > 3 && S.go) S.go(this.href); else if (tap && this.dive >= 1 && this.told) { const w = SAY[S.lang] || SAY.en; if (!this.loud) { this.loud = true; this.film.loud(true); S.say && S.say(w.loud); } else if (S.go) S.go(this.href); } this.at = null; }
  },
  go(S, sign) { if (this.caught) return; this.caught = S.time || 1e-6; this.fallAt = this.caught + .30; this.sign = sign; S.step?.(null); },

  // the fingertip on the picture (ghost.js)
  hintAt(S, step) { return step || this.caught || this.on || this.grab || this.gone || S.time - this.t0 < 1.9 ? null : { do: "stroke", at: [[.30, .56], [.50, .64], [.72, .60]] }; },

  frame(S, time, dt) {
    const gl = S.gl, P = this.place(S), age = time - this.t0, left = this.gone ? time - this.gone : 0, h = this.move(S); this.last = h;
    if (age <= .034 || this.gone && left > .34) { S.pass(this.rest, null, { hand: h, lit: this.gone ? smooth(.36, 1.25, left) : 1 }); return; }
    // ---- the weight. The hand holds the record by friction; let go and it keeps what it has
    const seen = this.a; if (this.on) { if (this.key) this.w += (-2.2 - this.w)*(1 - Math.exp(-dt*3)); else { const p = this.spot(S), a = Math.atan2(p[1] - P.C[1], p[0] - P.C[0]); this.path += Math.hypot(p[0] - this.where[0], p[1] - this.where[1]); this.where = p; if (this.at !== null && dt > 0) { let da = a - this.at; da -= Math.round(da/(2*Math.PI))*2*Math.PI; this.lag = clamp(this.lag - da, -.42, .42); } this.at = a; this.w += (this.lag*300 - this.w*30)*dt; this.lag -= this.w*dt; } }
    else if (this.caught) this.w += (this.sign*SPEED*(S.knob ? S.knob(this, "speed") : 1) - this.w)*(1 - Math.exp(-dt*2.6)); else this.w *= Math.exp(-dt*(this.used ? .55 : 2.4));
    this.hint = !this.on && !this.caught && !this.gone && S.hand.still > 4 && age > 4 ? this.hint + dt : 0; const wag = this.hint ? Math.exp(-1.7*((this.hint % 5.2) - 1.3)**2) : 0;
    this.a += (this.w + wag*1.7)*dt; if (this.on) this.turned += Math.abs(this.a - seen)*(this.key ? 1 : Math.hypot(this.where[0] - P.C[0], this.where[1] - P.C[1])); if (!this.caught && this.on && (this.turned > .24 || this.path > .45)) this.go(S, Math.sign(this.w) || 1); this.touch += ((this.on ? 1 : 0) - this.touch)*(1 - Math.exp(-dt*(this.on ? 60 : 7)));
    // ---- the needle: waits over the outer grooves, comes down when the record runs, lands, and the camera goes after it
    const come = smooth(.75, 1.75, age), grab = this.grab; if (grab) { this.up += (clamp(grab[1] - (S.hand.y - grab[0])/grab[2], 0, 1.25) - this.up)*(1 - Math.exp(-dt*30)); this.vup = 0; if (this.up < .03) this.up = 0; } else if (time > this.fallAt && !this.landed) { this.vup = Math.min(2.6, this.vup + dt*9); this.up = Math.max(0, this.up - this.vup*dt); } const up = this.up; if (up <= 0 && !this.landed) { this.landed = time; this.grab = null; this.film.play(); this.land(); } if (this.landed) { const r = this.dive >= 1 ? 1 : .3; if (Math.abs(this.film.el.playbackRate - r) > .02) this.film.el.playbackRate = r; }
    if (this.landed && !this.from && this.had && time - this.landed > .28) this.from = time; const since = this.landed ? time - this.landed : -1, k = this.dive = this.from ? clamp((time - this.from)/1.75, 0, 1) : 0, sink = smooth(0, .84, k), bob = (Math.sin(time*1.7)*.006 - wag*.24*P.size)*(this.sway += ((this.caught ? 0 : 1) - this.sway)*(1 - Math.exp(-dt*9)));
    if (k >= 1 && !this.told) { this.told = true; S.say && S.say((SAY[S.lang] || SAY.en).open); S.step?.(1); }
    const tip = [P.tip[0] + (1 - come)*2.2*P.dir[0] - (since > 0 ? .004*Math.sin(this.a*2) : 0), HIGH + .002 + up*.34*P.size + (1 - come)*.55 + bob*up, P.tip[1] + (1 - come)*2.2*P.dir[1]], grow = smooth(.02, 1.05, age), light = this.gone ? 1 - smooth(0, .24, left) : 1;
    const asp = S.w/S.h, va = this.film.aspect || 16/9, fw = Math.max(1, va/asp), fh = fw*asp/va, ft = this.film.el.currentTime || 0, line = LINE, [place, shot] = shotAt(ft), look = S.tall ? place : .5; { const room = (fw - 1)/2, to = clamp((.5 - look)*fw - (S.hand.x - .5)*room*.3, -room, room); this.pan = k <= 0 || shot !== this.shot ? to : this.pan + (to - this.pan)*(1 - Math.exp(-dt*3)); this.shot = shot; }
    const base = (1 - fh)/2, pic = [(1 - fw)/2 + this.pan, base, fw, fh], horizon = base + line*fh, pitch = lerp(PITCH, (horizon - .5)*.95, smooth(.05, .85, k)), turn = sink*P.yaw, yaw = [Math.cos(turn), Math.sin(turn)];
    const near = .116*P.size*FOC/(STONE[2]*va*fh), sx = (pic[0] + STONE[0]*fw - .5)*asp, sy = pic[1] + STONE[1]*fh - .5, stone = [tip[0], tip[1] + .246*P.size, tip[2]];
    // the eye goes where the stone stays in the picture: its place on the screen and its distance are led, not the eye
    const z0 = stone[2], dist = z0*Math.pow(near/z0, sink), qx = lerp(stone[0]*FOC/z0, sx, sink), qy = lerp((stone[1] - EYE)*FOC/z0 + PITCH, sy*.95, sink), cx = qx*dist/FOC, eye = [stone[0] - (cx*yaw[0] + dist*yaw[1]), stone[1] - (qy - pitch)*dist/FOC, stone[2] - (dist*yaw[0] - cx*yaw[1])];
    const V = this.film; if ((this.landed || !this.had) && this.fresh()) { this.had = true; S.pass(this.copy, this.small, { a: V }); S.mips(this.small); }
    const sky = smooth(.06, .60, k), land = smooth(.80, 1, k), off = 5*smooth(.40, .84, k)**2;
    const U = { hand: h, eye, look: [pitch, FOC], yaw, line, off, read: S.tall ? 0 : 1, disc: [P.C[0], P.C[1], P.R*Math.max(.001, grow), HIGH*smooth(.1, 1, age)], spin: [this.a, this.w, smooth(.35, 1.25, age), .050*smooth(0, .60, k)], tip, arm: [...P.dir, P.size, come > 0 ? 1 : 0], touch: [...this.where, this.touch*(k > 0 ? 0 : 1)], glow: [(1 - .96*sky)*light, (.45 + .55*(1 - up))*come*light, sky*light, land], film: V, small: this.small, label: this.label, pic, puff: [since, .22*this.w/SPEED*P.dir[1]*.4, -.10, this.landed ? 1 : 0], thin: 1 };
    if (k >= 1) return void S.pass(this.show, null, { film: V, pic, lit: light });
    this.lens.begin(); S.set(k > 0 ? this.sink : this.main, U); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (come > 0 && k < 1) this.motes(S, this.dust, U, Math.round((S.knob ? S.knob(this, "dust") : 210)));
    this.lens.end({ sharp: k > 0 ? dist : P.tip[1] + .05, power: (S.tall ? 1.1 : 1.0)*smooth(.3, 1.4, age)*(1 - land)*lerp(1, .25, sink), taps: S.tall ? 16 : 26, wide: .012, edges: true });
  },

  // ---- sound: the hiss of the groove, the crackle, the thump of the needle, the click at the end
  sound(ctx, out) { const g = ctx.createGain(); g.gain.value = 0; g.connect(out); const n = ctx.sampleRate*2, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); let low = 0; for (let i = 0; i < n; i++) { low += ((Math.random()*2 - 1) - low)*.18; d[i] = low*.10 + (Math.random() < .00022 ? (Math.random()*2 - 1)*.9 : 0); } const s = ctx.createBufferSource(); s.buffer = b; s.loop = true; s.connect(g); s.start(); this.au = { ctx, out, g, s }; if (this.landed && !this.gone) g.gain.setTargetAtTime(.22, ctx.currentTime, .1); },
  land() { const A = this.au; if (!A || A.ctx.state !== "running") return; this.thump(70, .5, .16); A.g.gain.setTargetAtTime(.30, A.ctx.currentTime, .02); A.g.gain.setTargetAtTime(0, A.ctx.currentTime + 1.4, .5); },
  thump(f, v, s) { const A = this.au; if (!A || A.ctx.state !== "running") return; const t = A.ctx.currentTime, o = A.ctx.createOscillator(), g = A.ctx.createGain(); o.frequency.setValueAtTime(f*1.8, t); o.frequency.exponentialRampToValueAtTime(f, t + .04); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0006, t + s); o.connect(g).connect(A.out); o.start(t); o.stop(t + s + .02); },

  async leave(S) { this.on = false; this.gone = S.time || 1e-6; this.film.loud(false); if (this.au) this.au.g.gain.setTargetAtTime(0, this.au.ctx.currentTime, .05); this.thump(1100, .22, .03); const t = S.time; await new Promise((r) => { const k = () => S.time - t > 1.3 ? r() : setTimeout(k, 30); k(); }); this.film.stop(); },
  free() { const S = this.S; if (!S || !this.small) return; const gl = S.gl; if (this.au) { try { this.au.s.stop(); } catch {} this.au.g.disconnect(); this.au = null; } this.film && this.film.free(); this.small.free(); this.label.free(); this.lens.free(); for (const k of OWN) { this[k] && gl.deleteProgram(this[k].p); this[k] = null; } this.small = this.film = null; this.had = false; },
  test() { return { act: "turn", state: this.gone ? "leaves" : this.dive >= 1 ? this.loud ? "sounds" : "open" : this.landed ? "dives" : this.caught ? "runs" : this.on ? "turned" : "waits", up: +this.up.toFixed(2), progress: +this.dive.toFixed(2), speed: +this.w.toFixed(2), turned: +this.turned.toFixed(2), film: !!(this.film && this.film.el.readyState > 1) }; },
};
