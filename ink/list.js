// What this page shows, and in which order: works/works.json, one list for every version of the page, with its part for this one (places.ink: order, out, journey; tune: his knobs).
// acts/acts.json (tools/acts.mjs) says which acts there are. When the list does not come in time, everything stays as it stands written in the page; tools/ink-page.mjs writes that from the same list.
export const ROW = ["voice", "hunt", "wipe", "one", "bulb", "bath", "goal", "door", "herd", "isle", "hold", "match", "flow", "bread", "fold", "beam", "pins", "mouth", "dial", "press", "knock", "crowd", "strings", "drop", "home"];   // the acts in their order, as long as he has not set one (places.ink.journey)
const WORK = { voice: "mk-voice", hunt: "job-orbit", wipe: "mk-cleaner", bath: "talent-atlas", match: "one-more", thread: "loose-end", turn: "one-turn", sleeper: "dont-wake-him", drop: "the-world", door: "says-who", bulb: "not-the-bulb", bread: "the-bread", mouth: "word-of-mouth", flow: "mk-downloader", herd: "mk-farm", beam: "mk-cinema", one: "mk-cloud", goal: "orbit-match", isle: "kandeel", hold: "the-hold", fold: "mk-job-orbit-paper-city", pins: "same-pins", dial: "nothing-on-tv", press: "the-blank", knock: "the-house", strings: "cut-the-strings" };   // an act and its work, when acts.json does not come. The crowd and the end belong to no single one: they stay
const HOLDS = { crowd: "the-darkroom" };   // a work without an act of its own, and the act that leads to it
const SITE = "https://mohamed3042.github.io", bare = (u) => u.replace(/^https?:\/\//, "").replace("/ar/", "/en/").replace(/[?&]lang=\w+/, "").replace(/\/$/, "");
const list = { on: false, order: [], works: {}, at: new Map(), journey: null, tune: {}, cards: {} };
// Works the crowd knows only by their address. What is out stands in the public list without its address, so it has to be known here (tools/works-ink.mjs looks after it)
const MINE = { "mkcloudapp.com": "mk-cloud", "mkcloudapp.com/en": "mk-cloud", "montage-pro": "montage-pro", "cake-studio-demo": "cake-studio", "mk-editor-demo": "mk-editor", "mk-downloader-site": "mk-downloader", "macroforge-demo": "macroforge", "roulette": "roulette", "worlds/strings.html": "cut-the-strings", "worlds/cake-studio.html": "cake-made-twice", "motion/mk-tones": "mk-tones", "en/darkroom": "the-darkroom", "en/pop-and-ship": "pop-and-ship" };

// ---- the list as this page sees it
export function settle(d) {
  const p = d.places?.ink || {}, out = new Set(p.out || []), works = Object.fromEntries(Object.entries(d.works).map(([id, w]) => [id, out.has(id) ? { ...w, show: false } : w])), own = (p.order || []).filter((id) => works[id]);
  return { on: true, order: [...new Set([...own, ...d.order])].filter((id) => works[id]), works, journey: Array.isArray(p.journey) ? p.journey : null, tune: d.tune || {}, at: new Map(Object.entries(d.works).flatMap(([id, w]) => [w.scroll, w.link].filter(Boolean).map((u) => [bare(u), id]))) };
}
export const gone = (id, L = list) => L.on && !L.works[id]?.show;   // a film or a work that is not in the list is out too
export const off = (href) => { const u = bare(href), id = list.at.get(u) || MINE[u.replace(/^mohamed3042\.github\.io\/(flagship-portfolio\/)?/, "")] || (u.includes("/en/edition/") ? "editions" : ""); return !!id && gone(id); };   // an address that belongs to a work that is out. One that nobody knows stays
const workOf = (act, L) => L.cards[act]?.work ?? WORK[act] ?? "", plays = (L) => (a) => (ROW.includes(a) || a in L.cards) && !(workOf(a, L) && gone(workOf(a, L), L));
export const known = (L = list) => [...new Set([...ROW, ...Object.keys(L.cards)])].filter(plays(L));   // every act that can be opened by its address
export const journey = (L = list) => [...new Set(L.journey || ROW)].filter((a) => a !== "home" && plays(L)(a)).concat("home");   // the ones that play, one after the other. The end always stays the end
export function knob(act, key, L = list) { const k = act.knobs?.[key], v = L.tune[act.id]?.[key]; return k && Math.min(k.max, Math.max(k.min, Number.isFinite(v) ? v : k.is)); }   // what he turned in his panel, never past its ends
const films = (L) => L.order.filter((id) => !gone(id, L) && L.works[id].film);   // every work with a film has a door
// the wall: films in the order of the list. more: films that came into it after this folder was made. Without a list: the ones that were shown when the page was built (tools/ink-page.mjs marks the others `out`)
export function order(all, more = []) { if (!list.on) return all.filter((x) => !x.out); const at = new Map(films(list).map((id, i) => [id, i])); return [...all, ...more].filter((x) => at.has(x.id)).sort((a, b) => at.get(a.id) - at.get(b.id)); }
export const fresh = (ids) => (list.on ? films(list).filter((id) => !ids.includes(id)).map((id) => ({ id, ...list.works[id] })) : []);

// ---- the words of the page, out of the list
const T = {
  en: { app: "Apps", film: "Films", site: "Websites", game: "Games", mine: "My films", doors: "Each one waits behind a door.", press: "Press one: ", all: "All films", more: "More", films: "Films", and: ", " },
  ar: { app: "تطبيقات", film: "أفلام", site: "مواقع", game: "ألعاب", mine: "أفلامي", doors: "كل فيلم ينتظر خلف باب.", press: "اضغط على واحد: ", all: "كل الأفلام", more: "وغيرها", films: "الأفلام", and: "، " },
};
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), att = (s) => esc(s).replace(/"/g, "&quot;"), near = (u) => (u.startsWith(SITE + "/flagship-portfolio/motion/") ? u.slice(SITE.length) : u);
const KIND = { tool: "app" }, SUBS = ["the-hold", "the-house"], LEAST = 4;   // SUBS: films with Arabic words beside them. LEAST: so many lines a part of the page has, when the list has them
export function blocks(L, lang) {
  const t = T[lang], w = (id) => L.works[id], say = (x) => x?.[lang] || x?.en || "", link = (id) => { const u = w(id).link || w(id).film || ""; return lang === "ar" ? u.replace("/flagship-portfolio/en/", "/flagship-portfolio/ar/").replace("lang=en", "lang=ar") : u; }, row = journey(L), named = new Set();
  const tricks = new Map([...row].reverse().map((a) => [workOf(a, L) || HOLDS[a], a])); tricks.delete(undefined); tricks.delete("");
  const kinds = { app: [], film: [], site: [], game: [] }; for (const id of L.order) if (!gone(id, L) && !w(id).private) kinds[KIND[w(id).kind] || w(id).kind]?.push(id);
  const line = (id) => { named.add(id); const a = tricks.get(id), p = w(id).proof?.[0]; return `<li><span><b><a href="${att(link(id))}"${a ? ` data-act="${a}"` : ""}>${esc(say(w(id).name))}</a></b>. ${esc(say(w(id).line))}</span>${p ? ` <i>${esc(say(p))}</i>` : ""}</li>`; };
  const part = (k, rows) => (rows.length ? `<section><h2>${t[k]}</h2><ul>${rows.join("")}</ul></section>` : ""), least = (k, n) => { const has = kinds[k].filter((id) => tricks.has(id)); return kinds[k].filter((id) => tricks.has(id) || (has.length < n && has.push(id))); };
  const all = films(L), first = all.length ? row.map((a) => workOf(a, L)).filter((id) => id && w(id)?.film && w(id).kind === "film") : [], name = [...first, ...all.filter((id) => !first.includes(id) && w(id).kind === "film").slice(0, Math.max(0, LEAST - first.length))];
  const film = (id) => `<a href="${att(near(link(id)))}" data-act="${tricks.get(id) || "film=" + id}" data-film="${id}">${esc(say(w(id).name))}</a>`, loose = kinds.film.filter((id) => !w(id).film && tricks.has(id));   // a film that is a page of its own, with a trick
  const made = [part("app", least("app", LEAST).map(line)), part("film", [...(all.length ? [`<li><span><a href="#films" data-act="films">${t.mine}</a>. ${t.doors}</span></li>`, `<li><span>${t.press}${name.map(film).join(t.and)}.</span></li>`] : []), ...loose.map(line)]), part("site", least("site", 2).map(line)), part("game", least("game", 0).map(line))].join("");
  const still = (a, src, href, title, text) => `<article id="a-${a}"><picture><source media="(orientation: portrait)" srcset="acts/${src}-tall.webp" width="1080" height="1920"><img src="acts/${src}.webp" width="1920" height="1080" alt="" loading="lazy" decoding="async"></picture><h2><a href="${att(href)}" data-act="${a}">${esc(title)}</a></h2><p>${esc(text)}</p></article>`;
  const scenes = row.filter((a) => a !== "home" && L.cards[a]).map((a) => { const c = L.cards[a], s = c.words[lang] || c.words.en; return still(a, "stills/" + a, HOLDS[a] && gone(HOLDS[a], L) ? `${SITE}/flagship-portfolio/${lang}/films` : say(c.href), s[0], s[1]); });
  const lines = all.map((id) => { const x = w(id), u = near(lang === "ar" && x.filmAr || x.film); return `<li id="film=${id}"><a href="${att(near(link(id)))}" data-act="film=${id}" data-v="${att(u)}"${u.startsWith("/flagship-portfolio/motion/films/") ? ' data-hd=""' : ""}${lang === "ar" && SUBS.includes(id) ? ` data-sub="/flagship-portfolio/motion/start/sub-${id}-ar.vtt"` : ""}>${esc(say(x.name))}</a>${x.length ? ` <i>${x.length}</i>` : ""} <span>${esc(say(x.line))}</span>${x.credit ? ` <small>${esc(say(x.credit))}</small>` : ""}</li>`; });
  const rest = L.order.filter((id) => !gone(id, L) && !w(id).private && !w(id).film && !named.has(id) && link(id)).map((id) => `<li><a href="${att(link(id))}">${esc(say(w(id).name))}</a> <span>${esc(say(w(id).line))}</span></li>`);
  const works = [...scenes, all.length ? still("films", "stills/films", `${SITE}/flagship-portfolio/${lang}/films`, t.films, t.doors) + `<section id="films"><h2>${t.all}</h2><ul>${lines.join("")}</ul></section>` : "", rest.length ? `<h2 id="more-title">${t.more}</h2><ul>${rest.join("")}</ul>` : ""].join("");
  return { made, works: scenes.length ? works : null, films: all.length };
}
// puts them into the page, also into the copy of it that the last act reads
export function tidy(doc = document) {
  if (!list.on) return 0; const b = blocks(list, doc.documentElement.lang === "ar" ? "ar" : "en"); for (const k of ["made", "works"]) { const x = doc.getElementById(k); if (x && b[k] !== null && x.innerHTML !== b[k]) x.innerHTML = b[k]; }
  if (b.works === null) for (const a of doc.querySelectorAll("#works article")) if (a.id !== "a-films" && !journey().includes(a.id.slice(2))) a.remove(); return b.films;
}

// How many films there are now, or null when there is no list. It never takes longer than three seconds: nothing in the ink begins before
const get = (u) => fetch(new URL(u, import.meta.url), { signal: AbortSignal.timeout?.(3000) }).then((x) => { if (!x.ok) throw new Error(x.status); return x.json(); }), cards = get("./acts/acts.json").then((x) => x.acts || {}).catch(() => ({}));
export const listed = get("../works/works.json").then(async (d) => {
  if (!Array.isArray(d.order) || !d.order.some((id) => d.works[id]?.show)) throw new Error("no list"); Object.assign(list, settle(d), { cards: await cards }); return tidy();
}).catch(async (e) => { list.cards = await cards; console.warn("the list of works did not come: everything stays as it is written,", e.message); return null; });
