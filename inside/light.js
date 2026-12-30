// The light: draws the objects, the hole the beam makes in their case, the stamped names and the air.
// A picture of an object is one grey sheet: closed (K) above, open red (O) below it, then half size the beam's light on the case (R) and open white (W).
const QUAD = `#version 300 es
in vec2 p; out vec2 uv; out vec2 px; uniform vec4 box; uniform vec2 view;
void main(){ uv = p; px = box.xy + p * box.zw; vec2 q = px / view * 2.0 - 1.0; gl_Position = vec4(q.x, -q.y, 0.0, 1.0); }`;
const NOISE = `
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float soft(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float rough(vec2 p){ return soft(p) * 0.55 + soft(p * 2.13 + 7.1) * 0.29 + soft(p * 4.7 + 3.7) * 0.16; }`;
const OBJECT = (cover) => `#version 300 es
precision highp float; in vec2 uv; in vec2 px; out vec4 o;
uniform sampler2D film, plate, pic; uniform vec2 beam; uniform float R, on, T, dim, hot, named, reach, shown, real, roll, edge; uniform mat3 toName, toPic; uniform vec4 cell, box; uniform vec2 view, deep;${cover ? " uniform int nums; uniform vec4 num[3]; uniform vec3 arc[3];" : ""}      // deep: between these two heights a picture goes down into the dark (what waits below, over the words)
${NOISE}
float low(float v){ return pow(v, 1.25); }                                    // the film keeps the dark lifted
vec2 inn(vec2 p){ return clamp(p, 0.0015, 0.9985); }
float K(vec2 p){ p = inn(p); return low(texture(film, vec2(p.x, p.y * 0.4)).r); }
float O(vec2 p){ p = inn(p); return low(texture(film, vec2(p.x, p.y * 0.4 + 0.4)).r); }
float C(vec2 p){ p = inn(p); return low(texture(film, vec2(p.x * 0.5, p.y * 0.2 + 0.8)).r); }
float W(vec2 p){ p = inn(p); return low(texture(film, vec2(p.x * 0.5 + 0.5, p.y * 0.2 + 0.8)).r); }
vec2 seen(vec2 p){ return vec2(O(p), W(p)); }                                 // red, white
${cover ? `vec2 calm(vec2 p){                                                             // the same without the numbers that were stamped into some machines (quiet.js): there lies the metal from beside them
  vec2 x = seen(p); for (int i = 0; i < nums; i++) {
    vec4 z = num[i]; vec3 a = arc[i]; float u = (p.x - z.x) / (z.y - z.x) * 2.0 - 1.0, s = a.x * u - a.y * u * u, v = (p.y - s - z.z) / (z.w - z.z); if (abs(u) >= 1.0 || v <= 0.0 || v >= 1.0) continue;
    bool side = a.z > 0.5; vec2 one = side ? vec2(z.x, p.y - s - a.x - a.y) : vec2(p.x, z.z + s), two = side ? vec2(z.y, p.y - s + a.x - a.y) : vec2(p.x, z.w + s);
    return mix(x, mix(seen(one), seen(two), side ? u * 0.5 + 0.5 : v), side ? smoothstep(0.0, 0.14, v) * smoothstep(0.0, 0.14, 1.0 - v) : smoothstep(0.0, 0.05, 1.0 - abs(u)));
  } return x; }` : ""}
void main(){
  vec2 at = edge > 0.5 ? uv : vec2(uv.x * 1.1 - 0.05, uv.y);                       // in the rack a picture reaches a little over its place on both sides
  vec2 d2 = px - beam; float d = length(d2) / R;                              // 1 = the edge of the hole
  vec3 col; if (on <= 0.0) col = vec3(0.93, 0.97, 1.0) * K(at) * dim; else {      // nothing shines on it: only the closed case in the cold light, a fraction of the work
  float n = rough(px / 34.0 + vec2(0.0, -T * 0.55)), n2 = rough(px / 11.0 + vec2(T * 0.3, -T * 1.3));
  float e = d + (n - 0.5) * 0.30 + (n2 - 0.5) * 0.09;                          // it does not end in a circle: it eats its way
  float wide = smoothstep(0.42, 0.72, R / box.z);                              // wide open: the whole thing is glass, nothing is left to burn, and the air is calm enough to read a number
  float open = on * (1.0 - smoothstep(0.86, 1.0, e)), lip = on * smoothstep(0.62, 0.95, e) * (1.0 - smoothstep(0.95, 1.16, e)) * (1.0 - wide);
  vec2 bend = normalize(d2 + 1e-4) * lip * 0.010 + (vec2(n2, n) - 0.5) * mix(0.0045, 0.0009, wide) * on * exp(-d * 0.8);   // thick glass at the lip, hot air inside
  float k = K(at + bend * 0.5), c = C(at);
  float fall = on * reach * exp(-pow(max(e - 0.55, 0.0), 1.25) * 1.9);         // the light that lies on the case round the hole
  vec3 cold = vec3(0.93, 0.97, 1.0) * k;
  vec3 shut = cold * dim + vec3(1.0, 0.0, 0.015) * c * fall;
  vec2 rw = ${cover ? "calm" : "seen"}(at + bend); float w = rw.y, r = max(rw.x, w); w = r * smoothstep(0.26, 0.62, w / max(r, 0.0001));      // red stays red, white stays white: the pink between them goes to one side
  vec3 in_ = vec3(r, w, w * 1.015);
  if (shown > 0.0) {                                                          // a real picture stands in the gate of the machine; the strip runs through it
    vec3 q = toPic * vec3(at + bend, 1.0); vec2 s = q.xy / q.z; float strip = s.y - roll, f = fract(strip * 0.93), v = f / 0.93;
    if (s.x > 0.0 && s.x < 1.0 && s.y > -0.02 && s.y < 1.02 && v < 1.0) {
      vec3 p = texture(pic, cell.xy + vec2(s.x, v) * cell.zw).rgb; float l = dot(p, vec3(0.3, 0.59, 0.11)); vec3 burnt = vec3(smoothstep(0.02, 0.96, l) * 0.90, vec2(smoothstep(0.86, 0.95, l) * 0.86));
      vec2 ed = smoothstep(vec2(0.0), vec2(0.03, 0.05), s) * smoothstep(vec2(0.0), vec2(0.03, 0.05), 1.0 - s); in_ += mix(burnt * 0.95, p, real) * ed.x * ed.y * shown;
    }
  }
  col = mix(shut, in_ * (0.90 + 0.10 * n2), open);
  float pale = clamp(col.g / max(col.r, 0.001), 0.0, 1.0); col *= mix(vec3(1.0), vec3(1.0 - (0.75 - 0.45 * n2) * pale, 0.05, 0.05), smoothstep(0.0, 0.32, lip));                          // the edge is red all through, also over something white: red on grey would be salmon
  col += vec3(1.0, 0.012, 0.02) * lip * (c * 1.15 + k * 0.9 + r * 0.35) * (0.7 + 0.9 * n2);   // the cut edge glows, only where there is matter
  }
  if (named > 0.0) {                                                          // the name: raised letters on the front edge
    vec3 q = toName * vec3(at, 1.0); vec2 s = q.xy / q.z, size = vec2(textureSize(plate, 0)); float fine = max(1.0, length(dFdy(s) * size)), far = max(3.0, fine), lod = max(1.2, log2(fine) + 0.2);
    if (s.x > 0.0 && s.x < 1.0 && s.y > 0.0 && s.y < 1.0) {
      vec2 t = far / size; float h = textureLod(plate, s, max(0.0, log2(fine) - 0.6)).r, up = textureLod(plate, s - vec2(0.0, t.y), lod).r, dn = textureLod(plate, s + vec2(0.0, t.y), lod).r, lf = textureLod(plate, s - vec2(t.x, 0.0), lod).r, rt = textureLod(plate, s + vec2(t.x, 0.0), lod).r;
      float top = max(dn - up, 0.0), low_ = max(up - dn, 0.0), side = max(rt - lf, 0.0), worn = 0.55 + 0.75 * rough(s * vec2(150.0, 13.0));
      float lit = on * exp(-d * d * 0.35);
      vec3 letter = vec3(0.30, 0.31, 0.32) * h * worn * min(2.0, 0.8 + 0.2 * fine) + vec3(0.95, 0.98, 1.0) * (top * 1.0 + side * 0.35) * worn;
      letter *= (0.72 * dim + 0.10) * (1.0 + 0.75 * lit) * pow(max(0.0, 1.0 - hot), 3.0);                                            // white steel stays white in the red light: grey and red together would be pink
      letter += vec3(1.0, 0.02, 0.02) * (h * 1.1 + textureLod(plate, s, 3.5).r * 0.55) * hot;                    // struck a moment ago, still hot
      col = mix(col, col * 0.05, max(low_ * 0.7, min(1.0, h * 1.15)) * named) + letter * named;
    }
  }
  float side_ = box.z < view.x ? mix(0.07, 0.20, smoothstep(0.76, 0.82, at.y)) : 0.07;      // beside each other the pieces of the belt run into one another; the objects stand a fifth of a picture closer than a picture is wide
  vec2 b = smoothstep(vec2(0.0), vec2(side_, 0.03), at) * smoothstep(vec2(0.0), vec2(side_, 0.03), 1.0 - at);
  if (edge < 0.5) b = vec2(clamp((min(at.x, 1.0 - at.x) + 0.05) * 10.0, 0.0, 1.0), 1.0);                // there two neighbours together are one: the rail goes through
  o = vec4(col * b.x * b.y * (1.0 - smoothstep(deep.x, deep.y, px.y)), 1.0);
}`;
const VIEW = `#version 300 es
precision highp float; in vec2 uv; in vec2 px; out vec4 o; uniform sampler2D pic; uniform vec4 box; uniform float T, on;
${NOISE}
void main(){
  vec2 c = (uv - 0.5) * 2.0; vec2 far = max(1.0 - abs(c), 0.0) * box.zw * 0.5; float n0 = min(box.z, box.w) * 0.5, d = 1.0 - (far.x * far.y > 0.0 ? (far.x * far.y) / sqrt(far.x * far.x + far.y * far.y + 1.0) : 0.0) / n0, n = rough(px / 40.0 + vec2(0.0, -T * 0.4)), n2 = rough(px / 12.0 + vec2(T * 0.25, -T));
  float size = mix(0.05, 0.955, on), e = d / size + (n - 0.5) * 0.050 + (n2 - 0.5) * 0.022, in_ = 1.0 - smoothstep(0.965, 0.995, e), lip = smoothstep(0.93, 0.985, e) * (1.0 - smoothstep(0.985, 1.045, e));
  vec2 bend = c * lip * -0.012; o = vec4(texture(pic, uv + bend).rgb * in_ + vec3(1.0, 0.01, 0.02) * lip * (0.10 + 0.85 * n2 * n) * mix(1.6, 0.62, on), in_);
}`;
const AIR = `#version 300 es
precision highp float; in vec2 uv; in vec2 px; out vec4 o;
uniform vec2 beam, lamp, view; uniform float R, on, T, grain;
${NOISE}
void main(){
  vec2 ax = beam - lamp; float L = length(ax); vec2 dir = ax / max(L, 1.0), v = px - lamp; float a = dot(v, dir), s = abs(dot(v, vec2(-dir.y, dir.x)));
  float u = a / L, w = mix(R * 0.10, R * 0.92, clamp(u, 0.0, 1.0)); float core = exp(-pow(s / w, 2.0) * 1.7) * smoothstep(-0.02, 0.10, u) * (1.0 - smoothstep(0.82, 1.10, u));
  float smoke = 0.45 + 0.75 * rough(px / 95.0 + vec2(T * 0.10, -T * 0.16));
  float x = core * smoke * (0.10 + 0.13 * (1.0 - clamp(u, 0.0, 1.0)));
  vec2 g = px / 46.0 + vec2(T * 0.05, -T * 0.11), c = floor(g), f = fract(g) - 0.5; float z = hash(c); vec2 at = (vec2(hash(c + 3.1), hash(c + 9.7)) - 0.5) * 0.7 + 0.12 * vec2(sin(T * 0.7 + z * 40.0), cos(T * 0.6 + z * 23.0));
  float mote = step(0.55, z) * smoothstep(0.045, 0.0, length(f - at)) * (0.4 + 0.6 * sin(T * 1.3 + z * 60.0)); x += max(mote, 0.0) * core * 1.1;
  float dust = (hash(px + fract(T) * 91.7) - 0.5) * grain;
  o = vec4(vec3(1.0, 0.0, 0.015) * x * on + max(dust, 0.0), 1.0);
}`;

