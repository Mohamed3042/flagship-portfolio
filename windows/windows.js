// The dark house. Reads the list, puts every work behind a window, moves the visitor along the wall.
import { open, mul, persp, lookAt, project, unit, sub } from "./gl.js";
import { field, joined, plan, words, step } from "./house.js";
import { before, bent as bent_, between, clamp, ease, flat, goal, inward, length as length_, mix, spot, stand as stand_, wayTo } from "./walk.js";
import { inside, speech } from "./inside.js";
import { sound } from "./sound.js";
import { bells } from "./bells.js";
import { paint, WHO } from "./letters.js";
import { M, bay, balcony, blank, dust, entrance, plinth, WALL_VS, WALL_FS } from "./wall.js";
import { PANE_VS, PANE_FS, GLOW_VS, GLOW_FS, STREET_VS, STREET_FS, RAIN_VS, RAIN_FS } from "./night.js";

const $ = (s) => document.querySelector(s), lang = document.documentElement.lang === "ar" ? "ar" : "en", canvas = $("#night"), root = document.documentElement;
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const json = async (url) => { const r = await fetch(url); if (!r.ok) throw new Error(url + " " + r.status); return r.json(); };

/** The owner's list; while it cannot be read, the films that hang on the wall of the ink page. */
async function read() {
  const films = await json("../ink/acts/pictures/films.json").catch(() => ({ films: [], atlas: { cols: 8, rows: 8 } })); let list = null;
  try { list = await json("../works/works.json"); } catch { list = { v: 1, order: films.films.map((f) => f.id), works: Object.fromEntries(films.films.map((f) => [f.id, { kind: "film", show: true, name: f.name, line: f.line, link: (f.url && f.url.en) || "", loop: f.loop }])) }; }
  const [own, pics] = await Promise.all([json("own.json").catch(() => null), json("pictures.json").catch(() => ({ cols: 1, rows: 1, of: {} }))]); return { list: joined(list, own), films, pics };
}

/** Which version stands at the front of the site. When it is this house, the site's own address is its first one. */
json("../works/front.json").then((f) => { root.dataset.front = f.front === "windows" ? "yes" : "no"; const l = document.querySelector("link[rel=canonical]"); if (l && f.front === "windows") l.href = l.href.replace(/windows\/(ar\.html)?$/, lang === "ar" ? "ar/" : ""); }).catch(() => {});

const { list, films, pics } = await read(), inner = inside({ list, films, lang, calm, words, root }), picture = new Map(Object.entries(pics.of));
const ears = sound({ button: $("#hush"), say: lang === "ar" ? { on: "شغّل الصوت", off: "اقفل الصوت" } : { on: "Turn the sound on", off: "Turn the sound off" } }); for (const t of ["pointerup", "keydown"]) addEventListener(t, (e) => { if (!e.target.closest || !e.target.closest("#hush")) ears.wake(); }, { capture: true });
let shape = innerWidth / innerHeight < 0.8 ? "tall" : "wide", house = plan(list, shape), glx = null;
const seen = new Set(JSON.parse(localStorage.getItem("mk-windows-seen") || "[]"));

// Real links first: they stand even when nothing else does.
function links() {
  $("#house").replaceChildren(...house.cells.filter((c) => c.lit).map((c) => { const w = words(list, c.id, lang), a = document.createElement("a"); a.href = "#" + c.id; a.dataset.id = c.id; a.textContent = w.name; if (w.line) { const s = document.createElement("small"); s.textContent = " " + w.line; a.append(s); } c.link = a; return a; }));
}
links();
const plain = () => { root.classList.add("plain"); root.classList.remove("alive", "deep"); document.querySelectorAll("#house a").forEach((a) => { const w = words(list, a.dataset.id, lang); if (w.link) a.href = w.link; }); };

// ---- the house in numbers -------------------------------------------------------------------------------------------
const COLORS = { bone: [1, 0.86, 0.66], pale: [0.94, 0.95, 0.88], low: [0.8, 0.72, 0.6], cold: [0.6, 0.74, 0.96], red: [1, 0.012, 0.008] };
let entry = null, brick = null, N, cells, stones, lamp, kind, wants, home, hung, x0, top, bend, lightData;
function furnish() {
  N = house.cells.length; cells = new Float32Array(N * 3); lamp = new Float32Array(N * 4); kind = new Float32Array(N * 4); wants = new Float32Array(N); home = new Float32Array(N * 3); hung = new Float32Array(N * 4); x0 = -house.cols * M.bay / 2; top = M.base + house.floors * M.floor; bend = shape === "wide" ? 1 / 46 : 0; lightData = new Uint8Array(house.cols * house.floors * 4); brick = field(house);
  house.cells.forEach((c, i) => {
    c.i = i; c.red = c.lit && c.id === "the-darkroom";   // the one red light of the house: somebody develops pictures there
    c.x = x0 + c.col * M.bay; c.y = c.y0 = M.base + c.floor * M.floor; const s = c.seed || ((i * 0.61803) % 1); cells.set([c.x, c.door ? -500 : c.y, s], i * 3); const f = brick && c.floor === brick.floor && c.col >= brick.from && c.col < brick.from + brick.cols; c.blank = !!f && brick.blank; c.under = !!f && !brick.blank; if (c.blank) cells[i * 3 + 1] = -500; if (c.door) { entry = c; c.id = "bells"; } const film = c.lit && picture.has(c.id);
    const col = c.red ? COLORS.red : film ? COLORS.cold : s < 0.5 ? COLORS.bone : s < 0.85 ? COLORS.pale : COLORS.low; lamp.set([...col, 0], i * 4); wants[i] = c.lit ? c.red ? 0.8 : (film ? 0.42 : 0.3) + 0.62 * ((s * 7) % 1) ** 1.7 : 0; kind.set([film ? picture.get(c.id) : -1, (s * 13) % 1 < 0.5 ? 0.12 + 0.3 * ((s * 31) % 1) : 0, 1, seen.has(c.id) ? 1 : 0], i * 4);
  });
  stones = cells.slice(); for (const c of house.cells) if (c.under) stones[c.i * 3 + 1] = -500;   // over the house door the stone band makes room for his name
}
furnish();

