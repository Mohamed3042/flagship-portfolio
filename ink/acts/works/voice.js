// Act 1, MK Voice. The still sea; where you hold, it stands up in spikes and says one sentence. Slide sideways: the same sentence in another voice, and the spikes become another character. Let go: everything falls at once, one drop flies off.
// The spikes read a table made from the recording (sounds/voice-<lang>.mp3: four stock synthetic voices, one beat; TABLE: loudness of three bands, 60 a second), so they are right without sound, in a repeatable picture and on an iPhone before its first sound.
import { ROOM, QUAD } from "../stage.js";
import { SEA, seaHand } from "./rest.js";
import { createLens, programs } from "./lens-a.js";

const SLOT = 2.2, SAY = 1.62, GAP = .5, COUNT = 84;                // seconds: one voice in the sprite, one sentence, the breath after it. How many spikes
const TABLE = { en: ["000000000002lzukb776444575kvuj765465444345344izywvssrrhnswyuwtqsrjdc9988a866655454333332222233321122221111121111", "000000000005ckkf75544444556764333343445421129bmljggb7555888bhlsohegdigljf977444333333222221121111111111111100000", "0000000000057aaakzzzzzzzzzeadzzzzzzzzzzzl988qbbabb96547886644589689ba9a86754211111111110000000000000000000000000", "000000000a7eoojc5423454233lwsmc6543545433452ahlmmntwwvzxutwzxwxzztxuxwzxusoebabc97958756622322222331223221211111", "000000000fb5667853222223344445432212221118c545556655553222212654443345433334344332111111110000000000000000000000", "000000000hea9bcszzzzzzzzzic99pzzzzzzzzs66azd6666554443322222236acdcdcedbaa98765433111111111000000000000000000000", "0000000006cpvzvtse776755nxunk957565566544535rzuuwsrsvqhilrtsuuossuphcffaa778565654443332323332222222211111111111", "00000000055gkhgfcgeempzzib8aeomnwzzwnd76666bbfedbcdd653445565jqplodghlfbaba9754333332222222211111111111111100000", "0000000006477577bzzzzzzqba87bzzzzzzzzzh9876c99b97866542333344589b97977745675321111111000000000000000000000000000", "0000000003krszzvuri766779557yxkb866565455446lzytokjoponnmppqqwzvsnhdda9bedb8674434653333332333222222222211111111", "0000000000233654333787578566ec6444456778312cbba99885443434333a98763332222222111111111110000000000000000000000000", "00000000001124443439jmmnppmba9jxzxzzzzyzq44hr7656543332222222477765543344222111110000000000000000000000000000000"], ar: ["17dfgherutvuzyxzja898878867kzvqnpooquvwwuqpnrnihhaa8876754344333234322322222221122221111111111111110000000000000", "22111111457bpvrj855444433347rsomlib89acbabbdjihfg877776754443332323222211111111111111111111100000000000000000000", "332222235999beedvzzzzzzzzzzhabbabd955665655689656764433332211111100000000000000000000000000000000000000000000000", "2hehgihhi988876864333333338548aid533aa8acozqceciedcddba865544433333332223222222211111111111110011110000000000000", "4igihkijjfhihfhde755665668bbdktzzi89yzzzzzyhdfhtzzzyqrmfbd897787656555454433332222222222211111111111111101100000", "9gegghhghcddbbfxzzzzzzzzzzzzvfhfb8548fnrpkib577dfhgiha8543332222222211111111111100000000000000000000000000000000", "acccddfb8cgmlmorxwue877674779ijhpggdbb87ivmmorpmmkiilfediphhda7a977554433234333322222222121111111111111101010000", "577678979brqwxxzqqkf88888869jpsutzzzzyzkkuuovrkdbozzzzzzyzzzzzztmhgccdaa9a77787666555444432332222222222221111111", "4686888878celtwyzzzzzzzzzzzzrxtslihigcafonkorseaagokmllmojkiieaa653322211111111111110000000000000000000000000000", "00000039ijfcnojb69a756775543467877666665444445443343323212221111111111111111100000000000000000000000000000000000", "000000345469kffebb75544443469hkfilmihda77756668aabbc9a6744443333222222221111111111111111110000000000000000000000", "0000002578bbcddcizzzzzzzzzzqdddb99887765444333344543332221111111111000000000000000000000000000000000000000000000"] };
// the four characters. high: height; gap: distance of the spikes; w, a, b: the outline (w: how much needle, a: tip, b: foot); lean: how far they bow outwards; glass: clear, with edges; stiff: how fast they follow
const VOICES = [
  { high: 1, gap: 1, w: .24, a: .66, b: 2.7, lean: 1.0, glass: 0, stiff: 1, rim: .5 },          // a man: tall, uneven, calm
  { high: 1.14, gap: .76, w: .13, a: .8, b: 3.6, lean: .55, glass: 0, stiff: 1.5, rim: 1 },    // a whisper: thin and high, every breath runs through it like a shiver
  { high: .50, gap: 1.42, w: .60, a: .50, b: 2.6, lean: 1.25, glass: 0, stiff: .55, rim: .2 },  // a very old man: low, wide, slow
  { high: .92, gap: 1.12, w: .34, a: .95, b: 3.2, lean: .8, glass: 1, stiff: .9, rim: .4 },     // a low woman: like glass, with edges
];
const KEYS = Object.keys(VOICES[0]);

