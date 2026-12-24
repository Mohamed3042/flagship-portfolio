// INK: the page and its ink. A `play` is a story with its own score and camera, and ONE number, `s` (its seconds). Forward: the ink eats the page. Backward: it returns into its letters, exactly. shell.js decides when.
import { words, rules, print, firstLetter, arrive } from "./maps.js";
import { matter } from "./matter.js";

const BLEED = 8;                                 // how far the sheet goes on beyond the window, in E: its edge is out of sight until the camera pulls back
const $ = (q) => document.querySelector(q), root = document.documentElement, page = $("#page"), nameEl = $("#name");
export let canvas = $("#matter");
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t, smooth = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };

// ---- LONG: the fall. The name grows fat and liquid, the letters drink the page, and before the last line is gone the look sinks to the water: the sea of the acts, to the pixel (acts/works/rest.js). Three seconds from the dark to the act
// The score. Every line: [second of story, value]. In between: a monotone curve, no overshoot
const LONG = {
  name:  [[.5, 0], [3.4, .15], [4.2, .24], [6.8, 1], [14, 1]],
  body:  [[3.2, 0], [4.4, .010], [6, .03], [8.5, .09], [10.6, .26], [12, .62], [13.2, 1.04], [13.8, 1.24]],   // the address drinks last
  reach: [[3.6, 0], [6, .01], [8.5, .13], [11.2, .15], [13, .06], [13.8, 0]],
  sunk:  [[3.6, .1], [8.5, .42], [10.6, .64], [12.2, 1.9], [13.2, 2.4]],   // the name goes under too
  lift:  [[0, 0]], dive: [[0, 0]],
  far:   [[11, 1], [12.9, .25], [13.8, .12]],
  bulb:  [[4, .3], [8.5, .5], [11.6, .9], [13.8, 1]],
  thick: [[3.6, .12], [8.5, .23], [12, .40], [13.8, .50]],
  calm:  [[12.9, 0], [13.9, 1]],      // its own waves are gone before an act takes the sea over
  deep:  [[9.8, 0], [11.2, .42], [12.4, .9], [13.1, 1]],      // the surface of the acts' sea
  room:  [[10.9, 0], [11.8, .55], [12.6, .7], [13.6, 1]],     // its light
  page:  [[11.4, 1], [12.9, 0]],              // the white page, mirrored in the black
  card:  [[10.3, 1], [11.9, 0]],              // the lamps of the first half
  lit:   [[.4, 0], [4, 1]],
  lens:  [[2, 0], [6.5, 1], [11.2, .7], [12.9, .2], [13.8, 0]],
};
// camera: s, where it looks (from: 0 name, 1 address; plus offset in E: along the line, down the page), zoom, tilt, turn, roll, focal length in window heights
const LONG_WIDE = [
  { s: .4,  at: null, zoom: 1,   tilt: 0,  yaw: 0,  roll: 0,   f: 2.0 },
  { s: 3.2, at: 0, ox: -.6, oy: .3,  zoom: 1.5, tilt: 14, yaw: 3,  roll: -2,  f: 2.0, first: .7 },
  { s: 6.2, at: 0, ox: -1.3, oy: .15, zoom: 2.7, tilt: 40, yaw: 12, roll: -5,  f: 1.9 },
  { s: 8.5, at: 0, ox: -.9, oy: .35, zoom: 2.75, tilt: 47, yaw: 20, roll: -8,  f: 1.8 },
  { s: 10.6, at: "text", ox: 0, oy: 0, zoom: 1.75, tilt: 50, yaw: 26, roll: -6, f: 1.65 },
  { s: 12.6, at: .45, ox: 0, oy: 1.0, zoom: 1.25, tilt: 55, yaw: 32, roll: -4, f: 1.5 },
];
// upright: the name runs up the picture into the distance, so it can be big without being cut
const LONG_TALL = [
  { s: .4,  at: null, zoom: 1,   tilt: 0,  yaw: 0,  roll: 0,   f: 1.9 },
  { s: 3.2, at: 0, ox: -.4, oy: .5, zoom: 1.4, tilt: 14, yaw: 10,  roll: -3,  f: 1.9, first: .6 },
  { s: 6.2, at: 0, ox: -1.8, oy: .3, zoom: 2.3, tilt: 38, yaw: 22, roll: -8,  f: 1.8 },
  { s: 8.5, at: 0, ox: -1.9, oy: .55, zoom: 2.7, tilt: 45, yaw: 26, roll: -10,  f: 1.7 },
  { s: 10.6, at: "text", ox: 0, oy: 0, zoom: 1.45, tilt: 46, yaw: 34, roll: -8, f: 1.6 },
  { s: 12.6, at: .3, ox: 0, oy: 1.6, zoom: 1.1, tilt: 50, yaw: 42, roll: -4, f: 1.5 },
];
// ---- SHORT: a word was pressed. It swells, bursts, swallows the page. No piece is left over
const SHORT = {
  name:  [[0, .1], [.30, .55], [.55, 1], [2.7, 1]],
  body:  [[.30, 0], [.62, .02], [1.0, .12], [1.5, .46], [2.05, 1.02], [2.7, 1.03]],
  reach: [[.35, 0], [.8, .12], [1.4, .13], [2, 0]],
  sunk:  [[.3, .1], [.9, .6], [1.5, 2.4]],
  lift:  [[0, 0]], dive: [[0, 0]],
  far:   [[1.1, 1], [2, .12]],
  bulb:  [[.3, .3], [1, .9]],
  thick: [[.2, .16], [.9, .42], [2, .9], [2.7, 1]],
  calm:  [[1.7, 0], [2.55, 1]],
  deep:  [[.8, 0], [1.4, .5], [2.0, 1]],
  room:  [[.9, 0], [1.4, .6], [2.1, 1]],
  page:  [[1.0, 1], [1.8, 0]],
  card:  [[.8, 1], [1.4, 0]],
  lit:   [[0, 0], [.45, 1]],
  lens:  [[.2, 0], [.8, .9], [1.6, .4], [2.4, 0]],
};
const SHORT_SHOTS = [
  { s: .2,  at: null, zoom: 1,   tilt: 0,  yaw: 0,  roll: 0,  f: 2.0 },   // it stands still until the real page is gone (PLAYS.short.fade), or every line is there twice
  { s: 1.0, at: 0, ox: 1.2, oy: .8, zoom: 2.3, tilt: 34, yaw: 12, roll: -5, f: 1.8 },
  { s: 1.7, at: 0, ox: 2.0, oy: 1.6, zoom: 1.7, tilt: 46, yaw: 22, roll: -4, f: 1.6 },
];
// ---- HOME: seen straight from above, the page exactly where it stands. Played backwards from pure black it is the way back from anywhere
const HOME = {
  name:  [[.25, 0], [1.0, 1]],
  body:  [[.45, 0], [.85, .05], [1.35, .34], [1.9, .84], [2.2, 1.24]],
  reach: [[.55, 0], [.9, .12], [1.8, .06], [2.2, 0]],
  sunk:  [[.5, .1], [1.1, .5], [1.8, 2.4]],
  lift:  [[0, 0]], dive: [[0, 0]], far: [[0, 1]], deep: [[0, 0]], room: [[0, 0]], page: [[0, 0]], lens: [[0, 0]],
  bulb:  [[.4, .3], [1.2, .9]],
  thick: [[.3, .14], [1.1, .28], [2.2, .5]],
  card:  [[1.5, 1], [2.1, 0]],
  lit:   [[.2, 0], [.7, 1]],
};
export const PLAYS = {
  long:  { score: LONG, wide: LONG_WIDE, tall: LONG_TALL, fall: [10.9, 13.9], end: 14, dark: 11.1, fade: .4, soft: [6.5, 10], rate: (s) => 1.5 - .5 * smooth(2, 3.6, s) },
  short: { score: SHORT, wide: SHORT_SHOTS, tall: SHORT_SHOTS.map((q) => ({ ...q, ox: (q.ox || 0) * .2 })), fall: [.75, 2.6], end: 2.7, dark: 1.35, fade: .16, soft: [.5, 1] },
  home:  { score: HOME, wide: [{ s: 0, at: null, zoom: 1, tilt: 0, yaw: 0, roll: 0, f: 2 }], end: 2.2, dark: .36, fade: .30, soft: [.8, 1.6] },   // dark ends before the fade begins, or the page comes through black
};
PLAYS.home.tall = PLAYS.home.wide;

