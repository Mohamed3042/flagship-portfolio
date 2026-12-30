// The list of works belongs to the panel (../works/works.json). This page only obeys it: hidden is gone, the order counts, an unknown work simply appears.
const here = new URL('.', import.meta.url);
const get = async u => { const r = await fetch(new URL(u, here), { cache: 'no-cache' }); if (!r.ok) throw Error(u); return r.json(); };
export const MAIN = ['mk-voice', 'job-orbit', 'talent-atlas', 'mk-farm', 'mk-cinema', 'mk-downloader', 'mk-cleaner', 'the-world'];
export function join(list, own) {
  const works = {}, order = []; const add = (id, w) => { if (works[id] || !w) return; works[id] = { id, ...w }; order.push(id); };
  for (const id of [...(list?.order || []), ...Object.keys(list?.works || {})]) add(id, list.works[id]); for (const id of own?.order || []) add(id, own.works[id]);
  for (const id of order) if (works[id].show === false || works[id].private) works[id].gone = true; return { order: order.filter(id => !works[id].gone), works };
}
// his pages have an Arabic twin
export const twin = (u, L) => L !== 'ar' || !u ? u : u.replace('?lang=en', '?lang=ar').replace('/flagship-portfolio/en/', '/flagship-portfolio/ar/');
export async function load(L = 'en') {
  const [list, own] = await Promise.all([get('../works/works.json').catch(() => null), get('own.json').catch(() => null)]); const all = join(list, own), t = v => v == null ? '' : typeof v === 'string' ? v : v[L] || v.en || '';
  for (const w of Object.values(all.works)) { w.title = t(w.name) || w.id; w.says = t(w.line); w.film = t(L === 'ar' && w.filmAr || w.film); w.link = twin(t(w.link) || t(w.scroll) || w.film, L); w.scroll = twin(t(w.scroll), L); }
  // the reel: every film. The app itself stands on the bench or in its drawer; its film (a page of its own) only when its entry names one: the first ones are from October and are out
  all.reel = all.order.map(i => all.works[i]).filter(w => w.kind === 'film' || w.scroll && w.film).map(w => w.kind === 'film' ? w : { ...w, link: w.scroll, film: '', says: t(own?.films?.[w.id]?.line) || w.says, length: own?.films?.[w.id]?.length || '' });
  all.films = all.reel.map(w => w.id); all.rest = all.order.filter(i => all.works[i].kind !== 'film' && !MAIN.includes(i)); return all;
}
