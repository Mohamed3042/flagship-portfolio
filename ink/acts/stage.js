// The one stage of the black side. One canvas, one context, one light, one film finish; the acts come and go on it. An act never makes its own canvas.
const HEAD = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
`;
const QUAD = HEAD + `out vec2 uv; void main(){ vec2 p = vec2(gl_VertexID & 1, gl_VertexID >> 1)*2.; uv = p; gl_Position = vec4(p*2. - 1., 0., 1.); }`;

// The room every act stands in: true black, one long white softbox overhead, nothing else. wet() is the one material of the body.
export const ROOM = `
float hash12(vec2 p){ vec3 q = fract(vec3(p.xyx)*.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y)*q.z); }
float noise(vec2 p){ vec2 i = floor(p), f = p - i; f = f*f*f*(f*(f*6. - 15.) + 10.); return mix(mix(hash12(i), hash12(i + vec2(1,0)), f.x), mix(hash12(i + vec2(0,1)), hash12(i + vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0., a = .5; for(int i = 0; i < 5; i++){ s += a*noise(p); p = mat2(1.6, 1.2, -1.2, 1.6)*p; a *= .5; } return s; }
// The light. A: a long narrow softbox overhead that runs away into the distance (long streaks). B: a low window far back on the left (rims, crests, everything seen flat). r: reflected direction, y up. soft: 0 mirror .. 1 dull
float lampA(vec3 r, float soft){ if(r.y <= .001) return 0.; vec2 p = r.xz/r.y - vec2(.42, 3.1); p = mat2(.966, .259, -.259, .966)*p; vec2 d = abs(p) - vec2(.12, 2.7); float e = .012 + soft*.55; return (1. - smoothstep(-e, e, d.x))*(1. - smoothstep(-e*2., e*2. + .3, d.y)); }
float lampB(vec3 r, float soft){ float az = atan(r.x, r.z) + .62, el = r.y; float w = .10 + soft*.5; return smoothstep(.40 + w, .40 - w, abs(az))*smoothstep(-.01, .05 + soft*.1, el)*smoothstep(.34 + w, .16, el)*1.5*mix(.25, 1., smoothstep(-.45, .35, az))*mix(.30, 1., smoothstep(0., .24, el)); }
vec3 room(vec3 r, float soft){ return vec3(1., .985, .96)*(lampA(r, soft)*7. + lampB(r, soft)*.85 + .010*smoothstep(-.1, .6, r.y)); }
float fresnel(float c, float f0){ return f0 + (1. - f0)*pow(clamp(1. - c, 0., 1.), 5.); }
vec3 wet(vec3 n, vec3 v, float soft){ return room(reflect(-v, n), soft)*fresnel(max(dot(n, v), 0.), .045); }  // n, v unit, v towards the eye. Nothing diffuse: where it mirrors nothing it is not there
`;
export { HEAD, QUAD };

export function createStage(canvas, opt = {}) {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "high-performance", preserveDrawingBuffer: !!opt.keep });
  if (!gl) return null;
  gl.getExtension("EXT_color_buffer_float"); gl.getExtension("EXT_color_buffer_half_float"); gl.getExtension("OES_texture_float_linear");
  gl.bindVertexArray(gl.createVertexArray());

  const S = { gl, canvas, w: 0, h: 0, scale: 1, time: 0, dt: 0, lang: opt.lang || "en", tall: false, calm: !!opt.calm, hand: { x: .5, y: .5, dx: 0, dy: 0, v: 0, down: false, held: 0, still: 0 } };

  S.program = (fs, vs = QUAD, name = "") => {
    const make = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src.startsWith("#version") ? src : HEAD + src); gl.compileShader(s); return s; };
    const p = gl.createProgram(), a = make(gl.VERTEX_SHADER, vs), b = make(gl.FRAGMENT_SHADER, fs); gl.attachShader(p, a); gl.attachShader(p, b); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { const log = [gl.getShaderInfoLog(a), gl.getShaderInfoLog(b), gl.getProgramInfoLog(p)].filter(Boolean).join("\n"); console.error("shader " + name + ": " + log); gl.deleteShader(a); gl.deleteShader(b); gl.deleteProgram(p); throw new Error("shader " + name); } gl.deleteShader(a); gl.deleteShader(b);   // from now on they go with their program
    const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const f = gl.getActiveUniform(p, i), k = f.name.replace("[0]", ""); u[k] = { at: gl.getUniformLocation(p, f.name), type: f.type, size: f.size }; }
    return { p, u };
  };
  // target(w, h, {fmt: "rgba16f"|"rg16f"|"r16f"|"rgba8", filter, wrap, mips}) -> { t, f, w, h }
  const FMT = { rgba16f: [gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT], rg16f: [gl.RG16F, gl.RG, gl.HALF_FLOAT], r16f: [gl.R16F, gl.RED, gl.HALF_FLOAT], rgba8: [gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE] };
  S.target = (w, h, { fmt = "rgba16f", filter = gl.LINEAR, wrap = gl.CLAMP_TO_EDGE, mips = false } = {}) => {
    w = Math.max(1, Math.round(w)); h = Math.max(1, Math.round(h)); const [i, f, t] = FMT[fmt], x = gl.createTexture(), b = gl.createFramebuffer();
    gl.bindTexture(gl.TEXTURE_2D, x); gl.texStorage2D(gl.TEXTURE_2D, mips ? Math.floor(Math.log2(Math.max(w, h))) + 1 : 1, i, w, h);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mips ? gl.LINEAR_MIPMAP_LINEAR : filter); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
    gl.bindFramebuffer(gl.FRAMEBUFFER, b); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, x, 0); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    return { t: x, f: b, w, h, mips, free() { gl.deleteTexture(x); gl.deleteFramebuffer(b); } };
  };
  S.pair = (w, h, o) => { let a = S.target(w, h, o), b = S.target(w, h, o); return { get read() { return a; }, get write() { return b; }, swap() { [a, b] = [b, a]; }, free() { a.free(); b.free(); } }; };
  S.mips = (x) => { gl.bindTexture(gl.TEXTURE_2D, x.t); gl.generateMipmap(gl.TEXTURE_2D); };
  S.picture = async (url, { mips = true, wrap = gl.CLAMP_TO_EDGE } = {}) => { const i = new Image(); i.src = url; await i.decode(); const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.SRGB8_ALPHA8, gl.RGBA, gl.UNSIGNED_BYTE, i); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    if (mips) gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mips ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap); return { t: x, w: i.width, h: i.height, free() { gl.deleteTexture(x); } }; };
  // film(url): a video as a texture (linear light). Muted until loud(true), which must be called inside a tap.
  S.film = (url) => { const v = document.createElement("video"); v.src = url; v.muted = true; v.loop = true; v.playsInline = true; v.preload = "auto"; v.crossOrigin = "anonymous"; const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, gl.SRGB8_ALPHA8, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));
    for (const [k, z] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, z);
    return { t: x, el: v, play: () => v.play().catch(() => {}), stop: () => v.pause(), loud(on) { v.muted = !on; if (on) v.play().catch(() => {}); }, get aspect() { return (v.videoWidth || 16) / (v.videoHeight || 9); },
      update() { if (v.readyState < 2) return false; gl.bindTexture(gl.TEXTURE_2D, x); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.SRGB8_ALPHA8, gl.RGBA, gl.UNSIGNED_BYTE, v); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); return true; }, free() { v.pause(); v.removeAttribute("src"); v.load(); gl.deleteTexture(x); } }; };
  // pass(program, out, uniforms): a full-screen pass. out: a target, or null for the picture (S.hdr). Uniforms by plain value; a texture is anything with .t
  S.set = (P, uniforms = {}) => { gl.useProgram(P.p); let unit = 0;
    for (const k in P.u) { const { at, type, size } = P.u[k], v = k in uniforms ? uniforms[k] : k === "res" ? [S.w, S.h] : k === "time" ? S.time : k === "aspect" ? S.w / S.h : undefined; if (v === undefined) continue;
      if (type === gl.SAMPLER_2D) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, v && v.t || null); gl.uniform1i(at, unit++); }
      else if (type === gl.FLOAT) size > 1 ? gl.uniform1fv(at, v) : gl.uniform1f(at, v); else if (type === gl.FLOAT_VEC2) gl.uniform2fv(at, v); else if (type === gl.FLOAT_VEC3) gl.uniform3fv(at, v); else if (type === gl.FLOAT_VEC4) gl.uniform4fv(at, v);
      else if (type === gl.INT || type === gl.BOOL) gl.uniform1i(at, v); else if (type === gl.FLOAT_MAT3) gl.uniformMatrix3fv(at, false, v); else if (type === gl.FLOAT_MAT4) gl.uniformMatrix4fv(at, false, v); } };
  S.onto = (out) => { const o = out || S.hdr; gl.bindFramebuffer(gl.FRAMEBUFFER, o.f); gl.viewport(0, 0, o.w, o.h); return o; };
  S.pass = (P, out, uniforms) => { S.set(P, uniforms); S.onto(out); gl.drawArrays(gl.TRIANGLES, 0, 3); };

  // ---- the film finish, the same for every act: bloom only from what is really bright, a soft shoulder, grain, no lifted blacks
  const down = S.program(`in vec2 uv; out vec4 o; uniform sampler2D a; uniform float knee; void main(){ vec2 e = .5/vec2(textureSize(a, 0)); vec3 c = (texture(a, uv + e*vec2(-1,-1)).rgb + texture(a, uv + e*vec2(1,-1)).rgb + texture(a, uv + e*vec2(-1,1)).rgb + texture(a, uv + e*vec2(1,1)).rgb)*.25; float m = max(c.r, max(c.g, c.b)); o = vec4(c*(knee > 0. ? max(m - knee, 0.)/max(m, 1e-4) : 1.), 1.); }`, QUAD, "down");
  const up = S.program(`in vec2 uv; out vec4 o; uniform sampler2D a, b; void main(){ vec2 e = 1./vec2(textureSize(a, 0)); vec3 c = texture(a, uv).rgb*.25; for(int i = 0; i < 4; i++){ vec2 d = vec2(i&1, i>>1)*2. - 1.; c += texture(a, uv + e*d).rgb*.125; } c += (texture(a, uv + e*vec2(1.4,0)).rgb + texture(a, uv - e*vec2(1.4,0)).rgb + texture(a, uv + e*vec2(0,1.4)).rgb + texture(a, uv - e*vec2(0,1.4)).rgb)*.0625; o = vec4(texture(b, uv).rgb + c*.8, 1.); }`, QUAD, "up");
  const end = S.program(ROOM + `in vec2 uv; out vec4 o; uniform sampler2D a, b; uniform vec2 res, box; uniform float time, fade, grain, glow, foot, last; uniform vec4 tip, press, reach; uniform vec3 trail[12]; vec3 film(vec3 x){ x *= .82; return clamp((x*(2.51*x + .03))/(x*(2.43*x + .59) + .14), 0., 1.); }
    // the fingertip (ghost.js), px of the screen: a thin ring of light with a breath of shade round it, so it is seen on white paper too; where it presses, the thing under it grows brighter; behind it the light it leaves on its way
    vec3 finger(vec3 c, vec2 p){ if(p.x < reach.x || p.y < reach.y || p.x > reach.z || p.y > reach.w) return c; float d = length(p - tip.xy), e = d - tip.z, f = smoothstep(press.x, press.x - 9., d)*press.y, q = d - press.z, s = 0.;
      for(int i = 0; i < 11; i++){ vec3 A = trail[i], B = trail[i + 1]; vec2 u = B.xy - A.xy, v = p - A.xy; float k = clamp(dot(u, v)/max(dot(u, u), 1e-4), 0., 1.), z = mix(A.z, B.z, k), w = 2.2 + 5.*z; vec2 g = v - u*k; s = max(s, z*exp(-dot(g, g)/(w*w))); }
      float l = tip.w*(smoothstep(1.5, .35, abs(e))*.88 + exp(-e*e/34.)*.17 + exp(-abs(e)/12.)*.09) + f*.20 + press.w*(smoothstep(2., .3, abs(q))*.62 + exp(-q*q/50.)*.16) + s*.60, k = tip.w*(exp(-e*e/70.)*.46 + smoothstep(tip.z, tip.z - 9., d)*.14) + s*.22 + press.w*exp(-q*q/40.)*.2;
      c = c*(1. - min(k, .6))*(1. + f*.9); return c + (vec3(1., .985, .96) - min(c, vec3(.96)))*min(l*fade, 1.); }
    void main(){ vec3 c = texture(a, uv).rgb + texture(b, uv).rgb*glow; vec2 q = uv - .5; c *= 1. - .5*dot(q, q); c = pow(film(c*fade)*mix(last, 1., smoothstep(foot*.35, foot, uv.y)), vec3(1./2.2)); if(reach.z > 0.) c = finger(c, vec2(uv.x, 1. - uv.y)*box); float g = hash12(gl_FragCoord.xy + fract(time)*vec2(917., 431.)) - .5; float l = dot(c, vec3(.3, .6, .1)); o = vec4(c + g*(grain*(.35 + l*(1. - l)*3.) + 1./255.), 1.); }`, QUAD, "end");
  S.fade = 1; S.grain = .022; S.glow = .16; S.foot = 0; S.last = .13;   // last: how much light is left at the very foot; 0 where the picture ends above the foot of the window. foot: height of the darker strip the words stand on; 0 = by itself (.30 on a tall picture, .20 on a wide one)
  let chain = []; const NONE = { tip: [0, 0, 1, 0], press: [1, 0, 1, 0], reach: [0, 0, -1, -1], trail: new Float32Array(36), box: [1, 1] };
  const finger = (t) => { if (!t) return NONE; const x = [t.x], y = [t.y], m = Math.max(t.r, t.out[1] > 0 ? t.out[0] : 0) + 46; if (t.trail) for (let i = 0; i < 36; i += 3) if (t.trail[i + 2] > .004) { x.push(t.trail[i]); y.push(t.trail[i + 1]); } return { tip: [t.x, t.y, t.r, t.ring], press: [t.fill[0], t.fill[1], t.out[0], t.out[1]], reach: [Math.min(...x) - m, Math.min(...y) - m, Math.max(...x) + m, Math.max(...y) + m], trail: t.trail || NONE.trail, box: t.box }; };   // S.tip: the fingertip of this picture, or nothing. Outside of its reach the picture costs nothing more

  S.size = () => { const d = Math.min(window.devicePixelRatio || 1, opt.dpr || 2)*S.scale, w = Math.max(2, Math.round(canvas.clientWidth*d)), h = Math.max(2, Math.round((opt.high?.() || canvas.clientHeight)*d)); if (w === S.w && h === S.h) { if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; } return false; }   // the ink of the page (matter.js) had the canvas in between
    S.w = canvas.width = w; S.h = canvas.height = h; S.tall = h > w; S.hdr && S.hdr.free(); chain.forEach((c) => c.free()); S.hdr = S.target(w, h); chain = []; for (let i = 1, x = w >> 1, y = h >> 1; i < 7 && Math.min(x, y) > 6; i++, x >>= 1, y >>= 1) chain.push(S.target(x, y)); return true; };
  S.finish = () => { let from = S.hdr; chain.forEach((c, i) => { S.pass(down, c, { a: from, knee: i ? 0 : .9 }); from = c; }); let last = chain[chain.length - 1]; const ups = S.ups && S.ups.w === S.w && S.ups.h === S.h ? S.ups.list : (S.ups && S.ups.list.forEach((x) => x.free()), (S.ups = { w: S.w, h: S.h, list: chain.slice(0, -1).map((c) => S.target(c.w, c.h)) }).list);
    for (let i = chain.length - 2; i >= 0; i--) { S.pass(up, ups[i], { a: last, b: chain[i] }); last = ups[i]; }
    S.set(end, { a: S.hdr, b: last, fade: S.fade, grain: S.grain, glow: S.glow, foot: S.foot || (S.tall ? .30 : .20), last: S.last, ...finger(S.tip) }); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, S.w, S.h); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  return S;
}
