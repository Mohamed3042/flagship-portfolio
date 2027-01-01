// Act 3, Talent Atlas. The black is a bath. Push the white CV under, let it come out: what has a paper behind it is still there, the rest ran off as ink.
// What is wet, what is gone and what runs is kept per point of the paper (film), so half a push takes half the lines, and for good. Sizes are metres, the camera is the one of rest.js.
import { ROOM } from "../stage.js";
import { SEA, seaHand } from "./rest.js";
import { onPic, free_, still } from "./tools-c.js";
import { programs } from "./lens-a.js";

const CV = {
  en: { name: "A. N. Other", tag: "a made-up CV", lines: [["Team player"], ["Led a team of 40"], ["Forklift licence, valid to 2028", "licence"], ["Fluent in five languages"], ["English, level C1", "test result"], ["Doubled sales in one year"], ["Eight years at one company", "their letter"], ["Expert in Excel"], ["Works well under pressure"], ["First aid course, 2025", "certificate"], ["Passionate about people"]] },
  ar: { name: "فلان الفلاني", tag: "سيرة غير حقيقية", lines: [["أحب العمل ضمن فريق"], ["قدت فريقًا من 40 شخصًا"], ["رخصة رافعة شوكية حتى 2028", "الرخصة"], ["أتقن خمس لغات"], ["إنجليزي، مستوى C1", "نتيجة الاختبار"], ["ضاعفت المبيعات في سنة"], ["ثماني سنوات في شركة واحدة", "خطاب الشركة"], ["خبير في إكسل"], ["أعمل جيدًا تحت الضغط"], ["دورة إسعافات أولية، 2025", "الشهادة"], ["شغوف بخدمة الناس"]] },
};
const RESULT = { en: "4 of 11 lines had proof. The rest was ink.", ar: "4 سطور من 11 لها إثبات، والباقي حبر على ورق." };
const FACES = [["Stix", "stix-latin.woff2"], ["Amiri", "amiri-arabic.woff2"]], face = (f) => new URL("../../fonts/" + f, import.meta.url).href;
const ROWS = 36, COLS = 14, FILM = [384, 544], POND = 192, SIZE = 2.7;      // the sheet's mesh; the wet film on it; the liquid round it (cells, metres)
const IN = 1.25, OUT = .40;                                                  // fastest way in and out, metres a second: it comes out slower than it went in

// ---- the sheet: rows are points of its middle line, the rest is bend
const SHEET = `uniform vec4 rows[${ROWS + 1}]; uniform vec4 side, bend; uniform vec3 eye; uniform float aspect, lens, pitch; // rows: x y z, angle; side: lateral unit vector, half width; bend: twist, curl of the lower corners, cup, length
vec3 at(float x, int j){ vec4 r = rows[clamp(j, 0, ${ROWS})]; float v = float(j)/float(${ROWS}), s = max(v - .62, 0.)/.38; vec3 n = normalize(cross(vec3(0., -cos(r.w), -sin(r.w)), side.xyz)); return r.xyz + side.xyz*side.w*x + n*(bend.x*x*v*v + bend.y*s*s*abs(x)*x*x*x*sign(x) + bend.z*x*x); }
vec4 lay(vec3 p){ vec3 r = p - eye; return vec4(r.x*lens*2./aspect, (r.y*lens - pitch*r.z)*2./.95, r.z*.5, r.z); }`;
const SHEET_VS = `#version 300 es
precision highp float; precision highp int;
out vec2 st; out vec3 P, N, U, V;
${SHEET}
void main(){ int j = min(gl_VertexID >> 1, ${ROWS}); float x = (float(gl_InstanceID + (gl_VertexID & 1))/float(${COLS})*2. - 1.)*1.012; P = at(x, j); U = normalize(at(x + .08, j) - at(x - .08, j)); V = normalize(at(x, j + 1) - at(x, j - 1)); N = normalize(cross(U, V)); st = vec2(x*.5 + .5, float(j)/float(${ROWS})); gl_Position = lay(P); }`;
const PAPER = `
uniform sampler2D T, F, B; uniform vec4 key;
float lightOn(vec3 p, vec3 n){ float d = max(dot(n, normalize(vec3(-.42, .62, -.66)))*.72 + .28, 0.); return key.x*(.10 + 1.20*d*d*d)*mix(.42, 1., smoothstep(-.05, .62, p.y))*mix(1.10, .72, smoothstep(-.45, .55, p.x)); }   // the same long box, seen by something white: soft, from high on the left; the bath gives nothing back
float sweep(vec3 r){ vec2 w = fwidth(r.xz/max(abs(r.y), .04)); return min(1.2, max(w.x, w.y)); }   // how far the mirrored ray runs over the lamp within one picture point. The lamp is a narrow strip: unless it is spread over that width it breaks up into white teeth
vec3 front(vec3 r, float soft){ r.z = abs(r.z); return vec3(1., .985, .96)*(lampA(r, soft)*7. + lampB(r, soft)*.11 + .003); }                                                                                              // the box runs away behind us too
`;
const SHEET_FS = ROOM + PAPER + `in vec2 st; in vec3 P, N, U, V; out vec4 o; uniform vec3 eye; uniform sampler2D W; uniform vec4 pond, men; uniform vec2 size, focus;
float ink(vec2 s){ float h = texture(F, s).r; if(h < .004) return 0.; vec2 m = s*size; float k = noise(vec2(m.x*300., m.y*9.))*.6 + noise(vec2(m.x*760. + 5., m.y*24.))*.4; return h*mix(.30 + 1.4*k, 1., smoothstep(.15, .55, h)); }   // the comb of fine streaks inside a run is drawn, not simulated
void main(){ vec3 v = normalize(eye - P), n = normalize(N); float back = dot(n, v) < 0. ? 1. : 0.; if(back > .5) n = -n; float blur = abs(P.z - focus.x)*focus.y;
  vec2 e = max(fwidth(st), vec2(blur*.0011, blur*.0008)), b = min(st, 1. - st)/max(e, 1e-5); float a = smoothstep(-.9, .9, min(b.x, b.y));
  float sea = texture(W, (P.xz - pond.xy)/pond.z + .5).x + men.x; float above = P.y - sea, line = max(fwidth(above)*.9, .0008); a *= smoothstep(-line, line, above); if(a <= 0.) discard;
  vec4 f = texture(F, st), bed = texture(B, st); vec2 c = vec2(.0011)/size; float h = ink(st); vec2 g = vec2(ink(st + vec2(c.x, 0.)) - ink(st - vec2(c.x, 0.)), ink(st + vec2(0., c.y)) - ink(st - vec2(0., c.y)))/.0022;
  vec2 m = st*size; float fib = noise(m*2300.)*.5 + noise(m*vec2(900., 1400.) + 7.)*.5; vec2 k = m*vec2(11., 7.) + 3.; vec2 gb = f.b*vec2(noise(k + vec2(.15, 0.)) - noise(k - vec2(.15, 0.)), noise(k + vec2(0., .15)) - noise(k - vec2(0., .15)));   // wet paper buckles
  vec3 np = normalize(n - (U*gb.x + V*gb.y)*.5);
  float gone = f.g; vec4 ty = texture(T, st, gone*3. + max(blur - 1., 0.)*.8); float un = smoothstep(.04 + .5*gone, .62 + .3*gone, ty.g)*(1. - smoothstep(.5, 1., gone)), print = max(smoothstep(.10, .62, ty.r), un)*(1. - back);
  float smear = f.a*(.45 + 1.1*noise(vec2(m.x*260., m.y*7.))); float white = .88 + .10*(fib - .5); white *= mix(1., .84, f.b*bed.g); white *= exp(-smear*1.5);
  float edge = 1. - smoothstep(.03, .12, abs(dot(normalize(N), v))); print *= 1. - edge; h *= 1. - edge; vec3 col = vec3(1., .992, .975)*mix(white*lightOn(P, np), .85, edge); col = mix(col, vec3(.010), print*.97);
  col *= exp(-h*2.2); float haze = max(.05, fwidth(h)*.8), cover = smoothstep(.15 - haze, .15 + haze, h); col = mix(col, vec3(.0015), cover); vec3 nw = normalize(n - (U*g.x + V*g.y)*.0030 - (U*gb.x + V*gb.y)*.3); float skin = smoothstep(.05, .16, h);
  vec3 rw = reflect(-v, nw); float run = sweep(rw); col += front(rw, .02 + run)*fresnel(max(dot(nw, v), 0.), .05)*skin*1.4*.24/(.24 + run*.6) + front(reflect(-v, np), .5)*.012*f.b*bed.g*(1. - skin);
  o = vec4(max(col, 0.), a); }`;

