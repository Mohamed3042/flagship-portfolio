// MK Farm. Drops lie in the ink; they get wool and legs and are a flock. Drive them: they run from your hand, together, and squeeze through the gate one after the other. Each gets its number there, and the count lies as light on the wet ground they leave behind.
// Twenty-three of twenty-four. They all look to the hill. Behind it stands the last one. Then they lie down and are drops again.
// Units are metres of the picture: x right, y up, z away from us; the ground is y 0. The sheep is a net made by make/sheep.mjs (a body of soft-joined shapes with curls), it walks in the vertex shader.
import { ROOM, QUAD } from "../stage.js";
import { SEA, seaHand } from "./rest.js";
import { createLens, programs } from "./lens-a.js";
import { mix, clamp, smooth, dice, ears, REST, look, between, floor, project, on } from "./tools-c.js";

const N = 24, LOST = N - 1, READ = 1.6;   // READ: "One is missing." stands a good second before anybody can find it, also when the hand is on the hill already
// sc: length of a body; cam: eye and pitch; gate: x, z, half its width; hill: x, z, how wide, how high; hide: where the last one stands; way: how it comes round; field: where the drops lie; pen: where they stand when they are counted; sum: the middle of the light number and its height
const SET = {
  wide: { sc: .315, cam: [.02, 1.76, -.08, .575], gate: [.62, 3.72, .20], fence: [-1.12, 3.4], hill: [-1.72, 2.92, .40, .50], hide: [-1.70, 3.34], way: [[-.98, 3.24]], field: [-1.02, 1.42, 1.85, 3.22], pen: [-.35, 1.75, 4.05, 5.15], sum: [.02, 2.55, 1.14], sharp: 3.3 },
  tall: { sc: .262, cam: [0, 2.32, -.50, .565], gate: [.18, 3.95, .165], fence: [-.44, 1.5], hill: [-.78, 3.24, .24, .46], hide: [-.72, 3.52], way: [[-.36, 3.50]], field: [-.50, .54, 2.25, 3.42], pen: [-.52, .66, 4.22, 5.15], sum: [.10, 2.70, .86], sharp: 4.3 },
};
const SAY = { en: { miss: `${N - 1} of ${N}. One is missing.`, all: `All ${N} are home.` }, ar: { miss: `${N - 1} من ${N}. واحدة ناقصة.`, all: `كلها في الحظيرة: ${N}.` } };
const EACH = [[3, 4, 0], [4, 4, 16], [5, 4, 32], [6, 2, 48]];   // what every sheep has of its own, 56 bytes each
const NET = (k) => new URL(`../pictures/herd-${k}.bin`, import.meta.url).href;   // three nets of the same sheep: "sheep" for those in front on a wide picture, "mid" for those behind the gate and for the phone, "far" for what stands on its head in the wet ground

// ---- the camera (eye, ahead, up of the picture; right is x) and the light that all things here share
const CAM = `uniform vec3 eye, fwd, up; uniform float aspect, flip; `;
const LAY = CAM + `vec4 lay(vec3 w){ if(flip > .5) w.y = -w.y; vec3 d = w - eye; float det = up.y*fwd.z - fwd.y*up.z, l = (up.y*d.z - up.z*d.y)/det; return vec4(2.*d.x/aspect, 2.*(d.y*fwd.z - fwd.y*d.z)/det, l*1.002 - .0801, l); }`;
// sum: middle x, z, height of the light number, how bright; the number lies on the ground and on every back that stands in it. bar: the lamp of the gate (x, height, z, half its length), lamp: how bright
const LIGHT = `uniform sampler2D nums; uniform vec4 sum, bar; uniform float count, lamp, hall;
float digit(float n, vec2 q){ if(n < .5 || abs(q.x) > .5 || abs(q.y) > .5) return 0.; vec2 c = vec2(mod(n - 1., 6.), floor((n - 1.)/6.)); vec2 u = (c + vec2(q.x + .5, .5 - q.y))/vec2(6., 4.); return textureGrad(nums, u, dFdx(q)/vec2(6., -4.), dFdy(q)/vec2(6., -4.)).r; }
float chalk(vec2 p){ return digit(count, vec2(p.x - sum.x, p.y - sum.y)/sum.z)*sum.w; }
vec3 gate(vec3 w, vec3 n, vec3 v, float dull, float gloss){ vec3 a = bar.xyz; a.x = clamp(w.x, bar.x - bar.w, bar.x + bar.w); vec3 l = a - w; float d = dot(l, l); l /= sqrt(d + 1e-4); vec3 h = normalize(l + v); return vec3(1., .985, .96)*lamp*(dull*max(dot(n, l)*.8 + .2, 0.) + 2.6*gloss*pow(max(dot(n, h), 0.), 60.))/(1. + d*22.); }
`;

