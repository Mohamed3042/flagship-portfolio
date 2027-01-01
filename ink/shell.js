// SHELL: decides when. The white page, the fall, the acts one after the other on the same card, the way back, three words at the edge, keys, addresses, sound.
// view: "page" plain HTML, nothing drawn | "play" the ink eats the page or goes home (ink.js) | "act" one of the works (acts/works/<id>.js)
import { PLAYS, layout, laid, ready as card, machine, lost, canvas, paint, follow, ptr, sea } from "./ink.js";
import { createStage } from "./acts/stage.js";
import rest, { seaHand } from "./acts/works/rest.js";
import { plain } from "./plain.js";
import { listed, journey, known, knob, ROW } from "./list.js";
import { judge, pace, ear, sheets, list, rail, HOLD, SLOP } from "./way.js";
import { ghost } from "./ghost.js";

export const LIST = [...ROW];   // the acts, in the order of the film: his own, when the list of works holds one (list.js)
let KNOWN = new Set(ROW);   // every act that opens by its address, also one that is not on the way: Next leads from there to the first
export const ASIDE = ["films", "film"];   // beside the row: the wall of all films, one whole film (#film=<id>). From anywhere, and back to exactly where you were
const listing = listed.then((n) => { LIST.splice(0, LIST.length, ...journey()); KNOWN = new Set(known()); if (n === 0) ASIDE.length = 0; stale = true; measure(); }), ready = async () => { await listing; return card(); };   // what the list of works leaves out has no act either. Nothing begins before the list is there
const BREATH = 5000, KEEP = 3.4, IDLE = 60, STILL = 180;       // ms of plain page before anything stirs; second of the fall until which the word that keeps the page stands; s without a hand until drawing stops, and in the act that asks for no hand at all (its film is 80 s long)
const $ = (q) => document.querySelector(q), root = document.documentElement, page = $("#page"), hand = $("#hand"), edge = $("#edge"), box = $("#more");
const [eWords, eName, eLine, eStep, eOpen, eAll, eHow, eNext, ePage, eSound, eMore, hGo, hStay] = ["#e-words", "#e-name", "#e-line", "#e-step", "#e-open", "#e-all", "#e-how", "#e-next", "#e-page", "#e-sound", "#e-more", "#h-go", "#h-stay"].map($), lang = root.lang, rtl = root.dir === "rtl";
const calm = matchMedia("(prefers-reduced-motion: reduce)"), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), nap = (ms) => new Promise((r) => setTimeout(r, ms));
const spring = (o, to, dt, k, d) => { o.v += (k * (to - o.x) - d * o.v) * dt; o.x += o.v * dt; };

