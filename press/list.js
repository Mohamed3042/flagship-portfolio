// Every work as plain HTML: for screen readers, for search, and for a machine without WebGL. Used by the page itself and by press-src/tools/list.mjs.
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
import { twin } from './works.js';
export function listHTML(all, L, T) {
  const t = v => v == null ? '' : typeof v === 'string' ? v : v[L] || v.en || '', W = all.order.map(id => ({ id, ...all.works[id] })), kinds = [['app', T.bench.kinds.app], ['site', T.bench.kinds.site], ['game', T.bench.kinds.game], ['tool', T.bench.kinds.tool], ['film', T.bench.films]], known = new Set(kinds.map(k => k[0]));
  const row = w => { const u = twin(t(w.link) || t(w.scroll) || t(L === 'ar' && w.filmAr || w.film), L), s = twin(t(w.scroll), L), n = esc(t(w.name) || w.id), cr = t(w.credit); return `<li>${u ? `<a href="${esc(u)}">${n}</a>` : `<b>${n}</b>`} ${esc(t(w.line))}${w.length ? ` <small>${esc(w.length)}</small>` : ''}${s && s !== u ? ` <a href="${esc(s)}">${esc(T.bench.itsfilm)}</a>` : ''}${cr ? `<br><small>${esc(cr)}</small>` : ''}</li>`; };
  return [...kinds, ['', T.bench.kinds.more]].map(([k, n]) => { const l = W.filter(w => k ? w.kind === k : !known.has(w.kind)); return l.length ? `<section><h2>${esc(n)}</h2><ul>${l.map(row).join('\n')}</ul></section>` : ''; }).filter(Boolean).join('\n');
}
