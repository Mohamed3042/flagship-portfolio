// The shaders of the act match.
import { ROOM } from "../stage.js";
import { SEA } from "./rest.js";

// ---- the dry crust: short fibres and grit, drawn once into a height, then turned into a normal map with all its smaller sizes
export const FIBRE_VS = `#version 300 es
precision highp float; uniform vec2 shift; out vec2 v; out float up;
float h(float n){ uint x = uint(n)*747796405u + 2891336453u; x = ((x >> ((x >> 28u) + 4u)) ^ x)*277803737u; return float((x >> 22u) ^ x)/4294967295.; }
void main(){ float id = float(gl_InstanceID)*7., k = float(gl_VertexID >> 1)/7., s = float(gl_VertexID & 1)*2. - 1.; vec2 c = vec2(h(id), h(id + 1.)); float a = h(id + 2.)*6.2832, l = mix(.006, .046, pow(h(id + 3.), 2.6)), bend = (h(id + 4.) - .5)*2.6, w = mix(.0006, .0016, h(id + 5.));
  float b = a + bend*(k - .5); vec2 d = vec2(cos(b), sin(b)), p = c + l*(k - .5)*vec2(cos(a + bend*(k - .5)*.5), sin(a + bend*(k - .5)*.5)); p += vec2(-d.y, d.x)*s*w; v = vec2(k, s); up = .12 + .88*pow(h(id + 6.), 2.4); gl_Position = vec4((p + shift)*2. - 1., 0., 1.); }`;
export const FIBRE_FS = `in vec2 v; in float up; out vec4 o; void main(){ float e = 1. - v.y*v.y, m = sin(v.x*3.1416); o = vec4(up*sqrt(e)*(.35 + .65*m), 0., 0., 1.); }`;
export const GRAIN = ROOM + `in vec2 uv; out vec4 o; uniform sampler2D a; const float N = 1024.;
float grit(vec2 p, float n){ p *= n; vec2 i = floor(p), f = p - i; float d = 1.; for(int y = -1; y < 2; y++) for(int x = -1; x < 2; x++){ vec2 g = vec2(x, y), c = mod(i + g, n); vec2 r = g + vec2(hash12(c + 3.1), hash12(c + 17.7)) - f; d = min(d, dot(r, r)/(.12 + .9*hash12(c + 41.))); } return max(0., 1. - d); }
float H(vec2 p){ return texture(a, p).r*.72 + grit(p, 256.)*.40 + grit(p + .31, 128.)*.30 + grit(p + .7, 64.)*.22; }
void main(){ vec2 e = vec2(1./N, 0.); float h = H(uv); vec2 g = vec2(H(uv + e) - H(uv - e), H(uv + e.yx) - H(uv - e.yx)); vec3 n = normalize(vec3(-g*1.15, .55)); o = vec4(n.xy*.5 + .5, h, 1.); }`;

