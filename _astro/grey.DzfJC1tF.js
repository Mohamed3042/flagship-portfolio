import{Z as Rt,S as Ct,R as Tt,c as Ce,a5 as Se,y as ke,C as gt,a3 as zt,a2 as It,M as me,b as _t,a9 as Be,G as yt,m as Yt,f as Gt,E as Ht,aa as wt,B as Ue,ab as bt,ac as Mt,P as kt,n as M,ad as Ft,V as H,W as jt,x as Wt,Q as At,u as St,o as Nt,q as Pe,r as pe}from"./EditionWorld.astro_astro_type_script_index_0_lang.GrzVKqou.js";import"./preload-helper.4QTdcD_W.js";import"./media-base.DZ9PvFge.js";import"./works-world.IN-tKSME.js";import"./profile.BzIFyfJU.js";/*! © 2026 Mohamed Mahmoud. All rights reserved. */const Te=Rt&&!new URLSearchParams(location.search).has("day"),ee=(Te?[9,10,12]:[215,219,220]).map(c=>Math.pow(Math.min(1,c*1.027/255),2.2)),m=4,Xt=.8,Bt=3,Ut=[.7,.9],te=1.8,Pt=c=>.5-.5*Math.cos(Math.PI*c),Re=2e3;function $t(){const c=new jt(64,64,{minFilter:Wt,magFilter:Wt,depthBuffer:!1}),R=new Ce({depthTest:!1,depthWrite:!1,uniforms:{uT:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`
      uniform float uT; varying vec2 vUv;
      float h(vec3 p){ p = fract(p * vec3(.1031, .1103, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
      float vn(vec3 p){
        vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
        return mix(mix(mix(h(i), h(i + vec3(1, 0, 0)), f.x), mix(h(i + vec3(0, 1, 0)), h(i + vec3(1, 1, 0)), f.x), f.y),
                   mix(mix(h(i + vec3(0, 0, 1)), h(i + vec3(1, 0, 1)), f.x), mix(h(i + vec3(0, 1, 1)), h(i + vec3(1, 1, 1)), f.x), f.y), f.z);
      }
      float fb(vec3 p){ return vn(p) * .6 + vn(p * 2.03 + 7.1) * .3 + vn(p * 4.1 + 3.7) * .1; }
      void main(){
        vec3 p = vec3(vUv * vec2(.9, 1.7), uT * .1);
        vec3 w = vec3(fb(p * .5), fb(p * .5 + 11.3), fb(p * .5 + 23.9)) - .5;
        p += w * .7 * 2.;
        gl_FragColor = vec4(fb(p), fb(p + vec3(5.2, 1.3, 2.8)), fb(p + vec3(9.7, 4.4, 6.1)), 1.);
      }`}),w=new Ct,fe=new Tt(-1,1,1,-1,0,1),C=new me(new _t(2,2),R);return C.frustumCulled=!1,w.add(C),{texture:c.texture,draw(d,oe){R.uniforms.uT.value=oe;const ae=d.getRenderTarget();d.setRenderTarget(c),d.render(w,fe),d.setRenderTarget(ae)},dispose(){c.dispose(),R.dispose(),C.geometry.dispose()}}}const to=c=>{const R=new Ct;Te&&document.documentElement.setAttribute("data-night","");const w=new Tt(-m,m,m,-m,.1,100);w.position.set(0,0,20),w.lookAt(0,0,0);const fe=c.lang==="ar",C=fe?-1:1,d=new Ce({depthTest:!1,depthWrite:!1,defines:{...It},uniforms:{...Rt?{...zt,uInkC:{value:Te?new gt(.55,.62,.74):new gt(0,0,0)}}:{},uRes:{value:new ke(1,1)},uDpr:{value:1},uLine:{value:0},uCross:{value:0},uVig:{value:1},uDive:{value:0},uInvVP:{value:new Se},uWpx:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, .999, 1.); }",fragmentShader:`
      uniform vec2 uRes; uniform float uDpr, uLine, uCross, uVig, uDive, uWpx; uniform mat4 uInvVP; varying vec2 vUv;
      #ifdef WNX
      uniform sampler2D uWnT; uniform vec3 uInkC; uniform vec2 uWnOn;
      #endif
      void main(){
        float L = max(uRes.x, uRes.y), cell = L / 64.;
        vec2 px = (vUv - .5) * uRes;
        float gone = 0.;
        if (uDive > 0.) {
          vec4 a = uInvVP * vec4(vUv * 2. - 1., -1., 1.), b = uInvVP * vec4(vUv * 2. - 1., 1., 1.); a /= a.w; b /= b.w;
          float tz = (-${Bt.toFixed(1)} - a.z) / (b.z - a.z);
          gone = step(tz, 0.);
          px = mix(a.xy, b.xy, tz) * uWpx;
        }
        vec2 g = px / cell + vec2(0., uLine);
        vec2 d = abs(fract(g + .5) - .5) * cell;
        float line = 1. - smoothstep(.35 * uDpr, .85 * uDpr, min(d.x, d.y));
        vec2 c = px + vec2(0., uCross * L);
        vec2 q = mod(c + cell * 4., cell * 8.) - cell * 4.;
        float arm = 5.5 * uDpr, wd = .55 * uDpr;
        float plus = max(step(abs(q.x), wd) * step(abs(q.y), arm), step(abs(q.y), wd) * step(abs(q.x), arm));
        vec3 col = vec3(${ee.map(e=>e.toFixed(5)).join(", ")});
        #ifdef WNX
        float lit = 0.;
        if (uWnOn.x + uWnOn.y > 0.) {vec3 f = texture2D(uWnT, vUv).rgb; lit = min(f.r * .8 + f.b * .9, 1.1);}
        col = mix(col, uInkC, line * (.035 + lit * .4) * (1. - gone));
        col = mix(col, uInkC, plus * (.2 + lit * .7) * (1. - gone));
        #else
        col = mix(col, vec3(0.), line * .02 * (1. - gone));
        col = mix(col, vec3(0.), plus * .2 * (1. - gone));
        #endif
        float r = length(vUv - .5);
        col *= mix(1., .82 + .18 * (1. - smoothstep(.3, 1.5, r * 1.25)), uVig);
        gl_FragColor = vec4(col, 1.);
      }`}),oe=new me(new _t(2,2),d);oe.frustumCulled=!1,oe.renderOrder=-10,R.add(oe);let ae=1e9,_e=-1e9,De=1e9,Ee=-1e9;for(const e of Be)for(const[s,t]of e)ae=Math.min(ae,s),_e=Math.max(_e,s),De=Math.min(De,t),Ee=Math.max(Ee,t);const je=(ae+_e)/2,Ne=(De+Ee)/2;let S=null;const Dt=fe?[Be[Be.length-1]]:[Be[0]];for(const e of Dt){let s=0;e.forEach(([t,i],r)=>{const[n,f]=e[(r+1)%e.length];s+=t*f-n*i}),e.forEach((t,i)=>{const r=e[(i+1)%e.length],n=r[0]-t[0],f=r[1]-t[1],l=Math.hypot(n,f),a=s>0?[f/l,-n/l]:[-f/l,n/l],o=l*a[0]*C*-1;(!S||o>S.score)&&(S={a:t,b:r,n:a,score:o})})}function Et(){const e=S.a[0]-je,s=S.a[1]-Ne,t=S.b[0]-S.a[0],i=S.b[1]-S.a[1],r=t*t+i*i;return(n,f)=>{const l=Math.min(1,Math.max(0,((n-e)*t+(f-s)*i)/r));return Math.hypot(n-e-l*t,f-s-l*i)<.001}}const B=new yt;R.add(B);const k=new yt;B.add(k);const j=Yt(Xt,!1,0,"now"),qe=new me(j,new Gt({colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2}));qe.renderOrder=0,k.add(qe);const F=new Ht(j,20).getAttribute("position").array,ne=F.length/6,Xe=new Float32Array(ne*12),$e=new Float32Array(ne*12),Qe=new Float32Array(ne*8),Ze=new Float32Array(ne*4),Ke=[],Je=Et();for(let e=0;e<ne;e++){const s=Je(F[e*6],F[e*6+1])&&Je(F[e*6+3],F[e*6+4])?1:0;for(let i=0;i<4;i++)Xe.set(F.subarray(e*6,e*6+3),(e*4+i)*3),$e.set(F.subarray(e*6+3,e*6+6),(e*4+i)*3),Qe.set([i<2?0:1,i%2?1:-1],(e*4+i)*2),Ze[e*4+i]=s;const t=e*4;Ke.push(t,t+1,t+3,t,t+3,t+2)}const I=new wt;I.setAttribute("position",new Ue(Xe,3)),I.setAttribute("aB",new Ue($e,3)),I.setAttribute("aS",new Ue(Qe,2)),I.setAttribute("aF",new Ue(Ze,1)),I.setIndex(Ke);const N=new Ce({side:bt,transparent:!0,uniforms:{uRes:{value:new ke(1,1)},uW:{value:1.5},uA:{value:1},uF:{value:0}},vertexShader:`
      attribute vec3 aB; attribute vec2 aS; attribute float aF; uniform vec2 uRes; uniform float uW, uF; varying float vE, vF;
      void main(){
        vF = 1. - aF * uF;
        vec4 a = projectionMatrix * modelViewMatrix * vec4(position, 1.), b = projectionMatrix * modelViewMatrix * vec4(aB, 1.);
        vec2 d = (b.xy - a.xy) * uRes; float L = max(length(d), 1e-4); d /= L;
        vec4 p = aS.x < .5 ? a : b;
        vec2 n = vec2(-d.y, d.x) * aS.y * (uW * 3. + 1.) * .5 / uRes;
        p.xy += (n + (aS.x < .5 ? -d : d) * uW * .5 / uRes) * p.w;
        vE = aS.y;
        gl_Position = p;
      }`,fragmentShader:"uniform float uW, uA; varying float vE, vF; void main(){ float h = (uW * 3. + 1.) * .5, x = abs(vE) * h; float a = smoothstep(uW * .5 + .6, uW * .5 - .6, x) + .32 * (1. - smoothstep(0., h, x)); gl_FragColor = vec4(1., 1., 1., min(a, 1.) * uA * vF); }"}),se=new me(I,N);se.frustumCulled=!1,se.renderOrder=2,k.add(se),j.computeBoundingBox();const v=S,de=j.boundingBox.max.z,he=j.boundingBox.min.z,et=.004,X=e=>e[0]-je+v.n[0]*et,$=e=>e[1]-Ne+v.n[1]*et,Y=new wt;Y.setAttribute("position",new Mt([X(v.a),$(v.a),de,X(v.b),$(v.b),de,X(v.b),$(v.b),he,X(v.a),$(v.a),he],3)),Y.setAttribute("uv",new Mt([0,0,0,1,1,1,1,0],2)),Y.setIndex([0,1,2,0,2,3]);const Le=$t(),g=new Ce({transparent:!0,depthWrite:!1,side:bt,uniforms:{tN:{value:Le.texture},uDpr:{value:1},uFlip:{value:C>0?1:0},uFlipY:{value:v.a[1]>v.b[1]?1:0},uA:{value:0},uSwing:{value:0},uAsp:{value:1},uT:{value:0},uMix:{value:1},uScr:{value:new ke(1,1)},uCa:{value:.0025},uCool:{value:1},uMb:{value:.4},uLine:{value:0}},vertexShader:`
      uniform float uSwing, uAsp, uFlip, uFlipY; varying vec2 vUv;
      void main(){
        vUv = uv;
        vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.);

        gl_Position = p;
      }`,fragmentShader:`
      uniform sampler2D tN; uniform float uA, uT, uDpr, uSwing, uMix, uCa, uMb, uLine, uCool; uniform vec2 uScr; varying vec2 vUv;
      float hs(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }


      float lineT(float d, float m, float p, float a, float e, float w, float h){
        float v = mix(p, p * .8, smoothstep(a - .5, a + .5, d));
        v = mix(v, h, smoothstep(a + e - .5, a + e + .5, d));
        return mix(v, m, smoothstep(a + e + w - .5, a + e + w + .5, d));
      }
      void main(){
        vec2 uv = vec2(vUv.x, vUv.y);
        vec4 n1 = texture2D(tN, uv);
        float j = hs(floor(gl_FragCoord.xy / uDpr) + floor(uT * 24.));
        vec4 n = texture2D(tN, uv + (n1.rg - .5) * (.06 + 1.1 * j));
        float t = clamp((n.r * .65 + n.b * .35 - .5) * 3.4 + .66, 0., 1.);




        vec3 blk = vec3(.012, .006, .008), deep = vec3(.34, .0, .03), crim = vec3(.86, .05, .15), red = vec3(1., .06, .1);
        float lo = uMix < .5 ? .52 : uMix < 1.5 ? .3 : .02, hi = uMix < .5 ? 1.08 : uMix < 1.5 ? .86 : .56;


        float hc = hs(floor(gl_FragCoord.xy / (2. * uDpr)) + 5.);
        float tj = t + (hc - .5) * .12;
        float q = smoothstep(lo, hi, tj); q = mix(q, smoothstep(.3, .7, q), .75);
        vec3 col = q < .4 ? mix(blk, deep, q / .4) : q < .75 ? mix(deep, crim, (q - .4) / .35) : mix(crim, red, (q - .75) / .25);
        col = mix(col, red, smoothstep(.57, .76, n.g + (.35 - vUv.y) * .3) * (uMix < .5 ? .45 : .85));
        col *= (.72 + .5 * n.g) * (.86 + .28 * hs(floor(gl_FragCoord.xy / uDpr) + 17.));

        vec2 su = gl_FragCoord.xy / uScr, sd = (su - .5) * uScr;



        vec2 uX = dFdx(vUv), uY = dFdy(vUv), pu = vec2(length(vec2(uX.x, uY.x)), length(vec2(uX.y, uY.y))) + 1e-6;
        vec2 sB = sd * uCa, oB = vUv + uX * sB.x + uY * sB.y, oR = vUv - uX * sB.x - uY * sB.y;
        vec2 dB = min(oB, 1. - oB) / pu, dR = min(oR, 1. - oR) / pu;
        float kE = smoothstep(uMb + .5, uMb + 2., min(min(dB.x, dB.y), min(dR.x, dR.y)));


        float hf = n.g * .55 + n.r * .45 + (hc - .5) * .05;





        float hot = smoothstep(.53, .615, hf) * kE, hg = hs(floor(gl_FragCoord.xy / (1.5 * uDpr)) + 29.);
        col = mix(col, vec3(1.), max(step(hg, hot), smoothstep(.6, .64, hf) * kE) * .96);
        col += vec3(.3, .26, .95) * (smoothstep(.52, .535, hf) - smoothstep(.538, .548, hf)) * .5 * step(hg, .7) * kE;
        col *= 1. - .9 * smoothstep(.62, .66, n.b * .7 + (1. - n.g) * .3 + (hc - .5) * .05);
        col = min(col, vec3(1.));





        col = pow(max(col, vec3(0.)), vec3(2.2));





        float vg = .82 + .18 * (1. - smoothstep(.3, 1.5, length(su - .5) * 1.25));
        col.b = mix(col.b, ${ee[2].toFixed(5)} * vg, (1. - smoothstep(uMb - .5, uMb + .5, min(dB.x, dB.y))));
        col.r = mix(col.r, ${ee[0].toFixed(5)} * vg, (1. - smoothstep(uMb - .5, uMb + .5, min(dR.x, dR.y))));








        float lW = max(2., 5.5 * uScr.x / 2000.), lE = max(1., uScr.x / 2000.);
        float dU = min(vUv.x, 1. - vUv.x) / pu.x;
        float dUB = min(oB.x, 1. - oB.x) / pu.x, dUR = min(oR.x, 1. - oR.x) / pu.x;
        float lA = abs(dUB - dU);
        vec3 lP = vec3(${ee[0].toFixed(5)}, ${ee[1].toFixed(5)}, ${ee[2].toFixed(5)}) * vg;


        float eV = mix(1., 1. - smoothstep(.35, 1.25, length((su - .5) * vec2(uScr.x / uScr.y, 1.))), .55);
        float pY = dot(lP, vec3(.2126, .7152, .0722)) * eV;
        pY = pY > .76 ? 1. - .0576 / (pY - .52) : pY;
        float wS = min(1.055 * pow(max(pY, 1e-4), 1. / 2.4) - .055 + 22. / 255., .985);
        float wY = pow((wS + .055) / 1.055, 2.4);
        float lH = (wY > .76 ? .52 + .0576 / (1. - wY) : wY) / eV;



        float sL = length(sB), eA = 2. * sL + 1., eB = 2. * sL + 3.;
        float wG = smoothstep(eA, eB, min(vUv.y, 1. - vUv.y) / pu.y) * uLine;
        float wR = smoothstep(eA, eB, min(oR.y, 1. - oR.y) / pu.y) * uLine, wB = smoothstep(eA, eB, min(oB.y, 1. - oB.y) / pu.y) * uLine;
        vec3 tO = mix(col, vec3(lineT(dU, col.r, lP.r, lA, lE, lW, lH), lineT(dU, col.g, lP.g, lA, lE, lW, lH), lineT(dU, col.b, lP.b, lA, lE, lW + .8, lH)), wG);
        float cR = mix(col.r, lineT(dUR, col.r, lP.r, lA, lE, lW, lH), wR), cB = mix(col.b, lineT(dUB, col.b, lP.b, lA, lE, lW + .8, lH), wB);






        float kC = (1. - smoothstep(lA + lE + lW - 1.5, lA + lE + lW - .5, dU)) * step(.999, min(wG, min(wR, wB)));
        float cG = tO.g - min(0., min(tO.r - cR, tO.b - cB)) * uCool * kC;
        col = vec3(cR, cG, cB);
        gl_FragColor = vec4(col, uA);
      }`}),q=new me(Y,g);q.renderOrder=1,q.frustumCulled=!1,k.add(q);let xe=!1,ge=m,ie=1,ye=0,Ve=1,Oe=0,ze=0;function tt(){const e=c.viewport;xe=e.portrait,ge=m*e.aspect,w.left=-ge,w.right=ge,w.top=m,w.bottom=-m,w.updateProjectionMatrix(),d.uniforms.uRes.value.set(e.width*e.dpr,e.height*e.dpr),d.uniforms.uDpr.value=e.dpr,N.uniforms.uRes.value.set(e.width*e.dpr/2,e.height*e.dpr/2),N.uniforms.uW.value=2.3*e.dpr,g.uniforms.uAsp.value=e.aspect,g.uniforms.uDpr.value=e.dpr,g.uniforms.uScr.value.set(e.width*e.dpr,e.height*e.dpr);const s=2*m/e.height;xe?(ie=.8*e.width*s/3.87,ye=.35,Ve=.62*2*m/2,Oe=.05,ze=C*.26):(ie=.6*2*m/2*.82,ye=-.1,Ve=ie,Oe=-.1,ze=0)}tt();const y=new kt(10,1,.005,600),ot=new M,at=new M,Ie=new M,Q=new M,we=new M,nt=new M;new Se;const st=new M,it=new Ft,rt=new Se,qt=new M((X(v.a)+X(v.b))/2,($(v.a)+$(v.b))/2,(de+he)/2),Ye=new M(v.b[0]-v.a[0],v.b[1]-v.a[1],0),lt=Ye.length()/2;Ye.normalize();const ut=(de-he)/2;function Lt(e){if(e<=0){ce.camera=w,d.uniforms.uDive.value=0;return}B.updateMatrixWorld(!0);const s=k.matrixWorld,t=B.scale.x;at.copy(qt).applyMatrix4(s),it.getNormalMatrix(s),Ie.set(v.n[0],v.n[1],0).applyMatrix3(it).normalize(),Q.copy(Ye).transformDirection(s),Q.y<0&&Q.negate();const i=c.viewport.aspect,r=e,n=Math.tan(25*Math.PI/180),f=Math.min(.7*ut*t/i,.7*lt*t),l=Math.exp(Math.log(m)+(Math.log(f)-Math.log(m))*Math.pow(r,1.45)),a=Math.tan(Math.atan(m/Re))+(n-m/Re)*Math.pow(r,.6),o=l/a,u=Pe.inOut(Math.min(1,r/.6)),p=.45*u+.55*Pt(pe(.7,1,r));we.set(0,0,0).lerp(at,u),ot.crossVectors(Q,Ie).normalize(),we.addScaledVector(ot,-C*.29*ut*t*u).addScaledVector(Q,-.22*lt*t*u),nt.set(0,0,1).lerp(Ie,p).normalize(),y.fov=2*Math.atan(a)*180/Math.PI,y.aspect=i,y.position.copy(we).addScaledVector(nt,o),st.set(0,1,0).lerp(Q,u).normalize(),y.up.copy(st),y.lookAt(we),y.near=Math.max(.002,o*.02),y.far=o+60,y.updateProjectionMatrix(),y.updateMatrixWorld(!0),ce.camera=y,rt.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),d.uniforms.uInvVP.value.copy(rt).invert();const b=c.viewport.height*c.viewport.dpr;d.uniforms.uWpx.value=Re/(Re+Bt)*b/(2*m),d.uniforms.uDive.value=1}const re=new M,ct=[];for(let e=0;e<5;e++)for(let s=0;s<9;s++)ct.push([e/4,s/8]);function Vt(){R.updateMatrixWorld(!0);const e=ce.camera;e.updateMatrixWorld();const s=c.viewport.width,t=c.viewport.height,i=(l,a,o,u)=>(re.set(l,a,o).applyMatrix4(u).project(e),re.z<1&&re.z>-1?[+((re.x+1)/2*s).toFixed(2),+((1-re.y)/2*t).toFixed(2)]:null),r=Y.getAttribute("position").array,n=[];for(const[l,a]of ct){const o=(p,b)=>r[p*3+b],u=p=>(o(0,p)*(1-a)+o(1,p)*a)*(1-l)+(o(3,p)*(1-a)+o(2,p)*a)*l;n.push(i(u(0),u(1),u(2),q.matrixWorld))}const f=[];for(let l=0;l<F.length;l+=12)f.push(i(F[l],F[l+1],F[l+2],se.matrixWorld));globalThis.__greyProbe.face=n,globalThis.__greyProbe.lines=f}const be=new Ft,Me=new Se,W=new H,T=new H,_=new H,U=new M,h={H:be,on:0,at:-1,box:[0,0,1,1],share:0},G=[new H,new H,new H,new H],le=new Float64Array(8),ue=new Float64Array(8);c.gateFace=h;function Ot(e){if(h.on=q.visible?1:0,h.at=e,!h.on)return;const s=ce.camera;R.updateMatrixWorld(!0),s.updateMatrixWorld(),Me.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse).multiply(q.matrixWorld);const t=Y.getAttribute("position").array,i=a=>U.set(t[a*3],t[a*3+1],t[a*3+2]);i(0),W.set(U.x,U.y,U.z,1).applyMatrix4(Me),i(3),_.set(U.x-t[0],U.y-t[1],U.z-t[2],0).applyMatrix4(Me),i(1),T.set(U.x-t[0],U.y-t[1],U.z-t[2],0).applyMatrix4(Me),be.set(_.x,T.x,W.x,_.y,T.y,W.y,_.w,T.w,W.w),G[0].copy(W),G[1].copy(W).add(_),G[2].copy(W).add(_).add(T),G[3].copy(W).add(T);const r=1e-5;let n=0;for(let a=0;a<4;a++){const o=G[a],u=G[(a+1)%4];if(o.w>r&&(le[n]=o.x/o.w,ue[n++]=o.y/o.w),o.w>r!=u.w>r){const p=(r-o.w)/(u.w-o.w);le[n]=(o.x+(u.x-o.x)*p)/r,ue[n++]=(o.y+(u.y-o.y)*p)/r}}if(n>=3){let a=1e9,o=1e9,u=-1e9,p=-1e9,b=1e9,D=-1e9;for(let P=0;P<n;P++){const O=le[P],E=ue[P],ve=le[(P+1)%n],J=ue[(P+1)%n];if(a=Math.min(a,O),u=Math.max(u,O),o=Math.min(o,E),p=Math.max(p,E),E<=0!=J<=0){const z=O+(ve-O)*(0-E)/(J-E);b=Math.min(b,z),D=Math.max(D,z)}}const V=P=>Math.min(1,Math.max(0,(P+1)/2));h.box[0]=V(a),h.box[1]=V(o),h.box[2]=V(u),h.box[3]=V(p),h.share=D>b?V(D)-V(b):h.box[2]-h.box[0]}const f=be.determinant(),l=Math.hypot(_.x,_.y,_.w)*Math.hypot(T.x,T.y,T.w)*Math.hypot(W.x,W.y,W.w);if(!(Math.abs(f)>1e-6*l)){h.on=0;return}be.invert(),globalThis.__gateProbe&&(globalThis.__gateFaceQA={share:h.share,box:[...h.box],minW:Math.min(...G.map(a=>a.w)),poly:Array.from({length:n},(a,o)=>[le[o],ue[o]])}),c.gateFace=h}const Ge=new M,vt=new At,pt=new Nt;let L=null,Fe=0,x=0,A=0,Z=0,K=0,He=-1;const mt=new At,ft=matchMedia("(prefers-reduced-motion: reduce)");let dt=!1;const ce={scene:R,camera:w,light:!Te,resize:tt,coolSplit:1,hud:()=>({grey:x.toFixed(3)}),update({p:e,t:s,dt:t,v:i}){const r=c.split;g.uniforms.uCa.value=(r?r.ca0:.0025)+Math.min(Math.abs(i??0),4)*.006,g.uniforms.uCool.value=r?r.cool:1;const n=c.wallMark;n&&e<.05&&(L=n.p>.9?{x:n.x,y:n.y,ppu:n.ppu,q:mt.copy(n.q)}:{...n.exit,q:mt.identity()}),e>=.3&&(L=null);const f=1-Math.exp(-40*Math.min(t,.1));Fe+=(e*16/6-Fe)*f,d.uniforms.uLine.value=Fe*1.5,d.uniforms.uCross.value=Fe*.1%1;const l=c.greyVision??globalThis.__greyLines?.vision,a=typeof l=="number"?Math.min(1,Math.max(0,l)):Pe.inOut(pe(.6,.8,e)),o=He<0||Math.abs(e-He)>.15;He=e;const u=Pt(pe(Ut[0],Ut[1],e));if(o||ft.matches)x=a,Z=0,A=u,K=0;else for(let We=Math.min(t,.1),ht=Math.ceil(We/.02),xt=0;xt<ht;xt++){const Ae=We/ht;Z+=(te*te*(a-x)-2*te*Z)*Ae,x+=Z*Ae,K+=(te*te*(u-A)-2*te*K)*Ae,A+=K*Ae}A=Math.max(A,u-Math.min(1,Math.max(0,(1-e)/.08))),x=Math.min(1,Math.max(0,x)),A=Math.min(1,Math.max(0,A)),Math.abs(a-x)<1e-4&&Math.abs(Z)<1e-4&&(x=a,Z=0),Math.abs(u-A)<1e-4&&Math.abs(K)<1e-4&&(A=u,K=0),globalThis.__greyProbe={vis:x,p:e,swing:A};const p=ft.matches;x>0&&(!p||!dt)&&(Le.draw(c.renderer,p?0:s),dt=!0),g.uniforms.uT.value=p?0:s;const b=globalThis.__greyMix;g.uniforms.uMix.value=b===0||b===2?b:1;const D=A;g.uniforms.uA.value=Math.max(St.smoothstep(x,0,.1),D),q.visible=x>0,N.uniforms.uF.value=q.visible?g.uniforms.uA.value:0,g.uniforms.uSwing.value=D,g.uniforms.uLine.value=St.smoothstep(D,0,.05);const V=(xe?78:30)*Math.PI/180,P=-(xe?8:5.7)*Math.PI/180;pt.set(P*x,C*V*x,0),vt.setFromEuler(pt),k.quaternion.copy(vt),N.uniforms.uA.value=1,se.visible=!0,d.uniforms.uVig.value=1;const O=Pe.inOut(pe(.3,1,x)),E=ie+(Ve-ie)*O,ve=ye+(Oe-ye)*O,J=ze*O,z=L?1-Pe.inOut(pe(0,.3,e)):0;if(L&&z>0){Ge.set(L.x*ge,L.y*m,0);const We=L.ppu*2*m/c.viewport.height;B.position.set(J+(Ge.x-J)*z,ve+(Ge.y-ve)*z,0),B.scale.setScalar(E+(We-E)*z),B.quaternion.identity().slerp(L.q,z)}else B.position.set(J,ve,0),B.scale.setScalar(E),B.quaternion.identity();Lt(D),Ot(s),globalThis.__greyProbeOn&&Vt()},dispose(){j.dispose(),I.dispose(),N.dispose(),Y.dispose(),g.dispose(),d.dispose(),Le.dispose(),qe.material.dispose(),y.clear()}};return ce};export{Te as NIGHT,to as default};
