// MK Cinema. A dark hall: black folds of ink hang from the ceiling to the wet floor. Your hand is the light of the projector: where it falls the film is there, bent by the folds.
// Somewhere the two curtains meet, and through the slit something shines white. Hold the light there: the picture snaps flat and whole, the curtains open, rows of seats rise. Then the reel runs out, white flicker, dark.
// Units are metres. The curtains hang at z = SET.z, the screen just behind them; the camera is the sheared one of rest.js, so what stands upright stays upright.
import { ROOM, QUAD } from "../stage.js";
import { SEA, seaHand } from "./rest.js";
import { createLens, programs, pictures } from "./lens-a.js";
import { page, mix, clamp, smooth, dice, ears, onPic, on } from "./tools-c.js";

// slit: where the curtains meet; scr: the screen's middle height and half its width; w: width of one curtain; lamp: where the projector stands; wild: half the height of the picture while it is still looked for; e0, e1: eye x y z and pitch before and after; from: where the light begins
const SET = {
  wide: { z: 3.4, slit: .85, scr: [1.32, 1.155], w: 3.7, h: 3.3, lamp: [-1.75, 2.55, -.95], wild: .43, e0: [0, 1.0, 0, .02], e1: [.85, 1.02, .90, -.045], from: [-1.25, 1.35], seats: [.80, 1.22, 1.68], seat: .285, lift: [.16, .16, .16], pull: .10, grid: [420, 28] },
  tall: { z: 3.4, slit: .30, scr: [1.36, .64], w: 2.3, h: 3.4, lamp: [-1.15, 2.7, -1.1], wild: .285, e0: [0, 1.0, -.35, .02], e1: [.30, 1.05, -.45, .0], from: [-.42, 1.40], seats: [1.15, 1.75, 2.40], seat: .125, lift: [.50, .55, .64], pull: .035, grid: [260, 28] },
};
const FILM = new URL("../pictures/beam-film.mp4", import.meta.url).href, FIRST = new URL("../pictures/beam-first.webp", import.meta.url).href;
const SAY = { en: "There is the screen. Enjoy the film.", ar: "ها هي الشاشة. مشاهدة ممتعة." };

const CAM = `uniform vec3 eye; uniform vec2 cam; uniform float aspect, flip; `;
const LAY = CAM + `vec4 lay(vec3 w){ if(flip > .5) w.y = -w.y; vec3 d = w - eye; return vec4(2.*cam.y*d.x/aspect, 2.*(cam.y*d.y + cam.x*d.z)/.95, d.z*1.002 - .0801, d.z); }`;
// the light of the projector at any point of the hall. P: where it stands, F R U: how it looks, wild: half its angle; scr: middle, half width and place of the screen; lock: 0 it falls as it falls, 1 it lies exactly on the screen
const THROW = `uniform sampler2D film; uniform vec3 P, F, R, U; uniform vec4 scr; uniform float wild, lock, white, on;
vec2 aim(vec3 x){ vec3 d = x - P; vec2 a = vec2(dot(d, R)/1.7778, dot(d, U))/(max(dot(d, F), .02)*wild), b = (P.xy + d.xy*((scr.w - P.z)/max(d.z, .05)) - scr.xy)/(scr.z*vec2(1., .5625)); return mix(a, b, lock); }
float gatef(vec2 q, float e){ vec2 k = smoothstep(vec2(1. + e*.2), vec2(1. - e), abs(q)); return k.x*k.y; }
`;
// ---- the folds: c.x metres of cloth from the slit, c.y height. 0 deep in the crease, 1 on the ridge
const FOLD = `uniform float time, sway; uniform vec4 cloth;                                                 // cloth: how far it is pulled open, its width, how high it still hangs, how deep the folds are
float fold(vec2 c, float s){ float y = c.y*.55, a = noise(vec2(c.x*1.35 + s*7.3, 1.7)), b = noise(vec2(c.x*2.6 + s*3.1, y + 4.)), w = c.x*17. + a*7.5 + b*2.4 + .5*noise(vec2(c.x*5., y*2.6 + 9.)) + sway*sin(c.x*2.1 + time*1.1 - s); float r = .5 + .5*sin(w), q = .5 + .5*sin(w*2.17 + 1.3 + b*5.); return mix(r*r*(3. - 2.*r), q, .16 + .12*a)*mix(.70, 1.10, exp(-c.y*.8)); }
`;
const CLOTHVS = `#version 300 es
precision highp float; layout(location = 0) in vec2 g; uniform float slit, zed; #NOISE#
` + LAY + FOLD + `out vec3 world; out vec2 cl; flat out float side; out vec3 ridge; void main(){ side = gl_InstanceID == 0 ? -1. : 1.; cl = vec2(g.x*cloth.y, g.y*3.6); float f = fold(cl, side), edge = exp(-cl.x*7.), k = (cloth.y - cloth.x)/cloth.y, e = .006; ridge = vec3(f, (fold(cl + vec2(e, 0.), side) - f)/e*cloth.w/k*side, (fold(cl + vec2(0., e*3.), side) - f)/(e*3.)*cloth.w);
  world = vec3(slit + side*(cloth.x + cl.x*k + .010*edge*(1. + sin(cl.y*2.3 + side + time*.7))), cl.y + cloth.z + .012*noise(vec2(cl.x*3., side)), zed - f*cloth.w - .03); gl_Position = lay(world); }`;
