// Which works stand here and in which order, and what the hand is told at which moment. Pure logic without a picture; tools/inside/places.test.mjs tests it, page.mjs uses it too.
const ids = (x) => (Array.isArray(x) ? x.filter((i) => typeof i === "string") : []);

/** list = works.json (may be missing); extra = works this page brings itself until the list knows them. His own order for this page (places.inside) stands first, "out" is gone from here, hidden everywhere beats both. */
export function join(list, extra = {}) {
  const works = { ...extra, ...list?.works }, line = ids(list?.order), mine = list?.places?.inside, out = new Set(ids(mine?.out));
  for (const [id, w] of Object.entries(extra)) if (!line.includes(id) && !list?.works?.[id]) line.splice(line.indexOf(w.after) + 1 || line.length, 0, id);      // as soon as the list knows one of them, only the list counts
  return { works, order: [...new Set([...ids(mine?.order), ...line])].filter((id) => Object.hasOwn(works, id) && works[id] && works[id].show !== false && !out.has(id)) };
}

/** The list did not come (or it is no list): the works as they stand in the page itself, so nobody meets an empty belt. rows = [{ id, name, line, credit, href }], lang = the language of the page, things = what has a machine of its own, extra = what this page brings itself (it knows more about them than the rows do). */
export function fromPage(rows, lang, { things = {}, extra = {} } = {}) {
  const works = {}, order = [], t = (s) => (s ? { [lang]: s } : undefined);
  for (const { id, name, line, credit, href } of rows) if (id && name && order.push(id) && !Object.hasOwn(extra, id)) works[id] = { kind: Object.hasOwn(things, id) ? "site" : "film", show: true, name: t(name), line: t(line), credit: t(credit), ...(/\.mp4(\?|$)/.test(href) ? { film: href } : /^#/.test(href || "#") ? {} : { link: href }) };
  return { order, works };
}

/** Did the thumb throw the belt, or did it only carry the lamp? Gives the speed along the belt, or 0. v, side = its speed at the end along the belt and across it (px in a ms), along, off = how far it came in all, far = its greatest distance, ms = how long it lay there.
 *  A quick one counts at once. A calm one counts when it was one straight pull and still moved when it let go: who holds the lamp still, or leads it to and fro, does not mean the next machine. */
export function thrown({ v, side, along, off, far, ms }) {
  if (far > 26 && Math.abs(v) > 0.45 && Math.abs(v) > Math.abs(side) * 1.2) return v;
  return ms < 1000 && Math.abs(along) > 90 && Math.abs(along) > Math.abs(off) * 2 && Math.abs(along) > far * 0.9 && v * along > 0 && Math.abs(v) > 0.12 ? Math.sign(v) * 0.45 : 0;
}

/** A long name stands on the can in two lines, else its letters are too small to read. It breaks after a comma, or so that both lines are about as long. */
export function halves(name, most = 17) {
  const w = String(name).split(/\s+/); if (name.length <= most || w.length < 2) return [name]; let best = null, least = Infinity;
  for (let i = 1; i < w.length; i++) { const two = [w.slice(0, i).join(" "), w.slice(i).join(" ")], long = Math.max(two[0].length, two[1].length) - (/[,.:،]$/.test(two[0]) ? 6 : 0); if (long < least) { least = long; best = two; } } return best;
}

/** What he has done once is never explained to him again. */
export function lessons(key, box) {
  let k; try { k = new Set(ids(JSON.parse(box.getItem(key) || "[]"))); } catch { k = new Set(); }
  return { has: (w) => k.has(w), did(w) { if (k.has(w)) return; k.add(w); try { box.setItem(key, JSON.stringify([...k])); } catch {} } };
}

export const FIRST = 2000, SECOND = 5400;
/** The one thing the hand is told now, or "". idle = how long nothing was touched (ms). First what the light does here ("hold" at a machine, "along" at the rack), then, for somebody who still does nothing or knows it already, how it goes on ("next"). */
export function word({ rack, has, idle, last }) {
  if (!(idle >= FIRST)) return ""; const first = rack ? "along" : "hold", next = !last && !has("next");
  return !has(first) && (!next || idle < SECOND) ? first : next ? "next" : "";
}

/** The belt lifts by a hand's width once, so that one sees what comes: 0 -> 1 -> 0. t = seconds since it began. */
export const LEAN = 2.6; const ease = (x) => ((x = Math.min(1, Math.max(0, x))), x * x * (3 - 2 * x));
export const lean = (t) => (t <= 0 || t >= LEAN ? 0 : ease(t / 0.8) * (1 - ease((t - 1.5) / 1.1)));
