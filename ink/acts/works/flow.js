// MK Downloader. Something heavy hangs over the ink, a whole film deep inside it, and runs down in sixteen thin streams into a phone. Each stream fills its own strip of the picture.
// Press a stream: below your hand it runs dry, above it the ink swells, its strip stands still. Draw along them and all sixteen stand. Let go: each goes on from exactly there, and what was held back comes after. Nothing is lost.
// Units are metres, everything stands in one plane (the pane of the phone), the camera is the sheared one of rest.js. What a stream does is counted in pieces of falling ink (from, to), never drawn by a clock.
import { ROOM, QUAD } from "../stage.js";
import { SEA, seaHand } from "./rest.js";
import { createLens, programs, pictures } from "./lens-a.js";
import { mix, clamp, smooth, dice, ears, onPic } from "./tools-c.js";

const N = 16, MAX = 48, LONG = 12.5, GRAV = 3.4;                     // streams; pieces of ink at once; seconds until it is full when nobody touches it; how fast ink falls here
const SET = { wide: { W: 1.52, H: .76, z: 2.3, yaw: -.10, base: .035, eye: [.80, .100], tip: 1.20, sag: [1.05, .62], r: .0078, grid: [280, 44], half: 2.1 }, tall: { W: 1.05, H: .525, z: 2.9, yaw: -.06, base: .035, eye: [.80, .150], tip: 1.27, sag: [.62, .50], r: .0068, grid: [180, 40], half: 1.15 } };
const RIM = .022, ROUND = .088;
const FILM = new URL("../pictures/flow-film.mp4", import.meta.url).href, FIRST = new URL("../pictures/flow-first.webp", import.meta.url).href;
const SAY = { en: { halt: "Stopped.", stop: (n) => `Stopped at ${n}%.`, on: (n) => `On from ${n}%. Nothing is lost.`, all: "All there. Nothing was lost." }, ar: { halt: "توقّف.", stop: (n) => `توقّف عند ${n}٪.`, on: (n) => `يكمل من ${n}٪. لم يضِع شيء.`, all: "وصل كاملًا. لم يضِع شيء." } };

const PLACE = ROOM + `
uniform vec3 eye, O, U, F; uniform vec2 cam; uniform float aspect, flip, hall;                          // cam: pitch, focal. The plane of the phone: its foot, its right, towards the eye
uniform vec4 box; uniform float lvl[${N}];                                                              // box: half width and height of the screen, its foot, the width of one strip; lvl: how full each strip is
float softbox(vec2 p, vec2 at, vec2 hw, float e, float w){ vec2 d = abs(p - at) - hw; e += w; return (1. - smoothstep(-e, e, d.x))*(1. - smoothstep(-e, e, d.y))*min(1., hw.x/(hw.x + w))*min(1., hw.y/(hw.y + w)); }
vec3 front(vec3 r, float e, float w){ float z = max(dot(r, F), .05); vec2 p = vec2(dot(r, U), r.y)/z; w = min(w, 1.5); return vec3(1., .985, .96)*hall*(softbox(p, vec2(-.74, .80), vec2(.20, .44), .07 + e, w)*3.2 + softbox(p, vec2(-.45, .42), vec2(.34, .46), .42, w)*.45 + softbox(p, vec2(1.35, .25), vec2(.10, .95), .05 + e, w)*1.7 + .003); }
`;
const VERT = `vec4 lay(vec3 w){ if(flip > .5) w.y = -w.y; vec3 d = w - eye; return vec4(2.*cam.y*d.x/aspect, 2.*(cam.y*d.y + cam.x*d.z)/.95, d.z*1.002 - .0801, d.z); }`;
// where in the film a point of the screen lies: the film covers the whole phone, a little of it above and below is cut
const PIC = `uniform sampler2D film; vec2 pic(vec2 p){ vec2 h = box.xy; return vec2(p.x/h.y*.4593, (p.y - box.z - h.y)/h.y)*.5 + .5; }`;

