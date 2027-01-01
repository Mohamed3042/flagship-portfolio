// The lens of lens-a.js for acts whose things stand sharp before a far dark. Same calls: begin(), end(L), list(), take(), free().
// What is different: where a thing ends, a pixel holds a mixed distance (half thing, half night). It would count as "blurred" and smear the light of the rim around the body like a halo.
// So the acts write their distance through far_(z): a power of two of 1/z. When the card mixes the samples of one pixel the nearer thing wins by far. Then every pixel takes the NEAREST distance around it before anything is blurred,
// (the blur too reads whole pixels only: between a thing at 1.6 and the night at 40 there is no thing at 30, and it would paint over the edge), and single hard sparks weigh less, so that they become soft discs and no beads. near_ (a uniform of the act's own programs, and L.near in end(L)): the smallest distance in THIS picture. Too small, and a thread one pixel wide counts as half night and breaks into dots.
// "In front" is judged by the difference in blur, not in metres: far water comes nearer by a metre from row to row, it is not in front of itself, and it ate the edge of what stands sharp before it.
import { QUAD } from "../stage.js";
const COC = `uniform float sharp, power; float coc(float z){ return clamp(abs(1./max(z, .2) - 1./sharp)*power, 0., 1.); }`;
export const distance = `uniform float near_; float far_(float z){ return exp2(29.*near_/max(z, near_) - 14.); } float back_(float a){ return 29.*near_/max(log2(max(a, 1e-6)) + 14., .4833*near_); }
`;
const HALF = distance + `in vec2 uv; out vec4 o; uniform sampler2D a; void main(){ ivec2 e = textureSize(a, 0) - 1, i = ivec2(gl_FragCoord.xy)*2; float z = 0., w = 0.; vec3 s = vec3(0.);
  for(int y = -1; y < 3; y++) for(int x = -1; x < 3; x++){ vec4 c = texelFetch(a, clamp(i + ivec2(x, y), ivec2(0), e), 0); z = max(z, c.a); if(x < 0 || y < 0 || x > 1 || y > 1) continue; c.rgb = min(c.rgb, 6.); float k = 1./(1. + max(c.r, max(c.g, c.b))); s += c.rgb*k; w += k; } o = vec4(s/w, back_(z)); }`;
const GATHER = COC + `in vec2 uv; out vec4 o; uniform sampler2D a; uniform float taps, wide;
void main(){ vec2 px = 1./vec2(textureSize(a, 0)); ivec2 last = textureSize(a, 0) - 1; vec4 c = texelFetch(a, ivec2(gl_FragCoord.xy), 0); float m = coc(c.a), w = 1., big = 0.; vec3 s = c.rgb; float R = px.y*wide, k0 = px.x/px.y;
  for(float i = 1.; i <= taps; i++){ float l = sqrt(i/taps), g = i*2.39996; vec4 b = texelFetch(a, clamp(ivec2((uv + vec2(cos(g)*k0, sin(g))*l*R)/px), ivec2(0), last), 0); bool near = (1./max(b.a, .2) - 1./max(c.a, .2))*power > .02; float k = near ? coc(b.a) : min(coc(b.a), m), q = smoothstep(l - .16, l + .16, k); s += b.rgb*q; w += q; if(near) big = max(big, k*step(l, k)); } o = vec4(s/w, max(m, big) < .05 ? -1. : big); }`;
const LAY = distance + COC + `in vec2 uv; out vec4 o; uniform sampler2D a, b; uniform float edges; float lum(vec3 c){ return sqrt(min(dot(c, vec3(.3, .6, .1)), 1.)); } vec3 at(vec2 p){ return min(texture(a, p).rgb, 6.); }
vec3 even(vec3 c){ vec2 e = 1./vec2(textureSize(a, 0)); float p = lum(at(uv - e)), q = lum(at(uv + vec2(e.x, -e.y))), r = lum(at(uv + vec2(-e.x, e.y))), s = lum(at(uv + e)), m = lum(c), lo = min(m, min(min(p, q), min(r, s))), hi = max(m, max(max(p, q), max(r, s))); if(hi - lo < max(.035, hi*.12)) return c;
  vec2 d = vec2(r + s - p - q, p + r - q - s); d = clamp(d/(min(abs(d.x), abs(d.y)) + max((p + q + r + s)*.031, .008)), -8., 8.)*e; vec3 x = (at(uv - d/6.) + at(uv + d/6.))*.5, y = x*.5 + (at(uv - d*.5) + at(uv + d*.5))*.25; float l = lum(y); return l < lo || l > hi ? x : y; }
void main(){ ivec2 i = ivec2(gl_FragCoord.xy), n = textureSize(a, 0) - 1; vec4 c = texelFetch(a, i, 0); float z = c.a; for(int k = 0; k < 9; k++) z = max(z, texelFetch(a, clamp(i + ivec2(k%3 - 1, k/3 - 1), ivec2(0), n), 0).a); z = back_(z); if(edges > .5) c.rgb = even(c.rgb);
  ivec2 h = textureSize(b, 0) - 1; vec2 g = uv*vec2(h + 1) - .5; ivec2 q = ivec2(floor(g + .5)); vec4 s = vec4(0.); float w = 0.; for(int y = -1; y < 2; y++) for(int x = -1; x < 2; x++){ ivec2 j = q + ivec2(x, y); vec4 v = texelFetch(b, clamp(j, ivec2(0), h), 0); if(v.a < 0.) continue; vec2 d = max(1.5 - abs(vec2(j) - g), 0.); float k = d.x*d.y; s += v*k; w += k; }
  o = vec4(w > .01 ? mix(c.rgb, s.rgb/w, smoothstep(.06, .22, max(coc(z), s.a/w))) : c.rgb, 1.); }`;