const read = (hash) => { let h = hash.replace(/^#/, ""); try { h = decodeURIComponent(h); } catch {} const [id, film] = h.split("="); if (id === "film" && film && !document.getElementById(h)) return { id: "films", ok: true }; return { id, film, ok: KNOWN.has(id) && film === undefined || ASIDE.includes(id) && (id === "film") === !!film }; };
const door = (to) => { if (to.id === "films") to.film ??= history.state?.door; return to; };   // the wall remembers at which door one stood: a reload comes back to it
const tag = (c) => "#" + c.id + (c.id === "film" ? "=" + c.film : ""), beside = (c) => !!c && ASIDE.includes(c.id);
const wordOf = (c) => { const k = tag(c).slice(1); return [...page.querySelectorAll("a[data-act]")].find((a) => a.dataset.act === k || k === "film=" + a.dataset.film) || page.querySelector(c.id === "film" ? 'a[data-act="films"]' : "a[data-act]") || page.querySelector("a[data-act]"); };   // where the ink starts from: its word on the page, or the nearest
let view = "page", T = 0, last = 0, tick = 0, idle = 0, scale = 0, S = null, cur = null, busy = false, opening = false, asked = false, waiting = 0, opener = null;

// an act knows the old addresses of the films. Whatever is in the list on this page opens here
const OF = { match: "one-more", sleeper: "dont-wake-him" }, inner = (href) => { if (!href || href[0] === "#") return href; const own = [...document.querySelectorAll("#films a[data-v]")].find((a) => a.dataset.v === href); if (own) return "#" + own.dataset.act; const m = /\/films\/?(?:\?film=|#)([\w-]+)/.exec(href) || /\/(?:cinema|motion)\/([\w-]+)\/?(?:\?|$)/.exec(href), id = m ? [m[1], m[1] + "-ep1"].find((x) => document.getElementById("film=" + x)) : /\/films\/?$/.test(href) ? OF[cur?.id] || "" : null; return id ? "#film=" + id : id === "" || /\/films\b/.test(href) ? "#films" : href; };

// ---- the words at the edge
function words() {
  const act = view === "act" ? lull || cur?.a : null, w = act ? act.words[lang] || act.words.en : view === "play" && P.dir > 0 && P.late > LONG ? LATE[lang] : ["", ""];   // LONG: nobody hears of a slow line before that
  const keep = keeping && view === "play" && P.dir > 0; edge.hidden = view === "page" || (view === "play" && P.dir < 0) || keep; root.classList.toggle("act", view === "act");
  if (eName.textContent !== w[0]) { eName.textContent = w[0]; const to = act?.href && inner(act.href); to && to !== location.hash ? eName.href = to : eName.removeAttribute("href"); }
  const x = act?.extra, xw = x && (x[lang] || x.en)[x.on ? 1 : 0]; eMore.hidden = !x; if (x && eMore.firstElementChild.textContent !== xw) eMore.firstElementChild.textContent = xw; if (x) eMore.ariaExpanded = String(!!x.on); eNext.hidden = view === "act" && (!!lull || !!act.card?.closes || beside(cur) && !act.next);
  const card = act?.card, steps = !lull && card?.steps ? card.steps[lang] || card.steps.en : [], done = steps.length > 0 && doing !== null && doing >= steps.length, now = doing === null ? "" : steps[doing] || "", in_ = !lull && !card?.closes && card?.open && (done || late); if (eStep.textContent !== now) { eStep.textContent = now; if (now) rise(eStep); }
  eOpen.hidden = !in_; if (in_ && !eOpen.textContent) { eOpen.textContent = card.open[lang] || card.open.en; eOpen.href = inner(act.href); rise(eOpen); } if (!in_) eOpen.textContent = ""; const both = in_ && !done && now; if (both) eStep.textContent = "";   // whoever does not find the trick gets in all the same, and still reads what it is
  const line = both ? now : act && !lull && told !== null ? told : w[1] || ""; if (eLine.textContent !== line) eLine.textContent = line; eLine.classList.toggle("now", !!both);
  edge.classList.toggle("bare", !steps.length); edge.classList.toggle("list", !!x?.on && cur.id !== "film");   // bare: a place that asks for nothing. list: names lie over the picture
  sign(); root.classList.toggle("play", view === "play"); hand.hidden = view !== "page" && !keep || dead(); hGo.hidden = keep; hStay.hidden = asked && !keep; root.classList.toggle("counting", !!waiting); $("#how").hidden = dead();   // no ink, no promise of it
}
const rise = (e) => e.animate([{ opacity: 0, transform: "translateY(.5em)" }, { opacity: 1, transform: "none" }], { duration: 700, easing: "cubic-bezier(.2, .7, .2, 1)", fill: "backwards", delay: e === eStep && !doing ? 900 : 0 });
let told = null, doing = 0, fresh = false, late = false, taught = false, since = 0; try { taught = !!sessionStorage.inkWay; } catch {}   // once a visit is enough
const learnt = () => { if (taught) return; taught = true; try { sessionStorage.inkWay = 1; } catch {} sign(); };
   // of the act that plays: what it says in place of its line, which step the hand is at (null: only look), whether this step came while the hand was already down, whether it has taken too long. taught: this visitor knows how to go on
function sign() {   // where on the way this is, and the door to all the others; and, until somebody has gone on once, how to go on
  const row = view === "act" && !lull && !beside(cur), i = row ? LIST.indexOf(way?.moving ? way.id : cur.id) : -1, n = LIST.length - 1, closes = row && (way?.moving ? way.id === "home" : !!cur.a.card?.closes); eAll.hidden = !row; eAll.firstElementChild.textContent = i < 0 || closes ? "" : `${i + 1} / ${n}`;
  eHow.hidden = taught || i < 0 || closes || cur.a.extra?.on; if (!eHow.textContent) eHow.textContent = matchMedia("(hover: none)").matches ? eHow.dataset.touch : eHow.dataset.wide; if (row && line24) line24(way?.moving ? way.id : cur.id); $("#e-rail").hidden = !row;
}
function guide(dt) {   // the step goes when the hand has understood, and comes back after five seconds of nothing. One that comes under a hand that is still pressing ("Let go.") stays until that hand lets go. The way in comes for everybody after a while
  const H = S.hand, a = cur.a; since += dt; if (!H.down) fresh = false; if (H.down && H.held > .45 && !fresh) eStep.classList.add("got"); else if (H.still > 5 && !H.down) eStep.classList.remove("got"); if (!late && since > 22 && a.card?.open && !H.down) { late = true; words(); } if (!taught && !lifted && since > 2.5 && H.still > 2.5 && !H.down && !finger && LIST.includes(cur.id) && (!S.tip || tip.turns && tip.quiet)) { lifted = way.lift(LIFT); tip.pause(1.7); }   // first the hand on the thing, then the way on
}
// ---- the fingertip on the picture (ghost.js): it shows the step to whoever does nothing. Gone at the first touch, back when nothing has happened for a while
const tip = ghost(), FIRST = .9, AFTER = 1.2, AGAIN = 5; let age = 0, still_ = 0, touched = false, was = false, roam = 0, block = null;   // s: after a step has begun by itself; after the hand that brought it has gone; after a hand that did not find it. age: of the step. still_: without a hand. roam: px a mouse has gone where moving is the trick
const letters = () => { const q = [eName, eLine, eStep, eOpen, eHow].filter((e) => !e.hidden && e.textContent).map((e) => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect(); }).filter((b) => b.width), b = eWords.getBoundingClientRect(); return q.length ? [Math.min(...q.map((b) => b.left)), b.top, Math.max(...q.map((b) => b.right))] : [b.left, b.top, b.right]; };   // where the words really stand; their box is much wider in a large window
const begin_ = () => { age = still_ = roam = 0; touched = false; was = S.hand.down; tip.off(); S.tip = null; };
function point(dt) {
  const H = S.hand, a = cur.a, own = !busy && !fading && !lull && !veil && !way.moving && !way.melts && !a.extra?.on; if (!own) { tip.off(); return void (S.tip = null); } let h = null; if (doing !== null && a.hintAt) try { h = a.hintAt(S, doing); } catch (e) { console.error(cur.id, e); a.hintAt = null; }
  age += dt; if (H.down && !was) touched = true; was = H.down; still_ = H.down || finger ? 0 : still_ + dt; if (h?.move && !H.down) { roam += Math.hypot(H.dx * innerWidth, H.dy * innerHeight); if (roam > 140) { roam = still_ = 0; touched = true; } }
  if (!S.tip) block = null; const w = S.canvas.clientWidth, t = S.canvas.clientHeight, show = still_ > (touched ? AGAIN : still_ < age ? AFTER : FIRST); if (h && show && !block) block = letters(); S.tip = tip.frame(dt, h, show, [w, t], block, calm.matches); if (S.tip) S.tip.box = [w, t];
}
addEventListener("pointerdown", (e) => { if (view === "act" && !word(e)) { touched = true; still_ = 0; } }, { passive: true, capture: true });
let lifted = false; const LIFT = 46;   // the first picture rises once by so many px and settles
const dead = () => calm.matches || broken; let broken = false, tired = false, keeping = false;   // tired: the films did not come in time, the plain list does without them   // keeping: it has begun by itself, and the word that keeps the page still stands there

// ---- the play: the ink on the page. dir 1 eats, -1 goes home
const P = { play: null, s: 0, dir: 1, pace: 1, push: 0, from: 0, since: 0, leap: false, out: 0, late: 0, sea: 0, due: false }, lean = { x: 0, v: 0 };   // leap: Next was pressed, the light of the opening goes out and the act comes. out: how far it has gone. late: seconds the act keeps us waiting; then the sea comes back out of the black (sea), until the act is there (due)
let held = false, moved = false; const hollow = seaHand();
const wet = (on) => { if (on) getSelection()?.removeAllRanges(); if (on && !root.classList.contains("wet")) { const bar = innerWidth - root.clientWidth, l = Math.min(bar, Math.max(0, page.getBoundingClientRect().left)); root.style.padding = bar > 0 ? `0 ${bar - l}px 0 ${l}px` : ""; } if (!on) root.style.padding = ""; root.classList.toggle("wet", on); if (!on) { root.classList.remove("gone", "act", "play", "dark", "full"); page.style.transform = canvas.style.opacity = canvas.style.transition = ""; } };
const fold = () => box.classList.remove("open");   // the crowd's whole list: it goes with its act
const shut = (on) => { for (const q of ["#sheet", "#works"]) $(q).inert = on; };
const bars = document.querySelector("meta[name=theme-color]"), light = bars.content, floor = Object.assign(document.createElement("div"), { id: "floor" }), tint = (dark) => { const c = dark ? "#000000" : light; if (bars.content !== c) bars.content = c; if (!dark) floor.remove(); else if (!floor.isConnected) document.body.append(floor); };   // the bars of a phone's browser go with it
const cap = () => Math.min(2, devicePixelRatio || 1);
let dozed = [];   // films that ran without sound when the drawing stopped: they stop with it, and go on with the next hand
const rests = () => view === "act" && (all.open || !way.plays);   // a glimpse or the list covers the picture: nothing is drawn under it
function wake() { if (!tick && !document.hidden && !rests()) { dozed.splice(0).forEach((f) => S?.films.includes(f) && f.play()); last = 0; tick = requestAnimationFrame(loop); } }

function playStep(dt) {
  const p = P.play, end = p.end;
  if (P.dir > 0) {
    P.push *= Math.exp(-dt * 2.4); const want = held && !moved ? 0 : 1 + P.push; P.pace += (want - P.pace) * (1 - Math.exp(-dt * (held ? 9 : 5)));
    P.s = clamp(P.s + P.pace * dt * (p.rate?.(P.s) || 1), 0, end); if (keeping && (P.s > KEEP || P.leap)) { keeping = false; words(); } if (P.s <= 0 && P.pace < 0) return home();
    if (P.leap) { if (P.s < p.fade + .06) P.push = 5; else P.out = Math.min(1, P.out + dt / .26); }
    if ((P.s >= end || P.out === 1) && !busy) arrive();
    const was = P.late; P.late = busy ? P.late + dt : 0; if (was <= LONG && P.late > LONG) words(); if (P.late > .3 && !P.due) P.s = end;
  } else { P.since += dt; const u = clamp(P.since / P.dur), e = u * u * (3 - 2 * u); P.s = P.from * Math.pow(1 - e, p === PLAYS.long ? 1.45 : 1.1); if (u >= 1) return home(); }
  const E = laid().E; spring(lean, ptr.on && P.dir > 0 ? 1 : 0, dt, 60, 9); ptr.wz = E * .95 * lean.x;
  sea.hand = hollow({ hand: { x: ptr.x, y: ptr.y, down: held }, w: canvas.clientWidth, h: canvas.clientHeight, dt });   // the hollow under the hand: one memory with the acts
  sea.night = target.id === "film" && P.dir > 0 ? clamp((P.s - end + .55) / .5) : 0;   // a film begins behind closed lips: in black
  P.sea = clamp(P.sea + (P.dir > 0 && P.late > .3 && !P.due ? dt : -dt) / .35);
  if (P.dir < 0) P.out = Math.max(0, P.out - dt / .26); sea.night = Math.max(sea.night, P.out) * (1 - P.sea); const black = P.s > p.dark || P.out > .5;
  root.classList.toggle("dark", black); const c = paint(p, P.s, T, scale); tint(black && (P.dir > 0 || c.deep > .5)); edge.style.setProperty("--veil", 1 - c.deep); if (ptr.on) follow(c, dt);
}
const start = (play, s, dir) => { Object.assign(P, { play, s, dir, pace: dir > 0 ? .4 : 0, push: 0, leap: false, out: 0, late: 0, sea: 0, due: false, from: s, since: 0, dur: play === PLAYS.long ? 1 + s * .1 : play.end * .95 }); view = "play"; wet(true); words(); wake(); };

// the name in the tab, and the address a phone hands on when somebody shares: in an act its own small page with its own picture (s/<id>.html)
const canon = document.querySelector("link[rel=canonical]"), own = canon?.href, title = document.title;
const signed = (id, name) => { document.title = id ? name + (lang === "ar" ? "، " : ", ") + title : title; if (canon) canon.href = id && document.getElementById("a-" + id) ? new URL(`s/${id}${lang === "ar" ? "-ar" : ""}.html`, own).href : id && ASIDE.includes(id) ? location.href : own; };

// ---- the page is the page again, to the pixel
function home(away) {   // away: the browser leaves for another page, the history is not ours now
  const by = opener; cancelAnimationFrame(tick); tick = 0; turn++; way.clear(true); all.hide(); asleep = []; finger = null; if (up && away !== true) lands(() => scrollTo({ top: 0, behavior: "instant" })); up = linked = false; silent(); lull = null; fold(); box.replaceChildren(); view = "page"; busy = opening = led = keeping = false; plate.hidden = true; tint(false); shut(false); opener = null; wet(false); if (S) { S.fade = 1; S.hurry = false; } words(); signed(); if (keyed) (by || hGo).focus?.({ preventScroll: true });
  const deep = history.state?.ink || 0; if (away === true) ; else if (deep) { quiet = true; history.go(-deep); } else if (location.hash) bare();
  kept = null; for (const id of Object.keys(shelf)) if (id !== LIST[0]) unload(id); cur = null; hush(true); measure();   // the window may have changed while the ink was there
}
let landing = null; const lands = (f) => { landing = f; f(); };   // where the page stands when it is back. A browser that goes back in its history may scroll to where it was all the same: so once more after that
const bare = () => history.replaceState(null, "", location.pathname + location.search);
const spare = () => { if (!player?.primed) return; try { player.primed.free(); } catch {} player.primed = null; };   // a film begun inside a tap that never came on
const silent = () => { S?.films.slice().forEach((f) => f.stop()); paused = []; spare(); };   // nothing of ours goes on playing under the page
let up = false, linked = false;   // up: the way back ends at the top of the CV, where the name and the address stand. linked: opened by an address, so this visitor has not seen the page yet
function back(stay) {   // My CV, or Esc, from anywhere. Twice: at once. stay: the browser's own Back leads to the very place where one had been
  stopWaiting(); asked = true; if (view === "page") return; if (view === "none") return home(); stir(); up = linked || stay !== true && view === "act"; if (view === "play") return P.dir < 0 ? home() : (Object.assign(P, { dir: -1, leap: false, from: P.s, since: 0, dur: P.play === PLAYS.long ? 1 + P.s * .1 : 1.4 }), words());
  if (fading) return home(); fold(); turn++; if (!way.plays) return out(); way.clear(); fading = 1e-6; busy = true; hush(); edge.hidden = true;
}
async function fromAbove() {
  fading = 0; silent(); shut(false); if (up) scrollTo({ top: 0, behavior: "instant" }); const L = laid(); let fits = L && !stale && !L.old && L.top === scrollY;
  if (!fits && scrollY < page.offsetHeight - innerHeight * .4) { view = "none"; stale = false; fits = await Promise.race([layout(null).catch(() => false), nap(500)]); if (view !== "none") return; }   // the page stands otherwise now: its letters are measured again, in the dark
  if (!fits) { view = "none"; canvas.style.transition = "opacity .45s linear"; root.classList.remove("gone", "act", "dark"); tint(false); canvas.style.opacity = 0; return setTimeout(() => view === "none" && home(), 460); }
  start(PLAYS.home, PLAYS.home.end, -1); if (S) S.fade = 1;
}

// ---- from the page into the ink. word: the link that was pressed. id: where it leads
async function begin(to = null, word = null, push = true) {   // to: an address read by read(), or an act's name
  if (opening || view !== "page") return; stopWaiting(); keeping = false; asked = opening = true; if (dead() || !(await ready())) { opening = false; broken ||= !machine(); if (word && push && !calm.matches) plain.open(to?.film) || (location.href = word.href); return words(); }
  opener = word || document.activeElement?.closest?.("#page a") || null; word?.classList.add("swell"); if (!word) scrollTo(0, 0); else { const b = word.getBoundingClientRect(); if (b.top < 0 || b.bottom > innerHeight - 60) word.scrollIntoView({ block: "center" }); }   // opened by its address: the ink starts from a word that is in the window
  const L = laid(); if (!L || stale || L.old || L.word !== word || L.top !== scrollY) { stale = false; if (!(await layout(word).catch((e) => console.error(e)))) return void (opening = false, word?.classList.remove("swell")); }
  target = typeof to === "string" ? read(to) : to || read(LIST[0]); stage(); room(target.id); load(target.id); sea.night = 0; scale = Math.min(scale || cap(), cap()); idle = 0; ptr.wz = 0; lean.x = lean.v = 0;
  if (push && !location.hash) { history.scrollRestoration = "manual"; history.pushState({ ink: 1 }, "", tag(target)); } if (history.state?.all) history.replaceState({ ...history.state, all: 0 }, ""); start(word ? PLAYS.short : PLAYS.long, word ? .04 : 0, 1); opening = false; setTimeout(() => word?.classList.remove("swell"), 300);
}
// from the list further down, where the ink has no word to come out of: the light goes out, the film begins. When it does not come at once, the list stays a moment longer and the sea rises over it, with the way back. On the way back the list lies there again
async function plunge(to, a) {
  if (opening || view !== "page") return; stopWaiting(); asked = opening = true; if (!(await ready())) return void (opening = false, broken = true, plain.open(to.film) || (location.href = a.href)); opener = a; target = to; stage(); room(to.id); const act = load(to.id); scale = Math.min(scale || cap(), cap()); idle = 0; const quick = await Promise.race([act.then(() => true), nap(300)]);
  history.scrollRestoration = "manual"; history.pushState({ ink: 1 }, "", tag(to)); wet(true); const here = cur = { id: to.id, film: to.film, a: { words: { en: ["", ""], ar: ["", ""] }, plain: true, test: () => ({}), frame() {}, async leave() {} } }; view = "act"; busy = true; opening = led = false; fit(); S.time = T; S.fade = 0; S.finish(); ptrToHand(); const come = quick ? act.then((a) => [a]) : tide(act, 0);
  canvas.style.opacity = 0; canvas.offsetWidth; canvas.style.transition = "opacity .35s linear"; canvas.style.opacity = 1; wake(); await nap(380); if (cur !== here || view !== "act") return; canvas.style.transition = canvas.style.opacity = ""; if (fading) return; root.classList.add("gone"); shut(true); words();
  const [got] = await come; if (cur !== here || view !== "act" || fading) return; busy = false; if (!got) return plainly(to); S.fade = 0; show(to, got, "page"); dim(1, .35); follow1();
}
let target = read(LIST[0]), fading = 0;

// ---- the acts. At most two on the card
const shelf = {}; let line = Promise.resolve();
const reel = Object.assign(document.createElement("div"), { id: "reel", ariaHidden: "true" }); document.body.append(reel); window.CV_AT = "./";   // where home finds this page
function stage() {
  if (S) return S; const G = machine(); if (!G) return null; S = createStage(canvas, { lang, high: () => (root.classList.contains("full") ? 0 : gauge.clientHeight) }); rested = { foot: S.foot, glow: S.glow, grain: S.grain }; G.vao = G.gl.getParameter(G.gl.VERTEX_ARRAY_BINDING);
  const film = S.film, picture = S.picture, by = (u) => u.replace(/^pictures\//, "acts/pictures/"); S.picture = (u, ...x) => picture(by(u), ...x);   // an act names its pictures as they lie beside it
  const own = S; S.films = []; S.film = (url) => { const f = film(by(url)), { free, play, stop } = f; f.play = () => (document.hidden ? void (paused.includes(f) || paused.push(f)) : play()); f.stop = () => { paused = paused.filter((x) => x !== f); stop(); }; own.films.push(f); reel.append(f.el); f.free = () => { own.films = own.films.filter((x) => x !== f); try { free.call(f); } finally { f.el.remove(); } }; return f; };   // an iPhone does not load a video that is not in the page. In a hidden tab nothing starts: it waits for the visitor
  Object.assign(S, { say: (t) => { told = t; words(); }, step: (n) => { eStep.classList.remove("got"); if (doing === n) return; doing = n; fresh = S.hand.down; begin_(); words(); }, knob, box, go, words, mark: (door) => { if (view === "act" && cur.id === "films") history.replaceState({ ...history.state, door }, ""); }, loud: () => !off, mute: () => eSound.hidden || eSound.click(), quiet: (on) => edge.classList.toggle("quiet", !!on), at: (hash, name) => { const to = read(hash); if (!to.ok || view !== "act" || to.id !== cur.id) return; cur.film = to.film; history.replaceState(history.state, "", hash); signed(cur.id, name); words(); }, home: (whole) => { if (view !== "act" || fading) return; up = true; if (whole) return home(); fading = 1.1; S.fade = 0; busy = true; hush(); edge.hidden = true; } }); fit(); return S;   // home: the last act has ended. whole: its last picture is this very page, only the canvas goes; otherwise it ended in black, and the return follows
}
const gauge = Object.assign(document.createElement("div"), { id: "gauge" }); document.body.append(gauge);   // as high as the picture of an act (page.css, --pic)
const whole = (id) => ["home", "films", "film"].includes(id), room = (id) => { root.classList.toggle("full", whole(id)); return S && fit(); };   // the last act ends in the picture of the page, a film knows the window itself: both keep all of it
const fit = () => { S.scale = scale / cap() || 1; S.last = !root.classList.contains("full") && gauge.clientHeight < innerHeight - 2 ? 0 : .13; return S.size(); };
const made = {}, size = () => S.w + "x" + S.h, suit = (id, a) => { if (made[id] === size()) return; made[id] = size(); a.size?.(S); };   // an act is prepared before it is seen, and the window can change in between: it is made to fit before it shows
function load(id) {   // one after the other: what is thrown out and what comes in never overlap. Whatever was only passed by is not made at all
  if (shelf[id]) return shelf[id]; const own = shelf[id] = line = line.then(async () => { if (shelf[id] !== own) return null; let a, going, on, late; try { await Promise.race([going = (async () => { a = (await import(`./acts/works/${id}.js`)).default; a.card ??= { steps: a.steps, open: a.open, closes: a.closes }; on = stage();   /* read before it plays: an act may keep something of its own under these names */ const n = size(); await a.load(S); made[id] = n; })(), nap(ASIDE.includes(id) ? 6000 : 15000).then(() => { late = true; throw new Error("it does not come"); })]); return a; } catch (e) { console.error(id, e); if (shelf[id] === own) delete shelf[id]; try { S?.gl.pixelStorei(S.gl.UNPACK_FLIP_Y_WEBGL, false); a?.free(S); } catch {} going.catch(() => {}).then(() => { if (late && a) line = line.then(() => { if (!shelf[id]) try { delete made[id]; a.free(on); } catch {} }); }); return null; } }); return own;   // what half a load left on the card goes too, and the switch that turns pictures round, or the writing of the next act stands on its head. late: it was given up but goes on making; what it still makes goes when it has ended
}
// the films did not come (their list or their pictures are missing, or the line is too slow): say so, and lay the plain list there. It needs neither
function plainly(to) {
  const li = document.createElement("li"), at = to.id === "film" && document.getElementById("film=" + to.film) || $("#films li"); tired = true; up = false; home(); $("#slow")?.remove(); li.id = "slow"; li.setAttribute("role", "status"); at.before(li);
  li.textContent = lang === "ar" ? "الأفلام بطيئة اليوم." : "The films are slow today."; lands(() => li.scrollIntoView({ block: to.id === "film" ? "center" : "start", behavior: "instant" }));
}
function unload(id) { const p = shelf[id]; if (!p) return; delete shelf[id]; line = line.then(async () => { const a = await p; if (a) { try { a.free(S); } catch (e) { console.error(id, e); } delete made[id]; mute(id); } }); }
function show(to, a, from) {   // the act takes the canvas
  plate.hidden = true; if (beside(to)) { tired = false; $("#slow")?.remove(); } cur = { id: to.id, film: to.film, a }; view = "act"; told = null; doing = since = 0; late = fresh = false; begin_(); eStep.textContent = eOpen.textContent = ""; eStep.classList.remove("got"); tint(true); root.classList.add("gone"); shut(true); fold(); box.replaceChildren(); edge.classList.remove("quiet"); a.html?.(box, lang, S.say); machine().sleep(); S.time = T; ptrToHand(); suit(to.id, a); a.enter(S, { film: to.film, from }); settled();
}
const ptrToHand = () => Object.assign(S.hand, { x: ptr.x, y: ptr.y, down: false, held: 0, v: 0, dx: 0, dy: 0 });
function settled() {   // words, sound, address and the shelf after a change
  voice(); words(); tellSound(); film(); signed(cur.id, (cur.a.words[lang] || cur.a.words.en)[0]); if (!led && location.hash !== tag(cur)) history.replaceState(history.state, "", tag(cur));   // led: the visitor has gone on in the browser's own history meanwhile, that address is his
  const id = cur.id, n = kept || beside(cur) ? null : LIST[LIST.indexOf(id) + 1]; if (linked || n === "home" || id === "home") scrollTo({ top: 0, behavior: "instant" });   // unseen under the act: the last act ends in the picture of the page from its top
  for (const k of Object.keys(shelf)) if (k !== id && k !== n && k !== kept?.id) unload(k); clearTimeout(ahead); ahead = setTimeout(function more() { if (cur?.id !== id || view !== "act" || kept) return; if (S.hand.down || finger || way.moving || way.melts) return void (ahead = setTimeout(more, 200)); if (n && n !== CV) load(n); }, 400); glances();
}
const glances = () => { if (!LIST.includes(cur.id)) return; const i = LIST.indexOf(cur.id); still(() => { if (cur && view === "act" && !way.moving && !finger) way.ready([cur.id, near(cur.id, 1), LIST[i + 2], near(cur.id, -1)].filter(Boolean)); all.build(); }); };   // the stills of the next two and the last one are there before a finger asks
let ahead = 0, player = null;
const film = () => player || import("./acts/works/film.js").then((m) => { player = m.default; player.ready(); }).catch(() => {});   // knows the films, so that one can start inside a tap
function bless(to) {   // a film pressed on the page: this very tap unlocks it, but it waits in silence until the ink is through
  if (to.id !== "film" || !player || !S) return; player.prime(S, to.film); const t = player.primed; if (!t) return; t.el.muted = true; t.el.addEventListener("playing", () => { if (view !== "act" && player.primed === t) { t.stop(); t.el.currentTime = 0; } }, { once: true });
}
async function arrive() {   // the play is over, the sea lies there: the act comes out of it
  busy = true; let want, to, a; do { want = to = target; a = await load(to.id); while (!a && !beside(to) && LIST.indexOf(to.id) + 1 < LIST.length) { to = read(LIST[LIST.indexOf(to.id) + 1]); a = await load(to.id); } if (P.sea && (P.out || to.id === "film") && view === "play" && P.dir > 0) { P.due = true; await nap(380); P.due = false; P.late = 0; } } while (target !== want && view === "play" && P.dir > 0);
  if (view !== "play" || P.dir < 0) return void (busy = false); busy = false; if (!a) return beside(to) ? plainly(to) : back();
  const dark = P.out > 0, was = canvas.clientHeight; room(to.id); S.fade = dark ? 0 : 1; show(to, a, "page"); if (dark) dim(1, .35); else settle(was / canvas.clientHeight); follow1();
}
function settle(k) { if (k > 1.004 && k < 1.6) canvas.animate([{ scale: k }, { scale: 1 }], { duration: 1100, easing: "cubic-bezier(.35, 0, .15, 1)" }); }   // the sea of the fall fills the whole window, that of the act may stand a little smaller: seen from the first at the same size, then it moves back while the thing rises
async function step(d) {   // Next, back
  stir(); if (all.open) return;
  if (view === "play" && P.dir > 0) { if (d < 0) return back(); const n = LIST[LIST.indexOf(target.id) + 1]; learnt(); if (!P.leap) P.leap = true; else if (n && !beside(target)) target = read(n); return; }   // the first press ends the opening, the second is already the work after it
  if (view !== "act" || fading || busy && !way.moving) return; if (beside(cur)) { if (d > 0) cur.a.next?.(S); return; }
  fold(); way.turn(d);
}

// ---- the way under the hand (way.js). While it moves, `busy` holds everything else; `leave()` of an act is never called here: a late one would darken the act that comes
const CV = "cv", near = (id, d) => { const at = LIST.indexOf(id); return d > 0 ? (at < 0 ? LIST[0] : LIST[at + 1] ?? null) : at > 0 ? LIST[at - 1] : CV; };   // before the first stands the CV; after the last the last one closes by itself
let turn = 0;   // whoever waits for something looks whether it is still the same turn
const way = sheets({ live: () => [canvas, plate, eWords], now: () => cur?.id, near, order: (id) => LIST.indexOf(id), lang, cv: ePage.textContent, on: {
  leave(to, d, named) { turn++; busy = true; learnt(); fold(); edge.classList.remove("quiet"); hush(); queueMicrotask(sign); if (S) S.hurry = false; if (named) early(to); },   // named: pressed in the list or at the edge, so nobody only passes by here
  covered() { const on = playing(); on.forEach((f) => f.stop()); eStep.classList.remove("got"); eSound.hidden = true; },   // the act that was left is out of sight: it stands still, and nothing of it sounds
  stay() { if (cur && view === "act" && !fading) { const was = busy; busy = false; if (was) voice(); sign(); stir(); follow1(); } },
  land: (id, d) => { if (!all.open) void land(id, d); },   // a sheet that arrives under the list waits; shutAll settles it
  edge(d) { if (d > 0 && !way.moving && view === "act" && !busy) close(); },
} });
function early(id) { if (!S || shelf[id] || !LIST.includes(id)) return; for (const k of Object.keys(shelf)) if (k !== cur.id && k !== kept?.id) unload(k); load(id); }   // half a second won: it is made while its sheet still moves
const playing = () => S?.films.filter((f) => !f.whole && (!f.el.paused || paused.includes(f))) || [];
async function close() { const old = cur; busy = true; hush(); await Promise.race([old.a.leave(S), nap(3000)]); if (cur === old && view === "act") { S.fade = 0; up = true; fromAbove(); } }   // the last act ends in the picture of the page
async function land(id, d) {   // the glimpse of it stands over everything: what was there goes, this one comes, and then the glimpse melts into it
  const mine = ++turn, on = () => mine === turn && view === "act" && !fading; busy = true; sign(); if (id === CV) return out();
  if (!shelf[id]) { await nap(110); if (!on()) return; } for (const k of Object.keys(shelf)) if (k !== id && k !== cur.id && k !== kept?.id) unload(k);   // never three on the card. Whoever only passes loads nothing
  const slow = setTimeout(() => on() && way.late(LATE[lang][1]), LONG * 1000); if (S) S.hurry = true; let a = await load(id); clearTimeout(slow); if (S && mine === turn) S.hurry = false; if (!on()) return;   // hurry: the glimpse covers the picture, no act needs its time now (lens-a.js)
  if (!a) { const to = near(id, d || 1); return to && to !== CV ? way.turn(d || 1) : back(); }   // it does not come at all: the one after it
  const old = cur; busy = false; veil = null; room(id); S.fade = 1; S.foot = rested.foot; S.glow = rested.glow; S.grain = rested.grain; edge.classList.add("turning"); way.play(); show(read(id), a, old.id); idle = 0; wake();
  await frame(); await frame(); edge.classList.remove("turning"); if (cur?.a === a && way.melts) way.melt(eName, eLine); follow1();
}
const frame = () => new Promise((r) => { const t = setTimeout(r, 120); requestAnimationFrame(() => { clearTimeout(t); r(); }); });
function out() { up = true; S.fade = 0; fading = 1.1; busy = true; hush(); edge.hidden = true; way.clear(true); wake(); }   // back over the first one: the page
let rested = { foot: 0, glow: .16, grain: .022 };   // how the stage is for an act that sets nothing

// ---- all of them. It has a place of its own in the history: the browser's Back closes it first
const all = list({ box: $("#all"), ids: () => LIST.filter((id) => id !== "home"), lang, rtl, on: { pick: (id) => pick(id) } }), line24 = rail($("#e-rail"), () => LIST.filter((id) => id !== "home"), lang, (id) => { if (view === "act" && !fading && (!busy || way.moving)) { stir(); fold(); way.jump(id); } });
let popped = null, asleep = [];
function openAll(push = true) {
  if (all.open || view !== "act" || fading || beside(cur) || busy && !way.moving) return; if (way.moving) turn++; if (push) history.pushState({ ink: (history.state?.ink || 0) + 1, all: 1 }, "", location.hash || tag(cur));
  finger = null; S.hand.down = false; asleep = playing(); asleep.forEach((f) => f.stop()); hush(); all.show(way.id === CV || way.id === "home" ? cur.id : way.id); if (way.held) way.drop(0, 0);   // the finger that held a sheet has let go of it
}
const pop = () => new Promise((r) => { if (!history.state?.all) return r(); const t = setTimeout(() => popped?.(), 500); popped = () => { popped = null; clearTimeout(t); r(); }; history.back(); });
async function shutAll(own = true) {   // the act goes on where it stood
  if (!all.open) return; all.hide(); if (way.plays) { asleep.splice(0).forEach((f) => S?.films.includes(f) && f.play()); voice(); } stir(); if (keyed) eAll.focus({ preventScroll: true }); if (own) await pop(); if (way.moving && !way.runs && !way.held && !all.open && view === "act" && !fading) way.settle();
}
async function pick(id) {
  learnt(); if (id === cur.id && way.plays) return shutAll(); const mine = turn + 1; asleep = []; way.stand(id); all.into(id, way.pane(id)); await pop(); if (turn === mine && view === "act" && !fading) way.settle();
}
eAll.addEventListener("click", () => openAll()); const atOnce = (e, f) => { let y = null; e.addEventListener("click", () => all.open && f()); e.addEventListener("pointerdown", (q) => { y = q.clientY; }); e.addEventListener("pointerup", (q) => { if (q.pointerType !== "mouse" && y !== null && Math.abs(q.clientY - y) < 12 && all.open) f(); y = null; }); };   // while the list still rolls on, a phone takes the first tap only to stop it, and no click comes
atOnce($("#l-close"), () => shutAll()); atOnce($("#l-cv"), () => { all.hide(); back(); });

// ---- a film or the wall that keeps us waiting. Never a black picture: what was there goes on, or, when it is gone already, the sea comes; and there is always a word to press. wait: null, the old one goes on; else so many ms until the sea. -> the act (undefined: the visitor has gone back meanwhile), and whether the sea was there
const LONG = 4, LATE = { en: ["", "On its way. The connection is slow."], ar: ["", "في الطريق إليك. الاتصال بطيء."] }; const HUSHED = { en: ["", ""], ar: ["", ""] }; let lull = null, turnBack = null;
async function tide(p, wait) {
  let got, there = false; const from = cur, own = S, on = () => S === own && cur === from && view === "act" && !fading, come = Promise.race([p.then((a) => { got = a; }), new Promise((r) => { turnBack = r; })]).then(() => { there = true; }); if (wait !== 0) await Promise.race([come, nap(wait ?? 1000)]);
  if (there || !on()) { await come; return [got, false]; }
  const sea = wait !== null, r = Object.create(rest), mine = { words: HUSHED, frame: sea ? (s) => r.frame(s) : (...x) => from.a.frame(...x) }; if (sea) await r.load(S); lull = mine; setTimeout(() => { if (lull === mine) { mine.words = LATE; words(); } }, (LONG - 1) * 1000); edge.classList.remove("turning"); words(); if (sea) { S.fade = wait ? 0 : 1; if (wait) dim(1, .35); }
  await come; if (sea && on()) await Promise.race([dim(0, .2), nap(500)]); if (lull === mine) lull = null; if (r.p) own.gl.deleteProgram(r.p.p); return [got, sea];
}

// ---- beside the row. The place you leave is stopped and kept as it is; the browser's own back is the way back
let kept = null, veil = null, led = false;
const dim = (to, t = .25) => new Promise((done) => { veil = { to, t, done }; wake(); });
function go(href) {
  href = inner(href); stir();
  if (href[0] !== "#") return void (location.href = href); const to = read(href); if (!to.ok || view !== "act" || busy || fading || tag(cur) === tag(to)) return;
  if (to.id === "film") player?.prime(S, to.film);   // inside the tap itself: only then an iPhone lets it sound
  if (cur.id === "film" && to.id === "films") { to.film = cur.film; if (kept?.id === "films") { kept.film = cur.film; return void history.back(); } history.replaceState(history.state, "", "#films"); return void aside(to, false); }   // the film is over: the wall, at its slit
  if (KNOWN.has(to.id) && !beside(cur) && LIST.includes(to.id)) return way.jump(to.id);
  if (KNOWN.has(to.id)) { history.replaceState(history.state, "", tag(to)); return void aside(to, false); }
  history.pushState({ ink: (history.state?.ink || 0) + 1 }, "", tag(to)); aside(to, true);
}
async function aside(to, keep) {   // keep: forwards, the old place waits. Otherwise the old one is let go; when it was kept before, it goes on where it stood
  stir();
  const old = cur; busy = true; edge.classList.add("turning"); hush(); const gone = () => keep && led && tag(read(location.hash)) === tag(old); let a, sea = false; if (keep) { if (kept && kept.id !== to.id) { unload(kept.id); kept = null; } [a] = await tide(load(to.id), null); if (cur !== old || view !== "act" || fading) return; edge.classList.add("turning"); if (!a && !gone()) return beside(to) ? plainly(to) : back(); }   // the old place goes on until the new one is ready
  if (gone()) ; else if (beside(old) && !keep) await Promise.race([old.a.leave(S), nap(3200)]); else if (to.id === "film" && old.a.through) await Promise.race([old.a.through(S, to.film), nap(1600)]); else await dim(0); if (cur !== old || view !== "act" || fading) return;
  let was = !keep && kept?.id === to.id ? kept : null; const on = S.films.filter((f) => !f.whole && (!f.el.paused || paused.includes(f))); on.forEach((f) => f.stop());
  if (keep) kept = { ...old, on, time: S.time, told, doing }; else { if (!was && kept) unload(kept.id); kept = null; }
  if (!keep) [a, sea] = await tide(load(to.id), 300); if (cur !== old || view !== "act" || fading) return; busy = false; edge.classList.remove("turning"); if (!a && !gone()) return beside(to) ? plainly(to) : back(); S.fade = keep && to.id === "film" && old.a.through ? 1 : 0;
  if (gone()) { spare(); was = kept; kept = null; a = old.a; if (old.id === "films") was.film = to.film; S.fade = 0; }   // back was pressed while the door opened: it closes again, nothing has begun
  room(was ? was.id : to.id);
  if (was) { T = S.time = was.time; cur = { id: was.id, film: was.film, a }; told = was.told ?? null; doing = was.doing ?? 0; late = false; since = 0; begin_(); eStep.textContent = eOpen.textContent = ""; box.replaceChildren(); edge.classList.remove("quiet"); a.html?.(box, lang, S.say); suit(was.id, a); ptrToHand(); if (was.id === "films") a.enter(S, { film: was.film, from: old.id }); was.on.forEach((f) => f.play()); settled(); } else show(to, a, old.id);
  dim(1, .35); follow1();
}
function follow1() {   // the browser's buttons were pressed while something was still turning
  const to = read(location.hash); if (view === "act" && !busy && !fading) { led = false; if (!location.hash) back(true); else if (to.ok && tag(to) !== tag(cur)) aside(to, false); }
}
function actStep(dt) {
  const H = S.hand; S.dt = dt; S.time += dt; if (H.down) H.held += dt; H.still += dt; if (fading) { fading += dt / .34; S.fade = Math.min(S.fade, Math.max(0, 1 - fading)); for (const f of S.films) try { f.el.volume = Math.min(f.el.volume, S.fade); } catch {} } else if (veil) { const v = veil, d = dt / v.t; S.fade = v.to > S.fade ? Math.min(v.to, S.fade + d) : Math.max(v.to, S.fade - d); if (S.fade === v.to) { veil = null; v.done(); } }
  if (off) for (const f of S.films) if (!f.el.muted) { f.hushed = true; f.el.muted = true; }   // an iPhone does not let a page turn a film down, only silence it
  guide(dt); tellSound();   // a film opened from the page sounds before a hand has touched the act, and one that does not come has no sound
  (lull || cur.a).frame(S, S.time, dt); point(dt); H.v *= Math.exp(-dt * 8); H.dx = H.dy = 0; S.finish(); if (fading >= 1.05) fromAbove();
}

// ---- one clock
let slow = 0, fast = 0, skip = 0, mean = .0167, held30 = false;
function govern(dt) {   // sharpness follows the measured time of a frame
  if (dt > .4 || view === "none") return; dt = Math.min(dt, .045); mean += (dt - mean) * .1; slow = dt > (held30 ? .04 : .0195) ? slow + dt : Math.max(0, slow - dt * 2); fast = dt < .0175 ? fast + dt : 0; const min = cap() * .5; if (held30 && fast > 2) held30 = false;
  if (slow > .5 && !held30 && skip > 1 && skip < 4 && mean > .031 && mean < .0355) { held30 = true; scale = Math.min(cap(), scale / .85 / .85); slow = fast = 0; if (view === "act" && fit()) suit(cur.id, cur.a); return; }   // two steps down and still 30 a second to the hair: a phone saving its battery, not a slow card. Sharp again
  if (slow > .5 && scale > min) { scale = Math.max(min, scale * .85); slow = fast = 0; skip++; } else if (fast > 6 && skip < 3 && scale < cap()) { scale = Math.min(cap(), scale / .85); fast = 0; } else return;
  if (view === "act" && fit()) suit(cur.id, cur.a);
}
function loop(now) {
  tick = 0; if (rests()) return; if (!last) last = now - 16; const raw = (now - last) / 1000, dt = Math.min(.05, raw); last = now; if (raw > .12) jam = now; T += dt; idle += dt; govern(raw);
  if (view === "play") playStep(dt); else if (view === "act") actStep(dt); else return;
  if (view !== "page" && !tick && !(view === "act" && idle > (cur.id === "sleeper" ? STILL : IDLE) && !S.films.some((f) => !f.el.paused && (f.whole || !f.el.muted)))) tick = requestAnimationFrame(loop); else if (view === "act" && !tick) { dozed = S.films.filter((f) => !f.el.paused); dozed.forEach((f) => f.stop()); }
}

// ---- the hand. In an act it belongs to the act, as far as the act takes it (acts/README.md, `takes`); the rest of the picture leads on
let at = null, wheel = 0, jam = -1e9, turned = 0, y0 = 0, stale = false, keyed = false, quiet = false;
const stir = () => { idle = 0; if (view === "play" || view === "act") wake(); };
const tell = (type, e) => view === "act" && !fading && !lull && !way.moving && cur.a.hand ? cur.a.hand(S, { type, x: S.hand.x, y: S.hand.y, dx: S.hand.dx, dy: S.hand.dy, v: S.hand.v, key: e.key, event: e }) : undefined;
const spot = (e) => { const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight, a = canvas.width, b = canvas.height, k = Math.max(w / a, h / b); return Math.abs(w / a - h / b) < .004 * k ? [e.clientX / w, e.clientY / h] : [.5 + (e.clientX - w / 2) / (a * k), 1 - (h - e.clientY) / (b * k)]; };   // 0 to 1 of the picture. While an iPhone's bar has just gone, the picture covers more than it was drawn for (page.css)
function place(e) { [ptr.x, ptr.y] = spot(e); ptr.on = 1; if (view !== "act") return; const H = S.hand; if (at) { H.dx = ptr.x - at[0]; H.dy = ptr.y - at[1]; H.v = Math.hypot(H.dx, H.dy) / Math.max(.004, (e.timeStamp - at[2]) / 1000); } at = [ptr.x, ptr.y, e.timeStamp]; H.x = ptr.x; H.y = ptr.y; H.still = 0; }
const word = (e) => e.target.closest?.("a, button, #e-way");
let slide = null, slid = 0; const row = $("#e-way"); row.addEventListener("pointerdown", (e) => { slide = [e.clientX, e.clientY, e.pointerId]; stir(); });   // along the row of the way a finger also leads on aside
addEventListener("pointercancel", (e) => { if (slide?.[2] === e.pointerId) slide = null; });   // the phone took the finger (its own swipe): nothing leads on
addEventListener("pointerup", (e) => { if (slide?.[2] !== e.pointerId) return; const x = (e.clientX - slide[0]) * (rtl ? -1 : 1), y = e.clientY - slide[1]; slide = null; if (Math.max(Math.abs(x), Math.abs(y)) < 34 || !beside(cur) && Math.abs(y) > Math.abs(x)) return; slid = e.timeStamp; step(Math.abs(x) > Math.abs(y) ? (x < 0 ? 1 : -1) : y < 0 ? 1 : -1); });
edge.addEventListener("click", (e) => { if (e.timeStamp - slid < 80) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);   // a flick that began on a word does not press it

// One finger counts. kind: "wait" not decided yet, the act hears nothing of it | "act" it has it | "way" the sheet follows it | "none" two fingers, or a word
let finger = null; const quick = 300;
const doneWith = () => { const c = cur.a.card, s = c?.steps?.[lang] || c?.steps?.en || []; return s.length > 0 && doing !== null && doing >= s.length; };   // the trick is done: from now on every flick leads on
function begun(e) {   // where a finger begins: 2 on the words or the row, 1 where the act wants nothing, 0 the act's own. An act's `thumb`: so many px down into the words, also on the name itself, a thumb is still the act's, when its thing lies right above them
  const b = eWords.getBoundingClientRect(), low = e.clientY - b.top, deep = cur.a.thumb ?? -99, on = edge.contains(e.target), more = cur.a.extra?.on; if (on && (more || low > deep || !eWords.contains(e.target))) return 2; if (!on && (more || box.contains(e.target))) return 0;
  const said = on || low > -8 && (e.clientY > b.bottom || (rtl ? e.clientX > innerWidth - b.width : e.clientX < b.right));
  if (said && low > deep) return 2; if (doneWith()) return said ? 2 : 1;
  try { return cur.a.takes && !cur.a.takes(S, ...spot(e)) ? said ? 2 : 1 : 0; } catch (x) { console.error(cur.id, x); return 0; }
}
function give(f) {   // the act gets its finger: first where it came down, then the rest of its way
  f.kind = "act"; clearTimeout(f.timer); const [first, ...rest] = f.was; f.was = []; at = null; place(first); try { canvas.setPointerCapture?.(f.id); } catch {} S.hand.down = true; S.hand.held = 0; tell("down", first); for (const e of rest) { place(e); tell("move", e); } stir();
}
function touch(e) {   // true: this finger is not the act's (or not yet)
  if (view !== "act" || e.pointerType === "mouse" || fading || beside(cur) || lull) return false;
  if (finger) { if (finger.id === e.pointerId) return true; clearTimeout(finger.timer); if (finger.kind === "way") way.drop(0, 0); else if (finger.kind === "act") return true; finger.kind = "none"; return true; }   // a second finger: nobody flicks with two
  const button = word(e); if (button && !edge.contains(e.target)) return false; const where = way.moving ? 1 : begun(e); if (!where && !button && !busy) { finger = { id: e.pointerId, kind: "act", was: [] }; return false; } if (busy && !way.moving) return true;
  finger = { id: e.pointerId, kind: "wait", where, x: e.clientX, y: e.clientY, was: [e], button: !!button, sheet: way.moving, path: [[e.timeStamp, e.clientY]] }; if (finger.sheet) { turn++; way.grab(); }   // a sheet that still runs is caught
  else if (!button) { const f = finger; f.timer = setTimeout(() => { if (finger === f && f.kind === "wait" && view === "act" && !fading) { give(f); if (ax) sound(); } }, where === 2 ? quick : HOLD); } stir(); return true;
}
function drag(e) {
  const f = finger; if (!f) return false; if (f.id !== e.pointerId) return e.pointerType !== "mouse"; if (f.kind === "act") return false; if (f.kind === "none") return true; const dx = e.clientX - f.x, dy = e.clientY - f.y; f.path.push([e.timeStamp, e.clientY]); if (f.path.length > 40) f.path.shift(); stir();
  if (f.kind === "wait") {
    f.was.push(e); const what = judge(dx, dy); if (!what) return true; clearTimeout(f.timer);
    const own = f.button && !f.where;   // it began on the name, but where the act has something to hold: a stroke is the act's, a tap still opens the name
    if (what === "flick" && !own || f.sheet) { f.kind = "way"; f.from = f.y + clamp(dy, -SLOP, SLOP); f.was = []; if (!f.sheet) way.grab(); way.drag(e.clientY - f.from); } else if (f.button && !own) f.kind = "none"; else { give(f); sound(); } return true;
  }
  way.drag(e.clientY - f.from); return true;
}
function lift(e, gone) {   // gone: the phone has taken the finger away
  const f = finger; if (!f || f.id !== e.pointerId) return false; finger = null; clearTimeout(f.timer); if (f.kind === "act") return false; if (view !== "act" || fading) return true;
  if (f.kind === "way") { slid = e.timeStamp; way.drop(gone ? 0 : e.clientY - f.y, gone ? 0 : pace([...f.path, [e.timeStamp, e.clientY]], e.timeStamp)); return true; }
  if (f.sheet) { way.drop(0, 0); return true; } if (f.kind === "wait" && !f.button && !gone) { give(f); S.hand.down = false; sound(); tell("up", e); } return true;   // a tap: down and up in the real event, or an iPhone opens no film and no sound
}
let fall = null;   // during the fall of the ink a tap or a flick ends it at once: up into the work, down back to the page. A hand that stays holds it, as ever
addEventListener("pointermove", (e) => { if (all.open) return; const led = drag(e); if (led) { [ptr.x, ptr.y] = spot(e); return; } place(e); if (held && Math.hypot(e.movementX || 0, e.movementY || 0) > 3) moved = true; if (view === "act") tell("move", e); stir(); }, { passive: true });
addEventListener("pointerdown", (e) => { keyed = false; if (all.open || touch(e)) return; if (word(e)) return; at = null; place(e); if (view === "act") { canvas.setPointerCapture?.(e.pointerId); S.hand.down = true; S.hand.held = 0; sound(); tell("down", e); } else { held = true; moved = false; fall = view === "play" && P.dir > 0 ? { x: e.clientX, y: e.clientY, t: e.timeStamp } : null; } stir(); }, { passive: true });
for (const k of ["pointerup", "pointercancel"]) addEventListener(k, (e) => {
  if (finger && finger.id !== e.pointerId && e.pointerType !== "mouse") return; const f = fall; fall = null; held = moved = false; if (lift(e, k === "pointercancel")) { if (e.pointerType === "touch") ptr.on = 0; return; } if (S?.hand.down) { S.hand.down = false; sound(); tell("up", e); } if (e.pointerType === "touch") ptr.on = 0;
  if (f && k === "pointerup" && view === "play" && P.dir > 0 && !busy) { const dy = e.clientY - f.y, d = Math.hypot(e.clientX - f.x, dy), ms = Math.max(8, e.timeStamp - f.t); if (d < 12 ? ms < quick : Math.abs(dy) > 24 && Math.abs(dy) / ms > .4) { if (d >= 12 && dy > 0) back(); else if (!P.leap) step(1); } }
}, { passive: true });
addEventListener("blur", () => { held = moved = false; if (S) S.hand.down = false; if (finger) { clearTimeout(finger.timer); if (finger.kind === "way" || finger.sheet) way.drop(0, 0); finger = null; } }); document.addEventListener("pointerleave", () => { ptr.on = 0; });
const hurry = (d) => { P.push = clamp(P.push + d, -7, 4); stir(); };
const push = ear();
addEventListener("wheel", (e) => {
  if (view === "page" || e.ctrlKey || all.open) return; e.preventDefault(); stir(); const d = e.deltaY * (e.deltaMode ? 16 : 1); if (view === "play") return P.dir > 0 && hurry(d / 170);
  if (view !== "act" || tell("wheel", e) === true) { wheel = 0; return; } if (!beside(cur)) { const go = push(d, e.timeStamp, !e.deltaMode && e.wheelDeltaY % 120 !== 0, performance.now() - jam < 200 || !!tick && last > 0 && performance.now() - last > 120); if (go) step(go); return; } if (e.timeStamp - turned < 700 || busy) { wheel = 0; return; } wheel += d; if (Math.abs(wheel) > 110) { turned = e.timeStamp; step(Math.sign(wheel)); wheel = 0; }
}, { passive: false });
addEventListener("touchstart", (e) => { y0 = e.touches[0].clientY; }, { passive: true });
addEventListener("touchmove", (e) => { if (view === "page" || all.open || e.touches.length > 1) return; e.preventDefault(); const y = e.touches[0].clientY; if (Math.abs(y - y0) > 2 && view === "play") { moved = true; if (P.dir > 0) hurry((y0 - y) / 60); } y0 = y; }, { passive: false });
addEventListener("keydown", (e) => {
  keyed = true; if (e.ctrlKey || e.metaKey || e.altKey) { if (/^[fap]$/i.test(e.key) && view !== "page") home(); return; } const on = word(e), go = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1, PageDown: 1, PageUp: -1 }[e.key];
  if (all.open) { if (e.key === "Escape") { e.preventDefault(); shutAll(); } else if (/^Arrow/.test(e.key)) { e.preventDefault(); all.arrow(e.key); } return; }   // the list first, then the act
  if (view === "page") { if (e.key === "Enter" && !on) begin(); return; } if (e.key === "Escape" && view === "act" && !lull && cur.a.extra?.on) { cur.a.extra.press(S); words(); return eMore.focus({ preventScroll: true }); }
  if (e.key === "Escape") return beside(cur) && view === "act" && history.state?.ink && !fading ? history.back() : back(); stir();
  if (view === "act" && !way.moving && cur.a.keys && e.key !== "Tab" && !((e.key === " " || e.key === "Enter") && on) && tell("key", e) === true) { e.preventDefault(); if (cur.a.sound) sound(); return; } if (go) { e.preventDefault(); if (!e.repeat) step(go); return; }
  const press = e.key === " " || e.key === "Enter"; if (press && on) return; if (press || e.key.startsWith("Arrow") || e.key === "Home" || e.key === "End") e.preventDefault();
  if (view === "play") { if (P.dir > 0 && !e.repeat) { if (press) step(1); else if (e.key === "ArrowDown") hurry(1.4); else if (e.key === "ArrowUp") hurry(-2); } return; }
  if (way.moving) return; S.hand.still = still_ = 0; touched = true; /* an arrow is a hand too: the fingertip goes, or it would hold the thing against it */ if (press) { if (e.repeat) return; S.hand.down = true; S.hand.held = 0; sound(); tell("down", e); } else tell("key", e);
});
addEventListener("keyup", (e) => { if ((e.key === " " || e.key === "Enter") && S?.hand.down) { S.hand.down = false; tell("up", e); } });

// ---- the words are buttons
eNext.addEventListener("click", () => step(1)); ePage.addEventListener("click", () => back()); eMore.addEventListener("click", () => { cur?.a.extra?.press(S); words(); });
hGo.addEventListener("click", () => begin()); hStay.addEventListener("click", () => { if (view === "play") return back(); stopWaiting(); asked = true; words(); });
document.addEventListener("click", (e) => { if (view === "page" && (dead() || tired) && !(e.button || e.metaKey || e.ctrlKey || e.shiftKey)) { const a = e.target.closest("a[data-film], a[data-act^='film=']"); if (a && plain.open(a.dataset.film || a.dataset.act.slice(5))) return e.preventDefault(); }   // less motion, no card, or the list of the films did not come: the film alone
  const l = view === "act" && !(e.button || e.metaKey || e.ctrlKey || e.shiftKey) && e.target.closest("a[href]"), h = l && inner(l.getAttribute("href")); if (h && h[0] === "#") { e.preventDefault(); return go(h); }   // a film pressed inside an act, or its name at the edge
  const a = e.target.closest("a[data-act]"); if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || dead()) return; const to = read(a.dataset.act); if (!to.ok) return; e.preventDefault(); if (view === "page") bless(to); if (view === "page") beside(to) && !page.contains(a) ? plunge(to, a) : begin(to, page.contains(a) ? a : wordOf(to)); });
page.addEventListener("pointerover", (e) => { const a = e.target.closest("a[data-act]"); if (a && !dead() && view === "page" && S && read(a.dataset.act).ok) load(read(a.dataset.act).id); }, { passive: true });

// ---- sound: never before a tap inside an act that has some. iPhone unlocks when the finger comes up, so both ends count
let ax = null, vol = null, off = false; const outs = new Map();   // an act's own outlet, as long as it is on the card
function sound() { if (!cur?.a.sound && !S.films.length) return; if (!ax) { try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch {} ax = new (window.AudioContext || window.webkitAudioContext)(); S.audio = ax; S.volume = vol = ax.createGain(); vol.connect(ax.destination); ax.onstatechange = tellSound; } if (ax.state !== "running") ax.resume().catch(() => {}); voice(); tellSound(); }
const heard = () => { const a = view === "act" && cur?.a; return !!a && !!a.sound && !a.asks && (a.audible ?? (ax?.state === "running" || S.films.some((f) => f.hushed || !f.el.muted && !f.el.paused))); };   // audible: a whole film knows it itself. asks: the act's own line is asking for the tap that brings the sound
function tellSound() { const no = !heard(), w = eSound.dataset[off ? "on" : "off"], t = eSound.firstElementChild; if (eSound.hidden !== no) eSound.hidden = no; if (t.textContent !== w) t.textContent = w; }   // the word stands only while something can be heard, and says what a press does
addEventListener("click", () => { if (view === "act" && ax && ax.state !== "running") ax.resume().catch(() => {}); });
function voice() { if (!ax || !cur) return; vol.gain.setTargetAtTime(off ? 0 : .8, ax.currentTime, .02); if (cur.a.sound && !outs.has(cur.id)) { const g = ax.createGain(); g.connect(vol); outs.set(cur.id, g); cur.a.sound(ax, g); } for (const [id, g] of outs) g.gain.setTargetAtTime(id === cur.id ? 1 : 0, ax.currentTime, .03); }
function hush(all) { if (ax) vol.gain.setTargetAtTime(0, ax.currentTime, all ? .02 : .12); if (all) { for (const id of outs.keys()) mute(id); eSound.hidden = true; } }
function mute(id) { outs.get(id)?.disconnect(); outs.delete(id); }
eSound.addEventListener("click", () => { off = !off; for (const f of S.films) if (!off && f.hushed) { f.hushed = false; f.el.muted = false; } tellSound(); voice(); });

// ---- whoever wants the page gets the page
page.addEventListener("focusin", (e) => { if (view === "play" && P.dir > 0) back(); else if (waiting) wait(); });
document.addEventListener("selectionchange", () => { const q = getSelection(); if (view === "act") { if (q?.rangeCount && !q.isCollapsed) q.removeAllRanges(); return; } if (q && !q.isCollapsed && page.contains(q.anchorNode)) { if (view === "play" && P.dir > 0) back(); else if (waiting) wait(); } });
addEventListener("beforeprint", () => view !== "page" && home()); addEventListener("pagehide", () => view !== "page" && home(true));
addEventListener("pageshow", (e) => { const to = read(location.hash); if (e.persisted && to.ok && view === "page" && !dead()) begin(to, wordOf(to), false); });   // back from a work's own page: into its act
let paused = []; document.addEventListener("visibilitychange", () => { if (document.hidden) { cancelAnimationFrame(tick); tick = 0; const on = S?.films.filter((f) => !f.el.paused) || []; on.forEach((f) => f.stop()); paused = on; ax?.suspend(); } else { paused.splice(0).forEach((f) => S?.films.includes(f) && f.play()); ax?.resume().catch(() => {}); if (view !== "page") wake(); } });

// ---- the card can be taken away at any moment (a phone does it to save memory, a PC for a new driver). Then the act's still stands in its place with its words, and the next act comes on a fresh canvas
const plate = Object.assign(document.createElement("div"), { id: "still", hidden: true }); canvas.after(plate); let losses = 0;
const guard = () => canvas.addEventListener("webglcontextlost", gone, { once: true }); guard();
function gone(e) {
  e.preventDefault(); const dead = S, c = view === "act" && !fading ? cur : null, wall = c?.id === "films", art = c && !c.a.card?.closes && !wall && document.getElementById("a-" + c.id), row = wall ? document.getElementById("films") : c?.id === "film" && document.getElementById("film=" + c.film);   // the wall without its card is only a picture: the list of all films is what is left of it
  cancelAnimationFrame(tick); tick = 0; dead?.films.slice().forEach((f) => f.stop()); lost(); guard(); S = kept = veil = lull = null; stale = true; spare(); if (++losses > 2) broken = true;
  noGlass();   // the fresh canvas too
  for (const id of Object.keys(shelf)) { const p = shelf[id]; delete shelf[id]; line = line.then(async () => { const a = await Promise.race([p, nap(3000)]); try { a?.free(dead); } catch {} mute(id); }); }
  turn++; way.clear(); finger = null; busy = false; edge.classList.remove("turning", "quiet"); if (art && !broken) try { stage(); } catch (x) { console.error(x); S = null; broken = true; }
  if (!art || !S) { if (view !== "page") home(); row && row.scrollIntoView({ block: wall ? "start" : "center" }); return words(); }
  const p = art.querySelector("picture").cloneNode(true); p.lastElementChild.loading = "eager"; p.lastElementChild.alt = art.querySelector("p").textContent; plate.replaceChildren(p); plate.style.opacity = ""; plate.hidden = false; box.replaceChildren();
  cur = { id: c.id, a: { words: c.a.words, card: c.a.card, href: c.a.href, plain: true, takes: () => false, frame() {}, async leave() { S.fade = 0; plate.style.opacity = 0; await nap(420); } } }; S.time = T; led = false; doing = null; late = true; words(); settled(); wake();
}

// ---- a long touch on the picture: an iPhone puts its magnifier over it, styles alone do not stop that. So the picture takes the touch for itself; the pointer events of the acts still come. A click no longer follows such a touch: what the click did for the sound, the lifted finger does (a commit of its own, it can be taken out again)
function noGlass() { canvas.addEventListener("touchstart", (e) => { if (view === "act" && e.cancelable) e.preventDefault(); }, { passive: false }); canvas.addEventListener("touchend", () => { if (view === "act" && ax && ax.state !== "running") ax.resume().catch(() => {}); }); }
noGlass();

let sized = 0, wide = innerWidth, high = innerHeight; addEventListener("resize", () => { if (innerWidth === wide && Math.abs(innerHeight - high) < 130) return; clearTimeout(sized); sized = setTimeout(async () => { wide = innerWidth; high = innerHeight; stale = true; if (view === "play") { const p = laid()?.word || null; stale = false; await layout(p); } else if (view === "act") { if (way.moving && way.plays) { way.clear(); finger = null; busy = false; voice(); } if (fit()) suit(cur.id, cur.a); } }, 160); });
addEventListener("popstate", () => {
  if (quiet) { quiet = false; if (view === "page" && location.hash) bare(); const f = view === "page" && landing; landing = null; if (view === "page") history.scrollRestoration = "auto"; if (f) { f(); requestAnimationFrame(() => requestAnimationFrame(() => view === "page" && f())); } return; }
  if (popped) return popped(); if (all.open) return void shutAll(false); if (history.state?.all && view === "act") return openAll(false); const to = read(location.hash); if (plain.id && plain.id !== to.film) plain.shut(true); if (view === "page" && (dead() || tired) && to.id === "film" && !plain.id) return void plain.open(to.film); if (!location.hash) return view !== "page" && back(true); if (!to.ok || dead()) return; led = view !== "page"; if (busy && view === "act" && tag(to) === tag(cur)) turnBack?.();
  if (view === "page") begin(door(to), wordOf(to), false); else if (view === "act") { if (kept?.id === "films" && to.id === "films" && cur.id === "film") kept.film = cur.film; follow1(); } else if (P.dir > 0) target = to;
});

// ---- it begins by itself, after a breath, for somebody who sits at the top and does nothing. Whoever reads is left alone
const stopWaiting = () => { clearTimeout(waiting); waiting = 0; };
function wait() { stopWaiting(); root.classList.remove("counting"); void hGo.offsetWidth; if (!asked && view === "page" && !dead()) waiting = setTimeout(() => { waiting = 0; if (view !== "page" || asked) return words(); const q = getSelection(); if (scrollY > 8 || document.hidden || (q && !q.isCollapsed) || page.contains(document.activeElement)) wait(); else { begin(); keeping = true; } }, BREATH); words(); }
let long = false; const aloof = () => { if (view === "page") root.classList.toggle("reading", long || scrollY > innerHeight * .02); };   // the tab stands under the lines, or, when the page is longer than the window or somebody reads on, in the empty margin beside them
const measure = () => { if (view === "page") long = page.querySelector(".foot").getBoundingClientRect().bottom + scrollY > innerHeight - 64; aloof(); }; measure(); document.fonts.ready.then(measure); addEventListener("resize", measure);
addEventListener("scroll", () => { aloof(); if (view === "page" && !asked && waiting) wait(); }, { passive: true });
const still = (f) => (window.requestIdleCallback ? requestIdleCallback(f, { timeout: 900 }) : setTimeout(f, 200));

window.INK = { LIST, begin, back, step, home, load, get view() { return view; }, get s() { return P.s; }, get dir() { return P.dir; }, get act() { return cur?.id; }, get film() { return cur?.film; }, get kept() { return kept?.id; }, go: (h) => go(h), get fade() { return S?.fade; }, get test() { return cur?.a.test?.(); }, get scale() { return scale; }, get stage() { return S; }, get shelf() { return Object.keys(shelf); }, get waiting() { return !!waiting; }, get way() { return { on: way.moving, plays: way.plays, y: way.y, id: way.id, melts: way.melts, all: all.open, aim: all.aim, finger: finger?.kind, busy, doing, tip: S?.tip && { does: S.tip.does, n: S.tip.n, x: S.tip.x, y: S.tip.y, ring: S.tip.ring, on: !!S.tip.hand }, down: !!S?.hand.down }; }, jump: (id) => way.jump(id),
  async seek(play, s, t = s, w = null) { stopWaiting(); asked = true; view = "none"; cancelAnimationFrame(tick); tick = 0; const e = w && page.querySelector(`a[data-act="${w}"]`); if (!(await ready())) return "no card"; if (!laid() || laid().word !== e || laid().top !== scrollY) await layout(e); scale ||= cap(); wet(true); hand.hidden = true; paint(PLAYS[play], s, t, scale); machine().done(); return s; },   // for pictures
  cost(play, s, n = 40) { const p = PLAYS[play]; for (let i = 0; i < 8; i++) paint(p, s, i * .016, scale); machine().done(); const a = performance.now(); for (let i = 0; i < n; i++) paint(p, s, i * .016, scale); machine().done(); return +((performance.now() - a) / n).toFixed(2); } };

// ---- go
for (const b of document.querySelectorAll(".foot button")) b.hidden = false;
listing.then(() => {
const wanted = door(read(location.hash)), Q = new URLSearchParams(location.search);
const toStill = () => (document.getElementById("a-" + wanted.id) || document.getElementById(tag(wanted).slice(1)) || (wanted.ok && wordOf(wanted)))?.scrollIntoView();   // no ink here: the act's still, the film in the list, or its word on the page
if (dead()) { asked = true; words(); if (wanted.id) toStill(); if (wanted.id === "film") plain.open(wanted.film); }
else if (wanted.ok) { history.scrollRestoration = "manual"; scrollTo(0, 0); ready().then((ok) => { scale = cap(); if (!ok) { broken = true; toStill(); if (wanted.id === "film") plain.open(wanted.film); return words(); } linked = true; begin(wanted, wordOf(wanted), false); }); }
else if (Q.has("quiet")) { asked = true; ready().then(words); }
else ready().then((ok) => { broken = !ok; scale = cap(); wait(); still(async () => { if (broken || view !== "page") return; if (!laid()) { await layout(null); } still(() => { if (!broken) { stage(); load(LIST[0]); still(film); } }); }); });
});
