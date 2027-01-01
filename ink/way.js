// THE WAY: how a hand gets from one work to the next. Three parts: what a finger or a wheel means (pure, tools/ink-way.test.mjs asks it), the sheets that follow the finger, and "All", the list of everything.
// shell.js decides when; an act never hears of any of this.

// ---- what a hand means
export const SLOP = 12, STEEP = Math.tan(Math.PI / 3), HOLD = 150, FAR = .18, FAST = .4;   // px until something is decided, steeper than 60 degrees, ms without that way = a hold, part of the height, px a ms
export const judge = (dx, dy) => (Math.hypot(dx, dy) < SLOP ? "" : Math.abs(dy) > STEEP * Math.abs(dx) ? "flick" : "stroke");
export function pace(points, now) {   // the finger's speed at the end, px a ms, down is plus. points: [time, y]. A finger that rests before it lifts has none
  const b = points[points.length - 1], i = points.findIndex((q) => now - q[0] <= 80); if (i < 0) return 0; let a = points[i]; const o = points[i - 1];
  if (o && a[0] > o[0] && points.every((q, k) => k < i || q[1] === b[1])) { const t = now - 80; a = [t, o[1] + (a[1] - o[1]) * (t - o[0]) / (a[0] - o[0])]; }   // a page that hung hands over a whole flick as one point: then where the finger was 80 ms ago lies between that one and the one before
  return b[0] > a[0] ? (b[1] - a[1]) / Math.max(8, now - a[0]) : 0;
}
export function goal(y, moved, v, tall) {   // where the sheet goes when the finger lifts: 1 the next one, -1 the last one, 0 back to where it was. y: where it stands, moved: what this finger did
  if (Math.abs(v) > FAST) return Math.sign(v) === Math.sign(moved) ? (v < 0 ? 1 : -1) : 0;
  return Math.abs(y) > FAR * tall && Math.sign(y) === Math.sign(moved) ? (y < 0 ? 1 : -1) : 0;
}
export const glide = (u, m) => { u = Math.min(1, Math.max(0, u)); return m * u * (1 - u) * (1 - u) + u * u * (3 - 2 * u); };   // 0 to 1, begins at the speed m, ends at rest
export function ear() {   // a wheel or two fingers on a pad: one push is one work, however long the pad rolls on afterwards. -> 1, -1 or 0
  let sum = 0, spent = false, last = -1e9, turned = -1e9, v = 0, top = 0, low = Infinity;
  return (d, now, pad = false, stuck = false) => {   // pad: it knows no notches. stuck: the page itself stood still since its last picture, so a gap says nothing about the fingers
    const gap = now - last, big = Math.abs(d), rest = gap > 160 && !(pad && stuck && gap < 2000); last = now;
    if (rest) v = top = 0, low = Infinity; else if (pad) { v += (big / Math.max(gap, 1) - v) * (1 - Math.exp(-gap / 60)); top = Math.max(top, v); if (v < top * .6) low = Math.min(low, v); }   // px a ms, evened out: after a stutter several steps of the pad come as one
    if (rest || now - turned > 240 && (pad ? v > 1.2 && v > low * 2.2 : big >= 90 && gap > 40)) { spent = false; sum = 0; top = v; low = Infinity; }
    if (spent) return 0; sum += d; if (Math.abs(sum) < 50) return 0; spent = true; turned = now; const to = Math.sign(sum); sum = 0; return to;
  };
}