// ---- the visitor ----------------------------------------------------------------------------------------------------
const eye = { way: 0, at: 0, p: 0, target: null, near: null, win: [0, 0, 4, 1], turn: [0, 0], turnAt: [0, 0] }; let W = 1, H = 1, dpr = 1, scale = 1, view = null, eyeAt = [0, 0, 1];
const plan_ = () => ({ shape, cols: house.cols, floors: house.floors, bend }), bent = (x, y, z) => bent_({ bend }, x, y, z), length = () => length_(plan_()), stand = (way) => stand_(plan_(), way, W / H);

/** Which window does this point of the screen touch? */
function touch(px, py) {
  const inv = (v) => { const z = unit(sub(eyeAt, view.t)), x = unit([z[2], 0, -z[0]]), y = [z[1] * x[2], z[2] * x[0] - z[0] * x[2], -z[1] * x[0]], h = Math.tan(view.fov / 2); return unit([0, 1, 2].map((i) => x[i] * v[0] * h * W / H + y[i] * v[1] * h - z[i])); };
  const d = inv([px / innerWidth * 2 - 1, 1 - py / innerHeight * 2]); let x, t;
  if (!bend) { if (d[2] >= 0) return null; t = -eyeAt[2] / d[2]; x = eyeAt[0] + d[0] * t; }
  else { const R = 1 / bend, cx = eyeAt[0], cz = eyeAt[2] - R, a = d[0] ** 2 + d[2] ** 2, b = (cx * d[0] + cz * d[2]) / a, c = (cx * cx + cz * cz - R * R) / a, s = b * b - c; if (s < 0) return null; t = -b + Math.sqrt(s); x = Math.atan2(cx + d[0] * t, -(cz + d[2] * t)) * R; }
  const y = eyeAt[1] + d[1] * t, col = Math.floor((x - x0) / M.bay), floor = Math.floor((y - M.base) / M.floor), c = house.cells.find((q) => q.col === col && q.floor === floor); return c && (c.lit || c.door) ? c : null;
}
const plate = bells({ box: $("#bells"), list, lang, words, open: (id) => { ears.play("switch", 0.5, 0.1, 0.7); go(id); } });

let byKeys = false; $("#ring").addEventListener("click", (e) => { if (root.classList.contains("plain") || e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); byKeys = e.detail === 0; go("bells"); });   // for the keyboard: straight to the plate, and on it

/** Into a room, or back to the street. The address names the room, so "back" and a sent link work. */
function go(id, push = true) {
  const c = id === "bells" ? entry : id ? house.cells.find((q) => q.id === id && q.lit) : null; if (push && (location.hash.slice(1) || "") !== (c ? c.id : "")) history.pushState({ mine: 1 }, "", c ? "#" + c.id : location.pathname + location.search);
  if (inner.state.lean) inner.lean(null); eye.target = c || null; $("#back").hidden = !c; document.title = c && !c.door ? words(list, c.id, lang).name + " · " + title : title; if (!c || c.door) return; if (eye.near && eye.near !== c && eye.p > 0) inner.ahead(c, shape); else inner.enter(c, shape); seen.add(c.id); try { localStorage.setItem("mk-windows-seen", JSON.stringify([...seen])); } catch { /* a private window remembers nothing */ } kind[c.i * 4 + 3] = 1;
}
/** Nearer to the picture or to the paper; one step back leads away from it again. */
function lean(what) { if (what === "words") ears.play("paper", 0.35, -0.1); if (what && !inner.state.lean) history.pushState({ mine: 1, lean: what }, "", location.hash); inner.lean(what); }
const title = document.title, here = () => decodeURIComponent(location.hash.slice(1)), back = () => { if (!eye.target) return; if (history.state && history.state.mine) history.back(); else if (inner.state.lean) inner.lean(null); else go(null); };
addEventListener("popstate", () => { if (eye.target && here() === eye.target.id) { if (!(history.state && history.state.lean)) inner.lean(null); } else go(here(), false); }); addEventListener("hashchange", () => { if (here() !== (eye.target ? eye.target.id : "")) go(here(), false); });
addEventListener("pageshow", (e) => { inner.state.gone = 0; if (e.persisted) go(here(), false); });
$("#back").onclick = back; $("#house").addEventListener("click", (e) => { const a = e.target.closest("a"); if (a && !root.classList.contains("plain") && !e.metaKey && !e.ctrlKey) { e.preventDefault(); go(a.dataset.id); } });
$("#house").addEventListener("focusin", (e) => { const c = house.cells.find((q) => q.id === e.target.dataset.id); if (c && !eye.target && e.target.matches(":focus-visible")) { over = c; eye.way = wayTo(plan_(), c); } });
const enterDoor = () => { const href = inner.ui.door.href; ears.play("door", 0.7, 0.4); inner.through(() => { location.href = href; }); }, closer = () => { if (!inner.now) return; if (inner.state.lean === "film") { if (inner.film.from && inner.film.from.loop === false) inner.pause(!inner.state.paused); else lean(null); return; } lean("film"); inner.whole(); };
inner.ui.door.addEventListener("click", (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || root.classList.contains("bare")) return; e.preventDefault(); if (!inner.state.gone) enterDoor(); }); inner.ui.film.addEventListener("click", closer);
for (const [t, v] of [["pointerenter", "door"], ["pointerleave", null], ["focus", "door"], ["blur", null]]) inner.ui.door.addEventListener(t, () => { inner.state.hover = v; });