function curve(keys, s) {   // Fritsch-Carlson
  const n = keys.length; if (s <= keys[0][0]) return keys[0][1]; if (s >= keys[n - 1][0]) return keys[n - 1][1];
  let i = 0; while (keys[i + 1][0] < s) i++;
  const sl = (k) => k < 0 || k > n - 2 ? 0 : (keys[k + 1][1] - keys[k][1]) / (keys[k + 1][0] - keys[k][0]), tan = (k) => { const a = sl(k - 1), b = sl(k); return k === 0 || k === n - 1 || a * b <= 0 ? 0 : 2 * a * b / (a + b); };
  const h = keys[i + 1][0] - keys[i][0], t = (s - keys[i][0]) / h, t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * keys[i][1] + (t3 - 2 * t2 + t) * h * tan(i) + (3 * t2 - 2 * t3) * keys[i + 1][1] + (t3 - t2) * h * tan(i + 1);
}

let G = null, L = null;
export const ptr = { x: .5, y: .5, on: 0, wx: 0, wy: 0, wz: 0 };

const rtlMid = (a, o, rtl) => a.left - o.left + a.width * (rtl ? .62 : .38);
let helper = null, job = 0; const plain = ({ node, ...q }) => q;
const field = (...a) => new Promise((done) => { const here = () => done(arrive(...a)); try { helper ??= new Worker(new URL("./maps-worker.js", import.meta.url), { type: "module" }); helper.onmessage = (e) => done(e.data); helper.onerror = () => { helper = null; here(); }; helper.postMessage(a); } catch { here(); } });
// word: the link that was pressed, or null for the name. keep: the address, which the ink reaches last
export async function layout(word = null) {
  const me = ++job, el = word || nameEl, top = scrollY;
  page.style.transform = ""; const W = root.clientWidth, H = Math.max(canvas.clientHeight, innerHeight), o = page.getBoundingClientRect(), first = firstLetter(el), nameEm = firstLetter(nameEl).em; if (word) first.em = nameEm * .5;
  const bl = BLEED * first.em, pg = { x: -8, y: top - 8, w: W + 16, h: H + 16 };
  const sheet = { x: -bl, y: top - bl, w: W + 2 * bl, h: H + 2 * bl }, list = words(page).filter((q) => q.y + q.h > top - 40 && q.y < top + H), r = $("#reach").getBoundingClientRect(), home = { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height }, keep = word ? { x: first.box.x, y: first.box.y - nameEm * .3, w: nameEm * 4.2, h: nameEm * .8 } : home;
  for (const q of list) q.big = el.contains(q.node);
  const k = Math.min(2.6 * Math.max(1, Math.min(1.6, (devicePixelRatio || 1) / 1.5)), 4096 / pg.w, 4096 / pg.h, G.maxTex / Math.max(pg.w, pg.h));
  const shift = (q) => ({ ...q, x: q.x - pg.x, y: q.y - pg.y });
  const moved = list.map(shift), printed = print(moved, rules(page).map(([x, y, w, h]) => [x - pg.x, y - pg.y, w, h]), pg.w, pg.h, k);
  moved.forEach((m, i) => { list[i].base = m.base + pg.y; });
  const cell = Math.max(3, Math.sqrt(sheet.w * sheet.h / 200000)), drops = await field(list.map(plain), first, word ? { x: -1e5, y: -1e5, w: 1, h: 1 } : keep, sheet, cell); if (me !== job || !G) return false;
  const a = $("section").getBoundingClientRect(), text = [rtlMid(a, o, first.rtl), a.top - o.top + a.height * .7];
  L = { word, top, text, W, H, sheet, pg, list, first, keep, E: first.em, k, field: drops, printed, side: root.dir === "rtl" ? -1 : 1 };
  G.build(L); L.printed = null; return true;
}