// ---- the words and the still of a work, as the page has them
const cards = fetch(new URL("acts/acts.json", import.meta.url)).then((r) => r.json()).then((d) => d.acts || {}).catch(() => ({})); let CARDS = {}; cards.then((c) => { CARDS = c; });
const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids); return e; };
export function about(id, lang) {
  const c = CARDS[id], art = document.getElementById("a-" + id), w = c?.words?.[lang] || c?.words?.en || [art?.querySelector("h2")?.textContent || (id === "home" && document.querySelector('#reach a[href^="mailto"]')?.textContent) || "", art?.querySelector("p")?.textContent || ""];
  return { name: w[0], line: w[1], hand: c?.gesture?.[lang] || c?.gesture?.en || "" };
}
const big = (t) => t.charAt(0).toUpperCase() + t.slice(1);
function still(id) {   // the picture of a work, the tall one or the wide one; it appears when it is there
  const p = el("picture"), s = el("source"), i = el("img"), at = "acts/stills/" + id; s.media = "(orientation: portrait)"; s.srcset = at + "-tall.webp"; i.alt = ""; i.decoding = "async"; i.draggable = false; p.append(s, i); i.src = at + ".webp";
  const there = () => (i.decode ? i.decode() : Promise.resolve()).catch(() => {}).then(() => i.classList.add("there")); p.there = there(); i.addEventListener("load", there); return p;
}