// ---- the burn: r fuel (1 whole, 0 gone), g heat, b how far the edge is charred (it curls there). Paper smoulders like this: it needs heat and air, and the hand is the air
const VIEW = `uniform vec3 eye, fwd, up; vec3 ray(vec2 q){ return vec3(q.x, 0., 0.) + up*q.y + fwd; } vec2 toQ(vec3 p){ vec3 v = p - eye; float det = up.y*fwd.z - fwd.y*up.z, l = (up.y*v.z - up.z*v.y)/det; return vec2(v.x, (v.y*fwd.z - fwd.y*v.z)/det)/l; }`;
export const BURN = ROOM + VIEW + `in vec2 uv; out vec4 o; uniform sampler2D a, grain; uniform vec4 dom, fire, blow, most; uniform float air, end;
void main(){ vec2 e = 1./vec2(textureSize(a, 0)), p = dom.xy + (uv - .5)*2.*dom.zw; vec4 c = texture(a, uv), l = texture(a, uv - vec2(e.x, 0.)), r = texture(a, uv + vec2(e.x, 0.)), d = texture(a, uv - vec2(0., e.y)), u = texture(a, uv + vec2(0., e.y));
  vec4 lap = l + r + d + u - 4.*c; vec2 w = p - blow.xy; float gust = exp(-dot(w, w)*7.)*length(blow.zw), wet; { vec2 k = abs(toQ(vec3(p.x, 0., p.y)) - most.xy)/most.zw; wet = pow(pow(k.x, 2.6) + pow(k.y, 2.6), 1./2.6); wet = smoothstep(.80, 1.02, wet + (noise(p*4.3 + 2.)*.6 + noise(p*13.)*.4 - .5)*.40)*(1. - end); }
  float n = .18 + .35*texture(grain, p*1.7, 1.).b + 1.5*pow(noise(p*12.), 1.5) + .7*noise(p*37. + 5.), o2 = (air + gust*1.5)*(1. - wet)*(1. + end*3.);
  float burn = c.r*smoothstep(.16, .42, c.g)*o2*n*.055; float T = c.g + lap.g*.10 + burn*5.2 - c.g*(.009 + .055*(1. - smoothstep(0., .5, c.r)) + wet*.02);
  vec2 f = p - fire.xy; T += fire.w*exp(-dot(f, f)/(fire.z*fire.z))*.05; float C = c.b + lap.b*.20 + (burn*1.5 + (c.r < .5 ? .03 : 0.))*(1. - c.b) - .0022*c.b; o = vec4(max(0., c.r - burn), clamp(T, 0., 1.6), clamp(C, 0., 1.), 1.); }`;

// the curled, torn edge, worked out once per picture: r height of the sheet, g how whole it is
export const LIPS = ROOM + `in vec2 uv; out vec4 o; uniform sampler2D a, grain; uniform vec4 dom; void main(){ vec2 p = dom.xy + (uv - .5)*2.*dom.zw, e = .6/vec2(textureSize(a, 0)); vec4 b = (texture(a, uv + e) + texture(a, uv - e) + texture(a, uv + vec2(e.x, -e.y)) + texture(a, uv + vec2(-e.x, e.y)))*.25; if(b.b < .002 && b.r > .999){ o = vec4(0., 1., 0., 1.); return; }
  float torn = texture(grain, p*1.7, 1.5).b*.12 + noise(p*29.)*.54 + noise(p*63.)*.30 - .48, high = pow(smoothstep(.10, .92, b.b), 1.6)*(.18 + 1.95*noise(p*9. + 3.)*noise(p*21.)), whole = b.r + torn*.62*smoothstep(1., .97, b.r);
  // what has nothing round it any more is ash: no loose specks in the hole
  if(b.r > .02 && b.r < .995){ float s = 0.; for(int i = 0; i < 8; i++){ float k = float(i)*.7854; s += texture(a, uv + vec2(cos(k), sin(k))*.034/dom.zw*.5).r; } whole -= smoothstep(.46, .18, s/8.); }
  o = vec4(.045*(1. - exp(-high*1.35)), whole, 0., 1.); }`;

// ---- what a strike leaves: r torn fibres, g still hot. One piece of the way per call
export const MARK = ROOM + `in vec2 uv; out vec4 o; uniform vec4 dom, seg; uniform vec3 how;   // seg: from, to (world). how: width, strength, seed
void main(){ vec2 p = dom.xy + (uv - .5)*2.*dom.zw, d = seg.zw - seg.xy; float l = max(length(d), 1e-4); d /= l; vec2 q = p - seg.xy; float s = dot(q, d), x = (q.x*d.y - q.y*d.x)/how.x; float in_ = smoothstep(-.004, .002, s)*smoothstep(l + .004, l - .002, s); if(in_ <= 0. || abs(x) > 1.) { o = vec4(0.); return; }
  float a = dot(p, d); x += (noise(vec2(a*7., how.z)) - .5)*.5; float hair = noise(vec2(x*6. + how.z, a*2.))*.45 + noise(vec2(x*17. + how.z*3., a*5.))*.55, torn = noise(vec2(x*9. + a*31., a*37. + how.z)); float k = smoothstep(.40, .82, hair + .34*(torn - .4))*smoothstep(1., .25, abs(x))*how.y; o = vec4(k*in_, k*in_, 0., 1.); }`;
