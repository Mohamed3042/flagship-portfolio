// The film The Bread, for Full Orchestra. A round loaf rises out of the ink, black and cracked, with light inside. Conduct it: small strokes bring the strings, larger ones the brass, large ones the drums; the crust opens on every beat, and wide open the hall is inside.
// The sound is one file of single strokes by recorded instruments (sounds/bread-orchestra.mp3, VSCO 2 CE, CC0), played one by one: the beat is the beat of the hand. STROKE: where each one stands in the file (second, length).
import { ROOM, QUAD } from "../stage.js";
import { SEA, seaHand } from "./rest.js";
import { createLens, programs, pictures } from "./lens-a.js";
import { REST, look, between, project, mix, clamp, smooth, page, dice, free_ } from "./tools-c.js";

const STROKE = { s0: [0, .6], t0: [.66, .6], l0: [1.32, 2.7], b0: [4.08, .7], h0: [4.84, 2.5], s1: [7.4, .6], t1: [8.06, .6], l1: [8.72, 2.7], b1: [11.48, .7], h1: [12.24, 2.5], s2: [14.8, .6], t2: [15.46, .6], l2: [16.12, 2.7], b2: [18.88, .7], h2: [19.64, 2.5], s3: [22.2, .6], t3: [22.86, .6], l3: [23.52, 2.7], b3: [26.28, .7], h3: [27.04, 2.5], td: [29.6, 1.5], ta: [31.16, 1.5], tg: [32.72, 1.5], bd: [34.28, 1.4], cr: [35.74, 3], sw: [38.8, 3.2] };
const LEAST = .028, BRASS = [.105, .165], DRUMS = [.185, .25], FULL = 8;   // size of a stroke in heights of the picture: the smallest that counts, from when the brass and the drums come in; so many strokes with everybody and the loaf opens
const LOAF = [0, .10, 2.25], SIZE = [.57, .31, .57];                         // its middle and its half sizes
const LOOP = () => (location.pathname.startsWith("/flagship-portfolio/") ? "" : "https://mohamed3042.github.io") + "/flagship-portfolio/works/media/the-bread.mp4";

// the crust as a map seen from above (middle = top of the loaf). r: how far to the next big crack, g: relief, b: which plate, a: how far to the next small crack
const CRUST = ROOM + `in vec2 uv; out vec4 o;
vec2 pt(vec2 i){ return .5 + .40*vec2(hash12(i + 3.1), hash12(i + 47.7))*2. - .40; }
vec3 cells(vec2 p){ vec2 n = floor(p), f = p - n, g, r; float d = 9.; for(int j = -1; j <= 1; j++) for(int i = -1; i <= 1; i++){ vec2 k = vec2(i, j), q = k + pt(n + k) - f; float l = dot(q, q); if(l < d){ d = l; r = q; g = k; } } float e = 9.; for(int j = -2; j <= 2; j++) for(int i = -2; i <= 2; i++){ vec2 k = g + vec2(i, j), q = k + pt(n + k) - f; if(dot(r - q, r - q) > 1e-5) e = min(e, dot(.5*(r + q), normalize(q - r))); } return vec3(e, n + g); }
void main(){ vec2 p = (uv - .5)*3.8; vec2 w = vec2(fbm(p*1.7 + 4.), fbm(p*1.7 + 17.)) - .5, z = vec2(noise(p*11.), noise(p*11. + 40.)) - .5; vec3 a = cells(p*1.55 + w*1.15 + z*.045 + 20.), b = cells(p*4.6 + w*2.4 + z*.35 + 3.); float blist = smoothstep(.62, .95, noise(p*21. + w*6.)), rel = fbm(p*7. + w*3.)*.7 + noise(p*62.)*.16 + blist*.35; o = vec4(a.x/1.55, rel, hash12(a.yz + 9.), b.x/4.6); }`;

