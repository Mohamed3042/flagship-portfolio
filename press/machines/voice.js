// MK Voice. You press the microphone into its springs and say a word. The word is cut into the wax, and something else says it back.
import { being, trim, line } from '../being.js';
const N = 1024, WHO = ['swarm', 'beast', 'train', 'storm'], HOW = { swarm: { rate: 1, hiss: .18 }, beast: { rate: .8, hiss: .30, sharp: .02 }, train: { rate: .9, hiss: .2 }, storm: { rate: 1.1, hiss: .34, sharp: .016 } };
let c, st, word, who, wax, wx, tex, turn, spin, level, press, cut, play, t0, t1, out, knocks, pend, over, dirty;
const mid = () => c.at('mic'), rad = () => { const a = mid(), b = c.at('mic', 1); return Math.hypot((b[0] - a[0]) * c.S.asp, b[1] - a[1]); };
const near = p => { const a = mid(); return Math.hypot((p.x - a[0]) * c.S.asp, p.y - a[1]) < rad() * 1.12; };
const inBox = (p, n, m = .015) => { const q = c.box(n), xs = q.map(v => v[0]), ys = q.map(v => v[1]); return p.x > Math.min(...xs) - m && p.x < Math.max(...xs) + m && p.y > Math.min(...ys) - m * 2 && p.y < Math.max(...ys) + m * 2; };

// the wax: white is untouched, dark is cut; x runs along the cylinder, y round it
function blank() { wx.fillStyle = '#fff'; wx.fillRect(0, 0, 512, N); dirty = true; }
function groove(at, v) { const y = Math.floor(((at % 1) + 1) % 1 * N), w = 10 + v * 190; const g = wx.createLinearGradient(256 - w, 0, 256 + w, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.12, 'rgba(0,0,0,.92)'); g.addColorStop(.88, 'rgba(0,0,0,.92)'); g.addColorStop(1, 'rgba(0,0,0,0)'); wx.fillStyle = '#fff'; wx.fillRect(0, y, 512, 7); wx.fillStyle = g; wx.fillRect(256 - w, y, w * 2, 4); dirty = true; }

async function listen(held) {
  c.S.ember = 1; const ok = await c.snd.mic.open(); if (over) return c.snd.mic.close();
  if (!ok) { st = 'knock'; knocks = []; c.say(c.T.voice.no); return; }
  st = 'hear'; t0 = performance.now(); t1 = 0; cut = turn; blank(); c.snd.mic.record(); c.say(c.T.voice.hear); if (!held()) pend = true;
}
async function heard() {
  if (st !== 'hear') return; st = 'think'; const x = trim(c.snd.mic.taken(), c.snd.rate()); c.snd.mic.close();
  if (!x) { st = 'rest'; c.S.ember = 0; c.say(c.T.voice.none); return; } word = x.slice(0, c.snd.rate() * 4); word.knock = false; await speak(0);
}
async function knocked() {
  st = 'think'; const sr = c.snd.rate(), s = await c.snd.samples('knock'), n = Math.round(((knocks.at(-1).t - knocks[0].t) / 1000 + .5) * sr); word = new Float32Array(n); word.knock = true;
  for (const k of knocks) { const a = Math.round((k.t - knocks[0].t) / 1000 * sr); for (let i = 0; s && i < s.length && a + i < n; i++) word[a + i] += s[i] * k.v; } await speak(0);
}
async function speak(i) {
  who = WHO[i % WHO.length]; st = 'think'; const b = await c.snd.samples(who); if (over) return; if (!b) { st = 'rest'; return; }
  const x = await being(word, b, c.snd.rate(), { ...HOW[who], rest: () => new Promise(y => setTimeout(y)) }); if (over) return;
  const l = line(x, N); blank(); for (let k = 0; k < N; k += 4) groove(k / N, Math.max(l[k], l[k + 1], l[k + 2], l[k + 3])); turn = 0; st = 'say'; c.snd.play('needle', { gain: .5, wet: .15 }); c.say((word.knock ? c.T.voice.knocked : c.T.voice.as)[who]);
  setTimeout(() => { if (over) return; t0 = performance.now(); t1 = x.length / c.snd.rate() * 1000; play = c.snd.start(x, { gain: 1, exact: true, wet: .55, look: true }); setTimeout(() => { if (over || st !== 'say') return; st = 'said'; play = null; c.S.ember = 0; c.trace('mk-voice', { who, knock: !!word.knock, line: [...line(word, 96)].map(v => +v.toFixed(2)) }); setTimeout(() => { if (st === 'said' && !over) c.say(c.T.voice.again); }, 1500); }, t1 + 120); }, 260);
}
const next = () => { if (st === 'said' && word) { c.S.ember = .5; speak(WHO.indexOf(who) + 1); } };

