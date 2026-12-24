// MAPS: what the ink has to know about this page before it moves. Made once per layout, from the real DOM.
// 1. words()  every word of the page with its real place, size and font
// 2. print()  those words drawn into a canvas, texel for texel where the browser printed them
// 3. arrive() when the ink reaches every spot: fast along lines of text, slow over blank paper, last at the address

const hash = (x, y) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967295; };
const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y); let u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); const a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };

export function words(root) {
  const out = [], o = root.getBoundingClientRect(), walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), r = document.createRange();
  for (let n; (n = walk.nextNode());) {
    const cs = getComputedStyle(n.parentElement), re = /\S+/g;
    for (let m; (m = re.exec(n.data));) {
      r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
      const b = r.getClientRects()[0]; if (!b || !b.width) continue;
      out.push({ t: m[0], x: b.left - o.left, y: b.top - o.top, w: b.width, h: b.height, em: parseFloat(cs.fontSize), font: `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`, ls: cs.letterSpacing, rtl: cs.direction === "rtl", node: n, i: m.index });
    }
  }
  return out;
}

export function rules(root) {   // the printed lines: under links and above sections
  const o = root.getBoundingClientRect(), out = [];
  for (const a of root.querySelectorAll("a, .foot button")) for (const b of a.getClientRects()) out.push([b.left - o.left, b.bottom - o.top - 1, b.width, 1]);
  for (const s of root.querySelectorAll("section")) { const b = s.getBoundingClientRect(); out.push([b.left - o.left, b.top - o.top, b.width, 1]); }
  return out;
}

export function print(list, lines, W, H, k, ink = "#fff", ground = "#000") {
  const c = document.createElement("canvas"); c.width = Math.round(W * k); c.height = Math.round(H * k);
  const g = c.getContext("2d", { alpha: false, willReadFrequently: false });
  g.fillStyle = ground; g.fillRect(0, 0, c.width, c.height); g.scale(c.width / W, c.height / H); g.fillStyle = ink; g.textBaseline = "alphabetic"; g.fontKerning = "normal";
  for (const w of list) {
    g.font = w.font; g.direction = w.rtl ? "rtl" : "ltr"; g.textAlign = "left"; if ("letterSpacing" in g) g.letterSpacing = w.ls === "normal" ? "0px" : w.ls;
    const m = g.measureText(w.t), up = m.fontBoundingBoxAscent, down = m.fontBoundingBoxDescent;
    w.base = w.y + (w.h - up - down) / 2 + up; g.fillText(w.t, w.x, w.base);
  }
  for (const l of lines) g.fillRect(...l);
  return c;
}

// The first letter: the smallest closed eye of the name. It fills, and then it looks like it closes.
export function firstLetter(nameEl) {
  const n = document.createTreeWalker(nameEl, NodeFilter.SHOW_TEXT).nextNode(), r = document.createRange(), o = nameEl.closest("#page").getBoundingClientRect(), rtl = /[\u0600-\u06ff]/.test(n.data);
  const at = rtl ? 0 : Math.max(0, n.data.search(/[oeadbpqg]/)); r.setStart(n, at); r.setEnd(n, at + 1);
  const b = r.getBoundingClientRect(), letters = [];
  if (!rtl) for (let i = 0; i < n.data.length; i++) { r.setStart(n, i); r.setEnd(n, i + 1); const c = r.getBoundingClientRect(); letters.push([c.left - o.left, c.right - o.left]); }
  r.selectNodeContents(nameEl); const a = r.getBoundingClientRect(), em = parseFloat(getComputedStyle(nameEl).fontSize);
  return { x: b.left - o.left + b.width / 2, y: b.top - o.top + b.height * .56, w: b.width, box: { x: a.left - o.left, y: a.top - o.top, w: a.width, h: a.height }, em: em * (rtl ? .78 : 1), rtl, letters };   // Arabic letters are small in their em: the wet unit follows what the eye sees
}

