// Act 5, Loose End. A black knitted cloth rises out of the sea, the film stands behind it. One thread hangs out. Pull it: stitch after stitch pops, row after row,
// and once the first row is gone it runs by itself. What is loosened goes back into the sea.
import { ROOM, QUAD } from "../stage.js";
import { SEA, seaHand } from "./rest.js";
import { createLens, programs, pictures } from "./lens-a.js";
const FOC = 1.15, EYE = .85, PITCH = .30, M = 40, RINGS = 28, SIDES = 8, ROPE = 200;       // the camera of the common sea; points of the loose thread; the net of one stitch; rings of the loose thread
const H_ = .62, STEP = .72, OUT = .19, DEEP = .17, THICK = .205;                             // the stitch, in stitch widths: half height, row to row, how far its head is wider than its neck, half depth, half thickness of the yarn
const lerp = (a, b, k) => a + (b - a)*k, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), smooth = (a, b, x) => { x = clamp((x - a)/(b - a), 0, 1); return x*x*(3 - 2*x); };

const VIEW = `vec4 see(vec3 p, float aspect){ return vec4(2.*p.x*1.15/aspect, 2.*((p.y - .85)*1.15 + .30*p.z)/.95, 1.10526*p.z - .63158, p.z); }   // the same camera as seaRay()
`;
// the film behind, and where the cloth lets it through
const FILM = `
uniform sampler2D film, small; uniform vec4 crop; uniform vec3 wall; uniform vec4 edge; uniform vec3 row; uniform vec3 light;   // crop: place and size of the film in the world; wall: distance, top, width of a stitch; edge: height of the lowest row, one row, running stitch x, direction; light: of the film, of the room, of the window that shows the yarn
vec3 back(vec3 y){ y = clamp(y, 0., .955); vec3 a = 2.51 - 2.43*y, b = .03 - .59*y; return (-b + sqrt(b*b + .56*a*y))/(2.*a)/.82; }          // undoes the film curve of the stage: the film keeps its own colours
vec2 at(vec2 p){ return (p - crop.xy)/crop.zw; }
float hem(float x){ return edge.x + edge.y*(edge.w > 0. ? 1. - smoothstep(-.3, .3, (x - edge.z)/wall.z) : smoothstep(-.3, .3, (x - edge.z)/wall.z)) + row.x*step(x, row.y)*edge.y; }
float through(vec2 p, float b){ return mix(.05, 1., 1. - smoothstep(-b, b, p.y - hem(p.x)))*(1. - smoothstep(wall.y - b - .01, wall.y - .01, p.y)); }
`;
const BACK = ROOM + SEA + FILM + `
in vec2 uv; out vec4 o; uniform vec4 dip; uniform float still, foot, fadeTop; uniform vec2 lens;
void main(){ vec3 d = seaRay(uv); float y = EYE + d.y/d.z*wall.x, x = d.x/d.z*wall.x;
  if(y > 0. && y < wall.y){ vec2 p = vec2(x, y), q = at(p); float t = through(p, wall.z*.5); float a = .010 + .022*noise(vec2(x*3.1 + time*.10, time*.22)) + .010*noise(vec2(x*13., time*.6)), k = smoothstep(a*2.4, a*.25, y); vec3 c = back(texture(film, q).rgb), g = textureLod(small, at(vec2(x, a*2. - y + .05)), 1.5).rgb; c = mix(c, g*.42, k) + g*.9*exp(-pow((y - a*1.25)/(a*.42), 2.)); c *= smoothstep(crop.y + crop.w, crop.y + crop.w*fadeTop, y)*mix(.55, 1., t)*light.x; o = vec4(c, wall.x + lens.x); return; }
  if(d.y > -.004){ o = vec4(0., 0., 0., 40.); return; }
  float t = -EYE/d.y; vec2 p = d.xz*t; vec3 n = seaN(p, t); float w = wall.x - p.y;
  if(still > 0.){ n.xz *= 1. - still*.80; vec2 e = p - dip.xy; float l = length(e) + 1e-4; n.xz += e/l*dip.w*sin(l*55. - time*13. )*exp(-l*5.5)*.16; if(w > 0.) n.z += foot*sin(w*38. + time*10.)*exp(-w*5.)*.16; n = normalize(n); }
  vec3 r = reflect(d, n), c = wet(n, -d, .015 + t*.010)*exp(-t*.045)*light.y;
  if(w > 0. && light.x > 0. && r.z > .02){ float s = w/r.z; vec2 h = p + r.xz*s; vec2 g = vec2(p.x + r.x*s, r.y*s); if(g.y > 0.) c += textureLod(small, at(g), 1.2 + s*2.5).rgb*through(g, .03 + s*.10)*light.x*fresnel(max(dot(n, -d), 0.), .045)*(4.2 + 9.*exp(-w*9.)); }
  o = vec4(c, t*d.z); }`;

