(()=>{var zu=0,Xc=1,Hu=2;var ma=1,Vu=2,dr=3,as=0,oi=1,Ye=2,zn=0,pr=1,ga=2,qc=3,Yc=4,Gu=5;var bs=100,Wu=101,Xu=102,qu=103,Yu=104,Ku=200,Zu=201,Ju=202,$u=203,Kc=204,Zc=205,Qu=206,ju=207,tf=208,ef=209,nf=210,sf=211,rf=212,af=213,of=214,Ao=0,Ro=1,Co=2,nr=3,Io=4,Lo=5,Do=6,No=7,rl=0,lf=1,cf=2,yn=0,xa=1,_a=2,ya=3,ws=4,va=5,Ma=6,Sa=7;var Jc=300,Ts=301,mr=302,al=303,ol=304,Po=1e3,pn=1001,Uo=1002,be=1003,hf=1004;var Es=1005;var wi=1006,ll=1007;var Hn=1008;var mi=1009,$c=1010,Qc=1011,gr=1012,cl=1013,ki=1014,Yi=1015,Ke=1016,hl=1017,ul=1018,As=1020,jc=35902,th=35899,eh=1021,ih=1022,Bi=1023,Fn=1026,Vn=1027,fl=1028,dl=1029,os=1030,pl=1031;var ml=1033,ba=33776,wa=33777,Ta=33778,Ea=33779,gl=35840,xl=35841,_l=35842,yl=35843,vl=36196,Ml=37492,Sl=37496,bl=37488,wl=37489,Aa=37490,Tl=37491,El=37808,Al=37809,Rl=37810,Cl=37811,Il=37812,Ll=37813,Dl=37814,Nl=37815,Pl=37816,Ul=37817,Fl=37818,Ol=37819,kl=37820,Bl=37821,zl=36492,Hl=36494,Vl=36495,Gl=36283,Wl=36284,Ra=36285,Xl=36286;var Xr=2300,Fo=2301,To=2302,kc=2303,Bc=2400,zc=2401,Hc=2402;var uf=3200;var ql=0,ff=1,Gn="",Oe="srgb",qr="srgb-linear",Yr="linear",pe="srgb";var Eo=7680;var df=519,pf=512,mf=513,gf=514,nh=515,xf=516,_f=517,sh=518,rh=519,ah=35044,oh=35048;var Rs="300 es",qi=2e3,sr=2001;function Xd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yf(){let i=Kr("canvas");return i.style.display="block",i}var ou={},rr=null;function Zr(...i){let t="THREE."+i.shift();rr?rr("log",t,...i):console.log(t,...i)}function vf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Gt(...i){i=vf(i);let t="THREE."+i.shift();if(rr)rr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Yt(...i){i=vf(i);let t="THREE."+i.shift();if(rr)rr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Gr(...i){let t=i.join(" ");t in ou||(ou[t]=!0,Gt(...i))}function Mf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Sf={[Ao]:Ao,[Co]:Do,[Io]:Io,[nr]:Lo,[Ro]:Ro,[Do]:Co,[No]:No,[Lo]:nr},mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},fi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lu=1234567,er=Math.PI/180,ar=180/Math.PI;function ls(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fi[i&255]+fi[i>>8&255]+fi[i>>16&255]+fi[i>>24&255]+"-"+fi[t&255]+fi[t>>8&255]+"-"+fi[t>>16&15|64]+fi[t>>24&255]+"-"+fi[e&63|128]+fi[e>>8&255]+"-"+fi[e>>16&255]+fi[e>>24&255]+fi[n&255]+fi[n>>8&255]+fi[n>>16&255]+fi[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function lh(i,t){return(i%t+t)%t}function Yd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Kd(i,t,e){return i!==t?(e-i)/(t-i):0}function Wr(i,t,e){return(1-e)*i+e*t}function Zd(i,t,e,n){return Wr(i,t,1-Math.exp(-e*n))}function Jd(i,t=1){return t-Math.abs(lh(i,t*2)-t)}function $d(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Qd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function jd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function tp(i,t){return i+Math.random()*(t-i)}function ep(i){return i*(.5-Math.random())}function ip(i){i!==void 0&&(lu=i);let t=lu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function np(i){return i*er}function sp(i){return i*ar}function rp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ap(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ch(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function op(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),m=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*m,o*c);break;case"YXY":i.set(l*m,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*m,o*h,o*c);break;default:Gt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hh(i,t){if(t.constructor===Float32Array)return i;let e=Yl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function uh(i,t){if(t.constructor===Float32Array)return i;let e=Yl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ca={DEG2RAD:er,RAD2DEG:ar,generateUUID:ls,clamp:ce,euclideanModulo:lh,mapLinear:Yd,inverseLerp:Kd,lerp:Wr,damp:Zd,pingpong:Jd,smoothstep:$d,smootherstep:Qd,randInt:jd,randFloat:tp,randFloatSpread:ep,seededRandom:ip,degToRad:np,radToDeg:sp,isPowerOfTwo:rp,ceilPowerOfTwo:ap,floorPowerOfTwo:ch,setQuaternionFromProperEuler:op,normalize:uh,denormalize:hh},Ot=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],m=r[a+1],g=r[a+2],_=r[a+3];if(u!==_||l!==f||c!==m||h!==g){let d=l*f+c*m+h*g+u*_;d<0&&(f=-f,m=-m,g=-g,_=-_,d=-d);let p=1-o;if(d<.9995){let y=Math.acos(d),v=Math.sin(y);p=Math.sin(p*y)/v,o=Math.sin(o*y)/v,l=l*p+f*o,c=c*p+m*o,h=h*p+g*o,u=u*p+_*o}else{l=l*p+f*o,c=c*p+m*o,h=h*p+g*o,u=u*p+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*m-c*f,t[e+1]=l*g+h*f+c*u-o*m,t[e+2]=c*g+h*m+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u-f*m*g;break;case"YXZ":this._x=f*h*u+c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u+f*m*g;break;case"ZXY":this._x=f*h*u-c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u-f*m*g;break;case"ZYX":this._x=f*h*u-c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u+f*m*g;break;case"YZX":this._x=f*h*u+c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u-f*m*g;break;case"XZY":this._x=f*h*u-c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u+f*m*g;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mc.copy(this).projectOnVector(t),this.sub(mc)}reflect(t){return this.sub(mc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mc=new k,cu=new gn,Jt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],m=n[5],g=n[8],_=s[0],d=s[3],p=s[6],y=s[1],v=s[4],M=s[7],A=s[2],S=s[5],x=s[8];return r[0]=a*_+o*y+l*A,r[3]=a*d+o*v+l*S,r[6]=a*p+o*M+l*x,r[1]=c*_+h*y+u*A,r[4]=c*d+h*v+u*S,r[7]=c*p+h*M+u*x,r[2]=f*_+m*y+g*A,r[5]=f*d+m*v+g*S,r[8]=f*p+m*M+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,m=c*r-a*l,g=e*u+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=m*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Gr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gc.makeScale(t,e)),this}rotate(t){return Gr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gc.makeRotation(-t)),this}translate(t,e){return Gr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gc=new Jt,hu=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uu=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lp(){let i={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pe&&(s.r=Un(s.r),s.g=Un(s.g),s.b=Un(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gn?Yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qr]:{primaries:t,whitePoint:n,transfer:Yr,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),i}var se=lp();function Un(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Os,Oo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Os===void 0&&(Os=Kr("canvas")),Os.width=t.width,Os.height=t.height;let s=Os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Kr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Un(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Un(e[n]/255)*255):e[n]=Un(e[n]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cp=0,or=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xc(s[a].image)):r.push(xc(s[a]))}else r=xc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var hp=0,_c=new k,Ti=class i extends mn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=pn,s=pn,r=wi,a=Hn,o=Bi,l=mi,c=i.DEFAULT_ANISOTROPY,h=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=ls(),this.name="",this.source=new or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_c).x}get height(){return this.source.getSize(_c).y}get depth(){return this.source.getSize(_c).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Po:t.x=t.x-Math.floor(t.x);break;case pn:t.x=t.x<0?0:1;break;case Uo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Po:t.y=t.y-Math.floor(t.y);break;case pn:t.y=t.y<0?0:1;break;case Uo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ti.DEFAULT_IMAGE=null;Ti.DEFAULT_MAPPING=Jc;Ti.DEFAULT_ANISOTROPY=1;var Ce=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],m=l[5],g=l[9],_=l[2],d=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+d)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,M=(m+1)/2,A=(p+1)/2,S=(h+f)/4,x=(u+_)/4,w=(g+d)/4;return v>M&&v>A?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=x/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=w/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=w/r),this.set(n,s,r,e),this}let y=Math.sqrt((d-g)*(d-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(d-g)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ko=class extends mn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ti({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:wi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new or(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ke=class extends ko{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ys=class extends Ti{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bo=class extends Ti{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var he=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,f,m,g,_,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,m,g,_,d)}set(t,e,n,s,r,a,o,l,c,h,u,f,m,g,_,d){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=m,p[7]=g,p[11]=_,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ks.setFromMatrixColumn(t,0).length(),r=1/ks.setFromMatrixColumn(t,1).length(),a=1/ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,m=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+g*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=g+m*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,m=l*u,g=c*h,_=c*u;e[0]=f+_*o,e[4]=g*o-m,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,m=l*u,g=c*h,_=c*u;e[0]=f-_*o,e[4]=-a*u,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,m=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-m,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,m=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+m,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*u+g,e[10]=f-_*u}else if(t.order==="XZY"){let f=a*l,m=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=a*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(up,t,fp)}lookAt(t,e,n){let s=this.elements;return Ui.subVectors(t,e),Ui.lengthSq()===0&&(Ui.z=1),Ui.normalize(),Jn.crossVectors(n,Ui),Jn.lengthSq()===0&&(Math.abs(n.z)===1?Ui.x+=1e-4:Ui.z+=1e-4,Ui.normalize(),Jn.crossVectors(n,Ui)),Jn.normalize(),Za.crossVectors(Ui,Jn),s[0]=Jn.x,s[4]=Za.x,s[8]=Ui.x,s[1]=Jn.y,s[5]=Za.y,s[9]=Ui.y,s[2]=Jn.z,s[6]=Za.z,s[10]=Ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],m=n[13],g=n[2],_=n[6],d=n[10],p=n[14],y=n[3],v=n[7],M=n[11],A=n[15],S=s[0],x=s[4],w=s[8],I=s[12],L=s[1],P=s[5],F=s[9],z=s[13],D=s[2],X=s[6],K=s[10],G=s[14],rt=s[3],W=s[7],it=s[11],at=s[15];return r[0]=a*S+o*L+l*D+c*rt,r[4]=a*x+o*P+l*X+c*W,r[8]=a*w+o*F+l*K+c*it,r[12]=a*I+o*z+l*G+c*at,r[1]=h*S+u*L+f*D+m*rt,r[5]=h*x+u*P+f*X+m*W,r[9]=h*w+u*F+f*K+m*it,r[13]=h*I+u*z+f*G+m*at,r[2]=g*S+_*L+d*D+p*rt,r[6]=g*x+_*P+d*X+p*W,r[10]=g*w+_*F+d*K+p*it,r[14]=g*I+_*z+d*G+p*at,r[3]=y*S+v*L+M*D+A*rt,r[7]=y*x+v*P+M*X+A*W,r[11]=y*w+v*F+M*K+A*it,r[15]=y*I+v*z+M*G+A*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],m=t[14],g=t[3],_=t[7],d=t[11],p=t[15],y=l*m-c*f,v=o*m-c*u,M=o*f-l*u,A=a*m-c*h,S=a*f-l*h,x=a*u-o*h;return e*(_*y-d*v+p*M)-n*(g*y-d*A+p*S)+s*(g*v-_*A+p*x)-r*(g*M-_*S+d*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],m=t[11],g=t[12],_=t[13],d=t[14],p=t[15],y=e*o-n*a,v=e*l-s*a,M=e*c-r*a,A=n*l-s*o,S=n*c-r*o,x=s*c-r*l,w=h*_-u*g,I=h*d-f*g,L=h*p-m*g,P=u*d-f*_,F=u*p-m*_,z=f*p-m*d,D=y*z-v*F+M*P+A*L-S*I+x*w;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/D;return t[0]=(o*z-l*F+c*P)*X,t[1]=(s*F-n*z-r*P)*X,t[2]=(_*x-d*S+p*A)*X,t[3]=(f*S-u*x-m*A)*X,t[4]=(l*L-a*z-c*I)*X,t[5]=(e*z-s*L+r*I)*X,t[6]=(d*M-g*x-p*v)*X,t[7]=(h*x-f*M+m*v)*X,t[8]=(a*F-o*L+c*w)*X,t[9]=(n*L-e*F-r*w)*X,t[10]=(g*S-_*M+p*y)*X,t[11]=(u*M-h*S-m*y)*X,t[12]=(o*I-a*P-l*w)*X,t[13]=(e*P-n*I+s*w)*X,t[14]=(_*v-g*A-d*y)*X,t[15]=(h*A-u*v+f*y)*X,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,m=r*h,g=r*u,_=a*h,d=a*u,p=o*u,y=l*c,v=l*h,M=l*u,A=n.x,S=n.y,x=n.z;return s[0]=(1-(_+p))*A,s[1]=(m+M)*A,s[2]=(g-v)*A,s[3]=0,s[4]=(m-M)*S,s[5]=(1-(f+p))*S,s[6]=(d+y)*S,s[7]=0,s[8]=(g+v)*x,s[9]=(d-y)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ks.set(s[0],s[1],s[2]).length(),o=ks.set(s[4],s[5],s[6]).length(),l=ks.set(s[8],s[9],s[10]).length();r<0&&(a=-a),en.copy(this);let c=1/a,h=1/o,u=1/l;return en.elements[0]*=c,en.elements[1]*=c,en.elements[2]*=c,en.elements[4]*=h,en.elements[5]*=h,en.elements[6]*=h,en.elements[8]*=u,en.elements[9]*=u,en.elements[10]*=u,e.setFromRotationMatrix(en),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=qi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),m=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===qi)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===sr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=qi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),m=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===qi)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===sr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ks=new k,en=new he,up=new k(0,0,0),fp=new k(1,1,1),Jn=new k,Za=new k,Ui=new k,fu=new he,du=new gn,On=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return du.setFromEuler(this),this.setFromQuaternion(du,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var Jr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dp=0,pu=new k,Bs=new gn,In=new he,Ja=new k,Nr=new k,pp=new k,mp=new gn,mu=new k(1,0,0),gu=new k(0,1,0),xu=new k(0,0,1),_u={type:"added"},gp={type:"removed"},zs={type:"childadded",child:null},yc={type:"childremoved",child:null},Be=class i extends mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new On,n=new gn,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Jt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(mu,t)}rotateY(t){return this.rotateOnAxis(gu,t)}rotateZ(t){return this.rotateOnAxis(xu,t)}translateOnAxis(t,e){return pu.copy(t).applyQuaternion(this.quaternion),this.position.add(pu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mu,t)}translateY(t){return this.translateOnAxis(gu,t)}translateZ(t){return this.translateOnAxis(xu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ja.copy(t):Ja.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(Nr,Ja,this.up):In.lookAt(Ja,Nr,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(In),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_u),zs.child=t,this.dispatchEvent(zs),zs.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gp),yc.child=t,this.dispatchEvent(yc),yc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_u),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,t,pp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,mp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Be.DEFAULT_UP=new k(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var an=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},xp={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let d=e.getJointPose(_,n),p=this._getHandJoint(c,_);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new an;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},$a={h:0,s:0,l:0};function vc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var At=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=lh(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=vc(a,r,t+1/3),this.g=vc(a,r,t),this.b=vc(a,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let n=bf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}copyLinearToSRGB(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return se.workingToColorSpace(di.copy(this),t),Math.round(ce(di.r*255,0,255))*65536+Math.round(ce(di.g*255,0,255))*256+Math.round(ce(di.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(di.copy(this),e);let n=di.r,s=di.g,r=di.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(di.copy(this),e),t.r=di.r,t.g=di.g,t.b=di.b,t}getStyle(t=Oe){se.workingToColorSpace(di.copy(this),t);let e=di.r,n=di.g,s=di.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($n),this.setHSL($n.h+t,$n.s+e,$n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($n),t.getHSL($a);let n=Wr($n.h,$a.h,e),s=Wr($n.s,$a.s,e),r=Wr($n.l,$a.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},di=new At;At.NAMES=bf;var $r=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new At(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},vs=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},nn=new k,Ln=new k,Mc=new k,Dn=new k,Hs=new k,Vs=new k,yu=new k,Sc=new k,bc=new k,wc=new k,Tc=new Ce,Ec=new Ce,Ac=new Ce,dn=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),nn.subVectors(t,e),s.cross(nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){nn.subVectors(s,e),Ln.subVectors(n,e),Mc.subVectors(t,e);let a=nn.dot(nn),o=nn.dot(Ln),l=nn.dot(Mc),c=Ln.dot(Ln),h=Ln.dot(Mc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Dn.x),l.addScaledVector(a,Dn.y),l.addScaledVector(o,Dn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Tc.setScalar(0),Ec.setScalar(0),Ac.setScalar(0),Tc.fromBufferAttribute(t,e),Ec.fromBufferAttribute(t,n),Ac.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Tc,r.x),a.addScaledVector(Ec,r.y),a.addScaledVector(Ac,r.z),a}static isFrontFacing(t,e,n,s){return nn.subVectors(n,e),Ln.subVectors(t,e),nn.cross(Ln).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return nn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),nn.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Hs.subVectors(s,n),Vs.subVectors(r,n),Sc.subVectors(t,n);let l=Hs.dot(Sc),c=Vs.dot(Sc);if(l<=0&&c<=0)return e.copy(n);bc.subVectors(t,s);let h=Hs.dot(bc),u=Vs.dot(bc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Hs,a);wc.subVectors(t,r);let m=Hs.dot(wc),g=Vs.dot(wc);if(g>=0&&m<=g)return e.copy(r);let _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Vs,o);let d=h*g-m*u;if(d<=0&&u-h>=0&&m-g>=0)return yu.subVectors(r,s),o=(u-h)/(u-h+(m-g)),e.copy(s).addScaledVector(yu,o);let p=1/(d+_+f);return a=_*p,o=f*p,e.copy(n).addScaledVector(Hs,a).addScaledVector(Vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,sn):sn.fromBufferAttribute(r,a),sn.applyMatrix4(t.matrixWorld),this.expandByPoint(sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qa.copy(n.boundingBox)),Qa.applyMatrix4(t.matrixWorld),this.union(Qa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,sn),sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Pr),ja.subVectors(this.max,Pr),Gs.subVectors(t.a,Pr),Ws.subVectors(t.b,Pr),Xs.subVectors(t.c,Pr),Qn.subVectors(Ws,Gs),jn.subVectors(Xs,Ws),ms.subVectors(Gs,Xs);let e=[0,-Qn.z,Qn.y,0,-jn.z,jn.y,0,-ms.z,ms.y,Qn.z,0,-Qn.x,jn.z,0,-jn.x,ms.z,0,-ms.x,-Qn.y,Qn.x,0,-jn.y,jn.x,0,-ms.y,ms.x,0];return!Rc(e,Gs,Ws,Xs,ja)||(e=[1,0,0,0,1,0,0,0,1],!Rc(e,Gs,Ws,Xs,ja))?!1:(to.crossVectors(Qn,jn),e=[to.x,to.y,to.z],Rc(e,Gs,Ws,Xs,ja))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Nn=[new k,new k,new k,new k,new k,new k,new k,new k],sn=new k,Qa=new xn,Gs=new k,Ws=new k,Xs=new k,Qn=new k,jn=new k,ms=new k,Pr=new k,ja=new k,to=new k,gs=new k;function Rc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){gs.fromArray(i,r);let o=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=t.dot(gs),c=e.dot(gs),h=n.dot(gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Xe=new k,eo=new Ot,_p=0,ei=class extends mn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_p++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ah,this.updateRanges=[],this.gpuType=Yi,this.version=0,this._normalizationScale=t!==void 0?Yl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)eo.fromBufferAttribute(this,e),eo.applyMatrix3(t),this.setXY(e,eo.x,eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):uh(t,this.array)}};var Qr=class extends ei{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var jr=class extends ei{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ve=class extends ei{constructor(t,e,n){super(new Float32Array(t),e,n)}},yp=new xn,Ur=new k,Cc=new k,on=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):yp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);let e=Ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add(Cc)),this.expandByPoint(Ur.copy(t.center).sub(Cc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vp=0,Xi=new he,Ic=new Be,qs=new k,Fi=new xn,Fr=new xn,ti=new k,pi=class i extends mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xd(t)?jr:Qr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xi.makeRotationFromQuaternion(t),this.applyMatrix4(Xi),this}rotateX(t){return Xi.makeRotationX(t),this.applyMatrix4(Xi),this}rotateY(t){return Xi.makeRotationY(t),this.applyMatrix4(Xi),this}rotateZ(t){return Xi.makeRotationZ(t),this.applyMatrix4(Xi),this}translate(t,e,n){return Xi.makeTranslation(t,e,n),this.applyMatrix4(Xi),this}scale(t,e,n){return Xi.makeScale(t,e,n),this.applyMatrix4(Xi),this}lookAt(t){return Ic.lookAt(t),Ic.updateMatrix(),this.applyMatrix4(Ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ve(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Fi.setFromBufferAttribute(r),this.morphTargetsRelative?(ti.addVectors(this.boundingBox.min,Fi.min),this.boundingBox.expandByPoint(ti),ti.addVectors(this.boundingBox.max,Fi.max),this.boundingBox.expandByPoint(ti)):(this.boundingBox.expandByPoint(Fi.min),this.boundingBox.expandByPoint(Fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new on);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Fi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Fr.setFromBufferAttribute(o),this.morphTargetsRelative?(ti.addVectors(Fi.min,Fr.min),Fi.expandByPoint(ti),ti.addVectors(Fi.max,Fr.max),Fi.expandByPoint(ti)):(Fi.expandByPoint(Fr.min),Fi.expandByPoint(Fr.max))}Fi.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ti.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ti));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ti.fromBufferAttribute(o,c),l&&(qs.fromBufferAttribute(t,c),ti.add(qs)),s=Math.max(s,n.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ei(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new k,l[I]=new k;let h=new k,u=new k,f=new k,m=new Ot,g=new Ot,_=new Ot,d=new k,p=new k;function y(I,L,P){c[I]=c[L]=c[P]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,L),f.fromBufferAttribute(n,P),m.fromBufferAttribute(r,I),g.fromBufferAttribute(r,L),_.fromBufferAttribute(r,P),u.sub(h),f.sub(h),g.sub(m),_.sub(m);let F=1/(g.x*_.y-_.x*g.y);isFinite(F)&&(d.copy(u).multiplyScalar(_.y).addScaledVector(f,-g.y).multiplyScalar(F),p.copy(f).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(F),o[I].add(d),o[L].add(d),o[P].add(d),l[I].add(p),l[L].add(p),l[P].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let I=0,L=v.length;I<L;++I){let P=v[I],F=P.start,z=P.count;for(let D=F,X=F+z;D<X;D+=3)y(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let M=new k,A=new k,S=new k,x=new k;function w(I){S.fromBufferAttribute(s,I),x.copy(S);let L=o[I];M.copy(L),M.sub(S.multiplyScalar(S.dot(L))).normalize(),A.crossVectors(x,L);let F=A.dot(l[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,F)}for(let I=0,L=n.count;I<L;++I)c[I]&&w(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ei(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let f=0,m=t.count;f<m;f+=3){let g=t.getX(f+0),_=t.getX(f+1),d=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,d),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ti.fromBufferAttribute(t,e),ti.normalize(),t.setXYZ(e,ti.x,ti.y,ti.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),m=0,g=0;for(let _=0,d=l.length;_<d;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[m++]}return new ei(f,h,u)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],m=t(f,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ah,this.updateRanges=[],this.version=0,this.uuid=ls()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=vu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=vu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ls()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Si=new k,ta=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Yl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Si.fromBufferAttribute(this,e),Si.applyMatrix4(t),this.setXYZ(e,Si.x,Si.y,Si.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Si.fromBufferAttribute(this,e),Si.applyNormalMatrix(t),this.setXYZ(e,Si.x,Si.y,Si.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Si.fromBufferAttribute(this,e),Si.transformDirection(t),this.setXYZ(e,Si.x,Si.y,Si.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Zr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ei(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Zr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):uh(t,this.data.array)}},Lc=new k,Mp=new k,Sp=new Jt,rn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Lc.subVectors(n,e).cross(Mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Lc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Sp.getNormalMatrix(t),s=this.coplanarPoint(Lc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},bp=0,_n=class extends mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=pr,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kc,this.blendDst=Zc,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Eo,this.stencilZFail=Eo,this.stencilZPass=Eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new At().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new rn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},cr=class extends _n{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ys,Or=new k,Ks=new k,Zs=new k,Js=new Ot,kr=new Ot,wf=new he,io=new k,Br=new k,no=new k,Mu=new Ot,Dc=new Ot,Su=new Ot,ea=class extends Be{constructor(t=new cr){if(super(),this.isSprite=!0,this.type="Sprite",Ys===void 0){Ys=new pi;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zo(e,5);Ys.setIndex([0,1,2,0,2,3]),Ys.setAttribute("position",new ta(n,3,0,!1)),Ys.setAttribute("uv",new ta(n,2,3,!1))}this.geometry=Ys,this.material=t,this.center=new Ot(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Yt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ks.setFromMatrixScale(this.matrixWorld),wf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Zs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ks.multiplyScalar(-Zs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;so(io.set(-.5,-.5,0),Zs,a,Ks,s,r),so(Br.set(.5,-.5,0),Zs,a,Ks,s,r),so(no.set(.5,.5,0),Zs,a,Ks,s,r),Mu.set(0,0),Dc.set(1,0),Su.set(1,1);let o=t.ray.intersectTriangle(io,Br,no,!1,Or);if(o===null&&(so(Br.set(-.5,.5,0),Zs,a,Ks,s,r),Dc.set(0,1),o=t.ray.intersectTriangle(io,no,Br,!1,Or),o===null))return;let l=t.ray.origin.distanceTo(Or);l<t.near||l>t.far||e.push({distance:l,point:Or.clone(),uv:dn.getInterpolation(Or,io,Br,no,Mu,Dc,Su,new Ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function so(i,t,e,n,s,r){Js.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(kr.x=r*Js.x-s*Js.y,kr.y=s*Js.x+r*Js.y):kr.copy(Js),i.copy(t),i.x+=kr.x,i.y+=kr.y,i.applyMatrix4(wf)}var Pn=new k,Nc=new k,ro=new k,ao=new k,ia=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pn.copy(this.origin).addScaledVector(this.direction,e),Pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Nc.copy(t).add(e).multiplyScalar(.5),ro.copy(e).sub(t).normalize(),ao.copy(this.origin).sub(Nc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ro),o=ao.dot(this.direction),l=-ao.dot(ro),c=ao.lengthSq(),h=Math.abs(1-a*a),u,f,m,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,m=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Nc).addScaledVector(ro,f),m}intersectSphere(t,e){if(t.radius<0)return null;Pn.subVectors(t.center,this.origin);let n=Pn.dot(this.direction),s=Pn.dot(Pn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,m=t.z-a.z,g=e.x-a.x,_=e.y-a.y,d=e.z-a.z,p=n.x-a.x,y=n.y-a.y,v=n.z-a.z,M=Math.abs(l),A=Math.abs(c),S=Math.abs(h),x,w,I,L,P,F,z,D,X,K,G,rt;if(M>=A&&M>=S?(I=l,F=u,X=g,rt=p,l>=0?(x=c,w=h,L=f,P=m,z=_,D=d,K=y,G=v):(x=h,w=c,L=m,P=f,z=d,D=_,K=v,G=y)):A>=S?(I=c,F=f,X=_,rt=y,c>=0?(x=h,w=l,L=m,P=u,z=d,D=g,K=v,G=p):(x=l,w=h,L=u,P=m,z=g,D=d,K=p,G=v)):(I=h,F=m,X=d,rt=v,h>=0?(x=l,w=c,L=u,P=f,z=g,D=_,K=p,G=y):(x=c,w=l,L=f,P=u,z=_,D=g,K=y,G=p)),I===0)return null;let W=x/I,it=w/I,at=1/I,Ct=L-W*F,Wt=P-it*F,J=z-W*X,xt=D-it*X,Et=K-W*rt,Ut=G-it*rt,ht=Et*xt-Ut*J,Zt=Ct*Ut-Wt*Et,Le=J*Wt-xt*Ct;if(s){if(ht<0||Zt<0||Le<0)return null}else if((ht<0||Zt<0||Le<0)&&(ht>0||Zt>0||Le>0))return null;let zt=ht+Zt+Le;if(zt===0)return null;let ue=at*(ht*F+Zt*X+Le*rt);return(zt>0?ue<0:ue>0)?null:this.at(ue/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ei=class extends _n{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bu=new he,xs=new ia,oo=new on,wu=new k,lo=new k,co=new k,ho=new k,Pc=new k,uo=new k,Tu=new k,fo=new k,ye=class extends Be{constructor(t=new pi,e=new Ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){uo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Pc.fromBufferAttribute(u,t),a?uo.addScaledVector(Pc,h):uo.addScaledVector(Pc.sub(e),h))}e.add(uo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(oo.containsPoint(xs.origin)===!1&&(xs.intersectSphere(oo,wu)===null||xs.origin.distanceToSquared(wu)>(t.far-t.near)**2))&&(bu.copy(r).invert(),xs.copy(t.ray).applyMatrix4(bu),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let d=f[g],p=a[d.materialIndex],y=Math.max(d.start,m.start),v=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let M=y,A=v;M<A;M+=3){let S=o.getX(M),x=o.getX(M+1),w=o.getX(M+2);s=po(this,p,t,n,c,h,u,S,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let d=g,p=_;d<p;d+=3){let y=o.getX(d),v=o.getX(d+1),M=o.getX(d+2);s=po(this,a,t,n,c,h,u,y,v,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let d=f[g],p=a[d.materialIndex],y=Math.max(d.start,m.start),v=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let M=y,A=v;M<A;M+=3){let S=M,x=M+1,w=M+2;s=po(this,p,t,n,c,h,u,S,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let d=g,p=_;d<p;d+=3){let y=d,v=d+1,M=d+2;s=po(this,a,t,n,c,h,u,y,v,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function wp(i,t,e,n,s,r,a,o){let l;if(t.side===oi?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===as,o),l===null)return null;fo.copy(o),fo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(fo);return c<e.near||c>e.far?null:{distance:c,point:fo.clone(),object:i}}function po(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,lo),i.getVertexPosition(l,co),i.getVertexPosition(c,ho);let h=wp(i,t,e,n,lo,co,ho,Tu);if(h){let u=new k;dn.getBarycoord(Tu,lo,co,ho,u),s&&(h.uv=dn.getInterpolatedAttribute(s,o,l,c,u,new Ot)),r&&(h.uv1=dn.getInterpolatedAttribute(r,o,l,c,u,new Ot)),a&&(h.normal=dn.getInterpolatedAttribute(a,o,l,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new k,materialIndex:0};dn.getNormal(lo,co,ho,f.normal),h.face=f,h.barycoord=u}return h}var na=class extends Ti{constructor(t=null,e=1,n=1,s,r,a,o,l,c=be,h=be,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sa=class extends ei{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$s=new he,Eu=new he,mo=[],Au=new xn,Tp=new he,zr=new ye,Hr=new on,ln=class extends ye{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Tp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$s),Au.copy(t.boundingBox).applyMatrix4($s),this.boundingBox.union(Au)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new on),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$s),Hr.copy(t.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(n),t.ray.intersectsSphere(Hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),Eu.multiplyMatrices(n,$s),zr.matrixWorld=Eu,zr.raycast(t,mo);for(let a=0,o=mo.length;a<o;a++){let l=mo[a];l.instanceId=r,l.object=this,e.push(l)}mo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new sa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new na(new Float32Array(s*this.count),s,this.count,fl,Yi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_s=new on,Ep=new Ot(.5,.5),go=new k,es=class{constructor(t=new rn,e=new rn,n=new rn,s=new rn,r=new rn,a=new rn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],m=r[7],g=r[8],_=r[9],d=r[10],p=r[11],y=r[12],v=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,m-h,p-g,A-y).normalize(),s[1].setComponents(c+a,m+h,p+g,A+y).normalize(),s[2].setComponents(c+o,m+u,p+_,A+v).normalize(),s[3].setComponents(c-o,m-u,p-_,A-v).normalize(),n)s[4].setComponents(l,f,d,M).normalize(),s[5].setComponents(c-l,m-f,p-d,A-M).normalize();else if(s[4].setComponents(c-l,m-f,p-d,A-M).normalize(),e===qi)s[5].setComponents(c+l,m+f,p+d,A+M).normalize();else if(e===sr)s[5].setComponents(l,f,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);let e=Ep.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(go.x=s.normal.x>0?t.max.x:t.min.x,go.y=s.normal.y>0?t.max.y:t.min.y,go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ru=new he,Ho=class i{constructor(){this.coordinateSystem=qi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ru.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new es),n[s].setFromProjectionMatrix(Ru,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new es),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var hr=class extends _n{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new At(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Vo=new k,Go=new k,Cu=new he,Vr=new ia,xo=new on,Uc=new k,Iu=new k,Wo=class extends Be{constructor(t=new pi,e=new hr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Vo.fromBufferAttribute(e,s-1),Go.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Vo.distanceTo(Go);t.setAttribute("lineDistance",new Ve(n,1))}else Gt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(s),xo.radius+=r,t.ray.intersectsSphere(xo)===!1)return;Cu.copy(s).invert(),Vr.copy(t.ray).applyMatrix4(Cu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let m=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=m,d=g-1;_<d;_+=c){let p=h.getX(_),y=h.getX(_+1),v=_o(this,t,Vr,l,p,y,_);v&&e.push(v)}if(this.isLineLoop){let _=h.getX(g-1),d=h.getX(m),p=_o(this,t,Vr,l,_,d,g-1);p&&e.push(p)}}else{let m=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=m,d=g-1;_<d;_+=c){let p=_o(this,t,Vr,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){let _=_o(this,t,Vr,l,g-1,m,g-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _o(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Vo.fromBufferAttribute(o,s),Go.fromBufferAttribute(o,r),e.distanceSqToSegment(Vo,Go,Uc,Iu)>n)return;Uc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Uc);if(!(c<t.near||c>t.far))return{distance:c,point:Iu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Lu=new k,Du=new k,ra=class extends Wo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Lu.fromBufferAttribute(e,s),Du.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Lu.distanceTo(Du);t.setAttribute("lineDistance",new Ve(n,1))}else Gt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var aa=class extends Ti{constructor(t=[],e=Ts,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},kn=class extends Ti{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var cn=class extends Ti{constructor(t,e,n=ki,s,r,a,o=be,l=be,c,h=Fn,u=1){if(h!==Fn&&h!==Vn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},oa=class extends cn{constructor(t,e=ki,n=Ts,s,r,a=be,o=be,l,c=Fn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},la=class extends Ti{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ze=class i extends pi{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,m=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(u,2));function g(_,d,p,y,v,M,A,S,x,w,I){let L=M/x,P=A/w,F=M/2,z=A/2,D=S/2,X=x+1,K=w+1,G=0,rt=0,W=new k;for(let it=0;it<K;it++){let at=it*P-z;for(let Ct=0;Ct<X;Ct++){let Wt=Ct*L-F;W[_]=Wt*y,W[d]=at*v,W[p]=D,c.push(W.x,W.y,W.z),W[_]=0,W[d]=0,W[p]=S>0?1:-1,h.push(W.x,W.y,W.z),u.push(Ct/x),u.push(1-it/w),G+=1}}for(let it=0;it<w;it++)for(let at=0;at<x;at++){let Ct=f+at+X*it,Wt=f+at+X*(it+1),J=f+(at+1)+X*(it+1),xt=f+(at+1)+X*it;l.push(Ct,Wt,xt),l.push(Wt,J,xt),rt+=6}o.addGroup(m,rt,I),m+=rt,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var yo=new k,vo=new k,Fc=new k,Mo=new dn,ca=class extends pi{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(er*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,m=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:_,b:d,c:p}=Mo;if(_.fromBufferAttribute(o,c[0]),d.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),Mo.getNormal(Fc),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(d.x*s)},${Math.round(d.y*s)},${Math.round(d.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){let v=(y+1)%3,M=u[y],A=u[v],S=Mo[h[y]],x=Mo[h[v]],w=`${M}_${A}`,I=`${A}_${M}`,L=f.get(I);L?(Fc.dot(L.normal)<=r&&(m.push(S.x,S.y,S.z),m.push(x.x,x.y,x.z)),f.set(I,null)):f.has(w)||f.set(w,{index0:c[y],index1:c[v],normal:Fc.clone()})}}for(let g of f.values())if(g){let{index0:_,index1:d}=g;yo.fromBufferAttribute(o,_),vo.fromBufferAttribute(o,d),m.push(yo.x,yo.y,yo.z),m.push(vo.x,vo.y,vo.z)}this.setAttribute("position",new Ve(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var is=class i extends pi{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,m=[],g=[],_=[],d=[];for(let p=0;p<h;p++){let y=p*f-a;for(let v=0;v<c;v++){let M=v*u-r;g.push(M,-y,0),_.push(0,0,1),d.push(v/o),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let v=y+c*p,M=y+c*(p+1),A=y+1+c*(p+1),S=y+1+c*p;m.push(v,M,S),m.push(M,A,S)}this.setIndex(m),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(_,3)),this.setAttribute("uv",new Ve(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ha=class i extends pi{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new k,f=new k,m=[],g=[],_=[],d=[];for(let p=0;p<=n;p++){let y=[],v=p/n,M=a+v*o,A=t*Math.cos(M),S=Math.sqrt(t*t-A*A),x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let I=w/e,L=s+I*r;u.x=-S*Math.cos(L),u.y=A,u.z=S*Math.sin(L),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),d.push(I+x,1-v),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let v=h[p][y+1],M=h[p][y],A=h[p+1][y],S=h[p+1][y+1];(p!==0||a>0)&&m.push(v,M,S),(p!==n-1||l<Math.PI)&&m.push(M,A,S)}this.setIndex(m),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(_,3)),this.setAttribute("uv",new Ve(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Cs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Nu(s))s.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Nu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function gi(i){let t={};for(let e=0;e<i.length;e++){let n=Cs(i[e]);for(let s in n)t[s]=n[s]}return t}function Nu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ap(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var Wn={clone:Cs,merge:gi},Rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,He=class extends _n{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rp,this.fragmentShader=Cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=Ap(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new At().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new he().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ur=class extends He{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Li=class extends _n{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ql,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=rl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xo=class extends _n{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qo=class extends _n{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function So(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ns=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;i:{n:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break n;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break i}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break i}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yo=class extends ns{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bc,endingEnd:Bc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case zc:r=t,o=2*e-n;break;case Hc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zc:a=t,l=2*n-e;break;case Hc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),_=g*g,d=_*g,p=-f*d+2*f*_-f*g,y=(1+f)*d+(-1.5-2*f)*_+(-.5+f)*g+1,v=(-1-m)*d+(1.5+m)*_+.5*g,M=m*d-m*_;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+y*a[c+A]+v*a[l+A]+M*a[u+A];return r}},Ko=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Zo=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Jo=class extends ns{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),_=1-g;for(let d=0;d!==o;++d)r[d]=a[c+d]*_+a[l+d]*g;return r}let f=o*2,m=t-1;for(let g=0;g!==o;++g){let _=a[c+g],d=a[l+g],p=m*f+g*2,y=u[p],v=u[p+1],M=t*f+g*2,A=h[M],S=h[M+1],x=Lp(n,e,y,A,s);r[g]=Tf(x,_,v,S,d)}return r}};function Tf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ip(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Lp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Tf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Ip(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Oi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qs(e,this.TimeBufferType),this.values=Qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Qs(t.times,Array),values:Qs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),So(t.settings)&&(n.settings={inTangents:Qs(t.settings.inTangents,Array),outTangents:Qs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Jo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xr:e=this.InterpolantFactoryMethodDiscrete;break;case Fo:e=this.InterpolantFactoryMethodLinear;break;case To:e=this.InterpolantFactoryMethodSmooth;break;case kc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Gt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return Fo;case this.InterpolantFactoryMethodSmooth:return To;case this.InterpolantFactoryMethodBezier:return kc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;So(this.settings)&&(Pu(this.settings.inTangents,t),Pu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;So(this.settings)&&(Uu(this.settings.inTangents,t),Uu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Yt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&qd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===To,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,m=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[f+g]||_!==e[m+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let m=0;m!==n;++m)e[f+m]=e[u+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,So(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Uu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Oi.prototype.ValueTypeName="";Oi.prototype.TimeBufferType=Float32Array;Oi.prototype.ValueBufferType=Float32Array;Oi.prototype.DefaultInterpolation=Fo;var ss=class extends Oi{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Xr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}};$o.prototype.ValueTypeName="color";var Qo=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}};Qo.prototype.ValueTypeName="number";var jo=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ua=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new jo(this.times,this.values,this.getValueSize(),t)}};ua.prototype.ValueTypeName="quaternion";ua.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Oi{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Xr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}};tl.prototype.ValueTypeName="vector";var el=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ef=new el,il=class{constructor(t){this.manager=t!==void 0?t:Ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};il.DEFAULT_MATERIAL_NAME="__DEFAULT";var fa=class extends Be{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ms=class extends fa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Oc=new he,Fu=new k,Ou=new k,nl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=mi,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Fu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fu),Ou.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ou),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Oc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Oc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===sr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Oc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},bo=new k,wo=new gn,fn=new k,da=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(bo,wo,fn),fn.x===1&&fn.y===1&&fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bo,wo,fn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(bo,wo,fn),fn.x===1&&fn.y===1&&fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bo,wo,fn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ts=new k,ku=new Ot,Bu=new Ot,bi=class extends da{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(er*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,ku,Bu),e.subVectors(Bu,ku)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(er*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Bn=class extends da{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vc=class extends nl{constructor(){super(new Bn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends fa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new Vc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var js=-90,tr=1,fr=class extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bi(js,tr,t,e);s.layers=this.layers,this.add(s);let r=new bi(js,tr,t,e);r.layers=this.layers,this.add(r);let a=new bi(js,tr,t,e);a.layers=this.layers,this.add(a);let o=new bi(js,tr,t,e);o.layers=this.layers,this.add(o);let l=new bi(js,tr,t,e);l.layers=this.layers,this.add(l);let c=new bi(js,tr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===qi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},sl=class extends bi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},pa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Dp.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Dp(){this._document.hidden===!1&&this.reset()}var dh="\\[\\]\\.:\\/",Np=new RegExp("["+dh+"]","g"),ph="[^"+dh+"]",Pp="[^"+dh.replace("\\.","")+"]",Up=/((?:WC+[\/:])*)/.source.replace("WC",ph),Fp=/(WCOD+)?/.source.replace("WCOD",Pp),Op=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),Bp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),zp=new RegExp("^"+Up+Fp+Op+Bp+"$"),Hp=["material","materials","bones","map"],Gc=class{constructor(t,e,n){let s=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Np,"")}static parseTrackName(t){let e=zp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Hp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=Gc;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gy=new Float32Array(1);var Wc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function mh(i,t,e,n){let s=Vp(n);switch(e){case eh:return i*t;case fl:return i*t/s.components*s.byteLength;case dl:return i*t/s.components*s.byteLength;case os:return i*t*2/s.components*s.byteLength;case pl:return i*t*2/s.components*s.byteLength;case ih:return i*t*3/s.components*s.byteLength;case Bi:return i*t*4/s.components*s.byteLength;case ml:return i*t*4/s.components*s.byteLength;case ba:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:case yl:return Math.max(i,16)*Math.max(t,8)/4;case gl:case _l:return Math.max(i,8)*Math.max(t,8)/2;case vl:case Ml:case bl:case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sl:case Aa:case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zl:case Hl:case Vl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Gl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ra:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vp(i){switch(i){case mi:case $c:return{byteLength:1,components:1};case gr:case Qc:case Ke:return{byteLength:2,components:1};case hl:case ul:return{byteLength:2,components:4};case ki:case cl:case Yi:return{byteLength:4,components:1};case jc:case th:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Kf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Wp(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<u.length;m++){let g=u[f],_=u[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let m=0,g=u.length;m<g;m++){let _=u[m];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Xp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qp=`#ifdef USE_ALPHAHASH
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
#endif`,Yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$p=`#ifdef USE_AOMAP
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
#endif`,Qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jp=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,im=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sm=`#ifdef USE_IRIDESCENCE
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
#endif`,rm=`#ifdef USE_BUMPMAP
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,pm=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,mm=`vec3 transformedNormal = objectNormal;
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
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_m=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ym=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Em=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lm=`#ifdef USE_GRADIENTMAP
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
}`,Dm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Um=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Fm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Vm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Gm=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$m=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t0=`#if defined( USE_POINTS_UV )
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
#endif`,e0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,r0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a0=`#ifdef USE_MORPHTARGETS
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
#endif`,o0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,c0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,h0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,d0=`#ifdef USE_NORMALMAP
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
#endif`,p0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,x0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,v0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,A0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,R0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,C0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,I0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L0=`#ifdef USE_SKINNING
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
#endif`,D0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N0=`#ifdef USE_SKINNING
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
#endif`,P0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,k0=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,B0=`#ifdef USE_TRANSMISSION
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,G0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,W0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X0=`uniform sampler2D t2D;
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
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`#include <common>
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
}`,$0=`#if DEPTH_PACKING == 3200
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
}`,Q0=`#define DISTANCE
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
}`,j0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`uniform float scale;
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
}`,ng=`uniform vec3 diffuse;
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
}`,sg=`#include <common>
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
}`,rg=`uniform vec3 diffuse;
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
}`,ag=`#define LAMBERT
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
}`,og=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,lg=`#define MATCAP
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
}`,cg=`#define MATCAP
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
}`,hg=`#define NORMAL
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
}`,ug=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fg=`#define PHONG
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
}`,dg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,pg=`#define STANDARD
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
}`,mg=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,gg=`#define TOON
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
}`,xg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,_g=`uniform float size;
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
}`,yg=`uniform vec3 diffuse;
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
}`,vg=`#include <common>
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
}`,Mg=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Sg=`uniform float rotation;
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
}`,bg=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:Xp,alphahash_pars_fragment:qp,alphamap_fragment:Yp,alphamap_pars_fragment:Kp,alphatest_fragment:Zp,alphatest_pars_fragment:Jp,aomap_fragment:$p,aomap_pars_fragment:Qp,batching_pars_vertex:jp,batching_vertex:tm,begin_vertex:em,beginnormal_vertex:im,bsdfs:nm,iridescence_fragment:sm,bumpmap_pars_fragment:rm,clipping_planes_fragment:am,clipping_planes_pars_fragment:om,clipping_planes_pars_vertex:lm,clipping_planes_vertex:cm,color_fragment:hm,color_pars_fragment:um,color_pars_vertex:fm,color_vertex:dm,common:pm,defaultnormal_vertex:mm,displacementmap_pars_vertex:gm,displacementmap_vertex:xm,emissivemap_fragment:_m,emissivemap_pars_fragment:ym,colorspace_fragment:vm,colorspace_pars_fragment:Mm,envmap_fragment:Sm,envmap_common_pars_fragment:bm,envmap_pars_fragment:wm,envmap_pars_vertex:Tm,envmap_physical_pars_fragment:Fm,envmap_vertex:Em,fog_vertex:Am,fog_pars_vertex:Rm,fog_fragment:Cm,fog_pars_fragment:Im,gradientmap_pars_fragment:Lm,lightmap_pars_fragment:Dm,lights_lambert_fragment:Nm,lights_lambert_pars_fragment:Pm,lights_pars_begin:Um,lights_toon_fragment:Om,lights_toon_pars_fragment:km,lights_phong_fragment:Bm,lights_phong_pars_fragment:zm,lights_physical_fragment:Hm,lights_physical_pars_fragment:Vm,lights_fragment_begin:Gm,lights_fragment_maps:Wm,lights_fragment_end:Xm,lightprobes_pars_fragment:qm,logdepthbuf_fragment:Ym,logdepthbuf_pars_fragment:Km,logdepthbuf_pars_vertex:Zm,logdepthbuf_vertex:Jm,map_fragment:$m,map_pars_fragment:Qm,map_particle_fragment:jm,map_particle_pars_fragment:t0,metalnessmap_fragment:e0,metalnessmap_pars_fragment:i0,morphinstance_vertex:n0,morphcolor_vertex:s0,morphnormal_vertex:r0,morphtarget_pars_vertex:a0,morphtarget_vertex:o0,normal_fragment_begin:l0,normal_fragment_maps:c0,normal_pars_fragment:h0,normal_pars_vertex:u0,normal_vertex:f0,normalmap_pars_fragment:d0,clearcoat_normal_fragment_begin:p0,clearcoat_normal_fragment_maps:m0,clearcoat_pars_fragment:g0,iridescence_pars_fragment:x0,opaque_fragment:_0,packing:y0,premultiplied_alpha_fragment:v0,project_vertex:M0,dithering_fragment:S0,dithering_pars_fragment:b0,roughnessmap_fragment:w0,roughnessmap_pars_fragment:T0,shadowmap_pars_fragment:E0,shadowmap_pars_vertex:A0,shadowmap_vertex:R0,shadowmask_pars_fragment:C0,skinbase_vertex:I0,skinning_pars_vertex:L0,skinning_vertex:D0,skinnormal_vertex:N0,specularmap_fragment:P0,specularmap_pars_fragment:U0,tonemapping_fragment:F0,tonemapping_pars_fragment:O0,transmission_fragment:k0,transmission_pars_fragment:B0,uv_pars_fragment:z0,uv_pars_vertex:H0,uv_vertex:V0,worldpos_vertex:G0,background_vert:W0,background_frag:X0,backgroundCube_vert:q0,backgroundCube_frag:Y0,cube_vert:K0,cube_frag:Z0,depth_vert:J0,depth_frag:$0,distance_vert:Q0,distance_frag:j0,equirect_vert:tg,equirect_frag:eg,linedashed_vert:ig,linedashed_frag:ng,meshbasic_vert:sg,meshbasic_frag:rg,meshlambert_vert:ag,meshlambert_frag:og,meshmatcap_vert:lg,meshmatcap_frag:cg,meshnormal_vert:hg,meshnormal_frag:ug,meshphong_vert:fg,meshphong_frag:dg,meshphysical_vert:pg,meshphysical_frag:mg,meshtoon_vert:gg,meshtoon_frag:xg,points_vert:_g,points_frag:yg,shadow_vert:vg,shadow_frag:Mg,sprite_vert:Sg,sprite_frag:bg},bt={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Mn={basic:{uniforms:gi([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:gi([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new At(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:gi([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:gi([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:gi([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new At(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:gi([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:gi([bt.points,bt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:gi([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:gi([bt.common,bt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:gi([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:gi([bt.sprite,bt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:gi([bt.common,bt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:gi([bt.lights,bt.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Mn.physical={uniforms:gi([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Kl={r:0,b:0,g:0},wg=new he,Zf=new Jt;Zf.set(-1,0,0,0,1,0,0,0,1);function Tg(i,t,e,n,s,r){let a=new At(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function m(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let M=y.backgroundBlurriness>0;v=t.get(v,M)}return v}function g(y){let v=!1,M=m(y);M===null?d(a,o):M&&M.isColor&&(d(M,1),v=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(y,v){let M=m(v);M&&M.isCubeTexture?(c===void 0&&(c=new ye(new ze(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:Cs(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,S,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wg.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zf),c.material.toneMapped=se.getTransfer(M.colorSpace)!==pe,(h!==M||u!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ye(new is(2,2),new He({name:"BackgroundMaterial",uniforms:Cs(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=se.getTransfer(M.colorSpace)!==pe,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function d(y,v){y.getRGB(Kl,fh(i)),e.buffers.color.setClear(Kl.r,Kl.g,Kl.b,v,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),o=v,d(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,d(a,o)},render:g,addToRenderList:_,dispose:p}}function Eg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(P,F,z,D,X){let K=!1,G=u(P,D,z,F);r!==G&&(r=G,c(r.object)),K=m(P,D,z,X),K&&g(P,D,z,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,M(P,F,z,D),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,F,z,D){let X=D.wireframe===!0,K=n[F.id];K===void 0&&(K={},n[F.id]=K);let G=P.isInstancedMesh===!0?P.id:0,rt=K[G];rt===void 0&&(rt={},K[G]=rt);let W=rt[z.id];W===void 0&&(W={},rt[z.id]=W);let it=W[X];return it===void 0&&(it=f(l()),W[X]=it),it}function f(P){let F=[],z=[],D=[];for(let X=0;X<e;X++)F[X]=0,z[X]=0,D[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:z,attributeDivisors:D,object:P,attributes:{},index:null}}function m(P,F,z,D){let X=r.attributes,K=F.attributes,G=0,rt=z.getAttributes();for(let W in rt)if(rt[W].location>=0){let at=X[W],Ct=K[W];if(Ct===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(Ct=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(Ct=P.instanceColor)),at===void 0||at.attribute!==Ct||Ct&&at.data!==Ct.data)return!0;G++}return r.attributesNum!==G||r.index!==D}function g(P,F,z,D){let X={},K=F.attributes,G=0,rt=z.getAttributes();for(let W in rt)if(rt[W].location>=0){let at=K[W];at===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(at=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(at=P.instanceColor));let Ct={};Ct.attribute=at,at&&at.data&&(Ct.data=at.data),X[W]=Ct,G++}r.attributes=X,r.attributesNum=G,r.index=D}function _(){let P=r.newAttributes;for(let F=0,z=P.length;F<z;F++)P[F]=0}function d(P){p(P,0)}function p(P,F){let z=r.newAttributes,D=r.enabledAttributes,X=r.attributeDivisors;z[P]=1,D[P]===0&&(i.enableVertexAttribArray(P),D[P]=1),X[P]!==F&&(i.vertexAttribDivisor(P,F),X[P]=F)}function y(){let P=r.newAttributes,F=r.enabledAttributes;for(let z=0,D=F.length;z<D;z++)F[z]!==P[z]&&(i.disableVertexAttribArray(z),F[z]=0)}function v(P,F,z,D,X,K,G){G===!0?i.vertexAttribIPointer(P,F,z,X,K):i.vertexAttribPointer(P,F,z,D,X,K)}function M(P,F,z,D){_();let X=D.attributes,K=z.getAttributes(),G=F.defaultAttributeValues;for(let rt in K){let W=K[rt];if(W.location>=0){let it=X[rt];if(it===void 0&&(rt==="instanceMatrix"&&P.instanceMatrix&&(it=P.instanceMatrix),rt==="instanceColor"&&P.instanceColor&&(it=P.instanceColor)),it!==void 0){let at=it.normalized,Ct=it.itemSize,Wt=t.get(it);if(Wt===void 0)continue;let J=Wt.buffer,xt=Wt.type,Et=Wt.bytesPerElement,Ut=xt===i.INT||xt===i.UNSIGNED_INT||it.gpuType===cl;if(it.isInterleavedBufferAttribute){let ht=it.data,Zt=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,Le=it.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let zt=0;zt<W.locationSize;zt++)p(W.location+zt,ht.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let zt=0;zt<W.locationSize;zt++)d(W.location+zt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let zt=0;zt<W.locationSize;zt++)v(W.location+zt,Ct/W.locationSize,xt,at,Zt*Et,(Le+Ct/W.locationSize*zt)*Et,Ut)}else{if(it.isInstancedBufferAttribute){for(let ht=0;ht<W.locationSize;ht++)p(W.location+ht,it.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let ht=0;ht<W.locationSize;ht++)d(W.location+ht);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ht=0;ht<W.locationSize;ht++)v(W.location+ht,Ct/W.locationSize,xt,at,Ct*Et,Ct/W.locationSize*ht*Et,Ut)}}else if(G!==void 0){let at=G[rt];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(W.location,at);break;case 3:i.vertexAttrib3fv(W.location,at);break;case 4:i.vertexAttrib4fv(W.location,at);break;default:i.vertexAttrib1fv(W.location,at)}}}}y()}function A(){I();for(let P in n){let F=n[P];for(let z in F){let D=F[z];for(let X in D){let K=D[X];for(let G in K)h(K[G].object),delete K[G];delete D[X]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let F=n[P.id];for(let z in F){let D=F[z];for(let X in D){let K=D[X];for(let G in K)h(K[G].object),delete K[G];delete D[X]}}delete n[P.id]}function x(P){for(let F in n){let z=n[F];for(let D in z){let X=z[D];if(X[P.id]===void 0)continue;let K=X[P.id];for(let G in K)h(K[G].object),delete K[G];delete X[P.id]}}}function w(P){for(let F in n){let z=n[F],D=P.isInstancedMesh===!0?P.id:0,X=z[D];if(X!==void 0){for(let K in X){let G=X[K];for(let rt in G)h(G[rt].object),delete G[rt];delete X[K]}delete z[D],Object.keys(z).length===0&&delete n[F]}}}function I(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:L,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:d,disableUnusedAttributes:y}}function Ag(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let m=0;m<h;m++)f+=c[m];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Rg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Bi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===Ke&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==mi&&x!==Yi&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Gt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:M,maxSamples:A,samples:S}}function Cg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new rn,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||n!==0||s;return s=f,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,m){let g=u.clippingPlanes,_=u.clipIntersection,d=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!d)r?h(null):c();else{let y=r?0:n,v=y*4,M=p.clippingState||null;l.value=M,M=h(g,f,v,m);for(let A=0;A!==v;++A)M[A]=e[A];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,m,g){let _=u!==null?u.length:0,d=null;if(_!==0){if(d=l.value,g!==!0||d===null){let p=m+_*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(d===null||d.length<p)&&(d=new Float32Array(p));for(let v=0,M=m;v!==_;++v,M+=4)a.copy(u[v]).applyMatrix4(y,o),a.normal.toArray(d,M),d[M+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,d}}var Da=class extends ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new aa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ze(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:oi,blending:zn});r.uniforms.tEquirect.value=e;let a=new ye(s,r),o=e.minFilter;return e.minFilter===Hn&&(e.minFilter=wi),new fr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Af=256,Ig=3,Lg=20,Jf=256,$f=16,Dg=3,Ng=new k,Pg=new At,Jl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fr(1,10,null),this._boxMesh=new ye(new ze(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ng}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,m=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Pg));let d=new fr(n,s,h);return d.position.copy(o),d.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=m,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=If(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Af,ch(t))}_fromTexture(t,e){t.mapping===Ts||t.mapping===mr?this._setSize(t.image.length===0?Af:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Rf(t,!1,!1),n=Math.log2(t)-Ig;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Rf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ts||t.mapping===mr?(this._cubemapMaterial===null&&(this._cubemapMaterial=If()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ug(),this._integrationMaterial=Fg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/$f);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Dg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Jf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Og());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Rf(i,t,e){return new Da(i,{minFilter:Hn,generateMipmaps:t,type:Ke,colorSpace:qr,depthBuffer:e})}function Na(i,t,e){return new He({name:i,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:oi,blending:zn,depthTest:!1,depthWrite:!1})}function Ug(){return Na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Fg(){return Na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$f}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Og(){return Na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Lg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Cf(){return Na("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function If(){return Na("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function kg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,m=!1){return f==null?null:m?a(f):r(f)}function r(f){if(f&&f.isTexture){let m=f.mapping;if(m===al||m===ol)if(t.has(f)){let g=t.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let _=new Da(g.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,g=m===al||m===ol,_=m===Ts||m===mr;if(g||_){let d=e.get(f),p=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Jl(i)),d=g?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),d.texture;if(d!==void 0)return d.texture;{let y=f.image;return g&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Jl(i)),d=g?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),f.addEventListener("dispose",h),d.texture):null}}}return f}function o(f,m){return m===al?f.mapping=Ts:m===ol&&(f.mapping=mr),f}function l(f){let m=0,g=6;for(let _=0;_<g;_++)f[_]!==void 0&&m++;return m===g}function c(f){let m=f.target;m.removeEventListener("dispose",c);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function h(f){let m=f.target;m.removeEventListener("dispose",h);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Bg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Gr("WebGLRenderer: "+n+" extension not supported."),s}}}function zg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let d in g.attributes)t.remove(g.attributes[d]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let d in _)t.update(_[d],i.ARRAY_BUFFER)}function u(g){let _=g.index,d=g.attributes.position,p=0;if(d===void 0)return;let y=_!==null?_.array.length:d.array.length/3-1,v=d.count>=65535?jr:Qr,M=new v(Math.ceil(y/3)*6,1),A=M.array;if(_!==null){let x=_.array;p=_.version;for(let w=0,I=0;w<y;w+=3){let L=x[w+0],P=x[w+1],F=x[w+2];A[I++]=L,A[I++]=P,A[I++]=P,A[I++]=F,A[I++]=F,A[I++]=L}}else{p=d.version;for(let x=0,w=0;x<y;x+=3){let I=x+0,L=x+1,P=x+2;A[w++]=I,A[w++]=L,A[w++]=L,A[w++]=P,A[w++]=P,A[w++]=I}}M.version=p;let S=r.get(g);S&&t.remove(S),r.set(g,M)}function f(g){let _=r.get(g);if(_){let d=g.index;d!==null&&_.version<d.version&&u(g)}else u(g);return r.get(g)}function m(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:m}}function Hg(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,u*a,m),e.update(f,n,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,m);let _=0;for(let d=0;d<m;d++)_+=f[d];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Vg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Yt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Gg(i,t,e){let n=new WeakMap,s=new Ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],v=0;m===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let M=o.attributes.position.count*v,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*A*4*u),x=new ys(S,M,A,u);x.type=Yi,x.needsUpdate=!0;let w=v*4;for(let L=0;L<u;L++){let P=d[L],F=p[L],z=y[L],D=M*A*4*L;for(let X=0;X<P.count;X++){let K=X*w;m===!0&&(s.fromBufferAttribute(P,X),S[D+K+0]=s.x,S[D+K+1]=s.y,S[D+K+2]=s.z,S[D+K+3]=0),g===!0&&(s.fromBufferAttribute(F,X),S[D+K+4]=s.x,S[D+K+5]=s.y,S[D+K+6]=s.z,S[D+K+7]=0),_===!0&&(s.fromBufferAttribute(z,X),S[D+K+8]=s.x,S[D+K+9]=s.y,S[D+K+10]=s.z,S[D+K+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new Ot(M,A)},n.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Wg(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Xg={[xa]:"LINEAR_TONE_MAPPING",[_a]:"REINHARD_TONE_MAPPING",[ya]:"CINEON_TONE_MAPPING",[ws]:"ACES_FILMIC_TONE_MAPPING",[Ma]:"AGX_TONE_MAPPING",[Sa]:"NEUTRAL_TONE_MAPPING",[va]:"CUSTOM_TONE_MAPPING"};function qg(i,t,e,n,s,r){let a=new ke(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new pi;h.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let u=new ur({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ye(h,u),m=new Bn(-1,1,1,-1,0,1),g=null,_=null,d=!1,p,y=null,v=[],M=!1;this.setSize=function(A,S){a.setSize(A,S),o!==null&&o.setSize(A,S),l!==null&&l.setSize(A,S);for(let x=0;x<v.length;x++){let w=v[x];w.setSize&&w.setSize(A,S)}},this.setEffects=function(A){v=A,M=v.length>0&&v[0].isRenderPass===!0;let S=a.width,x=a.height;v.length>0&&o===null&&(o=new ke(S,x,{type:Ke,depthBuffer:!1,stencilBuffer:!1}),l=new ke(S,x,{type:Ke,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&v.some(I=>I.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new cn(S,x),r===!0&&(c.format=Vn,c.type=As)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let I=0;I<v.length;I++){let L=v[I];L.setSize&&L.setSize(S,x),w&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(A,S){if(d||A.toneMapping===yn&&v.length===0)return!1;if(y=S,S!==null){let x=S.width,w=S.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return M===!1&&A.setRenderTarget(a),p=A.toneMapping,A.toneMapping=yn,!0},this.hasRenderPass=function(){return M},this.end=function(A,S){A.toneMapping=p,d=!0;let x=a,w=o;for(let I=0;I<v.length;I++){let L=v[I];L.enabled!==!1&&(L.render(A,w,x,S),L.needsSwap!==!1&&(x=w,w=w===o?l:o))}if(g!==A.outputColorSpace||_!==A.toneMapping){g=A.outputColorSpace,_=A.toneMapping,u.defines={},se.getTransfer(g)===pe&&(u.defines.SRGB_TRANSFER="");let I=Xg[_];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(y),A.render(f,m),y=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Qf=new Ti,jf=new cn(1,1),td=new oa(1),ed=new ys,id=new Bo,nd=new aa,Lf=[],Df=[],Nf=new Float32Array(16),Pf=new Float32Array(9),Uf=new Float32Array(4);function _r(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Lf[s];if(r===void 0&&(r=new Float32Array(s),Lf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ql(i,t){let e=Df[t];e===void 0&&(e=new Int32Array(t),Df[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Yg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function $g(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;Uf.set(n),i.uniformMatrix2fv(this.addr,!1,Uf),Je(e,n)}}function Qg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;Pf.set(n),i.uniformMatrix3fv(this.addr,!1,Pf),Je(e,n)}}function jg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;Nf.set(n),i.uniformMatrix4fv(this.addr,!1,Nf),Je(e,n)}}function tx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function sx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function jl(i){return i.version===0&&(i.compareFunction=rh,i.needsUpdate=!0),i}function lx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=jl(jf):r=Qf,e.setTexture2D(t||r,s)}function cx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||id,s)}function hx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=jl(td):r=nd,e.setTextureCube(t||r,s)}function ux(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ed,s)}function fx(i){switch(i){case 5126:return Yg;case 35664:return Kg;case 35665:return Zg;case 35666:return Jg;case 35674:return $g;case 35675:return Qg;case 35676:return jg;case 5124:case 35670:return tx;case 35667:case 35671:return ex;case 35668:case 35672:return ix;case 35669:case 35673:return nx;case 5125:return sx;case 36294:return rx;case 36295:return ax;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return cx;case 35680:case 36300:case 36308:case 36293:return hx;case 36289:case 36303:case 36311:case 36292:return ux}}function dx(i,t){i.uniform1fv(this.addr,t)}function px(i,t){let e=_r(t,this.size,2);i.uniform2fv(this.addr,e)}function mx(i,t){let e=_r(t,this.size,3);i.uniform3fv(this.addr,e)}function gx(i,t){let e=_r(t,this.size,4);i.uniform4fv(this.addr,e)}function xx(i,t){let e=_r(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function _x(i,t){let e=_r(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function yx(i,t){let e=_r(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function vx(i,t){i.uniform1iv(this.addr,t)}function Mx(i,t){i.uniform2iv(this.addr,t)}function Sx(i,t){i.uniform3iv(this.addr,t)}function bx(i,t){i.uniform4iv(this.addr,t)}function wx(i,t){i.uniform1uiv(this.addr,t)}function Tx(i,t){i.uniform2uiv(this.addr,t)}function Ex(i,t){i.uniform3uiv(this.addr,t)}function Ax(i,t){i.uniform4uiv(this.addr,t)}function Rx(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=jl(jf):a=Qf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Cx(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||id,r[a])}function Ix(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=jl(td):a=nd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Lx(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ed,r[a])}function Dx(i){switch(i){case 5126:return dx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return xx;case 35675:return _x;case 35676:return yx;case 5124:case 35670:return vx;case 35667:case 35671:return Mx;case 35668:case 35672:return Sx;case 35669:case 35673:return bx;case 5125:return wx;case 36294:return Tx;case 36295:return Ex;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Lx}}var _h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=fx(e.type)}},yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dx(e.type)}},vh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},gh=/(\w+)(\])?(\[|\.)?/g;function Ff(i,t){i.seq.push(t),i.map[t.id]=t}function Nx(i,t,e){let n=i.name,s=n.length;for(gh.lastIndex=0;;){let r=gh.exec(n),a=gh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ff(e,c===void 0?new _h(o,i,t):new yh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new vh(o),Ff(e,u)),e=u}}}var xr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Nx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Of(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Px=37297,Ux=0;function Fx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var kf=new Jt;function Ox(i){se._getMatrix(kf,se.workingColorSpace,i);let t=`mat3( ${kf.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case Yr:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Bf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Fx(i.getShaderSource(t),o)}else return r}function kx(i,t){let e=Ox(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Bx={[xa]:"Linear",[_a]:"Reinhard",[ya]:"Cineon",[ws]:"ACESFilmic",[Ma]:"AgX",[Sa]:"Neutral",[va]:"Custom"};function zx(i,t){let e=Bx[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zl=new k;function Hx(){se.getLuminanceCoefficients(Zl);let i=Zl.x.toFixed(4),t=Zl.y.toFixed(4),e=Zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function Gx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Wx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function La(i){return i!==""}function zf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mh(i){return i.replace(Xx,qx)}function qx(i,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Mh(e)}var Yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vf(i){return i.replace(Yx,Kx)}function Kx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Zx={[ma]:"SHADOWMAP_TYPE_PCF",[dr]:"SHADOWMAP_TYPE_VSM"};function Jx(i){return Zx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $x={[mr]:"ENVMAP_MODE_REFRACTION"};function Qx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$x[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jx={[rl]:"ENVMAP_BLENDING_MULTIPLY",[lf]:"ENVMAP_BLENDING_MIX",[cf]:"ENVMAP_BLENDING_ADD"};function t_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":jx[i.combine]||"ENVMAP_BLENDING_NONE"}function e_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Jx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Qx(e),u=t_(e),f=Vx(e),m=Gx(r),g=s.createProgram(),_,d,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(La).join(`
`),_.length>0&&(_+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(La).join(`
`),d.length>0&&(d+=`
`)):(_=[Gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),d=[Gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yn?"#define TONE_MAPPING":"",e.toneMapping!==yn?ne.tonemapping_pars_fragment:"",e.toneMapping!==yn?zx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,kx("linearToOutputTexel",e.outputColorSpace),Hx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(La).join(`
`)),a=Mh(a),a=zf(a,e),a=Hf(a,e),o=Mh(o),o=zf(o,e),o=Hf(o,e),a=Vf(a),o=Vf(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,d=["#define varying in",e.glslVersion===Rs?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=p+_+a,v=p+d+o,M=Of(s,s.VERTEX_SHADER,y),A=Of(s,s.FRAGMENT_SHADER,v);s.attachShader(g,M),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(L){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(M)||"",z=s.getShaderInfoLog(A)||"",D=P.trim(),X=F.trim(),K=z.trim(),G=!0,rt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,A);else{let W=Bf(s,M,"vertex"),it=Bf(s,A,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+W+`
`+it)}else D!==""?Gt("WebGLProgram: Program Info Log:",D):(X===""||K==="")&&(rt=!1);rt&&(L.diagnostics={runnable:G,programLog:D,vertexShader:{log:X,prefix:_},fragmentShader:{log:K,prefix:d}})}s.deleteShader(M),s.deleteShader(A),x=new xr(s,g),w=Wx(s,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,Px)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ux++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}var i_=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bh(t),e.set(t,n)),n}},bh=class{constructor(t){this.id=i_++,this.code=t,this.usedTimes=0}};function n_(i){return i===os||i===Aa||i===Ra}function s_(i,t,e,n,s,r){let a=new Jr,o=new Sh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,w,I,L,P,F){let z=L.fog,D=P.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||X,K),rt=f[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&Gt("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let it=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,at=it!==void 0?it.length:0,Ct=0;D.morphAttributes.position!==void 0&&(Ct=1),D.morphAttributes.normal!==void 0&&(Ct=2),D.morphAttributes.color!==void 0&&(Ct=3);let Wt,J,xt,Et;if(rt){let St=Mn[rt];Wt=St.vertexShader,J=St.fragmentShader}else{Wt=x.vertexShader,J=x.fragmentShader;let St=o.getVertexShaderStage(x),xe=o.getFragmentShaderStage(x);o.update(x,St,xe),xt=St.id,Et=xe.id}let Ut=i.getRenderTarget(),ht=i.state.buffers.depth.getReversed(),Zt=P.isInstancedMesh===!0,Le=P.isBatchedMesh===!0,zt=!!x.map,ue=!!x.matcap,fe=!!G,ee=fe&&G.isPMREMTexture===!0,Ge=!!x.aoMap,De=!!x.lightMap,$e=!!x.bumpMap&&x.wireframe===!1,ge=!!x.normalMap,Ii=!!x.displacementMap,Fe=!!x.emissiveMap,ci=!!x.metalnessMap,_i=!!x.roughnessMap,yi=x.anisotropy>0,O=x.clearcoat>0,vi=x.diffuseRoughness>0,ve=x.dispersion>0,Me=x.retroreflectivity>0,pt=x.iridescence>0,Re=x.sheen>0,Ht=x.transmission>0,qt=yi&&!!x.anisotropyMap,C=O&&!!x.clearcoatMap,b=O&&!!x.clearcoatNormalMap,B=O&&!!x.clearcoatRoughnessMap,ot=vi&&!!x.diffuseRoughnessMap,$=pt&&!!x.iridescenceMap,ft=pt&&!!x.iridescenceThicknessMap,yt=Re&&!!x.sheenColorMap,Q=Re&&!!x.sheenRoughnessMap,tt=!!x.specularMap,mt=!!x.specularColorMap,N=!!x.specularIntensityMap,et=Ht&&!!x.transmissionMap,Z=Ht&&!!x.thicknessMap,gt=!!x.gradientMap,ut=!!x.alphaMap,dt=x.alphaTest>0,Ft=!!x.alphaHash,ie=!!x.extensions,lt=yn;x.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(lt=i.toneMapping);let Vt=ee?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,te={shaderID:rt,shaderType:x.type,shaderName:x.name,vertexShader:Wt,fragmentShader:J,defines:x.defines,customVertexShaderID:xt,customFragmentShaderID:Et,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:Le,batchingColor:Le&&P._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&P.instanceColor!==null,instancingMorph:Zt&&P.morphTexture!==null,outputColorSpace:Ut===null?i.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:zt,matcap:ue,envMap:fe,envMapMode:fe&&G.mapping,envMapPMREM:ee,envMapMaxLod:ee?Vt.length-1:null,envMapSize:ee?Vt[0].width:null,aoMap:Ge,lightMap:De,bumpMap:$e,normalMap:ge,displacementMap:Ii,emissiveMap:Fe,normalMapObjectSpace:ge&&x.normalMapType===ff,normalMapTangentSpace:ge&&x.normalMapType===ql,packedNormalMap:ge&&x.normalMapType===ql&&n_(x.normalMap.format),metalnessMap:ci,roughnessMap:_i,anisotropy:yi,anisotropyMap:qt,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:B,diffuseRoughness:vi,diffuseRoughnessMap:ot,dispersion:ve,retroreflection:Me,iridescence:pt,iridescenceMap:$,iridescenceThicknessMap:ft,sheen:Re,sheenColorMap:yt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:mt,specularIntensityMap:N,transmission:Ht,transmissionMap:et,thicknessMap:Z,gradientMap:gt,opaque:x.transparent===!1&&x.blending===pr&&x.alphaToCoverage===!1,alphaMap:ut,alphaTest:dt,alphaHash:Ft,combine:x.combine,mapUv:zt&&m(x.map.channel),aoMapUv:Ge&&m(x.aoMap.channel),lightMapUv:De&&m(x.lightMap.channel),bumpMapUv:$e&&m(x.bumpMap.channel),normalMapUv:ge&&m(x.normalMap.channel),displacementMapUv:Ii&&m(x.displacementMap.channel),emissiveMapUv:Fe&&m(x.emissiveMap.channel),metalnessMapUv:ci&&m(x.metalnessMap.channel),roughnessMapUv:_i&&m(x.roughnessMap.channel),anisotropyMapUv:qt&&m(x.anisotropyMap.channel),clearcoatMapUv:C&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&m(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&m(x.diffuseRoughnessMap.channel),iridescenceMapUv:$&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&m(x.sheenRoughnessMap.channel),specularMapUv:tt&&m(x.specularMap.channel),specularColorMapUv:mt&&m(x.specularColorMap.channel),specularIntensityMapUv:N&&m(x.specularIntensityMap.channel),transmissionMapUv:et&&m(x.transmissionMap.channel),thicknessMapUv:Z&&m(x.thicknessMap.channel),alphaMapUv:ut&&m(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ge||yi),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(zt||ut),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&ge===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ht,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:Ct,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:F.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:zt&&x.map.isVideoTexture===!0&&se.getTransfer(x.map.colorSpace)===pe,decodeVideoTextureEmissive:Fe&&x.emissiveMap.isVideoTexture===!0&&se.getTransfer(x.emissiveMap.colorSpace)===pe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ye,flipSided:x.side===oi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ie&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&x.extensions.multiDraw===!0||Le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return te.vertexUv1s=l.has(1),te.vertexUv2s=l.has(2),te.vertexUv3s=l.has(3),l.clear(),te}function _(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)w.push(I),w.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(d(w,x),p(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function d(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function p(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let w=f[x.type],I;if(w){let L=Mn[w];I=Wn.clone(L.uniforms)}else I=x.uniforms;return I}function v(x,w){let I=h.get(w);return I!==void 0?++I.usedTimes:(I=new e_(i,w,x,s),c.push(I),h.set(w,I)),I}function M(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:v,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:S}}function r_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function a_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Wf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function o(f,m,g,_,d,p){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:m,material:g,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:d,group:p},i[t]=y):(y.id=f.id,y.object=f,y.geometry=m,y.material=g,y.materialVariant=a(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=d,y.group=p),t++,y}function l(f,m,g,_,d,p,y){y.reversedDepth===!0&&(d=-d);let v=o(f,m,g,_,d,p);g.transmission>0?n.push(v):g.transparent===!0?s.push(v):e.push(v)}function c(f,m,g,_,d,p){let y=o(f,m,g,_,d,p);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,m){e.length>1&&e.sort(f||a_),n.length>1&&n.sort(m||Wf),s.length>1&&s.sort(m||Wf)}function u(){for(let f=t,m=i.length;f<m;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function o_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Xf,i.set(n,[a])):s>=r.length?(a=new Xf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function l_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new At};break;case"SpotLight":e={position:new k,direction:new k,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function c_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var h_=0;function u_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function f_(i){let t=new l_,e=c_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new he,a=new he;function o(c){let h=0,u=0,f=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let m=0,g=0,_=0,d=0,p=0,y=0,v=0,M=0,A=0,S=0,x=0,w=0,I=0,L=0;c.sort(u_);for(let F=0,z=c.length;F<z;F++){let D=c[F],X=D.color,K=D.intensity,G=D.distance,rt=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===os?rt=D.shadow.map.texture:rt=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=X.r*K,u+=X.g*K,f+=X.b*K;else if(D.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(D.sh.coefficients[W],K);L++}else if(D.isSunLight){let W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let it=D.shadow,at=e.get(D);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),n.sunShadow[g]=at,n.sunShadowMap[g]=rt;let Ct=it.getViewportCount();for(let Wt=0;Wt<Ct;Wt++)n.sunShadowMatrix[_+Wt]=it.getMatrix(Wt),n.sunShadowCascade[_+Wt]=it._cascadeData[Wt];_+=Ct,g++}n.sun[m]=W,m++}else if(D.isDirectionalLight){let W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let it=D.shadow,at=e.get(D);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize=it.mapSize,n.directionalShadow[d]=at,n.directionalShadowMap[d]=rt,n.directionalShadowMatrix[d]=D.shadow.matrix,A++}n.directional[d]=W,d++}else if(D.isSpotLight){let W=t.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(X).multiplyScalar(K),W.distance=G,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,n.spot[y]=W;let it=D.shadow;if(D.map&&(n.spotLightMap[w]=D.map,w++,it.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[y]=it.matrix,D.castShadow){let at=e.get(D);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize=it.mapSize,n.spotShadow[y]=at,n.spotShadowMap[y]=rt,x++}y++}else if(D.isRectAreaLight){let W=t.get(D);W.color.copy(X).multiplyScalar(K),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),n.rectArea[v]=W,v++}else if(D.isPointLight){let W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){let it=D.shadow,at=e.get(D);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize=it.mapSize,at.shadowCameraNear=it.camera.near,at.shadowCameraFar=it.camera.far,n.pointShadow[p]=at,n.pointShadowMap[p]=rt,n.pointShadowMatrix[p]=D.shadow.matrix,S++}n.point[p]=W,p++}else if(D.isHemisphereLight){let W=t.get(D);W.skyColor.copy(D.color).multiplyScalar(K),W.groundColor.copy(D.groundColor).multiplyScalar(K),n.hemi[M]=W,M++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.sunLength!==m||P.directionalLength!==d||P.pointLength!==p||P.spotLength!==y||P.rectAreaLength!==v||P.hemiLength!==M||P.numSunShadows!==g||P.numDirectionalShadows!==A||P.numPointShadows!==S||P.numSpotShadows!==x||P.numSpotMaps!==w||P.numLightProbes!==L)&&(n.sun.length=m,n.directional.length=d,n.spot.length=y,n.rectArea.length=v,n.point.length=p,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-I,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=L,P.sunLength=m,P.directionalLength=d,P.pointLength=p,P.spotLength=y,P.rectAreaLength=v,P.hemiLength=M,P.numSunShadows=g,P.numDirectionalShadows=A,P.numPointShadows=S,P.numSpotShadows=x,P.numSpotMaps=w,P.numLightProbes=L,n.version=h_++)}function l(c,h){let u=0,f=0,m=0,g=0,_=0,d=0,p=h.matrixWorldInverse;for(let y=0,v=c.length;y<v;y++){let M=c[y];if(M.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),u++}else if(M.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),f++}else if(M.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let A=n.point[m];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),m++}else if(M.isHemisphereLight){let A=n.hemi[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),d++}}}return{setup:o,setupView:l,state:n}}function qf(i){let t=new f_(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function d_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new qf(i),t.set(s,[o])):r>=a.length?(o=new qf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var p_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,g_=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],x_=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Yf=new he,Ia=new k,xh=new k;function __(i,t,e){let n=new es,s=new Ot,r=new Ot,a=new Ce,o=new Xo,l=new qo,c={},h=e.maxTextureSize,u={[as]:oi,[oi]:as,[Ye]:Ye},f=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:p_,fragmentShader:m_}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new pi;g.setAttribute("position",new ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ye(g,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ma;let p=this.type;this.render=function(S,x,w){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;this.type===Vu&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ma);let I=i.getRenderTarget(),L=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(zn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let z=p!==this.type;z&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(X=>X.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,X=S.length;D<X;D++){let K=S[D],G=K.shadow;if(G===void 0){Gt("WebGLShadowMap:",K,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let rt=G.getFrameExtents();s.multiply(rt),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,G.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||z===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===dr){if(K.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new ke(s.x,s.y,{format:os,type:Ke,minFilter:wi,magFilter:wi,generateMipmaps:!1}),G.map.texture.name=K.name+".shadowMap",G.map.depthTexture=new cn(s.x,s.y,Yi),G.map.depthTexture.name=K.name+".shadowMapDepth",G.map.depthTexture.format=Fn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=be,G.map.depthTexture.magFilter=be}else K.isPointLight?(G.map=new Da(s.x),G.map.depthTexture=new oa(s.x,ki)):(G.map=new ke(s.x,s.y),G.map.depthTexture=new cn(s.x,s.y,ki)),G.map.depthTexture.name=K.name+".shadowMap",G.map.depthTexture.format=Fn,this.type===ma?(G.map.depthTexture.compareFunction=W?sh:nh,G.map.depthTexture.minFilter=wi,G.map.depthTexture.magFilter=wi):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=be,G.map.depthTexture.magFilter=be);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let it=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();K.isPointLight!==!0&&G.updateMatrices(K,w);let at=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let Ct=0;Ct<it;Ct++){let Wt=G.getCamera(Ct);if(K.isPointLight){let J=G.camera,xt=G.matrix,Et=K.distance||J.far;Et!==J.far&&(J.far=Et,J.updateProjectionMatrix()),Ia.setFromMatrixPosition(K.matrixWorld),J.position.copy(Ia),xh.copy(J.position),xh.add(g_[Ct]),J.up.copy(x_[Ct]),J.lookAt(xh),J.updateMatrixWorld(),xt.makeTranslation(-Ia.x,-Ia.y,-Ia.z),Yf.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Yf,J.coordinateSystem,J.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Ct),i.clear();else{Ct===0&&(i.setRenderTarget(G.map),i.clear());let J=G.getViewport(Ct);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),F.viewport(a)}n=G.getFrustum(Ct),M(x,w,Wt,K,at,this.type)}G.isPointLightShadow!==!0&&this.type===dr&&y(G,w),G.needsUpdate=!1}p=this.type,d.needsUpdate=!1,i.setRenderTarget(I,L,P)};function y(S,x){let w=t.update(_);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null?S.mapPass=new ke(s.x,s.y,{format:os,type:Ke}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,w,f,_,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value.set(S.map.width,S.map.height),m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,w,m,_,null)}function v(S,x,w,I){let L=null,P=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)L=P;else if(L=w.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=L.uuid,z=x.uuid,D=c[F];D===void 0&&(D={},c[F]=D);let X=D[z];X===void 0&&(X=L.clone(),D[z]=X,x.addEventListener("dispose",A)),L=X}if(L.visible=x.visible,L.wireframe=x.wireframe,I===dr?L.side=x.shadowSide!==null?x.shadowSide:x.side:L.side=x.shadowSide!==null?x.shadowSide:u[x.side],L.alphaMap=x.alphaMap,L.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,L.map=x.map,L.clipShadows=x.clipShadows,L.clippingPlanes=x.clippingPlanes,L.clipIntersection=x.clipIntersection,L.displacementMap=x.displacementMap,L.displacementScale=x.displacementScale,L.displacementBias=x.displacementBias,L.wireframeLinewidth=x.wireframeLinewidth,L.linewidth=x.linewidth,w.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let F=i.properties.get(L);F.light=w}return L}function M(S,x,w,I,L,P){if(S.visible===!1)return;if(S.layers.test(L)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===dr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let D=t.update(S),X=S.material;if(Array.isArray(X)){let K=D.groups;for(let G=0,rt=K.length;G<rt;G++){let W=K[G],it=X[W.materialIndex];if(it&&it.visible){let at=v(S,it,I,P);S.onBeforeShadow(i,S,x,w,D,at,W),i.renderBufferDirect(w,null,D,at,S,W),S.onAfterShadow(i,S,x,w,D,at,W)}}}else if(X.visible){let K=v(S,X,I,P);S.onBeforeShadow(i,S,x,w,D,K,null),i.renderBufferDirect(w,null,D,K,S,null),S.onAfterShadow(i,S,x,w,D,K,null)}}let z=S.children;for(let D=0,X=z.length;D<X;D++)M(z[D],x,w,I,L,P)}function A(S){S.target.removeEventListener("dispose",A);for(let w in c){let I=c[w],L=S.target.uuid;L in I&&(I[L].dispose(),delete I[L])}}}function y_(i,t){function e(){let N=!1,et=new Ce,Z=null,gt=new Ce(0,0,0,0);return{setMask:function(ut){Z!==ut&&!N&&(i.colorMask(ut,ut,ut,ut),Z=ut)},setLocked:function(ut){N=ut},setClear:function(ut,dt,Ft,ie,lt){lt===!0&&(ut*=ie,dt*=ie,Ft*=ie),et.set(ut,dt,Ft,ie),gt.equals(et)===!1&&(i.clearColor(ut,dt,Ft,ie),gt.copy(et))},reset:function(){N=!1,Z=null,gt.set(-1,0,0,0)}}}function n(){let N=!1,et=!1,Z=null,gt=null,ut=null;return{setReversed:function(dt){if(et!==dt){let Ft=t.get("EXT_clip_control");dt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),et=dt;let ie=ut;ut=null,this.setClear(ie)}},getReversed:function(){return et},setTest:function(dt){dt?ht(i.DEPTH_TEST):Zt(i.DEPTH_TEST)},setMask:function(dt){Z!==dt&&!N&&(i.depthMask(dt),Z=dt)},setFunc:function(dt){if(et&&(dt=Sf[dt]),gt!==dt){switch(dt){case Ao:i.depthFunc(i.NEVER);break;case Ro:i.depthFunc(i.ALWAYS);break;case Co:i.depthFunc(i.LESS);break;case nr:i.depthFunc(i.LEQUAL);break;case Io:i.depthFunc(i.EQUAL);break;case Lo:i.depthFunc(i.GEQUAL);break;case Do:i.depthFunc(i.GREATER);break;case No:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=dt}},setLocked:function(dt){N=dt},setClear:function(dt){ut!==dt&&(ut=dt,et&&(dt=1-dt),i.clearDepth(dt))},reset:function(){N=!1,Z=null,gt=null,ut=null,et=!1}}}function s(){let N=!1,et=null,Z=null,gt=null,ut=null,dt=null,Ft=null,ie=null,lt=null;return{setTest:function(Vt){N||(Vt?ht(i.STENCIL_TEST):Zt(i.STENCIL_TEST))},setMask:function(Vt){et!==Vt&&!N&&(i.stencilMask(Vt),et=Vt)},setFunc:function(Vt,te,St){(Z!==Vt||gt!==te||ut!==St)&&(i.stencilFunc(Vt,te,St),Z=Vt,gt=te,ut=St)},setOp:function(Vt,te,St){(dt!==Vt||Ft!==te||ie!==St)&&(i.stencilOp(Vt,te,St),dt=Vt,Ft=te,ie=St)},setLocked:function(Vt){N=Vt},setClear:function(Vt){lt!==Vt&&(i.clearStencil(Vt),lt=Vt)},reset:function(){N=!1,et=null,Z=null,gt=null,ut=null,dt=null,Ft=null,ie=null,lt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},m=new WeakMap,g=[],_=null,d=!1,p=null,y=null,v=null,M=null,A=null,S=null,x=null,w=new At(0,0,0),I=0,L=!1,P=null,F=null,z=null,D=null,X=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,rt=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=rt>=1):W.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=rt>=2);let it=null,at={},Ct=i.getParameter(i.SCISSOR_BOX),Wt=i.getParameter(i.VIEWPORT),J=new Ce().fromArray(Ct),xt=new Ce().fromArray(Wt);function Et(N,et,Z,gt){let ut=new Uint8Array(4),dt=i.createTexture();i.bindTexture(N,dt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<Z;Ft++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(et+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return dt}let Ut={};Ut[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),Ut[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ut[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(i.DEPTH_TEST),a.setFunc(nr),$e(!1),ge(Xc),ht(i.CULL_FACE),Ge(zn);function ht(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Zt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Le(N,et){return f[N]!==et?(i.bindFramebuffer(N,et),f[N]=et,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=et),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=et),!0):!1}function zt(N,et){let Z=g,gt=!1;if(N){Z=m.get(et),Z===void 0&&(Z=[],m.set(et,Z));let ut=N.textures;if(Z.length!==ut.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Ft=ut.length;dt<Ft;dt++)Z[dt]=i.COLOR_ATTACHMENT0+dt;Z.length=ut.length,gt=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,gt=!0);gt&&i.drawBuffers(Z)}function ue(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let fe={[bs]:i.FUNC_ADD,[Wu]:i.FUNC_SUBTRACT,[Xu]:i.FUNC_REVERSE_SUBTRACT};fe[qu]=i.MIN,fe[Yu]=i.MAX;let ee={[Ku]:i.ZERO,[Zu]:i.ONE,[Ju]:i.SRC_COLOR,[Kc]:i.SRC_ALPHA,[nf]:i.SRC_ALPHA_SATURATE,[tf]:i.DST_COLOR,[Qu]:i.DST_ALPHA,[$u]:i.ONE_MINUS_SRC_COLOR,[Zc]:i.ONE_MINUS_SRC_ALPHA,[ef]:i.ONE_MINUS_DST_COLOR,[ju]:i.ONE_MINUS_DST_ALPHA,[sf]:i.CONSTANT_COLOR,[rf]:i.ONE_MINUS_CONSTANT_COLOR,[af]:i.CONSTANT_ALPHA,[of]:i.ONE_MINUS_CONSTANT_ALPHA};function Ge(N,et,Z,gt,ut,dt,Ft,ie,lt,Vt){if(N===zn){d===!0&&(Zt(i.BLEND),d=!1);return}if(d===!1&&(ht(i.BLEND),d=!0),N!==Gu){if(N!==p||Vt!==L){if((y!==bs||A!==bs)&&(i.blendEquation(i.FUNC_ADD),y=bs,A=bs),Vt)switch(N){case pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ga:i.blendFunc(i.ONE,i.ONE);break;case qc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Yt("WebGLState: Invalid blending: ",N);break}else switch(N){case pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ga:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qc:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yc:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",N);break}v=null,M=null,S=null,x=null,w.set(0,0,0),I=0,p=N,L=Vt}return}ut=ut||et,dt=dt||Z,Ft=Ft||gt,(et!==y||ut!==A)&&(i.blendEquationSeparate(fe[et],fe[ut]),y=et,A=ut),(Z!==v||gt!==M||dt!==S||Ft!==x)&&(i.blendFuncSeparate(ee[Z],ee[gt],ee[dt],ee[Ft]),v=Z,M=gt,S=dt,x=Ft),(ie.equals(w)===!1||lt!==I)&&(i.blendColor(ie.r,ie.g,ie.b,lt),w.copy(ie),I=lt),p=N,L=!1}function De(N,et){N.side===Ye?Zt(i.CULL_FACE):ht(i.CULL_FACE);let Z=N.side===oi;et&&(Z=!Z),$e(Z),N.blending===pr&&N.transparent===!1?Ge(zn):Ge(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let gt=N.stencilWrite;o.setTest(gt),gt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Fe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):Zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function $e(N){P!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),P=N)}function ge(N){N!==zu?(ht(i.CULL_FACE),N!==F&&(N===Xc?i.cullFace(i.BACK):N===Hu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Zt(i.CULL_FACE),F=N}function Ii(N){N!==z&&(G&&i.lineWidth(N),z=N)}function Fe(N,et,Z){N?(ht(i.POLYGON_OFFSET_FILL),(D!==et||X!==Z)&&(D=et,X=Z,a.getReversed()&&(et=-et,Z=-Z),i.polygonOffset(et,Z))):Zt(i.POLYGON_OFFSET_FILL)}function ci(N){N?ht(i.SCISSOR_TEST):Zt(i.SCISSOR_TEST)}function _i(N){N===void 0&&(N=i.TEXTURE0+K-1),it!==N&&(i.activeTexture(N),it=N)}function yi(N,et,Z){Z===void 0&&(it===null?Z=i.TEXTURE0+K-1:Z=it);let gt=at[Z];gt===void 0&&(gt={type:void 0,texture:void 0},at[Z]=gt),(gt.type!==N||gt.texture!==et)&&(it!==Z&&(i.activeTexture(Z),it=Z),i.bindTexture(N,et||Ut[N]),gt.type=N,gt.texture=et)}function O(){let N=at[it];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function vi(){try{i.compressedTexImage2D(...arguments)}catch(N){Yt("WebGLState:",N)}}function ve(){try{i.compressedTexImage3D(...arguments)}catch(N){Yt("WebGLState:",N)}}function Me(){try{i.texSubImage2D(...arguments)}catch(N){Yt("WebGLState:",N)}}function pt(){try{i.texSubImage3D(...arguments)}catch(N){Yt("WebGLState:",N)}}function Re(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Yt("WebGLState:",N)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Yt("WebGLState:",N)}}function qt(){try{i.texStorage2D(...arguments)}catch(N){Yt("WebGLState:",N)}}function C(){try{i.texStorage3D(...arguments)}catch(N){Yt("WebGLState:",N)}}function b(){try{i.texImage2D(...arguments)}catch(N){Yt("WebGLState:",N)}}function B(){try{i.texImage3D(...arguments)}catch(N){Yt("WebGLState:",N)}}function ot(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function $(N,et){u[N]!==et&&(i.pixelStorei(N,et),u[N]=et)}function ft(N){J.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),J.copy(N))}function yt(N){xt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),xt.copy(N))}function Q(N,et){let Z=c.get(et);Z===void 0&&(Z=new WeakMap,c.set(et,Z));let gt=Z.get(N);gt===void 0&&(gt=i.getUniformBlockIndex(et,N.name),i.uniformBlockBinding(et,gt,gt),Z.set(N,gt))}function tt(N,et,Z){let ut=c.get(et).get(N);l[ut]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,ut,Z),l[ut]=Z)}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},it=null,at={},f={},l={},m=new WeakMap,g=[],_=null,d=!1,p=null,y=null,v=null,M=null,A=null,S=null,x=null,w=new At(0,0,0),I=0,L=!1,P=null,F=null,z=null,D=null,X=null,J.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:Zt,bindFramebuffer:Le,drawBuffers:zt,useProgram:ue,setBlending:Ge,setMaterial:De,setFlipSided:$e,setCullFace:ge,setLineWidth:Ii,setPolygonOffset:Fe,setScissorTest:ci,activeTexture:_i,bindTexture:yi,unbindTexture:O,compressedTexImage2D:vi,compressedTexImage3D:ve,texImage2D:b,texImage3D:B,pixelStorei:$,getParameter:ot,updateUBOMapping:Q,uniformBlockBinding:tt,texStorage2D:qt,texStorage3D:C,texSubImage2D:Me,texSubImage3D:pt,compressedTexSubImage2D:Re,compressedTexSubImage3D:Ht,scissor:ft,viewport:yt,reset:mt}}function v_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,h=new WeakMap,u=new Set,f,m=new WeakMap,g=new Set,_=new FinalizationRegistry(C=>g.delete(C)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,b){return d?new OffscreenCanvas(C,b):Kr("canvas")}function y(C,b,B){let ot=1,$=qt(C);if(($.width>B||$.height>B)&&(ot=B/Math.max($.width,$.height)),ot<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ft=Math.floor(ot*$.width),yt=Math.floor(ot*$.height);f===void 0&&(f=p(ft,yt));let Q=b?p(ft,yt):f;return Q.width=ft,Q.height=yt,Q.getContext("2d").drawImage(C,0,0,ft,yt),Gt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ft+"x"+yt+")."),Q}else return"data"in C&&Gt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),C;return C}function v(C){return C.generateMipmaps}function M(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,b,B,ot,$,ft=!1){if(C!==null){if(i[C]!==void 0)return i[C];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let yt;ot&&(yt=t.get("EXT_texture_norm16"),yt||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=b;if(b===i.RED&&(B===i.FLOAT&&(Q=i.R32F),B===i.HALF_FLOAT&&(Q=i.R16F),B===i.UNSIGNED_BYTE&&(Q=i.R8),B===i.UNSIGNED_SHORT&&yt&&(Q=yt.R16_EXT),B===i.SHORT&&yt&&(Q=yt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Q=i.R8UI),B===i.UNSIGNED_SHORT&&(Q=i.R16UI),B===i.UNSIGNED_INT&&(Q=i.R32UI),B===i.BYTE&&(Q=i.R8I),B===i.SHORT&&(Q=i.R16I),B===i.INT&&(Q=i.R32I)),b===i.RG&&(B===i.FLOAT&&(Q=i.RG32F),B===i.HALF_FLOAT&&(Q=i.RG16F),B===i.UNSIGNED_BYTE&&(Q=i.RG8),B===i.UNSIGNED_SHORT&&yt&&(Q=yt.RG16_EXT),B===i.SHORT&&yt&&(Q=yt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Q=i.RG8UI),B===i.UNSIGNED_SHORT&&(Q=i.RG16UI),B===i.UNSIGNED_INT&&(Q=i.RG32UI),B===i.BYTE&&(Q=i.RG8I),B===i.SHORT&&(Q=i.RG16I),B===i.INT&&(Q=i.RG32I)),b===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),B===i.UNSIGNED_INT&&(Q=i.RGB32UI),B===i.BYTE&&(Q=i.RGB8I),B===i.SHORT&&(Q=i.RGB16I),B===i.INT&&(Q=i.RGB32I)),b===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),B===i.UNSIGNED_INT&&(Q=i.RGBA32UI),B===i.BYTE&&(Q=i.RGBA8I),B===i.SHORT&&(Q=i.RGBA16I),B===i.INT&&(Q=i.RGBA32I)),b===i.RGB&&(B===i.UNSIGNED_SHORT&&yt&&(Q=yt.RGB16_EXT),B===i.SHORT&&yt&&(Q=yt.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),b===i.RGBA){let tt=ft?Yr:se.getTransfer($);B===i.FLOAT&&(Q=i.RGBA32F),B===i.HALF_FLOAT&&(Q=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Q=tt===pe?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&yt&&(Q=yt.RGBA16_EXT),B===i.SHORT&&yt&&(Q=yt.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(C,b){let B;return C?b===null||b===ki||b===As?B=i.DEPTH24_STENCIL8:b===Yi?B=i.DEPTH32F_STENCIL8:b===gr&&(B=i.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ki||b===As?B=i.DEPTH_COMPONENT24:b===Yi?B=i.DEPTH_COMPONENT32F:b===gr&&(B=i.DEPTH_COMPONENT16),B}function w(C,b){return v(C)===!0||C.isFramebufferTexture&&C.minFilter!==be&&C.minFilter!==wi?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function I(C){let b=new WeakRef(C);n.get(C).__ref=b,g.add(b),_.register(C,b,b)}function L(C){let b=n.get(C).__ref;b!==void 0&&(g.delete(b),_.unregister(b))}function P(C){z(C.target)}function F(C){D(C.target)}function z(C){C.removeEventListener("dispose",P),L(C),K(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function D(C){C.removeEventListener("dispose",F),L(C),rt(C)}function X(){for(let C of g){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?D(b):z(b))}g.clear(),u.clear()}function K(C){let b=n.get(C);if(b.__webglInit===void 0)return;let B=C.source,ot=m.get(B);if(ot){let $=ot[b.__cacheKey];$.usedTimes--,$.usedTimes===0&&G(C),Object.keys(ot).length===0&&m.delete(B)}n.remove(C)}function G(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let B=C.source,ot=m.get(B);delete ot[b.__cacheKey],a.memory.textures--}function rt(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let B=C.depthTexture;if(B&&B.renderTarget===C&&z(B),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(b.__webglFramebuffer[$]))for(let ft=0;ft<b.__webglFramebuffer[$].length;ft++)i.deleteFramebuffer(b.__webglFramebuffer[$][ft]);else i.deleteFramebuffer(b.__webglFramebuffer[$]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[$])}else{if(Array.isArray(b.__webglFramebuffer))for(let $=0;$<b.__webglFramebuffer.length;$++)i.deleteFramebuffer(b.__webglFramebuffer[$]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let $=0;$<b.__webglColorRenderbuffer.length;$++)b.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[$]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ot=C.textures;for(let $=0,ft=ot.length;$<ft;$++){let yt=n.get(ot[$]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),a.memory.textures--),n.remove(ot[$])}n.remove(C)}let W=0;function it(){W=0}function at(){return W}function Ct(C){W=C}function Wt(){let C=W;return C>=s.maxTextures&&Gt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,C}function J(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function xt(C,b){let B=n.get(C);if(C.isVideoTexture&&Re(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){let ot=C.image;if(ot===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{De(B,C,b);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+b)}function Et(C,b){let B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){De(B,C,b);return}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+b)}function Ut(C,b){let B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){De(B,C,b);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+b)}function ht(C,b){let B=n.get(C);if(C.version>0&&B.__version!==C.version){$e(B,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+b)}let Zt={[Po]:i.REPEAT,[pn]:i.CLAMP_TO_EDGE,[Uo]:i.MIRRORED_REPEAT},Le={[be]:i.NEAREST,[hf]:i.NEAREST_MIPMAP_NEAREST,[Es]:i.NEAREST_MIPMAP_LINEAR,[wi]:i.LINEAR,[ll]:i.LINEAR_MIPMAP_NEAREST,[Hn]:i.LINEAR_MIPMAP_LINEAR},zt={[pf]:i.NEVER,[rh]:i.ALWAYS,[mf]:i.LESS,[nh]:i.LEQUAL,[gf]:i.EQUAL,[sh]:i.GEQUAL,[xf]:i.GREATER,[_f]:i.NOTEQUAL};function ue(C,b){if(b.type===Yi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===wi||b.magFilter===ll||b.magFilter===Es||b.magFilter===Hn||b.minFilter===wi||b.minFilter===ll||b.minFilter===Es||b.minFilter===Hn)&&Gt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Zt[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Zt[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Zt[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Le[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Le[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,zt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===be||b.minFilter!==Es&&b.minFilter!==Hn||b.type===Yi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function fe(C,b){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",P),I(b));let ot=b.source,$=m.get(ot);$===void 0&&($={},m.set(ot,$));let ft=J(b);if(ft!==C.__cacheKey){$[ft]===void 0&&($[ft]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),$[ft].usedTimes++;let yt=$[C.__cacheKey];yt!==void 0&&($[C.__cacheKey].usedTimes--,yt.usedTimes===0&&G(b)),C.__cacheKey=ft,C.__webglTexture=$[ft].texture}return B}function ee(C,b,B){return Math.floor(Math.floor(C/B)/b)}function Ge(C,b,B,ot){let ft=C.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,B,ot,b.data);else{ft.sort((N,et)=>N.start-et.start);let yt=0;for(let N=1;N<ft.length;N++){let et=ft[yt],Z=ft[N],gt=et.start+et.count,ut=ee(Z.start,b.width,4),dt=ee(et.start,b.width,4);Z.start<=gt+1&&ut===dt&&ee(Z.start+Z.count-1,b.width,4)===ut?et.count=Math.max(et.count,Z.start+Z.count-et.start):(++yt,ft[yt]=Z)}ft.length=yt+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let N=0,et=ft.length;N<et;N++){let Z=ft[N],gt=Math.floor(Z.start/4),ut=Math.ceil(Z.count/4),dt=gt%b.width,Ft=Math.floor(gt/b.width),ie=ut,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ft),e.texSubImage2D(i.TEXTURE_2D,0,dt,Ft,ie,lt,B,ot,b.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function De(C,b,B){let ot=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ot=i.TEXTURE_3D);let $=fe(C,b),ft=b.source;e.bindTexture(ot,C.__webglTexture,i.TEXTURE0+B);let yt=n.get(ft);if(ft.version!==yt.__version||$===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let lt=se.getPrimaries(se.workingColorSpace),Vt=b.colorSpace===Gn?null:se.getPrimaries(b.colorSpace),te=b.colorSpace===Gn||lt===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let tt=y(b.image,!1,s.maxTextureSize);tt=Ht(b,tt);let mt=r.convert(b.format,b.colorSpace),N=r.convert(b.type),et=S(b.internalFormat,mt,N,b.normalized,b.colorSpace,b.isVideoTexture);ue(ot,b);let Z,gt=b.mipmaps,ut=b.isVideoTexture!==!0,dt=yt.__version===void 0||$===!0,Ft=ft.dataReady,ie=w(b,tt);if(b.isDepthTexture)et=x(b.format===Vn,b.type),dt&&(ut?e.texStorage2D(i.TEXTURE_2D,1,et,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,et,tt.width,tt.height,0,mt,N,null));else if(b.isDataTexture)if(gt.length>0){ut&&dt&&e.texStorage2D(i.TEXTURE_2D,ie,et,gt[0].width,gt[0].height);for(let lt=0,Vt=gt.length;lt<Vt;lt++)Z=gt[lt],ut?Ft&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,Z.width,Z.height,mt,N,Z.data):e.texImage2D(i.TEXTURE_2D,lt,et,Z.width,Z.height,0,mt,N,Z.data);b.generateMipmaps=!1}else ut?(dt&&e.texStorage2D(i.TEXTURE_2D,ie,et,tt.width,tt.height),Ft&&Ge(b,tt,mt,N)):e.texImage2D(i.TEXTURE_2D,0,et,tt.width,tt.height,0,mt,N,tt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ut&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,et,gt[0].width,gt[0].height,tt.depth);for(let lt=0,Vt=gt.length;lt<Vt;lt++)if(Z=gt[lt],b.format!==Bi)if(mt!==null)if(ut){if(Ft)if(b.layerUpdates.size>0){let te=mh(Z.width,Z.height,b.format,b.type);for(let St of b.layerUpdates){let xe=Z.data.subarray(St*te/Z.data.BYTES_PER_ELEMENT,(St+1)*te/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,St,Z.width,Z.height,1,mt,xe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,Z.width,Z.height,tt.depth,mt,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,et,Z.width,Z.height,tt.depth,0,Z.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?Ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,Z.width,Z.height,tt.depth,mt,N,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,et,Z.width,Z.height,tt.depth,0,mt,N,Z.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ut&&dt&&e.texStorage2D(i.TEXTURE_2D,ie,et,gt[0].width,gt[0].height);for(let lt=0,Vt=gt.length;lt<Vt;lt++)Z=gt[lt],b.format!==Bi?mt!==null?ut?Ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,Z.width,Z.height,mt,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,et,Z.width,Z.height,0,Z.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?Ft&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,Z.width,Z.height,mt,N,Z.data):e.texImage2D(i.TEXTURE_2D,lt,et,Z.width,Z.height,0,mt,N,Z.data)}else if(b.isDataArrayTexture)if(ut){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,et,tt.width,tt.height,tt.depth),Ft)if(b.layerUpdates.size>0){let lt=mh(tt.width,tt.height,b.format,b.type);for(let Vt of b.layerUpdates){let te=tt.data.subarray(Vt*lt/tt.data.BYTES_PER_ELEMENT,(Vt+1)*lt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,tt.width,tt.height,1,mt,N,te)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,mt,N,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,et,tt.width,tt.height,tt.depth,0,mt,N,tt.data);else if(b.isData3DTexture)ut?(dt&&e.texStorage3D(i.TEXTURE_3D,ie,et,tt.width,tt.height,tt.depth),Ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,mt,N,tt.data)):e.texImage3D(i.TEXTURE_3D,0,et,tt.width,tt.height,tt.depth,0,mt,N,tt.data);else if(b.isFramebufferTexture){if(dt)if(ut)e.texStorage2D(i.TEXTURE_2D,ie,et,tt.width,tt.height);else{let lt=tt.width,Vt=tt.height;for(let te=0;te<ie;te++)e.texImage2D(i.TEXTURE_2D,te,et,lt,Vt,0,mt,N,null),lt>>=1,Vt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let lt=i.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),tt.parentNode!==lt){lt.appendChild(tt),u.add(b),lt.onpaint=Vt=>{let te=Vt.changedElements;for(let St of u)te.includes(St.image)&&(St.needsUpdate=!0)},lt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,tt);else{let te=i.RGBA,St=i.RGBA,xe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,te,St,xe,tt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(gt.length>0){if(ut&&dt){let lt=qt(gt[0]);e.texStorage2D(i.TEXTURE_2D,ie,et,lt.width,lt.height)}for(let lt=0,Vt=gt.length;lt<Vt;lt++)Z=gt[lt],ut?Ft&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,mt,N,Z):e.texImage2D(i.TEXTURE_2D,lt,et,mt,N,Z);b.generateMipmaps=!1}else if(ut){if(dt){let lt=qt(tt);e.texStorage2D(i.TEXTURE_2D,ie,et,lt.width,lt.height)}Ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,N,tt)}else e.texImage2D(i.TEXTURE_2D,0,et,mt,N,tt);v(b)&&b.mipmapsAutoUpdate===!0&&M(ot),yt.__version=ft.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function $e(C,b,B){if(b.image.length!==6)return;let ot=fe(C,b),$=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+B);let ft=n.get($);if($.version!==ft.__version||ot===!0){e.activeTexture(i.TEXTURE0+B);let yt=se.getPrimaries(se.workingColorSpace),Q=b.colorSpace===Gn?null:se.getPrimaries(b.colorSpace),tt=b.colorSpace===Gn||yt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let mt=b.isCompressedTexture||b.image[0].isCompressedTexture,N=b.image[0]&&b.image[0].isDataTexture,et=[];for(let St=0;St<6;St++)!mt&&!N?et[St]=y(b.image[St],!0,s.maxCubemapSize):et[St]=N?b.image[St].image:b.image[St],et[St]=Ht(b,et[St]);let Z=et[0],gt=r.convert(b.format,b.colorSpace),ut=r.convert(b.type),dt=S(b.internalFormat,gt,ut,b.normalized,b.colorSpace),Ft=b.isVideoTexture!==!0,ie=ft.__version===void 0||ot===!0,lt=$.dataReady,Vt=w(b,Z);ue(i.TEXTURE_CUBE_MAP,b);let te;if(b.isDepthTexture){if(dt=x(b.format===Vn,b.type),ie)if(Ft)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,dt,Z.width,Z.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,dt,Z.width,Z.height,0,gt,ut,null)}else if(mt){Ft&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,dt,Z.width,Z.height);for(let St=0;St<6;St++){te=et[St].mipmaps;for(let xe=0;xe<te.length;xe++){let Qe=te[xe];b.format!==Bi?gt!==null?Ft?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,0,0,Qe.width,Qe.height,gt,Qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,dt,Qe.width,Qe.height,0,Qe.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,0,0,Qe.width,Qe.height,gt,ut,Qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,dt,Qe.width,Qe.height,0,gt,ut,Qe.data)}}}else{if(te=b.mipmaps,Ft&&ie){te.length>0&&Vt++;let St=qt(et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,dt,St.width,St.height)}for(let St=0;St<6;St++)if(N){Ft?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,et[St].width,et[St].height,gt,ut,et[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,dt,et[St].width,et[St].height,0,gt,ut,et[St].data);for(let xe=0;xe<te.length;xe++){let Kn=te[xe].image[St].image;Ft?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,0,0,Kn.width,Kn.height,gt,ut,Kn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,dt,Kn.width,Kn.height,0,gt,ut,Kn.data)}}else{Ft?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,gt,ut,et[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,dt,gt,ut,et[St]);for(let xe=0;xe<te.length;xe++){let Qe=te[xe];Ft?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,0,0,gt,ut,Qe.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,dt,gt,ut,Qe.image[St])}}}v(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ft.__version=$.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ge(C,b,B,ot,$,ft){let yt=r.convert(B.format,B.colorSpace),Q=r.convert(B.type),tt=S(B.internalFormat,yt,Q,B.normalized,B.colorSpace),mt=n.get(b),N=n.get(B);if(N.__renderTarget=b,!mt.__hasExternalTextures){let et=Math.max(1,b.width>>ft),Z=Math.max(1,b.height>>ft);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,ft,tt,et,Z,b.depth,0,yt,Q,null):e.texImage2D($,ft,tt,et,Z,0,yt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),pt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,$,N.__webglTexture,0,Me(b)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,$,N.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ii(C,b,B){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let ot=b.depthTexture,$=ot&&ot.isDepthTexture?ot.type:null,ft=x(b.stencilBuffer,$),yt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(b),ft,b.width,b.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(b),ft,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ft,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,C)}else{let ot=b.textures;for(let $=0;$<ot.length;$++){let ft=ot[$],yt=r.convert(ft.format,ft.colorSpace),Q=r.convert(ft.type),tt=S(ft.internalFormat,yt,Q,ft.normalized,ft.colorSpace);pt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(b),tt,b.width,b.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(b),tt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,tt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(C,b,B){let ot=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(b.depthTexture);$.__renderTarget=b;let ft=ot?b.depthTexture.image[0]:b.depthTexture.image;(!$.__webglTexture||ft.width!==b.width||ft.height!==b.height)&&(ft.width=b.width,ft.height=b.height,b.depthTexture.needsUpdate=!0),ot?ht(b.depthTexture,0):xt(b.depthTexture,0);let yt=$.__webglTexture,Q=Me(b),tt=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,mt=b.depthTexture.format===Vn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Fn)pt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,tt,yt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,mt,tt,yt,0);else if(b.depthTexture.format===Vn)pt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,tt,yt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,mt,tt,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ci(C){let b=n.get(C),B=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let ot=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ot){let $=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ot.removeEventListener("dispose",$)};ot.addEventListener("dispose",$),b.__depthDisposeCallback=$}b.__boundDepthTexture=ot}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(B)for(let ot=0;ot<6;ot++)Fe(b.__webglFramebuffer[ot],C,ot);else C.texture.mipmaps.length>0?Fe(b.__webglFramebuffer[0],C,0):Fe(b.__webglFramebuffer,C,0);else if(B){b.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ot]),b.__webglDepthbuffer[ot]===void 0)b.__webglDepthbuffer[ot]=i.createRenderbuffer(),Ii(b.__webglDepthbuffer[ot],C,!1);else{let $=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=b.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ft)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Ii(b.__webglDepthbuffer,C,!1);else{let $=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _i(C,b,B){let ot=n.get(C);b!==void 0&&ge(ot.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&ci(C)}function yi(C){let b=C.texture,B=n.get(C),ot=n.get(b);C.addEventListener("dispose",F),I(C);let $=C.textures,ft=C.isWebGLCubeRenderTarget===!0,yt=$.length>1;if(yt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=b.version,a.memory.textures++),ft){B.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0){B.__webglFramebuffer[Q]=[];for(let tt=0;tt<b.mipmaps.length;tt++)B.__webglFramebuffer[Q][tt]=i.createFramebuffer()}else B.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(b.mipmaps.length>0){B.__webglFramebuffer=[];for(let Q=0;Q<b.mipmaps.length;Q++)B.__webglFramebuffer[Q]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(yt)for(let Q=0,tt=$.length;Q<tt;Q++){let mt=n.get($[Q]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&pt(C)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Q=0;Q<$.length;Q++){let tt=$[Q];B.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Q]);let mt=r.convert(tt.format,tt.colorSpace),N=r.convert(tt.type),et=S(tt.internalFormat,mt,N,tt.normalized,tt.colorSpace,C.isXRRenderTarget===!0),Z=Me(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,et,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,B.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Ii(B.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),ue(i.TEXTURE_CUBE_MAP,b);for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0)for(let tt=0;tt<b.mipmaps.length;tt++)ge(B.__webglFramebuffer[Q][tt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else ge(B.__webglFramebuffer[Q],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);v(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let Q=0,tt=$.length;Q<tt;Q++){let mt=$[Q],N=n.get(mt),et=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(et=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,N.__webglTexture),ue(et,mt),ge(B.__webglFramebuffer,C,mt,i.COLOR_ATTACHMENT0+Q,et,0),v(mt)&&M(et)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,ot.__webglTexture),ue(Q,b),b.mipmaps.length>0)for(let tt=0;tt<b.mipmaps.length;tt++)ge(B.__webglFramebuffer[tt],C,b,i.COLOR_ATTACHMENT0,Q,tt);else ge(B.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,Q,0);v(b)?M(Q):b.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ci(C)}function O(C){let b=C.textures;for(let B=0,ot=b.length;B<ot;B++){let $=b[B];if(v($)&&$.mipmapsAutoUpdate===!0){let ft=A(C),yt=n.get($).__webglTexture;e.bindTexture(ft,yt),M(ft),e.unbindTexture()}}}let vi=[];function ve(C){if(C.samples>0){if(pt(C)===!1){let b=C.textures,B=C.width,ot=C.height,$=i.COLOR_BUFFER_BIT,ft=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(C),Q=b.length>1;if(Q)for(let mt=0;mt<b.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let mt=0;mt<b.length;mt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[mt]);let N=n.get(b[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,B,ot,0,0,B,ot,$,i.NEAREST),l===!0&&(vi.length=0,vi.push(i.COLOR_ATTACHMENT0+mt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&vi.push(ft),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vi))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let mt=0;mt<b.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[mt]);let N=n.get(b[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,N,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Me(C){return Math.min(s.maxSamples,C.samples)}function pt(C){let b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Re(C){let b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Ht(C,b){let B=C.colorSpace,ot=C.format,$=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==qr&&B!==Gn&&(se.getTransfer(B)===pe?(ot!==Bi||$!==mi)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",B)),b}function qt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Wt,this.resetTextureUnits=it,this.getTextureUnits=at,this.setTextureUnits=Ct,this.setTexture2D=xt,this.setTexture2DArray=Et,this.setTexture3D=Ut,this.setTextureCube=ht,this.rebindTextures=_i,this.setupRenderTarget=yi,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=ci,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=pt,this.dispose=X}function M_(i,t){function e(n,s=Gn){let r,a=se.getTransfer(s);if(n===mi)return i.UNSIGNED_BYTE;if(n===hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===th)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$c)return i.BYTE;if(n===Qc)return i.SHORT;if(n===gr)return i.UNSIGNED_SHORT;if(n===cl)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===Yi)return i.FLOAT;if(n===Ke)return i.HALF_FLOAT;if(n===eh)return i.ALPHA;if(n===ih)return i.RGB;if(n===Bi)return i.RGBA;if(n===Fn)return i.DEPTH_COMPONENT;if(n===Vn)return i.DEPTH_STENCIL;if(n===fl)return i.RED;if(n===dl)return i.RED_INTEGER;if(n===os)return i.RG;if(n===pl)return i.RG_INTEGER;if(n===ml)return i.RGBA_INTEGER;if(n===ba||n===wa||n===Ta||n===Ea)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gl||n===xl||n===_l||n===yl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vl||n===Ml||n===Sl||n===bl||n===wl||n===Aa||n===Tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vl||n===Ml)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bl)return r.COMPRESSED_R11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Aa)return r.COMPRESSED_RG11_EAC;if(n===Tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===El||n===Al||n===Rl||n===Cl||n===Il||n===Ll||n===Dl||n===Nl||n===Pl||n===Ul||n===Fl||n===Ol||n===kl||n===Bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===El)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zl||n===Hl||n===Vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zl)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gl||n===Wl||n===Ra||n===Xl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var S_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b_=`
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

}`,wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new la(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new He({vertexShader:S_,fragmentShader:b_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new is(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Th=class extends mn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,m=null,g=null,_=typeof XRWebGLBinding<"u",d=new wh,p={},y=e.getContextAttributes(),v=null,M=null,A=[],S=[],x=new Ot,w=null,I=null,L=new bi;L.viewport=new Ce;let P=new bi;P.viewport=new Ce;let F=[L,P],z=new sl,D=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let xt=A[J];return xt===void 0&&(xt=new lr,A[J]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(J){let xt=A[J];return xt===void 0&&(xt=new lr,A[J]=xt),xt.getGripSpace()},this.getHand=function(J){let xt=A[J];return xt===void 0&&(xt=new lr,A[J]=xt),xt.getHandSpace()};function K(J){let xt=S.indexOf(J.inputSource);if(xt===-1)return;let Et=A[xt];Et!==void 0&&(Et.update(J.inputSource,J.frame,c||a),Et.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",rt);for(let J=0;J<A.length;J++){let xt=S[J];xt!==null&&(S[J]=null,A[J].disconnect(xt))}D=null,X=null,d.reset();for(let J in p)delete p[J];if(t.setRenderTarget(v),m=null,f=null,u=null,s=null,M=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),I!==null){let J=I.camera;J.fov=I.fov,J.zoom=I.zoom,J.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",G),s.addEventListener("inputsourceschange",rt),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Ut=null,ht=null;y.depth&&(ht=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=y.stencil?Vn:Fn,Ut=y.stencil?As:ki);let Zt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new ke(f.textureWidth,f.textureHeight,{format:Bi,type:mi,depthTexture:new cn(f.textureWidth,f.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Et={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new ke(m.framebufferWidth,m.framebufferHeight,{format:Bi,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function rt(J){for(let xt=0;xt<J.removed.length;xt++){let Et=J.removed[xt],Ut=S.indexOf(Et);Ut>=0&&(S[Ut]=null,A[Ut].disconnect(Et))}for(let xt=0;xt<J.added.length;xt++){let Et=J.added[xt],Ut=S.indexOf(Et);if(Ut===-1){for(let Zt=0;Zt<A.length;Zt++)if(Zt>=S.length){S.push(Et),Ut=Zt;break}else if(S[Zt]===null){S[Zt]=Et,Ut=Zt;break}if(Ut===-1)break}let ht=A[Ut];ht&&ht.connect(Et)}}function W(J,xt){xt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(xt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let xt=J.near,Et=J.far;d.texture!==null&&(d.depthNear>0&&(xt=d.depthNear),d.depthFar>0&&(Et=d.depthFar)),z.near=P.near=L.near=xt,z.far=P.far=L.far=Et,(D!==z.near||X!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),D=z.near,X=z.far),z.layers.mask=J.layers.mask|6,L.layers.mask=z.layers.mask&-5,P.layers.mask=z.layers.mask&-3;let Ut=J.parent,ht=z.cameras;W(z,Ut);for(let Zt=0;Zt<ht.length;Zt++)W(ht[Zt],Ut);z.projectionMatrix.copy(L.projectionMatrix),z.projectionMatrixInverse.copy(L.projectionMatrixInverse),I===null&&J.isPerspectiveCamera&&(I={camera:J,fov:J.fov,zoom:J.zoom}),it(J,z,Ut)};function it(J,xt,Et){Et===null?J.matrix.copy(xt.matrixWorld):(J.matrix.copy(Et.matrixWorld),J.matrix.invert(),J.matrix.multiply(xt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(xt.projectionMatrix),J.projectionMatrixInverse.copy(xt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ar*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(z)},this.getCameraTexture=function(J){return p[J]};let at=null;function Ct(J,xt){if(h=xt.getViewerPose(c||a),g=xt,h!==null){let Et=h.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let Ut=!1;Et.length!==z.cameras.length&&(z.cameras.length=0,Ut=!0);for(let zt=0;zt<Et.length;zt++){let ue=Et[zt],fe=null;if(m!==null)fe=m.getViewport(ue);else{let Ge=u.getViewSubImage(f,ue);fe=Ge.viewport,zt===0&&(t.setRenderTargetTextures(M,Ge.colorTexture,Ge.depthStencilTexture),t.setRenderTarget(M))}let ee=F[zt];ee===void 0&&(ee=new bi,ee.layers.enable(zt),ee.viewport=new Ce,F[zt]=ee),ee.matrix.fromArray(ue.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(ue.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(fe.x,fe.y,fe.width,fe.height),zt===0&&(z.matrix.copy(ee.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ut===!0&&z.cameras.push(ee)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let zt=u.getDepthInformation(Et[0]);zt&&zt.isValid&&zt.texture&&d.init(zt,s.renderState)}if(ht&&ht.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let zt=0;zt<Et.length;zt++){let ue=Et[zt].camera;if(ue){let fe=p[ue];fe||(fe=new la,p[ue]=fe);let ee=u.getCameraImage(ue);fe.sourceTexture=ee}}}}for(let Et=0;Et<A.length;Et++){let Ut=S[Et],ht=A[Et];Ut!==null&&ht!==void 0&&ht.update(Ut,xt,c||a)}at&&at(J,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),g=null}let Wt=new Kf;Wt.setAnimationLoop(Ct),this.setAnimationLoop=function(J){at=J},this.dispose=function(){}}},w_=new he,sd=new Jt;sd.set(-1,0,0,0,1,0,0,0,1);function T_(i,t){function e(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function n(d,p){p.color.getRGB(d.fogColor.value,fh(i)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,y,v,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(d,p):p.isMeshLambertMaterial?(r(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(d,p),u(d,p)):p.isMeshPhongMaterial?(r(d,p),h(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(d,p),f(d,p),p.isMeshPhysicalMaterial&&m(d,p,M)):p.isMeshMatcapMaterial?(r(d,p),g(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),_(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&o(d,p)):p.isPointsMaterial?l(d,p,y,v):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,e(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===oi&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,e(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===oi&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,e(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,e(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let y=t.get(p),v=y.envMap,M=y.envMapRotation;v&&(d.envMap.value=v,d.envMapRotation.value.setFromMatrix4(w_.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(sd),d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform))}function o(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,y,v){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*y,d.scale.value=v*.5,p.map&&(d.map.value=p.map,e(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function h(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function u(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function f(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function m(d,p,y){d.ior.value=p.ior,p.diffuseRoughness>0&&(d.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===oi&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.retroreflectivity>0&&(d.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=y.texture,d.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,p){p.matcap&&(d.matcap.value=p.matcap)}function _(d,p){let y=t.get(p).light;d.referencePosition.value.setFromMatrixPosition(y.matrixWorld),d.nearDistance.value=y.shadow.camera.near,d.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function E_(i,t,e,n){let s={},r={};function a(y,v){let M=v.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,v){let M=s[y.id];M===void 0&&(g(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",d));let A=v.program;n.updateUBOMapping(y,A);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let v=i.createBuffer(),M=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(y){let v=s[y.id],M=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,x=M.length;S<x;S++){let w=M[S];if(Array.isArray(w))for(let I=0,L=w.length;I<L;I++)h(w[I],S,I,A);else h(w,S,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,v,M,A){if(f(y,v,M,A)===!0){let S=y.__offset,x=y.value;if(Array.isArray(x)){let w=0;for(let I=0;I<x.length;I++){let L=x[I],P=_(L,!0);u(L,y.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function u(y,v,M){typeof y=="number"||typeof y=="boolean"?v[M]=y:y.isMatrix3?(v[M]=y.elements[0],v[M+1]=y.elements[1],v[M+2]=y.elements[2],v[M+3]=0,v[M+4]=y.elements[3],v[M+5]=y.elements[4],v[M+6]=y.elements[5],v[M+7]=0,v[M+8]=y.elements[6],v[M+9]=y.elements[7],v[M+10]=y.elements[8],v[M+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-M),M):y.toArray(v,M)}function f(y,v,M,A){let S=y.value,x=v+"_"+M;if(Array.isArray(S)){A[x]===void 0&&(A[x]=[]);let w=A[x],I=!1;for(let L=0;L<S.length;L++)m(S[L],w,L)===!0&&(I=!0);return I}return m(S,A,x)}function m(y,v,M){if(v[M]===void 0)return typeof y=="number"||typeof y=="boolean"?v[M]=y:ArrayBuffer.isView(y)?v[M]=y.slice():v[M]=y.clone(),!0;{let A=v[M];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return v[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function g(y){let v=y.uniforms,M=0,A=16;for(let x=0,w=v.length;x<w;x++){let I=Array.isArray(v[x])?v[x]:[v[x]];for(let L=0,P=I.length;L<P;L++){let F=I[L],z=Array.isArray(F.value)?F.value:[F.value],D=Array.isArray(v[x])||Array.isArray(F.value),X=M;for(let G=0,rt=z.length;G<rt;G++){let W=z[G],it=_(W,D),at=M%A,Ct=at%it.boundary,Wt=at+Ct;M+=Ct,Wt!==0&&A-Wt<it.storage&&(M+=A-Wt),G===0&&(X=M),M+=it.storage}let K=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new K((M-X)/Float32Array.BYTES_PER_ELEMENT),F.__offset=X}}let S=M%A;return S>0&&(M+=A-S),y.__size=M,y.__cache={},this}function _(y,v){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(y){let v=y.target;v.removeEventListener("dispose",d),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}var A_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vn=null;function R_(){return vn===null&&(vn=new na(A_,16,16,os,Ke),vn.name="DFG_LUT",vn.minFilter=wi,vn.magFilter=wi,vn.wrapS=pn,vn.wrapT=pn,vn.generateMipmaps=!1,vn.needsUpdate=!0),vn}var $l=class{constructor(t={}){let{canvas:e=yf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:m=mi}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=m,d=new Set([ml,pl,dl]),p=new Set([mi,ki,gr,As,hl,ul]),y=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},A=null,S=null,x=[],w=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,P=!1,F=null,z=null,D=null,X=null;this._outputColorSpace=Oe;let K=0,G=0,rt=null,W=-1,it=null,at=new Ce,Ct=new Ce,Wt=null,J=new At(0),xt=0,Et=e.width,Ut=e.height,ht=1,Zt=null,Le=null,zt=new Ce(0,0,Et,Ut),ue=new Ce(0,0,Et,Ut),fe=!1,ee=new es,Ge=new Ho,De=!1,$e=!1,ge=new he,Ii=new k,Fe=new Ce,ci={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_i=!1;function yi(){return rt===null?ht:1}let O=n;function vi(E,U){return e.getContext(E,U)}let ve,Me,pt,Re,Ht,qt,C,b,B,ot,$,ft,yt,Q,tt,mt,N,et,Z,gt,ut,dt,Ft;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",te,!1),e.addEventListener("webglcontextcreationerror",St,!1),O===null){let U="webgl2";if(O=vi(U,E),O===null)throw vi(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(E){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Yt("WebGLRenderer: "+E.message),E}function ie(){ve=new Bg(O),ve.init(),ut=new M_(O,ve),Me=new Rg(O,ve,t,ut),pt=new y_(O,ve),Me.reversedDepthBuffer&&f&&pt.buffers.depth.setReversed(!0),z=O.createFramebuffer(),D=O.createFramebuffer(),X=O.createFramebuffer(),Re=new Vg(O),Ht=new r_,qt=new v_(O,ve,pt,Ht,Me,ut,Re),C=new kg(L),b=new Wp(O),dt=new Eg(O,b),B=new zg(O,b,Re,dt),ot=new Wg(O,B,b,dt,Re),et=new Gg(O,Me,qt),tt=new Cg(Ht),$=new s_(L,C,ve,Me,dt,tt),ft=new T_(L,Ht),yt=new o_,Q=new d_(ve),N=new Tg(L,C,pt,ot,g,l),mt=new __(L,ot,Me),Ft=new E_(O,Re,Me,pt),Z=new Ag(O,ve,Re),gt=new Hg(O,ve,Re),Re.programs=$.programs,L.capabilities=Me,L.extensions=ve,L.properties=Ht,L.renderLists=yt,L.shadowMap=mt,L.state=pt,L.info=Re}_!==mi&&(I=new qg(_,e.width,e.height,o,s,r));let lt=new Th(L,O);this.xr=lt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=ve.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ve.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(E){E!==void 0&&(ht=E,this.setSize(Et,Ut,!1))},this.getSize=function(E){return E.set(Et,Ut)},this.setSize=function(E,U,q=!0){if(lt.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=E,Ut=U,e.width=Math.floor(E*ht),e.height=Math.floor(U*ht),q===!0&&(e.style.width=E+"px",e.style.height=U+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(Et*ht,Ut*ht).floor()},this.setDrawingBufferSize=function(E,U,q){Et=E,Ut=U,ht=q,e.width=Math.floor(E*q),e.height=Math.floor(U*q),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(_===mi){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(at)},this.getViewport=function(E){return E.copy(zt)},this.setViewport=function(E,U,q,H){E.isVector4?zt.set(E.x,E.y,E.z,E.w):zt.set(E,U,q,H),pt.viewport(at.copy(zt).multiplyScalar(yi()).round())},this.getScissor=function(E){return E.copy(ue)},this.setScissor=function(E,U,q,H){E.isVector4?ue.set(E.x,E.y,E.z,E.w):ue.set(E,U,q,H),pt.scissor(Ct.copy(ue).multiplyScalar(yi()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(E){pt.setScissorTest(fe=E)},this.setOpaqueSort=function(E){Zt=E},this.setTransparentSort=function(E){Le=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,q=!0){let H=0;if(E){let V=!1;if(rt!==null){let vt=rt.texture.format;V=d.has(vt)}if(V){let vt=rt.texture.type,It=p.has(vt),_t=N.getClearColor(),wt=N.getClearAlpha(),Nt=_t.r,jt=_t.g,oe=_t.b;It?(y[0]=Nt,y[1]=jt,y[2]=oe,y[3]=wt,O.clearBufferuiv(O.COLOR,0,y)):(v[0]=Nt,v[1]=jt,v[2]=oe,v[3]=wt,O.clearBufferiv(O.COLOR,0,v))}else H|=O.COLOR_BUFFER_BIT}U&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",St,!1),N.dispose(),yt.dispose(),Q.dispose(),qt.dispose(),Ht.dispose(),C.dispose(),ot.dispose(),B.dispose(),dt.dispose(),Ft.dispose(),$.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",$h),lt.removeEventListener("sessionend",Qh),fs.stop()};function Vt(E){E.preventDefault(),Zr("WebGLRenderer: Context Lost."),P=!0}function te(){Zr("WebGLRenderer: Context Restored."),P=!1;let E=Re.autoReset,U=mt.enabled,q=mt.autoUpdate,H=mt.needsUpdate,V=mt.type;ie(),Re.autoReset=E,mt.enabled=U,mt.autoUpdate=q,mt.needsUpdate=H,mt.type=V}function St(E){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function xe(E){let U=E.target;U.removeEventListener("dispose",xe),Qe(U)}function Qe(E){Kn(E),Ht.remove(E)}function Kn(E){let U=Ht.get(E).programs;U!==void 0&&(U.forEach(function(q){$.releaseProgram(q)}),E.isShaderMaterial&&$.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,q,H,V,vt){U===null&&(U=ci);let It=V.isMesh&&V.matrixWorld.determinantAffine()<0,_t=Vd(E,U,q,H,V);pt.setMaterial(H,It);let wt=q.index,Nt=1;if(H.wireframe===!0){if(wt=B.getWireframeAttribute(q),wt===void 0)return;Nt=2}let jt=q.drawRange,oe=q.attributes.position,Lt=jt.start*Nt,le=(jt.start+jt.count)*Nt;vt!==null&&(Lt=Math.max(Lt,vt.start*Nt),le=Math.min(le,(vt.start+vt.count)*Nt)),wt!==null?(Lt=Math.max(Lt,0),le=Math.min(le,wt.count)):oe!=null&&(Lt=Math.max(Lt,0),le=Math.min(le,oe.count));let We=le-Lt;if(We<0||We===1/0)return;dt.setup(V,H,_t,q,wt);let Te,Se=Z;if(wt!==null&&(Te=b.get(wt),Se=gt,Se.setIndex(Te)),V.isMesh)H.wireframe===!0?(pt.setLineWidth(H.wireframeLinewidth*yi()),Se.setMode(O.LINES)):Se.setMode(O.TRIANGLES);else if(V.isLine){let hi=H.linewidth;hi===void 0&&(hi=1),pt.setLineWidth(hi*yi()),V.isLineSegments?Se.setMode(O.LINES):V.isLineLoop?Se.setMode(O.LINE_LOOP):Se.setMode(O.LINE_STRIP)}else V.isPoints?Se.setMode(O.POINTS):V.isSprite&&Se.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))Se.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let hi=V._multiDrawStarts,Dt=V._multiDrawCounts,Mi=V._multiDrawCount,me=wt?b.get(wt).bytesPerElement:1,ds=Ht.get(H).currentProgram.getUniforms();for(let ui=0;ui<Mi;ui++)ds.setValue(O,"_gl_DrawID",ui),Se.render(hi[ui]/me,Dt[ui])}else if(V.isInstancedMesh)Se.renderInstances(Lt,We,V.count);else if(q.isInstancedBufferGeometry){let hi=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Dt=Math.min(q.instanceCount,hi);Se.renderInstances(Lt,We,Dt)}else Se.render(Lt,We)};function Jh(E,U,q,H){F!==null&&E.isNodeMaterial&&F.setObject(H,E),De===!0&&tt.setState(E,q,!1),E.transparent===!0&&E.side===Ye&&E.forceSinglePass===!1?(E.side=oi,E.needsUpdate=!0,Dr(E,U,H),E.side=as,E.needsUpdate=!0,Dr(E,U,H),E.side=Ye):Dr(E,U,H)}this.compile=function(E,U,q=null){q===null&&(q=E),F!==null&&F.renderStart(E,U,q),S=Q.get(q),S.init(U),w.push(S),q.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),E!==q&&E.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),$e=this.localClippingEnabled,De=tt.init(this.clippingPlanes,$e),De===!0&&tt.setGlobalState(this.clippingPlanes,U),F!==null&&mt.render(S.state.shadowsArray,q,U);let H=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let vt=V.material;if(vt)if(Array.isArray(vt))for(let It=0;It<vt.length;It++){let _t=vt[It];Jh(_t,q,U,V),H.add(_t)}else Jh(vt,q,U,V),H.add(vt)}),S=w.pop(),F!==null&&F.renderEnd(),H},this.compileAsync=function(E,U,q=null){let H=this.compile(E,U,q);return new Promise(V=>{function vt(){if(H.forEach(function(It){let wt=Ht.get(It).currentProgram;(wt===void 0||wt.isReady())&&H.delete(It)}),H.size===0){V(E);return}setTimeout(vt,10)}ve.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let dc=null;function zd(E){dc&&dc(E)}function $h(){fs.stop()}function Qh(){fs.start()}let fs=new Kf;fs.setAnimationLoop(zd),typeof self<"u"&&fs.setContext(self),this.setAnimationLoop=function(E){dc=E,lt.setAnimationLoop(E),E===null?fs.stop():fs.start()},lt.addEventListener("sessionstart",$h),lt.addEventListener("sessionend",Qh),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;F!==null&&F.renderStart(E,U);let q=lt.enabled===!0&&lt.isPresenting===!0,H=I!==null&&(rt===null||q)&&I.begin(L,rt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(U),U=lt.getCamera()),E.isScene===!0&&E.onBeforeRender(L,E,U,rt),S=Q.get(E,w.length),S.init(U),S.state.textureUnits=qt.getTextureUnits(),w.push(S),ge.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Ge.setFromArrayCamera(U):ee.setFromProjectionMatrix(ge,qi,U.reversedDepth),$e=this.localClippingEnabled,De=tt.init(this.clippingPlanes,$e),A=yt.get(E,x.length),A.init(),x.push(A),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let It=L.xr.getDepthSensingMesh();It!==null&&pc(It,U,-1/0,L.sortObjects)}pc(E,U,0,L.sortObjects),A.finish(),F!==null&&F.updateLights(S.state.lightsArray),L.sortObjects===!0&&A.sort(Zt,Le),_i=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,_i&&N.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),De===!0&&tt.beginShadows();let V=S.state.shadowsArray;if(mt.render(V,E,U),De===!0&&tt.endShadows(),(H&&I.hasRenderPass())===!1){let It=A.opaque,_t=A.transmissive;if(S.setupLights(),U.isArrayCamera){let wt=U.cameras;if(_t.length>0)for(let Nt=0,jt=wt.length;Nt<jt;Nt++){let oe=wt[Nt];tu(It,_t,E,oe)}_i&&N.render(E);for(let Nt=0,jt=wt.length;Nt<jt;Nt++){let oe=wt[Nt];jh(A,E,oe,oe.viewport)}}else _t.length>0&&tu(It,_t,E,U),_i&&N.render(E),jh(A,E,U)}rt!==null&&G===0&&(qt.updateMultisampleRenderTarget(rt),qt.updateRenderTargetMipmap(rt)),H&&I.end(L),E.isScene===!0&&E.onAfterRender(L,E,U),dt.resetDefaultState(),W=-1,it=null,w.pop(),w.length>0?(S=w[w.length-1],qt.setTextureUnits(S.state.textureUnits),De===!0&&tt.setGlobalState(L.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,F!==null&&F.renderEnd()};function pc(E,U,q,H){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let It=U.isArrayCamera?Ge:ee;if(!E.frustumCulled||E.intersectsFrustum(It)){H&&Fe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ge);let _t=ot.update(E),wt=E.material;wt.visible&&A.push(E,_t,wt,q,Fe.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){let It=U.isArrayCamera?Ge:ee;if(!E.frustumCulled||E.intersectsFrustum(It)){let _t=ot.update(E),wt=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Fe.copy(E.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Fe.copy(_t.boundingSphere.center)),Fe.applyMatrix4(E.matrixWorld).applyMatrix4(ge)),Array.isArray(wt)){let Nt=_t.groups;for(let jt=0,oe=Nt.length;jt<oe;jt++){let Lt=Nt[jt],le=wt[Lt.materialIndex];le&&le.visible&&A.push(E,_t,le,q,Fe.z,Lt,U)}}else wt.visible&&A.push(E,_t,wt,q,Fe.z,null,U)}}}let vt=E.children;for(let It=0,_t=vt.length;It<_t;It++)pc(vt[It],U,q,H)}function jh(E,U,q,H){let{opaque:V,transmissive:vt,transparent:It}=E;S.setupLightsView(q),De===!0&&tt.setGlobalState(L.clippingPlanes,q),H&&pt.viewport(at.copy(H)),V.length>0&&Ya(V,U,q),vt.length>0&&Ya(vt,U,q),It.length>0&&Ya(It,U,q),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function tu(E,U,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){let Lt=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new ke(1,1,{generateMipmaps:!0,type:Lt?Ke:mi,minFilter:Hn,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}let vt=S.state.transmissionRenderTarget[H.id],It=H.viewport||at;vt.setSize(It.z*L.transmissionResolutionScale,It.w*L.transmissionResolutionScale);let _t=L.getRenderTarget(),wt=L.getActiveCubeFace(),Nt=L.getActiveMipmapLevel();L.setRenderTarget(vt),L.getClearColor(J),xt=L.getClearAlpha(),xt<1&&L.setClearColor(16777215,.5),L.clear(),_i&&N.render(q);let jt=L.toneMapping;L.toneMapping=yn;let oe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),De===!0&&tt.setGlobalState(L.clippingPlanes,H),Ya(E,q,H),qt.updateMultisampleRenderTarget(vt),qt.updateRenderTargetMipmap(vt),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let le=0,We=U.length;le<We;le++){let Te=U[le],{object:Se,geometry:hi,material:Dt,group:Mi}=Te;if(Dt.side===Ye&&Se.layers.test(H.layers)){let me=Dt.side;Dt.side=oi,Dt.needsUpdate=!0,eu(Se,q,H,hi,Dt,Mi),Dt.side=me,Dt.needsUpdate=!0,Lt=!0}}Lt===!0&&(qt.updateMultisampleRenderTarget(vt),qt.updateRenderTargetMipmap(vt))}L.setRenderTarget(_t,wt,Nt),L.setClearColor(J,xt),oe!==void 0&&(H.viewport=oe),L.toneMapping=jt}function Ya(E,U,q){let H=U.isScene===!0?U.overrideMaterial:null;for(let V=0,vt=E.length;V<vt;V++){let It=E[V],{object:_t,geometry:wt,group:Nt}=It,jt=It.material;jt.allowOverride===!0&&H!==null&&(jt=H),_t.layers.test(q.layers)&&eu(_t,U,q,wt,jt,Nt)}}function eu(E,U,q,H,V,vt){F!==null&&V.isNodeMaterial&&F.setObject(E,V),E.onBeforeRender(L,U,q,H,V,vt),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(L,U,q,H,E,vt),V.transparent===!0&&V.side===Ye&&V.forceSinglePass===!1?(V.side=oi,V.needsUpdate=!0,L.renderBufferDirect(q,U,H,V,E,vt),V.side=as,V.needsUpdate=!0,L.renderBufferDirect(q,U,H,V,E,vt),V.side=Ye):L.renderBufferDirect(q,U,H,V,E,vt),E.onAfterRender(L,U,q,H,V,vt)}function iu(E){let U=0;for(let q of E)q.texture!==null&&U++;return U}function Dr(E,U,q){U.isScene!==!0&&(U=ci);let H=Ht.get(E),V=S.state.lights,vt=S.state.shadowsArray,It=V.state.version,_t=$.getParameters(E,V.state,vt,U,q,S.state.lightProbeGridArray),wt=$.getProgramCacheKey(_t),Nt=H.programs;H.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;let jt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;H.envMap=C.get(E.envMap||H.environment,jt),H.envMapRotation=H.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Nt===void 0&&(E.addEventListener("dispose",xe),Nt=new Map,H.programs=Nt,H.programVariants=new Map);let oe=Nt.get(wt);if(oe!==void 0){if(H.currentProgram===oe&&H.lightsStateVersion===It)return su(E,_t),oe}else _t.uniforms=$.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,q,_t),E.onBeforeCompile(_t,L),oe=$.acquireProgram(_t,wt),Nt.set(wt,oe),H.uniforms=_t.uniforms;let Lt=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Lt.clippingPlanes=tt.uniform),su(E,_t),H.needsLights=Wd(E),H.lightsStateVersion=It,H.needsLights&&(Lt.ambientLightColor.value=V.state.ambient,Lt.lightProbe.value=V.state.probe,Lt.sunLights.value=V.state.sun,Lt.sunLightShadows.value=V.state.sunShadow,Lt.directionalLights.value=V.state.directional,Lt.directionalLightShadows.value=V.state.directionalShadow,Lt.spotLights.value=V.state.spot,Lt.spotLightShadows.value=V.state.spotShadow,Lt.rectAreaLights.value=V.state.rectArea,Lt.ltc_1.value=V.state.rectAreaLTC1,Lt.ltc_2.value=V.state.rectAreaLTC2,Lt.pointLights.value=V.state.point,Lt.pointLightShadows.value=V.state.pointShadow,Lt.hemisphereLights.value=V.state.hemi,Lt.sunShadowMatrix.value=V.state.sunShadowMatrix,Lt.sunShadowCascade.value=V.state.sunShadowCascade,Lt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Lt.spotLightMatrix.value=V.state.spotLightMatrix,Lt.spotLightMap.value=V.state.spotLightMap,Lt.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=iu(S.state.lightProbeGridArray),H.currentProgram=oe,H.uniformsList=null,oe}function Hd(E,U,q,H,V){let vt=Ht.get(E),It=vt.currentProgram.id+","+H+","+V,_t=vt.programVariants.get(It);return _t===void 0?(_t=Dr(E,U,q),vt.programVariants.set(It,_t)):(vt.currentProgram=_t,vt.uniformsList=null,vt.outputColorSpace=H,vt.toneMapping=V),_t}function nu(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=xr.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function su(E,U){let q=Ht.get(E);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function Vd(E,U,q,H,V){U.isScene!==!0&&(U=ci),qt.resetTextureUnits();let vt=U.fog,It=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,_t=rt===null?L.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:se.workingColorSpace,wt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Nt=C.get(H.envMap||It,wt),jt=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,oe=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Lt=!!q.morphAttributes.position,le=!!q.morphAttributes.normal,We=!!q.morphAttributes.color,Te=yn;H.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Te=L.toneMapping);let Se=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,hi=Se!==void 0?Se.length:0,Dt=Ht.get(H),Mi=S.state.lights;if(De===!0&&($e===!0||E!==it)){let Ne=E===it&&H.id===W;tt.setState(H,E,Ne)}let me=!1,ds=!1;H.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==Mi.state.version||V.isBatchedMesh&&Dt.batching===!1||!V.isBatchedMesh&&Dt.batching===!0||V.isBatchedMesh&&Dt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Dt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Dt.instancing===!1||!V.isInstancedMesh&&Dt.instancing===!0||V.isSkinnedMesh&&Dt.skinning===!1||!V.isSkinnedMesh&&Dt.skinning===!0||V.isInstancedMesh&&Dt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Dt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Dt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Dt.instancingMorph===!1&&V.morphTexture!==null||Dt.envMap!==Nt||H.fog===!0&&Dt.fog!==vt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==tt.numPlanes||Dt.numIntersection!==tt.numIntersection)||Dt.vertexAlphas!==jt||Dt.vertexTangents!==oe||Dt.morphTargets!==Lt||Dt.morphNormals!==le||Dt.morphColors!==We||Dt.morphTargetsCount!==hi||Dt.numLightProbeGrids!==iu(S.state.lightProbeGridArray)?me=!0:(Dt.outputColorSpace!==_t||Dt.toneMapping!==Te)&&(ds=!0):(me=!0,Dt.__version=H.version);let ui=Dt.currentProgram;(me===!0||ds===!0)&&(ui=ds===!0?Hd(H,U,V,_t,Te):Dr(H,U,V),F&&H.isNodeMaterial&&F.onUpdateProgram(H,ui,Dt));let Ka=!1,Zn=!1,ps=!1,de=ui.getUniforms(),ai=Dt.uniforms;if(pt.useProgram(ui.program)&&(Ka=!0,Zn=!0,ps=!0),H.id!==W&&(W=H.id,Zn=!0),Ka||it!==E){pt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),de.setValue(O,"projectionMatrix",E.projectionMatrix),de.setValue(O,"viewMatrix",E.matrixWorldInverse);let je=de.map.cameraPosition;je!==void 0&&je.setValue(O,Ii.setFromMatrixPosition(E.matrixWorld)),Me.logarithmicDepthBuffer&&de.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&de.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),it!==E&&(it=E,Zn=!0,ps=!0)}if(Dt.needsLights&&(Mi.state.sunShadowMap.length>0&&de.setValue(O,"sunShadowMap",Mi.state.sunShadowMap,qt),Mi.state.directionalShadowMap.length>0&&de.setValue(O,"directionalShadowMap",Mi.state.directionalShadowMap,qt),Mi.state.spotShadowMap.length>0&&de.setValue(O,"spotShadowMap",Mi.state.spotShadowMap,qt),Mi.state.pointShadowMap.length>0&&de.setValue(O,"pointShadowMap",Mi.state.pointShadowMap,qt)),V.isSkinnedMesh){de.setOptional(O,V,"bindMatrix"),de.setOptional(O,V,"bindMatrixInverse");let Ne=V.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),de.setValue(O,"boneTexture",Ne.boneTexture,qt))}V.isBatchedMesh&&(de.setOptional(O,V,"batchingTexture"),de.setValue(O,"batchingTexture",V._matricesTexture,qt),de.setOptional(O,V,"batchingIdTexture"),de.setValue(O,"batchingIdTexture",V._indirectTexture,qt),de.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&de.setValue(O,"batchingColorTexture",V._colorsTexture,qt));let tn=q.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&et.update(V,q,ui),(Zn||Dt.receiveShadow!==V.receiveShadow)&&(Dt.receiveShadow=V.receiveShadow,de.setValue(O,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(ai.envMapIntensity.value=U.environmentIntensity),ai.dfgLUT!==void 0&&(ai.dfgLUT.value=R_()),Zn){if(de.setValue(O,"toneMappingExposure",L.toneMappingExposure),Dt.needsLights&&Gd(ai,ps),vt&&H.fog===!0&&ft.refreshFogUniforms(ai,vt),ft.refreshMaterialUniforms(ai,H,ht,Ut,S.state.transmissionRenderTarget[E.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Ne=M,je=0;for(let Cn of S.state.lightProbeGridArray)Cn.texture!==null&&(Ne.textures[je]=Cn.texture,Ne.min[je]=Cn.boundingBox.min,Ne.max[je]=Cn.boundingBox.max,Ne.resolution[je]=Cn.resolution,je++);for(let Cn in Ne)Ne[Cn].length=je;ai.probesSH.value=Ne.textures,ai.probesMin.value=Ne.min,ai.probesMax.value=Ne.max,ai.probesResolution.value=Ne.resolution}xr.upload(O,nu(Dt),ai,qt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(xr.upload(O,nu(Dt),ai,qt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&de.setValue(O,"center",V.center),de.setValue(O,"modelViewMatrix",V.modelViewMatrix),de.setValue(O,"normalMatrix",V.normalMatrix),de.setValue(O,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let Ne=H.uniformsGroups;for(let je=0,Cn=Ne.length;je<Cn;je++){let au=Ne[je];Ft.update(au,ui),Ft.bind(au,ui)}}return ui}function Gd(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function Wd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(E,U,q){let H=Ht.get(E);H.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ht.get(E.texture).__webglTexture=U,Ht.get(E.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){let q=Ht.get(E);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,q=0){rt=E,K=U,G=q;let H=null,V=!1,vt=!1;if(E){let _t=Ht.get(E);if(_t.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(O.FRAMEBUFFER,_t.__webglFramebuffer),at.copy(E.viewport),Ct.copy(E.scissor),Wt=E.scissorTest,pt.viewport(at),pt.scissor(Ct),pt.setScissorTest(Wt),W=-1;return}else if(_t.__webglFramebuffer===void 0)qt.setupRenderTarget(E);else if(_t.__hasExternalTextures)qt.rebindTextures(E,Ht.get(E.texture).__webglTexture,Ht.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let jt=E.depthTexture;if(_t.__boundDepthTexture!==jt){if(jt!==null&&Ht.has(jt)&&(E.width!==jt.image.width||E.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(E)}}let wt=E.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(vt=!0);let Nt=Ht.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Nt[U])?H=Nt[U][q]:H=Nt[U],V=!0):E.samples>0&&qt.useMultisampledRTT(E)===!1?H=Ht.get(E).__webglMultisampledFramebuffer:Array.isArray(Nt)?H=Nt[q]:H=Nt,at.copy(E.viewport),Ct.copy(E.scissor),Wt=E.scissorTest}else at.copy(zt).multiplyScalar(ht).floor(),Ct.copy(ue).multiplyScalar(ht).floor(),Wt=fe;if(q!==0&&(H=z),pt.bindFramebuffer(O.FRAMEBUFFER,H)&&pt.drawBuffers(E,H),pt.viewport(at),pt.scissor(Ct),pt.setScissorTest(Wt),V){let _t=Ht.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,_t.__webglTexture,q)}else if(vt){let _t=U;for(let wt=0;wt<E.textures.length;wt++){let Nt=Ht.get(E.textures[wt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+wt,Nt.__webglTexture,q,_t)}}else if(E!==null&&q!==0){let _t=Ht.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_t.__webglTexture,q)}W=-1};function ru(E){let U=Ht.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=Me.textureFormatReadable(E.format),U.__typeReadable=Me.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,q,H,V,vt,It,_t=0){if(!(E&&E.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Ht.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&It!==void 0&&(wt=wt[It],Array.isArray(wt)&&(wt=wt[0])),wt){pt.bindFramebuffer(O.FRAMEBUFFER,wt);try{let Nt=E.textures[_t],jt=Nt.format,oe=Nt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+_t);let Lt=ru(Nt);if(Lt.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Lt.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-H&&q>=0&&q<=E.height-V&&O.readPixels(U,q,H,V,ut.convert(jt),ut.convert(oe),vt)}finally{let Nt=rt!==null?Ht.get(rt).__webglFramebuffer:null;pt.bindFramebuffer(O.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(E,U,q,H,V,vt,It,_t=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Ht.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&It!==void 0&&(wt=wt[It],Array.isArray(wt)&&(wt=wt[0])),wt)if(U>=0&&U<=E.width-H&&q>=0&&q<=E.height-V){pt.bindFramebuffer(O.FRAMEBUFFER,wt);let Nt=E.textures[_t],jt=Nt.format,oe=Nt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+_t);let Lt=ru(Nt);if(Lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,le),O.bufferData(O.PIXEL_PACK_BUFFER,vt.byteLength,O.STREAM_READ),O.readPixels(U,q,H,V,ut.convert(jt),ut.convert(oe),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let We=rt!==null?Ht.get(rt).__webglFramebuffer:null;pt.bindFramebuffer(O.FRAMEBUFFER,We);let Te=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Mf(O,Te,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,le),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,vt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(le),O.deleteSync(Te),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,q=0){let H=Math.pow(2,-q),V=Math.floor(E.image.width*H),vt=Math.floor(E.image.height*H),It=U!==null?U.x:0,_t=U!==null?U.y:0;qt.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,It,_t,V,vt),pt.unbindTexture()},this.copyTextureToTexture=function(E,U,q=null,H=null,V=0,vt=0){let It,_t,wt,Nt,jt,oe,Lt,le,We,Te=E.isCompressedTexture?E.mipmaps[vt]:E.image;if(q!==null)It=q.max.x-q.min.x,_t=q.max.y-q.min.y,wt=q.isBox3?q.max.z-q.min.z:1,Nt=q.min.x,jt=q.min.y,oe=q.isBox3?q.min.z:0;else{let de=Math.pow(2,-V);It=Math.floor(Te.width*de),_t=Math.floor(Te.height*de),E.isDataArrayTexture?wt=Te.depth:E.isData3DTexture?wt=Math.floor(Te.depth*de):wt=1,Nt=0,jt=0,oe=0}H!==null?(Lt=H.x,le=H.y,We=H.z):(Lt=0,le=0,We=0);let Se=ut.convert(U.format),hi=ut.convert(U.type),Dt;U.isData3DTexture?(qt.setTexture3D(U,0),Dt=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(qt.setTexture2DArray(U,0),Dt=O.TEXTURE_2D_ARRAY):(qt.setTexture2D(U,0),Dt=O.TEXTURE_2D),pt.activeTexture(O.TEXTURE0),pt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),pt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),pt.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let Mi=pt.getParameter(O.UNPACK_ROW_LENGTH),me=pt.getParameter(O.UNPACK_IMAGE_HEIGHT),ds=pt.getParameter(O.UNPACK_SKIP_PIXELS),ui=pt.getParameter(O.UNPACK_SKIP_ROWS),Ka=pt.getParameter(O.UNPACK_SKIP_IMAGES);pt.pixelStorei(O.UNPACK_ROW_LENGTH,Te.width),pt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Te.height),pt.pixelStorei(O.UNPACK_SKIP_PIXELS,Nt),pt.pixelStorei(O.UNPACK_SKIP_ROWS,jt),pt.pixelStorei(O.UNPACK_SKIP_IMAGES,oe);let Zn=E.isDataArrayTexture||E.isData3DTexture,ps=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){let de=Ht.get(E),ai=Ht.get(U),tn=Ht.get(de.__renderTarget),Ne=Ht.get(ai.__renderTarget);pt.bindFramebuffer(O.READ_FRAMEBUFFER,tn.__webglFramebuffer),pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let je=0;je<wt;je++)Zn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ht.get(E).__webglTexture,V,oe+je),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ht.get(U).__webglTexture,vt,We+je)),O.blitFramebuffer(Nt,jt,Nt+It,jt+_t,Lt,le,Lt+It,le+_t,O.DEPTH_BUFFER_BIT,O.NEAREST);pt.bindFramebuffer(O.READ_FRAMEBUFFER,null),pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||Ht.has(E)){let de=Ht.get(E),ai=Ht.get(U);pt.bindFramebuffer(O.READ_FRAMEBUFFER,D),pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,X);for(let tn=0;tn<wt;tn++)Zn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,de.__webglTexture,V,oe+tn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,de.__webglTexture,V),ps?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ai.__webglTexture,vt,We+tn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ai.__webglTexture,vt),V!==0?O.blitFramebuffer(Nt,jt,Nt+It,jt+_t,Lt,le,Lt+It,le+_t,O.COLOR_BUFFER_BIT,O.NEAREST):ps?O.copyTexSubImage3D(Dt,vt,Lt,le,We+tn,Nt,jt,It,_t):O.copyTexSubImage2D(Dt,vt,Lt,le,Nt,jt,It,_t);pt.bindFramebuffer(O.READ_FRAMEBUFFER,null),pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ps?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Dt,vt,Lt,le,We,It,_t,wt,Se,hi,Te.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Dt,vt,Lt,le,We,It,_t,wt,Se,Te.data):O.texSubImage3D(Dt,vt,Lt,le,We,It,_t,wt,Se,hi,Te):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,vt,Lt,le,It,_t,Se,hi,Te.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,vt,Lt,le,Te.width,Te.height,Se,Te.data):O.texSubImage2D(O.TEXTURE_2D,vt,Lt,le,It,_t,Se,hi,Te);pt.pixelStorei(O.UNPACK_ROW_LENGTH,Mi),pt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,me),pt.pixelStorei(O.UNPACK_SKIP_PIXELS,ds),pt.pixelStorei(O.UNPACK_SKIP_ROWS,ui),pt.pixelStorei(O.UNPACK_SKIP_IMAGES,Ka),vt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Dt),pt.unbindTexture()},this.initRenderTarget=function(E){Ht.get(E).__webglFramebuffer===void 0&&qt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?qt.setTextureCube(E,0):E.isData3DTexture?qt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?qt.setTexture2DArray(E,0):qt.setTexture2D(E,0),pt.unbindTexture()},this.resetState=function(){K=0,G=0,rt=null,pt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};defT(28,{n:"Wasser",hard:9999,map:"#3a78c0"});defT(29,{n:"Sand",solid:!0,hard:1.5,drop:"sand",map:"#d8c88a"});defT(30,{n:"Kiefer",climb:!0,hard:3.2,drop:"holz",map:"#5a3c26",wood:!0});defT(31,{n:"Blume",hard:.1,drop:"blume",map:null,deco:!0});defT(32,{n:"Kies",solid:!0,hard:2.2,drop:"stein",map:"#7d7a78"});defT(33,{n:"Lehm",solid:!0,hard:2,drop:"lehm",map:"#a88a76"});defT(34,{n:"Farn",hard:.1,drop:null,map:null,deco:!0});defT(35,{n:"Pilz",hard:.2,drop:"pilz",map:null,deco:!0});defT(36,{n:"Eis",solid:!0,hard:2.5,drop:"schnee",map:"#a8d8f0"});IT.sand={id:"sand",n:"Sand",tile:29};IT.lehm={id:"lehm",n:"Lehm",tile:33,d:"Kleiber verkleben damit ihre H\xF6hlen."};IT.blume={id:"blume",n:"Blume",tile:31,d:"H\xFCbsch. L\xE4sst sich pflanzen."};IT.pilz={id:"pilz",n:"Waldpilz",heal:6,d:"Essbar. Heilt 6 Leben."};IT.kies={id:"kies",n:"Kies",tile:32};var Is=37,ii=new Uint8Array(Is),Pe=new Uint8Array(Is),ni=new Uint8Array(Is),yr=new Uint8Array(Is),tc=new Uint8Array(Is),ec=new Uint8Array(Is),Ls=[];function re(i,t,e,n){ii[i]=t,Ls[i]=Array.isArray(e)?e:[e,e,e];let s=T[i];Pe[i]=t===1||t===6||n&&n.solid?1:0,ni[i]=t===1?1:0,yr[i]=n&&n.dim||0,tc[i]=n&&n.emit||0,ec[i]=n&&n.glow?1:0,s.solid3=!!Pe[i]}re(AIR,0,"none");re(DIRT,1,"dirt");re(GRASS,1,["grass_top","grass_side","dirt"]);re(STONE,1,"stone");re(TRUNK,1,["oak_top","oak_side","oak_top"]);re(LEAVES,2,"leaves",{dim:1});re(PLANK,1,"plank");re(ROTWOOD,1,["rot_top","rot_side","rot_top"]);re(AMBER,1,"amber",{emit:7,glow:1});re(IRON,1,"iron");re(CRYSTAL,1,"crystal",{emit:10,glow:1});re(TORCH,4,"torch",{emit:15,glow:1});re(SNOW,1,["snow","snow_side","dirt"]);re(MUD,1,"mud");re(DEEPROCK,1,"deeprock");re(PLATFORM,6,"platform");re(HEARTROOT,3,"heartroot",{emit:8,glow:1});re(BUSH,3,"bush");re(TALLGRASS,3,"tallgrass");re(LOOTNEST,3,"lootnest");re(GLOWSHROOM,3,"glowshroom",{emit:11,glow:1});re(BEDROCK,1,"bedrock");re(BIRCH,1,["birch_top","birch_side","birch_top"]);re(PINELEAF,2,"pineleaf",{dim:1});re(BIRCHLEAF,2,"birchleaf",{dim:1});re(AUTUMNLEAF,2,"autumnleaf",{dim:1});re(SLEEPNEST,1,["nest_top","nest_side","plank"]);re(SWAMPGRASS,1,["swamp_top","swamp_side","mud"]);re(28,5,"water",{dim:2});re(29,1,"sand");re(30,1,["pine_top","pine_side","pine_top"]);re(31,3,"flower");re(32,1,"gravel");re(33,1,"clay");re(34,3,"fern");re(35,3,"mushroom");re(36,1,"ice");Pe[SLEEPNEST]=1;var Ai=new Uint8Array(Is);for(let i of[TRUNK,ROTWOOD,BIRCH,30])Ai[i]=1;var ct=384,kt=384,Xt=96,zi=30,Ie=16,Zi=ct/Ie,ic=kt/Ie,Ki=Xt/Ie,Ds=[{n:"Eichenwald",grass:GRASS,trees:.034,tree:"oak"},{n:"Birkenhain",grass:GRASS,trees:.03,tree:"birch"},{n:"Kiefernh\xF6hen",grass:SNOW,trees:.028,tree:"pine"},{n:"Moorsenke",grass:SWAMPGRASS,trees:.012,tree:"dead"},{n:"Herbstwald",grass:GRASS,trees:.03,tree:"autumn"},{n:"Lichtung",grass:GRASS,trees:.004,tree:"oak"}];function cs(i,t,e,n){let s=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,1440662683)+Math.imul(n,982451653)|0;return s=Math.imul(s^s>>>13,1274126177),s^=s>>>16,(s>>>0)/4294967296}function Ah(i,t,e,n){let s=Math.floor(i),r=Math.floor(t),a=Math.floor(e),o=i-s,l=t-r,c=e-a,h=o*o*(3-2*o),u=l*l*(3-2*l),f=c*c*(3-2*c),m=(g,_,d)=>g+(_-g)*d;return m(m(m(cs(s,r,a,n),cs(s+1,r,a,n),h),m(cs(s,r+1,a,n),cs(s+1,r+1,a,n),h),u),m(m(cs(s,r,a+1,n),cs(s+1,r,a+1,n),h),m(cs(s,r+1,a+1,n),cs(s+1,r+1,a+1,n),h),u),f)}function I_(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=i-n,a=t-s,o=r*r*(3-2*r),l=a*a*(3-2*a),c=hash2(n,s,e),h=hash2(n+1,s,e),u=hash2(n,s+1,e),f=hash2(n+1,s+1,e);return c+(h-c)*o+(u-c)*l+(c-h-u+f)*o*l}function bn(i,t,e,n){let s=0,r=1,a=1,o=0;for(let l=0;l<n;l++)s+=I_(i*a,t*a,e+l*31)*r,o+=r,r*=.5,a*=2;return s/o}var Y={b:null,l:null,height:null,biome:null,surf:null,dmg:new Map,seed:0,spawn:[0,0,0],dirty:new Set,rooms:[],onChange:null,idx(i,t,e){return(e*ct+i)*Xt+t},inside(i,t,e){return i>=0&&i<ct&&e>=0&&e<kt&&t>=0&&t<Xt},get(i,t,e){return t<0?BEDROCK:i<0||i>=ct||e<0||e>=kt?t<zi-4?STONE:AIR:t>=Xt?AIR:this.b[(e*ct+i)*Xt+t]},light(i,t,e){return t>=Xt?240:i<0||i>=ct||e<0||e>=kt||t<0?0:this.l[(e*ct+i)*Xt+t]},solidAt(i,t,e){return Pe[this.get(i,t,e)]===1},surfaceY(i,t){return i=Math.max(0,Math.min(ct-1,i|0)),t=Math.max(0,Math.min(kt-1,t|0)),this.surf[t*ct+i]},topSolid(i,t){if(i=i|0,t=t|0,i<0||t<0||i>=ct||t>=kt)return zi;for(let e=Xt-1;e>0;e--)if(Pe[this.get(i,e,t)])return e;return 0},biomeAt(i,t){return i=Math.max(0,Math.min(ct-1,i|0)),t=Math.max(0,Math.min(kt-1,t|0)),this.biome[t*ct+i]},markDirty(i,t,e){let n=i>>4,s=t>>4,r=e>>4;for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++)for(let l=-1;l<=1;l++){let c=i+l>>4,h=t+o>>4,u=e+a>>4;c<0||h<0||u<0||c>=Zi||h>=Ki||u>=ic||this.dirty.add((u*Zi+c)*Ki+h)}},set(i,t,e,n){if(!this.inside(i,t,e))return;let s=this.idx(i,t,e);this.b[s]!==n&&(this.b[s]=n,this.dmg.delete(s),this.relight(i,t,e),this.onChange&&this.onChange(i,t,e,n))},*generate(i){this.seed=i;let t=ct*Xt*kt;this.b=new Uint8Array(t),this.l=new Uint8Array(t),this.biome=new Uint8Array(ct*kt),this.surf=new Uint8Array(ct*kt),this.dmg=new Map,this.dirty=new Set,this.rooms=[];let e=mulberry32(i),n=i%1e4;yield["H\xFCgel werden geformt",.02];let s=new Float32Array(ct*kt);for(let d=0;d<kt;d++){for(let p=0;p<ct;p++){let y=bn(p/140,d/140,n+7,2),v=bn(p/90+50,d/90,n+9,2),M=0;y>.62?M=2:y<.36?M=3:v>.6?M=1:v<.38?M=4:M=bn(p/60,d/60,n+13,2)>.66?5:0;let A=Math.min(p,ct-1-p,d,kt-1-d),S=A<24?(24-A)/24:0,x=38+(bn(p/70,d/70,n,4)-.5)*26+(bn(p/22,d/22,n+3,3)-.5)*7;M===2&&(x+=8+Math.max(0,bn(p/40,d/40,n+5,3)-.45)*50),M===3&&(x=31+(x-38)*.25),x-=S*S*22,s[d*ct+p]=x,this.biome[d*ct+p]=M}d%48===0&&(yield["H\xFCgel werden geformt",.02+d/kt*.12])}for(let d=0;d<kt;d++){for(let p=0;p<ct;p++){let y=d*ct+p,v=Math.max(4,Math.min(Xt-12,Math.round(s[y]))),M=this.biome[y];this.surf[y]=v;let A=(d*ct+p)*Xt,S=3+(hash2(p,d,n)*3|0),x=v<=zi+1&&M!==3;for(let w=0;w<=v;w++){let I;w===0||w<3&&hash2(p,d,w)<.5?I=BEDROCK:w<16?I=DEEPROCK:w<v-S?I=STONE:w<v?I=x?29:M===3?MUD:DIRT:I=x?29:v>66&&M===2?SNOW:Ds[M].grass,M===2&&w===v&&v<50&&(I=GRASS),this.b[A+w]=I}if(v<zi)for(let w=v+1;w<=zi;w++)this.b[A+w]=M===2&&w===zi?36:28;v<zi&&M!==3&&(this.b[A+v]=hash2(p,d,5)<.5?29:hash2(p,d,6)<.5?32:33)}d%48===0&&(yield["Erde wird geschichtet",.14+d/kt*.12])}yield["H\xF6hlen werden gegraben",.27];let r=4,a=ct/r+1,o=Xt/r+1,l=kt/r+1,c=new Float32Array(a*o*l),h=new Float32Array(a*o*l);for(let d=0;d<l;d++)for(let p=0;p<o;p++)for(let y=0;y<a;y++){let v=y*r,M=p*r,A=d*r;c[(d*o+p)*a+y]=Ah(v/28,M/18,A/28,n+21)*.65+Ah(v/11,M/9,A/11,n+22)*.35,h[(d*o+p)*a+y]=Ah(v/40,M/26,A/40,n+23)}let u=(d,p,y,v)=>{let M=p/r,A=y/r,S=v/r,x=M|0,w=A|0,I=S|0,L=M-x,P=A-w,F=S-I,z=(X,K,G)=>d[((I+G)*o+w+K)*a+x+X],D=(X,K,G)=>X+(K-X)*G;return D(D(D(z(0,0,0),z(1,0,0),L),D(z(0,1,0),z(1,1,0),L),P),D(D(z(0,0,1),z(1,0,1),L),D(z(0,1,1),z(1,1,1),L),P),F)};for(let d=0;d<kt;d++){for(let p=0;p<ct;p++){let y=d*ct+p,v=this.surf[y],M=y*Xt;for(let A=3;A<v-3;A++){let S=u(c,p,A,d),x=Math.abs(S-.5),w=u(h,p,A,d),I=A<24?.055:.04;(x<I||w>.72&&A<40)&&(this.b[M+A]=(A<8,AIR))}}d%32===0&&(yield["H\xF6hlen werden gegraben",.27+d/kt*.2])}yield["Bernstein und Erze",.48];let f=(d,p,y,v,M,A)=>{for(let S=0;S<p;S++){let x=Math.floor(e()*ct),w=y+Math.floor(e()*(v-y)),I=Math.floor(e()*kt);for(let L=0;L<M;L++)this.inside(x,w,I)&&A.includes(this.b[this.idx(x,w,I)])&&(this.b[this.idx(x,w,I)]=d),x+=Math.floor(e()*3)-1,w+=Math.floor(e()*3)-1,I+=Math.floor(e()*3)-1}};f(AMBER,900,18,58,6,[STONE,DIRT]),f(IRON,1100,8,44,7,[STONE,DEEPROCK]),f(CRYSTAL,380,3,20,5,[DEEPROCK]),f(32,500,10,50,10,[STONE]),f(33,220,24,44,8,[DIRT,STONE]),yield["Pilze sprie\xDFen im Dunkeln",.55];for(let d=0;d<26e3;d++){let p=Math.floor(e()*ct),y=Math.floor(e()*kt),v=4+Math.floor(e()*50),M=this.idx(p,v,y);if(this.b[M]!==AIR||!Pe[this.b[M-1]]||v>this.surf[y*ct+p]-4)continue;let A=e();this.b[M]=A<.55?GLOWSHROOM:A<.62?HEARTROOT:A<.85?35:AIR}yield["B\xE4ume werden gepflanzt",.6];for(let d=3;d<kt-3;d++){for(let p=3;p<ct-3;p++){let y=d*ct+p,v=this.surf[y],M=this.biome[y],A=this.b[y*Xt+v];if(A!==GRASS&&A!==SNOW&&A!==SWAMPGRASS||this.b[y*Xt+v+1]!==AIR)continue;let S=hash2(p,d,n+77),x=Ds[M].trees*(.6+bn(p/30,d/30,n+99,2)*.9);if(S<x){this.tree(p,v+1,d,Ds[M].tree,e);continue}let w=hash2(p,d,n+78);A===GRASS||A===SWAMPGRASS?w<.09?this.b[y*Xt+v+1]=TALLGRASS:w<.12?this.b[y*Xt+v+1]=M===5?31:34:w<.135?this.b[y*Xt+v+1]=31:w<.142?this.b[y*Xt+v+1]=BUSH:w<.146?this.b[y*Xt+v+1]=35:M===5&&w<.32&&(this.b[y*Xt+v+1]=31):A===SNOW&&w<.04&&(this.b[y*Xt+v+1]=34)}d%48===0&&(yield["B\xE4ume werden gepflanzt",.6+d/kt*.15])}yield["Alte Spechth\xF6hlen",.76];for(let d=0;d<22;d++){let p=20+Math.floor(e()*(ct-40)),y=20+Math.floor(e()*(kt-40)),v=12+Math.floor(e()*20);if(v>this.surf[y*ct+p]-8)continue;let M=5+Math.floor(e()*4),A=5+Math.floor(e()*4),S=4;for(let x=0;x<A;x++)for(let w=0;w<M;w++)for(let I=0;I<S;I++){let L=w===0||x===0||w===M-1||x===A-1||I===0||I===S-1;this.b[this.idx(p+w,v+I,y+x)]=L?PLANK:AIR}this.b[this.idx(p+1,v+1,y+1)]=TORCH,this.b[this.idx(p+M-2,v+1,y+A-2)]=TORCH,this.b[this.idx(p+(M>>1),v+1,y+(A>>1))]=LOOTNEST,this.b[this.idx(p+(M>>1),v+1,y)]=AIR,this.b[this.idx(p+(M>>1),v+2,y)]=AIR,this.rooms.push([p,v,y,M,A])}let m=ct>>1,g=kt>>1,_=null;for(let d=0;d<60&&!_;d+=2)for(let p=0;p<16&&!_;p++){let y=Math.round(m+Math.cos(p/16*Math.PI*2)*d),v=Math.round(g+Math.sin(p/16*Math.PI*2)*d),M=this.surf[v*ct+y];M>zi+1&&this.b[this.idx(y,M,v)]===GRASS&&this.biome[v*ct+y]!==2&&(_=[y,M+1,v])}this.spawn=_||[m,this.surf[g*ct+m]+1,g],this.tree(this.spawn[0]+3,this.topSolid(this.spawn[0]+3,this.spawn[2]+2)+1,this.spawn[2]+2,"oak",e),yield["Licht f\xE4llt in den Wald",.8],this.computeAllLight(),yield["Fertig",1]},tree(i,t,e,n,s){let r=(o,l,c,h,u)=>{if(!this.inside(o,l,c))return;let f=this.idx(o,l,c);(u||this.b[f]===AIR||this.b[f]===TALLGRASS||ii[this.b[f]]===2)&&(this.b[f]=h)},a=(o,l,c,h,u,f)=>{for(let m=-u;m<=u;m++)for(let g=-h;g<=h;g++)for(let _=-h;_<=h;_++){let d=_*_/(h*h+.5)+m*m/(u*u+.5)+g*g/(h*h+.5);d<1&&s()>.06+d*.15&&r(o+_,l+m,c+g,f)}};if(n==="oak"||n==="autumn"){let o=s()<.18,l=o?9+Math.floor(s()*4):5+Math.floor(s()*3),c=n==="autumn"?s()<.3?LEAVES:AUTUMNLEAF:LEAVES;for(let h=0;h<l;h++){let u=s()<.12?ROTWOOD:TRUNK;r(i,t+h,e,u,!0),o&&(r(i+1,t+h,e,u,!0),r(i,t+h,e+1,u,!0),r(i+1,t+h,e+1,s()<.12?ROTWOOD:TRUNK,!0))}if(o){for(let h=0;h<4;h++){let u=[1,-1,0,0][h],f=[0,0,1,-1][h],m=t+l-3-Math.floor(s()*3);for(let g=1;g<4;g++)r(i+u*(g+(u>0?1:0)),m+(g>>1),e+f*(g+(f>0?1:0)),TRUNK,!0);a(i+u*5,m+2,e+f*5,3,2,c)}a(i,t+l+1,e,5,3,c)}else a(i,t+l,e,3,3,c);s()<.35&&r(i+(s()<.5?1:-1),t+l-1,e,LOOTNEST)}else if(n==="birch"){let o=6+Math.floor(s()*3);for(let l=0;l<o;l++)r(i,t+l,e,BIRCH,!0);a(i,t+o-1,e,2,3,BIRCHLEAF),s()<.25&&r(i,t+o+2,e,LOOTNEST)}else if(n==="pine"){let o=8+Math.floor(s()*6);for(let l=0;l<o;l++)r(i,t+l,e,30,!0);for(let l=2;l<o+2;l++){let c=Math.max(0,Math.round((o+2-l)/3.2+(l%2?.6:0)));for(let h=-c;h<=c;h++)for(let u=-c;u<=c;u++)Math.abs(u)+Math.abs(h)<=c+(c>1?1:0)&&r(i+u,t+l,e+h,PINELEAF)}r(i,t+o+1,e,PINELEAF)}else if(n==="dead"){let o=6+Math.floor(s()*6);for(let l=0;l<o;l++)r(i,t+l,e,s()<.55?ROTWOOD:TRUNK,!0);for(let l=0;l<2;l++){let c=s()<.5?1:-1,h=t+o-2-l*2;r(i+c,h,e,ROTWOOD,!0),r(i+c*2,h+1,e,ROTWOOD,!0)}s()<.4&&r(i,t+o,e,LOOTNEST)}},computeAllLight(){let i=this.b,t=this.l;t.fill(0),this.height=new Uint8Array(ct*kt);for(let s=0;s<kt;s++)for(let r=0;r<ct;r++){let a=(s*ct+r)*Xt,o=15,l=!1;for(let c=Xt-1;c>=0;c--){let h=i[a+c];if(ni[h]){l||(this.height[s*ct+r]=c,l=!0);break}o-=yr[h],o<0&&(o=0),t[a+c]=o<<4,o<15&&!l&&(this.height[s*ct+r]=c,l=!0)}}let e=new Int32Array(1<<21),n=0;for(let s=0;s<kt;s++)for(let r=0;r<ct;r++){let a=this.height[s*ct+r],o=a;r>0&&(o=Math.max(o,this.height[s*ct+r-1])),r<ct-1&&(o=Math.max(o,this.height[s*ct+r+1])),s>0&&(o=Math.max(o,this.height[(s-1)*ct+r])),s<kt-1&&(o=Math.max(o,this.height[(s+1)*ct+r]));let l=(s*ct+r)*Xt;for(let c=a;c<=o&&c<Xt;c++)t[l+c]>>4>1&&(e[n++]=l+c,n>=e.length-8&&(this.flood(e,n,!0),n=0))}this.flood(e,n,!0),n=0;for(let s=0;s<i.length;s++){let r=tc[i[s]];r&&(t[s]=t[s]&240|r,e[n++]=s)}this.flood(e,n,!1)},flood(i,t,e,n){let s=this.b,r=this.l,a=e?4:0,o=e?240:15,l=0,c=t,h=i.length,u=Xt,f=ct*Xt;for(;l!==c;){let m=i[l];l=(l+1)%h;let g=(r[m]&o)>>a;if(g<=1)continue;let _=m%Xt,d=(m-_)/Xt,p=d%ct,y=(d-p)/ct;for(let v=0;v<6;v++){let M,A=p,S=_,x=y;if(v===0){if(p===0)continue;M=m-u,A--}else if(v===1){if(p===ct-1)continue;M=m+u,A++}else if(v===2){if(y===0)continue;M=m-f,x--}else if(v===3){if(y===kt-1)continue;M=m+f,x++}else if(v===4){if(_===0)continue;M=m-1,S--}else{if(_===Xt-1)continue;M=m+1,S++}if(n&&(A<n[0]||A>n[3]||S<n[1]||S>n[4]||x<n[2]||x>n[5]))continue;let w=s[M];if(ni[w])continue;let I=g-1-yr[w];e&&v===4&&g===15&&!yr[w]&&(I=15),!(I<=(r[M]&o)>>a)&&(r[M]=r[M]&~o|I<<a,i[c]=M,c=(c+1)%h)}}},relight(i,t,e){let s=Math.max(0,i-15),r=Math.min(ct-1,i+15),a=Math.max(0,e-15),o=Math.min(kt-1,e+15),l=Math.max(0,t-15),c=Xt-1,h=this.b,u=this.l,f=this._rq||(this._rq=new Int32Array(1<<18));for(let g=a;g<=o;g++)for(let _=s;_<=r;_++){let d=(g*ct+_)*Xt,p=15,y=!1;for(let v=Xt-1;v>=l;v--){let M=h[d+v];if(ni[M]){y||(this.height[g*ct+_]=v,y=!0),p=0,u[d+v]=0;continue}p>0&&(p-=yr[M],p<0&&(p=0)),u[d+v]=p<<4|(tc[M]||0)}}let m=Math.max(0,l-1);for(let g of[!0,!1]){let _=0;for(let d=a-1;d<=o+1;d++)for(let p=s-1;p<=r+1;p++){if(p<0||d<0||p>=ct||d>=kt)continue;let y=(d*ct+p)*Xt;for(let v=m;v<=c;v++)(g?u[y+v]>>4:u[y+v]&15)>1&&_<f.length-8&&(f[_++]=y+v)}this.flood(f,_,g,[s,l,a,r,c,o])}for(let g=a>>4;g<=o>>4;g++)for(let _=s>>4;_<=r>>4;_++)for(let d=Math.max(0,l-1>>4);d<Ki;d++)this.dirty.add((g*Zi+_)*Ki+d)},raycast(i,t,e,n,s,r,a,o){let l=Math.floor(i),c=Math.floor(t),h=Math.floor(e),u=Math.sign(n),f=Math.sign(s),m=Math.sign(r),g=n?Math.abs(1/n):1e9,_=s?Math.abs(1/s):1e9,d=r?Math.abs(1/r):1e9,p=n?(u>0?l+1-i:i-l)*g:1e9,y=s?(f>0?c+1-t:t-c)*_:1e9,v=r?(m>0?h+1-e:e-h)*d:1e9,M=[0,0,0],A=0;for(let S=0;S<256&&A<=a;S++){let x=this.get(l,c,h);if(o(x,l,c,h))return{x:l,y:c,z:h,id:x,face:M,t:A};p<y&&p<v?(l+=u,A=p,p+=g,M=[-u,0,0]):y<v?(c+=f,A=y,y+=_,M=[0,-f,0]):(h+=m,A=v,v+=d,M=[0,0,-m])}return null},serialize(){let i=this.b,t=[],e=0;for(;e<i.length;){let r=i[e],a=1;for(;e+a<i.length&&i[e+a]===r&&a<65535;)a++;t.push(r,a&255,a>>8),e+=a}let n=new Uint8Array(t),s="";for(let r=0;r<n.length;r+=32768)s+=String.fromCharCode.apply(null,n.subarray(r,r+32768));return btoa(s)},deserialize(i,t){let e=atob(i),n=ct*Xt*kt;this.b=new Uint8Array(n),this.l=new Uint8Array(n);let s=0;for(let a=0;a<e.length;a+=3){let o=e.charCodeAt(a),l=e.charCodeAt(a+1)|e.charCodeAt(a+2)<<8;this.b.fill(o,s,s+l),s+=l}this.seed=t.seed,this.spawn=t.spawn,this.rooms=t.rooms||[],this.biome=new Uint8Array(ct*kt),this.surf=new Uint8Array(ct*kt);let r=this.seed%1e4;for(let a=0;a<kt;a++)for(let o=0;o<ct;o++){let l=bn(o/140,a/140,r+7,2),c=bn(o/90+50,a/90,r+9,2),h=0;l>.62?h=2:l<.36?h=3:c>.6?h=1:c<.38?h=4:h=bn(o/60,a/60,r+13,2)>.66?5:0,this.biome[a*ct+o]=h;let u=Xt-1,f=(a*ct+o)*Xt;for(;u>0&&!Pe[this.b[f+u]];)u--;this.surf[a*ct+o]=u}this.dmg=new Map,this.dirty=new Set,this.computeAllLight()}};var vr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Vi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},L_=new Bn(-1,1,1,-1,0,1),Ih=class extends pi{constructor(){super(),this.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ve([0,2,0,0,2,0],2))}},D_=new Ih,hs=class{constructor(t){this._mesh=new ye(D_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,L_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Mr=class extends Vi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof He?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Wn.clone(t.uniforms),this.material=new He({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new hs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Fa=class extends Vi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},nc=class extends Vi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var sc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Ot);this._width=n.width,this._height=n.height,e=new ke(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ke}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Mr(vr),this.copyPass.material.blending=zn,this.timer=new pa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Fa!==void 0&&(a instanceof Fa?n=!0:a instanceof nc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var rc=class extends Vi{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new At}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var od={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new At(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Sr=class i extends Vi{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Ot(t.x,t.y):new Ot(256,256),this.clearColor=new At(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ke(r,a,{type:Ke,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new ke(r,a,{type:Ke,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new ke(r,a,{type:Ke,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=od;this.highPassUniforms=Wn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new He({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ot(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Wn.clone(vr.uniforms),this.blendMaterial=new He({uniforms:this.copyUniforms,vertexShader:vr.vertexShader,fragmentShader:vr.fragmentShader,premultipliedAlpha:!0,blending:ga,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new At,this._oldClearAlpha=1,this._basic=new Ei,this._fsQuad=new hs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ot(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new He({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ot(.5,.5)},direction:{value:new Ot(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new He({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Sr.BlurDirectionX=new Ot(1,0);Sr.BlurDirectionY=new Ot(0,1);var Oa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var ac=class extends Vi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Wn.clone(Oa.uniforms),this.material=new ur({name:Oa.name,uniforms:this.uniforms,vertexShader:Oa.vertexShader,fragmentShader:Oa.fragmentShader}),this._fsQuad=new hs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},se.getTransfer(this._outputColorSpace)===pe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===xa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_a?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ya?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ws?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ma?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Sa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===va&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var qe=mulberry32(90210),Tt=(i,t)=>i+qe()*(t-i),ae=(i,t)=>Math.floor(Tt(i,t+1));function j(i){return hex2rgb(i)}function Ue(i,t,e){return[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e]}function Bt(i,t){return[i[0]*t,i[1]*t,i[2]*t]}var ld=i=>i<0?0:i>1?1:i,wr=(i,t,e)=>{let n=ld((e-i)/(t-i));return n*n*(3-2*n)},ka=class{constructor(t=32){this.S=t,this.m=t-1,this.d=new Float32Array(t*t*4)}set(t,e,n,s=1){t&=this.m,e&=this.m;let r=(e*this.S+t)*4;this.d[r]=n[0],this.d[r+1]=n[1],this.d[r+2]=n[2],this.d[r+3]=s}get(t,e){t&=this.m,e&=this.m;let n=(e*this.S+t)*4;return[this.d[n],this.d[n+1],this.d[n+2],this.d[n+3]]}fill(t,e=1){for(let n=0;n<this.S;n++)for(let s=0;s<this.S;s++)this.set(s,n,t,e);return this}clear(){return this.d.fill(0),this}each(t){for(let e=0;e<this.S;e++)for(let n=0;n<this.S;n++){let s=t(n,e);s&&this.set(n,e,s,s[3]===void 0?1:s[3])}return this}shade(t,e,n){let s=this.get(t,e);s[3]>0&&this.set(t,e,Bt(s,n),s[3])}noise(t,e,n){for(let s=0;s<this.S;s++)for(let r=0;r<this.S;r++)this.set(r,s,Bt(t,1+(qe()-.5)*e*2));if(n)for(let s=0;s<n;s++)this.set(ae(0,this.m),ae(0,this.m),Bt(t,Tt(.62,.8)));return this}speck(t,e,n=1){for(let s=0;s<e;s++){let r=ae(0,this.m),a=ae(0,this.m);for(let o=0;o<n;o++)this.set(r+o%2,a+(o>>1),Bt(t,Tt(.85,1.15)))}return this}blob(t,e,n,s){for(let r=0;r<e;r++){let a=Tt(0,this.S),o=Tt(0,this.S),l=Tt(n,s);for(let c=Math.floor(o-l);c<=o+l;c++)for(let h=Math.floor(a-l);h<=a+l;h++)(h-a)**2+(c-o)**2<=l*l&&this.set(h,c,Bt(t,Tt(.88,1.12)))}return this}pebble(t,e,n,s){for(let r=Math.floor(e-n-1);r<=e+n+1;r++)for(let a=Math.floor(t-n-1);a<=t+n+1;a++){let o=a-t,l=r-e,c=Math.hypot(o/n,l/(n*.8));c<=1?this.set(a,r,Bt(s,1.08-(o+l)/(n*4)+Tt(-.04,.04))):c<=1.3&&o+l>0&&this.shade(a,r,.78)}}};function Lh(i){let t=mulberry32(i),e={};return(n,s,r,a=r)=>{let o=r+"x"+a,l=e[o];if(!l){l=new Float32Array(r*a);for(let S=0;S<l.length;S++)l[S]=t();e[o]=l}let c=n/32*r,h=s/32*a,u=Math.floor(c),f=Math.floor(h),m=c-u,g=h-f,_=m*m*(3-2*m),d=g*g*(3-2*g),p=(S,x)=>l[(x%a+a)%a*r+(S%r+r)%r],y=p(u,f),v=p(u+1,f),M=p(u,f+1),A=p(u+1,f+1);return y+(v-y)*_+(M-y)*d+(y-v-M+A)*_*d}}var Tr=Lh(11),Er=Lh(23),Ar=Lh(37);function si(i,t,e,n=4,s=n,r=4){let a=0,o=.5,l=0;for(let c=0;c<r&&n<=32&&s<=32;c++)a+=i(t,e,n,s)*o,l+=o,o*=.5,n*=2,s*=2;return a/l}function N_(i,t){let e=mulberry32(i),n=[];for(let s=0;s<t;s++)for(let r=0;r<t;r++)n.push([(r+.15+e()*.7)*32/t,(s+.15+e()*.7)*32/t,e()]);return(s,r)=>{let a=1e9,o=1e9,l=0;for(let c of n)for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++){let f=s+.5-(c[0]+u*32),m=r+.5-(c[1]+h*32),g=Math.sqrt(f*f+m*m);g<a?(o=a,a=g,l=c[2]):g<o&&(o=g)}return[a,o,l]}}var Mt={dirt:j("#7a4f30"),dirtD:j("#553420"),dirtL:j("#946440"),grass:j("#5fa83a"),grassL:j("#8ccc52"),grassD:j("#3a7628"),stone:j("#80838d"),stoneD:j("#585b65"),stoneL:j("#a2a5ae"),bark:j("#6b4428"),barkD:j("#3e2614"),barkL:j("#8e5e36"),ring:j("#c09060"),ringD:j("#8a6038"),leaf:j("#3f8a2e"),leafL:j("#66b444"),leafD:j("#245a1c"),plank:j("#b07a45"),plankD:j("#7a4c28"),plankL:j("#c8935a"),rot:j("#6e5a46"),rotD:j("#4e3e30"),amber:j("#f0982c"),amberL:j("#ffd070"),iron:j("#c8a088"),crystal:j("#7fe0ff"),crystalL:j("#e0fbff"),snow:j("#eef4fa"),snowD:j("#c4d4e6"),mud:j("#4e3b2c"),deep:j("#3c3a4c"),deepD:j("#26242f"),sand:j("#dccb8e"),sandD:j("#bea86c"),birch:j("#e6e0d2"),birchD:j("#2a2622"),pine:j("#5a3c26"),pineleaf:j("#2b5e48"),birchleaf:j("#8cc04a"),autumn:j("#d8742a"),autumnR:j("#b8402a"),autumnY:j("#e8b040"),swamp:j("#4f7a3a"),bed:j("#1e1c26"),water:j("#3a78c0"),gravel:j("#7d7a78"),clay:j("#a88a76"),ice:j("#a8d8f0")},Gi={};function _e(i,t){let e=new ka;t(e),Gi[i]=e}function li(i,t){let e=new ka(16);t(e);let n=new ka,s=32/16;for(let r=0;r<32;r++)for(let a=0;a<32;a++){let o=e.get(a/s|0,r/s|0);n.set(a,r,o,o[3])}Gi[i]=n}_e("none",i=>i.clear());_e("dirt",i=>{i.each((t,e)=>{let n=si(Tr,t,e,4);return Bt(Ue(Mt.dirtD,Mt.dirtL,wr(.25,.8,n)),Tt(.92,1.06))});for(let t=0;t<9;t++)i.pebble(Tt(0,32),Tt(0,32),Tt(.9,1.8),Ue(j("#8a7a6a"),Mt.dirtL,qe()));i.speck(Mt.dirtD,30),i.speck(j("#3a2414"),12)});var cd=(i,t,e,n)=>{i.each((s,r)=>{let a=si(Er,s,r,4);return Bt(Ue(n,e,wr(.2,.85,a)),Tt(.93,1.05))});for(let s=0;s<70;s++){let r=ae(0,31),a=ae(0,31),o=ae(2,4),l=qe()<.6?e:t;for(let c=0;c<o;c++)i.set(r,a-c,Bt(l,1+c*.05+Tt(-.05,.05)));i.shade(r,a+1,.8)}i.speck(n,30)};_e("grass_top",i=>cd(i,Mt.grass,Mt.grassL,Mt.grassD));_e("grass_side",i=>{i.d.set(Gi.dirt.d);for(let t=0;t<32;t++){let e=6+Math.round(si(Ar,t,0,8,1)*6)+(qe()<.18?ae(1,4):0);for(let n=0;n<e;n++)i.set(t,n,Bt(n>=e-1?Mt.grassD:Ue(Mt.grassL,Mt.grass,n/e),Tt(.9,1.08)));i.shade(t,e,.72),i.shade(t,e+1,.86)}});var hd=(i,t,e,n,s,r,a=.9)=>{let o=N_(t,e);i.each((l,c)=>{let[h,u,f]=o(l,c),m=u-h,g=Ue(r,s,wr(.15,.9,si(Tr,l+t,c,4)*.7+f*.3));return m<a?g=Bt(r,.72):m<a+1.2&&(g=Bt(g,.86)),Bt(g,Tt(.95,1.04))});for(let l=0;l<32;l++)for(let c=0;c<32;c++){let h=o(c,l),u=o(c,l-1);h[2]!==u[2]&&h[1]-h[0]>a&&i.shade(c,l,1.14)}};_e("stone",i=>{hd(i,5,4,Mt.stone,Mt.stoneL,Mt.stoneD),i.speck(Mt.stoneD,20)});_e("deeprock",i=>{hd(i,9,3,Mt.deep,j("#55536a"),Mt.deepD,1.1),i.speck(j("#6a6884"),14)});_e("gravel",i=>{i.each((t,e)=>Bt(Ue(j("#5a5654"),Mt.gravel,si(Er,t,e,8)),Tt(.9,1.05)));for(let t=0;t<46;t++)i.pebble(Tt(0,32),Tt(0,32),Tt(1.2,2.6),Ue(j("#6a6664"),j("#aaa6a0"),qe()))});_e("amber",i=>{i.d.set(Gi.stone.d);for(let t=0;t<5;t++){let e=Tt(4,28),n=Tt(4,28),s=Tt(2,3.6);i.pebble(e,n,s,Mt.amber),i.set(Math.round(e-s/3),Math.round(n-s/3),Mt.amberL),i.set(Math.round(e-s/3)+1,Math.round(n-s/3),Mt.amberL)}});_e("iron",i=>{i.d.set(Gi.stone.d);for(let t=0;t<7;t++){let e=Tt(3,29),n=Tt(3,29);for(let s=0;s<3;s++)i.pebble(e+Tt(-2,2),n+Tt(-2,2),Tt(1,1.8),Ue(Mt.iron,j("#e0b898"),qe()))}});_e("mud",i=>{i.each((t,e)=>{let n=si(Ar,t,e,4);return Bt(Ue(Bt(Mt.mud,.7),Bt(Mt.mud,1.15),n),Tt(.94,1.05))});for(let t=0;t<6;t++){let e=Tt(0,32),n=Tt(0,32),s=Tt(1.5,3);for(let r=n-s;r<=n+s;r++)for(let a=e-s;a<=e+s;a++)Math.hypot(a-e,(r-n)*1.6)<s&&i.set(Math.round(a),Math.round(r),Bt(j("#3a3028"),1+(r<n?.25:0)))}});_e("sand",i=>{i.each((t,e)=>{let n=Math.sin((e+si(Tr,t,e,4)*10)*Math.PI/4)*.5+.5;return Bt(Ue(Mt.sandD,Mt.sand,.45+n*.55),Tt(.95,1.04))}),i.speck(j("#f4e8b8"),30),i.speck(Mt.sandD,24),i.speck(j("#a08860"),8)});_e("clay",i=>{i.each((t,e)=>{let n=Math.sin((e+si(Er,t,e,4,2)*6)*.9)*.5+.5;return Bt(Ue(Bt(Mt.clay,.86),Bt(Mt.clay,1.08),n),Tt(.96,1.03))})});_e("snow",i=>{i.each((t,e)=>Bt(Ue(Mt.snowD,Mt.snow,wr(.15,.75,si(Tr,t,e,4))),Tt(.98,1.02)));for(let t=0;t<18;t++)i.set(ae(0,31),ae(0,31),[255,255,255])});_e("snow_side",i=>{i.d.set(Gi.dirt.d);for(let t=0;t<32;t++){let e=8+Math.round(si(Er,t,0,8,1)*6)+(qe()<.12?ae(1,3):0);for(let n=0;n<e;n++)i.set(t,n,Bt(Ue(Mt.snow,Mt.snowD,n/e*.6),Tt(.97,1.02)));i.shade(t,e,.75)}});_e("ice",i=>{i.each((t,e)=>Ue(Bt(Mt.ice,.88),j("#d8f2ff"),ld(si(Ar,t,e,2)*.8+(31-e)/32*.3)));for(let t=0;t<4;t++){let e=Tt(0,32),n=Tt(0,32),s=Tt(0,Math.PI*2);for(let r=0;r<14;r++)i.set(Math.round(e),Math.round(n),[240,252,255]),e+=Math.cos(s+Tt(-.5,.5)),n+=Math.sin(s+Tt(-.5,.5))}});var Dh=(i,t,e,n,s,r)=>{let a=[];for(let l=0;l<s;l++)a.push([(l+Tt(.25,.75))*32/s,Tt(.7,1.4),ae(1,2),Tt(0,6.28),Tt(1,2.6)]);let o=(l,c)=>{let h=1e9;for(let u of a){let f=u[0]+Math.sin(c/32*6.2832*u[2]+u[3])*u[4]*r,m=((l-f)%32+32)%32;m=Math.min(m,32-m)/u[1],m<h&&(h=m)}return h};i.each((l,c)=>{let h=o(l+.5,c+.5);if(h<1)return Bt(n,Tt(.78,1));let u=si(Tr,l,c,4,2,3);return Bt(Ue(Ue(t,n,.4),Ue(t,e,u),wr(1,3.2,h)),Tt(.92,1.06))});for(let l=0;l<32;l++)for(let c=0;c<32;c++)o(c+.5,l+.5)>=1&&o(c-.5,l+.5)<1&&i.shade(c,l,1.2);for(let l=0;l<s*2;l++){let c=ae(0,31),h=ae(0,31),u=ae(2,3);for(let f=0;f<u;f++)i.set(c+f,h,Bt(n,.9))}};_e("oak_side",i=>{Dh(i,Mt.bark,Mt.barkL,Mt.barkD,6,1)});_e("pine_side",i=>{Dh(i,Mt.pine,j("#80583a"),j("#33200f"),4,.6);for(let t=0;t<10;t++){let e=ae(0,31),n=ae(0,31);i.set(e,n,j("#a0703f"))}});var P_=(i,t,e,n)=>{i.each((s,r)=>{let a=Math.hypot(s-15.5,r-15.5);if(a>14.2)return Bt(n,Tt(.8,1.1));let o=a+si(Er,s,r,4)*2.2;return Bt(Math.sin(o*1.5)>.55?e:t,Tt(.95,1.04)*(1-a/80))});for(let s=0;s<3;s++){let r=Tt(0,6.28);for(let a=2;a<12;a++)i.set(Math.round(15.5+Math.cos(r)*a),Math.round(15.5+Math.sin(r)*a),Bt(e,.8))}};_e("oak_top",i=>P_(i,Mt.ring,Mt.ringD,Mt.bark));_e("birch_side",i=>{i.each((t,e)=>Bt(Ue(j("#cdc6b6"),Mt.birch,si(Ar,t,e,4,8)),Tt(.97,1.03)));for(let t=0;t<22;t++){let e=ae(0,31),n=ae(0,31),s=ae(2,6),r=Ue(Mt.birchD,j("#5a5248"),qe());for(let a=0;a<s;a++)i.set(n+a,e,Bt(r,Tt(.9,1.1))),i.shade(n+a,e+1,1.05);if(s>4&&qe()<.5)for(let a=1;a<s-1;a++)i.set(n+a,e-1,Ue(r,Mt.birch,.5))}for(let t=0;t<2;t++){let e=Tt(0,32),n=Tt(0,32);for(let s=0;s<6;s++)i.set(Math.round(e+Tt(-2,2)),Math.round(n+Tt(-1,1)),j("#3a342c"))}});_e("plank",i=>{i.each((t,e)=>{let n=e>>3,s=n*11,r=si(Tr,t+s,e,2,16,2),a=Ue(Mt.plankD,Mt.plankL,wr(.25,.85,r));return a=Bt(a,.92+n*37%5*.03),(e&7)===7?a=Bt(Mt.plankD,.7):(e&7)===0&&(a=Bt(a,1.12)),Bt(a,Tt(.97,1.03))});for(let t=0;t<4;t++){let e=t%2?9:25;for(let n=t*8;n<t*8+7;n++)i.set(e,n,Bt(Mt.plankD,.75)),i.shade(e+1,n,1.12);i.set(e-4,t*8+3,j("#4a3a30")),i.set(e+4,t*8+3,j("#4a3a30"))}});_e("rot_side",i=>{Dh(i,Mt.rot,j("#867058"),Mt.rotD,5,1.3);for(let t=0;t<5;t++)i.pebble(Tt(0,32),Tt(0,32),Tt(1.2,2.2),j("#9a8a62"));for(let t=0;t<10;t++){let e=ae(0,31),n=ae(0,31);i.set(e,n,j("#20160e")),i.set(e+1,n,j("#20160e")),i.shade(e,n+1,.8)}});_e("swamp_top",i=>{cd(i,Mt.swamp,j("#6e9a4a"),j("#33522a")),i.blob(j("#3a3a22"),4,1,2.2)});_e("swamp_side",i=>{i.d.set(Gi.mud.d);for(let t=0;t<32;t++){let e=4+Math.round(si(Ar,t,3,8,1)*8);for(let n=0;n<e;n++)i.set(t,n,Bt(Ue(j("#6e9a4a"),Mt.swamp,n/e),Tt(.88,1.08)));i.shade(t,e,.75)}});var Nh=(i,t,e,n,s=.4)=>r=>{r.clear(),r.each((a,o)=>{let l=si(Er,a,o,8,8,3)*.75+qe()*.25;if(l<s)return null;let c=l<s+.1?Bt(e,.8):l<s+.22?e:l>.7?t:i;return n&&qe()<.06&&(c=n),Bt(c,Tt(.85,1.08))});for(let a=0;a<60;a++){let o=ae(0,31),l=ae(0,31);r.get(o,l)[3]>0&&(r.set(o,l,Bt(t,Tt(1,1.15))),r.set(o+1,l,Bt(t,.95)),r.shade(o,l+1,.7),r.shade(o+1,l+1,.7))}};_e("leaves",Nh(Mt.leaf,Mt.leafL,Mt.leafD));_e("pineleaf",i=>{i.clear();for(let t=0;t<150;t++){let e=Tt(0,32),n=Tt(0,32),s=qe()<.5?1:-1,r=ae(3,6),a=qe()<.3?Bt(Mt.pineleaf,.65):qe()<.2?j("#3f7a5c"):Mt.pineleaf;for(let o=0;o<r;o++)i.set(Math.round(e),Math.round(n),Bt(a,Tt(.88,1.12))),e+=s*.7,n+=.7}});_e("birchleaf",Nh(Mt.birchleaf,j("#b6e070"),j("#5e9030")));_e("autumnleaf",Nh(Mt.autumn,Mt.autumnY,Mt.autumnR,j("#f0d060")));_e("water",i=>{i.each((t,e)=>{let n=si(Ar,t,e,4),s=Math.sin((t+e*.5+n*12)*.4)*.5+.5;return[...Ue(j("#1f5a8c"),j("#4a92c4"),s*.5+n*.3),.72]})});_e("nest_side",i=>{i.d.set(Gi.plank.d);for(let t=8;t<24;t++)for(let e=8;e<24;e++){let n=Math.hypot(e-15.5,t-15.5);n<8?i.set(e,t,Bt(j("#24160c"),.8+n/30)):n<9&&i.shade(e,t,.75)}});li("platform",i=>{i.clear();for(let t=0;t<16;t++)for(let e=0;e<16;e++)(t<4||t>6&&(e===2||e===13))&&i.set(e,t,Bt(t<4?Mt.plank:Mt.plankD,Tt(.9,1.08)))});li("rot_top",i=>{i.noise(Mt.rot,.12,20),i.blob(Mt.rotD,3,1,2.5)});li("crystal",i=>{i.noise(Mt.deep,.06);for(let t=0;t<5;t++){let e=ae(1,13),n=ae(1,12),s=ae(3,5);for(let r=0;r<s;r++)i.set(e,n+r,Mt.crystal),i.set(e+1,n+r,Bt(Mt.crystal,.8));i.set(e,n,Mt.crystalL)}});li("bedrock",i=>{i.noise(Mt.bed,.25),i.blob(j("#0c0a12"),5,1,2.5)});li("birch_top",i=>{for(let t=0;t<16;t++)for(let e=0;e<16;e++){let n=Math.hypot(e-7.5,t-7.5);i.set(e,t,n>7?Mt.birch:Bt(Math.floor(n)%3===0?j("#c8b088"):j("#e0cca0"),Tt(.95,1.05)))}});li("pine_top",i=>{for(let t=0;t<16;t++)for(let e=0;e<16;e++){let n=Math.hypot(e-7.5,t-7.5);i.set(e,t,n>7?Mt.pine:Bt(Math.floor(n)%2?j("#b08a5a"):j("#c8a070"),Tt(.95,1.05)))}});li("nest_top",i=>{i.noise(j("#b08a50"),.12);for(let t=0;t<16;t++)for(let e=0;e<16;e++){let n=Math.hypot(e-7.5,t-7.5);n<4.5?i.set(e,t,Bt(j("#3a2414"),Tt(.8,1.1))):n<6&&i.set(e,t,j("#d8b878"))}});var Xn=i=>t=>{t.clear(),i(t)};li("tallgrass",Xn(i=>{for(let t=0;t<9;t++){let e=ae(1,14),n=ae(6,14);for(let s=15;s>15-n;s--)i.set(e,s,Bt(s<15-n+3?Mt.grassL:Mt.grass,Tt(.85,1.1))),qe()<.25&&(e+=qe()<.5?-1:1)}}));li("fern",Xn(i=>{for(let t=0;t<3;t++){let e=4+t*4;for(let n=15;n>3;n--){i.set(e,n,Mt.leafD);let s=Math.floor((15-n)/3);if(n%2===0)for(let r=1;r<=3-Math.abs(s-2);r++)i.set(e-r,n-1,Mt.leaf),i.set(e+r,n-1,Mt.leafL)}}}));li("flower",Xn(i=>{let t=[j("#ff6a8a"),j("#ffe060"),j("#9a7aff"),j("#ffffff"),j("#ff8a3a")];for(let e=0;e<3;e++){let n=ae(3,12),s=ae(4,9),r=t[ae(0,t.length-1)];for(let a=15;a>s;a--)i.set(n,a,Mt.grassD);i.set(n,s,Bt(r,.8)),i.set(n-1,s,r),i.set(n+1,s,r),i.set(n,s-1,r),i.set(n,s+1,r),i.set(n,s,j("#ffd040")),i.set(n+1,s+5,Mt.grass)}}));li("bush",Xn(i=>{for(let t=4;t<16;t++)for(let e=1;e<15;e++)Math.hypot((e-7.5)/7,(t-10)/6)<1&&qe()>.1&&i.set(e,t,Bt(qe()<.3?Mt.leafD:Mt.leaf,Tt(.9,1.1)));for(let t=0;t<7;t++){let e=ae(3,12),n=ae(6,13);i.set(e,n,j("#d8304a")),i.set(e+1,n,j("#a0203a"))}}));li("glowshroom",Xn(i=>{for(let t=0;t<3;t++){let e=3+t*4+ae(-1,1),n=ae(4,9);for(let r=15;r>15-n;r--)i.set(e,r,j("#cfe8ff"));let s=15-n;for(let r=-2;r<=2;r++)i.set(e+r,s,j("#5ac8ff"));for(let r=-1;r<=1;r++)i.set(e+r,s-1,j("#9ae4ff"))}}));li("mushroom",Xn(i=>{for(let e=15;e>10;e--)i.set(8,e,j("#efe4d0")),i.set(7,e,j("#e0d4c0"));for(let e=-4;e<=3;e++)i.set(8+e,10,j("#c0302a")),Math.abs(e)<4&&i.set(8+e,9,j("#d8403a")),Math.abs(e)<3&&i.set(8+e,8,j("#e0504a"));i.set(6,9,[255,255,255]),i.set(9,8,[255,255,255])}));li("heartroot",Xn(i=>{for(let t=2;t<16;t++){let e=8+Math.round(Math.sin(t*.7)*2);i.set(e,t,j("#8a2a3a"))}for(let[t,e]of[[6,6],[10,9],[7,12]])i.set(t,e,j("#ff4a5a")),i.set(t+1,e,j("#ff4a5a")),i.set(t,e+1,j("#d02a3a")),i.set(t+1,e+1,j("#ff8a9a"))}));li("lootnest",Xn(i=>{for(let t=9;t<16;t++)for(let e=1;e<15;e++){let n=Math.abs(e-7.5)/7;t>9+n*3&&qe()>.1&&i.set(e,t,Bt(j("#b08a50"),Tt(.7,1.2)))}i.set(6,9,j("#e8f0ff")),i.set(7,9,j("#e8f0ff")),i.set(9,9,j("#cfe4ff")),i.set(6,8,j("#ffffff")),i.set(9,8,j("#ffffff"))}));li("torch",Xn(i=>{for(let t=6;t<16;t++)i.set(7,t,j("#8a5a33")),i.set(8,t,j("#6b4428"));i.set(7,5,j("#ffe9b0")),i.set(8,5,j("#ffd070")),i.set(7,4,j("#ffb040")),i.set(8,4,j("#ff8a2a")),i.set(7,3,j("#ff8a2a"))}));for(let i=0;i<4;i++)li("crack"+i,t=>{t.clear();let e=mulberry32(77);for(let n=0;n<2+i*3;n++){let s=Math.floor(e()*16),r=Math.floor(e()*16);for(let a=0;a<3+i*2;a++)t.set(s,r,[10,6,4],.75),s+=Math.floor(e()*3)-1,r+=Math.floor(e()*3)-1}});var Ba=Object.keys(Gi),oc={};Ba.forEach((i,t)=>{oc[i]=t});function ud(){let i=Ba.length,t=new Uint8Array(1024*4*i);return Ba.forEach((e,n)=>{let s=Gi[e].d,r=n*32*32*4;for(let a=0;a<1024;a++){let o=a%32,l=a/32|0,c=((31-l)*32+o)*4;t[r+a*4]=Math.max(0,Math.min(255,s[c])),t[r+a*4+1]=Math.max(0,Math.min(255,s[c+1])),t[r+a*4+2]=Math.max(0,Math.min(255,s[c+2])),t[r+a*4+3]=Math.round(s[c+3]*255)}}),{data:t,count:i}}var br=32/16;function fd(i){let[t,e]=window.mkCanvas(16,16),n=e.createImageData(16,16),s=(o,l,c,h,u)=>{if(o<0||l<0||o>15||l>15||u<.5)return;let f=(l*16+o)*4;n.data[f]=c[0]*h,n.data[f+1]=c[1]*h,n.data[f+2]=c[2]*h,n.data[f+3]=255},r=Gi[i[0]],a=Gi[i[1]];if(i[0]===i[1]&&["tallgrass","flower","bush","glowshroom","heartroot","lootnest","torch","fern","mushroom","platform"].includes(i[0]))for(let o=0;o<16;o++)for(let l=0;l<16;l++){let c=r.get(l*br,o*br);s(l,o,c,1,c[3])}else{for(let o=0;o<16;o++)for(let l=0;l<16;l++){let c=r.get(l*br,o*br),h=Math.round(8+(l-o)*.5),u=Math.round(1+(l+o)*.25);s(h,u,c,1.05,c[3]||1),s(h-1,u,c,1.05,c[3]||1)}for(let o=0;o<16;o++)for(let l=0;l<16;l++){let c=a.get(l*br,o*br),h=Math.round(5+l*.25+o*.5),u=Math.round(l*.5);s(u,h,c,.78,c[3]||1);let f=Math.round(8+l*.5),m=Math.round(9-l*.25+o*.5-.5*0);s(f,Math.round(m-0),c,.6,c[3]||1)}}return e.putImageData(n,0,0),t}function lc(i){let t=Gi[i],[e,n]=window.mkCanvas(32,32),s=n.createImageData(32,32);for(let r=0;r<1024;r++)s.data[r*4]=t.d[r*4],s.data[r*4+1]=t.d[r*4+1],s.data[r*4+2]=t.d[r*4+2],s.data[r*4+3]=t.d[r*4+3]*255;return n.putImageData(s,0,0),e}var U_=[.42,.62,.8,1],F_=[.82,.82,1,.55,.7,.7],O_=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],za=class{constructor(){this.p=[],this.uv=[],this.l=[],this.s=[],this.i=[],this.n=0}quad(t,e,n,s,r){let a=this.n;for(let o=0;o<4;o++)this.p.push(t[o][0],t[o][1],t[o][2]),this.uv.push(e[o][0],e[o][1]),this.l.push(n[o][0],n[o][1],n[o][2],n[o][3]),this.s.push(s[0],s[1]);r?this.i.push(a+1,a+2,a+3,a+1,a+3,a):this.i.push(a,a+1,a+2,a,a+2,a+3),this.n+=4}out(){return this.n?{pos:(()=>{let t=this.p.length/3,e=new Int16Array(t*4);for(let n=0;n<t;n++)e[n*4]=Math.round(this.p[n*3]*64),e[n*4+1]=Math.round(this.p[n*3+1]*64),e[n*4+2]=Math.round(this.p[n*3+2]*64);return e})(),uv:Uint8Array.from(this.uv,t=>Math.round(t*255)),aL:Uint8Array.from(this.l,(t,e)=>(e&3)===0?t:Math.round(t*255)),aS:Uint8Array.from(this.s,(t,e)=>(e&1)===0?Math.round(t*255):t),idx:this.n>65535?new Uint32Array(this.i):new Uint16Array(this.i)}:null}};function Rr(i,t,e){return Y.light(i,t,e)}function pd(i,t,e){let n=Y.b,s=i*Ie,r=t*Ie,a=e*Ie,o=new za,l=new za,c=new za,h=(y,v,M)=>Y.get(y,v,M),u=[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],f=[[0,0],[0,0],[0,0],[0,0]],m=[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],g=[0,0,0],_=[0,0,0],d=[0,0,0],p=[0,0,0];for(let y=a;y<a+Ie;y++)for(let v=s;v<s+Ie;v++){let M=(y*ct+v)*Xt;for(let A=r;A<r+Ie;A++){let S=n[M+A];if(!S)continue;let x=ii[S];if(x===3||x===4){let F=Rr(v,A,y),z=(F>>4)/15,D=(F&15)/15,X=oc[Ls[S][0]],K=dd(v,A,y),G=x===4?0:(K-.5)*.3,rt=x===4?0:(dd(y,v,A)-.5)*.3,W=x===4?.32:.48,it=S===TALLGRASS||S===34?.85+K*.3:x===4?.8:1,Ct=(S===TALLGRASS||S===34||S===31||S===BUSH?1:0)+(ec[S]?2:0),Wt=v+.5+G,J=y+.5+rt;for(let xt=0;xt<2;xt++){let Et=W,Ut=xt?-W:W;u[0]=[Wt-Et,A,J-Ut],u[1]=[Wt+Et,A,J+Ut],u[2]=[Wt+Et,A+it,J+Ut],u[3]=[Wt-Et,A+it,J-Ut],f[0]=[0,0],f[1]=[1,0],f[2]=[1,1],f[3]=[0,1];for(let ht=0;ht<4;ht++)m[ht]=[X,z,D,ht<2?.8:1];l.quad(u,f,m,[.92,Ct],!1)}continue}let w=x===5,I=x===2,L=x===6,P=w?c:I?l:o;for(let F=0;F<6;F++){let z=O_[F],D=v+z[0],X=A+z[1],K=y+z[2],G=h(D,X,K);if(w){if(G===28||ni[G])continue}else if(I){if(ni[G]||G===S)continue}else if(L){if(ni[G]&&F!==3)continue}else if(ni[G])continue;let rt=F>>1,W=F&1?-1:1,it=(rt+1)%3,at=(rt+2)%3;d[0]=d[1]=d[2]=0,p[0]=p[1]=p[2]=0,d[it]=1,p[at]=1;let Ct=Ls[S][rt===1?W>0?0:2:1],Wt=oc[Ct],J=W>0?[[0,0],[1,0],[1,1],[0,1]]:[[0,0],[0,1],[1,1],[1,0]],xt=0,Et=0;for(let ht=0;ht<4;ht++){let Zt=J[ht][0],Le=J[ht][1];g[0]=v,g[1]=A,g[2]=y,g[rt]+=W>0?1:0,g[it]+=Zt,g[at]+=Le;let zt=g[1];w&&F===2&&(zt-=.12),L&&(rt===1?zt=W>0?A+1:A+.78:zt=g[1]===A?A+.78:A+1),u[ht]=[g[0],zt,g[2]];let ue,fe,ee=g[0]-v,Ge=g[1]-A,De=g[2]-y;rt===1?(ue=ee,fe=De):rt===0?(ue=W>0?1-De:De,fe=Ge):(ue=W>0?ee:1-ee,fe=Ge),L&&rt!==1&&(fe=fe*.22+.78),f[ht]=[ue,fe],_[0]=D,_[1]=X,_[2]=K;let $e=Zt?1:-1,ge=Le?1:-1,Ii=_[0]+d[0]*$e,Fe=_[1]+d[1]*$e,ci=_[2]+d[2]*$e,_i=_[0]+p[0]*ge,yi=_[1]+p[1]*ge,O=_[2]+p[2]*ge,vi=Ii+p[0]*ge,ve=Fe+p[1]*ge,Me=ci+p[2]*ge,pt=ni[h(Ii,Fe,ci)],Re=ni[h(_i,yi,O)],Ht=pt&&Re?1:ni[h(vi,ve,Me)],qt=pt&&Re?0:3-pt-Re-Ht,C=0,b=0,B=0,ot=Rr(D,X,K);if(C+=ot>>4,b+=ot&15,B++,!pt){let $=Rr(Ii,Fe,ci);C+=$>>4,b+=$&15,B++}if(!Re){let $=Rr(_i,yi,O);C+=$>>4,b+=$&15,B++}if(!Ht){let $=Rr(vi,ve,Me);C+=$>>4,b+=$&15,B++}if(I||w){let $=Rr(v,A,y);C=Math.max(C/B,$>>4)*B}m[ht]=[Wt,C/B/15,b/B/15,w?1:U_[qt]],ht===0||ht===2?xt+=qt:Et+=qt}let Ut=(I?4:0)+(ec[S]?2:0);P.quad(u,f,m,[F_[F],Ut],xt<Et)}}}return{op:o.out(),cut:l.out(),wat:c.out()}}function dd(i,t,e){let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,1440662683)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}var wn={x:0,y:1,z:0,on:0},k_=new ze(1,1,1),Cr=class{constructor(){this.root=new an,this.mats=[],this.p={},this.light=1}mat(t,e){let n=new Li({color:t});return n.userData.base=new At(t),e&&(n.emissive=new At(t),n.userData.glow=!0),this.mats.push(n),n}box(t,e,n,s,r,a,o,l,c,h){let u=new ye(k_,typeof r=="object"?r:this.mat(r,h));return u.scale.set(e,n,s),u.position.set(a,o,l),u.castShadow=!1,(t||this.root).add(u),c&&(this.p[c]=u),u}pivot(t,e,n,s,r){let a=new an;return a.position.set(e,n,s),(t||this.root).add(a),r&&(this.p[r]=a),a}shade(t,e,n,s){let r=Y.light(Math.floor(t),Math.floor(e),Math.floor(n)),a=Math.pow((r>>4)/15,1.5),o=Math.pow((r&15)/15,1.4);if(wn.on>.01&&a>.3){if(!(this._st=(this._st||0)+1)||this._st%6===1||this._sun===void 0){let c=Y.raycast(t,e+.05,n,wn.x,wn.y,wn.z,40,h=>h!==0&&h!==28&&(Pe[h]||ii[h]===2));this._sunT=c?0:1}this._sun=this._sun===void 0?this._sunT:this._sun+(this._sunT-this._sun)*.15,a*=1-wn.on*.35*(1-this._sun)}let l=Math.max(.16,Math.pow(a,.75)*1.05);for(let c of this.mats)c.userData.glow||(c.color.copy(c.userData.base).multiplyScalar(l),c.emissive.copy(c.userData.base).multiplyScalar(o*.75+(s||0)),c.emissive.r*=1.3,c.emissive.b*=.7)}setFlash(t){for(let e of this.mats)e.userData.glow||e.emissive.setRGB(t,t*.3,t*.3)}dispose(){for(let t of this.mats)t.dispose()}};function Ir(i,t){let e=new Cr,n=i||"#1c1a22",s="#f4f1e8",r="#d33a2c",a=e.mat(n),o=e.mat(s),l=e.mat(r),c=e.mat("#6b6b70"),h=e.mat(t||"#5a5560"),u=e.pivot(null,0,.18,0,"body");e.box(u,.26,.26,.44,a,0,.1,0),e.box(u,.22,.16,.34,e.mat("#e9dcc0"),0,.02,.04),e.box(u,.1,.08,.1,l,0,-.01,-.2),e.box(u,.27,.07,.16,o,0,.2,.05);let f=e.pivot(u,0,.26,.2,"head");e.box(f,.22,.2,.22,a,0,.04,.02),e.box(f,.23,.1,.14,o,0,0,.05),e.box(f,.24,.035,.18,a,0,-.04,.03),e.box(f,.14,.08,.08,l,0,.1,-.08);let m=e.mat("#0b0a10",!1);e.box(f,.235,.05,.05,m,0,.06,.07),e.box(f,.24,.02,.02,e.mat("#d8d8d8"),0,.075,.085);let g=e.box(f,.06,.06,.2,h,0,.03,.22,"beak");e.box(f,.04,.04,.06,h,0,.02,.34);for(let d of[-1,1]){let p=e.pivot(u,.13*d,.18,.08,d<0?"wingL":"wingR"),y=e.box(p,.04,.16,.38,a,.02*d,-.04,-.12);e.box(p,.045,.03,.3,o,.02*d,-.02,-.12),e.box(p,.045,.03,.26,o,.02*d,-.08,-.15),y.userData.s=d}let _=e.pivot(u,0,.08,-.2,"tail");e.box(_,.16,.04,.26,a,0,0,-.12);for(let d of[-1,1]){let p=e.pivot(null,.07*d,.16,.02,d<0?"legL":"legR");e.box(p,.035,.16,.035,c,0,-.08,0),e.box(p,.05,.02,.09,c,0,-.16,.03)}return e.beakMat=h,e.p.beakMesh=g,e}function md(){let i=new Cr,t=i.mat("#5d7ea8"),e=i.mat("#f2efe6"),n=i.mat("#d98a3a"),s=i.mat("#141018"),r=i.pivot(null,0,.16,0,"body");i.box(r,.26,.22,.38,t,0,.08,0),i.box(r,.22,.14,.3,n,0,0,.03);let a=i.pivot(r,0,.2,.17,"head");i.box(a,.22,.18,.2,t,0,.03,.02),i.box(a,.23,.08,.14,e,0,-.03,.05),i.box(a,.235,.035,.2,s,0,.04,.04),i.box(a,.05,.05,.2,i.mat("#3a3a3a"),0,.02,.2),i.box(r,.06,.12,.12,i.mat("#8a5a33"),.15,.04,0);for(let o of[-1,1]){let l=i.pivot(null,.07*o,.13,.02,o<0?"legL":"legR");i.box(l,.035,.13,.035,i.mat("#6b5a4a"),0,-.065,0)}return i}function gd(i){let t=new Cr;if(i==="beetle"||i==="minibeetle"||i==="goldbeetle"){let e=i==="minibeetle"?.7:1,n=i==="goldbeetle"?t.mat("#ffd040",!0):t.mat(i==="minibeetle"?"#8a6a40":"#5a3a22"),s=t.mat(i==="goldbeetle"?"#b08a20":"#2a1a10"),r=t.pivot(null,0,.18*e,0,"body");r.scale.setScalar(e),t.box(r,.42,.22,.5,n,0,0,-.02),t.box(r,.02,.23,.5,s,0,.005,-.02),t.box(r,.3,.16,.16,s,0,-.02,.3),t.box(r,.04,.04,.14,s,.08,.02,.42),t.box(r,.04,.04,.14,s,-.08,.02,.42);for(let a=0;a<3;a++)for(let o of[-1,1]){let l=t.pivot(r,.2*o,-.08,-.15+a*.15,"leg"+a+o);t.box(l,.16,.03,.03,s,.08*o,-.04,0)}}else if(i==="wasp"){let e=t.mat("#f2c230"),n=t.mat("#1c1a22"),s=t.pivot(null,0,.2,0,"body");t.box(s,.16,.16,.2,n,0,0,.12),t.box(s,.2,.2,.3,e,0,-.02,-.12),t.box(s,.21,.05,.31,n,0,-.02,-.1),t.box(s,.21,.05,.31,n,0,.06,-.14),t.box(s,.04,.04,.1,n,0,-.06,-.3);for(let r of[-1,1]){let a=t.pivot(s,.08*r,.1,.06,r<0?"wingL":"wingR"),o=t.mat("#e8f4ff");o.transparent=!0,o.opacity=.55,t.box(a,.3,.02,.14,o,.15*r,0,0)}t.box(s,.17,.05,.05,t.mat("#ff3a2a",!0),0,.03,.2)}else if(i==="bat"){let e=t.mat("#4a3a52"),n=t.mat("#6b5878"),s=t.pivot(null,0,.2,0,"body");t.box(s,.2,.24,.2,e,0,0,0),t.box(s,.05,.08,.04,e,.06,.15,.02),t.box(s,.05,.08,.04,e,-.06,.15,.02),t.box(s,.04,.04,.02,t.mat("#ff5a4a",!0),.05,.05,.1),t.box(s,.04,.04,.02,t.mat("#ff5a4a",!0),-.05,.05,.1);for(let r of[-1,1]){let a=t.pivot(s,.1*r,.05,0,r<0?"wingL":"wingR");t.box(a,.4,.02,.24,n,.2*r,0,0)}}else if(i==="snake"){let e=t.mat("#5a9a3a"),n=t.mat("#3a6a2a");for(let s=0;s<6;s++){let r=t.pivot(null,0,.07,.3-s*.16,"seg"+s);t.box(r,.14-s*.012,.12-s*.01,.17,s%2?n:e,0,0,0)}t.box(t.p.seg0,.04,.03,.02,t.mat("#ffd040",!0),.05,.04,.08),t.box(t.p.seg0,.04,.03,.02,t.mat("#ffd040",!0),-.05,.04,.08)}else if(i==="marten"){let e=t.mat("#6b4428"),n=t.mat("#e8c890"),s=t.mat("#1c1a22"),r=t.pivot(null,0,.25,0,"body");t.box(r,.28,.24,.7,e,0,0,0),t.box(r,.22,.12,.2,n,0,-.04,.28);let a=t.pivot(r,0,.08,.42,"head");t.box(a,.24,.2,.26,e,0,0,0),t.box(a,.12,.1,.1,s,0,-.02,.15),t.box(a,.04,.04,.02,t.mat("#ffe060",!0),.07,.04,.13),t.box(a,.04,.04,.02,t.mat("#ffe060",!0),-.07,.04,.13),t.box(r,.12,.12,.4,e,0,.05,-.5);for(let o=0;o<4;o++){let l=t.pivot(r,o%2?.1:-.1,-.12,o<2?.22:-.22,"leg"+o);t.box(l,.08,.2,.08,s,0,-.1,0)}}else if(i==="spider"){let e=t.mat("#2a2030"),n=t.mat("#9a6bd0"),s=t.pivot(null,0,.25,0,"body");t.box(s,.42,.3,.46,e,0,0,-.1),t.box(s,.3,.24,.26,e,0,-.02,.24),t.box(s,.2,.05,.2,n,0,.16,-.1);for(let r of[-1,1])t.box(s,.05,.05,.02,t.mat("#ff3a6a",!0),.06*r,.04,.38);for(let r=0;r<4;r++)for(let a of[-1,1]){let o=t.pivot(s,.18*a,0,.2-r*.14,"leg"+r+a);t.box(o,.42,.04,.04,e,.2*a,.06,0),o.rotation.z=-.5*a}}else if(i==="hawklet"){let e=t.mat("#7d8794"),n=t.mat("#e0dcd4"),s=t.mat("#ffb000",!0),r=t.pivot(null,0,.25,0,"body");t.box(r,.26,.24,.5,e,0,0,0),t.box(r,.22,.14,.36,n,0,-.06,.02);let a=t.pivot(r,0,.12,.26,"head");t.box(a,.2,.18,.2,e,0,0,0),t.box(a,.06,.06,.1,t.mat("#3a3a3a"),0,-.02,.13),t.box(a,.21,.04,.04,s,0,.03,.08);for(let o of[-1,1]){let l=t.pivot(r,.13*o,.06,0,o<0?"wingL":"wingR");t.box(l,.55,.03,.3,e,.27*o,0,0)}t.box(r,.16,.03,.3,e,0,.03,-.38)}return t}function xd(i){let t=new Cr;if(i==="queen"){let e=t.mat("#4a2a14"),n=t.mat("#1e120c"),s=t.mat("#ffd040",!0),r=t.pivot(null,0,.9,0,"body");t.box(r,1.8,1.1,2.4,e,0,0,-.2),t.box(r,.06,1.12,2.4,n,0,.01,-.2),t.box(r,1.3,.8,.9,n,0,-.1,1.3),t.box(r,.12,.12,.8,n,.35,.1,1.9),t.box(r,.12,.12,.8,n,-.35,.1,1.9);for(let a=0;a<5;a++)t.box(r,.16,.3,.16,s,-.4+a*.2,.45,1.3);for(let a of[-1,1])t.box(r,.18,.14,.04,t.mat("#ff3a2a",!0),.35*a,.05,1.76);for(let a=0;a<3;a++)for(let o of[-1,1]){let l=t.pivot(r,.9*o,-.35,-.7+a*.7,"leg"+a+o);t.box(l,.9,.12,.12,n,.4*o,-.25,0),l.rotation.z=-.5*o}}else if(i==="owl"){let e=t.mat("#8a6a48"),n=t.mat("#c9b08a"),s=t.mat("#2a1e16"),r=t.mat("#ff9a20",!0),a=t.pivot(null,0,1,0,"body");t.box(a,1.3,1.6,1.1,e,0,0,0),t.box(a,1,1.1,.2,n,0,-.15,.5);let o=t.pivot(a,0,1.05,.05,"head");t.box(o,1.2,.9,1,e,0,0,0);for(let l of[-1,1])t.box(o,.36,.36,.06,n,.28*l,0,.5),t.box(o,.2,.2,.06,r,.28*l,0,.53),t.box(o,.08,.1,.06,s,.28*l,0,.56),t.box(o,.14,.3,.14,e,.45*l,.55,0);t.box(o,.12,.2,.14,t.mat("#3a3a3a"),0,-.2,.56);for(let l of[-1,1]){let c=t.pivot(a,.65*l,.4,0,l<0?"wingL":"wingR");t.box(c,1.4,.12,.9,e,.7*l,0,0),t.box(c,1.2,.13,.3,n,.7*l,0,-.3)}}else if(i==="worm"){let e=t.mat("#c87a6a"),n=t.mat("#a05a4a");for(let s=0;s<14;s++){let r=new an;t.root.add(r),t.p["seg"+s]=r;let a=s===0?1.4:1.25-s*.04;if(t.box(r,a,a,a,s%2?n:e,0,0,0),s===0){for(let o of[-1,1])t.box(r,.18,.18,.05,t.mat("#ffe060",!0),.35*o,.25,.71);t.box(r,.9,.3,.06,t.mat("#2a0a0a"),0,-.25,.71);for(let o=0;o<4;o++)t.box(r,.08,.14,.06,t.mat("#f4f1e8"),-.3+o*.2,-.12,.73)}}}else if(i==="hawk"){let e=t.mat("#5a6370"),n=t.mat("#e0dcd4"),s=t.mat("#ffb000",!0),r=t.mat("#ffd040",!0),a=t.pivot(null,0,1,0,"body");t.box(a,1,.9,1.9,e,0,0,0),t.box(a,.85,.55,1.3,n,0,-.25,.1);for(let l=0;l<4;l++)t.box(a,.86,.06,.1,t.mat("#8a7a6a"),0,-.25,-.3+l*.25);let o=t.pivot(a,0,.45,1,"head");t.box(o,.8,.7,.8,e,0,0,0),t.box(o,.25,.25,.4,t.mat("#3a3a3a"),0,-.1,.5),t.box(o,.82,.12,.12,s,0,.12,.35);for(let l=0;l<3;l++)t.box(o,.14,.22,.14,r,-.22+l*.22,.45,0);for(let l of[-1,1]){let c=t.pivot(a,.5*l,.25,0,l<0?"wingL":"wingR");t.box(c,2.4,.1,1.1,e,1.2*l,0,0);for(let h=0;h<4;h++)t.box(c,.5,.11,.18,n,(1.8+h*.05)*l,0,-.35+h*.25)}t.box(a,.6,.08,1,e,0,.1,-1.3)}return t}var B_={uniforms:{tDiffuse:{value:null},uVig:{value:.32},uWarm:{value:0},uHurt:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uVig; uniform float uWarm; uniform float uHurt; varying vec2 vUv;
  void main() {
    vec4 c = texture2D(tDiffuse, vUv);
    vec2 d = vUv - 0.5; float v = 1.0 - dot(d, d) * 2.2;
    c.rgb *= mix(1.0, clamp(v, 0.0, 1.0), uVig);
    float l = dot(c.rgb, vec3(0.299, 0.587, 0.114));
    c.rgb = mix(vec3(l), c.rgb, 1.08);                       // etwas kr\xE4ftigere Farben
    c.rgb *= vec3(1.0 + uWarm * 0.06, 1.0, 1.0 - uWarm * 0.06); // warmes Abendlicht
    c.rgb = mix(c.rgb, c.rgb * vec3(1.4, 0.45, 0.4), uHurt * (1.0 - v) * 1.4);
    gl_FragColor = c;
  }`};var z_=`
in vec4 aL;
in vec2 aS;
uniform float uTime;
out vec2 vUv;
flat out float vLayer;
out float vSky; out float vBlk; out float vAO; out float vShade;
flat out float vFlags;
out float vDist;
out vec3 vWPos;
void main() {
  vec3 p = position * (1.0 / 64.0);
  vec3 p0 = p;
  float fl = aS.y;
  float wind = mod(fl, 2.0);
  float leaf = step(3.5, fl);
  #ifdef WATER
    p.y += (sin(uTime * 1.6 + p.x * 0.9 + p.z * 0.6) * 0.04 + sin(uTime * 2.3 - p.z * 1.3) * 0.025) * step(0.5, fract(p0.y));
  #endif
  if (wind > 0.5) {
    float s = sin(uTime * 2.1 + p.x * 0.8 + p.z * 0.55) + sin(uTime * 3.3 + p.z * 1.1) * 0.4;
    p.x += s * 0.07 * uv.y; p.z += s * 0.05 * uv.y;
  }
  if (leaf > 0.5) {
    p.x += sin(uTime * 1.3 + p.y * 0.7 + p.z * 0.4) * 0.035;
    p.z += cos(uTime * 1.1 + p.x * 0.6) * 0.03;
  }
  vUv = uv; vLayer = aL.x; vSky = aL.y * (1.0 / 255.0); vBlk = aL.z * (1.0 / 255.0); vAO = aL.w * (1.0 / 255.0); vShade = aS.x * (1.0 / 255.0); vFlags = fl;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vDist = length(mv.xyz);
  vWPos = (modelMatrix * vec4(p, 1.0)).xyz;
  gl_Position = projectionMatrix * mv;
}`,H_=`
in vec4 aL;
out vec2 vUv; out float vLayer;
void main() { vUv = uv; vLayer = aL.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position * (1.0 / 64.0), 1.0); }`,V_=`
precision highp sampler2DArray;
uniform sampler2DArray uTex;
in vec2 vUv; in float vLayer;
layout(location = 0) out vec4 fragColor;
void main() { if (texture(uTex, vec3(vUv, vLayer)).a < 0.5) discard; fragColor = vec4(1.0); }`,G_=`
precision highp sampler2DArray;
uniform sampler2DArray uTex;
uniform vec3 uSkyCol; uniform vec3 uAmb; uniform vec3 uTorch; uniform vec3 uFogCol;
uniform float uFogFar; uniform float uTime; uniform float uUnder; uniform float uFlash;
layout(location = 0) out vec4 fragColor;
uniform sampler2D uShadowMap; uniform mat4 uShadowM; uniform float uShadowOn; uniform vec3 uSunDirW;
in vec2 vUv;
flat in float vLayer;
in float vSky; in float vBlk; in float vAO; in float vShade;
flat in float vFlags;
in float vDist;
in vec3 vWPos;
float h21(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y); }
void main() {
  vec4 t = texture(uTex, vec3(vUv, vLayer));
  #ifdef WATER
    vec2 wuv = vWPos.xz * 0.5 + vec2(uTime * 0.05, uTime * 0.03);
    vec4 t2 = texture(uTex, vec3(fract(wuv), vLayer));
    t.rgb = mix(t.rgb, t2.rgb, 0.5);
  #else
    if (t.a < 0.5) discard;
  #endif
  vec3 albedo = t.rgb;
  #ifndef WATER
    // gro\xDFfl\xE4chige Farbvariation, damit sich Gras, Sand und Fels nicht sichtbar wiederholen
    vec2 mp = vWPos.xz * 0.045 + vec2(vWPos.y * 0.02);
    albedo *= 0.9 + 0.2 * vnoise(mp + vnoise(mp * 2.7) * 0.8);
  #endif
  // Sonnenschatten aus der Schattenkarte (4 Proben, weiche Kanten)
  float sunVis = 1.0;
  if (uShadowOn > 0.01 && vSky > 0.3) {
    vec3 N = normalize(cross(dFdx(vWPos), dFdy(vWPos)));
    vec4 sh = uShadowM * vec4(vWPos + N * 0.06 + uSunDirW * 0.04, 1.0);
    vec3 sc = sh.xyz / sh.w;
    if (sc.x > 0.0 && sc.x < 1.0 && sc.y > 0.0 && sc.y < 1.0 && sc.z < 1.0) {
      float s = 0.0;
      for (int i = 0; i < 4; i++) {
        vec2 o = vec2(float(i % 2) - 0.5, float(i / 2) - 0.5) * (1.2 / 1024.0);
        s += step(sc.z - 0.0006, texture(uShadowMap, sc.xy + o).r);
      }
      s *= 0.25;
      float ndl = dot(N, uSunDirW);
      float facing = mod(floor(vFlags / 1.0), 2.0) > 0.5 ? 1.0 : smoothstep(-0.05, 0.2, ndl);
      float edge = smoothstep(0.0, 0.08, min(min(sc.x, 1.0 - sc.x), min(sc.y, 1.0 - sc.y)));
      sunVis = mix(1.0, min(s, facing), edge);
    }
  }
  float sky = pow(vSky, 1.6) * (1.0 - uShadowOn * 0.5 * (1.0 - sunVis));
  float blk = pow(vBlk, 2.1) * 1.15;
  vec3 light = uSkyCol * sky + uTorch * blk + uAmb * (0.35 + 0.65 * sky) + vec3(uFlash) * sky;
  light *= vAO * vShade;
  vec3 col = albedo * light;
  float glow = mod(floor(vFlags / 2.0), 2.0);
  if (glow > 0.5) {
    float lum = max(albedo.r, max(albedo.g, albedo.b));
    col += albedo * 2.2 * smoothstep(0.42, 0.95, lum);
  }
  float alpha = 1.0;
  #ifdef WATER
    float fres = clamp(1.0 - abs(normalize(cameraPosition - vWPos).y), 0.0, 1.0);
    // Himmel spiegelt sich bei flachem Blickwinkel, Sonnenglitzern auf den Wellen
    col = mix(col, uFogCol * (0.35 + 0.5 * sky), pow(fres, 3.0) * 0.55 * sky);
    float spark = pow(max(0.0, sin(vWPos.x * 7.3 + uTime * 1.7 + sin(vWPos.z * 1.3)) * sin(vWPos.z * 6.1 - uTime * 1.3 + sin(vWPos.x * 1.7))), 60.0);
    col += uSkyCol * spark * 0.28 * sky * (1.0 - smoothstep(10.0, 40.0, vDist));
    alpha = 0.7 + pow(fres, 2.0) * 0.25;
  #endif
  float fd = vDist / uFogFar;
  float fog = clamp((fd - 0.5) / 0.5, 0.0, 1.0);
  fog = fog * fog * (3.0 - 2.0 * fog) + fd * 0.05;
  fog = clamp(fog, 0.0, 1.0);
  vec3 fogCol = uFogCol;
  if (uUnder > 0.5) { fog = clamp(vDist / 18.0, 0.0, 1.0); fogCol = vec3(0.05, 0.16, 0.3) * (0.3 + uSkyCol.g); }
  col = mix(col, fogCol, fog);
  fragColor = vec4(col, alpha);
}`,W_=`
out vec3 vDir;
void main() { vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`,X_=`
uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uSunDir; uniform vec3 uSunCol; uniform float uNight; uniform float uTime;
layout(location = 0) out vec4 fragColor;
in vec3 vDir;
float h(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
void main() {
  vec3 d = normalize(vDir);
  float y = max(d.y, -0.2);
  vec3 col = mix(uHorizon, uZenith, pow(clamp(y, 0.0, 1.0), 0.55));
  if (d.y < 0.0) col = mix(uHorizon, uHorizon * 0.6, clamp(-d.y * 4.0, 0.0, 1.0));
  float sd = dot(d, uSunDir);
  col += uSunCol * pow(max(sd, 0.0), 8.0) * 0.35;
  col += uSunCol * smoothstep(0.9975, 0.999, sd) * 6.0;
  float md = dot(d, -uSunDir);
  col += vec3(0.85, 0.9, 1.0) * smoothstep(0.9988, 0.9993, md) * 1.6 * uNight;
  col += vec3(0.5, 0.6, 0.9) * pow(max(md, 0.0), 30.0) * 0.12 * uNight;
  if (uNight > 0.01 && d.y > 0.0) {
    vec3 g = floor(d * 220.0);
    float s = h(g);
    if (s > 0.9975) col += vec3(1.0, 0.96, 0.9) * uNight * uNight * uNight * (0.6 + 0.4 * sin(uTime * 2.0 + s * 300.0)) * clamp(d.y * 3.0, 0.0, 1.0) * 1.4;
  }
  fragColor = vec4(col, 1.0);
}`,$t={renderer:null,scene:null,camera:null,composer:null,bloom:null,matOp:null,matCut:null,matWat:null,sky:null,clouds:null,sections:new Map,spiral:[],rd:112,uniforms:null,hemi:null,sun:null,buildBudget:3,init(i){let t=this.renderer=new $l({canvas:i,antialias:!1,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio,1)*(opts.res3||1)),t.setSize(innerWidth,innerHeight,!1),t.toneMapping=ws,t.toneMappingExposure=1,t.outputColorSpace=Oe,this.scene=new vs,this.camera=new bi(opts.fov3||72,innerWidth/innerHeight,.05,900);let{data:e,count:n}=ud(),s=new ys(e,32,32,n);s.format=Bi,s.type=mi,s.magFilter=be,s.minFilter=Es,s.generateMipmaps=!0,s.colorSpace=Oe,s.anisotropy=4,s.needsUpdate=!0,this.atlas=s,this.uniforms={uTex:{value:s},uTime:{value:0},uSkyCol:{value:new At(1,1,1)},uAmb:{value:new At(.1,.1,.12)},uTorch:{value:new At(1.3,.82,.45)},uFogCol:{value:new At(.6,.75,.9)},uFogFar:{value:100},uUnder:{value:0},uFlash:{value:0},uShadowMap:{value:null},uShadowM:{value:new he},uShadowOn:{value:0},uSunDirW:{value:new k(0,1,0)}};let r=1024;this.shadowRT=new ke(r,r,{depthBuffer:!0}),this.shadowRT.depthTexture=new cn(r,r,ki),this.shadowRT.depthTexture.minFilter=this.shadowRT.depthTexture.magFilter=be,this.uniforms.uShadowMap.value=this.shadowRT.depthTexture,this.shadowCam=new Bn(-44,44,44,-44,.5,200),this.shadowCam.layers.set(1),this.depthMat=new He({glslVersion:Rs,vertexShader:H_,fragmentShader:V_,uniforms:{uTex:{value:s}},side:Ye}),this.shadowFrame=0;let a=(o,l)=>new He(Object.assign({glslVersion:Rs,vertexShader:z_,fragmentShader:G_,uniforms:this.uniforms,defines:o},l));this.matOp=a({},{}),this.matCut=a({},{side:Ye}),this.matWat=a({WATER:1},{transparent:!0,depthWrite:!1,side:Ye}),this.skyU={uZenith:{value:new At},uHorizon:{value:new At},uSunDir:{value:new k(0,1,0)},uSunCol:{value:new At(1,.9,.7)},uNight:{value:0},uTime:{value:0}},this.sky=new ye(new ha(500,32,16),new He({glslVersion:Rs,vertexShader:W_,fragmentShader:X_,uniforms:this.skyU,side:oi,depthWrite:!1})),this.sky.renderOrder=-10,this.sky.frustumCulled=!1,this.scene.add(this.sky),this.buildClouds(),this.hemi=new Ms(13624575,4864554,1.2),this.scene.add(this.hemi),this.sun=new Ss(16773336,1.8),this.scene.add(this.sun),this.scene.add(this.sun.target),this.composer=new sc(t,new ke(innerWidth,innerHeight,{type:Ke})),this.composer.addPass(new rc(this.scene,this.camera)),this.bloom=new Sr(new Ot(innerWidth,innerHeight),.38,.45,1.05),this.composer.addPass(this.bloom),this.grade=new Mr(B_),this.composer.addPass(this.grade),this.composer.addPass(new ac),this.applyOpts(),addEventListener("resize",()=>this.resize())},applyOpts(){this.rd=opts.rd3||96,this.uniforms.uFogFar.value=this.rd*.92,this.camera.far=Math.max(600,this.rd*3),this.camera.fov=opts.fov3||72,this.camera.updateProjectionMatrix(),this.bloom.enabled=opts.bloom3!==!1,this.applyScale();let i=Math.ceil(this.rd/Ie)+1;this.spiral=[];for(let t=-i;t<=i;t++)for(let e=-i;e<=i;e++)e*e+t*t<=i*i&&this.spiral.push([e,t,e*e+t*t]);this.spiral.sort((t,e)=>t[2]-e[2])},dynScale:1,applyScale(){this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1)*(opts.res3||1)*this.dynScale),this.resize()},_ft:16,_ftN:0,autoScale(i){if(opts.auto3===!1){this.dynScale!==1&&(this.dynScale=1,this.applyScale());return}if(i>80||(this._ft+=(i-this._ft)*.05,++this._ftN<45))return;let t=this.dynScale;this._ft>21?t=Math.max(.5,this.dynScale-.1):this._ft<13.5&&this.dynScale<1&&(t=Math.min(1,this.dynScale+.05)),t!==this.dynScale?(this.dynScale=t,this.applyScale(),this._ftN=0):this._ftN=30},resize(){this.renderer&&(this.renderer.setSize(innerWidth,innerHeight,!1),this.composer.setSize(innerWidth,innerHeight),this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix())},buildClouds(){let i=new ze(1,1,1),t=[],e=64,n=12;for(let o=0;o<e;o++)for(let l=0;l<e;l++)Math.sin(l*.37)*Math.cos(o*.29)+Math.sin((l+o)*.13)*.8+Math.cos(l*.11-o*.21)*.6>.9&&t.push([l,o]);let s=new Ei({color:16777215,fog:!1}),r=new ln(i,s,t.length),a=new he;t.forEach(([o,l],c)=>{a.makeScale(n,2.5,n),a.setPosition((o-e/2)*n,0,(l-e/2)*n),r.setMatrixAt(c,a)}),r.frustumCulled=!1,this.clouds=r,this.cloudSpan=e*n,this.scene.add(r)},clearSections(){for(let i of this.sections.values())this.disposeSection(i);this.sections.clear()},disposeSection(i){for(let t of i.meshes)this.scene.remove(t),t.geometry.dispose();i.meshes=[]},makeMesh(i,t,e,n,s){let r=new pi;r.setAttribute("position",new ei(i.pos,4)),r.setAttribute("uv",new ei(i.uv,2,!0)),r.setAttribute("aL",new ei(i.aL,4)),r.setAttribute("aS",new ei(i.aS,2)),r.setIndex(new ei(i.idx,1)),r.boundingSphere=new on(new k(e+Ie/2,n+Ie/2,s+Ie/2),Ie*.9);let a=new ye(r,t);return a.matrixAutoUpdate=!1,t!==this.matWat&&a.layers.enable(1),this.scene.add(a),a},buildKey(i){let t=i%Ki,e=(i-t)/Ki,n=e%Zi,s=(e-n)/Zi,r=this.sections.get(i);r?this.disposeSection(r):(r={meshes:[]},this.sections.set(i,r));let a=pd(n,t,s),o=n*Ie,l=t*Ie,c=s*Ie;if(a.op&&r.meshes.push(this.makeMesh(a.op,this.matOp,o,l,c)),a.cut&&r.meshes.push(this.makeMesh(a.cut,this.matCut,o,l,c)),a.wat){let h=this.makeMesh(a.wat,this.matWat,o,l,c);h.renderOrder=2,r.meshes.push(h)}r.cx=n,r.cz=s},updateChunks(i,t,e){let n=Math.floor(i/Ie),s=Math.floor(t/Ie),r=performance.now(),a=e?1e9:this.buildBudget,o=Math.ceil(this.rd/Ie)+1;if(Y.dirty.size)for(let l of Y.dirty){let c=l%Ki,h=(l-c)/Ki,u=h%Zi,f=(h-u)/Zi;if(Math.abs(u-n)>o||Math.abs(f-s)>o){Y.dirty.delete(l),this.sections.has(l)&&(this.disposeSection(this.sections.get(l)),this.sections.delete(l));continue}if(!this.sections.has(l)){Y.dirty.delete(l);continue}if(this.buildKey(l),Y.dirty.delete(l),performance.now()-r>a*1.5)break}for(let[l,c]of this.spiral){let h=n+l,u=s+c;if(h<0||u<0||h>=Zi||u>=ic)continue;let f=!1;for(let m=0;m<Ki;m++){let g=(u*Zi+h)*Ki+m;if(!this.sections.has(g)&&(this.buildKey(g),performance.now()-r>a)){f=!0;break}}if(f)break}if((this._gc=(this._gc||0)+1)%60===0)for(let[l,c]of this.sections)(Math.abs(c.cx-n)>o+1||Math.abs(c.cz-s)>o+1)&&(this.disposeSection(c),this.sections.delete(l))},pendingNear(i,t){let e=Math.floor(i/Ie),n=Math.floor(t/Ie),s=0,r=0;for(let[a,o,l]of this.spiral){if(l>9)break;let c=e+a,h=n+o;c<0||h<0||c>=Zi||h>=ic||(r++,this.sections.has((h*Zi+c)*Ki)||s++)}return r?1-s/r:1},setTime(i,t,e){let n=(i-.25)*Math.PI*2,s=new k(Math.cos(n),Math.sin(n),.35).normalize(),r=Ca.clamp(s.y*3+.25,0,1),a=Ca.clamp(1-Math.abs(s.y)*4,0,1)*(s.y>-.3?1:0),o=1-t*.55,l=new At().setRGB(.02,.03,.09).lerp(new At(.22,.48,.92),r),c=new At().setRGB(.05,.06,.14).lerp(new At(.72,.84,.96),r).lerp(new At(1,.55,.3),a*.7),h=new At(.45,.48,.52).multiplyScalar(.2+r*.8);l.lerp(h,t*.8),c.lerp(h,t*.8),this.skyU.uZenith.value.copy(l),this.skyU.uHorizon.value.copy(c),this.skyU.uSunDir.value.copy(s),this.skyU.uNight.value=1-r,this.skyU.uSunCol.value.setRGB(1,.85-a*.3,.6-a*.35).multiplyScalar(1-t*.8);let u=new At().setRGB(.1,.12,.24).lerp(new At(1.06,1,.92),r).lerp(new At(1.1,.7,.5),a*.5);return u.multiplyScalar(o),this.uniforms.uSkyCol.value.copy(u),this.uniforms.uAmb.value.setRGB(.055,.06,.085).multiplyScalar(1+r*1.5),this.uniforms.uFogCol.value.copy(c).lerp(l,.18),this.hemi.intensity=.3+r*.8*o,this.hemi.color.copy(u),this.sun.intensity=r*1.3*o,this.sun.position.copy(e).addScaledVector(s,50),this.sun.target.position.copy(e),this.sky.position.copy(e),this.grade&&(this.grade.uniforms.uWarm.value=a),this.shadowStrength=Ca.clamp(s.y*4,0,1)*(1-t*.9),{day:r,sd:s}},_sv:new k,_sp:new k,_bias:new he().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),renderShadows(i){let t=this.skyU.uSunDir.value,e=opts.shadows3===!0&&t.y>.06?this.shadowStrength:0;if(this.uniforms.uShadowOn.value=e,wn.on=e,wn.x=t.x,wn.y=t.y,wn.z=t.z,e<=.01)return;let n=!this._lastSC||this._lastSC.distanceToSquared(i)>9;if(this.shadowFrame++%4&&!n)return;let s=this.shadowCam,r=88/1024;this.uniforms.uSunDirW.value.copy(t);let a=Math.max(t.y,.2),o=Math.min(160,(Xt+2-i.y)/a+4);s.near=.5,s.far=o+36/a,s._far!==s.far&&(s._far=s.far,s.updateProjectionMatrix()),s.position.copy(i).addScaledVector(t,o),s.lookAt(i),s.updateMatrixWorld();let l=this._sp.copy(i).applyMatrix4(s.matrixWorldInverse),c=l.x-Math.round(l.x/r)*r,h=l.y-Math.round(l.y/r)*r,u=this._sv.set(1,0,0).applyQuaternion(s.quaternion);s.position.addScaledVector(u,c);let f=new k(0,1,0).applyQuaternion(s.quaternion);s.position.addScaledVector(f,h),s.updateMatrixWorld(),this.uniforms.uShadowM.value.copy(this._bias).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse);let m=this.renderer,g=m.getRenderTarget();this.scene.overrideMaterial=this.depthMat,m.setRenderTarget(this.shadowRT),m.clear(),m.render(this.scene,s),m.setRenderTarget(g),this.scene.overrideMaterial=null,this._lastSC=(this._lastSC||new k).copy(i)},render(i,t){this.uniforms.uTime.value+=i,this.skyU.uTime.value=this.uniforms.uTime.value;let e=this.uniforms.uTime.value,n=.95+Math.sin(e*9.1)*.02+Math.sin(e*23.7)*.015+Math.sin(e*4.3)*.015;if(this.uniforms.uTorch.value.setRGB(1.3*n,.82*n,.45*n),this.clouds){let s=this.uniforms.uTime.value*1.2%192-96;this.clouds.position.set(ct/2+s,132,kt/2),this.clouds.material.color.copy(this.skyU.uHorizon.value).lerp(this.uniforms.uSkyCol.value,.5).multiplyScalar(.92)}this.renderShadows(t),this.composer.render()}};var R={P:null,enemies:[],drops:[],projs:[],boss:null,npc:null,time:.3,day:1,frame:0,playTime:0,kills:0,bosses:{queen:0,owl:0,worm:0,hawk:0},stats:{},quest:0,questFlash:0,toasts:[],texts:[],title:null,won:!1,winShown:!1,winAck:!1,shake:0,sleepT:0,flash:0,scene:null};function Ji(i,t,e){for(let n of i)if(n&&n.id===t&&n.n<999){let s=Math.min(e,999-n.n);if(n.n+=s,e-=s,!e)return 0}for(let n=0;n<i.length;n++)if(!i[n]){let s=Math.min(e,999);if(i[n]={id:t,n:s},e-=s,!e)return 0}return e}function Ha(i,t){return i.some(e=>!e||e.id===t&&e.n<999)}function Tn(i,t){let e=0;for(let n of i)n&&n.id===t&&(e+=n.n);return e}function Va(i,t,e){for(let n=i.length-1;n>=0&&e>0;n--){let s=i[n];if(s&&s.id===t){let r=Math.min(e,s.n);s.n-=r,e-=r,s.n||(i[n]=null)}}}function Ee(i,t){R.stats[i]=(R.stats[i]||0)+(t??1)}function vd(i,t){R.stats[i]>=t||(R.stats[i]=t)}function Kt(i,t){R.toasts.unshift({s:i,col:t||"#f3e3c3",t:240}),R.toasts.length>5&&(R.toasts.length=5)}function hn(i,t,e){R.title={s:i,sub:t,col:e||"#ffe08a",t:260}}function Di(i,t,e,n,s,r){R.texts.push({x:i,y:t,z:e,s:String(n),col:s||"#fff",life:60,big:!!r,vy:.9+Math.random()*.3})}function $i(i){R.shake=Math.max(R.shake,i)}var yd=1600,we={mesh:null,list:[],dummy:new Be,col:new At,init(i){let t=new Li({color:16777215});this.mesh=new ln(new ze(1,1,1),t,yd),this.mesh.instanceMatrix.setUsage(oh),this.mesh.setColorAt(0,new At(1,1,1)),this.mesh.frustumCulled=!1,this.mesh.count=0,i.add(this.mesh),this.list=[]},add(i,t,e,n,s,r,a,o,l,c){this.list.length>=yd&&this.list.shift(),this.list.push(Object.assign({x:i,y:t,z:e,vx:n,vy:s,vz:r,col:new At(a),size:o,life:l,max:l,grav:9,glow:!1,drag:.98,spin:Math.random()*6},c))},burst(i,t,e,n,s,r,a){for(let o=0;o<s;o++)this.add(i,t,e,(Math.random()-.5)*r,Math.random()*r*.8+.5,(Math.random()-.5)*r,n,.05+Math.random()*.05,30+Math.random()*30,a)},update(i){let t=this.list;for(let r of t){r.vy-=r.grav*i,r.vx*=r.drag,r.vz*=r.drag,r.vy*=r.drag;let a=r.x+r.vx*i,o=r.y+r.vy*i,l=r.z+r.vz*i;r.grav>0&&Y.solidAt(Math.floor(a),Math.floor(o),Math.floor(l))?(r.vy*=-.3,r.vx*=.6,r.vz*=.6):(r.x=a,r.y=o,r.z=l),r.life--,r.spin+=i*4}this.list=t.filter(r=>r.life>0);let e=this.mesh,n=this.dummy,s=0;for(let r of this.list){let a=Math.min(1,r.life/12);n.position.set(r.x,r.y,r.z),n.rotation.set(r.spin,r.spin*.7,0),n.scale.setScalar(r.size*a),n.updateMatrix(),e.setMatrixAt(s,n.matrix);let o=Y.light(Math.floor(r.x),Math.floor(r.y),Math.floor(r.z)),l=r.glow?2.5:Math.max(.15,Math.max((o>>4)/15,(o&15)/15));this.col.copy(r.col).multiplyScalar(l),e.setColorAt(s,this.col),s++}e.count=s,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)}};var Qi=.001;function ji(i,t,e,n,s,r,a){for(let o=Math.floor(t);o<=Math.floor(s-Qi);o++)for(let l=Math.floor(e);l<=Math.floor(r-Qi);l++)for(let c=Math.floor(i);c<=Math.floor(n-Qi);c++){let h=Y.get(c,o,l);if(Pe[h]&&!(h===PLATFORM&&(a==null||a<o+1-.05)))return!0}return!1}function Ns(i,t,e,n){return!ji(t-i.hw,e,n-i.hw,t+i.hw,e+i.h,n+i.hw,null)}function En(i,t){let e=i.onGround;i.onGround=!1,i.hitX=!1,i.hitZ=!1,i.hitY=!1;let n=i.vx*t,s=i.vy*t,r=i.vz*t,a=Math.max(1,Math.ceil(Math.max(Math.abs(n),Math.abs(s),Math.abs(r))/.3));n/=a,s/=a,r/=a;for(let o=0;o<a;o++){if(s){let l=i.y+s;if(ji(i.x-i.hw,l,i.z-i.hw,i.x+i.hw,l+i.h,i.z+i.hw,s<0?i.y:null)){if(s<0){for(i.y=Math.floor(l)+1+Qi;ji(i.x-i.hw,i.y,i.z-i.hw,i.x+i.hw,i.y+i.h,i.z+i.hw,i.y+.1)&&i.y<l+2;)i.y=Math.floor(i.y)+1+Qi;i.onGround=!0}else i.y=Math.ceil(l+i.h)-1-i.h-Qi;i.vy=0,s=0,i.hitY=!0}else i.y=l}if(n){let l=i.x+n;ji(l-i.hw,i.y,i.z-i.hw,l+i.hw,i.y+i.h,i.z+i.hw,null)?i.stepUp&&(e||i.onGround)&&!ji(l-i.hw,i.y+1.02,i.z-i.hw,l+i.hw,i.y+1.02+i.h,i.z+i.hw,null)&&ji(l-i.hw,i.y,i.z-i.hw,l+i.hw,i.y+1,i.z+i.hw,null)?(i.y=Math.floor(i.y)+1+Qi,i.x=l,i.stepAnim=(i.stepAnim||0)+1):(i.x=n>0?Math.floor(l+i.hw)-i.hw-Qi:Math.ceil(l-i.hw)+i.hw+Qi,i.vx=0,n=0,i.hitX=!0):i.x=l}if(r){let l=i.z+r;ji(i.x-i.hw,i.y,l-i.hw,i.x+i.hw,i.y+i.h,l+i.hw,null)?i.stepUp&&(e||i.onGround)&&!ji(i.x-i.hw,i.y+1.02,l-i.hw,i.x+i.hw,i.y+1.02+i.h,l+i.hw,null)&&ji(i.x-i.hw,i.y,l-i.hw,i.x+i.hw,i.y+1,l+i.hw,null)?(i.y=Math.floor(i.y)+1+Qi,i.z=l,i.stepAnim=(i.stepAnim||0)+1):(i.z=r>0?Math.floor(l+i.hw)-i.hw-Qi:Math.ceil(l-i.hw)+i.hw+Qi,i.vz=0,r=0,i.hitZ=!0):i.z=l}}!i.onGround&&i.vy<=0&&ji(i.x-i.hw,i.y-.03,i.z-i.hw,i.x+i.hw,i.y,i.z+i.hw,i.y)&&(i.onGround=!0),i.y<-10&&(i.y=80,i.vy=0)}function Md(i){return Y.get(Math.floor(i.x),Math.floor(i.y+i.h*.4),Math.floor(i.z))===28}function Sd(i,t,e){return Y.get(Math.floor(i),Math.floor(t),Math.floor(e))===28}var Ps=24680,q_=1,Rt={ws:null,on:!1,isHost:!1,id:0,peers:new Map,chat:[],ips:[],port:Ps,applying:!1,outBlocks:[],pending:[],ready:!1,handlers:{},sendT:0,last:"",connect(i,t,e){return new Promise((n,s)=>{let r;try{r=new WebSocket(i)}catch{s(new Error("Ung\xFCltige Adresse"));return}let a=!1,o=c=>{a||(a=!0,s(new Error(c)))},l=setTimeout(()=>{o("Keine Antwort vom Host.");try{r.close()}catch{}},8e3);r.onopen=()=>r.send(JSON.stringify({t:"hello",proto:q_,name:t,host:!!e})),r.onerror=()=>o("Verbindung fehlgeschlagen."),r.onclose=()=>{clearTimeout(l),o("Verbindung geschlossen."),this.ws===r&&this.closed()},r.onmessage=c=>{let h;try{h=JSON.parse(c.data)}catch{return}if(h.t==="error"){clearTimeout(l),o(h.msg);return}if(h.t==="welcome"&&!a){a=!0,clearTimeout(l),this.ws=r,this.on=!0,this.isHost=!!h.host,this.dedicated=!!h.dedicated,this.server=h.server||"",this.id=h.id,this.name=t,this.ready=this.isHost,this.peers.clear(),this.chat=[],this.pending=[],this.outBlocks=[],n(h);return}this.receive(h)}})},send(i){this.ws&&this.ws.readyState===1&&this.ws.send(JSON.stringify(i))},close(){let i=this.ws;if(this.ws=null,i)try{i.close()}catch{}this.closed(!0)},closed(i){let t=this.on;this.on=!1,this.ready=!1;for(let e of this.peers.values())this.removePeer(e);this.peers.clear(),t&&!i&&this.handlers.lost&&this.handlers.lost()},receive(i){if(i.t==="world"){this.handlers.world&&this.handlers.world(i);return}if(i.t==="need-world"){this.isHost&&this.handlers.needWorld&&this.handlers.needWorld(i);return}if(i.t==="hostgone"){Kt(this.dedicated?"Der Server wurde beendet.":"Der Host hat die Welt geschlossen.","#ff9c7a");return}if(!this.ready){this.pending.push(i);return}this.apply(i)},flushPending(){let i=this.pending;this.pending=[];for(let t of i)this.apply(t)},apply(i){switch(i.t){case"roster":for(let t of i.list)this.peer(t.id,t.name);break;case"join":this.peer(i.id,i.name),this.say(null,i.name+" ist der Welt beigetreten.","#9ee07a"),Snd.play("bird");break;case"left":{let t=this.peers.get(i.id);t&&(this.removePeer(t),this.peers.delete(i.id)),this.say(null,(i.name||"Ein Specht")+" hat die Welt verlassen.","#ffb070");break}case"p":{let t=this.peer(i.from);t.tgt=i.s,t.seen=performance.now(),t.cur||(t.cur=i.s.slice());break}case"b":this.applyBlocks(i.l);break;case"chat":{let t=this.peers.get(i.from);this.say(t?t.name:"?",i.msg),Snd.play("ui");break}case"time":this.isHost||(R.time=i.time,R.day=i.day,this.handlers.weather&&this.handlers.weather(i.rain));break;case"peck":{let t=this.peers.get(i.from);t&&(t.peckT=6);break}}},peer(i,t){let e=this.peers.get(i);return e||(e={id:i,name:t||"Specht",cur:null,tgt:null,P:null,armor:-1,beak:-1,peckT:0,seen:performance.now()},this.peers.set(i,e)),t&&(e.name=t),e},removePeer(i){i.P&&i.P.model&&(R.scene.remove(i.P.model.root),i.P.model.dispose()),i.P&&i.P.tongueMesh&&R.scene.remove(i.P.tongueMesh)},queueBlock(i,t,e,n){this.on&&!this.applying&&this.outBlocks.push(i,t,e,n)},queueCells(i,t){if(this.on)for(let e of i)this.outBlocks.push(e[0],e[1],e[2],t)},applyBlocks(i){let t=i.length/4;if(this.applying=!0,t<=12)for(let e=0;e<i.length;e+=4)Y.set(i[e],i[e+1],i[e+2],i[e+3]);else{let e=1e9,n=1e9,s=1e9,r=-1e9,a=-1e9,o=-1e9;for(let l=0;l<i.length;l+=4){let c=i[l],h=i[l+1],u=i[l+2];Y.inside(c,h,u)&&(Y.b[Y.idx(c,h,u)]=i[l+3],e=Math.min(e,c),r=Math.max(r,c),n=Math.min(n,h),a=Math.max(a,h),s=Math.min(s,u),o=Math.max(o,u))}if(r>=e){let l=e+r>>1,c=s+o>>1;Y.relight(l,n+6,c);for(let h=n-1;h<=a+8;h+=8)for(let u=s-8;u<=o+8;u+=8)for(let f=e-8;f<=r+8;f+=8)Y.markDirty(f,h,u);this.handlers.mapAround&&this.handlers.mapAround(l,c)}}this.applying=!1},say(i,t,e){this.chat.push({name:i,msg:String(t).slice(0,120),col:e,t:performance.now()}),this.chat.length>40&&this.chat.shift()},sendChat(i){i=i.trim(),i&&(this.send({t:"chat",msg:i}),this.say(this.name,i,"#ffe08a"))},tick(i,t){if(this.on){if(++this.sendT>=4&&this.ready){this.sendT=0;let e=(i.cling?1:0)|(i.onGround?2:0)|(i.swim?4:0)|(i.gliding?8:0)|(i.dead?16:0)|(i.flapT>0?64:0),n=[+i.x.toFixed(2),+i.y.toFixed(2),+i.z.toFixed(2),+i.yaw.toFixed(2),e,+i.vy.toFixed(1),i.armor,i.beak],s=n.join(",");(s!==this.last||(this.idle=(this.idle||0)+1)>15)&&(this.last=s,this.idle=0,this.send({t:"p",s:n}))}i.peckT>0&&!this.pk&&this.send({t:"peck"}),this.pk=i.peckT>0,this.outBlocks.length&&(this.send({t:"b",l:this.outBlocks}),this.outBlocks=[]),this.isHost&&R.frame%120===0&&this.handlers.timeMsg&&this.send(this.handlers.timeMsg());for(let e of this.peers.values()){if(!e.tgt)continue;e.P||(e.P={x:e.tgt[0],y:e.tgt[1],z:e.tgt[2],vx:0,vy:0,vz:0,yaw:e.tgt[3],hopT:0,flapT:0,peckT:0,iframes:0});let n=e.P,s=e.tgt;if(e.armor!==s[6]||e.beak!==s[7]||!n.model){n.model&&(R.scene.remove(n.model.root),n.model.dispose()),e.armor=s[6],e.beak=s[7];let c=ARMORS[e.armor]||ARMORS[0],h=BEAKS[e.beak]||BEAKS[0];n.model=Ir(e.armor?mixHex("#1c1a22",c.col,.5):null,h.col),R.scene.add(n.model.root)}let r=n.x,a=n.z,l=Math.hypot(s[0]-n.x,s[1]-n.y,s[2]-n.z)>8?1:.25;n.x+=(s[0]-n.x)*l,n.y+=(s[1]-n.y)*l,n.z+=(s[2]-n.z)*l,n.vx=(n.x-r)/t,n.vz=(n.z-a)/t,n.vy=s[5],n.yaw=s[3],n.cling=s[4]&1?{}:null,n.onGround=!!(s[4]&2),n.swim=!!(s[4]&4),n.gliding=!!(s[4]&8),n.dead=!!(s[4]&16),n.flapT=s[4]&64?n.flapT>1?n.flapT-1:14:0,n.onGround&&Math.hypot(n.vx,n.vz)>.5?n.hopT++:n.hopT=0,n.peckT=e.peckT>0?e.peckT--:0,Ga(n,t,!0),n.model.root.visible=n.model.root.visible&&performance.now()-e.seen<6e3}}}};function Y_(i,t,e){return new Promise(n=>{let s=null,r=!1,a=l=>{if(!r){if(r=!0,clearTimeout(o),s){s.onopen=s.onmessage=s.onerror=s.onclose=null;try{s.close()}catch{}}n(l)}},o=setTimeout(()=>a(null),e);try{s=new WebSocket("ws://"+i+":"+t)}catch{a(null);return}s.onopen=()=>{try{s.send(JSON.stringify({t:"ping"}))}catch{a(null)}},s.onmessage=l=>{let c=null;try{c=JSON.parse(l.data)}catch{}a(c&&c.t==="pong"?{host:i,name:c.name||"",players:c.players||0,max:c.max||8,open:!!c.open,proto:c.proto,dedicated:!!c.dedicated}:null)},s.onerror=s.onclose=()=>a(null)})}function K_(i){let t=[];for(let e of i||[]){let n=/^(\d+\.\d+\.\d+)\.\d+$/.exec(e);n&&n[1]!=="127.0.0"&&!t.includes(n[1])&&t.push(n[1])}return t}var qn={busy:!1,found:[],progress:0,run:0,async start(i,t=Ps){let e=++this.run;this.busy=!0,this.found=[],this.progress=0;let n=K_(i);n.length||(n=["192.168.178","192.168.0","192.168.1","192.168.2"]),n=n.slice(0,4);let s=new Set(i||[]),r=[];for(let c of n)for(let h=1;h<255;h++)r.push(c+"."+h);r.unshift("127.0.0.1");let a=0,o=0,l=async()=>{for(;a<r.length&&e===this.run;){let c=r[a++],h=await Y_(c,t,c==="127.0.0.1"?800:1600);if(o++,this.progress=o/r.length,h&&e===this.run&&h.open){if(s.has(c)&&this.found.some(u=>u.host==="127.0.0.1"))continue;c==="127.0.0.1"&&(h.local=!0),this.found.push(h)}}};await Promise.all(Array.from({length:48},l)),e===this.run&&(this.busy=!1,this.progress=1)},stop(){this.run++,this.busy=!1}};var cc=3.4,Ni={dx:0,dy:0},Pt={yaw:0,pitch:-.25,dist:3.4,fp:!1,cx:0,cy:0,cz:0,bob:0};function Ph(){let i=Y.spawn,t={x:i[0]+.5,y:i[1]+.05,z:i[2]+.5,vx:0,vy:0,vz:0,hw:.2,h:.5,stepUp:!0,onGround:!1,yaw:0,hp:100,maxhp:100,sta:100,inv:new Array(40).fill(null),sel:0,beak:0,armor:0,wings:0,cling:null,peckT:0,peckCd:0,tongue:null,tongueCd:0,drumT:0,drumCd:0,iframes:0,dead:!1,deadT:0,spawn:i.slice(),gliding:!1,flapT:0,hopT:0,target:null,swim:!1};return Ji(t.inv,"larve",4),Ji(t.inv,"fackel",12),t}function Uh(i){i.model&&(R.scene.remove(i.model.root),i.model.dispose()),i.model=Ir(i.armor?mixHex("#1c1a22",ARMORS[i.armor].col,.5):null,BEAKS[i.beak].col),i.armor&&(i.model.armorGlow=ARMORS[i.armor].col),R.scene.add(i.model.root)}var Z_=new k;function Fh(){return Z_.set(-Math.sin(Pt.yaw)*Math.cos(Pt.pitch),Math.sin(Pt.pitch),-Math.cos(Pt.yaw)*Math.cos(Pt.pitch))}function J_(i){let t=$t.camera.position,e=Fh(),n=[i.x,i.y+.42,i.z],s=(Pt.fp?0:Pt.curDist||Pt.dist)+cc+.5,r=Y.raycast(t.x,t.y,t.z,e.x,e.y,e.z,s,c=>c!==AIR&&c!==28),a=null;if(r){let c=r.x+.5,h=r.y+.5,u=r.z+.5;Math.hypot(c-n[0],h-n[1],u-n[2])<=cc+.75&&(a={kind:"block",...r})}let o=a?a.t:s,l=(c,h,u,f,m)=>{let g=h-t.x,_=u-t.y,d=f-t.z,p=g*e.x+_*e.y+d*e.z;if(p<0||p>o)return;let y=t.x+e.x*p-h,v=t.y+e.y*p-u,M=t.z+e.z*p-f;y*y+v*v+M*M>m*m||Math.hypot(h-n[0],u-n[1],f-n[2])>cc+m+.3||(o=p,a={kind:"ent",e:c,t:p,x:h,y:u,z:f})};for(let c of R.enemies)l(c,c.x,c.y+c.h/2,c.z,Math.max(c.hw,c.h/2)+.15);if(R.boss&&R.boss.alive)for(let c of R.boss.hitboxes())l(R.boss,c[0],c[1],c[2],c[3]);return a}function Td(i,t,e,n){let s=i.model;if(i.dead){i.deadT++,s&&(s.root.visible=!1);return}let r=WINGS[i.wings],a=BEAKS[i.beak],o=keys;if(!e){let S=(opts.sens3||1)*.0024;Pt.yaw-=Ni.dx*S,Pt.pitch=clamp(Pt.pitch-Ni.dy*S*(opts.invY3?-1:1),-1.45,1.35)}Ni.dx=Ni.dy=0,kp.KeyV&&(Pt.fp=!Pt.fp),mouse.wheel&&keys.ShiftLeft&&(Pt.dist=clamp(Pt.dist+mouse.wheel*.4,1.6,7),mouse.wheel=0);let l=0,c=0;e||(o.KeyW&&(c-=1),o.KeyS&&(c+=1),o.KeyA&&(l-=1),o.KeyD&&(l+=1));let h=-Math.sin(Pt.yaw),u=-Math.cos(Pt.yaw),f=Math.cos(Pt.yaw),m=-Math.sin(Pt.yaw),g=h*-c+f*l,_=u*-c+m*l,d=Math.hypot(g,_);d>0&&(g/=d,_/=d),i.swim=Md(i);let p=!e&&kp.Space,y=!e&&o.Space;if(!i.cling&&!i.onGround&&i.drumT<=0?bd(i,g,_,o.KeyW&&!e):!i.cling&&i.onGround&&d>0&&!e&&o.KeyW&&bd(i,g,_,!0,!0),i.cling){let S=i.cling,x=-S.nz,w=S.nx,I=0,L=0;e||(o.KeyW&&(I+=1),o.KeyS&&(I-=1),o.KeyD&&(L+=1),o.KeyA&&(L-=1)),i.vx=0,i.vz=0,i.vy=I>0?2.4:I<0?-1.8:0,i.drumT>0&&(i.vy=0);let P=1.6*L;i.vx=x*P,i.vz=w*P,En(i,t),i.sta=Math.min(r.sta,i.sta+.5);let F=Math.floor(i.x-S.nx*.5),z=Math.floor(i.z-S.nz*.5),D=Math.floor(i.y+.25),X=Ai[Y.get(F,D,z)]||Ai[Y.get(F,D-1,z)]||Ai[Y.get(F,Math.floor(i.y+.45),z)];if(!X&&L!==0){let K=Math.floor(i.x-S.nx*.5-x*L*.6),G=Math.floor(i.z-S.nz*.5-w*L*.6);Ai[Y.get(K,D,G)]}if(X)S.bx=F,S.bz=z;else if(I>0)i.vy=5.5,i.vx=-S.nx*1.5,i.vz=-S.nz*1.5,i.cling=null,Snd.play("jump");else if(L!==0){let K=x*L,G=w*L,rt=Math.floor(i.x-S.nx*.5-K*0),W=Math.floor(i.z-S.nz*.5-G*0),it=S.bx,at=S.bz;Ai[Y.get(it,D,at)]?(S.nx=K,S.nz=G,i.x=it+.5+S.nx*(.5+i.hw+.02),i.z=at+.5+S.nz*(.5+i.hw+.02)):i.cling=null}else i.cling=null;i.cling&&(i.onGround&&I<0&&(i.cling=null),i.yaw=Math.atan2(-S.nx,-S.nz),p&&(i.cling=null,i.vy=5.2,i.vx=S.nx*3.5,i.vz=S.nz*3.5,i.yaw=Math.atan2(S.nx,S.nz),Snd.play("flap"))),i.cling&&i.drumCd<=0&&kp.KeyF&&!e&&$_(i,n)}else{let S=i.onGround?3.4:i.gliding?4.6:3,x=i.onGround?.25:.08;if(i.vx=lerp(i.vx,g*S,x),i.vz=lerp(i.vz,_*S,x),i.swim){let I=keys.ShiftLeft||keys.ShiftRight||keys.KeyC,L=Y.get(Math.floor(i.x),Math.floor(i.y+.32),Math.floor(i.z))===28;I?i.vy-=10*t:i.vy+=(L?16:-8)*t,i.vy*=.9,i.vy=clamp(i.vy,-2.6,3),p&&!L&&(i.vy=6.2,Snd.play("flap"),we.burst(i.x,i.y+.2,i.z,"#cfe8ff",8,1.6,{grav:6})),i.vx*=.95,i.vz*=.95}else i.vy-=21*t;p&&!i.swim&&(i.onGround?(i.vy=6.6,Snd.play("jump"),i.hopT=0):i.sta>=r.flap?(i.vy=Math.max(i.vy,5.8),i.sta-=r.flap,i.flapT=14,Snd.play("flap"),Ee("flaps"),we.burst(i.x,i.y+.3,i.z,"#ffffff",3,1.2,{grav:2,size:.04})):i.failT||(Kt("Zu ersch\xF6pft zum Flattern.","#ffb070"),i.failT=60)),i.gliding=!i.onGround&&!i.swim&&y&&i.vy<0&&i.flapT<=0,i.gliding&&(i.vy=Math.max(i.vy,-1.5*r.glide),i.sta=Math.max(0,i.sta-.03)),i.vy=Math.max(i.vy,-24);let w=i.vy;if(En(i,t),i.onGround&&w<-15&&us(i,Math.round((-w-15)*4),null),(i.onGround||i.swim)&&(i.sta=Math.min(r.sta,i.sta+.6)),d>.1&&(i.yaw=Math.atan2(g,_)),d>.1&&i.onGround&&(i.hopT++,i.hopT%9===4)){let I=Y.get(Math.floor(i.x),Math.floor(i.y-.05),Math.floor(i.z));Snd.play("step",I===STONE||I===DEEPROCK||I===PLANK?1:0)}}if(i.flapT>0&&i.flapT--,i.failT>0&&i.failT--,i.iframes>0&&i.iframes--,i.peckCd>0&&i.peckCd--,i.peckT>0&&i.peckT--,i.tongueCd>0&&i.tongueCd--,i.drumCd>0&&i.drumCd--,i.drumT>0&&(i.drumT--,i.drumT%4===0&&(Snd.play("peckWood"),i.peckT=3)),!e||n.invOpen){for(let S=0;S<10;S++)kp["Digit"+(S+1)%10]&&(i.sel=S);mouse.wheel&&!keys.ShiftLeft&&!n.invOpen&&(i.sel=(i.sel+(mouse.wheel>0?1:9))%10)}i.target=e?null:J_(i);let v=i.target;!e&&mouse.l&&i.peckCd<=0&&i.drumT<=0&&(i.peckCd=a.rate,i.peckT=6,v&&v.kind==="ent"?(n.hitEnemy(v.e,a.dmg,i),Snd.play("peck")):v&&v.kind==="block"?Q_(i,v,n):Snd.play("peck"));let M=i.inv[i.sel],A=M&&IT[M.id];if(!e&&mouse.rp)if(v&&v.kind==="block"&&v.id===SLEEPNEST)n.sleep(v);else if(v&&v.kind==="block"&&v.id===LOOTNEST)hc(i,v.x,v.y,v.z,n);else if(A&&A.tile!=null&&v&&v.kind==="block"){let S=v.x+v.face[0],x=v.y+v.face[1],w=v.z+v.face[2];ty(i,S,x,w,A.tile)&&(M.n--,M.n||(i.inv[i.sel]=null))}else A&&A.tile==null&&n.useItem(i,M,A);if(!e&&(kp.KeyQ||mouse.mp)&&!i.tongue&&i.tongueCd<=0){let S=Fh();i.tongue={dx:S.x,dy:S.y,dz:S.z,len:0,out:!0,grab:null,done:!1},i.tongueCd=30,Snd.play("tongue")}i.tongue&&ey(i,n),$t.uniforms.uUnder.value=Sd(Pt.cx,Pt.cy,Pt.cz)?1:0}function bd(i,t,e,n,s){let r=Math.floor(i.y+.25),a=[[1,0],[-1,0],[0,1],[0,-1]],o=null,l=1e9;for(let[m,g]of a){let _=Math.floor(i.x)+m,d=Math.floor(i.z)+g;if(!Ai[Y.get(_,r,d)]&&!Ai[Y.get(_,r+1,d)])continue;let p=m?m>0?_-i.x:i.x-(_+1):g>0?d-i.z:i.z-(d+1);if(p>i.hw+.12)continue;let y=t*m+e*g,v=Math.sin(i.yaw)*m+Math.cos(i.yaw)*g;(y>.3||n&&v>.4||!s&&y>.1)&&p<l&&(l=p,o=[m,g,_,d])}if(!o)return;let[c,h,u,f]=o;i.cling={nx:-c,nz:-h,bx:u,bz:f},c&&(i.x=c>0?u-i.hw-.02:u+1+i.hw+.02),h&&(i.z=h>0?f-i.hw-.02:f+1+i.hw+.02),c?i.z=lerp(i.z,f+.5,.5):i.x=lerp(i.x,u+.5,.5),i.vx=i.vz=0,i.vy=0,i.gliding=!1,Ee("climbed"),R.stats.climbedOnce=1}function $_(i,t){i.drumT=44,i.drumCd=300,$i(.25),t.drumShock(i)}function Q_(i,t,e){let n=BEAKS[i.beak],s=T[t.id];if(t.id===28)return;if(s.tier>n.tier){Snd.play("clank"),i.failT||(Kt("Zu hart! Du brauchst einen besseren Schnabel.","#ff9c7a"),i.failT=90),we.burst(t.x+.5+t.face[0]*.5,t.y+.5+t.face[1]*.5,t.z+.5+t.face[2]*.5,"#ffe9a0",4,2,{glow:!0,size:.03});return}let r=Y.idx(t.x,t.y,t.z),a=(Y.dmg.get(r)||0)+n.pow,o=s.wood||Ai[t.id];Snd.play(o?"peckWood":s.hard>=5?"clank":"dig");let l=s.map||"#8a7a6a";we.burst(t.x+.5+t.face[0]*.52,t.y+.5+t.face[1]*.52,t.z+.5+t.face[2]*.52,l,4,2.2),a>=s.hard?(Y.dmg.delete(r),hc(i,t.x,t.y,t.z,e)):Y.dmg.set(r,a),R.dmgDirty=!0}function hc(i,t,e,n,s,r){let a=Y.get(t,e,n);if(!a||a===28)return;let o=T[a];Y.set(t,e,n,AIR),Ee("broke"),(o.wood||Ai[a])&&Ee("wood"),r||(Snd.play(ii[a]===2?"leaves":"break"),we.burst(t+.5,e+.5,n+.5,o.map||"#8a7a6a",14,3.5)),o.drop==="LOOT"?s.lootNest(t,e,n):o.drop?s.spawnDrop(o.drop,1,t+.5,e+.5,n+.5):ii[a]===3&&a===TALLGRASS&&Math.random()<.08&&s.spawnDrop("beere",1,t+.5,e+.5,n+.5);let l=Y.get(t,e+1,n);(ii[l]===3||l===TORCH)&&hc(i,t,e+1,n,s,!0),Ai[a]&&Pe[Y.get(t,e-1,n)]&&!Ai[Y.get(t,e-1,n)]&&j_(t,e+1,n,s)}function j_(i,t,e,n){let s=new Set,r=0,a=0,o=0,l=(m,g,_)=>(m*1024+_)*128+g,c=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],h=[],u=new Set,f=[[i,t,e]];for(let m=0;m<f.length&&h.length<400;m++){let[g,_,d]=f[m],p=l(g,_,d);if(u.has(p)||(u.add(p),Math.abs(g-i)>7||Math.abs(d-e)>7||_<t-1))continue;let y=Y.get(g,_,d);if(y===LOOTNEST){n.lootNest(g,_,d);continue}if(Ai[y]){h.push([g,_,d]);for(let[v,M,A]of c)f.push([g+v,_+M,d+A]);for(let v of[-1,0,1])for(let M of[-1,0,1])(v||M)&&f.push([g+v,_+1,d+M])}}for(let[m,g,_]of h)Y.b[Y.idx(m,g,_)]=AIR,r++,o++,s.add(l(m,g,_));Rt.queueCells(h,AIR),f=h.map(m=>[m[0],m[1],m[2],0]);for(let m=0;m<f.length&&a<700;m++){let[g,_,d,p]=f[m];for(let[y,v,M]of c){let A=g+y,S=_+v,x=d+M,w=l(A,S,x);if(s.has(w))continue;s.add(w);let I=Y.get(A,S,x);if(I===LOOTNEST){n.lootNest(A,S,x);continue}ii[I]!==2||p>=4||(Y.b[Y.idx(A,S,x)]=AIR,a++,o++,Rt.queueBlock(A,S,x,AIR),Math.random()<.06&&we.burst(A+.5,S+.5,x+.5,T[I].map,2,1.5,{grav:1.2,drag:.95,life:80}),f.push([A,S,x,p+1]))}}if(o){Y.relight(i,t+6,e);for(let m=-1;m<26;m+=8)for(let g=-8;g<=8;g+=8)for(let _=-8;_<=8;_+=8)Y.markDirty(i+_,t+m,e+g);r&&n.spawnDrop("holz",r,i+.5,t+.5,e+.5),a>4&&n.spawnDrop("laub",Math.min(24,Math.ceil(a/12)),i+.5,t+1.5,e+.5),Math.random()<.3&&n.spawnDrop("harz",1+(Math.random()*2|0),i+.5,t+.5,e+.5),Snd.play("break"),$i(.3),Di(i+.5,t+1.5,e+.5,"Baum gef\xE4llt! +"+r+" Holz","#ffe08a"),Ee("felled")}}function ty(i,t,e,n,s){if(!Y.inside(t,e,n))return!1;let r=Y.get(t,e,n);return r!==AIR&&r!==28&&r!==TALLGRASS||Pe[s]&&ji(t,e,n,t+1,e+1,n+1)===!1&&i.x+i.hw>t&&i.x-i.hw<t+1&&i.y+i.h>e&&i.y<e+1&&i.z+i.hw>n&&i.z-i.hw<n+1||(ii[s]===3||s===TORCH)&&!Pe[Y.get(t,e-1,n)]||Math.hypot(t+.5-i.x,e+.5-i.y,n+.5-i.z)>cc+1.2?!1:(Y.set(t,e,n,s),Snd.play("place"),Ee("placed"),s===SLEEPNEST&&(i.spawn=[t,e+1,n],R.stats.nest=1,Kt("Schlafh\xF6hle gebaut: Hier wachst du k\xFCnftig auf.","#ffe08a")),!0)}function ey(i,t){let e=i.tongue,n=6,s=i.x+Math.sin(i.yaw)*.3,r=i.y+.45,a=i.z+Math.cos(i.yaw)*.3;if(e.out){e.len+=.75;let o=s+e.dx*e.len,l=r+e.dy*e.len,c=a+e.dz*e.len;for(let u of R.drops)if(!u.held&&Math.hypot(u.x-o,u.y-l,u.z-c)<.7){u.held=!0,e.grab=u,e.out=!1;break}if(!e.grab){for(let u of R.enemies)if(Math.hypot(u.x-o,u.y+u.h/2-l,u.z-c)<Math.max(.5,u.hw+.2)){t.hitEnemy(u,6+i.beak*3,i,!0),Ee("tongue"),e.out=!1;break}}let h=Y.get(Math.floor(o),Math.floor(l),Math.floor(c));if(e.out&&(Pe[h]||Ai[h])){e.out=!1;let u=null;if(h===ROTWOOD&&Math.random()<.45?u="larve":(h===TRUNK||h===BIRCH||h===30)&&Math.random()<.22&&(u="harz"),u){Ee("tongue"),u==="larve"&&(R.stats.licked=1);let f=t.spawnDrop(u,1,o-e.dx*.3,l-e.dy*.3,c-e.dz*.3);f.held=!0,e.grab=f,Di(o,l+.3,c,u==="larve"?"Larve!":"Harz!","#ffe08a")}}e.len>=n&&(e.out=!1)}else{if(e.len-=.9,e.grab){let o=s+e.dx*e.len,l=r+e.dy*e.len,c=a+e.dz*e.len;e.grab.x=o,e.grab.y=l,e.grab.z=c}e.len<=0&&(e.grab&&(e.grab.held=!1,e.grab.x=i.x,e.grab.y=i.y+.3,e.grab.z=i.z,e.grab.magnet=!0),i.tongue=null)}e.hx=s,e.hy=r,e.hz=a}var iy=["Du bist vom Ast gefallen...","Zu tief gest\xFCrzt. Fl\xFCgel auf (Leertaste) bremst!","Der Waldboden war h\xE4rter als gedacht.","Ein Specht fliegt besser, als er f\xE4llt."],ny=["%s hat dich erwischt.","Von %s besiegt.","%s war diesmal schneller.","Gegen %s hat es nicht gereicht."],sy={Borkenk\u00E4fer:"einem Borkenk\xE4fer",K\u00E4ferbrut:"der K\xE4ferbrut",Wespe:"einer Wespe",Fledermaus:"einer Fledermaus",Natter:"einer Natter",Marder:"einem Marder",H\u00F6hlenspinne:"einer H\xF6hlenspinne",Sperber:"einem Sperber"},ry={Borkenk\u00E4fer:"Ein Borkenk\xE4fer",K\u00E4ferbrut:"Die K\xE4ferbrut",Wespe:"Eine Wespe",Fledermaus:"Eine Fledermaus",Natter:"Eine Natter",Marder:"Ein Marder",H\u00F6hlenspinne:"Eine H\xF6hlenspinne",Sperber:"Ein Sperber"};function ay(i){let t=e=>e[Math.floor(Math.random()*e.length)];if(!i||i.kind==="fall")return t(iy);if(i.kind==="boss")return t([i.name+" hat dich besiegt.","Besiegt von "+i.name+". Versuch es nochmal!",i.name+" war zu stark \u2013 r\xFCste dich besser aus."]);if(i.kind==="proj")return i.name?"Getroffen von "+i.name+".":"Ein Geschoss hat dich erwischt.";if(i.kind==="enemy"){let e=t(ny),n=i.name;return e.startsWith("%s")?e.replace("%s",ry[n]||n):e.replace("%s",sy[n]||n)}return i.kind==="player"?i.name+" hat dich gepickt.":"Du bist ohnm\xE4chtig geworden..."}function us(i,t,e,n){if(i.dead||i.iframes>0||R.sleepT>0)return;n||(n=e&&e.n&&e.type?{kind:"enemy",name:e.n}:e?{kind:"proj"}:{kind:"fall"}),i.lastCause=n;let s=ARMORS[i.armor].def;if(t=Math.max(1,Math.round(t*(1-s/(s+25)))),i.hp-=t,i.iframes=45,Di(i.x,i.y+.9,i.z,"-"+t,"#ff6a5a"),Snd.play("hurt"),$i(.35),R.flash=.35,e){let r=i.x-e.x,a=i.z-e.z,o=Math.hypot(r,a)||1;i.vx=r/o*5,i.vz=a/o*5,i.vy=3.5,i.cling=null}we.burst(i.x,i.y+.3,i.z,"#d33a2c",8,2.5),i.hp<=0&&oy(i)}function oy(i){i.deathMsg=ay(i.lastCause),i.hp=0,i.dead=!0,i.deadT=0,i.cling=null,i.tongue=null,Snd.play("fail"),Ee("deaths"),we.burst(i.x,i.y+.3,i.z,"#1c1a22",20,3),we.burst(i.x,i.y+.3,i.z,"#f4f1e8",10,3)}function Ed(i){let t=i.spawn;(Y.get(t[0],t[1]-1,t[2])!==SLEEPNEST||!Ns(i,t[0]+.5,t[1],t[2]+.5))&&(Y.get(t[0],t[1]-1,t[2])!==SLEEPNEST&&(t[0]!==Y.spawn[0]||t[2]!==Y.spawn[2])&&Kt("Deine Schlafh\xF6hle ist verschwunden.","#ffb070"),t=Y.spawn,t=[t[0],Y.topSolid(t[0],t[2])+1,t[2]]),i.x=t[0]+.5,i.y=t[1]+.05,i.z=t[2]+.5,i.vx=i.vy=i.vz=0,i.hp=i.maxhp,i.sta=WINGS[i.wings].sta,i.dead=!1,i.iframes=120,i.model&&(i.model.root.visible=!0),hn("Neuer Versuch","Du wachst auf, etwas zerzaust.","#f3e3c3")}function Ga(i,t,e){let n=i.model;if(!n)return;let s=n.root,r=n.p;s.visible=e?!i.dead:!i.dead&&!(Pt.fp&&!i.cling)&&!(i.iframes>0&&i.iframes<44&&(i.iframes>>2)%2===0),s.position.set(i.x,i.y,i.z);let a=e||Pt.fp?1:clamp((Pt.curDist-.55)/.9,.12,1);if(a!==n.fade){n.fade=a;for(let u of n.mats)u.transparent=a<1,u.opacity=a,u.depthWrite=a>=1,u.needsUpdate=!0}let o=i.yaw-s.rotation.y;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;s.rotation.y+=o*(i.cling?.5:.22);let l=R.frame;r.body.rotation.set(0,0,0),r.body.position.set(0,.18,0),r.head.rotation.set(0,0,0),r.head.position.set(0,.26,.2),r.tail.rotation.set(.25,0,0),r.wingL.rotation.set(0,0,0),r.wingR.rotation.set(0,0,0),r.legL.visible=r.legR.visible=!0,r.legL.rotation.set(0,0,0),r.legR.rotation.set(0,0,0);let c=i.peckT>0?Math.sin(i.peckT/6*Math.PI):0;if(i.cling){r.body.rotation.x=-1.25,r.body.position.set(0,.24,-.02),r.head.rotation.x=1.15-c*.5,r.head.position.z=.2+c*.06,r.tail.rotation.x=.35,r.legL.rotation.x=-1.3,r.legR.rotation.x=-1.3,r.wingL.rotation.z=.05,r.wingR.rotation.z=-.05;let u=Math.abs(i.vy)>.1?Math.sin(l*.5):0;r.body.position.y+=u*.02}else if(!i.onGround&&!i.swim){let u=i.flapT>0?Math.sin((14-i.flapT)/14*Math.PI*3):0;if(i.gliding)r.wingL.rotation.z=-1.35,r.wingR.rotation.z=1.35,r.wingL.rotation.y=.15,r.wingR.rotation.y=-.15;else{let f=.6+u*.9;r.wingL.rotation.z=-f,r.wingR.rotation.z=f}r.body.rotation.x=i.gliding?.15:-.15+clamp(i.vy*.03,-.3,.3),r.legL.rotation.x=.9,r.legR.rotation.x=.9}else{let u=i.hopT>0&&Math.hypot(i.vx,i.vz)>.5?Math.abs(Math.sin(i.hopT*.35)):0;r.body.position.y=.18+u*.08,r.head.rotation.x=-c*.7+Math.sin(l*.05)*.03,r.head.position.z=.2+c*.08,i.swim&&(r.wingL.rotation.z=-.3+Math.sin(l*.3)*.3,r.wingR.rotation.z=.3-Math.sin(l*.3)*.3)}if(i.peckT>0&&!i.cling&&!i.onGround&&(r.head.rotation.x=-c*.6),n.shade(i.x,i.y+.3,i.z),e)return;i.tongueMesh||(i.tongueMesh=new ye(new ze(.03,.03,1),new Ei({color:16748456})),R.scene.add(i.tongueMesh));let h=i.tongueMesh;if(i.tongue&&i.tongue.len>.05&&i.tongue.hx!=null){let u=i.tongue;h.visible=!0,h.position.set(u.hx+u.dx*u.len/2,u.hy+u.dy*u.len/2,u.hz+u.dz*u.len/2),h.scale.set(1,1,u.len),h.lookAt(u.hx+u.dx*u.len,u.hy+u.dy*u.len,u.hz+u.dz*u.len)}else h.visible=!1}var wd=new k;function Oh(i,t){let e=$t.camera,n=i.x,s=i.y+(i.cling?.55:.5),r=i.z;Pt.cx=Pt.cx?lerp(Pt.cx,n,.35):n,Pt.cy=Pt.cy?lerp(Pt.cy,s,.2):s,Pt.cz=Pt.cz?lerp(Pt.cz,r,.35):r;let a=Fh();if(Pt.fp)e.position.set(Pt.cx+Math.sin(i.yaw)*.15,Pt.cy-.05,Pt.cz+Math.cos(i.yaw)*.15),Pt.curDist=0;else{let o=Pt.dist,l=Y.raycast(Pt.cx,Pt.cy,Pt.cz,-a.x,-a.y,-a.z,o+.3,h=>ni[h]===1||ii[h]===2),c=o;l&&(c=Math.max(.6,l.t-.25)),Pt.curDist=Pt.curDist?Math.min(c,lerp(Pt.curDist,c,.15)):c,e.position.set(Pt.cx-a.x*Pt.curDist,Pt.cy-a.y*Pt.curDist+.12,Pt.cz-a.z*Pt.curDist)}wd.set(e.position.x+a.x,e.position.y+a.y,e.position.z+a.z),e.lookAt(wd),R.shake>0&&opts.shake!==!1&&(e.position.x+=(Math.random()-.5)*R.shake*.3,e.position.y+=(Math.random()-.5)*R.shake*.3,R.shake*=.86,R.shake<.01&&(R.shake=0)),LEAVES,PLATFORM,HEARTROOT}var kh={},Bh={};function zh(i){if(kh[i])return kh[i];let t;if(ICON_MAPS[i])t=spriteFromMap(ICON_MAPS[i],PAL);else if(i.startsWith("upg_")){let[,e,n]=i.split("_"),s=UPG[e][+n],r=e==="beak"?ICON_MAPS.beak:e==="armor"?ICON_MAPS.feather:ICON_MAPS.wing;t=spriteFromMap(r,Object.assign({},PAL,{X:s.col,W:mixHex(s.col,"#ffffff",.5)}))}else if(IT[i]&&IT[i].tile!=null&&Ls[IT[i].tile])t=fd(Ls[IT[i].tile]);else if(i==="pilz")t=spriteFromMap(["..RRRR..",".RWRRWR.","RRRRRRRR","...NN...","...NN...","...NN...","..NNNN..","........"],Object.assign({},PAL,{R:"#d8403a",N:"#efe4d0"}));else{let[e,n]=mkCanvas(8,8);n.fillStyle="#f0f",n.fillRect(2,2,4,4),t=e}return kh[i]=t,t}function Ad(i){if(Bh[i])return Bh[i];let t=zh(i),e=32,[n,s]=mkCanvas(e,e),r=Math.floor((e-4)/Math.max(t.width,t.height)),a=e-t.width*r>>1,o=e-t.height*r>>1;s.globalAlpha=.85;for(let[c,h]of[[-2,0],[2,0],[0,-2],[0,2]])s.drawImage(t,a+c,o+h,t.width*r,t.height*r);s.globalCompositeOperation="source-in",s.fillStyle="#1a0c06",s.fillRect(0,0,e,e),s.globalCompositeOperation="source-over",s.globalAlpha=1,s.drawImage(t,a,o,t.width*r,t.height*r);let l=new kn(n);return l.magFilter=be,l.minFilter=be,l.colorSpace=Oe,Bh[i]=l,l}var Ri={queen:{name:"Borkenk\xE4fer-K\xF6nigin",sub:"Herrscherin der morschen St\xE4mme",hp:900},owl:{name:"Nachtschwinge",sub:"Der Uhu, der nie schl\xE4ft",hp:1400},worm:{name:"Erdwurm-Koloss",sub:"Er frisst sich durch Stein",hp:2e3},hawk:{name:"Der Habichtk\xF6nig",sub:"Herr \xFCber den Himmel",hp:2800}},Rd=i=>i<.22||i>.79;function Vh(i,t){if(R.boss)return Kt("Ein Boss ist bereits erwacht!","#ffb070"),!1;let e=Y.surfaceY(t.x,t.z)-t.y,n=Rd(R.time);return i==="queen"&&e>12?(Kt("Die K\xF6nigin kommt nur an die Oberfl\xE4che.","#ffb070"),!1):i==="owl"&&!n?(Kt("Nachtschwinge erscheint nur bei Nacht.","#ffb070"),!1):i==="worm"&&t.y>26?(Kt("Der Koloss lauert tief unter der Erde. Grab dich tiefer (unter H\xF6he 26)!","#ffb070"),!1):i==="hawk"&&(n||e>6)?(Kt("Der Habichtk\xF6nig erscheint nur am Taghimmel.","#ffb070"),!1):(R.boss=new Hh(i,t),!0)}var Hh=class{constructor(t,e){this.kind=t,this.alive=!0,this.t=0,this.st=0,this.flash=0,this.phase2=!1,this.maxhp=this.hp=Ri[t].hp,this.state="enter",this.model=xd(t),R.scene.add(this.model.root);let n=Math.random()*Math.PI*2;if(this.vx=this.vy=this.vz=0,this.yaw=0,t==="queen"){this.x=e.x+Math.cos(n)*14,this.z=e.z+Math.sin(n)*14,this.y=Y.surfaceY(this.x,this.z)+1,this.hw=1,this.h=1.6,this.stepUp=!0,this.dmg=18,this.state="walk";for(let s=0;s<30&&!Ns(this,this.x,this.y,this.z);s++)this.y+=1}else if(t==="owl")this.x=e.x+Math.cos(n)*20,this.z=e.z+Math.sin(n)*20,this.y=e.y+14,this.dmg=22,this.state="circle";else if(t==="worm"){this.dmg=26,this.state="burrow",this.x=e.x+Math.cos(n)*10,this.y=e.y-6,this.z=e.z+Math.sin(n)*10,this.segs=[];for(let s=0;s<14;s++)this.segs.push([this.x,this.y-s,this.z]);this.dir=new k(0,1,0)}else this.x=e.x+Math.cos(n)*30,this.z=e.z+Math.sin(n)*30,this.y=e.y+22,this.dmg=28,this.state="circle";hn(Ri[t].name,Ri[t].sub,"#ff8a5a"),Snd.play(t==="owl"?"hoot":t==="hawk"?"screech":"roar"),$i(.6)}center(){return this.kind==="worm"?this.segs[0]:this.kind==="queen"?[this.x,this.y+.9,this.z]:[this.x,this.y+1,this.z]}hitboxes(){if(this.kind==="worm")return this.segs.slice(0,8).map((e,n)=>[e[0],e[1],e[2],n===0?1:.85]);let t=this.center();return this.kind==="queen"?[[t[0],t[1],t[2],1.4]]:this.kind==="owl"?[[t[0],t[1]+.4,t[2],1.3]]:[[t[0],t[1],t[2],1.5]]}hurt(t,e){if(!this.alive||this.state==="flee")return;let n=1;this.kind==="worm"&&this.state==="burrow"&&(n=.5),t=Math.round(t*n),this.hp-=t,this.flash=6;let s=this.center();Di(s[0],s[1]+1.5,s[2],t,"#ffffff"),we.burst(s[0],s[1],s[2],this.kind==="worm"?"#c87a6a":this.kind==="queen"?"#6b4a2a":"#8a6a48",6,3),Snd.play("hit"),!this.phase2&&this.hp<this.maxhp/2&&(this.phase2=!0,Snd.play("roar"),$i(.5),Kt(Ri[this.kind].name+" wird w\xFCtend!","#ff8a5a")),this.hp<=0&&this.defeat()}defeat(){let t=this.center();this.alive=!1,R.bosses[this.kind]=1;for(let n=0;n<5;n++)setTimeout(()=>{we.burst(t[0]+rnd(-1,1),t[1]+rnd(-1,1),t[2]+rnd(-1,1),pick(["#ffe08a","#ff9a6a","#f4f1e8"]),22,5,{glow:!0}),Snd.play("kill")},n*160);$i(1),Snd.play("lvl");let e={queen:[["kaeferkrone",1],["chitin",16],["bernstein",8],["larve",6]],owl:[["eulenfeder",14],["flughaut",6],["herzwurzel",1]],worm:[["wurmherz",2],["kristall",16],["eisen",10]],hawk:[["krone",1],["kristall",10],["herzwurzel",2]]}[this.kind];for(let[n,s]of e)Pi(n,s,t[0],t[1]+.5,t[2]);for(let n of R.enemies.slice())n.minion&&(R.scene.remove(n.model.root),R.enemies.splice(R.enemies.indexOf(n),1));hn(Ri[this.kind].name,"BESIEGT!","#ffe08a"),Ee("bossKills"),this.kind==="hawk"&&(R.won=!0,setTimeout(()=>{R.winShown=!0,Snd.play("win")},2400)),this.remove()}remove(){R.scene.remove(this.model.root),this.model.dispose(),R.boss=null}flee(){this.state="flee",this.st=0,Kt(Ri[this.kind].name+" zieht sich zur\xFCck...","#c9b8a0")}update(t,e){this.t++,this.st++,this.flash>0&&this.flash--;let n=this.center(),s=e.x-n[0],r=e.z-n[2],a=Math.hypot(s,r)||1,o=Math.hypot(s,e.y-n[1],r);this.state!=="flee"&&(e.dead||o>80)&&this.flee(),this.kind==="owl"&&this.state!=="flee"&&!Rd(R.time)&&(Kt("Nachtschwinge flieht vor dem Morgenlicht.","#c9b8a0"),this.flee());let l=this.phase2?1.35:1,c=this.model,h=c.p;if(this.state==="flee"){if(this.y+=.15,this.kind==="worm")for(let f of this.segs)f[1]-=.2;if(this.st>120){this.remove();return}}else if(this.kind==="queen"){if(this.state==="walk"){if(this.vx=s/a*2*l,this.vz=r/a*2*l,this.yaw=Math.atan2(s,r),this.st>160&&o<16&&(this.state="charge",this.st=0,this.cdx=s/a,this.cdz=r/a,Snd.play("roar")),this.t%Math.round(360/l)===0&&R.enemies.filter(m=>m.minion).length<6){for(let m=0;m<(this.phase2?3:2);m++)Wa("minibeetle",this.x+rnd(-1,1),this.y+.5,this.z+rnd(-1,1),!0);Di(this.x,this.y+2.5,this.z,"Brut!","#ffb070")}}else this.state==="charge"&&(this.st<30?(this.vx=this.vz=0,we.burst(this.x,this.y+.2,this.z,"#7a4a2a",1,2)):(this.vx=this.cdx*9*l,this.vz=this.cdz*9*l,this.yaw=Math.atan2(this.cdx,this.cdz),this.st%6===0&&Snd.play("dig")),(this.st>75||(this.hitX||this.hitZ)&&this.st>32)&&(this.state="walk",this.st=0,(this.hitX||this.hitZ)&&($i(.5),Snd.play("boom"),this.stunT=50)));this.vy-=21*t,this.onGround&&(this.hitX||this.hitZ)&&this.state==="walk"&&(this.vy=7),En(this,t);let f=Math.hypot(this.vx,this.vz)>.3;for(let m=0;m<3;m++)for(let g of[-1,1]){let _=h["leg"+m+g];_&&(_.rotation.x=f?Math.sin(this.t*.4+m*2)*.4:0)}o<2.2&&Math.abs(e.y-this.y)<1.8&&us(e,this.dmg*(this.state==="charge"?1.4:1),{x:this.x,z:this.z},{kind:"boss",name:Ri[this.kind].name})}else if(this.kind==="owl"||this.kind==="hawk"){let f=this.kind==="hawk";if(this.state==="circle"){let _=this.t*(f?.016:.012)*l,d=f?14:10,p=e.x+Math.cos(_)*d,y=e.z+Math.sin(_)*d,v=e.y+(f?9:6)+Math.sin(this.t*.03)*1.5;this.vx+=((p-this.x)*.8-this.vx)*.05,this.vy+=((v-this.y)*.8-this.vy)*.05,this.vz+=((y-this.z)*.8-this.vz)*.05,this.yaw=Math.atan2(this.vx,this.vz);let M=Math.round((f?70:95)/l);if(this.st%M===M-1){let A=f?this.phase2?5:3:this.phase2?4:3;for(let S=0;S<A;S++){let x=(S-(A-1)/2)*.25,w=e.x-this.x+x*4,I=e.y+.3-(this.y+1),L=e.z-this.z,P=Math.hypot(w,I,L)||1,F=f?11:9;Cd(f?"wind":"feather",this.x,this.y+1,this.z,w/P*F,I/P*F,L/P*F,f?16:14,f?14215423:13217930)}Snd.play(f?"shot":"hoot")}this.st>(f?320:400)/l&&(this.state="dive",this.st=0,Snd.play("screech"))}else if(this.state==="dive"){if(this.st<25)this.vx*=.9,this.vy=1.5,this.vz*=.9;else{if(this.st===25){let _=e.x-this.x,d=e.y+.3-this.y-1,p=e.z-this.z,y=Math.hypot(_,d,p)||1,v=(f?20:15)*l;this.vx=_/y*v,this.vy=d/y*v,this.vz=p/y*v}this.yaw=Math.atan2(this.vx,this.vz)}(this.st>70||this.y<Y.topSolid(this.x,this.z)+1.2)&&(this.state="circle",this.st=0,this.vy=6)}this.x+=this.vx*t,this.y+=this.vy*t,this.z+=this.vz*t;let m=Y.topSolid(this.x,this.z)+1;this.y<m&&(this.y=m,this.vy=Math.abs(this.vy)*.3);let g=this.state==="dive"&&this.st>25?.2:Math.sin(this.t*(f?.18:.14))*.7;h.wingL.rotation.z=g,h.wingR.rotation.z=-g,h.body.rotation.x=this.state==="dive"&&this.st>25?.6:0,o<2.3&&us(e,this.dmg,{x:this.x,z:this.z},{kind:"boss",name:Ri[this.kind].name})}else if(this.kind==="worm"){let f=this.segs[0],m=e.x-f[0],g=e.y+.3-f[1],_=e.z-f[2],d=Math.hypot(m,g,_)||1,p=new k(m/d,g/d,_/d);this.state==="burrow"?(p.set(Math.cos(this.t*.03),(e.y-5-f[1])*.2,Math.sin(this.t*.03)).normalize(),this.st>200/l&&(this.state="lunge",this.st=0,Snd.play("roar"),$i(.6))):this.state==="lunge"&&this.st>90&&(this.state="burrow",this.st=0),this.dir.lerp(p,this.state==="lunge"?.08:.05).normalize();let y=(this.state==="lunge"?.22:.12)*l;if(f[0]+=this.dir.x*y,f[1]+=this.dir.y*y,f[2]+=this.dir.z*y,f[1]=clamp(f[1],2,Xt-4),f[0]=clamp(f[0],2,ct-3),f[2]=clamp(f[2],2,kt-3),this.t%3===0){let v=Math.floor(f[0]),M=Math.floor(f[1]),A=Math.floor(f[2]),S=0;for(let x=-1;x<=1;x++)for(let w=-1;w<=1;w++)for(let I=-1;I<=1;I++){let L=Y.get(v+I,M+x,A+w);L!==AIR&&L!==BEDROCK&&(Pe[L]||L===28)&&Y.inside(v+I,M+x,A+w)&&(Y.b[Y.idx(v+I,M+x,A+w)]=AIR,S++)}S&&(Y.relight(v,M,A),this.t%9===0&&Snd.play("dig"),we.burst(f[0],f[1],f[2],"#7a4f30",3,3))}for(let v=1;v<this.segs.length;v++){let M=this.segs[v-1],A=this.segs[v],S=M[0]-A[0],x=M[1]-A[1],w=M[2]-A[2],I=Math.hypot(S,x,w)||1,L=1;I>L&&(A[0]=M[0]-S/I*L,A[1]=M[1]-x/I*L,A[2]=M[2]-w/I*L)}for(let v=0;v<this.segs.length;v++){let M=this.segs[v],A=h["seg"+v];A.position.set(M[0]-this.segs[0][0],M[1]-this.segs[0][1],M[2]-this.segs[0][2]),v===0&&A.lookAt(A.position.x+this.dir.x,A.position.y+this.dir.y,A.position.z+this.dir.z)}this.x=f[0],this.y=f[1],this.z=f[2];for(let v of this.segs.slice(0,6))if(Math.hypot(e.x-v[0],e.y+.25-v[1],e.z-v[2])<1.2){us(e,this.dmg,{x:v[0],z:v[2]},{kind:"boss",name:Ri[this.kind].name});break}}if(c.root.position.set(this.x,this.kind==="worm"?this.segs[0][1]:this.y,this.z),this.kind==="worm")c.root.position.set(this.segs[0][0],this.segs[0][1],this.segs[0][2]);else{let f=this.yaw-c.root.rotation.y;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;c.root.rotation.y+=f*.12}let u=this.center();c.shade(u[0],u[1]+1,u[2],this.flash>0?.7:this.phase2?.08+Math.sin(this.t*.2)*.05:0)}};var Gh={beetle:{n:"Borkenk\xE4fer",hp:22,dmg:8,hw:.24,h:.36,spd:1.3,ai:"walk",drops:[["chitin",1,2,.85],["larve",1,1,.15]],blood:"#8b5a30"},minibeetle:{n:"K\xE4ferbrut",hp:14,dmg:7,hw:.18,h:.26,spd:2.2,ai:"walk",drops:[["chitin",1,1,.3]],blood:"#b58a50"},wasp:{n:"Wespe",hp:16,dmg:10,hw:.16,h:.3,spd:3,ai:"fly",drops:[["stachel",1,1,.75]],fly:!0,blood:"#f2c230"},bat:{n:"Fledermaus",hp:20,dmg:11,hw:.2,h:.3,spd:3.4,ai:"bat",drops:[["flughaut",1,2,.75]],fly:!0,blood:"#6b5878"},snake:{n:"Natter",hp:36,dmg:13,hw:.2,h:.16,spd:1.4,ai:"walk",drops:[["schuppe",1,2,.8]],blood:"#5a9a3a"},marten:{n:"Marder",hp:60,dmg:18,hw:.28,h:.42,spd:3.8,ai:"leap",drops:[["marderzahn",1,1,.65]],blood:"#6b4a2e"},spider:{n:"H\xF6hlenspinne",hp:52,dmg:17,hw:.3,h:.4,spd:2.6,ai:"leap",drops:[["seide",1,2,.8]],blood:"#4a2a62"},goldbeetle:{n:"Goldk\xE4fer",hp:30,dmg:0,hw:.24,h:.36,spd:3.2,ai:"flee",drops:[["bernstein",4,7,1],["harz",3,5,1],["herzwurzel",1,1,.35],["kristall",1,3,.4]],blood:"#ffd76a"},hawklet:{n:"Sperber",hp:45,dmg:20,hw:.26,h:.4,spd:5.2,ai:"fly",drops:[["flughaut",1,1,.3]],fly:!0,blood:"#7d8794"}};function Wa(i,t,e,n,s){let r=Gh[i],a=Object.assign({type:i,x:t,y:e,z:n,vx:0,vy:0,vz:0,yaw:Math.random()*6,flash:0,t:irnd(0,300),cd:60,onGround:!1,minion:!!s,stepUp:!r.fly,wander:0,kb:0},r);return a.maxhp=a.hp,a.model=gd(i),R.scene.add(a.model.root),R.enemies.push(a),a}function Us(i){R.scene.remove(i.model.root),i.model.dispose(),R.enemies.splice(R.enemies.indexOf(i),1)}function Wh(i,t,e,n){let s=Math.random()<.1;if(s&&(t=Math.round(t*1.5)),i.hp-=t,i.flash=8,Di(i.x,i.y+i.h+.3,i.z,(s?"!":"")+t,s?"#ffd76a":"#ffffff",s),e){let r=i.x-e.x,a=i.z-e.z,o=Math.hypot(r,a)||1,l=n?2:5;i.vx=r/o*l,i.vz=a/o*l,i.fly||(i.vy=3),i.kb=12}we.burst(i.x,i.y+i.h/2,i.z,i.blood,6,2.5),Snd.play("hit"),i.type==="goldbeetle"&&we.burst(i.x,i.y+.3,i.z,"#ffe27a",6,2,{glow:!0}),i.hp<=0&&ly(i,e&&e.drumKill)}function ly(i,t){Snd.play("kill"),we.burst(i.x,i.y+i.h/2,i.z,i.blood,18,3.5);for(let[e,n,s,r]of i.drops)Math.random()<r&&Pi(e,irnd(n,s),i.x,i.y+.3,i.z);Math.random()<.12&&Pi("larve",1,i.x,i.y+.3,i.z),i.type==="goldbeetle"&&(Kt("Goldk\xE4fer erwischt! Was f\xFCr ein Schatz.","#ffd76a"),Ee("gold")),R.kills++,Ee("kill_"+i.type),t&&Ee("drumKills"),Us(i)}var cy=(i,t)=>Math.hypot(t.x-i.x,t.y-i.y,t.z-i.z);function Id(i){for(let t of R.enemies){if(t===i)continue;let e=i.x-t.x,n=i.z-t.z,s=Math.hypot(e,n),r=i.hw+t.hw+.1;if(s<r&&Math.abs(i.y-t.y)<1){let a=(r-s)/r*1.5;s>.001?(i.vx+=e/s*a,i.vz+=n/s*a):(i.vx+=Math.random()-.5,i.vz+=Math.random()-.5)}}}function Dd(i,t,e,n){i.t++,i.flash>0&&i.flash--,i.cd>0&&i.cd--,i.kb>0&&i.kb--;let s=e.dead?999:cy(i,e),r=e.x-i.x,a=e.z-i.z,o=Math.hypot(r,a)||1;if(s>90){Us(i);return}if(i.fly){let f=0,m=0,g=0;if(i.ai==="bat")s<16&&(n||i.y<Y.surfaceY(i.x,i.z)-4)?(f=r/o,g=a/o,m=(e.y+.3-i.y)*.6+Math.sin(i.t*.2)*1.2):(f=Math.sin(i.t*.03+i.wander),g=Math.cos(i.t*.027),m=Math.sin(i.t*.05)*.6);else if(i.type==="hawklet")if(s<30)if(i.cd<=0&&s<14&&(i.dive=40,i.cd=150,Snd.play("screech")),i.dive>0)i.dive--,f=r/o*1.5,g=a/o*1.5,m=(e.y+.3-i.y)*1.5;else{let _=i.t*.02;f=Math.cos(_),g=Math.sin(_),m=(e.y+6-i.y)*.4}else f=Math.cos(i.t*.01),g=Math.sin(i.t*.01),m=0;else s<14?(f=r/o,g=a/o,m=(e.y+.4-i.y)*.8+Math.sin(i.t*.15)*.6):(f=Math.sin(i.t*.02+i.wander),g=Math.cos(i.t*.023),m=(Y.surfaceY(i.x,i.z)+3-i.y)*.3);o<i.hw+.5&&i.type!=="hawklet"&&(f*=.2,g*=.2),Id(i),i.kb<=0?(i.vx+=(f*i.spd-i.vx)*.06,i.vy+=(m*i.spd*.6-i.vy)*.06,i.vz+=(g*i.spd-i.vz)*.06):(i.vx*=.9,i.vz*=.9,i.vy*=.9),En(i,t),(i.hitX||i.hitZ)&&(i.vy+=.5)}else{let f=0,m=0,g=0;i.ai==="flee"?s<10?(m=-r/o,g=-a/o,f=1):(m=Math.sin(i.t*.01+i.wander),g=Math.cos(i.t*.013),f=.3):s<(i.ai==="leap"?18:11)&&!e.dead?(m=r/o,g=a/o,f=1):(i.t%180===0&&(i.wander=Math.random()*6.28),m=Math.sin(i.wander),g=Math.cos(i.wander),f=i.t%180<90?.35:0),o<i.hw+.45&&i.ai!=="flee"&&(f=0),Id(i),i.kb<=0?(i.vx+=(m*i.spd*f-i.vx)*.15,i.vz+=(g*i.spd*f-i.vz)*.15):(i.vx*=.92,i.vz*=.92),i.vy-=21*t,i.ai==="leap"&&i.onGround&&s<5&&i.cd<=0&&!e.dead&&(i.vy=6.5,i.vx=r/o*i.spd*1.6,i.vz=a/o*i.spd*1.6,i.cd=90,Snd.play("jump")),i.onGround&&(i.hitX||i.hitZ)&&f>0&&(i.vy=6.2),En(i,t),Y.get(Math.floor(i.x),Math.floor(i.y+.1),Math.floor(i.z))===28&&(i.vy=Math.max(i.vy,1.5))}Math.hypot(i.vx,i.vz)>.2&&(i.yaw=Math.atan2(i.vx,i.vz)),i.dmg>0&&!e.dead&&s<i.hw+.45&&Math.abs(e.y+.25-(i.y+i.h/2))<i.h/2+.45&&us(e,i.dmg,i);let l=i.model,c=l.root;c.position.set(i.x,i.y,i.z);let h=i.yaw-c.rotation.y;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;c.rotation.y+=h*.2;let u=l.p;if(u.wingL){let f=Math.sin(i.t*(i.type==="wasp"?1.6:.5))*.8;u.wingL.rotation.z=f,u.wingR.rotation.z=-f}if(i.type==="snake")for(let f=0;f<6;f++)u["seg"+f].position.x=Math.sin(i.t*.2-f*.9)*.08*(Math.hypot(i.vx,i.vz)>.2?1:.3);for(let f=0;f<4;f++)for(let m of[-1,1,""]){let g=u["leg"+f+m];g&&(g.rotation.x=Math.sin(i.t*.5+f)*.5*(Math.hypot(i.vx,i.vz)>.2?1:0))}u.body&&!i.fly&&(u.body.position.y=(u.body.userData.y0??=u.body.position.y)+(i.ai==="leap"&&!i.onGround?.05:0)),l.shade(i.x,i.y+i.h,i.z,i.flash>0?.8:0)}function Nd(i,t){if(R.frame%40||i.dead)return;let e=Y.surfaceY(i.x,i.z)-i.y,n=R.boss?2:e>12?8:t?10:6;if(R.enemies.filter(u=>!u.minion).length>=n||Math.random()<.3||R.playTime<1200)return;let s=Math.random()*Math.PI*2,r=rnd(18,34),a=Math.floor(i.x+Math.cos(s)*r),o=Math.floor(i.z+Math.sin(s)*r);if(a<2||o<2||a>=ct-2||o>=kt-2)return;let l,c;if(e<10){if(c=Y.topSolid(a,o)+1,c<=zi)return;let u=Y.biomeAt(a,o);t?l=pick(["marten","marten","bat","bat","beetle","spider"]):u===3?l=pick(["snake","snake","wasp","beetle"]):u===2?l=pick(["beetle","hawklet","wasp"]):l=pick(["beetle","beetle","wasp","wasp","snake"]),!t&&Math.random()<.05&&!R.enemies.some(f=>f.type==="goldbeetle")&&(l="goldbeetle",Kt("Ein Goldk\xE4fer! Schnapp ihn dir!","#ffd76a")),l==="hawklet"&&R.enemies.some(f=>f.type==="hawklet")&&(l="wasp"),Gh[l].fly&&(c+=irnd(2,6))}else{l=i.y<20?pick(["spider","spider","bat","beetle"]):pick(["beetle","beetle","bat","snake","spider"]),c=-1;for(let f=0;f<16;f++){let m=Math.floor(i.y)+irnd(-8,8);if(Y.get(a,m,o)===AIR&&Y.get(a,m+1,o)===AIR&&Pe[Y.get(a,m-1,o)]){c=m;break}}if(c<0)return}let h=Gh[l];Ns(h,a+.5,c,o+.5)&&Wa(l,a+.5,c+.02,o+.5)}var Ld={};function Pi(i,t,e,n,s){let r=Ld[i];r||(r=Ld[i]=new cr({map:Ad(i),transparent:!0,alphaTest:.3}));let a=new ea(r.clone());a.scale.set(.42,.42,1),R.scene.add(a);let o={id:i,n:t,x:e,y:n,z:s,vx:rnd(-1.5,1.5),vy:rnd(2,4),vz:rnd(-1.5,1.5),hw:.12,h:.24,age:0,sprite:a,held:!1,magnet:!1};return R.drops.push(o),o}function Pd(i,t){for(let e of R.drops){if(e.age++,!e.held){let a=Math.hypot(t.x-e.x,t.y+.25-e.y,t.z-e.z);if(!t.dead&&(e.magnet||a<2.2&&e.age>25)&&Ha(t.inv,e.id)){e.magnet=!0;let o=9/Math.max(.4,a);if(e.vx=(t.x-e.x)*o*.5,e.vy=(t.y+.3-e.y)*o*.5,e.vz=(t.z-e.z)*o*.5,e.x+=e.vx*i,e.y+=e.vy*i,e.z+=e.vz*i,a<.45){let l=Ji(t.inv,e.id,e.n);l<e.n&&(Snd.play("pickup"),Di(t.x,t.y+.8,t.z,"+"+(e.n-l)+" "+IT[e.id].n,"#f3e3c3")),e.n=l,l?e.magnet=!1:e.dead=!0}}else e.vy-=18*i,e.vx*=.96,e.vz*=.96,En(e,i),e.onGround&&(e.vx*=.8,e.vz*=.8);e.age>3600*5&&(e.dead=!0)}let n=e.sprite;n.position.set(e.x,e.y+.2+Math.sin(e.age*.06)*.05,e.z);let s=Y.light(Math.floor(e.x),Math.floor(e.y+.2),Math.floor(e.z)),r=Math.max(.25,Math.max((s>>4)/15,(s&15)/15));n.material.color.setRGB(r,r,r)}for(let e of R.drops)e.dead&&(R.scene.remove(e.sprite),e.sprite.material.dispose());R.drops=R.drops.filter(e=>!e.dead)}function Ud(i,t,e){let n=t<Y.surfaceY(i,e)-10,s=[["larve",1,3,.8],["harz",1,3,.6],["beere",2,4,.45],["bernstein",1,3,.35],["herzwurzel",1,1,.08]];n&&s.push(["eisen",2,5,.4],["fackel",3,6,.4],["kristall",1,3,.18],["seide",1,2,.2]);let r=!1;for(let[a,o,l,c]of s)Math.random()<c&&(Pi(a,irnd(o,l),i+.5,t+.5,e+.5),r=!0);r||Pi("larve",1,i+.5,t+.5,e+.5),Y.get(i,t,e)!==AIR&&Y.set(i,t,e,AIR),Di(i+.5,t+1,e+.5,"Nest gepl\xFCndert!","#ffe08a"),Ee("nests"),Snd.play("pickup")}function Cd(i,t,e,n,s,r,a,o,l){let c=new ye(new ze(i==="wind"?.5:.12,i==="wind"?.5:.12,i==="wind"?.5:.45),new Ei({color:l||16777215,transparent:!0,opacity:i==="wind"?.5:1}));R.scene.add(c),R.projs.push({kind:i,x:t,y:e,z:n,vx:s,vy:r,vz:a,dmg:o,life:240,m:c})}function Fd(i,t){for(let e of R.projs)e.x+=e.vx*i,e.y+=e.vy*i,e.z+=e.vz*i,e.life--,e.kind==="feather"&&(e.vy-=2*i),e.m.position.set(e.x,e.y,e.z),e.m.lookAt(e.x+e.vx,e.y+e.vy,e.z+e.vz),e.kind==="wind"&&(e.m.rotation.z+=.3,e.m.scale.setScalar(1+Math.sin(e.life*.3)*.2)),Y.solidAt(Math.floor(e.x),Math.floor(e.y),Math.floor(e.z))&&e.kind!=="wind"&&(e.life=0,we.burst(e.x,e.y,e.z,"#c9b08a",4,1.5)),!t.dead&&Math.hypot(t.x-e.x,t.y+.25-e.y,t.z-e.z)<.5&&(us(t,e.dmg,{x:e.x-e.vx,z:e.z-e.vz},R.boss&&R.boss.alive?{kind:"boss",name:Ri[R.boss.kind].name}:{kind:"proj",name:e.kind==="wind"?"einem Windsto\xDF":"einer Feder"}),e.life=0);for(let e of R.projs)e.life<=0&&(R.scene.remove(e.m),e.m.geometry.dispose(),e.m.material.dispose());R.projs=R.projs.filter(e=>e.life>0)}function Od(i){let e=0;for(let n of R.enemies.slice())Math.hypot(n.x-i.x,n.y-i.y,n.z-i.z)<5.5&&(Wh(n,14+BEAKS[i.beak].dmg,{x:i.x,z:i.z,drumKill:!0}),e++);if(R.boss&&R.boss.alive){let n=R.boss.center();Math.hypot(n[0]-i.x,n[1]-i.y,n[2]-i.z)<5.5+2&&R.boss.hurt(14+BEAKS[i.beak].dmg,i)}for(let n=0;n<40;n++){let s=n/40*Math.PI*2;we.add(i.x,i.y+.3,i.z,Math.cos(s)*7,.5,Math.sin(s)*7,"#ffe9b0",.08,26,{grav:0,drag:.92,glow:!0})}Snd.play("boom"),$i(.4),e&&Di(i.x,i.y+1.2,i.z,"Trommelwirbel!","#ffd76a",!0),Ee("drums")}var Xh=[{g:{chitin:5},o:"bernstein",n:1},{g:{stachel:3},o:"bernstein",n:1},{g:{harz:6},o:"bernstein",n:1},{g:{eisen:2},o:"bernstein",n:1},{g:{bernstein:1},o:"fackel",n:8},{g:{bernstein:2},o:"plattform",n:12},{g:{bernstein:3},o:"larvenbrei",n:2},{g:{bernstein:3},o:"nistplatz",n:1},{g:{bernstein:10},o:"herzwurzel",n:1,daily:!0}],hy=["Bernstein gegen Fackeln - fairer geht es nicht!","Ich laufe kopf\xFCber den Stamm hinab. Du nicht, was?","Nachts schlafe ich in meiner H\xF6hle. Solltest du auch.","Die K\xE4ferk\xF6nigin mag Borkenk\xF6der. Ganz sicher.","Chitin, Stacheln, Harz - ich nehme alles!","Tief unten soll ein Wurm so gro\xDF wie ein Baum hausen.","Ein Kleiber verklebt sein Nest mit Lehm. Klug, oder?","Herzwurzeln sind selten. Eine pro Tag, mehr gibt es nicht.","Hast du die alten Spechth\xF6hlen unter der Erde gesehen?","Wenn du am Stamm trommelst, zittern alle K\xE4fer!"],ri={k:null,init(){this.k&&this.k.model&&R.scene.remove(this.k.model.root);let i=Y.spawn[0]+5,t=Y.spawn[2]-3,e=Y.surfaceY(i,t)+1;t:for(let n=3;n<14;n++)for(let s=0;s<16;s++){let r=Math.floor(Y.spawn[0]+Math.cos(s/16*6.283)*n),a=Math.floor(Y.spawn[2]+Math.sin(s/16*6.283)*n),o=Y.surfaceY(r,a);if(Y.get(r,o+1,a)===AIR&&Y.get(r,o+2,a)===AIR&&Y.get(r,o,a)!==28&&Math.abs(o-Y.spawn[1])<4){i=r,t=a,e=o+1;break t}}this.k={home:[i,t],x:i+.5,y:e,z:t+.5,vx:0,vy:0,vz:0,hw:.18,h:.4,stepUp:!0,yaw:0,t:0,walk:0,say:"",sayT:0,model:md()},R.scene.add(this.k.model.root)},near(i){let t=this.k;return t&&Math.hypot(i.x-t.x,i.y-t.y,i.z-t.z)<2.6},update(i,t,e){let n=this.k;if(!n)return;n.t++,e?(n.walk=0,n.yaw=Math.atan2(i.x-n.x,i.z-n.z)):n.walk?(n.vx=Math.sin(n.dir)*1,n.vz=Math.cos(n.dir)*1,n.yaw=n.dir,Math.hypot(n.x-n.home[0],n.z-n.home[1])>6&&(n.dir=Math.atan2(n.home[0]-n.x,n.home[1]-n.z)),Math.random()<.01&&(n.walk=0)):(n.vx=n.vz=0,Math.random()<.008&&(n.walk=1,n.dir=Math.random()*6.28),this.near(i)&&(n.yaw=Math.atan2(i.x-n.x,i.z-n.z))),n.vy-=21*t,En(n,t),n.onGround&&(n.hitX||n.hitZ)&&(n.vy=6),n.sayT>0&&n.sayT--,this.near(i)&&!n.sayT&&Math.random()<.004&&(n.say=pick(hy),n.sayT=300);let s=n.model,r=s.root;r.position.set(n.x,n.y,n.z);let a=n.yaw-r.rotation.y;for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;r.rotation.y+=a*.2;let o=n.walk?Math.abs(Math.sin(n.t*.35))*.06:0;s.p.body.position.y=.16+o,s.p.head.rotation.x=Math.sin(n.t*.04)*.1,s.shade(n.x,n.y+.3,n.z)}};T;clamp;var Wi={me:"#ff3a3a",peer:"#7aff8a",sleep:"#ffd76a",kuno:"#7fa8e0",room:"#c9a26a",boss:"#ff8a00"},uy=[["#5fa83a","Wiese"],["#3f8a2e","Laubwald"],["#8cc04a","Birkenhain"],["#d8742a","Herbstwald"],["#2b5e48","Nadelwald"],["#4f7a3a","Moor"],["#e8f0f8","Schnee"],["#6d6f78","Fels"],["#d8c88a","Sand"],["#3a78c0","Wasser"]],st={wood0:"#1e120c",wood1:"#3a2618",wood2:"#5a3820",wood3:"#8a5a33",wood4:"#b07a45",ink:"#f3e3c3",dim:"#a8937a",gold:"#ffd76a",red:"#ff6a5a",green:"#9ee07a",slot:"#24170f"},uc=[{t:"Picke 5 Holz von einem Baum",h:"Linksklick (halten) auf einen Stamm",ok:i=>Tn(i.inv,"holz")>=5||(R.stats.wood||0)>=5,r:[["harz",2]]},{t:"Kralle dich an einem Stamm fest",h:"Am Stamm W dr\xFCcken, dann hochklettern",ok:()=>R.stats.climbedOnce,r:[["larve",3]]},{t:"Schlecke eine Larve aus Morschholz",h:"Q zielt mit der Zunge auf graues Morschholz",ok:()=>R.stats.licked,r:[["beere",4]]},{t:"Stelle Bretter her",h:"Tab \xF6ffnet Rucksack und Werkbank",ok:()=>R.stats.craft_bretter,r:[["bretter",8]]},{t:"Stelle Fackeln her",h:"Holz + Harz an der Werkbank",ok:()=>R.stats.craft_fackel,r:[["fackel",6]]},{t:"Baue eine Schlafh\xF6hle",h:"10 Holz + 10 Laub, dann setzen (Rechtsklick)",ok:()=>R.stats.nest,r:[["larvenbrei",1]]},{t:"Besuche Kuno den Kleiber",h:"Er wohnt nahe deinem Startpunkt (blau auf der Karte)",ok:()=>R.stats.traded,r:[["bernstein",2]]},{t:"Trommle am Stamm",h:"Festkrallen, dann F: Schockwelle",ok:()=>R.stats.drums,r:[["chitin",4]]},{t:"Schmiede den Bernsteinschnabel",h:"Bernstein liegt gl\xFChend im Gestein",ok:i=>i.beak>=1,r:[["herzwurzel",1]]},{t:"Steige tief hinab (unter H\xF6he 20)",h:"Folge H\xF6hlen nach unten, nimm Fackeln mit",ok:()=>R.stats.deep,r:[["fackel",10]]},{t:"Besiege die Borkenk\xE4fer-K\xF6nigin",h:"Borkenk\xF6der an der Oberfl\xE4che benutzen",ok:()=>R.bosses.queen,r:[["herzwurzel",1]]},{t:"Besiege Nachtschwinge",h:"Mondfeder bei Nacht benutzen",ok:()=>R.bosses.owl,r:[["larvenbrei",3]]},{t:"Besiege den Erdwurm-Koloss",h:"Wurmk\xF6der tief unter der Erde",ok:()=>R.bosses.worm,r:[["kristall",6]]},{t:"Besiege den Habichtk\xF6nig",h:"Sturmfeder am Taghimmel",ok:()=>R.bosses.hawk,r:[]}];function kd(i){let t=uc[R.quest];if(t&&t.ok(i)){for(let[e,n]of t.r){let s=Ji(i.inv,e,n);s&&Pi(e,s,i.x,i.y+.5,i.z)}Snd.play("lvl"),Kt("Aufgabe erledigt: "+t.t+(t.r.length?"  (+"+t.r.map(([e,n])=>n+" "+IT[e].n).join(", ")+")":""),st.gold),R.quest++,R.questFlash=90}}var Lr=[{id:"pick",n:"Erster Pick",d:"Picke deinen ersten Block ab.",ok:i=>i.broke>=1},{id:"wood",n:"Holzwurm",d:"Picke 150 Holzbl\xF6cke.",ok:i=>i.wood>=150},{id:"fell",n:"Holzf\xE4ller",d:"F\xE4lle 10 B\xE4ume an der Wurzel.",ok:i=>i.felled>=10},{id:"night",n:"Nachtschw\xE4rmer",d:"\xDCberstehe deine erste Nacht.",ok:i=>i.days>=1},{id:"deep",n:"Tiefbohrer",d:"Steige unter H\xF6he 10 hinab.",ok:i=>i.deep10},{id:"nest",n:"Nestr\xE4uber",d:"Pl\xFCndere 10 Vogelnester.",ok:i=>i.nests>=10},{id:"drum",n:"Trommelwirbel",d:"Besiege 10 Gegner mit der Schockwelle.",ok:i=>i.drumKills>=10},{id:"tongue",n:"Lange Zunge",d:"Triff 25 Mal mit der Zunge.",ok:i=>i.tongue>=25},{id:"glide",n:"Segelflieger",d:"Gleite 30 Sekunden am St\xFCck.",ok:i=>i.glideMax>=1800},{id:"hunt",n:"Waldw\xE4chter",d:"Besiege 100 Gegner.",ok:()=>R.kills>=100},{id:"gold",n:"Goldrausch",d:"Fange einen Goldk\xE4fer.",ok:i=>i.gold>=1},{id:"trade",n:"Handelsvogel",d:"Tausche 10 Mal bei Kuno.",ok:i=>i.traded>=10},{id:"sleep",n:"Siebenschl\xE4fer",d:"Verschlafe 3 N\xE4chte.",ok:i=>i.slept>=3},{id:"queen",n:"K\xF6nigsm\xF6rder",d:"Besiege die Borkenk\xE4fer-K\xF6nigin.",ok:()=>R.bosses.queen},{id:"owl",n:"Lichtbringer",d:"Besiege Nachtschwinge.",ok:()=>R.bosses.owl},{id:"worm",n:"Wurmf\xE4nger",d:"Besiege den Erdwurm-Koloss.",ok:()=>R.bosses.worm},{id:"hawk",n:"Herr der L\xFCfte",d:"Besiege den Habichtk\xF6nig.",ok:()=>R.bosses.hawk},{id:"star",n:"Sternschnabel",d:"Stelle den Sternschnabel her.",ok:()=>R.P&&R.P.beak>=4}],An={got:{},pop:[],load(){try{this.got=JSON.parse(localStorage.getItem("peckventure3d_ach")||"{}")}catch{this.got={}}},check(){for(let i of Lr)if(!this.got[i.id]&&i.ok(R.stats)){this.got[i.id]=Date.now(),this.pop.push({a:i,t:300}),Snd.play("win");try{localStorage.setItem("peckventure3d_ach",JSON.stringify(this.got))}catch{}}},count(){return Object.keys(this.got).length}},nt={inv:!1,map:!1,shop:!1,held:null,tip:null,scroll:0,hoverKey:"",iconCache:{},selNameT:0,lastSel:-1,heart:null,heartE:null,layout:null,init(){let i=[".KK.KK.","KRRKRRK","KRWRRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."];this.heart=spriteFromMap(i,{K:"#1a0808",R:"#e0303a",W:"#ffb0b8"}),this.heartE=spriteFromMap(i,{K:"#1a0808",R:"#3a1418",W:"#4a1c20"}),this.cursor=spriteFromMap(["K.....","KK....","KWK...","KWWK..","KWWWK.","KWWKKK","KKWK..","..KK.."],{K:"#1a0c06",W:"#f3e3c3"})},icon(i){return zh(i)},panel(i,t,e,n,s){i=Math.round(i),t=Math.round(t),ctx.fillStyle=st.wood0,ctx.fillRect(i-1,t-1,e+2,n+2),ctx.fillStyle=st.wood3,ctx.fillRect(i,t,e,n),ctx.fillStyle=st.wood4,ctx.fillRect(i,t,e,1),ctx.fillRect(i,t,1,n),ctx.fillStyle=st.wood2,ctx.fillRect(i,t+n-1,e,1),ctx.fillRect(i+e-1,t,1,n),ctx.fillStyle="rgba(58,38,24,0.94)",ctx.fillRect(i+3,t+3,e-6,n-6),ctx.fillStyle="rgba(0,0,0,0.25)",ctx.fillRect(i+3,t+3,e-6,1),ctx.fillStyle="rgba(255,220,160,0.035)";for(let r=t+8;r<t+n-4;r+=6)ctx.fillRect(i+4,r,e-8,1);ctx.fillStyle="#d9b56a";for(let[r,a]of[[i+1,t+1],[i+e-2,t+1],[i+1,t+n-2],[i+e-2,t+n-2]])ctx.fillRect(r,a,1,1);if(s){let r=textW(s)+12,a=Math.round(i+e/2-r/2);ctx.fillStyle=st.wood0,ctx.fillRect(a-1,t-6,r+2,12),ctx.fillStyle=st.wood2,ctx.fillRect(a,t-5,r,10),ctx.fillStyle=st.wood3,ctx.fillRect(a,t-5,r,1),text(s,i+e/2,t-3,st.gold,1,1)}},slot(i,t,e,n,s){ctx.fillStyle=n?st.gold:st.wood0,ctx.fillRect(i-1,t-1,e+2,e+2),ctx.fillStyle=n?"#8a6420":st.wood2,ctx.fillRect(i,t,e,e),ctx.fillStyle=s?"#3a2a1c":st.slot,ctx.fillRect(i+1,t+1,e-2,e-2),ctx.fillStyle="rgba(0,0,0,0.35)",ctx.fillRect(i+1,t+1,e-2,1)},item(i,t,e,n){if(!i)return;let s=this.icon(i.id),r=n>=18?2:1,a=(s.width>8,8*r);ctx.drawImage(s,Math.round(t+n/2-a/2),Math.round(e+n/2-a/2),a,a),i.n>1&&text(i.n,t+n-1,e+n-7,"#ffffff",1,2,"#000")},inRect(i,t,e,n){return mouse.x>=i&&mouse.x<i+e&&mouse.y>=t&&mouse.y<t+n},btn(i,t,e,n,s,r){r=r||{},i=Math.round(i),t=Math.round(t);let a=!r.disabled&&this.inRect(i,t,e,n),o=s+i+t;a&&this.hoverKey!==o&&(this.hoverKey=o,Snd.play("uiHover"));let l=a&&mouse.l?1:0;return ctx.fillStyle=st.wood0,ctx.fillRect(i-1,t-1+l,e+2,n+2),ctx.fillStyle=r.disabled?"#4a3a2c":a?"#a8703c":st.wood3,ctx.fillRect(i,t+l,e,n),ctx.fillStyle=a?"#d8a060":st.wood4,ctx.fillRect(i,t+l,e,1),ctx.fillStyle=st.wood2,ctx.fillRect(i,t+n-1+l,e,1),text(s,i+e/2,t+Math.round(n/2)-3+l,r.disabled?"#7a6a58":a?"#fff4d6":st.ink,1,1),a&&mouse.lp?(Snd.play("ui"),!0):!1},sign(i,t,e,n,s,r,a){i=Math.round(i),t=Math.round(t);let o=this.inRect(i,t,e,n),l="sign"+s;o&&this.hoverKey!==l&&(this.hoverKey=l,Snd.play("uiHover"));let c=o?Math.round(Math.sin(r)*1.5):0;ctx.fillStyle="#c9a26a";for(let u=t-10;u<t;u++)ctx.fillRect(i+10+(u>>1&1),u,1,1),ctx.fillRect(i+e-11+(u>>1&1),u,1,1);let h=i+c;return ctx.fillStyle=st.wood0,ctx.fillRect(h-1,t-1,e+2,n+2),ctx.fillStyle=o?"#b07a45":"#8a5a33",ctx.fillRect(h,t,e,n),ctx.fillStyle=o?"#d8a060":"#a8703c",ctx.fillRect(h,t,e,2),ctx.fillStyle="#5a3820",ctx.fillRect(h,t+n-2,e,2),ctx.fillStyle="rgba(60,30,10,0.35)",ctx.fillRect(h+4,t+5,e-8,1),ctx.fillRect(h+8,t+n-5,e-20,1),ctx.fillStyle="#3a2618",ctx.fillRect(h+10,t+2,1,1),ctx.fillRect(h+e-11,t+2,1,1),text(s,h+e/2,t+Math.round(n/2)-4-(a?3:0),o?"#fff4d6":"#2a160c",1,1,o?"#3a1e0c":"rgba(255,220,170,0.35)"),a&&text(a,h+e/2,t+n/2+2,o?"#ffe9b0":"#4a2a14",1,1,!1),o&&mouse.lp?(Snd.play("ui"),!0):!1},slider(i,t,e,n,s){let r=this.inRect(i-2,t-4,e+4,10);r&&mouse.lp&&(this.drag=s),mouse.l||(this.drag=null),this.drag===s&&(n=clamp((mouse.x-i)/e,0,1)),ctx.fillStyle=st.wood0,ctx.fillRect(i-1,t-1,e+2,4),ctx.fillStyle="#2a1a10",ctx.fillRect(i,t,e,2),ctx.fillStyle=st.gold,ctx.fillRect(i,t,Math.round(e*n),2);let a=Math.round(i+e*n);return ctx.fillStyle=st.wood0,ctx.fillRect(a-3,t-4,7,10),ctx.fillStyle=r||this.drag===s?"#d8a060":st.wood4,ctx.fillRect(a-2,t-3,5,8),n},drawHUD(i){let t=Math.ceil(i.maxhp/20);for(let g=0;g<t;g++){let _=6+g%10*8,d=6+Math.floor(g/10)*8;ctx.drawImage(this.heartE,_,d);let p=clamp(i.hp-g*20,0,20);if(p>0){let y=i.hp<i.maxhp*.25&&(R.frame>>4)%2?1:0,v=Math.ceil(7*p/20);ctx.drawImage(this.heart,0,0,v,7,_,d-y,v,7)}}let e=6+Math.ceil(t/10)*8+1;text(Math.ceil(i.hp)+"/"+i.maxhp,6+Math.min(10,t)*8+3,6,st.ink,1,0);let n=WINGS[i.wings],s=60;ctx.fillStyle=st.wood0,ctx.fillRect(15,e,s+2,6),ctx.fillStyle="#2a1a10",ctx.fillRect(16,e+1,s,4);let r=i.sta/n.sta;ctx.fillStyle=r<.25?"#e8702a":r<.5?"#e8c84a":"#9ee07a",ctx.fillRect(16,e+1,Math.round(s*r),4),ctx.fillStyle="rgba(255,255,255,0.3)",ctx.fillRect(16,e+1,Math.round(s*r),1);for(let g=1;g<5;g++)ctx.fillStyle="rgba(0,0,0,0.35)",ctx.fillRect(16+Math.round(s*g/5),e+1,1,4);ctx.drawImage(this.icon("upg_wings_"+i.wings),5,e-1);let a=(g,_,d,p,y,v)=>{ctx.fillStyle=st.wood0,ctx.fillRect(g-1,e+9,14,14),ctx.fillStyle=d>0?"#3a2a1c":v?"#a8703c":st.wood3,ctx.fillRect(g,e+10,12,12),d>0&&(ctx.fillStyle="rgba(0,0,0,0.5)",ctx.fillRect(g,e+10,12,Math.round(12*d/p))),text(_,g+6,e+13,d>0?"#7a6a58":st.ink,1,1),text(y,g+15,e+13,d>0?"#7a6a58":st.dim,1,0)};if(a(5,"Q",i.tongueCd,30,"Zunge"),a(56,"F",i.drumCd,300,"Trommeln",!!i.cling),this.inv||this.drawQuest(5,e+30),!this.inv&&!this.map&&!this.shop&&!i.dead){let g=Math.round(VW/2),_=Math.round(VH/2),d=i.target,p=d?d.kind==="ent"?"#ff8a6a":"#fff4d6":"rgba(255,244,214,0.55)";if(ctx.fillStyle="rgba(0,0,0,0.5)",ctx.fillRect(g-4,_,9,1),ctx.fillRect(g,_-4,1,9),ctx.fillStyle=p,ctx.fillRect(g-3,_,2,1),ctx.fillRect(g+2,_,2,1),ctx.fillRect(g,_-3,1,2),ctx.fillRect(g,_+2,1,2),d&&d.kind==="block"){let y=T[d.id];if(y&&y.n){let v=y.tier>BEAKS[i.beak].tier;text(y.n,g,_+10,v?"#ff9c7a":st.ink,1,1,"#000");let M=Y.dmg.get(Y.idx(d.x,d.y,d.z));M&&(ctx.fillStyle="#000",ctx.fillRect(g-30/2-1,_+19,32,4),ctx.fillStyle="#ffd76a",ctx.fillRect(g-30/2,_+20,Math.round(30*Math.min(1,M/y.hard)),2))}}else if(d&&d.kind==="ent"&&d.e.maxhp){let y=d.e;if(y!==R.boss){text(y.n,g,_+10,"#ffb09a",1,1,"#000");let v=30;ctx.fillStyle="#000",ctx.fillRect(g-v/2-1,_+19,v+2,4),ctx.fillStyle="#e0303a",ctx.fillRect(g-v/2,_+20,Math.round(v*Math.max(0,y.hp/y.maxhp)),2)}}ri.near(i)&&text("[E] Mit Kuno handeln",g,_+30,st.gold,1,1,"#000"),d&&d.kind==="block"&&d.id===26&&text("Rechtsklick: "+(un()?"schlafen":"Schlafplatz w\xE4hlen"),g,_+30,st.gold,1,1,"#000")}let o=18,l=2,c=10,h=c*(o+l)-l,u=Math.round(VW/2-h/2),f=VH-o-6;this.hotbarRect=[u-3,f-3,h+6,o+6],ctx.fillStyle="rgba(20,12,8,0.55)",ctx.fillRect(u-3,f-3,h+6,o+6);for(let g=0;g<c;g++){let _=u+g*(o+l);this.slot(_,f,o,g===i.sel,!1),this.item(i.inv[g],_,f,o),text((g+1)%10,_+2,f+2,g===i.sel?st.gold:"rgba(243,227,195,0.5)",1,0,!1)}if(i.sel!==this.lastSel&&(this.lastSel=i.sel,this.selNameT=90),this.selNameT>0&&i.inv[i.sel]&&(this.selNameT--,ctx.globalAlpha=Math.min(1,this.selNameT/30),text(IT[i.inv[i.sel].id].n,VW/2,f-10,st.gold,1,1),ctx.globalAlpha=1),this.drawMinimap(i),R.boss&&R.boss.alive){let g=R.boss,_=Math.min(220,VW-140),d=Math.round(VW/2-_/2),p=10;text(Ri[g.kind].name,VW/2,p-1,"#ff9a6a",1,1),ctx.fillStyle=st.wood0,ctx.fillRect(d-1,p+8,_+2,7),ctx.fillStyle="#3a1418",ctx.fillRect(d,p+9,_,5),ctx.fillStyle=g.phase2?"#ff5a3a":"#e0303a",ctx.fillRect(d,p+9,Math.round(_*Math.max(0,g.hp/g.maxhp)),5),ctx.fillStyle="rgba(255,255,255,0.3)",ctx.fillRect(d,p+9,Math.round(_*Math.max(0,g.hp/g.maxhp)),1)}let m=VH-46;for(let g of R.toasts){ctx.globalAlpha=Math.min(1,g.t/30);let _=wrapText(g.s,Math.min(300,VW-40));for(let d=_.length-1;d>=0;d--)text(_[d],VW/2,m,g.col,1,1,"#000"),m-=9;m-=2}if(ctx.globalAlpha=1,R.title){let g=Math.min(1,R.title.t/40,(260-R.title.t)/20);ctx.globalAlpha=clamp(g,0,1),text(R.title.s,VW/2,VH*.26,R.title.col,3,1,"#000"),R.title.sub&&text(R.title.sub,VW/2,VH*.26+26,st.ink,1,1,"#000"),ctx.globalAlpha=1}this.drawFloatTexts(),i.dead&&(ctx.fillStyle=`rgba(30,6,6,${Math.min(.6,i.deadT/80).toFixed(2)})`,ctx.fillRect(0,0,VW,VH),i.deadT>40&&(text(i.deathMsg||"Du bist vom Ast gefallen...",VW/2,VH/2-20,"#ff8a7a",2,1,"#000"),i.deadT>90&&text("Klicke oder dr\xFCcke Leertaste, um aufzuwachen",VW/2,VH/2+6,st.ink,1,1,"#000"))),R.flash>0&&(ctx.fillStyle=`rgba(255,40,30,${(R.flash*.4).toFixed(2)})`,ctx.fillRect(0,0,VW,VH),R.flash*=.9,R.flash<.02&&(R.flash=0))},drawQuest(i,t){let e=uc[R.quest],n=150;if(ctx.fillStyle="rgba(20,12,8,0.6)",ctx.fillRect(i-1,t-1,n+2,e?26:12),R.questFlash>0&&(R.questFlash--,ctx.fillStyle=`rgba(255,215,106,${(R.questFlash/180).toFixed(2)})`,ctx.fillRect(i-1,t-1,n+2,e?26:12)),!e){text("Alle Aufgaben erledigt!",i+3,t+2,st.gold,1,0);return}text("Aufgabe "+(R.quest+1)+"/"+uc.length,i+3,t+2,st.gold,1,0),text(e.t,i+3,t+10,st.ink,1,0),text(e.h,i+3,t+18,st.dim,1,0,!1)},_v:new k,project(i,t,e){let n=this._v.set(i,t,e).project($t.camera);return n.z>1?null:[(n.x*.5+.5)*VW,(-n.y*.5+.5)*VH]},drawFloatTexts(){for(let t of R.texts){let e=this.project(t.x,t.y,t.z);e&&(ctx.globalAlpha=Math.min(1,t.life/20),text(t.s,e[0],e[1],t.col,t.big?2:1,1,"#000"))}ctx.globalAlpha=1;let i=ri.k;if(i&&i.sayT>0){let t=this.project(i.x,i.y+.9,i.z);if(t&&Math.hypot(i.x-R.P.x,i.z-R.P.z)<14){let e=wrapText(i.say,130),n=Math.max(...e.map(o=>textW(o)))+8,s=e.length*8+4,r=Math.round(clamp(t[0]-n/2,2,VW-n-2)),a=Math.round(t[1]-s-4);ctx.globalAlpha=Math.min(1,i.sayT/20),ctx.fillStyle="#1e120c",ctx.fillRect(r-1,a-1,n+2,s+2),ctx.fillStyle="#f3e3c3",ctx.fillRect(r,a,n,s),ctx.fillRect(Math.round(t[0])-1,a+s,3,2),e.forEach((o,l)=>text(o,r+4,a+3+l*8,"#3a2618",1,0,!1)),ctx.globalAlpha=1}}},mapCanvas:null,mapImg:null,mapDirty:!0,buildMap(){this.mapCanvas||(this.mapCanvas=document.createElement("canvas"),this.mapCanvas.width=ct,this.mapCanvas.height=kt,this.mapG=this.mapCanvas.getContext("2d"),this.mapImg=this.mapG.createImageData(ct,kt));for(let i=0;i<kt;i++)for(let t=0;t<ct;t++)this.mapPx(t,i);this.mapG.putImageData(this.mapImg,0,0),this.explored=this.explored||new Uint8Array(ct*kt)},mapPx(i,t){let e=Xt-1,n=0,s=(t*ct+i)*Xt;for(;e>0&&(n=Y.b[s+e],!(n&&(Pe[n]||ii[n]===2||n===28)));)e--;let r=T[n],a=r&&r.map?r.map:"#3a78c0",o=parseInt(a.slice(1),16),l=.6+(e-zi)/70,c=(t*ct+i)*4,h=this.mapImg.data;h[c]=clamp((o>>16&255)*l,0,255),h[c+1]=clamp((o>>8&255)*l,0,255),h[c+2]=clamp((o&255)*l,0,255),h[c+3]=255},mapUpdateAround(i,t){for(let e=-2;e<=2;e++)for(let n=-2;n<=2;n++){let s=i+n,r=t+e;s>=0&&r>=0&&s<ct&&r<kt&&this.mapPx(s,r)}this.mapDirty=!0},drawMinimap(i){let n=VW-84-6,s=6;this.mapDirty&&R.frame%20===0&&(this.mapG.putImageData(this.mapImg,0,0),this.mapDirty=!1),ctx.fillStyle=st.wood0,ctx.fillRect(n-3,s-3,90,90),ctx.fillStyle=st.wood3,ctx.fillRect(n-2,s-2,88,88);let r=clamp(Math.round(i.x-84/2),0,ct-84),a=clamp(Math.round(i.z-84/2),0,kt-84);ctx.drawImage(this.mapCanvas,r,a,84,84,n,s,84,84);let o=n+i.x-r,l=s+i.z-a,c=-Pt.yaw;if(ctx.fillStyle="#000",ctx.fillRect(Math.round(o)-2,Math.round(l)-2,5,5),ctx.fillStyle="#ff3a3a",ctx.fillRect(Math.round(o)-1,Math.round(l)-1,3,3),ctx.fillStyle="#fff",ctx.fillRect(Math.round(o+Math.sin(c+Math.PI)*4),Math.round(l+Math.cos(c+Math.PI)*4),1,1),ri.k){let m=n+ri.k.x-r,g=s+ri.k.z-a;m>n&&g>s&&m<n+84&&g<s+84&&(ctx.fillStyle="#7fa8e0",ctx.fillRect(Math.round(m)-1,Math.round(g)-1,3,3))}if(R.boss&&R.boss.alive&&(R.frame>>3)%2){let m=R.boss.center(),g=n+m[0]-r,_=s+m[2]-a;g>n&&_>s&&g<n+84&&_<s+84&&(ctx.fillStyle="#ffb000",ctx.fillRect(Math.round(g)-2,Math.round(_)-2,4,4))}let h=R.time,u=Math.floor(h*24),f=Math.floor((h*24-u)*6)*10;text("Tag "+R.day+"  "+String(u).padStart(2,"0")+":"+String(f).padStart(2,"0"),n+84,s+84+6,un()?"#9ab0ff":st.gold,1,2,"#000"),text(Ds[Y.biomeAt(i.x,i.z)].n+" \xB7 H\xF6he "+Math.floor(i.y),n+84,s+84+15,st.dim,1,2,"#000")},drawMap(i){let e=VW>=420?112:0,n=VW-32-(e?e+8:0),s=VH-32-10;this.panel(10,10,VW-32+12,s+12,"Karte"),this.mapDirty&&(this.mapG.putImageData(this.mapImg,0,0),this.mapDirty=!1);let r=Math.min(n/ct,s/kt)*(this.mapZoom||1);mouse.wheel&&(this.mapZoom=clamp((this.mapZoom||1)*(mouse.wheel<0?1.25:.8),1,6));let a=this.mapZoom>1?i.x:ct/2,o=this.mapZoom>1?i.z:kt/2,l=16+n/2-a*r,c=16+s/2-o*r;ctx.save(),ctx.beginPath(),ctx.rect(16,16,n,s),ctx.clip(),ctx.fillStyle="#10141c",ctx.fillRect(16,16,n,s),ctx.imageSmoothingEnabled=!1,ctx.drawImage(this.mapCanvas,Math.round(l),Math.round(c),Math.round(ct*r),Math.round(kt*r));let h=(u,f,m,g)=>{ctx.fillStyle="#000",ctx.fillRect(Math.round(l+u*r)-g-1,Math.round(c+f*r)-g-1,g*2+3,g*2+3),ctx.fillStyle=m,ctx.fillRect(Math.round(l+u*r)-g,Math.round(c+f*r)-g,g*2+1,g*2+1)};for(let u of Y.rooms||[])h(u[0]+u[3]/2,u[2]+u[4]/2,Wi.room,1);if(h(i.spawn[0],i.spawn[2],Wi.sleep,1),ri.k&&h(ri.k.x,ri.k.z,Wi.kuno,1),R.boss&&R.boss.alive){let u=R.boss.center();h(u[0],u[2],Wi.boss,2)}if(Rt.on)for(let u of Rt.peers.values())u.P&&u.P.model&&u.P.model.root.visible&&(h(u.P.x,u.P.z,Wi.peer,1),text(u.name,Math.round(l+u.P.x*r),Math.round(c+u.P.z*r)-10,Wi.peer,1,1,"#000"));h(i.x,i.z,(R.frame>>4)%2?Wi.me:"#ffffff",2),ctx.restore(),e&&this.drawLegend(VW-16-e,16,e,s),text(this.touch?"Schlie\xDFen: Knopf oben":"Mausrad: Zoom  \xB7  M: schlie\xDFen",16+n/2,VH-16-2,st.dim,1,1)},drawLegend(i,t,e,n){ctx.fillStyle="rgba(18,10,6,0.55)",ctx.fillRect(i,t,e,n);let s=t+5,r=o=>{text(o,i+6,s,st.gold,1,0),s+=11},a=(o,l,c)=>{s>t+n-10||(ctx.fillStyle="#000",ctx.fillRect(i+6,s-1,9,9),ctx.fillStyle=o,c?ctx.fillRect(i+8,s+1,5,5):ctx.fillRect(i+7,s,7,7),text(l,i+19,s,st.ink,1,0),s+=10)};r("Zeichen"),a(Wi.me,"Du",!0),Rt.on&&a(Wi.peer,"Mitspieler",!0),a(Wi.sleep,"Schlafplatz",!0),a(Wi.kuno,"Kuno (H\xE4ndler)",!0),a(Wi.room,"Nest-Versteck",!0),R.boss&&R.boss.alive&&a(Wi.boss,"Boss",!0),s+=4,r("Gel\xE4nde");for(let[o,l]of uy)a(o,l,!1);s<t+n-22&&(s+=4,wrapText("Hell = hoch, dunkel = tief",e-10).forEach(o=>{s<t+n-8&&(text(o,i+6,s,st.dim,1,0),s+=9)}))},recipesVisible(i){return RECIPES.filter(t=>!t.u||i[t.u]===t.t-1)},canCraft(i,t){for(let e in t.i)if(Tn(i.inv,e)<t.i[e])return!1;return!0},craft(i,t,e){if(!this.canCraft(i,t)){Snd.play("fail");return}if(t.o&&!Ha(i.inv,t.o)){Kt("Kein Platz im Rucksack!","#ffb070");return}for(let n in t.i)Va(i.inv,n,t.i[n]);if(t.u){i[t.u]=t.t;let n=UPG[t.u][t.t];Snd.play("lvl"),Kt("Neu: "+n.n+"!",st.gold),t.u==="wings"&&(i.sta=n.sta),e.rebuildModel()}else{R.stats["craft_"+t.o]=1;let n=Ji(i.inv,t.o,t.n);n&&Pi(t.o,n,i.x,i.y+.5,i.z),Snd.play("craft")}Ee("crafted")},recipeName(i){return i.u?UPG[i.u][i.t].n:IT[i.o].n},recipeIcon(i){return i.u?"upg_"+i.u+"_"+i.t:i.o},drawInventory(i,t){let u=Math.round(VW/2-190),f=Math.max(30,Math.round(VH/2-172/2)-10),m=u+210+10,g=f,_=168,d=u,p=f+92+14,y=210;this.layout={ix:u,iy:f,iw:210,ih:92,cx:m,cy:g,cw:160,ch:_,ex:d,ey:p,ew:y,eh:62},this.tip=null,ctx.fillStyle="rgba(10,6,4,0.45)",ctx.fillRect(0,0,VW,VH),this.panel(u,f,210,92,"Rucksack");let v=keys.ShiftLeft||keys.ShiftRight;for(let I=0;I<4;I++)for(let L=0;L<10;L++){let P=I*10+L,F=u+6+L*20,z=f+8+I*20,D=this.inRect(F,z,18,18);this.slot(F,z,18,P===i.sel,D),I===0&&(ctx.fillStyle="rgba(255,215,106,0.07)",ctx.fillRect(F+1,z+1,16,16)),this.item(i.inv[P],F,z,18),D&&(i.inv[P]&&(this.tip={item:i.inv[P].id}),mouse.lp&&this.clickSlot(i,P,v),mouse.rp&&this.rclickSlot(i,P))}this.panel(d,p,y,62,"Ausr\xFCstung"),[["beak","Schnabel",I=>I.dmg+" Schaden \xB7 Stufe "+I.tier],["armor","Gefieder",I=>I.def+" Verteidigung"],["wings","Schwingen",I=>I.sta+" Ausdauer"]].forEach(([I,,L],P)=>{let F=UPG[I][i[I]],z=p+8+P*15;ctx.drawImage(this.icon("upg_"+I+"_"+i[I]),d+8,z,8,8),text(F.n,d+20,z+1,st.ink,1,0),text(L(F),d+y-8,z+1,st.dim,1,2)});let A=Object.values(R.bosses).reduce((I,L)=>I+L,0);text("Bosse "+A+"/4",d+8,p+62-11,st.gold,1,0),["queen","owl","worm","hawk"].forEach((I,L)=>{let P=d+60+L*11,F=p+62-12;ctx.fillStyle=st.wood0,ctx.fillRect(P,F,9,9),ctx.fillStyle=R.bosses[I]?"#ffd76a":"#3a2a1c",ctx.fillRect(P+1,F+1,7,7),this.inRect(P,F,9,9)&&(this.tip={txt:Ri[I].name,sub:R.bosses[I]?"Besiegt":"Noch nicht besiegt"})}),text("Max. Leben "+i.maxhp,d+y-8,p+62-11,"#ff8a9a",1,2),this.panel(m,g,160,_,"Werkbank");let S=this.recipesVisible(i).slice().sort((I,L)=>(this.canCraft(i,L)?1:0)-(this.canCraft(i,I)?1:0)),x=17,w=Math.floor((_-14)/x);this.inRect(m,g,160,_)&&mouse.wheel&&(this.scroll=clamp(this.scroll+mouse.wheel,0,Math.max(0,S.length-w))),this.scroll=clamp(this.scroll,0,Math.max(0,S.length-w));for(let I=0;I<w&&I+this.scroll<S.length;I++){let L=S[I+this.scroll],P=g+7+I*x,F=m+6,z=this.canCraft(i,L),D=this.inRect(F,P,148,x-1);ctx.fillStyle=D?z?"#5a3c22":"#3e2a1c":I%2?"rgba(0,0,0,0.12)":"rgba(0,0,0,0)",ctx.fillRect(F,P,148,x-1),ctx.drawImage(this.icon(this.recipeIcon(L)),F+3,P+3,8,8),L.u&&(ctx.fillStyle=st.gold,ctx.fillRect(F+1,P+2,1,10)),text(this.recipeName(L),F+16,P+4,z?st.ink:"#7a6a58",1,0,z?void 0:!1),L.n>1&&text("x"+L.n,F+160-15,P+4,z?st.green:"#6a5a48",1,2,!1),D&&(this.tip={recipe:L},mouse.lp&&this.craft(i,L,t))}if(S.length>w){let I=_-14,L=Math.max(8,I*w/S.length),P=g+7+(I-L)*this.scroll/(S.length-w);ctx.fillStyle="#2a1a10",ctx.fillRect(m+160-5,g+7,2,I),ctx.fillStyle=st.wood4,ctx.fillRect(m+160-5,Math.round(P),2,Math.round(L))}if(this.held&&mouse.lp&&!this.inRect(u-4,f-8,218,104)&&!this.inRect(m-4,g-8,168,_+12)&&!this.inRect(d-4,p-8,y+8,74)){let I=Pi(this.held.id,this.held.n,i.x+Math.sin(i.yaw)*.6,i.y+.5,i.z+Math.cos(i.yaw)*.6);I.age=-40,this.held=null}},clickSlot(i,t,e){let n=i.inv[t];if(e&&n&&!this.held){let s=t<10?[10,40]:[0,10],r=n.id,a=n.n;i.inv[t]=null;let o=i.inv.slice(s[0],s[1]),l=Ji(o,r,a);for(let c=s[0];c<s[1];c++)i.inv[c]=o[c-s[0]];l&&(i.inv[t]={id:r,n:l}),Snd.play("ui");return}if(!this.held){n&&(this.held=n,i.inv[t]=null,Snd.play("ui"));return}if(!n)i.inv[t]=this.held,this.held=null;else if(n.id===this.held.id){let s=Math.min(999-n.n,this.held.n);n.n+=s,this.held.n-=s,this.held.n||(this.held=null)}else i.inv[t]=this.held,this.held=n;Snd.play("ui")},rclickSlot(i,t){let e=i.inv[t];if(!this.held&&e&&e.n>1){let n=Math.ceil(e.n/2);this.held={id:e.id,n},e.n-=n}else this.held&&(!e||e.id===this.held.id)&&(e?e.n++:i.inv[t]={id:this.held.id,n:1},this.held.n--,this.held.n||(this.held=null));Snd.play("ui")},closeInventory(i){if(this.held){let t=Ji(i.inv,this.held.id,this.held.n);t&&Pi(this.held.id,t,i.x,i.y+.5,i.z),this.held=null}this.inv=!1},drawTooltip(i){let t=this.tip;if(!t)return;let e=[];if(t.item){let o=IT[t.item];e.push([o.n,st.gold]),o.heal&&e.push(["Heilt "+o.heal+" Leben",st.green]),o.tile!=null?e.push(["Rechtsklick: setzen",st.dim]):(o.heal||o.use||o.summon)&&e.push(["Rechtsklick: benutzen",st.dim]),o.d&&wrapText(o.d,130).forEach(l=>e.push([l,st.ink]))}else if(t.recipe){let o=t.recipe;if(e.push([this.recipeName(o)+(o.n>1?" x"+o.n:""),st.gold]),o.u){let l=UPG[o.u][o.t];e.push([o.u==="beak"?"Schaden "+l.dmg+" \xB7 bricht Stufe "+l.tier:o.u==="armor"?"Verteidigung "+l.def:"Ausdauer "+l.sta+" \xB7 Flattern kostet "+l.flap,st.green])}else IT[o.o].d&&wrapText(IT[o.o].d,130).forEach(l=>e.push([l,st.dim]));e.push(["Ben\xF6tigt:",st.ink]);for(let l in o.i){let c=Tn(i.inv,l);e.push(["  "+IT[l].n+"  "+c+"/"+o.i[l],c>=o.i[l]?st.green:st.red])}}else t.txt&&(e.push([t.txt,st.gold]),t.sub&&e.push([t.sub,st.ink]));let n=Math.max(...e.map(o=>textW(o[0])))+10,s=e.length*9+6,r=Math.round(mouse.x+10),a=Math.round(mouse.y+8);r+n>VW-2&&(r=Math.round(mouse.x-n-6)),a+s>VH-2&&(a=VH-s-2),ctx.fillStyle=st.wood0,ctx.fillRect(r-1,a-1,n+2,s+2),ctx.fillStyle="rgba(30,18,12,0.96)",ctx.fillRect(r,a,n,s),ctx.fillStyle=st.wood3,ctx.fillRect(r,a,n,1),e.forEach((o,l)=>text(o[0],r+5,a+4+l*9,o[1],1,0))},canTrade(i,t){for(let e in t.g)if(Tn(i.inv,e)<t.g[e])return!1;return!(t.daily&&R.stats.kunoHeart===R.day)},trade(i,t){if(!this.canTrade(i,t)){Snd.play("fail");return}if(!Ha(i.inv,t.o)){Kt("Kein Platz im Rucksack!","#ffb070");return}for(let s in t.g)Va(i.inv,s,t.g[s]);let e=Ji(i.inv,t.o,t.n);e&&Pi(t.o,e,i.x,i.y+.5,i.z),t.daily&&(R.stats.kunoHeart=R.day),Ee("traded"),Snd.play("pickup");let n=ri.k;n.say=["Gerne!","Ein gutes Gesch\xE4ft.","Danke, Specht!","Beehre mich bald wieder."][Math.random()*4|0],n.sayT=100},drawShop(i){let n=Xh.length*19+30,s=Math.round(VW/2-262/2),r=Math.max(16,Math.round(VH/2-n/2));this.layout={shop:[s-4,r-8,270,n+12]},this.tip=null,ctx.fillStyle="rgba(10,6,4,0.4)",ctx.fillRect(0,0,VW,VH),this.panel(s,r,262,n,"Kunos Laden"),text("Bernstein: "+Tn(i.inv,"bernstein"),s+8,r+8,st.gold,1,0,"#000"),text("[E] Schlie\xDFen",s+262-8,r+8,st.dim,1,2,!1),Xh.forEach((a,o)=>{let l=r+20+o*19,c=this.canTrade(i,a);ctx.fillStyle=o%2?"rgba(0,0,0,0.12)":"rgba(255,220,160,0.04)",ctx.fillRect(s+5,l-1,252,18);let h=s+8;for(let f in a.g){let m=Tn(i.inv,f)>=a.g[f];ctx.drawImage(this.icon(f),h,l+4,8,8),text(a.g[f]+" "+IT[f].n,h+11,l+5,m?st.ink:"#c98a7a",1,0,!1),h+=11+textW(a.g[f]+" "+IT[f].n)+4}text(">",s+120,l+5,st.dim,1,1,!1),ctx.drawImage(this.icon(a.o),s+128,l+4,8,8),text((a.n>1?a.n+" ":"")+IT[a.o].n,s+139,l+5,st.ink,1,0,!1),this.inRect(s+124,l,80,19)&&(this.tip={item:a.o});let u=a.daily&&R.stats.kunoHeart===R.day;this.btn(s+262-46,l+1,38,14,u?"Morgen":"Tausch",{disabled:!c})&&this.trade(i,a)})},blocking(){return this.inv||this.map||this.shop||this.chatOpen}};function un(){return R.time<.22||R.time>.79}ARMORS;mixHex;kp;function xi(i){let t=new kn(lc(i));return t.magFilter=be,t.minFilter=be,t.colorSpace=Oe,t}var Xa={scene:null,t:0,pecker:null,build(i){let t=this.scene=new vs;t.fog=new $r(15769712,18,60);let e=new ze(1,1,1),n=[xi("grass_side"),xi("grass_side"),xi("grass_top"),xi("dirt"),xi("grass_side"),xi("grass_side")].map(S=>new Li({map:S})),s=[xi("oak_side"),xi("oak_side"),xi("oak_top"),xi("oak_top"),xi("oak_side"),xi("oak_side")].map(S=>new Li({map:S})),r=xi("leaves"),a=xi("autumnleaf"),o=new Li({map:r,alphaTest:.5,side:Ye}),l=new Li({map:a,alphaTest:.5,side:Ye}),c=(S,x)=>{let w=new ln(e,S,x.length),I=new he;return x.forEach((L,P)=>{I.makeTranslation(L[0]+.5,L[1]+.5,L[2]+.5),w.setMatrixAt(P,I)}),t.add(w),w},h=[],u=[],f=[],m=[],g=(S,x)=>Math.round(Math.sin(S*.3)*.8+Math.cos(x*.25)*.8+Math.sin((S+x)*.15)*1.2);for(let S=-22;S<=22;S++)for(let x=-22;x<=22;x++){if(x*x+S*S>484)continue;let w=g(x,S);h.push([x,w,S]),h.push([x,w-1,S])}let _=(S,x,w,I,L)=>{let P=g(S,x)+1;for(let F=0;F<w;F++)u.push([S,P+F,x]);for(let F=-I;F<=I;F++)for(let z=-I;z<=I;z++)for(let D=-I;D<=I;D++)D*D+F*F*1.4+z*z<I*I+1&&Math.random()>.12&&L.push([S+D,P+w+F,x+z])};_(0,0,9,4,f),_(-9,6,6,3,m),_(8,-7,7,3,f),_(11,9,5,3,m),_(-12,-9,8,3,f),_(-4,14,6,3,f),_(15,0,6,3,m),c(n,h),c(s,u),c(o,f),c(l,m);let d=xi("tallgrass"),p=xi("flower"),y=new is(1,1);for(let S=0;S<220;S++){let x=(Math.random()-.5)*40,w=(Math.random()-.5)*40;if(x*x+w*w>400||Math.abs(x)<1.5&&Math.abs(w)<1.5)continue;let I=new ye(y,new Li({map:Math.random()<.2?p:d,alphaTest:.5,side:Ye}));I.position.set(x,g(Math.round(x),Math.round(w))+1.5,w),I.rotation.y=Math.random()*3;let L=I.clone();L.rotation.y+=Math.PI/2,t.add(I),t.add(L)}let v=this.pecker=Ir();this.base=g(0,0),v.root.position.set(.5,this.base+4.2,1+.22),v.root.rotation.y=Math.PI,t.add(v.root),t.add(new Ms(16767152,5914672,1.1));let M=new Ss(16756848,2.4);M.position.set(-20,14,18),t.add(M),this.sky=i,this.leaves=[];let A=new is(.18,.18);for(let S=0;S<40;S++){let x=new ye(A,new Li({color:Math.random()<.5?14185514:7319102,side:Ye}));x.position.set((Math.random()-.5)*16,Math.random()*14,(Math.random()-.5)*16),t.add(x),this.leaves.push(x)}},update(i,t){this.t+=t;let e=.55+Math.sin(this.t*.07)*.55,n=4.6+Math.sin(this.t*.05)*.6,s=this.base;i.position.set(.5+Math.sin(e)*n,s+5.3+Math.sin(this.t*.13)*.25,1.2+Math.cos(e)*n),i.lookAt(.5-Math.cos(e)*1.3,s+4.75,1.2+Math.sin(e)*1.3);let r=this.pecker.p,a=this.t*1;r.body.rotation.x=-1.25,r.body.position.set(0,.24,-.02),r.tail.rotation.x=.35,r.legL.rotation.x=r.legR.rotation.x=-1.3;let o=a%3<.9?Math.abs(Math.sin(a*16)):0;r.head.rotation.x=1.15-o*.5,r.head.position.z=.2+o*.06;let l=a%6>5.4?Math.sin((a%6-5.4)/.6*Math.PI)*.12:0;this.pecker.root.position.y=this.base+4.2+l;for(let c of this.pecker.mats)c.userData.glow||(c.color.copy(c.userData.base),c.emissive.setRGB(0,0,0));for(let c of this.leaves)c.position.y-=t*.8,c.position.x+=Math.sin(this.t+c.id)*t*.5,c.rotation.x+=t*2,c.rotation.z+=t,c.position.y<0&&(c.position.y=12,c.position.x=(Math.random()-.5)*16,c.position.z=(Math.random()-.5)*16);return o>.95}};var Qt={field:null,val:{},max:{chat:100,name:16,addr:40,srv:24},enter:null,esc:null,focus(i){this.field=i,this.enter=this.esc=null},draw(i,t,e,n,s){let r=this.field===n,a=this.val[n]||"";if(ctx.fillStyle=st.wood0,ctx.fillRect(i-1,t-1,e+2,15),ctx.fillStyle=r?"#2a1a10":"#1e130c",ctx.fillRect(i,t,e,13),a?text(a+(r&&(Date.now()>>9)%2?"_":""),i+4,t+3,st.ink,1,0):text(r?"_":s,i+4,t+3,"#6a5a48",1,0),mouse.lp)if(mouse.x>=i&&mouse.x<i+e&&mouse.y>=t&&mouse.y<t+13)if(Zh.active&&typeof prompt=="function"){mouse.l=!1;let o=prompt(s,a);o!=null&&(this.val[n]=o.slice(0,this.max[n]||24)),n==="chat"&&(this.enter="chat")}else this.focus(n);else r&&n!=="chat"&&(this.field=null)}};addEventListener("keydown",i=>{let t=Qt.field;if(!t)return;let e=Qt.val[t]||"";i.key==="Backspace"?(e=e.slice(0,-1),i.preventDefault()):i.key==="Enter"?Qt.enter=t:i.key==="Escape"?Qt.esc=t:(i.ctrlKey||i.metaKey)&&i.key.toLowerCase()==="v"?navigator.clipboard&&navigator.clipboard.readText().then(n=>{Qt.val[t]=((Qt.val[t]||"")+n.trim()).slice(0,Qt.max[t]||24)}).catch(()=>{}):i.key.length===1&&e.length<(Qt.max[t]||24)&&(e+=i.key,i.preventDefault()),Qt.val[t]=e});var fy="2.2.0",Yn=!!window.peckDesktop,Fs={can(){return!!(Yn&&window.peckDesktop.mpHost||window.PeckNet)},async host(i){if(Yn)return window.peckDesktop.mpHost(i);try{let t=await window.PeckNet.start({port:i});return{ok:!0,port:t.port,ips:t.ips||[]}}catch(t){return{ok:!1,error:t.message||String(t)}}},stop(){try{Yn?window.peckDesktop.mpStop():window.PeckNet&&window.PeckNet.stop()}catch{}},async ips(){try{if(Yn&&window.peckDesktop.lanIPs)return await window.peckDesktop.lanIPs();if(window.PeckNet)return(await window.PeckNet.info()).ips||[]}catch{}return[]}},qa={db:null,open(){return new Promise(i=>{try{let t=indexedDB.open("peckventure3d",1);t.onupgradeneeded=()=>t.result.createObjectStore("s"),t.onsuccess=()=>{this.db=t.result,i(!0)},t.onerror=()=>i(!1)}catch{i(!1)}})},put(i,t){return new Promise(e=>{if(!this.db)return e(!1);let n=this.db.transaction("s","readwrite");n.objectStore("s").put(t,i),n.oncomplete=()=>e(!0),n.onerror=()=>e(!1)})},get(i){return new Promise(t=>{if(!this.db)return t(null);let n=this.db.transaction("s","readonly").objectStore("s").get(i);n.onsuccess=()=>t(n.result||null),n.onerror=()=>t(null)})},del(i){return new Promise(t=>{if(!this.db)return t(!1);let e=this.db.transaction("s","readwrite");e.objectStore("s").delete(i),e.oncomplete=()=>t(!0)})}},qh=["Halte W an einem Stamm, um dich festzukrallen und zu klettern.","Leertaste in der Luft: flattern. Halten: gleiten.","Q schleudert deine Zunge: Larven aus Morschholz, Harz aus St\xE4mmen.","Pickst du einen Baum an der Wurzel, f\xE4llt der ganze Baum.","Am Stamm l\xE4sst F eine Schockwelle durch den Wald rollen.","Bernstein gl\xFCht im Gestein - er ist die W\xE4hrung bei Kuno.","Nachts kannst du in deiner Schlafh\xF6hle bis zum Morgen schlafen.","V wechselt in die Ich-Perspektive. Shift + Mausrad zoomt die Kamera.","Goldk\xE4fer fliehen - aber sie tragen Sch\xE4tze.","Tief unten leuchten Kristalle. Daf\xFCr brauchst du einen Eisenschnabel."],Rn={rain:0,target:0,t:0,mesh:null,drops:[],flashT:0,init(i){this.mesh=new ln(new ze(.02,.45,.02),new Ei({color:11061488,transparent:!0,opacity:.55}),700),this.mesh.frustumCulled=!1,this.mesh.count=0,i.add(this.mesh),this.drops=[];for(let e=0;e<700;e++)this.drops.push([rnd(-14,14),rnd(0,18),rnd(-14,14),rnd(.8,1.2)]);this.dm=new Be},reset(){this.rain=0,this.target=0,this.t=3600*3},update(i){--this.t<=0&&(this.t=3600*(2+Math.random()*4),this.target=Math.random()<.35?rnd(.5,1):0,this.target>0&&Kt(un()?"Ein Gewitter zieht auf...":"Es beginnt zu regnen.","#9ad0ff")),this.rain+=(this.target-this.rain)*.004,this.rain>.6&&un()&&Math.random()<.002&&(this.flashT=12,setTimeout(()=>Snd.play("boom"),400+Math.random()*900)),this.flashT>0&&this.flashT--,$t.uniforms.uFlash.value=this.flashT>0?this.flashT%4<2?.9:.3:0;let t=$t.camera.position,e=Math.floor(this.drops.length*this.rain),n=Y.biomeAt(t.x,t.z)===2,s=0;if(e>0)for(let r=0;r<e;r++){let a=this.drops[r];a[1]-=(n?.06:.5)*a[3],n&&(a[0]+=Math.sin(R.frame*.02+r)*.01),a[1]<-8&&(a[1]=rnd(10,18),a[0]=rnd(-14,14),a[2]=rnd(-14,14));let o=t.x+a[0],l=t.y+a[1],c=t.z+a[2],h=Math.floor(o),u=Math.floor(c);h<0||u<0||h>=ct||u>=kt||Y.height[u*ct+h]>=l||(this.dm.position.set(o,l,c),this.dm.scale.set(n?4:1,n?.12:1,n?4:1),this.dm.updateMatrix(),this.mesh.setMatrixAt(s++,this.dm.matrix))}this.mesh.count=s,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.material.color.set(n?16777215:11061488),R.frame%240===0&&i.y>Y.surfaceY(i.x,i.z)-4&&Math.random()<.4&&(!un()&&this.rain<.3?Snd.play("bird"):un()&&Snd.play("owlFar"))}},fc={prev:[],active:!1,held:{},setKey(i,t){t&&!keys[i]&&(kp[i]=!0),t?(keys[i]=!0,this.held[i]=1):this.held[i]&&(keys[i]=!1,delete this.held[i])},poll(){let i=navigator.getGamepads?navigator.getGamepads():[],t=null;for(let u of i)if(u&&u.connected){t=u;break}if(!t)return;let e=u=>!!(t.buttons[u]&&t.buttons[u].pressed),n=u=>{let f=t.axes[u]||0;return Math.abs(f)>.18?f:0},s=u=>e(u)&&!this.prev[u];if((t.buttons.some(u=>u.pressed)||t.axes.some(u=>Math.abs(u)>.3))&&!this.active&&(this.active=!0,Snd.unlock&&Snd.unlock()),!this.active)return;let a=Ci.state==="game"&&!Ci.paused&&!nt.blocking()&&!(R.winShown&&!R.winAck),o=n(0),l=n(1),c=n(2),h=n(3);if(a){this.setKey("KeyA",o<-.35),this.setKey("KeyD",o>.35),this.setKey("KeyW",l<-.35),this.setKey("KeyS",l>.35),this.setKey("Space",e(0)),Ni.dx+=Math.sign(c)*c*c*16,Ni.dy+=Math.sign(h)*h*h*12;let u=e(7)||e(2),f=e(6)||e(1);u&&!mouse.l&&(mouse.lp=!0),mouse.l=u,f&&!mouse.r&&(mouse.rp=!0),mouse.r=f,s(3)&&(kp.KeyQ=!0),s(5)&&(kp.KeyF=!0),(s(4)||s(14))&&(mouse.wheel-=1),s(15)&&(mouse.wheel+=1),s(12)&&(kp.KeyV=!0),s(13)&&(kp.KeyE=!0),s(11)&&(kp.KeyM=!0)}else["KeyA","KeyD","KeyW","KeyS","Space"].forEach(u=>this.setKey(u,!1)),mouse.x<0&&(mouse.x=VW/2,mouse.y=VH/2),mouse.x=clamp(mouse.x+(o+c)*3.2,0,VW-1),mouse.y=clamp(mouse.y+(l+h)*3.2,0,VH-1),s(0)&&(mouse.lp=!0),mouse.l=e(0),s(1)&&(kp.Escape=!0),s(2)&&(mouse.rp=!0),e(12)&&(mouse.wheel-=s(12)?1:0),s(13)&&(mouse.wheel+=1);s(9)&&(kp.Escape=!0),s(8)&&(kp.Tab=!0);for(let u=0;u<t.buttons.length;u++)this.prev[u]=e(u)}},Kh=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,Zh={active:Kh,stick:null,look:null,btns:{},menuId:null,layout(){let i=(t,e,n,s,r)=>({x:t,y:e,r:n,label:s,k:r});return[i(VW-32,VH-42,19,"Flug","jump"),i(VW-78,VH-28,16,"Pick","peck"),i(VW-72,VH-70,13,"Setz","place"),i(VW-30,VH-90,12,"Q","tongue"),i(VW-112,VH-58,12,"F","drum")]},topBtns(){let n=Math.round(VW/2-61);return[["Tasche","inv"],["Karte","map"],["Pause","pause"]].map(([s,r],a)=>({x:n+a*42,y:3,w:38,h:14,label:s,k:r}))},closeVisible(){return this.active&&Ci.state==="game"&&!Ci.paused&&nt.blocking()&&!nt.chatOpen},closeBtn(){return{x:Math.round(VW/2-30),y:2,w:60,h:14}},inGame(){return Ci.state==="game"&&!Ci.paused&&!nt.blocking()&&!(R.winShown&&!R.winAck)&&!(R.P&&R.P.dead)},pos(i){let t=cv.getBoundingClientRect();return[(i.clientX-t.left)/SCALE,(i.clientY-t.top)/SCALE]},init(){cv.style.touchAction="none";let i={passive:!1};cv.addEventListener("touchstart",e=>{e.preventDefault(),this.activate();for(let n of e.changedTouches)this.start(n)},i),cv.addEventListener("touchmove",e=>{e.preventDefault();for(let n of e.changedTouches)this.move(n)},i);let t=e=>{e.preventDefault();for(let n of e.changedTouches)this.end(n)};cv.addEventListener("touchend",t,i),cv.addEventListener("touchcancel",t,i)},activate(){this.active||(this.active=!0),nt.touch=!0,Ci.noLock=!0,Snd.unlock()},start(i){let[t,e]=this.pos(i),n=i.identifier;if(this.closeVisible()){let r=this.closeBtn();if(t>=r.x&&t<r.x+r.w&&e>=r.y&&e<r.y+r.h){kp.Escape=!0;return}}if(!this.inGame()){this.menuId=n,mouse.x=t,mouse.y=e,mouse.l=!0,mouse.lp=!0;return}for(let r of this.topBtns())if(t>=r.x&&t<r.x+r.w&&e>=r.y&&e<r.y+r.h){r.k==="inv"?kp.Tab=!0:r.k==="map"?kp.KeyM=!0:kp.Escape=!0;return}let s=nt.hotbarRect;if(s&&t>=s[0]&&t<s[0]+s[2]&&e>=s[1]&&e<s[1]+s[3]){R.P.sel=clamp(Math.floor((t-s[0]-3)/20),0,9);return}for(let r of this.layout())if(Math.hypot(t-r.x,e-r.y)<r.r+4){this.press(r.k,!0),this.btns[n]=r.k;return}if(t<VW*.42&&!this.stick){this.stick={id:n,ox:t,oy:e,x:t,y:e};return}this.look||(this.look={id:n,x:t,y:e})},move(i){let[t,e]=this.pos(i),n=i.identifier;if(this.menuId===n){mouse.x=t,mouse.y=e;return}if(this.stick&&this.stick.id===n){this.stick.x=t,this.stick.y=e,this.applyStick();return}this.look&&this.look.id===n&&(Ni.dx+=(t-this.look.x)*SCALE*1.5,Ni.dy+=(e-this.look.y)*SCALE*1.5,this.look.x=t,this.look.y=e)},end(i){let t=i.identifier;if(this.menuId===t){mouse.l=!1,this.menuId=null;return}if(this.btns[t]){this.press(this.btns[t],!1),delete this.btns[t];return}if(this.stick&&this.stick.id===t){this.stick=null,this.applyStick();return}this.look&&this.look.id===t&&(this.look=null)},applyStick(){let i=this.stick,t=0,e=0;if(i){t=i.x-i.ox,e=i.y-i.oy;let n=Math.hypot(t,e);n>26&&(i.ox=i.x-t/n*26,i.oy=i.y-e/n*26)}keys.KeyA=t<-6,keys.KeyD=t>6,keys.KeyW=e<-6,keys.KeyS=e>6},press(i,t){i==="jump"?(t&&!keys.Space&&(kp.Space=!0),keys.Space=t):i==="peck"?(t&&(mouse.lp=!0),mouse.l=t):i==="place"?(t&&(mouse.rp=!0),mouse.r=t):i==="tongue"&&t?kp.KeyQ=!0:i==="drum"&&t&&(kp.KeyF=!0)},release(){!this.stick&&!Object.keys(this.btns).length||(this.stick=null,this.look=null,this.btns={},keys.KeyA=keys.KeyD=keys.KeyW=keys.KeyS=keys.Space=!1,mouse.l=mouse.r=!1)},draw(){if(!this.active)return;if(this.closeVisible()){let s=this.closeBtn();ctx.fillStyle=st.wood0,ctx.fillRect(s.x-1,s.y-1,s.w+2,s.h+2),ctx.fillStyle="#8a3a22",ctx.fillRect(s.x,s.y,s.w,s.h),text("Schlie\xDFen",s.x+s.w/2,s.y+4,"#ffe9c0",1,1)}if(!this.inGame()){this.release();return}ctx.save();let i=this.stick,t=i?i.ox:46,e=i?i.oy:VH-52;ctx.globalAlpha=i?.5:.25,ctx.fillStyle="#120a06",ctx.beginPath(),ctx.arc(t,e,26,0,7),ctx.fill(),ctx.globalAlpha=i?.85:.4,ctx.fillStyle="#f3e3c3",ctx.beginPath(),ctx.arc(i?i.x:t,i?i.y:e,10,0,7),ctx.fill();let n=new Set(Object.values(this.btns));for(let s of this.layout())ctx.globalAlpha=n.has(s.k)?.75:.42,ctx.fillStyle=n.has(s.k)?"#c8761e":"#120a06",ctx.beginPath(),ctx.arc(s.x,s.y,s.r,0,7),ctx.fill(),ctx.globalAlpha=.9,ctx.strokeStyle="#f3e3c3",ctx.lineWidth=1,ctx.beginPath(),ctx.arc(s.x,s.y,s.r-.5,0,7),ctx.stroke(),ctx.globalAlpha=1,text(s.label,Math.round(s.x),Math.round(s.y-3),"#ffe9c0",1,1,"#000");for(let s of this.topBtns())ctx.globalAlpha=.55,ctx.fillStyle="#120a06",ctx.fillRect(s.x,s.y,s.w,s.h),ctx.globalAlpha=1,text(s.label,s.x+s.w/2,s.y+4,"#ffe9c0",1,1);ctx.restore()}},Yh={invOpen:!1,hitEnemy(i,t,e,n){i===R.boss?R.boss.hurt(t,e):Wh(i,t,e,n)},spawnDrop:Pi,lootNest:Ud,drumShock:Od,rebuildModel(){Uh(R.P)},sleep(i){Ci.sleep(i)},useItem(i,t,e){if(e.heal){if(i.hp>=i.maxhp){Kt("Du bist satt.","#c9e88a");return}i.hp=Math.min(i.maxhp,i.hp+e.heal),t.n--,t.n||(i.inv[i.sel]=null),Snd.play("eat"),Di(i.x,i.y+.9,i.z,"+"+e.heal,"#9ee07a"),Ee("eaten"),we.burst(i.x,i.y+.5,i.z,"#9ee07a",6,1.5)}else if(e.use==="maxhp"){if(i.maxhp>=300){Kt("Dein Herz ist schon riesig.","#ffb070");return}i.maxhp+=20,i.hp+=20,t.n--,t.n||(i.inv[i.sel]=null),Snd.play("heal"),Kt("+20 maximales Leben!","#ff8a9a")}else e.summon&&Vh(e.summon,i)&&(t.n--,t.n||(i.inv[i.sel]=null))}};function dy(){Rt.handlers.mapAround=(i,t)=>nt.mapUpdateAround(i,t),Rt.handlers.timeMsg=()=>({t:"time",time:R.time,day:R.day,rain:Rn.target}),Rt.handlers.weather=i=>{Rn.target=i||0},Rt.handlers.needWorld=i=>{Rt.send({t:"world",to:i.id,world:Y.serialize(),meta:{seed:Y.seed,spawn:Y.spawn,rooms:Y.rooms},time:R.time,day:R.day,rain:Rn.target}),Kt(i.name+" kommt dazu...","#9ee07a")},Rt.handlers.world=i=>Ci.receiveWorld(i),Rt.handlers.lost=()=>{if(Ci.state!=="menu"){if(Rt.isHost){Kt("Mehrspieler-Verbindung beendet.","#ff9c7a");return}Ci.mpErr=Rt.dedicated?"Die Verbindung zum Server wurde getrennt.":"Die Verbindung zum Host wurde getrennt.",Ci.toMenu(),Ci.screen="mp"}}}var Ci={state:"menu",screen:"main",paused:!1,pauseScreen:"main",gen:null,genMsg:"",genP:0,tip:qh[0],tipT:0,hasSave:!1,info:null,savedFlash:0,autosaveT:0,last:0,acc:0,menuT:0,logo:null,async boot(){resize(),$t.init(document.getElementById("gl")),R.scene=$t.scene,we.init($t.scene),Rn.init($t.scene),nt.init(),An.load(),dy(),Zh.init(),Kh&&!opts.mobileInit&&(Object.assign(opts,{mobileInit:1,rd3:64,res3:.75,bloom3:!1,shadows3:!1}),saveOpts(),$t.applyOpts()),Kh&&(this.noLock=!0,nt.touch=!0),Qt.val.name=opts.mpName||"Specht"+(100+Math.floor(Math.random()*900)),Qt.val.addr=opts.mpAddr||"",Xa.build();let i=this.makeMenuBg();Xa.scene.background=i,this.menuPass(),await qa.open(),this.info=await qa.get("info"),this.hasSave=!!this.info,this.tip=pick(qh),Snd.setTrack("menu"),addEventListener("keydown",()=>{fc.active=!1}),addEventListener("mousemove",n=>{Math.abs(n.movementX)+Math.abs(n.movementY)>2&&(fc.active=!1),document.pointerLockElement===cv?(Ni.dx+=n.movementX,Ni.dy+=n.movementY):this.noLock&&this.state==="game"&&!this.paused&&!nt.blocking()&&(Ni.dx+=n.movementX*1.4,Ni.dy+=n.movementY*1.4)}),document.addEventListener("pointerlockchange",()=>{!this.noLock&&document.pointerLockElement!==cv&&this.state==="game"&&!nt.blocking()&&!R.P.dead&&!this.paused&&!R.sleepT&&(this.paused=!0,this.pauseScreen="main")}),cv.addEventListener("mousedown",()=>{this.state==="game"&&!this.paused&&!nt.blocking()&&!this.locked()&&this.lock()});let t=n=>{let s=Math.min(100,n-(this.last||n));this.last=n,this.state==="game"&&!this.paused&&!document.hidden&&$t.autoScale(s),this.fpsT=(this.fpsT||0)+s,this.fpsN=(this.fpsN||0)+1,this.fpsT>=500&&(this.fps=Math.round(this.fpsN*1e3/this.fpsT),this.fpsT=0,this.fpsN=0),this.acc+=s;let r=0;fc.poll();let a={lp:mouse.lp,rp:mouse.rp,mp:mouse.mp,wheel:mouse.wheel};for(;this.acc>=1e3/60&&r<4;)this.update(1/60),endInput(),this.acc-=1e3/60,r++;r===4&&(this.acc=0),r>0?(Object.assign(mouse,a),this.render(s/1e3),mouse.lp=mouse.rp=mouse.mp=!1,mouse.wheel=0):(Object.assign(mouse,{lp:!1,rp:!1,mp:!1,wheel:0}),this.render(s/1e3),Object.assign(mouse,a)),requestAnimationFrame(t)};requestAnimationFrame(t);let e=/quick(\d*)/.exec(location.hash);e&&this.newWorld(+e[1]||12345)},locked(){return this.noLock||fc.active||document.pointerLockElement===cv},lock(){if(this.noLock)return;let i=()=>{this.noLock=!0,Kt("Maus kann nicht gefangen werden - bewege die Maus zum Umschauen.","#c9e88a")};try{let t=cv.requestPointerLock({unadjustedMovement:!0});t&&t.catch&&t.catch(()=>{try{let e=cv.requestPointerLock();e&&e.catch&&e.catch(i)}catch{i()}})}catch{try{cv.requestPointerLock()}catch{i()}}},unlock(){document.pointerLockElement&&document.exitPointerLock()},makeMenuBg(){let i=document.createElement("canvas");i.width=4,i.height=256;let t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#3a4a8a"),e.addColorStop(.45,"#c87a6a"),e.addColorStop(.75,"#f0a070"),e.addColorStop(1,"#f0c890"),t.fillStyle=e,t.fillRect(0,0,4,256);let n=new kn(i);return n.colorSpace=Oe,n},menuPass(){$t.composer.passes[0].scene=Xa.scene,this.inMenuScene=!0},gamePass(){$t.composer.passes[0].scene=$t.scene,this.inMenuScene=!1},newWorld(i){this.state="loading",this.unlock(),this.gen=Y.generate(i||Math.random()*1e9|0),this.genMsg="Samen werden gepflanzt",this.genP=0,this.loadPhase="gen",this.fresh=!0},async continueGame(){this.state="loading",this.genMsg="Spielstand wird geladen",this.genP=.1,this.loadPhase="wait";let i=await qa.get("save");if(!i){Kt("Kein Spielstand gefunden.","#ff9c7a"),this.state="menu";return}setTimeout(()=>{try{Y.deserialize(i.world,i.meta),Object.assign(R,{time:i.time,day:i.day,bosses:i.bosses,won:i.won,winShown:i.won,winAck:i.winAck!==!1,playTime:i.playTime||0,kills:i.kills||0,stats:i.stats||{},quest:i.quest||0});let t=Ph();Object.assign(t,i.P),this.fresh=!1,this.pendingP=t,this.loadPhase="mesh",this.genMsg="Wald wird aufgebaut"}catch(t){console.error(t),Kt("Spielstand besch\xE4digt.","#ff9c7a"),this.state="menu"}},30)},startGame(){for(let n of R.enemies.slice())Us(n);for(let n of R.drops)R.scene.remove(n.sprite);R.boss&&R.boss.remove(),Object.assign(R,{enemies:[],drops:[],projs:[],boss:null,toasts:[],texts:[],title:null,frame:0,shake:0,sleepT:0}),this.fresh?(Object.assign(R,{time:.3,day:1,stats:{},quest:0,bosses:{queen:0,owl:0,worm:0,hawk:0},won:!1,winShown:!1,winAck:!1,playTime:0,kills:0}),R.P=Ph(),hn("Peckventure","Ein neuer Morgen im "+Ds[Y.biomeAt(Y.spawn[0],Y.spawn[2])].n,"#ffe08a"),setTimeout(()=>Kt("Tipp: Tab \xF6ffnet Rucksack und Werkbank. Klick ins Spiel, um die Maus zu fangen.","#c9e88a"),4500)):R.P=this.pendingP;let i=this.mpJoin&&this.mpJoin.player;if(i&&i.P){Object.assign(R.P,i.P);for(let n of["bosses","stats","quest","kills","playTime","won","winAck"])i[n]!==void 0&&(R[n]=i[n]);R.winShown=!!R.won}Uh(R.P),ri.init(),nt.buildMap(),Y.onChange=(n,s,r,a)=>{nt.mapUpdateAround(n,r),Rt.queueBlock(n,s,r,a)},Pt.pitch=-.2,Pt.cx=0,Pt.curDist=0;let t=0,e=-1;for(let n=0;n<16;n++){let s=n/16*Math.PI*2,r=Math.sin(s),a=Math.cos(s),o=Y.raycast(R.P.x,R.P.y+.6,R.P.z,r,.2,a,6,c=>ni[c]===1),l=o?o.t:6;l>e+.01&&(e=l,t=s)}if(Pt.yaw=t,R.P.yaw=t+Math.PI,nt.inv=nt.map=nt.shop=!1,nt.held=null,this.paused=!1,this.state="game",this.autosaveT=0,Rn.reset(),this.gamePass(),Snd.setTrack("day"),this.lock(),this.mpJoin){let n=this.mpJoin;this.mpJoin=null,R.time=n.time,R.day=n.day,Rn.target=n.rain||0,R.title=null,Rt.dedicated?hn(n.server||"Server",i?"Willkommen zur\xFCck!":"Willkommen auf dem Server","#9ee07a"):hn("Mehrspieler","Willkommen in der Welt deines Freundes","#9ee07a"),Rt.ready=!0,Rt.flushPending()}if(this.pendingServer){let n=this.pendingServer;this.pendingServer=null,this.finishServer(n)}},playerData(){let i=R.P;return{P:{x:i.x,y:i.y,z:i.z,hp:Math.max(1,i.hp),maxhp:i.maxhp,inv:i.inv,beak:i.beak,armor:i.armor,wings:i.wings,spawn:i.spawn,sel:i.sel,yaw:i.yaw},bosses:R.bosses,stats:R.stats,quest:R.quest,kills:R.kills,playTime:R.playTime,won:R.won,winAck:R.winAck}},async finishServer(i){hn("Server wird erstellt","einen Moment...","#9ee07a");let t=(Qt.val.name||opts.mpName||"").trim()||"Specht",e=await window.peckDesktop.serverCreate({name:i.name,owner:t,player:i.fromSave?this.playerData():null,world:Y.serialize(),meta:{seed:Y.seed,spawn:Y.spawn,rooms:Y.rooms},time:R.time,day:R.day});if(!e.ok){Kt("Server-Fehler: "+e.error,"#ff6a5a");return}this.srv=e,Kt('Server "'+e.name+'" l\xE4uft - auch wenn du das Spiel schlie\xDFt.',"#9ee07a");for(let n of R.enemies.slice())Us(n);R.boss&&R.boss.remove(),$t.clearSections(),this.joinGame("127.0.0.1:"+e.port)},async refreshServer(){if(Yn&&window.peckDesktop.serverStatus)try{this.srv=await window.peckDesktop.serverStatus()}catch{this.srv=null}},drawServerMenu(){let t=Math.min(VH-30,232),e=Math.round(VW/2-300/2),n=Math.round(Math.max(24,VH/2-t/2+12));nt.panel(e,n,300,t,"Eigener Server"),this.srvAsked||(this.srvAsked=!0,this.refreshServer());let s=this.srv,r=this.srvBusy,a=n+12,o=(c,h)=>{wrapText(c,276).forEach(u=>{text(u,e+12,a,h||st.dim,1,0),a+=9}),a+=3},l=async c=>{if(!this.srvBusy){this.srvBusy=!0,this.mpErr=null;try{await c()}finally{this.srvBusy=!1}}};if(s?s.running?(text('Dein Server "'+s.name+'" l\xE4uft',e+12,a,"#9ee07a",1,0),a+=12,o("Freunde verbinden sich mit "+(s.ips[0]||"deiner IP")+" (oder finden ihn unter Mehrspieler). Er l\xE4uft weiter, auch wenn du Peckventure schlie\xDFt."),nt.btn(e+12,a,130,15,"Beitreten")&&this.joinGame("127.0.0.1:"+s.port),nt.btn(e+300-142,a,130,15,r?"bitte warten...":"Server stoppen")&&l(async()=>{this.srv=await window.peckDesktop.serverStop()}),a+=22):s.exists&&(text('Server-Welt "'+s.name+'" (gestoppt)',e+12,a,st.gold,1,0),a+=12,nt.btn(e+12,a,276,15,r?"startet...":"Server starten")&&l(async()=>{let c=await window.peckDesktop.serverStart();c.ok||(this.mpErr=c.error),await this.refreshServer()}),a+=22):o("Server-Status wird gelesen..."),s&&s.canAutostart&&s.exists&&(nt.btn(e+12,a,276,14,(s.autostart?"[x]":"[ ]")+" Beim Start des Computers mitstarten")&&l(async()=>{this.srv=await window.peckDesktop.serverAutostart(!s.autostart)}),a+=20),s&&!s.running){text(s.exists?"Oder neu erstellen (ersetzt die Server-Welt)":"Neuen Server erstellen",e+12,a,st.gold,1,0),a+=12,text("Name",e+12,a+3,st.dim,1,0),Qt.val.srv==null&&(Qt.val.srv=(Qt.val.name||opts.mpName||"Specht").trim()+"s Server"),Qt.draw(e+60,a,228,"srv","Name des Servers"),a+=18;let c=270/2,h=(Qt.val.srv||"").trim()||"Peckventure-Server";nt.btn(e+12,a,c,15,"Mit neuer Welt")&&(this.pendingServer={name:h,fromSave:!1},Qt.field=null,this.newWorld()),this.hasSave&&nt.btn(e+18+c,a,c,15,"Mit meinem Spielstand")&&(this.pendingServer={name:h,fromSave:!0},Qt.field=null,this.continueGame()),a+=22}return this.mpErr&&wrapText(this.mpErr,276).slice(0,2).forEach((c,h)=>text(c,e+300/2,a+h*9,"#ff8a7a",1,1)),nt.btn(e+300/2-50,n+t-20,100,14,"Zur\xFCck")||Qt.esc?(Qt.esc=null,Qt.field=null,this.screen="mp",this.scanStarted=!1,!0):!1},async openToFriends(){if(!Fs.can()){Kt("Welt \xF6ffnen geht in der PC- und der Handy-App.","#ff9c7a");return}let i=await Fs.host(Ps);if(!i.ok){Kt("Server-Fehler: "+i.error,"#ff6a5a");return}try{await Rt.connect("ws://127.0.0.1:"+i.port,(Qt.val.name||opts.mpName||"").trim()||"Host",!0)}catch(t){Kt("Server-Fehler: "+t.message,"#ff6a5a"),Fs.stop();return}Rt.ips=i.ips,Rt.port=i.port,Rt.say(null,"Welt ge\xF6ffnet! Freunde verbinden sich mit: "+(i.ips[0]||"deiner IP")+(i.port!==Ps?":"+i.port:""),"#9ee07a"),Kt("Welt ist offen f\xFCr Freunde im Netzwerk.","#9ee07a"),Snd.play("lvl")},async joinGame(i){qn.stop();let t=(i||Qt.val.addr||"").trim().replace(/^wss?:\/\//,""),e=(Qt.val.name||"").trim()||"Specht";if(!t){this.mpErr="Bitte die Adresse des Hosts eingeben.";return}opts.mpName=e,i||(opts.mpAddr=t),saveOpts(),/:\d+$/.test(t)||(t+=":"+Ps),this.mpErr=null,this.state="loading",this.loadPhase="wait",this.genMsg="Verbinde mit "+t,this.genP=.05;try{await Rt.connect("ws://"+t,e,!1)}catch(n){this.state="menu",this.screen="mp",this.mpErr=n.message+(location.protocol==="https:"?" (im Browser \xFCber https nicht m\xF6glich - nutze die Desktop-App)":"");return}this.genMsg="Welt wird empfangen",this.genP=.2},receiveWorld(i){this.genMsg="Welt wird aufgebaut",this.genP=.5,setTimeout(()=>{try{Y.deserialize(i.world,i.meta),this.fresh=!0,this.mpJoin=i,this.loadPhase="mesh",this.genMsg="Wald wird aufgebaut"}catch(t){console.error(t),Rt.close(),this.state="menu",this.screen="mp",this.mpErr="Welt konnte nicht geladen werden."}},30)},leaveMP(){Rt.isHost&&Fs.stop(),Rt.close()},startScan(){this.scanStarted=!0,Fs.ips().then(i=>qn.start(i))},drawMPMenu(){this.scanStarted||this.startScan();let i=300,t=Math.min(VH-30,232),e=Math.round(VW/2-i/2),n=Math.round(Math.max(24,VH/2-t/2+12));nt.panel(e,n,i,t,"Mehrspieler"),text("Dein Name",e+12,n+14,st.dim,1,0),Qt.draw(e+90,n+10,i-102,"name","Specht");let s=n+32;text("Offene Welten im WLAN",e+12,s,st.gold,1,0),qn.busy?text("suche... "+Math.round(qn.progress*100)+"%",e+i-12,s,st.dim,1,2):nt.btn(e+i-80,s-3,68,13,"Neu suchen")&&this.startScan(),s+=12;let r=s,a=qn.found.slice(0,4);if(a.length)for(let l of a){let c=(l.dedicated?"Server: "+l.name:(l.name||"Specht")+"s Welt")+"  \xB7  "+l.players+"/"+l.max+" Spieler"+(l.local?"  \xB7  dieses Ger\xE4t":"");nt.btn(e+12,s,i-24,15,c)&&this.joinGame(l.local?"127.0.0.1":l.host),s+=18}else{let l=qn.busy?"Noch nichts gefunden - die Suche l\xE4uft.":"Keine offene Welt gefunden. Der Host muss im selben WLAN sein und seine Welt ge\xF6ffnet haben.";wrapText(l,i-24).slice(0,2).forEach((c,h)=>text(c,e+12,s+3+h*9,st.dim,1,0))}if(s=r+Math.max(2,a.length)*18+4,Yn&&window.peckDesktop.serverStatus&&nt.btn(e+12,r+Math.max(2,a.length)*18+4,i-24,15,"Server erstellen (l\xE4uft dauerhaft)"))return qn.stop(),this.screen="server",this.srvAsked=!1,this.mpErr=null,!1;Yn&&window.peckDesktop.serverStatus&&(s+=20),text("Oder Adresse",e+12,s+4,st.dim,1,0),Qt.draw(e+90,s,i-160,"addr","z. B. 192.168.0.20"),(nt.btn(e+i-64,s,52,13,"Beitreten")||Qt.enter==="addr")&&(Qt.enter=null,Qt.field=null,this.joinGame()),s+=18,this.mpErr&&(wrapText(this.mpErr,i-24).slice(0,2).forEach((l,c)=>text(l,e+i/2,s+c*9,"#ff8a7a",1,1)),s+=20);let o=Fs.can()?'Selbst eine Welt \xF6ffnen: Welt starten, Pause und "F\xFCr Freunde \xF6ffnen" w\xE4hlen. PC und Handy k\xF6nnen zusammen spielen.':"Selbst hosten geht in der PC- und der Handy-App. Hier kannst du beitreten.";return wrapText(o,i-24).slice(0,3).forEach((l,c)=>{s+c*9<n+t-26&&text(l,e+12,s+c*9,st.dim,1,0)}),nt.btn(e+i/2-50,n+t-20,100,14,"Zur\xFCck")||Qt.esc?(Qt.esc=null,Qt.field=null,qn.stop(),this.scanStarted=!1,this.screen="main",!0):!1},drawChat(){if(!Rt.on)return;let i=performance.now(),t=nt.chatOpen,e=Rt.chat.filter(s=>t||i-s.t<1e4).slice(-7),n=VH-56-(t?16:0);for(let s=e.length-1;s>=0;s--){let r=e[s],a=t?1:Math.min(1,(1e4-(i-r.t))/1500),o=(r.name?r.name+": ":"")+r.msg,l=Math.min(textW(o)+6,VW*.55);ctx.globalAlpha=a*.55,ctx.fillStyle="#120a06",ctx.fillRect(4,n-2,l,11),ctx.globalAlpha=a,text(o,7,n,r.col||st.ink,1,0),n-=11}ctx.globalAlpha=1,t&&Qt.draw(4,VH-58,Math.min(260,VW*.5),"chat","Nachricht... (Enter senden, Esc schlie\xDFen)");for(let s of Rt.peers.values()){let r=s.P;if(!r||!r.model||!r.model.root.visible||Math.hypot(r.x-R.P.x,r.y-R.P.y,r.z-R.P.z)>48)continue;let o=nt.project(r.x,r.y+.95,r.z);if(!o)continue;let l=textW(s.name)+6;ctx.globalAlpha=.6,ctx.fillStyle="#120a06",ctx.fillRect(Math.round(o[0]-l/2),Math.round(o[1]-2),l,11),ctx.globalAlpha=1,text(s.name,Math.round(o[0]),Math.round(o[1]),"#ffe9c0",1,1)}text((Rt.dedicated?"Server "+Rt.server:Rt.isHost?"Offen"+(Rt.ips[0]?": "+Rt.ips[0]:" im Netzwerk"):"Mehrspieler")+" \xB7 "+(Rt.peers.size+1)+" Spieler",VW-8,122,"#9ee07a",1,2,"#000")},async save(i){if(Rt.on&&Rt.dedicated){R.P&&!R.P.dead&&(Rt.send({t:"psave",d:this.playerData()}),i||(this.savedFlash=120));return}if(Rt.on&&!Rt.isHost){i||Kt("Im Mehrspieler speichert der Host die Welt.","#ffb070");return}let t=R.P;if(!t||t.dead)return;let e={v:1,world:Y.serialize(),meta:{seed:Y.seed,spawn:Y.spawn,rooms:Y.rooms},time:R.time,day:R.day,bosses:R.bosses,won:R.won,winAck:R.winAck,playTime:R.playTime,kills:R.kills,stats:R.stats,quest:R.quest,P:{x:t.x,y:t.y,z:t.z,hp:Math.max(1,t.hp),maxhp:t.maxhp,inv:t.inv,beak:t.beak,armor:t.armor,wings:t.wings,spawn:t.spawn,sel:t.sel,yaw:t.yaw}},n=await qa.put("save",e);this.info={day:R.day,bosses:Object.values(R.bosses).reduce((s,r)=>s+r,0),time:Date.now(),quest:R.quest},await qa.put("info",this.info),this.hasSave=!0,n?this.savedFlash=120:i||Kt("Speichern fehlgeschlagen!","#ff6a5a")},sleep(i){let t=R.P;t.spawn=[i.x,i.y+1,i.z];let e=R.enemies.some(n=>n.type!=="goldbeetle"&&Math.hypot(n.x-t.x,n.z-t.z)<14);if(Rt.on&&!Rt.isHost&&un()){Kt(Rt.dedicated?"Schlafh\xF6hle gew\xE4hlt. Auf dem Server l\xE4uft die Nacht f\xFCr alle weiter.":"Schlafh\xF6hle gew\xE4hlt. Die Nacht \xFCberspringen kann nur der Host.","#ffe08a");return}un()&&!R.boss&&!e&&!R.sleepT?(R.sleepT=150,Snd.play("heal"),Ee("slept")):un()?(Kt(R.boss?"Du kannst nicht schlafen, solange ein Boss w\xFCtet.":"Feinde in der N\xE4he - an Schlaf ist nicht zu denken.","#ff9c7a"),Snd.play("fail")):(Kt("Schlafh\xF6hle gew\xE4hlt: Hier wachst du k\xFCnftig auf. Nachts kannst du hier schlafen.","#ffe08a"),Snd.play("heal"))},update(i){if(++this.tipT>480&&(this.tipT=0,this.tip=pick(qh)),this.savedFlash>0&&this.savedFlash--,this.state==="loading"){this.loadingUpdate();return}if(this.state==="menu"){kp.Escape&&this.screen!=="main"&&(this.screen="main",Qt.field=null);return}this.gameUpdate(i)},loadingUpdate(){if(this.loadPhase==="gen"&&this.gen){let i=performance.now();for(;performance.now()-i<30;){let t=this.gen.next();if(t.done){this.gen=null,this.loadPhase="mesh",this.genMsg="Wald wird aufgebaut";break}[this.genMsg,this.genP]=t.value}}else if(this.loadPhase==="mesh"){let i=this.fresh?Y.spawn:[this.pendingP.x,0,this.pendingP.z];$t.buildBudget=25,$t.updateChunks(i[0],i[2]);let t=$t.pendingNear(i[0],i[2]);this.genP=.9+t*.1,t>=1&&($t.buildBudget=6,this.startGame())}},gameUpdate(i){let t=R.P;if(nt.chatOpen){Qt.enter==="chat"?(Rt.sendChat(Qt.val.chat||""),nt.chatOpen=!1):(Qt.esc==="chat"||!Rt.on)&&(nt.chatOpen=!1),nt.chatOpen||(Qt.field=null,Qt.enter=Qt.esc=null,this.lock());for(let s in kp)kp[s]=!1}else Rt.on&&(kp.KeyT||kp.Enter)&&!nt.blocking()&&!this.paused&&(nt.chatOpen=!0,Qt.focus("chat"),Qt.val.chat="",kp.KeyT=kp.Enter=!1);if(kp.Escape&&(nt.map?nt.map=!1:nt.shop?nt.shop=!1:nt.inv?nt.closeInventory(t):(this.paused=!this.paused,this.pauseScreen="main",this.paused||this.lock()),!this.paused&&!nt.blocking()?this.lock():this.unlock()),this.paused||R.winShown&&!R.winAck)return;if((kp.Tab||kp.KeyI)&&!nt.shop&&(nt.inv?(nt.closeInventory(t),this.lock()):(nt.inv=!0,this.unlock())),kp.F3&&(opts.fps3=!opts.fps3,saveOpts()),kp.KeyM&&!nt.shop&&(nt.map=!nt.map,nt.map?this.unlock():nt.blocking()||this.lock()),kp.KeyE&&!nt.inv&&!nt.map&&(nt.shop?(nt.shop=!1,this.lock()):ri.near(t)&&(nt.shop=!0,this.unlock(),Snd.play("bird"),ri.k.say=R.stats.traded?"Wieder da? Schau, was ich habe!":"Ein Specht! Lass uns handeln.",ri.k.sayT=180)),nt.shop&&!ri.near(t)&&(nt.shop=!1,this.lock()),Yh.invOpen=nt.inv,R.sleepT>0){if(R.sleepT--,R.frame++,R.sleepT===75){R.time>.5&&(R.day++,Ee("days")),R.time=.24,t.hp=t.maxhp;for(let s of R.enemies.slice())s.type!=="goldbeetle"&&Us(s);Rn.target=0,this.save(!0)}R.sleepT===0&&hn("Guten Morgen","Tag "+R.day+" - ausgeruht und geheilt","#ffe08a"),Oh(t,i),Ga(t,i);return}R.frame++,R.playTime++,R.time+=1/(3600*12),R.time>=1&&(R.time-=1,R.day++,Ee("days"),Kt("Tag "+R.day+" beginnt.","#ffe08a")),t.dead&&t.deadT>90&&(mouse.lp||kp.Space)&&(Ed(t),this.lock()),Td(t,i,nt.blocking()||!this.locked(),Yh),t.gliding?(this.glideRun=(this.glideRun||0)+1,vd("glideMax",this.glideRun)):this.glideRun=0,t.y<20&&(R.stats.deep=1),t.y<10&&(R.stats.deep10=1);let e=un();for(let s of R.enemies.slice())Dd(s,i,t,e);R.boss&&R.boss.update(i,t),Fd(i,t),Pd(i,t),ri.update(t,i,nt.shop),we.update(i);for(let s of R.texts)s.y+=s.vy*i,s.life--;R.texts=R.texts.filter(s=>s.life>0);for(let s of R.toasts)s.t--;R.toasts=R.toasts.filter(s=>s.t>0),R.title&&--R.title.t<=0&&(R.title=null);for(let s of An.pop)s.t--;An.pop=An.pop.filter(s=>s.t>0),Nd(t,e),Rn.update(t),this.ambient(t,e),R.frame%20===0&&kd(t),R.frame%60===0&&An.check(),Oh(t,i),Ga(t,i),Rt.tick(t,i);let n=t.y<Y.surfaceY(t.x,t.z)-10;Snd.setTrack(R.boss&&R.boss.state!=="flee"?"boss":n?"cave":e?"night":"day"),++this.autosaveT>10800&&(this.autosaveT=0,this.save(!0))},ambient(i,t){for(let e=0;e<3;e++){let n=Math.floor(i.x+rnd(-14,14)),s=Math.floor(i.z+rnd(-14,14)),r=Math.floor(i.y+rnd(-2,12)),a=Y.get(n,r,s);ii[a]===2&&Y.get(n,r-1,s)===AIR&&Math.random()<.35&&we.add(n+Math.random(),r-.05,s+Math.random(),rnd(-.3,.3),0,rnd(-.3,.3),my(a),.07,260,{grav:.35,drag:.995})}if(t&&Math.random()<.25){let e=i.x+rnd(-12,12),n=i.z+rnd(-12,12),s=Y.topSolid(e,n)+rnd(1,3);Math.abs(s-i.y)<10&&Y.get(Math.floor(e),Math.floor(s),Math.floor(n))===AIR&&we.add(e,s,n,rnd(-.3,.3),rnd(-.1,.2),rnd(-.3,.3),"#e8ff8a",.05,200,{grav:-.02,drag:.99,glow:!0})}},render(i){if(ctx.clearRect(0,0,VW,VH),ctx.imageSmoothingEnabled=!1,this.state==="game"){let e=R.P,n=$t.setTime(R.time,Rn.rain,$t.camera.position);$t.updateChunks(e.x,e.z),this.updateDamageOverlay(),$t.render(this.paused?0:i,$t.camera.position),this.drawGameUI(e)}else Xa.update($t.camera,i)&&this.state==="menu"&&this.screen==="main"&&Math.random()<.3&&Snd.play("peckWood"),$t.composer.render(),this.state==="menu"?this.drawMenu():this.drawLoading();this.savedFlash>0&&(ctx.globalAlpha=Math.min(1,this.savedFlash/30),text("Gespeichert",VW-8,VH-12,"#9ee07a",1,2),ctx.globalAlpha=1),(this.state!=="game"||this.paused||nt.blocking()||R.winShown&&!R.winAck||!this.locked())&&mouse.x>=0&&(nt.held&&nt.item(nt.held,Math.round(mouse.x)-4,Math.round(mouse.y)-4,18),ctx.drawImage(nt.cursor,Math.round(mouse.x),Math.round(mouse.y)))},updateDamageOverlay(){this.crack||(this.crack=new ye(new ze(1.004,1.004,1.004),new Ei({color:0,transparent:!0,opacity:0,depthWrite:!1})),this.crackWire=new ra(new ca(new ze(1.01,1.01,1.01)),new hr({color:1707014,transparent:!0,opacity:.55})),$t.scene.add(this.crack),$t.scene.add(this.crackWire));let i=R.P.target;if(i&&i.kind==="block"&&!nt.blocking()&&!this.paused){this.crackWire.visible=!0,this.crackWire.position.set(i.x+.5,i.y+.5,i.z+.5);let t=Y.dmg.get(Y.idx(i.x,i.y,i.z)),e=py(i.id);t&&e?(this.crack.visible=!0,this.crack.position.copy(this.crackWire.position),this.crack.material.opacity=.12+.45*Math.min(1,t/e.hard)):this.crack.visible=!1}else this.crackWire.visible=!1,this.crack.visible=!1},drawGameUI(i){if(R.sleepT>0){let t=R.sleepT,e=t>75?(150-t)/40:t/50;nt.drawHUD(i),ctx.fillStyle=`rgba(8,8,20,${clamp(e,0,1).toFixed(2)})`,ctx.fillRect(0,0,VW,VH),t>40&&t<130&&(ctx.globalAlpha=clamp(Math.min(t-40,130-t)/20,0,1),text("Z z z",VW/2,VH/2-4-t%30/10,"#c9d4ff",2,1),ctx.globalAlpha=1);return}$t.uniforms.uUnder.value&&(ctx.fillStyle="rgba(20,60,120,0.25)",ctx.fillRect(0,0,VW,VH)),nt.drawHUD(i),this.drawAchPopups(),this.drawChat(),opts.fps3&&text((this.fps||"--")+" FPS"+($t.dynScale<1?" \xB7 "+Math.round($t.dynScale*100)+"%":""),6,VH-12,!this.fps||this.fps>=50?"#9fdc7a":this.fps>=30?"#ffd76a":"#ff7a6a",1,0),nt.shop&&!nt.inv&&(nt.drawShop(i),nt.drawTooltip(i)),nt.inv&&(nt.drawInventory(i,Yh),nt.drawTooltip(i)),nt.map&&nt.drawMap(i),!nt.blocking()&&!this.paused&&!this.locked()&&!i.dead&&(ctx.fillStyle="rgba(10,6,4,0.45)",ctx.fillRect(0,VH/2-14,VW,22),text("Klicke ins Spiel, um zu spielen",VW/2,VH/2-6,st.gold,1,1,"#000")),Zh.draw(),R.winShown&&!R.winAck&&this.drawVictory(),this.paused&&this.drawPause()},drawAchPopups(){let i=112;for(let t of An.pop){let e=Math.min(1,t.t/30,(300-t.t)/15);ctx.globalAlpha=clamp(e,0,1);let n=150,s=VW-n-8;nt.panel(s,i,n,26),text("Erfolg!",s+8,i+6,st.gold,1,0),text(t.a.n,s+8,i+15,st.ink,1,0),ctx.globalAlpha=1,i+=32}},drawVictory(){ctx.fillStyle="rgba(10,6,4,0.65)",ctx.fillRect(0,0,VW,VH);let i=280,t=140,e=Math.round(VW/2-i/2),n=Math.round(VH/2-t/2);nt.panel(e,n,i,t,"Sieg!"),text("Der Himmel geh\xF6rt wieder den Spechten!",VW/2,n+16,st.gold,1,1),wrapText("Der Habichtk\xF6nig ist besiegt. Der Wald atmet auf, und \xFCberall h\xF6rst du das Trommeln deiner Artgenossen. Die Welt bleibt offen - spiel weiter, so lange du willst.",i-30).forEach((a,o)=>text(a,VW/2,n+34+o*10,st.ink,1,1));let r=Math.floor(R.playTime/3600);text("Spielzeit "+r+" Min. \xB7 "+R.kills+" Gegner \xB7 Tag "+R.day,VW/2,n+t-38,st.dim,1,1),nt.btn(VW/2-50,n+t-24,100,16,"Weiterspielen")&&(R.winAck=!0,this.lock())},drawPause(){if(ctx.fillStyle="rgba(10,6,4,0.55)",ctx.fillRect(0,0,VW,VH),this.pauseScreen==="controls"){this.drawControls()&&(this.pauseScreen="main");return}if(this.pauseScreen==="options"){this.drawOptions()&&(this.pauseScreen="main");return}if(this.pauseScreen==="ach"){this.drawAch()&&(this.pauseScreen="main");return}let i=[["Weiterspielen",()=>{this.paused=!1,this.lock()}],["Steuerung",()=>{this.pauseScreen="controls"}],["Optionen",()=>{this.pauseScreen="options"}],["Erfolge",()=>{this.pauseScreen="ach"}]];Rt.on&&!Rt.isHost?(Rt.dedicated&&i.push(["Speichern",()=>this.save()]),i.push(["Welt verlassen",()=>this.toMenu()])):(Fs.can()&&!Rt.on&&i.push(["F\xFCr Freunde \xF6ffnen",()=>{this.openToFriends(),this.paused=!1,this.lock()}]),i.push(["Speichern",()=>this.save()],["Speichern & Men\xFC",async()=>{await this.save(),this.toMenu()}])),Yn&&i.push(["Spiel beenden",async()=>{await this.save(!0),Rt.on&&await new Promise(r=>setTimeout(r,400)),window.peckDesktop.quit()}]);let t=150,e=i.length*20+26,n=Math.round(VW/2-t/2),s=Math.round(VH/2-e/2);if(nt.panel(n,s,t,e,"Pause"),i.forEach(([r,a],o)=>{nt.btn(n+12,s+12+o*20,t-24,16,r)&&a()}),Rt.on&&Rt.isHost){let r=(Rt.ips.length?Rt.ips.join(" / "):"keine Netzwerk-IP gefunden")+(Rt.port!==Ps?":"+Rt.port:"");text("Freunde verbinden sich mit: "+r,VW/2,s+e+8,"#9ee07a",1,1,"#000"),text(Rt.peers.size+1+" Spieler in der Welt",VW/2,s+e+18,st.ink,1,1,"#000")}},toMenu(){Rt.on&&Rt.dedicated&&this.save(!0),Rt.on&&this.leaveMP(),nt.chatOpen=!1,Qt.field=null,this.state="menu",this.screen="main",this.paused=!1,this.unlock();for(let i of R.enemies.slice())Us(i);R.boss&&R.boss.remove(),$t.clearSections(),this.menuPass(),Snd.setTrack("menu")},drawControls(){let i=[["W A S D","Laufen (relativ zur Kamera)"],["Maus","Umschauen"],["Leertaste","Springen \xB7 in der Luft flattern \xB7 halten: gleiten"],["W am Stamm","Festkrallen, W/S klettern, A/D um den Stamm"],["Linksklick","Picken: Bl\xF6cke abbauen, angreifen"],["Rechtsklick","Block setzen \xB7 essen \xB7 benutzen \xB7 schlafen"],["Q / Mittelklick","Zunge: Larven, Harz, Beute greifen"],["F (am Stamm)","Trommelwirbel: Schockwelle"],["1-0 / Mausrad","Schnellleiste"],["Tab / I","Rucksack und Werkbank"],["E","Mit Kuno handeln"],["M","Karte"],["V","Ich-Perspektive"],["Shift + Mausrad","Kamera-Abstand"],["Esc","Pause"],["Gamepad","A springen, RT picken, LT setzen, Y Zunge, RB trommeln"]],t=Math.min(440,VW-20),e=i.length*11+40,n=Math.round(VW/2-t/2),s=Math.round(VH/2-e/2);return nt.panel(n,s,t,e,"Steuerung"),i.forEach(([r,a],o)=>{text(r,n+12,s+12+o*11,st.gold,1,0),text(a,n+100,s+12+o*11,st.ink,1,0)}),nt.btn(n+t/2-40,s+e-22,80,15,"Zur\xFCck")||kp.Escape},drawOptions(){let e=Math.round(VW/2-130),n=Math.round(VH/2-264/2);nt.panel(e,n,260,264,"Optionen");let s=n+14,r=f=>{text(f,e+12,s,st.ink,1,0)},a=[["Niedrig",{rd3:64,res3:.75,bloom3:!1,shadows3:!1}],["Mittel",{rd3:96,res3:1,bloom3:!0,shadows3:!1}],["Hoch",{rd3:160,res3:1,bloom3:!0,shadows3:!0}]],o=a.findIndex(([,f])=>Object.keys(f).every(m=>(opts[m]===void 0?{rd3:96,res3:1,bloom3:!0,shadows3:!1}[m]:opts[m])===f[m]));r("Grafikstufe"),nt.btn(e+120,s-3,120,13,o<0?"Eigene":a[o][0])&&(Object.assign(opts,a[(o+1)%a.length][1]),$t.dynScale=1,$t.applyOpts()),s+=17,r("Musik"),opts.music=nt.slider(e+120,s+2,120,opts.music,"mu"),s+=16,r("Effekte"),opts.sfx=nt.slider(e+120,s+2,120,opts.sfx,"sf"),s+=16,r("Mausempfindlichkeit"),opts.sens3=.3+nt.slider(e+120,s+2,120,((opts.sens3||1)-.3)/2.2,"se")*2.2,s+=16,r("Sichtfeld "+Math.round(opts.fov3||72));let l=55+nt.slider(e+120,s+2,120,((opts.fov3||72)-55)/45,"fv")*45;Math.abs(l-(opts.fov3||72))>.5&&(opts.fov3=l,$t.camera.fov=l,$t.camera.updateProjectionMatrix()),s+=18;let c=[64,96,128,160,192];if(r("Sichtweite"),nt.btn(e+120,s-3,120,13,(opts.rd3||96)+" Bl\xF6cke")){let f=c.indexOf(opts.rd3||96);opts.rd3=c[(f+1)%c.length],$t.applyOpts()}s+=17;let h=[.6,.75,1];if(r("Aufl\xF6sung"),nt.btn(e+120,s-3,120,13,Math.round((opts.res3||1)*100)+" %")){let f=h.indexOf(opts.res3||1);opts.res3=h[(f+1)%h.length],$t.applyOpts()}s+=17,r("Leuchten (Bloom)"),nt.btn(e+120,s-3,120,13,opts.bloom3===!1?"Aus":"An")&&(opts.bloom3=opts.bloom3===!1,$t.applyOpts()),s+=17,r("Sonnenschatten"),nt.btn(e+120,s-3,120,13,opts.shadows3===!0?"An":"Aus")&&(opts.shadows3=opts.shadows3!==!0),s+=17,r("Auto-Aufl\xF6sung"),nt.btn(e+120,s-3,120,13,opts.auto3===!1?"Aus":"An")&&(opts.auto3=opts.auto3===!1,$t.dynScale=1,$t.applyScale()),s+=17,r("FPS anzeigen (F3)"),nt.btn(e+120,s-3,120,13,opts.fps3?"An":"Aus")&&(opts.fps3=!opts.fps3),s+=17,r("Bildschirmwackeln"),nt.btn(e+120,s-3,120,13,opts.shake===!1?"Aus":"An")&&(opts.shake=opts.shake===!1),s+=17,r("Maus Y umkehren"),nt.btn(e+120,s-3,120,13,opts.invY3?"An":"Aus")&&(opts.invY3=!opts.invY3),s+=17,Snd.applyVol&&Snd.applyVol();let u=nt.btn(e+260/2-40,n+264-20,80,14,"Zur\xFCck")||kp.Escape;return u&&saveOpts(),u},drawAch(){let i=VW>=420?2:1,t=Math.floor(Math.min(220,(VW-24)/i)),e=Math.ceil(Lr.length/i),n=Math.min(22,Math.floor((VH-70)/e)),s=t*i+16,r=e*n+36,a=Math.round(VW/2-s/2),o=Math.round(VH/2-r/2);return nt.panel(a,o,s,r,"Erfolge "+An.count()+"/"+Lr.length),Lr.forEach((l,c)=>{let h=a+8+c%i*t,u=o+10+Math.floor(c/i)*n,f=An.got[l.id];ctx.fillStyle=f?"#ffd76a":"#3a2a1c",ctx.fillRect(h,u+2,7,7),text(l.n,h+11,u+1,f?st.gold:st.dim,1,0),n>=18&&text(l.d,h+11,u+10,f?st.ink:"#6a5a48",1,0,!1)}),nt.btn(a+s/2-40,o+r-20,80,14,"Zur\xFCck")||kp.Escape},makeLogo(){let i="PECKVENTURE",e=textW(i)*4+16,n=44,s=document.createElement("canvas");s.width=e,s.height=n;let r=s.getContext("2d");r.imageSmoothingEnabled=!1;let a=window.ctx;text(i,e/2,8,"#2a140a",4,1,!1,r);for(let[h,u]of[[-2,0],[2,0],[0,-2],[0,2],[2,2]])text(i,e/2+h,8+u,"#2a140a",4,1,!1,r);let[o,l]=[document.createElement("canvas"),null];text(i,e/2,8,"#ffd76a",4,1,!1,r),r.globalCompositeOperation="source-atop";let c=r.createLinearGradient(0,8,0,36);return c.addColorStop(0,"#fff0b0"),c.addColorStop(.5,"#ffb84a"),c.addColorStop(1,"#d8602a"),r.fillStyle=c,r.fillRect(0,8,e,28),r.globalCompositeOperation="source-over",s},drawMenu(){this.menuT++,this.logo||(this.logo=this.makeLogo()),ctx.fillStyle="rgba(20,10,6,0.18)",ctx.fillRect(0,0,VW,VH);let i=this.logo.width,t=Math.round(VW/2-i/2),e=Math.round(VH*.08+Math.sin(this.menuT*.03)*2);if(ctx.drawImage(this.logo,t,e),text("3D",t+i-6,e+this.logo.height-4,"#9ee07a",2,2,"#1a0c06"),text("Ein Specht-Abenteuer in drei Dimensionen",VW/2,e+this.logo.height+8,"#fff0d0",1,1,"#2a140a"),this.screen==="controls"){this.drawControls()&&(this.screen="main");return}if(this.screen==="options"){this.drawOptions()&&(this.screen="main");return}if(this.screen==="ach"){this.drawAch()&&(this.screen="main");return}if(this.screen==="mp"){this.drawMPMenu();return}if(this.screen==="server"){this.drawServerMenu();return}if(this.screen==="confirm"){let g=Math.round(VW/2-115),_=Math.round(VH/2-70/2);nt.panel(g,_,230,70,"Neue Welt?"),text("Dein alter Spielstand wird \xFCberschrieben.",VW/2,_+14,st.ink,1,1),nt.btn(g+14,_+70-26,90,16,"Ja, neu")&&(this.screen="main",this.newWorld()),nt.btn(g+230-104,_+70-26,90,16,"Abbrechen")&&(this.screen="main");return}let n=[];this.hasSave&&n.push(["Weiterspielen","Tag "+this.info.day+" \xB7 Bosse "+this.info.bosses+"/4",()=>this.continueGame()]),n.push(["Neue Welt",null,()=>{this.hasSave?this.screen="confirm":this.newWorld()}]),n.push(["Mehrspieler",null,()=>{this.screen="mp",this.mpErr=null,this.scanStarted=!1}]),n.push(["Steuerung",null,()=>{this.screen="controls"}]),n.push(["Optionen",null,()=>{this.screen="options"}]),n.push(["Erfolge",An.count()+"/"+Lr.length,()=>{this.screen="ach"}]),Yn&&n.push(["Beenden",null,()=>window.peckDesktop.quit()]);let s=24,r=10,a=120,o=e+this.logo.height+22;o+n.length*(s+r)+4>VH-26&&(s=18,r=Math.max(2,Math.floor((VH-26-o-n.length*s-4)/n.length)));let l=n.length*(s+r),c=Math.round(Math.max(o,VH/2-l/2+20));c+l>VH-26&&(c=Math.round(o));let h=Math.round(VW*.08);n.forEach(([f,m,g],_)=>{let d=m?s+4:s;nt.sign(h,c,a,d,f,this.menuT*.2+_,m)&&g(),c+=d+r});let u=wrapText("Tipp: "+this.tip,Math.min(260,VW-40));u.forEach((f,m)=>text(f,VW/2,VH-18-(u.length-1-m)*9,"#fff0d0",1,1,"#2a140a")),text("v"+fy,VW-6,VH-10,"rgba(255,240,208,0.6)",1,2,!1)},drawLoading(){ctx.fillStyle="rgba(14,8,6,0.82)",ctx.fillRect(0,0,VW,VH);let i=Math.min(240,VW-40),t=Math.round(VW/2-i/2),e=Math.round(VH/2);text("Peckventure 3D",VW/2,e-40,st.gold,2,1,"#000"),text(this.genMsg+"...",VW/2,e-14,st.ink,1,1),ctx.fillStyle=st.wood0,ctx.fillRect(t-2,e-2,i+4,10),ctx.fillStyle="#2a1a10",ctx.fillRect(t,e,i,6),ctx.fillStyle=st.gold,ctx.fillRect(t,e,Math.round(i*this.genP),6),wrapText(this.tip,Math.min(260,VW-40)).forEach((s,r)=>text(s,VW/2,e+26+r*9,st.dim,1,1))}};function py(i){return T[i]}var Bd={};function my(i){return Bd[i]||(Bd[i]=T[i].map||"#3f8a2e")}window.PeckDbg={cam:Pt,look:Ni,UI:nt,NPC:ri,Weather:Rn,spawnEnemy:Wa,trySummon:Vh,MP:Rt,TextIn:Qt,texCanvas:lc,TEX_NAMES:Ba};window.PeckMain=Ci;window.PeckG=R;window.PeckWorld=Y;window.PeckR=$t;Ci.boot();IT;BEAKS;ARMORS;WINGS;UPG;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
