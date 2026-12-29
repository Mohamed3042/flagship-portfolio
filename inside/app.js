// The belt, the beam and the hand. Everything moves by time, never by counting pictures.
import { cover, light, plateMatrix } from "./light.js";
import { Thing, Deck } from "./film.js";
import { Rack, Live } from "./rack.js";
import { Sound } from "./sound.js";

const $ = (q, a = document) => a.querySelector(q), doc = document.documentElement, AR = doc.lang === "ar", lang = AR ? "ar" : "en", say = (o) => (o ? o[lang] || o.en || "" : ""), tie = (s) => s.replace(/([a-z])-([a-z])/gi, "$1-\u2060$2");      // tie: no new line after a hyphen
const calm = matchMedia("(prefers-reduced-motion: reduce)"), touchy = () => matchMedia("(pointer: coarse)").matches, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k, ease = (x) => ((x = clamp(x, 0, 1)), x * x * (3 - 2 * x));
const get = (u) => fetch(u, { cache: "no-cache" }).then((r) => { if (!r.ok) throw Error(u); return r.json(); });
const W = window.words, T0 = performance.now(), url = (u) => (u || "").replace(/^https:\/\/mohamed3042\.github\.io\/flagship-portfolio\//, "../");       // the site finds its own files wherever it stands

// ---------------------------------------------------------------- the works: the list decides who is there and in what order
const own = await get("objects.json"), list = await get("../works/works.json").catch(() => null);
const works = { ...own.extra, ...list?.works }, line_ = [...(list?.order || [])]; for (const [id, w] of Object.entries(own.extra || {})) if (!line_.includes(id) && !list?.works?.[id]) line_.splice(line_.indexOf(w.after) + 1 || line_.length, 0, id);      // three works the list does not know yet; as soon as it does, only the list counts
const order = line_.filter((id) => works[id] && works[id].show !== false);
if (list) {      // the same works as plain text (readers, no WebGL): one that is taken out goes from there too, a new one comes in, in the same order
  const ul = $("#plain ul"), have = new Map([...ul.children].map((li) => [li.dataset.id, li]));
  ul.replaceChildren(...order.map((id) => { if (have.has(id)) return have.get(id); const w = works[id], li = document.createElement("li"), a = document.createElement("a"), p = document.createElement("p"), h = document.createElement("h2"); a.href = url(w.link || w.film || w.scroll || "#" + id); a.textContent = say(w.name) || id; p.textContent = say(w.line); h.append(a); li.append(h, p); return li; }));
}
const films = order.filter((id) => works[id].kind === "film" && !own.things[id]);
const stops = []; for (const id of order) { if (films.includes(id)) { if (!stops.some((s) => s.rack)) stops.push({ id: "films", rack: true, films }); } else { const t = own.things[id]; stops.push({ id, work: works[id], base: "m/" + (t?.use || t?.file || "case"), case: !t }); } }
const at = (id) => { const i = stops.findIndex((s) => s.id === id); return i >= 0 ? i : films.includes(id) ? stops.findIndex((s) => s.rack) : -1; };

// ---------------------------------------------------------------- the light
const canvas = $("#dark"); let L = null; try { L = light(canvas); } catch (e) { console.error(e); }
if (!L) { doc.classList.add("plain"); await new Promise(() => {}); }          // no WebGL: the plain page stays, with every work and link
doc.classList.add("live");
const live = new Live(L), view = new Live(L), R = stops.findIndex((s) => s.rack), deck = new Deck(L); let rack = null; for (const s of stops) if (!s.rack) s.thing = new Thing(L, s.base);

// the name of a work, as raised letters: white on black, the light makes metal of it
await Promise.race([Promise.all([document.fonts.load("600 40px Stamp", "MK"), AR && document.fonts.load("600 40px Stamp", "م")]), new Promise((r) => setTimeout(r, 1800))]).catch(() => {});
function stamp(text, wide = 1536, high = 134) {
  const c = document.createElement("canvas"); c.width = wide; c.height = high; const x = c.getContext("2d"), word = AR && /[؀-ۿ]/.test(text) ? text : text.toUpperCase(); x.fillStyle = "#000"; x.fillRect(0, 0, wide, high); x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "alphabetic"; x.direction = AR ? "rtl" : "ltr";
  let size = Math.round(high * (AR && word === text ? 0.72 : 0.83)); const ar = /[؀-ۿ]/.test(word), full = wide * 0.957; let gap = 0.09; const set = () => { x.font = `600 ${size}px Stamp, sans-serif`; if ("letterSpacing" in x) x.letterSpacing = ar ? "0px" : size * gap + "px"; return x.measureText(word).width; }; let long = set(); while (long > full && gap > 0.015 && !ar) { gap -= 0.015; long = set(); } while (long * 0.8 > full && size > 26) { size -= 3; long = set(); } const thin = Math.min(1, full / long); x.setTransform(thin, 0, 0, 1, (wide / 2) * (1 - thin), 0);      // a long name: first closer, then narrower, only then smaller
  x.fillText(word, wide / 2, high / 2 + size * (ar ? 0.24 : 0.35)); const t = L.texture(c, 0, 0, true); L.gl.bindTexture(L.gl.TEXTURE_2D, t); const an = L.gl.getExtension("EXT_texture_filter_anisotropic"); if (an) L.gl.texParameterf(L.gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4); return t;
}

if (R >= 0) rack = new Rack({ L, films, works, cells: own.films, url, stamp, say, live, told: (id) => { if (stops[here]?.rack) tell(stops[here], id); } });

// ---------------------------------------------------------------- sizes: phone and PC are two rooms
const V = { w: 0, h: 0 }; let quality = 1;
function measure() {
  V.w = doc.clientWidth; V.h = doc.clientHeight; V.tall = V.h > V.w * 1.05; V.low = !V.tall && V.h < 430;
  if (V.tall) { V.size = Math.min(V.w * 1.24, V.h * 0.70); V.cx = V.w / 2; V.cy = V.size * 0.5 + Math.max(0, (V.h * 0.62 - V.size) * 0.5) - V.size * 0.03; V.step = V.size * 0.93; V.r0 = V.w * 0.215; }
  else { V.size = Math.min(V.h * (V.low ? 0.96 : 1.0), V.w * 0.92); V.cx = V.w / 2; V.cy = V.h * (V.low ? 0.435 : 0.450); V.step = V.size * 0.80; V.r0 = V.size * 0.163; }
  rack?.size(V); if (opened) seat(); const want = Math.min(devicePixelRatio || 1, 2) * quality, most = Math.sqrt((V.tall ? 1.5e6 : 2.7e6) / (V.w * V.h)); L.size(V.w, V.h, Math.min(want, most)); wake();
}

// ---------------------------------------------------------------- the belt
let pos = 0, goal = 0, speed = 0, here = -1, arrived = 0, opened = null, awake = true;
const way = () => (V.tall ? [V.h - V.cy + V.size * 0.5, Math.max(V.cy + V.size * 0.45, V.h)] : [V.w * 1.03, V.w * 1.03]);      // the rack is long: this far from the thing before it and to the thing behind it
const along = (i) => { if (R < 0 || i < R) return i * V.step; const [a, b] = way(); return (R - 1) * V.step + a + (i > R ? b + (i - R - 1) * V.step : 0); }, spot = (x) => { const a = Math.floor(x); return mix(along(a), along(a + 1), x - a); };
const place = (i) => { const d = along(i) - spot(pos); return V.tall ? { x: V.cx, y: V.cy - d } : { x: V.cx - d, y: V.cy }; };   // phone: from above; PC: left to right
function go(i, how = "push") {
  i = clamp(Math.round(i), 0, stops.length - 1); doc.classList.toggle("racks", !!stops[i].rack); if (i !== goal) { goal = i; B.auto = 0; if (R >= 0 && i !== R) rack.end(i - R); if (calm.matches) { pos = goal; speed = 0; } } address(how); near(); wake();
}
function near() { const a = stops[goal]; if (R >= 0 && Math.abs(goal - R) < 2) rack.can.sharp().then(wake, () => {}); a.thing?.still().then(wake, () => {}).then(() => { a.thing.sharp().then(wake); for (const d of [1, -1, 2]) stops[goal + d]?.thing?.still().then(wake, () => {}); }); for (const [i, s] of stops.entries()) if (s.thing?.tex && Math.abs(i - goal) > 3 && Math.abs(i - pos) > 3) s.thing.drop(); }
function arrive() {
  here = goal; arrived = performance.now(); sound.land(); const s = stops[here]; mark(); tell(s); doc.classList.toggle("rack", !!s.rack); doc.classList.toggle("racks", !!s.rack); if (s.rack && !calm.matches) deck.open(rack.can).then((ok) => ok && stops[here]?.rack && deck.play(0)).catch(() => {});
  if (s.thing) { const t = s.thing; if (!calm.matches) t.still().then(() => here === goal && stops[here].thing === t && deck.open(t)).then((ok) => { if (ok && stops[here]?.thing === t) { deck.play(0); wake(); return t.whole().then(() => stops[here]?.thing === t && stops[here + 1]?.thing?.whole()); } }).catch(() => {}); }
}
function leave() { here = -1; deck.close(); stops.forEach((s, i) => i !== goal && s.thing?.halt()); B.run = 0; quiet(); rack?.leave(); live.stop(); box.classList.remove("on"); }

// ---------------------------------------------------------------- the beam
const B = { x: 0, y: 0, tx: 0, ty: 0, lx: 0, ly: 0, r: 0, r0: 1, on: 0, reach: 1, hand: false, moved: 0, still: 0, run: 0, auto: 0 };
const RUN = () => (stops[here]?.thing?.meta?.sizes ? (stops[here].thing.meta.sizes.length / stops[here].thing.meta.fps) * 1000 : 6000);
function point(x, y, finger) {            // the thumb holds the lamp: the light lands above it, never under it
  if (finger && V.tall) { const lift = mix(210, 190, clamp((y - V.h * 0.4) / (V.h * 0.6), 0, 1)); B.tx = mix(V.cx, x, 1.12); B.ty = clamp(y - lift, V.h * 0.08, V.cy + V.size * 0.42); B.lx = x; B.ly = y; }
  else if (finger) { B.tx = x; B.ty = Math.max(y - 90, V.h * 0.1); B.lx = x; B.ly = y; }
  else { B.tx = x; B.ty = y; B.lx = mix(V.cx, x, 0.4) + V.w * 0.16; B.ly = V.h * 1.12; }
  B.finger = finger; wake();
}
const onto = () => { const p = place(goal), k = V.size * 0.36; return Math.abs(B.tx - p.x) < k && Math.abs(B.ty - p.y) < k * 1.25; };
function beam(now, dt) {
  const ready = here >= 0 && !opened, s = stops[here]; let want = 0, rad = V.r0;
  if (ready && B.hand) {
    want = 1; if (B.moved > now - 260) { if (B.run && Math.hypot(B.tx - B.hx, B.ty - B.hy) > (B.finger ? 34 : 60)) stop(); if (!B.run) B.still = now; }
    if (!B.run && s.thing && now - B.still > 620 && onto()) start(now);
  } else if (ready && s.thing && !calm.matches) {        // nobody touches it: the scanner goes over it by itself, stops and lets the machine run once
    B.auto ||= now + 350; const a = now - B.auto, p = place(here), k = V.size * 0.27, scan = 2300;
    if (a > 0) { want = 1; const c = a % (scan + RUN() + 5200); if (c < scan) { const u = ease(c / scan); if (B.run) stop(); B.tx = p.x - k * Math.cos(u * Math.PI * 1.5) * (1 - u * 0.2); B.ty = p.y - k * 0.75 * Math.sin(u * Math.PI * 1.5 + 0.35) * (1 - u); } else if (c < scan + RUN() + 900) { B.tx = p.x; B.ty = p.y - V.size * 0.03; if (!B.run && c < scan + 900) start(now); } else { if (B.run) stop(); const u = (c - scan - RUN() - 900) / 4300; B.tx = p.x + k * 0.8 * Math.sin(u * 6.28); B.ty = p.y + k * 0.7 * Math.sin(u * 12.57); } }
    B.finger = false; B.lx = V.tall ? V.cx + V.w * 0.18 : V.cx + V.w * 0.16; B.ly = V.h * 1.10;
  } else if (ready && s.rack && !calm.matches) { B.auto ||= now + 350; const a = now - B.auto; if (a > 0) { want = 1; const p = rack.walk(Math.floor(a / 3600)); B.tx = p.x + rack.t * 0.04 * Math.sin(now / 900); B.ty = p.y + rack.t * 0.03 * Math.cos(now / 700); } B.finger = false; B.lx = V.cx + V.w * 0.16; B.ly = V.h * 1.10;
  } else if (ready && s.thing) { want = 1; const p = place(here); B.tx = p.x; B.ty = p.y; B.lx = p.x; B.ly = V.h * 1.1; }
  if (s?.rack) rad = rack.t * 0.40; if (opened && s?.thing) { want = 1; rad = V.size; const p = place(here); B.tx = p.x; B.ty = p.y; }
  if (B.run) { const a = now - B.run; if (a > B.long + 300 && !B.hand) stop(); else if (a > B.long + 1400) { stop(); B.still = now + 2600; } else rad = mix(V.r0, V.size * 0.80, ease(a / 900)); }
  const f = 1 - Math.exp(-dt * (B.hand ? 17 : 6)), g = 1 - Math.exp(-dt * (want ? 5 : 8)); B.x += (B.tx - B.x) * f; B.y += (B.ty - B.y) * f; B.on += (want - B.on) * g; B.r += (rad - B.r) * (1 - Math.exp(-dt * (B.run ? 5 : 6.5))); B.r0 = s?.rack ? rack.t * 0.40 : V.r0;
  if (!want && B.on < 0.004) B.on = 0;
}
let known = false;                                                               // the hand has found out how it works: no more hint
function start(now) { if (B.hand) { known = true; hint.classList.remove("on"); } B.run = now; B.hx = B.tx; B.hy = B.ty; B.long = RUN() + (deck.thing ? deck.wind(now) : 0); talk(); }
function stop() { B.run = 0; B.still = performance.now(); quiet(); }

// ---------------------------------------------------------------- the few words
const box = $("#say"), line = $("#line"), facts = $("#facts"), door = $("#open"), hint = $("#hint");
function tell(s, film) { const w = s.work; line.textContent = tie(film ? say(works[film].line) : s.rack ? say(W.films).replace("#", s.films.length) : say(w.line)); facts.replaceChildren(...(s.rack ? [] : w.proof || []).slice(0, 3).map((p) => Object.assign(document.createElement("li"), { textContent: say(p) }))); box.classList.add("on"); door.textContent = say(s.rack ? W.see : W.open); door.href = "#" + (s.rack ? "films/all" : s.id + "/open"); document.title = (s.rack ? say(W.filmsName) : say(w.name)) + " · Mohamed Mahmoud"; }
function talk() { box.classList.add("run"); } function quiet() { box.classList.remove("run"); }

const sound = new Sound(), bell = $("#sound"); bell.addEventListener("click", () => { const on = !sound.on; bell.textContent = say(on ? W.soundOff : W.sound); bell.setAttribute("aria-pressed", on); on ? sound.start().catch(() => {}) : sound.stop(); }); let hx = 0, hy = 0, hv = 0;
const hear = (dt) => { hv += (Math.hypot(B.x - hx, B.y - hy) / Math.max(dt, 0.004) / 900 - hv) * 0.15; hx = B.x; hy = B.y; sound.tick(opened ? B.on * 0.3 : B.on, hv, Math.abs(speed) * 0.45, B.run > 0 && !opened); };

// ---------------------------------------------------------------- the row of pins: every work, and where you are
const pins = $("#pins"), tag = $("#tag"); stops.forEach((s, i) => { const b = document.createElement("a"); b.href = "#" + s.id; b.className = s.rack ? "rack" : ""; b.setAttribute("aria-label", s.rack ? say(W.filmsName) : say(s.work.name)); b.dataset.i = i; pins.append(b); });
const mark = () => { for (const [i, b] of [...pins.children].entries()) if (i === goal) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); };
const pinAt = (x) => { const r = pins.getBoundingClientRect(); return clamp(Math.floor(((x - r.left) / r.width) * stops.length), 0, stops.length - 1); };
let ride = null; const label = (i, x) => { tag.textContent = i == null ? "" : pins.children[i].getAttribute("aria-label"); if (i != null) tag.style.left = clamp(x, 70, V.w - 70) + "px"; tag.classList.toggle("on", i != null); };
pins.addEventListener("pointerdown", (e) => { ride = e.pointerId; pins.setPointerCapture(e.pointerId); label(pinAt(e.clientX), e.clientX); go(pinAt(e.clientX), "none"); e.preventDefault(); });
pins.addEventListener("pointermove", (e) => { const i = pinAt(e.clientX); label(i, e.clientX); if (ride === e.pointerId) go(i, "none"); });
for (const k of ["pointerup", "pointercancel"]) pins.addEventListener(k, () => { ride = null; label(null); address("push"); }); pins.addEventListener("pointerleave", () => ride ?? label(null));
pins.addEventListener("click", (e) => { e.preventDefault(); if (!e.detail && e.target.dataset.i) go(+e.target.dataset.i); });

