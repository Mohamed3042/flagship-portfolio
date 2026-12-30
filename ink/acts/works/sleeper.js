// Act 7, the film Don't wake him. Something heavy lies under the wet black and breathes. Behind it a door stands ajar. Do nothing: only for somebody who holds still for three seconds the door opens, and behind it is the film.
// Every movement makes it hold its breath and listen, a hard one makes it turn its head. Never more than that is seen of it.
import { ROOM } from "../stage.js";
import { SEA, seaHand } from "./rest.js";
import { mix, clamp, smooth, page, filmUrl, free, ears } from "./tools-c.js";

const X = 3.4, Z0 = 1, ZL = 6, WALL = 7, COLS = 200, ROWS = 150, QUIET = 3;   // the cloth's field: x from -X to X, z from Z0 for ZL; how far the wall with the door stands; the net

// the sheet's crumple, once: many sharp folds across each other, like thin wet foil. Slope in rg
const CRUMPLE = `in vec2 uv; out vec4 o; float tri(float x){ return abs(fract(x) - .5); }
float fold(vec2 p){ float h = 0., f = 1.1, a = 1.; vec2 w = vec2(noise(p*1.3 + 5.), noise(p*1.3 + 31.)) - .5; p += w*.55; for(int i = 0; i < 9; i++){ float t = float(i)*2.4 + hash12(vec2(float(i), 3.))*1.4; vec2 d = vec2(cos(t), sin(t)); float m = noise(p*f*.55 + float(i)*7.3); h += tri(dot(p, d)*f + noise(p*f*.6 + float(i)*3.1)*1.6)*a/f*smoothstep(.25, .75, m); f *= 1.42; a *= .94; } return h; }
void main(){ vec2 p = vec2((uv.x - .5)*${(2*X).toFixed(2)}, uv.y*${ZL}.), e = vec2(.004, 0.); o = vec4((vec2(fold(p + e.xy), fold(p + e.yx)) - vec2(fold(p - e.xy), fold(p - e.yx)))/.008, 0., 1.); }`;
// the cloth over the body, every frame small: height
const CLOTH = `in vec2 uv; out vec4 o; uniform vec4 lump[6]; uniform vec4 shape[6]; uniform float up, taut;   // lump: x, z, radius, height. shape: how long, its direction (cos, sin), seed
void main(){ vec2 p = vec2((uv.x - .5)*${(2*X).toFixed(2)}, uv.y*${ZL}. + ${Z0}.); float s = 0., f = 0., w = 0.; p += (vec2(noise(p*1.1 + 2.), noise(p*1.1 + 17.)) - .5)*.07;
  for(int i = 0; i < 6; i++){ vec4 L = lump[i], S = shape[i]; vec2 d = p - L.xy; d = vec2(dot(d, S.yz)/S.x, dot(d, vec2(-S.z, S.y))); float x = length(d)/L.z, h = L.w*pow(1. + x*x, -1.45); vec2 a = d/max(length(d), .001); float g = h*h*h; s += g; w += g;
    float n = noise(a*2.9 + S.w*9.1 + x*.16), r = 1. - abs(2.*n - 1.), n2 = noise(a*6.4 + S.w*3.7 + x*.30), r2 = 1. - abs(2.*n2 - 1.); r *= r; r *= r; r2 *= r2; r2 *= r2; f += g*(r*r*.21 + r2*.075)*L.z*x*x/(1. + x*x*x*.36)*(1. - taut*.3); }
  float h = pow(s, 1./3.) + f/max(w, 1e-5)*smoothstep(0., .05, pow(s, 1./3.)); vec2 b = smoothstep(vec2(0.), vec2(.07), uv)*smoothstep(vec2(0.), vec2(.07), 1. - uv); o = vec4(h*up*b.x*b.y, 0., 0., 1.); }`;
