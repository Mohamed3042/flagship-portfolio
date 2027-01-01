// All the other works lie under one loose wet sheet and press against it from below. One is always close to coming through, large and lit; two or three beside it can be guessed, the rest are slow bulges. It changes every few seconds and goes where the hand goes. Press: it comes up; press or pull again: it tears and its page opens.
// The sheet is one height map in the size of the picture (seen from the bent-over eye): objects -> cloth that falls over them -> folds -> slope -> one ray to a plane. The plain list lies behind a word.
import { ROOM, HEAD, QUAD } from "../stage.js";
import { SEA, seaHand } from "./rest.js";
import { gone, off } from "../../list.js";

const SITE = "https://mohamed3042.github.io/", P = SITE + "flagship-portfolio/";
// ONE LINE = ONE WORK. object (a name in ORDER), size 1..3, kind, name, line, address ({l} = en or ar). A film gives its id ("#same-pins") instead of the line: its sentence stands in pictures/films.json, once for the whole site. Taking a line away or adding one is all there is to do: places are found by themselves. The order is the order of the list: real apps and dark films first, explainers and the cartoon last.
const WORKS = [
  ["pharaoh", 3, "film", ["Word of Mouth", "من بُق لبُق"], "#word-of-mouth", P + "{l}/films/#word-of-mouth"],
  ["binoculars", 2, "film", "MK Business OS", "#mk-business-os", P + "motion/mk-business-os/?lang={l}"],
  ["musicbox", 2, "film", ["Same Pins", "نفس المسامير"], "#same-pins", P + "{l}/films/#same-pins"],
  ["clapper", 2, "site", "Montage Pro", "A video editor that lines up every camera by listening.", "برنامج مونتاج يضبط كل الكاميرات معًا حسب الصوت.", SITE + "montage-pro/"],
  ["house", 2, "film", "The House", "#the-house", P + "{l}/cinema/the-house"],
  ["keys", 2, "site", "MK Cloud", "You sign in once, and all the apps are there.", "تسجّل الدخول مرة واحدة فتجد كل البرامج.", "https://mkcloudapp.com"],
  ["cake", 3, "demo", "Cake Studio", "Design a cake in 3D, and the kitchen gets exactly that cake.", "صمّم الكيكة بالأبعاد الثلاثة، فيصل إلى المطبخ التصميم نفسه.", SITE + "cake-studio-demo/"],
  ["box", 2, "demo", "MK Editor", "Design a box and fold it in 3D. Made for Arabic, works offline.", "صمّم علبة واطوِها بالأبعاد الثلاثة. مصنوع للعربية، ويعمل بدون إنترنت.", SITE + "mk-editor-demo/"],
  ["rocket", 2, "film", "The Hold", "#the-hold", P + "{l}/cinema/the-hold"],
  ["tap", 2, "site", "MK Downloader", "Stop a big download, start it again: it carries on from the same spot.", "أوقف التنزيل ثم شغّله، فيكمل من المكان نفسه.", SITE + "mk-downloader-site/"],
  ["robot", 2, "demo", "MacroForge", "Record a routine of clicks and keys once, then change any step.", "سجّل خطواتك على الكمبيوتر مرة واحدة، ثم عدّل أي خطوة.", SITE + "macroforge-demo/"],
  ["puppet", 1, "film", "Cut the Strings", "A wooden puppet is carved, dressed and moved. Then the strings are cut.", "دمية خشب تُنحت وتُلبَّس وتُحرَّك، ثم تُقطع خيوطها.", P + "worlds/strings.html"],
  ["parrot", 2, "film", "Same Words", "#same-words", P + "{l}/cinema/same-words"],
  ["axe", 1, "world", ["Top of the World", "قمة العالم"], "You start inside a block of ice and climb Everest.", "تبدأ داخل كتلة جليد وتصعد إيفرست.", P + "{l}/edition/ice"],
  ["player", 1, "film", ["Orbit Match", "ماتش أوربت"], "#orbit-match", P + "{l}/films/#orbit-match"],
  ["violin", 1, "film", "MK Tones", "#mk-tones", P + "motion/mk-tones/?lang={l}"],
  ["teapot", 1, "film", "MK Marketplace", "#mk-marketplace", P + "motion/mk-marketplace/?lang={l}"],
  ["ear", 1, "film", ["Perception", "الإدراك"], "#mk-voice-perception", P + "{l}/cinema/mk-voice-perception"],
  ["tome", 1, "film", ["An Atlas of Illusions", "أطلس الأوهام"], "#talent-atlas-atlas-of-illusions", P + "{l}/cinema/talent-atlas-atlas-of-illusions"],
  ["mirror", 1, "film", ["Look Again", "انظر مرة أخرى"], "#mk-business-os-look-again", P + "{l}/cinema/mk-business-os-look-again"],
  ["revolver", 1, "game", "Roulette", "Can’t decide? Load your choices, fire, and the shot picks one.", "محتار؟ ضع اختياراتك وأطلق، والطلقة تختار.", SITE + "roulette/"],
  ["whisk", 1, "world", ["The Cake Is Made Twice", "الكيكة تُصنع مرتين"], "First on paper, then in the kitchen.", "مرة على الورق، ومرة في المطبخ.", P + "worlds/cake-studio.html"],
  ["megaphone", 1, "film", ["One Line", "خط واحد"], "#mk-voice-ad-one-line", P + "{l}/cinema/mk-voice-ad-one-line"],
  ["churchbell", 1, "film", "MK Educate", "#mk-educate", P + "motion/mk-educate/?lang={l}"],
  ["boot", 1, "film", ["Pop & Ship", "Pop & Ship"], "A cartoon sponge in a hard hat walks through eight real projects.", "إسفنجة كرتون بخوذة عمل تمرّ على ثمانية مشاريع حقيقية.", P + "{l}/pop-and-ship"],
].filter((w) => !(w[4][0] === "#" ? gone(w[4].slice(1)) : off(w[w.length - 1].replace("{l}", "en"))));   // what he took out of the list of works is not under the sheet
const ORDER = "trash keys tap robot revolver teapot house rocket parrot puppet whisk ear binoculars axe pharaoh musicbox player bread gavel violin boot phone cake box clapper magnifier tome mirror megaphone churchbell glove cassette".split(" ");   // the cells of pictures/crowd.webp; a cell without a line in the list is not drawn
const KIND = { en: { demo: "demo", film: "film", site: "site", game: "game", world: "page" }, ar: { demo: "جولة", film: "فيلم", site: "موقع", game: "لعبة", world: "صفحة" } };
const SAY = { en: ["The others want out too. Press one.", "Press again and it tears.", "The whole list", "Close the list"], ar: ["والباقي يريد أن يخرج أيضًا. اضغط على واحد.", "اضغط مرة ثانية فيتمزّق.", "كلها في قائمة", "أغلق القائمة"] };
let films = null; const shelf = () => films ||= fetch(new URL("../pictures/films.json", import.meta.url)).then((x) => x.json()).then((d) => Object.fromEntries(d.films.map((f) => ["#" + f.id, f.line]))).catch(() => (films = null, {}));      // without it a film has only its name
const words = (w, l, F = {}) => { const ar = l === "ar", film = w[4][0] === "#"; return { name: Array.isArray(w[3]) ? w[3][ar ? 1 : 0] : w[3], line: film ? (F[w[4]] || {})[ar ? "ar" : "en"] || "" : w[ar ? 5 : 4], kind: KIND[ar ? "ar" : "en"][w[2]], href: w[w.length - 1].replace("{l}", ar ? "ar" : "en") }; };

