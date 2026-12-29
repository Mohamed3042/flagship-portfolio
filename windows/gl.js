// A small WebGL2 helper: programs, meshes with instances, textures, matrices. Nothing about the house in here.
export function open(canvas, o = {}) {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: true, depth: true, stencil: true, powerPreference: "high-performance", ...o }); if (!gl) return null;
  const aniso = gl.getExtension("EXT_texture_filter_anisotropic");
  const shader = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, "#version 300 es\nprecision highp float;precision highp int;\n" + src); gl.compileShader(s); return s; };

  function program(vs, fs, attribs) {
    const p = gl.createProgram(), a = shader(gl.VERTEX_SHADER, vs), b = shader(gl.FRAGMENT_SHADER, fs); gl.attachShader(p, a); gl.attachShader(p, b); attribs.forEach((n, i) => gl.bindAttribLocation(p, i, n)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error("shader: " + (gl.getShaderInfoLog(a) || gl.getShaderInfoLog(b) || gl.getProgramInfoLog(p)));
    const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); let unit = 0;
    for (let i = 0; i < n; i++) { const f = gl.getActiveUniform(p, i), name = f.name.replace("[0]", ""), at = gl.getUniformLocation(p, f.name), tex = f.type === gl.SAMPLER_2D || f.type === gl.SAMPLER_2D_ARRAY; u[name] = { at, type: f.type, unit: tex ? unit++ : -1 }; }
    return { p, set(values) { gl.useProgram(p); for (const k in values) { const f = u[k], v = values[k]; if (!f || v == null) continue;
      if (f.unit >= 0) { gl.activeTexture(gl.TEXTURE0 + f.unit); gl.bindTexture(f.type === gl.SAMPLER_2D ? gl.TEXTURE_2D : gl.TEXTURE_2D_ARRAY, v.tex || v); gl.uniform1i(f.at, f.unit); }
      else if (f.type === gl.FLOAT) typeof v === "number" ? gl.uniform1f(f.at, v) : gl.uniform1fv(f.at, v); else if (f.type === gl.FLOAT_VEC2) gl.uniform2fv(f.at, v); else if (f.type === gl.FLOAT_VEC3) gl.uniform3fv(f.at, v); else if (f.type === gl.FLOAT_VEC4) gl.uniform4fv(f.at, v);
      else if (f.type === gl.FLOAT_MAT4) gl.uniformMatrix4fv(f.at, false, v); else if (f.type === gl.INT || f.type === gl.BOOL) gl.uniform1i(f.at, v); } } };
  }

  /** parts: [[Float32Array, size, perInstance], ...] in the order of the program's attributes. */
  function mesh(parts, index) {
    const vao = gl.createVertexArray(), bufs = []; gl.bindVertexArray(vao);
    parts.forEach(([data, size, each], i) => { const b = gl.createBuffer(); bufs.push(b); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, each ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, size, gl.FLOAT, false, 0, 0); if (each) gl.vertexAttribDivisor(i, 1); });
    let count = parts[0][0].length / parts[0][1], big = false;
    if (index) { const b = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, index, gl.STATIC_DRAW); count = index.length; big = index instanceof Uint32Array; }
    gl.bindVertexArray(null);
    return { update(i, data) { gl.bindBuffer(gl.ARRAY_BUFFER, bufs[i]); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data); },
      draw(times = 0, mode = gl.TRIANGLES) { gl.bindVertexArray(vao); if (index) { const t = big ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT; times ? gl.drawElementsInstanced(mode, count, t, 0, times) : gl.drawElements(mode, count, t, 0); } else times ? gl.drawArraysInstanced(mode, 0, count, times) : gl.drawArrays(mode, 0, count); gl.bindVertexArray(null); } };
  }

  /** src: picture, video, canvas, or {w,h,data}. srgb pictures are read as light, not as numbers. */
  function texture(src, { srgb = false, mips = true, repeat = false, nearest = false, float = false } = {}) {
    const tex = gl.createTexture(), t = { tex, w: 1, h: 1 }, inner = float ? gl.RGBA16F : srgb ? gl.SRGB8_ALPHA8 : gl.RGBA8, wrap = repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE;
    t.put = (s) => { gl.bindTexture(gl.TEXTURE_2D, tex); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
      if (s.data !== undefined) gl.texImage2D(gl.TEXTURE_2D, 0, inner, s.w, s.h, 0, gl.RGBA, float ? gl.FLOAT : gl.UNSIGNED_BYTE, s.data); else gl.texImage2D(gl.TEXTURE_2D, 0, inner, gl.RGBA, gl.UNSIGNED_BYTE, s);
      t.w = s.w || s.videoWidth || s.naturalWidth || s.width; t.h = s.h || s.videoHeight || s.naturalHeight || s.height; if (mips) gl.generateMipmap(gl.TEXTURE_2D); return t; };
    t.free = () => gl.deleteTexture(tex); t.put(src || { w: 1, h: 1, data: new Uint8Array([0, 0, 0, 255]) });
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, nearest ? gl.NEAREST : mips ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, nearest ? gl.NEAREST : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
    if (aniso && mips) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8); return t;
  }
  return { gl, program, mesh, texture };
}

// Column-major 4x4 matrices. The world: x along the wall, y up, z towards the visitor.
export const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; };
export const persp = (fovy, aspect, n, f) => { const t = 1 / Math.tan(fovy / 2); return new Float32Array([t / aspect, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]); };
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
export const lookAt = (e, t, roll = 0) => { const z = unit(sub(e, t)), x = unit(cross([Math.sin(roll), Math.cos(roll), 0], z)), y = cross(z, x); return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]); };
export const project = (m, p) => { const q = [0, 1, 2, 3].map((r) => m[r] * p[0] + m[4 + r] * p[1] + m[8 + r] * p[2] + m[12 + r]); return [q[0] / q[3], q[1] / q[3], q[2] / q[3], q[3]]; };
