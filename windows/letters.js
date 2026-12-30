// Words on paper, on slate and on doors: how big, on how many lines. The laying out is pure numbers (tested), the drawing is one function.
export const FONT = { en: "Stix House", ar: "Amiri House" }, FACE = { en: '"Stix House", serif', ar: '"Amiri House", "Stix House", serif' };   // FACE: a Latin name on the Arabic page keeps the letters of this house

/** Breaks a text into lines not wider than `wide` at this size. measure(text, size) gives the width. */
export function broken(measure, text, size, wide) {
  const lines = []; let now = ""; for (const w of String(text).split(/\s+/).filter(Boolean)) { const next = now ? now + " " + w : w; if (now && measure(next, size) > wide) { lines.push(now); now = w; } else now = next; }
  if (now) lines.push(now); return lines;
}

/** items: [{ text, k }], k = size in relation to the rest. Finds the biggest size with which everything fits into w by h; gives lines with size and middle height.
 *  What still does not fit at the smallest useful size is left out from the end: a word that nobody can read is no word. */
export function lay(measure, items, w, h, { pad = 0.08, line = 1.24, gap = 0.45, least = 0.052, most = 0.3 } = {}) {
  const wide = w * (1 - 2 * pad), high = h - 2 * pad * Math.min(w, h), short = Math.min(w, h);
  const attempt = (list, s) => { const rows = []; let y = 0, ok = true; list.forEach((it, i) => { const size = s * it.k; if (i) y += s * gap; for (const text of broken(measure, it.text, size, wide)) { if (measure(text, size) > wide) ok = false; rows.push({ text, size, y: y + size * line / 2, item: i }); y += size * line; } }); return { rows, high: y, ok: ok && y <= high }; };
  for (let n = items.length; n > 0; n--) {
    const list = items.slice(0, n); let lo = 0, hi = short * most; for (let i = 0; i < 22; i++) { const m = (lo + hi) / 2; attempt(list, m).ok ? (lo = m) : (hi = m); }
    if (lo >= short * least || n === 1) { const a = attempt(list, lo), top = (h - a.high) / 2; return a.rows.map((r) => ({ ...r, y: r.y + top })); }
  }
  return [];
}

export const WHO = { en: "Mohamed Mahmoud", ar: "محمد محمود" }, BRUSH = { ...WHO, ar: WHO.ar.replaceAll("مح", "م\u200dح") };   // on the wall and on the plate the letters stand one beside the other (the invisible joiner), not one over the other: so the name is read from the street
/** His name as a sign painter's work on the wall: as big as it can stand in a field of `wide` by `high` metres. Red = where the paint lies, green = what the rain has washed down from it.
 *  Gives, in metres, half the width and half the height of the picture and how far its middle lies under the middle of the letters. `px` = how wide the picture may be. */
export function paint(pen, lang, wide, high, px = 2048) {
  const g = pen.getContext("2d"), text = BRUSH[lang], face = `700 200px ${JSON.stringify(FONT[lang])}, serif`, thick = lang === "ar" ? 5 : 0; g.font = face; g.textAlign = "center"; g.direction = lang === "ar" ? "rtl" : "ltr";
  const m = g.measureText(text), l = m.actualBoundingBoxLeft + thick / 2, r = m.actualBoundingBoxRight + thick / 2, a = m.actualBoundingBoxAscent + thick / 2, d = m.actualBoundingBoxDescent + thick / 2, k = Math.min(wide / (l + r), high / (a + d)), edge = 0.05 * (a + d), run = 0.5 * (a + d), W = l + r + 2 * edge, H = a + d + edge + run, s = px / W;
  pen.width = px; pen.height = Math.round(H * s); g.fillStyle = "#000"; g.fillRect(0, 0, pen.width, pen.height); g.font = face; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.direction = lang === "ar" ? "rtl" : "ltr"; g.lineJoin = "round"; g.lineWidth = thick; g.globalCompositeOperation = "lighter";
  const put = (y, c) => { g.setTransform(s, 0, 0, s, (l + edge) * s, (a + edge + y) * s); g.fillStyle = g.strokeStyle = c; g.fillText(text, 0, 0); if (thick) { g.globalCompositeOperation = "lighten"; g.strokeText(text, 0, 0); g.globalCompositeOperation = "lighter"; } };
  put(0, "#f00"); const n = 24; for (let i = 0; i < n; i++) put(run * 0.96 * (i + 1) / n, `rgb(0,${Math.round(34 * (1 - i / n))},0)`); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "source-over";
  return { w: W * k / 2, h: H * k / 2, down: (run - edge) * k / 2 };
}

/** White letters on black; the page uses the brightness as "how much ink is here". */
export function draw(pen, items, w, h, lang, o = {}) {
  pen.width = w; pen.height = h; const g = pen.getContext("2d"), face = FACE[lang], rtl = lang === "ar", pad = (o.pad ?? 0.08) * w; g.fillStyle = "#000"; g.fillRect(0, 0, w, h); g.fillStyle = "#fff"; g.textBaseline = "middle"; g.direction = rtl ? "rtl" : "ltr"; g.textAlign = o.center ? "center" : rtl ? "right" : "left";
  const measure = (t, s) => { g.font = s + "px " + face; return g.measureText(t).width; }; const rows = lay(measure, items, w, h, o);
  for (const r of rows) { g.font = r.size + "px " + face; g.globalAlpha = r.item && !items[r.item].link ? 0.86 : 1; g.fillText(r.text, o.center ? w / 2 : rtl ? w - pad : pad, r.y); r.wide = g.measureText(r.text).width; r.x = o.center ? (w - r.wide) / 2 : rtl ? w - pad - r.wide : pad; if (items[r.item].link) { r.link = true; g.fillRect(r.x, r.y + r.size * (rtl ? 0.62 : 0.52), r.wide, Math.max(1.5, r.size * 0.045)); } } g.globalAlpha = 1; return rows;
}
