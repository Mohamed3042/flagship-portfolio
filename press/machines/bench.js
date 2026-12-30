// The whole bench. On a PC all of it lies there; on a phone it slides under the thumb. What you made stays on it.
// One machine at a time stands in the light, with its name on it and what the hand can do there. The way from one to the next is his (way.js).
import { bounds, inBox, canvas, image, cover, white, black, bear } from './kit.js';
import { ID, way as wayOf, step, beside, thrown } from '../way.js';
const FRONT = ['cinema', 'cleaner', 'atlas', 'voice', 'films', 'pipes', 'farm', 'door', 'orbit'], BAY = [['orbit', 'voice'], ['door', 'atlas'], [], ['pipes', 'cleaner'], ['films', 'cinema']], KIND = ['site', 'game', 'tool', 'app'];
let c, over, rails, plates, nameT, idle, tex;
const real = n => n === 'films' ? c.works.films?.length !== 0 : c.works.works?.[ID[n]] ? !c.works.works[ID[n]].gone : !c.works.known;      // until the list is here everything stands
const title = n => n === 'films' ? c.T.bench.films : c.works.works?.[ID[n]]?.title || { voice: 'MK Voice', orbit: 'Job Orbit', atlas: 'Talent Atlas', farm: 'MK Farm', cinema: 'MK Cinema', pipes: 'MK Downloader', cleaner: 'MK Cleaner', door: c.L === 'ar' ? 'العالم' : 'The World' }[n];
const boxOf = n => { const b = bounds(c.box('go:' + n)), w = (b[2] - b[0]) * .06, h = (b[3] - b[1]) * .06; return [[b[0] + w, b[1] + h], [b[2] - w, b[3] - h]]; };
// what lies under this point (room: how far beside a machine still counts). What stands in the light goes first
const what = (p, room = 1) => { let best = '', far = room; FRONT.forEach((n, i) => { if (!real(n) || c.box('go:' + n).length !== 8) return; const b = bounds(boxOf(n)), d = Math.max(Math.abs(p.x - (b[0] + b[2]) / 2) / (b[2] - b[0]), Math.abs(p.y - (b[1] + b[3]) / 2) / (b[3] - b[1])) * 2; const lit = n === cur, k = d * (lit && d <= (c.tall ? 1.35 : 1) ? .3 : .80 + i * .025); if (d <= (lit && c.tall ? 1.35 : room) && k < far) { far = k; best = n; } }); if (best) return best; for (let i = 0; i < 5; i++) if (inBox(p, c.box('d' + i), .012)) return 'd' + i; return ''; };
const where = n => n[0] === 'd' && n.length === 2 ? (n === 'd4' ? 'keep' : 'drawers/' + KIND[+n[1]]) : ID[n];
const rest = () => { rails.forEach((t, i) => t.say(i === 2 ? c.T.bench.hello : BAY[i].filter(real).map(title).join(c.L === 'ar' ? '  ·  ' : '  ·  '), true)); KIND.forEach((k, i) => plates[i].say(c.T.bench.kinds[k], true)); plates[4].say(c.T.bench.keep, true); nameT.say(c.T.bench.name, true); };
function hands() {
  document.querySelectorAll('#hands > *').forEach(e => e.remove()); for (const n of Object.keys(ID)) if (real(n)) c.hand(n, `${title(n)}: ${c.T.bench.does[ID[n]]}`, () => boxOf(n), () => enter(n), '#' + ID[n]).addEventListener('focus', () => light(n));
  KIND.forEach((k, i) => c.hand('d' + i, `${c.T.bench.drawer}: ${c.T.bench.kinds[k]}`, 'd' + i, () => c.go('drawers/' + k), '#drawers/' + k)); c.hand('d4', c.T.bench.keep, 'd4', () => c.go('keep'), '#keep');
}
// ---------- what you left here ----------
let made = {}; function remember() {
  const s = c.store.get(); made = s; const g = c.g; for (const k of Object.keys(tex)) { if (k !== 'films' && k !== 'cinema') g.drop(tex[k]); delete tex[k]; }      // posters belong to the shared store of kit.js
  if (s['mk-voice']?.line) { const e = canvas(64, 256), x = e.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 64, 256); x.fillStyle = 'rgba(0,0,0,.9)'; s['mk-voice'].line.forEach((v, i) => { const w = 2 + v * 28; x.fillRect(32 - w, i / 96 * 256, w * 2, 1.6); }); tex.voice = g.colour(e, null, true); }
  if (s['job-orbit']) tex.orbit = ticket(c, s['job-orbit']); if (s['talent-atlas']) tex.atlas = boast(c, s['talent-atlas']);
  if (s['mk-cleaner']) { const e = canvas(256, 256), x = e.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 256, 256); x.fillStyle = '#111'; x.direction = c.L === 'ar' ? 'rtl' : 'ltr'; x.textAlign = 'center'; x.font = `600 44px ${c.font}`; x.fillText(c.T.mb(s['mk-cleaner'].size), 128, 140); tex.cleaner = g.colour(e, null, true); }
  const f = c.works.works?.[s.films?.id]; if (f && !f.gone) image(g, f.poster).then(t => { if (t && !over) tex.films = t; }); const m = c.works.works?.[s['mk-cinema']?.id]; if (m && !m.gone) image(g, m.poster).then(t => { if (t && !over) tex.cinema = t; });
}
export function ticket(c, d) {                              // the card out of the jaw of Job Orbit
  const e = canvas(640, 468), x = e.getContext('2d'), ar = c.L === 'ar', t = c.T.orbit.ticket; x.fillStyle = '#fff'; x.fillRect(0, 0, 640, 468); x.fillStyle = '#161414'; x.direction = ar ? 'rtl' : 'ltr'; x.textAlign = ar ? 'right' : 'left'; const L = ar ? 600 : 40, R = ar ? 40 : 600; let px = 54; x.font = `600 ${px}px ${c.font}`; while (x.measureText(d.job).width > 560 && px > 20) x.font = `600 ${--px}px ${c.font}`; x.fillText(d.job, L, 86); x.fillRect(40, 112, 560, 3);
  [[d.n[0], t.ads], [d.n[1], t.once], [d.n[2], t.fresh]].forEach(([v, w], i) => { const y = 180 + i * 70; x.textAlign = ar ? 'right' : 'left'; x.font = `600 34px ${c.font}`; x.fillText(w, L, y); x.textAlign = ar ? 'left' : 'right'; x.font = `600 46px ${c.font}`; x.fillText(c.T.n(v), R, y); if (i < 2) { x.globalAlpha = .55; x.fillRect(ar ? 40 : 600 - x.measureText(c.T.n(v)).width - 4, y - 16, x.measureText(c.T.n(v)).width + 8, 4); x.globalAlpha = 1; } });
  x.fillRect(40, 372, 560, 3); x.textAlign = ar ? 'right' : 'left'; x.font = `600 38px ${c.font}`; x.fillText(t.sent, L, 430); return c.g.colour(e, null, true);
}
export function boast(c, d) {                               // the card of Talent Atlas, in your own hand
  const e = canvas(720, 340), x = e.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 720, 340); x.strokeStyle = x.fillStyle = '#15110f'; x.lineCap = x.lineJoin = 'round'; if (d.text) { let px = 74; x.textAlign = 'center'; x.direction = c.L === 'ar' ? 'rtl' : 'ltr'; x.font = `600 ${px}px ${c.font}`; while (x.measureText(d.text).width > 650 && px > 18) x.font = `600 ${--px}px ${c.font}`; x.fillText(d.text, 360, 170 + px * .34); }
  for (const s of d.ink || []) { x.lineWidth = 7; x.beginPath(); for (let i = 0; i < s.length; i += 2) i ? x.lineTo(s[i] * .72, s[i + 1] * .34) : x.moveTo(s[0] * .72, s[1] * .34); if (s.length === 2) x.lineTo(s[0] * .72 + .1, s[1] * .34); x.stroke(); } return c.g.colour(e, null, true);
}
const RED = [1, .012, .016];
// the sheep that came home: behind the gate, and only where nothing stands in front of them (the door, the bell, the frame of Talent Atlas, the pipes)
let flock = null; function herd(n) {
  if (flock?.of === c.plate_ && flock.n === n) return flock.l; const G = [0, 1, 2].map(i => c.box('farm:gap' + i)), up = G[2].map(p => [p[0], p[1] - (G[2][3][1] - G[2][0][1]) * 1.02]), rows = [G[2], up, G[1], G[2], up, G[0]], B = k => bounds(c.box(k)), door = B('go:door'), at = B('go:atlas'), pi = B('go:pipes'), ax = c.at('farm:axle'), bell = Math.abs(c.at('farm:bell', 1)[0] - c.at('farm:bell')[0]) * 1.2, foot = c.at('farm:strap', 1)[1], l = [];
  const seen = (x, y) => x > door[2] - .004 && !(Math.abs(x - ax[0]) < bell && y < foot) && !(real('atlas') && x > at[0] && x < at[2] && y > at[1] - .006) && !(real('pipes') && x > pi[0] && x < pi[2] && y > pi[1] + .008);
  for (let i = 1; i < 900 && l.length < n; i++) { const r = rows[i % 6], u = i * .6180339 % 1, v = .10 + (i * .381966 % 1) * .82, x = r[0][0] + (r[1][0] - r[0][0]) * u, y = r[0][1] + (r[3][1] - r[0][1]) * v; if (seen(x, y) && l.every(q => Math.abs(q[0] - x) > .0125 || Math.abs(q[1] - y) > .03)) l.push([x, y]); }
  flock = { of: c.plate_, n, l }; return l;
}
function traces(t) {
  const g = c.g, s = made; if (tex.voice && real('voice')) g.decal(tex.voice, c.box('voice:cyl'), { cyl: t * .02 % 1, alpha: .8 }); if (tex.orbit && real('orbit')) g.decal(tex.orbit, c.box('orbit:card')); if (tex.atlas && real('atlas')) g.decal(tex.atlas, c.box('atlas:card')); if (tex.cleaner && real('cleaner')) g.decal(tex.cleaner, c.box('cleaner:dial'));
  if (tex.films && real('films')) g.decal(tex.films, c.box('films:screen'), { light: true, tint: [.8, .8, .8].map(v => v * bear(tex.films.mean)), uv: cover(tex.films.asp, 16 / 9) }); if (tex.cinema && real('cinema')) g.decal(black(g), (q => { const m = [0, 1].map(k => q.reduce((v, p) => v + p[k], 0) / 4); return q.map(p => p.map((v, k) => m[k] + (v - m[k]) * 1.06)); })(c.box('cinema:screen')), { round: .02, alpha: .96 }), g.decal(tex.cinema, c.box('cinema:screen'), { light: true, round: .03, tint: [1, 1, 1].map(v => v * bear(tex.cinema.mean)), uv: cover(tex.cinema.asp, 1) });
  if (s['mk-farm'] && real('farm')) { const l = []; herd(Math.min(13, s['mk-farm'].n || 0)).forEach(([x, y], i) => { const b = Math.sin(t * .7 + i * 2.4) > -.93 ? 1 : 0, k = .0019 + (i * 7 % 5) * .0007; for (const e of [-1, 1]) l.push([x + e * k * 1.1 / c.S.asp, y, k, .75, .9, 1, b * (.8 + (i % 4) * .3)]); }); g.dots(l); }
  if (s['mk-downloader'] && real('pipes')) { const b = bounds(c.box('pipes:glass')), h = b[3] - b[1], y = b[1] + h * .16; const q = [[b[0], y], [b[2], y], [b[2], b[3]], [b[0], b[3]]]; g.decal(black(g), q, { jar: [.13, 1], alpha: .72 }); g.decal(white(g), q, { light: true, jar: [.13, 1], tint: [.34, .002, .003] }); }
  if (s['the-world'] && real('door')) { const q = c.box('door:leaf'), x = q[1][0], w = (q[1][0] - q[0][0]) * .05, o = { light: true, tint: [2.6, 2.9, 3.2] }, f = real('atlas') && bounds(c.box('atlas:says')), top = f && bounds(c.box('go:atlas'))[1], crack = (y0, y1) => y1 > y0 && g.decal(white(g), [[x - w, y0 + .003], [x, y0], [x, y1], [x - w, y1 - .003]], o); if (f && x > f[0] && x < f[2]) { crack(q[1][1], top + (f[1] - top) * .30); crack(f[3] + .007, q[2][1]); } else crack(q[1][1], q[2][1]); }   // the frame of Talent Atlas stands before the door
}
// for the picture he takes home: every name stands on it
export const paint = (cc, t) => { c = cc; traces(t); rails?.forEach((x, i) => c.stick(x, c.box('r' + i), i === 2 ? GLOW.hello : GLOW.rail)); plates?.forEach((x, i) => { const q = drawerAt(i); c.edge(q, .35); c.stick(x, q, GLOW.drawer); }); c.edge(nameAt(), 1); c.stick(nameT, nameAt(), GLOW.name); };
// how much light of their own the signs have: his words first, then his name, then the rest. press-src/tools/read.mjs measures them in the finished picture (at least 4.5 : 1)
export const GLOW = { hello: 5.2, name: 7, rail: 5.2, drawer: 6.6, tag: 4.6, word: 4.2 };
// his name and the drawers: the small blanks of the render are too small to be read at arm's length, larger plates lie on them
const grown = (q, k, down = 0) => { const x = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, y = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4, h = q[3][1] - q[0][1]; return q.map(p => [x + (p[0] - x) * k, y + (p[1] - y) * k + h * down]); }, nameAt = () => grown(c.box('name'), 1.5), drawerAt = i => grown(c.box('d' + i), 1.3, .10);
export const ready = (cc, tall = cc.tall) => { c = cc; over = false; tex ||= {}; rails = [0, 1, 2, 3, 4].map(i => new c.Tape(i === 2 ? (tall ? 1000 : 1400) : 980, 90, i === 2 ? (c.L === 'ar' ? .62 : tall ? .66 : .74) : c.L === 'ar' ? .70 : .80)); plates = [0, 1, 2, 3, 4].map(() => new c.Tape(520, 76, c.L === 'ar' ? .63 : .82)); nameT = new c.Tape(800, 74, c.L === 'ar' ? .72 : .84); remember(); rest(); for (const t of [...rails, ...plates, nameT]) t.frame(0); };

