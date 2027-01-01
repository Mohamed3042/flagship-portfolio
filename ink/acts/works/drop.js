// Act 9, The World. One heavy clear drop on its neck, the World upside down in it, alive. Move it, it bends; tap, and you go through it: the World melts, turns right side up and is there. Then its page opens, untouched.
// The drop is traced for real: the ray goes in at the front, through the glass, out at the back, for three colours. That the picture stands on its head, and that it turns over when the eye comes nearer than the focus, is not drawn, it happens.
import { ROOM } from "../stage.js";
import { SEA, seaHand } from "./rest.js";
import { mix, clamp, smooth, page, within, free, ears } from "./tools-c.js";
import { programs } from "./lens-a.js";

const R = .158, NECK = .0012, EYE = 5, LENS = 5, DEPTH = 1.25, END = -.32, WIDE = 1.02, HALL = 6/7;   // radius of the drop (inside the dive; before it a little more, see frame) and of the hair it hangs on; where the eye stands, how long its lens is; how far behind the drop the World lies; where the dive ends, and its lens there; shape of the picture of the hall
const DIVE = 3.0;                                                                       // seconds from the tap to the World

const GLASS = ROOM + `in vec2 uv; out vec4 o; uniform sampler2D world; uniform float aspect, time, depth, glassy, soft, ink, gone, lens, stretch, wave, lean, bright; uniform vec3 body, anchor, eye; uniform vec2 size, at0, res;
// body: middle of the bulb, radius. anchor: x of the neck far up, its radius, height. ink: up to where (in radii) the black has run out of it
float axis(float y){ float t = clamp((y - body.y)/(anchor.z - body.y), 0., 1.), s = (y - body.y)/body.z; return body.x + (anchor.x - body.x)*t*t + lean*body.z*s*exp(-s*s*.16)*.5; }
const float TAPER = .18;   // a round belly, then thin quickly: at 1.7 radii it is a hair. The lower half gets the same curve at the middle, or the World breaks there into two pictures
float girth(float y){ float s = (y - body.y)/(body.z*stretch), u = s*s, top = anchor.y*(1. - gone)*(1. + .10*max(0., s - 1.6)*max(0., s - 1.6)); float r = top + (body.z - top)*exp(-u*(.5 + TAPER*u)); r *= 1. + wave*sin(s*5.2 - time*21.)*exp(-s*s*.2)*.5; r /= sqrt(stretch); if(gone > 0.){ float e = mix(4.4, 1.62, gone), c = 1. - s*s/(e*e); r = c > 0. ? r*sqrt(c) : (e - s)*body.z; } return r; }
float map(vec3 p){ float r = length(vec2(p.x - axis(p.y), p.z)), y = p.y - body.y; if(y < 0.){ float s = y/(body.z*stretch); return (length(vec2(r, y*sqrt((1. - anchor.y*(1. - gone)/body.z)/(stretch*stretch*stretch)))) - body.z/sqrt(stretch)*(1. + wave*sin(s*5.2 - time*21.)*exp(-s*s*.2)*.5))*.78; } return (r - girth(p.y))*.78; }
vec3 nor(vec3 p){ const vec2 e = vec2(1., -1.)*.0009; return normalize(e.xyy*map(p + e.xyy) + e.yyx*map(p + e.yyx) + e.yxy*map(p + e.yxy) + e.xxx*map(p + e.xxx)); }
// what stands round the drop in the dark: a tall soft window at the left, a tall narrow one at the right, a small one overhead. In the glass they become its rims
float lamp(vec3 d){ float az = atan(d.x, -d.z), el = atan(d.y, length(d.xz)), a = smoothstep(-1.02, -1.60, az), l = a*a*smoothstep(-2.25, -1.75, az)*smoothstep(1.12, .30, abs(el - .06))*4.6;
  l += smoothstep(1.24, 1.54, az)*smoothstep(1.90, 1.66, az)*smoothstep(1.02, .42, abs(el + .08))*3.8; l *= .30 + 1.15*noise(vec2(az*26., el*1.7 + 4.))*noise(vec2(az*7., el*1.1))+ .25*step(1.5, abs(az)); l += smoothstep(1.02, 1.30, el)*.62*smoothstep(-.6, .5, d.x + .3);
  return l + (smoothstep(.036, .0, abs(az + .70))*.16 + smoothstep(.030, .0, abs(az - .86))*.42)*smoothstep(.72, .2, abs(el - .12)); }
vec2 at(vec3 p, vec3 d){ return ((p + d*(-depth - p.z)/min(d.z, -.02)).xy - at0)/size*.5 + .5; }
void main(){ vec2 q = (uv - .5)*vec2(aspect, 1.); vec3 rd = normalize(vec3(q, -lens)), p = eye; o = vec4(0.); vec2 no = vec2(-9.), ur = no, ug = no, ub = no; vec3 light = vec3(0.); float k = 0., cover = 0., up = 0., px = 1./res.y; float y0 = -9.; bool inside = map(eye) < 0., past = !inside && eye.z < -body.z*.9;
  if(past){ ur = ug = ub = at(eye, rd); k = cover = 1.; }
  else { bool got = inside, look = inside;
    if(!inside){ float t = max(0., (eye.z - body.z*1.25)/-rd.z); vec3 c = eye + rd*(eye.z/-rd.z); look = eye.z < 1.2 || abs(c.x - axis(c.y)) < girth(max(c.y, body.y))*1.06 + .02 && c.y > body.y - body.z*stretch*1.08; p = eye + rd*t;
      if(look){ // where the ray comes nearest to the middle says how much of this pixel is drop: a soft outline, and no search where there is nothing
        float h = max(c.y, body.y), tn = dot(vec3(axis(h), h, 0.) - eye, rd); cover = clamp(.5 - map(eye + rd*tn)/(px*tn/lens*1.6), 0., 1.); got = cover > 0.;
        if(got) for(int i = 0; i < 40; i++){ float m = map(p); if(m < .00012) break; t += m; if(t > tn){ p = eye + rd*tn; break; } p = eye + rd*t; } } } else cover = 1.;
    if(got){ y0 = p.y; float rim = sqrt(5.*px/max(.02, length(vec2(p.x - axis(p.y), p.z)))); vec3 n = nor(p), d = rd; float f = 0.; if(!inside){ float s = map(p); if(s > .0002) p -= n*(s*1.28 + .0004);   // beside the outline: take what the outermost glass shows
      f = fresnel(max(dot(n, -rd), 0.), .035); light += lamp(reflect(rd, n))*min(f, .16)*3.4; if(dot(n, rd) > -.02) n = normalize(n - rd*(dot(n, rd) + .02)); d = refract(rd, n, 1./glassy); }
      vec3 a = p + d*(inside ? 0. : .010); for(int i = 0; i < 24; i++){ float m = -map(a); a += d*m*1.1; if(abs(m) < .00006) break; }
      vec3 m = -nor(a), g = refract(d, m, glassy); up = clamp((a.y - body.y)/body.z, -1., 4.); k = (1. - f)*exp(-length(a - p)*.35)*smoothstep(ink + .45, ink - .1, (p.y - body.y)/body.z);
      if(dot(g, g) < .5){ vec3 b = reflect(d, m), c = b; a += b*.01; for(int i = 0; i < 10; i++){ float s = -map(a); if(s < .0006) break; a += b*max(s, .002); } c = refract(b, -nor(a), glassy); if(dot(c, c) < .5) c = b; light += lamp(c)*k*.7; if(c.z < -.05) ur = ug = ub = at(a, c); k *= .3; }
      else { float w = (glassy - 1.)*(inside ? .0006 : .0012 + .0128*smoothstep(.3, 3.5, eye.z)); vec3 r = refract(d, m, glassy - w), b = refract(d, m, glassy + w*1.2); if(dot(r, r) < .5) r = g; if(dot(b, b) < .5) b = g; vec3 c = vec3(lamp(r), lamp(g), lamp(b)); light += mix(vec3(dot(c, vec3(.33))), c, .42)*k; if(g.z < -.05){ ur = at(a, r); ug = at(a, g); ub = at(a, b); } }
      if(!inside) light = mix(vec3(.34, .37, .42)*smoothstep(-1.1, .2, sin(p.x*9. + p.y*4.)), light, smoothstep(rim*.35, rim*1.35, dot(n, -rd))); } }
  // the hair is a few points wide: too thin for glass inside it, it only shines on the side of the window
  if(!inside && y0 > -8.){ float h = smoothstep(11.*px, 2.5*px, girth(y0)*lens/eye.z)*step(body.y, y0); light = mix(light, vec3(.27, .29, .32), h); k *= 1. - h; light *= smoothstep(-.962, -.945, (y0 - body.y)/(body.z*stretch)); }   // and at the lowest point the whole neck gathers to one white dot: out
  // the World. Beyond its edge its hall is dark
  vec2 dx = dFdx(ug), dy = dFdy(ug); dx *= soft; dy *= soft; float big = max(dot(dx, dx), dot(dy, dy)); if(big > .01){ dx *= sqrt(.01/big); dy *= sqrt(.01/big); }
  vec2 e = abs(ug - .5)*2.; vec3 c = vec3(textureGrad(world, ur, dx, dy).r, textureGrad(world, ug, dx, dy).g, textureGrad(world, ub, dx, dy).b); c *= smoothstep(1.02, past ? .99 : .80, e.x)*smoothstep(1.02, past ? .99 : .80, e.y);
  o = vec4((c*k*bright*(past || inside ? 1. : smoothstep(.95, .35, (y0 - body.y)/body.z)) + light*smoothstep(-.02, .5, eye.z))*cover, cover); }`;

