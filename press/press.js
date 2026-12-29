// The bench. One canvas, one lamp; every work is a machine (machines/*.js) that lies on it. This file is the hand between you and them.
import { open, project } from './gl.js';
import * as snd from './sound.js';
import { T } from './words.js';
import { load as loadWorks } from './works.js';
import { listHTML } from './list.js';

const doc = document, L = doc.documentElement.lang === 'ar' ? 'ar' : 'en', $ = s => doc.querySelector(s), here = new URL('.', import.meta.url).href;
const quiet = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
const canvas = $('#c'), hands = $('#hands'), aloud = $('#aloud'), g = open(canvas);
const lerp = (a, b, k) => a + (b - a) * k, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const MACHINES = { 'mk-voice': 'voice', 'job-orbit': 'orbit', 'talent-atlas': 'atlas', 'mk-farm': 'farm', 'mk-cinema': 'cinema', 'mk-downloader': 'pipes', 'mk-cleaner': 'cleaner', 'the-world': 'door' };
const ROOMS = { films: 'films', drawers: 'drawers', keep: 'keep' };

// ---------- plates: pictures with their own light, and the points on them ----------
const plates = new Map(); let book = {};
const shape = () => { const w = doc.documentElement.clientWidth, h = doc.documentElement.clientHeight; return w / h < .92 ? 'tall' : 'wide'; };
const picture = async u => { const r = await fetch(here + 'plates/' + u); if (!r.ok) throw Error(u); return createImageBitmap(await r.blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }).catch(async () => { const i = new Image(); i.src = here + 'plates/' + u; await i.decode(); return i; }); };
function plate(name, form = shape()) {
  const b = book[name]?.[form] || book[name]?.wide; if (!b) return Promise.reject(Error('no plate ' + name)); const key = name + '/' + (book[name][form] ? form : 'wide'); if (plates.has(key)) return plates.get(key).p;
  // first a tiny one, so that something stands there at once; it grows sharp like a lens. The moving parts come after it, and what is only needed when a work is hidden comes only then (need)
  const ys = Object.entries(b.at || {}).flatMap(([n, q]) => n === 'lamp' ? [] : q.map(p => p[1])), o = { key, asp: b.w / b.h, span: ys.length ? [Math.max(0, Math.min(...ys) - .03), Math.min(1, Math.max(...ys) + .03)] : [0, 1], at: b.at, pos: b.pos || {}, cam: b.cam, parts: {}, a: null, depth: null, need(k) { const p = b.parts?.[k]; if (!p || o.asked.has(k)) return; o.asked.add(k); return Promise.all(p.files.map(picture)).then(l => { if (!o.gone) o.parts[k] = { ...p, tex: l.map(g.grey) }; }).catch(() => o.asked.delete(k)); }, asked: new Set() };
  const put = (k, i) => { if (o.gone) return; const was = o[k]; o[k] = g.grey(i); g.drop(was); }, big = picture(b.file).then(i => { o.sharp = true; put('a', i); }), rest = () => { if (b.depth) picture(b.depth).then(i => put('depth', i), () => {}); for (const k of Object.keys(b.parts || {})) if (!k.startsWith('no-')) o.need(k); };
  o.full = big.then(() => o); o.full.catch(() => { if (!o.a) plates.delete(key); }); o.p = (b.small ? picture(b.small).then(i => { if (!o.sharp) put('a', i); }).catch(() => big) : big).then(() => { rest(); return o; }); plates.set(key, o); o.p.catch(() => plates.delete(key));
  for (const [k, v] of plates) if (plates.size > 6 && v !== now && v !== o && !k.startsWith('bench/')) { plates.delete(k); v.gone = true; g.drop(v.a); g.drop(v.depth); for (const p of Object.values(v.parts)) p.tex.forEach(g.drop); }      // a phone has little memory: the last few places stay, the others are fetched again
  return o.p;
}

