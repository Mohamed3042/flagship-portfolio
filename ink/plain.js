// A film without the ink: for less motion, for a machine without a graphics card, for a day when the list of the films does not come. The browser's own player and nothing else.
// All it needs stands in the page itself, on the film's link in the list: data-v the file, data-hd there is a large one too, data-skip the seconds it steps over, data-sub its words
const SAY = { en: ["Back to the list", "The film won't open."], ar: ["رجوع إلى القائمة", "الفيلم لا يفتح."] };
const site = (u) => (u.startsWith("/") && !location.pathname.startsWith("/flagship-portfolio/") ? "https://mohamed3042.github.io" + u : u);
let now = null;
export const plain = {
  of: (id) => document.getElementById("film=" + id)?.querySelector("a[data-v]"),   // a film made of clips has its own page, its link leads there
  get id() { return now?.id; },
  open(id) {   // inside the tap: an iPhone lets it sound only then
    const a = this.of(id); if (!a) return false; this.shut(true); const say = SAY[document.documentElement.lang] || SAY.en, d = document.createElement("dialog"), v = document.createElement("video"), p = document.createElement("p"), b = document.createElement("button"), why = document.createElement("span"), [out, on] = (a.dataset.skip || "").split(" ").map(Number), u = a.dataset.v;
    d.id = "plain"; d.setAttribute("aria-label", a.textContent); v.controls = v.playsInline = true; v.src = site(a.dataset.hd !== undefined && innerWidth >= 1000 ? u.replace(/\.mp4$/, "-hd.mp4") : u);
    if (a.dataset.sub) { const t = document.createElement("track"); Object.assign(t, { kind: "subtitles", srclang: document.documentElement.lang, src: site(a.dataset.sub), default: true }); v.append(t); }
    const name = document.createElement("b"); name.textContent = a.textContent; why.setAttribute("role", "status"); b.type = "button"; b.textContent = say[0]; b.onclick = () => d.close(); p.append(name, why, b); d.append(v, p);
    v.addEventListener("error", () => { why.textContent = say[1]; }); v.addEventListener("playing", () => { why.textContent = ""; });
    if (on) { const step = () => { if (!v.seeking && v.currentTime > out - .06 && v.currentTime < on) v.currentTime = on; if (now?.d === d) requestAnimationFrame(step); }; requestAnimationFrame(step); }
    now = { id, d, v }; document.body.append(d); d.addEventListener("close", () => this.shut()); d.showModal(); let due = document.hidden; const away = () => { if (now?.d !== d) return document.removeEventListener("visibilitychange", away); if (document.hidden) { if (!v.paused && !v.currentTime) { due = true; v.pause(); } } else if (due) { due = false; v.play().catch(() => {}); } }; document.addEventListener("visibilitychange", away); if (!due) v.play().catch(() => {});   // a film that has not begun does not begin in a tab that was left
    if (location.hash !== "#film=" + id) history.pushState({ plain: 1 }, "", "#film=" + id); return true;
  },
  shut(quiet) { if (!now) return; const { d, v } = now; now = null; v.pause(); v.removeAttribute("src"); v.load(); if (d.open) d.close(); d.remove(); if (quiet) return; if (history.state?.plain) history.back(); else history.replaceState(null, "", location.pathname + location.search); },
};