// ---- a sheep. i0: x, z, where it looks, step; i1: how it runs, drop 0 .. sheep 1, how it lies, its number; i2: head down, how fresh the number is, size, how deep it is still in the ink; i3: turn of the head, luck
const SHEEPVS = `#version 300 es
precision highp float; layout(location = 0) in vec3 aP; layout(location = 1) in float aL; layout(location = 2) in vec4 aN; layout(location = 3) in vec4 i0; layout(location = 4) in vec4 i1; layout(location = 5) in vec4 i2; layout(location = 6) in vec2 i3; uniform float sc; ` + LAY + `
out vec3 world, nor, own, big; out float wool; flat out vec3 mark; out float form;
mat2 rot(float a){ float s = sin(a), c = cos(a); return mat2(c, s, -s, c); }
void main(){ vec3 p = aP/24000., n = aN.xyz; own = p; wool = aN.w; vec3 B = mix(n, normalize((p - vec3(0., .63, clamp(p.z, -.24, .22)))*vec3(1., 1.05, .75)), wool*smoothstep(.36, .48, p.y)*(1. - smoothstep(.34, .46, p.z))); int leg = int(aL/1000. + .001); float head = (aL - float(leg)*1000.)/255., run = i1.x, lie = i1.z, T = 6.28318; mark = vec3(i1.w, i2.y, i3.y);
  // it walks: the feet cross over; when it runs the front and the hind pair go nearly together
  if(leg > 0){ bool hind = leg > 2; float side = mod(float(leg), 2.), cross_ = (side > .5 ? 0. : .5) + (hind ? .5 : 0.), leap = (hind ? .45 : 0.) + side*.10, ph = i0.w + T*mix(cross_, leap, smoothstep(.55, .95, run)), z0 = hind ? -.285 : .24, kz = hind ? -.335 : .25; float w = smoothstep(.47, .34, p.y), k = smoothstep(.265, .215, p.y), a = run*.62*sin(ph), b = run*1.25*max(cos(ph), 0.)*(hind ? 1. : -1.) ;
    mat2 K = rot(-abs(b)*k); p.zy = K*(p.zy - vec2(kz, .24)) + vec2(kz, .24); n.zy = K*n.zy; mat2 H = rot(a*w); p.zy = H*(p.zy - vec2(z0, .47)) + vec2(z0, .47); n.zy = H*n.zy; p.y = mix(p.y, .05 + p.y*.16, lie*w); }
  float bob = run*(.018 + .05*smoothstep(.5, 1., run))*sin(i0.w*2. + .6), pit = run*.10*smoothstep(.5, 1., run)*sin(i0.w); if(leg == 0){ p.zy = rot(pit)*p.zy; p.y += bob; p.y -= lie*.335*smoothstep(.0, .5, p.y + .2); }
  if(head > 0.){ vec2 c = vec2(.34, .70 - lie*.335); mat2 A = rot(-(i2.x*1.25 - .10*run)*head); p.zy = A*(p.zy - c) + c; n.zy = A*n.zy; mat2 B = rot(i3.x*head); p.xz = B*(p.xz - vec2(0., .36)) + vec2(0., .36); n.xz = B*n.xz; }
  p.x *= 1. + .06*lie*smoothstep(.5, .2, p.y);
  // and out of a drop it comes, into a drop it goes
  float m = i1.y; form = m; if(m < .999){ vec3 u = normalize((own - vec3(0., .56, .04))*vec3(1.35, 1.15, .85)); float t = clamp(u.y*.5 + .5, 0., 1.); vec2 e = normalize(u.xz + 1e-5); float r = .47*sqrt(max(1. - t*t, 0.)); vec3 q = vec3(e.x*r, .34*t, e.y*r), qn = normalize(vec3(e.x*r/.2209, t*.34/.1156, e.y*r/.2209) + vec3(0., 1e-4, 0.)); float k = smoothstep(0., 1., clamp(m*1.5 - .5*(1. - smoothstep(.0, .8, own.y)), 0., 1.)); p = mix(q, p, k); n = normalize(mix(qn, n, k)); B = normalize(mix(qn, B, k)); wool *= k; }
  p *= sc*i2.z; mat2 R = rot(-i0.z); p.xz = R*p.xz; n.xz = R*n.xz; B.xz = R*B.xz; big = B; p.y -= i2.w; world = p + vec3(i0.x, 0., i0.y); nor = n; gl_Position = lay(world); }`;
const SHEEPFS = ROOM + CAM + LIGHT + `in vec3 world, nor, own, big; in float wool, form; flat in vec3 mark; out vec4 o; uniform float sc;
float fleece(vec2 p){ return noise(p*34.)*.6 + noise(p*71.)*.3; }
void main(){ if(world.y < 0.) discard; vec3 w = world, E = eye; vec3 v = normalize(E - w), n = normalize(nor); vec2 t = abs(n.y) > .55 ? own.xz : own.zy; float px = length(fwidth(own))*30., det = wool*clamp(1.3 - px, 0., 1.); if(det > .02){ float e = .010, a = fleece(t); vec2 g = vec2(fleece(t + vec2(e, 0.)) - a, fleece(t + vec2(0., e)) - a)/e*.055*det; n = normalize(n - (abs(n.y) > .55 ? vec3(g.x, 0., g.y) : vec3(0., g.y, g.x))); }
  vec3 m = normalize(big), L = normalize(vec3(-.42, .62, .66)); float nv = max(dot(n, v), 0.), mv = max(dot(m, v), 0.); vec3 r = reflect(-v, n); float soft = mix(.06, .16, wool) + min(length(fwidth(n))*.8, .6), low = mix(1., smoothstep(-.02, .66, own.y)*.8 + .2, form), crease = mix(1., .30 + .70*smoothstep(.62, .98, dot(normalize(nor), m)), wool);
  vec3 c = min(room(r, soft)*fresnel(max(nv, .12), .05), vec3(.34))*mix(1., .85, form); c += form*vec3(1., .985, .96)*crease*(.050*pow(max(dot(m, L)*.62 + .38, 0.), 2.2) + mix(.07, .46, smoothstep(.44, .30, own.z)*wool)*pow(1. - mv, 3.2)*smoothstep(-.35, .75, dot(m, L)) + mix(.03, .10, smoothstep(.44, .30, own.z))*wool*pow(max(dot(n, L), 0.), 5.)*smoothstep(0., .6, dot(m, L)));
  c *= low*hall; vec3 near = gate(w, n, v, .085, .4); c += near;
  float li = chalk(w.xz); c += vec3(1., .985, .96)*li*(.30*pow(max(n.y, 0.), 1.5) + .05);
  // its number, sprayed on its back at the gate
  if(mark.x > .5){ vec3 om = own - vec3(0., .63, clamp(own.z, -.24, .22)); vec2 q = vec2(own.x/.33, (own.y*.80 + own.z*.60 - .375)/.36); float d = digit(mark.x, q)*smoothstep(.10, .45, dot(normalize(om), vec3(0., .60, -.80)))*smoothstep(-.02, -.12, own.z)*form; d *= .80 + .20*noise(own.xz*60. + mark.z*9.); vec3 paint = vec3(.80, .79, .77)*crease*(.34*hall + 1.7*near + li*.4) + vec3(1., .985, .96)*mark.y*1.3; c = mix(c, paint, d*.92); }
  if(flip > .5){ float k = exp(-w.y*w.y/(sc*sc*.16)); o = vec4(c*k, k); return; } o = vec4(c, dot(w - E, normalize(fwd))); }`;

// ---- posts and rails: round, black, wet. Each lies between two points; w of the second is its thickness, below 0 it is the lamp
const POSTVS = `#version 300 es
precision highp float; layout(location = 0) in vec3 g; layout(location = 1) in vec4 a; layout(location = 2) in vec4 b; ` + LAY + `out vec3 world, nor; flat out float glow; out vec2 at; uniform float sunk;
void main(){ vec3 d = b.xyz - a.xyz; float L = length(d), r = abs(b.w); d /= L; vec3 u = normalize(abs(d.y) > .7 ? cross(d, vec3(0., 0., 1.)) : cross(d, vec3(0., 1., 0.))), w = cross(u, d); nor = u*g.x + w*g.y; float wob = 1. + .10*sin(g.z*L*31. + a.x*17.)*step(0., b.w); at = vec2(g.x, g.z*L); world = mix(a.xyz, b.xyz, clamp(g.z, 0., 1.)) + nor*r*wob*(g.z > 1. ? 0. : 1.); if(g.z >= 1.) nor = normalize(mix(nor, d, .8)); world.y -= sunk; glow = b.w < 0. ? 1. : 0.; gl_Position = lay(world); }`;
const POSTFS = ROOM + CAM + LIGHT + `in vec3 world, nor; flat in float glow; in vec2 at; out vec4 o; void main(){ if(world.y < 0.) discard; vec3 v = normalize(eye - world), n = normalize(nor + .22*(vec3(noise(at*vec2(9., 40.) + world.x*3.), noise(at*vec2(40., 9.) + world.x*5.), noise(at*vec2(20., 22.))) - .5)); float z = dot(world - eye, normalize(fwd)); if(glow > .5){ if(flip > .5) discard; o = vec4(vec3(1., .985, .96)*(.10 + lamp*2.4), z); return; }
  vec3 c = min(room(reflect(-v, n), .16)*fresnel(max(dot(n, v), .08), .05), vec3(.35))*hall + vec3(.012)*pow(1. - max(dot(n, v), 0.), 2.) + gate(world, n, v, .10, .9) + vec3(1., .985, .96)*chalk(world.xz)*.05; if(flip > .5){ float k = exp(-world.y*4.); o = vec4(c*k, k); return; } o = vec4(c, z); }`;