// ---------- the eye ----------
const eye = { x: .5, y: .5, z: 1, tx: .5, ty: .5, tz: 1, sx: 0, sy: 0 }, face = L === 'ar' ? "Alexandria, 'Barlow Semi Condensed', sans-serif" : "'Barlow Semi Condensed', Alexandria, sans-serif"; let now = null, cssW = 1, cssH = 1, dpr = 1, res = 1;
function fit() {
  cssW = doc.documentElement.clientWidth; cssH = doc.documentElement.clientHeight; dpr = Math.min(devicePixelRatio || 1, 2); const cap = (fine ? 2560 * 1440 : 900 * 1950) * res, k = Math.min(dpr, Math.sqrt(cap / (cssW * cssH)));
  g.size(Math.round(cssW * k), Math.round(cssH * k)); canvas.style.width = cssW + 'px'; canvas.style.height = cssH + 'px';
}
function look(p) {                                         // cover the screen with the plate. On a low screen (a phone held sideways) everything that is named must stay in sight: the picture moves up, then grows smaller and its sides sink into the dark
  const sa = cssW / cssH, [lo, hi] = p.span, h0 = Math.min(1, p.asp / sa), W = clamp((hi - lo) / h0, 1, 1.4), hh = Math.min(1, h0 * W), mid = hh >= hi - lo ? clamp(.5, hi - hh / 2, lo + hh / 2) : hi - hh / 2;
  const w = Math.min(1, sa / p.asp) * W / eye.z, h = hh / eye.z, x = w >= 1 ? .5 : clamp(eye.x + eye.sx, w / 2, 1 - w / 2), y = clamp(eye.y + eye.sy + (mid - .5) * clamp(2 - eye.z), h / 2, 1 - h / 2); g.S.view = [x, y, w, h]; g.S.asp = p.asp;
}
export const toPlate = (cx, cy) => { const v = g.S.view; return { x: v[0] + (cx / cssW - .5) * v[2], y: v[1] + (cy / cssH - .5) * v[3] }; };
export const toScreen = p => { const v = g.S.view; return [((p[0] - v[0]) / v[2] + .5) * cssW, ((p[1] - v[1]) / v[3] + .5) * cssH]; };

// ---------- the bulb: hot in the middle, deep red at its edge (the render gives a flat disc of light) ----------
let hot = null; function bulb() {
  const L0 = now?.pos?.lamp?.[0], cam = now?.cam; if (!L0 || !cam || now.key.startsWith('bench')) return; const m = [L0[0], L0[1], L0[2] - .020], a = project(cam, m), b = project(cam, [m[0], m[1], m[2] - .037]), r = Math.abs(b[1] - a[1]) * 1.05, rim = project(cam, [L0[0], L0[1] - .18, L0[2]])[1]; if (a[1] + r < rim || a[1] - r > 1 || a[1] < -.1) return;
  hot ||= (() => { const e = doc.createElement('canvas'); e.width = e.height = 128; const x = e.getContext('2d'), d = x.createRadialGradient(64, 60, 0, 64, 64, 63); for (let i = 0; i <= 12; i++) { const t = i / 12, v = Math.round(255 * Math.sqrt(Math.exp(-4.4 * t ** 2.1))); d.addColorStop(t, `rgb(${v},${v},${v})`); } x.fillStyle = d; x.fillRect(0, 0, 128, 128); return g.colour(e, null, false); })();
  const w = r / now.asp; g.decal(hot, [[a[0] - w, a[1] - r], [a[0] + w, a[1] - r], [a[0] + w, a[1] + r], [a[0] - w, a[1] + r]], { round: .012, from: rim });
}

// ---------- embossed tape: the only voice of the page ----------
const FONT = '600 %px ' + face;
class Tape {
  constructor(w = 1280, h = 96, fill = .60) { this.fill = fill; this.c = doc.createElement('canvas'); this.c.width = w; this.c.height = h; this.x = this.c.getContext('2d', { willReadFrequently: false }); this.text = ''; this.n = 0; this.tex = null; this.dirty = true; this.t = 0; }
  say(s, fast) { if (s === this.text) return; this.text = s; this.n = fast || quiet ? s.length : 0; this.dirty = true; this.t = 0; }
  frame(dt) {
    if (this.n < this.text.length) { this.t += dt; const k = L === 'ar' ? .030 : .022; while (this.t > k && this.n < this.text.length) { this.t -= k; this.n++; this.dirty = true; if (this.n % 3 === 1) snd.play('dymo', { gain: .16, rate: 1.25 + Math.random() * .2, wet: .1 }); } }
    if (!this.dirty) return; this.dirty = false; const { c, x } = this, w = c.width, h = c.height, ar = L === 'ar', s = this.text; let px = h * this.fill;
    x.globalAlpha = 1; x.fillStyle = 'rgb(34,34,36)'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgb(58,58,60)'; x.fillRect(0, 0, w, 3); x.fillStyle = 'rgb(16,16,18)'; x.fillRect(0, h - 4, w, 4);
    x.font = FONT.replace('%', px); x.direction = ar ? 'rtl' : 'ltr'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; try { x.letterSpacing = ar ? '0px' : px * .05 + 'px'; } catch {} const m = x.measureText(s).width; if (m > w * .95) { px *= w * .95 / m; x.font = FONT.replace('%', px); }
    x.fillStyle = 'rgb(246,244,240)'; const y = h * (.5 + this.fill * (ar ? .233 : .335));
    if (this.n >= s.length) x.fillText(s, w / 2, y); else { const full = x.measureText(s).width; x.save(); x.beginPath(); const p = full * this.n / Math.max(1, s.length); if (ar) x.rect(w / 2 + full / 2 - p, 0, p + 40, h); else x.rect(w / 2 - full / 2 - 40, 0, p + 40, h); x.clip(); x.fillText(s, w / 2, y); x.restore(); }
    this.tex = g.colour(c, this.tex, true);
  }
}
const tape = new Tape(), label = new Tape(900, 84);
export const GLOW = { tape: 3.2, label: 3.4 };                                                 // how much light the letters have of their own (read.mjs measures them)