// ---- the heavy thing above: a ceiling of ink that sags, with one small cone for each stream
const HANG = `uniform vec4 mass; uniform float time, tips[${N}];                                          // mass: how heavy, its width, its depth, the height of its lowest point; tips: how far each cone is drawn out
float under(vec2 p){ float s = mass.x*exp(-p.x*p.x/(mass.y*mass.y) - p.y*p.y/(mass.z*mass.z)), y = mass.w + .34*(1. - s) + .010*(noise(p*3.1 + vec2(time*.16, 0.)) - .5)*2. + .10*max(0., abs(p.y) - .25); float k = (p.x + box.x)/box.w - .5; int c = int(clamp(floor(k + .5), 0., ${N - 1}.)); for(int i = max(c - 1, 0); i <= min(c + 1, ${N - 1}); i++){ vec2 d = p - vec2((float(i) + .5)*box.w - box.x, 0.); float l = length(d*vec2(1., .8)); y -= tips[i]*(.72*exp(-l/.0165) + .28*exp(-l*l/.0034)); } return y; }`;
const HANGVS = `#version 300 es
precision highp float; layout(location = 0) in vec2 g; ${"$PLACE"} ${VERT} ${HANG} uniform vec2 wide; out vec2 at; out vec3 world;
void main(){ at = vec2(g.x*wide.x, g.y*abs(g.y)*wide.y); world = O + U*at.x - F*at.y; world.y = under(at); gl_Position = lay(world); }`;
const HANGFS = PLACE + PIC + HANG + `in vec2 at; in vec3 world; out vec4 o; void main(){ float e = .0015, h = under(at); vec2 g = vec2(under(at + vec2(e, 0.)) - under(at - vec2(e, 0.)), under(at + vec2(0., e)) - under(at - vec2(0., e)))/(2.*e); vec3 n = normalize(U*g.x - F*g.y - vec3(0., 1., 0.)), v = normalize(eye - world); if(dot(n, v) < .02) n = normalize(n + v*(.05 - dot(n, v))); float nv = max(dot(n, v), 0.); vec3 r = reflect(-v, n);
  float s = mass.x*exp(-at.x*at.x/(mass.y*mass.y) - at.y*at.y/(mass.z*mass.z)); vec2 f = vec2(at.x/(mass.y*2.1), at.y/(mass.z*1.7) - .12) + .5 - vec2(dot(n, U), dot(n, -F))*.16 + .03*(vec2(noise(at*4. + time*.12), noise(at*4. - time*.10 + 7.)) - .5); vec3 deep = (textureLod(film, f, 1.4).rgb*.72 + textureLod(film, f, 4.5).rgb*.28)*smoothstep(.10, .95, s)*pow(nv, 1.35)*hall;
  float cone = smoothstep(.3, 1.6, length(g)); vec3 c = deep*(.95 + 1.2*cone); c += front(r, .05, length(fwidth(r))*.6)*fresnel(nv, .05)*5.; c += textureLod(film, vec2(.5), 8.).rgb*max(-r.y, 0.)*fresnel(nv, .05)*1.2*lvl[${N/2}]*hall; o = vec4(c*exp(-max(at.y, 0.)*1.1), world.z - eye.z); }`;

// ---- the phone: a hollow slab of glass in a steel rim. part 0: what is in it, 1: the rim, which lies over the streams
const PHONEVS = `#version 300 es
precision highp float; ${"$PLACE"} ${VERT} out vec2 p; out vec3 world; void main(){ vec2 g = vec2(gl_VertexID & 1, gl_VertexID >> 1)*2. - 1.; p = vec2(g.x*(box.x + ${RIM + .02}), box.z + box.y + g.y*(box.y + ${RIM + .02})); world = O + U*p.x + vec3(0., p.y, 0.); gl_Position = lay(world); }`;
const PHONE = PLACE + PIC + `in vec2 p; in vec3 world; out vec4 o; uniform float deep, damp, part, whole, time, stir[${N}];     // whole: the walls between the strips are gone; stir: how hard the ink falls in
float slab(vec2 q, vec2 h, float r){ vec2 d = abs(q) - h + r; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - r; }
float body(vec2 q){ float d = slab(q, box.xy + ${RIM}, ${ROUND + RIM}); vec2 b = abs(vec2(abs(q.x + box.x - .47) - .085, q.y - box.y - ${RIM})) - vec2(.058, .0085); return min(d, length(max(b, 0.)) + min(max(b.x, b.y), 0.) - .002); }   // the two keys on its edge
void main(){ if(world.y < 0.) discard; vec2 q = p - vec2(0., box.z + box.y); float d = body(q), in_ = slab(q, box.xy, ${ROUND}), px = fwidth(in_); if(deep > .5){ if(d > 0.) discard; o = vec4(0., 0., 0., world.z - eye.z); return; } vec3 v = normalize(eye - world); float isle = slab(q - vec2(-box.x + .058, 0.), vec2(.034, .112), .034);
  float ring = smoothstep(px, 0., d)*smoothstep(-px, px, in_); if(part > .5){ float eyeA = smoothstep(px, -px, isle); if(eyeA > .01){ vec2 l = q - vec2(-box.x + .058, .070); float lr = length(l); vec3 c = vec3(.0016) + vec3(.05, .055, .075)*exp(-pow((lr - .017)/.003, 2.))*.35*hall + vec3(.5)*exp(-dot(l - vec2(-.005, .006), l - vec2(-.005, .006))/.00001)*.4*hall; o = vec4(c*eyeA, eyeA); return; } if(ring < .01) discard; vec2 g = normalize(vec2(slab(q + vec2(.002, 0.), box.xy, ${ROUND}) - slab(q - vec2(.002, 0.), box.xy, ${ROUND}), slab(q + vec2(0., .002), box.xy, ${ROUND}) - slab(q - vec2(0., .002), box.xy, ${ROUND})) + 1e-6); float k = clamp(in_/${RIM}, 0., 1.), b = (k - .5)*2.; vec3 n = normalize(F + (U*g.x + vec3(0., g.y, 0.))*(b*abs(b)*1.5)), r = reflect(-v, n); vec3 c = front(r, .10, length(fwidth(r))*.4)*vec3(.62, .64, .67)*(.42 + .58*fresnel(max(dot(n, v), 0.), .2)); c += textureLod(film, clamp(pic(p), 0., 1.), 5.5).rgb*.16*(1. - k)*hall; c += vec3(1., .985, .96)*.8*exp(-world.y*world.y/.00002)*hall*damp; o = vec4(c*ring, ring); return; }
  if(in_ > px) discard; float fx = (p.x + box.x)/box.w, i = clamp(floor(fx), 0., ${N - 1}.), x = (fx - i)*2. - 1.; int c = int(i); float L = lvl[c], st = stir[c], sep = 1. - whole, up = box.z + 2.*box.y*L + sep*st*(.0035*sin(x*5. + time*13. + i) + .0025*sin(time*21. + i*2.)) + sep*.004*(x*x - .4)*step(.002, L), y = p.y - up, a = smoothstep(px, -px, y);
  float w = smoothstep(.72, 1., abs(x))*sep; vec2 s = pic(p) + vec2(-x*abs(x)*.016*sep, 0.); float near = exp(y*16.)*st*sep; s += (vec2(noise(p*vec2(60., 26.) + vec2(i*7., time*3.)), noise(p*vec2(50., 30.) + vec2(i*3., 9. - time*3.))) - .5)*(.05*near + .006*st*sep); vec3 f = textureLod(film, s, 2.5*near).rgb;
  vec3 full = f*(1.35 + .25*whole)*(1. - .80*w*w) + f*sep*.35*smoothstep(.55, .0, abs(x + .35))*.6; full += (f*1.6 + .10)*exp(-y*y/(.0035*.0035))*sep;
  vec3 empty = vec3(.0025, .003, .0035) + textureLod(film, vec2(s.x, .5), 6.).rgb*(.20*exp(-max(y, 0.)*9.)*step(.004, L) + .012) + vec3(.030)*(smoothstep(.90, 1., abs(x))*.5 + smoothstep(.12, .0, abs(x + .62))*.35)*hall; vec3 c3 = mix(empty, full, a)*hall; vec3 r = reflect(-v, F); c3 += front(normalize(r + U*.012*(noise(p*3.) - .5)), .02, .0)*.05*fresnel(max(dot(F, v), 0.), .04)*6.; c3 *= smoothstep(0., -.012, in_)*.35 + .65; c3 += vec3(1., .985, .96)*(.55*exp(-world.y*world.y/.000016)*(.4 + .6*noise(vec2(p.x*7., time*1.4))) + .05*exp(-world.y*9.)*noise(vec2(p.x*34., world.y*2.5 + time*.9)))*damp; o = vec4(c3, 1.); }`;

