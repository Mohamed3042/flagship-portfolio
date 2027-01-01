// A real lens for acts with solid things: draw into begin() with a depth buffer (four samples a pixel), alpha = distance from the eye; end() blurs what is not at `sharp` and lays it on the picture.
// L: sharp (distance that is sharp), power (0 = everything sharp), taps, wide (radius in lines of the half picture), edges (true = smooth the stairs too).
import { HEAD, QUAD } from "../stage.js";
const COC = `uniform float sharp, power; float coc(float z){ return clamp(abs(1./max(z, .2) - 1./sharp)*power, 0., 1.); }`;
const GATHER = COC + `in vec2 uv; out vec4 o; uniform sampler2D a; uniform float taps, wide;
void main(){ vec2 px = 1./vec2(textureSize(a, 0)); vec4 c = texture(a, uv); float m = coc(c.a), w = 1., big = m; vec3 s = min(c.rgb, 6.); float R = px.y*wide, k0 = px.x/px.y;
  for(float i = 1.; i <= taps; i++){ float l = sqrt(i/taps), g = i*2.39996; vec4 b = texture(a, uv + vec2(cos(g)*k0, sin(g))*l*R); float k = b.a < c.a - .06 ? coc(b.a) : min(coc(b.a), m), q = smoothstep(l - .16, l + .16, k); s += min(b.rgb, 6.)*q; w += q; big = max(big, k*step(l, k)); } o = vec4(s/w, big); }`;
// edges: 1 = there was one sample a pixel; stairs are found by their contrast and drawn out along the edge
const LAY = COC + `in vec2 uv; out vec4 o; uniform sampler2D a, b; uniform float edges; float lum(vec3 c){ return sqrt(min(dot(c, vec3(.3, .6, .1)), 1.)); } vec3 at(vec2 p){ return min(texture(a, p).rgb, 6.); }
vec3 even(vec3 c){ vec2 e = 1./vec2(textureSize(a, 0)); float p = lum(at(uv - e)), q = lum(at(uv + vec2(e.x, -e.y))), r = lum(at(uv + vec2(-e.x, e.y))), s = lum(at(uv + e)), m = lum(c), lo = min(m, min(min(p, q), min(r, s))), hi = max(m, max(max(p, q), max(r, s))); if(hi - lo < max(.035, hi*.12)) return c;
  vec2 d = vec2(r + s - p - q, p + r - q - s); d = clamp(d/(min(abs(d.x), abs(d.y)) + max((p + q + r + s)*.031, .008)), -8., 8.)*e; vec3 x = (at(uv - d/6.) + at(uv + d/6.))*.5, y = x*.5 + (at(uv - d*.5) + at(uv + d*.5))*.25; float l = lum(y); return l < lo || l > hi ? x : y; }
void main(){ vec4 c = texture(a, uv); if(edges > .5) c.rgb = even(c.rgb); vec2 e = .75/vec2(textureSize(b, 0)); vec4 s = (texture(b, uv + e) + texture(b, uv - e) + texture(b, uv + vec2(e.x, -e.y)) + texture(b, uv - vec2(e.x, -e.y)))*.25; o = vec4(mix(c.rgb, s.rgb, smoothstep(.06, .22, max(coc(c.a), s.a))), 1.); }`;

export const breathe = () => new Promise((r) => { const t = setTimeout(r, 60); requestAnimationFrame(() => { clearTimeout(t); r(); }); });
// Programs without a long wait. First all are translated side by side, while the page goes on. But a card finishes a program only when it is drawn with for the first time (an iPhone: a third of a second for a big one):
// so each draws one point, one every second picture (S.hurry: every picture, somebody waits for it and nothing else plays), whichever is ready first, and no picture waits for all. The act that plays meanwhile has its own points and pictures bound: with those the card refuses the draw and the program stays unfinished, so they are put aside for it. list: name -> [fragment, vertex, draw(program) or several: one for each kind of target it is used on]; returns name -> program, the same as S.program gives
export async function programs(S, list, tag) {
  const gl = S.gl, x = gl.getExtension("KHR_parallel_shader_compile"), out = {}, half = {}, left = Object.keys(list), ready = (k) => !x || gl.getProgramParameter(half[k], x.COMPLETION_STATUS_KHR);
  if (x) for (const k in list) { const p = half[k] = gl.createProgram(); [[gl.VERTEX_SHADER, list[k][1] || QUAD], [gl.FRAGMENT_SHADER, list[k][0]]].forEach(([t, s]) => { const h = gl.createShader(t); gl.shaderSource(h, s.startsWith("#version") ? s : HEAD + s); gl.compileShader(h); gl.attachShader(p, h); gl.deleteShader(h); }); gl.linkProgram(p); }
  const bare = gl.createVertexArray(), lent = gl.getParameter(gl.VERTEX_ARRAY_BINDING); gl.bindVertexArray(bare); for (let i = 0; i < 8; i++) gl.vertexAttribDivisor(i, 9); gl.bindVertexArray(lent);   // a step of 9, which no act has: Windows' driver remembers by kind and step alone which input lies where, and gave Cut the Strings the places of a program that was only warmed up here
  try { for (let n = 0; left.length;) { const i = left.findIndex(ready); if (i < 0 && n++ < 400) { await new Promise((r) => setTimeout(r, 15)); continue; } const k = left.splice(Math.max(0, i), 1)[0], p = half[k], u = {}; if (p && gl.getProgramParameter(p, gl.LINK_STATUS)) { for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const f = gl.getActiveUniform(p, i); u[f.name.replace("[0]", "")] = { at: gl.getUniformLocation(p, f.name), type: f.type, size: f.size }; } out[k] = { p, u, name: tag + " " + k }; } else { p && gl.deleteProgram(p); out[k] = S.program(list[k][0], list[k][1], tag + " " + k); }
    await breathe(); for (const draw of [list[k][2]].flat()) { const was = gl.getParameter(gl.VERTEX_ARRAY_BINDING); gl.bindVertexArray(bare); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, null); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, 1, 1); try { draw(out[k]); } finally { gl.disable(gl.SCISSOR_TEST); gl.bindVertexArray(was); } gl.flush(); await breathe(); if (!S.hurry) await breathe(); } }
  } catch (e) { for (const k of left) half[k] && gl.deleteProgram(half[k]); for (const k in out) gl.deleteProgram(out[k].p); throw e; } finally { gl.deleteVertexArray(bare); }   // one that cannot be made, or an act given up meanwhile: nothing stays on the card, and the next act draws on more than one point
  return out;
}
// true when the film has a picture that was not taken yet: a film of 30 pictures a second is not copied 60 times. By its clock: requestVideoFrameCallback pulled an iPhone down to 19 pictures a second
export const pictures = (film, fps = 30) => { let seen = -1; return () => { const n = Math.floor(film.el.currentTime*fps + .01); if (n === seen || !film.update()) return false; seen = n; return true; }; };

