// GHOST: the fingertip on the picture. Whoever reads nothing sees after two seconds where the hand goes and what it does there: a soft white ring lands on the thing, does the movement, lifts. Three times, then it only breathes.
// An act says where (acts/README.md): hintAt(S, step) -> null, or { do, at: [[x, y], ...], s, stay, r, keep, move }. x, y: parts of the picture, from the upper left. This file says when and how; stage.js draws it, into the picture itself; shell.js says when a hand is wanted.
//   do    "tap" lands, lifts, a ring runs out | "hold" lands, fills, lifts | "stroke" lands, goes the way slowly | "flick" goes it fast and leaves the glass on the way | "wait" lies there and breathes: here, but not yet
//   at    one place, or the way. Asked again in every picture, so it stays on a thing that moves
//   s     seconds of the way or of the hold; stay: seconds it rests at the end of the way; r: the ring, px
//   keep  the way is asked for once each time, not in every picture (the thing itself runs along under the finger)
//   move  a mouse needs no press for it: moving is already the hand
export const R = 23, TIMES = 3, TRAIL = 12;   // half of 46 px, the size of a fingertip; how often it shows the whole movement; points of the light it leaves behind
const LAND = .30, PRESS = .14, LIFT = .34, PAUSE = .85, OUT = .62, S_OF = { tap: .13, hold: 1.4, stroke: 1.05, flick: .34, wait: 0 };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k, smooth = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };

export const act = (h) => (h.s ?? S_OF[h.do]) + (h.stay || 0), length = (h) => LAND + PRESS + act(h) + LIFT;   // how long the finger is at it; how long one time takes

// how far along the way at t seconds after the press, 0 to 1
export function along(h, t) { const s = h.s ?? S_OF[h.do], u = clamp(t / s); return h.do === "flick" ? u : h.do === "stroke" ? u * u * (3 - 2 * u) * .7 + u * .3 : 0; }

// the finger at one moment u of its time: ring (light), big (times its size), fill (0 to 1: how far it has filled, how bright), k (how far along the way), out (the ring that runs out: how far, how bright), on: it touches the glass
export function moment(h, u) {
  const s = act(h), t = u - LAND - PRESS, land = smooth(0, LAND, u), down = smooth(LAND * .8, LAND + PRESS, u), up = h.do === "flick" ? smooth(s * .8, s + .26, t) : smooth(s, s + LIFT, t), run = h.do === "tap" ? clamp((t - s * .6) / OUT) : 0;
  return { ring: land * (1 - up), big: mix(1.6, 1, land) * (1 - .14 * down * (1 - up)) * (1 + .3 * up), fill: [h.do === "hold" ? .25 + .75 * clamp(t / (s * .85)) : 1, down * (1 - up) * (h.do === "hold" ? 1 : h.do === "tap" ? .9 : .5)], k: along(h, t), out: [1 + 1.7 * (1 - (1 - run) ** 2), run > 0 ? (1 - run) ** 2 * .8 : 0], on: down > .5 && up < .5 };
}

// the place k of the way, px. The corners of a wave are rounded, both ends are kept
export function way(points, k) {
  if (points.length < 2) return points[0]; const l = [0]; for (let i = 1; i < points.length; i++) l.push(l[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1])); const all = l.at(-1) || 1e-6, at = (q) => { const d = q * all; let i = 1; while (i < l.length - 1 && l[i] < d) i++; const f = clamp((d - l[i - 1]) / (l[i] - l[i - 1] || 1)); return [mix(points[i - 1][0], points[i][0], f), mix(points[i - 1][1], points[i][1], f)]; };
  const w = points.length > 2 ? Math.min(.05, k, 1 - k) : 0, p = [0, 0]; for (let i = -2; i <= 2; i++) { const q = at(k + w * i / 2); p[0] += q[0] / 5; p[1] += q[1] / 5; } return p;
}

// the light it leaves on the way: where it was in the last moments, each weaker than the one after it
export function trail(h, u, points) {
  const step = h.do === "flick" ? .045 : Math.min(.036, act(h) / 12), list = new Float32Array(TRAIL * 3); for (let i = 0; i < TRAIL; i++) { const m = moment(h, u - i * step), p = way(points, m.k); list.set([p[0], p[1], points.length > 1 ? (1 - i / (TRAIL - 1)) ** 1.4 * m.fill[1] * 2 * smooth(0, .03, m.k) : 0], i * 3); } return list;
}

// free: the words, px [left, top, right]. A place under them is lifted until the ring stands free above them
export const above = ([x, y], free, r = R) => (free && x > free[0] - r - 8 && x < free[2] + r + 8 && y > free[1] - r - 6 ? [x, free[1] - r - 6] : [x, y]);

// one fingertip. frame(dt, hint, show, size, words, still) -> what stage.js draws, or null
export function ghost() {
  let h = null, points = null, u = 0, n = 0, light = 0, going = false, calm = 0, wait = 0, last = null, breath = 0, rest = 0;
  const off = () => { h = points = last = null; u = n = light = calm = wait = breath = rest = 0; going = false; };
  return {
    off, get turns() { return n; }, get quiet() { return !h || n >= TIMES || u > length(h); },   // quiet: between two times
    pause(s) { rest = s; },
    frame(dt, hint, show, [W, H], words, still) {
      const p = show && hint ? hint.at.map(([x, y]) => above([x * W, y * H], words, hint.r)) : null, far = p && last ? Math.hypot(p[0][0] - last[0], p[0][1] - last[1]) : 0;
      if (!h) {   // it comes when the thing has come to rest, or after two seconds all the same
        if (!p) { last = null; calm = wait = 0; return null; } wait += dt; calm = last && far < 60 * dt + .5 ? calm + dt : 0; last = p[0]; if (calm < .1 && wait < 2.2) return null; h = hint; points = p; u = n = breath = 0; light = 1; going = false;
      } else if (!p || hint.do !== h.do || far > 40) going = true;   // the hand is there, another step, or the thing is suddenly somewhere else
      if (going) { light -= dt / .12; if (light <= 0) { off(); return null; } }
      else { last = p[0]; if (!h.keep || u < LAND * .5) { h = hint; points = p; } }
      if (rest > 0 && this.quiet) rest -= dt; else u += dt; const r = h.r || R; let m = moment(h, u), list = null, at;
      if (still) { m = { ring: .85, big: 1, fill: [0, 0], out: [1, 0], k: 0, on: false }; at = points[0]; }
      else if (h.do === "wait" || n >= TIMES) { breath += dt; const b = .5 - .5 * Math.cos(breath * 2.417); m = { ring: smooth(0, .5, breath) * (h.do === "wait" ? .62 + .33 * b : .40 + .30 * b), big: 1 - .07 * b, fill: [.75, 0], out: [1, 0], k: 0, on: false }; at = p?.[0] || points[0]; }   // 2.6 s, the breath of the little ring before the words
      else { if (points.length > 1) list = trail(h, u, points); at = way(points, m.k); if (u > length(h) + PAUSE) { u = 0; n++; } }
      return { x: at[0], y: at[1], r: r * m.big, ring: m.ring * light, fill: [r * m.big * m.fill[0], m.fill[1] * light], out: [r * m.out[0], m.out[1] * light], trail: list && light < 1 ? list.map((v, i) => (i % 3 === 2 ? v * light : v)) : list, hand: m.on && !going ? [at[0] / W, at[1] / H] : null, k: m.on && !going ? m.k : 0, does: h.do, n };
    },
  };
}