// ---- the streams. a: place, upper end, lower end, how much is held back; k: what the ends are (0 hangs on the cone or falls into the full strip, 1 loose, 2 held by the hand), the length already fallen
const RUNVS = `#version 300 es
precision highp float; layout(location = 0) in vec4 a; layout(location = 1) in vec4 k; uniform float rad; ${"$PLACE"} ${VERT} out vec2 q; flat out vec4 A, K; out vec3 world;
void main(){ A = a; K = k; float up = a.y + (k.x < .5 ? .004 : 0.), lo = a.z - (k.y > .5 ? rad*2.6 : 0.), y = mix(lo, up, float(gl_VertexID >> 1)/20.), w = rad*(4.4 + 2.2*a.w); q = vec2((float(gl_VertexID & 1)*2. - 1.)*w, y); world = O + U*(a.x + q.x) + vec3(0., y, 0.); gl_Position = lay(world); if(a.y <= a.z) gl_Position = vec4(2., 2., 2., 1.); }`;
const RUN = PLACE + PIC + `in vec2 q; flat in vec4 A, K; in vec3 world; out vec4 o; uniform float deep, rad, time, tip;
float R(float y){ float r = rad*(.66 + .34*exp(-max(tip - y, 0.)*3.)), id = A.x*91.; r *= 1. + .10*sin(y*61. + time*24. + id)*smoothstep(0., .5, tip - y) + .07*sin(y*23. + time*15. + id*2.); if(K.x < .5) r += rad*2.6*exp(-(A.y - y)/.010); else r *= smoothstep(-.001, .055, A.y - y);
  float d = y - A.z; if(K.y > 1.5){ float s = rad*(1.3 + 1.5*A.w); r += s*exp(-pow((d - s*.9)/(s*1.7), 2.)); r *= sqrt(clamp(d/(rad*1.4) + .001, 0., 1.)); } else if(K.y > .5){ float b = rad*2.05, z = (d - .0)/b; r = z < 0. ? b*sqrt(max(1. - z*z, 0.)) : max(r, b*exp(-z*z*.30)); } else r += rad*1.1*exp(-max(d, 0.)/.006); return max(r, 0.); }
void main(){ if(world.y < 0.) discard; float r = R(q.y), e = fwidth(q.x), a = smoothstep(r + e*.6, r - e*.6, abs(q.x)); if(a <= .002) discard; if(deep > .5){ if(a < .04) discard; o = vec4(0., 0., 0., world.z - eye.z); return; } float x = clamp(q.x/max(r, 1e-5), -1., 1.), z = sqrt(max(1. - x*x, 0.)), dy = (R(q.y + .001) - R(q.y - .001))/.002; vec3 n = normalize(U*x - vec3(0., dy, 0.) + F*z), v = normalize(eye - world);
  float u = (A.x + box.x)/box.w; vec2 f = vec2((u - x*.42)/${N}., .5 + .46*sin(q.y*2.3 + time*1.9 + A.x*3.)); vec3 c = textureLod(film, f, 1.6).rgb*(.10 + 1.45*z*z)*mix(.75, 1.25, noise(vec2(A.x*50., q.y*26. + time*17.))); vec3 rf = reflect(-v, n); c += min(front(rf, .06, .16), 2.)*fresnel(max(dot(n, v), .24), .05)*5.; c += vec3(1., .985, .96)*(.55*exp(-pow((x + .50)/.13, 2.)) + .12*exp(-pow((x - .70)/.09, 2.)))*smoothstep(1., 3., r/e); o = vec4(c*hall*a, a); }`;