export const COOL = `in vec2 uv; out vec4 o; uniform sampler2D a; uniform float k; void main(){ vec4 c = texture(a, uv); o = vec4(c.r, c.g*k, 0., 1.); }`;

const EMBER = `vec3 ember(float k){ k = max(k, 0.); return vec3(1., .13 + .44*min(k, 1.2), .02 + .16*min(k*k, 1.1))*k*k; }`;

// ---- the light that comes out of the hole and off the rim, small and soft: lights the fibres, the curls and the smoke
export const GLOW = VIEW + EMBER + `in vec2 uv; out vec4 o; uniform sampler2D burn, small; uniform vec4 dom, frame; uniform float on; void main(){ vec2 p = dom.xy + (uv - .5)*2.*dom.zw; vec4 b = texture(burn, uv); vec2 q = (toQ(vec3(p.x, 0., p.y)) - frame.xy)/frame.zw + .5; vec3 f = all(lessThan(abs(q - .5), vec2(.5))) ? textureLod(small, q, 1.).rgb : vec3(0.); o = vec4(f*on*smoothstep(.6, .3, b.r) + ember(min(b.g, 1.)*.8)*.7, 1. - b.r); }`;
export const SMALL = `in vec2 uv; out vec4 o; uniform sampler2D a; void main(){ o = vec4(texture(a, uv).rgb, 1.); }`;