const CLOTHFS = ROOM + CAM + THROW + `in vec3 world; in vec2 cl; flat in float side; in vec3 ridge; out vec4 o; uniform float bounce, amb;
void main(){ if(world.y < 0.) discard; float f0 = ridge.x; vec3 v = normalize(eye - world), n = normalize(vec3(-ridge.yz, -1.));
  float weave = noise(cl*vec2(240., 30.)) - .5; n = normalize(n + vec3(weave*.10, 0., 0.)*exp(-length(fwidth(cl))*60.)); float ao = mix(.16, 1., smoothstep(.0, .62, f0)); vec3 r = reflect(-v, n);
  vec3 c = (room(r, .26)*fresnel(max(dot(n, v), .24), .05)*.72*smoothstep(.10, .55, dot(n, v)) + vec3(1., .985, .96)*.0035*max(dot(n, normalize(vec3(-.5, .6, -.4))), 0.))*ao*amb;
  // the film falls on it
  vec3 l = P - world; float dd = dot(l, l); l /= sqrt(dd); vec2 q = aim(world); float m = gatef(q, .012)*on; vec3 pic = mix(texture(film, q*.5 + .5).rgb, vec3(1.), white)*m; float nl = max(dot(n, l), 0.); vec3 h = normalize(l + v); c += pic*(1.55*nl*nl*mix(.35, 1., nl) + .9*pow(max(dot(n, h), 0.), 26.)*nl + .015)*ao;
  // and the light of the screen, when it is open: it strokes along the folds
  if(bounce > .001){ vec2 s = vec2(clamp(world.x, scr.x - scr.z, scr.x + scr.z), clamp(world.y, scr.y - scr.z*.5625, scr.y + scr.z*.5625)); vec3 t = vec3(s, scr.w - .02) - world; float d2 = dot(t, t); t /= sqrt(d2 + 1e-4); vec3 b = mix(textureLod(film, ((s - scr.xy)/(scr.z*vec2(1., .5625))*.86)*.5 + .5, 5.5).rgb, vec3(1.), white); c += b*bounce*on*(.85*max(dot(n, t)*.8 + .2, 0.)*max(dot(n, t)*.8 + .2, 0.) + 1.1*pow(max(dot(n, normalize(t + v)), 0.), 18.))*ao/(1. + d2*9.); }
  o = vec4(c, world.z - eye.z); }`;

// ---- the screen: flat. Through the slit it is seen before it is found
const SCREENVS = `#version 300 es
precision highp float; ` + LAY + `uniform vec4 scr; out vec3 world; void main(){ vec2 g = vec2(gl_VertexID & 1, gl_VertexID >> 1)*2. - 1.; world = vec3(scr.xy + g*scr.z*vec2(1.10, .5625*1.18), scr.w); gl_Position = lay(world); }`;
const SCREENFS = ROOM + CAM + THROW + `in vec3 world; out vec4 o; uniform float whole; void main(){ if(world.y < 0.) discard; vec2 q = aim(world), s = (world.xy - scr.xy)/(scr.z*vec2(1., .5625)); float cloth = gatef(s, .004); vec3 pic = mix(texture(film, q*.5 + .5).rgb, vec3(1.), white)*gatef(q, .006)*on; vec3 c = pic*cloth*mix(3.2, 1.75, whole)*(1. - .10*dot(s, s)); c += vec3(.004)*cloth; o = vec4(c, world.z - eye.z); }`;