// ---- the bath: the sea of rest.js, plus what the sheet does to it; the sheet stands in its mirror
const BATH = ROOM + SEA + PAPER + `in vec2 uv; out vec4 o; uniform float amb, len; uniform vec3 eye, pO, pU, pV, pN; uniform vec4 pond, men, half_; uniform sampler2D W;
uniform float live; vec3 near(vec2 p){ vec2 u = (p - pond.xy)/pond.z; vec2 k = smoothstep(vec2(.5), vec2(.40), abs(u)); return texture(W, u + .5).xyz*k.x*k.y*live; }
void main(){ vec3 d = seaRay(uv); if(d.y > -.004){ o = vec4(0.); return; }
  float t = -eye.y/d.y; vec2 p = eye.xz + d.xz*t; vec3 w = vec3(0.); float m = 0., ds = 0.;
  if(t < 6.) for(int i = 0; i < 2; i++){ w = near(p); vec3 a = vec3(p.x, 0., p.y) - pO; float n = dot(a, pN)/max(length(pN.xz), .2), x = max(abs(dot(a, pU)) - half_.x, 0.); ds = length(vec2(n, x)); m = men.x*exp(-ds/men.y); t = (w.x + m - eye.y)/d.y; p = eye.xz + d.xz*t; }
  float s = .004 + t*.0028, h = seaH(p); vec2 g = vec2(seaH(p + vec2(s, 0.)) - h, seaH(p + vec2(0., s)) - h)/s*amb + w.yz;
  vec3 a = vec3(p.x, w.x + m, p.y) - pO; { float n = dot(a, pN); vec2 way = normalize(pN.xz)*clamp(n/max(fwidth(n)*2., .003), -1., 1.); g -= way*m/men.y*smoothstep(half_.x + .03, half_.x - .01, abs(dot(a, pU))); }
  vec3 n = normalize(vec3(-g.x, 1., -g.y)); float nv = dot(n, -d); if(nv < .03){ n = normalize(n - d*(.03 - nv)); nv = .03; } vec3 r = reflect(d, n); float run = sweep(r)*smoothstep(.002, .008, abs(m)), soft = .015 + t*.010 + run;      // only at the rim it lifts along the paper: everywhere else this is the common sea
  vec3 col = room(r, soft)*exp(-t*.045)*.24/(.24 + run*.6);
  vec3 A = vec3(dot(a, pU), dot(a, pV), dot(a, pN)), R = vec3(dot(r, pU), dot(r, pV), dot(r, pN)); float z = abs(R.z) < 1e-4 ? 1e-4 : R.z, tt = -A.z/z, y = A.y + R.y*tt; tt = (half_.z*y*y - A.z)/z; y = A.y + R.y*tt; float x = A.x + R.x*tt;
  vec2 st = vec2(x/half_.x*.5 + .5, half_.w - y/len); float e = .003 + .004*t; vec4 ty = texture(T, st), f = texture(F, st);
  float on = tt > 0. ? smoothstep(e, -e, abs(x) - half_.x)*smoothstep(-e, e, y)*smoothstep(-e, e, st.y*len) : 0.; if(half_.y < .5) on = 0.;
  float fromFront = A.z > 0. ? 1. : 0.; vec3 pc = vec3(1., .992, .975)*lightOn(pO + pV*y, fromFront > .5 ? normalize(pN) : vec3(0., .3, .9))*.88*(1. - .95*max(ty.r, ty.g*(1. - f.g))*fromFront)*exp(-f.r*13.*fromFront);
  col = mix(col, pc, on); o = vec4(col*fresnel(nv, .045), 1.); }`;

