// The picture. A plate is one Blender render that carries three lights (red lamp, cold light, glows), stacked as grey pictures in one file.
// Here they are mixed live, bent locally (a finger pushes a spring), written on (ink, tape), and finished like film.
const V = `#version 300 es
in vec2 a; out vec2 s; uniform vec4 uBox; void main(){ s = mix(uBox.xy, uBox.zw, a); gl_Position = vec4(s * vec2(2., -2.) + vec2(-1., 1.), 0., 1.); }`;
// screen point (0..1, from the top left) -> plate point, with pushes and depth
const PLACE = `
uniform vec4 uView; uniform vec2 uShift; uniform vec4 uPush[4]; uniform vec4 uMove[4]; uniform float uAsp; uniform sampler2D uDepth; uniform vec2 uHasDepth;
uniform vec4 uRing[6]; uniform vec4 uWet; uniform vec4 uSwing, uHung;
// is this point of the plate the lamp or its chain? uSwing: where the chain hangs from, how far it swings; uHung: the lamp at rest, how long a metre is there (across, up)
bool hung(vec2 p){
  vec2 A = vec2(uAsp, 1.), up = normalize((uSwing.xy - uHung.xy) * A), d = (p - uHung.xy) * A; float u = abs(d.x * up.y - d.y * up.x) / uHung.z, v = dot(d, up) / uHung.w;
  return u < (v > .205 ? .030 : v > .125 ? .048 : v > 0. ? mix(.189, .070, v / .125) : .189 * sqrt(max(0., 1. - v * v / .0289)));
}
vec2 place(vec2 s){
  vec2 p = uView.xy + (s - .5) * uView.zw;
  if (uHasDepth.x > .5) { float d = texture(uDepth, p).r; p += uShift * (d - uHasDepth.y); }
  if (uSwing.z != 0.) { vec2 A = vec2(uAsp, 1.), d = (p - uSwing.xy) * A; float k = cos(uSwing.z), n = sin(uSwing.z); vec2 q = vec2(d.x * k - d.y * n, d.x * n + d.y * k) / A + uSwing.xy; if (hung(q)) p = q; else if (hung(p)) p.x += uHung.z * .5 / uAsp; }   // it swings in one piece; where it hung there is only the dark beside it
  for (int i = 0; i < 4; i++) { if (uPush[i].z <= 0.) continue; vec2 q = (p - uPush[i].xy) * vec2(uAsp, 1.) / uPush[i].zw; float f = 1. - smoothstep(uMove[i].z, 1., length(q)); p -= uMove[i].xy * f; p = mix(p, uPush[i].xy + (p - uPush[i].xy) * (1. - uMove[i].w), f); }
  for (int i = 0; i < 6; i++) { if (uRing[i].w <= 0.) continue; vec2 q = (p - uRing[i].xy) * vec2(uAsp, 1.8); float r = length(q), w = r - uRing[i].z; p += normalize(q + 1e-5) * sin(w * 160.) * exp(-w * w * 900.) * uRing[i].w * .0035; }
  return p;
}
float dec(float e){ float t = pow(e, 2.2); return t / (1.0005 - t); }
`;
const HEAD = `#version 300 es
precision highp float; in vec2 s; out vec4 o;`;
const F = {
  plate: HEAD + PLACE + `
uniform sampler2D uA, uB; uniform float uMix, uFeather, uAlpha, uHalf; uniform vec4 uCrop; uniform vec3 uRed, uCold, uEmber; uniform vec4 uPool; uniform vec3 uPoolC; uniform vec4 uGlow[8];
vec3 three(sampler2D t, vec2 q){ q.y = clamp(q.y, uHalf, 1. - uHalf) / 3.; return vec3(dec(texture(t, q).r), dec(texture(t, q + vec2(0., 1./3.)).r), dec(texture(t, q + vec2(0., 2./3.)).r)); }
void main(){
  vec2 p = place(s), q = (p - uCrop.xy) / uCrop.zw; if (q.x < 0. || q.y < 0. || q.x > 1. || q.y > 1.) { o = vec4(0., 0., 0., uFeather > 0. ? 0. : uAlpha); return; }
  vec3 l = three(uA, q); if (uMix > 0.) l = mix(l, three(uB, q), uMix); float g0 = l.g; l.g *= 1. - .88 * smoothstep(.2, 1.7, l.r * uRed.r / (l.g * uCold.g + 1e-5));   // red and cold do not mix to pink: the stronger one takes the place
  float em = 1.; for (int i = 0; i < 8; i++) { if (uGlow[i].z <= 0.) continue; vec2 d = (p - uGlow[i].xy) * vec2(uAsp, 1.) / uGlow[i].z; em += uGlow[i].w * exp(-dot(d, d)); }
  vec3 c = l.r * uRed + l.g * uCold + l.b * uEmber * max(em, 0.);
  if (uPool.w > 0.) { vec2 d = (p - uPool.xy) * vec2(uAsp, 1.) / uPool.z; float w = uPool.w * exp(-dot(d, d)), n = min(uPoolC.g, uPoolC.b); c *= 1. - min(.92, w * n * 1.3); c.gb *= 1. - min(.85, w * (1. - n) * .45); c += (l.r * (.5 - .3 * n) + g0 * .7) * uPoolC * w; }   // in red light the cold one steps back: red never turns pink
  if (c.r > c.g) { float k = smoothstep(.22, .62, (c.r - c.g) / (c.r + 1e-5)); c = vec3(mix(c.g * 1.12, c.r, k), c.gb * mix(1., .16, k)); }
  if (uView.z > 1.) c *= smoothstep(0., min((uView.z - 1.) * 4., .18) + 1e-4, min(p.x, 1. - p.x));   // wider than the picture: its sides sink into the dark
  vec2 e = min(q, 1. - q) * uCrop.zw * vec2(uAsp, 1.); float a = uFeather > 0. ? smoothstep(0., uFeather, min(e.x, e.y)) : 1.;
  o = vec4(c, a * uAlpha);
}`,
  // something written or shown on a surface of the plate: uH maps plate points to the surface (0..1)
  decal: HEAD + PLACE + `
uniform sampler2D uT; uniform mat3 uH; uniform vec4 uTint, uUV, uCyl; uniform float uKind, uEmboss, uRound; uniform vec2 uPx, uJar, uCut;
void main(){
  vec2 pp = place(s); if (pp.y > uCut.y || pp.y < uCut.x) discard; vec3 h = uH * vec3(pp, 1.); vec2 q = h.xy / h.z; float jar = 1.; if (uJar.x > 0.) { float X = clamp(q.x * 2. - 1., -1., 1.), cs = sqrt(1. - X * X); q = vec2(asin(X) / 3.14159 * uJar.y + .5, (q.y - uJar.x * cs) / (1. - uJar.x)); jar = cs * (.35 + .65 * cs) * smoothstep(0., .05, q.y) * smoothstep(1., .9, q.y); }
  if (q.x < 0. || q.y < 0. || q.x > 1. || q.y > 1. || h.z <= 0.) discard;
  float edge = uRound > 0. ? 1. - smoothstep(.5 - uRound, .5, length(q - .5)) : 1.; if (uCyl.x > 0.) { float y = q.y * 2. - 1.; float a = asin(clamp(y, -1., 1.)); edge = smoothstep(1., .93, abs(y)); q.y = fract(a / 6.2831853 + uCyl.y); }
  vec2 u = uUV.xy + q * uUV.zw; vec4 t = texture(uT, u);
  if (uKind < .5) { vec3 k = t.rgb * t.rgb; if (uEmboss > 0.) { float a = texture(uT, u - uPx).r, b = texture(uT, u + uPx).r; k += max(b - a, 0.) * uEmboss * .5; k *= 1. - max(a - b, 0.) * uEmboss * .55; } k = min(k, uTint.rgb); o = vec4(mix(vec3(1.), k, uTint.a * edge * t.a), 1.); }   // ink: multiplies the light that lies there
  else o = vec4(t.rgb * t.rgb * uTint.rgb, t.a) * uTint.a * edge * jar;                                             // light: adds
}`,
  // small round light (sparks, eyes, drops): many at once
  dots: HEAD + `
in vec4 vC; in vec2 vQ; void main(){ float r = dot(vQ, vQ); o = vec4(vC.rgb * vC.a * (exp(-r * 5.) - .0067), 0.); }`,
  down: HEAD + `uniform sampler2D uT; uniform vec2 uPx; void main(){ vec3 c = vec3(0.); for (int y = -1; y <= 1; y += 2) for (int x = -1; x <= 1; x += 2) c += min(texture(uT, vec2(s.x, 1. - s.y) + vec2(x, y) * uPx).rgb, vec3(12.)); o = vec4(c * .25, 1.); }`,
  up: HEAD + `uniform sampler2D uT; uniform vec2 uPx; uniform float uK; void main(){ vec2 t = vec2(s.x, 1. - s.y); vec3 c = texture(uT, t).rgb * 4.; for (int i = 0; i < 8; i++) { float a = float(i) * .7854; c += texture(uT, t + vec2(cos(a), sin(a)) * uPx * 1.6).rgb * (i % 2 == 0 ? 2. : 1.); } o = vec4(c / 16. * uK, 1.); }`,
  film: HEAD + `uniform sampler2D uT, uBloom; uniform vec4 uLook; uniform vec2 uSize; uniform float uTime;
float rnd(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main(){
  vec2 u = vec2(s.x, 1. - s.y); vec3 x = texture(uT, u).rgb + texture(uBloom, u).rgb * uLook.z;   // a picture drawn into a texture stands on its foot, the page counts from the top
  vec2 v = (s - .5) * vec2(1., .92); x *= uLook.x * (1. - uLook.y * smoothstep(.12, .62, dot(v, v) * 1.55));
  float m = max(x.r, max(x.g, x.b)) + 1e-6, t = min(m * (1. + m / 9.) / (1. + m) * 1.12, 1.); vec3 c = x / m; c += (1. - c) * clamp((m - 2.5) / 14., 0., .55) * mix(1., .035, clamp(1.25 - 5. * max(c.g, c.b), 0., 1.));   // the brightest channel is bent, the colour stays
  c = pow(clamp(c * t, 0., 1.), vec3(1. / 2.2));
  float g = rnd(floor(s * uSize) + floor(uTime * 24.) * 17.) - .5; c += g * (.020 + .030 * (1. - c.r)) * uLook.w;
  o = vec4(c, 1.);
}`,
};
const VD = `#version 300 es
in vec2 a; in vec4 p; in vec4 c; out vec4 vC; out vec2 vQ; out vec2 s; uniform vec4 uView; uniform vec2 uR;
void main(){ vQ = a * 2. - 1.; vC = c; vec2 q = (p.xy - uView.xy) / uView.zw + .5; s = q + vQ * p.zw * uR; gl_Position = vec4(s * vec2(2., -2.) + vec2(-1., 1.), 0., 1.); }`;