// ---- rows of seats, seen from behind: black, only their upper edge takes the light
const SEATVS = `#version 300 es
precision highp float; ` + LAY + `uniform vec4 rows, up4; uniform float slit; out vec2 p; flat out float row; out vec3 world; void main(){ int r = gl_InstanceID/11, i = gl_InstanceID % 11 - 5; row = float(r); float z = r == 0 ? rows.x : r == 1 ? rows.y : rows.z, rise = r == 0 ? up4.x : r == 1 ? up4.y : up4.z, w = rows.w; vec2 g = vec2(gl_VertexID & 1, gl_VertexID >> 1); p = vec2((g.x*2. - 1.)*w*1.02, g.y*(w*2.35)); world = vec3(slit + (float(i) + (r == 1 ? .5 : 0.))*w*2.04 + p.x, p.y + rise, z); gl_Position = lay(world); if(rise < -w*2.3) gl_Position = vec4(2., 2., 2., 1.); }`;
const SEATFS = ROOM + CAM + THROW + `in vec2 p; flat in float row; in vec3 world; out vec4 o; uniform vec4 rows; uniform float bounce;
float back(vec2 q, float w){ vec2 h = vec2(w*.90 - .10*w*smoothstep(1.2*w, 2.2*w, q.y), w*1.12), d = abs(q - vec2(0., h.y)) - h + w*.42; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - w*.42; }
void main(){ if(world.y < 0.) discard; float w = rows.w, d = back(p, w), px = fwidth(d); if(d > px*.5) discard; float e = .004; vec2 g = normalize(vec2(back(p + vec2(e, 0.), w) - d, back(p + vec2(0., e), w) - d) + 1e-6); float b = smoothstep(-w*.30, 0., d); vec3 n = normalize(vec3(g*b*b*1.5, -1.)); vec3 l3 = vec3(clamp(world.x, scr.x - scr.z*.8, scr.x + scr.z*.8), scr.y - .1, scr.w) - world; vec3 light = mix(textureLod(film, vec2((world.x - scr.x)/scr.z*.35 + .5, .40), 5.5).rgb, vec3(1.), white)*bounce*on;
  float rim = pow(b, 7.)*max(dot(vec3(g, 0.), normalize(l3)), 0.); vec3 c = light*(1.9*rim + .035*pow(b, 2.)*max(g.y, 0.)) + vec3(.0016)*(1. + noise(p*60.)); float seam = exp(-pow((d + w*.17)/.004, 2.)); c *= 1. - .55*seam; o = vec4(c, world.z - eye.z); }`;

// ---- the floor: the sea of the beginning, grown calm, with the hall in its mirror
const FLOORFS = SEA.length ? ROOM + SEA + `uniform vec3 eye; uniform vec2 cam; in vec2 uv; out vec4 o; uniform sampler2D mirror; uniform float amb2, flat_, lz, splash, bounce, white; uniform sampler2D film; uniform vec4 scr;
vec2 seen(vec3 x){ float w = max(x.z - eye.z, .05); return vec2((x.x - eye.x)*cam.y/aspect, ((x.y - eye.y)*cam.y + cam.x*w)/.95)/w + .5; }
void main(){ vec2 q = (uv - .5)*vec2(aspect, 1.); vec3 d = normalize(vec3(q.x, q.y*.95 - cam.x, cam.y)); if(d.y > -.004){ o = vec4(0., 0., 0., 40.); return; } float t = -eye.y/d.y; vec2 p = eye.xz + d.xz*t; if(amb2 < .04 && p.y > lz + .8){ o = vec4(0., 0., 0., t*d.z); return; } vec3 n = seaN(p, t); float near = exp(-pow((p.y - lz)*2.2, 2.))*splash; n.xz = n.xz*flat_ + near*.5*vec2(noise(p*vec2(9., 14.) + time*3.) - .5, noise(p*vec2(8., 16.) - time*3.) - .5); n = normalize(n); vec3 r = reflect(d, n); r.y = abs(r.y) + 1e-4; float soft = .015 + t*.010 + (1. - amb2)*.3, c = max(dot(n, -d), 0.); vec3 col = room(r, soft)*amb2*mix(1., amb2, smoothstep(lz, lz + .4, p.y));
  if(p.y < lz && r.z > .02){ vec3 x = vec3(p.x, 0., p.y) + r*((lz - p.y)/r.z); vec2 m = seen(vec3(x.x, -x.y, lz)), k = smoothstep(vec2(.5), vec2(.46), abs(m - .5)); vec4 h = textureLod(mirror, m, 1.0 + (lz - p.y)*.8); col = mix(col, vec3(0.), min(h.a, 1.)) + h.rgb*k.x*k.y*2.6; float far = (lz - p.y), side = (p.x + n.x*.5 - scr.x)/(scr.z*1.15 + far*.35); col += mix(textureLod(film, vec2(clamp(side, -1., 1.)*.42 + .5, .30 + n.z*.8), 4.5).rgb, vec3(1.), white)*exp(-side*side*side*side)*bounce*(1.7/(1. + far*1.6))*(.55 + .9*noise(p*vec2(5., 22.) + time*vec2(.1, .5))); } o = vec4(col*fresnel(c, .05)*exp(-t*.045), t*d.z); }` : "";

