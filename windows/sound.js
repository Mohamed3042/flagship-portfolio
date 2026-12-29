// The sound of the house: rain outside, the same rain dull behind the glass, drops, a far thunder, a car, the rattle of a projector, a switch, a door.
// Real recordings (sounds/SOUNDS.md). Nothing sounds before the first touch; the button beside it stands there from the beginning.
const FILES = ["rain", "pane", "drip1", "drip2", "drip3", "thunder", "car", "reel", "clock", "hum", "switch", "door", "paper"], KEY = "mk-windows-sound";
export function sound({ button, base = "sounds/", say }) {
  let ctx = null, bus = null, dull = null, on = true, want = { inside: 0, room: "", quiet: 0, height: 0 }, next = { drip: 2, thunder: 34 }; const buffers = {}, beds = {}; try { on = localStorage.getItem(KEY) !== "off"; } catch { /* nothing remembered */ }
  const live = () => on && !!ctx && ctx.state === "running", show = () => { const l = live(); button.setAttribute("aria-pressed", String(l)); button.setAttribute("aria-label", l ? say.off : say.on); button.classList.toggle("off", !l); }; show();   // the button tells the truth: crossed out until the sound really runs
  const rnd = (a, b) => a + Math.random() * (b - a), glide = (p, v, s = 0.5) => p.setTargetAtTime(v, ctx.currentTime, s);

  /** Only from a touch (pointerup or a key): a phone opens its ears for nothing else. */
  function wake() {
    if (!on) return; if (ctx) { if (ctx.state !== "running" && !document.hidden) ctx.resume(); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return; try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch { /* only on some phones */ }
    ctx = new C(); ctx.onstatechange = show; bus = ctx.createGain(); bus.gain.value = 0; const soft = ctx.createDynamicsCompressor(); bus.connect(soft).connect(ctx.destination); dull = ctx.createBiquadFilter(); dull.type = "lowpass"; dull.frequency.value = 9000; dull.connect(bus); ctx.resume(); glide(bus.gain, 0.8, 1.6);
    for (const f of FILES) fetch(base + f + ".mp3").then((r) => { if (!r.ok) throw new Error(f + " " + r.status); return r.arrayBuffer(); }).then((b) => ctx.decodeAudioData(b)).then((b) => { buffers[f] = b; if (["rain", "pane", "reel", "clock", "hum"].includes(f)) bed(f); }).catch((e) => console.warn("sound: " + e.message));
  }
  function bed(name) { const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = buffers[name]; s.loop = true; g.gain.value = 0; s.connect(g).connect(name === "rain" ? dull : bus); s.start(0, rnd(0, s.buffer.duration)); beds[name] = g; }
  /** One single sound; pan -1 to 1; never twice the same speed. */
  function play(name, gain = 0.5, pan = 0, rate = 1) { if (!ctx || !on || !buffers[name] || ctx.state !== "running") return; const s = ctx.createBufferSource(), g = ctx.createGain(), p = ctx.createStereoPanner ? ctx.createStereoPanner() : null; s.buffer = buffers[name]; s.playbackRate.value = rate * rnd(0.94, 1.06); g.gain.value = gain; if (p) { p.pan.value = pan; s.connect(g).connect(p).connect(want.inside > 0.5 && (name === "car" || name === "thunder" || name.startsWith("drip")) ? dull : bus); } else s.connect(g).connect(bus); s.start(); }

  /** Told in every frame: how far inside he is, which bed of sound the room has, how much a film wants silence. */
  let last = -1; function hear(o, clock) {
    want = { ...want, ...o }; if (!ctx || ctx.state !== "running") return; if (clock - last > 0.12 || clock < last) { last = clock; const i = want.inside, q = 1 - 0.93 * want.quiet; if (beds.rain) glide(beds.rain.gain, (0.62 - 0.36 * i - 0.12 * want.height * (1 - i)) * q, 0.35); glide(dull.frequency, 9000 * Math.pow(0.075, i), 0.25); if (beds.pane) glide(beds.pane.gain, (0.05 + 0.26 * i) * q, 0.4); for (const b of ["reel", "clock", "hum"]) if (beds[b]) glide(beds[b].gain, want.room === b ? { reel: 0.13, clock: 0.2, hum: 0.1 }[b] * i * q : 0, 0.5); }
    if (clock > next.drip) { next.drip = clock + rnd(1.6, 7); play("drip" + (1 + Math.floor(rnd(0, 3))), rnd(0.05, 0.16) * (1 - 0.6 * want.quiet), rnd(-0.8, 0.8)); } if (clock > next.thunder) { next.thunder = clock + rnd(70, 150); play("thunder", 0.42 * (1 - 0.8 * want.quiet), rnd(-0.5, 0.5), 0.9); }
  }
  button.addEventListener("click", () => { on = !live(); try { localStorage.setItem(KEY, on ? "on" : "off"); } catch { /* not remembered */ } show(); if (on) { wake(); if (ctx) glide(bus.gain, 0.8, 0.4); } else if (ctx) glide(bus.gain, 0, 0.12); });
  document.addEventListener("visibilitychange", () => { if (ctx) document.hidden ? ctx.suspend() : on && ctx.resume(); }); addEventListener("pageshow", () => { if (ctx && on) ctx.resume(); });
  return { wake, hear, play, get on() { return on; }, get state() { return { on, ctx: ctx && ctx.state, loaded: Object.keys(buffers).length, beds: Object.fromEntries(Object.entries(beds).map(([k, g]) => [k, +g.gain.value.toFixed(3)])) }; } };
}