// loose flat things (tags, cards, glass plates) that stand in the room of the plate: middle, half width and half height as vectors, piece of the texture, light
const VC = `#version 300 es
in vec2 a; in vec3 p, u, v; in vec4 t, l; out vec2 q; out vec4 vL; uniform mat4 uCam; uniform vec4 uView;
void main(){ vec2 k = a * 2. - 1.; vec4 h = uCam * vec4(p + u * k.x - v * k.y, 1.); vec2 at = (vec2(h.x, -h.y) / h.w * .5 + .5 - uView.xy) / uView.zw + .5; q = t.xy + a * t.zw; vL = l; gl_Position = vec4((at * vec2(2., -2.) + vec2(-1., 1.)) * h.w, 0., h.w); }`;
const FC = HEAD.replace('in vec2 s;', 'in vec2 q; in vec4 vL;') + `uniform sampler2D uT; uniform float uKind; void main(){ vec4 t = texture(uT, q); float a = t.a * vL.a; o = uKind > .5 ? vec4(t.rgb * t.rgb * vL.rgb * a, 0.) : vec4(t.rgb * t.rgb * vL.rgb * a, a); }`;
const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; };
export const camOf = cam => cam.m ||= mul(cam.proj, cam.view);
export const project = (cam, p) => { const m = camOf(cam), f = i => m[i] * p[0] + m[i + 4] * p[1] + m[i + 8] * p[2] + m[i + 12], w = f(3); return [.5 + f(0) / w / 2, .5 - f(1) / w / 2, w]; };