// ---- the sea under it, with everything in its mirror
const SEAFS = PLACE.replace("uniform float aspect, flip, hall;", "uniform float flip, hall;") + SEA + `in vec2 uv; out vec4 o; uniform vec4 rings[4]; uniform sampler2D mirror; uniform float amb, flat_, lz;
vec2 swell(vec2 p){ vec2 s = vec2(0.); for(int i = 0; i < 4; i++){ vec4 r = rings[i]; if(r.w <= .001) continue; vec2 d = p - r.xy; float l = length(d) + 1e-4, x = l - r.z*.85 - .02, w = .035 + r.z*.13; s += d/l*r.w*exp(-x*x/(w*w))*sin(x*46./(1. + r.z*2.2))/(1. + r.z*2.2); } return s; }
vec2 seen(vec3 x){ float w = max(x.z - eye.z, .05); return vec2((x.x - eye.x)*cam.y/aspect, ((x.y - eye.y)*cam.y + cam.x*w)/.95)/w + .5; }
void main(){ vec2 q = (uv - .5)*vec2(aspect, 1.); vec3 d = normalize(vec3(q.x, q.y*.95 - cam.x, cam.y)); if(d.y > -.004){ o = vec4(0., 0., 0., 40.); return; } float t = -eye.y/d.y; vec2 p = eye.xz + d.xz*t; vec3 n = seaN(p, t); n.xz = n.xz*flat_ + swell(p); n = normalize(n); vec3 r = reflect(d, n); r.y = abs(r.y) + 1e-4; float soft = .015 + t*.010 + (1. - amb)*.30, c = max(dot(n, -d), 0.); vec3 col = room(r, soft)*amb;
  if(p.y < lz && r.z > .02){ vec3 x = vec3(p.x, 0., p.y) + r*((lz - p.y)/r.z); vec2 m = seen(vec3(x.x, -x.y, lz)), k = smoothstep(vec2(.5), vec2(.46), abs(m - .5)); col += textureLod(mirror, m, .6 + t*.7).rgb*k.x*k.y*2.2; } o = vec4(col*fresnel(c, .045)*exp(-t*.045), t*d.z); }`;
const COPY = `in vec2 uv; out vec4 o; uniform sampler2D a; void main(){ o = vec4(texture(a, uv).rgb, 1.); }`;