// ---------- what a machine may use ----------
const store = { get() { try { return JSON.parse(localStorage.getItem('press-bench') || '{}'); } catch { return {}; } }, put(k, v) { const a = store.get(); if (v == null) delete a[k]; else a[k] = v; try { localStorage.setItem('press-bench', JSON.stringify(a)); } catch {} } };
let words = { order: [], works: {} };
export const c = {
  g, S: g?.S, snd, L, T: T[L], quiet, fine, eye, lerp, clamp, ease, store, Tape, toPlate, toScreen, plate, here,
  get plate_() { return now; }, get tall() { return shape() === 'tall'; }, get works() { return words; },
  at: (n, i = 0) => { const p = now?.at?.[n]; return p ? p[i] : [.5, .5]; }, box: n => now?.at?.[n] || [[.3, .8], [.7, .8], [.7, .85], [.3, .85]],
  say: (s, fast) => { clearInterval(turns); tape.say(s, fast); aloud.textContent = s; }, sayLabel: s => label.say(s, true),
  turns(list, ms = 3200) { c.say(list[0]); let i = 0; turns = setInterval(() => { i++; tape.say(list[i % list.length]); }, ms); },   // two or three lines that take turns until something happens
  later(ms, fn) { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); return t; },                       // forgotten when he goes away
  pos: (n, i = 0) => now?.pos?.[n]?.[i], cam: () => now?.cam, see: p => project(now.cam, p),
  // what the lamps of the Blender scene give a small flat thing at this place (the page's red and cold, as in the plate)
  lit(p, n, k = 1) {
    const L0 = now?.pos?.lamp?.[0] || [0, .3, 1.1], S = g.S; let r = 0, w = 0; for (const [ch, x, y, z, P] of [[0, -.35, 2.15, 1.75, 62], [0, L0[0], L0[1], L0[2] - .08, 11], [0, -3, -.6, 1.1, 16], [1, .8, -1.6, 3, 9], [1, 3.1, 1.3, 1.3, 14], [1, 1.7, -3.1, .95, 7]]) { const a = x - p[0], b = y - p[1], d = z - p[2], q = a * a + b * b + d * d, m = (a * n[0] + b * n[1] + d * n[2]) / Math.sqrt(q); if (m > 0) { const e = P / (9.87 * (q + .05)) * m; if (ch) w += e; else r += e; } }
    r *= S.red * k; w *= S.cold * k; { const q = clamp((r / (w + 1e-5) - .2) / 1.5); w *= 1 - .88 * q * q * (3 - 2 * q); } const o = [0, 1, 2].map(i => r * S.tint.red[i] + w * S.tint.cold[i]), e = clamp(((o[0] - o[1]) / (o[0] + 1e-5) - .22) / .4), h = 1 - .84 * e * e * (3 - 2 * e); return [o[0], o[1] * h, o[2] * h];
  },
  // a real button over a thing, for fingers that look for one, for keyboards and for readers
  hand(name, text, n, fn, href) { const e = doc.createElement(href ? 'a' : 'button'); if (href) { e.href = href; if (/^https?:/.test(href)) { e.target = '_blank'; e.rel = 'noopener'; } } else e.type = 'button'; e.textContent = text; e.dataset.n = name; e.className = 'hand'; e.place = () => { const q = (typeof n === 'function' ? n() : c.box(n)).map(toScreen), xs = q.map(p => p[0]), ys = q.map(p => p[1]), x = Math.min(...xs), y = Math.min(...ys), w = Math.max(...xs) - x, h = Math.max(...ys) - y, mh = Math.max(h, 44); e.style.cssText = `left:${x}px;top:${y - (mh - h) / 2}px;width:${Math.max(w, 44)}px;height:${mh}px`; }; if (fn) e.addEventListener('click', ev => { ev.preventDefault(); fn(ev); }); hands.append(e); return e; },
  go: (r, o) => go(r, o), trace: (id, v) => store.put(id, v), ring: (x, y, k = 1) => { g.S.ring.push({ x, y, r: 0, k, t: 0 }); if (g.S.ring.length > 6) g.S.ring.shift(); },
  // tape on the plate: ink in the light that lies there, and pale letters with a little light of their own. Where the lamp is strong (red) they do not take its colour: red light on them would turn salmon
  // the dark corners of the picture take light away: letters there get as much more, so that all signs read alike
  stick(t, q, k = 1, red = false) { if (!t?.tex) return; g.decal(t.tex, q, { emboss: 1, tint: red ? [.05, .05, .05] : undefined }); { const p = toScreen([(q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2]), a = p[0] / cssW - .5, b = (p[1] / cssH - .5) * .92, e = clamp(((a * a + b * b) * 1.55 - .12) / .5); k /= Math.max(.3, 1 - g.S.vig * e * e * (3 - 2 * e)); } if (k) g.decal(t.tex, q, { light: true, tint: [.155 * k, .150 * k, .143 * k] }); },
  font: face, cursor: k => { canvas.style.cursor = k; }, now: () => clock,
  // a place to type: a real field over the thing (or hidden when box is null); what is typed goes to the machine, nowhere else
  field(name, box, { on, done }) {
    const e = doc.createElement('input'); e.type = 'text'; e.className = 'type'; e.setAttribute('aria-label', name); e.autocomplete = 'off'; e.autocapitalize = 'sentences'; e.spellcheck = false; e.maxLength = 48; e.enterKeyHint = 'done'; e.place = () => { if (!box) { e.style.cssText = 'left:0;top:0;width:1px;height:1px;pointer-events:none'; return; } const q = c.box(box).map(toScreen), xs = q.map(p => p[0]), ys = q.map(p => p[1]), h = Math.max(48, Math.max(...ys) - Math.min(...ys)); e.style.cssText = `left:${Math.min(...xs)}px;top:${(Math.min(...ys) + Math.max(...ys) - h) / 2}px;width:${Math.max(...xs) - Math.min(...xs)}px;height:${h}px`; };
    e.addEventListener('input', () => on?.(e.value)); e.addEventListener('keydown', v => { v.stopPropagation(); if (v.key === 'Enter') { v.preventDefault(); done?.(e.value); } else if (v.key === 'Escape') e.blur(); }); e.addEventListener('focus', lift); e.addEventListener('blur', () => setTimeout(lift, 60)); hands.append(e); return field = e;
  },
  // shaking and tilting: only where the phone allows it, and only asked for by a touch
  may: k => k === 'motion' && 'DeviceMotionEvent' in window && !fine, askMotion() { const D = window.DeviceMotionEvent; if (!fine && D?.requestPermission && !c.asked) { c.asked = true; D.requestPermission().catch(() => {}); } },
  // the picture once more, in a size of its own, without touching what he sees
  photo(p, w, h, draw) {
    const S = g.S, keep = { ...S, shift: [...S.shift] }, old = now, W = g.w, H = g.h, sa = w / h; now = p; Object.assign(S, { view: [.5, .5, Math.min(1, sa / p.asp), Math.min(1, p.asp / sa)], asp: p.asp, shift: [0, 0], push: [], ring: [], glow: [], pool: null, depth: p.depth || null, red: 1.4, cold: .42, ember: .8, exp: 1.1 }); g.size(w, h); g.begin(); g.plate(p.a); draw(clock); g.end(clock);
    const e = doc.createElement('canvas'); e.width = w; e.height = h; e.getContext('2d').drawImage(canvas, 0, 0); Object.assign(S, keep); now = old; g.size(W, H); return e;
  },
  link: w => w?.link || '',
};