const LOOK = ROOM + SEA + `in vec2 uv; out vec4 o;
uniform vec3 eye, fwd, up, mid, size, light, touch_; uniform vec4 rings[3]; uniform sampler2D crust, film; uniform float dry, heat, hit, open_, fin, got, amb, steam, rise; uniform vec3 parts; uniform vec4 pane; uniform vec2 res;    // parts: how strongly strings, brass, drums play; hit: the beat; open_: how far the crust stands open; fin: the great opening; touch_: where the hand is on the loaf (map), how near
const vec3 HOT = vec3(1., .60, .24), RED = vec3(1., .16, .025);
vec2 flat_(vec3 d){ float a = acos(clamp(d.y, -1., 1.)), l = length(d.xz); return d.xz/max(l, 1e-4)*a; }                     // direction from the middle -> map
float holes(vec2 p){ vec2 i = floor(p), f = p - i; float s = 0.; for(int y = -1; y <= 1; y++) for(int x = -1; x <= 1; x++){ vec2 g = vec2(float(x), float(y)); float r = hash12(i + g + 61.); vec2 q = (g + .5 + .7*(vec2(hash12(i + g), hash12(i + g + 37.)) - .5) - f)*vec2(1., .72 + .5*r); s = max(s, smoothstep(.16 + .34*r*r, .05 + .22*r*r, length(q))); } return s; }
float play(float id){ return id < .42 ? parts.x : id < .72 ? parts.y : parts.z; }
float gap(vec4 c, vec2 m){ float n = play(c.b); vec2 d = m - touch_.xy; return .006 + open_*(.020 + .062*n)*(1. + .75*hit) + touch_.z*.030*exp(-dot(d, d)*9.) + fin*.62*smoothstep(1.42, .62, length(m) + .22*(c.g - .5)); }
float height(vec2 m, out vec4 c, out float w){ c = textureLod(crust, m/3.8 + .5, 0.); w = gap(c, m); float deep = smoothstep(w, w*.35 - .004, c.r), lip = exp(-max(c.r - w, 0.)*22.)*.026*open_, small = smoothstep(.022, .0, c.a)*.016; return (lip + (c.g - .45)*.026 - small + hit*play(c.b)*.030*(.4 + c.b) - deep*(.17 + .10*fin))*dry; }
// the loaf along a ray: distance, or -1
float hits(vec3 o3, vec3 d3, float steps, float luck_, out vec3 n, out vec2 m, out vec4 c, out float w, out float dep){
  vec3 a = (o3 - mid)/size, b = d3/size; float A = dot(b, b), B = dot(a, b), C = dot(a, a), R0 = 1.075, D = B*B - A*(C - R0*R0); if(D <= 0.) return -1.; D = sqrt(D); float t0 = max((-B - D)/A, 0.), t1 = (-B + D)/A, R1 = .74 - .1*fin, E = B*B - A*(C - R1*R1); if(E > 0.) t1 = min(t1, (-B - sqrt(E))/A); if(t1 <= t0) return -1.;
  float t = t0, dt = (t1 - t0)/steps, was = t0, sb = 1./sqrt(A); t += dt*luck_; bool in_ = false; for(float i = 0.; i < steps*1.5; i++){ vec3 p = a + b*t; float l = length(p), h = l - 1. - height(flat_(p/l), c, w); if(h < 0.){ in_ = true; break; } was = t; t += max(dt*.45, h*.6*sb); if(t > t1) break; }
  if(!in_){ if(E <= 0.) return -1.; t = t1; was = t1; } else for(int i = 0; i < 4; i++){ float s = .5*(was + t); vec3 p = a + b*s; float l = length(p); if(l < 1. + height(flat_(p/l), c, w)) t = s; else was = s; }
  vec3 p = a + b*t; float l = length(p); vec3 u = p/l; m = flat_(u); float h = height(m, c, w); dep = 1. - l; vec3 s = normalize(cross(u, abs(u.y) > .9 ? vec3(1., 0., 0.) : vec3(0., 1., 0.))), q = cross(u, s); float e = .009; vec4 c2; float w2; float hs = height(flat_(normalize(u + s*e)), c2, w2), hq = height(flat_(normalize(u + q*e)), c2, w2); n = normalize((u - (s*(hs - h) + q*(hq - h))/e)/size); height(m, c, w); return t; }
vec3 shade(vec3 p, vec3 d, vec3 n, vec2 m, vec4 c, float w, float dep, vec2 q){
  float r = length(m), dust = fbm(m*23.), rings_ = smoothstep(.10, .80, .5 + .5*sin(r*27. + 1.4*noise(m*2.3) + c.g*1.2)), flour = (.16 + .84*rings_)*smoothstep(1.62, 1.05, r)*smoothstep(.24, .66, dust*.75 + c.g*.35)*smoothstep(.0, .035, c.a)*dry; float out_ = smoothstep(w, w + .012, c.r);
  vec3 k = normalize(vec3(-.55, .72, .18)); float nk = max(dot(n, k), 0.), side = max(dot(n, normalize(vec3(.85, .25, .1))), 0.); vec3 alb = mix(mix(vec3(.018), mix(vec3(.030, .016, .009), vec3(.105, .050, .022), smoothstep(.3, .75, c.g)), dry), vec3(.62, .585, .53), flour*.72*out_);
  vec3 col = alb*(nk*1.15 + .10*side + .02)*vec3(1., .985, .96)*amb + room(reflect(d, n), mix(.03, .42, dry))*fresnel(max(dot(n, -d), 0.), .04)*mix(1., .55, dry)*amb;
  float lv = play(c.b), power = heat*(.35 + 1.15*lv)*(.55 + 1.1*hit) + heat*touch_.z*exp(-dot(m - touch_.xy, m - touch_.xy)*7.)*.7;
  float edge = exp(-max(c.r - w, 0.)*19.); col += HOT*(alb + .02)*edge*power*2.6*(.3 + .7*max(dot(n, u_(p)), 0.));                                               // the light from the crack grazes the crust
  float in_ = smoothstep(.015, .13, dep)*(1. - out_), crumb = 1.; if(in_ > 0.){ vec2 k2 = m*(1. + dep*2.2/sqrt(r*r + .30)); float big = holes(k2*9. + 3.), fine = holes(k2*27. + 11.); crumb = (1. - .74*big)*(1. - .46*fine)*(.82 + .36*fbm(k2*6.))*1.30; } vec3 fire = mix(RED*.55, HOT, smoothstep(.03, .17, dep))*(.10 + 5.2*smoothstep(.02, .20, dep))*crumb*power;
  if(fin > .01){ vec2 f = (q - pane.xy)/pane.zw; vec3 hall = textureLod(film, clamp(f*.5 + .5, 0., 1.), 0.).rgb*1.75 + HOT*.012; vec2 k = smoothstep(vec2(1.06), vec2(.90), abs(f)); float on = smoothstep(.15, .8, fin)*got, g = on*smoothstep(.02, .07, dep)*k.x*k.y; fire = mix(fire*mix(1., .050 + .11*smoothstep(.70, 1.25, r), on), hall*(.94 + .16*hit), g); }
  return mix(col, fire + HOT*.02*power, in_)*dry + (1. - dry)*room(reflect(d, n), .03)*fresnel(max(dot(n, -d), 0.), .045); }
vec2 swell(vec2 p){ vec2 s = vec2(0.); for(int i = 0; i < 3; i++){ vec4 r = rings[i]; if(r.w <= .001) continue; vec2 d = p - mid.xz; float l = length(d) + 1e-4, x = l - r.z*.75 - .5, k = .05 + r.z*.12; s += d/l*r.w*exp(-x*x/(k*k))*sin(x*34./(1. + r.z*2.))/(1. + r.z*2.4); } return s; }
void main(){ vec2 q = (uv - .5)*vec2(aspect, 1.); vec3 d = normalize(vec3(q.x, 0., 0.) + up*q.y + fwd), n; vec2 m; vec4 c; float w, dep, z = 40., l = hash12(gl_FragCoord.xy), r = 9.; vec3 col = vec3(0.), g = vec3(0., 1., 0.);
  float ts = d.y < -.004 ? -eye.y/d.y : 1e5, t = rise > .01 ? hits(eye, d, 30., .5, n, m, c, w, dep) : -1.; bool loaf = t > 0. && t < ts, sea = !loaf && ts < 1e4, lit = loaf; vec3 at = eye + d*t, ray = d;    // the loaf itself, or what the ink mirrors of it: lit by one call for both, the card translates it only once
  if(sea){ vec2 p = eye.xz + d.xz*ts; g = seaN(p, ts); vec2 e = (p - mid.xz)/size.xz; r = length(e); float calm = exp(-max(r - 1., 0.)*1.6)*rise; g.xz = g.xz*(1. - .75*calm) + swell(p) - e/max(r, .1)*.55*exp(-max(r - .955, 0.)*26.)*rise; g = normalize(g); vec3 f = reflect(d, g); f.y = max(f.y, .002); float soft = .015 + ts*.010;
    col = room(f, soft)*mix(1., .55, rise)*exp(-ts*.045); vec3 o3 = vec3(p.x, .001, p.y); float t2 = rise > .01 && r < 2.6 ? hits(o3, f, 18., .4 + .2*l, n, m, c, w, dep) : -1.; lit = t2 > 0.; at = o3 + f*t2; ray = f; }
  vec3 crust_ = lit ? shade(at, ray, n, m, c, w, dep, q) : vec3(0.);
  if(loaf){ col = crust_*smoothstep(-.005, .06, at.y); z = t*dot(d, normalize(fwd)); }
  else if(sea){ if(lit) col = crust_*.9; col *= fresnel(max(dot(g, -d), 0.), .045); col += HOT*heat*(parts.x + parts.y + parts.z + fin)*(.10 + .25*hit)*.030*exp(-max(r - 1., 0.)*5.)*rise; z = ts*dot(d, normalize(fwd)); }
  // steam: two thin sheets that stand over the loaf, lit from the cracks
  if(steam > .01) for(int i = 0; i < 2; i++){ float zz = mid.z + (float(i) - .5)*.35, s = (zz - eye.z)/d.z; if(s < 0. || (loaf && s > t + .05)) continue; vec3 p = eye + d*s; float y = p.y - .30; if(y < -.1 || y > 1.5) continue; float x = p.x/(.34 + y*.34); if(abs(x) > 1.6) continue; vec2 v = vec2(p.x*2.6 + float(i)*7. + .35*sin(y*3. - time*.6), y*1.7 - time*(.30 + .05*float(i))); v += .7*vec2(noise(v*1.3 + 4.), noise(v*1.1 + 11.)); float f = fbm(v*1.6); f = smoothstep(.46, .86, f + .10*exp(-x*x*3.)); f *= exp(-x*x*1.8)*smoothstep(-.1, .12, y)*exp(-y*1.9); col += f*steam*(HOT*heat*(.10 + .22*hit + .25*fin)*exp(-y*2.6) + vec3(.020)*amb); }
  o = vec4(col, z); }`.replace("u_(p)", "normalize((p - mid)/size)");