const along = (metres) => { eye.way = clamp(eye.way + metres, 0, length()); };
addEventListener("wheel", (e) => { if (root.classList.contains("plain")) return; if (eye.target) { if (e.deltaY > 60 && !inner.state.lean && eye.p > 0.97) back(); } else along((e.deltaMode ? e.deltaY * 30 : e.deltaY) / (eye.way < 1 ? 620 : 1300)); }, { passive: true });
addEventListener("keydown", (e) => { if (e.key === "Escape") return back(); if (eye.target && e.target === document.body && (e.key === " " || e.key === "Enter")) { closer(); return e.preventDefault(); } const d = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (d) { const c = step(house, eye.target, d[0], d[1]); if (c) go(c.id); e.preventDefault(); } });
// ---- names, as light on the wall ------------------------------------------------------------------------------------
const said = [0, 1].map(() => ({ cell: null, on: 0, wide: 1, pen: document.createElement("canvas"), tex: null })); let over = null;
const font = lang === "ar" ? "Amiri House" : "Stix House"; Promise.all([document.fonts.load('64px "Stix House"', "light"), document.fonts.load('64px "Amiri House"', "نور")]).then(() => { said.forEach((s) => { s.cell = null; }); inner.fonts(); plate.fonts(); }).catch(() => {}); document.fonts.load(`700 64px "${font}"`, WHO[lang]).catch(() => {}).then(() => { signed = true; letter(); });
function write(s, c) { s.cell = c; const g = s.pen.getContext("2d"), t = words(list, c.id, lang).name; s.pen.width = 1024; s.pen.height = 128; g.font = "74px " + JSON.stringify(font) + ", serif"; const w = g.measureText(t).width, k = Math.min(1, 980 / w); g.fillStyle = "#000"; g.fillRect(0, 0, 1024, 128); g.setTransform(k, 0, 0, k, 512, 64); g.textAlign = "center"; g.textBaseline = "middle"; g.direction = lang === "ar" ? "rtl" : "ltr"; g.shadowColor = "#fff"; g.shadowBlur = 4; g.fillStyle = "#fff"; g.fillText(t, 0, 4); g.setTransform(1, 0, 0, 1, 0, 0); s.wide = w * k / 1024; if (glx) { s.tex ||= glx.texture(null); s.tex.put(s.pen); } }
/** Whose name is told now: the window under the pointer; on the phone both windows of the floor before him. */
function tell(dt) { const near = clamp(eye.at, 0, 1); let who = [null, null]; if (!eye.target && eye.p < 0.1) { if (shape === "tall") { if (near > 0.6) { const f = Math.round((view.t[1] - M.base) / M.floor - 0.45); who = house.cells.filter((c) => c.floor === f && c.lit); } } else who = [over && over.lit ? over : null]; }
  said.forEach((s, i) => { const c = who[i] || null, same = c && s.cell === c; if (c && !same && s.on < 0.03) write(s, c); s.on += ((same || (c && s.cell === c) ? 1 : 0) - s.on) * (fixed || calm.matches ? 1 : 1 - Math.exp(-dt * 6)); }); }
function told() { const o = {}, far = Math.hypot(eyeAt[0] - view.t[0], eyeAt[2] - view.t[2]), big = shape === "tall" ? 1 : clamp(far / 11, 1, 3.1); said.forEach((s, i) => { const c = s.cell, h = 0.25 * big * (c && c.under ? (shape === "tall" ? 0.86 : Math.min(1, 1.6 / big)) : c && c.rail && c.floor ? (shape === "tall" ? 0.8 : mix(0.8, 1, clamp(big - 1, 0, 1))) : 1), w = h * 8; o["name" + i] = s.tex || tex.dust; const limit = shape === "tall" ? Math.min(1, 1.42 / (w * s.wide)) : 1; o["at" + i] = c && s.tex ? [c.x + M.bay / 2, c.y + (!c.floor ? -0.6 : c.under ? 3.175 : c.rail ? (shape === "tall" ? 0.21 : 0.17) : mix(0.35, 0.16, clamp(big - 1, 0, 1))), w * limit, h * limit] : [0, 0, 0, 0]; o["tint" + i] = c ? [...(c.red ? COLORS.red : [1, 0.93, 0.8]), s.on * 1.5] : [0, 0, 0, 0]; }); return o; }