// ---------------------------------------------------------------- the hand
let down = null; const trail = [];
canvas.addEventListener("pointerdown", (e) => { if (opened) return; hint.classList.remove("on"); const finger = e.pointerType !== "mouse"; down = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), far: 0, finger }; trail.length = 0; trail.push([performance.now(), e.clientX, e.clientY]); point(e.clientX, e.clientY, finger); if (finger && !B.hand) { B.x = B.tx; B.y = B.ty; } B.hand = true; B.moved = B.still = performance.now(); if (B.run && finger) stop(); });
addEventListener("pointermove", (e) => {
  if (opened || (down && e.pointerId !== down.id)) return; const mouse = e.pointerType === "mouse"; if (!mouse && !down) return; if (mouse && e.target !== canvas && !down) { return; } const now = performance.now();
  if (Math.hypot(e.clientX - (B.px ?? 0), e.clientY - (B.py ?? 0)) > (mouse ? 2 : 3)) { B.moved = now; B.px = e.clientX; B.py = e.clientY; } if (mouse && !B.hand) { B.still = now; if (B.run) stop(); } B.hand = true; point(e.clientX, e.clientY, !mouse);
  if (down) { down.far = Math.max(down.far, Math.hypot(e.clientX - down.x, e.clientY - down.y)); trail.push([now, e.clientX, e.clientY]); while (trail.length > 2 && now - trail[0][0] > 90) trail.shift(); }
}, { passive: true });
const up = (e) => {
  if (!down || e.pointerId !== down.id) return; const d = down, now = performance.now(); down = null; const [t, x, y] = trail[0] || [now, d.x, d.y], ms = Math.max(8, now - t), vx = (e.clientX - x) / ms, vy = (e.clientY - y) / ms;
  if (d.finger) { B.hand = false; B.auto = now + 3600; if (B.run) stop(); } if (e.type === "pointercancel") return;
  const v = V.tall ? vy : vx, side = V.tall ? vx : vy; if (d.far > 26 && Math.abs(v) > 0.45 && Math.abs(v) > Math.abs(side) * 1.2) { if (stops[here]?.rack) { const over = rack.push(clamp(v * 520, -V.h * 1.2, V.h * 1.2)); if (!over) return; return go(goal + over); } return go(goal + Math.sign(v)); }      // thrown: the belt moves on
  if (d.far < 12 && now - d.t < 450) tap(e.clientX, e.clientY);
};
addEventListener("pointerup", up); addEventListener("pointercancel", up); doc.addEventListener("pointerleave", () => { if (!down) { B.hand = false; B.auto = performance.now() + 1500; } });
function tap(x, y) { if (stops[goal].rack) { const i = rack.hit(x, y); if (i >= 0 && here === R) show(rack.films[i]); return; } if (V.tall) { const p = place(goal); if (Math.abs(y - p.y) < V.size * 0.5) show(); return; } const i = Math.round(pos + (V.cx - x) / V.step); if (i !== goal) go(i); else show(); }
let wheel = 0, last = 0; addEventListener("wheel", (e) => { if (opened || e.target.closest?.("#all")) return; e.preventDefault(); const now = performance.now(); if (stops[here]?.rack) { const over = rack.push((Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX) * (e.deltaMode ? 30 : 1.1)); if (!over) { wheel = 0; go.t = now; last = now; return; } } if (now - last > 260) wheel = 0; last = now; wheel += Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX; if (Math.abs(wheel) > 60 && now - (go.t || 0) > 420) { go.t = now; go(goal + Math.sign(wheel)); wheel = 0; } }, { passive: false });
addEventListener("keydown", (e) => { if (e.ctrlKey || e.metaKey || e.altKey || $("#all").open) return; const k = e.key, on = ["ArrowRight", "ArrowDown", "PageDown"].includes(k) - ["ArrowLeft", "ArrowUp", "PageUp"].includes(k); if (on && !opened && stops[here]?.rack && !rack.push(on * rack.see * 0.6)) { B.hand = false; return e.preventDefault(); } if (opened) { if (k === "Escape") back(); return; } if (["ArrowRight", "ArrowDown", "PageDown"].includes(k)) go(goal + 1); else if (["ArrowLeft", "ArrowUp", "PageUp"].includes(k)) go(goal - 1); else if (k === "Home") go(0); else if (k === "End") go(stops.length - 1); else if ((k === "Enter" || k === " ") && (e.target === document.body || e.target === canvas)) show(); else return; e.preventDefault(); });