// ---- the picture: sea that dries to a crust, the marks, the hole with its curled rim, the film behind
export const GROUND = ROOM + SEA + VIEW + EMBER + `in vec2 uv; out vec4 o; uniform sampler2D grain, burn, lips, marks, glow, film, small; uniform vec4 dom, frame, flame, flash; uniform vec2 res; uniform vec3 focus; uniform vec4 flood; uniform vec3 blow; uniform float dry, open_, on, blur, far, wake, breath, rays;   // rays: how often a pixel at an edge is asked, 4 or 2

const float TOP = .044, THIN = .0050;
vec2 at(vec2 p){ return (p - dom.xy)/dom.zw*.5 + .5; }
vec3 fibre(vec2 p, float soft){ vec3 a = texture(grain, p*1.7, soft).xyz, b = texture(grain, mat2(.8, .6, -.6, .8)*p*2.1 + .37, soft).xyz; a.xy = a.xy*2. - 1.; b.xy = mat2(.8, -.6, .6, .8)*(b.xy*2. - 1.); return mix(a, b, smoothstep(.38, .62, noise(p*4.1 + 7.))); }
vec2 lip(vec2 p){ return texture(lips, at(p)).rg; }   // height of the curled sheet, how whole it is
// the first thing a ray meets on its way down from TOP to p: the curled sheet (true: p, its height y, h) or nothing. Steep parts count as met as soon as the ray was above them and is below them now: else it slips through between two steps, and that made combs. close: an edge is so near that the pixel has to be asked four times
bool meet(inout vec2 p, vec2 k, out float y, out vec2 h, inout bool close){ const float K = 22., st = TOP/K; bool over = false; vec2 g = p; float gap = 1.; y = 0.; for(float i = 0.; i < K; i++){ float yy = TOP - i*st; h = lip(g + k*yy); float now = yy - h.x; if(h.y > .5){ if(h.y < .66) close = true; if(now < .0008 && (over || now > -THIN - st)){ float a = yy, b = yy + st; for(int m = 0; m < 4; m++){ float c = (a + b)*.5; vec2 l = lip(g + k*c); if(l.y > .5 && c < l.x + .0008){ a = c; h = l; } else b = c; } p = g + k*a; y = a; return true; } if(now > gap && gap < .006) close = true; gap = now > 0. ? now : -now - THIN; over = now >= .0008; } else { if(h.y > .32 || gap < .006) close = true; gap = 1.; over = false; } } h = lip(g); if(abs(h.y - .5) < .18) close = true; return h.y > .5; }
vec3 filmAt(vec2 q, float r){ vec2 c = (q - frame.xy)/frame.zw + .5; if(r < .002) return texture(film, c).rgb; vec3 s = vec3(0.); float a = hash12(gl_FragCoord.xy)*6.28, w = 0.; for(int i = 0; i < 18; i++){ float k = sqrt((float(i) + .5)/18.); a += 2.39996; vec3 t = textureLod(small, c + vec2(cos(a), sin(a))*k*r/frame.zw, 1.5).rgb; float m = 1. + 5.*max(t.r, t.g); s += t*m; w += m; } return s/w; }
void main(){ vec2 q = (uv - .5)*vec2(aspect, 1.); vec3 rd = normalize(ray(q)); o = vec4(0., 0., 0., 1.); if(rd.y > -.004) return;
  float t = -eye.y/rd.y; vec2 p = eye.xz + rd.xz*t; vec3 col = vec3(0.);
  // the front that dries it, ragged, from far to near
  float edge = dry*1.5 - .25 - (.62 - .5*uv.y) - (noise(p*2.3)*.6 + noise(p*7.)*.28 + noise(p*23.)*.12 - .5)*.42;
  // on the way out ink wells up in the hole and takes the crust back
  if(flood.z > 0.) edge = min(edge, length((p - flood.xy)*vec2(1., .8)) - flood.z*flood.w - 80.*pow(flood.z, 5.) + .30 + (noise(p*3.1 + 4.)*.6 + noise(p*9.)*.4 - .5)*.38);
  float d = smoothstep(0., .10, edge);
  if(d < 1.){ vec3 n = seaN(p, t); n = normalize(mix(n, vec3(0., 1., 0.), smoothstep(-.35, .05, edge)*.8)); col += wet(n, -rd, .015 + t*.010 + smoothstep(-.12, .1, edge)*.5)*exp(-t*.045)*(1. - d)*(1. - .8*smoothstep(-.10, .08, edge)); }
  if(d > 0.){
    vec3 n = vec3(0., 1., 0.), sea = col; vec2 h = vec2(0., 1.); float cover = 1., y = 0.;   // cover: how much of this pixel is sheet, the rest is film
    if(open_ > 0.){ vec2 back = rd.xz/rd.y*TOP; vec3 a3 = vec3(textureLod(glow, at(p), 1.).a, textureLod(glow, at(p + back), 1.).a, textureLod(glow, at(p + back*.5), 2.).a); float near = max(max(a3.x, a3.y), a3.z), far_ = min(min(a3.x, a3.y), a3.z);
      if(far_ > .985) cover = 0.;   // nothing but hole here
      else if(near > .012){ bool close = false; cover = meet(p, rd.xz/rd.y, y, h, close) ? 1. : 0.; if(close){ cover = 0.; vec4 P = vec4(0.); float Y = 0.; for(int i = 0; i < int(rays); i++){ vec2 s = rays < 3. ? vec2(.5*float(i) - .25) : i == 0 ? vec2(-.125, -.375) : i == 1 ? vec2(.375, -.125) : i == 2 ? vec2(.125, .375) : vec2(-.375, .125); vec3 r = ray(q + s/res.y); vec2 k = r.xz/r.y, g = eye.xz - k*eye.y, l; float z; if(meet(g, k, z, l, close)){ P += vec4(g, l); Y += z; cover += 1./rays; } } if(cover > 0.){ P /= cover*rays; p = P.xy; h = P.zw; y = Y/(cover*rays); } } } }
    vec3 behind = cover < 1. ? mix(sea, filmAt(q, blur)*on, d) : vec3(0.);
    if(cover > 0.) { float soft = abs(t - far)*.9; vec3 g = fibre(p, soft); vec4 m = texture(marks, at(p)), b = open_ > 0. ? texture(burn, at(p)) : vec4(1., 0., 0., 1.); float scar = m.r*(.10 + 1.9*g.z*g.z);
      n = vec3(g.x*1.05, 1., g.y*1.05); n.xz += (vec2(noise(p*5.), noise(p*5. + 9.)) - .5)*.32; if(m.r > .01){ vec2 e = vec2(.0022, 0.); n.xz += vec2(m.r - texture(marks, at(p + e)).r, m.r - texture(marks, at(p + e.yx)).r)*1.1; }
      if(open_ > 0. && b.b > .02){ vec2 e = vec2(.006, 0.); float a = lip(p).x; n.xz += vec2(a - lip(p + e).x, a - lip(p + e.yx).x)/e.x*1.1; n.xz *= 1. + b.b*.4; } n = normalize(n);
      float char_ = smoothstep(.05, .6, b.b); float dull = mix(.022 + .055*g.z*g.z, .012 + .05*g.z*g.z, char_) + scar*.27*(1. - char_*.8); float pit = smoothstep(.05, .75, g.z)*.8 + .2;
      // one low light from the left, a window that somebody left open a hand wide: it rakes over the fibres and dies before the corners
      vec3 L = normalize(vec3(-.70, .30, .42)); float win = exp(-dot((p - focus.xy)*vec2(.75, 1.05), (p - focus.xy)*vec2(.75, 1.05))*2.6); col += vec3(1., .985, .955)*dull*pit*(max(0., dot(n, L))*3.0*win*focus.z + .007);
      vec3 hv = normalize(L - rd); col += vec3(1.)*pow(max(0., dot(n, hv)), 26.)*.10*g.z*win*focus.z;
      // fire: the flame that stands on it, the flash of the head
      vec3 P = vec3(p.x, y, p.y), F = vec3(flame.x, flame.y, flame.z) - P; float r2 = dot(F, F) + .0016; vec3 fl = F/sqrt(r2); col += vec3(1., .50, .17)*flame.w*(dull*1.15 + .010)*pit*max(0., dot(n, fl)*.93 + .07)/r2*.115;
      F = flash.xyz - P; r2 = dot(F, F) + .0020; col += vec3(1., .80, .52)*flash.w*(dull*1.15 + .008)*pit*max(0., dot(n, normalize(F))*.9 + .1)/r2*.05;
      if(open_ > 0.){ // the film shines out of the hole and lights whatever looks at it
        vec2 u = at(p), e = vec2(.035, .035*dom.z/dom.w); vec3 c2 = textureLod(glow, u, 2.).rgb + textureLod(glow, u, 3.).rgb*.7; float gx = textureLod(glow, u + vec2(e.x, 0.), 2.5).a - textureLod(glow, u - vec2(e.x, 0.), 2.5).a, gy = textureLod(glow, u + vec2(0., e.y), 2.5).a - textureLod(glow, u - vec2(0., e.y), 2.5).a; vec2 to = vec2(gx, gy); vec3 HL = normalize(vec3(to*2.2, .03 + .10*length(to)) .xzy + vec3(0., .02, 0.));
        float lit = max(0., dot(n, HL)); col += c2*(dull*3.2 + .05*char_)*lit*pit;
        // the sheet is thin: at its very edge the light comes through it
        float rim = smoothstep(1.02, .50, h.y); if(b.r > .995 && y < .0005) rim = 0.; float lick = noise(p*26. + vec2(time*.5, -time*.8))*.7 + noise(p*7. - time*.35)*.6; float patch_ = smoothstep(.34, .70, noise(p*5.5 + vec2(time*.10, 0.))*.6 + noise(p*15. - time*.22)*.4); vec2 bl = p - blow.xy; float heat = min(b.g, 1.)*(.26 + .60*patch_) + (breath + blow.z*exp(-dot(bl, bl)*9.))*rim*lick*(.40 + .60*patch_); col += c2*rim*rim*.42 + ember(min(1.15, heat*pow(rim, 1.7)*1.12))*2.5; }
      col += ember(m.g*1.3*g.z)*1.6;
      col = col*d; }
    col = mix(behind, col, cover); }
  o = vec4(col, 1.); }`;

