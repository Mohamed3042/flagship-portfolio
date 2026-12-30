// Act 10, the end. You come up over the black and look straight down on it, and it is the page: the letters of the CV stand up under the ink like under black lacquer. Then the white breaks through, under your finger or by itself, and runs over the whole page. After 2.4 seconds the last picture is the CV itself, every word in its place, and the shell only takes the canvas away.
import { ROOM } from "../stage.js";
import { SEA, seaHand } from "./rest.js";
import { mix, clamp, smooth, free, ears } from "./tools-c.js";
import { tidy } from "../../list.js";

const HIGH = 3.2, LENS = 2, SIZE = HIGH/LENS, WHOLE = 2.4;   // the eye above the page at the end, its lens in window heights (the same as the first picture of the return), sea units for one window height

const BLUR = `in vec2 uv; out vec4 o; uniform sampler2D a; uniform vec2 step1, step2; void main(){ float s = 0., g = 0., n = 0.; for(int i = -8; i <= 8; i++){ float f = float(i)/8., w = exp(-f*f*3.); s += texture(a, uv + step1*f).r*w; g += texture(a, uv + step2*f).g*w; n += w; } o = vec4(s/n, g/n, 0., 1.); }`;
const PAGE = ROOM + SEA + `in vec2 uv; out vec4 o; uniform sampler2D text, paper; uniform vec4 press, ring; uniform vec2 lampAt; uniform float down, mid, lit, relief, pulled, px, whole;   // press: x, y (picture), depth, width. ring: x, y, how far the white has come, strength of the wave before it
vec3 unfilm(vec3 s){ vec3 y = pow(s, vec3(2.2)), a = 2.51 - 2.43*y, b = .03 - .59*y; return (sqrt(b*b + .56*a*y) - b)/(2.*a)/.82; }   // the value that leaves the stage as exactly this colour (its film curve backwards), so paper and letters are those of the page
void main(){ vec2 q = (uv - .5)*vec2(aspect, 1.); vec3 d = mix(vec3(q.x, q.y*.95 - PITCH, FOCAL), vec3(q.x, -${LENS.toFixed(1)}, q.y), down); if(d.y > -.004){ o = vec4(0., 0., 0., 1.); return; } vec3 eye = vec3(0., mix(EYE, ${HIGH.toFixed(1)}, down), mix(0., mid, down)); d = normalize(d); float t = -eye.y/d.y; vec2 p = eye.xz + d.xz*t, w = (p - vec2(0., mid))/${SIZE.toFixed(2)}; vec2 tu = w/vec2(aspect, 1.) + .5;
  vec3 n = seaN(p, t); vec2 g = -n.xz/n.y*mix(1., .16, down); float e = 1.1*px/float(textureSize(text, 0).y), inside = step(abs(w.x), aspect*.5)*step(abs(w.y), .5);
  // the letters under the ink: a shape in the black, and one soft edge on the side of the lamp
  vec2 ex = vec2(e/aspect, 0.), ey = vec2(0., e); vec2 lx = texture(text, tu + ex).rg - texture(text, tu - ex).rg, ly = texture(text, tu + ey).rg - texture(text, tu - ey).rg, to = lampAt - w; to /= max(length(to), .15); float rim = smoothstep(.16, 1.05, -dot(vec2(lx.x, ly.x)*.75 + vec2(lx.y, ly.y)*2.4, to))*relief*inside, body = texture(text, tu).r*relief*inside; g += vec2(dot(lx, vec2(.0005, .0014)), dot(ly, vec2(.0005, .0014)))/(2.*e)*relief*inside;
  // the hand: a deep dent, and the skin pulled into small pleats towards it
  vec2 c = w - press.xy; float r = length(c), k = press.w; vec2 u = c/max(r, .001); float x = r/k, dent = exp(-x*x); g += u*press.z*2.*x*dent; float ang = atan(c.y, c.x), pl = noise(vec2(cos(ang), sin(ang))*5.5 + 3.); g += vec2(-u.y, u.x)*pulled*(pl - .5)*1.1*x*exp(-x*.62)*smoothstep(.5, 1.4, x); g -= u*pulled*.16*exp(-abs(x - 1.9)*1.1);
  // the wave that runs before the white and takes the ink with it
  float sheen = 0.; if(ring.w > 0.){ vec2 b = w - ring.xy; float s = length(b), f = ring.z + .030 + ring.z*.05, y = (s - f)/(.030 + ring.z*.04); float crest = exp(-y*y)*ring.w; g += b/max(s, .001)*crest*y*-1.5; g += b/max(s, .001)*sin((s - f)*70.)*exp(-max(0., s - f)*9.)*step(f, s)*.10*ring.w; sheen = crest; }
  n = normalize(vec3(-g.x, 1., -g.y)); vec3 col = wet(n, -d, .015 + t*.010)*exp(-t*.045)*(1. - down)*(1. - down);
  vec3 m = reflect(d, n); vec2 hit = (p - vec2(0., mid)) + m.xz/max(m.y, .15)*3.5, L = lampAt*${(SIZE + 1.75).toFixed(2)}; vec2 h = (hit - L)*(aspect < 1. ? 1.55 : 1.); float far = length(w - lampAt);
  float box = smoothstep(1.35, .20, abs(h.x*.8 + h.y*.6))*smoothstep(1.0, .15, abs(h.y*.8 - h.x*.6)); box *= box*.5 + .5; float f = fresnel(max(dot(n, -d), 0.), .05); col += vec3(1., .985, .96)*(box*13. + exp(-dot(h, h)*.55)*2.2 + exp(-dot(hit + L*.7, hit + L*.7)*.7)*.5)*f*lit*(1. - .80*body); float near = far/min(1., .40 + .35*aspect); col += vec3(1., .985, .96)*rim*(.13 + .74*exp(-near*near*1.1))*lit;
  // where the finger lies the ink gives way, and there is the page: its own white, its own letters, sharp
  float wide = ring.w > 0. ? ring.z : k*1.12*smoothstep(.34, .92, press.z), edge = ring.w > 0. ? length(w - ring.xy) : r; vec2 dir = normalize((ring.w > 0. ? w - ring.xy : c) + 1e-5); edge *= 1.03 - .06*noise(dir*5.5 + 3.) - .035*(noise(w*7.) - .5)*smoothstep(.1, .5, wide); float open = max(smoothstep(wide, wide - .0035, edge)*step(.004, wide)*inside, whole); vec2 v = uv - .5; vec3 page = unfilm(mix(vec3(.965, .965, .957), vec3(.043), texture(paper, tu).r)*mix(.55, 1., max(whole, smoothstep(wide, wide - min(.05, wide*.16) - .004, edge))))/(1. - .5*dot(v, v)); col = mix(col, page, open);
  o = vec4(col, 1.); }`;