// Eikonal solve by fast sweeping: |grad T| = 1 / speed
function travel(speed, w, h, seeds) {
  const T = new Float32Array(w * h).fill(1e9); for (const [i, t] of seeds) T[i] = t;
  for (let round = 0; round < 10; round++) {
    let moved = 0;
    for (let s = 0; s < 4; s++) {
      const x0 = s & 1 ? w - 1 : 0, dx = s & 1 ? -1 : 1, y0 = s & 2 ? h - 1 : 0, dy = s & 2 ? -1 : 1;
      for (let j = 0, y = y0; j < h; j++, y += dy) for (let i = 0, x = x0; i < w; i++, x += dx) {
        const p = y * w + x, a = Math.min(x ? T[p - 1] : 1e9, x < w - 1 ? T[p + 1] : 1e9), b = Math.min(y ? T[p - w] : 1e9, y < h - 1 ? T[p + w] : 1e9), f = 1 / speed[p], d = Math.abs(a - b);
        const t = d >= f ? Math.min(a, b) + f : (a + b + Math.sqrt(2 * f * f - d * d)) / 2;
        if (t < T[p] - 1e-4) { T[p] = t; moved++; }
      }
    }
    if (!moved) break;
  }
  return T;
}
const blur = (T, w, h, n) => { const U = new Float32Array(T.length); for (; n--;) { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const p = y * w + x; U[p] = (T[y * w + Math.max(0, x - 1)] + 2 * T[p] + T[y * w + Math.min(w - 1, x + 1)]) / 4; } for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const p = y * w + x; T[p] = (U[Math.max(0, y - 1) * w + x] + 2 * U[p] + U[Math.min(h - 1, y + 1) * w + x]) / 4; } } return T; };
// Turn travel time into "how much of the page is gone when the ink gets here" (0..1): the pace of the eating is then a choice, not an accident
const rank = (T, pow) => { const s = Float32Array.from(T).sort(), n = 512, q = Float32Array.from({ length: n + 1 }, (_, i) => s[Math.min(s.length - 1, Math.round(i / n * (s.length - 1)))]); return T.map((t) => { let a = 0, b = n; while (b - a > 1) { const m = a + b >> 1; q[m] <= t ? a = m : b = m; } const d = q[b] - q[a]; return Math.pow((a + (d > 0 ? Math.min(1, Math.max(0, (t - q[a]) / d)) : 0)) / n, pow); }); };

