// Smoke as it really looks when it is thin: a sheet, seen edge on. Every ribbon is two threads that drift apart; where the sheet folds the two come together and it is a bright line, where it opens it is hardly there.
import { blend } from "./tools-c.js";
const VS = `#version 300 es
precision highp float; layout(location = 0) in vec4 a; layout(location = 1) in vec4 b; uniform float aspect; out vec4 c; out float side; void main(){ c = b; side = a.z; gl_Position = vec4(a.xy*vec2(2./aspect, 2.), 0., 1.); }`;
const FS = `in vec4 c; in float side; out vec4 o; void main(){ float e = 1. - side*side; o = vec4(c.rgb*c.a*(.35*e + .65*e*e*e), 0.); }`;
const N = 120;
export const SMOKE = [FS, VS];   // for programs()
export function createSmoke(S, count, P = S.program(FS, VS, "smoke")) {
  const gl = S.gl, vao = gl.createVertexArray(), buf = gl.createBuffer(), data = new Float32Array(count*(N*2 + 2)*8);
  gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW); for (const i of [0, 1]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 32, i*16); } gl.bindVertexArray(S.vao || null);
  const lines = Array.from({ length: count }, (_, i) => ({ on: false, x: 0, y: 0, amount: 0, warm: 0, seed: i*17.3 + 3, pts: [], t: 0 }));
  // the air: slow and straight near the source, then it starts to roll
  const roll = (x, y, t, s) => Math.sin(x*6 + s + t*.7)*.45 + Math.sin(y*9 - t*1.5 + s*2.1)*.75 + Math.sin(y*19 - t*2.7 + x*11 + s)*.16;
  return {
    lines,
    step(dt, wind) { for (const L of lines) { L.t += dt; if (!L.on) L.amount *= Math.exp(-dt*3.5); const far = L.px === undefined ? 0 : Math.hypot(L.x - L.px, L.y - L.py)/Math.max(dt, .004); L.px = L.x; L.py = L.y; if (L.amount > .01) { const w = .0032 + .0026*Math.sin(L.t*2.3 + L.seed); L.pts.unshift({ ax: L.x - w, ay: L.y, bx: L.x + w, by: L.y + .001, age: 0, k: L.amount*Math.exp(-far*far*3), warm: L.warm, u: .19 + .05*Math.sin(L.t*1.3 + L.seed) }); if (L.pts.length > N) L.pts.length = N; } else if (L.pts.length && L.pts[L.pts.length - 1].age > 4) L.pts.pop(); else if (L.pts.length) L.pts[0].k = 0;
      for (const p of L.pts) { p.age += dt; const g = Math.min(1, p.age*.85), h = p.u*(1 + .25*Math.min(2, p.age)); for (const e of ["a", "b"]) { const X = e + "x", Y = e + "y", s = L.seed + (e === "a" ? 0 : .62); let vx = roll(p[X], p[Y], L.t, s)*.13*g, vy = h + roll(p[Y]*.8, p[X]*.8, L.t, s + 4)*.05*g; for (const w of wind) { const dx = p[X] - w[0], dy = p[Y] - w[1], f = Math.exp(-(dx*dx + dy*dy)*26); vx += w[2]*f; vy += w[3]*f; } p[X] += vx*dt; p[Y] += vy*dt; } } } },
    draw(light) { let n = 0; const put = (x, y, side, r, g, b, k) => { data[n++] = x; data[n++] = y; data[n++] = side; data[n++] = 0; data[n++] = r; data[n++] = g; data[n++] = b; data[n++] = k; }, runs = [];
      for (const L of lines) { if (L.pts.length < 3) continue; const start = n/8; for (const p of L.pts) { const wide = Math.hypot(p.ax - p.bx, p.ay - p.by), m = .0024 + .0050*Math.min(2.5, p.age), dx = wide > 1e-5 ? (p.bx - p.ax)/wide : 1, dy = wide > 1e-5 ? (p.by - p.ay)/wide : 0, k = p.k*Math.min(1, p.age*9)*Math.exp(-p.age*.75)*Math.min(1, .0085/(wide + m*1.4)), c = light(p.ax, p.ay, p.warm).map((v) => v*.62); put(p.ax - dx*m, p.ay - dy*m, -1, c[0], c[1], c[2], k); put(p.bx + dx*m, p.by + dy*m, 1, c[0], c[1], c[2], k); } runs.push([start, n/8 - start]); }
      if (!runs.length) return; S.set(P, {}); S.onto(null); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data, 0, n); blend(gl, "add"); for (const [a, k] of runs) gl.drawArrays(gl.TRIANGLE_STRIP, a, k); blend(gl); gl.bindVertexArray(S.vao || null); },
    clear() { for (const L of lines) { Object.assign(L, { on: false, x: 0, y: 0, amount: 0, warm: 0, t: 0, px: undefined }); L.pts.length = 0; } },
    free() { gl.deleteVertexArray(vao); gl.deleteBuffer(buf); gl.deleteProgram(P.p); },
  };
}
