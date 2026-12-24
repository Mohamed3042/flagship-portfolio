// MATTER: the graphics card side. build(layout) once, draw(state) per picture. No library.
import * as S from "./shaders.js";

const DIST_MAX = 48;            // px, how far the letter distance is known

export function matter(canvas) {
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance", preserveDrawingBuffer: false });
  if (!gl) return null;
  const f32 = gl.getExtension("EXT_color_buffer_float"), f16 = gl.getExtension("EXT_color_buffer_half_float"); gl.getExtension("OES_texture_float_linear"); const aniso = gl.getExtension("EXT_texture_filter_anisotropic");
  if (!f32 && !f16) return null;
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return o; };
  const vs = sh(gl.VERTEX_SHADER, S.VS), progs = {};
  for (const k of ["SEED", "JUMP", "DIST", "DOT", "HEIGHT", "SCENE", "DOWN", "POST"]) { const o = gl.createProgram(), fs = sh(gl.FRAGMENT_SHADER, S[k]); gl.attachShader(o, k === "DOT" ? sh(gl.VERTEX_SHADER, S.DOT_VS) : vs); gl.attachShader(o, fs); gl.bindAttribLocation(o, 0, "p"); gl.linkProgram(o); progs[k] = { o, fs, k }; }
  const use = (k) => { const p = progs[k]; if (!p.u) { if (!gl.getProgramParameter(p.o, gl.LINK_STATUS)) console.error(k, gl.getShaderInfoLog(p.fs), gl.getProgramInfoLog(p.o)); p.u = {}; for (let i = gl.getProgramParameter(p.o, gl.ACTIVE_UNIFORMS); i--;) { const a = gl.getActiveUniform(p.o, i); p.u[a.name.replace(/\[0\]$/, "")] = [gl.getUniformLocation(p.o, a.name), a.type, a.size]; } } gl.useProgram(p.o); return p; };
  const set = (p, v) => { let unit = 0; for (const [k, [loc, type, n]] of Object.entries(p.u)) { const x = v[k]; if (x === undefined) { console.error("no value for", p.k, k); continue; }
    if (type === gl.SAMPLER_2D) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, x.t); gl.uniform1i(loc, unit++); } else if (type === gl.FLOAT) gl.uniform1f(loc, x); else if (type === gl.INT) gl.uniform1i(loc, x); else gl[`uniform${type === gl.FLOAT_VEC2 ? 2 : type === gl.FLOAT_VEC3 ? 3 : 4}fv`](loc, x); } };
  const tex = (w, h, [i, f, t], { data = null, lin = true, mip = false, fb = false } = {}) => { const o = { t: gl.createTexture(), w, h, mip }; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, o.t); gl.texImage2D(gl.TEXTURE_2D, 0, i, w, h, 0, f, t, data); if (mip) gl.generateMipmap(gl.TEXTURE_2D); const m = lin ? gl.LINEAR : gl.NEAREST; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, m); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : m); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (fb) { o.f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, o.f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, o.t, 0); } return o; };
  const drop = (o) => { if (!o) return; gl.deleteTexture(o.t); if (o.f) gl.deleteFramebuffer(o.f); };
  const pass = (k, to, v) => { const p = use(k); gl.bindFramebuffer(gl.FRAMEBUFFER, to ? to.f : null); gl.viewport(0, 0, to ? to.w : canvas.width, to ? to.h : canvas.height); set(p, v); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const mips = (o) => { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, o.t); gl.generateMipmap(gl.TEXTURE_2D); };
  const RGBA = [gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT], RGBAF = [gl.RGBA16F, gl.RGBA, gl.FLOAT], RG = f32 ? [gl.RG16F, gl.RG, gl.HALF_FLOAT] : RGBA, R = f32 ? [gl.R16F, gl.RED, gl.HALF_FLOAT] : RGBA;

  // The acts live on the same card (acts/stage.js). So whatever is changed here is put back after every picture: they may load in small pieces in between
  const take = () => { gl.bindVertexArray(null); for (const k of [gl.BLEND, gl.DEPTH_TEST, gl.CULL_FACE, gl.SCISSOR_TEST, gl.STENCIL_TEST, gl.RASTERIZER_DISCARD]) gl.disable(k); gl.blendEquation(gl.FUNC_ADD); gl.colorMask(true, true, true, true); gl.bindBuffer(gl.PIXEL_UNPACK_BUFFER, null); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); };
  const give = () => { gl.bindVertexArray(api.vao); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.BROWSER_DEFAULT_WEBGL); };

  let M = {}, B = {}, size = "";
  const api = {
    vao: null,   // the acts' own, set by the shell
    gl, maxTex: gl.getParameter(gl.MAX_TEXTURE_SIZE),
    // L: { sheet, E, printed (canvas over the sheet), k (texels per px), field }
    build(L) {
      take();
      for (const o of Object.values(M)) drop(o); M = {};
      const c = L.printed, uN = [c.width, c.height];
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
      M.C = { t: gl.createTexture(), w: c.width, h: c.height }; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, M.C.t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); if (aniso) gl.texParameteri(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      let a = tex(...uN, RG, { lin: false, fb: true }), b = tex(...uN, RG, { lin: false, fb: true });
      pass("SEED", a, { tC: M.C, uN });
      for (let s = 2 ** Math.floor(Math.log2(DIST_MAX * L.k)); s >= 1; s /= 2) { pass("JUMP", b, { tA: a, uN, uStep: s }); [a, b] = [b, a]; }
      M.S = tex(...uN, R, { fb: true, mip: true }); pass("DIST", M.S, { tA: a, tC: M.C, uN, uPx: 1 / L.k, uMax: DIST_MAX }); mips(M.S); drop(a); drop(b);
      const nw = Math.min(2560, Math.round(L.sheet.w * 1.25)), nh = Math.round(nw * L.sheet.h / L.sheet.w), sig = S.THREAD_SIGMA * L.E, p = use("DOT"); M.N = tex(nw, nh, RGBA, { fb: true });
      const d = L.field.dots, vb = gl.createBuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, M.N.f); gl.viewport(0, 0, nw, nh); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
      gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0); set(p, { uSheet: [L.sheet.x, L.sheet.y, L.sheet.w, L.sheet.h], uN: [nw, nh], uSig: sig, uNorm: .035 / (S.THREAD_SIGMA * Math.sqrt(2 * Math.PI)) }); gl.drawArrays(gl.POINTS, 0, d.length / 4);
      gl.disable(gl.BLEND); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.deleteBuffer(vb);
      M.A = tex(L.field.w, L.field.h, RGBAF, { data: L.field.a }); M.B = tex(L.field.w, L.field.h, RGBAF, { data: L.field.b }); give();
    },
    size(w, h, scale, heightScale) { const k = [w, h, scale, heightScale].join(); if (k === size) return; size = k; take(); for (const o of Object.values(B)) drop(o);
      const sw = Math.round(w * scale), sh = Math.round(h * scale); canvas.width = sw; canvas.height = sh; B = { H: tex(Math.round(sw * heightScale), Math.round(sh * heightScale), RGBA, { fb: true, mip: true }), I: tex(sw, sh, RGBA, { fb: true, mip: true }), G: tex(sw >> 2, sh >> 2, RGBA, { fb: true, mip: true }) }; give(); },
    sleep() { for (const o of Object.values(B)) drop(o); B = {}; size = ""; },   // while the acts play, the big pictures are given back
    // v: all uniforms of the state (camera, story numbers, lamps)
    draw(v) {
      take();
      const u = { ...v, tA: M.A, tB: M.B, tS: M.S, tN: M.N, tC: M.C, tH: B.H, tI: B.I, uHS: [B.H.w, B.H.h], uAN: [M.A.w, M.A.h], uNN: [M.N.w, M.N.h], uRes: [canvas.width, canvas.height], uPx: canvas.height / v.uView[1] };
      if (v.uZ > .01) { pass("HEIGHT", B.H, u); mips(B.H); } else { gl.bindFramebuffer(gl.FRAMEBUFFER, B.H.f); gl.clearColor(0, -99, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); mips(B.H); }
      pass("SCENE", B.I, u); mips(B.I); pass("DOWN", B.G, { tI: B.I, uN: [B.G.w, B.G.h], uDeep: v.uDeep }); mips(B.G); pass("POST", null, { ...u, tB: B.G }); give();
    },
    done() { gl.finish(); const p = new Uint8Array(4); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, p); },
  };
  return api;
}