// ---- the liquid round the sheet: height and speed; slopes in a second picture so that the mirror stays round
const POOL = `in vec2 uv; out vec4 o; uniform sampler2D A; uniform float c2, damp, dt; uniform vec4 pond, cut, hits[6]; uniform vec2 pull; // cut: the waterline, two ends. pull: how it drags, how wide. hits: x, z, how hard, how wide
void main(){ vec2 e = 1./vec2(textureSize(A, 0)); vec4 s = texture(A, uv), l = texture(A, uv - vec2(e.x, 0.)), r = texture(A, uv + vec2(e.x, 0.)), d = texture(A, uv - vec2(0., e.y)), u = texture(A, uv + vec2(0., e.y));
  vec2 a = texture(A, uv + e).xy + texture(A, uv - e).xy + texture(A, uv + vec2(e.x, -e.y)).xy + texture(A, uv + vec2(-e.x, e.y)).xy; vec2 lap = ((l + r + d + u).xy*4. + a - 20.*s.xy)/6.;
  float v = s.y + c2*lap.x + .16*lap.y - .0016*s.x; vec2 p = pond.xy + (uv - .5)*pond.z;
  vec2 w = cut.zw - cut.xy; float k = clamp(dot(p - cut.xy, w)/max(dot(w, w), 1e-6), 0., 1.), q = length(p - cut.xy - w*k)/pull.y; v += pull.x*exp(-q*q)*dt;
  for(int i = 0; i < 6; i++){ vec2 b = (p - hits[i].xy)/hits[i].w; v += hits[i].z*exp(-dot(b, b)); }
  vec2 edge = smoothstep(vec2(.5), vec2(.42), abs(uv - .5)); v *= damp*mix(.9, 1., edge.x*edge.y); o = vec4(s.x + v, v, 0., 0.); }`;
const SLOPE = `in vec2 uv; out vec4 o; uniform sampler2D A; uniform float cell; void main(){ vec2 e = 1./vec2(textureSize(A, 0)); float h[9]; for(int i = 0; i < 9; i++) h[i] = texture(A, uv + e*vec2(i%3 - 1, i/3 - 1)).x; o = vec4(h[4]*.5 + (h[1] + h[3] + h[5] + h[7])*.125, (h[2] + 2.*h[5] + h[8] - h[0] - 2.*h[3] - h[6])/(8.*cell), (h[6] + 2.*h[7] + h[8] - h[0] - 2.*h[1] - h[2])/(8.*cell), 1.); }`;

// ---- the paper as ground for running ink: r = where it likes to run (low), g = 0 where ink will not go (round every proven line), b = when a place lets go
const BED = ROOM + `in vec2 uv; out vec4 o; uniform vec4 isles[12]; uniform vec2 size;
void main(){ vec2 p = uv*size; float wob = (noise(p*95.) - .5)*.0040 + (noise(p*vec2(19., 30.) + 3.) - .5)*.0190, d = 9., up = 0., roof = 0.; for(int i = 0; i < 12; i++){ vec4 s = isles[i]; if(s.z <= 0.) continue; vec2 q = abs(p - s.xy) - s.zw + .008; float a = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - .014; if(a < d){ d = a; up = smoothstep(s.w*.9, -s.w*.4, p.y - s.y); } roof += exp(-pow(max(s.y - s.w - p.y, 0.)/.014, 2.))*step(p.y, s.y)*smoothstep(s.z + .02, s.z - .01, abs(p.x - s.x))*(1. - .9*abs(p.x - s.x)/s.z); }
  d += wob; vec2 q = p + vec2(.030, .006)*(noise(p*vec2(13., 6.)) - .5) + vec2(.010, 0.)*(noise(p*vec2(40., 14.)) - .5); float n = noise(vec2(q.x*17., q.y*1.6))*.55 + noise(vec2(q.x*47. + 7., q.y*3.2))*.55 + noise(vec2(q.x*118. + 9., q.y*8.))*.30;
  o = vec4(n + roof*1.3 - .55*exp(-pow((d - .0040)/.0045, 2.))*up, smoothstep(-.0016, .0030, d), noise(p*vec2(26., 9.))*.55 + noise(p*vec2(80., 40.) + 4.)*.45, 1.); }`;
// ---- the film: r = how thick the ink stands, g = how far the print is gone, b = damp, a = the grey it leaves. Ink is only moved, never lost: what leaves a point arrives at the next
const FLOW = `in vec2 uv; out vec4 o; uniform sampler2D A, B, T; uniform vec4 line; uniform float dt, dry;
vec4 S(ivec2 c){ return texelFetch(A, clamp(c, ivec2(0), textureSize(A, 0) - 1), 0); } vec4 G(ivec2 c){ return texelFetch(B, clamp(c, ivec2(0), textureSize(B, 0) - 1), 0); }
float fx(vec4 a, vec4 b, vec4 ga, vec4 gb){ float v = (ga.r - gb.r)*1.25 + (a.r - b.r)*.42, h = min(v > 0. ? a.r : b.r, .95); return .6*clamp(v*h, -.15, .15)*h*min(ga.g, gb.g); }
float fy(vec4 a, vec4 b, vec4 ga, vec4 gb){ float h = max(a.r - .07, 0.), q = h*h, run = .70*q*h/(q + .13)*(.45 + .55*smoothstep(.25, .75, ga.b)), v = (ga.r - gb.r)*.5 + (a.r - b.r)*.12, k = min(v > 0. ? a.r : b.r, .95); return .6*(run + clamp(v*k, -.05, .08)*k)*min(ga.g, gb.g); }   // the speed comes from the ink above the face, never from an average: otherwise thick ink starts to boil
void main(){ ivec2 c = ivec2(gl_FragCoord.xy); vec4 s = S(c), l = S(c - ivec2(1,0)), r = S(c + ivec2(1,0)), u = S(c - ivec2(0,1)), d = S(c + ivec2(0,1)), g = G(c); float bottom = c.y == textureSize(A, 0).y - 1 ? 1. : 0., top = c.y == 0 ? 1. : 0.;
  float h = s.r; if(c.x > 0) h += fx(l, s, G(c - ivec2(1,0)), g); if(c.x < textureSize(A, 0).x - 1) h -= fx(s, r, g, G(c + ivec2(1,0))); if(top < .5) h += fy(u, s, G(c - ivec2(0,1)), g); h -= bottom > .5 ? s.r*min(.4, s.r*.5) : fy(s, d, g, G(c + ivec2(0,1)));
  float x = uv.x*2. - 1., w = line.x + line.y*x + line.z*x*x - .009 - .006*g.b, under = smoothstep(-.004, .004, uv.y - w), print = textureLod(T, uv, 1.2).g;
  h = mix(h, .92*g.g, under*.45); s.b = max(s.b*(1. - dt*.020), under*g.g); s.b = max(s.b, smoothstep(.02, .10, h)*g.g);
  float was = s.g, wet = max(under, smoothstep(.02, .3, s.b)); float full = under > .5 ? .20 : 1., rate = under > .5 ? .5 : (.03 + .34*g.b*g.b + 1.1*s.g*s.g)*smoothstep(.50, .10, h); s.g = max(s.g, min(full, s.g + dt*rate*wet)); if(under < .5) h += (s.g - was)*print*2.2; // out in the air the letters let go and run
  float drink = min(max(h, 0.), dt*(.010 + .020*dry))*(1. - under); h -= drink; s.a = min(1., max(s.a, smoothstep(.0, .5, h)*.10*g.g) + drink*1.2); s.a *= 1. - dt*.05; s.r = clamp(h, 0., 2.2); o = s; }`;

