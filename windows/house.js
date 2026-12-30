// Who lives behind which window. Pure logic, no drawing: tested by tools/windows/house.test.mjs
// The list is public/works/works.json. A hidden work keeps its window, but the window is dark; nobody else moves because of it.
// A work this house has never heard of gets a spare room, chosen by its name, so it is always the same one.

export const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; return h >>> 0; };
export const chance = (s) => hash(s) / 4294967296;

const has = (o, id) => Object.prototype.hasOwnProperty.call(o, id) && !!o[id];   // "toString" and its like are in every object, but they are no works
const text = (t, lang) => (typeof t === "string" ? t : (t && (t[lang] || t.en || t.ar)) || "");

/** Every work once, in the owner's order; works he forgot to put in the order come last. */
export function line(list) {
  const all = (list && list.works) || {}, seen = new Set(), ids = [];
  for (const id of [...((list && list.order) || []), ...Object.keys(all)]) if (has(all, id) && !seen.has(id)) { seen.add(id); ids.push(id); }
  return ids;
}

/** The list did not come: the films that hang on the wall of the ink page stand in for it. What is not on there (out) has no light here either, so nothing he hid comes back because a line was slow. */
export function fallback(films) {
  const all = (Array.isArray(films) ? films : []).filter((f) => f && f.id && !f.out);
  return { v: 1, order: all.map((f) => f.id), works: Object.fromEntries(all.map((f) => [f.id, { kind: "film", show: true, name: f.name, line: f.line, link: (f.url && f.url.en) || "", loop: f.loop }])) };
}

/** The list and the works that have a room here before the list knows them. Whatever the list says about a work wins, also "do not show". */
export function joined(list, own) {
  const works = { ...((list && list.works) || {}) }, order = [...((list && list.order) || [])]; for (const [id, w] of Object.entries((own && own.works) || {})) { if (works[id]) continue; works[id] = w; const i = order.indexOf(w.after); if (!order.includes(id)) order.splice(i < 0 ? order.length : i + 1, 0, id); }
  for (const [id, r] of Object.entries((own && own.reels) || {})) if (works[id] && !works[id].loop) works[id] = { ...works[id], ...r };
  return { ...list, order, works };
}

/** His own order for one page, places.<page> of the list: `order` stands first, everything it does not name behind it as the list has it; `out` is not on this page. What he hid everywhere stays hidden, ids nobody knows are passed over, no places = the list as it is. */
export function placed(list, page) {
  const p = list && list.places && list.places[page], ids = (v) => (Array.isArray(v) ? v : []); if (!p) return list;
  const works = { ...list.works }; for (const id of ids(p.out)) if (has(works, id)) works[id] = { ...works[id], show: false };
  return { ...list, works, order: line({ order: [...ids(p.order), ...ids(list.order)], works }) };
}

/** Windows for all of them, with some always-dark ones between, so that the house looks lived in and not like a chart.
 *  shape: "wide" (PC, a wall) or "tall" (phone, two windows to a floor). Floor 0 is the lowest; each floor is filled from left to right. */
export function plan(list, shape = "wide", rooms = {}, spare = ["spare-a"]) {
  const ids = line(list), cols = shape === "tall" ? 2 : 18, r = Math.min(0.3, Math.max(0.1, 1 - ids.length / (cols * 7))), empty = shape === "tall" ? 0.1 : r / (1 - r), cells = [];
  let n = 0, i = 0; const entry = shape === "tall" ? 1 : 8;   // the house door stands on the street, in the place of one window
  while (n < ids.length || i % cols || (shape === "wide" && i < cols * 7)) {
    const floor = Math.floor(i / cols), col = i % cols, key = shape + floor + ":" + col;
    const vacant = i === entry || n >= ids.length || (i > 0 && i !== entry - 1 && chance("vacant" + key) < empty && !(cells[i - 1] && cells[i - 1].vacant));
    if (vacant) cells.push({ floor, col, id: null, vacant: true, lit: false, door: i === entry });
    else {
      const id = ids[n++], w = list.works[id], lit = w.show !== false;
      cells.push({ floor, col, id, vacant: false, lit, kind: w.kind || "", room: rooms[id] || spare[hash(id) % spare.length], known: !!rooms[id], seed: chance(id) });
    }
    i++;
  }
  return { shape, cols, floors: Math.ceil(cells.length / cols), cells };
}

/** Where his name is painted on the brick. The longest stretch of dark windows on one floor (the highest, if two are as long) becomes a blank field; a dark window stays on both sides of it if there are enough of them.
 *  No stretch is long enough (he has switched everything on), or the house is only two windows wide (phone): the band of brick over the house door. A lit window is never touched. */
export function field(house, least = 4, most = 7) {
  let best = null; const { cells, cols } = house; if (house.shape !== "tall") for (let i = 0; i < cells.length; i++) { if (cells[i].lit || cells[i].door) continue; let n = 1; while (i + n < cells.length && (i + n) % cols && !cells[i + n].lit && !cells[i + n].door) n++; if (n >= least && (!best || n >= best.n)) best = { i, n }; i += n - 1; }
  if (best) { const n = Math.min(best.n, most), from = cells[best.i].col + Math.floor((best.n - n) / 2); return { blank: true, floor: cells[best.i].floor, from, cols: n }; }
  const door = cells.find((c) => c.door), n = Math.min(cols, 3); return house.floors < 2 || !door ? null : { blank: false, floor: 1, from: Math.min(cols - n, Math.max(0, door.col - 1)), cols: n };
}

/** The words of one work in one language, never undefined. */
export function words(list, id, lang) {
  const w = list.works[id] || {};
  return { name: text(w.name, lang) || id, line: text(w.line, lang), link: w.link || "", poster: w.poster || "", loop: w.loop || "", film: w.film || "", length: /^\d+:\d\d$/.test(w.length || "") ? w.length : "" };
}

/** The next lit window from here: dx along the floor, dy up and down. Nothing there: stay. */
export function step(house, cell, dx, dy) {
  const lit = house.cells.filter((c) => c.lit); if (!cell) return lit[0] || null;
  if (dx) { const k = lit.indexOf(cell); return lit[k + dx] || cell; }
  const rows = lit.filter((c) => (dy > 0 ? c.floor > cell.floor : c.floor < cell.floor)); if (!rows.length) return cell;
  const f = dy > 0 ? Math.min(...rows.map((c) => c.floor)) : Math.max(...rows.map((c) => c.floor));
  return rows.filter((c) => c.floor === f).sort((a, b) => Math.abs(a.col - cell.col) - Math.abs(b.col - cell.col))[0];
}
