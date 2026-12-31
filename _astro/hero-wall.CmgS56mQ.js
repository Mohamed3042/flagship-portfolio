import{T as L,X as P,a0 as U,y as E,n as z,V as I,M as Y,b as q,c as K,a1 as Z,a2 as J,Z as _,a3 as Q,a4 as ee}from"./EditionWorld.astro_astro_type_script_index_0_lang.GrzVKqou.js";/*! © 2026 Mohamed Mahmoud. All rights reserved. */const te=`
  varying vec2 vN;
  void main(){ vN = position.xy; gl_Position = vec4(position.xy, .99999, 1.); }`,ue=`
  uniform sampler2D uType;
  uniform float uAsp, uBend, uHor, uTime, uLevel, uMix, uShift, uParX, uIntro, uNameGo, uSmallGo, uRoleGo, uNameOn, uLit, uCellN, uBare;
  uniform vec3 uTint, uTintB, uTint2, uTint2B;
  uniform sampler2D uStrip; uniform vec4 uNR; uniform float uNMode; uniform vec3 uMkC; uniform float uNameL; uniform float uWash;
  uniform float uWdSide;
  uniform float uWdMkDim;
  uniform float uTagL;
  uniform vec2 uWdEdge;
  uniform float uFineOff;
  uniform float uWdTk;
  uniform float uWdAO, uWdFx;
  ${Z}
  varying vec2 vN;
  float nameAt(vec2 tuv, float r){ if (uNMode < .5) return r; float y = (tuv.y - uNR.x) / uNR.y; if (y <= 0. || y >= 1.) return 0.; return texture2D(uStrip, vec2(tuv.x * uNR.z + uNR.w, y)).r; }
  float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }

  float aline(float x, float w){ float d = abs(fract(x - .5) - .5) / max(fwidth(x), 1e-5); return 1. - smoothstep(w * .5, w * .5 + 1., d); }
  void main(){
    vec2 n = vN;

    float tx = uBend, ty = uBend / uAsp;
    float rx = n.x * tx + uParX, ry = (n.y - uHor) * ty;
    float u = atan(rx), v = ry / sqrt(1. + rx * rx);
    float U = u / atan(tx);
    float V = v / ty + uHor - uShift;

    float cell = 2. * atan(tx) / uCellN;
    vec2 wc = vec2(u, v - uShift * ty) / cell;
    vec2 pc = wc / 6., pid = floor(pc);

    float th = hash(pid + 11.) * .8;

    if (uWash > 0.) th = clamp(.62 * (U * .5 + .5) + .38 * hash(pid + 11.), 0., 1.) * .8;
    float w = step(th, uMix * 1.25 - .05 * hash(floor(wc) + 3.));
    vec3 tint = mix(uTint, uTintB, w), tint2 = mix(uTint2, uTint2B, w);

    float beat = uTime / (.35 + .55 * hash(pid + 5.))     + hash(pid + 1.) * 9.;
    float k0 = hash(pid + floor(beat) * 1.7), k1 = hash(pid + (floor(beat) - 1.) * 1.7), e = smoothstep(0., .12, fract(beat));
    float lit = mix(step(.9, k1) * (.35 + .65 * fract(k1 * 13.1)), step(.9, k0) * (.35 + .65 * fract(k0 * 13.1)), e) * uLit;

    float pb = uTime * 3.2 + hash(pid + 31.) * 7., pk = hash(pid + floor(pb) * 2.9);
    float pulse = step(.92, pk) * pow(1. - fract(pb), 3.) * uLit;
    float glint = step(.9, hash(pid + floor(uTime * 5. + hash(pid + 17.) * 5.) * 3.7)) * uLit;
    vec2 ci = floor(wc);
    float cellOn = (.12 + .88 * hash(pid * 1.3 + floor(uTime * 2.3 + hash(pid + 7.) * 4.))) * (.7 + .3 * hash(ci + floor(uTime * 2.3 + hash(ci) * 4.)));
    vec2 pf = fract(pc);
    #ifdef WNX_BARE
    vec3 panel = vec3(0.);
    #else
    vec3 panel = mix(tint, tint2, pf.x * .6 + hash(pid + 2.) * .4) * (lit * cellOn * .2 + pulse * step(.45, hash(ci + floor(pb) + 9.)) * .6) * (.55 + .45 * pf.y);

    panel *= 1. - uMkC.z * (1. - smoothstep(.35, 1., length((n - uMkC.xy) * vec2(uAsp, 1.)))) * (1. - .4 * step(.92, pk) * step(lit, .01));
    #endif
    vec3 col = mix(vec3(.004, .0045, .0055) + tint * .01, vec3(.0055, .0042, .0042), uWdRed * uWash) + panel * .22 * (1. - uWash);

    float fine = (aline(wc.x, 1.) + aline(wc.y, 1.)) * (1. - uFineOff);
    float major = max(aline(pc.x, 1.3), aline(pc.y, 1.3)) * (1. - uFineOff);
    vec2 dpc = abs(fract(pc - .5) - .5) / max(fwidth(pc), 1e-5);
    float cross = (1. - smoothstep(1., 2., min(dpc.x, dpc.y))) * (1. - smoothstep(5., 6.5, max(dpc.x, dpc.y))) * (1. - uFineOff);
    vec3 lineC = mix(mix(vec3(.55, .58, .62), tint2, .25), vec3(.58), uWash);
    col += lineC * (min(fine, 1.) * .012 + major * .018 + cross * (.15 + .9 * glint));

    vec2 tuv = vec2(U * .5 + .5, V * .5 + .5);


    vec2 tuvT = uNMode > .5 ? tuv + vec2(0., uShift * .5) : tuv;
    #ifdef WNX_BARE
    vec4 ty4 = vec4(0.);
    #else
    vec4 ty4 = (tuvT.x > 0. && tuvT.x < 1. && tuvT.y > 0. && tuvT.y < 1.) ? texture2D(uType, tuvT) : vec4(0.);
    #endif
    float g = hash(floor(gl_FragCoord.xy / 2.) + floor(uTime * 24.) * 1.3);
    float led = 1. - .45 * min(fine, 1.);
    float nm = nameAt(tuv, ty4.r) * step(uNameGo * 1.02, g) * uNameOn * uIntro * (1. - uBare);
    float sm = ty4.g * step(mix(uSmallGo, uRoleGo, smoothstep(.8, .95, ty4.g)) * 1.02, g) * uIntro * (1. - uBare);
    float shim = .72 + .56 * hash(floor(wc * 2.) + floor(uTime * 8. + hash(floor(wc * 2.) + 4.) * 3.) * 1.9);
    if (uNMode < .5) col = mix(col, vec3(.066, .072, .08) * uNameL * led * shim, nm);
    col = mix(col, mix(mix(vec3(.17, .185, .2), vec3(.36, .385, .42) * uTagL, smoothstep(.58, .62, ty4.g)), vec3(.64, .68, .72) * mix(1., 1.6, uNameL > 1. ? 1. : 0.), smoothstep(.8, .95, ty4.g))         * (.8 + .2 * led) * (.82 + .36 * hash(floor(wc * 2.) + floor(uTime * 8. + hash(floor(wc * 2.) + 6.) * 3.) * 2.3)), sm);


    float wv = .5 + .5 * sin(U * 2.6 - V * 1.2 - uTime * 1.6);
    col *= mix(1., .35 + (uNMode > .5 ? 1.3 : 1.73) * wv * wv, uLit * max(0., 1. - sm * smoothstep(.8, .95, ty4.g) - (uNMode > .5 ? .6 * sm * smoothstep(.5, .54, ty4.g) : 0.)));

    float side = smoothstep(1.1, .25, abs(n.x)), vert = smoothstep(1.15, .35, abs(n.y - uHor * .6));
    col *= mix(.16, 1., side * vert) * uLevel;






    if (uWash > 0.) {
      vec2 ww = vec2(u, v - uShift * ty) / uWdSide + vec2(.5, .62);
      wdSP = vec2(n.x * uAsp, n.y) * .5;
      wdTk = uWdTk; wdFine = 1. - uFineOff;
      vec3 wd = wdColor(ww, uTime);
      float nb = smoothstep(-.02, .03, tuv.y - uNR.x) * smoothstep(-.02, .03, uNR.x + uNR.y - tuv.y);
      float mk0 = wdMk;
      wd -= mk0;
      wd *= 1. - .6 * nb * uNMode * uNameOn;
      wd *= 1. - uWdMkDim * (1. - smoothstep(.25, .6, length((n - uMkC.xy) * vec2(uAsp, 1.))));
      wd += mk0;

      wd *= 1. - mix(.8, .97, uTagL > 1. ? 1. : 0.) * smoothstep(uTagL > 1. ? .006 : .015, uTagL > 1. ? .07 : .1, (tuvT.x > 0. && tuvT.x < 1. && tuvT.y > 0. && tuvT.y < 1.) ? texture2D(uType, tuvT, 3.5).g : 0.) * (1. - (tuvT.y > .6 ? uRoleGo : uSmallGo)) * uIntro * (1. - uBare);








      vec2 wdWid = uWdEdge / (vec2(uAsp < 1. ? .25 : .3, uAsp < 1. ? .33 : .19) * 1.65);
      float fo = wdHlEdge((n - uWdHlC) * wdWid, uAsp);



      vec3 wdD = max(mix(wd * fo, vec3(1.), wdGl * .16), 0.);
      vec3 wdOut = mix(wdD / 12.92, pow((wdD + .055) / 1.055, vec3(2.4)), step(.04045, wdD));
      if (uWdAO > 0.) {











      vec3 wdA = max(mix(wd * fo / max(uWdLevel, 1e-3), vec3(1.), wdGl * .16), 0.);
      vec2 suv = n * .5 + .5;
      float wdK = 1.3 * smoothstep(1.2, 0., length(suv - .5));
      vec3 T = wdA * wdK;
      vec3 Lt = mix(T / 12.92, pow((T + .055) / 1.055, vec3(2.4)), step(.04045, T));
      float pk = max(Lt.r, max(Lt.g, Lt.b));
      if (pk >= .76) { float nP = min(pk, .95)  , d0 = .24, p0 = d0 * d0 / (1. - nP) - d0 + .76; Lt *= p0 / pk; }
      float ym = min(Lt.r, min(Lt.g, Lt.b));
      float xm = ym < .04 ? sqrt(max(ym, 0.) / 6.25) : ym + .04;
      vec3 pre = Lt + (xm - ym);





      pre *= mix(1. / mix(1., smoothstep(1.25, .35, length((suv - .5) * vec2(uAsp, 1.))), .55), 1. / max(pow(wdK, 2.2), 1e-3), uWdFx);
      wdOut = mix(wdOut, pre, uWdAO);
      }
      col += wdOut * uWash * (1. - .85 * sm);
    }



    if (uNMode > .5) col = mix(col, vec3(.066, .072, .08) * uNameL * (1. + .7 * uWash) * (1. - .14 * min(fine, 1.)) * (1. + (shim - 1.) * .35) * mix(1., .78 + .44 * wv * wv, uLit) * mix(.55, 1., side * vert) * uLevel, nm);
    gl_FragColor = vec4(col, 1.);
  }`;function oe(M){const m=document.createElement("canvas");m.width=m.height=4;const T=new L(m);T.generateMipmaps=!0,T.minFilter=P;const s=document.createElement("canvas");s.width=s.height=4;const p=new L(s);p.wrapS=U,p.generateMipmaps=!0,p.minFilter=P;const e={uType:{value:T},uStrip:{value:p},uNR:{value:new I(0,1,1,0)},uNMode:{value:0},uMkC:{value:new z(0,0,0)},uNameL:{value:1},uAsp:{value:.46},uBend:{value:.55},uHor:{value:-.12},uTime:{value:0},uLevel:{value:1},uShift:{value:0},uParX:{value:0},uIntro:{value:1},uBare:{value:0},uFineOff:{value:0},uNameGo:{value:0},uSmallGo:{value:0},uRoleGo:{value:0},uNameOn:{value:1},uLit:{value:1},uCellN:{value:32},uWash:{value:0},uWdSide:{value:1},uWdEdge:{value:new E(.25,.33)},uWdHlC:{value:new E},uWdMkDim:{value:0},uTagL:{value:1},uWdTk:{value:1},uWdAO:{value:0},uWdFx:{value:0},uMix:M.uMix,uTint:M.uTint,uTintB:M.uTintB,uTint2:M.uTint2,uTint2B:M.uTint2B},x=new Y(new q(2,2),new K({uniforms:_?Object.assign(e,Q):e,defines:{...J},vertexShader:te,fragmentShader:ue,depthWrite:!1,depthTest:!1,toneMapped:!1}));x.frustumCulled=!1,x.renderOrder=-100;{const u=new E;let t=null;x.onBeforeRender=()=>{const a=globalThis.__hlProbe,o=e;a&&(u.copy(o.uWdEdge.value),typeof a.edge=="number"&&o.uWdEdge.value.multiplyScalar(a.edge),typeof a.word=="number"&&o.uWdWordAmt&&(t=o.uWdWordAmt.value,o.uWdWordAmt.value*=a.word))},x.onAfterRender=()=>{const a=globalThis.__hlProbe,o=e;a&&(o.uWdEdge.value.copy(u),t!==null&&o.uWdWordAmt&&(o.uWdWordAmt.value=t,t=null))}}function H(u){e.uAsp.value=u;const t=u>1?1+.078*2*u/.725:1+.077*2*u/.72;e.uBend.value=Math.min(1.8,Math.sqrt(t*t-1)/.88),e.uHor.value=-.12,e.uCellN.value=u<1?30:46,e.uWdSide.value=2*Math.atan(e.uBend.value)*(u<1?2.13:1),e.uWdTk.value=ee(u)/(Math.tan(e.uWdSide.value/8)/e.uBend.value/2),e.uWdEdge.value.set((u<1?.25:.3)*1.65,(u<1?.33:.19)*1.65);{const a=e;a.uWdPicZ&&(a.uWdPicZ.value=u<1?1/.6:1,a.uWdScr.value=2*Math.atan(e.uBend.value)/e.uWdSide.value,a.uWdScrH&&(a.uWdScrH.value=2*(e.uBend.value/u)/e.uWdSide.value),a.uWdSideF.value=u<1?0:.3)}{const a=e.uWdMid,o=e.uWdSpan;if(a&&o){const k=Math.atan(e.uBend.value)/e.uWdSide.value,i=e.uBend.value/u;a.value.set(.5,.62+.12*i/e.uWdSide.value),o.value.set(k,i*.85/e.uWdSide.value)}}}function X(u,t,a,o,k){const i=u.lang==="ar",l=Math.min(k,3)*(t.portrait?1:1.25);e.uWdAO.value=1;const S=[m.width,m.height,s.width,s.height];m.width=Math.round(a*l),m.height=Math.round(o*l);const f=m.getContext("2d");f.clearRect(0,0,m.width,m.height),f.textBaseline="alphabetic",f.direction=i?"rtl":"ltr";const w=i?'"Cairo Variable", sans-serif':'"Space Grotesk Variable", sans-serif',W={name:[],role:[],tag:[],hint:[]},b=(d,r,n,v,h)=>{f.font=n,f.fillStyle=v,f.direction=i?"rtl":"ltr",f.textAlign=i?"right":"left";const c=f.measureText(d),g=c.width,y=c.actualBoundingBoxAscent,D=c.actualBoundingBoxDescent,R=t.align==="center"?t.x*a-g/l/2:i?a*(1-t.x)-g/l:t.x*a,G=r*o+(y-D)/2/l;f.fillText(d,i?R*l+g:R*l,G*l),h.push([Math.round(R),Math.round(G-y/l),Math.round(g/l),Math.round((y+D)/l)])},O=(d,r,n,v)=>{f.font=`${r} 100px ${w}`;const h=Math.max(...d.map(c=>f.measureText(c).width))/100;return Math.min(v,n*a/h)*l};if(e.uNMode.value=t.strip?1:0,t.strip){const d=u.name.join(" "),r=t.strip*o*l,n=s.getContext("2d");n.font=`${i?900:700} ${r}px ${w}`;const v=n.measureText(d).width,h=r*.5,c=Math.round(r*(i?1.45:1.02));s.width=Math.round(v+h),s.height=c,n.font=`${i?900:700} ${r}px ${w}`,n.fillStyle="#ff0000",n.textBaseline="middle",n.direction=i?"rtl":"ltr",n.textAlign="center",n.clearRect(0,0,s.width,c),n.fillText(d,s.width/2,c*(i?.56:.53)),p.needsUpdate=!0;const g=c/l,y=a*l/s.width;h/2/s.width,B=.5+.27*v/s.width-(t.stripAt??.575)*y,$=l/s.width,F=i?-1:1,e.uNR.value.set(1-(t.nameY[0]*o+g/2)/o,g/o,y,B),W.name.push([0,Math.round(t.nameY[0]*o-r/l*.36),Math.round(a),Math.round(r/l*.72)])}else{const d=O(u.name,i?"800":"700",t.nameW,t.portrait?200:260);u.name.forEach((r,n)=>b(r,t.nameY[n],`${i?800:700} ${d}px ${w}`,"#ff0000",W.name))}const j=O([u.role],i?"600":"500",t.portrait?.9:.42,t.portrait?17:19);f.globalCompositeOperation="lighter",b(u.role,t.roleY,`${i?600:500} ${j}px ${w}`,"#00ff00",W.role);const N=u.tagline.split(" ");let A=[u.tagline];if(t.portrait){let d=1e9,r=1;for(let n=1;n<N.length;n++){const v=N.slice(0,n).join(" ").length,h=N.slice(n).join(" ").length;Math.abs(v-h)<d&&(d=Math.abs(v-h),r=n)}A=[N.slice(0,r).join(" "),N.slice(r).join(" ")]}const C=O(A,i?"700":"600",t.portrait?.66:.4,t.portrait?23:36);return A.forEach((d,r)=>b(d,t.tagY+r*C/l*1.12/o,`${i?700:600} ${C}px ${w}`,"#00a000",W.tag)),b(u.hint,t.hintY+(A.length-1)*C/l*1.12/o,`${i?500:400} ${(t.portrait?13:14)*l}px ${w}`,"#008c00",W.hint),f.globalCompositeOperation="source-over",_&&((S[0]!==m.width||S[1]!==m.height)&&T.dispose(),(S[2]!==s.width||S[3]!==s.height)&&p.dispose()),T.needsUpdate=!0,W}let B=0,$=0,F=1;function V(u){e.uNMode.value>.5&&(e.uNR.value.w=B+F*u*$)}return{mesh:x,uniforms:e,fit:H,setType:X,slide:V,dispose(){x.geometry.dispose(),x.material.dispose(),T.dispose(),p.dispose()}}}const ie=[["#0f8f9c","#1fb3b8"],["#5a34d0","#7f52e8"],["#3d73a8","#6094c4"],["#8a93a2","#e6ecf4"],["#1c3fbf","#3360e0"]],le=[2.1,1.6,1.9,1.4,2.4];export{ie as O,le as a,oe as h};