// ---------------------------------------------------------------- open: the real thing stands in the heart of the machine
const room = $("#room"), stand = $("#stand");
function show(id = stops[goal].id, how = "push") {
  const s = stops[goal]; if (s.rack && !works[id]) return; const w = works[id]; if (!w || opened) return; opened = id; doc.classList.add("opened"); B.run = 0; address(how); wake();
  const film = w.film ? url((AR && w.filmAr) || w.film) : ""; seen = null; bare = 0;
  if (film) { const v = document.createElement("video"); v.className = "film"; if (w.tall) v.classList.add("tall"); v.playsInline = true; v.setAttribute("playsinline", ""); if (w.poster) v.poster = url(w.poster); v.controls = true; v.preload = "metadata"; v.src = film; if (sound.on) bell.click(); stand.replaceChildren(v); v.play().catch(() => {}); live.stop(); }
  else { const over = document.createElement(w.link ? "a" : "span"); if (w.link) over.href = w.link; over.className = "over"; over.setAttribute("aria-label", say(w.name)); stand.replaceChildren(over); seen = { over, still: L.load(url(w.poster), () => { if (opened !== id) return; const i = new Image(); i.alt = ""; i.src = url(w.poster); i.onload = () => { if (seen) { seen.still.w = i.naturalWidth; seen.still.h = i.naturalHeight; seat(); } }; over.append(i); }), on: 0 }; if (w.loop && !calm.matches) view.show(id, url(w.loop)); if (!w.poster && !w.loop) { seen = null; bare = 1; B.run = 0; if (!calm.matches) deck.wind(); } }
  $("#room h2").textContent = say(w.name); $("#room p").textContent = tie(say(w.line)); $("#room ul").replaceChildren(...(w.proof || []).slice(0, 3).map((p) => Object.assign(document.createElement("li"), { textContent: say(p) }))); $("#credit").textContent = say(w.credit);
  const out = $("#out"); out.hidden = !w.link || !!film; out.href = w.link || "#"; out.textContent = say(W.go); const more = $("#more"); more.hidden = !w.scroll || w.scroll === w.link; more.href = (w.scroll || "#").replace("lang=en", "lang=" + lang); more.textContent = say(W.more); room.hidden = false; seat(); requestAnimationFrame(() => room.classList.add("on")); $("#back").focus({ preventScroll: true });
}
let seen = null, heart = 0, bare = 0;                                           // bare: there is no picture of the real thing to show, so the machine itself stands open
//                                                   // heart: 0 closed, 1 the real thing stands in the hole
function seat() { if (!seen) return; const r = stand.getBoundingClientRect(), v = view.tex ? view.v : null, a = (v ? v.videoWidth / v.videoHeight : seen.still.w / seen.still.h) || 16 / 9, w = Math.min(r.width * (V.tall ? 1.02 : 0.94), r.height * a, V.w > 1800 ? 1680 : 1240), h = w / a; seen.a = a; const y = clamp(V.cy - h / 2, r.top, Math.max(r.top, r.bottom - h)), x = r.left + r.width / 2 - w / 2; seen.box = [x, y, w, h]; Object.assign(seen.over.style, { left: x + "px", top: y + "px", width: w + "px", height: h + "px" }); }
function hide() { if (!opened) return; opened = null; doc.classList.remove("opened"); room.classList.remove("on"); const v = $("video", stand); v?.pause(); setTimeout(() => { if (!opened) { room.hidden = true; stand.replaceChildren(); view.stop(); if (seen?.still.tex) L.gl.deleteTexture(seen.still.tex); seen = null; } }, 420); B.auto = performance.now() + 2500; wake(); }
const back = () => (history.state?.in ? history.back() : (hide(), address("replace")));
$("#back").addEventListener("click", back); room.addEventListener("click", (e) => { if (e.target === room) back(); }); door.addEventListener("click", (e) => { e.preventDefault(); if (stops[goal].rack) { $("#list").click(); $("#all h3:last-of-type")?.scrollIntoView(); } else show(); });