// ---- a strand: the match (16 points, thick near us and out of focus there). a: x, y, radius, blur
export const STICK = ROOM + VIEW + EMBER + `in vec2 uv; out vec4 o; uniform vec4 a[16]; uniform float aspect, lit, char_, hot, show, wake, time; uniform vec2 headAxis; uniform vec3 lampK;
void main(){ vec2 q = (uv - .5)*vec2(aspect, 1.); float best = 9., s = 0.; vec2 dir = vec2(0., -1.), c = vec2(0.); vec2 rb = vec2(0.);
  for(int i = 0; i < 15; i++){ vec2 A = a[i].xy, d = a[i + 1].xy - A; float h = clamp(dot(q - A, d)/dot(d, d), 0., 1.); vec2 r = mix(a[i].zw, a[i + 1].zw, h); float D = length(q - A - d*h)/r.x; if(D < best){ best = D; s = (float(i) + h)/15.; dir = normalize(d); rb = r; c = A + d*h; } }
  vec2 side = vec2(dir.y, -dir.x); float x = dot(q - c, side)/rb.x, soft = rb.y/rb.x; vec3 R = vec3(1., 0., 0.), U = normalize(up), V = -normalize(ray(q));
  // the head: a drop of dry stuff on the wet stick
  vec2 hq = q - a[0].xy; float hr = a[0].z*1.62; vec2 hl = vec2(dot(hq, vec2(headAxis.y, -headAxis.x)), dot(hq, headAxis)); hl.y = hl.y*.60 - hr*.28; float lump = 1. + .10*(noise(hl/hr*3.1 + 4.) - .5) + .06*(noise(hl/hr*8.) - .5), hd = length(hl)/(hr*lump);
  float as = smoothstep(1. + soft + .02, 1. - soft - .02, abs(x))*step(best, 1. + soft*2. + .1), ah = smoothstep(1.03 + .02, .97, hd); vec3 col = vec3(0.); float cx = clamp(x, -1., 1.), burnt = smoothstep(char_ + .03, char_ - .03, s + (noise(q*90.) - .5)*.05);
  vec3 n = normalize((R*side.x + U*side.y)*cx + V*sqrt(max(0., 1. - cx*cx)) + (R*dir.x + U*dir.y)*(noise(vec2(s*9., 2.)) - .5)*.10);
  float streak = smoothstep(.10 + soft*.4, .0, abs(cx + .52)) + .30*smoothstep(.07 + soft*.4, 0., abs(cx - .80)); vec3 gloss = wet(n, V, .05 + soft*.3)*.35 + vec3(1., .985, .96)*streak*lampK*(.55 + .45*noise(vec2(s*5., 7.)))*smoothstep(-.02, .25, s);
  float df = max(0., s); vec3 warm = vec3(1., .47, .15)*lit*exp(-df*5.5)*(.10*pow(abs(cx), 3.) + .85*smoothstep(.34 + soft*.3, .0, abs(abs(cx) - .62))*(.4 + .6*noise(vec2(cx*2., s*26.))));
  col = mix(gloss + warm, vec3(.010)*(lampK.x*1.2 + .1) + warm*.10*noise(q*160.) + ember(hot*(.5 + .7*noise(q*140. + time*.4))*smoothstep(char_ - .035, char_ - .004, s))*1.6*step(.01, hot), burnt);
  if(ah > 0.){ float z = sqrt(max(0., 1. - hd*hd)); vec3 hn = normalize(R*hl.x/hr + U*hl.y/hr + V*z + (vec3(noise(hq*700.), noise(hq*700. + 5.), .5) - .5)*.8); vec3 L = normalize(vec3(-.7, .5, .3)); float crack = pow(fbm(hq*46. + 3.), 3.)*2.6; vec3 hc = vec3(.055, .053, .050)*max(0., dot(hn, L))*lampK*2.2 + vec3(1., .46, .14)*lit*(.012 + .26*pow(1. - z, 2.2))*(.4 + .9*fbm(hq*260.)) + ember(hot*(.10 + .75*crack + .30*pow(1. - z, 3.)))*1.8; col = mix(col, hc, ah); }
  float A = max(as, ah)*show; o = vec4(col*A, A); }`;