// ---- his name, in paint on the brick --------------------------------------------------------------------------------
const brush = document.createElement("canvas"); let sign = null, signed = false;
function letter() { if (!glx || !brick || !signed) return; const wide = brick.cols * M.bay - (brick.blank ? 1.7 : shape === "tall" ? 0.75 : 2.6), s = paint(brush, lang, wide, brick.blank ? 2.6 : 0.68, brick.blank ? 2048 : 1024); tex.sign ||= glx.texture(null); tex.sign.put(brush); sign = [x0 + (brick.from + brick.cols / 2) * M.bay, M.base + brick.floor * M.floor + (brick.blank ? 1.78 : 0.155) - s.down, s.w, s.h]; }
const owner = () => ({ sign_: tex.sign || tex.none, signAt: sign || [0, 0, 0, 0], blank_: brick && brick.blank ? [x0 + brick.from * M.bay, x0 + (brick.from + brick.cols) * M.bay] : [0, 0] });

let down = null; canvas.addEventListener("pointerdown", (e) => { inner.state.hover = null; down = { x: e.clientX, y: e.clientY, way: eye.way, far: 0, v: 0, last: e.clientY, t: performance.now() }; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") eye.turn = [e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1]; if (!down && eye.target) { const s = eye.p > 0.97 ? inner.spot(eye.turn[0] === undefined ? [0, 0] : [e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2]) : null; canvas.style.cursor = s ? "pointer" : ""; return; } if (!down) { over = e.pointerType === "mouse" && view && !eye.target ? touch(e.clientX, e.clientY) : null; canvas.style.cursor = over ? "pointer" : ""; return; }
  const dx = e.clientX - down.x, dy = e.clientY - down.y; down.far = Math.max(down.far, Math.hypot(dx, dy)); const now = performance.now(); down.v = mix(down.v, (e.clientY - down.last) / Math.max(8, now - down.t), 0.4); down.last = e.clientY; down.t = now; if (eye.target && e.pointerType !== "mouse") eye.turn = [clamp(-dx / 160, -1, 1), clamp(-dy / 260, -1, 1)]; if (!eye.target && down.far > 8) eye.way = clamp(down.way + (shape === "tall" ? dy : -dx) / innerHeight * (shape === "tall" ? 1.55 : 0.9), 0, length()); });
const up = (e) => {
  if (!down) return; const d = down; down = null; if (e.type !== "pointerup" || d.far > 8) { if (shape === "tall" && !eye.target) along(d.v * 0.32); else if (eye.target && e.pointerType !== "mouse") { eye.turn = [0, 0]; if (e.clientY - d.y > 110 && Math.abs(e.clientX - d.x) < 90 && e.type === "pointerup") back(); } return; }
  if (!eye.target) { const c = touch(e.clientX, e.clientY); if (c) go(c.id); return; } if (eye.p < 0.97) return; const s = inner.spot([e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2]);   // in a room: the picture, the paper, or the dark round it
  if (s === "door" && inner.state.lean !== "film") enterDoor(); else if (inner.state.lean) { if (s === "film" && inner.state.lean === "film") closer(); else back(); } else if (s === "film") closer(); else if (s === "words") lean("words");
}; canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);