const LIGHT = ROOM + SEA + `
uniform vec3 eye, mid; uniform vec2 look; uniform float up, still, high, reach, wide; uniform vec4 ring; uniform sampler2D tops, melt;   // eye; mid: middle of the thing (x, z), its radius; look: pitch, focal; up: how far the light of this act is on; ring: place, age, strength
// one big white window, far behind and above. It is only ever seen in the black
float pane(vec3 r, float soft){ if(r.z < .02) return 0.; vec2 w = r.xy/r.z - vec2(.02, .74), d = abs(w) - vec2(wide, .27); float e = .016 + soft*.5; return (1. - smoothstep(-e, e, d.x))*(1. - smoothstep(-e, e, d.y)); }
// its two tall narrow wings stand left and right behind the thing, outside the picture: they draw the edge of every spike
float wings(vec3 r, float soft){ float a = abs(atan(r.x, r.z) + .06), e = .02 + soft*.4; return smoothstep(.80 - e, .80 + e, a)*(1. - smoothstep(1.16 - e, 1.16 + e, a))*smoothstep(-.02, .06, r.y)*(1. - smoothstep(.55, .95, r.y)); }
vec3 lamp(vec3 r, float soft){ return room(r, soft)*(1. - .97*up) + vec3(1., .985, .96)*(pane(r, soft)*10. + wings(r, soft)*11.)*up; }
vec3 around(vec3 r, float soft){ if(r.y >= 0.) return lamp(r, soft); vec3 m = vec3(r.x, -r.y, r.z); return lamp(m, soft + .05)*fresnel(-r.y, .045); }   // a look downwards meets the pool
vec2 topAt(vec2 p, float l){ vec2 q = (p - mid.xy)/(mid.z*3.); return textureLod(tops, q + .5, l).rg*(1. - smoothstep(.38, .49, length(q))); }   // gone before the border: outside, the last dots would be repeated as straight bands
// what stands in the way of a reflected look: the other spikes
float open(vec3 p, vec3 r, float n){ if(high < .01) return 1.; vec2 e = (p.xz - mid.xy)/mid.z, d = r.xz/mid.z; float a = dot(d, d) + 1e-6, b = dot(e, d), q = b*b - a*(dot(e, e) - 1.35); if(q < 0.) return 1.; q = sqrt(q);        // only looks that cross the circle where spikes stand
  float s0 = max(0., (-b - q)/a), s1 = min((-b + q)/a, min(mid.z*1.6, (high - p.y)/max(r.y, .02))), o = 1.; if(s1 <= s0) return 1.; float far = length(d)*85.*(s1 - s0)/16.;      // one step in dots of the picture of heights (256 across 3 mid.z)
  for(int i = 0; i < 16; i++){ float x = (float(i) + .1 + .9*n)/16., s = mix(s0, s1, x*(.25 + .75*x)) + .012; vec3 q = p + r*s; if(q.y < 0.) break; vec2 h = topAt(q.xz, max(.6 + s*2.2, log2(far*(.25 + 1.5*x))));      // never finer than the step, or a needle is jumped over and the shadow turns to grain
     o = min(o, 1. - smoothstep(.0, .05 + s*.10, h.x - q.y)*smoothstep(h.y - .05 - s*.10, h.y, q.y)); if(o < .02) break; } return o; }
vec3 swell(vec2 p){ vec2 d = p - mid.xy; float l = length(d) + 1e-4, s = 0.; if(ring.w > .001){ float x = l - ring.z*1.5 - .05, w = .10 + ring.z*.16; s += ring.w*exp(-x*x/(w*w))*sin(x*26./(1. + ring.z*1.6))/(1. + ring.z*2.5); } return vec3(d/l*s, 0.); }
vec3 poolN(vec2 p, float t){ vec3 n = seaN(p, t); vec2 m = (p - mid.xy)/(mid.z*3.) + .5; if(high > .002 && max(abs(m.x - .5), abs(m.y - .5)) < .5) n.xz -= texture(melt, m).yz; vec2 d = p - mid.xy; n.xz *= 1. - still*.93*exp(-dot(d, d)/(mid.z*mid.z*5.)); float l = dot(d, d)/(mid.z*mid.z); n.xz += swell(p).xy + d/mid.z*still*.34*max(0., 1. - l)*smoothstep(0., .25, l + .08); return normalize(n); }   // the whole pool swells under the thing: only slopes that lean towards you catch the window
`;
const SEAFS = LIGHT + `in vec2 uv; out vec4 o; uniform vec2 res;
void main(){ vec2 q = (uv - .5)*vec2(aspect, 1.); vec3 d = normalize(vec3(q.x, q.y*.95 - look.x, look.y)); if(d.y > -.004){ o = vec4(0., 0., 0., 40.); return; }
  float t = -eye.y/d.y; vec2 p = eye.xz + d.xz*t; vec3 n = poolN(p, t), r = reflect(d, n); float soft = .015 + t*.010, c = max(dot(n, -d), 0.);
  float k = open(vec3(p.x, 0., p.y), r, hash12(gl_FragCoord.xy)); vec2 a = (p - mid.xy)/mid.z; float l = length(a*vec2(1., a.y < 0. ? 1.22 : 1.)); o = vec4((room(r, soft)*(1. - .97*up) + vec3(1., .985, .96)*pane(r, soft)*11.*up*(1. - smoothstep(.90, 1.22, l))*smoothstep(.03, .17, uv.y))*k*fresnel(c, .045)*exp(-t*.045), t*d.z); }`;