// the black water under it, and the drop above it. While the act begins this is exactly the resting sea
const WATER = ROOM + SEA + `in vec2 uv; out vec4 o; uniform sampler2D glass; uniform vec4 cam; uniform vec3 splash, body; uniform float calm, zoom, show, mirror, low, dim, sink;   // cam: height of the eye, pitch, lens, how far the drop stands. splash: x, age, strength
// two kinds of rings: the still ones that always go out from under the drop, and the one great one when it falls
vec2 rings(vec2 p){ vec2 c = p - vec2(body.z, cam.w); float r = length(c), a = splash.y, h = calm*(1. - splash.z*.6)*.0016*sin(r*17. - time*1.3)*exp(-r*.55)*smoothstep(.05, .5, r), crest = 0.; if(splash.z > 0.){ float f = .10 + a*2.1 + a*a*1.4, w = .045 + a*.10, x = (r - f)/w; crest = exp(-x*x)*splash.z*smoothstep(1.45, .55, a); h += crest*w*.34 - exp(-r*r*60./(1. + a*9.))*.05*sin(a*19.)*exp(-a*3.4) + sin((r - f)*36.)*exp(-max(0., f - r)*3.)*step(r, f)*.006*exp(-a*2.2); } return vec2(h, crest); }
void main(){ vec2 q = (uv - .5)*vec2(aspect, 1.), z = body.xy + (q - body.xy)/zoom; vec3 d = normalize(vec3(z.x, z.y*mix(.95, 1., calm) - cam.y, cam.z)), col = vec3(0.);
  if(d.y < -.0015){ float t = -cam.x/d.y, e = .006 + t*.0012; vec2 p = d.xz*t; vec3 n = calm > .995 ? vec3(0., 1., 0.) : normalize(mix(seaN(p, t), vec3(0., 1., 0.), calm)); vec2 h = rings(p); n = normalize(n + vec3(h.x - rings(p + vec2(e, 0.)).x, 0., h.x - rings(p + vec2(0., e)).x)/e);
    vec3 r = reflect(d, n); col = wet(n, -d, .015 + t*.010)*exp(-t*.045)*(1. - calm);
    // the calm water sees only a low far light behind the drop: enough to show that it is water, and its rings
    float s = (r.y - .235)/.055, far = exp(-s*s)*.42 + exp(-abs(r.y - .30)*9.)*.05; col += calm*far*vec3(.93, .96, 1.)*exp(-r.x*r.x*7.)*fresnel(max(dot(n, -d), 0.), .045)*1.25*exp(-abs(p.y - cam.w)*.10);
    col += h.y*vec3(1., .99, .97)*(.55 + 2.2*smoothstep(.0, .35, abs(n.z) + abs(n.x)*.7))*mix(1., .8, calm);
    if(mirror > 0. && r.z > .01){ float s = cam.w - p.y; if(s > -.3){ vec2 m = vec2(p.x + r.x/r.z*max(s, 0.), max(s, 0.)*r.y/r.z + low); vec3 a = vec3(0.); float j = hash12(gl_FragCoord.xy) - .5; for(int i = 0; i < 9; i++){ float f = (float(i) + j - 4.)/4.; vec2 u = m + vec2(f*.0030, f*(.008 + .034*max(s, 0.))); u = body.xy + (u - body.xy)*zoom; a += textureLod(glass, u/vec2(aspect, 1.) + .5, 1.6 + min(2., max(s, 0.)*1.2)).rgb*(1. - .5*abs(f)); } col += a/6.8*mirror*.62*smoothstep(-.02, .10, s)*exp(-max(s, 0.)*.10); } } }
  vec4 g = texture(glass, uv); if(splash.y > 0. || sink > 0.){ float x = (q.x - body.x)/.17; g *= smoothstep(-.003, .003, q.y - low + .016*sqrt(max(0., 1. - x*x))); } o = vec4(mix(col*dim, vec3(0.), g.a*show) + g.rgb*show, 1.); }`;

