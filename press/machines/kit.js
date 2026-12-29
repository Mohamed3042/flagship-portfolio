// Small tools the machines share: vectors, planes in the room of the plate, hits, little pictures drawn by the page.
export const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len = a => Math.hypot(...a), norm = a => mul(a, 1 / (len(a) || 1)), mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
// four corners in the room (top left, top right, bottom right, bottom left) -> a flat ground: at(x, y, z) with x, y in -1..1 and z in metres off it
export function plane(q) { const [a, b, d, e] = q, m = mul(add(add(a, b), add(d, e)), .25), u = mul(sub(b, a), .5), v = mul(sub(a, e), .5), n = norm(cross(u, v)); return { m, u, v, n, w: len(u), h: len(v), at: (x, y, z = 0) => add(add(add(m, u, x), v, y), n, z) }; }
export const inside = (p, q) => { let r = false; for (let i = 0, j = q.length - 1; i < q.length; j = i++) if ((q[i][1] > p.y) !== (q[j][1] > p.y) && p.x < (q[j][0] - q[i][0]) * (p.y - q[i][1]) / (q[j][1] - q[i][1]) + q[i][0]) r = !r; return r; };
export const bounds = q => { const x = q.map(v => v[0]), y = q.map(v => v[1]); return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)]; };
export const inBox = (p, q, m = .01) => { const b = bounds(q); return p.x > b[0] - m && p.x < b[2] + m && p.y > b[1] - m * 1.6 && p.y < b[3] + m * 1.6; };
// where on a plate quad (0..1 from its top left) a finger is
export function onQuad(p, q, unit) { const m = unit(q), a = m[0] * p.x + m[3] * p.y + m[6], b = m[1] * p.x + m[4] * p.y + m[7], w = m[2] * p.x + m[5] * p.y + m[8]; return [a / w, b / w]; }
export const canvas = (w, h) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return e; };
export const seeded = s => () => { s |= 0; s = s + 0x6d2b79f5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const spring = (s, to, dt, k = 120, d = 14) => { s.v += ((to - s.x) * k - s.v * d) * dt; s.x += s.v * dt; return s.x; };
// one card for engine.cards: middle, half width, half height (all in the room), light, piece of the picture
export const card = (m, u, v, l, a = 1, t = [0, 0, 1, 1]) => [...m, ...u, ...v, ...t, l[0], l[1], l[2], a];
// a soft round shadow and a soft light, drawn once
let sh, li; export const soft = g => sh ||= (() => { const e = canvas(64, 64), x = e.getContext('2d'), d = x.createRadialGradient(32, 32, 0, 32, 32, 32); d.addColorStop(0, 'rgba(0,0,0,1)'); d.addColorStop(.5, 'rgba(0,0,0,.5)'); d.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = d; x.fillRect(0, 0, 64, 64); return g.colour(e, null, true); })();
export const white = g => li ||= (() => { const e = canvas(4, 4), x = e.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 4, 4); return g.colour(e, null, false); })();
// the middle light of a picture (linear); how much of it a dark room can bear; the light it throws: red stays pure red, everything else is a cold white
export const mean = e => { const k = canvas(8, 5), x = k.getContext('2d', { willReadFrequently: true }); x.drawImage(e, 0, 0, 8, 5); const d = x.getImageData(0, 0, 8, 5).data, o = [0, 0, 0]; for (let i = 0; i < d.length; i++) if (i % 4 < 3) o[i % 4] += (d[i] / 255) ** 2 / 40; return o; };
export const bear = (m, to = .20, lo = .34, hi = 1) => m ? Math.min(hi, Math.max(lo, to / (.25 * m[0] + .6 * m[1] + .15 * m[2] + .001))) : hi;
export const cast = m => { const b = Math.max(.02, ...m), c = m.map(v => v / b); return c[0] > .99 && Math.max(c[1], c[2]) < .42 ? [1, .012, .016] : mix(c, [.80, .90, 1], .72); };
export async function dusky(g, list, tries = 5) { let best = null, low = 9; for (let i = 0; i < tries && list.length; i++) { const w = list[Math.floor(Math.random() * list.length)], t = await image(g, w.poster), m = t?.mean ? .25 * t.mean[0] + .6 * t.mean[1] + .15 * t.mean[2] : 8; if (m < low) { low = m; best = w; } if (low < .09) break; } return best || list[0]; }
let bk; export const black = g => bk ||= (() => { const e = canvas(4, 4), x = e.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, 4, 4); return g.colour(e, null, false); })();
// a picture from the net as a texture (null when it cannot be had)
const seen = new Map(); export function image(g, url) { if (!url) return Promise.resolve(null); if (!seen.has(url)) seen.set(url, new Promise(y => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => { try { const k = Math.min(1, 960 / i.width), e = canvas(Math.round(i.width * k), Math.round(i.height * k)); e.getContext('2d').drawImage(i, 0, 0, e.width, e.height); y(Object.assign(g.colour(e, null, true), { asp: i.width / i.height, mean: mean(e) })); } catch { y(null); } }; i.onerror = () => y(null); i.src = url; })); return seen.get(url); }
// the part of a picture that fills a frame of this shape
export const cover = (asp, want) => asp > want ? [(1 - want / asp) / 2, 0, want / asp, 1] : [0, (1 - asp / want) / 2, 1, asp / want];
// a film as a texture: quiet, small, in the page
export function film(g, url, o = {}) {
  const v = document.createElement('video'); v.crossOrigin = 'anonymous'; v.playsInline = true; v.muted = o.muted !== false; v.loop = o.loop !== false; v.preload = 'auto'; v.setAttribute('playsinline', ''); if (o.start) v.addEventListener('loadedmetadata', () => { try { v.currentTime = o.start; } catch {} }, { once: true }); v.src = url; let tex = null, fresh = true, bad = false; v.addEventListener('error', () => { bad = true; o.bad?.(); }); const k = document.createElement('canvas'), kx = k.getContext('2d', { willReadFrequently: true }); k.width = 8; k.height = 5; let n = 0;
  if (v.requestVideoFrameCallback) { fresh = false; const f = () => { fresh = true; v.requestVideoFrameCallback(f); }; v.requestVideoFrameCallback(f); }
  const self = { v, get bad() { return bad; }, get asp() { return (v.videoWidth || 16) / (v.videoHeight || 9); }, mean: [.3, .3, .3], get tex() { return tex; },
    pull() { if (v.readyState < 2 || bad) return tex; if (fresh || !v.requestVideoFrameCallback) { try { tex = g.colour(v, tex, false); if (n++ % 6 === 0) { kx.drawImage(v, 0, 0, 8, 5); const d = kx.getImageData(0, 0, 8, 5).data; let r = 0, q = 0, b = 0; for (let i = 0; i < d.length; i += 4) { r += (d[i] / 255) ** 2; q += (d[i + 1] / 255) ** 2; b += (d[i + 2] / 255) ** 2; } self.mean = [r / 40, q / 40, b / 40]; } } catch { bad = true; } fresh = false; } return tex; },
    play() { return v.play().then(() => true, () => { v.muted = true; return v.play().then(() => true, () => false); }); }, stop() { v.pause(); v.removeAttribute('src'); v.load(); g.drop(tex); tex = null; } }; return self;
}
