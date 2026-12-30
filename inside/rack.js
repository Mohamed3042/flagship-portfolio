// The rack of films: black cans on rails, side by side. The beam runs along them; a can in the light turns to glass, its reel turns, and the
// strip in its gate shows the film. The rack goes the way the belt goes (V.from): PC from left to right, phone from below upwards; the other way for somebody who pulled the other way.
import { Thing } from "./film.js";
import { cover, plateMatrix } from "./light.js";
import { halves } from "./way.js";
const wider = (c, wide = 1.10, high = 1.55, up = 0) => { const x = (c[0][0] + c[1][0] + c[2][0] + c[3][0]) / 4, y = (c[0][1] + c[1][1] + c[2][1] + c[3][1]) / 4; return c.map(([a, b]) => [x + (a - x) * wide, y - up + (b - y) * high]); };      // the plate with the name on a can: on the phone larger, so that it can be read
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), smooth = (x) => ((x = clamp(x, 0, 1)), x * x * (3 - 2 * x));

// one live picture at a time: the film of the thing in the light, as a picture for the shader
export class Live {
  constructor(L) { this.L = L; this.key = null; this.tex = null; this.on = 0; }
  show(key, url) {
    if (key === this.key) return; this.stop(); this.key = key; if (!key || !url) return;
    const v = (this.v = document.createElement("video")); v.crossOrigin = "anonymous"; v.muted = v.loop = v.playsInline = true; for (const a of ["muted", "playsinline"]) v.setAttribute(a, ""); v.preload = "auto"; v.className = "far"; v.src = url; document.body.append(v); this.fresh = true; if (v.requestVideoFrameCallback) { const next = () => { if (this.v !== v) return; this.fresh = true; v.requestVideoFrameCallback(next); }; v.requestVideoFrameCallback(next); this.told = true; } else this.told = false;      // the browser tells when the film has a new picture
    v.play().catch(() => {}); v.onerror = () => { if (this.v === v) { v.remove(); this.v = null; } };
  }
  stop() { if (this.v) { this.v.pause(); this.v.removeAttribute("src"); this.v.load(); this.v.remove(); this.v = null; } if (this.tex) { this.L.gl.deleteTexture(this.tex); this.tex = null; } this.key = null; this.on = 0; this.last = -1; }
  tick(dt) { const v = this.v; if (!v) return; if (v.readyState >= 2 && (this.told ? this.fresh || !this.tex : v.currentTime !== this.last)) { this.last = v.currentTime; this.fresh = false; this.shape = v.videoWidth / v.videoHeight || 16 / 9; try { if (!this.tex) this.tex = this.L.texture(v); else this.L.fill(this.tex, v); } catch { v.remove(); this.v = null; return; } } if (this.tex) this.on = Math.min(1, this.on + dt * 1.6); }
}