// ---------------------------------------------------------------- the list, for people in a hurry
const all = $("#all"); $("#list").addEventListener("click", () => { all.showModal ? all.showModal() : all.setAttribute("open", ""); }); all.addEventListener("click", (e) => { const a = e.target.closest("a[data-id]"); if (a) { e.preventDefault(); all.close(); const id = a.dataset.id, i = at(id); if (i >= 0) { go(i); if (stops[i].rack && works[id]) { rack.bring(id); setTimeout(() => show(id), 900); } } } else if (e.target === all || e.target.closest("button")) all.close(); });
{ const kinds = ["app", "tool", "site", "game", "idea", "film"], out = $("#all div"); for (const k of kinds) { const ids = order.filter((id) => works[id].kind === k); if (!ids.length) continue; const h = document.createElement("h3"), u = document.createElement("ul"); h.textContent = say(W.kinds[k]); for (const id of ids) { const li = document.createElement("li"), a = document.createElement("a"); a.href = "#" + id; a.dataset.id = id; a.textContent = say(works[id].name); li.append(a); u.append(li); } out.append(h, u); } }

// ---------------------------------------------------------------- addresses: every work has one, Back goes one step back
function address(how) { if (how === "none") return; const h = "#" + (opened && opened !== stops[goal].id ? opened + "/open" : stops[goal].id + (opened ? "/open" : "")); if (location.hash === h) return; history[how === "replace" ? "replaceState" : "pushState"]({ in: !!opened || history.state !== null }, "", h); }
function follow(first) { const [id, act] = decodeURIComponent(location.hash.slice(1)).split("/"), i = Math.max(0, at(id)); if (first) { pos = goal = i; if (R >= 0 && i !== R) { rack.end(i - R); rack.roll = rack.goal; } } if (act !== "open" && opened) hide(); if (i !== goal) { goal = i; B.auto = 0; if (R >= 0 && i !== R) rack.end(i - R); } if (i === R && works[id]) { const k = rack.bring(id); if (first) rack.roll = rack.goal; rack.first = Math.max(0, k); } near(); if (act === "open" && works[id] && !opened) show(id, "none"); wake(); }
addEventListener("keydown", () => doc.classList.add("keys"), true); addEventListener("pointerdown", () => doc.classList.remove("keys"), true);
addEventListener("popstate", () => follow()); addEventListener("pageshow", (e) => { if (e.persisted) { measure(); if (here >= 0) arrive(); } });