// ---- the sheets. At rest there is one: the act that plays, the live picture itself. Under a finger the next one comes from below, the last one from above, as a dark glimpse
// live(): what moves with the act that plays. now(): its id. near(id, d): its neighbour, "cv" at the front, null: nothing there. on: leave, covered, stay, land, edge
export function sheets({ live, now, near, order, lang, cv, on }) {
  const root = el("div"), panes = new Map(); root.id = "way"; root.ariaHidden = "true"; document.body.append(root);
  const W = { at: null, plays: true, y: 0, run: null, held: false }; let melting = null, lifting = null;   // at: the work whose sheet stands here (null: the one that plays). plays: the act itself can still be seen
  const moving = () => !!(W.run || W.at || W.held);   // anything but the act alone at its place
  const mark = (on) => document.documentElement.classList.toggle("moving", on);   // while sheets move, the dark behind the words of the act goes: every glimpse brings its own (page.css)
  const at = () => W.at ?? now(), H = () => innerHeight, t = (y) => (y ? `translate3d(0, ${y.toFixed(2)}px, 0)` : "none");
  function fit(p) { p.name.style.fontSize = ""; const s = getComputedStyle(p.say), room = p.say.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight), w = p.name.offsetWidth; if (w > room) p.name.style.fontSize = Math.floor(parseFloat(getComputedStyle(p.name).fontSize) * room / w * 10) / 10 + "px"; }   // an address is longer than a name
  addEventListener("resize", () => { for (const p of panes.values()) fit(p); });
  function pane(id) {
    let p = panes.get(id); if (p) return p; const w = id === "cv" ? { name: cv, line: "" } : about(id, lang), name = el("b", "", el("bdi", "", w.name)), line = el("p", "", w.line), say = el("div", "say", name, line), pic = el("div", "pic", still(id === "cv" ? "home" : id));
    p = { id, el: el("div", id === "cv" || id === "home" ? "pane full" : "pane", pic, say), pic, say, name, line }; p.el.style.visibility = "hidden"; root.append(p.el); panes.set(id, p); fit(p); return p;
  }
  // where things stand: every sheet by its distance from its place. A glimpse that comes from below uncovers its words, they stand still; one from above brings them along
  const parts = (id) => { if (W.plays && id === now()) { const [c, plate, words] = live(), fade = (o) => Math.max(0, 1 - Math.abs(o) / (o < 0 ? H() * .5 : 120)); return [[c, (o) => ({ transform: t(o) })], [plate, (o) => ({ transform: t(o) })], [words, (o) => ({ transform: t(o), opacity: String(fade(o)) })]]; } const p = pane(id); return [[p.el, (o) => ({ transform: t(o) })], [p.say, (o) => ({ transform: t(-Math.max(0, o)) })]]; };
  const set = (id, o) => { for (const [e, f] of parts(id)) Object.assign(e.style, f(o)); if (!(W.plays && id === now())) pane(id).el.style.visibility = "visible"; };
  const plain = () => { for (const e of live()) e.style.transform = e.style.opacity = ""; };
  function seen(ids) {   // what is not on the screen now rests; when the act is not among it, it has been left
    for (const p of panes.values()) if (!ids.includes(p.id) && p !== melting) p.el.style.visibility = "hidden"; if (W.plays && !ids.includes(now())) { W.at ??= at(); W.plays = false; plain(); live()[2].style.opacity = "0"; on.covered(); }
  }
  function draw() { const a = at(), n = W.y < 0 ? near(a, 1) : W.y > 0 ? near(a, -1) : null; set(a, W.y); if (n) set(n, W.y < 0 ? W.y + H() : W.y - H()); seen(n ? [a, n] : [a]); }
  function run(to, d, ms, v = 0) {   // to: the work that comes, or null: back to its place. Everything is computed ahead and handed to the browser, so that nothing an act does can make it stutter
    const from = W.y, end = to ? -d * H() : 0, way = end - from, a = at(), m = Math.min(3, Math.max(way && v / way * ms > 0 ? 1.9 : v ? 1 : 0, way ? v * ms / way : 0)), go = new Map([[a, [from, end]]]); if (to) go.set(to, [from + d * H(), 0]);
    const other = from < 0 && !(to && d > 0) ? 1 : from > 0 && !(to && d < 0) ? -1 : 0, o = other && near(a, other); if (o && !go.has(o)) go.set(o, [from + other * H(), end + other * H()]);
    const N = Math.max(8, Math.round(ms / 14)), us = Array.from({ length: N + 1 }, (_, i) => glide(i / N, m)), anims = [];
    for (const [id, [p, q]] of go) { set(id, p); for (const [e, f] of parts(id)) { anims.push(e.animate(us.map((u) => f(p + (q - p) * u)), { duration: ms, fill: "both" })); Object.assign(e.style, f(q)); } }
    seen([...go.keys()]); const r = W.run = { to, d, from, way, ms, m, anims, t: performance.now() }; let done = false; const end_ = () => { if (done || W.run !== r) return; done = true; rest(); }; anims[0].onfinish = end_; setTimeout(end_, ms + 120);
  }
  const stop = (r) => { W.run = null; for (const a of r.anims) a.cancel(); };
  function rest() {   // it has arrived
    const r = W.run; stop(r); if (r.to) W.at = r.to; W.y = 0; draw(); if (W.held) return; settle(r.d);
  }
  function settle(d) { if (W.plays && at() === now()) { W.at = null; plain(); mark(false); on.stay(); } else on.land(at(), d || 1); }
  function halt() {   // a hand comes while a sheet still runs: it is caught where it is. What was let go of has already happened
    cool(); const r = W.run; if (!r) return; const y = r.from + r.way * glide((r.anims[0].currentTime ?? performance.now() - r.t) / r.ms, r.m); stop(r); if (r.to) { W.at = r.to; W.y = r.skip ? 0 : y + r.d * H(); } else W.y = y; draw();
  }
  function cool() { if (lifting) { lifting.forEach((a) => a.cancel()); lifting = null; seen([at()]); } if (melting) { const m = melting; melting = null; m.anims?.forEach((a) => a.cancel()); if (W.at !== m.id) m.el.style.visibility = "hidden"; mark(false); m.pic.style.opacity = m.say.style.opacity = ""; plain(); } }
  const commit = (to, d, ms, v, skip) => { mark(true); on.leave(to, d, skip); run(to, d, ms, v); W.run.skip = skip; };
  return {
    get plays() { return W.plays; }, get held() { return W.held; }, get y() { return W.y; }, get at() { return W.at; }, get runs() { return !!W.run; },
    get moving() { return moving(); }, get id() { return W.run?.to || at(); }, get melts() { return !!melting; }, pane: (id) => pane(id),
    grab() { halt(); mark(true); W.held = true; W.y0 = W.y; },   // a finger lies on it
    drag(dy) { if (!W.held) return; const y = W.y0 + dy, d = y < 0 ? 1 : -1; W.y = near(at(), d) ? Math.max(-H(), Math.min(H(), y)) : y * .22; draw(); },
    drop(moved, v) { if (!W.held) return; W.held = false; const d = goal(W.y, moved, v, H()), to = d && near(at(), d); if (to) return commit(to, d, 250, v); if (W.y) run(null, 0, 240, v); else settle(0); if (d) on.edge(d); },
    turn(d, ms = 380) { if (W.held) return; halt(); const to = near(at(), d); to ? commit(to, d, ms, 0) : on.edge(d); },   // Next, the wheel, the keys
    jump(id, ms = 380) { if (W.held || id === (W.run?.to ?? at())) return; halt(); commit(id, order(id) < order(at()) ? -1 : 1, ms, 0, true); },   // the rail
    stand(id) { halt(); mark(true); on.leave(id, 1, true); W.at = id; W.y = 0; W.plays && (W.plays = false, plain(), live()[2].style.opacity = "0", on.covered()); set(id, 0); seen([id]); },   // the list closes into it
    settle: () => settle(1),
    play() { const p = panes.get(at()); if (p && p.id !== "cv") p.line.textContent = about(p.id, lang).line; W.at = null; W.plays = true; W.y = 0; melting = p || null; },   // the act has begun under its glimpse
    melt(name, line) {   // and the glimpse melts into it: its words go to the place where the words of the act stand
      const p = melting; if (!p) return plain(); const go = (e, k, o) => e.animate(k, { fill: "both", ...o }), box = (e) => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect(); }, fly = (a, b, more = {}) => { if (!a?.textContent || !b?.textContent) return []; const x = box(a), y = box(b); return x.width && y.width ? [go(a, [{ transform: "none" }, { transform: `translate(${y.left - x.left}px, ${y.top - x.top}px) scale(${y.height / x.height})`, ...more }], { duration: 340, easing: "cubic-bezier(.3, 0, .1, 1)" })] : []; }, words = live()[2];
      const none = { backgroundColor: "transparent" }; p.anims = [go(p.el, [none, none], { duration: 440 }), go(p.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, pseudoElement: "::after" }), go(p.pic, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, easing: "linear" }), ...fly(p.name, name, { fontWeight: 600, letterSpacing: "0em" }), ...fly(p.line, line), go(p.say, [{ opacity: 1 }, { opacity: 1, offset: .68 }, { opacity: 0 }], { duration: 440 })]; words.style.opacity = ""; words.style.transform = ""; p.anims.push(go(words, [{ opacity: 0 }, { opacity: 0, offset: .6 }, { opacity: 1 }], { duration: 440 })); const m = p; p.anims.at(-1).onfinish = () => { if (melting === m) cool(); };
    },
    lift(px) {   // once: the sheet rises a little and settles, so that the edge of the next one is seen
      const a = at(), n = near(a, 1); if (!n || moving() || melting) return false; const k = [0, .1, .42, .82, 1, 1, .9, .55, .2, .05, 0]; set(n, H()); lifting = []; const end = () => cool();
      for (const [id, o] of [[a, 0], [n, H()]]) for (const [e, f] of parts(id)) lifting.push(e.animate(k.map((u) => (e === live()[2] ? { transform: t(o - px * u) } : f(o - px * u))), { duration: 1500, easing: "linear" })); lifting[0].onfinish = end; return true;
    },
    late(text) { const p = panes.get(at()); if (p) p.line.textContent = text; },
    ready(ids) { for (const id of ids) pane(id); for (const p of [...panes.values()]) if (!ids.includes(p.id) && p.el.style.visibility === "hidden") { p.el.remove(); panes.delete(p.id); } },   // the stills of the neighbours are there before a finger asks for them
    clear(melt) { const p = !W.plays && panes.get(at()), r = W.run; cool(); if (r) stop(r); Object.assign(W, { at: null, plays: true, y: 0, held: false }); mark(false); plain(); for (const q of panes.values()) if (q !== p || !melt) q.el.style.visibility = "hidden"; if (p && melt) { const a = p.el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300 }); a.onfinish = () => { if (W.at !== p.id) p.el.style.visibility = "hidden"; }; } },
  };
}

