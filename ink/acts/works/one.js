// MK Cloud, one sign-in for all the apps. Nine heavy drops lie on the ink, dark glass with a small golden light in each. Press, and they run to the hand, reach for each other, become one another; every time a line of light appears under a door far back.
// All in one: the nine lights lay themselves out as a key. Turn it: nine doors open, their light runs over the ink. Leaving: the doors fall shut, the drop sinks into the sea.
// Made of: one picture-wide march over nine soft bodies (js moves them: pull, neck, flow of volume, two swinging shapes each), a half-size picture of the same from below the ink as its mirror, doors and rings by arithmetic.
import { ROOM } from "../stage.js";
import { SEA, seaHand } from "./rest.js";
import { createLens, programs } from "./lens-a.js";
import { spring } from "./solid-a.js";
import { mix, clamp, smooth, ears, onPic, on } from "./tools-c.js";

const N = 9;
const SET = {
  wide: { drops: [[-.95, 2.25, .20], [.12, 2.0, .17], [1.02, 2.28, .16], [-.36, 2.78, .18], [.58, 2.95, .15], [-1.52, 3.15, .20], [1.66, 3.3, .17], [.08, 3.75, .16], [-.78, 3.95, .19]], start: [0, 1.05, 0, .36], near: [0, .47, .98, .11], open: [0, .56, .70, .125], at: [0, 2.55],
    doors: [[-2.75, 5.2], [2.75, 5.2], [-2.65, 6.6], [2.65, 6.6], [-2.45, 8.4], [2.45, 8.4], [-2.05, 10.8], [2.05, 10.8], [0, 13]], door: [.36, 1.75], lim: .78 },
  tall: { drops: [[-.20, 2.62, .165], [.30, 2.86, .145], [-.03, 3.24, .16], [-.46, 3.42, .135], [.45, 3.62, .15], [.10, 4.05, .145], [-.40, 4.3, .165], [.55, 4.65, .155], [-.02, 5.05, .17]], start: [0, 1.35, 0, .42], near: [0, .60, 1.12, .20], open: [0, .66, .86, .215], at: [0, 3.2],
    doors: [[-.98, 5.0], [.98, 5.0], [-1.06, 6.4], [1.06, 6.4], [-1.10, 8.4], [1.10, 8.4], [-1.0, 11.2], [1.0, 11.2], [0, 14]], door: [.25, 1.75], lim: .80 },
};
// the key in the drop, in parts of its radius: six sides of the bow, the shaft, two teeth
const KEY = (() => { const c = -.37, r = .205, s = []; for (let i = 0; i < 6; i++) { const a = (i + .5)*Math.PI/3, b = (i + 1.5)*Math.PI/3; s.push([c + Math.cos(a)*r, Math.sin(a)*r, c + Math.cos(b)*r, Math.sin(b)*r]); } s.push([c + r*.87, 0, .58, 0], [.40, 0, .40, -.17], [.555, 0, .555, -.20]); return s; })();
const SAY = { en: "One sign-in for all of them.", ar: "تسجيل دخول واحد لها كلها." };