// what is written on the page, as it stands in the window: the page itself, read without its scripts, scrolled to where the reader was
async function written(S) {
  const W = innerWidth, H = innerHeight, k = S.w/W, c = document.createElement("canvas"); c.width = S.w; c.height = S.h; const x = c.getContext("2d"); x.fillStyle = "#000"; x.fillRect(0, 0, c.width, c.height); const frame = document.createElement("iframe");
  try {
    const at = new URL((window.CV_AT || "../ink/") + (S.lang === "ar" ? "ar.html" : "index.html"), location.href).href, got = await fetch(at); if (!got.ok) throw new Error(got.status + " " + at);
    frame.sandbox = "allow-same-origin"; frame.setAttribute("aria-hidden", "true"); frame.tabIndex = -1; frame.style.cssText = `position:fixed;left:0;top:0;width:${W}px;height:${H}px;border:0;opacity:0;pointer-events:none;z-index:-1`;
    frame.srcdoc = (await got.text()).replace(/<script[\s\S]*?<\/script>/g, "").replace(/ on\w+="[^"]*"/g, "").replace(/<link rel="(?:module)?preload"[^>]*(?:as="fetch"|\.js")[^>]*>/g, "").replace(/<!--works-->[\s\S]*?<!--\/works-->/, '<div style="height:100vh"></div>').replace(/<head>/, `<head><base href="${at}">`); const there = new Promise((r) => frame.onload = r); document.body.append(frame); await Promise.race([there, new Promise((r) => setTimeout(r, 2500))]);
    const doc = frame.contentDocument, view = doc.defaultView, root = doc.querySelector("#page") || doc.body; tidy(doc); view.scrollTo(0, scrollY); await Promise.race([doc.fonts.ready, new Promise((r) => setTimeout(r, 1500))]);
    const own = doc.createElement("canvas"), y = own.getContext("2d"), walk = doc.createTreeWalker(root, 4), at1 = doc.createRange(); own.width = c.width; own.height = c.height; y.fontKerning = "normal"; let n;
    while ((n = walk.nextNode())) { const s = view.getComputedStyle(n.parentElement), rtl = s.direction === "rtl", em = parseFloat(s.fontSize)*k; if (s.visibility === "hidden" || !n.data.trim()) continue; y.fillStyle = `rgb(255 ${Math.round(255*clamp(em/k/64, .12, 1))} 0)`; y.font = `${s.fontStyle} ${s.fontWeight} ${em}px ${s.fontFamily}`; y.direction = s.direction; y.textAlign = rtl ? "right" : "left"; if ("letterSpacing" in y) y.letterSpacing = s.letterSpacing === "normal" ? "0px" : parseFloat(s.letterSpacing)*k + "px"; const M = y.measureText("x"), up = M.fontBoundingBoxAscent, low = M.fontBoundingBoxDescent;   // big letters stand higher under the ink than small ones
      const add = n.nextSibling ? "" : (view.getComputedStyle(n.parentElement, "::after").content.match(/^"(.*)"$/) || ["", ""])[1], all = [...n.data.matchAll(/\S+/g)];   // what the style sheet writes behind a word
      for (const w of all) { at1.setStart(n, w.index); at1.setEnd(n, w.index + w[0].length); const b = at1.getClientRects()[0]; if (!b || b.bottom < 0 || b.top > H || !b.width) continue; y.fillText(w[0] + (w === all[all.length - 1] ? add : ""), (rtl ? b.right : b.left)*k, (b.top + b.height/2)*k + (up - low)/2); } }
    y.fillStyle = "rgb(255 30 0)"; for (const a of root.querySelectorAll("a, .foot button")) for (const b of a.getClientRects()) y.fillRect(b.left*k, (b.bottom - 1)*k, b.width*k, k); for (const s of root.querySelectorAll("section")) { const b = s.getBoundingClientRect(); y.fillRect(b.left*k, b.top*k, b.width*k, k); }
    x.drawImage(own, 0, 0);
  } catch (e) { console.warn("home: the page could not be read,", e.message); }
  frame.remove(); return c;
}

