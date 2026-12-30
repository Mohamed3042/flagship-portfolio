// The plate with the bells beside the house door: every name of the house, engraved, each with its button. Press one and the camera climbs to that window.
// The names are real links that lie over the drawn ones; on the phone the page scrolls them itself and the plate follows.
import { NOISE } from "./wall.js";
import { WATER } from "./night.js";
import { BRUSH, FONT, WHO } from "./letters.js";

export const MAIL = "medo433447@gmail.com", WRITE = { en: "Write to me", ar: "اكتب لي" };

const HEADS = { en: { app: "Programs", site: "Sites", game: "Games", tool: "Tools", film: "Films" }, ar: { app: "برامج", site: "مواقع", game: "ألعاب", tool: "أدوات", film: "أفلام" } }, KINDS = ["app", "site", "tool", "game", "film"];

/** Where every name stands: pure numbers. items: [{ id, kind }] in the owner's order; W, H the screen; gives rows of { id | head, x, y, w, h } and the whole height.
 *  Over them his name (who) and the way to write to him (mail); em = how wide these two are at a size of 1. */
export function arrange(items, W, H, rtl = false, em = { name: 8.5, mail: 4.8 }) {
  const tall = W / H < 0.8, cols = tall ? 2 : W < 1100 ? 4 : 5, groups = KINDS.map((k) => ({ k, ids: items.filter((i) => (KINDS.includes(i.kind) ? i.kind : "app") === k).map((i) => i.id) })).filter((g) => g.ids.length), side = tall ? 14 : Math.max(48, W * 0.05), roof = tall ? 78 : Math.max(64, H * 0.09), big = tall ? Math.min(42, (W - 2 * side - 20) / em.name) : Math.min(54, Math.max(30, H * 0.054)), crown = tall ? 98 : big * 0.62, wide = (W - 2 * side) / cols;
  const line = groups.flatMap((g) => [{ head: g.k }, ...g.ids.map((id) => ({ id }))]); let rows = Math.ceil(line.length / cols); const fill = () => { const out = []; let c = 0, r = 0; line.forEach((e, i) => { if (r >= rows || (e.head && r === rows - 1)) { c++; r = 0; } out.push({ ...e, c, r: r++ }); }); return out; };
  let set = fill(); while (set.length && set[set.length - 1].c >= cols) { rows++; set = fill(); }
  const high = tall ? 44 : Math.max(24, Math.min(46, (H - roof * 1.7 - crown) / rows)), all = Math.max(H, roof * 1.7 + crown + rows * high); const lw = tall ? 92 : 130, mid = roof - high / 2 - 8, small = tall ? 21 : Math.min(23, big * 0.5), nw = big * em.name + 20, mw = Math.max(48, small * em.mail + 20), left = tall ? side : Math.max(side, 66), flip = (b) => (rtl ? { ...b, x: W - b.x - b.w } : b);
  const who = flip({ x: left, y: tall ? 72 : mid - big * 0.6, w: nw, h: tall ? 52 : big * 1.2, size: big }), mail = flip(tall ? { x: left, y: 124, w: mw, h: 44, size: small } : { x: left + nw + big * 0.3, y: mid - 22, w: mw, h: 44, size: small }); return { who, mail, cols, rows, high, all, tongue: { x: rtl ? Math.max(side, 70) : W - Math.max(side, 70) - lw, y: roof - high - (tall ? 14 : 8), w: lw, h: high }, cells: set.map((e) => ({ ...(e.head ? { head: e.head } : { id: e.id }), x: side + (rtl ? cols - 1 - e.c : e.c) * wide, y: roof + crown + e.r * high, w: wide, h: high })) };
}