const FS = ROOM + SEA + `
in vec2 uv; out vec4 col; uniform vec3 eye; uniform vec2 cam, door; uniform int n; uniform vec4 B[9], M[9], P0[9], P1[9], D[9], W[4]; uniform float G[9]; uniform float flip, still_, wide_, light, glow; uniform sampler2D mirror;
uniform vec4 bow; const vec3 HOT = vec3(1., .83, .60), AMB = vec3(1., .60, .29), SIG = vec3(3.4, 4.9, 7.6);
vec3 inv(vec4 m, vec3 q){ return vec3(m.x*q.x + m.y*q.z, m.w*q.y, m.y*q.x + m.z*q.z); }
vec4 drop(vec3 p, int i){ vec4 m = M[i]; vec3 u = inv(m, p - B[i].xyz); float l = length(u) + 1e-4; vec3 g = inv(m, u)/l; float s = length(g); return vec4((l - B[i].w)/s, g/s); }
vec4 join(vec4 a, vec4 b, float k){ float h = max(k - abs(a.x - b.x), 0.)/k, m = h*h*k*.25, s = .5*h; return a.x < b.x ? vec4(a.x - m, mix(a.yzw, b.yzw, s)) : vec4(b.x - m, mix(b.yzw, a.yzw, s)); }
int near = 0; vec4 body(vec3 p){ vec4 a = vec4(9., 0., 1., 0.); for(int i = 0; i < n; i++) if((near & (1 << i)) != 0) a = join(a, drop(p, i), min(.15, B[i].w*.95 + .004)); return a; }
vec4 whole(vec3 p){ return join(body(p), vec4(p.y, 0., 1., 0.), .055); }
// the doors far back: a line of light around the leaf, then the leaf swings away and the room behind it shines
vec3 doors(vec3 o, vec3 d, float soft){ vec3 s = vec3(0.); if(d.z < .03) return s;
  for(int i = 0; i < 9; i++){ vec4 q = D[i]; if(q.w < .002) continue; float t = (q.y - o.z)/d.z; if(t < .1) continue; vec3 p = o + d*t; if(p.y < 0.) continue; float e = .006 + soft*t*.55, x = (p.x - q.x)*(q.x > 0. ? 1. : -1.), a = 2.*door.x*.60*q.z;
    vec2 c = abs(vec2(x, p.y - door.y*.5)) - vec2(door.x, door.y*.5); float r = length(max(c, 0.)) + min(max(c.x, c.y), 0.), in_ = smoothstep(e, -e, c.x)*smoothstep(e, -e, c.y);
    float y0 = x + door.x, gap = smoothstep(-e, e, a - y0)*in_, up = p.y/door.y, leaf = in_*(1. - gap), sill = smoothstep(.018 + e, 0., p.y)*smoothstep(e, -e, c.x)*exp(-clamp(y0, 0., 9.)*3.2), lock = smoothstep(.007 + e, 0., abs(y0))*in_;
    vec3 k = mix(HOT, AMB, clamp(.15 + 1.1*up, 0., 1.))*(.10 + 1.7*exp(-up*2.6))*gap*(.62 + .38*smoothstep(0., .5, y0/max(a, .02))) + HOT*sill*q.w*(1. - q.z)*1.1 + AMB*lock*q.w*.35*(1. - .6*up) + AMB*leaf*(.05 + .30*exp(-max(y0 - a, 0.)*22.))*q.z*exp(-up*1.8) + AMB*(.075*exp(-max(r, 0.)*4.2)*(1. - in_))*q.z*exp(-p.y*.9);
    s += k*exp(-q.y*.055); } return s*light; }
// the lights inside, seen along a way through dark glass: a hot thread and the glow it leaves in the glass
vec3 shine(vec3 o, vec3 d, float L){ vec3 s = vec3(0.); for(int i = 0; i < 9; i++){ vec4 A = P0[i], Z = P1[i]; vec3 w = o - A.xyz, v = Z.xyz - A.xyz; float c = dot(v, v), b = dot(d, v), e = dot(v, w), f = dot(d, w), k0 = c > 1e-6 ? (e - f*b)/max(c - b*b, 1e-6) : 0., k = clamp(k0, 0., 1.), t = max(k*b - f, 0.); vec3 g = w + d*t - v*k; if(i < 6 && bow.w > .001){ vec3 j = (A.xyz + v*.5 - bow.xyz)*.155*bow.w*4.*k*(1. - k); g -= j; g -= d*dot(g, d); } float q = dot(g, g), I = A.w*(1. - smoothstep(L + .02, L + .14, t)), half_ = i < 6 ? mix(1., clamp(k0*6. + .5, 0., 1.)*clamp((1. - k0)*6. + .5, 0., 1.), bow.w) : 1.;
    s += I*exp(-SIG*t)*(HOT*13.*half_*exp(-q/(Z.w*Z.w)) + AMB*(glow/(q + .0016))); } return s*light; }
vec3 heart(vec3 p, vec3 d, vec3 nn){ vec3 v = refract(d, nn, .70); int k = 0; float best = 9.; for(int i = 0; i < n; i++){ if((near & (1 << i)) == 0) continue; float e = drop(p, i).x; if(e < best){ best = e; k = i; } } vec4 m = M[k]; vec3 u = inv(m, p - B[k].xyz), w = inv(m, v); float A = dot(w, w), b = dot(u, w), C = dot(u, u) - B[k].w*B[k].w, L = max((-b + sqrt(max(b*b - A*C, 0.)))/A, .03);
  vec3 c = shine(p, v, L), x = p + v*L, g = normalize(inv(m, inv(m, x - B[k].xyz))); float turn = mix(.05, .80, 1. - smoothstep(.62, .80, dot(v, g))); return c + shine(x, reflect(v, -g), B[k].w*1.8)*exp(-SIG*L)*turn; }
vec3 others(vec3 p, vec3 r){ vec3 s = vec3(0.); for(int i = 0; i < n; i++){ vec3 c = B[i].xyz - p; float R = B[i].w, q = dot(c, c), b = dot(c, r), h = R*R - q + b*b; if(b < 0. || h < 0. || q < R*R*1.5) continue; float z = h/(R*R); s = AMB*G[i]*(.03 + .8*z*z*z); } return s*light; }
void main(){
  vec2 q = (uv - .5)*vec2(aspect, 1.); vec3 d = normalize(vec3(q.x, q.y*.95 - cam.x, cam.y)), o = eye; float tf = d.y < -.004 ? -eye.y/d.y : 60.; bool low = flip > .5; if(low){ if(tf > 50.){ col = vec4(0.); return; } o.y = -o.y; d.y = -d.y; }
  float a = 60., z = 0.; for(int i = 0; i < n; i++){ vec3 c = B[i].xyz - o; float b = dot(c, d), R = B[i].w*1.32 + .06, h = R*R - dot(c, c) + b*b; if(h > 0.){ near |= 1 << i; h = sqrt(h); a = min(a, b - h); z = max(z, b + h); } } if(low) a = max(a, tf); else { a = max(a, .05); z = min(z, tf); }
  bool hit = false; float t = a; vec4 m = vec4(0., 0., 1., 0.); if(a < z) for(int i = 0; i < 46; i++){ vec3 p = o + d*t; m = low ? body(p) : whole(p); if(m.x < .0008*t){ hit = true; break; } t += m.x*.94; if(t > z) break; }
  if(low){ if(!hit){ col = vec4(0.); return; } vec3 p = o + d*t, r = reflect(d, m.yzw); float f = min(fresnel(max(dot(m.yzw, -d), 0.), .035), .30), up = smoothstep(-.02, .12, r.y); r.y = abs(r.y); col = vec4((room(r, .10)*up + others(p, r) + doors(p, r, .01))*f + heart(p, d, m.yzw)*(1. - f), 1.); return; }
  if(!hit) t = tf; vec3 p = o + d*t, c = vec3(0.); float w = hit ? smoothstep(.006, .050, p.y) : 0.;
  if(!hit) c += doors(o, d, .0012);
  if(hit || tf < 50.){ vec3 s = vec3(0., 1., 0.); if(w < 1.){ s = seaN(p.xz, t); s.xz *= still_; for(int i = 0; i < 4; i++){ vec4 k = W[i]; if(k.w < .001) continue; vec2 e = p.xz - k.xy; float l = length(e) + .001, x = l - k.z*.95; s.xz += e/l*k.w*exp(-x*x*42.)*cos(x*30.)*exp(-k.z*1.5)/(1. + l); } s = normalize(s); }
    vec3 nn = hit ? normalize(mix(s, m.yzw, smoothstep(0., .022, p.y))) : s, r = reflect(d, nn); float f = fresnel(max(dot(nn, -d), 0.), .045), soft = mix(.015 + t*.010, .012, w), back = r.y < 0. ? .12 : 1.; r.y = abs(r.y) + 1e-4;
    c += room(r, soft)*f*mix(wide_*exp(-t*.045), 1.15*back, w) + doors(p, r, mix(.012 + .003*t, .004, w))*mix(.24 + .76*f, f*back, w);
    if(w < 1.){ vec2 at = uv + vec2(nn.x*.10, -nn.z*.20)*2./(1. + t); c += textureLod(mirror, clamp(at, vec2(.002), vec2(.998)), 1.2).rgb*(.17 + .83*f)*(1. - w); }
    if(w > 0.) c += (others(p, r)*(.06 + .94*f) + heart(p, d, m.yzw)*(1. - f))*w; }
  col = vec4(c, min(t, 14.)); }`;

