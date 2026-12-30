// Numbers that were counted once stand stamped inside some machines ("12 004"). They change, and they say nothing to a stranger, so the light covers them with the metal
// beside them. For each machine: from left, to right, from above, to below (parts of the picture), how much the band leans, how much it hangs through, and where the metal
// comes from: 0 = from above and below, 1 = from left and right (when lines run along the band). Measured over all steps of a machine; when one is rendered again without its number, its line goes.
export const QUIET = {
  "mk-voice": [[0.409, 0.549, 0.606, 0.6395, 0, 0.004, 0]],
  "job-orbit": [[0.412, 0.546, 0.270, 0.311, 0, 0, 1], [0.386, 0.564, 0.6605, 0.6915, 0, 0.003, 0]],
  "talent-atlas": [[0.472, 0.5415, 0.761, 0.7905, -0.0015, 0, 0]],
  "mk-farm": [[0.487, 0.536, 0.533, 0.575, 0, 0, 0], [0.352, 0.420, 0.7235, 0.7535, 0.0035, 0, 0], [0.4335, 0.5825, 0.737, 0.769, 0, 0.003, 0]],
  "mk-cinema": [[0.308, 0.368, 0.252, 0.299, 0, 0, 0]],
  "mk-downloader": [[0.415, 0.545, 0.327, 0.369, 0, 0, 0], [0.407, 0.5485, 0.5655, 0.6015, 0, 0.001, 0]],
  "mk-cleaner": [[0.3775, 0.503, 0.7655, 0.8005, 0, 0.001, 0]],
  "mk-tones": [[0.485, 0.5885, 0.7845, 0.828, 0, 0, 0]],
  "cake-studio": [[0.390, 0.549, 0.604, 0.6355, 0, 0.003, 1]],
  "mk-educate": [[0.4475, 0.5355, 0.253, 0.285, 0, 0, 0]],
  "the-world": [[0.443, 0.632, 0.8095, 0.8438, -0.0022, 0.0018, 0]],
  "the-darkroom": [[0.481, 0.5435, 0.405, 0.4325, 0, 0, 0], [0.477, 0.579, 0.808, 0.8405, 0, 0, 0]],
};
const NONE = { n: 0, box: new Float32Array(12), arc: new Float32Array(9) }, made = new Map();
/** The same as the light wants it: three boxes at most. base = "m/<machine>". */
export function quiet(base) {
  const l = QUIET[base.slice(2)]; if (!l) return NONE; let q = made.get(base); if (q) return q; q = { n: l.length, box: new Float32Array(12), arc: new Float32Array(9) }; l.forEach((r, i) => { q.box.set(r.slice(0, 4), i * 4); q.arc.set(r.slice(4), i * 3); }); made.set(base, q); return q;
}
