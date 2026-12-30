// Talent Atlas. You write something you are proud of, by hand. The iron asks "says who?". The card hangs and turns until it is tied to something.
import { plane, inBox, bounds, onQuad, card, canvas, add, sub, mul, norm, len, mix, soft, white, cross } from './kit.js';
import { unit } from '../gl.js';
import { boast } from './bench.js';
let c, st, ink, pad, px, tex, dirty, says, lit, want, stroke, quiet, hold, hang, ang, spin, swing, tie, hook, bed, nails, field, text, over, back, fly, tags;
const CW = .135, CH = .064;
function blank() { px.fillStyle = '#fff'; px.fillRect(0, 0, 720, 340); dirty = true; }
function seg(s) { const n = s.length; px.strokeStyle = '#15110f'; px.lineCap = px.lineJoin = 'round'; px.lineWidth = 7; px.beginPath(); if (n < 4) { px.moveTo(s[0] * .72, s[1] * .34); px.lineTo(s[0] * .72 + .1, s[1] * .34); } else { px.moveTo(s[n - 4] * .72, s[n - 3] * .34); px.lineTo(s[n - 2] * .72, s[n - 1] * .34); } px.stroke(); dirty = true; }
const size = () => ink.reduce((a, s) => a + s.length / 2, 0);
function asked() { if (st !== 'write' || (size() < 14 && !text)) return; st = 'asked'; want = 1; c.snd.play('knock', { gain: .9, wet: .6 }); c.later(170, () => c.snd.play('knock', { gain: 1, wet: .7, rate: .9 })); c.later(900, () => { if (st === 'asked') c.turns([c.T.atlas.lift, c.T.atlas.clean], 4200); }); }
function up() { if (st !== 'asked' && st !== 'write' || (size() < 6 && !text)) return; st = 'hang'; want = 1; hang = 1; swing = { x: .5, v: 0 }; spin = 1.9; tie = null; c.snd.play('hookon', { gain: .7 }); c.later(700, () => c.say(c.T.atlas.tie)); }
function tied(k) {
  tie = k; st = 'tied'; c.snd.play(k === 'me' ? 'glass' : 'thread', { gain: .7 }); c.say(c.T.atlas[k]); want = k === 'me' ? 1 : .12; if (k !== 'me') { swing.v += 1.2; } c.trace('talent-atlas', { ink: ink.slice(0, 60).map(s => s.slice(0, 160)), text, nail: k }); c.later(3400, () => { if (st === 'tied') c.turns([c.T.atlas[k], c.T.atlas.small, ...(k === 'me' ? [c.T.atlas.tie] : [c.T.atlas.clean])], 4000); });
}
function wipe() { st = 'write'; ink = []; text = ''; field.value = ''; blank(); hang = 0; tie = null; want = 0; hold = null; c.snd.play('paper', { gain: .5 }); c.turns([c.T.atlas.ask, c.T.stays]); }
// where the hanging card is and how it stands
function pose() { const a = swing.x * .12, m = add(hook, [Math.sin(a) * (CH + .075), 0, -Math.cos(a) * (CH + .075)]), u = [Math.cos(ang) * Math.cos(a), Math.sin(ang), Math.sin(a) * Math.cos(ang)], v = [-Math.sin(a), 0, Math.cos(a)]; return { m, u: norm(u), v, top: add(m, v, CH) }; }
function ofFinger(p, y) {                                   // the point in the room under the finger, on the upright plane at this depth
  const cam = c.cam(), P = cam.proj, W = cam.view, nx = (p.x - .5) * 2, ny = (.5 - p.y) * 2, dx = (nx + P[8]) / P[0], dy = (ny + P[9]) / P[5], d = [W[0] * dx + W[1] * dy - W[2], W[4] * dx + W[5] * dy - W[6], W[8] * dx + W[9] * dy - W[10]], e = cam.eye, k = (y - e[1]) / d[1]; return [e[0] + d[0] * k, y, e[2] + d[2] * k];
}
function line(a, b, sag, l, w = .0011) { const out = [], n = 14, eye = c.cam().eye; let q = a; for (let i = 1; i <= n; i++) { const t = i / n, r = mix(a, b, t); r[2] -= sag * 4 * t * (1 - t); const d = sub(r, q), m = mix(q, r, .5), s = norm(cross(d, sub(eye, m))); out.push(card(m, mul(d, .53), mul(s, w), l)); q = r; } return out; }
const nailAt = p => { let best = '', dist = .055; for (const k of ['paper', 'person', 'me']) { const q = c.at(k), t = bounds(c.box('t' + k)), d = Math.min(Math.hypot((p.x - q[0]) * c.S.asp, p.y - q[1]), inBox(p, c.box('t' + k), .02) ? 0 : 9, Math.hypot((p.x - (t[0] + t[2]) / 2) * c.S.asp, p.y - (t[1] + t[3]) / 2)); if (d < dist) { dist = d; best = k; } } return best; };
export default {
  red: true, plate: () => 'atlas', title: () => 'Talent Atlas',
  enter(ctx) {
    c = ctx; over = false; st = 'write'; ink = []; text = ''; lit = 0; want = 0; stroke = null; quiet = 0; hold = null; hang = 0; ang = 0; spin = 0; swing = { x: 0, v: 0 }; tie = null; fly = null; pad = canvas(720, 340); px = pad.getContext('2d'); blank(); hook = c.pos('hook'); bed = plane([0, 1, 2, 3].map(i => c.pos('card', i))); nails = Object.fromEntries(['paper', 'person', 'me'].map(k => [k, c.pos(k)])); const h = c.here + 'sounds/';
    c.snd.have({ knock: h + 'knock.mp3', pencil: h + 'pencil.mp3', hookon: h + 'hookon.mp3', thread: h + 'thread.mp3', glass: h + 'glass.mp3', paper: h + 'paper.mp3' });
    const e = canvas(900, 170), x = e.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, 900, 170); x.fillStyle = '#fff'; x.textAlign = 'center'; x.direction = c.L === 'ar' ? 'rtl' : 'ltr'; let s = 150; x.font = `600 ${s}px ${c.font}`; try { x.letterSpacing = c.L === 'ar' ? '0px' : '10px'; } catch {} while (x.measureText(c.T.atlas.says).width > 860) x.font = `600 ${--s}px ${c.font}`; x.fillText(c.T.atlas.says, 450, 85 + s * .36); says = c.g.colour(e, null, true);
    tags = Object.keys(nails).map(k => { const t = new c.Tape(400, 150); t.say(c.T.atlas.nails[k], true); t.frame(0); return [k, t]; });
    c.sayLabel('Talent Atlas'); c.turns([c.T.atlas.ask, c.T.stays]); const old = c.store.get()['talent-atlas']; if (old) { ink = old.ink || []; text = old.text || ''; dirty = false; tex = boast(c, old); st = 'asked'; up(); if (old.nail) { tie = old.nail; st = 'tied'; spin = 0; want = tie === 'me' ? 1 : .12; c.say(c.T.atlas[tie]); } }
    field = c.field(c.T.atlas.field, null, { on: v => { if (st !== 'write') return; text = v; ink = []; blank(); if (tex) c.g.drop(tex); tex = boast(c, { text }); dirty = false; }, done: () => { asked(); } });       // for keys and readers: type it instead
    c.hand('hang', c.T.atlas.hang, 'card', () => st === 'write' ? (asked(), up()) : st === 'asked' ? up() : wipe()); for (const k of Object.keys(nails)) c.hand(k, c.T.atlas.nails[k], 't' + k, () => { if (st === 'hang' || st === 'tied') tied(k); }); const w = c.works.works?.['talent-atlas']; c.hand('label', `${c.T.ui.open} Talent Atlas`, 'label', null, w?.link || 'https://atlas.mkcloudapp.com');
  },
  leave() { over = true; back?.stop?.(); back = null; c.g.drop(tex); tex = null; c.g.drop(says); },
  down(_, p) {
    const q = c.box('card'); if (inBox(p, q, 0) && !hang) { if (st === 'asked') { hold = { p, up: 0 }; return; } const [u, v] = onQuad(p, q, unit); if (st === 'write' && ink.length < 80) { stroke = [Math.round(u * 1000), Math.round(v * 1000)]; ink.push(stroke); if (text) { text = ''; blank(); } seg(stroke); back = c.snd.play('pencil', { gain: 0, loop: true, exact: true, wet: .1 }); quiet = 0; } return; }
    if (hang) { const o = pose(), s = c.see(o.m), r = Math.hypot((p.x - s[0]) * c.S.asp, p.y - s[1]); if (r < .13) { hold = { thread: 1, p }; if (tie) { tie = null; st = 'hang'; spin = Math.max(spin, 1.2); want = 1; } c.snd.play('thread', { gain: .3, rate: 1.2 }); return; } if (inBox(p, q, 0)) return wipe(); const k = nailAt(p); if (k) return tied(k); }
    c.ring(p.x, p.y, .7); c.snd.play('drip', { gain: .25 });
  },
  move(_, p, held) {
    if (!held) { if (c.fine) c.cursor(st === 'write' && inBox(p, c.box('card'), 0) ? 'crosshair' : st === 'asked' && inBox(p, c.box('card'), 0) || hang && nailAt(p) ? 'grab' : ''); return; }
    if (stroke) { const [u, v] = onQuad(p, c.box('card'), unit), a = Math.round(c.clamp(u, .005, .995) * 1000), b = Math.round(c.clamp(v, .02, .98) * 1000), n = stroke.length, d = Math.hypot(a - stroke[n - 2], b - stroke[n - 1]); if (d > 5) { stroke.push(a, b); seg(stroke); back?.set(Math.min(.8, d / 60), .02); } quiet = 0; return; }
    if (hold) hold.p = p;
  },
  up(_, p) {
    if (stroke) { stroke = null; back?.stop(.05); back = null; quiet = 0; return; } if (!hold) return; if (hold.thread) { const k = nailAt(p); if (k) tied(k); hold = null; return; }
    const m = ofFinger(p, hook[1]), near = len(sub(m, hook)) < .26 || p.y < c.at('card')[1] - .06; hold = null; if (near) up(); else { c.snd.play('paper', { gain: .3 }); if (p.tap) up(); }
  },
  touch: () => { const b = bounds(c.box('card')); return st === 'write' && !ink.length && !text ? [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2, (b[2] - b[0]) * c.S.asp * .6] : null; },
  frame(_, dt, t) {
    if (st === 'write' && !stroke && size() >= 14) { quiet += dt; if (quiet > 1.25) asked(); } lit += (want * (.88 + .12 * Math.sin(t * 2.1)) - lit) * (1 - Math.exp(-dt * 9)); c.S.ember = lit * 1.5; if (dirty) { tex = c.g.colour(pad, tex, true); dirty = false; }
    if (hang) { hang = Math.min(1, hang + dt * 3); swing.v += (-swing.x * 26 - swing.v * .9) * dt; swing.x += swing.v * dt; if (tie && tie !== 'me') { const to = Math.round(ang / 6.2832) * 6.2832; ang += (to - ang) * (1 - Math.exp(-dt * 5)); spin = 0; } else { spin += ((tie === 'me' ? 2.4 : 1.1) - spin) * dt * .8; ang += spin * dt * (c.quiet ? .2 : 1); } }
  },
  draw(_, t) {
    const g = c.g, cam = c.cam(); if (lit > .01) g.decal(says, c.box('says'), { light: true, tint: [5.2 * lit, .05 * lit, .07 * lit] }); for (const [k, x] of tags) c.stick(x, c.box('t' + k), 2.6);
    if (!hang && !(hold && !hold.thread)) { if (tex) g.decal(tex, c.box('card')); return; } if (!tex) return;
    let m, u, v, top; if (hang) ({ m, u, v, top } = pose()); else { const a = ofFinger(hold.p, bed.m[1] + .03), k = c.clamp((a[2] - bed.m[2]) / .12); m = add(a, [0, 0, 1], .01); u = norm(bed.u); v = norm(mix(norm(bed.v), [0, 0, 1], k)); }
    const n0 = cross(u, v), eye = sub(cam.eye, m), f = n0[0] * eye[0] + n0[1] * eye[1] + n0[2] * eye[2] > 0 ? 1 : -1, l = mul(c.lit(m, mul(n0, f), 1), 1).map((x, i) => x + (hang ? lit * [.10, .001, .001][i] : 0)), red = c.lit(m, [0, -1, 0], .8);
    g.cards(soft(g), cam, [card([m[0], m[1] - .02, .038], [CW * 1.2 * Math.max(.3, Math.abs(u[0])), 0, 0], [0, .07, 0], [0, 0, 0], .5)]); if (hang) { g.cards(white(g), cam, line(hook, top, 0, [red[0] * .8 + .05, .004, .004], .0010)); g.cards(white(g), cam, [card(add(top, v, .004), mul(u, .012), mul(v, .007), mul(l, .35))]); }
    const back_ = f < 0; g.cards(tex, cam, [card(m, mul(u, back_ ? -CW : CW), mul(v, CH), mul(l, back_ ? .5 : 1), 1, back_ ? [.002, .002, .004, .004] : [0, 0, 1, 1])]);
    const from = add(add(m, u, CW * .9), v, -CH * .8), bright = [Math.max(.35, red[0] * 2.6), .005, .006]; if (hold?.thread) g.cards(white(g), cam, line(from, ofFinger(hold.p, nails.paper[1]), .01, bright, .0013)); else if (tie) g.cards(white(g), cam, line(from, nails[tie], tie === 'me' ? .10 : .008, bright, .0013));
  },
  get state() { return { st, n: size(), lit, tie, ang, hang, text }; }, _write: s => { text = s; if (tex) c.g.drop(tex); tex = boast(c, { text }); asked(); }, _up: up, _tie: tied,
};