// the yarn. One function for all three: stitches, loose thread, loose fibres
const SHAPE = VIEW + `
uniform vec3 wall; uniform vec4 pull; uniform vec2 head; uniform float aspect, time, lift;                   // pull: which way the cloth is dragged at the running stitch (world), how wide
vec3 drape(vec3 p){ vec2 e = p.xy - head; float k = exp(-dot(e, e)/(pull.w*pull.w)); p.z += wall.z*.28*sin(p.x*2.3 + p.y*1.4 + time*.6)*sin(p.y*1.9 - time*.35 + 1.); p += pull.xyz*k; return p; }
vec3 loop(vec4 cell, vec4 act, float t){ float th = 6.28318*(t - .5), p = act.x, q = 1. - p, u = act.y;
  vec3 c = vec3(t - .5 + ${OUT}*sin(2.*th)*q, ${H_}*cos(th)*(1. + .45*u)*q*(1. + .1*act.w) - .12*act.w, ${DEEP}*cos(2.*th)*(1. - .4*act.w) - .10*act.w - .35*u*sin(3.14159*t));
  vec3 u3 = fract(sin(vec3(cell.z, cell.z + 31., cell.z + 77.)*vec3(12.98, 7.23, 4.41))*vec3(4375.8, 2751.3, 9137.1)) - .5; c += vec3(.16, .13, .12)*u3*sin(3.14159*t)*sin(3.14159*t); c.y += act.z*(.3 + .7*(.5 - .5*cos(th))); c.x = mix(c.x, cell.w*.5, p); c.z -= .35*sin(p*3.14159); return drape(vec3(cell.x + c.x*wall.z, cell.y + c.y*wall.z + lift, wall.x + c.z*wall.z)); }
`;
const STITCH = SHAPE + `
layout(location = 0) in vec2 grid; layout(location = 1) in vec4 cell; layout(location = 2) in vec4 act;      // cell: middle x, y, number, direction; act: undone 0..1, being tugged 0..1, bounce, how loose
out vec3 P, N, T; out vec2 yarn; out float ao;
void main(){ vec3 c = loop(cell, act, grid.x), a = loop(cell, act, grid.x - .012), b = loop(cell, act, grid.x + .012); T = normalize(b - a + vec3(1e-6, 0., 0.)); vec3 B = normalize(cross(T, vec3(0., 0., -1.)) + vec3(0., 1e-5, 0.)); N = cross(B, T); float f = (grid.y - .5)*6.28318;
  vec3 n = N*cos(f) + B*sin(f); float r = ${THICK}*wall.z*(1. - .28*act.x)*(1. + .09*sin(cell.z*12.9 + grid.x*9.)*sin(3.14159*grid.x)); P = c + n*r; N = n; yarn = vec2((cell.z + (cell.w > 0. ? grid.x : 1. - grid.x))*2.6, f); float w = cos(12.56637*(grid.x - .5)); ao = mix(1., .16, smoothstep(-.35, .9, w)*(1. - act.x)*(1. - .55*act.w)); gl_Position = see(P, aspect); }`;
const CORD = SHAPE + `
layout(location = 0) in vec2 grid; uniform vec4 pts[${M}]; uniform vec3 cord; uniform float flip; out vec3 P, N, T; out vec2 yarn; out float ao;          // pts: place, looseness; cord: length in stitch widths, how much has run through, tightness
vec4 pt(int i){ return pts[clamp(i, 0, ${M - 1})]; }
vec3 way(float t){ float x = t*${M - 1}., f = fract(x); int i = int(x); vec4 a = pt(i - 1), b = pt(i), c = pt(i + 1), d = pt(i + 2); vec4 p = b + .5*f*(c - a + f*(2.*a - 5.*b + 4.*c - d + f*(3.*(b - c) + d - a))); float s = t*cord.x + cord.y, k = p.w*wall.z*smoothstep(0., .04, t); return p.xyz + vec3(sin(s*3.3)*.21, cos(s*3.3 + 1.)*.10, cos(s*3.3)*.20)*k; }   // yarn that was knitted stays curly
void main(){ vec3 c = way(grid.x), b = way(min(grid.x + .004, 1.)), a = way(max(grid.x - .004, 0.)); T = normalize(b - a + vec3(0., 1e-6, 0.)); vec3 B = normalize(cross(T, vec3(0., 0., -1.)) + vec3(1e-5, 0., 0.)); N = cross(B, T); float f = (grid.y - .5)*6.28318; vec3 n = N*cos(f) + B*sin(f);
  P = c + n*${THICK}*wall.z*.92*smoothstep(0., .008, grid.x); N = n; yarn = vec2(grid.x*cord.x + cord.y, f); ao = 1.; vec3 q = P; if(flip > .5) q.y = -q.y; gl_Position = see(q, aspect); }`;