export default {
  id: "flow", work: "mk-downloader", gesture: { en: "stop it, let go", ar: "أوقفه ثم اتركه" }, href: "https://mohamed3042.github.io/mk-downloader-site/",
  words: { en: ["MK Downloader", "Downloads big files. Carries on after a stop."], ar: ["MK Downloader", "ينزّل الملفات الكبيرة، ويكمل بعد التوقّف."] },
  steps: { en: ["Press and hold a stream.", "Let go. It carries on from there."], ar: ["اضغط مطوّلًا على أحد الخيوط.", "اتركه، فيكمل من المكان نفسه."] },
  open: { en: "See the app", ar: "شاهد التطبيق" },
  knobs: { quick: { en: "How fast it runs", ar: "سرعة الجريان", min: .6, max: 1.8, step: .1, is: 1 }, thick: { en: "How thick the streams are", ar: "سُمك الخيوط", min: .7, max: 1.6, step: .1, is: 1 }, heavy: { en: "How low the ink hangs", ar: "مقدار تدلّي الحبر", min: .6, max: 1.3, step: .05, is: 1 } },
  get demo() { const T = innerHeight > innerWidth; return T ? [[3.1, .36, .32, "down"], [4.0, .36, .32, "up"], [4.7, .04, .30, "down"], [5.7, .97, .33, "move"], [6.9, .95, .33, "move"], [7.0, .95, .33, "up"], [12.8, .6, .5, "move"]] : [[3.1, .40, .32, "down"], [4.0, .40, .32, "up"], [4.7, .27, .30, "down"], [5.7, .74, .33, "move"], [6.9, .73, .33, "move"], [7.0, .73, .33, "up"], [12.8, .6, .5, "move"]]; },
  still: 6.6,

  async load(S) {
    this.free(S); const gl = S.gl, R = this.R = {}; this.S = S; this.was = gl.getParameter(34229); this.set = SET[S.tall ? "tall" : "wide"]; this.tall = S.tall; this.lens = createLens(S, S.tall ? 2 : 4); this.move = seaHand(); R.mirror = S.target(S.w/2, S.h/2, { mips: true }); R.pic = S.target(720, 330, { mips: true });
    R.none = this.array(gl); this.grid(S); { const vao = gl.createVertexArray(), buf = gl.createBuffer(); this.data = new Float32Array(MAX*8); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, this.data.byteLength, gl.DYNAMIC_DRAW); [0, 1].forEach((i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 32, i*16); gl.vertexAttribDivisor(i, 1); }); R.runs = { vao, buf, free() { gl.deleteVertexArray(vao); gl.deleteBuffer(buf); } }; gl.bindVertexArray(R.none.vao); }
    const put = (s) => s.replace("$PLACE", () => PLACE.slice(PLACE.indexOf("uniform vec3 eye"), PLACE.indexOf("float softbox")) + String.fromCharCode(10)), noise_ = ROOM.slice(0, ROOM.indexOf("float fbm")), tri = (p, n = 3, how = gl.TRIANGLES) => { S.set(p, {}); gl.drawArrays(how, 0, n); }, both = (n, how) => [(p) => { S.onto(R.mirror); tri(p, n, how); }, (p) => { this.lens.begin(); tri(p, n, how); }];
    const all = await programs(S, { copy: [COPY, QUAD, (p) => S.pass(p, R.pic, {})], sea: [SEAFS, QUAD, (p) => { this.lens.begin(); tri(p); }], hang: [HANGFS, put(HANGVS).replace("precision highp float;", "precision highp float;" + noise_), both()], phone: [PHONE, put(PHONEVS), both(4, gl.TRIANGLE_STRIP)], run: [RUN, put(RUNVS), both(4, gl.TRIANGLE_STRIP)], ...this.lens.list() }, "flow");
    this.lens.take(all); for (const k of ["copy", "sea", "hang", "phone", "run"]) R[k] = all[k]; R.first = await S.picture(FIRST); R.film = S.film(FILM); this.fresh = pictures(R.film, 30); this.enter(S);
  },
  array: (gl) => { const vao = gl.createVertexArray(); return { vao, free() { gl.deleteVertexArray(vao); } }; },
  grid(S) {   // the ceiling as a net: fine across, where the streams hang, coarser into the depth
    const gl = S.gl, R = this.R, [a, b] = this.set.grid, v = [], x = []; for (let j = 0; j <= b; j++) for (let i = 0; i <= a; i++) v.push(i/a*2 - 1, j/b*2 - 1); for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) { const p = j*(a + 1) + i, q = p + a + 1; x.push(p, p + 1, q, q, p + 1, q + 1); }
    R.net && R.net.free(); const vao = gl.createVertexArray(), B = [gl.createBuffer(), gl.createBuffer()]; gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, B[0]); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, B[1]); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(x), gl.STATIC_DRAW); gl.bindVertexArray(R.none.vao); R.net = { vao, n: x.length, free() { gl.deleteVertexArray(vao); B.forEach((b) => gl.deleteBuffer(b)); } };
  },
  enter(S) { this.E?.still();
    const R = this.R; if (R) { S.pass(R.copy, R.pic, { a: R.first }); S.mips(R.pic); }
    const rnd = this.rnd = dice(23), P = this.set, w = (P.W - 2*RIM)/N; this.w = w;
    this.runs = Array.from({ length: N }, (_, i) => ({ x: (i + .5)*w - N*w/2, lvl: 0, fast: .90 + .2*rnd(), held: 0, at: 0, back: 0, out: 0, tip: .0, stir: 0, let: 0, wait: 1.25 + .75*rnd(), pieces: [] }));
    Object.assign(this, { t: 0, hold: null, holds: 0, first: 0, told: 0, full: 0, last: 0, gone: 0, idle: 0, hint: 0, rush: 1, rings: [], ringAt: 0, whole: 0, playing: false, stopped: 0, said: "" }); if (this.R?.film?.el) { this.R.film.stop(); this.R.film.el.currentTime = 0; } this.tap = null;
  },
  ring(x, a) { const P = this.set; this.rings[this.ringAt++ % 4] = [Math.cos(P.yaw)*x, P.z + Math.sin(P.yaw)*x - .02, 0, a]; },
  share() { return this.runs.reduce((s, r) => s + r.lvl, 0)/N; },
  top() { const P = this.set; return P.base + P.H; }, level(r) { const P = this.set; return P.base + RIM + (P.H - 2*RIM)*r.lvl; },

  // ---- the hand: where on the plane of the phone it is
  at(x, y) { const C = this.cam; if (!C) return null; const S = this.S, d = [(x - .5)*S.w/S.h, (.5 - y)*.95 - C.cam[0], C.cam[1]], n = C.F, a = C.eye.map((v, i) => v - C.O[i]), t = -(a[0]*n[0] + a[1]*n[1] + a[2]*n[2])/(d[0]*n[0] + d[1]*n[1] + d[2]*n[2]), p = a.map((v, i) => v + d[i]*t); return [p[0]*C.U[0] + p[2]*C.U[2], p[1]]; },
  close(x0, x1, y) { const reach = this.w*(this.tall ? .85 : .62), lo = Math.min(x0, x1) - reach, hi = Math.max(x0, x1) + reach; let near = null, n = 0; for (const r of this.runs) { if (!near || Math.abs(r.x - x1) < Math.abs(near.x - x1)) near = r; if (r.x > lo && r.x < hi) { n += this.stop(r, y); } } if (!n && near && Math.abs(near.x - x1) < this.w*2.5) this.stop(near, y); },
  stop(r, y) { r.let = 0; if (r.held || r.lvl >= 1) return 0; r.held = 1e-6; r.at = clamp(y, this.top() + .05, this.tipY(r) - .05); this.squeak(r); return 1; },
  hand(S, e) {
    if (this.gone) return; this.idle = 0; this.hint = 0; const key = !!e.key;
    if (e.type === "down") { if (this.full) { this.tap = { x: e.x, y: e.y, t: this.t }; return; } this.t = Math.max(this.t, 1.1); const p = this.at(e.x, e.y); this.hold = { x: p ? p[0] : 0, t: this.t, key }; if (key) { const y = mix(this.top(), this.set.tip, .55); this.runs.forEach((r) => this.stop(r, y)); } else if (p) this.close(p[0], p[0], p[1]); }
    else if (e.type === "move" && this.hold && S.hand.down && !this.hold.key) { const p = this.at(e.x, e.y); if (p) { this.close(this.hold.x, p[0], p[1]); for (const r of this.runs) if (r.held && Math.abs(r.x - p[0]) < this.w*.8) r.at += (clamp(p[1], this.top() + .05, this.tipY(r) - .05) - r.at)*.5; this.hold.x = p[0]; } }
    else if (e.type === "up") { const D = this.tap; this.tap = null; if (this.full && D && this.t - this.full > 1.2 && this.t - D.t < .4 && Math.hypot(e.x - D.x, e.y - D.y) < .03 && S.go && !key) return S.go(this.href); if (this.hold) this.open_(S); }
  },
  open_(S) {   // let go: from the hand outwards they fall again
    const h = this.hold; this.hold = null; const L = this.runs.filter((r) => r.held); if (!L.length) return; L.forEach((r) => { r.let = this.t + .02 + Math.abs(r.x - h.x)/this.w*.016; }); if (L.length > 5) this.rush = 2.15; else this.rush = Math.max(this.rush, 1.25); const n = Math.round(this.share()*100); if (this.told >= 1) { S.say?.((SAY[S.lang] || SAY.en).on(n)); S.step?.(null); this.told = 2; } this.said = null;
  },
  tipY(r) { return this.set.tip + .34*(1 - this.m*Math.exp(-r.x*r.x/(this.set.sag[0]**2))) - r.tip; },

  // pressing and holding stops a stream, and so does a sweep to the side: a flick up or down leads on
  takes: () => false,

  // the fingertip on the picture (ghost.js)
  hintAt(S, step) { const C = this.cam; if (step || !C || this.full || this.gone || this.hold || this.t < 1.4) return null; const r = this.runs.reduce((m, q) => (Math.abs(q.x - .06) < Math.abs(m.x - .06) ? q : m)); return { do: "hold", at: [onPic(S, C.eye, C.cam[0], [C.O[0] + C.U[0]*r.x, C.O[1] + mix(this.top(), this.set.tip, .55), C.O[2] + C.U[2]*r.x])] }; },

  frame(S, time, dt) {
    const gl = S.gl, R = this.R, P = this.set, H = S.hand, a = S.w/S.h, tall = S.tall, knob = (k, d) => (S.knob ? S.knob(this, k) : d); this.t += dt; this.idle += dt; const t = this.t; if (this.gone) this.gone += dt; const G = this.gone;
    // ---- it comes: the ink above sinks, the phone rises; it goes: the other way round
    const come = smooth(.05, 1.35, t)*(1 - smooth(.35, 1.35, G)), rise = (1 - Math.pow(1 - clamp((t - .2)/1.2), 3))*(1 - smooth(.15, 1.05, G)), near = smooth(.2, 1.8, this.whole ? t - this.full : 0)*(1 - smooth(0, .8, G)), share = this.share();
    this.m = smooth(.1, 1.5, t)*(1 - smooth(0, .7, G))*mix(1, .16, Math.pow(share, 1.2))*knob("heavy", 1);
    const E0 = [0, P.eye[0] - .10*near, .28*near*(tall ? .55 : 1)], eye = [0, mix(.85, E0[1], come), mix(0, E0[2], come)], cam = [mix(.30, P.eye[1] + .012*near, come), 1.15], U = [Math.cos(P.yaw), 0, Math.sin(P.yaw)], F = [Math.sin(P.yaw), 0, -Math.cos(P.yaw)], O = [0, -(1 - rise)*(P.H + .1), P.z]; this.cam = { eye, cam, U, F, O };
    if (rise < .97 && !G && t > .15 && Math.floor(t*5) !== this.r1) { this.r1 = Math.floor(t*5); this.ring((this.rnd() - .5)*P.W, .10); } if (G > .2 && G < .8 && Math.floor(G*5) !== this.r2) { this.r2 = Math.floor(G*5); this.ring((this.rnd() - .5)*P.W, .10); } for (const x of this.rings) x[2] += dt;
    // ---- nobody touches it: one stream stops by itself, and goes on
    if (!this.hold && !this.holds && !this.full && this.idle > 3.6) { this.hint += dt; const k = this.hint % 4.2, n = [6, 10, 4, 12][Math.floor(this.hint/4.2) % 4], r = this.runs[n]; if (k < 1.0 && !r.held && r.lvl < .97) { r.held = 1e-6; r.at = mix(this.top(), P.tip, .5); r.let = t + 1.0; } }
    // ---- sixteen streams
    const pace = knob("quick", 1)*this.rush/LONG, D = this.data; let n = 0, held = 0, hits = 0; const piece = (x, y0, y1, k0, k1, back) => { if (n < MAX) { D.set([x, y0, y1, back, k0, k1, 0, 0], n*8); n++; } };
    for (const r of this.runs) {
      const lev = this.level(r), run = !this.full && r.lvl < 1 && !G && t > r.wait; r.tip += ((run ? .050 + .022*r.back : r.lvl >= 1 || G ? 0 : .02) - r.tip)*Math.min(1, dt*6); const y0 = this.tipY(r); if (r.let && t >= r.let) { r.let = 0; r.held = 0; const p = r.pieces[0]; if (p && p.on) p.v = .5 + .9*r.back; this.plop(r); }
      if (r.held) { r.held += dt; held++; r.back = Math.min(1, r.back + dt*.9); r.out += pace*r.fast*dt*(t > r.wait ? 1 : 0); }
      let first = r.pieces[0]; if (run && (!first || !first.on)) { first = { on: true, a: y0, b: y0 - .001, v: 0, va: 0, land: false }; r.pieces.unshift(first); }
      if (first && first.on && !run) { first.on = false; first.va = .1; }
      if (r.held && first && first.on && first.b < r.at - .002 && !first.stuck) { r.pieces.splice(1, 0, { on: false, a: r.at, b: first.b, v: first.v, va: .05, land: first.land }); first.b = r.at; first.v = 0; first.land = false; first.stuck = true; } if (!r.held && first) first.stuck = false; if (r.held && first && first.stuck) first.b = r.at;
      let fed = false; for (const p of r.pieces) { if (p.on) p.a = y0; else { p.va += GRAV*dt; p.a -= p.va*dt; } if (!p.land && !p.stuck) { p.v += GRAV*dt; let b = p.b - p.v*dt; if (p.on && r.held && b <= r.at) { b = r.at; p.stuck = true; p.v = 0; } if (b <= lev) { b = lev; p.land = true; r.stir = 1; hits++; } p.b = b; } if (p.land) { p.b = lev; fed = true; } }
      r.pieces = r.pieces.filter((p) => p.on || p.a > Math.max(lev, p.b) + .002); if (!r.held) r.back = Math.max(0, r.back - dt*1.3);
      if (fed && r.lvl < 1) { const more = Math.min(r.out, dt*.55*(.3 + r.out*2)); r.out -= more; r.lvl = Math.min(1, r.lvl + pace*r.fast*dt + more); } r.stir += ((fed && r.lvl < 1 ? .55 + 4*Math.min(.1, r.out) : 0) - r.stir)*Math.min(1, dt*(fed ? 5 : 3.2));
      for (const p of r.pieces) piece(r.x, p.a, p.b, p.on ? 0 : 1, p.land ? 0 : p.stuck ? 2 : 1, p.stuck ? r.back : 0);
    }
    this.held = held; this.flow = this.runs.filter((r) => r.stir > .2).length;
    // ---- what is said, and when
    if (this.hold && held && t - this.hold.t > .3) { if (this.told < 1) S.step?.(1); if (this.told !== 1) { this.told = 1; S.step?.(1); } this.holds = Math.max(this.holds, held); const W = SAY[S.lang] || SAY.en, s = this.flow === 0 ? W.stop(Math.round(share*100)) : this.said || W.halt; if (held > N*.8 && s !== this.said) { this.said = s; S.say?.(s); } }
    if (!this.full && share >= .9999) { this.full = t; this.whole = 1e-6; this.hold = null; this.ding(); S.say?.((SAY[S.lang] || SAY.en).all); S.step?.(2); } if (this.whole) this.whole = Math.min(1, this.whole + dt/.9);
    // ---- the film: it stands in the ink above from the first moment; when all of it is in the phone it plays
    if (!this.playing && this.full && !G) { this.playing = true; R.film.play(); } if (this.playing && this.fresh()) { S.pass(R.copy, R.pic, { a: R.film }); S.mips(R.pic); }
    // ---- the picture
    const rings = new Float32Array(16); this.rings.forEach((x, i) => rings.set([x[0], x[1], x[2], (x[2] > 2.6 ? 0 : x[3]*(1 - smooth(1.2, 2.6, x[2])))*(G ? 1 - smooth(.9, 1.35, G) : 1)], i*4)); const h = this.move(S, !!G || t > .4); h[2] *= 1 - come;
    const V = { eye, cam, aspect: a, O, U, F, hall: smooth(.15, 1.0, t)*(1 - smooth(.45, 1.15, G)), box: [P.W/2 - RIM, P.H/2 - RIM, P.base + RIM, this.w], lvl: this.runs.map((r) => r.lvl), tips: this.runs.map((r) => r.tip), stir: this.runs.map((r) => r.stir), film: R.pic, mass: [this.m, ...P.sag, P.tip], wide: [P.half, 1.25], whole: smooth(0, 1, this.whole), rad: P.r*knob("thick", 1), tip: P.tip + .1, rings, hand: h, mirror: R.mirror, amb: mix(1, .05, come), damp: rise < .985 ? (1 - smooth(.7, .985, rise))*smooth(0, .2, rise) : 0, flat_: mix(1, .45, come), lz: P.z };
    gl.bindBuffer(gl.ARRAY_BUFFER, R.runs.buf); if (n) gl.bufferSubData(gl.ARRAY_BUFFER, 0, D, 0, n*8); const over = (on) => { if (on) { gl.enable(gl.BLEND); gl.blendEquation(gl.FUNC_ADD); gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); } else gl.disable(gl.BLEND); };
    const thing = (flip) => { const W = { ...V, flip, deep: 0 }; S.set(R.hang, W); gl.bindVertexArray(R.net.vao); gl.drawElements(gl.TRIANGLES, R.net.n, gl.UNSIGNED_SHORT, 0); gl.bindVertexArray(R.none.vao); if (rise > .01) { S.set(R.phone, { ...W, part: 0 }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } over(true); if (n) { S.set(R.run, W); gl.bindVertexArray(R.runs.vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 42, n); gl.bindVertexArray(R.none.vao); } if (rise > .01) { S.set(R.phone, { ...W, part: 1 }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } over(false); if (flip) return;
      gl.colorMask(false, false, false, true); if (n) { S.set(R.run, { ...W, deep: 1 }); gl.bindVertexArray(R.runs.vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 42, n); gl.bindVertexArray(R.none.vao); } if (rise > .01) { S.set(R.phone, { ...W, deep: 1 }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } gl.colorMask(true, true, true, true); };
    gl.bindVertexArray(R.none.vao); S.onto(R.mirror); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); thing(1); S.mips(R.mirror);
    this.lens.begin(); S.set(R.sea, { ...V, flip: 0 }); gl.drawArrays(gl.TRIANGLES, 0, 3); thing(0); this.lens.end({ sharp: P.z - eye[2], power: come*1.5, taps: tall ? 16 : 26, wide: .012 }); this.listen(held, hits, share);
  },

  // ---- sound, all made here: the trickle of the streams, brighter the fuller the phone is, as a bottle sings; silence when all are held; a drop when one starts again
  sound(ctx, to) { this.E?.hush(); const out = ctx.createGain(); out.gain.value = 2.2; out.connect(to); const E = this.E = ears(ctx, out); this.ear = { run: E.line("bandpass", 900, 2.2), fizz: E.line("highpass", 3600, .5), sing: E.line("bandpass", 420, 16), low: E.tone(48), air: E.line("lowpass", 150, .5) }; },
  listen(held, hits, share) { const E = this.E, a = this.ear; if (!E) return; const q = this.gone ? 0 : 1, f = this.flow/N*q, T = E.ctx.currentTime; E.to(a.run, f*.16, .05); a.run.k.frequency.setTargetAtTime(650 + 900*share, T, .2); E.to(a.fizz, f*.018, .05); E.to(a.sing, f*.55, .06); a.sing.k.frequency.setTargetAtTime(300*Math.pow(3.4, share), T, .15); E.to(a.low, (held/N*.12 + .02)*q*(this.full ? .2 : 1), .15); E.to(a.air, .03*q, .3); if (hits && E.ctx.state === "running") E.plip(500 + 700*share, 900 + 1400*share, .05, Math.min(.12, .03*hits)); },
  squeak(r) { const E = this.E; if (E && E.ctx.state === "running") E.plip(240 + 300*(r.x + 1), 120, .07, .06); }, plop(r) { const E = this.E; if (E && E.ctx.state === "running") E.plip(180, 420 + 200*r.lvl, .08, .07); }, ding() { const E = this.E; if (E && E.ctx.state === "running") { E.plip(620, 1900, .09, .20); E.plip(330, 332, .9, .06, .06); E.plip(495, 497, 1.1, .05, .12); } },

  leave(S) { if (!this.gone) { this.gone = 1e-6; this.hold = null; this.R.film.stop(); } return new Promise((ok) => { const w = () => (this.gone >= 1.45 ? ok() : setTimeout(w, 16)); w(); }); },
  size(S) { const R = this.R; if (!R) return; R.mirror.free(); R.mirror = S.target(S.w/2, S.h/2, { mips: true }); if (this.tall !== S.tall) { this.tall = S.tall; this.set = SET[S.tall ? "tall" : "wide"]; this.lens.free(); this.lens = createLens(S, S.tall ? 2 : 4); this.grid(S); const old = this.runs.map((r) => r.lvl), t = this.t; this.enter(S); this.t = Math.max(t, 1.5); this.runs.forEach((r, i) => { r.lvl = old[i]; }); } },
  free(S) { this.E && this.E.hush(); this.E = null; S = S || this.S; if (!this.R || !S) return; const gl = S.gl; gl.bindVertexArray(null); this.R.film && this.R.film.stop(); this.lens.free(); for (const k in this.R) { const x = this.R[k]; if (!x) continue; if (x.p && x.u) gl.deleteProgram(x.p); else x.free && x.free(); } this.R = null; gl.bindVertexArray(this.was && gl.isVertexArray(this.was) ? this.was : gl.createVertexArray()); },
  test() { return { act: "flow", state: this.gone ? "goes" : this.full ? "full" : this.held ? "held" : "runs", held: this.held || 0, full: +this.share().toFixed(3), progress: +this.share().toFixed(2) }; },
};