// samples: 4 for things made of triangles; 1 the same, the edges smoothed afterwards (a third cheaper on a phone); 0 when the whole picture is one surface
export function createLens(S, samples = 4) {
  const gl = S.gl, P = {}, need = (k, fs) => P[k] ||= S.program(fs, undefined, "lens " + k); let F = null;
  const drop = () => { if (!F) return; if (F.f) { F.c && gl.deleteRenderbuffer(F.c); gl.deleteRenderbuffer(F.d); gl.deleteFramebuffer(F.f); } F.t.free(); F.a.free(); F.b.free(); F = null; };
  const make = () => {
    if (F && F.w === S.w && F.h === S.h) return F; drop();
    const t = S.target(S.w, S.h), a = S.target(S.w/2, S.h/2), b = S.target(S.w/2, S.h/2), max = Math.min(samples, Math.max(0, ...(gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA16F, gl.SAMPLES) || [0])));
    if (samples < 2) { F = { w: S.w, h: S.h, t, a, b }; if (samples) { F.f = gl.createFramebuffer(); F.d = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, F.d); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, S.w, S.h); gl.bindFramebuffer(gl.FRAMEBUFFER, F.f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t.t, 0); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, F.d); } return F; }
    for (const n of max > 1 ? [max, 0] : [0]) {                       // a card that refuses the samples gets the same picture with hard edges
      const f = gl.createFramebuffer(), mk = (fmt) => { const r = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, fmt, S.w, S.h); return r; }; gl.bindFramebuffer(gl.FRAMEBUFFER, f);
      const c = mk(gl.RGBA16F), d = mk(gl.DEPTH_COMPONENT24); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, c); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, d);
      F = { c, d, f, w: S.w, h: S.h, t, a, b }; if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE) break; if (n) { gl.deleteRenderbuffer(c); gl.deleteRenderbuffer(d); gl.deleteFramebuffer(f); }
    }
    return F;
  };
  const blit = (from, to, W, H, how) => { gl.bindFramebuffer(gl.READ_FRAMEBUFFER, from); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, to); gl.blitFramebuffer(0, 0, F.w, F.h, 0, 0, W, H, gl.COLOR_BUFFER_BIT, how); };
  return {
    // flat: this picture has no triangles in it, it goes straight to where the samples would be joined
    begin(flat) { make(); F.flat = flat || !F.f; if (F.flat) return void S.onto(F.t); gl.bindFramebuffer(gl.FRAMEBUFFER, F.f); gl.viewport(0, 0, F.w, F.h); gl.clear(gl.DEPTH_BUFFER_BIT); },
    end(L) { if (!F.flat && samples > 1) { blit(F.f, F.t.f, F.w, F.h, gl.NEAREST); } blit(F.t.f, F.a.f, F.a.w, F.a.h, gl.LINEAR); const u = { sharp: L.sharp, power: L.power, taps: L.taps, wide: F.a.h*L.wide }; S.pass(need("gather", GATHER), F.b, { ...u, a: F.a }); S.pass(need("lay", LAY), null, { ...u, a: F.t, b: F.b, edges: samples === 1 || L.edges ? 1 : 0 }); },
    // for programs(): the two of the lens; take() gets them back
    list: () => ({ gather: [GATHER, QUAD, (p) => { make(); S.pass(p, F.b, { a: F.a, sharp: 1, power: 0, taps: 1, wide: 1 }); }], lay: [LAY, QUAD, (p) => { make(); S.pass(p, null, { a: F.t, b: F.b, sharp: 1, power: 0 }); }] }),
    take(all) { P.gather = all.gather; P.lay = all.lay; },
    free() { drop(); for (const k in P) { gl.deleteProgram(P[k].p); delete P[k]; } },
  };
}
