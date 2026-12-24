import{H as Q,W as V,C as me,h as ye,p as xe,T as F,S as it}from"./over-under.astro_astro_type_script_index_0_lang.BmDz9whZ.js";import{B as ge,a as ut,F as J,V as b,b as D,M as re,c as Ut,W as we,L as be,R as _t,N as Ae,d as Se,e as Pe,f as jt,P as wt,g as Y,h as Gt,G as Ot,i as ze,S as at,O as Re,j as Ct,k as Tt,H as Me,C as Oe,l as Et,m as Ce,n as Te,o as ue,p as De,Z as Be,q as Fe,r as Ne,D as ct}from"./WebGLRenderer.nJUgFUnr.js";import{D as Kt}from"./DataTexture.CkrDCSZ7.js";import"./preload-helper.4QTdcD_W.js";/*! © 2026 Mohamed Mahmoud. All rights reserved. */class rt extends ge{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}class $t extends ut{constructor(t=1,e=1,i=1,s=32,o=1,a=!1,r=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:r,thetaLength:u};const n=this;s=Math.floor(s),o=Math.floor(o);const l=[],h=[],p=[],v=[];let f=0;const y=[],x=i/2;let M=0;z(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(l),this.setAttribute("position",new J(h,3)),this.setAttribute("normal",new J(p,3)),this.setAttribute("uv",new J(v,2));function z(){const g=new b,P=new b;let A=0;const O=(e-t)/i;for(let S=0;S<=o;S++){const R=[],T=S/o,G=T*(e-t)+t;for(let C=0;C<=s;C++){const H=C/s,W=H*u+r,X=Math.sin(W),$=Math.cos(W);P.x=G*X,P.y=-T*i+x,P.z=G*$,h.push(P.x,P.y,P.z),g.set(X,O,$).normalize(),p.push(g.x,g.y,g.z),v.push(H,1-T),R.push(f++)}y.push(R)}for(let S=0;S<s;S++)for(let R=0;R<o;R++){const T=y[R][S],G=y[R+1][S],C=y[R+1][S+1],H=y[R][S+1];(t>0||R!==0)&&(l.push(T,G,H),A+=3),(e>0||R!==o-1)&&(l.push(G,C,H),A+=3)}n.addGroup(M,A,0),M+=A}function w(g){const P=f,A=new D,O=new b;let S=0;const R=g===!0?t:e,T=g===!0?1:-1;for(let C=1;C<=s;C++)h.push(0,x*T,0),p.push(0,T,0),v.push(.5,.5),f++;const G=f;for(let C=0;C<=s;C++){const W=C/s*u+r,X=Math.cos(W),$=Math.sin(W);O.x=R*$,O.y=x*T,O.z=R*X,h.push(O.x,O.y,O.z),p.push(0,T,0),A.x=X*.5+.5,A.y=$*.5*T+.5,v.push(A.x,A.y),f++}for(let C=0;C<s;C++){const H=P+C,W=G+C;g===!0?l.push(W,W+1,H):l.push(W+1,W,H),S+=3}n.addGroup(M,S,g===!0?1:2),M+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $t(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class tt{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),o=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),o+=i.distanceTo(s),e.push(o),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const o=i.length;let a;e?a=e:a=t*i[o-1];let r=0,u=o-1,n;for(;r<=u;)if(s=Math.floor(r+(u-r)/2),n=i[s]-a,n<0)r=s+1;else if(n>0)u=s-1;else{u=s;break}if(s=u,i[s]===a)return s/(o-1);const l=i[s],p=i[s+1]-l,v=(a-l)/p;return(s+v)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const a=this.getPoint(s),r=this.getPoint(o),u=e||(a.isVector2?new D:new b);return u.copy(r).sub(a).normalize(),u}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new b,s=[],o=[],a=[],r=new b,u=new re;for(let v=0;v<=t;v++){const f=v/t;s[v]=this.getTangentAt(f,new b)}o[0]=new b,a[0]=new b;let n=Number.MAX_VALUE;const l=Math.abs(s[0].x),h=Math.abs(s[0].y),p=Math.abs(s[0].z);l<=n&&(n=l,i.set(1,0,0)),h<=n&&(n=h,i.set(0,1,0)),p<=n&&i.set(0,0,1),r.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],r),a[0].crossVectors(s[0],o[0]);for(let v=1;v<=t;v++){if(o[v]=o[v-1].clone(),a[v]=a[v-1].clone(),r.crossVectors(s[v-1],s[v]),r.length()>Number.EPSILON){r.normalize();const f=Math.acos(Ut(s[v-1].dot(s[v]),-1,1));o[v].applyMatrix4(u.makeRotationAxis(r,f))}a[v].crossVectors(s[v],o[v])}if(e===!0){let v=Math.acos(Ut(o[0].dot(o[t]),-1,1));v/=t,s[0].dot(r.crossVectors(o[0],o[t]))>0&&(v=-v);for(let f=1;f<=t;f++)o[f].applyMatrix4(u.makeRotationAxis(s[f],v*f)),a[f].crossVectors(s[f],o[f])}return{tangents:s,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ce extends tt{constructor(t=0,e=0,i=1,s=1,o=0,a=Math.PI*2,r=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=r,this.aRotation=u}getPoint(t,e=new D){const i=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(a?o=0:o=s),this.aClockwise===!0&&!a&&(o===s?o=-s:o=o-s);const r=this.aStartAngle+t*o;let u=this.aX+this.xRadius*Math.cos(r),n=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=u-this.aX,v=n-this.aY;u=p*l-v*h+this.aX,n=p*h+v*l+this.aY}return i.set(u,n)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ke extends ce{constructor(t,e,i,s,o,a){super(t,e,i,i,s,o,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Vt(){let c=0,t=0,e=0,i=0;function s(o,a,r,u){c=o,t=r,e=-3*o+3*a-2*r-u,i=2*o-2*a+r+u}return{initCatmullRom:function(o,a,r,u,n){s(a,r,n*(r-o),n*(u-a))},initNonuniformCatmullRom:function(o,a,r,u,n,l,h){let p=(a-o)/n-(r-o)/(n+l)+(r-a)/l,v=(r-a)/l-(u-a)/(l+h)+(u-r)/h;p*=l,v*=l,s(a,r,p,v)},calc:function(o){const a=o*o,r=a*o;return c+t*o+e*a+i*r}}}const bt=new b,Dt=new Vt,Bt=new Vt,Ft=new Vt;class le extends tt{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new b){const i=e,s=this.points,o=s.length,a=(o-(this.closed?0:1))*t;let r=Math.floor(a),u=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/o)+1)*o:u===0&&r===o-1&&(r=o-2,u=1);let n,l;this.closed||r>0?n=s[(r-1)%o]:(bt.subVectors(s[0],s[1]).add(s[0]),n=bt);const h=s[r%o],p=s[(r+1)%o];if(this.closed||r+2<o?l=s[(r+2)%o]:(bt.subVectors(s[o-1],s[o-2]).add(s[o-1]),l=bt),this.curveType==="centripetal"||this.curveType==="chordal"){const v=this.curveType==="chordal"?.5:.25;let f=Math.pow(n.distanceToSquared(h),v),y=Math.pow(h.distanceToSquared(p),v),x=Math.pow(p.distanceToSquared(l),v);y<1e-4&&(y=1),f<1e-4&&(f=y),x<1e-4&&(x=y),Dt.initNonuniformCatmullRom(n.x,h.x,p.x,l.x,f,y,x),Bt.initNonuniformCatmullRom(n.y,h.y,p.y,l.y,f,y,x),Ft.initNonuniformCatmullRom(n.z,h.z,p.z,l.z,f,y,x)}else this.curveType==="catmullrom"&&(Dt.initCatmullRom(n.x,h.x,p.x,l.x,this.tension),Bt.initCatmullRom(n.y,h.y,p.y,l.y,this.tension),Ft.initCatmullRom(n.z,h.z,p.z,l.z,this.tension));return i.set(Dt.calc(u),Bt.calc(u),Ft.calc(u)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new b().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Xt(c,t,e,i,s){const o=(i-t)*.5,a=(s-e)*.5,r=c*c,u=c*r;return(2*e-2*i+o+a)*u+(-3*e+3*i-2*o-a)*r+o*c+e}function qe(c,t){const e=1-c;return e*e*t}function Ie(c,t){return 2*(1-c)*c*t}function We(c,t){return c*c*t}function dt(c,t,e,i){return qe(c,t)+Ie(c,e)+We(c,i)}function Le(c,t){const e=1-c;return e*e*e*t}function He(c,t){const e=1-c;return 3*e*e*c*t}function $e(c,t){return 3*(1-c)*c*c*t}function Ve(c,t){return c*c*c*t}function mt(c,t,e,i,s){return Le(c,t)+He(c,e)+$e(c,i)+Ve(c,s)}class Je extends tt{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){const i=e,s=this.v0,o=this.v1,a=this.v2,r=this.v3;return i.set(mt(t,s.x,o.x,a.x,r.x),mt(t,s.y,o.y,a.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ue extends tt{constructor(t=new b,e=new b,i=new b,s=new b){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new b){const i=e,s=this.v0,o=this.v1,a=this.v2,r=this.v3;return i.set(mt(t,s.x,o.x,a.x,r.x),mt(t,s.y,o.y,a.y,r.y),mt(t,s.z,o.z,a.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class _e extends tt{constructor(t=new D,e=new D){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new D){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class je extends tt{constructor(t=new b,e=new b){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new b){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new b){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ge extends tt{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){const i=e,s=this.v0,o=this.v1,a=this.v2;return i.set(dt(t,s.x,o.x,a.x),dt(t,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class he extends tt{constructor(t=new b,e=new b,i=new b){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new b){const i=e,s=this.v0,o=this.v1,a=this.v2;return i.set(dt(t,s.x,o.x,a.x),dt(t,s.y,o.y,a.y),dt(t,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ee extends tt{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new D){const i=e,s=this.points,o=(s.length-1)*t,a=Math.floor(o),r=o-a,u=s[a===0?a:a-1],n=s[a],l=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(Xt(r,u.x,n.x,l.x,h.x),Xt(r,u.y,n.y,l.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this}}const Ke=Object.freeze(Object.defineProperty({__proto__:null,ArcCurve:ke,CatmullRomCurve3:le,CubicBezierCurve:Je,CubicBezierCurve3:Ue,EllipseCurve:ce,LineCurve:_e,LineCurve3:je,QuadraticBezierCurve:Ge,QuadraticBezierCurve3:he,SplineCurve:Ee},Symbol.toStringTag,{value:"Module"}));class yt extends ut{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);const a=[],r=[],u=[],n=[],l=new b,h=new b,p=new b;for(let v=0;v<=i;v++)for(let f=0;f<=s;f++){const y=f/s*o,x=v/i*Math.PI*2;h.x=(t+e*Math.cos(x))*Math.cos(y),h.y=(t+e*Math.cos(x))*Math.sin(y),h.z=e*Math.sin(x),r.push(h.x,h.y,h.z),l.x=t*Math.cos(y),l.y=t*Math.sin(y),p.subVectors(h,l).normalize(),u.push(p.x,p.y,p.z),n.push(f/s),n.push(v/i)}for(let v=1;v<=i;v++)for(let f=1;f<=s;f++){const y=(s+1)*v+f-1,x=(s+1)*(v-1)+f-1,M=(s+1)*(v-1)+f,z=(s+1)*v+f;a.push(y,x,z),a.push(x,M,z)}this.setIndex(a),this.setAttribute("position",new J(r,3)),this.setAttribute("normal",new J(u,3)),this.setAttribute("uv",new J(n,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yt(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Jt extends ut{constructor(t=new he(new b(-1,-1,0),new b(-1,1,0),new b(1,1,0)),e=64,i=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:o};const a=t.computeFrenetFrames(e,o);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const r=new b,u=new b,n=new D;let l=new b;const h=[],p=[],v=[],f=[];y(),this.setIndex(f),this.setAttribute("position",new J(h,3)),this.setAttribute("normal",new J(p,3)),this.setAttribute("uv",new J(v,2));function y(){for(let w=0;w<e;w++)x(w);x(o===!1?e:0),z(),M()}function x(w){l=t.getPointAt(w/e,l);const g=a.normals[w],P=a.binormals[w];for(let A=0;A<=s;A++){const O=A/s*Math.PI*2,S=Math.sin(O),R=-Math.cos(O);u.x=R*g.x+S*P.x,u.y=R*g.y+S*P.y,u.z=R*g.z+S*P.z,u.normalize(),p.push(u.x,u.y,u.z),r.x=l.x+i*u.x,r.y=l.y+i*u.y,r.z=l.z+i*u.z,h.push(r.x,r.y,r.z)}}function M(){for(let w=1;w<=e;w++)for(let g=1;g<=s;g++){const P=(s+1)*(w-1)+(g-1),A=(s+1)*w+(g-1),O=(s+1)*w+g,S=(s+1)*(w-1)+g;f.push(P,A,S),f.push(A,O,S)}}function z(){for(let w=0;w<=e;w++)for(let g=0;g<=s;g++)n.x=w/e,n.y=g/s,v.push(n.x,n.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Jt(new Ke[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class xt extends ut{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const k=`
precision highp float; precision highp int;
#define PI 3.14159265
uniform float uTime, uFocus, uAperture, uFog, uFuzz;
uniform vec3 uBg0, uBg1, uGlow; uniform vec4 uGlowAt; uniform vec2 uRes;
uniform vec3 uSun, uKey, uFill, uCam;
float hash(float n){return fract(sin(n*127.1)*43758.5453);}
float hash2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x),mix(hash2(i+vec2(0,1)),hash2(i+vec2(1,1)),f.x),f.y);}
 
float cocOf(float d){return clamp((d-uFocus)/max(d,.001)*uAperture,-1.,1.);}
vec3 bgAt(vec2 uv){
  vec3 c=mix(uBg0,uBg1,smoothstep(0.,1.,uv.y));
  vec2 q=(uv-uGlowAt.xy)*vec2(uRes.x/uRes.y,1.);
  return c+uGlow*(exp(-dot(q,q)*uGlowAt.z)+.35*exp(-length(q)*uGlowAt.w));
}
`,Pt=`
vec3 yarnLight(vec3 alb,vec3 n,vec3 t,vec3 v,float ao,float sh){
  float nl=dot(n,uSun),wrap=max(0.,(nl+.35)/1.35);
  float nv=max(0.,dot(n,v));
  vec3 h=normalize(uSun+v);
  float th=dot(t,h),sheen=pow(max(0.,1.-th*th),14.)*max(0.,nl+.15);
  float edge=pow(1.-nv,2.6);
  vec3 c=alb*(uKey*wrap*wrap*sh+uFill*(.55+.45*n.y)*ao);
  c+=alb*alb*uKey*pow(max(0.,1.-abs(nl)),3.)*.22*sh;
  c+=(alb*.6+.12)*(uKey*sh*.55+uFill*.5)*edge*uFuzz*ao;
  c+=uKey*sheen*.05*sh*ao;
  return c;
}
`,zt=`
uniform sampler2D uPat; uniform float uWoven, uStiff, uSpread, uArrive, uDir, uReach, uSwap, uLoose;
 
bool yarnAt(float j){return j+(fract(sin(j*127.1)*43758.5453)-.5)*uLoose>=uSwap-.5;}
const float RW0=.29, RF0=.37;

#define RF mix(.5,RF0,uStiff)
#define RW mix(.33,RW0,uStiff)
vec4 cellAt(float i,float j){
  if(i<-${V/2}.||i>=${V/2}.||j<0.||j>=${Q}.)return vec4(0.);
  return texelFetch(uPat,ivec2(int(i)+${V/2},int(j)),0);
}
float weftTop(float i,float j){
  float a=cellAt(i,j).a;
  float s=mod(i+j,2.);
  return a>.5?(mod(i+j*2.,5.)<.5?-1.:1.):(s<.5?1.:-1.);
}
float arrive(float i){return smoothstep(0.,1.,clamp((uArrive-i*uDir)/2.2,0.,1.));}
float inRow(float j){return j<-.5?0.:clamp(uWoven-j,0.,1.);}
float eas(float f){return .5-.5*cos(PI*f);}
float freeAt(float x){float i=x/uSpread,a=floor(i);return 1.-.96*mix(arrive(a),arrive(a+1.),eas(i-a));}
float oddOf(float j){return (mod(j,2.)<.5?1.:-1.)*uDir;}
float tipOf(float j){float w=min(uReach,${V/2}.*uSpread);return mix(-w,w,clamp(uWoven-j,0.,1.));}
float rowOff(float j){return j<.5?0.:.62*(1.-smoothstep(0.,1.,clamp(uWoven-j-1.,0.,1.)));}
float weftH(float x,float j){
  float i=x/uSpread,a=floor(i),f=eas(fract(i));
  float p=weftTop(a,j)*arrive(a),q=weftTop(a+1.,j)*arrive(a+1.);
  return mix(p,q,f)*mix(.33,.68,uStiff);
}
float warpH(float i,float z){
  float a=floor(z),f=eas(fract(z));
  float p=-weftTop(i,a)*inRow(a),q=-weftTop(i,a+1.)*inRow(a+1.);
  float away=(1.-arrive(i))*(1.-arrive(i));
  return mix(p,q,f)*.33*(1.-uStiff)-weftTop(i,0.)*away*(uStiff>.99?110.:26.);
}
vec3 warpCol(float i){
  float s=mod(i+400.,16.);
  vec3 c=mix(vec3(.050,.016,.020),vec3(.036,.030,.080),uStiff);
  c=mix(c,vec3(.52,.40,.26),step(abs(s-7.),.5)*uStiff);c=mix(c,vec3(.56,.17,.022),step(abs(s-11.),.5)*uStiff);c=mix(c,vec3(.03,.13,.14),step(abs(s-14.),.5)*uStiff);return c;
}
const vec3 RED=vec3(.47,.012,.016);
vec3 weftCol(float i,float j){vec4 c=cellAt(i,j);return c.a>.5&&j>.5?pow(c.rgb,vec3(2.2)):RED*(.9+.2*hash(j));}
`,gt=`
const float PR=.4641, PD=.5359;
uniform float uTwist;
float plyPhi(float th,float s){float k=2.*PI/3.;return mod(th-uTwist*s+k*.5,k)-k*.5;}
float plyR(float phi){float q=PD*sin(phi);return PD*cos(phi)+sqrt(max(0.,PR*PR-q*q));}
`,Rt=`
uniform vec2 uPluck; uniform float uPluckT,uHeld,uSway;
float swayAt(float s){
  float d=s-uPluck.x,k=1.+(1.-uHeld)*uPluckT*7.;
  float y=uPluck.y*exp(-d*d*.05/k)*mix(cos(uPluckT*19.)*exp(-uPluckT*2.1),1.,uHeld);
  return y+uSway*(sin(s*.13+uTime*.7)*.1+sin(s*.045-uTime*.45)*.12);
}
`,Nt=`
${k}${zt}${gt}${Rt}
attribute float aId;
uniform float uKind, uAt, uHalf, uSag, uPart, uBow; uniform vec2 uGap;
varying vec3 vPos,vN,vB,vT; varying vec2 vS; varying float vId,vDepth,vRad;
vec3 centre(float id,float s){
  vec3 c;
  if(uKind<.5){
    c=vec3(s,weftH(s,id)+(id<.5?freeAt(s)*swayAt(s):0.),id+rowOff(id));
    if(uPart>0.){float g=exp(-pow((s-uGap.x)/9.,2.))*exp(-abs(id-uGap.y)*.16);c.z+=(id>uGap.y?1.:-1.)*uPart*g;c.y=mix(c.y,.42,min(1.,uPart*g));}
  }else{
    c=vec3(id*uSpread,warpH(id,s),s);
    if(uPart>0.){float g=exp(-pow((s-uGap.y)/7.,2.))*exp(-abs(id-uGap.x)*.16);c.x+=(id>uGap.x?1.:-1.)*uPart*1.35*g;c.y=mix(c.y,-.4,min(1.,uPart*g));}
  }
  return c;
}
void main(){
  float s=uAt+position.y*(uHalf>45.?mix(1.,position.y*position.y,.9):mix(1.,abs(position.y),uBow))*uHalf,th=position.x+uTwist*s;
  float id=aId; if(uKind>.5)id+=floor(uSag+.5); else id+=floor(max(0.,uSag)+.5);
  vec3 c=centre(id,s),c2=centre(id,s+.02);
  vec3 T=normalize(c2-c),side=uKind<.5?vec3(0,0,1):vec3(1,0,0);
  vec3 N=normalize(cross(side,T));if(N.y<0.)N=-N; vec3 B=cross(T,N);
  float R=uKind<.5?RF:RW;
  float r=R*plyR(plyPhi(th,s));
  if(uKind<.5&&(id>=${Q}.||uWoven-id<=0.))r=0.;
  if(uKind<.5&&id>.5&&uWoven-id<1.)r*=sqrt(clamp((tipOf(id)-s*oddOf(id))/1.4,0.,1.));
  vec3 p=c+(N*cos(th)+B*sin(th))*r;
  vPos=p;vN=N;vB=B;vT=T;vS=vec2(th,s);vId=id;vRad=R;
  vec4 mv=viewMatrix*vec4(p,1.);vDepth=-mv.z;gl_Position=projectionMatrix*mv;
}`,kt=`
${k}${zt}${Pt}${gt}
uniform float uKind,uPart;
varying vec3 vPos,vN,vB,vT; varying vec2 vS; varying float vId,vDepth,vRad;
float gap(vec2 p,vec2 l,vec2 c,float r){float t=dot(c-p,l)/dot(l,l);if(t<=0.)return 1.;return smoothstep(r*.55,r*1.7,length(c-p-l*t));}
void main(){
  float id=floor(vId+.5),th=vS.x,s=vS.y,phi=plyPhi(th,s),r=plyR(phi),thc=th-phi;
  if(!yarnAt(uKind<.5?id:floor(vPos.z+.5)))discard;
  if(uKind<.5&&id>.5&&(abs(vPos.x)>${V/2}.*uSpread+.4||(uWoven-id<1.&&vPos.x*oddOf(id)>tipOf(id))))discard;
  vec2 q=r*vec2(cos(th),sin(th))-PD*vec2(cos(thc),sin(thc));q/=PR;
  float al=atan(q.y,q.x)-thc;
  float sc=1.-smoothstep(4.,26.,vDepth);
  float fb=noise(vec2(al*5.+s*5.,s*1.4+vId*7.))*.6+(sc>0.?noise(vec2(al*13.+s*13.,s*2.6)):.5)*.4;
  float fg=sc>0.?noise(vec2(al*24.+s*22.,s*2.2+vId*3.)):.5;
  q=normalize(q+vec2(-q.y,q.x)*(fb-.5+(fg-.5)*.9)*1.25*sc);
  vec3 n=normalize(vN*q.x+vB*q.y);
  vec3 t=normalize(vT+(vN*-sin(thc)+vB*cos(thc))*uTwist*PD*vRad+(vN*-q.y+vB*q.x)*.5);
  float ao=smoothstep(.62,1.,r)*.72+.28;
  float sh=1.;
  if(uKind<.5){
    float i=floor(vPos.x/uSpread+.5);
    for(int k=-1;k<=1;k++){float a=i+float(k),dx=abs(vPos.x-a*uSpread);if(dx>1.6)continue;float hh=warpH(a,vPos.z);
      sh*=gap(vPos.xy,uSun.xy,vec2(a*uSpread,hh),RW);
      float d=length(vPos.xy-vec2(a*uSpread,hh));ao*=mix(1.,smoothstep(RW*.8,RW*2.6,d),.62);}
  }else{
    float j=floor(vPos.z+.5);
    for(int k=-1;k<=1;k++){float a=j+float(k);if(a<-.5||uWoven-a<=0.||(a>.5&&uWoven-a<1.&&vPos.x*oddOf(a)>tipOf(a)))continue;float hh=weftH(vPos.x,a);vec2 c=vec2(a+rowOff(a),hh);sh*=gap(vPos.zy,uSun.zy,c,RF);
      float d=length(vPos.zy-c);ao*=mix(1.,smoothstep(RF*.8,RF*2.4,d),.62);}
  }
  float pt=clamp(uPart*1.5,0.,1.);sh=mix(sh,1.,pt);
  vec3 alb=uKind<.5?weftCol(floor(vPos.x/uSpread+.5+.07*sin(thc)),id):warpCol(id);
  alb*=.50+.72*fb+.55*(fg-.5)*sc;
  vec3 v=normalize(uCam-vPos);
  vec3 c=yarnLight(alb,n,t,v,ao,mix(.12,1.,sh));
  float f=1.-exp(-pow(vDepth*uFog,1.6));
  c=mix(c,bgAt(gl_FragCoord.xy/uRes),f);
  gl_FragColor=vec4(c,cocOf(vDepth));
}`,Xe=`
${k}${zt}${Rt}
attribute vec4 aSeed;
uniform vec4 uBand; uniform float uDrop;
uniform float uAt,uHalf; uniform float uPx;
varying float vA,vDepth; varying float vK;
void main(){
  float span=uHalf*2.,s=mod(aSeed.x*span-uAt,span)-uHalf;s+=uAt;
  float u=position.y;
  float a=aSeed.y*2.*PI,len=(.12+.55*aSeed.z*aSeed.z);
  float s2=s+(aSeed.w-.5)*2.2*len*u*1.6;
  float y=weftH(s2,0.)+freeAt(s2)*swayAt(s2);
  float w=a+u*(aSeed.w-.5)*3.;
  float r=RF0*.88+len*sin(u*PI*(.45+.4*aSeed.w))*.75;
  vec3 p=vec3(s2,y+cos(w)*r,sin(w)*r);
  vec4 mv=viewMatrix*vec4(p,1.);vDepth=-mv.z;
  float wd=max(.0055,uPx*vDepth*.75);vA=min(1.,.0055/wd*1.4)*(1.-u*.6)*smoothstep(.6,1.9,vDepth);if(uDrop>.002&&abs(s2-uBand.x)<uBand.y*130.)vA=0.;
  mv.xy+=vec2(-.3,1.)*wd*position.x;
  vK=u;gl_Position=projectionMatrix*mv;
}`,Ye=`
${k}
varying float vA,vDepth,vK; uniform float uShow;
void main(){
  vec3 c=mix(vec3(.42,.012,.016),vec3(.95,.22,.16),vK*.7)*(uKey*.62+uFill*.4);
  float coc=abs(cocOf(vDepth));
  gl_FragColor=vec4(c,vA*.8*uShow*(1.-coc*.85));
}`,Ze=`
${k}
uniform float uBend,uDune,uWind,uRoll,uTw,uSq,uPivot,uPly;
varying vec2 vP; varying vec3 vPos,vNrm,vTx,vTz; varying float vDepth,vHi;
vec3 surf(vec2 p){
  float q=304.-p.y,mx=uBend*1.5,R=26.,L=R*mx,s=q+L*.5;
  vec3 o=vec3(p.x,0.,0.);
  float up=0.;
  if(s<=0.){o.z=-s;}
  else if(s<L){float a=s/R;o.z=-R*sin(a);o.y=R*(1.-cos(a));up=a/1.5;}
  else{o.z=-R*sin(mx)-(s-L)*cos(mx);o.y=R*(1.-cos(mx))+(s-L)*sin(mx);up=uBend;}
  o.z+=304.;
  float g=max(0.,-s);
  float dn=sin(p.x*.041+g*.045+1.3)*6.+sin(p.x*.019-g*.083)*7.+sin(p.x*.085+g*.10+uTime*.25)*1.4;
  o.y+=uDune*dn*smoothstep(0.,46.,g);
  float w=sin(p.x*.034+p.y*.021-uTime*1.1)*2.6+sin(p.x*.071-p.y*.038-uTime*1.7)*1.1+sin(p.y*.012+uTime*.6)*4.;
  vec3 nrm=vec3(0.,cos(up*1.5),sin(up*1.5));
  o+=nrm*w*uWind;
  if(uRoll>0.){
    float k=uRoll*.0368,x=p.x;
    vec2 c=vec2(sin(k*x)/k,uRoll*27.-(1.-cos(k*x))/k);
    c*=1.+uRoll*.22*(1.-uPly)*(x/128.);
    float la=mod(k*x+PI/3.,2.*PI/3.)-PI/3.,lq=.5359*sin(la);
    c*=mix(1.,1.*(.5359*cos(la)+sqrt(max(0.,.21539-lq*lq))),uPly);
    c*=mix(1.,uSq,uRoll);
    float a=(p.y-uPivot)*uTw;
    float ca=cos(a),sa=sin(a);
    c=mat2(ca,sa,-sa,ca)*c;
    o=vec3(c.x,c.y+o.y*(1.-uRoll),p.y);
  }
  return o;
}
void main(){
  vec2 p=vec2(position.x*${V/2}.,position.y*${Q+32}.-16.);
  vec3 a=surf(p),b=surf(p+vec2(.6,0.)),c=surf(p+vec2(0.,.6));
  vTx=normalize(b-a);vTz=normalize(c-a);vNrm=normalize(cross(vTz,vTx));
  vP=p;vPos=a;vec4 mv=viewMatrix*vec4(a,1.);vDepth=-mv.z;vHi=a.y;gl_Position=projectionMatrix*mv;
}`,Yt=`
${k}${zt}${Pt}
uniform float uRedden,uRoll,uSq,uOut,uYarn,uFringe;
varying vec2 vP; varying vec3 vPos,vNrm,vTx,vTz; varying float vDepth,vHi;
void main(){
  vec2 p=vP;float i=floor(p.x+.5),j=floor(p.y+.5);
  vec2 f=vec2(p.x-i,p.y-j);
  if(yarnAt(j))discard;
  if(uOut<400.){float m=abs(j-430.),e=clamp((uOut-m)/2.2,0.,1.);if(e<=0.||(e<1.&&p.x*(j>430.?1.:-1.)*uDir>mix(-${V/2}.,${V/2}.,e)))discard;}
  float row=uWoven-j;
  bool has=row>0.&&j>-.5&&j<${Q}.&&!(row<1.&&p.x*oddOf(j)>tipOf(j));
  vec2 dx=dFdx(p),dy=dFdy(p);
  float fw=max(length(vec2(dx.x,dy.x)),length(vec2(dx.y,dy.y))),det=1.-smoothstep(.22,.62,fw);
  float near=1.-smoothstep(.05,.3,fw);
  if(has&&near>0.)f+=near*vec2((noise(vec2(j*3.7,p.x*.8))-.5)*.10,(noise(vec2(p.x*.9,j*5.3))-.5)*.20);
  bool face=!gl_FrontFacing;
  vec3 N=face?vNrm:-vNrm,V=normalize(uCam-vPos);
  float top=weftTop(i,j);vec3 pc=warpCol(i);
  if(!face)top=-top;
  float cov=1.;bool done=uWoven>639.;
  bool tail=p.y>uFringe;if(tail){float b=abs(mod(p.x,5.)-2.5)/2.5,o=(p.y-uFringe)/8.;if(b>.85-.4*o||o>.8+.2*hash(floor(p.x/5.)))discard;has=true;top=-1.;}
  if(!has){
    float bun=abs(mod(p.x,4.)-2.)*.5,out_=max(-p.y,p.y-${Q}.+1.)/16.;
    if(done){if(bun>.80-.42*smoothstep(0.,.35,out_)+.18*smoothstep(.4,1.,out_)||out_>.9+.1*hash(floor(p.x/4.)))discard;}
    else cov=mix(clamp((.29-abs(f.x))/max(fw,.001)+.5,0.,1.),.52+.3*(noise(vec2(p.x*.31,1.5))-.3),smoothstep(.16,.42,fw));
    if(cov<.004)discard;
    if(done)pc=vec3(.66,.52,.34)*(.75+.5*noise(vec2(p.x*5.,p.y*.6)));
    top=-1.;
  }
  vec3 n=vec3(0.),alb=pc,t=vTx;float ao=.86;
  if(det>.002){
  vec3 wc=weftCol(i,j);
  bool weft=top>0.||(abs(f.x)>.31&&has);
  if(weft){
    float z=clamp(f.y*2.05,-1.,1.),dips=top>0.?step(weftTop(i+sign(f.x),j)*(face?1.:-1.),0.):1.;float dv=top>0.?f.x*1.5*dips:sign(f.x)*.55;
    if(top<0.){wc=weftCol(i+sign(f.x),j);}
    n=vec3(dv,0.,z);alb=wc;t=vTx;
    ao=(top>0.?1.-.6*dips*pow(abs(f.x)*2.,3.):.42)*(1.-.82*pow(abs(z),4.));
    float e=top>0.?dips*pow(abs(f.x)*2.,2.):1.,ph=(p.x+z*(.42+.1*e))*.773,tw=abs(sin(ph*PI));n.z+=sin(ph*PI*2.)*.22;n.x+=(tw-.6)*.5;ao*=(.55+.45*smoothstep(0.,.7,tw))*(1.-.8*smoothstep(.30,.50,abs(f.y)+.11*e));
    float fb=near>0.?mix(.5,noise(vec2(p.x*4.+z*7.,p.y*23.+p.x*5.)),near):.5;n.z+=(fb-.5)*.9*near;alb*=.62+.72*fb;
  }else{
    float x=clamp(f.x/.31,-1.,1.),dips=has?step(-weftTop(i,j+sign(f.y))*(face?1.:-1.),0.):0.;
    n=vec3(x,0.,f.y*1.5*dips);alb=pc;t=vTz;
    ao=(1.-.6*dips*pow(abs(f.y)*2.,3.))*(1.-.6*pow(abs(x),5.));
    if(!has&&!done){float under=smoothstep(0.,7.,p.y-uWoven);ao*=.35+.65*under;}
    float tw=abs(sin((p.y+x*.4)*.773*PI));n.z+=(tw-.6)*.6;ao*=.45+.55*smoothstep(0.,.6,tw);
    float fb=near>0.?mix(.5,noise(vec2(p.y*4.+x*7.,p.x*23.+p.y*5.)),near):.5;n.x+=(fb-.5)*.9*near;alb*=.62+.72*fb;
  }
  }
  vec4 m=texture2D(uPat,(vec2(p.x+${V/2}.+.5,p.y+.5))/vec2(${V}.,${Q}.));
  vec3 fig=pow(m.rgb/max(m.a,.02),vec3(2.2));
  vec3 avg=mix(RED*.74+.004,fig*.78+vec3(.004,.004,.008),smoothstep(.3,.7,m.a));
  if(!has)avg=pc;
  if(tail){avg=alb=vec3(.66,.52,.34)*(.7+.5*noise(p*vec2(3.,.5)));}
  float wrung=smoothstep(uRedden-5.,uRedden+5.,p.y*uDir+p.x*.16);avg=mix(avg,RED*.8,wrung);alb=mix(alb,RED,wrung);
  n=mix(vec3(0.),n,det*.85);
  vec3 nn=normalize(N+vTx*n.x+vTz*n.z);
  alb=mix(avg,alb,det);ao=mix(.86,ao,det);
  float sh=1.;
  float fold=mix(1.,.3+.7*smoothstep(-.2,.75,dot(N,uSun)),.8);
  if(uRoll>.01){float R=27.*mix(1.,uSq,uRoll);fold*=mix(1.,smoothstep(.15,1.05,length(vPos.xy)/R),uRoll*.7);}
  vec3 c=yarnLight(alb,nn,t,V,ao,sh*fold);c=mix(c,alb*(uKey*max(0.,dot(nn,uSun))*fold+uFill*.8*ao),.45);
  float back=max(0.,dot(-N,uSun));c+=alb*uKey*back*.16;c*=.74;
  if(uYarn>0.){float R=27.*uSq,q=length(vPos.xy)/R;vec3 al=RED*(.50+.72*noise(vec2(p.x*.9,p.y*.09))+.1);c=mix(c,yarnLight(al,normalize(N+vTx*(noise(vec2(p.x*1.1,p.y*.1))-.5)*.9),vTz,V,smoothstep(.62,1.,q)*.72+.28,1.),uYarn);}
  float fo=1.-exp(-pow(vDepth*uFog,1.6));
  c=mix(c,bgAt(gl_FragCoord.xy/uRes),max(fo,1.-cov));
  gl_FragColor=vec4(c,cocOf(vDepth));
}`,Qe=`
${k}${Rt}
uniform vec4 uBand; uniform float uDrop;
varying vec2 vP; varying vec3 vPos,vNrm,vTx,vTz; varying float vDepth,vHi;
const float BR=.43;
vec3 lay(float x,float l){
  float X=uBand.x+x*uBand.y,y=swayAt(X),q=BR*PI*.5;
  float R=BR+.028*cos(X*1.62*3.)+.012*sin(X*7.);
  if(abs(l)<q)return vec3(X,y+R*cos(l/BR),R*sin(l/BR));
  float k=abs(l)-q,kick=uPluck.y*(1.-uHeld)*sin(uPluckT*6.)*exp(-uPluckT*1.1);
  float w=(sin(x*.024+uTime*.9)*.10+sin(x*.052-uTime*1.3+k)*.05)*min(1.,k)+kick*.3*k*k*(1.+.25*sin(x*.03));
  return vec3(X+sin(uTime*.5)*.02*k-x*.0006*k,y-k+.03*k*cos(x*.047+.6),(l<0.?-BR:BR*(1.-.25*min(1.,k)))+w);
}
void main(){
  float full=uBand.w*uBand.y,q=BR*PI*.5,l=mix(-q-.5,q+full*uDrop+8.*uBand.y,position.y*.5+.5),x=position.x*128.;
  vec3 a=lay(x,l),b=lay(x+1.,l),c=lay(x,l+.02);
  vTx=normalize(b-a);vTz=normalize(c-a);vNrm=normalize(cross(vTz,vTx));
  vP=vec2(x,uBand.z+(l<q?-1.-mod((q-l)/uBand.y,6.):(l-q)/uBand.y));vPos=a;vec4 mv=viewMatrix*vec4(a,1.);vDepth=-mv.z;vHi=a.y;gl_Position=projectionMatrix*mv;
}`,ts="varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,.99999,1.);}",es=`
${k}${Rt}
uniform mat4 uInv; uniform float uShade,uFloor,uWipe,uWordA; uniform sampler2D uWord; uniform vec4 uWordAt; varying vec2 vUv;
void main(){
  if(abs(vUv.y-.5)*2.>uWipe)discard;
  vec3 c=bgAt(vUv);
  if(uShade>.001){
    vec4 w=uInv*vec4(vUv*2.-1.,1.,1.);vec3 d=normalize(w.xyz/w.w-uCam);
    if(d.y<-.001){
      vec3 p=uCam+d*((uFloor-uCam.y)/d.y);
      float s=(uFloor)/uSun.y;vec2 q=p.xz-uSun.xz*s;
      float y=swayAt(q.x);
      float g=q.y+uSun.z/uSun.y*y;
      c*=1.-uShade*(.36*exp(-g*g*.75)+.16*exp(-g*g*.07));
      c*=1.-.05*uShade*(noise(p.xz*5.)-.5+noise(p.xz*vec2(31.,3.))-.5);
    }
  }
  if(uWordA>0.){vec2 q=(vUv-uWordAt.xy)/uWordAt.zw;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.)c=mix(c,vec3(.017,.010,.019),texture2D(uWord,q).a*uWordA);}
  gl_FragColor=vec4(c,0.);
}`,Zt=`
${k}${gt}
attribute float aId;
uniform float uX,uDir,uDeep,uTall,uOpen; uniform sampler2D uPat;
varying vec3 vPos,vN,vB,vT; varying vec2 vS; varying float vId,vDepth,vUp;
float upOf(float id,float k){float i=mod(id,${V}.);vec4 c=texelFetch(uPat,ivec2(int(i+.5),int(mod(k*7.+326.,${Q}.))),0);float s=mod(id+k,2.)<.5?1.:-1.;return c.a>.5?(mod(id+k*2.,5.)<.5?-1.:1.):s;}
uniform float uClear;float asideOf(float id){float q=id-uCam.x;return uClear*9.*(q<0.?-1.:1.)*exp(-abs(q)/9.);}
vec3 A,B,C,D;
vec3 way(float u){return u<.12?mix(A,B,u/.12):u<.6?mix(B,C,(u-.12)/.48):mix(C,D,(u-.6)/.4);}
uniform float uAlong;
void main(){
  float base=floor(uX+.5),id=base+aId*uDir,ahead=(id-uX)*uDir;
  float k=0.,f=1.-smoothstep(15.,27.,ahead);
  float st=mix(upOf(id,k),upOf(id,k+1.),f);
  float open=1.-smoothstep(16.,60.,ahead);open*=mix(1.,smoothstep(-46.,-14.,ahead),uOpen);
  float H0=uTall*st*open;
  float u=position.y,th=position.x+uAlong*uTwist*u*60.;
  float px=id+asideOf(id);A=vec3(px,0.,8.);B=vec3(px,0.,0.);C=vec3(px,H0,-uDeep);D=vec3(px,44.,-uDeep-.1);
  vec3 l=way(u-.045),h=way(u+.045),l2=way(u-.022),h2=way(u+.022),p=(l+2.*l2+3.*way(u)+2.*h2+h)/9.,T=normalize(h+h2-l-l2);
  p.y+=sin(clamp((u-.12)/.48,0.,1.)*PI)*sin(uTime*7.+id*1.7)*.035;
  vec3 S=vec3(1,0,0),N=normalize(cross(S,T));
  float R=.27*mix(.2,1.,smoothstep(.5,4.,distance(p,uCam))),s=u*60.;float r=R*plyR(plyPhi(th,s));
  p+=(N*cos(th)+S*sin(th))*r;
  vPos=p;vN=N;vB=S;vT=T;vS=vec2(th,s);vId=id;vUp=st;
  vec4 mv=viewMatrix*vec4(p,1.);vDepth=-mv.z;gl_Position=projectionMatrix*mv;
}`,qt=`
${k}${Pt}${gt}
uniform float uHung;
varying vec3 vPos,vN,vB,vT; varying vec2 vS; varying float vId,vDepth,vUp;
vec3 pal(float i){
  float b=mod(i,34.);
  if(b<9.)return vec3(.50,.014,.018);if(b<11.)return vec3(.80,.66,.44);if(b<17.)return vec3(.030,.026,.062);if(b<19.)return vec3(.80,.66,.44);
  if(b<25.)return vec3(.72,.24,.030);if(b<27.)return vec3(.030,.026,.062);return vec3(.50,.014,.018);
}
void main(){
  float th=vS.x,s=vS.y,phi=plyPhi(th,s),r=plyR(phi),thc=th-phi;
  vec2 q=(r*vec2(cos(th),sin(th))-PD*vec2(cos(thc),sin(thc)))/PR;
  float al=atan(q.y,q.x)-thc,sc=1.-smoothstep(3.,20.,vDepth);
  float fb=noise(vec2(al*5.+s*5.,s*1.4+vId*7.))*.6+noise(vec2(al*13.+s*13.,s*2.6))*.4;
  q=normalize(q+vec2(-q.y,q.x)*(fb-.5)*1.4*sc);
  vec3 n=normalize(vN*q.x+vB*q.y),V=normalize(uCam-vPos);
  vec3 alb=pal(floor(vId+.5))*(.62+.6*fb);
  float ao=smoothstep(.6,1.,r)*.7+.3;
  vec3 c=yarnLight(alb,n,normalize(vT+vB*.3),V,ao,1.);
  float tr=pow(max(0.,dot(-V,uSun)),4.);c+=alb*uKey*tr*.6*smoothstep(1.,7.,vDepth);
  c+=uHung*alb*(vec3(2.1,1.5,1.05)*(.3+.7*max(0.,n.x*.5+n.z*.7))*ao+uGlow*.10+vUp*uGlow*.12);
  c/=1.+max(0.,max(c.r,max(c.g,c.b))-.8);
  float fo=1.-exp(-pow(vDepth*uFog,1.6));
  c=mix(c,bgAt(gl_FragCoord.xy/uRes),fo);
  gl_FragColor=vec4(c,cocOf(vDepth));
}`,ss=`
${k}
attribute float aId;
uniform float uX,uDir,uDeep,uTall,uOpen,uClear; uniform sampler2D uPat;
varying vec3 vPos,vN; varying float vDepth,vWire; uniform float uPx;
float upOf(float id,float k){float i=mod(id,${V}.);vec4 c=texelFetch(uPat,ivec2(int(i+.5),int(mod(k*7.+326.,${Q}.))),0);float s=mod(id+k,2.)<.5?1.:-1.;return c.a>.5?(mod(id+k*2.,5.)<.5?-1.:1.):s;}
void main(){
  float id=floor(uX+.5)+aId*uDir,ahead=(id-uX)*uDir;float k=0.,f=1.-smoothstep(15.,27.,ahead);
  float open=1.-smoothstep(16.,60.,ahead);open*=mix(1.,smoothstep(-46.,-14.,ahead),uOpen);
  vec3 p=vec3(position.x*.62,position.y*1.25,position.z);vWire=abs(position.y)>.619&&abs(position.x)<.06?1.:0.;
  p+=vec3(id+uClear*9.*(id<uCam.x?-1.:1.)*exp(-abs(id-uCam.x)/9.),uTall*mix(upOf(id,k),upOf(id,k+1.),f)*open*.979+1.05,-uDeep*.979);
  if(vWire>.5){float w=max(1.,uPx*distance(p,uCam)*.7/.05);p.x+=position.x*.62*(w-1.);p.z+=position.z*(w-1.);}
  vPos=p;vN=normalize(vec3(normal.x*1.4,normal.y*.8,normal.z));
  vec4 mv=viewMatrix*vec4(p,1.);vDepth=-mv.z;gl_Position=projectionMatrix*mv;
}`,Qt=`
${k}
varying vec3 vPos,vN; varying float vDepth,vWire;
void main(){
  vec3 n=normalize(vN),V=normalize(uCam-vPos),h=normalize(uSun+V),rf=reflect(-V,n);
  vec3 c=vec3(.42,.38,.34)*(uFill*(1.2+rf.y)+uKey*.3*max(0.,dot(n,uSun)))+uKey*(pow(max(0.,dot(n,h)),70.)*2.2+smoothstep(.35,.95,rf.x*sign(uSun.x))*.5);
  c+=vec3(1.,.72,.42)*pow(1.-max(0.,dot(n,V)),3.)*.35;
  if(vWire>0.)c=mix(c,vec3(.055,.030,.028)*(1.+uKey*.6),smoothstep(0.,.02,vWire));
  c=mix(c,bgAt(gl_FragCoord.xy/uRes),1.-exp(-pow(vDepth*uFog,1.6)));
  gl_FragColor=vec4(c,cocOf(vDepth));
}`,ve=`
uniform sampler2D uHoles; uniform float uX,uRowA,uRowB,uTurned,uHangs;
float holeOf(float g,float row){return texelFetch(uHoles,ivec2(int(g+.5),int(row+.5)*5+4),0).r>.5?1.:0.;}
float liftOf(float g){return mix(holeOf(g,uRowA),holeOf(g,uRowB),smoothstep(.45,1.,uTurned+.12*sin(g*2.3)*(1.-uTurned)));}
vec3 topOf(float g,float up){return vec3(uX+(g-20.5)*2.,mix(58.,70.4,up),-17.6);}
`,is=`
${k}${gt}${ve}
attribute float aId;
varying vec3 vPos,vN,vB,vT; varying vec2 vS; varying float vId,vDepth,vUp;
void main(){
  float up=liftOf(aId),len=54.*uHangs,s=(position.y*.5+.5)*len,th=position.x+uTwist*s;
  vec3 p=topOf(aId,up)-vec3(0,s+.9,0);p.x+=sin(s*.13+aId)*.08;
  vec3 N=vec3(0,0,1),B=vec3(1,0,0);float rr=.46*plyR(plyPhi(th,s));p+=(N*cos(th)+B*sin(th))*rr;
  vPos=p;vN=N;vB=B;vT=vec3(0,-1,0);vS=vec2(th,s);float tone=mod(floor(aId/3.),3.);vId=tone<.5?2.:tone<1.5?20.:10.;vUp=up;
  vec4 mv=viewMatrix*vec4(p,1.);vDepth=-mv.z;gl_Position=projectionMatrix*mv;
}`,os=`
${k}${ve}
attribute float aId; varying vec3 vPos,vN; varying float vDepth,vWire;
void main(){vWire=abs(position.y)>.619&&abs(position.x)<.06?1.:0.;vec3 p=topOf(aId,liftOf(aId))+vec3(position.x,position.y*1.3,position.z);vPos=p;vN=normal;vec4 mv=viewMatrix*vec4(p,1.);vDepth=-mv.z;gl_Position=projectionMatrix*mv;}`,lt=`
${k}
uniform float uPart; varying vec3 vPos,vNrm,vO; varying float vDepth,vUp;
void main(){vO=position;vUp=uv.y*6.2832;vec4 w=modelMatrix*vec4(position,1.);vPos=w.xyz;vNrm=normalize(mat3(modelMatrix)*normal);vec4 mv=viewMatrix*w;vDepth=-mv.z;gl_Position=projectionMatrix*mv;}`,ht=`
${k}${Pt}
uniform float uPart,uBeam; varying vec3 vPos,vNrm,vO; varying float vDepth,vUp;
void main(){
  vec3 n=normalize(vNrm)*(gl_FrontFacing?1.:-1.),V=normalize(uCam-vPos),c;
  vec3 h=normalize(uSun+V);float nl=max(0.,dot(n,uSun)*.8+.2),nh=max(0.,dot(n,h)),fr=pow(1.-max(0.,dot(n,V)),4.);
  if(uPart<.5){
    vec2 e=vO.xz/vec2(3.5,.62);float hole=pow(abs(e.x),6.)+pow(abs(e.y),4.);
    if(vO.y>.1&&hole<1.)discard;
    float g=noise(vec2(vO.x*.55,vO.z*7.+vO.y*9.))+.5*noise(vec2(vO.x*1.7,vO.z*29.+vO.y*31.));
    vec3 a=mix(vec3(.10,.030,.010),vec3(.50,.23,.085),smoothstep(.25,1.1,g));a*=1.-.55*smoothstep(.10,.0,abs(abs(vO.x)-4.5)-.05);
    float tip=smoothstep(5.35,5.5,abs(vO.x))*(1.-uBeam);a*=1.-.72*uBeam;
    c=a*(uKey*nl+uFill*(.6+.4*n.y))+uKey*pow(nh,60.)*.35+uFill*fr*.6;
    vec3 st=vec3(.34,.33,.32);vec3 rf=reflect(-V,n);
    vec3 s=st*(uFill*(1.+rf.y)+uKey*.35*nl)+uKey*(pow(nh,120.)*2.4+smoothstep(.2,.9,rf.y)*.35);
    c=mix(c,s,tip);
    if(vO.y>.1)c*=mix(.45,1.,smoothstep(1.,1.35,hole));
    if(!gl_FrontFacing)c=a*.18*(uKey*nl+uFill);
  }else{
    float k=uPart>1.5?abs(sin(vO.x*4.2+vUp*1.5)):abs(sin(vO.x*21.+atan(vO.y,vO.z)*.5));
    vec3 a=vec3(.50,.014,.018)*(.6+.5*noise(vec2(vO.x*40.,atan(vO.y,vO.z)*3.)));
    c=yarnLight(a,normalize(n+vec3((k-.6)*.7,0,0)),vec3(0,0,1),V,.35+.65*k,1.);if(uPart>2.5)c=vec3(.42,.40,.38)*(uFill*(1.2+n.y)+uKey*.3*nl)+uKey*pow(nh,60.)*1.6;
  }
  float fo=1.-exp(-pow(vDepth*uFog,1.6));
  c=mix(c,bgAt(gl_FragCoord.xy/uRes),fo);
  gl_FragColor=vec4(c,cocOf(vDepth));
}`,as=`
${k}
attribute vec4 aAt; attribute float aRow;
varying vec3 vO,vPos,vEye,vNrm; varying float vDepth,vRow; varying vec3 vX,vY,vZ;
void main(){
  float c=cos(aAt.w),s=sin(aAt.w);
  vY=vec3(0,c,s);vZ=vec3(0,-s,c);vX=vec3(1,0,0);
  vO=position;vec3 p=aAt.xyz+vX*position.x+vY*position.y+vZ*position.z;
  vPos=p;vec3 e=uCam-aAt.xyz;vEye=vec3(e.x,dot(e,vY),dot(e,vZ));vNrm=normal;vRow=aRow;
  vec4 mv=viewMatrix*vec4(p,1.);vDepth=-mv.z;gl_Position=projectionMatrix*mv;
}`,ns=`
${k}
uniform sampler2D uHoles; uniform float uShut;
varying vec3 vO,vPos,vEye,vNrm; varying float vDepth,vRow; varying vec3 vX,vY,vZ;
const float TH=.32,HR=.74;
float holeAt(vec2 g){if(g.x<0.||g.x>41.||g.y<0.||g.y>4.)return 0.;return texelFetch(uHoles,ivec2(int(g.x),int(g.y)+int(vRow+.5)*5),0).r;}
void main(){
  vec2 g=floor(vec2(vO.x/2.+21.,(5.-vO.y)/2.));
  vec2 hc=vec2((g.x-20.5)*2.,4.-g.y*2.);
  vec3 rd=normalize(vO-vEye);
  bool edge=abs(vNrm.z)<.5;
  vec3 no=vNrm;vec3 at=vO;float inner=0.,depth=0.;
  float lace=length(vec2(abs(vO.x)-43.4,abs(vO.y)-3.4));
  if(!edge){
    bool sm=lace<.62;
    if(holeAt(g)>.5||sm){
      vec2 cc=sm?vec2(sign(vO.x)*43.4,sign(vO.y)*3.4):hc;float hr=sm?.62:HR;
      vec2 q=vO.xy-cc;
      if(dot(q,q)<hr*hr){
        float a=dot(rd.xy,rd.xy),b=dot(q,rd.xy),k=dot(q,q)-hr*hr,t=-k/max(b+sqrt(max(0.,b*b-a*k)),1e-6),out_=2.*TH/max(abs(rd.z),1e-4);
        if(t>=out_){if(uShut<.01)discard;gl_FragColor=vec4(mix(bgAt(gl_FragCoord.xy/uRes),vec3(.010,.007,.016),uShut),cocOf(vDepth));return;}
        at=vO+rd*t;no=normalize(vec3(cc-at.xy,0.));inner=1.;depth=t/out_;
      }
    }
  }
  float fib=noise(at.xy*vec2(3.,9.))*.5+noise(at.xy*vec2(21.,60.)+vRow*9.)*.5;
  vec3 a=mix(vec3(.50,.33,.165),vec3(.68,.50,.29),fib);
  a*=.86+.14*noise(at.xy*.35+vRow*4.);
  float rim=1e3;
  if(inner<.5&&!edge&&holeAt(g)>.5){rim=length(vO.xy-hc)-HR;a*=mix(.62,1.,smoothstep(0.,.16,rim));}
  if(edge)a*=.55+.6*noise(vec2(vO.z*40.,vO.x*2.));
  vec3 n=normalize(vX*no.x+vY*no.y+vZ*no.z),V=normalize(uCam-vPos);
  float lit=max(0.,dot(n,uSun));
  vec3 c=a*(uKey*lit+uFill*(.7+.3*n.y));
  if(inner>.5)c=a*(uGlow*1.5*pow(depth,1.3)+uFill*.4+uKey*lit*.6);
  if(rim<900.)c+=uGlow*a*.9*exp(-rim*7.)*(1.-smoothstep(.10,.25,rim));
  c+=a*uGlow*.012;
  c+=uKey*pow(1.-max(0.,dot(n,V)),4.)*.05;
  float fo=1.-exp(-pow(vDepth*uFog,1.6));
  c=mix(c,bgAt(gl_FragCoord.xy/uRes),fo);
  gl_FragColor=vec4(c,cocOf(vDepth));
}`,rs="varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",us=`
precision highp float;uniform sampler2D tSrc;uniform vec2 uPx;uniform float uMax;varying vec2 vUv;
void main(){
  vec4 c0=texture2D(tSrc,vUv);float own=abs(c0.a);vec4 s=vec4(min(c0.rgb,vec3(6.)),1.)*.6;float g=2.39996,m=own*.6,mw=.6;
  for(int i=1;i<22;i++){
    float r=sqrt(float(i)/22.),a=float(i)*g;vec2 o=vec2(cos(a),sin(a))*r;
    vec4 c=texture2D(tSrc,vUv+o*uPx*uMax);
    float k=c.a>0.?min(c.a,own+.03):-c.a,w=smoothstep(r-.25,r+.05,max(k,.02))+.001;
    s+=vec4(min(c.rgb,vec3(6.)),1.)*w;m+=k*w;mw+=w;
  }
  gl_FragColor=vec4(s.rgb/s.a,m/mw);
}`,cs=`
precision highp float;uniform sampler2D tSrc;uniform vec2 uSrc;uniform float uCut,uLen;varying vec2 vUv;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
void main(){
  vec2 d=(uSrc-vUv)*uLen/40.,p=vUv+d*h(gl_FragCoord.xy);vec3 s=vec3(0.);float w=1.;
  for(int i=0;i<40;i++){vec3 c=min(texture2D(tSrc,clamp(p,.001,.999)).rgb,vec3(4.));s+=max(vec3(0.),c-uCut)*w;w*=.962;p+=d;}
  gl_FragColor=vec4(s/40.,1.);
}`,ls=`
precision highp float;uniform sampler2D tSrc,tBlur,tRays;uniform float uRays,uVig,uGrain,uTime,uSoft,uExp;uniform vec3 uTint;uniform vec2 uRes;varying vec2 vUv;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
vec3 film(vec3 x){x*=uExp;return clamp((x*(2.35*x+.06))/(x*(2.18*x+.70)+.14),0.,1.);}
void main(){
  vec4 a=texture2D(tSrc,vUv);vec3 c=a.rgb;
  if(uSoft>0.){vec4 b=texture2D(tBlur,vUv);c=mix(c,b.rgb,smoothstep(.06,.34,max(abs(a.a),b.a*.9)));}
  if(uRays>0.)c+=texture2D(tRays,vUv).rgb*uRays*uTint;
  vec2 q=vUv-.5;c*=1.-uVig*dot(q,q)*1.5;
  c=pow(film(c),vec3(1./2.2));
  float l=dot(c,vec3(.3,.6,.1));
  c+=(h(gl_FragCoord.xy+fract(uTime)*61.)-.5)*uGrain*(1.-.5*l);
  gl_FragColor=vec4(c,1.);
}`,_=(c,t=0,e=1)=>Math.min(e,Math.max(t,c)),d=(c,t,e)=>{const i=_((e-c)/(t-c));return i*i*(3-2*i)},m=(c,t,e)=>c+(t-c)*e;function q(c,t){if(c<=t[0][0])return t[0][1];for(let e=1;e<t.length;e++)if(c<=t[e][0])return m(t[e-1][1],t[e][1],d(t[e-1][0],t[e][0],c));return t[t.length-1][1]}function nt(c,t){const e=t.length-1;if(c<=t[0][0])return t[0][1];if(c>=t[e][0])return t[e][1];const i=l=>(t[l+1][1]-t[l][1])/(t[l+1][0]-t[l][0]),s=l=>{if(l===0||l===e)return 0;const h=i(l-1),p=i(l);return h*p<=0?0:2*h*p/(h+p)};let o=0;for(;c>t[o+1][0];)o++;const a=t[o+1][0]-t[o][0],r=(c-t[o][0])/a,u=r*r,n=u*r;return(2*n-3*u+1)*t[o][1]+(n-2*u+r)*a*s(o)+(3*u-2*n)*t[o+1][1]+(n-u)*a*s(o+1)}const At=(c,t)=>Math.exp(nt(c,t.map(([e,i])=>[e,Math.log(i)]))),te=(c,t)=>Math.exp(q(c,t.map(([e,i])=>[e,Math.log(i)]))),L=(c,t,e)=>c.map((i,s)=>m(i,t[s],e)),ee=c=>{const t=Math.hypot(...c)||1;return[c[0]/t,c[1]/t,c[2]/t]},K={bg0:[.6,.52,.41],bg1:[.86,.78,.66],glow:[.12,.11,.09],at:[.35,.75,2.2,3],key:[2.5,2.25,1.9],fill:[.62,.58,.55],sun:[-.42,.78,.46],fog:.022,fuzz:.85,vig:.55,exp:.86},vt={bg0:[.1,.02,.03],bg1:[.42,.09,.04],glow:[.5,.17,.04],at:[.6,.62,3,3],key:[3,1.75,.95],fill:[.3,.22,.38],sun:[-.62,.42,.66],fog:.0016,fuzz:.5,vig:.95,exp:.95},It={bg0:[.018,.008,.014],bg1:[.05,.016,.02],glow:[2,.95,.38],at:[.5,.5,14,6],key:[2.7,1.7,1],fill:[.1,.08,.13],sun:[.8,.28,-.5],fog:.0125,fuzz:1,vig:1.1,exp:1},et={bg0:[.012,.008,.016],bg1:[.02,.012,.02],glow:[3.4,2,.95],at:[.5,.5,5,3],key:[.62,.4,.27],fill:[.035,.035,.07],sun:[-.7,.6,.35],fog:.0022,fuzz:1,vig:1,exp:1};function se(c,t,e){const i=(s,o)=>s.map((a,r)=>m(a,o[r],e));return{bg0:i(c.bg0,t.bg0),bg1:i(c.bg1,t.bg1),glow:i(c.glow,t.glow),at:i(c.at,t.at),key:i(c.key,t.key),fill:i(c.fill,t.fill),sun:i(c.sun,t.sun),fog:Math.exp(m(Math.log(c.fog),Math.log(t.fog),e)),fuzz:m(c.fuzz,t.fuzz,e),vig:m(c.vig,t.vig,e),exp:m(c.exp,t.exp,e)}}const ft={blending:ue,blendSrc:Te,blendDst:Ce,blendAlpha:1},Wt=1.62,Lt=27,U=3.5,pt=8,Z=24,St=9,hs=[[.098,-8],[.128,-7.62],[.14,-7.12],[.153,-6.85],[.17,-6],[.182,-5.18],[.193,-4.86],[.204,-4],[.2115,-3],[.219,-2],[.2265,-1],[.236,0]],N={m:1.5,R:26,row:252.5,x:30.5},fe=304-N.R*N.m/2,pe=N.R*(1-Math.cos(N.m)),de=304-N.R*Math.sin(N.m),Ht=c=>[c[0],c[1]*Math.cos(N.m)+c[2]*Math.sin(N.m),-(c[1]*Math.sin(N.m)-c[2]*Math.cos(N.m))],ie=c=>{const t=Ht([c[0],c[1]-pe,c[2]-de]);return[t[0],t[1],fe+t[2]]},oe=8.1/.37;class xs{constructor(t,e,i){this.phone=i,this.dir=e?-1:1,this.r=new we({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1,depth:!1}),this.r.autoClear=!1,this.r.info.autoReset=!1,this.r.outputColorSpace=be,this.cloth=new me(e),this.cloth.build(),this.pat=new Kt(this.cloth.data,V,Q,_t),this.pat.magFilter=Ae,this.pat.minFilter=Se,this.pat.generateMipmaps=!0,this.pat.anisotropy=8,this.pat.needsUpdate=!0;const s=new Uint8Array(210*Z);for(let B=0;B<Z;B++)for(let I=0;I<5;I++)for(let E=0;E<42;E++){const st=B===St?ye(E,I):(E*31+I*17+B*53+((E^I*B)>>1)*7)%11<(Math.abs(B-St)===1?2:4);s[(B*5+I)*42+E]=st?255:0}const o=new Kt(s,42,5*Z,Pe);o.unpackAlignment=1,o.needsUpdate=!0;const a=()=>({value:new b}),r=()=>({value:new D}),u=()=>({value:new jt}),n=(B=0)=>({value:B});this.u={uTime:n(),uFocus:n(10),uAperture:n(0),uFog:n(.01),uFuzz:n(1),uBg0:a(),uBg1:a(),uGlow:a(),uGlowAt:{value:new jt},uRes:{value:new D},uSun:a(),uKey:a(),uFill:a(),uCam:a(),uPat:{value:this.pat},uWoven:n(1),uStiff:n(1),uSpread:n(U),uArrive:n(-99),uDir:n(this.dir),uTwist:n(Wt),uAt:n(),uHalf:n(20),uSag:n(),uPluck:{value:new D},uPluckT:n(9),uPx:n(.001),uShow:n(1),uBend:n(),uDune:n(),uWind:n(),uRoll:n(),uTw:n(),uSq:n(.3),uPly:n(),uPivot:n(320),uRedden:n(9999),uReach:n(999),uSwap:n(9999),uLoose:n(),uOut:n(999),uPart:n(),uGap:r(),uHeld:n(),uSway:n(1),uWipe:n(9),uWordA:n(),uWord:{value:null},uWordAt:u(),uClear:n(),uShut:n(),uFringe:n(9999),uBow:n(.62),uHangs:n(1),uYarn:n(),uBand:u(),uDrop:n(),uInv:{value:new re},uShade:n(),uFloor:n(-2.7),uX:n(),uDeep:n(26),uTall:n(12),uOpen:n(1),uHoles:{value:o},uHung:n(0),uRowA:n(),uRowB:n(),uTurned:n()};const l=(B,I,E={},st={})=>new Et({vertexShader:B,fragmentShader:I,uniforms:{...this.u,...E},toneMapped:!1,...st}),h=(B,I,E)=>{const st=new Y(I,E);return st.frustumCulled=!1,B.add(st),st},p=new wt(2,2);this.wall=h(this.back,p,l(ts,es,{},{depthTest:!1,depthWrite:!1,...ft}));const v=i?.75:1;this.warps=h(this.near,ot(18,Math.round(190*v),j(-19,19)),l(Nt,kt,{uKind:n(1),uAt:n(),uHalf:n(20),uSag:n()},ft)),this.fine=[this.warps.geometry,ot(18,Math.round(130*v),j(1,30))],this.plain=[ot(6,i?190:170,j(i?-28:-44,i?28:44)),ot(6,i?120:230,j(1,i?70:54))],this.wefts=h(this.near,this.fine[1],l(Nt,kt,{uKind:n(0),uHalf:n(26),uSag:n()},ft)),this.hero=h(this.near,ot(36,Math.round(560*v),[0]),l(Nt,kt,{uKind:n(0),uSag:n(-1),uHalf:n(40)},ft)),this.fuzz=h(this.near,vs(i?1300:2600),l(Xe,Ye,{uHalf:n(16),uShow:n(1)},{transparent:!0,depthWrite:!1,side:ct,blending:ue,blendSrc:Ne,blendDst:Fe,blendSrcAlpha:Be,blendDstAlpha:De})),this.fuzz.renderOrder=5,this.band=h(this.near,new wt(2,2,48,60),l(Qe,Yt,{uFringe:n(9999),uWoven:n(640),uStiff:n(),uSwap:n(9999),uRoll:n(),uOut:n(999),uRedden:n(9999)},{side:ct}));const f=new wt(2,1,i?120:170,i?300:420);f.translate(0,.5,0);const y=new wt(2,1,72,i?170:220);y.translate(0,.5,0),this.sheets=[y,f],this.sheet=h(this.far,f,l(Ze,Yt,{},{side:ct,...ft}));const x=i?13:17;h(this.shed,ae(i?12:15,i?170:230,j(-x,x)),l(Zt,qt,{uAlong:n(1)},{side:ct})),h(this.shed,ae(i?6:9,0,[...j(-40,-x-1),...j(x+1,i?100:145)]),l(Zt,qt,{uAlong:n(0)}));const M=ne(new yt(.62,.085,6,18),[16,-16]),z=new xt,w=j(-24,i?34:60);z.index=M.index,z.attributes={...M.attributes},z.setAttribute("aId",new rt(new Float32Array(w),1)),z.instanceCount=w.length,h(this.shed,z,l(ss,Qt));const g=l(lt,ht,{uPart:n(0),uBeam:n(0)},{side:ct});this.boat.add(new Y(fs(),g));const P=new $t(.44,.5,6,20,40);P.rotateZ(Math.PI/2),P.translate(0,.05,0);const A=l(lt,ht,{uPart:n(1)});this.boat.add(new Y(P,A));const O=new le([[-4.3,.3,.4],[-4.8,.31,.82],[-6.4,.5,1.4],[-11,.5,1.9],[-22,.9,1.2],[-44,1.6,-.4],[-95,2.4,-1.5]].map(B=>new b(...B)));this.boat.add(new Y(new Jt(O,160,.15,9),l(lt,ht,{uPart:n(2)})));const S=new yt(.26,.075,8,20);S.translate(-4.7,.3,.74),this.boat.add(new Y(S,l(lt,ht,{uPart:n(3)}))),this.boat.traverse(B=>{B.frustumCulled=!1}),this.shed.add(this.boat);const R=new Gt(90,10.6,.64),T=new xt;T.index=R.index,T.attributes={...R.attributes},this.cardAt=new rt(new Float32Array(52),4),this.cardRow=new rt(new Float32Array(13),1),T.setAttribute("aAt",this.cardAt),T.setAttribute("aRow",this.cardRow),T.instanceCount=13,h(this.cards,T,l(as,ns)),this.hung=new Ot,this.cards.add(this.hung);const G=new Y(ot(12,i?90:130,j(0,41)),l(is,qt,{uHung:n(1)})),C=new xt,H=ne(new yt(.6,.13,8,18),[26]);C.index=H.index,C.attributes={...H.attributes},C.setAttribute("aId",new rt(new Float32Array(j(0,41)),1)),C.instanceCount=42;const W=new Y(C,l(os,Qt));G.frustumCulled=W.frustumCulled=!1,this.hung.add(G,W);const X=l(lt,ht,{uPart:n(0),uBeam:n(1)});for(const B of[17,-17]){const I=new Y(new Gt(900,2.2,1.6),X);I.position.y=B,I.frustumCulled=!1,this.beams.add(I)}this.shed.add(this.beams);const $=()=>({value:null}),Mt=(B,I)=>new Et({vertexShader:rs,fragmentShader:B,uniforms:I,depthTest:!1,depthWrite:!1,toneMapped:!1});this.mBlur=Mt(us,{tSrc:$(),uPx:r(),uMax:n(14)}),this.mRays=Mt(cs,{tSrc:$(),uSrc:r(),uCut:n(.5),uLen:n(.9)}),this.mOut=Mt(ls,{tSrc:$(),tBlur:$(),tRays:$(),uRays:n(),uVig:n(.6),uGrain:n(.035),uTime:n(),uSoft:n(1),uExp:n(1),uTint:a(),uRes:r()}),this.quad=new Y(p,this.mOut),this.quad.frustumCulled=!1,this.post.add(this.quad)}r;cam=new ze(35,1,.05,4200);dir;cloth;pat;u;back=new at;near=new at;far=new at;shed=new at;cards=new at;post=new at;quad;flat=new Re(-1,1,1,-1,0,1);mBlur;mRays;mOut;warps;wefts;hero;fuzz;sheet;wall;band;fine;plain;sheets;boat=new Ot;beams=new Ot;hung;cardAt;cardRow;rt;half;rays;w=1;h=1;dpr=1;stepShown=NaN;px=0;py=0;hang=0;tied=!1;thrown=0;pluckAt=-99;resize(t,e,i){this.w=t,this.h=e,this.dpr=i,this.r.setPixelRatio(i),this.r.setSize(t,e,!1);const s=Math.max(2,Math.round(t*i)),o=Math.max(2,Math.round(e*i));this.rt?.dispose(),this.half?.dispose(),this.rays?.dispose();const a={type:Me,format:_t,minFilter:Tt,magFilter:Tt,stencilBuffer:!1,generateMipmaps:!1};this.rt=new Ct(s,o,{...a,samples:4,depthBuffer:!0}),this.half=new Ct(s>>1,o>>1,{...a,depthBuffer:!1}),this.rays=new Ct(s>>2,o>>2,{...a,depthBuffer:!1}),this.u.uRes.value.set(s,o)}along(t){return this.cam.position.x+t*9*Math.tan(this.cam.fov*Math.PI/360)*this.cam.aspect}line(){const t=new b(this.cam.position.x,0,0).project(this.cam),e=new b(this.cam.position.x,1,0).project(this.cam);return{y:-t.y,unit:e.y-t.y}}hold(t,e){this.u.uPluck.value.set(this.along(t),_(e,-1.3,1.3)),this.u.uHeld.value=1,this.pluckAt=1e9}letGo(t){this.u.uHeld.value&&(this.u.uHeld.value=0,this.pluckAt=t)}word(t,e,i=1){if(t){this.u.uWord.value?.dispose();const s=new Oe(t);s.generateMipmaps=!1,s.minFilter=Tt,this.u.uWord.value=s}e&&this.u.uWordAt.value.fromArray(e),this.wordA=this.u.uWord.value?i:0}wordA=0;mine(t,e,i,s=!1){this.tied=!!i,this.cloth.mine(t,e,i,s),this.pat.needsUpdate=!0}grow(t,e){this.cloth.grow(e*170,Math.round(V*_((t-.843)/(.868-.843))))&&(this.pat.needsUpdate=!0)}last=0;low=0;look(t,e={}){const i={...t,...e},s=this.u,o=(a,r)=>s[a].value.fromArray(r);o("uBg0",i.bg0),o("uBg1",i.bg1),o("uGlow",i.glow),s.uGlowAt.value.fromArray(i.at),o("uKey",i.key),o("uFill",i.fill),o("uSun",i.sun),this.dir<0&&(s.uSun.value.x*=-1),s.uSun.value.normalize(),s.uFog.value=i.fog,s.uFuzz.value=i.fuzz,this.mOut.uniforms.uVig.value=i.vig,this.mOut.uniforms.uExp.value=i.exp}place(t,e,i,s){const o=this.cam;o.fov=s,o.aspect=this.w/this.h,o.up.fromArray(i),o.position.fromArray(t),o.lookAt(e[0],e[1],e[2]),o.updateProjectionMatrix(),o.updateMatrixWorld(),this.u.uCam.value.copy(o.position),this.u.uInv.value.copy(o.matrixWorld).multiply(o.projectionMatrixInverse),this.u.uPx.value=2*Math.tan(s*Math.PI/360)/(this.h*this.dpr)}focus(t,e){this.u.uFocus.value=t,this.u.uAperture.value=e}onScreen(t){const e=new b(...t).project(this.cam);return[e.x*.5+.5,e.y*.5+.5]}fit(t,e,i=0){return Math.max(i,t/(this.w/this.h))/(2*Math.tan(e*Math.PI/360))}draw(t,e,i=!0){const s=xe(t),o=this.u,a=this.r;this.dir;const r=this.w/this.h<.8,u=this.mOut.uniforms;a.info.reset(),o.uTime.value=e,o.uPluckT.value=Math.max(0,e-this.pluckAt),u.uTime.value=e,u.uRays.value=0,u.uTint.value.set(1,.72,.45),o.uShade.value=0,o.uBend.value=o.uDune.value=o.uWind.value=o.uRoll.value=o.uPart.value=o.uClear.value=o.uWordA.value=o.uYarn.value=o.uShut.value=o.uLoose.value=0,o.uHangs.value=1,o.uRedden.value=o.uOut.value=o.uSwap.value=9999,o.uWipe.value=9,o.uSway.value=1,this.hero.visible=this.fuzz.visible=!0,this.band.visible=!1,o.uDrop.value=0,this.fade(this.sheet,1),this.fade(this.hero,1),this.sheet.geometry=this.sheets[s>F.twist-.006?1:0],a.setRenderTarget(this.rt),a.clear(!0,!0,!1);let n=16;s>.8&&this.grow(s,_(e-this.last,0,.25)),this.last=e,this.low=this.hang*(s>.5?d(.988,.996,s):1-d(0,.03,s)),s<F.cloth?this.threadStage(s,r):s<F.shed?n=this.clothStage(s,e,r):s<F.cards?this.shedStage(s,r):s<F.whole?this.cardStage(s,r):this.wholeStage(s,r);const l=o.uAperture.value>.035||u.uRays.value>0;u.uSoft.value=l?1:0,a.setRenderTarget(this.half),this.quad.material=this.mBlur;const h=this.mBlur.uniforms;if(h.tSrc.value=this.rt.texture,h.uPx.value.set(1/(this.w*this.dpr),1/(this.h*this.dpr)),h.uMax.value=n*this.h*this.dpr/900,l&&a.render(this.post,this.flat),u.uRays.value>0&&(a.setRenderTarget(this.rays),this.quad.material=this.mRays,this.mRays.uniforms.tSrc.value=this.half.texture,a.render(this.post,this.flat)),!i){a.setRenderTarget(null);return}a.setRenderTarget(null),this.quad.material=this.mOut,u.tSrc.value=this.rt.texture,u.tBlur.value=this.half.texture,u.tRays.value=this.rays.texture,a.render(this.post,this.flat)}weftY(t,e){const i=t/e,s=Math.floor(i),o=.5-.5*Math.cos(Math.PI*(i-s)),a=r=>((r%2+2)%2<.5?1:-1)*d(0,1,(this.u.uArrive.value-r*this.dir)/2.2);return m(a(s),a(s+1),o)*.68}reach=20;threads(t,e,i,s=!1){this.warps.geometry=(s?this.plain:this.fine)[0],this.wefts.geometry=(s?this.plain:this.fine)[1];const o=r=>r.material.uniforms,a=this.u;a.uAt.value=t,o(this.warps).uAt.value=e,o(this.warps).uHalf.value=this.reach,o(this.warps).uSag.value=t/a.uSpread.value,o(this.wefts).uSag.value=Math.max(0,e-(s?27:15)),o(this.wefts).uHalf.value=s?this.phone?26:42:i,s&&(o(this.warps).uHalf.value=this.phone?42:30),a.uBow.value=s?0:.62,o(this.hero).uHalf.value=Math.max(i,40),this.wefts.visible=a.uWoven.value>1,this.warps.visible=a.uArrive.value>-70}across(t){return t*Math.tan(this.cam.fov*Math.PI/360)*this.cam.aspect}hangBand(t,e,i,s,o){this.band.visible=o>.002,this.u.uBand.value.set(t,e/256,i,s),this.u.uDrop.value=this.band.visible?o:0,this.band.material.uniforms.uFringe.value=i+s*o}seat(t){const e=-this.dir*U*pt,i=this.low*(t?2.3:1.7);return{p:[e+this.px*.5,2.4+this.py*.3-i,t?10.5:9],a:[e,.35-i,0]}}threadStage(t,e){const i=this.u,s=this.dir,o=this.px,a=this.py;this.look(K,{fog:te(t,[[0,.012],[.1,.03],[.2,.034],[F.cloth,.02]])}),i.uSpread.value=U,i.uStiff.value=1,i.uWoven.value=1,i.uSwap.value=-99,i.uArrive.value=t<.036?-99:nt(t,[[.036,-32],[.047,-15],[.06,-8.5],[.084,-1],[.115,30]]);const r=d(.04,.112,t),u=d(.232,F.cloth,t),n=nt(t,hs),l=s*U*n,h=2.1*this.weftY(l,U)+.5,p=1-d(.12,.62,Math.abs(n+5)),{p:v,a:f}=this.seat(e),y=[l,h-p*.42-a*.14,2.25-p*1.5+o*s*-.14],x=[l+s*5.3,(h-.5)*.34+p*.25,-.1],M=e?Lt:10.5,z=e?U*.5:0,w=[z,M*Math.cos(.55),.4+M*Math.sin(.55)],g=[z,0,.4],P=L(L(v,y,r),w,u),A=L(L(f,x,r),g,u),O=e?.38*u:0,S=r*(1-u);this.place(P,A,[Math.sin(O),Math.cos(O),0],m(e?40:35,e?62:48,S)),this.reach=m(70,20,d(.21,.25,t)),this.threads(l+s*2*S,0,40),this.reach=20,i.uShade.value=1-d(.05,.11,t),i.uWordA.value=this.wordA,this.tied&&t<.06?this.hangFriend(e,it.mine[0]+2,56,1-d(.022,.05,t)):this.low>0&&this.hangMine(e,this.low),this.focus(m(Math.hypot(P[0]-A[0],P[1]-A[1],P[2]-A[2]),m(3.9,1.6,p),S),m(.42,.55,S)),this.fuzz.material.uniforms.uShow.value=1,this.show(this.near)}hangFriend(t,e,i,s){const o=this.across(t?10.5:9),a=t?o*1.25:Math.min(o*.72,4.2);this.hangBand(-this.dir*(U*pt+(t?0:o*.9-a/2)),a,e,i,s)}hangMine(t,e){const i=-this.dir*U*pt,s=this.across(t?10.5:9),o=t?s*1.62:Math.min(s*1.04,5.4);this.hangBand(i+(t?0:this.dir*(s*.92-o/2)),o,it.mine[0],it.mine[1]-it.mine[0],e)}clothStage(t,e,i){const s=this.u;this.dir;const o=F.cloth,a=F.desert;if(this.mOut.uniforms,t>.29&&t<.588){const R=Math.round(((t-.44)*30+e*.16)*26);R!==this.stepShown&&(this.stepShown=R,this.cloth.caravan(R/26),this.pat.needsUpdate=!0)}if(s.uArrive.value=999,s.uReach.value=999,t>=.5665)return this.dive(t,i);const r=d(.395,.455,t),u=se({...K,fog:1e-4},vt,r);this.look(u,{fog:t<.3?te(t,[[o,.02],[i?.285:.3,2e-4]]):m(2e-4,vt.fog,d(.435,.462,t))}),s.uSpread.value=q(t,[[o+.012,U],[.29,1]]),s.uStiff.value=q(t,[[o+.01,1],[.289,0]]),s.uWoven.value=t<.283?1+4*_((t-.2615)/(.283-.2615)):At(t,[[.283,5],[.297,14],[.345,i?430:178],[.395,i?580:210],[.43,640]]),s.uBend.value=d(.405,.455,t),s.uDune.value=d(.41,.46,t),s.uWind.value=q(t,[[.32,0],[.36,.45],[.44,.8],[.5,1.3],[.54,.5],[.5655,0]]);const n=q(t,[[o,i?40:35],[.42,i?40:35],[.455,i?56:45]]),l=this.fit(i?262:316,n,192),h=At(t,[[o+.006,i?Lt:10.5],[.278,i?Lt+1:13],[.297,i?38:32],[.345,l],[.41,l*.9]]),p=nt(t,[[o,.4],[.283,2.4],[.297,6],[.345,i?190:104],[.4,i?200:150]]),v=q(t,[[o,.55],[.31,.62],[.36,.1],[.41,.5]]),f=i?U*.5*(1-d(o,.29,t)):0,y=i?.38*(1-d(.275,.335,t)):0,x=[f+this.px*h*.03,h*Math.cos(v),p+h*Math.sin(v)],M=[f,0,p],z=d(a,.457,t),{p:w,a:g}=this.sand(t,i),P=L(x,w,z),A=L(M,g,z);this.place(P,A,[Math.sin(y),m(.02,1,z),-m(1,.02,z)*Math.cos(y)],n),this.threads(f,p,26*m(1,1.6,d(o,.285,t)),t>.2965),s.uReach.value=this.across(h)*1.25+1.5;const O=Math.hypot(P[0]-A[0],P[1]-A[1],P[2]-A[2]);this.focus(O,t<.3?m(.42,.25,d(o,.3,t)):q(t,[[.3,.25],[.345,.02],[.41,.03],[.46,.24],[.55,.2],[.575,.1]]));const S=nt(t,[[.2965,-8],[.307,p+50]]);return this.fuzz.material.uniforms.uShow.value=1-d(.284,.29,t),this.fuzz.visible=t<.29,this.hero.visible=S<1,t>=.307?this.show(this.far):(s.uSwap.value=t<.2965?-99:S,s.uLoose.value=t<.2965?0:14,this.show(this.near,...t>.2965?[this.far]:[])),16}sand(t,e){const i=this.dir,s=d(.44,.57,t),o=d(.553,.582,t),a=e?158:164*_(1.6/(this.w/this.h),.74,1),r=fe-N.row,u=[i*N.x,pe+r*Math.sin(N.m),de-r*Math.cos(N.m)],n=[0,Math.cos(N.m),Math.sin(N.m)],l=[i*m(e?-30:-20,7,s)+this.px*5,m(e?26:15,e?30:27,s)-this.py*2,304+m(a*(e?1:.78),a*(e?.86:.8),s)],h=[i*m(e?-16:-2,10,s),m(e?36:34,e?44:34,s),290];if(o<=0)return{p:l,a:h,L:0};const p=[l[0]-u[0],l[1]-u[1],l[2]-u[2]],v=Math.hypot(...p),f=ee(L(ee(p),n,o)),y=t<.6?At(t,[[.553,v],[.577,26],[.589,8],[.6,2.6]]):2.6-(t-.6)*900,x=[u[0]+f[0]*y,u[1]+f[1]*y,u[2]+f[2]*y];return{p:x,a:L(h,[x[0]-f[0]*40,x[1]-f[1]*40,x[2]-f[2]*40],d(.553,.57,t)),L:y}}dive(t,e){const i=this.u,s=this.mOut.uniforms,o=this.dir,a=d(.587,.602,t),{p:r,a:u,L:n}=this.sand(t,e),l=o*N.x;a>0&&(this.shedStage(t,e),s.uRays.value*=a,this.r.clearDepth()),i.uClear.value=0,i.uBend.value=i.uDune.value=i.uWind.value=0,i.uSpread.value=1,i.uStiff.value=0,i.uWoven.value=640,i.uArrive.value=999,this.look(vt);const h=i.uSun.value;h.fromArray(Ht([h.x,h.y,h.z]));const p=It.vig*a+vt.vig*(1-a);s.uVig.value=p,s.uExp.value=m(vt.exp,It.exp,a),this.place(ie(r),ie(u),Ht([0,1,0]),e?56:45),this.threads(l,N.row,26,n>20),this.hero.visible=this.fuzz.visible=!1,i.uGap.value.set(l,N.row),i.uPart.value=a*5;const v=nt(t,[[.567,N.row+40],[.578,N.row-34]]);i.uSwap.value=v,i.uLoose.value=26,this.focus(Math.max(.5,n),q(t,[[.575,.1],[.59,.22],[.603,.5]]));const f=[...t<.578?[this.far]:[],...t>.567?[this.near]:[]];if(a>0)for(const y of f)this.r.render(y,this.cam);else this.show(...f);return a>0&&this.focus(11,.3),q(t,[[.575,16],[.6,22]])}shedStage(t,e){const i=this.u,s=this.dir,o=Math.min(1,(t-F.shed)/(F.cards-F.shed)),a=d(.76,1,o),r=s*(o*330),u=this.mOut.uniforms;i.uX.value=r,i.uOpen.value=1-a,i.uClear.value=d(.66,.76,o);const n=m(-19,-17,d(0,.5,o)),l=[r,.3+Math.sin(o*9)*.7+this.py*.8,n+this.px*1.4],h=[r+s*40,Math.sin(o*7+1)*1.5,n-2+Math.sin(o*5)*5],p=[r,74,e?60:58],v=[r,78,-20],f=[r,m(l[1],p[1],d(.8,1,o)),m(l[2],p[2],d(.74,.93,o))],y=[m(h[0],v[0],d(.76,.95,o)),m(h[1],v[1],d(.78,.97,o)),m(h[2],v[2],d(.74,.9,o))],x=Math.sin(o*6.2)*.22*(1-a);this.place(f,y,[0,Math.cos(x),Math.sin(x)],m(e?74:58,40,a));const M=this.onScreen([r+s*400,0,n-2+Math.sin(o*5)*44]),z=se(It,et,a),w=a>.02?[m(_(M[0],-.5,1.5),.5,d(.76,.9,o)),m(_(M[1],-.5,1.5),.5,d(.76,.9,o))]:M;this.look(z,{at:[w[0],w[1],m(14,5,a),m(6,3,a)]});const g=s*(q(o,[[.04,-20],[.15,10.5],[.66,13],[.8,90]])+this.thrown*70);this.boat.position.set(r+g,Math.sin(o*40)*.05-2.6+Math.sin(this.thrown*Math.PI)*1.2,n+.4),this.boat.scale.set(s,1,1),this.boat.rotation.set(Math.sin(o*23)*.05,s*(.34+Math.sin(o*13)*.03),s*.1),this.beams.position.set(r+s*400,0,-27.2),this.beams.visible=a<.5,this.boat.visible=o>.04&&o<.8,this.focus(m(11,80,a),m(.3,.25,a)),u.uRays.value=m(1.5,1.6,a),this.shaft(w[0],w[1],.35),this.drum(r,-5.2),i.uHangs.value=m(.08,1,d(.15,.7,a)),this.show(this.shed,...a>0?[this.cards]:[])}shaft(t,e,i){const s=this.mRays.uniforms;s.uSrc.value.set(t,e),s.uCut.value=i}drum(t,e){for(let r=0;r<13;r++){const u=Math.round(-e)+r-6,n=u+e,l=n*.275;this.cardAt.setXYZW(r,t,78+42*Math.sin(l),-20-42*(1-Math.cos(l)),l*-1),this.cardRow.setX(r,((u+St)%Z+Z)%Z)}this.cardAt.needsUpdate=this.cardRow.needsUpdate=!0;const s=r=>((r+St)%Z+Z)%Z,o=Math.floor(-e+1e-4),a=this.u;a.uRowA.value=s(o+1),a.uRowB.value=s(o),a.uTurned.value=1-_(-e-o)}cardStage(t,e){const i=this.dir,s=_((t-F.cards)/(F.whole-F.cards)),o=i*330,a=this.mOut.uniforms;this.u.uX.value=o,this.u.uOpen.value=0,this.u.uClear.value=1;const r=s*9,u=Math.floor(r),n=Math.min(0,-5.2+(u+d(.25,.8,r-u))*5.2/5);this.drum(o,s<.02?m(-5.2,n,s/.02):n);const l=d(.05,.62,s),h=Math.sin(_(s/.62)*Math.PI),p=this.cardD(e);this.beams.visible=!1;const v=[o-i*h*(e?7:17)+this.px*3*(1-d(.7,.85,s)),m(74,78,l)-h*9,-20+m(e?80:78,p,l)-h*(e?6:14)],f=[o+i*h*3,78-d(.05,.4,s)*(1-d(.72,.86,s))*(e?12:7),-20];this.place(v,f,[0,1,0],40);const y=this.onScreen([o+i*q(s,[[0,0],[.35,14],[.58,-10],[.76,22],[.88,0]]),80,-160]),x=d(.8,.885,s),M=(e?.62:.8)*(1-x)+1e-4,z=d(.82,.9,s),w=d(.86,.95,s);this.u.uShut.value=x,this.look(et,{at:[y[0],y[1],m(5,e?5:3.4,l),m(3,e?4:2.6,l)],glow:[3.4*M,2.1*M,1.05*M],bg0:L(et.bg0,K.bg0,w),bg1:L(et.bg1,K.bg1,w),key:L(et.key,K.key,z*.8),fill:L(et.fill,K.fill,z*.8)}),this.focus(Math.hypot(v[0]-f[0],v[1]-f[1],v[2]-f[2]),.25),a.uRays.value=q(s,[[.2,1.6],[.5,.6],[.78,.7],[.87,0]]),this.shaft(y[0],y[1],.6),this.boat.visible=!1,this.show(...s<.5?[this.shed]:[],this.cards);const g=_((s-.885)/.115);if(g>0){const P=p*3*Math.tan(20*Math.PI/180),A=1+(P+14)*Math.pow(g,1.5);this.r.clearDepth(),this.wholeStage(F.whole,e,A,0);const O=d(0,1,g);a.uVig.value=m(et.vig,.55,O),a.uExp.value=m(et.exp,K.exp,O)}}cardD(t){return t?128:82}wholeStage(t,e,i=9999,s=9){if(t>=.988)return this.endStage(t,e,1);const o=this.u,a=this.dir,r=e?40:35;o.uArrive.value=999,o.uSpread.value=1,o.uStiff.value=0,o.uWoven.value=640,o.uOut.value=i,o.uWipe.value=s,o.uSwap.value=9999;const u=d(F.twist-.004,.975,t),n=d(.957,.982,t),l=K.sun,h=[-l[1],l[2],-l[0]];this.look(K,{fog:2e-5,vig:.55,sun:L([-.6,.6,.5],h,u)}),o.uWind.value=q(t,[[F.whole,0],[.86,.6],[.9,.9],[.925,1.9],[.942,1.9],[.96,0]]),o.uRoll.value=u,o.uSq.value=.3;const p=Wt/oe,v=Math.PI*2/3,f=330,y=Math.PI/2+Wt*a*U*pt;let x=f-a*y/p;x+=Math.round((320-x)/(v/p))*(v/p),o.uTw.value=q(t,[[.942,0],[.98,p]]),o.uPivot.value=x,o.uPly.value=d(.952,.974,t);const M=a>0?690:50;o.uRedden.value=t<.955?9999:m(M,M-740,_((t-.955)/.024)),o.uYarn.value=d(.968,.982,t);const z=oe,w=(it.mine[0]+it.mine[1])/2,g=this.fit(e?262:300,r,188),P=e?Math.max(this.fit(300,r),700/(2*Math.tan(r*Math.PI/360))):this.fit(735,r),A=At(t,[[F.whole,this.cardD(e)*3*Math.tan(20*Math.PI/180)/Math.tan(r*Math.PI/360)],[.858,g],[.893,g*1.04],[.925,e?P*.86:g*1.74],[.938,e?P*.9:g*1.86],[.982,(e?10.5:9)*z]]),O=q(t,[[F.whole,it.holes[0]+18],[.858,w+(e?40:14)],[.893,w+(e?34:12)],[.925,e?330:372],[.95,f]]),S=d(.938,.966,t),R=S*Math.PI/2*a,T=q(t,[[F.whole,0],[.86,.4],[.89,.4],[.925,e?.62:1.02],[.94,e?.55:.95],[.965,.3],[.982,.26]]),G=[-Math.sin(R),0,-Math.cos(R)],C=[Math.sin(R)*Math.sin(T)*A+this.px*A*.03,Math.cos(T)*A,O+Math.cos(R)*Math.sin(T)*A+this.py*A*.02],H=e?10.5:9,W=[-a*2.4*z,H*z,f],X=[-a*.35*z,0,f];this.place(L(C,W,n),L([0,0,O],X,n),G,r),this.focus(A,q(t,[[.9,.02],[.925,.1],[.95,.02]])),this.boat.visible=!1,this.show(this.far);const $=d(.983,.988,t);$>0&&(this.r.clearDepth(),this.endStage(t,e,$))}endStage(t,e,i){const s=this.u,o=-this.dir*U*pt,a=d(.988,.996,t),{p:r,a:u}=this.seat(e);s.uSpread.value=U,s.uStiff.value=1,s.uWoven.value=1,s.uArrive.value=-99,s.uSwap.value=-99,s.uSway.value=a,this.look(K,{fog:.012}),this.place(r,u,[0,1,0],e?40:35),this.threads(o,0,40),this.focus(9,.42),s.uShade.value=a,this.fade(this.hero,i),this.fuzz.visible=a>0,this.fuzz.material.uniforms.uShow.value=a,this.low>0&&this.hangMine(e,this.low),i<1?this.r.render(this.near,this.cam):this.show(this.near)}fade(t,e){const i=t.material;i.transparent=e<1,i.blendAlpha=e}show(...t){this.r.render(this.back,this.cam);for(const e of t)this.r.render(e,this.cam)}info(){const t=this.r.info;return{calls:t.render.calls,triangles:t.render.triangles,textures:t.memory.textures,geometries:t.memory.geometries,dpr:this.dpr,size:[this.rt.width,this.rt.height]}}async warm(){for(const t of[this.back,this.near,this.far,this.shed,this.cards])await this.r.compileAsync(t,this.cam);for(const t of[.002,.19,.245,.3,.4,.5,.53,.56,.64,.7,.782,.82,.95,.999])this.draw(t,0,!1),await new Promise(e=>setTimeout(e))}dispose(){for(const t of[...this.fine,...this.plain,...this.sheets])t.dispose();for(const t of[this.back,this.near,this.far,this.shed,this.cards,this.post])t.traverse(e=>{const i=e;i.geometry?.dispose(),i.material?.dispose()});this.rt?.dispose(),this.half?.dispose(),this.rays?.dispose(),this.pat.dispose(),this.u.uHoles.value.dispose(),this.mBlur.dispose(),this.mRays.dispose(),this.mOut.dispose(),this.r.dispose()}}const j=(c,t)=>Array.from({length:t-c+1},(e,i)=>c+i);function ot(c,t,e){const i=new xt,s=[],o=[];for(let a=0;a<=t;a++)for(let r=0;r<=c;r++)s.push(r/c*Math.PI*2,a/t*2-1,0);for(let a=0;a<t;a++)for(let r=0;r<c;r++){const u=a*(c+1)+r,n=u+c+1;o.push(u,u+1,n,n,u+1,n+1)}return i.setAttribute("position",new J(s,3)),i.setIndex(o),i.setAttribute("aId",new rt(new Float32Array(e),1)),i.instanceCount=e.length,i}function ae(c,t,e){const i=[0,.12,.3,.5,.575,.59,.6,.61,.625,.7,1],s=t?[...j(0,Math.round(t*.25)).map(r=>r/Math.round(t*.25)*.52),...j(1,Math.round(t*.25)).map(r=>.52+r/Math.round(t*.25)*.14),...j(1,Math.round(t*.5)).map(r=>.66+r/Math.round(t*.5)*.34)]:i,o=ot(c,s.length-1,e),a=o.attributes.position;for(let r=0;r<s.length;r++)for(let u=0;u<=c;u++)a.setY(r*(c+1)+u,s[r]);return o}function vs(c){const t=new xt,e=[],i=[],s=10,o=new Float32Array(c*4);for(let u=0;u<=s;u++)e.push(-.5,u/s,0,.5,u/s,0);for(let u=0;u<s;u++){const n=u*2;i.push(n,n+1,n+2,n+2,n+1,n+3)}let a=7;const r=()=>(a=a*16807%2147483647)/2147483647;for(let u=0;u<c*4;u++)o[u]=r();return t.setAttribute("position",new J(e,3)),t.setIndex(i),t.setAttribute("aSeed",new rt(o,4)),t.instanceCount=c,t}function ne(c,t){const e=[...c.attributes.position.array],i=[...c.attributes.normal.array],s=[...c.index.array];for(const a of t)for(let r=0;r<4;r++){const u=r*Math.PI/2,n=u+Math.PI/2,l=e.length/3,h=Math.sign(a)*.62;for(const[p,v]of[[u,h],[n,h],[u,a],[n,a]])e.push(Math.cos(p)*.05,v,Math.sin(p)*.05),i.push(Math.cos(p),0,Math.sin(p));s.push(...a>0?[l,l+2,l+1,l+1,l+2,l+3]:[l,l+1,l+2,l+1,l+3,l+2])}const o=new ut;return o.setAttribute("position",new J(e,3)),o.setAttribute("normal",new J(i,3)),o.setIndex(s),o}function fs(){const c=new ut,t=[],e=[],i=32,s=72;for(let o=0;o<=s;o++){const a=-7+14*o/s,r=Math.abs(a)/7,u=Math.pow(Math.max(0,1-Math.pow(r,2.6)),.72)*(1-.18*r);for(let n=0;n<=i;n++){const l=n/i*Math.PI*2,h=Math.cos(l),p=Math.sin(l),v=Math.pow(Math.pow(Math.abs(h),3.4)+Math.pow(Math.abs(p),3.4),-1/3.4);t.push(a,p*v*u*.8,h*v*u*1.05)}}for(let o=0;o<s;o++)for(let a=0;a<i;a++){const r=o*(i+1)+a,u=r+i+1;e.push(r,r+1,u,u,r+1,u+1)}return c.setAttribute("position",new J(t,3)),c.setIndex(e),c.computeVertexNormals(),c}export{xs as Loom};