const SOFT = `in vec2 uv; out vec4 o; uniform sampler2D A; void main(){ vec2 e = .5/vec2(textureSize(A, 0)); o = (texture(A, uv + e) + texture(A, uv - e) + texture(A, uv + vec2(e.x, -e.y)) + texture(A, uv + vec2(-e.x, e.y)))*.25; }`;   // what the eye gets: without the steps of the grid

// ---- threads and drops hanging from the lower edge: a[i] = x, z, top, foot; b[i] = radius at the top, in the middle, at the foot, foot is loose
const DRIP_VS = `#version 300 es
precision highp float; precision highp int;
uniform vec4 a[26], b[26]; out vec2 q; out vec3 P; flat out vec4 A, R; ${"uniform vec3 eye; uniform float aspect, lens, pitch;"}
void main(){ A = a[gl_InstanceID]; R = b[gl_InstanceID]; float w = (max(R.x, R.y) + R.z)*1.2 + .0016; float y = (gl_VertexID >> 1) == 1 ? A.z + R.x*.6 : A.w - R.z*1.2 - .002; q = vec2(float(gl_VertexID & 1)*2. - 1., 1.)*vec2(w, 1.); P = vec3(A.x + q.x, y, A.y); q.y = y; vec3 r = P - eye; gl_Position = vec4(r.x*lens*2./aspect, (r.y*lens - pitch*r.z)*2./.95, r.z*.5, r.z); }`;
const DRIP_FS = ROOM + `in vec2 q; in vec3 P; flat in vec4 A, R; out vec4 o; uniform vec3 eye;
float rad(float y){ float l = max(A.z - A.w, 1e-4), up = A.z - y, dn = y - A.w; float r = R.y + (R.x - R.y)*exp(-max(up, 0.)/(R.x*2.6 + .002)); float k = dn/max(R.z, 1e-4); if(R.w > .5){ float bulb = k < 1. ? sqrt(max(0., 1. - (k - 0.)*(k - 0.)*step(k, 0.) - 0.)) : exp(-(k - 1.)*(k - 1.)*.55); bulb *= k < 0. ? sqrt(max(0., 1. - k*k)) : 1.; r = k < 0. ? R.z*sqrt(max(0., 1. - k*k)) : max(r, R.z*(k < .15 ? 1. : exp(-pow((k - .15)*.62, 2.)))); } else r += R.z*exp(-max(dn, 0.)/(R.z*1.1 + .001)); return r; }
void main(){ float r = rad(q.y), e = fwidth(q.x); float a = smoothstep(r + e*.6, r - e*.6, abs(q.x)); if(a <= 0. || r <= 0.) discard; float x = clamp(q.x/max(r, 1e-5), -1., 1.), dy = (rad(q.y + .0008) - rad(q.y - .0008))/.0016; vec3 n = normalize(vec3(x, -dy, -sqrt(max(1. - x*x, .0)))); vec3 v = normalize(eye - P); vec3 f = reflect(-v, n); vec3 c = room(vec3(f.x, f.y, abs(f.z)), .03)*fresnel(max(dot(n, v), 0.), .05)*1.4 + vec3(1., .985, .96)*(.34*exp(-pow((x + .46)/.10, 2.)) + .08*exp(-pow((x - .66)/.07, 2.)))*smoothstep(1.5, 4., r/e); o = vec4(c, a*min(1., r/e*1.3)); }`;

const NONE = new Float32Array(24).map((_, i) => i%4 === 3 ? 1 : 0);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), smooth = (a, b, x) => { const t = clamp((x - a)/(b - a), 0, 1); return t*t*(3 - 2*t); };
const spring = (s, to, k, c, dt) => { s.v += ((to - s.x)*k - s.v*c)*dt; s.x += s.v*dt; return s.x; };