export function createLens(S, samples = 4) {
  const gl = S.gl, P = {}, need = (k, fs) => P[k] ||= S.program(fs, undefined, "lens-b " + k); let F = null;
  const drop = () => { if (!F) return; if (F.f) { F.c && gl.deleteRenderbuffer(F.c); gl.deleteRenderbuffer(F.d); gl.deleteFramebuffer(F.f); } F.t.free(); F.a.free(); F.b.free(); F = null; };
  const make = () => {
    if (F && F.w === S.w && F.h === S.h) return F; drop();
    const t = S.target(S.w, S.h), a = S.target(S.w/2, S.h/2), b = S.target(S.w/2, S.h/2), max = Math.min(samples, Math.max(0, ...(gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA16F, gl.SAMPLES) || [0])));
    if (samples < 2) { F = { w: S.w, h: S.h, t, a, b }; F.f = gl.createFramebuffer(); F.d = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, F.d); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, S.w, S.h); gl.bindFramebuffer(gl.FRAMEBUFFER, F.f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t.t, 0); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, F.d); return F; }
    for (const n of max > 1 ? [max, 0] : [0]) {                       // a card that refuses the samples gets the same picture with hard edges
      const f = gl.createFramebuffer(), mk = (fmt) => { const r = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, fmt, S.w, S.h); return r; }; gl.bindFramebuffer(gl.FRAMEBUFFER, f);
      const c = mk(gl.RGBA16F), d = mk(gl.DEPTH_COMPONENT24); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, c); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, d);
      F = { c, d, f, w: S.w, h: S.h, t, a, b }; if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE) break; if (n) { gl.deleteRenderbuffer(c); gl.deleteRenderbuffer(d); gl.deleteFramebuffer(f); }
    }
    return F;
  };
  return {
    begin() { make(); gl.bindFramebuffer(gl.FRAMEBUFFER, F.f); gl.viewport(0, 0, F.w, F.h); gl.clear(gl.DEPTH_BUFFER_BIT); },
    end(L) {
      if (samples > 1) { gl.bindFramebuffer(gl.READ_FRAMEBUFFER, F.f); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, F.t.f); gl.blitFramebuffer(0, 0, F.w, F.h, 0, 0, F.w, F.h, gl.COLOR_BUFFER_BIT, gl.NEAREST); }
      const u = { sharp: L.sharp, power: L.power, taps: L.taps, wide: F.a.h*L.wide, near_: L.near }; S.pass(need("half", HALF), F.a, { ...u, a: F.t }); S.pass(need("gather", GATHER), F.b, { ...u, a: F.a }); S.pass(need("lay", LAY), null, { ...u, a: F.t, b: F.b, edges: samples === 1 || L.edges ? 1 : 0 });
    },
    list: () => ({ half: [HALF, QUAD, (p) => { make(); S.pass(p, F.a, { a: F.t, near_: 1 }); }], gather: [GATHER, QUAD, (p) => { make(); S.pass(p, F.b, { a: F.a, sharp: 1, power: 0, taps: 1, wide: 1 }); }], lay: [LAY, QUAD, (p) => { make(); S.pass(p, null, { a: F.t, b: F.b, sharp: 1, power: 0, near_: 1 }); }] }),
    take(all) { for (const k of ["half", "gather", "lay"]) P[k] = all[k]; },
    free() { drop(); for (const k in P) { gl.deleteProgram(P[k].p); delete P[k]; } },
  };
}
