// What happens in a room: its pictures are fetched when he walks up to the window, the film runs on its screen and lights the room, the words stand on their paper,
// the door is the real link. Touch the picture: he goes near, and the whole film runs with its sound. Touch the paper: he bends over it.
import { FINE_FS, FINE_VS, ROOM_VS, ROOM_FS, bounds, measure, meets, near, opening, outside } from "./room.js";
import { hash } from "./house.js";
import { FACE, draw as write } from "./letters.js";

const SAY = {
  en: { door: { app: "Open it", tool: "Open it", site: "Go in", game: "Play", film: "Watch" }, watch: "Watch the film", film: "Play the whole film with its sound", look: "Look at the picture from near" },
  ar: { door: { app: "افتحه", tool: "افتحه", site: "ادخل", game: "العب", film: "اتفرّج" }, watch: "اتفرّج على الفيلم", film: "شغّل الفيلم كله بصوته", look: "قرّب من الصورة" },
};
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), ease = (t) => t * t * (3 - 2 * t), mix = (a, b, t) => a + (b - a) * t, two = (a, b, t) => a.map((v, i) => mix(v, b[i], t));

/** A picture without blocking the page; the pixels as they are, no colour changed by the browser. */
async function bitmap(url) {
  const r = await fetch(url); if (!r.ok) throw new Error(url + " " + r.status); const b = await r.blob();
  try { return await createImageBitmap(b, { colorSpaceConversion: "none", premultiplyAlpha: "none" }); } catch { const i = new Image(); i.src = URL.createObjectURL(b); await i.decode(); URL.revokeObjectURL(i.src); return i; }
}
/** The same file, here and at the address where it will be. */
export const places = (url) => { const m = /^https:\/\/mohamed3042\.github\.io\/flagship-portfolio\/(works\/media\/.+)$/.exec(url || ""); return url ? (m ? [url, "../" + m[1]] : [url]) : []; };
/** How a picture of this shape lies on a screen of that shape: nearly the same = it fills, otherwise all of it is seen. */
export const fitting = (pic, screen) => { const k = pic / screen; return Math.abs(Math.log(k)) < 0.12 ? (k > 1 ? [1 / k, 1] : [1, k]) : k > 1 ? [1, k] : [1 / k, 1]; };
/** A voice as light: syllables, words, pauses. Made up, always the same. */
export const speech = (t) => { const phrase = clamp(Math.sin(t * 0.9) * 2.2 + 1.1 + Math.sin(t * 0.37 + 1) * 1.2, 0, 1), syl = Math.abs(Math.sin(t * 11.2 + 2.1 * Math.sin(t * 2.3))) ** 1.6, soft = 0.55 + 0.45 * Math.sin(t * 3.1 + Math.sin(t * 1.7) * 2); return phrase * (0.25 + 0.75 * syl) * soft; };