// ---- the ground: the sea of the beginning, grown calm; the hill is the same ink, swollen. Steps ring in it, everything stands on its head in it
const GROUND = ROOM + LIGHT + SEA + `uniform vec3 eye, fwd, up; uniform float flip, calm, amb; uniform sampler2D mirror, rip; uniform vec4 area, hill;
vec3 seen(vec3 w){ vec3 d = w - eye; float det = up.y*fwd.z - fwd.y*up.z, l = (up.y*d.z - up.z*d.y)/det; return vec3(d.x/aspect, (d.y*fwd.z - fwd.y*d.z)/det, 1.)/max(l, .05)*vec3(1., 1., 0.) + vec3(.5, .5, l); }
vec2 steps(vec2 p){ vec2 u = (p - area.xy)/area.zw; if(u.x < .01 || u.y < .01 || u.x > .99 || u.y > .99) return vec2(0.); vec2 e = 1./vec2(textureSize(rip, 0)); return vec2(texture(rip, u - vec2(e.x, 0.)).r - texture(rip, u + vec2(e.x, 0.)).r, texture(rip, u - vec2(0., e.y)).r - texture(rip, u + vec2(0., e.y)).r); }
vec3 ink(vec3 w, vec3 lean, float t){ vec3 v = normalize(eye - w), n = seaN(w.xz, t); vec2 s = steps(w.xz); n.xz = n.xz*calm + s*2.6 + lean.xz; n = normalize(n); vec3 r = reflect(-v, n); r.y = abs(r.y) + 1e-4; vec3 c = room(r, .015 + t*.010 + (1. - calm)*.62)*amb; float f = fresnel(max(dot(n, v), 0.), .045);
  vec3 q = seen(vec3(w.x + r.x*.22, -(w.y*0. + r.y*.22), w.z + r.z*.22)); vec4 m = textureLod(mirror, q.xy, 1.2); vec2 k = smoothstep(vec2(.5), vec2(.47), abs(q.xy - .5)); m *= k.x*k.y; c = c*(1. - min(m.a, 1.)*step(.05, amb)) ; c = c*f + m.rgb*max(f, .10)*(1. - calm)*1.4;
  vec2 b = w.xz + n.xz*.045; float li = chalk(b); if(li > 0.){ li *= .76 + .34*noise(w.xz*vec2(5., 3.) + 3.) + .14*noise(mat2(.94, .34, -.34, .94)*w.xz*vec2(14., 95.)); c += vec3(1., .985, .96)*li*(.42 + 1.5*max(dot(s, vec2(.6, .8)), -.12)); } c += gate(w, n, v, .012, .35); return c*exp(-t*.045); }
`;
const FLOORFS = GROUND + `in vec2 uv; out vec4 o; void main(){ vec2 q = (uv - .5)*vec2(aspect, 1.); vec3 d = normalize(vec3(q.x, up.yz*q.y + fwd.yz)); if(d.y > -.004){ o = vec4(0., 0., 0., 60.); return; } float t = -eye.y/d.y; o = vec4(ink(eye + d*t, vec3(0.), t), t*dot(d, normalize(fwd))); }`;
const HILLVS = `#version 300 es
precision highp float; layout(location = 0) in vec2 g; uniform vec4 hill; out vec3 world; out vec3 lean; ` + LAY + `void main(){ float r = g.y*3.0*hill.z; vec2 d = vec2(cos(g.x), sin(g.x)); float s2 = hill.z*hill.z, e = exp(-r*r/(2.*s2)), rim = exp(-4.5), h = max(e - rim, 0.)*hill.w; world = vec3(hill.x + d.x*r, h, hill.y + d.y*r); lean = vec3(d.x, 0., d.y)*(r/s2*e*hill.w)*(1. - smoothstep(.55, 1., g.y)); gl_Position = lay(world); }`;
const HILLFS = GROUND + `in vec3 world, lean; out vec4 o; void main(){ vec3 d = world - eye; float t = length(d); if(flip > .5){ vec3 v = normalize(eye - world), n = normalize(vec3(lean.x, 1., lean.z)); o = vec4(room(reflect(-v, n), .08)*fresnel(max(dot(n, v), 0.), .045), 1.); return; } float up_ = clamp(world.y/max(hill.w, 1e-3), 0., 1.); vec3 n = normalize(vec3(lean.x, 1., lean.z) + up_*.30*(vec3(noise(world.xz*6.), .5, noise(world.xz*6. + 9.)) - .5)); vec3 c = ink(world, lean + up_*.16*(vec3(noise(world.xz*5.), .5, noise(world.xz*5. + 9.)) - .5), t); c = mix(c, min(c, vec3(.30)), up_) + vec3(1., .985, .96)*smoothstep(.0, .5, up_)*(.020*pow(max(dot(n, normalize(vec3(.45, .62, -.55))), 0.), 2.) + .30*pow(1. - max(dot(n, -d/t), 0.), 4.)); o = vec4(c, dot(d, normalize(fwd))); }`;
// the rings: height and speed; 24 feet stir it
const RIPS = `in vec2 uv; out vec4 o; uniform sampler2D a; uniform vec4 area, feet[${N}]; void main(){ vec2 e = 1./vec2(textureSize(a, 0)); vec2 c = texture(a, uv).rg; float s = (texture(a, uv + vec2(e.x, 0.)).r + texture(a, uv - vec2(e.x, 0.)).r + texture(a, uv + vec2(0., e.y)).r + texture(a, uv - vec2(0., e.y)).r)*.25; float v = (c.g + (s - c.r)*1.15)*.972, h = (c.r + v)*.996; vec2 p = area.xy + uv*area.zw; for(int i = 0; i < ${N}; i++){ vec4 f = feet[i]; if(f.z == 0.) continue; vec2 d = p - f.xy; h += f.z*exp(-dot(d, d)/f.w); } vec2 b = smoothstep(vec2(0.), vec2(.05), uv)*smoothstep(vec2(1.), vec2(.95), uv); o = vec4(vec2(h, v)*b.x*b.y, 0., 1.); }`;

