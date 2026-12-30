import{b7 as f,v as p,b6 as d,r as v,p as h}from"./EditionWorld.astro_astro_type_script_index_0_lang.DwclfvwP.js";import{f as x,s as R,c as w,G as q,w as W,a as y,n as k,m as D,t as S,C as g,o as u}from"./plan.DeaQPne5.js";import"./preload-helper.4QTdcD_W.js";import"./media-base.DZ9PvFge.js";import"./profile.BzIFyfJU.js";import"./works-world.AmCrkhja.js";/*! © 2026 Mohamed Mahmoud. All rights reserved. */const F=async o=>{await x();const n=o.lang==="ar";let r=new f;const e=R(`
    uniform sampler2D tWord; uniform vec2 uWord, uAt; uniform float uScale, uRings; uniform vec3 cInk, cPlum;
    varying vec2 vUv;
    ${q}
    void main(){
      vec2 q = (gl_FragCoord.xy - uRes * .5) / uDpr;
      float r = length(q - vec2(0., -uRes.y / uDpr * .08)) / (min(uRes.x, uRes.y) / uDpr);
      vec3 c = mix(cInk, cPlum, step(.5, fract(r * 9. - uTime * .02)) * smoothstep(1.2, .2, r) * .55 * uRings);
      vec2 wq = (q - uAt) / (uWord * uScale) + .5;
      vec4 w = texture2D(tWord, clamp(wq, 0., 1.)) * step(0., wq.x) * step(wq.x, 1.) * step(0., wq.y) * step(wq.y, 1.);
      c = mix(c, w.rgb, w.a);
      gl_FragColor = vec4(c, 1.);
    }`,{tWord:{value:r},uWord:{value:new p(800,260)},uAt:{value:new p},uScale:{value:1},uRings:{value:0},cInk:{value:w(g.ink)},cPlum:{value:w("#241338")}});let l=0,i=.4;function m(t){const{w:s,h:a}=W(t);e.u.uWord.value.set(s,a);const c=y(800,Math.round(800*a/s));k(c.g,D[n?"ar":"en"][1],0,0,800,c.c.height,g.pumpkin,n,.9),r.dispose(),r=S(c.c,{mips:!0}),e.u.tWord.value=r,i=Math.min(.42,(t.portrait?64:92)/a),l=t.height/2-(t.portrait?92:104)-a*i/2}return m(o.viewport),e.fit(o.viewport),{scene:e.scene,camera:e.camera,resize(t){e.fit(t),m(t)},update({p:t,t:s}){const a=h.inOut(v(u.word[0]+.02,u.word[1],t));e.u.uAt.value.set(0,d(0,l,a)),e.u.uScale.value=d(1,i,a),e.u.uRings.value=v(u.word[0]+.05,u.word[1]+.1,t),e.u.uTime.value=s},dispose(){r.dispose(),e.material.dispose(),e.mesh.geometry.dispose()}}};export{F as default};