export class Rack {
  constructor(o) { Object.assign(this, o); this.can = new Thing(o.L, "m/can"); this.roll = 0; this.goal = 0; this.v = 0; this.lit = -1; this.since = 0; this.pics = new Map(); this.plates = new Map(); }   // o = { L, films, works, cells, url, stamp, say, live }
  size(V) {
    if (this.tall !== undefined && this.tall !== V.tall) { for (const p of this.plates.values()) this.L.gl.deleteTexture(p); this.plates.clear(); this.toName = this.toTwo = null; }      // phone: two cans side by side; PC: two rows, three on a high window
    this.tall = V.tall; if (V.tall) { this.across = V.w > 620 ? 3 : 2; this.t = V.w / this.across; this.top = V.h * 0.715; this.see = this.top; this.line = Math.ceil(this.films.length / this.across); }
    else { this.across = V.low ? 1 : V.h > 1150 ? 3 : 2; const room = V.h - (V.low ? 96 : 178); this.t = room / this.across; this.y0 = V.low ? 26 : 50; this.see = V.w; this.line = Math.ceil(this.films.length / this.across); }
    this.pad = V.tall && V.from > 0 ? 34 : 0; this.max = Math.max(0, this.line * this.t - this.see + this.pad); this.goal = clamp(this.goal, 0, this.max); this.roll = clamp(this.roll, 0, this.max); this.V = V;
  }
  // how far the rack pushes its two neighbours on the belt away, measured from its own middle
  get half() { return this.see / 2; }
  end(side) { this.goal = side > 0 ? this.max : 0; }
  push(d) { const g = this.goal + d; if ((g < -30 && this.goal <= 0.5) || (g > this.max + 30 && this.goal >= this.max - 0.5)) return Math.sign(d); this.goal = clamp(g, 0, this.max); return 0; }
  at(i) { const line = Math.floor(i / this.across), k = i % this.across, V = this.V; const far = (line + 0.5) * this.t - this.roll; return this.tall ? { x: (k + 0.5) * this.t, y: V.from > 0 ? this.pad + far : this.see - far } : { x: V.from > 0 ? V.w - far : far, y: this.y0 + (k + 0.5) * this.t }; }
  see_(i) { const p = this.at(i), h = this.t / 2; return p.x > h && p.x < this.V.w - h; }
  bring(id) { const i = this.films.indexOf(id); if (i < 0) return -1; const line = Math.floor(i / this.across); this.goal = clamp((line + 0.5) * this.t - this.see / 2, 0, this.max); return i; }
  hit(x, y) { let best = -1, far = this.t * 0.5; for (let i = 0; i < this.films.length; i++) { const p = this.at(i), d = Math.hypot(p.x - x, p.y - y); if (d < far) { far = d; best = i; } } return best; }
  picture(id) {
    let p = this.pics.get(id); if (p) return p; const n = this.cells?.at?.[id]; p = {}; this.pics.set(id, p);
    if (n != null) { const c = this.cells; p.cell = [((n % c.cols) + 0.004) / c.cols, (Math.floor(n / c.cols) + 0.004) / c.rows, 0.992 / c.cols, 0.992 / c.rows]; p.pic = this.atlas ??= this.L.load("m/films.webp"); } else p.pic = this.L.load(this.url(this.works[id].poster)); return p;
  }
  leave() { this.lit = -1; this.live.stop(); }
  // nobody touches it: the beam walks from can to can by itself
  walk(n) { const i = (this.first ??= Math.max(0, this.films.findIndex((_, k) => this.see_(k)))) + n, k = i % this.films.length, line = Math.floor(k / this.across); this.goal = clamp((line + 0.5) * this.t - this.see * 0.5, 0, this.max); return this.at(k); }
  // the hand near one end lets the rack glide
  move(B, dt, now, here) {
    const k = 1 - Math.exp(-dt * 9), was = this.roll;
    if (here && B.on > 0.2 && B.hand) { this.first = null; const u = this.tall ? B.y / this.see : B.x / this.V.w, e = this.tall ? 0.22 : 0.15, v = u < e ? 1 - u / e : u > 1 - e ? -(1 - (1 - u) / e) : 0; if (v) this.goal = clamp(this.goal + (this.tall ? -this.V.from : this.V.from) * dt * this.t * 2.2 * v * Math.abs(v), 0, this.max); }
    this.roll += (this.goal - this.roll) * k; if (!here) return; const i = B.on > 0.3 ? this.hit(B.x, B.y) : -1;
    if (i !== this.lit) { this.lit = i; this.since = now; this.live.stop(); this.told?.(i < 0 ? null : this.films[i]); } else if (i >= 0 && now - this.since > 420 && Math.abs(this.roll - was) < 3) this.live.show(this.films[i], this.url(this.works[this.films[i]].loop));
  }
  // toTwo: a name on two lines needs a higher plate on the can than a short one
  draw(off, B, T, here, o) {                                                    // off = how far the rack still is from its place
    const t = this.can; if (!t.tex) { t.still().then(o.wake, () => {}); return; } const m = t.meta, h = this.t / 2, V = this.V; this.toName ??= plateMatrix(this.tall ? wider(m.name) : m.name); this.toTwo ??= plateMatrix(this.tall ? wider(m.name, 1.10, 2.95, 0.022) : wider(m.name, 1, 1.95, 0.012)); this.toPic ??= m.screen && plateMatrix(m.screen[0] || Object.values(m.screen)[0]); let made = 0;
    for (let i = 0; i < this.films.length; i++) {
      const q = this.at(i), x = q.x + off.x, y = q.y + off.y; if (x < -h || x > V.w + h || y < -h || y > (this.tall ? this.see + h : V.h + h)) continue; const id = this.films[i];
      let s = this.plates.get(id); if (!s) { if (made++ < 3) { const name = halves(this.say(this.works[id].name)); s = this.stamp(name, 900, Math.round((this.tall ? 175 : 124) * (name.length > 1 ? 1.9 : 1))); s.two = name.length > 1; this.plates.set(id, s); } else o.wake(); }
      const c = this.picture(id), live = this.live.key === id && this.live.tex, on = live ? smooth(this.live.on) : 0, near = here && Math.hypot(x - B.x, y - B.y) < this.t * 0.72 + B.r * 1.8, low = this.tall ? smooth((this.see + h * 0.35 - y) / h) : 1;
      this.L.object({ low: off.low, x, y, size: this.t, film: t.tex, plate: s, toName: s?.two ? this.toTwo : this.toName, toPic: this.toPic, named: o.named * low, dim: o.dim * low, lit: near, whole: true, hot: i === this.lit ? 0.6 * Math.exp(-(o.now - this.since) / 700) : 0, pic: on > 0.5 ? live : c.pic.tex, cell: on > 0.5 ? cover(this.live.shape, 16 / 9) : c.cell || cover(c.pic.w / c.pic.h, 16 / 9), shown: live ? 0.12 + 0.88 * Math.abs(on * 2 - 1) : 1, real: on > 0.5 ? 1 : 0, roll: i === this.lit ? 0 : (T * 0.16) % 1000 }, B, T);
    }
  }
}