const SHAPE = `
uniform vec4 form; uniform float glass, lean, size, thin, tall_;      // form: w, a, b, foot radius
// a spike is round rings on a bowed axis. stem(): the axis and how thick it is there; ring(): one point of the ring
vec4 stem(vec4 way, float A, float t){ float q = clamp(1. - t, 0., 1.), u = form.x*pow(q, form.y) + (1. - form.x)*pow(q, form.z), w = max(u*form.w*way.z, thin*(1. - smoothstep(.93, 1., t)*.8)), h = A*t*t*(1.6 - .6*t), l = length(way.xy) + 1e-4, f = min(1.3, lean*l), k = h*h/(A + .001), s = (h*.35 + k*.65)*sin(f)/l; return vec4(way.x*s, h*cos(f*.9), way.y*s, w); }
float side(float a, float luck){ return mod(a + luck*6.28, 1.2566) - .6283; }   // glass has five flat sides
`;

const VS = `#version 300 es
precision highp float; layout(location = 0) in vec2 grid; layout(location = 1) in vec4 cell; layout(location = 2) in vec4 way;   // grid: height 0..1, angle; cell: x, z, height, luck; way: which way it bows (x, z), how thick, distance from the middle 0..1
uniform vec3 eye; uniform vec2 look; uniform float aspect, flatten; uniform vec3 mid; ${SHAPE}
out vec2 at; flat out vec4 who; flat out vec4 out_; out vec3 world; out vec4 grow;
void main(){ at = grid; who = cell; if(cell.z < .004){ gl_Position = vec4(2., 2., 2., 1.); return; } out_ = way; vec4 a = stem(way, cell.z, grid.x); float g = min(grid.x, .985); grow = (stem(way, cell.z, g + .012) - stem(way, cell.z, g))/.012; g = glass*smoothstep(.02, .30, grid.x); a.w *= mix(1., .86/cos(side(grid.y, cell.w)), g); vec3 p = a.xyz + vec3(cell.x + a.w*cos(grid.y), 0., cell.y + a.w*sin(grid.y)); world = p;
  if(flatten > .5){ gl_Position = vec4((p.xz - mid.xy)/(mid.z*1.5), 0., 1.); return; }
  vec3 d = p - eye; gl_Position = vec4(2.*look.y*d.x/aspect, 2.*(look.y*d.y + look.x*d.z)/.95, (d.z*1.02 - .2), d.z); }`;
// seen from above: how high a needle is, and how high its underside. Without the second a needle that arches out is a wall down to the water, and the pool mirrors a black box
const TOPFS = `in vec3 world; flat in vec4 who; flat in vec4 out_; uniform vec4 form; out vec4 o; void main(){ float r = form.w*out_.z; o = vec4(world.y, max(0., world.y - r*.5)*smoothstep(1.1, 2.2, distance(world.xz, who.xy)/r), 0., 0.); }`;
// how the pool climbs up to every spike: one soft hill each, added up. (height, slope x, slope z)
const HILLVS = `#version 300 es
precision highp float; layout(location = 1) in vec4 cell; layout(location = 2) in vec4 way; uniform vec3 mid; uniform vec4 form; out vec2 q; flat out vec2 k; void main(){ q = vec2(gl_VertexID & 1, gl_VertexID >> 1)*2. - 1.; float R = form.w*(1.15 + .75*way.z); k = vec2(R, min(cell.z, .5)); gl_Position = vec4((cell.xy + q*R - mid.xy)/(mid.z*1.5), 0., 1.); }`;
const HILLFS = `in vec2 q; flat in vec2 k; out vec4 o; void main(){ float d = max(0., 1. - dot(q, q)), a = k.y*.20*d*d; o = vec4(a*d, -6.*a*q/k.x, 0.); }`;
const FS = LIGHT + SHAPE + `in vec2 at; flat in vec4 who; flat in vec4 out_; in vec3 world; in vec4 grow; out vec4 o;     // grow: how axis and thickness change upwards, so the normal at any angle is exact and costs nothing
vec3 facing(float a, vec3 v, float foot, vec3 pool, float g){ float c = cos(a), s = sin(a); vec3 u = grow.xyz + grow.w*vec3(c, 0., s), n = cross(u, vec3(-s, 0., c)); if(g > 0.) n += g*tan(side(a, who.w))*cross(u, vec3(c, 0., s)); n = normalize(n + vec3(0., 1e-9, 0.)); if(foot > 0.) n = normalize(mix(n, pool, foot)); if(dot(n, v) < 0.) n = normalize(n - v*dot(n, v)*1.02); return n; }
void main(){ float t = clamp(at.x, .001, .985), z = world.z - eye.z, foot = 1. - smoothstep(.03, .46, t), q = 1. - t, px = max((form.x*pow(q, form.y) + (1. - form.x)*pow(q, form.z))*form.w*out_.z, thin)*look.y/z*tall_, far = 1. - smoothstep(1.3, 3.6, px), da = clamp(1.7/px, .0, 2.3), soft = .012 + z*.006; vec3 v = normalize(eye - world); float mid_ = atan(v.z, v.x), a0 = at.y + (mod(mid_ - at.y + 3.14159, 6.28318) - 3.14159)*far; float gl = glass*smoothstep(.02, .30, t); vec3 pool = foot > 0. ? poolN(world.xz, z) : vec3(0., 1., 0.), col = vec3(0.), n = facing(a0, v, foot, pool, gl);
  float k = open(world + n*.012, reflect(-v, n), .5), f = 0.;                                    // the edge of a needle is thinner than a pixel: four looks across it, or it breaks into beads
  da = clamp(da/max(dot(n, v), sqrt(da*.3 + 1e-4)), 0., 2.3);                                   // and one pixel at the edge sees far more of the curve than one in the middle
  int looks = da > .30 ? 4 : 2; float part = 1./float(looks);
  for(int i = 0; i < looks; i++){ vec3 m = facing(a0 + (float(i) - .5*float(looks - 1))*1.16*part*da, v, foot, pool, gl); float g = fresnel(max(dot(m, v), 0.), .045); col += around(reflect(-v, m), soft + min(da, 1.)*.07)*g*part; f += g*part; }
  col *= mix(.16, 1., k)*smoothstep(-.02, .10, world.y/max(high, .05) + foot)*mix(1., smoothstep(.045, .15, gl_FragCoord.y/tall_), up);   // dark under the words
  if(glass > .001){ float clear = glass*smoothstep(.06, .75, t); vec3 e = normalize(-v - n*1.25), g = normalize(-v*1.2 - n*.55 + vec3(0., .30, 0.)); col += (1. - f)*clear*(around(vec3(e.x, abs(e.y), abs(e.z)), .03)*.42 + vec3(1., .985, .96)*pane(g, .02)*2.6*up)*(.25 + .75*t); }   // clear ink: you see the light behind it, turned round by every edge
  o = vec4(col*exp(-z*.045), z); }`;