const HAIR = SHAPE + `
layout(location = 1) in vec4 cell; layout(location = 2) in vec4 act; uniform float per, px, least; out vec3 P; out float tip;
float h(float x){ return fract(sin(x*78.233 + 1.7)*43758.547); }
void main(){ float id = cell.z*7. + float(gl_InstanceID % int(per)), t = h(id), f = (h(id + .31) - .5)*5.2, u = float(gl_VertexID >> 1)/9., len = mix(.25, 1.05, pow(h(id + .77), 2.2))*wall.z; vec3 c = loop(cell, act, t), T = normalize(loop(cell, act, t + .02) - c + vec3(1e-6, 0., 0.)), B = normalize(cross(T, vec3(0., 0., -1.)) + vec3(0., 1e-5, 0.)), n = cross(B, T)*cos(f) + B*sin(f);
  vec3 w = T*(h(id + .5) - .5)*2. + B*(h(id + .9) - .5)*1.6; vec3 a = c + n*${THICK}*wall.z*.9 + n*len*u*(1. - .35*u) + w*len*u*u*.8 - vec3(0., 1., 0.)*len*u*u*.25 + w.yzx*sin(u*6. + id)*len*.10*u; P = a; tip = u; vec4 g = see(a, aspect), g2 = see(a + n*len*.05 + w*u*len*.05, aspect); vec2 d = normalize((g2.xy/g2.w - g.xy/g.w)*vec2(aspect, 1.) + 1e-6); g.xy += vec2(-d.y/aspect, d.x)*(float(gl_VertexID & 1)*2. - 1.)*max(px*(1. - .7*u), least)*g.w; gl_Position = act.x > .02 ? vec4(2., 2., 2., 1.) : g; }`;
const LIGHTS = ROOM + FILM + `uniform float wetness; uniform vec4 blur; 
float window_(vec3 r, float soft){ if(r.z > -.05) return 0.; vec2 w = r.xy/-r.z - vec2(-.72, .92), d = abs(w) - vec2(.42, .30); float e = .05 + soft; return (1. - smoothstep(-e, e, d.x))*(1. - smoothstep(-e, e, d.y)); }   // one window behind you, up on the left
float far_(vec3 p){ vec2 e = (p.xy - blur.xy)/blur.z; return 1./max(1./p.z - blur.w*smoothstep(.45, 1.35, length(e)), .05); }                    // only the place where it runs is sharp
`;
const YARN = LIGHTS + `
in vec3 P, N, T; in vec2 yarn; in float ao; out vec4 o; uniform float flip;
float fibre(float a, float s){ return noise(vec2(a*8.5, s*2.4)) + .55*noise(vec2(a*19. + 7., s*5.2)); }
void main(){ if(P.y < 0.) discard; vec3 v = normalize(vec3(0., .85, 0.) - P), n = normalize(N), t = normalize(T), b = cross(n, t);
  float tw = yarn.y + yarn.x*1.55, ply = abs(sin(tw)), f = fibre(tw, yarn.x), g = fibre(tw + .07, yarn.x) - f; vec3 m = normalize(n + b*(sign(sin(tw))*cos(tw)*-.42 - g*2.6)*(1. - .4*flip) + t*(noise(vec2(tw*3., yarn.x*7.)) - .5)*.35), along = normalize(t + b*(.62 + (f - .75)*.5));
  float gap = smoothstep(.02, .42, ply)*ao; vec3 l = normalize(vec3(-.62, .80, -.95)), h = normalize(l + v); float x = dot(along, h), hair = pow(max(1. - x*x, 0.), 70.)*smoothstep(-.1, .5, dot(m, l)), streak = smoothstep(.78, 1.22, f), soak = smoothstep(.34, .72, noise(P.xy/wall.z*1.35 + 3.)); vec2 sp = (P.xy - blur.xy)/blur.z; float spot = mix(.05, 1., exp(-dot(sp, sp)*2.6));
  vec3 c = vec3(1., .985, .96)*(hair*streak*mix(.35, 1.25, soak) + window_(reflect(-v, m), .06)*fresnel(max(dot(m, v), 0.), .045)*20.*smoothstep(.86, 1.25, f)*soak*wetness + .017*max(dot(m, l), 0.)*(.2 + f));
  vec2 j = vec2(tw*3.2, yarn.x*5.), k = floor(j); j -= k + .5; float dew = step(.86, hash12(k + 3.))*(1. - smoothstep(.0, .34, length(j + (vec2(hash12(k + 9.), hash12(k + 5.)) - .5)*.4))); c += vec3(1., .985, .96)*dew*smoothstep(.35, .95, dot(n, normalize(l + v*.6)))*2.6*soak*wetness; c *= gap*light.z*spot;
  vec2 q = at(P.xy); float e = through(P.xy, wall.z*1.3); vec3 glow = textureLod(small, q, 2.).rgb; float rim = pow(clamp(1. - dot(n, v), 0., 1.), 2.4); c += glow*light.x*(rim*mix(.12, 1.15, e) + .035*e)*mix(.4, 1., streak);
  if(flip > .5) c *= .22; o = vec4(clamp(c, 0., 12.), far_(P)); }`;
const WISP = LIGHTS + `in vec3 P; in float tip; out vec4 o; void main(){ if(P.y < 0.) discard; float e = through(P.xy, wall.z*1.1); vec3 glow = textureLod(small, at(P.xy), 1.5).rgb; o = vec4((glow*light.x*mix(.32, .04, e) + .07*light.z*exp(-dot((P.xy - blur.xy)/blur.z, (P.xy - blur.xy)/blur.z)*2.6))*(1. - .4*tip), far_(P)); }`;

