import{W as L,x as D,H as I,U as $,y as C,c as U,M as N,b as z,S as O,z as re,n as G,B as q,F as oe,I as Q,J as ie,K as se,N as ue,Q as P,R as le,T as ce,X as Y,Y as ve,o as me,Z as fe,_ as pe,$ as ge}from"./EditionWorld.astro_astro_type_script_index_0_lang.GrzVKqou.js";/*! © 2026 Mohamed Mahmoud. All rights reserved. */const Z=3.9,de={open:{ret:2,hover:1,auto:0,scroll:0,lean:.5,friction:1,gain:Z}};function Fe({depthK:f=.245,bevelK:m=.05,stroke:g=.07,bevelSeg:u=he,crease:l=J}={}){const a=oe(Q.M,Q.K,2.15,g);let t=1e9,r=-1e9;for(const w of a)for(const[d]of w)t=Math.min(t,d),r=Math.max(r,d);const o=r-t,c=o*f,p=c*m,s=new ie(se(a),{depth:c-2*p,curveSegments:4,bevelEnabled:!0,bevelThickness:p,bevelSize:p*.9,bevelSegments:u});return s.center(),s.userData.mkMark="mark",s.userData.width=o+2*p*.9,xe(s,s.userData.width,l),s}function xe(f,m,g=J){const u=f.getAttribute("position"),l=u.count,a=new Float32Array(l*3),t=new Float32Array(l*2),r=new Uint8Array(l/3);for(const e of f.groups)if(e.materialIndex===1)for(let i=e.start;i<e.start+e.count;i+=3)r[i/3]=1;const o=new Float32Array(l),c=new Float32Array(l/3),p=new G,s=new G,w=new G;for(let e=0;e<l/3;e++){p.fromBufferAttribute(u,e*3),s.fromBufferAttribute(u,e*3+1),w.fromBufferAttribute(u,e*3+2),s.sub(p),w.sub(p),s.cross(w);const i=s.length();c[e]=i/2,i>0&&s.divideScalar(i),o[e*3]=s.x,o[e*3+1]=s.y,o[e*3+2]=s.z}const d=e=>`${Math.round(u.getX(e)*1e4)},${Math.round(u.getY(e)*1e4)},${Math.round(u.getZ(e)*1e4)}`,b=new Map;for(let e=0;e<l;e++)if(r[e/3|0]){const i=d(e),v=b.get(i);v?v.push(e/3|0):b.set(i,[e/3|0])}const A=Math.cos(g*Math.PI/180),M=.83/m,E=.74/m;for(let e=0;e<l;e++){const i=e/3|0,v=o[i*3],n=o[i*3+1],x=o[i*3+2];let h=v,S=n,_=x;if(r[i]){h=S=_=0;for(const B of b.get(d(e))){const K=o[B*3],H=o[B*3+1],W=o[B*3+2];K*v+H*n+W*x>=A&&(h+=K*c[B],S+=H*c[B],_+=W*c[B])}}const y=Math.hypot(h,S,_)||1;a[e*3]=h/y,a[e*3+1]=S/y,a[e*3+2]=_/y;const T=u.getX(e),F=u.getY(e),R=u.getZ(e),ne=Math.abs(v),ae=Math.abs(n);r[i]?ne>=ae?(t[e*2]=R*E+.5,t[e*2+1]=F*E+.5):(t[e*2]=T*E+.5,t[e*2+1]=R*E+.5):(t[e*2]=T*M+.5,t[e*2+1]=F*M+.5)}return f.setAttribute("normal",new q(a,3)),f.setAttribute("uv",new q(t,2)),f}const J=89,he=1;function ee(f,m){const g=f.__sceneSize;return g?m.set(g[0],g[1]):f.getDrawingBufferSize(m)}const V={G:1.2*.9*(1+.9*.91),ES:1.2*.9*.1*.9*.279,T:1/1.3,MIN:.25},ye=`
  varying vec2 vUv; varying vec3 vNrm, vVP;
  void main(){
    vec4 mv = modelViewMatrix * vec4(position, 1.);
    vec4 p = projectionMatrix * mv; p.xyz /= p.w; p.w = 1.;
    gl_Position = p;
    vUv = uv; vNrm = normalMatrix * normal; vVP = -mv.xyz;
  }`,we=`
  precision highp float;
  uniform sampler2D uTrns, uNoise; uniform samplerCube uEnv; uniform vec2 uTrnsRes;
  uniform float uRough, uNoiseScale, uOn, uLinOut, uBoost, uRoomLift, uGlint, uGrainPx, uMarkA, uEnvK, uSrgb, uExpo;
  uniform sampler2D uAvg;
  varying vec2 vUv; varying vec3 vNrm, vVP;
  float rnd(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  float ggx(float dNH, float r){
    float a2 = r * r; a2 = a2 * a2;
    float d2 = dNH * dNH; if (d2 <= 0.) return 0.;
    float k = d2 * (a2 - 1.) + 1.;
    return a2 / (3.14159265359 * k * k);
  }
  vec3 eotf(vec3 y){ y = max(y, 0.); return mix(y / 12.92, pow((y + .055) / 1.055, vec3(2.4)), step(.04045, y)); }
  vec3 neutralInv(vec3 y){
    y = clamp(y, 0., .995); float np = max(y.r, max(y.g, y.b)); vec3 c = y;
    if (np >= .76) {float pk = .0576 / (1. - np) + .52, g = 1. - 1. / (.15 * (pk - np) + 1.); c = (y - np * g) / max(1. - g, 1e-4) * pk / np;}
    float m = min(c.r, min(c.g, c.b));
    return c + (m < .04 ? .4 * sqrt(max(m, 0.)) - m : .04);
  }
  void main(){
    vec3 c = vec3(0.);
    vec2 tuv = gl_FragCoord.xy / uTrnsRes;
    vec2 gv = (floor(gl_FragCoord.xy / uGrainPx) + .5) * uGrainPx / uTrnsRes;
    vec4 nz = texture2D(uNoise, vUv * uNoiseScale);
    vec4 nz2 = texture2D(uNoise, vUv + (nz.xy - .5) * 2.);
    float rough = smoothstep(.3, .8, nz2.y) * uRough;
    vec3 n = normalize(vNrm);
    vec3 V = normalize(vVP);
    float vn = dot(V, n);
    if (vn < 0.) { vec3 nb = n - vn * V; float nl = length(nb); n = nl > 1e-5 ? nb / nl : V; }
    vec2 rn = n.xy * (1. - n.z * .7);
    vec3 rc = vec3(0.);
    for (int i = 0; i < 8; i++) {
      float fi = float(i);
      float slide = .005 + rnd(gv + fi * .2) * .007;
      vec2 jd = vec2(rnd(gv + fi * .1) - .5, rnd(gv + fi * .2) - .5) * rough * .3;
      rc += vec3(texture2D(uTrns, jd + tuv - rn * (.1 + slide)).x,
                 texture2D(uTrns, jd + tuv - rn * (.1 + slide * 2.)).y,
                 texture2D(uTrns, jd + tuv - rn * (.1 + slide * 4.)).z) * .9;
    }
    c += rc / 8.;
    vec3 H = normalize(V + normalize(vec3(-1., .8, -1.)));
    c += min(ggx(dot(n, H), .003 + rough * .4), 6e4) * uGlint;
    float F = .1 + .9 * pow(max(1. - dot(V, n), 0.), 5.);
    c += mix(c, textureCube(uEnv, reflect(V, n)).rgb * uEnvK, F * .9) * (1. - F);
    c *= 1.2;
    vec2 tc = tuv - rn * .1;
    vec3 av = texture2D(uAvg, tc).rgb * 2. + texture2D(uAvg, tc + vec2(.03, 0.)).rgb + texture2D(uAvg, tc - vec2(.03, 0.)).rgb + texture2D(uAvg, tc + vec2(0., .03)).rgb + texture2D(uAvg, tc - vec2(0., .03)).rgb;
    float ex = clamp(${V.T.toFixed(4)} / (${V.G.toFixed(4)} * max(av.r, max(av.g, av.b)) / 6. + ${V.ES.toFixed(4)}), ${V.MIN.toFixed(4)}, 1.);
    c *= mix(1., ex, uExpo);
    c *= uBoost * uRoomLift;
    vec3 o = mix(c, mix(pow(min(c, vec3(32.)), vec3(2.2)), eotf(min(c, vec3(32.))), uSrgb), uLinOut);
    if (uMarkA > .5 && uLinOut > .5) o = neutralInv(o);
    gl_FragColor = vec4(o * uOn, uMarkA);
  }`,be=`uniform sampler2D tIn; uniform float uEye, uSrgb, uFin; varying vec2 vUv;
  vec3 oetf(vec3 x){ x = max(x, 0.); return mix(x * 12.92, 1.055 * pow(x, vec3(1. / 2.4)) - .055, step(.0031308, x)); }
  vec3 neutralTone(vec3 c){
    float x = min(c.r, min(c.g, c.b)); c -= x < .08 ? x - 6.25 * x * x : .04;
    float pk = max(c.r, max(c.g, c.b)); if (pk < .76) return c;
    float np = 1. - .0576 / (pk - .52); c *= np / pk;
    return mix(c, vec3(np), 1. - 1. / (.15 * (pk - np) + 1.));
  }
  void main(){
    vec3 l = max(texture2D(tIn, vUv).rgb, 0.);
    float k = mix(1., smoothstep(1.2, 0., length(vUv - .5)) * 1.3, uFin);
    vec3 t = neutralTone(l * pow(k, 2.2)); vec3 e = mix(pow(t, vec3(1. / 2.2)), oetf(t), uSrgb) / max(k, .05);
    gl_FragColor = vec4(min(mix(pow(l, vec3(1. / 2.2)), e, uEye), 1.), 1.);
  }`,X="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",Me=`uniform sampler2D tIn; varying vec2 vUv;
  void main(){
    vec3 s = vec3(0.); float n = 0.;
    for (int y = 0; y < 8; y++) for (int x = 0; x < 8; x++) {
      vec3 c = texture2D(tIn, vUv + (vec2(float(x), float(y)) - 3.5) / 128.).rgb;
      float w = 1. - smoothstep(.6, .8, min(c.r, min(c.g, c.b)));
      s += c * w; n += w;
    }
    gl_FragColor = vec4(s / max(n, .001), 1.);
  }`,Ee=[192,193,195,198,200,199,108,22,193,188,188,193,197,161,62,104,202,194,191,196,203,169,169,181,209,201,198,203,214,207,201,197,211,205,203,204,210,204,199,190,212,208,205,205,206,203,195,191,212,209,207,206,205,203,196,189,211,210,209,207,205,203,199,189,10,10,10,11,10,9,73,205,7,6,6,6,7,27,211,220,5,5,6,5,5,104,219,200,10,19,20,23,26,40,136,108,21,37,32,31,16,6,10,12,6,8,11,11,7,9,21,11,3,4,4,6,6,5,12,10,4,5,24,56,86,108,91,54,11,13,14,14,14,19,20,20,11,12,13,14,15,20,20,24,12,12,14,15,17,20,25,60,12,13,15,15,22,22,25,128,12,14,15,16,19,22,31,185,10,13,14,17,19,22,82,195,13,13,14,18,22,26,148,196,25,13,14,18,22,45,193,196,151,177,189,197,209,210,212,212,157,180,193,199,206,208,211,211,153,177,191,196,202,205,209,209,144,170,186,193,199,202,205,207,137,163,181,191,195,200,202,205,129,156,175,190,193,196,200,201,106,143,163,179,187,189,194,197,65,126,147,163,171,173,176,179,164,31,18,24,25,125,193,193,199,91,19,20,51,163,185,195,148,76,36,133,125,105,204,209,70,24,41,157,153,132,219,216,21,19,44,174,134,137,214,214,19,14,45,178,159,189,212,214,11,33,111,175,189,205,213,213,77,151,176,191,201,210,212,212,18,17,19,18,27,31,19,11,119,88,65,52,180,229,78,13,145,127,123,134,243,247,113,11,154,138,136,140,123,117,70,10,162,147,142,143,53,38,30,9,169,156,146,139,46,9,7,9,172,159,137,132,91,47,11,4,160,161,156,152,141,121,79,12];let k=null;function Se(f=128){if(k)return k;const m=[];for(let g=0;g<6;g++){const u=document.createElement("canvas");u.width=u.height=8;const l=u.getContext("2d"),a=l.createImageData(8,8);for(let o=0;o<64;o++){const c=Ee[g*64+o];a.data[o*4]=c,a.data[o*4+1]=c,a.data[o*4+2]=Math.min(255,c+1),a.data[o*4+3]=255}l.putImageData(a,0,0);const t=document.createElement("canvas");t.width=t.height=f;const r=t.getContext("2d");r.imageSmoothingEnabled=!0,r.imageSmoothingQuality="high",r.drawImage(u,0,0,f,f),m.push(t)}return k=new pe(m),k.colorSpace=ge,k.generateMipmaps=!0,k.minFilter=Y,k.needsUpdate=!0,k}const Te={rough:.1,noiseScale:9},Ae=.5;function te(){return window.__glSrgb===0?0:1}function De(){const f=window.__glFine;return 1-(typeof f=="number"?Math.max(0,Math.min(1,f)):Ae)}function Re({rough:f=.1,noiseScale:m=9,glint:g=1,boost:u=1,qa:l=""}={}){const a=new L(512,512,{type:I,depthBuffer:!0,generateMipmaps:!1,minFilter:D,magFilter:D}),t=new L(512,512,{type:$,depthBuffer:!1,generateMipmaps:!1,minFilter:D,magFilter:D}),r={uTrns:{value:t.texture},uNoise:{value:null},uEnv:{value:null},uTrnsRes:{value:new C(1,1)},uRough:{value:f},uNoiseScale:{value:m},uOn:{value:1},uLinOut:{value:1},uBoost:{value:u},uRoomLift:{value:1},uGlint:{value:g},uTime:{value:0},uGrainPx:{value:1},uMarkA:{value:0},uEnvK:{value:1},uSrgb:{value:1},uAvg:{value:null},uExpo:{value:1}},o=new U({uniforms:r,vertexShader:ye,fragmentShader:we,toneMapped:!1}),c=new U({uniforms:{tIn:{value:a.texture},uEye:{value:1},uSrgb:{value:1},uFin:{value:1}},vertexShader:X,fragmentShader:be,depthTest:!1,depthWrite:!1}),p=new N(new z(2,2),c);p.frustumCulled=!1;const s=new O;s.add(p);const w=new re,d=new L(16,16,{type:$,depthBuffer:!1,generateMipmaps:!1,minFilter:D,magFilter:D}),b=new U({uniforms:{tIn:{value:t.texture}},vertexShader:X,fragmentShader:Me,depthTest:!1,depthWrite:!1}),A=new N(p.geometry,b);A.frustumCulled=!1;const M=new O;M.add(A),r.uAvg.value=d.texture;const E=new Uint8Array(1024),e=new C;function i(n){c.uniforms.uEye.value=window.__glEye===0?0:1,c.uniforms.uSrgb.value=r.uSrgb.value=te(),c.uniforms.uFin.value=r.uMarkA.value>.5?0:1,ee(n,e),r.uTrnsRes.value.copy(e),r.uNoise.value=ve(r.uTime.value),r.uEnv.value||(r.uEnv.value=Se());{const x=window.__glBoost;r.uBoost.value=typeof x=="number"?x:u}{const x=window.__glEnvK;r.uEnvK.value=typeof x=="number"?x:1}{const x=window.__glRough0;r.uRough.value=x===!0?0:f}r.uExpo.value=window.__glExpo===0?0:1}function v(n,x,h,S){i(n);const _=n.getRenderTarget(),y=S.map(F=>F.visible),T=n.getClearAlpha();try{S.forEach(F=>{F.visible=!1}),n.setRenderTarget(a),n.setClearAlpha(1),n.clear(),n.render(x,h),n.setRenderTarget(t),n.render(s,w),n.setRenderTarget(d),n.render(M,w),window.__glExpoQA&&(n.readRenderTargetPixels(d,0,0,16,16,E),(window.__glAvg??={})[l]=Array.from({length:256},(F,R)=>Math.max(E[R*4],E[R*4+1],E[R*4+2])/255))}finally{n.setRenderTarget(_),n.setClearAlpha(T),S.forEach((F,R)=>{F.visible=y[R]}),o.visible=!window.__glHide}}return{material:o,uniforms:r,capture:v,inputs:i,target:t,dispose(){t.dispose(),a.dispose(),d.dispose(),o.dispose(),c.dispose(),b.dispose(),p.geometry.dispose()}}}function ke(f=de.open){const m=new P,g=new P,u=new P,l=new me,a=new C;let t={...f},r=0,o=0,c=0,p=!1,s=!1,w=0,d=0;const b=new C,A=v=>{const n=v.clientX/innerWidth*2-1,x=-(v.clientY/innerHeight*2-1);(!s||!p&&v.pointerType!=="mouse")&&(w=n,d=x),o=n,c=x,p=!0,s=!0},M=()=>{p=!1};addEventListener("pointermove",A,{passive:!0}),addEventListener("pointerdown",M,{passive:!0}),addEventListener("pointerup",M,{passive:!0}),addEventListener("pointercancel",M,{passive:!0});const E=Z;function e(v,n={}){v=Math.min(v,.05);{const h=window.__markPose;if(Array.isArray(h)&&h.length===2)return m.setFromEuler(l.set(h[1]*Math.PI/180,h[0]*Math.PI/180,0)),m}if(n.room&&(t=n.room),r=n.blendW??r,n.still)a.set(0,0),m.identity(),w=o,d=c;else{const h=Math.min(1,v*10),S=(o-w)*h,_=(c-d)*h;w+=S,d+=_;const y=Math.max(0,1-Math.hypot(o,c)*1.5)*t.hover;if(!n.still){const F=t.gain??E;a.x-=_*F*y*(1-.7*r),a.y+=S*F*y}a.multiplyScalar(Math.max(0,1-v*(t.friction??1)));const T=a.y*v-(t.auto*v+Math.max(-30,Math.min(30,n.scrollV??0))*t.scroll)*(n.still?0:1);u.setFromEuler(l.set(a.x*v,T,0)),m.premultiply(u),m.slerp(g,Math.min(1,v*t.ret*(1-.8*r))),m.normalize()}const x=1-Math.exp(-v*3);{const h=fe&&matchMedia("(pointer: coarse)").matches?2.4:1;b.x+=((n.desk?(n.pointerX??0)*t.lean*h:0)-b.x)*x,b.y+=((n.desk?(n.pointerY??0)*t.lean*h:0)-b.y)*x}return m}const i=ue((v,n)=>{a.x+=v,a.y+=n});return{update:e,quaternion:m,spin:a,lean:b,kick(v,n){a.x+=v,a.y+=n},reset(){m.identity(),a.set(0,0)},dispose(){i(),removeEventListener("pointermove",A),removeEventListener("pointerdown",M),removeEventListener("pointerup",M),removeEventListener("pointercancel",M)}}}const j="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }";function Be({engineVig:f=.55}={}){let m=1;const g=()=>new L(4,4,{type:I,depthBuffer:!1,generateMipmaps:!1,minFilter:D,magFilter:D}),u=new L(4,4,{type:I,depthBuffer:!0,generateMipmaps:!1,minFilter:D,magFilter:D}),l=[g(),g(),g()],a=[g(),g(),g()],t=new le(-1,1,1,-1,0,1),r=new N(new z(2,2));r.frustumCulled=!1;const o=new O;o.add(r);const c=new U({uniforms:{tIn:{value:null},uDir:{value:new C},uBright:{value:0}},vertexShader:j,depthTest:!1,depthWrite:!1,toneMapped:!1,fragmentShader:`uniform sampler2D tIn; uniform vec2 uDir; uniform float uBright; varying vec2 vUv;
      vec3 bp(vec2 u){ vec4 s = texture2D(tIn, u); vec3 c = s.rgb;
        if (uBright > .5) { c = pow(max(c, 0.), vec3(1. / 2.2)); vec3 g = c * smoothstep(1.2, 0., length(u - .5)); g = min(g * max(g - .9, 0.), 1.); c = mix(c * max(c - .9, 0.), g, clamp(1. - s.a, 0., 1.)); }
        return c; }
      void main(){ vec3 c = bp(vUv) * .213 + (bp(vUv + uDir * 2.) + bp(vUv - uDir * 2.)) * .205 + (bp(vUv + uDir * 4.) + bp(vUv - uDir * 4.)) * .189;
        gl_FragColor = vec4(c, 1.); }`}),p=new U({uniforms:{tMain:{value:u.texture},t1:{value:l[0].texture},t2:{value:l[1].texture},t3:{value:l[2].texture},uAsp:{value:1},uEV:{value:f},uOn:{value:1},uBloomK:{value:1},uSrgb:{value:1}},vertexShader:j,depthTest:!1,depthWrite:!1,toneMapped:!1,fragmentShader:`uniform sampler2D tMain, t1, t2, t3; uniform float uAsp, uEV, uOn, uBloomK, uSrgb; varying vec2 vUv;
      vec3 oetf(vec3 x){ x = max(x, 0.); return mix(x * 12.92, 1.055 * pow(x, vec3(1. / 2.4)) - .055, step(.0031308, x)); }
      vec3 eotf(vec3 y){ y = max(y, 0.); return mix(y / 12.92, pow((y + .055) / 1.055, vec3(2.4)), step(.04045, y)); }
      void main(){
        vec4 cm = texture2D(tMain, vUv); vec3 c = cm.rgb; float gl = clamp(1. - cm.a, 0., 1.);
        float gs = gl * uSrgb;
        vec3 d = mix(pow(max(c, 0.), vec3(1. / 2.2)), oetf(c), gs);
        float vig = smoothstep(1.2, 0., length(vUv - .5));
        d = (d * vig + (texture2D(t1, vUv).rgb * .075 + texture2D(t2, vUv).rgb * .15 + texture2D(t3, vUv).rgb * .225) * uBloomK) * 1.3;
        vec3 o = mix(pow(d, vec3(2.2)), eotf(d), gs);
        float ev = mix(1., smoothstep(1.25, .35, length((vUv - .5) * vec2(uAsp, 1.))), uEV);
        gl_FragColor = vec4(mix(c, o / max(ev, .2), uOn), 1. + gl * uOn);
      }`}),s=new N(new z(2,2),p);s.frustumCulled=!1,s.renderOrder=1e6,s.visible=!1;let w=[];const d=new C,b=(e,i,v,n,x,h)=>{c.uniforms.tIn.value=i,c.uniforms.uDir.value.set(n,x),c.uniforms.uBright.value=h,r.material=c,e.setRenderTarget(v),e.render(o,t)};function A(e,i,v){ee(e,d);const n=Math.max(4,d.x),x=Math.max(4,d.y);(u.width!==n||u.height!==x||l[0].width!==Math.max(2,Math.round(n/4/m)))&&(u.setSize(n,x),[4,8,16].forEach((y,T)=>{l[T].setSize(Math.max(2,Math.round(n/y/m)),Math.max(2,Math.round(x/y/m))),a[T].setSize(l[T].width,l[T].height)})),p.uniforms.uAsp.value=n/x,p.uniforms.uBloomK.value=window.__fxBloom0?0:1,p.uniforms.uSrgb.value=te();const h=e.getRenderTarget(),S=e.getClearAlpha();s.visible=!1,e.setRenderTarget(u),e.setClearAlpha(1),e.clear(),e.render(i,v);let _=u.texture;for(let y=0;y<3;y++)b(e,_,a[y],1/a[y].width,0,y===0?1:0),b(e,a[y].texture,l[y],0,1/l[y].height,0),_=l[y].texture;e.setRenderTarget(h),e.setClearAlpha(S)}function M(e){w=e.children.filter(i=>i!==s).map(i=>[i,i.visible]);for(const[i]of w)i.visible=!1;s.visible=!0}function E(){for(const[e,i]of w)e.visible=i;w=[],s.visible=!1}return{quad:s,render:A,only:M,show:E,uniforms:p.uniforms,setPx(e){m=Math.max(1,e)},dispose(){u.dispose(),l.forEach(e=>e.dispose()),a.forEach(e=>e.dispose()),c.dispose(),p.dispose(),r.geometry.dispose(),s.geometry.dispose()}}}function Ue(f,{font:m='700 300px "Space Grotesk Variable", sans-serif',rtl:g=!1,level:u=1.5,spacing:l="0px"}={}){const a=document.createElement("canvas"),t=a.getContext("2d");t.font=m,t.direction=g?"rtl":"ltr",t.letterSpacing=l,t.textAlign="left",t.textBaseline="alphabetic";const r=t.measureText(f),o=8,c=Math.ceil(r.actualBoundingBoxLeft),p=Math.ceil(r.actualBoundingBoxRight),s=Math.ceil(r.actualBoundingBoxAscent),w=Math.ceil(r.actualBoundingBoxDescent);a.width=c+p+o*2,a.height=s+w+o*2,t.font=m,t.direction=g?"rtl":"ltr",t.letterSpacing=l,t.textAlign="left",t.textBaseline="alphabetic",t.fillStyle="#fff",t.fillText(f,o+c,o+s);const d=new ce(a);d.anisotropy=8,d.generateMipmaps=!0,d.minFilter=Y;const b=a.width/a.height,A=(c+p)/a.width,M={uTex:{value:d},uLevel:{value:u},uOn:{value:1}},E=new U({uniforms:M,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform sampler2D uTex; uniform float uLevel, uOn; varying vec2 vUv; void main(){ float a = texture2D(uTex, vUv).a * uOn; if (a < .004) discard; gl_FragColor = vec4(vec3(pow(uLevel, 2.2)), a); }"}),e=new N(new z(1,1/b),E);return{mesh:e,uniforms:M,fit:v=>{e.scale.setScalar(v/A)},aspect:b,glyphShare:A,dispose(){d.dispose(),E.dispose(),e.geometry.dispose()}}}export{de as M,Te as O,Fe as a,Re as b,Be as c,Ue as d,xe as e,De as g,ke as m};