export default {
  id: "home", href: "mailto:medo433447@gmail.com",
  closes: true, work: "", gesture: { en: "let go of the page", ar: "اترك الصفحة" },   // closes: it closes by itself and asks for nothing
  words: { en: ["medo433447@gmail.com", "That was my work. Write to me."], ar: ["medo433447@gmail.com", "كانت هذه أعمالي. اكتب لي."] },
  steps: { en: [], ar: [] }, open: null,
  knobs: { slow: { en: "Seconds until the page is back", ar: "كم ثانية حتى تعود الصفحة", min: 2, max: 5, step: .2, is: 2.4 }, dent: { en: "How deep the finger goes", ar: "عمق ضغطة الإصبع", min: .5, max: 1.2, step: .05, is: .95 } },
  demo: [[.5, .56, .46, "down"], [1.1, .57, .47, "up"], [2.4, .57, .47, "move"]], still: 1.1,
  async load(S) { const r = this.R = {}; this.move = seaHand(); this.glow ??= S.glow; r.blur = S.program(BLUR, undefined, "blur"); r.page = S.program(PAGE, undefined, "page"); this.reset(); await this.read(S); },
  async read(S) { const r = this.R, gl = S.gl, n = this.turn = (this.turn || 0) + 1; this.seen = scrollY + S.lang; const c = await written(S); if (this.R !== r || this.turn !== n) return; for (const k of ["text", "paper"]) r[k] && r[k].free(); const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8, gl.RG, gl.UNSIGNED_BYTE, c); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    r.paper = { t, free: () => gl.deleteTexture(t) }; const a = S.target(S.w, S.h, { fmt: "rg16f" }), b = r.text = S.target(S.w, S.h, { fmt: "rg16f" }), px = S.h/innerHeight; S.pass(r.blur, a, { a: r.paper, step1: [1.7*px/S.w, 0], step2: [9*px/S.w, 0] }); S.pass(r.blur, b, { a, step1: [0, 1.7*px/S.h], step2: [0, 9*px/S.h] }); a.free(); },
  size(S) { if (this.R && this.R.page) this.read(S); },
  reset() { Object.assign(this, { t: 0, at: null, to: null, deep: 0, vd: 0, held: false, run: 0, from: 0, long: 1, ring: null, end: 0, done: false, told: false, pull: 0 }); },
  enter(S) { this.reset(); this.glow ??= S.glow; S.foot = 0; if (this.seen !== scrollY + S.lang) this.read(S); },
  hand(S, e) { const a = S.w/S.h; if (e.type === "wheel" || e.type === "key") return false; if (e.x !== undefined && !(e.key && e.type !== "down")) this.to = [(e.x - .5)*a, .5 - e.y]; if (e.type === "down") { this.held = true; if (!e.key) this.at = [...this.to]; return true; } if (e.type === "up") { const was = this.held; this.held = false; if (was && this.t > .8) this.go(S); return was; } },
  // the white opens and runs over the whole page: from the finger, or by itself. Whole at second WHOLE, whatever the hand does
  go(S) { if (this.run) return; const a = S.w/S.h, k = S.tall ? .115 : .165, x = Math.min(1, Math.max(0, (this.deep - .34)/.58)), p = [...this.at]; this.run = .001; this.from = k*1.12*x*x*(3 - 2*x); this.long = Math.max(.75, (S.knob ? S.knob(this, "slow") : WHOLE) - this.t); this.ring = p; this.far = Math.hypot(a/2 + Math.abs(p[0]), .5 + Math.abs(p[1]))*1.10 + .05; if (this.ears) { this.ears.plip(170, 62, .34, .30); this.ears.plip(520, 330, .16, .05, .02); } },
  frame(S, time, dt) {
    const r = this.R, a = S.w/S.h, ar = S.lang === "ar" ? -1 : 1; this.t += dt; const own = S.tall ? [0, .08] : [ar*-.16*a, .08]; this.at ??= this.to ? [...this.to] : [...own]; this.to ??= own;
    const h = Math.min(dt, .04)/3; for (let i = 0; i < 3; i++) { this.vd += (((this.run ? 0 : this.held ? (S.knob ? S.knob(this, "dent") : 0.95) : .10) - this.deep)*90 - this.vd*15)*h; this.deep += this.vd*h; } this.pull += ((this.held && !this.run ? 1 : 0) - this.pull)*Math.min(1, dt*(this.held ? 5 : 16)); this.at = this.at.map((v, i) => v + (this.to[i] - v)*Math.min(1, dt*8));
    if (!this.run && (this.end || this.t > (this.held ? 1.40 : 1.05))) this.go(S); if (this.run) this.run = Math.min(1, this.run + dt/this.long);
    const u = this.run, far = u ? mix(this.from, this.far, Math.pow(u, 1.55)) : 0, whole = u >= 1 ? 1 : 0, down = smooth(.05, 1.15, this.t), lampAt = S.tall ? [ar*.25*a, .45] : [ar*.40*a, .44], dim = S.tall ? .30 : .20;
    S.glow += (mix(this.glow, .004, Math.max(smooth(.3, .8, this.deep), smooth(0, .12, u))) - S.glow)*Math.min(1, dt*40); S.foot = u ? dim*(1 - smooth(.30, .60, u)) + 1e-4 : 0;   // the open page must not shine over its own letters, and it has no dark foot
    S.pass(r.page, null, { text: r.text, paper: r.paper, hand: this.move(S, this.t > .1), press: [...this.at, this.deep*smooth(.4, .9, this.t), S.tall ? .115 : .165], ring: u ? [...this.ring, far, 1 - .35*u] : [0, 0, 0, 0], lampAt, down, mid: 3, lit: smooth(.25, 1.05, this.t), relief: smooth(.2, 1.05, this.t), px: S.h/innerHeight, pulled: this.pull*smooth(.5, 1, this.t), whole });
    if (u > .25 && !this.told) { this.told = true; S.quiet && S.quiet(true); }   // the words of the edge are white: they go before the white comes
    if (whole && !this.done) { this.done = true; if (!this.end) setTimeout(() => { if (!this.done || !this.R || this.end) return; S.quiet && S.quiet(false); S.home && S.home(true); }, 90); }   // this last picture IS the page: the shell only takes the canvas away
  },
  sound(ctx, out) { this.ears = ears(ctx, out); },
  leave() { if (!this.end) this.end = .001; return new Promise((r) => { const go = () => { if (this.done || !this.R) r(); else setTimeout(go, 16); }; go(); }); },   // ends in the whole white page
  free(S) { if (this.glow !== undefined) S.glow = this.glow; S.foot = 0; this.ears && this.ears.hush(); this.ears = null; free(S, this.R); },
  test() { return { t: +this.t.toFixed(2), deep: +this.deep.toFixed(2), run: +this.run.toFixed(2), done: this.done, progress: this.run || clamp(this.deep) }; },
};