// ---- all of them, on black, in the groups of the CV: big names, what each is, what the hand does there. Behind them the still of the one you look at
export function list({ box, ids, lang, rtl, on }) {   // on: pick(id), close()
  const under = (still) => { document.getElementById("edge").inert = still; };   // the keyboard stays in the list while it is open
  const [back, names, words] = ["#l-back", "#l-names", "#l-about"].map((q) => box.querySelector(q)), wide = matchMedia("(hover: hover) and (pointer: fine)"), all = () => [...names.querySelectorAll("a")]; let made = "", aim = null, mid = [], shown = null, soon = 0, open = false, leaving = null;
  function build() {   // the same list as the page: a work he hides is not here either
    const row = ids(), key = row.join(); if (made === key) return; made = key; const heads = [...document.querySelectorAll("#made section")], groups = new Map(heads.map((s) => [s.querySelector("h2")?.textContent || "", []])); groups.set("", []);   // what belongs to no single work stands at the end, without a head
    for (const id of row) groups.get(CARDS[id]?.work === "" ? "" : heads.find((s) => s.querySelector(`a[data-act="${id}"]`))?.querySelector("h2")?.textContent || "").push(id);
    const parts = [...groups].filter(([, g]) => g.length).map(([head, g]) => { const s = el("section", "", ...(head ? [el("h2", "", head)] : []), ...g.map((id) => { const w = about(id, lang), a = el("a", "", el("b", "", el("bdi", "", w.name)), el("span", "", w.line), el("small", "", big(w.hand))); a.href = "#" + id; a.dataset.go = id; return a; })); s.size = g.length; return s; });
    const most = parts.reduce((a, b) => (b.size > a.size ? b : a), parts[0]), one = el("div"), two = el("div"); for (const s of parts) (s === most ? two : one).append(s); names.replaceChildren(...(wide.matches ? [one, two] : parts)); aim = shown = null; back.replaceChildren();   // PC: the longest group is a column of its own
  }
  function look(id, now) {   // the one the eye is on
    if (aim === id) return; aim = id; for (const a of all()) a.classList.toggle("on", a.dataset.go === id); const w = about(id, lang); words.replaceChildren(el("span", "", w.line), el("small", "", big(w.hand))); clearTimeout(soon); soon = setTimeout(() => behind(id), now ? 0 : 70);   // names that only fly past load nothing
  }
  function behind(id) { if (shown === id || !open) return; shown = id; const p = still(id); p.there.then(() => { if (shown !== id) return; const old = [...back.children]; back.append(p); if (old.length) p.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: "ease-out" }).onfinish = () => old.forEach((x) => x.remove()); }); }
  const span = () => Math.max(1, names.scrollHeight - names.clientHeight), measure = () => { mid = all().map((a) => [a.dataset.go, a.offsetTop + a.offsetHeight / 2]); };
  function nearest() {   // the place the eye rests on wanders from the first name to the last while the list goes by: so there is no empty stretch before the first and after the last
    if (wide.matches || !mid.length) return; const u = Math.min(1, Math.max(0, names.scrollTop / span())), y = mid[0][1] + (mid.at(-1)[1] - mid[0][1]) * u; look(mid.reduce((a, b) => (Math.abs(b[1] - y) < Math.abs(a[1] - y) ? b : a))[0]);
  }
  names.addEventListener("scroll", nearest, { passive: true }); addEventListener("resize", () => { if (open) { made = ""; const id = aim; build(); measure(); go(id); } });
  names.addEventListener("pointerover", (e) => { const a = e.target.closest("a"); if (a && wide.matches && !leaving) look(a.dataset.go); }); names.addEventListener("focusin", (e) => { const a = e.target.closest("a"); if (a && wide.matches) look(a.dataset.go); });
  box.addEventListener("click", (e) => { const a = e.target.closest("a"); if (!a) return; if (e.button || e.metaKey || e.ctrlKey || e.shiftKey) return e.stopPropagation(); e.preventDefault(); e.stopPropagation(); if (!leaving) on.pick(a.dataset.go); });
  function go(id) { const i = mid.findIndex((m) => m[0] === id); if (i < 0) return look(mid[0]?.[0], true); if (!wide.matches) names.scrollTop = (mid[i][1] - mid[0][1]) / Math.max(1, mid.at(-1)[1] - mid[0][1]) * span(); look(id, true); }
  function arrow(key) {   // the nearest name that way
    const from = names.querySelector("a:focus") || names.querySelector("a.on"), b = from?.getBoundingClientRect(); if (!b) return; const [x, y] = { ArrowDown: [0, 1], ArrowUp: [0, -1], ArrowRight: [1, 0], ArrowLeft: [-1, 0] }[key], c = [b.left + b.width / 2, b.top + b.height / 2]; let best = null, far = 1e9;
    for (const a of all()) { const q = a.getBoundingClientRect(), dx = q.left + q.width / 2 - c[0], dy = q.top + q.height / 2 - c[1], col = Math.abs(q[rtl ? "right" : "left"] - b[rtl ? "right" : "left"]) < 40, d = y ? (col && dy * y > 2 ? Math.abs(dy) : 1e9) : (!col && dx * x > 2 ? Math.abs(dy) : 1e9); if (d < far) { far = d; best = a; } }
    if (!best && y) { const row = all(), i = row.indexOf(from) + y; best = row[i]; } if (best) { best.focus({ preventScroll: wide.matches }); look(best.dataset.go); if (!wide.matches) best.scrollIntoView({ block: "center" }); }
  }
  const end = () => { leaving?.forEach((a) => a.cancel()); leaving = null; box.hidden = true; names.querySelector(".gone")?.classList.remove("gone"); };
  return {
    build, get open() { return open; }, get aim() { return aim; }, arrow,
    show(id) {   // it stands within a frame, the light comes up in 130 ms
      end(); build(); open = true; under(true); box.hidden = false; for (const a of all()) a.toggleAttribute("aria-current", a.dataset.go === id); measure(); aim = null; go(id); names.querySelector("a.on")?.focus({ preventScroll: true }); box.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 130, easing: "ease-out" });
    },
    hide() { if (!open) return; open = false; under(false); clearTimeout(soon); leaving = [box.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: "both" })]; leaving[0].onfinish = end; },
    into(id, pane) {   // the name that was pressed goes to where it stands in the glimpse, everything else goes dark, and the glimpse is there
      open = false; under(false); clearTimeout(soon); const a = names.querySelector(`a[data-go="${id}"]`), b = a.querySelector("b"), rect = (e) => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect(); }, x = rect(b), y = rect(pane.name), o = { duration: 280, fill: "both", easing: "cubic-bezier(.3, 0, .1, 1)" }, fade = [{ opacity: 1 }, { opacity: 0 }]; leaving = [];
      const c = b.cloneNode(true); c.className = "fly"; Object.assign(c.style, { left: x.left + "px", top: x.top + "px", font: getComputedStyle(b).font, letterSpacing: getComputedStyle(b).letterSpacing, lineHeight: x.height + "px" }); box.append(c); b.classList.add("gone"); pane.say.style.opacity = "0";
      for (const e of [names, words, box.querySelector("#l-top")]) leaving.push(e.animate(fade, { duration: 130, fill: "both" })); leaving.push(back.animate(fade, { ...o, easing: "linear" }), box.animate([{ background: "#000" }, { background: "transparent" }], { duration: 200, fill: "both" }));
      const f = c.animate([{ transform: "none" }, { transform: `translate(${y.left - x.left}px, ${y.top - x.top}px) scale(${y.height / x.height})` }], o); leaving.push(f); f.onfinish = () => { pane.say.style.opacity = ""; c.remove(); end(); }; box.inert = true; setTimeout(() => { box.inert = false; }, 300);
    },
  };
}

// ---- PC: a line for every work at the edge. It grows under the pointer and says its name
export function rail(box, ids, lang, jump) {
  let made = ""; box.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { b.blur(); jump(b.dataset.go); } });
  return (id) => { const row = ids(), key = row.join(); if (made !== key) { made = key; box.replaceChildren(...row.map((k) => { const n = about(k, lang).name, b = el("button", "", el("span", "", el("bdi", "", n))); b.type = "button"; b.tabIndex = -1; b.dataset.go = k; b.ariaLabel = n; return b; })); } for (const b of box.children) b.classList.toggle("on", b.dataset.go === id); };
}