// ---------- by itself ----------
// before anybody touches it: the lamp swings, the sieve shakes once, one sheep looks out of the dark. All of it within four seconds, then rest; after half a minute without a touch once more
let life = 0, lean = 0; function alive(dt) {
  const S = c.S; S.push = []; S.swing = null; S.red = 1.3; if (c.quiet) return; life += dt; if (life > 32 && idle > 20) life = 0; const L = c.pos('lamp'), u = life - .5, v = life - 1.5;
  if (L) {                                                   // the lamp leans over to the one it speaks of
    const at = c.see(L), up = z => c.see([L[0], L[1], L[2] + z]), swing = u > 0 && u < 11 ? Math.sin(u * 3) * Math.exp(-u * .48) * .062 : 0; lean += ((cur ? c.clamp((mid(cur)[0] - at[0]) * .42, -.13, .13) : 0) - lean) * (1 - Math.exp(-dt * 2.2)); const a = swing - lean;
    if (Math.abs(a) > .0004 && Math.abs(at[0] - S.view[0]) < S.view[2] / 2 + .07) S.swing = { from: up(1.1), at, a, across: Math.abs(c.see([L[0] + .2, L[1], L[2]])[0] - at[0]) * S.asp / .2, up: Math.abs(up(.2)[1] - at[1]) / .2 }; S.red = 1.3 * (1 + swing * 1.1);
  }
  if (v > 0 && v < 1.2 && real('orbit')) { const b = bounds(c.box('orbit:rim')); S.push.push({ x: (b[0] + b[2]) / 2, y: (b[1] + b[3]) / 2, r: (b[2] - b[0]) * S.asp * .62, ry: (b[3] - b[1]) * .98, core: .72, dx: Math.sin(v * 34) * (b[2] - b[0]) * .055 * Math.exp(-v * 3) * Math.min(1, v * 12), dy: 0 }); if (v - dt <= 0) c.snd.play('sieve', { gain: .14, pan: -.7 }); }
}
function look() {                                           // one of them, for a moment
  const e = life - 2.1; if (c.quiet || e < 0 || e > 2 || made['mk-farm'] || !real('farm')) return; const V = c.S.view, q = herd(13).filter(p => Math.abs(p[0] - V[0]) < V[2] * .42).sort((a, b) => Math.abs(a[0] - V[0] - V[2] * .12) - Math.abs(b[0] - V[0] - V[2] * .12))[0]; if (!q) return;
  const o = Math.min(1, e * 7) * Math.min(1, (2 - e) * 9) * (e > .95 && e < 1.07 ? 0 : 1), k = .0034; c.g.dots([-1, 1].map(s => [q[0] + s * k * 1.25 / c.S.asp, q[1], k, .75, .9, 1, o * 1.5]));
}

