// Sound: only real recordings (all CC0), only after a touch, and off when he says off. The microphone is heard here and nowhere else.
let ac = null, out = null, room = null, want = true; const bank = new Map(), files = new Map(), loops = new Set(), told = new Set();
try { want = localStorage.getItem('press-sound') !== 'off'; } catch {}
export const state = () => !want ? 'off' : ac && ac.state === 'running' ? 'on' : 'wait';
export const onstate = f => told.add(f); const tell = () => told.forEach(f => f(state()));
export const context = () => ac; export const rate = () => ac ? ac.sampleRate : 44100;

export function wake() {                                   // called on every finger that comes up, until it really runs
  if (!want) return; if (!ac) {
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A({ latencyHint: 'interactive' });
    const lim = ac.createDynamicsCompressor(); lim.threshold.value = -9; lim.ratio.value = 6; lim.attack.value = .003; lim.release.value = .18; out = ac.createGain(); out.gain.value = .9; out.connect(lim); lim.connect(ac.destination);
    room = ac.createConvolver(); room.buffer = hall(ac); const w = ac.createGain(); w.gain.value = .34; room.connect(w); w.connect(out); ac.onstatechange = tell;
  }
  try { if (navigator.audioSession && !mic.on) navigator.audioSession.type = 'playback'; } catch {}
  if (ac.state !== 'running') ac.resume().then(tell, () => {}); tell(); for (const [k, u] of files) if (!bank.has(k)) load(k, u);
}
export function set(on) { want = on; try { localStorage.setItem('press-sound', on ? 'on' : 'off'); } catch {} if (!on) { ac?.suspend().then(tell, tell); } else wake(); tell(); }
document.addEventListener('visibilitychange', () => { if (!ac) return; if (document.hidden) ac.suspend(); else if (want) ac.resume().then(tell, () => {}); });

// the answer of an iron room: noise that dies, darker as it goes
function hall(ac) { const n = Math.round(ac.sampleRate * 1.5), b = ac.createBuffer(2, n, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let y = 0; for (let i = 0; i < n; i++) { const t = i / n, k = .5 - .44 * t; y += ((Math.random() * 2 - 1) - y) * k; d[i] = y * Math.exp(-t * 6.5) * (i < 400 ? i / 400 : 1); } } return b; }

export function have(list) { for (const [k, u] of Object.entries(list)) if (!files.has(k)) { files.set(k, u); if (ac) load(k, u); } }
function load(k, u) { if (bank.has(k)) return bank.get(k); const p = fetch(u).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => new Promise((y, n) => ac.decodeAudioData(b, y, n))).then(b => { bank.set(k, b); return b; }).catch(() => { bank.delete(k); return null; }); bank.set(k, p); return p; }
export async function samples(k) { if (!ac) return null; const b = await load(k, files.get(k)); return b ? b.getChannelData(0) : null; }

