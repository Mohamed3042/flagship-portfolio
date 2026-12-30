// MK Farm. A bell before a gate. You pull the strap, and eyes come out of the dark and are counted. One is missing, until you ring again.
import { bounds, inBox, canvas, seeded } from './kit.js';
import { project as see } from '../gl.js';
let c, st, a, held, last, side, sheep, eye, rung, count, shown, over, hush, near;
const ALL = 24, rnd = seeded(5);
function eyes() { const e = canvas(128, 128), x = e.getContext('2d'), d = x.createRadialGradient(64, 64, 4, 64, 64, 62); d.addColorStop(0, 'rgba(255,255,255,1)'); d.addColorStop(.42, 'rgba(210,236,255,.95)'); d.addColorStop(.62, 'rgba(120,160,190,.35)'); d.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = d; x.fillRect(0, 0, 128, 128); x.fillStyle = 'rgba(2,4,8,.94)'; x.beginPath(); x.ellipse(64, 64, 26, 7.5, 0, 0, 7); x.fill(); return c.g.colour(e, null, true); }   // a sheep's pupil lies flat
const behind = (x, y, k = 1) => { const b = c.at('axle'), r = c.at('bell', 1), R = Math.abs(r[0] - c.at('bell')[0]), dy = y - b[1], h = c.at('strap')[1] - b[1], px = b[0] - Math.tan(a.x) * dy / c.S.asp; return dy > -.02 && dy < h * .995 && Math.abs(x - px) < R * k * (.62 + .5 * dy / h) || x > px && x - px < R * k * 1.1 && dy > h * .16 && dy < h * .42 || Math.abs(x - b[0]) < R * .14 && dy <= -.02; };   // the bell, the buckle and the chain hide what stands behind them
let posts = [], psee = null; function fence() {                // the four posts of the gate, as lines on the plate: [x top, y top, x foot, y foot, half width]
  const p = [0, 1, 3].map(i => c.pos('gap0', i)); if (psee === c.plate_ || !p[0]) return; psee = c.plate_; const X = [0, 1, 2].map(i => (p[1][i] - p[0][i]) / 1.8), Z = [0, 1, 2].map(i => (p[0][i] - p[2][i]) / .118), Y = [Z[1] * X[2] - Z[2] * X[1], Z[2] * X[0] - Z[0] * X[2], Z[0] * X[1] - Z[1] * X[0]], at = (x, z) => see(c.cam(), [0, 1, 2].map(i => p[0][i] + X[i] * (x + .9) - Y[i] * .094 + Z[i] * (z - .223)));
  posts = [-.93, -.33, .33, .93].map(x => { const a = at(x, .65), b = at(x, 0), d = at(x + .021, .3), e = at(x, .3); return [a[0], a[1], b[0], b[1], Math.abs(d[0] - e[0])]; });
}
const post = (x, y, w) => posts.some(q => y > q[1] - w && y < q[3] && Math.abs(x - q[0] - (q[2] - q[0]) * (y - q[1]) / (q[3] - q[1])) < q[4] + w * .3);
function flock() {                                          // who stands where: between the bars or looking over them, some far, some near
  const G = [0, 1, 2].map(i => [c.pos('gap' + i, 0), c.pos('gap' + i, 1), c.pos('gap' + i, 3)]), e = c.cam().eye, low = Math.min(...c.box('tape').map(q => q[1])) - .05; G.push(G[2].map(q => [q[0], q[1], q[2] + .16])); sheep = []; let best = null;
  const one = (row, u, v, far) => { const g = G[row], on = [g[0][0] + (g[1][0] - g[0][0]) * u, g[0][1], g[2][2] + (g[0][2] - g[2][2]) * v], k = (on[1] + far - e[1]) / (on[1] - e[1]), p = [e[0] + (on[0] - e[0]) * k, on[1] + far, e[2] + (on[2] - e[2]) * k], q = see(c.cam(), p); return { p, far, q, ok: q[0] > .06 && q[0] < .94 && q[1] > .05 && q[1] < low && !behind(q[0], q[1], 1.25) }; };
  const free = s => sheep.every(o => Math.hypot((o.q[0] - s.q[0]) * c.S.asp, (o.q[1] - s.q[1]) * 1.6) > .075);
  for (let i = 0; i < ALL; i++) { let s = null; for (let n = 0; n < 160; n++) { const last_ = i === 0, x = one([1, 2, 0, 3, 2, 1][Math.floor(rnd() * 6)], rnd(), .3 + rnd() * .4, last_ ? .02 : .10 + rnd() * 1.4); if (!x.ok || !free(x) && n < 120) continue; if (last_) { if (!best || Math.abs(x.q[0] - .5) < Math.abs(best.q[0] - .5)) best = x; if (n < 100) continue; s = best; break; } s = x; break; } s ||= best || one(3, .3, .5, .4); sheep.push(Object.assign(s, { s: .0145 + rnd() * .003, wide: .040 + rnd() * .007, t: rnd() * 9, on: 0, wait: 1e9, open: 0, turn: (rnd() - .5) * .3 })); }
  sheep.push(sheep.shift());                                // the near one is the one that is missing at first
}
function hit(v) {                                           // the clapper meets the iron
  const g = Math.min(1, .25 + v * .22); c.snd.play('bell', { gain: g, rate: .98 + rnd() * .03, wet: .7 }); c.ring(c.at('bell')[0], c.at('bell')[1] + .06, g * .7); rung += g; if (rung < .9) return;
  if (st === 'still') { st = 'come'; c.say(c.T.farm.come); let t = 1.3; for (let i = 0; i < ALL - 1; i++) { sheep[i].wait = t; t += .12 + rnd() * .16 * (1 - i / ALL); } c.later(700, () => c.snd.play('sheepfar', { gain: .4, wet: .9, low: 1400 })); rung = 0; }
  else if (st === 'miss') { st = 'last'; c.say(c.T.farm.come); sheep[ALL - 1].wait = 1.9; c.later(1200, () => c.snd.play('steps', { gain: .5, wet: .3 })); rung = 0; }
}
function seen() {
  count++; if (count === ALL - 1 && st === 'come') { st = 'count'; c.later(900, () => { st = 'miss'; rung = 0; c.turns([c.T.farm.miss(count), c.T.farm.again], 2600); }); }
  else if (count === ALL) { st = 'home'; near = 1; c.snd.play('sheepnear', { gain: .9, wet: .3 }); c.trace('mk-farm', { n: ALL }); c.later(1500, () => c.turns([c.T.farm.home(ALL), c.T.farm.small], 3600)); }
}
export default {
  red: true, plate: () => 'farm', title: () => 'MK Farm',
  enter(ctx) {
    c = ctx; over = false; st = 'still'; a = { x: 0, v: 0 }; held = false; last = null; side = 0; rung = 0; count = 0; shown = 0; near = 0; eye = eyes(); flock(); const h = c.here + 'sounds/'; c.snd.have({ bell: h + 'bell.mp3', sheepfar: h + 'sheepfar.mp3', sheepnear: h + 'sheepnear.mp3', steps: h + 'steps.mp3', strap: h + 'thread.mp3' });
    c.sayLabel('MK Farm'); c.turns([c.T.farm.ring]); if (c.store.get()['mk-farm']) { for (const s of sheep.slice(0, ALL - 1)) s.wait = rnd() * 1.5; }
    c.hand('strap', c.T.farm.strap, () => { const b = bounds([c.at('bell'), c.at('strap'), c.at('strap', 1)]); return [[b[0] - .05, b[1] - .08], [b[2] + .05, b[3] + .02]]; }, () => { a.v += 5; }); const w = c.works.works?.['mk-farm']; c.hand('label', `${c.T.ui.open} MK Farm`, 'label', null, w?.link || 'https://mohamed3042.github.io/mk-farm-prototype/');
  },
  leave() { over = true; c.g.drop(eye); },
  grab: p => { const s = c.at('strap', 1), b = c.at('bell'), r = c.at('bell', 1); return Math.abs(p.x - b[0]) < Math.abs(r[0] - b[0]) * 1.5 && p.y > b[1] - .16 && p.y < s[1] + .06; },
  down(_, p) { if (this.grab(p)) { held = true; last = p; c.snd.play('strap', { gain: .35 }); } else { c.ring(p.x, p.y, .7); c.snd.play('drip', { gain: .25 }); } },
  move(_, p, on) { if (!on) { if (c.fine) c.cursor(this.grab(p) ? 'grab' : ''); return; } if (held) last = p; }, up() { if (held) { held = false; } },
  key(_, e) { if (e.key === ' ' && document.activeElement === document.body && !e.repeat) { e.preventDefault(); a.v += a.v >= 0 ? 4.5 : -4.5; } },
  touch: () => st === 'still' || st === 'miss' ? [c.at('strap')[0], (c.at('strap')[1] + c.at('bell')[1]) / 2, c.tall ? .11 : .15] : null, show() { a.v += .70; },      // it swings once, too softly to ring
  frame(_, dt, t) {
    if (held) { const b = c.at('axle'), to = c.clamp((last.x - b[0]) * c.S.asp / Math.max(.05, last.y - b[1]), -.52, .52); a.v += ((-to - a.x) * 90 - a.v * 9) * dt; } else a.v += (-a.x * 34 - a.v * .55) * dt; a.x = c.clamp(a.x + a.v * dt, -.56, .56); if (Math.abs(a.x) > .555) a.v *= -.2;
    const s = Math.sign(a.x); if (s && s !== side && side && Math.abs(a.v) > .75) hit(Math.abs(a.v)); if (s) side = s; if (!held && Math.abs(a.v) < .1) rung *= Math.exp(-dt * .4);
    for (const k of sheep) { k.wait -= dt; if (k.wait <= 0 && !k.on) { k.on = .001; seen(); if (st === 'come' || st === 'count') { c.say(String(count), true); c.snd.play('dymo', { gain: .16, rate: 1.2 }); } } if (k.on) { k.on = Math.min(1, k.on + dt * 2.4); k.t -= dt; const shut = k.t < 0; if (k.t < -.13) k.t = 2 + rnd() * 6; k.open += ((shut ? .04 : 1) - k.open) * (1 - Math.exp(-dt * 26)); } }
    c.S.cold = c.lerp(c.S.cold, .42 + .16 * Math.min(1, count / ALL), dt * 2); c.S.red = 1.25;
  },
  under() {                                                 // the bell hangs as far to the side as you pulled it
    const f = c.plate_.parts.yoke; c.g.plate(c.plate_.a); if (!f) return this.eyes(); const A = f.at || [-28, -22, -17, -12, -8, -4, 0, 4, 8, 12, 17, 22, 28], d = a.x * 57.3; let i = 0; while (i < A.length - 2 && A[i + 1] < d) i++; const m = c.clamp((d - A[i]) / (A[i + 1] - A[i])); c.g.plate(f.tex[i], { crop: f.crop, b: f.tex[i + 1], mix: m }); this.eyes();
  },
  eyes() {
    const g = c.g, cam = c.cam(), S = c.S; fence(); for (const k of sheep) { if (!k.on) continue; const q = see(cam, k.p), e1 = see(cam, [k.p[0] + 1, k.p[1], k.p[2]]), m = e1[0] - q[0], w = k.s * m, d = k.wide * m, b = k.on * (1.9 - Math.min(1.35, k.far * .8)), sway = c.quiet ? 0 : Math.sin(c.now() * .4 + k.t) * m * .004; for (const e of [-1, 1]) { const x = q[0] + e * d + sway, y = q[1] + e * k.turn * d * .4, h = w * S.asp * Math.max(.05, k.open); if (behind(x, y) || post(x, y, w)) continue; g.decal(eye, [[x - w, y - h], [x + w, y - h], [x + w, y + h], [x - w, y + h]], { light: true, tint: [b * .86, b * .98, b * 1.12] }); } }
  },
  draw() {}, get state() { return { st, count, rung, a: a.x }; }, _ring() { rung = 1; hit(3); },
};
