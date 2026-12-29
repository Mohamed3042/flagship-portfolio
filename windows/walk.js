// Where the visitor stands and where he looks. Pure numbers, tested by tools/windows/walk.test.mjs.
// h = { shape, cols, floors, bend }: the house as it stands. A way of 0 = he sees all of it from the street, 1 = he has come close, then along every floor.
import { M } from "./wall.js";

export const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), ease = (t) => t * t * (3 - 2 * t), mix = (a, b, t) => a + (b - a) * t;
const FOV = 0.72;
export const left = (h) => -h.cols * M.bay / 2, top = (h) => M.base + h.floors * M.floor, run = (h) => (h.cols * M.bay - 9) / 20;
export const length = (h) => (h.shape === "wide" ? 1 + h.floors * run(h) : 1 + (top(h) - 5) / 7);

/** A point of the flat plan (x along the wall, y up, z towards him) on the bent wall, and back. */
export const bent = (h, x, y, z) => (h.bend ? [Math.sin(x * h.bend) * (1 - z * h.bend) / h.bend, y, (1 - Math.cos(x * h.bend) * (1 - z * h.bend)) / h.bend] : [x, y, z]);
export const flat = (h, p) => { if (!h.bend) return [...p]; const R = 1 / h.bend, c = p[2] - R; return [Math.atan2(p[0], -c) * R, p[1], R - Math.hypot(p[0], c)]; };

const across = (u) => (u < 0.86 ? ease(u / 0.86) * 0.4 + u / 0.86 * 0.6 : 1);
export function stand(h, way, aspect) {
  if (h.shape === "tall") {
    const k = ease(clamp(way, 0, 1)), y = 3.4 + Math.max(0, way - 1) * 7, fov = 1.02, z = 3.55 / (Math.tan(fov / 2) * aspect);
    return { e: [mix(2.3, 0, k), mix(1.55, y, k), mix(13.2, z, k)], t: [mix(0.16, 0, k), mix(8.5, y, k), 0], fov: mix(1.16, fov, k) };
  }
  const k = ease(clamp(way, 0, 1)), r = run(h), along = Math.max(0, way - 1), f = Math.min(h.floors - 1, Math.floor(along / r)), u = clamp((along - f * r) / r, 0, 1), up = f < h.floors - 1 ? ease(clamp((u - 0.8) / 0.2, 0, 1)) : 0;
  const x = (f % 2 ? 1 : -1) * (1 - 2 * across(u)) * (-left(h) - 4.5), y = M.base + (f + up + 0.55) * M.floor, near = bent(h, x + 1.2, y + 0.3, 9.2), look = bent(h, x - 0.6, y, 0), fov = 0.86, wide = clamp(2 * Math.atan(Math.tan(0.735) / aspect), 0.8, 1.15);
  return { e: near.map((v, i) => mix([-2.4, 8.6, 34][i], v, k)), t: look.map((v, i) => mix([0, 12.4, 0][i], v, k)), fov: mix(wide, fov, k) };
}

/** The way that leads him in front of this window. */
export function wayTo(h, c) {
  if (h.shape === "tall") return clamp(1 + (M.base + (c.floor + 0.5) * M.floor - 3.4) / 7, 1, length(h));
  const x = left(h) + (c.col + 0.5) * M.bay, dir = c.floor % 2 ? 1 : -1, want = clamp((1 - x * dir / (-left(h) - 4.5)) / 2, 0, 1); let lo = 0, hi = 0.8; for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; across(m) < want ? (lo = m) : (hi = m); }
  return clamp(1 + (c.floor + lo) * run(h), 1, length(h));
}

/** The place before a window: so near that it fills the screen; and before the plate with the bells beside the door. [x, y, far, near] */
export function spot(c, aspect) {
  if (c.door) return [c.x + M.bay - 0.285, c.y + 0.32, 0.36 * Math.max(1.35, 0.72 / aspect) / Math.tan(FOV / 2), 0.4];
  return [c.x + M.bay / 2, c.y + M.oz + M.oh / 2, Math.max(M.oh * 0.6 / Math.tan(FOV / 2), M.ow * 0.62 / (Math.tan(FOV / 2) * aspect)) - M.deep, -M.deep + 0.06];
}
/** Standing there; push from 0 to 1 leads through the glass. */
export const before = (h, p, push) => { const z = mix(p[2], p[3], push); return { e: bent(h, p[0], p[1], z), t: bent(h, p[0], p[1], z - 2), fov: FOV, z }; };
/** Between two places. */
export const between = (a, b, k) => ({ e: a.e.map((v, i) => mix(v, b.e[i], k)), t: a.t.map((v, i) => mix(v, b.t[i], k)), fov: mix(a.fov, b.fov, k) });

/** How far he is on the way in, from 0 (outside) over 0.5 (at the glass) to 1 (in the room): p moves evenly, the camera eases. */
export const inward = (p) => ({ fly: ease(clamp(p * 2, 0, 1)), push: ease(clamp(p * 2 - 1, 0, 1)) });
export function goal({ wanted, here, ready }) { return !wanted ? 0 : wanted !== here ? 0.5 : ready ? 1 : 0.5; }