export default {
  id: "one", work: "mk-cloud", gesture: { en: "bring them together", ar: "اجمعها معًا" }, get href() { return document.documentElement.lang === "ar" ? "https://mkcloudapp.com/ar/" : "https://mkcloudapp.com"; },
  words: { en: ["MK Cloud", "The account behind all the apps."], ar: ["MK Cloud", "الحساب الذي يجمع التطبيقات."] },
  steps: { en: ["Hold to gather the drops.", "Turn the key."], ar: ["اضغط مطوّلًا لتجتمع القطرات.", "أدر المفتاح."] },
  open: { en: "Open MK Cloud", ar: "افتح MK Cloud" },
  knobs: { pull: { en: "How strong the pull is", ar: "قوة الجذب", min: .5, max: 2, step: .1, is: 1 }, light: { en: "How bright the light inside is", ar: "سطوع الضوء في الداخل", min: .4, max: 1.8, step: .1, is: 1 }, thick: { en: "How thick the liquid is", ar: "كثافة السائل", min: .4, max: 2.4, step: .1, is: 1 } },
  demo: [[1.0, .52, .56, "down"], [2.2, .50, .58, "move"], [5.0, .50, .56, "up"], [7.2, .42, .50, "down"], [7.8, .56, .50, "move"], [7.9, .57, .50, "up"], [12.0, .60, .60, "move"]], still: 10.4,

  async load(S) {
    this.free(S); const R = this.R = {}; this.S = S; this.lens = createLens(S, 0); this.move = seaHand(); this.tall = S.tall; this.mirror(S);
    const all = await programs(S, { main: [FS, undefined, [(p) => S.pass(p, R.low, { n: 1, flip: 1 }), (p) => { this.lens.begin(true); S.set(p, { n: 1 }); S.gl.drawArrays(S.gl.TRIANGLES, 0, 3); }]], ...this.lens.list() }, "one"); this.lens.take(all); R.main = all.main; this.enter(S);
  },
  mirror(S) { this.R.low && this.R.low.free(); this.R.low = S.target(S.w/2, S.h/2, { mips: true }); },
  enter(S) { this.E?.still();
    const P = this.P = SET[(S || this.S).tall ? "tall" : "wide"]; Object.assign(this, { t: 0, hold: 0, pull: 0, core: null, auto: 0, together: 0, turn: { x: 0, v: 0 }, want: 0, drag: null, opened: 0, gone: 0, idle: 0, joined: 0, rings: [], ringT: 0, sway: { x: 0, v: 0 }, rise: { x: 0, v: 0 }, flash: 0, near: { x: 0, v: 0 }, far: { x: 0, v: 0 }, at: [...P.at] });
    this.B = P.drops.map(([x, z, r], i) => ({ i, x, z, vx: 0, vz: 0, m: r*r*r, m0: r*r*r, a: 0, b: 0, va: 0, vb: 0, h: 0, vh: 0, up: 0, vu: 0, into: null, luck: (i*.618 + .31) % 1, born: .06 + .075*((i*4) % N) }));
    this.L = this.B.map((b, i) => ({ own: b, x: b.x, y: 0, z: b.z, vx: 0, vy: 0, vz: 0, on: 0, ph: i*2.399 }));
    this.D = P.doors.map(() => ({ line: 0, open: 0, v: 0, go: 9 }));
  },

  // ---- the hand
  hand(S, e) {
    if (this.gone) return; const key = !!e.key; this.idle = 0; if (e.type === "wheel") return false;
    if (e.type === "down") {
      if (this.opened) { if (this.opened > .8 && S.go && key) S.go(this.href); this.tapped = [e.x, e.y]; this.knock(.7); return; }
      if (this.together) { if (key) { this.want = 1; return; } this.drag = { x: e.x, y: e.y, way: 0, from: this.want }; this.knock(.35); return; }
      if (key) { this.auto = 1; return; } this.hold = 1; this.pull = 1; const at = this.spot(e.x, e.y); this.at = at; let d = 9; this.core = null; for (const b of this.B) if (b.m && !b.into) { const l = Math.hypot(b.x - at[0], b.z - at[1]); if (l < d) { d = l; this.core = b; } } this.ring(at[0], at[1], .10); this.hum = 1; }
    else if (e.type === "move" && this.drag && S.hand.down) { const D = this.drag; D.way = Math.max(D.way, Math.hypot((e.x - D.x)*Math.max(1.1, S.w/S.h), e.y - D.y)); if (this.together > .7) this.want = clamp(D.from + D.way/.26); }
    else if (e.type === "up") { if (this.opened) { const p = this.tapped; this.tapped = null; if (p && Math.hypot(e.x - p[0], e.y - p[1]) < .05 && this.opened > .8 && S.go && !key) S.go(this.href); return; } /* a tap leads out of this page, a stroke across the picture does not */ if (this.drag) { this.want = this.want > .35 || this.drag.way < .03 ? 1 : 0; this.drag = null; } this.hold = 0; }
  },
  // the place on the ink under a point of the picture
  spot(x, y) { const S = this.S, P = this.P, C = this.cam || P.start, a = S.w/S.h, dy = (.5 - y)*.95 - C[3], t = dy < -.03 ? (.12 - C[1])/dy : 9, z = clamp(C[2] + 1.15*t, 1.95, P.drops[8][1] + .3), k = P.lim*z*a*.5/1.15; return [clamp((x - .5)*a*t + C[0], -k, k), z]; },
  ring(x, z, v) { this.rings.push([x, z, 0, v]); if (this.rings.length > 4) this.rings.shift(); },
  knock(v) { const b = this.B.find((q) => q.m && !q.into); if (b) { b.vh -= v*2.2; b.va += v*1.2; this.ring(b.x, b.z, .10*v); this.tone(110, .10*v, .5); } },

  // ---- the drops: pulled, reaching, flowing into one another
  live(dt, H, knob) {
    const P = this.P, t = this.t, thick = knob("thick", 1), pull = this.pull*knob("pull", 1), one = this.together; let n = 0, last = null;
    for (const b of this.B) { if (!b.m) continue; n++; last = b; const r = Math.cbrt(b.m); let ax = 0, az = 0, c = 2.4;
      if (t > b.born && !this.gone) { b.vu += ((1 - b.up)*150 - b.vu*13)*dt; } else if (this.gone) b.vu += ((-.9 - b.up)*26 - b.vu*7)*dt; b.up += b.vu*dt;
      if (b.into) { while (b.into.into) b.into = b.into.into; const g = b.into, dx = g.x - b.x, dz = g.z - b.z, l = Math.hypot(dx, dz), R = Math.cbrt(g.m); ax = dx*30 + (g.vx - b.vx)*7; az = dz*30 + (g.vz - b.vz)*7; c = 0;
        const dm = Math.min(b.m, b.mj*dt/.62*(l < R ? 1.2 : .30)/Math.sqrt(thick)); g.vx += (b.vx - g.vx)*dm/(g.m + dm); g.vz += (b.vz - g.vz)*dm/(g.m + dm); g.m += dm; b.m -= dm; if (b.m < b.mj*.05) { g.m += b.m; b.m = 0; continue; } }
      else if (one) { ax = (P.at[0] - b.x)*9; az = (P.at[1] - b.z)*9; c = 4.6; }
      else if (pull > .01) { const dx = this.at[0] - b.x, dz = this.at[1] - b.z, l = Math.hypot(dx, dz) + .001; if (b === this.core && this.hold) { const f = Math.min(1, 9/(l*46 + .01)); ax = dx*46*f; az = dz*46*f; c = 9; } else { const f = pull*(.55 + 1.25*b.luck)*(.6 + .5/(l + .4))*Math.min(1, l*6); ax = dx/l*f; az = dz/l*f; c = 1.5; } }
      for (const g of this.B) if (g !== b && g.m && !g.into && !b.into) { const dx = g.x - b.x, dz = g.z - b.z, l = Math.hypot(dx, dz) + .001, gap = l - r - Math.cbrt(g.m); if (gap < .10) { const f = (1 - gap/.10)*2.6; ax += dx/l*f; az += dz/l*f; }
        if (l < (r + Math.cbrt(g.m))*.97 && t > 1 && !this.gone) { const big = b === this.core || (g !== this.core && b.m >= g.m) ? b : g; this.merge(big === b ? g : b, big); } }
      b.vx += (ax - b.vx*c*thick)*dt; b.vz += (az - b.vz*c*thick)*dt; b.x += b.vx*dt; b.z += b.vz*dt;
      // two swinging shapes: long in one direction, and tall or flat; the bigger the slower
      const v = Math.hypot(b.vx, b.vz), s = Math.min(.24, v*.11)/(v*v + 1e-6), w = clamp(3.2/r, 8, 21), k = w*w, q = 2.6*thick + w*.05; let ga = (b.vx*b.vx - b.vz*b.vz)*s, gb = 2*b.vx*b.vz*s;
      if (!this.hold && !one && !b.into && !pull && H && !this.gone) { const dx = H[0] - b.x, dz = H[1] - b.z, l2 = dx*dx + dz*dz + .02, f = .055*Math.exp(-l2*1.3)/l2; ga += (dx*dx - dz*dz)*f; gb += 2*dx*dz*f; }
      b.va += ((ga - b.a)*k - b.va*q)*dt; b.vb += ((gb - b.b)*k - b.vb*q)*dt; b.vh += (-b.h*k*.8 - b.vh*q)*dt; b.a = clamp(b.a + b.va*dt, -.4, .4); b.b = clamp(b.b + b.vb*dt, -.4, .4); b.h = clamp(b.h + b.vh*dt, -.35, .4); }
    if (n === 1 && !one && !this.gone && t > 1) { this.together = 1e-6; this.hold = 0; this.core = last; this.auto = 0; const S = this.S; S.step?.(1); S.say?.(SAY[S.lang] || SAY.en); this.ring(last.x, last.z, .34); [0, 4, 7, 12, 16].forEach((k, i) => this.tone(146.8*Math.pow(2, k/12), .12, 2.4, i*.05)); }
    // ---- the lights: each swims in its drop; in the last one they lie down as the key
    const R = last ? Math.cbrt(last.m) : .3, lay = smooth(.35, 1.5, one), sy = .84;
    this.L.forEach((l, i) => { let b = l.own; while (b.into) b = b.into; l.own = b; const r = Math.cbrt(b.m), alone = b === this.B[i] && !this.joined ? 0 : b.m > this.B[i].m0*1.3 ? 1 : 0, s = r*.46*alone, o = t*1.3 + l.ph, y = this.high(b); const gx = b.x + Math.cos(o)*s, gz = b.z + Math.sin(o)*s*.8, gy = y + Math.sin(o*1.7)*s*.35, k = 120, c = 13; if (lay < 1) { l.vx += ((gx - l.x)*k - l.vx*c)*dt; l.vy += ((gy - l.y)*k - l.vy*c)*dt; l.vz += ((gz - l.z)*k - l.vz*c)*dt; l.x += l.vx*dt; l.y += l.vy*dt; l.z += l.vz*dt; } l.on += ((this.gone ? 0 : t > b.born + .10 ? 1 : 0) - l.on)*Math.min(1, dt*(this.gone ? 7 : 9)); });
    this.lay = lay; this.big = { b: last, R, sy };
  },
  high(b) { const r = Math.cbrt(b.m), sy = mix(.95, .82, clamp((r - .12)/.25))*(1 + b.h); return r*sy*(1.78*Math.max(b.up, -1) - 1 + .04); },
  merge(small, big) {
    if (small.into || big.into) return; small.into = big; small.mj = small.m; this.joined++; const dx = small.x - big.x, dz = small.z - big.z, l2 = dx*dx + dz*dz + 1e-6, s = 1.6*Math.cbrt(small.m/big.m); big.va += (dx*dx - dz*dz)/l2*s*2.4; big.vb += 2*dx*dz/l2*s*2.4; big.vh -= s*1.6; if (small === this.core) this.core = big;
    this.flash = 1; this.ring(big.x + dx*.5, big.z + dz*.5, .15); this.D[(this.joined*4 + 3) % N].go = 0; const k = [0, 2, 4, 7, 9, 12, 14, 16, 19][Math.min(8, this.joined - 1)], hz = 293.7*Math.pow(2, k/12); this.tone(hz, .17, .9); this.tone(hz*2.01, .06, .5); this.tone(hz*.25, .12, .35); this.drip(hz);
  },

  // holding gathers the drops from everywhere. The key is turned where it lies
  key(S) { const G = this.big, C = this.cam; if (!(this.together > .7) || this.opened || this.gone || !G?.b || !C) return null; const y = this.high(G.b); return [-.575, .58].map((x) => onPic(S, C, C[3], [G.b.x + x*G.R, y, G.b.z])); },
  takes(S, x, y) { const l = this.key(S); return !!l && on(S, x, y, l, 26 + (l[1][0] - l[0][0])*.18*S.canvas.clientWidth); },

  // the fingertip on the picture (ghost.js): the one end of the key, and down round its middle
  hintAt(S, step) { const C = this.cam, l = step && this.key(S); if (!step) return !C || this.together || this.hold || this.gone || this.t < 1 ? null : { do: "hold", at: [onPic(S, C, C[3], [this.P.at[0], .12, this.P.at[1]])] }; if (!l || this.want === 1) return null; const a = S.w/S.h, m = [(l[0][0] + l[1][0])/2, (l[0][1] + l[1][1])/2], x = (l[0][0] - m[0])*a, y = l[0][1] - m[1]; return { do: "stroke", at: Array.from({ length: 9 }, (_, i) => { const c = Math.cos(i*.15), s = -Math.sin(i*.15); return [m[0] + (x*c - y*s)/a, m[1] + x*s + y*c]; }) }; },

  frame(S, time, dt) {
    const gl = S.gl, R = this.R, P = this.P, a = S.w/S.h, tall = S.tall, h = S.hand, knob = (k, d) => (S.knob ? S.knob(this, k) : d); this.t += dt; this.idle += dt; const t = this.t; if (this.gone) this.gone += dt; const X = this.gone;
    // ---- what the hand wants
    if (this.together && !X) this.together += dt; if (this.opened && !X) this.opened += dt; this.flash *= Math.exp(-dt*4); if (this.auto && !this.together) { this.pull = Math.min(2.4, Math.max(1, this.pull) + dt*.42); this.at = P.at; } else if (this.hold) { this.at = this.spot(h.x, h.y); this.pull = Math.min(2.4, Math.max(1, this.pull) + dt*.42); } else this.pull = Math.max(0, Math.min(1, this.pull) - dt*1.7);
    if (this.hold && t - this.ringT > .5) { this.ringT = t; this.ring(this.at[0], this.at[1], .05); }
    const hover = !this.together && t > .8 ? this.spot(h.x, h.y) : null, steps = Math.max(1, Math.ceil(dt/.009)); for (let i = 0; i < steps; i++) this.live(dt/steps, hover, knob);
    // ---- the key turns against a little resistance, then it falls over and nine doors open
    const T = this.turn, ask = this.together > 1.7 && !this.opened && !this.drag && !this.want && this.idle > 1.1 ? .055*Math.max(0, Math.sin(this.idle*2.6)) : 0; if (this.together > 1.0) spring(T, this.want ? this.want : ask, this.want === 1 && !this.drag ? 60 : 90, 11, dt); if (!this.opened && T.x > .86 && !X) { this.opened = 1e-6; this.want = 1; this.drag = null; S.step?.(2); this.click(); this.ring(this.big.b.x, this.big.b.z, .42); this.big.b.vh -= 1.6; this.flash = 1.6; }
    this.D.forEach((d, i) => { d.go += dt; const lit = d.go < 9 || this.together ? 1 : 0, wait = .10 + .085*i; d.line += ((X ? 0 : lit) - d.line)*Math.min(1, dt*(X ? 6 : 5)); const w = this.opened > wait && !X ? 1 : 0; if (w && !d.open && !d.v) this.wind(i); d.v += ((w - d.open)*(X ? 60 : 13) - d.v*(X ? 15 : 6.2))*dt; d.open = clamp(d.open + d.v*dt, 0, 1.03); });
    // ---- the eye
    const come = smooth(.0, 1.1, t), back = smooth(.45, 1.4, X), par = come*(1 - back); spring(this.near, this.together > .15 ? 1 : 0, 5.2, 4.4, dt); spring(this.far, this.opened > .15 ? 1 : 0, 3.2, 3.5, dt); spring(this.sway, (h.x - .5)*par, 14, 7, dt); spring(this.rise, (h.y - .5)*par, 14, 7, dt);
    const n1 = this.near.x, f1 = this.far.x; let C = P.start.map((v, i) => mix(mix(v, P.near[i], n1), P.open[i], f1)); C[0] += this.sway.x*mix(.16, .34, n1)*(tall ? .5 : 1) + .03*Math.sin(time*.31)*n1; C[1] -= this.rise.x*mix(.12, .22, n1); C[2] += .06*Math.min(1, t*.12)*(1 - n1); C = C.map((v, i) => mix(mix([0, .85, 0, .30][i], v, come), [0, .85, 0, .30][i], back)); this.cam = C;
    // ---- to the card
    const Bs = new Float32Array(36), Ms = new Float32Array(36), Gs = new Float32Array(9), A = new Float32Array(36), Z = new Float32Array(36), Ds = new Float32Array(36), Ws = new Float32Array(16); let n = 0;
    for (const b of this.B) { if (!b.m || b.up < -.75 || (t < b.born && !X)) continue; const r = Math.cbrt(b.m), sy = mix(.95, .82, clamp((r - .12)/.25))*(1 + b.h), lat = 1/Math.sqrt(sy), e = 1/(lat*(1 - b.a*b.a - b.b*b.b)); Bs.set([b.x, this.high(b), b.z, r], n*4); Ms.set([e*(1 - b.a), -e*b.b, e*(1 + b.a), 1/sy], n*4); let g = 0; for (const l of this.L) if (l.own === b) g += l.on; Gs[n] = .55*Math.min(2.2, .6 + .4*g)*(g ? 1 : 0); n++; }
    const G = this.big, lay = this.lay, ang = T.x*Math.PI, ca = Math.cos(ang), sa = Math.sin(ang), gy = G.b ? this.high(G.b) : 0;
    this.L.forEach((l, i) => { const k = KEY[i], w = lay, grow = smooth(1.0, 1.75, this.together), rr = G.R, tilt = .10, pt = (x, y) => [G.b.x + x*rr*Math.cos(tilt), gy + y*rr*ca + .02*rr, G.b.z + y*rr*sa + x*rr*Math.sin(tilt)], c = [(k[0] + k[2])/2, (k[1] + k[3])/2]; const own = Math.cbrt(l.own.m), th = own*.13*(1 - w); let p = [l.x, l.y - th, l.z], q = [l.x, l.y + th, l.z]; if (w > 0 && G.b) { p = pt(mix(c[0], k[0], grow), mix(c[1], k[1], grow)).map((v, j) => mix(p[j], v, w)); q = pt(mix(c[0], k[2], grow), mix(c[1], k[3], grow)).map((v, j) => mix(q[j], v, w)); if (!i) this.bow = [...pt(-.37, 0), grow]; }
      const pulse = 1 + .10*Math.sin(t*2.3 + l.ph) + this.flash*.5 + (l.own === this.core && this.hold ? .25 : 0); A.set([...p, l.on*pulse*mix(1, .62, grow)*(1 + .35*this.far.x)], i*4); Z.set([...q, mix(Math.min(.0095, own*.055), rr*.0175, w)], i*4); });
    this.D.forEach((d, i) => Ds.set([...P.doors[i], d.open, d.line], i*4)); this.rings = this.rings.filter((r) => (r[2] += dt) < 3); this.rings.forEach((r, i) => Ws.set(r, i*4));
    const hd = this.move(S, t > .25); hd[2] *= 1 - come; const U = { bow: lay > .5 ? this.bow : [0, 0, 0, 0], glow: mix(.00115, .00062, lay), eye: C.slice(0, 3), cam: [C[3], 1.15], door: P.door, n: Math.max(1, n), B: Bs, M: Ms, P0: A, P1: Z, D: Ds, W: Ws, G: Gs, light: knob("light", 1), hand: hd, still_: mix(1, .62, par), wide_: mix(1, .42, par), mirror: null }; if (!n) Bs.set([0, -5, 3, .01], 0), Ms.set([1, 0, 1, 1], 0);
    gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); S.pass(R.main, R.low, { ...U, flip: 1 }); S.mips(R.low); this.lens.begin(true); S.set(R.main, { ...U, flip: 0, mirror: R.low }); gl.drawArrays(gl.TRIANGLES, 0, 3);
    this.lens.end({ sharp: mix(mix(2.7, 3.2, tall ? 1 : 0), P.at[1] - G.R*.7 - C[2], n1), power: par*mix(.55, 1.0, n1)*mix(1, .75, f1), taps: tall ? 14 : 20, wide: .012, edges: true }); this.listen(knob);
  },

  // ---- sound, all made here: tones that climb with every drop, a hum while they are pulled, the lock, the air behind nine doors
  sound(ctx, to) { this.E?.hush(); const out = ctx.createGain(); out.gain.value = 1.15; out.connect(to); const E = this.E = ears(ctx, out); this.ear = { hum: E.tone(73.4), hum2: E.tone(110.3), air: E.line("lowpass", 210, .5), flow: E.line("bandpass", 520, 1.2), pad: E.tone(146.8), pad2: E.tone(220.4), pad3: E.tone(293.2) }; },
  listen() { const E = this.E; if (!E) return; let v = 0; for (const b of this.B) if (b.m) v += Math.hypot(b.vx, b.vz)*Math.cbrt(b.m); const X = this.gone, o = this.opened && !X ? smooth(0, 1.6, this.opened) : 0, live = X ? 0 : 1; E.to(this.ear.hum, live*(.020 + .060*Math.min(1.6, this.pull)), .10); E.to(this.ear.hum2, live*.035*this.pull, .10); E.to(this.ear.flow, live*Math.min(.09, v*.055), .06); this.ear.flow.k.frequency.setTargetAtTime(340 + 260*Math.min(2, v), E.ctx.currentTime, .08); E.to(this.ear.air, live*(.035 + .15*o), .3); const s = .75 + .25*Math.sin(this.t*.9); E.to(this.ear.pad, .055*o*s, .5); E.to(this.ear.pad2, .040*o*(1.5 - s), .6); E.to(this.ear.pad3, .026*o*s, .8); },
  tone(hz, v, len, wait = 0) { const E = this.E; if (E && E.ctx.state === "running") E.plip(hz, hz*.997, len, v, wait); },
  drip(hz) { const E = this.E; if (E && E.ctx.state === "running") E.plip(hz*1.2, hz*2.6, .055, .07, .02); },
  puff(f, q, len, v, wait = 0) { const E = this.E; if (!E || E.ctx.state !== "running") return; const c = E.ctx, t = c.currentTime + wait, s = c.createBufferSource(), k = c.createBiquadFilter(), g = c.createGain(); s.buffer = E.b; k.type = "bandpass"; k.frequency.value = f; k.Q.value = q; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .006); g.gain.exponentialRampToValueAtTime(.0004, t + len); s.connect(k).connect(g).connect(E.out); s.start(t, .3, len + .02); },
  click() { this.puff(2100, 1.4, .05, .5); this.puff(420, 1.2, .10, .7, .03); this.puff(130, .9, .30, .8, .05); this.tone(73.4, .28, .5, .05); }, wind(i) { this.puff(300 + 60*i, 1.0, .7, .10); this.tone(220*Math.pow(2, [0, 3, 7, 10, 12, 15, 19, 22, 24][i]/12), .05, 1.6); },

  leave() { if (!this.gone) { this.gone = 1e-6; this.hold = 0; this.drag = null; this.auto = 0; for (const b of this.B) if (b.m && !b.into) this.ring(b.x, b.z, .16); this.tone(98, .2, .8); this.puff(240, .8, .7, .2); } return new Promise((ok) => { const w = () => { this.gone >= 1.45 ? ok() : setTimeout(w, 16); }; w(); }); },
  size(S) { if (!this.R || !this.R.main) return; this.mirror(S); if (this.tall !== S.tall) { this.tall = S.tall; const { together, opened, turn, want, joined, gone, t, D } = this; this.enter(S); Object.assign(this, { t: Math.max(t, .9), gone }); if (!together) return;
    // the phone was turned: what has come together stays together, the key as far round as it was, and the line stays true
    const P = this.P, [g, ...rest] = this.B; for (const b of rest) { g.m += b.m; b.m = 0; b.into = g; } Object.assign(g, { x: P.at[0], z: P.at[1], up: 1 }); for (const l of this.L) Object.assign(l, { own: g, x: g.x, y: this.high(g), z: g.z, on: 1 }); this.D.forEach((d, i) => Object.assign(d, { line: 1, open: D[i].open })); Object.assign(this, { core: g, together, opened, turn, want, joined }); this.near.x = 1; this.far.x = opened ? 1 : 0; } },
  free(S) { this.E && this.E.hush(); this.E = null; S = S || this.S; if (!this.R || !S) return; this.lens.free(); for (const k in this.R) { const x = this.R[k]; if (!x) continue; if (x.p && x.u) S.gl.deleteProgram(x.p); else x.free && x.free(); } this.R = null; },
  test() { const n = this.B.filter((b) => b.m && !b.into).length; return { act: "one", state: this.gone ? "goes" : this.opened ? "open" : this.together ? "key" : this.hold || this.auto ? "pulls" : "lies", drops: n, turned: +this.turn.x.toFixed(2), doors: +(this.D.reduce((s, d) => s + d.open, 0)).toFixed(1), progress: this.opened ? 1 : this.together ? .7 : +(.6*(N - n)/(N - 1)).toFixed(2) }; },
};
