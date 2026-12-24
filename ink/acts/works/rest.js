// The resting ink: what is there when nobody does anything, what every act comes out of and goes back into. Also the smallest example of an act.
// Every act begins and ends in exactly this sea: put SEA into your shader and call sea(uv, aspect, hand), or use its parts. seaHand() moves the hollow under the hand the same way everywhere.
import { ROOM } from "../stage.js";
export const SEA = `
uniform float time, aspect; uniform vec3 hand;                       // hand: place on the sea (x right, z away), depth of the hollow
const float EYE = .85, PITCH = .30, FOCAL = 1.15;                    // the camera of the black side
vec3 seaRay(vec2 uv){ vec2 q = (uv - .5)*vec2(aspect, 1.); return normalize(vec3(q.x, q.y*.95 - PITCH, FOCAL)); }
float seaH(vec2 p){ vec2 q = p*.34 + vec2(time*.012, -time*.03); q += .9*vec2(noise(q*1.3 + 3.), noise(q*1.1 + 9.)); float a = noise(q), c = noise(q*2.3 + 5.), h = .42*a*a + .13*c*c + .022*noise(p*3.1 - time*.06); vec2 d = p - hand.xy; return h - hand.z*.14*exp(-dot(d, d)*2.); }
vec3 seaN(vec2 p, float t){ float s = .004 + t*.0028, h = seaH(p); return normalize(vec3(h - seaH(p + vec2(s, 0.)), s, h - seaH(p + vec2(0., s)))); }
vec3 sea(vec2 uv){ vec3 d = seaRay(uv); if(d.y > -.004) return vec3(0.); float t = -EYE/d.y; vec2 p = d.xz*t; return wet(seaN(p, t), -d, .015 + t*.010)*exp(-t*.045); }
`;
// one memory for everybody: when an act takes over, the hollow stays where the last one left it
const held = { at: [0, 2], z: 0 };
export const seaHand = () => (S, calm) => { const d = -.30 - (S.hand.y - .5)*.95, t = d < -.02 ? -.85/d : 20, to = [(S.hand.x - .5)*S.w/S.h*t, 1.15*t]; held.at = held.at.map((a, i) => a + (to[i] - a)*Math.min(1, S.dt*6)); held.z += ((calm ? 0 : S.hand.down ? 1.6 : .35) - held.z)*Math.min(1, S.dt*5); return [...held.at, held.z]; };
export default {
  id: "rest", words: { en: ["", ""], ar: ["", ""] },
  async load(S) { this.p = S.program(ROOM + SEA + `in vec2 uv; out vec4 o; void main(){ o = vec4(sea(uv), 1.); }`, undefined, "rest"); this.move = seaHand(); },
  enter() {}, async leave() {}, free() {},
  frame(S) { S.pass(this.p, null, { hand: this.move(S) }); },
};