const LIFT = 68;   // degrees the last strip of page stands up
function leaf(v) { const E = L.E, k = L.keep, x = k.x - E * .8, y = k.y + k.h + E * .55, a = v.lift * LIFT * Math.PI / 180; return { uQo: [x, E * (v.thick * 1.1 * Math.min(1, v.lift * 8)) - v.dive * (k.h + E * 1.35) * Math.sin(a), y], uQa: [-Math.cos(a), Math.sin(a)], uQs: [k.w + E * 1.7, k.h + E * 1.2], uLift: v.dive >= 1 ? 0 : v.lift, uDive: v.dive }; }
const mid = (r) => [r.x + r.w / 2, r.y + r.h / 2];
// the last pose is that of the sea the acts stand on (../acts/works/rest.js): eye .85 units over the water, looking level, lens shifted down .30, 1.15 window heights long.
// qx, qy: where the foot of the last piece of page stands in the window (in window heights from the middle, down is plus), wide: how wide it looks there
const SEA = { eye: .85, f: 1.15, shift: .30, squash: .95 }, LAST = { qx: .42, qy: .14, wide: .50, yaw: 32 }, LAST_TALL = { qx: 0, qy: .03, wide: .39, yaw: 30 };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], RAD = Math.PI / 180;
function lens({ tilt, yaw, roll, F, shift, squash }, vh) {
  const g = [Math.sin(yaw), -Math.cos(yaw), 0], r0 = [Math.cos(yaw), Math.sin(yaw), 0], ct = Math.cos(tilt), st = Math.sin(tilt), w0 = [g[0] * st, g[1] * st, -ct], v0 = [-g[0] * ct, -g[1] * ct, -st], cr = Math.cos(roll), sr = Math.sin(roll);
  const r = r0.map((q, i) => q * cr + v0[i] * sr), v = v0.map((q, i) => (q * cr - r0[i] * sr) * squash), w = w0.map((q, i) => q + v0[i] * shift * vh / F), rv = cross(r, v), k = 1 / dot(w, rv), by = (a) => a.map((q) => q * k);
  return { g, r0, ct, st, r, v, w, wi: by(rv), ri: by(cross(v, w)), vi: by(cross(w, r)), F };
}
const foot = (z) => [L.keep.x + L.keep.w / 2, L.keep.y + L.keep.h + L.E * .55, z];
function lastPose(vw, vh, level) {   // -> pose + how big one unit of the sea is
  const q = vh > vw ? LAST_TALL : LAST, yaw = q.yaw * RAD * L.side, far = (L.keep.w + L.E * 1.7) * Math.cos(yaw) / q.wide, high = far * (SEA.shift + SEA.squash * q.qy), p = { tilt: Math.PI / 2, yaw, roll: 0, F: SEA.f * vh, shift: SEA.shift, squash: SEA.squash, high, qx: q.qx, qy: q.qy };
  const c = lens(p, vh); stand(c, p, vh, level); return { ...p, C: c.C, g: c.g, r0: c.r0, U: high / SEA.eye };
}
function stand(c, p, vh, level) { const d = [0, 1, 2].map((i) => c.F * c.w[i] + p.qx * vh * c.r[i] + p.qy * vh * c.v[i]), t = p.high / -d[2], b = foot(level); c.C = [b[0] - d[0] * t, b[1] - d[1] * t, p.high + level]; return c; }
function camera(play, s, vw, vh, top, level) {
  const shots = vh > vw ? play.tall : play.wide, val = (k) => curve(shots.map((q) => [q.s, q[k]]), s), E = L.E, side = L.side, a = mid(L.first.box), b = mid(L.keep);
  const pt = shots.map((q) => { if (q.at === null) return [vw / 2, top + vh / 2]; if (q.at === "text") return [L.text[0] + side * q.ox * E, L.text[1] + q.oy * E]; const t = q.at, f = q.first || 0, wide = t ? 1 : Math.min(1, L.first.box.w / (7.9 * E) * 1.1), ax = mix(a[0], L.first.x, f), ay = mix(a[1], L.first.y, f); return [mix(ax, b[0], t) + side * q.ox * E * wide, mix(ay, b[1], t) + q.oy * E]; });
  const x = curve(shots.map((q, i) => [q.s, pt[i][0]]), s), y = curve(shots.map((q, i) => [q.s, pt[i][1]]), s);
  const fit = L.word ? 1 : vh > vw ? vw / 390 * 44 / E : vw / 1707 * 79 / E, z0 = val("zoom"), zoom = z0 <= 1 ? z0 : mix(1, z0 * fit, smooth(1, 1.6, z0));
  let p = { tilt: val("tilt") * RAD, yaw: val("yaw") * RAD * side, roll: val("roll") * RAD * side, F: val("f") * vh, shift: 0, squash: 1 }, c = lens(p, vh); c.dist = c.F / zoom; c.C = [x - c.w[0] * c.dist, y - c.w[1] * c.dist, -c.w[2] * c.dist];
  const end = lastPose(vw, vh, level); let k = play.fall ? clamp((s - play.fall[0]) / (play.fall[1] - play.fall[0])) : 0; k = k * k * k * (k * (k * 6 - 15) + 10);
  if (k > 0) { const d = foot(level).map((q, i) => q - c.C[i]), z = dot(d, c.wi), e = { high: c.C[2] - level, qx: dot(d, c.ri) * c.F / z / vh, qy: dot(d, c.vi) * c.F / z / vh }, dist = c.dist;
    p = Object.fromEntries(Object.entries({ ...p, ...e }).map(([i, q]) => [i, i === "high" ? Math.exp(mix(Math.log(q), Math.log(end.high), k)) : mix(q, end[i], k)])); c = stand(lens(p, vh), p, vh, level); c.dist = mix(dist, dot(foot(level).map((q, i) => q - c.C[i]), c.wi), k); }
  c.end = end; return c;
}
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