const CAM = `uniform vec4 cam; uniform sampler2D cloth; const float XX = ${X.toFixed(1)}, Z0 = ${Z0.toFixed(1)}, ZL = ${ZL.toFixed(1)}, WALL = ${WALL.toFixed(1)};   // cam: height, pitch, lens
float lift(vec2 p){ return textureLod(cloth, vec2(p.x/(2.*XX) + .5, (p.y - Z0)/ZL), 0.).r; }
vec2 seen(vec3 p){ return vec2(p.x/p.z*cam.z, ((p.y - cam.x)/p.z*cam.z + cam.y)/.95); }
float row(float k){ float a = cam.x*cam.z/(.475 + cam.y)*.62; return a*pow((WALL - .02)/a, k); }`;
// the highest edge of the cloth in every column of the picture: there it is cut softly against the light
const SKY = CAM + `in vec2 uv; out vec4 o; uniform float aspect; void main(){ float m = -9., q = (uv.x - .5)*aspect; for(int i = 0; i < ${ROWS}; i++){ float z = row(float(i)/${ROWS - 1}.); m = max(m, seen(vec3(0., lift(vec2(q*z/cam.z, z)), z)).y); } o = vec4(m, 0., 0., 1.); }`;
// the wall behind it: nothing but the door. What stands open is the film
const DOOR = `uniform sampler2D film; uniform vec4 door; uniform vec3 gap; uniform float night;   // door: x, y of the left lower corner, width, height. gap: how wide it is open, how much of it is the film, how bright the slit is
vec3 light(vec2 h, float soft, float lod){ vec2 u = (h - door.xy)/door.zw; float w = gap.x, sx = soft/door.z, sy = soft/door.w; float a = smoothstep(-sx, sx, u.x)*smoothstep(-sx, sx, w - u.x)*min(1., (w + sx*.3)/(sx*1.3 + .0001))*smoothstep(-sy, sy, u.y)*smoothstep(-sy, sy, 1. - u.y); vec3 line = vec3(.80, .90, 1.)*gap.z*1.5*smoothstep(sx + .003, sx*.3, abs(u.x + .010))*min(1., .003/(sx + .0005))*smoothstep(-sy, sy, u.y)*smoothstep(-sy, sy, 1. - u.y); if(a <= 0.) return line; return line + a*mix(vec3(.80, .90, 1.)*gap.z*(.30 + .70*smoothstep(-.1, .55, u.y)*smoothstep(1.35, .75, u.y)), textureLod(film, vec2(clamp(u.x, .01, .99), clamp(u.y, .01, .99)), lod).rgb*1.35, gap.y); }`;
const BACK = ROOM + SEA + CAM + DOOR + `in vec2 uv; out vec4 o; void main(){ vec2 q = (uv - .5)*vec2(aspect, 1.); vec3 c = night < 1. ? (cam.w > .5 ? sea(uv) : vec3(0.))*(1. - night) : vec3(0.); vec2 h = vec2(q.x, (q.y*.95 - cam.y))/cam.z*WALL + vec2(0., cam.x); vec3 l = light(h, .008, 0.);
  // the air in front of the gap takes a little of the light
  float x = max(max(door.x - h.x, h.x - door.x - door.z*gap.x), 0.), y = max(max(door.y - h.y, h.y - door.y - door.w), 0.); l += light(clamp(h, door.xy + .02, door.xy + vec2(max(door.z*gap.x, .04), door.w) - .02), .02, 5.)*.030*exp(-length(vec2(x, y))*2.2); 
  // the leaf of the door and its frame, only where the light grazes them
  float leaf = h.x - door.x - door.z*gap.x, frame = door.x - .06 - h.x, inY = smoothstep(-.02, .02, h.y - door.y)*smoothstep(.02, -.02, h.y - door.y - door.w), grain = .7 + .6*noise(vec2(h.x*46., h.y*1.7)); float lit = min(1., gap.x*9.)*gap.z*inY*grain; l += vec3(.80, .90, 1.)*lit*(step(0., leaf)*exp(-leaf*5.5)*.050 + step(0., frame)*(smoothstep(.13, .0, frame)*.060 + exp(-frame*3.)*.012)); o = vec4(c + l*night, 1.); }`;