// what plays here is one second of the film in slow motion (pictures/thread-loop.mp4): the red thread alone in the night, the snow, its end leading away. No face, no toy. LOOK: the place a tall picture shows, across it
const LOOK = .52, WAIT = 2.0;       // WAIT: the second at which its end stands under the cloth
const OWN = ["back", "knit", "cord", "hair", "copy"];
const SAY = { en: { open: "Tap the picture for its sound.", loud: null }, ar: { open: "المس الصورة لتسمع صوتها.", loud: null } };   // loud: back to what the film is

export default {
  id: "thread", get href() { return `/flagship-portfolio/${document.documentElement.lang === "ar" ? "ar" : "en"}/films/?film=loose-end`; },
  work: "loose-end", gesture: { en: "pull the thread", ar: "اسحب الخيط" },
  words: { en: ["Loose End", "A film. A freezing moon owns one thread."], ar: ["طرف الخيط", "فيلم. قمر بردان لا يملك إلا خيطًا."] },
  steps: { en: ["Pull the loose thread."], ar: ["اسحب الخيط المتدلّي."] },
  open: { en: "Watch the film · 1:10", ar: "شاهد الفيلم · 1:10" },
  knobs: { rush: { en: "How fast it unravels", ar: "سرعة انفكاك الغزل", min: .5, max: 1.6, step: .1, is: 1 }, calls: { en: "Seconds until the thread tugs by itself", ar: "كم ثانية حتى يهتزّ الخيط وحده", min: 2, max: 9, step: .5, is: 4 } },
  demo: [[2.0, .50, .60, "down"], [3.2, .53, .84, "move"], [3.7, .54, .90, "move"], [4.4, .54, .90, "up"], [10.5, .54, .90, "move"]], still: 5.0,

  // true while the line asks for the tap that brings the sound
  get asks() { return !!this.done && !this.loud && !this.gone; },
  async load(S) {
    const gl = S.gl; this.free(); this.S = S;
    this.small = S.target(128, 72, { mips: true }); this.lens = createLens(S, S.tall ? 1 : 4);
    const net = (rings, sides) => { const v = [], x = []; for (let i = 0; i <= rings; i++) for (let j = 0; j <= sides; j++) v.push(i/rings, j/sides); for (let i = 0; i < rings; i++) for (let j = 0; j < sides; j++) { const a = i*(sides + 1) + j, b = a + sides + 1; x.push(a, b, a + 1, a + 1, b, b + 1); } const q = [gl.createBuffer(), gl.createBuffer()]; gl.bindBuffer(gl.ARRAY_BUFFER, q[0]); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); return { q, x: new Uint16Array(x), n: x.length }; };
    this.inst = gl.createBuffer(); this.quad = gl.getParameter(gl.VERTEX_ARRAY_BINDING); this.nets = [net(RINGS, SIDES), net(ROPE, SIDES)];
    gl.bindBuffer(gl.ARRAY_BUFFER, this.inst); gl.bufferData(gl.ARRAY_BUFFER, 32, gl.DYNAMIC_DRAW); const vao = (N, per) => { const a = gl.createVertexArray(); gl.bindVertexArray(a); if (N) { gl.bindBuffer(gl.ARRAY_BUFFER, N.q[0]); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 8, 0); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, N.q[1]); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, N.x, gl.STATIC_DRAW); } if (per) { gl.bindBuffer(gl.ARRAY_BUFFER, this.inst); for (const l of [1, 2]) { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 4, gl.FLOAT, false, 32, (l - 1)*16); gl.vertexAttribDivisor(l, per); } } return a; };
    this.vaos = [vao(this.nets[0], 1), vao(this.nets[1], 0), vao(null, this.per = 12)]; gl.bindVertexArray(this.quad);
    const U = { film: this.small, small: this.small, a: null, wall: [2, 1, .1], crop: [0, 0, 1, 1], light: [1, 1, 1], blur: [0, 0, 1, .1], cord: [1, 0, 0], per: 1, px: .01 }, on = (i, draw) => (p) => { this.lens.begin(); S.set(p, U); gl.bindVertexArray(i < 0 ? this.quad : this.vaos[i]); draw(); gl.bindVertexArray(this.quad); };
    const all = await programs(S, { back: [BACK, QUAD, [on(-1, () => gl.drawArrays(gl.TRIANGLES, 0, 3)), (p) => S.pass(p, null, U)]], ...this.lens.list(), knit: [YARN, STITCH, on(0, () => gl.drawElementsInstanced(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0, 1))], cord: [YARN, CORD, on(1, () => gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0))], hair: [WISP, HAIR, on(2, () => gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 20, 1))],
      copy: [`in vec2 uv; out vec4 o; uniform sampler2D a; void main(){ vec2 e = .25/vec2(textureSize(a, 0))*vec2(6.); o = vec4((texture(a, uv + e).rgb + texture(a, uv - e).rgb + texture(a, uv + vec2(e.x, -e.y)).rgb + texture(a, uv - vec2(e.x, -e.y)).rgb)*.25, 1.); }`, QUAD, (p) => { S.pass(p, this.small, U); S.mips(this.small); }] }, "thread"); this.lens.take(all); for (const k of OWN) this[k] = all[k];
    this.film = S.film(`pictures/thread-loop${S.tall ? "" : "-hd"}.mp4`); this.fresh = pictures(this.film);
  },

  // the cloth for this picture: how many stitches, where the lowest row hangs, where the thread hangs out
  size(S = this.S) {
    const t = S.tall, a = S.w/S.h, place = (uv) => EYE*FOC/(PITCH - (uv - .5)*.95), Z = this.Z = place(t ? .30 : .215), W = a*Z/FOC, n = t ? 9 : 23, w = this.w = W/(n - .4), up = (uv) => EYE + ((uv - .5)*.95 - PITCH)*Z/FOC, y0 = up(t ? .50 : .43), top = up(1);
    this.n = n; this.y0 = y0 + H_*w; this.rows = Math.ceil((top - y0)/(STEP*w)) + 2; this.top = this.y0 + this.rows*STEP*w; this.from = Math.round(n*(t ? .56 : .60)); this.total = (n - this.from) + (this.rows - 1)*n; this.W = W; this.H = top;
    this.data = new Float32Array(this.total*8); this.rel = new Float32Array(this.total).fill(-9); this.dipAt = [this.colX(this.from) - w*1.6, place(t ? .20 : .10)]; const gl = S.gl; gl.bindBuffer(gl.ARRAY_BUFFER, this.inst); gl.bufferData(gl.ARRAY_BUFFER, this.data.byteLength, gl.DYNAMIC_DRAW);
  },
  colX(c) { return (c - (this.n - 1)/2)*this.w; },
  // stitch number -> row, column, direction. The lowest row is only a rest: from the thread to the right side
  where(k) { const a = this.n - this.from; if (k < a) return [0, this.from + k, 1]; const r = 1 + Math.floor((k - a)/this.n), c = (k - a) % this.n; return r % 2 ? [r, this.n - 1 - c, -1] : [r, c, 1]; },
  number(r, c) { const a = this.n - this.from; if (r < 0 || r === 0 && c < this.from) return -1; return r === 0 ? c - this.from : a + (r - 1)*this.n + (r % 2 ? this.n - 1 - c : c); },

  enter(S) { this.S = S; this.size(S); Object.assign(this, { move: seaHand(), t0: S.time, head: 0, v: 0, run: false, on: false, open: 0, loud: false, gone: 0, hint: 0, tight: 0, G: null, key: false, ran: 0, pan: 0, ring: 0, tapped: 0, P0: null, done: 0, was: -1 }); const x = this.dipAt; this.pts = []; for (let i = 0; i < M; i++) { const k = i/(M - 1), p = [lerp(this.colX(this.from) - this.w*.5, x[0], k), lerp(this.y0 - H_*this.w, -.04, k), lerp(this.Z, x[1], k)]; this.pts.push({ p, q: [...p] }); } this.film.loud(false); this.film.play(); },
  point(S, z, y = S.hand.y) { return [(S.hand.x - .5)*S.w/S.h*z/FOC, Math.max(.02, EYE + ((.5 - y)*.95 - PITCH)*z/FOC), z]; },
  hand(S, e) {
    if (this.gone) return;
    if (e.type === "down") { this.on = true; this.key = !!(e.event && e.event.type === "keydown"); this.down = [S.hand.x, S.hand.y, S.time]; this.fall = 0; this.G = null; this.hint = 0; }
    else if (e.type === "up" && this.on) { this.on = false; const tap = S.time - this.down[2] < .4 && Math.hypot(S.hand.x - this.down[0], S.hand.y - this.down[1]) < .03; if (tap && this.head >= this.total && this.open > .9) { const w = SAY[S.lang] || SAY.en; if (!this.loud) { this.loud = true; this.film.loud(true); S.say && S.say(w.loud); } else if (S.go) S.go(this.href); } }
  },

  // the fingertip on the picture (ghost.js)
  hintAt(S, step) { if (step || this.run || this.on || this.gone || S.time - this.t0 < 1.4) return null; const p = this.pts[M*.42 | 0].p, x = .5 + p[0]*FOC/p[2]/(S.w/S.h), y = .5 - ((p[1] - EYE)*FOC/p[2] + PITCH)/.95; return { do: "stroke", at: [[x, y], [x + .03, y + .26]] }; },

  frame(S, time, dt) {
    const gl = S.gl, T = this.total, w = this.w, Z = this.Z, age = time - this.t0;
    if (S.w !== this.sw || S.h !== this.sh) { if (this.sw) { const k = this.head/T; this.size(S); this.head = k >= 1 ? this.total : Math.floor(k*this.total); } this.sw = S.w; this.sh = S.h; return this.frame(S, time, dt); }
    // it comes out of the sea, and goes back into it
    const out = this.gone ? smooth(0, .95, time - this.gone) : 0, rise = smooth(.12, 1.3, age)*(1 - out*out), low = -(this.top + .12), bob = age > 1.0 && !this.gone ? .012*Math.exp(-(age - 1.0)*3)*Math.sin((age - 1.0)*11) : 0, lift = low*(1 - rise) + bob;
    const h = this.move(S); h[2] *= 1 - smooth(0, .3, age)*(1 - smooth(.9, 1.4, this.gone ? time - this.gone : 0));

    // ---- the pull. The hand takes the thread; every bit the hand moves away is yarn, and yarn is stitches
    const P0 = this.start(this.head, lift); if (!this.P0) this.P0 = [...P0]; { this.P0[0] = P0[0]; for (let i = 1; i < 3; i++) this.P0[i] += (P0[i] - this.P0[i])*(1 - Math.exp(-dt*70)); } const p0 = this.P0, live = this.head < T;
    if (this.on) { if (this.key) this.fall += dt*.42; const g = this.point(S, Z*(S.tall ? .90 : .87), Math.min(.97, S.hand.y + this.fall)); if (!this.G) { this.G = this.pts[M*.42 | 0].p.slice(); this.far = null; } const k = 1 - Math.exp(-dt*46); for (let i = 0; i < 3; i++) this.G[i] += (g[i] - this.G[i])*k; }
    let tight = 0; const give = (S.tall ? .17 : .28)/this.n;
    if (live && this.on) { const d = Math.hypot(this.G[0] - p0[0], this.G[1] - p0[1]); if (this.far === null) this.far = Math.max(d, .06); const s = d - this.far; tight = smooth(-.03, .05, s); if (s > 0) { const add = Math.min(s/give, 170*dt); this.head = Math.min(T, this.head + add); this.far += add*give; this.v = Math.max(this.v, Math.min(add/dt, 60)); } else this.far = Math.max(d, this.far - dt*.05); }
    if (!this.run && this.head > Math.max(7, this.n - this.from + 1.5)) { this.run = true; S.step?.(null); }       // pulled: the line has been obeyed and goes
    if (live && this.run) { { const rush = (S.knob ? S.knob(this, "rush") : 1); this.v = Math.min(this.v + 62*rush*dt, T/2.3*rush); } this.head = Math.min(T, this.head + this.v*dt); } else this.v *= Math.exp(-dt*5);
    if (live && !this.on && !this.run && this.head % 1 > 0) this.head = Math.min(Math.ceil(this.head), this.head + 9*dt);      // a stitch that was begun pops
    // four seconds without a hand: something under the water tugs at it, one stitch goes
    if (live && !this.on && !this.run && !this.gone && S.hand.still > (S.knob ? S.knob(this, "calls") : 4) && age > 4) { this.hint += dt; const b = this.hint % 4.2; this.tug = Math.sin(Math.PI*clamp(b/.7, 0, 1)); if (b > .34 && b - dt <= .34 && this.head < 3) this.head += .01; } else this.tug = 0;
    tight = Math.max(tight, this.tug || 0); this.tight += (tight - this.tight)*(1 - Math.exp(-dt*22));
    for (let k = Math.max(0, this.was + 1); k < Math.floor(this.head); k++) { this.rel[k] = time; this.tick(this.where(k)[1]/this.n*2 - 1); } this.was = Math.max(this.was, Math.floor(this.head) - 1); this.ran += this.v*dt*2.6;
    if (this.head >= T && !this.done) { this.done = time; S.say && S.say((SAY[S.lang] || SAY.en).open); S.step?.(1); } this.open = this.done ? smooth(0, .7, time - this.done) : 0;

    // ---- the loose thread: points with weight on a line that gets longer
    const g = M*.42 | 0, dip = [this.dipAt[0] + p0[0]*.25*(live ? 1 : 0), -.05, this.dipAt[1]], len = (x, y) => Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]), pts = this.pts, free = !live, held = this.on && this.G && (live || time - this.done < .35), sub = 2, dd = dt/sub || 1e-4;
    const L1 = held ? len(p0, this.G)*(1 + .10*(1 - this.tight)) : 0, L2 = held ? len(this.G, dip)*1.035 : 0, L = Math.max(len(p0, dip)*(1.05 + Math.min(.40, this.v*.005) - .04*this.tight), .06);
    for (let s = 0; s < sub; s++) { for (let i = 0; i < M; i++) { const n = pts[i]; for (let j = 0; j < 3; j++) { const v = (n.p[j] - n.q[j])*(n.p[1] < 0 ? .80 : .988); n.q[j] = n.p[j]; n.p[j] += v; } n.p[1] -= 5.2*dd*dd; if (n.p[1] < -1.4) n.p[1] = -1.4; }
      for (let it = 0; it < 14; it++) { if (!free) pts[0].p = [...p0]; pts[M - 1].p = free ? [pts[M - 1].p[0], Math.max(-1.2, pts[M - 1].p[1] - dd*1.1), pts[M - 1].p[2]] : [...dip]; if (held) pts[g].p = [...this.G]; for (let i = 0; i < M - 1; i++) { const a = pts[i].p, b = pts[i + 1].p, r = held ? (i < g ? L1/g : L2/(M - 1 - g)) : free ? .012 : L/(M - 1), d = len(a, b) || 1e-5, k = (d - r)/d*.5; if (d < r && !held) continue; for (let j = 0; j < 3; j++) { const m = (b[j] - a[j])*k; a[j] += m; b[j] -= m; } } } }
    const cordOn = !free || time - this.done < 2.4 || held, U4 = new Float32Array(M*4); pts.forEach((n, i) => { U4.set(n.p, i*4); U4[i*4 + 3] = (held && i <= g ? 1 - .85*this.tight : 1 - .5*this.tight)*(.30 + .70*Math.min(1, this.head/6)); });
    this.ring += ((this.v > 3 ? .8 : .25 + (this.tug || 0)*.9 + (held ? .3 : 0))*(live ? 1 : Math.exp(-(time - this.done)*1.6)) - this.ring)*(1 - Math.exp(-dt*5));

    // ---- the stitches that are still there
    const D = this.data, hx = p0[0], first = Math.max(0, Math.floor(this.head)); let n = 0; const [hr, hc, hd] = this.where(Math.min(first, T - 1)), frac = Math.pow(this.head - first, 1.6);
    if (rise > 0) for (let k = first; k < T; k++) { const [r, c, d] = this.where(k), e = k - this.head, below = this.number(r - 1, c), rel = below < 0 ? -9 : this.rel[below], q = time - rel, over = r - hr - ((c - hc)*hd < 0 ? 1 : 0), loose = Math.exp(-Math.max(0, over)*.95); D.set([this.colX(c), this.y0 + r*STEP*w, k, d, k === first ? frac : 0, Math.exp(-Math.max(0, e)/1.1)*(this.v > 1 || this.tight > .05 ? Math.max(this.tight, .6) : 0)*(k > first ? 1 : 1 - frac), q < 1.2 ? .22*Math.exp(-q*6.5)*Math.sin(q*34) : 0, loose], n*8); n++; }

    // ---- the picture
    // while the cloth hangs the thread of the film waits, slower and slower; the pull lets the film go on
    const V = this.film, wait = this.run || this.loud ? 1 : clamp((WAIT - V.el.currentTime)/4, 0, .5); if (wait < .0625 !== V.el.paused) wait < .0625 ? V.stop() : V.play(); if (wait >= .0625 && Math.abs(V.el.playbackRate - wait) > .02) V.el.playbackRate = wait; if (this.fresh()) { S.pass(this.copy, this.small, { a: V }); S.mips(this.small); } const top = rise <= 0 ? -1 : live ? this.top + lift : lerp(this.top + lift, this.top + low, 0), lit = smooth(.35, 1.3, age)*(1 - out);
    const asp = V.aspect, tallF = Math.max(this.H*(S.tall ? .80 : 1), this.W/asp), wideF = tallF*asp, look = S.tall ? LOOK : .5, room = (wideF - this.W)/2; { const to = clamp((.5 - look)*wideF - (S.hand.x - .5)*room*.35, -room, room); this.pan = age < .1 ? to : this.pan + (to - this.pan)*(1 - Math.exp(-dt*3)); } const crop = [-wideF/2 + this.pan, tallF < this.H ? 0 : -(tallF - this.H)*.45, wideF, tallF];
    const dark = smooth(.04, 1.0, age)*(1 - smooth(.75, 1.45, this.gone ? time - this.gone : 0)), dir = [this.G ? this.G[0] - p0[0] : 0, this.G ? this.G[1] - p0[1] : -1, -.06], dl = Math.hypot(...dir) || 1, pk = held || this.tug ? this.tight*w*1.1 : 0;
    const [er, , ed] = [hr, hc, hd], U = { hand: h, film: V, small: this.small, crop, wall: [Z, top, w], edge: [live ? this.y0 + (er - .62)*STEP*w + lift - .1*w : 9, STEP*w, hx, ed], row: [er === 0 ? 1 : 0, this.colX(this.from) - w*.5, 0], light: [lit*(1 + .8*(1 - this.open)*(live ? 1 : 0)), 1 - dark*.99, dark], fadeTop: S.tall ? .80 : .9999, still: dark, foot: smooth(0, .3, age)*Math.exp(-age*1.1)*1.6 + (this.gone ? smooth(0, .3, time - this.gone)*(1 - smooth(.8, 1.4, time - this.gone)) : 0), dip: [dip[0], dip[2], 0, this.ring*dark], lens: [.42*(1 - this.open), 0],
      pull: [dir[0]/dl*pk, dir[1]/dl*pk, dir[2]/dl*pk, w*2.6], head: [p0[0], p0[1]], lift, wetness: 1 + 1.5*Math.exp(-age*1.4), blur: [live ? clamp(p0[0]*.5, -this.W*.22, this.W*.22) : 0, clamp(p0[1], this.y0, this.H*.62), this.W*.5*(S.tall ? 1.5 : 1), .22*(1 - this.open)], cord: [L/w*1.2, this.ran, this.tight], pts: U4, flip: 0, per: this.per, px: 1.5/S.h, least: S.tall ? 1.1/S.h : 0 };       // least: with one sample a pixel nothing may be thinner than a pixel, or it breaks into dashes
    this.last = h; if (dark <= 0) { S.pass(this.back, null, { ...U, light: [0, 1, 0], still: 0 }); return; }
    gl.bindBuffer(gl.ARRAY_BUFFER, this.inst); gl.bufferSubData(gl.ARRAY_BUFFER, 0, D, 0, n*8);
    this.lens.begin(!n && !(cordOn && age > .9)); S.set(this.back, U); gl.drawArrays(gl.TRIANGLES, 0, 3); const cord = (flip) => { gl.cullFace(flip ? gl.FRONT : gl.BACK); S.set(this.cord, { ...U, flip }); gl.bindVertexArray(this.vaos[1]); gl.drawElements(gl.TRIANGLES, this.nets[1].n, gl.UNSIGNED_SHORT, 0); };
    gl.enable(gl.CULL_FACE); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); if (cordOn && age > .9) { cord(1); gl.clear(gl.DEPTH_BUFFER_BIT); }
    if (n) { gl.cullFace(gl.BACK); S.set(this.knit, U); gl.bindVertexArray(this.vaos[0]); gl.drawElementsInstanced(gl.TRIANGLES, this.nets[0].n, gl.UNSIGNED_SHORT, 0, n); gl.disable(gl.CULL_FACE); S.set(this.hair, U); gl.bindVertexArray(this.vaos[2]); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 20, n*this.per); gl.enable(gl.CULL_FACE); }
    if (cordOn && rise > .2) cord(0); gl.disable(gl.CULL_FACE); gl.bindVertexArray(this.quad); gl.disable(gl.DEPTH_TEST);
    this.lens.end({ sharp: lerp(Z, Z + .02, this.open), power: 3.2*dark, taps: S.tall ? 16 : 26, wide: .013 });
  },
  // where the thread leaves the cloth: the free end of the stitch that is being undone
  start(head, lift) { const k = Math.min(this.total - 1, Math.floor(head)), [r, c, d] = this.where(k), p = head >= this.total ? 1 : Math.pow(head - k, 1.6), w = this.w, u = (this.v > 1 || this.tight > .05 ? Math.max(this.tight, .6) : 0)*(1 - p); return [this.colX(c) + d*(p - .5)*w, this.y0 + r*STEP*w - H_*(1 + .45*u)*(1 - p)*1.1*w - .12*w + lift, this.Z + (DEEP*.6 - .10 - .35*Math.sin(p*Math.PI))*w]; },

  // ---- sound: every stitch is one small dry pop
  sound(ctx, out) { const g = ctx.createGain(); g.gain.value = .5; g.connect(out); const b = ctx.createBuffer(1, ctx.sampleRate*.03, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random()*2 - 1)*Math.exp(-i/ctx.sampleRate*260); this.au = { ctx, g, b, at: 0 }; },
  tick(side) { const A = this.au; if (!A || A.ctx.state !== "running") return; const t = Math.max(A.ctx.currentTime, A.at); if (t > A.ctx.currentTime + .12) return; A.at = t + .013; const s = A.ctx.createBufferSource(), f = A.ctx.createBiquadFilter(), g = A.ctx.createGain(); s.buffer = A.b; s.playbackRate.value = .7 + Math.random()*.6; f.type = "bandpass"; f.frequency.value = 900 + Math.random()*1500; f.Q.value = 2.5; g.gain.value = .5 + Math.random()*.5; s.connect(f).connect(g); if (A.ctx.createStereoPanner) { const p = A.ctx.createStereoPanner(); p.pan.value = clamp(side, -1, 1)*.6; g.connect(p).connect(A.g); } else g.connect(A.g); s.start(t); },

  async leave(S) { this.on = false; this.gone = S.time || 1e-6; this.film.loud(false); const t = S.time; await new Promise((r) => { const k = () => S.time - t > 1.5 ? r() : setTimeout(k, 30); k(); }); this.film.stop(); },
  free() { const S = this.S; if (!S || !this.vaos) return; const gl = S.gl; this.film && this.film.free(); this.small.free(); this.lens.free(); for (const k of OWN) { this[k] && gl.deleteProgram(this[k].p); this[k] = null; } for (const n of this.nets) n.q.forEach((b) => gl.deleteBuffer(b)); gl.deleteBuffer(this.inst); this.vaos.forEach((v) => gl.deleteVertexArray(v)); this.vaos = this.film = null; this.sw = 0; },
  test() { return { act: "thread", state: this.gone ? "leaves" : this.done ? this.loud ? "sounds" : "open" : this.run ? "runs" : this.on ? "pulled" : "hangs", progress: +(this.head/this.total).toFixed(3), stitches: this.total, film: !!(this.film && this.film.el.readyState > 1) }; },
};
