// The slow half of the measuring (when does the ink get where) off the main thread, so the page never stutters while somebody reads it.
import { arrive } from "./maps.js";
onmessage = ({ data }) => { const f = arrive(...data); postMessage(f, [f.a.buffer, f.b.buffer, f.dots.buffer]); };