let held = false;
export default {
  red: true, plate: () => 'voice', title: () => 'MK Voice',
  async enter(ctx) {
    c = ctx; over = false; st = 'rest'; word = null; who = 'swarm'; turn = 0; spin = 0; level = 0; press = 0; out = 0; play = null; pend = false; held = false; const h = c.here + 'sounds/';
    c.snd.have({ spring: h + 'spring.mp3', needle: h + 'needle.mp3', knock: h + 'knock.mp3', swarm: h + 'swarm.mp3', beast: h + 'beast.mp3', train: h + 'train.mp3', storm: h + 'storm.mp3' });
    wax = document.createElement('canvas'); wax.width = 512; wax.height = N; wx = wax.getContext('2d'); blank(); const old = c.store.get()['mk-voice']; if (old?.line) old.line.forEach((v, i) => { for (let k = 0; k < N / 96; k += 4) groove((i + k * 96 / N) / 96, v); });
    c.sayLabel('MK Voice'); c.turns([c.T.voice.hold]); const w = c.works.works['mk-voice'];
    c.hand('mic', c.T.voice.mic, () => { const a = mid(), r = rad(); return [[a[0] - r / c.S.asp, a[1] - r], [a[0] + r / c.S.asp, a[1] + r]]; }, () => { if (st === 'rest' || st === 'said') { listen(() => false); } else if (st === 'knock') this.knock(1); else if (st === 'hear') heard(); }).tabIndex = 0;
    c.hand('cyl', c.T.voice.cyl, 'cyl', next); c.hand('label', `${c.T.ui.open} MK Voice`, 'label', null, w?.link || 'https://voice.mkcloudapp.com');
  },
  leave() { over = true; play?.stop?.(); },
  knock(v, x, y) { const t = performance.now(); if (knocks.length && t - knocks.at(-1).t < 60) return; knocks.push({ t, v }); c.snd.play('knock', { gain: v, exact: true, wet: .5 }); c.S.ember = 1; level = v; c.ring(x ?? mid()[0], y ?? mid()[1], .6); if (knocks.length === 1) c.say(c.T.voice.knock); },
  down(_, p) {
    if (st === 'knock') { this.knock(.6 + Math.random() * .4, p.x, p.y); return; }
    if (near(p) && (st === 'rest' || st === 'said')) { held = true; press = Math.max(press, .3); c.snd.play('spring', { gain: .5, wet: .2 }); listen(() => held); } else if (inBox(p, 'cyl')) next(); else { c.ring(p.x, p.y, .7); c.snd.play('drip', { gain: .25 }); }
  },
  up(_, p) { if (!held) return; held = false; c.snd.play('spring', { gain: .3, rate: 1.2 }); if (st === 'hear' && performance.now() - t0 > 550 && !p.off) setTimeout(heard, 160); else pend = true; },   // a short press: it listens until you stop talking
  key(_, e) { if (e.key === ' ' && document.activeElement === document.body && !e.repeat) { e.preventDefault(); if (st === 'rest' || st === 'said') listen(() => false); else if (st === 'knock') this.knock(1); } },
  touch: () => st === 'rest' || st === 'said' ? [...mid(), rad() * 1.5] : null, show() { this.demo = .55; c.snd.play('spring', { gain: .16, rate: 1.1 }); },      // the microphone sinks into its springs once, by itself
  frame(_, dt, t) {
    this.demo = Math.max(0, (this.demo || 0) - dt); const now = performance.now(); press += ((held || this.demo ? 1 : 0) - press) * (1 - Math.exp(-dt * (held ? 14 : 9)));
    if (st === 'hear') {
      const v = Math.min(1, c.snd.mic.level * 7); level += (v - level) * .5; spin += (.42 - spin) * .1; for (let k = 0; k < 4; k++) groove(turn + spin * dt * k / 4, v); if (v > .10) t1 = now;
      if (pend && t1 && now - t1 > 850) { pend = false; heard(); } else if (now - t0 > 4200 || (!t1 && now - t0 > 3800)) { pend = false; heard(); }
    } else if (st === 'knock') { level *= Math.exp(-dt * 6); if (knocks.length && now - knocks.at(-1).t > 1100 || knocks.length > 14) knocked(); }
    else if (st === 'say') { const v = play ? Math.min(1, play.level() * 3.4) : 0; out += (v - out) * .45; spin = play ? 1000 / t1 : .3; level *= .9; } else { out *= .9; level *= .9; spin *= Math.exp(-dt * 2.5); if (st === 'think') spin = .8; }
    turn += spin * dt; if (st === 'hear' || st === 'say' || st === 'knock') c.S.ember += ((.35 + (st === 'say' ? out : level) * 2.6) - c.S.ember) * .3; else if (st !== 'think') c.S.ember += (.10 + .06 * Math.sin(t * 1.1) - c.S.ember) * .05;
    const a = mid(), r = rad(), h = c.at('horn'), hr = c.at('horn', 1), R = Math.hypot((hr[0] - h[0]) * c.S.asp, hr[1] - h[1]), buzz = level * .0035;
    c.S.push = [{ x: a[0], y: a[1], r: r * .98, core: .56, dx: Math.sin(t * 91) * buzz + press * .0008, dy: Math.cos(t * 77) * buzz + press * .0042, grow: -press * .035 }, { x: h[0], y: h[1], r: R * 1.25, core: .30, dx: 0, dy: 0, grow: out * .05 + Math.sin(t * 63) * out * .012 }];
    c.canvasCursor = st;
  },
  draw() { if (dirty) { tex = c.g.colour(wax, tex, true); dirty = false; } c.g.decal(tex, c.box('cyl'), { cyl: -turn, alpha: .86 }); },
  get state() { return { st, who, level, out, n: word?.length || 0, spin }; }, _speak: x => { word = x; word.knock = false; return speak(0); },
};
