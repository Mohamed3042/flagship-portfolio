// The last picture: the bench with everything you left on it comes out of the roll. You tear it off along the steel teeth, and it is yours.
import { plane, bounds, inBox, card, add, mul, norm, cross, canvas } from './kit.js';
import { ready, paint } from './bench.js';
let c, st, out, tear, held, last, tex, pic, over, bed, drop, sound, made;
async function print() {                                    // the bench is drawn once more, big, without the page round it
  st = 'print'; out = 0; tear = 0; drop = null; c.say(c.T.keep.wait); const p = await c.plate('bench', 'wide'); await p.full; if (over) return; ready(c, false); await new Promise(y => setTimeout(y, 900)); if (over) return; const tall = c.tall, ar = c.L === 'ar', w = tall ? 1200 : 1920, h = tall ? 1800 : 1080, e = canvas(w, h), x = e.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h);
  if (tall) { const shot = c.photo(p, 2400, 1350, t => paint(c, t)); for (const k of [0, 1]) x.drawImage(shot, (ar ? 1 - k : k) * 1200, 392, 1200, 760, 0, k * 772, 1200, 760); } else { const shot = c.photo(p, 1920, 1080, t => paint(c, t)); x.drawImage(shot, 0, 34, 1920, 980, 0, 0, 1920, 980); }      // on a phone the bench is cut in two, one half over the other
  x.fillStyle = '#140f0f'; x.direction = ar ? 'rtl' : 'ltr'; x.font = `600 ${tall ? 62 : 40}px ${c.font}`; x.textAlign = ar ? 'right' : 'left'; x.fillText(c.T.bench.name, ar ? w - 40 : 40, tall ? 1640 : 1044);
  const s = c.store.get(); made = Object.keys(c.T.keep.did).filter(k => s[k] && k !== 'films'); const did = made.map(k => c.T.keep.did[k]).join(ar ? '، ' : ', '); let px = tall ? 40 : 32; if (!tall) x.textAlign = ar ? 'left' : 'right'; x.font = `600 ${px}px ${c.font}`; while (x.measureText(did).width > (tall ? 1120 : 1300) && px > 18) x.font = `600 ${--px}px ${c.font}`; x.fillText(did, (tall ? ar : !ar) ? w - 40 : 40, tall ? 1716 : 1042); pic = e; tex = c.g.colour(e, null, true); st = 'out'; sound = c.snd.play('reel', { gain: .4 }); c.later(1500, () => { st = 'wait'; c.turns([made.length ? c.T.keep.pull : c.T.keep.empty, c.T.keep.pull]); });
}
async function give() {                                     // to his own device, nowhere else
  const b = await new Promise(y => pic.toBlob(y, 'image/jpeg', .93)), f = new File([b], 'bench.jpg', { type: 'image/jpeg' }); if (!c.fine && navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } } const a = document.createElement('a'), u = URL.createObjectURL(b); a.href = u; a.download = 'bench.jpg'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 20000);
}
function off() { if (st !== 'wait') return; st = 'torn'; tear = 1; drop = { x: 0, v: 0, a: 0 }; c.snd.play('rip', { gain: .9 }); c.say(c.T.keep.torn); give(); c.later(2600, () => { if (st === 'torn') c.turns([c.T.keep.torn, c.T.keep.again]); }); }
export default {
  plate: () => 'keep', title: () => c?.T.bench.keep || '',
  enter(ctx) { c = ctx; over = false; tex = null; pic = null; held = false; made = []; bed = plane([0, 1, 2, 3].map(i => c.pos('sheet', i))); const h = c.here + 'sounds/'; c.snd.have({ rip: h + 'rip.mp3', reel: h + 'reel.mp3', paper: h + 'paper.mp3' }); c.sayLabel(c.T.bench.name); c.hand('sheet', c.T.keep.sheet, 'sheet', () => st === 'torn' ? print() : off()); print(); },
  leave() { over = true; c.g.drop(tex); tex = null; },
  down(_, p) { if (st === 'torn') { print(); return; } if (st === 'wait' && inBox(p, c.box('sheet'), .03)) { held = true; last = p; c.snd.play('paper', { gain: .3 }); } else { c.ring(p.x, p.y, .7); c.snd.play('drip', { gain: .25 }); } },
  move(_, p, on) { if (!on) { if (c.fine) c.cursor(inBox(p, c.box('sheet'), .02) ? 'grab' : ''); return; } if (!held || st !== 'wait') return; const d = Math.hypot(p.x - last.x, p.y - last.y), was = tear; tear = Math.min(1, tear + d * (p.y > last.y ? 3 : 1.4)); if (Math.floor(was * 9) !== Math.floor(tear * 9)) c.snd.play('rip', { gain: .5, dur: .14, off: tear * .5 }); last = p; if (tear >= 1) { held = false; off(); } },
  up() { held = false; if (tear > .5) off(); }, frame(_, dt) { if (st === 'out') out = Math.min(1, out + dt / 1.4); if (st === 'wait') { out = 1; if (!held) tear = Math.max(0, tear - dt * .3); } if (drop) { drop.v += 1.6 * dt; drop.x += drop.v * dt; drop.a += dt * .5; } c.S.ember = .5; },
  draw() {
    if (!tex) return; const g = c.g, cam = c.cam(), asp = c.tall ? 2 / 3 : 16 / 9, W = bed.w, H = Math.min(bed.h, W / asp), k = c.ease(out), show = Math.max(.001, k), l = c.lit(bed.m, bed.n, 1.15), topM = add(bed.m, bed.v, 1);
    if (!drop) { const h = H * show, turn = tear * .10, U = norm(bed.u), V = norm(bed.v), u = add(mul(U, Math.cos(turn)), V, -Math.sin(turn)), v = add(mul(V, Math.cos(turn)), U, Math.sin(turn)), m = add(add(topM, v, -h - tear * .012), bed.n, .0012 + tear * .01); g.cards(tex, cam, [card(m, mul(u, W), mul(v, h), l, 1, [0, 1 - show, 1, show])]); }
    else if (drop.x < 1.2) { const U = norm(bed.u), V = norm(bed.v), a = drop.a, u = add(mul(U, Math.cos(a * .3)), V, -Math.sin(a * .3)), v = norm(add(mul(V, Math.cos(a)), bed.n, Math.sin(a))), m = add(add(add(topM, V, -H - drop.x), bed.n, .03 + drop.x * .35), [0, 0, 1], 0); g.cards(tex, cam, [card(m, mul(u, W), mul(v, H), c.lit(m, norm(cross(u, v)), 1.1), 1 - c.clamp((drop.x - .8) / .4))]); }
  },
  get state() { return { st, out, tear, made }; }, _off: off, get _pic() { return pic; },
};
