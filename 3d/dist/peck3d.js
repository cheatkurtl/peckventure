(()=>{var If=0,vh=1,Lf=2;var Da=1,Df=2,Nr=3,xs=0,pi=1,Ze=2,Zn=0,Pr=1,Na=2,yh=3,_h=4,Nf=5;var Os=100,Pf=101,kf=102,Uf=103,Ff=104,Of=200,Bf=201,zf=202,Hf=203,Mh=204,Sh=205,Vf=206,Gf=207,Wf=208,Xf=209,qf=210,Kf=211,Yf=212,Zf=213,Jf=214,Yo=0,Zo=1,Jo=2,wr=3,$o=4,Qo=5,jo=6,tl=7,El=0,$f=1,Qf=2,Rn=0,Pa=1,ka=2,Ua=3,Bs=4,Fa=5,Oa=6,Ba=7;var bh=300,zs=301,kr=302,Al=303,Rl=304,el=1e3,bn=1001,il=1002,Ee=1003,jf=1004;var Hs=1005;var Ii=1006,Cl=1007;var Jn=1008;var Si=1009,wh=1010,Th=1011,Ur=1012,Il=1013,Wi=1014,ji=1015,Je=1016,Ll=1017,Dl=1018,Vs=1020,Eh=35902,Ah=35899,Rh=1021,Ch=1022,Xi=1023,Wn=1026,$n=1027,Nl=1028,Pl=1029,vs=1030,kl=1031;var Ul=1033,za=33776,Ha=33777,Va=33778,Ga=33779,Fl=35840,Ol=35841,Bl=35842,zl=35843,Hl=36196,Vl=37492,Gl=37496,Wl=37488,Xl=37489,Wa=37490,ql=37491,Kl=37808,Yl=37809,Zl=37810,Jl=37811,$l=37812,Ql=37813,jl=37814,tc=37815,ec=37816,ic=37817,nc=37818,sc=37819,rc=37820,ac=37821,oc=36492,lc=36494,cc=36495,hc=36283,uc=36284,Xa=36285,fc=36286;var ha=2300,nl=2301,qo=2302,uh=2303,fh=2400,dh=2401,ph=2402;var td=3200;var dc=0,ed=1,Qn="",He="srgb",ua="srgb-linear",fa="linear",xe="srgb";var Ko=7680;var id=519,nd=512,sd=513,rd=514,Ih=515,ad=516,od=517,Lh=518,Dh=519,Nh=35044,Ph=35048;var Gs="300 es",Qi=2e3,Tr=2001;function Jp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function $p(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function da(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ld(){let i=da("canvas");return i.style.display="block",i}var Ju={},Er=null;function pa(...i){let t="THREE."+i.shift();Er?Er("log",t,...i):console.log(t,...i)}function cd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=cd(i);let t="THREE."+i.shift();if(Er)Er("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function jt(...i){i=cd(i);let t="THREE."+i.shift();if(Er)Er("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function la(...i){let t=i.join(" ");t in Ju||(Ju[t]=!0,Zt(...i))}function hd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ud={[Yo]:Yo,[Jo]:jo,[$o]:$o,[wr]:Qo,[Zo]:Zo,[jo]:Jo,[tl]:tl,[Qo]:wr},wn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},_i=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$u=1234567,Sr=Math.PI/180,Ar=180/Math.PI;function ys(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_i[i&255]+_i[i>>8&255]+_i[i>>16&255]+_i[i>>24&255]+"-"+_i[t&255]+_i[t>>8&255]+"-"+_i[t>>16&15|64]+_i[t>>24&255]+"-"+_i[e&63|128]+_i[e>>8&255]+"-"+_i[e>>16&255]+_i[e>>24&255]+_i[n&255]+_i[n>>8&255]+_i[n>>16&255]+_i[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function kh(i,t){return(i%t+t)%t}function Qp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function jp(i,t,e){return i!==t?(e-i)/(t-i):0}function ca(i,t,e){return(1-e)*i+e*t}function tm(i,t,e,n){return ca(i,t,1-Math.exp(-e*n))}function em(i,t=1){return t-Math.abs(kh(i,t*2)-t)}function im(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function nm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function sm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function rm(i,t){return i+Math.random()*(t-i)}function am(i){return i*(.5-Math.random())}function om(i){i!==void 0&&($u=i);let t=$u+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function lm(i){return i*Sr}function cm(i){return i*Ar}function hm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function um(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Uh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fm(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:Zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fh(i,t){if(t.constructor===Float32Array)return i;let e=pc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Oh(i,t){if(t.constructor===Float32Array)return i;let e=pc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var qa={DEG2RAD:Sr,RAD2DEG:Ar,generateUUID:ys,clamp:fe,euclideanModulo:kh,mapLinear:Qp,inverseLerp:jp,lerp:ca,damp:tm,pingpong:em,smoothstep:im,smootherstep:nm,randInt:sm,randFloat:rm,randFloatSpread:am,seededRandom:om,degToRad:lm,radToDeg:cm,isPowerOfTwo:hm,ceilPowerOfTwo:um,floorPowerOfTwo:Uh,setQuaternionFromProperEuler:fm,normalize:Oh,denormalize:Fh},zt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(u!==v||l!==f||c!==d||h!==g){let p=l*f+c*d+h*g+u*v;p<0&&(f=-f,d=-d,g=-g,v=-v,p=-p);let m=1-o;if(p<.9995){let y=Math.acos(p),S=Math.sin(y);m=Math.sin(m*y)/S,o=Math.sin(o*y)/S,l=l*m+f*o,c=c*m+d*o,h=h*m+g*o,u=u*m+v*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+g*o,u=u*m+v*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vc.copy(this).projectOnVector(t),this.sub(Vc)}reflect(t){return this.sub(Vc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vc=new F,Qu=new Tn,ee=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],p=s[3],m=s[6],y=s[1],S=s[4],_=s[7],A=s[2],w=s[5],x=s[8];return r[0]=a*v+o*y+l*A,r[3]=a*p+o*S+l*w,r[6]=a*m+o*_+l*x,r[1]=c*v+h*y+u*A,r[4]=c*p+h*S+u*w,r[7]=c*m+h*_+u*x,r[2]=f*v+d*y+g*A,r[5]=f*p+d*S+g*w,r[8]=f*m+d*_+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return la("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gc.makeScale(t,e)),this}rotate(t){return la("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gc.makeRotation(-t)),this}translate(t,e){return la("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Gc=new ee,ju=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tf=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dm(){let i={enabled:!0,workingColorSpace:ua,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xe&&(s.r=Gn(s.r),s.g=Gn(s.g),s.b=Gn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ua]:{primaries:t,whitePoint:n,transfer:fa,toXYZ:ju,fromXYZ:tf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:ju,fromXYZ:tf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),i}var le=dm();function Gn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var sr,sl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{sr===void 0&&(sr=da("canvas")),sr.width=t.width,sr.height=t.height;let s=sr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=sr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=da("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gn(e[n]/255)*255):e[n]=Gn(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pm=0,Rr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=ys(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wc(s[a].image)):r.push(Wc(s[a]))}else r=Wc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var mm=0,Xc=new F,Li=class i extends wn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=bn,s=bn,r=Ii,a=Jn,o=Xi,l=Si,c=i.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=ys(),this.name="",this.source=new Rr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case el:t.x=t.x-Math.floor(t.x);break;case bn:t.x=t.x<0?0:1;break;case il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case el:t.y=t.y-Math.floor(t.y);break;case bn:t.y=t.y<0?0:1;break;case il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Li.DEFAULT_IMAGE=null;Li.DEFAULT_MAPPING=bh;Li.DEFAULT_ANISOTROPY=1;var Ne=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,_=(d+1)/2,A=(m+1)/2,w=(h+f)/4,x=(u+v)/4,M=(g+p)/4;return S>_&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=x/n):_>A?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=M/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=M/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rl=class extends wn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ii,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Li({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ii,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Rr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ve=class extends rl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ns=class extends Li{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var al=class extends Li{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var de=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,v,p)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,v,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/rr.setFromMatrixColumn(t,0).length(),r=1/rr.setFromMatrixColumn(t,1).length(),a=1/rr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gm,t,xm)}lookAt(t,e,n){let s=this.elements;return Hi.subVectors(t,e),Hi.lengthSq()===0&&(Hi.z=1),Hi.normalize(),as.crossVectors(n,Hi),as.lengthSq()===0&&(Math.abs(n.z)===1?Hi.x+=1e-4:Hi.z+=1e-4,Hi.normalize(),as.crossVectors(n,Hi)),as.normalize(),xo.crossVectors(Hi,as),s[0]=as.x,s[4]=xo.x,s[8]=Hi.x,s[1]=as.y,s[5]=xo.y,s[9]=Hi.y,s[2]=as.z,s[6]=xo.z,s[10]=Hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],p=n[10],m=n[14],y=n[3],S=n[7],_=n[11],A=n[15],w=s[0],x=s[4],M=s[8],L=s[12],I=s[1],P=s[5],O=s[9],H=s[13],D=s[2],q=s[6],J=s[10],X=s[14],at=s[3],K=s[7],tt=s[11],rt=s[15];return r[0]=a*w+o*I+l*D+c*at,r[4]=a*x+o*P+l*q+c*K,r[8]=a*M+o*O+l*J+c*tt,r[12]=a*L+o*H+l*X+c*rt,r[1]=h*w+u*I+f*D+d*at,r[5]=h*x+u*P+f*q+d*K,r[9]=h*M+u*O+f*J+d*tt,r[13]=h*L+u*H+f*X+d*rt,r[2]=g*w+v*I+p*D+m*at,r[6]=g*x+v*P+p*q+m*K,r[10]=g*M+v*O+p*J+m*tt,r[14]=g*L+v*H+p*X+m*rt,r[3]=y*w+S*I+_*D+A*at,r[7]=y*x+S*P+_*q+A*K,r[11]=y*M+S*O+_*J+A*tt,r[15]=y*L+S*H+_*X+A*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],p=t[11],m=t[15],y=l*d-c*f,S=o*d-c*u,_=o*f-l*u,A=a*d-c*h,w=a*f-l*h,x=a*u-o*h;return e*(v*y-p*S+m*_)-n*(g*y-p*A+m*w)+s*(g*S-v*A+m*x)-r*(g*_-v*w+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],p=t[14],m=t[15],y=e*o-n*a,S=e*l-s*a,_=e*c-r*a,A=n*l-s*o,w=n*c-r*o,x=s*c-r*l,M=h*v-u*g,L=h*p-f*g,I=h*m-d*g,P=u*p-f*v,O=u*m-d*v,H=f*m-d*p,D=y*H-S*O+_*P+A*I-w*L+x*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/D;return t[0]=(o*H-l*O+c*P)*q,t[1]=(s*O-n*H-r*P)*q,t[2]=(v*x-p*w+m*A)*q,t[3]=(f*w-u*x-d*A)*q,t[4]=(l*I-a*H-c*L)*q,t[5]=(e*H-s*I+r*L)*q,t[6]=(p*_-g*x-m*S)*q,t[7]=(h*x-f*_+d*S)*q,t[8]=(a*O-o*I+c*M)*q,t[9]=(n*I-e*O-r*M)*q,t[10]=(g*w-v*_+m*y)*q,t[11]=(u*_-h*w-d*y)*q,t[12]=(o*L-a*P-l*M)*q,t[13]=(e*P-n*L+s*M)*q,t[14]=(v*S-g*A-p*y)*q,t[15]=(h*A-u*S+f*y)*q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,v=a*h,p=a*u,m=o*u,y=l*c,S=l*h,_=l*u,A=n.x,w=n.y,x=n.z;return s[0]=(1-(v+m))*A,s[1]=(d+_)*A,s[2]=(g-S)*A,s[3]=0,s[4]=(d-_)*w,s[5]=(1-(f+m))*w,s[6]=(p+y)*w,s[7]=0,s[8]=(g+S)*x,s[9]=(p-y)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=rr.set(s[0],s[1],s[2]).length(),o=rr.set(s[4],s[5],s[6]).length(),l=rr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),cn.copy(this);let c=1/a,h=1/o,u=1/l;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,e.setFromRotationMatrix(cn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Qi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Qi)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Tr)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Qi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Qi)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Tr)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},rr=new F,cn=new de,gm=new F(0,0,0),xm=new F(1,1,1),as=new F,xo=new F,Hi=new F,ef=new de,nf=new Tn,Xn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ef.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ef,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nf.setFromEuler(this),this.setFromQuaternion(nf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var ma=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vm=0,sf=new F,ar=new Tn,On=new de,vo=new F,Qr=new F,ym=new F,_m=new Tn,rf=new F(1,0,0),af=new F(0,1,0),of=new F(0,0,1),lf={type:"added"},Mm={type:"removed"},or={type:"childadded",child:null},qc={type:"childremoved",child:null},Ge=class i extends wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Xn,n=new Tn,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new ee}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.multiply(ar),this}rotateOnWorldAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.premultiply(ar),this}rotateX(t){return this.rotateOnAxis(rf,t)}rotateY(t){return this.rotateOnAxis(af,t)}rotateZ(t){return this.rotateOnAxis(of,t)}translateOnAxis(t,e){return sf.copy(t).applyQuaternion(this.quaternion),this.position.add(sf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rf,t)}translateY(t){return this.translateOnAxis(af,t)}translateZ(t){return this.translateOnAxis(of,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vo.copy(t):vo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Qr,vo,this.up):On.lookAt(vo,Qr,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(On),this.quaternion.premultiply(ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lf),or.child=t,this.dispatchEvent(or),or.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mm),qc.child=t,this.dispatchEvent(qc),qc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lf),or.child=t,this.dispatchEvent(or),or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,t,ym),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,_m,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ge.DEFAULT_UP=new F(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dn=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sm={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},yo={h:0,s:0,l:0};function Kc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ct=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=kh(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Kc(a,r,t+1/3),this.g=Kc(a,r,t),this.b=Kc(a,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let n=fd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gn(t.r),this.g=Gn(t.g),this.b=Gn(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return le.workingToColorSpace(Mi.copy(this),t),Math.round(fe(Mi.r*255,0,255))*65536+Math.round(fe(Mi.g*255,0,255))*256+Math.round(fe(Mi.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Mi.copy(this),e);let n=Mi.r,s=Mi.g,r=Mi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Mi.copy(this),e),t.r=Mi.r,t.g=Mi.g,t.b=Mi.b,t}getStyle(t=He){le.workingToColorSpace(Mi.copy(this),t);let e=Mi.r,n=Mi.g,s=Mi.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(os),this.setHSL(os.h+t,os.s+e,os.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(os),t.getHSL(yo);let n=ca(os.h,yo.h,e),s=ca(os.s,yo.s,e),r=ca(os.l,yo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mi=new Ct;Ct.NAMES=fd;var ga=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ct(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ps=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},hn=new F,Bn=new F,Yc=new F,zn=new F,lr=new F,cr=new F,cf=new F,Zc=new F,Jc=new F,$c=new F,Qc=new Ne,jc=new Ne,th=new Ne,Sn=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hn.subVectors(t,e),s.cross(hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hn.subVectors(s,e),Bn.subVectors(n,e),Yc.subVectors(t,e);let a=hn.dot(hn),o=hn.dot(Bn),l=hn.dot(Yc),c=Bn.dot(Bn),h=Bn.dot(Yc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zn.x),l.addScaledVector(a,zn.y),l.addScaledVector(o,zn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Qc.setScalar(0),jc.setScalar(0),th.setScalar(0),Qc.fromBufferAttribute(t,e),jc.fromBufferAttribute(t,n),th.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Qc,r.x),a.addScaledVector(jc,r.y),a.addScaledVector(th,r.z),a}static isFrontFacing(t,e,n,s){return hn.subVectors(n,e),Bn.subVectors(t,e),hn.cross(Bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),hn.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;lr.subVectors(s,n),cr.subVectors(r,n),Zc.subVectors(t,n);let l=lr.dot(Zc),c=cr.dot(Zc);if(l<=0&&c<=0)return e.copy(n);Jc.subVectors(t,s);let h=lr.dot(Jc),u=cr.dot(Jc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(lr,a);$c.subVectors(t,r);let d=lr.dot($c),g=cr.dot($c);if(g>=0&&d<=g)return e.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(cr,o);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return cf.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(cf,o);let m=1/(p+v+f);return a=v*m,o=f*m,e.copy(n).addScaledVector(lr,a).addScaledVector(cr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},En=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,un):un.fromBufferAttribute(r,a),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_o.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_o.copy(n.boundingBox)),_o.applyMatrix4(t.matrixWorld),this.union(_o)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(jr),Mo.subVectors(this.max,jr),hr.subVectors(t.a,jr),ur.subVectors(t.b,jr),fr.subVectors(t.c,jr),ls.subVectors(ur,hr),cs.subVectors(fr,ur),Cs.subVectors(hr,fr);let e=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Cs.z,Cs.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Cs.z,0,-Cs.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Cs.y,Cs.x,0];return!eh(e,hr,ur,fr,Mo)||(e=[1,0,0,0,1,0,0,0,1],!eh(e,hr,ur,fr,Mo))?!1:(So.crossVectors(ls,cs),e=[So.x,So.y,So.z],eh(e,hr,ur,fr,Mo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hn=[new F,new F,new F,new F,new F,new F,new F,new F],un=new F,_o=new En,hr=new F,ur=new F,fr=new F,ls=new F,cs=new F,Cs=new F,jr=new F,Mo=new F,So=new F,Is=new F;function eh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Is.fromArray(i,r);let o=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),l=t.dot(Is),c=e.dot(Is),h=n.dot(Is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ye=new F,bo=new zt,bm=0,oi=class extends wn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nh,this.updateRanges=[],this.gpuType=ji,this.version=0,this._normalizationScale=t!==void 0?pc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)bo.fromBufferAttribute(this,e),bo.applyMatrix3(t),this.setXY(e,bo.x,bo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Fh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Oh(t,this.array)}};var xa=class extends oi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var va=class extends oi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var De=class extends oi{constructor(t,e,n){super(new Float32Array(t),e,n)}},wm=new En,ta=new F,ih=new F,pn=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ta.subVectors(t,this.center);let e=ta.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ta,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ih.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ta.copy(t.center).add(ih)),this.expandByPoint(ta.copy(t.center).sub(ih))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Tm=0,$i=new de,nh=new Ge,dr=new F,Vi=new En,ea=new En,ai=new F,li=class i extends wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jp(t)?va:xa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return $i.makeRotationFromQuaternion(t),this.applyMatrix4($i),this}rotateX(t){return $i.makeRotationX(t),this.applyMatrix4($i),this}rotateY(t){return $i.makeRotationY(t),this.applyMatrix4($i),this}rotateZ(t){return $i.makeRotationZ(t),this.applyMatrix4($i),this}translate(t,e,n){return $i.makeTranslation(t,e,n),this.applyMatrix4($i),this}scale(t,e,n){return $i.makeScale(t,e,n),this.applyMatrix4($i),this}lookAt(t){return nh.lookAt(t),nh.updateMatrix(),this.applyMatrix4(nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new De(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Vi.setFromBufferAttribute(r),this.morphTargetsRelative?(ai.addVectors(this.boundingBox.min,Vi.min),this.boundingBox.expandByPoint(ai),ai.addVectors(this.boundingBox.max,Vi.max),this.boundingBox.expandByPoint(ai)):(this.boundingBox.expandByPoint(Vi.min),this.boundingBox.expandByPoint(Vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Vi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ea.setFromBufferAttribute(o),this.morphTargetsRelative?(ai.addVectors(Vi.min,ea.min),Vi.expandByPoint(ai),ai.addVectors(Vi.max,ea.max),Vi.expandByPoint(ai)):(Vi.expandByPoint(ea.min),Vi.expandByPoint(ea.max))}Vi.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ai.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ai));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ai.fromBufferAttribute(o,c),l&&(dr.fromBufferAttribute(t,c),ai.add(dr)),s=Math.max(s,n.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new oi(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new F,l[L]=new F;let h=new F,u=new F,f=new F,d=new zt,g=new zt,v=new zt,p=new F,m=new F;function y(L,I,P){c[L]=c[I]=c[P]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,P),d.fromBufferAttribute(r,L),g.fromBufferAttribute(r,I),v.fromBufferAttribute(r,P),u.sub(h),f.sub(h),g.sub(d),v.sub(d);let O=1/(g.x*v.y-v.x*g.y);isFinite(O)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(O),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(O),o[L].add(p),o[I].add(p),o[P].add(p),l[L].add(m),l[I].add(m),l[P].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let L=0,I=S.length;L<I;++L){let P=S[L],O=P.start,H=P.count;for(let D=O,q=O+H;D<q;D+=3)y(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let _=new F,A=new F,w=new F,x=new F;function M(L){w.fromBufferAttribute(s,L),x.copy(w);let I=o[L];_.copy(I),_.sub(w.multiplyScalar(w.dot(I))).normalize(),A.crossVectors(x,I);let O=A.dot(l[L])<0?-1:1;a.setXYZW(L,_.x,_.y,_.z,O)}for(let L=0,I=n.count;L<I;++L)c[L]&&M(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new oi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ai.fromBufferAttribute(t,e),ai.normalize(),t.setXYZ(e,ai.x,ai.y,ai.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new oi(f,h,u)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ol=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Nh,this.updateRanges=[],this.version=0,this.uuid=ys()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=hf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=hf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function hf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ys()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ri=new F,ya=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?pc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ri.fromBufferAttribute(this,e),Ri.applyMatrix4(t),this.setXYZ(e,Ri.x,Ri.y,Ri.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ri.fromBufferAttribute(this,e),Ri.applyNormalMatrix(t),this.setXYZ(e,Ri.x,Ri.y,Ri.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ri.fromBufferAttribute(this,e),Ri.transformDirection(t),this.setXYZ(e,Ri.x,Ri.y,Ri.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new oi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Fh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Oh(t,this.data.array)}},sh=new F,Em=new F,Am=new ee,fn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=sh.subVectors(n,e).cross(Em.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(sh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Am.getNormalMatrix(t),s=this.coplanarPoint(sh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Rm=0,An=class extends wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=Pr,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mh,this.blendDst=Sh,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=id,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ko,this.stencilZFail=Ko,this.stencilZPass=Ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new fn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ir=class extends An{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pr,ia=new F,mr=new F,gr=new F,xr=new zt,na=new zt,dd=new de,wo=new F,sa=new F,To=new F,uf=new zt,rh=new zt,ff=new zt,_a=class extends Ge{constructor(t=new Ir){if(super(),this.isSprite=!0,this.type="Sprite",pr===void 0){pr=new li;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ol(e,5);pr.setIndex([0,1,2,0,2,3]),pr.setAttribute("position",new ya(n,3,0,!1)),pr.setAttribute("uv",new ya(n,2,3,!1))}this.geometry=pr,this.material=t,this.center=new zt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mr.setFromMatrixScale(this.matrixWorld),dd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),gr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mr.multiplyScalar(-gr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Eo(wo.set(-.5,-.5,0),gr,a,mr,s,r),Eo(sa.set(.5,-.5,0),gr,a,mr,s,r),Eo(To.set(.5,.5,0),gr,a,mr,s,r),uf.set(0,0),rh.set(1,0),ff.set(1,1);let o=t.ray.intersectTriangle(wo,sa,To,!1,ia);if(o===null&&(Eo(sa.set(-.5,.5,0),gr,a,mr,s,r),rh.set(0,1),o=t.ray.intersectTriangle(wo,To,sa,!1,ia),o===null))return;let l=t.ray.origin.distanceTo(ia);l<t.near||l>t.far||e.push({distance:l,point:ia.clone(),uv:Sn.getInterpolation(ia,wo,sa,To,uf,rh,ff,new zt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Eo(i,t,e,n,s,r){xr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(na.x=r*xr.x-s*xr.y,na.y=s*xr.x+r*xr.y):na.copy(xr),i.copy(t),i.x+=na.x,i.y+=na.y,i.applyMatrix4(dd)}var Vn=new F,ah=new F,Ao=new F,Ro=new F,Ma=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ah.copy(t).add(e).multiplyScalar(.5),Ao.copy(e).sub(t).normalize(),Ro.copy(this.origin).sub(ah);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ao),o=Ro.dot(this.direction),l=-Ro.dot(Ao),c=Ro.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ah).addScaledVector(Ao,f),d}intersectSphere(t,e){if(t.radius<0)return null;Vn.subVectors(t.center,this.origin);let n=Vn.dot(this.direction),s=Vn.dot(Vn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,g=e.x-a.x,v=e.y-a.y,p=e.z-a.z,m=n.x-a.x,y=n.y-a.y,S=n.z-a.z,_=Math.abs(l),A=Math.abs(c),w=Math.abs(h),x,M,L,I,P,O,H,D,q,J,X,at;if(_>=A&&_>=w?(L=l,O=u,q=g,at=m,l>=0?(x=c,M=h,I=f,P=d,H=v,D=p,J=y,X=S):(x=h,M=c,I=d,P=f,H=p,D=v,J=S,X=y)):A>=w?(L=c,O=f,q=v,at=y,c>=0?(x=h,M=l,I=d,P=u,H=p,D=g,J=S,X=m):(x=l,M=h,I=u,P=d,H=g,D=p,J=m,X=S)):(L=h,O=d,q=p,at=S,h>=0?(x=l,M=c,I=u,P=f,H=g,D=v,J=m,X=y):(x=c,M=l,I=f,P=u,H=v,D=g,J=y,X=m)),L===0)return null;let K=x/L,tt=M/L,rt=1/L,Lt=I-K*O,$t=P-tt*O,Q=H-K*q,yt=D-tt*q,Rt=J-K*at,Ot=X-tt*at,wt=Rt*yt-Ot*Q,Bt=Lt*Ot-$t*Rt,ke=Q*$t-yt*Lt;if(s){if(wt<0||Bt<0||ke<0)return null}else if((wt<0||Bt<0||ke<0)&&(wt>0||Bt>0||ke>0))return null;let Yt=wt+Bt+ke;if(Yt===0)return null;let pe=rt*(wt*O+Bt*q+ke*at);return(Yt>0?pe<0:pe>0)?null:this.at(pe/Yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Di=class extends An{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=El,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},df=new de,Ls=new Ma,Co=new pn,pf=new F,Io=new F,Lo=new F,Do=new F,oh=new F,No=new F,mf=new F,Po=new F,Me=class extends Ge{constructor(t=new li,e=new Di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){No.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(oh.fromBufferAttribute(u,t),a?No.addScaledVector(oh,h):No.addScaledVector(oh.sub(e),h))}e.add(No)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(r),Ls.copy(t.ray).recast(t.near),!(Co.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(Co,pf)===null||Ls.origin.distanceToSquared(pf)>(t.far-t.near)**2))&&(df.copy(r).invert(),Ls.copy(t.ray).applyMatrix4(df),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ls)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=a[p.materialIndex],y=Math.max(p.start,d.start),S=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let _=y,A=S;_<A;_+=3){let w=o.getX(_),x=o.getX(_+1),M=o.getX(_+2);s=ko(this,m,t,n,c,h,u,w,x,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let y=o.getX(p),S=o.getX(p+1),_=o.getX(p+2);s=ko(this,a,t,n,c,h,u,y,S,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=a[p.materialIndex],y=Math.max(p.start,d.start),S=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let _=y,A=S;_<A;_+=3){let w=_,x=_+1,M=_+2;s=ko(this,m,t,n,c,h,u,w,x,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let y=p,S=p+1,_=p+2;s=ko(this,a,t,n,c,h,u,y,S,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Cm(i,t,e,n,s,r,a,o){let l;if(t.side===pi?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===xs,o),l===null)return null;Po.copy(o),Po.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Po);return c<e.near||c>e.far?null:{distance:c,point:Po.clone(),object:i}}function ko(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Io),i.getVertexPosition(l,Lo),i.getVertexPosition(c,Do);let h=Cm(i,t,e,n,Io,Lo,Do,mf);if(h){let u=new F;Sn.getBarycoord(mf,Io,Lo,Do,u),s&&(h.uv=Sn.getInterpolatedAttribute(s,o,l,c,u,new zt)),r&&(h.uv1=Sn.getInterpolatedAttribute(r,o,l,c,u,new zt)),a&&(h.normal=Sn.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new F,materialIndex:0};Sn.getNormal(Io,Lo,Do,f.normal),h.face=f,h.barycoord=u}return h}var Sa=class extends Li{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ee,h=Ee,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ba=class extends oi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vr=new de,gf=new de,Uo=[],xf=new En,Im=new de,ra=new Me,aa=new pn,mn=class extends Me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ba(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Im)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new En),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vr),xf.copy(t.boundingBox).applyMatrix4(vr),this.boundingBox.union(xf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vr),aa.copy(t.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(aa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ra.geometry=this.geometry,ra.material=this.material,ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),aa.copy(this.boundingSphere),aa.applyMatrix4(n),t.ray.intersectsSphere(aa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vr),gf.multiplyMatrices(n,vr),ra.matrixWorld=gf,ra.raycast(t,Uo);for(let a=0,o=Uo.length;a<o;a++){let l=Uo[a];l.instanceId=r,l.object=this,e.push(l)}Uo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ba(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sa(new Float32Array(s*this.count),s,this.count,Nl,ji));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ds=new pn,Lm=new zt(.5,.5),Fo=new F,us=class{constructor(t=new fn,e=new fn,n=new fn,s=new fn,r=new fn,a=new fn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],v=r[9],p=r[10],m=r[11],y=r[12],S=r[13],_=r[14],A=r[15];if(s[0].setComponents(c-a,d-h,m-g,A-y).normalize(),s[1].setComponents(c+a,d+h,m+g,A+y).normalize(),s[2].setComponents(c+o,d+u,m+v,A+S).normalize(),s[3].setComponents(c-o,d-u,m-v,A-S).normalize(),n)s[4].setComponents(l,f,p,_).normalize(),s[5].setComponents(c-l,d-f,m-p,A-_).normalize();else if(s[4].setComponents(c-l,d-f,m-p,A-_).normalize(),e===Qi)s[5].setComponents(c+l,d+f,m+p,A+_).normalize();else if(e===Tr)s[5].setComponents(l,f,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(t){Ds.center.set(0,0,0);let e=Lm.distanceTo(t.center);return Ds.radius=.7071067811865476+e,Ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Fo.x=s.normal.x>0?t.max.x:t.min.x,Fo.y=s.normal.y>0?t.max.y:t.min.y,Fo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vf=new de,ll=class i{constructor(){this.coordinateSystem=Qi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];vf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new us),n[s].setFromProjectionMatrix(vf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new us),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var qn=class extends An{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},cl=new F,hl=new F,yf=new de,oa=new Ma,Oo=new pn,lh=new F,_f=new F,ul=class extends Ge{constructor(t=new li,e=new qn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)cl.fromBufferAttribute(e,s-1),hl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=cl.distanceTo(hl);t.setAttribute("lineDistance",new De(n,1))}else Zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(s),Oo.radius+=r,t.ray.intersectsSphere(Oo)===!1)return;yf.copy(s).invert(),oa.copy(t.ray).applyMatrix4(yf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=d,p=g-1;v<p;v+=c){let m=h.getX(v),y=h.getX(v+1),S=Bo(this,t,oa,l,m,y,v);S&&e.push(S)}if(this.isLineLoop){let v=h.getX(g-1),p=h.getX(d),m=Bo(this,t,oa,l,v,p,g-1);m&&e.push(m)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=d,p=g-1;v<p;v+=c){let m=Bo(this,t,oa,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){let v=Bo(this,t,oa,l,g-1,d,g-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Bo(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(cl.fromBufferAttribute(o,s),hl.fromBufferAttribute(o,r),e.distanceSqToSegment(cl,hl,lh,_f)>n)return;lh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(lh);if(!(c<t.near||c>t.far))return{distance:c,point:_f.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Mf=new F,Sf=new F,fs=class extends ul{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Mf.fromBufferAttribute(e,s),Sf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Mf.distanceTo(Sf);t.setAttribute("lineDistance",new De(n,1))}else Zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var wa=class extends Li{constructor(t=[],e=zs,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Kn=class extends Li{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gn=class extends Li{constructor(t,e,n=Wi,s,r,a,o=Ee,l=Ee,c,h=Wn,u=1){if(h!==Wn&&h!==$n)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ta=class extends gn{constructor(t,e=Wi,n=zs,s,r,a=Ee,o=Ee,l,c=Wn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ea=class extends Li{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pe=class i extends li{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(u,2));function g(v,p,m,y,S,_,A,w,x,M,L){let I=_/x,P=A/M,O=_/2,H=A/2,D=w/2,q=x+1,J=M+1,X=0,at=0,K=new F;for(let tt=0;tt<J;tt++){let rt=tt*P-H;for(let Lt=0;Lt<q;Lt++){let $t=Lt*I-O;K[v]=$t*y,K[p]=rt*S,K[m]=D,c.push(K.x,K.y,K.z),K[v]=0,K[p]=0,K[m]=w>0?1:-1,h.push(K.x,K.y,K.z),u.push(Lt/x),u.push(1-tt/M),X+=1}}for(let tt=0;tt<M;tt++)for(let rt=0;rt<x;rt++){let Lt=f+rt+q*tt,$t=f+rt+q*(tt+1),Q=f+(rt+1)+q*(tt+1),yt=f+(rt+1)+q*tt;l.push(Lt,$t,yt),l.push($t,Q,yt),at+=6}o.addGroup(d,at,L),d+=at,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var zo=new F,Ho=new F,ch=new F,Vo=new Sn,ks=class extends li{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Sr*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,d=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:v,b:p,c:m}=Vo;if(v.fromBufferAttribute(o,c[0]),p.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),Vo.getNormal(ch),u[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,u[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,u[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){let S=(y+1)%3,_=u[y],A=u[S],w=Vo[h[y]],x=Vo[h[S]],M=`${_}_${A}`,L=`${A}_${_}`,I=f.get(L);I?(ch.dot(I.normal)<=r&&(d.push(w.x,w.y,w.z),d.push(x.x,x.y,x.z)),f.set(L,null)):f.has(M)||f.set(M,{index0:c[y],index1:c[S],normal:ch.clone()})}}for(let g of f.values())if(g){let{index0:v,index1:p}=g;zo.fromBufferAttribute(o,v),Ho.fromBufferAttribute(o,p),d.push(zo.x,zo.y,zo.z),d.push(Ho.x,Ho.y,Ho.z)}this.setAttribute("position",new De(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var ds=class i extends li{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],v=[],p=[];for(let m=0;m<h;m++){let y=m*f-a;for(let S=0;S<c;S++){let _=S*u-r;g.push(_,-y,0),v.push(0,0,1),p.push(S/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let S=y+c*m,_=y+c*(m+1),A=y+1+c*(m+1),w=y+1+c*m;d.push(S,_,w),d.push(_,A,w)}this.setIndex(d),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Aa=class i extends li{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,f=new F,d=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){let y=[],S=m/n,_=a+S*o,A=t*Math.cos(_),w=Math.sqrt(t*t-A*A),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let L=M/e,I=s+L*r;u.x=-w*Math.cos(I),u.y=A,u.z=w*Math.sin(I),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(L+x,1-S),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let S=h[m][y+1],_=h[m][y],A=h[m+1][y],w=h[m+1][y+1];(m!==0||a>0)&&d.push(S,_,w),(m!==n-1||l<Math.PI)&&d.push(_,A,w)}this.setIndex(d),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ws(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(bf(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(bf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function bi(i){let t={};for(let e=0;e<i.length;e++){let n=Ws(i[e]);for(let s in n)t[s]=n[s]}return t}function bf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Dm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var jn={clone:Ws,merge:bi},Nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,We=class extends An{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nm,this.fragmentShader=Pm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ws(t.uniforms),this.uniformsGroups=Dm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ct().setHex(s.value);break;case"v2":this.uniforms[n].value=new zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new de().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Lr=class extends We{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ui=class extends An{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=El,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fl=class extends An{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dl=class extends An{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function yr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Go(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ps=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;i:{n:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break n;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break i}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break i}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pl=class extends ps{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fh,endingEnd:fh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case dh:r=t,o=2*e-n;break;case ph:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case dh:a=t,l=2*n-e;break;case ph:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),v=g*g,p=v*g,m=-f*p+2*f*v-f*g,y=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*g+1,S=(-1-d)*p+(1.5+d)*v+.5*g,_=d*p-d*v;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+y*a[c+A]+S*a[l+A]+_*a[u+A];return r}},ml=class extends ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},gl=class extends ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xl=class extends ps{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),v=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*v+a[l+p]*g;return r}let f=o*2,d=t-1;for(let g=0;g!==o;++g){let v=a[c+g],p=a[l+g],m=d*f+g*2,y=u[m],S=u[m+1],_=t*f+g*2,A=h[_],w=h[_+1],x=Um(n,e,y,A,s);r[g]=pd(x,v,S,w,p)}return r}};function pd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function km(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Um(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=pd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=km(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Gi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yr(e,this.TimeBufferType),this.values=yr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:yr(t.times,Array),values:yr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Go(t.settings)&&(n.settings={inTangents:yr(t.settings.inTangents,Array),outTangents:yr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ha:e=this.InterpolantFactoryMethodDiscrete;break;case nl:e=this.InterpolantFactoryMethodLinear;break;case qo:e=this.InterpolantFactoryMethodSmooth;break;case uh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ha;case this.InterpolantFactoryMethodLinear:return nl;case this.InterpolantFactoryMethodSmooth:return qo;case this.InterpolantFactoryMethodBezier:return uh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Go(this.settings)&&(wf(this.settings.inTangents,t),wf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Go(this.settings)&&(Tf(this.settings.inTangents,t),Tf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&$p(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[f+g]||v!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Go(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Tf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Gi.prototype.ValueTypeName="";Gi.prototype.TimeBufferType=Float32Array;Gi.prototype.ValueBufferType=Float32Array;Gi.prototype.DefaultInterpolation=nl;var ms=class extends Gi{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=ha;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Gi{constructor(t,e,n,s){super(t,e,n,s)}};vl.prototype.ValueTypeName="color";var yl=class extends Gi{constructor(t,e,n,s){super(t,e,n,s)}};yl.prototype.ValueTypeName="number";var _l=class extends ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Tn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ra=class extends Gi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}};Ra.prototype.ValueTypeName="quaternion";Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Gi{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=ha;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends Gi{constructor(t,e,n,s){super(t,e,n,s)}};Ml.prototype.ValueTypeName="vector";var Sl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},md=new Sl,bl=class{constructor(t){this.manager=t!==void 0?t:md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};bl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ca=class extends Ge{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Us=class extends Ca{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},hh=new de,Ef=new F,Af=new F,wl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=Si,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ef.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ef),Af.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Af),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){hh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(hh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Tr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(hh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Wo=new F,Xo=new Tn,Mn=new F,Ia=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wo,Xo,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wo,Xo,Mn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Wo,Xo,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wo,Xo,Mn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},hs=new F,Rf=new zt,Cf=new zt,Ci=class extends Ia{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hs.x,hs.y).multiplyScalar(-t/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-t/hs.z)}getViewSize(t,e){return this.getViewBounds(t,Rf,Cf),e.subVectors(Cf,Rf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Yn=class extends Ia{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},mh=class extends wl{constructor(){super(new Yn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fs=class extends Ca{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new mh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var _r=-90,Mr=1,Dr=class extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ci(_r,Mr,t,e);s.layers=this.layers,this.add(s);let r=new Ci(_r,Mr,t,e);r.layers=this.layers,this.add(r);let a=new Ci(_r,Mr,t,e);a.layers=this.layers,this.add(a);let o=new Ci(_r,Mr,t,e);o.layers=this.layers,this.add(o);let l=new Ci(_r,Mr,t,e);l.layers=this.layers,this.add(l);let c=new Ci(_r,Mr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Qi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Tl=class extends Ci{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},La=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Fm.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Fm(){this._document.hidden===!1&&this.reset()}var zh="\\[\\]\\.:\\/",Om=new RegExp("["+zh+"]","g"),Hh="[^"+zh+"]",Bm="[^"+zh.replace("\\.","")+"]",zm=/((?:WC+[\/:])*)/.source.replace("WC",Hh),Hm=/(WCOD+)?/.source.replace("WCOD",Bm),Vm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hh),Gm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hh),Wm=new RegExp("^"+zm+Hm+Vm+Gm+"$"),Xm=["material","materials","bones","map"],gh=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Om,"")}static parseTrackName(t){let e=Wm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=gh;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var I_=new Float32Array(1);var xh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Vh(i,t,e,n){let s=qm(n);switch(e){case Rh:return i*t;case Nl:return i*t/s.components*s.byteLength;case Pl:return i*t/s.components*s.byteLength;case vs:return i*t*2/s.components*s.byteLength;case kl:return i*t*2/s.components*s.byteLength;case Ch:return i*t*3/s.components*s.byteLength;case Xi:return i*t*4/s.components*s.byteLength;case Ul:return i*t*4/s.components*s.byteLength;case za:case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Va:case Ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ol:case zl:return Math.max(i,16)*Math.max(t,8)/4;case Fl:case Bl:return Math.max(i,8)*Math.max(t,8)/2;case Hl:case Vl:case Wl:case Xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gl:case Wa:case ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case jl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case oc:case lc:case cc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hc:case uc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Xa:case fc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qm(i){switch(i){case Si:case wh:return{byteLength:1,components:1};case Ur:case Th:case Je:return{byteLength:2,components:1};case Ll:case Dl:return{byteLength:2,components:4};case Wi:case Il:case ji:return{byteLength:4,components:1};case Eh:case Ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Fd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ym(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jm=`#ifdef USE_ALPHAHASH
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
#endif`,$m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,e0=`#ifdef USE_AOMAP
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
#endif`,i0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n0=`#ifdef USE_BATCHING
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
#endif`,s0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,r0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,l0=`#ifdef USE_IRIDESCENCE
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
#endif`,c0=`#ifdef USE_BUMPMAP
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
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,v0=`#define PI 3.141592653589793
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
} // validated`,y0=`vec3 transformedNormal = objectNormal;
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
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,b0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w0="gl_FragColor = linearToOutputTexel( gl_FragColor );",T0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,N0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,k0=`#ifdef USE_GRADIENTMAP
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
}`,U0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,F0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,z0=`#ifdef USE_ENVMAP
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
#endif`,H0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X0=`PhysicalMaterial material;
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
#endif`,q0=`uniform sampler2D dfgLUT;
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
}`,K0=`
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
#endif`,Y0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Z0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sg=`#if defined( USE_POINTS_UV )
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
#endif`,rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lg=`#if defined( USE_MORPHCOLORS )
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
#endif`,cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`#ifdef USE_MORPHTARGETS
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
#endif`,ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xg=`#ifdef USE_NORMALMAP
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
#endif`,vg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ng=`float getShadowMask() {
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
}`,Pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,Ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fg=`#ifdef USE_SKINNING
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
#endif`,Og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,Gg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zg=`uniform sampler2D t2D;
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`uniform float backgroundBlurriness;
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`#include <common>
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
}`,ex=`#if DEPTH_PACKING == 3200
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
}`,ix=`#define DISTANCE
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
}`,nx=`#define DISTANCE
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`uniform float scale;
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
}`,ox=`uniform vec3 diffuse;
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
}`,lx=`#include <common>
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
}`,cx=`uniform vec3 diffuse;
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
}`,hx=`#define LAMBERT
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
}`,ux=`#define LAMBERT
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
}`,fx=`#define MATCAP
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
}`,dx=`#define MATCAP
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
}`,px=`#define NORMAL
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
}`,mx=`#define NORMAL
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
}`,gx=`#define PHONG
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
}`,xx=`#define PHONG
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
}`,vx=`#define STANDARD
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
}`,yx=`#define STANDARD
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
}`,_x=`#define TOON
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
}`,Mx=`#define TOON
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
}`,Sx=`uniform float size;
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
}`,bx=`uniform vec3 diffuse;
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
}`,wx=`#include <common>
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
}`,Tx=`uniform vec3 color;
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
}`,Ex=`uniform float rotation;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Zm,alphahash_pars_fragment:Jm,alphamap_fragment:$m,alphamap_pars_fragment:Qm,alphatest_fragment:jm,alphatest_pars_fragment:t0,aomap_fragment:e0,aomap_pars_fragment:i0,batching_pars_vertex:n0,batching_vertex:s0,begin_vertex:r0,beginnormal_vertex:a0,bsdfs:o0,iridescence_fragment:l0,bumpmap_pars_fragment:c0,clipping_planes_fragment:h0,clipping_planes_pars_fragment:u0,clipping_planes_pars_vertex:f0,clipping_planes_vertex:d0,color_fragment:p0,color_pars_fragment:m0,color_pars_vertex:g0,color_vertex:x0,common:v0,defaultnormal_vertex:y0,displacementmap_pars_vertex:_0,displacementmap_vertex:M0,emissivemap_fragment:S0,emissivemap_pars_fragment:b0,colorspace_fragment:w0,colorspace_pars_fragment:T0,envmap_fragment:E0,envmap_common_pars_fragment:A0,envmap_pars_fragment:R0,envmap_pars_vertex:C0,envmap_physical_pars_fragment:z0,envmap_vertex:I0,fog_vertex:L0,fog_pars_vertex:D0,fog_fragment:N0,fog_pars_fragment:P0,gradientmap_pars_fragment:k0,lightmap_pars_fragment:U0,lights_lambert_fragment:F0,lights_lambert_pars_fragment:O0,lights_pars_begin:B0,lights_toon_fragment:H0,lights_toon_pars_fragment:V0,lights_phong_fragment:G0,lights_phong_pars_fragment:W0,lights_physical_fragment:X0,lights_physical_pars_fragment:q0,lights_fragment_begin:K0,lights_fragment_maps:Y0,lights_fragment_end:Z0,lightprobes_pars_fragment:J0,logdepthbuf_fragment:$0,logdepthbuf_pars_fragment:Q0,logdepthbuf_pars_vertex:j0,logdepthbuf_vertex:tg,map_fragment:eg,map_pars_fragment:ig,map_particle_fragment:ng,map_particle_pars_fragment:sg,metalnessmap_fragment:rg,metalnessmap_pars_fragment:ag,morphinstance_vertex:og,morphcolor_vertex:lg,morphnormal_vertex:cg,morphtarget_pars_vertex:hg,morphtarget_vertex:ug,normal_fragment_begin:fg,normal_fragment_maps:dg,normal_pars_fragment:pg,normal_pars_vertex:mg,normal_vertex:gg,normalmap_pars_fragment:xg,clearcoat_normal_fragment_begin:vg,clearcoat_normal_fragment_maps:yg,clearcoat_pars_fragment:_g,iridescence_pars_fragment:Mg,opaque_fragment:Sg,packing:bg,premultiplied_alpha_fragment:wg,project_vertex:Tg,dithering_fragment:Eg,dithering_pars_fragment:Ag,roughnessmap_fragment:Rg,roughnessmap_pars_fragment:Cg,shadowmap_pars_fragment:Ig,shadowmap_pars_vertex:Lg,shadowmap_vertex:Dg,shadowmask_pars_fragment:Ng,skinbase_vertex:Pg,skinning_pars_vertex:kg,skinning_vertex:Ug,skinnormal_vertex:Fg,specularmap_fragment:Og,specularmap_pars_fragment:Bg,tonemapping_fragment:zg,tonemapping_pars_fragment:Hg,transmission_fragment:Vg,transmission_pars_fragment:Gg,uv_pars_fragment:Wg,uv_pars_vertex:Xg,uv_vertex:qg,worldpos_vertex:Kg,background_vert:Yg,background_frag:Zg,backgroundCube_vert:Jg,backgroundCube_frag:$g,cube_vert:Qg,cube_frag:jg,depth_vert:tx,depth_frag:ex,distance_vert:ix,distance_frag:nx,equirect_vert:sx,equirect_frag:rx,linedashed_vert:ax,linedashed_frag:ox,meshbasic_vert:lx,meshbasic_frag:cx,meshlambert_vert:hx,meshlambert_frag:ux,meshmatcap_vert:fx,meshmatcap_frag:dx,meshnormal_vert:px,meshnormal_frag:mx,meshphong_vert:gx,meshphong_frag:xx,meshphysical_vert:vx,meshphysical_frag:yx,meshtoon_vert:_x,meshtoon_frag:Mx,points_vert:Sx,points_frag:bx,shadow_vert:wx,shadow_frag:Tx,sprite_vert:Ex,sprite_frag:Ax},Et={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},In={basic:{uniforms:bi([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:bi([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:bi([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:bi([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:bi([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Ct(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:bi([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:bi([Et.points,Et.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:bi([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:bi([Et.common,Et.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:bi([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:bi([Et.sprite,Et.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:bi([Et.common,Et.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:bi([Et.lights,Et.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};In.physical={uniforms:bi([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var mc={r:0,b:0,g:0},Rx=new de,Od=new ee;Od.set(-1,0,0,0,1,0,0,0,1);function Cx(i,t,e,n,s,r){let a=new Ct(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function d(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let _=y.backgroundBlurriness>0;S=t.get(S,_)}return S}function g(y){let S=!1,_=d(y);_===null?p(a,o):_&&_.isColor&&(p(_,1),S=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,S){let _=d(S);_&&_.isCubeTexture?(c===void 0&&(c=new Me(new Pe(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:Ws(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Od),c.material.toneMapped=le.getTransfer(_.colorSpace)!==xe,(h!==_||u!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Me(new ds(2,2),new We({name:"BackgroundMaterial",uniforms:Ws(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=le.getTransfer(_.colorSpace)!==xe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,S){y.getRGB(mc,Bh(i)),e.buffers.color.setClear(mc.r,mc.g,mc.b,S,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),o=S,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(a,o)},render:g,addToRenderList:v,dispose:m}}function Ix(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(P,O,H,D,q){let J=!1,X=u(P,D,H,O);r!==X&&(r=X,c(r.object)),J=d(P,D,H,q),J&&g(P,D,H,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,_(P,O,H,D),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,O,H,D){let q=D.wireframe===!0,J=n[O.id];J===void 0&&(J={},n[O.id]=J);let X=P.isInstancedMesh===!0?P.id:0,at=J[X];at===void 0&&(at={},J[X]=at);let K=at[H.id];K===void 0&&(K={},at[H.id]=K);let tt=K[q];return tt===void 0&&(tt=f(l()),K[q]=tt),tt}function f(P){let O=[],H=[],D=[];for(let q=0;q<e;q++)O[q]=0,H[q]=0,D[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:H,attributeDivisors:D,object:P,attributes:{},index:null}}function d(P,O,H,D){let q=r.attributes,J=O.attributes,X=0,at=H.getAttributes();for(let K in at)if(at[K].location>=0){let rt=q[K],Lt=J[K];if(Lt===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(Lt=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(Lt=P.instanceColor)),rt===void 0||rt.attribute!==Lt||Lt&&rt.data!==Lt.data)return!0;X++}return r.attributesNum!==X||r.index!==D}function g(P,O,H,D){let q={},J=O.attributes,X=0,at=H.getAttributes();for(let K in at)if(at[K].location>=0){let rt=J[K];rt===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(rt=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(rt=P.instanceColor));let Lt={};Lt.attribute=rt,rt&&rt.data&&(Lt.data=rt.data),q[K]=Lt,X++}r.attributes=q,r.attributesNum=X,r.index=D}function v(){let P=r.newAttributes;for(let O=0,H=P.length;O<H;O++)P[O]=0}function p(P){m(P,0)}function m(P,O){let H=r.newAttributes,D=r.enabledAttributes,q=r.attributeDivisors;H[P]=1,D[P]===0&&(i.enableVertexAttribArray(P),D[P]=1),q[P]!==O&&(i.vertexAttribDivisor(P,O),q[P]=O)}function y(){let P=r.newAttributes,O=r.enabledAttributes;for(let H=0,D=O.length;H<D;H++)O[H]!==P[H]&&(i.disableVertexAttribArray(H),O[H]=0)}function S(P,O,H,D,q,J,X){X===!0?i.vertexAttribIPointer(P,O,H,q,J):i.vertexAttribPointer(P,O,H,D,q,J)}function _(P,O,H,D){v();let q=D.attributes,J=H.getAttributes(),X=O.defaultAttributeValues;for(let at in J){let K=J[at];if(K.location>=0){let tt=q[at];if(tt===void 0&&(at==="instanceMatrix"&&P.instanceMatrix&&(tt=P.instanceMatrix),at==="instanceColor"&&P.instanceColor&&(tt=P.instanceColor)),tt!==void 0){let rt=tt.normalized,Lt=tt.itemSize,$t=t.get(tt);if($t===void 0)continue;let Q=$t.buffer,yt=$t.type,Rt=$t.bytesPerElement,Ot=yt===i.INT||yt===i.UNSIGNED_INT||tt.gpuType===Il;if(tt.isInterleavedBufferAttribute){let wt=tt.data,Bt=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,ke=tt.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let Yt=0;Yt<K.locationSize;Yt++)m(K.location+Yt,wt.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let Yt=0;Yt<K.locationSize;Yt++)p(K.location+Yt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Yt=0;Yt<K.locationSize;Yt++)S(K.location+Yt,Lt/K.locationSize,yt,rt,Bt*Rt,(ke+Lt/K.locationSize*Yt)*Rt,Ot)}else{if(tt.isInstancedBufferAttribute){for(let wt=0;wt<K.locationSize;wt++)m(K.location+wt,tt.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let wt=0;wt<K.locationSize;wt++)p(K.location+wt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let wt=0;wt<K.locationSize;wt++)S(K.location+wt,Lt/K.locationSize,yt,rt,Lt*Rt,Lt/K.locationSize*wt*Rt,Ot)}}else if(X!==void 0){let rt=X[at];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(K.location,rt);break;case 3:i.vertexAttrib3fv(K.location,rt);break;case 4:i.vertexAttrib4fv(K.location,rt);break;default:i.vertexAttrib1fv(K.location,rt)}}}}y()}function A(){L();for(let P in n){let O=n[P];for(let H in O){let D=O[H];for(let q in D){let J=D[q];for(let X in J)h(J[X].object),delete J[X];delete D[q]}}delete n[P]}}function w(P){if(n[P.id]===void 0)return;let O=n[P.id];for(let H in O){let D=O[H];for(let q in D){let J=D[q];for(let X in J)h(J[X].object),delete J[X];delete D[q]}}delete n[P.id]}function x(P){for(let O in n){let H=n[O];for(let D in H){let q=H[D];if(q[P.id]===void 0)continue;let J=q[P.id];for(let X in J)h(J[X].object),delete J[X];delete q[P.id]}}}function M(P){for(let O in n){let H=n[O],D=P.isInstancedMesh===!0?P.id:0,q=H[D];if(q!==void 0){for(let J in q){let X=q[J];for(let at in X)h(X[at].object),delete X[at];delete q[J]}delete H[D],Object.keys(H).length===0&&delete n[O]}}}function L(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:I,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function Lx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Dx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Xi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===Je&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Si&&x!==ji&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:_,maxSamples:A,samples:w}}function Nx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new fn,o=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,S=y*4,_=m.clippingState||null;l.value=_,_=h(g,f,S,d);for(let A=0;A!==S;++A)_[A]=e[A];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let m=d+v*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,_=d;S!==v;++S,_+=4)a.copy(u[S]).applyMatrix4(y,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var Za=class extends Ve{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new wa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pe(5,5,5),r=new We({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pi,blending:Zn});r.uniforms.tEquirect.value=e;let a=new Me(s,r),o=e.minFilter;return e.minFilter===Jn&&(e.minFilter=Ii),new Dr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},gd=256,Px=3,kx=20,Bd=256,zd=16,Ux=3,Fx=new F,Ox=new Ct,xc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Dr(1,10,null),this._boxMesh=new Me(new Pe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Fx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Ox));let p=new Dr(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gd,Uh(t))}_fromTexture(t,e){t.mapping===zs||t.mapping===kr?this._setSize(t.image.length===0?gd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=xd(t,!1,!1),n=Math.log2(t)-Px;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===zs||t.mapping===kr?(this._cubemapMaterial===null&&(this._cubemapMaterial=yd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Bx(),this._integrationMaterial=zx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/zd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Ux)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Bd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Hx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function xd(i,t,e){return new Za(i,{minFilter:Jn,generateMipmaps:t,type:Je,colorSpace:ua,depthBuffer:e})}function Ja(i,t,e){return new We({name:i,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:pi,blending:Zn,depthTest:!1,depthWrite:!1})}function Bx(){return Ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bd}u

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
	`)}function zx(){return Ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zd}},`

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
	`)}function Hx(){return Ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kx}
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
	`)}function vd(){return Ja("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yd(){return Ja("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Vx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Al||d===Rl)if(t.has(f)){let g=t.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let v=new Za(g.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===Al||d===Rl,v=d===zs||d===kr;if(g||v){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new xc(i)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let y=f.image;return g&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new xc(i)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===Al?f.mapping=zs:d===Rl&&(f.mapping=kr),f}function l(f){let d=0,g=6;for(let v=0;v<g;v++)f[v]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Gx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&la("WebGLRenderer: "+n+" extension not supported."),s}}}function Wx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(g){let v=g.attributes;for(let p in v)t.update(v[p],i.ARRAY_BUFFER)}function u(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let y=v!==null?v.array.length:p.array.length/3-1,S=p.count>=65535?va:xa,_=new S(Math.ceil(y/3)*6,1),A=_.array;if(v!==null){let x=v.array;m=v.version;for(let M=0,L=0;M<y;M+=3){let I=x[M+0],P=x[M+1],O=x[M+2];A[L++]=I,A[L++]=P,A[L++]=P,A[L++]=O,A[L++]=O,A[L++]=I}}else{m=p.version;for(let x=0,M=0;x<y;x+=3){let L=x+0,I=x+1,P=x+2;A[M++]=L,A[M++]=I,A[M++]=I,A[M++]=P,A[M++]=P,A[M++]=L}}_.version=m;let w=r.get(g);w&&t.remove(w),r.set(g,_)}function f(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Xx(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let v=0;for(let p=0;p<d;p++)v+=f[p];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function qx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Kx(i,t,e){let n=new WeakMap,s=new Ne;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let L=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let _=o.attributes.position.count*S,A=1;_>t.maxTextureSize&&(A=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*A*4*u),x=new Ns(w,_,A,u);x.type=ji,x.needsUpdate=!0;let M=S*4;for(let I=0;I<u;I++){let P=p[I],O=m[I],H=y[I],D=_*A*4*I;for(let q=0;q<P.count;q++){let J=q*M;d===!0&&(s.fromBufferAttribute(P,q),w[D+J+0]=s.x,w[D+J+1]=s.y,w[D+J+2]=s.z,w[D+J+3]=0),g===!0&&(s.fromBufferAttribute(O,q),w[D+J+4]=s.x,w[D+J+5]=s.y,w[D+J+6]=s.z,w[D+J+7]=0),v===!0&&(s.fromBufferAttribute(H,q),w[D+J+8]=s.x,w[D+J+9]=s.y,w[D+J+10]=s.z,w[D+J+11]=H.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new zt(_,A)},n.set(o,f),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Yx(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Zx={[Pa]:"LINEAR_TONE_MAPPING",[ka]:"REINHARD_TONE_MAPPING",[Ua]:"CINEON_TONE_MAPPING",[Bs]:"ACES_FILMIC_TONE_MAPPING",[Oa]:"AGX_TONE_MAPPING",[Ba]:"NEUTRAL_TONE_MAPPING",[Fa]:"CUSTOM_TONE_MAPPING"};function Jx(i,t,e,n,s,r){let a=new Ve(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new li;h.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new De([0,2,0,0,2,0],2));let u=new Lr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Me(h,u),d=new Yn(-1,1,1,-1,0,1),g=null,v=null,p=!1,m,y=null,S=[],_=!1;this.setSize=function(A,w){a.setSize(A,w),o!==null&&o.setSize(A,w),l!==null&&l.setSize(A,w);for(let x=0;x<S.length;x++){let M=S[x];M.setSize&&M.setSize(A,w)}},this.setEffects=function(A){S=A,_=S.length>0&&S[0].isRenderPass===!0;let w=a.width,x=a.height;S.length>0&&o===null&&(o=new Ve(w,x,{type:Je,depthBuffer:!1,stencilBuffer:!1}),l=new Ve(w,x,{type:Je,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&S.some(L=>L.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new gn(w,x),r===!0&&(c.format=$n,c.type=Vs)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let L=0;L<S.length;L++){let I=S[L];I.setSize&&I.setSize(w,x),M&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(A,w){if(p||A.toneMapping===Rn&&S.length===0)return!1;if(y=w,w!==null){let x=w.width,M=w.height;(a.width!==x||a.height!==M)&&this.setSize(x,M)}return _===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=Rn,!0},this.hasRenderPass=function(){return _},this.end=function(A,w){A.toneMapping=m,p=!0;let x=a,M=o;for(let L=0;L<S.length;L++){let I=S[L];I.enabled!==!1&&(I.render(A,M,x,w),I.needsSwap!==!1&&(x=M,M=M===o?l:o))}if(g!==A.outputColorSpace||v!==A.toneMapping){g=A.outputColorSpace,v=A.toneMapping,u.defines={},le.getTransfer(g)===xe&&(u.defines.SRGB_TRANSFER="");let L=Zx[v];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(y),A.render(f,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Hd=new Li,Vd=new gn(1,1),Gd=new Ta(1),Wd=new Ns,Xd=new al,qd=new wa,_d=[],Md=[],Sd=new Float32Array(16),bd=new Float32Array(9),wd=new Float32Array(4);function Or(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_d[s];if(r===void 0&&(r=new Float32Array(s),_d[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function yc(i,t){let e=Md[t];e===void 0&&(e=new Int32Array(t),Md[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $x(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function ev(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if($e(e,n))return;wd.set(n),i.uniformMatrix2fv(this.addr,!1,wd),Qe(e,n)}}function iv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if($e(e,n))return;bd.set(n),i.uniformMatrix3fv(this.addr,!1,bd),Qe(e,n)}}function nv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if($e(e,n))return;Sd.set(n),i.uniformMatrix4fv(this.addr,!1,Sd),Qe(e,n)}}function sv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function lv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function _c(i){return i.version===0&&(i.compareFunction=Dh,i.needsUpdate=!0),i}function dv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_c(Vd):r=Hd,e.setTexture2D(t||r,s)}function pv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xd,s)}function mv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_c(Gd):r=qd,e.setTextureCube(t||r,s)}function gv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wd,s)}function xv(i){switch(i){case 5126:return $x;case 35664:return Qx;case 35665:return jx;case 35666:return tv;case 35674:return ev;case 35675:return iv;case 35676:return nv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return av;case 35669:case 35673:return ov;case 5125:return lv;case 36294:return hv;case 36295:return uv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return gv}}function vv(i,t){i.uniform1fv(this.addr,t)}function yv(i,t){let e=Or(t,this.size,2);i.uniform2fv(this.addr,e)}function _v(i,t){let e=Or(t,this.size,3);i.uniform3fv(this.addr,e)}function Mv(i,t){let e=Or(t,this.size,4);i.uniform4fv(this.addr,e)}function Sv(i,t){let e=Or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function bv(i,t){let e=Or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function wv(i,t){let e=Or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Tv(i,t){i.uniform1iv(this.addr,t)}function Ev(i,t){i.uniform2iv(this.addr,t)}function Av(i,t){i.uniform3iv(this.addr,t)}function Rv(i,t){i.uniform4iv(this.addr,t)}function Cv(i,t){i.uniform1uiv(this.addr,t)}function Iv(i,t){i.uniform2uiv(this.addr,t)}function Lv(i,t){i.uniform3uiv(this.addr,t)}function Dv(i,t){i.uniform4uiv(this.addr,t)}function Nv(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=_c(Vd):a=Hd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Pv(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Xd,r[a])}function kv(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=_c(Gd):a=qd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Uv(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Wd,r[a])}function Fv(i){switch(i){case 5126:return vv;case 35664:return yv;case 35665:return _v;case 35666:return Mv;case 35674:return Sv;case 35675:return bv;case 35676:return wv;case 5124:case 35670:return Tv;case 35667:case 35671:return Ev;case 35668:case 35672:return Av;case 35669:case 35673:return Rv;case 5125:return Cv;case 36294:return Iv;case 36295:return Lv;case 36296:return Dv;case 35678:case 36198:case 36298:case 36306:case 35682:return Nv;case 35679:case 36299:case 36307:return Pv;case 35680:case 36300:case 36308:case 36293:return kv;case 36289:case 36303:case 36311:case 36292:return Uv}}var Xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=xv(e.type)}},qh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fv(e.type)}},Kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Gh=/(\w+)(\])?(\[|\.)?/g;function Td(i,t){i.seq.push(t),i.map[t.id]=t}function Ov(i,t,e){let n=i.name,s=n.length;for(Gh.lastIndex=0;;){let r=Gh.exec(n),a=Gh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Td(e,c===void 0?new Xh(o,i,t):new qh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Kh(o),Td(e,u)),e=u}}}var Fr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ov(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ed(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Bv=37297,zv=0;function Hv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ad=new ee;function Vv(i){le._getMatrix(Ad,le.workingColorSpace,i);let t=`mat3( ${Ad.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case fa:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Rd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Hv(i.getShaderSource(t),o)}else return r}function Gv(i,t){let e=Vv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Wv={[Pa]:"Linear",[ka]:"Reinhard",[Ua]:"Cineon",[Bs]:"ACESFilmic",[Oa]:"AgX",[Ba]:"Neutral",[Fa]:"Custom"};function Xv(i,t){let e=Wv[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gc=new F;function qv(){le.getLuminanceCoefficients(gc);let i=gc.x.toFixed(4),t=gc.y.toFixed(4),e=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function Yv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Zv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ya(i){return i!==""}function Cd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Id(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Jv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yh(i){return i.replace(Jv,$v)}function $v(i,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Yh(e)}var Qv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ld(i){return i.replace(Qv,jv)}function jv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var ty={[Da]:"SHADOWMAP_TYPE_PCF",[Nr]:"SHADOWMAP_TYPE_VSM"};function ey(i){return ty[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var iy={[kr]:"ENVMAP_MODE_REFRACTION"};function ny(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":iy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sy={[El]:"ENVMAP_BLENDING_MULTIPLY",[$f]:"ENVMAP_BLENDING_MIX",[Qf]:"ENVMAP_BLENDING_ADD"};function ry(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":sy[i.combine]||"ENVMAP_BLENDING_NONE"}function ay(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ey(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ny(e),u=ry(e),f=Kv(e),d=Yv(r),g=s.createProgram(),v,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ya).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ya).join(`
`),p.length>0&&(p+=`
`)):(v=[Dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),p=[Dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Rn?"#define TONE_MAPPING":"",e.toneMapping!==Rn?ae.tonemapping_pars_fragment:"",e.toneMapping!==Rn?Xv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,Gv("linearToOutputTexel",e.outputColorSpace),qv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ya).join(`
`)),a=Yh(a),a=Cd(a,e),a=Id(a,e),o=Yh(o),o=Cd(o,e),o=Id(o,e),a=Ld(a),o=Ld(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===Gs?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+v+a,S=m+p+o,_=Ed(s,s.VERTEX_SHADER,y),A=Ed(s,s.FRAGMENT_SHADER,S);s.attachShader(g,_),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(I){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(_)||"",H=s.getShaderInfoLog(A)||"",D=P.trim(),q=O.trim(),J=H.trim(),X=!0,at=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,_,A);else{let K=Rd(s,_,"vertex"),tt=Rd(s,A,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+D+`
`+K+`
`+tt)}else D!==""?Zt("WebGLProgram: Program Info Log:",D):(q===""||J==="")&&(at=!1);at&&(I.diagnostics={runnable:X,programLog:D,vertexShader:{log:q,prefix:v},fragmentShader:{log:J,prefix:p}})}s.deleteShader(_),s.deleteShader(A),x=new Fr(s,g),M=Zv(s,g)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,Bv)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=A,this}var oy=0,Zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Jh(t),e.set(t,n)),n}},Jh=class{constructor(t){this.id=oy++,this.code=t,this.usedTimes=0}};function ly(i){return i===vs||i===Wa||i===Xa}function cy(i,t,e,n,s,r){let a=new ma,o=new Zh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,M,L,I,P,O){let H=I.fog,D=P.geometry,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=t.get(x.envMap||q,J),at=f[x.type],K=n.precision;x.precision!==null&&(K=n.getMaxPrecision(x.precision),K!==x.precision&&Zt("WebGLProgram.getParameters:",x.precision,"not supported, using",K,"instead."));let tt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,rt=tt!==void 0?tt.length:0,Lt=0;D.morphAttributes.position!==void 0&&(Lt=1),D.morphAttributes.normal!==void 0&&(Lt=2),D.morphAttributes.color!==void 0&&(Lt=3);let $t,Q,yt,Rt;if(at){let Tt=In[at];$t=Tt.vertexShader,Q=Tt.fragmentShader}else{$t=x.vertexShader,Q=x.fragmentShader;let Tt=o.getVertexShaderStage(x),_e=o.getFragmentShaderStage(x);o.update(x,Tt,_e),yt=Tt.id,Rt=_e.id}let Ot=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Bt=P.isInstancedMesh===!0,ke=P.isBatchedMesh===!0,Yt=!!x.map,pe=!!x.matcap,ge=!!X,ne=ge&&X.isPMREMTexture===!0,Xe=!!x.aoMap,Be=!!x.lightMap,ni=!!x.bumpMap&&x.wireframe===!1,Se=!!x.normalMap,fi=!!x.displacementMap,ze=!!x.emissiveMap,gi=!!x.metalnessMap,xi=!!x.roughnessMap,Ti=x.anisotropy>0,U=x.clearcoat>0,Ei=x.diffuseRoughness>0,be=x.dispersion>0,we=x.retroreflectivity>0,Mt=x.iridescence>0,Le=x.sheen>0,Gt=x.transmission>0,Qt=Ti&&!!x.anisotropyMap,C=U&&!!x.clearcoatMap,b=U&&!!x.clearcoatNormalMap,B=U&&!!x.clearcoatRoughnessMap,ot=Ei&&!!x.diffuseRoughnessMap,st=Mt&&!!x.iridescenceMap,ht=Mt&&!!x.iridescenceThicknessMap,St=Le&&!!x.sheenColorMap,j=Le&&!!x.sheenRoughnessMap,et=!!x.specularMap,xt=!!x.specularColorMap,N=!!x.specularIntensityMap,nt=Gt&&!!x.transmissionMap,$=Gt&&!!x.thicknessMap,vt=!!x.gradientMap,dt=!!x.alphaMap,gt=x.alphaTest>0,Vt=!!x.alphaHash,re=!!x.extensions,ut=Rn;x.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(ut=i.toneMapping);let Xt=ne?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,se={shaderID:at,shaderType:x.type,shaderName:x.name,vertexShader:$t,fragmentShader:Q,defines:x.defines,customVertexShaderID:yt,customFragmentShaderID:Rt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:K,batching:ke,batchingColor:ke&&P._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&P.instanceColor!==null,instancingMorph:Bt&&P.morphTexture!==null,outputColorSpace:Ot===null?i.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Yt,matcap:pe,envMap:ge,envMapMode:ge&&X.mapping,envMapPMREM:ne,envMapMaxLod:ne?Xt.length-1:null,envMapSize:ne?Xt[0].width:null,aoMap:Xe,lightMap:Be,bumpMap:ni,normalMap:Se,displacementMap:fi,emissiveMap:ze,normalMapObjectSpace:Se&&x.normalMapType===ed,normalMapTangentSpace:Se&&x.normalMapType===dc,packedNormalMap:Se&&x.normalMapType===dc&&ly(x.normalMap.format),metalnessMap:gi,roughnessMap:xi,anisotropy:Ti,anisotropyMap:Qt,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:B,diffuseRoughness:Ei,diffuseRoughnessMap:ot,dispersion:be,retroreflection:we,iridescence:Mt,iridescenceMap:st,iridescenceThicknessMap:ht,sheen:Le,sheenColorMap:St,sheenRoughnessMap:j,specularMap:et,specularColorMap:xt,specularIntensityMap:N,transmission:Gt,transmissionMap:nt,thicknessMap:$,gradientMap:vt,opaque:x.transparent===!1&&x.blending===Pr&&x.alphaToCoverage===!1,alphaMap:dt,alphaTest:gt,alphaHash:Vt,combine:x.combine,mapUv:Yt&&d(x.map.channel),aoMapUv:Xe&&d(x.aoMap.channel),lightMapUv:Be&&d(x.lightMap.channel),bumpMapUv:ni&&d(x.bumpMap.channel),normalMapUv:Se&&d(x.normalMap.channel),displacementMapUv:fi&&d(x.displacementMap.channel),emissiveMapUv:ze&&d(x.emissiveMap.channel),metalnessMapUv:gi&&d(x.metalnessMap.channel),roughnessMapUv:xi&&d(x.roughnessMap.channel),anisotropyMapUv:Qt&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:st&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:St&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(x.sheenRoughnessMap.channel),specularMapUv:et&&d(x.specularMap.channel),specularColorMapUv:xt&&d(x.specularColorMap.channel),specularIntensityMapUv:N&&d(x.specularIntensityMap.channel),transmissionMapUv:nt&&d(x.transmissionMap.channel),thicknessMapUv:$&&d(x.thicknessMap.channel),alphaMapUv:dt&&d(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Se||Ti),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(Yt||dt),fog:!!H,useFog:x.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&Se===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:wt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:Lt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:O.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:Yt&&x.map.isVideoTexture===!0&&le.getTransfer(x.map.colorSpace)===xe,decodeVideoTextureEmissive:ze&&x.emissiveMap.isVideoTexture===!0&&le.getTransfer(x.emissiveMap.colorSpace)===xe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ze,flipSided:x.side===pi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:re&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&x.extensions.multiDraw===!0||ke)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return se.vertexUv1s=l.has(1),se.vertexUv2s=l.has(2),se.vertexUv3s=l.has(3),l.clear(),se}function v(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)M.push(L),M.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(p(M,x),m(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function p(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function m(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let M=f[x.type],L;if(M){let I=In[M];L=jn.clone(I.uniforms)}else L=x.uniforms;return L}function S(x,M){let L=h.get(M);return L!==void 0?++L.usedTimes:(L=new ay(i,M,x,s),c.push(L),h.set(M,L)),L}function _(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:y,acquireProgram:S,releaseProgram:_,releaseShaderCache:A,programs:c,dispose:w}}function hy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function uy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Nd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,v,p,m){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:p,group:m},i[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=g,y.materialVariant=a(f),y.groupOrder=v,y.renderOrder=f.renderOrder,y.z=p,y.group=m),t++,y}function l(f,d,g,v,p,m,y){y.reversedDepth===!0&&(p=-p);let S=o(f,d,g,v,p,m);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):e.push(S)}function c(f,d,g,v,p,m){let y=o(f,d,g,v,p,m);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,d){e.length>1&&e.sort(f||uy),n.length>1&&n.sort(d||Nd),s.length>1&&s.sort(d||Nd)}function u(){for(let f=t,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function fy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Pd,i.set(n,[a])):s>=r.length?(a=new Pd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function dy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Ct};break;case"SpotLight":e={position:new F,direction:new F,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function py(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var my=0;function gy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function xy(i){let t=new dy,e=py(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new de,a=new de;function o(c){let h=0,u=0,f=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let d=0,g=0,v=0,p=0,m=0,y=0,S=0,_=0,A=0,w=0,x=0,M=0,L=0,I=0;c.sort(gy);for(let O=0,H=c.length;O<H;O++){let D=c[O],q=D.color,J=D.intensity,X=D.distance,at=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===vs?at=D.shadow.map.texture:at=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=q.r*J,u+=q.g*J,f+=q.b*J;else if(D.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(D.sh.coefficients[K],J);I++}else if(D.isSunLight){let K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let tt=D.shadow,rt=e.get(D);rt.shadowIntensity=tt.intensity,rt.shadowBias=tt.bias,rt.shadowNormalBias=tt.normalBias,rt.shadowRadius=tt.radius,rt.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),n.sunShadow[g]=rt,n.sunShadowMap[g]=at;let Lt=tt.getViewportCount();for(let $t=0;$t<Lt;$t++)n.sunShadowMatrix[v+$t]=tt.getMatrix($t),n.sunShadowCascade[v+$t]=tt._cascadeData[$t];v+=Lt,g++}n.sun[d]=K,d++}else if(D.isDirectionalLight){let K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let tt=D.shadow,rt=e.get(D);rt.shadowIntensity=tt.intensity,rt.shadowBias=tt.bias,rt.shadowNormalBias=tt.normalBias,rt.shadowRadius=tt.radius,rt.shadowMapSize=tt.mapSize,n.directionalShadow[p]=rt,n.directionalShadowMap[p]=at,n.directionalShadowMatrix[p]=D.shadow.matrix,A++}n.directional[p]=K,p++}else if(D.isSpotLight){let K=t.get(D);K.position.setFromMatrixPosition(D.matrixWorld),K.color.copy(q).multiplyScalar(J),K.distance=X,K.coneCos=Math.cos(D.angle),K.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),K.decay=D.decay,n.spot[y]=K;let tt=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,tt.updateMatrices(D),D.castShadow&&L++),n.spotLightMatrix[y]=tt.matrix,D.castShadow){let rt=e.get(D);rt.shadowIntensity=tt.intensity,rt.shadowBias=tt.bias,rt.shadowNormalBias=tt.normalBias,rt.shadowRadius=tt.radius,rt.shadowMapSize=tt.mapSize,n.spotShadow[y]=rt,n.spotShadowMap[y]=at,x++}y++}else if(D.isRectAreaLight){let K=t.get(D);K.color.copy(q).multiplyScalar(J),K.halfWidth.set(D.width*.5,0,0),K.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=K,S++}else if(D.isPointLight){let K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),K.distance=D.distance,K.decay=D.decay,D.castShadow){let tt=D.shadow,rt=e.get(D);rt.shadowIntensity=tt.intensity,rt.shadowBias=tt.bias,rt.shadowNormalBias=tt.normalBias,rt.shadowRadius=tt.radius,rt.shadowMapSize=tt.mapSize,rt.shadowCameraNear=tt.camera.near,rt.shadowCameraFar=tt.camera.far,n.pointShadow[m]=rt,n.pointShadowMap[m]=at,n.pointShadowMatrix[m]=D.shadow.matrix,w++}n.point[m]=K,m++}else if(D.isHemisphereLight){let K=t.get(D);K.skyColor.copy(D.color).multiplyScalar(J),K.groundColor.copy(D.groundColor).multiplyScalar(J),n.hemi[_]=K,_++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.sunLength!==d||P.directionalLength!==p||P.pointLength!==m||P.spotLength!==y||P.rectAreaLength!==S||P.hemiLength!==_||P.numSunShadows!==g||P.numDirectionalShadows!==A||P.numPointShadows!==w||P.numSpotShadows!==x||P.numSpotMaps!==M||P.numLightProbes!==I)&&(n.sun.length=d,n.directional.length=p,n.spot.length=y,n.rectArea.length=S,n.point.length=m,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-L,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=I,P.sunLength=d,P.directionalLength=p,P.pointLength=m,P.spotLength=y,P.rectAreaLength=S,P.hemiLength=_,P.numSunShadows=g,P.numDirectionalShadows=A,P.numPointShadows=w,P.numSpotShadows=x,P.numSpotMaps=M,P.numLightProbes=I,n.version=my++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0,p=0,m=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let _=c[y];if(_.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(m),u++}else if(_.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),f++}else if(_.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(_.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(_.width*.5,0,0),A.halfHeight.set(0,_.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function kd(i){let t=new xy(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function vy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new kd(i),t.set(s,[o])):r>=a.length?(o=new kd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var yy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_y=`uniform sampler2D shadow_pass;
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
}`,My=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Sy=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Ud=new de,Ka=new F,Wh=new F;function by(i,t,e){let n=new us,s=new zt,r=new zt,a=new Ne,o=new fl,l=new dl,c={},h=e.maxTextureSize,u={[xs]:pi,[pi]:xs,[Ze]:Ze},f=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:yy,fragmentShader:_y}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new li;g.setAttribute("position",new oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Me(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Da;let m=this.type;this.render=function(w,x,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Df&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Da);let L=i.getRenderTarget(),I=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Zn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let H=m!==this.type;H&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(q=>q.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,q=w.length;D<q;D++){let J=w[D],X=J.shadow;if(X===void 0){Zt("WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let at=X.getFrameExtents();s.multiply(at),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,X.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=K,X.map===null||H===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Nr){if(J.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Ve(s.x,s.y,{format:vs,type:Je,minFilter:Ii,magFilter:Ii,generateMipmaps:!1}),X.map.texture.name=J.name+".shadowMap",X.map.depthTexture=new gn(s.x,s.y,ji),X.map.depthTexture.name=J.name+".shadowMapDepth",X.map.depthTexture.format=Wn,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ee,X.map.depthTexture.magFilter=Ee}else J.isPointLight?(X.map=new Za(s.x),X.map.depthTexture=new Ta(s.x,Wi)):(X.map=new Ve(s.x,s.y),X.map.depthTexture=new gn(s.x,s.y,Wi)),X.map.depthTexture.name=J.name+".shadowMap",X.map.depthTexture.format=Wn,this.type===Da?(X.map.depthTexture.compareFunction=K?Lh:Ih,X.map.depthTexture.minFilter=Ii,X.map.depthTexture.magFilter=Ii):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ee,X.map.depthTexture.magFilter=Ee);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let tt=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();J.isPointLight!==!0&&X.updateMatrices(J,M);let rt=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:M.layers;for(let Lt=0;Lt<tt;Lt++){let $t=X.getCamera(Lt);if(J.isPointLight){let Q=X.camera,yt=X.matrix,Rt=J.distance||Q.far;Rt!==Q.far&&(Q.far=Rt,Q.updateProjectionMatrix()),Ka.setFromMatrixPosition(J.matrixWorld),Q.position.copy(Ka),Wh.copy(Q.position),Wh.add(My[Lt]),Q.up.copy(Sy[Lt]),Q.lookAt(Wh),Q.updateMatrixWorld(),yt.makeTranslation(-Ka.x,-Ka.y,-Ka.z),Ud.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Ud,Q.coordinateSystem,Q.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Lt),i.clear();else{Lt===0&&(i.setRenderTarget(X.map),i.clear());let Q=X.getViewport(Lt);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),O.viewport(a)}n=X.getFrustum(Lt),_(x,M,$t,J,rt,this.type)}X.isPointLightShadow!==!0&&this.type===Nr&&y(X,M),X.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(L,I,P)};function y(w,x){let M=t.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ve(s.x,s.y,{format:vs,type:Je}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,M,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,M,d,v,null)}function S(w,x,M,L){let I=null,P=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)I=P;else if(I=M.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=I.uuid,H=x.uuid,D=c[O];D===void 0&&(D={},c[O]=D);let q=D[H];q===void 0&&(q=I.clone(),D[H]=q,x.addEventListener("dispose",A)),I=q}if(I.visible=x.visible,I.wireframe=x.wireframe,L===Nr?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:u[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,M.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let O=i.properties.get(I);O.light=M}return I}function _(w,x,M,L,I,P){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===Nr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let D=t.update(w),q=w.material;if(Array.isArray(q)){let J=D.groups;for(let X=0,at=J.length;X<at;X++){let K=J[X],tt=q[K.materialIndex];if(tt&&tt.visible){let rt=S(w,tt,L,P);w.onBeforeShadow(i,w,x,M,D,rt,K),i.renderBufferDirect(M,null,D,rt,w,K),w.onAfterShadow(i,w,x,M,D,rt,K)}}}else if(q.visible){let J=S(w,q,L,P);w.onBeforeShadow(i,w,x,M,D,J,null),i.renderBufferDirect(M,null,D,J,w,null),w.onAfterShadow(i,w,x,M,D,J,null)}}let H=w.children;for(let D=0,q=H.length;D<q;D++)_(H[D],x,M,L,I,P)}function A(w){w.target.removeEventListener("dispose",A);for(let M in c){let L=c[M],I=w.target.uuid;I in L&&(L[I].dispose(),delete L[I])}}}function wy(i,t){function e(){let N=!1,nt=new Ne,$=null,vt=new Ne(0,0,0,0);return{setMask:function(dt){$!==dt&&!N&&(i.colorMask(dt,dt,dt,dt),$=dt)},setLocked:function(dt){N=dt},setClear:function(dt,gt,Vt,re,ut){ut===!0&&(dt*=re,gt*=re,Vt*=re),nt.set(dt,gt,Vt,re),vt.equals(nt)===!1&&(i.clearColor(dt,gt,Vt,re),vt.copy(nt))},reset:function(){N=!1,$=null,vt.set(-1,0,0,0)}}}function n(){let N=!1,nt=!1,$=null,vt=null,dt=null;return{setReversed:function(gt){if(nt!==gt){let Vt=t.get("EXT_clip_control");gt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),nt=gt;let re=dt;dt=null,this.setClear(re)}},getReversed:function(){return nt},setTest:function(gt){gt?wt(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(gt){$!==gt&&!N&&(i.depthMask(gt),$=gt)},setFunc:function(gt){if(nt&&(gt=ud[gt]),vt!==gt){switch(gt){case Yo:i.depthFunc(i.NEVER);break;case Zo:i.depthFunc(i.ALWAYS);break;case Jo:i.depthFunc(i.LESS);break;case wr:i.depthFunc(i.LEQUAL);break;case $o:i.depthFunc(i.EQUAL);break;case Qo:i.depthFunc(i.GEQUAL);break;case jo:i.depthFunc(i.GREATER);break;case tl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=gt}},setLocked:function(gt){N=gt},setClear:function(gt){dt!==gt&&(dt=gt,nt&&(gt=1-gt),i.clearDepth(gt))},reset:function(){N=!1,$=null,vt=null,dt=null,nt=!1}}}function s(){let N=!1,nt=null,$=null,vt=null,dt=null,gt=null,Vt=null,re=null,ut=null;return{setTest:function(Xt){N||(Xt?wt(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(Xt){nt!==Xt&&!N&&(i.stencilMask(Xt),nt=Xt)},setFunc:function(Xt,se,Tt){($!==Xt||vt!==se||dt!==Tt)&&(i.stencilFunc(Xt,se,Tt),$=Xt,vt=se,dt=Tt)},setOp:function(Xt,se,Tt){(gt!==Xt||Vt!==se||re!==Tt)&&(i.stencilOp(Xt,se,Tt),gt=Xt,Vt=se,re=Tt)},setLocked:function(Xt){N=Xt},setClear:function(Xt){ut!==Xt&&(i.clearStencil(Xt),ut=Xt)},reset:function(){N=!1,nt=null,$=null,vt=null,dt=null,gt=null,Vt=null,re=null,ut=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],v=null,p=!1,m=null,y=null,S=null,_=null,A=null,w=null,x=null,M=new Ct(0,0,0),L=0,I=!1,P=null,O=null,H=null,D=null,q=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,at=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(K)[1]),X=at>=1):K.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),X=at>=2);let tt=null,rt={},Lt=i.getParameter(i.SCISSOR_BOX),$t=i.getParameter(i.VIEWPORT),Q=new Ne().fromArray(Lt),yt=new Ne().fromArray($t);function Rt(N,nt,$,vt){let dt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(N,gt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<$;Vt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(nt+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return gt}let Ot={};Ot[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ot[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ot[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),wt(i.DEPTH_TEST),a.setFunc(wr),ni(!1),Se(vh),wt(i.CULL_FACE),Xe(Zn);function wt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Bt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function ke(N,nt){return f[N]!==nt?(i.bindFramebuffer(N,nt),f[N]=nt,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=nt),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function Yt(N,nt){let $=g,vt=!1;if(N){$=d.get(nt),$===void 0&&($=[],d.set(nt,$));let dt=N.textures;if($.length!==dt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Vt=dt.length;gt<Vt;gt++)$[gt]=i.COLOR_ATTACHMENT0+gt;$.length=dt.length,vt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,vt=!0);vt&&i.drawBuffers($)}function pe(N){return v!==N?(i.useProgram(N),v=N,!0):!1}let ge={[Os]:i.FUNC_ADD,[Pf]:i.FUNC_SUBTRACT,[kf]:i.FUNC_REVERSE_SUBTRACT};ge[Uf]=i.MIN,ge[Ff]=i.MAX;let ne={[Of]:i.ZERO,[Bf]:i.ONE,[zf]:i.SRC_COLOR,[Mh]:i.SRC_ALPHA,[qf]:i.SRC_ALPHA_SATURATE,[Wf]:i.DST_COLOR,[Vf]:i.DST_ALPHA,[Hf]:i.ONE_MINUS_SRC_COLOR,[Sh]:i.ONE_MINUS_SRC_ALPHA,[Xf]:i.ONE_MINUS_DST_COLOR,[Gf]:i.ONE_MINUS_DST_ALPHA,[Kf]:i.CONSTANT_COLOR,[Yf]:i.ONE_MINUS_CONSTANT_COLOR,[Zf]:i.CONSTANT_ALPHA,[Jf]:i.ONE_MINUS_CONSTANT_ALPHA};function Xe(N,nt,$,vt,dt,gt,Vt,re,ut,Xt){if(N===Zn){p===!0&&(Bt(i.BLEND),p=!1);return}if(p===!1&&(wt(i.BLEND),p=!0),N!==Nf){if(N!==m||Xt!==I){if((y!==Os||A!==Os)&&(i.blendEquation(i.FUNC_ADD),y=Os,A=Os),Xt)switch(N){case Pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Na:i.blendFunc(i.ONE,i.ONE);break;case yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _h:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:jt("WebGLState: Invalid blending: ",N);break}else switch(N){case Pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Na:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yh:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _h:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",N);break}S=null,_=null,w=null,x=null,M.set(0,0,0),L=0,m=N,I=Xt}return}dt=dt||nt,gt=gt||$,Vt=Vt||vt,(nt!==y||dt!==A)&&(i.blendEquationSeparate(ge[nt],ge[dt]),y=nt,A=dt),($!==S||vt!==_||gt!==w||Vt!==x)&&(i.blendFuncSeparate(ne[$],ne[vt],ne[gt],ne[Vt]),S=$,_=vt,w=gt,x=Vt),(re.equals(M)===!1||ut!==L)&&(i.blendColor(re.r,re.g,re.b,ut),M.copy(re),L=ut),m=N,I=!1}function Be(N,nt){N.side===Ze?Bt(i.CULL_FACE):wt(i.CULL_FACE);let $=N.side===pi;nt&&($=!$),ni($),N.blending===Pr&&N.transparent===!1?Xe(Zn):Xe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let vt=N.stencilWrite;o.setTest(vt),vt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ze(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?wt(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ni(N){P!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),P=N)}function Se(N){N!==If?(wt(i.CULL_FACE),N!==O&&(N===vh?i.cullFace(i.BACK):N===Lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),O=N}function fi(N){N!==H&&(X&&i.lineWidth(N),H=N)}function ze(N,nt,$){N?(wt(i.POLYGON_OFFSET_FILL),(D!==nt||q!==$)&&(D=nt,q=$,a.getReversed()&&(nt=-nt,$=-$),i.polygonOffset(nt,$))):Bt(i.POLYGON_OFFSET_FILL)}function gi(N){N?wt(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function xi(N){N===void 0&&(N=i.TEXTURE0+J-1),tt!==N&&(i.activeTexture(N),tt=N)}function Ti(N,nt,$){$===void 0&&(tt===null?$=i.TEXTURE0+J-1:$=tt);let vt=rt[$];vt===void 0&&(vt={type:void 0,texture:void 0},rt[$]=vt),(vt.type!==N||vt.texture!==nt)&&(tt!==$&&(i.activeTexture($),tt=$),i.bindTexture(N,nt||Ot[N]),vt.type=N,vt.texture=nt)}function U(){let N=rt[tt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ei(){try{i.compressedTexImage2D(...arguments)}catch(N){jt("WebGLState:",N)}}function be(){try{i.compressedTexImage3D(...arguments)}catch(N){jt("WebGLState:",N)}}function we(){try{i.texSubImage2D(...arguments)}catch(N){jt("WebGLState:",N)}}function Mt(){try{i.texSubImage3D(...arguments)}catch(N){jt("WebGLState:",N)}}function Le(){try{i.compressedTexSubImage2D(...arguments)}catch(N){jt("WebGLState:",N)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){jt("WebGLState:",N)}}function Qt(){try{i.texStorage2D(...arguments)}catch(N){jt("WebGLState:",N)}}function C(){try{i.texStorage3D(...arguments)}catch(N){jt("WebGLState:",N)}}function b(){try{i.texImage2D(...arguments)}catch(N){jt("WebGLState:",N)}}function B(){try{i.texImage3D(...arguments)}catch(N){jt("WebGLState:",N)}}function ot(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function st(N,nt){u[N]!==nt&&(i.pixelStorei(N,nt),u[N]=nt)}function ht(N){Q.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Q.copy(N))}function St(N){yt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),yt.copy(N))}function j(N,nt){let $=c.get(nt);$===void 0&&($=new WeakMap,c.set(nt,$));let vt=$.get(N);vt===void 0&&(vt=i.getUniformBlockIndex(nt,N.name),i.uniformBlockBinding(nt,vt,vt),$.set(N,vt))}function et(N,nt,$){let dt=c.get(nt).get(N);l[dt]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,$),l[dt]=$)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,rt={},f={},l={},d=new WeakMap,g=[],v=null,p=!1,m=null,y=null,S=null,_=null,A=null,w=null,x=null,M=new Ct(0,0,0),L=0,I=!1,P=null,O=null,H=null,D=null,q=null,Q.set(0,0,i.canvas.width,i.canvas.height),yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:wt,disable:Bt,bindFramebuffer:ke,drawBuffers:Yt,useProgram:pe,setBlending:Xe,setMaterial:Be,setFlipSided:ni,setCullFace:Se,setLineWidth:fi,setPolygonOffset:ze,setScissorTest:gi,activeTexture:xi,bindTexture:Ti,unbindTexture:U,compressedTexImage2D:Ei,compressedTexImage3D:be,texImage2D:b,texImage3D:B,pixelStorei:st,getParameter:ot,updateUBOMapping:j,uniformBlockBinding:et,texStorage2D:Qt,texStorage3D:C,texSubImage2D:we,texSubImage3D:Mt,compressedTexSubImage2D:Le,compressedTexSubImage3D:Gt,scissor:ht,viewport:St,reset:xt}}function Ty(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,v=new FinalizationRegistry(C=>g.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return p?new OffscreenCanvas(C,b):da("canvas")}function y(C,b,B){let ot=1,st=Qt(C);if((st.width>B||st.height>B)&&(ot=B/Math.max(st.width,st.height)),ot<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ht=Math.floor(ot*st.width),St=Math.floor(ot*st.height);f===void 0&&(f=m(ht,St));let j=b?m(ht,St):f;return j.width=ht,j.height=St,j.getContext("2d").drawImage(C,0,0,ht,St),Zt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+ht+"x"+St+")."),j}else return"data"in C&&Zt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),C;return C}function S(C){return C.generateMipmaps}function _(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,b,B,ot,st,ht=!1){if(C!==null){if(i[C]!==void 0)return i[C];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let St;ot&&(St=t.get("EXT_texture_norm16"),St||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=b;if(b===i.RED&&(B===i.FLOAT&&(j=i.R32F),B===i.HALF_FLOAT&&(j=i.R16F),B===i.UNSIGNED_BYTE&&(j=i.R8),B===i.UNSIGNED_SHORT&&St&&(j=St.R16_EXT),B===i.SHORT&&St&&(j=St.R16_SNORM_EXT)),b===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.R8UI),B===i.UNSIGNED_SHORT&&(j=i.R16UI),B===i.UNSIGNED_INT&&(j=i.R32UI),B===i.BYTE&&(j=i.R8I),B===i.SHORT&&(j=i.R16I),B===i.INT&&(j=i.R32I)),b===i.RG&&(B===i.FLOAT&&(j=i.RG32F),B===i.HALF_FLOAT&&(j=i.RG16F),B===i.UNSIGNED_BYTE&&(j=i.RG8),B===i.UNSIGNED_SHORT&&St&&(j=St.RG16_EXT),B===i.SHORT&&St&&(j=St.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.RG8UI),B===i.UNSIGNED_SHORT&&(j=i.RG16UI),B===i.UNSIGNED_INT&&(j=i.RG32UI),B===i.BYTE&&(j=i.RG8I),B===i.SHORT&&(j=i.RG16I),B===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.RGB8UI),B===i.UNSIGNED_SHORT&&(j=i.RGB16UI),B===i.UNSIGNED_INT&&(j=i.RGB32UI),B===i.BYTE&&(j=i.RGB8I),B===i.SHORT&&(j=i.RGB16I),B===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),B===i.UNSIGNED_INT&&(j=i.RGBA32UI),B===i.BYTE&&(j=i.RGBA8I),B===i.SHORT&&(j=i.RGBA16I),B===i.INT&&(j=i.RGBA32I)),b===i.RGB&&(B===i.UNSIGNED_SHORT&&St&&(j=St.RGB16_EXT),B===i.SHORT&&St&&(j=St.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),b===i.RGBA){let et=ht?fa:le.getTransfer(st);B===i.FLOAT&&(j=i.RGBA32F),B===i.HALF_FLOAT&&(j=i.RGBA16F),B===i.UNSIGNED_BYTE&&(j=et===xe?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&St&&(j=St.RGBA16_EXT),B===i.SHORT&&St&&(j=St.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(C,b){let B;return C?b===null||b===Wi||b===Vs?B=i.DEPTH24_STENCIL8:b===ji?B=i.DEPTH32F_STENCIL8:b===Ur&&(B=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Wi||b===Vs?B=i.DEPTH_COMPONENT24:b===ji?B=i.DEPTH_COMPONENT32F:b===Ur&&(B=i.DEPTH_COMPONENT16),B}function M(C,b){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ee&&C.minFilter!==Ii?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function L(C){let b=new WeakRef(C);n.get(C).__ref=b,g.add(b),v.register(C,b,b)}function I(C){let b=n.get(C).__ref;b!==void 0&&(g.delete(b),v.unregister(b))}function P(C){H(C.target)}function O(C){D(C.target)}function H(C){C.removeEventListener("dispose",P),I(C),J(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function D(C){C.removeEventListener("dispose",O),I(C),at(C)}function q(){for(let C of g){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?D(b):H(b))}g.clear(),u.clear()}function J(C){let b=n.get(C);if(b.__webglInit===void 0)return;let B=C.source,ot=d.get(B);if(ot){let st=ot[b.__cacheKey];st.usedTimes--,st.usedTimes===0&&X(C),Object.keys(ot).length===0&&d.delete(B)}n.remove(C)}function X(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let B=C.source,ot=d.get(B);delete ot[b.__cacheKey],a.memory.textures--}function at(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let B=C.depthTexture;if(B&&B.renderTarget===C&&H(B),C.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(b.__webglFramebuffer[st]))for(let ht=0;ht<b.__webglFramebuffer[st].length;ht++)i.deleteFramebuffer(b.__webglFramebuffer[st][ht]);else i.deleteFramebuffer(b.__webglFramebuffer[st]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[st])}else{if(Array.isArray(b.__webglFramebuffer))for(let st=0;st<b.__webglFramebuffer.length;st++)i.deleteFramebuffer(b.__webglFramebuffer[st]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let st=0;st<b.__webglColorRenderbuffer.length;st++)b.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[st]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ot=C.textures;for(let st=0,ht=ot.length;st<ht;st++){let St=n.get(ot[st]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),a.memory.textures--),n.remove(ot[st])}n.remove(C)}let K=0;function tt(){K=0}function rt(){return K}function Lt(C){K=C}function $t(){let C=K;return C>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,C}function Q(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function yt(C,b){let B=n.get(C);if(C.isVideoTexture&&Le(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){let ot=C.image;if(ot===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Be(B,C,b);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+b)}function Rt(C,b){let B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){Be(B,C,b);return}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+b)}function Ot(C,b){let B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){Be(B,C,b);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+b)}function wt(C,b){let B=n.get(C);if(C.version>0&&B.__version!==C.version){ni(B,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+b)}let Bt={[el]:i.REPEAT,[bn]:i.CLAMP_TO_EDGE,[il]:i.MIRRORED_REPEAT},ke={[Ee]:i.NEAREST,[jf]:i.NEAREST_MIPMAP_NEAREST,[Hs]:i.NEAREST_MIPMAP_LINEAR,[Ii]:i.LINEAR,[Cl]:i.LINEAR_MIPMAP_NEAREST,[Jn]:i.LINEAR_MIPMAP_LINEAR},Yt={[nd]:i.NEVER,[Dh]:i.ALWAYS,[sd]:i.LESS,[Ih]:i.LEQUAL,[rd]:i.EQUAL,[Lh]:i.GEQUAL,[ad]:i.GREATER,[od]:i.NOTEQUAL};function pe(C,b){if(b.type===ji&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ii||b.magFilter===Cl||b.magFilter===Hs||b.magFilter===Jn||b.minFilter===Ii||b.minFilter===Cl||b.minFilter===Hs||b.minFilter===Jn)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Bt[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Bt[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Bt[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ke[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ke[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Yt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ee||b.minFilter!==Hs&&b.minFilter!==Jn||b.type===ji&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ge(C,b){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",P),L(b));let ot=b.source,st=d.get(ot);st===void 0&&(st={},d.set(ot,st));let ht=Q(b);if(ht!==C.__cacheKey){st[ht]===void 0&&(st[ht]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),st[ht].usedTimes++;let St=st[C.__cacheKey];St!==void 0&&(st[C.__cacheKey].usedTimes--,St.usedTimes===0&&X(b)),C.__cacheKey=ht,C.__webglTexture=st[ht].texture}return B}function ne(C,b,B){return Math.floor(Math.floor(C/B)/b)}function Xe(C,b,B,ot){let ht=C.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,B,ot,b.data);else{ht.sort((N,nt)=>N.start-nt.start);let St=0;for(let N=1;N<ht.length;N++){let nt=ht[St],$=ht[N],vt=nt.start+nt.count,dt=ne($.start,b.width,4),gt=ne(nt.start,b.width,4);$.start<=vt+1&&dt===gt&&ne($.start+$.count-1,b.width,4)===dt?nt.count=Math.max(nt.count,$.start+$.count-nt.start):(++St,ht[St]=$)}ht.length=St+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let N=0,nt=ht.length;N<nt;N++){let $=ht[N],vt=Math.floor($.start/4),dt=Math.ceil($.count/4),gt=vt%b.width,Vt=Math.floor(vt/b.width),re=dt,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Vt),e.texSubImage2D(i.TEXTURE_2D,0,gt,Vt,re,ut,B,ot,b.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function Be(C,b,B){let ot=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ot=i.TEXTURE_3D);let st=ge(C,b),ht=b.source;e.bindTexture(ot,C.__webglTexture,i.TEXTURE0+B);let St=n.get(ht);if(ht.version!==St.__version||st===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ut=le.getPrimaries(le.workingColorSpace),Xt=b.colorSpace===Qn?null:le.getPrimaries(b.colorSpace),se=b.colorSpace===Qn||ut===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let et=y(b.image,!1,s.maxTextureSize);et=Gt(b,et);let xt=r.convert(b.format,b.colorSpace),N=r.convert(b.type),nt=w(b.internalFormat,xt,N,b.normalized,b.colorSpace,b.isVideoTexture);pe(ot,b);let $,vt=b.mipmaps,dt=b.isVideoTexture!==!0,gt=St.__version===void 0||st===!0,Vt=ht.dataReady,re=M(b,et);if(b.isDepthTexture)nt=x(b.format===$n,b.type),gt&&(dt?e.texStorage2D(i.TEXTURE_2D,1,nt,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,nt,et.width,et.height,0,xt,N,null));else if(b.isDataTexture)if(vt.length>0){dt&&gt&&e.texStorage2D(i.TEXTURE_2D,re,nt,vt[0].width,vt[0].height);for(let ut=0,Xt=vt.length;ut<Xt;ut++)$=vt[ut],dt?Vt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,$.width,$.height,xt,N,$.data):e.texImage2D(i.TEXTURE_2D,ut,nt,$.width,$.height,0,xt,N,$.data);b.generateMipmaps=!1}else dt?(gt&&e.texStorage2D(i.TEXTURE_2D,re,nt,et.width,et.height),Vt&&Xe(b,et,xt,N)):e.texImage2D(i.TEXTURE_2D,0,nt,et.width,et.height,0,xt,N,et.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){dt&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,nt,vt[0].width,vt[0].height,et.depth);for(let ut=0,Xt=vt.length;ut<Xt;ut++)if($=vt[ut],b.format!==Xi)if(xt!==null)if(dt){if(Vt)if(b.layerUpdates.size>0){let se=Vh($.width,$.height,b.format,b.type);for(let Tt of b.layerUpdates){let _e=$.data.subarray(Tt*se/$.data.BYTES_PER_ELEMENT,(Tt+1)*se/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Tt,$.width,$.height,1,xt,_e)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,$.width,$.height,et.depth,xt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,nt,$.width,$.height,et.depth,0,$.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,$.width,$.height,et.depth,xt,N,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,nt,$.width,$.height,et.depth,0,xt,N,$.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{dt&&gt&&e.texStorage2D(i.TEXTURE_2D,re,nt,vt[0].width,vt[0].height);for(let ut=0,Xt=vt.length;ut<Xt;ut++)$=vt[ut],b.format!==Xi?xt!==null?dt?Vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,$.width,$.height,xt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,nt,$.width,$.height,0,$.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Vt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,$.width,$.height,xt,N,$.data):e.texImage2D(i.TEXTURE_2D,ut,nt,$.width,$.height,0,xt,N,$.data)}else if(b.isDataArrayTexture)if(dt){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,nt,et.width,et.height,et.depth),Vt)if(b.layerUpdates.size>0){let ut=Vh(et.width,et.height,b.format,b.type);for(let Xt of b.layerUpdates){let se=et.data.subarray(Xt*ut/et.data.BYTES_PER_ELEMENT,(Xt+1)*ut/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,et.width,et.height,1,xt,N,se)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,xt,N,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,et.width,et.height,et.depth,0,xt,N,et.data);else if(b.isData3DTexture)dt?(gt&&e.texStorage3D(i.TEXTURE_3D,re,nt,et.width,et.height,et.depth),Vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,xt,N,et.data)):e.texImage3D(i.TEXTURE_3D,0,nt,et.width,et.height,et.depth,0,xt,N,et.data);else if(b.isFramebufferTexture){if(gt)if(dt)e.texStorage2D(i.TEXTURE_2D,re,nt,et.width,et.height);else{let ut=et.width,Xt=et.height;for(let se=0;se<re;se++)e.texImage2D(i.TEXTURE_2D,se,nt,ut,Xt,0,xt,N,null),ut>>=1,Xt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let ut=i.canvas;if(ut.hasAttribute("layoutsubtree")||ut.setAttribute("layoutsubtree","true"),et.parentNode!==ut){ut.appendChild(et),u.add(b),ut.onpaint=Xt=>{let se=Xt.changedElements;for(let Tt of u)se.includes(Tt.image)&&(Tt.needsUpdate=!0)},ut.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,et);else{let se=i.RGBA,Tt=i.RGBA,_e=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,se,Tt,_e,et)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(dt&&gt){let ut=Qt(vt[0]);e.texStorage2D(i.TEXTURE_2D,re,nt,ut.width,ut.height)}for(let ut=0,Xt=vt.length;ut<Xt;ut++)$=vt[ut],dt?Vt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,xt,N,$):e.texImage2D(i.TEXTURE_2D,ut,nt,xt,N,$);b.generateMipmaps=!1}else if(dt){if(gt){let ut=Qt(et);e.texStorage2D(i.TEXTURE_2D,re,nt,ut.width,ut.height)}Vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,N,et)}else e.texImage2D(i.TEXTURE_2D,0,nt,xt,N,et);S(b)&&b.mipmapsAutoUpdate===!0&&_(ot),St.__version=ht.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ni(C,b,B){if(b.image.length!==6)return;let ot=ge(C,b),st=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+B);let ht=n.get(st);if(st.version!==ht.__version||ot===!0){e.activeTexture(i.TEXTURE0+B);let St=le.getPrimaries(le.workingColorSpace),j=b.colorSpace===Qn?null:le.getPrimaries(b.colorSpace),et=b.colorSpace===Qn||St===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let xt=b.isCompressedTexture||b.image[0].isCompressedTexture,N=b.image[0]&&b.image[0].isDataTexture,nt=[];for(let Tt=0;Tt<6;Tt++)!xt&&!N?nt[Tt]=y(b.image[Tt],!0,s.maxCubemapSize):nt[Tt]=N?b.image[Tt].image:b.image[Tt],nt[Tt]=Gt(b,nt[Tt]);let $=nt[0],vt=r.convert(b.format,b.colorSpace),dt=r.convert(b.type),gt=w(b.internalFormat,vt,dt,b.normalized,b.colorSpace),Vt=b.isVideoTexture!==!0,re=ht.__version===void 0||ot===!0,ut=st.dataReady,Xt=M(b,$);pe(i.TEXTURE_CUBE_MAP,b);let se;if(b.isDepthTexture){if(gt=x(b.format===$n,b.type),re)if(Vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,$.width,$.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,gt,$.width,$.height,0,vt,dt,null)}else if(xt){Vt&&re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,gt,$.width,$.height);for(let Tt=0;Tt<6;Tt++){se=nt[Tt].mipmaps;for(let _e=0;_e<se.length;_e++){let si=se[_e];b.format!==Xi?vt!==null?Vt?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,_e,0,0,si.width,si.height,vt,si.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,_e,gt,si.width,si.height,0,si.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,_e,0,0,si.width,si.height,vt,dt,si.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,_e,gt,si.width,si.height,0,vt,dt,si.data)}}}else{if(se=b.mipmaps,Vt&&re){se.length>0&&Xt++;let Tt=Qt(nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,gt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(N){Vt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,nt[Tt].width,nt[Tt].height,vt,dt,nt[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,gt,nt[Tt].width,nt[Tt].height,0,vt,dt,nt[Tt].data);for(let _e=0;_e<se.length;_e++){let ss=se[_e].image[Tt].image;Vt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,_e+1,0,0,ss.width,ss.height,vt,dt,ss.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,_e+1,gt,ss.width,ss.height,0,vt,dt,ss.data)}}else{Vt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,vt,dt,nt[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,gt,vt,dt,nt[Tt]);for(let _e=0;_e<se.length;_e++){let si=se[_e];Vt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,_e+1,0,0,vt,dt,si.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,_e+1,gt,vt,dt,si.image[Tt])}}}S(b)&&b.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ht.__version=st.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Se(C,b,B,ot,st,ht){let St=r.convert(B.format,B.colorSpace),j=r.convert(B.type),et=w(B.internalFormat,St,j,B.normalized,B.colorSpace),xt=n.get(b),N=n.get(B);if(N.__renderTarget=b,!xt.__hasExternalTextures){let nt=Math.max(1,b.width>>ht),$=Math.max(1,b.height>>ht);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,ht,et,nt,$,b.depth,0,St,j,null):e.texImage2D(st,ht,et,nt,$,0,St,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Mt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,st,N.__webglTexture,0,we(b)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,st,N.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function fi(C,b,B){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let ot=b.depthTexture,st=ot&&ot.isDepthTexture?ot.type:null,ht=x(b.stencilBuffer,st),St=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Mt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(b),ht,b.width,b.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(b),ht,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ht,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,C)}else{let ot=b.textures;for(let st=0;st<ot.length;st++){let ht=ot[st],St=r.convert(ht.format,ht.colorSpace),j=r.convert(ht.type),et=w(ht.internalFormat,St,j,ht.normalized,ht.colorSpace);Mt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(b),et,b.width,b.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(b),et,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,et,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(C,b,B){let ot=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(b.depthTexture);st.__renderTarget=b;let ht=ot?b.depthTexture.image[0]:b.depthTexture.image;(!st.__webglTexture||ht.width!==b.width||ht.height!==b.height)&&(ht.width=b.width,ht.height=b.height,b.depthTexture.needsUpdate=!0),ot?wt(b.depthTexture,0):yt(b.depthTexture,0);let St=st.__webglTexture,j=we(b),et=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,xt=b.depthTexture.format===$n?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Wn)Mt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,et,St,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,xt,et,St,0);else if(b.depthTexture.format===$n)Mt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,et,St,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,xt,et,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gi(C){let b=n.get(C),B=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let ot=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ot){let st=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ot.removeEventListener("dispose",st)};ot.addEventListener("dispose",st),b.__depthDisposeCallback=st}b.__boundDepthTexture=ot}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(B)for(let ot=0;ot<6;ot++)ze(b.__webglFramebuffer[ot],C,ot);else C.texture.mipmaps.length>0?ze(b.__webglFramebuffer[0],C,0):ze(b.__webglFramebuffer,C,0);else if(B){b.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ot]),b.__webglDepthbuffer[ot]===void 0)b.__webglDepthbuffer[ot]=i.createRenderbuffer(),fi(b.__webglDepthbuffer[ot],C,!1);else{let st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=b.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,ht)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),fi(b.__webglDepthbuffer,C,!1);else{let st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function xi(C,b,B){let ot=n.get(C);b!==void 0&&Se(ot.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&gi(C)}function Ti(C){let b=C.texture,B=n.get(C),ot=n.get(b);C.addEventListener("dispose",O),L(C);let st=C.textures,ht=C.isWebGLCubeRenderTarget===!0,St=st.length>1;if(St||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=b.version,a.memory.textures++),ht){B.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps.length>0){B.__webglFramebuffer[j]=[];for(let et=0;et<b.mipmaps.length;et++)B.__webglFramebuffer[j][et]=i.createFramebuffer()}else B.__webglFramebuffer[j]=i.createFramebuffer()}else{if(b.mipmaps.length>0){B.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)B.__webglFramebuffer[j]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(St)for(let j=0,et=st.length;j<et;j++){let xt=n.get(st[j]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Mt(C)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let j=0;j<st.length;j++){let et=st[j];B.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[j]);let xt=r.convert(et.format,et.colorSpace),N=r.convert(et.type),nt=w(et.internalFormat,xt,N,et.normalized,et.colorSpace,C.isXRRenderTarget===!0),$=we(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,nt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,B.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),fi(B.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),pe(i.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps.length>0)for(let et=0;et<b.mipmaps.length;et++)Se(B.__webglFramebuffer[j][et],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,et);else Se(B.__webglFramebuffer[j],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);S(b)?_(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(St){for(let j=0,et=st.length;j<et;j++){let xt=st[j],N=n.get(xt),nt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(nt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,N.__webglTexture),pe(nt,xt),Se(B.__webglFramebuffer,C,xt,i.COLOR_ATTACHMENT0+j,nt,0),S(xt)&&_(nt)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,ot.__webglTexture),pe(j,b),b.mipmaps.length>0)for(let et=0;et<b.mipmaps.length;et++)Se(B.__webglFramebuffer[et],C,b,i.COLOR_ATTACHMENT0,j,et);else Se(B.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,j,0);S(b)?_(j):b.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&gi(C)}function U(C){let b=C.textures;for(let B=0,ot=b.length;B<ot;B++){let st=b[B];if(S(st)&&st.mipmapsAutoUpdate===!0){let ht=A(C),St=n.get(st).__webglTexture;e.bindTexture(ht,St),_(ht),e.unbindTexture()}}}let Ei=[];function be(C){if(C.samples>0){if(Mt(C)===!1){let b=C.textures,B=C.width,ot=C.height,st=i.COLOR_BUFFER_BIT,ht=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(C),j=b.length>1;if(j)for(let xt=0;xt<b.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let xt=0;xt<b.length;xt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[xt]);let N=n.get(b[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,B,ot,0,0,B,ot,st,i.NEAREST),l===!0&&(Ei.length=0,Ei.push(i.COLOR_ATTACHMENT0+xt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ei.push(ht),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ei))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let xt=0;xt<b.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,St.__webglColorRenderbuffer[xt]);let N=n.get(b[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,N,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function we(C){return Math.min(s.maxSamples,C.samples)}function Mt(C){let b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Le(C){let b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Gt(C,b){let B=C.colorSpace,ot=C.format,st=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==ua&&B!==Qn&&(le.getTransfer(B)===xe?(ot!==Xi||st!==Si)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",B)),b}function Qt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=$t,this.resetTextureUnits=tt,this.getTextureUnits=rt,this.setTextureUnits=Lt,this.setTexture2D=yt,this.setTexture2DArray=Rt,this.setTexture3D=Ot,this.setTextureCube=wt,this.rebindTextures=xi,this.setupRenderTarget=Ti,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=gi,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Mt,this.dispose=q}function Ey(i,t){function e(n,s=Qn){let r,a=le.getTransfer(s);if(n===Si)return i.UNSIGNED_BYTE;if(n===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wh)return i.BYTE;if(n===Th)return i.SHORT;if(n===Ur)return i.UNSIGNED_SHORT;if(n===Il)return i.INT;if(n===Wi)return i.UNSIGNED_INT;if(n===ji)return i.FLOAT;if(n===Je)return i.HALF_FLOAT;if(n===Rh)return i.ALPHA;if(n===Ch)return i.RGB;if(n===Xi)return i.RGBA;if(n===Wn)return i.DEPTH_COMPONENT;if(n===$n)return i.DEPTH_STENCIL;if(n===Nl)return i.RED;if(n===Pl)return i.RED_INTEGER;if(n===vs)return i.RG;if(n===kl)return i.RG_INTEGER;if(n===Ul)return i.RGBA_INTEGER;if(n===za||n===Ha||n===Va||n===Ga)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fl||n===Ol||n===Bl||n===zl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hl||n===Vl||n===Gl||n===Wl||n===Xl||n===Wa||n===ql)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Hl||n===Vl)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wl)return r.COMPRESSED_R11_EAC;if(n===Xl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Wa)return r.COMPRESSED_RG11_EAC;if(n===ql)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Kl||n===Yl||n===Zl||n===Jl||n===$l||n===Ql||n===jl||n===tc||n===ec||n===ic||n===nc||n===sc||n===rc||n===ac)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Kl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$l)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ql)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ec)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ic)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ac)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oc||n===lc||n===cc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===oc)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hc||n===uc||n===Xa||n===fc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===hc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ay=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ry=`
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

}`,$h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ea(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new We({vertexShader:Ay,fragmentShader:Ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new ds(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qh=class extends wn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,v=typeof XRWebGLBinding<"u",p=new $h,m={},y=e.getContextAttributes(),S=null,_=null,A=[],w=[],x=new zt,M=null,L=null,I=new Ci;I.viewport=new Ne;let P=new Ci;P.viewport=new Ne;let O=[I,P],H=new Tl,D=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let yt=A[Q];return yt===void 0&&(yt=new Cr,A[Q]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(Q){let yt=A[Q];return yt===void 0&&(yt=new Cr,A[Q]=yt),yt.getGripSpace()},this.getHand=function(Q){let yt=A[Q];return yt===void 0&&(yt=new Cr,A[Q]=yt),yt.getHandSpace()};function J(Q){let yt=w.indexOf(Q.inputSource);if(yt===-1)return;let Rt=A[yt];Rt!==void 0&&(Rt.update(Q.inputSource,Q.frame,c||a),Rt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function X(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",at);for(let Q=0;Q<A.length;Q++){let yt=w[Q];yt!==null&&(w[Q]=null,A[Q].disconnect(yt))}D=null,q=null,p.reset();for(let Q in m)delete m[Q];if(t.setRenderTarget(S),d=null,f=null,u=null,s=null,_=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),L!==null){let Q=L.camera;Q.fov=L.fov,Q.zoom=L.zoom,Q.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",X),s.addEventListener("inputsourceschange",at),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Ot=null,wt=null;y.depth&&(wt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=y.stencil?$n:Wn,Ot=y.stencil?Vs:Wi);let Bt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Ve(f.textureWidth,f.textureHeight,{format:Xi,type:Si,depthTexture:new gn(f.textureWidth,f.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Rt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Ve(d.framebufferWidth,d.framebufferHeight,{format:Xi,type:Si,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function at(Q){for(let yt=0;yt<Q.removed.length;yt++){let Rt=Q.removed[yt],Ot=w.indexOf(Rt);Ot>=0&&(w[Ot]=null,A[Ot].disconnect(Rt))}for(let yt=0;yt<Q.added.length;yt++){let Rt=Q.added[yt],Ot=w.indexOf(Rt);if(Ot===-1){for(let Bt=0;Bt<A.length;Bt++)if(Bt>=w.length){w.push(Rt),Ot=Bt;break}else if(w[Bt]===null){w[Bt]=Rt,Ot=Bt;break}if(Ot===-1)break}let wt=A[Ot];wt&&wt.connect(Rt)}}function K(Q,yt){yt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(yt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let yt=Q.near,Rt=Q.far;p.texture!==null&&(p.depthNear>0&&(yt=p.depthNear),p.depthFar>0&&(Rt=p.depthFar)),H.near=P.near=I.near=yt,H.far=P.far=I.far=Rt,(D!==H.near||q!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),D=H.near,q=H.far),H.layers.mask=Q.layers.mask|6,I.layers.mask=H.layers.mask&-5,P.layers.mask=H.layers.mask&-3;let Ot=Q.parent,wt=H.cameras;K(H,Ot);for(let Bt=0;Bt<wt.length;Bt++)K(wt[Bt],Ot);H.projectionMatrix.copy(I.projectionMatrix),H.projectionMatrixInverse.copy(I.projectionMatrixInverse),L===null&&Q.isPerspectiveCamera&&(L={camera:Q,fov:Q.fov,zoom:Q.zoom}),tt(Q,H,Ot)};function tt(Q,yt,Rt){Rt===null?Q.matrix.copy(yt.matrixWorld):(Q.matrix.copy(Rt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(yt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(yt.projectionMatrix),Q.projectionMatrixInverse.copy(yt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Ar*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(H)},this.getCameraTexture=function(Q){return m[Q]};let rt=null;function Lt(Q,yt){if(h=yt.getViewerPose(c||a),g=yt,h!==null){let Rt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Ot=!1;Rt.length!==H.cameras.length&&(H.cameras.length=0,Ot=!0);for(let Yt=0;Yt<Rt.length;Yt++){let pe=Rt[Yt],ge=null;if(d!==null)ge=d.getViewport(pe);else{let Xe=u.getViewSubImage(f,pe);ge=Xe.viewport,Yt===0&&(t.setRenderTargetTextures(_,Xe.colorTexture,Xe.depthStencilTexture),t.setRenderTarget(_))}let ne=O[Yt];ne===void 0&&(ne=new Ci,ne.layers.enable(Yt),ne.viewport=new Ne,O[Yt]=ne),ne.matrix.fromArray(pe.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(pe.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(ge.x,ge.y,ge.width,ge.height),Yt===0&&(H.matrix.copy(ne.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Ot===!0&&H.cameras.push(ne)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Yt=u.getDepthInformation(Rt[0]);Yt&&Yt.isValid&&Yt.texture&&p.init(Yt,s.renderState)}if(wt&&wt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Yt=0;Yt<Rt.length;Yt++){let pe=Rt[Yt].camera;if(pe){let ge=m[pe];ge||(ge=new Ea,m[pe]=ge);let ne=u.getCameraImage(pe);ge.sourceTexture=ne}}}}for(let Rt=0;Rt<A.length;Rt++){let Ot=w[Rt],wt=A[Rt];Ot!==null&&wt!==void 0&&wt.update(Ot,yt,c||a)}rt&&rt(Q,yt),yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:yt}),g=null}let $t=new Fd;$t.setAnimationLoop(Lt),this.setAnimationLoop=function(Q){rt=Q},this.dispose=function(){}}},Cy=new de,Kd=new ee;Kd.set(-1,0,0,0,1,0,0,0,1);function Iy(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Bh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,S,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,y,S):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===pi&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===pi&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m),S=y.envMap,_=y.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Kd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=S*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===pi&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ly(i,t,e,n){let s={},r={};function a(y,S){let _=S.program;n.uniformBlockBinding(y,_,s[y.id])}function o(y,S){let _=s[y.id];_===void 0&&(g(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",p));let A=S.program;n.updateUBOMapping(y,A);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let S=i.createBuffer(),_=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,_,A),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],_=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,x=_.length;w<x;w++){let M=_[w];if(Array.isArray(M))for(let L=0,I=M.length;L<I;L++)h(M[L],w,L,A);else h(M,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,S,_,A){if(f(y,S,_,A)===!0){let w=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let L=0;L<x.length;L++){let I=x[L],P=v(I,!0);u(I,y.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function u(y,S,_){typeof y=="number"||typeof y=="boolean"?S[_]=y:y.isMatrix3?(S[_]=y.elements[0],S[_+1]=y.elements[1],S[_+2]=y.elements[2],S[_+3]=0,S[_+4]=y.elements[3],S[_+5]=y.elements[4],S[_+6]=y.elements[5],S[_+7]=0,S[_+8]=y.elements[6],S[_+9]=y.elements[7],S[_+10]=y.elements[8],S[_+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-_),_):y.toArray(S,_)}function f(y,S,_,A){let w=y.value,x=S+"_"+_;if(Array.isArray(w)){A[x]===void 0&&(A[x]=[]);let M=A[x],L=!1;for(let I=0;I<w.length;I++)d(w[I],M,I)===!0&&(L=!0);return L}return d(w,A,x)}function d(y,S,_){if(S[_]===void 0)return typeof y=="number"||typeof y=="boolean"?S[_]=y:ArrayBuffer.isView(y)?S[_]=y.slice():S[_]=y.clone(),!0;{let A=S[_];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return S[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function g(y){let S=y.uniforms,_=0,A=16;for(let x=0,M=S.length;x<M;x++){let L=Array.isArray(S[x])?S[x]:[S[x]];for(let I=0,P=L.length;I<P;I++){let O=L[I],H=Array.isArray(O.value)?O.value:[O.value],D=Array.isArray(S[x])||Array.isArray(O.value),q=_;for(let X=0,at=H.length;X<at;X++){let K=H[X],tt=v(K,D),rt=_%A,Lt=rt%tt.boundary,$t=rt+Lt;_+=Lt,$t!==0&&A-$t<tt.storage&&(_+=A-$t),X===0&&(q=_),_+=tt.storage}let J=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new J((_-q)/Float32Array.BYTES_PER_ELEMENT),O.__offset=q}}let w=_%A;return w>0&&(_+=A-w),y.__size=_,y.__cache={},this}function v(y,S){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(y){let S=y.target;S.removeEventListener("dispose",p),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var Dy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Cn=null;function Ny(){return Cn===null&&(Cn=new Sa(Dy,16,16,vs,Je),Cn.name="DFG_LUT",Cn.minFilter=Ii,Cn.magFilter=Ii,Cn.wrapS=bn,Cn.wrapT=bn,Cn.generateMipmaps=!1,Cn.needsUpdate=!0),Cn}var vc=class{constructor(t={}){let{canvas:e=ld(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Si}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=d,p=new Set([Ul,kl,Pl]),m=new Set([Si,Wi,Ur,Vs,Ll,Dl]),y=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},A=null,w=null,x=[],M=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,P=!1,O=null,H=null,D=null,q=null;this._outputColorSpace=He;let J=0,X=0,at=null,K=-1,tt=null,rt=new Ne,Lt=new Ne,$t=null,Q=new Ct(0),yt=0,Rt=e.width,Ot=e.height,wt=1,Bt=null,ke=null,Yt=new Ne(0,0,Rt,Ot),pe=new Ne(0,0,Rt,Ot),ge=!1,ne=new us,Xe=new ll,Be=!1,ni=!1,Se=new de,fi=new F,ze=new Ne,gi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xi=!1;function Ti(){return at===null?wt:1}let U=n;function Ei(E,k){return e.getContext(E,k)}let be,we,Mt,Le,Gt,Qt,C,b,B,ot,st,ht,St,j,et,xt,N,nt,$,vt,dt,gt,Vt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",se,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),U===null){let k="webgl2";if(U=Ei(k,E),U===null)throw Ei(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(E){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),jt("WebGLRenderer: "+E.message),E}function re(){be=new Gx(U),be.init(),dt=new Ey(U,be),we=new Dx(U,be,t,dt),Mt=new wy(U,be),we.reversedDepthBuffer&&f&&Mt.buffers.depth.setReversed(!0),H=U.createFramebuffer(),D=U.createFramebuffer(),q=U.createFramebuffer(),Le=new qx(U),Gt=new hy,Qt=new Ty(U,be,Mt,Gt,we,dt,Le),C=new Vx(I),b=new Ym(U),gt=new Ix(U,b),B=new Wx(U,b,Le,gt),ot=new Yx(U,B,b,gt,Le),nt=new Kx(U,we,Qt),et=new Nx(Gt),st=new cy(I,C,be,we,gt,et),ht=new Iy(I,Gt),St=new fy,j=new vy(be),N=new Cx(I,C,Mt,ot,g,l),xt=new by(I,ot,we),Vt=new Ly(U,Le,we,Mt),$=new Lx(U,be,Le),vt=new Xx(U,be,Le),Le.programs=st.programs,I.capabilities=we,I.extensions=be,I.properties=Gt,I.renderLists=St,I.shadowMap=xt,I.state=Mt,I.info=Le}v!==Si&&(L=new Jx(v,e.width,e.height,o,s,r));let ut=new Qh(I,U);this.xr=ut,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=be.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=be.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return wt},this.setPixelRatio=function(E){E!==void 0&&(wt=E,this.setSize(Rt,Ot,!1))},this.getSize=function(E){return E.set(Rt,Ot)},this.setSize=function(E,k,Y=!0){if(ut.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=E,Ot=k,e.width=Math.floor(E*wt),e.height=Math.floor(k*wt),Y===!0&&(e.style.width=E+"px",e.style.height=k+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(Rt*wt,Ot*wt).floor()},this.setDrawingBufferSize=function(E,k,Y){Rt=E,Ot=k,wt=Y,e.width=Math.floor(E*Y),e.height=Math.floor(k*Y),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(v===Si){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(rt)},this.getViewport=function(E){return E.copy(Yt)},this.setViewport=function(E,k,Y,z){E.isVector4?Yt.set(E.x,E.y,E.z,E.w):Yt.set(E,k,Y,z),Mt.viewport(rt.copy(Yt).multiplyScalar(Ti()).round())},this.getScissor=function(E){return E.copy(pe)},this.setScissor=function(E,k,Y,z){E.isVector4?pe.set(E.x,E.y,E.z,E.w):pe.set(E,k,Y,z),Mt.scissor(Lt.copy(pe).multiplyScalar(Ti()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(E){Mt.setScissorTest(ge=E)},this.setOpaqueSort=function(E){Bt=E},this.setTransparentSort=function(E){ke=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,Y=!0){let z=0;if(E){let V=!1;if(at!==null){let bt=at.texture.format;V=p.has(bt)}if(V){let bt=at.texture.type,Nt=m.has(bt),_t=N.getClearColor(),At=N.getClearAlpha(),Ft=_t.r,ie=_t.g,he=_t.b;Nt?(y[0]=Ft,y[1]=ie,y[2]=he,y[3]=At,U.clearBufferuiv(U.COLOR,0,y)):(S[0]=Ft,S[1]=ie,S[2]=he,S[3]=At,U.clearBufferiv(U.COLOR,0,S))}else z|=U.COLOR_BUFFER_BIT}k&&(z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),O=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),N.dispose(),St.dispose(),j.dispose(),Qt.dispose(),Gt.dispose(),C.dispose(),ot.dispose(),B.dispose(),gt.dispose(),Vt.dispose(),st.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",zu),ut.removeEventListener("sessionend",Hu),Es.stop()};function Xt(E){E.preventDefault(),pa("WebGLRenderer: Context Lost."),P=!0}function se(){pa("WebGLRenderer: Context Restored."),P=!1;let E=Le.autoReset,k=xt.enabled,Y=xt.autoUpdate,z=xt.needsUpdate,V=xt.type;re(),Le.autoReset=E,xt.enabled=k,xt.autoUpdate=Y,xt.needsUpdate=z,xt.type=V}function Tt(E){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function _e(E){let k=E.target;k.removeEventListener("dispose",_e),si(k)}function si(E){ss(E),Gt.remove(E)}function ss(E){let k=Gt.get(E).programs;k!==void 0&&(k.forEach(function(Y){st.releaseProgram(Y)}),E.isShaderMaterial&&st.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,Y,z,V,bt){k===null&&(k=gi);let Nt=V.isMesh&&V.matrixWorld.determinantAffine()<0,_t=Kp(E,k,Y,z,V);Mt.setMaterial(z,Nt);let At=Y.index,Ft=1;if(z.wireframe===!0){if(At=B.getWireframeAttribute(Y),At===void 0)return;Ft=2}let ie=Y.drawRange,he=Y.attributes.position,kt=ie.start*Ft,ue=(ie.start+ie.count)*Ft;bt!==null&&(kt=Math.max(kt,bt.start*Ft),ue=Math.min(ue,(bt.start+bt.count)*Ft)),At!==null?(kt=Math.max(kt,0),ue=Math.min(ue,At.count)):he!=null&&(kt=Math.max(kt,0),ue=Math.min(ue,he.count));let Ke=ue-kt;if(Ke<0||Ke===1/0)return;gt.setup(V,z,_t,Y,At);let Re,Te=$;if(At!==null&&(Re=b.get(At),Te=vt,Te.setIndex(Re)),V.isMesh)z.wireframe===!0?(Mt.setLineWidth(z.wireframeLinewidth*Ti()),Te.setMode(U.LINES)):Te.setMode(U.TRIANGLES);else if(V.isLine){let vi=z.linewidth;vi===void 0&&(vi=1),Mt.setLineWidth(vi*Ti()),V.isLineSegments?Te.setMode(U.LINES):V.isLineLoop?Te.setMode(U.LINE_LOOP):Te.setMode(U.LINE_STRIP)}else V.isPoints?Te.setMode(U.POINTS):V.isSprite&&Te.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(be.get("WEBGL_multi_draw"))Te.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let vi=V._multiDrawStarts,Ut=V._multiDrawCounts,Ai=V._multiDrawCount,ve=At?b.get(At).bytesPerElement:1,As=Gt.get(z).currentProgram.getUniforms();for(let yi=0;yi<Ai;yi++)As.setValue(U,"_gl_DrawID",yi),Te.render(vi[yi]/ve,Ut[yi])}else if(V.isInstancedMesh)Te.renderInstances(kt,Ke,V.count);else if(Y.isInstancedBufferGeometry){let vi=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ut=Math.min(Y.instanceCount,vi);Te.renderInstances(kt,Ke,Ut)}else Te.render(kt,Ke)};function Bu(E,k,Y,z){O!==null&&E.isNodeMaterial&&O.setObject(z,E),Be===!0&&et.setState(E,Y,!1),E.transparent===!0&&E.side===Ze&&E.forceSinglePass===!1?(E.side=pi,E.needsUpdate=!0,$r(E,k,z),E.side=xs,E.needsUpdate=!0,$r(E,k,z),E.side=Ze):$r(E,k,z)}this.compile=function(E,k,Y=null){Y===null&&(Y=E),O!==null&&O.renderStart(E,k,Y),w=j.get(Y),w.init(k),M.push(w),Y.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),E!==Y&&E.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),ni=this.localClippingEnabled,Be=et.init(this.clippingPlanes,ni),Be===!0&&et.setGlobalState(this.clippingPlanes,k),O!==null&&xt.render(w.state.shadowsArray,Y,k);let z=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let bt=V.material;if(bt)if(Array.isArray(bt))for(let Nt=0;Nt<bt.length;Nt++){let _t=bt[Nt];Bu(_t,Y,k,V),z.add(_t)}else Bu(bt,Y,k,V),z.add(bt)}),w=M.pop(),O!==null&&O.renderEnd(),z},this.compileAsync=function(E,k,Y=null){let z=this.compile(E,k,Y);return new Promise(V=>{function bt(){if(z.forEach(function(Nt){let At=Gt.get(Nt).currentProgram;(At===void 0||At.isReady())&&z.delete(Nt)}),z.size===0){V(E);return}setTimeout(bt,10)}be.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let zc=null;function Xp(E){zc&&zc(E)}function zu(){Es.stop()}function Hu(){Es.start()}let Es=new Fd;Es.setAnimationLoop(Xp),typeof self<"u"&&Es.setContext(self),this.setAnimationLoop=function(E){zc=E,ut.setAnimationLoop(E),E===null?Es.stop():Es.start()},ut.addEventListener("sessionstart",zu),ut.addEventListener("sessionend",Hu),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;O!==null&&O.renderStart(E,k);let Y=ut.enabled===!0&&ut.isPresenting===!0,z=L!==null&&(at===null||Y)&&L.begin(I,at);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(k),k=ut.getCamera()),E.isScene===!0&&E.onBeforeRender(I,E,k,at),w=j.get(E,M.length),w.init(k),w.state.textureUnits=Qt.getTextureUnits(),M.push(w),Se.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Xe.setFromArrayCamera(k):ne.setFromProjectionMatrix(Se,Qi,k.reversedDepth),ni=this.localClippingEnabled,Be=et.init(this.clippingPlanes,ni),A=St.get(E,x.length),A.init(),x.push(A),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Nt=I.xr.getDepthSensingMesh();Nt!==null&&Hc(Nt,k,-1/0,I.sortObjects)}Hc(E,k,0,I.sortObjects),A.finish(),O!==null&&O.updateLights(w.state.lightsArray),I.sortObjects===!0&&A.sort(Bt,ke),xi=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,xi&&N.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),Be===!0&&et.beginShadows();let V=w.state.shadowsArray;if(xt.render(V,E,k),Be===!0&&et.endShadows(),(z&&L.hasRenderPass())===!1){let Nt=A.opaque,_t=A.transmissive;if(w.setupLights(),k.isArrayCamera){let At=k.cameras;if(_t.length>0)for(let Ft=0,ie=At.length;Ft<ie;Ft++){let he=At[Ft];Gu(Nt,_t,E,he)}xi&&N.render(E);for(let Ft=0,ie=At.length;Ft<ie;Ft++){let he=At[Ft];Vu(A,E,he,he.viewport)}}else _t.length>0&&Gu(Nt,_t,E,k),xi&&N.render(E),Vu(A,E,k)}at!==null&&X===0&&(Qt.updateMultisampleRenderTarget(at),Qt.updateRenderTargetMipmap(at)),z&&L.end(I),E.isScene===!0&&E.onAfterRender(I,E,k),gt.resetDefaultState(),K=-1,tt=null,M.pop(),M.length>0?(w=M[M.length-1],Qt.setTextureUnits(w.state.textureUnits),Be===!0&&et.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,O!==null&&O.renderEnd()};function Hc(E,k,Y,z){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let Nt=k.isArrayCamera?Xe:ne;if(!E.frustumCulled||E.intersectsFrustum(Nt)){z&&ze.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Se);let _t=ot.update(E),At=E.material;At.visible&&A.push(E,_t,At,Y,ze.z,null,k)}}else if(E.isMesh||E.isLine||E.isPoints){let Nt=k.isArrayCamera?Xe:ne;if(!E.frustumCulled||E.intersectsFrustum(Nt)){let _t=ot.update(E),At=E.material;if(z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ze.copy(E.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),ze.copy(_t.boundingSphere.center)),ze.applyMatrix4(E.matrixWorld).applyMatrix4(Se)),Array.isArray(At)){let Ft=_t.groups;for(let ie=0,he=Ft.length;ie<he;ie++){let kt=Ft[ie],ue=At[kt.materialIndex];ue&&ue.visible&&A.push(E,_t,ue,Y,ze.z,kt,k)}}else At.visible&&A.push(E,_t,At,Y,ze.z,null,k)}}}let bt=E.children;for(let Nt=0,_t=bt.length;Nt<_t;Nt++)Hc(bt[Nt],k,Y,z)}function Vu(E,k,Y,z){let{opaque:V,transmissive:bt,transparent:Nt}=E;w.setupLightsView(Y),Be===!0&&et.setGlobalState(I.clippingPlanes,Y),z&&Mt.viewport(rt.copy(z)),V.length>0&&mo(V,k,Y),bt.length>0&&mo(bt,k,Y),Nt.length>0&&mo(Nt,k,Y),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Gu(E,k,Y,z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[z.id]===void 0){let kt=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[z.id]=new Ve(1,1,{generateMipmaps:!0,type:kt?Je:Si,minFilter:Jn,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let bt=w.state.transmissionRenderTarget[z.id],Nt=z.viewport||rt;bt.setSize(Nt.z*I.transmissionResolutionScale,Nt.w*I.transmissionResolutionScale);let _t=I.getRenderTarget(),At=I.getActiveCubeFace(),Ft=I.getActiveMipmapLevel();I.setRenderTarget(bt),I.getClearColor(Q),yt=I.getClearAlpha(),yt<1&&I.setClearColor(16777215,.5),I.clear(),xi&&N.render(Y);let ie=I.toneMapping;I.toneMapping=Rn;let he=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),w.setupLightsView(z),Be===!0&&et.setGlobalState(I.clippingPlanes,z),mo(E,Y,z),Qt.updateMultisampleRenderTarget(bt),Qt.updateRenderTargetMipmap(bt),be.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let ue=0,Ke=k.length;ue<Ke;ue++){let Re=k[ue],{object:Te,geometry:vi,material:Ut,group:Ai}=Re;if(Ut.side===Ze&&Te.layers.test(z.layers)){let ve=Ut.side;Ut.side=pi,Ut.needsUpdate=!0,Wu(Te,Y,z,vi,Ut,Ai),Ut.side=ve,Ut.needsUpdate=!0,kt=!0}}kt===!0&&(Qt.updateMultisampleRenderTarget(bt),Qt.updateRenderTargetMipmap(bt))}I.setRenderTarget(_t,At,Ft),I.setClearColor(Q,yt),he!==void 0&&(z.viewport=he),I.toneMapping=ie}function mo(E,k,Y){let z=k.isScene===!0?k.overrideMaterial:null;for(let V=0,bt=E.length;V<bt;V++){let Nt=E[V],{object:_t,geometry:At,group:Ft}=Nt,ie=Nt.material;ie.allowOverride===!0&&z!==null&&(ie=z),_t.layers.test(Y.layers)&&Wu(_t,k,Y,At,ie,Ft)}}function Wu(E,k,Y,z,V,bt){O!==null&&V.isNodeMaterial&&O.setObject(E,V),E.onBeforeRender(I,k,Y,z,V,bt),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(I,k,Y,z,E,bt),V.transparent===!0&&V.side===Ze&&V.forceSinglePass===!1?(V.side=pi,V.needsUpdate=!0,I.renderBufferDirect(Y,k,z,V,E,bt),V.side=xs,V.needsUpdate=!0,I.renderBufferDirect(Y,k,z,V,E,bt),V.side=Ze):I.renderBufferDirect(Y,k,z,V,E,bt),E.onAfterRender(I,k,Y,z,V,bt)}function Xu(E){let k=0;for(let Y of E)Y.texture!==null&&k++;return k}function $r(E,k,Y){k.isScene!==!0&&(k=gi);let z=Gt.get(E),V=w.state.lights,bt=w.state.shadowsArray,Nt=V.state.version,_t=st.getParameters(E,V.state,bt,k,Y,w.state.lightProbeGridArray),At=st.getProgramCacheKey(_t),Ft=z.programs;z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,z.fog=k.fog;let ie=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;z.envMap=C.get(E.envMap||z.environment,ie),z.envMapRotation=z.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Ft===void 0&&(E.addEventListener("dispose",_e),Ft=new Map,z.programs=Ft,z.programVariants=new Map);let he=Ft.get(At);if(he!==void 0){if(z.currentProgram===he&&z.lightsStateVersion===Nt)return Ku(E,_t),he}else _t.uniforms=st.getUniforms(E),O!==null&&E.isNodeMaterial&&O.build(E,Y,_t),E.onBeforeCompile(_t,I),he=st.acquireProgram(_t,At),Ft.set(At,he),z.uniforms=_t.uniforms;let kt=z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(kt.clippingPlanes=et.uniform),Ku(E,_t),z.needsLights=Zp(E),z.lightsStateVersion=Nt,z.needsLights&&(kt.ambientLightColor.value=V.state.ambient,kt.lightProbe.value=V.state.probe,kt.sunLights.value=V.state.sun,kt.sunLightShadows.value=V.state.sunShadow,kt.directionalLights.value=V.state.directional,kt.directionalLightShadows.value=V.state.directionalShadow,kt.spotLights.value=V.state.spot,kt.spotLightShadows.value=V.state.spotShadow,kt.rectAreaLights.value=V.state.rectArea,kt.ltc_1.value=V.state.rectAreaLTC1,kt.ltc_2.value=V.state.rectAreaLTC2,kt.pointLights.value=V.state.point,kt.pointLightShadows.value=V.state.pointShadow,kt.hemisphereLights.value=V.state.hemi,kt.sunShadowMatrix.value=V.state.sunShadowMatrix,kt.sunShadowCascade.value=V.state.sunShadowCascade,kt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,kt.spotLightMatrix.value=V.state.spotLightMatrix,kt.spotLightMap.value=V.state.spotLightMap,kt.pointShadowMatrix.value=V.state.pointShadowMatrix),z.numLightProbeGrids=Xu(w.state.lightProbeGridArray),z.currentProgram=he,z.uniformsList=null,he}function qp(E,k,Y,z,V){let bt=Gt.get(E),Nt=bt.currentProgram.id+","+z+","+V,_t=bt.programVariants.get(Nt);return _t===void 0?(_t=$r(E,k,Y),bt.programVariants.set(Nt,_t)):(bt.currentProgram=_t,bt.uniformsList=null,bt.outputColorSpace=z,bt.toneMapping=V),_t}function qu(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=Fr.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function Ku(E,k){let Y=Gt.get(E);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function Kp(E,k,Y,z,V){k.isScene!==!0&&(k=gi),Qt.resetTextureUnits();let bt=k.fog,Nt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?k.environment:null,_t=at===null?I.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:le.workingColorSpace,At=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ft=C.get(z.envMap||Nt,At),ie=z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,he=!!Y.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),kt=!!Y.morphAttributes.position,ue=!!Y.morphAttributes.normal,Ke=!!Y.morphAttributes.color,Re=Rn;z.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Re=I.toneMapping);let Te=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,vi=Te!==void 0?Te.length:0,Ut=Gt.get(z),Ai=w.state.lights;if(Be===!0&&(ni===!0||E!==tt)){let Ue=E===tt&&z.id===K;et.setState(z,E,Ue)}let ve=!1,As=!1;z.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==Ai.state.version||V.isBatchedMesh&&Ut.batching===!1||!V.isBatchedMesh&&Ut.batching===!0||V.isBatchedMesh&&Ut.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ut.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ut.instancing===!1||!V.isInstancedMesh&&Ut.instancing===!0||V.isSkinnedMesh&&Ut.skinning===!1||!V.isSkinnedMesh&&Ut.skinning===!0||V.isInstancedMesh&&Ut.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ut.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ut.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ut.instancingMorph===!1&&V.morphTexture!==null||Ut.envMap!==Ft||z.fog===!0&&Ut.fog!==bt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==et.numPlanes||Ut.numIntersection!==et.numIntersection)||Ut.vertexAlphas!==ie||Ut.vertexTangents!==he||Ut.morphTargets!==kt||Ut.morphNormals!==ue||Ut.morphColors!==Ke||Ut.morphTargetsCount!==vi||Ut.numLightProbeGrids!==Xu(w.state.lightProbeGridArray)?ve=!0:(Ut.outputColorSpace!==_t||Ut.toneMapping!==Re)&&(As=!0):(ve=!0,Ut.__version=z.version);let yi=Ut.currentProgram;(ve===!0||As===!0)&&(yi=As===!0?qp(z,k,V,_t,Re):$r(z,k,V),O&&z.isNodeMaterial&&O.onUpdateProgram(z,yi,Ut));let go=!1,rs=!1,Rs=!1,me=yi.getUniforms(),di=Ut.uniforms;if(Mt.useProgram(yi.program)&&(go=!0,rs=!0,Rs=!0),z.id!==K&&(K=z.id,rs=!0),go||tt!==E){Mt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),me.setValue(U,"projectionMatrix",E.projectionMatrix),me.setValue(U,"viewMatrix",E.matrixWorldInverse);let ri=me.map.cameraPosition;ri!==void 0&&ri.setValue(U,fi.setFromMatrixPosition(E.matrixWorld)),we.logarithmicDepthBuffer&&me.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&me.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),tt!==E&&(tt=E,rs=!0,Rs=!0)}if(Ut.needsLights&&(Ai.state.sunShadowMap.length>0&&me.setValue(U,"sunShadowMap",Ai.state.sunShadowMap,Qt),Ai.state.directionalShadowMap.length>0&&me.setValue(U,"directionalShadowMap",Ai.state.directionalShadowMap,Qt),Ai.state.spotShadowMap.length>0&&me.setValue(U,"spotShadowMap",Ai.state.spotShadowMap,Qt),Ai.state.pointShadowMap.length>0&&me.setValue(U,"pointShadowMap",Ai.state.pointShadowMap,Qt)),V.isSkinnedMesh){me.setOptional(U,V,"bindMatrix"),me.setOptional(U,V,"bindMatrixInverse");let Ue=V.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),me.setValue(U,"boneTexture",Ue.boneTexture,Qt))}V.isBatchedMesh&&(me.setOptional(U,V,"batchingTexture"),me.setValue(U,"batchingTexture",V._matricesTexture,Qt),me.setOptional(U,V,"batchingIdTexture"),me.setValue(U,"batchingIdTexture",V._indirectTexture,Qt),me.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&me.setValue(U,"batchingColorTexture",V._colorsTexture,Qt));let ln=Y.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&nt.update(V,Y,yi),(rs||Ut.receiveShadow!==V.receiveShadow)&&(Ut.receiveShadow=V.receiveShadow,me.setValue(U,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&k.environment!==null&&(di.envMapIntensity.value=k.environmentIntensity),di.dfgLUT!==void 0&&(di.dfgLUT.value=Ny()),rs){if(me.setValue(U,"toneMappingExposure",I.toneMappingExposure),Ut.needsLights&&Yp(di,Rs),bt&&z.fog===!0&&ht.refreshFogUniforms(di,bt),ht.refreshMaterialUniforms(di,z,wt,Ot,w.state.transmissionRenderTarget[E.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let Ue=_,ri=0;for(let Fn of w.state.lightProbeGridArray)Fn.texture!==null&&(Ue.textures[ri]=Fn.texture,Ue.min[ri]=Fn.boundingBox.min,Ue.max[ri]=Fn.boundingBox.max,Ue.resolution[ri]=Fn.resolution,ri++);for(let Fn in Ue)Ue[Fn].length=ri;di.probesSH.value=Ue.textures,di.probesMin.value=Ue.min,di.probesMax.value=Ue.max,di.probesResolution.value=Ue.resolution}Fr.upload(U,qu(Ut),di,Qt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Fr.upload(U,qu(Ut),di,Qt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&me.setValue(U,"center",V.center),me.setValue(U,"modelViewMatrix",V.modelViewMatrix),me.setValue(U,"normalMatrix",V.normalMatrix),me.setValue(U,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){let Ue=z.uniformsGroups;for(let ri=0,Fn=Ue.length;ri<Fn;ri++){let Zu=Ue[ri];Vt.update(Zu,yi),Vt.bind(Zu,yi)}}return yi}function Yp(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.sunLights.needsUpdate=k,E.sunLightShadows.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function Zp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(E,k,Y){let z=Gt.get(E);z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Gt.get(E.texture).__webglTexture=k,Gt.get(E.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:Y,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){let Y=Gt.get(E);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,Y=0){at=E,J=k,X=Y;let z=null,V=!1,bt=!1;if(E){let _t=Gt.get(E);if(_t.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(U.FRAMEBUFFER,_t.__webglFramebuffer),rt.copy(E.viewport),Lt.copy(E.scissor),$t=E.scissorTest,Mt.viewport(rt),Mt.scissor(Lt),Mt.setScissorTest($t),K=-1;return}else if(_t.__webglFramebuffer===void 0)Qt.setupRenderTarget(E);else if(_t.__hasExternalTextures)Qt.rebindTextures(E,Gt.get(E.texture).__webglTexture,Gt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ie=E.depthTexture;if(_t.__boundDepthTexture!==ie){if(ie!==null&&Gt.has(ie)&&(E.width!==ie.image.width||E.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(E)}}let At=E.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(bt=!0);let Ft=Gt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ft[k])?z=Ft[k][Y]:z=Ft[k],V=!0):E.samples>0&&Qt.useMultisampledRTT(E)===!1?z=Gt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ft)?z=Ft[Y]:z=Ft,rt.copy(E.viewport),Lt.copy(E.scissor),$t=E.scissorTest}else rt.copy(Yt).multiplyScalar(wt).floor(),Lt.copy(pe).multiplyScalar(wt).floor(),$t=ge;if(Y!==0&&(z=H),Mt.bindFramebuffer(U.FRAMEBUFFER,z)&&Mt.drawBuffers(E,z),Mt.viewport(rt),Mt.scissor(Lt),Mt.setScissorTest($t),V){let _t=Gt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,_t.__webglTexture,Y)}else if(bt){let _t=k;for(let At=0;At<E.textures.length;At++){let Ft=Gt.get(E.textures[At]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+At,Ft.__webglTexture,Y,_t)}}else if(E!==null&&Y!==0){let _t=Gt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_t.__webglTexture,Y)}K=-1};function Yu(E){let k=Gt.get(E);return(k.__readFormat!==E.format||k.__readType!==E.type)&&(k.__readFormat=E.format,k.__readType=E.type,k.__formatReadable=we.textureFormatReadable(E.format),k.__typeReadable=we.textureTypeReadable(E.type)),k}this.readRenderTargetPixels=function(E,k,Y,z,V,bt,Nt,_t=0){if(!(E&&E.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Gt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(At=At[Nt],Array.isArray(At)&&(At=At[0])),At){Mt.bindFramebuffer(U.FRAMEBUFFER,At);try{let Ft=E.textures[_t],ie=Ft.format,he=Ft.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+_t);let kt=Yu(Ft);if(kt.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-z&&Y>=0&&Y<=E.height-V&&U.readPixels(k,Y,z,V,dt.convert(ie),dt.convert(he),bt)}finally{let Ft=at!==null?Gt.get(at).__webglFramebuffer:null;Mt.bindFramebuffer(U.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(E,k,Y,z,V,bt,Nt,_t=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Gt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(At=At[Nt],Array.isArray(At)&&(At=At[0])),At)if(k>=0&&k<=E.width-z&&Y>=0&&Y<=E.height-V){Mt.bindFramebuffer(U.FRAMEBUFFER,At);let Ft=E.textures[_t],ie=Ft.format,he=Ft.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+_t);let kt=Yu(Ft);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ue),U.bufferData(U.PIXEL_PACK_BUFFER,bt.byteLength,U.STREAM_READ),U.readPixels(k,Y,z,V,dt.convert(ie),dt.convert(he),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Ke=at!==null?Gt.get(at).__webglFramebuffer:null;Mt.bindFramebuffer(U.FRAMEBUFFER,Ke);let Re=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await hd(U,Re,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ue),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,bt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ue),U.deleteSync(Re),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,Y=0){let z=Math.pow(2,-Y),V=Math.floor(E.image.width*z),bt=Math.floor(E.image.height*z),Nt=k!==null?k.x:0,_t=k!==null?k.y:0;Qt.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,Nt,_t,V,bt),Mt.unbindTexture()},this.copyTextureToTexture=function(E,k,Y=null,z=null,V=0,bt=0){let Nt,_t,At,Ft,ie,he,kt,ue,Ke,Re=E.isCompressedTexture?E.mipmaps[bt]:E.image;if(Y!==null)Nt=Y.max.x-Y.min.x,_t=Y.max.y-Y.min.y,At=Y.isBox3?Y.max.z-Y.min.z:1,Ft=Y.min.x,ie=Y.min.y,he=Y.isBox3?Y.min.z:0;else{let me=Math.pow(2,-V);Nt=Math.floor(Re.width*me),_t=Math.floor(Re.height*me),E.isDataArrayTexture?At=Re.depth:E.isData3DTexture?At=Math.floor(Re.depth*me):At=1,Ft=0,ie=0,he=0}z!==null?(kt=z.x,ue=z.y,Ke=z.z):(kt=0,ue=0,Ke=0);let Te=dt.convert(k.format),vi=dt.convert(k.type),Ut;k.isData3DTexture?(Qt.setTexture3D(k,0),Ut=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Qt.setTexture2DArray(k,0),Ut=U.TEXTURE_2D_ARRAY):(Qt.setTexture2D(k,0),Ut=U.TEXTURE_2D),Mt.activeTexture(U.TEXTURE0),Mt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),Mt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Mt.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);let Ai=Mt.getParameter(U.UNPACK_ROW_LENGTH),ve=Mt.getParameter(U.UNPACK_IMAGE_HEIGHT),As=Mt.getParameter(U.UNPACK_SKIP_PIXELS),yi=Mt.getParameter(U.UNPACK_SKIP_ROWS),go=Mt.getParameter(U.UNPACK_SKIP_IMAGES);Mt.pixelStorei(U.UNPACK_ROW_LENGTH,Re.width),Mt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Re.height),Mt.pixelStorei(U.UNPACK_SKIP_PIXELS,Ft),Mt.pixelStorei(U.UNPACK_SKIP_ROWS,ie),Mt.pixelStorei(U.UNPACK_SKIP_IMAGES,he);let rs=E.isDataArrayTexture||E.isData3DTexture,Rs=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){let me=Gt.get(E),di=Gt.get(k),ln=Gt.get(me.__renderTarget),Ue=Gt.get(di.__renderTarget);Mt.bindFramebuffer(U.READ_FRAMEBUFFER,ln.__webglFramebuffer),Mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let ri=0;ri<At;ri++)rs&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Gt.get(E).__webglTexture,V,he+ri),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Gt.get(k).__webglTexture,bt,Ke+ri)),U.blitFramebuffer(Ft,ie,Ft+Nt,ie+_t,kt,ue,kt+Nt,ue+_t,U.DEPTH_BUFFER_BIT,U.NEAREST);Mt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||Gt.has(E)){let me=Gt.get(E),di=Gt.get(k);Mt.bindFramebuffer(U.READ_FRAMEBUFFER,D),Mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,q);for(let ln=0;ln<At;ln++)rs?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,me.__webglTexture,V,he+ln):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,me.__webglTexture,V),Rs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,di.__webglTexture,bt,Ke+ln):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,di.__webglTexture,bt),V!==0?U.blitFramebuffer(Ft,ie,Ft+Nt,ie+_t,kt,ue,kt+Nt,ue+_t,U.COLOR_BUFFER_BIT,U.NEAREST):Rs?U.copyTexSubImage3D(Ut,bt,kt,ue,Ke+ln,Ft,ie,Nt,_t):U.copyTexSubImage2D(Ut,bt,kt,ue,Ft,ie,Nt,_t);Mt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Rs?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Ut,bt,kt,ue,Ke,Nt,_t,At,Te,vi,Re.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(Ut,bt,kt,ue,Ke,Nt,_t,At,Te,Re.data):U.texSubImage3D(Ut,bt,kt,ue,Ke,Nt,_t,At,Te,vi,Re):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,bt,kt,ue,Nt,_t,Te,vi,Re.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,bt,kt,ue,Re.width,Re.height,Te,Re.data):U.texSubImage2D(U.TEXTURE_2D,bt,kt,ue,Nt,_t,Te,vi,Re);Mt.pixelStorei(U.UNPACK_ROW_LENGTH,Ai),Mt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ve),Mt.pixelStorei(U.UNPACK_SKIP_PIXELS,As),Mt.pixelStorei(U.UNPACK_SKIP_ROWS,yi),Mt.pixelStorei(U.UNPACK_SKIP_IMAGES,go),bt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&U.generateMipmap(Ut),Mt.unbindTexture()},this.initRenderTarget=function(E){Gt.get(E).__webglFramebuffer===void 0&&Qt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Qt.setTextureCube(E,0):E.isData3DTexture?Qt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Qt.setTexture2DArray(E,0):Qt.setTexture2D(E,0),Mt.unbindTexture()},this.resetState=function(){J=0,X=0,at=null,Mt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};defT(28,{n:"Wasser",hard:9999,map:"#3a78c0"});defT(29,{n:"Sand",solid:!0,hard:1.5,drop:"sand",map:"#d8c88a"});defT(30,{n:"Kiefer",climb:!0,hard:3.2,drop:"holz",map:"#5a3c26",wood:!0});defT(31,{n:"Blume",hard:.1,drop:"blume",map:null,deco:!0});defT(32,{n:"Kies",solid:!0,hard:2.2,drop:"stein",map:"#7d7a78"});defT(33,{n:"Lehm",solid:!0,hard:2,drop:"lehm",map:"#a88a76"});defT(34,{n:"Farn",hard:.1,drop:null,map:null,deco:!0});defT(35,{n:"Pilz",hard:.2,drop:"pilz",map:null,deco:!0});defT(36,{n:"Eis",solid:!0,hard:2.5,drop:"schnee",map:"#a8d8f0"});IT.sand={id:"sand",n:"Sand",tile:29};IT.lehm={id:"lehm",n:"Lehm",tile:33,d:"Kleiber verkleben damit ihre H\xF6hlen."};IT.blume={id:"blume",n:"Blume",tile:31,d:"H\xFCbsch. L\xE4sst sich pflanzen."};IT.pilz={id:"pilz",n:"Waldpilz",heal:6,d:"Essbar. Heilt 6 Leben."};IT.kies={id:"kies",n:"Kies",tile:32};var jh=37,tu=38,eu=39,iu=40,nu=41,_s=42,su=43,ru=44,au=45,ou=46;defT(jh,{n:"Glas",solid:!0,hard:.8,drop:"glas",map:"#bfe0ee"});defT(tu,{n:"Ziegel",solid:!0,hard:5,drop:"ziegel",map:"#a2482e"});defT(eu,{n:"Steinziegel",solid:!0,hard:5,drop:"steinziegel",map:"#7a7c84"});defT(iu,{n:"Moosziegel",solid:!0,hard:5,drop:"moosziegel",map:"#5e7a52"});defT(nu,{n:"Laterne",solid:!0,hard:1.5,drop:"laterne",map:"#ffd070"});defT(_s,{n:"Truhe",solid:!0,hard:2.5,drop:"truhe",map:"#8a5a30"});defT(su,{n:"Dunkle Bretter",solid:!0,hard:3,drop:"dunklebretter",map:"#4e3220"});defT(ru,{n:"Helle Bretter",solid:!0,hard:3,drop:"hellebretter",map:"#d8c49a"});defT(au,{n:"Sandstein",solid:!0,hard:4,drop:"sandstein",map:"#d4c084"});defT(ou,{n:"Glatter Stein",solid:!0,hard:5,drop:"glattstein",map:"#8e9098"});IT.glas={id:"glas",n:"Glas",tile:jh,d:"Durchsichtig. L\xE4sst Licht durch."};IT.ziegel={id:"ziegel",n:"Ziegel",tile:tu,d:"Gebrannter Lehm f\xFCr feste Mauern."};IT.steinziegel={id:"steinziegel",n:"Steinziegel",tile:eu};IT.moosziegel={id:"moosziegel",n:"Moosziegel",tile:iu,d:"Sieht aus wie eine alte Ruine."};IT.laterne={id:"laterne",n:"Laterne",tile:nu,d:"Leuchtet heller als eine Fackel."};IT.truhe={id:"truhe",n:"Truhe",tile:_s,d:"Rechtsklick \xF6ffnet sie. 27 F\xE4cher zum Einlagern."};IT.dunklebretter={id:"dunklebretter",n:"Dunkle Bretter",tile:su};IT.hellebretter={id:"hellebretter",n:"Helle Bretter",tile:ru};IT.sandstein={id:"sandstein",n:"Sandstein",tile:au};IT.glattstein={id:"glattstein",n:"Glatter Stein",tile:ou};RECIPES.push({o:"truhe",n:1,i:{bretter:8}},{o:"glas",n:4,i:{sand:4,fackel:1}},{o:"ziegel",n:4,i:{lehm:4,fackel:1}},{o:"steinziegel",n:4,i:{stein:4}},{o:"moosziegel",n:2,i:{steinziegel:2,laub:2}},{o:"glattstein",n:4,i:{stein:4,sand:1}},{o:"sandstein",n:2,i:{sand:4}},{o:"laterne",n:2,i:{eisen:1,glas:1,fackel:1}},{o:"dunklebretter",n:4,i:{bretter:4,schlamm:1}},{o:"hellebretter",n:4,i:{bretter:4,sand:1}});var Xs=47,je=new Uint8Array(Xs),Fe=new Uint8Array(Xs),ti=new Uint8Array(Xs),Br=new Uint8Array(Xs),Mc=new Uint8Array(Xs),Sc=new Uint8Array(Xs),qs=[];function te(i,t,e,n){je[i]=t,qs[i]=Array.isArray(e)?e:[e,e,e];let s=T[i];Fe[i]=t===1||t===6||t===7||n&&n.solid?1:0,ti[i]=t===1?1:0,Br[i]=n&&n.dim||0,Mc[i]=n&&n.emit||0,Sc[i]=n&&n.glow?1:0,s.solid3=!!Fe[i]}te(AIR,0,"none");te(DIRT,1,"dirt");te(GRASS,1,["grass_top","grass_side","dirt"]);te(STONE,1,"stone");te(TRUNK,1,["oak_top","oak_side","oak_top"]);te(LEAVES,2,"leaves",{dim:1});te(PLANK,1,"plank");te(ROTWOOD,1,["rot_top","rot_side","rot_top"]);te(AMBER,1,"amber",{emit:7,glow:1});te(IRON,1,"iron");te(CRYSTAL,1,"crystal",{emit:10,glow:1});te(TORCH,4,"torch",{emit:15,glow:1});te(SNOW,1,["snow","snow_side","dirt"]);te(MUD,1,"mud");te(DEEPROCK,1,"deeprock");te(PLATFORM,6,"platform");te(HEARTROOT,3,"heartroot",{emit:8,glow:1});te(BUSH,3,"bush");te(TALLGRASS,3,"tallgrass");te(LOOTNEST,3,"lootnest");te(GLOWSHROOM,3,"glowshroom",{emit:11,glow:1});te(BEDROCK,1,"bedrock");te(BIRCH,1,["birch_top","birch_side","birch_top"]);te(PINELEAF,2,"pineleaf",{dim:1});te(BIRCHLEAF,2,"birchleaf",{dim:1});te(AUTUMNLEAF,2,"autumnleaf",{dim:1});te(SLEEPNEST,1,["nest_top","nest_side","plank"]);te(SWAMPGRASS,1,["swamp_top","swamp_side","mud"]);te(28,5,"water",{dim:2});te(29,1,"sand");te(30,1,["pine_top","pine_side","pine_top"]);te(31,3,"flower");te(32,1,"gravel");te(33,1,"clay");te(34,3,"fern");te(35,3,"mushroom");te(36,1,"ice");te(jh,7,"glass");te(tu,1,"brick");te(eu,1,"stonebrick");te(iu,1,"mossbrick");te(nu,1,"lantern",{emit:15,glow:1});te(_s,1,["chest_top","chest_side","chest_top"]);te(su,1,"darkplank");te(ru,1,"lightplank");te(au,1,["sandstone_top","sandstone","sandstone_top"]);te(ou,1,"smoothstone");Fe[SLEEPNEST]=1;var Ni=new Uint8Array(Xs);for(let i of[TRUNK,ROTWOOD,BIRCH,30])Ni[i]=1;var ft=384,Ht=384,Wt=96,Pi=30,qt=16,en=ft/qt,bc=Ht/qt,tn=Wt/qt,ts=[{n:"Eichenwald",grass:GRASS,trees:.034,tree:"oak"},{n:"Birkenhain",grass:GRASS,trees:.03,tree:"birch"},{n:"Kiefernh\xF6hen",grass:SNOW,trees:.028,tree:"pine"},{n:"Moorsenke",grass:SWAMPGRASS,trees:.012,tree:"dead"},{n:"Herbstwald",grass:GRASS,trees:.03,tree:"autumn"},{n:"Lichtung",grass:GRASS,trees:.004,tree:"oak"}];function Ms(i,t,e,n){let s=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,1440662683)+Math.imul(n,982451653)|0;return s=Math.imul(s^s>>>13,1274126177),s^=s>>>16,(s>>>0)/4294967296}function cu(i,t,e,n){let s=Math.floor(i),r=Math.floor(t),a=Math.floor(e),o=i-s,l=t-r,c=e-a,h=o*o*(3-2*o),u=l*l*(3-2*l),f=c*c*(3-2*c),d=(g,v,p)=>g+(v-g)*p;return d(d(d(Ms(s,r,a,n),Ms(s+1,r,a,n),h),d(Ms(s,r+1,a,n),Ms(s+1,r+1,a,n),h),u),d(d(Ms(s,r,a+1,n),Ms(s+1,r,a+1,n),h),d(Ms(s,r+1,a+1,n),Ms(s+1,r+1,a+1,n),h),u),f)}function ky(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=i-n,a=t-s,o=r*r*(3-2*r),l=a*a*(3-2*a),c=hash2(n,s,e),h=hash2(n+1,s,e),u=hash2(n,s+1,e),f=hash2(n+1,s+1,e);return c+(h-c)*o+(u-c)*l+(c-h-u+f)*o*l}function Ln(i,t,e,n){let s=0,r=1,a=1,o=0;for(let l=0;l<n;l++)s+=ky(i*a,t*a,e+l*31)*r,o+=r,r*=.5,a*=2;return s/o}var W={b:null,l:null,height:null,biome:null,surf:null,dmg:new Map,seed:0,spawn:[0,0,0],dirty:new Set,rooms:[],onChange:null,idx(i,t,e){return(e*ft+i)*Wt+t},inside(i,t,e){return i>=0&&i<ft&&e>=0&&e<Ht&&t>=0&&t<Wt},get(i,t,e){return t<0?BEDROCK:i<0||i>=ft||e<0||e>=Ht?t<Pi-4?STONE:AIR:t>=Wt?AIR:this.b[(e*ft+i)*Wt+t]},light(i,t,e){return t>=Wt?240:i<0||i>=ft||e<0||e>=Ht||t<0?0:this.l[(e*ft+i)*Wt+t]},solidAt(i,t,e){return Fe[this.get(i,t,e)]===1},surfaceY(i,t){return i=Math.max(0,Math.min(ft-1,i|0)),t=Math.max(0,Math.min(Ht-1,t|0)),this.surf[t*ft+i]},topSolid(i,t){if(i=i|0,t=t|0,i<0||t<0||i>=ft||t>=Ht)return Pi;for(let e=Wt-1;e>0;e--)if(Fe[this.get(i,e,t)])return e;return 0},biomeAt(i,t){return i=Math.max(0,Math.min(ft-1,i|0)),t=Math.max(0,Math.min(Ht-1,t|0)),this.biome[t*ft+i]},markDirty(i,t,e){let n=i>>4,s=t>>4,r=e>>4;for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++)for(let l=-1;l<=1;l++){let c=i+l>>4,h=t+o>>4,u=e+a>>4;c<0||h<0||u<0||c>=en||h>=tn||u>=bc||this.dirty.add((u*en+c)*tn+h)}},set(i,t,e,n){if(!this.inside(i,t,e))return;let s=this.idx(i,t,e);this.b[s]!==n&&(this.b[s]=n,this.dmg.delete(s),this.relight(i,t,e),this.onChange&&this.onChange(i,t,e,n))},*generate(i){this.seed=i;let t=ft*Wt*Ht;this.b=new Uint8Array(t),this.l=new Uint8Array(t),this.biome=new Uint8Array(ft*Ht),this.surf=new Uint8Array(ft*Ht),this.dmg=new Map,this.dirty=new Set,this.rooms=[],this.chests={};let e=mulberry32(i),n=i%1e4;yield["H\xFCgel werden geformt",.02];let s=new Float32Array(ft*Ht);for(let p=0;p<Ht;p++){for(let m=0;m<ft;m++){let y=Ln(m/140,p/140,n+7,2),S=Ln(m/90+50,p/90,n+9,2),_=0;y>.62?_=2:y<.36?_=3:S>.6?_=1:S<.38?_=4:_=Ln(m/60,p/60,n+13,2)>.66?5:0;let A=Math.min(m,ft-1-m,p,Ht-1-p),w=A<24?(24-A)/24:0,x=38+(Ln(m/70,p/70,n,4)-.5)*26+(Ln(m/22,p/22,n+3,3)-.5)*7;_===2&&(x+=8+Math.max(0,Ln(m/40,p/40,n+5,3)-.45)*50),_===3&&(x=31+(x-38)*.25),x-=w*w*22,s[p*ft+m]=x,this.biome[p*ft+m]=_}p%48===0&&(yield["H\xFCgel werden geformt",.02+p/Ht*.12])}for(let p=0;p<Ht;p++){for(let m=0;m<ft;m++){let y=p*ft+m,S=Math.max(4,Math.min(Wt-12,Math.round(s[y]))),_=this.biome[y];this.surf[y]=S;let A=(p*ft+m)*Wt,w=3+(hash2(m,p,n)*3|0),x=S<=Pi+1&&_!==3;for(let M=0;M<=S;M++){let L;M===0||M<3&&hash2(m,p,M)<.5?L=BEDROCK:M<16?L=DEEPROCK:M<S-w?L=STONE:M<S?L=x?29:_===3?MUD:DIRT:L=x?29:S>66&&_===2?SNOW:ts[_].grass,_===2&&M===S&&S<50&&(L=GRASS),this.b[A+M]=L}if(S<Pi)for(let M=S+1;M<=Pi;M++)this.b[A+M]=_===2&&M===Pi?36:28;S<Pi&&_!==3&&(this.b[A+S]=hash2(m,p,5)<.5?29:hash2(m,p,6)<.5?32:33)}p%48===0&&(yield["Erde wird geschichtet",.14+p/Ht*.12])}yield["H\xF6hlen werden gegraben",.27];let r=4,a=ft/r+1,o=Wt/r+1,l=Ht/r+1,c=new Float32Array(a*o*l),h=new Float32Array(a*o*l);for(let p=0;p<l;p++)for(let m=0;m<o;m++)for(let y=0;y<a;y++){let S=y*r,_=m*r,A=p*r;c[(p*o+m)*a+y]=cu(S/28,_/18,A/28,n+21)*.65+cu(S/11,_/9,A/11,n+22)*.35,h[(p*o+m)*a+y]=cu(S/40,_/26,A/40,n+23)}let u=(p,m,y,S)=>{let _=m/r,A=y/r,w=S/r,x=_|0,M=A|0,L=w|0,I=_-x,P=A-M,O=w-L,H=(q,J,X)=>p[((L+X)*o+M+J)*a+x+q],D=(q,J,X)=>q+(J-q)*X;return D(D(D(H(0,0,0),H(1,0,0),I),D(H(0,1,0),H(1,1,0),I),P),D(D(H(0,0,1),H(1,0,1),I),D(H(0,1,1),H(1,1,1),I),P),O)};for(let p=0;p<Ht;p++){for(let m=0;m<ft;m++){let y=p*ft+m,S=this.surf[y],_=y*Wt;for(let A=3;A<S-3;A++){let w=u(c,m,A,p),x=Math.abs(w-.5),M=u(h,m,A,p),L=A<24?.055:.04;(x<L||M>.72&&A<40)&&(this.b[_+A]=(A<8,AIR))}}p%32===0&&(yield["H\xF6hlen werden gegraben",.27+p/Ht*.2])}yield["Bernstein und Erze",.48];let f=(p,m,y,S,_,A)=>{for(let w=0;w<m;w++){let x=Math.floor(e()*ft),M=y+Math.floor(e()*(S-y)),L=Math.floor(e()*Ht);for(let I=0;I<_;I++)this.inside(x,M,L)&&A.includes(this.b[this.idx(x,M,L)])&&(this.b[this.idx(x,M,L)]=p),x+=Math.floor(e()*3)-1,M+=Math.floor(e()*3)-1,L+=Math.floor(e()*3)-1}};f(AMBER,900,18,58,6,[STONE,DIRT]),f(IRON,1100,8,44,7,[STONE,DEEPROCK]),f(CRYSTAL,380,3,20,5,[DEEPROCK]),f(32,500,10,50,10,[STONE]),f(33,220,24,44,8,[DIRT,STONE]),yield["Pilze sprie\xDFen im Dunkeln",.55];for(let p=0;p<26e3;p++){let m=Math.floor(e()*ft),y=Math.floor(e()*Ht),S=4+Math.floor(e()*50),_=this.idx(m,S,y);if(this.b[_]!==AIR||!Fe[this.b[_-1]]||S>this.surf[y*ft+m]-4)continue;let A=e();this.b[_]=A<.55?GLOWSHROOM:A<.62?HEARTROOT:A<.85?35:AIR}yield["B\xE4ume werden gepflanzt",.6];for(let p=3;p<Ht-3;p++){for(let m=3;m<ft-3;m++){let y=p*ft+m,S=this.surf[y],_=this.biome[y],A=this.b[y*Wt+S];if(A!==GRASS&&A!==SNOW&&A!==SWAMPGRASS||this.b[y*Wt+S+1]!==AIR)continue;let w=hash2(m,p,n+77),x=ts[_].trees*(.6+Ln(m/30,p/30,n+99,2)*.9);if(w<x){this.tree(m,S+1,p,ts[_].tree,e);continue}let M=hash2(m,p,n+78);A===GRASS||A===SWAMPGRASS?M<.09?this.b[y*Wt+S+1]=TALLGRASS:M<.12?this.b[y*Wt+S+1]=_===5?31:34:M<.135?this.b[y*Wt+S+1]=31:M<.142?this.b[y*Wt+S+1]=BUSH:M<.146?this.b[y*Wt+S+1]=35:_===5&&M<.32&&(this.b[y*Wt+S+1]=31):A===SNOW&&M<.04&&(this.b[y*Wt+S+1]=34)}p%48===0&&(yield["B\xE4ume werden gepflanzt",.6+p/Ht*.15])}yield["Alte Spechth\xF6hlen",.76];for(let p=0;p<22;p++){let m=20+Math.floor(e()*(ft-40)),y=20+Math.floor(e()*(Ht-40)),S=12+Math.floor(e()*20);if(S>this.surf[y*ft+m]-8)continue;let _=5+Math.floor(e()*4),A=5+Math.floor(e()*4),w=4;for(let x=0;x<A;x++)for(let M=0;M<_;M++)for(let L=0;L<w;L++){let I=M===0||x===0||M===_-1||x===A-1||L===0||L===w-1;this.b[this.idx(m+M,S+L,y+x)]=I?PLANK:AIR}this.b[this.idx(m+1,S+1,y+1)]=TORCH,this.b[this.idx(m+_-2,S+1,y+A-2)]=TORCH,this.b[this.idx(m+(_>>1),S+1,y+(A>>1))]=LOOTNEST,this.b[this.idx(m+(_>>1),S+1,y)]=AIR,this.b[this.idx(m+(_>>1),S+2,y)]=AIR,this.rooms.push([m,S,y,_,A])}let d=ft>>1,g=Ht>>1,v=null;for(let p=0;p<60&&!v;p+=2)for(let m=0;m<16&&!v;m++){let y=Math.round(d+Math.cos(m/16*Math.PI*2)*p),S=Math.round(g+Math.sin(m/16*Math.PI*2)*p),_=this.surf[S*ft+y];_>Pi+1&&this.b[this.idx(y,_,S)]===GRASS&&this.biome[S*ft+y]!==2&&(v=[y,_+1,S])}this.spawn=v||[d,this.surf[g*ft+d]+1,g],this.tree(this.spawn[0]+3,this.topSolid(this.spawn[0]+3,this.spawn[2]+2)+1,this.spawn[2]+2,"oak",e),yield["Licht f\xE4llt in den Wald",.8],this.computeAllLight(),yield["Fertig",1]},tree(i,t,e,n,s){let r=(o,l,c,h,u)=>{if(!this.inside(o,l,c))return;let f=this.idx(o,l,c);(u||this.b[f]===AIR||this.b[f]===TALLGRASS||je[this.b[f]]===2)&&(this.b[f]=h)},a=(o,l,c,h,u,f)=>{for(let d=-u;d<=u;d++)for(let g=-h;g<=h;g++)for(let v=-h;v<=h;v++){let p=v*v/(h*h+.5)+d*d/(u*u+.5)+g*g/(h*h+.5);p<1&&s()>.06+p*.15&&r(o+v,l+d,c+g,f)}};if(n==="oak"||n==="autumn"){let o=s()<.18,l=o?9+Math.floor(s()*4):5+Math.floor(s()*3),c=n==="autumn"?s()<.3?LEAVES:AUTUMNLEAF:LEAVES;for(let h=0;h<l;h++){let u=s()<.12?ROTWOOD:TRUNK;r(i,t+h,e,u,!0),o&&(r(i+1,t+h,e,u,!0),r(i,t+h,e+1,u,!0),r(i+1,t+h,e+1,s()<.12?ROTWOOD:TRUNK,!0))}if(o){for(let h=0;h<4;h++){let u=[1,-1,0,0][h],f=[0,0,1,-1][h],d=t+l-3-Math.floor(s()*3);for(let g=1;g<4;g++)r(i+u*(g+(u>0?1:0)),d+(g>>1),e+f*(g+(f>0?1:0)),TRUNK,!0);a(i+u*5,d+2,e+f*5,3,2,c)}a(i,t+l+1,e,5,3,c)}else a(i,t+l,e,3,3,c);s()<.35&&r(i+(s()<.5?1:-1),t+l-1,e,LOOTNEST)}else if(n==="birch"){let o=6+Math.floor(s()*3);for(let l=0;l<o;l++)r(i,t+l,e,BIRCH,!0);a(i,t+o-1,e,2,3,BIRCHLEAF),s()<.25&&r(i,t+o+2,e,LOOTNEST)}else if(n==="pine"){let o=8+Math.floor(s()*6);for(let l=0;l<o;l++)r(i,t+l,e,30,!0);for(let l=2;l<o+2;l++){let c=Math.max(0,Math.round((o+2-l)/3.2+(l%2?.6:0)));for(let h=-c;h<=c;h++)for(let u=-c;u<=c;u++)Math.abs(u)+Math.abs(h)<=c+(c>1?1:0)&&r(i+u,t+l,e+h,PINELEAF)}r(i,t+o+1,e,PINELEAF)}else if(n==="dead"){let o=6+Math.floor(s()*6);for(let l=0;l<o;l++)r(i,t+l,e,s()<.55?ROTWOOD:TRUNK,!0);for(let l=0;l<2;l++){let c=s()<.5?1:-1,h=t+o-2-l*2;r(i+c,h,e,ROTWOOD,!0),r(i+c*2,h+1,e,ROTWOOD,!0)}s()<.4&&r(i,t+o,e,LOOTNEST)}},computeAllLight(){let i=this.b,t=this.l;t.fill(0),this.height=new Uint8Array(ft*Ht);for(let s=0;s<Ht;s++)for(let r=0;r<ft;r++){let a=(s*ft+r)*Wt,o=15,l=!1;for(let c=Wt-1;c>=0;c--){let h=i[a+c];if(ti[h]){l||(this.height[s*ft+r]=c,l=!0);break}o-=Br[h],o<0&&(o=0),t[a+c]=o<<4,o<15&&!l&&(this.height[s*ft+r]=c,l=!0)}}let e=new Int32Array(1<<21),n=0;for(let s=0;s<Ht;s++)for(let r=0;r<ft;r++){let a=this.height[s*ft+r],o=a;r>0&&(o=Math.max(o,this.height[s*ft+r-1])),r<ft-1&&(o=Math.max(o,this.height[s*ft+r+1])),s>0&&(o=Math.max(o,this.height[(s-1)*ft+r])),s<Ht-1&&(o=Math.max(o,this.height[(s+1)*ft+r]));let l=(s*ft+r)*Wt;for(let c=a;c<=o&&c<Wt;c++)t[l+c]>>4>1&&(e[n++]=l+c,n>=e.length-8&&(this.flood(e,n,!0),n=0))}this.flood(e,n,!0),n=0;for(let s=0;s<i.length;s++){let r=Mc[i[s]];r&&(t[s]=t[s]&240|r,e[n++]=s)}this.flood(e,n,!1)},flood(i,t,e,n){let s=this.b,r=this.l,a=e?4:0,o=e?240:15,l=0,c=t,h=i.length,u=Wt,f=ft*Wt;for(;l!==c;){let d=i[l];l=(l+1)%h;let g=(r[d]&o)>>a;if(g<=1)continue;let v=d%Wt,p=(d-v)/Wt,m=p%ft,y=(p-m)/ft;for(let S=0;S<6;S++){let _,A=m,w=v,x=y;if(S===0){if(m===0)continue;_=d-u,A--}else if(S===1){if(m===ft-1)continue;_=d+u,A++}else if(S===2){if(y===0)continue;_=d-f,x--}else if(S===3){if(y===Ht-1)continue;_=d+f,x++}else if(S===4){if(v===0)continue;_=d-1,w--}else{if(v===Wt-1)continue;_=d+1,w++}if(n&&(A<n[0]||A>n[3]||w<n[1]||w>n[4]||x<n[2]||x>n[5]))continue;let M=s[_];if(ti[M])continue;let L=g-1-Br[M];e&&S===4&&g===15&&!Br[M]&&(L=15),!(L<=(r[_]&o)>>a)&&(r[_]=r[_]&~o|L<<a,i[c]=_,c=(c+1)%h)}}},relight(i,t,e){let s=Math.max(0,i-15),r=Math.min(ft-1,i+15),a=Math.max(0,e-15),o=Math.min(Ht-1,e+15),l=Math.max(0,t-15),c=Wt-1,h=this.b,u=this.l,f=this._rq||(this._rq=new Int32Array(1<<18));for(let g=a;g<=o;g++)for(let v=s;v<=r;v++){let p=(g*ft+v)*Wt,m=15,y=!1;for(let S=Wt-1;S>=l;S--){let _=h[p+S];if(ti[_]){y||(this.height[g*ft+v]=S,y=!0),m=0,u[p+S]=0;continue}m>0&&(m-=Br[_],m<0&&(m=0)),u[p+S]=m<<4|(Mc[_]||0)}}let d=Math.max(0,l-1);for(let g of[!0,!1]){let v=0;for(let p=a-1;p<=o+1;p++)for(let m=s-1;m<=r+1;m++){if(m<0||p<0||m>=ft||p>=Ht)continue;let y=(p*ft+m)*Wt;for(let S=d;S<=c;S++)(g?u[y+S]>>4:u[y+S]&15)>1&&v<f.length-8&&(f[v++]=y+S)}this.flood(f,v,g,[s,l,a,r,c,o])}for(let g=a>>4;g<=o>>4;g++)for(let v=s>>4;v<=r>>4;v++)for(let p=Math.max(0,l-1>>4);p<tn;p++)this.dirty.add((g*en+v)*tn+p)},raycast(i,t,e,n,s,r,a,o){let l=Math.floor(i),c=Math.floor(t),h=Math.floor(e),u=Math.sign(n),f=Math.sign(s),d=Math.sign(r),g=n?Math.abs(1/n):1e9,v=s?Math.abs(1/s):1e9,p=r?Math.abs(1/r):1e9,m=n?(u>0?l+1-i:i-l)*g:1e9,y=s?(f>0?c+1-t:t-c)*v:1e9,S=r?(d>0?h+1-e:e-h)*p:1e9,_=[0,0,0],A=0;for(let w=0;w<256&&A<=a;w++){let x=this.get(l,c,h);if(o(x,l,c,h))return{x:l,y:c,z:h,id:x,face:_,t:A};m<y&&m<S?(l+=u,A=m,m+=g,_=[-u,0,0]):y<S?(c+=f,A=y,y+=v,_=[0,-f,0]):(h+=d,A=S,S+=p,_=[0,0,-d])}return null},metaOut(){return{seed:this.seed,spawn:this.spawn,rooms:this.rooms,chests:this.chests||{}}},chestKey(i,t,e){return i+","+t+","+e},serialize(){let i=this.b,t=[],e=0;for(;e<i.length;){let r=i[e],a=1;for(;e+a<i.length&&i[e+a]===r&&a<65535;)a++;t.push(r,a&255,a>>8),e+=a}let n=new Uint8Array(t),s="";for(let r=0;r<n.length;r+=32768)s+=String.fromCharCode.apply(null,n.subarray(r,r+32768));return btoa(s)},deserialize(i,t){let e=atob(i),n=ft*Wt*Ht;this.b=new Uint8Array(n),this.l=new Uint8Array(n);let s=0;for(let a=0;a<e.length;a+=3){let o=e.charCodeAt(a),l=e.charCodeAt(a+1)|e.charCodeAt(a+2)<<8;this.b.fill(o,s,s+l),s+=l}this.seed=t.seed,this.spawn=t.spawn,this.rooms=t.rooms||[],this.chests=t.chests||{},this.biome=new Uint8Array(ft*Ht),this.surf=new Uint8Array(ft*Ht);let r=this.seed%1e4;for(let a=0;a<Ht;a++)for(let o=0;o<ft;o++){let l=Ln(o/140,a/140,r+7,2),c=Ln(o/90+50,a/90,r+9,2),h=0;l>.62?h=2:l<.36?h=3:c>.6?h=1:c<.38?h=4:h=Ln(o/60,a/60,r+13,2)>.66?5:0,this.biome[a*ft+o]=h;let u=Wt-1,f=(a*ft+o)*Wt;for(;u>0&&!Fe[this.b[f+u]];)u--;this.surf[a*ft+o]=u}this.dmg=new Map,this.dirty=new Set,this.computeAllLight()}};var zr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var qi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Uy=new Yn(-1,1,1,-1,0,1),fu=class extends li{constructor(){super(),this.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new De([0,2,0,0,2,0],2))}},Fy=new fu,Ss=class{constructor(t){this._mesh=new Me(Fy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Uy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ks=class extends qi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof We?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=jn.clone(t.uniforms),this.material=new We({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ss(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ja=class extends qi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},wc=class extends qi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Tc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new zt);this._width=n.width,this._height=n.height,e=new Ve(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Je}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ks(zr),this.copyPass.material.blending=Zn,this.timer=new La}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ja!==void 0&&(a instanceof ja?n=!0:a instanceof wc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new zt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ec=class extends qi{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ct}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Jd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ct(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Hr=class i extends qi{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new zt(t.x,t.y):new zt(256,256),this.clearColor=new Ct(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ve(r,a,{type:Je,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Ve(r,a,{type:Je,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Ve(r,a,{type:Je,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Jd;this.highPassUniforms=jn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new We({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new zt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=jn.clone(zr.uniforms),this.blendMaterial=new We({uniforms:this.copyUniforms,vertexShader:zr.vertexShader,fragmentShader:zr.fragmentShader,premultipliedAlpha:!0,blending:Na,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ct,this._oldClearAlpha=1,this._basic=new Di,this._fsQuad=new Ss(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new zt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new We({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new zt(.5,.5)},direction:{value:new zt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new We({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Hr.BlurDirectionX=new zt(1,0);Hr.BlurDirectionY=new zt(0,1);var to={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ac=class extends qi{constructor(){super(),this.isOutputPass=!0,this.uniforms=jn.clone(to.uniforms),this.material=new Lr({name:to.name,uniforms:this.uniforms,vertexShader:to.vertexShader,fragmentShader:to.fragmentShader}),this._fsQuad=new Ss(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},le.getTransfer(this._outputColorSpace)===xe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Pa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ka?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ua?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Bs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Oa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ba?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Fa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var qe=mulberry32(90210),pt=(i,t)=>i+qe()*(t-i),ce=(i,t)=>Math.floor(pt(i,t+1));function G(i){return hex2rgb(i)}function ye(i,t,e){return[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e]}function It(i,t){return[i[0]*t,i[1]*t,i[2]*t]}var $d=i=>i<0?0:i>1?1:i,Ys=(i,t,e)=>{let n=$d((e-i)/(t-i));return n*n*(3-2*n)},eo=class{constructor(t=32){this.S=t,this.m=t-1,this.d=new Float32Array(t*t*4)}set(t,e,n,s=1){t&=this.m,e&=this.m;let r=(e*this.S+t)*4;this.d[r]=n[0],this.d[r+1]=n[1],this.d[r+2]=n[2],this.d[r+3]=s}get(t,e){t&=this.m,e&=this.m;let n=(e*this.S+t)*4;return[this.d[n],this.d[n+1],this.d[n+2],this.d[n+3]]}fill(t,e=1){for(let n=0;n<this.S;n++)for(let s=0;s<this.S;s++)this.set(s,n,t,e);return this}clear(){return this.d.fill(0),this}each(t){for(let e=0;e<this.S;e++)for(let n=0;n<this.S;n++){let s=t(n,e);s&&this.set(n,e,s,s[3]===void 0?1:s[3])}return this}shade(t,e,n){let s=this.get(t,e);s[3]>0&&this.set(t,e,It(s,n),s[3])}noise(t,e,n){for(let s=0;s<this.S;s++)for(let r=0;r<this.S;r++)this.set(r,s,It(t,1+(qe()-.5)*e*2));if(n)for(let s=0;s<n;s++)this.set(ce(0,this.m),ce(0,this.m),It(t,pt(.62,.8)));return this}speck(t,e,n=1){for(let s=0;s<e;s++){let r=ce(0,this.m),a=ce(0,this.m);for(let o=0;o<n;o++)this.set(r+o%2,a+(o>>1),It(t,pt(.85,1.15)))}return this}blob(t,e,n,s){for(let r=0;r<e;r++){let a=pt(0,this.S),o=pt(0,this.S),l=pt(n,s);for(let c=Math.floor(o-l);c<=o+l;c++)for(let h=Math.floor(a-l);h<=a+l;h++)(h-a)**2+(c-o)**2<=l*l&&this.set(h,c,It(t,pt(.88,1.12)))}return this}pebble(t,e,n,s){for(let r=Math.floor(e-n-1);r<=e+n+1;r++)for(let a=Math.floor(t-n-1);a<=t+n+1;a++){let o=a-t,l=r-e,c=Math.hypot(o/n,l/(n*.8));c<=1?this.set(a,r,It(s,1.08-(o+l)/(n*4)+pt(-.04,.04))):c<=1.3&&o+l>0&&this.shade(a,r,.78)}}};function du(i){let t=mulberry32(i),e={};return(n,s,r,a=r)=>{let o=r+"x"+a,l=e[o];if(!l){l=new Float32Array(r*a);for(let w=0;w<l.length;w++)l[w]=t();e[o]=l}let c=n/32*r,h=s/32*a,u=Math.floor(c),f=Math.floor(h),d=c-u,g=h-f,v=d*d*(3-2*d),p=g*g*(3-2*g),m=(w,x)=>l[(x%a+a)%a*r+(w%r+r)%r],y=m(u,f),S=m(u+1,f),_=m(u,f+1),A=m(u+1,f+1);return y+(S-y)*v+(_-y)*p+(y-S-_+A)*v*p}}var Zs=du(11),es=du(23),Js=du(37);function Oe(i,t,e,n=4,s=n,r=4){let a=0,o=.5,l=0;for(let c=0;c<r&&n<=32&&s<=32;c++)a+=i(t,e,n,s)*o,l+=o,o*=.5,n*=2,s*=2;return a/l}function Oy(i,t){let e=mulberry32(i),n=[];for(let s=0;s<t;s++)for(let r=0;r<t;r++)n.push([(r+.15+e()*.7)*32/t,(s+.15+e()*.7)*32/t,e()]);return(s,r)=>{let a=1e9,o=1e9,l=0;for(let c of n)for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++){let f=s+.5-(c[0]+u*32),d=r+.5-(c[1]+h*32),g=Math.sqrt(f*f+d*d);g<a?(o=a,a=g,l=c[2]):g<o&&(o=g)}return[a,o,l]}}var mt={dirt:G("#7a4f30"),dirtD:G("#553420"),dirtL:G("#946440"),grass:G("#5fa83a"),grassL:G("#8ccc52"),grassD:G("#3a7628"),stone:G("#80838d"),stoneD:G("#585b65"),stoneL:G("#a2a5ae"),bark:G("#6b4428"),barkD:G("#3e2614"),barkL:G("#8e5e36"),ring:G("#c09060"),ringD:G("#8a6038"),leaf:G("#3f8a2e"),leafL:G("#66b444"),leafD:G("#245a1c"),plank:G("#b07a45"),plankD:G("#7a4c28"),plankL:G("#c8935a"),rot:G("#6e5a46"),rotD:G("#4e3e30"),amber:G("#f0982c"),amberL:G("#ffd070"),iron:G("#c8a088"),crystal:G("#7fe0ff"),crystalL:G("#e0fbff"),snow:G("#eef4fa"),snowD:G("#c4d4e6"),mud:G("#4e3b2c"),deep:G("#3c3a4c"),deepD:G("#26242f"),sand:G("#dccb8e"),sandD:G("#bea86c"),birch:G("#e6e0d2"),birchD:G("#2a2622"),pine:G("#5a3c26"),pineleaf:G("#2b5e48"),birchleaf:G("#8cc04a"),autumn:G("#d8742a"),autumnR:G("#b8402a"),autumnY:G("#e8b040"),swamp:G("#4f7a3a"),bed:G("#1e1c26"),water:G("#3a78c0"),gravel:G("#7d7a78"),clay:G("#a88a76"),ice:G("#a8d8f0")},ei={};function oe(i,t){let e=new eo;t(e),ei[i]=e}function mi(i,t){let e=new eo(16);t(e);let n=new eo,s=32/16;for(let r=0;r<32;r++)for(let a=0;a<32;a++){let o=e.get(a/s|0,r/s|0);n.set(a,r,o,o[3])}ei[i]=n}oe("none",i=>i.clear());oe("dirt",i=>{i.each((t,e)=>{let n=Oe(Zs,t,e,4);return It(ye(mt.dirtD,mt.dirtL,Ys(.25,.8,n)),pt(.92,1.06))});for(let t=0;t<9;t++)i.pebble(pt(0,32),pt(0,32),pt(.9,1.8),ye(G("#8a7a6a"),mt.dirtL,qe()));i.speck(mt.dirtD,30),i.speck(G("#3a2414"),12)});var Qd=(i,t,e,n)=>{i.each((s,r)=>{let a=Oe(es,s,r,4);return It(ye(n,e,Ys(.2,.85,a)),pt(.93,1.05))});for(let s=0;s<70;s++){let r=ce(0,31),a=ce(0,31),o=ce(2,4),l=qe()<.6?e:t;for(let c=0;c<o;c++)i.set(r,a-c,It(l,1+c*.05+pt(-.05,.05)));i.shade(r,a+1,.8)}i.speck(n,30)};oe("grass_top",i=>Qd(i,mt.grass,mt.grassL,mt.grassD));oe("grass_side",i=>{i.d.set(ei.dirt.d);for(let t=0;t<32;t++){let e=6+Math.round(Oe(Js,t,0,8,1)*6)+(qe()<.18?ce(1,4):0);for(let n=0;n<e;n++)i.set(t,n,It(n>=e-1?mt.grassD:ye(mt.grassL,mt.grass,n/e),pt(.9,1.08)));i.shade(t,e,.72),i.shade(t,e+1,.86)}});var jd=(i,t,e,n,s,r,a=.9)=>{let o=Oy(t,e);i.each((l,c)=>{let[h,u,f]=o(l,c),d=u-h,g=ye(r,s,Ys(.15,.9,Oe(Zs,l+t,c,4)*.7+f*.3));return d<a?g=It(r,.72):d<a+1.2&&(g=It(g,.86)),It(g,pt(.95,1.04))});for(let l=0;l<32;l++)for(let c=0;c<32;c++){let h=o(c,l),u=o(c,l-1);h[2]!==u[2]&&h[1]-h[0]>a&&i.shade(c,l,1.14)}};oe("stone",i=>{jd(i,5,4,mt.stone,mt.stoneL,mt.stoneD),i.speck(mt.stoneD,20)});oe("deeprock",i=>{jd(i,9,3,mt.deep,G("#55536a"),mt.deepD,1.1),i.speck(G("#6a6884"),14)});oe("gravel",i=>{i.each((t,e)=>It(ye(G("#5a5654"),mt.gravel,Oe(es,t,e,8)),pt(.9,1.05)));for(let t=0;t<46;t++)i.pebble(pt(0,32),pt(0,32),pt(1.2,2.6),ye(G("#6a6664"),G("#aaa6a0"),qe()))});oe("amber",i=>{i.d.set(ei.stone.d);for(let t=0;t<5;t++){let e=pt(4,28),n=pt(4,28),s=pt(2,3.6);i.pebble(e,n,s,mt.amber),i.set(Math.round(e-s/3),Math.round(n-s/3),mt.amberL),i.set(Math.round(e-s/3)+1,Math.round(n-s/3),mt.amberL)}});oe("iron",i=>{i.d.set(ei.stone.d);for(let t=0;t<7;t++){let e=pt(3,29),n=pt(3,29);for(let s=0;s<3;s++)i.pebble(e+pt(-2,2),n+pt(-2,2),pt(1,1.8),ye(mt.iron,G("#e0b898"),qe()))}});oe("mud",i=>{i.each((t,e)=>{let n=Oe(Js,t,e,4);return It(ye(It(mt.mud,.7),It(mt.mud,1.15),n),pt(.94,1.05))});for(let t=0;t<6;t++){let e=pt(0,32),n=pt(0,32),s=pt(1.5,3);for(let r=n-s;r<=n+s;r++)for(let a=e-s;a<=e+s;a++)Math.hypot(a-e,(r-n)*1.6)<s&&i.set(Math.round(a),Math.round(r),It(G("#3a3028"),1+(r<n?.25:0)))}});oe("sand",i=>{i.each((t,e)=>{let n=Math.sin((e+Oe(Zs,t,e,4)*10)*Math.PI/4)*.5+.5;return It(ye(mt.sandD,mt.sand,.45+n*.55),pt(.95,1.04))}),i.speck(G("#f4e8b8"),30),i.speck(mt.sandD,24),i.speck(G("#a08860"),8)});oe("clay",i=>{i.each((t,e)=>{let n=Math.sin((e+Oe(es,t,e,4,2)*6)*.9)*.5+.5;return It(ye(It(mt.clay,.86),It(mt.clay,1.08),n),pt(.96,1.03))})});oe("snow",i=>{i.each((t,e)=>It(ye(mt.snowD,mt.snow,Ys(.15,.75,Oe(Zs,t,e,4))),pt(.98,1.02)));for(let t=0;t<18;t++)i.set(ce(0,31),ce(0,31),[255,255,255])});oe("snow_side",i=>{i.d.set(ei.dirt.d);for(let t=0;t<32;t++){let e=8+Math.round(Oe(es,t,0,8,1)*6)+(qe()<.12?ce(1,3):0);for(let n=0;n<e;n++)i.set(t,n,It(ye(mt.snow,mt.snowD,n/e*.6),pt(.97,1.02)));i.shade(t,e,.75)}});oe("ice",i=>{i.each((t,e)=>ye(It(mt.ice,.88),G("#d8f2ff"),$d(Oe(Js,t,e,2)*.8+(31-e)/32*.3)));for(let t=0;t<4;t++){let e=pt(0,32),n=pt(0,32),s=pt(0,Math.PI*2);for(let r=0;r<14;r++)i.set(Math.round(e),Math.round(n),[240,252,255]),e+=Math.cos(s+pt(-.5,.5)),n+=Math.sin(s+pt(-.5,.5))}});var pu=(i,t,e,n,s,r)=>{let a=[];for(let l=0;l<s;l++)a.push([(l+pt(.25,.75))*32/s,pt(.7,1.4),ce(1,2),pt(0,6.28),pt(1,2.6)]);let o=(l,c)=>{let h=1e9;for(let u of a){let f=u[0]+Math.sin(c/32*6.2832*u[2]+u[3])*u[4]*r,d=((l-f)%32+32)%32;d=Math.min(d,32-d)/u[1],d<h&&(h=d)}return h};i.each((l,c)=>{let h=o(l+.5,c+.5);if(h<1)return It(n,pt(.78,1));let u=Oe(Zs,l,c,4,2,3);return It(ye(ye(t,n,.4),ye(t,e,u),Ys(1,3.2,h)),pt(.92,1.06))});for(let l=0;l<32;l++)for(let c=0;c<32;c++)o(c+.5,l+.5)>=1&&o(c-.5,l+.5)<1&&i.shade(c,l,1.2);for(let l=0;l<s*2;l++){let c=ce(0,31),h=ce(0,31),u=ce(2,3);for(let f=0;f<u;f++)i.set(c+f,h,It(n,.9))}};oe("oak_side",i=>{pu(i,mt.bark,mt.barkL,mt.barkD,6,1)});oe("pine_side",i=>{pu(i,mt.pine,G("#80583a"),G("#33200f"),4,.6);for(let t=0;t<10;t++){let e=ce(0,31),n=ce(0,31);i.set(e,n,G("#a0703f"))}});var By=(i,t,e,n)=>{i.each((s,r)=>{let a=Math.hypot(s-15.5,r-15.5);if(a>14.2)return It(n,pt(.8,1.1));let o=a+Oe(es,s,r,4)*2.2;return It(Math.sin(o*1.5)>.55?e:t,pt(.95,1.04)*(1-a/80))});for(let s=0;s<3;s++){let r=pt(0,6.28);for(let a=2;a<12;a++)i.set(Math.round(15.5+Math.cos(r)*a),Math.round(15.5+Math.sin(r)*a),It(e,.8))}};oe("oak_top",i=>By(i,mt.ring,mt.ringD,mt.bark));oe("birch_side",i=>{i.each((t,e)=>It(ye(G("#cdc6b6"),mt.birch,Oe(Js,t,e,4,8)),pt(.97,1.03)));for(let t=0;t<22;t++){let e=ce(0,31),n=ce(0,31),s=ce(2,6),r=ye(mt.birchD,G("#5a5248"),qe());for(let a=0;a<s;a++)i.set(n+a,e,It(r,pt(.9,1.1))),i.shade(n+a,e+1,1.05);if(s>4&&qe()<.5)for(let a=1;a<s-1;a++)i.set(n+a,e-1,ye(r,mt.birch,.5))}for(let t=0;t<2;t++){let e=pt(0,32),n=pt(0,32);for(let s=0;s<6;s++)i.set(Math.round(e+pt(-2,2)),Math.round(n+pt(-1,1)),G("#3a342c"))}});oe("plank",i=>{i.each((t,e)=>{let n=e>>3,s=n*11,r=Oe(Zs,t+s,e,2,16,2),a=ye(mt.plankD,mt.plankL,Ys(.25,.85,r));return a=It(a,.92+n*37%5*.03),(e&7)===7?a=It(mt.plankD,.7):(e&7)===0&&(a=It(a,1.12)),It(a,pt(.97,1.03))});for(let t=0;t<4;t++){let e=t%2?9:25;for(let n=t*8;n<t*8+7;n++)i.set(e,n,It(mt.plankD,.75)),i.shade(e+1,n,1.12);i.set(e-4,t*8+3,G("#4a3a30")),i.set(e+4,t*8+3,G("#4a3a30"))}});oe("rot_side",i=>{pu(i,mt.rot,G("#867058"),mt.rotD,5,1.3);for(let t=0;t<5;t++)i.pebble(pt(0,32),pt(0,32),pt(1.2,2.2),G("#9a8a62"));for(let t=0;t<10;t++){let e=ce(0,31),n=ce(0,31);i.set(e,n,G("#20160e")),i.set(e+1,n,G("#20160e")),i.shade(e,n+1,.8)}});oe("swamp_top",i=>{Qd(i,mt.swamp,G("#6e9a4a"),G("#33522a")),i.blob(G("#3a3a22"),4,1,2.2)});oe("swamp_side",i=>{i.d.set(ei.mud.d);for(let t=0;t<32;t++){let e=4+Math.round(Oe(Js,t,3,8,1)*8);for(let n=0;n<e;n++)i.set(t,n,It(ye(G("#6e9a4a"),mt.swamp,n/e),pt(.88,1.08)));i.shade(t,e,.75)}});var mu=(i,t,e,n,s=.4)=>r=>{r.clear(),r.each((a,o)=>{let l=Oe(es,a,o,8,8,3)*.75+qe()*.25;if(l<s)return null;let c=l<s+.1?It(e,.8):l<s+.22?e:l>.7?t:i;return n&&qe()<.06&&(c=n),It(c,pt(.85,1.08))});for(let a=0;a<60;a++){let o=ce(0,31),l=ce(0,31);r.get(o,l)[3]>0&&(r.set(o,l,It(t,pt(1,1.15))),r.set(o+1,l,It(t,.95)),r.shade(o,l+1,.7),r.shade(o+1,l+1,.7))}};oe("leaves",mu(mt.leaf,mt.leafL,mt.leafD));oe("pineleaf",i=>{i.clear();for(let t=0;t<150;t++){let e=pt(0,32),n=pt(0,32),s=qe()<.5?1:-1,r=ce(3,6),a=qe()<.3?It(mt.pineleaf,.65):qe()<.2?G("#3f7a5c"):mt.pineleaf;for(let o=0;o<r;o++)i.set(Math.round(e),Math.round(n),It(a,pt(.88,1.12))),e+=s*.7,n+=.7}});oe("birchleaf",mu(mt.birchleaf,G("#b6e070"),G("#5e9030")));oe("autumnleaf",mu(mt.autumn,mt.autumnY,mt.autumnR,G("#f0d060")));oe("water",i=>{i.each((t,e)=>{let n=Oe(Js,t,e,4),s=Math.sin((t+e*.5+n*12)*.4)*.5+.5;return[...ye(G("#1f5a8c"),G("#4a92c4"),s*.5+n*.3),.72]})});oe("nest_side",i=>{i.d.set(ei.plank.d);for(let t=8;t<24;t++)for(let e=8;e<24;e++){let n=Math.hypot(e-15.5,t-15.5);n<8?i.set(e,t,It(G("#24160c"),.8+n/30)):n<9&&i.shade(e,t,.75)}});mi("platform",i=>{i.clear();for(let t=0;t<16;t++)for(let e=0;e<16;e++)(t<4||t>6&&(e===2||e===13))&&i.set(e,t,It(t<4?mt.plank:mt.plankD,pt(.9,1.08)))});mi("rot_top",i=>{i.noise(mt.rot,.12,20),i.blob(mt.rotD,3,1,2.5)});mi("crystal",i=>{i.noise(mt.deep,.06);for(let t=0;t<5;t++){let e=ce(1,13),n=ce(1,12),s=ce(3,5);for(let r=0;r<s;r++)i.set(e,n+r,mt.crystal),i.set(e+1,n+r,It(mt.crystal,.8));i.set(e,n,mt.crystalL)}});mi("bedrock",i=>{i.noise(mt.bed,.25),i.blob(G("#0c0a12"),5,1,2.5)});mi("birch_top",i=>{for(let t=0;t<16;t++)for(let e=0;e<16;e++){let n=Math.hypot(e-7.5,t-7.5);i.set(e,t,n>7?mt.birch:It(Math.floor(n)%3===0?G("#c8b088"):G("#e0cca0"),pt(.95,1.05)))}});mi("pine_top",i=>{for(let t=0;t<16;t++)for(let e=0;e<16;e++){let n=Math.hypot(e-7.5,t-7.5);i.set(e,t,n>7?mt.pine:It(Math.floor(n)%2?G("#b08a5a"):G("#c8a070"),pt(.95,1.05)))}});mi("nest_top",i=>{i.noise(G("#b08a50"),.12);for(let t=0;t<16;t++)for(let e=0;e<16;e++){let n=Math.hypot(e-7.5,t-7.5);n<4.5?i.set(e,t,It(G("#3a2414"),pt(.8,1.1))):n<6&&i.set(e,t,G("#d8b878"))}});var is=i=>t=>{t.clear(),i(t)};mi("tallgrass",is(i=>{for(let t=0;t<9;t++){let e=ce(1,14),n=ce(6,14);for(let s=15;s>15-n;s--)i.set(e,s,It(s<15-n+3?mt.grassL:mt.grass,pt(.85,1.1))),qe()<.25&&(e+=qe()<.5?-1:1)}}));mi("fern",is(i=>{for(let t=0;t<3;t++){let e=4+t*4;for(let n=15;n>3;n--){i.set(e,n,mt.leafD);let s=Math.floor((15-n)/3);if(n%2===0)for(let r=1;r<=3-Math.abs(s-2);r++)i.set(e-r,n-1,mt.leaf),i.set(e+r,n-1,mt.leafL)}}}));mi("flower",is(i=>{let t=[G("#ff6a8a"),G("#ffe060"),G("#9a7aff"),G("#ffffff"),G("#ff8a3a")];for(let e=0;e<3;e++){let n=ce(3,12),s=ce(4,9),r=t[ce(0,t.length-1)];for(let a=15;a>s;a--)i.set(n,a,mt.grassD);i.set(n,s,It(r,.8)),i.set(n-1,s,r),i.set(n+1,s,r),i.set(n,s-1,r),i.set(n,s+1,r),i.set(n,s,G("#ffd040")),i.set(n+1,s+5,mt.grass)}}));mi("bush",is(i=>{for(let t=4;t<16;t++)for(let e=1;e<15;e++)Math.hypot((e-7.5)/7,(t-10)/6)<1&&qe()>.1&&i.set(e,t,It(qe()<.3?mt.leafD:mt.leaf,pt(.9,1.1)));for(let t=0;t<7;t++){let e=ce(3,12),n=ce(6,13);i.set(e,n,G("#d8304a")),i.set(e+1,n,G("#a0203a"))}}));mi("glowshroom",is(i=>{for(let t=0;t<3;t++){let e=3+t*4+ce(-1,1),n=ce(4,9);for(let r=15;r>15-n;r--)i.set(e,r,G("#cfe8ff"));let s=15-n;for(let r=-2;r<=2;r++)i.set(e+r,s,G("#5ac8ff"));for(let r=-1;r<=1;r++)i.set(e+r,s-1,G("#9ae4ff"))}}));mi("mushroom",is(i=>{for(let e=15;e>10;e--)i.set(8,e,G("#efe4d0")),i.set(7,e,G("#e0d4c0"));for(let e=-4;e<=3;e++)i.set(8+e,10,G("#c0302a")),Math.abs(e)<4&&i.set(8+e,9,G("#d8403a")),Math.abs(e)<3&&i.set(8+e,8,G("#e0504a"));i.set(6,9,[255,255,255]),i.set(9,8,[255,255,255])}));mi("heartroot",is(i=>{for(let t=2;t<16;t++){let e=8+Math.round(Math.sin(t*.7)*2);i.set(e,t,G("#8a2a3a"))}for(let[t,e]of[[6,6],[10,9],[7,12]])i.set(t,e,G("#ff4a5a")),i.set(t+1,e,G("#ff4a5a")),i.set(t,e+1,G("#d02a3a")),i.set(t+1,e+1,G("#ff8a9a"))}));mi("lootnest",is(i=>{for(let t=9;t<16;t++)for(let e=1;e<15;e++){let n=Math.abs(e-7.5)/7;t>9+n*3&&qe()>.1&&i.set(e,t,It(G("#b08a50"),pt(.7,1.2)))}i.set(6,9,G("#e8f0ff")),i.set(7,9,G("#e8f0ff")),i.set(9,9,G("#cfe4ff")),i.set(6,8,G("#ffffff")),i.set(9,8,G("#ffffff"))}));mi("torch",is(i=>{for(let t=6;t<16;t++)i.set(7,t,G("#8a5a33")),i.set(8,t,G("#6b4428"));i.set(7,5,G("#ffe9b0")),i.set(8,5,G("#ffd070")),i.set(7,4,G("#ffb040")),i.set(8,4,G("#ff8a2a")),i.set(7,3,G("#ff8a2a"))}));for(let i=0;i<4;i++)mi("crack"+i,t=>{t.clear();let e=mulberry32(77);for(let n=0;n<2+i*3;n++){let s=Math.floor(e()*16),r=Math.floor(e()*16);for(let a=0;a<3+i*2;a++)t.set(s,r,[10,6,4],.75),s+=Math.floor(e()*3)-1,r+=Math.floor(e()*3)-1}});function tp(i,t,e,n,s,r,a,o){i.each((l,c)=>{let h=Math.floor(c/e),u=h%2*(t>>1),f=Math.floor((l+u)/t),d=(l+u)%t,g=c%e;if(d===t-1||g===e-1)return It(a,pt(.9,1.06));let v=.9+(f*73+h*151)%7/7*.2,p=ye(r,s,Ys(.25,.8,Oe(es,l,c,4))*o+(1-o)*.5);return p=It(p,v*pt(.95,1.05)),d===0||g===0?p=It(p,1.12):(d===t-2||g===e-2)&&(p=It(p,.86)),p})}oe("brick",i=>tp(i,16,8,G("#a2482e"),G("#c46848"),G("#7e3422"),G("#cdbfa8"),.7));oe("stonebrick",i=>tp(i,16,16,mt.stone,mt.stoneL,mt.stoneD,G("#4a4a52"),.8));oe("mossbrick",i=>{i.d.set(ei.stonebrick.d),i.each((t,e)=>{let n=Oe(Js,t,e,4);if(n>.55)return It(ye(G("#3f6a2a"),G("#6a9a3a"),qe()),.8+n*.4)})});oe("smoothstone",i=>{i.each((t,e)=>It(ye(mt.stoneD,mt.stoneL,.45+Oe(Zs,t,e,2)*.25),pt(.97,1.03)));for(let t=0;t<32;t++)i.shade(t,0,1.15),i.shade(0,t,1.15),i.shade(t,31,.8),i.shade(31,t,.8)});oe("sandstone_top",i=>{i.each((t,e)=>It(ye(G("#c8b478"),G("#e4d49a"),Oe(es,t,e,4)),pt(.96,1.04)));for(let t=0;t<32;t++)i.shade(t,0,1.1),i.shade(t,31,.85),i.shade(0,t,1.1),i.shade(31,t,.85)});oe("sandstone",i=>{i.each((t,e)=>{let n=Math.floor(e/6);return It(ye(G("#bfa66a"),G("#e0cc90"),Oe(es,t,e,6,2)),(n%2?.94:1.03)*pt(.97,1.03))});for(let t=0;t<32;t++)i.shade(t,0,1.12),i.shade(t,31,.8)});var ep=(i,t,e)=>oe(i,n=>{n.d.set(ei.plank.d);for(let s=0;s<1024;s++){let r=(n.d[s*4]*.3+n.d[s*4+1]*.59+n.d[s*4+2]*.11)/200,a=ye(t,e,Math.min(1,r));n.d[s*4]=a[0],n.d[s*4+1]=a[1],n.d[s*4+2]=a[2]}});ep("darkplank",G("#2a1a10"),G("#6a4628"));ep("lightplank",G("#a08a60"),G("#f0e2bc"));oe("glass",i=>{let t=G("#cfeaf4");i.each(()=>[t[0],t[1],t[2],0]);for(let e=0;e<32;e++)for(let[n,s]of[[e,0],[e,31],[0,e],[31,e]])i.set(n,s,It(G("#d8eef6"),pt(.85,1)),1);for(let e=1;e<31;e++)for(let[n,s]of[[e,1],[1,e]])i.set(n,s,G("#9ab8c4"),1);for(let e=0;e<6;e++)i.set(5+e,9-e,G("#ffffff"),1),i.set(6+e,9-e,G("#eaf8ff"),1);for(let e=0;e<3;e++)i.set(9+e,14-e,G("#ffffff"),1)});oe("lantern",i=>{let t=G("#2e2c30"),e=G("#5a5660");i.each((n,s)=>{let r=Math.min(n,31-n),a=Math.min(s,31-s);if(r<3||a<3)return It(r<1||a<1?t:e,pt(.9,1.1));if(n===15||n===16||s===15||s===16)return It(t,pt(.9,1.1));let o=Math.hypot(n-15.5,s-15.5)/14;return It(ye(G("#fff2b0"),G("#f0a030"),o),pt(.95,1.05))})});oe("chest_top",i=>{i.d.set(ei.plank.d);for(let t=0;t<32;t++)for(let[e,n]of[[t,0],[t,1],[t,31],[t,30],[0,t],[1,t],[31,t],[30,t]])i.set(e,n,It(G("#4a2e18"),pt(.9,1.1)))});oe("chest_side",i=>{i.d.set(ei.plank.d);for(let t=0;t<32;t++)for(let[e,n]of[[t,0],[t,1],[t,31],[t,30],[0,t],[1,t],[31,t],[30,t],[t,11],[t,12]])i.set(e,n,It(G("#4a2e18"),pt(.9,1.1)));for(let t=9;t<17;t++)for(let e=13;e<19;e++)i.set(e,t,It(t<10||e===13?G("#f0d070"):G("#c89a30"),pt(.95,1.05)));i.set(15,13,G("#3a2410")),i.set(16,13,G("#3a2410")),i.set(15,14,G("#3a2410"))});var nn=Object.keys(ei),io={};nn.forEach(i=>{io[i]=ei[i].d.slice()});function ip(i,t){ei[i].d=t}var Rc={};nn.forEach((i,t)=>{Rc[i]=t});function Cc(){let i=nn.length,t=new Uint8Array(1024*4*i);return nn.forEach((e,n)=>{let s=ei[e].d,r=n*32*32*4;for(let a=0;a<1024;a++){let o=a%32,l=a/32|0,c=((31-l)*32+o)*4;t[r+a*4]=Math.max(0,Math.min(255,s[c])),t[r+a*4+1]=Math.max(0,Math.min(255,s[c+1])),t[r+a*4+2]=Math.max(0,Math.min(255,s[c+2])),t[r+a*4+3]=Math.round(s[c+3]*255)}}),{data:t,count:i}}var Vr=32/16;function np(i){let[t,e]=window.mkCanvas(16,16),n=e.createImageData(16,16),s=(o,l,c,h,u)=>{if(o<0||l<0||o>15||l>15||u<.5)return;let f=(l*16+o)*4;n.data[f]=c[0]*h,n.data[f+1]=c[1]*h,n.data[f+2]=c[2]*h,n.data[f+3]=255},r=ei[i[0]],a=ei[i[1]];if(i[0]===i[1]&&["tallgrass","flower","bush","glowshroom","heartroot","lootnest","torch","fern","mushroom","platform"].includes(i[0]))for(let o=0;o<16;o++)for(let l=0;l<16;l++){let c=r.get(l*Vr,o*Vr);s(l,o,c,1,c[3])}else{for(let o=0;o<16;o++)for(let l=0;l<16;l++){let c=r.get(l*Vr,o*Vr),h=Math.round(8+(l-o)*.5),u=Math.round(1+(l+o)*.25);s(h,u,c,1.05,c[3]||1),s(h-1,u,c,1.05,c[3]||1)}for(let o=0;o<16;o++)for(let l=0;l<16;l++){let c=a.get(l*Vr,o*Vr),h=Math.round(5+l*.25+o*.5),u=Math.round(l*.5);s(u,h,c,.78,c[3]||1);let f=Math.round(8+l*.5),d=Math.round(9-l*.25+o*.5-.5*0);s(f,Math.round(d-0),c,.6,c[3]||1)}}return e.putImageData(n,0,0),t}function no(i){let t=ei[i],[e,n]=window.mkCanvas(32,32),s=n.createImageData(32,32);for(let r=0;r<1024;r++)s.data[r*4]=t.d[r*4],s.data[r*4+1]=t.d[r*4+1],s.data[r*4+2]=t.d[r*4+2],s.data[r*4+3]=t.d[r*4+3]*255;return n.putImageData(s,0,0),e}var zy=[.42,.62,.8,1],Hy=[.82,.82,1,.55,.7,.7],Vy=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],so=class{constructor(){this.p=[],this.uv=[],this.l=[],this.s=[],this.i=[],this.n=0}quad(t,e,n,s,r){let a=this.n;for(let o=0;o<4;o++)this.p.push(t[o][0],t[o][1],t[o][2]),this.uv.push(e[o][0],e[o][1]),this.l.push(n[o][0],n[o][1],n[o][2],n[o][3]),this.s.push(s[0],s[1]);r?this.i.push(a+1,a+2,a+3,a+1,a+3,a):this.i.push(a,a+1,a+2,a,a+2,a+3),this.n+=4}out(){return this.n?{pos:(()=>{let t=this.p.length/3,e=new Int16Array(t*4);for(let n=0;n<t;n++)e[n*4]=Math.round(this.p[n*3]*64),e[n*4+1]=Math.round(this.p[n*3+1]*64),e[n*4+2]=Math.round(this.p[n*3+2]*64);return e})(),uv:Uint8Array.from(this.uv,t=>Math.round(t*255)),aL:Uint8Array.from(this.l,(t,e)=>(e&3)===0?t:Math.round(t*255)),aS:Uint8Array.from(this.s,(t,e)=>(e&1)===0?Math.round(t*255):t),idx:this.n>65535?new Uint32Array(this.i):new Uint16Array(this.i)}:null}};function Gr(i,t,e){return W.light(i,t,e)}function rp(i,t,e){let n=W.b,s=i*qt,r=t*qt,a=e*qt,o=new so,l=new so,c=new so,h=(y,S,_)=>W.get(y,S,_),u=[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],f=[[0,0],[0,0],[0,0],[0,0]],d=[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],g=[0,0,0],v=[0,0,0],p=[0,0,0],m=[0,0,0];for(let y=a;y<a+qt;y++)for(let S=s;S<s+qt;S++){let _=(y*ft+S)*Wt;for(let A=r;A<r+qt;A++){let w=n[_+A];if(!w)continue;let x=je[w];if(x===3||x===4){let H=Gr(S,A,y),D=(H>>4)/15,q=(H&15)/15,J=Rc[qs[w][0]],X=sp(S,A,y),at=x===4?0:(X-.5)*.3,K=x===4?0:(sp(y,S,A)-.5)*.3,tt=x===4?.32:.48,rt=w===TALLGRASS||w===34?.85+X*.3:x===4?.8:1,$t=(w===TALLGRASS||w===34||w===31||w===BUSH?1:0)+(Sc[w]?2:0),Q=S+.5+at,yt=y+.5+K;for(let Rt=0;Rt<2;Rt++){let Ot=tt,wt=Rt?-tt:tt;u[0]=[Q-Ot,A,yt-wt],u[1]=[Q+Ot,A,yt+wt],u[2]=[Q+Ot,A+rt,yt+wt],u[3]=[Q-Ot,A+rt,yt-wt],f[0]=[0,0],f[1]=[1,0],f[2]=[1,1],f[3]=[0,1];for(let Bt=0;Bt<4;Bt++)d[Bt]=[J,D,q,Bt<2?.8:1];l.quad(u,f,d,[.92,$t],!1)}continue}let M=x===5,L=x===7,I=x===2||L,P=x===6,O=M?c:I?l:o;for(let H=0;H<6;H++){let D=Vy[H],q=S+D[0],J=A+D[1],X=y+D[2],at=h(q,J,X);if(M){if(at===28||ti[at])continue}else if(I){if(ti[at]||at===w)continue}else if(P){if(ti[at]&&H!==3)continue}else if(ti[at])continue;let K=H>>1,tt=H&1?-1:1,rt=(K+1)%3,Lt=(K+2)%3;p[0]=p[1]=p[2]=0,m[0]=m[1]=m[2]=0,p[rt]=1,m[Lt]=1;let $t=qs[w][K===1?tt>0?0:2:1],Q=Rc[$t],yt=tt>0?[[0,0],[1,0],[1,1],[0,1]]:[[0,0],[0,1],[1,1],[1,0]],Rt=0,Ot=0;for(let Bt=0;Bt<4;Bt++){let ke=yt[Bt][0],Yt=yt[Bt][1];g[0]=S,g[1]=A,g[2]=y,g[K]+=tt>0?1:0,g[rt]+=ke,g[Lt]+=Yt;let pe=g[1];M&&H===2&&(pe-=.12),P&&(K===1?pe=tt>0?A+1:A+.78:pe=g[1]===A?A+.78:A+1),u[Bt]=[g[0],pe,g[2]];let ge,ne,Xe=g[0]-S,Be=g[1]-A,ni=g[2]-y;K===1?(ge=Xe,ne=ni):K===0?(ge=tt>0?1-ni:ni,ne=Be):(ge=tt>0?Xe:1-Xe,ne=Be),P&&K!==1&&(ne=ne*.22+.78),f[Bt]=[ge,ne],v[0]=q,v[1]=J,v[2]=X;let Se=ke?1:-1,fi=Yt?1:-1,ze=v[0]+p[0]*Se,gi=v[1]+p[1]*Se,xi=v[2]+p[2]*Se,Ti=v[0]+m[0]*fi,U=v[1]+m[1]*fi,Ei=v[2]+m[2]*fi,be=ze+m[0]*fi,we=gi+m[1]*fi,Mt=xi+m[2]*fi,Le=ti[h(ze,gi,xi)],Gt=ti[h(Ti,U,Ei)],Qt=Le&&Gt?1:ti[h(be,we,Mt)],C=Le&&Gt?0:3-Le-Gt-Qt,b=0,B=0,ot=0,st=Gr(q,J,X);if(b+=st>>4,B+=st&15,ot++,!Le){let ht=Gr(ze,gi,xi);b+=ht>>4,B+=ht&15,ot++}if(!Gt){let ht=Gr(Ti,U,Ei);b+=ht>>4,B+=ht&15,ot++}if(!Qt){let ht=Gr(be,we,Mt);b+=ht>>4,B+=ht&15,ot++}if(I||M){let ht=Gr(S,A,y);b=Math.max(b/ot,ht>>4)*ot}d[Bt]=[Q,b/ot/15,B/ot/15,M?1:zy[C]],Bt===0||Bt===2?Rt+=C:Ot+=C}let wt=(I&&!L?4:0)+(Sc[w]?2:0);O.quad(u,f,d,[Hy[H],wt],Rt<Ot)}}}return{op:o.out(),cut:l.out(),wat:c.out()}}function sp(i,t,e){let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,1440662683)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}var Dn={x:0,y:1,z:0,on:0},Gy=new Pe(1,1,1),Wr=class{constructor(){this.root=new dn,this.mats=[],this.p={},this.light=1}mat(t,e){let n=new Ui({color:t});return n.userData.base=new Ct(t),e&&(n.emissive=new Ct(t),n.userData.glow=!0),this.mats.push(n),n}box(t,e,n,s,r,a,o,l,c,h){let u=new Me(Gy,typeof r=="object"?r:this.mat(r,h));return u.scale.set(e,n,s),u.position.set(a,o,l),u.castShadow=!1,(t||this.root).add(u),c&&(this.p[c]=u),u}pivot(t,e,n,s,r){let a=new dn;return a.position.set(e,n,s),(t||this.root).add(a),r&&(this.p[r]=a),a}shade(t,e,n,s){let r=W.light(Math.floor(t),Math.floor(e),Math.floor(n)),a=Math.pow((r>>4)/15,1.5),o=Math.pow((r&15)/15,1.4);if(Dn.on>.01&&a>.3){if(!(this._st=(this._st||0)+1)||this._st%6===1||this._sun===void 0){let c=W.raycast(t,e+.05,n,Dn.x,Dn.y,Dn.z,40,h=>h!==0&&h!==28&&(Fe[h]||je[h]===2));this._sunT=c?0:1}this._sun=this._sun===void 0?this._sunT:this._sun+(this._sunT-this._sun)*.15,a*=1-Dn.on*.35*(1-this._sun)}let l=Math.max(.16,Math.pow(a,.75)*1.05);for(let c of this.mats)c.userData.glow||(c.color.copy(c.userData.base).multiplyScalar(l),c.emissive.copy(c.userData.base).multiplyScalar(o*.75+(s||0)),c.emissive.r*=1.3,c.emissive.b*=.7)}setFlash(t){for(let e of this.mats)e.userData.glow||e.emissive.setRGB(t,t*.3,t*.3)}dispose(){for(let t of this.mats)t.dispose()}};function Xr(i,t){let e=new Wr,n=i||"#1c1a22",s="#f4f1e8",r="#d33a2c",a=e.mat(n),o=e.mat(s),l=e.mat(r),c=e.mat("#6b6b70"),h=e.mat(t||"#5a5560"),u=e.pivot(null,0,.18,0,"body");e.box(u,.26,.26,.44,a,0,.1,0),e.box(u,.22,.16,.34,e.mat("#e9dcc0"),0,.02,.04),e.box(u,.1,.08,.1,l,0,-.01,-.2),e.box(u,.27,.07,.16,o,0,.2,.05);let f=e.pivot(u,0,.26,.2,"head");e.box(f,.22,.2,.22,a,0,.04,.02),e.box(f,.23,.1,.14,o,0,0,.05),e.box(f,.24,.035,.18,a,0,-.04,.03),e.box(f,.14,.08,.08,l,0,.1,-.08);let d=e.mat("#0b0a10",!1);e.box(f,.235,.05,.05,d,0,.06,.07),e.box(f,.24,.02,.02,e.mat("#d8d8d8"),0,.075,.085);let g=e.box(f,.06,.06,.2,h,0,.03,.22,"beak");e.box(f,.04,.04,.06,h,0,.02,.34);for(let p of[-1,1]){let m=e.pivot(u,.13*p,.18,.08,p<0?"wingL":"wingR"),y=e.box(m,.04,.16,.38,a,.02*p,-.04,-.12);e.box(m,.045,.03,.3,o,.02*p,-.02,-.12),e.box(m,.045,.03,.26,o,.02*p,-.08,-.15),y.userData.s=p}let v=e.pivot(u,0,.08,-.2,"tail");e.box(v,.16,.04,.26,a,0,0,-.12);for(let p of[-1,1]){let m=e.pivot(null,.07*p,.16,.02,p<0?"legL":"legR");e.box(m,.035,.16,.035,c,0,-.08,0),e.box(m,.05,.02,.09,c,0,-.16,.03)}return e.beakMat=h,e.p.beakMesh=g,e}function ap(){let i=new Wr,t=i.mat("#5d7ea8"),e=i.mat("#f2efe6"),n=i.mat("#d98a3a"),s=i.mat("#141018"),r=i.pivot(null,0,.16,0,"body");i.box(r,.26,.22,.38,t,0,.08,0),i.box(r,.22,.14,.3,n,0,0,.03);let a=i.pivot(r,0,.2,.17,"head");i.box(a,.22,.18,.2,t,0,.03,.02),i.box(a,.23,.08,.14,e,0,-.03,.05),i.box(a,.235,.035,.2,s,0,.04,.04),i.box(a,.05,.05,.2,i.mat("#3a3a3a"),0,.02,.2),i.box(r,.06,.12,.12,i.mat("#8a5a33"),.15,.04,0);for(let o of[-1,1]){let l=i.pivot(null,.07*o,.13,.02,o<0?"legL":"legR");i.box(l,.035,.13,.035,i.mat("#6b5a4a"),0,-.065,0)}return i}function op(i){let t=new Wr;if(i==="beetle"||i==="minibeetle"||i==="goldbeetle"){let e=i==="minibeetle"?.7:1,n=i==="goldbeetle"?t.mat("#ffd040",!0):t.mat(i==="minibeetle"?"#8a6a40":"#5a3a22"),s=t.mat(i==="goldbeetle"?"#b08a20":"#2a1a10"),r=t.pivot(null,0,.18*e,0,"body");r.scale.setScalar(e),t.box(r,.42,.22,.5,n,0,0,-.02),t.box(r,.02,.23,.5,s,0,.005,-.02),t.box(r,.3,.16,.16,s,0,-.02,.3),t.box(r,.04,.04,.14,s,.08,.02,.42),t.box(r,.04,.04,.14,s,-.08,.02,.42);for(let a=0;a<3;a++)for(let o of[-1,1]){let l=t.pivot(r,.2*o,-.08,-.15+a*.15,"leg"+a+o);t.box(l,.16,.03,.03,s,.08*o,-.04,0)}}else if(i==="wasp"){let e=t.mat("#f2c230"),n=t.mat("#1c1a22"),s=t.pivot(null,0,.2,0,"body");t.box(s,.16,.16,.2,n,0,0,.12),t.box(s,.2,.2,.3,e,0,-.02,-.12),t.box(s,.21,.05,.31,n,0,-.02,-.1),t.box(s,.21,.05,.31,n,0,.06,-.14),t.box(s,.04,.04,.1,n,0,-.06,-.3);for(let r of[-1,1]){let a=t.pivot(s,.08*r,.1,.06,r<0?"wingL":"wingR"),o=t.mat("#e8f4ff");o.transparent=!0,o.opacity=.55,t.box(a,.3,.02,.14,o,.15*r,0,0)}t.box(s,.17,.05,.05,t.mat("#ff3a2a",!0),0,.03,.2)}else if(i==="bat"){let e=t.mat("#4a3a52"),n=t.mat("#6b5878"),s=t.pivot(null,0,.2,0,"body");t.box(s,.2,.24,.2,e,0,0,0),t.box(s,.05,.08,.04,e,.06,.15,.02),t.box(s,.05,.08,.04,e,-.06,.15,.02),t.box(s,.04,.04,.02,t.mat("#ff5a4a",!0),.05,.05,.1),t.box(s,.04,.04,.02,t.mat("#ff5a4a",!0),-.05,.05,.1);for(let r of[-1,1]){let a=t.pivot(s,.1*r,.05,0,r<0?"wingL":"wingR");t.box(a,.4,.02,.24,n,.2*r,0,0)}}else if(i==="snake"){let e=t.mat("#5a9a3a"),n=t.mat("#3a6a2a");for(let s=0;s<6;s++){let r=t.pivot(null,0,.07,.3-s*.16,"seg"+s);t.box(r,.14-s*.012,.12-s*.01,.17,s%2?n:e,0,0,0)}t.box(t.p.seg0,.04,.03,.02,t.mat("#ffd040",!0),.05,.04,.08),t.box(t.p.seg0,.04,.03,.02,t.mat("#ffd040",!0),-.05,.04,.08)}else if(i==="marten"){let e=t.mat("#6b4428"),n=t.mat("#e8c890"),s=t.mat("#1c1a22"),r=t.pivot(null,0,.25,0,"body");t.box(r,.28,.24,.7,e,0,0,0),t.box(r,.22,.12,.2,n,0,-.04,.28);let a=t.pivot(r,0,.08,.42,"head");t.box(a,.24,.2,.26,e,0,0,0),t.box(a,.12,.1,.1,s,0,-.02,.15),t.box(a,.04,.04,.02,t.mat("#ffe060",!0),.07,.04,.13),t.box(a,.04,.04,.02,t.mat("#ffe060",!0),-.07,.04,.13),t.box(r,.12,.12,.4,e,0,.05,-.5);for(let o=0;o<4;o++){let l=t.pivot(r,o%2?.1:-.1,-.12,o<2?.22:-.22,"leg"+o);t.box(l,.08,.2,.08,s,0,-.1,0)}}else if(i==="spider"){let e=t.mat("#2a2030"),n=t.mat("#9a6bd0"),s=t.pivot(null,0,.25,0,"body");t.box(s,.42,.3,.46,e,0,0,-.1),t.box(s,.3,.24,.26,e,0,-.02,.24),t.box(s,.2,.05,.2,n,0,.16,-.1);for(let r of[-1,1])t.box(s,.05,.05,.02,t.mat("#ff3a6a",!0),.06*r,.04,.38);for(let r=0;r<4;r++)for(let a of[-1,1]){let o=t.pivot(s,.18*a,0,.2-r*.14,"leg"+r+a);t.box(o,.42,.04,.04,e,.2*a,.06,0),o.rotation.z=-.5*a}}else if(i==="hawklet"){let e=t.mat("#7d8794"),n=t.mat("#e0dcd4"),s=t.mat("#ffb000",!0),r=t.pivot(null,0,.25,0,"body");t.box(r,.26,.24,.5,e,0,0,0),t.box(r,.22,.14,.36,n,0,-.06,.02);let a=t.pivot(r,0,.12,.26,"head");t.box(a,.2,.18,.2,e,0,0,0),t.box(a,.06,.06,.1,t.mat("#3a3a3a"),0,-.02,.13),t.box(a,.21,.04,.04,s,0,.03,.08);for(let o of[-1,1]){let l=t.pivot(r,.13*o,.06,0,o<0?"wingL":"wingR");t.box(l,.55,.03,.3,e,.27*o,0,0)}t.box(r,.16,.03,.3,e,0,.03,-.38)}return t}function lp(i){let t=new Wr;if(i==="queen"){let e=t.mat("#4a2a14"),n=t.mat("#1e120c"),s=t.mat("#ffd040",!0),r=t.pivot(null,0,.9,0,"body");t.box(r,1.8,1.1,2.4,e,0,0,-.2),t.box(r,.06,1.12,2.4,n,0,.01,-.2),t.box(r,1.3,.8,.9,n,0,-.1,1.3),t.box(r,.12,.12,.8,n,.35,.1,1.9),t.box(r,.12,.12,.8,n,-.35,.1,1.9);for(let a=0;a<5;a++)t.box(r,.16,.3,.16,s,-.4+a*.2,.45,1.3);for(let a of[-1,1])t.box(r,.18,.14,.04,t.mat("#ff3a2a",!0),.35*a,.05,1.76);for(let a=0;a<3;a++)for(let o of[-1,1]){let l=t.pivot(r,.9*o,-.35,-.7+a*.7,"leg"+a+o);t.box(l,.9,.12,.12,n,.4*o,-.25,0),l.rotation.z=-.5*o}}else if(i==="owl"){let e=t.mat("#8a6a48"),n=t.mat("#c9b08a"),s=t.mat("#2a1e16"),r=t.mat("#ff9a20",!0),a=t.pivot(null,0,1,0,"body");t.box(a,1.3,1.6,1.1,e,0,0,0),t.box(a,1,1.1,.2,n,0,-.15,.5);let o=t.pivot(a,0,1.05,.05,"head");t.box(o,1.2,.9,1,e,0,0,0);for(let l of[-1,1])t.box(o,.36,.36,.06,n,.28*l,0,.5),t.box(o,.2,.2,.06,r,.28*l,0,.53),t.box(o,.08,.1,.06,s,.28*l,0,.56),t.box(o,.14,.3,.14,e,.45*l,.55,0);t.box(o,.12,.2,.14,t.mat("#3a3a3a"),0,-.2,.56);for(let l of[-1,1]){let c=t.pivot(a,.65*l,.4,0,l<0?"wingL":"wingR");t.box(c,1.4,.12,.9,e,.7*l,0,0),t.box(c,1.2,.13,.3,n,.7*l,0,-.3)}}else if(i==="worm"){let e=t.mat("#c87a6a"),n=t.mat("#a05a4a");for(let s=0;s<14;s++){let r=new dn;t.root.add(r),t.p["seg"+s]=r;let a=s===0?1.4:1.25-s*.04;if(t.box(r,a,a,a,s%2?n:e,0,0,0),s===0){for(let o of[-1,1])t.box(r,.18,.18,.05,t.mat("#ffe060",!0),.35*o,.25,.71);t.box(r,.9,.3,.06,t.mat("#2a0a0a"),0,-.25,.71);for(let o=0;o<4;o++)t.box(r,.08,.14,.06,t.mat("#f4f1e8"),-.3+o*.2,-.12,.73)}}}else if(i==="hawk"){let e=t.mat("#5a6370"),n=t.mat("#e0dcd4"),s=t.mat("#ffb000",!0),r=t.mat("#ffd040",!0),a=t.pivot(null,0,1,0,"body");t.box(a,1,.9,1.9,e,0,0,0),t.box(a,.85,.55,1.3,n,0,-.25,.1);for(let l=0;l<4;l++)t.box(a,.86,.06,.1,t.mat("#8a7a6a"),0,-.25,-.3+l*.25);let o=t.pivot(a,0,.45,1,"head");t.box(o,.8,.7,.8,e,0,0,0),t.box(o,.25,.25,.4,t.mat("#3a3a3a"),0,-.1,.5),t.box(o,.82,.12,.12,s,0,.12,.35);for(let l=0;l<3;l++)t.box(o,.14,.22,.14,r,-.22+l*.22,.45,0);for(let l of[-1,1]){let c=t.pivot(a,.5*l,.25,0,l<0?"wingL":"wingR");t.box(c,2.4,.1,1.1,e,1.2*l,0,0);for(let h=0;h<4;h++)t.box(c,.5,.11,.18,n,(1.8+h*.05)*l,0,-.35+h*.25)}t.box(a,.6,.08,1,e,0,.1,-1.3)}return t}var Wy={uniforms:{tDiffuse:{value:null},uVig:{value:.32},uWarm:{value:0},uHurt:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uVig; uniform float uWarm; uniform float uHurt; varying vec2 vUv;
  void main() {
    vec4 c = texture2D(tDiffuse, vUv);
    vec2 d = vUv - 0.5; float v = 1.0 - dot(d, d) * 2.2;
    c.rgb *= mix(1.0, clamp(v, 0.0, 1.0), uVig);
    float l = dot(c.rgb, vec3(0.299, 0.587, 0.114));
    c.rgb = mix(vec3(l), c.rgb, 1.08);                       // etwas kr\xE4ftigere Farben
    c.rgb *= vec3(1.0 + uWarm * 0.06, 1.0, 1.0 - uWarm * 0.06); // warmes Abendlicht
    c.rgb = mix(c.rgb, c.rgb * vec3(1.4, 0.45, 0.4), uHurt * (1.0 - v) * 1.4);
    gl_FragColor = c;
  }`},Xy={uniforms:{tDiffuse:{value:null},uRes:{value:new zt(1,1)},uTime:{value:0},uSat:{value:1},uCon:{value:1},uBri:{value:1},uGamma:{value:1},uTint:{value:new F(1,1,1)},uLift:{value:new F(0,0,0)},uPoster:{value:0},uGrain:{value:0},uChroma:{value:0},uPixel:{value:0},uEdge:{value:0},uScan:{value:0},uSepia:{value:0},uSharp:{value:0},uLetter:{value:0},uMode:{value:0},uWaveUV:{value:0},uFade:{value:0},uVig:{value:0},uSplit:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uTime;
  uniform float uSat, uCon, uBri, uGamma, uPoster, uGrain, uChroma, uPixel, uEdge, uScan, uSepia, uSharp, uLetter, uMode, uWaveUV, uFade, uVig, uSplit;
  uniform vec3 uTint, uLift; varying vec2 vUv;
  const vec3 LW = vec3(0.299, 0.587, 0.114);
  float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  vec3 samp(vec2 uv) { return texture2D(tDiffuse, uv).rgb; }
  void main() {
    vec2 uv = vUv;
    if (uWaveUV > 0.0) uv += vec2(sin(uv.y * 28.0 + uTime * 2.0), cos(uv.x * 22.0 + uTime * 1.7)) * 0.0025 * uWaveUV;
    if (uPixel > 1.0) { vec2 px = uPixel / uRes; uv = (floor(uv / px) + 0.5) * px; }
    vec3 c;
    if (uChroma > 0.0) { vec2 o = (uv - 0.5) * uChroma * 0.012; c = vec3(samp(uv + o).r, samp(uv).g, samp(uv - o).b); } else c = samp(uv);
    vec2 tx = 1.0 / uRes;
    if (uSharp > 0.0) { vec3 b = (samp(uv + vec2(tx.x, 0.0)) + samp(uv - vec2(tx.x, 0.0)) + samp(uv + vec2(0.0, tx.y)) + samp(uv - vec2(0.0, tx.y))) * 0.25; c += (c - b) * uSharp; }
    if (uEdge > 0.0) {
      float l0 = dot(c, LW), lx = dot(samp(uv + vec2(tx.x, 0.0)), LW), ly = dot(samp(uv + vec2(0.0, tx.y)), LW);
      c *= 1.0 - smoothstep(0.1, 0.28, abs(l0 - lx) + abs(l0 - ly)) * uEdge;
    }
    c *= uBri;
    c = (c - 0.5) * uCon + 0.5;
    float L = dot(c, LW);
    c = mix(vec3(L), c, uSat);
    if (uSplit > 0.0) c += mix(vec3(-0.04, 0.0, 0.06), vec3(0.06, 0.02, -0.05), smoothstep(0.2, 0.8, L)) * uSplit;
    c *= uTint;
    c += uLift * (1.0 - c);
    c = pow(max(c, 0.0), vec3(1.0 / uGamma));
    if (uSepia > 0.0) { vec3 sp = vec3(dot(c, vec3(0.393, 0.769, 0.189)), dot(c, vec3(0.349, 0.686, 0.168)), dot(c, vec3(0.272, 0.534, 0.131))); c = mix(c, sp, uSepia); }
    L = dot(c, LW);
    if (uMode > 0.5 && uMode < 1.5) { float t = clamp(L * 1.25, 0.0, 1.0); c = mix(mix(vec3(0.05, 0.0, 0.28), vec3(0.85, 0.1, 0.35), smoothstep(0.0, 0.45, t)), vec3(1.0, 0.92, 0.25), smoothstep(0.45, 1.0, t)); }
    else if (uMode > 1.5 && uMode < 2.5) { c = vec3(0.15, 1.0, 0.3) * (L * 1.7 + 0.04); }
    else if (uMode > 2.5) { c = vec3(L * 0.25, L * 0.55, L * 1.1) + vec3(0.0, 0.05, 0.12); }
    if (uPoster > 1.0) c = floor(c * uPoster + 0.5) / uPoster;
    if (uFade > 0.0) c = mix(c, vec3(0.32, 0.3, 0.27) + c * 0.62, uFade);
    vec2 d = vUv - 0.5;
    if (uVig > 0.0) c *= mix(1.0, clamp(1.0 - dot(d, d) * 2.4, 0.0, 1.0), uVig);
    if (uScan > 0.0) c *= 1.0 - uScan * 0.35 * (0.5 + 0.5 * sin(vUv.y * uRes.y * 1.5708));
    if (uGrain > 0.0) c += (hash(vUv * uRes + fract(uTime * 7.31) * 113.0) - 0.5) * uGrain * 0.22;
    if (uLetter > 0.0 && abs(vUv.y - 0.5) > 0.5 - uLetter) c = vec3(0.0);
    gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
  }`};var qy=`
in vec4 aL;
in vec2 aS;
uniform float uTime;
uniform float uWave;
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
    p.y += (sin(uTime * 1.6 + p.x * 0.9 + p.z * 0.6) * 0.04 + sin(uTime * 2.3 - p.z * 1.3) * 0.025) * step(0.5, fract(p0.y)) * uWave;
  #endif
  if (wind > 0.5) {
    float s = sin(uTime * 2.1 + p.x * 0.8 + p.z * 0.55) + sin(uTime * 3.3 + p.z * 1.1) * 0.4;
    p.x += s * 0.07 * uv.y * uWave; p.z += s * 0.05 * uv.y * uWave;
  }
  if (leaf > 0.5) {
    p.x += sin(uTime * 1.3 + p.y * 0.7 + p.z * 0.4) * 0.035 * uWave;
    p.z += cos(uTime * 1.1 + p.x * 0.6) * 0.03 * uWave;
  }
  vUv = uv; vLayer = aL.x; vSky = aL.y * (1.0 / 255.0); vBlk = aL.z * (1.0 / 255.0); vAO = aL.w * (1.0 / 255.0); vShade = aS.x * (1.0 / 255.0); vFlags = fl;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vDist = length(mv.xyz);
  vWPos = (modelMatrix * vec4(p, 1.0)).xyz;
  gl_Position = projectionMatrix * mv;
}`,Ky=`
in vec4 aL;
out vec2 vUv; out float vLayer;
void main() { vUv = uv; vLayer = aL.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position * (1.0 / 64.0), 1.0); }`,Yy=`
precision highp sampler2DArray;
uniform sampler2DArray uTex;
in vec2 vUv; in float vLayer;
layout(location = 0) out vec4 fragColor;
void main() { if (texture(uTex, vec3(vUv, vLayer)).a < 0.5) discard; fragColor = vec4(1.0); }`,Zy=`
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
}`,Jy=`
out vec3 vDir;
void main() { vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`,$y=`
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
}`,Dt={renderer:null,scene:null,camera:null,composer:null,bloom:null,matOp:null,matCut:null,matWat:null,sky:null,clouds:null,sections:new Map,spiral:[],rd:112,uniforms:null,hemi:null,sun:null,buildBudget:3,init(i){let t=this.renderer=new vc({canvas:i,antialias:!1,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio,1)*(opts.res3||1)),t.setSize(innerWidth,innerHeight,!1),t.toneMapping=Bs,t.toneMappingExposure=1,t.outputColorSpace=He,this.scene=new Ps,this.camera=new Ci(opts.fov3||72,innerWidth/innerHeight,.05,900);let{data:e,count:n}=Cc(),s=new Ns(e,32,32,n);s.format=Xi,s.type=Si,s.magFilter=Ee,s.minFilter=Hs,s.generateMipmaps=!0,s.colorSpace=He,s.anisotropy=4,s.needsUpdate=!0,this.atlas=s,this.uniforms={uTex:{value:s},uTime:{value:0},uSkyCol:{value:new Ct(1,1,1)},uAmb:{value:new Ct(.1,.1,.12)},uTorch:{value:new Ct(1.3,.82,.45)},uFogCol:{value:new Ct(.6,.75,.9)},uFogFar:{value:100},uUnder:{value:0},uFlash:{value:0},uWave:{value:1},uShadowMap:{value:null},uShadowM:{value:new de},uShadowOn:{value:0},uSunDirW:{value:new F(0,1,0)}};let r=1024;this.shadowRT=new Ve(r,r,{depthBuffer:!0}),this.shadowRT.depthTexture=new gn(r,r,Wi),this.shadowRT.depthTexture.minFilter=this.shadowRT.depthTexture.magFilter=Ee,this.uniforms.uShadowMap.value=this.shadowRT.depthTexture,this.shadowCam=new Yn(-44,44,44,-44,.5,200),this.shadowCam.layers.set(1),this.depthMat=new We({glslVersion:Gs,vertexShader:Ky,fragmentShader:Yy,uniforms:{uTex:{value:s}},side:Ze}),this.shadowFrame=0;let a=(o,l)=>new We(Object.assign({glslVersion:Gs,vertexShader:qy,fragmentShader:Zy,uniforms:this.uniforms,defines:o},l));this.matOp=a({},{}),this.matCut=a({},{side:Ze}),this.matWat=a({WATER:1},{transparent:!0,depthWrite:!1,side:Ze}),this.skyU={uZenith:{value:new Ct},uHorizon:{value:new Ct},uSunDir:{value:new F(0,1,0)},uSunCol:{value:new Ct(1,.9,.7)},uNight:{value:0},uTime:{value:0}},this.sky=new Me(new Aa(500,32,16),new We({glslVersion:Gs,vertexShader:Jy,fragmentShader:$y,uniforms:this.skyU,side:pi,depthWrite:!1})),this.sky.renderOrder=-10,this.sky.frustumCulled=!1,this.scene.add(this.sky),this.buildClouds(),this.hemi=new Us(13624575,4864554,1.2),this.scene.add(this.hemi),this.sun=new Fs(16773336,1.8),this.scene.add(this.sun),this.scene.add(this.sun.target),this.composer=new Tc(t,new Ve(innerWidth,innerHeight,{type:Je})),this.composer.addPass(new Ec(this.scene,this.camera)),this.bloom=new Hr(new zt(innerWidth,innerHeight),.38,.45,1.05),this.composer.addPass(this.bloom),this.grade=new Ks(Wy),this.composer.addPass(this.grade),this.composer.addPass(new Ac),this.look=new Ks(Xy),this.look.enabled=!1,this.composer.addPass(this.look),this.pack={fog:1,shadows:!1,exposure:1,bloom:null},this.applyOpts(),addEventListener("resize",()=>this.resize())},applyOpts(){this.rd=opts.rd3||96,this.uniforms.uFogFar.value=this.rd*.92*(this.pack?this.pack.fog:1),this.camera.far=Math.max(600,this.rd*3),this.camera.fov=opts.fov3||72,this.camera.updateProjectionMatrix(),this.bloom.enabled=opts.bloom3!==!1&&!(this.pack&&this.pack.bloom&&this.pack.bloom[0]<=0);let i=this.pack&&this.pack.bloom||[.38,.45,1.05];this.bloom.strength=i[0],this.bloom.radius=i[1],this.bloom.threshold=i[2],this.renderer.toneMappingExposure=this.pack?this.pack.exposure:1,this.applyScale();let t=Math.ceil(this.rd/qt)+1;this.spiral=[];for(let e=-t;e<=t;e++)for(let n=-t;n<=t;n++)n*n+e*e<=t*t&&this.spiral.push([n,e,n*n+e*e]);this.spiral.sort((e,n)=>e[2]-n[2])},dynScale:1,applyScale(){this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1)*(opts.res3||1)*this.dynScale),this.resize()},_ft:16,_ftN:0,autoScale(i){if(opts.auto3===!1){this.dynScale!==1&&(this.dynScale=1,this.applyScale());return}if(i>80||(this._ft+=(i-this._ft)*.05,++this._ftN<45))return;let t=this.dynScale;this._ft>21?t=Math.max(.5,this.dynScale-.1):this._ft<13.5&&this.dynScale<1&&(t=Math.min(1,this.dynScale+.05)),t!==this.dynScale?(this.dynScale=t,this.applyScale(),this._ftN=0):this._ftN=30},resize(){if(this.renderer){if(this.renderer.setSize(innerWidth,innerHeight,!1),this.composer.setSize(innerWidth,innerHeight),this.look){let i=new zt;this.renderer.getDrawingBufferSize(i),this.look.uniforms.uRes.value.copy(i)}this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix()}},buildClouds(){let i=new Pe(1,1,1),t=[],e=64,n=12;for(let o=0;o<e;o++)for(let l=0;l<e;l++)Math.sin(l*.37)*Math.cos(o*.29)+Math.sin((l+o)*.13)*.8+Math.cos(l*.11-o*.21)*.6>.9&&t.push([l,o]);let s=new Di({color:16777215,fog:!1}),r=new mn(i,s,t.length),a=new de;t.forEach(([o,l],c)=>{a.makeScale(n,2.5,n),a.setPosition((o-e/2)*n,0,(l-e/2)*n),r.setMatrixAt(c,a)}),r.frustumCulled=!1,this.clouds=r,this.cloudSpan=e*n,this.scene.add(r)},clearSections(){for(let i of this.sections.values())this.disposeSection(i);this.sections.clear()},disposeSection(i){for(let t of i.meshes)this.scene.remove(t),t.geometry.dispose();i.meshes=[]},makeMesh(i,t,e,n,s){let r=new li;r.setAttribute("position",new oi(i.pos,4)),r.setAttribute("uv",new oi(i.uv,2,!0)),r.setAttribute("aL",new oi(i.aL,4)),r.setAttribute("aS",new oi(i.aS,2)),r.setIndex(new oi(i.idx,1)),r.boundingSphere=new pn(new F(e+qt/2,n+qt/2,s+qt/2),qt*.9);let a=new Me(r,t);return a.matrixAutoUpdate=!1,t!==this.matWat&&a.layers.enable(1),this.scene.add(a),a},buildKey(i){let t=i%tn,e=(i-t)/tn,n=e%en,s=(e-n)/en,r=this.sections.get(i);r?this.disposeSection(r):(r={meshes:[]},this.sections.set(i,r));let a=rp(n,t,s),o=n*qt,l=t*qt,c=s*qt;if(a.op&&r.meshes.push(this.makeMesh(a.op,this.matOp,o,l,c)),a.cut&&r.meshes.push(this.makeMesh(a.cut,this.matCut,o,l,c)),a.wat){let h=this.makeMesh(a.wat,this.matWat,o,l,c);h.renderOrder=2,r.meshes.push(h)}r.cx=n,r.cz=s},updateChunks(i,t,e){let n=Math.floor(i/qt),s=Math.floor(t/qt),r=performance.now(),a=e?1e9:this.buildBudget,o=Math.ceil(this.rd/qt)+1;if(W.dirty.size)for(let l of W.dirty){let c=l%tn,h=(l-c)/tn,u=h%en,f=(h-u)/en;if(Math.abs(u-n)>o||Math.abs(f-s)>o){W.dirty.delete(l),this.sections.has(l)&&(this.disposeSection(this.sections.get(l)),this.sections.delete(l));continue}if(!this.sections.has(l)){W.dirty.delete(l);continue}if(this.buildKey(l),W.dirty.delete(l),performance.now()-r>a*1.5)break}for(let[l,c]of this.spiral){let h=n+l,u=s+c;if(h<0||u<0||h>=en||u>=bc)continue;let f=!1;for(let d=0;d<tn;d++){let g=(u*en+h)*tn+d;if(!this.sections.has(g)&&(this.buildKey(g),performance.now()-r>a)){f=!0;break}}if(f)break}if((this._gc=(this._gc||0)+1)%60===0)for(let[l,c]of this.sections)(Math.abs(c.cx-n)>o+1||Math.abs(c.cz-s)>o+1)&&(this.disposeSection(c),this.sections.delete(l))},pendingNear(i,t){let e=Math.floor(i/qt),n=Math.floor(t/qt),s=0,r=0;for(let[a,o,l]of this.spiral){if(l>9)break;let c=e+a,h=n+o;c<0||h<0||c>=en||h>=bc||(r++,this.sections.has((h*en+c)*tn)||s++)}return r?1-s/r:1},setTime(i,t,e){let n=(i-.25)*Math.PI*2,s=new F(Math.cos(n),Math.sin(n),.35).normalize(),r=qa.clamp(s.y*3+.25,0,1),a=qa.clamp(1-Math.abs(s.y)*4,0,1)*(s.y>-.3?1:0),o=1-t*.55,l=new Ct().setRGB(.02,.03,.09).lerp(new Ct(.22,.48,.92),r),c=new Ct().setRGB(.05,.06,.14).lerp(new Ct(.72,.84,.96),r).lerp(new Ct(1,.55,.3),a*.7),h=new Ct(.45,.48,.52).multiplyScalar(.2+r*.8);l.lerp(h,t*.8),c.lerp(h,t*.8),this.skyU.uZenith.value.copy(l),this.skyU.uHorizon.value.copy(c),this.skyU.uSunDir.value.copy(s),this.skyU.uNight.value=1-r,this.skyU.uSunCol.value.setRGB(1,.85-a*.3,.6-a*.35).multiplyScalar(1-t*.8);let u=new Ct().setRGB(.1,.12,.24).lerp(new Ct(1.06,1,.92),r).lerp(new Ct(1.1,.7,.5),a*.5);return u.multiplyScalar(o),this.uniforms.uSkyCol.value.copy(u),this.uniforms.uAmb.value.setRGB(.055,.06,.085).multiplyScalar(1+r*1.5),this.uniforms.uFogCol.value.copy(c).lerp(l,.18),this.hemi.intensity=.3+r*.8*o,this.hemi.color.copy(u),this.sun.intensity=r*1.3*o,this.sun.position.copy(e).addScaledVector(s,50),this.sun.target.position.copy(e),this.sky.position.copy(e),this.grade&&(this.grade.uniforms.uWarm.value=a),this.shadowStrength=qa.clamp(s.y*4,0,1)*(1-t*.9),{day:r,sd:s}},_sv:new F,_sp:new F,_bias:new de().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),renderShadows(i){let t=this.skyU.uSunDir.value,e=(opts.shadows3===!0||this.pack.shadows)&&t.y>.06?this.shadowStrength:0;if(this.uniforms.uShadowOn.value=e,Dn.on=e,Dn.x=t.x,Dn.y=t.y,Dn.z=t.z,e<=.01)return;let n=!this._lastSC||this._lastSC.distanceToSquared(i)>9;if(this.shadowFrame++%4&&!n)return;let s=this.shadowCam,r=88/1024;this.uniforms.uSunDirW.value.copy(t);let a=Math.max(t.y,.2),o=Math.min(160,(Wt+2-i.y)/a+4);s.near=.5,s.far=o+36/a,s._far!==s.far&&(s._far=s.far,s.updateProjectionMatrix()),s.position.copy(i).addScaledVector(t,o),s.lookAt(i),s.updateMatrixWorld();let l=this._sp.copy(i).applyMatrix4(s.matrixWorldInverse),c=l.x-Math.round(l.x/r)*r,h=l.y-Math.round(l.y/r)*r,u=this._sv.set(1,0,0).applyQuaternion(s.quaternion);s.position.addScaledVector(u,c);let f=new F(0,1,0).applyQuaternion(s.quaternion);s.position.addScaledVector(f,h),s.updateMatrixWorld(),this.uniforms.uShadowM.value.copy(this._bias).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse);let d=this.renderer,g=d.getRenderTarget();this.scene.overrideMaterial=this.depthMat,d.setRenderTarget(this.shadowRT),d.clear(),d.render(this.scene,s),d.setRenderTarget(g),this.scene.overrideMaterial=null,this._lastSC=(this._lastSC||new F).copy(i)},render(i,t){this.uniforms.uTime.value+=i,this.skyU.uTime.value=this.uniforms.uTime.value,this.look&&(this.look.uniforms.uTime.value=this.uniforms.uTime.value);let e=this.uniforms.uTime.value,n=.95+Math.sin(e*9.1)*.02+Math.sin(e*23.7)*.015+Math.sin(e*4.3)*.015;if(this.uniforms.uTorch.value.setRGB(1.3*n,.82*n,.45*n),this.clouds){let s=this.uniforms.uTime.value*1.2%192-96;this.clouds.position.set(ft/2+s,132,Ht/2),this.clouds.material.color.copy(this.skyU.uHorizon.value).lerp(this.uniforms.uSkyCol.value,.5).multiplyScalar(.92)}this.renderShadows(t),this.composer.render()}};var R={P:null,enemies:[],drops:[],projs:[],boss:null,npc:null,time:.3,day:1,frame:0,playTime:0,kills:0,bosses:{queen:0,owl:0,worm:0,hawk:0},stats:{},quest:0,questFlash:0,toasts:[],texts:[],title:null,won:!1,winShown:!1,winAck:!1,shake:0,sleepT:0,flash:0,scene:null};function ci(i,t,e){for(let n of i)if(n&&n.id===t&&n.n<999){let s=Math.min(e,999-n.n);if(n.n+=s,e-=s,!e)return 0}for(let n=0;n<i.length;n++)if(!i[n]){let s=Math.min(e,999);if(i[n]={id:t,n:s},e-=s,!e)return 0}return e}function ro(i,t){return i.some(e=>!e||e.id===t&&e.n<999)}function Nn(i,t){let e=0;for(let n of i)n&&n.id===t&&(e+=n.n);return e}function ao(i,t,e){for(let n=i.length-1;n>=0&&e>0;n--){let s=i[n];if(s&&s.id===t){let r=Math.min(e,s.n);s.n-=r,e-=r,s.n||(i[n]=null)}}}function Ce(i,t){R.stats[i]=(R.stats[i]||0)+(t??1)}function hp(i,t){R.stats[i]>=t||(R.stats[i]=t)}function Kt(i,t){R.toasts.unshift({s:i,col:t||"#f3e3c3",t:240}),R.toasts.length>5&&(R.toasts.length=5)}function vn(i,t,e){R.title={s:i,sub:t,col:e||"#ffe08a",t:260}}function Oi(i,t,e,n,s,r){R.texts.push({x:i,y:t,z:e,s:String(n),col:s||"#fff",life:60,big:!!r,vy:.9+Math.random()*.3})}function sn(i){R.shake=Math.max(R.shake,i)}var cp=1600,Ae={mesh:null,list:[],dummy:new Ge,col:new Ct,init(i){let t=new Ui({color:16777215});this.mesh=new mn(new Pe(1,1,1),t,cp),this.mesh.instanceMatrix.setUsage(Ph),this.mesh.setColorAt(0,new Ct(1,1,1)),this.mesh.frustumCulled=!1,this.mesh.count=0,i.add(this.mesh),this.list=[]},add(i,t,e,n,s,r,a,o,l,c){this.list.length>=cp&&this.list.shift(),this.list.push(Object.assign({x:i,y:t,z:e,vx:n,vy:s,vz:r,col:new Ct(a),size:o,life:l,max:l,grav:9,glow:!1,drag:.98,spin:Math.random()*6},c))},burst(i,t,e,n,s,r,a){for(let o=0;o<s;o++)this.add(i,t,e,(Math.random()-.5)*r,Math.random()*r*.8+.5,(Math.random()-.5)*r,n,.05+Math.random()*.05,30+Math.random()*30,a)},update(i){let t=this.list;for(let r of t){r.vy-=r.grav*i,r.vx*=r.drag,r.vz*=r.drag,r.vy*=r.drag;let a=r.x+r.vx*i,o=r.y+r.vy*i,l=r.z+r.vz*i;r.grav>0&&W.solidAt(Math.floor(a),Math.floor(o),Math.floor(l))?(r.vy*=-.3,r.vx*=.6,r.vz*=.6):(r.x=a,r.y=o,r.z=l),r.life--,r.spin+=i*4}this.list=t.filter(r=>r.life>0);let e=this.mesh,n=this.dummy,s=0;for(let r of this.list){let a=Math.min(1,r.life/12);n.position.set(r.x,r.y,r.z),n.rotation.set(r.spin,r.spin*.7,0),n.scale.setScalar(r.size*a),n.updateMatrix(),e.setMatrixAt(s,n.matrix);let o=W.light(Math.floor(r.x),Math.floor(r.y),Math.floor(r.z)),l=r.glow?2.5:Math.max(.15,Math.max((o>>4)/15,(o&15)/15));this.col.copy(r.col).multiplyScalar(l),e.setColorAt(s,this.col),s++}e.count=s,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)}};var rn=.001;function an(i,t,e,n,s,r,a){for(let o=Math.floor(t);o<=Math.floor(s-rn);o++)for(let l=Math.floor(e);l<=Math.floor(r-rn);l++)for(let c=Math.floor(i);c<=Math.floor(n-rn);c++){let h=W.get(c,o,l);if(Fe[h]&&!(h===PLATFORM&&(a==null||a<o+1-.05)))return!0}return!1}function $s(i,t,e,n){return!an(t-i.hw,e,n-i.hw,t+i.hw,e+i.h,n+i.hw,null)}function Pn(i,t){let e=i.onGround;i.onGround=!1,i.hitX=!1,i.hitZ=!1,i.hitY=!1;let n=i.vx*t,s=i.vy*t,r=i.vz*t,a=Math.max(1,Math.ceil(Math.max(Math.abs(n),Math.abs(s),Math.abs(r))/.3));n/=a,s/=a,r/=a;for(let o=0;o<a;o++){if(s){let l=i.y+s;if(an(i.x-i.hw,l,i.z-i.hw,i.x+i.hw,l+i.h,i.z+i.hw,s<0?i.y:null)){if(s<0){for(i.y=Math.floor(l)+1+rn;an(i.x-i.hw,i.y,i.z-i.hw,i.x+i.hw,i.y+i.h,i.z+i.hw,i.y+.1)&&i.y<l+2;)i.y=Math.floor(i.y)+1+rn;i.onGround=!0}else i.y=Math.ceil(l+i.h)-1-i.h-rn;i.vy=0,s=0,i.hitY=!0}else i.y=l}if(n){let l=i.x+n;an(l-i.hw,i.y,i.z-i.hw,l+i.hw,i.y+i.h,i.z+i.hw,null)?i.stepUp&&(e||i.onGround)&&!an(l-i.hw,i.y+1.02,i.z-i.hw,l+i.hw,i.y+1.02+i.h,i.z+i.hw,null)&&an(l-i.hw,i.y,i.z-i.hw,l+i.hw,i.y+1,i.z+i.hw,null)?(i.y=Math.floor(i.y)+1+rn,i.x=l,i.stepAnim=(i.stepAnim||0)+1):(i.x=n>0?Math.floor(l+i.hw)-i.hw-rn:Math.ceil(l-i.hw)+i.hw+rn,i.vx=0,n=0,i.hitX=!0):i.x=l}if(r){let l=i.z+r;an(i.x-i.hw,i.y,l-i.hw,i.x+i.hw,i.y+i.h,l+i.hw,null)?i.stepUp&&(e||i.onGround)&&!an(i.x-i.hw,i.y+1.02,l-i.hw,i.x+i.hw,i.y+1.02+i.h,l+i.hw,null)&&an(i.x-i.hw,i.y,l-i.hw,i.x+i.hw,i.y+1,l+i.hw,null)?(i.y=Math.floor(i.y)+1+rn,i.z=l,i.stepAnim=(i.stepAnim||0)+1):(i.z=r>0?Math.floor(l+i.hw)-i.hw-rn:Math.ceil(l-i.hw)+i.hw+rn,i.vz=0,r=0,i.hitZ=!0):i.z=l}}!i.onGround&&i.vy<=0&&an(i.x-i.hw,i.y-.03,i.z-i.hw,i.x+i.hw,i.y,i.z+i.hw,i.y)&&(i.onGround=!0),i.y<-10&&(i.y=80,i.vy=0)}function up(i){return W.get(Math.floor(i.x),Math.floor(i.y+i.h*.4),Math.floor(i.z))===28}function fp(i,t,e){return W.get(Math.floor(i),Math.floor(t),Math.floor(e))===28}var Qs=24680,Qy=1,ct={ws:null,on:!1,isHost:!1,id:0,peers:new Map,chat:[],ips:[],port:Qs,applying:!1,outBlocks:[],pending:[],ready:!1,handlers:{},sendT:0,last:"",connect(i,t,e){return new Promise((n,s)=>{let r;try{r=new WebSocket(i)}catch{s(new Error("Ung\xFCltige Adresse"));return}let a=!1,o=c=>{a||(a=!0,s(new Error(c)))},l=setTimeout(()=>{o("Keine Antwort vom Host.");try{r.close()}catch{}},8e3);r.onopen=()=>r.send(JSON.stringify({t:"hello",proto:Qy,name:t,host:!!e})),r.onerror=()=>o("Verbindung fehlgeschlagen."),r.onclose=()=>{clearTimeout(l),o("Verbindung geschlossen."),this.ws===r&&this.closed()},r.onmessage=c=>{let h;try{h=JSON.parse(c.data)}catch{return}if(h.t==="error"){clearTimeout(l),o(h.msg);return}if(h.t==="welcome"&&!a){a=!0,clearTimeout(l),this.ws=r,this.on=!0,this.isHost=!!h.host,this.dedicated=!!h.dedicated,this.server=h.server||"",this.id=h.id,this.name=t,this.ready=this.isHost,this.peers.clear(),this.chat=[],this.pending=[],this.outBlocks=[],n(h);return}this.receive(h)}})},send(i){this.ws&&this.ws.readyState===1&&this.ws.send(JSON.stringify(i))},close(){let i=this.ws;if(this.ws=null,i)try{i.close()}catch{}this.closed(!0)},closed(i){let t=this.on;this.on=!1,this.ready=!1;for(let e of this.peers.values())this.removePeer(e);this.peers.clear(),t&&!i&&this.handlers.lost&&this.handlers.lost()},receive(i){if(i.t==="world"){this.handlers.world&&this.handlers.world(i);return}if(i.t==="need-world"){this.isHost&&this.handlers.needWorld&&this.handlers.needWorld(i);return}if(i.t==="hostgone"){Kt(this.dedicated?"Der Server wurde beendet.":"Der Host hat die Welt geschlossen.","#ff9c7a");return}if(!this.ready){this.pending.push(i);return}this.apply(i)},flushPending(){let i=this.pending;this.pending=[];for(let t of i)this.apply(t)},apply(i){switch(i.t){case"roster":for(let t of i.list)this.peer(t.id,t.name);break;case"join":this.peer(i.id,i.name),this.say(null,i.name+" ist der Welt beigetreten.","#9ee07a"),Snd.play("bird");break;case"left":{let t=this.peers.get(i.id);t&&(this.removePeer(t),this.peers.delete(i.id)),this.say(null,(i.name||"Ein Specht")+" hat die Welt verlassen.","#ffb070");break}case"p":{let t=this.peer(i.from);t.tgt=i.s,t.seen=performance.now(),t.cur||(t.cur=i.s.slice());break}case"b":this.applyBlocks(i.l);break;case"chat":{let t=this.peers.get(i.from);this.say(t?t.name:"?",i.msg),Snd.play("ui");break}case"time":this.isHost||(R.time=i.time,R.day=i.day,this.handlers.weather&&this.handlers.weather(i.rain));break;case"peck":{let t=this.peers.get(i.from);t&&(t.peckT=6);break}case"chest":{if(typeof i.k!="string")break;Array.isArray(i.inv)?W.chests[i.k]=i.inv:delete W.chests[i.k];break}}},peer(i,t){let e=this.peers.get(i);return e||(e={id:i,name:t||"Specht",cur:null,tgt:null,P:null,armor:-1,beak:-1,peckT:0,seen:performance.now()},this.peers.set(i,e)),t&&(e.name=t),e},removePeer(i){i.P&&i.P.model&&(R.scene.remove(i.P.model.root),i.P.model.dispose()),i.P&&i.P.tongueMesh&&R.scene.remove(i.P.tongueMesh)},queueBlock(i,t,e,n){this.on&&!this.applying&&this.outBlocks.push(i,t,e,n)},queueCells(i,t){if(this.on)for(let e of i)this.outBlocks.push(e[0],e[1],e[2],t)},applyBlocks(i){let t=i.length/4;if(this.applying=!0,t<=12)for(let e=0;e<i.length;e+=4)W.set(i[e],i[e+1],i[e+2],i[e+3]);else{let e=1e9,n=1e9,s=1e9,r=-1e9,a=-1e9,o=-1e9;for(let l=0;l<i.length;l+=4){let c=i[l],h=i[l+1],u=i[l+2];W.inside(c,h,u)&&(W.b[W.idx(c,h,u)]=i[l+3],e=Math.min(e,c),r=Math.max(r,c),n=Math.min(n,h),a=Math.max(a,h),s=Math.min(s,u),o=Math.max(o,u))}if(r>=e){let l=e+r>>1,c=s+o>>1;W.relight(l,n+6,c);for(let h=n-1;h<=a+8;h+=8)for(let u=s-8;u<=o+8;u+=8)for(let f=e-8;f<=r+8;f+=8)W.markDirty(f,h,u);this.handlers.mapAround&&this.handlers.mapAround(l,c)}}this.applying=!1},say(i,t,e){this.chat.push({name:i,msg:String(t).slice(0,120),col:e,t:performance.now()}),this.chat.length>40&&this.chat.shift()},sendChat(i){i=i.trim(),i&&(this.send({t:"chat",msg:i}),this.say(this.name,i,"#ffe08a"))},tick(i,t){if(this.on){if(++this.sendT>=4&&this.ready){this.sendT=0;let e=(i.cling?1:0)|(i.onGround?2:0)|(i.swim?4:0)|(i.gliding?8:0)|(i.dead?16:0)|(i.flapT>0?64:0),n=[+i.x.toFixed(2),+i.y.toFixed(2),+i.z.toFixed(2),+i.yaw.toFixed(2),e,+i.vy.toFixed(1),i.armor,i.beak],s=n.join(",");(s!==this.last||(this.idle=(this.idle||0)+1)>15)&&(this.last=s,this.idle=0,this.send({t:"p",s:n}))}i.peckT>0&&!this.pk&&this.send({t:"peck"}),this.pk=i.peckT>0,this.outBlocks.length&&(this.send({t:"b",l:this.outBlocks}),this.outBlocks=[]),this.isHost&&R.frame%120===0&&this.handlers.timeMsg&&this.send(this.handlers.timeMsg());for(let e of this.peers.values()){if(!e.tgt)continue;e.P||(e.P={x:e.tgt[0],y:e.tgt[1],z:e.tgt[2],vx:0,vy:0,vz:0,yaw:e.tgt[3],hopT:0,flapT:0,peckT:0,iframes:0});let n=e.P,s=e.tgt;if(e.armor!==s[6]||e.beak!==s[7]||!n.model){n.model&&(R.scene.remove(n.model.root),n.model.dispose()),e.armor=s[6],e.beak=s[7];let c=ARMORS[e.armor]||ARMORS[0],h=BEAKS[e.beak]||BEAKS[0];n.model=Xr(e.armor?mixHex("#1c1a22",c.col,.5):null,h.col),R.scene.add(n.model.root)}let r=n.x,a=n.z,l=Math.hypot(s[0]-n.x,s[1]-n.y,s[2]-n.z)>8?1:.25;n.x+=(s[0]-n.x)*l,n.y+=(s[1]-n.y)*l,n.z+=(s[2]-n.z)*l,n.vx=(n.x-r)/t,n.vz=(n.z-a)/t,n.vy=s[5],n.yaw=s[3],n.cling=s[4]&1?{}:null,n.onGround=!!(s[4]&2),n.swim=!!(s[4]&4),n.gliding=!!(s[4]&8),n.dead=!!(s[4]&16),n.flapT=s[4]&64?n.flapT>1?n.flapT-1:14:0,n.onGround&&Math.hypot(n.vx,n.vz)>.5?n.hopT++:n.hopT=0,n.peckT=e.peckT>0?e.peckT--:0,oo(n,t,!0),n.model.root.visible=n.model.root.visible&&performance.now()-e.seen<6e3}}}};function jy(i,t,e){return new Promise(n=>{let s=null,r=!1,a=l=>{if(!r){if(r=!0,clearTimeout(o),s){s.onopen=s.onmessage=s.onerror=s.onclose=null;try{s.close()}catch{}}n(l)}},o=setTimeout(()=>a(null),e);try{s=new WebSocket("ws://"+i+":"+t)}catch{a(null);return}s.onopen=()=>{try{s.send(JSON.stringify({t:"ping"}))}catch{a(null)}},s.onmessage=l=>{let c=null;try{c=JSON.parse(l.data)}catch{}a(c&&c.t==="pong"?{host:i,name:c.name||"",players:c.players||0,max:c.max||8,open:!!c.open,proto:c.proto,dedicated:!!c.dedicated}:null)},s.onerror=s.onclose=()=>a(null)})}function t_(i){let t=[];for(let e of i||[]){let n=/^(\d+\.\d+\.\d+)\.\d+$/.exec(e);n&&n[1]!=="127.0.0"&&!t.includes(n[1])&&t.push(n[1])}return t}var ns={busy:!1,found:[],progress:0,run:0,async start(i,t=Qs){let e=++this.run;this.busy=!0,this.found=[],this.progress=0;let n=t_(i);n.length||(n=["192.168.178","192.168.0","192.168.1","192.168.2"]),n=n.slice(0,4);let s=new Set(i||[]),r=[];for(let c of n)for(let h=1;h<255;h++)r.push(c+"."+h);r.unshift("127.0.0.1");let a=0,o=0,l=async()=>{for(;a<r.length&&e===this.run;){let c=r[a++],h=await jy(c,t,c==="127.0.0.1"?800:1600);if(o++,this.progress=o/r.length,h&&e===this.run&&h.open){if(s.has(c)&&this.found.some(u=>u.host==="127.0.0.1"))continue;c==="127.0.0.1"&&(h.local=!0),this.found.push(h)}}};await Promise.all(Array.from({length:48},l)),e===this.run&&(this.busy=!1,this.progress=1)},stop(){this.run++,this.busy=!1}};var Dc=3.4,Bi={dx:0,dy:0},lt={yaw:0,pitch:-.25,dist:3.4,fp:!1,front:!1,fovAdd:0,cx:0,cy:0,cz:0,bob:0};function gu(){let i=W.spawn,t={x:i[0]+.5,y:i[1]+.05,z:i[2]+.5,vx:0,vy:0,vz:0,hw:.2,h:.5,stepUp:!0,onGround:!1,yaw:0,hp:100,maxhp:100,sta:100,inv:new Array(40).fill(null),sel:0,beak:0,armor:0,wings:0,cling:null,peckT:0,peckCd:0,tongue:null,tongueCd:0,drumT:0,drumCd:0,iframes:0,dead:!1,deadT:0,spawn:i.slice(),gliding:!1,flapT:0,hopT:0,target:null,swim:!1};return ci(t.inv,"larve",4),ci(t.inv,"fackel",12),t}function xu(i){i.model&&(R.scene.remove(i.model.root),i.model.dispose()),i.model=Xr(i.armor?mixHex("#1c1a22",ARMORS[i.armor].col,.5):null,BEAKS[i.beak].col),i.armor&&(i.model.armorGlow=ARMORS[i.armor].col),R.scene.add(i.model.root)}var e_=new F;function i_(){lt.fp?(lt.fp=!1,lt.front=!1):lt.front?(lt.front=!1,lt.fp=!0):lt.front=!0,Kt(lt.fp?"Ich-Perspektive":lt.front?"Ansicht von vorn":"Ansicht von hinten","#c9e88a")}var qr=()=>R.mode==="creative";function vu(){return e_.set(-Math.sin(lt.yaw)*Math.cos(lt.pitch),Math.sin(lt.pitch),-Math.cos(lt.yaw)*Math.cos(lt.pitch))}function n_(i){let t=vu(),e=lt.front&&!lt.fp?{x:lt.cx,y:lt.cy,z:lt.cz}:Dt.camera.position,n=[i.x,i.y+.42,i.z],s=(lt.fp||lt.front?0:lt.curDist||lt.dist)+Dc+.5+(qr()?2:0),r=W.raycast(e.x,e.y,e.z,t.x,t.y,t.z,s,c=>c!==AIR&&c!==28),a=null;if(r){let c=r.x+.5,h=r.y+.5,u=r.z+.5;Math.hypot(c-n[0],h-n[1],u-n[2])<=Dc+.75+(qr()?2:0)&&(a={kind:"block",...r})}let o=a?a.t:s,l=(c,h,u,f,d)=>{let g=h-e.x,v=u-e.y,p=f-e.z,m=g*t.x+v*t.y+p*t.z;if(m<0||m>o)return;let y=e.x+t.x*m-h,S=e.y+t.y*m-u,_=e.z+t.z*m-f;y*y+S*S+_*_>d*d||Math.hypot(h-n[0],u-n[1],f-n[2])>Dc+d+.3||(o=m,a={kind:"ent",e:c,t:m,x:h,y:u,z:f})};for(let c of R.enemies)l(c,c.x,c.y+c.h/2,c.z,Math.max(c.hw,c.h/2)+.15);if(R.boss&&R.boss.alive)for(let c of R.boss.hitboxes())l(R.boss,c[0],c[1],c[2],c[3]);return a}function pp(i,t,e,n){let s=i.model;if(i.dead){i.deadT++,s&&(s.root.visible=!1);return}let r=WINGS[i.wings],a=BEAKS[i.beak],o=keys;if(!e){let x=(opts.sens3||1)*.0024;lt.yaw-=Bi.dx*x,lt.pitch=clamp(lt.pitch-Bi.dy*x*(opts.invY3?-1:1),-1.45,1.35)}Bi.dx=Bi.dy=0,(kp.KeyV||kp.F5)&&i_();let l=performance.now();!e&&kp.KeyW&&(l-(i.wTapT||0)<300&&(i.sprint=!0),i.wTapT=l),!e&&(keys.ControlLeft||keys.ControlRight)&&o.KeyW&&(i.sprint=!0),(!o.KeyW||e||i.cling||i.swim)&&(i.sprint=!1),qr()?(!e&&kp.Space&&(l-(i.spaceTapT||0)<300?(i.fly=!i.fly,i.spaceTapT=0,i.fly&&(i.cling=null,i.vy=Math.max(i.vy,2))):i.spaceTapT=l),i.sta=WINGS[i.wings].sta):i.fly=!1,lt.fovAdd+=((i.sprint?8:0)+(i.fly&&i.sprint?4:0)-lt.fovAdd)*.15,mouse.wheel&&keys.ShiftLeft&&(lt.dist=clamp(lt.dist+mouse.wheel*.4,1.6,7),mouse.wheel=0);let c=0,h=0;e||(o.KeyW&&(h-=1),o.KeyS&&(h+=1),o.KeyA&&(c-=1),o.KeyD&&(c+=1));let u=-Math.sin(lt.yaw),f=-Math.cos(lt.yaw),d=Math.cos(lt.yaw),g=-Math.sin(lt.yaw),v=u*-h+d*c,p=f*-h+g*c,m=Math.hypot(v,p);m>0&&(v/=m,p/=m),i.swim=up(i);let y=!e&&kp.Space,S=!e&&o.Space;if(i.fly||(!i.cling&&!i.onGround&&i.drumT<=0?dp(i,v,p,o.KeyW&&!e):!i.cling&&i.onGround&&m>0&&!e&&o.KeyW&&dp(i,v,p,!0,!0)),i.cling){let x=i.cling,M=-x.nz,L=x.nx,I=0,P=0;e||(o.KeyW&&(I+=1),o.KeyS&&(I-=1),o.KeyD&&(P+=1),o.KeyA&&(P-=1)),i.vx=0,i.vz=0,i.vy=I>0?2.4:I<0?-1.8:0,i.drumT>0&&(i.vy=0);let O=1.6*P;i.vx=M*O,i.vz=L*O,Pn(i,t),i.sta=Math.min(r.sta,i.sta+.5);let H=Math.floor(i.x-x.nx*.5),D=Math.floor(i.z-x.nz*.5),q=Math.floor(i.y+.25),J=Ni[W.get(H,q,D)]||Ni[W.get(H,q-1,D)]||Ni[W.get(H,Math.floor(i.y+.45),D)];if(!J&&P!==0){let X=Math.floor(i.x-x.nx*.5-M*P*.6),at=Math.floor(i.z-x.nz*.5-L*P*.6);Ni[W.get(X,q,at)]}if(J)x.bx=H,x.bz=D;else if(I>0)i.vy=5.5,i.vx=-x.nx*1.5,i.vz=-x.nz*1.5,i.cling=null,Snd.play("jump");else if(P!==0){let X=M*P,at=L*P,K=Math.floor(i.x-x.nx*.5-X*0),tt=Math.floor(i.z-x.nz*.5-at*0),rt=x.bx,Lt=x.bz;Ni[W.get(rt,q,Lt)]?(x.nx=X,x.nz=at,i.x=rt+.5+x.nx*(.5+i.hw+.02),i.z=Lt+.5+x.nz*(.5+i.hw+.02)):i.cling=null}else i.cling=null;i.cling&&(i.onGround&&I<0&&(i.cling=null),i.yaw=Math.atan2(-x.nx,-x.nz),y&&(i.cling=null,i.vy=5.2,i.vx=x.nx*3.5,i.vz=x.nz*3.5,i.yaw=Math.atan2(x.nx,x.nz),Snd.play("flap"))),i.cling&&i.drumCd<=0&&kp.KeyF&&!e&&s_(i,n)}else{let x=(i.onGround?3.4:i.gliding?4.6:3)*(i.sprint?1.4:1),M=i.onGround?.25:.08;if(i.vx=lerp(i.vx,v*x,M),i.vz=lerp(i.vz,p*x,M),i.fly){let I=i.sprint?12:6.5;i.vx=lerp(i.vx,v*I,.2),i.vz=lerp(i.vz,p*I,.2);let P=(!e&&S?1:0)-(!e&&(keys.ShiftLeft||keys.ShiftRight)?1:0);i.vy=lerp(i.vy,P*6.5,.3)}else if(i.swim){let I=keys.ShiftLeft||keys.ShiftRight||keys.KeyC,P=W.get(Math.floor(i.x),Math.floor(i.y+.32),Math.floor(i.z))===28;I?i.vy-=10*t:i.vy+=(P?16:-8)*t,i.vy*=.9,i.vy=clamp(i.vy,-2.6,3),y&&!P&&(i.vy=6.2,Snd.play("flap"),Ae.burst(i.x,i.y+.2,i.z,"#cfe8ff",8,1.6,{grav:6})),i.vx*=.95,i.vz*=.95}else i.vy-=21*t;y&&!i.swim&&!i.fly&&(i.onGround?(i.vy=6.6,Snd.play("jump"),i.hopT=0):i.sta>=r.flap?(i.vy=Math.max(i.vy,5.8),i.sta-=r.flap,i.flapT=14,Snd.play("flap"),Ce("flaps"),Ae.burst(i.x,i.y+.3,i.z,"#ffffff",3,1.2,{grav:2,size:.04})):i.failT||(Kt("Zu ersch\xF6pft zum Flattern.","#ffb070"),i.failT=60)),i.gliding=!i.fly&&!i.onGround&&!i.swim&&S&&i.vy<0&&i.flapT<=0,i.gliding&&(i.vy=Math.max(i.vy,-1.5*r.glide),i.sta=Math.max(0,i.sta-.03)),i.vy=Math.max(i.vy,-24);let L=i.vy;if(Pn(i,t),i.fly&&i.onGround&&!S&&(i.fly=!1),i.onGround&&L<-15&&bs(i,Math.round((-L-15)*4),null),(i.onGround||i.swim)&&(i.sta=Math.min(r.sta,i.sta+.6)),m>.1&&(i.yaw=Math.atan2(v,p)),m>.1&&i.onGround&&(i.hopT++,i.hopT%9===4)){let I=W.get(Math.floor(i.x),Math.floor(i.y-.05),Math.floor(i.z));Snd.play("step",I===STONE||I===DEEPROCK||I===PLANK?1:0)}}if(i.flapT>0&&i.flapT--,i.failT>0&&i.failT--,i.iframes>0&&i.iframes--,i.peckCd>0&&i.peckCd--,i.peckT>0&&i.peckT--,i.tongueCd>0&&i.tongueCd--,i.drumCd>0&&i.drumCd--,i.drumT>0&&(i.drumT--,i.drumT%4===0&&(Snd.play("peckWood"),i.peckT=3)),!e||n.invOpen){for(let x=0;x<10;x++)kp["Digit"+(x+1)%10]&&(i.sel=x);mouse.wheel&&!keys.ShiftLeft&&!n.invOpen&&(i.sel=(i.sel+(mouse.wheel>0?1:9))%10)}i.target=e?null:n_(i);let _=i.target;!e&&mouse.l&&i.peckCd<=0&&i.drumT<=0&&(i.peckCd=a.rate,i.peckT=6,_&&_.kind==="ent"?(n.hitEnemy(_.e,a.dmg,i),Snd.play("peck")):_&&_.kind==="block"&&qr()?_.id!==28&&!(_.y<=0)&&(i.peckCd=6,lo(i,_.x,_.y,_.z,Object.assign({},n,{spawnDrop(){},lootNest(){}}))):_&&_.kind==="block"?r_(i,_,n):Snd.play("peck"));let A=i.inv[i.sel],w=A&&IT[A.id];if(!e&&mouse.rp)if(_&&_.kind==="block"&&_.id===SLEEPNEST)n.sleep(_);else if(_&&_.kind==="block"&&_.id===_s&&!(keys.ShiftLeft||keys.ShiftRight)&&n.openChest)n.openChest(_);else if(_&&_.kind==="block"&&_.id===LOOTNEST)lo(i,_.x,_.y,_.z,n);else if(w&&w.tile!=null&&_&&_.kind==="block"){let x=_.x+_.face[0],M=_.y+_.face[1],L=_.z+_.face[2];o_(i,x,M,L,w.tile)&&!qr()&&(A.n--,A.n||(i.inv[i.sel]=null))}else w&&w.tile==null&&n.useItem(i,A,w);if(!e&&(kp.KeyQ||mouse.mp)&&!i.tongue&&i.tongueCd<=0){let x=vu();i.tongue={dx:x.x,dy:x.y,dz:x.z,len:0,out:!0,grab:null,done:!1},i.tongueCd=30,Snd.play("tongue")}i.tongue&&l_(i,n),Dt.uniforms.uUnder.value=fp(lt.cx,lt.cy,lt.cz)?1:0}function dp(i,t,e,n,s){let r=Math.floor(i.y+.25),a=[[1,0],[-1,0],[0,1],[0,-1]],o=null,l=1e9;for(let[d,g]of a){let v=Math.floor(i.x)+d,p=Math.floor(i.z)+g;if(!Ni[W.get(v,r,p)]&&!Ni[W.get(v,r+1,p)])continue;let m=d?d>0?v-i.x:i.x-(v+1):g>0?p-i.z:i.z-(p+1);if(m>i.hw+.12)continue;let y=t*d+e*g,S=Math.sin(i.yaw)*d+Math.cos(i.yaw)*g;(y>.3||n&&S>.4||!s&&y>.1)&&m<l&&(l=m,o=[d,g,v,p])}if(!o)return;let[c,h,u,f]=o;i.cling={nx:-c,nz:-h,bx:u,bz:f},c&&(i.x=c>0?u-i.hw-.02:u+1+i.hw+.02),h&&(i.z=h>0?f-i.hw-.02:f+1+i.hw+.02),c?i.z=lerp(i.z,f+.5,.5):i.x=lerp(i.x,u+.5,.5),i.vx=i.vz=0,i.vy=0,i.gliding=!1,Ce("climbed"),R.stats.climbedOnce=1}function s_(i,t){i.drumT=44,i.drumCd=300,sn(.25),t.drumShock(i)}function r_(i,t,e){let n=BEAKS[i.beak],s=T[t.id];if(t.id===28)return;if(s.tier>n.tier){Snd.play("clank"),i.failT||(Kt("Zu hart! Du brauchst einen besseren Schnabel.","#ff9c7a"),i.failT=90),Ae.burst(t.x+.5+t.face[0]*.5,t.y+.5+t.face[1]*.5,t.z+.5+t.face[2]*.5,"#ffe9a0",4,2,{glow:!0,size:.03});return}let r=W.idx(t.x,t.y,t.z),a=(W.dmg.get(r)||0)+n.pow,o=s.wood||Ni[t.id];Snd.play(o?"peckWood":s.hard>=5?"clank":"dig");let l=s.map||"#8a7a6a";Ae.burst(t.x+.5+t.face[0]*.52,t.y+.5+t.face[1]*.52,t.z+.5+t.face[2]*.52,l,4,2.2),a>=s.hard?(W.dmg.delete(r),lo(i,t.x,t.y,t.z,e)):W.dmg.set(r,a),R.dmgDirty=!0}function lo(i,t,e,n,s,r){let a=W.get(t,e,n);if(!a||a===28)return;let o=T[a];if(W.set(t,e,n,AIR),Ce("broke"),(o.wood||Ni[a])&&Ce("wood"),r||(Snd.play(je[a]===2?"leaves":"break"),Ae.burst(t+.5,e+.5,n+.5,o.map||"#8a7a6a",14,3.5)),a===_s){let c=W.chestKey(t,e,n),h=W.chests[c];if(h)for(let u of h)u&&s.spawnDrop(u.id,u.n,t+.5,e+.5,n+.5);delete W.chests[c],s.chestChanged&&s.chestChanged(c)}o.drop==="LOOT"?s.lootNest(t,e,n):o.drop?s.spawnDrop(o.drop,1,t+.5,e+.5,n+.5):je[a]===3&&a===TALLGRASS&&Math.random()<.08&&s.spawnDrop("beere",1,t+.5,e+.5,n+.5);let l=W.get(t,e+1,n);(je[l]===3||l===TORCH)&&lo(i,t,e+1,n,s,!0),Ni[a]&&Fe[W.get(t,e-1,n)]&&!Ni[W.get(t,e-1,n)]&&a_(t,e+1,n,s)}function a_(i,t,e,n){let s=new Set,r=0,a=0,o=0,l=(d,g,v)=>(d*1024+v)*128+g,c=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],h=[],u=new Set,f=[[i,t,e]];for(let d=0;d<f.length&&h.length<400;d++){let[g,v,p]=f[d],m=l(g,v,p);if(u.has(m)||(u.add(m),Math.abs(g-i)>7||Math.abs(p-e)>7||v<t-1))continue;let y=W.get(g,v,p);if(y===LOOTNEST){n.lootNest(g,v,p);continue}if(Ni[y]){h.push([g,v,p]);for(let[S,_,A]of c)f.push([g+S,v+_,p+A]);for(let S of[-1,0,1])for(let _ of[-1,0,1])(S||_)&&f.push([g+S,v+1,p+_])}}for(let[d,g,v]of h)W.b[W.idx(d,g,v)]=AIR,r++,o++,s.add(l(d,g,v));ct.queueCells(h,AIR),f=h.map(d=>[d[0],d[1],d[2],0]);for(let d=0;d<f.length&&a<700;d++){let[g,v,p,m]=f[d];for(let[y,S,_]of c){let A=g+y,w=v+S,x=p+_,M=l(A,w,x);if(s.has(M))continue;s.add(M);let L=W.get(A,w,x);if(L===LOOTNEST){n.lootNest(A,w,x);continue}je[L]!==2||m>=4||(W.b[W.idx(A,w,x)]=AIR,a++,o++,ct.queueBlock(A,w,x,AIR),Math.random()<.06&&Ae.burst(A+.5,w+.5,x+.5,T[L].map,2,1.5,{grav:1.2,drag:.95,life:80}),f.push([A,w,x,m+1]))}}if(o){W.relight(i,t+6,e);for(let d=-1;d<26;d+=8)for(let g=-8;g<=8;g+=8)for(let v=-8;v<=8;v+=8)W.markDirty(i+v,t+d,e+g);r&&n.spawnDrop("holz",r,i+.5,t+.5,e+.5),a>4&&n.spawnDrop("laub",Math.min(24,Math.ceil(a/12)),i+.5,t+1.5,e+.5),Math.random()<.3&&n.spawnDrop("harz",1+(Math.random()*2|0),i+.5,t+.5,e+.5),Snd.play("break"),sn(.3),Oi(i+.5,t+1.5,e+.5,"Baum gef\xE4llt! +"+r+" Holz","#ffe08a"),Ce("felled")}}function o_(i,t,e,n,s){if(!W.inside(t,e,n))return!1;let r=W.get(t,e,n);return r!==AIR&&r!==28&&r!==TALLGRASS||Fe[s]&&an(t,e,n,t+1,e+1,n+1)===!1&&i.x+i.hw>t&&i.x-i.hw<t+1&&i.y+i.h>e&&i.y<e+1&&i.z+i.hw>n&&i.z-i.hw<n+1||(je[s]===3||s===TORCH)&&!Fe[W.get(t,e-1,n)]||Math.hypot(t+.5-i.x,e+.5-i.y,n+.5-i.z)>Dc+1.2?!1:(W.set(t,e,n,s),Snd.play("place"),Ce("placed"),s===SLEEPNEST&&(i.spawn=[t,e+1,n],R.stats.nest=1,Kt("Schlafh\xF6hle gebaut: Hier wachst du k\xFCnftig auf.","#ffe08a")),!0)}function l_(i,t){let e=i.tongue,n=6,s=i.x+Math.sin(i.yaw)*.3,r=i.y+.45,a=i.z+Math.cos(i.yaw)*.3;if(e.out){e.len+=.75;let o=s+e.dx*e.len,l=r+e.dy*e.len,c=a+e.dz*e.len;for(let u of R.drops)if(!u.held&&Math.hypot(u.x-o,u.y-l,u.z-c)<.7){u.held=!0,e.grab=u,e.out=!1;break}if(!e.grab){for(let u of R.enemies)if(Math.hypot(u.x-o,u.y+u.h/2-l,u.z-c)<Math.max(.5,u.hw+.2)){t.hitEnemy(u,6+i.beak*3,i,!0),Ce("tongue"),e.out=!1;break}}let h=W.get(Math.floor(o),Math.floor(l),Math.floor(c));if(e.out&&(Fe[h]||Ni[h])){e.out=!1;let u=null;if(h===ROTWOOD&&Math.random()<.45?u="larve":(h===TRUNK||h===BIRCH||h===30)&&Math.random()<.22&&(u="harz"),u){Ce("tongue"),u==="larve"&&(R.stats.licked=1);let f=t.spawnDrop(u,1,o-e.dx*.3,l-e.dy*.3,c-e.dz*.3);f.held=!0,e.grab=f,Oi(o,l+.3,c,u==="larve"?"Larve!":"Harz!","#ffe08a")}}e.len>=n&&(e.out=!1)}else{if(e.len-=.9,e.grab){let o=s+e.dx*e.len,l=r+e.dy*e.len,c=a+e.dz*e.len;e.grab.x=o,e.grab.y=l,e.grab.z=c}e.len<=0&&(e.grab&&(e.grab.held=!1,e.grab.x=i.x,e.grab.y=i.y+.3,e.grab.z=i.z,e.grab.magnet=!0),i.tongue=null)}e.hx=s,e.hy=r,e.hz=a}var c_=["Du bist vom Ast gefallen...","Zu tief gest\xFCrzt. Fl\xFCgel auf (Leertaste) bremst!","Der Waldboden war h\xE4rter als gedacht.","Ein Specht fliegt besser, als er f\xE4llt."],h_=["%s hat dich erwischt.","Von %s besiegt.","%s war diesmal schneller.","Gegen %s hat es nicht gereicht."],u_={Borkenk\u00E4fer:"einem Borkenk\xE4fer",K\u00E4ferbrut:"der K\xE4ferbrut",Wespe:"einer Wespe",Fledermaus:"einer Fledermaus",Natter:"einer Natter",Marder:"einem Marder",H\u00F6hlenspinne:"einer H\xF6hlenspinne",Sperber:"einem Sperber"},f_={Borkenk\u00E4fer:"Ein Borkenk\xE4fer",K\u00E4ferbrut:"Die K\xE4ferbrut",Wespe:"Eine Wespe",Fledermaus:"Eine Fledermaus",Natter:"Eine Natter",Marder:"Ein Marder",H\u00F6hlenspinne:"Eine H\xF6hlenspinne",Sperber:"Ein Sperber"};function d_(i){let t=e=>e[Math.floor(Math.random()*e.length)];if(!i||i.kind==="fall")return t(c_);if(i.kind==="boss")return t([i.name+" hat dich besiegt.","Besiegt von "+i.name+". Versuch es nochmal!",i.name+" war zu stark \u2013 r\xFCste dich besser aus."]);if(i.kind==="proj")return i.name?"Getroffen von "+i.name+".":"Ein Geschoss hat dich erwischt.";if(i.kind==="enemy"){let e=t(h_),n=i.name;return e.startsWith("%s")?e.replace("%s",f_[n]||n):e.replace("%s",u_[n]||n)}return i.kind==="player"?i.name+" hat dich gepickt.":i.kind==="cmd"?"Du hast dich aus der Welt verabschiedet.":"Du bist ohnm\xE4chtig geworden..."}function bs(i,t,e,n){if(i.dead||i.iframes>0||R.sleepT>0||qr())return;n||(n=e&&e.n&&e.type?{kind:"enemy",name:e.n}:e?{kind:"proj"}:{kind:"fall"}),i.lastCause=n;let s=ARMORS[i.armor].def;if(t=Math.max(1,Math.round(t*(1-s/(s+25)))),i.hp-=t,i.iframes=45,Oi(i.x,i.y+.9,i.z,"-"+t,"#ff6a5a"),Snd.play("hurt"),sn(.35),R.flash=.35,e){let r=i.x-e.x,a=i.z-e.z,o=Math.hypot(r,a)||1;i.vx=r/o*5,i.vz=a/o*5,i.vy=3.5,i.cling=null}Ae.burst(i.x,i.y+.3,i.z,"#d33a2c",8,2.5),i.hp<=0&&yu(i)}function yu(i){i.deathMsg=d_(i.lastCause),i.hp=0,i.dead=!0,i.deadT=0,i.cling=null,i.tongue=null,Snd.play("fail"),Ce("deaths"),Ae.burst(i.x,i.y+.3,i.z,"#1c1a22",20,3),Ae.burst(i.x,i.y+.3,i.z,"#f4f1e8",10,3)}function mp(i){let t=i.spawn;(W.get(t[0],t[1]-1,t[2])!==SLEEPNEST||!$s(i,t[0]+.5,t[1],t[2]+.5))&&(W.get(t[0],t[1]-1,t[2])!==SLEEPNEST&&(t[0]!==W.spawn[0]||t[2]!==W.spawn[2])&&Kt("Deine Schlafh\xF6hle ist verschwunden.","#ffb070"),t=W.spawn,t=[t[0],W.topSolid(t[0],t[2])+1,t[2]]),i.x=t[0]+.5,i.y=t[1]+.05,i.z=t[2]+.5,i.vx=i.vy=i.vz=0,i.hp=i.maxhp,i.sta=WINGS[i.wings].sta,i.dead=!1,i.iframes=120,i.model&&(i.model.root.visible=!0),vn("Neuer Versuch","Du wachst auf, etwas zerzaust.","#f3e3c3")}function oo(i,t,e){let n=i.model;if(!n)return;let s=n.root,r=n.p;s.visible=e?!i.dead:!i.dead&&!(lt.fp&&!i.cling)&&!(i.iframes>0&&i.iframes<44&&(i.iframes>>2)%2===0),s.position.set(i.x,i.y,i.z);let a=e||lt.fp?1:clamp((lt.curDist-.55)/.9,.12,1);if(a!==n.fade){n.fade=a;for(let u of n.mats)u.transparent=a<1,u.opacity=a,u.depthWrite=a>=1,u.needsUpdate=!0}let o=i.yaw-s.rotation.y;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;s.rotation.y+=o*(i.cling?.5:.22);let l=R.frame;r.body.rotation.set(0,0,0),r.body.position.set(0,.18,0),r.head.rotation.set(0,0,0),r.head.position.set(0,.26,.2),r.tail.rotation.set(.25,0,0),r.wingL.rotation.set(0,0,0),r.wingR.rotation.set(0,0,0),r.legL.visible=r.legR.visible=!0,r.legL.rotation.set(0,0,0),r.legR.rotation.set(0,0,0);let c=i.peckT>0?Math.sin(i.peckT/6*Math.PI):0;if(i.cling){r.body.rotation.x=-1.25,r.body.position.set(0,.24,-.02),r.head.rotation.x=1.15-c*.5,r.head.position.z=.2+c*.06,r.tail.rotation.x=.35,r.legL.rotation.x=-1.3,r.legR.rotation.x=-1.3,r.wingL.rotation.z=.05,r.wingR.rotation.z=-.05;let u=Math.abs(i.vy)>.1?Math.sin(l*.5):0;r.body.position.y+=u*.02}else if(!i.onGround&&!i.swim){let u=i.flapT>0?Math.sin((14-i.flapT)/14*Math.PI*3):0;if(i.gliding)r.wingL.rotation.z=-1.35,r.wingR.rotation.z=1.35,r.wingL.rotation.y=.15,r.wingR.rotation.y=-.15;else{let f=.6+u*.9;r.wingL.rotation.z=-f,r.wingR.rotation.z=f}r.body.rotation.x=i.gliding?.15:-.15+clamp(i.vy*.03,-.3,.3),r.legL.rotation.x=.9,r.legR.rotation.x=.9}else{let u=i.hopT>0&&Math.hypot(i.vx,i.vz)>.5?Math.abs(Math.sin(i.hopT*.35)):0;r.body.position.y=.18+u*.08,r.head.rotation.x=-c*.7+Math.sin(l*.05)*.03,r.head.position.z=.2+c*.08,i.swim&&(r.wingL.rotation.z=-.3+Math.sin(l*.3)*.3,r.wingR.rotation.z=.3-Math.sin(l*.3)*.3)}if(i.peckT>0&&!i.cling&&!i.onGround&&(r.head.rotation.x=-c*.6),n.shade(i.x,i.y+.3,i.z),e)return;i.tongueMesh||(i.tongueMesh=new Me(new Pe(.03,.03,1),new Di({color:16748456})),R.scene.add(i.tongueMesh));let h=i.tongueMesh;if(i.tongue&&i.tongue.len>.05&&i.tongue.hx!=null){let u=i.tongue;h.visible=!0,h.position.set(u.hx+u.dx*u.len/2,u.hy+u.dy*u.len/2,u.hz+u.dz*u.len/2),h.scale.set(1,1,u.len),h.lookAt(u.hx+u.dx*u.len,u.hy+u.dy*u.len,u.hz+u.dz*u.len)}else h.visible=!1}var Lc=new F;function _u(i,t){let e=Dt.camera,n=i.x,s=i.y+(i.cling?.55:.5),r=i.z;lt.cx=lt.cx?lerp(lt.cx,n,.35):n,lt.cy=lt.cy?lerp(lt.cy,s,.2):s,lt.cz=lt.cz?lerp(lt.cz,r,.35):r;let a=vu(),o=(opts.fov3||72)+lt.fovAdd;if(Math.abs(e.fov-o)>.05&&(e.fov=o,e.updateProjectionMatrix()),lt.front&&!lt.fp){let l=W.raycast(lt.cx,lt.cy,lt.cz,a.x,a.y,a.z,lt.dist+.3,h=>ti[h]===1||je[h]===2),c=l?Math.max(.6,l.t-.25):lt.dist;lt.curDist=lt.curDist?Math.min(c,lerp(lt.curDist,c,.15)):c,e.position.set(lt.cx+a.x*lt.curDist,lt.cy+a.y*lt.curDist+.12,lt.cz+a.z*lt.curDist),Lc.set(lt.cx,lt.cy+.12,lt.cz),e.lookAt(Lc),R.shake>0&&(R.shake*=.86);return}if(lt.fp)e.position.set(lt.cx+Math.sin(i.yaw)*.15,lt.cy-.05,lt.cz+Math.cos(i.yaw)*.15),lt.curDist=0;else{let l=lt.dist,c=W.raycast(lt.cx,lt.cy,lt.cz,-a.x,-a.y,-a.z,l+.3,u=>ti[u]===1||je[u]===2),h=l;c&&(h=Math.max(.6,c.t-.25)),lt.curDist=lt.curDist?Math.min(h,lerp(lt.curDist,h,.15)):h,e.position.set(lt.cx-a.x*lt.curDist,lt.cy-a.y*lt.curDist+.12,lt.cz-a.z*lt.curDist)}Lc.set(e.position.x+a.x,e.position.y+a.y,e.position.z+a.z),e.lookAt(Lc),R.shake>0&&opts.shake!==!1&&(e.position.x+=(Math.random()-.5)*R.shake*.3,e.position.y+=(Math.random()-.5)*R.shake*.3,R.shake*=.86,R.shake<.01&&(R.shake=0)),LEAVES,PLATFORM,HEARTROOT}var co={},Kr={};function gp(){for(let i in co)IT[i]&&IT[i].tile!=null&&delete co[i];for(let i in Kr)IT[i]&&IT[i].tile!=null&&(Kr[i].dispose(),delete Kr[i])}function Mu(i){if(co[i])return co[i];let t;if(ICON_MAPS[i])t=spriteFromMap(ICON_MAPS[i],PAL);else if(i.startsWith("upg_")){let[,e,n]=i.split("_"),s=UPG[e][+n],r=e==="beak"?ICON_MAPS.beak:e==="armor"?ICON_MAPS.feather:ICON_MAPS.wing;t=spriteFromMap(r,Object.assign({},PAL,{X:s.col,W:mixHex(s.col,"#ffffff",.5)}))}else if(IT[i]&&IT[i].tile!=null&&qs[IT[i].tile])t=np(qs[IT[i].tile]);else if(i==="pilz")t=spriteFromMap(["..RRRR..",".RWRRWR.","RRRRRRRR","...NN...","...NN...","...NN...","..NNNN..","........"],Object.assign({},PAL,{R:"#d8403a",N:"#efe4d0"}));else{let[e,n]=mkCanvas(8,8);n.fillStyle="#f0f",n.fillRect(2,2,4,4),t=e}return co[i]=t,t}function xp(i){if(Kr[i])return Kr[i];let t=Mu(i),e=32,[n,s]=mkCanvas(e,e),r=Math.floor((e-4)/Math.max(t.width,t.height)),a=e-t.width*r>>1,o=e-t.height*r>>1;s.globalAlpha=.85;for(let[c,h]of[[-2,0],[2,0],[0,-2],[0,2]])s.drawImage(t,a+c,o+h,t.width*r,t.height*r);s.globalCompositeOperation="source-in",s.fillStyle="#1a0c06",s.fillRect(0,0,e,e),s.globalCompositeOperation="source-over",s.globalAlpha=1,s.drawImage(t,a,o,t.width*r,t.height*r);let l=new Kn(n);return l.magFilter=Ee,l.minFilter=Ee,l.colorSpace=He,Kr[i]=l,l}var ki={queen:{name:"Borkenk\xE4fer-K\xF6nigin",sub:"Herrscherin der morschen St\xE4mme",hp:900},owl:{name:"Nachtschwinge",sub:"Der Uhu, der nie schl\xE4ft",hp:1400},worm:{name:"Erdwurm-Koloss",sub:"Er frisst sich durch Stein",hp:2e3},hawk:{name:"Der Habichtk\xF6nig",sub:"Herr \xFCber den Himmel",hp:2800}},vp=i=>i<.22||i>.79;function bu(i,t){if(R.boss)return Kt("Ein Boss ist bereits erwacht!","#ffb070"),!1;let e=W.surfaceY(t.x,t.z)-t.y,n=vp(R.time);return i==="queen"&&e>12?(Kt("Die K\xF6nigin kommt nur an die Oberfl\xE4che.","#ffb070"),!1):i==="owl"&&!n?(Kt("Nachtschwinge erscheint nur bei Nacht.","#ffb070"),!1):i==="worm"&&t.y>26?(Kt("Der Koloss lauert tief unter der Erde. Grab dich tiefer (unter H\xF6he 26)!","#ffb070"),!1):i==="hawk"&&(n||e>6)?(Kt("Der Habichtk\xF6nig erscheint nur am Taghimmel.","#ffb070"),!1):(R.boss=new Su(i,t),!0)}var Su=class{constructor(t,e){this.kind=t,this.alive=!0,this.t=0,this.st=0,this.flash=0,this.phase2=!1,this.maxhp=this.hp=ki[t].hp,this.state="enter",this.model=lp(t),R.scene.add(this.model.root);let n=Math.random()*Math.PI*2;if(this.vx=this.vy=this.vz=0,this.yaw=0,t==="queen"){this.x=e.x+Math.cos(n)*14,this.z=e.z+Math.sin(n)*14,this.y=W.surfaceY(this.x,this.z)+1,this.hw=1,this.h=1.6,this.stepUp=!0,this.dmg=18,this.state="walk";for(let s=0;s<30&&!$s(this,this.x,this.y,this.z);s++)this.y+=1}else if(t==="owl")this.x=e.x+Math.cos(n)*20,this.z=e.z+Math.sin(n)*20,this.y=e.y+14,this.dmg=22,this.state="circle";else if(t==="worm"){this.dmg=26,this.state="burrow",this.x=e.x+Math.cos(n)*10,this.y=e.y-6,this.z=e.z+Math.sin(n)*10,this.segs=[];for(let s=0;s<14;s++)this.segs.push([this.x,this.y-s,this.z]);this.dir=new F(0,1,0)}else this.x=e.x+Math.cos(n)*30,this.z=e.z+Math.sin(n)*30,this.y=e.y+22,this.dmg=28,this.state="circle";vn(ki[t].name,ki[t].sub,"#ff8a5a"),Snd.play(t==="owl"?"hoot":t==="hawk"?"screech":"roar"),sn(.6)}center(){return this.kind==="worm"?this.segs[0]:this.kind==="queen"?[this.x,this.y+.9,this.z]:[this.x,this.y+1,this.z]}hitboxes(){if(this.kind==="worm")return this.segs.slice(0,8).map((e,n)=>[e[0],e[1],e[2],n===0?1:.85]);let t=this.center();return this.kind==="queen"?[[t[0],t[1],t[2],1.4]]:this.kind==="owl"?[[t[0],t[1]+.4,t[2],1.3]]:[[t[0],t[1],t[2],1.5]]}hurt(t,e){if(!this.alive||this.state==="flee")return;let n=1;this.kind==="worm"&&this.state==="burrow"&&(n=.5),t=Math.round(t*n),this.hp-=t,this.flash=6;let s=this.center();Oi(s[0],s[1]+1.5,s[2],t,"#ffffff"),Ae.burst(s[0],s[1],s[2],this.kind==="worm"?"#c87a6a":this.kind==="queen"?"#6b4a2a":"#8a6a48",6,3),Snd.play("hit"),!this.phase2&&this.hp<this.maxhp/2&&(this.phase2=!0,Snd.play("roar"),sn(.5),Kt(ki[this.kind].name+" wird w\xFCtend!","#ff8a5a")),this.hp<=0&&this.defeat()}defeat(){let t=this.center();this.alive=!1,R.bosses[this.kind]=1;for(let n=0;n<5;n++)setTimeout(()=>{Ae.burst(t[0]+rnd(-1,1),t[1]+rnd(-1,1),t[2]+rnd(-1,1),pick(["#ffe08a","#ff9a6a","#f4f1e8"]),22,5,{glow:!0}),Snd.play("kill")},n*160);sn(1),Snd.play("lvl");let e={queen:[["kaeferkrone",1],["chitin",16],["bernstein",8],["larve",6]],owl:[["eulenfeder",14],["flughaut",6],["herzwurzel",1]],worm:[["wurmherz",2],["kristall",16],["eisen",10]],hawk:[["krone",1],["kristall",10],["herzwurzel",2]]}[this.kind];for(let[n,s]of e)zi(n,s,t[0],t[1]+.5,t[2]);for(let n of R.enemies.slice())n.minion&&(R.scene.remove(n.model.root),R.enemies.splice(R.enemies.indexOf(n),1));vn(ki[this.kind].name,"BESIEGT!","#ffe08a"),Ce("bossKills"),this.kind==="hawk"&&(R.won=!0,setTimeout(()=>{R.winShown=!0,Snd.play("win")},2400)),this.remove()}remove(){R.scene.remove(this.model.root),this.model.dispose(),R.boss=null}flee(){this.state="flee",this.st=0,Kt(ki[this.kind].name+" zieht sich zur\xFCck...","#c9b8a0")}update(t,e){this.t++,this.st++,this.flash>0&&this.flash--;let n=this.center(),s=e.x-n[0],r=e.z-n[2],a=Math.hypot(s,r)||1,o=Math.hypot(s,e.y-n[1],r);this.state!=="flee"&&(e.dead||o>80)&&this.flee(),this.kind==="owl"&&this.state!=="flee"&&!vp(R.time)&&(Kt("Nachtschwinge flieht vor dem Morgenlicht.","#c9b8a0"),this.flee());let l=this.phase2?1.35:1,c=this.model,h=c.p;if(this.state==="flee"){if(this.y+=.15,this.kind==="worm")for(let f of this.segs)f[1]-=.2;if(this.st>120){this.remove();return}}else if(this.kind==="queen"){if(this.state==="walk"){if(this.vx=s/a*2*l,this.vz=r/a*2*l,this.yaw=Math.atan2(s,r),this.st>160&&o<16&&(this.state="charge",this.st=0,this.cdx=s/a,this.cdz=r/a,Snd.play("roar")),this.t%Math.round(360/l)===0&&R.enemies.filter(d=>d.minion).length<6){for(let d=0;d<(this.phase2?3:2);d++)js("minibeetle",this.x+rnd(-1,1),this.y+.5,this.z+rnd(-1,1),!0);Oi(this.x,this.y+2.5,this.z,"Brut!","#ffb070")}}else this.state==="charge"&&(this.st<30?(this.vx=this.vz=0,Ae.burst(this.x,this.y+.2,this.z,"#7a4a2a",1,2)):(this.vx=this.cdx*9*l,this.vz=this.cdz*9*l,this.yaw=Math.atan2(this.cdx,this.cdz),this.st%6===0&&Snd.play("dig")),(this.st>75||(this.hitX||this.hitZ)&&this.st>32)&&(this.state="walk",this.st=0,(this.hitX||this.hitZ)&&(sn(.5),Snd.play("boom"),this.stunT=50)));this.vy-=21*t,this.onGround&&(this.hitX||this.hitZ)&&this.state==="walk"&&(this.vy=7),Pn(this,t);let f=Math.hypot(this.vx,this.vz)>.3;for(let d=0;d<3;d++)for(let g of[-1,1]){let v=h["leg"+d+g];v&&(v.rotation.x=f?Math.sin(this.t*.4+d*2)*.4:0)}o<2.2&&Math.abs(e.y-this.y)<1.8&&bs(e,this.dmg*(this.state==="charge"?1.4:1),{x:this.x,z:this.z},{kind:"boss",name:ki[this.kind].name})}else if(this.kind==="owl"||this.kind==="hawk"){let f=this.kind==="hawk";if(this.state==="circle"){let v=this.t*(f?.016:.012)*l,p=f?14:10,m=e.x+Math.cos(v)*p,y=e.z+Math.sin(v)*p,S=e.y+(f?9:6)+Math.sin(this.t*.03)*1.5;this.vx+=((m-this.x)*.8-this.vx)*.05,this.vy+=((S-this.y)*.8-this.vy)*.05,this.vz+=((y-this.z)*.8-this.vz)*.05,this.yaw=Math.atan2(this.vx,this.vz);let _=Math.round((f?70:95)/l);if(this.st%_===_-1){let A=f?this.phase2?5:3:this.phase2?4:3;for(let w=0;w<A;w++){let x=(w-(A-1)/2)*.25,M=e.x-this.x+x*4,L=e.y+.3-(this.y+1),I=e.z-this.z,P=Math.hypot(M,L,I)||1,O=f?11:9;yp(f?"wind":"feather",this.x,this.y+1,this.z,M/P*O,L/P*O,I/P*O,f?16:14,f?14215423:13217930)}Snd.play(f?"shot":"hoot")}this.st>(f?320:400)/l&&(this.state="dive",this.st=0,Snd.play("screech"))}else if(this.state==="dive"){if(this.st<25)this.vx*=.9,this.vy=1.5,this.vz*=.9;else{if(this.st===25){let v=e.x-this.x,p=e.y+.3-this.y-1,m=e.z-this.z,y=Math.hypot(v,p,m)||1,S=(f?20:15)*l;this.vx=v/y*S,this.vy=p/y*S,this.vz=m/y*S}this.yaw=Math.atan2(this.vx,this.vz)}(this.st>70||this.y<W.topSolid(this.x,this.z)+1.2)&&(this.state="circle",this.st=0,this.vy=6)}this.x+=this.vx*t,this.y+=this.vy*t,this.z+=this.vz*t;let d=W.topSolid(this.x,this.z)+1;this.y<d&&(this.y=d,this.vy=Math.abs(this.vy)*.3);let g=this.state==="dive"&&this.st>25?.2:Math.sin(this.t*(f?.18:.14))*.7;h.wingL.rotation.z=g,h.wingR.rotation.z=-g,h.body.rotation.x=this.state==="dive"&&this.st>25?.6:0,o<2.3&&bs(e,this.dmg,{x:this.x,z:this.z},{kind:"boss",name:ki[this.kind].name})}else if(this.kind==="worm"){let f=this.segs[0],d=e.x-f[0],g=e.y+.3-f[1],v=e.z-f[2],p=Math.hypot(d,g,v)||1,m=new F(d/p,g/p,v/p);this.state==="burrow"?(m.set(Math.cos(this.t*.03),(e.y-5-f[1])*.2,Math.sin(this.t*.03)).normalize(),this.st>200/l&&(this.state="lunge",this.st=0,Snd.play("roar"),sn(.6))):this.state==="lunge"&&this.st>90&&(this.state="burrow",this.st=0),this.dir.lerp(m,this.state==="lunge"?.08:.05).normalize();let y=(this.state==="lunge"?.22:.12)*l;if(f[0]+=this.dir.x*y,f[1]+=this.dir.y*y,f[2]+=this.dir.z*y,f[1]=clamp(f[1],2,Wt-4),f[0]=clamp(f[0],2,ft-3),f[2]=clamp(f[2],2,Ht-3),this.t%3===0){let S=Math.floor(f[0]),_=Math.floor(f[1]),A=Math.floor(f[2]),w=0;for(let x=-1;x<=1;x++)for(let M=-1;M<=1;M++)for(let L=-1;L<=1;L++){let I=W.get(S+L,_+x,A+M);I!==AIR&&I!==BEDROCK&&(Fe[I]||I===28)&&W.inside(S+L,_+x,A+M)&&(W.b[W.idx(S+L,_+x,A+M)]=AIR,w++)}w&&(W.relight(S,_,A),this.t%9===0&&Snd.play("dig"),Ae.burst(f[0],f[1],f[2],"#7a4f30",3,3))}for(let S=1;S<this.segs.length;S++){let _=this.segs[S-1],A=this.segs[S],w=_[0]-A[0],x=_[1]-A[1],M=_[2]-A[2],L=Math.hypot(w,x,M)||1,I=1;L>I&&(A[0]=_[0]-w/L*I,A[1]=_[1]-x/L*I,A[2]=_[2]-M/L*I)}for(let S=0;S<this.segs.length;S++){let _=this.segs[S],A=h["seg"+S];A.position.set(_[0]-this.segs[0][0],_[1]-this.segs[0][1],_[2]-this.segs[0][2]),S===0&&A.lookAt(A.position.x+this.dir.x,A.position.y+this.dir.y,A.position.z+this.dir.z)}this.x=f[0],this.y=f[1],this.z=f[2];for(let S of this.segs.slice(0,6))if(Math.hypot(e.x-S[0],e.y+.25-S[1],e.z-S[2])<1.2){bs(e,this.dmg,{x:S[0],z:S[2]},{kind:"boss",name:ki[this.kind].name});break}}if(c.root.position.set(this.x,this.kind==="worm"?this.segs[0][1]:this.y,this.z),this.kind==="worm")c.root.position.set(this.segs[0][0],this.segs[0][1],this.segs[0][2]);else{let f=this.yaw-c.root.rotation.y;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;c.root.rotation.y+=f*.12}let u=this.center();c.shade(u[0],u[1]+1,u[2],this.flash>0?.7:this.phase2?.08+Math.sin(this.t*.2)*.05:0)}};var ws={beetle:{n:"Borkenk\xE4fer",hp:22,dmg:8,hw:.24,h:.36,spd:1.3,ai:"walk",drops:[["chitin",1,2,.85],["larve",1,1,.15]],blood:"#8b5a30"},minibeetle:{n:"K\xE4ferbrut",hp:14,dmg:7,hw:.18,h:.26,spd:2.2,ai:"walk",drops:[["chitin",1,1,.3]],blood:"#b58a50"},wasp:{n:"Wespe",hp:16,dmg:10,hw:.16,h:.3,spd:3,ai:"fly",drops:[["stachel",1,1,.75]],fly:!0,blood:"#f2c230"},bat:{n:"Fledermaus",hp:20,dmg:11,hw:.2,h:.3,spd:3.4,ai:"bat",drops:[["flughaut",1,2,.75]],fly:!0,blood:"#6b5878"},snake:{n:"Natter",hp:36,dmg:13,hw:.2,h:.16,spd:1.4,ai:"walk",drops:[["schuppe",1,2,.8]],blood:"#5a9a3a"},marten:{n:"Marder",hp:60,dmg:18,hw:.28,h:.42,spd:3.8,ai:"leap",drops:[["marderzahn",1,1,.65]],blood:"#6b4a2e"},spider:{n:"H\xF6hlenspinne",hp:52,dmg:17,hw:.3,h:.4,spd:2.6,ai:"leap",drops:[["seide",1,2,.8]],blood:"#4a2a62"},goldbeetle:{n:"Goldk\xE4fer",hp:30,dmg:0,hw:.24,h:.36,spd:3.2,ai:"flee",drops:[["bernstein",4,7,1],["harz",3,5,1],["herzwurzel",1,1,.35],["kristall",1,3,.4]],blood:"#ffd76a"},hawklet:{n:"Sperber",hp:45,dmg:20,hw:.26,h:.4,spd:5.2,ai:"fly",drops:[["flughaut",1,1,.3]],fly:!0,blood:"#7d8794"}};function js(i,t,e,n,s){let r=ws[i],a=Object.assign({type:i,x:t,y:e,z:n,vx:0,vy:0,vz:0,yaw:Math.random()*6,flash:0,t:irnd(0,300),cd:60,onGround:!1,minion:!!s,stepUp:!r.fly,wander:0,kb:0},r);return a.maxhp=a.hp,a.model=op(i),R.scene.add(a.model.root),R.enemies.push(a),a}function tr(i){R.scene.remove(i.model.root),i.model.dispose(),R.enemies.splice(R.enemies.indexOf(i),1)}function wu(i,t,e,n){let s=Math.random()<.1;if(s&&(t=Math.round(t*1.5)),i.hp-=t,i.flash=8,Oi(i.x,i.y+i.h+.3,i.z,(s?"!":"")+t,s?"#ffd76a":"#ffffff",s),e){let r=i.x-e.x,a=i.z-e.z,o=Math.hypot(r,a)||1,l=n?2:5;i.vx=r/o*l,i.vz=a/o*l,i.fly||(i.vy=3),i.kb=12}Ae.burst(i.x,i.y+i.h/2,i.z,i.blood,6,2.5),Snd.play("hit"),i.type==="goldbeetle"&&Ae.burst(i.x,i.y+.3,i.z,"#ffe27a",6,2,{glow:!0}),i.hp<=0&&p_(i,e&&e.drumKill)}function p_(i,t){Snd.play("kill"),Ae.burst(i.x,i.y+i.h/2,i.z,i.blood,18,3.5);for(let[e,n,s,r]of i.drops)Math.random()<r&&zi(e,irnd(n,s),i.x,i.y+.3,i.z);Math.random()<.12&&zi("larve",1,i.x,i.y+.3,i.z),i.type==="goldbeetle"&&(Kt("Goldk\xE4fer erwischt! Was f\xFCr ein Schatz.","#ffd76a"),Ce("gold")),R.kills++,Ce("kill_"+i.type),t&&Ce("drumKills"),tr(i)}var m_=(i,t)=>Math.hypot(t.x-i.x,t.y-i.y,t.z-i.z);function _p(i){for(let t of R.enemies){if(t===i)continue;let e=i.x-t.x,n=i.z-t.z,s=Math.hypot(e,n),r=i.hw+t.hw+.1;if(s<r&&Math.abs(i.y-t.y)<1){let a=(r-s)/r*1.5;s>.001?(i.vx+=e/s*a,i.vz+=n/s*a):(i.vx+=Math.random()-.5,i.vz+=Math.random()-.5)}}}function Sp(i,t,e,n){i.t++,i.flash>0&&i.flash--,i.cd>0&&i.cd--,i.kb>0&&i.kb--;let s=e.dead?999:m_(i,e),r=e.x-i.x,a=e.z-i.z,o=Math.hypot(r,a)||1;if(s>90){tr(i);return}if(i.fly){let f=0,d=0,g=0;if(i.ai==="bat")s<16&&(n||i.y<W.surfaceY(i.x,i.z)-4)?(f=r/o,g=a/o,d=(e.y+.3-i.y)*.6+Math.sin(i.t*.2)*1.2):(f=Math.sin(i.t*.03+i.wander),g=Math.cos(i.t*.027),d=Math.sin(i.t*.05)*.6);else if(i.type==="hawklet")if(s<30)if(i.cd<=0&&s<14&&(i.dive=40,i.cd=150,Snd.play("screech")),i.dive>0)i.dive--,f=r/o*1.5,g=a/o*1.5,d=(e.y+.3-i.y)*1.5;else{let v=i.t*.02;f=Math.cos(v),g=Math.sin(v),d=(e.y+6-i.y)*.4}else f=Math.cos(i.t*.01),g=Math.sin(i.t*.01),d=0;else s<14?(f=r/o,g=a/o,d=(e.y+.4-i.y)*.8+Math.sin(i.t*.15)*.6):(f=Math.sin(i.t*.02+i.wander),g=Math.cos(i.t*.023),d=(W.surfaceY(i.x,i.z)+3-i.y)*.3);o<i.hw+.5&&i.type!=="hawklet"&&(f*=.2,g*=.2),_p(i),i.kb<=0?(i.vx+=(f*i.spd-i.vx)*.06,i.vy+=(d*i.spd*.6-i.vy)*.06,i.vz+=(g*i.spd-i.vz)*.06):(i.vx*=.9,i.vz*=.9,i.vy*=.9),Pn(i,t),(i.hitX||i.hitZ)&&(i.vy+=.5)}else{let f=0,d=0,g=0;i.ai==="flee"?s<10?(d=-r/o,g=-a/o,f=1):(d=Math.sin(i.t*.01+i.wander),g=Math.cos(i.t*.013),f=.3):s<(i.ai==="leap"?18:11)&&!e.dead?(d=r/o,g=a/o,f=1):(i.t%180===0&&(i.wander=Math.random()*6.28),d=Math.sin(i.wander),g=Math.cos(i.wander),f=i.t%180<90?.35:0),o<i.hw+.45&&i.ai!=="flee"&&(f=0),_p(i),i.kb<=0?(i.vx+=(d*i.spd*f-i.vx)*.15,i.vz+=(g*i.spd*f-i.vz)*.15):(i.vx*=.92,i.vz*=.92),i.vy-=21*t,i.ai==="leap"&&i.onGround&&s<5&&i.cd<=0&&!e.dead&&(i.vy=6.5,i.vx=r/o*i.spd*1.6,i.vz=a/o*i.spd*1.6,i.cd=90,Snd.play("jump")),i.onGround&&(i.hitX||i.hitZ)&&f>0&&(i.vy=6.2),Pn(i,t),W.get(Math.floor(i.x),Math.floor(i.y+.1),Math.floor(i.z))===28&&(i.vy=Math.max(i.vy,1.5))}Math.hypot(i.vx,i.vz)>.2&&(i.yaw=Math.atan2(i.vx,i.vz)),i.dmg>0&&!e.dead&&s<i.hw+.45&&Math.abs(e.y+.25-(i.y+i.h/2))<i.h/2+.45&&bs(e,i.dmg,i);let l=i.model,c=l.root;c.position.set(i.x,i.y,i.z);let h=i.yaw-c.rotation.y;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;c.rotation.y+=h*.2;let u=l.p;if(u.wingL){let f=Math.sin(i.t*(i.type==="wasp"?1.6:.5))*.8;u.wingL.rotation.z=f,u.wingR.rotation.z=-f}if(i.type==="snake")for(let f=0;f<6;f++)u["seg"+f].position.x=Math.sin(i.t*.2-f*.9)*.08*(Math.hypot(i.vx,i.vz)>.2?1:.3);for(let f=0;f<4;f++)for(let d of[-1,1,""]){let g=u["leg"+f+d];g&&(g.rotation.x=Math.sin(i.t*.5+f)*.5*(Math.hypot(i.vx,i.vz)>.2?1:0))}u.body&&!i.fly&&(u.body.position.y=(u.body.userData.y0??=u.body.position.y)+(i.ai==="leap"&&!i.onGround?.05:0)),l.shade(i.x,i.y+i.h,i.z,i.flash>0?.8:0)}function bp(i,t){if(R.frame%40||i.dead)return;let e=W.surfaceY(i.x,i.z)-i.y,n=R.boss?2:e>12?8:t?10:6;if(R.enemies.filter(u=>!u.minion).length>=n||Math.random()<.3||R.playTime<1200)return;let s=Math.random()*Math.PI*2,r=rnd(18,34),a=Math.floor(i.x+Math.cos(s)*r),o=Math.floor(i.z+Math.sin(s)*r);if(a<2||o<2||a>=ft-2||o>=Ht-2)return;let l,c;if(e<10){if(c=W.topSolid(a,o)+1,c<=Pi)return;let u=W.biomeAt(a,o);t?l=pick(["marten","marten","bat","bat","beetle","spider"]):u===3?l=pick(["snake","snake","wasp","beetle"]):u===2?l=pick(["beetle","hawklet","wasp"]):l=pick(["beetle","beetle","wasp","wasp","snake"]),!t&&Math.random()<.05&&!R.enemies.some(f=>f.type==="goldbeetle")&&(l="goldbeetle",Kt("Ein Goldk\xE4fer! Schnapp ihn dir!","#ffd76a")),l==="hawklet"&&R.enemies.some(f=>f.type==="hawklet")&&(l="wasp"),ws[l].fly&&(c+=irnd(2,6))}else{l=i.y<20?pick(["spider","spider","bat","beetle"]):pick(["beetle","beetle","bat","snake","spider"]),c=-1;for(let f=0;f<16;f++){let d=Math.floor(i.y)+irnd(-8,8);if(W.get(a,d,o)===AIR&&W.get(a,d+1,o)===AIR&&Fe[W.get(a,d-1,o)]){c=d;break}}if(c<0)return}let h=ws[l];$s(h,a+.5,c,o+.5)&&js(l,a+.5,c+.02,o+.5)}var Mp={};function zi(i,t,e,n,s){let r=Mp[i];r||(r=Mp[i]=new Ir({map:xp(i),transparent:!0,alphaTest:.3}));let a=new _a(r.clone());a.scale.set(.42,.42,1),R.scene.add(a);let o={id:i,n:t,x:e,y:n,z:s,vx:rnd(-1.5,1.5),vy:rnd(2,4),vz:rnd(-1.5,1.5),hw:.12,h:.24,age:0,sprite:a,held:!1,magnet:!1};return R.drops.push(o),o}function wp(i,t){for(let e of R.drops){if(e.age++,!e.held){let a=Math.hypot(t.x-e.x,t.y+.25-e.y,t.z-e.z);if(!t.dead&&(e.magnet||a<2.2&&e.age>25)&&ro(t.inv,e.id)){e.magnet=!0;let o=9/Math.max(.4,a);if(e.vx=(t.x-e.x)*o*.5,e.vy=(t.y+.3-e.y)*o*.5,e.vz=(t.z-e.z)*o*.5,e.x+=e.vx*i,e.y+=e.vy*i,e.z+=e.vz*i,a<.45){let l=ci(t.inv,e.id,e.n);l<e.n&&(Snd.play("pickup"),Oi(t.x,t.y+.8,t.z,"+"+(e.n-l)+" "+IT[e.id].n,"#f3e3c3")),e.n=l,l?e.magnet=!1:e.dead=!0}}else e.vy-=18*i,e.vx*=.96,e.vz*=.96,Pn(e,i),e.onGround&&(e.vx*=.8,e.vz*=.8);e.age>3600*5&&(e.dead=!0)}let n=e.sprite;n.position.set(e.x,e.y+.2+Math.sin(e.age*.06)*.05,e.z);let s=W.light(Math.floor(e.x),Math.floor(e.y+.2),Math.floor(e.z)),r=Math.max(.25,Math.max((s>>4)/15,(s&15)/15));n.material.color.setRGB(r,r,r)}for(let e of R.drops)e.dead&&(R.scene.remove(e.sprite),e.sprite.material.dispose());R.drops=R.drops.filter(e=>!e.dead)}function Tp(i,t,e){let n=t<W.surfaceY(i,e)-10,s=[["larve",1,3,.8],["harz",1,3,.6],["beere",2,4,.45],["bernstein",1,3,.35],["herzwurzel",1,1,.08]];n&&s.push(["eisen",2,5,.4],["fackel",3,6,.4],["kristall",1,3,.18],["seide",1,2,.2]);let r=!1;for(let[a,o,l,c]of s)Math.random()<c&&(zi(a,irnd(o,l),i+.5,t+.5,e+.5),r=!0);r||zi("larve",1,i+.5,t+.5,e+.5),W.get(i,t,e)!==AIR&&W.set(i,t,e,AIR),Oi(i+.5,t+1,e+.5,"Nest gepl\xFCndert!","#ffe08a"),Ce("nests"),Snd.play("pickup")}function yp(i,t,e,n,s,r,a,o,l){let c=new Me(new Pe(i==="wind"?.5:.12,i==="wind"?.5:.12,i==="wind"?.5:.45),new Di({color:l||16777215,transparent:!0,opacity:i==="wind"?.5:1}));R.scene.add(c),R.projs.push({kind:i,x:t,y:e,z:n,vx:s,vy:r,vz:a,dmg:o,life:240,m:c})}function Ep(i,t){for(let e of R.projs)e.x+=e.vx*i,e.y+=e.vy*i,e.z+=e.vz*i,e.life--,e.kind==="feather"&&(e.vy-=2*i),e.m.position.set(e.x,e.y,e.z),e.m.lookAt(e.x+e.vx,e.y+e.vy,e.z+e.vz),e.kind==="wind"&&(e.m.rotation.z+=.3,e.m.scale.setScalar(1+Math.sin(e.life*.3)*.2)),W.solidAt(Math.floor(e.x),Math.floor(e.y),Math.floor(e.z))&&e.kind!=="wind"&&(e.life=0,Ae.burst(e.x,e.y,e.z,"#c9b08a",4,1.5)),!t.dead&&Math.hypot(t.x-e.x,t.y+.25-e.y,t.z-e.z)<.5&&(bs(t,e.dmg,{x:e.x-e.vx,z:e.z-e.vz},R.boss&&R.boss.alive?{kind:"boss",name:ki[R.boss.kind].name}:{kind:"proj",name:e.kind==="wind"?"einem Windsto\xDF":"einer Feder"}),e.life=0);for(let e of R.projs)e.life<=0&&(R.scene.remove(e.m),e.m.geometry.dispose(),e.m.material.dispose());R.projs=R.projs.filter(e=>e.life>0)}function Ap(i){let e=0;for(let n of R.enemies.slice())Math.hypot(n.x-i.x,n.y-i.y,n.z-i.z)<5.5&&(wu(n,14+BEAKS[i.beak].dmg,{x:i.x,z:i.z,drumKill:!0}),e++);if(R.boss&&R.boss.alive){let n=R.boss.center();Math.hypot(n[0]-i.x,n[1]-i.y,n[2]-i.z)<5.5+2&&R.boss.hurt(14+BEAKS[i.beak].dmg,i)}for(let n=0;n<40;n++){let s=n/40*Math.PI*2;Ae.add(i.x,i.y+.3,i.z,Math.cos(s)*7,.5,Math.sin(s)*7,"#ffe9b0",.08,26,{grav:0,drag:.92,glow:!0})}Snd.play("boom"),sn(.4),e&&Oi(i.x,i.y+1.2,i.z,"Trommelwirbel!","#ffd76a",!0),Ce("drums")}var Tu=[{g:{chitin:5},o:"bernstein",n:1},{g:{stachel:3},o:"bernstein",n:1},{g:{harz:6},o:"bernstein",n:1},{g:{eisen:2},o:"bernstein",n:1},{g:{bernstein:1},o:"fackel",n:8},{g:{bernstein:2},o:"plattform",n:12},{g:{bernstein:3},o:"larvenbrei",n:2},{g:{bernstein:3},o:"nistplatz",n:1},{g:{bernstein:10},o:"herzwurzel",n:1,daily:!0}],g_=["Bernstein gegen Fackeln - fairer geht es nicht!","Ich laufe kopf\xFCber den Stamm hinab. Du nicht, was?","Nachts schlafe ich in meiner H\xF6hle. Solltest du auch.","Die K\xE4ferk\xF6nigin mag Borkenk\xF6der. Ganz sicher.","Chitin, Stacheln, Harz - ich nehme alles!","Tief unten soll ein Wurm so gro\xDF wie ein Baum hausen.","Ein Kleiber verklebt sein Nest mit Lehm. Klug, oder?","Herzwurzeln sind selten. Eine pro Tag, mehr gibt es nicht.","Hast du die alten Spechth\xF6hlen unter der Erde gesehen?","Wenn du am Stamm trommelst, zittern alle K\xE4fer!"],hi={k:null,init(){this.k&&this.k.model&&R.scene.remove(this.k.model.root);let i=W.spawn[0]+5,t=W.spawn[2]-3,e=W.surfaceY(i,t)+1;t:for(let n=3;n<14;n++)for(let s=0;s<16;s++){let r=Math.floor(W.spawn[0]+Math.cos(s/16*6.283)*n),a=Math.floor(W.spawn[2]+Math.sin(s/16*6.283)*n),o=W.surfaceY(r,a);if(W.get(r,o+1,a)===AIR&&W.get(r,o+2,a)===AIR&&W.get(r,o,a)!==28&&Math.abs(o-W.spawn[1])<4){i=r,t=a,e=o+1;break t}}this.k={home:[i,t],x:i+.5,y:e,z:t+.5,vx:0,vy:0,vz:0,hw:.18,h:.4,stepUp:!0,yaw:0,t:0,walk:0,say:"",sayT:0,model:ap()},R.scene.add(this.k.model.root)},near(i){let t=this.k;return t&&Math.hypot(i.x-t.x,i.y-t.y,i.z-t.z)<2.6},update(i,t,e){let n=this.k;if(!n)return;n.t++,e?(n.walk=0,n.yaw=Math.atan2(i.x-n.x,i.z-n.z)):n.walk?(n.vx=Math.sin(n.dir)*1,n.vz=Math.cos(n.dir)*1,n.yaw=n.dir,Math.hypot(n.x-n.home[0],n.z-n.home[1])>6&&(n.dir=Math.atan2(n.home[0]-n.x,n.home[1]-n.z)),Math.random()<.01&&(n.walk=0)):(n.vx=n.vz=0,Math.random()<.008&&(n.walk=1,n.dir=Math.random()*6.28),this.near(i)&&(n.yaw=Math.atan2(i.x-n.x,i.z-n.z))),n.vy-=21*t,Pn(n,t),n.onGround&&(n.hitX||n.hitZ)&&(n.vy=6),n.sayT>0&&n.sayT--,this.near(i)&&!n.sayT&&Math.random()<.004&&(n.say=pick(g_),n.sayT=300);let s=n.model,r=s.root;r.position.set(n.x,n.y,n.z);let a=n.yaw-r.rotation.y;for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;r.rotation.y+=a*.2;let o=n.walk?Math.abs(Math.sin(n.t*.35))*.06:0;s.p.body.position.y=.16+o,s.p.head.rotation.x=Math.sin(n.t*.04)*.1,s.shade(n.x,n.y+.3,n.z)}};T;clamp;var Ki=(i,t=3)=>(Math.round(i*10**t)/10**t).toFixed(t),Ru=i=>{let t=Math.floor((i%1+1)%1*1440);return String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0")},Rp=i=>Math.round(((i-.25)%1+1)%1*24e3),x_=i=>((i/24e3+.25)%1+1)%1;function Cp(){let i=-Math.sin(lt.yaw),t=-Math.cos(lt.yaw);return Math.abs(t)>=Math.abs(i)?t<0?"Norden (-Z)":"S\xFCden (+Z)":i>0?"Osten (+X)":"Westen (-X)"}var Yr={on:!1,chunks:!1,boxes:!1,help:!1,f3Held:!1,combo:!1,gpu:null,lines:null,boxPool:[],input(i,t){t.F3&&(this.f3Held=!0,this.combo=!1),this.f3Held&&i.F3&&(t.KeyG&&(this.chunks=!this.chunks,this.combo=!0,Kt("Chunkgrenzen "+(this.chunks?"an":"aus"),"#c9e88a"),t.KeyG=!1),t.KeyB&&(this.boxes=!this.boxes,this.combo=!0,Kt("Hitboxen "+(this.boxes?"an":"aus"),"#c9e88a"),t.KeyB=!1),t.KeyQ&&(this.help=!this.help,this.combo=!0,t.KeyQ=!1)),this.f3Held&&!i.F3&&(this.f3Held=!1,this.combo||(this.on=!this.on))},gpuName(){if(this.gpu)return this.gpu;try{let i=Dt.renderer.getContext(),t=i.getExtension("WEBGL_debug_renderer_info");this.gpu=String(t?i.getParameter(t.UNMASKED_RENDERER_WEBGL):i.getParameter(i.RENDERER)).replace(/ANGLE \((.*)\)/,"$1").slice(0,60)}catch{this.gpu="unbekannt"}return this.gpu},update3D(i){if(!this.lines){let e=[],n=[];for(let r=0;r<=3;r++)for(let a=0;a<=3;a++){let o=(r===1||r===2)&&(a===1||a===2);e.push((r-1)*qt,0,(a-1)*qt,(r-1)*qt,Wt,(a-1)*qt);let l=o?[1,.85,.2]:[.3,.5,1];n.push(...l,...l)}for(let r=0;r<=Wt;r+=qt){let a=[[0,0,qt,0],[qt,0,qt,qt],[qt,qt,0,qt],[0,qt,0,0]];for(let[o,l,c,h]of a)e.push(o,r,l,c,r,h),n.push(1,.85,.2,1,.85,.2)}let s=new li;s.setAttribute("position",new De(e,3)),s.setAttribute("color",new De(n,3)),this.lines=new fs(s,new qn({vertexColors:!0,transparent:!0,opacity:.8,depthTest:!0})),this.lines.frustumCulled=!1,Dt.scene.add(this.lines)}this.lines.visible=this.chunks,this.chunks&&this.lines.position.set(Math.floor(i.x/qt)*qt,0,Math.floor(i.z/qt)*qt);let t=[];if(this.boxes){for(let e of R.enemies)t.push([e.x,e.y,e.z,e.hw,e.h,16777215]);for(let e of R.drops)t.push([e.x,e.y-.12,e.z,.12,.24,10412154]);for(let e of ct.peers.values())e.P&&t.push([e.P.x,e.P.y,e.P.z,e.P.hw||.2,e.P.h||.5,8046847]);if((lt.fp===!1||lt.front)&&t.push([i.x,i.y,i.z,i.hw,i.h,16766826]),R.boss&&R.boss.alive&&R.boss.hitboxes)for(let e of R.boss.hitboxes())t.push([e[0],e[1]-e[3],e[2],e[3],e[3]*2,16738906])}for(;this.boxPool.length<t.length;){let e=new fs(new ks(new Pe(1,1,1)),new qn({color:16777215}));e.frustumCulled=!1,Dt.scene.add(e),this.boxPool.push(e)}this.boxPool.forEach((e,n)=>{let s=t[n];e.visible=!!s,s&&(e.position.set(s[0],s[1]+s[4]/2,s[2]),e.scale.set(s[3]*2,s[4],s[3]*2),e.material.color.setHex(s[5]))})},draw(i,t){if(this.help&&this.drawHelp(),!this.on)return;let e=Dt.renderer.info,n=Math.floor(i.x),s=Math.floor(i.y),r=Math.floor(i.z),a=Math.hypot(i.vx,i.vz),o=["Peckventure 3D "+t.version+" ("+(ct.on?ct.isHost?"Mehrspieler, Host":ct.dedicated?"Server: "+(ct.server||"?"):"Mehrspieler":"Einzelspieler")+")",(t.fps||"--")+" FPS \xB7 Aufl\xF6sung "+Math.round(Dt.dynScale*(opts.res3||1)*100)+"% \xB7 Sichtweite "+(opts.rd3||96),"Zeichenaufrufe "+e.render.calls+" \xB7 Dreiecke "+Math.round(e.render.triangles/1e3)+"k","Gegner "+R.enemies.length+" \xB7 Items "+R.drops.length+(R.boss?" \xB7 Boss aktiv":"")+(ct.on?" \xB7 Spieler "+(ct.peers.size+1):""),"","XYZ: "+Ki(i.x)+" / "+Ki(i.y)+" / "+Ki(i.z),"Block: "+n+" "+s+" "+r,"Chunk: "+Math.floor(n/qt)+" "+Math.floor(s/qt)+" "+Math.floor(r/qt)+" (in Chunk "+(n%qt+qt)%qt+" "+(s%qt+qt)%qt+" "+(r%qt+qt)%qt+")","Blickrichtung: "+Cp()+" ("+Ki((-lt.yaw*180/Math.PI%360+540)%360-180,1)+" / "+Ki(lt.pitch*180/Math.PI,1)+")","Biom: "+((ts[W.biomeAt(i.x,i.z)]||{}).n||"?"),"Oberfl\xE4che "+W.surfaceY(i.x,i.z)+" \xB7 Meeresspiegel "+Pi+" \xB7 Welt "+ft+"x"+Wt+"x"+Ht,"Tag "+R.day+", "+Ru(R.time)+" Uhr (Zeit "+Rp(R.time)+")","Wetter: "+(t.weather().target>.75?"Gewitter":t.weather().target>0?"Regen":"klar"),"Modus: "+(R.mode==="creative"?"Kreativ":"\xDCberleben")+(i.fly?" \xB7 fliegt":"")+(i.sprint?" \xB7 sprintet":"")+(i.cling?" \xB7 klettert":i.gliding?" \xB7 gleitet":i.swim?" \xB7 schwimmt":i.onGround?" \xB7 am Boden":" \xB7 in der Luft"),"Tempo: "+Ki(a,2)+" m/s \xB7 f\xE4llt "+Ki(-Math.min(0,i.vy),2)+" m/s"],l=performance.memory,c=i.target,h=["JavaScript: "+(l?Math.round(l.usedJSHeapSize/1048576)+" / "+Math.round(l.jsHeapSizeLimit/1048576)+" MB":"unbekannt"),"Geometrien "+e.memory.geometries+" \xB7 Texturen "+e.memory.textures,"","Anzeige: "+innerWidth+"x"+innerHeight+" \xB7 Sichtfeld "+Math.round(Dt.camera.fov),this.gpuName(),"","Seed: "+W.seed];if(c&&c.kind==="block"){let f=T[c.id]||{};h.push("","Ziel-Block: "+c.x+" "+c.y+" "+c.z,(f.n||"?")+" (#"+c.id+")","H\xE4rte "+f.hard+" \xB7 Stufe "+(f.tier||0)+(f.tier>BEAKS[i.beak].tier?" (zu hart)":""));let d=W.dmg.get(W.idx(c.x,c.y,c.z));d&&h.push("Besch\xE4digt "+Math.round(100*d/f.hard)+"%")}else c&&c.kind==="ent"&&h.push("","Ziel: "+(c.e.n||"Boss"),"Leben "+Math.ceil(c.e.hp)+" / "+c.e.maxhp);let u=(f,d)=>{let g=2;for(let v of f){if(v){let p=textW(v)+4,m=d?VW-p-2:2;ctx.fillStyle="rgba(16,12,10,0.72)",ctx.fillRect(m,g,p,10),text(v,d?VW-4:4,g+1,"#ececec",1,d?2:0,!1)}g+=10}};u(o,!1),u(h,!0),text("F3+G Chunkgrenzen \xB7 F3+B Hitboxen \xB7 F3+Q Hilfe",4,VH-10,"rgba(236,236,236,0.7)",1,0,!1)},drawHelp(){let i=["Tastenk\xFCrzel","F1  Anzeige aus-/einblenden","F2  Bildschirmfoto","F3  Debug-Anzeige","F3+G  Chunkgrenzen","F3+B  Hitboxen","F3+Q  diese Hilfe","F5  Kameraperspektive","F11  Vollbild","T / Enter  Chat \xB7 /  Befehl","Strg oder 2x W  Sprinten","2x Leertaste  Fliegen (Kreativ)"],e=i.length*10+8,n=VW-170-4,s=VH-e-40;ctx.fillStyle="rgba(16,12,10,0.8)",ctx.fillRect(n,s,170,e),i.forEach((r,a)=>text(r,n+6,s+5+a*10,a?"#ececec":"#ffd76a",1,0,!1))}};function Ip(i){let t=Dt.renderer.domElement,e=document.createElement("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0),i&&(n.imageSmoothingEnabled=!1,n.drawImage(cv,0,0,e.width,e.height));let s=e.toDataURL("image/png"),r=new Date,a=l=>String(l).padStart(2,"0"),o="Peckventure_"+r.getFullYear()+"-"+a(r.getMonth()+1)+"-"+a(r.getDate())+"_"+a(r.getHours())+"."+a(r.getMinutes())+"."+a(r.getSeconds())+".png";if(window.peckDesktop&&window.peckDesktop.saveShot)window.peckDesktop.saveShot(o,s).then(l=>Kt(l&&l.ok?"Bildschirmfoto gespeichert: "+o:"Bildschirmfoto fehlgeschlagen",l&&l.ok?"#9ee07a":"#ff6a5a"));else{let l=document.createElement("a");l.href=s,l.download=o,document.body.appendChild(l),l.click(),l.remove(),Kt("Bildschirmfoto: "+o,"#9ee07a")}}var v_={survival:"survival",s:"survival",0:"survival",\u00FCberleben:"survival",ueberleben:"survival",creative:"creative",c:"creative",1:"creative",kreativ:"creative"};function y_(i){i=i.toLowerCase();let t=Object.keys(IT);return t.find(e=>e.toLowerCase()===i)||t.find(e=>IT[e].n.toLowerCase()===i.replace(/_/g," "))||t.find(e=>e.toLowerCase().startsWith(i))||t.find(e=>IT[e].n.toLowerCase().startsWith(i.replace(/_/g," ")))||t.find(e=>IT[e].n.toLowerCase().includes(i.replace(/_/g," ")))}function Eu(i,t){return i==null?NaN:i.startsWith("~")?t+(i.length>1?parseFloat(i.slice(1)):0):parseFloat(i)}var Nc={history:[],hi:-1,list:{help:{a:[],d:"Alle Befehle anzeigen"},gamemode:{a:["survival|creative"],d:"Spielmodus wechseln (auch /gm 0 oder 1)",cheat:!0},tp:{a:["x y z"],d:"Teleportieren (~ = relativ), /tp spawn",cheat:!0},time:{a:["set day|noon|night|midnight|<zahl>","add <zahl>","query"],d:"Tageszeit (0 = 6 Uhr, 6000 = Mittag)",cheat:!0,host:!0},weather:{a:["clear|rain|thunder"],d:"Wetter \xE4ndern",cheat:!0,host:!0},give:{a:["<item> [anzahl]"],d:"Gegenstand geben (Name oder ID)",cheat:!0},items:{a:["[suche]"],d:"Gegenstands-IDs auflisten"},summon:{a:["<gegner>"],d:"Gegner erscheinen lassen",cheat:!0,host:!0},kill:{a:[],d:"Dich selbst besiegen"},heal:{a:[],d:"Leben und Ausdauer auff\xFCllen",cheat:!0},clear:{a:[],d:"Rucksack leeren",cheat:!0},spawnpoint:{a:[],d:"Aufwachpunkt hierher setzen"},seed:{a:[],d:"Weltsamen anzeigen"},pos:{a:[],d:"Eigene Position anzeigen"}},say(i,t){ct.say(null,i,t||"#c9d4ff")},run(i,t){let e=t.P;this.history.push(i),this.history.length>30&&this.history.shift(),this.hi=-1;let n=i.slice(1).trim().split(/\s+/),s=(n.shift()||"").toLowerCase();s==="gm"&&(s="gamemode"),s==="teleport"&&(s="tp"),s==="?"&&(s="help");let r=this.list[s];if(ct.say(null,i,"#8a8a8a"),!r){this.say("Unbekannter Befehl: /"+s+" - /help zeigt alle Befehle","#ff8a7a");return}if(r.cheat&&ct.on&&!ct.isHost){this.say("Diesen Befehl kann nur der Gastgeber der Welt benutzen.","#ff8a7a");return}if(r.host&&ct.dedicated){this.say("Zeit, Wetter und Gegner steuert der Server.","#ff8a7a");return}r.cheat&&(R.cheats=!0);let a=t.weather();switch(s){case"help":for(let o in this.list)this.say("/"+o+(this.list[o].a.length?" "+this.list[o].a[0]:"")+" - "+this.list[o].d,"#e0e0e0");break;case"gamemode":{let o=v_[(n[0]||"").toLowerCase()];if(!o){this.say("Benutzung: /gamemode survival oder /gamemode creative","#ff8a7a");break}Cu(e,o),this.say("Spielmodus: "+(o==="creative"?"Kreativ":"\xDCberleben"),"#9ee07a");break}case"tp":{if((n[0]||"").toLowerCase()==="spawn"){[e.x,e.y,e.z]=[e.spawn[0]+.5,e.spawn[1]+.05,e.spawn[2]+.5],e.vx=e.vy=e.vz=0,this.say("Zum Aufwachpunkt teleportiert.","#9ee07a");break}let o=Eu(n[0],e.x),l=Eu(n[1],e.y),c=Eu(n[2],e.z);if([o,l,c].some(isNaN)){this.say("Benutzung: /tp x y z (z. B. /tp ~ ~10 ~)","#ff8a7a");break}e.x=clamp(o,.5,ft-.5),e.y=clamp(l,1,Wt+40),e.z=clamp(c,.5,Ht-.5),e.vx=e.vy=e.vz=0,e.cling=null,this.say("Teleportiert nach "+Ki(e.x,1)+" "+Ki(e.y,1)+" "+Ki(e.z,1),"#9ee07a");break}case"time":{let o=(n[0]||"query").toLowerCase(),l=(n[1]||"").toLowerCase(),c={day:1e3,tag:1e3,morning:0,morgen:0,noon:6e3,mittag:6e3,night:13e3,nacht:13e3,midnight:18e3,mitternacht:18e3,evening:12e3,abend:12e3};if(o==="query"){this.say("Tag "+R.day+", "+Ru(R.time)+" Uhr (Zeit "+Rp(R.time)+")","#e0e0e0");break}let h=c[l]!=null?c[l]:parseFloat(l);if(isNaN(h)){this.say("Benutzung: /time set day|night|<zahl> oder /time add <zahl>","#ff8a7a");break}if(o==="add"){let u=R.time+h/24e3;R.day+=Math.floor(u),R.time=(u%1+1)%1}else if(o==="set")R.time=x_(h);else{this.say("Benutzung: /time set|add|query","#ff8a7a");break}ct.on&&ct.isHost&&ct.handlers.timeMsg&&ct.send(ct.handlers.timeMsg()),this.say("Zeit: "+Ru(R.time)+" Uhr","#9ee07a");break}case"weather":{let o=(n[0]||"").toLowerCase(),l={clear:0,klar:0,sonne:0,rain:.6,regen:.6,thunder:1,gewitter:1}[o];if(l==null){this.say("Benutzung: /weather clear|rain|thunder","#ff8a7a");break}a.target=l,a.t=3600*5,l===0&&(a.rain=Math.min(a.rain,.3)),ct.on&&ct.isHost&&ct.handlers.timeMsg&&ct.send(ct.handlers.timeMsg()),this.say("Wetter: "+(l===0?"klar":l<1?"Regen":"Gewitter"),"#9ee07a");break}case"give":{if(!n[0]){this.say("Benutzung: /give <item> [anzahl] - /items zeigt die IDs","#ff8a7a");break}let o=y_(n[0]);if(!o){this.say("Unbekannter Gegenstand: "+n[0],"#ff8a7a");break}let l=clamp(parseInt(n[1]||"1",10)||1,1,999),c=ci(e.inv,o,l);this.say(l-c+"x "+IT[o].n+" erhalten"+(c?" (Rucksack voll)":""),"#9ee07a");break}case"items":{let o=(n[0]||"").toLowerCase(),l=Object.keys(IT).filter(c=>!o||c.toLowerCase().includes(o)||IT[c].n.toLowerCase().includes(o));for(let c=0;c<l.length;c+=6)this.say(l.slice(c,c+6).join(", "),"#e0e0e0");l.length||this.say("Nichts gefunden.","#ff8a7a");break}case"summon":{let o=(n[0]||"").toLowerCase(),l=Object.keys(ws).find(f=>f===o||ws[f].n.toLowerCase().startsWith(o));if(!o||!l){this.say("Gegner: "+Object.keys(ws).join(", "),"#ff8a7a");break}let c=2.5,h=e.x-Math.sin(lt.yaw)*c,u=e.z-Math.cos(lt.yaw)*c;js(l,h,e.y+.5,u),this.say(ws[l].n+" erscheint.","#9ee07a");break}case"kill":e.dead||(e.lastCause={kind:"cmd"},e.hp=0,t.killPlayer(e));break;case"heal":e.hp=e.maxhp,e.sta=999,this.say("Geheilt.","#9ee07a");break;case"clear":e.inv.fill(null),this.say("Rucksack geleert.","#9ee07a");break;case"spawnpoint":e.spawn=[Math.floor(e.x),Math.floor(e.y),Math.floor(e.z)],this.say("Aufwachpunkt gesetzt: "+e.spawn.join(" "),"#9ee07a");break;case"seed":this.say("Seed: "+W.seed,"#e0e0e0");break;case"pos":this.say("Position: "+Ki(e.x,1)+" "+Ki(e.y,1)+" "+Ki(e.z,1)+" \xB7 "+Cp(),"#e0e0e0");break}},recall(i){return this.history.length?(this.hi=this.hi<0?i<0?this.history.length-1:-1:this.hi+i,this.hi<0||this.hi>=this.history.length?(this.hi=-1,""):this.history[this.hi]):null}};function Cu(i,t){R.mode=t,t!=="creative"?i.fly=!1:i.hp=i.maxhp}var Au=null;function Lp(){return Au||(Au=Object.keys(IT).sort((i,t)=>(IT[i].tile!=null?0:1)-(IT[t].tile!=null?0:1))),Au}var Yi={me:"#ff3a3a",peer:"#7aff8a",sleep:"#ffd76a",kuno:"#7fa8e0",room:"#c9a26a",boss:"#ff8a00"},__=[["#5fa83a","Wiese"],["#3f8a2e","Laubwald"],["#8cc04a","Birkenhain"],["#d8742a","Herbstwald"],["#2b5e48","Nadelwald"],["#4f7a3a","Moor"],["#e8f0f8","Schnee"],["#6d6f78","Fels"],["#d8c88a","Sand"],["#3a78c0","Wasser"]],it={wood0:"#1e120c",wood1:"#3a2618",wood2:"#5a3820",wood3:"#8a5a33",wood4:"#b07a45",ink:"#f3e3c3",dim:"#a8937a",gold:"#ffd76a",red:"#ff6a5a",green:"#9ee07a",slot:"#24170f"},Pc=[{t:"Picke 5 Holz von einem Baum",h:"Linksklick (halten) auf einen Stamm",ok:i=>Nn(i.inv,"holz")>=5||(R.stats.wood||0)>=5,r:[["harz",2]]},{t:"Kralle dich an einem Stamm fest",h:"Am Stamm W dr\xFCcken, dann hochklettern",ok:()=>R.stats.climbedOnce,r:[["larve",3]]},{t:"Schlecke eine Larve aus Morschholz",h:"Q zielt mit der Zunge auf graues Morschholz",ok:()=>R.stats.licked,r:[["beere",4]]},{t:"Stelle Bretter her",h:"Tab \xF6ffnet Rucksack und Werkbank",ok:()=>R.stats.craft_bretter,r:[["bretter",8]]},{t:"Stelle Fackeln her",h:"Holz + Harz an der Werkbank",ok:()=>R.stats.craft_fackel,r:[["fackel",6]]},{t:"Baue eine Schlafh\xF6hle",h:"10 Holz + 10 Laub, dann setzen (Rechtsklick)",ok:()=>R.stats.nest,r:[["larvenbrei",1]]},{t:"Besuche Kuno den Kleiber",h:"Er wohnt nahe deinem Startpunkt (blau auf der Karte)",ok:()=>R.stats.traded,r:[["bernstein",2]]},{t:"Trommle am Stamm",h:"Festkrallen, dann F: Schockwelle",ok:()=>R.stats.drums,r:[["chitin",4]]},{t:"Schmiede den Bernsteinschnabel",h:"Bernstein liegt gl\xFChend im Gestein",ok:i=>i.beak>=1,r:[["herzwurzel",1]]},{t:"Steige tief hinab (unter H\xF6he 20)",h:"Folge H\xF6hlen nach unten, nimm Fackeln mit",ok:()=>R.stats.deep,r:[["fackel",10]]},{t:"Besiege die Borkenk\xE4fer-K\xF6nigin",h:"Borkenk\xF6der an der Oberfl\xE4che benutzen",ok:()=>R.bosses.queen,r:[["herzwurzel",1]]},{t:"Besiege Nachtschwinge",h:"Mondfeder bei Nacht benutzen",ok:()=>R.bosses.owl,r:[["larvenbrei",3]]},{t:"Besiege den Erdwurm-Koloss",h:"Wurmk\xF6der tief unter der Erde",ok:()=>R.bosses.worm,r:[["kristall",6]]},{t:"Besiege den Habichtk\xF6nig",h:"Sturmfeder am Taghimmel",ok:()=>R.bosses.hawk,r:[]}];function Dp(i){let t=Pc[R.quest];if(t&&t.ok(i)){for(let[e,n]of t.r){let s=ci(i.inv,e,n);s&&zi(e,s,i.x,i.y+.5,i.z)}Snd.play("lvl"),Kt("Aufgabe erledigt: "+t.t+(t.r.length?"  (+"+t.r.map(([e,n])=>n+" "+IT[e].n).join(", ")+")":""),it.gold),R.quest++,R.questFlash=90}}var Zr=[{id:"pick",n:"Erster Pick",d:"Picke deinen ersten Block ab.",ok:i=>i.broke>=1},{id:"wood",n:"Holzwurm",d:"Picke 150 Holzbl\xF6cke.",ok:i=>i.wood>=150},{id:"fell",n:"Holzf\xE4ller",d:"F\xE4lle 10 B\xE4ume an der Wurzel.",ok:i=>i.felled>=10},{id:"night",n:"Nachtschw\xE4rmer",d:"\xDCberstehe deine erste Nacht.",ok:i=>i.days>=1},{id:"deep",n:"Tiefbohrer",d:"Steige unter H\xF6he 10 hinab.",ok:i=>i.deep10},{id:"nest",n:"Nestr\xE4uber",d:"Pl\xFCndere 10 Vogelnester.",ok:i=>i.nests>=10},{id:"drum",n:"Trommelwirbel",d:"Besiege 10 Gegner mit der Schockwelle.",ok:i=>i.drumKills>=10},{id:"tongue",n:"Lange Zunge",d:"Triff 25 Mal mit der Zunge.",ok:i=>i.tongue>=25},{id:"glide",n:"Segelflieger",d:"Gleite 30 Sekunden am St\xFCck.",ok:i=>i.glideMax>=1800},{id:"hunt",n:"Waldw\xE4chter",d:"Besiege 100 Gegner.",ok:()=>R.kills>=100},{id:"gold",n:"Goldrausch",d:"Fange einen Goldk\xE4fer.",ok:i=>i.gold>=1},{id:"trade",n:"Handelsvogel",d:"Tausche 10 Mal bei Kuno.",ok:i=>i.traded>=10},{id:"sleep",n:"Siebenschl\xE4fer",d:"Verschlafe 3 N\xE4chte.",ok:i=>i.slept>=3},{id:"queen",n:"K\xF6nigsm\xF6rder",d:"Besiege die Borkenk\xE4fer-K\xF6nigin.",ok:()=>R.bosses.queen},{id:"owl",n:"Lichtbringer",d:"Besiege Nachtschwinge.",ok:()=>R.bosses.owl},{id:"worm",n:"Wurmf\xE4nger",d:"Besiege den Erdwurm-Koloss.",ok:()=>R.bosses.worm},{id:"hawk",n:"Herr der L\xFCfte",d:"Besiege den Habichtk\xF6nig.",ok:()=>R.bosses.hawk},{id:"star",n:"Sternschnabel",d:"Stelle den Sternschnabel her.",ok:()=>R.P&&R.P.beak>=4}],kn={got:{},pop:[],load(){try{this.got=JSON.parse(localStorage.getItem("peckventure3d_ach")||"{}")}catch{this.got={}}},check(){for(let i of Zr)if(!this.got[i.id]&&i.ok(R.stats)){this.got[i.id]=Date.now(),this.pop.push({a:i,t:300}),Snd.play("win");try{localStorage.setItem("peckventure3d_ach",JSON.stringify(this.got))}catch{}}},count(){return Object.keys(this.got).length}},Z={inv:!1,chest:null,map:!1,shop:!1,held:null,tip:null,scroll:0,hoverKey:"",iconCache:{},selNameT:0,lastSel:-1,heart:null,heartE:null,layout:null,init(){let i=[".KK.KK.","KRRKRRK","KRWRRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."];this.heart=spriteFromMap(i,{K:"#1a0808",R:"#e0303a",W:"#ffb0b8"}),this.heartE=spriteFromMap(i,{K:"#1a0808",R:"#3a1418",W:"#4a1c20"}),this.cursor=spriteFromMap(["K.....","KK....","KWK...","KWWK..","KWWWK.","KWWKKK","KKWK..","..KK.."],{K:"#1a0c06",W:"#f3e3c3"})},icon(i){return Mu(i)},panel(i,t,e,n,s){i=Math.round(i),t=Math.round(t),ctx.fillStyle=it.wood0,ctx.fillRect(i-1,t-1,e+2,n+2),ctx.fillStyle=it.wood3,ctx.fillRect(i,t,e,n),ctx.fillStyle=it.wood4,ctx.fillRect(i,t,e,1),ctx.fillRect(i,t,1,n),ctx.fillStyle=it.wood2,ctx.fillRect(i,t+n-1,e,1),ctx.fillRect(i+e-1,t,1,n),ctx.fillStyle="rgba(58,38,24,0.94)",ctx.fillRect(i+3,t+3,e-6,n-6),ctx.fillStyle="rgba(0,0,0,0.25)",ctx.fillRect(i+3,t+3,e-6,1),ctx.fillStyle="rgba(255,220,160,0.035)";for(let r=t+8;r<t+n-4;r+=6)ctx.fillRect(i+4,r,e-8,1);ctx.fillStyle="#d9b56a";for(let[r,a]of[[i+1,t+1],[i+e-2,t+1],[i+1,t+n-2],[i+e-2,t+n-2]])ctx.fillRect(r,a,1,1);if(s){let r=textW(s)+12,a=Math.round(i+e/2-r/2);ctx.fillStyle=it.wood0,ctx.fillRect(a-1,t-6,r+2,12),ctx.fillStyle=it.wood2,ctx.fillRect(a,t-5,r,10),ctx.fillStyle=it.wood3,ctx.fillRect(a,t-5,r,1),text(s,i+e/2,t-3,it.gold,1,1)}},slot(i,t,e,n,s){ctx.fillStyle=n?it.gold:it.wood0,ctx.fillRect(i-1,t-1,e+2,e+2),ctx.fillStyle=n?"#8a6420":it.wood2,ctx.fillRect(i,t,e,e),ctx.fillStyle=s?"#3a2a1c":it.slot,ctx.fillRect(i+1,t+1,e-2,e-2),ctx.fillStyle="rgba(0,0,0,0.35)",ctx.fillRect(i+1,t+1,e-2,1)},item(i,t,e,n){if(!i)return;let s=this.icon(i.id),r=n>=18?2:1,a=(s.width>8,8*r);ctx.drawImage(s,Math.round(t+n/2-a/2),Math.round(e+n/2-a/2),a,a),i.n>1&&text(i.n,t+n-1,e+n-7,"#ffffff",1,2,"#000")},inRect(i,t,e,n){return mouse.x>=i&&mouse.x<i+e&&mouse.y>=t&&mouse.y<t+n},btn(i,t,e,n,s,r){r=r||{},i=Math.round(i),t=Math.round(t);let a=!r.disabled&&this.inRect(i,t,e,n),o=s+i+t;a&&this.hoverKey!==o&&(this.hoverKey=o,Snd.play("uiHover"));let l=a&&mouse.l?1:0;return ctx.fillStyle=it.wood0,ctx.fillRect(i-1,t-1+l,e+2,n+2),ctx.fillStyle=r.disabled?"#4a3a2c":a?"#a8703c":it.wood3,ctx.fillRect(i,t+l,e,n),ctx.fillStyle=a?"#d8a060":it.wood4,ctx.fillRect(i,t+l,e,1),ctx.fillStyle=it.wood2,ctx.fillRect(i,t+n-1+l,e,1),text(s,i+e/2,t+Math.round(n/2)-3+l,r.disabled?"#7a6a58":a?"#fff4d6":it.ink,1,1),a&&mouse.lp?(Snd.play("ui"),!0):!1},sign(i,t,e,n,s,r,a){i=Math.round(i),t=Math.round(t);let o=this.inRect(i,t,e,n),l="sign"+s;o&&this.hoverKey!==l&&(this.hoverKey=l,Snd.play("uiHover"));let c=o?Math.round(Math.sin(r)*1.5):0;ctx.fillStyle="#c9a26a";for(let u=t-10;u<t;u++)ctx.fillRect(i+10+(u>>1&1),u,1,1),ctx.fillRect(i+e-11+(u>>1&1),u,1,1);let h=i+c;return ctx.fillStyle=it.wood0,ctx.fillRect(h-1,t-1,e+2,n+2),ctx.fillStyle=o?"#b07a45":"#8a5a33",ctx.fillRect(h,t,e,n),ctx.fillStyle=o?"#d8a060":"#a8703c",ctx.fillRect(h,t,e,2),ctx.fillStyle="#5a3820",ctx.fillRect(h,t+n-2,e,2),ctx.fillStyle="rgba(60,30,10,0.35)",ctx.fillRect(h+4,t+5,e-8,1),ctx.fillRect(h+8,t+n-5,e-20,1),ctx.fillStyle="#3a2618",ctx.fillRect(h+10,t+2,1,1),ctx.fillRect(h+e-11,t+2,1,1),text(s,h+e/2,t+Math.round(n/2)-4-(a?3:0),o?"#fff4d6":"#2a160c",1,1,o?"#3a1e0c":"rgba(255,220,170,0.35)"),a&&text(a,h+e/2,t+n/2+2,o?"#ffe9b0":"#4a2a14",1,1,!1),o&&mouse.lp?(Snd.play("ui"),!0):!1},slider(i,t,e,n,s){let r=this.inRect(i-2,t-4,e+4,10);r&&mouse.lp&&(this.drag=s),mouse.l||(this.drag=null),this.drag===s&&(n=clamp((mouse.x-i)/e,0,1)),ctx.fillStyle=it.wood0,ctx.fillRect(i-1,t-1,e+2,4),ctx.fillStyle="#2a1a10",ctx.fillRect(i,t,e,2),ctx.fillStyle=it.gold,ctx.fillRect(i,t,Math.round(e*n),2);let a=Math.round(i+e*n);return ctx.fillStyle=it.wood0,ctx.fillRect(a-3,t-4,7,10),ctx.fillStyle=r||this.drag===s?"#d8a060":it.wood4,ctx.fillRect(a-2,t-3,5,8),n},drawHUD(i){if(!this.debug){let l=Math.ceil(i.maxhp/20);for(let g=0;g<l;g++){let v=6+g%10*8,p=6+Math.floor(g/10)*8;ctx.drawImage(this.heartE,v,p);let m=clamp(i.hp-g*20,0,20);if(m>0){let y=i.hp<i.maxhp*.25&&(R.frame>>4)%2?1:0,S=Math.ceil(7*m/20);ctx.drawImage(this.heart,0,0,S,7,v,p-y,S,7)}}let c=6+Math.ceil(l/10)*8+1;text(Math.ceil(i.hp)+"/"+i.maxhp,6+Math.min(10,l)*8+3,6,it.ink,1,0);let h=WINGS[i.wings],u=60;ctx.fillStyle=it.wood0,ctx.fillRect(15,c,u+2,6),ctx.fillStyle="#2a1a10",ctx.fillRect(16,c+1,u,4);let f=i.sta/h.sta;ctx.fillStyle=f<.25?"#e8702a":f<.5?"#e8c84a":"#9ee07a",ctx.fillRect(16,c+1,Math.round(u*f),4),ctx.fillStyle="rgba(255,255,255,0.3)",ctx.fillRect(16,c+1,Math.round(u*f),1);for(let g=1;g<5;g++)ctx.fillStyle="rgba(0,0,0,0.35)",ctx.fillRect(16+Math.round(u*g/5),c+1,1,4);ctx.drawImage(this.icon("upg_wings_"+i.wings),5,c-1);let d=(g,v,p,m,y,S)=>{ctx.fillStyle=it.wood0,ctx.fillRect(g-1,c+9,14,14),ctx.fillStyle=p>0?"#3a2a1c":S?"#a8703c":it.wood3,ctx.fillRect(g,c+10,12,12),p>0&&(ctx.fillStyle="rgba(0,0,0,0.5)",ctx.fillRect(g,c+10,12,Math.round(12*p/m))),text(v,g+6,c+13,p>0?"#7a6a58":it.ink,1,1),text(y,g+15,c+13,p>0?"#7a6a58":it.dim,1,0)};d(5,"Q",i.tongueCd,30,"Zunge"),d(56,"F",i.drumCd,300,"Trommeln",!!i.cling),this.inv||this.drawQuest(5,c+30)}if(!this.inv&&!this.map&&!this.shop&&!i.dead){let l=Math.round(VW/2),c=Math.round(VH/2),h=i.target,u=h?h.kind==="ent"?"#ff8a6a":"#fff4d6":"rgba(255,244,214,0.55)";if(ctx.fillStyle="rgba(0,0,0,0.5)",ctx.fillRect(l-4,c,9,1),ctx.fillRect(l,c-4,1,9),ctx.fillStyle=u,ctx.fillRect(l-3,c,2,1),ctx.fillRect(l+2,c,2,1),ctx.fillRect(l,c-3,1,2),ctx.fillRect(l,c+2,1,2),h&&h.kind==="block"){let f=T[h.id];if(f&&f.n){let d=f.tier>BEAKS[i.beak].tier;text(f.n,l,c+10,d?"#ff9c7a":it.ink,1,1,"#000");let g=W.dmg.get(W.idx(h.x,h.y,h.z));g&&(ctx.fillStyle="#000",ctx.fillRect(l-30/2-1,c+19,32,4),ctx.fillStyle="#ffd76a",ctx.fillRect(l-30/2,c+20,Math.round(30*Math.min(1,g/f.hard)),2))}}else if(h&&h.kind==="ent"&&h.e.maxhp){let f=h.e;if(f!==R.boss){text(f.n,l,c+10,"#ffb09a",1,1,"#000");let d=30;ctx.fillStyle="#000",ctx.fillRect(l-d/2-1,c+19,d+2,4),ctx.fillStyle="#e0303a",ctx.fillRect(l-d/2,c+20,Math.round(d*Math.max(0,f.hp/f.maxhp)),2)}}hi.near(i)&&text("[E] Mit Kuno handeln",l,c+30,it.gold,1,1,"#000"),h&&h.kind==="block"&&h.id===26&&text("Rechtsklick: "+(yn()?"schlafen":"Schlafplatz w\xE4hlen"),l,c+30,it.gold,1,1,"#000")}let t=18,e=2,n=10,s=n*(t+e)-e,r=Math.round(VW/2-s/2),a=VH-t-6;this.hotbarRect=[r-3,a-3,s+6,t+6],ctx.fillStyle="rgba(20,12,8,0.55)",ctx.fillRect(r-3,a-3,s+6,t+6);for(let l=0;l<n;l++){let c=r+l*(t+e);this.slot(c,a,t,l===i.sel,!1),this.item(i.inv[l],c,a,t),text((l+1)%10,c+2,a+2,l===i.sel?it.gold:"rgba(243,227,195,0.5)",1,0,!1)}if(i.sel!==this.lastSel&&(this.lastSel=i.sel,this.selNameT=90),this.selNameT>0&&i.inv[i.sel]&&(this.selNameT--,ctx.globalAlpha=Math.min(1,this.selNameT/30),text(IT[i.inv[i.sel].id].n,VW/2,a-10,it.gold,1,1),ctx.globalAlpha=1),this.debug||this.drawMinimap(i),R.boss&&R.boss.alive){let l=R.boss,c=Math.min(220,VW-140),h=Math.round(VW/2-c/2),u=10;text(ki[l.kind].name,VW/2,u-1,"#ff9a6a",1,1),ctx.fillStyle=it.wood0,ctx.fillRect(h-1,u+8,c+2,7),ctx.fillStyle="#3a1418",ctx.fillRect(h,u+9,c,5),ctx.fillStyle=l.phase2?"#ff5a3a":"#e0303a",ctx.fillRect(h,u+9,Math.round(c*Math.max(0,l.hp/l.maxhp)),5),ctx.fillStyle="rgba(255,255,255,0.3)",ctx.fillRect(h,u+9,Math.round(c*Math.max(0,l.hp/l.maxhp)),1)}let o=VH-46;for(let l of R.toasts){ctx.globalAlpha=Math.min(1,l.t/30);let c=wrapText(l.s,Math.min(300,VW-40));for(let h=c.length-1;h>=0;h--)text(c[h],VW/2,o,l.col,1,1,"#000"),o-=9;o-=2}if(ctx.globalAlpha=1,R.title){let l=Math.min(1,R.title.t/40,(260-R.title.t)/20);ctx.globalAlpha=clamp(l,0,1),text(R.title.s,VW/2,VH*.26,R.title.col,3,1,"#000"),R.title.sub&&text(R.title.sub,VW/2,VH*.26+26,it.ink,1,1,"#000"),ctx.globalAlpha=1}this.drawFloatTexts(),i.dead&&(ctx.fillStyle=`rgba(30,6,6,${Math.min(.6,i.deadT/80).toFixed(2)})`,ctx.fillRect(0,0,VW,VH),i.deadT>40&&(text(i.deathMsg||"Du bist vom Ast gefallen...",VW/2,VH/2-20,"#ff8a7a",2,1,"#000"),i.deadT>90&&text("Klicke oder dr\xFCcke Leertaste, um aufzuwachen",VW/2,VH/2+6,it.ink,1,1,"#000"))),R.flash>0&&(ctx.fillStyle=`rgba(255,40,30,${(R.flash*.4).toFixed(2)})`,ctx.fillRect(0,0,VW,VH),R.flash*=.9,R.flash<.02&&(R.flash=0))},drawQuest(i,t){let e=Pc[R.quest],n=150;if(ctx.fillStyle="rgba(20,12,8,0.6)",ctx.fillRect(i-1,t-1,n+2,e?26:12),R.questFlash>0&&(R.questFlash--,ctx.fillStyle=`rgba(255,215,106,${(R.questFlash/180).toFixed(2)})`,ctx.fillRect(i-1,t-1,n+2,e?26:12)),!e){text("Alle Aufgaben erledigt!",i+3,t+2,it.gold,1,0);return}text("Aufgabe "+(R.quest+1)+"/"+Pc.length,i+3,t+2,it.gold,1,0),text(e.t,i+3,t+10,it.ink,1,0),text(e.h,i+3,t+18,it.dim,1,0,!1)},_v:new F,project(i,t,e){let n=this._v.set(i,t,e).project(Dt.camera);return n.z>1?null:[(n.x*.5+.5)*VW,(-n.y*.5+.5)*VH]},drawFloatTexts(){for(let t of R.texts){let e=this.project(t.x,t.y,t.z);e&&(ctx.globalAlpha=Math.min(1,t.life/20),text(t.s,e[0],e[1],t.col,t.big?2:1,1,"#000"))}ctx.globalAlpha=1;let i=hi.k;if(i&&i.sayT>0){let t=this.project(i.x,i.y+.9,i.z);if(t&&Math.hypot(i.x-R.P.x,i.z-R.P.z)<14){let e=wrapText(i.say,130),n=Math.max(...e.map(o=>textW(o)))+8,s=e.length*8+4,r=Math.round(clamp(t[0]-n/2,2,VW-n-2)),a=Math.round(t[1]-s-4);ctx.globalAlpha=Math.min(1,i.sayT/20),ctx.fillStyle="#1e120c",ctx.fillRect(r-1,a-1,n+2,s+2),ctx.fillStyle="#f3e3c3",ctx.fillRect(r,a,n,s),ctx.fillRect(Math.round(t[0])-1,a+s,3,2),e.forEach((o,l)=>text(o,r+4,a+3+l*8,"#3a2618",1,0,!1)),ctx.globalAlpha=1}}},mapCanvas:null,mapImg:null,mapDirty:!0,buildMap(){this.mapCanvas||(this.mapCanvas=document.createElement("canvas"),this.mapCanvas.width=ft,this.mapCanvas.height=Ht,this.mapG=this.mapCanvas.getContext("2d"),this.mapImg=this.mapG.createImageData(ft,Ht));for(let i=0;i<Ht;i++)for(let t=0;t<ft;t++)this.mapPx(t,i);this.mapG.putImageData(this.mapImg,0,0),this.explored=this.explored||new Uint8Array(ft*Ht)},mapPx(i,t){let e=Wt-1,n=0,s=(t*ft+i)*Wt;for(;e>0&&(n=W.b[s+e],!(n&&(Fe[n]||je[n]===2||n===28)));)e--;let r=T[n],a=r&&r.map?r.map:"#3a78c0",o=parseInt(a.slice(1),16),l=.6+(e-Pi)/70,c=(t*ft+i)*4,h=this.mapImg.data;h[c]=clamp((o>>16&255)*l,0,255),h[c+1]=clamp((o>>8&255)*l,0,255),h[c+2]=clamp((o&255)*l,0,255),h[c+3]=255},mapUpdateAround(i,t){for(let e=-2;e<=2;e++)for(let n=-2;n<=2;n++){let s=i+n,r=t+e;s>=0&&r>=0&&s<ft&&r<Ht&&this.mapPx(s,r)}this.mapDirty=!0},drawMinimap(i){let n=VW-84-6,s=6;this.mapDirty&&R.frame%20===0&&(this.mapG.putImageData(this.mapImg,0,0),this.mapDirty=!1),ctx.fillStyle=it.wood0,ctx.fillRect(n-3,s-3,90,90),ctx.fillStyle=it.wood3,ctx.fillRect(n-2,s-2,88,88);let r=clamp(Math.round(i.x-84/2),0,ft-84),a=clamp(Math.round(i.z-84/2),0,Ht-84);ctx.drawImage(this.mapCanvas,r,a,84,84,n,s,84,84);let o=n+i.x-r,l=s+i.z-a,c=-lt.yaw;if(ctx.fillStyle="#000",ctx.fillRect(Math.round(o)-2,Math.round(l)-2,5,5),ctx.fillStyle="#ff3a3a",ctx.fillRect(Math.round(o)-1,Math.round(l)-1,3,3),ctx.fillStyle="#fff",ctx.fillRect(Math.round(o+Math.sin(c+Math.PI)*4),Math.round(l+Math.cos(c+Math.PI)*4),1,1),hi.k){let d=n+hi.k.x-r,g=s+hi.k.z-a;d>n&&g>s&&d<n+84&&g<s+84&&(ctx.fillStyle="#7fa8e0",ctx.fillRect(Math.round(d)-1,Math.round(g)-1,3,3))}if(R.boss&&R.boss.alive&&(R.frame>>3)%2){let d=R.boss.center(),g=n+d[0]-r,v=s+d[2]-a;g>n&&v>s&&g<n+84&&v<s+84&&(ctx.fillStyle="#ffb000",ctx.fillRect(Math.round(g)-2,Math.round(v)-2,4,4))}let h=R.time,u=Math.floor(h*24),f=Math.floor((h*24-u)*6)*10;text("Tag "+R.day+"  "+String(u).padStart(2,"0")+":"+String(f).padStart(2,"0"),n+84,s+84+6,yn()?"#9ab0ff":it.gold,1,2,"#000"),text(ts[W.biomeAt(i.x,i.z)].n+" \xB7 H\xF6he "+Math.floor(i.y),n+84,s+84+15,it.dim,1,2,"#000")},drawMap(i){let e=VW>=420?112:0,n=VW-32-(e?e+8:0),s=VH-32-10;this.panel(10,10,VW-32+12,s+12,"Karte"),this.mapDirty&&(this.mapG.putImageData(this.mapImg,0,0),this.mapDirty=!1);let r=Math.min(n/ft,s/Ht)*(this.mapZoom||1);mouse.wheel&&(this.mapZoom=clamp((this.mapZoom||1)*(mouse.wheel<0?1.25:.8),1,6));let a=this.mapZoom>1?i.x:ft/2,o=this.mapZoom>1?i.z:Ht/2,l=16+n/2-a*r,c=16+s/2-o*r;ctx.save(),ctx.beginPath(),ctx.rect(16,16,n,s),ctx.clip(),ctx.fillStyle="#10141c",ctx.fillRect(16,16,n,s),ctx.imageSmoothingEnabled=!1,ctx.drawImage(this.mapCanvas,Math.round(l),Math.round(c),Math.round(ft*r),Math.round(Ht*r));let h=(u,f,d,g)=>{ctx.fillStyle="#000",ctx.fillRect(Math.round(l+u*r)-g-1,Math.round(c+f*r)-g-1,g*2+3,g*2+3),ctx.fillStyle=d,ctx.fillRect(Math.round(l+u*r)-g,Math.round(c+f*r)-g,g*2+1,g*2+1)};for(let u of W.rooms||[])h(u[0]+u[3]/2,u[2]+u[4]/2,Yi.room,1);if(h(i.spawn[0],i.spawn[2],Yi.sleep,1),hi.k&&h(hi.k.x,hi.k.z,Yi.kuno,1),R.boss&&R.boss.alive){let u=R.boss.center();h(u[0],u[2],Yi.boss,2)}if(ct.on)for(let u of ct.peers.values())u.P&&u.P.model&&u.P.model.root.visible&&(h(u.P.x,u.P.z,Yi.peer,1),text(u.name,Math.round(l+u.P.x*r),Math.round(c+u.P.z*r)-10,Yi.peer,1,1,"#000"));h(i.x,i.z,(R.frame>>4)%2?Yi.me:"#ffffff",2),ctx.restore(),e&&this.drawLegend(VW-16-e,16,e,s),text(this.touch?"Schlie\xDFen: Knopf oben":"Mausrad: Zoom  \xB7  M: schlie\xDFen",16+n/2,VH-16-2,it.dim,1,1)},drawLegend(i,t,e,n){ctx.fillStyle="rgba(18,10,6,0.55)",ctx.fillRect(i,t,e,n);let s=t+5,r=o=>{text(o,i+6,s,it.gold,1,0),s+=11},a=(o,l,c)=>{s>t+n-10||(ctx.fillStyle="#000",ctx.fillRect(i+6,s-1,9,9),ctx.fillStyle=o,c?ctx.fillRect(i+8,s+1,5,5):ctx.fillRect(i+7,s,7,7),text(l,i+19,s,it.ink,1,0),s+=10)};r("Zeichen"),a(Yi.me,"Du",!0),ct.on&&a(Yi.peer,"Mitspieler",!0),a(Yi.sleep,"Schlafplatz",!0),a(Yi.kuno,"Kuno (H\xE4ndler)",!0),a(Yi.room,"Nest-Versteck",!0),R.boss&&R.boss.alive&&a(Yi.boss,"Boss",!0),s+=4,r("Gel\xE4nde");for(let[o,l]of __)a(o,l,!1);s<t+n-22&&(s+=4,wrapText("Hell = hoch, dunkel = tief",e-10).forEach(o=>{s<t+n-8&&(text(o,i+6,s,it.dim,1,0),s+=9)}))},recipesVisible(i){return RECIPES.filter(t=>!t.u||i[t.u]===t.t-1)},canCraft(i,t){for(let e in t.i)if(Nn(i.inv,e)<t.i[e])return!1;return!0},craft(i,t,e){if(!this.canCraft(i,t)){Snd.play("fail");return}if(t.o&&!ro(i.inv,t.o)){Kt("Kein Platz im Rucksack!","#ffb070");return}for(let n in t.i)ao(i.inv,n,t.i[n]);if(t.u){i[t.u]=t.t;let n=UPG[t.u][t.t];Snd.play("lvl"),Kt("Neu: "+n.n+"!",it.gold),t.u==="wings"&&(i.sta=n.sta),e.rebuildModel()}else{R.stats["craft_"+t.o]=1;let n=ci(i.inv,t.o,t.n);n&&zi(t.o,n,i.x,i.y+.5,i.z),Snd.play("craft")}Ce("crafted")},recipeName(i){return i.u?UPG[i.u][i.t].n:IT[i.o].n},recipeIcon(i){return i.u?"upg_"+i.u+"_"+i.t:i.o},drawInventory(i,t){let l=this.chest?192:160,c=62,h=220+l,u=Math.round(VW/2-h/2),f=Math.max(30,Math.round(VH/2-(92+c+18)/2)-10),d=u+210+10,g=f,v=106+c,p=u,m=f+92+14,y=210;this.layout={ix:u,iy:f,iw:210,ih:92,cx:d,cy:g,cw:l,ch:v,ex:p,ey:m,ew:y,eh:c},this.tip=null,ctx.fillStyle="rgba(10,6,4,0.45)",ctx.fillRect(0,0,VW,VH),this.panel(u,f,210,92,"Rucksack");let S=keys.ShiftLeft||keys.ShiftRight;for(let w=0;w<4;w++)for(let x=0;x<10;x++){let M=w*10+x,L=u+6+x*20,I=f+8+w*20,P=this.inRect(L,I,18,18);this.slot(L,I,18,M===i.sel,P),w===0&&(ctx.fillStyle="rgba(255,215,106,0.07)",ctx.fillRect(L+1,I+1,16,16)),this.item(i.inv[M],L,I,18),P&&(i.inv[M]&&(this.tip={item:i.inv[M].id}),mouse.lp&&this.clickSlot(i,M,S),mouse.rp&&this.rclickSlot(i,M))}this.panel(p,m,y,c,"Ausr\xFCstung"),[["beak","Schnabel",w=>w.dmg+" Schaden \xB7 Stufe "+w.tier],["armor","Gefieder",w=>w.def+" Verteidigung"],["wings","Schwingen",w=>w.sta+" Ausdauer"]].forEach(([w,,x],M)=>{let L=UPG[w][i[w]],I=m+8+M*15;ctx.drawImage(this.icon("upg_"+w+"_"+i[w]),p+8,I,8,8),text(L.n,p+20,I+1,it.ink,1,0),text(x(L),p+y-8,I+1,it.dim,1,2)});let A=Object.values(R.bosses).reduce((w,x)=>w+x,0);if(text("Bosse "+A+"/4",p+8,m+c-11,it.gold,1,0),["queen","owl","worm","hawk"].forEach((w,x)=>{let M=p+60+x*11,L=m+c-12;ctx.fillStyle=it.wood0,ctx.fillRect(M,L,9,9),ctx.fillStyle=R.bosses[w]?"#ffd76a":"#3a2a1c",ctx.fillRect(M+1,L+1,7,7),this.inRect(M,L,9,9)&&(this.tip={txt:ki[w].name,sub:R.bosses[w]?"Besiegt":"Noch nicht besiegt"})}),text("Max. Leben "+i.maxhp,p+y-8,m+c-11,"#ff8a9a",1,2),this.chest)this.drawChest(i,d,g,l,v);else if(R.mode==="creative")this.drawCreative(i,d,g,l,v);else{this.panel(d,g,l,v,"Werkbank");let w=this.recipesVisible(i).slice().sort((L,I)=>(this.canCraft(i,I)?1:0)-(this.canCraft(i,L)?1:0)),x=17,M=Math.floor((v-14)/x);this.inRect(d,g,l,v)&&mouse.wheel&&(this.scroll=clamp(this.scroll+mouse.wheel,0,Math.max(0,w.length-M))),this.scroll=clamp(this.scroll,0,Math.max(0,w.length-M));for(let L=0;L<M&&L+this.scroll<w.length;L++){let I=w[L+this.scroll],P=g+7+L*x,O=d+6,H=this.canCraft(i,I),D=this.inRect(O,P,l-12,x-1);ctx.fillStyle=D?H?"#5a3c22":"#3e2a1c":L%2?"rgba(0,0,0,0.12)":"rgba(0,0,0,0)",ctx.fillRect(O,P,l-12,x-1),ctx.drawImage(this.icon(this.recipeIcon(I)),O+3,P+3,8,8),I.u&&(ctx.fillStyle=it.gold,ctx.fillRect(O+1,P+2,1,10)),text(this.recipeName(I),O+16,P+4,H?it.ink:"#7a6a58",1,0,H?void 0:!1),I.n>1&&text("x"+I.n,O+l-15,P+4,H?it.green:"#6a5a48",1,2,!1),D&&(this.tip={recipe:I},mouse.lp&&this.craft(i,I,t))}if(w.length>M){let L=v-14,I=Math.max(8,L*M/w.length),P=g+7+(L-I)*this.scroll/(w.length-M);ctx.fillStyle="#2a1a10",ctx.fillRect(d+l-5,g+7,2,L),ctx.fillStyle=it.wood4,ctx.fillRect(d+l-5,Math.round(P),2,Math.round(I))}}if(this.held&&mouse.lp&&!this.inRect(u-4,f-8,218,104)&&!this.inRect(d-4,g-8,l+8,v+12)&&!this.inRect(p-4,m-8,y+8,c+12)){let w=zi(this.held.id,this.held.n,i.x+Math.sin(i.yaw)*.6,i.y+.5,i.z+Math.cos(i.yaw)*.6);w.age=-40,this.held=null}},chestInv(){return this.chest&&W.chests[this.chest.k]},chestSync(){this.chest&&ct.on&&ct.send({t:"chest",k:this.chest.k,inv:W.chests[this.chest.k]||null})},drawChest(i,t,e,n,s){let r=this.chestInv();if(!r)return;this.panel(t,e,n,s,"Truhe");let a=18,o=2,l=9,c=keys.ShiftLeft||keys.ShiftRight;for(let f=0;f<27;f++){let d=t+6+f%l*(a+o),g=e+8+Math.floor(f/l)*(a+o),v=this.inRect(d,g,a,a);if(this.slot(d,g,a,!1,v),this.item(r[f],d,g,a),!!v){if(r[f]&&(this.tip={item:r[f].id}),mouse.lp){if(c&&r[f]&&!this.held){let p=ci(i.inv,r[f].id,r[f].n);r[f]=p?{id:r[f].id,n:p}:null,Snd.play("ui")}else this.arrClick(r,f);this.chestSync()}mouse.rp&&(this.arrRClick(r,f),this.chestSync())}}let h=e+8+3*(a+o)+6;if(this.btn(t+6,h,(n-18)/2,13,"Alles einlagern")){for(let f=10;f<40;f++){let d=i.inv[f];if(!d)continue;let g=ci(r,d.id,d.n);i.inv[f]=g?{id:d.id,n:g}:null}Snd.play("ui"),this.chestSync()}if(this.btn(t+12+(n-18)/2,h,(n-18)/2,13,"Alles nehmen")){for(let f=0;f<27;f++){let d=r[f];if(!d)continue;let g=ci(i.inv,d.id,d.n);r[f]=g?{id:d.id,n:g}:null}Snd.play("ui"),this.chestSync()}["Shift-Klick: verschieben",'"Einlagern" l\xE4sst die',"Schnellleiste (1-0) liegen"].forEach((f,d)=>text(f,t+n/2,h+22+d*9,it.dim,1,1))},arrClick(i,t){let e=i[t];if(!this.held){e&&(this.held=e,i[t]=null,Snd.play("ui"));return}if(!e)i[t]=this.held,this.held=null;else if(e.id===this.held.id){let n=Math.min(999-e.n,this.held.n);e.n+=n,this.held.n-=n,this.held.n||(this.held=null)}else i[t]=this.held,this.held=e;Snd.play("ui")},arrRClick(i,t){let e=i[t];if(!this.held&&e&&e.n>1){let n=Math.ceil(e.n/2);this.held={id:e.id,n},e.n-=n}else this.held&&(!e||e.id===this.held.id)&&(e?e.n++:i[t]={id:this.held.id,n:1},this.held.n--,this.held.n||(this.held=null));Snd.play("ui")},drawCreative(i,t,e,n,s){this.panel(t,e,n,s,"Alle Gegenst\xE4nde");let r=Lp(),a=16,o=2,l=Math.floor((n-12)/(a+o)),c=Math.floor((s-26)/(a+o)),h=Math.ceil(r.length/l);this.inRect(t,e,n,s)&&mouse.wheel&&(this.cscroll=clamp((this.cscroll||0)+mouse.wheel,0,Math.max(0,h-c))),this.cscroll=clamp(this.cscroll||0,0,Math.max(0,h-c));for(let u=0;u<c;u++)for(let f=0;f<l;f++){let d=r[(u+this.cscroll)*l+f];if(!d)continue;let g=t+6+f*(a+o),v=e+8+u*(a+o),p=this.inRect(g,v,a,a);if(this.slot(g,v,a,!1,p),this.item({id:d,n:1},g,v,a),p){if(this.tip={item:d},mouse.lp)if(this.held)this.held=null,Snd.play("ui");else{let m=keys.ShiftLeft||keys.ShiftRight?999:IT[d].tile!=null?64:1;this.held={id:d,n:m},Snd.play("ui")}mouse.rp&&!this.held&&(this.held={id:d,n:1},Snd.play("ui"))}}text("Klick nehmen \xB7 Shift 999",t+n/2,e+s-12,it.dim,1,1),this.held&&mouse.lp&&this.inRect(t,e,n,s)&&!this.tip&&(this.held=null,Snd.play("ui"))},clickSlot(i,t,e){let n=i.inv[t];if(e&&n&&!this.held&&this.chestInv()){let s=ci(this.chestInv(),n.id,n.n);i.inv[t]=s?{id:n.id,n:s}:null,this.chestSync(),Snd.play("ui");return}if(e&&n&&!this.held){let s=t<10?[10,40]:[0,10],r=n.id,a=n.n;i.inv[t]=null;let o=i.inv.slice(s[0],s[1]),l=ci(o,r,a);for(let c=s[0];c<s[1];c++)i.inv[c]=o[c-s[0]];l&&(i.inv[t]={id:r,n:l}),Snd.play("ui");return}if(!this.held){n&&(this.held=n,i.inv[t]=null,Snd.play("ui"));return}if(!n)i.inv[t]=this.held,this.held=null;else if(n.id===this.held.id){let s=Math.min(999-n.n,this.held.n);n.n+=s,this.held.n-=s,this.held.n||(this.held=null)}else i.inv[t]=this.held,this.held=n;Snd.play("ui")},rclickSlot(i,t){let e=i.inv[t];if(!this.held&&e&&e.n>1){let n=Math.ceil(e.n/2);this.held={id:e.id,n},e.n-=n}else this.held&&(!e||e.id===this.held.id)&&(e?e.n++:i.inv[t]={id:this.held.id,n:1},this.held.n--,this.held.n||(this.held=null));Snd.play("ui")},closeInventory(i){if(this.held){let t=ci(i.inv,this.held.id,this.held.n);t&&zi(this.held.id,t,i.x,i.y+.5,i.z),this.held=null}this.inv=!1,this.chest=null},drawTooltip(i){let t=this.tip;if(!t)return;let e=[];if(t.item){let o=IT[t.item];e.push([o.n,it.gold]),o.heal&&e.push(["Heilt "+o.heal+" Leben",it.green]),o.tile!=null?e.push(["Rechtsklick: setzen",it.dim]):(o.heal||o.use||o.summon)&&e.push(["Rechtsklick: benutzen",it.dim]),o.d&&wrapText(o.d,130).forEach(l=>e.push([l,it.ink]))}else if(t.recipe){let o=t.recipe;if(e.push([this.recipeName(o)+(o.n>1?" x"+o.n:""),it.gold]),o.u){let l=UPG[o.u][o.t];e.push([o.u==="beak"?"Schaden "+l.dmg+" \xB7 bricht Stufe "+l.tier:o.u==="armor"?"Verteidigung "+l.def:"Ausdauer "+l.sta+" \xB7 Flattern kostet "+l.flap,it.green])}else IT[o.o].d&&wrapText(IT[o.o].d,130).forEach(l=>e.push([l,it.dim]));e.push(["Ben\xF6tigt:",it.ink]);for(let l in o.i){let c=Nn(i.inv,l);e.push(["  "+IT[l].n+"  "+c+"/"+o.i[l],c>=o.i[l]?it.green:it.red])}}else t.txt&&(e.push([t.txt,it.gold]),t.sub&&e.push([t.sub,it.ink]));let n=Math.max(...e.map(o=>textW(o[0])))+10,s=e.length*9+6,r=Math.round(mouse.x+10),a=Math.round(mouse.y+8);r+n>VW-2&&(r=Math.round(mouse.x-n-6)),a+s>VH-2&&(a=VH-s-2),ctx.fillStyle=it.wood0,ctx.fillRect(r-1,a-1,n+2,s+2),ctx.fillStyle="rgba(30,18,12,0.96)",ctx.fillRect(r,a,n,s),ctx.fillStyle=it.wood3,ctx.fillRect(r,a,n,1),e.forEach((o,l)=>text(o[0],r+5,a+4+l*9,o[1],1,0))},canTrade(i,t){for(let e in t.g)if(Nn(i.inv,e)<t.g[e])return!1;return!(t.daily&&R.stats.kunoHeart===R.day)},trade(i,t){if(!this.canTrade(i,t)){Snd.play("fail");return}if(!ro(i.inv,t.o)){Kt("Kein Platz im Rucksack!","#ffb070");return}for(let s in t.g)ao(i.inv,s,t.g[s]);let e=ci(i.inv,t.o,t.n);e&&zi(t.o,e,i.x,i.y+.5,i.z),t.daily&&(R.stats.kunoHeart=R.day),Ce("traded"),Snd.play("pickup");let n=hi.k;n.say=["Gerne!","Ein gutes Gesch\xE4ft.","Danke, Specht!","Beehre mich bald wieder."][Math.random()*4|0],n.sayT=100},drawShop(i){let n=Tu.length*19+30,s=Math.round(VW/2-262/2),r=Math.max(16,Math.round(VH/2-n/2));this.layout={shop:[s-4,r-8,270,n+12]},this.tip=null,ctx.fillStyle="rgba(10,6,4,0.4)",ctx.fillRect(0,0,VW,VH),this.panel(s,r,262,n,"Kunos Laden"),text("Bernstein: "+Nn(i.inv,"bernstein"),s+8,r+8,it.gold,1,0,"#000"),text("[E] Schlie\xDFen",s+262-8,r+8,it.dim,1,2,!1),Tu.forEach((a,o)=>{let l=r+20+o*19,c=this.canTrade(i,a);ctx.fillStyle=o%2?"rgba(0,0,0,0.12)":"rgba(255,220,160,0.04)",ctx.fillRect(s+5,l-1,252,18);let h=s+8;for(let f in a.g){let d=Nn(i.inv,f)>=a.g[f];ctx.drawImage(this.icon(f),h,l+4,8,8),text(a.g[f]+" "+IT[f].n,h+11,l+5,d?it.ink:"#c98a7a",1,0,!1),h+=11+textW(a.g[f]+" "+IT[f].n)+4}text(">",s+120,l+5,it.dim,1,1,!1),ctx.drawImage(this.icon(a.o),s+128,l+4,8,8),text((a.n>1?a.n+" ":"")+IT[a.o].n,s+139,l+5,it.ink,1,0,!1),this.inRect(s+124,l,80,19)&&(this.tip={item:a.o});let u=a.daily&&R.stats.kunoHeart===R.day;this.btn(s+262-46,l+1,38,14,u?"Morgen":"Tausch",{disabled:!c})&&this.trade(i,a)})},blocking(){return this.inv||this.map||this.shop||this.chatOpen}};function yn(){return R.time<.22||R.time>.79}ARMORS;mixHex;kp;var Np=[];function wi(i){let t=new Kn(no(i));return t.magFilter=Ee,t.minFilter=Ee,t.colorSpace=He,Np.push([t,i]),t}function ho(){for(let[i,t]of Np)i.image=no(t),i.needsUpdate=!0}var uo={scene:null,t:0,pecker:null,build(i){let t=this.scene=new Ps;t.fog=new ga(15769712,18,60);let e=new Pe(1,1,1),n=[wi("grass_side"),wi("grass_side"),wi("grass_top"),wi("dirt"),wi("grass_side"),wi("grass_side")].map(w=>new Ui({map:w})),s=[wi("oak_side"),wi("oak_side"),wi("oak_top"),wi("oak_top"),wi("oak_side"),wi("oak_side")].map(w=>new Ui({map:w})),r=wi("leaves"),a=wi("autumnleaf"),o=new Ui({map:r,alphaTest:.5,side:Ze}),l=new Ui({map:a,alphaTest:.5,side:Ze}),c=(w,x)=>{let M=new mn(e,w,x.length),L=new de;return x.forEach((I,P)=>{L.makeTranslation(I[0]+.5,I[1]+.5,I[2]+.5),M.setMatrixAt(P,L)}),t.add(M),M},h=[],u=[],f=[],d=[],g=(w,x)=>Math.round(Math.sin(w*.3)*.8+Math.cos(x*.25)*.8+Math.sin((w+x)*.15)*1.2);for(let w=-22;w<=22;w++)for(let x=-22;x<=22;x++){if(x*x+w*w>484)continue;let M=g(x,w);h.push([x,M,w]),h.push([x,M-1,w])}let v=(w,x,M,L,I)=>{let P=g(w,x)+1;for(let O=0;O<M;O++)u.push([w,P+O,x]);for(let O=-L;O<=L;O++)for(let H=-L;H<=L;H++)for(let D=-L;D<=L;D++)D*D+O*O*1.4+H*H<L*L+1&&Math.random()>.12&&I.push([w+D,P+M+O,x+H])};v(0,0,9,4,f),v(-9,6,6,3,d),v(8,-7,7,3,f),v(11,9,5,3,d),v(-12,-9,8,3,f),v(-4,14,6,3,f),v(15,0,6,3,d),c(n,h),c(s,u),c(o,f),c(l,d);let p=wi("tallgrass"),m=wi("flower"),y=new ds(1,1);for(let w=0;w<220;w++){let x=(Math.random()-.5)*40,M=(Math.random()-.5)*40;if(x*x+M*M>400||Math.abs(x)<1.5&&Math.abs(M)<1.5)continue;let L=new Me(y,new Ui({map:Math.random()<.2?m:p,alphaTest:.5,side:Ze}));L.position.set(x,g(Math.round(x),Math.round(M))+1.5,M),L.rotation.y=Math.random()*3;let I=L.clone();I.rotation.y+=Math.PI/2,t.add(L),t.add(I)}let S=this.pecker=Xr();this.base=g(0,0),S.root.position.set(.5,this.base+4.2,1+.22),S.root.rotation.y=Math.PI,t.add(S.root),t.add(new Us(16767152,5914672,1.1));let _=new Fs(16756848,2.4);_.position.set(-20,14,18),t.add(_),this.sky=i,this.leaves=[];let A=new ds(.18,.18);for(let w=0;w<40;w++){let x=new Me(A,new Ui({color:Math.random()<.5?14185514:7319102,side:Ze}));x.position.set((Math.random()-.5)*16,Math.random()*14,(Math.random()-.5)*16),t.add(x),this.leaves.push(x)}},update(i,t){this.t+=t;let e=.55+Math.sin(this.t*.07)*.55,n=4.6+Math.sin(this.t*.05)*.6,s=this.base;i.position.set(.5+Math.sin(e)*n,s+5.3+Math.sin(this.t*.13)*.25,1.2+Math.cos(e)*n),i.lookAt(.5-Math.cos(e)*1.3,s+4.75,1.2+Math.sin(e)*1.3);let r=this.pecker.p,a=this.t*1;r.body.rotation.x=-1.25,r.body.position.set(0,.24,-.02),r.tail.rotation.x=.35,r.legL.rotation.x=r.legR.rotation.x=-1.3;let o=a%3<.9?Math.abs(Math.sin(a*16)):0;r.head.rotation.x=1.15-o*.5,r.head.position.z=.2+o*.06;let l=a%6>5.4?Math.sin((a%6-5.4)/.6*Math.PI)*.12:0;this.pecker.root.position.y=this.base+4.2+l;for(let c of this.pecker.mats)c.userData.glow||(c.color.copy(c.userData.base),c.emissive.setRGB(0,0,0));for(let c of this.leaves)c.position.y-=t*.8,c.position.x+=Math.sin(this.t+c.id)*t*.5,c.rotation.x+=t*2,c.rotation.z+=t,c.position.y<0&&(c.position.y=12,c.position.x=(Math.random()-.5)*16,c.position.z=(Math.random()-.5)*16);return o>.95}};var Pt=32,Uc=Pt*Pt,Iu=i=>i<0?0:i>255?255:i,Fc=(i,t,e)=>i*.299+t*.587+e*.114;function Oc(i,t,e){i/=255,t/=255,e/=255;let n=Math.max(i,t,e),s=Math.min(i,t,e),r=(n+s)/2;if(n===s)return[0,0,r];let a=n-s,o=r>.5?a/(2-n-s):a/(n+s);return[(n===i?(t-e)/a+(t<e?6:0):n===t?(e-i)/a+2:(i-t)/a+4)*60,o,r]}function _n(i,t,e){if(i=(i%360+360)%360/360,t===0)return[e*255,e*255,e*255];let n=e<.5?e*(1+t):e+t-e*t,s=2*e-n,r=a=>(a=(a+1)%1,a<1/6?s+(n-s)*6*a:a<.5?n:a<2/3?s+(n-s)*(2/3-a)*6:s);return[r(i+1/3)*255,r(i)*255,r(i-1/3)*255]}var M_=i=>[parseInt(i.slice(1,3),16),parseInt(i.slice(3,5),16),parseInt(i.slice(5,7),16)],S_=(i,t,e)=>i>55&&i<175&&t>.18&&e>.08,Lu=(i,t,e)=>{let n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)};function Ji(i,t){for(let e=0;e<Uc;e++){let n=e*4;if(i[n+3]<=0)continue;let s=t(i[n],i[n+1],i[n+2],e%Pt,e/Pt|0,i[n+3]);s&&(i[n]=Iu(s[0]),i[n+1]=Iu(s[1]),i[n+2]=Iu(s[2]))}return i}function Jr(i,t){for(let e=0;e<Pt;e+=t)for(let n=0;n<Pt;n+=t){let s=0,r=0,a=0,o=0,l=0;for(let h=e;h<e+t;h++)for(let u=n;u<n+t;u++){let f=(h*Pt+u)*4,d=i[f+3];s+=i[f]*d,r+=i[f+1]*d,a+=i[f+2]*d,o+=d,l++}let c=o/l;for(let h=e;h<e+t;h++)for(let u=n;u<n+t;u++){let f=(h*Pt+u)*4;o>0&&(i[f]=s/o,i[f+1]=r/o,i[f+2]=a/o),i[f+3]=c>=.5?1:0}}return i}function kc(i,t=1){let e=i.slice();for(let n=0;n<Pt;n++)for(let s=0;s<Pt;s++){let r=(n*Pt+s)*4;if(e[r+3]<=0)continue;let a=0,o=0,l=0,c=0;for(let h=-t;h<=t;h++)for(let u=-t;u<=t;u++){let f=(((n+h)%Pt+Pt)%Pt*Pt+((s+u)%Pt+Pt)%Pt)*4;e[f+3]<=0||(a+=e[f],o+=e[f+1],l+=e[f+2],c++)}i[r]=a/c,i[r+1]=o/c,i[r+2]=l/c}return i}function Du(i){let t=new Float32Array(Uc);for(let e=0;e<Pt;e++)for(let n=0;n<Pt;n++){let s=(e*Pt+n)*4;if(i[s+3]<=0)continue;let r=Fc(i[s],i[s+1],i[s+2]),a=0;for(let[o,l]of[[1,0],[-1,0],[0,1],[0,-1]]){let c=(((e+l)%Pt+Pt)%Pt*Pt+((n+o)%Pt+Pt)%Pt)*4;a=Math.max(a,i[c+3]<=0?120:Math.abs(r-Fc(i[c],i[c+1],i[c+2])))}t[e*Pt+n]=a}return t}var Zi=(i,t)=>Ji(i,(e,n,s)=>{let[r,a,o]=Oc(e,n,s);t.hue&&(r+=t.hue),t.sat!=null&&(a=Math.min(1,a*t.sat));let l=_n(r,a,o);return t.con!=null&&(l=l.map(c=>(c-128)*t.con+128)),t.bri!=null&&(l=l.map(c=>c*t.bri)),t.lift&&(l=l.map(c=>c+(255-c)*t.lift)),t.tint&&(l=l.map((c,h)=>c*t.tint[h])),l}),Pp=(i,t)=>Ji(i,(e,n,s)=>[e,n,s].map(r=>Math.round(r/255*(t-1))/(t-1)*255));function Up(i,t){let e=t.map(M_);return Ji(i,(n,s,r)=>{let a=e[0],o=1e9;for(let l of e){let c=(l[0]-n)**2*.3+(l[1]-s)**2*.59+(l[2]-r)**2*.11;c<o&&(o=c,a=l)}return a})}function fo(i,t){return Ji(i,(e,n,s,r,a)=>{let[o,l,c]=Oc(e,n,s);return S_(o,l,c)?t(o,l,c,r,a,e,n,s):null})}var b_=i=>Ji(i,(t,e,n)=>{let s=Fc(t,e,n);return[s,s,s]}),w_=i=>Ji(i,(t,e,n)=>[t*.393+e*.769+n*.189,t*.349+e*.686+n*.168,t*.272+e*.534+n*.131].map(s=>s*.92)),Fp=(i,t,e=1)=>Ji(i,(n,s,r,a,o)=>{let l=(Lu(a,o,e)-.5)*t;return[n+l,s+l,r+l]}),Op=(i,t,e=18)=>{let n=Du(i);return Ji(i,(s,r,a,o,l)=>{let c=n[l*Pt+o]>e?t:1;return[s*c,r*c,a*c]})},T_=["#000000","#fcfcfc","#bcbcbc","#7c7c7c","#a4e4fc","#3cbcfc","#0078f8","#0000fc","#b8b8f8","#6888fc","#0058f8","#0000bc","#d8b8f8","#9878f8","#6844fc","#4428bc","#f8b8f8","#f878f8","#d800cc","#940084","#f8a4c0","#f85898","#e40058","#a80020","#f0d0b0","#f87858","#f83800","#a81000","#fce0a8","#fca044","#e45c10","#881400","#f8d878","#f8b800","#ac7c00","#503000","#d8f878","#b8f818","#00b800","#007800","#b8f8b8","#58d854","#00a800","#006800","#b8f8d8","#58f898","#00a844","#005800","#00fcfc","#00e8d8","#008888","#004058"],E_=["#0f380f","#306230","#8bac0f","#9bbc0f"],Bp=[{id:"standard",n:"Standard",d:"Die Peckventure-Texturen, 32 Pixel",f:(i,t)=>t},{id:"klassisch",n:"Klassisch 16",d:"Halbe Aufl\xF6sung, kr\xE4ftige Pixel",f:(i,t)=>Jr(t,2)},{id:"retro8",n:"Retro 8",d:"Grobe 8x8-Pixel wie fr\xFCher",f:(i,t)=>Pp(Jr(t,4),10)},{id:"mini4",n:"Mini 4",d:"Nur noch Farbfl\xE4chen, 4x4",f:(i,t)=>Jr(t,8)},{id:"glatt",n:"Glatt",d:"Weiche, ruhige Fl\xE4chen",f:(i,t)=>Zi(kc(t,1),{sat:1.05})},{id:"comic",n:"Comic",d:"Wenige Farben, dunkle Konturen",f:(i,t)=>Op(Pp(Zi(kc(t,1),{sat:1.3,lift:.06}),6),.6,34)},{id:"pastell",n:"Pastell",d:"Zarte, helle Farben",f:(i,t)=>Zi(t,{sat:.55,lift:.28,con:.85})},{id:"lebendig",n:"Lebendig",d:"Satte Farben, mehr Kontrast",f:(i,t)=>Zi(t,{sat:1.55,con:1.15})},{id:"dunkelwald",n:"Dunkelwald",d:"D\xFCster, k\xFChl und geheimnisvoll",f:(i,t)=>Zi(t,{sat:.75,bri:.68,tint:[.88,.95,1.1]})},{id:"herbst",n:"Herbstzauber",d:"Rotes Laub, goldene Wiesen",f:(i,t)=>fo(t,(e,n,s,r,a)=>{let o=Lu(r>>2,a>>2,i.length);return _n(i.includes("leaf")||i==="leaves"?8+o*38:38+o*10,Math.min(1,n*1.15+.1),s*(i.includes("leaf")||i==="leaves"?1.05:1.1))})},{id:"winter",n:"Winterwelt",d:"Schnee auf Gras und Laub",f:(i,t)=>(fo(t,(e,n,s,r,a)=>i==="grass_top"||i==="grass_side"&&a<8||(i.includes("leaf")||i==="leaves")&&Lu(r,a,3)<.55?_n(205,.25,.82+s*.15):_n(e+20,n*.45,s*.9)),Zi(t,{tint:[.93,.98,1.08]}))},{id:"wueste",n:"W\xFCstensand",d:"Trockenes Gras, sandige T\xF6ne",f:(i,t)=>(fo(t,(e,n,s)=>_n(44+(e-100)*.1,n*.6,s*1.15)),Zi(t,{tint:[1.08,1,.86]}))},{id:"kirsch",n:"Kirschbl\xFCte",d:"Rosa Baumkronen, frisches Gr\xFCn",f:(i,t)=>fo(t,(e,n,s)=>i.includes("leaf")||i==="leaves"||i==="bush"?_n(335,.55,.62+s*.3):_n(e-12,Math.min(1,n*1.2),s*1.08))},{id:"alien",n:"Fremder Planet",d:"Violette Pflanzen, t\xFCrkiser Boden",f:(i,t)=>(fo(t,(e,n,s)=>_n(e+170,Math.min(1,n*1.3),s)),Zi(t,{hue:i.includes("stone")||i==="dirt"||i.includes("sand")?150:0,sat:1.1}))},{id:"neon",n:"Neon",d:"Dunkle Bl\xF6cke mit leuchtenden Kanten",f:(i,t)=>{let e=Du(t);return Ji(t,(n,s,r,a,o)=>{let[l,c]=Oc(n,s,r),h=e[o*Pt+a],u=h<34?0:Math.min(1,(h-34)/40);return _n(l,Math.max(.75,c),.06+u*.55)})}},{id:"grau",n:"Schwarz-Wei\xDF",d:"Nur Graustufen",f:(i,t)=>Zi(b_(t),{con:1.1})},{id:"sepia",n:"Sepia",d:"Wie ein altes Foto",f:(i,t)=>w_(t)},{id:"gameboy",n:"Taschenkonsole",d:"Vier Gr\xFCnt\xF6ne, grobe Pixel",f:(i,t)=>Up(Zi(Jr(t,2),{con:1.2}),E_)},{id:"nes",n:"8-Bit-Palette",d:"Feste Farbpalette alter Konsolen",f:(i,t)=>Up(Jr(t,2),T_)},{id:"aquarell",n:"Aquarell",d:"Verlaufene Farben, Papierstruktur",f:(i,t)=>Fp(Op(Zi(kc(t,2),{sat:.9,lift:.12}),.82,10),14,9)},{id:"mosaik",n:"Mosaik",d:"Kleine Fliesen mit Fugen",f:(i,t)=>(Jr(t,4),Ji(t,(e,n,s,r,a)=>r%4===3||a%4===3?[e*.55,n*.55,s*.55]:[e*1.05,n*1.05,s*1.05]))},{id:"bauplan",n:"Bauplan",d:"Wei\xDFe Linien auf Blau",f:(i,t)=>{let e=Du(kc(t,1));return Ji(t,(n,s,r,a,o)=>{let l=e[o*Pt+a],c=l<22?0:Math.min(1,(l-22)/30),h=a%8===0||o%8===0?.12:0;return[30+(c+h)*200,70+(c+h)*180,150+(c+h)*100]})}},{id:"rau",n:"Rau",d:"Starkes Korn und harte Kontraste",f:(i,t)=>Fp(Zi(t,{con:1.3,sat:1.05}),46,5)},{id:"gold",n:"Goldschmied",d:"Alles schimmert golden",f:(i,t)=>Ji(Zi(t,{con:1.15}),(e,n,s)=>{let r=Fc(e,n,s)/255;return _n(42,.75,.12+r*.75)})},{id:"nacht",n:"Mitternacht",d:"Tiefblaue, k\xFChle Welt",f:(i,t)=>Ji(t,(e,n,s)=>{let[r,a,o]=Oc(e,n,s);return _n(225+(r-180)*.15,Math.max(.35,a*.8),o*.8)})}],er=8;function Nu(){let i=Math.ceil(nn.length/er),[t,e]=mkCanvas(er*Pt,i*Pt),n=e.createImageData(t.width,t.height);return nn.forEach((s,r)=>{let a=io[s],o=r%er*Pt,l=Math.floor(r/er)*Pt;for(let c=0;c<Pt;c++)for(let h=0;h<Pt;h++){let u=(c*Pt+h)*4,f=((l+c)*t.width+o+h)*4;n.data[f]=a[u],n.data[f+1]=a[u+1],n.data[f+2]=a[u+2],n.data[f+3]=Math.round(a[u+3]*255)}}),e.putImageData(n,0,0),t}function Pu(i){let t=Math.max(1,Math.round(i.width/er)),e={},[n,s]=mkCanvas(Pt,Pt);return s.imageSmoothingEnabled=t>Pt,nn.forEach((r,a)=>{let o=a%er*t,l=Math.floor(a/er)*t;l+t>i.height||(s.clearRect(0,0,Pt,Pt),s.drawImage(i,o,l,t,t,0,0,Pt,Pt),e[r]=Hp(s.getImageData(0,0,Pt,Pt).data))}),e}function zp(i){let[,t]=mkCanvas(Pt,Pt);return t.imageSmoothingEnabled=i.width>Pt,t.drawImage(i,0,0,Pt,Pt),Hp(t.getImageData(0,0,Pt,Pt).data)}function Hp(i){let t=new Float32Array(Uc*4);for(let e=0;e<Uc;e++)t[e*4]=i[e*4],t[e*4+1]=i[e*4+1],t[e*4+2]=i[e*4+2],t[e*4+3]=i[e*4+3]/255;return t}var ii={cur:"standard",custom:[],all(){return Bp.concat(this.custom.map(i=>({id:i.id,n:i.n,d:"Eigenes Paket \xB7 "+Object.keys(i.tex).length+" Texturen",custom:i})))},get(i){return this.all().find(t=>t.id===i)||Bp[0]},apply(i){let t=this.get(i);this.cur=t.id;for(let e of nn){let n=io[e],s;t.custom?s=t.custom.tex[e]?t.custom.tex[e].slice():n.slice():s=t.id==="standard"?n.slice():t.f(e,n.slice()),ip(e,s)}Dt.atlas&&(Dt.atlas.image.data.set(Cc().data),Dt.atlas.needsUpdate=!0),gp(),this.previews={}},previews:{},basePrev:null,preview(i){let t=i+(i===this.cur?"*":"");if(this.previews[t])return this.previews[t];let e=this.get(i),n=["grass_top","leaves","plank","stone"],[s,r]=mkCanvas(Pt*4,Pt),a=r.createImageData(Pt*4,Pt);return n.forEach((o,l)=>{let c=io[o],h=e.custom?e.custom.tex[o]||c:e.id==="standard"?c:e.f(o,c.slice());for(let u=0;u<Pt;u++)for(let f=0;f<Pt;f++){let d=(u*Pt+f)*4,g=(u*Pt*4+l*Pt+f)*4,v=h[d+3];a.data[g]=h[d]*v+40*(1-v),a.data[g+1]=h[d+1]*v+28*(1-v),a.data[g+2]=h[d+2]*v+20*(1-v),a.data[g+3]=255}}),r.putImageData(a,0,0),this.previews[t]=s}};var Vp={sat:1,con:1,bri:1,gamma:1,tint:[1,1,1],lift:[0,0,0],poster:0,grain:0,chroma:0,pixel:0,edge:0,scan:0,sepia:0,sharp:0,letter:0,mode:0,waveUV:0,fade:0,vig:0,split:0},po=[{id:"standard",n:"Standard",d:"Der normale Peckventure-Look",cost:1},{id:"aus",n:"Schlicht",d:"Ohne Leuchten und Wind - am schnellsten",bloom:[0,0,1],wave:0,cost:0},{id:"ultra",n:"Ultra",d:"Schatten, Leuchten und Sch\xE4rfe - braucht eine gute Grafikkarte",shadows:!0,bloom:[.5,.5,.95],look:{sharp:.35,sat:1.12,con:1.06,vig:.25},cost:3},{id:"lebendig",n:"Lebendig",d:"Kr\xE4ftige Farben, klares Bild",look:{sat:1.35,con:1.1,sharp:.2},cost:1},{id:"kino",n:"Kino",d:"Breitbild-Balken, Farblook wie im Film",look:{letter:.1,vig:.5,con:1.12,split:1,sat:.95},bloom:[.45,.6,.95],cost:1},{id:"gold",n:"Goldene Stunde",d:"Warmes Abendlicht, weiches Leuchten",look:{tint:[1.12,1,.82],sat:1.1,lift:[.03,.015,0]},bloom:[.75,.7,.85],exp:1.08,cost:1},{id:"mond",n:"Mondlicht",d:"K\xFChles Blau, ged\xE4mpfte Farben",look:{tint:[.82,.92,1.18],sat:.6,bri:.85,vig:.4},exp:.85,cost:1},{id:"sw",n:"Schwarz-Wei\xDF",d:"Klassisch ohne Farbe",look:{sat:0,con:1.12},cost:1},{id:"noir",n:"Film noir",d:"Harte Schatten, Korn, Vignette",look:{sat:0,con:1.35,grain:.6,vig:.6,bri:1.2},cost:1},{id:"sepia",n:"Sepia-Foto",d:"Wie ein vergilbtes Foto",look:{sepia:1,con:1.05,vig:.45,fade:.25},cost:1},{id:"altfilm",n:"Alter Film",d:"Verblasst, k\xF6rnig, flackernd",look:{sepia:.55,fade:.45,grain:.9,vig:.6,con:.95},cost:1},{id:"vhs",n:"Videokassette",d:"Farbs\xE4ume, Zeilen, Rauschen",look:{chroma:1.3,scan:.6,grain:.5,sat:1.2,sharp:-.3},cost:1},{id:"pixel",n:"Retro-Pixel",d:"Grobe Bildpunkte, wenige Farben",look:{pixel:4,poster:7,sat:1.15},bloom:[0,0,1],cost:1},{id:"comic",n:"Comic",d:"Schwarze Konturen, flache Farben",look:{edge:.8,poster:8,sat:1.3,bri:1.08},cost:2},{id:"traum",n:"Traumwelt",d:"Weiches Gl\xFChen, helle Pastellt\xF6ne",look:{lift:[.06,.05,.08],sat:.85,con:.9},bloom:[1.1,.9,.6],exp:1.05,cost:2},{id:"neon",n:"Neonnacht",d:"Grelle Farben, starkes Leuchten",look:{sat:1.6,con:1.2,tint:[1.02,.95,1.1]},bloom:[1.4,.55,.55],cost:2},{id:"nebel",n:"Nebelwald",d:"Dichter Nebel, stille Gr\xFCnt\xF6ne",look:{tint:[.92,1.03,.95],sat:.75,lift:[.03,.04,.035]},fog:.42,cost:0},{id:"kontrast",n:"Hochkontrast",d:"Tiefe Schatten, helle Lichter",look:{con:1.4,sat:1.15,sharp:.3},cost:1},{id:"pastell",n:"Pastell",d:"Sanft, hell und freundlich",look:{sat:.6,con:.82,lift:[.1,.09,.1]},cost:1},{id:"gemaelde",n:"\xD6lgem\xE4lde",d:"Satte Farbfl\xE4chen mit Pinselkanten",look:{poster:9,sharp:.6,sat:1.25,edge:.3},cost:2},{id:"waerme",n:"W\xE4rmebild",d:"Sicht wie eine W\xE4rmekamera",look:{mode:1,sharp:.2},bloom:[0,0,1],cost:1},{id:"nachtsicht",n:"Nachtsichtger\xE4t",d:"Gr\xFCn, verrauscht, hell",look:{mode:2,grain:.8,vig:.85,scan:.25,bri:1.6},bloom:[0,0,1],cost:1},{id:"tiefsee",n:"Tiefsee",d:"Alles flimmert wie unter Wasser",look:{mode:3,waveUV:1.2,vig:.5},fog:.6,wave:2,cost:1},{id:"sturm",n:"Sturm",d:"Starker Wind, d\xFCsteres Licht",look:{sat:.7,bri:.82,con:1.15,tint:[.92,.96,1.05]},wave:3,fog:.75,exp:.9,cost:1},{id:"klar",n:"Gestochen scharf",d:"Sch\xE4rfer, ohne Vignette und Nebel",look:{sharp:.7,con:1.04},fog:1.6,cost:1}],ir={cur:"standard",get(i){return po.find(t=>t.id===i)||po[0]},apply(i){let t=this.get(i);this.cur=t.id;let e=Object.assign({},Vp,t.look||{}),n=Dt.look.uniforms;for(let s in Vp){let r="u"+(s==="waveUV"?"WaveUV":s[0].toUpperCase()+s.slice(1));n[r]&&(Array.isArray(e[s])?n[r].value.set(e[s][0],e[s][1],e[s][2]):n[r].value=e[s])}Dt.look.enabled=!!t.look,Dt.pack={fog:t.fog||1,shadows:!!t.shadows,exposure:t.exp||1,bloom:t.bloom||null},Dt.uniforms.uWave.value=t.wave!=null?t.wave:1,Dt.applyOpts()}};var Jt={field:null,val:{},max:{chat:100,name:16,addr:40,srv:24,seed:20},enter:null,esc:null,focus(i){this.field=i,this.enter=this.esc=null},draw(i,t,e,n,s){let r=this.field===n,a=this.val[n]||"";if(ctx.fillStyle=it.wood0,ctx.fillRect(i-1,t-1,e+2,15),ctx.fillStyle=r?"#2a1a10":"#1e130c",ctx.fillRect(i,t,e,13),a?text(a+(r&&(Date.now()>>9)%2?"_":""),i+4,t+3,it.ink,1,0):text(r?"_":s,i+4,t+3,"#6a5a48",1,0),mouse.lp)if(mouse.x>=i&&mouse.x<i+e&&mouse.y>=t&&mouse.y<t+13)if(Ou.active&&typeof prompt=="function"){mouse.l=!1;let o=prompt(s,a);o!=null&&(this.val[n]=o.slice(0,this.max[n]||24)),n==="chat"&&(this.enter="chat")}else this.focus(n);else r&&n!=="chat"&&(this.field=null)}};addEventListener("keydown",i=>{let t=Jt.field;if(!t){i.key==="/"&&ui.state==="game"&&(ui.wantSlash=!0);return}let e=Jt.val[t]||"";if(i.key==="Backspace")e=e.slice(0,-1),i.preventDefault();else if(i.key==="Enter")Jt.enter=t;else if(i.key==="Escape")Jt.esc=t;else if((i.ctrlKey||i.metaKey)&&i.key.toLowerCase()==="v")navigator.clipboard&&navigator.clipboard.readText().then(n=>{Jt.val[t]=((Jt.val[t]||"")+n.trim()).slice(0,Jt.max[t]||24)}).catch(()=>{});else if(i.key==="ArrowUp"||i.key==="ArrowDown"){if(t==="chat"){let n=Nc.recall(i.key==="ArrowUp"?-1:1);n!=null&&(e=n)}i.preventDefault()}else i.key.length===1&&e.length<(Jt.max[t]||24)&&(e+=i.key,i.preventDefault());Jt.val[t]=e});var Gp="2.5.1",Un=!!window.peckDesktop,nr={can(){return!!(Un&&window.peckDesktop.mpHost||window.PeckNet)},async host(i){if(Un)return window.peckDesktop.mpHost(i);try{let t=await window.PeckNet.start({port:i});return{ok:!0,port:t.port,ips:t.ips||[]}}catch(t){return{ok:!1,error:t.message||String(t)}}},stop(){try{Un?window.peckDesktop.mpStop():window.PeckNet&&window.PeckNet.stop()}catch{}},async ips(){try{if(Un&&window.peckDesktop.lanIPs)return await window.peckDesktop.lanIPs();if(window.PeckNet)return(await window.PeckNet.info()).ips||[]}catch{}return[]}},Ts={db:null,open(){return new Promise(i=>{try{let t=indexedDB.open("peckventure3d",1);t.onupgradeneeded=()=>t.result.createObjectStore("s"),t.onsuccess=()=>{this.db=t.result,i(!0)},t.onerror=()=>i(!1)}catch{i(!1)}})},put(i,t){return new Promise(e=>{if(!this.db)return e(!1);let n=this.db.transaction("s","readwrite");n.objectStore("s").put(t,i),n.oncomplete=()=>e(!0),n.onerror=()=>e(!1)})},get(i){return new Promise(t=>{if(!this.db)return t(null);let n=this.db.transaction("s","readonly").objectStore("s").get(i);n.onsuccess=()=>t(n.result||null),n.onerror=()=>t(null)})},del(i){return new Promise(t=>{if(!this.db)return t(!1);let e=this.db.transaction("s","readwrite");e.objectStore("s").delete(i),e.oncomplete=()=>t(!0)})}},ku=["Halte W an einem Stamm, um dich festzukrallen und zu klettern.","Leertaste in der Luft: flattern. Halten: gleiten.","Q schleudert deine Zunge: Larven aus Morschholz, Harz aus St\xE4mmen.","Pickst du einen Baum an der Wurzel, f\xE4llt der ganze Baum.","Am Stamm l\xE4sst F eine Schockwelle durch den Wald rollen.","Bernstein gl\xFCht im Gestein - er ist die W\xE4hrung bei Kuno.","Nachts kannst du in deiner Schlafh\xF6hle bis zum Morgen schlafen.","V wechselt in die Ich-Perspektive. Shift + Mausrad zoomt die Kamera.","Goldk\xE4fer fliehen - aber sie tragen Sch\xE4tze.","Tief unten leuchten Kristalle. Daf\xFCr brauchst du einen Eisenschnabel."],on={rain:0,target:0,t:0,mesh:null,drops:[],flashT:0,init(i){this.mesh=new mn(new Pe(.02,.45,.02),new Di({color:11061488,transparent:!0,opacity:.55}),700),this.mesh.frustumCulled=!1,this.mesh.count=0,i.add(this.mesh),this.drops=[];for(let e=0;e<700;e++)this.drops.push([rnd(-14,14),rnd(0,18),rnd(-14,14),rnd(.8,1.2)]);this.dm=new Ge},reset(){this.rain=0,this.target=0,this.t=3600*3},update(i){--this.t<=0&&(this.t=3600*(2+Math.random()*4),this.target=Math.random()<.35?rnd(.5,1):0,this.target>0&&Kt(yn()?"Ein Gewitter zieht auf...":"Es beginnt zu regnen.","#9ad0ff")),this.rain+=(this.target-this.rain)*.004,this.rain>.6&&yn()&&Math.random()<.002&&(this.flashT=12,setTimeout(()=>Snd.play("boom"),400+Math.random()*900)),this.flashT>0&&this.flashT--,Dt.uniforms.uFlash.value=this.flashT>0?this.flashT%4<2?.9:.3:0;let t=Dt.camera.position,e=Math.floor(this.drops.length*this.rain),n=W.biomeAt(t.x,t.z)===2,s=0;if(e>0)for(let r=0;r<e;r++){let a=this.drops[r];a[1]-=(n?.06:.5)*a[3],n&&(a[0]+=Math.sin(R.frame*.02+r)*.01),a[1]<-8&&(a[1]=rnd(10,18),a[0]=rnd(-14,14),a[2]=rnd(-14,14));let o=t.x+a[0],l=t.y+a[1],c=t.z+a[2],h=Math.floor(o),u=Math.floor(c);h<0||u<0||h>=ft||u>=Ht||W.height[u*ft+h]>=l||(this.dm.position.set(o,l,c),this.dm.scale.set(n?4:1,n?.12:1,n?4:1),this.dm.updateMatrix(),this.mesh.setMatrixAt(s++,this.dm.matrix))}this.mesh.count=s,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.material.color.set(n?16777215:11061488),R.frame%240===0&&i.y>W.surfaceY(i.x,i.z)-4&&Math.random()<.4&&(!yn()&&this.rain<.3?Snd.play("bird"):yn()&&Snd.play("owlFar"))}},Bc={prev:[],active:!1,held:{},setKey(i,t){t&&!keys[i]&&(kp[i]=!0),t?(keys[i]=!0,this.held[i]=1):this.held[i]&&(keys[i]=!1,delete this.held[i])},poll(){let i=navigator.getGamepads?navigator.getGamepads():[],t=null;for(let u of i)if(u&&u.connected){t=u;break}if(!t)return;let e=u=>!!(t.buttons[u]&&t.buttons[u].pressed),n=u=>{let f=t.axes[u]||0;return Math.abs(f)>.18?f:0},s=u=>e(u)&&!this.prev[u];if((t.buttons.some(u=>u.pressed)||t.axes.some(u=>Math.abs(u)>.3))&&!this.active&&(this.active=!0,Snd.unlock&&Snd.unlock()),!this.active)return;let a=ui.state==="game"&&!ui.paused&&!Z.blocking()&&!(R.winShown&&!R.winAck),o=n(0),l=n(1),c=n(2),h=n(3);if(a){this.setKey("KeyA",o<-.35),this.setKey("KeyD",o>.35),this.setKey("KeyW",l<-.35),this.setKey("KeyS",l>.35),this.setKey("Space",e(0)),Bi.dx+=Math.sign(c)*c*c*16,Bi.dy+=Math.sign(h)*h*h*12;let u=e(7)||e(2),f=e(6)||e(1);u&&!mouse.l&&(mouse.lp=!0),mouse.l=u,f&&!mouse.r&&(mouse.rp=!0),mouse.r=f,s(3)&&(kp.KeyQ=!0),s(5)&&(kp.KeyF=!0),(s(4)||s(14))&&(mouse.wheel-=1),s(15)&&(mouse.wheel+=1),s(12)&&(kp.KeyV=!0),s(13)&&(kp.KeyE=!0),s(11)&&(kp.KeyM=!0)}else["KeyA","KeyD","KeyW","KeyS","Space"].forEach(u=>this.setKey(u,!1)),mouse.x<0&&(mouse.x=VW/2,mouse.y=VH/2),mouse.x=clamp(mouse.x+(o+c)*3.2,0,VW-1),mouse.y=clamp(mouse.y+(l+h)*3.2,0,VH-1),s(0)&&(mouse.lp=!0),mouse.l=e(0),s(1)&&(kp.Escape=!0),s(2)&&(mouse.rp=!0),e(12)&&(mouse.wheel-=s(12)?1:0),s(13)&&(mouse.wheel+=1);s(9)&&(kp.Escape=!0),s(8)&&(kp.Tab=!0);for(let u=0;u<t.buttons.length;u++)this.prev[u]=e(u)}},Fu=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,Ou={active:Fu,stick:null,look:null,btns:{},menuId:null,layout(){let i=(t,e,n,s,r)=>({x:t,y:e,r:n,label:s,k:r});return[i(VW-32,VH-42,19,"Flug","jump"),i(VW-78,VH-28,16,"Pick","peck"),i(VW-72,VH-70,13,"Setz","place"),i(VW-30,VH-90,12,"Q","tongue"),i(VW-112,VH-58,12,"F","drum")]},topBtns(){let n=Math.round(VW/2-61);return[["Tasche","inv"],["Karte","map"],["Pause","pause"]].map(([s,r],a)=>({x:n+a*42,y:3,w:38,h:14,label:s,k:r}))},closeVisible(){return this.active&&ui.state==="game"&&!ui.paused&&Z.blocking()&&!Z.chatOpen},closeBtn(){return{x:Math.round(VW/2-30),y:2,w:60,h:14}},inGame(){return ui.state==="game"&&!ui.paused&&!Z.blocking()&&!(R.winShown&&!R.winAck)&&!(R.P&&R.P.dead)},pos(i){let t=cv.getBoundingClientRect();return[(i.clientX-t.left)/SCALE,(i.clientY-t.top)/SCALE]},init(){cv.style.touchAction="none";let i={passive:!1};cv.addEventListener("touchstart",e=>{e.preventDefault(),this.activate();for(let n of e.changedTouches)this.start(n)},i),cv.addEventListener("touchmove",e=>{e.preventDefault();for(let n of e.changedTouches)this.move(n)},i);let t=e=>{e.preventDefault();for(let n of e.changedTouches)this.end(n)};cv.addEventListener("touchend",t,i),cv.addEventListener("touchcancel",t,i)},activate(){this.active||(this.active=!0),Z.touch=!0,ui.noLock=!0,Snd.unlock()},start(i){let[t,e]=this.pos(i),n=i.identifier;if(this.closeVisible()){let r=this.closeBtn();if(t>=r.x&&t<r.x+r.w&&e>=r.y&&e<r.y+r.h){kp.Escape=!0;return}}if(!this.inGame()){this.menuId=n,mouse.x=t,mouse.y=e,mouse.l=!0,mouse.lp=!0;return}for(let r of this.topBtns())if(t>=r.x&&t<r.x+r.w&&e>=r.y&&e<r.y+r.h){r.k==="inv"?kp.Tab=!0:r.k==="map"?kp.KeyM=!0:kp.Escape=!0;return}let s=Z.hotbarRect;if(s&&t>=s[0]&&t<s[0]+s[2]&&e>=s[1]&&e<s[1]+s[3]){R.P.sel=clamp(Math.floor((t-s[0]-3)/20),0,9);return}for(let r of this.layout())if(Math.hypot(t-r.x,e-r.y)<r.r+4){this.press(r.k,!0),this.btns[n]=r.k;return}if(t<VW*.42&&!this.stick){this.stick={id:n,ox:t,oy:e,x:t,y:e};return}this.look||(this.look={id:n,x:t,y:e})},move(i){let[t,e]=this.pos(i),n=i.identifier;if(this.menuId===n){mouse.x=t,mouse.y=e;return}if(this.stick&&this.stick.id===n){this.stick.x=t,this.stick.y=e,this.applyStick();return}this.look&&this.look.id===n&&(Bi.dx+=(t-this.look.x)*SCALE*1.5,Bi.dy+=(e-this.look.y)*SCALE*1.5,this.look.x=t,this.look.y=e)},end(i){let t=i.identifier;if(this.menuId===t){mouse.l=!1,this.menuId=null;return}if(this.btns[t]){this.press(this.btns[t],!1),delete this.btns[t];return}if(this.stick&&this.stick.id===t){this.stick=null,this.applyStick();return}this.look&&this.look.id===t&&(this.look=null)},applyStick(){let i=this.stick,t=0,e=0;if(i){t=i.x-i.ox,e=i.y-i.oy;let n=Math.hypot(t,e);n>26&&(i.ox=i.x-t/n*26,i.oy=i.y-e/n*26)}keys.KeyA=t<-6,keys.KeyD=t>6,keys.KeyW=e<-6,keys.KeyS=e>6},press(i,t){i==="jump"?(t&&!keys.Space&&(kp.Space=!0),keys.Space=t):i==="peck"?(t&&(mouse.lp=!0),mouse.l=t):i==="place"?(t&&(mouse.rp=!0),mouse.r=t):i==="tongue"&&t?kp.KeyQ=!0:i==="drum"&&t&&(kp.KeyF=!0)},release(){!this.stick&&!Object.keys(this.btns).length||(this.stick=null,this.look=null,this.btns={},keys.KeyA=keys.KeyD=keys.KeyW=keys.KeyS=keys.Space=!1,mouse.l=mouse.r=!1)},draw(){if(!this.active)return;if(this.closeVisible()){let s=this.closeBtn();ctx.fillStyle=it.wood0,ctx.fillRect(s.x-1,s.y-1,s.w+2,s.h+2),ctx.fillStyle="#8a3a22",ctx.fillRect(s.x,s.y,s.w,s.h),text("Schlie\xDFen",s.x+s.w/2,s.y+4,"#ffe9c0",1,1)}if(!this.inGame()){this.release();return}ctx.save();let i=this.stick,t=i?i.ox:46,e=i?i.oy:VH-52;ctx.globalAlpha=i?.5:.25,ctx.fillStyle="#120a06",ctx.beginPath(),ctx.arc(t,e,26,0,7),ctx.fill(),ctx.globalAlpha=i?.85:.4,ctx.fillStyle="#f3e3c3",ctx.beginPath(),ctx.arc(i?i.x:t,i?i.y:e,10,0,7),ctx.fill();let n=new Set(Object.values(this.btns));for(let s of this.layout())ctx.globalAlpha=n.has(s.k)?.75:.42,ctx.fillStyle=n.has(s.k)?"#c8761e":"#120a06",ctx.beginPath(),ctx.arc(s.x,s.y,s.r,0,7),ctx.fill(),ctx.globalAlpha=.9,ctx.strokeStyle="#f3e3c3",ctx.lineWidth=1,ctx.beginPath(),ctx.arc(s.x,s.y,s.r-.5,0,7),ctx.stroke(),ctx.globalAlpha=1,text(s.label,Math.round(s.x),Math.round(s.y-3),"#ffe9c0",1,1,"#000");for(let s of this.topBtns())ctx.globalAlpha=.55,ctx.fillStyle="#120a06",ctx.fillRect(s.x,s.y,s.w,s.h),ctx.globalAlpha=1,text(s.label,s.x+s.w/2,s.y+4,"#ffe9c0",1,1);ctx.restore()}},Uu={invOpen:!1,hitEnemy(i,t,e,n){i===R.boss?R.boss.hurt(t,e):wu(i,t,e,n)},spawnDrop:zi,lootNest:Tp,drumShock:Ap,rebuildModel(){xu(R.P)},sleep(i){ui.sleep(i)},openChest(i){let t=W.chestKey(i.x,i.y,i.z);W.chests[t]||(W.chests[t]=new Array(27).fill(null)),Z.chest={k:t,x:i.x,y:i.y,z:i.z},Z.inv=!0,ui.unlock(),Snd.play("ui")},chestChanged(i){ct.on&&ct.send({t:"chest",k:i,inv:W.chests[i]||null})},useItem(i,t,e){if(e.heal){if(i.hp>=i.maxhp){Kt("Du bist satt.","#c9e88a");return}i.hp=Math.min(i.maxhp,i.hp+e.heal),t.n--,t.n||(i.inv[i.sel]=null),Snd.play("eat"),Oi(i.x,i.y+.9,i.z,"+"+e.heal,"#9ee07a"),Ce("eaten"),Ae.burst(i.x,i.y+.5,i.z,"#9ee07a",6,1.5)}else if(e.use==="maxhp"){if(i.maxhp>=300){Kt("Dein Herz ist schon riesig.","#ffb070");return}i.maxhp+=20,i.hp+=20,t.n--,t.n||(i.inv[i.sel]=null),Snd.play("heal"),Kt("+20 maximales Leben!","#ff8a9a")}else e.summon&&bu(e.summon,i)&&(t.n--,t.n||(i.inv[i.sel]=null))}};function A_(){ct.handlers.mapAround=(i,t)=>Z.mapUpdateAround(i,t),ct.handlers.timeMsg=()=>({t:"time",time:R.time,day:R.day,rain:on.target}),ct.handlers.weather=i=>{on.target=i||0},ct.handlers.needWorld=i=>{ct.send({t:"world",to:i.id,world:W.serialize(),meta:W.metaOut(),time:R.time,day:R.day,rain:on.target}),Kt(i.name+" kommt dazu...","#9ee07a")},ct.handlers.world=i=>ui.receiveWorld(i),ct.handlers.lost=()=>{if(ui.state!=="menu"){if(ct.isHost){Kt("Mehrspieler-Verbindung beendet.","#ff9c7a");return}ui.mpErr=ct.dedicated?"Die Verbindung zum Server wurde getrennt.":"Die Verbindung zum Host wurde getrennt.",ui.toMenu(),ui.screen="mp"}}}var ui={version:Gp,weather:()=>on,state:"menu",screen:"main",paused:!1,pauseScreen:"main",gen:null,genMsg:"",genP:0,tip:ku[0],tipT:0,hasSave:!1,info:null,savedFlash:0,autosaveT:0,last:0,acc:0,menuT:0,logo:null,async boot(){resize(),Dt.init(document.getElementById("gl")),R.scene=Dt.scene,Ae.init(Dt.scene),on.init(Dt.scene),Z.init(),kn.load(),A_(),Ou.init(),Fu&&!opts.mobileInit&&(Object.assign(opts,{mobileInit:1,rd3:64,res3:.75,bloom3:!1,shadows3:!1}),saveOpts(),Dt.applyOpts()),Fu&&(this.noLock=!0,Z.touch=!0),Jt.val.name=opts.mpName||"Specht"+(100+Math.floor(Math.random()*900)),Jt.val.addr=opts.mpAddr||"",uo.build();let i=this.makeMenuBg();uo.scene.background=i,this.menuPass(),await Ts.open();try{let n=await Ts.get("texpacks");Array.isArray(n)&&(ii.custom=n)}catch{}opts.texpack&&opts.texpack!=="standard"&&(ii.apply(opts.texpack),ho()),opts.shaderpack&&opts.shaderpack!=="standard"&&ir.apply(opts.shaderpack),this.info=await Ts.get("info"),this.hasSave=!!this.info,this.tip=pick(ku),Snd.setTrack("menu"),addEventListener("keydown",()=>{Bc.active=!1}),addEventListener("mousemove",n=>{Math.abs(n.movementX)+Math.abs(n.movementY)>2&&(Bc.active=!1),document.pointerLockElement===cv?(Bi.dx+=n.movementX,Bi.dy+=n.movementY):this.noLock&&this.state==="game"&&!this.paused&&!Z.blocking()&&(Bi.dx+=n.movementX*1.4,Bi.dy+=n.movementY*1.4)}),document.addEventListener("pointerlockchange",()=>{!this.noLock&&document.pointerLockElement!==cv&&this.state==="game"&&!Z.blocking()&&!R.P.dead&&!this.paused&&!R.sleepT&&(this.paused=!0,this.pauseScreen="main")}),cv.addEventListener("mousedown",()=>{this.state==="game"&&!this.paused&&!Z.blocking()&&!this.locked()&&this.lock()});let t=n=>{let s=Math.min(100,n-(this.last||n));this.last=n,this.state==="game"&&!this.paused&&!document.hidden&&Dt.autoScale(s),this.fpsT=(this.fpsT||0)+s,this.fpsN=(this.fpsN||0)+1,this.fpsT>=500&&(this.fps=Math.round(this.fpsN*1e3/this.fpsT),this.fpsT=0,this.fpsN=0),this.acc+=s;let r=0;Bc.poll();let a={lp:mouse.lp,rp:mouse.rp,mp:mouse.mp,wheel:mouse.wheel};for(;this.acc>=1e3/60&&r<4;)this.update(1/60),endInput(),this.acc-=1e3/60,r++;r===4&&(this.acc=0),r>0?(Object.assign(mouse,a),this.render(s/1e3),mouse.lp=mouse.rp=mouse.mp=!1,mouse.wheel=0):(Object.assign(mouse,{lp:!1,rp:!1,mp:!1,wheel:0}),this.render(s/1e3),Object.assign(mouse,a)),requestAnimationFrame(t)};requestAnimationFrame(t);let e=/quick(\d*)/.exec(location.hash);e&&this.newWorld(+e[1]||12345)},locked(){return this.noLock||Bc.active||document.pointerLockElement===cv},lock(){if(this.noLock)return;let i=()=>{this.noLock=!0,Kt("Maus kann nicht gefangen werden - bewege die Maus zum Umschauen.","#c9e88a")};try{let t=cv.requestPointerLock({unadjustedMovement:!0});t&&t.catch&&t.catch(()=>{try{let e=cv.requestPointerLock();e&&e.catch&&e.catch(i)}catch{i()}})}catch{try{cv.requestPointerLock()}catch{i()}}},unlock(){document.pointerLockElement&&document.exitPointerLock()},makeMenuBg(){let i=document.createElement("canvas");i.width=4,i.height=256;let t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#3a4a8a"),e.addColorStop(.45,"#c87a6a"),e.addColorStop(.75,"#f0a070"),e.addColorStop(1,"#f0c890"),t.fillStyle=e,t.fillRect(0,0,4,256);let n=new Kn(i);return n.colorSpace=He,n},menuPass(){Dt.composer.passes[0].scene=uo.scene,this.inMenuScene=!0},gamePass(){Dt.composer.passes[0].scene=Dt.scene,this.inMenuScene=!1},newWorld(i){this.state="loading",this.unlock(),this.gen=W.generate(i||Math.random()*1e9|0),this.genMsg="Samen werden gepflanzt",this.genP=0,this.loadPhase="gen",this.fresh=!0},async continueGame(){this.state="loading",this.genMsg="Spielstand wird geladen",this.genP=.1,this.loadPhase="wait";let i=await Ts.get("save");if(!i){Kt("Kein Spielstand gefunden.","#ff9c7a"),this.state="menu";return}setTimeout(()=>{try{W.deserialize(i.world,i.meta),Object.assign(R,{mode:i.mode||"survival",cheats:!!i.cheats,time:i.time,day:i.day,bosses:i.bosses,won:i.won,winShown:i.won,winAck:i.winAck!==!1,playTime:i.playTime||0,kills:i.kills||0,stats:i.stats||{},quest:i.quest||0});let t=gu();Object.assign(t,i.P),this.fresh=!1,this.pendingP=t,this.loadPhase="mesh",this.genMsg="Wald wird aufgebaut"}catch(t){console.error(t),Kt("Spielstand besch\xE4digt.","#ff9c7a"),this.state="menu"}},30)},startGame(){for(let n of R.enemies.slice())tr(n);for(let n of R.drops)R.scene.remove(n.sprite);R.boss&&R.boss.remove(),Object.assign(R,{enemies:[],drops:[],projs:[],boss:null,toasts:[],texts:[],title:null,frame:0,shake:0,sleepT:0}),this.fresh?(Object.assign(R,{mode:this.newMode||"survival",cheats:this.newMode==="creative",time:.3,day:1,stats:{},quest:0,bosses:{queen:0,owl:0,worm:0,hawk:0},won:!1,winShown:!1,winAck:!1,playTime:0,kills:0}),R.P=gu(),vn("Peckventure","Ein neuer Morgen im "+ts[W.biomeAt(W.spawn[0],W.spawn[2])].n,"#ffe08a"),setTimeout(()=>Kt("Tipp: Tab \xF6ffnet Rucksack und Werkbank. Klick ins Spiel, um die Maus zu fangen.","#c9e88a"),4500)):R.P=this.pendingP;let i=this.mpJoin&&this.mpJoin.player;if(i&&i.P){Object.assign(R.P,i.P);for(let n of["bosses","stats","quest","kills","playTime","won","winAck"])i[n]!==void 0&&(R[n]=i[n]);R.winShown=!!R.won}xu(R.P),hi.init(),Z.buildMap(),W.onChange=(n,s,r,a)=>{Z.mapUpdateAround(n,r),ct.queueBlock(n,s,r,a)},lt.pitch=-.2,lt.cx=0,lt.curDist=0;let t=0,e=-1;for(let n=0;n<16;n++){let s=n/16*Math.PI*2,r=Math.sin(s),a=Math.cos(s),o=W.raycast(R.P.x,R.P.y+.6,R.P.z,r,.2,a,6,c=>ti[c]===1),l=o?o.t:6;l>e+.01&&(e=l,t=s)}if(lt.yaw=t,R.P.yaw=t+Math.PI,Z.inv=Z.map=Z.shop=!1,Z.held=null,this.mpJoin||(ct.chat.length=0),this.mpJoin&&(R.mode="survival"),Cu(R.P,R.mode||"survival"),this.paused=!1,this.state="game",this.autosaveT=0,on.reset(),this.gamePass(),Snd.setTrack("day"),this.lock(),this.mpJoin){let n=this.mpJoin;this.mpJoin=null,R.time=n.time,R.day=n.day,on.target=n.rain||0,R.title=null,ct.dedicated?vn(n.server||"Server",i?"Willkommen zur\xFCck!":"Willkommen auf dem Server","#9ee07a"):vn("Mehrspieler","Willkommen in der Welt deines Freundes","#9ee07a"),ct.ready=!0,ct.flushPending()}if(this.pendingServer){let n=this.pendingServer;this.pendingServer=null,this.finishServer(n)}},playerData(){let i=R.P;return{P:{x:i.x,y:i.y,z:i.z,hp:Math.max(1,i.hp),maxhp:i.maxhp,inv:i.inv,beak:i.beak,armor:i.armor,wings:i.wings,spawn:i.spawn,sel:i.sel,yaw:i.yaw},bosses:R.bosses,stats:R.stats,quest:R.quest,kills:R.kills,playTime:R.playTime,won:R.won,winAck:R.winAck}},async finishServer(i){vn("Server wird erstellt","einen Moment...","#9ee07a");let t=(Jt.val.name||opts.mpName||"").trim()||"Specht",e=await window.peckDesktop.serverCreate({name:i.name,owner:t,player:i.fromSave?this.playerData():null,world:W.serialize(),meta:W.metaOut(),time:R.time,day:R.day});if(!e.ok){Kt("Server-Fehler: "+e.error,"#ff6a5a");return}this.srv=e,Kt('Server "'+e.name+'" l\xE4uft - auch wenn du das Spiel schlie\xDFt.',"#9ee07a");for(let n of R.enemies.slice())tr(n);R.boss&&R.boss.remove(),Dt.clearSections(),this.joinGame("127.0.0.1:"+e.port)},async refreshServer(){if(Un&&window.peckDesktop.serverStatus)try{this.srv=await window.peckDesktop.serverStatus()}catch{this.srv=null}},drawServerMenu(){let t=Math.min(VH-30,232),e=Math.round(VW/2-300/2),n=Math.round(Math.max(24,VH/2-t/2+12));Z.panel(e,n,300,t,"Eigener Server"),this.srvAsked||(this.srvAsked=!0,this.refreshServer());let s=this.srv,r=this.srvBusy,a=n+12,o=(c,h)=>{wrapText(c,276).forEach(u=>{text(u,e+12,a,h||it.dim,1,0),a+=9}),a+=3},l=async c=>{if(!this.srvBusy){this.srvBusy=!0,this.mpErr=null;try{await c()}finally{this.srvBusy=!1}}};if(s?s.running?(text('Dein Server "'+s.name+'" l\xE4uft',e+12,a,"#9ee07a",1,0),a+=12,o("Freunde verbinden sich mit "+(s.ips[0]||"deiner IP")+" (oder finden ihn unter Mehrspieler). Er l\xE4uft weiter, auch wenn du Peckventure schlie\xDFt."),Z.btn(e+12,a,130,15,"Beitreten")&&this.joinGame("127.0.0.1:"+s.port),Z.btn(e+300-142,a,130,15,r?"bitte warten...":"Server stoppen")&&l(async()=>{this.srv=await window.peckDesktop.serverStop()}),a+=22):s.exists&&(text('Server-Welt "'+s.name+'" (gestoppt)',e+12,a,it.gold,1,0),a+=12,Z.btn(e+12,a,276,15,r?"startet...":"Server starten")&&l(async()=>{let c=await window.peckDesktop.serverStart();c.ok||(this.mpErr=c.error),await this.refreshServer()}),a+=22):o("Server-Status wird gelesen..."),s&&s.canAutostart&&s.exists&&(Z.btn(e+12,a,276,14,(s.autostart?"[x]":"[ ]")+" Beim Start des Computers mitstarten")&&l(async()=>{this.srv=await window.peckDesktop.serverAutostart(!s.autostart)}),a+=20),s&&!s.running){text(s.exists?"Oder neu erstellen (ersetzt die Server-Welt)":"Neuen Server erstellen",e+12,a,it.gold,1,0),a+=12,text("Name",e+12,a+3,it.dim,1,0),Jt.val.srv==null&&(Jt.val.srv=(Jt.val.name||opts.mpName||"Specht").trim()+"s Server"),Jt.draw(e+60,a,228,"srv","Name des Servers"),a+=18;let c=270/2,h=(Jt.val.srv||"").trim()||"Peckventure-Server";Z.btn(e+12,a,c,15,"Mit neuer Welt")&&(this.pendingServer={name:h,fromSave:!1},Jt.field=null,this.newMode="survival",this.newWorld()),this.hasSave&&Z.btn(e+18+c,a,c,15,"Mit meinem Spielstand")&&(this.pendingServer={name:h,fromSave:!0},Jt.field=null,this.continueGame()),a+=22}return this.mpErr&&wrapText(this.mpErr,276).slice(0,2).forEach((c,h)=>text(c,e+300/2,a+h*9,"#ff8a7a",1,1)),Z.btn(e+300/2-50,n+t-20,100,14,"Zur\xFCck")||Jt.esc?(Jt.esc=null,Jt.field=null,this.screen="mp",this.scanStarted=!1,!0):!1},async openToFriends(){if(!nr.can()){Kt("Welt \xF6ffnen geht in der PC- und der Handy-App.","#ff9c7a");return}let i=await nr.host(Qs);if(!i.ok){Kt("Server-Fehler: "+i.error,"#ff6a5a");return}try{await ct.connect("ws://127.0.0.1:"+i.port,(Jt.val.name||opts.mpName||"").trim()||"Host",!0)}catch(t){Kt("Server-Fehler: "+t.message,"#ff6a5a"),nr.stop();return}ct.ips=i.ips,ct.port=i.port,ct.say(null,"Welt ge\xF6ffnet! Freunde verbinden sich mit: "+(i.ips[0]||"deiner IP")+(i.port!==Qs?":"+i.port:""),"#9ee07a"),Kt("Welt ist offen f\xFCr Freunde im Netzwerk.","#9ee07a"),Snd.play("lvl")},async joinGame(i){ns.stop();let t=(i||Jt.val.addr||"").trim().replace(/^wss?:\/\//,""),e=(Jt.val.name||"").trim()||"Specht";if(!t){this.mpErr="Bitte die Adresse des Hosts eingeben.";return}opts.mpName=e,i||(opts.mpAddr=t),saveOpts(),/:\d+$/.test(t)||(t+=":"+Qs),this.mpErr=null,this.state="loading",this.loadPhase="wait",this.genMsg="Verbinde mit "+t,this.genP=.05;try{await ct.connect("ws://"+t,e,!1)}catch(n){this.state="menu",this.screen="mp",this.mpErr=n.message+(location.protocol==="https:"?" (im Browser \xFCber https nicht m\xF6glich - nutze die Desktop-App)":"");return}this.genMsg="Welt wird empfangen",this.genP=.2},receiveWorld(i){this.genMsg="Welt wird aufgebaut",this.genP=.5,setTimeout(()=>{try{W.deserialize(i.world,i.meta),this.fresh=!0,this.mpJoin=i,this.loadPhase="mesh",this.genMsg="Wald wird aufgebaut"}catch(t){console.error(t),ct.close(),this.state="menu",this.screen="mp",this.mpErr="Welt konnte nicht geladen werden."}},30)},leaveMP(){ct.isHost&&nr.stop(),ct.close()},startScan(){this.scanStarted=!0,nr.ips().then(i=>ns.start(i))},drawMPMenu(){this.scanStarted||this.startScan();let i=300,t=Math.min(VH-30,232),e=Math.round(VW/2-i/2),n=Math.round(Math.max(24,VH/2-t/2+12));Z.panel(e,n,i,t,"Mehrspieler"),text("Dein Name",e+12,n+14,it.dim,1,0),Jt.draw(e+90,n+10,i-102,"name","Specht");let s=n+32;text("Offene Welten im WLAN",e+12,s,it.gold,1,0),ns.busy?text("suche... "+Math.round(ns.progress*100)+"%",e+i-12,s,it.dim,1,2):Z.btn(e+i-80,s-3,68,13,"Neu suchen")&&this.startScan(),s+=12;let r=s,a=ns.found.slice(0,4);if(a.length)for(let l of a){let c=(l.dedicated?"Server: "+l.name:(l.name||"Specht")+"s Welt")+"  \xB7  "+l.players+"/"+l.max+" Spieler"+(l.local?"  \xB7  dieses Ger\xE4t":"");Z.btn(e+12,s,i-24,15,c)&&this.joinGame(l.local?"127.0.0.1":l.host),s+=18}else{let l=ns.busy?"Noch nichts gefunden - die Suche l\xE4uft.":"Keine offene Welt gefunden. Der Host muss im selben WLAN sein und seine Welt ge\xF6ffnet haben.";wrapText(l,i-24).slice(0,2).forEach((c,h)=>text(c,e+12,s+3+h*9,it.dim,1,0))}if(s=r+Math.max(2,a.length)*18+4,Un&&window.peckDesktop.serverStatus&&Z.btn(e+12,r+Math.max(2,a.length)*18+4,i-24,15,"Server erstellen (l\xE4uft dauerhaft)"))return ns.stop(),this.screen="server",this.srvAsked=!1,this.mpErr=null,!1;Un&&window.peckDesktop.serverStatus&&(s+=20),text("Oder Adresse",e+12,s+4,it.dim,1,0),Jt.draw(e+90,s,i-160,"addr","z. B. 192.168.0.20"),(Z.btn(e+i-64,s,52,13,"Beitreten")||Jt.enter==="addr")&&(Jt.enter=null,Jt.field=null,this.joinGame()),s+=18,this.mpErr&&(wrapText(this.mpErr,i-24).slice(0,2).forEach((l,c)=>text(l,e+i/2,s+c*9,"#ff8a7a",1,1)),s+=20);let o=nr.can()?'Selbst eine Welt \xF6ffnen: Welt starten, Pause und "F\xFCr Freunde \xF6ffnen" w\xE4hlen. PC und Handy k\xF6nnen zusammen spielen.':"Selbst hosten geht in der PC- und der Handy-App. Hier kannst du beitreten.";return wrapText(o,i-24).slice(0,3).forEach((l,c)=>{s+c*9<n+t-26&&text(l,e+12,s+c*9,it.dim,1,0)}),Z.btn(e+i/2-50,n+t-20,100,14,"Zur\xFCck")||Jt.esc?(Jt.esc=null,Jt.field=null,ns.stop(),this.scanStarted=!1,this.screen="main",!0):!1},drawChat(){if(!ct.on&&!ct.chat.length&&!Z.chatOpen)return;let i=performance.now(),t=Z.chatOpen,e=ct.chat.filter(s=>t||i-s.t<1e4).slice(-7),n=VH-56-(t?16:0);for(let s=e.length-1;s>=0;s--){let r=e[s],a=t?1:Math.min(1,(1e4-(i-r.t))/1500),o=(r.name?r.name+": ":"")+r.msg,l=Math.min(textW(o)+6,VW*.55);ctx.globalAlpha=a*.55,ctx.fillStyle="#120a06",ctx.fillRect(4,n-2,l,11),ctx.globalAlpha=a,text(o,7,n,r.col||it.ink,1,0),n-=11}ctx.globalAlpha=1,t&&Jt.draw(4,VH-58,Math.min(260,VW*.5),"chat",ct.on?"Nachricht oder /befehl (Enter senden, Esc schlie\xDFen)":"/befehl eingeben, /help zeigt alle (Esc schlie\xDFen)");for(let s of ct.peers.values()){let r=s.P;if(!r||!r.model||!r.model.root.visible||Math.hypot(r.x-R.P.x,r.y-R.P.y,r.z-R.P.z)>48)continue;let o=Z.project(r.x,r.y+.95,r.z);if(!o)continue;let l=textW(s.name)+6;ctx.globalAlpha=.6,ctx.fillStyle="#120a06",ctx.fillRect(Math.round(o[0]-l/2),Math.round(o[1]-2),l,11),ctx.globalAlpha=1,text(s.name,Math.round(o[0]),Math.round(o[1]),"#ffe9c0",1,1)}ct.on&&text((ct.dedicated?"Server "+ct.server:ct.isHost?"Offen"+(ct.ips[0]?": "+ct.ips[0]:" im Netzwerk"):"Mehrspieler")+" \xB7 "+(ct.peers.size+1)+" Spieler",VW-8,122,"#9ee07a",1,2,"#000")},async save(i){if(ct.on&&ct.dedicated){R.P&&!R.P.dead&&(ct.send({t:"psave",d:this.playerData()}),i||(this.savedFlash=120));return}if(ct.on&&!ct.isHost){i||Kt("Im Mehrspieler speichert der Host die Welt.","#ffb070");return}let t=R.P;if(!t||t.dead)return;let e={v:1,world:W.serialize(),meta:W.metaOut(),time:R.time,day:R.day,mode:R.mode,cheats:!!R.cheats,bosses:R.bosses,won:R.won,winAck:R.winAck,playTime:R.playTime,kills:R.kills,stats:R.stats,quest:R.quest,P:{x:t.x,y:t.y,z:t.z,hp:Math.max(1,t.hp),maxhp:t.maxhp,inv:t.inv,beak:t.beak,armor:t.armor,wings:t.wings,spawn:t.spawn,sel:t.sel,yaw:t.yaw}},n=await Ts.put("save",e);this.info={day:R.day,bosses:Object.values(R.bosses).reduce((s,r)=>s+r,0),time:Date.now(),quest:R.quest},await Ts.put("info",this.info),this.hasSave=!0,n?this.savedFlash=120:i||Kt("Speichern fehlgeschlagen!","#ff6a5a")},sleep(i){let t=R.P;t.spawn=[i.x,i.y+1,i.z];let e=R.enemies.some(n=>n.type!=="goldbeetle"&&Math.hypot(n.x-t.x,n.z-t.z)<14);if(ct.on&&!ct.isHost&&yn()){Kt(ct.dedicated?"Schlafh\xF6hle gew\xE4hlt. Auf dem Server l\xE4uft die Nacht f\xFCr alle weiter.":"Schlafh\xF6hle gew\xE4hlt. Die Nacht \xFCberspringen kann nur der Host.","#ffe08a");return}yn()&&!R.boss&&!e&&!R.sleepT?(R.sleepT=150,Snd.play("heal"),Ce("slept")):yn()?(Kt(R.boss?"Du kannst nicht schlafen, solange ein Boss w\xFCtet.":"Feinde in der N\xE4he - an Schlaf ist nicht zu denken.","#ff9c7a"),Snd.play("fail")):(Kt("Schlafh\xF6hle gew\xE4hlt: Hier wachst du k\xFCnftig auf. Nachts kannst du hier schlafen.","#ffe08a"),Snd.play("heal"))},update(i){if(++this.tipT>480&&(this.tipT=0,this.tip=pick(ku)),this.savedFlash>0&&this.savedFlash--,this.state==="loading"){this.loadingUpdate();return}if(this.state==="menu"){kp.Escape&&this.screen!=="main"&&(this.screen="main",Jt.field=null);return}this.gameUpdate(i)},loadingUpdate(){if(this.loadPhase==="gen"&&this.gen){let i=performance.now();for(;performance.now()-i<30;){let t=this.gen.next();if(t.done){this.gen=null,this.loadPhase="mesh",this.genMsg="Wald wird aufgebaut";break}[this.genMsg,this.genP]=t.value}}else if(this.loadPhase==="mesh"){let i=this.fresh?W.spawn:[this.pendingP.x,0,this.pendingP.z];Dt.buildBudget=25,Dt.updateChunks(i[0],i[2]);let t=Dt.pendingNear(i[0],i[2]);this.genP=.9+t*.1,t>=1&&(Dt.buildBudget=6,this.startGame())}},gameUpdate(i){let t=R.P;if(Z.chatOpen){if(Jt.enter==="chat"){let s=(Jt.val.chat||"").trim();s.startsWith("/")?Nc.run(s,{P:t,main:this,weather:()=>on,killPlayer:yu}):s&&ct.on?ct.sendChat(s):s&&ct.say(ct.name||"Du",s,"#ffe08a"),Z.chatOpen=!1}else Jt.esc==="chat"&&(Z.chatOpen=!1);Z.chatOpen||(Jt.field=null,Jt.enter=Jt.esc=null,this.lock());for(let s in kp)kp[s]=!1}else if((kp.KeyT||kp.Enter||this.wantSlash)&&!Z.blocking()&&!this.paused&&!t.dead){Z.chatOpen=!0,Jt.focus("chat"),Jt.val.chat=this.wantSlash?"/":"",Nc.hi=-1;for(let s in kp)kp[s]=!1;this.unlock()}if(this.wantSlash=!1,Z.chatOpen||(Yr.input(keys,kp),kp.F1&&(this.hideHud=!this.hideHud),kp.F2&&(this.shotReq=!0),kp.F11&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{}))),kp.Escape&&(Z.map?Z.map=!1:Z.shop?Z.shop=!1:Z.inv?Z.closeInventory(t):(this.paused=!this.paused,this.pauseScreen="main",this.paused||this.lock()),!this.paused&&!Z.blocking()?this.lock():this.unlock()),this.paused||R.winShown&&!R.winAck)return;if((kp.Tab||kp.KeyI)&&!Z.shop&&(Z.inv?(Z.closeInventory(t),this.lock()):(Z.inv=!0,this.unlock())),kp.KeyM&&!Z.shop&&(Z.map=!Z.map,Z.map?this.unlock():Z.blocking()||this.lock()),kp.KeyE&&!Z.inv&&!Z.map&&(Z.shop?(Z.shop=!1,this.lock()):hi.near(t)&&(Z.shop=!0,this.unlock(),Snd.play("bird"),hi.k.say=R.stats.traded?"Wieder da? Schau, was ich habe!":"Ein Specht! Lass uns handeln.",hi.k.sayT=180)),Z.shop&&!hi.near(t)&&(Z.shop=!1,this.lock()),Z.chest&&(W.get(Z.chest.x,Z.chest.y,Z.chest.z)!==_s||Math.hypot(Z.chest.x+.5-t.x,Z.chest.y+.5-t.y,Z.chest.z+.5-t.z)>7)&&(Z.closeInventory(t),Z.blocking()||this.lock()),Uu.invOpen=Z.inv,R.sleepT>0){if(R.sleepT--,R.frame++,R.sleepT===75){R.time>.5&&(R.day++,Ce("days")),R.time=.24,t.hp=t.maxhp;for(let s of R.enemies.slice())s.type!=="goldbeetle"&&tr(s);on.target=0,this.save(!0)}R.sleepT===0&&vn("Guten Morgen","Tag "+R.day+" - ausgeruht und geheilt","#ffe08a"),_u(t,i),oo(t,i);return}R.frame++,R.playTime++,R.time+=1/(3600*12),R.time>=1&&(R.time-=1,R.day++,Ce("days"),Kt("Tag "+R.day+" beginnt.","#ffe08a")),t.dead&&t.deadT>90&&(mouse.lp||kp.Space)&&(mp(t),this.lock()),pp(t,i,Z.blocking()||!this.locked(),Uu),t.gliding?(this.glideRun=(this.glideRun||0)+1,hp("glideMax",this.glideRun)):this.glideRun=0,t.y<20&&(R.stats.deep=1),t.y<10&&(R.stats.deep10=1);let e=yn();for(let s of R.enemies.slice())Sp(s,i,t,e);R.boss&&R.boss.update(i,t),Ep(i,t),wp(i,t),hi.update(t,i,Z.shop),Ae.update(i);for(let s of R.texts)s.y+=s.vy*i,s.life--;R.texts=R.texts.filter(s=>s.life>0);for(let s of R.toasts)s.t--;R.toasts=R.toasts.filter(s=>s.t>0),R.title&&--R.title.t<=0&&(R.title=null);for(let s of kn.pop)s.t--;kn.pop=kn.pop.filter(s=>s.t>0),bp(t,e),on.update(t),this.ambient(t,e),R.frame%20===0&&Dp(t),R.frame%60===0&&kn.check(),_u(t,i),oo(t,i),ct.tick(t,i);let n=t.y<W.surfaceY(t.x,t.z)-10;Snd.setTrack(R.boss&&R.boss.state!=="flee"?"boss":n?"cave":e?"night":"day"),++this.autosaveT>10800&&(this.autosaveT=0,this.save(!0))},ambient(i,t){for(let e=0;e<3;e++){let n=Math.floor(i.x+rnd(-14,14)),s=Math.floor(i.z+rnd(-14,14)),r=Math.floor(i.y+rnd(-2,12)),a=W.get(n,r,s);je[a]===2&&W.get(n,r-1,s)===AIR&&Math.random()<.35&&Ae.add(n+Math.random(),r-.05,s+Math.random(),rnd(-.3,.3),0,rnd(-.3,.3),C_(a),.07,260,{grav:.35,drag:.995})}if(t&&Math.random()<.25){let e=i.x+rnd(-12,12),n=i.z+rnd(-12,12),s=W.topSolid(e,n)+rnd(1,3);Math.abs(s-i.y)<10&&W.get(Math.floor(e),Math.floor(s),Math.floor(n))===AIR&&Ae.add(e,s,n,rnd(-.3,.3),rnd(-.1,.2),rnd(-.3,.3),"#e8ff8a",.05,200,{grav:-.02,drag:.99,glow:!0})}},render(i){if(ctx.clearRect(0,0,VW,VH),ctx.imageSmoothingEnabled=!1,this.state==="game"){let e=R.P,n=Dt.setTime(R.time,on.rain,Dt.camera.position);Dt.updateChunks(e.x,e.z),this.updateDamageOverlay(),Yr.update3D(e),Dt.renderer.info.autoReset=!1,Dt.renderer.info.reset(),Dt.render(this.paused?0:i,Dt.camera.position),this.drawGameUI(e),this.shotReq&&(this.shotReq=!1,Ip(!this.hideHud),Snd.play("ui"),this.shotFlash=8),this.shotFlash>0&&(ctx.fillStyle="rgba(255,255,255,"+(this.shotFlash/10).toFixed(2)+")",ctx.fillRect(0,0,VW,VH),this.shotFlash--)}else uo.update(Dt.camera,i)&&this.state==="menu"&&this.screen==="main"&&Math.random()<.3&&Snd.play("peckWood"),Dt.composer.render(),this.state==="menu"?this.drawMenu():this.drawLoading();this.savedFlash>0&&(ctx.globalAlpha=Math.min(1,this.savedFlash/30),text("Gespeichert",VW-8,VH-12,"#9ee07a",1,2),ctx.globalAlpha=1),(this.state!=="game"||this.paused||Z.blocking()||R.winShown&&!R.winAck||!this.locked())&&mouse.x>=0&&(Z.held&&Z.item(Z.held,Math.round(mouse.x)-4,Math.round(mouse.y)-4,18),ctx.drawImage(Z.cursor,Math.round(mouse.x),Math.round(mouse.y)))},updateDamageOverlay(){this.crack||(this.crack=new Me(new Pe(1.004,1.004,1.004),new Di({color:0,transparent:!0,opacity:0,depthWrite:!1})),this.crackWire=new fs(new ks(new Pe(1.01,1.01,1.01)),new qn({color:1707014,transparent:!0,opacity:.55})),Dt.scene.add(this.crack),Dt.scene.add(this.crackWire));let i=R.P.target;if(i&&i.kind==="block"&&!Z.blocking()&&!this.paused&&!this.hideHud){this.crackWire.visible=!0,this.crackWire.position.set(i.x+.5,i.y+.5,i.z+.5);let t=W.dmg.get(W.idx(i.x,i.y,i.z)),e=R_(i.id);t&&e?(this.crack.visible=!0,this.crack.position.copy(this.crackWire.position),this.crack.material.opacity=.12+.45*Math.min(1,t/e.hard)):this.crack.visible=!1}else this.crackWire.visible=!1,this.crack.visible=!1},drawGameUI(i){if(R.sleepT>0){let e=R.sleepT,n=e>75?(150-e)/40:e/50;Z.drawHUD(i),ctx.fillStyle=`rgba(8,8,20,${clamp(n,0,1).toFixed(2)})`,ctx.fillRect(0,0,VW,VH),e>40&&e<130&&(ctx.globalAlpha=clamp(Math.min(e-40,130-e)/20,0,1),text("Z z z",VW/2,VH/2-4-e%30/10,"#c9d4ff",2,1),ctx.globalAlpha=1);return}Dt.uniforms.uUnder.value&&(ctx.fillStyle="rgba(20,60,120,0.25)",ctx.fillRect(0,0,VW,VH));let t=this.hideHud&&!Z.blocking()&&!this.paused&&!i.dead;t||(Z.debug=Yr.on,Z.drawHUD(i),this.drawAchPopups(),this.drawChat(),Z.blocking()||Yr.draw(i,this)),!t&&!Yr.on&&opts.fps3&&text((this.fps||"--")+" FPS"+(Dt.dynScale<1?" \xB7 "+Math.round(Dt.dynScale*100)+"%":""),6,VH-12,!this.fps||this.fps>=50?"#9fdc7a":this.fps>=30?"#ffd76a":"#ff7a6a",1,0),Z.shop&&!Z.inv&&(Z.drawShop(i),Z.drawTooltip(i)),Z.inv&&(Z.drawInventory(i,Uu),Z.drawTooltip(i)),Z.map&&Z.drawMap(i),!Z.blocking()&&!this.paused&&!this.locked()&&!i.dead&&(ctx.fillStyle="rgba(10,6,4,0.45)",ctx.fillRect(0,VH/2-14,VW,22),text("Klicke ins Spiel, um zu spielen",VW/2,VH/2-6,it.gold,1,1,"#000")),Ou.draw(),R.winShown&&!R.winAck&&this.drawVictory(),this.paused&&this.drawPause()},drawAchPopups(){let i=112;for(let t of kn.pop){let e=Math.min(1,t.t/30,(300-t.t)/15);ctx.globalAlpha=clamp(e,0,1);let n=150,s=VW-n-8;Z.panel(s,i,n,26),text("Erfolg!",s+8,i+6,it.gold,1,0),text(t.a.n,s+8,i+15,it.ink,1,0),ctx.globalAlpha=1,i+=32}},drawVictory(){ctx.fillStyle="rgba(10,6,4,0.65)",ctx.fillRect(0,0,VW,VH);let i=280,t=140,e=Math.round(VW/2-i/2),n=Math.round(VH/2-t/2);Z.panel(e,n,i,t,"Sieg!"),text("Der Himmel geh\xF6rt wieder den Spechten!",VW/2,n+16,it.gold,1,1),wrapText("Der Habichtk\xF6nig ist besiegt. Der Wald atmet auf, und \xFCberall h\xF6rst du das Trommeln deiner Artgenossen. Die Welt bleibt offen - spiel weiter, so lange du willst.",i-30).forEach((a,o)=>text(a,VW/2,n+34+o*10,it.ink,1,1));let r=Math.floor(R.playTime/3600);text("Spielzeit "+r+" Min. \xB7 "+R.kills+" Gegner \xB7 Tag "+R.day,VW/2,n+t-38,it.dim,1,1),Z.btn(VW/2-50,n+t-24,100,16,"Weiterspielen")&&(R.winAck=!0,this.lock())},drawPause(){if(ctx.fillStyle="rgba(10,6,4,0.55)",ctx.fillRect(0,0,VW,VH),this.pauseScreen==="controls"){this.drawControls()&&(this.pauseScreen="main");return}if(this.pauseScreen==="options"){this.drawOptions()&&(this.pauseScreen="main");return}if(this.pauseScreen==="packs"){this.drawPacks()&&(this.pauseScreen="main");return}if(this.pauseScreen==="ach"){this.drawAch()&&(this.pauseScreen="main");return}let i=[["Weiterspielen",()=>{this.paused=!1,this.lock()}],["Steuerung",()=>{this.pauseScreen="controls"}],["Optionen",()=>{this.pauseScreen="options"}],["Texturen & Shader",()=>{this.pauseScreen="packs"}],["Erfolge",()=>{this.pauseScreen="ach"}]];ct.on&&!ct.isHost?(ct.dedicated&&i.push(["Speichern",()=>this.save()]),i.push(["Welt verlassen",()=>this.toMenu()])):(nr.can()&&!ct.on&&i.push(["F\xFCr Freunde \xF6ffnen",()=>{this.openToFriends(),this.paused=!1,this.lock()}]),i.push(["Speichern",()=>this.save()],["Speichern & Men\xFC",async()=>{await this.save(),this.toMenu()}])),Un&&i.push(["Spiel beenden",async()=>{await this.save(!0),ct.on&&await new Promise(r=>setTimeout(r,400)),window.peckDesktop.quit()}]);let t=150,e=i.length*20+26,n=Math.round(VW/2-t/2),s=Math.round(VH/2-e/2);if(Z.panel(n,s,t,e,"Pause"),i.forEach(([r,a],o)=>{Z.btn(n+12,s+12+o*20,t-24,16,r)&&a()}),ct.on&&ct.isHost){let r=(ct.ips.length?ct.ips.join(" / "):"keine Netzwerk-IP gefunden")+(ct.port!==Qs?":"+ct.port:"");text("Freunde verbinden sich mit: "+r,VW/2,s+e+8,"#9ee07a",1,1,"#000"),text(ct.peers.size+1+" Spieler in der Welt",VW/2,s+e+18,it.ink,1,1,"#000")}},toMenu(){ct.on&&ct.dedicated&&this.save(!0),ct.on&&this.leaveMP(),Z.chatOpen=!1,Jt.field=null,this.state="menu",this.screen="main",this.paused=!1,this.unlock();for(let i of R.enemies.slice())tr(i);R.boss&&R.boss.remove(),Dt.clearSections(),this.menuPass(),Snd.setTrack("menu")},drawControls(){let i=[["W A S D","Laufen (relativ zur Kamera)"],["Maus","Umschauen"],["Leertaste","Springen \xB7 in der Luft flattern \xB7 halten: gleiten"],["W am Stamm","Festkrallen, W/S klettern, A/D um den Stamm"],["Linksklick","Picken: Bl\xF6cke abbauen, angreifen"],["Rechtsklick","Block setzen \xB7 essen \xB7 benutzen \xB7 schlafen"],["Q / Mittelklick","Zunge: Larven, Harz, Beute greifen"],["F (am Stamm)","Trommelwirbel: Schockwelle"],["1-0 / Mausrad","Schnellleiste"],["Tab / I","Rucksack und Werkbank"],["E","Mit Kuno handeln"],["M","Karte"],["V / F5","Kameraperspektive wechseln"],["Shift + Mausrad","Kamera-Abstand"],["Esc","Pause"],["Strg / 2x W","Sprinten"],["T / Enter / /","Chat und Befehle (/help)"],["F1 \xB7 F2 \xB7 F3","Anzeige aus \xB7 Bildschirmfoto \xB7 Debug (F3+Q Hilfe)"],["F11","Vollbild"],["2x Leertaste","Kreativ: Fliegen (Leertaste hoch, Shift runter)"],["Gamepad","A springen, RT picken, LT setzen, Y Zunge, RB trommeln"]],t=Math.min(440,VW-20),e=i.length*11+40,n=Math.round(VW/2-t/2),s=Math.round(VH/2-e/2);return Z.panel(n,s,t,e,"Steuerung"),i.forEach(([r,a],o)=>{text(r,n+12,s+12+o*11,it.gold,1,0),text(a,n+100,s+12+o*11,it.ink,1,0)}),Z.btn(n+t/2-40,s+e-22,80,15,"Zur\xFCck")||kp.Escape},drawPacks(){let i=Math.min(470,VW-12),t=Math.min(VH-16,262),e=Math.round(VW/2-i/2),n=Math.round(VH/2-t/2);this.state==="game"&&(ctx.fillStyle="rgba(10,6,4,0.25)",ctx.fillRect(0,0,VW,VH)),Z.panel(e,n,i,t,"Texturen & Shader");let s=this.packTab||"tex";Z.btn(e+10,n+8,110,14,"Texturpakete")&&(this.packTab="tex",this.packScroll=0),Z.btn(e+124,n+8,110,14,"Shader")&&(this.packTab="sh",this.packScroll=0),ctx.fillStyle="#ffd76a",ctx.fillRect(s==="tex"?e+10:e+124,n+23,110,2);let r=s==="tex"?ii.all():po,a=s==="tex"?ii.cur:ir.cur;text(r.length+(s==="tex"?" Pakete":" Shader")+" \xB7 Klick = sofort anwenden",e+i-10,n+12,it.dim,1,2);let o=22,l=n+30,c=n+t-26,h=Math.max(1,Math.floor((c-l)/o)),u=Math.max(0,r.length-h);Z.inRect(e,l,i,c-l)&&mouse.wheel&&(this.packScroll=clamp((this.packScroll||0)+Math.sign(mouse.wheel),0,u),mouse.wheel=0),this.packScroll=clamp(this.packScroll||0,0,u);let f=i-22;for(let g=0;g<h&&g+this.packScroll<r.length;g++){let v=r[g+this.packScroll],p=e+8,m=l+g*o,y=v.id===a,S=Z.inRect(p,m,f,o-2);ctx.fillStyle=y?"#5a3c22":S?"#3e2a1c":g%2?"rgba(0,0,0,0.14)":"rgba(0,0,0,0)",ctx.fillRect(p,m,f,o-2),y&&(ctx.fillStyle=it.gold,ctx.fillRect(p,m,2,o-2));let _=p+8;if(s==="tex")ctx.imageSmoothingEnabled=!1,ctx.drawImage(ii.preview(v.id),p+6,m+2,64,16),_=p+76;else{for(let A=0;A<3;A++)ctx.fillStyle=A<(v.cost||0)?v.cost>=3?"#ff8a6a":v.cost===2?"#ffd76a":"#9ee07a":"#2a1a10",ctx.fillRect(p+6+A*5,m+13,4,4);_=p+26}if(text(v.n,_,m+3,y?it.gold:it.ink,1,0),text(v.d,_,m+12,it.dim,1,0),v.custom&&Z.btn(p+f-18,m+3,14,14,"x"))return this.deleteTexPack(v.id),!1;S&&mouse.lp&&!y&&(Snd.play("ui"),s==="tex"?(ii.apply(v.id),ho(),opts.texpack=v.id):(ir.apply(v.id),opts.shaderpack=v.id),saveOpts())}if(r.length>h){let g=c-l-2,v=Math.max(8,g*h/r.length),p=l+(g-v)*this.packScroll/u;ctx.fillStyle="#2a1a10",ctx.fillRect(e+i-10,l,3,g),ctx.fillStyle=it.wood4,ctx.fillRect(e+i-10,Math.round(p),3,Math.round(v))}let d=n+t-20;return s==="tex"?(Z.btn(e+10,d,110,14,"Eigenes laden")&&this.importTexPack(),Z.btn(e+124,d,110,14,"Vorlage speichern")&&this.exportTexTemplate()):text("Punkte: Leistungsbedarf",e+12,d+4,it.dim,1,0),this.packMsg&&this.packMsg[2]>Date.now()&&text(this.packMsg[0],e+i/2,d-9,this.packMsg[1],1,1,"#000"),Z.btn(e+i-90,d,80,14,"Fertig")||kp.Escape},async importTexPack(){let i=document.createElement("input");i.type="file",i.accept="image/png,image/*",i.multiple=!0,i.onchange=async()=>{let t=[...i.files];if(!t.length)return;let e=l=>l.name.replace(/\.[^.]+$/,""),n=l=>new Promise(c=>{let h=new Image;h.onload=()=>c(h),h.onerror=()=>c(null),h.src=URL.createObjectURL(l)}),s=new Set(nn),r={};if(t.length===1&&!s.has(e(t[0]))){let l=await n(t[0]);l&&(r=Pu(l))}else for(let l of t){if(!s.has(e(l)))continue;let c=await n(l);c&&(r[e(l)]=zp(c))}let a=Object.keys(r).length;if(!a){this.packMsg=["Keine passenden Bilder gefunden (Vorlage oder Texturnamen benutzen)","#ff8a7a",Date.now()+5e3];return}let o={id:"custom_"+Date.now(),n:(t.length===1?e(t[0]):"Eigenes Paket "+(ii.custom.length+1)).slice(0,24),tex:r};ii.custom.push(o),await Ts.put("texpacks",ii.custom),ii.apply(o.id),ho(),opts.texpack=o.id,saveOpts(),this.packMsg=['"'+o.n+'" geladen: '+a+" Texturen","#9ee07a",Date.now()+5e3]},i.click()},async deleteTexPack(i){ii.custom=ii.custom.filter(t=>t.id!==i),await Ts.put("texpacks",ii.custom),ii.cur===i&&(ii.apply("standard"),ho(),opts.texpack="standard",saveOpts())},exportTexTemplate(){let i=Nu().toDataURL("image/png"),t="Peckventure-Texturvorlage.png";if(Un&&window.peckDesktop.saveShot)window.peckDesktop.saveShot(t,i).then(e=>{this.packMsg=[e&&e.ok?"Gespeichert in Bilder/Peckventure: "+t:"Speichern fehlgeschlagen",e&&e.ok?"#9ee07a":"#ff8a7a",Date.now()+6e3]});else{let e=document.createElement("a");e.href=i,e.download=t,document.body.appendChild(e),e.click(),e.remove(),this.packMsg=["Vorlage heruntergeladen: "+t,"#9ee07a",Date.now()+5e3]}},drawOptions(){let e=Math.round(VW/2-130),n=Math.round(VH/2-264/2);Z.panel(e,n,260,264,"Optionen");let s=n+14,r=f=>{text(f,e+12,s,it.ink,1,0)},a=[["Niedrig",{rd3:64,res3:.75,bloom3:!1,shadows3:!1}],["Mittel",{rd3:96,res3:1,bloom3:!0,shadows3:!1}],["Hoch",{rd3:160,res3:1,bloom3:!0,shadows3:!0}]],o=a.findIndex(([,f])=>Object.keys(f).every(d=>(opts[d]===void 0?{rd3:96,res3:1,bloom3:!0,shadows3:!1}[d]:opts[d])===f[d]));r("Grafikstufe"),Z.btn(e+120,s-3,120,13,o<0?"Eigene":a[o][0])&&(Object.assign(opts,a[(o+1)%a.length][1]),Dt.dynScale=1,Dt.applyOpts()),s+=17,r("Musik"),opts.music=Z.slider(e+120,s+2,120,opts.music,"mu"),s+=16,r("Effekte"),opts.sfx=Z.slider(e+120,s+2,120,opts.sfx,"sf"),s+=16,r("Mausempfindlichkeit"),opts.sens3=.3+Z.slider(e+120,s+2,120,((opts.sens3||1)-.3)/2.2,"se")*2.2,s+=16,r("Sichtfeld "+Math.round(opts.fov3||72));let l=55+Z.slider(e+120,s+2,120,((opts.fov3||72)-55)/45,"fv")*45;Math.abs(l-(opts.fov3||72))>.5&&(opts.fov3=l,Dt.camera.fov=l,Dt.camera.updateProjectionMatrix()),s+=18;let c=[64,96,128,160,192];if(r("Sichtweite"),Z.btn(e+120,s-3,120,13,(opts.rd3||96)+" Bl\xF6cke")){let f=c.indexOf(opts.rd3||96);opts.rd3=c[(f+1)%c.length],Dt.applyOpts()}s+=17;let h=[.6,.75,1];if(r("Aufl\xF6sung"),Z.btn(e+120,s-3,120,13,Math.round((opts.res3||1)*100)+" %")){let f=h.indexOf(opts.res3||1);opts.res3=h[(f+1)%h.length],Dt.applyOpts()}s+=17,r("Leuchten (Bloom)"),Z.btn(e+120,s-3,120,13,opts.bloom3===!1?"Aus":"An")&&(opts.bloom3=opts.bloom3===!1,Dt.applyOpts()),s+=17,r("Sonnenschatten"),Z.btn(e+120,s-3,120,13,opts.shadows3===!0?"An":"Aus")&&(opts.shadows3=opts.shadows3!==!0),s+=17,r("Auto-Aufl\xF6sung"),Z.btn(e+120,s-3,120,13,opts.auto3===!1?"Aus":"An")&&(opts.auto3=opts.auto3===!1,Dt.dynScale=1,Dt.applyScale()),s+=17,r("FPS anzeigen (F3)"),Z.btn(e+120,s-3,120,13,opts.fps3?"An":"Aus")&&(opts.fps3=!opts.fps3),s+=17,r("Bildschirmwackeln"),Z.btn(e+120,s-3,120,13,opts.shake===!1?"Aus":"An")&&(opts.shake=opts.shake===!1),s+=17,r("Maus Y umkehren"),Z.btn(e+120,s-3,120,13,opts.invY3?"An":"Aus")&&(opts.invY3=!opts.invY3),s+=17,Snd.applyVol&&Snd.applyVol();let u=Z.btn(e+260/2-40,n+264-20,80,14,"Zur\xFCck")||kp.Escape;return u&&saveOpts(),u},drawAch(){let i=VW>=420?2:1,t=Math.floor(Math.min(220,(VW-24)/i)),e=Math.ceil(Zr.length/i),n=Math.min(22,Math.floor((VH-70)/e)),s=t*i+16,r=e*n+36,a=Math.round(VW/2-s/2),o=Math.round(VH/2-r/2);return Z.panel(a,o,s,r,"Erfolge "+kn.count()+"/"+Zr.length),Zr.forEach((l,c)=>{let h=a+8+c%i*t,u=o+10+Math.floor(c/i)*n,f=kn.got[l.id];ctx.fillStyle=f?"#ffd76a":"#3a2a1c",ctx.fillRect(h,u+2,7,7),text(l.n,h+11,u+1,f?it.gold:it.dim,1,0),n>=18&&text(l.d,h+11,u+10,f?it.ink:"#6a5a48",1,0,!1)}),Z.btn(a+s/2-40,o+r-20,80,14,"Zur\xFCck")||kp.Escape},makeLogo(){let i="PECKVENTURE",e=textW(i)*4+16,n=44,s=document.createElement("canvas");s.width=e,s.height=n;let r=s.getContext("2d");r.imageSmoothingEnabled=!1;let a=window.ctx;text(i,e/2,8,"#2a140a",4,1,!1,r);for(let[h,u]of[[-2,0],[2,0],[0,-2],[0,2],[2,2]])text(i,e/2+h,8+u,"#2a140a",4,1,!1,r);let[o,l]=[document.createElement("canvas"),null];text(i,e/2,8,"#ffd76a",4,1,!1,r),r.globalCompositeOperation="source-atop";let c=r.createLinearGradient(0,8,0,36);return c.addColorStop(0,"#fff0b0"),c.addColorStop(.5,"#ffb84a"),c.addColorStop(1,"#d8602a"),r.fillStyle=c,r.fillRect(0,8,e,28),r.globalCompositeOperation="source-over",s},drawMenu(){this.menuT++,this.logo||(this.logo=this.makeLogo()),ctx.fillStyle="rgba(20,10,6,0.18)",ctx.fillRect(0,0,VW,VH);let i=this.logo.width,t=Math.round(VW/2-i/2),e=Math.round(VH*.08+Math.sin(this.menuT*.03)*2);if(ctx.drawImage(this.logo,t,e),text("3D",t+i-6,e+this.logo.height-4,"#9ee07a",2,2,"#1a0c06"),text("Ein Specht-Abenteuer in drei Dimensionen",VW/2,e+this.logo.height+8,"#fff0d0",1,1,"#2a140a"),this.screen==="controls"){this.drawControls()&&(this.screen="main");return}if(this.screen==="options"){this.drawOptions()&&(this.screen="main");return}if(this.screen==="packs"){this.drawPacks()&&(this.screen="main");return}if(this.screen==="ach"){this.drawAch()&&(this.screen="main");return}if(this.screen==="mp"){this.drawMPMenu();return}if(this.screen==="server"){this.drawServerMenu();return}if(this.screen==="newworld"){let g=Math.round(VW/2-130),v=Math.round(VH/2-128/2);Z.panel(g,v,260,128,"Neue Welt");let p=this.newMode||"survival";if(text("Spielmodus",g+14,v+14,it.dim,1,0),Z.btn(g+80,v+10,80,15,"\xDCberleben")&&(this.newMode="survival"),Z.btn(g+166,v+10,80,15,"Kreativ")&&(this.newMode="creative"),ctx.fillStyle="#ffd76a",ctx.fillRect(p==="creative"?g+166:g+80,v+26,80,2),text(p==="creative"?"Unendlich Bl\xF6cke, fliegen, keine Gefahr":"Sammeln, bauen, Bosse besiegen",VW/2,v+34,it.ink,1,1),text("Seed",g+14,v+52,it.dim,1,0),Jt.draw(g+80,v+48,166,"seed","leer = zuf\xE4llig"),this.hasSave&&text("Dein alter Spielstand wird \xFCberschrieben!",VW/2,v+72,"#ff9c7a",1,1),Z.btn(g+14,v+128-26,110,16,"Welt erschaffen")){let m=(Jt.val.seed||"").trim(),y=0;m&&(y=/^-?\d+$/.test(m)?parseInt(m,10)|0:[...m].reduce((S,_)=>S*31+_.charCodeAt(0)|0,7),y||(y=1)),this.screen="main",Jt.field=null,this.newMode=p,this.newWorld(y||void 0)}(Z.btn(g+260-104,v+128-26,90,16,"Abbrechen")||kp.Escape)&&(this.screen="main",Jt.field=null);return}let n=[];this.hasSave&&n.push(["Weiterspielen","Tag "+this.info.day+" \xB7 Bosse "+this.info.bosses+"/4",()=>this.continueGame()]),n.push(["Neue Welt",null,()=>{this.screen="newworld",this.newMode="survival",Jt.val.seed=""}]),n.push(["Mehrspieler",null,()=>{this.screen="mp",this.mpErr=null,this.scanStarted=!1}]),n.push(["Steuerung",null,()=>{this.screen="controls"}]),n.push(["Optionen",null,()=>{this.screen="options"}]),n.push(["Texturen & Shader",ii.get(ii.cur).n+" \xB7 "+ir.get(ir.cur).n,()=>{this.screen="packs"}]),n.push(["Erfolge",kn.count()+"/"+Zr.length,()=>{this.screen="ach"}]),Un&&n.push(["Beenden",null,()=>window.peckDesktop.quit()]);let s=24,r=10,a=120,o=e+this.logo.height+22;o+n.length*(s+r)+4>VH-26&&(s=18,r=Math.max(2,Math.floor((VH-26-o-n.length*s-4)/n.length)));let l=n.length*(s+r),c=Math.round(Math.max(o,VH/2-l/2+20));c+l>VH-26&&(c=Math.round(o));let h=Math.round(VW*.08);n.forEach(([f,d,g],v)=>{let p=d?s+4:s;Z.sign(h,c,a,p,f,this.menuT*.2+v,d)&&g(),c+=p+r});let u=wrapText("Tipp: "+this.tip,Math.min(260,VW-40));u.forEach((f,d)=>text(f,VW/2,VH-18-(u.length-1-d)*9,"#fff0d0",1,1,"#2a140a")),text("v"+Gp,VW-6,VH-10,"rgba(255,240,208,0.6)",1,2,!1)},drawLoading(){ctx.fillStyle="rgba(14,8,6,0.82)",ctx.fillRect(0,0,VW,VH);let i=Math.min(240,VW-40),t=Math.round(VW/2-i/2),e=Math.round(VH/2);text("Peckventure 3D",VW/2,e-40,it.gold,2,1,"#000"),text(this.genMsg+"...",VW/2,e-14,it.ink,1,1),ctx.fillStyle=it.wood0,ctx.fillRect(t-2,e-2,i+4,10),ctx.fillStyle="#2a1a10",ctx.fillRect(t,e,i,6),ctx.fillStyle=it.gold,ctx.fillRect(t,e,Math.round(i*this.genP),6),wrapText(this.tip,Math.min(260,VW-40)).forEach((s,r)=>text(s,VW/2,e+26+r*9,it.dim,1,1))}};function R_(i){return T[i]}var Wp={};function C_(i){return Wp[i]||(Wp[i]=T[i].map||"#3f8a2e")}window.PeckDbg={cam:lt,look:Bi,UI:Z,NPC:hi,Weather:on,spawnEnemy:js,trySummon:bu,MP:ct,TextIn:Jt,texCanvas:no,TEX_NAMES:nn,TexPacks:ii,ShaderPacks:ir,SHADER_PACKS:po,makeTemplate:Nu,sheetToTextures:Pu};window.PeckMain=ui;window.PeckG=R;window.PeckWorld=W;window.PeckR=Dt;ui.boot();IT;BEAKS;ARMORS;WINGS;UPG;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