// the lamps ride with the camera, like on a set. Places are given round the mirror direction of a flat surface: [right, up, half width, half height, turn, power, falloff, softness]. In the deep the room of the acts takes over (SEA in shaders.js)
const LAMPS = [
  [-.98, .36, .40, .36, .16, 24, .10, .02],
  [.55, 1.05, .70, .035, -.10, 14, 1, .008],
  [-.15, 1.75, .75, .10, .06, 12, .6, .015],
  [1.35, .05, .045, .55, .12, 0, .7, .01],
  [0, 1, .1, .1, 0, 0, 1, .1],
];
const LAMPS_TALL = [[-.30, .30, .17, .34, .16, 24, .10, .02], [.30, 1.0, .30, .035, -.10, 14, 1, .008], ...LAMPS.slice(2)];
function lamps(c, on, tall, wide) {   // wide: the window goes soft when the body gets big, or it would lie on it as a flat grey polygon
  const M = [c.g[0] * c.st, c.g[1] * c.st, c.ct], U = [-c.g[0] * c.ct, -c.g[1] * c.ct, c.st], R = c.r0.map((q) => q * L.side), D = [], X = [], I = [];
  for (const [j, [a, b, hw0, hh, turn, p, fall, sharp]] of (tall ? LAMPS_TALL : LAMPS).entries()) { const soft = j ? sharp : mix(sharp, .11, wide);
    const hw = j ? hw0 : hw0 * mix(1, .42, wide); let d = [0, 1, 2].map((i) => M[i] + a * R[i] + b * U[i]); const n = Math.hypot(...d); d = d.map((q) => q / n);
    let x = R.map((q, i) => q * Math.cos(turn) + U[i] * Math.sin(turn)); const k = dot(x, d); x = x.map((q, i) => q - k * d[i]); const m = Math.hypot(...x); x = x.map((q) => q / m);
    D.push(...d, soft); X.push(...x, hw); I.push(p * on, hh, fall, 0);
  }
  let f = [0, 1, 2].map((i) => M[i] + .5 * R[i] + .55 * U[i]); const fn = Math.hypot(...f);
  return { uKD: D, uKR: X, uKI: I, uFillD: f.map((q) => q / fn), uFill: .12 * on };
}