export default {
  id: "herd", work: "mk-farm", gesture: { en: "drive them home", ar: "سُقها إلى الحظيرة" }, href: "https://mohamed3042.github.io/mk-farm-prototype/",
  words: { en: ["MK Farm", "A sheep farm's day, in Arabic, on one phone."], ar: ["MK Farm", "يوم مزرعة الأغنام كله بالعربي على هاتف واحد."] },
  steps: { en: ["Herd them through the gate.", "Look for it behind the hill."], ar: ["سُق الأغنام عبر البوابة.", "ابحث عنها خلف التلّ."] },
  open: { en: "See the app", ar: "شاهد التطبيق" },
  knobs: { shy: { en: "How shy they are", ar: "سرعة خوفها", min: .7, max: 1.5, step: .1, is: 1 }, glow: { en: "How bright the number is", ar: "سطوع الرقم", min: .6, max: 1.5, step: .1, is: 1 } },
  get demo() { const T = innerHeight > innerWidth; return T ? [[2.3, .10, .66, "down"], [3.3, .80, .66, "move"], [4.4, .25, .60, "move"], [5.4, .85, .55, "move"], [6.4, .30, .50, "move"], [7.4, .60, .46, "move"], [7.6, .60, .46, "up"], [9.0, .14, .42, "down"], [9.6, .10, .385, "move"], [9.8, .10, .385, "up"], [13.2, .6, .6, "move"]] : [[2.3, .30, .74, "down"], [3.3, .70, .72, "move"], [4.4, .36, .60, "move"], [5.4, .72, .56, "move"], [6.4, .42, .50, "move"], [7.4, .60, .46, "move"], [7.6, .60, .46, "up"], [9.0, .25, .36, "down"], [9.6, .24, .33, "move"], [9.8, .24, .33, "up"], [13.2, .5, .6, "move"]]; },
  still: 6.0,

  async load(S) {
    this.free(S); const gl = S.gl, R = this.R = {}; this.S = S; this.was = gl.getParameter(34229); this.set = SET[S.tall ? "tall" : "wide"]; this.tall = S.tall; this.lens = createLens(S, S.tall ? 2 : 4); this.move = seaHand(); this.mirror(S); R.rip = S.pair(320, 320, { fmt: "rg16f" });
    const kinds = S.tall ? ["mid", "far"] : ["sheep", "mid", "far"], bins = await Promise.all(kinds.map(async (k) => (await fetch(NET(k))).arrayBuffer())); R.none = this.array(gl); R.nums = this.numbers(S); if (!this.R) return;
    this.data = new Float32Array(N*14); { const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, this.data.byteLength, gl.DYNAMIC_DRAW); R.each = { buf, free() { gl.deleteBuffer(buf); } }; }
    bins.forEach((bin, k) => { const [np, nt] = new Uint32Array(bin, 0, 2), vao = gl.createVertexArray(), B = [0, 1].map(() => gl.createBuffer()); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, B[0]); gl.bufferData(gl.ARRAY_BUFFER, new Uint8Array(bin, 8, np*12), gl.STATIC_DRAW); [[0, 3, gl.SHORT, false, 0], [1, 1, gl.SHORT, false, 6], [2, 4, gl.BYTE, true, 8]].forEach(([i, n, t, norm, off]) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, t, norm, 12, off); });
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, B[1]); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint8Array(bin, 8 + np*12, nt*6), gl.STATIC_DRAW); gl.bindBuffer(gl.ARRAY_BUFFER, R.each.buf); EACH.forEach(([i, n, off]) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 56, off); gl.vertexAttribDivisor(i, 1); }); gl.bindVertexArray(R.none.vao); R[kinds[k]] = { vao, n: nt*3, from: 0, free() { gl.deleteVertexArray(vao); B.forEach((b) => gl.deleteBuffer(b)); } }; });
    this.wood(S); this.mound(S); const one = (p) => { S.set(p, {}); gl.drawArrays(gl.TRIANGLES, 0, 3); }, both = [(p) => { S.onto(R.mirror); one(p); }, (p) => { this.lens.begin(); one(p); }];
    const all = await programs(S, { rips: [RIPS, QUAD, (p) => S.pass(p, R.rip.write, {})], floor: [FLOORFS, QUAD, both[1]], hill: [HILLFS, HILLVS, both], sheep: [SHEEPFS, SHEEPVS, both], post: [POSTFS, POSTVS, both], ...this.lens.list() }, "herd");
    this.lens.take(all); for (const k of ["rips", "floor", "hill", "post"]) R[k + "P"] = all[k]; R.sheepP = all.sheep; this.enter(S);
  },
  array: (gl) => { const vao = gl.createVertexArray(); return { vao, free() { gl.deleteVertexArray(vao); } }; },
  mirror(S) { const gl = S.gl, R = this.R; R.mirror && R.mirror.free(); const m = S.target(S.w/2, S.h/2, { mips: true }), d = gl.createRenderbuffer(), off = m.free; gl.bindRenderbuffer(gl.RENDERBUFFER, d); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, m.w, m.h); gl.bindFramebuffer(gl.FRAMEBUFFER, m.f); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, d); m.free = () => { gl.deleteRenderbuffer(d); off(); }; R.mirror = m; },
  numbers(S) {   // 1 to 24, six in a row, white on nothing
    const gl = S.gl, W = 256, c = document.createElement("canvas"); c.width = W*6; c.height = W*4; const x = c.getContext("2d"), fam = getComputedStyle(document.body).fontFamily || "Georgia, serif"; x.fillStyle = "#000"; x.fillRect(0, 0, c.width, c.height); x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "alphabetic"; x.direction = "ltr";
    for (let n = 1; n <= N; n++) { const t = String(n); let px = 300; x.font = `600 ${px}px ${fam}`; const m = x.measureText("24"); px *= Math.min(1, W*.90/m.width); x.font = `600 ${px}px ${fam}`; const k = x.measureText("0"); x.fillText(t, ((n - 1) % 6 + .5)*W, Math.floor((n - 1)/6)*W + W/2 + (k.actualBoundingBoxAscent - k.actualBoundingBoxDescent)/2); }
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return { t, free() { gl.deleteTexture(t); } };
  },
  wood(S) {   // the fence: posts, two rails, the high gate with its lamp
    const gl = S.gl, R = this.R, P = this.set, [gx, gz, gw] = P.gate, k = P.sc/.315, L = [], rnd = dice(5), put = (a, b, r) => L.push(...a, 0, ...b, r); const [x0, x1] = P.fence, step = .40*k;
    for (const s of [-1, 1]) { const from = gx + s*gw, to = s < 0 ? x0 : x1, n = Math.max(1, Math.round(Math.abs(to - from)/step)); let last = null; for (let i = 0; i <= n; i++) { const x = mix(from, to, i/n), h = (i ? .27 : .60)*k*(i ? .94 + .12*rnd() : 1), z = gz + (i ? (rnd() - .5)*.02 : 0), lean = i ? (rnd() - .5)*.02 : 0; put([x, 0, z], [x + lean, h, z], (i ? .0135 : .019)*k); if (last) for (const y of [.115, .215]) put([last, (y + (rnd() - .5)*.012)*k, gz - .012], [x, (y + (rnd() - .5)*.012)*k, gz - .012], .0085*k); last = x; } }
    put([gx - gw - .05*k, .565*k, gz], [gx + gw + .05*k, .565*k, gz], .017*k); put([gx - gw + .03, .535*k, gz], [gx + gw - .03, .535*k, gz], -.006*k); this.bar = [gx, .53*k, gz, gw - .03];
    const v = [], SEG = 12, H = [0, .5, 1, 1.01]; H.forEach((h) => { for (let i = 0; i <= SEG; i++) v.push(Math.cos(i/SEG*6.28318), Math.sin(i/SEG*6.28318), h); }); const x = []; for (let j = 0; j < H.length - 1; j++) for (let i = 0; i < SEG; i++) { const p = j*(SEG + 1) + i, q = p + SEG + 1; x.push(p, p + 1, q, q, p + 1, q + 1); }
    R.wood && R.wood.free(); const vao = gl.createVertexArray(), B = [0, 1, 2].map(() => gl.createBuffer()); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, B[0]); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, B[1]); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(x), gl.STATIC_DRAW); gl.bindBuffer(gl.ARRAY_BUFFER, B[2]); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(L), gl.STATIC_DRAW); [1, 2].forEach((i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 32, (i - 1)*16); gl.vertexAttribDivisor(i, 1); }); gl.bindVertexArray(R.none.vao);
    R.wood = { vao, n: x.length, k: L.length/8, free() { gl.deleteVertexArray(vao); B.forEach((b) => gl.deleteBuffer(b)); } };
  },
  mound(S) { const gl = S.gl, R = this.R, A = 72, r = 40, v = [], x = []; for (let j = 0; j <= r; j++) for (let i = 0; i <= A; i++) v.push(i/A*6.283185, j/r); for (let j = 0; j < r; j++) for (let i = 0; i < A; i++) { const p = j*(A + 1) + i, q = p + A + 1; x.push(p, p + 1, q, q, p + 1, q + 1); } const vao = gl.createVertexArray(), B = [0, 1].map(() => gl.createBuffer()); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, B[0]); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, B[1]); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(x), gl.STATIC_DRAW); gl.bindVertexArray(R.none.vao); R.mound = { vao, n: x.length, free() { gl.deleteVertexArray(vao); B.forEach((b) => gl.deleteBuffer(b)); } }; },

  enter() { this.E?.still();
    const P = this.set, rnd = this.rnd = dice(31), [x0, x1, z0, z1] = P.field, L = []; for (let i = 0; i < N - 1; i++) { let best = null, far = -1; for (let k = 0; k < 24; k++) { const c = [mix(x0, x1, rnd()), mix(z0, z1, rnd())], d = L.reduce((m, b) => Math.min(m, Math.hypot(b.x - c[0], b.z - c[1])), 9); if (d > far) { far = d; best = c; } } L.push(this.one(best[0], best[1], rnd()*6.28)); }
    L.push(Object.assign(this.one(P.hide[0], P.hide[1], 2.6), { lost: true })); this.L = L;
    const [a, b, c, d] = P.pen, s = P.sc*.74, spots = []; for (let z = d; z > c; z -= s*1.25) for (let x = a + ((spots.length % 2) ? s*.5 : 0); x < b; x += s*1.05) spots.push([x + (rnd() - .5)*s*.4, z + (rnd() - .5)*s*.4]); const gx = P.gate[0]; this.spots = spots.sort((p, q) => (q[1] - Math.abs(q[0] - gx)*.55) - (p[1] - Math.abs(p[0] - gx)*.55)).slice(0, N); while (this.spots.length < N) this.spots.push([mix(a, b, rnd()), mix(c, d, rnd())]);
    Object.assign(this, { t: 0, dog: null, count: 0, flash: 0, full: 0, miss: 0, found: 0, said: 0, idle: 0, hint: 0, gone: 0, shown: 0, feet: new Float32Array(N*4), tap: null, key: 0, bell: 0 }); if (this.R && this.R.rip) { const gl = this.S.gl; for (const x of [this.R.rip.read, this.R.rip.write]) { this.S.onto(x); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); } }
  },
  one(x, z, h) { const r = this.rnd; return { x, z, h, vx: 0, vz: 0, ph: r()*6.28, run: 0, fear: 0, num: 0, fresh: 0, head: 0, turn: 0, want: h, wait: .15 + .55*r(), up: r(), eat: r()*5, luck: r(), in: false, foot: 0 }; },

  // ---- the hand on the ground
  at(x, y) { const S = this.S; return this.cam ? floor(this.cam, (x - .5)*S.w/S.h, .5 - y) : null; },
  hand(S, e) {
    if (this.gone) return; if (e.type !== "move" || S.hand.down) { this.idle = 0; this.hint = 0; } const key = !!e.key;
    if (e.type === "down") { this.lifted = false; if (this.full) { this.tap = { x: e.x, y: e.y, t: this.t }; return; } if (key) { this.key = 1; return; } const p = this.at(e.x, e.y); this.dog = p && { x: p[0], z: p[1], on: true }; }
    else if (e.type === "move") { const p = this.at(e.x, e.y); if (p) this.dog = { x: p[0], z: p[1], on: S.hand.down }; }
    else if (e.type === "up") { const D = this.tap; this.tap = null; this.key = 0; if (this.full && D && this.t - this.full > 1.2 && this.t - D.t < .4 && Math.hypot(e.x - D.x, e.y - D.y) < .03 && S.go && !key) return S.go(this.href); if (this.dog) this.dog.on = false; if (e.event?.pointerType === "touch") this.lifted = true; }
  },

  // ---- the flock: away from the hand, together, not on each other's feet, and where one goes the others follow
  flock(dt) {
    const P = this.set, L = this.L, sc = P.sc, [gx, gz, gw] = P.gate, shy = this.shy, out = L.filter((b) => !b.in && !b.lost), t = this.t; let cx = 0, cz = 0; for (const b of out) { cx += b.x/out.length; cz += b.z/out.length; }
    let dog = this.dog && { x: this.dog.x, z: this.dog.z, r: (this.dog.on ? 1.05 : .62)*Math.sqrt(sc/.315)*shy, p: this.dog.on ? 5.6 : 2.8 }; if (this.lifted) { this.dog = null; this.lifted = false; }   // a finger that is gone frightens nobody; the shortest tap was still seen once
    if (this.key) { if (this.miss && !this.found) { if (t - this.miss > READ) this.find(); } else if (out.length) { const dx = gx - cx, dz = gz - cz, d = Math.hypot(dx, dz) || 1; dog = { x: cx - dx/d*.42, z: cz - dz/d*.42, r: 1.2, p: 5 }; for (const b of out) b.fear = Math.max(b.fear, .8); } }
    if (this.miss && !this.found && dog && this.t - this.miss > READ && (this.nearPic(P.hide) < .17 || Math.min(Math.hypot(dog.x - P.hide[0], dog.z - P.hide[1]), Math.hypot(dog.x - P.hill[0], dog.z - P.hill[1])) < P.hill[2]*2.1)) this.find();
    const share = this.count/(N - 1);
    for (const b of L) {
      if (b.lost && !this.found) { b.want = 0; b.eat += dt; b.head += ((this.miss ? 0 : 1) - b.head)*dt*2; b.run += (0 - b.run)*dt*4; if (this.miss) b.turn = .5*Math.sin(t*1.3); continue; }
      let ax = 0, az = 0, top = .16, F; const m = t > b.wait + 1.35 ? 1 : 0;
      if (b.in) { const s = b.spot, dx = s[0] - b.x, dz = s[1] - b.z, d = Math.hypot(dx, dz); top = clamp(d*2.4, 0, .85); if (d > .05) { ax += dx/d*4; az += dz/d*4; } b.fear = Math.max(0, b.fear - dt); F = b.fear; }
      else {
        if (dog && m) { const dx = b.x - dog.x, dz = b.z - dog.z, d = Math.hypot(dx, dz) + 1e-3; if (d < dog.r) { const k = 1 - d/dog.r; ax += dx/d*k*dog.p; az += dz/d*k*dog.p; b.fear = Math.max(b.fear, Math.min(1, k*1.7 + .15)); } }
        b.fear = Math.max(0, b.fear - dt*.42); F = b.fear; if (b.path) { F = b.fear = 1; }
        if (F > .02 && !b.path) { const dx = cx - b.x, dz = cz - b.z, d = Math.hypot(dx, dz) + 1e-3; const w = F*Math.min(1, d*1.6)*2.1; ax += dx/d*w; az += dz/d*w; }
        // the gate draws those who are near it and on the run, more the more are already through
        const g = Math.hypot(gx - b.x, gz - b.z), pull = b.path ? 1 : F*smooth(2.3 + 1.6*share, .25, g)*(1.05 + 1.3*share); if (pull > .01) { const thru = Math.abs(b.x - gx) < gw*.62 && b.z > gz - .42, aim = b.path && b.path.length ? b.path[0] : thru ? [gx, gz + .5] : [gx, gz - .24*sc/.315], dx = aim[0] - b.x, dz = aim[1] - b.z, d = Math.hypot(dx, dz) + 1e-3; ax += dx/d*pull*5; az += dz/d*pull*5; if (b.path && b.path.length && d < .30) b.path.shift(); }
        top = .05 + 1.35*Math.min(1, F*1.5); if (Math.abs(b.z - gz) < .30 && Math.abs(b.x - gx) < gw) top = Math.min(top, .74); if (F < .03) top = 0;
        // the hill is steep
        const hx = b.x - P.hill[0], hz = b.z - P.hill[1], hd = Math.hypot(hx, hz) + 1e-3, hr = P.hill[2]*1.75; if (hd < hr && !b.path) { const k = (hr - hd)*24; ax += hx/hd*k; az += hz/hd*k; }
        const lim = this.tall ? .66 : 2.0; if (b.x > lim) ax -= (b.x - lim)*20; if (b.x < -lim) ax += (-lim - b.x)*20; const low = this.tall ? 2.1 : 1.45; if (b.z < low) az += (low - b.z)*20;
      }
      const o = sc*.34, bs = Math.sin(b.h)*o, bc = Math.cos(b.h)*o; for (const c of L) { if (c === b || (c.lost && !this.found)) continue; const dx = b.x - c.x, dz = b.z - c.z, d = Math.hypot(dx, dz) + 1e-4; if (d < sc*1.35) { const cs = Math.sin(c.h)*o, cc = Math.cos(c.h)*o, D = sc*.56; for (const p of [-1, 1]) for (const q of [-1, 1]) { const ex = dx + bs*p - cs*q, ez = dz + bc*p - cc*q, e = Math.hypot(ex, ez) + 1e-4; if (e < D) { const k = (1 - e/D)*(b.in && b.still ? 3 : 15); ax += ex/e*k; az += ez/e*k; } } } if (F > .3 && d < sc*2 && !b.in && !c.in) { ax += (c.vx - b.vx)*.10; az += (c.vz - b.vz)*.10; } }
      b.vx += ax*dt; b.vz += az*dt; const v = Math.hypot(b.vx, b.vz), slow = Math.exp(-dt*(F > .05 ? 1.6 : 4.5)); b.vx *= slow; b.vz *= slow; if (v > top) { const k = mix(1, top/v, Math.min(1, dt*9)); b.vx *= k; b.vz *= k; }
      b.x += b.vx*dt; b.z += b.vz*dt; const edge = .13*sc/.315;
      // the fence holds them; between the posts they go one behind the other
      if (!b.in) { const free_ = Math.abs(b.x - gx) < gw - .02; if (b.z > gz - edge && !free_) { if (b.z < gz) { b.z = gz - edge; b.vz = Math.min(0, b.vz); } } if (free_ && Math.abs(b.z - gz) < .16) { const r = gw - .075*sc/.315; b.x = clamp(b.x, gx - r, gx + r); } if (b.z > gz && free_) this.pass(b); } else if (b.z < gz + edge && b.z > gz - .3 && t - b.t0 > .4) b.z = Math.max(b.z, gz + edge);
      // which way it looks, how its legs go
      const sp = Math.hypot(b.vx, b.vz); if (sp > .07) { b.want = Math.atan2(b.vx, b.vz); b.still = 0; } else { b.still = (b.still || 0) + dt; if (b.in && this.miss && !this.full) { const q = this.L[LOST]; b.look = Math.atan2(q.x - b.x, q.z - b.z); } else b.look = null; }
      let dh = b.want - b.h; dh = Math.atan2(Math.sin(dh), Math.cos(dh)); b.h += clamp(dh, -9*dt, 9*dt)*(sp > .07 ? 1 : .3); const run = clamp(sp/1.15); b.run += (Math.max(run, sp > .06 ? .28 : 0) - b.run)*Math.min(1, dt*9); b.ph += dt*(sp/sc*3.1 + (sp > .06 ? 3 : 0));
      const calm = b.still > .7 && F < .04; b.eat += dt; const eats = calm && !(b.in && this.miss && !this.full) && Math.sin(b.eat*.9 + b.luck*9) > -.35; b.head += ((eats ? 1 : 0) - b.head)*Math.min(1, dt*(eats ? 2 : 7)); let q = 0; if (b.look != null) { q = b.look - b.h; q = clamp(Math.atan2(Math.sin(q), Math.cos(q)), -1.25, 1.25); } b.turn += (q - b.turn)*Math.min(1, dt*3.5);
      if (sp > .10) { b.foot -= dt*sp/sc*2.3; if (b.foot < 0) { b.foot = 1; b.hit = Math.min(1, .35 + sp); this.steps_ = (this.steps_ || 0) + b.hit; } }
    }
  },
  nearPic(p) { const S = this.S, H = S.hand, q = project(this.cam, [p[0], .12, p[1]]); return Math.hypot((H.x - .5)*S.w/S.h - q[0], .5 - H.y - q[1]); },
  pass(b) { b.in = true; b.t0 = this.t; b.fear = .5; b.path = null; b.spot = this.spots[this.count]; b.num = ++this.count; for (const c of this.L) if (!c.in && !c.lost) c.fear = Math.max(c.fear, .30 + .35*this.count/N); b.fresh = 1; this.flash = 1; this.tock(b.num); },
  find() { if (this.found) return; this.found = this.t; const b = this.L[LOST]; b.fear = 1; b.path = this.set.way.map((p) => [...p]); b.path.push([this.set.gate[0], this.set.gate[1] - .22]); this.ring(1); },

  // the sheep that are still out, and room behind them for the finger that drives them. Then the hill
  seat(p, h = .10) { const S = this.S, q = project(this.cam, [p[0], h, p[1]]); return [.5 + q[0]/(S.w/S.h), .5 - q[1]]; },
  hill() { const P = this.set; return this.miss && !this.found && !this.gone && this.cam ? [this.seat(P.hill, .12), this.seat(P.hide, .12)] : null; },
  takes(S, x, y) { if (this.full || this.gone || !this.cam) return false; const h = this.hill(), low = 76/S.canvas.clientHeight; if (h) return on(S, x, y, h, 44); return this.L.some((b) => { if (b.in || b.lost && !this.found) return false; const q = this.seat([b.x, b.z]); return on(S, x, y, [q, [q[0], q[1] + low]], S.tall ? 30 : 40); }); },

  // the fingertip on the picture (ghost.js): behind the last one, and on to the gate
  hintAt(S, step) { if (!this.cam || this.gone || this.full || this.t < 1.2) return null; if (step) { const h = this.hill(); return h && { do: "tap", at: [h[0]] }; } const out = this.L.filter((b) => !b.in && !b.lost); if (!out.length) return null; if (!out.includes(this.last_)) this.last_ = out.reduce((m, b) => (b.z < m.z ? b : m)); const q = this.seat([this.last_.x, this.last_.z]), g = this.seat(this.set.gate); return { do: "stroke", s: 1.3, at: [[q[0], q[1] + 40/S.canvas.clientHeight], [g[0], g[1] + .02]] }; },

  frame(S, time, dt) {
    const gl = S.gl, R = this.R, P = this.set, knob = (k, d) => (S.knob ? S.knob(this, k) : d); this.t += dt; const t = this.t; this.idle += dt; if (this.gone) this.gone += dt; const G = this.gone, L = this.L; this.shy = knob("shy", 1);
    const come = smooth(.05, 1.7, t)*(1 - smooth(.45, 1.45, G)), C = this.cam = between(REST, look(P.cam[0], P.cam[1], P.cam[2], P.cam[3], 1.15), come), stand = smooth(.5, 1.6, t)*(1 - smooth(.05, .8, G));
    // ---- nobody touches it: the first ones find the way by themselves
    if (!G && t > 2.2 && this.idle > 3.2 && !this.dog && this.count < 3 && !this.full) { this.hint += dt; const near = L.filter((b) => !b.in && !b.lost).sort((a, b) => Math.hypot(a.x - P.gate[0], a.z - P.gate[1]) - Math.hypot(b.x - P.gate[0], b.z - P.gate[1]))[0]; if (near && this.hint > .6) { near.fear = Math.max(near.fear, .55); near.path ||= []; near.walk = true; } }
    if (!G) this.flock(Math.min(dt, .034));
    if (!this.miss && this.count === N - 1) { this.miss = t; } if (this.miss && this.said < 1 && t - this.miss > .55) { this.said = 1; S.say?.((SAY[S.lang] || SAY.en).miss); S.step?.(1); }
    if (!this.full && this.count === N) { this.full = t; S.say?.((SAY[S.lang] || SAY.en).all); S.step?.(2); this.dog = null; this.done(); }
    if (this.miss && !this.found && !G) { this.bell -= dt; if (this.bell < 0) { this.bell = 1.9; this.ring(.5); } }
    this.flash *= Math.exp(-dt*4.2); this.shown += ((this.count ? 1 : 0) - this.shown)*Math.min(1, dt*3);
    // ---- the rings of the steps
    const feet = this.feet; feet.fill(0); L.forEach((b, i) => { if (b.hit) { const s = Math.sin(b.h), c = Math.cos(b.h), side = (b.ph > 3 ? 1 : -1)*.10*P.sc; feet.set([b.x + c*side + s*.2*P.sc, b.z - s*side + c*.2*P.sc, -.020*b.hit, .0011], i*4); b.hit = 0; } else if (t > b.wait && !b.born) { b.born = 1; feet.set([b.x, b.z, .05, .012], i*4); } else if (G > .35 && !b.off) { b.off = 1; feet.set([b.x, b.z, -.05, .012], i*4); } });
    const area = this.tall ? [-1.1, 1.9, 2.2, 3.5] : [-2.3, 1.2, 4.6, 4.2]; S.pass(R.ripsP, R.rip.write, { a: R.rip.read, area, feet }); R.rip.swap();
    // ---- every sheep as numbers
    const D = this.data, small = (b) => (this.tall || !R.sheep || (b.in && t - b.t0 > .7) ? 1 : 0), row = [...L].sort((p, q) => small(p) - small(q) || p.z - q.z); this.fine = row.filter((b) => !small(b)).length; row.forEach((b, i) => { b.fresh *= Math.exp(-dt*1.5); const rise = smooth(b.wait, b.wait + .75, t), m = smooth(b.wait + .55, b.wait + 1.45, t)*(1 - smooth(.10 + b.luck*.15, .62 + b.luck*.15, G)), lie = b.in && this.full ? smooth(1.1 + b.up*1.3, 2.0 + b.up*1.3, t - this.full) : 0, lied = Math.max(lie, smooth(0, .35, G)), sink = smooth(.62, 1.15, G) + 1 - rise; D.set([b.x, b.z, b.h, b.ph, b.run*(1 - lied), m, lied, b.num, b.head*(1 - lied*.75), b.fresh, 1, sink*.37*P.sc, b.turn*(1 - lied), b.luck], i*14); });
    // ---- the picture
    const h = this.move(S, t > .3); h[2] *= 1 - come; const lampOn = stand*(.42 + 1.5*this.flash)*(this.full ? .6 : 1);
    const V = { eye: C.eye, fwd: C.fwd, up: C.up, nums: R.nums, sum: [...P.sum, this.shown*(1 - smooth(.1, .8, G))*knob("glow", 1)*(1.0 + .9*this.flash)*(this.full ? 1.2 : 1)], count: this.count, bar: this.bar, lamp: lampOn, hall: 1, sc: P.sc, sunk: (1 - stand)*.72*P.sc/.315, hill: [P.hill[0], P.hill[1], P.hill[2], P.hill[3]*smooth(.3, 1.7, t)*(1 - smooth(.3, 1.2, G))], hand: h, mirror: R.mirror, rip: R.rip.read, area, calm: mix(1, .20, come), amb: mix(1, .62, come) };
    gl.bindBuffer(gl.ARRAY_BUFFER, R.each.buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, D);
    const flock = (net, from, n) => { if (!n) return; gl.bindVertexArray(net.vao); if (net.from !== from) { net.from = from; gl.bindBuffer(gl.ARRAY_BUFFER, R.each.buf); EACH.forEach(([i, k, off]) => gl.vertexAttribPointer(i, k, gl.FLOAT, false, 56, from*56 + off)); } gl.drawElementsInstanced(gl.TRIANGLES, net.n, gl.UNSIGNED_SHORT, 0, n); };
    const things = (flip) => { const W = { ...V, flip }; if (flip) W.mirror = null; if (V.hill[3] > .002 && !flip) { S.set(R.hillP, W); gl.bindVertexArray(R.mound.vao); gl.drawElements(gl.TRIANGLES, R.mound.n, gl.UNSIGNED_SHORT, 0); } if (stand > .01) { S.set(R.postP, W); gl.bindVertexArray(R.wood.vao); gl.drawElementsInstanced(gl.TRIANGLES, R.wood.n, gl.UNSIGNED_SHORT, 0, R.wood.k); } S.set(R.sheepP, W); if (flip) flock(R.far, 0, N); else { flock(R.sheep, 0, this.fine); flock(R.mid, this.fine, N - this.fine); } gl.bindVertexArray(R.none.vao); };
    gl.bindVertexArray(R.none.vao); S.onto(R.mirror); gl.clearColor(0, 0, 0, 0); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); if (come > .02) things(1); gl.disable(gl.DEPTH_TEST); S.mips(R.mirror);
    this.lens.begin(); gl.enable(gl.DEPTH_TEST); things(0); gl.depthRange(1, 1); gl.depthFunc(gl.LEQUAL); S.set(R.floorP, { ...V, flip: 0 }); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.depthFunc(gl.LESS); gl.depthRange(0, 1); gl.disable(gl.DEPTH_TEST);   // the ground last and farthest: what a sheep covers is not painted twice
    this.lens.end({ sharp: P.sharp, power: come*1.15, taps: S.tall ? 12 : 18, wide: .009 }); this.listen();
  },

  // ---- sound, all made here: hooves on wet ground, a wooden tock for each one counted, a bell behind the hill
  sound(ctx, to) { this.E?.hush(); const out = ctx.createGain(); out.gain.value = 1.3; out.connect(to); const E = this.E = ears(ctx, out); this.ear = { wind: E.line("lowpass", 220, .5), feet: E.line("bandpass", 1500, .8), mud: E.line("lowpass", 340, .7) }; },
  listen() { const E = this.E, a = this.ear; if (!E) return; const s = Math.min(1, (this.steps_ || 0)*.35); this.steps_ = 0; this.loud = Math.max(s, (this.loud || 0)*.80); E.to(a.wind, this.gone ? 0 : .035, .4); E.to(a.feet, this.loud*.10, .012); E.to(a.mud, this.loud*.55, .02); },
  tock(n) { const E = this.E; if (E && E.ctx.state === "running") { const k = Math.pow(2, n/36); E.plip(560*k, 380*k, .05, .22); E.plip(1240*k, 900*k, .03, .08); } },
  ring(v) { const E = this.E; if (E && E.ctx.state === "running") for (const [f, a, l] of [[1180, .07, .5], [1588, .05, .4], [2470, .035, .25], [3260, .02, .18]]) { E.plip(f, f*.998, l, a*v*2); E.plip(f*1.004, f, l*.8, a*v, .17); } },
  done() { const E = this.E; if (E && E.ctx.state === "running") { E.plip(392, 393, .9, .08, .10); E.plip(588, 589, 1.1, .07, .22); E.plip(784, 785, 1.3, .06, .34); } },

  leave(S) { if (!this.gone) { this.gone = 1e-6; this.dog = null; } return new Promise((ok) => { const w = () => (this.gone >= 1.5 ? ok() : setTimeout(w, 16)); w(); }); },
  size(S) { const R = this.R; if (!R || !R.sheepP) return; this.mirror(S); if (this.tall !== S.tall) { this.tall = S.tall; this.set = SET[S.tall ? "tall" : "wide"]; this.lens.free(); this.lens = createLens(S, S.tall ? 2 : 4); this.wood(S); const was = this.L, { count, full, miss, gone } = this; this.enter(S); this.t = 1.7;
    // the phone was turned: whoever is through the gate stands behind it with the same number, and the line stays true
    this.L.forEach((b, i) => { const n = was[i]?.num; if (!n) return; const [x, z] = this.spots[n - 1]; Object.assign(b, { in: true, num: n, spot: [x, z], x, z, t0: -9, wait: 0, born: 1 }); }); Object.assign(this, { count, gone, shown: count ? 1 : 0, miss: miss && .1, said: miss ? 1 : 0, found: full && 1, full: full && -4 }); } },
  free(S) { this.E && this.E.hush(); this.E = null; S = S || this.S; if (!this.R || !S) return; const gl = S.gl; gl.bindVertexArray(null); this.lens.free(); for (const k in this.R) { const x = this.R[k]; if (!x) continue; if (x.p && x.u) gl.deleteProgram(x.p); else x.free && x.free(); } this.R = null; gl.bindVertexArray(this.was && gl.isVertexArray(this.was) ? this.was : gl.createVertexArray()); },
  test() { return { act: "herd", state: this.gone ? "goes" : this.full ? "home" : this.found ? "found" : this.miss ? "missing" : "field", count: this.count, progress: +(this.count/N).toFixed(2) }; },
};