// ---- the air of the hall: the light on its way, thick with haze; a quarter of the size
const AIR = ROOM + CAM + THROW + `in vec2 uv; out vec4 o; uniform float time, zed, haze; void main(){ vec2 q = (uv - .5)*vec2(aspect, 1.); vec3 d = normalize(vec3(q.x, q.y*.95 - cam.x, cam.y)); float t1 = (zed - .10 - eye.z)/d.z; if(d.y < 0.) t1 = min(t1, -eye.y/d.y); ivec2 b = ivec2(gl_FragCoord.xy) & 3; int w = b.x ^ b.y; float N_ = 18., j = (float((w & 1)*8 + (b.y & 1)*4 + (w >> 1)*2 + (b.y >> 1)) + .5)/16.; vec3 s = vec3(0.); for(float i = 0.; i < N_; i++){ float t = .15 + (t1 - .15)*(i + j)/N_; vec3 x = eye + d*t; if(x.z < P.z + .15) continue; vec2 a = aim(x); float m = gatef(a, .10); if(m <= 0.) continue; float dz = (x.z - P.z)/(zed - P.z); float f = .35 + 1.1*noise(x.xy*1.7 + vec2(time*.05, x.z*1.3 - time*.04))*noise(x.zy*2.9 + time*.06 + 5.); s += textureLod(film, a*.5 + .5, 3.6).rgb*m*f/(.12 + dz*dz); } vec3 c = mix(s, vec3(dot(s, vec3(.5))), white*.9)*(t1/N_)*haze*on; o = vec4(c, 1.); }`;
const SOFT = `in vec2 uv; out vec4 o; uniform sampler2D a; void main(){ vec2 e = 1./vec2(textureSize(a, 0)); o = vec4((texture(a, uv - e*.5).rgb + texture(a, uv + e*1.5).rgb + texture(a, uv + e*vec2(1.5, -.5)).rgb + texture(a, uv + e*vec2(-.5, 1.5)).rgb)*.25, 1.); }`;
const ADD = `in vec2 uv; out vec4 o; uniform sampler2D a; void main(){ vec2 e = .75/vec2(textureSize(a, 0)), c = uv - e*.6667; o = vec4((texture(a, c + e).rgb + texture(a, c - e).rgb + texture(a, c + vec2(e.x, -e.y)).rgb + texture(a, c - vec2(e.x, -e.y)).rgb)*.25, 0.); }`;
const COPY = `in vec2 uv; out vec4 o; uniform sampler2D a; void main(){ o = vec4(texture(a, uv).rgb, 1.); }`;

const norm = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x/l); };