export const sea = { hand: [0, 2, 0] };   // the hand in the water, as in rest.js
export function paint(play, s, t, scale) {
  const vw = innerWidth, vh = canvas.clientHeight || innerHeight, top = L.top, v = Object.fromEntries(Object.entries(play.score).map(([k, q]) => [k, curve(q, s)])), E = L.E, c = camera(play, s, vw, vh, top, E * v.thick); if (L.first.rtl && play === PLAYS.long) v.sunk -= .26 * (1 - smooth(10.6, 12.4, s));   // the thin strokes of the Arabic name would drown too early
  const zmax = v.name <= 0 ? 0 : E * (.16 + v.thick * 1.35), sun = [-.62 * L.side, -.58];   // toward the lamp, over the page
  G.size(vw, vh, scale, .75);
  G.draw({ uC: c.C, uR: c.r, uV: c.v, uW: c.w, uRi: c.ri, uVi: c.vi, uWi: c.wi, uF: c.F, uMg: [1.22, 1.22, .5], uSea: c.end.C.slice(0, 2), uSeaR: [c.end.r0[0] / c.end.U, c.end.r0[1] / c.end.U], uSeaG: [c.end.g[0] / c.end.U, c.end.g[1] / c.end.U], uSeaU: c.end.U, uRoom: v.room, uPage: v.page, uCalm: v.calm || 0, uFade: 1 - (sea.night || 0), uSeaH: sea.hand, uE: E, uH0: E * v.thick, uView: [vw, vh], uHeadA: [c.g[0], c.g[1]], uSheet: [L.sheet.x, L.sheet.y, L.sheet.w, L.sheet.h], uPg: [L.pg.x, L.pg.y, L.pg.w, L.pg.h],
    uT: t, uBody: v.body, uName: v.name, uDeep: v.deep, uLead: .06, uReach: v.reach, uBulb: v.bulb, uThick: v.thick, uSunk: v.sunk, ...leaf(v), uLeaf: 1.35, uFar: v.far, uHand: [ptr.wx, ptr.wy, ptr.wz, E * 1.6], uSd: 1 / L.k,
    uZ: zmax, uLit: v.lit, uFocus: c.dist, uAp: v.lens * 26 * vh / 987, uSk: L.side, uBlack: 0, uSteps: 56, ...lamps(c, v.card, vh > vw, smooth(...play.soft, s)), uFog: 34, uSun: [...sun, .40], uCap: 1,
    uSeed: (t * 24 | 0) % 97 / 97, uTaps: vh > vw ? 18 : 26, uVig: .55 * v.lit });
  // the real page lies under the same camera, so its links are where you see them. In the end it stands up with the last piece
  const q = leaf(v), up = v.lift > .4, flat = s <= play.fade || !play.fall, at = (o, X, Y) => { const by = (a) => [dot(a, c.ri), dot(a, c.vi), dot(a, c.wi)], eye = mid(L.keep), k = 1 / Math.abs(dot(o, c.wi) + eye[0] * dot(X, c.wi) + eye[1] * dot(Y, c.wi)), fin = ([a, b, w]) => [(a * c.F + vw / 2 * w) * k, (b * c.F + (vh / 2 + top) * w) * k, w * k], A = fin(by(X)), B = fin(by(Y)), O = fin(by(o)); return `matrix3d(${[A[0], A[1], 0, A[2], B[0], B[1], 0, B[2], 0, 0, 1, 0, O[0], O[1], 0, O[2]].map((n) => +n.toFixed(9)).join()})`; };
  page.style.transform = flat ? "" : up ? at([-c.C[0], q.uQo[2] * (1 + q.uQa[0]) - c.C[1], q.uQo[1] + q.uQo[2] * q.uQa[1] - c.C[2]], [1, 0, 0], [0, -q.uQa[0], -q.uQa[1]]) : at(c.C.map((n) => -n), [1, 0, 0], [0, 1, 0]);
  canvas.style.opacity = smooth(0, play.fade, s); root.classList.toggle("gone", s > play.fade + .05);
  c.deep = v.deep; return c;
}

