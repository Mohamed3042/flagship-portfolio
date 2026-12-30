// MK Cinema. An iron lung with a window. It breathes; when you hold its lid (or your own breath, if you let it listen) it stops, and a film lights the bench.
import { bounds, inBox, canvas, cover, film, image, seeded, dusky, bear, cast, black } from './kit.js';
let c, st, level, air, held, ears, vid, list, pick, secs, best, glow, dial, dx, dtex, need, quietFor, heard, breathT, over, noise, still, fillT;
const byMic = () => ears && c.snd.mic.on, silent = () => byMic() ? noise < .16 : held;
const pool = () => { const all = c.works.films?.map(i => c.works.works[i]).filter(w => w.loop && !w.tall) || [], own = all.filter(w => w.kind === 'film' && !/^(mk|talent-atlas|pop)-/.test(w.id)); return own.length > 4 ? own : all; };      // the films that stand for themselves first
async function next() { const p = pool(); if (!p.length || over) return; const w = await dusky(c.g, p.filter(x => x !== pick)); if (over || st === 'on' && pick) return; pick = w || p[0]; vid?.stop(); const my = pick; vid = film(c.g, pick.loop, { bad() { if (pick === my && !over) c.later(300, next); } }); still = null; image(c.g, pick.poster).then(t => { if (pick === my) still = t; }); }
function face() {                                           // the gauge: how loud you are, or how full the lung is
  const w = 256, a0 = Math.PI * .8, a1 = Math.PI * 2.2, v = byMic() ? Math.min(1, noise * 1.6) : air; dx.fillStyle = '#fff'; dx.fillRect(0, 0, w, w); dx.strokeStyle = '#161212'; dx.lineWidth = 3; for (let i = 0; i <= 20; i++) { const a = a0 + (a1 - a0) * i / 20, r = i % 5 ? 98 : 88; dx.lineWidth = i % 5 ? 2 : 5; dx.beginPath(); dx.moveTo(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); dx.lineTo(128 + Math.cos(a) * 108, 128 + Math.sin(a) * 108); dx.stroke(); }
  dx.fillStyle = '#161212'; dx.font = `600 54px ${c.font}`; dx.textAlign = 'center'; dx.fillText(secs > 0 ? String(Math.floor(secs)) : '', 128, 208); const a = a0 + (a1 - a0) * v; dx.lineCap = 'round'; dx.lineWidth = 7; dx.beginPath(); dx.moveTo(128 - Math.cos(a) * 22, 128 - Math.sin(a) * 22); dx.lineTo(128 + Math.cos(a) * 90, 128 + Math.sin(a) * 90); dx.stroke(); dx.beginPath(); dx.arc(128, 128, 11, 0, 7); dx.fill(); dtex = c.g.colour(dial, dtex, true);
}
const ask = () => c.fine ? [c.T.cinema.askMouse] : [c.T.cinema.ask, c.T.cinema.breath];      // the phone reads it in two steps: 15 px letters have no room for both
function on() { if (st === 'on' || !pick) return; st = 'on'; secs = 0; vid?.play(); c.snd.play('valve', { gain: .7 }); c.say(c.T.cinema.on); }
function off() {
  if (st !== 'on') return; st = 'off'; vid?.v.pause(); const s = Math.floor(secs); c.snd.play('exhale', { gain: .8 }); if (s >= 2) { const top = s > best; best = Math.max(best, s); c.trace('mk-cinema', { s: best, id: pick.id }); c.say(top ? c.T.cinema.best(s) : c.T.cinema.off(s)); } c.later(2600, () => { if (st === 'off') { st = 'rest'; secs = 0; next(); c.turns([...(byMic() ? [c.T.cinema.listening] : ask()), c.T.cinema.small]); } });
}
async function listen() { if (byMic()) { ears = false; c.snd.mic.close(); c.turns(ask()); return; } ears = true; const ok = await c.snd.mic.open(); if (over) return c.snd.mic.close(); if (!ok) { ears = false; c.say(c.T.cinema.no); return; } noise = .5; c.turns([c.T.cinema.listening, c.T.stays]); }
const lid = p => { const f = c.plate_.parts.lung?.crop, b = f ? [f[0], f[1], f[0] + f[2], f[1] + f[3]] : bounds([c.at('lung'), c.at('lung', 1)]); return p.x > b[0] - .02 && p.x < b[2] + .02 && p.y > b[1] - .03 && p.y < b[3] + .02; };
export default {
  plate: () => 'cinema', title: () => 'MK Cinema',
  enter(ctx) {
    c = ctx; over = false; st = 'rest'; level = .5; air = .5; held = false; ears = false; secs = 0; best = c.store.get()['mk-cinema']?.s || 0; glow = 0; noise = 0; quietFor = 0; breathT = 0; heard = 0; need = 1.1; vid = null; pick = null; dial = canvas(256, 256); dx = dial.getContext('2d'); dtex = null; const h = c.here + 'sounds/';
    c.snd.have({ inhale: h + 'inhale.mp3', exhale: h + 'exhale.mp3', valve: h + 'valve.mp3', leather: h + 'leather.mp3' }); c.sayLabel('MK Cinema'); c.turns([...ask(), c.T.cinema.mic]); next(); face();
    c.hand('lung', c.T.cinema.lid, () => { const b = bounds([c.at('lung'), c.at('lung', 1)]), r = .10; return [[b[0] - r / c.S.asp, b[1] - r], [b[0] + r / c.S.asp, b[1] + r]]; }, () => { held = !held; }); c.hand('gauge', c.T.cinema.gauge, 'gauge', listen); const w = c.works.works?.['mk-cinema']; c.hand('label', `${c.T.ui.open} MK Cinema`, 'label', null, w?.link || 'https://mohamed3042.github.io/mk-cinema/?demo');
  },
  works() { if (!pick) next(); }, leave() { over = true; vid?.stop(); vid = null; },
  down(_, p) { if (inBox(p, c.box('gauge'), .015)) return listen(); if (lid(p)) { held = true; c.snd.play('leather', { gain: .5 }); return; } c.ring(p.x, p.y, .7); c.snd.play('drip', { gain: .25 }); },
  move(_, p, on_) { if (!on_ && c.fine) c.cursor(lid(p) ? 'grab' : inBox(p, c.box('gauge'), .015) ? 'pointer' : ''); }, up() { held = false; },
  key(_, e) { if (e.key === ' ' && document.activeElement === document.body) { e.preventDefault(); held = true; if (!this.k) { this.k = true; addEventListener('keyup', () => { held = false; this.k = false; }, { once: true }); } } },
  touch: () => st === 'rest' ? [...c.at('lung'), c.tall ? .11 : .14] : null,
  frame(_, dt, t) {
    if (byMic()) noise += (Math.min(1, c.snd.mic.level * 9) - noise) * .2; const s = silent(); quietFor = s ? quietFor + dt : 0; if (s && quietFor > need && st === 'rest') on(); if (!s && st === 'on') off(); if (st === 'on') secs += dt;
    // breathing: in, out, rest. While it is held the air stays where it is
    if (!s) { breathT += dt / 4.6; const p = breathT % 1, to = p < .38 ? .5 - .5 * Math.cos(p / .38 * Math.PI) : p < .84 ? .5 + .5 * Math.cos((p - .38) / .46 * Math.PI) : 0; air += (to - air) * (1 - Math.exp(-dt * 7)); const k = p < .38 ? 1 : 2; if (k !== heard) { heard = k; if (st === 'rest') c.snd.play(k === 1 ? 'inhale' : 'exhale', { gain: k === 1 ? .28 : .34, wet: .5 }); } } else air += Math.sin(t * 27) * .0016 * Math.min(1, secs / 12);
    glow += ((st === 'on' ? 1 : 0) - glow) * (1 - Math.exp(-dt * (st === 'on' ? 2.2 : 5))); const m = vid?.mean || [.3, .3, .3], mx = Math.max(.02, ...m), k = glow * Math.min(1.8, .5 + mx * 2.2); c.S.ember = k * 1.5; const e = bear(m, .26, .4, 1.15); this.ex = c.lerp(this.ex ?? e, e, Math.min(1, dt * 3)); this.tint = cast(m); c.S.red = c.lerp(c.S.red, 1 - .62 * glow, dt * 3); face(); if (st === 'on' && secs > 6) c.eye.tz = Math.min(c.tall ? 1.35 : 1.22, 1 + (secs - 6) * .012); else c.eye.tz = 1; if (c.eye.tz > 1.001) { const w = c.at('window'); c.eye.tx = c.lerp(.5, w[0], .7); c.eye.ty = c.lerp(.5, w[1], .7); } else c.eye.tx = c.eye.ty = .5;
  },
  under() { const p = c.plate_, f = p.parts.lung; c.g.plate(p.a, { emberTint: this.tint }); if (f) { const n = f.tex.length - 1, i = c.clamp(air, 0, .9999) * n, a = Math.floor(i); c.g.plate(f.tex[a], { crop: f.crop, b: f.tex[a + 1], mix: i - a, emberTint: this.tint }); } },
  draw(_, t) { const g = c.g; g.decal(dtex, c.box('gauge')); const x = st === 'on' || glow > .02 ? vid?.pull() || still : null; if (x) { const a = vid?.tex === x ? vid.asp : x.asp || 16 / 9; const k = 1.25 * glow * (this.ex ?? 1); const q = c.box('screen'), M = [0, 1].map(i => q.reduce((s, p) => s + p[i], 0) / 4), wide = q.map(p => [M[0] + (p[0] - M[0]) * 1.07, M[1] + (p[1] - M[1]) * 1.07]); g.decal(black(g), wide, { round: .035, alpha: .93 * Math.min(1, glow * 1.4) }); g.decal(x, wide, { light: true, round: .035, tint: [k, k, k], uv: cover(a, 1) }); } },
  get state() { return { st, air, secs, glow, id: pick?.id, held, noise, ears }; }, _hold(v) { held = v; },
};