export function inside({ list, films, lang, calm, words, root }) {
  const say = SAY[lang], ui = { box: root.querySelector("#room"), name: root.querySelector("#room h1"), line: root.querySelector("#room p"), film: root.querySelector("#film"), door: root.querySelector("#door") };
  let glx = null, prog = null, fine = null, quad = null, have = null, paper = new Set(), now = null, tag = 0, room = null, passes = null; const shelf = new Map(), pens = { words: document.createElement("canvas"), label: document.createElement("canvas"), hint: document.createElement("canvas") };
  const video = () => { const v = document.createElement("video"); v.muted = true; v.loop = true; v.playsInline = true; v.preload = "auto"; v.crossOrigin = "anonymous"; v.setAttribute("playsinline", ""); v.setAttribute("aria-hidden", "true"); v.tabIndex = -1; v.className = "reel"; root.append(v); return v; }, small = video(), big = video(); big.loop = false;
  const film = { from: null, fresh: false, tex: null, w: 16, h: 9, tick: -1, still: null }, state = { lean: null, at: 0, to: null, hover: null, call: 0, gone: 0, dark: 0, sound: false, beckon: false, nudge: 0 }, hint = { text: "", short: "", wides: {}, px: 0, want: false, said: "", on: 0, wide: 1, tex: null };   // beckon = the light behind the door calls; nudge = so far he is drawn to the picture by himself; hint = the word on the film
  const index = fetch("rooms/rooms.json").then((r) => (r.ok ? r.json() : { rooms: {} })).catch(() => ({ rooms: {} })).then((j) => { have = j.rooms; passes = j.pass || null; paper = new Set(j.paper || []); });

  /** The way on, in his words: "Open it", "Watch the film · 1:06". */
  const goes = (w, kind) => (kind === "film" ? say.watch + (w.length ? " · " + w.length : "") : say.door[kind] || say.door.app);

  /** Which room this work lives in: its own, or one of the spare ones, always the same. */
  const lives = (id, view) => { const ok = (r) => have[r] && have[r].includes(view); if (ok(id)) return id; const kinds = [/^spare-film-\d+$/, /^spare-\d+$/]; if ((list.works[id] || {}).kind !== "film") kinds.reverse(); for (const kind of kinds) { const free = Object.keys(have).filter((r) => kind.test(r) && ok(r)).sort(); if (free.length) return free[hash(id) % free.length]; } return null; };
  const listen = (v) => { if (v.requestVideoFrameCallback) { const f = () => { if (film.from === v) film.fresh = true; v.requestVideoFrameCallback(f); }; v.requestVideoFrameCallback(f); } }; listen(small); listen(big);

  function run(v, urls, then) { let i = 0; v.onerror = () => { if (++i < urls.length) v.src = urls[i]; }; if (!urls.length) { v.removeAttribute("src"); return; } v.src = urls[0]; v.oncanplay = () => { v.oncanplay = null; then && then(); }; const p = v.play(); if (p) p.catch(() => {}); }
  const quiet = (v) => { v.onerror = v.oncanplay = v.onended = null; v.pause(); v.removeAttribute("src"); v.load(); };

  async function fetchRoom(name, view, mine) {
    const key = name + "-" + view; let r = shelf.get(key); if (r) { shelf.delete(key); shelf.set(key, r); return r; }
    const info = await (await fetch(`rooms/${key}.json`)).json(), names = ["night", "lamp", "screen", "door", "depth"].filter((n) => n === "depth" || info.gain[n]), pics = await Promise.all(names.map((n) => bitmap(`rooms/${key}-${n}.webp`))); if (mine !== tag || !glx) return null;
    r = { key, name, m: measure(info), tex: {}, pics: Object.fromEntries(names.map((n, i) => [n, pics[i]])) }; return r;
  }
  /** The depth picture at the size of the photograph, its edges where the photograph has them (FINE_FS in room.js). Once for each room, on the card. */
  function sharpen(r) { const { gl } = glx, x = r.tex, w = x.night.w, h = x.night.h, to = glx.texture({ w, h, data: null }, { mips: false }), f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, to.tex, 0);
    gl.viewport(0, 0, w, h); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); fine.set({ deep: x.depth, night: x.night, lamp: x.lamp || x.night, door: x.door || x.night, full: [w, h], range: r.m.range }); quad.draw(); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(f); x.depth.free(); x.depth = to; }
  /** One picture goes to the card in each frame, so nothing stutters while he walks. */
  function upload() { if (!room || room.done) return; const n = Object.keys(room.pics)[0]; if (n) { room.tex[n] = glx.texture(room.pics[n], { mips: n !== "depth" }); room.pics[n].close && room.pics[n].close(); delete room.pics[n]; } if (!Object.keys(room.pics).length) { sharpen(room); room.done = true; shelf.set(room.key, room); while (shelf.size > 2) { const [k, old] = shelf.entries().next().value; if (old === room) break; shelf.delete(k); for (const t of Object.values(old.tex)) t.free(); } } }

  function enter(cell, view) {
    const id = cell.id; if (now && now.id === id && now.view === view) return; leave(); const mine = ++tag, w = words(list, id, lang), kind = (list.works[id] || {}).kind || "app"; now = { id, view, kind, w, failed: false };
    ui.name.textContent = w.name; ui.line.textContent = w.line; ui.door.hidden = !w.link; if (w.link) { ui.door.href = w.link; ui.door.textContent = goes(w, kind) + ": " + w.name; } else ui.door.removeAttribute("href");
    const f = films.films.find((q) => q.id === id); now.whole = w.film || (f && ((f.url && (f.url[lang] || f.url.en)) || "")) || ""; if (!/\.(mp4|webm)(\?|$)/.test(now.whole)) now.whole = (f && f.small && (f.small[lang] || f.small.en)) || ""; ui.film.hidden = !(w.loop || w.poster || now.whole); ui.film.textContent = now.whole ? say.film : say.look; ui.box.hidden = false;
    index.then(() => { if (mine !== tag) return null; const name = lives(id, view); if (!name) throw new Error("no room for " + id); return fetchRoom(name, view, mine); }).then((r) => { if (mine === tag && r) { room = r; dressWords(); } }).catch((e) => { if (mine === tag) { now.failed = true; root.classList.add("bare"); console.warn("room: " + e.message); } });
    film.from = null; film.still = null; const own = /^own\/.+\.mp4$/.test(w.loop || "") ? [w.loop.replace(/mp4$/, "webp")] : []; if (w.poster || own.length) (async () => { for (const u of [...own, ...places(w.poster)]) try { const b = await bitmap(u); if (mine === tag && !film.from) { film.still = b; film.fresh = true; } return; } catch { /* the next address */ } })();
    if (!calm.matches) run(small, places(w.loop), () => { if (mine === tag && film.from !== big) { film.from = small; film.fresh = true; } });
  }
  function leave() { if (!now) return; tag++; now = null; room = null; root.classList.remove("bare"); state.lean = null; state.at = 0; state.gone = 0; state.call = 0; state.hover = null; state.beckon = false; state.nudge = 0; hint.want = false; hint.on = 0; quiet(small); quiet(big); film.from = film.still = null; if (film.tex) film.tex.put({ w: 1, h: 1, data: new Uint8Array([9, 10, 12, 255]) }); film.w = 16; film.h = 9; ui.box.hidden = true; }

  /** The words on their thing: the name, the sentence, what was counted. Drawn once for each room, in the shape of the paper. */
  function dressWords() {
    const m = room.m, w = now.w; for (const k of ["words", "label"]) glx && (now[k] ||= glx.texture(null, { mips: k === "words" }));
    if (m.words) { const a = Math.hypot(...m.words.r) / Math.hypot(...m.words.u), W = a > 1 ? 1024 : Math.round(1024 * a), H = a > 1 ? Math.round(1024 / a) : 1024; const top = [{ text: w.name, k: 1.75 }, ...(w.line ? [{ text: w.line, k: 1 }] : [])], go = (w.link && paper.has(room.key)) || now.whole ? [{ text: goes(w, now.kind), k: 1.05, link: true }] : [], put = (l) => write(pens.words, l, W, H, lang);
      let rows = put([...top, ...go]); if (go.length && !rows.some((r) => r.link)) rows = put([top[0], ...go]); now.words.put(pens.words); now.wordsWide = W;
      const g = rows.find((r) => r.link), at = (a, b) => [0, 1, 2].map((i) => m.words.c[i] + m.words.r[i] * a + m.words.u[i] * b); now.go = g ? { c: at((g.x + g.wide / 2) / W * 2 - 1, 1 - g.y / H * 2), r: m.words.r.map((v) => v * (g.wide / W + 0.05)), u: m.words.u.map((v) => v * g.size * 0.75 / H) } : null; }
    if (m.door && w.link && !now.go) { const a = Math.hypot(...m.door.r) / Math.hypot(...m.door.u), H = 720, W = Math.max(64, Math.round(H * a)), g = pens.label.getContext("2d"); pens.label.width = W; pens.label.height = H; g.fillStyle = "#000"; g.fillRect(0, 0, W, H); const face = FACE[lang], t = say.door[now.kind] || say.door.app; g.font = "80px " + face; const k = Math.min(1.25, W * 0.7 / g.measureText(t).width); g.font = 80 * k + "px " + face; g.textAlign = "center"; g.textBaseline = "middle"; g.direction = lang === "ar" ? "rtl" : "ltr"; g.shadowColor = "#fff"; g.shadowBlur = 14; g.fillStyle = "#fff"; g.fillText(t, W / 2, H * 0.36); now.label.put(pens.label); }
  }

  /** A word on the film itself, like the line under a film: white letters, a little dark round them. Drawn when it is new. */
  function subtitle(W) {
    if (!hint.text || !glx) return; const css = W / innerWidth, S = room.m.screen, a = Math.hypot(...S.r) / Math.hypot(...S.u), wide = W * Math.hypot(...S.r) / S.c[2] / now.view_.open[0] / css, size = clamp(wide * 0.055, innerHeight > innerWidth ? 23.6 : 15, 27);   // on the phone capitals of 15 pixels; where the screen is too narrow for that, the short word
    if (!hint.wides[hint.text]) { const g = pens.hint.getContext("2d"); for (const t of [hint.text, hint.short]) { g.font = "74px " + FACE[lang]; hint.wides[t] = g.measureText(t).width / 74; } } const text = hint.short && hint.wides[hint.text] * size > wide * 0.86 ? hint.short : hint.text;
    if (hint.said !== text || !hint.tex) { const p = pens.hint, g = p.getContext("2d"), t = text; p.width = 1024; p.height = 128; g.fillStyle = "#000"; g.fillRect(0, 0, 1024, 128); g.font = (lang === "ar" ? "88px " : "74px ") + FACE[lang]; const w = g.measureText(t).width, k = Math.min(1, 900 / w); g.setTransform(k, 0, 0, k, 512, 64); g.textAlign = "center"; g.textBaseline = "middle"; g.direction = lang === "ar" ? "rtl" : "ltr"; g.globalCompositeOperation = "lighter"; g.shadowColor = "#0f0"; g.shadowBlur = 26; g.fillStyle = "#0f0"; for (let i = 0; i < 3; i++) g.fillText(t, 0, 4); g.shadowBlur = 0; g.fillStyle = "#f00"; g.fillText(t, 0, 4); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "source-over"; hint.tex ||= glx.texture(null); hint.tex.put(p); hint.said = t; hint.wide = w * k / 1024; }
    let hw = size * 1024 / 74 / wide; if (hw * hint.wide > 0.86) hw = 0.86 / hint.wide; hint.px = hw * wide * 74 / 1024;   // hw: half the picture of the word, in halves of the screen
    const low = room.m.round ? 0.5 : 0.80, fit = fitting(film.w / film.h, a), hh = hw * a / 8; return { at: [hw, hh, -low / Math.max(1, fit[1]) + (room.m.round ? 0 : hh * 0.2), hint.on], lod: Math.max(0, Math.log2(1024 / (hw * wide * css))) };
  }

  function lean(what) { if (state.lean === what) return; if (state.lean === "film" && film.from === big) { quiet(big); film.from = small.readyState > 1 ? small : null; film.fresh = true; if (!calm.matches && now) { const p = small.play(); if (p) p.catch(() => {}); } } state.lean = what; state.paused = false; }
  /** The whole film with its sound; must be called from the touch itself, or a phone keeps it silent. */
  function whole() { if (!now || !now.whole || film.from === big) return false; big.muted = false; big.volume = 1; const mine = tag; big.onended = () => { if (mine === tag) lean(null); }; run(big, [now.whole], () => { if (mine === tag && state.lean === "film") { film.from = big; film.fresh = true; small.pause(); } }); state.sound = true; return true; }
  const spot = (s) => { if (!room || !room.done || !now.view_) return null; const { open, off, head } = now.view_, m = room.m; if (now.go && meets(now.go, s, head, open, off, 1.35)) return "door"; if (m.screen && meets(m.screen, s, head, open, off)) return "film"; if (m.words && meets(m.words, s, head, open, off, 1.12)) return "words"; if (m.door && now.w.link && meets(m.door, s, head, open, off, 1.15)) return "door"; return null; };

  /** Draws the room. push = how far he is through the glass (0 to 1); outer = the opening of his eye outside; gone = where he is in front of the pane. */
  function paint(o) {
    if (!glx || !room || !room.done || !now) return; const { gl } = glx, m = room.m, dt = o.dt, q = o.push, t = o.time, aspect = o.W / o.H; if (!now.words) dressWords();
    // the picture on the screen
    const v = film.from; if (v) { if (!v.requestVideoFrameCallback && v.currentTime !== film.tick) film.fresh = true; if (film.fresh && v.readyState > 1 && v.videoWidth) { film.tex.put(v); film.w = v.videoWidth; film.h = v.videoHeight; film.tick = v.currentTime; film.fresh = false; } } else if (film.still && film.fresh) { film.tex.put(film.still); film.w = film.still.width; film.h = film.still.height; film.fresh = false; }
    const go = (a, b, s) => a + (b - a) * (o.still ? 1 : 1 - Math.exp(-dt * s)); state.at = go(state.at, state.lean ? 1 : 0, 3.4); if (state.lean) state.to = state.lean; state.dark = go(state.dark, state.lean === "film" ? 1 : 0, 2.6); state.call = go(state.call, state.hover === "door" ? 1 : state.beckon && !state.lean ? 0.55 - 0.45 * Math.cos(t * 2.1) : 0, state.beckon ? 3 : 6); hint.on = go(hint.on, hint.want && !state.lean ? 1 : 0, 5); if (state.gone) state.gone = Math.min(1, state.gone + dt / 0.75);
    const base = opening(m.pic, aspect), focus = m.screen ? m.screen.c[2] : 3.4; let open = base, off = [0, 0], calmHead = 1; const target = state.to && m[state.to === "film" ? "screen" : state.to];
    if (state.at > 0.001 && target) { const n = near(target, m.pic, base, state.to === "film" ? 0.985 : 0.9), e = ease(clamp(state.at, 0, 1)); open = two(base, n.open, e); off = two(off, n.off, e); calmHead = 1 - 0.85 * e; }
    if (state.nudge > 0 && state.at < 0.01 && m.screen) { const n = near(m.screen, m.pic, base, 0.985), e = 0.2 * state.nudge; open = two(base, n.open, e); off = two(off, n.off, e); }
    if (state.gone && m.door) { const n = near(m.door, m.pic, base, 0.5), e = ease(state.gone); open = two(open, n.open, e); off = two(off, n.off, e); }
    const head = o.head.map((h) => h * calmHead); off = [0, 1].map((i) => off[i] - (head[i] + o.sway[i] * calmHead) / focus); const out = outside(m.turn, o.front), own = ease(clamp(q / 0.16, 0, 1)), afar = 1 + 0.065 * (1 - ease(clamp(q, 0, 1))), at = two(out.at, [head[0], head[1], head[2] || 0], own); open = two(o.outer, open, own).map((v) => v * afar); off = two(out.off, off, own);   // while he only stands there he turns his head a little (sway) and does not move it: then every edge is the soft one of the photograph. The room stands before its own camera as soon as it is seen at all (the eye is still at the drops, blur in windows.js), so nothing comes into sight that no camera saw; it only comes a little nearer
    now.view_ = { open, off, head: at };
    const sub = m.screen && hint.on > 0.01 ? subtitle(o.W) : null;
    // the lights
    const live = o.still || calm.matches ? 0 : 1, talk = room.name === "mk-voice" ? 0.45 + 1.05 * speech(t) : 1 + 0.018 * Math.sin(t * 9.1) + 0.012 * Math.sin(t * 23), car = live * Math.max(0, 1 - Math.abs(((t + 7) % 31) - 2.2) / 2.2) ** 2, breath = 0.5 + 0.5 * Math.sin(t * 1.3), power = [m.mix[0] * (1 + 1.6 * car), m.mix[1] * (live ? talk : 1) * (1 - 0.86 * state.dark), m.mix[2] * (1 + 0.25 * state.dark), m.mix[3] * (0.55 + 0.25 * breath * live + 1.5 * state.call + 9 * ease(state.gone)) * (1 - 0.6 * state.dark)];
    const across = m.screen ? o.W * Math.hypot(...m.screen.r) / m.screen.c[2] / open[0] : 1, wa = m.words ? o.W * Math.hypot(...m.words.r) / m.words.c[2] / open[0] : 1, zero = [0, 0, 1], S = m.screen || { c: zero, r: zero, u: zero }, Q = m.words || S, G = m.door || S, fit = m.screen ? fitting(film.w / film.h, Math.hypot(...S.r) / Math.hypot(...S.u)) : [1, 1], x = room.tex, none = o.dust;
    const all = { view: o.view, bend: o.bend, pane: o.pane, hole: o.hole, seed: o.seed, dust: o.dust, night: x.night || none, lamp: x.lamp || none, screen: x.screen || none, door: x.door || none, deep: x.depth, movie: film.tex, sub_: hint.tex || none, subAt: sub ? sub.at : [0, 0, 0, 0], subLod: sub ? sub.lod : 0, words: now.words || none, label: now.label || none, gain: m.gain, power, has: [m.screen ? 1 : 0, m.words ? 1 : 0, m.lens && m.screen ? 1 : 0, m.round], at, eyeOf: m.lens || zero, open_: open, off, pic: m.pic, range: m.range, size: [o.W, o.H], fit, soft: [4 * (o.blur || 0), o.blur > 0 ? 2 ** (4 * o.blur) / Math.max(1, across) : 0], lod: [Math.max(0, Math.log2(film.w * fit[0] / Math.max(1, across))), Math.max(0, Math.log2((now.wordsWide || 1) / Math.max(1, wa)))], time: t % 600, ev: o.ev, wet: o.wet, ink: m.ink, called: m.door && now.w.link && !now.go ? (0.10 + 0.05 * breath * live + 0.4 * state.call) * (1 - state.dark) : 0, dusty: 0.045, hall: m.gap ? 1 : 0, hc: (m.gap || S).c, hr: (m.gap || S).r, hu: (m.gap || S).u, lift: 1 - state.dark, fc: S.c, fr: S.r, fu: S.u, wc: Q.c, wr: Q.r, wu: Q.u, gc: G.c, gr: G.r, gu: G.u };
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
    const both = o.over > 0 && o.over < 1; if (both) { gl.enable(gl.STENCIL_TEST); gl.clear(gl.STENCIL_BUFFER_BIT); gl.stencilFunc(gl.ALWAYS, 1, 255); gl.stencilOp(gl.KEEP, gl.KEEP, gl.REPLACE); }
    if (o.over < 1) { gl.enable(gl.DEPTH_TEST); prog.set({ ...all, spread: 0, whole: o.over, shown: o.shown }); quad.draw(); } if (both) { gl.stencilFunc(gl.EQUAL, 0, 255); gl.stencilOp(gl.KEEP, gl.KEEP, gl.KEEP); }
    if (o.over > 0) { gl.disable(gl.DEPTH_TEST); prog.set({ ...all, spread: 1, whole: 1, shown: o.over }); quad.draw(); gl.enable(gl.DEPTH_TEST); } if (both) gl.disable(gl.STENCIL_TEST);
    lie(q > 0.98 && !state.gone, open, off, at);
  }
  /** The real link lies on the door, the real button on the picture. */
  let lay_ = ""; function lie(there, open, off, at) {
    const css = (f, least, high = 0) => { if (!f || !there) return "none"; const b = bounds(f, at, open, off), W = innerWidth, H = root.clientHeight; let x = (b[0] + 1) / 2 * W, y = (1 - b[3]) / 2 * H, w = (b[2] - b[0]) / 2 * W, h = (b[3] - b[1]) / 2 * H; if (w < least) { x -= (least - w) / 2; w = least; } if (h < high) { y -= (high - h) / 2; h = high; } x = clamp(x, 0, W - 8); y = clamp(y, 0, H - 8); return `left:${Math.round(x)}px;top:${Math.round(y)}px;width:${Math.round(Math.min(w, W - x))}px;height:${Math.round(Math.min(h, H - y))}px`; }, d = css(now.go || room.m.door, 48, now.go ? 44 : 0), f = css(room.m.screen, 48), key = d + f; if (key === lay_) return; lay_ = key; ui.door.style.cssText = d === "none" ? "visibility:hidden" : d; ui.film.style.cssText = f === "none" ? "visibility:hidden" : f;
  }

  return {
    /** The files of the next room come while he still leaves this one. */
    ahead(cell, view) { index.then(() => { const n = lives(cell.id, view); if (!n) return; for (const k of [".json", "-night.webp", "-lamp.webp", "-screen.webp", "-door.webp", "-depth.webp"]) fetch(`rooms/${n}-${view}${k}`).catch(() => {}); }); },
    ui, state, enter, leave, hint(text, short) { if (text) { hint.text = text; hint.short = short; } hint.want = !!text; }, told: hint, lean, whole, spot, paint, lives: (id, view) => (have ? lives(id, view) : null), index,
    ready: (id) => !!(now && now.id === id && room && room.done), failed: () => !!(now && now.failed), upload: () => { if (glx) upload(); }, get now() { return now; }, get passes() { return passes; }, get film() { return film; }, get beam() { return !!(room && room.done && room.m.lens); },
    dress(g) { glx = g; shelf.clear(); prog = glx.program(ROOM_VS, ROOM_FS, ["pos"]); fine = glx.program(FINE_VS, FINE_FS, ["pos"]); quad = glx.mesh([[new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), 2]], new Uint16Array([0, 1, 2, 2, 1, 3])); film.tex = glx.texture({ w: 1, h: 1, data: new Uint8Array([9, 10, 12, 255]) }); film.fresh = true; if (now) { const c = { id: now.id }, v = now.view; now = null; room = null; enter(c, v); } hint.tex = null; },
    fonts() { hint.said = ""; hint.wides = {}; if (glx && room && now) dressWords(); },
    lost() { glx = null; room = null; },
    pause(yes) { const v = film.from; if (!v) return; if (yes) v.pause(); else { const p = v.play(); if (p) p.catch(() => {}); } state.paused = yes; },
    through(then) { state.gone = 0.001; setTimeout(then, calm.matches ? 0 : 680); },
  };
}