// the hand leaves a thin thread of light in the air: how large a stroke is, is seen at once
const THREADVS = `#version 300 es
precision highp float; layout(location = 0) in vec4 p; uniform float aspect; out vec2 k; void main(){ k = p.zw; gl_Position = vec4(p.x*2./aspect, p.y*2., 0., 1.); }`;
const THREAD = `in vec2 k; out vec4 o; uniform float power; void main(){ float e = 1. - abs(k.x); o = vec4(vec3(1., .72, .40)*k.y*k.y*(e*e*.35 + smoothstep(.72, .95, e)*1.6)*power, 0.); }`;
const LONG = 26;

export default {
  id: "bread", work: "the-bread", gesture: { en: "conduct the bread", ar: "قُد الأوركسترا" }, get href() { return page("/films/?film=the-bread"); },
  words: { en: ["The Bread", "A film. An orchestra plays a family fight."], ar: ["العيش", "فيلم. خناقة على العيش تعزفها أوركسترا."] },
  steps: { en: ["Press and wave slowly.", "Wave wider. Now the brass.", "Wider still. Bring in the drums."], ar: ["اضغط ولوّح ببطء.", "وسّع حركتك، فتدخل الأبواق.", "أوسع! أدخِل الطبول."] },
  open: { en: "Watch the film · 1:10", ar: "شاهد الفيلم · 1:10" },
  knobs: { crust: { en: "How far the crust opens", ar: "مقدار انفتاح القشرة", min: 0, max: 1, step: .05, is: .5 }, heat: { en: "How hot it glows inside", ar: "حرارة الضوء في الداخل", min: 0, max: 1, step: .05, is: .55 }, steam: { en: "How much steam", ar: "كمية البخار", min: 0, max: 1, step: .05, is: .5 } },
  demo: (() => { const d = [[1.9, .5, .50, "down"]]; let t = 1.9, up = true; for (const [n, size, beat] of [[5, .07, .46], [5, .14, .44], [11, .235, .42]]) for (let i = 0; i < n; i++) { t += beat; up = !up; d.push([+t.toFixed(3), +(.5 + (i % 2 ? -.03 : .03)).toFixed(3), +(.50 + (up ? -size : size)/2*(up ? 1.2 : .8)).toFixed(3), "move"]); } d.push([+(t + .1).toFixed(3), .5, .5, "up"], [+(t + 2.6).toFixed(3), .5, .5, "move"]); return d; })(), still: 11.7,

  async load(S) {
    this.free(S); this.was = S.gl.getParameter(34229); this.S = S; const R = this.R = {}; this.lens = createLens(S, 0); R.crust = S.target(1024, 1024, { wrap: S.gl.CLAMP_TO_EDGE }); this.move = seaHand();
    const all = await programs(S, { crustP: [CRUST, QUAD, (p) => S.pass(p, R.crust, {})], look: [LOOK, QUAD, (p) => { this.lens.begin(true); S.set(p, {}); S.gl.drawArrays(S.gl.TRIANGLES, 0, 3); }], thread: [THREAD, THREADVS, (p) => S.pass(p, null, {})], ...this.lens.list() }, "bread"); this.lens.take(all); for (const k of ["crustP", "look", "thread"]) R[k] = all[k]; S.pass(R.crustP, R.crust, {});
    const gl = S.gl, vao = gl.createVertexArray(), buf = gl.createBuffer(), none = gl.createVertexArray(); this.line = new Float32Array(LONG*8); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, this.line.byteLength, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0); gl.bindVertexArray(none); R.lineBuf = { vao, buf, none, free() { gl.deleteVertexArray(vao); gl.deleteVertexArray(none); gl.deleteBuffer(buf); } };
    R.film = S.film(LOOP()); this.fresh = pictures(R.film, 30); this.enter(S);
  },
  enter(S) { Object.assign(this, { t: 0, gone: 0, idle: 0, known: false, last: null, way: 0, from: null, dir: null, vel: [0, 0], size_: 0, beats: 0, full: 0, beatAt: -9, tempo: .5, hit: { x: 0, v: 0 }, parts: [0, 0, 0], to: [0, 0, 0], open: 0, fin: 0, got: 0, first: false, over: 0, wideAt: 0, stage_: 0, trail: [], rings: [], ringAt: 0, near: 0, map: [0, 0], playing: false, held: 0, rnd: dice(5) }); this.view = this.camera(S); this.S = S; this.R?.film?.stop(); this.hushNow(); },
  camera(S) { this.above = S.tall ? look(0, 2.42, .98, 1.10, 1.28) : look(0, 1.52, 1.46, 1.02, 1.5); return S.tall ? look(0, 1.95, -.62, .60, 1.28) : look(0, 1.30, .22, .60, 1.5); },   // above: where the eye goes when the loaf stands wide open

  hand(S, e) {
    if (this.gone) return; this.idle = 0; if (e.key) { if (e.type === "down") { this.known = true; this.key = (this.key || 0) + 1; const gap = this.t - this.beatAt; this.beat(S, gap < 1.3 ? Math.min(.30, this.size_ + .035) : .08); } return; }
    if (e.type === "down") { this.known = true; this.from = [(e.x - .5)*S.w/S.h, .5 - e.y]; this.dir = null; this.way = 0; if (this.t > 1.1) this.beat(S, Math.max(.05, this.size_*.7), true); }
    else if (e.type === "move" && (S.hand.down || !e.event || e.event.pointerType === "mouse")) this.known = true;
    else if (e.type === "up") { this.from = null; }
  },
  // one stroke of the hand: where it turns, there is the beat
  beat(S, size, first) {
    const gap = this.t - this.beatAt; if (gap < .13) return; if (gap < 1.3 && !first) this.tempo = mix(this.tempo, clamp(gap, .2, 1), .5); this.beatAt = this.t; this.size_ = mix(this.size_, size, size > this.size_ ? .75 : .45); const e = this.size_; this.to = [clamp(.35 + e*4), smooth(BRASS[0], BRASS[1], e), smooth(DRUMS[0], DRUMS[1], e)]; this.hit.v += 9 + 20*clamp(e*3.4); this.held = 0;
    const i = this.beats++, chord = Math.floor(i/4) % 4, b = i % 4; this.chord = chord; if (this.to[2] > .4) { this.full++; this.rings[this.ringAt++ % 3] = [0, 0, 0, .28 + e*.8]; } else if (this.to[1] > .4) this.rings[this.ringAt++ % 3] = [0, 0, 0, .12];
    if (this.stage_ === 0 && i >= 3) this.next(S, 1); if (this.stage_ === 1 && this.to[1] > .5 && i >= 5) this.next(S, 2); if (this.stage_ === 2 && this.full >= FULL) { this.stage_ = 3; this.wideAt = this.t; S.step && S.step(null); if (!this.playing) { this.playing = true; try { this.R.film.el.currentTime = 4.5; } catch {} this.R.film.play(); } }     // from there the whole hall is seen with its lit arches
    const v = .5 + clamp(e*2), T = this.tempo; this.play((i & 1 ? "t" : "s") + chord, .62*v); if (T > .26) this.play((i & 1 ? "s" : "t") + chord, .36*v, T/2); if (b === 0) this.play("l" + chord, .30*v);
    if (this.to[1] > .1) { this.play((b === 0 ? "h" : "b") + chord, (b === 0 ? .60 : b === 2 ? .46 : .22)*this.to[1]); } if (this.to[2] > .1) { const k = this.to[2]; this.play(["td", "td", "tg", "ta"][chord], (b === 0 ? .8 : b === 2 ? .55 : .34)*k); if (b === 0) this.play("bd", .62*k); if (b === 0 && chord % 2 === 0) this.play("cr", .34*k); if (chord === 3 && b === 1) this.play("sw", .30*k); }
  },
  next(S, n) { this.stage_ = n; S.step && S.step(n); },

  // the loaf is waved over, up and down
  loaf(S) { if (this.stage_ > 2 || this.gone || !this.view) return null; const a = S.w/S.h, see = (x, y, z) => { const q = project(this.view, [x, y, z]); return [.5 + q[0]/a, .5 - q[1]]; }, [x, y, z] = LOAF, [w, h, d] = SIZE; return { x: .5, y: (see(x, y + h, z)[1] + see(x, 0, z - d*.8)[1])/2, w: see(x + w, y, z)[0] - .5, h: (see(x, 0, z - d*.8)[1] - see(x, y + h, z)[1])/2 }; },
  takes(S, x, y) { const l = !free_(x, y) && this.loaf(S); return !!l && Math.hypot((x - l.x)/(l.w + 24/S.canvas.clientWidth), (y - l.y)/(l.h + 24/S.canvas.clientHeight)) < 1; },

  // the fingertip on the picture (ghost.js)
  hintAt(S, step) { const k = [.045, .085, .125][step]; return !k || !this.loaf(S) || this.t < 1.4 ? null : { do: "stroke", s: 1.7, at: Array.from({ length: 7 }, (_, i) => [.5 + (i ? i % 2 ? -.03 : .03 : 0), .5 + (i ? i % 2 ? -k : k : 0)]) }; },

  frame(S, time, dt) {
    const gl = S.gl, R = this.R, a = S.w/S.h, H = S.hand, knob = (k, d) => (S.knob ? S.knob(this, k) : d); this.t += dt; this.idle += dt; const t = this.t;
    // ---- read the hand: speed, and where a stroke turns round
    const pos = [(H.x - .5)*a, .5 - H.y], was = this.last || pos; this.last = pos; const v = [(pos[0] - was[0])/Math.max(dt, .004), (pos[1] - was[1])/Math.max(dt, .004)], live = this.known && !this.gone && t > 1.1; this.vel = this.vel.map((x, i) => mix(x, v[i], 1 - Math.exp(-dt*34))); const speed = Math.hypot(...this.vel);
    if (live && speed > .05) { this.from ||= pos; const d = [pos[0] - this.from[0], pos[1] - this.from[1]], l = Math.hypot(...d); if (l > this.way) { this.way = l; if (l > .012) this.dir = d.map((x) => x/l); } const back = this.dir ? (this.vel[0]*this.dir[0] + this.vel[1]*this.dir[1])/speed : 1; if (this.way > LEAST && back < -.15) { this.beat(S, this.way); this.from = pos; this.way = 0; this.dir = null; } } else if (live && this.way > LEAST*1.5 && speed < .02) { this.beat(S, this.way); this.from = pos; this.way = 0; this.dir = null; }
    const quiet = t - this.beatAt; if (quiet > this.tempo*1.6 + .25 && this.beats && !this.held) { this.held = 1; if (quiet < 3 && !this.gone) this.play("l" + (this.chord || 0), .34); } if (quiet > 1.4) { this.to = this.to.map((x) => x*Math.exp(-dt*1.6)); this.size_ *= Math.exp(-dt*.8); }
    this.parts = this.parts.map((x, i) => mix(x, this.gone ? 0 : this.to[i], 1 - Math.exp(-dt*(this.to[i] > x ? 9 : 2.2)))); const hint = !this.beats || quiet > 5 ? .10 + .10*Math.max(0, Math.sin(t*2.1))**6 : 0; this.hit.v += (-this.hit.x*190 - this.hit.v*17)*dt; this.hit.x += this.hit.v*dt; const hit = clamp(this.hit.x*1.25 + (hint ? .8*Math.max(0, Math.sin(t*2.1))**8 : 0), -.12, 1.3);
    if (this.gone) this.gone += dt; const G = this.gone, come = smooth(.05, 1.35, t)*(1 - smooth(.55, 1.5, G)), rise = smooth(.10, 1.15, t)*(1 - smooth(.55, 1.35, G)), over = t < 2.2 ? 1 + .07*Math.sin((t - 1.0)*7)*Math.exp(-Math.max(0, t - 1.0)*3.2)*smooth(.9, 1.05, t) : 1, dry = smooth(.75, 1.75, t)*(1 - smooth(.5, 1.0, G)), energy = Math.max(...this.parts); this.open = mix(this.open, G > .1 ? 0 : clamp(hint*1.4 + energy*(.55 + .5*energy) + this.hit.x*.10), 1 - Math.exp(-dt*(G ? 8 : 11)));
    this.fin = mix(this.fin, this.stage_ === 3 && !G ? .72 + .28*clamp(energy) : 0, 1 - Math.exp(-dt*(G ? 9 : 1.9))); if (this.fin > .02 && this.fresh()) this.first = true; this.got = mix(this.got, this.first ? 1 : 0, 1 - Math.exp(-dt*5)); for (const x of this.rings) x[2] += dt; if (this.wideAt && t - this.wideAt > 3 && !G) { this.wideAt = 0; S.step && S.step(3); }     // first the hall alone, for two full seconds; then the way in
    // ---- the camera, and the place under the hand on the crust
    this.over = mix(this.over, this.stage_ === 3 && !G ? 1 : 0, 1 - Math.exp(-dt*(G ? 5 : 1.5))); const cam = between(REST, between(this.view, this.above, smooth(0, 1, this.over)), come), C = [LOAF[0], mix(-.40, LOAF[1], rise), LOAF[2]], Z = [SIZE[0]*mix(1.25, 1, rise), SIZE[1]*over*(1 + .025*hit*energy), SIZE[2]*mix(1.25, 1, rise)]; { const d = [pos[0], cam.up[1]*pos[1] + cam.fwd[1], cam.up[2]*pos[1] + cam.fwd[2]], o = cam.eye.map((x, i) => (x - C[i])/Z[i]), b = d.map((x, i) => x/Z[i]), A = b.reduce((s, x) => s + x*x, 0), B = o.reduce((s, x, i) => s + x*b[i], 0), E = B*B - A*(o.reduce((s, x) => s + x*x, 0) - 1); let on = 0; if (E > 0) { const s = (-B - Math.sqrt(E))/A, p = o.map((x, i) => x + b[i]*s), l = Math.hypot(p[0], p[2]) || 1, g = Math.acos(clamp(p[1], -1, 1)); this.map = this.map.map((x, i) => mix(x, p[i*2]/l*g, 1 - Math.exp(-dt*14))); on = live ? 1 : 0; } this.near = mix(this.near, on, 1 - Math.exp(-dt*7)); }
    const h = this.move(S, t > .4 && !G); h[2] *= 1 - come; const mid = project(cam, [C[0], .16, C[2]]), wide = S.tall ? .205 : .43, rings = new Float32Array(12); this.rings.forEach((x, i) => rings.set([0, 0, x[2], x[2] > 2.4 ? 0 : x[3]*(1 - smooth(1.1, 2.4, x[2]))], i*4));
    const U = { eye: cam.eye, fwd: cam.fwd, up: cam.up, hand: h, mid: C, size: Z, crust: R.crust, film: R.film, dry, heat: mix(.45, 1.5, knob("heat", .55))*(1 - smooth(.35, .8, G)), hit, open_: this.open*mix(.5, 1.5, knob("crust", .5)), fin: this.fin, got: this.got, amb: 1 - .25*this.fin, steam: knob("steam", .5)*2*(.25 + .9*energy*(1 - .75*this.over) + .2*this.fin +(G ? 1.6*smooth(0, .3, G)*(1 - smooth(.6, 1.3, G)) : 0))*dry, rise, parts: this.parts.map((x) => Math.max(x, hint*.8)), touch_: [...this.map, this.near*(1 - this.fin*.6)], rings, pane: [mid[0], mid[1] + .01, wide, wide*9/16] };
    this.lens.begin(true); S.set(R.look, U); gl.drawArrays(gl.TRIANGLES, 0, 3); const far = Math.hypot(cam.eye[1] - .25, C[2] - .22 - cam.eye[2]); this.lens.end({ sharp: far, power: come*(S.tall ? 1.5 : 1.7), taps: S.tall ? 16 : 26, wide: .011 });
    this.drawThread(S, pos, live ? Math.min(1, speed*1.3) : 0, dt);
  },
  drawThread(S, pos, amount, dt) {
    const T = this.trail, gl = S.gl, R = this.R, D = this.line; for (const p of T) p[2] += dt; if (amount > .04) T.unshift([pos[0], pos[1], 0, amount]); while (T.length > LONG || T.length && T[T.length - 1][2] > .42) T.pop(); if (T.length < 3 || this.gone) return; const n = T.length; for (let i = 0; i < n; i++) { const p = T[i], q = T[Math.min(n - 1, i + 1)], o = T[Math.max(0, i - 1)], dx = o[0] - q[0], dy = o[1] - q[1], l = Math.hypot(dx, dy) || 1, k = 1 - p[2]/.42, w = (.0035 + .0075*this.size_)*k*(i ? 1 : .2); D.set([p[0] - dy/l*w, p[1] + dx/l*w, 1, k*p[3], p[0] + dy/l*w, p[1] - dx/l*w, -1, k*p[3]], i*8); }
    S.set(R.thread, { power: 1.1 }); S.onto(null); gl.bindVertexArray(R.lineBuf.vao); gl.bindBuffer(gl.ARRAY_BUFFER, R.lineBuf.buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, D, 0, n*8); gl.enable(gl.BLEND); gl.blendEquation(gl.FUNC_ADD); gl.blendFunc(gl.ONE, gl.ONE); gl.drawArrays(gl.TRIANGLE_STRIP, 0, n*2); gl.disable(gl.BLEND); gl.bindVertexArray(R.lineBuf.none);
  },

  // ---- the orchestra: recorded strokes in a small hall made of noise
  sound(ctx, out) {
    const n = Math.floor(ctx.sampleRate*1.9), ir = ctx.createBuffer(2, n, ctx.sampleRate), r = dice(3); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let low = 0; for (let i = 0; i < n; i++) { const s = i/n; low += ((r()*2 - 1) - low)*mix(.55, .10, s); d[i] = low*Math.pow(1 - s, 2.6)*(i < ctx.sampleRate*.012 ? 0 : 1); } }
    const room = () => { const g = ctx.createGain(), wet = ctx.createGain(), hall = ctx.createConvolver(), press = ctx.createDynamicsCompressor(); hall.buffer = ir; press.threshold.value = -16; press.ratio.value = 3.2; press.attack.value = .004; press.release.value = .18; g.gain.value = .60; wet.gain.value = .55; g.connect(press); g.connect(hall).connect(wet).connect(press); press.connect(out); return { g, press }; };
    this.E = { ctx, room, live: new Set(), ...room() }; fetch(new URL("../sounds/bread-orchestra.mp3", import.meta.url)).then((x) => x.arrayBuffer()).then((b) => ctx.decodeAudioData(b)).then((b) => { if (this.E) this.E.buf = b; }).catch(() => {});
  },
  hushNow() { const E = this.E; if (!E) return; for (const o of E.live) { try { o.x.stop(); } catch {} } E.live.clear(); E.press.disconnect(); Object.assign(E, E.room()); },   // what is still ringing in the hall from the visit before: a hall without it
  play(k, v, wait = 0) { const E = this.E, s = STROKE[k]; if (!E || !E.buf || !s || v < .01 || E.ctx.state !== "running") return; const c = E.ctx, t = c.currentTime + wait, x = c.createBufferSource(), g = c.createGain(); x.buffer = E.buf; g.gain.value = v; if (k[0] === "l" || k[0] === "h") for (const o of E.live) if (o.k[0] === k[0]) { o.g.gain.setTargetAtTime(0, t, .09); } const o = { k, g, x }; E.live.add(o); x.onended = () => { E.live.delete(o); g.disconnect(); }; x.connect(g).connect(E.g); x.start(t, s[0], s[1]); },

  leave(S) { if (!this.gone) { this.gone = 1e-6; this.hit.v += 34; this.play("h0", .8); this.play("l0", .5); this.play("b0", .6); this.play("td", .9); this.play("bd", .8); this.play("cr", .4); this.R.film.stop(); } return new Promise((ok) => { const w = () => (this.gone >= 1.6 ? ok() : setTimeout(w, 16)); w(); }); },
  size(S) { if (this.R) this.view = this.camera(S); },
  free(S) { const E = this.E; if (E) { E.press.disconnect(); this.E = null; } if (!this.R || !S) return; const gl = S.gl; gl.bindVertexArray(null); this.R.film && this.R.film.stop(); this.lens.free(); for (const k in this.R) { const x = this.R[k]; if (x.p && x.u) gl.deleteProgram(x.p); else x.free && x.free(); } this.R = null; gl.bindVertexArray(this.was && gl.isVertexArray(this.was) ? this.was : gl.createVertexArray()); },
  test() { return { act: "bread", beats: this.beats, size: +this.size_.toFixed(3), parts: this.parts.map((x) => +x.toFixed(2)), open: +this.open.toFixed(2), fin: +this.fin.toFixed(2), sound: !!(this.E && this.E.buf), progress: this.stage_ === 3 ? 1 : +clamp(this.stage_*.3 + this.full*.04).toFixed(2) }; },
};