const N = Math.min(WORKS.length, 40), COLS = 8, M = 1.14, LEAN = .86, STEPS = 8, FOLDS = 12;       // M: the map is a little larger than the picture. LEAN: how far the eye bends over the sheet
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a)*k, smooth = (a, b, x) => { x = clamp((x - a)/(b - a)); return x*x*(3 - 2*x); }, wave = (t, s) => .5 + .5*Math.sin(t*.37 + s*2.4)*Math.sin(t*.23 + s*5.1 + 1.);

// ---- what presses from below: one square per object, the highest wins. r: height (picture heights), g: how thin the sheet is over it
const VS = `#version 300 es
precision highp float; uniform vec4 at[${N}], how[${N}]; uniform float aspect, seen[${N}]; out vec2 cell, q; flat out vec4 h_;   // at: x, y, half size, turn. how: push, cell, thin, looked at. seen: 0 = only a bulge, 1 = the thing itself
void main(){ vec4 a = at[gl_InstanceID], h = how[gl_InstanceID]; vec2 c = vec2(gl_VertexID & 1, gl_VertexID >> 1)*2. - 1.; float s = sin(a.w), k = cos(a.w); vec2 p = a.xy + mat2(k, s, -s, k)*c*a.z;
  float col = mod(h.y, ${COLS}.), row = floor(h.y/${COLS}.); cell = vec2(col, row); q = c*.5 + .5; h_ = vec4(h.x*a.z, h.z, h.w, seen[gl_InstanceID]); gl_Position = h.x > .004 ? vec4(p/(vec2(aspect, 1.)*${(M/2).toFixed(4)}), 0., 1.) : vec4(9., 9., 9., 1.); }`;
const BI = `vec3 bi(sampler2D t, vec2 u){ vec2 s = vec2(textureSize(t, 0)), p = u*s - .5, f = fract(p); p -= f; vec2 a = f*f*f/6., b = (1. + 3.*f + 3.*f*f - 3.*f*f*f)/6., c = (4. - 6.*f*f + 3.*f*f*f)/6., d = (1. - f)*(1. - f)*(1. - f)/6., g0 = d + c, g1 = b + a, h0 = (p - .5 + c/g0)/s, h1 = (p + 1.5 + a/g1)/s;
  return (textureLod(t, vec2(h0.x, h0.y), 0.).rgb*g0.x + textureLod(t, vec2(h1.x, h0.y), 0.).rgb*g1.x)*g0.y + (textureLod(t, vec2(h0.x, h1.y), 0.).rgb*g0.x + textureLod(t, vec2(h1.x, h1.y), 0.).rgb*g1.x)*g1.y; }
`;
// the picture: above the rest (cells of 320), below it at the left the round part (cells of 80); together one smooth height
const FS = BI + `in vec2 cell, q; flat in vec4 h_; out vec4 o; uniform sampler2D I; const vec2 GRID = vec2(${COLS}., ${Math.ceil(ORDER.length/COLS)}.);
void main(){ vec2 u = (cell + clamp(vec2(q.x, 1. - q.y), .008, .992))/GRID, w = (cell + clamp(vec2(q.x, 1. - q.y), .035, .965))/GRID, a = vec2(u.x, 1. - u.y*.8), b = vec2(w.x*.25, 1. - (.8 + w.y*.2)); float d = bi(I, a).r*2. - 1., h = max(bi(I, b).r + sign(d)*d*d*.5, 0.); h *= smoothstep(.01, .05, h); vec2 c = q*2. - 1.; float far = max(1. - dot(c, c), 0.), hill = .62*far*far; h = mix(hill, h, h_.w); o = vec4(h*h_.x, smoothstep(.02, .30, h)*h_.y, smoothstep(.02, .14, h)*h_.z, 1.); }`;
// ---- the cloth: it hangs from what holds it up, swings, and lies on what is under it. r + b: height (kept in two parts, 16 bits are too few), g: speed
const CLOTH = `in vec2 uv; out vec4 o; uniform sampler2D A, O; uniform vec4 press; uniform float load, aspect, damp; vec2 T(ivec2 c){ vec4 a = texelFetch(A, clamp(c, ivec2(0), textureSize(A, 0) - 1), 0); return vec2(a.r + a.b, a.g); }
void main(){ ivec2 C = ivec2(gl_FragCoord.xy); vec2 e = 1./vec2(textureSize(A, 0)), a = T(C), n = T(C + ivec2(1, 0)) + T(C - ivec2(1, 0)) + T(C + ivec2(0, 1)) + T(C - ivec2(0, 1)) - 4.*a;
  vec2 d = (uv - .5)*vec2(aspect, 1.)*${M.toFixed(3)} - press.xy; float hold = press.z*exp(-dot(d, d)/(press.w*press.w)); a.y = (a.y + .28*n.x + .10*n.y - load*e.y*e.y*(1. + hold))*damp; a.x += a.y;
  float b = .25*(textureLod(O, uv + e*vec2(.5, .25), 0.).r + textureLod(O, uv - e*vec2(.5, .25), 0.).r + textureLod(O, uv + e*vec2(-.25, .5), 0.).r + textureLod(O, uv + e*vec2(.25, -.5), 0.).r);
  if(a.x < b){ a.y = max(a.y, 0.)*.4 + (b - a.x)*.10; a.x = b; } float r = unpackHalf2x16(packHalf2x16(vec2(a.x, 0.))).x; o = vec4(r, a.y, a.x - r, 1.); }`;
// ---- folds: noise pulled long in the direction in which the cloth hangs, twice
const FOLD = `in vec2 uv; out vec4 o; uniform sampler2D A, B; uniform float first, aspect; uniform vec2 shift; float T(vec2 u){ vec4 a = textureLod(A, u, 0.); return a.r + a.b; }
void main(){ vec2 e = 1./vec2(textureSize(A, 0)); vec2 g = vec2(T(uv + vec2(e.x*2., 0.)) - T(uv - vec2(e.x*2., 0.)), T(uv + vec2(0., e.y*2.)) - T(uv - vec2(0., e.y*2.)))/(4.*e.y); float l = length(g); vec2 d = g/(l + .02)*e;
  float s = 0., w = 0.; for(int i = -5; i <= 5; i++){ float k = 1. - abs(float(i))/6.; vec2 p = uv + d*float(i)*(first > .5 ? 1.6 : 3.8); s += k*(first > .5 ? textureLod(B, p*vec2(aspect, 1.)*.62 + shift, 0.).r : textureLod(B, p, 0.).r); w += k; } o = vec4(s/w, l, 0., 1.); }`;