export default {
  id: "beam", work: "mk-cinema", gesture: { en: "aim the light", ar: "وجّه الضوء" }, get href() { return page("/cinema/"); },
  words: { en: ["MK Cinema", "A dark hall. The only light in it is the film."], ar: ["MK Cinema", "قاعة مظلمة، والنور الوحيد فيها هو الفيلم."] },
  steps: { en: ["Drag to find the screen."], ar: ["حرّك الضوء لتجد الشاشة."] },
  open: { en: "Enter the hall", ar: "ادخل القاعة" },
  knobs: { bright: { en: "How bright the film is", ar: "سطوع الفيلم", min: .7, max: 1.4, step: .1, is: 1 }, haze: { en: "How thick the air is", ar: "كثافة الهواء", min: 0, max: 2, step: .1, is: 1 }, deep: { en: "How deep the folds are", ar: "عمق الطيّات", min: .6, max: 1.4, step: .1, is: 1 } },
  get demo() { const T = innerHeight > innerWidth; return T ? [[1.9, .22, .36, "down"], [2.9, .46, .46, "move"], [3.8, .24, .52, "move"], [4.9, .50, .40, "move"], [5.7, .70, .41, "move"], [6.8, .70, .41, "move"], [7.0, .70, .41, "up"], [12.4, .6, .5, "move"]] : [[1.9, .20, .36, "down"], [2.9, .38, .46, "move"], [3.8, .26, .55, "move"], [4.9, .50, .40, "move"], [5.7, .66, .41, "move"], [6.8, .66, .41, "move"], [7.0, .66, .41, "up"], [12.4, .6, .5, "move"]]; },
  still: 9.6,

  async load(S) {
    this.free(S); const gl = S.gl, R = this.R = {}; this.S = S; this.was = gl.getParameter(34229); this.set = SET[S.tall ? "tall" : "wide"]; this.tall = S.tall; this.lens = createLens(S, S.tall ? 2 : 4); this.move = seaHand(); this.mirror(S); R.pic = S.target(960, 540, { mips: true }); R.air = S.target(S.w/4, S.h/4); R.mist = S.target(S.w/4, S.h/4); R.none = this.array(gl); this.net(S);
    const both = (n, how, k) => [(p) => { S.onto(R.mirror); S.set(p, {}); k ? gl.drawArraysInstanced(how, 0, n, k) : gl.drawArrays(how, 0, n); }, (p) => { this.lens.begin(); S.set(p, {}); k ? gl.drawArraysInstanced(how, 0, n, k) : gl.drawArrays(how, 0, n); }], T = gl.TRIANGLE_STRIP;
    const all = await programs(S, { copy: [COPY, QUAD, (p) => S.pass(p, R.pic, {})], soft: [SOFT, QUAD, (p) => S.pass(p, R.mist, {})], add: [ADD, QUAD, (p) => S.pass(p, null, {})], air: [AIR, QUAD, (p) => S.pass(p, R.air, {})], floor: [FLOORFS, QUAD, both(3, gl.TRIANGLES)[1]], cloth: [CLOTHFS, CLOTHVS.replace("#NOISE#", () => ROOM.slice(0, ROOM.indexOf("float fbm"))), both(3, gl.TRIANGLES)], screen: [SCREENFS, SCREENVS, both(4, T)], seat: [SEATFS, SEATVS, both(4, T, 1)[1]], ...this.lens.list() }, "beam");
    this.lens.take(all); for (const k of ["copy", "soft", "add", "air", "floor", "cloth", "screen", "seat"]) R[k + "P"] = all[k]; R.first = await S.picture(FIRST); R.film = S.film(FILM); this.fresh = pictures(R.film, 30); this.enter(S);
  },
  array: (gl) => { const vao = gl.createVertexArray(); return { vao, free() { gl.deleteVertexArray(vao); } }; },
  mirror(S) { const gl = S.gl, R = this.R; R.mirror && R.mirror.free(); const m = S.target(S.w/2, S.h/2, { mips: true }), d = gl.createRenderbuffer(), off = m.free; gl.bindRenderbuffer(gl.RENDERBUFFER, d); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, m.w, m.h); gl.bindFramebuffer(gl.FRAMEBUFFER, m.f); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, d); m.free = () => { gl.deleteRenderbuffer(d); off(); }; R.mirror = m; },
  net(S) { const gl = S.gl, R = this.R, [a, b] = this.set.grid, v = [], x = []; for (let j = 0; j <= b; j++) for (let i = 0; i <= a; i++) v.push(i/a, j/b); for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) { const p = j*(a + 1) + i, q = p + a + 1; x.push(p, p + 1, q, q, p + 1, q + 1); } R.net && R.net.free(); const vao = gl.createVertexArray(), B = [gl.createBuffer(), gl.createBuffer()]; gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, B[0]); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, B[1]); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(x), gl.STATIC_DRAW); gl.bindVertexArray(R.none.vao); R.net = { vao, n: x.length, free() { gl.deleteVertexArray(vao); B.forEach((q) => gl.deleteBuffer(q)); } }; },
  enter(S) { this.E?.still();
    const R = this.R, P = this.set; if (R && R.copyP) { S.pass(R.copyP, R.pic, { a: R.first }); S.mips(R.pic); if (R.film.el) { R.film.stop(); R.film.el.currentTime = 0; } }
    Object.assign(this, { t: 0, rnd: dice(77), at: [...P.from], to: [...P.from], found: 0, dwell: 0, full: 0, gone: 0, idle: 0, hint: 0, playing: false, key: 0, late: 0, tap: null, speed: 0, glint: 0, touched: false, mine: null });
  },

  // ---- the hand: where on the curtain
  spot(x, y) { const C = this.cam; if (!C) return null; const S = this.S, P = this.set, d = [(x - .5)*S.w/S.h, (.5 - y)*.95 - C.cam[0], C.cam[1]], t = (P.z - .1 - C.eye[2])/d[2]; return [C.eye[0] + d[0]*t, Math.max(.35, C.eye[1] + d[1]*t)]; },
  hand(S, e) {
    if (this.gone) return; const key = !!e.key; this.idle = 0;
    if (e.type === "down") { if (this.full) { this.tap = { x: e.x, y: e.y, t: this.t }; return; } if (key) { this.key = 1; return; } const p = this.spot(e.x, e.y); if (p) { this.to = this.mine = p; this.touched = true; } }
    else if (e.type === "move") { const p = this.spot(e.x, e.y); if (p && !this.found) { this.to = this.mine = p; this.touched = true; } }
    else if (e.type === "up") { const D = this.tap; this.tap = null; if (this.key) this.late = this.t + 1; this.key = 0; if (this.full && D && this.t - this.full > .6 && this.t - D.t < .4 && Math.hypot(e.x - D.x, e.y - D.y) < .03 && S.go && !key) return S.go(this.href); }
  },

  // the round light on the curtain is moved, wherever it is now
  patch(S) { const C = this.cam, P = this.set; if (!C || this.found || this.gone) return null; const p = [...this.at, P.z - .1], q = onPic(S, C.eye, C.cam[0], p); q[2] = P.wild*1.15/(p[2] - C.eye[2])/.95; return q; },
  takes(S, x, y) { const q = this.patch(S); return !!q && on(S, x, y, [q], q[2]*S.canvas.clientHeight + 12); },

  // the fingertip on the picture (ghost.js): towards the screen, not all the way: the last bit is left to be found
  hintAt(S, step) { const C = this.cam, P = this.set; if (step || !C || this.found || this.gone || this.t < 1.7) return null; const [a, b] = [this.mine || P.from, [P.slit, P.scr[0]]].map((q) => onPic(S, C.eye, C.cam[0], [q[0], q[1], P.z - .1])); return { do: "stroke", s: 1.3, stay: .2, move: true, at: [a, [mix(a[0], b[0], .72), mix(a[1], b[1], .72)]] }; },

  frame(S, time, dt) {
    const gl = S.gl, R = this.R, P = this.set, a = S.w/S.h, tall = S.tall, knob = (k, d) => (S.knob ? S.knob(this, k) : d); this.t += dt; const t = this.t; this.idle += dt; if (this.gone) this.gone += dt; const G = this.gone, tf = this.found ? t - this.found : 0, sy = P.scr[0], zs = P.z + .05;
    // ---- the curtains fall, hang, open, sink into the ink
    const come = smooth(.05, 1.5, t)*(1 - smooth(.55, 1.45, G)), fall = clamp((t - .15)/1.15), hang = (1 - (1 - Math.pow(1 - fall, 2.6)))*3.7 - (G > .38 ? 3.8*Math.pow(clamp((G - .38)/.82), 1.7) : 0), openT = clamp((tf - .18)/1.75), open = openT*openT*(3 - 2*openT), pull = open*(P.scr[1] + P.pull), go = smooth(.35, 2.7, tf)*(1 - smooth(.5, 1.4, G));
    const E = P.e0.map((v, i) => mix(v, P.e1[i], go)), eye = [E[0]*come, mix(.85, E[1], come), E[2]*come], cam = [mix(.30, E[3], come), 1.15]; this.cam = { eye, cam };
    // ---- where the light looks: a heavy lamp, it follows the hand a little late
    const tip = S.tip; if (tip && !this.found) this.to = tip.hand ? this.spot(...tip.hand) : [...(this.mine || P.from)]; else if (!this.touched && !this.found && t > 1.6) {   /* under the fingertip that shows it, it goes along */ this.hint += dt; const k = this.hint; this.to = [mix(P.from[0], P.slit, .42 + .40*Math.sin(k*.62 - 1.2)), sy + .16*Math.sin(k*.91)]; } else if (this.idle > 4 && !this.found) { this.hint += dt; const k = this.hint; this.to[0] += (mix(P.from[0], P.slit, .52 + .38*Math.sin(k*.7)) - this.to[0])*dt; this.to[1] += (sy + .1*Math.sin(k) - this.to[1])*dt; }
    const push = this.key || t < this.late; if (push && !this.found) { this.touched = true; this.to[0] += (P.slit - this.to[0])*Math.min(1, dt*2.2); this.to[1] += (sy - this.to[1])*Math.min(1, dt*2.2); }
    const goal = this.found ? [P.slit, sy] : this.to, was = [...this.at], f = Math.min(1, dt*(this.found ? 9 : 6.5)); this.at = this.at.map((v, i) => v + (goal[i] - v)*f); this.speed += (Math.hypot(this.at[0] - was[0], this.at[1] - was[1])/Math.max(dt, .001) - this.speed)*Math.min(1, dt*8);
    const off = Math.hypot((this.at[0] - P.slit)/(P.scr[1]*.30), (this.at[1] - sy)/(P.scr[1]*.42)); this.glint = Math.max(0, 1 - Math.abs(this.at[0] - P.slit)/(P.wild*2)); if (!this.found && !G && t > 1.9 && this.touched && !tip) { this.dwell = off < 1 ? this.dwell + dt*(this.speed < .6 ? 1 : .35) : Math.max(0, this.dwell - dt); if (this.dwell > .32) { this.found = t; S.step?.(null); this.clack(); } }
    if (this.found && !this.full && tf > 1.9) { this.full = t; S.say?.(SAY[S.lang] || SAY.en); S.step?.(1); }
    // ---- the projector: it starts with a flicker, it ends white
    const f24 = Math.floor(t*24), h24 = Math.sin(f24*91.7)*43758.5, luck = h24 - Math.floor(h24), start = clamp((t - 1.25)/.6), lit = start <= 0 ? 0 : start < 1 ? (luck < start*1.1 ? .35 + .65*start : .05) : 1, end = G ? (G < .34 ? (luck < .45 ? .25 : 1.25) : Math.max(0, 1 - (G - .34)*22)) : 1, white = G ? smooth(.0, .06, G) : t < 1.62 ? 1 - smooth(1.42, 1.62, t) : 0, on = lit*end*(.965 + .035*luck)*knob("bright", 1);
    const lock = tf ? 1 - Math.exp(-6.5*tf)*Math.cos(17*tf) : 0, lamp = P.lamp, F = norm([this.at[0] - lamp[0], this.at[1] - lamp[1], P.z - .1 - lamp[2]]), Rr = norm([F[2], 0, -F[0]]), Uu = [F[1]*Rr[2] - F[2]*Rr[1], F[2]*Rr[0] - F[0]*Rr[2], F[0]*Rr[1] - F[1]*Rr[0]], dist = Math.hypot(this.at[0] - lamp[0], this.at[1] - lamp[1], P.z - .1 - lamp[2]);
    // ---- the film
    if (!this.playing && t > 1.2 && !G) { this.playing = true; R.film.play(); } if (this.playing && this.fresh()) { S.pass(R.copyP, R.pic, { a: R.film }); S.mips(R.pic); }
    // ---- the picture
    const h = this.move(S, t > .3); h[2] *= 1 - come; const bounce = smooth(.35, 1.7, tf), rise = P.seats.map((_, i) => -(P.seat*2.5 + P.lift[i])*(1 - smooth(1.0 + (2 - i)*.22, 2.1 + (2 - i)*.22, tf)*(1 - smooth(.30, .95, G))));
    const V = { eye, cam, aspect: a, P: lamp, F, R: Rr, U: Uu, scr: [P.slit, sy, P.scr[1], zs], wild: P.wild/dist, lock, white, on: on*1.0, film: R.pic, slit: P.slit, zed: P.z, cloth: [pull, P.w, hang, .17*(1 + .5*open)*knob("deep", 1)], sway: .16 + .5*Math.min(1, this.speed*.3) + .8*open*(1 - open)*4, bounce, amb: come*(1 - .6*bounce)*(1.9 - 1.35*smooth(1.4, 2.4, t)), whole: smooth(.1, .8, tf), rows: [...P.seats.map((d) => P.e1[2] + d), P.seat], up4: [...rise.map((v, i) => v + P.lift[i]), 0], hand: h, mirror: R.mirror, amb2: mix(1, .035, come)*(1 - bounce), flat_: mix(1, .42, come), lz: P.z - .06, splash: smooth(.9, 1.25, t)*(1 - smooth(1.4, 2.6, t)) + (G > .4 ? smooth(.4, .6, G)*(1 - smooth(.9, 1.4, G)) : 0), haze: .17*knob("haze", 1)*(tall ? 1.1 : 1) };
    const wall = (flip) => { const W = { ...V, flip }; if (tf || (t > 1.2 && !G) || G) { S.set(R.screenP, W); if (hang < .5 && hang > -.6) gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } if (hang < 3.6 && hang > -3.6) { S.set(R.clothP, W); gl.bindVertexArray(R.net.vao); gl.drawElementsInstanced(gl.TRIANGLES, R.net.n, gl.UNSIGNED_SHORT, 0, 2); gl.bindVertexArray(R.none.vao); } };
    gl.bindVertexArray(R.none.vao); S.onto(R.mirror); gl.clearColor(0, 0, 0, 0); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); wall(1); gl.disable(gl.DEPTH_TEST); S.mips(R.mirror);
    this.lens.begin(); S.set(R.floorP, V); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.DEPTH_TEST); wall(0); if (tf > .9 && rise.some((v) => v > -P.seat*2.4 - P.lift[0])) { S.set(R.seatP, { ...V, flip: 0 }); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, 33); } gl.disable(gl.DEPTH_TEST);
    this.lens.end({ sharp: P.z - eye[2], power: come*1.1, taps: tall ? 12 : 18, wide: .011 });
    if (on > .01 && V.haze > 0) { S.pass(R.airP, R.air, V); S.pass(R.softP, R.mist, { a: R.air }); gl.enable(gl.BLEND); gl.blendEquation(gl.FUNC_ADD); gl.blendFunc(gl.ONE, gl.ONE); S.pass(R.addP, null, { a: R.mist }); gl.disable(gl.BLEND); } this.listen(on, open*(1 - open)*4, G);
  },

  // ---- sound, all made here: the projector's rattle, a sweep of heavy cloth, the end of the reel that slaps
  sound(ctx, to) { this.E?.hush(); const out = ctx.createGain(); out.gain.value = 1.5; out.connect(to); const E = this.E = ears(ctx, out); this.ear = { rattle: E.line("bandpass", 2300, 1.2), belly: E.line("bandpass", 190, 2.4), hum: E.tone(100), hall: E.line("lowpass", 130, .5), cloth: E.line("bandpass", 520, .6) }; this.beat = 0; },
  listen(on, sweep, G) { const E = this.E, a = this.ear; if (!E) return; const T = E.ctx.currentTime, run = on > .1 && !G ? 1 : 0; if (E.ctx.state === "running") { while (this.beat < T + .10) { if (this.beat < T) this.beat = T; const x = this.beat, k = run*.055 + (G && G < .5 ? .10 : 0); for (const [n, v] of [[a.rattle, k], [a.belly, k*2.4]]) { n.g.gain.setValueAtTime(v, x); n.g.gain.setTargetAtTime(v*.12, x + .004, .009); } this.beat += 1/24; } } E.to(a.hum, run*.016, .1); E.to(a.hall, G ? 0 : .05, .3); E.to(a.cloth, sweep*.16 + Math.min(.05, this.speed*.012), .06); a.cloth.k.frequency.setTargetAtTime(380 + 500*sweep, T, .1); },
  clack() { const E = this.E; if (E && E.ctx.state === "running") { E.plip(240, 90, .07, .34); E.plip(1700, 700, .03, .12); E.plip(196, 196.5, 1.2, .07, .20); E.plip(294, 294.6, 1.4, .06, .34); E.plip(392, 392.8, 1.6, .05, .50); } },

  leave(S) { if (!this.gone) this.gone = 1e-6; return new Promise((ok) => { const w = () => { if (this.gone > .5) this.R?.film?.stop(); this.gone >= 1.5 ? ok() : setTimeout(w, 16); }; w(); }); },
  size(S) { const R = this.R; if (!R || !R.clothP) return; this.mirror(S); R.air.free(); R.mist.free(); R.air = S.target(S.w/4, S.h/4); R.mist = S.target(S.w/4, S.h/4); if (this.tall !== S.tall) { this.tall = S.tall; this.set = SET[S.tall ? "tall" : "wide"]; this.lens.free(); this.lens = createLens(S, S.tall ? 2 : 4); this.net(S); const f = this.found; this.enter(S); this.t = 2; if (f) this.found = .01; } },
  free(S) { this.E && this.E.hush(); this.E = null; S = S || this.S; if (!this.R || !S) return; const gl = S.gl; gl.bindVertexArray(null); this.R.film && this.R.film.stop(); this.lens.free(); for (const k in this.R) { const x = this.R[k]; if (!x) continue; if (x.p && x.u) gl.deleteProgram(x.p); else x.free && x.free(); } this.R = null; gl.bindVertexArray(this.was && gl.isVertexArray(this.was) ? this.was : gl.createVertexArray()); },
  test() { return { act: "beam", state: this.gone ? "goes" : this.full ? "whole" : this.found ? "found" : "searches", at: this.at.map((v) => +v.toFixed(2)), progress: this.full ? 1 : this.found ? .8 : +clamp(this.dwell/.32*.5).toFixed(2) }; },
};