// ---------- the light goes from one to the next ----------
// cur: what stands in the light (a machine, or a drawer d0 … d4) · hot: what the mouse is near · still: how long nobody has touched anything · ride: the bench glides · blink: the lamp goes off for a moment, and the next one stands there
const WAIT = 1.8, SHOW = 5.4; let way = [], cur = '', hot = '', still = 0, off = 0, ride = null, blink = null, drag = null, said = false, shown = false, roll = 0, rolled = 0, name, word, bare, tag = null, low = [0, 0, 0, 0, 0], met = false;
const drawer = n => n.length === 2, mid = n => { const b = bounds(c.box(drawer(n) ? n : 'go:' + n)); return [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]; }, touch = () => c.tall || !c.fine;
const stopAt = n => { const w = Math.min(1, c.S.view[2] * c.eye.z) / 2; return c.clamp(mid(n)[0], w, 1 - w); };
const Up = t => t[0].toUpperCase() + t.slice(1), full = i => i === 4 || !c.works.rest || c.works.rest.some(id => (KIND.includes(c.works.works[id].kind) ? c.works.works[id].kind : 'app') === KIND[i]);
const called = n => n === 'd4' ? c.T.bench.keep : drawer(n) ? c.T.bench.kinds[KIND[+n[1]]] : title(n);
/** What the hand can do: how to move on, as long as he has not done it and it is the time for it; else what the machine wants. "Press the machine." only until he has pressed one. */
const tells = n => said && touch() && !c.knows.has('swipe') ? c.T.bench.next : [c.knows.has('press') ? '' : n === 'films' && c.T.bench.pressAll || drawer(n) && c.T.bench.pressOne || c.T.bench.press, n === 'd4' ? c.T.bench.takes : drawer(n) ? c.T.bench.looks : Up(c.T.bench.does[ID[n]]) + '.'].filter(Boolean).join(' ');
// where the name of each machine stands on a wide screen: on the machine itself
const SPOT = { orbit: [.150, .672], voice: [.232, .782], door: [.320, .388], atlas: [.384, .512], farm: [.500, .470], pipes: [.563, .500], cleaner: [.634, .786], films: [.784, .572], cinema: [.846, .796] };
function plan() { way = wayOf(c.works).filter(real).concat([0, 1, 2, 3, 4].filter(full).map(i => 'd' + i)); if (cur && !way.includes(cur)) { cur = ''; tag = null; } }
/** Puts one into the light. hand: 1 or -1 when his finger pushed the bench that way: the next one always comes in from the side he pulls from, wherever it really stands. */
function light(n, { hand = 0, slow = false } = {}) {
  if (!n) return; const far = c.tall ? stopAt(n) - c.eye.x : 0; if (n !== cur) { cur = n; still = 0; c.tell(`${called(n)}. ${tells(n)}`); }
  if (!c.tall) return; const x = stopAt(n), wrong = hand && Math.abs(far) > .03 && Math.sign(far) !== hand; ride = null; blink = null;
  if (c.quiet || wrong) blink = { t: 0, from: c.quiet ? x : c.clamp(x - hand * .055, .05, .95), to: x }; else if (Math.abs(far) > .0005) ride = { from: c.eye.x, to: x, t: 0, T: slow ? 1.5 : c.clamp(.36 + Math.abs(far) * 1.8, .36, 1.2) };
}
let round = false; const turn = d => { const n = beside(way, cur, d, drawer, round); if (!drawer(n) && drawer(step(way, cur, d))) round = d < 0; return n; };
const on = (d, hand) => { c.knows.did('swipe'); said = false; light(cur ? turn(d) : way[0], { hand }); c.snd.play('switch', { gain: .16, rate: .8 }); };
function enter(n, from) { if (!n) return; if (drawer(n)) c.snd.play('drawer', { gain: .5 }); c.knows.did('press'); cur = n; c.go(where(n), from && { from }); }