// ---- the flame: hot gas that has left the head a moment ago. n: the way it took (12 points), x, y, width. Hollow at the root (dark round the head, thin blue skin), full and yellow above
export const FLAME = ROOM + `in vec2 uv; out vec4 o; uniform vec3 n[12]; uniform float aspect, time, power, young; uniform vec3 burst; uniform vec2 gust;
void main(){ vec2 q = (uv - .5)*vec2(aspect, 1.); vec3 col = vec3(0.);
  if(power > .001){ float best = 9., s = 0., x = 0., w = 1.; for(int i = 0; i < 11; i++){ vec2 A = n[i].xy, d = n[i + 1].xy - A; float h = clamp(dot(q - A, d)/max(dot(d, d), 1e-7), 0., 1.); vec2 r = q - A - d*h; float D = length(r); if(D < best){ best = D; s = (float(i) + h)/11.; x = sign(d.x*r.y - d.y*r.x)*D; w = mix(n[i].z, n[i + 1].z, h); } }
    float turb = mix(.10, .75, young); x += w*((noise(vec2(s*3.2 - time*5.5, 3.)) - .5)*s*s*1.1*turb*3. + (noise(vec2(s*9. - time*13., x/w*1.5)) - .5)*s*turb*1.3); float X = x/max(w, 1e-4), body = sqrt(max(0., 1. - X*X)), ri = .80*smoothstep(.46, .02, s), dark = sqrt(max(0., ri*ri - X*X));
    float lum = pow(body, 1.35) - dark*.92; lum = max(0., lum)*smoothstep(.05, .36, s)*(1. - .35*smoothstep(.70, 1., s)); vec3 y = mix(vec3(1., .24, .03), mix(vec3(1., .50, .12), vec3(1., .64, .24), smoothstep(.55, 1., lum)), smoothstep(.04, .55, lum));
    float skin = smoothstep(1.18, .92, abs(X))*smoothstep(.30, .96, abs(X)), root = smoothstep(.40, .02, s); col = y*lum*(1.5 + 2.5*lum*lum)*mix(1., .62, smoothstep(.62, 1., s)) + vec3(.05, .17, .62)*(skin*.24 + .035*body)*root*(1. - young) + vec3(.40, .14, .20)*skin*.16*smoothstep(.12, .30, s)*smoothstep(.55, .32, s); col *= power; }
  if(burst.z > .001){ vec2 b = q - burst.xy; float r = length(b); float R = .026 + .040*burst.z; float cell = floor(time*30.); float j = fbm(b*30. + vec2(hash12(vec2(cell, 1.)), hash12(vec2(cell, 7.)))*40. - gust*30.), f = fbm(b*62. + cell*1.7); b += (vec2(j, f) - .48)*.045; b -= gust*(.2 + 1.6*j)*exp(-r*9.); r = length(b*vec2(1.12, b.y > 0. ? .70 : 1.2)); float k = r/R; col += burst.z*(vec3(1., .86, .60)*22.*exp(-k*k*1.25) + mix(vec3(1., .40, .09), vec3(1., .66, .30), exp(-k*.7))*(1.2 + 3.2*f)*exp(-k*k*.26)); }
  o = vec4(col, 0.); }`;

