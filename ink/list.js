// The works that are shown, and their order: works/works.json, one list for every version of the page. What is taken out there has no door, no scene and no line here either. When the list does not come in time, everything stays as it is written in this folder.
const SCENES = { voice: "mk-voice", hunt: "job-orbit", bath: "talent-atlas", match: "one-more", thread: "loose-end", turn: "one-turn", sleeper: "dont-wake-him", drop: "the-world" };   // a scene and its work. The crowd and the end belong to no single one: they stay
const list = { on: false, order: [], works: {}, at: new Map() }, bare = (u) => u.replace(/^https?:\/\//, "").replace("/ar/", "/en/").replace(/[?&]lang=\w+/, "").replace(/\/$/, "");
// Works this folder knows only by their address. What is out stands in the public list without its address, so it has to be known here (tools/works-ink.mjs looks after it)
const MINE = { "mkcloudapp.com": "mk-cloud", "montage-pro": "montage-pro", "cake-studio-demo": "cake-studio", "mk-editor-demo": "mk-editor", "mk-downloader-site": "mk-downloader", "macroforge-demo": "macroforge", "roulette": "roulette", "worlds/strings.html": "cut-the-strings", "worlds/cake-studio.html": "cake-made-twice", "motion/mk-tones": "mk-tones", "en/darkroom": "the-darkroom", "en/pop-and-ship": "pop-and-ship" };

export const gone = (id) => list.on && !list.works[id]?.show;   // a film or a scene that is not in the list is out too
export const off = (href) => { const u = bare(href), id = list.at.get(u) || MINE[u.replace(/^mohamed3042\.github\.io\/(flagship-portfolio\/)?/, "")] || (u.includes("/en/edition/") ? "editions" : ""); return !!id && gone(id); };   // an address that belongs to a work that is out. One that nobody knows stays
export const without = (acts) => acts.filter((a) => SCENES[a] && gone(SCENES[a]));
// Films stand in the order of the list. An app has a door of its own only when its entry names a film (`film`): the first films of the apps are from October and are out
export function order(all, more = []) {
  if (!list.on) return all; const at = new Map(list.order.map((id, i) => [id, i])), film = (x) => list.works[x.id].kind === "film", here = all.filter((x) => !gone(x.id) && (film(x) || list.works[x.id].film)), row = [...here.filter(film), ...more].map((x, i) => [at.get(x.id) ?? 1e6 + i, x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  return [...here.map((x) => (film(x) ? row.shift() : x)), ...row];
}
// films that came into the list after this folder was made
export const fresh = (ids) => (list.on ? list.order.filter((id) => !gone(id) && list.works[id].kind === "film" && list.works[id].film && !ids.includes(id)).map((id) => ({ id, ...list.works[id] })) : []);

const many = (n, ar) => (!ar ? `${n} ${n === 1 ? "film" : "films"}` : n === 1 ? "فيلم واحد" : n === 2 ? "فيلمان" : `${n} ${n % 100 >= 3 && n % 100 <= 10 ? "أفلام" : n % 100 >= 11 ? "فيلمًا" : "فيلم"}`);
// the words of the page: also on the copy of it that the last act reads
export function tidy(doc = document) {
  if (!list.on) return 0; const all = (q) => [...doc.querySelectorAll(q)], ar = doc.documentElement.lang === "ar", l = ar ? "ar" : "en", ul = doc.querySelector("#films ul"), make = (tag, text) => Object.assign(doc.createElement(tag), { textContent: text });
  const ids = ul ? [...ul.children].map((li) => li.id.slice(5)) : [], row = (w) => { const li = doc.createElement("li"), a = make("a", w.name[l] || w.name.en), u = ar && w.filmAr || w.film; li.id = "film=" + w.id; a.href = u; a.dataset.act = li.id; a.dataset.v = u; li.append(a); if (w.length) li.append(" ", make("i", w.length)); li.append(" ", make("span", w.line[l] || w.line.en)); if (w.credit) li.append(" ", make("small", w.credit[l] || w.credit.en)); return { id: w.id, li }; };
  const rows = ul ? order(ids.map((id, i) => ({ id, li: ul.children[i] })), fresh(ids).map(row)) : [], n = ul ? rows.length : order([...FILMS].map((id) => ({ id })), fresh([...FILMS])).length; if (ul) { if (rows.length !== ids.length || rows.some((r, i) => r.id !== ids[i])) ul.replaceChildren(...rows.map((r) => r.li)); FILMS = new Set(ids); ROWS = rows.map((r) => ({ id: r.id, a: r.li.querySelector("a") })); }
  for (const a of all("#page li b a")) { const act = a.dataset.act || "", id = SCENES[act] || (act.startsWith("film=") ? act.slice(5) : ""); if (id ? gone(id) : off(a.href)) a.closest("li").remove(); }
  for (const a of all('a[data-act="films"], #a-films p')) for (const t of a.childNodes) if (t.nodeType === 3) t.data = t.data.replace(/\d+ (films?|فيلمًا|أفلام|فيلم)(?![\p{L}\p{M}])/u, many(n, ar));
  // "Among the newest": a film that is out gives its place in the sentence to the next one
  const named = all('#page a[data-act^="film="]').filter((a) => !a.closest("b")), in1 = new Set(named.map((a) => a.dataset.act.slice(5))); for (const a of named) { if (!gone(a.dataset.act.slice(5))) continue; const r = ROWS.find((x) => !in1.has(x.id) && list.works[x.id].kind === "film"); if (!r) { a.closest("li").remove(); break; } in1.add(r.id); a.setAttribute("href", r.a.getAttribute("href")); a.dataset.act = "film=" + r.id; a.textContent = r.a.textContent; const own = Object.keys(SCENES).find((k) => SCENES[k] === r.id); if (own) a.dataset.of = own; else delete a.dataset.of; }
  for (const a of without(Object.keys(SCENES))) doc.getElementById("a-" + a)?.remove(); for (const li of all("#works > ul > li")) if (off(li.querySelector("a").href)) li.remove(); if (!n) for (const x of [doc.getElementById("a-films"), doc.getElementById("films"), ...all('#page a[data-act="films"]').map((a) => a.closest("li"))]) x?.remove();
  for (const s of all("#page section")) if (!s.querySelector("li")) s.remove(); return n;
}
let FILMS = new Set(), ROWS = [];   // the films the page was written with, and the lines that stand there now: the copy for the last act has no list of films

// How many films there are now, or null when there is no list. It never takes longer than three seconds: nothing in the ink begins before
export const listed = fetch(new URL("../works/works.json", import.meta.url), { signal: AbortSignal.timeout?.(3000) }).then((x) => { if (!x.ok) throw new Error(x.status); return x.json(); }).then((d) => {
  if (!Array.isArray(d.order) || !d.order.some((id) => d.works[id]?.show)) throw new Error("no list"); Object.assign(list, { order: d.order, works: d.works }); for (const [id, w] of Object.entries(d.works)) for (const u of [w.scroll, w.link]) if (u) list.at.set(bare(u), id); list.on = true; return tidy();
}).catch((e) => { console.warn("the list of works did not come: everything is shown,", e.message); return null; });
