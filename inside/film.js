// The movement of an object: its steps lie in one small film; the page needs to run them, wind them back fast and start again at any moment.
// First choice: the browser's own decoder (WebCodecs), step by step. Second: a <video>. Third: the still picture. Whatever fails, the next one takes over.
const KIND = { bad: new Set() }, get = (u, how) => fetch(u).then((r) => { if (!r.ok) throw Error(u + " " + r.status); return r[how](); });
const bitmap = async (u) => { const b = await get(u, "blob"); try { return await createImageBitmap(b, { colorSpaceConversion: "none", premultiplyAlpha: "none" }); } catch { const i = new Image(); i.src = URL.createObjectURL(b); await i.decode(); return i; } };

export class Thing {                      // the pictures of one object
  constructor(L, base) { this.L = L; this.base = base; this.tex = null; this.step = 0; this.got = 0; }
  still() { return (this.first ??= (async () => { const [meta, small] = await Promise.all([get(this.base + ".json", "json"), bitmap(this.base + "-s.webp")]); if (meta.sizes && !meta.pos) { let a = meta.at; meta.pos = meta.sizes.map((s) => { const p = a; a += s; return p; }); meta.end = a; } this.meta = meta; if (!this.moving) this.put(small); small.close?.(); return this; })()); }
  sharp() { return (this.second ??= this.still().then(() => bitmap(this.base + ".webp")).then((b) => { if (!this.moving) this.put(b); b.close?.(); }).catch(() => {})); }
  whole() { if (!this.third) { const p = (this.third = this.still().then(() => this.pour()).catch((e) => { if (this.third === p) this.let(); throw e; })); p.catch(() => {}); } return this.third; }
  async pour() {                          // the film as it comes down the line, piece by piece
    const m = this.meta, stop = (this.stop = new AbortController()), r = await fetch(this.base + ".mp4", { signal: stop.signal }); if (!r.ok) throw Error(this.base + " " + r.status);
    let n = 0, d = new Uint8Array(Math.max(+r.headers.get("content-length") || 0, m.end || 0)); this.data = d; this.since = performance.now(); const g = r.body?.getReader?.(); if (!g) { d = new Uint8Array(await r.arrayBuffer()); n = d.length; }
    while (g) { const { done, value } = await g.read(); if (this.stop !== stop) throw Error("no longer wanted"); if (done) break; if (n + value.length > d.length) { const e = new Uint8Array((n + value.length) * 2); e.set(d.subarray(0, n)); this.data = d = e; } d.set(value, n); this.got = n += value.length; this.heard?.(); }
    this.got = n; this.full = true; return (this.data = d.subarray(0, n));
  }
  soon() {                                // enough of it to begin: two key steps, and the rest comes faster than it is played
    return (this.part ??= new Promise((ok, no) => { const m = this.meta, two = m.pos?.[Math.min(2 * m.key, m.pos.length - 1)]; this.heard = () => { if (two && this.got > two && (m.end - this.got) * (performance.now() - this.since) / this.got < 700 * m.pos.length / m.fps) ok(); }; this.whole().then(ok, no); }));
  }
  let() { this.stop?.abort(); this.stop = this.heard = this.third = this.part = this.data = null; this.got = 0; this.full = false; }
  halt() { if (this.third && !this.full) this.let(); }        // passed by: the line belongs to the object that is looked at
  put(src) { if (!this.tex) this.tex = this.L.texture(src); else this.L.fill(this.tex, src); }
  again() { this.tex = null; this.first = this.second = null; this.moving = false; return this.sharp(); }   // after the picture memory was lost
  drop() { if (this.tex) this.L.gl.deleteTexture(this.tex); this.tex = null; this.first = this.second = null; this.moving = false; this.let(); }
}