// the drop: a real ball of the same black, stretched by its speed
const DROPVS = `#version 300 es
precision highp float; uniform vec3 eye, drop, speed; uniform vec2 look; uniform float aspect, size; out vec2 q; out vec3 world; void main(){ q = vec2(gl_VertexID & 1, gl_VertexID >> 1)*2. - 1.; vec3 d = drop - eye; vec2 s = vec2(speed.x, speed.y); float l = length(s) + 1e-4; vec2 y = l > .05 ? s/l : vec2(0., 1.), x = vec2(y.y, -y.x); float e = min(l*.14, .5); vec2 o = (x*q.x*(1. - e*.35) + y*q.y*(1. + e))*size; world = drop + vec3(o, 0.); d.xy += o; gl_Position = vec4(2.*look.y*d.x/aspect, 2.*(look.y*d.y + look.x*d.z)/.95, d.z*1.02 - .2, d.z); }`;
const DROPFS = LIGHT + `in vec2 q; in vec3 world; out vec4 o; void main(){ float l = dot(q, q); if(l > 1.) discard; vec3 v = normalize(eye - world), n = normalize(vec3(q, -sqrt(1. - l))); vec3 r = reflect(-v, n); float z = world.z - eye.z; o = vec4(around(r, .02)*fresnel(max(dot(n, v), 0.), .045)*exp(-z*.045), z); }`;
// a lens: sharp in the middle of the thing, soft in front of it and behind it. Gathered at half size on a fixed spiral (no noise), laid over the sharp picture where it is out of focus
const lerp = (a, b, k) => a + (b - a)*k, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), smooth = (a, b, x) => { x = clamp((x - a)/(b - a), 0, 1); return x*x*(3 - 2*x); }, luck = (i) => { const x = Math.sin(i*127.1 + 311.7)*43758.5453; return x - Math.floor(x); };

// as long as nobody can hear it (the first hold on an iPhone, no sound card), the sentence stands there word by word, at the moments the recordings say it (read off their spectrogram, seconds)
const SPOKEN = { en: [[.17, "This"], [.41, "is"], [.60, "still"], [.97, "me."]], ar: [[.10, "لسه"], [.62, "أنا."]] };