export const PLATE_VS = `in vec2 pos; void main(){ gl_Position=vec4(pos,0.,1.); }`;
export const PLATE_FS = `#define FAR_KNOWN
${NOISE}
out vec4 o; uniform sampler2D sheet_; uniform vec2 size,lamp_; uniform vec4 area,call_; uniform float time,shown,ev,dpr;
${WATER}
vec2 cut(vec2 p){ return textureLod(sheet_,p,0.).rg; }
void main(){
  vec2 s=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y)/dpr, uv=(s+vec2(0.,area.z))/area.xy, e=vec2(1.)/area.xy; vec2 c=cut(uv);
  vec2 dx=cut(uv+vec2(e.x,0.))-cut(uv-vec2(e.x,0.)), dy=cut(uv+vec2(0.,e.y))-cut(uv-vec2(0.,e.y)); vec2 q=s*.0052+vec2(0.,area.z*.0052); float brush=vn(vec2(q.x*2.,q.y*170.))*.6+vn(vec2(q.x*5.,q.y*320.))*.4, old=fbm(q*1.1+4.), spot=smoothstep(.52,.8,fbm(q*3.1+20.));
  vec2 slope=vec2(dx.x,dy.x)*.85-vec2(dx.y,dy.y)*2.6+vec2(old-.5,fbm(q*1.3+9.)-.5)*.12+vec2(0.,brush-.5)*.10; PX=.0052*.8/dpr; vec3 w=water(q*vec2(1.,-1.)*.8,time,3.); slope+=vec2(w.x,-w.y)*1.0*w.z; vec3 n=normalize(vec3(slope*vec2(1.,-1.),1.));
  vec2 r=(s*2.-size/dpr)/size.y*dpr; vec3 P=vec3(r.x,-r.y,0.), L=vec3(lamp_,1.05)-P, V=normalize(vec3(0.,0.,2.4)-P); float l2=dot(L,L); L/=sqrt(l2); vec3 H=normalize(L+V); float rough=mix(.30,.62,max(spot,old*.6)); rough=mix(rough,.08,w.z); float a=rough*rough, nh=max(dot(n,H),0.), d=nh*nh*(a*a-1.)+1., sp=min(a*a/(3.1416*d*d),24.);
  vec3 metal=mix(vec3(.150,.132,.098),vec3(.058,.060,.052),clamp(spot*.7+old*.3,0.,1.))*(.8+.35*brush); float ink=smoothstep(.25,.7,c.x); metal*=1.-.93*ink; rough=mix(rough,.7,ink); vec3 lampC=vec3(1.,.93,.82);
  vec3 col=metal*lampC*(max(dot(n,L),0.)*.62+sp*.26)/(l2*.24+.62)+metal*vec3(.46,.48,.55)*(.30+.12*n.y); col+=vec3(.03,.04,.06)*pow(1.-max(dot(n,V),0.),3.);
  // the button and the name he is on give light themselves
  vec2 b=abs(s+vec2(0.,area.z)-call_.xy)-call_.zw; float in_=step(max(b.x,b.y),0.)*step(1.,call_.z); vec2 g=(s+vec2(0.,area.z)-call_.xy); float halo=exp(-dot(g*vec2(.5,1.6),g*vec2(.5,1.6))/(call_.w*call_.w*3.))*step(1.,call_.z); col+=vec3(1.,.92,.78)*(in_*(ink*.75+smoothstep(.25,.9,c.y)*.55)+halo*.022);
  col*=1.-.16*dot(r*vec2(.45,.8),r*vec2(.45,.8)); o=vec4(film(col*ev)+(h1(gl_FragCoord.xy+fract(time)*61.)-.5)*.014,shown);
}`;