// ---------- going from place to place ----------
let field = null; const lift = () => { const v = window.visualViewport, b = $('#bench'); if (!v || !b) return; const kb = doc.activeElement === field && field ? Math.max(0, cssH - v.height - v.offsetTop) : 0; let up = 0; if (kb > 80 && now?.at?.tape) { const y = Math.max(...now.at.tape.map(q => toScreen(q)[1])); up = Math.max(0, y + 26 - (cssH - kb)); } b.style.transform = up ? `translateY(${-up}px)` : ''; }; window.visualViewport?.addEventListener('resize', lift);   // the keyboard of the phone never covers the tape
let scene = null, route = '', moving = null, ticket = 0, turns = 0; const timers = new Set();
const routeNow = () => decodeURIComponent(location.hash.slice(1)) || (shape() === 'tall' && !store.get().seen ? '' : '');
async function sceneFor(r) {
  const [a, b] = r.split('/'); if (!a) return (await import('./machines/bench.js')).default; if (MACHINES[a]) return (await import(`./machines/${MACHINES[a]}.js`)).default; if (ROOMS[a]) return (await import(`./machines/${ROOMS[a]}.js`)).default;
  if (a === 'film') return (await import('./machines/films.js')).default; return (await import('./machines/drawers.js')).default;                        // any other work lies in a drawer, also one that nobody has heard of
}
let leaving = null;                                       // what is left goes on being drawn until the dark closes: its signs keep their words and their colour
export async function go(r, { push = true, from = null } = {}) {
  if (r === route && scene) return; const my = ++ticket; if (push) history.pushState({ in: true }, '', r ? '#' + r : location.pathname + location.search);
  for (const t of timers) clearTimeout(t); timers.clear(); clearInterval(turns); const old = scene, before = now, spot = before?.at?.['go:' + (MACHINES[r.split('/')[0]] || r.split('/')[0])], start = from || (r && spot && [0, 1].map(i => (Math.min(...spot.map(p => p[i])) + Math.max(...spot.map(p => p[i]))) / 2)); hands.replaceChildren(); snd.hush(); try { old?.leave?.(c); } catch (e) { console.warn(e); } snd.mic.close(); if (old) leaving = old; scene = null; route = r;
  const next = sceneFor(r), t0 = performance.now(); moving = { t: 0, x: start?.[0] ?? .5, y: start?.[1] ?? .5, dark: !before, half: false }; if (before) snd.play('push', { gain: .30, rate: .8 });
  try {
    const s = await next, p = await plate(s.plate(r, c)); if (my !== ticket) return; const wait = before ? Math.max(0, (quiet ? 120 : 420) - (performance.now() - t0)) : 0; await new Promise(y => setTimeout(y, wait)); if (my !== ticket) return;
    now = p; g.S.push = []; g.S.swing = null; g.S.pool = null; g.S.ember = 0; g.S.cold = .35; g.S.red = 1; g.S.ring = []; g.S.glow = []; g.S.depth = p.depth || null; Object.assign(eye, { x: .5, y: .5, tx: .5, ty: .5, tz: 1, sx: 0, sy: 0, z: quiet ? 1 : 1.09 }); field = null; lift(); look(p); moving = { t: 0, up: true }; scene = s; leaving = null; tape.say('', true); label.say('', true);
    doc.title = (s.title?.(r, c) || '') + (s.title?.(r, c) ? '. ' : '') + (L === 'ar' ? 'محمد محمود' : 'Mohamed Mahmoud'); doc.body.dataset.at = r ? r.split('/')[0] : 'bench'; $('#back').hidden = !r; await s.enter(c, r); aloud.focus?.({ preventScroll: true });
  } catch (e) { console.error(e); if (my !== ticket) return; if (r) { route = '?'; go('', { push: false }); } else flat(); }
}
addEventListener('popstate', () => go(routeNow(), { push: false })); addEventListener('hashchange', () => { if (routeNow() !== route) go(routeNow(), { push: false }); });
addEventListener('pageshow', e => { if (e.persisted) { last = 0; loop(); } });
export const back = () => { if (route.includes('/') && !history.state?.in) return go(route.split('/')[0] === 'film' ? 'films' : ''); if (history.state?.in) history.back(); else go('', { push: false }), history.replaceState(null, '', location.pathname + location.search); };