// the eye on its way through the glass: it lingers where the letters bend round the edge, that is the moment of being in
const WAY = [[.48, .25, -2], [.55, .150, -.75], [.66, .098, -.42], [.76, .040, -1], [.86, -.205, -1.75]];
const through = (u) => { let i = 0; while (i < 3 && u > WAY[i + 1][0]) i++; const [a, p, m] = WAY[i], [b, q, n] = WAY[i + 1], h = b - a, t = (u - a)/h, s = t*t*(3 - 2*t); return p + (q - p)*s + h*(m*t*(1 - t)*(1 - t) - n*t*t*(1 - t)); };

export default {
  id: "drop", get href() { return page("/world"); },
  work: "the-world", gesture: { en: "fall through the drop", ar: "اسقط داخل القطرة" },
  words: { en: ["The World", "My work hangs in a dark hall."], ar: ["العالم", "أعمالي معلّقة في قاعة مظلمة."] },
  steps: { en: ["Move the drop. Look inside.", "Tap it, and you fall in."], ar: ["حرّك القطرة وانظر داخلها.", "المسها فتسقط إلى الداخل."] },
  open: { en: "Walk in · 3:25", ar: "ادخل · 3:25" },
  knobs: { swing: { en: "How much it swings", ar: "تأرجح القطرة", min: .5, max: 1.7, step: .1, is: 1 }, fall: { en: "Seconds of the fall", ar: "ثواني السقوط", min: 2, max: 5, step: .2, is: 3 } },
  demo: [[1.8, .50, .45, "move"], [2.8, .62, .42, "move"], [3.8, .40, .46, "move"], [4.8, .52, .42, "move"], [5.6, .52, .42, "down"], [5.7, .52, .42, "up"], [8.6, .52, .42, "move"]], still: 4.6,
  async load(S) { const r = this.R = {}, one = S.target(4, 4, { mips: true }), hall = S.picture("pictures/the-hall.webp"); hall.catch(() => {}); this.move = seaHand(); Object.assign(r, await programs(S, { glassP: [GLASS, undefined, (p) => S.pass(p, one, {})], water: [WATER, undefined, (p) => S.pass(p, null, {})] }, "drop")); one.free(); r.hall = await hall; this.size(S); this.reset(); },
  // one still view of its hall, the same for every window: a room that moves cannot be told from a smear in so small a drop
  size(S) { const r = this.R; for (const k of ["glass", "fast"]) r[k] && r[k].free(); r.glass = S.target(S.w, S.h, { mips: true }); r.fast = S.target(S.w*.86, S.h*.86, { mips: true }); },
  reset() { Object.assign(this, { t: 0, x: 0, y: .04, vx: 0, vy: 0, ax: 0, avx: 0, st: 1, vst: 0, lean: 0, vl: 0, wave: 0, dive: 0, diving: false, went: false, fall: 0, fy: 0, end: 0, splash: null, blink: null, idle: 0, known: false, met: 0, seen: false, from: null, tx: 0, ty: 0 }); },
  enter() { this.ears?.still(); this.reset(); },
  hand(S, e) {
    const a = S.w/S.h, touch = e.event && e.event.pointerType === "touch", q = [(e.x - .5)*a, .5 - e.y]; if (e.type === "wheel") return false; this.idle = 0; if (this.diving) return true;
    if (e.type === "key") { const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!k) return false; this.known = true; this.tx = clamp(this.tx + k[0]*.12*Math.min(a, 1), -a*.3, a*.3); this.ty = clamp(this.ty + k[1]*.05, -.07, .07); return true; }
    if (e.type === "down") { this.from = [e.x, e.y, S.time, this.tx, this.ty]; this.way = 0; this.vst += 2.2; this.wave = Math.min(.05, this.wave + .022); return true; }
    if (e.type === "move") { if (!this.known) this.met = S.time; this.known = true; if (this.from) this.way += Math.hypot(e.dx*a, e.dy); if (touch) { if (this.from) { this.tx = clamp(this.from[3] + (e.x - this.from[0])*a*1.15, -a*.40, a*.40); this.ty = clamp(this.from[4] - (e.y - this.from[1])*.55, -.10, .10); } } else { this.tx = clamp(q[0]*.62, -a*.32, a*.32); this.ty = clamp(q[1]*.20, -.08, .09); } }
    if (e.type === "up") { const quick = this.from && S.time - this.from[2] < .5 && this.way < .035*Math.min(1, a*1.2); this.from = null; if ((quick || e.key) && this.t > .9 && !this.end) { this.diving = true; this.vst += 1.5; } if (touch) { this.tx *= .35; this.ty = 0; } return true; }
  },
  // first the whole picture moves the drop. Once that has been seen it wants a tap, and every flick leads on
  takes() { return !this.seen && !this.diving && !this.end; },

  // the fingertip on the picture (ghost.js)
  hintAt(S, step) { if (this.diving || this.end || this.t < 1.5) return null; return step ? { do: "tap", at: [[.5 + this.x/(S.w/S.h), .5 - this.y]] } : { do: "stroke", s: 1.7, move: true, at: [[.5, .46], [.66, .43], [.36, .47], [.54, .44]] }; },

  frame(S, time, dt) {
    const r = this.R, a = S.w/S.h, tall = S.tall; dt = Math.min(dt, .04); this.t += dt; this.idle += dt; const calm = smooth(.1, 1.7, this.t)*(1 - smooth(.42, 1, this.end)), low = tall ? -.255 : -.205;
    // weight: the bulb hangs on a spring and is late, the neck follows it, everything rings on once and is quiet
    if (this.idle > 4 && !this.diving && !this.end) { const u = (this.idle - 4)%6; if (u < dt) { this.vst += 1.1; this.wave = .018; } if (!this.known && !S.tip) this.tx = Math.sin((this.idle - 4)*.55)*.10*Math.min(1, a); }
    if (S.tip && !this.seen && !this.diving && !this.end) { const g = S.tip.hand; this.tx = g ? clamp((g[0] - .5)*a*.62, -a*.32, a*.32) : 0; this.ty = g ? (.5 - g[1])*.20 : 0; }   // under the fingertip that shows it, it goes along
    this.listen(this.dive); if (this.met && S.time - this.met > 2.5) { this.met = 0; this.seen = true; S.step?.(1); } const swing = (S.knob ? S.knob(this, "swing") : 1), steps = 4, h = dt/steps, home = (tall ? .075 : .065) + .006*Math.sin(time*.9); for (let i = 0; i < steps; i++) { const fx = (mix(this.tx, this.ax, .75) - this.x)*46 - this.vx*4.2/swing, fy = (home + this.ty - this.y)*60 - this.vy*5; this.vx += fx*h; this.vy += fy*h; this.x += this.vx*h; if (!this.fall) this.y += this.vy*h; this.avx += ((this.tx - this.ax)*90 - this.avx*15)*h; this.ax += this.avx*h; const goal = 1.03 + clamp(-this.vy*.35, -.12, .16); this.vst += ((goal - this.st)*170 - this.vst*5.5)*h; this.st += this.vst*h*.55; this.vl += (((this.ax - this.x)*1.3 - this.lean)*120 - this.vl*7)*h; this.lean += this.vl*h; }
    this.st = clamp(this.st, .8, 1.4); this.wave = Math.max(this.wave*Math.exp(-dt*3.2), Math.min(.02, Math.abs(this.vx)*.012));
    // the way in: it sinks down on its neck, still ink, and goes clear from below. The way out: the neck thins, it falls, and the ring is white
    const come = smooth(.35, 1.75, this.t), y0 = this.y + (1 - come)*(1 - come)*.62; let pull = 0;
    if (this.end && this.blink !== null) { this.blink += dt/.36; S.fade = Math.abs(1 - Math.min(2, this.blink)); if (this.blink >= 1 && this.dive) { this.dive = 0; this.fall = 1; this.fy = -9; } if (this.blink >= 2) { S.fade = 1; this.end = 1; } else this.end = Math.max(this.end, this.blink >= 1 ? .999 : .001); }   // called away while inside: a breath of black, then the sea
    else if (this.end) { this.end = Math.min(1, this.end + dt/1.75); const s = this.end*1.75; pull = smooth(0, .34, s); if (s > .28) this.fall += dt; if (this.fall) { this.fy = -2.6*this.fall*this.fall; if (!this.splash && this.y + this.fy < low + R*.55) this.splash = { x: this.x, age: 0, k: 1 }; } }
    if (this.splash) this.splash.age += dt; const z = this.splash || { x: 0, age: 0, k: 0 };
    // the dive: nearer, through the front, through the glass, out at the back; the lens gets shorter on the way, so the drop grows evenly
    this.dive = this.diving ? Math.min(1, this.dive + dt/(S.knob ? S.knob(this, "fall") : DIVE)) : this.end && this.blink !== null ? this.dive : Math.max(0, this.dive - dt/1.2); const u = this.dive, E = u < .48 ? EYE*Math.pow(.05, Math.pow(u/.48, 1.4)) : u < .86 ? through(u) : mix(-.205, END, 1 - Math.pow(1 - (u - .86)/.14, 2)), F = mix(LENS, WIDE, smooth(0, .54, u));
    if (u >= 1) { if (!this.went) { this.went = true; S.step?.(2); S.go(this.href); this.back = 1.8; } else if ((this.back -= dt) < 0) this.diving = this.went = false; }
    const rad = mix(tall ? .176 : .168, R, smooth(0, .42, u)), va = HALL, half = .5*Math.max(1, a/va)/WIDE, fills = (DEPTH + Math.min(E, .16))*mix(1.02, 1.12, smooth(.52, 1, u)), grow = mix(.78/half, fills, smooth(.26, .54, u)), size = [half*va*grow, half*grow], cx = this.x, cy = y0 + this.fy, near = smooth(0, .5, u), ex = this.x*near, ey = this.y*near, peek = 1 - smooth(.2, .7, u);
    const zoom = E > .2 ? F/E : 30, bodyQ = E > .2 ? [(cx - ex)*zoom, (cy - ey)*zoom] : [0, 0], gone = !!this.fall && cy < low - R*1.05, glass = u > .25 && E > -R ? r.fast : r.glass;
    const draw = () => S.pass(r.glassP, glass, { world: r.hall, res: [glass.w, glass.h], depth: DEPTH, soft: 1 + 3*smooth(.40, .52, u)*(1 - smooth(.56, .72, u)), glassy: mix(1.45, 1.002, smooth(.095, -.19, E)), ink: mix(-1.3, 5, smooth(1.0, 2.5, this.t)), gone: this.fall ? 1 - Math.exp(-this.fall*11) : 0, body: [cx, cy, rad*(1 - .08*pull)], anchor: [mix(this.ax, this.x, .15), NECK*(1 - .86*pull), cy + .62], eye: [ex, ey, E], lean: this.lean, size, at0: [cx - this.x*.55*peek - this.lean*.5*peek, mix(cy, ey, near) + this.ty*.5*peek], lens: F, stretch: this.st + pull*.10, wave: this.wave, bright: mix(1.7, 1.1, smooth(.4, .9, u)) });
    S.onto(glass); S.gl.clearColor(0, 0, 0, 0); S.gl.clear(S.gl.COLOR_BUFFER_BIT); if (!gone) { if (u > 0) draw(); else within(S, Math.min(cx, this.ax) - rad*1.5, cy - rad*1.5, Math.max(cx, this.ax) + rad*1.5, .5, draw); }
    const still = gone ? 0 : smooth(1.1, 1.9, this.t)*(1 - smooth(0, .3, u)); if (still > 0) S.mips(glass); const eyeY = mix(.85, .50, calm); S.pass(r.water, null, { hand: this.move(S, this.t > .4 && !(this.end > .4)), glass, cam: [eyeY, mix(.30, low + .50, calm), mix(1.15, LENS, calm), LENS], splash: [z.x, z.age, z.k], body: [...bodyQ, this.splash ? z.x : cx], calm, low, sink: this.fall ? 1 : 0, dim: 1 - smooth(.05, .45, u), zoom: Math.max(1, zoom), show: gone ? 0 : 1, mirror: still });
  },
  // sound: the glass sings very low when it swings, the fall through it is air and depth, and it lands as a drop lands
  sound(ctx, out) { const E = this.ears = ears(ctx, out); E.g1 = E.tone(196); E.g2 = E.tone(294.6); E.sub = E.tone(49); E.air = E.line("bandpass", 300, .7); this.rang = false; },
  listen(u) { const E = this.ears; if (!E) return; const v = Math.min(1, Math.hypot(this.vx, this.vst*.3)*1.6), dive = this.diving ? Math.sin(Math.PI*clamp(u*1.15)) : 0; E.to(E.g1, v*.030 + dive*.03, .08); E.to(E.g2, v*v*.022 + dive*.02, .08); E.to(E.sub, dive*.16, .1); E.to(E.air, dive*dive*.20, .06); E.air.k.frequency.setTargetAtTime(220 + 1700*dive*(u < .55 ? 1 : .35), E.ctx.currentTime, .09); if (this.splash && !this.rang) { this.rang = true; E.plip(430, 1250, .085, .26); E.plip(760, 1900, .05, .10, .13); E.plip(620, 1500, .05, .05, .22); } if (!this.splash) this.rang = false; },
  leave() { if (!this.end) { this.end = .001; this.blink = this.dive > .2 ? 0 : null; this.diving = false; } return new Promise((r) => { const go = () => { if (this.end >= 1) r(); else setTimeout(go, 16); }; go(); }); },
  free(S) { this.ears && this.ears.hush(); this.ears = null; free(S, this.R); },
  test() { return { x: +this.x.toFixed(3), dive: +this.dive.toFixed(2), went: this.went, stretch: +this.st.toFixed(3), progress: this.dive }; },
};