// a: R body time (1 = the front stands before the address), G letter time, B letter size in px, A place inside the name 0..1 (-1 elsewhere).  b: R slope of the body time x 1000
// dots: the threads, as pearls on a string: x, y, time, half width. Drawn as soft round spots that add up, so forks grow webs by themselves
export function arrive(list, first, keep, sheet, cell) {
  const w = Math.ceil(sheet.w / cell), h = Math.ceil(sheet.h / cell), N = w * h, E = first.em, nb = first.box, F32 = (v) => new Float32Array(N).fill(v), speed = F32(1), run = F32(1), em = F32(Math.min(...list.map((q) => q.em))), nm = F32(3);
  const X = (i) => sheet.x + (i + .5) * cell, Y = (j) => sheet.y + (j + .5) * cell, idx = (x, y) => Math.min(h - 1, Math.max(0, Math.floor((y - sheet.y) / cell))) * w + Math.min(w - 1, Math.max(0, Math.floor((x - sheet.x) / cell)));
  const paint = (x0, y0, x1, y1, f) => { for (let j = Math.max(0, Math.floor((y0 - sheet.y) / cell)); j <= Math.min(h - 1, Math.floor((y1 - sheet.y) / cell)); j++) for (let i = Math.max(0, Math.floor((x0 - sheet.x) / cell)); i <= Math.min(w - 1, Math.floor((x1 - sheet.x) / cell)); i++) f(j * w + i, X(i), Y(j)); };
  const away = (x, y) => Math.hypot(Math.max(0, keep.x - x, x - keep.x - keep.w), Math.max(0, keep.y - y, y - keep.y - keep.h)) / E;   // from the address

  const base = list.find((q) => q.big).base, foot = Math.min(nb.y + nb.h + E * .2, ...list.filter((q) => !q.big && q.base > base && q.base < base + E * 3).map((q) => q.base - q.em * 1.1 - cell * 2));   // where the name ends and the next line begins
  // --- how fast the body goes
  for (const q of list) {
    const big = q.big, mid = q.base - q.em * (big && first.rtl ? .10 : .28), pad = q.em * .4;
    if (big) paint(q.x - pad, mid - E * .09, q.x + q.w + pad, mid + E * .09, (p, x) => { run[p] = 9 * Math.max(.12, 1 - .95 * ((x - nb.x - nb.w / 2) / nb.w * 2) ** 2); });   // along the middle of the name first, then it gets round from there
    else paint(q.x - pad, mid - q.em * .42, q.x + q.w + pad, mid + q.em * .42, (p) => { run[p] = Math.max(run[p], 3.4); });
    paint(q.x - pad, q.base - q.em * 1.15, q.x + q.w + pad, big ? foot : q.base + q.em * .6, (p) => { if (q.em > em[p]) em[p] = q.em; });
  }
  for (let j = 0, p = 0; j < h; j++) for (let i = 0; i < w; i++, p++) {
    const x = X(i), y = Y(j), n = noise(x / E / 1.7 + 9, y / E / 1.7) * .65 + noise(x / E / .7, y / E / .7 + 5) * .35, dn = Math.hypot(Math.max(0, nb.x - x, x - nb.x - nb.w), 1.25 * Math.max(0, nb.y + nb.h * .2 - y, y - nb.y - nb.h * .85)) / E;   // calm and round close to the name, lobes further out
    speed[p] = run[p] * (y > nb.y + nb.h * .6 ? 1.5 : .8) * mix(1, .45 + 1.1 * n, smooth(.02, 1.9, dn)) * (away(x, y) < .22 ? .004 : .16 + .84 * smooth(.3, 3, away(x, y)));
  }
  const T0 = travel(speed, w, h, [[idx(first.x, first.y), 0]]), rim = [], rest = speed.map((v, p) => v / Math.max(1, run[p] * .6)); let top = 0; for (let p = 0; p < N; p++) if (T0[p] > top && away(X(p % w), Y(p / w | 0)) > 1.5) top = T0[p];
  for (let i = 0; i < w; i++) rim.push([i, 0], [(h - 1) * w + i, 0]); for (let j = 0; j < h; j++) rim.push([j * w, 0], [j * w + w - 1, 0]);
  const T1 = travel(rest, w, h, rim); for (let p = 0; p < N; p++) T0[p] = Math.min(T0[p], top * .26 + T1[p]);          // late, it also comes in over the edges of the sheet
  const T = rank(blur(T0, w, h, 3), .62); for (let j = 0, p = 0; j < h; j++) for (let i = 0; i < w; i++, p++) { const x = X(i), y = Y(j), d = away(x, y) + ((noise(x / E * 1.4 + 3, y / E * 1.4 + 8) - .5) * .42 + (noise(x / E * 4.1, y / E * 4.1) - .5) * .12) * smooth(0, .12, away(x, y)); if (d < .22) T[p] = 1.02 + (.22 - d) * .5; } blur(T, w, h, 2);
  const gT = blur(T.map((_, p) => { const x = p % w, y = p / w | 0; return Math.hypot(T[y * w + Math.min(w - 1, x + 1)] - T[y * w + Math.max(0, x - 1)], T[Math.min(h - 1, y + 1) * w + x] - T[Math.max(0, y - 1) * w + x]) / (2 * cell); }), w, h, 6);

  // --- the threads: first along the lines of print, letter to letter; a line is left only where it has been drunk
  let seed = 7; const rnd = () => { seed = Math.imul(seed ^ seed >>> 15, 1 | seed) + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 7, 61 | seed) ^ seed; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const dots = [], ds = E * .035, G = 1 / (3.2 * E), slope = (x, y) => Math.min(gT[idx(x, y)], G) , inKeep = (x, y) => x > keep.x - E * .35 && x < keep.x + keep.w + E * .35 && y > keep.y - E * .2 && y < keep.y + keep.h + E * .2, L = F32(9);
  const lines = []; for (const q of list) { if (q.big || inKeep(q.x + q.w / 2, q.base)) continue; let l = lines.find((l) => Math.abs(l.base - q.base) < 3 && q.x < l.x1 + q.em * 4 && q.x + q.w > l.x0 - q.em * 4); if (!l) lines.push(l = { base: q.base, x0: q.x, x1: q.x + q.w, em: q.em, w: [] }); l.x0 = Math.min(l.x0, q.x); l.x1 = Math.max(l.x1, q.x + q.w); l.w.push(q); }
  for (const l of lines) { l.y = l.base - l.em * .06; l.from = []; }

  for (const l of lines) { let t = 9, x = l.x0; for (let q = l.x0; q <= l.x1; q += cell) { const v = T[idx(q, l.y)]; if (v < t) { t = v; x = q; } } l.from.push([x, t + .07]); l.t = t; }
  const bead = (x, s) => { const c = Math.floor(x / (E * s)), f = x / (E * s) - c, m = .25 + .5 * hash(c, 77); return hash(c, 31) > .45 ? Math.exp(-((((f - m) * s) / .06) ** 2)) * (.5 + .7 * hash(c, 5)) : 0; };
  const curve = (P, t, rate, w0, w1, tag) => { let [x0, y0] = P[0]; const n = Math.ceil(P.len / ds), px = -(P[3][1] - P[0][1]) / P.len, py = (P[3][0] - P[0][0]) / P.len; for (let i = 1; i <= n; i++) { const u = i / n, v = 1 - u, sway = (noise(u * P.len / E * .75 + tag * 3, 8) - .5) * E * 1.05 * Math.min(1, 6 * u * v) + (noise(u * P.len / E * 2.1 + tag * 5, 18) - .5) * E * .26 * Math.min(1, 6 * u * v), x = v * v * v * P[0][0] + 3 * v * v * u * P[1][0] + 3 * v * u * u * P[2][0] + u * u * u * P[3][0] + px * sway, y = v * v * v * P[0][1] + 3 * v * v * u * P[1][1] + 3 * v * u * u * P[2][1] + u * u * u * P[3][1] + py * sway, d = Math.hypot(x - x0, y - y0); t += d * slope(x, y) * rate; x0 = x; y0 = y; if (inKeep(x, y)) break; dots.push(x, y, t, E * (mix(w0, w1, Math.pow(u, .42)) * (.75 + .5 * noise(i * ds / E * 1.6 + tag, tag)) + .042 * bead(i * ds + tag * E * 9, .75) * (1 - .35 * u))); } return t; };
  // the fingers. Three of them want something: a word further down, a word across, and the address. They are long, uneven, thick behind the tip. The rest are hairs that dried up
  const cx = nb.x + nb.w / 2, cy = nb.y + nb.h * .58, rx = nb.w / 2 + E * .05, ry = E * .38, far = lines.filter((l) => l.em && l.y > cy + E * 1.6).sort((p, q) => p.y - q.y), side = first.rtl ? -1 : 1;
  const wordAt = (l, u) => l && l.w[Math.min(l.w.length - 1, Math.floor(u * l.w.length))], ring = (x, y) => { const k = Math.hypot((x - cx) / rx, (y - cy) / ry); return [cx + (x - cx) / k, cy + (y - cy) / k]; };
  const reach = (from, to, w0, w1, rate, tag, wait = 0) => { const [x, y] = ring(...from), dx = to[0] - x, dy = to[1] - y, P = [[x, y], [x + dx * .10 + Math.sign(dx) * E * .25, y + dy * .55], [x + dx * .55, to[1] - dy * .05 - Math.sign(dy) * E * .12], to]; P.len = Math.hypot(dx, dy) * 1.15; const t = Math.max(.02, T[idx(x, y)] * .85) + wait; return [curve(P, t, rate, w0, w1, tag), P, t]; };
  const lie = (l, q, t, dir) => { l.from.push([q.x + q.w / 2, t]); let x = dir > 0 ? q.x : q.x + q.w; for (let i = 0; i < q.w * 1.5 / ds; i++, x += dir * ds) { t += ds * slope(x, l.y) * .4; dots.push(x, l.y + E * .02 * Math.sin(i * .05), t, E * (.034 - .012 * i * ds / q.w)); } };
  { const a = far[0], b = far[2] || far[1], q = wordAt(a, 0), r = wordAt(b, .45); let t;
    if (q) { [t] = reach([cx - side * nb.w * .30, cy + E], [side > 0 ? q.x : q.x + q.w, a.y], .085, .030, .24, 3); lie(a, q, t, side); }
    if (r && r !== q) { [t] = reach([cx + side * nb.w * .22, cy + E], [side > 0 ? r.x : r.x + r.w, b.y], .07, .024, .30, 11, .02); lie(b, r, t, side); }
    if (keep.w > 2 && away(cx + side * rx, cy) > 3) reach([cx + side * nb.w * .5, cy - E * .1], [side > 0 ? keep.x - E * 1.3 : keep.x + keep.w + E * 1.3, keep.y + keep.h * .9], .075, .013, .20, 23, .01); }
  for (const [u, v, l, s] of [[-.48, -.9, 1.5, .5], [-.12, -1, 1.1, .35], [.36, -1, 1.9, .55], [-.5, .4, 2.3, .3], [.44, .9, 1.4, .45]]) { const f = [cx + side * u * nb.w, cy + v * E]; reach(f, [f[0] + side * (Math.sign(u) || 1) * l * E, ring(...f)[1] + Math.sign(v) * s * E], .036, .008, .5, u * 31 + 60, .015); }
  lines.sort((a, b) => a.t - b.t);
  lines.forEach((l, k) => {
    const [x0, t0] = l.from.reduce((a, b) => b[1] < a[1] ? b : a), at = new Map();
    for (const dir of [1, -1]) { let t = t0; const stop = (dir > 0 ? l.x1 : l.x0) + dir * E * (l.em ? .3 + 1.1 * rnd() : 0), droop = (rnd() - .4) * E * .5; for (let x = x0, i = 0; dir * (stop - x) > 0; x += dir * ds, i++) {
      const out = Math.max(0, dir * (x - (dir > 0 ? l.x1 : l.x0))) / E, y = l.y + l.em * .13 * (noise(x / E * 2.2, l.y) - .5) * 2 + droop * out * out; if (inKeep(x, y)) break; t += ds * slope(x, y) * .42 * (.6 + .8 * noise(x / E * .8 + 40, l.y)); at.set(Math.round(x), t); L[idx(x, l.y)] = Math.min(L[idx(x, l.y)], t);
      if (i % 1 === 0) dots.push(x, y, t, E * (l.em ? .011 + .012 * noise(x / E * 1.3, l.y + 9) + .030 * bead(x, 1.1) * Math.min(1, out * 3) : .010 + .026 * bead(x, 1.7))); } }
    // over to the next line: it goes on a while the way it was running, turns round, and lies down along the next one
    if (!l.em) return; const below = lines.filter((q) => q.em && q.y > l.y + 2 && q.y < l.y + E * 2.4 && q.x0 < l.x1 && q.x1 > l.x0).sort((a, b) => a.y - b.y)[0]; if (!below) return;
    for (let i = 1; i--;) { const q = l.w[Math.floor(rnd() * l.w.length)], x = q.x + q.w * (.2 + .6 * rnd()), t = at.get(Math.round(x)) ?? at.get(Math.round(x) + 1); if (t === undefined) continue; const dir = Math.sign(x - x0) || 1, gap = below.y - l.y, x2 = x + dir * gap * (1.6 + 2.2 * rnd()), P = [[x, l.y], [x + dir * gap * 1.7, l.y + gap * .08], [x2 - dir * gap * 1.5, below.y - gap * .08], [x2, below.y]]; P.len = Math.hypot(x2 - x, gap) * 1.2; const t2 = curve(P, t + .012, .5, .034, .013, k + i * 13); if (x2 > below.x0 && x2 < below.x1) below.from.push([x2, t2]); }
  });
  // --- when each letter wakes: when the thread of its line runs through it
  for (const l of lines) if (l.em) paint(l.x0 - E * .3, l.base - l.em * 1.1, l.x1 + E * .3, l.base + l.em * .5, (p, x) => { const q = idx(Math.min(l.x1, Math.max(l.x0, x)), l.y); let t = L[q]; for (let d = 1; t > 8 && d < 5; d++) t = Math.min(L[Math.max(0, q - d)], L[Math.min(N - 1, q + d)]); if (em[p] <= l.em * 1.05) L[p] = Math.min(9, t); });
  const span = Math.max(first.x - nb.x, nb.x + nb.w - first.x), a = new Float32Array(N * 4), b = new Float32Array(N * 4);
  paint(nb.x - E * .4, nb.y - E * .2, nb.x + nb.w + E * .4, foot, (p, x) => { const l = first.letters.find((q) => x >= q[0] && x < q[1]), m = l ? (l[0] + l[1]) / 2 : x; nm[p] = Math.min(1, Math.abs(m + (x - m) * .35 - first.x) / span); });
  // b.g: how low a spot lies in the name: 0 at the top of the letters, 1 at their feet
  for (let p = 0; p < N; p++) { a[p * 4] = T[p]; a[p * 4 + 1] = Math.min(L[p], 3); a[p * 4 + 2] = em[p]; a[p * 4 + 3] = nm[p]; b[p * 4] = gT[p] * 1000; b[p * 4 + 1] = Math.min(1.3, Math.max(0, (Y(p / w | 0) - base) / (E * .68) + 1)); }
  return { w, h, a, b, dots: new Float32Array(dots) };
}