// ---------- fingers ----------
const ptr = new Map(); const pt = e => { const p = toPlate(e.clientX, e.clientY); return Object.assign(p, { id: e.pointerId, cx: e.clientX, cy: e.clientY, t: performance.now(), type: e.pointerType }); };
if (g) {
  canvas.addEventListener('pointerdown', e => { if (!scene || e.button > 0) return; const p = pt(e); ptr.set(e.pointerId, { ...p, x0: p.x, y0: p.y, cx0: p.cx, cy0: p.cy, t0: p.t }); try { canvas.setPointerCapture(e.pointerId); } catch {} scene.down?.(c, p); });
  canvas.addEventListener('pointermove', e => { const p = pt(e); c.mouse = p; if (!scene) return; const q = ptr.get(e.pointerId); if (q) { p.dx = p.x - q.x; p.dy = p.y - q.y; Object.assign(q, { x: p.x, y: p.y }); p.x0 = q.x0; p.y0 = q.y0; p.t0 = q.t0; p.far = Math.hypot(p.cx - q.cx0, p.cy - q.cy0); scene.move?.(c, p, true); } else scene.move?.(c, p, false); });
  const up = e => { const q = ptr.get(e.pointerId); ptr.delete(e.pointerId); if (!q || !scene) return; const p = pt(e); Object.assign(p, { x0: q.x0, y0: q.y0, t0: q.t0, far: Math.hypot(p.cx - q.cx0, p.cy - q.cy0), tap: Math.hypot(p.cx - q.cx0, p.cy - q.cy0) < 12 && p.t - q.t0 < 450, off: e.type === 'pointercancel' }); scene.up?.(c, p); };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up); canvas.addEventListener('pointerleave', () => { c.mouse = null; });
  for (const k of ['pointerup', 'click', 'keydown']) addEventListener(k, () => { if (snd.state() !== 'on') snd.wake(); }, { capture: true, passive: true });
  addEventListener('keydown', e => { if (e.key === 'Escape') return back(); if (field && e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey && doc.activeElement !== field) field.focus(); scene?.key?.(c, e); }); addEventListener('wheel', e => { if (scene?.wheel) { e.preventDefault(); scene.wheel(c, e); } }, { passive: false });
  for (const k of ['dragover', 'drop']) addEventListener(k, e => { e.preventDefault(); if (k === 'drop') scene?.drop?.(c, e.dataTransfer); });
  addEventListener('contextmenu', e => { if (e.target === canvas) e.preventDefault(); });
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); cancelAnimationFrame(raf); }); canvas.addEventListener('webglcontextrestored', () => location.reload());
}
const sb = $('#sound'); const showSound = s => { sb.setAttribute('aria-pressed', String(s === 'on')); sb.dataset.s = s; sb.setAttribute('aria-label', T[L].ui[s === 'on' ? 'soundOff' : 'soundOn']); }; snd.onstate(showSound); showSound(snd.state());
sb.addEventListener('click', () => { const on = snd.state() === 'on'; setTimeout(() => snd.set(!on), 0); }); $('#back').addEventListener('click', back);