// ---- the machine: is there a card, are the letters there
let broken = false;
export const machine = () => { if (!G && !broken) { G = matter(canvas); broken = !G; } return G; };
export const lost = () => { G = L = null; const c = canvas.cloneNode(false); canvas.replaceWith(c); canvas = c; };   // the old canvas would only give the dead card back
let letters = null;   // a font that hangs or is missing does not hold the ink back: after 1.5 s it takes the letters that stand there. If the font comes after all, what was measured counts no more
export async function ready() {
  letters ||= new Promise((go) => { const by = {}; for (const w of words(page)) by[w.font] = (by[w.font] || "") + w.t; const all = document.fonts.ready.then(() => Promise.all(Object.entries(by).map(([f, t]) => document.fonts.load(f, t)))).catch(() => {}), late = setTimeout(() => { go(); all.then(() => { if (L) L.old = true; }); }, 1500); all.then(() => { clearTimeout(late); go(); }); });
  await letters; return !!machine();
}
export const laid = () => L;
// where the pointer lies on the page under this camera, slowly: the ink leans toward it
export function follow(c, dt) { const a = (ptr.x - .5) * innerWidth, b = (ptr.y - .5) * innerHeight, v = [0, 1, 2].map((i) => c.F * c.w[i] + a * c.r[i] + b * c.v[i]); if (v[2] >= -1) return; const f = c.C[2] / -v[2], g = 1 - Math.exp(-dt * 7); ptr.wx += (c.C[0] + v[0] * f - ptr.wx) * g; ptr.wy += (c.C[1] + v[1] * f - ptr.wy) * g; }