export function open(canvas) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: false });
  if (!gl) return null;
  const half = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'); gl.getExtension('OES_texture_float_linear');
  const prog = (v, f, names = ['a']) => {
    const p = gl.createProgram();
    for (const [k, src] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const x = gl.createShader(k); gl.shaderSource(x, src); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS) && !gl.isContextLost()) throw Error(gl.getShaderInfoLog(x) + '\n' + src.slice(0, 200)); gl.attachShader(p, x); }
    names.forEach((n, i) => gl.bindAttribLocation(p, i, n)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw Error(gl.getProgramInfoLog(p));
    const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const k = gl.getActiveUniform(p, i).name.replace('[0]', ''); u[k] = gl.getUniformLocation(p, k); }
    return { p, u };
  };
  const P = { plate: prog(V, F.plate), decal: prog(V, F.decal), dots: prog(VD, F.dots, ['a', 'p', 'c']), down: prog(V, F.down), up: prog(V, F.up), film: prog(V, F.film), cards: prog(VC, FC, ['a', 'p', 'u', 'v', 't', 'l']) };
  const quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  const vao = gl.createVertexArray(); gl.bindVertexArray(vao); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const dotBuf = gl.createBuffer(), dotVao = gl.createVertexArray(); gl.bindVertexArray(dotVao); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ARRAY_BUFFER, dotBuf);
  for (const i of [1, 2]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 32, (i - 1) * 16); gl.vertexAttribDivisor(i, 1); }
  const cardBuf = gl.createBuffer(), cardVao = gl.createVertexArray(); gl.bindVertexArray(cardVao); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ARRAY_BUFFER, cardBuf);
  [[1, 3, 0], [2, 3, 3], [3, 3, 6], [4, 4, 9], [5, 4, 13]].forEach(([i, n, o]) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 68, o * 4); gl.vertexAttribDivisor(i, 1); }); let cardA = new Float32Array(17 * 256);
  gl.bindVertexArray(null); gl.disable(gl.DEPTH_TEST); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);

  const filter = (min, wrap = gl.CLAMP_TO_EDGE) => { gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, min); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap); };
  const grey = img => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, img); filter(gl.LINEAR); return { t, w: img.width, h: img.height }; };
  const colour = (src, old, mip) => {                      // a canvas, a picture or a film
    const t = old?.t || gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, src);
    if (!old) filter(mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); if (mip) gl.generateMipmap(gl.TEXTURE_2D); return { t, w: src.videoWidth || src.width, h: src.videoHeight || src.height };
  };
  const drop = x => x && gl.deleteTexture(x.t);
  const none = grey(new ImageData(1, 1));

  let W = 0, H = 0, hdr, depthBuf, chain = [];
  const target = (w, h, z) => {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    if (half) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); filter(gl.LINEAR);
    const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    if (z) { depthBuf = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, depthBuf); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depthBuf); }
    return { t, f, w, h };
  };
  const size = (w, h) => {
    if (w === W && h === H) return; W = w; H = h; canvas.width = w; canvas.height = h;
    for (const x of [hdr, ...chain]) if (x) { gl.deleteTexture(x.t); gl.deleteFramebuffer(x.f); } if (depthBuf) gl.deleteRenderbuffer(depthBuf);
    hdr = target(w, h, true); chain = []; for (let i = 1, a = w, b = h; i <= 5; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); chain.push(target(a, b)); }
  };
  const bind = (unit, tex, loc) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(loc, unit); };
  const draw = (p, box = [0, 0, 1, 1]) => { gl.uniform4fv(p.u.uBox, box); gl.bindVertexArray(vao); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };

  // what the whole picture shares: which part of the plate is seen, pushes, rings on the water, depth
  const S = { view: [.5, .5, 1, 1], asp: 16 / 9, shift: [0, 0], push: [], swing: null, ring: [], glow: [], depth: null, mid: .5, red: 1, cold: .35, ember: 0, tint: { red: [1, .010, .014], cold: [.74, .86, 1], ember: [1, .012, .014] }, exp: 1, vig: .75, bloom: .10, grain: 1, pool: null };
  const pushA = new Float32Array(16), moveA = new Float32Array(16), ringA = new Float32Array(24), glowA = new Float32Array(32);
  const shared = p => {
    gl.useProgram(p.p); const u = p.u; gl.uniform4fv(u.uView, S.view); gl.uniform2fv(u.uShift, S.shift); gl.uniform1f(u.uAsp, S.asp);
    pushA.fill(0); moveA.fill(0); ringA.fill(0); S.push.slice(0, 4).forEach((x, i) => { pushA.set([x.x, x.y, x.r, x.ry || x.r], i * 4); moveA.set([x.dx || 0, x.dy || 0, x.core || 0, x.grow || 0], i * 4); }); S.ring.slice(-6).forEach((x, i) => ringA.set([x.x, x.y, x.r, x.k], i * 4));
    gl.uniform4fv(u.uPush, pushA); gl.uniform4fv(u.uMove, moveA); gl.uniform4fv(u.uRing, ringA); { const w = S.swing; gl.uniform4f(u.uSwing, w ? w.from[0] : 0, w ? w.from[1] : 0, w ? w.a : 0, 0); gl.uniform4f(u.uHung, w ? w.at[0] : 0, w ? w.at[1] : 0, w ? w.across : 1, w ? w.up : 1); } gl.uniform2f(u.uHasDepth, S.depth ? 1 : 0, S.mid); bind(2, S.depth ? S.depth.t : none.t, u.uDepth);
  };
  const scale = (t, k) => [t[0] * k, t[1] * k, t[2] * k];
  // where a plate rectangle lies on the screen, so that small things draw small boxes
  const boxOf = r => { const v = S.view, g = .012; const b = [(r[0] - g - v[0]) / v[2] + .5, (r[1] - g - v[1]) / v[3] + .5, (r[0] + r[2] + g - v[0]) / v[2] + .5, (r[1] + r[3] + g - v[1]) / v[3] + .5]; return [Math.max(0, b[0]), Math.max(0, b[1]), Math.min(1, b[2]), Math.min(1, b[3])]; };

  const api = {
    gl, S, grey, colour, drop, size, get w() { return W; }, get h() { return H; }, half: !!half,
    begin() { gl.bindFramebuffer(gl.FRAMEBUFFER, hdr.f); gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 1); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); },
    // plate(a): the whole picture. o: {b, mix} the next frame; {crop:[x,y,w,h]} a moving part in its place; {alpha}
    plate(a, o = {}) {
      const p = P.plate; shared(p); const u = p.u; bind(0, a.t, u.uA); bind(1, (o.b || a).t, u.uB); gl.uniform1f(u.uMix, o.b ? o.mix : 0); gl.uniform1f(u.uHalf, 1.5 / a.h);
      gl.uniform4fv(u.uCrop, o.crop || [0, 0, 1, 1]); gl.uniform1f(u.uFeather, o.crop ? (o.feather ?? .008) : 0); gl.uniform1f(u.uAlpha, o.alpha ?? 1);
      gl.uniform3fv(u.uRed, scale(S.tint.red, S.red)); gl.uniform3fv(u.uCold, scale(S.tint.cold, S.cold)); gl.uniform3fv(u.uEmber, scale(o.emberTint || S.tint.ember, o.ember ?? S.ember));
      gl.uniform4fv(u.uPool, S.pool ? [S.pool.x, S.pool.y, S.pool.r, S.pool.k] : [0, 0, 1, 0]); gl.uniform3fv(u.uPoolC, S.pool?.c || [1, 0, 0]);
      glowA.fill(0); S.glow.slice(0, 8).forEach((x, i) => glowA.set([x.x, x.y, x.r, x.k], i * 4)); gl.uniform4fv(u.uGlow, glowA);
      const see = o.crop || (o.alpha ?? 1) < 1; if (see) { gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); } draw(p, o.crop ? boxOf(o.crop) : undefined); if (see) gl.disable(gl.BLEND);
    },
    // decal(tex, corners): corners = four plate points (top left, top right, bottom right, bottom left)
    decal(tex, c, o = {}) {
      const xs = c.map(q => q[0]), ys = c.map(q => q[1]), x = Math.min(...xs), y = Math.min(...ys), where = boxOf([x, y, Math.max(...xs) - x, Math.max(...ys) - y]); if (where[2] <= where[0] || where[3] <= where[1]) return;      // not in sight: nothing to draw
      const p = P.decal; shared(p); const u = p.u; bind(0, tex.t, u.uT); gl.uniformMatrix3fv(u.uH, false, unit(c)); gl.uniform4fv(u.uTint, [...(o.tint || [1, 1, 1]), o.alpha ?? 1]); gl.uniform4fv(u.uUV, o.uv || [0, 0, 1, 1]);
      gl.uniform4fv(u.uCyl, o.cyl != null ? [1, o.cyl, 0, 0] : [0, 0, 0, 0]); gl.uniform1f(u.uKind, o.light ? 1 : 0); gl.uniform1f(u.uEmboss, o.emboss || 0); gl.uniform1f(u.uRound, o.round || 0); gl.uniform2f(u.uCut, o.from ?? -9, o.cut ?? 9); gl.uniform2fv(u.uJar, o.jar || [0, 1]); gl.uniform2f(u.uPx, 1.2 / tex.w, 1.6 / tex.h);
      gl.enable(gl.BLEND); gl.blendFunc(...(o.light ? [gl.ONE, gl.ONE] : [gl.DST_COLOR, gl.ZERO])); draw(p, where); gl.disable(gl.BLEND);
    },
    // dots([[x, y, radius, r, g, b, strength], ...]): plate points; radius in parts of the plate's height
    dots(list) {
      if (!list.length) return; const a = new Float32Array(list.length * 8); list.forEach((d, i) => a.set([d[0], d[1], d[2] / S.asp, d[2], d[3], d[4], d[5], d[6]], i * 8));
      const p = P.dots; gl.useProgram(p.p); gl.uniform4fv(p.u.uView, S.view); gl.uniform2f(p.u.uR, 1 / S.view[2], 1 / S.view[3]); gl.bindBuffer(gl.ARRAY_BUFFER, dotBuf); gl.bufferData(gl.ARRAY_BUFFER, a, gl.STREAM_DRAW);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.bindVertexArray(dotVao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, list.length); gl.disable(gl.BLEND);
    },
    // cards(tex, cam, [[mx,my,mz, ux,uy,uz, vx,vy,vz, s,t,sw,th, r,g,b,a], ...], {light}): u = half width to the right, v = half height upwards
    cards(tex, cam, list, o = {}) {
      const n = list.length; if (!n) return; if (cardA.length < n * 17) cardA = new Float32Array(n * 34); for (let i = 0; i < n; i++) cardA.set(list[i], i * 17);
      const p = P.cards; gl.useProgram(p.p); bind(0, tex.t, p.u.uT); gl.uniformMatrix4fv(p.u.uCam, false, camOf(cam)); gl.uniform4fv(p.u.uView, S.view); gl.uniform1f(p.u.uKind, o.light ? 1 : 0); gl.bindBuffer(gl.ARRAY_BUFFER, cardBuf); gl.bufferData(gl.ARRAY_BUFFER, cardA.subarray(0, n * 17), gl.STREAM_DRAW);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, o.light ? gl.ONE : gl.ONE_MINUS_SRC_ALPHA); gl.bindVertexArray(cardVao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n); gl.disable(gl.BLEND);
    },
    end(time) {
      gl.disable(gl.BLEND); gl.depthMask(false); gl.disable(gl.DEPTH_TEST); let src = hdr;
      if (S.bloom > 0) {
        for (const d of chain) { gl.bindFramebuffer(gl.FRAMEBUFFER, d.f); gl.viewport(0, 0, d.w, d.h); gl.useProgram(P.down.p); bind(0, src.t, P.down.u.uT); gl.uniform2f(P.down.u.uPx, .5 / src.w, .5 / src.h); draw(P.down); src = d; }
        for (let i = chain.length - 2; i >= 0; i--) { const d = chain[i]; gl.bindFramebuffer(gl.FRAMEBUFFER, d.f); gl.viewport(0, 0, d.w, d.h); gl.useProgram(P.up.p); bind(0, src.t, P.up.u.uT); gl.uniform2f(P.up.u.uPx, 1 / src.w, 1 / src.h); gl.uniform1f(P.up.u.uK, .9); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); draw(P.up); gl.disable(gl.BLEND); src = d; }
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); const p = P.film; gl.useProgram(p.p); bind(0, hdr.t, p.u.uT); bind(1, chain[0].t, p.u.uBloom); gl.uniform4f(p.u.uLook, S.exp, S.vig, S.bloom * .33, S.grain); gl.uniform2f(p.u.uSize, W, H); gl.uniform1f(p.u.uTime, time % 97); draw(p);
    },
    prog, bind, hdr: () => hdr,
  };
  return api;
}