export const SPARK_VS = `#version 300 es
precision highp float; layout(location = 0) in vec4 a; layout(location = 1) in vec4 b; uniform float aspect; out vec2 v; out float heat; void main(){ int i = gl_VertexID; vec2 A = a.xy, B = a.zw, d = B - A; float l = length(d); d = l > 1e-5 ? d/l : vec2(0., 1.); vec2 n = vec2(-d.y, d.x); float s = float(i & 1)*2. - 1., e = float(i >> 1); vec2 p = mix(A - d*b.x, B + d*b.x, e) + n*s*b.x; v = vec2(s, e*2. - 1.); heat = b.y; gl_Position = vec4(p*vec2(2./aspect, 2.), 0., 1.); }`;
export const SPARK_FS = EMBER + `in vec2 v; in float heat; out vec4 o; void main(){ float k = (1. - v.x*v.x)*(1. - v.y*v.y*v.y*v.y)*smoothstep(-1.2, .8, v.y); o = vec4(ember(heat)*k*k*5., 0.); }`;
// the hole as 48 x 27 points of the picture: r open, g hot
export const MAP = VIEW + `in vec2 uv; out vec4 o; uniform sampler2D burn; uniform vec4 dom; uniform float aspect; void main(){ vec3 d = ray((uv - .5)*vec2(aspect, 1.)); vec2 p = eye.xz - d.xz*eye.y/d.y; vec4 b = texture(burn, (p - dom.xy)/dom.zw*.5 + .5); o = d.y > -.01 ? vec4(0.) : vec4(1. - b.r, b.g, 0., 1.); }`;