// ---------- time ----------
let raf = 0, last = 0, clock = 0, slow = 0, count = 0; const lamp = { k: 1, f: 1 };
// the room when nobody touches anything: the lamp hums (one piece laid over the end of the other), now and then a drop falls. Never while the microphone listens
const still = { hum: 0, drop: 3 }; function rest() {
  if (snd.state() !== 'on' || snd.mic.on) return;
  if (clock > still.hum) still.hum = clock + (snd.play('hum', { gain: .055, exact: true, fade: 1.6, wet: 0 }) ? 5.6 : .5);
  if (clock > still.drop) { still.drop = clock + 5 + Math.random() * 9; const x = .15 + Math.random() * .7; if (snd.play('drip', { gain: .05 + Math.random() * .08, rate: .8 + Math.random() * .35, pan: x * 1.6 - .8, wet: 1.4 }) && route === '' && !quiet) c.ring(x, .70 + Math.random() * .1, .45); }
}
function loop(t = performance.now()) {
  cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); if (doc.hidden) { last = 0; return; } const dt = last ? Math.min(.05, (t - last) / 1000) : .016; if (last && scene && !moving) { const ms = t - last; if (ms < 200) { slow = lerp(slow, ms, .04); if (++count > 90 && slow > 24 && res > .4) { res *= .8; count = 0; slow = 16; fit(); } } } last = t; clock += dt;
  if (!now) { g.begin(); g.end(clock); return; }
  if (moving) { moving.t += dt / (quiet ? .2 : moving.up ? .75 : .52); if (moving.t >= 1 && moving.up) moving = null; }
  const m = moving, out = m && !m.up ? ease(clamp(m.t)) : 0, inn = m?.up ? 1 - ease(clamp(m.t)) : 0; if (m && !m.up && !quiet) { eye.tx = lerp(.5, m.x, out); eye.ty = lerp(.5, m.y, out); eye.tz = 1 + out * 1.1; eye.x = eye.tx; eye.y = eye.ty; eye.z = eye.tz; }
  else { const k = 1 - Math.exp(-dt * 5); eye.x = lerp(eye.x, eye.tx, k); eye.y = lerp(eye.y, eye.ty, k); eye.z = lerp(eye.z, eye.tz, k); }
  // alive at rest: the hand of the viewer leans the picture a little; the lamp breathes
  const mx = c.mouse && fine ? c.mouse.cx / cssW - .5 : Math.sin(clock * .23) * .22, my = c.mouse && fine ? c.mouse.cy / cssH - .5 : Math.cos(clock * .19) * .18, ks = 1 - Math.exp(-dt * 3); if (!quiet) { g.S.shift[0] = lerp(g.S.shift[0], mx * .012, ks); g.S.shift[1] = lerp(g.S.shift[1], my * .008, ks); }
  const n = Math.sin(clock * 1.3) * .025 + Math.sin(clock * 3.7 + 1) * .012 + (Math.sin(clock * .41) > .985 ? -.25 * Math.random() : 0); lamp.f = lerp(lamp.f, 1 + (quiet ? 0 : n), .3); g.S.exp = lamp.f * (1 - out * .96) * (1 - inn * .96) * lamp.k;
  for (const r of g.S.ring) { r.t += dt; r.r = r.t * .16; r.k *= Math.exp(-dt * 2.4); } g.S.ring = g.S.ring.filter(r => r.k > .02);
  g.S.depth = now.depth; look(now); try { scene?.frame?.(c, dt, clock); } catch (e) { console.error(e); } look(now); tape.frame(dt); label.frame(dt); rest();
  g.begin(); const s = scene || (leaving?.stays ? leaving : null), red = (scene || leaving)?.red; if (s?.under) s.under(c, clock); else g.plate(now.a); bulb(); s?.draw?.(c, clock); if (now.at?.tape && tape.tex && tape.text && !s?.noTape) c.stick(tape, now.at.tape, GLOW.tape, red); if (now.at?.label && label.tex && label.text) c.stick(label, now.at.label, GLOW.label, red); s?.over?.(c, clock); g.end(clock);
  for (const e of hands.children) e.place?.();
}