const turn = new Map();
// play('thud', {gain, rate, pan, wet, at, off, dur}) ; 'thud' may be a list of takes, never the same one twice in a row
export function play(k, o = {}) {
  if (!ac || !want || ac.state !== 'running') return null; if (Array.isArray(k)) { const id = k.join(), i = ((turn.get(id) ?? Math.floor(Math.random() * k.length)) + 1 + Math.floor(Math.random() * (k.length - 1))) % k.length; turn.set(id, i); k = k[i]; }
  const b = bank.get(k); if (!b || b.then) { if (files.has(k)) load(k, files.get(k)); return null; } return start(b, o);
}
export function start(b, o = {}) {
  if (b instanceof Float32Array) { const x = ac.createBuffer(1, b.length, ac.sampleRate); x.copyToChannel(b, 0); b = x; }
  const s = ac.createBufferSource(); s.buffer = b; s.playbackRate.value = (o.rate || 1) * (o.exact || o.loop ? 1 : 1 + (Math.random() - .5) * .09); s.loop = !!o.loop;
  const g = ac.createGain(), t = ac.currentTime + (o.at || 0), v = (o.gain ?? 1) * (o.exact || o.loop ? 1 : .9 + Math.random() * .2); g.gain.setValueAtTime(o.fade ? 0 : v, t); if (o.fade) g.gain.linearRampToValueAtTime(v, t + o.fade);
  let end = g; if (o.low) { const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.low; s.connect(f); f.connect(g); s.low = f; } else s.connect(g);
  if (o.pan && ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, o.pan)); g.connect(p); end = p; }
  end.connect(out); if (o.wet !== 0) { const w = ac.createGain(); w.gain.value = o.wet ?? .35; end.connect(w); w.connect(room); }
  let look = null; if (o.look) { look = ac.createAnalyser(); look.fftSize = 512; g.connect(look); }
  if (o.dur) s.start(t, o.off || 0, o.dur); else s.start(t, o.off || 0); const h = { s, g, level: meter(look), t0: t, set(v, k = .08) { g.gain.setTargetAtTime(v, ac.currentTime, k); }, speed(v, k = .06) { s.playbackRate.setTargetAtTime(v, ac.currentTime, k); }, stop(k = .06) { try { g.gain.setTargetAtTime(0, ac.currentTime, k); s.stop(ac.currentTime + k * 6); } catch {} loops.delete(h); } };
  s.onended = () => { loops.delete(h); o.done?.(); }; if (o.loop) loops.add(h); return h;
}
export function loop(k, o = {}) { return play(k, { loop: true, fade: .6, wet: .1, ...o }); }
export const hush = () => { for (const h of loops) h.stop(.12); };
function meter(a) { if (!a) return () => 0; const d = new Float32Array(a.fftSize); return () => { a.getFloatTimeDomainData(d); let s = 0; for (const v of d) s += v * v; return Math.sqrt(s / d.length); }; }

// ---------- the microphone ----------
export const mic = {
  on: false, no: false, level: 0, wave: new Float32Array(512), keep: null, stream: null,
  async open() {                                           // true when he allows it; false when he does not or there is none
    if (mic.on) return true; if (!navigator.mediaDevices?.getUserMedia) { mic.no = true; return false; } if (!ac) wake(); if (!ac) return false;
    try { if (navigator.audioSession) navigator.audioSession.type = 'play-and-record'; } catch {}
    try { mic.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: true } }); } catch { mic.no = true; try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {} return false; }
    if (ac.state !== 'running') await ac.resume().catch(() => {}); mic.src = ac.createMediaStreamSource(mic.stream); const take = d => { let s = 0; for (let i = 0; i < d.length; i++) s += d[i] * d[i]; mic.level += (Math.sqrt(s / d.length) - mic.level) * .4; if (mic.keep) mic.keep.push(new Float32Array(d)); mic.wave.set(d.subarray(0, 512)); };
    try {
      await ac.audioWorklet.addModule(URL.createObjectURL(new Blob([`registerProcessor('ear', class extends AudioWorkletProcessor { constructor(){ super(); this.b = new Float32Array(1024); this.n = 0; } process(i){ const d = i[0][0]; if (d) { this.b.set(d, this.n); this.n += d.length; if (this.n >= 1024) { this.port.postMessage(this.b.slice()); this.n = 0; } } return true; } })`], { type: 'text/javascript' })));
      mic.node = new AudioWorkletNode(ac, 'ear', { numberOfOutputs: 1 }); mic.node.port.onmessage = e => take(e.data);
    } catch { mic.node = ac.createScriptProcessor(1024, 1, 1); mic.node.onaudioprocess = e => take(e.inputBuffer.getChannelData(0)); }
    const mute = ac.createGain(); mute.gain.value = 0; mic.src.connect(mic.node); mic.node.connect(mute); mute.connect(ac.destination); mic.on = true; mic.no = false; return true;
  },
  record() { mic.keep = []; },
  taken() { const k = mic.keep || []; mic.keep = null; const n = k.reduce((a, b) => a + b.length, 0), x = new Float32Array(n); let i = 0; for (const b of k) { x.set(b, i); i += b.length; } return x; },
  close() { if (!mic.on) return; mic.on = false; mic.keep = null; mic.level = 0; try { mic.src.disconnect(); mic.node.disconnect(); mic.stream.getTracks().forEach(t => t.stop()); if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {} },
};