// ---- everything together: one height
const FORM = ROOM + BI + `in vec2 uv; out vec4 o; uniform sampler2D A, O, F; uniform float aspect, time, up, slack, fold;
uniform vec4 line[${FOLDS}]; uniform vec4 bend[${FOLDS}];                       // folds of the sheet, from one thing to the next. line: from, to. bend: bow, height, width, where it is highest
float creases(vec2 q){ float s = 0.; for(int i = 0; i < ${FOLDS}; i++){ vec4 L = line[i], B = bend[i]; vec2 a = L.zw - L.xy; float l = length(a); a /= l; vec2 d = q - L.xy; float t = dot(d, a)/l; if(t <= 0. || t >= 1.) continue; float x = dot(d, vec2(-a.y, a.x)) - B.x*l*4.*t*(1. - t); if(abs(x) > .16) continue;
  float k = smoothstep(0., .22, t)*smoothstep(1., .45, t), w = B.z*mix(.45, 1.5, abs(t - B.w)), y = (sqrt(x*x + 1e-4) - .01)/w; s = max(s, B.y*k*exp(-y*(x > 0. ? 1. : .55))); } return s; }
void main(){ vec2 q = (uv - .5)*vec2(aspect, 1.)*${M.toFixed(3)}, e = 1./vec2(textureSize(A, 0)); vec3 b3 = bi(A, uv); float h = b3.r + b3.b; vec4 O1 = textureLod(O, uv, 0.); vec2 f = bi(F, uv).xy;
  float low = .25*(textureLod(O, uv + e*vec2(.9, .5), 0.).r + textureLod(O, uv - e*vec2(.9, .5), 0.).r + textureLod(O, uv + e*vec2(-.5, .9), 0.).r + textureLod(O, uv + e*vec2(.5, -.9), 0.).r), touch = smoothstep(.012, .001, h - low)*smoothstep(.001, .012, low);
  vec2 w = mix(.0040, .0034, O1.g)*min(1., aspect*1.35)*vec2(1./aspect, 1.); float fine = .2*(O1.r + textureLod(O, uv + w*vec2(1., .4), 0.).r + textureLod(O, uv + w*vec2(-.4, 1.), 0.).r + textureLod(O, uv + w*vec2(-1., -.4), 0.).r + textureLod(O, uv + w*vec2(.4, -1.), 0.).r);   // the sheet is as thick as a finger is soft: it rounds what is under it
  float body = up*(.055*noise(q*1.35 + vec2(time*.045, -time*.03)) + .10*noise(q*.72 + vec2(3., time*.05)));                                // somebody breathes under there
  float loose = (1. - touch)*(1. - .6*O1.g); float sm = .007, x = clamp(.5 + .5*(fine - h)/sm, 0., 1.), over = mix(h, fine, x) + sm*x*(1. - x); h = body + mix(over, fine, min(1., O1.g*1.15)) + fold*(f.r - .5)*smoothstep(.05, .7, f.g)*loose + slack*creases(q)*(1. - touch)*(1. - O1.g)*(1. - smoothstep(.004, .03, low));
  float hi = unpackHalf2x16(packHalf2x16(vec2(h, 0.))).x; o = vec4(hi, touch, h - hi, O1.g); }`;
const SLOPE = `in vec2 uv; out vec4 o; uniform sampler2D H; float T(int x, int y){ vec4 a = texelFetch(H, clamp(ivec2(gl_FragCoord.xy) + ivec2(x, y), ivec2(0), textureSize(H, 0) - 1), 0); return a.r + a.b; } void main(){ vec2 e = 1./vec2(textureSize(H, 0)); vec4 c = texelFetch(H, ivec2(gl_FragCoord.xy), 0); float k = 1./(2.*e.y*${M.toFixed(3)});
  o = vec4((T(1, 0) - T(-1, 0))*k, (T(0, 1) - T(0, -1))*k, c.r + c.b, c.a); }`;