export default {
  id: "bath", href: "https://atlas.mkcloudapp.com",
  work: "talent-atlas", gesture: { en: "push the CV under", ar: "ادفع السيرة تحت الحبر" },
  words: { en: ["Talent Atlas", "It checks every CV against its papers."], ar: ["Talent Atlas", "يقارن كل سيرة ذاتية بأوراقها."] },
  steps: { en: ["Push the whole CV under.", "Let go. See what is left."], ar: ["ادفع السيرة كلها تحت الحبر.", "اتركها، وانظر ماذا بقي."] },
  open: { en: "Try it yourself", ar: "جرّبه بنفسك" },
  knobs: { thick: { en: "How thick the ink is", ar: "كثافة الحبر", min: .6, max: 1.8, step: .1, is: 1 }, zoom: { en: "How close the eye goes", ar: "اقتراب العين", min: 0, max: 1.6, step: .1, is: 1 } },
  demo: [[1.9, .52, .42, "down"], [3.6, .51, .80, "move"], [5.0, .50, .82, "move"], [5.3, .50, .82, "up"], [10.5, .50, .82, "move"]], still: 8.4,

  async load(S) {
    const onto = (t) => (p) => S.pass(p, t(), {}), pic = () => null;
    this.pond = S.pair(POND, POND, { fmt: "rg16f" }); this.slope = S.target(POND, POND, { fmt: "rgba16f" }); this.film = S.pair(...FILM, { fmt: "rgba16f" }); this.bed = S.target(...FILM, { fmt: "rgba16f" }); this.seen = S.target(...FILM, { fmt: "rgba16f" });
    const type = Promise.race([new Promise((k) => setTimeout(k, 1500)), Promise.all(FACES.map(async ([n, f]) => { if (document.fonts.check(`20px "${n}"`) && [...document.fonts].some((x) => x.family.replace(/"/g, "") === n)) return; try { const x = new FontFace(n, `url(${face(f)})`, n === "Amiri" ? { unicodeRange: "U+0600-06FF,U+FB50-FEFC" } : { unicodeRange: "U+0000-02DD,U+2000-206F" }); document.fonts.add(await x.load()); } catch {} }))]);   // a font that hangs does not hold the act back
    this.p = await programs(S, { sea: [BATH, undefined, onto(pic)], sheet: [SHEET_FS, SHEET_VS, onto(pic)], pool: [POOL, undefined, onto(() => this.pond.write)], slope: [SLOPE, undefined, onto(() => this.slope)], bed: [BED, undefined, onto(() => this.bed)], flow: [FLOW, undefined, onto(() => this.film.write)], soft: [SOFT, undefined, onto(() => this.seen)], drip: [DRIP_FS, DRIP_VS, onto(pic)] }, "bath"); await type;
    this.type = null; this.compose(S); this.hollow = seaHand();
  },
  compose(S) {   // the page itself, set in type; two layouts: the phone gets a larger hand
    const tall = S.tall, W = 1024, size = tall ? [.80, 1.20] : [.76, 1.06], H = Math.round(W*size[1]/size[0]), c = Object.assign(document.createElement("canvas"), { width: W, height: H }), x = c.getContext("2d"), ar = S.lang === "ar", cv = CV[S.lang] || CV.en, isles = [], gl = S.gl;
    const M = tall ? 62 : 92, big = ar ? 1.16 : 1, fs = (tall ? 53 : 42)*big, a = ar ? W - M : M, z = ar ? M : W - M, font = (px, st = "") => `${st} ${px}px Stix, Amiri, Georgia, serif`; x.fillStyle = "#000"; x.fillRect(0, 0, W, H); x.direction = ar ? "rtl" : "ltr"; x.textBaseline = "alphabetic";
    const put = (t, px, at, y, end, col, dry, st) => { x.font = font(px, st); x.fillStyle = col; x.textAlign = end ? "end" : "start"; x.fillText(t, at, y); const w = x.measureText(t).width, l = (end !== ar) ? at - w : at; if (dry) isles.push([(l + w/2)/W*size[0], (y - px*(ar ? .34 : .37))/H*size[1], (w/2 + px*.24)/W*size[0], px*(ar ? .68 : .55)/H*size[1]]); };
    const y0 = tall ? 178 : 168; put(cv.name, fs*(ar ? 1.70 : 1.9), a, y0, false, "#f00", true); put(cv.tag, fs*(ar ? .92 : .80), z, y0, true, "#f00", true, ar ? "" : "italic");
    x.fillStyle = "#0f0"; x.fillRect(M, y0 + fs/big*.95, W - 2*M, 2.5); const top = y0 + fs/big*2.35, step = (H - top - fs/big*3.6)/(cv.lines.length - 1);
    cv.lines.forEach(([t, proof], i) => { const y = top + i*step; put(t, fs, a, y, false, proof ? "#f00" : "#0f0", !!proof); if (proof) put(proof, fs*(ar ? 1 : .88), z, y, true, "#f00", true, ar ? "" : "italic"); });
    if (this.type) this.type.free(); const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    const an = gl.getExtension("EXT_texture_filter_anisotropic"); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4); this.type = { t, free() { gl.deleteTexture(t); } }; this.dim = size; this.foot = fs/big*3.6/W*size[0]; this.was = tall;
    const flat = new Float32Array(48); isles.slice(0, 12).forEach((s, i) => flat.set(s, i*4)); S.pass(this.p.bed, this.bed, { isles: flat, size });
  },
  clean(S) { const gl = S.gl; for (const f of [this.film, this.pond]) for (let i = 0; i < 2; i++) { gl.bindFramebuffer(gl.FRAMEBUFFER, f.write.f); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); f.swap(); } },
  enter(S) { if (this.ear) still(this.ear.ctx, this.ear.drag.g, this.ear.suck.g, this.ear.crack.g);
    this.clean(S); this.t = 0; this.quiet = 0; this.out = 0; this.left = 0; this.deepest = 0; this.told = this.low = false; this.under = false; this.touched = false; this.hits = []; this.drips = []; this.apart = -1; this.press = 0; this.grab = null; this.aim = 0; this.lean0 = .30;
    this.D = { x: -1.25, v: 0 }; this.bow = { x: 0, v: 0 }; this.twist = { x: 0, v: 0 }; this.roll = { x: 0, v: 0 }; this.swing = { x: 0, v: 0 }; this.curl = { x: 0, v: 0 }; this.near = 0; this.met = false; this.sunk = false; this.wet = 0; this.owe = [0, 0];
  },

  hand(S, e) {
    if (this.left) return; const push = (x, y, k) => { const p = this.floor(S, x, y); if (p) this.hits.push([p[0], p[1], -k, .05]); };
    if (e.type === "down") { this.touched = true; this.quiet = 0; this.grab = { y: e.y, d: this.D.x, moved: 0, t: 0 }; this.bow.v += 1.5; this.D.v += .35; this.twist.v += (e.x - .5)*1.6; push(e.x, e.y, .010); }
    else if (e.type === "move" && this.grab && S.hand.down) { this.grab.moved = Math.max(this.grab.moved, Math.abs(e.y - this.grab.y)); }
    else if (e.type === "up") { this.grab = null; if (!this.low) S.step?.(0); }   // not all of it was under: it says so again
  },
  floor(S, x, y) { const c = this.cam; if (!c) return null; const d = [(x - .5)*S.w/S.h, (.5 - y)*.95 + c.pitch, c.lens]; if (d[1] > -.02) return null; const t = -c.eye[1]/d[1]; return [c.eye[0] + d[0]*t, c.eye[2] + d[2]*t]; },

  // what still stands out of the bath is pushed down
  sheet(S) { const c = this.cam, r = this.rows; if (!c || !r || this.low || this.left) return null; let a = null, b = null; for (let j = 0; j <= ROWS; j++) { if (r[j*4 + 1] <= 0) break; const q = onPic(S, c.eye, -c.pitch, [r[j*4], r[j*4 + 1], r[j*4 + 2]], c.lens); q[2] = this.dim[0]/2*c.lens/(r[j*4 + 2] - c.eye[2])/(S.w/S.h); a ||= q; b = q; } return a && [a, b]; },
  takes(S, x, y) { const l = !free_(x, y) && this.sheet(S); if (!l) return false; const [a, b] = l, m = 24/S.canvas.clientHeight; return y > a[1] - m && y < b[1] + m && Math.abs(x - a[0]) < Math.max(a[2], b[2]) + 24/S.canvas.clientWidth; },

  // the fingertip on the picture (ghost.js): on the paper, where two rows have nothing written at their end, and the paper goes along
  hintAt(S, step) { const l = !step && this.t > 1.3 && !this.grab && this.sheet(S); if (!l) return null; const [a, b] = l, x = a[0] + (S.lang === "ar" ? -.56 : .56)*a[2], y = a[1] + (b[1] - a[1])*.655; if (!S.tip?.hand) this.tip0 = y; return { do: "stroke", s: .9, stay: .3, keep: true, at: [[x, y], [x, y + (S.tall ? .075 : .09)]] }; },

  frame(S, time, dt) {
    const gl = S.gl, [W, L] = this.dim, H = S.hand; this.t += dt; this.quiet += dt; const full = L + .16, L1 = this.left, out = L1 ? smooth(0, .62, L1) : 0, fall = L1 > .66 ? (L1 - .66)/.34 : 0;
    // ---- where the hand wants it: held = down (or where it is dragged), let go = it comes up by itself
    let to = .026, force = 0; const come = this.t < 1.5;
    if (this.grab) { const g = this.grab; g.t += dt; const drag = (H.y - g.y)*L*2.1; to = g.moved > .035 ? g.d + drag + Math.max(0, g.t - .5)*.10 : g.d + g.t*g.t*.6 + g.t*.55; to = clamp(to, .03, full); }
    else if (this.wet > .5) to = S.tall ? -.06 : -.12;                                         // once wet it is lifted clear, so that it can run off
    else if (!this.touched && S.tip) to = .026 + (S.tip.hand ? Math.min(this.foot - .066, Math.max(0, S.tip.hand[1] - this.tip0)*(S.tall ? 1.8 : 1.3)) : 0);   // under the fingertip it dips its own foot
    else if (!this.touched && this.quiet > 4) { const k = (this.quiet - 4)%5; to = .026 + (this.foot - .066)*smooth(0, .5, k)*(1 - smooth(.9, 1.9, k)); } // nobody touches it: it dips its own foot, only the blank part, no line is lost without a hand
    const deep = clamp(this.D.x/L, 0, 1), heavy = this.wet*(.35 + .65*deep), D = this.D; if (come) to = .026;
    { const up = to < D.x, k = up ? 26 : 60, c = up ? 15 + 34*heavy : 12 + 9*deep; D.v += ((to - D.x)*k - D.v*c)*dt; const lim = (come ? 1 : 1/(S.knob ? S.knob(this, "thick") : 1))*(come ? 1.5 : up ? OUT*(D.x > full*.93 ? .45 : 1) : IN); D.v = clamp(D.v, -(this.wet > .1 ? lim : 1.5), lim); D.x += D.v*dt; force = D.v; }
    if (this.left) { this.left = Math.min(1, this.left + dt/1.5); D.v *= Math.exp(-dt*9); }
    // ---- paper: pushed it bows, pulled it hangs straight and heavy, and it swings when the bath lets go
    const above = clamp(1 - Math.max(D.x, 0)/L, 0, 1), hx = (H.x - .5)*2; spring(this.bow, clamp(force*1.05, -.10, .85)*Math.sqrt(above)*(D.x > 0 ? 1 : .15) + .035*Math.sin(this.t*.9), 90, 7.5, dt);
    spring(this.twist, (this.grab ? hx*.10 : 0) + .010*Math.sin(this.t*.63 + 1), 50, 6, dt); spring(this.roll, this.grab ? -hx*.085*Math.min(1, this.grab.t*3) : 0, 38, 5, dt); spring(this.swing, 0, 34, 2.0, dt); spring(this.curl, this.wet*.10*(1 - .4*deep), 20, 4, dt);
    const rows = this.rows || (this.rows = new Float32Array((ROWS + 1)*4)), vw = clamp(1 - (D.x)/L, 0, 1), ds = L/ROWS, z0 = S.tall ? 2.20 : 1.55, cx = S.tall ? 0 : .06, yaw = (S.tall ? .06 : .20)*(1 - out) + out*(1.563 + Math.atan2(cx, z0)), lean = (this.lean0 + this.swing.x*.5)*(1 - out);
    let y = L*Math.cos(this.lean0) - D.x + out*.30 - fall*fall*2.1, z = 0, zw = 0, yw = 9; const ang = (v) => { const a = v < vw || vw >= .999 ? lean + this.bow.x*Math.cos(Math.PI*Math.min(1, v/Math.max(vw, .12))) : lean - this.bow.x; return (a + this.swing.x*v*v*1.1 - this.wet*.16*v*v*(1 - deep))*(1 - out); };
    for (let j = 0; j <= ROWS; j++) { const v = j/ROWS, a = ang(v); rows.set([0, y, z, a], j*4); if (yw > 8 && y <= 0) yw = 0, zw = z; y -= Math.cos(a)*ds; z -= Math.sin(a)*ds; } if (yw > 8) zw = z + Math.sin(ang(1))*ds;
    const sy = Math.sin(yaw), cy = Math.cos(yaw), ro = this.roll.x, U = [cy*Math.cos(ro), Math.sin(ro), -sy*Math.cos(ro)];
    for (let j = 0; j <= ROWS; j++) { const q = (rows[j*4 + 2] - zw)*1; rows[j*4] = cx + sy*q; rows[j*4 + 2] = z0 + cy*q; }
    const foot = rows.subarray(ROWS*4), dry = foot[1] > 0; let w = 1, wj = ROWS; for (let j = 1; j <= ROWS; j++) if (rows[j*4 + 1] <= 0) { const a = rows[j*4 - 3], b = rows[j*4 + 1]; w = (j - 1 + a/(a - b || 1))/ROWS; wj = j; break; } if (rows[1] <= 0) w = 0;
    const at = (v) => { const f = clamp(v, 0, 1)*ROWS, j = Math.min(ROWS - 1, f | 0), k = f - j; return [0, 1, 2, 3].map((i) => rows[j*4 + i]*(1 - k) + rows[j*4 + 4 + i]*k); }, O = at(w), an = O[3], down = [-Math.sin(an)*sy, -Math.cos(an), -Math.sin(an)*cy], V = down.map((a) => -a), N = [U[1]*V[2] - U[2]*V[1], U[2]*V[0] - U[0]*V[2], U[0]*V[1] - U[1]*V[0]]; if (N[2] > 0) for (let i = 0; i < 3; i++) N[i] = -N[i];
    const topOff = [0, 1, 2].map((i) => rows[i] - O[i]), ty = topOff[0]*V[0] + topOff[1]*V[1] + topOff[2]*V[2], kn = ty > .1 ? (topOff[0]*N[0] + topOff[1]*N[1] + topOff[2]*N[2])/(ty*ty) : 0, slant = U[1]*W/2/L/Math.max(.4, Math.cos(an));
    // ---- the liquid answers
    const gone = rows[1] <= 0; if (gone && !this.under && D.v > 0) { this.under = true; this.knock(92, 38, .30, .7); for (const k of [-.7, 0, .7]) this.hits.push([O[0] + U[0]*k*W/2, O[2] + U[2]*k*W/2, -.030, .11]); } if (!gone && this.under && D.v < 0) { this.under = false; } if (L1 && !this.sunk && fall > .82) { this.sunk = true; this.hits.push([O[0], O[2], .010, .05]); }
    if (D.x > .02) this.deepest = Math.max(this.deepest, deep); this.wet += ((this.deepest > .12 ? 1 : 0) - this.wet)*Math.min(1, dt*2.5);
    if (dry && !L1 && this.apart < 0 && this.t > 1.2) { this.apart = 0; this.swing.v += .55; this.let(S); } if (!dry && this.apart >= 0) { this.apart = -1; this.drips = []; } if (this.apart >= 0) this.apart += dt;
    if (!this.met && !dry) { this.met = true; for (const k of [-.8, -.3, .3, .8]) this.hits.push([O[0] + U[0]*k*W/2, O[2] + U[2]*k*W/2, .006, .05]); }
    if (!this.told && !this.low && this.deepest > .9) { this.low = true; S.step?.(1); }
    if (!this.told && this.deepest > .9 && D.v < 0 && deep < .5) {   // half out, the ink runs: now it is true
      this.told = true; const t = RESULT[S.lang] || RESULT.en; if (S.say) S.say(t); S.step?.(2); }
    const pond = [cx, z0 - .12, SIZE, 0], cut = [O[0] - U[0]*W/2, O[2] - U[2]*W/2, O[0] + U[0]*W/2, O[2] + U[2]*W/2], men = [dry || L1 ? 0 : clamp(.011 - force*.085, -.03, .055)*smooth(0, .06, 1.02 - w + .04)*(gone ? 0 : 1), .026, 0, 0], now = this.hits.splice(0, 6), flat = NONE.slice(); now.forEach((h, i) => flat.set(h, i*4));
    const pull = [dry || gone ? 0 : -force*.055, .040]; let first = true; for (this.owe[0] = Math.min(3, this.owe[0] + dt*60); this.owe[0] > .5; this.owe[0]--) { S.pass(this.p.pool, this.pond.write, { A: this.pond.read, c2: .30, damp: .9827, dt: 1/60, pond, cut, pull, hits: first ? flat : NONE }); this.pond.swap(); first = false; } if (first) this.hits.unshift(...now); S.pass(this.p.slope, this.slope, { A: this.pond.read, cell: SIZE/POND });
    const line = [dry ? 2 : w, slant, 0, 0]; for (this.owe[1] = Math.min(9, this.owe[1] + dt*180); this.owe[1] > .5; this.owe[1]--) { S.pass(this.p.flow, this.film.write, { A: this.film.read, B: this.bed, T: this.type, line, dt: 1/180, dry: dry ? 1 : 0 }); this.film.swap(); } S.pass(this.p.soft, this.seen, { A: this.film.read });
    if (this.ear) this.hear(L1 ? 0 : D.v, deep, this.bow.v);
    // ---- the picture
    // the camera goes in towards the waterline while the paper is in it, along the line that keeps the waterline in its place
    const dry_ = this.apart >= 0, want = (this.grab || deep > .10) && !this.left ? smooth(.0, .55, deep) : dry_ ? (S.tall ? -.7 : -.16) : 0; this.near += (want - this.near)*Math.min(1, dt*(want > this.near ? 1.5 : 1.0)); const zoom = 1 + (S.tall ? .10 : .42)*this.near*(S.knob ? S.knob(this, "zoom") : 1), E = this.eye = [cx*(1 - 1/zoom), .85/zoom, z0*(1 - 1/zoom)], cam = this.cam = { eye: E, lens: 1.15, pitch: -.30 }, view = { ...cam, aspect: S.w/S.h };
    const light = [1.22*(1 - .0*out), 0, 0, 0], side = [...U, W/2], bend = [this.twist.x*.9, this.curl.x*.55, .02 + .02*this.bow.x, L], common = { ...view, T: this.type, F: this.seen, B: this.bed, W: this.slope, key: light, pond, men };
    S.pass(this.p.sea, null, { ...common, hand: this.hollow(S, this.t > .4 && !this.left), amb: 1 - .62*smooth(.2, 1.6, this.t)*(1 - out), live: 1 - smooth(.45, 1, L1), len: L, pO: O.slice(0, 3), pU: U, pV: V, pN: N, half_: [W/2, gone || L1 >= 1 ? 0 : 1, kn, w] });
    if (!gone && L1 < 1) { S.set(this.p.sheet, { ...common, rows, side, bend, size: this.dim, focus: [O[2], S.tall ? 5 : 7] }); S.onto(null); gl.enable(gl.BLEND); gl.blendEquation(gl.FUNC_ADD); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (ROWS + 1)*2, COLS); if (dry && this.apart >= 0 && !L1) this.drop(S, dt, view, rows, U, W, bend); gl.disable(gl.BLEND); }
  },
  // the bath lets go of the paper: a row of threads that thin out, snap and drip
  let(S) {
    let r = 11; const rnd = () => (r = (r*16807)%2147483647)/2147483647, n = S.tall ? 6 : 8; for (let i = 0; i < 9; i++) rnd();
    this.drips = Array.from({ length: n }, (_, i) => { const big = rnd(); return { u: clamp(((i + .5 + 1.1*(rnd() - .5))/n*2 - 1), -.985, .985), r: .0026 + .0088*big*big, hold: .45 + 1.7*big, t: 0, state: 0, next: .5 + 2.2*rnd(), left: 1 + Math.round(big*3) }; });
  },
  drop(S, dt, view, rows, U, W, bend) {
    const a = new Float32Array(104), b = new Float32Array(104), f = rows.subarray(ROWS*4), c = Math.cos(f[3]), s = Math.sin(f[3]), nv = [s*U[1] - c*U[2], -s*U[0], c*U[0]]; let n = 0;   // nv = the paper's normal at its lower edge, as in at()
    const put = (x, z, top, foot, r0, r1, r2, loose) => { if (n >= 26) return; a.set([x, z, top, foot], n*4); b.set([r0, r1, r2, loose], n*4); n++; };
    for (const d of this.drips) {
      d.t += dt; const u = d.u, o = bend[0]*u + bend[1]*Math.abs(u)*u*u*Math.abs(u) + bend[2]*u*u, x = f[0] + U[0]*u*W/2 + nv[0]*o, z = f[2] + U[2]*u*W/2 + nv[2]*o - .003, top = f[1] + U[1]*u*W/2 + nv[1]*o + .003, r = d.r;
      if (d.state === 0) { const thin = r*.62*Math.exp(-d.t*1.9/d.hold); if (d.t < d.hold*1.3) put(x, z, top, 0, r*(1.2 + 1.6*Math.exp(-d.t*3)), Math.max(thin, .0008), r*2.4*Math.exp(-d.t*1.1), 0); else { d.state = 1; d.t = 0; d.cut = top*.6; this.hits.push([x, z, .0022, .03]); } }
      else { const full = Math.min(1, .35 + d.t/d.next)*(d.left > 0 ? 1 : Math.exp(-d.t*.8)), rr = r*(.45 + .55*full), hang = top - rr*(1.1 + 1.6*full) - (top - d.cut)*Math.exp(-d.t*10); if (full > .05) put(x, z, top, hang, rr*1.3, rr*.6, rr*.85, 1);
        if (d.fall) { d.fall.v += 6*dt; d.fall.y -= d.fall.v*dt; if (d.fall.y < 0) { this.hits.push([x, z, -.0050, .024]); this.knock(520 + 60000*r, 1150 + 60000*r, .045, .16); d.fall = null; } else put(x, z, d.fall.y + r*1.5, d.fall.y, r*.15, r*.3, r*.8, 1); }
        else if (d.left > 0 && d.t > d.next) { d.left--; d.t = 0; d.next *= 1.5; d.cut = top - r*3; d.fall = { y: top - r*4, v: 0 }; } }
    }
    if (!n) return; S.set(this.p.drip, { ...view, a, b }); S.onto(null); S.gl.drawArraysInstanced(S.gl.TRIANGLE_STRIP, 0, 4, n);
  },
  // sound: the drag of thick liquid (follows the speed), the paper's crackle when it bends, one low knock when the bath closes, drops. All made here
  sound(ctx, out) {
    const n = ctx.sampleRate*2, buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0); let b = 0; for (let i = 0; i < n; i++) { const w = Math.random()*2 - 1; b = b*.985 + w*.12; d[i] = b; } const raw = ctx.createBuffer(1, n >> 1, ctx.sampleRate), r = raw.getChannelData(0); for (let i = 0; i < r.length; i++) r[i] = (Math.random()*2 - 1)*(Math.random() < .004 ? 1 : .03);
    const chain = (buffer, type, f, q) => { const s = ctx.createBufferSource(), k = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = buffer; s.loop = true; k.type = type; k.frequency.value = f; k.Q.value = q; g.gain.value = 0; s.connect(k).connect(g).connect(out); s.start(); return { s, k, g }; };
    this.ear = { ctx, out, drag: chain(buf, "lowpass", 240, 1.2), suck: chain(buf, "bandpass", 420, 3), crack: chain(raw, "highpass", 2600, .4) };
  },
  hear(speed, deep, bend) { const E = this.ear, t = E.ctx.currentTime, a = Math.min(1, Math.abs(speed)*1.3)*(deep > .01 && deep < 1 ? 1 : .12); E.drag.g.gain.setTargetAtTime(a*.9, t, .05); E.drag.k.frequency.setTargetAtTime(150 + 420*a, t, .05); E.suck.g.gain.setTargetAtTime(speed < -.02 ? a*1.1 : 0, t, .08); E.suck.k.frequency.setTargetAtTime(300 + 500*deep, t, .1); E.crack.g.gain.setTargetAtTime(Math.min(.16, Math.abs(bend)*.05), t, .02); },
  knock(f0, f1, len, loud) { const E = this.ear; if (!E) return; const t = E.ctx.currentTime, o = E.ctx.createOscillator(), g = E.ctx.createGain(); o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(loud, t + .004); g.gain.exponentialRampToValueAtTime(.0005, t + len*1.6); o.connect(g).connect(E.out); o.start(t); o.stop(t + len*1.7); },
  leave(S) { this.left = 1e-4; this.grab = null; return new Promise((ok) => { const w = () => (this.left >= 1 ? ok() : setTimeout(w, 30)); w(); }); },
  size(S) { if (S.tall !== this.was) { this.compose(S); this.clean(S); } },
  free(S) { if (this.ear) { for (const k of ['drag', 'suck', 'crack']) { this.ear[k].s.stop(); this.ear[k].g.disconnect(); } this.ear = null; } for (const k in this.p || {}) S && S.gl.deleteProgram(this.p[k].p); for (const x of [this.pond, this.slope, this.film, this.bed, this.seen, this.type]) x && x.free(); this.p = null; },
  test() { return { act: "bath", progress: +clamp(this.deepest, 0, 1).toFixed(2), done: this.told, lines: CV.en.lines.length, kept: CV.en.lines.filter((l) => l[1]).length, depth: +this.D.x.toFixed(3) }; },
};