const NET = CAM + `uniform float aspect; out vec3 at; void main(){ int c = gl_VertexID%${COLS*2 + 2}, r = gl_InstanceID; float z = row(1. - (float(r) + float(c & 1))/${ROWS - 1}.), x = (float(c >> 1)/${COLS}. - .5)*1.02*aspect*z/cam.z; at = vec3(x, lift(vec2(x, z)), z); vec2 q = seen(at); gl_Position = vec4(q.x/aspect*2., q.y*2., 0., 1.); }`;
const SKIN = ROOM + SEA + CAM + DOOR + `in vec3 at; out vec4 o; uniform sampler2D crumple, sky; uniform vec2 res, pull; uniform float up;
void main(){ vec2 p = at.xz, q = seen(at); vec3 v = normalize(vec3(0., cam.x, 0.) - at); float t = length(at.xz), e = .013, h = at.y; vec2 g = vec2(lift(p + vec2(e, 0.)) - lift(p - vec2(e, 0.)), lift(p + vec2(0., e)) - lift(p - vec2(0., e)))/(2.*e);
  float over = up*smoothstep(.004, .10, h), k = up*(.12 + .88*over); vec2 c = texture(crumple, vec2((p.x + pull.x*h)/(2.*XX) + .5, (p.y - Z0 + pull.y*h)/ZL)).rg; vec3 s = seaN(p, t); vec2 w = mix(-s.xz/s.y, vec2(0.), up*.93); vec3 n = normalize(vec3(-(w + g*mix(.30, 1., night) + c*(.05*k + .42*over)*mix(.22, 1., night)), 1.).xzy); float nv = max(dot(n, v), 0.02); vec3 r = reflect(-v, n), col = vec3(0.);
  if(night < 1.) col = wet(n, v, .015 + t*.010)*exp(-t*.045)*(1. - night);
  if(night > 0.){ float f = fresnel(nv, .05); vec3 l = vec3(0.);
    if(r.z > .02){ float d = (WALL - at.z)/r.z; vec2 b = at.xy + r.xy*d; l = light(b, .05 + .07*d*(.35 + .65*over), 2.5)*f*13. + light(b, .05 + d*(.20 + .25*over), 5.)*f*34.*over; if(dot(l, l) > 1e-6){ float s = 1.; for(int i = 1; i < 8; i++){ float y = float(i)*.13; vec3 m = at + r*y*(1. + y); s = min(s, 1. - smoothstep(.0, .05, lift(m.xz) - m.y)); } l *= s; } }
    // what little the cloth itself takes of the light: only its shape at the edge of seeing
    vec3 m = vec3(door.x + door.z*gap.x*.5, door.y + door.w*.5, WALL) - at; float dd = dot(m, m); m /= sqrt(dd); vec3 all = light(vec2(door.x + door.z*gap.x*.5, door.y + door.w*.5), .02, 6.); l += all*(.25 + gap.x*3.)*pow(max(0., dot(n, m)*.5 + .26), 3.)*.34*over;
    col += l*night; }
  float edge = texture(sky, vec2(q.x/aspect + .5, .5)).r; o = vec4(col, mix(1., clamp((edge - q.y)*res.y + .15, 0., 1.), up)); }`;

// the body, lying: hip, shoulder, head, arm, knees, feet: x, z, radius, height | length, direction, seed
const BODY = [[-.62, .06, .60, .60, 1.25, .1, 1], [.60, .00, .58, .70, 1.1, -.25, 2], [1.42, -.04, .32, .42, 1, 0, 3], [.30, -.55, .30, .27, 1.7, -.35, 4], [-1.42, -.30, .42, .42, 1.2, .5, 5], [-2.05, .22, .34, .22, 1.5, .2, 6]];
// lying on its other side, after it has turned
const TURNED = [[-.50, .18, .62, .66, 1.2, -.15, 1], [.72, -.16, .60, .60, 1.2, .2, 2], [1.46, -.34, .32, .40, 1, 0, 3], [.95, -.62, .26, .20, 1.8, .5, 4], [-1.30, .30, .44, .34, 1.4, -.4, 5], [-1.95, -.10, .34, .24, 1.4, -.2, 6]];
// the line once the film runs, the same words as in the other film acts. The film has English words burned in: the Arabic page shows only the seconds without any, until somebody wants to hear it
const SAY = { en: { open: "Tap the picture for its sound.", loud: null }, ar: { open: "المس الصورة لتسمع صوتها.", loud: null } };   // loud: back to what the film is
const SILENT = [[44.1, 60.2], [18, 25.8]], LATE = 5;   // LATE: so many seconds longer the door waits for a film that is still loading

