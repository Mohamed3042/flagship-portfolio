// The way along the bench: which machine comes after which, and what a swipe means. Pure logic without a picture, tested by press-src/tools/places.test.mjs.
export const ID = { voice: 'mk-voice', orbit: 'job-orbit', atlas: 'talent-atlas', farm: 'mk-farm', cinema: 'mk-cinema', pipes: 'mk-downloader', cleaner: 'mk-cleaner', door: 'the-world', films: 'films' };
export const STAND = ['orbit', 'voice', 'door', 'atlas', 'farm', 'pipes', 'cleaner', 'films', 'cinema'];   // how they stand there, from left to right

/** all = what works.js made of the list. His own order for this page (all.his): his order is the way; the projector stands where the first film of his order stands. Without it: from the first machine of the list to the right, and round the end. */
export function way(all) {
  if (!all?.order?.length) return ['voice', 'door', 'atlas', 'farm', 'pipes', 'cleaner', 'films', 'cinema', 'orbit'];
  const thing = Object.fromEntries(Object.entries(ID).map(([n, id]) => [id, n])), films = new Set(all.films || []), line = [];
  for (const id of all.order) { const n = thing[id] || (films.has(id) ? 'films' : ''); if (n && !line.includes(n)) line.push(n); }
  if (all.his) return line; const on = STAND.filter(n => line.includes(n)), i = Math.max(0, on.indexOf(line.find(n => n !== 'films'))); return [...on.slice(i), ...on.slice(0, i)];
}
/** One step along the way, round the end. d: 1 = the next one, -1 = the one before. */
export const step = (line, at, d) => { const n = line.length, i = line.indexOf(at); return n ? line[i < 0 ? 0 : (i + d + n) % n] : ''; };
/** The same for the hand: who goes back from the first machine comes to the last machine, not into a drawer. The drawers lie behind the last machine, for him who goes on. drawer(name) = is this one a drawer?
 *  round = he came to the last one backwards: then one step on leads him back to the first, where he was. */
export function beside(line, at, d, drawer, round = false) { const n = step(line, at, d), m = line.filter(x => !drawer(x)); return m.length < 2 || drawer(at) || !drawer(n) ? n : d < 0 ? m[m.length - 1] : round ? m[0] : n; }
/** Where a swipe ends: one step, so that nobody misses a machine; only who throws the bench far past the next ones gets further, as long as they really stand on that side. x(name) = where a thing stands, to = how far the hand has thrown the bench. */
export function thrown(line, at, d, x, to) {
  let n = step(line, at, d); for (let i = 0; i < line.length - 2; i++) { const m = step(line, n, d); if ((x(n) - x(at)) * d <= 0 || (x(m) - x(n)) * d <= 0 || (to - x(m)) * d < .05) break; n = m; } return n;
}

/** What he has done once is never explained to him again. */
export function lessons(key, box) {
  let k; try { k = new Set(JSON.parse(box.getItem(key) || '[]')); } catch { k = new Set(); }
  return { has: w => k.has(w), did(w) { if (k.has(w)) return; k.add(w); try { box.setItem(key, JSON.stringify([...k])); } catch {} } };
}
/** Three pictures of the strip are as big as a thumb on the phone: past the first ones a pull counts less, so one swipe runs over a few films and not over all of them. */
export const soft = t => Math.sign(t) * (Math.min(Math.abs(t), 1.5) + Math.max(0, Math.abs(t) - 1.5) * .25);
