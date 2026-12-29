// Your word, spoken by something else. The mouth is yours, the breath belongs to a swarm, a train, a storm:
// your voice is cut into bands, and each band opens and closes the same band of a real recording. All of it on this device.
const bandpass = (f, q, sr) => { const w = 2 * Math.PI * f / sr, a = Math.sin(w) / (2 * q), n = 1 + a; return [a / n, 2 * Math.cos(w) / n, (a - 1) / n]; };
function pass(x, [b, c1, c2], out) { let x1 = 0, x2 = 0, y1 = 0, y2 = 0; for (let i = 0; i < x.length; i++) { const v = x[i], y = b * (v - x2) + c1 * y1 + c2 * y2; x2 = x1; x1 = v; y2 = y1; y1 = y; out[i] = y; } return out; }

// the piece of a recording in which somebody really speaks
export function trim(x, sr, floor = .012) {
  const n = Math.round(sr * .02), e = []; for (let i = 0; i + n <= x.length; i += n) { let s = 0; for (let k = 0; k < n; k++) s += x[i + k] ** 2; e.push(Math.sqrt(s / n)); }
  const top = Math.max(0, ...e), quiet = [...e].sort((a, b) => a - b)[Math.floor(e.length * .15)] || 0, gate = Math.max(floor, quiet * 2.2, top * .09);
  if (top < floor * 1.6) return null; let a = e.findIndex(v => v > gate), b = e.length - 1; while (b > a && e[b] < gate) b--;
  if (b - a < 3) return null; return x.slice(Math.max(0, (a - 4) * n), Math.min(x.length, (b + 8) * n));
}

export async function being(voice, breath, sr, o = {}) {
  const { bands = 28, lo = 110, hi = 8200, rate = 1, sharp = .012, hiss = .22, body = 0, rest = null } = o, tail = Math.round(sr * (o.tail ?? .25)), N = voice.length + tail;
  const v = new Float32Array(N); v.set(voice); const c = new Float32Array(N), from = o.from ?? Math.floor(Math.random() * breath.length * .4);
  for (let i = 0; i < N; i++) { const p = from + i * rate, k = Math.floor(p), f = p - k; c[i] = breath[k % breath.length] * (1 - f) + breath[(k + 1) % breath.length] * f; }
  const out = new Float32Array(N), t1 = new Float32Array(N), t2 = new Float32Array(N), step = (hi / lo) ** (1 / (bands - 1)), q = 1 / (Math.sqrt(step) - 1 / Math.sqrt(step)) * .92;
  const up = 1 - Math.exp(-1 / (sr * .004)), dn = 1 - Math.exp(-1 / (sr * sharp)), slow = 1 - Math.exp(-1 / (sr * .035)); let seed = 7;
  for (let b = 0; b < bands; b++) {
    const f = lo * step ** b; if (f > sr * .45) break; const k = bandpass(f, q, sr);
    pass(v, k, t1); pass(t1, k, t1); pass(c, k, t2); pass(t2, k, t2);
    let em = 0, ec = 1e-4; const air = f > 3800 ? hiss * Math.min(1, (f - 3800) / 1800) : 0, lift = (f / 500) ** .22;       // hiss keeps s, t and k readable
    for (let i = 0; i < N; i++) {
      const m = Math.abs(t1[i]); em += (m - em) * (m > em ? up : dn); const a = Math.abs(t2[i]); ec += (a - ec) * slow;
      let s = t2[i] / (ec + 2e-4); if (air) { seed = (seed * 16807) % 2147483647; s = s * (1 - air) + (seed / 1073741824 - 1) * 1.6 * air; } out[i] += s * em * lift;
    }
    if (rest && b % 4 === 3) await rest();
  }
  let top = 1e-6, n = Math.round(sr * .008); for (let i = 0; i < N; i++) { if (body) out[i] += c[i] * body * Math.min(1, i / n / 8) * Math.min(1, (N - i) / tail); const a = Math.abs(out[i]); if (a > top) top = a; }
  const g = .92 / top; for (let i = 0; i < N; i++) out[i] = Math.tanh(out[i] * g * 1.35) * .8 * Math.min(1, i / n, (N - i) / (tail * .6)); return out;
}

// a voice as a line: n points, 0..1
export function line(x, n) { const o = new Float32Array(n), k = x.length / n; let top = 1e-6; for (let i = 0; i < n; i++) { let s = 0; for (let j = Math.floor(i * k); j < (i + 1) * k && j < x.length; j++) s = Math.max(s, Math.abs(x[j])); o[i] = s; top = Math.max(top, s); } return o.map(v => v / top); }
