// The World, as a door. It is heavier than you: it moves only while you push, and falls shut when you stop. Behind it is only light, then the World itself.
import { bounds, inBox, seeded } from './kit.js';
let c, st, x, v, push, last, far, creak, over, said, link, dust, rnd, gone;
export default {
  red: true, plate: () => 'door', title: () => c?.L === 'ar' ? 'العالم' : 'The World',
  enter(ctx) {
    c = ctx; over = false; st = 'shut'; x = 0; v = 0; push = 0; last = null; far = 0; said = 0; gone = 0; creak = null; rnd = seeded(2); dust = Array.from({ length: 46 }, () => [rnd(), rnd(), rnd(), rnd()]); const h = c.here + 'sounds/'; c.snd.have({ creak: h + 'creak.mp3', thud: h + 'thud.mp3', knock: h + 'knock.mp3', wind: h + 'storm.mp3' });
    const w = c.works.works?.['the-world']; link = w?.link || 'https://mohamed3042.github.io/flagship-portfolio/en/world'; if (c.L === 'ar') link = link.replace('/en/world', '/ar/world'); if (/\/flagship-portfolio\//.test(location.pathname)) link = link.replace(/^https:\/\/mohamed3042\.github\.io/, '');
    c.sayLabel(w?.title || (c.L === 'ar' ? 'العالم' : 'The World')); c.turns([c.T.door.push]); c.S.tint.ember = [.80, .92, 1.06]; c.hand('leaf', c.T.door.leaf, 'leaf', () => { this.auto = 1; }); c.hand('label', `${c.T.ui.open} ${w?.title || 'The World'}`, 'label', null, link);
  },
  leave() { over = true; creak?.stop(.1); creak = null; c.S.tint.ember = [1, .012, .014]; this.auto = 0; },
  down(_, p) { if (inBox(p, c.box('leaf'), .03)) { push = 1; last = p; far = 0; if (x < .02) c.snd.play('knock', { gain: .5, rate: .7 }); } else { c.ring(p.x, p.y, .7); c.snd.play('drip', { gain: .25 }); } },
  move(_, p, on) { if (!on) { if (c.fine) c.cursor(inBox(p, c.box('leaf'), .02) ? 'grab' : ''); return; } if (push && last) { far = Math.min(1, far + Math.hypot(p.x - last.x, p.y - last.y) * 1.5); last = p; } }, up() { push = 0; last = null; },
  key(_, e) { if ((e.key === ' ' || e.key === 'ArrowUp') && document.activeElement === document.body) { e.preventDefault(); push = 1; if (!this.k) { this.k = 1; addEventListener('keyup', () => { push = 0; this.k = 0; }, { once: true }); } } },
  wheel(_, e) { if (e.deltaY) { v += Math.min(.05, Math.abs(e.deltaY) * .0004); } },
  touch: () => { const b = bounds(c.box('leaf')); return x < .1 && !gone ? [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2, (b[3] - b[1]) * .55] : null; }, show() { v += .34; },      // a crack of light, then it falls shut
  frame(_, dt, t) {
    if (gone) { gone += dt; c.S.ember = 1.6 + gone * 7; c.eye.tz = 1 + gone * 1.5; const l = bounds(c.box('leaf')); c.eye.tx = c.lerp(.5, (l[0] + l[2]) / 2, Math.min(1, gone)); c.eye.ty = c.lerp(.5, (l[1] + l[3]) / 2, Math.min(1, gone)); return; }
    const f = (push ? .19 + far * .16 : 0) + (this.auto ? .30 : 0); v += (f - .115 * Math.min(1, x * 9) - v * 1.9) * dt * (push || this.auto ? 1 : 1.5); far *= Math.exp(-dt * .9); x += v * dt * 1.7; if (x < 0) { if (v < -.05) { c.snd.play('thud', { gain: Math.min(1, -v * 4), wet: .7 }); c.eye.sy = .004; if (said === 1) { c.say(c.T.door.back); said = 0; } } x = 0; v = 0; } c.eye.sy *= Math.exp(-dt * 12);
    if (x > .02 && !creak) { creak = c.snd.loop('creak', { gain: 0, wet: .5 }); } creak?.set(Math.min(.8, Math.abs(v) * 4)); creak?.speed(.7 + Math.min(.5, Math.abs(v) * 1.6)); if (push && x > .16 && said === 0) { said = 1; c.say(c.T.door.more); } if (x > .9 && !gone) { gone = .001; st = 'open'; creak?.set(0); c.say(c.T.door.go, true); c.trace('the-world', { open: true }); c.snd.play('thud', { gain: .7, rate: .7, wet: 1 }); setTimeout(() => { if (!over) location.href = link; }, c.quiet ? 200 : 1050); }
    c.S.ember = .5 + x * 1.15 + Math.sin(t * 2.3) * .02 * x; c.S.red = 1 - x * .35; c.eye.tz = 1 + x * .10;
  },
  under() { const p = c.plate_, f = p.parts.leaf; c.g.plate(p.a); if (f) { const n = f.tex.length - 1, i = c.clamp(x, 0, .9999) * n, a = Math.floor(i); c.g.plate(f.tex[a], { crop: f.crop, b: f.tex[a + 1], mix: i - a }); } },
  draw(_, t) { if (x < .03) return; const b = bounds(c.box('leaf')), l = dust.map(d => { const u = ((d[0] + t * .013 * (d[2] - .4)) % 1 + 1) % 1, w = ((d[1] - t * .02 * d[3]) % 1 + 1) % 1; return [b[2] + (b[0] - b[2]) * u * x * 1.1 - .01, b[1] + (b[3] - b[1]) * w, .0016 + d[3] * .0014, .8, .92, 1, x * .8 * (.5 + .5 * Math.sin(t * d[2] * 2 + d[0] * 9))]; }); c.g.dots(l); },
  get state() { return { st, x, v, push, link }; }, _push(on) { push = on ? 1 : 0; if (on) far = 1; },
};