// ---------- start ----------
// the plain list always says the same as the bench: what the panel hides is gone here too
const tellAll = () => { const m = $('#list'); if (!m || !words.order.length) return; m.querySelectorAll('section').forEach(e => e.remove()); m.insertAdjacentHTML('beforeend', listHTML(words, L, T[L])); if (doc.body.classList.contains('live')) for (const a of m.querySelectorAll('a')) a.tabIndex = -1; };
const flat = () => { doc.body.classList.add('flat'); doc.body.classList.remove('live'); loadWorks(L).then(w => { words = w; tellAll(); }, () => {}); };
if (!g) flat(); else {
  doc.body.classList.add('live'); fit(); let rs = 0, form = shape(); addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(() => { fit(); if (form !== shape()) { form = shape(); const r = route; route = '?'; scene?.leave?.(c); scene = null; now = null; go(r, { push: false }); } }, 90); });
  (async () => {
    book = await (await fetch(here + 'plates/plates.json')).json(); const w = loadWorks(L); loop(); snd.have({ push: here + 'sounds/push.mp3', dymo: here + 'sounds/dymo.mp3', hum: here + 'sounds/hum.mp3', drip: here + 'sounds/drip.mp3' });
    doc.fonts?.load(FONT.replace('%', 40), L === 'ar' ? 'محمد' : 'Mo').then(() => { tape.dirty = label.dirty = true; }); go(routeNow(), { push: false }); words = await w; scene?.works?.(c); tellAll();
  })().catch(e => { console.error(e); flat(); });
}
window.press = { c, go, get route() { return route; }, get moving() { return !!moving; }, get scene() { return scene; }, snd, tape, eye, get slow() { return slow; }, get res() { return res; }, fast() { lamp.f = 1; } };   // the handle for the checks