// ---------------------------------------------------------------- every picture of the page
let before = 0, slow = 0, count = 0; function wake() { if (!awake) { awake = true; before = 0; requestAnimationFrame(draw); } }
function draw(now) {
  if (document.hidden || L.gl.isContextLost()) { awake = false; return; } const real = before ? now - before : 16, dt = Math.min(real, 50) / 1000; before = now;
  if (real < 120) { slow += (real - slow) * 0.03; if (++count > 150 && slow > 21 && quality > 0.5 && !lowPower(real)) { quality = Math.max(0.5, quality * 0.82); count = 0; slow = 16; measure(); } }      // before anything is drawn: a new size wipes the canvas
  if (pos !== goal) { if (here >= 0 && Math.abs(goal - pos) > 0.02) leave(); const n = 4; for (let i = 0; i < n; i++) { speed += (24 * (goal - pos) - 8.2 * speed) * (dt / n); speed = clamp(speed, -40, 40); pos += speed * (dt / n); } if (Math.abs(goal - pos) < 0.0012 && Math.abs(speed) < 0.006) { pos = goal; speed = 0; } }
  if (calm.matches && pos !== goal) { pos = goal; speed = 0; } if (here >= 0 && here !== goal && pos === goal) leave();
  if (here < 0 && Math.abs(goal - pos) < 0.02 && stops[goal].thing?.tex) arrive(); else if (here < 0 && pos === goal && stops[goal].rack) arrive();
  deck.tick(now); live.tick(dt); view.tick(dt); beam(now, dt); rack?.move(B, dt, now, here === R && R >= 0 && !opened); hear(dt); heart += ((opened ? 1 : 0) - heart) * (1 - Math.exp(-dt * 5.5)); L.begin(); const dark = bare ? 1 : 0.2, T = (now - T0) / 1000, wide = V.tall ? 1.6 : V.w / 2 / V.step + 0.7;
  for (let i = Math.max(0, Math.floor(pos - wide)); i <= Math.min(stops.length - 1, Math.ceil(pos + wide)); i++) {
    const s = stops[i]; if (s.rack) { const p = place(i); rack.draw({ x: p.x - V.cx, y: p.y - V.cy }, { ...B, on: B.on * mix(1, 0.2, heart) }, T, here === i, { wake, now, dim: mix(1, 0.2, heart), named: 1 - heart }); continue; } const t = s.thing; if (!t.tex) { if (Math.abs(speed) < 7) t.still().then(wake, () => {}); continue; } s.plate ??= stamp(say(s.work.name)); if (!s.toName && t.meta.name) s.toName = plateMatrix(t.meta.name); const at = t.meta.screen && (t.meta.screen[t.step] || t.meta.screen[0]); if (s.case && at) { s.still ??= L.load(url(s.work.poster)); if (i === here && B.run) live.show(s.id, url(s.work.loop)); }
    const p = place(i), off = Math.min(1, Math.abs(i - pos)), born = (t.born ??= now), hot = here === i ? Math.exp(-(now - arrived) / 620) : 0; const mine = live.key === s.id && live.tex, on = mine ? ease(live.on) : 0;
    L.object({ x: p.x, y: p.y, size: V.size, film: t.tex, plate: s.plate, toName: s.toName, dim: ease((now - born) / 900) * (V.tall ? 1 - (i < pos ? 0.8 : 0.88) * off : 1 - 0.62 * off) * mix(1, i === here ? dark : 0.2, heart), hot, lit: i === here, named: (1 - heart) * (1 - ease(off * (V.tall ? 1.5 : 1.15))), toPic: s.case && at ? plateMatrix(at) : null, pic: on > 0.5 ? mine : s.still?.tex, cell: s.case && s.still ? cover(on > 0.5 ? live.shape : s.still.w / s.still.h, 1.73) : null, shown: mine ? 0.12 + 0.88 * Math.abs(on * 2 - 1) : 1, real: on > 0.5 ? 1 : 0 }, { ...B, on: B.on * mix(1, bare ? 1 : 0.42, heart) }, T);
  }
  if (B.on > 0.004) L.air({ ...B, on: B.on * mix(1, 0.3, heart) }, T);
  if (seen) { const t = view.tex || seen.still.tex; if (t) { const a = (view.tex ? view.v.videoWidth / view.v.videoHeight : seen.still.w / seen.still.h) || 16 / 9; if (Math.abs(a - seen.a) > 0.01) seat(); seen.on += ((opened ? 1 : 0) - seen.on) * (1 - Math.exp(-dt * (opened ? 3.4 : 9))); L.view(t, ...seen.box, seen.on, T); } }
  requestAnimationFrame(draw);
}
const beats = []; const lowPower = (ms) => { beats.push(ms); if (beats.length > 40) beats.shift(); const m = [...beats].sort((a, b) => a - b)[20] || 0; return m > 31 && m < 35.5; };   // 30 pictures on the dot: the phone saves power, fewer points do not help
document.addEventListener("visibilitychange", () => { if (!document.hidden) wake(); if (sound.on) document.hidden ? sound.c.suspend() : sound.c.resume(); }); addEventListener("resize", measure); canvas.addEventListener("webglcontextlost", (e) => e.preventDefault()); canvas.addEventListener("webglcontextrestored", () => { L.start(); deck.close(); live.stop(); view.stop(); if (rack) { rack.pics.clear(); rack.plates.clear(); rack.atlas = null; rack.can.tex = null; rack.can.first = rack.can.second = null; } for (const s of stops) s.still = null; for (const s of stops) { s.plate = null; if (s.thing) { s.thing.tex = null; s.thing.first = s.thing.second = null; s.thing.moving = false; } } here = -1; near(); wake(); });

measure(); B.x = B.tx = V.cx; B.y = B.ty = V.cy; B.r = V.r0; follow(true); mark(); hint.textContent = say(touchy() ? W.hintTouch : W.hint); setTimeout(() => known || hint.classList.add("on"), 5200); requestAnimationFrame(draw);
window.inside = { sound, rack, live, stops, B, V, go, show, back, deck, sharp() { quality = 1; count = -1e9; measure(); }, get pos() { return pos; }, get here() { return here; } };   // for the tests