const WHOLE = [0, 0, 1, 1], NEVER = [1e5, 2e5];
export function light(canvas) {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "high-performance", desynchronized: false }); if (!gl) return null;
  const L = { gl, w: 0, h: 0, ratio: 1 }; let P = {}, none;
  const make = (fs, vs = QUAD) => {
    const p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS) && !gl.isContextLost()) throw Error(gl.getShaderInfoLog(x)); gl.attachShader(p, x); }
    gl.bindAttribLocation(p, 0, "p"); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw Error(gl.getProgramInfoLog(p));
    const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const q = gl.getActiveUniform(p, i); u[q.name] = gl.getUniformLocation(p, q.name); } return { p, u };
  };
  L.make = make;
  L.start = () => {
    P = { object: make(OBJECT(false)), cover: make(OBJECT(true)), air: make(AIR), view: make(VIEW) }; const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); none = L.texture(new Uint8Array(4), 1, 1); L.none = none;
  };
  L.texture = (src, w, h, mip) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); L.fill(t, src, w, h, mip); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; };
  L.fill = (t, src, w, h, mip) => { gl.bindTexture(gl.TEXTURE_2D, t); if (ArrayBuffer.isView(src)) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, src); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); if (mip) gl.generateMipmap(gl.TEXTURE_2D); };
  L.load = (url, lost) => { const h = { tex: null, w: 16, h: 9 }; if (!url) return h; const i = new Image(); i.crossOrigin = "anonymous"; i.decoding = "async"; i.onload = () => { try { h.w = i.naturalWidth; h.h = i.naturalHeight; h.tex = L.texture(i, 0, 0, true); } catch {} }; i.onerror = () => lost?.(); i.src = url; return h; };      // lost: another house does not lend its picture
  // is there really something in this texture? (an iPhone may hand over an empty picture without a word)
  L.seen = (t) => { const f = gl.createFramebuffer(), px = new Uint8Array(4 * 64 * 4); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); let s = 0; if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE) for (let y = 300; y < 2100; y += 100) { gl.readPixels(480, y, 64, 4, gl.RGBA, gl.UNSIGNED_BYTE, px); for (let i = 0; i < px.length; i += 4) s = Math.max(s, px[i]); } else s = 255; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(f); return s > 24; };
  L.size = (w, h, ratio) => { L.w = w; L.h = h; L.ratio = ratio; const W = Math.round(w * ratio), H = Math.round(h * ratio); if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; } gl.viewport(0, 0, W, H); };
  L.begin = () => { gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); };
  const quad = (q, x, y, w, h) => { gl.useProgram(q.p); gl.uniform4f(q.u.box, x, y, w, h); gl.uniform2f(q.u.view, L.w, L.h); };
  const bind = (unit, loc, t) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t || none); gl.uniform1i(loc, unit); };
  // o = { x, y, size (of the square), film, plate, toName, dim, hot }, b = the beam { x, y, r, on, reach }
  L.object = (o, b, T) => {
    const end = o.low ? Math.min(L.h, o.low[1]) : L.h; if (o.y - o.size / 2 >= end || o.y + o.size / 2 <= 0) return;      // out of sight, or wholly in the dark
    if (end < L.h) { gl.enable(gl.SCISSOR_TEST); gl.scissor(0, Math.floor((L.h - end) * L.ratio), Math.ceil(L.w * L.ratio), Math.ceil(end * L.ratio) + 1); }
    paint(P.object, o, b, T); if (end < L.h) gl.disable(gl.SCISSOR_TEST); if (!o.quiet?.n || !o.lit || b.on <= 0.004) return;
    // only the few small places with a number are drawn once more, without it, by a light of its own (asking at every point of the machine costs time)
    const { u } = P.cover; gl.disable(gl.BLEND); gl.enable(gl.SCISSOR_TEST); let ready = false;
    for (let i = 0; i < o.quiet.n; i++) {
      const [x0, x1, y0, y1] = o.quiet.box.subarray(i * 4), m = 0.012, s = o.size, X0 = Math.max(0, o.x + (x0 - m - 0.5) * s), X1 = Math.min(L.w, o.x + (x1 + m - 0.5) * s), Y0 = Math.max(0, o.y + (y0 - m - 0.5) * s), Y1 = Math.min(end, o.y + (y1 + m - 0.5) * s); if (X1 <= X0 || Y1 <= Y0) continue;
      gl.scissor(Math.floor(X0 * L.ratio), Math.floor((L.h - Y1) * L.ratio), Math.ceil((X1 - X0) * L.ratio), Math.ceil((Y1 - Y0) * L.ratio)); if (ready) gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); else { ready = true; paint(P.cover, o, b, T, () => { gl.uniform1i(u.nums, o.quiet.n); gl.uniform4fv(u["num[0]"], o.quiet.box); gl.uniform3fv(u["arc[0]"], o.quiet.arc); }); }
    }
    gl.enable(gl.BLEND); gl.disable(gl.SCISSOR_TEST);
  };
  const paint = (q, o, b, T, more) => {
    const u = q.u, over = o.whole ? 0.05 * o.size : 0; quad(q, o.x - o.size / 2 - over, o.y - o.size / 2, o.size + over * 2, o.size); bind(0, u.film, o.film); bind(1, u.plate, o.plate);
    gl.uniform2f(u.beam, b.x, b.y); gl.uniform1f(u.R, b.r); gl.uniform1f(u.on, o.lit ? b.on : 0); gl.uniform1f(u.reach, b.reach ?? 1); gl.uniform1f(u.T, T); gl.uniform1f(u.dim, o.dim ?? 1); gl.uniform1f(u.hot, o.hot || 0); gl.uniform2fv(u.deep, o.low || NEVER); gl.uniform1f(u.edge, o.whole ? 0 : 1); gl.uniform1f(u.named, o.plate && o.toName ? o.named ?? 1 : 0); bind(2, u.pic, o.pic); gl.uniform1f(u.shown, o.pic && o.toPic ? o.shown ?? 1 : 0); gl.uniform1f(u.real, o.real || 0); gl.uniform1f(u.roll, o.roll || 0); gl.uniform4fv(u.cell, o.cell || WHOLE); if (o.toPic) gl.uniformMatrix3fv(u.toPic, false, o.toPic); if (o.toName) gl.uniformMatrix3fv(u.toName, false, o.toName); more?.(); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  L.air = (b, T, grain = 0.03) => { const q = P.air, u = q.u; quad(q, 0, 0, L.w, L.h); gl.uniform2f(u.beam, b.x, b.y); gl.uniform2f(u.lamp, b.lx, b.ly); gl.uniform1f(u.R, Math.min(b.r, b.r0 * 1.5)); gl.uniform1f(u.on, b.on); gl.uniform1f(u.T, T % 600); gl.uniform1f(u.grain, grain); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
  L.view = (t, x, y, w, h, on, T) => { const q = P.view, u = q.u; quad(q, x, y, w, h); bind(0, u.pic, t); gl.uniform1f(u.T, T % 600); gl.uniform1f(u.on, on); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.blendFunc(gl.ONE, gl.ONE); };
  L.start(); return L;
}

// the part of a picture of this shape (w / h) that fills a frame of that shape; of a tall picture more from above, where the heads are
export const cover = (a, frame) => (a > frame ? [(1 - frame / a) / 2, 0, frame / a, 1] : [0, (1 - a / frame) * 0.22, 1, a / frame]);
// from the square picture to the plate with the name: four corners (left low, right low, right high, left high) -> 0..1
export function plateMatrix(c) {
  const [a, b, d, e] = [c[3], c[2], c[1], c[0]], dx1 = b[0] - d[0], dx2 = e[0] - d[0], dx3 = a[0] - b[0] + d[0] - e[0], dy1 = b[1] - d[1], dy2 = e[1] - d[1], dy3 = a[1] - b[1] + d[1] - e[1], z = dx1 * dy2 - dx2 * dy1, g = (dx3 * dy2 - dx2 * dy3) / z, h = (dx1 * dy3 - dx3 * dy1) / z;
  const m = [b[0] - a[0] + g * b[0], e[0] - a[0] + h * e[0], a[0], b[1] - a[1] + g * b[1], e[1] - a[1] + h * e[1], a[1], g, h, 1], [A, B, C, D, E, F, G, H, I] = m;
  return new Float32Array([E * I - F * H, F * G - D * I, D * H - E * G, C * H - B * I, A * I - C * G, B * G - A * H, B * F - C * E, C * D - A * F, A * E - B * D]);   // turned round, by columns
}
