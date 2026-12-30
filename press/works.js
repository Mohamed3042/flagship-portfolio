// The list of works belongs to the panel (../works/works.json). This page only obeys it: hidden is gone, the order counts, an unknown work simply appears.
// His own order for this page alone (places.press of the list): `order` stands first, what it does not name comes behind it, `out` is gone here as if it were hidden. Hidden everywhere (show: false) beats it, names nobody knows are passed over.
const here = new URL('.', import.meta.url);
const get = async u => { const r = await fetch(new URL(u, here), { cache: 'no-cache' }); if (!r.ok) throw Error(u); return r.json(); };
export const MAIN = ['mk-voice', 'job-orbit', 'talent-atlas', 'mk-farm', 'mk-cinema', 'mk-downloader', 'mk-cleaner', 'the-world'];
export function join(list, own) {
  const p = list?.places?.press, ids = v => Array.isArray(v) ? v : [], his = ids(p?.order), out = new Set(ids(p?.out)), works = {}, order = []; const add = (id, w) => { if (works[id] || !w) return; works[id] = { id, ...w }; order.push(id); };
  for (const id of his) add(id, list.works?.[id] || own?.works?.[id]);
  for (const id of [...(list?.order || []), ...Object.keys(list?.works || {})]) add(id, list.works[id]); for (const id of own?.order || []) add(id, own.works[id]);
  for (const id of order) if (works[id].show === false || works[id].private || out.has(id)) works[id].gone = true;
  return { order: order.filter(id => !works[id].gone), works, his: his.some(id => order.includes(id) && !works[id].gone) };
}
// his pages have an Arabic twin
export const twin = (u, L) => L !== 'ar' || !u ? u : u.replace('?lang=en', '?lang=ar').replace('/flagship-portfolio/en/', '/flagship-portfolio/ar/');
export async function load(L = 'en') {
  const [list, own] = await Promise.all([get('../works/works.json').catch(() => null), get('own.json').catch(() => null)]); const all = join(list, own), t = v => v == null ? '' : typeof v === 'string' ? v : v[L] || v.en || '';
  for (const w of Object.values(all.works)) { w.title = t(w.name) || w.id; w.says = t(w.line); w.film = t(L === 'ar' && w.filmAr || w.film); w.link = twin(t(w.link) || t(w.scroll) || w.film, L); w.scroll = twin(t(w.scroll), L); }
  all.known = !!list; if (!list) all.order = [];      // the list did not come: nobody knows what he hid, the bench stands as it was built
  // the reel: every film. The app itself stands on the bench or in its drawer; its film (a page of its own) only when its entry names one: the first ones are from October and are out
  all.reel = all.order.map(i => all.works[i]).filter(w => w.kind === 'film' || w.scroll && w.film).map(w => w.kind === 'film' ? w : { ...w, link: w.scroll, film: '', says: t(own?.films?.[w.id]?.line) || w.says, length: own?.films?.[w.id]?.length || '' });
  all.films = all.reel.map(w => w.id); all.rest = all.order.filter(i => all.works[i].kind !== 'film' && !MAIN.includes(i)); return all;
}