// ---- drawing --------------------------------------------------------------------------------------------------------
function size() { const h = root.clientHeight, s = innerWidth / h < 0.8 ? "tall" : "wide"; dpr = Math.min(devicePixelRatio || 1, s === "tall" ? 2 : 1.75) * scale; W = Math.max(1, Math.round(innerWidth * dpr)); H = Math.max(1, Math.round(h * dpr)); if (s !== shape) { shape = s; hands.clear(); const id = eye.target && eye.target.id; house = plan(list, shape); links(); furnish(); eye.way = eye.at = 0; eye.p = 0; eye.near = null; if (glx) { dress(); settle(); } go(id, false); } }
let A = {}, tex = {}, born = 0; const took = {};            // how long the start took, in milliseconds
function dress() {
  const { gl, mesh, texture } = glx, b = bay(), i = [[stones, 3, 1], [lamp, 4, 1]]; A.wall = mesh([...b.parts(), ...i], b.index()); const with_ = house.cells.filter((c) => (c.col + 2 * c.floor) % 5 === 1 && !c.blank), bc = new Float32Array(with_.flatMap((c) => [...cells.subarray(c.i * 3, c.i * 3 + 3)])), k = balcony(); A.railLamp = new Float32Array(with_.length * 4); A.rails = with_; for (const c of with_) c.rail = true; A.rail = mesh([...k.parts(), [bc, 3, 1], [A.railLamp, 4, 1]], k.index());
  const lone = (m, at, light) => mesh([...m.parts(), [new Float32Array(at), 3, 1], [new Float32Array(light), 4, 1]], m.index()), foot = house.cells.filter((c) => c.floor === 0 && !c.door); A.feet = foot.length; A.plinth = lone(plinth(), foot.flatMap((c) => [c.x, c.y, c.col * 0.137]), foot.flatMap(() => [0, 0, 0, 0])); A.door = lone(entrance(), [entry.x, entry.y, 0.4], [...COLORS.bone, 0.75]);
  const at_ = (l) => l.flatMap((c) => [c.x, c.y0, c.seed || 0.3]), none = house.cells.filter((c) => c.blank); A.under = house.cells.filter((c) => c.under); A.blanks = none.length; if (none.length) A.blank = lone(blank(), at_(none), none.flatMap(() => [0, 0, 0, -1])); A.low = new Float32Array(A.under.length * 4); if (A.under.length) A.lower = mesh([...bay(false).parts(), [new Float32Array(at_(A.under)), 3, 1], [A.low, 4, 1]], bay(false).index());
  const l = (M.bay - M.ow) / 2, r = l + M.ow, lo = M.oz, hi = lo + M.oh; A.pane = mesh([[new Float32Array([l, lo, r, lo, l, hi, r, hi]), 2], [cells, 3, 1], [lamp, 4, 1], [kind, 4, 1], [home, 3, 1], [hung, 4, 1]], new Uint16Array([0, 1, 2, 2, 1, 3])); A.glow = mesh([[new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), 2], [cells, 3, 1], [lamp, 4, 1]], new Uint16Array([0, 1, 2, 2, 1, 3]));
  A.street = mesh([[new Float32Array([-70, -14, 70, -14, -70, 60, 70, 60]), 2]], new Uint16Array([0, 2, 1, 1, 2, 3])); const n = shape === "tall" ? 260 : 700; A.drops = n; A.rain = mesh([[new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), 2], [Float32Array.from({ length: n * 4 }, Math.random), 4, 1]], new Uint16Array([0, 1, 2, 2, 1, 3])); tex.lights = texture({ w: house.cols, h: house.floors, data: lightData }, { mips: false }); gl.clearColor(0.03, 0.035, 0.045, 1); letter();
}
function start() {
  glx = open(canvas); if (!glx) return plain(); const { program, texture } = glx; born = performance.now(); tex.sign = sign = null;
  const made = (k, ...a) => { const t = performance.now(), p = program(...a); took[k] = Math.round(performance.now() - t); return p; };
  try { A = { pWall: made("wall", WALL_VS, WALL_FS, ["pos", "nor", "mat", "cell", "lamp"]), pPane: made("pane", PANE_VS, PANE_FS, ["pos", "cell", "lamp", "kind", "home", "screen_"]), pGlow: made("glow", GLOW_VS, GLOW_FS, ["pos", "cell", "lamp"]), pStreet: made("street", STREET_VS, STREET_FS, ["pos"]), pRain: made("rain", RAIN_VS, RAIN_FS, ["pos", "drop"]) }; } catch (e) { console.error(e); glx = null; return plain(); }
  const t = performance.now(); tex.dust = texture(dust(), { repeat: true }); took.dust = Math.round(performance.now() - t); tex.films = texture(null, { srgb: true }); tex.none = texture({ w: 1, h: 1, data: new Uint8Array([128, 128, 255, 255]) }, { mips: false }); real = 0; masonry(glx); passes = null; people(glx); const i = new Image(); i.onload = () => { if (glx) tex.films.put(i); pictures = true; }; i.onerror = () => { pictures = true; }; i.src = "pictures.webp"; dress(); inner.dress(glx); plate.dress(glx); requestAnimationFrame(frame);
}