export default {
  noTape: true, stays: true, GLOW, _wake() { life = 0; still = 0; cur = ''; met = false; shown = false; }, plate: () => 'bench', title: () => '',
  enter(ctx) {
    c = ctx; tex = {}; ready(c); idle = 0; life = 0; still = 0; hot = ''; ride = blink = drag = tag = null; said = round = false; roll = 0; c.S.ember = .8; c.S.red = 1.3; c.S.cold = .40; name ||= new c.Sign({ h: 38, slow: true }); word ||= new c.Sign({ h: 34, slow: true, stop: true }); word.rows = c.tall ? 2 : 1; if (!bare) { bare = new c.Tape(256, 24); bare.frame(0); } name.on = word.on = false; name.k = word.k = 0; plan(); hands();
    const from = c.came, w = c.works.works?.[from], kind = from.startsWith('drawers/') ? from.slice(8) : c.works.rest?.includes(from) ? (KIND.includes(w.kind) ? w.kind : 'app') : '', back = Object.keys(ID).find(n => ID[n] === from) || (/^films?\b/.test(from) ? 'films' : from === 'keep' ? 'd4' : kind ? 'd' + KIND.indexOf(kind) : ''); cur = back && way.includes(back) ? back : met && way.includes(cur) ? cur : ''; met = true; document.getElementById('aloud').textContent = `${c.T.bench.name}. ${c.T.bench.hello}`;
    if (c.tall) c.eye.x = c.eye.tx = cur ? stopAt(cur) : mid2('r2'); c.snd.have({ drip: c.here + 'sounds/drip.mp3', drawer: c.here + 'sounds/drawer.mp3', sieve: c.here + 'sounds/sieve.mp3', switch: c.here + 'sounds/switch.mp3' });
  },
  works() { plan(); hands(); remember(); rest(); tag = null; },
  leave() { over = true; c.cursor(''); c.lamp.k = 1; },
  down(_, p) { drag = { x: p.cx, y: p.cy, at: c.eye.x, v: 0, cx: p.cx, t: p.t }; ride = null; blink = null; c.lamp.k = 1; still = 0; idle = 0; c.ring(p.x, p.y, .8); },
  move(_, p, held) {
    if (held && drag) { if (c.tall) { const d = (p.cx - drag.cx) / document.documentElement.clientWidth * c.S.view[2], w = c.S.view[2] / 2; drag.v = drag.v * .6 - d / Math.max(1, p.t - drag.t) * 1000 * .4; c.eye.tx = c.eye.x = c.clamp(c.eye.x - d, w, 1 - w); drag.cx = p.cx; drag.t = p.t; } return; }
    const n = c.fine ? what(p, c.tall ? 1 : 1.3) : ''; c.cursor(n ? 'pointer' : ''); if (n === hot) return; hot = n; off = 0; if (n && !c.tall) { if (n !== cur) c.snd.play('dymo', { gain: .1 }); light(n); still = 0; }
  },
  up(_, p) {
    const d = drag; drag = null; if (!d || p.off) return cur ? light(cur) : 0; const dx = p.cx - d.x, dy = p.cy - d.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 12) { const q = tag && [p.x, p.y], n = q && inSign(q) ? cur : what(p); return n ? enter(n, [p.x, p.y]) : c.snd.play('drip', { gain: .3, pan: p.x * 2 - 1 }); }
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 26) return cur ? light(cur) : 0; if (Math.abs(dy) > Math.abs(dx)) return on(dy < 0 ? 1 : -1, 0);      // up is on, as on any page
    const k = dx < 0 ? 1 : -1; if (!cur || !c.tall) return on(k, c.tall ? k : 0); c.knows.did('swipe'); said = false; const to = turn(k); light(thrown(way.filter(n => !drawer(n) || drawer(cur) || to === n), cur, k, stopAt, c.eye.x + c.clamp(d.v, -1.2, 1.2) * .06), { hand: k });
  },
  wheel(_, e) { roll += e.deltaY + e.deltaX; if (Math.abs(roll) > 50 && c.now() - rolled > .38) { rolled = c.now(); on(Math.sign(roll), 0); roll = 0; } },
  key(_, e) { if (document.activeElement?.classList?.contains('hand')) return; const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); on(d, 0); } else if (cur && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); enter(cur); } },
  frame(_, dt, t) {
    alive(dt); idle += dt; roll *= Math.exp(-dt * 3); if (!drag && !ride) still += dt; const S = c.S, new_ = !c.knows.has('press');
    // nobody does anything: after two seconds the light goes to the first one, after five more the bench shows once how it goes on, then it waits
    if (!drag && way.length && c.works.known != null) {
      if (!cur && still > WAIT && (touch() || new_)) light(way[0], { slow: true });
      else if (cur && touch() && !c.knows.has('swipe')) { if (!said && still > (new_ && shown ? 9e9 : 2)) said = true; if (!shown && still > SHOW && !c.quiet) { shown = true; light(step(way, cur, 1), { slow: true }); } if (said && new_ && shown && !ride && still > 2.4) said = false; }
      else if (cur && !touch() && !hot) { off += dt; if (new_ && !shown && still > SHOW && !c.quiet) { shown = true; light(step(way, cur, 1)); } if (!new_ && off > 1.6) cur = ''; }
    }
    if (ride) { ride.t = Math.min(1, ride.t + dt / ride.T); c.eye.x = c.eye.tx = c.lerp(ride.from, ride.to, ride.t * ride.t * (3 - 2 * ride.t)); if (ride.t >= 1) ride = null; }
    if (blink) { blink.t += dt / .46; const u = blink.t; c.lamp.k = u < .34 ? 1 - u / .34 : c.clamp((u - .40) / .5); if (u > .34) c.eye.x = c.eye.tx = c.lerp(blink.from, blink.to, c.ease(c.clamp((u - .34) / .66))); if (u >= 1) { blink = null; c.lamp.k = 1; } }
    signs(dt); for (const x of [...rails, ...plates, nameT]) x.frame(dt);
    if (cur) { const b = bounds(drawer(cur) ? drawerAt(+cur[1]) : boxOf(cur)), x = (b[0] + b[2]) / 2, y = (b[1] + b[3]) / 2, r = Math.max(.15, (b[2] - b[0]) * S.asp * .62), p = S.pool || { x, y, r, k: 0 }, k = 1 - Math.exp(-dt * 8); S.pool = { x: c.lerp(p.x, x, k), y: c.lerp(p.y, y, k), r: c.lerp(p.r, r, k), k: c.lerp(p.k, c.tall ? 4 : 2.6, k * .8), c: [1, .012, .016] }; } else if (S.pool) { S.pool.k *= Math.exp(-dt * 5); if (S.pool.k < .01) S.pool = null; }
    S.red *= 1 - .22 * c.clamp((S.pool?.k || 0) / 2.4);     // the others step back a little
    // every machine breathes in its own time
    const G = []; for (const [n, a, i] of [['cinema:window', 0, 0], ['voice:mic', 0, 1], ['pipes:surface', 0, 2], ['cleaner:hatch', 0, 3], ['door:hand', 0, 4]]) { const p = c.at(n, a); G.push({ x: p[0], y: p[1], r: .16, k: c.quiet ? 0 : .8 * Math.sin(t * (.5 + i * .13) + i * 1.9) - .1 }); } S.glow = G; S.ember = .75;
  },
  draw(_, t) { for (const n of Object.keys(ID)) if (!real(n)) { const p = c.plate_.parts['no-' + n]; if (p) c.g.plate(p.tex[0], { crop: p.crop, feather: .004 }); else c.plate_.need?.('no-' + n); } look(); traces(t); write(); },
  _light: n => light(n), _mid: n => c.toScreen(mid(n)), get signs() { return [name, word]; },
  get state() { return { cur, way, still, said, shown, ride: !!ride, blink: !!blink, tag: tag && { ...tag, name: name.text, word: word.text } }; },
};

