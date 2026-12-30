import{c as Ao,aM as To,N as ko,b as H,C as re,b2 as Uo,aR as ie,aT as De,M as m,a as z,k as T,v as io,P as Go,am as Ro,e as ee,bk as ro,ai as Ee,au as lo,b4 as vo,a5 as co,aH as qo,a_ as Fo,a$ as uo,as as Oo,aD as Io,p as he,r as oe,ae as g}from"./EditionWorld.astro_astro_type_script_index_0_lang.DwclfvwP.js";import{F as Me,f as Eo,i as _o,s as Lo,C as V,M as mo,a as we,r as Do,S as No,b as _e,l as $o,c as Ho,p as Yo,d as xe}from"./plan.1n9U0bkv.js";import{p as po}from"./puffs.D-ykO27U.js";import{r as Ko,f as fo,P as r,s as jo,l as ho}from"./figure-styles.CEwaNbyf.js";import{a as Bo}from"./debris.Cx0KXqUW.js";import"./preload-helper.4QTdcD_W.js";import"./media-base.DZ9PvFge.js";import"./profile.BzIFyfJU.js";import"./works-world.AmCrkhja.js";/*! © 2026 Mohamed Mahmoud. All rights reserved. */function wo(f,h={}){const k=!!h.rtl,a=h.px??280,U=k?Me.ar:Me.sans,u=h.weight??800,n=(()=>{const Y=document.createElement("canvas").getContext("2d");return Y.font=`${u} ${a}px ${U}`,Math.min(1,(h.width??2048)*.9/Math.max(1,...f.map(le=>Y.measureText(le).width)))})(),c=Ao(f,{font:`${u} ${Math.round(a*n)}px ${U}`,color:"#fff",width:h.width??2048,lineHeight:1.1,rtl:k});c.texture.colorSpace=To,c.texture.minFilter=ko,c.texture.generateMipmaps=!0;const be=h.cells??150,G=new H({transparent:!0,depthWrite:!1,blending:De,blendSrc:ie,blendDst:Uo,uniforms:{uMap:{value:c.texture},uReveal:{value:1},uAlpha:{value:1},uT:{value:0},uAsp:{value:c.aspect},uCells:{value:be},uDir:{value:k?-1:1},uCol:{value:new re(h.color??"#ffffff")},uAcc:{value:new re(h.accent??"#e8412c")},uGain:{value:h.gain??1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform sampler2D uMap; uniform float uReveal, uAlpha, uT, uAsp, uCells, uDir, uGain; uniform vec3 uCol, uAcc; varying vec2 vUv;
      float h12(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      void main(){
        vec2 g = vec2(uCells, uCells / uAsp), id = floor(vUv * g), f = fract(vUv * g) - .5, cuv = (id + .5) / g;
        float cov = textureLod(uMap, cuv, log2(2048. / uCells) - .6).a, edge = textureLod(uMap, cuv, log2(2048. / uCells) + 1.6).a;
        float lit = smoothstep(.28, .62, cov);
        float x = uDir > 0. ? cuv.x : 1. - cuv.x, scan = smoothstep(uReveal * 1.15 - .05, uReveal * 1.15 - .12, x);
        float led = smoothstep(.46, .34, length(f));
        float flick = .9 + .1 * h12(id + floor(uT * 9.));
        vec3 lin = pow(uCol, vec3(2.2)), acc = pow(uAcc, vec3(2.2));
        vec3 on = mix(lin, acc, smoothstep(.55, .0, edge) * .5 + .0) * 2.8 * flick;
        vec3 col = on * led * lit * scan + vec3(.05, .05, .055) * led * (1. - lit * scan) * .5 + lin * exp(-length(f) * 3.) * lit * scan * .18;
        float a = max(led * (lit * scan + .35), lit * scan * .25) * uAlpha;
        gl_FragColor = vec4(col * uAlpha * uGain, a * .9);
      }`}),R=new m(new z(1,1/c.aspect),G);return R.frustumCulled=!1,R.renderOrder=40,{mesh:R,mat:G,aspect:c.aspect,dispose(){c.texture.dispose(),G.dispose(),R.geometry.dispose()}}}const A=No.cage,Le=[-12,-30,-48],F=3.5,O=5.5,o=new T(0,0,-76),E=4.6,ye=E*Math.cos(Math.PI/10),te=2.5,l=[.69,.768,.82,.874],ge=.36,Z=o.z+ye+1.05,xo=`
float wires(vec2 p, float sc, float w){
  vec2 q = rot(.7854) * p * sc;
  float a = abs(fract(q.x + .13 * sin(q.y * 6.2832) + .5) - .5), b = abs(fract(q.y + .13 * sin(q.x * 6.2832) + .5) - .5);
  float fw = max(fwidth(q.x), fwidth(q.y)) * 1.1;
  return max(smoothstep(w + fw, w - fw, a), smoothstep(w + fw, w - fw, b));
}
float wiresB(vec2 p, float sc, float w, float bl){
  vec2 q = rot(.7854) * p * sc;
  float a = abs(fract(q.x + .13 * sin(q.y * 6.2832) + .5) - .5), b = abs(fract(q.y + .13 * sin(q.x * 6.2832) + .5) - .5);
  float fw = max(fwidth(q.x), fwidth(q.y)) * 1.1 + bl;
  return max(smoothstep(w + fw, w - fw, a), smoothstep(w + fw, w - fw, b)) * (1. - bl * 2.4);
}`,Xo=`
varying vec3 vW, vN; uniform float uT;
void main(){
  vec3 n = normalize(vN); float dist = length(vW - cameraPosition);
  bool wallP = abs(n.x) > .5, floorP = n.y > .5, endP = abs(n.z) > .5;
  vec2 q = wallP ? vec2(vW.z, vW.y) : (endP ? vW.xy : vec2(vW.x, vW.z));
  float pz = abs(fract(vW.z / 4. + .5) - .5) * 4.;
  vec3 cold = S(vec3(.84, .9, 1.)), verm = S(vec3(.91, .255, .17));
  vec3 col = S(vec3(.032, .034, .038)) * (.7 + .6 * vn(q * 4.)) * (.85 + .3 * vn(q * .7));
  vec2 pc = q / vec2(2., 1.25); float seam = max(smoothstep(.03, .0, abs(fract(pc.x) - .5) - .47), smoothstep(.03, .0, abs(fract(pc.y) - .5) - .47));
  col *= 1. - .6 * seam;
  if (wallP) {
    float pillar = smoothstep(.2, .09, pz) * smoothstep(.05, .35, vW.y) * smoothstep(5.2, 4.8, vW.y);
    col += cold * pillar * 3.6 + cold * exp(-pz * 1.9) * .22 * smoothstep(5.2, 1., vW.y);
    col += verm * smoothstep(.04, .0, abs(vW.y - .3)) * .8;
  } else if (floorP) {
    float e = abs(abs(vW.x) - 3.05);
    col += verm * smoothstep(.06, .0, e) * 1.5;
    col += cold * exp(-pz * 1.4) * exp(-(TW - abs(vW.x)) * .85) * .55 * (.6 + .4 * vn(vec2(vW.x * 3., vW.z * .6)));
    col += cold * smoothstep(.04, .0, abs(vW.x)) * step(.5, fract(vW.z / 2.)) * .35;
    col *= .8 + .4 * pow(vn(vW.xz * vec2(1., .2) + 3.), 2.);
  } else if (!endP) {
    float dots = step(.5, fract(vW.z / 2.)) * smoothstep(.2, .1, abs(vW.x));
    col += cold * dots * 1.6 + cold * smoothstep(.04, .0, abs(vW.x)) * .25;
  }
  float haze = .5 + .5 * fbm(vec2(vW.z * .12, uT * .05)) , fog = 1. - exp(-dist * .022 * (.7 + haze * .6));
  vec3 fogC = S(vec3(.045, .05, .056)) + cold * exp(-pz * 1.2) * .03;
  gl_FragColor = vec4(mix(col, fogC, fog), 1.);
}`,Vo=`
uniform vec2 uGm; uniform vec3 uGw;
float lumW(vec2 uv){ return luma(texture2D(tWorld, uv).rgb); }
vec3 grade(vec3 c, vec2 uv, float m){
  float l = luma(c);
  if (m < .5) return mix(vec3(l), c, 1.05);
  if (m < 1.5) {
    float d = smoothstep(.05, .8, pow(max(l, 0.), .55)), red = clamp((c.r - max(c.g, c.b)) * 5., 0., 1.);
    vec3 paper = S(vec3(.94, .91, .84)) * (.9 + .14 * vn(uv * uRes * .1));
    vec3 ink = mix(paper, S(vec3(.03, .026, .024)), d);
    return mix(ink, S(vec3(.91, .255, .17)) * (.35 + .8 * min(l, 1.)), red * .85);
  }
  if (m < 2.5) {
    vec2 e = 1.7 / uWorldRes;
    float a = lumW(uv + vec2(e.x, 0.)) - lumW(uv - vec2(e.x, 0.)), b = lumW(uv + vec2(0., e.y)) - lumW(uv - vec2(0., e.y));
    float edge = clamp(length(vec2(a, b)) * 2.6, 0., 1.4);
    vec3 tint = mix(S(vec3(1., .16, .56)), S(vec3(1., .6, .14)), smoothstep(.15, .85, uv.y + .2 * sin(uv.x * 3.)));
    return S(vec3(.006, .008, .02)) + c * tint * .1 + tint * edge * 1.9;
  }
  float t = clamp(pow(max(l, 0.), .85) * .8, 0., 1.4);
  return mix(S(vec3(.03, .014, .007)), S(vec3(1., .74, .38)), clamp(t, 0., 1.)) * (1. + .3 * max(t - 1., 0.)) * (.92 + .12 * vn(uv * uRes * .08)) * (1. - .55 * smoothstep(.2, .9, length((uv - .5) * vec2(uAsp, 1.))));
}
vec3 look(vec3 c, vec2 uv){
  float k = uGw.z > 50. ? 1. : smoothstep(uGw.z, uGw.z - .07, length((uv - uGw.xy) * vec2(uAsp, 1.)));
  float fm = clamp(1. - texture2D(tWorld, uv).a, 0., 1.);
  vec3 raw = samp(uv);
  return mix(mix(grade(c, uv, uGm.x), grade(c, uv, uGm.y), k), raw + (c - raw) * .25, fm);
}`;async function it(f){await Eo([`800 80px ${Me.sans}`,`800 80px ${Me.ar}`]);const h=f.lang==="ar",k=f.quality,a=_o(f),U=Io(41),u=Lo(f,{pin:4,pout:5,bloom:.55,expo:1,tone:.45,uniforms:{uGm:{value:new io(0,0)},uGw:{value:new T(.5,.5,99)}},look:Vo}),n=u.world,c=new Go(36,f.viewport.aspect,.1,300);n.add(c);const be=new re("#0b0c0e"),G=new H({uniforms:{uT:{value:0}},vertexShader:"varying vec3 vW, vN; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:V+Xo.split("TW").join(F.toFixed(2))}),R=68,Y=18-R/2,le=new m(new z(R,O,1,1).rotateY(Math.PI/2),G);le.position.set(-F,O/2,Y);const Ne=new m(new z(R,O,1,1).rotateY(-Math.PI/2),G);Ne.position.set(F,O/2,Y);const $e=new m(new z(2*F,R).rotateX(-Math.PI/2),G);$e.position.set(0,0,Y);const He=new m(new z(2*F,R).rotateX(Math.PI/2),G);He.position.set(0,O,Y),n.add(le,Ne,$e,He);const Se=new m(new z(200,200).rotateX(-Math.PI/2),new H({uniforms:{uT:{value:0}},vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:V+mo+`uniform float uT; varying vec3 vW; void main(){ float d = length(vW.xz - vec2(${o.x}, ${o.z})); float dmk = sdMK(vec2(vW.x - ${o.x}.0, -(vW.z - ${o.z+11}.0)) / 2.6) * 2.6; float dist = length(vW - cameraPosition); vec3 col = S(vec3(.03, .032, .036)) * (.8 + .4 * vn(vW.xz * 2.)) + S(vec3(.8, .86, .95)) * exp(-d * .1) * .34 + S(vec3(.91, .255, .17)) * (smoothstep(.1, .0, abs(d - 11.)) * .7 + smoothstep(.08, .0, abs(d - 17.)) * .4) + S(vec3(.7, .76, .85)) * (smoothstep(.05, .0, abs(d - 24.)) + smoothstep(.05, .0, abs(d - 31.))) * .3 + S(vec3(.5, .55, .62)) * smoothstep(.03, .0, abs(fract(vW.x / 3.) - .5) - .48) * .08 + S(vec3(.8, .86, .95)) * smoothstep(.14, .0, abs(mod(d - uT * 1.8, 9.) - 4.5)) * exp(-d * .045) * .55 + S(vec3(.91, .255, .17)) * (smoothstep(.04, -.04, dmk) * .55 + exp(-max(dmk, 0.) * 2.2) * .05) + S(vec3(1., .86, .7)) * smoothstep(.07, .0, abs(dmk)) * .5; gl_FragColor = vec4(mix(col, S(vec3(.02, .022, .026)), 1. - exp(-dist * .012)), 1.); }`}));Se.position.set(0,-.01,-100),n.add(Se);const ze=f.films.slice(we.cage[0],we.cage[0]+we.cage[1]).map(e=>Ko(f,e,a)),Pe=new Ro(new Uint8Array([6,6,8,255]),1,1);Pe.needsUpdate=!0;const d=a?3.5:2*F,w=a?5.1:3.94,y=2.9,go=new ee({color:new re("#e8412c").multiplyScalar(2.2)}),Ye=Le.map((e,t)=>{const i=b=>new H({uniforms:{uTex:{value:Pe},uHas:{value:0},uLive:{value:0},uAsp:{value:d/w},uCAsp:{value:a?.5625:1.7777777777777777},uSide:{value:b},uT:{value:0},uCells:{value:a?84:210},uOn:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:V+`
        uniform sampler2D uTex; uniform float uHas, uLive, uAsp, uCAsp, uSide, uT, uCells, uOn; varying vec2 vUv;
        void main(){
          vec2 fuv = vec2(uSide * .5 + vUv.x * .5, vUv.y);
          vec2 G = vec2(uCells, uCells / uAsp), id = floor(fuv * G), f = fract(fuv * G) - .5, cuv = (id + .5) / G;
          vec2 s = uAsp > uCAsp ? vec2(1., uCAsp / uAsp) : vec2(uAsp / uCAsp, 1.); vec2 tuv = (cuv - .5) * s + .5;
          vec3 c = uHas > .5 ? texture2D(uTex, tuv).rgb : S(vec3(.1, .11, .13));
          if (uLive > .5) c = pow(c, vec3(2.2));
          float led = smoothstep(.5, .36, length(f)) * (.9 + .1 * h12(id));
          c = c * 1.25 * (.95 + .05 * sin(uT * 3. + id.y * .5));
          vec3 col = c * led + S(vec3(.01, .011, .013)) * (1. - led);
          col += S(vec3(.8, .86, .95)) * smoothstep(.55, .0, abs(fuv.y - .5) * 2. - .96) * .0;
          float edge = smoothstep(.0, .06, min(vUv.y, 1. - vUv.y));
          gl_FragColor = vec4(col * (.4 + .6 * uOn), 1.);
        }`}),p=new m(new z(d/2,w),i(0)),q=new m(new z(d/2,w),i(1));p.position.set(-d/4,y,e),q.position.set(d/4,y,e),n.add(p,q);const W=[],M=(b,j,B,X)=>{const C=new m(new lo(b,j,.12),go);C.position.set(B,X,e+.05),n.add(C),W.push(C)};M(d+.3,.12,0,y+w/2+.08),M(d+.3,.12,0,y-w/2-.08),M(.12,w+.3,-d/2-.08,y),M(.12,w+.3,d/2+.08,y);const de=[],x=(b,j,B,X)=>{const C=new m(new z(b,j),G);C.position.set(B,X,e-.02),C.rotation.y=0,n.add(C),de.push(C)};if(x(2*F,y-w/2,0,(y-w/2)/2),x(2*F,O-y-w/2,0,y+w/2+(O-y-w/2)/2),a){const b=(2*F-d)/2;x(b,w,-d/2-b/2,y),x(b,w,d/2+b/2,y)}return{L:p,R:q,z:e,i:t,frameParts:W,blocks:de}}),Ke=(e=1)=>new H({transparent:!0,depthWrite:!1,side:co,uniforms:{uA:{value:e},uC:{value:o.clone()},uT:{value:0},uSize:{value:new io(2*E*Math.sin(Math.PI/10),te)}},vertexShader:"varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:V+xo+`uniform float uA, uT; uniform vec2 uSize; varying vec2 vUv; varying vec3 vW; uniform vec3 uC;
      void main(){
        vec2 p = (vUv - .5) * uSize; float dd = length(vW - cameraPosition), bl = .13 * smoothstep(6., .9, dd), w = wiresB(p, 5.6, .06, bl);
        float spec = pow(.5 + .5 * sin((p.x - p.y) * 22. + sin(p.x * 3.) * 2.), 5.), rim = smoothstep(.0, .12, min(vUv.y, 1. - vUv.y));
        vec3 steel = mix(S(vec3(.55, .58, .62)), S(vec3(1., .98, .96)), spec) * (.5 + 1.2 * exp(-length(vW.xz - uC.xz) * .06)) * (1. - .62 * smoothstep(3.5, .9, dd));
        vec3 verm = S(vec3(.91, .255, .17)) * smoothstep(.07, .0, vUv.y) * 2.;
        float a = max(w * .96, smoothstep(.04, .0, vUv.y) * .9);
        gl_FragColor = vec4(steel * w + verm, a * uA);
      }`}),K=2*F,ve=[-1,1].map(e=>{const t=new m(new z(K/2,O),Ke(1));return t.position.set(e*K/4,O/2,11.5),n.add(t),t}),We=ve.map(e=>e.material);We.forEach(e=>{e.uniforms.uC.value.set(0,0,11.5),e.uniforms.uSize.value.set(K/2,O)});const Ce=new m(new ro(E+.3,10).rotateX(-Math.PI/2),new H({uniforms:{uC:{value:o.clone()},uT:{value:0}},vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:V+mo+xo+`uniform vec3 uC; uniform float uT; varying vec3 vW;
      void main(){
        vec2 p = vW.xz - uC.xz; float r = length(p), dist = length(vW - cameraPosition);
        float a = atan(p.y, p.x); a = a < 0. ? a + 6.2832 : a; float k = floor(a / .62832), ca = (k + .5) * .62832;
        vec2 dir = vec2(cos(ca), sin(ca)), tan_ = vec2(-dir.y, dir.x);
        float v = ${ye.toFixed(3)} - dot(p, dir), s = dot(p, tan_);

        vec3 col = S(vec3(.085, .088, .095)) * (.8 + .5 * fbm(p * 1.3)) * (.9 + .2 * vn(p * 18.));
        col = mix(col, S(vec3(.91, .255, .17)) * .85, smoothstep(.06, .03, abs(r - 3.35)) * .85);
        float mk = smoothstep(.02, -.02, sdMK(p / 1.05) * 1.05);
        col = mix(col, S(vec3(.9, .22, .15)) * .8, mk * .9);

        float sh = wires(vec2(s, v * 1.7), 5.6, .09) * smoothstep(1.6, .1, v) * step(0., v) * .78;
        float pool = .18 + 1.5 * exp(-r * r * .026);
        col *= pool * (1. - sh);
        col += S(vec3(1., .96, .9)) * pow(max(0., 1. - r / 7.), 3.) * .05;
        gl_FragColor = vec4(mix(col, S(vec3(.02, .022, .026)), 1. - exp(-dist * .02)), 1.);
      }`}));Ce.position.set(o.x,.36,o.z),n.add(Ce);const je=new m(new Ee(E+.45,E+.55,.36,10),new ee({color:"#07080a"}));je.position.set(o.x,.18,o.z),n.add(je);const Ae=[];for(let e=0;e<10;e++){const t=(e+.5)*Math.PI/5,i=new m(new z(2*E*Math.sin(Math.PI/10),te),Ke(1));i.position.set(o.x+Math.cos(t)*ye,.36+te/2,o.z+Math.sin(t)*ye),i.rotation.y=-t+Math.PI/2,i.material.uniforms.uC.value.copy(o),n.add(i),Ae.push(i);const p=new m(new lo(2*E*Math.sin(Math.PI/10)+.05,.14,.14),new ee({color:"#a8adb4"}));p.position.set(i.position.x,.36+te+.03,i.position.z),p.rotation.y=i.rotation.y,n.add(p);const q=new m(new Ee(.06,.06,te+.1,8),new ee({color:"#6b7078"}));q.position.set(o.x+Math.cos(e*Math.PI/5)*E,.36+te/2,o.z+Math.sin(e*Math.PI/5)*E),n.add(q)}const Be=new H({transparent:!0,depthWrite:!1,side:co,blending:De,blendSrc:ie,blendDst:ie,blendEquation:vo,uniforms:{uT:{value:0},uAmt:{value:1}},vertexShader:"varying vec3 vP, vN; varying float vY; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vY = uv.y; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:V+"uniform float uT, uAmt; varying vec3 vP, vN; varying float vY; void main(){ float fr = pow(abs(dot(normalize(vN), normalize(cameraPosition - vP))), 1.5); float n = fbm(vec2(vP.x * .3 + vP.z * .2 + uT * .05, vP.y * .35 - uT * .1)); gl_FragColor = vec4(S(vec3(.95, .97, 1.)) * fr * (.15 + .85 * n) * (.15 + .85 * vY) * .13 * uAmt, 0.); }"}),Xe=14,Ve=new m(new qo(6.4,.09,8,60).rotateX(Math.PI/2),new ee({color:"#15171a"}));Ve.position.set(o.x,Xe,o.z),n.add(Ve);for(let e=0;e<10;e++){const t=e/10*Math.PI*2+.15,i=new T(o.x+Math.cos(t)*6.4,Xe,o.z+Math.sin(t)*6.4),p=new T(o.x+Math.cos(t)*1.4,.4,o.z+Math.sin(t)*1.4),q=i.distanceTo(p),W=new m(new Ee(.18,1.35,q,20,1,!0),Be);W.position.copy(i).lerp(p,.5),W.lookAt(p),W.rotateX(Math.PI/2),W.renderOrder=20,n.add(W);const M=new m(new ro(.34,18),new ee({color:new re("#ffffff").multiplyScalar(5)}));M.position.copy(i),M.lookAt(p),n.add(M)}const ce=po({count:[16,30,48][k],low:"#c9d2dc",high:"#79818b",size:[3,6],rise:.25,spread:[18,0,18],life:11,loop:!0,seed:3,gain:.07});ce.U.uOrigin.value.set(o.x,1,o.z),n.add(ce.mesh);const ue=po({count:[18,34,54][k],low:"#d4dae2",high:"#6d747d",size:[2.2,4.2],rise:.08,spread:[6,0,70],life:12,loop:!0,seed:9,gain:.1});ue.U.uOrigin.value.set(0,1,-22),n.add(ue.mesh);const me=[320,760,1400][k],Ze=new Float32Array(me*3),Je=new Float32Array(me*4);for(let e=0;e<me;e++){const t=U()*Math.PI*2,i=14+U()*24;Ze.set([o.x+Math.cos(t)*i,1.1+(i-14)*.34+U()*.6,o.z+Math.sin(t)*i],e*3),Je.set([U(),U(),U(),U()],e*4)}const _=new Fo,Te=new z(1,1);_.index=Te.index,_.setAttribute("position",Te.getAttribute("position")),_.setAttribute("uv",Te.getAttribute("uv")),_.instanceCount=me,_.setAttribute("aPos",new uo(Ze,3)),_.setAttribute("aR",new uo(Je,4));const ke=new H({transparent:!0,depthWrite:!1,blending:De,blendSrc:ie,blendDst:ie,blendEquation:vo,uniforms:{uT:{value:0}},vertexShader:"attribute vec3 aPos; attribute vec4 aR; uniform float uT; varying vec2 vUv; varying vec4 vR; varying float vK; void main(){ vUv = uv; vR = aR; vK = pow(.5 + .5 * sin(uT * (.4 + aR.x * 2.) + aR.y * 40.), 4.); vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]); float s = (.1 + .1 * aR.z) * (1. + length(aPos - cameraPosition) * .03) * (.6 + 1.6 * vK * step(.8, aR.w)); gl_Position = projectionMatrix * viewMatrix * vec4(aPos + (right * position.x + up * position.y) * s, 1.); }",fragmentShader:V+"varying vec2 vUv; varying vec4 vR; varying float vK; void main(){ float r = length(vUv - .5) * 2.; vec3 c = vR.w > .88 ? S(vec3(.91, .255, .17)) : S(vec3(.8, .9, 1.)); float a = (exp(-r * 6.) + .15 * exp(-r * 2.)) * smoothstep(1., .6, r) * (.25 + .75 * vK); gl_FragColor = vec4(c * a * 1.4, 0.); }"}),Ue=new m(_,ke);Ue.frustumCulled=!1,Ue.renderOrder=18,n.add(Ue);const Ge=a?new T(o.x+.25,ge,o.z+2.15):new T(o.x-.85,ge,o.z+.1),Re=a?new T(o.x,ge,o.z+.65):new T(o.x+.85,ge,o.z+.1),yo=a?Math.PI:Math.PI/2,Mo=a?0:-Math.PI/2,Qe=[384,512,768][k],J=fo(f,["ink","neon","rim","cage"],{seed:5,px:Qe,mask:!0});J.mesh.renderOrder=12,n.add(J.mesh);const L=fo(f,["fused","cage"],{seed:8,px:Qe,mask:!0});L.set({fused:1,cage:1}),L.mesh.renderOrder=12,n.add(L.mesh);const bo=[{t:.6,pose:r.stand},{t:.635,pose:r.iaido,ease:"io"},{t:l[0]-.007,pose:r.iaido},{t:l[0],pose:r.draw,ease:"snap"},{t:l[0]+.022,pose:r.follow,ease:"out"},{t:l[0]+.036,pose:r.follow},{t:.748,pose:r.sheath,ease:"io"},{t:.754,pose:r.guard,ease:"io"},{t:l[1],pose:r.roundhouse,ease:"back"},{t:l[1]+.014,pose:r.roundhouse},{t:.795,pose:r.guard,ease:"io"},{t:l[2],pose:r.cross,ease:"back"},{t:l[2]+.012,pose:r.cross},{t:.845,pose:r.guard,ease:"io"},{t:l[3],pose:r.knee,ease:"back"},{t:l[3]+.016,pose:r.knee},{t:.915,pose:r.raised,ease:"io"},{t:1,pose:r.raised}],qe=new Float32Array(r.stand.length),eo=new Float32Array(r.stand.length),oo=new Float32Array(r.stand.length),P=Bo([140,260,420][k],11);P.U.uCol.value.set("#dbe9ff"),P.U.uSize.value=[.02,.026,.03][k],P.U.uSpeed.value=3.4,P.U.uSpread.value=1.1,n.add(P.mesh);const pe=new T,ae=new T,to=[0,1,2,3,0],I=wo(h?[xe.round[3].ar]:[xe.round[3].en],{rtl:h,weight:800,px:300,cells:120}),D=wo(h?[xe.art[3].ar]:[xe.art[3].en.toUpperCase()],{rtl:h,weight:700,px:200,cells:130,color:"#e8412c",accent:"#ffffff"}),Fe=a?6:6.6;I.mesh.scale.setScalar(Fe),D.mesh.scale.setScalar(Fe*.55),I.mesh.position.set(0,4.35,2),D.mesh.position.set(0,4.35-Fe/I.aspect*.72,2),n.add(I.mesh,D.mesh);const So=new Oo("#ffffff",0,0,2);n.add(So);const zo=(e,t,i,p)=>[{t:e-1.1,pos:t,look:i,fov:p,hold:!0},{t:e+1.1,pos:t,look:i,fov:p,hold:!0}],ao=a?9.6:8.4,so=a?52:36,Oe=e=>zo(_e.cage[e]*A,[0,1.7,Le[e]+ao],[0,2.7,Le[e]],so),Po=Do([{t:0,pos:[0,1.65,16.5],look:[0,2.2,5],fov:a?46:38,hold:!0},{t:2.4,pos:[0,1.65,16.5],look:[0,2.2,5],fov:a?46:38,hold:!0},{t:5.8,pos:[0,1.7,7],look:[0,3,-8],fov:so},...Oe(0),...Oe(1),...Oe(2),{t:31,pos:[0,1.75,-54],look:[0,2.1,o.z+6],fov:a?46:29},{t:35,pos:[0,1.8,-63],look:[0,1.9,o.z],fov:a?48:29},{t:.64*A,pos:[.3,1.7,Z+4.2],look:[0,1.6,o.z],fov:a?50:34},{t:.7*A,pos:[.35,1.62,Z+(a?.5:0)],look:[0,1.55,o.z],fov:a?50:31},{t:.76*A,pos:[-.35,1.6,Z+(a?.6:.1)],look:[0,1.55,o.z],fov:a?50:29},{t:.82*A,pos:[.3,1.65,Z+(a?.5:0)],look:[0,1.55,o.z],fov:a?50:29},{t:.88*A,pos:[-.15,1.6,Z+(a?.7:.2)],look:[0,1.6,o.z],fov:a?50:28},{t:.93*A,pos:[0,1.75,Z+1.4],look:[0,1.7,o.z],fov:a?50:34},{t:A,pos:[0,1.85,Z+2.6],look:[0,1.75,o.z],fov:a?50:38,hold:!0}]);let Ie=-1;const Wo={scene:u.scene,camera:c,light:!1,focus(e){e||ze.forEach(t=>t.pause())},update({p:e,t,dt:i,v:p,active:q}){const W=$o(f,t,i);u.tick(t,p);const M=e*A,de=f.viewport.aspect,x=Po(M),b=Math.hypot(x[0]-x[3],x[1]-x[4],x[2]-x[5]);a&&M>5.8&&M<30&&(x[6]=Math.max(x[6],Ho(d*1.15,b,de))),Yo(c,x,W.x,W.y,M>3?1:.2);const j=he.inOut(oe(.035,.085,e));We.forEach(()=>{}),ve[0].position.x=-K/4-j*K/2,ve[1].position.x=K/4+j*K/2,ve.forEach(s=>{s.visible=j<.999}),We.forEach(s=>{s.uniforms.uT.value=t});let B=-1,X=1e9;Ye.forEach(s=>{const v=Math.abs(c.position.z-s.z);v<X&&c.position.z>s.z-1&&(X=v,B=s.i)});const C=q&&B>=0&&X<ao+3?B:-1;Ye.forEach(s=>{const v=he.inOut(oe(_e.cage[s.i]+.022,_e.cage[s.i]+.06,e)),fe=d/2+(a?2:0)+.4,N=ze[s.i],S=N.frame(s.i===C);s.L.position.x=-d/4-v*fe,s.R.position.x=d/4+v*fe;for(const $ of[s.L,s.R]){const ne=$.material.uniforms;ne.uTex.value=S.tex??Pe,ne.uHas.value=S.tex?1:0,ne.uLive.value=S.live?1:0,ne.uCAsp.value=S.asp,ne.uT.value=t,$.visible=v<.999}s.frameParts.forEach($=>{$.visible=v<.999}),s.blocks.forEach($=>{$.visible=v<.999})}),Ie=C,I.mat.uniforms.uReveal.value=he.inOut(oe(.02,.07,e)),I.mat.uniforms.uAlpha.value=1-g(.12,.16,e),I.mat.uniforms.uT.value=t,D.mat.uniforms.uReveal.value=he.inOut(oe(.05,.1,e)),D.mat.uniforms.uAlpha.value=1-g(.12,.16,e),D.mat.uniforms.uT.value=t,I.mesh.visible=D.mesh.visible=e<.17,G.uniforms.uT.value=t,Be.uniforms.uT.value=t,Ae.forEach(s=>{s.material.uniforms.uT.value=t}),Ce.material.uniforms.uT.value=t,ce.U.uT.value=t,ue.U.uT.value=t,ke.uniforms.uT.value=t,Se.material.uniforms.uT.value=t;const no=e>.56,Co=c.position.distanceTo(Ge);Ae.forEach(s=>{const v=c.position.distanceTo(s.position)<Co;s.renderOrder=v?13:0,s.material.uniforms.uA.value=v?1-.55*g(.6,.66,e):1}),J.mesh.visible=L.mesh.visible=no;let Q=-1;if(l.forEach((s,v)=>{e>=s&&(Q=v)}),no){const s=e<l[0]-.01?0:e<l[0]?oe(l[0]-.01,l[0],e):e<.74?1:1-oe(.74,.75,e);jo(bo,e,qe),qe[1]+=Math.sin(t*1.3)*.004;const v=N=>g(l[N]-.004,l[N]+.012,e);J.set({cage:1-v(0)+v(3),ink:v(0)-v(1),neon:v(1)-v(2),rim:v(2)-v(3)}),J.update(c,Ge,yo,qe,{t,sword:e<.752?s:-1,amt:g(.58,.62,e)*(1-g(.97,.995,e))}),ho(r.stance,r.guard,.5+.5*Math.sin(t*.9),eo);const fe=l.reduce((N,S,$)=>Math.max(N,g(S-.002,S+.01,e)*($<3?1-g(S+.022,S+.05,e):1)),0);ho(eo,r.hit,fe,oo),L.U.uPatch.value=[0,1,2].reduce((N,S)=>N+g(l[S]+.003,l[S]+.04,e),0),L.update(c,Re,Mo,oo,{t,amt:g(.58,.62,e)*(1-g(l[3]+.02,l[3]+.065,e))})}L.fighter.tip("chest",pe),pe.add(Re),ae.copy(pe).project(c);const se=Q>=0?(e-l[Q])*A:-1;if(Q>=0&&e>.56){u.U.uGm.value.set(to[Q],to[Q+1]);const s=se*1.5;u.U.uGw.value.set(ae.x*.5+.5,ae.y*.5+.5,s>2.2?99:s),P.U.uO.value.copy(pe),P.U.uDir.value.copy(Re).sub(Ge).setY(0).normalize().add(new T(0,.35,0)),P.U.uAge.value=se*.9,P.mesh.visible=!0}else u.U.uGm.value.set(0,0),u.U.uGw.value.set(.5,.5,99),P.mesh.visible=!1;u.bell(e<.17?e>.02&&e<.14?(e-.02)*A:-1:se>=0&&se<1.7?se:-1,e<.17?.5:ae.x*.5+.5,e<.17?.5:ae.y*.5+.5,e<.17?1:1.4),u.U.uMorph.value=g(.9,.985,e),u.U.uMorphId.value=5,u.U.uPin.value=1-g(0,.035,e),u.U.uPout.value=g(.97,1,e),u.draw(c,n,be)},resize(){u.resize()},pick(){return Ie>=0?f.films[we.cage[0]+Ie].url:null},dispose(){u.dispose(),I.dispose(),D.dispose(),ce.dispose(),ue.dispose(),J.dispose(),L.dispose(),P.dispose(),_.dispose(),ke.dispose(),ze.forEach(e=>e.pause())}};return u.resize(),await u.warm(c),Wo}export{it as default};
