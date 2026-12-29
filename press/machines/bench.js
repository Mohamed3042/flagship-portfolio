// The whole bench. On a PC all of it lies there; on a phone it slides under the thumb. What you made stays on it.
import { bounds, inBox, canvas, image, cover, white, black, bear } from './kit.js';
const ID = { voice: 'mk-voice', orbit: 'job-orbit', atlas: 'talent-atlas', farm: 'mk-farm', cinema: 'mk-cinema', pipes: 'mk-downloader', cleaner: 'mk-cleaner', door: 'the-world', films: 'films' };
const FRONT = ['cinema', 'cleaner', 'atlas', 'voice', 'films', 'pipes', 'farm', 'door', 'orbit'], BAY = [['orbit', 'voice'], ['door', 'atlas'], [], ['pipes', 'cleaner'], ['films', 'cinema']], KIND = ['site', 'game', 'tool', 'app'];
let c, over, rails, plates, nameT, last, vel, idle, tex, posters, gone, moved;
const real = n => n === 'films' ? c.works.films?.length !== 0 : c.works.works?.[ID[n]] ? !c.works.works[ID[n]].gone : !c.works.order?.length;      // until the list is here everything stands
const title = n => n === 'films' ? c.T.bench.films : c.works.works?.[ID[n]]?.title || { voice: 'MK Voice', orbit: 'Job Orbit', atlas: 'Talent Atlas', farm: 'MK Farm', cinema: 'MK Cinema', pipes: 'MK Downloader', cleaner: 'MK Cleaner', door: c.L === 'ar' ? 'العالم' : 'The World' }[n];
const boxOf = n => { const b = bounds(c.box('go:' + n)), w = (b[2] - b[0]) * .06, h = (b[3] - b[1]) * .06; return [[b[0] + w, b[1] + h], [b[2] - w, b[3] - h]]; };
const what = p => { let best = '', far = 1; FRONT.forEach((n, i) => { if (!real(n) || c.box('go:' + n).length !== 8) return; const b = bounds(boxOf(n)), d = Math.max(Math.abs(p.x - (b[0] + b[2]) / 2) / (b[2] - b[0]), Math.abs(p.y - (b[1] + b[3]) / 2) / (b[3] - b[1])) * 2; if (d <= 1 && d * (.80 + i * .025) < far) { far = d * (.80 + i * .025); best = n; } }); if (best) return best; for (let i = 0; i < 5; i++) if (inBox(p, c.box('d' + i), .012)) return 'd' + i; return ''; };
const where = n => n[0] === 'd' && n.length === 2 ? (n === 'd4' ? 'keep' : 'drawers/' + KIND[+n[1]]) : ID[n];
const rest = () => { rails.forEach((t, i) => t.say(i === 2 ? c.T.bench.hello : BAY[i].filter(real).map(title).join(c.L === 'ar' ? '  ·  ' : '  ·  '), true)); KIND.forEach((k, i) => plates[i].say(c.T.bench.kinds[k], true)); plates[4].say(c.T.bench.keep, true); nameT.say(c.T.bench.name, true); };
function hands() {
  document.querySelectorAll('#hands > *').forEach(e => e.remove()); for (const n of Object.keys(ID)) if (real(n)) c.hand(n, `${title(n)}: ${c.T.bench.does[ID[n]]}`, () => boxOf(n), () => c.go(ID[n]), '#' + ID[n]);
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
export const paint = (cc, t) => { c = cc; traces(t); rails?.forEach((x, i) => c.stick(x, c.box('r' + i), i === 2 ? GLOW.hello : GLOW.rail)); plates?.forEach((x, i) => { const q = drawerAt(i); edge(q, .35); c.stick(x, q, GLOW.drawer); }); edge(nameAt(), 1); c.stick(nameT, nameAt(), GLOW.name); };
// how much light of their own the signs have: his words first, then his name, then the rest. press-src/tools/read.mjs measures them in the finished picture (at least 4.5 : 1)
export const GLOW = { hello: 5.2, name: 7, rail: 5.2, drawer: 6.6 };
// his name and the drawers: the small blanks of the render are too small to be read at arm's length, larger plates lie on them
const grown = (q, k, down = 0) => { const x = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, y = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4, h = q[3][1] - q[0][1]; return q.map(p => [x + (p[0] - x) * k, y + (p[1] - y) * k + h * down]); }, nameAt = () => grown(c.box('name'), 1.5), drawerAt = i => grown(c.box('d' + i), 1.3, .10);
const edge = (q, k) => { const m = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; for (const [y0, y1, v] of [[-.10, .02, 1], [.97, 1.06, .4]]) c.g.decal(white(c.g), [m(q[0], q[3], y0), m(q[1], q[2], y0), m(q[1], q[2], y1), m(q[0], q[3], y1)], { light: true, tint: RED.map(x => x * 1.3 * k * v) }); };      // a thin red light along the edges of a plate
export const ready = (cc, tall = cc.tall) => { c = cc; over = false; tex ||= {}; rails = [0, 1, 2, 3, 4].map(i => new c.Tape(i === 2 ? (tall ? 1000 : 1400) : 980, 90, i === 2 ? (c.L === 'ar' ? .62 : tall ? .66 : .74) : c.L === 'ar' ? .70 : .80)); plates = [0, 1, 2, 3, 4].map(() => new c.Tape(520, 76, c.L === 'ar' ? .63 : .82)); nameT = new c.Tape(800, 74, c.L === 'ar' ? .72 : .84); remember(); rest(); for (const t of [...rails, ...plates, nameT]) t.frame(0); };

// ---------- by itself ----------
// before anybody touches it: the lamp swings, the sieve shakes once, one sheep looks out of the dark. All of it within four seconds, then rest; after half a minute without a touch once more
let life = 0; function alive(dt) {
  const S = c.S; S.push = []; S.swing = null; S.red = 1.3; if (c.quiet) return; life += dt; if (life > 32 && idle > 20) life = 0; const L = c.pos('lamp'), u = life - .5, v = life - 1.5;
  if (u > 0 && u < 11 && L) { const at = c.see(L), up = z => c.see([L[0], L[1], L[2] + z]), a = Math.sin(u * 3) * Math.exp(-u * .48); S.swing = { from: up(1.1), at, a: a * .062, across: Math.abs(c.see([L[0] + .2, L[1], L[2]])[0] - at[0]) * S.asp / .2, up: Math.abs(up(.2)[1] - at[1]) / .2 }; S.red = 1.3 * (1 + a * .07); }
  if (v > 0 && v < 1.2 && real('orbit')) { const b = bounds(c.box('orbit:rim')); S.push.push({ x: (b[0] + b[2]) / 2, y: (b[1] + b[3]) / 2, r: (b[2] - b[0]) * S.asp * .62, ry: (b[3] - b[1]) * .98, core: .72, dx: Math.sin(v * 34) * (b[2] - b[0]) * .055 * Math.exp(-v * 3) * Math.min(1, v * 12), dy: 0 }); if (v - dt <= 0) c.snd.play('sieve', { gain: .14, pan: -.7 }); }
}
function look() {                                           // one of them, for a moment
  const e = life - 2.1; if (c.quiet || e < 0 || e > 2 || made['mk-farm'] || !real('farm')) return; const V = c.S.view, q = herd(13).filter(p => Math.abs(p[0] - V[0]) < V[2] * .42).sort((a, b) => Math.abs(a[0] - V[0] - V[2] * .12) - Math.abs(b[0] - V[0] - V[2] * .12))[0]; if (!q) return;
  const o = Math.min(1, e * 7) * Math.min(1, (2 - e) * 9) * (e > .95 && e < 1.07 ? 0 : 1), k = .0034; c.g.dots([-1, 1].map(s => [q[0] + s * k * 1.25 / c.S.asp, q[1], k, .75, .9, 1, o * 1.5]));
}

export default {
  noTape: true, stays: true, GLOW, _wake() { life = 0; }, plate: () => 'bench', title: () => '',
  enter(ctx) {
    c = ctx; tex = {}; gone = {}; ready(c); last = null; vel = 0; idle = 0; moved = 0; life = 0; c.S.ember = .8; c.S.red = 1.3; c.S.cold = .40; hands(); document.getElementById('aloud').textContent = `${c.T.bench.name}. ${c.T.bench.hello}`;
    if (c.tall) { const b = bounds(c.box('r2')); c.eye.x = c.eye.tx = (b[0] + b[2]) / 2; } c.snd.have({ drip: c.here + 'sounds/drip.mp3', drawer: c.here + 'sounds/drawer.mp3', sieve: c.here + 'sounds/sieve.mp3' });
  },
  works() { hands(); remember(); rest(); },
  leave() { over = true; c.cursor(''); },
  down(_, p) { last = { cx: p.cx, t: p.t }; vel = 0; idle = 0; c.ring(p.x, p.y, .8); },
  move(_, p, held) {
    if (held && last && c.tall) { const d = (p.cx - last.cx) / document.documentElement.clientWidth * c.S.view[2], dt = Math.max(1, p.t - last.t); vel = vel * .6 - d / dt * 1000 * .4; c.eye.tx = c.eye.x = c.clamp(c.eye.x - d, c.S.view[2] / 2, 1 - c.S.view[2] / 2); last = { cx: p.cx, t: p.t }; moved = 1; return; }
    const n = c.fine ? what(p) : ''; if (n === this.hot) return; this.hot = n; c.cursor(n ? 'pointer' : ''); if (n && n !== 'd4' && n[0] !== 'd') { rails[2].say(`${title(n)}: ${c.T.bench.does[ID[n]]}`); c.snd.play('dymo', { gain: .1 }); } else if (!n) rails[2].say(c.T.bench.hello, true);
  },
  up(_, p) { last = null; if (!p.tap) return; const n = what(p); if (n) { if (n.length === 2) c.snd.play('drawer', { gain: .5 }); c.go(where(n), { from: [p.x, p.y] }); } else c.snd.play('drip', { gain: .3, pan: p.x * 2 - 1 }); },
  wheel(_, e) { if (c.tall) c.eye.tx = c.clamp(c.eye.tx + (e.deltaY + e.deltaX) * .0006, .1, .9); },
  frame(_, dt, t) {
    alive(dt); idle += dt; if (c.tall && !last) { c.eye.tx = c.clamp(c.eye.tx + vel * dt, c.S.view[2] / 2, 1 - c.S.view[2] / 2); vel *= Math.exp(-dt * 3.2); if (!moved && !c.quiet && idle > 2.4 && idle < 6.4) c.eye.tx += Math.sin((idle - 2.4) / 4 * Math.PI * 2) * dt * .020; }   // once, by itself, a little to the side: it can be moved
    for (const x of [...rails, ...plates, nameT]) x.frame(dt);
    const h = this.hot, S = c.S; if (h) { const b = bounds(h.length === 2 ? c.box(h) : boxOf(h)), x = (b[0] + b[2]) / 2, y = (b[1] + b[3]) / 2, r = (b[2] - b[0]) * S.asp * .62; S.pool = S.pool ? { x: c.lerp(S.pool.x, x, .14), y: c.lerp(S.pool.y, y, .14), r: c.lerp(S.pool.r, r, .14), k: c.lerp(S.pool.k, 1.5, .1), c: [1, .012, .016] } : { x, y, r, k: 0, c: [1, .012, .016] }; } else if (S.pool) { S.pool.k *= Math.exp(-dt * 5); if (S.pool.k < .01) S.pool = null; }
    // every machine breathes in its own time
    const G = []; for (const [n, a, i] of [['cinema:window', 0, 0], ['voice:mic', 0, 1], ['pipes:surface', 0, 2], ['cleaner:hatch', 0, 3], ['door:hand', 0, 4]]) { const p = c.at(n, a); G.push({ x: p[0], y: p[1], r: .16, k: c.quiet ? 0 : .8 * Math.sin(t * (.5 + i * .13) + i * 1.9) - .1 }); } S.glow = G; S.ember = .75;
  },
  draw(_, t) { for (const n of Object.keys(ID)) if (!real(n)) { const p = c.plate_.parts['no-' + n]; if (p) c.g.plate(p.tex[0], { crop: p.crop, feather: .004 }); else c.plate_.need?.('no-' + n); } look(); paint(c, t); },
};