// ---------- the words on the bench: never more than his greeting and his name, or the name of one machine and what the hand can do ----------
const mid2 = k => { const b = bounds(c.box(k)); return (b[0] + b[2]) / 2; }, least = (q, px) => { const h = (q[3][1] - q[0][1]) / c.pxl()[1]; return h < px ? grown(q, px / h) : q; }, up = (q, px) => q.map(p => [p[0], p[1] - px * c.pxl()[1]]), over1 = (q, r) => q[0][0] < r[1][0] && q[1][0] > r[0][0] && q[0][1] < r[3][1] && q[3][1] > r[0][1];
const spots = n => { const [, v] = c.pxl(); if (!c.tall) return { a: drawer(n) ? null : SPOT[n], b: [mid2('r2'), mid2y('r2')] }; const x = stopAt(n), y = drawer(n) ? mid2y('d0') : mid2y('r2'); return { a: [x, y], b: [x, y + (43 + (word.high - word.h) / 2) * v] }; }, mid2y = k => { const b = bounds(c.box(k)); return (b[1] + b[3]) / 2; };
function signs(dt) {                                        // the old name goes, the bench moves, the new one is written
  const there = cur && !(ride && ride.t < .72) && !(blink && blink.t < .55), same = tag?.n === cur; name.on = word.on = !!there && same; if (cur && !same && there && name.k < .06) { name.max = word.max = c.tall ? document.documentElement.clientWidth - 26 : 420; name.h = c.tall ? 38 : 30; word.h = c.tall ? 34 : 29; name.text = word.text = ''; tag = { n: cur, t: 0 }; name.say(called(cur)); } if (!cur && name.k < .06) tag = null;
  if (tag && same) { tag.t += dt; if (tag.t > (c.tall ? .3 : .12) + name.text.length * .02) word.say(tells(cur)); } name.frame(dt); word.frame(dt);
}
const inSign = p => { const s = spots(tag.n), hit = (x, at) => at && x.on && (q => p[0] > q[0][0] && p[0] < q[1][0] && p[1] > q[0][1] && p[1] < q[2][1])(c.quad(...at, x.w, x.high + 8)); return hit(name, s.a) || hit(word, s.b); };
function write() {
  const s = tag && spots(tag.n), A = s?.a && c.quad(...s.a, name.w, name.high), B = s && c.quad(...s.b, word.w, word.high), k = tag ? Math.max(name.k, word.k) : 0, gone = q => tag && k > .01 && (A && c.tall && over1(q, A) || over1(q, B)) ? Math.max(0, 1 - k * 1.6) : 1;
  const flat = !c.tall && c.pxl()[1] > .0018, H = up(least(c.box('r2'), c.tall ? 36 : flat ? 22 : 25), flat ? 5 : 0), N = least(nameAt(), flat ? 17 : 20), V = c.S.view, hk = 1 - k; c.stick(bare, c.box('name'), 0); for (let i = 0; i < 5; i++) { c.stick(bare, c.box('r' + i), 0); if (low[i] < .5) c.stick(bare, c.box('d' + i), 0); }      // where nothing is written there is only dark iron
  c.stick(rails[2], H, GLOW.hello, false, hk); { const a = c.tall ? hk : gone(N); c.edge(N, a); c.stick(nameT, N, GLOW.name, false, a); }
  // the signs of the drawers: on a phone only one that is seen as a whole, on a PC they wait half dark until the mouse comes down to them
  plates.forEach((x, i) => { const q = up(least(drawerAt(i), c.tall ? 22 : flat ? 14 : 15), flat ? -5 : 0), whole = q[0][0] > V[0] - V[2] / 2 - .003 && q[1][0] < V[0] + V[2] / 2 + .003, want = !full(i) || tag?.n === 'd' + i && c.tall ? 0 : c.tall ? (whole ? gone(q) : 0) : hot === 'd' + i || cur === 'd' + i ? 1.15 : c.mouse && c.mouse.y > .80 ? .9 : .42; low[i] += (want - low[i]) * .14; if (low[i] < .02) return; const a = Math.min(1, low[i] * 3); c.edge(q, .35 * low[i]); c.stick(x, q, GLOW.drawer * low[i] / a, false, a); });
  if (!s) return; if (A) { c.edge(A, name.k); c.stick(name, A, GLOW.tag, false, name.k); } c.stick(word, B, GLOW.word, false, word.k);
}