export default {
  id: "sleeper", get href() { return page("/films/?film=dont-wake-him"); },
  work: "dont-wake-him", gesture: { en: "hold still", ar: "لا تتحرّك" },
  words: { en: ["Don't wake him", "A film. He sleeps. The flat does not."], ar: ["ماتصحّوهوش", "فيلم. هو نائم، والشقة صاحية."] },
  steps: { en: ["Hold still for three seconds."], ar: ["اثبت مكانك ثلاث ثوانٍ."] },
  open: { en: "Watch the film · 1:20", ar: "شاهد الفيلم · 1:20" },
  knobs: { breath: { en: "Seconds of one breath", ar: "كم ثانية يطول النَفَس", min: 3.2, max: 8, step: .2, is: 4.8 }, deep: { en: "How deep it breathes", ar: "عمق النَفَس", min: .4, max: 1.8, step: .1, is: 1 } },
  demo: [[1.2, .30, .40, "move"], [2.4, .62, .48, "move"], [12, .62, .48, "move"]], still: 9.5,
  async load(S) {
    const r = this.R = {}, rest = () => new Promise((k) => setTimeout(k)); this.move = seaHand();
    r.clothP = S.program(ROOM + CLOTH, undefined, "cloth"); r.skyP = S.program(SKY, undefined, "sky"); await rest(); r.back = S.program(BACK, undefined, "back"); await rest(); r.skin = S.program(SKIN, NET, "skin"); await rest();
    const p = S.program(ROOM + CRUMPLE, undefined, "crumple"); r.crumple = S.target(1600, 1400, { fmt: "rg16f", mips: true }); S.pass(p, r.crumple); S.mips(r.crumple); S.gl.deleteProgram(p.p);
    r.cloth = S.target(640, 512, { fmt: "r16f" }); r.film = S.film(filmUrl("dont-wake-him")); this.fresh = true; this.seen = false; const v = r.film.el, next = () => { this.fresh = true; if (this.R && this.R.film) v.requestVideoFrameCallback(next); }; if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(next); else this.always = true;
    this.size(S); this.reset();
  },
  size(S) { const r = this.R; r.sky && r.sky.free(); r.sky = S.target(S.w, 1, { fmt: "r16f" }); },
  reset() { Object.assign(this, { t: 0, breath: 0, air: 0, ear: 0, head: 0, side: 0, taut: 0, stir: 0, hard: 0, quiet: 0, open: 0, got: false, end: 0, loud: false, told: false, warm: false, jumps: 0, from: null, last: null }); },
  enter() { this.reset(); },
  // everything that moves disturbs it. A finger that only trembles does not
  disturb(k) { if (this.end) return; this.quiet = 0; this.ear = Math.max(this.ear, Math.min(1, k)); if (k > 1) this.hard = 1.3; },
  hand(S, e) {
    const a = S.w/S.h, tap = e.type === "up" && this.from && S.time - this.from[2] < .4 && this.way < .02; if (e.type === "move" || e.type === "wheel") { const d = e.type === "wheel" ? .10 : Math.hypot((e.dx || 0)*a, e.dy || 0); this.way = (this.way || 0) + d; this.stir += d; if (this.stir > .010) this.disturb(.55 + this.stir*1.6 + (e.v || 0)*.10); if (e.x !== undefined) this.side = clamp((e.x - .5)*2, -1, 1); return e.type === "wheel" ? false : undefined; }
    if (e.type === "down") { this.from = [e.x, e.y, S.time]; this.way = 0; if (this.open < .6) this.disturb(e.key ? .9 : 1.1); return true; }
    if (e.type === "up") { this.from = null; if ((tap || e.key) && this.told && !this.end) { if (!this.loud) { this.loud = true; this.R.film.loud(true); S.say && S.say((SAY[S.lang] || SAY.en).loud); } else if (S.go) S.go(this.href); } return true; }
    if (e.type === "key") { this.disturb(1.1); return false; }
  },
  frame(S, time, dt) {
    const r = this.R, a = S.w/S.h, tall = S.tall; dt = Math.min(dt, .05); this.t += dt; this.stir *= Math.exp(-dt*2.2); this.quiet += dt;
    if (this.end) this.end = Math.min(1, this.end + dt/2.1); const s = this.end*2.1, up = smooth(.5, 3.1, this.t)*(1 - smooth(.95, 1.78, s)), night = smooth(.6, 2.6, this.t)*(1 - smooth(1.25, 2.0, s)), roll = smooth(.05, 1.15, s), turning = this.end ? smooth(0, .30, s)*(1 - smooth(1.05, 1.70, s)) : 0;
    // breath: in, out, a pause. Whoever moves: it stops where it is, and listens
    const still = this.quiet > .9; if (still) this.ear = Math.max(0, this.ear - dt/1.1); this.hard = still ? Math.max(0, this.hard - dt/1.6) : this.hard; const hold = smooth(.05, .5, this.ear); this.breath += dt*(1 - hold)/((S.knob ? S.knob(this, "breath") : 4.8)*(this.got ? 5.6/4.8 : 1)); const b = this.breath % 1, air = b < .36 ? smooth(0, .36, b) : 1 - smooth(.36, .84, b), deep = (S.knob ? S.knob(this, "deep") : 1); this.air += ((hold > .5 ? Math.max(this.air, .35) : air) - this.air)*Math.min(1, dt*(hold > .5 ? 2 : 9)); const was = this.taut; this.taut += (this.ear - this.taut)*Math.min(1, dt*(this.ear > this.taut ? 12 : 1.6));
    this.head += ((this.hard > .3 ? 1 : 0) - this.head)*Math.min(1, dt*(this.hard > .3 ? 2.6 : .8)); this.listen(dt, was); this.turnTo = (this.turnTo || 0) + (this.side - (this.turnTo || 0))*Math.min(1, dt*(this.head > .1 ? 2 : .2));
    // the door: a hair wide; open for the quiet; nearly shut at once when somebody stirs
    const v0 = r.film.el, shows = v0.readyState > 1 && !v0.seeking, inside = SILENT.some(([a, b]) => v0.currentTime >= a - .02 && v0.currentTime < b), words = S.lang === "ar" && !this.loud && !inside && this.jumps < 3; if (shows && inside) this.jumps = 0; if (words && shows) { this.jumps++; v0.currentTime = SILENT[v0.currentTime > 44 ? 1 : 0][0]; }   // three jumps that lead nowhere: this server cannot jump, the film runs as it is
    if (!this.got && !S.calm && !this.end) { if (!this.warm && this.t > .4) { this.warm = true; r.film.play(); } else if (shows && !v0.paused) r.film.stop(); }   // a phone loads a film only when it is asked to play
    const ready = this.t > 2.8; if (!ready) this.quiet = Math.min(this.quiet, .95); if (ready && this.quiet > QUIET && !this.end && !this.got && (shows && !words || S.calm || this.quiet > QUIET + LATE)) { this.got = true; if (!S.calm) r.film.play(); } const goal = this.end ? 0 : this.got && this.quiet > .8 ? 1 : this.got ? (this.hard > .3 ? .05 : .5) : .022 + .010*clamp(this.quiet/QUIET) - .013*hold; this.open += (goal - this.open)*Math.min(1, dt*(goal < this.open ? 5 : this.got ? 1.15 : 3)); if (this.end) this.open = Math.max(this.open*Math.exp(-dt*5), .105*turning);   // the door stays a hand wide until the back has turned: it is the only light in the room
    if (this.got && !this.told && this.open > .3 && (this.seen || S.calm || this.quiet > QUIET + LATE*2)) { this.told = true; S.say && S.say((SAY[S.lang] || SAY.en).open); S.step?.(1); }
    if (this.got && (this.fresh || this.always)) { this.fresh = false; if (r.film.update()) { this.seen = true; const g = S.gl; g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); } }
    const act = smooth(.7, 3.2, this.t)*(1 - smooth(.9, 2.05, s)), cam = [mix(.85, .82, act), mix(.30, tall ? .03 : .055, act), mix(1.15, tall ? 1.45 : 1.38, act), act > .001 ? 0 : 1];
    const k = tall ? .80 : 1, ang = tall ? -.62 : -.05, mid = tall ? [-.12, 3.35] : [.06, 3.55], c = Math.cos(ang), n = Math.sin(ang), lump = [], shape = [];
    BODY.forEach((A, i) => { const B = TURNED[i], late = smooth(i*.05, .75 + i*.05, roll), v = A.map((x, j) => mix(x, B[j], late)); let [x, z, R, h, l, d, seed] = v; const lift = Math.sin(late*Math.PI); h *= 1 + lift*(i < 2 ? .28 : .05); z -= lift*.22; if (i === 1) { h += .090*this.air*deep; R += .030*this.air*deep; z -= .02*this.air*deep; } if (i === 0) h += .018*this.air; if (i === 3) h += .030*this.air; if (i === 2) { h += .115*this.head; x += this.head*(.05*this.turnTo - .06); z -= .20*this.head; R += .015*this.head; } lump.push(mid[0] + (x*c - z*n)*k, mid[1] + (x*n + z*c)*k, R*k, h*k); const q = d + ang + (i === 2 ? this.head*this.turnTo*.7 : 0); shape.push(l, Math.cos(q), Math.sin(q), seed + late*.18); });
    const wide = tall ? Math.min(a*.895, .6) : .84, high = wide*9/16, q0 = tall ? .045 : -.028, wx = -wide/2, W = WALL/cam[2], door = [wx*W, cam[0] + (q0*.95 - cam[1])*W, wide*W, high*.95*W], film = this.got ? smooth(.03, .22, this.open) : 0, gap = [this.open, film*(1 - turning), 1.5*(1 + .85*turning)*(1 - .5*hold)*(.93 + .07*Math.sin(time*7.3)*Math.sin(time*2.9))], gl = S.gl;
    const v = { cam, cloth: r.cloth, door, gap, night, up, film: r.film, crumple: r.crumple, sky: r.sky, hand: this.move(S, this.t > .4 && !(s > 1.6)), pull: [.10*this.air + this.turnTo*this.head*.12, -.05*this.air + roll*.5] };
    S.pass(r.clothP, r.cloth, { lump, shape, up, taut: this.taut }); S.pass(r.skyP, r.sky, v); S.pass(r.back, null, v);
    if (up > .0005 || act > .0005) { S.set(r.skin, v); S.onto(null); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, COLS*2 + 2, ROWS - 1); gl.disable(gl.BLEND); }
  },
  // sound: its breath, in and out, and the room under it. When it listens there is nothing
  sound(ctx, out) { const E = this.ears = ears(ctx, out); E.lung = E.line("bandpass", 300, .8); E.chest = E.line("lowpass", 110, .7); E.sheet = E.line("bandpass", 4200, .5); this.heard = this.air; },
  listen(dt, was) { const E = this.ears; if (!E) return; const flow = (this.air - this.heard)/Math.max(dt, .004); this.heard = this.air; const off = this.end ? 1 - smooth(0, .6, this.end) : smooth(.6, 2.4, this.t), low = this.loud ? .15 : 1, v = Math.min(1, Math.abs(flow)*1.3)*(1 - smooth(.05, .5, this.ear)); E.to(E.lung, v*(flow > 0 ? .085 : .12)*off*low, .06); E.lung.k.frequency.setTargetAtTime(flow > 0 ? 420 : 250, E.ctx.currentTime, .1); E.to(E.chest, v*.10*off*low, .08); E.to(E.sheet, Math.min(1, Math.max(0, this.taut - was)/Math.max(dt, .004)*.35 + (this.end ? Math.sin(Math.PI*clamp(this.end*1.7))*.5 : 0))*.05*low, .03); },
  leave() { if (!this.end) this.end = .001; if (this.loud) { this.loud = false; this.R.film.loud(false); } return new Promise((r) => { const go = () => { if (this.end >= 1) r(); else setTimeout(go, 16); }; go(); }); },
  free(S) { this.ears && this.ears.hush(); this.ears = null; this.R.film && this.R.film.stop(); free(S, this.R); },
  test() { return { quiet: +this.quiet.toFixed(2), ear: +this.ear.toFixed(2), head: +this.head.toFixed(2), open: +this.open.toFixed(3), got: this.got, loud: this.loud, air: +this.air.toFixed(2), progress: this.got ? 1 : Math.min(1, this.quiet/QUIET) }; },
};