export default {
  id: "voice", href: "https://voice.mkcloudapp.com",
  work: "mk-voice", gesture: { en: "hold, then slide", ar: "اضغط ثم حرّك" },
  words: { en: ["MK Voice", "You speak, and another voice comes out."], ar: ["MK Voice", "تتكلّم، فيخرج صوتك صوتًا آخر."] },
  steps: { en: ["Press and hold the ink.", "Keep holding. Slide for another voice."], ar: ["اضغط مطوّلًا على الحبر.", "استمر في الضغط، وتحرّك ليتغيّر الصوت."] },
  open: { en: "Try it yourself", ar: "جرّبه بنفسك" },
  knobs: { high: { en: "How high the spikes stand", ar: "ارتفاع الأشواك", min: .6, max: 1.25, step: .05, is: 1 }, calls: { en: "Seconds until it stirs by itself", ar: "كم ثانية حتى يتحرّك وحده", min: 3.2, max: 9, step: .2, is: 4.4 } },
  demo: [[.9, .47, .62, "down"], [2.5, .48, .62, "move"], [3.3, .66, .60, "move"], [5.0, .67, .61, "move"], [5.8, .85, .60, "move"], [7.6, .84, .61, "move"], [8.2, .84, .61, "up"], [9.2, .84, .61, "move"]], still: 4.1,
  async load(S) {
    const gl = S.gl; this.free();
    this.melt = S.target(192, 192); this.lens = createLens(S, S.tall ? 1 : 4); this.tops = S.target(256, 256, { fmt: "rg16f", mips: true });
    this.table = (TABLE[S.lang] || TABLE.en).map((s) => Float32Array.from(s, (c) => parseInt(c, 36)/35));
    const rows = S.tall ? 18 : 22, segs = S.tall ? 12 : 20, v = [], ix = []; for (let j = 0; j <= rows; j++) for (let i = 0; i <= segs; i++) v.push(j/rows, i/segs*Math.PI*2); for (let j = 0; j < rows; j++) for (let i = 0; i < segs; i++) { const a = j*(segs + 1) + i, b = a + segs + 1; ix.push(a, a + 1, b, b, a + 1, b + 1); }
    this.count = ix.length; this.cells = this.places();
    this.data = new Float32Array(this.cells.length*8); this.vao = gl.createVertexArray(); gl.bindVertexArray(this.vao); this.buf = [0, 1, 2].map(() => gl.createBuffer());
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buf[0]); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buf[1]); gl.bufferData(gl.ARRAY_BUFFER, this.data.byteLength, gl.DYNAMIC_DRAW); for (const [k, n, o] of [[1, 4, 0], [2, 4, 16]]) { gl.enableVertexAttribArray(k); gl.vertexAttribPointer(k, n, gl.FLOAT, false, 32, o); gl.vertexAttribDivisor(k, 1); }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.buf[2]); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW); this.quad = gl.createVertexArray(); gl.bindVertexArray(this.quad);
    const U = { tops: this.melt, melt: this.melt, tall_: S.h, up: 1 }, add = (how, draw) => { gl.enable(gl.BLEND); gl.blendEquation(how); gl.blendFunc(gl.ONE, gl.ONE); draw(); gl.blendEquation(gl.FUNC_ADD); gl.disable(gl.BLEND); }, one = (p, draw) => { S.set(p, U); gl.bindVertexArray(this.vao); draw(); gl.bindVertexArray(this.quad); }, net = () => gl.drawElementsInstanced(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0, 1), four = () => gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, 1);
    const all = await programs(S, { sea: [SEAFS, QUAD, [(p) => S.pass(p, null, U), (p) => { this.lens.begin(); S.set(p, U); gl.drawArrays(gl.TRIANGLES, 0, 3); }]], body: [FS, VS, (p) => { this.lens.begin(); one(p, net); }], ...this.lens.list(), top: [TOPFS, VS, (p) => { S.onto(this.tops); add(gl.MAX, () => one(p, net)); }], hill: [HILLFS, HILLVS, (p) => { S.onto(this.melt); S.set(p, { ...U, tops: null, melt: null }); add(gl.FUNC_ADD, () => { gl.bindVertexArray(this.vao); four(); gl.bindVertexArray(this.quad); }); }], ball: [DROPFS, DROPVS, (p) => { this.lens.begin(); S.set(p, U); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }] }, "voice"); this.lens.take(all); for (const k of ["sea", "body", "top", "hill", "ball"]) this[k] = all[k];
    this.S = S; this.enter(S);
  },
  // the places: a sunflower's order, shaken by a third, so nothing stands in a row. A few giants in the middle; the small ones are bent away by the big ones beside them
  places() {
    const c = [], N = COUNT; for (let i = 0; i < N; i++) { const r = i ? Math.sqrt((i + .5)/N) : 0, a = i*2.39996 + .4, j = i ? .35*1.8/Math.sqrt(N)*(1 - .4*r) : 0, x = Math.cos(a)*r + (luck(i) - .5)*2*j, y = Math.sin(a)*r + (luck(i + 99) - .5)*2*j, g = i < 4 ? 1.75 - i*.13 : 1; c.push({ x, y, r: Math.min(1, Math.hypot(x, y)), a: luck(i + 7), big: g*(i < 4 ? 1 : .42 + .74*luck(i + 31)), thick: i < 4 ? .95 + .25*luck(i + 5) : .42 + 1.0*luck(i + 57)**1.6, h: 0, v: 0 }); }
    for (const p of c) { let bx = p.x*1.0, by = p.y*1.0; for (const q of c) if (q !== p) { const dx = p.x - q.x, dy = p.y - q.y, d = Math.hypot(dx, dy); if (d < .30 && q.big > p.big) { const k = (q.big - p.big)*(1 - d/.30)*.55; bx += dx/d*k; by += dy/d*k; } } p.bx = bx + (luck(p.a*999) - .5)*.26; p.by = by + (luck(p.a*777) - .5)*.26; }
    return c.sort((p, q) => p.y - q.y);      // near ones first: what they hide is never computed
  },
  enter(S) {
    this.au?.bus?.disconnect(); this.hush(); this.mouth?.remove(); this.mouth = null;   // the visit before may have been left in the middle of a word
    Object.assign(this, { move: seaHand(), on: false, t0: 0, cam: 0, camV: 0, C: [0, 2.2], cv: 0, eye: [0, .85, 0], from: 0, voice: 0, seen: 0, V: { ...VOICES[0] }, ring: [9, 0], drop: null, said: -1, slid: false, x0: .5, hint: 0, held: false, gone: false, heard: false, tall: S.tall }); this.cells.forEach((c) => { c.h = c.v = 0; });
  },

  begin(S) { const H = S.hand, a = S.w/S.h, d = Math.min(-.12, -.30 - (H.y - .5)*.95), t = .85/-d; this.C = [(H.x - .5)*a*t, Math.min(1.15*t, 4.5)]; this.cv = 0; this.on = true; this.t0 = S.time; this.said = -1; this.slid = false; this.x0 = H.x; this.from = Math.round(this.voice); this.goal = this.from; this.ring = [0, .10]; this.drop = null; this.hint = 0; this.held = true;
    this.stand = { x: (clamp(H.x, .30, .70) - .5)*a*(S.tall ? .5 : .75), y: S.tall ? clamp(lerp(H.y, .63, .75), .57, .69) : clamp(lerp(H.y, .615, .82), .58, .66) }; S.say && S.say(S.lang === "ar" ? "«لسه أنا.» أربعة أصوات، كلها اصطناعية." : "“This is still me.” Four voices, all of them AI."); if (!this.heard) S.step?.(1); },
  end(S) { if (!this.on) return; this.on = false; this.heard ||= this.slid || this.said >= 2; S.step?.(this.heard ? 2 : 0); let top = null; for (const c of this.cells) if (!top || c.h > top.h) top = c; if (top.h > .12) { const g = this.gap, f = this.lean(top); this.drop = { p: [this.C[0] + top.x*g + Math.sin(f)*top.bx*top.h, top.h*.98, this.C[1] + top.y*g], v: [(top.x || .4)*.10 + .28, 1.9, -.35], r: .036*(S.tall ? .8 : 1) }; this.ring = [-.16, clamp(top.h*.9, .1, .5)]; } this.voice = (Math.round(this.voice) + 1) % 4; this.hush(); },
  lean(c) { return Math.min(1.3, this.V.lean*Math.hypot(c.bx, c.by)); },
  hand(S, e) {
    if (this.gone) return; if (e.type === "down") { if (!this.on) this.begin(S); } else if (e.type === "up") this.end(S);
    else if (e.type === "move" && this.on && !e.event?.key) { const s = (e.x - this.x0)/(S.tall ? .24 : .17); if (Math.abs(s) > .4) this.slid = true; this.goal = this.from + s; }
    else if (e.type === "key" && (e.key === "ArrowLeft" || e.key === "ArrowRight") && this.on) { this.slid = true; this.from = Math.round(this.goal) + (e.key === "ArrowRight" ? 1 : -1); this.goal = this.from; this.x0 = S.hand.x; }
  },
  loud(k, band, t) { const T = this.table[k*3 + band], x = t*60; if (x < 0 || x >= T.length - 1) return 0; const i = x | 0; return lerp(T[i], T[i + 1], x - i); },

  // a tap and a hold reach it from everywhere: it needs no stroke, so every flick leads on
  takes: () => false,

  // the fingertip on the picture (ghost.js)
  hintAt(S, step) { return step || this.on || this.gone ? null : { do: "hold", at: [[.48, .62]] }; },

  frame(S, time, dt) {
    const gl = S.gl, V = this.V, R = S.tall ? .60 : 1.32; this.wideR = R;
    // which voice: four in a circle, each one holds on to you a little
    if (this.on) { const n = Math.floor((time - this.t0)/(SAY + GAP)); if (n !== this.said) { this.said = n; if (n >= 2 && !this.slid) { this.from++; this.goal = this.from; } this.speak(S); } const w = Math.round(this.goal), d = this.goal - w; this.voice = lerp(this.voice, w + Math.sign(d)*Math.pow(Math.abs(d)*2, 3)*.5, 1 - Math.exp(-dt*16)); }
    const c0 = ((this.voice % 4) + 4) % 4, i0 = Math.floor(c0) % 4, i1 = (i0 + 1) % 4, mix = smooth(.2, .8, c0 - Math.floor(c0)); this.weights = [0, 0, 0, 0]; this.weights[i0] += 1 - mix; this.weights[i1] += mix;
    for (const k of KEYS) V[k] = lerp(V[k], lerp(VOICES[i0][k], VOICES[i1][k], mix), 1 - Math.exp(-dt*(this.on ? 14 : 5))); this.gains();
    const said = this.on ? (time - this.t0) % (SAY + GAP) : -1, full = this.gap = R*lerp(1, V.gap, V.gap > 1 ? .45 : .85), foot = full*1.02*Math.sqrt(1/COUNT);
    // the camera sinks down to it and comes back up: a heavy thing, it overshoots once
    const to = this.on ? smooth(.07, .30, time - this.t0) : 0; this.camV += ((to - this.cam)*(this.on ? 34 : 20) - this.camV*(this.on ? 9.5 : 7.6))*dt; this.cam += this.camV*dt; if (!this.on && Math.abs(this.cam) < .0006 && Math.abs(this.camV) < .002) this.cam = this.camV = 0;
    const Z = S.tall ? 3.3 : 3.2, E = S.tall ? .86 : .70, foc = S.tall ? 1.52 : 1.62, F1 = lerp(1.15, foc, clamp(this.cam, 0, 1.1)), st = this.stand || { x: 0, y: .69 }, cam = this.cam; if (this.on && time - this.t0 < 1/60 + 1e-6 || !this.home) this.home = [this.C[0] - st.x*Z/foc, this.C[1] - Z];
    const eye = this.eye = [this.home[0]*cam, lerp(.85, E, cam), this.home[1]*cam], pitch = lerp(.30, .95*(.5 - st.y) + foc*E/Z, cam);
    // it follows the hand sideways through the sea, late
    if (this.on) { const x = this.home[0] + ((clamp(S.hand.x, .24, .76) - .5)*(1.1 - V.gap*.18)*(S.w/S.h)*(S.tall ? .5 : .75))*Z/foc; this.cv += ((x - this.C[0])*26 - this.cv*8.5)*dt; this.C[0] += this.cv*dt; }
    // nobody touches it for four seconds: a few small ones stand up under the pointer, look, and sink
    // what "it" is: a small tuft stirs in the first half second and comes again every few seconds until somebody holds it; after that only when the hand has been away
    this.hint = !this.on && !this.gone && !this.drop && (!this.held || S.hand.still > 4) ? this.hint + dt : 0; const beat = this.hint % (this.held ? 10.9 : S.knob ? S.knob(this, "calls") : 4.4), idle = smooth(.10, .60, beat)*(1 - smooth(1.5, 2.5, beat)); if (this.hint && idle < .01) { const d = Math.min(-.12, -.30 - (clamp(S.hand.y, .58, .72) - .5)*.95), t = .85/-d; this.C = [(clamp(S.hand.x, .28, .72) - .5)*S.w/S.h*t, Math.min(1.15*t, 4.5)]; }
    // every spike is its own spring. The voice starts in the middle and runs outwards; the dark of a voice lifts the middle, its breath makes the rim shiver
    const tallness = S.knob ? S.knob(this, "high") : 1; let high = 0; const n = this.cells.length, D = this.data; for (let i = 0; i < n; i++) { const c = this.cells[i], r = c.r; let goal = 0, w = 40;
      if (this.on) { const t = said - r*.20; let lo = 0, hi = 0; for (let k = 0; k < 4; k++) if (this.weights[k] > .01) { lo += this.weights[k]*(this.loud(k, 0, t)*.8 + this.loud(k, 1, t)*.2); hi += this.weights[k]*this.loud(k, 2, t); }
        const held = time - this.t0, up = smooth(r*.42 - .05, r*.42 + .09, held + dt), dome = Math.pow(Math.max(0, 1 - r*r*.93), .8), rest = .42 + .05*Math.sin(time*2.1 + c.a*6.3 - r*5);      // the first one stands under the finger at once, the others follow outwards
        goal = up*V.high*tallness*(S.tall ? .74 : .66)*(c.big*dome*(rest + .74*lo) + hi*V.rim*(.05 + .16*r)*(.4 + luck(i + (time*30 | 0)*13))); w = (46 + c.a*16)*V.stiff*(held < .25 ? 1.5 : 1); }
      else if (idle) goal = idle*(S.tall ? .22 : .30)*Math.max(0, 1 - r*2.1)*(.6 + .4*c.a)*(1 + .25*Math.sin(time*31 + i));
      if (this.on || idle) { c.v = (c.v + (goal - c.h)*w*w*dt)/(1 + w*.85*dt + w*w*dt*dt); } else if (c.h > 0) c.v -= 17*dt + c.v*1.2*dt; else c.v = 0;
      c.h = Math.max(0, c.h + c.v*dt); if (!this.on && !idle && c.h === 0) c.v = 0; high = Math.max(high, c.h);
      D.set([this.C[0] + c.x*full, this.C[1] + c.y*full, c.h, c.a, c.bx, c.by, c.thick, r], i*8); }
    if (S.box) { const L = SPOKEN[S.lang] || SPOKEN.en, w = this.on && said < SAY - .1 ? L.filter((x) => said >= x[0]).pop() : null, t = w ? w[1] : ""; if (!this.mouth && t) { const m = this.mouth = document.createElement("b"); m.setAttribute("aria-hidden", "true"); m.style.cssText = "position:fixed;z-index:2;inset-inline:0;top:calc(env(safe-area-inset-top) + 8vh);text-align:center;pointer-events:none;color:#f2efe9;font:400 clamp(72px,11.5vmax,210px)/1 Georgia,'Times New Roman',serif;mix-blend-mode:difference"; S.box.append(m); }
      if (this.mouth && this.mouth.textContent !== t) this.mouth.textContent = t; if (t) this.mouth.style.transform = `scale(${lerp(1, V.gap, .6).toFixed(3)},${lerp(1, V.high, .45).toFixed(3)})`; }
    this.high = high; const h = this.move(S, this.on || this.gone); h[2] *= clamp(1 - cam*1.6, 0, 1);
    this.ring[0] += dt; if (this.ring[0] > 3) this.ring[1] = 0;
    if (this.drop) { const d = this.drop; d.v[1] -= (this.gone ? 9.5 : 5.2)*dt; d.p = d.p.map((x, i) => x + d.v[i]*dt); if (d.p[1] < 0) { this.C = [d.p[0], d.p[2]]; this.ring = [0, .16]; this.drop = null; this.plip(); } }
    const U = { hand: h, eye, look: [pitch, F1], mid: [this.C[0], this.C[1], full], up: clamp(cam*1.15, 0, 1), still: clamp(cam*1.2, 0, 1), high, wide: S.tall ? .30 : .56, ring: [this.C[0], this.C[1], Math.max(0, this.ring[0]), this.ring[0] < 0 ? 0 : this.ring[1]*(this.gone ? 1 - smooth(.9, 1.5, time - this.left) : 1)], tops: this.tops, melt: this.melt, form: [V.w, V.a, V.b, foot], glass: V.glass, lean: V.lean, thin: Z/foc/S.h*1.25, tall_: S.h, size: this.drop ? this.drop.r : 0 };
    this.last = h; const quiet = high < .002 && !this.drop && cam === 0; if (quiet) { S.pass(this.sea, null, U); return; }
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buf[1]); gl.bufferSubData(gl.ARRAY_BUFFER, 0, D); const spikes = (P, x) => { S.set(P, { ...U, ...x }); gl.bindVertexArray(this.vao); gl.drawElementsInstanced(gl.TRIANGLES, this.count, gl.UNSIGNED_SHORT, 0, n); gl.bindVertexArray(this.quad); };
    S.onto(this.tops); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); if (high > .002) { gl.enable(gl.BLEND); gl.blendEquation(gl.MAX); gl.blendFunc(gl.ONE, gl.ONE); spikes(this.top, { flatten: 1 }); gl.blendEquation(gl.FUNC_ADD); gl.disable(gl.BLEND); }
    S.mips(this.tops); S.onto(this.melt); gl.clear(gl.COLOR_BUFFER_BIT); if (high > .002) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); S.set(this.hill, U); gl.bindVertexArray(this.vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n); gl.bindVertexArray(this.quad); gl.disable(gl.BLEND); }
    this.lens.begin(); S.set(this.sea, U); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
    if (high > .002) { gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK); spikes(this.body, { flatten: 0 }); gl.disable(gl.CULL_FACE); } if (this.drop) { S.set(this.ball, { ...U, drop: this.drop.p, speed: this.drop.v }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } gl.disable(gl.DEPTH_TEST);
    this.lens.end({ sharp: Z - full*.30, power: clamp(cam, 0, 1)*(S.tall ? 2.6 : 3.4), taps: S.tall ? 18 : 30, wide: .0135 });
  },

  // ---- sound. ctx comes after the first tap; until then the thing moves its mouth without a voice
  sound(ctx, out) { const g = ctx.createGain(); g.connect(out); this.au = { ctx, g, live: [], mix: [] }; fetch(new URL(`../sounds/voice-${this.S && this.S.lang === "ar" ? "ar" : "en"}.mp3`, import.meta.url)).then((r) => r.arrayBuffer()).then((b) => ctx.decodeAudioData(b)).then((b) => { this.au.buf = b; }).catch(() => {}); },
  speak(S) { const A = this.au; if (!A || !A.buf || A.ctx.state !== "running") return; const t = A.ctx.currentTime; this.hush(.02); A.bus = A.ctx.createGain(); A.bus.gain.value = 1; A.bus.connect(A.g); A.mix = VOICES.map((_, k) => { const s = A.ctx.createBufferSource(), g = A.ctx.createGain(); s.buffer = A.buf; g.gain.value = this.weights ? Math.sqrt(this.weights[k]) : +!k; s.connect(g).connect(A.bus); s.start(t, k*SLOT, SAY + GAP); A.live.push(s); return g; }); },
  gains() { const A = this.au; if (A && this.on) A.mix.forEach((g, k) => g.gain.setTargetAtTime(Math.sqrt(this.weights[k]), A.ctx.currentTime, .035)); },
  hush(s = .012) { const A = this.au; if (!A || !A.bus) return; const t = A.ctx.currentTime; A.bus.gain.setTargetAtTime(0, t, s); A.live.splice(0).forEach((x) => { try { x.stop(t + s*6); } catch {} }); A.bus = null; A.mix = []; },
  plip() { const A = this.au; if (!A || A.ctx.state !== "running") return; const t = A.ctx.currentTime, o = A.ctx.createOscillator(), g = A.ctx.createGain(); o.frequency.setValueAtTime(420, t); o.frequency.exponentialRampToValueAtTime(1500, t + .055); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.16, t + .006); g.gain.exponentialRampToValueAtTime(.0005, t + .13); o.connect(g).connect(A.g); o.start(t); o.stop(t + .15); },

  async leave(S) { this.end(S); this.gone = true; const t = this.left = S.time; await new Promise((r) => { const k = () => (S.time - t > 1.55 && this.cam === 0 && !this.drop) || S.time - t > 2.4 ? r() : setTimeout(k, 30); k(); }); },
  free() { const S = this.S; if (this.mouth) { this.mouth.remove(); this.mouth = null; } if (!S) return; const gl = S.gl; this.hush(); this.lens && this.lens.free(); this.lens = null; for (const p of [this.sea, this.body, this.top, this.hill, this.ball]) p && gl.deleteProgram(p.p); this.tops && this.tops.free(); this.melt && this.melt.free(); (this.buf || []).forEach((b) => gl.deleteBuffer(b)); gl.deleteVertexArray(this.vao); gl.deleteVertexArray(this.quad); gl.bindVertexArray(null); this.S = null; },
  test() { return { act: "voice", state: this.on ? "speaks" : this.high > .01 ? "falls" : "still", voice: Math.round(((this.voice % 4) + 4) % 4), high: +(this.high ?? 0).toFixed(3), progress: this.on ? 1 : +clamp(this.cam, 0, 1).toFixed(2), sound: !!(this.au && this.au.buf) }; },
};
