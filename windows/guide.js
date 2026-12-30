// Takes the visitor by the hand: one word at a time, only when he needs it, gone the moment his hand does it, and never again after that.
// Pure logic, no drawing: tested by tools/windows/guide.test.mjs. windows.js writes the words in light on the wall and on the wet road, inside.js on the film itself.

export const WAIT = 2, SHOW = 5, LONG = 3.6;   // seconds: so long nothing is touched before the word comes; before the house does it once itself; and so long that takes
export const SAY = {
  en: { what: { tall: "I made all this", wide: "Every window is something I made" }, climb: "Swipe to climb", walk: { wide: "Scroll to come closer", hand: "Swipe to come closer" }, open: { tall: "Touch a window", wide: "Press a lit window" }, film: { tall: "Touch to play the film", wide: "Press to play the film" }, it: { tall: "Touch it", wide: "Press it" }, all: "All my works" },
  ar: { what: "كل شباك منوّر وراه حاجة عملتها", climb: "اسحب واطلع فوق", walk: { wide: "حرّك عجلة الماوس وقرّب", hand: "اسحب عشان تقرّب" }, open: { tall: "المس شباك", wide: "دوس على شباك منوّر" }, film: "دوس على الصورة وشوف الفيلم", it: { tall: "المسها", wide: "دوس عليها" }, all: "كل شغلي" },
};
/** The word of a lesson, for this language and this shape of the house (hand = a wide screen that is touched, not one with a mouse). */
export const word = (lang, l, shape) => { const w = SAY[lang][l]; return !w ? "" : typeof w === "string" ? w : w[shape] || (shape === "hand" && w.tall) || w.wide; };

/** What the hand could do here and has not done yet. place: street (all of the house), wall (near it), film (a room with a whole film), way (a room whose door leads to the thing itself), else nothing. */
export function lesson(place, shape, knows) {
  const row = { street: shape === "tall" ? ["climb", "open"] : ["open", "walk"], wall: ["open"], film: ["film"], way: ["way"] }[place] || [];
  return row.find((l) => !knows.has(l)) || null;
}

/** knows = what he has done before (a Set); keep(knows) remembers it. */
export function guide({ knows = new Set(), keep = () => {} } = {}) {
  let still = 0, rest = 0, now = null, said = false, play = -1; const shown = new Set();
  return {
    /** His hand did something: the waiting begins again, and the house stops showing. A pointer that only moves (soft) stops the showing, but not the word: who looks for a way with the mouse needs it most. */
    touched(soft = false) { rest = 0; play = -1; if (!soft) still = 0; },
    /** He did it: this word never comes back. */
    did(what) { if (!knows.has(what)) { knows.add(what); keep(knows); } if (now === what) { now = null; said = false; play = -1; } },
    /** Once in every picture. quiet = nothing moves by itself. Gives { say: the word that stands there now or null, show: null or how far the house is in doing it itself, from 0 to 1, now: what he could do }. */
    step(dt, { place, shape, quiet = false }) {
      const l = lesson(place, shape, knows); if (l !== now) { now = l; said = false; play = -1; still = rest = Math.min(still, 0.6); }   // a new place: he looks first
      if (!l) { still = rest = 0; return { say: null, show: null, now: null }; } still += dt; rest += dt; if (still >= WAIT) said = true;
      if (!quiet && said && play < 0 && still >= SHOW && rest >= WAIT && !shown.has(l)) { play = 0; shown.add(l); } if (play >= 0) { play += dt / LONG; if (play >= 1) play = -1; }
      return { say: said ? l : null, show: play >= 0 ? play : null, now: l };
    },
    knows: (what) => knows.has(what),
  };
}
/** A movement that goes there and comes back: 0, up to 1, stands a moment, 0 again. */
export const there = (t) => { const e = (x) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); }; return e(t / 0.38) * (1 - e((t - 0.62) / 0.38)); };
/** The light that runs up the house while nobody climbs: how much brighter floor f is at this second. It starts under the lowest floor, is gone over the highest, and then it is dark for a while. */
export const rising = (t, f, floors, every = 5.5) => { const at = ((t % every) / every) * 1.9 * (floors + 5) - 2.5, d = (f - at) / 1.15; return Math.exp(-d * d); };

/** On the phone one swipe is one step into the house. On the street there is only one way to go, so the first swipe climbs, up or down, and it teaches the house which way this hand climbs.
 *  dy = how far the thumb went (down = positive), way = where he was when he touched, hand = what the house knows (1: he pulls the wall down, -1: he pushes on as on any page). */
export const climbs = (dy, way, hand) => (way < 0.03 && dy ? Math.sign(dy) : hand);
/** Where the phone comes to rest when the thumb lets go. There are two stands, the whole house (0) and the wall (from 1 on); between them no word is in the picture. way = where he is, from = where he was when he touched. A push that is too short for a step stays where it is, as before. */
export const rest = (way, from) => (way <= 0 || way >= 1 ? way : way >= from ? (way > 0.45 ? 1 : way) : way < 0.75 ? 0 : 1);