export function bells({ box, list, lang, words, open }) {
  const pen = document.createElement("canvas"), rtl = lang === "ar", heads = HEADS[lang]; let glx = null, prog = null, quad = null, tex = null, plan = null, key = "", on = null, lamp = [0.3, 0.6];
  const items = () => Object.keys(list.works).length ? list.order.concat(Object.keys(list.works).filter((k) => !list.order.includes(k))).filter((k, i, a) => a.indexOf(k) === i && list.works[k] && list.works[k].show !== false).map((id) => ({ id, kind: list.works[id].kind })) : [];
  const wide_ = () => { const g = pen.getContext("2d"), w = (t) => { g.setTransform(1, 0, 0, 1, 0, 0); g.font = `100px ${JSON.stringify(FONT[lang])}, serif`; return g.measureText(t).width / 100; }; return { name: w(BRUSH[lang]), mail: w(WRITE[lang]) }; };
  /** Links first, then the same places as letters and buttons on the plate: red = letters, green = how high the button stands. */
  function dress(W, H) {
    const k = W + "x" + H; if (k === key && tex) return; key = k; plan = arrange(items(), W, H, rtl, wide_()); box.replaceChildren(...plan.cells.map((c) => { const e = document.createElement(c.head ? "h2" : "a"); if (c.head) e.textContent = heads[c.head]; else { e.href = "#" + c.id; e.dataset.id = c.id; e.textContent = words(list, c.id, lang).name; } e.style.cssText = `left:${c.x}px;top:${c.y}px;width:${c.w}px;height:${c.h}px;line-height:${c.h}px`; c.el = e; return e; })); const l = document.createElement("a"), t_ = plan.tongue; l.href = lang === "ar" ? "./" : "ar.html"; l.hreflang = lang === "ar" ? "en" : "ar"; l.textContent = lang === "ar" ? "English" : "عربي"; l.dataset.id = "tongue"; l.style.cssText = `left:${t_.x}px;top:${t_.y}px;width:${t_.w}px;height:${t_.h}px`; box.prepend(l); const who = document.createElement("h2"), write = document.createElement("a"); who.textContent = WHO[lang]; write.textContent = WRITE[lang]; write.href = "mailto:" + MAIL; write.dataset.id = "write"; for (const [e, b] of [[who, plan.who], [write, plan.mail]]) e.style.cssText = `left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px`; box.prepend(who, write); const end = document.createElement("i"); end.style.cssText = `top:${plan.all - 1}px`; box.append(end);
    const s = Math.min(devicePixelRatio || 1, 2, 4096 / plan.all, 4096 / W); pen.width = Math.round(W * s); pen.height = Math.round(plan.all * s); const g = pen.getContext("2d"), face = JSON.stringify(FONT[lang]) + ", serif"; g.scale(s, s); g.fillStyle = "#000"; g.fillRect(0, 0, W, plan.all); g.textBaseline = "middle"; g.direction = rtl ? "rtl" : "ltr"; g.textAlign = rtl ? "right" : "left"; g.globalCompositeOperation = "lighter";
    for (const c of plan.cells) { const r = Math.min(8.5, c.h * 0.24), mid = c.y + c.h / 2, near = rtl ? c.x + c.w - 10 : c.x + 10, dir = rtl ? -1 : 1; g.fillStyle = "#f00"; if (c.head) { g.font = `${Math.min(25, c.h * 0.62)}px ${face}`; g.fillText(heads[c.head], near, mid); continue; }
      let z = Math.min(19, c.h * 0.5); const t = words(list, c.id, lang).name, room = c.w - 2 * r - 34; do g.font = `${z}px ${face}`; while (g.measureText(t).width > room && (z -= 0.5) > 8); const at = near + dir * (2 * r + 10), gaps = [...t.matchAll(/ /g)].map((m) => m.index);
      if (z < 13 && c.h >= 36 && gaps.length) {   // a long name takes two lines instead of small letters
        const wide = (a) => Math.max(...a.map((x) => g.measureText(x).width)), two = gaps.map((i) => [t.slice(0, i), t.slice(i + 1)]).sort((a, b) => wide(a) - wide(b))[0]; z = Math.min(16, c.h * 0.36); do g.font = `${z}px ${face}`; while (wide(two) > room && (z -= 0.5) > 8); g.fillText(two[0], at, mid - z * 0.56); g.fillText(two[1], at, mid + z * 0.56);
      } else g.fillText(t, at, mid);
      const b = g.createRadialGradient(near + dir * r, mid, r * 0.1, near + dir * r, mid, r); b.addColorStop(0, "#0f0"); b.addColorStop(0.72, "#0c0"); b.addColorStop(0.8, "#050"); b.addColorStop(1, "#000"); g.fillStyle = b; g.beginPath(); g.arc(near + dir * r, mid, r, 0, 7); g.fill(); }
    { const low = rtl ? 0.14 : 0.25, near = (b) => (rtl ? b.x + b.w - 10 : b.x + 10), a = plan.who, b = plan.mail, y = a.y + a.h / 2 + a.size * low, v = b.y > a.y + a.h - 8 ? b.y + b.h / 2 + b.size * low : y; g.fillStyle = "#f00"; g.textBaseline = "alphabetic"; g.font = `${a.size}px ${face}`; g.fillText(BRUSH[lang], near(a), y); g.font = `${b.size}px ${face}`; g.fillText(WRITE[lang], near(b), v); g.fillRect(b.x + 10, v + b.size * (rtl ? 0.44 : 0.22), b.w - 20, Math.max(1.3, b.size * 0.07)); g.textBaseline = "middle"; }   // his name, larger than the rest, and the way to write to him
    { const t = plan.tongue, other = lang === "ar" ? "en" : "ar"; g.fillStyle = "#f00"; g.font = `${Math.min(21, t.h * 0.55)}px ${JSON.stringify(FONT[other])}, serif`; g.textAlign = "center"; g.fillText(lang === "ar" ? "English" : "عربي", t.x + t.w / 2, t.y + t.h / 2); }
    if (glx) { tex ||= glx.texture(null, { mips: false }); tex.put(pen); }
  }
  const find = (e) => { const a = e.target.closest && e.target.closest("a"); on = a ? (a.dataset.id === "tongue" ? plan.tongue : a.dataset.id === "write" ? plan.mail : plan.cells.find((c) => c.id === a.dataset.id)) || null : null; }; for (const t of ["pointerover", "pointerdown", "focusin"]) box.addEventListener(t, find); for (const t of ["pointerleave", "focusout"]) box.addEventListener(t, () => { on = null; });
  box.addEventListener("click", (e) => { const a = e.target.closest("a"); if (!a || a.dataset.id === "tongue" || a.dataset.id === "write" || e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); open(a.dataset.id); });
  return {
    get plan() { return plan; }, hover(id) { on = id ? plan.cells.find((c) => c.id === id) || null : null; }, light(x, y) { lamp = [x, y]; },
    show(yes, keys = false) { if (box.hidden === !yes) return; box.hidden = !yes; if (yes) { dress(innerWidth, document.documentElement.clientHeight); box.scrollTop = 0; if (keys) box.querySelector("a").focus(); } else on = null; },
    dress(g) { glx = g; tex = null; key = ""; prog = glx.program(PLATE_VS, PLATE_FS, ["pos"]); quad = glx.mesh([[new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), 2]], new Uint16Array([0, 1, 2, 2, 1, 3])); },
    fonts() { key = ""; }, lost() { glx = null; tex = null; },
    paint({ W, H, dust, time, shown, dpr }) { if (!glx) return; dress(innerWidth, document.documentElement.clientHeight); const { gl } = glx; gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); prog.set({ sheet_: tex, dust, size: [W, H], dpr, area: [innerWidth, plan.all, box.scrollTop, 0], call_: on ? [on.x + on.w / 2, on.y + on.h / 2, on.w / 2, on.h / 2] : [0, 0, 0, 1], lamp_: lamp, time: time % 600, shown, ev: 1.9 }); quad.draw(); gl.enable(gl.DEPTH_TEST); },
  };
}