// ---- the picture. The eye stands where it stands over the sea and only bends its head
const SHEET = ROOM + SEA + `in vec2 uv; out vec4 o; uniform sampler2D G, O; uniform float lean, up; uniform vec4 rip; uniform vec2 res;
vec3 turnBy(vec3 d, float a){ float s = sin(a), c = cos(a); return vec3(d.x, d.y*c - d.z*s, d.y*s + d.z*c); }
vec2 mapOf(vec2 p){ vec3 d = turnBy(vec3(p.x, -EYE, p.y), -${LEAN.toFixed(3)}); d *= FOCAL/max(d.z, .01); return vec2(d.x, (d.y + PITCH)/.95)/(vec2(aspect, 1.)*${M.toFixed(3)}) + .5; }
vec2 beads(vec2 q, float size, float many){ vec2 c = floor(q/size), f = q/size - c - .5; float a = hash12(c), b = hash12(c + 37.1), s = hash12(c + 11.7); if(a > many) return vec2(0.); float r = mix(.17, .40, s*s); vec2 d = f - (vec2(b, fract(b*17.3)) - .5)*(1. - 2.*r); float l = length(d*vec2(1., .82))/r; return l < 1. ? -d/r*l*l*1.5 : vec2(0.); }
uniform vec4 quiet;                                                     // the one that is looked at: x, y, radius, how much. Round it the sheet lies in the dark
void main(){ vec2 q0 = (uv - .5)*vec2(aspect, 1.); vec3 d = turnBy(normalize(vec3(q0.x, q0.y*.95 - PITCH, FOCAL)), lean*${LEAN.toFixed(3)}); if(d.y > -.004){ o = vec4(0., 0., 0., 1.); return; }
  float t = -EYE/d.y; vec2 p = d.xz*t, m = mapOf(p), q = (m - .5)*vec2(aspect, 1.)*${M.toFixed(3)}; vec3 v = -d, ns = seaN(p, t); float in_ = smoothstep(.0, .03, m.x)*smoothstep(1., .97, m.x)*smoothstep(.0, .03, m.y)*smoothstep(1., .90, m.y);
  vec4 g = textureLod(G, clamp(m, 0., 1.), 0.)*in_; float thin = g.a; vec2 s = -ns.xz/ns.y*(1. - .85*up*in_) + g.xy, fine = s;
  // the tear: a hole that runs open from the finger, its edge rolls up and pulls the sheet around it into rays
  float hole = 9.; if(rip.z > 0.){ vec2 e = q - rip.xy; float l = length(e); vec2 u = e/max(l, 1e-4); hole = l*(1. + .75*(noise(u*1.6 + rip.w) - .5) + .22*(noise(u*5. + rip.w*3.) - .5)) - rip.z; float W = .012 + .035*rip.z, x = hole/W - 1.;
    if(hole > 0.){ s = mix(s, vec2(0.), exp(-max(x, 0.)*.7)*.8); if(x < 1.) s += u*x/sqrt(max(1. - x*x, 0.) + .08)*-1.; float a = atan(u.y, u.x); s += vec2(-u.y, u.x)*sin(a*17. + 5.*noise(u*3. + rip.w))*.8*exp(-max(hole, 0.)*13.)*smoothstep(.0, .06, rip.z); fine = s; thin *= smoothstep(0., .10, hole); } }
  float wetness = smoothstep(.35, .7, noise(q*3.1 + 5.))*up*in_; if(wetness > .01) fine += beads(q + 3.3, .0255, .13*wetness)*1.1*(1. - thin*.8);
  vec3 n = normalize(vec3(-fine.x, 1., -fine.y)), nb = normalize(vec3(-s.x, 1., -s.y)); float k = up*in_; vec2 gc = floor(mat2(.8, .6, -.6, .8)*q*res.y*.71 + 4000.); float g1 = hash12(gc), g2 = hash12(gc.yx + 91.7); vec3 ng = normalize(nb + (vec3(g1, .5, g2) - .5)*.16);
  float steep = length(g.xy); vec3 c = wet(n, v, .015 + t*.010)*mix(1., 2.8*smoothstep(.10, .60, steep) + .08, k) + k*(wet(ng, v, .27)*(.24 + .45*smoothstep(.1, .8, steep)) + wet(nb, v, .62)*.40);
  float dl = max(dot(nb, normalize(vec3(-.62, .50, .60))), 0.); { float e = dot(nb.xz, vec2(.86, -.50)); c += vec3(1., .985, .96)*k*(1. - thin)*.055*smoothstep(.06, .75, e)*smoothstep(-.9, .5, q0.x); }      // a faint second lamp from the right: what moves there can be felt
  c *= 1. + thin*k*1.2; c += vec3(1., .985, .96)*thin*k*(.006 + .62*dl*dl*dl)*mix(1.15, .55, smoothstep(.2, -.3, q0.y));                 // stretched thin the black goes milky, what is under it shines through
  { float l = length((q - quiet.xy)*vec2(1., .92))/quiet.z, on = textureLod(O, m, 0.).b; c *= 1. - quiet.w*k*.90*(1. - on)*smoothstep(1.75, 1.05, l); }
  if(hole < .0012){ vec2 e = vec2(1./aspect, 1.)*.0017; vec4 o0 = textureLod(O, m, 0.); vec2 sl = vec2(0.); for(int i = 1; i < 4; i++){ vec2 w = e*float(i)*1.5; sl += vec2(textureLod(O, m + vec2(w.x, 0.), 0.).r - textureLod(O, m - vec2(w.x, 0.), 0.).r, textureLod(O, m + vec2(0., w.y), 0.).r - textureLod(O, m - vec2(0., w.y), 0.).r)/(2.*w.y*${M.toFixed(3)}); }
    vec3 b = normalize(vec3(-sl.x*.24, 1., -sl.y*.24)); vec2 L = vec2(-.62, .78); float far = 1., x = .006; for(int i = 0; i < 8; i++){ far = min(far, 1. - (textureLod(O, m + L*x/(vec2(aspect, 1.)*${M.toFixed(3)}), 0.).r - o0.r - x*.55)/(.016 + x*.50)); x *= 1.52; }      // the lamp from the upper left throws a shadow
    float lit = smoothstep(.10, 1.05, dot(b, normalize(vec3(-.46, .70, .52)))), under = smoothstep(.0, -.07, hole); vec3 bone = vec3(1., .975, .94)*(.035 + 1.0*lit*mix(.16, 1., clamp(far, 0., 1.)))*mix(.06, 1., under)*smoothstep(.003, .012, o0.r)*mix(.10, 1., smoothstep(.2, .7, o0.g)); c = mix(c, bone, smoothstep(.0012, -.0008, hole)); }     // what was under it: dry, white, a real thing; the others lie in the dark
  o = vec4(c*exp(-t*.045), 1.); }`;

// lets the card's driver translate all programs side by side while the page goes on; the real S.program() afterwards finds them ready in its store
async function soon(S, list) {
  const gl = S.gl, x = gl.getExtension("KHR_parallel_shader_compile"); if (!x) return; const made = list.map(([fs, vs = QUAD]) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const h = gl.createShader(t); gl.shaderSource(h, s.startsWith("#version") ? s : HEAD + s); gl.compileShader(h); gl.attachShader(p, h); gl.deleteShader(h); } gl.linkProgram(p); return p; });
  for (let n = 0; n < 400 && !made.every((p) => gl.getProgramParameter(p, x.COMPLETION_STATUS_KHR)); n++) await new Promise((r) => setTimeout(r, 10)); made.forEach((p) => gl.deleteProgram(p));
}