// the matrix that takes plate points inside four corners to 0..1
export function unit(c) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = c, dx1 = x1 - x2, dy1 = y1 - y2, dx2 = x3 - x2, dy2 = y3 - y2, sx = x0 - x1 + x2 - x3, sy = y0 - y1 + y2 - y3, det = dx1 * dy2 - dx2 * dy1;
  const g = (sx * dy2 - dx2 * sy) / det, h = (dx1 * sy - sx * dy1) / det, a = x1 - x0 + g * x1, b = x3 - x0 + h * x3, d = y1 - y0 + g * y1, e = y3 - y0 + h * y3;
  const m = [a, b, x0, d, e, y0, g, h, 1], A = m[4] * m[8] - m[5] * m[7], B = m[5] * m[6] - m[3] * m[8], C = m[3] * m[7] - m[4] * m[6], D = m[0] * A + m[1] * B + m[2] * C;
  const inv = [A, m[2] * m[7] - m[1] * m[8], m[1] * m[5] - m[2] * m[4], B, m[0] * m[8] - m[2] * m[6], m[2] * m[3] - m[0] * m[5], C, m[1] * m[6] - m[0] * m[7], m[0] * m[4] - m[1] * m[3]].map(v => v / D);
  return new Float32Array([inv[0], inv[3], inv[6], inv[1], inv[4], inv[7], inv[2], inv[5], inv[8]]);
}