let real = 0, lastPush = 0, near_ = false, to_ = null; const s0 = (way) => (shape === "tall" ? Math.max(0, way - 1) * 7 : Math.floor(Math.max(0, way - 1) / ((house.cols * M.bay - 9) / 20)) * M.floor);
/** The photographed brick comes after the first picture; until then the wall is counted. */
async function masonry(mine) { const names = { brickO: "brick-of.webp", brickC: "brick-c.webp", brickN: "brick-n.jpg", stoneC: "stone-c.webp", stoneN: "stone-n.jpg" }; try { const got = await Promise.all(Object.values(names).map(async (n) => { const i = new Image(); i.src = "stone/" + n; await i.decode(); return i; })); if (glx !== mine) return; Object.keys(names).forEach((k, i) => { tex[k] = mine.texture(got[i], { repeat: true }); }); real = 1; } catch (e) { console.warn("stone: " + e.message); real = 0; } finally { stoned = true; } }
/** The real rooms behind the panes: small pictures of all rooms, seen from the street. They come after the first picture and fade in. */
async function people(mine) {
  await inner.index; const p = inner.passes; if (!p) return; try { const got = await Promise.all(["pass.webp", "pass-depth.webp", "pass-screen.webp"].map(async (n) => { const i = new Image(); i.src = "rooms/" + n; await i.decode(); return i; })); if (glx !== mine) return; tex.roomC = mine.texture(got[0]); tex.roomD = mine.texture(got[1], { mips: false }); tex.roomS = mine.texture(got[2], { mips: false }); passes = p; settle(); } catch (e) { console.warn("rooms behind the panes: " + e.message); }
}
function settle() { if (!passes) return; for (const c of house.cells) { const name = c.lit && inner.lives(c.id, shape), r = name && passes.of[name]; if (!r) continue; home.set([r[0], 0, 1], c.i * 3); hung.set(r.slice(1, 5), c.i * 4); c.shine = r[5] || 1; if (!c.red && kind[c.i * 4 + 1]) kind[c.i * 4 + 1] = 0.10 + 0.4 * kind[c.i * 4 + 1]; } passes.fresh = true; }
/** He comes to a window: its small photograph takes the light of the room, the curtain goes aside, the living film runs in it. So the sharp room can come without a jump. */
let close = null; function comeClose(c, k) { if (close && close !== c) { kind[close.i * 4 + 2] = 1; if (home[close.i * 3 + 2]) home[close.i * 3 + 2] = 1; if (passes) passes.fresh = true; } close = c; if (!c || !c.shine || !home[c.i * 3 + 2]) return; kind[c.i * 4 + 2] = Math.exp(Math.log(0.79 / (c.shine * Math.max(0.2, lamp[c.i * 4 + 3]))) * k); if (home[c.i * 3 + 2] !== 1 + k) { home[c.i * 3 + 2] = 1 + k; passes.fresh = true; } }
let runs = 0;
let passes = null, stoned = false, pictures = false, frames = 0, last = 0, clock = 0, slow = 0, count = 0, nextLight = 5, nextCurtain = 4, fixed = null; const hands = new Set();
function life(dt) {                               // lamps fade, never jump; now and then somebody goes to bed or comes home
  if (!calm.matches && clock > nextLight) { nextLight = clock + 3 + Math.random() * 6; const c = house.cells[Math.floor(Math.random() * N)]; if (c.lit && !c.red && c !== eye.target) { c.off = clock + 5 + Math.random() * 9; } }
  if (!calm.matches && !fixed && clock > nextCurtain) { nextCurtain = clock + 4 + Math.random() * 6; const l = house.cells.filter((c) => c.lit && c !== eye.near && kind[c.i * 4 + 1] > 0.02), c = l[Math.floor(Math.random() * l.length)]; if (c) { c.cloth ??= kind[c.i * 4 + 1]; c.pull = clamp(c.cloth * (0.35 + 1.5 * Math.random()), 0.05, 0.44); hands.add(c); } }   // somebody draws a curtain
  for (const c of hands) { const k = c.i * 4 + 1; kind[k] += (c.pull - kind[k]) * (1 - Math.exp(-dt * 2.4)); if (Math.abs(c.pull - kind[k]) < 0.002) hands.delete(c); }
  for (let i = 0; i < N; i++) { const c = house.cells[i], b = i * 4, w = c === eye.target ? 1.15 : c.off > clock ? 0.03 : wants[i] * (1 + 0.18 * kind[b + 3]) * (1 + 0.02 * Math.sin(beat() * 9 + i * 7)) * (c.id === "mk-voice" && c !== eye.target && !fixed && !calm.matches ? 0.35 + 1.25 * speech(clock) : 1), born = clamp((clock - 0.25 - ((i * 0.618) % 1) * 2.2) * 2.5, 0, 1); lamp[b + 3] += (w * (fixed || calm.matches ? 1 : born) - lamp[b + 3]) * (fixed ? 1 : 1 - Math.exp(-dt * (c.id === "mk-voice" ? 16 : 7))); const g = kind[b] >= 0 ? 0.75 : 1; for (let k = 0; k < 3; k++) lightData[b + k] = clamp(lamp[b + k] * lamp[b + 3] * g * 190, 0, 255); }
}
/** What the drawing takes for the time. In quiet mode it stands: no drop runs, no curtain sways, no grain dances. */
const beat = () => (calm.matches && !fixed ? 12 : clock);
let dt = 0.016; const drawn = () => { frames++; if (!took.first && frames > 2 && (sign || !brick || performance.now() - born > 3000)) { root.classList.add("alive"); took.first = Math.round(performance.now()); setTimeout(() => { if (glx) root.classList.add("deep"); }, 900); } requestAnimationFrame(frame); };
function frame(now) {
  if (!glx) return; dt = Math.min(0.1, (now - last) / 1000 || 0.016); last = now; clock = fixed ? fixed.time : clock + dt; const w = W, h = H; size(); if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
  if (!fixed && !calm.matches && clock > 3 && document.visibilityState === "visible") { slow = mix(slow, dt, 0.08); if (++count > 50) { count = 0; if (slow > 0.0215 && scale > 0.55) scale *= 0.85; } }   // fewer pixels before fewer frames
  const soft = fixed || calm.matches ? 1 : 1 - Math.exp(-dt * 4.2); eye.at += (eye.way - eye.at) * soft; for (const i of [0, 1]) eye.turnAt[i] += ((calm.matches && !fixed ? 0 : eye.turn[i]) - eye.turnAt[i]) * (fixed ? 1 : 1 - Math.exp(-dt * 3));
  // in: to the glass, wait there for the room, then through it. From room to room: back to the glass, along the wall, in again.
  if (eye.target && eye.p <= 0.5 && eye.near !== eye.target) { if (!eye.near || eye.p === 0) eye.win = spot(eye.target, W / H); eye.near = eye.target; if (eye.near.door) inner.leave(); else inner.enter(eye.near, shape); } if (eye.near) { const k = fixed || calm.matches ? 1 : 1 - Math.exp(-dt * 5); to_ = spot(eye.near, W / H); for (let i = 0; i < 4; i++) eye.win[i] += (to_[i] - eye.win[i]) * k; near_ = Math.hypot(to_[0] - eye.win[0], to_[1] - eye.win[1]) < 0.12; if (eye.target) eye.way = eye.at = wayTo(plan_(), eye.near); }
  const there = eye.near && near_, want = fixed && fixed.p != null ? fixed.p : goal({ wanted: eye.target, here: eye.near, ready: there && (eye.near.door || inner.ready(eye.near.id)) }), pace = dt / (want > eye.p ? 2.7 : 2.0); eye.p = fixed || calm.matches ? want : want > eye.p ? Math.min(want, eye.p + pace) : Math.max(want, eye.p - pace); if (!eye.p && !eye.target && eye.near) { eye.near = null; inner.leave(); } inner.upload();
  const { fly, push } = inward(eye.p), over_ = calm.matches ? push : ease(clamp((push - 0.3) / 0.45, 0, 1)), atDoor = !!(eye.near && eye.near.door), full = over_ >= 1 && eye.near && (atDoor || inner.ready(eye.near.id)); plate.show(atDoor && push > 0.5 && !!eye.target, byKeys); if (atDoor && fixed) plate.hover(fixed.over);
  if (push > 0.42 && lastPush <= 0.42 && eye.target) ears.play("switch", 0.4, 0.2); lastPush = push; ears.hear({ inside: push, room: inner.beam ? "reel" : inner.now && ["app", "tool"].includes(inner.now.kind) ? "hum" : "clock", quiet: inner.state.sound && inner.state.lean === "film" ? inner.state.dark : 0, height: clamp(s0(eye.at) / 30, 0, 1) }, clock);
  life(dt); let s = stand(eye.at); const sway = calm.matches || fixed ? 0 : 1, far = 1 - clamp(eye.at, 0, 1); s.e[0] += eye.turnAt[0] * mix(0.5, 1.6, far) + Math.sin(clock * 0.23) * 0.06 * sway; s.e[1] += -eye.turnAt[1] * mix(0.25, 0.8, far) + Math.sin(clock * 0.31 + 1) * 0.04 * sway; s.e[1] = Math.max(0.6, s.e[1]);
  if (eye.near && fly > 0) { const b = before(plan_(), eye.win, push); b.e[0] += Math.sin(clock * 0.4) * 0.03 * sway * (1 - push); s = between(s, b, fly); }
  view = s; eyeAt = s.e; tell(dt); const m = mul(persp(s.fov, W / H, 0.08, 220), lookAt(s.e, s.t)), { gl } = glx, all = { view: m, eye: s.e, time: beat() % 600, bend, rain: 1, ev: 1.9, dust: tex.dust }, grow = (a, b) => ease(clamp((push - a) / (b - a), 0, 1)), blur = atDoor || calm.matches ? 0 : grow(0, 0.1) * (1 - grow(0.26, 0.52)), night_ = { ev: 1.9 * (1 - 0.94 * grow(0.05, 0.4)) };   // the eye goes to the glass first (the drops are sharp), then into the room; and the wall outside falls into the dark
  all.soft = [blur * 2.7, blur * 4];
  { const f = inner.film, c = eye.near && !eye.near.door ? eye.near : null; comeClose(c, c ? ease(clamp((fly - 0.35) / 0.6, 0, 1)) : 0); const on_ = c && inner.now && inner.now.id === c.id && f.w > 16 ? 1 : 0; runs = !on_ ? 0 : fixed || calm.matches ? 1 : Math.min(1, runs + dt * 2.5); all.reel = [f.w / f.h, runs, f.w, 1.5 / 1.9 / (c ? Math.max(0.2, lamp[c.i * 4 + 3]) : 1)]; all.movie = f.tex || tex.none; }
  A.wall.update(4, lamp); A.pane.update(2, lamp); A.pane.update(3, kind); if (passes) { let still_ = true; for (let i = 0; i < N; i++) if (home[i * 3 + 2] && home[i * 3 + 1] < 1) { home[i * 3 + 1] = fixed || calm.matches ? 1 : Math.min(1, home[i * 3 + 1] + dt * 1.5); still_ = false; } if (!still_ || passes.fresh) { A.pane.update(4, home); A.pane.update(5, hung); passes.fresh = false; } } A.glow.update(2, lamp); A.rails.forEach((c, i) => A.railLamp.set(lamp.subarray(c.i * 4, c.i * 4 + 4), i * 4)); A.rail.update(4, A.railLamp); if (A.under.length) { A.under.forEach((c, i) => A.low.set(lamp.subarray(c.i * 4, c.i * 4 + 4), i * 4)); A.lower.update(4, A.low); } gl.bindTexture(gl.TEXTURE_2D, tex.lights.tex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, house.cols, house.floors, gl.RGBA, gl.UNSIGNED_BYTE, lightData);
  gl.viewport(0, 0, W, H); if (full) { gl.clear(gl.COLOR_BUFFER_BIT); room(m, s, push, 1); drawn(); return; } gl.depthMask(true); gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  const on = (k) => !window.houseOnly || window.houseOnly.includes(k);   // the tests draw one layer at a time
  if (on("wall")) { const m_ = { real, brickC: tex.brickC || tex.none, brickN: tex.brickN || tex.none, brickO: tex.brickO || tex.none, stoneC: tex.stoneC || tex.none, stoneN: tex.stoneN || tex.none }; A.pWall.set({ ...all, ...night_, ...m_, ...told(), ...owner() }); A.wall.draw(N); if (A.blanks) A.blank.draw(A.blanks); if (A.under.length) A.lower.draw(A.under.length); A.plinth.draw(A.feet); A.door.draw(1); } if (on("rail")) { A.pWall.set({ ...all, ...night_ }); A.rail.draw(A.rails.length); } gl.disable(gl.CULL_FACE);
  if (on("pane")) { A.pPane.set({ ...all, roomC: tex.roomC || tex.none, roomD: tex.roomD || tex.none, roomS: tex.roomS || tex.none, pages: [passes ? passes.cols : 1, passes ? passes.rows : 1, 0, 0], films: tex.films, sheet: [pics.cols, pics.rows, 0, 0] }); A.pane.draw(N); } if (on("street")) { A.pStreet.set({ ...all, ...night_, grid: [house.cols, house.floors, x0, 0], lights: tex.lights }); A.street.draw(); }
  if (eye.near && push > (atDoor ? 0.02 : 0.10)) { room(m, s, push, over_, atDoor ? grow(0.02, 0.32) : grow(0.10, 0.24), blur); gl.disable(gl.CULL_FACE); }
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false); if (push > 0.5) { drawn(); return; } if (on("glow")) { A.pGlow.set({ ...all, px: [1 / (Math.tan(s.fov / 2) * W / H), 1 / Math.tan(s.fov / 2)] }); A.glow.draw(N); } if (!calm.matches && on("rain")) { A.pRain.set({ ...all, rain: 1 - grow(0.05, 0.4) }); A.rain.draw(A.drops); }
  drawn();
}
/** The room itself, seen through its window or from inside. */
function room(m, s, push, over_, shown = 1, blur = 0) {
  if (eye.near.door) { if (push > 0.02) { plate.light(eye.turnAt[0] * 1.2 + 0.25, 0.55 - eye.turnAt[1] * 0.7); plate.paint({ W, H, dust: tex.dust, time: beat(), shown: over_, dpr: W / innerWidth }); } return; }
  const c = eye.near, l = c.x + (M.bay - M.ow) / 2, lo = c.y + M.oz, z = -M.deep + 0.03, a = project(m, bent(l, lo, z)), b = project(m, bent(l + M.ow, lo + M.oh, z)), inFront = a[3] > 0.02, hole = inFront ? [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.max(0.01, (b[0] - a[0]) / 2), Math.max(0.01, (b[1] - a[1]) / 2)] : [0, 0, 60, 60], f = flat({ bend }, s.e), h = Math.tan(s.fov / 2), still = !!fixed || calm.matches, live = still ? 0 : 1;
  inner.paint({ W, H, dt, time: beat(), still, view: m, bend, dust: tex.dust, pane: [l + M.ow / 2, c.y, 0, 0], hole, seed: cells[c.i * 3 + 2], push, blur, over: over_, shown, wet: 1 - ease(clamp((push - 0.35) / 0.5, 0, 1)), ev: 1.5, outer: [h * W / H, h], front: [f[0] - c.x - M.bay / 2, f[1] - lo - M.oh / 2, -(f[2] + M.deep)],
    head: [eye.turnAt[0] * 0.13, -eye.turnAt[1] * 0.07, 0], sway: [Math.sin(clock * 0.31) * 0.022 * live, Math.sin(clock * 0.43 + 2) * 0.012 * live] });
}
canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); glx = null; inner.lost(); plate.lost(); took.lost = (took.lost || 0) + 1; setTimeout(() => { if (!glx) plain(); }, 2500); });   // the card does not come back: the list with all links
canvas.addEventListener("webglcontextrestored", () => { root.classList.remove("plain"); links(); start(); });
// For the camera of the still pictures and the tests: hold the clock and stand somewhere.
window.darkHouse = { get plan() { return house; }, hold(o) { fixed = o ? { time: 12, ...o } : null; if (o && o.way != null) eye.way = o.way; if (o && o.turn) eye.turn = o.turn; if (o && o.over) over = house.cells.find((c) => c.id === o.over) || null; }, go, inner, lean, ears, plate, get state() { return { way: eye.at, to: eye.way, p: eye.p, ready: !!(eye.target && (eye.target.door || inner.ready(eye.target.id))), failed: inner.failed(), film: inner.film.from ? inner.film.from.videoWidth : inner.film.still ? "still" : null, id: eye.target && eye.target.id, scale, slow, shape, length: length(), size: [W, H], frames, pictures: pictures && stoned && signed, took }; }, link: (id) => { const c = house.cells.find((q) => q.id === id), s = view; return project(mul(persp(s.fov, W / H, 0.08, 220), lookAt(s.e, s.t)), bent(c.x + M.bay / 2, c.y + M.oz + M.oh / 2, 0)); } };
size(); go(here(), false); start();
