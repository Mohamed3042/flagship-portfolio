/*! © 2026 Mohamed Mahmoud. All rights reserved. *//**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $e="srgb",un="srgb-linear",mr="linear",de="srgb";const to="300 es";class $n{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}}const Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rr=Math.PI/180,gr=180/Math.PI;function Li(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ve[s&255]+Ve[s>>8&255]+Ve[s>>16&255]+Ve[s>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]).toLowerCase()}function Zt(s,t,e){return Math.max(t,Math.min(e,s))}function lh(s,t){return(s%t+t)%t}function Cr(s,t,e){return(1-e)*s+e*t}function vi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function me(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class it{constructor(t=0,e=0){it.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zi{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3];const f=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-o;const p=l*f+c*d+h*g+u*x,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const w=Math.sqrt(v),M=Math.atan2(w,p*_);m=Math.sin(m*M)/w,o=Math.sin(o*M)/w}const y=o*_;if(l=l*m+f*y,c=c*m+d*y,h=h*m+g*y,u=u*m+x*y,m===1-o){const w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){const o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),f=l(i/2),d=l(n/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-n)*d}else if(i>o&&i>u){const d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-i-o);this._w=(a-n)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+n*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*n+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=n*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,i=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Pr.copy(this).projectOnVector(t),this.sub(Pr)}reflect(t){return this.sub(Pr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Pr=new R,eo=new Zi;class Yt{constructor(t,e,i,n,r,a,o,l,c){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=n[0],m=n[3],p=n[6],_=n[1],v=n[4],y=n[7],w=n[2],M=n[5],E=n[8];return r[0]=a*x+o*_+l*w,r[3]=a*m+o*v+l*M,r[6]=a*p+o*y+l*E,r[1]=c*x+h*_+u*w,r[4]=c*m+h*v+u*M,r[7]=c*p+h*y+u*E,r[2]=f*x+d*_+g*w,r[5]=f*m+d*v+g*M,r[8]=f*p+d*y+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+i*f+n*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=f*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Lr.makeScale(t,e)),this}rotate(t){return this.premultiply(Lr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Lr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Lr=new Yt;function bl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ss(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function hh(){const s=Ss("canvas");return s.style.display="block",s}const io={};function bs(s){s in io||(io[s]=!0,console.warn(s))}function ch(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const no=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),so=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uh(){const s={enabled:!0,workingColorSpace:un,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===de&&(n.r=Di(n.r),n.g=Di(n.g),n.b=Di(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===de&&(n.r=Vn(n.r),n.g=Vn(n.g),n.b=Vn(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===""?mr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return bs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return bs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[un]:{primaries:t,whitePoint:i,transfer:mr,toXYZ:no,fromXYZ:so,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:i,transfer:de,toXYZ:no,fromXYZ:so,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),s}const le=uh();function Di(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Vn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let mn;class fh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{mn===void 0&&(mn=Ss("canvas")),mn.width=t.width,mn.height=t.height;const n=mn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=mn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ss("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Di(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Di(e[i]/255)*255):e[i]=Di(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let dh=0;class Ia{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dh++}),this.uuid=Li(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Dr(n[a].image)):r.push(Dr(n[a]))}else r=Dr(n);i.url=r}return e||(t.images[this.uuid]=i),i}}function Dr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?fh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ph=0;const Ir=new R;class ze extends $n{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,i=1001,n=1001,r=1006,a=1008,o=1023,l=1009,c=ze.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ph++}),this.uuid=Li(),this.name="",this.source=new Ia(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ir).x}get height(){return this.source.getSize(Ir).y}get depth(){return this.source.getSize(Ir).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=300;ze.DEFAULT_ANISOTROPY=1;class ae{constructor(t=0,e=0,i=0,n=1){ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,y=(d+1)/2,w=(p+1)/2,M=(h+f)/4,E=(u+x)/4,C=(g+m)/4;return v>y&&v>w?v<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(v),n=M/i,r=E/i):y>w?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=M/n,r=C/n):w<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(w),i=E/r,n=C/r),this.set(i,n,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mh extends $n{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);const n={width:t,height:e,depth:i.depth},r=new ze(n);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new Ia(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ii extends mh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class wl extends ze{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class gh extends ze{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class We{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ui):ui.fromBufferAttribute(r,a),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Us.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Us.copy(i.boundingBox)),Us.applyMatrix4(t.matrixWorld),this.union(Us)}const n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ts),Fs.subVectors(this.max,ts),gn.subVectors(t.a,ts),_n.subVectors(t.b,ts),vn.subVectors(t.c,ts),Ni.subVectors(_n,gn),Oi.subVectors(vn,_n),tn.subVectors(gn,vn);let e=[0,-Ni.z,Ni.y,0,-Oi.z,Oi.y,0,-tn.z,tn.y,Ni.z,0,-Ni.x,Oi.z,0,-Oi.x,tn.z,0,-tn.x,-Ni.y,Ni.x,0,-Oi.y,Oi.x,0,-tn.y,tn.x,0];return!Ur(e,gn,_n,vn,Fs)||(e=[1,0,0,0,1,0,0,0,1],!Ur(e,gn,_n,vn,Fs))?!1:(Ns.crossVectors(Ni,Oi),e=[Ns.x,Ns.y,Ns.z],Ur(e,gn,_n,vn,Fs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Si=[new R,new R,new R,new R,new R,new R,new R,new R],ui=new R,Us=new We,gn=new R,_n=new R,vn=new R,Ni=new R,Oi=new R,tn=new R,ts=new R,Fs=new R,Ns=new R,en=new R;function Ur(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){en.fromArray(s,r);const o=n.x*Math.abs(en.x)+n.y*Math.abs(en.y)+n.z*Math.abs(en.z),l=t.dot(en),c=e.dot(en),h=i.dot(en);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const _h=new We,es=new R,Fr=new R;class Cs{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):_h.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;es.subVectors(t,this.center);const e=es.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(es,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(es.copy(t.center).add(Fr)),this.expandByPoint(es.copy(t.center).sub(Fr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const bi=new R,Nr=new R,Os=new R,Bi=new R,Or=new R,Bs=new R,Br=new R;class Tl{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Nr.copy(t).add(e).multiplyScalar(.5),Os.copy(e).sub(t).normalize(),Bi.copy(this.origin).sub(Nr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Os),o=Bi.dot(this.direction),l=-Bi.dot(Os),c=Bi.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Nr).addScaledVector(Os,f),d}intersectSphere(t,e){bi.subVectors(t.center,this.origin);const i=bi.dot(this.direction),n=bi.dot(bi)-i*i,r=t.radius*t.radius;if(n>r)return null;const a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,n=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,n=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,i,n,r){Or.subVectors(e,t),Bs.subVectors(i,t),Br.crossVectors(Or,Bs);let a=this.direction.dot(Br),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Bi.subVectors(this.origin,t);const l=o*this.direction.dot(Bs.crossVectors(Bi,Bs));if(l<0)return null;const c=o*this.direction.dot(Or.cross(Bi));if(c<0||l+c>a)return null;const h=-o*Bi.dot(Br);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Kt{constructor(t,e,i,n,r,a,o,l,c,h,u,f,d,g,x,m){Kt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,f,d,g,x,m)}set(t,e,i,n,r,a,o,l,c,h,u,f,d,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kt().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/xn.setFromMatrixColumn(t,0).length(),r=1/xn.setFromMatrixColumn(t,1).length(),a=1/xn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){const f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vh,t,xh)}lookAt(t,e,i){const n=this.elements;return ti.subVectors(t,e),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),zi.crossVectors(i,ti),zi.lengthSq()===0&&(Math.abs(i.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),zi.crossVectors(i,ti)),zi.normalize(),zs.crossVectors(ti,zi),n[0]=zi.x,n[4]=zs.x,n[8]=ti.x,n[1]=zi.y,n[5]=zs.y,n[9]=ti.y,n[2]=zi.z,n[6]=zs.z,n[10]=ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],_=i[3],v=i[7],y=i[11],w=i[15],M=n[0],E=n[4],C=n[8],b=n[12],S=n[1],L=n[5],I=n[9],B=n[13],U=n[2],k=n[6],q=n[10],Y=n[14],G=n[3],ft=n[7],yt=n[11],wt=n[15];return r[0]=a*M+o*S+l*U+c*G,r[4]=a*E+o*L+l*k+c*ft,r[8]=a*C+o*I+l*q+c*yt,r[12]=a*b+o*B+l*Y+c*wt,r[1]=h*M+u*S+f*U+d*G,r[5]=h*E+u*L+f*k+d*ft,r[9]=h*C+u*I+f*q+d*yt,r[13]=h*b+u*B+f*Y+d*wt,r[2]=g*M+x*S+m*U+p*G,r[6]=g*E+x*L+m*k+p*ft,r[10]=g*C+x*I+m*q+p*yt,r[14]=g*b+x*B+m*Y+p*wt,r[3]=_*M+v*S+y*U+w*G,r[7]=_*E+v*L+y*k+w*ft,r[11]=_*C+v*I+y*q+w*yt,r[15]=_*b+v*B+y*Y+w*wt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-n*c*u-r*o*f+i*c*f+n*o*d-i*l*d)+x*(+e*l*d-e*c*f+r*a*f-n*a*d+n*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+i*a*d+r*o*h-i*c*h)+p*(-n*o*h-e*l*u+e*o*f+n*a*u-i*a*f+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],_=u*m*c-x*f*c+x*l*d-o*m*d-u*l*p+o*f*p,v=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,y=h*x*c-g*u*c+g*o*d-a*x*d-h*o*p+a*u*p,w=g*u*l-h*x*l-g*o*f+a*x*f+h*o*m-a*u*m,M=e*_+i*v+n*y+r*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/M;return t[0]=_*E,t[1]=(x*f*r-u*m*r-x*n*d+i*m*d+u*n*p-i*f*p)*E,t[2]=(o*m*r-x*l*r+x*n*c-i*m*c-o*n*p+i*l*p)*E,t[3]=(u*l*r-o*f*r-u*n*c+i*f*c+o*n*d-i*l*d)*E,t[4]=v*E,t[5]=(h*m*r-g*f*r+g*n*d-e*m*d-h*n*p+e*f*p)*E,t[6]=(g*l*r-a*m*r-g*n*c+e*m*c+a*n*p-e*l*p)*E,t[7]=(a*f*r-h*l*r+h*n*c-e*f*c-a*n*d+e*l*d)*E,t[8]=y*E,t[9]=(g*u*r-h*x*r-g*i*d+e*x*d+h*i*p-e*u*p)*E,t[10]=(a*x*r-g*o*r+g*i*c-e*x*c-a*i*p+e*o*p)*E,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*d-e*o*d)*E,t[12]=w*E,t[13]=(h*x*n-g*u*n+g*i*f-e*x*f-h*i*m+e*u*m)*E,t[14]=(g*o*n-a*x*n-g*i*l+e*x*l+a*i*m-e*o*m)*E,t[15]=(a*u*n-h*o*n+h*i*l-e*u*l-a*i*f+e*o*f)*E,this}scale(t){const e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,x=a*h,m=a*u,p=o*u,_=l*c,v=l*h,y=l*u,w=i.x,M=i.y,E=i.z;return n[0]=(1-(x+p))*w,n[1]=(d+y)*w,n[2]=(g-v)*w,n[3]=0,n[4]=(d-y)*M,n[5]=(1-(f+p))*M,n[6]=(m+_)*M,n[7]=0,n[8]=(g+v)*E,n[9]=(m-_)*E,n[10]=(1-(f+x))*E,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let r=xn.set(n[0],n[1],n[2]).length();const a=xn.set(n[4],n[5],n[6]).length(),o=xn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],fi.copy(this);const c=1/r,h=1/a,u=1/o;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=u,fi.elements[9]*=u,fi.elements[10]*=u,e.setFromRotationMatrix(fi),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,n,r,a,o=2e3,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n);let g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===2e3)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===2001)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=2e3,l=!1){const c=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n);let g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===2e3)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===2001)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const xn=new R,fi=new Kt,vh=new R(0,0,0),xh=new R(1,1,1),zi=new R,zs=new R,ti=new R,ro=new Kt,ao=new Zi;class xi{constructor(t=0,e=0,i=0,n=xi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ro.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ro,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ao.setFromEuler(this),this.setFromQuaternion(ao,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xi.DEFAULT_ORDER="XYZ";class Ua{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let yh=0;const oo=new R,yn=new Zi,wi=new Kt,ks=new R,is=new R,Mh=new R,Sh=new Zi,lo=new R(1,0,0),ho=new R(0,1,0),co=new R(0,0,1),uo={type:"added"},bh={type:"removed"},Mn={type:"childadded",child:null},zr={type:"childremoved",child:null};class ye extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ye.DEFAULT_UP.clone();const t=new R,e=new xi,i=new Zi,n=new R(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Yt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yn.setFromAxisAngle(t,e),this.quaternion.multiply(yn),this}rotateOnWorldAxis(t,e){return yn.setFromAxisAngle(t,e),this.quaternion.premultiply(yn),this}rotateX(t){return this.rotateOnAxis(lo,t)}rotateY(t){return this.rotateOnAxis(ho,t)}rotateZ(t){return this.rotateOnAxis(co,t)}translateOnAxis(t,e){return oo.copy(t).applyQuaternion(this.quaternion),this.position.add(oo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lo,t)}translateY(t){return this.translateOnAxis(ho,t)}translateZ(t){return this.translateOnAxis(co,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ks.copy(t):ks.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(is,ks,this.up):wi.lookAt(ks,is,this.up),this.quaternion.setFromRotationMatrix(wi),n&&(wi.extractRotation(n.matrixWorld),yn.setFromRotationMatrix(wi),this.quaternion.premultiply(yn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uo),Mn.child=t,this.dispatchEvent(Mn),Mn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bh),zr.child=t,this.dispatchEvent(zr),zr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uo),Mn.child=t,this.dispatchEvent(Mn),Mn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,t,Mh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,Sh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}ye.DEFAULT_UP=new R(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const di=new R,Ti=new R,kr=new R,Ei=new R,Sn=new R,bn=new R,fo=new R,Gr=new R,Vr=new R,Hr=new R,Wr=new ae,qr=new ae,Xr=new ae;class oi{constructor(t=new R,e=new R,i=new R){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),di.subVectors(t,e),n.cross(di);const r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){di.subVectors(n,e),Ti.subVectors(i,e),kr.subVectors(t,e);const a=di.dot(di),o=di.dot(Ti),l=di.dot(kr),c=Ti.dot(Ti),h=Ti.dot(kr),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Wr.setScalar(0),qr.setScalar(0),Xr.setScalar(0),Wr.fromBufferAttribute(t,e),qr.fromBufferAttribute(t,i),Xr.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Wr,r.x),a.addScaledVector(qr,r.y),a.addScaledVector(Xr,r.z),a}static isFrontFacing(t,e,i,n){return di.subVectors(i,e),Ti.subVectors(t,e),di.cross(Ti).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),di.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return oi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return oi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return oi.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return oi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return oi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,r=this.c;let a,o;Sn.subVectors(n,i),bn.subVectors(r,i),Gr.subVectors(t,i);const l=Sn.dot(Gr),c=bn.dot(Gr);if(l<=0&&c<=0)return e.copy(i);Vr.subVectors(t,n);const h=Sn.dot(Vr),u=bn.dot(Vr);if(h>=0&&u<=h)return e.copy(n);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Sn,a);Hr.subVectors(t,r);const d=Sn.dot(Hr),g=bn.dot(Hr);if(g>=0&&d<=g)return e.copy(r);const x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(bn,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return fo.subVectors(r,n),o=(u-h)/(u-h+(d-g)),e.copy(n).addScaledVector(fo,o);const p=1/(m+x+f);return a=x*p,o=f*p,e.copy(i).addScaledVector(Sn,a).addScaledVector(bn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const El={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},Gs={h:0,s:0,l:0};function Yr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Ot{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=le.workingColorSpace){return this.r=t,this.g=e,this.b=i,le.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=le.workingColorSpace){if(t=lh(t,1),e=Zt(e,0,1),i=Zt(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Yr(a,r,t+1/3),this.g=Yr(a,r,t),this.b=Yr(a,r,t-1/3)}return le.colorSpaceToWorking(this,n),this}setStyle(t,e=$e){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){const i=El[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=Vn(t.r),this.g=Vn(t.g),this.b=Vn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return le.workingToColorSpace(He.copy(this),t),Math.round(Zt(He.r*255,0,255))*65536+Math.round(Zt(He.g*255,0,255))*256+Math.round(Zt(He.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(He.copy(this),e);const i=He.r,n=He.g,r=He.b,a=Math.max(i,n,r),o=Math.min(i,n,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=$e){le.workingToColorSpace(He.copy(this),t);const e=He.r,i=He.g,n=He.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(ki),this.setHSL(ki.h+t,ki.s+e,ki.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ki),t.getHSL(Gs);const i=Cr(ki.h,Gs.h,e),n=Cr(ki.s,Gs.s,e),r=Cr(ki.l,Gs.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const He=new Ot;Ot.NAMES=El;let wh=0;class jn extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(i.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ps extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Le=new R,Vs=new it;let Th=0;class ke{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Th++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Vs.fromBufferAttribute(this,e),Vs.applyMatrix3(t),this.setXY(e,Vs.x,Vs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=vi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vi(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vi(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vi(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array),n=me(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array),n=me(n,this.array),r=me(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==35044&&(t.usage=this.usage),t}}class Al extends ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Rl extends ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class $t extends ke{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Eh=0;const ri=new Kt,$r=new ye,wn=new R,ei=new We,ns=new We,Oe=new R;class Pe extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bl(t)?Rl:Al)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,i){return ri.makeTranslation(t,e,i),this.applyMatrix4(ri),this}scale(t,e,i){return ri.makeScale(t,e,i),this.applyMatrix4(ri),this}lookAt(t){return $r.lookAt(t),$r.updateMatrix(),this.applyMatrix4($r.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wn).negate(),this.translate(wn.x,wn.y,wn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,r=t.length;n<r;n++){const a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new We);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const r=e[i];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const i=this.boundingSphere.center;if(ei.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ns.setFromBufferAttribute(o),this.morphTargetsRelative?(Oe.addVectors(ei.min,ns.min),ei.expandByPoint(Oe),Oe.addVectors(ei.max,ns.max),ei.expandByPoint(Oe)):(ei.expandByPoint(ns.min),ei.expandByPoint(ns.max))}ei.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Oe.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Oe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Oe.fromBufferAttribute(o,c),l&&(wn.fromBufferAttribute(t,c),Oe.add(wn)),n=Math.max(n,i.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new R,l[C]=new R;const c=new R,h=new R,u=new R,f=new it,d=new it,g=new it,x=new R,m=new R;function p(C,b,S){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,S),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(L),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(L),o[C].add(x),o[b].add(x),o[S].add(x),l[C].add(m),l[b].add(m),l[S].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,b=_.length;C<b;++C){const S=_[C],L=S.start,I=S.count;for(let B=L,U=L+I;B<U;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const v=new R,y=new R,w=new R,M=new R;function E(C){w.fromBufferAttribute(n,C),M.copy(w);const b=o[C];v.copy(b),v.sub(w.multiplyScalar(w.dot(b))).normalize(),y.crossVectors(M,b);const L=y.dot(l[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,L)}for(let C=0,b=_.length;C<b;++C){const S=_[C],L=S.start,I=S.count;for(let B=L,U=L+I;B<U;B+=3)E(t.getX(B+0)),E(t.getX(B+1)),E(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const n=new R,r=new R,a=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new ke(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Pe,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const po=new Kt,nn=new Tl,Hs=new Cs,mo=new R,Ws=new R,qs=new R,Xs=new R,jr=new R,Ys=new R,go=new R,$s=new R;class Re extends ye{constructor(t=new Pe,e=new Ps){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(r&&o){Ys.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(jr.fromBufferAttribute(u,t),a?Ys.addScaledVector(jr,h):Ys.addScaledVector(jr.sub(e),h))}e.add(Ys)}return e}raycast(t,e){const i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Hs.copy(i.boundingSphere),Hs.applyMatrix4(r),nn.copy(t.ray).recast(t.near),!(Hs.containsPoint(nn.origin)===!1&&(nn.intersectSphere(Hs,mo)===null||nn.origin.distanceToSquared(mo)>(t.far-t.near)**2))&&(po.copy(r).invert(),nn.copy(t.ray).applyMatrix4(po),!(i.boundingBox!==null&&nn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,nn)))}_computeIntersections(t,e,i){let n;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,w=v;y<w;y+=3){const M=o.getX(y),E=o.getX(y+1),C=o.getX(y+2);n=js(this,p,t,i,c,h,u,M,E,C),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const _=o.getX(m),v=o.getX(m+1),y=o.getX(m+2);n=js(this,a,t,i,c,h,u,_,v,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,w=v;y<w;y+=3){const M=y,E=y+1,C=y+2;n=js(this,p,t,i,c,h,u,M,E,C),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const _=m,v=m+1,y=m+2;n=js(this,a,t,i,c,h,u,_,v,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function Ah(s,t,e,i,n,r,a,o){let l;if(t.side===1?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===0,o),l===null)return null;$s.copy(o),$s.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo($s);return c<e.near||c>e.far?null:{distance:c,point:$s.clone(),object:s}}function js(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,Ws),s.getVertexPosition(l,qs),s.getVertexPosition(c,Xs);const h=Ah(s,t,e,i,Ws,qs,Xs,go);if(h){const u=new R;oi.getBarycoord(go,Ws,qs,Xs,u),n&&(h.uv=oi.getInterpolatedAttribute(n,o,l,c,u,new it)),r&&(h.uv1=oi.getInterpolatedAttribute(r,o,l,c,u,new it)),a&&(h.normal=oi.getInterpolatedAttribute(a,o,l,c,u,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new R,materialIndex:0};oi.getNormal(Ws,qs,Xs,f.normal),h.face=f,h.barycoord=u}return h}class Be extends Pe{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};const o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function g(x,m,p,_,v,y,w,M,E,C,b){const S=y/E,L=w/C,I=y/2,B=w/2,U=M/2,k=E+1,q=C+1;let Y=0,G=0;const ft=new R;for(let yt=0;yt<q;yt++){const wt=yt*L-B;for(let Vt=0;Vt<k;Vt++){const te=Vt*S-I;ft[x]=te*_,ft[m]=wt*v,ft[p]=U,c.push(ft.x,ft.y,ft.z),ft[x]=0,ft[m]=0,ft[p]=M>0?1:-1,h.push(ft.x,ft.y,ft.z),u.push(Vt/E),u.push(1-yt/C),Y+=1}}for(let yt=0;yt<C;yt++)for(let wt=0;wt<E;wt++){const Vt=f+wt+k*yt,te=f+wt+k*(yt+1),he=f+(wt+1)+k*(yt+1),Jt=f+(wt+1)+k*yt;l.push(Vt,te,Jt),l.push(te,he,Jt),G+=6}o.addGroup(d,G,b),d+=G,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function qn(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Ye(s){const t={};for(let e=0;e<s.length;e++){const i=qn(s[e]);for(const n in i)t[n]=i[n]}return t}function Rh(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Cl(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const Ch={clone:qn,merge:Ye};var Ph=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ci extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ph,this.fragmentShader=Lh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qn(t.uniforms),this.uniformsGroups=Rh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Fa extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gi=new R,_o=new it,vo=new it;class Ue extends Fa{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Rr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(Rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,_o,vo),e.subVectors(vo,_o)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Rr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Tn=-90,En=1;class Dh extends ye{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Ue(Tn,En,t,e);n.layers=this.layers,this.add(n);const r=new Ue(Tn,En,t,e);r.layers=this.layers,this.add(r);const a=new Ue(Tn,En,t,e);a.layers=this.layers,this.add(a);const o=new Ue(Tn,En,t,e);o.layers=this.layers,this.add(o);const l=new Ue(Tn,En,t,e);l.layers=this.layers,this.add(l);const c=new Ue(Tn,En,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===2001)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Pl extends ze{constructor(t=[],e=301,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ih extends Ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Pl(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new Be(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:qn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=e;const a=new Re(n,r),o=e.minFilter;return e.minFilter===1008&&(e.minFilter=1006),new Dh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}}class ce extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Uh={type:"move"};class Zr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Uh)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ce;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Zs extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Fh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xe=new R;class _r{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=vi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=vi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=vi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=vi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=vi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array),n=me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array),n=me(n,this.array),r=me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new _r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ll extends jn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let An;const ss=new R,Rn=new R,Cn=new R,Pn=new it,rs=new it,Dl=new Kt,Js=new R,as=new R,Ks=new R,xo=new it,Jr=new it,yo=new it;class Nh extends ye{constructor(t=new Ll){if(super(),this.isSprite=!0,this.type="Sprite",An===void 0){An=new Pe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Fh(e,5);An.setIndex([0,1,2,0,2,3]),An.setAttribute("position",new _r(i,3,0,!1)),An.setAttribute("uv",new _r(i,2,3,!1))}this.geometry=An,this.material=t,this.center=new it(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rn.setFromMatrixScale(this.matrixWorld),Dl.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Cn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rn.multiplyScalar(-Cn.z);const i=this.material.rotation;let n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));const a=this.center;Qs(Js.set(-.5,-.5,0),Cn,a,Rn,n,r),Qs(as.set(.5,-.5,0),Cn,a,Rn,n,r),Qs(Ks.set(.5,.5,0),Cn,a,Rn,n,r),xo.set(0,0),Jr.set(1,0),yo.set(1,1);let o=t.ray.intersectTriangle(Js,as,Ks,!1,ss);if(o===null&&(Qs(as.set(-.5,.5,0),Cn,a,Rn,n,r),Jr.set(0,1),o=t.ray.intersectTriangle(Js,Ks,as,!1,ss),o===null))return;const l=t.ray.origin.distanceTo(ss);l<t.near||l>t.far||e.push({distance:l,point:ss.clone(),uv:oi.getInterpolation(ss,Js,as,Ks,xo,Jr,yo,new it),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Qs(s,t,e,i,n,r){Pn.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(rs.x=r*Pn.x-n*Pn.y,rs.y=n*Pn.x+r*Pn.y):rs.copy(Pn),s.copy(t),s.x+=rs.x,s.y+=rs.y,s.applyMatrix4(Dl)}class Il extends ze{constructor(t=null,e=1,i=1,n,r,a,o,l,c=1003,h=1003,u,f){super(null,a,o,l,c,h,n,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mo extends ke{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ln=new Kt,So=new Kt,tr=[],bo=new We,Oh=new Kt,os=new Re,ls=new Cs;class Hn extends Re{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Oh)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new We),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ln),bo.copy(t.boundingBox).applyMatrix4(Ln),this.boundingBox.union(bo)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ln),ls.copy(t.boundingSphere).applyMatrix4(Ln),this.boundingSphere.union(ls)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(os.geometry=this.geometry,os.material=this.material,os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ls.copy(this.boundingSphere),ls.applyMatrix4(i),t.ray.intersectsSphere(ls)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Ln),So.multiplyMatrices(i,Ln),os.matrixWorld=So,os.raycast(t,tr);for(let a=0,o=tr.length;a<o;a++){const l=tr[a];l.instanceId=r,l.object=this,e.push(l)}tr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Mo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Il(new Float32Array(n*this.count),n,this.count,1028,1015));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Kr=new R,Bh=new R,zh=new Yt;class on{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=Kr.subVectors(i,e).cross(Bh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Kr),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||zh.getNormalMatrix(t),n=this.coplanarPoint(Kr).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const sn=new Cs,kh=new it(.5,.5),er=new R;class Na{constructor(t=new on,e=new on,i=new on,n=new on,r=new on,a=new on){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=2e3,i=!1){const n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],_=r[12],v=r[13],y=r[14],w=r[15];if(n[0].setComponents(c-a,d-h,p-g,w-_).normalize(),n[1].setComponents(c+a,d+h,p+g,w+_).normalize(),n[2].setComponents(c+o,d+u,p+x,w+v).normalize(),n[3].setComponents(c-o,d-u,p-x,w-v).normalize(),i)n[4].setComponents(l,f,m,y).normalize(),n[5].setComponents(c-l,d-f,p-m,w-y).normalize();else if(n[4].setComponents(c-l,d-f,p-m,w-y).normalize(),e===2e3)n[5].setComponents(c+l,d+f,p+m,w+y).normalize();else if(e===2001)n[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),sn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),sn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(sn)}intersectsSprite(t){sn.center.set(0,0,0);const e=kh.distanceTo(t.center);return sn.radius=.7071067811865476+e,sn.applyMatrix4(t.matrixWorld),this.intersectsSphere(sn)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(er.x=n.normal.x>0?t.max.x:t.min.x,er.y=n.normal.y>0?t.max.y:t.min.y,er.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(er)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Gh extends ze{constructor(t,e,i,n,r=1006,a=1006,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){const t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}}class Vh extends ze{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ul extends ze{constructor(t,e,i=1014,n,r,a,o=1003,l=1003,c,h=1026,u=1){if(h!==1026&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ia(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Fl extends ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Oa extends Pe{constructor(t=1,e=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,g=i*2+r,x=n+1,m=new R,p=new R;for(let _=0;_<=g;_++){let v=0,y=0,w=0,M=0;if(_<=i){const b=_/i,S=b*Math.PI/2;y=-h-t*Math.cos(S),w=t*Math.sin(S),M=-t*Math.cos(S),v=b*u}else if(_<=i+r){const b=(_-i)/r;y=-h+b*e,w=t,M=0,v=u+b*f}else{const b=(_-i-r)/i,S=b*Math.PI/2;y=h+t*Math.sin(S),w=t*Math.cos(S),M=t*Math.sin(S),v=u+f+b*u}const E=Math.max(0,Math.min(1,v/d));let C=0;_===0?C=.5/n:_===g&&(C=-.5/n);for(let b=0;b<=n;b++){const S=b/n,L=S*Math.PI*2,I=Math.sin(L),B=Math.cos(L);p.x=-w*B,p.y=y,p.z=w*I,o.push(p.x,p.y,p.z),m.set(-w*B,M,w*I),m.normalize(),l.push(m.x,m.y,m.z),c.push(S+C,E)}if(_>0){const b=(_-1)*x;for(let S=0;S<n;S++){const L=b+S,I=b+S+1,B=_*x+S,U=_*x+S+1;a.push(L,I,B),a.push(I,U,B)}}}this.setIndex(a),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oa(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class xr extends Pe{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new R,h=new it;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=i+u/e*n;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(o,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class we extends Pe{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const x=[],m=i/2;let p=0;_(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(d,2));function _(){const y=new R,w=new R;let M=0;const E=(e-t)/i;for(let C=0;C<=r;C++){const b=[],S=C/r,L=S*(e-t)+t;for(let I=0;I<=n;I++){const B=I/n,U=B*l+o,k=Math.sin(U),q=Math.cos(U);w.x=L*k,w.y=-S*i+m,w.z=L*q,u.push(w.x,w.y,w.z),y.set(k,E,q).normalize(),f.push(y.x,y.y,y.z),d.push(B,1-S),b.push(g++)}x.push(b)}for(let C=0;C<n;C++)for(let b=0;b<r;b++){const S=x[b][C],L=x[b+1][C],I=x[b+1][C+1],B=x[b][C+1];(t>0||b!==0)&&(h.push(S,L,B),M+=3),(e>0||b!==r-1)&&(h.push(L,I,B),M+=3)}c.addGroup(p,M,0),p+=M}function v(y){const w=g,M=new it,E=new R;let C=0;const b=y===!0?t:e,S=y===!0?1:-1;for(let I=1;I<=n;I++)u.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;const L=g;for(let I=0;I<=n;I++){const U=I/n*l+o,k=Math.cos(U),q=Math.sin(U);E.x=b*q,E.y=m*S,E.z=b*k,u.push(E.x,E.y,E.z),f.push(0,S,0),M.x=k*.5+.5,M.y=q*.5*S+.5,d.push(M.x,M.y),g++}for(let I=0;I<n;I++){const B=w+I,U=L+I;y===!0?h.push(U,U+1,B):h.push(U+1,U,B),C+=3}c.addGroup(p,C,y===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new we(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yr extends we{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new yr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ls extends Pe{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const v=new R,y=new R,w=new R;for(let M=0;M<e.length;M+=3)d(e[M+0],v),d(e[M+1],y),d(e[M+2],w),l(v,y,w,_)}function l(_,v,y,w){const M=w+1,E=[];for(let C=0;C<=M;C++){E[C]=[];const b=_.clone().lerp(y,C/M),S=v.clone().lerp(y,C/M),L=M-C;for(let I=0;I<=L;I++)I===0&&C===M?E[C][I]=b:E[C][I]=b.clone().lerp(S,I/L)}for(let C=0;C<M;C++)for(let b=0;b<2*(M-C)-1;b++){const S=Math.floor(b/2);b%2===0?(f(E[C][S+1]),f(E[C+1][S]),f(E[C][S])):(f(E[C][S+1]),f(E[C+1][S+1]),f(E[C+1][S]))}}function c(_){const v=new R;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){const _=new R;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];const y=m(_)/2/Math.PI+.5,w=p(_)/Math.PI+.5;a.push(y,1-w)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){const v=a[_+0],y=a[_+2],w=a[_+4],M=Math.max(v,y,w),E=Math.min(v,y,w);M>.9&&E<.1&&(v<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,v){const y=_*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function g(){const _=new R,v=new R,y=new R,w=new R,M=new it,E=new it,C=new it;for(let b=0,S=0;b<r.length;b+=9,S+=6){_.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),M.set(a[S+0],a[S+1]),E.set(a[S+2],a[S+3]),C.set(a[S+4],a[S+5]),w.copy(_).add(v).add(y).divideScalar(3);const L=m(w);x(M,S+0,_,L),x(E,S+2,v,L),x(C,S+4,y,L)}}function x(_,v,y,w){w<0&&_.x===1&&(a[v]=_.x-1),y.x===0&&y.z===0&&(a[v]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ls(t.vertices,t.indices,t.radius,t.details)}}class Ba extends Ls{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ba(t.radius,t.detail)}}class yi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let n=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);const h=i[n],f=i[n+1]-h,d=(a-h)/f;return(n+d)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);const a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new it:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new R,n=[],r=[],a=[],o=new R,l=new Kt;for(let d=0;d<=t;d++){const g=d/t;n[d]=this.getTangentAt(g,new R)}r[0]=new R,a[0]=new R;let c=Number.MAX_VALUE;const h=Math.abs(n[0].x),u=Math.abs(n[0].y),f=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(n[d-1],n[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Zt(n[d-1].dot(n[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(n[d],r[d])}if(e===!0){let d=Math.acos(Zt(r[0].dot(r[t]),-1,1));d/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(n[g],d*g)),a[g].crossVectors(n[g],r[g])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class za extends yi{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new it){const i=e,n=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Hh extends za{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ka(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,n(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+i*o}}}const ir=new R,Qr=new ka,ta=new ka,ea=new ka;class Ma extends yi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new R){const i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(ir.subVectors(n[0],n[1]).add(n[0]),c=ir);const u=n[o%r],f=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(ir.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=ir),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Qr.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),ta.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),ea.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Qr.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ta.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ea.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Qr.calc(l),ta.calc(l),ea.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new R().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function wo(s,t,e,i,n){const r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function Wh(s,t){const e=1-s;return e*e*t}function qh(s,t){return 2*(1-s)*s*t}function Xh(s,t){return s*s*t}function vs(s,t,e,i){return Wh(s,t)+qh(s,e)+Xh(s,i)}function Yh(s,t){const e=1-s;return e*e*e*t}function $h(s,t){const e=1-s;return 3*e*e*s*t}function jh(s,t){return 3*(1-s)*s*s*t}function Zh(s,t){return s*s*s*t}function xs(s,t,e,i,n){return Yh(s,t)+$h(s,e)+jh(s,i)+Zh(s,n)}class Nl extends yi{constructor(t=new it,e=new it,i=new it,n=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new it){const i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(xs(t,n.x,r.x,a.x,o.x),xs(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Jh extends yi{constructor(t=new R,e=new R,i=new R,n=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new R){const i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(xs(t,n.x,r.x,a.x,o.x),xs(t,n.y,r.y,a.y,o.y),xs(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ol extends yi{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kh extends yi{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bl extends yi{constructor(t=new it,e=new it,i=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new it){const i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(vs(t,n.x,r.x,a.x),vs(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qh extends yi{constructor(t=new R,e=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new R){const i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(vs(t,n.x,r.x,a.x),vs(t,n.y,r.y,a.y),vs(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zl extends yi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){const i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(wo(o,l.x,c.x,h.x,u.x),wo(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new it().fromArray(n))}return this}}var Sa=Object.freeze({__proto__:null,ArcCurve:Hh,CatmullRomCurve3:Ma,CubicBezierCurve:Nl,CubicBezierCurve3:Jh,EllipseCurve:za,LineCurve:Ol,LineCurve3:Kh,QuadraticBezierCurve:Bl,QuadraticBezierCurve3:Qh,SplineCurve:zl});class tc extends yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sa[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),n=this.getCurveLengths();let r=0;for(;r<n.length;){if(n[r]>=i){const a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let n=0,r=this.curves;n<r.length;n++){const a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(new Sa[n.type]().fromJSON(n))}return this}}class ba extends tc{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Ol(this.currentPoint.clone(),new it(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){const r=new Bl(this.currentPoint.clone(),new it(t,e),new it(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){const o=new Nl(this.currentPoint.clone(),new it(t,e),new it(i,n),new it(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new zl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){const c=new za(t,e,i,n,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Zn extends ba{constructor(t){super(t),this.uuid=Li(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(new ba().fromJSON(n))}return this}}function ec(s,t,e=2){const i=t&&t.length,n=i?t[0]*e:s.length;let r=kl(s,0,n,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=ac(s,t,r,e)),s.length>80*e){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<n;f+=e){const d=s[f],g=s[f+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ws(r,a,e,o,l,c,0),a}function kl(s,t,e,i,n){let r;if(n===_c(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=To(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=To(a/i|0,s[a],s[a+1],r);return r&&Xn(r,r.next)&&(Es(r),r=r.next),r}function fn(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Xn(e,e.next)||Te(e.prev,e,e.next)===0)){if(Es(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ws(s,t,e,i,n,r,a){if(!s)return;!a&&r&&uc(s,i,n,r);let o=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?nc(s,i,n,r):ic(s)){t.push(l.i,s.i,c.i),Es(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=sc(fn(s),t),ws(s,t,e,i,n,r,2)):a===2&&rc(s,t,e,i,n,r):ws(fn(s),t,e,i,n,r,1);break}}}function ic(s){const t=s.prev,e=s,i=s.next;if(Te(t,e,i)>=0)return!1;const n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(n,r,a),u=Math.min(o,l,c),f=Math.max(n,r,a),d=Math.max(o,l,c);let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&gs(n,o,r,l,a,c,g.x,g.y)&&Te(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function nc(s,t,e,i){const n=s.prev,r=s,a=s.next;if(Te(n,r,a)>=0)return!1;const o=n.x,l=r.x,c=a.x,h=n.y,u=r.y,f=a.y,d=Math.min(o,l,c),g=Math.min(h,u,f),x=Math.max(o,l,c),m=Math.max(h,u,f),p=wa(d,g,t,e,i),_=wa(x,m,t,e,i);let v=s.prevZ,y=s.nextZ;for(;v&&v.z>=p&&y&&y.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==n&&v!==a&&gs(o,h,l,u,c,f,v.x,v.y)&&Te(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==n&&y!==a&&gs(o,h,l,u,c,f,y.x,y.y)&&Te(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==n&&v!==a&&gs(o,h,l,u,c,f,v.x,v.y)&&Te(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==n&&y!==a&&gs(o,h,l,u,c,f,y.x,y.y)&&Te(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function sc(s,t){let e=s;do{const i=e.prev,n=e.next.next;!Xn(i,n)&&Vl(i,e,e.next,n)&&Ts(i,n)&&Ts(n,i)&&(t.push(i.i,e.i,n.i),Es(e),Es(e.next),e=s=n),e=e.next}while(e!==s);return fn(e)}function rc(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&pc(a,o)){let l=Hl(a,o);a=fn(a,a.next),l=fn(l,l.next),ws(a,t,e,i,n,r,0),ws(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function ac(s,t,e,i){const n=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,c=kl(s,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(dc(c))}n.sort(oc);for(let r=0;r<n.length;r++)e=lc(n[r],e);return e}function oc(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function lc(s,t){const e=hc(s,t);if(!e)return t;const i=Hl(e,s);return fn(i,i.next),fn(e,e.next)}function hc(s,t){let e=t;const i=s.x,n=s.y;let r=-1/0,a;if(Xn(s,e))return e;do{if(Xn(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){const u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Gl(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){const u=Math.abs(n-e.y)/(i-e.x);Ts(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&cc(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function cc(s,t){return Te(s.prev,s,t.prev)<0&&Te(t.next,s,s.next)<0}function uc(s,t,e,i){let n=s;do n.z===0&&(n.z=wa(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,fc(n)}function fc(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function wa(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function dc(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Gl(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function gs(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&Gl(s,t,e,i,n,r,a,o)}function pc(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!mc(s,t)&&(Ts(s,t)&&Ts(t,s)&&gc(s,t)&&(Te(s.prev,s,t.prev)||Te(s,t.prev,t))||Xn(s,t)&&Te(s.prev,s,s.next)>0&&Te(t.prev,t,t.next)>0)}function Te(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Xn(s,t){return s.x===t.x&&s.y===t.y}function Vl(s,t,e,i){const n=sr(Te(s,t,e)),r=sr(Te(s,t,i)),a=sr(Te(e,i,s)),o=sr(Te(e,i,t));return!!(n!==r&&a!==o||n===0&&nr(s,e,t)||r===0&&nr(s,i,t)||a===0&&nr(e,s,i)||o===0&&nr(e,t,i))}function nr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function sr(s){return s>0?1:s<0?-1:0}function mc(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Vl(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ts(s,t){return Te(s.prev,s,s.next)<0?Te(s,t,s.next)>=0&&Te(s,s.prev,t)>=0:Te(s,t,s.prev)<0||Te(s,s.next,t)<0}function gc(s,t){let e=s,i=!1;const n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function Hl(s,t){const e=Ta(s.i,s.x,s.y),i=Ta(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function To(s,t,e,i){const n=Ta(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Es(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ta(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _c(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}class vc{static triangulate(t,e,i=2){return ec(t,e,i)}}class kn{static area(t){const e=t.length;let i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return kn.area(t)<0}static triangulateShape(t,e){const i=[],n=[],r=[];Eo(t),Ao(i,t);let a=t.length;e.forEach(Eo);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,Ao(i,e[l]);const o=vc.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Eo(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Ao(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class dn extends Pe{constructor(t=new Zn([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,n=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new $t(n,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:xc;let v,y=!1,w,M,E,C;p&&(v=p.getSpacedPoints(h),y=!0,f=!1,w=p.computeFrenetFrames(h,!1),M=new R,E=new R,C=new R),f||(m=0,d=0,g=0,x=0);const b=o.extractPoints(c);let S=b.shape;const L=b.holes;if(!kn.isClockWise(S)){S=S.reverse();for(let nt=0,Q=L.length;nt<Q;nt++){const Z=L[nt];kn.isClockWise(Z)&&(L[nt]=Z.reverse())}}function B(nt){const Z=10000000000000001e-36;let j=nt[0];for(let dt=1;dt<=nt.length;dt++){const at=dt%nt.length,pt=nt[at],Wt=pt.x-j.x,Ht=pt.y-j.y,P=Wt*Wt+Ht*Ht,T=Math.max(Math.abs(pt.x),Math.abs(pt.y),Math.abs(j.x),Math.abs(j.y)),z=Z*T*T;if(P<=z){nt.splice(at,1),dt--;continue}j=pt}}B(S),L.forEach(B);const U=L.length,k=S;for(let nt=0;nt<U;nt++){const Q=L[nt];S=S.concat(Q)}function q(nt,Q,Z){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(Q,Z)}const Y=S.length;function G(nt,Q,Z){let j,dt,at;const pt=nt.x-Q.x,Wt=nt.y-Q.y,Ht=Z.x-nt.x,P=Z.y-nt.y,T=pt*pt+Wt*Wt,z=pt*P-Wt*Ht;if(Math.abs(z)>Number.EPSILON){const W=Math.sqrt(T),et=Math.sqrt(Ht*Ht+P*P),X=Q.x-Wt/W,It=Q.y+pt/W,ut=Z.x-P/et,Pt=Z.y+Ht/et,Lt=((ut-X)*P-(Pt-It)*Ht)/(pt*P-Wt*Ht);j=X+pt*Lt-nt.x,dt=It+Wt*Lt-nt.y;const ot=j*j+dt*dt;if(ot<=2)return new it(j,dt);at=Math.sqrt(ot/2)}else{let W=!1;pt>Number.EPSILON?Ht>Number.EPSILON&&(W=!0):pt<-Number.EPSILON?Ht<-Number.EPSILON&&(W=!0):Math.sign(Wt)===Math.sign(P)&&(W=!0),W?(j=-Wt,dt=pt,at=Math.sqrt(T)):(j=pt,dt=Wt,at=Math.sqrt(T/2))}return new it(j/at,dt/at)}const ft=[];for(let nt=0,Q=k.length,Z=Q-1,j=nt+1;nt<Q;nt++,Z++,j++)Z===Q&&(Z=0),j===Q&&(j=0),ft[nt]=G(k[nt],k[Z],k[j]);const yt=[];let wt,Vt=ft.concat();for(let nt=0,Q=U;nt<Q;nt++){const Z=L[nt];wt=[];for(let j=0,dt=Z.length,at=dt-1,pt=j+1;j<dt;j++,at++,pt++)at===dt&&(at=0),pt===dt&&(pt=0),wt[j]=G(Z[j],Z[at],Z[pt]);yt.push(wt),Vt=Vt.concat(wt)}let te;if(m===0)te=kn.triangulateShape(k,L);else{const nt=[],Q=[];for(let Z=0;Z<m;Z++){const j=Z/m,dt=d*Math.cos(j*Math.PI/2),at=g*Math.sin(j*Math.PI/2)+x;for(let pt=0,Wt=k.length;pt<Wt;pt++){const Ht=q(k[pt],ft[pt],at);Ft(Ht.x,Ht.y,-dt),j===0&&nt.push(Ht)}for(let pt=0,Wt=U;pt<Wt;pt++){const Ht=L[pt];wt=yt[pt];const P=[];for(let T=0,z=Ht.length;T<z;T++){const W=q(Ht[T],wt[T],at);Ft(W.x,W.y,-dt),j===0&&P.push(W)}j===0&&Q.push(P)}}te=kn.triangulateShape(nt,Q)}const he=te.length,Jt=g+x;for(let nt=0;nt<Y;nt++){const Q=f?q(S[nt],Vt[nt],Jt):S[nt];y?(E.copy(w.normals[0]).multiplyScalar(Q.x),M.copy(w.binormals[0]).multiplyScalar(Q.y),C.copy(v[0]).add(E).add(M),Ft(C.x,C.y,C.z)):Ft(Q.x,Q.y,0)}for(let nt=1;nt<=h;nt++)for(let Q=0;Q<Y;Q++){const Z=f?q(S[Q],Vt[Q],Jt):S[Q];y?(E.copy(w.normals[nt]).multiplyScalar(Z.x),M.copy(w.binormals[nt]).multiplyScalar(Z.y),C.copy(v[nt]).add(E).add(M),Ft(C.x,C.y,C.z)):Ft(Z.x,Z.y,u/h*nt)}for(let nt=m-1;nt>=0;nt--){const Q=nt/m,Z=d*Math.cos(Q*Math.PI/2),j=g*Math.sin(Q*Math.PI/2)+x;for(let dt=0,at=k.length;dt<at;dt++){const pt=q(k[dt],ft[dt],j);Ft(pt.x,pt.y,u+Z)}for(let dt=0,at=L.length;dt<at;dt++){const pt=L[dt];wt=yt[dt];for(let Wt=0,Ht=pt.length;Wt<Ht;Wt++){const P=q(pt[Wt],wt[Wt],j);y?Ft(P.x,P.y+v[h-1].y,v[h-1].x+Z):Ft(P.x,P.y,u+Z)}}}$(),st();function $(){const nt=n.length/3;if(f){let Q=0,Z=Y*Q;for(let j=0;j<he;j++){const dt=te[j];Ct(dt[2]+Z,dt[1]+Z,dt[0]+Z)}Q=h+m*2,Z=Y*Q;for(let j=0;j<he;j++){const dt=te[j];Ct(dt[0]+Z,dt[1]+Z,dt[2]+Z)}}else{for(let Q=0;Q<he;Q++){const Z=te[Q];Ct(Z[2],Z[1],Z[0])}for(let Q=0;Q<he;Q++){const Z=te[Q];Ct(Z[0]+Y*h,Z[1]+Y*h,Z[2]+Y*h)}}i.addGroup(nt,n.length/3-nt,0)}function st(){const nt=n.length/3;let Q=0;Et(k,Q),Q+=k.length;for(let Z=0,j=L.length;Z<j;Z++){const dt=L[Z];Et(dt,Q),Q+=dt.length}i.addGroup(nt,n.length/3-nt,1)}function Et(nt,Q){let Z=nt.length;for(;--Z>=0;){const j=Z;let dt=Z-1;dt<0&&(dt=nt.length-1);for(let at=0,pt=h+m*2;at<pt;at++){const Wt=Y*at,Ht=Y*(at+1),P=Q+j+Wt,T=Q+dt+Wt,z=Q+dt+Ht,W=Q+j+Ht;ee(P,T,z,W)}}}function Ft(nt,Q,Z){l.push(nt),l.push(Q),l.push(Z)}function Ct(nt,Q,Z){_e(nt),_e(Q),_e(Z);const j=n.length/3,dt=_.generateTopUV(i,n,j-3,j-2,j-1);D(dt[0]),D(dt[1]),D(dt[2])}function ee(nt,Q,Z,j){_e(nt),_e(Q),_e(j),_e(Q),_e(Z),_e(j);const dt=n.length/3,at=_.generateSideWallUV(i,n,dt-6,dt-3,dt-2,dt-1);D(at[0]),D(at[1]),D(at[3]),D(at[1]),D(at[2]),D(at[3])}function _e(nt){n.push(l[nt*3+0]),n.push(l[nt*3+1]),n.push(l[nt*3+2])}function D(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return yc(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];i.push(o)}const n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Sa[n.type]().fromJSON(n)),new dn(i,t.options)}}const xc={generateTopUV:function(s,t,e,i,n){const r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new it(r,a),new it(o,l),new it(c,h)]},generateSideWallUV:function(s,t,e,i,n,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[n*3],d=t[n*3+1],g=t[n*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new it(a,1-l),new it(c,1-u),new it(f,1-g),new it(x,1-p)]:[new it(o,1-l),new it(h,1-u),new it(d,1-g),new it(m,1-p)]}};function yc(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){const r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Jn extends Ls{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Jn(t.radius,t.detail)}}class As extends Pe{constructor(t=[new it(0,-.5),new it(.5,0),new it(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Zt(n,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,u=new R,f=new it,d=new R,g=new R,x=new R;let m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let _=0;_<=e;_++){const v=i+_*h*n,y=Math.sin(v),w=Math.cos(v);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*y,u.y=t[M].y,u.z=t[M].x*w,a.push(u.x,u.y,u.z),f.x=_/e,f.y=M/(t.length-1),o.push(f.x,f.y);const E=l[3*M+0]*y,C=l[3*M+1],b=l[3*M+0]*w;c.push(E,C,b)}}for(let _=0;_<e;_++)for(let v=0;v<t.length-1;v++){const y=v+_*t.length,w=y,M=y+t.length,E=y+t.length+1,C=y+1;r.push(w,M,C),r.push(E,C,M)}this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("uv",new $t(o,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new As(t.points,t.segments,t.phiStart,t.phiLength)}}class Ee extends Pe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const _=p*f-a;for(let v=0;v<c;v++){const y=v*u-r;g.push(y,-_,0),x.push(0,0,1),m.push(v/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){const v=_+c*p,y=_+c*(p+1),w=_+1+c*(p+1),M=_+1+c*p;d.push(v,y,M),d.push(y,w,M)}this.setIndex(d),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.width,t.height,t.widthSegments,t.heightSegments)}}class Mr extends Pe{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],c=[],h=[];let u=t;const f=(e-t)/n,d=new R,g=new it;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){const p=r+m/i*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<n;x++){const m=x*(i+1);for(let p=0;p<i;p++){const _=p+m,v=_,y=_+i+1,w=_+i+2,M=_+1;o.push(v,y,M),o.push(y,w,M)}}this.setIndex(o),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class li extends Pe{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new R,f=new R,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){const _=[],v=p/i;let y=0;p===0&&a===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){const M=w/e;u.x=-t*Math.cos(n+M*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(n+M*r)*Math.sin(a+v*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(M+y,1-v),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){const v=h[p][_+1],y=h[p][_],w=h[p+1][_],M=h[p+1][_+1];(p!==0||a>0)&&d.push(v,y,M),(p!==i-1||l<Math.PI)&&d.push(y,w,M)}this.setIndex(d),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new li(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ga extends Ls{constructor(t=1,e=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],n=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,n,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ga(t.radius,t.detail)}}class Sr extends Pe{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);const a=[],o=[],l=[],c=[],h=new R,u=new R,f=new R;for(let d=0;d<=i;d++)for(let g=0;g<=n;g++){const x=g/n*r,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/n),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=n;g++){const x=(n+1)*d+g-1,m=(n+1)*(d-1)+g-1,p=(n+1)*(d-1)+g,_=(n+1)*d+g;a.push(x,m,_),a.push(m,p,_)}this.setIndex(a),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Va extends Pe{constructor(t=1,e=.4,i=64,n=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:i,radialSegments:n,p:r,q:a},i=Math.floor(i),n=Math.floor(n);const o=[],l=[],c=[],h=[],u=new R,f=new R,d=new R,g=new R,x=new R,m=new R,p=new R;for(let v=0;v<=i;++v){const y=v/i*r*Math.PI*2;_(y,r,a,t,d),_(y+.01,r,a,t,g),m.subVectors(g,d),p.addVectors(g,d),x.crossVectors(m,p),p.crossVectors(x,m),x.normalize(),p.normalize();for(let w=0;w<=n;++w){const M=w/n*Math.PI*2,E=-e*Math.cos(M),C=e*Math.sin(M);u.x=d.x+(E*p.x+C*x.x),u.y=d.y+(E*p.y+C*x.y),u.z=d.z+(E*p.z+C*x.z),l.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(v/i),h.push(w/n)}}for(let v=1;v<=i;v++)for(let y=1;y<=n;y++){const w=(n+1)*(v-1)+(y-1),M=(n+1)*v+(y-1),E=(n+1)*v+y,C=(n+1)*(v-1)+y;o.push(w,M,C),o.push(M,E,C)}this.setIndex(o),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(h,2));function _(v,y,w,M,E){const C=Math.cos(v),b=Math.sin(v),S=w/y*v,L=Math.cos(S);E.x=M*(2+L)*.5*C,E.y=M*(2+L)*b*.5,E.z=M*Math.sin(S)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Va(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class Ha extends jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Mc extends Ha{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new it(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Sc extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class bc extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ia={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class wc{constructor(t,e,i){const n=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Tc=new wc;class Wa{constructor(t){this.manager=t!==void 0?t:Tc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Wa.DEFAULT_MATERIAL_NAME="__DEFAULT";const Dn=new WeakMap;class Ec extends Wa{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=ia.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Dn.get(a);u===void 0&&(u=[],Dn.set(a,u)),u.push({onLoad:e,onError:n})}return a}const o=Ss("img");function l(){h(),e&&e(this);const u=Dn.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}Dn.delete(this),r.manager.itemEnd(t)}function c(u){h(),n&&n(u),ia.remove(`image:${t}`);const f=Dn.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(u)}Dn.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ia.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class Ac extends Wa{constructor(t){super(t)}load(t,e,i,n){const r=new ze,a=new Ec(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,n),r}}class br extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Rc extends br{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const na=new Kt,Ro=new R,Co=new R;class qa{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Na,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Ro.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ro),Co.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Co),e.updateMatrixWorld(),na.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(na,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(na)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Cc extends qa{constructor(){super(new Ue(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=gr*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||n!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=n,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Pc extends br{constructor(t,e,i=0,n=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Cc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Po=new Kt,hs=new R,sa=new R;class Lc extends qa{constructor(){super(new Ue(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,n=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),hs.setFromMatrixPosition(t.matrixWorld),i.position.copy(hs),sa.copy(i.position),sa.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(sa),i.updateMatrixWorld(),n.makeTranslation(-hs.x,-hs.y,-hs.z),Po.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Po,i.coordinateSystem,i.reversedDepth)}}class Lo extends br{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Lc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Wl extends Fa{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Dc extends qa{constructor(){super(new Wl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ic extends br{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new Dc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Uc extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Do=new Kt;class Fc{constructor(t,e,i=0,n=1/0){this.ray=new Tl(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Ua,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Do.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Do),this}intersectObject(t,e=!0,i=[]){return Ea(t,this,i,e),i.sort(Io),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)Ea(t[n],this,i,e);return i.sort(Io),i}}function Io(s,t){return s.distance-t.distance}function Ea(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)Ea(r[a],t,e,!0)}}function Uo(s,t,e,i){const n=Nc(i);switch(e){case 1021:return s*t;case 1028:return s*t/n.components*n.byteLength;case 1029:return s*t/n.components*n.byteLength;case 1030:return s*t*2/n.components*n.byteLength;case 1031:return s*t*2/n.components*n.byteLength;case 1022:return s*t*3/n.components*n.byteLength;case 1023:return s*t*4/n.components*n.byteLength;case 1033:return s*t*4/n.components*n.byteLength;case 33776:case 33777:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(s,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(s,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(s/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(s/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Nc(s){switch(s){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ql(){let s=null,t=!1,e=null,i=null;function n(r,a){e(r,a),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Oc(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var Bc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zc=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,kc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wc=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,qc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xc=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Yc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$c=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zc=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
}//`,Jc=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Kc=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Qc=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,tu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,iu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,su=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ru=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,au=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ou=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}//`,lu=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,hu=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,cu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,du=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pu="gl_FragColor = linearToOutputTexel( gl_FragColor );",mu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,_u=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vu=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,xu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Mu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Su=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tu=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Eu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Au=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ru=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cu=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Pu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Lu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Du=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Iu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uu=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Nu=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ou=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Bu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,zu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ku=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Yu=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$u=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ju=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ju=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ku=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qu=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,tf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ef=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,nf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,sf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,af=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,of=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,lf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ff=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,df=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,pf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_f=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Mf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Sf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,bf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,wf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ef=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Af=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Rf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Df=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,If=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Uf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Nf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Of=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Bf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zf=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,qf=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Xf=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Yf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,$f=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zf=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Jf=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Kf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Qf=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,td=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ed=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,id=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,nd=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sd=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,rd=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ad=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,od=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ld=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,hd=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cd=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ud=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fd=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,dd=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,pd=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,md=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,gd=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_d=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,jt={alphahash_fragment:Bc,alphahash_pars_fragment:zc,alphamap_fragment:kc,alphamap_pars_fragment:Gc,alphatest_fragment:Vc,alphatest_pars_fragment:Hc,aomap_fragment:Wc,aomap_pars_fragment:qc,batching_pars_vertex:Xc,batching_vertex:Yc,begin_vertex:$c,beginnormal_vertex:jc,bsdfs:Zc,iridescence_fragment:Jc,bumpmap_pars_fragment:Kc,clipping_planes_fragment:Qc,clipping_planes_pars_fragment:tu,clipping_planes_pars_vertex:eu,clipping_planes_vertex:iu,color_fragment:nu,color_pars_fragment:su,color_pars_vertex:ru,color_vertex:au,common:ou,cube_uv_reflection_fragment:lu,defaultnormal_vertex:hu,displacementmap_pars_vertex:cu,displacementmap_vertex:uu,emissivemap_fragment:fu,emissivemap_pars_fragment:du,colorspace_fragment:pu,colorspace_pars_fragment:mu,envmap_fragment:gu,envmap_common_pars_fragment:_u,envmap_pars_fragment:vu,envmap_pars_vertex:xu,envmap_physical_pars_fragment:Pu,envmap_vertex:yu,fog_vertex:Mu,fog_pars_vertex:Su,fog_fragment:bu,fog_pars_fragment:wu,gradientmap_pars_fragment:Tu,lightmap_pars_fragment:Eu,lights_lambert_fragment:Au,lights_lambert_pars_fragment:Ru,lights_pars_begin:Cu,lights_toon_fragment:Lu,lights_toon_pars_fragment:Du,lights_phong_fragment:Iu,lights_phong_pars_fragment:Uu,lights_physical_fragment:Fu,lights_physical_pars_fragment:Nu,lights_fragment_begin:Ou,lights_fragment_maps:Bu,lights_fragment_end:zu,logdepthbuf_fragment:ku,logdepthbuf_pars_fragment:Gu,logdepthbuf_pars_vertex:Vu,logdepthbuf_vertex:Hu,map_fragment:Wu,map_pars_fragment:qu,map_particle_fragment:Xu,map_particle_pars_fragment:Yu,metalnessmap_fragment:$u,metalnessmap_pars_fragment:ju,morphinstance_vertex:Zu,morphcolor_vertex:Ju,morphnormal_vertex:Ku,morphtarget_pars_vertex:Qu,morphtarget_vertex:tf,normal_fragment_begin:ef,normal_fragment_maps:nf,normal_pars_fragment:sf,normal_pars_vertex:rf,normal_vertex:af,normalmap_pars_fragment:of,clearcoat_normal_fragment_begin:lf,clearcoat_normal_fragment_maps:hf,clearcoat_pars_fragment:cf,iridescence_pars_fragment:uf,opaque_fragment:ff,packing:df,premultiplied_alpha_fragment:pf,project_vertex:mf,dithering_fragment:gf,dithering_pars_fragment:_f,roughnessmap_fragment:vf,roughnessmap_pars_fragment:xf,shadowmap_pars_fragment:yf,shadowmap_pars_vertex:Mf,shadowmap_vertex:Sf,shadowmask_pars_fragment:bf,skinbase_vertex:wf,skinning_pars_vertex:Tf,skinning_vertex:Ef,skinnormal_vertex:Af,specularmap_fragment:Rf,specularmap_pars_fragment:Cf,tonemapping_fragment:Pf,tonemapping_pars_fragment:Lf,transmission_fragment:Df,transmission_pars_fragment:If,uv_pars_fragment:Uf,uv_pars_vertex:Ff,uv_vertex:Nf,worldpos_vertex:Of,background_vert:Bf,background_frag:zf,backgroundCube_vert:kf,backgroundCube_frag:Gf,cube_vert:Vf,cube_frag:Hf,depth_vert:Wf,depth_frag:qf,distanceRGBA_vert:Xf,distanceRGBA_frag:Yf,equirect_vert:$f,equirect_frag:jf,linedashed_vert:Zf,linedashed_frag:Jf,meshbasic_vert:Kf,meshbasic_frag:Qf,meshlambert_vert:td,meshlambert_frag:ed,meshmatcap_vert:id,meshmatcap_frag:nd,meshnormal_vert:sd,meshnormal_frag:rd,meshphong_vert:ad,meshphong_frag:od,meshphysical_vert:ld,meshphysical_frag:hd,meshtoon_vert:cd,meshtoon_frag:ud,points_vert:fd,points_frag:dd,shadow_vert:pd,shadow_frag:md,sprite_vert:gd,sprite_frag:_d},_t={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},_i={basic:{uniforms:Ye([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Ye([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ot(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Ye([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Ye([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Ye([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Ot(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Ye([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Ye([_t.points,_t.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Ye([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Ye([_t.common,_t.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Ye([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Ye([_t.sprite,_t.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Ye([_t.common,_t.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Ye([_t.lights,_t.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};_i.physical={uniforms:Ye([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const rr={r:0,b:0,g:0},rn=new xi,vd=new Kt;function xd(s,t,e,i,n,r,a){const o=new Ot(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1;const w=g(v);w===null?p(o,l):w&&w.isColor&&(p(w,1),y=!0);const M=s.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,y){const w=g(y);w&&(w.isCubeTexture||w.mapping===306)?(h===void 0&&(h=new Re(new Be(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:qn(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),rn.copy(y.backgroundRotation),rn.x*=-1,rn.y*=-1,rn.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(rn.y*=-1,rn.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vd.makeRotationFromEuler(rn)),h.material.toneMapped=le.getTransfer(w.colorSpace)!==de,(u!==w||f!==w.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Re(new Ee(2,2),new ci({name:"BackgroundMaterial",uniforms:qn(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=le.getTransfer(w.colorSpace)!==de,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,d=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,y){v.getRGB(rr,Cl(s)),i.buffers.color.setClear(rr.r,rr.g,rr.b,y,a)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(o,l)},render:x,addToRenderList:m,dispose:_}}function yd(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null);let r=n,a=!1;function o(S,L,I,B,U){let k=!1;const q=u(B,I,L);r!==q&&(r=q,c(r.object)),k=d(S,B,I,U),k&&g(S,B,I,U),U!==null&&t.update(U,s.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,y(S,L,I,B),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,L,I){const B=I.wireframe===!0;let U=i[S.id];U===void 0&&(U={},i[S.id]=U);let k=U[L.id];k===void 0&&(k={},U[L.id]=k);let q=k[B];return q===void 0&&(q=f(l()),k[B]=q),q}function f(S){const L=[],I=[],B=[];for(let U=0;U<e;U++)L[U]=0,I[U]=0,B[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:B,object:S,attributes:{},index:null}}function d(S,L,I,B){const U=r.attributes,k=L.attributes;let q=0;const Y=I.getAttributes();for(const G in Y)if(Y[G].location>=0){const yt=U[G];let wt=k[G];if(wt===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(wt=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(wt=S.instanceColor)),yt===void 0||yt.attribute!==wt||wt&&yt.data!==wt.data)return!0;q++}return r.attributesNum!==q||r.index!==B}function g(S,L,I,B){const U={},k=L.attributes;let q=0;const Y=I.getAttributes();for(const G in Y)if(Y[G].location>=0){let yt=k[G];yt===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(yt=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(yt=S.instanceColor));const wt={};wt.attribute=yt,yt&&yt.data&&(wt.data=yt.data),U[G]=wt,q++}r.attributes=U,r.attributesNum=q,r.index=B}function x(){const S=r.newAttributes;for(let L=0,I=S.length;L<I;L++)S[L]=0}function m(S){p(S,0)}function p(S,L){const I=r.newAttributes,B=r.enabledAttributes,U=r.attributeDivisors;I[S]=1,B[S]===0&&(s.enableVertexAttribArray(S),B[S]=1),U[S]!==L&&(s.vertexAttribDivisor(S,L),U[S]=L)}function _(){const S=r.newAttributes,L=r.enabledAttributes;for(let I=0,B=L.length;I<B;I++)L[I]!==S[I]&&(s.disableVertexAttribArray(I),L[I]=0)}function v(S,L,I,B,U,k,q){q===!0?s.vertexAttribIPointer(S,L,I,U,k):s.vertexAttribPointer(S,L,I,B,U,k)}function y(S,L,I,B){x();const U=B.attributes,k=I.getAttributes(),q=L.defaultAttributeValues;for(const Y in k){const G=k[Y];if(G.location>=0){let ft=U[Y];if(ft===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(ft=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(ft=S.instanceColor)),ft!==void 0){const yt=ft.normalized,wt=ft.itemSize,Vt=t.get(ft);if(Vt===void 0)continue;const te=Vt.buffer,he=Vt.type,Jt=Vt.bytesPerElement,$=he===s.INT||he===s.UNSIGNED_INT||ft.gpuType===1013;if(ft.isInterleavedBufferAttribute){const st=ft.data,Et=st.stride,Ft=ft.offset;if(st.isInstancedInterleavedBuffer){for(let Ct=0;Ct<G.locationSize;Ct++)p(G.location+Ct,st.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Ct=0;Ct<G.locationSize;Ct++)m(G.location+Ct);s.bindBuffer(s.ARRAY_BUFFER,te);for(let Ct=0;Ct<G.locationSize;Ct++)v(G.location+Ct,wt/G.locationSize,he,yt,Et*Jt,(Ft+wt/G.locationSize*Ct)*Jt,$)}else{if(ft.isInstancedBufferAttribute){for(let st=0;st<G.locationSize;st++)p(G.location+st,ft.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let st=0;st<G.locationSize;st++)m(G.location+st);s.bindBuffer(s.ARRAY_BUFFER,te);for(let st=0;st<G.locationSize;st++)v(G.location+st,wt/G.locationSize,he,yt,wt*Jt,wt/G.locationSize*st*Jt,$)}}else if(q!==void 0){const yt=q[Y];if(yt!==void 0)switch(yt.length){case 2:s.vertexAttrib2fv(G.location,yt);break;case 3:s.vertexAttrib3fv(G.location,yt);break;case 4:s.vertexAttrib4fv(G.location,yt);break;default:s.vertexAttrib1fv(G.location,yt)}}}}_()}function w(){C();for(const S in i){const L=i[S];for(const I in L){const B=L[I];for(const U in B)h(B[U].object),delete B[U];delete L[I]}delete i[S]}}function M(S){if(i[S.id]===void 0)return;const L=i[S.id];for(const I in L){const B=L[I];for(const U in B)h(B[U].object),delete B[U];delete L[I]}delete i[S.id]}function E(S){for(const L in i){const I=i[L];if(I[S.id]===void 0)continue;const B=I[S.id];for(const U in B)h(B[U].object),delete B[U];delete I[S.id]}}function C(){b(),a=!0,r!==n&&(r=n,c(r.object))}function b(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Md(s,t,e){let i;function n(c){i=c}function r(c,h){s.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,i,1)}}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Sd(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(E){return!(E!==1023&&i.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const C=E===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==1009&&i.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==1015&&!C)}function l(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,M=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:w,maxSamples:M}}function bd(s){const t=this;let e=null,i=0,n=!1,r=!1;const a=new on,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!n||g===null||g.length===0||r&&!m)r?h(null):c();else{const _=r?0:i,v=_*4;let y=p.clippingState||null;l.value=y,y=h(g,f,v,d);for(let w=0;w!==v;++w)y[w]=e[w];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=d+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=d;v!==x;++v,y+=4)a.copy(u[v]).applyMatrix4(_,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function wd(s){let t=new WeakMap;function e(a,o){return o===303?a.mapping=301:o===304&&(a.mapping=302),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===303||o===304)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Ih(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",n),e(c.texture,a.mapping)}else return null}}return a}function n(a){const o=a.target;o.removeEventListener("dispose",n);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Gn=4,Fo=[.125,.215,.35,.446,.526,.582],hn=20,ra=new Wl,No=new Ot;let aa=null,oa=0,la=0,ha=!1;const ln=(1+Math.sqrt(5))/2,In=1/ln,Oo=[new R(-ln,In,0),new R(ln,In,0),new R(-In,0,ln),new R(In,0,ln),new R(0,ln,-In),new R(0,ln,In),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Td=new R;class Aa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,r={}){const{size:a=256,position:o=Td}=r;aa=this._renderer.getRenderTarget(),oa=this._renderer.getActiveCubeFace(),la=this._renderer.getActiveMipmapLevel(),ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,n,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ko(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(aa,oa,la),this._renderer.xr.enabled=ha,t.scissorTest=!1,ar(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),aa=this._renderer.getRenderTarget(),oa=this._renderer.getActiveCubeFace(),la=this._renderer.getActiveMipmapLevel(),ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:un,depthBuffer:!1},n=Bo(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bo(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ed(r)),this._blurMaterial=Ad(r,t,e)}return n}_compileMaterial(t){const e=new Re(this._lodPlanes[0],t);this._renderer.compile(e,ra)}_sceneToCubeUV(t,e,i,n,r){const l=new Ue(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(No),u.toneMapping=0,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null));const x=new Ps({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),m=new Re(new Be,x);let p=!1;const _=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,p=!0):(x.color.copy(No),p=!0);for(let v=0;v<6;v++){const y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));const w=this._cubeSize;ar(n,y*w,v>2?w:0,w,w),u.setRenderTarget(n),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=_}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===301||t.mapping===302;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=ko()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zo());const r=n?this._cubemapMaterial:this._equirectMaterial,a=new Re(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;ar(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,ra)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let r=1;r<n;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Oo[(n-r-1)%Oo.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,n,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",r),this._halfBlur(a,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Re(this._lodPlanes[n],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*hn-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):hn;m>hn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hn}`);const p=[];let _=0;for(let E=0;E<hn;++E){const C=E/x,b=Math.exp(-C*C/2);p.push(b),E===0?_+=b:E<m&&(_+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/_;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;const y=this._sizeLods[n],w=3*y*(n>v-Gn?n-v+Gn:0),M=4*(this._cubeSize-y);ar(e,w,M,3*y,2*y),l.setRenderTarget(e),l.render(u,ra)}}function Ed(s){const t=[],e=[],i=[];let n=s;const r=s-Gn+1+Fo.length;for(let a=0;a<r;a++){const o=Math.pow(2,n);e.push(o);let l=1/o;a>s-Gn?l=Fo[a-s+Gn-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*d),v=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let M=0;M<d;M++){const E=M%3*2/3-1,C=M>2?0:-1,b=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];_.set(b,x*g*M),v.set(f,m*g*M);const S=[M,M,M,M,M,M];y.set(S,p*g*M)}const w=new Pe;w.setAttribute("position",new ke(_,x)),w.setAttribute("uv",new ke(v,m)),w.setAttribute("faceIndex",new ke(y,p)),t.push(w),n>Gn&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Bo(s,t,e){const i=new Ii(s,t,e);return i.texture.mapping=306,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ar(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function Ad(s,t,e){const i=new Float32Array(hn),n=new R(0,1,0);return new ci({name:"SphericalGaussianBlur",defines:{n:hn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Xa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );

				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function zo(){return new ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ko(){return new ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Xa(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;


		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx;

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0;

			} else if ( face == 2.0 ) {

				direction.x *= -1.0;

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0;

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0;

			} else if ( face == 5.0 ) {

				direction.z *= -1.0;

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Rd(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===303||l===304,h=l===301||l===302;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Aa(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&n(d)?(e===null&&(e=new Aa(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function n(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Cd(s){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&bs("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Pd(s,t,e,i){const n={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete n[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return n[f.id]===!0||(f.addEventListener("dispose",a),n[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],s.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,g=u.attributes.position;let x=0;if(d!==null){const _=d.array;x=d.version;for(let v=0,y=_.length;v<y;v+=3){const w=_[v+0],M=_[v+1],E=_[v+2];f.push(w,M,M,E,E,w)}}else if(g!==void 0){const _=g.array;x=g.version;for(let v=0,y=_.length/3-1;v<y;v+=3){const w=v+0,M=v+1,E=v+2;f.push(w,M,M,E,E,w)}}else return;const m=new(bl(f)?Rl:Al)(f,1);m.version=x;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Ld(s,t,e){let i;function n(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){s.drawElements(i,d,r,f*a),e.update(d,i,1)}function c(f,d,g){g!==0&&(s.drawElementsInstanced(i,d,r,f*a,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*x[_];e.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Dd(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Id(s,t,e){const i=new WeakMap,n=new ae;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(o);if(f===void 0||f.count!==u){let S=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",S)};var d=S;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),x===!0&&(y=2),m===!0&&(y=3);let w=o.attributes.position.count*y,M=1;w>t.maxTextureSize&&(M=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const E=new Float32Array(w*M*4*u),C=new wl(E,w,M,u);C.type=1015,C.needsUpdate=!0;const b=y*4;for(let L=0;L<u;L++){const I=p[L],B=_[L],U=v[L],k=w*M*4*L;for(let q=0;q<I.count;q++){const Y=q*b;g===!0&&(n.fromBufferAttribute(I,q),E[k+Y+0]=n.x,E[k+Y+1]=n.y,E[k+Y+2]=n.z,E[k+Y+3]=0),x===!0&&(n.fromBufferAttribute(B,q),E[k+Y+4]=n.x,E[k+Y+5]=n.y,E[k+Y+6]=n.z,E[k+Y+7]=0),m===!0&&(n.fromBufferAttribute(U,q),E[k+Y+8]=n.x,E[k+Y+9]=n.y,E[k+Y+10]=n.z,E[k+Y+11]=U.itemSize===4?n.w:1)}}f={count:u,texture:C,size:new it(w,M)},i.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Ud(s,t,e,i){let n=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;n.get(f)!==c&&(f.update(),n.set(f,c))}return u}function a(){n=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const Xl=new ze,Go=new Ul(1,1),Yl=new wl,$l=new gh,jl=new Pl,Vo=[],Ho=[],Wo=new Float32Array(16),qo=new Float32Array(9),Xo=new Float32Array(4);function Kn(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let r=Vo[n];if(r===void 0&&(r=new Float32Array(n),Vo[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Fe(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ne(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function wr(s,t){let e=Ho[t];e===void 0&&(e=new Int32Array(t),Ho[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Fd(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Nd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;s.uniform2fv(this.addr,t),Ne(e,t)}}function Od(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;s.uniform3fv(this.addr,t),Ne(e,t)}}function Bd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;s.uniform4fv(this.addr,t),Ne(e,t)}}function zd(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Fe(e,i))return;Xo.set(i),s.uniformMatrix2fv(this.addr,!1,Xo),Ne(e,i)}}function kd(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Fe(e,i))return;qo.set(i),s.uniformMatrix3fv(this.addr,!1,qo),Ne(e,i)}}function Gd(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Fe(e,i))return;Wo.set(i),s.uniformMatrix4fv(this.addr,!1,Wo),Ne(e,i)}}function Vd(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Hd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;s.uniform2iv(this.addr,t),Ne(e,t)}}function Wd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;s.uniform3iv(this.addr,t),Ne(e,t)}}function qd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;s.uniform4iv(this.addr,t),Ne(e,t)}}function Xd(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Yd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;s.uniform2uiv(this.addr,t),Ne(e,t)}}function $d(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;s.uniform3uiv(this.addr,t),Ne(e,t)}}function jd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;s.uniform4uiv(this.addr,t),Ne(e,t)}}function Zd(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(Go.compareFunction=515,r=Go):r=Xl,e.setTexture2D(t||r,n)}function Jd(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||$l,n)}function Kd(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||jl,n)}function Qd(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Yl,n)}function tp(s){switch(s){case 5126:return Fd;case 35664:return Nd;case 35665:return Od;case 35666:return Bd;case 35674:return zd;case 35675:return kd;case 35676:return Gd;case 5124:case 35670:return Vd;case 35667:case 35671:return Hd;case 35668:case 35672:return Wd;case 35669:case 35673:return qd;case 5125:return Xd;case 36294:return Yd;case 36295:return $d;case 36296:return jd;case 35678:case 36198:case 36298:case 36306:case 35682:return Zd;case 35679:case 36299:case 36307:return Jd;case 35680:case 36300:case 36308:case 36293:return Kd;case 36289:case 36303:case 36311:case 36292:return Qd}}function ep(s,t){s.uniform1fv(this.addr,t)}function ip(s,t){const e=Kn(t,this.size,2);s.uniform2fv(this.addr,e)}function np(s,t){const e=Kn(t,this.size,3);s.uniform3fv(this.addr,e)}function sp(s,t){const e=Kn(t,this.size,4);s.uniform4fv(this.addr,e)}function rp(s,t){const e=Kn(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function ap(s,t){const e=Kn(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function op(s,t){const e=Kn(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function lp(s,t){s.uniform1iv(this.addr,t)}function hp(s,t){s.uniform2iv(this.addr,t)}function cp(s,t){s.uniform3iv(this.addr,t)}function up(s,t){s.uniform4iv(this.addr,t)}function fp(s,t){s.uniform1uiv(this.addr,t)}function dp(s,t){s.uniform2uiv(this.addr,t)}function pp(s,t){s.uniform3uiv(this.addr,t)}function mp(s,t){s.uniform4uiv(this.addr,t)}function gp(s,t,e){const i=this.cache,n=t.length,r=wr(e,n);Fe(i,r)||(s.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||Xl,r[a])}function _p(s,t,e){const i=this.cache,n=t.length,r=wr(e,n);Fe(i,r)||(s.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||$l,r[a])}function vp(s,t,e){const i=this.cache,n=t.length,r=wr(e,n);Fe(i,r)||(s.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||jl,r[a])}function xp(s,t,e){const i=this.cache,n=t.length,r=wr(e,n);Fe(i,r)||(s.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Yl,r[a])}function yp(s){switch(s){case 5126:return ep;case 35664:return ip;case 35665:return np;case 35666:return sp;case 35674:return rp;case 35675:return ap;case 35676:return op;case 5124:case 35670:return lp;case 35667:case 35671:return hp;case 35668:case 35672:return cp;case 35669:case 35673:return up;case 5125:return fp;case 36294:return dp;case 36295:return pp;case 36296:return mp;case 35678:case 36198:case 36298:case 36306:case 35682:return gp;case 35679:case 36299:case 36307:return _p;case 35680:case 36300:case 36308:case 36293:return vp;case 36289:case 36303:case 36311:case 36292:return xp}}class Mp{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=tp(e.type)}}class Sp{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yp(e.type)}}class bp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.setValue(t,e[o.id],i)}}}const ca=/(\w+)(\])?(\[|\.)?/g;function Yo(s,t){s.seq.push(t),s.map[t.id]=t}function wp(s,t,e){const i=s.name,n=i.length;for(ca.lastIndex=0;;){const r=ca.exec(i),a=ca.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Yo(e,c===void 0?new Mp(o,s,t):new Sp(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new bp(o),Yo(e,u)),e=u}}}class fr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const r=t.getActiveUniform(e,n),a=t.getUniformLocation(e,r.name);wp(r,a,this)}}setValue(t,e,i,n){const r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,r=t.length;n!==r;++n){const a=t[n];a.id in e&&i.push(a)}return i}}function $o(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const Tp=37297;let Ep=0;function Ap(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const jo=new Yt;function Rp(s){le._getMatrix(jo,le.workingColorSpace,s);const t=`mat3( ${jo.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(s)){case mr:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Zo(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ap(s.getShaderSource(t),o)}else return r}function Cp(s,t){const e=Rp(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Pp(s,t){let e;switch(t){case 1:e="Linear";break;case 2:e="Reinhard";break;case 3:e="Cineon";break;case 4:e="ACESFilmic";break;case 6:e="AgX";break;case 7:e="Neutral";break;case 5:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const or=new R;function Lp(){le.getLuminanceCoefficients(or);const s=or.x.toFixed(4),t=or.y.toFixed(4),e=or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dp(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_s).join(`
`)}function Ip(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Up(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const r=s.getActiveAttrib(t,n),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function _s(s){return s!==""}function Jo(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ko(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Fp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ra(s){return s.replace(Fp,Op)}const Np=new Map;function Op(s,t){let e=jt[t];if(e===void 0){const i=Np.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ra(e)}const Bp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qo(s){return s.replace(Bp,zp)}function zp(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function tl(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function kp(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===1?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===2?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===3&&(t="SHADOWMAP_TYPE_VSM"),t}function Gp(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case 301:case 302:t="ENVMAP_TYPE_CUBE";break;case 306:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Vp(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case 302:t="ENVMAP_MODE_REFRACTION";break}return t}function Hp(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case 0:t="ENVMAP_BLENDING_MULTIPLY";break;case 1:t="ENVMAP_BLENDING_MIX";break;case 2:t="ENVMAP_BLENDING_ADD";break}return t}function Wp(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function qp(s,t,e,i){const n=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=kp(e),c=Gp(e),h=Vp(e),u=Hp(e),f=Wp(e),d=Dp(e),g=Ip(r),x=n.createProgram();let m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_s).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_s).join(`
`),p.length>0&&(p+=`
`)):(m=[tl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_s).join(`
`),p=[tl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?jt.tonemapping_pars_fragment:"",e.toneMapping!==0?Pp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Cp("linearToOutputTexel",e.outputColorSpace),Lp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_s).join(`
`)),a=Ra(a),a=Jo(a,e),a=Ko(a,e),o=Ra(o),o=Jo(o,e),o=Ko(o,e),a=Qo(a),o=Qo(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===to?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===to?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=_+m+a,y=_+p+o,w=$o(n,n.VERTEX_SHADER,v),M=$o(n,n.FRAGMENT_SHADER,y);n.attachShader(x,w),n.attachShader(x,M),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function E(L){if(s.debug.checkShaderErrors){const I=n.getProgramInfoLog(x)||"",B=n.getShaderInfoLog(w)||"",U=n.getShaderInfoLog(M)||"",k=I.trim(),q=B.trim(),Y=U.trim();let G=!0,ft=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,x,w,M);else{const yt=Zo(n,w,"vertex"),wt=Zo(n,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+yt+`
`+wt)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(q===""||Y==="")&&(ft=!1);ft&&(L.diagnostics={runnable:G,programLog:k,vertexShader:{log:q,prefix:m},fragmentShader:{log:Y,prefix:p}})}n.deleteShader(w),n.deleteShader(M),C=new fr(n,x),b=Up(n,x)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=n.getProgramParameter(x,Tp)),S},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ep++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=M,this}let Xp=0;class Yp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new $p(t),e.set(t,i)),i}}class $p{constructor(t){this.id=Xp++,this.code=t,this.usedTimes=0}}function jp(s,t,e,i,n,r,a){const o=new Ua,l=new Yp,c=new Set,h=[],u=n.logarithmicDepthBuffer,f=n.vertexTextures;let d=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,L,I,B){const U=I.fog,k=B.geometry,q=b.isMeshStandardMaterial?I.environment:null,Y=(b.isMeshStandardMaterial?e:t).get(b.envMap||q),G=Y&&Y.mapping===306?Y.image.height:null,ft=g[b.type];b.precision!==null&&(d=n.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const yt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,wt=yt!==void 0?yt.length:0;let Vt=0;k.morphAttributes.position!==void 0&&(Vt=1),k.morphAttributes.normal!==void 0&&(Vt=2),k.morphAttributes.color!==void 0&&(Vt=3);let te,he,Jt,$;if(ft){const ue=_i[ft];te=ue.vertexShader,he=ue.fragmentShader}else te=b.vertexShader,he=b.fragmentShader,l.update(b),Jt=l.getVertexShaderID(b),$=l.getFragmentShaderID(b);const st=s.getRenderTarget(),Et=s.state.buffers.depth.getReversed(),Ft=B.isInstancedMesh===!0,Ct=B.isBatchedMesh===!0,ee=!!b.map,_e=!!b.matcap,D=!!Y,nt=!!b.aoMap,Q=!!b.lightMap,Z=!!b.bumpMap,j=!!b.normalMap,dt=!!b.displacementMap,at=!!b.emissiveMap,pt=!!b.metalnessMap,Wt=!!b.roughnessMap,Ht=b.anisotropy>0,P=b.clearcoat>0,T=b.dispersion>0,z=b.iridescence>0,W=b.sheen>0,et=b.transmission>0,X=Ht&&!!b.anisotropyMap,It=P&&!!b.clearcoatMap,ut=P&&!!b.clearcoatNormalMap,Pt=P&&!!b.clearcoatRoughnessMap,Lt=z&&!!b.iridescenceMap,ot=z&&!!b.iridescenceThicknessMap,St=W&&!!b.sheenColorMap,kt=W&&!!b.sheenRoughnessMap,Ut=!!b.specularMap,xt=!!b.specularColorMap,Xt=!!b.specularIntensityMap,F=et&&!!b.transmissionMap,ct=et&&!!b.thicknessMap,mt=!!b.gradientMap,At=!!b.alphaMap,lt=b.alphaTest>0,tt=!!b.alphaHash,Dt=!!b.extensions;let qt=0;b.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(qt=s.toneMapping);const ve={shaderID:ft,shaderType:b.type,shaderName:b.name,vertexShader:te,fragmentShader:he,defines:b.defines,customVertexShaderID:Jt,customFragmentShaderID:$,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Ct,batchingColor:Ct&&B._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&B.instanceColor!==null,instancingMorph:Ft&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:st===null?s.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:un,alphaToCoverage:!!b.alphaToCoverage,map:ee,matcap:_e,envMap:D,envMapMode:D&&Y.mapping,envMapCubeUVHeight:G,aoMap:nt,lightMap:Q,bumpMap:Z,normalMap:j,displacementMap:f&&dt,emissiveMap:at,normalMapObjectSpace:j&&b.normalMapType===1,normalMapTangentSpace:j&&b.normalMapType===0,metalnessMap:pt,roughnessMap:Wt,anisotropy:Ht,anisotropyMap:X,clearcoat:P,clearcoatMap:It,clearcoatNormalMap:ut,clearcoatRoughnessMap:Pt,dispersion:T,iridescence:z,iridescenceMap:Lt,iridescenceThicknessMap:ot,sheen:W,sheenColorMap:St,sheenRoughnessMap:kt,specularMap:Ut,specularColorMap:xt,specularIntensityMap:Xt,transmission:et,transmissionMap:F,thicknessMap:ct,gradientMap:mt,opaque:b.transparent===!1&&b.blending===1&&b.alphaToCoverage===!1,alphaMap:At,alphaTest:lt,alphaHash:tt,combine:b.combine,mapUv:ee&&x(b.map.channel),aoMapUv:nt&&x(b.aoMap.channel),lightMapUv:Q&&x(b.lightMap.channel),bumpMapUv:Z&&x(b.bumpMap.channel),normalMapUv:j&&x(b.normalMap.channel),displacementMapUv:dt&&x(b.displacementMap.channel),emissiveMapUv:at&&x(b.emissiveMap.channel),metalnessMapUv:pt&&x(b.metalnessMap.channel),roughnessMapUv:Wt&&x(b.roughnessMap.channel),anisotropyMapUv:X&&x(b.anisotropyMap.channel),clearcoatMapUv:It&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ut&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:St&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:kt&&x(b.sheenRoughnessMap.channel),specularMapUv:Ut&&x(b.specularMap.channel),specularColorMapUv:xt&&x(b.specularColorMap.channel),specularIntensityMapUv:Xt&&x(b.specularIntensityMap.channel),transmissionMapUv:F&&x(b.transmissionMap.channel),thicknessMapUv:ct&&x(b.thicknessMap.channel),alphaMapUv:At&&x(b.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(j||Ht),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!k.attributes.uv&&(ee||At),fog:!!U,useFog:b.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Et,skinning:B.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Vt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:qt,decodeVideoTexture:ee&&b.map.isVideoTexture===!0&&le.getTransfer(b.map.colorSpace)===de,decodeVideoTextureEmissive:at&&b.emissiveMap.isVideoTexture===!0&&le.getTransfer(b.emissiveMap.colorSpace)===de,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===2,flipSided:b.side===1,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Dt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&b.extensions.multiDraw===!0||Ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ve.vertexUv1s=c.has(1),ve.vertexUv2s=c.has(2),ve.vertexUv3s=c.has(3),c.clear(),ve}function p(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const L in b.defines)S.push(L),S.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(_(S,b),v(S,b),S.push(s.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function _(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function v(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){const S=g[b.type];let L;if(S){const I=_i[S];L=Ch.clone(I.uniforms)}else L=b.uniforms;return L}function w(b,S){let L;for(let I=0,B=h.length;I<B;I++){const U=h[I];if(U.cacheKey===S){L=U,++L.usedTimes;break}}return L===void 0&&(L=new qp(s,S,b,r),h.push(L)),L}function M(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function E(b){l.remove(b)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:w,releaseProgram:M,releaseShaderCache:E,programs:h,dispose:C}}function Zp(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Jp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function el(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function il(){const s=[];let t=0;const e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u,f,d,g,x,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,f,d,g,x,m){const p=a(u,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?n.push(p):e.push(p)}function l(u,f,d,g,x,m){const p=a(u,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?n.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Jp),i.length>1&&i.sort(f||el),n.length>1&&n.sort(f||el)}function h(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:o,unshift:l,finish:h,sort:c}}function Kp(){let s=new WeakMap;function t(i,n){const r=s.get(i);let a;return r===void 0?(a=new il,s.set(i,[a])):n>=r.length?(a=new il,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Qp(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Ot};break;case"SpotLight":e={position:new R,direction:new R,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new R,halfWidth:new R,halfHeight:new R};break}return s[t.id]=e,e}}}function t0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let e0=0;function i0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function n0(s){const t=new Qp,e=t0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new R);const n=new R,r=new Kt,a=new Kt;function o(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,_=0,v=0,y=0,w=0,M=0,E=0;c.sort(i0);for(let b=0,S=c.length;b<S;b++){const L=c[b],I=L.color,B=L.intensity,U=L.distance,k=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=I.r*B,u+=I.g*B,f+=I.b*B;else if(L.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(L.sh.coefficients[q],B);E++}else if(L.isDirectionalLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Y=L.shadow,G=e.get(L);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,i.directionalShadow[d]=G,i.directionalShadowMap[d]=k,i.directionalShadowMatrix[d]=L.shadow.matrix,_++}i.directional[d]=q,d++}else if(L.isSpotLight){const q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(I).multiplyScalar(B),q.distance=U,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,i.spot[x]=q;const Y=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,Y.updateMatrices(L),L.castShadow&&M++),i.spotLightMatrix[x]=Y.matrix,L.castShadow){const G=e.get(L);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=k,y++}x++}else if(L.isRectAreaLight){const q=t.get(L);q.color.copy(I).multiplyScalar(B),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=q,m++}else if(L.isPointLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){const Y=L.shadow,G=e.get(L);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,G.shadowCameraNear=Y.camera.near,G.shadowCameraFar=Y.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=L.shadow.matrix,v++}i.point[g]=q,g++}else if(L.isHemisphereLight){const q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(B),q.groundColor.copy(L.groundColor).multiplyScalar(B),i.hemi[p]=q,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const C=i.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==v||C.numSpotShadows!==y||C.numSpotMaps!==w||C.numLightProbes!==E)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+w-M,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=E,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=v,C.numSpotShadows=y,C.numSpotMaps=w,C.numLightProbes=E,i.version=e0++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){const v=c[p];if(v.isDirectionalLight){const y=i.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),u++}else if(v.isSpotLight){const y=i.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),d++}else if(v.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){const y=i.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){const y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function nl(s){const t=new n0(s),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function s0(s){let t=new WeakMap;function e(n,r=0){const a=t.get(n);let o;return a===void 0?(o=new nl(s),t.set(n,[o])):r>=a.length?(o=new nl(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const r0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function o0(s,t,e){let i=new Na;const n=new it,r=new it,a=new ae,o=new Sc({depthPacking:3201}),l=new bc,c={},h=e.maxTextureSize,u={0:1,1:0,2:2},f=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:r0,fragmentShader:a0}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Pe;g.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Re(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let p=this.type;this.render=function(M,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;const b=s.getRenderTarget(),S=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),I=s.state;I.setBlending(0),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const B=p!==3&&this.type===3,U=p===3&&this.type!==3;for(let k=0,q=M.length;k<q;k++){const Y=M[k],G=Y.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);const ft=G.getFrameExtents();if(n.multiply(ft),r.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/ft.x),n.x=r.x*ft.x,G.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/ft.y),n.y=r.y*ft.y,G.mapSize.y=r.y)),G.map===null||B===!0||U===!0){const wt=this.type!==3?{minFilter:1003,magFilter:1003}:{};G.map!==null&&G.map.dispose(),G.map=new Ii(n.x,n.y,wt),G.map.texture.name=Y.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const yt=G.getViewportCount();for(let wt=0;wt<yt;wt++){const Vt=G.getViewport(wt);a.set(r.x*Vt.x,r.y*Vt.y,r.x*Vt.z,r.y*Vt.w),I.viewport(a),G.updateMatrices(Y,wt),i=G.getFrustum(),y(E,C,G.camera,Y,this.type)}G.isPointLightShadow!==!0&&this.type===3&&_(G,C),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(b,S,L)};function _(M,E){const C=t.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Ii(n.x,n.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(E,null,C,f,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(E,null,C,d,x,null)}function v(M,E,C,b){let S=null;const L=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)S=L;else if(S=C.isPointLight===!0?l:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const I=S.uuid,B=E.uuid;let U=c[I];U===void 0&&(U={},c[I]=U);let k=U[B];k===void 0&&(k=S.clone(),U[B]=k,E.addEventListener("dispose",w)),S=k}if(S.visible=E.visible,S.wireframe=E.wireframe,b===3?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:u[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const I=s.properties.get(S);I.light=C}return S}function y(M,E,C,b,S){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&S===3)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);const B=t.update(M),U=M.material;if(Array.isArray(U)){const k=B.groups;for(let q=0,Y=k.length;q<Y;q++){const G=k[q],ft=U[G.materialIndex];if(ft&&ft.visible){const yt=v(M,ft,b,S);M.onBeforeShadow(s,M,E,C,B,yt,G),s.renderBufferDirect(C,null,B,yt,M,G),M.onAfterShadow(s,M,E,C,B,yt,G)}}}else if(U.visible){const k=v(M,U,b,S);M.onBeforeShadow(s,M,E,C,B,k,null),s.renderBufferDirect(C,null,B,k,M,null),M.onAfterShadow(s,M,E,C,B,k,null)}}const I=M.children;for(let B=0,U=I.length;B<U;B++)y(I[B],E,C,b,S)}function w(M){M.target.removeEventListener("dispose",w);for(const C in c){const b=c[C],S=M.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const l0={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function h0(s,t){function e(){let F=!1;const ct=new ae;let mt=null;const At=new ae(0,0,0,0);return{setMask:function(lt){mt!==lt&&!F&&(s.colorMask(lt,lt,lt,lt),mt=lt)},setLocked:function(lt){F=lt},setClear:function(lt,tt,Dt,qt,ve){ve===!0&&(lt*=qt,tt*=qt,Dt*=qt),ct.set(lt,tt,Dt,qt),At.equals(ct)===!1&&(s.clearColor(lt,tt,Dt,qt),At.copy(ct))},reset:function(){F=!1,mt=null,At.set(-1,0,0,0)}}}function i(){let F=!1,ct=!1,mt=null,At=null,lt=null;return{setReversed:function(tt){if(ct!==tt){const Dt=t.get("EXT_clip_control");tt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),ct=tt;const qt=lt;lt=null,this.setClear(qt)}},getReversed:function(){return ct},setTest:function(tt){tt?st(s.DEPTH_TEST):Et(s.DEPTH_TEST)},setMask:function(tt){mt!==tt&&!F&&(s.depthMask(tt),mt=tt)},setFunc:function(tt){if(ct&&(tt=l0[tt]),At!==tt){switch(tt){case 0:s.depthFunc(s.NEVER);break;case 1:s.depthFunc(s.ALWAYS);break;case 2:s.depthFunc(s.LESS);break;case 3:s.depthFunc(s.LEQUAL);break;case 4:s.depthFunc(s.EQUAL);break;case 5:s.depthFunc(s.GEQUAL);break;case 6:s.depthFunc(s.GREATER);break;case 7:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}At=tt}},setLocked:function(tt){F=tt},setClear:function(tt){lt!==tt&&(ct&&(tt=1-tt),s.clearDepth(tt),lt=tt)},reset:function(){F=!1,mt=null,At=null,lt=null,ct=!1}}}function n(){let F=!1,ct=null,mt=null,At=null,lt=null,tt=null,Dt=null,qt=null,ve=null;return{setTest:function(ue){F||(ue?st(s.STENCIL_TEST):Et(s.STENCIL_TEST))},setMask:function(ue){ct!==ue&&!F&&(s.stencilMask(ue),ct=ue)},setFunc:function(ue,Mi,pi){(mt!==ue||At!==Mi||lt!==pi)&&(s.stencilFunc(ue,Mi,pi),mt=ue,At=Mi,lt=pi)},setOp:function(ue,Mi,pi){(tt!==ue||Dt!==Mi||qt!==pi)&&(s.stencilOp(ue,Mi,pi),tt=ue,Dt=Mi,qt=pi)},setLocked:function(ue){F=ue},setClear:function(ue){ve!==ue&&(s.clearStencil(ue),ve=ue)},reset:function(){F=!1,ct=null,mt=null,At=null,lt=null,tt=null,Dt=null,qt=null,ve=null}}}const r=new e,a=new i,o=new n,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,_=null,v=null,y=null,w=null,M=null,E=new Ot(0,0,0),C=0,b=!1,S=null,L=null,I=null,B=null,U=null;const k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,Y=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(G)[1]),q=Y>=1):G.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),q=Y>=2);let ft=null,yt={};const wt=s.getParameter(s.SCISSOR_BOX),Vt=s.getParameter(s.VIEWPORT),te=new ae().fromArray(wt),he=new ae().fromArray(Vt);function Jt(F,ct,mt,At){const lt=new Uint8Array(4),tt=s.createTexture();s.bindTexture(F,tt),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Dt=0;Dt<mt;Dt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(ct,0,s.RGBA,1,1,At,0,s.RGBA,s.UNSIGNED_BYTE,lt):s.texImage2D(ct+Dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,lt);return tt}const $={};$[s.TEXTURE_2D]=Jt(s.TEXTURE_2D,s.TEXTURE_2D,1),$[s.TEXTURE_CUBE_MAP]=Jt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[s.TEXTURE_2D_ARRAY]=Jt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),$[s.TEXTURE_3D]=Jt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(s.DEPTH_TEST),a.setFunc(3),Z(!1),j(1),st(s.CULL_FACE),nt(0);function st(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function Et(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function Ft(F,ct){return u[F]!==ct?(s.bindFramebuffer(F,ct),u[F]=ct,F===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ct),F===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ct),!0):!1}function Ct(F,ct){let mt=d,At=!1;if(F){mt=f.get(ct),mt===void 0&&(mt=[],f.set(ct,mt));const lt=F.textures;if(mt.length!==lt.length||mt[0]!==s.COLOR_ATTACHMENT0){for(let tt=0,Dt=lt.length;tt<Dt;tt++)mt[tt]=s.COLOR_ATTACHMENT0+tt;mt.length=lt.length,At=!0}}else mt[0]!==s.BACK&&(mt[0]=s.BACK,At=!0);At&&s.drawBuffers(mt)}function ee(F){return g!==F?(s.useProgram(F),g=F,!0):!1}const _e={100:s.FUNC_ADD,101:s.FUNC_SUBTRACT,102:s.FUNC_REVERSE_SUBTRACT};_e[103]=s.MIN,_e[104]=s.MAX;const D={200:s.ZERO,201:s.ONE,202:s.SRC_COLOR,204:s.SRC_ALPHA,210:s.SRC_ALPHA_SATURATE,208:s.DST_COLOR,206:s.DST_ALPHA,203:s.ONE_MINUS_SRC_COLOR,205:s.ONE_MINUS_SRC_ALPHA,209:s.ONE_MINUS_DST_COLOR,207:s.ONE_MINUS_DST_ALPHA,211:s.CONSTANT_COLOR,212:s.ONE_MINUS_CONSTANT_COLOR,213:s.CONSTANT_ALPHA,214:s.ONE_MINUS_CONSTANT_ALPHA};function nt(F,ct,mt,At,lt,tt,Dt,qt,ve,ue){if(F===0){x===!0&&(Et(s.BLEND),x=!1);return}if(x===!1&&(st(s.BLEND),x=!0),F!==5){if(F!==m||ue!==b){if((p!==100||y!==100)&&(s.blendEquation(s.FUNC_ADD),p=100,y=100),ue)switch(F){case 1:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.ONE,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case 1:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case 3:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}_=null,v=null,w=null,M=null,E.set(0,0,0),C=0,m=F,b=ue}return}lt=lt||ct,tt=tt||mt,Dt=Dt||At,(ct!==p||lt!==y)&&(s.blendEquationSeparate(_e[ct],_e[lt]),p=ct,y=lt),(mt!==_||At!==v||tt!==w||Dt!==M)&&(s.blendFuncSeparate(D[mt],D[At],D[tt],D[Dt]),_=mt,v=At,w=tt,M=Dt),(qt.equals(E)===!1||ve!==C)&&(s.blendColor(qt.r,qt.g,qt.b,ve),E.copy(qt),C=ve),m=F,b=!1}function Q(F,ct){F.side===2?Et(s.CULL_FACE):st(s.CULL_FACE);let mt=F.side===1;ct&&(mt=!mt),Z(mt),F.blending===1&&F.transparent===!1?nt(0):nt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const At=F.stencilWrite;o.setTest(At),At&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),at(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?st(s.SAMPLE_ALPHA_TO_COVERAGE):Et(s.SAMPLE_ALPHA_TO_COVERAGE)}function Z(F){S!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),S=F)}function j(F){F!==0?(st(s.CULL_FACE),F!==L&&(F===1?s.cullFace(s.BACK):F===2?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Et(s.CULL_FACE),L=F}function dt(F){F!==I&&(q&&s.lineWidth(F),I=F)}function at(F,ct,mt){F?(st(s.POLYGON_OFFSET_FILL),(B!==ct||U!==mt)&&(s.polygonOffset(ct,mt),B=ct,U=mt)):Et(s.POLYGON_OFFSET_FILL)}function pt(F){F?st(s.SCISSOR_TEST):Et(s.SCISSOR_TEST)}function Wt(F){F===void 0&&(F=s.TEXTURE0+k-1),ft!==F&&(s.activeTexture(F),ft=F)}function Ht(F,ct,mt){mt===void 0&&(ft===null?mt=s.TEXTURE0+k-1:mt=ft);let At=yt[mt];At===void 0&&(At={type:void 0,texture:void 0},yt[mt]=At),(At.type!==F||At.texture!==ct)&&(ft!==mt&&(s.activeTexture(mt),ft=mt),s.bindTexture(F,ct||$[F]),At.type=F,At.texture=ct)}function P(){const F=yt[ft];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function T(){try{s.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function z(){try{s.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function W(){try{s.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{s.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{s.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function It(){try{s.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ut(){try{s.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pt(){try{s.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{s.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(){try{s.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function St(F){te.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),te.copy(F))}function kt(F){he.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),he.copy(F))}function Ut(F,ct){let mt=c.get(ct);mt===void 0&&(mt=new WeakMap,c.set(ct,mt));let At=mt.get(F);At===void 0&&(At=s.getUniformBlockIndex(ct,F.name),mt.set(F,At))}function xt(F,ct){const At=c.get(ct).get(F);l.get(ct)!==At&&(s.uniformBlockBinding(ct,At,F.__bindingPointIndex),l.set(ct,At))}function Xt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ft=null,yt={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,_=null,v=null,y=null,w=null,M=null,E=new Ot(0,0,0),C=0,b=!1,S=null,L=null,I=null,B=null,U=null,te.set(0,0,s.canvas.width,s.canvas.height),he.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:Et,bindFramebuffer:Ft,drawBuffers:Ct,useProgram:ee,setBlending:nt,setMaterial:Q,setFlipSided:Z,setCullFace:j,setLineWidth:dt,setPolygonOffset:at,setScissorTest:pt,activeTexture:Wt,bindTexture:Ht,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:z,texImage2D:Lt,texImage3D:ot,updateUBOMapping:Ut,uniformBlockBinding:xt,texStorage2D:ut,texStorage3D:Pt,texSubImage2D:W,texSubImage3D:et,compressedTexSubImage2D:X,compressedTexSubImage3D:It,scissor:St,viewport:kt,reset:Xt}}function c0(s,t,e,i,n,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return d?new OffscreenCanvas(P,T):Ss("canvas")}function x(P,T,z){let W=1;const et=Ht(P);if((et.width>z||et.height>z)&&(W=z/Math.max(et.width,et.height)),W<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const X=Math.floor(W*et.width),It=Math.floor(W*et.height);u===void 0&&(u=g(X,It));const ut=T?g(X,It):u;return ut.width=X,ut.height=It,ut.getContext("2d").drawImage(P,0,0,X,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+X+"x"+It+")."),ut}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){s.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(P,T,z,W,et=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let X=T;if(T===s.RED&&(z===s.FLOAT&&(X=s.R32F),z===s.HALF_FLOAT&&(X=s.R16F),z===s.UNSIGNED_BYTE&&(X=s.R8)),T===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(X=s.R8UI),z===s.UNSIGNED_SHORT&&(X=s.R16UI),z===s.UNSIGNED_INT&&(X=s.R32UI),z===s.BYTE&&(X=s.R8I),z===s.SHORT&&(X=s.R16I),z===s.INT&&(X=s.R32I)),T===s.RG&&(z===s.FLOAT&&(X=s.RG32F),z===s.HALF_FLOAT&&(X=s.RG16F),z===s.UNSIGNED_BYTE&&(X=s.RG8)),T===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(X=s.RG8UI),z===s.UNSIGNED_SHORT&&(X=s.RG16UI),z===s.UNSIGNED_INT&&(X=s.RG32UI),z===s.BYTE&&(X=s.RG8I),z===s.SHORT&&(X=s.RG16I),z===s.INT&&(X=s.RG32I)),T===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(X=s.RGB8UI),z===s.UNSIGNED_SHORT&&(X=s.RGB16UI),z===s.UNSIGNED_INT&&(X=s.RGB32UI),z===s.BYTE&&(X=s.RGB8I),z===s.SHORT&&(X=s.RGB16I),z===s.INT&&(X=s.RGB32I)),T===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),z===s.UNSIGNED_INT&&(X=s.RGBA32UI),z===s.BYTE&&(X=s.RGBA8I),z===s.SHORT&&(X=s.RGBA16I),z===s.INT&&(X=s.RGBA32I)),T===s.RGB&&(z===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&(X=s.R11F_G11F_B10F)),T===s.RGBA){const It=et?mr:le.getTransfer(W);z===s.FLOAT&&(X=s.RGBA32F),z===s.HALF_FLOAT&&(X=s.RGBA16F),z===s.UNSIGNED_BYTE&&(X=It===de?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function y(P,T){let z;return P?T===null||T===1014||T===1020?z=s.DEPTH24_STENCIL8:T===1015?z=s.DEPTH32F_STENCIL8:T===1012&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===1014||T===1020?z=s.DEPTH_COMPONENT24:T===1015?z=s.DEPTH_COMPONENT32F:T===1012&&(z=s.DEPTH_COMPONENT16),z}function w(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==1003&&P.minFilter!==1006?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function M(P){const T=P.target;T.removeEventListener("dispose",M),C(T),T.isVideoTexture&&h.delete(T)}function E(P){const T=P.target;T.removeEventListener("dispose",E),S(T)}function C(P){const T=i.get(P);if(T.__webglInit===void 0)return;const z=P.source,W=f.get(z);if(W){const et=W[T.__cacheKey];et.usedTimes--,et.usedTimes===0&&b(P),Object.keys(W).length===0&&f.delete(z)}i.remove(P)}function b(P){const T=i.get(P);s.deleteTexture(T.__webglTexture);const z=P.source,W=f.get(z);delete W[T.__cacheKey],a.memory.textures--}function S(P){const T=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(T.__webglFramebuffer[W]))for(let et=0;et<T.__webglFramebuffer[W].length;et++)s.deleteFramebuffer(T.__webglFramebuffer[W][et]);else s.deleteFramebuffer(T.__webglFramebuffer[W]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[W])}else{if(Array.isArray(T.__webglFramebuffer))for(let W=0;W<T.__webglFramebuffer.length;W++)s.deleteFramebuffer(T.__webglFramebuffer[W]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let W=0;W<T.__webglColorRenderbuffer.length;W++)T.__webglColorRenderbuffer[W]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[W]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const z=P.textures;for(let W=0,et=z.length;W<et;W++){const X=i.get(z[W]);X.__webglTexture&&(s.deleteTexture(X.__webglTexture),a.memory.textures--),i.remove(z[W])}i.remove(P)}let L=0;function I(){L=0}function B(){const P=L;return P>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+n.maxTextures),L+=1,P}function U(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function k(P,T){const z=i.get(P);if(P.isVideoTexture&&pt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&z.__version!==P.version){const W=P.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(z,P,T);return}}else P.isExternalTexture&&(z.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+T)}function q(P,T){const z=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){$(z,P,T);return}e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+T)}function Y(P,T){const z=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){$(z,P,T);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+T)}function G(P,T){const z=i.get(P);if(P.version>0&&z.__version!==P.version){st(z,P,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+T)}const ft={1e3:s.REPEAT,1001:s.CLAMP_TO_EDGE,1002:s.MIRRORED_REPEAT},yt={1003:s.NEAREST,1004:s.NEAREST_MIPMAP_NEAREST,1005:s.NEAREST_MIPMAP_LINEAR,1006:s.LINEAR,1007:s.LINEAR_MIPMAP_NEAREST,1008:s.LINEAR_MIPMAP_LINEAR},wt={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function Vt(P,T){if(T.type===1015&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===1006||T.magFilter===1007||T.magFilter===1005||T.magFilter===1008||T.minFilter===1006||T.minFilter===1007||T.minFilter===1005||T.minFilter===1008)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,ft[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,ft[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,ft[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,yt[T.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,yt[T.minFilter]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,wt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===1003||T.minFilter!==1005&&T.minFilter!==1008||T.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function te(P,T){let z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",M));const W=T.source;let et=f.get(W);et===void 0&&(et={},f.set(W,et));const X=U(T);if(X!==P.__cacheKey){et[X]===void 0&&(et[X]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),et[X].usedTimes++;const It=et[P.__cacheKey];It!==void 0&&(et[P.__cacheKey].usedTimes--,It.usedTimes===0&&b(T)),P.__cacheKey=X,P.__webglTexture=et[X].texture}return z}function he(P,T,z){return Math.floor(Math.floor(P/z)/T)}function Jt(P,T,z,W){const X=P.updateRanges;if(X.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,z,W,T.data);else{X.sort((ot,St)=>ot.start-St.start);let It=0;for(let ot=1;ot<X.length;ot++){const St=X[It],kt=X[ot],Ut=St.start+St.count,xt=he(kt.start,T.width,4),Xt=he(St.start,T.width,4);kt.start<=Ut+1&&xt===Xt&&he(kt.start+kt.count-1,T.width,4)===xt?St.count=Math.max(St.count,kt.start+kt.count-St.start):(++It,X[It]=kt)}X.length=It+1;const ut=s.getParameter(s.UNPACK_ROW_LENGTH),Pt=s.getParameter(s.UNPACK_SKIP_PIXELS),Lt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let ot=0,St=X.length;ot<St;ot++){const kt=X[ot],Ut=Math.floor(kt.start/4),xt=Math.ceil(kt.count/4),Xt=Ut%T.width,F=Math.floor(Ut/T.width),ct=xt,mt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Xt),s.pixelStorei(s.UNPACK_SKIP_ROWS,F),e.texSubImage2D(s.TEXTURE_2D,0,Xt,F,ct,mt,z,W,T.data)}P.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ut),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Pt),s.pixelStorei(s.UNPACK_SKIP_ROWS,Lt)}}function $(P,T,z){let W=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(W=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(W=s.TEXTURE_3D);const et=te(P,T),X=T.source;e.bindTexture(W,P.__webglTexture,s.TEXTURE0+z);const It=i.get(X);if(X.version!==It.__version||et===!0){e.activeTexture(s.TEXTURE0+z);const ut=le.getPrimaries(le.workingColorSpace),Pt=T.colorSpace===""?null:le.getPrimaries(T.colorSpace),Lt=T.colorSpace===""||ut===Pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let ot=x(T.image,!1,n.maxTextureSize);ot=Wt(T,ot);const St=r.convert(T.format,T.colorSpace),kt=r.convert(T.type);let Ut=v(T.internalFormat,St,kt,T.colorSpace,T.isVideoTexture);Vt(W,T);let xt;const Xt=T.mipmaps,F=T.isVideoTexture!==!0,ct=It.__version===void 0||et===!0,mt=X.dataReady,At=w(T,ot);if(T.isDepthTexture)Ut=y(T.format===1027,T.type),ct&&(F?e.texStorage2D(s.TEXTURE_2D,1,Ut,ot.width,ot.height):e.texImage2D(s.TEXTURE_2D,0,Ut,ot.width,ot.height,0,St,kt,null));else if(T.isDataTexture)if(Xt.length>0){F&&ct&&e.texStorage2D(s.TEXTURE_2D,At,Ut,Xt[0].width,Xt[0].height);for(let lt=0,tt=Xt.length;lt<tt;lt++)xt=Xt[lt],F?mt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,xt.width,xt.height,St,kt,xt.data):e.texImage2D(s.TEXTURE_2D,lt,Ut,xt.width,xt.height,0,St,kt,xt.data);T.generateMipmaps=!1}else F?(ct&&e.texStorage2D(s.TEXTURE_2D,At,Ut,ot.width,ot.height),mt&&Jt(T,ot,St,kt)):e.texImage2D(s.TEXTURE_2D,0,Ut,ot.width,ot.height,0,St,kt,ot.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){F&&ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,At,Ut,Xt[0].width,Xt[0].height,ot.depth);for(let lt=0,tt=Xt.length;lt<tt;lt++)if(xt=Xt[lt],T.format!==1023)if(St!==null)if(F){if(mt)if(T.layerUpdates.size>0){const Dt=Uo(xt.width,xt.height,T.format,T.type);for(const qt of T.layerUpdates){const ve=xt.data.subarray(qt*Dt/xt.data.BYTES_PER_ELEMENT,(qt+1)*Dt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,qt,xt.width,xt.height,1,St,ve)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,xt.width,xt.height,ot.depth,St,xt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,lt,Ut,xt.width,xt.height,ot.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?mt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,xt.width,xt.height,ot.depth,St,kt,xt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,lt,Ut,xt.width,xt.height,ot.depth,0,St,kt,xt.data)}else{F&&ct&&e.texStorage2D(s.TEXTURE_2D,At,Ut,Xt[0].width,Xt[0].height);for(let lt=0,tt=Xt.length;lt<tt;lt++)xt=Xt[lt],T.format!==1023?St!==null?F?mt&&e.compressedTexSubImage2D(s.TEXTURE_2D,lt,0,0,xt.width,xt.height,St,xt.data):e.compressedTexImage2D(s.TEXTURE_2D,lt,Ut,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?mt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,xt.width,xt.height,St,kt,xt.data):e.texImage2D(s.TEXTURE_2D,lt,Ut,xt.width,xt.height,0,St,kt,xt.data)}else if(T.isDataArrayTexture)if(F){if(ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,At,Ut,ot.width,ot.height,ot.depth),mt)if(T.layerUpdates.size>0){const lt=Uo(ot.width,ot.height,T.format,T.type);for(const tt of T.layerUpdates){const Dt=ot.data.subarray(tt*lt/ot.data.BYTES_PER_ELEMENT,(tt+1)*lt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,tt,ot.width,ot.height,1,St,kt,Dt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,St,kt,ot.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ut,ot.width,ot.height,ot.depth,0,St,kt,ot.data);else if(T.isData3DTexture)F?(ct&&e.texStorage3D(s.TEXTURE_3D,At,Ut,ot.width,ot.height,ot.depth),mt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,St,kt,ot.data)):e.texImage3D(s.TEXTURE_3D,0,Ut,ot.width,ot.height,ot.depth,0,St,kt,ot.data);else if(T.isFramebufferTexture){if(ct)if(F)e.texStorage2D(s.TEXTURE_2D,At,Ut,ot.width,ot.height);else{let lt=ot.width,tt=ot.height;for(let Dt=0;Dt<At;Dt++)e.texImage2D(s.TEXTURE_2D,Dt,Ut,lt,tt,0,St,kt,null),lt>>=1,tt>>=1}}else if(Xt.length>0){if(F&&ct){const lt=Ht(Xt[0]);e.texStorage2D(s.TEXTURE_2D,At,Ut,lt.width,lt.height)}for(let lt=0,tt=Xt.length;lt<tt;lt++)xt=Xt[lt],F?mt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,St,kt,xt):e.texImage2D(s.TEXTURE_2D,lt,Ut,St,kt,xt);T.generateMipmaps=!1}else if(F){if(ct){const lt=Ht(ot);e.texStorage2D(s.TEXTURE_2D,At,Ut,lt.width,lt.height)}mt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,St,kt,ot)}else e.texImage2D(s.TEXTURE_2D,0,Ut,St,kt,ot);m(T)&&p(W),It.__version=X.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function st(P,T,z){if(T.image.length!==6)return;const W=te(P,T),et=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+z);const X=i.get(et);if(et.version!==X.__version||W===!0){e.activeTexture(s.TEXTURE0+z);const It=le.getPrimaries(le.workingColorSpace),ut=T.colorSpace===""?null:le.getPrimaries(T.colorSpace),Pt=T.colorSpace===""||It===ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const Lt=T.isCompressedTexture||T.image[0].isCompressedTexture,ot=T.image[0]&&T.image[0].isDataTexture,St=[];for(let tt=0;tt<6;tt++)!Lt&&!ot?St[tt]=x(T.image[tt],!0,n.maxCubemapSize):St[tt]=ot?T.image[tt].image:T.image[tt],St[tt]=Wt(T,St[tt]);const kt=St[0],Ut=r.convert(T.format,T.colorSpace),xt=r.convert(T.type),Xt=v(T.internalFormat,Ut,xt,T.colorSpace),F=T.isVideoTexture!==!0,ct=X.__version===void 0||W===!0,mt=et.dataReady;let At=w(T,kt);Vt(s.TEXTURE_CUBE_MAP,T);let lt;if(Lt){F&&ct&&e.texStorage2D(s.TEXTURE_CUBE_MAP,At,Xt,kt.width,kt.height);for(let tt=0;tt<6;tt++){lt=St[tt].mipmaps;for(let Dt=0;Dt<lt.length;Dt++){const qt=lt[Dt];T.format!==1023?Ut!==null?F?mt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt,0,0,qt.width,qt.height,Ut,qt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt,Xt,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt,0,0,qt.width,qt.height,Ut,xt,qt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt,Xt,qt.width,qt.height,0,Ut,xt,qt.data)}}}else{if(lt=T.mipmaps,F&&ct){lt.length>0&&At++;const tt=Ht(St[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,At,Xt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(ot){F?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,St[tt].width,St[tt].height,Ut,xt,St[tt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Xt,St[tt].width,St[tt].height,0,Ut,xt,St[tt].data);for(let Dt=0;Dt<lt.length;Dt++){const ve=lt[Dt].image[tt].image;F?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt+1,0,0,ve.width,ve.height,Ut,xt,ve.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt+1,Xt,ve.width,ve.height,0,Ut,xt,ve.data)}}else{F?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ut,xt,St[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Xt,Ut,xt,St[tt]);for(let Dt=0;Dt<lt.length;Dt++){const qt=lt[Dt];F?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt+1,0,0,Ut,xt,qt.image[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt+1,Xt,Ut,xt,qt.image[tt])}}}m(T)&&p(s.TEXTURE_CUBE_MAP),X.__version=et.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Et(P,T,z,W,et,X){const It=r.convert(z.format,z.colorSpace),ut=r.convert(z.type),Pt=v(z.internalFormat,It,ut,z.colorSpace),Lt=i.get(T),ot=i.get(z);if(ot.__renderTarget=T,!Lt.__hasExternalTextures){const St=Math.max(1,T.width>>X),kt=Math.max(1,T.height>>X);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,X,Pt,St,kt,T.depth,0,It,ut,null):e.texImage2D(et,X,Pt,St,kt,0,It,ut,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),at(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,W,et,ot.__webglTexture,0,dt(T)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,W,et,ot.__webglTexture,X),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ft(P,T,z){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){const W=T.depthTexture,et=W&&W.isDepthTexture?W.type:null,X=y(T.stencilBuffer,et),It=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=dt(T);at(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ut,X,T.width,T.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,ut,X,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,X,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,It,s.RENDERBUFFER,P)}else{const W=T.textures;for(let et=0;et<W.length;et++){const X=W[et],It=r.convert(X.format,X.colorSpace),ut=r.convert(X.type),Pt=v(X.internalFormat,It,ut,X.colorSpace),Lt=dt(T);z&&at(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Lt,Pt,T.width,T.height):at(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Lt,Pt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Pt,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ct(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const W=i.get(T.depthTexture);W.__renderTarget=T,(!W.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),k(T.depthTexture,0);const et=W.__webglTexture,X=dt(T);if(T.depthTexture.format===1026)at(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,et,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,et,0);else if(T.depthTexture.format===1027)at(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,et,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function ee(P){const T=i.get(P),z=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const W=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),W){const et=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,W.removeEventListener("dispose",et)};W.addEventListener("dispose",et),T.__depthDisposeCallback=et}T.__boundDepthTexture=W}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const W=P.texture.mipmaps;W&&W.length>0?Ct(T.__webglFramebuffer[0],P):Ct(T.__webglFramebuffer,P)}else if(z){T.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[W]),T.__webglDepthbuffer[W]===void 0)T.__webglDepthbuffer[W]=s.createRenderbuffer(),Ft(T.__webglDepthbuffer[W],P,!1);else{const et=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=T.__webglDepthbuffer[W];s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,X)}}else{const W=P.texture.mipmaps;if(W&&W.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Ft(T.__webglDepthbuffer,P,!1);else{const et=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,X)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function _e(P,T,z){const W=i.get(P);T!==void 0&&Et(W.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&ee(P)}function D(P){const T=P.texture,z=i.get(P),W=i.get(T);P.addEventListener("dispose",E);const et=P.textures,X=P.isWebGLCubeRenderTarget===!0,It=et.length>1;if(It||(W.__webglTexture===void 0&&(W.__webglTexture=s.createTexture()),W.__version=T.version,a.memory.textures++),X){z.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer[ut]=[];for(let Pt=0;Pt<T.mipmaps.length;Pt++)z.__webglFramebuffer[ut][Pt]=s.createFramebuffer()}else z.__webglFramebuffer[ut]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer=[];for(let ut=0;ut<T.mipmaps.length;ut++)z.__webglFramebuffer[ut]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(It)for(let ut=0,Pt=et.length;ut<Pt;ut++){const Lt=i.get(et[ut]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&at(P)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ut=0;ut<et.length;ut++){const Pt=et[ut];z.__webglColorRenderbuffer[ut]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[ut]);const Lt=r.convert(Pt.format,Pt.colorSpace),ot=r.convert(Pt.type),St=v(Pt.internalFormat,Lt,ot,Pt.colorSpace,P.isXRRenderTarget===!0),kt=dt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,kt,St,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,z.__webglColorRenderbuffer[ut])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),Ft(z.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(X){e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture),Vt(s.TEXTURE_CUBE_MAP,T);for(let ut=0;ut<6;ut++)if(T.mipmaps&&T.mipmaps.length>0)for(let Pt=0;Pt<T.mipmaps.length;Pt++)Et(z.__webglFramebuffer[ut][Pt],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Pt);else Et(z.__webglFramebuffer[ut],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(T)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let ut=0,Pt=et.length;ut<Pt;ut++){const Lt=et[ut],ot=i.get(Lt);let St=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(St=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(St,ot.__webglTexture),Vt(St,Lt),Et(z.__webglFramebuffer,P,Lt,s.COLOR_ATTACHMENT0+ut,St,0),m(Lt)&&p(St)}e.unbindTexture()}else{let ut=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ut=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ut,W.__webglTexture),Vt(ut,T),T.mipmaps&&T.mipmaps.length>0)for(let Pt=0;Pt<T.mipmaps.length;Pt++)Et(z.__webglFramebuffer[Pt],P,T,s.COLOR_ATTACHMENT0,ut,Pt);else Et(z.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,ut,0);m(T)&&p(ut),e.unbindTexture()}P.depthBuffer&&ee(P)}function nt(P){const T=P.textures;for(let z=0,W=T.length;z<W;z++){const et=T[z];if(m(et)){const X=_(P),It=i.get(et).__webglTexture;e.bindTexture(X,It),p(X),e.unbindTexture()}}}const Q=[],Z=[];function j(P){if(P.samples>0){if(at(P)===!1){const T=P.textures,z=P.width,W=P.height;let et=s.COLOR_BUFFER_BIT;const X=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,It=i.get(P),ut=T.length>1;if(ut)for(let Lt=0;Lt<T.length;Lt++)e.bindFramebuffer(s.FRAMEBUFFER,It.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,It.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);const Pt=P.texture.mipmaps;Pt&&Pt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Lt=0;Lt<T.length;Lt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),ut){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,It.__webglColorRenderbuffer[Lt]);const ot=i.get(T[Lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ot,0)}s.blitFramebuffer(0,0,z,W,0,0,z,W,et,s.NEAREST),l===!0&&(Q.length=0,Z.length=0,Q.push(s.COLOR_ATTACHMENT0+Lt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Q.push(X),Z.push(X),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Z)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ut)for(let Lt=0;Lt<T.length;Lt++){e.bindFramebuffer(s.FRAMEBUFFER,It.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.RENDERBUFFER,It.__webglColorRenderbuffer[Lt]);const ot=i.get(T[Lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,It.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.TEXTURE_2D,ot,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function dt(P){return Math.min(n.maxSamples,P.samples)}function at(P){const T=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function pt(P){const T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Wt(P,T){const z=P.colorSpace,W=P.format,et=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||z!==un&&z!==""&&(le.getTransfer(z)===de?(W!==1023||et!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),T}function Ht(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=I,this.setTexture2D=k,this.setTexture2DArray=q,this.setTexture3D=Y,this.setTextureCube=G,this.rebindTextures=_e,this.setupRenderTarget=D,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=at}function u0(s,t){function e(i,n=""){let r;const a=le.getTransfer(n);if(i===1009)return s.UNSIGNED_BYTE;if(i===1017)return s.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return s.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===35899)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===1010)return s.BYTE;if(i===1011)return s.SHORT;if(i===1012)return s.UNSIGNED_SHORT;if(i===1013)return s.INT;if(i===1014)return s.UNSIGNED_INT;if(i===1015)return s.FLOAT;if(i===1016)return s.HALF_FLOAT;if(i===1021)return s.ALPHA;if(i===1022)return s.RGB;if(i===1023)return s.RGBA;if(i===1026)return s.DEPTH_COMPONENT;if(i===1027)return s.DEPTH_STENCIL;if(i===1028)return s.RED;if(i===1029)return s.RED_INTEGER;if(i===1030)return s.RG;if(i===1031)return s.RG_INTEGER;if(i===1033)return s.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===35840||i===35841||i===35842||i===35843)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===36196||i===37492||i===37496)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===36196||i===37492)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===37496)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===37808)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===36492||i===36494||i===36495)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===36492)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===36283||i===36284||i===36285||i===36286)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===36283)return r.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===1020?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}const f0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class p0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Fl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ci({vertexShader:f0,fragmentShader:d0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new Ee(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class m0 extends $n{constructor(t,e){super();const i=this;let n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const x=typeof XRWebGLBinding<"u",m=new p0,p={},_=e.getContextAttributes();let v=null,y=null;const w=[],M=[],E=new it;let C=null;const b=new Ue;b.viewport=new ae;const S=new Ue;S.viewport=new ae;const L=[b,S],I=new Uc;let B=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let st=w[$];return st===void 0&&(st=new Zr,w[$]=st),st.getTargetRaySpace()},this.getControllerGrip=function($){let st=w[$];return st===void 0&&(st=new Zr,w[$]=st),st.getGripSpace()},this.getHand=function($){let st=w[$];return st===void 0&&(st=new Zr,w[$]=st),st.getHandSpace()};function k($){const st=M.indexOf($.inputSource);if(st===-1)return;const Et=w[st];Et!==void 0&&(Et.update($.inputSource,$.frame,c||a),Et.dispatchEvent({type:$.type,data:$.inputSource}))}function q(){n.removeEventListener("select",k),n.removeEventListener("selectstart",k),n.removeEventListener("selectend",k),n.removeEventListener("squeeze",k),n.removeEventListener("squeezestart",k),n.removeEventListener("squeezeend",k),n.removeEventListener("end",q),n.removeEventListener("inputsourceschange",Y);for(let $=0;$<w.length;$++){const st=M[$];st!==null&&(M[$]=null,w[$].disconnect(st))}B=null,U=null,m.reset();for(const $ in p)delete p[$];t.setRenderTarget(v),d=null,f=null,u=null,n=null,y=null,Jt.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function($){if(n=$,n!==null){if(v=t.getRenderTarget(),n.addEventListener("select",k),n.addEventListener("selectstart",k),n.addEventListener("selectend",k),n.addEventListener("squeeze",k),n.addEventListener("squeezestart",k),n.addEventListener("squeezeend",k),n.addEventListener("end",q),n.addEventListener("inputsourceschange",Y),_.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Ft=null,Ct=null;_.depth&&(Ct=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=_.stencil?1027:1026,Ft=_.stencil?1020:1014);const ee={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ee),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Ii(f.textureWidth,f.textureHeight,{format:1023,type:1009,depthTexture:new Ul(f.textureWidth,f.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Et={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,Et),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Ii(d.framebufferWidth,d.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Jt.setContext(n),Jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y($){for(let st=0;st<$.removed.length;st++){const Et=$.removed[st],Ft=M.indexOf(Et);Ft>=0&&(M[Ft]=null,w[Ft].disconnect(Et))}for(let st=0;st<$.added.length;st++){const Et=$.added[st];let Ft=M.indexOf(Et);if(Ft===-1){for(let ee=0;ee<w.length;ee++)if(ee>=M.length){M.push(Et),Ft=ee;break}else if(M[ee]===null){M[ee]=Et,Ft=ee;break}if(Ft===-1)break}const Ct=w[Ft];Ct&&Ct.connect(Et)}}const G=new R,ft=new R;function yt($,st,Et){G.setFromMatrixPosition(st.matrixWorld),ft.setFromMatrixPosition(Et.matrixWorld);const Ft=G.distanceTo(ft),Ct=st.projectionMatrix.elements,ee=Et.projectionMatrix.elements,_e=Ct[14]/(Ct[10]-1),D=Ct[14]/(Ct[10]+1),nt=(Ct[9]+1)/Ct[5],Q=(Ct[9]-1)/Ct[5],Z=(Ct[8]-1)/Ct[0],j=(ee[8]+1)/ee[0],dt=_e*Z,at=_e*j,pt=Ft/(-Z+j),Wt=pt*-Z;if(st.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Wt),$.translateZ(pt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ct[10]===-1)$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Ht=_e+pt,P=D+pt,T=dt-Wt,z=at+(Ft-Wt),W=nt*D/P*Ht,et=Q*D/P*Ht;$.projectionMatrix.makePerspective(T,z,W,et,Ht,P),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function wt($,st){st===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(st.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(n===null)return;let st=$.near,Et=$.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(Et=m.depthFar)),I.near=S.near=b.near=st,I.far=S.far=b.far=Et,(B!==I.near||U!==I.far)&&(n.updateRenderState({depthNear:I.near,depthFar:I.far}),B=I.near,U=I.far),I.layers.mask=$.layers.mask|6,b.layers.mask=I.layers.mask&3,S.layers.mask=I.layers.mask&5;const Ft=$.parent,Ct=I.cameras;wt(I,Ft);for(let ee=0;ee<Ct.length;ee++)wt(Ct[ee],Ft);Ct.length===2?yt(I,b,S):I.projectionMatrix.copy(b.projectionMatrix),Vt($,I,Ft)};function Vt($,st,Et){Et===null?$.matrix.copy(st.matrixWorld):($.matrix.copy(Et.matrixWorld),$.matrix.invert(),$.matrix.multiply(st.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=gr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function($){return p[$]};let te=null;function he($,st){if(h=st.getViewerPose(c||a),g=st,h!==null){const Et=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Ft=!1;Et.length!==I.cameras.length&&(I.cameras.length=0,Ft=!0);for(let D=0;D<Et.length;D++){const nt=Et[D];let Q=null;if(d!==null)Q=d.getViewport(nt);else{const j=u.getViewSubImage(f,nt);Q=j.viewport,D===0&&(t.setRenderTargetTextures(y,j.colorTexture,j.depthStencilTexture),t.setRenderTarget(y))}let Z=L[D];Z===void 0&&(Z=new Ue,Z.layers.enable(D),Z.viewport=new ae,L[D]=Z),Z.matrix.fromArray(nt.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(nt.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Q.x,Q.y,Q.width,Q.height),D===0&&(I.matrix.copy(Z.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ft===!0&&I.cameras.push(Z)}const Ct=n.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();const D=u.getDepthInformation(Et[0]);D&&D.isValid&&D.texture&&m.init(D,n.renderState)}if(Ct&&Ct.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let D=0;D<Et.length;D++){const nt=Et[D].camera;if(nt){let Q=p[nt];Q||(Q=new Fl,p[nt]=Q);const Z=u.getCameraImage(nt);Q.sourceTexture=Z}}}}for(let Et=0;Et<w.length;Et++){const Ft=M[Et],Ct=w[Et];Ft!==null&&Ct!==void 0&&Ct.update(Ft,st,c||a)}te&&te($,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),g=null}const Jt=new ql;Jt.setAnimationLoop(he),this.setAnimationLoop=function($){te=$},this.dispose=function(){}}}const an=new xi,g0=new Kt;function _0(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Cl(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===1&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===1&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=t.get(p),v=_.envMap,y=_.envMapRotation;v&&(m.envMap.value=v,an.copy(y),an.x*=-1,an.y*=-1,an.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(an.y*=-1,an.z*=-1),m.envMapRotation.value.setFromMatrix4(g0.makeRotationFromEuler(an)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===1&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function v0(s,t,e,i){let n={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){const y=v.program;i.uniformBlockBinding(_,y)}function c(_,v){let y=n[_.id];y===void 0&&(g(_),y=h(_),n[_.id]=y,_.addEventListener("dispose",m));const w=v.program;i.updateUBOMapping(_,w);const M=t.render.frame;r[_.id]!==M&&(f(_),r[_.id]=M)}function h(_){const v=u();_.__bindingPointIndex=v;const y=s.createBuffer(),w=_.__size,M=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,w,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,y),y}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const v=n[_.id],y=_.uniforms,w=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let M=0,E=y.length;M<E;M++){const C=Array.isArray(y[M])?y[M]:[y[M]];for(let b=0,S=C.length;b<S;b++){const L=C[b];if(d(L,M,b,w)===!0){const I=L.__offset,B=Array.isArray(L.value)?L.value:[L.value];let U=0;for(let k=0;k<B.length;k++){const q=B[k],Y=x(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,s.bufferSubData(s.UNIFORM_BUFFER,I+U,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,U),U+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,I,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(_,v,y,w){const M=_.value,E=v+"_"+y;if(w[E]===void 0)return typeof M=="number"||typeof M=="boolean"?w[E]=M:w[E]=M.clone(),!0;{const C=w[E];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return w[E]=M,!0}else if(C.equals(M)===!1)return C.copy(M),!0}return!1}function g(_){const v=_.uniforms;let y=0;const w=16;for(let E=0,C=v.length;E<C;E++){const b=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,L=b.length;S<L;S++){const I=b[S],B=Array.isArray(I.value)?I.value:[I.value];for(let U=0,k=B.length;U<k;U++){const q=B[U],Y=x(q),G=y%w,ft=G%Y.boundary,yt=G+ft;y+=ft,yt!==0&&w-yt<Y.storage&&(y+=w-yt),I.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=Y.storage}}}const M=y%w;return M>0&&(y+=w-M),_.__size=y,_.__cache={},this}function x(_){const v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function m(_){const v=_.target;v.removeEventListener("dispose",m);const y=a.indexOf(v.__bindingPointIndex);a.splice(y,1),s.deleteBuffer(n[v.id]),delete n[v.id],delete r[v.id]}function p(){for(const _ in n)s.deleteBuffer(n[_]);a=[],n={},r={}}return{bind:l,update:c,dispose:p}}class x0{constructor(t={}){const{canvas:e=hh(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const _=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let w=!1;this._outputColorSpace=$e;let M=0,E=0,C=null,b=-1,S=null;const L=new ae,I=new ae;let B=null;const U=new Ot(0);let k=0,q=e.width,Y=e.height,G=1,ft=null,yt=null;const wt=new ae(0,0,q,Y),Vt=new ae(0,0,q,Y);let te=!1;const he=new Na;let Jt=!1,$=!1;const st=new Kt,Et=new R,Ft=new ae,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ee=!1;function _e(){return C===null?G:1}let D=i;function nt(A,N){return e.getContext(A,N)}try{const A={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r180"),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",lt,!1),D===null){const N="webgl2";if(D=nt(N,A),D===null)throw nt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Q,Z,j,dt,at,pt,Wt,Ht,P,T,z,W,et,X,It,ut,Pt,Lt,ot,St,kt,Ut,xt,Xt;function F(){Q=new Cd(D),Q.init(),Ut=new u0(D,Q),Z=new Sd(D,Q,t,Ut),j=new h0(D,Q),Z.reversedDepthBuffer&&f&&j.buffers.depth.setReversed(!0),dt=new Dd(D),at=new Zp,pt=new c0(D,Q,j,at,Z,Ut,dt),Wt=new wd(y),Ht=new Rd(y),P=new Oc(D),xt=new yd(D,P),T=new Pd(D,P,dt,xt),z=new Ud(D,T,P,dt),ot=new Id(D,Z,pt),ut=new bd(at),W=new jp(y,Wt,Ht,Q,Z,xt,ut),et=new _0(y,at),X=new Kp,It=new s0(Q),Lt=new xd(y,Wt,Ht,j,z,d,l),Pt=new o0(y,z,Z),Xt=new v0(D,dt,Z,j),St=new Md(D,Q,dt),kt=new Ld(D,Q,dt),dt.programs=W.programs,y.capabilities=Z,y.extensions=Q,y.properties=at,y.renderLists=X,y.shadowMap=Pt,y.state=j,y.info=dt}F();const ct=new m0(y,D);this.xr=ct,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const A=Q.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Q.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(A){A!==void 0&&(G=A,this.setSize(q,Y,!1))},this.getSize=function(A){return A.set(q,Y)},this.setSize=function(A,N,V=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=A,Y=N,e.width=Math.floor(A*G),e.height=Math.floor(N*G),V===!0&&(e.style.width=A+"px",e.style.height=N+"px"),this.setViewport(0,0,A,N)},this.getDrawingBufferSize=function(A){return A.set(q*G,Y*G).floor()},this.setDrawingBufferSize=function(A,N,V){q=A,Y=N,G=V,e.width=Math.floor(A*V),e.height=Math.floor(N*V),this.setViewport(0,0,A,N)},this.getCurrentViewport=function(A){return A.copy(L)},this.getViewport=function(A){return A.copy(wt)},this.setViewport=function(A,N,V,H){A.isVector4?wt.set(A.x,A.y,A.z,A.w):wt.set(A,N,V,H),j.viewport(L.copy(wt).multiplyScalar(G).round())},this.getScissor=function(A){return A.copy(Vt)},this.setScissor=function(A,N,V,H){A.isVector4?Vt.set(A.x,A.y,A.z,A.w):Vt.set(A,N,V,H),j.scissor(I.copy(Vt).multiplyScalar(G).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(A){j.setScissorTest(te=A)},this.setOpaqueSort=function(A){ft=A},this.setTransparentSort=function(A){yt=A},this.getClearColor=function(A){return A.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(A=!0,N=!0,V=!0){let H=0;if(A){let O=!1;if(C!==null){const ht=C.texture.format;O=ht===1033||ht===1031||ht===1029}if(O){const ht=C.texture.type,Mt=ht===1009||ht===1014||ht===1012||ht===1020||ht===1017||ht===1018,Rt=Lt.getClearColor(),Tt=Lt.getClearAlpha(),zt=Rt.r,Gt=Rt.g,Nt=Rt.b;Mt?(g[0]=zt,g[1]=Gt,g[2]=Nt,g[3]=Tt,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=zt,x[1]=Gt,x[2]=Nt,x[3]=Tt,D.clearBufferiv(D.COLOR,0,x))}else H|=D.COLOR_BUFFER_BIT}N&&(H|=D.DEPTH_BUFFER_BIT),V&&(H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),Lt.dispose(),X.dispose(),It.dispose(),at.dispose(),Wt.dispose(),Ht.dispose(),z.dispose(),xt.dispose(),Xt.dispose(),W.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",pi),ct.removeEventListener("sessionend",$a),Ki.stop()};function mt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const A=dt.autoReset,N=Pt.enabled,V=Pt.autoUpdate,H=Pt.needsUpdate,O=Pt.type;F(),dt.autoReset=A,Pt.enabled=N,Pt.autoUpdate=V,Pt.needsUpdate=H,Pt.type=O}function lt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function tt(A){const N=A.target;N.removeEventListener("dispose",tt),Dt(N)}function Dt(A){qt(A),at.remove(A)}function qt(A){const N=at.get(A).programs;N!==void 0&&(N.forEach(function(V){W.releaseProgram(V)}),A.isShaderMaterial&&W.releaseShaderCache(A))}this.renderBufferDirect=function(A,N,V,H,O,ht){N===null&&(N=Ct);const Mt=O.isMesh&&O.matrixWorld.determinant()<0,Rt=ih(A,N,V,H,O);j.setMaterial(H,Mt);let Tt=V.index,zt=1;if(H.wireframe===!0){if(Tt=T.getWireframeAttribute(V),Tt===void 0)return;zt=2}const Gt=V.drawRange,Nt=V.attributes.position;let ie=Gt.start*zt,fe=(Gt.start+Gt.count)*zt;ht!==null&&(ie=Math.max(ie,ht.start*zt),fe=Math.min(fe,(ht.start+ht.count)*zt)),Tt!==null?(ie=Math.max(ie,0),fe=Math.min(fe,Tt.count)):Nt!=null&&(ie=Math.max(ie,0),fe=Math.min(fe,Nt.count));const Ae=fe-ie;if(Ae<0||Ae===1/0)return;xt.setup(O,H,Rt,V,Tt);let xe,ge=St;if(Tt!==null&&(xe=P.get(Tt),ge=kt,ge.setIndex(xe)),O.isMesh)H.wireframe===!0?(j.setLineWidth(H.wireframeLinewidth*_e()),ge.setMode(D.LINES)):ge.setMode(D.TRIANGLES);else if(O.isLine){let Bt=H.linewidth;Bt===void 0&&(Bt=1),j.setLineWidth(Bt*_e()),O.isLineSegments?ge.setMode(D.LINES):O.isLineLoop?ge.setMode(D.LINE_LOOP):ge.setMode(D.LINE_STRIP)}else O.isPoints?ge.setMode(D.POINTS):O.isSprite&&ge.setMode(D.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)bs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))ge.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Bt=O._multiDrawStarts,Me=O._multiDrawCounts,oe=O._multiDrawCount,Ke=Tt?P.get(Tt).bytesPerElement:1,pn=at.get(H).currentProgram.getUniforms();for(let Qe=0;Qe<oe;Qe++)pn.setValue(D,"_gl_DrawID",Qe),ge.render(Bt[Qe]/Ke,Me[Qe])}else if(O.isInstancedMesh)ge.renderInstances(ie,Ae,O.count);else if(V.isInstancedBufferGeometry){const Bt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Me=Math.min(V.instanceCount,Bt);ge.renderInstances(ie,Ae,Me)}else ge.render(ie,Ae)};function ve(A,N,V){A.transparent===!0&&A.side===2&&A.forceSinglePass===!1?(A.side=1,A.needsUpdate=!0,Is(A,N,V),A.side=0,A.needsUpdate=!0,Is(A,N,V),A.side=2):Is(A,N,V)}this.compile=function(A,N,V=null){V===null&&(V=A),p=It.get(V),p.init(N),v.push(p),V.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),A!==V&&A.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const H=new Set;return A.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ht=O.material;if(ht)if(Array.isArray(ht))for(let Mt=0;Mt<ht.length;Mt++){const Rt=ht[Mt];ve(Rt,V,O),H.add(Rt)}else ve(ht,V,O),H.add(ht)}),p=v.pop(),H},this.compileAsync=function(A,N,V=null){const H=this.compile(A,N,V);return new Promise(O=>{function ht(){if(H.forEach(function(Mt){at.get(Mt).currentProgram.isReady()&&H.delete(Mt)}),H.size===0){O(A);return}setTimeout(ht,10)}Q.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let ue=null;function Mi(A){ue&&ue(A)}function pi(){Ki.stop()}function $a(){Ki.start()}const Ki=new ql;Ki.setAnimationLoop(Mi),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(A){ue=A,ct.setAnimationLoop(A),A===null?Ki.stop():Ki.start()},ct.addEventListener("sessionstart",pi),ct.addEventListener("sessionend",$a),this.render=function(A,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(N),N=ct.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,N,C),p=It.get(A,v.length),p.init(N),v.push(p),st.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),he.setFromProjectionMatrix(st,2e3,N.reversedDepth),$=this.localClippingEnabled,Jt=ut.init(this.clippingPlanes,$),m=X.get(A,_.length),m.init(),_.push(m),ct.enabled===!0&&ct.isPresenting===!0){const ht=y.xr.getDepthSensingMesh();ht!==null&&Er(ht,N,-1/0,y.sortObjects)}Er(A,N,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ft,yt),ee=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,ee&&Lt.addToRenderList(m,A),this.info.render.frame++,Jt===!0&&ut.beginShadows();const V=p.state.shadowsArray;Pt.render(V,A,N),Jt===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,O=m.transmissive;if(p.setupLights(),N.isArrayCamera){const ht=N.cameras;if(O.length>0)for(let Mt=0,Rt=ht.length;Mt<Rt;Mt++){const Tt=ht[Mt];Za(H,O,A,Tt)}ee&&Lt.render(A);for(let Mt=0,Rt=ht.length;Mt<Rt;Mt++){const Tt=ht[Mt];ja(m,A,Tt,Tt.viewport)}}else O.length>0&&Za(H,O,A,N),ee&&Lt.render(A),ja(m,A,N);C!==null&&E===0&&(pt.updateMultisampleRenderTarget(C),pt.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(y,A,N),xt.resetDefaultState(),b=-1,S=null,v.pop(),v.length>0?(p=v[v.length-1],Jt===!0&&ut.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Er(A,N,V,H){if(A.visible===!1)return;if(A.layers.test(N.layers)){if(A.isGroup)V=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(N);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||he.intersectsSprite(A)){H&&Ft.setFromMatrixPosition(A.matrixWorld).applyMatrix4(st);const Mt=z.update(A),Rt=A.material;Rt.visible&&m.push(A,Mt,Rt,V,Ft.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||he.intersectsObject(A))){const Mt=z.update(A),Rt=A.material;if(H&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ft.copy(A.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Ft.copy(Mt.boundingSphere.center)),Ft.applyMatrix4(A.matrixWorld).applyMatrix4(st)),Array.isArray(Rt)){const Tt=Mt.groups;for(let zt=0,Gt=Tt.length;zt<Gt;zt++){const Nt=Tt[zt],ie=Rt[Nt.materialIndex];ie&&ie.visible&&m.push(A,Mt,ie,V,Ft.z,Nt)}}else Rt.visible&&m.push(A,Mt,Rt,V,Ft.z,null)}}const ht=A.children;for(let Mt=0,Rt=ht.length;Mt<Rt;Mt++)Er(ht[Mt],N,V,H)}function ja(A,N,V,H){const O=A.opaque,ht=A.transmissive,Mt=A.transparent;p.setupLightsView(V),Jt===!0&&ut.setGlobalState(y.clippingPlanes,V),H&&j.viewport(L.copy(H)),O.length>0&&Ds(O,N,V),ht.length>0&&Ds(ht,N,V),Mt.length>0&&Ds(Mt,N,V),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Za(A,N,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new Ii(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));const ht=p.state.transmissionRenderTarget[H.id],Mt=H.viewport||L;ht.setSize(Mt.z*y.transmissionResolutionScale,Mt.w*y.transmissionResolutionScale);const Rt=y.getRenderTarget(),Tt=y.getActiveCubeFace(),zt=y.getActiveMipmapLevel();y.setRenderTarget(ht),y.getClearColor(U),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear(),ee&&Lt.render(V);const Gt=y.toneMapping;y.toneMapping=0;const Nt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),Jt===!0&&ut.setGlobalState(y.clippingPlanes,H),Ds(A,V,H),pt.updateMultisampleRenderTarget(ht),pt.updateRenderTargetMipmap(ht),Q.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let fe=0,Ae=N.length;fe<Ae;fe++){const xe=N[fe],ge=xe.object,Bt=xe.geometry,Me=xe.material,oe=xe.group;if(Me.side===2&&ge.layers.test(H.layers)){const Ke=Me.side;Me.side=1,Me.needsUpdate=!0,Ja(ge,V,H,Bt,Me,oe),Me.side=Ke,Me.needsUpdate=!0,ie=!0}}ie===!0&&(pt.updateMultisampleRenderTarget(ht),pt.updateRenderTargetMipmap(ht))}y.setRenderTarget(Rt,Tt,zt),y.setClearColor(U,k),Nt!==void 0&&(H.viewport=Nt),y.toneMapping=Gt}function Ds(A,N,V){const H=N.isScene===!0?N.overrideMaterial:null;for(let O=0,ht=A.length;O<ht;O++){const Mt=A[O],Rt=Mt.object,Tt=Mt.geometry,zt=Mt.group;let Gt=Mt.material;Gt.allowOverride===!0&&H!==null&&(Gt=H),Rt.layers.test(V.layers)&&Ja(Rt,N,V,Tt,Gt,zt)}}function Ja(A,N,V,H,O,ht){A.onBeforeRender(y,N,V,H,O,ht),A.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),O.onBeforeRender(y,N,V,H,A,ht),O.transparent===!0&&O.side===2&&O.forceSinglePass===!1?(O.side=1,O.needsUpdate=!0,y.renderBufferDirect(V,N,H,O,A,ht),O.side=0,O.needsUpdate=!0,y.renderBufferDirect(V,N,H,O,A,ht),O.side=2):y.renderBufferDirect(V,N,H,O,A,ht),A.onAfterRender(y,N,V,H,O,ht)}function Is(A,N,V){N.isScene!==!0&&(N=Ct);const H=at.get(A),O=p.state.lights,ht=p.state.shadowsArray,Mt=O.state.version,Rt=W.getParameters(A,O.state,ht,N,V),Tt=W.getProgramCacheKey(Rt);let zt=H.programs;H.environment=A.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(A.isMeshStandardMaterial?Ht:Wt).get(A.envMap||H.environment),H.envMapRotation=H.environment!==null&&A.envMap===null?N.environmentRotation:A.envMapRotation,zt===void 0&&(A.addEventListener("dispose",tt),zt=new Map,H.programs=zt);let Gt=zt.get(Tt);if(Gt!==void 0){if(H.currentProgram===Gt&&H.lightsStateVersion===Mt)return Qa(A,Rt),Gt}else Rt.uniforms=W.getUniforms(A),A.onBeforeCompile(Rt,y),Gt=W.acquireProgram(Rt,Tt),zt.set(Tt,Gt),H.uniforms=Rt.uniforms;const Nt=H.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Nt.clippingPlanes=ut.uniform),Qa(A,Rt),H.needsLights=sh(A),H.lightsStateVersion=Mt,H.needsLights&&(Nt.ambientLightColor.value=O.state.ambient,Nt.lightProbe.value=O.state.probe,Nt.directionalLights.value=O.state.directional,Nt.directionalLightShadows.value=O.state.directionalShadow,Nt.spotLights.value=O.state.spot,Nt.spotLightShadows.value=O.state.spotShadow,Nt.rectAreaLights.value=O.state.rectArea,Nt.ltc_1.value=O.state.rectAreaLTC1,Nt.ltc_2.value=O.state.rectAreaLTC2,Nt.pointLights.value=O.state.point,Nt.pointLightShadows.value=O.state.pointShadow,Nt.hemisphereLights.value=O.state.hemi,Nt.directionalShadowMap.value=O.state.directionalShadowMap,Nt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Nt.spotShadowMap.value=O.state.spotShadowMap,Nt.spotLightMatrix.value=O.state.spotLightMatrix,Nt.spotLightMap.value=O.state.spotLightMap,Nt.pointShadowMap.value=O.state.pointShadowMap,Nt.pointShadowMatrix.value=O.state.pointShadowMatrix),H.currentProgram=Gt,H.uniformsList=null,Gt}function Ka(A){if(A.uniformsList===null){const N=A.currentProgram.getUniforms();A.uniformsList=fr.seqWithValue(N.seq,A.uniforms)}return A.uniformsList}function Qa(A,N){const V=at.get(A);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function ih(A,N,V,H,O){N.isScene!==!0&&(N=Ct),pt.resetTextureUnits();const ht=N.fog,Mt=H.isMeshStandardMaterial?N.environment:null,Rt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:un,Tt=(H.isMeshStandardMaterial?Ht:Wt).get(H.envMap||Mt),zt=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Gt=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Nt=!!V.morphAttributes.position,ie=!!V.morphAttributes.normal,fe=!!V.morphAttributes.color;let Ae=0;H.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ae=y.toneMapping);const xe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ge=xe!==void 0?xe.length:0,Bt=at.get(H),Me=p.state.lights;if(Jt===!0&&($===!0||A!==S)){const qe=A===S&&H.id===b;ut.setState(H,A,qe)}let oe=!1;H.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Me.state.version||Bt.outputColorSpace!==Rt||O.isBatchedMesh&&Bt.batching===!1||!O.isBatchedMesh&&Bt.batching===!0||O.isBatchedMesh&&Bt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Bt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Bt.instancing===!1||!O.isInstancedMesh&&Bt.instancing===!0||O.isSkinnedMesh&&Bt.skinning===!1||!O.isSkinnedMesh&&Bt.skinning===!0||O.isInstancedMesh&&Bt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Bt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Bt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Bt.instancingMorph===!1&&O.morphTexture!==null||Bt.envMap!==Tt||H.fog===!0&&Bt.fog!==ht||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ut.numPlanes||Bt.numIntersection!==ut.numIntersection)||Bt.vertexAlphas!==zt||Bt.vertexTangents!==Gt||Bt.morphTargets!==Nt||Bt.morphNormals!==ie||Bt.morphColors!==fe||Bt.toneMapping!==Ae||Bt.morphTargetsCount!==ge)&&(oe=!0):(oe=!0,Bt.__version=H.version);let Ke=Bt.currentProgram;oe===!0&&(Ke=Is(H,N,O));let pn=!1,Qe=!1,Qn=!1;const Se=Ke.getUniforms(),ni=Bt.uniforms;if(j.useProgram(Ke.program)&&(pn=!0,Qe=!0,Qn=!0),H.id!==b&&(b=H.id,Qe=!0),pn||S!==A){j.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Se.setValue(D,"projectionMatrix",A.projectionMatrix),Se.setValue(D,"viewMatrix",A.matrixWorldInverse);const Ze=Se.map.cameraPosition;Ze!==void 0&&Ze.setValue(D,Et.setFromMatrixPosition(A.matrixWorld)),Z.logarithmicDepthBuffer&&Se.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Se.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,Qe=!0,Qn=!0)}if(O.isSkinnedMesh){Se.setOptional(D,O,"bindMatrix"),Se.setOptional(D,O,"bindMatrixInverse");const qe=O.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),Se.setValue(D,"boneTexture",qe.boneTexture,pt))}O.isBatchedMesh&&(Se.setOptional(D,O,"batchingTexture"),Se.setValue(D,"batchingTexture",O._matricesTexture,pt),Se.setOptional(D,O,"batchingIdTexture"),Se.setValue(D,"batchingIdTexture",O._indirectTexture,pt),Se.setOptional(D,O,"batchingColorTexture"),O._colorsTexture!==null&&Se.setValue(D,"batchingColorTexture",O._colorsTexture,pt));const si=V.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&ot.update(O,V,Ke),(Qe||Bt.receiveShadow!==O.receiveShadow)&&(Bt.receiveShadow=O.receiveShadow,Se.setValue(D,"receiveShadow",O.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(ni.envMap.value=Tt,ni.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(ni.envMapIntensity.value=N.environmentIntensity),Qe&&(Se.setValue(D,"toneMappingExposure",y.toneMappingExposure),Bt.needsLights&&nh(ni,Qn),ht&&H.fog===!0&&et.refreshFogUniforms(ni,ht),et.refreshMaterialUniforms(ni,H,G,Y,p.state.transmissionRenderTarget[A.id]),fr.upload(D,Ka(Bt),ni,pt)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(fr.upload(D,Ka(Bt),ni,pt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Se.setValue(D,"center",O.center),Se.setValue(D,"modelViewMatrix",O.modelViewMatrix),Se.setValue(D,"normalMatrix",O.normalMatrix),Se.setValue(D,"modelMatrix",O.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const qe=H.uniformsGroups;for(let Ze=0,Ar=qe.length;Ze<Ar;Ze++){const Qi=qe[Ze];Xt.update(Qi,Ke),Xt.bind(Qi,Ke)}}return Ke}function nh(A,N){A.ambientLightColor.needsUpdate=N,A.lightProbe.needsUpdate=N,A.directionalLights.needsUpdate=N,A.directionalLightShadows.needsUpdate=N,A.pointLights.needsUpdate=N,A.pointLightShadows.needsUpdate=N,A.spotLights.needsUpdate=N,A.spotLightShadows.needsUpdate=N,A.rectAreaLights.needsUpdate=N,A.hemisphereLights.needsUpdate=N}function sh(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,N,V){const H=at.get(A);H.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),at.get(A.texture).__webglTexture=N,at.get(A.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:V,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,N){const V=at.get(A);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0};const rh=D.createFramebuffer();this.setRenderTarget=function(A,N=0,V=0){C=A,M=N,E=V;let H=!0,O=null,ht=!1,Mt=!1;if(A){const Tt=at.get(A);if(Tt.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(D.FRAMEBUFFER,null),H=!1;else if(Tt.__webglFramebuffer===void 0)pt.setupRenderTarget(A);else if(Tt.__hasExternalTextures)pt.rebindTextures(A,at.get(A.texture).__webglTexture,at.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Nt=A.depthTexture;if(Tt.__boundDepthTexture!==Nt){if(Nt!==null&&at.has(Nt)&&(A.width!==Nt.image.width||A.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(A)}}const zt=A.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Mt=!0);const Gt=at.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Gt[N])?O=Gt[N][V]:O=Gt[N],ht=!0):A.samples>0&&pt.useMultisampledRTT(A)===!1?O=at.get(A).__webglMultisampledFramebuffer:Array.isArray(Gt)?O=Gt[V]:O=Gt,L.copy(A.viewport),I.copy(A.scissor),B=A.scissorTest}else L.copy(wt).multiplyScalar(G).floor(),I.copy(Vt).multiplyScalar(G).floor(),B=te;if(V!==0&&(O=rh),j.bindFramebuffer(D.FRAMEBUFFER,O)&&H&&j.drawBuffers(A,O),j.viewport(L),j.scissor(I),j.setScissorTest(B),ht){const Tt=at.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,Tt.__webglTexture,V)}else if(Mt){const Tt=N;for(let zt=0;zt<A.textures.length;zt++){const Gt=at.get(A.textures[zt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+zt,Gt.__webglTexture,V,Tt)}}else if(A!==null&&V!==0){const Tt=at.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Tt.__webglTexture,V)}b=-1},this.readRenderTargetPixels=function(A,N,V,H,O,ht,Mt,Rt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=at.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Mt!==void 0&&(Tt=Tt[Mt]),Tt){j.bindFramebuffer(D.FRAMEBUFFER,Tt);try{const zt=A.textures[Rt],Gt=zt.format,Nt=zt.type;if(!Z.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=A.width-H&&V>=0&&V<=A.height-O&&(A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Rt),D.readPixels(N,V,H,O,Ut.convert(Gt),Ut.convert(Nt),ht))}finally{const zt=C!==null?at.get(C).__webglFramebuffer:null;j.bindFramebuffer(D.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(A,N,V,H,O,ht,Mt,Rt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=at.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Mt!==void 0&&(Tt=Tt[Mt]),Tt)if(N>=0&&N<=A.width-H&&V>=0&&V<=A.height-O){j.bindFramebuffer(D.FRAMEBUFFER,Tt);const zt=A.textures[Rt],Gt=zt.format,Nt=zt.type;if(!Z.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ie=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ie),D.bufferData(D.PIXEL_PACK_BUFFER,ht.byteLength,D.STREAM_READ),A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Rt),D.readPixels(N,V,H,O,Ut.convert(Gt),Ut.convert(Nt),0);const fe=C!==null?at.get(C).__webglFramebuffer:null;j.bindFramebuffer(D.FRAMEBUFFER,fe);const Ae=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await ch(D,Ae,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ie),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ht),D.deleteBuffer(ie),D.deleteSync(Ae),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,N=null,V=0){const H=Math.pow(2,-V),O=Math.floor(A.image.width*H),ht=Math.floor(A.image.height*H),Mt=N!==null?N.x:0,Rt=N!==null?N.y:0;pt.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,Mt,Rt,O,ht),j.unbindTexture()};const ah=D.createFramebuffer(),oh=D.createFramebuffer();this.copyTextureToTexture=function(A,N,V=null,H=null,O=0,ht=null){ht===null&&(O!==0?(bs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=O,O=0):ht=0);let Mt,Rt,Tt,zt,Gt,Nt,ie,fe,Ae;const xe=A.isCompressedTexture?A.mipmaps[ht]:A.image;if(V!==null)Mt=V.max.x-V.min.x,Rt=V.max.y-V.min.y,Tt=V.isBox3?V.max.z-V.min.z:1,zt=V.min.x,Gt=V.min.y,Nt=V.isBox3?V.min.z:0;else{const si=Math.pow(2,-O);Mt=Math.floor(xe.width*si),Rt=Math.floor(xe.height*si),A.isDataArrayTexture?Tt=xe.depth:A.isData3DTexture?Tt=Math.floor(xe.depth*si):Tt=1,zt=0,Gt=0,Nt=0}H!==null?(ie=H.x,fe=H.y,Ae=H.z):(ie=0,fe=0,Ae=0);const ge=Ut.convert(N.format),Bt=Ut.convert(N.type);let Me;N.isData3DTexture?(pt.setTexture3D(N,0),Me=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(pt.setTexture2DArray(N,0),Me=D.TEXTURE_2D_ARRAY):(pt.setTexture2D(N,0),Me=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);const oe=D.getParameter(D.UNPACK_ROW_LENGTH),Ke=D.getParameter(D.UNPACK_IMAGE_HEIGHT),pn=D.getParameter(D.UNPACK_SKIP_PIXELS),Qe=D.getParameter(D.UNPACK_SKIP_ROWS),Qn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,xe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,zt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Gt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Nt);const Se=A.isDataArrayTexture||A.isData3DTexture,ni=N.isDataArrayTexture||N.isData3DTexture;if(A.isDepthTexture){const si=at.get(A),qe=at.get(N),Ze=at.get(si.__renderTarget),Ar=at.get(qe.__renderTarget);j.bindFramebuffer(D.READ_FRAMEBUFFER,Ze.__webglFramebuffer),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ar.__webglFramebuffer);for(let Qi=0;Qi<Tt;Qi++)Se&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,at.get(A).__webglTexture,O,Nt+Qi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,at.get(N).__webglTexture,ht,Ae+Qi)),D.blitFramebuffer(zt,Gt,Mt,Rt,ie,fe,Mt,Rt,D.DEPTH_BUFFER_BIT,D.NEAREST);j.bindFramebuffer(D.READ_FRAMEBUFFER,null),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(O!==0||A.isRenderTargetTexture||at.has(A)){const si=at.get(A),qe=at.get(N);j.bindFramebuffer(D.READ_FRAMEBUFFER,ah),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,oh);for(let Ze=0;Ze<Tt;Ze++)Se?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,si.__webglTexture,O,Nt+Ze):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,si.__webglTexture,O),ni?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,qe.__webglTexture,ht,Ae+Ze):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,qe.__webglTexture,ht),O!==0?D.blitFramebuffer(zt,Gt,Mt,Rt,ie,fe,Mt,Rt,D.COLOR_BUFFER_BIT,D.NEAREST):ni?D.copyTexSubImage3D(Me,ht,ie,fe,Ae+Ze,zt,Gt,Mt,Rt):D.copyTexSubImage2D(Me,ht,ie,fe,zt,Gt,Mt,Rt);j.bindFramebuffer(D.READ_FRAMEBUFFER,null),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ni?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Me,ht,ie,fe,Ae,Mt,Rt,Tt,ge,Bt,xe.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(Me,ht,ie,fe,Ae,Mt,Rt,Tt,ge,xe.data):D.texSubImage3D(Me,ht,ie,fe,Ae,Mt,Rt,Tt,ge,Bt,xe):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ht,ie,fe,Mt,Rt,ge,Bt,xe.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ht,ie,fe,xe.width,xe.height,ge,xe.data):D.texSubImage2D(D.TEXTURE_2D,ht,ie,fe,Mt,Rt,ge,Bt,xe);D.pixelStorei(D.UNPACK_ROW_LENGTH,oe),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ke),D.pixelStorei(D.UNPACK_SKIP_PIXELS,pn),D.pixelStorei(D.UNPACK_SKIP_ROWS,Qe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Qn),ht===0&&N.generateMipmaps&&D.generateMipmap(Me),j.unbindTexture()},this.initRenderTarget=function(A){at.get(A).__webglFramebuffer===void 0&&pt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?pt.setTextureCube(A,0):A.isData3DTexture?pt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?pt.setTexture2DArray(A,0):pt.setTexture2D(A,0),j.unbindTexture()},this.resetState=function(){M=0,E=0,C=null,j.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}const pe=Math.PI*2,bt=(s,t=0,e=1)=>Math.min(e,Math.max(t,s)),rt=(s,t,e)=>s+(t-s)*e,J=(s,t,e)=>{const i=bt((e-s)/(t-s));return i*i*(3-2*i)},Wn=(s,t,e)=>bt((e-s)/(t-s)),y0=s=>1-(1-s)**3,Rs=s=>s<.5?4*s*s*s:1-(-2*s+2)**3/2,se=(s,t,e,i)=>rt(s,t,1-Math.exp(-e*i)),Ui=s=>()=>{s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},dr=s=>{let t=Math.imul((s|0)^2654435769,2246822507);return t^=t>>>13,t=Math.imul(t,3266489909),t^=t>>>16,(t>>>0)/4294967296},lr=(s,t)=>dr(Math.imul(s|0,73856093)^Math.imul(t|0,19349663)),Qt=(s,t)=>{const e=Math.floor(s),i=Math.floor(t),n=s-e,r=t-i,a=n*n*(3-2*n),o=r*r*(3-2*r);return rt(rt(lr(e,i),lr(e+1,i),a),rt(lr(e,i+1),lr(e+1,i+1),a),o)};function je(s,t,e,i={}){const n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"));const r=new Vh(n);return r.colorSpace=i.srgb===!1?"":$e,r.anisotropy=8,i.repeat&&(r.wrapS=r.wrapT=1e3),r}const M0=new Ac,ys=(s,t={})=>new Promise((e,i)=>M0.load(s,n=>{n.colorSpace=t.srgb===!1?"":$e,n.anisotropy=8,t.repeat&&(n.wrapS=n.wrapT=1e3),e(n)},void 0,i));let S0=null;const b0=()=>S0??=je(256,256,s=>{const t=Ui(4),e=s.createImageData(256,256);for(let i=0;i<256;i++)for(let n=0;n<256;n++){const r=128+60*(t()-.5)+70*(Qt(n/9,i/9)-.5)+40*(Qt(n/3+50,i/3)-.5);e.data.set([r,r,r,255],(i*256+n)*4)}s.putImageData(e,0,0)},{srgb:!1,repeat:!0}),Ce=(s,t,e,i=0,n=3)=>{if(!i)return new Be(s,t,e);const r=w0(s-2*i,e-2*i,Math.max(.001,i)),a=new dn(r,{depth:t-2*i,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:n,curveSegments:5});return a.translate(0,0,-(t-2*i)/2),a.rotateX(-Math.PI/2),a},w0=(s,t,e)=>{const i=new Zn,n=-s/2,r=-t/2;return e=Math.min(e,s/2,t/2),i.moveTo(n+e,r),i.lineTo(n+s-e,r),i.quadraticCurveTo(n+s,r,n+s,r+e),i.lineTo(n+s,r+t-e),i.quadraticCurveTo(n+s,r+t,n+s-e,r+t),i.lineTo(n+e,r+t),i.quadraticCurveTo(n,r+t,n,r+t-e),i.lineTo(n,r+e),i.quadraticCurveTo(n,r,n+e,r),i},hi=(s,t=40)=>new As((s[0][1]>s[s.length-1][1]?[...s].reverse():s).map(([e,i])=>new it(e,i)),t);class pr{constructor(t,e,i){this.count=t,this.sides=e,this.radius=i,this.p=new Float32Array(t*(e+1)*3),this.n=new Float32Array(this.p.length);const n=new Float32Array(t*(e+1)*2),r=[];for(let a=0;a<t;a++)for(let o=0;o<=e;o++)if(n.set([a,o/e],(a*(e+1)+o)*2),a<t-1&&o<e){const l=a*(e+1)+o,c=l+e+1;r.push(l,l+1,c,l+1,c+1,c)}this.geo.setAttribute("position",new ke(this.p,3)),this.geo.setAttribute("normal",new ke(this.n,3)),this.geo.setAttribute("uv",new ke(n,2)),this.geo.setIndex(r)}geo=new Pe;p;n;set(t){const e=new R,i=new R(.3,1,.2).normalize(),n=new R,{count:r,sides:a}=this;for(let o=0;o<r;o++){const l=Math.max(0,o-1)*3,c=Math.min(r-1,o+1)*3;e.set(t[c]-t[l],t[c+1]-t[l+1],t[c+2]-t[l+2]),e.lengthSq()<1e-9&&e.set(1,0,0),e.normalize(),i.addScaledVector(e,-i.dot(e)),i.lengthSq()<1e-6&&i.set(e.y,-e.x,.01),i.normalize(),n.crossVectors(e,i);const h=typeof this.radius=="number"?this.radius:this.radius(o);for(let u=0;u<=a;u++){const f=u/a*pe,d=Math.cos(f),g=Math.sin(f),x=(o*(a+1)+u)*3,m=i.x*d+n.x*g,p=i.y*d+n.y*g,_=i.z*d+n.z*g;this.n[x]=m,this.n[x+1]=p,this.n[x+2]=_,this.p[x]=t[o*3]+m*h,this.p[x+1]=t[o*3+1]+p*h,this.p[x+2]=t[o*3+2]+_*h}}this.geo.attributes.position.needsUpdate=this.geo.attributes.normal.needsUpdate=!0}}let T0=null;const E0=()=>T0??=je(128,128,s=>{const t=s.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"#fff"),t.addColorStop(.18,"rgba(255,255,255,.62)"),t.addColorStop(.45,"rgba(255,255,255,.17)"),t.addColorStop(.75,"rgba(255,255,255,.035)"),t.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=t,s.fillRect(0,0,128,128)}),Tr="films-table",Zl=s=>`/${Tr}/${encodeURIComponent(s)}.jpg`;async function A0(s,t){try{const e=document.createElement("canvas"),i=Math.min(1,960/Math.max(t.videoWidth,t.videoHeight));if(!t.videoWidth||!("caches"in window))return;e.width=Math.round(t.videoWidth*i),e.height=Math.round(t.videoHeight*i),e.getContext("2d").drawImage(t,0,0,e.width,e.height);const n=await new Promise(r=>e.toBlob(r,"image/jpeg",.84));n&&await(await caches.open(Tr)).put(Zl(s),new Response(n))}catch{}}async function R0(s){try{return await(await(await caches.open(Tr)).match(Zl(s)))?.blob()??null}catch{return null}}async function C0(){try{await caches.delete(Tr)}catch{}}class P0{v=document.createElement("video");id="";silent=!1;paused=!1;live;seen=0;onwait=()=>{};onfail=()=>{};blessed=!1;wanted=!1;timer=0;fixed;constructor(t,e){const i=this.v;i.playsInline=!0,i.setAttribute("playsinline",""),i.preload="none",i.disablePictureInPicture=!0,i.setAttribute("aria-hidden","true"),i.tabIndex=-1,e&&(i.crossOrigin="anonymous"),t.append(i);const n=navigator;try{n.audioSession&&(n.audioSession.type="playback")}catch{}i.volume=.5,this.fixed=i.volume!==.5,i.volume=1;const r=this.live=new Gh(i);r.colorSpace="",r.generateMipmaps=!1,r.minFilter=r.magFilter=1006;const a=(o,l)=>{this.seen=l.mediaTime,i.requestVideoFrameCallback(a)};i.requestVideoFrameCallback?.(a),i.addEventListener("waiting",()=>{this.wanted&&!this.paused&&this.onwait(!0)}),i.addEventListener("playing",()=>this.onwait(!1)),i.addEventListener("error",()=>{i.src&&this.wanted&&this.onfail()})}load(t,e,i){this.still();const n=this.v;if(this.id===t&&!n.error){Math.abs(n.currentTime-i)>.02&&n.paused&&(n.currentTime=i);return}this.id=t,this.seen=i,n.preload="auto",n.src=e,n.load(),n.currentTime=i}bless(){if(this.blessed)return;const t=this.v;if(!t.src||!t.paused)return;t.muted=!1;const e=t.currentTime,i=t.play();i&&i.then(()=>{this.blessed=!0,this.wanted||(t.pause(),t.currentTime=e)}).catch(()=>{})}async play(t){this.still();const e=this.v;this.wanted=!0,this.paused=!1,this.silent=!1,Math.abs(e.currentTime-t)>.04&&(e.currentTime=t),e.muted=!1,e.volume=1;try{await e.play(),this.blessed=!0}catch{if(!this.wanted)return;e.muted=!0,this.silent=!0;try{await e.play()}catch{}}}pause(){this.paused=!0,this.v.pause()}async resume(){if(!this.wanted)return!1;try{return await this.v.play(),this.paused=!1,!0}catch{}try{return this.v.muted=!0,await this.v.play(),this.silent=!0,this.paused=!1,!0}catch{return this.v.muted=!1,this.paused=!0,!1}}seek(t){this.v.currentTime=t,this.seen=t}sound(){const t=this.v;t.muted=!1,this.silent=!1,t.play().then(()=>{this.blessed=!0}).catch(()=>{t.muted=!0,this.silent=!0,t.play().catch(()=>{})})}stop(t){this.wanted=!1,this.after=t,this.onwait(!1);const e=this.v;if(this.fixed||e.paused||document.hidden){this.timer=1,this.still();return}let i=0;clearInterval(this.timer),this.timer=window.setInterval(()=>{i+=.1,e.volume=Math.max(0,1-i)**2,i>=1&&this.still()},25)}after;still(){if(!this.timer)return;clearInterval(this.timer),this.timer=0,this.v.pause(),this.v.volume=1;const t=this.after;this.after=void 0,t?.()}shown(){return new Promise(t=>{const e=this.v;let i=!1;const n=()=>{i||(i=!0,t())};e.requestVideoFrameCallback?e.requestVideoFrameCallback(n):e.addEventListener("timeupdate",n,{once:!0}),!e.paused&&e.readyState>=3&&setTimeout(n,400)})}get ready(){return this.v.readyState>=2&&this.v.videoWidth>0&&!this.v.seeking}}const gt=(s,t,e)=>({db:s,trim:t,made:e}),sl={"table-lean":gt(-36,.746,(s,{at:t})=>s.burst({dur:.34,f:420,to:900,q:.5,g:.2,a:.12,at:t})),"table-thump":gt(-15,1.01,(s,{at:t})=>{s.knock(.8,.5,t),s.burst({dur:.2,f:140,g:.6,type:"lowpass",at:t});for(let e=0;e<5;e++)s.click(.05,1400+s.r()*1800,t+.05+s.r()*.16)}),"table-nudge":gt(-30,.435,(s,{at:t,pan:e})=>{s.knock(.3,1.5,t,e)}),"arm-sweep":gt(-22,2.07,(s,{at:t})=>{s.burst({dur:.7,f:500,to:1500,q:.6,g:.3,a:.16,at:t}),s.burst({dur:.6,f:240,g:.3,type:"lowpass",a:.1,at:t})}),"fall-wood":gt(-15,1.32,(s,{at:t,pan:e})=>{s.knock(.6,.9,t,e),s.knock(.4,1.3,t+.11,e),s.knock(.25,1.6,t+.2,e)}),"fall-stone":gt(-15,.728,(s,{at:t})=>{s.stone(.8,t),s.stone(.4,t+.12)}),"fall-tin":gt(-15,1.7,(s,{at:t,pan:e})=>{for(let i=0;i<6;i++)s.ring([[900+s.r()*2400,.4,.22],[2100+s.r()*3e3,.25,.14]],{g:.3,at:t+i*.045*(1+s.r()),pan:e});s.knock(.4,1.1,t,e)}),"fall-paper":gt(-19,1.91,(s,{at:t,pan:e})=>{s.burst({dur:.14,f:1500,to:700,q:.6,g:.34,a:.01,at:t,pan:e}),s.knock(.2,1.7,t,e),s.burst({dur:.1,f:2400,to:1400,q:.8,g:.2,at:t+.13,pan:e})}),"fall-bread":gt(-18,1.6,(s,{at:t,pan:e})=>{s.knock(.35,.9,t,e);for(let i=0;i<12;i++)s.burst({dur:.01,f:1200+s.r()*3e3,q:1.6,g:.24*s.r(),at:t+s.r()*.22,pan:e})}),"tape-off":gt(-28,5.08,(s,{at:t})=>s.burst({dur:.09,f:2600,to:1500,q:1.2,g:.1,at:t})),"thing-down":gt(-19,.895,(s,{at:t,k:e})=>{s.knock(.55,.7+e*.6,t)}),"name-written":gt(-30,8.77,(s,{at:t})=>{for(let e=0;e<20;e++)s.burst({dur:.06,f:2300+700*Math.sin(e*1.5),q:1.6,g:.05,a:.02,at:t+e*.074})}),"match-out-of-box":gt(-27,2.22,(s,{at:t})=>{s.burst({dur:.16,f:1900,to:2700,q:1.1,g:.2,a:.04,at:t}),s.click(.16,1800,t+.17)}),"match-fizzle":gt(-25,1.44,(s,{at:t})=>s.burst({dur:.34,f:1300,to:420,q:.5,g:.3,a:.05,at:t})),"match-strike":gt(-14,2.11,(s,{at:t})=>{s.burst({dur:.13,f:3200,to:5200,q:.5,g:.5,a:.01,at:t}),s.burst({dur:.75,f:900,to:340,q:.4,g:.7,at:t+.07,a:.09,type:"lowpass"}),s.burst({dur:.5,f:6400,to:2600,q:.5,g:.26,at:t+.08,a:.05});for(let e=0;e<9;e++)s.burst({dur:.01,f:3e3+s.r()*4e3,q:2,g:.25*s.r(),at:t+.1+s.r()*.5})}),"match-falls":gt(-28,.969,(s,{at:t})=>{s.knock(.16,2.4,t),s.click(.1,2600,t+.06)}),"one-more-in":gt(-24,1.28,(s,{at:t})=>{s.burst({dur:.7,f:520,to:900,q:.4,g:.4,a:.3,type:"lowpass",at:t}),s.burst({dur:.6,f:4200,to:3e3,q:.5,g:.1,a:.3,at:t})}),"one-more-out":gt(-32,3,(s,{at:t})=>{for(let e=0;e<22;e++)s.burst({dur:.008,f:2400+s.r()*3600,q:2,g:.2*s.r()*(1-e/26),at:t+e*.11+s.r()*.08});s.burst({dur:1.6,f:300,q:.5,g:.1,a:.5,type:"lowpass",at:t})}),"one-more-leave":gt(-20,1.68,(s,{at:t})=>{s.burst({dur:.95,f:700,to:1500,q:.4,g:.34,a:.25,at:t});for(let e=0;e<34;e++)s.burst({dur:.007+s.r()*.012,f:1700+s.r()*4200,q:1.8,g:.55*s.r()**2,at:t+s.r()*1.05});s.burst({dur:.32,f:1500,to:380,q:.5,g:.34,a:.03,at:t+1.05})}),"thread-touch":gt(-32,9.63,(s,{at:t})=>s.click(.08,900,t)),"thread-twang":gt(-25,1.07,(s,{at:t,k:e})=>s.ring([[190+260*e,.5,.3],[(190+260*e)*2.01,.2,.18]],{g:.3,type:"triangle",bend:1.05,at:t})),"thread-snap":gt(-16,2.75,(s,{at:t})=>{s.click(.8,1500,t),s.ring([[450,.5,.3],[905,.2,.18]],{g:.3,type:"triangle",bend:1.05,at:t}),s.click(.35,3200,t+.05)}),"lamp-off":gt(-25,.648,(s,{at:t})=>{s.click(.4,1500,t),s.ring([[118,.6,.5]],{g:.3,bend:1.4,at:t})}),"lamp-on":gt(-21,2.04,(s,{at:t})=>{s.click(.7,1700,t),s.click(.2,900,t+.05),s.ring([[118,.5,.7],[236,.2,.5]],{g:.16,at:t+.04})}),"loose-end-in":gt(-27,1.4,(s,{at:t})=>{s.burst({dur:1,f:420,to:860,q:3.2,g:.6,a:.55,at:t+.12,room:.7}),s.burst({dur:.9,f:180,g:.4,a:.4,type:"lowpass",at:t+.1}),s.ring([[1318,.05,1.2],[1975,.03,1.1]],{g:.4,at:t+.35,room:.9})}),"loose-end-out":gt(-30,1.08,(s,{at:t})=>{s.burst({dur:1.2,f:320,to:200,q:.7,g:.3,a:.3,type:"lowpass",at:t}),s.ring([[523,.2,1.3],[784,.12,1.1]],{g:.2,at:t+.2,room:.8})}),"loose-end-leave":gt(-21,2.06,(s,{at:t})=>{for(let e=0;e<26;e++){const i=e/26;s.burst({dur:.028,f:1500+1300*(e%2)+900*i,q:2.4,g:.2+.16*i,a:.008,at:t+.06+i*.86,pan:e%2?.35:-.35})}s.ring([[240,.5,.2],[482,.2,.12]],{g:.3,type:"triangle",bend:1.3,at:t+.94})}),"crank-touch":gt(-28,8.04,(s,{at:t})=>s.click(.16,1300,t)),tine:gt(-20,.723,(s,{at:t,k:e})=>{const i=440*2**((e-69)/12);s.ring([[i,1,1.7*(600/(i+300))],[i*2.003,.22,.7],[i*5.41,.16,.16],[i*8.9,.07,.06]],{g:.22,at:t,room:.7}),s.burst({dur:.006,f:5200,g:.055,at:t,a:5e-4})}),"tine-broken":gt(-34,9.69,(s,{at:t})=>s.click(.05,3400,t)),"same-pins-in":gt(-27,1.82,(s,{at:t})=>{s.burst({dur:1.4,f:160,to:320,q:.8,g:.4,a:.5,type:"lowpass",at:t});for(let e=0;e<16;e++)s.click(.06+.02*s.r(),1500+s.r()*500,t+e*.085)}),"same-pins-out":gt(-28,1.94,(s,{at:t})=>{s.burst({dur:1.6,f:220,to:120,q:.8,g:.3,a:.2,type:"lowpass",at:t});for(let e=0;e<9;e++)s.click(.05,1500+s.r()*400,t+.1+e*.16*(1+e*.08))}),"same-pins-leave":gt(-24,2.33,(s,{at:t})=>{s.burst({dur:1.1,f:300,to:130,q:.8,g:.34,a:.1,type:"lowpass",at:t});for(let e=0;e<14;e++)s.click(.09,1700+s.r()*500,t+.04+e*.07)}),"arm-lift":gt(-25,1.81,(s,{at:t})=>{s.click(.22,1300,t),s.knock(.12,2.2,t+.02)}),"arm-rest":gt(-25,1.56,(s,{at:t})=>{s.click(.3,1100,t),s.knock(.14,2,t)}),"needle-down":gt(-18,1.83,(s,{at:t})=>{s.knock(.3,.8,t),s.burst({dur:.16,f:260,g:.5,type:"lowpass",at:t}),s.burst({dur:.03,f:2600,q:1.2,g:.2,at:t+.012})}),"needle-scratch":gt(-18,3.86,(s,{at:t})=>{for(const[e,i,n,r]of[[0,700,3600,.09],[.1,3300,500,.12],[.24,900,2600,.07]])s.burst({at:t+e,f:i,to:n,dur:r,q:3.2,g:.6,room:.15})}),"needle-up":gt(-22,5.71,(s,{at:t})=>{s.burst({dur:.05,f:420,to:1500,q:1,g:.4,at:t}),s.click(.3,1900,t+.03)}),crackle:gt(-35,8.5,(s,{at:t})=>{for(let e=0;e<3;e++)(!e||s.r()<.35)&&s.burst({dur:.004+s.r()*.006,f:1800+s.r()*3600,q:1.5,g:.1*(.6+.6*s.r()),at:t+s.r()*.09,a:4e-4})}),"one-turn-in":gt(-21,.794,(s,{at:t})=>{s.ring([[62,.7,2.4],[93,.3,2.2]],{g:.24,bend:1.7,at:t+.3}),s.burst({dur:1.5,f:1100,to:170,q:.5,g:.7,a:.75,type:"lowpass",at:t+.1,room:.5});for(let e=0;e<40;e++){const i=e/40;s.burst({dur:.005+.05*i*i,f:rt(4200,340,i**.6)*(.7+.6*s.r()),q:1.4,g:(.1+.22*i)*(.4+s.r()),at:t+.12+i*1.75+s.r()*.04,a:6e-4,room:.2+.5*i})}}),"one-turn-out":gt(-24,1.95,(s,{at:t})=>{s.burst({dur:1.5,f:180,to:1300,q:.5,g:.5,a:.2,type:"lowpass",at:t,room:.5})}),"one-turn-leave":gt(-22,.832,(s,{at:t})=>{s.burst({dur:.8,f:240,to:2600,q:.7,g:.4,a:.42,at:t,room:.4}),s.ring([[70,.6,.7]],{g:.3,bend:.6,at:t});for(let e=0;e<12;e++)s.burst({dur:.005,f:2400+s.r()*2600,q:1.5,g:.2*s.r(),at:t+.35+s.r()*.7,a:4e-4})}),"stone-lands":gt(-28,3.78,(s,{at:t})=>{s.click(.3,3e3,t),s.click(.16,3400,t+.09),s.click(.08,3700,t+.15)}),"stone-touch":gt(-29,5.7,(s,{at:t})=>{s.click(.14,700,t),s.burst({dur:.08,f:900,q:.7,g:.08,at:t})}),"stone-puff":gt(-28,1.03,(s,{at:t})=>s.burst({dur:.34,f:1300,to:420,q:.5,g:.3,a:.05,at:t})),"stone-turns":gt(-18,.682,(s,{at:t})=>s.stone(.6,t)),"word-of-mouth-in":gt(-20,1.06,(s,{at:t})=>{s.burst({dur:.75,f:1500,to:480,q:.9,g:.26,a:.04,room:.6,at:t}),s.burst({dur:.5,f:5200,to:3e3,q:.6,g:.07,a:.06,at:t}),s.stone(.3,t),s.burst({dur:1,f:130,to:210,q:.7,g:.5,a:.5,type:"lowpass",at:t+.15});for(let e=0;e<22;e++)s.burst({dur:.014,f:1300+s.r()*2400,q:1.8,g:.1*s.r(),at:t+.3+s.r()*.85})}),"word-of-mouth-out":gt(-25,.585,(s,{at:t})=>{s.stone(.3,t+.1),s.burst({dur:1.3,f:160,q:.7,g:.3,a:.3,type:"lowpass",at:t}),s.grit(.1,t+.3)}),"word-of-mouth-leave":gt(-21,1.51,(s,{at:t})=>{for(let e=0;e<9;e++)s.ring([[1500+s.r()*900,.4,.04],[3100+s.r()*900,.2,.025]],{g:.26,at:t+e*.055}),s.burst({dur:.03,f:2100,q:1.2,g:.2,at:t+e*.055});s.burst({dur:.9,f:3800,to:1700,q:.6,g:.24,a:.25,at:t+.5});for(let e=0;e<24;e++)s.burst({dur:.01,f:1500+s.r()*2600,q:1.8,g:.12*s.r(),at:t+.55+s.r()*.9})}),"switch-touch":gt(-32,7.74,(s,{at:t})=>s.click(.1,1500,t)),"switch-off":gt(-16,1.72,(s,{at:t})=>{s.click(.7,1900,t),s.click(.3,900,t+.012),s.knock(.35,1.7,t+.01),s.ring([[118,.5,.3]],{g:.12,bend:1.3,at:t+.02})}),"switch-on":gt(-17,1.78,(s,{at:t})=>{s.click(.7,2200,t),s.click(.25,1100,t+.014),s.knock(.3,1.9,t+.01),s.ring([[118,.4,.6],[236,.15,.4]],{g:.1,at:t+.05})}),"dont-wake-him-in":gt(-30,.664,(s,{at:t})=>{s.burst({dur:1.3,f:120,to:90,q:.7,g:.5,a:.5,type:"lowpass",at:t+.1,room:.6}),s.ring([[58,.4,1.3]],{g:.2,at:t+.2,room:.5})}),"dont-wake-him-out":gt(-32,1.2,(s,{at:t})=>s.burst({dur:1.1,f:150,to:100,q:.7,g:.4,a:.3,type:"lowpass",at:t,room:.5})),"dont-wake-him-leave":gt(-26,1.35,(s,{at:t})=>{s.ring([[900,.3,.05],[2300,.2,.04]],{g:.2,bend:2,at:t}),s.burst({dur:.35,f:1400,to:160,q:.8,g:.3,a:.01,at:t})}),"card-touch":gt(-30,3.55,(s,{at:t})=>{s.burst({dur:.07,f:2100,q:.8,g:.12,at:t}),s.click(.08,1200,t)}),"card-bend":gt(-29,2.76,(s,{at:t,k:e})=>{s.burst({dur:.09,f:1500+900*e,to:2300+900*e,q:1.1,g:.16,a:.02,at:t}),s.click(.06,1500+700*e,t+.03)}),"card-open":gt(-19,1.46,(s,{at:t})=>{s.burst({dur:.3,f:900,to:2600,q:.7,g:.34,a:.1,at:t}),s.knock(.3,1.8,t+.3),s.burst({dur:.05,f:2600,q:.8,g:.3,at:t+.3});for(let e=0;e<4;e++)s.click(.14,1500+s.r()*900,t+.36+e*.07)}),"card-shut":gt(-21,1.14,(s,{at:t})=>{s.burst({dur:.12,f:700,to:300,q:.6,g:.4,a:.01,at:t}),s.knock(.3,1.5,t)}),"says-who-in":gt(-26,1.06,(s,{at:t})=>{s.burst({dur:.8,f:600,to:1500,q:.6,g:.3,a:.4,at:t+.2,room:.4});for(let e=0;e<6;e++)s.click(.08,1300+s.r()*900,t+.35+e*.09)}),"says-who-out":gt(-28,1.04,(s,{at:t})=>{s.burst({dur:.9,f:1200,to:600,q:.6,g:.25,a:.3,at:t}),s.click(.12,1500,t+.7)}),"says-who-leave":gt(-24,1.51,(s,{at:t})=>{s.burst({dur:.75,f:1700,to:600,q:.8,g:.3,a:.35,at:t+.3});for(let e=0;e<5;e++)s.click(.1,1400+s.r()*800,t+.4+e*.08)}),"bread-touch":gt(-30,1.09,(s,{at:t})=>{s.knock(.12,1.4,t),s.click(.05,1900,t+.02)}),"bread-crackle":gt(-24,5.33,(s,{at:t,k:e})=>{for(let i=0;i<6+8*e;i++)s.burst({dur:.006+s.r()*.012,f:1300+s.r()*3600,q:1.8,g:.35*s.r(),at:t+s.r()*.16})}),"bread-tear":gt(-18,2.09,(s,{at:t})=>{s.burst({dur:.5,f:700,to:1700,q:.6,g:.3,a:.06,at:t});for(let e=0;e<46;e++){const i=e/46;s.burst({dur:.006+s.r()*.016,f:1e3+s.r()*4200,q:1.6,g:.5*s.r()*(1-.6*i),at:t+.02+i*.55+s.r()*.03})}s.knock(.2,1.1,t+.05)}),"bread-shut":gt(-24,.923,(s,{at:t})=>{s.knock(.3,1,t);for(let e=0;e<8;e++)s.burst({dur:.01,f:1500+s.r()*2600,q:1.8,g:.2*s.r(),at:t+s.r()*.12})}),"the-bread-in":gt(-24,1.11,(s,{at:t})=>{[196,293.7,440,587.3].forEach((e,i)=>s.ring([[e,.5,1.6],[e*2.003,.14,1.1]],{g:.13,at:t+.25+i*.07,room:1})),s.burst({dur:1.2,f:420,to:1100,q:.5,g:.22,a:.7,room:1,at:t+.1})}),"the-bread-out":gt(-28,1.56,(s,{at:t})=>{s.burst({dur:1.2,f:700,to:260,q:.6,g:.25,a:.3,type:"lowpass",at:t,room:.8});for(let e=0;e<9;e++)s.burst({dur:.01,f:1600+s.r()*2400,q:1.8,g:.16*s.r(),at:t+.6+s.r()*.7})}),"the-bread-leave":gt(-23,1.67,(s,{at:t})=>{s.burst({dur:.9,f:900,to:200,q:.6,g:.4,a:.2,type:"lowpass",at:t,room:.6}),s.ring([[293.7,.4,.5],[440,.2,.4]],{g:.12,bend:.8,at:t,room:.6})}),"man-touch":gt(-26,1.96,(s,{at:t})=>{s.click(.12,1100,t),s.knock(.1,2.3,t)}),"man-creak":gt(-27,4.11,(s,{at:t,k:e})=>{s.ring([[(330+240*e)*1,.4,.05],[(330+240*e)*2.7,.2,.03]],{g:.2,type:"sawtooth",bend:1.12,at:t}),s.click(.08,700+500*e,t)}),"ball-weak":gt(-24,1.09,(s,{at:t})=>{s.ring([[190,1,.07],[390,.4,.04]],{g:.3,bend:1.3,at:t}),s.burst({dur:.02,f:1300,g:.12,at:t})}),"ball-kick":gt(-13,.722,(s,{at:t})=>{s.ring([[92,1,.17],[178,.7,.09],[410,.35,.05],[980,.2,.022]],{g:.95,bend:1.9,at:t}),s.burst({dur:.035,f:1500,q:.6,g:.7,at:t}),s.burst({dur:.42,f:700,to:2100,q:.9,g:.2,a:.05,at:t+.03})}),"ball-bounce":gt(-20,.868,(s,{at:t,k:e})=>{s.ring([[150+60*e,1,.09],[310,.5,.05],[760,.25,.025]],{g:.5,bend:1.5,at:t}),s.burst({dur:.03,f:1100,g:.2,at:t})}),"ball-stopped":gt(-19,.819,(s,{at:t})=>{s.knock(.4,1.3,t),s.ring([[170,.8,.06]],{g:.4,at:t})}),"goal-up":gt(-22,.882,(s,{at:t})=>{s.knock(.36,1.5,t),s.ring([[1150,.3,.2],[2450,.14,.12]],{g:.2,at:t}),s.knock(.2,1.9,t+.07)}),"orbit-match-in":gt(-21,1.49,(s,{at:t})=>{s.burst({dur:.9,f:560,to:1050,q:.5,g:.34,a:.4,room:1,at:t}),s.burst({dur:.8,f:1300,to:1900,q:.7,g:.16,a:.4,room:1,at:t})}),"orbit-match-out":gt(-21,2.26,(s,{at:t})=>{s.burst({dur:1.5,f:520,to:900,q:.5,g:.26,a:.4,room:1,at:t}),s.burst({dur:1.3,f:1300,to:1700,q:.7,g:.12,a:.5,room:1,at:t})}),"orbit-match-leave":gt(-16,.604,(s,{at:t})=>{s.burst({dur:.3,f:420,to:2200,q:.8,g:.5,a:.24,at:t}),s.ring([[84,1,.2],[170,.5,.1]],{g:.8,bend:1.6,at:t+.34}),s.burst({dur:.05,f:900,q:.6,g:.5,at:t+.34})})},ua={"table-room":{db:-47,trim:.0543,f:[170,170],q:.5,type:"lowpass",tau:.8},"match-scrape":{db:-20,trim:.368,f:[1500,4200],q:.8},"thread-pull":{db:-27,trim:.216,f:[1500,3300],q:1.4},"arm-move":{db:-28,trim:.259,f:[900,1900],q:1.6},"stone-grit":{db:-27,trim:.239,f:[900,2100],q:1.1},"needle-hiss":{db:-38,trim:.0394,f:[2600,2600],q:.5}},L0={wood:"fall-wood",stone:"fall-stone",tin:"fall-tin",paper:"fall-paper",bread:"fall-bread"},D0=s=>10**(s/20);class I0{constructor(t){this.base=t}c=null;master;bus;room;noise;hush;loops=new Map;list=null;takes=new Map;asked=new Set;turn=new Map;trim=1;quietRoom=!1;r=()=>Math.random();wake(){try{if(!this.c){const t=window.AudioContext??window.webkitAudioContext;if(!t)return;this.build(new t),this.fetchList(),this.c.onstatechange=()=>{this.live&&!this.quietRoom&&this.ambient(!0)}}this.c&&this.c.state!=="running"&&this.c.resume().catch(()=>{})}catch{this.c=null}}build(t){this.c=t;const e=t.createDynamicsCompressor();e.threshold.value=-4,e.knee.value=2,e.ratio.value=12,e.attack.value=.002,e.release.value=.12;const i=t.createWaveShaper(),n=4097,r=new Float32Array(n),a=.88,o=.6;for(let f=0;f<n;f++){const d=f/(n-1)*2-1,g=Math.abs(d)*2;r[f]=Math.sign(d)*(g<o?g:o+(a-o)*Math.tanh((g-o)/(a-o)))}i.curve=r;const l=t.createGain();l.gain.value=.5*.79,e.connect(l),l.connect(i),i.connect(t.destination),this.hush=t.createBiquadFilter(),this.hush.type="lowpass",this.hush.frequency.value=19e3,this.hush.connect(e),this.master=t.createGain(),this.master.gain.value=1,this.master.connect(this.hush),this.bus=this.master,this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate);const c=this.noise.getChannelData(0);for(let f=0;f<c.length;f++)c[f]=Math.random()*2-1;const h=t.createBuffer(2,t.sampleRate*1.1,t.sampleRate);for(let f=0;f<2;f++){const d=h.getChannelData(f);let g=0;for(let x=0;x<d.length;x++){const m=x/t.sampleRate;g+=(Math.random()*2-1-g)*(.6-.42*Math.min(1,m*2)),d[x]=g*Math.exp(-m*6.2)*(m<.004?0:1)}}const u=t.createConvolver();u.buffer=h,this.room=t.createGain(),this.room.gain.value=.5,this.room.connect(u),u.connect(this.hush)}get live(){return!!this.c&&this.c.state==="running"}async fetchList(){try{const t=await fetch(`${this.base}list.json`);this.list=t.ok?await t.json():{}}catch{this.list={}}this.want("table"),this.want("arm-sweep"),this.want("fall"),this.want("thing"),this.want("tape"),this.want("name");for(const t of this.asked)this.want(t,!0);this.live&&!this.quietRoom&&this.ambient(!0)}want(t,e=!1){if(!(this.asked.has(t)&&!e)&&(this.asked.add(t),!(!this.list||!this.c))){for(const[i,n]of Object.entries(this.list))if(i.startsWith(t)&&!this.takes.has(i)){this.takes.set(i,[]);for(const r of n)this.fetchTake(i,r)}}}async fetchTake(t,e){try{const i=await(await fetch(this.base+e)).arrayBuffer(),n=await this.c.decodeAudioData(i),r=sl[t]?.db??ua[t]?.db??-20;n.fit=D0(r)/Math.max(U0(n),1e-4),this.takes.get(t).push(ua[t]?F0(this.c,n):n);const a=this.loops.get(t);a&&(a.s.stop(),this.loops.delete(t)),t==="table-room"&&!this.quietRoom&&this.ambient(!0)}catch{}}take(t){const e=this.takes.get(t);if(!e?.length)return null;const i=this.turn.get(t)??-1;let n=Math.floor(Math.random()*e.length);return e.length>1&&n===i&&(n=(n+1)%e.length),this.turn.set(t,n),e[n]}play(t,{g:e=1,k:i=.5,at:n=0,pan:r=0,rate:a=1}={}){if(!this.live)return;const o=this.c,l=sl[t];if(!l)return;const c=o.createGain(),h=this.take(t);let u=this.master;if(r&&o.createStereoPanner!==void 0){const f=o.createStereoPanner();f.pan.value=bt(r,-1,1),f.connect(u),u=f}if(c.connect(u),h){const f=o.createBufferSource();f.buffer=h,f.playbackRate.value=t==="tine"?2**((i-69)/12):a,c.gain.value=e*h.fit,f.connect(c),f.start(o.currentTime+n);return}c.gain.value=e*l.trim,this.bus=c,this.trim=e*l.trim,l.made(this,{g:e,k:i,at:n,pan:0}),this.bus=this.master,this.trim=1}loop(t,e,i=.5){if(!this.live)return;const n=this.c,r=ua[t];let a=this.loops.get(t);const o=this.takes.get(t)?.[0]??null;if(!a){if(e<=0)return;const l=n.createBufferSource();l.buffer=o??this.noise,l.loop=!0;const c=n.createGain();c.gain.value=0;let h=null;o?l.connect(c):(h=n.createBiquadFilter(),h.type=r.type??"bandpass",h.Q.value=r.q,l.connect(h).connect(c)),c.connect(this.master),l.start(0,o?0:Math.random()),a={g:c,f:h,s:l},this.loops.set(t,a)}a.f?a.f.frequency.setTargetAtTime(rt(r.f[0],r.f[1],bt(i)),n.currentTime,.02):r.f[0]!==r.f[1]&&a.s.playbackRate.setTargetAtTime(rt(.8,1.3,bt(i)),n.currentTime,.03),a.g.gain.setTargetAtTime(e*(o?o.fit:r.trim),n.currentTime,r.tau??(e>0?.018:.05))}quiet(){for(const[t]of this.loops)t!=="table-room"&&this.loop(t,0)}ambient(t){this.quietRoom=!t,this.live&&this.loop("table-room",t?1:0)}hushed(t){this.live&&this.hush.frequency.setTargetAtTime(t>0?320:19e3,this.c.currentTime,.07)}crash(t,e=0){this.play(L0[t]??"fall-wood",{pan:e})}to(t,e,i=0){const n=this.c;let r=t;if(i&&n.createStereoPanner!==void 0){const a=n.createStereoPanner();a.pan.value=bt(i,-1,1),t.connect(a),r=a}if(r.connect(this.bus),e){const a=n.createGain();a.gain.value=e*this.trim,r.connect(a),a.connect(this.room)}}burst(t){if(!this.live)return;const e=this.c,{dur:i=.1,f:n=2e3,to:r,q:a=.8,g:o=.3,type:l="bandpass",at:c=0,a:h=.002,room:u=.25,pan:f}=t,d=e.currentTime+c,g=e.createBufferSource();g.buffer=this.noise;const x=e.createBiquadFilter();x.type=l,x.Q.value=a,x.frequency.setValueAtTime(n,d),r&&x.frequency.exponentialRampToValueAtTime(r,d+i);const m=e.createGain();m.gain.setValueAtTime(1e-4,d),m.gain.exponentialRampToValueAtTime(Math.max(o,2e-4),d+h),m.gain.exponentialRampToValueAtTime(1e-4,d+h+i),g.connect(x).connect(m),this.to(m,u,f),g.start(d,this.r()*.4),g.stop(d+h+i+.05)}ring(t,e={}){if(!this.live)return;const i=this.c,{at:n=0,g:r=1,bend:a=1,room:o=.3,pan:l,type:c="sine"}=e,h=i.currentTime+n,u=i.createGain();u.gain.value=r,this.to(u,o,l);for(const[f,d,g]of t){const x=i.createOscillator(),m=i.createGain();x.type=c,x.frequency.setValueAtTime(f*a,h),a!==1&&x.frequency.exponentialRampToValueAtTime(f,h+.03),m.gain.setValueAtTime(1e-4,h),m.gain.exponentialRampToValueAtTime(d,h+.0015),m.gain.exponentialRampToValueAtTime(1e-4,h+g),x.connect(m).connect(u),x.start(h),x.stop(h+g+.02)}}knock(t=.5,e=1,i=0,n=0){this.ring([[118*e,.9,.12],[236*e,.5,.07],[412*e,.3,.045],[930*e,.12,.02]],{g:t,bend:1.25,at:i,pan:n}),this.burst({dur:.018,f:1500*e,g:t*.35,at:i,pan:n})}click(t=.3,e=2600,i=0){this.burst({dur:.012,f:e,q:1.6,g:t,at:i,a:6e-4}),this.ring([[e*.42,.25,.018]],{g:t,at:i})}grit(t=.12,e=0){for(let i=0;i<8;i++)this.burst({dur:.012,f:1500+this.r()*2600,q:1.8,g:t*this.r(),at:e+i*.03+this.r()*.03})}stone(t=.6,e=0){this.ring([[92,1,.16],[171,.7,.1],[388,.35,.06],[1240,.16,.03]],{g:t,bend:1.3,at:e}),this.grit(.18,e)}}function U0(s){let t=0;const e=Math.round(s.sampleRate*.05);for(let i=0;i<s.numberOfChannels;i++){const n=s.getChannelData(i);for(let r=0;r<n.length;r+=e>>1){let a=0;const o=Math.min(n.length,r+e);for(let l=r;l<o;l++)a+=n[l]*n[l];t=Math.max(t,Math.sqrt(a/e))}}return t}function F0(s,t){const e=Math.min(Math.round(t.sampleRate*.35),t.length>>2),i=s.createBuffer(t.numberOfChannels,t.length-e,t.sampleRate);for(let n=0;n<t.numberOfChannels;n++){const r=t.getChannelData(n),a=i.getChannelData(n);for(let o=0;o<a.length;o++){const l=o<e?o/e:1;a[o]=o<e?r[o]*Math.sqrt(l)+r[t.length-e+o]*Math.sqrt(1-l):r[o]}}return i.fit=t.fit,i}const re=(s,t,e,i=[0,1,0],n=16/9)=>({eye:new R(...s),at:new R(...t),up:new R(...i).normalize(),fov:e,aspect:n}),Pi=new Il(new Uint8Array([0,0,0,255]),1,1);Pi.needsUpdate=!0;class Yn{constructor(t){this.group=t}u={uPM:{value:new Kt},uPT:{value:Pi},uPK:{value:0},uPL:{value:new Ot(1,1,1)},uPE:{value:new R},uPLit:{value:0},uPF:{value:0},uPC:{value:0},uPFar:{value:1e9},uPX:{value:0}};base=new Kt;eye=new R;aim(t){const e=new Ue(t.fov,t.aspect??1.7777777777777777,.001,1e3);return e.position.copy(t.eye),e.up.copy(t.up),e.lookAt(t.at),e.updateMatrixWorld(),this.base.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.eye.copy(t.eye),this}show(t,e,i=0,n=0){t&&(this.u.uPT.value=t),this.u.uPK.value=t||this.u.uPT.value!==Pi?e:0,this.u.uPLit.value=i,this.u.uPF.value=n}update(){const t=this.group.matrixWorld;this.u.uPM.value.copy(t).invert().premultiply(this.base),this.u.uPE.value.copy(this.eye).applyMatrix4(t)}}const N0={uExpo:{value:1}};function Jl(s,t,e,i="",n=""){return s.onBeforeCompile=r=>{Object.assign(r.uniforms,N0,t?.u),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <project_vertex>",`#include <project_vertex>
      vec4 wp_=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        wp_=instanceMatrix*wp_;
      #endif
      vWP=(modelMatrix*wp_).xyz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vWP; uniform float uExpo;
      ${t?"uniform mat4 uPM; uniform sampler2D uPT; uniform float uPK,uPLit,uPF,uPC,uPFar,uPX; uniform vec3 uPE; uniform vec3 uPL;":""}
      vec3 tone_(vec3 x){ x*=uExpo; x=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14); return pow(clamp(x,0.,1.),vec3(1./2.2)); }`).replace("#include <tonemapping_fragment>",`vec3 lit_=gl_FragColor.rgb; gl_FragColor.rgb=tone_(gl_FragColor.rgb);
      ${t?`if(uPK>.001){ vec4 q_=uPM*vec4(vWP,1.); vec2 p_=q_.xy/q_.w*.5+.5; vec2 e_=min(p_,1.-p_); float o_=max(0.,-min(e_.x,e_.y)); float in_=step(0.,q_.w)*smoothstep(-.001,.012+.42*(1.-uPK),min(e_.x,e_.y)); if(uPC>.5){ if(uPC>1.5){ p_=abs(p_); p_=1.-abs(1.-p_); if(uPC<2.5) p_.y=min(p_.y,.385); } p_=clamp(p_,uPC>2.5?.002:.012,uPC>2.5?.998:.988); in_=step(0.,q_.w)*(uPC>1.5?exp(-9.*o_):1.); } in_*=step(q_.w,uPFar);
        if(in_>0.){ if(uPF>0.){ vec3 n_=normalize(cross(dFdx(vWP),dFdy(vWP))); float h_=max(uPF-1.,0.); in_*=mix(1.,smoothstep(.16+.44*h_,.5+.32*h_,abs(dot(n_,normalize(uPE-vWP)))),min(uPF,1.)); }
          vec3 f_=texture2D(uPT,p_).rgb*uPL; ${n} if(uPLit>0.){ float a_=max(dot(diffuseColor.rgb,vec3(.3333)),.02); float l_=dot(lit_,vec3(.3,.5,.2))/a_; f_=mix(f_,tone_(pow(f_,vec3(2.2))*clamp(l_,0.,2.6)*.95),uPLit); }
          gl_FragColor.rgb=mix(gl_FragColor.rgb,f_,uPK*in_); } }`:""}`).replace("#include <colorspace_fragment>",s.transparent?"":"gl_FragColor.a=clamp((log2(distance(vWP,cameraPosition))+6.)/15.,0.,1.);"),e?.(r)},s.customProgramCacheKey=()=>`${i}${t?"p":""}${s.transparent?"t":""}${n?"l":""}`,s.transparent&&(s.depthWrite=!1,s.blending=5,s.blendSrc=204,s.userData.add?s.blendDst=201:s.blendDst=205,s.blendSrcAlpha=200,s.blendDstAlpha=201),s}const vt=s=>{const{proj:t,worn:e,more:i,key:n,look:r,...a}=s,o=a.clearcoat||a.sheen||a.transmission?new Mc(a):new Ha(a);return e!==void 0&&!o.bumpMap&&(o.bumpMap=b0(),o.bumpScale=e),Jl(o,t,i,n,r)},Ci=(s,t)=>{const e=new Ll({map:E0(),color:s,transparent:!0,depthWrite:!1,opacity:0});e.blending=5,e.blendSrc=204,e.blendDst=201,e.blendSrcAlpha=200,e.blendDstAlpha=201;const i=new Nh(e);return i.scale.setScalar(t),i.renderOrder=8,i},fa="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }";class O0{constructor(t){this.canvas=t;const e=this.r=new x0({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1});e.toneMapping=0,e.outputColorSpace=un,e.shadowMap.enabled=!0,e.shadowMap.type=2,e.setClearColor(0,1),e.info.autoReset=!1,e.debug.checkShaderErrors=!1,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0;const i=this.key;i.castShadow=!0,i.shadow.mapSize.set(2048,2048),i.shadow.bias=-4e-4,i.shadow.normalBias=.05,i.shadow.radius=5,i.shadow.camera.near=6,i.shadow.camera.far=150,this.win.position.set(50,40,-30),this.scene.add(i,i.target,this.amb,this.win,this.spark,this.moon),this.post=new ci({depthTest:!1,depthWrite:!1,vertexShader:fa,uniforms:{t:{value:null},px:{value:new it},focus:{value:60},ap:{value:0},vig:{value:1},plate:{value:Pi},pk:{value:0},fr:{value:new ae},side:{value:1},fade:{value:1},gr:{value:1},time:{value:0},asp:{value:1.78},bk:{value:0},bl0:{value:this.shine[0]},bl1:{value:this.shine[1]},haze:{value:0},sk0:{value:new Ot("#8b8176").convertLinearToSRGB()},sk1:{value:new Ot("#dcbb8c").convertLinearToSRGB()}},fragmentShader:`varying vec2 v; uniform sampler2D t,plate; uniform vec2 px; uniform float focus,ap,vig,pk,side,fade,gr,time; uniform vec4 fr; uniform float haze,asp,bk; uniform vec3 sk0,sk1,bl0,bl1;
      float dist(float a){ return exp2(a*15.-6.); } float coc(float d){ return clamp(ap*(d-focus)/d,-1.,1.); }
      float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031+time); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
      void main(){ vec4 c=texture2D(t,v); vec3 col=c.rgb; float R=px.y>0.?.016/px.y:8.; R=min(R,17.);
        if(ap>.01){ float c0=abs(coc(dist(c.a))); float w=1.; float big=c0; for(int i=0;i<5;i++){ float a=float(i)*1.2566+.4; big=max(big,.75*abs(min(0.,coc(dist(texture2D(t,v+vec2(cos(a),sin(a))*px*R*.6).a))))); }
          if(big*R>.7){ float rot=h(floor(v/px))*6.2832; for(int i=1;i<27;i++){ float f=float(i); float rr=sqrt(f/26.)*big*R; float a=f*2.39996+rot; vec4 s=texture2D(t,v+vec2(cos(a),sin(a))*rr*px); float cs=coc(dist(s.a)); float sr=abs(cs)*R; if(cs>0.) sr=min(sr,max(c0,.0)*R+.5); float k=smoothstep(rr-1.2,rr+.6,sr); float l=max(s.r,max(s.g,s.b)); k*=1.+l*l*1.6; col+=s.rgb*k; w+=k; } col/=w; } }
        if(haze>0.) col=mix(col,mix(sk1,sk0,clamp((v.y-.42)*1.7,0.,1.)),(1.-exp(-haze*dist(c.a)))*.97);
        vec2 q=v-.5; col*=1.-vig*smoothstep(.12,.95,dot(q,q)*2.1)*.6;
        vec2 f=(v-fr.xy)/fr.zw; vec2 e=min(f,1.-f); float in_=step(0.,min(e.x,e.y));
        col*=mix(side,1.,smoothstep(-.32*side-.002,.0,min(e.x*fr.z/fr.w,e.y)));
        float od=max(max(-f.x,f.x-1.)*asp,max(-f.y,f.y-1.)); if(bk>0.&&od>0.){ vec3 L=mix(bl1,bl0,smoothstep(-.2,1.2,f.y)); col=mix(col,col*(L*(1.25*exp(-od*1.15)+.22)+.10)*(1.-.62*exp(-od*46.)),bk); }
        if(pk>0.&&in_>.5) col=mix(col,texture2D(plate,f).rgb,pk);
        float l=dot(col,vec3(.3,.6,.1)); col+=(h(floor(v/px)+3.)+h(floor(v/px)+91.)-1.)*.030*gr*(1.-l*.6);
        gl_FragColor=vec4(col*fade,1.); }`});const n=new Re(new Ee(2,2),this.post);n.frustumCulled=!1,this.qs.add(n),this.bgm=new ci({depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:fa,uniforms:{t:{value:Pi},k:{value:0},fr:{value:new ae},sk:{value:0},sk0:{value:new Ot("#8b8176").convertLinearToSRGB()},sk1:{value:new Ot("#dcbb8c").convertLinearToSRGB()}},blending:5,blendSrc:204,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,fragmentShader:"varying vec2 v; uniform sampler2D t; uniform float k,sk; uniform vec4 fr; uniform vec3 sk0,sk1; void main(){ vec2 f=(v-fr.xy)/fr.zw; vec2 e=min(f,1.-f); vec3 c=texture2D(t,clamp(f,.002,.998)).rgb; float d=max(max(-f.x,f.x-1.)*fr.z/fr.w,max(-f.y,f.y-1.)); float a=k*exp(-max(d,0.)*60.); c*=exp(-max(d,0.)*30.); vec3 s=mix(sk1,sk0,clamp((v.y-.42)*1.7,0.,1.)); gl_FragColor=sk>0.?vec4(mix(s,c,a),max(sk,a)):vec4(c,a); }"}),this.bg=new Re(new Ee(2,2),this.bgm),this.bg.frustumCulled=!1,this.bg.renderOrder=5,this.bg.visible=!1,this.bgm.depthTest=!0,this.scene.add(this.bg),this.bgm.vertexShader="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,.99999,1.); }"}r;scene=new Zs;cam=new Ue(30,1,.02,500);key=new Pc("#fff",0,0,1.12,.85,1.05);amb=new Rc("#8fa4c8","#2a1a10",0);win=new Ic("#9db6e8",0);spark=new Lo("#ffb060",0,0,1.6);moon=new Lo("#ffe8cc",0,60,1.5);w=1;h=1;scale=1;dpr=1;lens={focus:60,ap:1,vig:1,plate:0,back:0,side:1,fade:1,grain:1,haze:0,sky:0,bed:0};shine=[new Ot(1,1,1),new Ot(1,1,1)];skies={dusk:[new Ot("#8b8176").convertLinearToSRGB(),new Ot("#dcbb8c").convertLinearToSRGB()],room:[new Ot("#0b0705").convertLinearToSRGB(),new Ot("#3a2214").convertLinearToSRGB()]};dim=1;frame={x:0,y:0,w:1,h:1};aspect=16/9;rt;post;qs=new Zs;qc=new Fa;bg;bgm;pose=re([0,60,40],[0,0,0],30);table;flood={uFl:{value:new ae(0,0,0,0)},uFlC:{value:new Ot("#e8301a")},uSnow:{value:new ae(0,0,1,0)},uTall:{value:0}};shareBlack=Pi;top=new ce;lay(t){this.top.rotation.y=t?Math.PI/2:0,this.top.position.z=t?0:-13,this.top.scale.set(t?1.3:1,1,t?1.1:1.24),this.flood.uTall.value=t?1:0}plate(t){this.post.uniforms.plate.value=this.bgm.uniforms.t.value=t??Pi}async build(t){const[e,i,n]=await Promise.all([ys(t("wood")),ys(t("wood-rough"),{srgb:!1}),ys(t("grain"),{srgb:!1,repeat:!0})]),r=new Ha({map:e,roughness:1,metalness:0,envMapIntensity:.9});Jl(r,void 0,c=>{Object.assign(c.uniforms,{uR:{value:i},uG:{value:n}},this.flood),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uR,uG; uniform vec4 uFl,uSnow; uniform vec3 uFlC; uniform float uTall; float tH(vec2 u,vec2 g){ return texture2D(uR,u).r*1.6+texture2D(uG,g).r*.55; }
        float tn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); vec4 h=fract(sin(vec4(dot(i,vec2(12.9,78.2)),dot(i+vec2(1,0),vec2(12.9,78.2)),dot(i+vec2(0,1),vec2(12.9,78.2)),dot(i+1.,vec2(12.9,78.2))))*4375.5); return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y); }`).replace("#include <map_fragment>",`#include <map_fragment>
        vec2 gu=(uTall>.5?vec2(-vWP.z,vWP.x):vWP.xz)/vec2(16.,9.); float gt=texture2D(uG,gu).g; diffuseColor.rgb*=.62+.76*gt;
        float fl_=0.; if(uFl.z>0.){ float d=length(vWP.xz-uFl.xy); float a=atan(vWP.z-uFl.y,vWP.x-uFl.x); float e=uFl.z*(1.+.05*sin(a*5.+uFl.z*.05)+.035*sin(a*11.-1.)+.05*(tn(vWP.xz*.22)-.5)); fl_=smoothstep(e,e-.35-uFl.z*.01,d)*uFl.w; diffuseColor.rgb=mix(diffuseColor.rgb,uFlC,fl_); }
        float sn_=0.; if(uSnow.w>0.){ float d=length((vWP.xz-uSnow.xy)*vec2(1.,1.25)); sn_=uSnow.w*smoothstep(uSnow.z,uSnow.z*.45,d+7.*(tn(vWP.xz*.5)-.5)+3.*(tn(vWP.xz*2.1)-.5)+(1.-uSnow.w)*uSnow.z*.5); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.84,.92)*(.8+.3*tn(vWP.xz*9.)),sn_); }`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(clamp(.30+.62*texture2D(uR,vMapUv).g+.25*(gt-.5),.2,1.),.42,fl_); roughnessFactor=mix(roughnessFactor,.95,sn_);").replace("#include <normal_fragment_maps>","{ float e=1./1152.; vec2 e2=vec2(e,0.),g2=vec2(1./512.,0.); float h0=tH(vMapUv,gu); vec2 s_=vec2(h0-tH(vMapUv+e2,gu+g2),h0-tH(vMapUv-e2.yx*1.5,gu+g2.yx))*1.15*(1.-.8*fl_); if(uTall>.5) s_=vec2(s_.y,-s_.x); vec3 n_=normalize(vec3(s_.x,1.,s_.y)); normal=normalize((viewMatrix*vec4(n_,0.)).xyz); }")},"table");for(const c of[e,i])c.wrapS=c.wrapT=1002;const a=1.9,o=new Ee(132*a,88*a);{const c=o.attributes.uv;for(let h=0;h<c.count;h++)c.setXY(h,(c.getX(h)-.5)*a+.5,(c.getY(h)-.5)*a+.5)}o.rotateX(-Math.PI/2),this.table=new Re(o,r),this.table.receiveShadow=!0,this.top.add(this.table),this.scene.add(this.top);const l=new Re(new Be(132*a,4,88*a),vt({color:"#2a170d",roughness:.7,worn:.4}));l.position.y=-2.03,l.receiveShadow=!0,this.top.add(l),this.scene.environment=this.room()}room(){const t=new Zs,e=(r,a,o,l,c,h,u)=>{const f=new Re(new Ee(l,c),new Ps({color:new Ot(h).multiplyScalar(u),side:2}));f.position.set(r,a,o),f.lookAt(0,0,0),t.add(f)};t.background=new Ot("#0b0806"),e(-5,9,-7,4.6,4.6,"#ffdcae",15),e(-5,9,-7.2,12,12,"#c98f58",.7),e(13,7,-9,2.4,7,"#9fbcf2",5),e(15.6,7,-5.4,2.4,7,"#9fbcf2",4),e(0,14,5,22,5,"#6b4a30",.8),e(-14,4,6,3,9,"#ffb878",1.6),e(0,-8,0,30,30,"#2b170c",.7),e(5,5,14,18,3,"#8a6f58",.8);const i=new Aa(this.r),n=i.fromScene(t,.02);return i.dispose(),n.texture}size(t,e,i){this.w=t,this.h=e,this.dpr=i;const n=i*this.scale;this.r.setPixelRatio(1),this.r.setSize(Math.round(t*n),Math.round(e*n),!1),this.rt?.dispose(),this.rt=new Ii(Math.round(t*n),Math.round(e*n),{samples:4,type:1009,depthBuffer:!0,minFilter:1006,magFilter:1006}),this.post.uniforms.t.value=this.rt.texture,this.post.uniforms.px.value.set(1/this.rt.width,1/this.rt.height),this.fit()}room_=0;fit(t=this.aspect,e=this.room_){this.aspect=t,this.room_=e;const i=this.w/this.h,n=this.frame;i>t?(n.h=1-e,n.w=n.h*t/i):(n.w=1,n.h=i/t),n.x=(1-n.w)/2,n.y=(1-n.h)/2;for(const r of[this.post,this.bgm])r.uniforms.fr.value.set(n.x,n.y,n.w,n.h);return this.post.uniforms.asp.value=t,n}fovOf(t){const e=this.w/this.h;if(!t.aspect)return t.fov;const i=e>=t.aspect?1-this.room_:e/t.aspect;return i>=1?t.fov:2*Math.atan(Math.tan(t.fov*Math.PI/360)/i)*180/Math.PI}between(t,e,i){if(i<=0)return t;if(i>=1)return e;const n=t.eye.clone().sub(t.at),r=e.eye.clone().sub(e.at),a=n.length(),o=r.length();n.divideScalar(a),r.divideScalar(o);const l=Math.exp(rt(Math.log(a),Math.log(o),i)),c=Math.max(a/o,o/a),h=c>1.05?(a-l)/(a-o):i,u=t.at.clone().lerp(e.at,rt(i,h,bt((c-1.5)/3))),f=e.late?i**e.late:t.late?1-(1-i)**t.late:i,d=Math.acos(bt(n.dot(r),-1,1));let g;d<.001?g=n:d>3.1?g=n.lerp(r,f).add(new R(0,.5,0)).normalize():g=n.multiplyScalar(Math.sin((1-f)*d)).addScaledVector(r,Math.sin(f*d)).divideScalar(Math.sin(d));const x=Math.tan(this.fovOf(t)*Math.PI/360),m=Math.tan(this.fovOf(e)*Math.PI/360);return{at:u,eye:u.clone().addScaledVector(g,l),up:t.up.clone().lerp(e.up,i).normalize(),fov:2*Math.atan(rt(x,m,i))*180/Math.PI,focus:t.focus&&e.focus?Math.exp(rt(Math.log(t.focus),Math.log(e.focus),i)):void 0,ap:rt(t.ap??0,e.ap??0,i)}}look(t){this.pose=t;const e=this.cam;e.fov=this.fovOf(t),e.aspect=this.w/this.h;const i=t.eye.distanceTo(t.at);e.near=bt(i*.02,.004,1),e.far=420,e.position.copy(t.eye),e.up.copy(t.up),e.lookAt(t.at),e.updateProjectionMatrix(),e.updateMatrixWorld()}sky(t){this.bgm.uniforms.sk0.value=this.skies[t][0],this.bgm.uniforms.sk1.value=this.skies[t][1]}copy(t,e,i){const n=new Ii(e,i,{depthBuffer:!1,type:1009,minFilter:1006,magFilter:1006}),r=new ci({depthTest:!1,depthWrite:!1,vertexShader:fa,uniforms:{t:{value:t}},fragmentShader:"varying vec2 v; uniform sampler2D t; void main(){ gl_FragColor=vec4(texture2D(t,v).rgb,1.); }"}),a=new Re(new Ee(2,2),r),o=new Zs;return a.frustumCulled=!1,o.add(a),this.r.setRenderTarget(n),this.r.render(o,this.qc),this.r.setRenderTarget(null),a.geometry.dispose(),r.dispose(),n}again(){this.scene.environment=this.room(),this.r.shadowMap.needsUpdate=!0,this.size(this.w,this.h,this.dpr)}through(t,e){const i=g=>{const x=g.focus??g.eye.distanceTo(g.at);return[g.eye.x,g.eye.y,g.eye.z,g.at.x,g.at.y,g.at.z,g.up.x,g.up.y,g.up.z,Math.log(Math.tan(this.fovOf(g)*Math.PI/360)),Math.log(x),g.ap??0]},n=t.map(g=>i(g[1])),r=t.map(g=>g[0]),a=t.length;let o=0;for(;o<a-2&&e>r[o+1];)o++;const l=bt((e-r[o])/(r[o+1]-r[o])),c=r[o+1]-r[o],h=(g,x)=>{if(g===0||g===a-1)return 0;const m=(n[g][x]-n[g-1][x])/(r[g]-r[g-1]),p=(n[g+1][x]-n[g][x])/(r[g+1]-r[g]);return m*p<=0?0:Math.sign(m)*Math.min(Math.abs(m+p)/2,3*Math.min(Math.abs(m),Math.abs(p)))},u=l*l,f=u*l,d=n[o].map((g,x)=>(2*f-3*u+1)*g+(f-2*u+l)*c*h(o,x)+(-2*f+3*u)*n[o+1][x]+(f-u)*c*h(o+1,x));return{eye:new R(d[0],d[1],d[2]),at:new R(d[3],d[4],d[5]),up:new R(d[6],d[7],d[8]).normalize(),fov:2*Math.atan(Math.exp(d[9]))*180/Math.PI,focus:Math.exp(d[10]),ap:Math.max(0,d[11])}}shake(t,e){const i=this.cam,n=this.pose.eye.distanceTo(this.pose.at);i.position.y+=Math.sin(e*83)*t*n*.012,i.position.x+=Math.sin(e*61+1)*t*n*.006,i.rotateZ(Math.sin(e*71)*t*.011),i.updateMatrixWorld()}render(t){const e=this.post.uniforms,i=this.lens;e.focus.value=i.focus,e.ap.value=i.ap,e.vig.value=i.vig,e.pk.value=i.plate,e.side.value=i.side,e.fade.value=i.fade,e.gr.value=i.grain,e.time.value=t*7.13%1,this.bg.visible=i.back>.001||i.sky>.001,this.bgm.uniforms.k.value=i.back,this.bgm.uniforms.sk.value=i.sky,e.haze.value=i.haze,e.bk.value=i.bed,this.r.info.reset(),this.r.setRenderTarget(this.rt),this.r.render(this.scene,this.cam),this.r.setRenderTarget(null),this.r.render(this.qs,this.qc)}}class Ji{mesh;u;constructor(t){const{nx:e=48,ny:i=27,ext:n=[1,1],head:r="",vert:a="",frag:o=""}=t;this.u={t:{value:Pi},k:{value:0},c0:{value:new R},cx:{value:new R},cy:{value:new R},ext:{value:new it(...n)},time:{value:0},dim:{value:1},...t.u};const l=new ci({side:2,uniforms:this.u,vertexShader:`uniform vec3 c0,cx,cy; uniform vec2 ext; uniform float k,time; varying vec2 v; varying vec3 vW; ${r} void main(){ v=(uv-.5)*ext+.5; vec3 P=c0+v.x*cx+v.y*cy; ${a} vW=P; gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fragmentShader:`uniform sampler2D t; uniform vec2 ext; uniform float k,time,dim; varying vec2 v; varying vec3 vW; ${r} float hs(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5); } float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); } float fb(vec2 p){ return vn(p)*.55+vn(p*2.3+7.)*.3+vn(p*5.1+3.)*.15; } void main(){ vec3 c=texture2D(t,clamp(v,.001,.999)).rgb; ${o} gl_FragColor=vec4(c*dim,clamp((log2(distance(vW,cameraPosition))+6.)/15.,0.,1.)); }`});this.mesh=new Re(new Ee(1,1,e,i),l),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=4}lay(t,e,i=!1){const n=t.cam,r=2*e*Math.tan(n.fov*Math.PI/360),a=r*n.aspect,o=new R,l=new R,c=new R;n.matrixWorld.extractBasis(o,l,c);const h=t.frame;if(this.u.c0.value.copy(n.position).addScaledVector(c,-e).addScaledVector(o,(h.x-.5)*a).addScaledVector(l,(h.y-.5)*r),this.u.cx.value.copy(o).multiplyScalar(h.w*a),this.u.cy.value.copy(l).multiplyScalar(h.h*r),i){const u=Math.min(t.h/t.w,t.aspect),f=a*u,d=a/t.aspect*u;this.u.cx.value.copy(l).multiplyScalar(-f),this.u.cy.value.copy(o).multiplyScalar(d),this.u.c0.value.copy(n.position).addScaledVector(c,-e).addScaledVector(l,f/2).addScaledVector(o,-d/2)}}front(t){const e=this.mesh.material;e.depthTest=!t,this.mesh.renderOrder=t?6:4}show(t){this.u.t.value=t??Pi,this.mesh.visible=!!t}}class Fi{constructor(t){this.x=t,this.root.add(this.body)}root=new ce;body=new ce;proj=new Yn(this.body);nearTall;used=0;tries=0;close=0;held=!1;leaned=!1;tone="#000000";grab(t){}drag(t){}drop(t){}hint(){}hush(){this.hintT=9}tick(t,e){}enter(t,e){}leave(t,e,i){}bake(t){}prepare(){}update(){}quick=1.5;flee(t,e,i,n){}bed(t){return null}under(t,e){}alive=!1;again=!1;jolt=0;stay=.35;room=1;lamplight(t){return J(.05,.6,t)}sounds=[];get stirs(){return!1}placed(t){}ready(){}world(t){const e=this.body.matrixWorld.clone(),i=new Zi().setFromRotationMatrix(new Kt().extractRotation(e));return{...t,eye:t.eye.clone().applyMatrix4(e),at:t.at.clone().applyMatrix4(e),up:t.up.clone().applyQuaternion(i)}}}const K=(s,t,e,i=0,n=0,r=0,a=!0)=>{const o=new Re(s,t);return o.position.set(i,n,r),o.castShadow=a,o.receiveShadow=!0,e.add(o),o},vr=13,cn=vr*9/16,cs=vr+.5,Ge=cn+.5,hr=2.3,B0=2.78,rl=3,cr=.1,Ms=12,al=.8,Kl=2*Math.atan(cn/2/Ms)*180/Math.PI,ol=(s,t,e)=>[0,.1+t*Math.sin(s)-e*Math.cos(s),-Ge/2+t*Math.cos(s)+e*Math.sin(s)],ll=s=>re(ol(s,Ge/2,Ms),ol(s,Ge/2,0),Kl,[0,Math.sin(s),Math.cos(s)]),hl={eye:[.06,1.5,1],at:[0,.6,-.4],w:14.2,h:11.5},z0={eye:[.05,1.3,1],at:[0,.4,-3.6],w:14.4,h:15};class k0 extends Fi{id="says-who";crash="paper";size=new We(new R(-cs/2,0,-Ge/2),new R(cs/2,1.4,Ge/2));near=hl;wide=hr;lift=.62;first=ll(hr);last=this.first;lid=new ce;man;back;night;a=cr;av=0;a0=cr;pull=0;gone=!1;flat=!1;constructor(t){super(t),this.proj=new Yn(this.lid);const e=re([0,-Ms,Ge/2],[0,0,Ge/2],Kl,[0,0,1]),i=Yn.prototype.aim;this.proj.aim=()=>i.call(this.proj,e)}async build(){const{body:t,lid:e,proj:i}=this,n=document.documentElement.lang==="ar",[r,a]=await Promise.all([this.x.tex("says-who-back"),this.x.tex("says-who-man")]),o=Ui(5),l='"Courier New",Courier,monospace';this.night=r;const c=(_,v,y)=>{_.fillStyle="#e6dcc4",_.fillRect(0,0,v,y);for(let w=0;w<2600;w++)_.fillStyle=`rgba(${o()<.6?"150,128,92":"255,250,232"},${o()*.16})`,_.fillRect(o()*v,o()*y,1+o()*9,1)},h=(_,v,y,w,M,E=700)=>{_.font=`${E} ${M}px ${l}`,_.fillText(v,y,w)},u=je(1100,634,_=>{c(_,1100,634),_.fillStyle="rgba(28,22,24,.94)",_.direction=n?"rtl":"ltr",_.textAlign=n?"right":"left",_.textBaseline="middle";const v=n?1030:70;h(_,n?"السيرة الذاتية":"CURRICULUM VITAE",v,84,40),_.fillRect(70,124,960,4),(n?["روح الفريق","بيتعلّم بسرعة","إنجليزي لبلب","لحّام"]:["TEAM PLAYER","FAST LEARNER","FLUENT ENGLISH","WELDER"]).forEach((y,w)=>h(_,y,v,204+w*104,66)),_.save(),_.translate(n?280:806,262),_.rotate(n?.13:-.13),_.fillStyle="#b3121a",_.textAlign="center",_.font=`${n?150:142}px "Films Ruqaa","Films Hand"`,_.fillText(n?"مين قال؟":"Says who?",0,0),_.restore()}),f=je(1100,634,_=>{c(_,1100,634),_.fillStyle="rgba(28,22,24,.8)",_.direction=n?"rtl":"ltr",_.textAlign="center",_.textBaseline="middle",h(_,n?"سي في، صفحة ١ من ٦":"CV, PAGE 1 OF 6",550,560,34)}),d=vt({color:"#d9ccae",roughness:.9}),g=_=>{const v=new Ee(cs,Ge);return v.rotateX(-Math.PI/2),[v,vt({map:_,roughness:.92,bumpMap:_,bumpScale:.3})]};K(Ce(cs,.07,Ge,.03,2),d,t,0,.045,0);{const[_,v]=g(f);K(_,v,t,0,.085,0,!1)}e.position.set(0,.1,-Ge/2),t.add(e),K(Ce(cs,.07,Ge,.03,2),d,e,0,.045,Ge/2);{const[_,v]=g(u);K(_,v,e,0,.085,Ge/2,!1)}const x=new Ee(vr,cn);x.rotateX(Math.PI/2),this.back=vt({map:r,roughness:.9,worn:.35,proj:i}),K(x,this.back,e,0,.004,Ge/2,!1);const m=new Ee(vr,cn,1,2),p=m.attributes.uv;for(const _ of[2,3])p.setY(_,0),m.attributes.position.setY(_,-cn/2);for(const _ of[4,5])p.setY(_,-al/cn);m.rotateX(Math.PI/2),this.man=K(m,vt({map:a,transparent:!0,alphaTest:.3,roughness:.85,worn:.35,proj:i}),e,0,0,Ge/2),this.man.renderOrder=2,this.set(0)}placed(t){this.body.scale.setScalar(t?.85:1);const e=this.wide;this.wide=t?B0:hr,this.lift=t?.28:.62,this.first=this.last=ll(this.wide),this.a===e&&(this.a=this.wide),this.lay()}home(){return this.used>=.98?rl:this.used>0?rt(.95,1.5,this.used):cr}lay(t=1){const e=this.man.geometry.attributes.position;for(const r of[4,5])e.setZ(r,-cn/2-al*t);e.needsUpdate=!0;const i=.02+this.lift*t*J(.5,hr,this.a),n=(Ms-i)/Ms;this.lid.rotation.x=-this.a,this.man.position.y=-i,this.man.scale.set(n,1,n),this.man.visible=!this.flat&&this.a>cr+.02}async wear(t){if(this.flat=t,!t){this.back.map=this.night;return}const e=await this.x.tex("says-who-out");this.after??=Object.assign(e.clone(),{colorSpace:$e,needsUpdate:!0}),this.flat&&(this.back.map=this.after)}after=null;reach(){const t=this.home()>.5;this.size.max.y=t?this.used>=.98?1.4:5.4:1.4,this.size.min.z=-Ge/2-(this.used>=.98?Ge:0),this.near=this.used>=.98?z0:hl}set(t){this.used=t,this.gone=!1,this.pull=0,this.av=0,this.wear(t>=.98),this.a=this.home(),this.reach(),this.proj.show(null,0),this.lay()}grab(){this.gone||(this.held=!0,this.pull=0,this.a0=this.a,this.used>=.98&&(this.wear(!1),this.a0=1.3),this.x.sound.play("card-touch"))}drag(t){if(this.gone)return;const e=bt(Math.max(-t.dy,Math.abs(t.dx)*.6)/190),i=this.pull;this.pull=e,Math.floor(e*5)!==Math.floor(i*5)&&this.x.sound.play("card-bend",{k:e})}drop(){if(!this.held||(this.held=!1,this.gone))return;const t=this.pull;(t<.05?this.leaned:t>.4||this.tries>=1)?this.open():t>=.05&&(this.tries++,this.x.sound.play("card-shut")),this.pull=0}open(){this.gone||(this.flat&&this.wear(!1),this.gone=!0,this.a0=Math.min(this.a,1.9),this.x.sound.play("card-open"),this.x.begin(this,1.45))}auto(){this.open()}hint(){this.used<.98&&!this.held&&(this.av=5.4,this.leaned&&this.x.sound.play("card-bend",{g:.7}))}get stirs(){return Math.abs(this.av)>.05}tick(t,e){if(!this.gone){if(this.held)this.av=0,this.a=se(this.a,rt(this.a0,this.wide*.86,this.pull),16,t);else{const i=this.home()+(this.used<.98?.07*this.close*(1+Math.sin(e*5)):0),n=Math.min(t,.03);this.av+=((i-this.a)*70-this.av*7)*n,this.a+=this.av*n,this.a<.03&&(this.a=.03,this.av=Math.abs(this.av)*.25)}this.lay()}}enter(t){const e=Wn(0,.62,t),i=1-(1-e)**3*Math.cos(e*5.2);this.a=t>0?rt(this.a0,this.wide,i):this.a,this.lay(1-J(.72,.96,t))}under(){this.a=this.wide,this.lay(0)}leave(t,e){t===0?(this.gone=e,this.av=0,e&&(this.used=1,this.wear(!0),this.a=this.wide,this.reach())):e&&(this.a=rt(this.wide,rl,J(.3,.72,t)),this.gone=t<.72),this.lay()}prepare(){return this.x.tex("says-who-out").then(()=>{},()=>{})}quick=1.6;stay=.12;lamplight(){return 1}sounds=["card"];flee(t,e,i,n){const r=this.x.stage.lens;t===0&&(this.gone=this.flat=!0,this.back.map=this.night,this.a=this.wide,this.proj.aim(this.first),this.proj.show(i,1,0),this.fell=!1),r.fade=n?J(0,.18,t):1;const a=this.home(),o=Wn(.3,.74,t);this.a=rt(this.wide,a,o*o*(2.4-1.4*o)),o>=1&&!this.fell&&(this.fell=!0,this.x.sound.play("card-shut"),this.av=0,this.x.thump(this.root.position.x,this.root.position.z,.18,this)),this.proj.show(null,1-J(.72,.95,t),J(.04,.34,t)),t>.74&&(this.flat=!1),this.lay(),t>=1&&(this.gone=this.flat=!1,r.fade=1,this.reach())}fell=!1;road(t,e,i){return this.x.stage.between(e,i,Rs(Wn(.12,1,t)))}}const da=-.36,Vi=5.3,$i=(s,t)=>[Math.sin(t)*Math.cos(s),Math.sin(s),Math.cos(t)*Math.cos(s)],Ya=[];for(let s=0;s<46;s++){const t=$i(Math.asin(dr(s*3+1)*2-1),dr(s*3+2)*6.283),e=.06+dr(s*3+3)**2.4*.26;t[2]>.55&&Math.abs(t[1])<.62||Ya.push([t,e])}Ya.push([$i(.8,.5),.17],[$i(.95,-.35),.1],[$i(.62,-.72),.13],[$i(-.62,.3),.12]);const G0=()=>{const s=new li(1,150,110),t=s.attributes.position,e=new Float32Array(t.count*3),i=new R;for(let n=0;n<t.count;n++){const r=i.fromBufferAttribute(t,n).normalize();let a=(Qt(r.x*4+9,r.y*4+r.z*3)-.5)*.02+(Qt(r.x*13+r.z*9,r.y*13)-.5)*.006,o=0;for(const[c,h]of Ya){const u=Math.acos(Math.min(1,c[0]*r.x+c[1]*r.y+c[2]*r.z))/h;u<1.6&&(a+=((u<1?(u*u-1)*.36:0)+Math.exp(-((u-1.02)**2)/.03)*.12)*h,o+=u<1?.55*(1-u*u*.6):0)}t.setXYZ(n,r.x*(1+a),r.y*(1+a),r.z*(1+a));const l=1-.42*bt(o)-.12*Qt(r.x*9+3,r.y*9+r.z*7);e.set([l,l,l],n*3)}return s.setAttribute("color",new ke(e,3)),s.computeVertexNormals(),s};class V0 extends Fi{id="loose-end";crash="stone";size=new We(new R(-1.25,-1.1,-1),new R(1.5,1.2,2.5));near={eye:[.12,.08,1],at:[.15,-.5,.5],w:4.6,h:3.7};first=re([.1083,.1126,4.055],[.012,.0212,.02],39.9);last=re([-.1458,.3581,4.4596],[.1859,-.0762,4e-4],42);level=1;warm=0;want=1;mat;eyes=[];mouth;aura=Ci("#ffe2bd",26);tube=new pr(72,9,.17);rope;P=[];Q=[];end=new R;rest=new R;pull=0;gone=!1;tilt=0;tiltV=0;scarf=new ce;band;heap;heapN=0;flick=0;hintT=9;script=0;tipm;L=24;async build(){const{proj:t}=this;this.body.scale.setScalar(Vi),this.body.position.y=1.1*Vi,this.body.rotation.x=da;const e=this.foot;e.scale.setScalar(Vi),e.position.y=1.1*Vi,this.root.add(e),this.mat=vt({color:"#9fa2ac",vertexColors:!0,roughness:.92,worn:1.6,emissive:"#ffffff",emissiveIntensity:1,clearcoat:.05,proj:t,key:"moon",more:w=>{w.fragmentShader=w.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 float nv_=clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.); totalEmissiveRadiance*=vColor*vColor*(.34+.66*pow(nv_,.55));`)}});const i=K(G0(),this.mat,this.body);i.castShadow=!1;const n=vt({color:"#0a080d",roughness:.12,proj:t});for(const w of[-.33,.33]){const M=$i(.2,w),E=K(new li(.078,24,16),n,this.body,M[0]*1.005,M[1]*1.005,M[2]*1.005,!1);E.lookAt(E.position.clone().multiplyScalar(3)),E.quaternion.setFromUnitVectors(new R(0,0,1),new R(...M)),E.scale.set(1,.82,.4),this.eyes.push(E)}this.place();const r=new pr(26,6,.0125),a=[];for(let w=0;w<26;w++){const M=w/25-.5,E=$i(.05+.017*Math.sin(w*1.55),M*.2+.02);a.push(E[0]*1.012,E[1]*1.012,E[2]*1.012)}r.set(a),this.mouth=K(r.geo,n,this.body,0,0,0,!1);const o=vt({color:"#4a2a18",roughness:.5,worn:.4});K(new As([[.4,-1.1],[.62,-1.1],[.66,-1.06],[.62,-1],[.56,-.96],[.53,-.87],[.47,-.88],[.4,-1]].map(([w,M])=>new it(w,M)),60),o,e);const l=w=>vt({color:"#b3121f",roughness:.92,sheen:1,sheenColor:"#ff5a5a",sheenRoughness:.5,proj:w,key:"yarn",more:M=>{M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vYU;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vYU=uv;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vYU;`).replace("#include <map_fragment>",`#include <map_fragment>
 float ply_=cos((vYU.y*3.-vYU.x*.55)*6.2832); diffuseColor.rgb*=.30+.85*smoothstep(-1.,.6,ply_)+.12*sin(vYU.y*90.+vYU.x*31.);`)}}),c=l(t);this.yarn=c;const h=new Sr(.925,.024,10,150);{const w=h.attributes.uv;for(let M=0;M<w.count;M++)w.setX(M,w.getX(M)*210)}h.rotateX(Math.PI/2+.05),K(h,c,this.body,0,-.41,0);for(const[w,M,E,C]of[[.485,-.4,.79,.055],[.53,-.42,.78,.045]])K(new Va(C,.02,40,8,2,3),c,this.body,w,M,E);this.rope=K(this.tube.geo,c,this.root),this.rope.frustumCulled=!1,this.tipm=K(new li(.2,10,8),c,this.root),this.layRope();const u=vt({color:"#8a1a22",roughness:1,worn:3,proj:this.cloth,side:2}),f=vt({color:"#0f5570",roughness:1,worn:3,proj:this.cloth,side:2}),d=[];for(let w=0;w<=14;w++){const M=w/14;d.push([1.035-.12*J(.5,1,M)+.055*Math.sin(M*Math.PI),rt(-.095,-.6,M),0])}this.band=K(new As(d.map(w=>new it(w[0],w[1])),90,2.2,pe),f,this.scarf);const g=(w,M,E,C)=>{const b=new Ee(E,1,4,12),S=b.attributes.position,L=new R(...w),I=new R(...M);for(let B=0;B<S.count;B++){const U=.5-S.getY(B),k=L.clone().lerp(I,U);S.setXYZ(B,k.x+S.getX(B)*Math.cos(C),k.y+S.getX(B)*Math.sin(C),k.z+.05*Math.sin(U*3))}return b.computeVertexNormals(),K(b,u,this.scarf)};g([.37,-.36,1.13],[.6,-1.07,1.22],.36,.12),g([.62,-.5,1.02],[1.12,-.97,.86],.24,.75),K(new li(.17,24,18),u,this.scarf,.35,-.44,1.12);const x=new ce;x.position.set(.09,1.13,.02),this.scarf.add(x);const m=new li(.2,24,18);m.scale(1.15,.78,1),K(m,u,x);for(const w of[-.11,.02])K(new yr(.045,.17,10),u,x,w,.17,.05);this.body.add(this.scarf);const p=[],_=1680;let v=0;for(let w=0;w<_;w++){const M=w/4;v+=(.34+.2*Math.sin(M*.13))/4;const E=1.7+1.5*Math.sin(M*.071)*Math.cos(M*.113+1),C=.17+1.15*Math.max(0,1-E/3.3)*(w/_)+.12*Math.sin(M*.9);p.push(9.6+Math.cos(v)*E*1.15,C,5.6+Math.sin(v)*E*.8)}const y=new pr(_,6,.16);y.set(p),this.heap=K(y.geo,l(),this.root),this.heapN=(_-1)*36,this.root.add(this.aura),this.aura.position.y=1.1*Vi,this.aura.renderOrder=6,this.set(0)}tall=!1;placed(t){this.tall===t&&this.P.length||(this.tall=t,this.layRope())}get stirs(){return this.held||this.script>0||this.hintT<1.3}gx=0;gy=0;tx=0;ty=0;seen=0;look(t,e){const i=this.x.stage,n=this.body.localToWorld(new R(0,0,.9)).project(i.cam),r=t-(n.x*.5+.5)*i.w,a=(.5-n.y*.5)*i.h-e,o=Math.hypot(r,a)||1,l=bt(o/(i.h*.3));this.tx=r/o*l*.3,this.ty=a/o*l*.2,this.seen=3}place(){this.eyes.forEach((t,e)=>{const i=$i(.2+this.gy,(e?.33:-.33)+this.gx);t.position.set(i[0]*1.005,i[1]*1.005,i[2]*1.005),t.quaternion.setFromUnitVectors(new R(0,0,1),new R(...i))}),this.mouth&&this.mouth.rotation.set(-this.gy*.7,this.gx*.8,0)}yarn;knot(){return this.root.worldToLocal(this.body.localToWorld(new R(.52,-.43,.83)))}layRope(){this.root.updateMatrixWorld(!0);const t=this.knot(),e=25;this.P=[],this.Q=[];const i=this.tall?[[t.x,t.y,t.z],[t.x+1,1,t.z+1.2],[t.x+2.4,.2,t.z+1.9],[t.x+5.4,.2,t.z+1.5],[t.x+7,.2,t.z+3.2],[t.x+4.4,.2,t.z+4.6],[t.x+6.4,.2,t.z+6.4]]:[[t.x,t.y,t.z],[t.x+1,1,t.z+1.4],[t.x+.4,.2,t.z+3.6],[t.x-3.2,.2,t.z+5.6],[t.x-1.2,.2,t.z+8.4],[t.x+3.6,.2,t.z+8.6],[t.x+6.2,.2,t.z+11.2]],n=new Ma(i.map(r=>new R(...r)));this.L=n.getLength();for(const r of n.getSpacedPoints(e-1))this.P.push(r.clone()),this.Q.push(r.clone());this.rest.copy(this.P[e-1]),this.end.copy(this.rest)}sim(t,e){const{P:i,Q:n}=this,r=i.length,a=this.L/(r-1),o=this.knot(),l=Math.min(t,.033),c=this.gone;for(let d=1;d<r;d++){const g=i[d],x=n[d],m=(g.x-x.x)*.86,p=(g.y-x.y)*.93,_=(g.z-x.z)*.86;x.copy(g),g.x+=m,g.z+=_,g.y+=p-90*l*l}const h=this.hj;if(this.held||this.script>0)i[h].copy(this.end);else if(!c&&this.hintT>1.2){const d=this.close*.7+.12;i[r-1].x=se(i[r-1].x,this.rest.x+Math.sin(e*5.2)*.5*d,5,t),i[r-1].z=se(i[r-1].z,this.rest.z+Math.cos(e*3.7)*.3*d,5,t),i[r-1].y=.2+.9*d*Math.max(0,Math.sin(e*2.6))}if(this.hintT<1.2){this.hintT+=t;const d=Math.sin(bt(this.hintT/1.2)*Math.PI);i[r-1].set(this.rest.x+1.2*d,.3+2.4*d,this.rest.z+2.8*d)}for(let d=0;d<22;d++){i[0].copy(o);for(let x=0;x<r-1;x++){const m=i[x],p=i[x+1],_=p.x-m.x,v=p.y-m.y,y=p.z-m.z,w=Math.hypot(_,v,y)||1e-6;if(w<a)continue;const M=this.held||this.script>0,E=(w-a)/w*.5,C=x===0||M&&x===h?0:1,b=M&&x+1===h?0:1;if(!C&&!b)continue;const S=2/Math.max(1,C+b);m.x+=_*E*C*S,m.y+=v*E*C*S,m.z+=y*E*C*S,p.x-=_*E*b*S,p.y-=v*E*b*S,p.z-=y*E*b*S}const g=this.body.position.y;for(let x=1;x<r;x++){const m=i[x];m.y<.18&&(m.y=.18);const p=m.y-g,_=Math.hypot(m.x,p,m.z),v=Vi*1.02;_<v&&(m.x*=v/_,m.z*=v/_,m.y=g+p*v/_)}}i[0].copy(o);const u=new Ma(i),f=[];for(let d=0;d<72;d++){const g=u.getPoint(d/71);f.push(g.x,g.y,g.z)}this.tube.set(f),this.tipm.position.copy(i[r-1])}set(t){this.used=t,this.gone=!1,this.pull=0,this.want=1,this.nod=t>=.98?-.12:0,this.scarf.visible=t>0,this.heap.visible=t>0,this.heap.geometry.setDrawRange(0,Math.floor(t*this.heapN/36)*36),this.scarf.children.forEach((i,n)=>i.visible=t>=.98||n===0);const e=this.band.geometry;e.setDrawRange(0,Math.floor(e.index.count*bt(t+.02)/84)*84),this.warm=t>0?1:0,this.rope.visible=this.tipm.visible=t<.98,t===0&&this.proj.show(null,0),this.face(t)}face(t){for(const e of this.eyes)e.visible=t<.98;this.mouth.visible=t<.98}grab(){this.used>=.98&&(this.nod=0,this.rope.visible=this.tipm.visible=!0,this.layRope()),this.held=!0,this.pull=0,this.hj=this.P.length-1,this.at0=null,this.end.copy(this.P[this.hj]),this.x.sound.play("thread-touch")}drag(t){if(this.gone)return;const e=t.ray.at(-(t.ray.origin.y-1.2)/t.ray.direction.y,new R);this.root.worldToLocal(e);const i=this.knot(),n=bt(Math.hypot(t.dx,t.dy)/165),r=this.P.length-1;if(!this.at0){let h=1e9;for(let u=9;u<=r;u++){const f=this.P[u].distanceTo(e);f<h&&(h=f,this.hj=u)}this.at0=e.clone(),this.rest0.copy(this.P[this.hj])}const a=this.rest0.clone().add(e).sub(this.at0);a.y=1.2+1.5*n;const o=a.clone().sub(i),l=this.L*this.hj/r;o.length()>l?a.copy(i).addScaledVector(o,l/o.length()):n>.72&&a.copy(i).addScaledVector(o.normalize(),rt(o.length(),l,(n-.72)/.28)),this.end.copy(a);const c=this.pull;this.pull=n,Math.floor(n*9)>Math.floor(c*9)&&n>.35&&this.x.sound.play("thread-twang",{k:n}),this.x.sound.loop("thread-pull",bt(Math.hypot(t.vx,t.vy)/260),n),n>.55&&(this.flick=Math.max(this.flick,(n-.5)*.9*(Math.random()<.3?1:.2))),n>=(this.tries>=2?.45:1)&&this.snap()}snap(){this.gone||(this.gone=!0,this.held=!1,this.script=0,this.x.sound.quiet(),this.x.sound.play("thread-snap"),this.x.sound.play("lamp-off",{at:.03}),this.want=0,this.tiltV+=2.4,this.x.begin(this,1.35))}drop(){this.held=!1,this.x.sound.quiet(),!this.gone&&this.pull>.08&&(this.tries++,this.tiltV-=this.pull*2,this.x.sound.play("thread-twang",{k:.1,g:.7}))}nod=0;cloth=new Yn(this.body);update(){const t=this.cloth.u,e=this.proj.u;t.uPM.value=e.uPM.value,t.uPT.value=e.uPT.value,t.uPK.value=e.uPK.value,t.uPLit.value=e.uPLit.value,t.uPE.value=e.uPE.value,t.uPF.value=Math.min(1,e.uPF.value)}world(t){const e=this.body.rotation,i=e.x,n=e.z;e.set(da,0,0),this.body.updateMatrixWorld(!0);const r=super.world(t);return e.set(i,0,n),this.body.updateMatrixWorld(!0),r}hj=24;rest0=new R;at0=null;auto(){this.grab(),this.script=.001}hint(){this.used<.98&&(this.hintT=0)}tick(t,e){if(this.script>0){this.script+=t;const h=bt(this.script/.7),u=this.knot(),f=new R(.45,.25,1).normalize();this.end.lerpVectors(this.rest,u.clone().addScaledVector(f,this.L),h),this.pull=h,h>=1&&this.snap()}this.rope.visible&&this.sim(t,e);const i=this.held||this.script>0?J(.6,1,this.pull)*.16:0;this.tiltV+=(i-this.tilt)*120*t-this.tiltV*9*t,this.tilt+=this.tiltV*t,this.body.rotation.set(da+this.nod+this.tilt,0,-this.tilt*.45),this.level=this.gone?se(this.level,this.want,34,t):this.heat>=0?this.heat:se(this.level,this.want,9,t),this.flick=se(this.flick,0,14,t);const n=this.level*this.x.stage.dim*(1-this.flick)*(1-.012*Math.sin(e*13)*Math.sin(e*5.1)),r=this.mat.emissive,a=this.gone?1-this.level:0,o=this.heat>=0?1-this.heat:0;r.setRGB((1-.62*a)*rt(.93,1,Math.max(this.warm,o)),(1-.42*a)*rt(.93,.74,this.warm)*rt(1,.34,o),rt(1,.46,this.warm)*rt(1,.08,o)),this.mat.emissiveIntensity=.7*n*rt(1,.8,this.warm)+this.after,this.aura.material.color.setRGB(1,rt(.88,.68,this.warm),rt(.86,.38,this.warm)),this.aura.material.opacity=.27*n;const l=this.x.stage.moon;l.position.copy(this.root.position),l.position.y=this.root.position.y+Vi*1.25,l.position.z+=Vi*.9,l.intensity=170*n,l.color.setRGB(1,rt(.86,.66,this.warm),rt(.78,.36,this.warm)),((this.seen-=t)<0||this.gone)&&(this.tx=this.ty=0),this.gx=se(this.gx,this.tx,this.gone?14:7,t),this.gy=se(this.gy,this.ty,this.gone?14:7,t),this.place(),this.gone&&(this.body.rotation.y=.012*Math.sin(e*46)*this.shiver);const c=Math.sin(e*.9)>.985||this.pull>.92&&this.held?.12:1;for(const h of this.eyes)h.scale.y=se(h.scale.y,.82*c*(1+.16*this.pull),24,t)}after=0;shiver=0;foot=new ce;enter(t){this.wool.show(null),this.grown=0;const e=this.x.stage.lens.plate<.5&&!(this.proj.u.uPK.value>(this.again?.12:.45));for(const n of this.eyes)n.visible=e;this.mouth.visible=e,this.shiver=J(.15,.4,t),this.after=.19*J(.02,.2,t)*(1-J(.6,.9,t)),t>=1&&(this.after=0);const i=t>.26;this.foot.visible=this.x.stage.top.visible=!i}leave(t,e){t===0&&(this.wool.show(null),this.foot.visible=this.x.stage.top.visible=!0,e&&(this.used=1),this.set(this.used),this.gone=!1,this.want=0,this.level=0,this.after=0,this.shiver=0,this.body.rotation.y=0,this.tilt=this.tiltV=0),t>(e?.1:.02)&&this.want===0&&(this.want=1,this.x.sound.play("lamp-on")),this.nod=e?-.12*J(.3,.85,t):0,this.proj.show(null,e?1:0,J(.12,.6,t)*.85,2*J(.16,.8,t))}bake(t){this.proj.aim(this.last),this.proj.show(t,1,.85,2)}quick=1.8;stay=.52;sounds=["thread","lamp"];alive=!0;heat=-1;grown=0;wool=new Ji({nx:60,ny:60,u:{grow:{value:0},knit:{value:1},un:{value:-9},hole:{value:1},N:{value:34}},head:"uniform float grow,knit,un,hole,N;",vert:"float r0_=(ext.y*.5+.5-v.y)*N; float f_=r0_-un; float w_=exp(-f_*f_*.06)*step(-1.,un); P+=normalize(cy)*(-w_*.012*length(cy)+.004*length(cy)*w_*sin(v.x*70.+time*60.))+normalize(cross(cx,cy))*w_*.02*length(cy);",frag:`bool in_=v.x>=0.&&v.x<=1.&&v.y>=0.&&v.y<=1.; if(hole>.5&&in_) discard; vec2 g_=vec2(v.x*1.7778*N*.86,(ext.y*.5+.5-v.y)*N); float s_=abs(fract(g_.x)-.5); float y_=g_.y+s_*.95; float row_=floor(y_),fy_=fract(y_); float col_=floor(g_.x);
      float a_=(s_-.25)*4.; float yarn_=sqrt(max(0.,1.-a_*a_))*(.62+.38*sin(3.1416*fy_)); float ply_=.84+.16*sin((fy_*2.2+a_*.8)*6.2832); float lit_=(.30+.92*yarn_)*ply_;

      vec2 m_=vec2((col_+.5)/(1.7778*N*.86),ext.y*.5+.5-(row_+.5)/N); vec3 p_=texture2D(t,clamp(m_,.004,.996)).rgb; float star_=step(.972,hs(vec2(col_,row_))); float far_=max(max(-v.y,v.y-1.),max(-v.x,v.x-1.)*1.7778); float band_=max(1.-smoothstep(.0,.004,abs(far_-.075)-.013),1.-smoothstep(.0,.004,abs(far_-.14)-.004)); vec3 o_=mix(vec3(.105,.125,.27),vec3(.86,.85,.80),star_); o_=mix(o_,vec3(.70,.06,.085),band_);
      if(in_) c=mix(c,p_*mix(1.,lit_*1.18,1.),knit); else c=o_*lit_*1.9;
      if(!in_&&far_*N>grow) discard;

      if(un>-1.){ float n_=y_-un; float along_=mod(floor(un),2.)<1.?v.x:1.-v.x; if(row_<floor(un)||(row_==floor(un)&&along_*ext.x*.5+.25<fract(un))) discard; if(n_<4.&&yarn_<.55*(1.-n_/4.)) discard; }`});bed(){return null}under(t,e){const i=this.wool,n=this.x.stage;i.mesh.parent||n.scene.add(i.mesh),this.grown=t?this.grown+t:9,i.show(n.shareBlack),this.spread(),i.u.grow.value=Math.max(0,this.grown-.25)*26,i.u.hole.value=1,i.u.knit.value=1,i.u.un.value=-9,i.u.time.value=e,i.lay(n,this.hang())}rows=34;hang(){const t=this.x.stage.pose,e=this.x.stage.cam,i=t.at.clone().sub(t.eye).normalize(),n=Math.asin(bt(-i.y,-1,1))+e.fov*Math.PI/360;return Math.min(13,n>.05?.86*t.eye.y*Math.cos(e.fov*Math.PI/360)/Math.sin(n):13)}spread(){const t=this.x.stage.frame;this.rows=t.h<.5?25:34,this.wool.u.N.value=this.rows,this.wool.u.ext.value.set(1.04/t.w,1.04/t.h)}flee(t,e,i,n){const r=this.wool,a=this.x.stage;t===0&&(r.mesh.parent||a.scene.add(r.mesh),this.foot.visible=a.top.visible=!0,this.set(this.used),this.gone=!1,this.want=0,this.level=0,this.heat=0,this.after=this.shiver=0,this.body.rotation.y=0,this.tilt=this.tiltV=0,this.proj.show(null,0),this.spread(),n&&r.u.ext.value.set(1,1),r.lay(a,this.hang(),n),r.front(!0),r.u.hole.value=0,r.u.grow.value=999,r.show(i),this.layRope(),this.rope.visible=this.tipm.visible=!0,this.hj=this.P.length-1,this.held=!0,this.slack=!1);const o=r.u.ext.value,l=this.rows*o.y,c=J(.07,.62,t)**1.25*(l+3);if(r.u.k.value=t,r.u.knit.value=J(0,.09,t),r.u.un.value=t>.07?c:-9,r.u.time.value=t,this.heat=.02+.3*J(.1,.5,t)+.68*J(.5,.96,t)**1.2,t>.62)r.show(null),this.slack||(this.slack=!0,this.held=!1,this.x.sound.play("lamp-on",{g:.7}));else{const h=c%2<1?c%1:1-c%1,u=o.y*.5+.5-c/this.rows,f=r.u.c0.value.clone().addScaledVector(r.u.cx.value,bt((h-.25)*2,0,1)).addScaledVector(r.u.cy.value,u);f.addScaledVector(new R().subVectors(f,a.pose.eye).normalize(),1.4),this.rope.visible=this.tipm.visible=t>.09,this.root.worldToLocal(f),this.end.lerp(f,t===0?1:1-Math.exp(-26*e)),this.pull=0}t>=1&&(this.heat=-1,this.level=this.want=1,this.held=!1)}slack=!1;road(t,e,i){const n=this.world(re([.1,.2,5.4],[.05,-.2,0],36));return n.aspect=void 0,n.focus=n.eye.distanceTo(n.at),this.x.stage.through([[0,e],[.3,e],[.6,n],[1,i]],t)}}function cl(s,t=!1){const e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Pe;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=ul(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);const g=ul(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function ul(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new ke(a,e,i);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const x=h.getComponent(f,g);o.setComponent(f+u,g,x)}}else a.set(h.array,l);l+=h.count*e}return n!==void 0&&(o.gpuType=n),o}const ji=5.3,H0=1.45,pa=4.15,W0=s=>(.95*(Qt(s*.7+30,4)-.5)+.5*(Qt(s*2.3+60,8)-.5)+.2*(Qt(s*6.1,12)-.5))*J(ji,ji*.75,Math.abs(s)),q0=(s,t)=>Math.sqrt(Math.max(0,ji*ji-s*s))*(.955+.09*Qt(s*.45+20,t*3+9)),us=(s,t)=>{const e=Math.min(1,Math.hypot(s,t)/ji);return .14+H0*(1-e**2.6)**.55*(.82+.36*Qt(s*.42+9,t*.42+4))+.1*(Qt(s*1.9,t*1.9+50)-.5)*(1-e)},Un=(s,t,e)=>{const i=[],n=[],r=[];for(let o=0;o<=t;o++)for(let l=0;l<=s;l++){const[c,h,u]=e(l/s,o/t);if(i.push(c,h,u),n.push(c/(2.1*ji)+.5,.5-u/(2.1*ji)),l<s&&o<t){const f=o*(s+1)+l,d=f+s+1;r.push(f,d,f+1,f+1,d,d+1)}}const a=new Pe;return a.setAttribute("position",new $t(i,3)),a.setAttribute("uv",new $t(n,2)),a.setIndex(r),a.computeVertexNormals(),a};class X0 extends Fi{id="the-bread";crash="bread";size=new We(new R(-5.6,0,-5.3),new R(5.6,1.9,5.3));near={eye:[.08,1.45,1],at:[0,.5,0],w:14.5,h:13.4};first=re([0,10.6,0],[0,0,0],36,[0,0,-1]);last=this.first;halves=[new ce,new ce];crumbs;words;warm=Ci("#ffc56a",1);gap=0;gv=0;pull=0;torn=!1;from=0;hintT=9;build(){const{proj:t,body:e}=this,i=Ui(77),n=document.documentElement.lang==="ar",r=512,a=je(r,r,m=>{const p=m.createImageData(r,r);for(let _=0;_<r;_++)for(let v=0;v<r;v++){const y=(v/r-.5)*2.1,w=(_/r-.5)*2.1,M=Math.hypot(y,w),E=Qt(v/46,_/46)*.6+Qt(v/15+9,_/15)*.4,C=Qt(v/3.1,_/3.1),b=J(.52,.8,E)*.85+J(.8,1.02,M)*.35,S=J(.725,.82,Qt(v/21+70,_/19+33)*.75+C*.25),L=C>.93?.62:C<.08?1.14:1;let I=[rt(222,164,b),rt(172,104,b),rt(108,50,b)];I=[rt(I[0],66,S*.85),rt(I[1],36,S*.85),rt(I[2],18,S*.85)];const B=L*(.93+.14*Qt(v/6,_/6+20));p.data.set([I[0]*B,I[1]*B,I[2]*B,255],(_*r+v)*4)}m.putImageData(p,0,0)}),o=vt({map:a,roughness:.86,bumpMap:a,bumpScale:1.6,proj:t,side:2}),l=vt({color:"#ecd2a0",roughness:1,worn:4.5,emissive:"#e08a34",emissiveIntensity:.1,proj:t,side:2});[-1,1].forEach((m,p)=>{const _=M=>(M*2-1)*ji*.992,v=(M,E)=>rt(W0(_(M)),Math.max(.02,q0(_(M),m))*m,E),y=M=>.09*Qt(_(M)*5+m*9,3),w=this.halves[p];K(cl([Un(90,26,(M,E)=>[_(M),us(_(M),v(M,E))+(E?0:y(M)),v(M,E)]),Un(90,1,(M,E)=>[_(M)*(1-.015*E),E?.03:us(_(M),v(M,1)),v(M,1)*(1-.02*E)])]),o,w),K(cl([Un(90,20,(M,E)=>[_(M)*.985,Math.max(.1,us(_(M),v(M,E))-.2),v(M,E*.97)+m*.03]),Un(90,12,(M,E)=>[_(M)*.985,.07+.06*Qt(_(M)*2,v(M,E)*2),v(M,E*.97)+m*.03*(1-E)]),Un(90,1,(M,E)=>[_(M)*(1-.015*E),E?Math.max(.1,us(_(M),v(M,0))-.2):us(_(M),v(M,0))+y(M),v(M,0)+m*.03*E]),Un(90,1,(M,E)=>[_(M),E?.11:.02,v(M,0)+m*.05*E])]),l,w,0,0,0,!1),e.add(w)});const c=je(1100,820,m=>{m.fillStyle="#e8dec3",m.fillRect(0,0,1100,820);for(let p=0;p<2400;p++)m.fillStyle=`rgba(${i()<.6?"150,126,86":"255,250,230"},${i()*.14})`,m.fillRect(i()*1100,i()*820,1+i()*8,1);m.fillStyle=m.strokeStyle="rgba(26,20,20,.9)";for(let p=0;p<7;p++){const _=66+p*104;m.lineWidth=1.6;for(let v=0;v<5;v++)m.beginPath(),m.moveTo(44,_+v*13),m.lineTo(1056,_+v*13),m.stroke();m.lineWidth=2.2;for(const v of[44,300,552,806,1056])m.beginPath(),m.moveTo(v,_),m.lineTo(v,_+52),m.stroke();for(let v=84;v<1030;){const y=i()<.55?4:i()<.5?2:1,w=y===4?25:32,M=1+i()*6,E=(i()-.5)*1.6,C=Array.from({length:y},(b,S)=>[v+S*w,_+52-(M+E*S)*6.5]);m.lineWidth=2;for(const[b,S]of C)m.save(),m.translate(b,S),m.rotate(-.35),m.beginPath(),m.ellipse(0,0,8.4,5.9,0,0,7),m.fill(),m.restore(),m.beginPath(),m.moveTo(b+7,S-2),m.lineTo(b+7,(y>1?C[0][1]+(C[y-1][1]-C[0][1])*(b-v)/((y-1)*w):S)-38),m.stroke();if(y>1)for(const b of y>2?[38,29]:[38])m.lineWidth=6,m.beginPath(),m.moveTo(C[0][0]+6,C[0][1]-b),m.lineTo(C[y-1][0]+8,C[y-1][1]-b),m.stroke();v+=y*w+16+i()*34}}}),h=new Ee(13.6,10.1,24,18),u=h.attributes.position;for(let m=0;m<u.count;m++){const p=u.getX(m)/6.8,_=u.getY(m)/5.05;u.setZ(m,.03+.55*Math.max(0,p*_-.55)**1.5+.35*Math.max(0,-p*_-.66)**1.5)}h.rotateX(-Math.PI/2),h.computeVertexNormals(),K(h,vt({map:c,roughness:.9,side:2,proj:t}),e);const f=new ce;{const m=new we(.035,.075,8.6,12);m.translate(0,5.1,0),K(m,vt({color:"#efe6d2",roughness:.4,proj:t}),f),K(hi([[0,0],[.16,.05],[.24,.35],[.2,.8],[.1,1.1],[0,1.12]],24),vt({color:"#a9743f",roughness:.75,worn:1.4,proj:t}),f)}f.rotation.set(Math.PI/2,0,1.12),f.position.set(-2.1,.24,5.75),f.rotation.order="YXZ",f.rotation.set(-Math.PI/2,-1.36,0),e.add(f);const d=je(1e3,200,m=>{m.fillStyle="#b0121b",m.textAlign="center",m.textBaseline="middle",m.direction=n?"rtl":"ltr";const p=n?"مين خلّص العيش؟":"Who finished the bread?",_='"Films Ruqaa","Films Hand"';m.font=`100px ${_}`,m.font=`${Math.min(130,95e3/m.measureText(p).width)}px ${_}`,m.fillText(p,500,100)}),g=new Ee(11,2.2);g.rotateX(-Math.PI/2),this.words=K(g,vt({map:d,transparent:!0,roughness:.8,proj:t}),e,0,.06,-.4,!1),this.words.rotation.y=.06,this.crumbs=new Hn(new Jn(.13,0),vt({color:"#b9793c",roughness:.95,proj:t}),46),this.crumbs.castShadow=!0,this.crumbs.receiveShadow=!0;const x=new ye;for(let m=0;m<46;m++){const p=i()*6.283,_=.8+4*i()**.7;x.position.set(Math.cos(p)*_,.09,Math.sin(p)*_*.8),x.rotation.set(i()*6,i()*6,i()*6),x.scale.set(.4+i()*1.3,.35+i()*.7,.4+i()),x.updateMatrix(),this.crumbs.setMatrixAt(m,x.matrix)}e.add(this.crumbs),e.add(this.warm),this.warm.position.set(0,.55,0),this.set(0)}home(){return this.used>0&&this.used<.98?.3+.7*this.used:0}lay(){const[t,e]=this.halves,i=this.gap,n=.1*J(0,1.2,i);t.position.z=-i,e.position.z=i,t.rotation.set(n,.02*i,0),e.rotation.set(-n,.035*i,0),t.position.y=e.position.y=.04;const r=this.torn||this.held?J(.02,.9,i):.55*J(.05,.6,i-this.home());this.warm.material.opacity=.75*r*(this.dying??1),this.warm.scale.set(9+3*i,2.6+4*i,1)}dying=1;gone(t){for(const e of this.halves)e.visible=!t;this.crumbs.visible=this.words.visible=t}set(t){this.used=t,this.torn=!1,this.pull=0,this.gap=this.home(),this.gv=0,this.dying=1,this.gone(t>=.98),this.proj.show(null,0),this.lay()}grab(){this.torn||(this.held=!0,this.pull=0,this.used>=.98&&this.gone(!1),this.x.sound.play("bread-touch"))}drag(t){if(this.torn)return;const e=bt(Math.hypot(t.dx,t.dy)/170),i=this.pull;this.pull=Math.max(this.pull*.9,e),Math.floor(e*9)!==Math.floor(i*9)&&this.x.sound.play("bread-crackle",{k:e})}drop(){if(!this.held||(this.held=!1,this.torn))return;const t=this.pull;(t<.05?this.leaned:t>.42||this.tries>=1)?this.open():t>=.05?this.tries++:this.used>=.98&&this.gone(!0),this.pull=0}open(){this.torn||(this.gone(!1),this.torn=!0,this.from=this.gap,this.x.sound.play("bread-tear"),this.x.begin(this,1.6))}auto(){this.open()}hint(){this.used<.98&&(this.hintT=0,this.leaned&&this.x.sound.play("bread-crackle",{g:.7}))}get stirs(){return this.hintT<.9}tick(t,e){if(this.torn)return;this.hintT<.9&&(this.hintT+=t);const i=this.hintT<.9?.34*Math.sin(this.hintT/.9*Math.PI):0,n=this.held?this.home()+.95*this.pull**1.3:this.home()+i+.05*this.close*(1+Math.sin(e*4));if(this.held)this.gap=se(this.gap,n,20,t);else{const r=Math.min(t,.03);this.gv+=((n-this.gap)*130-this.gv*19)*r,this.gap=Math.max(0,this.gap+this.gv*r)}this.lay(),this.shine(this.held?60*J(.05,.8,this.gap):0)}shine(t){if(t<.5)return;const e=this.x.stage.spark;e.color.set("#ffb85a"),this.body.localToWorld(e.position.set(0,.9,0)),e.intensity=Math.max(e.intensity,t)}enter(t){this.gap=rt(this.from,pa,J(0,.8,t)**.9),this.dying=1-J(.45,.85,t),this.x.stage.spark.intensity=0,this.shine(150*J(0,.2,t)*(1-J(.4,.8,t))),this.lay()}leave(t,e){t>0||(this.torn=!1,this.dying=1,this.x.stage.spark.intensity=0,e&&(this.used=1,this.gone(!0)),this.gap=this.home(),this.gv=0,this.lay())}under(){this.gap=pa,this.dying=0,this.lay()}quick=1.6;stay=.1;lamplight(){return 1}sounds=["bread"];shut=!1;sheet=new Ji({nx:1,ny:1,frag:"vec2 q_=(v-.5)*vec2(1.7778,1.); if(length(q_)>mix(1.3,.60,smoothstep(0.,.34,k))) discard; c=mix(c,c*vec3(1.25,.95,.55),smoothstep(.1,.5,k)); c*=1.-.55*smoothstep(.2,.55,k);"});flee(t,e,i,n){const r=this.sheet;t===0&&(r.mesh.parent||this.x.stage.scene.add(r.mesh),this.gone(!1),this.torn=!0,this.dying=1,this.shut=!1,r.lay(this.x.stage,10.6-.22,n),r.show(i)),r.u.k.value=t;const a=Wn(.06,.6,t);this.gap=rt(pa,this.home(),a*a*(3-2*a)),t>.62&&r.show(null),a>=1&&!this.shut&&(this.shut=!0,this.x.sound.play("bread-shut")),this.lay(),t>=1&&(this.torn=!1,this.gv=0)}road(t,e,i){return this.x.stage.between(e,i,Rs(Wn(.3,1,t)))}}const Y0=-4.6,$0=-1.75,Hi=9.4,mi=6.2,Wi=2.7,ma=4.62,j0=()=>je(64,16,s=>{const t=s.createRadialGradient(0,0,0,0,0,1);t.addColorStop(0,"#fff"),t.addColorStop(.35,"#ddd"),t.addColorStop(1,"#000"),s.fillStyle="#000",s.fillRect(0,0,64,16),s.translate(32,8),s.scale(32,8),s.fillStyle=t,s.beginPath(),s.arc(0,0,1,0,pe),s.fill()});class Z0{m;n=110;p=new Float32Array(770);i=0;o=new ye;r=Ui(31);c=new Ot;constructor(t){const e=new Ee(1,1),i=new Ps({color:"#ffffff",map:j0(),transparent:!0,depthWrite:!1,side:2});i.userData.add=!0,i.blending=5,i.blendSrc=201,i.blendDst=201,i.blendSrcAlpha=200,i.blendDstAlpha=201,this.m=new Hn(e,i,this.n),this.m.frustumCulled=!1,this.m.renderOrder=7,t.add(this.m),this.tick(0)}emit(t,e,i,n,r){for(let a=0;a<r;a++){const o=this.i++%this.n*7,l=Math.PI+(this.r()-.35)*1.9,c=(5+13*this.r())*n;this.p.set([t,e+(this.r()-.5)*.4,i+.1,Math.cos(l)*c,Math.sin(l)*c*-1+1.5,(this.r()-.2)*5,.16+this.r()*.38],o)}}rise(t,e,i,n){const r=this.i++%this.n*7;this.p.set([t,e,i,(this.r()-.5)*.5*n,(1.4+this.r()*1.6)*n,(this.r()-.5)*.4*n,.22+this.r()*.34],r)}clear(){this.p.fill(0),this.tick(0)}tick(t){for(let e=0;e<this.n;e++){const i=e*7,n=this.p;if(n[i+6]<=0){this.o.scale.setScalar(0),this.o.updateMatrix(),this.m.setMatrixAt(e,this.o.matrix);continue}n[i+6]-=t,n[i+4]-=22*t,n[i]+=n[i+3]*t,n[i+1]+=n[i+4]*t,n[i+2]+=n[i+5]*t,n[i+1]<-.3&&(n[i+1]=-.3,n[i+4]*=-.35),this.o.position.set(n[i],n[i+1],n[i+2]),this.o.rotation.set(0,0,Math.atan2(n[i+4],n[i+3]));const r=Math.hypot(n[i+3],n[i+4])*.028+.04,a=bt(n[i+6]*3.2);this.o.scale.set(r*1.5,Math.min(.15,r*.55)*bt(n[i+6]*6),1),this.o.updateMatrix(),this.m.setMatrixAt(e,this.o.matrix),this.m.setColorAt(e,this.c.setRGB(1.5,.28+.95*a*a,.04+.72*a**3))}this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor&&(this.m.instanceColor.needsUpdate=!0)}}const fl=(s,t,e,i)=>{const a=[],o=[],l=[];let c=0,h=0,u=0;const f={x:0,y:0,a:0,fx:0,fy:0};for(let g=0;g<30;g++){const x=g/29*s,m=J(e-.1,e+.3,x),p=.185*(1-.42*m)*(1+m*i*Math.sin(x*13));g&&(u+=t/30*(.5+1.6*(x/s))*(1+m),c+=Math.sin(u)*(s/29),h+=Math.cos(u)*(s/29)),x<=e&&(f.fx=c,f.fy=h);for(let _=0;_<12;_++){const v=_/12*pe+Math.PI/4,y=1/Math.max(Math.abs(Math.cos(v)),Math.abs(Math.sin(v)))**.8,w=Math.cos(v)*p*y,M=Math.sin(v)*p*y;a.push(c+Math.cos(u)*w,h-Math.sin(u)*w,M);const E=.9+.16*Math.sin(_*5+x*1.7)*Math.sin(x*9+_),C=J(e-.75,e,x);if(o.push(rt(rt(.72,.3,C)*E,.016,m),rt(rt(.42,.12,C)*E,.013,m),rt(rt(.2,.045,C)*E,.012,m)),g<29){const b=g*12+_,S=g*12+(_+1)%12;l.push(b,b+12,S,S,b+12,S+12)}}}f.x=c,f.y=h,f.a=u;const d=new Pe;return d.setAttribute("position",new $t(a,3)),d.setAttribute("color",new $t(o,3)),d.setIndex(l),d.computeVertexNormals(),{g:d,top:f}};class J0 extends Fi{id="one-more";crash="wood";size=new We(new R(-13.5,0,-3.2),new R(2.4,6.2,1.6));get near(){const t=this.used>0;return{eye:[.16,t?.7:.52,1],at:[t?-1.2:-4.3,t?2.2:2.9,0],w:t?18:13,h:t?10.4:9.4}}first=re([-5.0164,4.1896,4.5392],[-5.773,3.7545,.15],34);last=re([2.3036,2.9894,18.589],[-.7063,3.0434,-.6],33);hot=new ce;dead=new ce;spin=new ce;sparks;s=0;heat=0;lit=!1;ember=Ci("#ff6a20",3);core=Ci("#ffe6c8",1);smoke=[];red=0;fall=1;wear=0;hintT=9;top={x:0,y:0,fx:0,fy:0,a:0};deadStick;deadHead;back=1;sc=0;async build(){const{proj:t}=this;this.body.position.set(6,.376,1.75);const e=je(1504,992,x=>{x.fillStyle="#d8c9ad",x.fillRect(0,0,1504,992),x.fillStyle="#a01712",x.fillRect(34,34,1436,924),x.fillStyle="#140f0e",x.fillRect(34,555,1436,403),x.textAlign="center",x.fillStyle="#ead9b8",x.font='800 100px "Films Match"';const m=x.measureText("ONE MORE").width;x.font=`800 ${100*1304/m}px "Films Match"`,x.fillText("ONE MORE",752,860),x.font='800 76px "Films Match"',x.fillText("SAFETY MATCHES",752,156),x.fillStyle="#2c211f",x.fillRect(0,222,1504,262);const p=Ui(3);for(let _=0;_<5200;_++)x.fillStyle=`rgba(${90+p()*70},${58+p()*40},${52+p()*30},${.05+p()*.3})`,x.fillRect(p()*1504,222+p()*262,2+p()*34,1+p()*2);for(let _=0;_<26;_++)x.fillStyle=`rgba(214,196,176,${.05+p()*.18})`,x.fillRect(100+p()*700,250+p()*210,200+p()*600,1+p()*3);x.globalAlpha=.5;for(let _=0;_<260;_++){const v=Math.floor(p()*4),y=p(),w=v<2?y*1504:v===2?p()*30:1504-p()*30,M=v<2?v?992-p()*26:p()*26:y*992,E=8+p()*46,C=v<2?(p()-.5)*.5:Math.PI/2+(p()-.5)*.5;x.strokeStyle=p()<.7?"#cdb998":"#6b4c38",x.lineWidth=.6+p()*1.7,x.lineCap="round",x.beginPath(),x.moveTo(w,M),x.quadraticCurveTo(w+Math.cos(C)*E*.5,M+Math.sin(C)*E*.5+(p()-.5)*6,w+Math.cos(C)*E,M+Math.sin(C)*E),x.stroke()}for(const[_,v]of[[0,0],[1504,0],[0,992],[1504,992]]){const y=x.createRadialGradient(_,v,0,_,v,95);y.addColorStop(0,"rgba(214,196,160,.95)"),y.addColorStop(.4,"rgba(205,185,152,.55)"),y.addColorStop(1,"rgba(205,185,152,0)"),x.globalAlpha=.8,x.fillStyle=y,x.fillRect(0,0,1504,992)}x.globalAlpha=.35,x.strokeStyle="#d9c8a6",x.lineWidth=1.2;for(let _=0;_<40;_++){const v=p()*1504,y=p()<.5?40+p()*170:560+p()*390,w=-.3+p()*.5,M=20+p()*120;x.beginPath(),x.moveTo(v,y),x.lineTo(v+Math.cos(w)*M,y+Math.sin(w)*M),x.stroke()}x.globalAlpha=1}),i=vt({color:"#cdbb9b",roughness:.86,worn:.5,proj:t}),n=vt({map:e,roughness:.6,worn:.35,proj:t}),r=vt({color:"#b7a88c",roughness:.95,worn:.6,proj:t,side:2}),a=new ce;a.position.set(Y0,-.376,$0),a.rotation.z=.012,this.body.add(a);const o=.13,l=K(new Be(Hi,mi,o),i,a,0,mi/2,Wi/2-o/2);l.material=[i,i,i,i,n,i],K(new Be(Hi,mi,o),i,a,0,mi/2,-Wi/2+o/2),K(new Be(Hi,o,Wi-2*o),i,a,0,mi-o/2,0),K(new Be(Hi,o,Wi-2*o),i,a,0,o/2,0);const c=-5.4,h=.17,u=.1;K(new Be(Hi,mi-2*h,u),r,a,c,mi/2,-Wi/2+h+u/2),K(new Be(Hi,u,Wi-2*h),r,a,c,mi-h-u/2,0),K(new Be(Hi,u,Wi-2*h),r,a,c,h+u/2,0),K(new Be(u,mi-2*h,Wi-2*h),r,a,c-Hi/2+u/2,mi/2,0);const f=vt({vertexColors:!0,roughness:.78,worn:.5,proj:t}),{g:d}=fl(ma-.05,.03,99,0);K(d,f,this.hot);const g=new li(1,26,20);g.scale(.335,.47,.335),K(g,vt({color:"#a3120f",roughness:.62,worn:1.4,proj:t}),this.hot,.06,ma,0),this.body.add(this.hot),this.place(),this.dead.add(this.spin),this.deadStick=K(d,f,this.spin),this.deadHead=K(new Jn(.29,3),vt({color:"#0c0a09",roughness:.95,worn:3,proj:t}),this.spin),this.body.add(this.dead),this.spin.add(this.ember,this.core),this.body.add(this.flare,this.heart),this.sparks=new Z0(this.body);for(let x=0;x<6;x++){const m=Ci("#8f8a86",1);this.smoke.push(m),this.body.add(m)}this.set(0)}flare=Ci("#ff8a2a",7);heart=Ci("#fff0c8",1.35);place(){const t=rt(-8.3,-.55,this.s)-2.08-this.back*0;this.hot.position.set(t,-.06+this.sc,.13),this.hot.rotation.set(0,0,-.466)}char(t){const{g:e,top:i}=fl(ma-.1-.4*t,.35+1*t,rt(4.1,3.45,t),.28);this.deadStick.geometry.dispose(),this.deadStick.geometry=e,this.deadHead.position.set(i.x,i.y+.04,0),this.top=i,this.ember.position.set(i.fx,i.fy,.1),this.core.position.copy(this.ember.position)}sink=1;lay(t){const e=t*t,i=1-this.sink;this.dead.position.set(6.58-this.top.fx,rt(-.17,4-this.top.fy,i),rt(-1.31,.9,e)),this.dead.rotation.set(0,-.5*e,0);const n=-1.555*e;this.spin.rotation.y=-1.45*e,this.dead.rotation.z=n}set(t){this.used=t,this.lit=!1,this.s=0,this.heat=0,this.hot.visible=t===0,this.dead.visible=t>0,this.back=1,t>0&&(this.char(t),this.fall=1,this.sink=1,this.lay(1)),this.place(),this.proj.show(null,0)}grab(){this.fresh(),this.held=!0,this.heat=0}pushed=0;ready(){this.used>0&&(this.pushed=.3)}fresh(){this.pushed=0,this.used>0&&!this.hot.visible&&(this.hot.visible=!0,this.sc=2.6,this.x.sound.play("match-out-of-box"))}drag(t){if(this.lit)return;const e=bt(t.dx/175,-.05,1),i=Math.abs(t.vx),n=this.s;this.s=e;const r=e>.01&&Math.min(e,n)<.99;this.heat=r?this.heat+(i/500)**2*t.t*9:this.heat*.9,this.x.sound.loop("match-scrape",r?bt(i/900):0,bt(i/1900));const a=this.head();r&&i>160&&(this.wear=Math.min(1,this.wear+t.t),Math.random()<bt(i/900)*.7&&this.sparks.emit(a.x-.3,a.y-.1,.1,.35+i/2200,1)),t.dx>42&&this.heat>(this.tries>=2?.05:1)&&this.light()}head(){return new R(this.hot.position.x+2.1,this.hot.position.y+4.13,.13)}light(){if(this.lit)return;this.lit=!0,this.held=!1,this.x.sound.quiet(),this.x.sound.play("match-strike");const t=this.head();this.sparks.emit(t.x-.3,t.y,.1,1,16),this.x.begin(this,.95)}drop(){this.held=!1,this.x.sound.quiet(),!this.lit&&this.s>.08&&(this.tries++,this.x.sound.play("match-fizzle"),this.puff(this.head(),.5))}puff(t,e){this.smoke.forEach((i,n)=>{i.userData={t:-n*.09,k:e,x:t.x,y:t.y,z:t.z}})}auto(){this.grab(),this.sc=0,this.script=.001}script=0;hint(){this.hot.visible&&(this.hintT=0)}get stirs(){return this.sc>.01||this.hintT<1.3||this.held}tick(t,e){if(this.sc=se(this.sc,0,9,t),this.pushed>0&&(this.pushed-=t)<=0&&this.fresh(),this.used>0&&this.hot.visible&&!this.leaned&&!this.held&&!this.lit&&!this.script&&this.close<.02&&(this.hot.visible=!1),this.script>0&&!this.lit)this.script+=t,this.s=bt(this.script*1.5),this.s>.3&&(this.script=0,this.light());else if(!this.held&&!this.lit)if(this.s=se(this.s,0,7,t),this.hintT<1.3){this.hintT+=t;const n=Math.sin(Math.min(1,this.hintT/1.1)*Math.PI);if(this.s=.42*n,this.hintT>.12&&this.hintT<.55&&Math.random()<.7){const r=this.head();this.sparks.emit(r.x-.3,r.y-.1,.1,.6,1)}}else this.s+=this.close*.012*(1+Math.sin(e*7));this.place(),this.sparks.tick(t),this.red=se(this.red,this.dead.visible&&this.redTo?1:0,this.redTo?6:.55,t);const i=.8+.2*Math.sin(e*9)*Math.sin(e*3.7);this.ember.material.opacity=.75*this.red*i,this.core.material.opacity=.95*this.red*i;for(const n of this.smoke){const r=n.userData;if(r.t===void 0){n.material.opacity=0;continue}r.t+=t;const a=r.t/2.1;n.material.opacity=a<0||a>1?0:.1*r.k*Math.sin(Math.PI*a**.6),n.position.set(r.x+Math.sin(r.t*2.4+r.y)*.35*a,r.y+a*5.5,r.z),n.scale.setScalar(.5+a*3.2)}}redTo=!1;enter(t,e){const i=this.s,n=(-5.655+8.3)/7.75;this.s=t<1?se(i,n,5+9*t,e):n,this.place();const r=this.head(),a=J(0,.12,t)*(1-J(.62,.92,t))*(.75+.25*Math.random());this.flare.position.set(r.x-.25,r.y,1.1),this.heart.position.copy(this.flare.position),this.flare.material.opacity=.5*a,this.heart.material.opacity=.9*a,t<.66&&Math.random()<e*60&&this.sparks.emit(r.x-.32,r.y-.1,.12,.75,1+Math.floor(Math.random()*2));const o=this.x.stage.spark;o.color.set("#ff9a3c"),o.position.copy(this.body.localToWorld(r.clone().add(new R(-.8,0,1)))),o.intensity=13*(.6+.4*Math.random())*(1-J(.35,.85,t))}leave(t,e){t===0&&(this.flare.material.opacity=this.heart.material.opacity=0,this.lit=!1,this.script=0,this.hot.visible=!1,this.dead.visible=!0,this.used=e?1:this.used,this.char(this.used),this.fall=0,this.sink=e?0:1,this.sparks.clear(),this.lay(0),this.redTo=!0,this.red=1,this.s=0),this.sink=Math.max(this.sink,J(.3,.56,t));const i=bt((t-.56)/.26);i>=1&&this.fall<1&&(this.x.sound.play("match-falls"),this.puff(this.body.worldToLocal(this.spin.localToWorld(this.ember.position.clone())),1)),this.fall=i,this.lay(i),t>=1&&(this.redTo=!1);const n=this.body.localToWorld(new R(-1,0,1));this.x.stage.flood.uSnow.value.set(n.x,n.z,34,e?.94*(1-y0(J(.18,.86,t))):0);const r=this.x.stage.spark;r.color.set("#ff5a1c"),r.position.copy(this.spin.localToWorld(this.ember.position.clone())),r.intensity=2.6*this.red}quick=1.8;stay=.3;lamplight(t){return .06+.94*J(.3,.8,t)}sheet=new Ji({nx:36,ny:20,u:{hot:{value:new it(.52,.58)}},head:"uniform vec2 hot;",vert:"float q_=length((v-hot)*vec2(1.78,1.)); P+=normalize(cross(cx,cy))*length(cy)*(.10*k*sin(q_*5.-k*7.)+.16*k*k)-cy*.22*k*k+cx*.03*sin(k*9.+v.y*3.)*k;",frag:`vec2 q_=(v-hot)*vec2(1.78,1.); float d_=length(q_)*1.06+(fb(v*vec2(13.,7.3))-.5)*.52+(vn(v*vec2(90.,50.))-.5)*.05; float r_=mix(-.42,1.62,k<.0?0.:pow(clamp(k/.66,0.,1.),1.25)); float e_=d_-r_; if(e_<0.) discard; float on_=step(.0001,k);
      float brown_=smoothstep(.34,.05,e_)*on_,char_=smoothstep(.085,.02,e_)*on_; c=mix(c,c*vec3(.62,.36,.18)+vec3(.05,.02,.0),brown_*.85); c=mix(c,vec3(.022,.014,.010)*(1.+2.*vn(v*260.)),char_); float g_=smoothstep(.020,.0,e_)*on_*(.55+.75*vn(v*vec2(50.,28.)+k*21.)); c+=vec3(1.5,.52,.09)*g_; c+=vec3(.42,.13,.02)*smoothstep(.16,.02,e_)*(1.-char_)*on_;`});flee(t,e,i,n){const r=this.sheet;if(t===0&&(r.mesh.parent||this.x.stage.scene.add(r.mesh),r.lay(this.x.stage,1.5,n),r.show(i)),this.leave(t,!1,e),t>=1){r.show(null);return}r.u.k.value=t,t>.68&&r.show(null);const a=this.x.stage.spark,o=J(0,.12,t)*(1-J(.45,.7,t));if(o>.01&&(a.color.set("#ff8a34"),a.position.copy(this.x.stage.pose.eye).lerp(this.x.stage.pose.at,.35),a.intensity=o*(9+3*Math.random())),t>.1&&t<.62&&e){const l=r.u.c0.value,c=Math.random()*pe,h=Math.max(0,(t/.66)**1.25*1.9-.4),u=.52+Math.cos(c)*h/1.78,f=.58+Math.sin(c)*h;if(u>0&&u<1&&f>0&&f<1){const d=this.body.worldToLocal(l.clone().addScaledVector(r.u.cx.value,u).addScaledVector(r.u.cy.value,f));Math.random()<.6&&this.sparks.rise(d.x,d.y,d.z,1)}}}road(t,e,i){const n=re([-.6,5.4,21],[-1,2.2,0],31);n.aspect=void 0,n.ap=.3;const r=this.world(n);return r.focus=r.eye.distanceTo(r.at),this.x.stage.through([[0,e],[.42,{...e,eye:e.eye.clone().lerp(e.at,-.16)}],[.74,r],[1,i]],t)}bed(t){if(!t)return null;const e=re([-6.78,2.86,10.4],[-6.78,2.86,-.4],36);return e.aspect=void 0,e.ap=0,e}under(t){this.hot.visible=!1,this.flare.material.opacity=this.heart.material.opacity=0,this.sparks.tick(t),this.x.stage.spark.intensity=0}}const Ie=7,gi=17.8,fs=30,Ca=.52,zn=128,dl=pe/zn,pl=s=>(s-14.5)*Ca,K0=[0,2,3,5,7,8,10],ml=s=>45+12*Math.floor(s/7)+K0[s%7],Ql=s=>{const t="ABCDEFG".indexOf(s[0]);return(+s[1]-(t>=2?1:0)-2)*7+t},ur=[[0,"0:E5 2:A5 4:B5 6:C6 8:A5 12:C6 14:D6 16:E6 20:D6 22:C6 24:B5 28:G5 30:B5"],[0,"0:A3 4:E4 8:F3 12:C4 16:C4 20:G4 24:G3 28:D4"],[32,"0:E6 3:D6 6:C6 8:A6 12:F6 14:E6 16:G6 20:E6 22:D6 24:D6 26:B5 28:G5 30:D5"],[32,"0:A2 4:A5 8:F3 12:A4 16:C3 20:G4 24:G3 28:B4"],[64,"0:A4 1:E5 2:C5 3:E5 4:A5 5:E5 6:C5 7:E5 8:F4 9:C5 10:A4 11:C5 12:F5 13:C5 14:A4 15:C5 16:G4 17:E5 18:C5 19:E5 20:G5 21:E5 22:C5 23:E5 24:G4 25:D5 26:B4 27:D5 28:G5 29:D5 30:B4 31:D5"],[96,"2:A6 6:E6 10:A6 14:F6 18:G6 22:E6 26:B6 28:G6 30:D6"],[96,"0:A2 4:A4 8:F3 12:A4 16:C3 20:G4 24:G3 28:B4"]].flatMap(([s,t])=>t.split(" ").map(e=>{const[i,n]=e.split(":");return{step:s+ +i,lane:Ql(n)}})),ds=Ql("A5"),Fn=(s,t)=>[s[0],s[1]*Math.cos(t)-s[2]*Math.sin(t),s[1]*Math.sin(t)+s[2]*Math.cos(t)];class Q0 extends Fi{id="same-pins";crash="tin";size=new We(new R(-12.5,-10.6,-12),new R(17,7,10));near={eye:[.1,1.15,1],at:[3.2,-4.6,.4],w:38,h:31};first=re(Fn([3.776,-11.114,5.545],Math.PI),Fn([2.81,-5.348,4.516],Math.PI),40,Fn([0,.645,.764],Math.PI));last=re(Fn([.4,-.9,21.161],-.55),Fn([0,-.9,7],-.55),42,Fn([0,1,0],-.55));drum=new ce;crank=new ce;pins;teeth;bits;ang=0;v=0;sum=0;all=0;last_=0;going=!1;bend=new Float32Array(fs);pinH=1;wheels=[];a0=null;hintT=9;script=0;o=new ye;build(){const{proj:t,body:e}=this,i=.33;e.scale.setScalar(i),e.position.set(-.6,10.6*i,0);const n=vt({color:"#aeb0b4",metalness:1,roughness:.24,worn:.25}),r=vt({color:"#c08a3c",metalness:1,roughness:.3,worn:.5}),a=vt({color:"#c9923a",metalness:1,roughness:.22,worn:.2,proj:t}),o=vt({color:"#15120f",metalness:.5,roughness:.5,worn:.5}),l=vt({color:"#6b3b1f",roughness:.42,worn:.35,clearcoat:.35,clearcoatRoughness:.35});K(Ce(30,2.6,22,.6),l,e,2.2,-9.3,-.6),K(Ce(27.6,.5,19.6,.15),r,e,2.2,-7.85,-.6);const c=vt({color:"#8f070c",roughness:.3,clearcoat:1,clearcoatRoughness:.07,proj:t,key:"lac",more:p=>{p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
varying float vDX;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vDX=position.x;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying float vDX;`).replace("#include <map_fragment>",`#include <map_fragment>
 float ln_=abs(fract(vDX/.52+.5)-.5)*.52; diffuseColor.rgb*=1.-.6*smoothstep(.03,.008,ln_);`)}}),h=new we(Ie,Ie,gi,128,1,!0);h.rotateZ(Math.PI/2),K(h,c,this.drum),e.add(this.drum);for(const p of[-1,1]){const _=hi([[Ie*.55,0],[Ie*.55,.3],[Ie*.9,.36],[Ie*.93,.6],[Ie+.35,.6],[Ie+.35,0],[Ie,0]],96);_.rotateZ(-p*Math.PI/2),K(_,a,this.drum,p*(gi/2-.1),0,0);const v=new we(Ie*.93,Ie*.93,.2,64);v.rotateZ(Math.PI/2),K(v,o,this.drum,p*(gi/2+.1),0,0);const y=hi([[0,1.3],[.7,1.3],[1.1,1],[1.2,0]],32);y.rotateZ(-p*Math.PI/2),K(y,a,this.drum,p*(gi/2+.2),0,0);for(let M=0;M<12;M++){const E=M/12*pe,C=new li(.26,10,8);K(C,n,this.drum,p*(gi/2+.2),Math.sin(E)*Ie*.76,Math.cos(E)*Ie*.76,!1)}K(Ce(1.1,8.6,3.2,.3),r,e,p*(gi/2+1.7),-4.2,0);const w=new we(1.5,1.6,1.12,32);w.rotateZ(Math.PI/2),K(w,r,e,p*(gi/2+1.7),0,0)}const u=hi([[.1,0],[.1,.41],[.085,.465],[.045,.5],[0,.5]],10);this.pins=new Hn(u,vt({color:"#ffffff",metalness:1,roughness:.22}),ur.length),this.pins.castShadow=!0,ur.forEach((p,_)=>this.pins.setColorAt(_,new Ot(p.lane===ds||p.step<8&&p.lane>17?"#ffb52e":"#dedcdc"))),this.drum.add(this.pins),this.setPins(1);const f=K(Ce(gi-.6,1.5,7.2,.2),o,e,0,-.95,-Ie-9.4);f.scale.y=1,K(Ce(gi-.6,6.2,5.4,.2),o,e,0,-4.7,-Ie-9.9);for(const p of[-6.6,-2.2,2.2,6.6])K(new we(.72,.8,.4,28),r,e,p,0,-Ie-10.2),K(new Be(1.1,.12,.16),o,e,p,.2,-Ie-10.2,!1).rotation.y=p;const d=new Be(Ca*.76,.2,1,1,1,6);d.translate(0,0,-.5),this.teeth=new Hn(d,vt({color:"#ffffff",metalness:1,roughness:.22,worn:.1}),fs),this.teeth.castShadow=!0,this.teeth.receiveShadow=!0;for(let p=0;p<fs;p++)this.teeth.setColorAt(p,new Ot(p===ds?"#f0a83a":"#c9cbd0"));e.add(this.teeth);const g=(p,_)=>{const v=new Zn;for(let w=0;w<p;w++){const M=w/p*pe,E=pe/p;for(const[C,b]of[[0,_-.4],[.24,_-.4],[.36,_+.3],[.62,_+.3],[.76,_-.4]]){const S=Math.cos(M+E*C)*b,L=Math.sin(M+E*C)*b;!w&&!C?v.moveTo(S,L):v.lineTo(S,L)}}for(let w=0;w<5;w++){const M=w/5*pe+.17,E=(w+1)/5*pe-.17,C=new ba;C.moveTo(Math.cos(M)*_*.74,Math.sin(M)*_*.74),C.absarc(0,0,_*.74,M,E,!1),C.absarc(0,0,_*.32,E-.1,M+.1,!0),v.holes.push(C)}const y=new dn(v,{depth:.6,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1,curveSegments:14});return y.rotateY(Math.PI/2),y};for(const[p,_,v,y]of[[34,4.3,-2.4,2.4],[18,2.2,-4.9,-3.1]])this.wheels.push(K(g(p,_),r,e,-gi/2-3.6,v,y));const x=this.crank;x.position.set(13.2,-7.6,5.4),e.add(x),K(new we(.62,.8,3.6,24),r,x,0,1.8,0),K(Ce(1.25,.5,6.6,.2),r,x,0,3.7,2.6),K(new we(.95,.95,.75,24),r,x,0,3.75,0),K(hi([[0,3.9],[.7,3.85],[1.12,3.2],[1.05,2.1],[.72,1.1],[.85,.4],[.8,0],[0,0]],28),vt({color:"#efe2c2",roughness:.3,clearcoat:.7,clearcoatRoughness:.2,emissive:"#5a4a30",emissiveIntensity:.16}),x,0,4,5.2),this.bits=new Hn(new Be(Ca*.76,.2,1),vt({color:"#c9cbd0",metalness:1,roughness:.24}),16),this.bits.castShadow=!0,e.add(this.bits);const m=Ui(8);for(let p=0;p<16;p++)this.o.position.set(-24+m()*10,-10.45+p%3*.05,-4+m()*16),this.o.rotation.set(0,m()*6,0),this.o.scale.set(1,1,2+m()*2.6),this.o.updateMatrix(),this.bits.setMatrixAt(p,this.o.matrix);this.set(0)}setPins(t){this.pinH=t;const e=new Kt,i=new Zi,n=new R(0,1,0),r=new R,a=new R(1,Math.max(t,.001),1);ur.forEach((o,l)=>{const c=Math.PI-o.step*dl;r.set(0,Math.sin(c),Math.cos(c)),i.setFromUnitVectors(n,r),this.pins.setMatrixAt(l,e.compose(r.clone().multiplyScalar(Ie).setX(pl(o.lane)),i,a))}),this.pins.instanceMatrix.needsUpdate=!0,this.pins.visible=t>.01}setTeeth(){const t=this.used,e=this.o;for(let i=0;i<fs;i++){const n=6.6-3.7*(i/29),r=i!==ds&&i*7%29/29<t,a=r?n*(.16+.1*(i*13%7)/7):n;e.position.set(pl(i),-.05,-Ie-.17-n),e.rotation.set(this.bend[i],0,0),e.scale.set(1,1,1),e.updateMatrix(),e.matrix.multiply(new Kt().makeScale(1,1,-a)),this.teeth.setMatrixAt(i,e.matrix)}this.teeth.instanceMatrix.needsUpdate=!0}set(t){this.used=t,this.going=!1,t>=.98&&(this.ang=this.last_=this.v=0),this.bits.count=Math.round(16*t),this.bits.visible=t>.03,t<.98?(this.proj.show(null,0),this.setPins(1)):this.setPins(0),this.setTeeth()}way={x:0,y:0,dir:null,loop:0,mx:0,my:0,n:0,off:null};hub(){const t=this.crank.localToWorld(new R(0,4,0)).project(this.x.stage.cam);return[(t.x*.5+.5)*this.x.stage.w,(.5-t.y*.5)*this.x.stage.h]}grab(t){this.held=!0,this.v=0,this.sum=this.all=0,this.way={x:t.x,y:t.y,dir:null,loop:0,mx:0,my:0,n:0,off:null};const[e,i]=this.hub(),n=Math.hypot(t.x-e,t.y-i);this.a0=n>12?Math.atan2(t.y-i,t.x-e):null,this.used>=.98&&(this.proj.show(null,0),this.used=.5,this.setTeeth()),this.x.sound.play("crank-touch")}drag(t){if(this.going)return;const e=this.hub(),i=h=>h>Math.PI?h-pe:h<-Math.PI?h+pe:h,n=this.way,r=t.x-n.x,a=t.y-n.y;if(Math.hypot(r,a)>7){const h=Math.atan2(a,r),u=n.dir===null?0:i(h-n.dir);Math.abs(u)<2&&(n.loop+=u),n.dir=h,n.x=t.x,n.y=t.y,n.mx+=t.x,n.my+=t.y,n.n++}!n.off&&Math.abs(n.loop)>pe*.7&&Math.abs(this.sum)<pe*.3&&(n.off=[n.mx/n.n-e[0],n.my/n.n-e[1]],this.a0=null,this.sum=n.loop,this.all=Math.max(this.all,Math.abs(n.loop)));const o=t.x-e[0]-(n.off?.[0]??0),l=t.y-e[1]-(n.off?.[1]??0);if(Math.hypot(o,l)<9)return;const c=Math.atan2(l,o);if(this.a0!==null){const h=bt(i(c-this.a0),-1.6,1.6);this.turn(h),this.v=se(this.v,h/Math.max(t.t,.004),12,t.t)}this.a0=c,(this.sum>pe*(this.tries>=2?.45:1.35)||this.all>pe*3)&&this.go()}go(){this.going||(this.going=!0,this.held=!1,this.script=0,this.v=bt(Math.abs(this.v),3.4,7),this.x.begin(this,1.5))}drop(){this.held=!1,!this.going&&this.all>.3&&this.tries++}auto(){this.sum=this.all=0,this.script=1.5,this.held=!1}hint(){this.hintT=0}turn(t){this.ang+=t,this.sum+=t,this.all+=Math.abs(t);const e=this.last_/pe*32,i=this.ang/pe*32;if(this.last_=this.ang,this.pinH<.3)return;const n=Math.min(e,i),r=Math.max(e,i);for(const a of ur){const o=Math.ceil((n-a.step)/zn),l=a.step+o*zn;l>=n&&l<r&&l!==n-1&&(a.lane!==ds&&a.lane*7%29/29<this.used?this.x.sound.play("tine-broken"):(this.x.sound.play("tine",{k:ml(a.lane),g:.8+.3*Math.min(1,Math.abs(this.v)/6)}),this.bend[a.lane]=t>0?.075:-.075))}}pose_(){this.crank.rotation.y=-this.ang-.9,this.drum.rotation.x=-(this.ang/pe)*32*dl,this.wheels[0].rotation.x=this.ang*.4,this.wheels[1].rotation.x=-this.ang*.78}tick(t,e){this.script>0&&(this.script+=t*4,this.v=6.2,this.sum>pe*.8&&this.go()),this.held||((this.going||Math.abs(this.v)>.02)&&this.turn(this.v*t),this.v=se(this.v,0,this.going?.25:this.script>0?0:2.6,t)),this.hintT<1.4&&(this.hintT+=t,this.turn(Math.sin(bt(this.hintT/1.4)*Math.PI)*6*t)),this.pose_();let i=!1;for(let n=0;n<fs;n++)Math.abs(this.bend[n])>4e-4&&(this.bend[n]*=Math.exp(-9*t),this.bend[n]*=Math.random()<.5?-1:1,i=!0);i&&this.setTeeth(),this.close>.02&&!this.held&&!this.going&&(this.crank.rotation.y+=Math.sin(e*5)*.05*this.close)}enter(t){this.printed(!1),this.proj.u.uPC.value=3,this.setPins(1-J(.35,.72,t))}printed(t){this.proj.group=t?this.drum:this.body,this.proj.u.uPFar.value=t?21.15:1e9}leave(t,e){if(!e)return;t===0&&(this.proj.u.uPC.value=0,this.going=!1,this.v=0,this.used=1,this.bits.count=16,this.bits.visible=!0,this.setPins(0),this.setTeeth(),this.note=0,this.printed(!0));const i=J(.12,.92,t);this.ang=this.last_=i*(zn/32)*pe,this.v=0,this.proj.show(null,1,J(.1,.65,t)*.7,.8),t>.24+this.note*.2&&this.note<3&&(this.note++,this.x.sound.play("tine",{k:ml(ds)-(this.note===2?12:0),g:.7})),t>=1&&(this.ang=this.last_=0)}note=0;rideOut(t,e,i){const n=o=>{o.aspect=void 0;const l=this.world(o);return l.focus=l.eye.distanceTo(l.at),l},r=this.shown(re([25,3.5,17],[3.5,-2.2,0],36),1),a=this.shown(re([26,15,25],[3,-4,0],36),1);return r.ap=.25,a.ap=.5,this.x.stage.through([[0,e],[.1,e],[.44,n(r)],[.68,n(a)],[1,i]],t)}bake(t){this.printed(!0),this.proj.aim(this.last),this.proj.show(t,1,.7,.8)}shown(t,e){const i=this.x.stage.w/this.x.stage.h,n=Math.max(1,e*1.25/i);return t.eye.sub(t.at).multiplyScalar(n).add(t.at),t}rideIn(t,e,i){const n=l=>{l.aspect=void 0;const c=this.world(l);return c.focus=c.eye.distanceTo(c.at),c},r=(l,c,h,u,f,d)=>n({...re([h,Math.sin(l)*c,Math.cos(l)*c],[h*.92,Math.sin(l+u)*f,Math.cos(l+u)*f],d,[0,Math.cos(l),-Math.sin(l)]),ap:.25}),a=r(.3,17.5,3.4,.35,5.6,40),o=r(1.12,11.4,3.8,.42,6.6,42);return this.x.stage.through([[0,e],[.4,a],[.72,o],[1,i]],t)}quick=1.7;stay=.3;sounds=["crank","tine"];sheet=new Ji({nx:24,ny:96,head:"uniform mat4 uB; uniform float ph;",u:{uB:{value:new Kt},ph:{value:0}},vert:"float m_=smoothstep(0.,.17,k),b_=max(smoothstep(.07,.30,k),.01)/7.09,s_=(v.y-.5)*10.07,tc_=1.72+ph; vec2 n_=vec2(sin(tc_),cos(tc_)),u_=vec2(cos(tc_),-sin(tc_)); vec2 c_=n_*(7.09+(cos(b_*s_)-1.)/b_)+u_*sin(b_*s_)/b_; vec3 q_=(uB*vec4((v.x-.5)*17.4,c_.x,c_.y,1.)).xyz; P=mix(P,q_,m_);",frag:"float th_=1.72+(v.y-.5)*1.42+ph; float m_=smoothstep(.05,.34,k); vec3 l_=vec3(0.,.8,.6); float f_=max(0.,dot(vec3(0.,sin(th_),cos(th_)),l_)); float shine_=pow(max(0.,cos(th_-1.02)),60.); float ln_=abs(fract((v.x-.5)*17.4/.52+.5)-.5)*.52; c=mix(c,c*(.16+.95*f_)*(1.-.4*smoothstep(.03,.008,ln_))+vec3(1.,.9,.8)*shine_*.20,m_); if(th_>4.4) discard;"});flee(t,e,i,n){const r=this.sheet;if(t===0&&(r.mesh.parent||this.x.stage.scene.add(r.mesh),this.proj.u.uPC.value=0,this.printed(!1),this.set(this.used),this.v=0,r.lay(this.x.stage,Math.max(1.4,this.x.stage.pose.eye.distanceTo(this.x.stage.pose.at)*.5),n),r.show(i),this.setPins(0)),t>=1){r.show(null),this.setPins(1),this.v=.9;return}r.u.k.value=t,r.front(t<.19),r.u.uB.value.copy(this.body.matrixWorld);const a=3.9*J(.12,.78,t),o=a-r.u.ph.value;r.u.ph.value=t===0?0:a,this.setPins(J(.25,.5,t)),t>0&&(this.v=e?bt(o*zn/32/e,0,26):0,this.turn(o*zn/32),this.v=0)}lamplight(){return 1}road(t,e,i){const n=o=>{o.aspect=void 0;const l=this.world(o);return l.focus=l.eye.distanceTo(l.at),l},r=n({...this.shown(re([1.2,21,1.5],[1,5.5,-.6],40,[0,.1,-1]),.8),ap:.1}),a=n({...this.shown(re([1.8,13,25],[1.6,-.5,1],38,[0,1,-.35]),1),ap:.35});return this.x.stage.through([[0,e],[.32,r],[.64,a],[1,i]],t)}alive=!0;under(t){t?this.setPins(Math.min(1,this.pinH+t*1.2)):this.setPins(1),this.ang+=t*.95,this.last_=this.ang,this.pose_()}get stirs(){return this.held||this.script>0||this.hintT<1.5||Math.abs(this.v)>.05}}const gl=1.78,tm=1.6756,em=6.174,im=s=>{const e=Math.tan(s.fov*Math.PI/360),i=s.at.clone().sub(s.eye).normalize(),n=new R().crossVectors(i,s.up).normalize(),r=new R().crossVectors(n,i),a=4/360*2/1.098,o=38/640*2/1.098;return{eye:s.eye.clone(),at:s.eye.clone().addScaledVector(i.addScaledVector(n,a*e*(9/16)).addScaledVector(r,o*e),18),up:s.up.clone(),fov:2*Math.atan(e/1.098)*180/Math.PI,aspect:9/16}};class nm extends Fi{id="orbit-match";crash="wood";size=new We(new R(-3.1,0,-6.4),new R(3.1,9.6,3.2));near={eye:[.16,.62,1],at:[0,2.35,-.4],w:6.6,h:8.2};wallCam=re([.2916,tm,em],[0,4.7512,-12.384],45.14,[0,1,0],9/16);first=im(this.wallCam);last;man=new ce;ball=new ce;paint=new Yn(this.body);tilt=0;tv=0;shot=!1;pull=0;bp=new R(0,.34,-1.3);bv=new R;roll=0;hintT=9;script=0;inT=null;outT=null;hop=0;held2=0;spot=new R(-.255,0,-.53);clean=0;endAt=new R;endS=1;away=0;async build(){const{body:t,paint:e}=this;t.scale.setScalar(gl),t.position.y=.5,this.inT=await this.x.tex("pitch-in"),this.inT.colorSpace="",e.u.uPC.value=1,e.aim(this.wallCam),e.show(this.inT,1,1,0);const i=[-.3,0,6],n=[-1.6-i[0],4.4,17.4-i[2]],r=[0-i[0],4.1,-9-i[2]];{const v=re([n[0],n[1],n[2]],[r[0],r[1],r[2]],46,[0,1,0],.5625),y=new Ue(46,9/16,.1,100);y.position.copy(v.eye),y.lookAt(v.at),y.updateMatrixWorld();const w=new R(0,0,0).applyMatrix4(y.matrixWorldInverse),M=new Ue(45.14,9/16,.1,100);M.position.copy(this.wallCam.eye),M.lookAt(this.wallCam.at),M.updateMatrixWorld();const E=w.clone().applyQuaternion(M.quaternion),C=this.wallCam.eye.y/-E.y;this.endAt.copy(this.wallCam.eye).addScaledVector(E,C),this.endAt.y=0,this.endS=C*.98}this.last=this.wallCam;const a=vt({color:"#12592f",roughness:1,worn:2.2,proj:e}),o=vt({color:"#0a1512",roughness:.85,worn:.3,proj:e,side:2}),l=vt({color:"#9a6334",roughness:.55,worn:.4}),c=vt({color:"#3a2212",roughness:.6,worn:.4}),h=new Ee(5.8,9.2,24,40);h.rotateX(-Math.PI/2),h.translate(0,0,-1.6);const u=h.attributes.position;for(let v=0;v<u.count;v++){const y=u.getZ(v);u.setY(v,y<-1.9?.8*J(-1.9,-6.6,y)*((-1.9-y)/4.3)**.2:0)}h.computeVertexNormals(),K(h,a,t,0,.002,0,!1),K(new Ee(5.8,9.2),o,t,0,4.7,-6.1),K(Ce(6.1,9.5,.2,.05),c,t,0,4.75,-6.24),K(Ce(6.1,.28,9.4,.06),l,t,0,-.145,-1.6);for(const v of[-1,1])K(Ce(.16,.42,9.3,.05),l,t,v*2.97,.1,-1.6);const f=new Zn;f.moveTo(0,0),f.lineTo(0,7),f.quadraticCurveTo(.35,1.6,2.4,0);for(const v of[-1,1]){const y=new dn(f,{depth:.12,bevelEnabled:!1});y.rotateY(-Math.PI/2),K(y,l,t,v*2.93+.06,.1,-6.05)}const d=vt({color:"#b07a45",roughness:.42,clearcoat:.3,clearcoatRoughness:.4,worn:.25,proj:this.proj}),g=vt({color:"#a30c14",roughness:.36,clearcoat:.5,clearcoatRoughness:.25,worn:.2,proj:this.proj}),x=vt({color:"#d9d6cf",roughness:.42,clearcoat:.3,worn:.2,proj:this.proj}),m=this.man;K(hi([[0,0],[.245,0],[.262,.018],[.262,.05],[.24,.07],[.212,.13],[.19,.2],[.165,.28],[.175,.36],[.2,.46]],40),d,m),K(hi([[0,.425],[.29,.425],[.305,.435],[.325,.47],[.332,.5],[.322,.6],[.302,.7]],40),x,m),K(hi([[.26,.68],[.312,.684],[.322,.74],[.338,.86],[.357,.96],[.37,1.06],[.372,1.14],[.355,1.2],[.33,1.25],[.24,1.32],[.13,1.355],[.09,1.38]],40),g,m);for(const v of[-1,1]){const y=new Oa(.095,.36,6,14);y.rotateZ(v*.32),y.translate(v*.41,1,0),K(y,g,m),K(new li(.088,14,10),d,m,v*.5,.735,0)}K(new we(.12,.12,.12,20),d,m,0,1.38,0);const p=new li(.29,40,28);p.scale(.985,1.03,.985),K(p,d,m,0,1.665,0),t.add(m),m.scale.setScalar(1);const _=vt({color:"#ffffff",roughness:.4,clearcoat:.4,proj:this.proj,key:"ball",more:v=>{v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=normalize(position);`);const y=(1+Math.sqrt(5))/2,w=Math.hypot(1,y),M=[];for(const E of[-1,1])for(const C of[-1,1])for(const b of[[0,E,C*y],[E,C*y,0],[C*y,0,E]])M.push(`vec3(${b.map(S=>(S/w).toFixed(5)).join(",")})`);v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <map_fragment>",`#include <map_fragment>
 { vec3 o_=normalize(vO); float m1=-1.,m2=-1.; ${M.map(E=>`{ float d_=dot(o_,${E}); if(d_>m1){m2=m1;m1=d_;} else if(d_>m2) m2=d_; }`).join(" ")} float pz_=smoothstep(.925,.935,m1); float se_=smoothstep(.012,.004,m1-m2)*(1.-pz_); diffuseColor.rgb=mix(vec3(.80),vec3(.018),max(pz_,se_*.75)); }`)}});K(new Jn(.34,6),_,this.ball),t.add(this.ball),this.ball.rotation.set(.5,.3,.2),this.buildGoal(),this.turf=new Hn(new Ga(.055),vt({color:"#1c7a3e",roughness:1}),14),this.turf.frustumCulled=!1,this.turf.castShadow=!0,t.add(this.turf),this.fling(0),this.set(0)}async second(){this.outT||(this.outT=await this.x.tex("pitch-out"),this.outT.colorSpace="")}wear(t){t&&this.outT?(this.paint.aim(this.last),this.paint.show(this.outT,1,1,0)):(this.paint.aim(this.wallCam),this.paint.show(this.inT,1,1,0))}set(t){this.used=t,this.man.visible=this.ball.visible=!0,this.small=1,this.shot=!1,this.tilt=0,this.tv=0,this.bv.set(0,0,0);const e=t>=.98;e?this.second().then(()=>{this.used>=.98&&this.wear(!0)}):this.wear(!1),this.bp.set(e?2.05:t>0?rt(.5,1.8,t):0,.34,e?1.9:t>0?rt(-2,1,t):-1.3),this.rise=0,this.clean=0,this.away=0,this.pose()}update(){this.paint.update()}small=1;pose(){this.man.position.lerpVectors(this.spot,this.endAt,this.away),this.man.position.y=this.hop,this.man.scale.setScalar(rt(1,this.endS,this.away)),this.ball.scale.setScalar(rt(1,.42,this.away)*this.small),this.man.rotation.x=-this.tilt,this.ball.position.copy(this.bp);const t=this.squash;t>.01&&(this.ball.scale.x*=1+.2*t,this.ball.scale.y*=1+.2*t,this.ball.scale.z*=1-.36*t)}grab(){this.shot||(this.held=!0,this.pull=0,this.bv.set(0,0,0),this.used>0&&(this.bp.set(0,.34,-1.3),this.x.sound.play("ball-weak")),this.x.sound.play("man-touch"))}drag(t){if(this.shot)return;const e=bt(Math.max(t.dy,Math.abs(t.dx)*.7,-t.dy*.7)/130),i=this.pull;this.pull=e,Math.floor(e*8)!==Math.floor(i*8)&&this.x.sound.play("man-creak",{k:e})}drop(){if(!this.held||(this.held=!1,this.shot))return;const t=this.pull;t<.06||(t>.5||this.tries>=2?this.shoot():(this.tries++,this.tv=6*t,this.weak=t))}weak=0;shoot(){this.shot||(this.shot=!0,this.script=0,this.hit=!1,this.x.begin(this,1.15))}auto(){this.grab(),this.script=.001}hint(){this.hintT=0}tick(t,e){if(this.script>0&&(this.script+=t,this.pull=J(0,.5,this.script),this.script>.62&&(this.held=!1,this.shoot())),this.hintT<1.1){this.hintT+=t;const i=this.hintT;this.tilt=-.55*Math.sin(bt(i/.7)*Math.PI)+.3*Math.sin(bt((i-.7)/.4)*Math.PI)}else this.shot||(this.held||this.script>0?this.tilt=se(this.tilt,-.72*this.pull,18,t):(this.tv+=(-this.tilt*260-this.tv*8)*t,this.tilt+=this.tv*t,this.weak&&this.tilt>.02&&(this.weak=0,this.x.sound.play("ball-weak"),this.bv.set(.5,0,-2.6)),this.tilt+=this.close*.0016*Math.sin(e*6)));if(this.bv.lengthSq()>.001){this.bp.addScaledVector(this.bv,t),this.roll+=this.bv.length()*t*3,this.bp.z<-3.4&&this.bv.z<0&&(this.bv.z=1.7,this.x.sound.play("ball-weak",{g:.6})),this.bv.multiplyScalar(Math.exp(-.55*t));const i=new R(0,.34,-1.3).sub(this.bp);this.bv.z>0&&i.z<.1&&!this.shot&&(this.bp.set(se(this.bp.x,0,5,t),.34,se(this.bp.z,-1.3,5,t)),this.bv.multiplyScalar(Math.exp(-5*t)))}this.ball.rotation.x=.5-this.roll,this.pose()}enter(t,e){const i=-.72*Math.max(.6,this.pull),n=.17;this.bv.set(0,0,0),t===0&&(this.roll=0),this.tilt=t<n?rt(i,.34,(t/n)**2.4):.34*Math.cos((t-n)*9)*Math.exp(-(t-n)*4),this.hop=t<n?.05*(t/n):.05+.42*Math.sin(Math.PI*bt((t-n)/.42))*(t<n+.42?1:0),this.jolt=t<n?0:Math.exp(-(t-n)*17),this.squash=t<n?0:Math.exp(-(t-n)*24),this.fling(e),t>=n&&!this.hit&&(this.hit=!0,this.x.sound.play("ball-kick"),this.clods.forEach(p=>{const _=Math.random()*pe,v=1.4+Math.random()*2.6;p.p.set(-.02+Math.cos(_)*.12,.05,-1.12+Math.sin(_)*.1),p.v.set(Math.cos(_)*v*.7,2+Math.random()*3.4,-1.2-Math.random()*2.4+Math.sin(_)*v*.4),p.l=.7}));const r=bt((t-n)/(1-n)),a=new R(0,.34,-1.3),o=this.first,l=o.at.clone().sub(o.eye).normalize(),c=new R().crossVectors(l,new R(0,1,0)).normalize(),h=new R().crossVectors(c,l),u=Math.tan(o.fov*Math.PI/360),f=11.2,d=.094*u*(9/16)*f/.34,g=o.eye.clone().addScaledVector(l,f).addScaledVector(c,(.494-.5)*2*u*(9/16)*f).addScaledVector(h,(.5-.306)*2*u*f),x=1-(1-r)**1.7;this.bp.lerpVectors(a,g,x),this.bp.y+=Math.sin(Math.PI*r)*.35,this.small=rt(1,d,x),r>0&&(this.roll+=e*26);const m=this.upright?0:J(.5,.62,t)*(1+.14*Math.sin(bt((t-.62)/.2)*Math.PI));m>.02&&this.rise<=.02&&this.x.sound.play("goal-up"),this.rise=m,this.stand(),this.pose(),t>=1&&(this.hop=this.jolt=this.squash=0,this.man.visible=this.ball.visible=!1)}hit=!1;squash=0;clods=Array.from({length:14},()=>({p:new R,v:new R,l:0}));turf;o=new ye;fling(t){this.clods.forEach((e,i)=>{e.l>0&&(e.l-=t,e.v.y-=13*t,e.p.addScaledVector(e.v,t),e.p.y<.03&&(e.p.y=.03,e.v.set(0,0,0))),this.o.position.copy(e.p),this.o.rotation.set(i+e.l*14,i*2,e.l*9),this.o.scale.setScalar(e.l>0?bt(e.l*6)*(.6+i%4*.3):0),this.o.updateMatrix(),this.turf.setMatrixAt(i,this.o.matrix)}),this.turf.instanceMatrix.needsUpdate=!0,this.turf.visible=this.clods.some(e=>e.l>0)}upright=!1;rise=0;posts=new ce;buildGoal(){const t=vt({color:"#e9e6dd",roughness:.38,clearcoat:.5,clearcoatRoughness:.3,worn:.2}),e=this.wallCam,i=e.at.clone().sub(e.eye).normalize(),n=7.15,r=2*n*Math.tan(45.14*Math.PI/360),a=r*9/16,o=.13,l=this.posts;l.position.copy(e.eye).addScaledVector(i,n),l.quaternion.setFromRotationMatrix(new Kt().lookAt(e.eye,e.at,new R(0,1,0)));for(const f of[-1,1]){K(new we(o,o,r+o*2+.4,28),t,l,f*(a/2+o),-.2+o,0);const d=hi([[o+.14,0],[o+.14,.07],[o+.03,.12],[o,.12]],28);K(d,vt({color:"#9a6334",roughness:.55,worn:.4}),l,f*(a/2+o),-r/2-.02,0)}const c=new we(o,o,a+o*4,28);c.rotateZ(Math.PI/2),K(c,t,l,0,r/2+o,0);const h=new Ps({color:"#cfd6cf",transparent:!0,opacity:.5,side:2}),u=(f,d)=>{const g=new R(...f),x=new R(...d),m=new we(.012,.012,g.distanceTo(x),5),p=new Re(m,h);p.position.copy(g).lerp(x,.5),p.quaternion.setFromUnitVectors(new R(0,1,0),x.clone().sub(g).normalize()),l.add(p)};for(const f of[-1,1]){const d=f*(a/2+o*2),g=13,x=5,m=(p,_)=>{const v=p/g,y=_/x;return[d+f*(.95*y)*(1-.35*v),-r/2+r*v*(1-.1*y*y)-.1*Math.sin(Math.PI*y)*v,-2.6*y]};for(let p=0;p<=g;p++)for(let _=0;_<x;_++)u(m(p,_),m(p,_+1));for(let p=1;p<=x;p++)for(let _=0;_<g;_++)u(m(_,p),m(_+1,p))}this.tall_=r,this.body.add(l),this.home_=l.position.clone(),this.stand()}tall_=6;home_=new R;stand(){const t=this.posts;t.visible=this.rise>.01,t.position.copy(this.home_).addScaledVector(new R(0,1,0).applyQuaternion(t.quaternion),-(1-this.rise)*(this.tall_+.6))}bed(t){if(!t)return null;const e=re([0,7.6,.2],[0,0,0],50);return e.aspect=void 0,e.ap=0,e}under(){this.paint.show(null,0),this.man.visible=this.ball.visible=!1}quick=1.8;stay=0;lamplight(){return 1}sounds=["ball","goal","man"];sheet=new Ji({nx:1,ny:1});lens=new R;ahead=new R;beats=0;flee(t,e,i,n){const r=this.sheet;if(t===0){r.mesh.parent||this.x.stage.scene.add(r.mesh),this.shot=!1,this.tilt=this.tv=this.pull=this.hop=this.away=0,this.bv.set(0,0,0),r.lay(this.x.stage,7.15*gl,n),r.show(i),this.beats=0,this.man.visible=!1,this.ball.visible=!0,this.small=1,this.wear(!1),this.upright||this.paint.show(null,0);const h=this.x.stage.pose;this.lens.copy(this.body.worldToLocal(h.eye.clone())),this.ahead.copy(h.at).sub(h.eye).normalize().transformDirection(this.body.matrixWorld.clone().invert())}const a=.27,o=this.lens.clone().addScaledVector(this.ahead,7.6),l=this.lens.clone().addScaledVector(this.ahead,.5),c=new R(.02,.34,-1.24);if(t<a){const h=t/a;this.bp.lerpVectors(o,l,1-(1-h**2.2)),this.bp.y+=.5*Math.sin(Math.PI*h)*(1-h),this.roll=h*9}else{r.mesh.visible&&(r.show(null),this.wear(!1)),this.man.visible=!0;const h=bt((t-a)/.46),u=l,f=new R(.75,.34,1.5),d=new R(.42,.34,.1),g=h<.34?[u,f,h/.34,.4]:h<.68?[f,d,(h-.34)/.34,.75]:[d,c,(h-.68)/.32,0];this.bp.lerpVectors(g[0],g[1],h<.34?g[2]**.8:g[2]),this.bp.y=h<.34?rt(u.y,.34,g[2]**2)+.2*Math.sin(Math.PI*g[2]):.34+g[3]*4*g[2]*(1-g[2]),this.roll=9-h*16;for(const[x,m]of[[1,.34],[2,.68],[3,1]])h>=m&&this.beats<x&&(this.beats=x,x<3?this.x.sound.play("ball-bounce",{k:1/x,g:1.2-x*.25}):(this.x.sound.play("ball-stopped"),this.tv=-3.4));h>.7&&h<1&&(this.tilt=se(this.tilt,.2,14,e)),this.x.stage.lens.ap=0}this.rise=Math.min(this.rise,1-J(.34,.6,t)),this.stand(),this.pose(),t>=1&&r.show(null)}road(t,e,i){const n=this.upright,r=(l,c,h)=>{const u=re(l,c,h);u.aspect=void 0;const f=this.world(u);return f.focus=f.eye.distanceTo(f.at),f.ap=.2,f},a={...e,eye:e.eye.clone().addScaledVector(e.at.clone().sub(e.eye).normalize(),-1.6).add(new R(0,.7,0))},o=n?r([.5,7.4,11.5],[0,1.2,-1.2],40):r([1.6,5.6,10.5],[0,1.4,-1.6],40);return this.x.stage.through([[0,e],[.25,e],[.34,a],[.68,o],[1,i]],t)}get stirs(){return this.bv.lengthSq()>.001||this.hintT<1.2||Math.abs(this.tv)>.02}leave(t,e){t===0&&(this.man.visible=this.ball.visible=!0,this.small=1,this.shot=!1,this.tilt=this.tv=0,e?(this.used=1,this.wear(!0)):this.wear(!1),this.pull=0,this.rise=e&&!this.upright?1:0),this.rise=Math.min(this.rise,1-J(.08,.3,t)),this.stand(),this.away=e?1-J(.22,.75,t):0,this.hop=e&&t>.286?.35*Math.abs(Math.sin(t*11))*(1-t):0;const i=bt((t-.1)/.8);if(e){this.bp.set(rt(.35,2.05,i),t<.1?-2:.34+1.5*Math.abs(Math.sin(i*8.6))*(1-i)**1.4,rt(-5.6,1.9,i)),this.roll=-i*24;for(const n of[.365,.73])i>=n&&this.lastU<n&&this.x.sound.play("ball-bounce",{k:1-n,g:1.1-n});this.lastU=i}this.pose()}lastU=0;prepare(){return this.second()}}const ai=8.7,Ri=3.25,th=.36,Ai=th/13,Je=2.42,ii=7.22,Nn=10.2,On=-6.6,qi=12.6,_l=`vec3 groove_(float r,float a){ float t=(${ai.toFixed(2)}-r)/${(ai-Ri).toFixed(2)}; vec3 c=mix(vec3(.62,.085,.03),vec3(.60,.02,.035),smoothstep(.0,.25,t)); c=mix(c,vec3(.55,.012,.12),smoothstep(.28,.46,t)); c=mix(c,vec3(.012,.33,.36),smoothstep(.50,.60,t)); c=mix(c,vec3(.02,.17,.52),smoothstep(.70,.84,t)); return mix(c,vec3(.13,.06,.46),smoothstep(.86,1.,t)); }`;class sm extends Fi{id="one-turn";crash="wood";size=new We(new R(-10,0,-9.4),new R(13.4,4.4,10));near={eye:[.12,1.02,1],at:[1.4,1.5,.2],w:25,h:19.5};first=re([0,0,0],[0,0,1],40);last=re([0,0,0],[0,0,1],40);disc=new ce;arm=new ce;lift=new ce;yaw=0;yawTo=0;h=1;hTo=1;hV=0;spin=0;speed=1;going=!1;patch;gem;ground=new Yn(this.body);near_={uNear:{value:0}};hole={uHole:{value:new ae(0,0,0,0)}};land=0;hintT=9;script=0;away=0;tick_=0;grain;skid=0;lamp=Ci("#ffdf9a",.35);restYaw=0;yawAt(t){const e=Math.hypot(Nn,On),i=Math.acos(bt((e*e+qi*qi-t*t)/(2*e*qi),-1,1));return Math.atan2(-Nn,-On)-i}tip(t){return new R(Nn+Math.sin(t)*qi,0,On+Math.cos(t)*qi)}build(){this.body.scale.setScalar(.9);const{proj:t,body:e}=this,i=vt({color:"#b9ab8d",roughness:.62,worn:.8}),n=vt({color:"#110e0c",roughness:.45,worn:.3}),r=vt({color:"#b9bbc0",metalness:1,roughness:.22,worn:.12});vt({color:"#b98a45",metalness:1,roughness:.3,worn:.3}),K(Ce(23.4,1.7,19.2,.5),i,e,1.7,.95,.3),K(Ce(23.6,.34,19.4,.12),vt({color:"#4c2413",roughness:.5,worn:.5}),e,1.7,.2,.3),K(new we(9,9,.36,96),n,e,0,1.98,0),K(new Sr(9,.09,10,120).rotateX(Math.PI/2),r,e,0,2.12,0);const a=vt({color:"#ffffff",roughness:.27,metalness:0,clearcoat:.55,clearcoatRoughness:.22,envMapIntensity:1.25,proj:t,key:"vinyl",more:U=>{Object.assign(U.uniforms,this.hole),U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO; uniform vec4 uHole; uniform mat3 normalMatrix; ${_l} vec2 gH(vec2 p){ float r=length(p),a=atan(p.y,p.x); float w=.020*sin(a*61.+r*9.)+.014*sin(a*137.-r*17.)+.010*sin(a*23.+r*31.); return vec2((${ai.toFixed(2)}-r+w)/${th.toFixed(3)},r); }`).replace("#include <map_fragment>",`#include <map_fragment>
        if(uHole.w>0.){ vec2 h_=vWP.xz-uHole.xy; float hr_=length(h_)/uHole.w,ha_=mod(uHole.z-atan(h_.y,h_.x)+3.14159,6.28319)-3.14159; if(hr_>6.2&&hr_<8.69&&ha_>-.425&&ha_<1.13) discard; } vec2 g_=gH(vO.xz); float f_=fract(g_.x)-.5; float inR=smoothstep(${Ri.toFixed(2)},${(Ri+.05).toFixed(2)},g_.y)*smoothstep(${ai.toFixed(2)},${(ai-.06).toFixed(2)},g_.y); float v_=smoothstep(.5,.08,abs(f_)); diffuseColor.rgb=mix(vec3(.02),groove_(g_.y,0.)*(.22+.95*v_),inR);`).replace("#include <normal_fragment_maps>","{ vec2 d_=normalize(vO.xz+1e-5); float k_=cos((fract(gH(vO.xz).x)-.5)*6.2832*.5)*sign(fract(gH(vO.xz).x)-.5)*-1.; float fw_=fwidth(gH(vO.xz).x); float s_=sin((fract(gH(vO.xz).x)-.5)*6.2832)*.62*(1.-smoothstep(.35,1.2,fw_)); vec2 t_=vec2(-d_.y,d_.x); float wv_=.22*sin(atan(vO.z,vO.x)*137.+vO.x*3.)*(1.-smoothstep(.02,.09,fwidth(atan(abs(vO.z),abs(vO.x))*1.))); vec3 n_=normalize(vec3(d_.x*s_+t_.x*wv_*.4,1.,d_.y*s_+t_.y*wv_*.4)); normal=normalize(normalMatrix*n_); }").replace("#include <clearcoat_normal_fragment_begin>","vec3 clearcoatNormal=normal;")}}),o=new Mr(2.6,ai,160,1);o.rotateX(-Math.PI/2),K(o,a,this.disc,0,0,0,!1),K(hi([[ai,0],[ai+.05,-.07],[ai,-.14]],160),n,this.disc);const l=je(768,768,U=>{U.beginPath(),U.arc(384,384,384,0,pe),U.clip(),U.fillStyle="#e2d4b2",U.fillRect(0,0,768,384),U.fillStyle="#a51518",U.fillRect(0,384,768,384),U.textAlign="center",U.fillStyle="#a51518",U.font='500 142px "Films Record"',U.fillText("One Turn",384,250),U.fillStyle="#e2d4b2",U.font='400 46px "Films Record"',U.fillText("one bar per turn",384,590),U.fillStyle="#7d2a20",U.font='400 36px "Films Record"',U.fillText("33⅓ rpm",384,330),U.strokeStyle="rgba(0,0,0,.16)",U.lineWidth=3,U.beginPath(),U.arc(384,384,98,0,pe),U.stroke();for(let k=0;k<900;k++)U.fillStyle=`rgba(60,30,10,${Math.random()*.07})`,U.fillRect(Math.random()*768,Math.random()*768,3+Math.random()*16,2)}),c=new xr(2.72,72);c.rotateX(-Math.PI/2),K(c,vt({map:l,roughness:.75,worn:.2,proj:t}),this.disc,0,.012,0,!1),this.disc.position.y=Je-.02,e.add(this.disc),K(hi([[0,.5],[.1,.46],[.14,.3],[.14,0]],20),r,e,0,Je-.05,0);const h=new ce;h.position.set(Nn,0,On),e.add(h),K(new we(1.35,1.5,.5,40),r,h,0,2.05,0),K(new we(.62,.75,1.5,32),n,h,0,2.9,0),h.add(this.arm),this.arm.position.y=3.55,this.arm.add(this.lift);const u=new we(.19,.22,qi-1.3,20);u.rotateX(Math.PI/2),K(u,r,this.lift,0,0,(qi-1.3)/2),K(Ce(.95,.8,1.2,.15),n,this.lift,0,0,0);const f=new we(.72,.72,1.35,32);f.rotateX(Math.PI/2),K(f,r,this.lift,0,0,-1.7);const d=new ce;d.position.set(0,-.04,qi-1.5),d.rotation.y=-.18,this.lift.add(d),K(Ce(.86,.3,2.1,.1),n,d,0,0,.8),K(Ce(.66,.5,1.15,.08),vt({color:"#8d1418",roughness:.35,clearcoat:.6}),d,0,-.36,1);const g=new we(.05,.05,1,8);g.rotateZ(1.2),K(g,r,d,.66,.08,1.35);const x=new yr(.075,.42,6);x.rotateX(Math.PI),K(x,vt({color:"#d9e4ea",roughness:.05,metalness:.3,flatShading:!0}),d,0,-.78,1.46),K(new we(.2,.26,1.3,16),n,e,Nn+.4,2.4,On+6.4);const m=hi([[0,.6],[.42,.6],[.5,.56],[.56,.46],[.6,.16],[.7,.12],[.74,0]],40),p=vt({color:"#e3c48c",metalness:.55,roughness:.42,worn:.25,emissive:"#6b4a22",emissiveIntensity:.22});for(const U of[7.4,5.2]){const k=K(m,p,e,11,1.78,U);K(Ce(.09,.05,.4,.01),n,k,0,.61,-.18,!1),k.rotation.y=U>6?.7:-.5}this.restYaw=.03,this.yaw=this.yawTo=this.restYaw,this.aim();const _=190,v=120,y=new Ee(1,1,_,v),w=y.attributes.position,M=new Float32Array(w.count*3),E=this.tip(this.yawAt(ii)),C=Math.atan2(E.z,E.x),b=(U,k)=>{const q=ii-U*Ai,Y=C-k*Ai/ii;return[Math.cos(Y)*q,Math.sin(Y)*q]};for(let U=0;U<w.count;U++){const k=w.getX(U)+.5,q=w.getY(U)+.5,Y=-53+k*90,G=q<.18?-112+q/.18*78:-34+((q-.18)/.82)**2*330,ft=J(-108,-62,G)*(1-J(215,294,G)),yt=Y+.9*(Qt(G*.35,Math.round(Y/13))-.5)*2.2+1.2*(Qt(G*.11+9,Math.round(Y/13)+4)-.5),wt=Math.abs(((yt/13+.5)%1+1)%1-.5)*13,Vt=-8*(1-J(1,4.9,wt))+.5*(Qt(Y*.9,G*.5)-.5),[te,he]=b(Y,G);w.setXYZ(U,te,Je+Vt*Ai*ft,he);const Jt=rt(.45+.75*J(-8,0,Vt),.35+.65*J(-8,0,Vt),ft),$=rt(1,.7+.6*Qt(Y*1.6,G*.8),ft);M.set([.5*Jt*$,.07*Jt*$*(.7+.6*Jt),.028*Jt*$],U*3)}y.setAttribute("color",new ke(M,3)),y.computeVertexNormals(),this.patch=K(y,vt({vertexColors:!0,roughness:.66,proj:this.ground,side:2,key:"land",more:U=>{Object.assign(U.uniforms,this.near_),U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO; uniform float uNear; ${_l} float hs_(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5); } float vn_(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hs_(i),hs_(i+vec2(1,0)),f.x),mix(hs_(i+vec2(0,1)),hs_(i+vec2(1,1)),f.x),f.y); }`).replace("#include <color_fragment>","diffuseColor.rgb*=mix(groove_(length(vO.xz),0.)*(vColor.r*2.1),vColor,uNear); { float r_=length(vO.xz),a_=atan(vO.z,vO.x)*7.2; vec2 u_=vec2(r_*34.+vO.y*60.,a_*13.); float n_=vn_(u_)*.55+vn_(u_*vec2(2.3,3.1))*.3+vn_(u_*vec2(7.,8.))*.25; float k_=smoothstep(.5,.78,n_)*vColor.r*2.; diffuseColor.rgb=mix(diffuseColor.rgb*(.62+.7*n_),vec3(.95,.40,.075)*(.5+.7*k_),k_*.62*uNear); }")}}),e,0,0,0,!1),this.patch.frustumCulled=!1,this.patch.visible=!1;const S=(U,k,q)=>{const Y=[-Math.sin(C),Math.cos(C)],G=[Math.cos(C),Math.sin(C)];return[G[0]*(ii-U*Ai)-Y[0]*q*Ai,Je+k*Ai,G[1]*(ii-U*Ai)-Y[1]*q*Ai]};this.first=re(S(-1.6,.75,-7.2),S(-3.6,1.35,1),40),this.first.late=3,this.last=re(S(-1.6,.75,-7.229),S(-3.6,1.35,1),40),this.last.late=3;const L=new Jn(1.06*Ai,0),I=[],B=[[1,.52,.05],[.95,.3,.03],[1,.72,.16],[.42,.09,.02],[.9,.42,.04],[.62,.16,.02]];for(let U=0;U<20;U++)for(let k=0;k<3;k++)I.push(...B[(U*7+2)%6]);L.setAttribute("color",new $t(I,3)),L.rotateX(.4),L.rotateZ(.5),this.gem=K(L,vt({color:"#ffffff",vertexColors:!0,roughness:.14,metalness:.05,envMapIntensity:1.6,emissive:"#e07a10",emissiveIntensity:.34,flatShading:!0,proj:t}),e,...S(-5.3,.95,0)),this.gem.scale.set(1,.86,1),this.lamp.position.copy(this.gem.position),e.add(this.lamp),this.grain=K(new Ba(.17,0),vt({color:"#e88a12",roughness:.08,emissive:"#b85a05",emissiveIntensity:.45,flatShading:!0}),e,0,0,0),this.grain.scale.set(1.2,.8,1),this.set(0)}aim(){this.arm.rotation.y=this.yaw,this.lift.rotation.x=-.085*this.h+.022}update(){const t=this.ground.u,e=this.proj.u;t.uPM.value=e.uPM.value,t.uPT.value=e.uPT.value,t.uPK.value=e.uPK.value,t.uPLit.value=e.uPLit.value,t.uPE.value=e.uPE.value,t.uPC.value=2}set(t){this.used=t,this.going=!1,this.patch.visible=!1,this.hole.uHole.value.w=0,this.gem.visible=t<.98,this.grain.visible=t>=.98,this.grain.position.set(12.6,.14,11.6),this.away=0,this.h=this.hTo=t>=.98?0:t>0?.8:1,this.yaw=this.yawTo=t>0?this.yawAt(rt(ii,Ri+.15,t)):this.restYaw,this.speed=t>=.98?0:t>0?.25:1,this.aim(),this.proj.show(null,0)}grab(){this.going||(this.held=!0,this.hTo=1.35,this.speed=1,this.x.sound.play("arm-lift"),this.used>=.98&&(this.gem.visible=!0,this.grain.visible=!1))}drag(t){if(this.going)return;const e=t.ray.at(-(t.ray.origin.y-(Je+.8))/t.ray.direction.y,new R);this.body.worldToLocal(e);const i=Math.atan2(e.x-Nn,e.z-On),n=bt(Math.hypot(t.dx,t.dy)/60),r=this.restYaw-bt(-t.dx/190,-.1,1.2)*(this.restYaw-this.yawAt(ii-1.4));this.yawTo=bt(this.leaned?rt(this.yaw,i,n):r,this.yawAt(1.4),this.restYaw+.05),this.x.sound.loop("arm-move",bt(Math.abs(t.vx)/700),bt(Math.abs(t.vx)/1600))}drop(t){if(this.held=!1,this.going)return;this.x.sound.quiet();const e=Math.hypot(this.tip(this.yaw).x,this.tip(this.yaw).z),i=Math.hypot(t.vx,t.vy);if(e>ai+1.2||Math.hypot(t.dx,t.dy)<14){this.hTo=this.used>=.98?0:this.used>0?.8:1,this.yawTo=this.used>0?this.yaw:this.restYaw,Math.hypot(t.dx,t.dy)>14&&(this.tries++,this.back=!0),this.tries>2&&this.lower();return}if(i>1e3&&this.tries<2){this.tries++,this.skid=.001,this.hTo=0,this.x.sound.play("needle-scratch");return}this.lower()}back=!1;lower(){this.going||(this.going=!0,this.script=0,this.yawTo=this.yawAt(ii),this.hTo=0,this.x.begin(this,2.1))}auto(){this.grab(),this.script=.001}hint(){this.hintT=0}tick(t,e){if(this.script>0&&(this.script+=t,this.yawTo=rt(this.restYaw,this.yawAt(ii-.6),bt(this.script/.6)),this.script>.8&&this.lower()),this.skid>0&&(this.skid+=t,this.yawTo=this.yawAt(rt(7.2,3.4,bt(this.skid/.32))),this.skid>.42&&(this.skid=0,this.hTo=1,this.yawTo=this.restYaw,this.back=!0)),this.hintT<1.5){this.hintT+=t;const n=Math.sin(bt(this.hintT/1.5)*Math.PI);this.yawTo=this.restYaw-.34*n,this.hintT>=1.5&&(this.yawTo=this.restYaw)}this.yaw=se(this.yaw,this.yawTo,this.held?16:this.skid?26:this.going?4.5:6,t),this.back&&Math.abs(this.yaw-this.restYaw)<.02&&(this.back=!1,this.x.sound.play("arm-rest"));const i=this.h;this.hV+=((this.hTo-this.h)*(this.going?60:190)-this.hV*(this.going?17:22))*t,this.h+=this.hV*t,this.h<0&&(i>.02&&this.hV<-.6&&this.x.sound.play("needle-down"),this.h=0,this.hV*=-.2),this.aim(),this.spin+=this.speed*t*pe/1.8,this.disc.rotation.y=-this.spin,this.used>=.98&&!this.held&&!this.going&&(this.speed=se(this.speed,0,.5,t)),this.h<.03&&this.speed>.3&&!this.skid&&(this.tick_+=t,this.tick_>.05&&(this.tick_=0,Math.random()<.6&&this.x.sound.play("crackle"))),this.x.sound.loop("needle-hiss",this.h<.03&&this.speed>.2&&!this.skid?1:0),this.close>.02&&!this.held&&!this.going&&!this.used&&(this.lift.rotation.x-=.014*this.close*(1+Math.sin(e*5)),this.arm.rotation.y-=.03*this.close),this.gem.rotation.y+=t*0,this.lamp.material.opacity=this.gem.visible?.16+.12*Math.sin(e*2.3):0,this.lamp.scale.setScalar(this.patch.visible?.09:.42)}enter(t){this.bk=0,this.lamp.visible=!0;const e=t>.44;this.gem.visible=this.lamp.visible=!this.again||t<.66,this.cut(e,J(.46,.7,t));const i=J(.16,.46,t);this.away=i,this.lift.rotation.x-=i*.95,this.arm.visible=t<.5,this.speed=rt(1,0,J(.2,.6,t))}cut(t,e=1){this.patch.visible=t,this.near_.uNear.value=e;const i=this.hole.uHole.value;if(!t){i.w=0;return}const n=this.body.localToWorld(new R),r=this.tip(this.yawAt(ii)),a=this.body.localToWorld(r.setY(Je));i.set(n.x,n.z,Math.atan2(a.z-n.z,a.x-n.x),.9)}leave(t,e){if(t===0){this.arm.visible=this.lamp.visible=!0,this.going=!1,e&&(this.used=1);const i=this.used;this.yaw=this.yawTo=this.yawAt(rt(ii,Ri+.15,i)),this.h=this.hTo=0,this.gem.visible=!0,this.grain.visible=!1,this.speed=0}if(this.cut(t<.62,1-J(.3,.58,t)),this.gem.visible=t<.7,this.speed=t>.62?rt(.7,.35,t):0,e&&t>.7){const i=bt((t-.7)/.28),n=this.gem.position,r=new R(12.6,.14,11.6);this.gem.visible=!1,this.grain.visible=!0,this.grain.position.lerpVectors(n,r,i),this.grain.position.y=rt(Je+.1,.14,i)+1.7*Math.sin(Math.PI*i)*(1-i*.4),this.grain.rotation.set(i*11,i*5,i*7),i>=1&&!this.fell&&(this.fell=!0,this.x.sound.play("stone-lands"))}else this.fell=!1}fell=!1;quick=1.7;stay=.5;sheet=new Ji({nx:200,ny:14,head:"uniform mat4 uB; uniform float ro,sp; uniform vec2 wh;",u:{uB:{value:new Kt},ro:{value:6},sp:{value:0},wh:{value:new it(40,22)}},vert:`float m_=smoothstep(0.,.26,k),b_=max(smoothstep(.06,.50,k),.012),c_=smoothstep(.44,.78,k); float R1_=mix(${((ai+Ri)/2).toFixed(3)},ro,c_); float L_=mix(wh.x,6.2832*R1_,b_),H_=mix(mix(wh.y,${(ai-Ri-.2).toFixed(3)},b_),.36*(1.-smoothstep(.86,.98,k)),c_); float rho_=L_/(6.2832*b_); float a_=(v.x-.5)*6.2832*b_+sp; float r_=rho_+(v.y-.5)*H_;
      vec3 q_=(uB*vec4(sin(a_)*r_,${(Je+.05).toFixed(3)}+1.2*(1.-b_),rho_*(1.-b_)-cos(a_)*r_,1.)).xyz; P=mix(P,q_,m_);`,frag:"float c_=smoothstep(.45,.8,k); c=mix(c,c*c*1.25+c*.25,c_*.6); c*=1.-.45*c_*smoothstep(.6,1.,abs(v.y-.5)*2.);"});over(){const t=re([0,30,.5],[0,Je,0],40,[0,0,-1]);t.aspect=void 0;const e=this.x.stage.w/this.x.stage.h;return t.eye.y=Je+11.4/Math.tan(20*Math.PI/180)/Math.min(1,e),t.ap=0,this.world(t)}flee(t,e,i,n){const r=this.sheet;if(t===0){r.mesh.parent||this.x.stage.scene.add(r.mesh),this.going=!1;const l=this.used;this.yaw=this.yawTo=this.yawAt(rt(ii,Ri+.15,l)),this.h=this.hTo=0,this.hV=0,this.gem.visible=!1,this.grain.visible=!1,this.arm.visible=!1,this.speed=1.3,this.rising=!1,this.cut(!1),this.proj.show(null,0),r.u.ro.value=rt(ii,Ri+.35,l),r.show(i)}if(t>=1){r.show(null),this.arm.visible=!0,this.gem.visible=this.used<.98,this.speed=.25;return}r.u.k.value=t,t>.44?r.u.sp.value=r.u.sp.value+e*this.speed*pe/1.8:r.u.sp.value=0,r.front(t<.3);const a=this.over(),o=2*a.eye.distanceTo(a.at)/.9*Math.tan(a.fov*Math.PI/360)*this.x.stage.frame.h;r.u.wh.value.set(o*16/9,o),r.lay(this.x.stage,Math.max(2,this.x.stage.pose.eye.distanceTo(this.x.stage.pose.at)),n),r.u.uB.value.copy(this.body.matrixWorld),this.arm.visible=t>.3,t>.34&&!this.rising&&(this.rising=!0,this.hTo=.9,this.x.sound.play("needle-up")),this.speed=rt(1.3,.25,J(.5,1,t))}lamplight(){return 1}rising=!1;road(t,e,i){const n=this.over();return this.x.stage.through([[0,e],[.36,n],[.6,{...n,eye:n.eye.clone().add(new R(0,-3,0))}],[1,i]],t)}alive=!0;bk=0;bed(t){const e=t?re([.4,Je+4.5,8.1],[.2,Je,6],57):re([0,Je+4.2,9],[0,Je,5.9],44);return e.aspect=void 0,e.ap=0,e}under(t){this.bk=t?this.bk+t:9;const e=this.bk;this.cut(e<1.5,1-J(.3,1.2,e)),this.gem.visible=this.lamp.visible=e<.9,this.arm.visible=this.grain.visible=!1,this.spin+=t*.36*pe/1.8*J(.4,1.6,e),this.disc.rotation.y=-this.spin}}const rm=.0258,am=690,om=560,ga=660,vl=481.25,lm=3310,hm=1230,cm=4e3,_a=660/4e3,Xi=86,xl=(s,t,e,i)=>{const n=[(s.x-t)*i,-(s.y-e)*i,s.z*i];return re(n,[n[0]+s.f[0]*100,n[1]-s.f[1]*100,n[2]+s.f[2]*100],2*Math.atan(s.th)*180/Math.PI,[s.u[0],-s.u[1],s.u[2]])};class um extends Fi{id="word-of-mouth";crash="stone";size=new We(new R(-300,-225,-Xi),new R(300,225,40));near={eye:[.1,.16,1],at:[0,0,0],w:640,h:500};first=xl({x:645.736,y:558.165,z:261.759,f:[.09971,-.04998,-.99376],u:[-.00499,-.99875,.04973],th:.32033},am,om,1);last=xl({x:2988.258,y:1274.951,z:2733.226,f:[.11688,.02,-.99294],u:[.00234,-.9998,-.01986],th:.32033},lm,hm,_a);flip=new ce;f;b;face=0;press=0;talk=!1;at=0;sand;dust=[];hintT=9;script=0;shine=0;glowT=null;want=0;async build(){const{proj:t,body:e}=this;e.scale.setScalar(rm),e.position.set(0,5,0),e.rotation.x=-.72;const i=await this.x.tex("stone-front"),n=Ui(12),r=[],a=[[-288,62],[-262,168],[-170,214],[-52,204],[40,222],[148,196],[236,206],[292,118],[270,12],[296,-92],[232,-186],[118,-216],[10,-196],[-96,-222],[-196,-190],[-282,-104],[-296,-20]];for(let v=0;v<a.length;v++){const[y,w]=a[v],[M,E]=a[(v+1)%a.length],C=Math.hypot(M-y,E-w),b=(E-w)/C,S=-(M-y)/C;for(let L=0;L<11;L++){const I=L/11,B=v*11+L,U=(Qt(B*.23,3)-.5)*15*Math.sin(Math.PI*I)**.5+(Qt(B*.71,11)-.5)*8+(n()-.5)*2.2;r.push(new it(rt(y,M,I)+b*U,rt(w,E,I)+S*U))}}const o=new dn(new Zn(r),{depth:Xi-26,steps:5,bevelEnabled:!0,bevelSize:9,bevelThickness:13,bevelOffset:-9,bevelSegments:4,curveSegments:1});o.translate(0,0,-73);const l=o.attributes.position,c=o.attributes.uv,h=-Xi/2;for(let v=0;v<l.count;v++){const y=l.getX(v),w=l.getY(v),M=l.getZ(v),E=M<-.5&&M>-Xi+.5,C=Math.atan2(w,y)*262;if(E){const b=Math.sin(Math.PI*bt(-M/Xi)),S=1+b*(.052*(Qt(C*.021+40,M*.03+7)-.62)+.034*(Qt(C*.075+9,M*.09)-.5));l.setXYZ(v,y*S,w*S,M+b*7*(Qt(C*.05,M*.05+30)-.5))}if(M<-5&&M>-Xi+5){const b=S=>Math.abs((S%2+2)%2-1);c.setXY(v,.66+.3*b(C/190),.14+.3*b(-M/145)+.1*b(C/410))}else c.setXY(v,M<h?.5-y/ga:.5+y/ga,.5+w/vl)}o.computeVertexNormals();const u=o.attributes.normal;o.clearGroups();const f=[[],[],[]];for(let v=0;v<l.count;v+=3){const y=(u.getZ(v)+u.getZ(v+1)+u.getZ(v+2))/3,w=(l.getZ(v)+l.getZ(v+1)+l.getZ(v+2))/3;f[y>.86&&w>-2?0:y<-.86&&w<-Xi+2?1:2].push(v,v+1,v+2)}let d=0;o.setIndex(f.flat()),f.forEach((v,y)=>{o.addGroup(d,v.length,y),d+=v.length}),this.f=vt({map:i,roughness:.97,color:"#e6dccb",bumpMap:i,bumpScale:1.2,proj:t}),this.b=vt({color:"#c9b48c",roughness:.97,emissive:"#ffffff",emissiveIntensity:0,proj:t});const g=vt({map:i,color:"#c4ac86",roughness:1,bumpMap:i,bumpScale:2.4}),x=K(o,this.f,this.flip);x.material=[this.f,this.b,g],x.position.z=0,e.add(this.flip);for(let v=0;v<4;v++){const y=new li(v>2?.62:.85+n()*1.1,44,30),w=y.attributes.position,M=v>2?.62:1;for(let E=0;E<w.count;E++){const C=w.getX(E)/M,b=w.getY(E)/M,S=w.getZ(E)/M;let L=1.08;for(let I=0;I<9;I++){const B=I*2.4+v,U=Math.acos(1-2*(I+.5)/9),k=C*Math.sin(U)*Math.cos(B)+b*Math.cos(U)+S*Math.sin(U)*Math.sin(B);L=Math.min(L,(.72+.1*Math.sin(I*5+v))/Math.max(.05,k))}L=Math.min(L,1.08)*(.96+.13*Qt(C*5+v*7,b*5+S*4)+.07*Qt(C*13,b*13+S*11)),w.setXYZ(E,C*M*L,b*M*L*.82,S*M*L),y.attributes.uv.setXY(E,.68+.045*(C+S*.7+1),.2+.06*(b-S*.7+1))}y.computeVertexNormals(),K(y,vt({map:i,color:"#d8c39b",roughness:1,bumpMap:i,bumpScale:1.6}),this.root,v<3?-4+v*3.6:7.4+v*.9,v<3?1:.35,v<3?-3.6:3+(v-3)*2)}const m=new xr(1,48,0,Math.PI*2),p=new Mr(.001,1,56,14),_=p.attributes.position;m.dispose();for(let v=0;v<_.count;v++){const y=_.getX(v),w=_.getY(v),M=Math.hypot(y,w),E=Math.atan2(w,y),C=1+.13*Math.sin(E*3+1)+.07*Math.sin(E*7),b=Math.max(0,1-M)**1.5;_.setXYZ(v,y*C,b*.42+.03*Math.sin(y*21)*Math.sin(w*19)*b,w*C*.72)}p.computeVertexNormals(),this.sand=K(p,vt({color:"#8d7549",roughness:1,worn:6,side:2}),this.root,1.6,.02,7.4);for(let v=0;v<9;v++){const y=Ci("#b59a6c",1);this.dust.push(y),this.root.add(y)}this.set(0)}async second(){if(this.b.map)return;const[t,e]=await Promise.all([this.x.tex("stone-back"),this.x.tex("stone-glow")]);this.glowT=e;for(const i of[t,e])i.repeat.set(ga/(cm*_a),vl/(2916.67*_a));this.b.map=t,this.b.emissiveMap=e,this.b.color.set("#e9dfcd"),this.b.needsUpdate=!0}turnTo(t){this.face=t;const e=t*Math.PI;this.flip.rotation.y=e,this.flip.position.set(0,Math.sin(e)*210,t>0?-Xi*J(.3,.7,t):0),this.flip.rotation.z=Math.sin(e)*.12}set(t){this.used=t,this.talk=!1,this.press=0,this.want=t>=.98?1:0,t>=.98&&this.second(),this.turnTo(this.want),this.sand.visible=t>0,this.sand.scale.setScalar(.7+2.3*t**.6),this.shine=0,this.proj.show(null,0)}lips(t){const e=this.root.worldToLocal(this.flip.localToWorld(new R(24,14,6)));this.dust.forEach((i,n)=>{i.userData={t:-n*.03,k:t,x:e.x,y:e.y,z:e.z,a:.2+n*.16}})}grab(){this.talk||(this.held=!0,this.at=0,this.t0=performance.now(),this.want===1&&(this.want=0,this.x.sound.play("stone-turns"),this.flipping=!0),this.x.sound.hushed(1),this.x.sound.play("stone-touch"))}flipping=!1;t0=0;drop(){this.held&&(this.held=!1,this.x.sound.hushed(0),this.x.sound.loop("stone-grit",0),!this.talk&&(this.at>=1||performance.now()-this.t0>150||this.leaned||this.tries>=1||this.flipping?this.speak():(this.tries++,this.x.sound.play("stone-puff"),this.lips(.35))))}speak(){this.talk||(this.talk=!0,this.held=this.flipping=!1,this.x.sound.hushed(0),this.x.sound.loop("stone-grit",0),this.lips(1),this.x.begin(this,1.15))}auto(){this.grab(),this.script=.001}hint(){this.hintT=0}tick(t,e){if(this.held&&(this.at=Math.min(.9,this.at+t),this.at>=.6&&this.face===this.want&&this.speak()),this.script>0&&(this.script+=t,this.script>.55&&(this.script=0,this.at=1,this.drop())),this.press=se(this.press,this.held||this.hintT<.72?1:0,12,t),this.face!==this.want){const i=bt(this.face+Math.sign(this.want-this.face)*t*2.1);this.turnTo(i),i===this.want&&this.x.sound.play("stone-turns")}this.hintT<1.2&&(this.hintT+=t,this.hintT>.75&&this.hintT-t<=.75&&(this.lips(.5),this.x.sound.play("stone-puff",{g:.6}))),this.body.position.y=5-.5*this.press;{const i=this.held?.05+.3*this.at:0;this.flip.position.x=i*7*Math.sin(e*61),this.flip.rotation.z=(this.face>0&&this.face<1?this.flip.rotation.z:0)+i*.018*Math.sin(e*47),this.held&&this.x.sound.loop("stone-grit",i*2.2,i*2)}this.f.color.setRGB(rt(.79,.52,this.press),rt(.72,.46,this.press),rt(.61,.38,this.press)),this.shine=se(this.shine,0,.35,t),this.b.emissiveIntensity=this.shine+(this.used>=.98?.1+.05*Math.sin(e*1.3):0);for(const i of this.dust){const n=i.userData;if(n.t===void 0){i.material.opacity=0;continue}n.t+=t;const r=n.t/1.5;i.material.opacity=r<0||r>1?0:.16*n.k*(1-r)*Math.min(1,r*9),i.position.set(n.x+r*5.2*Math.cos(n.a-.8)*1.3,n.y+r*(2.2+2*n.a),n.z+r*5),i.scale.setScalar(.7+r*5.5)}}leave(t,e){t===0&&(this.proj.u.uPC.value=0,this.talk=!1,e&&(this.used=1,this.second(),this.want=1,this.turnTo(1),this.shine=1.3,this.proj.u.uPC.value=0),this.sand.visible=!0,this.sand.scale.setScalar(.7+2.3*this.used**.6)),t>0&&e&&(this.shine=rt(1.3,.35,J(.1,1,t)))}enter(){this.proj.u.uPC.value=3}prepare(){return this.second()}quick=1.8;stay=.42;lamplight(t){return J(0,.5,t)}sheet=new Ji({nx:40,ny:24,head:"uniform mat4 uB; uniform vec3 e0,d0,dx,dy;",u:{uB:{value:new Kt},e0:{value:new R},d0:{value:new R},dx:{value:new R},dy:{value:new R}},vert:"vec3 r_=d0+v.x*dx+v.y*dy; vec3 q_=(uB*vec4(e0+r_*((2.2-e0.z)/r_.z),1.)).xyz; P=mix(P,q_,smoothstep(0.,.24,k));",frag:`float n_=fb(v*vec2(26.,15.)); vec2 p_=vec2(1./300.,1./170.);
      #define LV(q) dot(texture2D(t,clamp(q,.002,.998)).rgb,vec3(.3,.6,.1))
      #define LU(q) (.4*LV(q)+.15*(LV((q)+vec2(p_.x,p_.y)*.7)+LV((q)+vec2(-p_.x,p_.y)*.7)+LV((q)+vec2(p_.x,-p_.y)*.7)+LV((q)-vec2(p_.x,p_.y)*.7)))
      float gx_=LU(v+vec2(p_.x,0.))-LU(v-vec2(p_.x,0.)),gy_=LU(v+vec2(0.,p_.y))-LU(v-vec2(0.,p_.y)); gx_=sign(gx_)*max(0.,abs(gx_)-.03)*1.15; gy_=sign(gy_)*max(0.,abs(gy_)-.03)*1.15; float cut_=clamp(1.+(gx_-gy_)*2.0,.25,1.8); vec3 st_=vec3(.66,.55,.395)*(.58+.62*fb(v*vec2(170.,96.)))*cut_*(.93+.14*LU(v));
      float m_=smoothstep(0.,.13,k*3.1-.15-v.x*.72-(n_-.5)*.34); c=mix(c,c*mix(vec3(1.),vec3(.5),step(.001,m_)*(1.-m_)),1.); c=mix(c,st_,m_);
      float g_=n_*.62+vn(v*vec2(110.,62.))*.38+(v.x-.5)*.5; float th_=mix(-.4,1.4,smoothstep(.36,.82,k)); float ed_=min(min(v.x,1.-v.x)*1.78,min(v.y,1.-v.y))+(vn(v*vec2(44.,25.))-.5)*.16+(vn(v*vec2(190.,107.))-.5)*.05; if(ed_<mix(-.12,.17,smoothstep(.03,.26,k))) discard; if(g_<th_) discard; c*=mix(1.,.55,smoothstep(.05,.0,g_-th_)*step(.36,k));`});flee(t,e,i,n){const r=this.sheet,a=r.u;if(t===0){r.mesh.parent||this.x.stage.scene.add(r.mesh),this.proj.u.uPC.value=0,this.proj.show(null,0),this.talk=!1,this.want=0,this.turnTo(0),this.sand.visible=!0,this.sand.scale.setScalar(.7+2.3*this.used**.6),this.blown=!1,r.lay(this.x.stage,1.2,n),r.show(i);const o=this.first,l=o.at.clone().sub(o.eye).normalize(),c=new R().crossVectors(l,o.up).normalize(),h=new R().crossVectors(c,l),u=Math.tan(o.fov*Math.PI/360),f=u*16/9;a.e0.value.copy(o.eye),a.d0.value.copy(l).addScaledVector(c,-f).addScaledVector(h,-u),a.dx.value.copy(c).multiplyScalar(2*f),a.dy.value.copy(h).multiplyScalar(2*u)}if(t>=1){r.show(null);return}if(a.k.value=t,a.uB.value.copy(this.body.matrixWorld),t>.45&&!this.blown){this.blown=!0,this.lips(1.6);for(const o of this.dust)o.userData.x+=1.6}}blown=!1;road(t,e,i){const n=re([20,-14,118],[150,-34,0],46),r=re([232,-44,74],[420,-96,-150],52);n.aspect=r.aspect=void 0,n.ap=r.ap=.12;const a=o=>{const l=this.world(o);return l.focus=l.eye.distanceTo(l.at),l.up.lerp(new R(0,1,0),.5).normalize(),l};return this.x.stage.through([[0,e],[.12,e],[.46,a(n)],[.68,a(r)],[1,i]],t)}bed(t){const e=t?re([6,8,176],[6,8,0],88):re([0,0,236],[0,0,0],38);return e.aspect=void 0,e.ap=0,e}}const Pa=12.6,La=9.4,Da=.75,eh=.42,va=Da+eh,Yi=.15,ps=.3,yl=(s,t,e,i)=>{const n=[];for(let a=0;a<150;a++){const o=a/150*Math.PI*2,l=Math.cos(o),c=Math.sin(o),h=1/(Math.abs(l)**5+Math.abs(c)**5)**.2,u=1+i*(Qt(a*.17+e,e)-.62)+i*.35*(Qt(a*.9+e,5)-.5);n.push(new it(l*h*s*u/2,c*h*t*u/2))}return new Zn(n)},Ml=(s,t,e)=>{const i=new dn(s,{depth:t-.08,bevelEnabled:!0,bevelSize:.05,bevelThickness:.04,bevelSegments:1,steps:1,curveSegments:1}),n=i.attributes.position,r=i.attributes.uv;for(let a=0;a<n.count;a++)r.setXY(a,.5+n.getX(a)/(Pa*1.08),.5+(n.getY(a)+(n.getZ(a)<t*.5?.3:0))/(La*1.08));return i.rotateX(-Math.PI/2),i.translate(0,e+.04,0),i};class fm extends Fi{id="dont-wake-him";crash="stone";size=new We(new R(-6.3,0,-4.7),new R(6.3,2,4.7));near={eye:[.12,1.5,1],at:[0,1,0],w:14,h:10.5};nearTall={eye:[.1,1.6,1],at:[0,1,0],w:10,h:10.5};first=re([0,9.2,.2],[0,va,.2],44,[0,0,-1]);last=this.first;room=.42;plate=new ce;rocker=new ce;a=Yi;av=0;off=!1;note;hintT=9;lit=!1;build(){const{proj:t,body:e}=this,i=Ui(31),n=document.documentElement.lang==="ar",r=je(768,576,_=>{_.fillStyle="#8d8072",_.fillRect(0,0,768,576);for(let v=-1,y=0;v<13;v++,y++)for(let w=-1;w<7;w++)_.fillStyle=`rgb(${116+i()*34},${60+i()*20},${42+i()*16})`,_.fillRect(w*128+y%2*64+5,v*48+5,118,38);for(let v=0;v<5200;v++)_.fillStyle=`rgba(${i()<.5?"30,18,12":"214,190,160"},${i()*.24})`,_.fillRect(i()*768,i()*576,1+i()*4,1+i()*3)}),a=je(1024,768,_=>{const v=_.createImageData(512,384);for(let w=0;w<384;w++)for(let M=0;M<512;M++){const E=Qt(M/34,w/30)*.6+Qt(M/9+40,w/8)*.4,C=w>212+2.4*(Qt(M/20,3)-.5),b=Math.abs(w-212)<2.3,S=b?[58,44,34]:C?[62,104,84]:[198,188,160];let L=.8+.34*E;const I=Qt(M/23+7,w/19+90)*.66+Qt(M/6,w/6+9)*.34,B=I>.735,U=B?[150,136,118]:S;!B&&I>.715&&(L*=.6);const k=Math.hypot(M-256,(w-190)*1.05);L*=1-.3*J(118,66,k)*(.6+.6*Qt(M/13,w/13+60)),v.data.set([U[0]*L,U[1]*L,U[2]*L,255],(w*512+M)*4)}const y=document.createElement("canvas");y.width=512,y.height=384,y.getContext("2d").putImageData(v,0,0),_.imageSmoothingQuality="high",_.drawImage(y,0,0,1024,768),_.lineCap="round";for(const[w,M,E,C]of[[660,420,-.7,34],[360,330,2.6,26],[300,520,1.9,18]]){let b=w,S=M,L=E;_.strokeStyle="rgba(28,20,14,.8)";for(let I=0;I<C;I++)_.lineWidth=2.6*(1-I/C)+.5,_.beginPath(),_.moveTo(b,S),L+=(i()-.5)*.9,b+=Math.cos(L)*11,S+=Math.sin(L)*11,L=rt(L,E,.3),_.lineTo(b,S),_.stroke()}}),o=vt({color:"#a99b87",roughness:1,worn:3});K(Ml(yl(Pa,La,3,.22),Da,0),vt({map:r,roughness:1,bumpMap:r,bumpScale:2.4,proj:t}),e),K(Ml(yl(Pa*.93,La*.92,11,.2),eh,Da),[vt({map:a,roughness:.62,bumpMap:a,bumpScale:1.3,proj:t}),o],e);const l=vt({color:"#dccfa6",roughness:.36,clearcoat:.35,clearcoatRoughness:.35,worn:.18,proj:t}),c=vt({color:"#8b8579",roughness:.35,metalness:.9,proj:t}),h=vt({color:"#17110d",roughness:.7,proj:t}),u=this.plate;u.position.set(0,va,0),e.add(u),K(Ce(3.9,.34,3.9,.15,5),l,u,0,.17,0),K(Ce(1.94,.1,2.74,.04),h,u,0,.32,0,!1);for(const _ of[-1,1]){K(new we(.17,.17,.06,20),c,u,_*1.46,.35,0,!1);const v=K(Ce(.28,.02,.05),h,u,_*1.46,.385,0,!1);v.rotation.y=_*.7+.4}this.rocker.position.y=.3,u.add(this.rocker),K(Ce(1.74,.5,2.54,.12,4),l,this.rocker,0,.14,0),K(Ce(.5,.02,.09),vt({color:"#8a1c12",roughness:.5,proj:t}),this.rocker,0,.392,.86,!1);const f=46,d=new Float32Array(f*3),g=new pr(f,9,.13);for(let _=0;_<f;_++){const v=_/(f-1);d.set([rt(4.9,9.4,v)+.5*Math.sin(v*5),Math.max(.13,rt(.45,.1,v*3)),2.1+1.7*Math.sin(v*4.6)+.5*v],_*3)}g.set(d),K(g.geo,vt({color:"#16120f",roughness:.45}),e);const x=new we(.05,.05,.6,8);x.rotateZ(Math.PI/2),K(x,vt({color:"#c07a3e",roughness:.3,metalness:.9}),e,d[f*3-3]+.25,.12,d[f*3-1]);const m=je(700,150,_=>{_.beginPath(),_.moveTo(6,10);for(let v=10;v<142;v+=11)_.lineTo(4+i()*10,v);_.lineTo(696,140);for(let v=140;v>8;v-=11)_.lineTo(696-i()*10,v);_.closePath(),_.fillStyle="#ddcd9b",_.fill(),_.fillStyle="rgba(24,18,20,.92)",_.textAlign="center",_.textBaseline="middle",_.direction=n?"rtl":"ltr",_.font=`${n?82:96}px "Films Ruqaa","Films Hand"`,_.fillText(n?"ماتصحّوهوش":"don’t wake him",350,n?72:80)}),p=new Ee(4.9,1.05);p.rotateX(-Math.PI/2),this.note=K(p,vt({map:m,transparent:!0,roughness:.85,proj:t}),e,.25,va+.03,3,!1),this.note.rotation.y=.05,this.set(0)}set(t){this.used=t,this.off=this.lit=!1,this.a=Yi,this.av=0,this.note.visible=t>=.98,this.plate.rotation.y=t>0?-.07:0,this.proj.show(null,0)}grab(){this.off||(this.held=!0,this.x.sound.play("switch-touch"))}drop(){this.held&&(this.held=!1,this.out())}out(){this.off||(this.off=!0,this.av=-9,this.x.sound.play("switch-off"),this.x.begin(this,1.5))}auto(){this.out()}hint(){this.hintT=0,this.leaned&&this.x.sound.play("switch-touch",{g:.6})}get stirs(){return this.hintT<.6}tick(t,e){this.hintT<.6&&(this.hintT+=t);const i=this.hintT<.6?.9*Math.abs(Math.sin(this.hintT/.6*Math.PI*3))*(1-this.hintT/.6):.08*this.close*(1+Math.sin(e*7)),n=this.off?-Yi:Yi*(this.held?.05:1-i);for(let r=0;r<2;r++){const a=Math.min(t,.02);this.av+=((n-this.a)*1500-this.av*42)*a,this.a=bt(this.a+this.av*a,-Yi-.03,Yi+.03)}this.rocker.rotation.x=this.a}leave(t,e){t===0&&(this.off=!0,this.lit=!1,this.a=-Yi,e&&(this.used=1,this.note.visible=!0),this.plate.rotation.y=-.07),this.on(t)}on(t){t>ps&&!this.lit&&(this.lit=!0,this.off=!1,this.av=9,this.x.sound.play("switch-on"))}quick=1.7;stay=ps;lamplight(t){return t>ps?1:0}sounds=["switch"];sheet=new Ji({nx:1,ny:1,frag:"c*=1.-smoothstep(0.,.17,k); c+=vec3(.5,.6,.8)*.16*smoothstep(.10,.16,k)*(1.-smoothstep(.16,.26,k))*exp(-60.*abs(v.y-.5)-7.*abs(v.x-.5));"});flee(t,e,i,n){const r=this.sheet;t===0&&(r.mesh.parent||this.x.stage.scene.add(r.mesh),this.off=!0,this.lit=!1,this.a=-Yi,this.plate.rotation.y=-.07,r.lay(this.x.stage,4,n),r.front(!0),r.show(i)),r.u.k.value=t,t>ps-.02&&r.show(null),this.on(t)}road(t,e,i){return this.x.stage.between(e,i,Rs(Wn(ps,1,t)))}}const Bn="films-table",ne=document.documentElement,be=s=>document.querySelector(s),ms={wide:{at:{"word-of-mouth":[-30.5,-9.5,.14],"loose-end":[-15.9,-10.5,.05],"dont-wake-him":[2.2,-12,-.06],"same-pins":[18.2,-10.4,-.1],"orbit-match":[34.8,-6.5,-.2],"one-more":[-31,12,.1],"says-who":[-15.6,13,.07],"the-bread":[.9,12.6,.06],"one-turn":[19.8,10.2,.05]},tape:{"word-of-mouth":[-34.6,1.7,.05],"loose-end":[-21.4,-2.1,-.06],"dont-wake-him":[5.3,-4.8,-.04],"same-pins":[20.7,-3.4,.04],"orbit-match":[39.3,2.8,.07],"one-more":[-32.6,18.4,-.04],"says-who":[-18.8,19.7,.03],"the-bread":[2.4,20.4,-.02],"one-turn":[23.6,21.2,-.03]},box:[-38.5,42.5,-22.5,23.5],pitch:.8,key:[-27,40,27],to:[3,0,-1]},tall:{at:{"word-of-mouth":[-10.2,-34.6,.12],"loose-end":[-11,-8.6,.05],"dont-wake-him":[-10.6,9.4,-.05],"says-who":[10.6,12.6,.06],"orbit-match":[10.8,-32,-.14],"one-more":[-10.6,27,.1],"same-pins":[11,29.2,-.1],"one-turn":[8.6,-11.8,.04],"the-bread":[0,44.4,.05]},tape:{"word-of-mouth":[-10,-24.6,.04],"loose-end":[-13.4,.6,-.06],"dont-wake-him":[-10.4,16.4,-.04],"says-who":[10.4,18,.04],"orbit-match":[11,-24.3,.05],"one-more":[-10.2,34.2,-.04],"same-pins":[11,37,.05],"one-turn":[10.4,-.5,-.03],"the-bread":[0,52.4,.03]},box:[-20,21,-49,55],pitch:.88,key:[-24,42,46],to:[2,0,0]}},dm={"one-turn":{on:.68,full:.9,lead:.12},"loose-end":{on:.3,full:.97,lead:.4},"dont-wake-him":{on:.4,full:.95,lead:.4},"says-who":{on:.62,full:.94,lead:.14},"the-bread":{on:.42,full:.92,lead:.3},"orbit-match":{on:.93,full:1,lead:.1},"one-more":{on:.45,full:.97,lead:.42},"same-pins":{on:.6,full:.97,lead:.14},"word-of-mouth":{on:.45,full:.97,lead:.14}},pm=110,Sl=196,De=(s,t,e)=>new R(s,t,e),xa={"word-of-mouth":8,"loose-end":6,"dont-wake-him":7,"says-who":7,"the-bread":7,"orbit-match":7,"one-more":8,"same-pins":6.5,"one-turn":11.5};class mm{constructor(t){this.d=t,this.stage=new O0(be("#ft-c")),this.sound=new I0(t.sounds),this.player=new P0(be("#ft-v"),t.remote);const e={stage:this.stage,sound:this.sound,calm:this.calm,hand:this.ptr,url:n=>t.pics[n],tex:n=>this.pic(n),begin:(n,r)=>this.begin(n,r),thump:(n,r,a,o)=>this.thump(n,r,a,o)};this.lamp=new V0(e),this.pitch=new nm(e),this.things=[new um(e),this.lamp,new fm(e),new X0(e),this.pitch,new J0(e),new k0(e),new Q0(e),new sm(e)];const i=n=>{try{return JSON.parse(localStorage.getItem(n)??"{}")??{}}catch{return{}}};this.mem=i(Bn),this.at=i(`${Bn}-at`),this.player.onwait=n=>{this.state==="film"&&ne.classList.toggle("ft-wait",n)},this.player.onfail=()=>{(this.state==="film"||this.state==="go")&&this.leave()}}stage;sound;player;things=[];state="load";calm=matchMedia("(prefers-reduced-motion: reduce)").matches;mem={};at={};cur=null;hover=null;mode="wide";step=new URLSearchParams(location.search).has("step");btn=new Map;meta=document.querySelector("meta[name=theme-color]");pics=new Map;from;to;camT=1;camD=1;wide;near=new Map;ins=new Map;outs=new Map;k=0;dur=1;full=!1;begun=0;picture=null;asked=!1;runs=!1;late=0;shots=new Map;shot=null;lay=!1;plain=!1;back=!1;turned=!1;pushed=!1;popping=!1;filmT=0;stir=0;bedT=0;bedN=0;hidden=!1;T=0;last=0;light=1;lightTo=1;warm=0;idle=0;hintAt=1.15;hintN=0;hops=new Map;waking=0;shade=0;hand={on:!1,id:0,x:0,y:0,x0:0,y0:0,vx:0,vy:0,t:0,t0:0,took:!1,was:!1,thing:null,moved:0,other:!1,film:!1};ptr=De(0,0,0);keys=!1;pic(t){let e=this.pics.get(t);return e||(e=ys(this.d.pics[t],{srgb:!/-(in|out)$/.test(t)||t.startsWith("pitch")}),this.pics.set(t,e),e.catch(()=>this.pics.delete(t))),e}film(t){return this.d.films.find(e=>e.id===t.id)}lamp;pitch;async start(){this.metronome();const t=this.d.fonts;await Promise.all(Object.entries(t).map(async([e,i])=>{const n=new FontFace(e,`url(${i})`,{weight:"100 900"});document.fonts.add(n),await n.load()})),await this.stage.build(e=>this.d.pics[e]);for(const e of this.things)await e.build(),this.stage.scene.add(e.root);this.marks(),this.size();for(const e of this.things){const i=bt(+(this.mem[e.id]??0)||0);i>0&&this.restore(e,i)}this.warm=this.lamp.warm,this.wire(),this.say("title"),this.camera(this.wide,0);try{await this.stage.r.compileAsync(this.stage.scene,this.stage.cam)}catch{}this.state="table",this.calm||(this.waking=.42),ne.classList.add("ft-on"),this.loop(performance.now())}restore(t,e){t.set(e),e>=.98&&(t.id==="loose-end"||t.id==="same-pins")&&this.pic(`${t.id}-out`).then(i=>{t.used>=.98&&t.bake(i)}).catch(()=>{})}tapes=new Map;credit;credit2;pen={uPen:{value:0},uDir:{value:1}};pen2={uPen:{value:0},uDir:{value:1}};marks(){const t=this.d.lang==="ar",e=t?'"Films Ruqaa","Films Hand"':'"Films Hand"',i=Ui(17);for(const n of this.d.films){const a=document.createElement("canvas").getContext("2d");a.font=`${t?92:108}px ${e}`;const o=a.measureText(n.name).width;a.font=`${t?76:88}px ${e}`;const l=a.measureText(n.time).width,c=Math.ceil(o+l+170),h=je(c,176,d=>{d.beginPath(),d.moveTo(8,14);for(let g=14;g<=162;g+=9)d.lineTo(6+i()*12,g);for(let g=20;g<c-16;g+=40)d.lineTo(g,162+i()*2);for(let g=162;g>=14;g-=9)d.lineTo(c-6-i()*12,g);d.closePath(),d.save(),d.clip(),d.fillStyle="#d6c492",d.fillRect(0,0,c,176);for(let g=0;g<c*.7;g++)d.fillStyle=`rgba(${i()<.5?"120,96,50":"255,244,206"},${.03+i()*.1})`,d.fillRect(i()*c,i()*176,1+i()*2,8+i()*60);d.fillStyle="rgba(110,84,40,.16)",d.fillRect(0,0,c,20),d.fillRect(0,154,c,12),d.restore(),d.direction=t?"rtl":"ltr",d.textBaseline="middle",d.fillStyle="rgba(20,16,22,.93)",d.textAlign=t?"right":"left",d.font=`${t?92:108}px ${e}`,d.fillText(n.name,t?c-50:50,176/2+(t?-2:6)),d.fillStyle="rgba(128,10,8,1)",d.textAlign=t?"left":"right",d.font=`${t?76:88}px ${e}`,d.fillText(n.time,t?44:c-44,176/2+(t?2:10))}),u=new Ee(c*.0168,176*.0168);u.rotateX(-Math.PI/2);const f=new Re(u,vt({map:h,color:"#fff",emissive:"#fff",emissiveMap:h,emissiveIntensity:.13,transparent:!0,roughness:.85,worn:.4}));f.userData.half=[c*.0084,176*.0084],n.id==="loose-end"&&f.material.color.set("#8f897c"),f.receiveShadow=!0,f.renderOrder=1,f.position.y=.03,this.tapes.set(n.id,f),this.stage.scene.add(f)}this.credit=this.writing(`${this.d.credit[0]} ${this.d.credit[1]}`,this.pen,!0,!0),this.credit2=this.writing(this.d.credit[1],this.pen2,!1,!0),this.credit1=this.writing(this.d.credit[0],this.pen,!0,!1)}credit1;writing(t,e,i,n){const r=this.d.lang==="ar",a=r?'"Films Ruqaa","Films Hand"':'"Films Hand"',o=je(1400,220,h=>{const u=()=>{h.save(),r&&(h.translate(1400,0),h.scale(-1,1)),i&&(h.beginPath(),h.moveTo(-10,60),h.bezierCurveTo(60,60,70,176,176,158),h.stroke()),n&&(h.beginPath(),h.moveTo(1226,150),h.bezierCurveTo(1290,190,1350,150,1322,112),h.bezierCurveTo(1300,84,1262,112,1290,146),h.bezierCurveTo(1312,172,1360,168,1384,140),h.stroke()),h.restore()};h.direction=r?"rtl":"ltr",h.textAlign="center",h.textBaseline="middle",h.font=`100px ${a}`,h.font=`${Math.min(170,100*1040/h.measureText(t).width)}px ${a}`,h.lineJoin=h.lineCap="round",h.shadowColor="rgba(0,0,0,.8)",h.shadowBlur=7,h.shadowOffsetX=4,h.shadowOffsetY=7,h.strokeStyle=h.fillStyle="#a51422",h.lineWidth=7,h.strokeText(t,700,110),h.fillText(t,700,110),h.lineWidth=9,u(),h.shadowColor="transparent",h.lineWidth=3,h.strokeStyle=h.fillStyle="#f23a34",h.strokeText(t,700,109),h.fillText(t,700,109),h.lineWidth=6.5,u(),h.globalCompositeOperation="source-atop",h.lineWidth=2.4;for(let f=-240;f<1640;f+=9)h.strokeStyle="rgba(120,0,14,.5)",h.beginPath(),h.moveTo(f,0),h.lineTo(f+90,220),h.stroke(),h.strokeStyle="rgba(255,190,170,.36)",h.beginPath(),h.moveTo(f+3.5,0),h.lineTo(f+93.5,220),h.stroke()}),l=new Ee(33,5.2);l.rotateX(-Math.PI/2),e.uDir.value=r?-1:1;const c=new Re(l,vt({map:o,transparent:!0,roughness:.9,opacity:0,bumpMap:o,bumpScale:5,emissive:"#fff",emissiveMap:o,emissiveIntensity:.62,key:`write${e===this.pen?1:2}`,more:h=>{Object.assign(h.uniforms,e),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
uniform float uPen,uDir;`).replace("#include <map_fragment>",`#include <map_fragment>
 float wx_=uDir>0.?vMapUv.x:1.-vMapUv.x; diffuseColor.a*=smoothstep(uPen,uPen-.012,wx_+.02*sin(vMapUv.y*5.));`)}}));return c.position.y=.02,c.receiveShadow=!0,c.visible=!1,this.stage.scene.add(c),c}get short(){return innerHeight<=420&&innerWidth>innerHeight}get free(){const t=this.stage.frame;return t.w*t.h<.99}size=()=>{const t=innerWidth,e=innerHeight,i=this.d.lang==="ar";if(!t||!e)return;const n=t/e<.86?"tall":"wide",r=ms[n],a=this.state==="film";if(this.turned&&(!a||t>e)&&this.turn(!1),this.mode=n,ne.classList.toggle("ft-short",this.short),this.stage.size(t,e,Math.min(devicePixelRatio||1,3)),this.stage.lay(n==="tall"),this.state!=="sweep")for(const h of this.things){const[u,f,d]=r.at[h.id];h.root.position.set(u,0,f),h.root.rotation.set(0,d,0),h.placed(n==="tall")}for(const[h,u]of this.tapes){const[f,d,g]=r.tape[h];this.peel.has(h)||(u.position.set(f,.03,d),u.rotation.set(0,g,0)),u.scale.setScalar(n==="tall"?1.32:1.24)}const o=n==="tall"?i?1.42:1.28:i?2.5:2.2;for(const h of[this.credit,this.credit1,this.credit2])h.scale.setScalar(o);this.credit.position.z=3,this.credit1.position.z=1,this.credit2.position.z=1+5*o;const l=this.stage.key;l.position.set(...r.key),l.target.position.set(...r.to),l.angle=n==="tall"?1.05:1,this.stage.scene.updateMatrixWorld(!0),this.wide=this.fitWide(r),this.stage.r.shadowMap.needsUpdate=!0;for(const h of this.things)this.near.set(h,this.nearOf(h)),this.ins.set(h,h.world(h.first)),this.outs.set(h,h.world(h.last));const c=this.cur;this.state==="table"?this.camera(this.wide,0):this.state==="lean"&&c&&this.camera(this.near.get(c),0),c&&(a||this.state==="go"||this.state==="back")&&(this.fit(c),this.state==="go"&&(this.to=this.ins.get(c)),a&&(this.dress(c),this.bedT=9,this.camera(this.bedOf(c),0),this.bedLight(c,1),this.stage.plate(null),this.stage.lens.plate=this.stage.lens.back=0,c.proj.show(null,0),c.under(0,this.T),this.draw())),this.buttons(),this.state!=="load"&&!a&&this.draw()};goal(t){return t.id==="orbit-match"&&this.mode==="wide"}fit(t){this.stage.fit(this.film(t).aspect,this.goal(t)?this.short?.07:.1:0),this.pitch.upright=this.mode==="tall"}dress(t){const e=this.stage.frame,i=be("#ft-v").style;i.setProperty("--fx",`${e.x*100}%`),i.setProperty("--fy",`${e.y*100}%`),be("#ft-v").classList.toggle("toy",this.goal(t)),ne.classList.toggle("ft-small",e.h<.5&&innerWidth<innerHeight)}nearOf(t){const i=Math.tan(28*Math.PI/360),n=this.stage.w/this.stage.h,r=t.body.matrixWorld,a=De(0,0,0).setFromMatrixScale(r).x,o=n<.86&&t.nearTall||t.near,l=De(...o.at).applyMatrix4(r),c=new Zi().setFromRotationMatrix(new Kt().extractRotation(r)),h=De(...o.eye).normalize().applyQuaternion(c),u=this.short?Sl/this.stage.w:0,f=Math.max(o.h*a/2/i,o.w*a/2/i/(n*(1-u)))*(this.short?1.04:1.12);return l.addScaledVector(De(0,1,0).addScaledVector(h,-h.y).normalize(),-f*i*(this.short?.02:.17)),u&&l.addScaledVector(De(0,1,0).cross(h).normalize(),(this.d.lang==="ar"?1:-1)*f*i*n*u),{eye:l.clone().addScaledVector(h,f),at:l,up:De(0,1,0),fov:28,focus:f,ap:.9}}fitWide(t){const e=this.mode==="tall",i=e?34:30,{w:n,h:r}=this.stage,[a,o,l,c]=t.box,h=De(0,Math.sin(t.pitch),Math.cos(t.pitch)),u=new Ue(i,n/r,1,600),f=[],d=De((a+o)/2,0,(l+c)/2);for(const C of[a,o])for(const[b,S]of[[l,0],[c,0]])f.push(De(C,S,b));f.push(De(e?6:28,17.5,e?-37:-17),De(e?15:38,17.5,e?-36:-15));const g=this.short?12:pm,x=this.short?Sl+8:0,m=this.d.lang==="ar",p=-1+2*g/r,_=1-2*(e?58:8)/r,v=-1+(m?.02:.02+2*x/n),y=1-(m?.02+2*x/n:.02);let w=30,M=400;const E=C=>{let b=[0,0,0,0];for(let S=0;S<10;S++){u.position.copy(d).addScaledVector(h,C),u.lookAt(d),u.updateMatrixWorld();const L=f.map(k=>k.clone().project(u)),I=L.map(k=>k.x),B=L.map(k=>k.y);b=[Math.min(...I),Math.max(...I),Math.min(...B),Math.max(...B)];const U=Math.tan(i*Math.PI/360)*C;d.x+=(b[0]+b[1]-v-y)/2*U*(n/r),d.z-=(b[2]+b[3]-p-_)/2*U/Math.sin(t.pitch)}return b[1]-b[0]<=y-v&&b[3]-b[2]<=_-p};for(let C=0;C<18;C++){const b=(w+M)/2;E(b)?M=b:w=b}return E(M),{eye:d.clone().addScaledVector(h,M),at:d.clone(),up:De(0,1,0),fov:i,focus:M,ap:e?.05:.1}}camera(t,e){const i=this.stage,n=i.lens;this.from=e?{...i.pose,fov:i.cam.fov,aspect:void 0,eye:i.pose.eye.clone(),at:i.pose.at.clone(),focus:n.focus,ap:n.ap}:t,this.to=t,this.camT=e?0:1,this.camD=Math.max(e,.001),e||this.look(t)}look(t){const e=this.stage.lens;this.stage.look(t),e.focus=t.focus??t.eye.distanceTo(t.at),e.ap=t.ap??0}begin(t,e){if(this.state==="go"||this.state==="film"||this.state==="back")return;this.settle(t);const i=this.film(t),n=t.used>.02&&t.used<.98,r=this.at[t.id];this.cur=t,this.state="go",this.k=0,this.dur=this.calm?Math.min(e,.7):e,this.begun=this.place(t),t.again=n,this.fit(t),this.player.load(t.id,i.url,this.begun),this.camera(this.ins.get(t),this.dur),this.say(null),this.idle=0,this.asked=this.runs=this.plain=!1,this.late=0,ne.classList.remove("ft-lean","ft-end"),ne.classList.add("ft-film"),this.sound.ambient(!1),this.sound.play(`${t.id}-in`),t.prepare(),this.pic(`${t.id}-out`).catch(()=>{}),this.picture=null;const a=o=>{!o||this.cur!==t||this.state!=="go"||this.picture||(this.picture=o,this.stage.plate(o),t.proj.aim(t.first),t.proj.show(o,0))};if(!n)this.pic(`${t.id}-in`).then(a).catch(()=>{});else{const o=this.shots.get(t.id);o&&r?a(o.texture):this.memory(t.id,r).then(a)}this.pushed||(history.pushState({film:t.id},""),this.pushed=!0),this.bless()}place(t){const e=this.film(t),i=this.at[t.id];return t.used>.02&&t.used<.98?bt(i&&i[1]===e.v?i[0]:t.used*e.length,e.in,e.length-1.5):e.in}async memory(t,e){if(!e||e[1]!==this.d.films.find(r=>r.id===t).v)return null;const i=await R0(t);if(!i)return null;const n=URL.createObjectURL(i);try{return await ys(n,{srgb:!1})}catch{return null}finally{URL.revokeObjectURL(n)}}going(t){const e=this.cur,i=this.stage.lens,n=e.id,r=n==="loose-end",a=dm[n];this.k=Math.min(1,this.k+t/this.dur);const o=this.k;e.enter(o,t),!this.picture&&e.again&&o>.25&&this.player.ready&&(this.picture=this.player.live,this.stage.plate(this.picture),e.proj.aim(e.first),e.proj.show(this.picture,0));const l=this.picture?1:0,c=this.free?J(.35,1,o):0;e.proj.show(null,l*J(a.on,a.full,o)),i.back=l*J(Math.max(.55,a.on-.06),.97,o),i.plate=l*J(.9,1,o),this.fadeTape(1-J(.12,.4,o)),i.vig=1-J(.4,.95,o),i.grain=1-J(.5,1,o),this.lightTo=r?0:n==="one-more"?1-.97*J(.05,.6,o):n==="word-of-mouth"?rt(1,.6,o):n==="dont-wake-him"?rt(.03,e.room,J(.5,1,o)):rt(1,e.room,o),n==="one-turn"&&(i.sky=J(.5,.72,o),i.haze=1.1*J(.56,.72,o)*(1-J(.74,.96,o)),i.back=l*(e.again?J(.74,.92,o):J(.9,.99,o)),i.plate=l*(e.again?J(.8,.99,o):J(.94,1,o))),r&&(this.light=this.lamp.level,i.back=l*J(.6,.92,o)),n==="orbit-match"&&(this.goal(e)&&(this.stage.sky("room"),i.sky=J(.2,.6,o)),i.back=0,i.plate=l*J(e.again?.84:.95,1,o)),this.bedLight(e,c),this.goal(e)&&(i.bed=0),!this.asked&&o>=1-a.lead/this.dur&&(this.asked=!0,this.player.play(this.begun).then(()=>be("#ft-s").classList.toggle("on",this.player.silent)),this.player.shown().then(()=>{this.cur!==e||this.state!=="go"||(this.runs=!0,this.picture=this.player.live,this.stage.plate(this.picture),e.proj.show(this.picture,e.proj.u.uPK.value))})),o>=1&&(this.late+=t,this.late>.6&&ne.classList.add("ft-wait"),this.runs&&this.takeOver(e))}takeOver(t){ne.classList.remove("ft-wait","ft-quiet"),be("#ft-v").classList.add("on"),this.dress(t),this.state="film",this.filmT=this.stir=0,this.bedT=0,this.bedN=0,this.camera(this.bedOf(t),this.calm?0:3.2),this.sound.quiet(),this.sound.hushed(0)}fadeTape(t){for(const[e,i]of this.tapes)i.material.opacity=this.state==="go"&&e===this.cur?.id?Math.min(t,0):t}bedOf(t){const e=this.free&&!this.goal(t)?t.bed(this.mode==="tall"):null;return e?t.world(e):this.ins.get(t)}bedLight(t,e,i=0){const n=this.film(t),r=this.stage.lens,a=n.light,o=this.state==="film"?this.player.v.currentTime:this.begun,l=a.length/6;if(r.bed=e,!l)return;const c=bt(o*2,0,l-1),h=Math.floor(c),u=Math.min(l-1,h+1),f=(d,g)=>parseInt(a[d*6+g],16)/15;for(const[d,g]of this.stage.shine.entries()){const x=[0,1,2].map(v=>rt(f(h,d*3+v),f(u,d*3+v),c-h)),m=(x[0]+x[1]+x[2])/3,p=t.id==="orbit-match",_=x.map(v=>.12+(p?2.3:1.25)*rt(v,m,p?1:.38));i?g.setRGB(se(g.r,_[0],7,i),se(g.g,_[1],7,i),se(g.b,_[2],7,i)):g.setRGB(_[0],_[1],_[2])}}end(t){return t.id==="one-more"?t.length-.08:t.out}filming(t){const e=this.cur,i=this.film(e),n=this.player.v,r=this.stage.lens,a=this.player.paused;a||(this.filmT+=t),ne.classList.toggle("ft-quiet",!a&&this.filmT-this.stir>2.4);const o=this.end(i);if(this.filmT>.4&&(n.currentTime>=o-.02||n.ended)){this.leave(!0);return}if(this.turned&&o-n.currentTime<.55&&this.turn(!1),!this.free)return;const l=this.camT<1;if(this.bedN+=t,this.bedN<(this.hz<24?.03:.06)||a&&!l||this.slow&&!l&&this.bedN<1)return;const c=this.bedN;this.bedN=0,this.bedT+=c;const h=J(.12,1.1,o-n.currentTime);if(l&&(this.camT=Math.min(1,this.camT+c/this.camD),this.look(this.stage.between(this.from,this.to,Rs(this.camT)))),this.goal(e)){if(this.bedT>.6&&!l&&h>.99)return;r.bed=0,r.side=1}else this.bedLight(e,1,c),r.side=rt(.015,1,h);this.bedT<.4?r.plate=1:(this.stage.plate(null),r.plate=0),r.back=r.haze=0,e.proj.show(this.stage.shareBlack,0),e.id==="one-turn"&&(r.sky=se(r.sky,0,1.6,c)),e.under(c,this.T+=c),this.light=se(this.light,e.id==="loose-end"?0:e.room,2,c),this.stage.dim=this.light,this.lit(),this.draw()}toggle(){if(this.state==="film"){if(this.stir=this.filmT,ne.classList.remove("ft-quiet"),!this.player.paused){this.player.pause(),ne.classList.add("ft-paused");return}this.player.resume().then(t=>{this.state==="film"&&(ne.classList.toggle("ft-paused",!t),be("#ft-s").classList.toggle("on",this.player.silent))})}}anew(){if(this.state!=="film")return;const t=this.film(this.cur);this.player.seek(t.in),this.filmT=0,this.player.paused&&this.toggle()}turn(t){const e=this.stage.w,i=this.stage.h,n=this.stage.aspect;this.turned=t,be("#ft-v").style.setProperty("--k",String(Math.min(i/e,n))),ne.classList.toggle("ft-turn",t),this.stir=this.filmT}leave(t=!1){if(this.state!=="film"&&this.state!=="go")return;const e=this.cur,i=this.film(e),n=this.stage.lens,r=this.state==="film"||this.state==="go"&&this.k>=1&&!!this.picture;t&&this.turned&&this.turn(!1);const a=this.turned,o=this.state==="film"?this.player.seen||this.player.v.currentTime:this.begun,l=t?1:r?bt(o/i.length,.03,.97):e.used;if(this.turned=!1,this.full=t,this.k=0,this.back=!1,this.lay=a,this.plain=!t&&!r,ne.classList.remove("ft-wait","ft-paused"),be("#ft-s").classList.remove("on"),!t&&r&&this.shoot(e),this.player.stop(!t&&r?()=>{if(this.player.id!==e.id)return;const u=this.player.v;u.addEventListener("seeked",()=>{this.player.id===e.id&&e.used===l&&A0(e.id,u)},{once:!0}),u.currentTime=o}:void 0),e.used=l,e.tries=0,e.again=!1,(r||t)&&(this.mem[e.id]=Math.round(l*1e3)/1e3,t?(delete this.at[e.id],this.shots.get(e.id)?.dispose(),this.shots.delete(e.id)):this.at[e.id]=[Math.round(o*1e3)/1e3,i.v],this.save()),this.dead){this.player.v.pause(),location.reload();return}if(this.state="back",ne.classList.add("ft-back"),this.sound.quiet(),this.sound.hushed(0),this.sound.ambient(!0),this.pushed&&(this.pushed=!1,this.popping||history.back()),this.bar("#0c0806"),this.goal(e)||this.stage.sky("dusk"),this.calm){n.plate=n.back=n.bed=n.sky=n.haze=0,n.side=n.vig=n.grain=n.fade=1,this.light=this.lightTo=1,e.enter(0,0),e.leave(0,t,0),e.leave(1,t,1),this.restore(e,l),this.off(),this.camera(this.wide,0),this.home();return}if(t){this.dur=e.id==="one-more"?4.2:e.id==="one-turn"?3.6:e.id==="same-pins"?3.8:3,this.camera(this.outs.get(e),0),n.focus=n.focus||20,e.leave(0,!0,0),this.sound.play(`${e.id}-out`),n.fade=1,n.side=this.goal(e)?.9:.015,n.bed=n.vig=n.grain=0,n.sky=this.goal(e)?1:0;const u=e.id==="one-more",f=d=>{this.cur!==e||this.state!=="back"||(!u&&d?(this.stage.plate(d),n.plate=1,n.back=this.goal(e)?0:1,e.id==="loose-end"||e.id==="same-pins"?e.bake(d):(e.proj.aim(e.last),e.proj.show(d,1,0,e.id==="word-of-mouth"?0:.5))):(n.plate=n.back=0,e.proj.show(null,0)),this.light=this.lightTo=u||e.id==="loose-end"||e.id==="dont-wake-him"?0:e.id==="word-of-mouth"?.02:e.room,this.off())};this.pic(`${e.id}-out`).then(f,()=>f(null));return}if(this.plain){this.dur=.9,n.plate=n.back=n.bed=n.sky=n.haze=0,n.side=1,e.enter(0,0),e.set(e.used),e.proj.show(null,0),this.camera(this.wide,.86),this.off();return}this.dur=e.quick;const c=this.stage,h={...c.pose,fov:c.cam.fov,aspect:void 0,eye:c.pose.eye.clone(),at:c.pose.at.clone(),focus:c.pose.eye.distanceTo(c.pose.at),ap:0};this.from=h,this.camT=1,n.plate=n.back=0,e.proj.show(null,0),e.flee(0,0,this.shot,a),this.sound.play(`${e.id}-leave`),this.off()}shoot(t){const e=this.player.v,i=this.stage,n=this.shots.get(t.id);if(this.shot=this.picture,!(!e.videoWidth||e.readyState<2))try{this.player.live.needsUpdate=!0;const r=i.copy(this.player.live,e.videoWidth,e.videoHeight);n&&n!==r&&n.dispose(),this.shots.set(t.id,r),this.shot=r.texture}catch{}}off(){this.stage.dim=this.light,this.things.forEach(t=>t.root.visible&&t.tick(0,this.T)),this.lit(),this.draw(),requestAnimationFrame(()=>{be("#ft-v").classList.remove("on","toy"),ne.classList.remove("ft-film","ft-quiet","ft-small","ft-turn")}),this.back=!0}backing(t){if(!this.back)return;const e=this.cur,i=this.stage.lens;this.k=Math.min(1,this.k+t/this.dur);const n=this.k;if(this.plain)this.fadeTape(J(.2,.7,n)),this.lightTo=1,i.vig=i.grain=J(0,.6,n),i.sky*=.8;else if(this.full){e.leave(n,!0,t);const r=e.id==="one-more",a=e.id==="one-turn",o=r?.3:.05,l=a?.12:.2;if(i.plate=Math.min(i.plate,1-J(.02,.1,n)),i.back=Math.min(i.back,1-J(o,o+l,n)),this.fadeTape(J(.5,.85,n)),e.id!=="loose-end"&&e.id!=="same-pins"&&e.proj.show(null,r?0:1-J(a?.17:o,a?.34:o+(e.id==="word-of-mouth"?.5:l+.08),n),J(.1,.5,n)),this.lightTo=e.id==="loose-end"?this.lamp.level:e.id==="word-of-mouth"?J(.16,.6,n):r?J(.2,.62,n):e.id==="dont-wake-him"?e.lamplight(n):1,i.side=rt(this.goal(e)?.9:.015,1,J(o,o+.4,n)),i.vig=J(.3,.8,n),i.grain=J(.2,.8,n),this.goal(e)&&(i.sky=1-J(.2,.7,n)),a&&(i.sky=1-J(.42,.62,n),i.haze=1*J(.12,.3,n)*(1-J(.32,.52,n)),i.back=Math.min(i.back,1-J(0,.1,n))),e.rideOut)this.camT=1,this.look(e.rideOut(n,this.outs.get(e),this.wide));else{const c=r?.2:.12;n>c&&this.to!==this.wide&&this.camera(this.wide,this.dur*(1-c)*.97)}}else e.flee(n,t,this.shot,this.lay),this.look(e.road(n,this.from,this.wide)),this.fadeTape(J(.6,.95,n)),i.bed=Math.min(i.bed,1-J(0,.2,n)),i.side=se(i.side,1,6,t),this.goal(e)?i.sky=1-J(.4,.8,n):i.sky*=Math.exp(-9*t),i.haze*=Math.exp(-9*t),i.vig=J(.3,.9,n),i.grain=J(.2,.8,n),this.lightTo=e.id==="loose-end"?this.lamp.level:e.lamplight(n);n>=1&&this.home()}home(){const t=this.cur,e=this.stage.lens,i=this.full;!i&&!this.plain&&!this.calm&&t.flee(1,0,this.shot,this.lay),this.back=!1,e.plate=e.back=e.sky=e.haze=e.bed=0,e.side=e.vig=e.grain=1,this.lightTo=1,this.stage.plate(null),(!(t.id==="loose-end"||t.id==="same-pins")||!i)&&t.proj.show(this.stage.shareBlack,0),this.cur=null,this.state="table",this.camT=Math.max(this.camT,1),this.to=this.wide,this.look(this.wide),this.idle=0,this.hintAt=3,this.stage.flood.uSnow.value.w=0,this.stage.top.visible=!0,ne.classList.remove("ft-back");for(const r of this.things)r.leaned=!1;this.buttons(),this.titleAt=1.6,this.say(i&&this.worn()>=3?"sweep":null);const n=this.btn.get(t);n.setAttribute("data-used",i?"1":""),this.keys&&n.focus({preventScroll:!0})}titleAt=0;save(){try{localStorage.setItem(Bn,JSON.stringify(this.mem)),localStorage.setItem(`${Bn}-at`,JSON.stringify(this.at))}catch{}}done(){return this.things.every(t=>t.used>=.98)}worn(){return this.things.filter(t=>t.used>=.98).length}touched(){return this.things.some(t=>t.used>0)}bar(t){this.meta.content=t,document.body.style.background=ne.style.background=t}ray(t,e){const i=new Fc;return i.setFromCamera(new it(t/this.stage.w*2-1,1-e/this.stage.h*2),this.stage.cam),i.ray}onWood(t,e,i=0){const n=this.ray(t,e);return n.at(-(n.origin.y-i)/n.direction.y,De(0,0,0))}pick(t,e){if(this.state==="table"){const o=this.onWood(t,e);for(const[l,c]of this.tapes){const[h,u]=c.userData.half,f=c.scale.x,d=-c.rotation.y,g=o.x-c.position.x,x=o.z-c.position.z,m=g*Math.cos(d)-x*Math.sin(d),p=g*Math.sin(d)+x*Math.cos(d);if(Math.abs(m)<h*f+.3&&Math.abs(p)<u*f+.4)return this.things.find(_=>_.id===l)}}const i=this.ray(t,e),n=De(0,0,0);let r=null,a=1e9;for(const o of this.things){if(!o.root.visible)continue;if(i.clone().applyMatrix4(o.body.matrixWorld.clone().invert()).intersectBox(o.size,n)){const c=n.clone().applyMatrix4(o.body.matrixWorld).distanceTo(i.origin);c<a&&(a=c,r=o)}}return r}info(){const t=this.hand;return{x:t.x,y:t.y,dx:t.x-t.x0,dy:t.y-t.y0,vx:t.vx,vy:t.vy,t:t.t,ray:this.ray(t.x,t.y)}}bless(){this.sound.wake(),this.player.bless()}settle(t){this.hops.delete(t)&&(t.root.position.y=0,t.root.rotation.set(0,ms[this.mode].at[t.id][2],0),this.stage.scene.updateMatrixWorld(!0))}file(t){const e=navigator.connection,{w:i,h:n}=this.stage,r=Math.min(n,i/t.aspect)*Math.min(window.devicePixelRatio||1,2);return Math.min(i,n)<600||e?.saveData||/2g|3g/.test(e?.effectiveType??"")||r<(t.aspect>1?800:1300)?t.url:t.hd}lean(t){this.settle(t),ne.classList.remove("ft-end"),this.cur=t,this.state="lean";for(const i of this.things)i.leaned=i===t;(t.id==="one-more"||t.id==="says-who")&&this.near.set(t,this.nearOf(t)),this.camera(this.near.get(t),this.calm?0:.85);const e=this.film(t);this.sound.want(t.id);for(const i of t.sounds)this.sound.want(i);this.sound.play("table-lean"),this.player.load(t.id,this.file(e),this.place(t)),this.pic(`${t.id}-in`).catch(()=>{}),t.ready(),this.say(t),this.idle=0,this.hintAt=1.05,ne.classList.add("ft-lean")}unlean(){if(this.state!=="lean")return;const t=this.cur;if(t?.held&&t.drop(this.info()),this.state==="lean"){this.state="table",this.cur=null;for(const e of this.things)e.leaned=!1;this.camera(this.wide,this.calm?0:.8),this.titleAt=1.4,this.say(null),this.idle=0,this.hintAt=3,ne.classList.remove("ft-lean"),this.keys&&t&&this.btn.get(t).focus({preventScroll:!0})}}wire(){const t=be("#ft"),e=this.hand;addEventListener("resize",()=>this.size()),addEventListener("orientationchange",()=>setTimeout(this.size,250)),t.addEventListener("pointerdown",o=>{if(this.keys=!1,o.target.closest("[data-ui]")||e.on||o.pointerType==="mouse"&&o.button)return;this.idle=0,e.film=this.state==="film";const l=performance.now();if(e.film){e.on=!0,e.id=o.pointerId,e.took=!0,e.thing=null,e.x0=e.x=o.clientX,e.y0=e.y=o.clientY,e.t0=l,this.stir=this.filmT,ne.classList.remove("ft-quiet");return}if(this.state==="back"&&this.back&&this.k>.55&&(this.k=1,this.cut()),this.state==="sweep"&&this.fresh){this.freshT=Math.max(this.freshT,ya);return}if(this.state!=="table"&&this.state!=="lean"&&this.state!=="sweep")return;e.on=!0,e.id=o.pointerId,e.x=e.x0=o.clientX,e.y=e.y0=o.clientY,e.vx=e.vy=0,e.t0=e.t=l,e.took=!1,e.moved=0;const c=this.state==="sweep"?null:this.pick(e.x,e.y);e.thing=c,e.was=this.state==="lean"&&c===this.cur;try{t.setPointerCapture(o.pointerId)}catch{}o.pointerType==="mouse"&&this.bless(),e.other=this.state==="lean"&&c!==this.cur,this.state==="sweep"&&(this.armX=null),c&&e.was&&this.take()}),t.addEventListener("pointermove",o=>{if(!e.on||o.pointerId!==e.id){if(o.pointerType==="mouse"&&(this.state==="film"&&(this.stir=this.filmT,ne.classList.remove("ft-quiet")),this.state==="table"||this.state==="lean")){const h=this.pick(o.clientX,o.clientY);this.lamp.look(o.clientX,o.clientY),this.over(h),this.idle=Math.min(this.idle,this.hintAt-.35)}return}const l=o.getCoalescedEvents?.()??[],c=l.length>1?l:[o];for(const h of c)e.on&&i(h,l.length>1?h.timeStamp:performance.now())});const i=(o,l)=>{const c=Math.max(.004,(l-e.t)/1e3),h=bt(c*26);if(e.vx=rt(e.vx,(o.clientX-e.x)/c,h),e.vy=rt(e.vy,(o.clientY-e.y)/c,h),e.moved+=Math.hypot(o.clientX-e.x,o.clientY-e.y),e.x=o.clientX,e.y=o.clientY,e.t=l,this.state==="film")return;this.lamp.look(e.x,e.y);const u=e.x-e.x0,f=e.y-e.y0,d=Math.hypot(u,f),g=!e.thing||this.done();if(this.state==="sweep"){this.sweep();return}if(this.state==="table"&&g){this.touched()&&Math.abs(u)>innerWidth*(this.done()?.25:.4)&&Math.abs(u)>2.2*Math.abs(f)?this.sweep():d>12&&this.brush();return}!e.took&&e.other&&d>9&&this.state==="lean"&&(e.other=!1,e.thing=this.cur,this.take()),!e.took&&e.thing&&!e.other&&d>7&&(this.state==="table"||this.state==="lean")&&(this.lean(e.thing),e.thing.leaned=!1,this.take()),e.took&&e.thing?.held&&e.thing.drag({...this.info(),t:c})},n=(o,l=!1)=>{if(!e.on||o.pointerId!==e.id)return;e.on=!1,ne.classList.remove("ft-hand");const c=performance.now(),h=Math.hypot(e.x-e.x0,e.y-e.y0)<9;if(c-e.t>90&&(e.vx=e.vy=0),l||this.sound.wake(),this.state==="film"){if(l||!h||!e.film)return;this.player.silent?(this.player.sound(),be("#ft-s").classList.remove("on")):(this.player.paused||this.filmT>1.5)&&this.toggle();return}if(l||this.bless(),e.took&&e.thing){e.thing.held&&e.thing.drop(this.info()),e.thing&&this.state==="lean"&&(e.thing.leaned=!0,this.idle=0,this.hintAt=.55,(e.moved>6||c-e.t0>60)&&(be("#ft-t em").textContent=this.film(e.thing).more));return}if(!(l||!h||this.state==="sweep"))if(e.thing){const u=e.thing;this.lean(u),this.bless()}else this.state==="lean"&&this.unlean()};t.addEventListener("pointerup",o=>n(o)),t.addEventListener("pointercancel",o=>n(o,!0)),t.addEventListener("contextmenu",o=>o.preventDefault()),t.addEventListener("touchend",()=>this.sound.wake(),{passive:!0}),t.addEventListener("click",()=>this.sound.wake());for(const o of this.things){const l=document.querySelector(`[data-thing="${o.id}"]`);this.btn.set(o,l),l.addEventListener("focus",()=>{l.matches(":focus-visible")&&(this.keys=!0,this.over(o))}),l.addEventListener("blur",()=>this.over(null)),l.addEventListener("click",c=>{c.detail||(this.keys=!0,this.bless(),this.state==="lean"&&this.cur===o?o.auto():(this.state==="table"||this.state==="lean")&&this.lean(o))})}addEventListener("keydown",o=>{this.keys=!0;const l=o.target.closest?.("[data-ui]");if(o.key==="Escape")this.state==="film"||this.state==="go"?this.leave():this.state==="sweep"&&this.fresh?this.freshT=Math.max(this.freshT,ya):this.unlean();else if(this.state==="film"&&(o.key===" "||o.key==="Enter")&&!l){if(o.preventDefault(),o.repeat)return;this.player.silent?(this.player.sound(),be("#ft-s").classList.remove("on")):this.toggle()}else this.state==="film"&&(this.stir=this.filmT,ne.classList.remove("ft-quiet"))});const r=(o,l)=>be(o).addEventListener("click",l);r("#ft-r",()=>{this.state==="film"&&this.turn(!this.turned)}),r("#ft-x",()=>{this.state==="film"||this.state==="go"?this.leave():this.unlean()}),r("#ft-b",()=>this.anew()),r("#ft-p",()=>this.toggle()),r("#ft-w",()=>{this.bless(),this.sweep(!0)}),r("#ft-s",()=>{this.player.sound(),be("#ft-s").classList.remove("on")}),addEventListener("popstate",()=>{(this.state==="film"||this.state==="go")&&(this.popping=!0,this.pushed=!1,this.leave(),this.popping=!1)});const a=()=>{if(this.hidden=document.hidden,this.hidden){this.state==="film"&&!this.player.paused&&(this.player.v.pause(),this.asleep=!0),this.sound.quiet(),this.sound.ambient(!1);return}this.last=0,this.state!=="film"&&this.state!=="go"&&this.sound.ambient(!0),this.asleep&&(this.asleep=!1,this.state==="film"&&this.player.resume().then(o=>{be("#ft-s").classList.toggle("on",o&&this.player.silent),o||(ne.classList.add("ft-paused"),ne.classList.remove("ft-quiet"))}))};document.addEventListener("visibilitychange",a),addEventListener("pageshow",o=>{o.persisted&&(this.hidden=!1,a(),this.stage.r.getContext().isContextLost()?location.reload():(this.size(),this.stage.r.shadowMap.needsUpdate=!0))}),this.lost(),this.buttons()}asleep=!1;lost(){const t=this.stage.canvas;let e=0;t.addEventListener("webglcontextlost",i=>{i.preventDefault(),this.dead=!0,this.state!=="film"&&ne.classList.add("ft-flat"),clearTimeout(e),e=window.setTimeout(()=>{let n=9;try{n=+(sessionStorage.getItem(`${Bn}-lost`)??0),sessionStorage.setItem(`${Bn}-lost`,String(n+1))}catch{}n<1&&this.state!=="film"&&location.reload()},3e3)}),t.addEventListener("webglcontextrestored",()=>{clearTimeout(e),this.dead=!1,ne.classList.remove("ft-flat");for(const i of this.shots.values())i.dispose();this.shots.clear(),this.stage.again(),this.size(),this.last=0,this.state!=="film"&&this.frame(.001)})}dead=!1;cut(){const t=this.cur,e=this.stage,i={...e.pose,fov:e.cam.fov,aspect:void 0,eye:e.pose.eye.clone(),at:e.pose.at.clone()},{focus:n,ap:r}=e.lens;this.full&&t.leave(1,!0,1),this.fadeTape(1),this.light=1,this.home(),e.look(i),e.lens.focus=n,e.lens.ap=r,this.camera(this.wide,.5)}take(){const t=this.hand,e=t.thing;t.took=!0,ne.classList.add("ft-hand"),t.x0=t.x,t.y0=t.y,e.hush(),e.grab(this.info())}over(t){this.hover!==t&&(this.hover=t,be("#ft").style.cursor=t?"grab":"",this.state==="table"&&(this.titleAt=1,this.say(t)))}say(t){const e=be("#ft-t"),i=(r,a)=>{e.querySelector(r).textContent=a},n=this.touched();if(be("#ft-w").hidden=!n,ne.classList.toggle("ft-used",n),this.words=t,i("em",""),i("small",t&&typeof t=="object"&&this.state==="lean"?this.film(t).note:""),!t){e.classList.remove("on");return}if(t==="title")i("b",this.d.title),i("i",""),i("span",this.d.by);else if(t==="sweep")i("b",""),i("i",""),i("span",this.done()?this.d.sweep:this.d.enough);else{const r=this.film(t);i("b",r.name),i("i",r.time),i("span",r.line),this.calm&&this.state==="lean"&&i("em",r.how)}e.classList.add("on")}words=null;buttons(){if(!this.wide)return;const t=new Ue(this.wide.fov,this.stage.w/this.stage.h,1,600);t.position.copy(this.wide.eye),t.lookAt(this.wide.at),t.updateMatrixWorld();for(const[e,i]of this.btn){let n=1e9,r=-1e9,a=1e9,o=-1e9;for(let l=0;l<8;l++){const c=De(l&1?e.size.max.x:e.size.min.x,l&2?e.size.max.y:e.size.min.y,l&4?e.size.max.z:e.size.min.z).applyMatrix4(e.body.matrixWorld).project(t),h=(c.x*.5+.5)*this.stage.w,u=(.5-c.y*.5)*this.stage.h;n=Math.min(n,h),r=Math.max(r,h),a=Math.min(a,u),o=Math.max(o,u)}Object.assign(i.style,{left:`${n}px`,top:`${a}px`,width:`${r-n}px`,height:`${o-a}px`})}}fly=new Map;peel=new Map;sweepT=0;armX=null;armDir=1;alone=!1;fresh=!1;freshT=0;brushed=0;edge=60;brush(){if(this.calm||this.T-this.brushed<.12)return;const t=this.onWood(this.hand.x,this.hand.y,2),e=Math.sign(this.hand.vx)||1;for(const i of this.things){if(this.hops.has(i))continue;const n=i.root.position;Math.abs(n.x-t.x)<xa[i.id]+1.5&&Math.abs(n.z-t.z)<9&&(this.hops.set(i,{t:0,k:.16}),this.brushed=this.T,this.sound.play("table-nudge",{pan:bt(n.x/40,-1,1)*.6*e}))}}sweep(t=!1){if(this.state==="lean"&&this.unlean(),this.state!=="table"&&this.state!=="sweep")return;const e=this.hand;if(this.state==="table"&&(ne.classList.remove("ft-end"),this.state="sweep",this.sweepT=0,this.alone=t,this.say(null),be("#ft-w").hidden=!0,this.fly.clear(),this.hops.clear(),this.brushed=0,this.edge=this.rim(),this.armDir=t?1:Math.sign(e.x-e.x0)||1,this.armX=t?-this.edge:this.onWood(e.x0,e.y0,2).x,this.camera(this.wide,0),this.sound.play("arm-sweep")),t)return;this.alone=!1;const i=this.onWood(e.x,e.y,2).x;this.armX!==null&&Math.abs(i-this.armX)>.4&&(this.armDir=Math.sign(i-this.armX)),this.arm(i,bt(e.vx*.075,-150,150))}rim(){let t=30;const e=this.stage.cam,i=this.wide;this.stage.look(i);for(const n of[0,this.stage.h])for(const r of[0,this.stage.w]){const a=this.onWood(r,n);e.position.y>0&&Number.isFinite(a.x)&&a.z>-50&&(t=Math.max(t,Math.abs(a.x)))}return Math.min(t,90)+14}arm(t,e){if(this.armX===null){this.armX=t;return}const i=this.armX,n=Math.sign(t-i)||this.armDir,r=Math.min(i,t)-6,a=Math.max(i,t)+6;for(const o of this.things)!this.fly.has(o)&&o.root.position.x>r&&o.root.position.x<a&&this.launch(o,n,Math.max(56,Math.abs(e)));for(const[o,l]of this.tapes)if(!this.peel.has(o)&&l.position.x>r&&l.position.x<a){const c=Math.max(60,Math.abs(e))*n;this.peel.set(o,{v:De(c*(.9+Math.random()*.4),10+Math.random()*16,(Math.random()-.5)*26),w:De((Math.random()-.5)*7,(Math.random()-.5)*6,-n*Math.random()*6)}),this.sound.play("tape-off")}this.armX=t}bump(){const t=this.things.filter(e=>e.root.visible);for(const e of t){const i=this.fly.get(e);if(!(!i||i.gone))for(const n of t){if(e===n)continue;const r=e.root.position,a=n.root.position,o=Math.sign(i.v.x)||1,l=a.x-r.x,c=a.z-r.z,h=(xa[e.id]+xa[n.id])*.86,u=Math.hypot(l,c);if(l*o<0||u>h)continue;const f=this.fly.get(n);if(!f){this.launch(n,o,Math.abs(i.v.x)*1.08);continue}const d=(h-u)*.5,g=u||1;if(a.x+=l/g*d,a.z+=c/g*d*.6,r.x-=l/g*d*.5,Math.sign(f.v.x)===o&&Math.abs(f.v.x)<Math.abs(i.v.x)){const x=(f.v.x+i.v.x)/2;f.v.x=x*1.1,i.v.x=x*.95}}}}launch(t,e,i){this.fly.set(t,{v:De(i*e,5+Math.random()*9,(Math.random()-.45)*12),w:De((Math.random()-.5)*3,(Math.random()-.5)*5,-e*(.8+Math.random()*1.8)),gone:!1}),this.sound.crash(t.crash,e*.5),t.id==="loose-end"&&(this.lamp.level*=.2)}sweeping(t){this.sweepT+=t;const e=this.edge;this.hand.on||(this.alone=!0);let i=this.things.filter(h=>!this.fly.has(h)).length+this.d.films.filter(h=>!this.peel.has(h.id)).length;this.alone&&!this.fresh&&i&&(this.armX===null&&(this.armX=-e*this.armDir),this.arm(this.armX+this.armDir*t*130,95),this.armX*this.armDir>e&&(this.armX=-e*this.armDir)),this.bump();for(const h of this.things){const u=this.fly.get(h);if(!u||u.gone)continue;const f=h.root.position;Math.abs(u.v.x)<34&&(u.v.x=34*(Math.sign(u.v.x)||this.armDir)),f.addScaledVector(u.v,t),f.y<=0?(f.y=0,u.v.y<-6&&this.sound.crash(h.crash,bt(f.x/40,-1,1)),u.v.y=u.v.y<-4?-u.v.y*.24:0,u.v.x*=Math.exp(-.25*t),u.w.multiplyScalar(Math.exp(-2*t))):u.v.y-=260*t,h.root.rotation.x+=u.w.x*t,h.root.rotation.y+=u.w.y*t,h.root.rotation.z+=u.w.z*t*(f.y>.4?1:.4),Math.abs(f.x)>e&&(u.gone=!0,h.root.visible=!1,this.sound.crash(h.crash,bt(f.x/60,-1,1)))}for(const[h,u]of this.peel){const f=this.tapes.get(h);f.position.addScaledVector(u.v,t),u.v.y-=90*t,f.position.y<.05&&(f.position.y=.05,u.v.y=Math.abs(u.v.y)*.3,u.w.multiplyScalar(.6)),f.rotation.x+=u.w.x*t,f.rotation.y+=u.w.y*t,f.rotation.z+=u.w.z*t,Math.abs(f.position.x)>e&&(f.visible=!1)}if(i=this.things.filter(h=>h.root.visible).length,!this.fresh&&this.sweepT>14)for(const h of this.things)h.root.visible=!1,i=0;const n=this.mode==="tall",r=n?[this.credit1,this.credit2]:[this.credit],a=h=>{for(const u of[this.credit,this.credit1,this.credit2])u.visible=r.includes(u),u.material.opacity=h};if(!this.fresh){if(this.pen.uPen.value=this.pen2.uPen.value=0,a(1),this.lightTo=1,!i){ne.classList.add("ft-end"),this.freshT=0,this.fresh=!0,this.mem={},this.at={},this.save(),C0();for(const h of this.shots.values())h.dispose();this.shots.clear(),this.sound.play("name-written")}return}this.freshT+=t;const o=(h,u)=>{const f=bt((this.freshT-h)/(u-h));return 1.05*(f<1?f*f*(3-2*f):1)};this.pen.uPen.value=n?o(0,.7):o(0,1.5),this.pen2.uPen.value=o(.6,1.6);const l=this.freshT-ya;if(l<0){a(1);return}if(ne.classList.remove("ft-end"),a(1-J(0,.6,l)),this.peel.size){this.peel.clear();for(const[h,u]of this.tapes){const[f,d,g]=ms[this.mode].tape[h];u.visible=!0,u.position.set(f,.03,d),u.rotation.set(0,g,0),u.material.opacity=0}}for(const h of this.tapes.values()){const u=h.material;u.opacity=se(u.opacity,1,3,t)}let c=!0;[1,8,0,6,2,4,3,5,7].forEach((h,u)=>{const f=this.things[h],d=.25+u*.2,g=bt((l-d)/.34),[x,m,p]=ms[this.mode].at[f.id];if(l<d){c=!1;return}this.fly.has(f)&&(this.fly.delete(f),f.root.visible=!0,f.tries=0,f.set(0),this.btn.get(f)?.removeAttribute("data-used"),f.root.position.set(x,9,m),f.root.rotation.set(.05,p+.12,-.04));const _=f.root.position.y;f.root.position.y=9*(1-g*g),f.root.rotation.set(.05*(1-g),p+.12*(1-g),-.04*(1-g)),_>.01&&g>=1&&(f.root.position.y=0,this.sound.play("thing-down",{k:u/8})),g<1&&(c=!1)}),c&&(this.fresh=!1,this.fly.clear(),this.armX=null,this.state="table",this.idle=0,this.hintAt=1.2,this.size(),this.titleAt=0,this.say("title"))}hz=16.7;ms=16.7;msN=0;slow=!1;patience=260;metronome(){const t=[];let e=0;const i=n=>{if(e&&t.push(n-e),e=n,this.state==="load"&&t.length<90&&requestAnimationFrame(i),t.length>5){const r=[...t].sort((a,o)=>a-o);this.hz=bt(r[Math.floor(r.length*.35)],4,34)}};requestAnimationFrame(i)}loop=t=>{if(requestAnimationFrame(this.loop),this.step||this.hidden||this.dead&&this.state!=="film")return;const e=this.last?Math.min(this.state==="film"?.6:.05,(t-this.last)/1e3):.016;this.last&&this.pace(t-this.last),this.last=t,this.frame(e)};pace(t){if(t>200)return;this.ms=rt(this.ms,t,.06),this.msN++;const e=this.stage,i=this.state==="film";if(!(this.msN<70))if(this.ms>this.hz*1.7&&this.ms>21){if(i){this.slow=!0;return}e.scale>.5&&this.state==="table"&&(this.raised&&(this.patience*=3),this.raised=!1,this.msN=0,e.scale=Math.max(.5,e.scale*.84),e.size(e.w,e.h,e.dpr))}else this.ms<this.hz*1.25&&e.scale<1&&this.state==="table"&&this.msN>this.patience&&(this.msN=0,this.raised=!0,e.scale=Math.min(1,e.scale*1.19),e.size(e.w,e.h,e.dpr))}raised=!1;frame(t){const e=this.state,i=this.stage.lens;if(e==="film"){this.filming(t);return}if(this.T+=t,this.idle+=t,e==="go"?this.going(t):e==="back"?this.backing(t):e==="sweep"?this.sweeping(t):!this.calm&&this.idle>this.hintAt&&this.nudge(),this.state==="film")return;const n=this.state;n==="table"&&this.titleAt>0&&!this.hover&&(this.titleAt-=t)<=0&&(this.words!=="sweep"?this.say(this.done()?"sweep":"title"):this.done()||(this.words=null,this.titleAt=6));let r=e!=="table"||this.hand.on||this.waking>0||this.hops.size>0||this.camT<1;for(const o of this.things){const l=this.calm?0:this.hover===o&&!this.hand.on&&e==="table"||e==="lean"&&this.cur===o&&!o.held?1:0;o.close=se(o.close,l,7,t),r||=o.close>.01,o.root.visible&&(e!=="go"||o===this.cur||this.k<.6)&&o.tick(t,this.T)}if((e==="table"||e==="lean"||e==="go")&&this.jumping(t),n==="go"&&this.cur.rideIn&&!this.calm)this.camT=1,this.look(this.cur.rideIn(this.k,this.from,this.to));else if(this.camT<1){this.camT=Math.min(1,this.camT+t/this.camD);const o=e==="go",l=this.calm?this.camT<.5?0:1:Rs(this.camT),c=this.stage.between(this.from,this.to,l);this.stage.look(c),i.focus=c.focus??c.eye.distanceTo(c.at),i.ap=o||e==="back"?rt(this.from.ap??0,this.to.ap??0,l):c.ap??0,this.calm&&(i.fade=Math.abs(this.camT*2-1))}else this.calm&&e!=="go"&&(i.fade=1);if(n==="table"||n==="lean")for(const o of this.tapes.values()){const l=o.material,c=n==="lean"?0:1;l.opacity=se(l.opacity,c,c?7:16,t)}const a=this.cur?.jolt??0;a>.01&&this.stage.shake(a,this.T),this.light=se(this.light,this.lightTo,11,t),this.warm=se(this.warm,this.lamp.warm,1.6,t),e!=="go"&&e!=="back"&&(this.stage.spark.intensity=se(this.stage.spark.intensity,0,6,t)),this.stage.dim=bt(this.light*1.02),this.lit(),this.shade+=t,(r||this.shade>.4||this.things.some(o=>o.stirs))&&(this.shade=0,this.stage.r.shadowMap.needsUpdate=!0),this.draw()}thump(t,e,i,n){if(!this.calm)for(const r of this.things)r!==n&&this.hops.set(r,{t:-Math.hypot(r.root.position.x-t,r.root.position.z-e)*.0055,k:i})}jumping(t){if(this.waking>0){const e=this.waking;this.waking-=t;const i=this.waking>.3?.25:this.waking>.22?.8:this.waking>0?.04:1;this.lamp.level=i,this.light=this.lightTo=i,e>0&&this.waking<=0&&this.thump(-44,8,1.6)}for(const[e,i]of this.hops){i.t+=t;const n=i.t<0?0:i.t/.34,r=ms[this.mode].at[e.id][2],a=n<1?4*n*(1-n):n<1.5?.22*4*(n-1)*2*(1.5-n)*2:0;e.root.position.y=2.6*i.k*a,e.root.rotation.set(-.05*i.k*a,r+.05*i.k*a,.035*i.k*a),n>=1.5&&(e.root.position.y=0,e.root.rotation.set(0,r,0),this.hops.delete(e))}}lit(){const t=this.stage,e=this.light*(this.state==="sweep"?1:rt(.35,1,this.lamp.level)),i=this.warm;t.key.intensity=212*e*rt(1,.94,i)*(this.mode==="tall"?1.35:1);for(const n of this.tapes.values())n.material.emissiveIntensity=.3*this.light*this.light;t.key.color.setRGB(1,rt(.87,.7,i),rt(.72,.42,i)),t.amb.intensity=.34*(.2+.8*this.light)*(this.lightTo<.05?this.light*3:1),t.win.intensity=.2*(.15+.85*this.light)*Math.min(1,this.light*4+(this.state==="sweep"?1:0)),t.scene.environmentIntensity=.55*bt(this.light,0,1)}draw(){this.stage.scene.updateMatrixWorld();for(const r of this.things)r.proj.update(),r.update();const t=this.state,e=this.cur,i=!!e&&this.goal(e),n=!i&&(t==="go"&&this.k>.62||t==="film"||t==="back"&&!this.plain&&this.k<(this.full?e?.id==="one-turn"?.6:.2:e.stay));if(t!=="sweep"){for(const r of this.things)r.root.visible=!n||r===e;for(const r of this.tapes.values())r.visible=!n;this.credit.visible=this.credit1.visible=this.credit2.visible=!1}this.stage.render(this.T)}nudge(){if(this.hand.on){this.idle=0;return}if(this.idle=0,this.state==="lean"){const n=be("#ft-t em");this.cur&&!n.textContent&&(n.textContent=this.film(this.cur).how),this.cur?.hint(),this.hintAt=4.2;return}const t=this.things.filter(n=>n.used<.98),e=[2,5,8,6,1,7,3,4,0];if(!t.length)return;let i;for(let n=0;n<e.length&&!i;n++){const r=this.things[e[this.hintN++%e.length]];r.used<.98&&(i=r)}i?.hint(),this.hintAt=this.hintN<8?.42:2.6+Math.random()*1.8}}const ya=8,gm=JSON.parse(be("#ft-d").textContent),_m=(()=>{try{return!!document.createElement("canvas").getContext("webgl2")&&!new URLSearchParams(location.search).has("flat")}catch{return!1}})();if(_m){const s=new mm(gm);s.start().catch(t=>{console.warn(t),ne.classList.add("ft-flat")}),new URLSearchParams(location.search).has("step")&&(window.table=s)}else ne.classList.add("ft-flat");