const act = {
  id: "crowd", get href() { return P + (document.documentElement.lang === "ar" ? "ar" : "en") + (off(P + "en/darkroom") ? "/films" : "/darkroom"); }, work: "", gesture: { en: "press and tear", ar: "اضغط ومزّق" },
  words: { en: ["Everything else", "The rest of my work, under one skin."], ar: ["وكل الباقي", "بقية أعمالي تحت جلد واحد."] },
  steps: { en: ["Press a shape. It rises.", "Press it again and it opens."], ar: ["اضغط على شكل فيصعد إليك.", "اضغط مرة ثانية فيُفتح."] },
  open: { en: "Walk past all of it", ar: "تجوّل بينها كلها" },
  extra: { en: ["The whole list", "Close"], ar: ["كلها في قائمة", "إغلاق"], on: false, press() { act.whole?.(!act.extra.on); } },   // the plain list of everything
  knobs: { turns: { en: "Seconds until the next one knocks", ar: "كم ثانية حتى يطرق التالي", min: 3.2, max: 9, step: .2, is: 5.2 }, heave: { en: "How hard they push", ar: "قوة الدفع من الداخل", min: .4, max: 1.6, step: .1, is: 1 } },
  demo: [[2.6, .56, .40, "down"], [2.75, .56, .40, "up"], [5.2, .56, .42, "down"], [5.35, .56, .42, "up"], [8.5, .56, .42, "move"]], still: 4.6,

  // the plain list: real links, behind a word. On a wide window three columns, on a phone one that scrolls
  html(box, lang, say) {
    const css = document.createElement("style"); css.textContent = `
#more{position:fixed;inset:0;z-index:2;pointer-events:none;color:#f2efe9;font:400 clamp(17px,1.2vw,22px)/1.4 "Stix","Amiri","Times New Roman",Times,serif}
#more:lang(ar){font-size:clamp(19px,1.35vw,25px)}
#more ul{display:none;list-style:none;margin:0;padding:0;position:absolute;inset:0 0 9vh;place-content:center;grid:repeat(${Math.ceil(WORKS.length/3)},auto)/auto-flow auto;column-gap:clamp(36px,6vw,120px)}
#more.open{background:#000c;pointer-events:auto}#more.open ul{display:grid}#more.open .tag{display:none}.still #more.open{background:#000d}
#more li a{color:#d8d4cc;text-decoration:none;border:0;display:block;line-height:min(2.3em,calc(76vh/${Math.ceil(WORKS.length/3)}));transition:color .18s}#more li a:hover,#more li a:focus-visible{color:#fff}#more li a:hover bdi{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:.25em}
#more a:focus-visible,#more button:focus-visible{outline:2px solid #fff;outline-offset:4px}
#more li small{font-size:.86em;color:#a09c95;margin-inline-start:.4em}
#more .tag{position:absolute;left:0;top:0;width:min(27em,84vw);text-align:center;opacity:0;transition:opacity .22s;pointer-events:none;text-wrap:balance;text-shadow:0 0 14px #000,0 0 5px #000,0 1px 2px #000}#more .tag.up{opacity:1}#more .tag.up a{pointer-events:auto}
#more .tag a{color:#fff;border:0;text-decoration:underline;font-size:clamp(25px,1.85vw,34px);line-height:1.25;text-underline-offset:.2em;text-decoration-thickness:1px}#more .tag p{margin:.25em 0 0;font-size:clamp(17px,1.2vw,22px);line-height:1.38}#more:lang(ar) .tag p{font-size:clamp(19px,1.35vw,25px)}#more .tag.look a{text-decoration:none;pointer-events:none}
@media (max-aspect-ratio:1/1),(max-height:560px){#more.open ul{display:block}#more ul{bottom:calc(env(safe-area-inset-bottom) + 132px);padding:calc(env(safe-area-inset-top) + 26px) 24px 56px;overflow:auto;-webkit-mask-image:linear-gradient(#000 calc(100% - 64px),#0000);mask-image:linear-gradient(#000 calc(100% - 64px),#0000);overscroll-behavior:contain}#more li a{font-size:1.12em;line-height:44px}}
:lang(ar) .still #still{transform:scaleX(-1)}`;
    const ul = document.createElement("ul"); this.links = WORKS.map((w) => { const x = words(w, lang), li = document.createElement("li"), a = document.createElement("a"), k = document.createElement("small"), n = document.createElement("bdi"); a.href = x.href; n.textContent = x.name; a.title = x.line; k.textContent = x.kind; a.append(n, " ", k); li.append(a); ul.append(li); return a; });
    this.extra.on = false; this.whole = (on) => { this.extra.on = on; box.classList.toggle("open", on); say(on ? "" : null); };   // its button stands with the other words of the way (shell.js)
    const tag = document.createElement("div"); tag.className = "tag"; tag.innerHTML = "<a></a><p></p>"; box.classList.remove("open"); box.append(css, tag, ul); this.tag = tag; this.box = box;
    shelf().then((F) => { WORKS.forEach((w, i) => { const t = words(w, lang, F); this.links[i].title = t.line; }); this.said = F; for (const t of this.things || []) t.sum = words(t.w, lang, F); });
  },

  async load(S) {
    const base = new URL("../pictures/crowd.webp", import.meta.url).href; this.I = await S.picture(base);
    await soon(S, [[FS, VS], [CLOTH], [FOLD], [FORM], [SLOPE], [SHEET]]); this.pO = S.program(FS, VS, "objects"); this.pC = S.program(CLOTH, undefined, "cloth"); this.pF = S.program(FOLD, undefined, "fold"); this.pH = S.program(FORM, undefined, "form"); this.pG = S.program(SLOPE, undefined, "slope"); this.pS = S.program(SHEET, undefined, "sheet");
    const gl = S.gl, px = new Uint8Array(256*256*4); let seed = 7; const rnd = () => (seed = (seed*16807)%2147483647)/2147483647; const g = Array.from({ length: 64*64 }, rnd);      // noise that repeats, 4 texels a grain
    for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) { const X = x/4, Y = y/4, i = X | 0, j = Y | 0, f = (t) => t*t*(3 - 2*t), u = f(X - i), v = f(Y - j), G = (a, b) => g[(b%64)*64 + a%64], h = mix(mix(G(i, j), G(i + 1, j), u), mix(G(i, j + 1), G(i + 1, j + 1), u), v); px.fill(h*255, (y*256 + x)*4, (y*256 + x)*4 + 3); }
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, 256, 256, 0, gl.RGBA, gl.UNSIGNED_BYTE, px); for (const [k, z] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.REPEAT], [gl.TEXTURE_WRAP_T, gl.REPEAT]]) gl.texParameteri(gl.TEXTURE_2D, k, z); this.noise = { t };
    this.move = seaHand(); this.things = WORKS.slice(0, N).map((w, i) => ({ i, w, cell: Math.max(0, ORDER.indexOf(w[0])), x: 0, y: 0, r: .1, ox: 0, oy: 0, vx: 0, vy: 0, big: 1, vb: 0, push: 0, vp: 0, thin: 0, lit: 0, turn: Math.sin(i*7.7)*.16, late: .15 + (i*.618%1)*.9, sum: words(w, S.lang, this.said) }));
    this.links && this.links.forEach((a, i) => { a.onmouseenter = a.onfocus = () => { this.look = i; this.byList = true; }; a.onmouseleave = a.onblur = () => { if (this.look === i) this.look = -1; this.byList = false; }; a.onclick = (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault(); if (this.box.classList.contains("open")) this.whole(false); this.pick(S, i); this.tear(S, .45); }; });
    if (this.tag) this.tag.firstChild.onclick = (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); this.tear(S); };
    this.size(S);
  },

  // where everybody lies: circles that shove each other until they fit
  place(S) {
    const A = S.w/S.h, tall = A < 1, rtl = S.lang === "ar" ? -1 : 1, box = tall ? [-A/2, A/2, -.345, .445] : [-A/2, A/2, -.40, .47], W = box[1] - box[0], H = box[3] - box[2], k = [0, .42, .66, 1], sum = this.things.reduce((a, t) => a + k[t.w[1]]**2, 0), R = Math.sqrt(W*H*(tall ? .66 : .64)/Math.PI/sum);
    const L = this.things; let s = 11; const rnd = () => (s = (s*16807)%2147483647)/2147483647; for (const t of L) { t.r = R*k[t.w[1]]; t.x = box[0] + W*rnd(); t.y = box[2] + H*rnd(); }
    for (let n = 0; n < 420; n++) { for (const a of L) for (const b of L) if (a.i < b.i) { let dx = b.x - a.x, dy = b.y - a.y; const d = Math.hypot(dx, dy) + 1e-5, o = (a.r + b.r)*1.02 - d; if (o > 0) { const f = o/d*.5, wa = b.r/(a.r + b.r); a.x -= dx*f*2*wa; a.y -= dy*f*2*wa; b.x += dx*f*2*(1 - wa); b.y += dy*f*2*(1 - wa); } } for (const t of L) { const g = t.r*.86; t.x = clamp(t.x, box[0] + g, box[1] - g); t.y = clamp(t.y, box[2] + g, box[3] - g); } }
    for (const t of L) t.x *= rtl; this.mid = tall ? [0, .10] : [0, .07]; this.R = tall ? A*.41 : .30; this.tall = tall;
    this.turns = L.map((t) => t.i).sort((a, b) => ((a - 3 + N)%N*.618)%1 - ((b - 3 + N)%N*.618)%1);      // who comes up after whom, when nobody asks
  },
  size(S) {
    const A = S.w/S.h, tall = A < 1, h = tall ? 400 : 256, gh = tall ? Math.min(S.h/2, 860) : Math.min(S.h*.85, 1000); for (const x of ["A", "O", "F1", "F2", "H", "G"]) this[x] && this[x].free();
    this.A = S.pair(h*A, h); this.O = S.target(gh*A, gh); this.F1 = S.target(h*A, h, { fmt: "rg16f" }); this.F2 = S.target(h*A, h, { fmt: "rg16f" }); this.H = S.target(gh*A, gh); this.G = S.target(gh*A, gh); this.place(S);
  },
  enter(S) { if (this.A) { const gl = S.gl; gl.clearColor(0, 0, 0, 0); for (const c of [this.A.read, this.A.write]) { S.onto(c); gl.clear(gl.COLOR_BUFFER_BIT); } }   // the cloth lies flat again, whatever stood in it
    this.from = null; this.was = this.told = -2; this.byList = false; if (this.bed) { const [ax, g, , , deep] = this.bed, t = ax.currentTime; g.gain.setTargetAtTime(.10, t, .3); deep.gain.setTargetAtTime(.06, t, .3); } this.t = 0; this.out = 0; this.owe = 0; this.chosen = -1; this.look = -1; this.star = -1; this.since = 0; this.round = 0; this.tight = 0; this.hub = -1; this.half = []; this.rip = null; this.spot = null; this.idle = 9; this.press = 0; for (const t of this.things) Object.assign(t, { seen: 0, ox: 0, oy: 0, vx: 0, vy: 0, big: 1, vb: 0, push: 0, vp: 0, thin: 0, lit: 0 }); this.calm = [0, 0, .1, 0]; },

  at(S, x, y) { return [(x - .5)*S.w/S.h, .5 - y]; },
  hit(S, x, y) { const [X, Y] = this.at(S, x, y); if (this.chosen >= 0 && this.spot && Math.hypot(X - this.spot[0], Y - this.spot[1]) < .035) return this.chosen;      // it moved to the middle, the finger did not: pressing again in the same place still means this one
    const up = this.things[this.star], from = (t, x, y) => Math.hypot(X - x, Y - y)/t.r; if (up && Math.hypot(X - up.x - up.ox, Y - up.y - up.oy) < up.r*up.big*.9) return up.i;
    let best = -1, d0 = 1.4; for (const t of this.things) { const d = from(t, t.x + t.ox, t.y + t.oy); if (d < d0) { d0 = d; best = t.i; } } return best < 0 && this.chosen < 0 ? this.under(S, x, y) : best; },      // on calm skin the one comes whose place it is; beside something that is up, a press lets it go
  under(S, x, y) { const [X, Y] = this.at(S, x, y), up = this.things[this.star]; if (up && this.look === up.i && Math.hypot(X - up.x - up.ox, Y - up.y - up.oy) < up.r*up.big*.66) return up.i;      // a hand that passes by: whose place is it? What is up stays up as long as the hand is on it
    return this.things.reduce((b, t) => { const d = Math.hypot(X - t.x, Y - t.y)/t.r; return d < b[0] ? [d, t.i] : b; }, [2.2, -1])[1]; },
  pick(S, i) { if (i === this.chosen) return; this.chosen = i; this.idle = 0; S.step?.(i < 0 ? 0 : 1); this.play && this.play(i < 0 ? "back" : "up"); },
  tear(S, wait = 0) { if (this.chosen < 0 || this.rip) return; const t = this.things[this.chosen], [X, Y] = this.at(S, S.hand.x, S.hand.y), in_ = Math.hypot(X - t.x - t.ox, Y - t.y - t.oy) < t.r*t.big*.8; this.rip = { i: this.chosen, x: in_ ? X : t.x + t.ox, y: in_ ? Y : t.y + t.oy, own: !in_, t: -wait, gone: false }; },
  hand(S, e) {
    if (this.out) return; this.idle = 0;
    if (e.type === "key") { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { this.pick(S, (Math.max(this.chosen, d > 0 ? -1 : 0) + d*(S.lang === "ar" && /Right|Left/.test(e.key) ? -1 : 1) + N)%N); return true; } if (e.key === "Escape") this.pick(S, -1); return; }
    const byKey = e.event && e.event.type && e.event.type.startsWith("key"); if (byKey) { if (this.box && this.box.contains(document.activeElement)) return; if (e.type === "down") this.chosen >= 0 ? this.tear(S) : this.pick(S, 0); return; }
    if (e.type === "down") { const i = this.hit(S, e.x, e.y); this.was = this.chosen; this.from = [e.x, e.y]; this.press = 1; if (i !== this.chosen) this.spot = this.at(S, e.x, e.y); this.pick(S, i); }
    if (e.type === "move") { if (!S.hand.down) { this.look = this.under(S, e.x, e.y); this.byList = false; } else if (this.chosen >= 0 && this.chosen === this.was && this.from && Math.hypot((e.x - this.from[0])*S.w/S.h, e.y - this.from[1]) > .17) this.tear(S);      // a pull tears only what was already up when this finger came down: one swipe never leaves the page
      else if ((this.chosen < 0 || this.chosen !== this.was) && this.from && Math.hypot((e.x - this.from[0])*S.w/S.h, e.y - this.from[1]) > .12) { const i = this.under(S, e.x, e.y); if (i >= 0 && i !== this.chosen) { this.pick(S, i); this.was = -2; this.from = [e.x, e.y]; this.spot = this.at(S, e.x, e.y); } } }      // a finger that wanders takes the big one along
    if (e.type === "up") { if (this.chosen >= 0 && this.chosen === this.was) this.tear(S); this.from = null; if (e.event && e.event.pointerType !== "mouse") this.look = -1; }
  },

  // a tap and a hold reach it from everywhere: it needs no stroke, so every flick leads on
  takes: () => false,

  // the fingertip on the picture (ghost.js)
  hintAt(S, step) { const t = this.things[step ? this.chosen : this.star]; return !t || this.out || this.rip || this.t < 1.6 ? null : { do: "tap", at: [[.5 + (t.x + t.ox)/(S.w/S.h), .5 - t.y - t.oy]] }; },

  frame(S, time, dt) {
    const L = this.things, A = S.w/S.h, H = S.hand; this.t += dt; if (this.out) this.out += dt; this.idle += dt;
    const k = smooth(0, 2.3, this.t)*(1 - smooth(.5, 2.0, this.out)), up = smooth(.7, 2.2, this.t)*(1 - smooth(.35, 1.5, this.out)); this.k = k;
    // the hand, in picture heights
    const [X, Y] = this.at(S, H.x, H.y), c = this.chosen >= 0 ? L[this.chosen] : null, pull = c && H.down && this.from ? [(H.x - this.from[0])*A, this.from[1] - H.y] : [0, 0];
    this.press += ((H.down ? 1 : 0) - this.press)*Math.min(1, dt*(H.down ? 40 : 7));
    // one is always up: the one under the hand, else they take turns
    const by = c ? c.i : this.look >= 0 && (this.byList || this.idle < 6) ? this.look : -1, TURN = (S.knob ? S.knob(this, "turns") : 5.2); this.since += dt; if (by < 0 && this.look >= 0 && !this.byList) this.look = -1;
    if (by >= 0 ? by !== this.star : !this.out && this.t > .9 && (this.star < 0 || this.since > TURN)) { this.star = by >= 0 ? by : this.turns[this.round++%N]; if (by < 0 && this.star === this.last) this.star = this.turns[this.round++%N]; this.last = this.star; this.since = 0; this.beat = 0;
      const s = L[this.star], ang = []; this.half = L.filter((t) => t !== s).map((t) => [Math.hypot(t.x - s.x, t.y - s.y), t]).sort((a, b) => a[0] - b[0]).filter(([d, t]) => { const a = Math.atan2(t.y - s.y, t.x - s.x); if (d < this.R*.75 || ang.length > 2 || ang.some((b) => Math.cos(a - b) > .3)) return false; ang.push(a); return true; }).map(([, t]) => t); }      // two or three round it can be guessed
    const star = this.out ? null : L[this.star], heave = Math.max(0, Math.sin((this.since - .75)*2.25))**2*(this.since > .75 ? 1 : 0)*(S.knob ? S.knob(this, "heave") : 1); if (star && !c && this.since > .85 + this.beat*1.396) { this.beat++; if (this.beat < 4) this.play && this.play("knock"); }
    const eye = star, R = this.R, cx = c ? mix(c.x, this.mid[0], .72) : 0, cy = c ? mix(c.y, this.mid[1], .72) : 0;
    for (const t of L) {
      const mine = t === c, near = t !== c && !!c && this.look === t.i && !this.out, born = smooth(0, .8, this.t - .5 - t.late), half = this.half.includes(t); let push = .34*smooth(.42, .85, wave(time*1.5, t.i*1.7))*born, big = 1.3, ox = Math.sin(time*.21 + t.i)*.022, oy = Math.cos(time*.17 + t.i*2.)*.018, thin = 0, seen = 0;      // a slow bulge
      if (half) { push = (.50 + .30*wave(time*2.2, t.i))*born; big = this.R*.56/t.r; seen = c ? .2 : .5; }
      if (near) { push = 1.3; big = this.R*.62/t.r; thin = .5; seen = 1; }
      if (t === star && !c) { const r = R*.95, lead = by >= 0 ? .5 : 0, lim = [Math.max(A*.04, A/2 - r*1.1), this.tall ? -.36 + r : -.40 + r, .5 - r*.98], x = mix(mix(t.x, this.mid[0], .45), X, lead), y = mix(mix(t.y, this.mid[1], .45), Y, lead); push = (1.22 + .34*heave)*born; big = r/t.r*(1 + .03*heave); thin = .56 + .32*heave; seen = 1; ox = clamp(x, -lim[0], lim[0]) - t.x; oy = clamp(y, lim[1], lim[2]) - t.y; }      // large, lit, close to coming through
      if (mine) { const free = this.rip && this.rip.t > 0 ? 1 : 0; push = 1.5 + .3*free; big = R/t.r*(1 + .10*free); thin = .85; seen = 1; ox = cx - t.x + pull[0]*.55; oy = cy - t.y + pull[1]*.55; }
      else if (c) { const dx = t.x - cx, dy = (t.y - cy), d = Math.hypot(dx, dy) + 1e-4, o = R*1.16 + t.r*.80 - d; push *= near ? 1 : .55; if (o > 0) { ox += dx/d*o; oy += dy/d*o; push *= .8; } }
      else if (eye && eye !== t) { const dx = t.x - eye.x - eye.ox, dy = t.y - eye.y - eye.oy, d = Math.hypot(dx, dy) + 1e-4, o = R*(half ? 1.42 : 1.24) + t.r*.8 - d; if (o > 0) { ox += dx/d*o; oy += dy/d*o; if (!half) push *= .6; } }      // the others make room
      if (this.out) push = 0;
      const q = this.out ? 70 : mine ? 150 : t === star ? (by >= 0 ? 110 : 34) : 40, z = mine ? 15 : t === star ? (by >= 0 ? 15 : 9.5) : 11; t.vp += ((push - t.push)*q - t.vp*z)*dt; t.push += t.vp*dt; t.vb += ((big - t.big)*q - t.vb*z*1.05)*dt; t.big += t.vb*dt; t.vx += ((ox - t.ox)*80 - t.vx*13)*dt; t.vy += ((oy - t.oy)*80 - t.vy*13)*dt; t.ox += t.vx*dt; t.oy += t.vy*dt; t.thin += (thin - t.thin)*Math.min(1, dt*7); t.seen += (seen - t.seen)*Math.min(1, dt*(seen > t.seen ? 6 : 3.5)); t.lit += ((t === eye ? 1 : 0) - t.lit)*Math.min(1, dt*9);
    }
    { const q = this.calm, f = Math.min(1, dt*8); if (eye) { const to = [eye.x + eye.ox, eye.y + eye.oy, eye.r*eye.big]; if (q[3] < .03) q.splice(0, 3, ...to); else for (let i = 0; i < 3; i++) q[i] += (to[i] - q[i])*Math.min(1, dt*14); } q[3] += ((eye && !this.rip ? (c ? .85 : .12) : 0) - q[3])*f; }
    // folds run out from the one that presses, the sheet is pulled towards it from all sides
    if (this.hub !== this.star) { this.tight -= dt*4; if (this.tight <= 0) { this.tight = 0; this.hub = this.star; } } else this.tight = Math.min(1, this.tight + dt*.9);
    this.lines = []; this.bends = []; { const h = L[this.hub] || L[0], x = h.x + h.ox, y = h.y + h.oy, r = R*.62; for (let f = 0; f < FOLDS; f++) { const a = (f + .36*Math.sin(f*7.3 + this.hub*2.1))/FOLDS*Math.PI*2, l = r + R*(1.1 + 1.5*((f*.618 + this.hub*.37)%1)), w = wave(time*.6, f*3.1); this.lines.push(x + Math.cos(a)*r, y + Math.sin(a)*r, x + Math.cos(a)*l, y + Math.sin(a)*l); this.bends.push(Math.sin(f*4.7)*.10 + .02*Math.sin(time*.3 + f), (.004 + .007*w)*(this.hub < 0 ? 0 : this.tight)*(1 + .5*heave), .012 + .010*(f*.618%1), .15 + .2*(f*.37%1)); } }
    // objects
    const gl = S.gl, at = [], how = [], seen = []; for (const t of L) { seen.push(t.seen); at.push(t.x + t.ox, t.y + t.oy, t.r*t.big/.86, t.turn*(1 - .8*t.thin) + Math.sin(time*.23 + t.i*3.)*.03); how.push(Math.max(0, t.push)*.50, t.cell, t.thin, t.lit); }
    S.set(this.pO, { at, how, seen, aspect: A, I: this.I }); S.onto(this.O); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendEquation(gl.MAX); gl.blendFunc(gl.ONE, gl.ONE); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, N); gl.blendEquation(gl.FUNC_ADD); gl.disable(gl.BLEND);
    // cloth, in steps of the same length whatever the screen does
    this.owe = Math.min(this.owe + dt*60*STEPS, STEPS*2.5); for (; this.owe >= 1; this.owe--) { S.pass(this.pC, this.A.write, { A: this.A.read, O: this.O, aspect: A, load: .8, damp: .975, press: [X, Y, this.press*(c ? 0 : 60), .035] }); this.A.swap(); }
    const cloth = this.A.read; S.pass(this.pF, this.F1, { A: cloth, B: this.noise, first: 1, aspect: A, shift: [0, 0] }); S.pass(this.pF, this.F2, { A: cloth, B: this.F1, first: 0, aspect: A, shift: [0, 0] });
    S.pass(this.pH, this.H, { A: cloth, O: this.O, F: this.F2, aspect: A, up, line: this.lines, bend: this.bends, slack: up*(1 - smooth(0, .55, this.out)), fold: .016 }); S.pass(this.pG, this.G, { H: this.H });
    const hand = this.move(S, k > .02); S.pass(this.pS, null, { quiet: this.calm, G: this.G, O: this.O, lean: k, up, hand, rip: this.torn(S, dt) });
    this.write(S, c);
  },

  // how far it is torn. Whoever comes back finds the sheet closing again
  torn(S, dt) {
    const p = this.rip; if (!p) return [0, 0, 0, 0]; const t = this.things[p.i], R = t.r*t.big; p.t += dt; if (p.t > 0 && !p.kick) { p.kick = 1; this.play && this.play("tear"); S.step?.(null); for (const o of this.things) if (o !== t) { o.vp -= 5*Math.sin(o.i*9.1 + 1.6); } if (p.own) { p.x = t.x + t.ox + R*.05; p.y = t.y + t.oy + R*.12; } }
    const open = p.t < 0 ? 0 : p.t < 2.4 ? 1 - (1 - clamp(p.t/.62))**2.6 : 1 - smooth(2.4, 3.1, p.t); if (p.t > .70 && !p.gone) { p.gone = true; S.go && S.go(t.sum.href); } if (p.t > 3.1) { this.rip = null; this.pick(S, -1); return [0, 0, 0, 0]; }
    p.dx = mix(p.x, t.x + t.ox, open*.75); p.dy = mix(p.y, t.y + t.oy, open*.75);
    return [p.dx, p.dy, R*1.25*open, 3.7 + p.i*1.3];
  },

  // the name beside what came up
  write(S, c) {
    const g = this.tag; if (!g) return; const i = c ? c.i : !this.out && this.look >= 0 && !this.byList ? this.look : -1, t = this.things[i]; if (i !== this.told || this.look !== this.seen) { this.told = i; this.seen = this.look; if (t) { g.firstChild.textContent = t.sum.name; g.firstChild.href = t.sum.href; } this.links && this.links.forEach((a, j) => a.classList.toggle("on", j === i || j === this.look)); }
    g.classList.toggle("up", !!t && !this.rip); g.classList.toggle("look", !c); const line = c && t ? t.sum.line : ""; if (g.lastChild.textContent !== line) g.lastChild.textContent = line; if (!t) return;
    const w = innerWidth, h = innerHeight, r = t.r*t.big, x = (t.x + t.ox)*h + w/2, y = (.5 - (t.y + t.oy) + r*1.04)*h, gw = g.offsetWidth, gh = g.offsetHeight; g.style.transform = `translate(${clamp(x - gw/2, 14, w - gw - 14).toFixed(1)}px,${clamp(y, 10, h - gh - (this.tall ? 120 : 76)).toFixed(1)}px)`;
  },
  // sound: something heavy that breathes, knocks from below, rubber that is stretched, and the tear
  sound(ax, out) {
    const len = ax.sampleRate*2, buf = ax.createBuffer(1, len, ax.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random()*2 - 1;
    const rough = ax.createBuffer(1, len, ax.sampleRate), e = rough.getChannelData(0); let v = 0; for (let i = 0; i < len; i++) { if (Math.random() < .0035) v = .4 + Math.random()*.6; v *= .985; e[i] = v*(Math.random()*2 - 1); }      // single threads that give way
    const hiss = (b, type, f0, f1, q, g, t, up = .02, wait = 0) => { const s = ax.createBufferSource(), f = ax.createBiquadFilter(), a = ax.createGain(), n = ax.currentTime + wait; s.buffer = b; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, n); f.frequency.exponentialRampToValueAtTime(f1, n + t); a.gain.setValueAtTime(1e-4, n); a.gain.exponentialRampToValueAtTime(g, n + up); a.gain.exponentialRampToValueAtTime(1e-4, n + t); s.connect(f).connect(a).connect(out); s.start(n, Math.random()); s.stop(n + t + .05); };
    const thud = (f0, f1, g, t, wait = 0) => { const o = ax.createOscillator(), a = ax.createGain(), n = ax.currentTime + wait; o.frequency.setValueAtTime(f0, n); o.frequency.exponentialRampToValueAtTime(f1, n + t); a.gain.setValueAtTime(1e-4, n); a.gain.exponentialRampToValueAtTime(g, n + .012); a.gain.exponentialRampToValueAtTime(1e-4, n + t); o.connect(a).connect(out); o.start(n); o.stop(n + t + .05); };
    const bed = ax.createBufferSource(), low = ax.createBiquadFilter(), g = ax.createGain(), slow = ax.createOscillator(), deep = ax.createGain(); bed.buffer = buf; bed.loop = true; low.type = "lowpass"; low.frequency.value = 95; g.gain.value = .10; slow.frequency.value = .16; deep.gain.value = .06; slow.connect(deep).connect(g.gain); bed.connect(low).connect(g).connect(out); bed.start(); slow.start(); this.bed = [ax, g, bed, slow, deep];
    this.play = (k) => {
      if (k === "up") { hiss(rough, "bandpass", 260, 1150, 2.2, .9, .55, .12); hiss(buf, "bandpass", 180, 520, 5, .10, .5, .2); thud(64, 92, .28, .45); }
      if (k === "back") { hiss(buf, "bandpass", 620, 160, 3, .09, .28); thud(88, 46, .34, .30); }
      if (k === "knock") { thud(74, 41, .42, .22); hiss(buf, "lowpass", 340, 90, 1, .10, .12, .004); }
      if (k === "tear") { hiss(rough, "highpass", 700, 2600, .7, 1., .62, .015); hiss(buf, "bandpass", 1300, 3600, .8, .26, .42, .03); hiss(buf, "lowpass", 420, 110, 1, .30, .5, .02, .18); thud(96, 36, .6, .6, .1); }
    };
  },
  leave(S) { if (this.bed) { const [ax, g, , , deep] = this.bed; deep.gain.setTargetAtTime(0, ax.currentTime, .3); g.gain.setTargetAtTime(0, ax.currentTime, .5); } this.out = .001; this.chosen = -1; this.look = -1; return new Promise((r) => setTimeout(r, 2100)); },
  free(S) { if (this.bed) { this.bed[2].stop(); this.bed[3].stop(); this.bed = this.play = null; } for (const p of ["pO", "pC", "pF", "pH", "pG", "pS"]) this[p] && S.gl.deleteProgram(this[p].p); for (const x of ["A", "O", "F1", "F2", "H", "G", "I"]) this[x]?.free(); this.noise && S.gl.deleteTexture(this.noise.t); },   // also when it was only half made
  test() { return { act: "crowd", works: N, up: this.chosen >= 0 ? WORKS[this.chosen][0] : "", torn: !!this.rip }; },
};
export default act;