export class Deck {                        // the one player: it belongs to the object that stands in the light
  constructor(L) { this.L = L; this.ready = []; this.when = new Map(); this.id = 0; }
  async open(thing) {
    this.close(); this.thing = thing; const mine = (this.turn = (this.turn || 0) + 1); await thing.still(); if (mine !== this.turn) return false; const m = thing.meta;
    if (!m.sizes || m.sizes.length < 2) return false; this.n = m.sizes.length; this.ms = 1000 / m.fps;
    if (typeof VideoDecoder === "function" && !KIND.bad.has("codec")) { const cfg = { codec: m.codec, codedWidth: m.w, codedHeight: m.h, description: Uint8Array.from(atob(m.desc), (c) => c.charCodeAt(0)), optimizeForLatency: true }; let can = false; try { can = (await VideoDecoder.isConfigSupported(cfg)).supported; } catch {} if (can) { await thing.soon(); if (mine !== this.turn) return false; this.cfg = cfg; this.fresh(); return true; } KIND.bad.add("codec"); }
    if (KIND.bad.has("video")) return false; await thing.whole(); if (mine !== this.turn) return false; const v = (this.video = Object.assign(document.createElement("video"), { muted: true, playsInline: true, loop: true, preload: "auto" })); v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.className = "far"; document.body.append(v); v.src = this.url = URL.createObjectURL(new Blob([thing.data], { type: "video/mp4" })); return true;
  }
  fresh() { const born = ++this.id; if (this.dec && this.dec.state !== "closed") this.dec.close(); this.drop(); this.dec = new VideoDecoder({ output: (f) => { const w = born === this.id ? this.when.get(f.timestamp) : null; if (!w) return f.close(); this.when.delete(f.timestamp); this.ready.push({ f, ...w }); }, error: () => { if (born === this.id) this.fail("codec"); } }); this.dec.configure(this.cfg); this.c = 0; }
  drop() { for (const r of this.ready) r.f.close(); this.ready = []; this.when.clear(); }
  fail(kind) { KIND.bad.add(kind); const t = this.thing; this.close(); if (t) { this.thing = t; t.moving = false; this.open(t).then((ok) => ok && this.play(0)); } }
  close() { this.turn = (this.turn || 0) + 1; this.id++; if (this.dec && this.dec.state !== "closed") this.dec.close(); this.dec = null; this.drop(); this.plan = null; if (this.video) { this.video.pause(); this.video.remove(); URL.revokeObjectURL(this.url); this.video = null; } this.thing = null; }

  // ---- what comes next, and when
  play(from = 0, now = performance.now(), before = 0) {        // on and on from this step
    if (this.video) { if (from === 0) this.video.currentTime = 0; this.video.play().catch(() => {}); return; } if (!this.dec) return;
    const key = Math.floor(from / this.thing.meta.key) * this.thing.meta.key, n = this.n, ms = this.ms; if (this.plan) this.fresh(); this.next = null; this.lag = 0;
    this.plan = (function* () { for (let i = 0; i < before; i++) yield null; for (let i = key, t = now - (from - key) * ms; ; i++, t += ms) yield { i: i % n, t }; })();
  }
  wind(now = performance.now()) {                               // back to the beginning, fast, like a spring being wound; then on. Returns how long that takes
    const m = this.thing?.meta; if (this.video) { this.play(0); return 0; } if (!this.dec || !m) return 0; const step = this.thing.step, keys = []; for (let i = Math.floor(step / m.key) * m.key; i > 0; i -= m.key) keys.push(i);
    const long = 220 + 480 * (step / this.n), n = this.n, ms = this.ms; this.fresh(); this.next = null; this.lag = 0;
    this.plan = (function* () { let k = 0; for (const i of keys) { const u = k++ / Math.max(1, keys.length), e = u < 0.5 ? Math.sqrt(u / 2) : 1 - Math.sqrt((1 - u) / 2); yield { i, t: now + long * (0.5 * u + 0.5 * e) }; } for (let i = 0, t = now + long; ; i++, t += ms) yield { i: i % n, t }; })(); return long;
  }
  tick(now = performance.now()) {                               // once in every picture of the page
    const th = this.thing; if (!th) return;
    if (this.video) { const v = this.video; if (v.readyState >= 2 && v.currentTime !== this.last) { this.last = v.currentTime; try { th.put(v); } catch { return this.fail("video"); } this.look(th); th.step = Math.floor(v.currentTime * th.meta.fps) % this.n; } return; }
    if (!this.dec || !this.plan || this.dec.state !== "configured") return; const m = th.meta;
    while (this.when.size + this.ready.length < 6) { let x = this.next || this.plan.next().value; if (!x) break; if (m.pos[x.i] + m.sizes[x.i] > th.got && !th.full) { this.next = x; break; } if (this.next) { this.next = null; this.lag = Math.max(this.lag, now - x.t + 40); } this.when.set(++this.c, { i: x.i, t: x.t + this.lag }); try { this.dec.decode(new EncodedVideoChunk({ type: x.i % m.key ? "delta" : "key", timestamp: this.c, data: th.data.subarray(m.pos[x.i], m.pos[x.i] + m.sizes[x.i]) })); } catch { return this.fail("codec"); } }
    let show = null; while (this.ready.length && this.ready[0].t <= now) { show?.f.close(); show = this.ready.shift(); }
    if (show) { try { th.put(show.f); if (!th.moving && this.L.gl.getError()) throw 0; } catch { show.f.close(); return this.fail("codec"); } show.f.close(); th.step = show.i; if (!this.look(th)) return; if (now - show.t > 700) this.late(now); }
  }
  late(now) { const s = this.thing.step; this.play(s, now); }    // the tab slept: go on from here, do not race after it
  look(th) { if (!th.moving) { th.moving = true; if (!this.L.seen(th.tex)) { this.fail(this.video ? "video" : "codec"); th.again(); return false; } } return true; }
}
