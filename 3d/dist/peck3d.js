(()=>{var ad=0,$h=1,od=2;var to=1,ld=2,Jr=3,As=0,vi=1,Je=2,os=0,$r=1,eo=2,jh=3,Qh=4,cd=5;var js=100,hd=101,ud=102,fd=103,dd=104,pd=200,md=201,gd=202,xd=203,tu=204,eu=205,vd=206,yd=207,_d=208,Md=209,bd=210,Sd=211,wd=212,Td=213,Ed=214,bl=0,Sl=1,wl=2,Hr=3,Tl=4,El=5,Al=6,Rl=7,tc=0,Ad=1,Rd=2,Pn=0,io=1,no=2,so=3,Qs=4,ro=5,ao=6,oo=7;var iu=300,tr=301,jr=302,ec=303,ic=304,Cl=1e3,In=1001,Il=1002,be=1003,Cd=1004;var er=1005;var xi=1006,nc=1007;var bn=1008;var Ri=1009,nu=1010,su=1011,Qr=1012,sc=1013,qi=1014,hn=1015,je=1016,rc=1017,ac=1018,ir=1020,ru=35902,au=35899,ou=1021,lu=1022,tn=1023,is=1026,ls=1027,oc=1028,lc=1029,Rs=1030,cc=1031;var hc=1033,lo=33776,co=33777,ho=33778,uo=33779,uc=35840,fc=35841,dc=35842,pc=35843,mc=36196,gc=37492,xc=37496,vc=37488,yc=37489,fo=37490,_c=37491,Mc=37808,bc=37809,Sc=37810,wc=37811,Tc=37812,Ec=37813,Ac=37814,Rc=37815,Cc=37816,Ic=37817,Lc=37818,Dc=37819,Nc=37820,kc=37821,Pc=36492,Uc=36494,Fc=36495,Oc=36283,zc=36284,po=36285,Bc=36286;var Da=2300,Ll=2301,_l=2302,Wh=2303,Xh=2400,qh=2401,Kh=2402;var Id=3200;var Hc=0,Ld=1,Sn="",We="srgb",Na="srgb-linear",ka="linear",ye="srgb";var Ml=7680;var Dd=519,Nd=512,kd=513,Pd=514,cu=515,Ud=516,Fd=517,hu=518,uu=519,fu=35044,du=35048;var nr="300 es",ln=2e3,Vr=2001;function H0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function V0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Pa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Od(){let i=Pa("canvas");return i.style.display="block",i}var Af={},Gr=null;function Ua(...i){let t="THREE."+i.shift();Gr?Gr("log",t,...i):console.log(t,...i)}function zd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=zd(i);let t="THREE."+i.shift();if(Gr)Gr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function te(...i){i=zd(i);let t="THREE."+i.shift();if(Gr)Gr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ia(...i){let t=i.join(" ");t in Af||(Af[t]=!0,Zt(...i))}function Bd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Hd={[bl]:bl,[wl]:Al,[Tl]:Tl,[Hr]:El,[Sl]:Sl,[Al]:wl,[Rl]:Rl,[El]:Hr},Ln=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rf=1234567,zr=Math.PI/180,Wr=180/Math.PI;function Cs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ti[i&255]+Ti[i>>8&255]+Ti[i>>16&255]+Ti[i>>24&255]+"-"+Ti[t&255]+Ti[t>>8&255]+"-"+Ti[t>>16&15|64]+Ti[t>>24&255]+"-"+Ti[e&63|128]+Ti[e>>8&255]+"-"+Ti[e>>16&255]+Ti[e>>24&255]+Ti[n&255]+Ti[n>>8&255]+Ti[n>>16&255]+Ti[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function pu(i,t){return(i%t+t)%t}function G0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function W0(i,t,e){return i!==t?(e-i)/(t-i):0}function La(i,t,e){return(1-e)*i+e*t}function X0(i,t,e,n){return La(i,t,1-Math.exp(-e*n))}function q0(i,t=1){return t-Math.abs(pu(i,t*2)-t)}function K0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Y0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Z0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function J0(i,t){return i+Math.random()*(t-i)}function $0(i){return i*(.5-Math.random())}function j0(i){i!==void 0&&(Rf=i);let t=Rf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Q0(i){return i*zr}function tm(i){return i*Wr}function em(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function im(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function mu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function nm(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:Zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gu(i,t){if(t.constructor===Float32Array)return i;let e=Vc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function xu(i,t){if(t.constructor===Float32Array)return i;let e=Vc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var cs={DEG2RAD:zr,RAD2DEG:Wr,generateUUID:Cs,clamp:de,euclideanModulo:pu,mapLinear:G0,inverseLerp:W0,lerp:La,damp:X0,pingpong:q0,smoothstep:K0,smootherstep:Y0,randInt:Z0,randFloat:J0,randFloatSpread:$0,seededRandom:j0,degToRad:Q0,radToDeg:tm,isPowerOfTwo:em,ceilPowerOfTwo:im,floorPowerOfTwo:mu,setQuaternionFromProperEuler:nm,normalize:xu,denormalize:gu},Vt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(u!==v||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*v;m<0&&(f=-f,d=-d,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),S=Math.sin(_);g=Math.sin(g*_)/S,o=Math.sin(o*_)/S,l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+v*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mh.copy(this).projectOnVector(t),this.sub(Mh)}reflect(t){return this.sub(Mh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mh=new H,Cf=new Dn,ee=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=s[0],m=s[3],g=s[6],_=s[1],S=s[4],w=s[7],C=s[2],y=s[5],x=s[8];return r[0]=a*v+o*_+l*C,r[3]=a*m+o*S+l*y,r[6]=a*g+o*w+l*x,r[1]=c*v+h*_+u*C,r[4]=c*m+h*S+u*y,r[7]=c*g+h*w+u*x,r[2]=f*v+d*_+p*C,r[5]=f*m+d*S+p*y,r[8]=f*g+d*w+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ia("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bh.makeScale(t,e)),this}rotate(t){return Ia("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bh.makeRotation(-t)),this}translate(t,e){return Ia("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},bh=new ee,If=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lf=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sm(){let i={enabled:!0,workingColorSpace:Na,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(s.r=Br(s.r),s.g=Br(s.g),s.b=Br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Sn?ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Na]:{primaries:t,whitePoint:n,transfer:ka,toXYZ:If,fromXYZ:Lf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:If,fromXYZ:Lf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),i}var le=sm();function es(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mr,Dl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Mr===void 0&&(Mr=Pa("canvas")),Mr.width=t.width,Mr.height=t.height;let s=Mr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Mr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Pa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=es(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(es(e[n]/255)*255):e[n]=es(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rm=0,Xr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Cs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sh(s[a].image)):r.push(Sh(s[a]))}else r=Sh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Sh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var am=0,wh=new H,zi=class i extends Ln{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=In,s=In,r=xi,a=bn,o=tn,l=Ri,c=i.DEFAULT_ANISOTROPY,h=Sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Cs(),this.name="",this.source=new Xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wh).x}get height(){return this.source.getSize(wh).y}get depth(){return this.source.getSize(wh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cl:t.x=t.x-Math.floor(t.x);break;case In:t.x=t.x<0?0:1;break;case Il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cl:t.y=t.y-Math.floor(t.y);break;case In:t.y=t.y<0?0:1;break;case Il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zi.DEFAULT_IMAGE=null;zi.DEFAULT_MAPPING=iu;zi.DEFAULT_ANISOTROPY=1;var Ue=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,w=(d+1)/2,C=(g+1)/2,y=(h+f)/4,x=(u+v)/4,M=(p+m)/4;return S>w&&S>C?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=y/n,r=x/n):w>C?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=y/s,r=M/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=x/r,s=M/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nl=class extends Ln{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new zi({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},He=class extends Nl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ks=class extends zi{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var kl=class extends zi{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var pe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,v,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/br.setFromMatrixColumn(t,0).length(),r=1/br.setFromMatrixColumn(t,1).length(),a=1/br.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f+v*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,v=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(om,t,lm)}lookAt(t,e,n){let s=this.elements;return $i.subVectors(t,e),$i.lengthSq()===0&&($i.z=1),$i.normalize(),gs.crossVectors(n,$i),gs.lengthSq()===0&&(Math.abs(n.z)===1?$i.x+=1e-4:$i.z+=1e-4,$i.normalize(),gs.crossVectors(n,$i)),gs.normalize(),Xo.crossVectors($i,gs),s[0]=gs.x,s[4]=Xo.x,s[8]=$i.x,s[1]=gs.y,s[5]=Xo.y,s[9]=$i.y,s[2]=gs.z,s[6]=Xo.z,s[10]=$i.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],_=n[3],S=n[7],w=n[11],C=n[15],y=s[0],x=s[4],M=s[8],I=s[12],A=s[1],L=s[5],k=s[9],P=s[13],N=s[2],V=s[6],W=s[10],G=s[14],at=s[3],X=s[7],J=s[11],nt=s[15];return r[0]=a*y+o*A+l*N+c*at,r[4]=a*x+o*L+l*V+c*X,r[8]=a*M+o*k+l*W+c*J,r[12]=a*I+o*P+l*G+c*nt,r[1]=h*y+u*A+f*N+d*at,r[5]=h*x+u*L+f*V+d*X,r[9]=h*M+u*k+f*W+d*J,r[13]=h*I+u*P+f*G+d*nt,r[2]=p*y+v*A+m*N+g*at,r[6]=p*x+v*L+m*V+g*X,r[10]=p*M+v*k+m*W+g*J,r[14]=p*I+v*P+m*G+g*nt,r[3]=_*y+S*A+w*N+C*at,r[7]=_*x+S*L+w*V+C*X,r[11]=_*M+S*k+w*W+C*J,r[15]=_*I+S*P+w*G+C*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],v=t[7],m=t[11],g=t[15],_=l*d-c*f,S=o*d-c*u,w=o*f-l*u,C=a*d-c*h,y=a*f-l*h,x=a*u-o*h;return e*(v*_-m*S+g*w)-n*(p*_-m*C+g*y)+s*(p*S-v*C+g*x)-r*(p*w-v*y+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],v=t[13],m=t[14],g=t[15],_=e*o-n*a,S=e*l-s*a,w=e*c-r*a,C=n*l-s*o,y=n*c-r*o,x=s*c-r*l,M=h*v-u*p,I=h*m-f*p,A=h*g-d*p,L=u*m-f*v,k=u*g-d*v,P=f*g-d*m,N=_*P-S*k+w*L+C*A-y*I+x*M;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/N;return t[0]=(o*P-l*k+c*L)*V,t[1]=(s*k-n*P-r*L)*V,t[2]=(v*x-m*y+g*C)*V,t[3]=(f*y-u*x-d*C)*V,t[4]=(l*A-a*P-c*I)*V,t[5]=(e*P-s*A+r*I)*V,t[6]=(m*w-p*x-g*S)*V,t[7]=(h*x-f*w+d*S)*V,t[8]=(a*k-o*A+c*M)*V,t[9]=(n*A-e*k-r*M)*V,t[10]=(p*y-v*w+g*_)*V,t[11]=(u*w-h*y-d*_)*V,t[12]=(o*I-a*L-l*M)*V,t[13]=(e*L-n*I+s*M)*V,t[14]=(v*S-p*C-m*_)*V,t[15]=(h*C-u*S+f*_)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,v=a*h,m=a*u,g=o*u,_=l*c,S=l*h,w=l*u,C=n.x,y=n.y,x=n.z;return s[0]=(1-(v+g))*C,s[1]=(d+w)*C,s[2]=(p-S)*C,s[3]=0,s[4]=(d-w)*y,s[5]=(1-(f+g))*y,s[6]=(m+_)*y,s[7]=0,s[8]=(p+S)*x,s[9]=(m-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=br.set(s[0],s[1],s[2]).length(),o=br.set(s[4],s[5],s[6]).length(),l=br.set(s[8],s[9],s[10]).length();r<0&&(a=-a),mn.copy(this);let c=1/a,h=1/o,u=1/l;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,e.setFromRotationMatrix(mn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ln,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===ln)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Vr)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ln,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===ln)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Vr)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},br=new H,mn=new pe,om=new H(0,0,0),lm=new H(1,1,1),gs=new H,Xo=new H,$i=new H,Df=new pe,Nf=new Dn,ns=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Df.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Df,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nf.setFromEuler(this),this.setFromQuaternion(Nf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ns.DEFAULT_ORDER="XYZ";var Fa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cm=0,kf=new H,Sr=new Dn,Jn=new pe,qo=new H,_a=new H,hm=new H,um=new Dn,Pf=new H(1,0,0),Uf=new H(0,1,0),Ff=new H(0,0,1),Of={type:"added"},fm={type:"removed"},wr={type:"childadded",child:null},Th={type:"childremoved",child:null},Xe=class i extends Ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new ns,n=new Dn,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new ee}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.premultiply(Sr),this}rotateX(t){return this.rotateOnAxis(Pf,t)}rotateY(t){return this.rotateOnAxis(Uf,t)}rotateZ(t){return this.rotateOnAxis(Ff,t)}translateOnAxis(t,e){return kf.copy(t).applyQuaternion(this.quaternion),this.position.add(kf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pf,t)}translateY(t){return this.translateOnAxis(Uf,t)}translateZ(t){return this.translateOnAxis(Ff,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qo.copy(t):qo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(_a,qo,this.up):Jn.lookAt(qo,_a,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),Sr.setFromRotationMatrix(Jn),this.quaternion.premultiply(Sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Of),wr.child=t,this.dispatchEvent(wr),wr.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fm),Th.child=t,this.dispatchEvent(Th),Th.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Of),wr.child=t,this.dispatchEvent(wr),wr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,t,hm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,um,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Xe.DEFAULT_UP=new H(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yn=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},dm={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new yn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xs={h:0,s:0,l:0},Ko={h:0,s:0,l:0};function Eh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ct=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=pu(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Eh(a,r,t+1/3),this.g=Eh(a,r,t),this.b=Eh(a,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=Vd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}copyLinearToSRGB(t){return this.r=Br(t.r),this.g=Br(t.g),this.b=Br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return le.workingToColorSpace(Ei.copy(this),t),Math.round(de(Ei.r*255,0,255))*65536+Math.round(de(Ei.g*255,0,255))*256+Math.round(de(Ei.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Ei.copy(this),e);let n=Ei.r,s=Ei.g,r=Ei.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Ei.copy(this),e),t.r=Ei.r,t.g=Ei.g,t.b=Ei.b,t}getStyle(t=We){le.workingToColorSpace(Ei.copy(this),t);let e=Ei.r,n=Ei.g,s=Ei.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(xs),this.setHSL(xs.h+t,xs.s+e,xs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xs),t.getHSL(Ko);let n=La(xs.h,Ko.h,e),s=La(xs.s,Ko.s,e),r=La(xs.l,Ko.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ei=new Ct;Ct.NAMES=Vd;var Oa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ct(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ys=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ns,this.environmentIntensity=1,this.environmentRotation=new ns,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},gn=new H,$n=new H,Ah=new H,jn=new H,Tr=new H,Er=new H,zf=new H,Rh=new H,Ch=new H,Ih=new H,Lh=new Ue,Dh=new Ue,Nh=new Ue,Cn=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gn.subVectors(t,e),s.cross(gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gn.subVectors(s,e),$n.subVectors(n,e),Ah.subVectors(t,e);let a=gn.dot(gn),o=gn.dot($n),l=gn.dot(Ah),c=$n.dot($n),h=$n.dot(Ah),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(a,jn.y),l.addScaledVector(o,jn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Lh.setScalar(0),Dh.setScalar(0),Nh.setScalar(0),Lh.fromBufferAttribute(t,e),Dh.fromBufferAttribute(t,n),Nh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Lh,r.x),a.addScaledVector(Dh,r.y),a.addScaledVector(Nh,r.z),a}static isFrontFacing(t,e,n,s){return gn.subVectors(n,e),$n.subVectors(t,e),gn.cross($n).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),gn.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Tr.subVectors(s,n),Er.subVectors(r,n),Rh.subVectors(t,n);let l=Tr.dot(Rh),c=Er.dot(Rh);if(l<=0&&c<=0)return e.copy(n);Ch.subVectors(t,s);let h=Tr.dot(Ch),u=Er.dot(Ch);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Tr,a);Ih.subVectors(t,r);let d=Tr.dot(Ih),p=Er.dot(Ih);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Er,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return zf.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(zf,o);let g=1/(m+v+f);return a=v*g,o=f*g,e.copy(n).addScaledVector(Tr,a).addScaledVector(Er,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Nn=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xn):xn.fromBufferAttribute(r,a),xn.applyMatrix4(t.matrixWorld),this.expandByPoint(xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yo.copy(n.boundingBox)),Yo.applyMatrix4(t.matrixWorld),this.union(Yo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xn),xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ma),Zo.subVectors(this.max,Ma),Ar.subVectors(t.a,Ma),Rr.subVectors(t.b,Ma),Cr.subVectors(t.c,Ma),vs.subVectors(Rr,Ar),ys.subVectors(Cr,Rr),Gs.subVectors(Ar,Cr);let e=[0,-vs.z,vs.y,0,-ys.z,ys.y,0,-Gs.z,Gs.y,vs.z,0,-vs.x,ys.z,0,-ys.x,Gs.z,0,-Gs.x,-vs.y,vs.x,0,-ys.y,ys.x,0,-Gs.y,Gs.x,0];return!kh(e,Ar,Rr,Cr,Zo)||(e=[1,0,0,0,1,0,0,0,1],!kh(e,Ar,Rr,Cr,Zo))?!1:(Jo.crossVectors(vs,ys),e=[Jo.x,Jo.y,Jo.z],kh(e,Ar,Rr,Cr,Zo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qn=[new H,new H,new H,new H,new H,new H,new H,new H],xn=new H,Yo=new Nn,Ar=new H,Rr=new H,Cr=new H,vs=new H,ys=new H,Gs=new H,Ma=new H,Zo=new H,Jo=new H,Ws=new H;function kh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ws.fromArray(i,r);let o=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),l=t.dot(Ws),c=e.dot(Ws),h=n.dot(Ws);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ze=new H,$o=new Vt,pm=0,ci=class extends Ln{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fu,this.updateRanges=[],this.gpuType=hn,this.version=0,this._normalizationScale=t!==void 0?Vc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$o.fromBufferAttribute(this,e),$o.applyMatrix3(t),this.setXY(e,$o.x,$o.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xu(t,this.array)}};var za=class extends ci{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ba=class extends ci{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Pe=class extends ci{constructor(t,e,n){super(new Float32Array(t),e,n)}},mm=new Nn,ba=new H,Ph=new H,_n=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):mm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ba.subVectors(t,this.center);let e=ba.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ba,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ph.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ba.copy(t.center).add(Ph)),this.expandByPoint(ba.copy(t.center).sub(Ph))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},gm=0,on=new pe,Uh=new Xe,Ir=new H,ji=new Nn,Sa=new Nn,li=new H,hi=class i extends Ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(H0(t)?Ba:za)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return Uh.lookAt(t),Uh.updateMatrix(),this.applyMatrix4(Uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ji.setFromBufferAttribute(r),this.morphTargetsRelative?(li.addVectors(this.boundingBox.min,ji.min),this.boundingBox.expandByPoint(li),li.addVectors(this.boundingBox.max,ji.max),this.boundingBox.expandByPoint(li)):(this.boundingBox.expandByPoint(ji.min),this.boundingBox.expandByPoint(ji.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(ji.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Sa.setFromBufferAttribute(o),this.morphTargetsRelative?(li.addVectors(ji.min,Sa.min),ji.expandByPoint(li),li.addVectors(ji.max,Sa.max),ji.expandByPoint(li)):(ji.expandByPoint(Sa.min),ji.expandByPoint(Sa.max))}ji.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)li.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(li));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)li.fromBufferAttribute(o,c),l&&(Ir.fromBufferAttribute(t,c),li.add(Ir)),s=Math.max(s,n.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ci(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new H,l[I]=new H;let h=new H,u=new H,f=new H,d=new Vt,p=new Vt,v=new Vt,m=new H,g=new H;function _(I,A,L){c[I]=c[A]=c[L]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,L),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,A),v.fromBufferAttribute(r,L),u.sub(h),f.sub(h),p.sub(d),v.sub(d);let k=1/(p.x*v.y-v.x*p.y);isFinite(k)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(k),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(k),o[I].add(m),o[A].add(m),o[L].add(m),l[I].add(g),l[A].add(g),l[L].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let I=0,A=S.length;I<A;++I){let L=S[I],k=L.start,P=L.count;for(let N=k,V=k+P;N<V;N+=3)_(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let w=new H,C=new H,y=new H,x=new H;function M(I){y.fromBufferAttribute(s,I),x.copy(y);let A=o[I];w.copy(A),w.sub(y.multiplyScalar(y.dot(A))).normalize(),C.crossVectors(x,A);let k=C.dot(l[I])<0?-1:1;a.setXYZW(I,w.x,w.y,w.z,k)}for(let I=0,A=n.count;I<A;++I)c[I]&&M(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ci(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,u=new H;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)li.fromBufferAttribute(t,e),li.normalize(),t.setXYZ(e,li.x,li.y,li.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new ci(f,h,u)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fu,this.updateRanges=[],this.version=0,this.uuid=Cs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Bf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Bf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Bf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Cs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Fi=new H,Ha=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Vc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Fi.fromBufferAttribute(this,e),Fi.applyMatrix4(t),this.setXYZ(e,Fi.x,Fi.y,Fi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fi.fromBufferAttribute(this,e),Fi.applyNormalMatrix(t),this.setXYZ(e,Fi.x,Fi.y,Fi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fi.fromBufferAttribute(this,e),Fi.transformDirection(t),this.setXYZ(e,Fi.x,Fi.y,Fi.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ua("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ci(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ua("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xu(t,this.data.array)}},Fh=new H,xm=new H,vm=new ee,vn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Fh.subVectors(n,e).cross(xm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Fh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vm.getNormalMatrix(t),s=this.coplanarPoint(Fh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ym=0,kn=class extends Ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=$r,this.side=As,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tu,this.blendDst=eu,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=Hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ml,this.stencilZFail=Ml,this.stencilZPass=Ml,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new vn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Kr=class extends kn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Lr,wa=new H,Dr=new H,Nr=new H,kr=new Vt,Ta=new Vt,Gd=new pe,jo=new H,Ea=new H,Qo=new H,Hf=new Vt,Oh=new Vt,Vf=new Vt,Va=class extends Xe{constructor(t=new Kr){if(super(),this.isSprite=!0,this.type="Sprite",Lr===void 0){Lr=new hi;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Pl(e,5);Lr.setIndex([0,1,2,0,2,3]),Lr.setAttribute("position",new Ha(n,3,0,!1)),Lr.setAttribute("uv",new Ha(n,2,3,!1))}this.geometry=Lr,this.material=t,this.center=new Vt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&te('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Dr.setFromMatrixScale(this.matrixWorld),Gd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Nr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Dr.multiplyScalar(-Nr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;tl(jo.set(-.5,-.5,0),Nr,a,Dr,s,r),tl(Ea.set(.5,-.5,0),Nr,a,Dr,s,r),tl(Qo.set(.5,.5,0),Nr,a,Dr,s,r),Hf.set(0,0),Oh.set(1,0),Vf.set(1,1);let o=t.ray.intersectTriangle(jo,Ea,Qo,!1,wa);if(o===null&&(tl(Ea.set(-.5,.5,0),Nr,a,Dr,s,r),Oh.set(0,1),o=t.ray.intersectTriangle(jo,Qo,Ea,!1,wa),o===null))return;let l=t.ray.origin.distanceTo(wa);l<t.near||l>t.far||e.push({distance:l,point:wa.clone(),uv:Cn.getInterpolation(wa,jo,Ea,Qo,Hf,Oh,Vf,new Vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function tl(i,t,e,n,s,r){kr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ta.x=r*kr.x-s*kr.y,Ta.y=s*kr.x+r*kr.y):Ta.copy(kr),i.copy(t),i.x+=Ta.x,i.y+=Ta.y,i.applyMatrix4(Gd)}var ts=new H,zh=new H,el=new H,il=new H,Ga=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ts)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ts.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ts.copy(this.origin).addScaledVector(this.direction,e),ts.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zh.copy(t).add(e).multiplyScalar(.5),el.copy(e).sub(t).normalize(),il.copy(this.origin).sub(zh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(el),o=il.dot(this.direction),l=-il.dot(el),c=il.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zh).addScaledVector(el,f),d}intersectSphere(t,e){if(t.radius<0)return null;ts.subVectors(t.center,this.origin);let n=ts.dot(this.direction),s=ts.dot(ts)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ts)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,_=n.y-a.y,S=n.z-a.z,w=Math.abs(l),C=Math.abs(c),y=Math.abs(h),x,M,I,A,L,k,P,N,V,W,G,at;if(w>=C&&w>=y?(I=l,k=u,V=p,at=g,l>=0?(x=c,M=h,A=f,L=d,P=v,N=m,W=_,G=S):(x=h,M=c,A=d,L=f,P=m,N=v,W=S,G=_)):C>=y?(I=c,k=f,V=v,at=_,c>=0?(x=h,M=l,A=d,L=u,P=m,N=p,W=S,G=g):(x=l,M=h,A=u,L=d,P=p,N=m,W=g,G=S)):(I=h,k=d,V=m,at=S,h>=0?(x=l,M=c,A=u,L=f,P=p,N=v,W=g,G=_):(x=c,M=l,A=f,L=u,P=v,N=p,W=_,G=g)),I===0)return null;let X=x/I,J=M/I,nt=1/I,Mt=A-X*k,Ut=L-J*k,j=P-X*V,pt=N-J*V,Et=W-X*at,Ht=G-J*at,St=Et*pt-Ht*j,Jt=Mt*Ht-Ut*Et,me=j*Ut-pt*Mt;if(s){if(St<0||Jt<0||me<0)return null}else if((St<0||Jt<0||me<0)&&(St>0||Jt>0||me>0))return null;let Yt=St+Jt+me;if(Yt===0)return null;let xe=nt*(St*k+Jt*V+me*at);return(Yt>0?xe<0:xe>0)?null:this.at(xe/Yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ai=class extends kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.combine=tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Gf=new pe,Xs=new Ga,nl=new _n,Wf=new H,sl=new H,rl=new H,al=new H,Bh=new H,ol=new H,Xf=new H,ll=new H,Se=class extends Xe{constructor(t=new hi,e=new Ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ol.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Bh.fromBufferAttribute(u,t),a?ol.addScaledVector(Bh,h):ol.addScaledVector(Bh.sub(e),h))}e.add(ol)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(r),Xs.copy(t.ray).recast(t.near),!(nl.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(nl,Wf)===null||Xs.origin.distanceToSquared(Wf)>(t.far-t.near)**2))&&(Gf.copy(r).invert(),Xs.copy(t.ray).applyMatrix4(Gf),!(n.boundingBox!==null&&Xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let w=_,C=S;w<C;w+=3){let y=o.getX(w),x=o.getX(w+1),M=o.getX(w+2);s=cl(this,g,t,n,c,h,u,y,x,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let _=o.getX(m),S=o.getX(m+1),w=o.getX(m+2);s=cl(this,a,t,n,c,h,u,_,S,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let w=_,C=S;w<C;w+=3){let y=w,x=w+1,M=w+2;s=cl(this,g,t,n,c,h,u,y,x,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let _=m,S=m+1,w=m+2;s=cl(this,a,t,n,c,h,u,_,S,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function _m(i,t,e,n,s,r,a,o){let l;if(t.side===vi?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===As,o),l===null)return null;ll.copy(o),ll.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ll);return c<e.near||c>e.far?null:{distance:c,point:ll.clone(),object:i}}function cl(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,sl),i.getVertexPosition(l,rl),i.getVertexPosition(c,al);let h=_m(i,t,e,n,sl,rl,al,Xf);if(h){let u=new H;Cn.getBarycoord(Xf,sl,rl,al,u),s&&(h.uv=Cn.getInterpolatedAttribute(s,o,l,c,u,new Vt)),r&&(h.uv1=Cn.getInterpolatedAttribute(r,o,l,c,u,new Vt)),a&&(h.normal=Cn.getInterpolatedAttribute(a,o,l,c,u,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new H,materialIndex:0};Cn.getNormal(sl,rl,al,f.normal),h.face=f,h.barycoord=u}return h}var Wa=class extends zi{constructor(t=null,e=1,n=1,s,r,a,o,l,c=be,h=be,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xa=class extends ci{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Pr=new pe,qf=new pe,hl=[],Kf=new Nn,Mm=new pe,Aa=new Se,Ra=new _n,Mn=class extends Se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pr),Kf.copy(t.boundingBox).applyMatrix4(Pr),this.boundingBox.union(Kf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pr),Ra.copy(t.boundingSphere).applyMatrix4(Pr),this.boundingSphere.union(Ra)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Aa.geometry=this.geometry,Aa.material=this.material,Aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ra.copy(this.boundingSphere),Ra.applyMatrix4(n),t.ray.intersectsSphere(Ra)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Pr),qf.multiplyMatrices(n,Pr),Aa.matrixWorld=qf,Aa.raycast(t,hl);for(let a=0,o=hl.length;a<o;a++){let l=hl[a];l.instanceId=r,l.object=this,e.push(l)}hl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wa(new Float32Array(s*this.count),s,this.count,oc,hn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},qs=new _n,bm=new Vt(.5,.5),ul=new H,Ms=class{constructor(t=new vn,e=new vn,n=new vn,s=new vn,r=new vn,a=new vn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ln,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],_=r[12],S=r[13],w=r[14],C=r[15];if(s[0].setComponents(c-a,d-h,g-p,C-_).normalize(),s[1].setComponents(c+a,d+h,g+p,C+_).normalize(),s[2].setComponents(c+o,d+u,g+v,C+S).normalize(),s[3].setComponents(c-o,d-u,g-v,C-S).normalize(),n)s[4].setComponents(l,f,m,w).normalize(),s[5].setComponents(c-l,d-f,g-m,C-w).normalize();else if(s[4].setComponents(c-l,d-f,g-m,C-w).normalize(),e===ln)s[5].setComponents(c+l,d+f,g+m,C+w).normalize();else if(e===Vr)s[5].setComponents(l,f,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(t){qs.center.set(0,0,0);let e=bm.distanceTo(t.center);return qs.radius=.7071067811865476+e,qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ul.x=s.normal.x>0?t.max.x:t.min.x,ul.y=s.normal.y>0?t.max.y:t.min.y,ul.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ul)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yf=new pe,Ul=class i{constructor(){this.coordinateSystem=ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Yf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ms),n[s].setFromProjectionMatrix(Yf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ms),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ss=class extends kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Fl=new H,Ol=new H,Zf=new pe,Ca=new Ga,fl=new _n,Hh=new H,Jf=new H,zl=class extends Xe{constructor(t=new hi,e=new ss){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Fl.fromBufferAttribute(e,s-1),Ol.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Fl.distanceTo(Ol);t.setAttribute("lineDistance",new Pe(n,1))}else Zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(s),fl.radius+=r,t.ray.intersectsSphere(fl)===!1)return;Zf.copy(s).invert(),Ca.copy(t.ray).applyMatrix4(Zf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=d,m=p-1;v<m;v+=c){let g=h.getX(v),_=h.getX(v+1),S=dl(this,t,Ca,l,g,_,v);S&&e.push(S)}if(this.isLineLoop){let v=h.getX(p-1),m=h.getX(d),g=dl(this,t,Ca,l,v,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let v=d,m=p-1;v<m;v+=c){let g=dl(this,t,Ca,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=dl(this,t,Ca,l,p-1,d,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function dl(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Fl.fromBufferAttribute(o,s),Ol.fromBufferAttribute(o,r),e.distanceSqToSegment(Fl,Ol,Hh,Jf)>n)return;Hh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Hh);if(!(c<t.near||c>t.far))return{distance:c,point:Jf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var $f=new H,jf=new H,bs=class extends zl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)$f.fromBufferAttribute(e,s),jf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+$f.distanceTo(jf);t.setAttribute("lineDistance",new Pe(n,1))}else Zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var qa=class extends zi{constructor(t=[],e=tr,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rs=class extends zi{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var cn=class extends zi{constructor(t,e,n=qi,s,r,a,o=be,l=be,c,h=is,u=1){if(h!==is&&h!==ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ka=class extends cn{constructor(t,e=qi,n=tr,s,r,a=be,o=be,l,c=is){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ya=class extends zi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fe=class i extends hi{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(u,2));function p(v,m,g,_,S,w,C,y,x,M,I){let A=w/x,L=C/M,k=w/2,P=C/2,N=y/2,V=x+1,W=M+1,G=0,at=0,X=new H;for(let J=0;J<W;J++){let nt=J*L-P;for(let Mt=0;Mt<V;Mt++){let Ut=Mt*A-k;X[v]=Ut*_,X[m]=nt*S,X[g]=N,c.push(X.x,X.y,X.z),X[v]=0,X[m]=0,X[g]=y>0?1:-1,h.push(X.x,X.y,X.z),u.push(Mt/x),u.push(1-J/M),G+=1}}for(let J=0;J<M;J++)for(let nt=0;nt<x;nt++){let Mt=f+nt+V*J,Ut=f+nt+V*(J+1),j=f+(nt+1)+V*(J+1),pt=f+(nt+1)+V*J;l.push(Mt,Ut,pt),l.push(Ut,j,pt),at+=6}o.addGroup(d,at,I),d+=at,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var pl=new H,ml=new H,Vh=new H,gl=new Cn,Zs=class extends hi{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(zr*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,d=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:v,b:m,c:g}=gl;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),gl.getNormal(Vh),u[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let S=(_+1)%3,w=u[_],C=u[S],y=gl[h[_]],x=gl[h[S]],M=`${w}_${C}`,I=`${C}_${w}`,A=f.get(I);A?(Vh.dot(A.normal)<=r&&(d.push(y.x,y.y,y.z),d.push(x.x,x.y,x.z)),f.set(I,null)):f.has(M)||f.set(M,{index0:c[_],index1:c[S],normal:Vh.clone()})}}for(let p of f.values())if(p){let{index0:v,index1:m}=p;pl.fromBufferAttribute(o,v),ml.fromBufferAttribute(o,m),d.push(pl.x,pl.y,pl.z),d.push(ml.x,ml.y,ml.z)}this.setAttribute("position",new Pe(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var Ss=class i extends hi{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let _=g*f-a;for(let S=0;S<c;S++){let w=S*u-r;p.push(w,-_,0),v.push(0,0,1),m.push(S/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let S=_+c*g,w=_+c*(g+1),C=_+1+c*(g+1),y=_+1+c*g;d.push(S,w,y),d.push(w,C,y)}this.setIndex(d),this.setAttribute("position",new Pe(p,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Za=class i extends hi{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new H,f=new H,d=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let _=[],S=g/n,w=a+S*o,C=t*Math.cos(w),y=Math.sqrt(t*t-C*C),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let I=M/e,A=s+I*r;u.x=-y*Math.cos(A),u.y=C,u.z=y*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(I+x,1-S),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let S=h[g][_+1],w=h[g][_],C=h[g+1][_],y=h[g+1][_+1];(g!==0||a>0)&&d.push(S,w,y),(g!==n-1||l<Math.PI)&&d.push(w,C,y)}this.setIndex(d),this.setAttribute("position",new Pe(p,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function sr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Qf(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Qf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ci(i){let t={};for(let e=0;e<i.length;e++){let n=sr(i[e]);for(let s in n)t[s]=n[s]}return t}function Qf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Sm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var hs={clone:sr,merge:Ci},wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qe=class extends kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wm,this.fragmentShader=Tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=sr(t.uniforms),this.uniformsGroups=Sm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ct().setHex(s.value);break;case"v2":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Yr=class extends qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Xi=class extends kn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hc,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.combine=tc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Bl=class extends kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hl=class extends kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ur(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function xl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ws=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;i:{n:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break n;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break i}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break i}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Vl=class extends ws{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xh,endingEnd:Xh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case qh:r=t,o=2*e-n;break;case Kh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qh:a=t,l=2*n-e;break;case Kh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),v=p*p,m=v*p,g=-f*m+2*f*v-f*p,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,S=(-1-d)*m+(1.5+d)*v+.5*p,w=d*m-d*v;for(let C=0;C!==o;++C)r[C]=g*a[h+C]+_*a[c+C]+S*a[l+C]+w*a[u+C];return r}},Gl=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Wl=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xl=class extends ws{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=d*f+p*2,_=u[g],S=u[g+1],w=t*f+p*2,C=h[w],y=h[w+1],x=Am(n,e,_,C,s);r[p]=Wd(x,v,S,y,m)}return r}};function Wd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Em(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Am(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Wd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Em(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Qi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ur(e,this.TimeBufferType),this.values=Ur(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ur(t.times,Array),values:Ur(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),xl(t.settings)&&(n.settings={inTangents:Ur(t.settings.inTangents,Array),outTangents:Ur(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Da:e=this.InterpolantFactoryMethodDiscrete;break;case Ll:e=this.InterpolantFactoryMethodLinear;break;case _l:e=this.InterpolantFactoryMethodSmooth;break;case Wh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return Ll;case this.InterpolantFactoryMethodSmooth:return _l;case this.InterpolantFactoryMethodBezier:return Wh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;xl(this.settings)&&(td(this.settings.inTangents,t),td(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;xl(this.settings)&&(ed(this.settings.inTangents,t),ed(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){te("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){te("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&V0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){te("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_l,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let v=e[u+p];if(v!==e[f+p]||v!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,xl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function td(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ed(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Qi.prototype.ValueTypeName="";Qi.prototype.TimeBufferType=Float32Array;Qi.prototype.ValueBufferType=Float32Array;Qi.prototype.DefaultInterpolation=Ll;var Ts=class extends Qi{constructor(t,e,n){super(t,e,n)}};Ts.prototype.ValueTypeName="bool";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=Da;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}};ql.prototype.ValueTypeName="color";var Kl=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}};Kl.prototype.ValueTypeName="number";var Yl=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ja=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Yl(this.times,this.values,this.getValueSize(),t)}};Ja.prototype.ValueTypeName="quaternion";Ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends Qi{constructor(t,e,n){super(t,e,n)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Da;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}};Zl.prototype.ValueTypeName="vector";var Jl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xd=new Jl,$l=class{constructor(t){this.manager=t!==void 0?t:Xd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$l.DEFAULT_MATERIAL_NAME="__DEFAULT";var $a=class extends Xe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Js=class extends $a{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Gh=new pe,id=new H,nd=new H,jl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.mapType=Ri,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;id.setFromMatrixPosition(t.matrixWorld),e.position.copy(id),nd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Gh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Gh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Vr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Gh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vl=new H,yl=new Dn,Rn=new H,ja=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(vl,yl,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,yl,Rn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(vl,yl,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,yl,Rn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},_s=new H,sd=new Vt,rd=new Vt,Oi=class extends ja{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wr*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_s.x,_s.y).multiplyScalar(-t/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_s.x,_s.y).multiplyScalar(-t/_s.z)}getViewSize(t,e){return this.getViewBounds(t,sd,rd),e.subVectors(rd,sd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var as=class extends ja{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yh=class extends jl{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$s=class extends $a{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new Yh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Fr=-90,Or=1,Zr=class extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Oi(Fr,Or,t,e);s.layers=this.layers,this.add(s);let r=new Oi(Fr,Or,t,e);r.layers=this.layers,this.add(r);let a=new Oi(Fr,Or,t,e);a.layers=this.layers,this.add(a);let o=new Oi(Fr,Or,t,e);o.layers=this.layers,this.add(o);let l=new Oi(Fr,Or,t,e);l.layers=this.layers,this.add(l);let c=new Oi(Fr,Or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ql=class extends Oi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Qa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Rm.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Rm(){this._document.hidden===!1&&this.reset()}var yu="\\[\\]\\.:\\/",Cm=new RegExp("["+yu+"]","g"),_u="[^"+yu+"]",Im="[^"+yu.replace("\\.","")+"]",Lm=/((?:WC+[\/:])*)/.source.replace("WC",_u),Dm=/(WCOD+)?/.source.replace("WCOD",Im),Nm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_u),km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_u),Pm=new RegExp("^"+Lm+Dm+Nm+km+"$"),Um=["material","materials","bones","map"],Zh=class{constructor(t,e,n){let s=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cm,"")}static parseTrackName(t){let e=Pm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Um.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;te("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=Zh;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U_=new Float32Array(1);var Jh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Mu(i,t,e,n){let s=Fm(n);switch(e){case ou:return i*t;case oc:return i*t/s.components*s.byteLength;case lc:return i*t/s.components*s.byteLength;case Rs:return i*t*2/s.components*s.byteLength;case cc:return i*t*2/s.components*s.byteLength;case lu:return i*t*3/s.components*s.byteLength;case tn:return i*t*4/s.components*s.byteLength;case hc:return i*t*4/s.components*s.byteLength;case lo:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:case pc:return Math.max(i,16)*Math.max(t,8)/4;case uc:case dc:return Math.max(i,8)*Math.max(t,8)/2;case mc:case gc:case vc:case yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xc:case fo:case _c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Nc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case kc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Pc:case Uc:case Fc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Oc:case zc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case po:case Bc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fm(i){switch(i){case Ri:case nu:return{byteLength:1,components:1};case Qr:case su:case je:return{byteLength:2,components:1};case rc:case ac:return{byteLength:2,components:4};case qi:case sc:case hn:return{byteLength:4,components:1};case ru:case au:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function dp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zm(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],v=u[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hm=`#ifdef USE_ALPHAHASH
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
#endif`,Vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qm=`#ifdef USE_AOMAP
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
#endif`,Km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ym=`#ifdef USE_BATCHING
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
#endif`,Zm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qm=`#ifdef USE_IRIDESCENCE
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
#endif`,tg=`#ifdef USE_BUMPMAP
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cg=`#define PI 3.141592653589793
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
} // validated`,hg=`vec3 transformedNormal = objectNormal;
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
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mg="gl_FragColor = linearToOutputTexel( gl_FragColor );",gg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eg=`#ifdef USE_GRADIENTMAP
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
}`,Ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ig=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ug=`PhysicalMaterial material;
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
#endif`,Fg=`uniform sampler2D dfgLUT;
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
}`,Og=`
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zg=`#if defined( USE_POINTS_UV )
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
#endif`,Jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qg=`#if defined( USE_MORPHCOLORS )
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
#endif`,tx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ex=`#ifdef USE_MORPHTARGETS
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
#endif`,ix=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ox=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lx=`#ifdef USE_NORMALMAP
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
#endif`,cx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ux=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,px=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_x=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wx=`float getShadowMask() {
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
}`,Tx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ex=`#ifdef USE_SKINNING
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
#endif`,Ax=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rx=`#ifdef USE_SKINNING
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
#endif`,Cx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ix=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nx=`#ifdef USE_TRANSMISSION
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
#endif`,kx=`#ifdef USE_TRANSMISSION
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bx=`uniform sampler2D t2D;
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
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vx=`uniform float backgroundBlurriness;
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`#include <common>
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
}`,qx=`#if DEPTH_PACKING == 3200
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
}`,Kx=`#define DISTANCE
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
}`,Yx=`#define DISTANCE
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$x=`uniform float scale;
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
}`,jx=`uniform vec3 diffuse;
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
}`,Qx=`#include <common>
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
}`,t1=`uniform vec3 diffuse;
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
}`,e1=`#define LAMBERT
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
}`,i1=`#define LAMBERT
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
}`,n1=`#define MATCAP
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
}`,s1=`#define MATCAP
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
}`,r1=`#define NORMAL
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
}`,a1=`#define NORMAL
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
}`,o1=`#define PHONG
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
}`,l1=`#define PHONG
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
}`,c1=`#define STANDARD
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
}`,h1=`#define STANDARD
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
}`,u1=`#define TOON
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
}`,f1=`#define TOON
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
}`,d1=`uniform float size;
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#include <common>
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
}`,g1=`uniform vec3 color;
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
}`,x1=`uniform float rotation;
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
}`,v1=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Bm,alphahash_pars_fragment:Hm,alphamap_fragment:Vm,alphamap_pars_fragment:Gm,alphatest_fragment:Wm,alphatest_pars_fragment:Xm,aomap_fragment:qm,aomap_pars_fragment:Km,batching_pars_vertex:Ym,batching_vertex:Zm,begin_vertex:Jm,beginnormal_vertex:$m,bsdfs:jm,iridescence_fragment:Qm,bumpmap_pars_fragment:tg,clipping_planes_fragment:eg,clipping_planes_pars_fragment:ig,clipping_planes_pars_vertex:ng,clipping_planes_vertex:sg,color_fragment:rg,color_pars_fragment:ag,color_pars_vertex:og,color_vertex:lg,common:cg,defaultnormal_vertex:hg,displacementmap_pars_vertex:ug,displacementmap_vertex:fg,emissivemap_fragment:dg,emissivemap_pars_fragment:pg,colorspace_fragment:mg,colorspace_pars_fragment:gg,envmap_fragment:xg,envmap_common_pars_fragment:vg,envmap_pars_fragment:yg,envmap_pars_vertex:_g,envmap_physical_pars_fragment:Lg,envmap_vertex:Mg,fog_vertex:bg,fog_pars_vertex:Sg,fog_fragment:wg,fog_pars_fragment:Tg,gradientmap_pars_fragment:Eg,lightmap_pars_fragment:Ag,lights_lambert_fragment:Rg,lights_lambert_pars_fragment:Cg,lights_pars_begin:Ig,lights_toon_fragment:Dg,lights_toon_pars_fragment:Ng,lights_phong_fragment:kg,lights_phong_pars_fragment:Pg,lights_physical_fragment:Ug,lights_physical_pars_fragment:Fg,lights_fragment_begin:Og,lights_fragment_maps:zg,lights_fragment_end:Bg,lightprobes_pars_fragment:Hg,logdepthbuf_fragment:Vg,logdepthbuf_pars_fragment:Gg,logdepthbuf_pars_vertex:Wg,logdepthbuf_vertex:Xg,map_fragment:qg,map_pars_fragment:Kg,map_particle_fragment:Yg,map_particle_pars_fragment:Zg,metalnessmap_fragment:Jg,metalnessmap_pars_fragment:$g,morphinstance_vertex:jg,morphcolor_vertex:Qg,morphnormal_vertex:tx,morphtarget_pars_vertex:ex,morphtarget_vertex:ix,normal_fragment_begin:nx,normal_fragment_maps:sx,normal_pars_fragment:rx,normal_pars_vertex:ax,normal_vertex:ox,normalmap_pars_fragment:lx,clearcoat_normal_fragment_begin:cx,clearcoat_normal_fragment_maps:hx,clearcoat_pars_fragment:ux,iridescence_pars_fragment:fx,opaque_fragment:dx,packing:px,premultiplied_alpha_fragment:mx,project_vertex:gx,dithering_fragment:xx,dithering_pars_fragment:vx,roughnessmap_fragment:yx,roughnessmap_pars_fragment:_x,shadowmap_pars_fragment:Mx,shadowmap_pars_vertex:bx,shadowmap_vertex:Sx,shadowmask_pars_fragment:wx,skinbase_vertex:Tx,skinning_pars_vertex:Ex,skinning_vertex:Ax,skinnormal_vertex:Rx,specularmap_fragment:Cx,specularmap_pars_fragment:Ix,tonemapping_fragment:Lx,tonemapping_pars_fragment:Dx,transmission_fragment:Nx,transmission_pars_fragment:kx,uv_pars_fragment:Px,uv_pars_vertex:Ux,uv_vertex:Fx,worldpos_vertex:Ox,background_vert:zx,background_frag:Bx,backgroundCube_vert:Hx,backgroundCube_frag:Vx,cube_vert:Gx,cube_frag:Wx,depth_vert:Xx,depth_frag:qx,distance_vert:Kx,distance_frag:Yx,equirect_vert:Zx,equirect_frag:Jx,linedashed_vert:$x,linedashed_frag:jx,meshbasic_vert:Qx,meshbasic_frag:t1,meshlambert_vert:e1,meshlambert_frag:i1,meshmatcap_vert:n1,meshmatcap_frag:s1,meshnormal_vert:r1,meshnormal_frag:a1,meshphong_vert:o1,meshphong_frag:l1,meshphysical_vert:c1,meshphysical_frag:h1,meshtoon_vert:u1,meshtoon_frag:f1,points_vert:d1,points_frag:p1,shadow_vert:m1,shadow_frag:g1,sprite_vert:x1,sprite_frag:v1},Rt={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Fn={basic:{uniforms:Ci([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:Ci([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:Ci([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:Ci([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:Ci([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:Ci([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:Ci([Rt.points,Rt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:Ci([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:Ci([Rt.common,Rt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:Ci([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:Ci([Rt.sprite,Rt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:Ci([Rt.common,Rt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:Ci([Rt.lights,Rt.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Fn.physical={uniforms:Ci([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Gc={r:0,b:0,g:0},y1=new pe,pp=new ee;pp.set(-1,0,0,0,1,0,0,0,1);function _1(i,t,e,n,s,r){let a=new Ct(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function d(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){let w=_.backgroundBlurriness>0;S=t.get(S,w)}return S}function p(_){let S=!1,w=d(_);w===null?m(a,o):w&&w.isColor&&(m(w,1),S=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,S){let w=d(S);w&&w.isCubeTexture?(c===void 0&&(c=new Se(new Fe(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:sr(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,y,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(y1.makeRotationFromEuler(S.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(pp),c.material.toneMapped=le.getTransfer(w.colorSpace)!==ye,(h!==w||u!==w.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=w,u=w.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Se(new Ss(2,2),new qe({name:"BackgroundMaterial",uniforms:sr(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:As,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=le.getTransfer(w.colorSpace)!==ye,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||u!==w.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=w,u=w.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,S){_.getRGB(Gc,vu(i)),e.buffers.color.setClear(Gc.r,Gc.g,Gc.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,S=1){a.set(_),o=S,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(a,o)},render:p,addToRenderList:v,dispose:g}}function M1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(L,k,P,N,V){let W=!1,G=u(L,N,P,k);r!==G&&(r=G,c(r.object)),W=d(L,N,P,V),W&&p(L,N,P,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,w(L,k,P,N),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,k,P,N){let V=N.wireframe===!0,W=n[k.id];W===void 0&&(W={},n[k.id]=W);let G=L.isInstancedMesh===!0?L.id:0,at=W[G];at===void 0&&(at={},W[G]=at);let X=at[P.id];X===void 0&&(X={},at[P.id]=X);let J=X[V];return J===void 0&&(J=f(l()),X[V]=J),J}function f(L){let k=[],P=[],N=[];for(let V=0;V<e;V++)k[V]=0,P[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:P,attributeDivisors:N,object:L,attributes:{},index:null}}function d(L,k,P,N){let V=r.attributes,W=k.attributes,G=0,at=P.getAttributes();for(let X in at)if(at[X].location>=0){let nt=V[X],Mt=W[X];if(Mt===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(Mt=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(Mt=L.instanceColor)),nt===void 0||nt.attribute!==Mt||Mt&&nt.data!==Mt.data)return!0;G++}return r.attributesNum!==G||r.index!==N}function p(L,k,P,N){let V={},W=k.attributes,G=0,at=P.getAttributes();for(let X in at)if(at[X].location>=0){let nt=W[X];nt===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(nt=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(nt=L.instanceColor));let Mt={};Mt.attribute=nt,nt&&nt.data&&(Mt.data=nt.data),V[X]=Mt,G++}r.attributes=V,r.attributesNum=G,r.index=N}function v(){let L=r.newAttributes;for(let k=0,P=L.length;k<P;k++)L[k]=0}function m(L){g(L,0)}function g(L,k){let P=r.newAttributes,N=r.enabledAttributes,V=r.attributeDivisors;P[L]=1,N[L]===0&&(i.enableVertexAttribArray(L),N[L]=1),V[L]!==k&&(i.vertexAttribDivisor(L,k),V[L]=k)}function _(){let L=r.newAttributes,k=r.enabledAttributes;for(let P=0,N=k.length;P<N;P++)k[P]!==L[P]&&(i.disableVertexAttribArray(P),k[P]=0)}function S(L,k,P,N,V,W,G){G===!0?i.vertexAttribIPointer(L,k,P,V,W):i.vertexAttribPointer(L,k,P,N,V,W)}function w(L,k,P,N){v();let V=N.attributes,W=P.getAttributes(),G=k.defaultAttributeValues;for(let at in W){let X=W[at];if(X.location>=0){let J=V[at];if(J===void 0&&(at==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),at==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),J!==void 0){let nt=J.normalized,Mt=J.itemSize,Ut=t.get(J);if(Ut===void 0)continue;let j=Ut.buffer,pt=Ut.type,Et=Ut.bytesPerElement,Ht=pt===i.INT||pt===i.UNSIGNED_INT||J.gpuType===sc;if(J.isInterleavedBufferAttribute){let St=J.data,Jt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,me=J.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Yt=0;Yt<X.locationSize;Yt++)g(X.location+Yt,St.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Yt=0;Yt<X.locationSize;Yt++)m(X.location+Yt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Yt=0;Yt<X.locationSize;Yt++)S(X.location+Yt,Mt/X.locationSize,pt,nt,Jt*Et,(me+Mt/X.locationSize*Yt)*Et,Ht)}else{if(J.isInstancedBufferAttribute){for(let St=0;St<X.locationSize;St++)g(X.location+St,J.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let St=0;St<X.locationSize;St++)m(X.location+St);i.bindBuffer(i.ARRAY_BUFFER,j);for(let St=0;St<X.locationSize;St++)S(X.location+St,Mt/X.locationSize,pt,nt,Mt*Et,Mt/X.locationSize*St*Et,Ht)}}else if(G!==void 0){let nt=G[at];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(X.location,nt);break;case 3:i.vertexAttrib3fv(X.location,nt);break;case 4:i.vertexAttrib4fv(X.location,nt);break;default:i.vertexAttrib1fv(X.location,nt)}}}}_()}function C(){I();for(let L in n){let k=n[L];for(let P in k){let N=k[P];for(let V in N){let W=N[V];for(let G in W)h(W[G].object),delete W[G];delete N[V]}}delete n[L]}}function y(L){if(n[L.id]===void 0)return;let k=n[L.id];for(let P in k){let N=k[P];for(let V in N){let W=N[V];for(let G in W)h(W[G].object),delete W[G];delete N[V]}}delete n[L.id]}function x(L){for(let k in n){let P=n[k];for(let N in P){let V=P[N];if(V[L.id]===void 0)continue;let W=V[L.id];for(let G in W)h(W[G].object),delete W[G];delete V[L.id]}}}function M(L){for(let k in n){let P=n[k],N=L.isInstancedMesh===!0?L.id:0,V=P[N];if(V!==void 0){for(let W in V){let G=V[W];for(let at in G)h(G[at].object),delete G[at];delete V[W]}delete P[N],Object.keys(P).length===0&&delete n[k]}}}function I(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:A,dispose:C,releaseStatesOfGeometry:y,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function b1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function S1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==tn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===je&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Ri&&x!==hn&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:w,maxSamples:C,samples:y}}function w1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new vn,o=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,S=_*4,w=g.clippingState||null;l.value=w,w=h(p,f,S,d);for(let C=0;C!==S;++C)w[C]=e[C];g.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,w=d;S!==v;++S,w+=4)a.copy(u[S]).applyMatrix4(_,o),a.normal.toArray(m,w),m[w+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var xo=class extends He{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fe(5,5,5),r=new qe({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vi,blending:os});r.uniforms.tEquirect.value=e;let a=new Se(s,r),o=e.minFilter;return e.minFilter===bn&&(e.minFilter=xi),new Zr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},qd=256,T1=3,E1=20,mp=256,gp=16,A1=3,R1=new H,C1=new Ct,Xc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zr(1,10,null),this._boxMesh=new Se(new Fe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=R1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(C1));let m=new Zr(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(qd,mu(t))}_fromTexture(t,e){t.mapping===tr||t.mapping===jr?this._setSize(t.image.length===0?qd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Kd(t,!1,!1),n=Math.log2(t)-T1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Kd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===tr||t.mapping===jr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=I1(),this._integrationMaterial=L1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/gp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-A1)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(mp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=D1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Kd(i,t,e){return new xo(i,{minFilter:bn,generateMipmaps:t,type:je,colorSpace:Na,depthBuffer:e})}function vo(i,t,e){return new qe({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:vi,blending:os,depthTest:!1,depthWrite:!1})}function I1(){return vo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mp}u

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
	`)}function L1(){return vo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gp}},`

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
	`)}function D1(){return vo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${E1}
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
	`)}function Yd(){return vo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zd(){return vo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function N1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===ec||d===ic)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new xo(p.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===ec||d===ic,v=d===tr||d===jr;if(p||v){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Xc(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Xc(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===ec?f.mapping=tr:d===ic&&(f.mapping=jr),f}function l(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function k1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ia("WebGLRenderer: "+n+" extension not supported."),s}}}function P1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function u(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.array.length:m.array.length/3-1,S=m.count>=65535?Ba:za,w=new S(Math.ceil(_/3)*6,1),C=w.array;if(v!==null){let x=v.array;g=v.version;for(let M=0,I=0;M<_;M+=3){let A=x[M+0],L=x[M+1],k=x[M+2];C[I++]=A,C[I++]=L,C[I++]=L,C[I++]=k,C[I++]=k,C[I++]=A}}else{g=m.version;for(let x=0,M=0;x<_;x+=3){let I=x+0,A=x+1,L=x+2;C[M++]=I,C[M++]=A,C[M++]=A,C[M++]=L,C[M++]=L,C[M++]=I}}w.version=g;let y=r.get(p);y&&t.remove(y),r.set(p,w)}function f(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function U1(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function F1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:te("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function O1(i,t,e){let n=new WeakMap,s=new Ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),v===!0&&(S=3);let w=o.attributes.position.count*S,C=1;w>t.maxTextureSize&&(C=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let y=new Float32Array(w*C*4*u),x=new Ks(y,w,C,u);x.type=hn,x.needsUpdate=!0;let M=S*4;for(let A=0;A<u;A++){let L=m[A],k=g[A],P=_[A],N=w*C*4*A;for(let V=0;V<L.count;V++){let W=V*M;d===!0&&(s.fromBufferAttribute(L,V),y[N+W+0]=s.x,y[N+W+1]=s.y,y[N+W+2]=s.z,y[N+W+3]=0),p===!0&&(s.fromBufferAttribute(k,V),y[N+W+4]=s.x,y[N+W+5]=s.y,y[N+W+6]=s.z,y[N+W+7]=0),v===!0&&(s.fromBufferAttribute(P,V),y[N+W+8]=s.x,y[N+W+9]=s.y,y[N+W+10]=s.z,y[N+W+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new Vt(w,C)},n.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function z1(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var B1={[io]:"LINEAR_TONE_MAPPING",[no]:"REINHARD_TONE_MAPPING",[so]:"CINEON_TONE_MAPPING",[Qs]:"ACES_FILMIC_TONE_MAPPING",[ao]:"AGX_TONE_MAPPING",[oo]:"NEUTRAL_TONE_MAPPING",[ro]:"CUSTOM_TONE_MAPPING"};function H1(i,t,e,n,s,r){let a=new He(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new hi;h.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Pe([0,2,0,0,2,0],2));let u=new Yr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Se(h,u),d=new as(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,_=null,S=[],w=!1;this.setSize=function(C,y){a.setSize(C,y),o!==null&&o.setSize(C,y),l!==null&&l.setSize(C,y);for(let x=0;x<S.length;x++){let M=S[x];M.setSize&&M.setSize(C,y)}},this.setEffects=function(C){S=C,w=S.length>0&&S[0].isRenderPass===!0;let y=a.width,x=a.height;S.length>0&&o===null&&(o=new He(y,x,{type:je,depthBuffer:!1,stencilBuffer:!1}),l=new He(y,x,{type:je,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&S.some(I=>I.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new cn(y,x),r===!0&&(c.format=ls,c.type=ir)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let I=0;I<S.length;I++){let A=S[I];A.setSize&&A.setSize(y,x),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(C,y){if(m||C.toneMapping===Pn&&S.length===0)return!1;if(_=y,y!==null){let x=y.width,M=y.height;(a.width!==x||a.height!==M)&&this.setSize(x,M)}return w===!1&&C.setRenderTarget(a),g=C.toneMapping,C.toneMapping=Pn,!0},this.hasRenderPass=function(){return w},this.end=function(C,y){C.toneMapping=g,m=!0;let x=a,M=o;for(let I=0;I<S.length;I++){let A=S[I];A.enabled!==!1&&(A.render(C,M,x,y),A.needsSwap!==!1&&(x=M,M=M===o?l:o))}if(p!==C.outputColorSpace||v!==C.toneMapping){p=C.outputColorSpace,v=C.toneMapping,u.defines={},le.getTransfer(p)===ye&&(u.defines.SRGB_TRANSFER="");let I=B1[v];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,C.setRenderTarget(_),C.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var xp=new zi,vp=new cn(1,1),yp=new Ka(1),_p=new Ks,Mp=new kl,bp=new qa,Jd=[],$d=[],jd=new Float32Array(16),Qd=new Float32Array(9),tp=new Float32Array(4);function ea(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Jd[s];if(r===void 0&&(r=new Float32Array(s),Jd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ti(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Kc(i,t){let e=$d[t];e===void 0&&(e=new Int32Array(t),$d[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function V1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),ti(e,t)}}function W1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),ti(e,t)}}function X1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),ti(e,t)}}function q1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ti(e,t)}else{if(Qe(e,n))return;tp.set(n),i.uniformMatrix2fv(this.addr,!1,tp),ti(e,n)}}function K1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ti(e,t)}else{if(Qe(e,n))return;Qd.set(n),i.uniformMatrix3fv(this.addr,!1,Qd),ti(e,n)}}function Y1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ti(e,t)}else{if(Qe(e,n))return;jd.set(n),i.uniformMatrix4fv(this.addr,!1,jd),ti(e,n)}}function Z1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function J1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),ti(e,t)}}function $1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),ti(e,t)}}function j1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),ti(e,t)}}function Q1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),ti(e,t)}}function ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),ti(e,t)}}function iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),ti(e,t)}}function Yc(i){return i.version===0&&(i.compareFunction=uu,i.needsUpdate=!0),i}function nv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Yc(vp):r=xp,e.setTexture2D(t||r,s)}function sv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Mp,s)}function rv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Yc(yp):r=bp,e.setTextureCube(t||r,s)}function av(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||_p,s)}function ov(i){switch(i){case 5126:return V1;case 35664:return G1;case 35665:return W1;case 35666:return X1;case 35674:return q1;case 35675:return K1;case 35676:return Y1;case 5124:case 35670:return Z1;case 35667:case 35671:return J1;case 35668:case 35672:return $1;case 35669:case 35673:return j1;case 5125:return Q1;case 36294:return tv;case 36295:return ev;case 36296:return iv;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return sv;case 35680:case 36300:case 36308:case 36293:return rv;case 36289:case 36303:case 36311:case 36292:return av}}function lv(i,t){i.uniform1fv(this.addr,t)}function hv(i,t){let e=ea(t,this.size,2);i.uniform2fv(this.addr,e)}function uv(i,t){let e=ea(t,this.size,3);i.uniform3fv(this.addr,e)}function fv(i,t){let e=ea(t,this.size,4);i.uniform4fv(this.addr,e)}function dv(i,t){let e=ea(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function pv(i,t){let e=ea(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function mv(i,t){let e=ea(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function gv(i,t){i.uniform1iv(this.addr,t)}function xv(i,t){i.uniform2iv(this.addr,t)}function vv(i,t){i.uniform3iv(this.addr,t)}function yv(i,t){i.uniform4iv(this.addr,t)}function _v(i,t){i.uniform1uiv(this.addr,t)}function Mv(i,t){i.uniform2uiv(this.addr,t)}function bv(i,t){i.uniform3uiv(this.addr,t)}function Sv(i,t){i.uniform4uiv(this.addr,t)}function wv(i,t,e){let n=this.cache,s=t.length,r=Kc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),ti(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Yc(vp):a=xp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Tv(i,t,e){let n=this.cache,s=t.length,r=Kc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),ti(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Mp,r[a])}function Ev(i,t,e){let n=this.cache,s=t.length,r=Kc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),ti(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Yc(yp):a=bp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Av(i,t,e){let n=this.cache,s=t.length,r=Kc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),ti(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||_p,r[a])}function Rv(i){switch(i){case 5126:return lv;case 35664:return hv;case 35665:return uv;case 35666:return fv;case 35674:return dv;case 35675:return pv;case 35676:return mv;case 5124:case 35670:return gv;case 35667:case 35671:return xv;case 35668:case 35672:return vv;case 35669:case 35673:return yv;case 5125:return _v;case 36294:return Mv;case 36295:return bv;case 36296:return Sv;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return Ev;case 36289:case 36303:case 36311:case 36292:return Av}}var wu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ov(e.type)}},Tu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rv(e.type)}},Eu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},bu=/(\w+)(\])?(\[|\.)?/g;function ep(i,t){i.seq.push(t),i.map[t.id]=t}function Cv(i,t,e){let n=i.name,s=n.length;for(bu.lastIndex=0;;){let r=bu.exec(n),a=bu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ep(e,c===void 0?new wu(o,i,t):new Tu(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Eu(o),ep(e,u)),e=u}}}var ta=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Cv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ip(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Iv=37297,Lv=0;function Dv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var np=new ee;function Nv(i){le._getMatrix(np,le.workingColorSpace,i);let t=`mat3( ${np.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case ka:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function sp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Dv(i.getShaderSource(t),o)}else return r}function kv(i,t){let e=Nv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Pv={[io]:"Linear",[no]:"Reinhard",[so]:"Cineon",[Qs]:"ACESFilmic",[ao]:"AgX",[oo]:"Neutral",[ro]:"Custom"};function Uv(i,t){let e=Pv[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wc=new H;function Fv(){le.getLuminanceCoefficients(Wc);let i=Wc.x.toFixed(4),t=Wc.y.toFixed(4),e=Wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ov(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(go).join(`
`)}function zv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Bv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function go(i){return i!==""}function rp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ap(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Au(i){return i.replace(Hv,Vv)}function Vv(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Au(e)}var Gv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function op(i){return i.replace(Gv,Wv)}function Wv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Xv={[to]:"SHADOWMAP_TYPE_PCF",[Jr]:"SHADOWMAP_TYPE_VSM"};function qv(i){return Xv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Kv={[jr]:"ENVMAP_MODE_REFRACTION"};function Yv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Kv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Zv={[tc]:"ENVMAP_BLENDING_MULTIPLY",[Ad]:"ENVMAP_BLENDING_MIX",[Rd]:"ENVMAP_BLENDING_ADD"};function Jv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Zv[i.combine]||"ENVMAP_BLENDING_NONE"}function $v(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=qv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Yv(e),u=Jv(e),f=Ov(e),d=zv(r),p=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(go).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(go).join(`
`),m.length>0&&(m+=`
`)):(v=[lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(go).join(`
`),m=[lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pn?"#define TONE_MAPPING":"",e.toneMapping!==Pn?oe.tonemapping_pars_fragment:"",e.toneMapping!==Pn?Uv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,kv("linearToOutputTexel",e.outputColorSpace),Fv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(go).join(`
`)),a=Au(a),a=rp(a,e),a=ap(a,e),o=Au(o),o=rp(o,e),o=ap(o,e),a=op(a),o=op(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===nr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+a,S=g+m+o,w=ip(s,s.VERTEX_SHADER,_),C=ip(s,s.FRAGMENT_SHADER,S);s.attachShader(p,w),s.attachShader(p,C),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(w)||"",P=s.getShaderInfoLog(C)||"",N=L.trim(),V=k.trim(),W=P.trim(),G=!0,at=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,w,C);else{let X=sp(s,w,"vertex"),J=sp(s,C,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+X+`
`+J)}else N!==""?Zt("WebGLProgram: Program Info Log:",N):(V===""||W==="")&&(at=!1);at&&(A.diagnostics={runnable:G,programLog:N,vertexShader:{log:V,prefix:v},fragmentShader:{log:W,prefix:m}})}s.deleteShader(w),s.deleteShader(C),x=new ta(s,p),M=Bv(s,p)}let x;this.getUniforms=function(){return x===void 0&&y(this),x};let M;this.getAttributes=function(){return M===void 0&&y(this),M};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,Iv)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=C,this}var jv=0,Ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Cu(t),e.set(t,n)),n}},Cu=class{constructor(t){this.id=jv++,this.code=t,this.usedTimes=0}};function Qv(i){return i===Rs||i===fo||i===po}function ty(i,t,e,n,s,r){let a=new Fa,o=new Ru,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,M,I,A,L,k){let P=A.fog,N=L.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||V,W),at=f[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&Zt("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let J=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,nt=J!==void 0?J.length:0,Mt=0;N.morphAttributes.position!==void 0&&(Mt=1),N.morphAttributes.normal!==void 0&&(Mt=2),N.morphAttributes.color!==void 0&&(Mt=3);let Ut,j,pt,Et;if(at){let At=Fn[at];Ut=At.vertexShader,j=At.fragmentShader}else{Ut=x.vertexShader,j=x.fragmentShader;let At=o.getVertexShaderStage(x),Me=o.getFragmentShaderStage(x);o.update(x,At,Me),pt=At.id,Et=Me.id}let Ht=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),Jt=L.isInstancedMesh===!0,me=L.isBatchedMesh===!0,Yt=!!x.map,xe=!!x.matcap,ve=!!G,ie=ve&&G.isPMREMTexture===!0,Ie=!!x.aoMap,ze=!!x.lightMap,mi=!!x.bumpMap&&x.wireframe===!1,Te=!!x.normalMap,Wi=!!x.displacementMap,De=!!x.emissiveMap,_i=!!x.metalnessMap,Mi=!!x.roughnessMap,bi=x.anisotropy>0,B=x.clearcoat>0,Pi=x.diffuseRoughness>0,Ee=x.dispersion>0,Ae=x.retroreflectivity>0,wt=x.iridescence>0,Ge=x.sheen>0,Wt=x.transmission>0,$t=bi&&!!x.anisotropyMap,D=B&&!!x.clearcoatMap,E=B&&!!x.clearcoatNormalMap,q=B&&!!x.clearcoatRoughnessMap,ct=Pi&&!!x.diffuseRoughnessMap,it=wt&&!!x.iridescenceMap,gt=wt&&!!x.iridescenceThicknessMap,ut=Ge&&!!x.sheenColorMap,tt=Ge&&!!x.sheenRoughnessMap,st=!!x.specularMap,vt=!!x.specularColorMap,U=!!x.specularIntensityMap,rt=Wt&&!!x.transmissionMap,Q=Wt&&!!x.thicknessMap,yt=!!x.gradientMap,mt=!!x.alphaMap,xt=x.alphaTest>0,Gt=!!x.alphaHash,ae=!!x.extensions,ft=Pn;x.toneMapped&&(Ht===null||Ht.isXRRenderTarget===!0)&&(ft=i.toneMapping);let Xt=ie?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,se={shaderID:at,shaderType:x.type,shaderName:x.name,vertexShader:Ut,fragmentShader:j,defines:x.defines,customVertexShaderID:pt,customFragmentShaderID:Et,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:me,batchingColor:me&&L._colorsTexture!==null,instancing:Jt,instancingColor:Jt&&L.instanceColor!==null,instancingMorph:Jt&&L.morphTexture!==null,outputColorSpace:Ht===null?i.outputColorSpace:Ht.isXRRenderTarget===!0?Ht.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Yt,matcap:xe,envMap:ve,envMapMode:ve&&G.mapping,envMapPMREM:ie,envMapMaxLod:ie?Xt.length-1:null,envMapSize:ie?Xt[0].width:null,aoMap:Ie,lightMap:ze,bumpMap:mi,normalMap:Te,displacementMap:Wi,emissiveMap:De,normalMapObjectSpace:Te&&x.normalMapType===Ld,normalMapTangentSpace:Te&&x.normalMapType===Hc,packedNormalMap:Te&&x.normalMapType===Hc&&Qv(x.normalMap.format),metalnessMap:_i,roughnessMap:Mi,anisotropy:bi,anisotropyMap:$t,clearcoat:B,clearcoatMap:D,clearcoatNormalMap:E,clearcoatRoughnessMap:q,diffuseRoughness:Pi,diffuseRoughnessMap:ct,dispersion:Ee,retroreflection:Ae,iridescence:wt,iridescenceMap:it,iridescenceThicknessMap:gt,sheen:Ge,sheenColorMap:ut,sheenRoughnessMap:tt,specularMap:st,specularColorMap:vt,specularIntensityMap:U,transmission:Wt,transmissionMap:rt,thicknessMap:Q,gradientMap:yt,opaque:x.transparent===!1&&x.blending===$r&&x.alphaToCoverage===!1,alphaMap:mt,alphaTest:xt,alphaHash:Gt,combine:x.combine,mapUv:Yt&&d(x.map.channel),aoMapUv:Ie&&d(x.aoMap.channel),lightMapUv:ze&&d(x.lightMap.channel),bumpMapUv:mi&&d(x.bumpMap.channel),normalMapUv:Te&&d(x.normalMap.channel),displacementMapUv:Wi&&d(x.displacementMap.channel),emissiveMapUv:De&&d(x.emissiveMap.channel),metalnessMapUv:_i&&d(x.metalnessMap.channel),roughnessMapUv:Mi&&d(x.roughnessMap.channel),anisotropyMapUv:$t&&d(x.anisotropyMap.channel),clearcoatMapUv:D&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:it&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:tt&&d(x.sheenRoughnessMap.channel),specularMapUv:st&&d(x.specularMap.channel),specularColorMapUv:vt&&d(x.specularColorMap.channel),specularIntensityMapUv:U&&d(x.specularIntensityMap.channel),transmissionMapUv:rt&&d(x.transmissionMap.channel),thicknessMapUv:Q&&d(x.thicknessMap.channel),alphaMapUv:mt&&d(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Te||bi),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(Yt||mt),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&Te===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:Mt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:k.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:Yt&&x.map.isVideoTexture===!0&&le.getTransfer(x.map.colorSpace)===ye,decodeVideoTextureEmissive:De&&x.emissiveMap.isVideoTexture===!0&&le.getTransfer(x.emissiveMap.colorSpace)===ye,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Je,flipSided:x.side===vi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ae&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&x.extensions.multiDraw===!0||me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return se.vertexUv1s=l.has(1),se.vertexUv2s=l.has(2),se.vertexUv3s=l.has(3),l.clear(),se}function v(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)M.push(I),M.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(M,x),g(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let M=f[x.type],I;if(M){let A=Fn[M];I=hs.clone(A.uniforms)}else I=x.uniforms;return I}function S(x,M){let I=h.get(M);return I!==void 0?++I.usedTimes:(I=new $v(i,M,x,s),c.push(I),h.set(M,I)),I}function w(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function C(x){o.remove(x)}function y(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:S,releaseProgram:w,releaseShaderCache:C,programs:c,dispose:y}}function ey(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function iy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function cp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function hp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,v,m,g){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=a(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=m,_.group=g),t++,_}function l(f,d,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);let S=o(f,d,p,v,m,g);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(f,d,p,v,m,g){let _=o(f,d,p,v,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||iy),n.length>1&&n.sort(d||cp),s.length>1&&s.sort(d||cp)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function ny(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new hp,i.set(n,[a])):s>=r.length?(a=new hp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function sy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Ct};break;case"SpotLight":e={position:new H,direction:new H,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function ry(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ay=0;function oy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ly(i){let t=new sy,e=ry(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let s=new H,r=new pe,a=new pe;function o(c){let h=0,u=0,f=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let d=0,p=0,v=0,m=0,g=0,_=0,S=0,w=0,C=0,y=0,x=0,M=0,I=0,A=0;c.sort(oy);for(let k=0,P=c.length;k<P;k++){let N=c[k],V=N.color,W=N.intensity,G=N.distance,at=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Rs?at=N.shadow.map.texture:at=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=V.r*W,u+=V.g*W,f+=V.b*W;else if(N.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(N.sh.coefficients[X],W);A++}else if(N.isSunLight){let X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let J=N.shadow,nt=e.get(N);nt.shadowIntensity=J.intensity,nt.shadowBias=J.bias,nt.shadowNormalBias=J.normalBias,nt.shadowRadius=J.radius,nt.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[p]=nt,n.sunShadowMap[p]=at;let Mt=J.getViewportCount();for(let Ut=0;Ut<Mt;Ut++)n.sunShadowMatrix[v+Ut]=J.getMatrix(Ut),n.sunShadowCascade[v+Ut]=J._cascadeData[Ut];v+=Mt,p++}n.sun[d]=X,d++}else if(N.isDirectionalLight){let X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let J=N.shadow,nt=e.get(N);nt.shadowIntensity=J.intensity,nt.shadowBias=J.bias,nt.shadowNormalBias=J.normalBias,nt.shadowRadius=J.radius,nt.shadowMapSize=J.mapSize,n.directionalShadow[m]=nt,n.directionalShadowMap[m]=at,n.directionalShadowMatrix[m]=N.shadow.matrix,C++}n.directional[m]=X,m++}else if(N.isSpotLight){let X=t.get(N);X.position.setFromMatrixPosition(N.matrixWorld),X.color.copy(V).multiplyScalar(W),X.distance=G,X.coneCos=Math.cos(N.angle),X.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),X.decay=N.decay,n.spot[_]=X;let J=N.shadow;if(N.map&&(n.spotLightMap[M]=N.map,M++,J.updateMatrices(N),N.castShadow&&I++),n.spotLightMatrix[_]=J.matrix,N.castShadow){let nt=e.get(N);nt.shadowIntensity=J.intensity,nt.shadowBias=J.bias,nt.shadowNormalBias=J.normalBias,nt.shadowRadius=J.radius,nt.shadowMapSize=J.mapSize,n.spotShadow[_]=nt,n.spotShadowMap[_]=at,x++}_++}else if(N.isRectAreaLight){let X=t.get(N);X.color.copy(V).multiplyScalar(W),X.halfWidth.set(N.width*.5,0,0),X.halfHeight.set(0,N.height*.5,0),n.rectArea[S]=X,S++}else if(N.isPointLight){let X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),X.distance=N.distance,X.decay=N.decay,N.castShadow){let J=N.shadow,nt=e.get(N);nt.shadowIntensity=J.intensity,nt.shadowBias=J.bias,nt.shadowNormalBias=J.normalBias,nt.shadowRadius=J.radius,nt.shadowMapSize=J.mapSize,nt.shadowCameraNear=J.camera.near,nt.shadowCameraFar=J.camera.far,n.pointShadow[g]=nt,n.pointShadowMap[g]=at,n.pointShadowMatrix[g]=N.shadow.matrix,y++}n.point[g]=X,g++}else if(N.isHemisphereLight){let X=t.get(N);X.skyColor.copy(N.color).multiplyScalar(W),X.groundColor.copy(N.groundColor).multiplyScalar(W),n.hemi[w]=X,w++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.sunLength!==d||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==S||L.hemiLength!==w||L.numSunShadows!==p||L.numDirectionalShadows!==C||L.numPointShadows!==y||L.numSpotShadows!==x||L.numSpotMaps!==M||L.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=S,n.point.length=g,n.hemi.length=w,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-I,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=A,L.sunLength=d,L.directionalLength=m,L.pointLength=g,L.spotLength=_,L.rectAreaLength=S,L.hemiLength=w,L.numSunShadows=p,L.numDirectionalShadows=C,L.numPointShadows=y,L.numSpotShadows=x,L.numSpotMaps=M,L.numLightProbes=A,n.version=ay++)}function l(c,h){let u=0,f=0,d=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let w=c[_];if(w.isSunLight){let C=n.sun[u];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(g),u++}else if(w.isDirectionalLight){let C=n.directional[f];C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),f++}else if(w.isSpotLight){let C=n.spot[p];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),p++}else if(w.isRectAreaLight){let C=n.rectArea[v];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(w.width*.5,0,0),C.halfHeight.set(0,w.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),v++}else if(w.isPointLight){let C=n.point[d];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(g),d++}else if(w.isHemisphereLight){let C=n.hemi[m];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function up(i){let t=new ly(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function cy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new up(i),t.set(s,[o])):r>=a.length?(o=new up(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var hy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uy=`uniform sampler2D shadow_pass;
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
}`,fy=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],dy=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],fp=new pe,mo=new H,Su=new H;function py(i,t,e){let n=new Ms,s=new Vt,r=new Vt,a=new Ue,o=new Bl,l=new Hl,c={},h=e.maxTextureSize,u={[As]:vi,[vi]:As,[Je]:Je},f=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:hy,fragmentShader:uy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new hi;p.setAttribute("position",new ci(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Se(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=to;let g=this.type;this.render=function(y,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===ld&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=to);let I=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),k=i.state;k.setBlending(os),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let P=g!==this.type;P&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(V=>V.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,V=y.length;N<V;N++){let W=y[N],G=W.shadow;if(G===void 0){Zt("WebGLShadowMap:",W,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let at=G.getFrameExtents();s.multiply(at),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,G.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||P===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Jr){if(W.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new He(s.x,s.y,{format:Rs,type:je,minFilter:xi,magFilter:xi,generateMipmaps:!1}),G.map.texture.name=W.name+".shadowMap",G.map.depthTexture=new cn(s.x,s.y,hn),G.map.depthTexture.name=W.name+".shadowMapDepth",G.map.depthTexture.format=is,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=be,G.map.depthTexture.magFilter=be}else W.isPointLight?(G.map=new xo(s.x),G.map.depthTexture=new Ka(s.x,qi)):(G.map=new He(s.x,s.y),G.map.depthTexture=new cn(s.x,s.y,qi)),G.map.depthTexture.name=W.name+".shadowMap",G.map.depthTexture.format=is,this.type===to?(G.map.depthTexture.compareFunction=X?hu:cu,G.map.depthTexture.minFilter=xi,G.map.depthTexture.magFilter=xi):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=be,G.map.depthTexture.magFilter=be);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let J=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();W.isPointLight!==!0&&G.updateMatrices(W,M);let nt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:M.layers;for(let Mt=0;Mt<J;Mt++){let Ut=G.getCamera(Mt);if(W.isPointLight){let j=G.camera,pt=G.matrix,Et=W.distance||j.far;Et!==j.far&&(j.far=Et,j.updateProjectionMatrix()),mo.setFromMatrixPosition(W.matrixWorld),j.position.copy(mo),Su.copy(j.position),Su.add(fy[Mt]),j.up.copy(dy[Mt]),j.lookAt(Su),j.updateMatrixWorld(),pt.makeTranslation(-mo.x,-mo.y,-mo.z),fp.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),G._frustum.setFromProjectionMatrix(fp,j.coordinateSystem,j.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Mt),i.clear();else{Mt===0&&(i.setRenderTarget(G.map),i.clear());let j=G.getViewport(Mt);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),k.viewport(a)}n=G.getFrustum(Mt),w(x,M,Ut,W,nt,this.type)}G.isPointLightShadow!==!0&&this.type===Jr&&_(G,M),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(I,A,L)};function _(y,x){let M=t.update(v);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new He(s.x,s.y,{format:Rs,type:je}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(x,null,M,f,v,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(x,null,M,d,v,null)}function S(y,x,M,I){let A=null,L=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(L!==void 0)A=L;else if(A=M.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=A.uuid,P=x.uuid,N=c[k];N===void 0&&(N={},c[k]=N);let V=N[P];V===void 0&&(V=A.clone(),N[P]=V,x.addEventListener("dispose",C)),A=V}if(A.visible=x.visible,A.wireframe=x.wireframe,I===Jr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let k=i.properties.get(A);k.light=M}return A}function w(y,x,M,I,A,L){if(y.visible===!1)return;if(y.layers.test(A)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&L===Jr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);let N=t.update(y),V=y.material;if(Array.isArray(V)){let W=N.groups;for(let G=0,at=W.length;G<at;G++){let X=W[G],J=V[X.materialIndex];if(J&&J.visible){let nt=S(y,J,I,L);y.onBeforeShadow(i,y,x,M,N,nt,X),i.renderBufferDirect(M,null,N,nt,y,X),y.onAfterShadow(i,y,x,M,N,nt,X)}}}else if(V.visible){let W=S(y,V,I,L);y.onBeforeShadow(i,y,x,M,N,W,null),i.renderBufferDirect(M,null,N,W,y,null),y.onAfterShadow(i,y,x,M,N,W,null)}}let P=y.children;for(let N=0,V=P.length;N<V;N++)w(P[N],x,M,I,A,L)}function C(y){y.target.removeEventListener("dispose",C);for(let M in c){let I=c[M],A=y.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function my(i,t){function e(){let U=!1,rt=new Ue,Q=null,yt=new Ue(0,0,0,0);return{setMask:function(mt){Q!==mt&&!U&&(i.colorMask(mt,mt,mt,mt),Q=mt)},setLocked:function(mt){U=mt},setClear:function(mt,xt,Gt,ae,ft){ft===!0&&(mt*=ae,xt*=ae,Gt*=ae),rt.set(mt,xt,Gt,ae),yt.equals(rt)===!1&&(i.clearColor(mt,xt,Gt,ae),yt.copy(rt))},reset:function(){U=!1,Q=null,yt.set(-1,0,0,0)}}}function n(){let U=!1,rt=!1,Q=null,yt=null,mt=null;return{setReversed:function(xt){if(rt!==xt){let Gt=t.get("EXT_clip_control");xt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),rt=xt;let ae=mt;mt=null,this.setClear(ae)}},getReversed:function(){return rt},setTest:function(xt){xt?St(i.DEPTH_TEST):Jt(i.DEPTH_TEST)},setMask:function(xt){Q!==xt&&!U&&(i.depthMask(xt),Q=xt)},setFunc:function(xt){if(rt&&(xt=Hd[xt]),yt!==xt){switch(xt){case bl:i.depthFunc(i.NEVER);break;case Sl:i.depthFunc(i.ALWAYS);break;case wl:i.depthFunc(i.LESS);break;case Hr:i.depthFunc(i.LEQUAL);break;case Tl:i.depthFunc(i.EQUAL);break;case El:i.depthFunc(i.GEQUAL);break;case Al:i.depthFunc(i.GREATER);break;case Rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=xt}},setLocked:function(xt){U=xt},setClear:function(xt){mt!==xt&&(mt=xt,rt&&(xt=1-xt),i.clearDepth(xt))},reset:function(){U=!1,Q=null,yt=null,mt=null,rt=!1}}}function s(){let U=!1,rt=null,Q=null,yt=null,mt=null,xt=null,Gt=null,ae=null,ft=null;return{setTest:function(Xt){U||(Xt?St(i.STENCIL_TEST):Jt(i.STENCIL_TEST))},setMask:function(Xt){rt!==Xt&&!U&&(i.stencilMask(Xt),rt=Xt)},setFunc:function(Xt,se,At){(Q!==Xt||yt!==se||mt!==At)&&(i.stencilFunc(Xt,se,At),Q=Xt,yt=se,mt=At)},setOp:function(Xt,se,At){(xt!==Xt||Gt!==se||ae!==At)&&(i.stencilOp(Xt,se,At),xt=Xt,Gt=se,ae=At)},setLocked:function(Xt){U=Xt},setClear:function(Xt){ft!==Xt&&(i.clearStencil(Xt),ft=Xt)},reset:function(){U=!1,rt=null,Q=null,yt=null,mt=null,xt=null,Gt=null,ae=null,ft=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,S=null,w=null,C=null,y=null,x=null,M=new Ct(0,0,0),I=0,A=!1,L=null,k=null,P=null,N=null,V=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,at=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=at>=1):X.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=at>=2);let J=null,nt={},Mt=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),j=new Ue().fromArray(Mt),pt=new Ue().fromArray(Ut);function Et(U,rt,Q,yt){let mt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(U,xt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<Q;Gt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(rt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return xt}let Ht={};Ht[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),Ht[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ht[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ht[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),St(i.DEPTH_TEST),a.setFunc(Hr),mi(!1),Te($h),St(i.CULL_FACE),Ie(os);function St(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Jt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function me(U,rt){return f[U]!==rt?(i.bindFramebuffer(U,rt),f[U]=rt,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=rt),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function Yt(U,rt){let Q=p,yt=!1;if(U){Q=d.get(rt),Q===void 0&&(Q=[],d.set(rt,Q));let mt=U.textures;if(Q.length!==mt.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Gt=mt.length;xt<Gt;xt++)Q[xt]=i.COLOR_ATTACHMENT0+xt;Q.length=mt.length,yt=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,yt=!0);yt&&i.drawBuffers(Q)}function xe(U){return v!==U?(i.useProgram(U),v=U,!0):!1}let ve={[js]:i.FUNC_ADD,[hd]:i.FUNC_SUBTRACT,[ud]:i.FUNC_REVERSE_SUBTRACT};ve[fd]=i.MIN,ve[dd]=i.MAX;let ie={[pd]:i.ZERO,[md]:i.ONE,[gd]:i.SRC_COLOR,[tu]:i.SRC_ALPHA,[bd]:i.SRC_ALPHA_SATURATE,[_d]:i.DST_COLOR,[vd]:i.DST_ALPHA,[xd]:i.ONE_MINUS_SRC_COLOR,[eu]:i.ONE_MINUS_SRC_ALPHA,[Md]:i.ONE_MINUS_DST_COLOR,[yd]:i.ONE_MINUS_DST_ALPHA,[Sd]:i.CONSTANT_COLOR,[wd]:i.ONE_MINUS_CONSTANT_COLOR,[Td]:i.CONSTANT_ALPHA,[Ed]:i.ONE_MINUS_CONSTANT_ALPHA};function Ie(U,rt,Q,yt,mt,xt,Gt,ae,ft,Xt){if(U===os){m===!0&&(Jt(i.BLEND),m=!1);return}if(m===!1&&(St(i.BLEND),m=!0),U!==cd){if(U!==g||Xt!==A){if((_!==js||C!==js)&&(i.blendEquation(i.FUNC_ADD),_=js,C=js),Xt)switch(U){case $r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case eo:i.blendFunc(i.ONE,i.ONE);break;case jh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:te("WebGLState: Invalid blending: ",U);break}else switch(U){case $r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case eo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jh:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qh:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",U);break}S=null,w=null,y=null,x=null,M.set(0,0,0),I=0,g=U,A=Xt}return}mt=mt||rt,xt=xt||Q,Gt=Gt||yt,(rt!==_||mt!==C)&&(i.blendEquationSeparate(ve[rt],ve[mt]),_=rt,C=mt),(Q!==S||yt!==w||xt!==y||Gt!==x)&&(i.blendFuncSeparate(ie[Q],ie[yt],ie[xt],ie[Gt]),S=Q,w=yt,y=xt,x=Gt),(ae.equals(M)===!1||ft!==I)&&(i.blendColor(ae.r,ae.g,ae.b,ft),M.copy(ae),I=ft),g=U,A=!1}function ze(U,rt){U.side===Je?Jt(i.CULL_FACE):St(i.CULL_FACE);let Q=U.side===vi;rt&&(Q=!Q),mi(Q),U.blending===$r&&U.transparent===!1?Ie(os):Ie(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let yt=U.stencilWrite;o.setTest(yt),yt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),De(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?St(i.SAMPLE_ALPHA_TO_COVERAGE):Jt(i.SAMPLE_ALPHA_TO_COVERAGE)}function mi(U){L!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),L=U)}function Te(U){U!==ad?(St(i.CULL_FACE),U!==k&&(U===$h?i.cullFace(i.BACK):U===od?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Jt(i.CULL_FACE),k=U}function Wi(U){U!==P&&(G&&i.lineWidth(U),P=U)}function De(U,rt,Q){U?(St(i.POLYGON_OFFSET_FILL),(N!==rt||V!==Q)&&(N=rt,V=Q,a.getReversed()&&(rt=-rt,Q=-Q),i.polygonOffset(rt,Q))):Jt(i.POLYGON_OFFSET_FILL)}function _i(U){U?St(i.SCISSOR_TEST):Jt(i.SCISSOR_TEST)}function Mi(U){U===void 0&&(U=i.TEXTURE0+W-1),J!==U&&(i.activeTexture(U),J=U)}function bi(U,rt,Q){Q===void 0&&(J===null?Q=i.TEXTURE0+W-1:Q=J);let yt=nt[Q];yt===void 0&&(yt={type:void 0,texture:void 0},nt[Q]=yt),(yt.type!==U||yt.texture!==rt)&&(J!==Q&&(i.activeTexture(Q),J=Q),i.bindTexture(U,rt||Ht[U]),yt.type=U,yt.texture=rt)}function B(){let U=nt[J];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Pi(){try{i.compressedTexImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function Ee(){try{i.compressedTexImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function Ae(){try{i.texSubImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function wt(){try{i.texSubImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function Ge(){try{i.compressedTexSubImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function $t(){try{i.texStorage2D(...arguments)}catch(U){te("WebGLState:",U)}}function D(){try{i.texStorage3D(...arguments)}catch(U){te("WebGLState:",U)}}function E(){try{i.texImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function q(){try{i.texImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function ct(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function it(U,rt){u[U]!==rt&&(i.pixelStorei(U,rt),u[U]=rt)}function gt(U){j.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),j.copy(U))}function ut(U){pt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),pt.copy(U))}function tt(U,rt){let Q=c.get(rt);Q===void 0&&(Q=new WeakMap,c.set(rt,Q));let yt=Q.get(U);yt===void 0&&(yt=i.getUniformBlockIndex(rt,U.name),i.uniformBlockBinding(rt,yt,yt),Q.set(U,yt))}function st(U,rt,Q){let mt=c.get(rt).get(U);l[mt]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,Q),l[mt]=Q)}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},J=null,nt={},f={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,S=null,w=null,C=null,y=null,x=null,M=new Ct(0,0,0),I=0,A=!1,L=null,k=null,P=null,N=null,V=null,j.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:St,disable:Jt,bindFramebuffer:me,drawBuffers:Yt,useProgram:xe,setBlending:Ie,setMaterial:ze,setFlipSided:mi,setCullFace:Te,setLineWidth:Wi,setPolygonOffset:De,setScissorTest:_i,activeTexture:Mi,bindTexture:bi,unbindTexture:B,compressedTexImage2D:Pi,compressedTexImage3D:Ee,texImage2D:E,texImage3D:q,pixelStorei:it,getParameter:ct,updateUBOMapping:tt,uniformBlockBinding:st,texStorage2D:$t,texStorage3D:D,texSubImage2D:Ae,texSubImage3D:wt,compressedTexSubImage2D:Ge,compressedTexSubImage3D:Wt,scissor:gt,viewport:ut,reset:vt}}function gy(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Vt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(D=>p.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,E){return m?new OffscreenCanvas(D,E):Pa("canvas")}function _(D,E,q){let ct=1,it=$t(D);if((it.width>q||it.height>q)&&(ct=q/Math.max(it.width,it.height)),ct<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let gt=Math.floor(ct*it.width),ut=Math.floor(ct*it.height);f===void 0&&(f=g(gt,ut));let tt=E?g(gt,ut):f;return tt.width=gt,tt.height=ut,tt.getContext("2d").drawImage(D,0,0,gt,ut),Zt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+gt+"x"+ut+")."),tt}else return"data"in D&&Zt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),D;return D}function S(D){return D.generateMipmaps}function w(D){i.generateMipmap(D)}function C(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(D,E,q,ct,it,gt=!1){if(D!==null){if(i[D]!==void 0)return i[D];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ut;ct&&(ut=t.get("EXT_texture_norm16"),ut||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=E;if(E===i.RED&&(q===i.FLOAT&&(tt=i.R32F),q===i.HALF_FLOAT&&(tt=i.R16F),q===i.UNSIGNED_BYTE&&(tt=i.R8),q===i.UNSIGNED_SHORT&&ut&&(tt=ut.R16_EXT),q===i.SHORT&&ut&&(tt=ut.R16_SNORM_EXT)),E===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.R8UI),q===i.UNSIGNED_SHORT&&(tt=i.R16UI),q===i.UNSIGNED_INT&&(tt=i.R32UI),q===i.BYTE&&(tt=i.R8I),q===i.SHORT&&(tt=i.R16I),q===i.INT&&(tt=i.R32I)),E===i.RG&&(q===i.FLOAT&&(tt=i.RG32F),q===i.HALF_FLOAT&&(tt=i.RG16F),q===i.UNSIGNED_BYTE&&(tt=i.RG8),q===i.UNSIGNED_SHORT&&ut&&(tt=ut.RG16_EXT),q===i.SHORT&&ut&&(tt=ut.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RG8UI),q===i.UNSIGNED_SHORT&&(tt=i.RG16UI),q===i.UNSIGNED_INT&&(tt=i.RG32UI),q===i.BYTE&&(tt=i.RG8I),q===i.SHORT&&(tt=i.RG16I),q===i.INT&&(tt=i.RG32I)),E===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),q===i.UNSIGNED_INT&&(tt=i.RGB32UI),q===i.BYTE&&(tt=i.RGB8I),q===i.SHORT&&(tt=i.RGB16I),q===i.INT&&(tt=i.RGB32I)),E===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),q===i.UNSIGNED_INT&&(tt=i.RGBA32UI),q===i.BYTE&&(tt=i.RGBA8I),q===i.SHORT&&(tt=i.RGBA16I),q===i.INT&&(tt=i.RGBA32I)),E===i.RGB&&(q===i.UNSIGNED_SHORT&&ut&&(tt=ut.RGB16_EXT),q===i.SHORT&&ut&&(tt=ut.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),E===i.RGBA){let st=gt?ka:le.getTransfer(it);q===i.FLOAT&&(tt=i.RGBA32F),q===i.HALF_FLOAT&&(tt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(tt=st===ye?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&ut&&(tt=ut.RGBA16_EXT),q===i.SHORT&&ut&&(tt=ut.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(D,E){let q;return D?E===null||E===qi||E===ir?q=i.DEPTH24_STENCIL8:E===hn?q=i.DEPTH32F_STENCIL8:E===Qr&&(q=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===qi||E===ir?q=i.DEPTH_COMPONENT24:E===hn?q=i.DEPTH_COMPONENT32F:E===Qr&&(q=i.DEPTH_COMPONENT16),q}function M(D,E){return S(D)===!0||D.isFramebufferTexture&&D.minFilter!==be&&D.minFilter!==xi?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function I(D){let E=new WeakRef(D);n.get(D).__ref=E,p.add(E),v.register(D,E,E)}function A(D){let E=n.get(D).__ref;E!==void 0&&(p.delete(E),v.unregister(E))}function L(D){P(D.target)}function k(D){N(D.target)}function P(D){D.removeEventListener("dispose",L),A(D),W(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function N(D){D.removeEventListener("dispose",k),A(D),at(D)}function V(){for(let D of p){let E=D.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):P(E))}p.clear(),u.clear()}function W(D){let E=n.get(D);if(E.__webglInit===void 0)return;let q=D.source,ct=d.get(q);if(ct){let it=ct[E.__cacheKey];it.usedTimes--,it.usedTimes===0&&G(D),Object.keys(ct).length===0&&d.delete(q)}n.remove(D)}function G(D){let E=n.get(D);i.deleteTexture(E.__webglTexture);let q=D.source,ct=d.get(q);delete ct[E.__cacheKey],a.memory.textures--}function at(D){let E=n.get(D);E.__depthDisposeCallback&&E.__depthDisposeCallback();let q=D.depthTexture;if(q&&q.renderTarget===D&&P(q),D.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(E.__webglFramebuffer[it]))for(let gt=0;gt<E.__webglFramebuffer[it].length;gt++)i.deleteFramebuffer(E.__webglFramebuffer[it][gt]);else i.deleteFramebuffer(E.__webglFramebuffer[it]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[it])}else{if(Array.isArray(E.__webglFramebuffer))for(let it=0;it<E.__webglFramebuffer.length;it++)i.deleteFramebuffer(E.__webglFramebuffer[it]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let it=0;it<E.__webglColorRenderbuffer.length;it++)E.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[it]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ct=D.textures;for(let it=0,gt=ct.length;it<gt;it++){let ut=n.get(ct[it]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(ct[it])}n.remove(D)}let X=0;function J(){X=0}function nt(){return X}function Mt(D){X=D}function Ut(){let D=X;return D>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,D}function j(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.mipmapsAutoUpdate),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function pt(D,E){let q=n.get(D);if(D.isVideoTexture&&Ge(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&q.__version!==D.version){let ct=D.image;if(ct===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{ze(q,D,E);return}}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+E)}function Et(D,E){let q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){ze(q,D,E);return}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+E)}function Ht(D,E){let q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){ze(q,D,E);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+E)}function St(D,E){let q=n.get(D);if(D.version>0&&q.__version!==D.version){mi(q,D,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+E)}let Jt={[Cl]:i.REPEAT,[In]:i.CLAMP_TO_EDGE,[Il]:i.MIRRORED_REPEAT},me={[be]:i.NEAREST,[Cd]:i.NEAREST_MIPMAP_NEAREST,[er]:i.NEAREST_MIPMAP_LINEAR,[xi]:i.LINEAR,[nc]:i.LINEAR_MIPMAP_NEAREST,[bn]:i.LINEAR_MIPMAP_LINEAR},Yt={[Nd]:i.NEVER,[uu]:i.ALWAYS,[kd]:i.LESS,[cu]:i.LEQUAL,[Pd]:i.EQUAL,[hu]:i.GEQUAL,[Ud]:i.GREATER,[Fd]:i.NOTEQUAL};function xe(D,E){if(E.type===hn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===xi||E.magFilter===nc||E.magFilter===er||E.magFilter===bn||E.minFilter===xi||E.minFilter===nc||E.minFilter===er||E.minFilter===bn)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,Jt[E.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Jt[E.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Jt[E.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,me[E.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,me[E.minFilter]),E.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Yt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===be||E.minFilter!==er&&E.minFilter!==bn||E.type===hn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ve(D,E){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",L),I(E));let ct=E.source,it=d.get(ct);it===void 0&&(it={},d.set(ct,it));let gt=j(E);if(gt!==D.__cacheKey){it[gt]===void 0&&(it[gt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),it[gt].usedTimes++;let ut=it[D.__cacheKey];ut!==void 0&&(it[D.__cacheKey].usedTimes--,ut.usedTimes===0&&G(E)),D.__cacheKey=gt,D.__webglTexture=it[gt].texture}return q}function ie(D,E,q){return Math.floor(Math.floor(D/q)/E)}function Ie(D,E,q,ct){let gt=D.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,q,ct,E.data);else{gt.sort((U,rt)=>U.start-rt.start);let ut=0;for(let U=1;U<gt.length;U++){let rt=gt[ut],Q=gt[U],yt=rt.start+rt.count,mt=ie(Q.start,E.width,4),xt=ie(rt.start,E.width,4);Q.start<=yt+1&&mt===xt&&ie(Q.start+Q.count-1,E.width,4)===mt?rt.count=Math.max(rt.count,Q.start+Q.count-rt.start):(++ut,gt[ut]=Q)}gt.length=ut+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let U=0,rt=gt.length;U<rt;U++){let Q=gt[U],yt=Math.floor(Q.start/4),mt=Math.ceil(Q.count/4),xt=yt%E.width,Gt=Math.floor(yt/E.width),ae=mt,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Gt),e.texSubImage2D(i.TEXTURE_2D,0,xt,Gt,ae,ft,q,ct,E.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function ze(D,E,q){let ct=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ct=i.TEXTURE_3D);let it=ve(D,E),gt=E.source;e.bindTexture(ct,D.__webglTexture,i.TEXTURE0+q);let ut=n.get(gt);if(gt.version!==ut.__version||it===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ft=le.getPrimaries(le.workingColorSpace),Xt=E.colorSpace===Sn?null:le.getPrimaries(E.colorSpace),se=E.colorSpace===Sn||ft===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let st=_(E.image,!1,s.maxTextureSize);st=Wt(E,st);let vt=r.convert(E.format,E.colorSpace),U=r.convert(E.type),rt=y(E.internalFormat,vt,U,E.normalized,E.colorSpace,E.isVideoTexture);xe(ct,E);let Q,yt=E.mipmaps,mt=E.isVideoTexture!==!0,xt=ut.__version===void 0||it===!0,Gt=gt.dataReady,ae=M(E,st);if(E.isDepthTexture)rt=x(E.format===ls,E.type),xt&&(mt?e.texStorage2D(i.TEXTURE_2D,1,rt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,rt,st.width,st.height,0,vt,U,null));else if(E.isDataTexture)if(yt.length>0){mt&&xt&&e.texStorage2D(i.TEXTURE_2D,ae,rt,yt[0].width,yt[0].height);for(let ft=0,Xt=yt.length;ft<Xt;ft++)Q=yt[ft],mt?Gt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Q.width,Q.height,vt,U,Q.data):e.texImage2D(i.TEXTURE_2D,ft,rt,Q.width,Q.height,0,vt,U,Q.data);E.generateMipmaps=!1}else mt?(xt&&e.texStorage2D(i.TEXTURE_2D,ae,rt,st.width,st.height),Gt&&Ie(E,st,vt,U)):e.texImage2D(i.TEXTURE_2D,0,rt,st.width,st.height,0,vt,U,st.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){mt&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,rt,yt[0].width,yt[0].height,st.depth);for(let ft=0,Xt=yt.length;ft<Xt;ft++)if(Q=yt[ft],E.format!==tn)if(vt!==null)if(mt){if(Gt)if(E.layerUpdates.size>0){let se=Mu(Q.width,Q.height,E.format,E.type);for(let At of E.layerUpdates){let Me=Q.data.subarray(At*se/Q.data.BYTES_PER_ELEMENT,(At+1)*se/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,At,Q.width,Q.height,1,vt,Me)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,Q.width,Q.height,st.depth,vt,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,rt,Q.width,Q.height,st.depth,0,Q.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?Gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,Q.width,Q.height,st.depth,vt,U,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,rt,Q.width,Q.height,st.depth,0,vt,U,Q.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{mt&&xt&&e.texStorage2D(i.TEXTURE_2D,ae,rt,yt[0].width,yt[0].height);for(let ft=0,Xt=yt.length;ft<Xt;ft++)Q=yt[ft],E.format!==tn?vt!==null?mt?Gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,Q.width,Q.height,vt,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,rt,Q.width,Q.height,0,Q.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?Gt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Q.width,Q.height,vt,U,Q.data):e.texImage2D(i.TEXTURE_2D,ft,rt,Q.width,Q.height,0,vt,U,Q.data)}else if(E.isDataArrayTexture)if(mt){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,rt,st.width,st.height,st.depth),Gt)if(E.layerUpdates.size>0){let ft=Mu(st.width,st.height,E.format,E.type);for(let Xt of E.layerUpdates){let se=st.data.subarray(Xt*ft/st.data.BYTES_PER_ELEMENT,(Xt+1)*ft/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,st.width,st.height,1,vt,U,se)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,vt,U,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,rt,st.width,st.height,st.depth,0,vt,U,st.data);else if(E.isData3DTexture)mt?(xt&&e.texStorage3D(i.TEXTURE_3D,ae,rt,st.width,st.height,st.depth),Gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,vt,U,st.data)):e.texImage3D(i.TEXTURE_3D,0,rt,st.width,st.height,st.depth,0,vt,U,st.data);else if(E.isFramebufferTexture){if(xt)if(mt)e.texStorage2D(i.TEXTURE_2D,ae,rt,st.width,st.height);else{let ft=st.width,Xt=st.height;for(let se=0;se<ae;se++)e.texImage2D(i.TEXTURE_2D,se,rt,ft,Xt,0,vt,U,null),ft>>=1,Xt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let ft=i.canvas;if(ft.hasAttribute("layoutsubtree")||ft.setAttribute("layoutsubtree","true"),st.parentNode!==ft){ft.appendChild(st),u.add(E),ft.onpaint=Xt=>{let se=Xt.changedElements;for(let At of u)se.includes(At.image)&&(At.needsUpdate=!0)},ft.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,st);else{let se=i.RGBA,At=i.RGBA,Me=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,se,At,Me,st)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(yt.length>0){if(mt&&xt){let ft=$t(yt[0]);e.texStorage2D(i.TEXTURE_2D,ae,rt,ft.width,ft.height)}for(let ft=0,Xt=yt.length;ft<Xt;ft++)Q=yt[ft],mt?Gt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,vt,U,Q):e.texImage2D(i.TEXTURE_2D,ft,rt,vt,U,Q);E.generateMipmaps=!1}else if(mt){if(xt){let ft=$t(st);e.texStorage2D(i.TEXTURE_2D,ae,rt,ft.width,ft.height)}Gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,U,st)}else e.texImage2D(i.TEXTURE_2D,0,rt,vt,U,st);S(E)&&E.mipmapsAutoUpdate===!0&&w(ct),ut.__version=gt.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function mi(D,E,q){if(E.image.length!==6)return;let ct=ve(D,E),it=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+q);let gt=n.get(it);if(it.version!==gt.__version||ct===!0){e.activeTexture(i.TEXTURE0+q);let ut=le.getPrimaries(le.workingColorSpace),tt=E.colorSpace===Sn?null:le.getPrimaries(E.colorSpace),st=E.colorSpace===Sn||ut===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let vt=E.isCompressedTexture||E.image[0].isCompressedTexture,U=E.image[0]&&E.image[0].isDataTexture,rt=[];for(let At=0;At<6;At++)!vt&&!U?rt[At]=_(E.image[At],!0,s.maxCubemapSize):rt[At]=U?E.image[At].image:E.image[At],rt[At]=Wt(E,rt[At]);let Q=rt[0],yt=r.convert(E.format,E.colorSpace),mt=r.convert(E.type),xt=y(E.internalFormat,yt,mt,E.normalized,E.colorSpace),Gt=E.isVideoTexture!==!0,ae=gt.__version===void 0||ct===!0,ft=it.dataReady,Xt=M(E,Q);xe(i.TEXTURE_CUBE_MAP,E);let se;if(E.isDepthTexture){if(xt=x(E.format===ls,E.type),ae)if(Gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,xt,Q.width,Q.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,xt,Q.width,Q.height,0,yt,mt,null)}else if(vt){Gt&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,xt,Q.width,Q.height);for(let At=0;At<6;At++){se=rt[At].mipmaps;for(let Me=0;Me<se.length;Me++){let ai=se[Me];E.format!==tn?yt!==null?Gt?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Me,0,0,ai.width,ai.height,yt,ai.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Me,xt,ai.width,ai.height,0,ai.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Me,0,0,ai.width,ai.height,yt,mt,ai.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Me,xt,ai.width,ai.height,0,yt,mt,ai.data)}}}else{if(se=E.mipmaps,Gt&&ae){se.length>0&&Xt++;let At=$t(rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,xt,At.width,At.height)}for(let At=0;At<6;At++)if(U){Gt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,rt[At].width,rt[At].height,yt,mt,rt[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,xt,rt[At].width,rt[At].height,0,yt,mt,rt[At].data);for(let Me=0;Me<se.length;Me++){let ps=se[Me].image[At].image;Gt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Me+1,0,0,ps.width,ps.height,yt,mt,ps.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Me+1,xt,ps.width,ps.height,0,yt,mt,ps.data)}}else{Gt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,yt,mt,rt[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,xt,yt,mt,rt[At]);for(let Me=0;Me<se.length;Me++){let ai=se[Me];Gt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Me+1,0,0,yt,mt,ai.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Me+1,xt,yt,mt,ai.image[At])}}}S(E)&&E.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),gt.__version=it.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function Te(D,E,q,ct,it,gt){let ut=r.convert(q.format,q.colorSpace),tt=r.convert(q.type),st=y(q.internalFormat,ut,tt,q.normalized,q.colorSpace),vt=n.get(E),U=n.get(q);if(U.__renderTarget=E,!vt.__hasExternalTextures){let rt=Math.max(1,E.width>>gt),Q=Math.max(1,E.height>>gt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,gt,st,rt,Q,E.depth,0,ut,tt,null):e.texImage2D(it,gt,st,rt,Q,0,ut,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),wt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,it,U.__webglTexture,0,Ae(E)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,it,U.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wi(D,E,q){if(i.bindRenderbuffer(i.RENDERBUFFER,D),E.depthBuffer){let ct=E.depthTexture,it=ct&&ct.isDepthTexture?ct.type:null,gt=x(E.stencilBuffer,it),ut=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;wt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(E),gt,E.width,E.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(E),gt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,gt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,D)}else{let ct=E.textures;for(let it=0;it<ct.length;it++){let gt=ct[it],ut=r.convert(gt.format,gt.colorSpace),tt=r.convert(gt.type),st=y(gt.internalFormat,ut,tt,gt.normalized,gt.colorSpace);wt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(E),st,E.width,E.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(E),st,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,st,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(D,E,q){let ct=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(E.depthTexture);it.__renderTarget=E;let gt=ct?E.depthTexture.image[0]:E.depthTexture.image;(!it.__webglTexture||gt.width!==E.width||gt.height!==E.height)&&(gt.width=E.width,gt.height=E.height,E.depthTexture.needsUpdate=!0),ct?St(E.depthTexture,0):pt(E.depthTexture,0);let ut=it.__webglTexture,tt=Ae(E),st=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,vt=E.depthTexture.format===ls?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===is)wt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,st,ut,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,vt,st,ut,0);else if(E.depthTexture.format===ls)wt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,st,ut,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,vt,st,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _i(D){let E=n.get(D),q=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let ct=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ct){let it=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ct.removeEventListener("dispose",it)};ct.addEventListener("dispose",it),E.__depthDisposeCallback=it}E.__boundDepthTexture=ct}if(D.depthTexture&&!E.__autoAllocateDepthBuffer)if(q)for(let ct=0;ct<6;ct++)De(E.__webglFramebuffer[ct],D,ct);else D.texture.mipmaps.length>0?De(E.__webglFramebuffer[0],D,0):De(E.__webglFramebuffer,D,0);else if(q){E.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ct]),E.__webglDepthbuffer[ct]===void 0)E.__webglDepthbuffer[ct]=i.createRenderbuffer(),Wi(E.__webglDepthbuffer[ct],D,!1);else{let it=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=E.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,gt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Wi(E.__webglDepthbuffer,D,!1);else{let it=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mi(D,E,q){let ct=n.get(D);E!==void 0&&Te(ct.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&_i(D)}function bi(D){let E=D.texture,q=n.get(D),ct=n.get(E);D.addEventListener("dispose",k),I(D);let it=D.textures,gt=D.isWebGLCubeRenderTarget===!0,ut=it.length>1;if(ut||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=E.version,a.memory.textures++),gt){q.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(E.mipmaps.length>0){q.__webglFramebuffer[tt]=[];for(let st=0;st<E.mipmaps.length;st++)q.__webglFramebuffer[tt][st]=i.createFramebuffer()}else q.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(E.mipmaps.length>0){q.__webglFramebuffer=[];for(let tt=0;tt<E.mipmaps.length;tt++)q.__webglFramebuffer[tt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(ut)for(let tt=0,st=it.length;tt<st;tt++){let vt=n.get(it[tt]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&wt(D)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let tt=0;tt<it.length;tt++){let st=it[tt];q.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[tt]);let vt=r.convert(st.format,st.colorSpace),U=r.convert(st.type),rt=y(st.internalFormat,vt,U,st.normalized,st.colorSpace,D.isXRRenderTarget===!0),Q=Ae(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,rt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,q.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Wi(q.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),xe(i.TEXTURE_CUBE_MAP,E);for(let tt=0;tt<6;tt++)if(E.mipmaps.length>0)for(let st=0;st<E.mipmaps.length;st++)Te(q.__webglFramebuffer[tt][st],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,st);else Te(q.__webglFramebuffer[tt],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);S(E)?w(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let tt=0,st=it.length;tt<st;tt++){let vt=it[tt],U=n.get(vt),rt=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(rt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,U.__webglTexture),xe(rt,vt),Te(q.__webglFramebuffer,D,vt,i.COLOR_ATTACHMENT0+tt,rt,0),S(vt)&&w(rt)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(tt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,ct.__webglTexture),xe(tt,E),E.mipmaps.length>0)for(let st=0;st<E.mipmaps.length;st++)Te(q.__webglFramebuffer[st],D,E,i.COLOR_ATTACHMENT0,tt,st);else Te(q.__webglFramebuffer,D,E,i.COLOR_ATTACHMENT0,tt,0);S(E)?w(tt):E.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&_i(D)}function B(D){let E=D.textures;for(let q=0,ct=E.length;q<ct;q++){let it=E[q];if(S(it)&&it.mipmapsAutoUpdate===!0){let gt=C(D),ut=n.get(it).__webglTexture;e.bindTexture(gt,ut),w(gt),e.unbindTexture()}}}let Pi=[];function Ee(D){if(D.samples>0){if(wt(D)===!1){let E=D.textures,q=D.width,ct=D.height,it=i.COLOR_BUFFER_BIT,gt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(D),tt=E.length>1;if(tt)for(let vt=0;vt<E.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let vt=0;vt<E.length;vt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[vt]);let U=n.get(E[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,q,ct,0,0,q,ct,it,i.NEAREST),l===!0&&(Pi.length=0,Pi.push(i.COLOR_ATTACHMENT0+vt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Pi.push(gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pi))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let vt=0;vt<E.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,ut.__webglColorRenderbuffer[vt]);let U=n.get(E[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let E=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Ae(D){return Math.min(s.maxSamples,D.samples)}function wt(D){let E=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ge(D){let E=a.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function Wt(D,E){let q=D.colorSpace,ct=D.format,it=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==Na&&q!==Sn&&(le.getTransfer(q)===ye?(ct!==tn||it!==Ri)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",q)),E}function $t(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Ut,this.resetTextureUnits=J,this.getTextureUnits=nt,this.setTextureUnits=Mt,this.setTexture2D=pt,this.setTexture2DArray=Et,this.setTexture3D=Ht,this.setTextureCube=St,this.rebindTextures=Mi,this.setupRenderTarget=bi,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=_i,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=wt,this.dispose=V}function xy(i,t){function e(n,s=Sn){let r,a=le.getTransfer(s);if(n===Ri)return i.UNSIGNED_BYTE;if(n===rc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ac)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ru)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===au)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nu)return i.BYTE;if(n===su)return i.SHORT;if(n===Qr)return i.UNSIGNED_SHORT;if(n===sc)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===hn)return i.FLOAT;if(n===je)return i.HALF_FLOAT;if(n===ou)return i.ALPHA;if(n===lu)return i.RGB;if(n===tn)return i.RGBA;if(n===is)return i.DEPTH_COMPONENT;if(n===ls)return i.DEPTH_STENCIL;if(n===oc)return i.RED;if(n===lc)return i.RED_INTEGER;if(n===Rs)return i.RG;if(n===cc)return i.RG_INTEGER;if(n===hc)return i.RGBA_INTEGER;if(n===lo||n===co||n===ho||n===uo)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uc||n===fc||n===dc||n===pc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mc||n===gc||n===xc||n===vc||n===yc||n===fo||n===_c)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===mc||n===gc)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===vc)return r.COMPRESSED_R11_EAC;if(n===yc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fo)return r.COMPRESSED_RG11_EAC;if(n===_c)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Mc||n===bc||n===Sc||n===wc||n===Tc||n===Ec||n===Ac||n===Rc||n===Cc||n===Ic||n===Lc||n===Dc||n===Nc||n===kc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ec)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ac)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ic)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pc||n===Uc||n===Fc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Pc)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oc||n===zc||n===po||n===Bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var vy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yy=`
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

}`,Iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ya(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new qe({vertexShader:vy,fragmentShader:yy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new Ss(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lu=class extends Ln{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new Iu,g={},_=e.getContextAttributes(),S=null,w=null,C=[],y=[],x=new Vt,M=null,I=null,A=new Oi;A.viewport=new Ue;let L=new Oi;L.viewport=new Ue;let k=[A,L],P=new Ql,N=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let pt=C[j];return pt===void 0&&(pt=new qr,C[j]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(j){let pt=C[j];return pt===void 0&&(pt=new qr,C[j]=pt),pt.getGripSpace()},this.getHand=function(j){let pt=C[j];return pt===void 0&&(pt=new qr,C[j]=pt),pt.getHandSpace()};function W(j){let pt=y.indexOf(j.inputSource);if(pt===-1)return;let Et=C[pt];Et!==void 0&&(Et.update(j.inputSource,j.frame,c||a),Et.dispatchEvent({type:j.type,data:j.inputSource}))}function G(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",at);for(let j=0;j<C.length;j++){let pt=y[j];pt!==null&&(y[j]=null,C[j].disconnect(pt))}N=null,V=null,m.reset();for(let j in g)delete g[j];if(t.setRenderTarget(S),d=null,f=null,u=null,s=null,w=null,Ut.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),I!==null){let j=I.camera;j.fov=I.fov,j.zoom=I.zoom,j.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",G),s.addEventListener("inputsourceschange",at),_.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Ht=null,St=null;_.depth&&(St=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=_.stencil?ls:is,Ht=_.stencil?ir:qi);let Jt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Jt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new He(f.textureWidth,f.textureHeight,{format:tn,type:Ri,depthTexture:new cn(f.textureWidth,f.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Et={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new He(d.framebufferWidth,d.framebufferHeight,{format:tn,type:Ri,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ut.setContext(s),Ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function at(j){for(let pt=0;pt<j.removed.length;pt++){let Et=j.removed[pt],Ht=y.indexOf(Et);Ht>=0&&(y[Ht]=null,C[Ht].disconnect(Et))}for(let pt=0;pt<j.added.length;pt++){let Et=j.added[pt],Ht=y.indexOf(Et);if(Ht===-1){for(let Jt=0;Jt<C.length;Jt++)if(Jt>=y.length){y.push(Et),Ht=Jt;break}else if(y[Jt]===null){y[Jt]=Et,Ht=Jt;break}if(Ht===-1)break}let St=C[Ht];St&&St.connect(Et)}}function X(j,pt){pt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(pt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let pt=j.near,Et=j.far;m.texture!==null&&(m.depthNear>0&&(pt=m.depthNear),m.depthFar>0&&(Et=m.depthFar)),P.near=L.near=A.near=pt,P.far=L.far=A.far=Et,(N!==P.near||V!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,V=P.far),P.layers.mask=j.layers.mask|6,A.layers.mask=P.layers.mask&-5,L.layers.mask=P.layers.mask&-3;let Ht=j.parent,St=P.cameras;X(P,Ht);for(let Jt=0;Jt<St.length;Jt++)X(St[Jt],Ht);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&j.isPerspectiveCamera&&(I={camera:j,fov:j.fov,zoom:j.zoom}),J(j,P,Ht)};function J(j,pt,Et){Et===null?j.matrix.copy(pt.matrixWorld):(j.matrix.copy(Et.matrixWorld),j.matrix.invert(),j.matrix.multiply(pt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(pt.projectionMatrix),j.projectionMatrixInverse.copy(pt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Wr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(j){return g[j]};let nt=null;function Mt(j,pt){if(h=pt.getViewerPose(c||a),p=pt,h!==null){let Et=h.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let Ht=!1;Et.length!==P.cameras.length&&(P.cameras.length=0,Ht=!0);for(let Yt=0;Yt<Et.length;Yt++){let xe=Et[Yt],ve=null;if(d!==null)ve=d.getViewport(xe);else{let Ie=u.getViewSubImage(f,xe);ve=Ie.viewport,Yt===0&&(t.setRenderTargetTextures(w,Ie.colorTexture,Ie.depthStencilTexture),t.setRenderTarget(w))}let ie=k[Yt];ie===void 0&&(ie=new Oi,ie.layers.enable(Yt),ie.viewport=new Ue,k[Yt]=ie),ie.matrix.fromArray(xe.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(xe.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(ve.x,ve.y,ve.width,ve.height),Yt===0&&(P.matrix.copy(ie.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ht===!0&&P.cameras.push(ie)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Yt=u.getDepthInformation(Et[0]);Yt&&Yt.isValid&&Yt.texture&&m.init(Yt,s.renderState)}if(St&&St.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Yt=0;Yt<Et.length;Yt++){let xe=Et[Yt].camera;if(xe){let ve=g[xe];ve||(ve=new Ya,g[xe]=ve);let ie=u.getCameraImage(xe);ve.sourceTexture=ie}}}}for(let Et=0;Et<C.length;Et++){let Ht=y[Et],St=C[Et];Ht!==null&&St!==void 0&&St.update(Ht,pt,c||a)}nt&&nt(j,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),p=null}let Ut=new dp;Ut.setAnimationLoop(Mt),this.setAnimationLoop=function(j){nt=j},this.dispose=function(){}}},_y=new pe,Sp=new ee;Sp.set(-1,0,0,0,1,0,0,0,1);function My(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,vu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,S,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,w)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===vi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===vi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),S=_.envMap,w=_.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(_y.makeRotationFromEuler(w)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Sp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===vi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function by(i,t,e,n){let s={},r={};function a(_,S){let w=S.program;n.uniformBlockBinding(_,w,s[_.id])}function o(_,S){let w=s[_.id];w===void 0&&(p(_),w=l(_),s[_.id]=w,_.addEventListener("dispose",m));let C=S.program;n.updateUBOMapping(_,C);let y=t.render.frame;r[_.id]!==y&&(c(_),r[_.id]=y)}function l(_){let S=i.createBuffer(),w=_.__size,C=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,w,C),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(_){let S=s[_.id],w=_.uniforms,C=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let y=0,x=w.length;y<x;y++){let M=w[y];if(Array.isArray(M))for(let I=0,A=M.length;I<A;I++)h(M[I],y,I,C);else h(M,y,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,S,w,C){if(f(_,S,w,C)===!0){let y=_.__offset,x=_.value;if(Array.isArray(x)){let M=0;for(let I=0;I<x.length;I++){let A=x[I],L=v(A,!0);u(A,_.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,_.__data)}}function u(_,S,w){typeof _=="number"||typeof _=="boolean"?S[w]=_:_.isMatrix3?(S[w]=_.elements[0],S[w+1]=_.elements[1],S[w+2]=_.elements[2],S[w+3]=0,S[w+4]=_.elements[3],S[w+5]=_.elements[4],S[w+6]=_.elements[5],S[w+7]=0,S[w+8]=_.elements[6],S[w+9]=_.elements[7],S[w+10]=_.elements[8],S[w+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-w),w):_.toArray(S,w)}function f(_,S,w,C){let y=_.value,x=S+"_"+w;if(Array.isArray(y)){C[x]===void 0&&(C[x]=[]);let M=C[x],I=!1;for(let A=0;A<y.length;A++)d(y[A],M,A)===!0&&(I=!0);return I}return d(y,C,x)}function d(_,S,w){if(S[w]===void 0)return typeof _=="number"||typeof _=="boolean"?S[w]=_:ArrayBuffer.isView(_)?S[w]=_.slice():S[w]=_.clone(),!0;{let C=S[w];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return S[w]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(C.equals(_)===!1)return C.copy(_),!0}}return!1}function p(_){let S=_.uniforms,w=0,C=16;for(let x=0,M=S.length;x<M;x++){let I=Array.isArray(S[x])?S[x]:[S[x]];for(let A=0,L=I.length;A<L;A++){let k=I[A],P=Array.isArray(k.value)?k.value:[k.value],N=Array.isArray(S[x])||Array.isArray(k.value),V=w;for(let G=0,at=P.length;G<at;G++){let X=P[G],J=v(X,N),nt=w%C,Mt=nt%J.boundary,Ut=nt+Mt;w+=Mt,Ut!==0&&C-Ut<J.storage&&(w+=C-Ut),G===0&&(V=w),w+=J.storage}let W=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new W((w-V)/Float32Array.BYTES_PER_ELEMENT),k.__offset=V}}let y=w%C;return y>0&&(w+=C-y),_.__size=w,_.__cache={},this}function v(_,S){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=16,w.storage=48):_.isMatrix4?(w.boundary=16,w.storage=64):_.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(_){let S=_.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var Sy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Un=null;function wy(){return Un===null&&(Un=new Wa(Sy,16,16,Rs,je),Un.name="DFG_LUT",Un.minFilter=xi,Un.magFilter=xi,Un.wrapS=In,Un.wrapT=In,Un.generateMipmaps=!1,Un.needsUpdate=!0),Un}var qc=class{constructor(t={}){let{canvas:e=Od(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Ri}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=d,m=new Set([hc,cc,lc]),g=new Set([Ri,qi,Qr,ir,rc,ac]),_=new Uint32Array(4),S=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},C=null,y=null,x=[],M=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,k=null,P=null,N=null,V=null;this._outputColorSpace=We;let W=0,G=0,at=null,X=-1,J=null,nt=new Ue,Mt=new Ue,Ut=null,j=new Ct(0),pt=0,Et=e.width,Ht=e.height,St=1,Jt=null,me=null,Yt=new Ue(0,0,Et,Ht),xe=new Ue(0,0,Et,Ht),ve=!1,ie=new Ms,Ie=new Ul,ze=!1,mi=!1,Te=new pe,Wi=new H,De=new Ue,_i={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mi=!1;function bi(){return at===null?St:1}let B=n;function Pi(R,O){return e.getContext(R,O)}let Ee,Ae,wt,Ge,Wt,$t,D,E,q,ct,it,gt,ut,tt,st,vt,U,rt,Q,yt,mt,xt,Gt;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",se,!1),e.addEventListener("webglcontextcreationerror",At,!1),B===null){let O="webgl2";if(B=Pi(O,R),B===null)throw Pi(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(R){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",At,!1),te("WebGLRenderer: "+R.message),R}function ae(){Ee=new k1(B),Ee.init(),mt=new xy(B,Ee),Ae=new S1(B,Ee,t,mt),wt=new my(B,Ee),Ae.reversedDepthBuffer&&f&&wt.buffers.depth.setReversed(!0),P=B.createFramebuffer(),N=B.createFramebuffer(),V=B.createFramebuffer(),Ge=new F1(B),Wt=new ey,$t=new gy(B,Ee,wt,Wt,Ae,mt,Ge),D=new N1(A),E=new zm(B),xt=new M1(B,E),q=new P1(B,E,Ge,xt),ct=new z1(B,q,E,xt,Ge),rt=new O1(B,Ae,$t),st=new w1(Wt),it=new ty(A,D,Ee,Ae,xt,st),gt=new My(A,Wt),ut=new ny,tt=new cy(Ee),U=new _1(A,D,wt,ct,p,l),vt=new py(A,ct,Ae),Gt=new by(B,Ge,Ae,wt),Q=new b1(B,Ee,Ge),yt=new U1(B,Ee,Ge),Ge.programs=it.programs,A.capabilities=Ae,A.extensions=Ee,A.properties=Wt,A.renderLists=ut,A.shadowMap=vt,A.state=wt,A.info=Ge}v!==Ri&&(I=new H1(v,e.width,e.height,o,s,r));let ft=new Lu(A,B);this.xr=ft,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=Ee.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ee.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(R){R!==void 0&&(St=R,this.setSize(Et,Ht,!1))},this.getSize=function(R){return R.set(Et,Ht)},this.setSize=function(R,O,$=!0){if(ft.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=R,Ht=O,e.width=Math.floor(R*St),e.height=Math.floor(O*St),$===!0&&(e.style.width=R+"px",e.style.height=O+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(Et*St,Ht*St).floor()},this.setDrawingBufferSize=function(R,O,$){Et=R,Ht=O,St=$,e.width=Math.floor(R*$),e.height=Math.floor(O*$),this.setViewport(0,0,R,O)},this.setEffects=function(R){if(v===Ri){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let O=0;O<R.length;O++)if(R[O].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(nt)},this.getViewport=function(R){return R.copy(Yt)},this.setViewport=function(R,O,$,K){R.isVector4?Yt.set(R.x,R.y,R.z,R.w):Yt.set(R,O,$,K),wt.viewport(nt.copy(Yt).multiplyScalar(bi()).round())},this.getScissor=function(R){return R.copy(xe)},this.setScissor=function(R,O,$,K){R.isVector4?xe.set(R.x,R.y,R.z,R.w):xe.set(R,O,$,K),wt.scissor(Mt.copy(xe).multiplyScalar(bi()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(R){wt.setScissorTest(ve=R)},this.setOpaqueSort=function(R){Jt=R},this.setTransparentSort=function(R){me=R},this.getClearColor=function(R){return R.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(R=!0,O=!0,$=!0){let K=0;if(R){let Y=!1;if(at!==null){let Tt=at.texture.format;Y=m.has(Tt)}if(Y){let Tt=at.texture.type,Dt=g.has(Tt),bt=U.getClearColor(),It=U.getClearAlpha(),zt=bt.r,ne=bt.g,ue=bt.b;Dt?(_[0]=zt,_[1]=ne,_[2]=ue,_[3]=It,B.clearBufferuiv(B.COLOR,0,_)):(S[0]=zt,S[1]=ne,S[2]=ue,S[3]=It,B.clearBufferiv(B.COLOR,0,S))}else K|=B.COLOR_BUFFER_BIT}O&&(K|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(K|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&B.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),k=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",At,!1),U.dispose(),ut.dispose(),tt.dispose(),$t.dispose(),Wt.dispose(),D.dispose(),ct.dispose(),q.dispose(),xt.dispose(),Gt.dispose(),it.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",xf),ft.removeEventListener("sessionend",vf),Bs.stop()};function Xt(R){R.preventDefault(),Ua("WebGLRenderer: Context Lost."),L=!0}function se(){Ua("WebGLRenderer: Context Restored."),L=!1;let R=Ge.autoReset,O=vt.enabled,$=vt.autoUpdate,K=vt.needsUpdate,Y=vt.type;ae(),Ge.autoReset=R,vt.enabled=O,vt.autoUpdate=$,vt.needsUpdate=K,vt.type=Y}function At(R){te("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Me(R){let O=R.target;O.removeEventListener("dispose",Me),ai(O)}function ai(R){ps(R),Wt.remove(R)}function ps(R){let O=Wt.get(R).programs;O!==void 0&&(O.forEach(function($){it.releaseProgram($)}),R.isShaderMaterial&&it.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,$,K,Y,Tt){O===null&&(O=_i);let Dt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,bt=O0(R,O,$,K,Y);wt.setMaterial(K,Dt);let It=$.index,zt=1;if(K.wireframe===!0){if(It=q.getWireframeAttribute($),It===void 0)return;zt=2}let ne=$.drawRange,ue=$.attributes.position,kt=ne.start*zt,fe=(ne.start+ne.count)*zt;Tt!==null&&(kt=Math.max(kt,Tt.start*zt),fe=Math.min(fe,(Tt.start+Tt.count)*zt)),It!==null?(kt=Math.max(kt,0),fe=Math.min(fe,It.count)):ue!=null&&(kt=Math.max(kt,0),fe=Math.min(fe,ue.count));let Ye=fe-kt;if(Ye<0||Ye===1/0)return;xt.setup(Y,K,bt,$,It);let Le,Re=Q;if(It!==null&&(Le=E.get(It),Re=yt,Re.setIndex(Le)),Y.isMesh)K.wireframe===!0?(wt.setLineWidth(K.wireframeLinewidth*bi()),Re.setMode(B.LINES)):Re.setMode(B.TRIANGLES);else if(Y.isLine){let Si=K.linewidth;Si===void 0&&(Si=1),wt.setLineWidth(Si*bi()),Y.isLineSegments?Re.setMode(B.LINES):Y.isLineLoop?Re.setMode(B.LINE_LOOP):Re.setMode(B.LINE_STRIP)}else Y.isPoints?Re.setMode(B.POINTS):Y.isSprite&&Re.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))Re.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Si=Y._multiDrawStarts,Pt=Y._multiDrawCounts,Ui=Y._multiDrawCount,_e=It?E.get(It).bytesPerElement:1,Hs=Wt.get(K).currentProgram.getUniforms();for(let wi=0;wi<Ui;wi++)Hs.setValue(B,"_gl_DrawID",wi),Re.render(Si[wi]/_e,Pt[wi])}else if(Y.isInstancedMesh)Re.renderInstances(kt,Ye,Y.count);else if($.isInstancedBufferGeometry){let Si=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Pt=Math.min($.instanceCount,Si);Re.renderInstances(kt,Ye,Pt)}else Re.render(kt,Ye)};function gf(R,O,$,K){k!==null&&R.isNodeMaterial&&k.setObject(K,R),ze===!0&&st.setState(R,$,!1),R.transparent===!0&&R.side===Je&&R.forceSinglePass===!1?(R.side=vi,R.needsUpdate=!0,ya(R,O,K),R.side=As,R.needsUpdate=!0,ya(R,O,K),R.side=Je):ya(R,O,K)}this.compile=function(R,O,$=null){$===null&&($=R),k!==null&&k.renderStart(R,O,$),y=tt.get($),y.init(O),M.push(y),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(y.pushLight(Y),Y.castShadow&&y.pushShadow(Y))}),R!==$&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(y.pushLight(Y),Y.castShadow&&y.pushShadow(Y))}),y.setupLights(),k!==null&&k.updateLights(y.state.lightsArray),mi=this.localClippingEnabled,ze=st.init(this.clippingPlanes,mi),ze===!0&&st.setGlobalState(this.clippingPlanes,O),k!==null&&vt.render(y.state.shadowsArray,$,O);let K=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Tt=Y.material;if(Tt)if(Array.isArray(Tt))for(let Dt=0;Dt<Tt.length;Dt++){let bt=Tt[Dt];gf(bt,$,O,Y),K.add(bt)}else gf(Tt,$,O,Y),K.add(Tt)}),y=M.pop(),k!==null&&k.renderEnd(),K},this.compileAsync=function(R,O,$=null){let K=this.compile(R,O,$);return new Promise(Y=>{function Tt(){if(K.forEach(function(Dt){let It=Wt.get(Dt).currentProgram;(It===void 0||It.isReady())&&K.delete(Dt)}),K.size===0){Y(R);return}setTimeout(Tt,10)}Ee.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let yh=null;function U0(R){yh&&yh(R)}function xf(){Bs.stop()}function vf(){Bs.start()}let Bs=new dp;Bs.setAnimationLoop(U0),typeof self<"u"&&Bs.setContext(self),this.setAnimationLoop=function(R){yh=R,ft.setAnimationLoop(R),R===null?Bs.stop():Bs.start()},ft.addEventListener("sessionstart",xf),ft.addEventListener("sessionend",vf),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;k!==null&&k.renderStart(R,O);let $=ft.enabled===!0&&ft.isPresenting===!0,K=I!==null&&(at===null||$)&&I.begin(A,at);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(O),O=ft.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,O,at),y=tt.get(R,M.length),y.init(O),y.state.textureUnits=$t.getTextureUnits(),M.push(y),Te.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Ie.setFromArrayCamera(O):ie.setFromProjectionMatrix(Te,ln,O.reversedDepth),mi=this.localClippingEnabled,ze=st.init(this.clippingPlanes,mi),C=ut.get(R,x.length),C.init(),x.push(C),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Dt=A.xr.getDepthSensingMesh();Dt!==null&&_h(Dt,O,-1/0,A.sortObjects)}_h(R,O,0,A.sortObjects),C.finish(),k!==null&&k.updateLights(y.state.lightsArray),A.sortObjects===!0&&C.sort(Jt,me),Mi=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Mi&&U.addToRenderList(C,R),this.info.autoReset===!0&&this.info.reset(),ze===!0&&st.beginShadows();let Y=y.state.shadowsArray;if(vt.render(Y,R,O),ze===!0&&st.endShadows(),(K&&I.hasRenderPass())===!1){let Dt=C.opaque,bt=C.transmissive;if(y.setupLights(),O.isArrayCamera){let It=O.cameras;if(bt.length>0)for(let zt=0,ne=It.length;zt<ne;zt++){let ue=It[zt];_f(Dt,bt,R,ue)}Mi&&U.render(R);for(let zt=0,ne=It.length;zt<ne;zt++){let ue=It[zt];yf(C,R,ue,ue.viewport)}}else bt.length>0&&_f(Dt,bt,R,O),Mi&&U.render(R),yf(C,R,O)}at!==null&&G===0&&($t.updateMultisampleRenderTarget(at),$t.updateRenderTargetMipmap(at)),K&&I.end(A),R.isScene===!0&&R.onAfterRender(A,R,O),xt.resetDefaultState(),X=-1,J=null,M.pop(),M.length>0?(y=M[M.length-1],$t.setTextureUnits(y.state.textureUnits),ze===!0&&st.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,k!==null&&k.renderEnd()};function _h(R,O,$,K){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){let Dt=O.isArrayCamera?Ie:ie;if(!R.frustumCulled||R.intersectsFrustum(Dt)){K&&De.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Te);let bt=ct.update(R),It=R.material;It.visible&&C.push(R,bt,It,$,De.z,null,O)}}else if(R.isMesh||R.isLine||R.isPoints){let Dt=O.isArrayCamera?Ie:ie;if(!R.frustumCulled||R.intersectsFrustum(Dt)){let bt=ct.update(R),It=R.material;if(K&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),De.copy(R.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),De.copy(bt.boundingSphere.center)),De.applyMatrix4(R.matrixWorld).applyMatrix4(Te)),Array.isArray(It)){let zt=bt.groups;for(let ne=0,ue=zt.length;ne<ue;ne++){let kt=zt[ne],fe=It[kt.materialIndex];fe&&fe.visible&&C.push(R,bt,fe,$,De.z,kt,O)}}else It.visible&&C.push(R,bt,It,$,De.z,null,O)}}}let Tt=R.children;for(let Dt=0,bt=Tt.length;Dt<bt;Dt++)_h(Tt[Dt],O,$,K)}function yf(R,O,$,K){let{opaque:Y,transmissive:Tt,transparent:Dt}=R;y.setupLightsView($),ze===!0&&st.setGlobalState(A.clippingPlanes,$),K&&wt.viewport(nt.copy(K)),Y.length>0&&Go(Y,O,$),Tt.length>0&&Go(Tt,O,$),Dt.length>0&&Go(Dt,O,$),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function _f(R,O,$,K){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[K.id]===void 0){let kt=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[K.id]=new He(1,1,{generateMipmaps:!0,type:kt?je:Ri,minFilter:bn,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let Tt=y.state.transmissionRenderTarget[K.id],Dt=K.viewport||nt;Tt.setSize(Dt.z*A.transmissionResolutionScale,Dt.w*A.transmissionResolutionScale);let bt=A.getRenderTarget(),It=A.getActiveCubeFace(),zt=A.getActiveMipmapLevel();A.setRenderTarget(Tt),A.getClearColor(j),pt=A.getClearAlpha(),pt<1&&A.setClearColor(16777215,.5),A.clear(),Mi&&U.render($);let ne=A.toneMapping;A.toneMapping=Pn;let ue=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),y.setupLightsView(K),ze===!0&&st.setGlobalState(A.clippingPlanes,K),Go(R,$,K),$t.updateMultisampleRenderTarget(Tt),$t.updateRenderTargetMipmap(Tt),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let fe=0,Ye=O.length;fe<Ye;fe++){let Le=O[fe],{object:Re,geometry:Si,material:Pt,group:Ui}=Le;if(Pt.side===Je&&Re.layers.test(K.layers)){let _e=Pt.side;Pt.side=vi,Pt.needsUpdate=!0,Mf(Re,$,K,Si,Pt,Ui),Pt.side=_e,Pt.needsUpdate=!0,kt=!0}}kt===!0&&($t.updateMultisampleRenderTarget(Tt),$t.updateRenderTargetMipmap(Tt))}A.setRenderTarget(bt,It,zt),A.setClearColor(j,pt),ue!==void 0&&(K.viewport=ue),A.toneMapping=ne}function Go(R,O,$){let K=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,Tt=R.length;Y<Tt;Y++){let Dt=R[Y],{object:bt,geometry:It,group:zt}=Dt,ne=Dt.material;ne.allowOverride===!0&&K!==null&&(ne=K),bt.layers.test($.layers)&&Mf(bt,O,$,It,ne,zt)}}function Mf(R,O,$,K,Y,Tt){k!==null&&Y.isNodeMaterial&&k.setObject(R,Y),R.onBeforeRender(A,O,$,K,Y,Tt),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(A,O,$,K,R,Tt),Y.transparent===!0&&Y.side===Je&&Y.forceSinglePass===!1?(Y.side=vi,Y.needsUpdate=!0,A.renderBufferDirect($,O,K,Y,R,Tt),Y.side=As,Y.needsUpdate=!0,A.renderBufferDirect($,O,K,Y,R,Tt),Y.side=Je):A.renderBufferDirect($,O,K,Y,R,Tt),R.onAfterRender(A,O,$,K,Y,Tt)}function bf(R){let O=0;for(let $ of R)$.texture!==null&&O++;return O}function ya(R,O,$){O.isScene!==!0&&(O=_i);let K=Wt.get(R),Y=y.state.lights,Tt=y.state.shadowsArray,Dt=Y.state.version,bt=it.getParameters(R,Y.state,Tt,O,$,y.state.lightProbeGridArray),It=it.getProgramCacheKey(bt),zt=K.programs;K.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?O.environment:null,K.fog=O.fog;let ne=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;K.envMap=D.get(R.envMap||K.environment,ne),K.envMapRotation=K.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,zt===void 0&&(R.addEventListener("dispose",Me),zt=new Map,K.programs=zt,K.programVariants=new Map);let ue=zt.get(It);if(ue!==void 0){if(K.currentProgram===ue&&K.lightsStateVersion===Dt)return wf(R,bt),ue}else bt.uniforms=it.getUniforms(R),k!==null&&R.isNodeMaterial&&k.build(R,$,bt),R.onBeforeCompile(bt,A),ue=it.acquireProgram(bt,It),zt.set(It,ue),K.uniforms=bt.uniforms;let kt=K.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(kt.clippingPlanes=st.uniform),wf(R,bt),K.needsLights=B0(R),K.lightsStateVersion=Dt,K.needsLights&&(kt.ambientLightColor.value=Y.state.ambient,kt.lightProbe.value=Y.state.probe,kt.sunLights.value=Y.state.sun,kt.sunLightShadows.value=Y.state.sunShadow,kt.directionalLights.value=Y.state.directional,kt.directionalLightShadows.value=Y.state.directionalShadow,kt.spotLights.value=Y.state.spot,kt.spotLightShadows.value=Y.state.spotShadow,kt.rectAreaLights.value=Y.state.rectArea,kt.ltc_1.value=Y.state.rectAreaLTC1,kt.ltc_2.value=Y.state.rectAreaLTC2,kt.pointLights.value=Y.state.point,kt.pointLightShadows.value=Y.state.pointShadow,kt.hemisphereLights.value=Y.state.hemi,kt.sunShadowMatrix.value=Y.state.sunShadowMatrix,kt.sunShadowCascade.value=Y.state.sunShadowCascade,kt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,kt.spotLightMatrix.value=Y.state.spotLightMatrix,kt.spotLightMap.value=Y.state.spotLightMap,kt.pointShadowMatrix.value=Y.state.pointShadowMatrix),K.numLightProbeGrids=bf(y.state.lightProbeGridArray),K.currentProgram=ue,K.uniformsList=null,ue}function F0(R,O,$,K,Y){let Tt=Wt.get(R),Dt=Tt.currentProgram.id+","+K+","+Y,bt=Tt.programVariants.get(Dt);return bt===void 0?(bt=ya(R,O,$),Tt.programVariants.set(Dt,bt)):(Tt.currentProgram=bt,Tt.uniformsList=null,Tt.outputColorSpace=K,Tt.toneMapping=Y),bt}function Sf(R){if(R.uniformsList===null){let O=R.currentProgram.getUniforms();R.uniformsList=ta.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function wf(R,O){let $=Wt.get(R);$.outputColorSpace=O.outputColorSpace,$.batching=O.batching,$.batchingColor=O.batchingColor,$.instancing=O.instancing,$.instancingColor=O.instancingColor,$.instancingMorph=O.instancingMorph,$.skinning=O.skinning,$.morphTargets=O.morphTargets,$.morphNormals=O.morphNormals,$.morphColors=O.morphColors,$.morphTargetsCount=O.morphTargetsCount,$.numClippingPlanes=O.numClippingPlanes,$.numIntersection=O.numClipIntersection,$.vertexAlphas=O.vertexAlphas,$.vertexTangents=O.vertexTangents,$.toneMapping=O.toneMapping}function O0(R,O,$,K,Y){O.isScene!==!0&&(O=_i),$t.resetTextureUnits();let Tt=O.fog,Dt=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?O.environment:null,bt=at===null?A.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:le.workingColorSpace,It=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,zt=D.get(K.envMap||Dt,It),ne=K.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ue=!!$.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),kt=!!$.morphAttributes.position,fe=!!$.morphAttributes.normal,Ye=!!$.morphAttributes.color,Le=Pn;K.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Le=A.toneMapping);let Re=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Si=Re!==void 0?Re.length:0,Pt=Wt.get(K),Ui=y.state.lights;if(ze===!0&&(mi===!0||R!==J)){let Be=R===J&&K.id===X;st.setState(K,R,Be)}let _e=!1,Hs=!1;K.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==Ui.state.version||Y.isBatchedMesh&&Pt.batching===!1||!Y.isBatchedMesh&&Pt.batching===!0||Y.isBatchedMesh&&Pt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Pt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Pt.instancing===!1||!Y.isInstancedMesh&&Pt.instancing===!0||Y.isSkinnedMesh&&Pt.skinning===!1||!Y.isSkinnedMesh&&Pt.skinning===!0||Y.isInstancedMesh&&Pt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Pt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Pt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Pt.instancingMorph===!1&&Y.morphTexture!==null||Pt.envMap!==zt||K.fog===!0&&Pt.fog!==Tt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==st.numPlanes||Pt.numIntersection!==st.numIntersection)||Pt.vertexAlphas!==ne||Pt.vertexTangents!==ue||Pt.morphTargets!==kt||Pt.morphNormals!==fe||Pt.morphColors!==Ye||Pt.morphTargetsCount!==Si||Pt.numLightProbeGrids!==bf(y.state.lightProbeGridArray)?_e=!0:(Pt.outputColorSpace!==bt||Pt.toneMapping!==Le)&&(Hs=!0):(_e=!0,Pt.__version=K.version);let wi=Pt.currentProgram;(_e===!0||Hs===!0)&&(wi=Hs===!0?F0(K,O,Y,bt,Le):ya(K,O,Y),k&&K.isNodeMaterial&&k.onUpdateProgram(K,wi,Pt));let Wo=!1,ms=!1,Vs=!1,ge=wi.getUniforms(),gi=Pt.uniforms;if(wt.useProgram(wi.program)&&(Wo=!0,ms=!0,Vs=!0),K.id!==X&&(X=K.id,ms=!0),Wo||J!==R){wt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ge.setValue(B,"projectionMatrix",R.projectionMatrix),ge.setValue(B,"viewMatrix",R.matrixWorldInverse);let oi=ge.map.cameraPosition;oi!==void 0&&oi.setValue(B,Wi.setFromMatrixPosition(R.matrixWorld)),Ae.logarithmicDepthBuffer&&ge.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ge.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),J!==R&&(J=R,ms=!0,Vs=!0)}if(Pt.needsLights&&(Ui.state.sunShadowMap.length>0&&ge.setValue(B,"sunShadowMap",Ui.state.sunShadowMap,$t),Ui.state.directionalShadowMap.length>0&&ge.setValue(B,"directionalShadowMap",Ui.state.directionalShadowMap,$t),Ui.state.spotShadowMap.length>0&&ge.setValue(B,"spotShadowMap",Ui.state.spotShadowMap,$t),Ui.state.pointShadowMap.length>0&&ge.setValue(B,"pointShadowMap",Ui.state.pointShadowMap,$t)),Y.isSkinnedMesh){ge.setOptional(B,Y,"bindMatrix"),ge.setOptional(B,Y,"bindMatrixInverse");let Be=Y.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),ge.setValue(B,"boneTexture",Be.boneTexture,$t))}Y.isBatchedMesh&&(ge.setOptional(B,Y,"batchingTexture"),ge.setValue(B,"batchingTexture",Y._matricesTexture,$t),ge.setOptional(B,Y,"batchingIdTexture"),ge.setValue(B,"batchingIdTexture",Y._indirectTexture,$t),ge.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ge.setValue(B,"batchingColorTexture",Y._colorsTexture,$t));let pn=$.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&rt.update(Y,$,wi),(ms||Pt.receiveShadow!==Y.receiveShadow)&&(Pt.receiveShadow=Y.receiveShadow,ge.setValue(B,"receiveShadow",Y.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&O.environment!==null&&(gi.envMapIntensity.value=O.environmentIntensity),gi.dfgLUT!==void 0&&(gi.dfgLUT.value=wy()),ms){if(ge.setValue(B,"toneMappingExposure",A.toneMappingExposure),Pt.needsLights&&z0(gi,Vs),Tt&&K.fog===!0&&gt.refreshFogUniforms(gi,Tt),gt.refreshMaterialUniforms(gi,K,St,Ht,y.state.transmissionRenderTarget[R.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Be=w,oi=0;for(let Zn of y.state.lightProbeGridArray)Zn.texture!==null&&(Be.textures[oi]=Zn.texture,Be.min[oi]=Zn.boundingBox.min,Be.max[oi]=Zn.boundingBox.max,Be.resolution[oi]=Zn.resolution,oi++);for(let Zn in Be)Be[Zn].length=oi;gi.probesSH.value=Be.textures,gi.probesMin.value=Be.min,gi.probesMax.value=Be.max,gi.probesResolution.value=Be.resolution}ta.upload(B,Sf(Pt),gi,$t)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ta.upload(B,Sf(Pt),gi,$t),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ge.setValue(B,"center",Y.center),ge.setValue(B,"modelViewMatrix",Y.modelViewMatrix),ge.setValue(B,"normalMatrix",Y.normalMatrix),ge.setValue(B,"modelMatrix",Y.matrixWorld),K.uniformsGroups!==void 0){let Be=K.uniformsGroups;for(let oi=0,Zn=Be.length;oi<Zn;oi++){let Ef=Be[oi];Gt.update(Ef,wi),Gt.bind(Ef,wi)}}return wi}function z0(R,O){R.ambientLightColor.needsUpdate=O,R.lightProbe.needsUpdate=O,R.sunLights.needsUpdate=O,R.sunLightShadows.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function B0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(R,O,$){let K=Wt.get(R);K.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Wt.get(R.texture).__webglTexture=O,Wt.get(R.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:$,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,O){let $=Wt.get(R);$.__webglFramebuffer=O,$.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(R,O=0,$=0){at=R,W=O,G=$;let K=null,Y=!1,Tt=!1;if(R){let bt=Wt.get(R);if(bt.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(B.FRAMEBUFFER,bt.__webglFramebuffer),nt.copy(R.viewport),Mt.copy(R.scissor),Ut=R.scissorTest,wt.viewport(nt),wt.scissor(Mt),wt.setScissorTest(Ut),X=-1;return}else if(bt.__webglFramebuffer===void 0)$t.setupRenderTarget(R);else if(bt.__hasExternalTextures)$t.rebindTextures(R,Wt.get(R.texture).__webglTexture,Wt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ne=R.depthTexture;if(bt.__boundDepthTexture!==ne){if(ne!==null&&Wt.has(ne)&&(R.width!==ne.image.width||R.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(R)}}let It=R.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(Tt=!0);let zt=Wt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(zt[O])?K=zt[O][$]:K=zt[O],Y=!0):R.samples>0&&$t.useMultisampledRTT(R)===!1?K=Wt.get(R).__webglMultisampledFramebuffer:Array.isArray(zt)?K=zt[$]:K=zt,nt.copy(R.viewport),Mt.copy(R.scissor),Ut=R.scissorTest}else nt.copy(Yt).multiplyScalar(St).floor(),Mt.copy(xe).multiplyScalar(St).floor(),Ut=ve;if($!==0&&(K=P),wt.bindFramebuffer(B.FRAMEBUFFER,K)&&wt.drawBuffers(R,K),wt.viewport(nt),wt.scissor(Mt),wt.setScissorTest(Ut),Y){let bt=Wt.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,bt.__webglTexture,$)}else if(Tt){let bt=O;for(let It=0;It<R.textures.length;It++){let zt=Wt.get(R.textures[It]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+It,zt.__webglTexture,$,bt)}}else if(R!==null&&$!==0){let bt=Wt.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,bt.__webglTexture,$)}X=-1};function Tf(R){let O=Wt.get(R);return(O.__readFormat!==R.format||O.__readType!==R.type)&&(O.__readFormat=R.format,O.__readType=R.type,O.__formatReadable=Ae.textureFormatReadable(R.format),O.__typeReadable=Ae.textureTypeReadable(R.type)),O}this.readRenderTargetPixels=function(R,O,$,K,Y,Tt,Dt,bt=0){if(!(R&&R.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Wt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Dt!==void 0&&(It=It[Dt],Array.isArray(It)&&(It=It[0])),It){wt.bindFramebuffer(B.FRAMEBUFFER,It);try{let zt=R.textures[bt],ne=zt.format,ue=zt.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+bt);let kt=Tf(zt);if(kt.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-K&&$>=0&&$<=R.height-Y&&B.readPixels(O,$,K,Y,mt.convert(ne),mt.convert(ue),Tt)}finally{let zt=at!==null?Wt.get(at).__webglFramebuffer:null;wt.bindFramebuffer(B.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(R,O,$,K,Y,Tt,Dt,bt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Wt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Dt!==void 0&&(It=It[Dt],Array.isArray(It)&&(It=It[0])),It)if(O>=0&&O<=R.width-K&&$>=0&&$<=R.height-Y){wt.bindFramebuffer(B.FRAMEBUFFER,It);let zt=R.textures[bt],ne=zt.format,ue=zt.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+bt);let kt=Tf(zt);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,fe),B.bufferData(B.PIXEL_PACK_BUFFER,Tt.byteLength,B.STREAM_READ),B.readPixels(O,$,K,Y,mt.convert(ne),mt.convert(ue),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Ye=at!==null?Wt.get(at).__webglFramebuffer:null;wt.bindFramebuffer(B.FRAMEBUFFER,Ye);let Le=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Bd(B,Le,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,fe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Tt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(fe),B.deleteSync(Le),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,O=null,$=0){let K=Math.pow(2,-$),Y=Math.floor(R.image.width*K),Tt=Math.floor(R.image.height*K),Dt=O!==null?O.x:0,bt=O!==null?O.y:0;$t.setTexture2D(R,0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,Dt,bt,Y,Tt),wt.unbindTexture()},this.copyTextureToTexture=function(R,O,$=null,K=null,Y=0,Tt=0){let Dt,bt,It,zt,ne,ue,kt,fe,Ye,Le=R.isCompressedTexture?R.mipmaps[Tt]:R.image;if($!==null)Dt=$.max.x-$.min.x,bt=$.max.y-$.min.y,It=$.isBox3?$.max.z-$.min.z:1,zt=$.min.x,ne=$.min.y,ue=$.isBox3?$.min.z:0;else{let ge=Math.pow(2,-Y);Dt=Math.floor(Le.width*ge),bt=Math.floor(Le.height*ge),R.isDataArrayTexture?It=Le.depth:R.isData3DTexture?It=Math.floor(Le.depth*ge):It=1,zt=0,ne=0,ue=0}K!==null?(kt=K.x,fe=K.y,Ye=K.z):(kt=0,fe=0,Ye=0);let Re=mt.convert(O.format),Si=mt.convert(O.type),Pt;O.isData3DTexture?($t.setTexture3D(O,0),Pt=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?($t.setTexture2DArray(O,0),Pt=B.TEXTURE_2D_ARRAY):($t.setTexture2D(O,0),Pt=B.TEXTURE_2D),wt.activeTexture(B.TEXTURE0),wt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),wt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),wt.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let Ui=wt.getParameter(B.UNPACK_ROW_LENGTH),_e=wt.getParameter(B.UNPACK_IMAGE_HEIGHT),Hs=wt.getParameter(B.UNPACK_SKIP_PIXELS),wi=wt.getParameter(B.UNPACK_SKIP_ROWS),Wo=wt.getParameter(B.UNPACK_SKIP_IMAGES);wt.pixelStorei(B.UNPACK_ROW_LENGTH,Le.width),wt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Le.height),wt.pixelStorei(B.UNPACK_SKIP_PIXELS,zt),wt.pixelStorei(B.UNPACK_SKIP_ROWS,ne),wt.pixelStorei(B.UNPACK_SKIP_IMAGES,ue);let ms=R.isDataArrayTexture||R.isData3DTexture,Vs=O.isDataArrayTexture||O.isData3DTexture;if(R.isDepthTexture){let ge=Wt.get(R),gi=Wt.get(O),pn=Wt.get(ge.__renderTarget),Be=Wt.get(gi.__renderTarget);wt.bindFramebuffer(B.READ_FRAMEBUFFER,pn.__webglFramebuffer),wt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let oi=0;oi<It;oi++)ms&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Wt.get(R).__webglTexture,Y,ue+oi),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Wt.get(O).__webglTexture,Tt,Ye+oi)),B.blitFramebuffer(zt,ne,zt+Dt,ne+bt,kt,fe,kt+Dt,fe+bt,B.DEPTH_BUFFER_BIT,B.NEAREST);wt.bindFramebuffer(B.READ_FRAMEBUFFER,null),wt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||R.isRenderTargetTexture||Wt.has(R)){let ge=Wt.get(R),gi=Wt.get(O);wt.bindFramebuffer(B.READ_FRAMEBUFFER,N),wt.bindFramebuffer(B.DRAW_FRAMEBUFFER,V);for(let pn=0;pn<It;pn++)ms?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ge.__webglTexture,Y,ue+pn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ge.__webglTexture,Y),Vs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,gi.__webglTexture,Tt,Ye+pn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,gi.__webglTexture,Tt),Y!==0?B.blitFramebuffer(zt,ne,zt+Dt,ne+bt,kt,fe,kt+Dt,fe+bt,B.COLOR_BUFFER_BIT,B.NEAREST):Vs?B.copyTexSubImage3D(Pt,Tt,kt,fe,Ye+pn,zt,ne,Dt,bt):B.copyTexSubImage2D(Pt,Tt,kt,fe,zt,ne,Dt,bt);wt.bindFramebuffer(B.READ_FRAMEBUFFER,null),wt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Vs?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(Pt,Tt,kt,fe,Ye,Dt,bt,It,Re,Si,Le.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Pt,Tt,kt,fe,Ye,Dt,bt,It,Re,Le.data):B.texSubImage3D(Pt,Tt,kt,fe,Ye,Dt,bt,It,Re,Si,Le):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Tt,kt,fe,Dt,bt,Re,Si,Le.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Tt,kt,fe,Le.width,Le.height,Re,Le.data):B.texSubImage2D(B.TEXTURE_2D,Tt,kt,fe,Dt,bt,Re,Si,Le);wt.pixelStorei(B.UNPACK_ROW_LENGTH,Ui),wt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,_e),wt.pixelStorei(B.UNPACK_SKIP_PIXELS,Hs),wt.pixelStorei(B.UNPACK_SKIP_ROWS,wi),wt.pixelStorei(B.UNPACK_SKIP_IMAGES,Wo),Tt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Pt),wt.unbindTexture()},this.initRenderTarget=function(R){Wt.get(R).__webglFramebuffer===void 0&&$t.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?$t.setTextureCube(R,0):R.isData3DTexture?$t.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?$t.setTexture2DArray(R,0):$t.setTexture2D(R,0),wt.unbindTexture()},this.resetState=function(){W=0,G=0,at=null,wt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};defT(28,{n:"Wasser",hard:9999,map:"#3a78c0"});defT(29,{n:"Sand",solid:!0,hard:1.5,drop:"sand",map:"#d8c88a"});defT(30,{n:"Kiefer",climb:!0,hard:3.2,drop:"holz",map:"#5a3c26",wood:!0});defT(31,{n:"Blume",hard:.1,drop:"blume",map:null,deco:!0});defT(32,{n:"Kies",solid:!0,hard:2.2,drop:"stein",map:"#7d7a78"});defT(33,{n:"Lehm",solid:!0,hard:2,drop:"lehm",map:"#a88a76"});defT(34,{n:"Farn",hard:.1,drop:null,map:null,deco:!0});defT(35,{n:"Pilz",hard:.2,drop:"pilz",map:null,deco:!0});defT(36,{n:"Eis",solid:!0,hard:2.5,drop:"schnee",map:"#a8d8f0"});IT.sand={id:"sand",n:"Sand",tile:29};IT.lehm={id:"lehm",n:"Lehm",tile:33,d:"Kleiber verkleben damit ihre H\xF6hlen."};IT.blume={id:"blume",n:"Blume",tile:31,d:"H\xFCbsch. L\xE4sst sich pflanzen."};IT.pilz={id:"pilz",n:"Waldpilz",heal:6,d:"Essbar. Heilt 6 Leben."};IT.kies={id:"kies",n:"Kies",tile:32};var Du=37,Nu=38,On=39,ia=40,us=41,Is=42,rr=43,na=44,ar=45,ku=46;defT(Du,{n:"Glas",solid:!0,hard:.8,drop:"glas",map:"#bfe0ee"});defT(Nu,{n:"Ziegel",solid:!0,hard:5,drop:"ziegel",map:"#a2482e"});defT(On,{n:"Steinziegel",solid:!0,hard:5,drop:"steinziegel",map:"#7a7c84"});defT(ia,{n:"Moosziegel",solid:!0,hard:5,drop:"moosziegel",map:"#5e7a52"});defT(us,{n:"Laterne",solid:!0,hard:1.5,drop:"laterne",map:"#ffd070"});defT(Is,{n:"Truhe",solid:!0,hard:2.5,drop:"truhe",map:"#8a5a30"});defT(rr,{n:"Dunkle Bretter",solid:!0,hard:3,drop:"dunklebretter",map:"#4e3220"});defT(na,{n:"Helle Bretter",solid:!0,hard:3,drop:"hellebretter",map:"#d8c49a"});defT(ar,{n:"Sandstein",solid:!0,hard:4,drop:"sandstein",map:"#d4c084"});defT(ku,{n:"Glatter Stein",solid:!0,hard:5,drop:"glattstein",map:"#8e9098"});IT.glas={id:"glas",n:"Glas",tile:Du,d:"Durchsichtig. L\xE4sst Licht durch."};IT.ziegel={id:"ziegel",n:"Ziegel",tile:Nu,d:"Gebrannter Lehm f\xFCr feste Mauern."};IT.steinziegel={id:"steinziegel",n:"Steinziegel",tile:On};IT.moosziegel={id:"moosziegel",n:"Moosziegel",tile:ia,d:"Sieht aus wie eine alte Ruine."};IT.laterne={id:"laterne",n:"Laterne",tile:us,d:"Leuchtet heller als eine Fackel."};IT.truhe={id:"truhe",n:"Truhe",tile:Is,d:"Rechtsklick \xF6ffnet sie. 27 F\xE4cher zum Einlagern."};IT.dunklebretter={id:"dunklebretter",n:"Dunkle Bretter",tile:rr};IT.hellebretter={id:"hellebretter",n:"Helle Bretter",tile:na};IT.sandstein={id:"sandstein",n:"Sandstein",tile:ar};IT.glattstein={id:"glattstein",n:"Glatter Stein",tile:ku};RECIPES.push({o:"truhe",n:1,i:{bretter:8}},{o:"glas",n:4,i:{sand:4,fackel:1}},{o:"ziegel",n:4,i:{lehm:4,fackel:1}},{o:"steinziegel",n:4,i:{stein:4}},{o:"moosziegel",n:2,i:{steinziegel:2,laub:2}},{o:"glattstein",n:4,i:{stein:4,sand:1}},{o:"sandstein",n:2,i:{sand:4}},{o:"laterne",n:2,i:{eisen:1,glas:1,fackel:1}},{o:"dunklebretter",n:4,i:{bretter:4,schlamm:1}},{o:"hellebretter",n:4,i:{bretter:4,sand:1}});var Ls=47;defT(Ls,{n:"Feuerstelle",hard:1.2,drop:"feuerstelle",map:"#e8702a",deco:!0});IT.feuerstelle={id:"feuerstelle",n:"Feuerstelle",tile:Ls,d:"Zum Kochen. Rezepte mit Flamme brauchen sie in der N\xE4he."};var wp={haselnuss:["Haselnuss",3,2,"Von Eichh\xF6rnchen und aus Eichenlaub."],wachtelei:["Wachtelei",2,2,"Roh essbar, gebraten viel besser."],schnecke:["Schnecke",2,3,"Ein Leckerbissen f\xFCr Spechte."],spiegelei:["Spiegelei",6,10,"Gebratenes Wachtelei."],roestnuss:["R\xF6stn\xFCsse",6,6,"Knusprig \xFCber dem Feuer ger\xF6stet."],schneckenragout:["Schneckenragout",8,14,"Schnecken mit Waldpilz."],pilzsuppe:["Pilzsuppe",8,16,"W\xE4rmt von innen."],nusskuchen:["Nusskuchen",16,30,"Macht lange satt."]};for(let i in wp){let[t,e,n,s]=wp[i];IT[i]={id:i,n:t,food:e,heal:n,d:s+" S\xE4ttigung +"+e+", Leben +"+n+"."}}for(let[i,t]of[["beere",2],["larve",4],["larvenbrei",12],["pilz",3]])IT[i]&&(IT[i].food=t);Object.assign(ICON_MAPS,{haselnuss:["...g....","..gGg...",".bBBBb..",".BTTTB..",".BTTTB..",".BTTBB..","..BBB...","........"],wachtelei:["........","...NN...","..NNbN..",".NbNNN..",".NNNbN..",".NbNNN..","..NNN...","........"],schnecke:["........","...bBb..","..bTTTb.","..BTbTB.","..bTTTb.","IIIbBbI.","IIIIIII.","........"],spiegelei:["........",".WWWWW..","WWWWWWW.","WWYYWWW.","WWYYyWW.","WWWWWWW.",".WWWWW..","........"],roestnuss:["........",".bB.bB..","bTTbTTb.","bTtbTtb.",".bB.bB..","..bBb...",".bTTTb..","..bbb..."],schneckenragout:["........","........","SSSSSSS.","SoTbToS.","SoGooTS.",".SSSSS..","..sss...","........"],pilzsuppe:["........","........","SSSSSSS.","SRoRooS.","SooRWoS.",".SSSSS..","..sss...","........"],nusskuchen:["........","..R.R...",".NNNNNN.","NWNWNWNN","TTTTTTTT","TbTbTbTT",".tttttt.","........"]});RECIPES.push({o:"feuerstelle",n:1,i:{holz:3,stein:3,fackel:1}},{o:"spiegelei",n:1,i:{wachtelei:1},fire:!0},{o:"roestnuss",n:1,i:{haselnuss:3},fire:!0},{o:"schneckenragout",n:1,i:{schnecke:2,pilz:1},fire:!0},{o:"pilzsuppe",n:1,i:{pilz:3},fire:!0},{o:"nusskuchen",n:1,i:{haselnuss:4,wachtelei:1,beere:2},fire:!0});var or=48,lr=49,sa=50,yo=51,cr=52,ra=53,_o=54,Ds=55,Zc=56,fs=57,Tp=58,aa=59,Ns=60;defT(or,{n:"Kirschbl\xFCten",hard:.5,drop:"kirschlaub",map:"#f0a0c0"});defT(lr,{n:"Kirschbaum",climb:!0,hard:3,drop:"holz",map:"#6a3a3a",wood:!0});defT(sa,{n:"Leuchtlaub",hard:.5,drop:"leuchtlaub",map:"#3ac8b8"});defT(yo,{n:"Leuchtstamm",climb:!0,hard:3.4,drop:"holz",map:"#3a4a6a",wood:!0});defT(cr,{n:"Leuchtmoos",solid:!0,hard:1.4,drop:"erde",map:"#1f6a62"});defT(ra,{n:"Kaktus",solid:!0,hard:1.5,drop:"kaktusfeige",map:"#4a8a3a"});defT(_o,{n:"Dornbusch",hard:.2,drop:null,map:null,deco:!0});defT(Ds,{n:"Leuchtfarn",hard:.1,drop:"leuchtfarn",map:null,deco:!0});defT(Zc,{n:"Tropfstein",hard:1,drop:"stein",map:null,deco:!0});defT(fs,{n:"Trommelstein",solid:!0,hard:9999,map:"#ffb04a"});defT(Tp,{n:"Stiller Trommelstein",solid:!0,hard:6,drop:"moosziegel",map:"#7a7068"});defT(aa,{n:"Moosfels",solid:!0,hard:4,drop:"moosfels",map:"#64745a"});defT(Ns,{n:"Beerenstrauch",hard:.4,drop:"beere",map:null,deco:!0});IT.kirschlaub={id:"kirschlaub",n:"Kirschbl\xFCten",tile:or,d:"Rosa Schmuck f\xFCr jedes Nest."};IT.leuchtlaub={id:"leuchtlaub",n:"Leuchtlaub",tile:sa,d:"Schimmert auch im Dunkeln."};IT.leuchtfarn={id:"leuchtfarn",n:"Leuchtfarn",tile:Ds};IT.moosfels={id:"moosfels",n:"Moosfels",tile:aa};IT.kaktusfeige={id:"kaktusfeige",n:"Kaktusfeige",heal:8,food:3,d:"S\xFC\xDF und saftig. S\xE4ttigung +3, Leben +8."};Object.assign(ICON_MAPS,{kaktusfeige:["...g....","..gGg...",".RRRRR..","RMRRYRr.","RRYRRRr.","RRRRRYr.",".RYRRr..","..rrr..."]});var hr=61,ei=new Uint8Array(hr),Oe=new Uint8Array(hr),ui=new Uint8Array(hr),Mo=new Uint8Array(hr),Pu=new Uint8Array(hr),Jc=new Uint8Array(hr),ur=[];function Ft(i,t,e,n){ei[i]=t,ur[i]=Array.isArray(e)?e:[e,e,e];let s=T[i];Oe[i]=t===1||t===6||t===7||n&&n.solid?1:0,ui[i]=t===1?1:0,Mo[i]=n&&n.dim||0,Pu[i]=n&&n.emit||0,Jc[i]=n&&n.glow?1:0,s.solid3=!!Oe[i]}Ft(AIR,0,"none");Ft(DIRT,1,"dirt");Ft(GRASS,1,["grass_top","grass_side","dirt"]);Ft(STONE,1,"stone");Ft(TRUNK,1,["oak_top","oak_side","oak_top"]);Ft(LEAVES,2,"leaves",{dim:1});Ft(PLANK,1,"plank");Ft(ROTWOOD,1,["rot_top","rot_side","rot_top"]);Ft(AMBER,1,"amber",{emit:7,glow:1});Ft(IRON,1,"iron");Ft(CRYSTAL,1,"crystal",{emit:10,glow:1});Ft(TORCH,4,"torch",{emit:15,glow:1});Ft(SNOW,1,["snow","snow_side","dirt"]);Ft(MUD,1,"mud");Ft(DEEPROCK,1,"deeprock");Ft(PLATFORM,6,"platform");Ft(HEARTROOT,3,"heartroot",{emit:8,glow:1});Ft(BUSH,3,"bush");Ft(TALLGRASS,3,"tallgrass");Ft(LOOTNEST,3,"lootnest");Ft(GLOWSHROOM,3,"glowshroom",{emit:11,glow:1});Ft(BEDROCK,1,"bedrock");Ft(BIRCH,1,["birch_top","birch_side","birch_top"]);Ft(PINELEAF,2,"pineleaf",{dim:1});Ft(BIRCHLEAF,2,"birchleaf",{dim:1});Ft(AUTUMNLEAF,2,"autumnleaf",{dim:1});Ft(SLEEPNEST,1,["nest_top","nest_side","plank"]);Ft(SWAMPGRASS,1,["swamp_top","swamp_side","mud"]);Ft(28,5,"water",{dim:2});Ft(29,1,"sand");Ft(30,1,["pine_top","pine_side","pine_top"]);Ft(31,3,"flower");Ft(32,1,"gravel");Ft(33,1,"clay");Ft(34,3,"fern");Ft(35,3,"mushroom");Ft(36,1,"ice");Ft(Du,7,"glass");Ft(Nu,1,"brick");Ft(On,1,"stonebrick");Ft(ia,1,"mossbrick");Ft(us,1,"lantern",{emit:15,glow:1});Ft(Is,1,["chest_top","chest_side","chest_top"]);Ft(rr,1,"darkplank");Ft(na,1,"lightplank");Ft(ar,1,["sandstone_top","sandstone","sandstone_top"]);Ft(ku,1,"smoothstone");Ft(Ls,3,"campfire",{emit:14,glow:1});Ft(or,2,"cherryleaf",{dim:1});Ft(lr,1,["cherry_top","cherry_side","cherry_top"]);Ft(sa,2,"glowleaf",{dim:1,glow:1});Ft(yo,1,["glow_top","glow_side","glow_top"]);Ft(cr,1,["glowmoss_top","glowmoss_side","dirt"]);Ft(ra,1,["cactus_top","cactus_side","cactus_top"]);Ft(_o,3,"deadbush");Ft(Ds,3,"glowfern",{emit:6,glow:1});Ft(Zc,3,"spike");Ft(fs,1,["shrine_top","shrine_side","stonebrick"],{emit:12,glow:1});Ft(Tp,1,["smoothstone","shrineoff_side","stonebrick"]);Ft(aa,1,"mossstone");Ft(Ns,3,"berrybush");Oe[SLEEPNEST]=1;var Ii=new Uint8Array(hr);for(let i of[TRUNK,ROTWOOD,BIRCH,30,lr,yo])Ii[i]=1;var zn=512,fi=zn-1;var Ot=96,Ce=30,Kt=16,ii=zn/Kt,wo=Ot/Kt;var fr=384,Rp=2147483647,un=[{n:"Eichenwald",grass:GRASS,trees:.034,tree:"oak"},{n:"Birkenhain",grass:GRASS,trees:.03,tree:"birch"},{n:"Kiefernh\xF6hen",grass:SNOW,trees:.028,tree:"pine"},{n:"Moorsenke",grass:SWAMPGRASS,trees:.012,tree:"dead"},{n:"Herbstwald",grass:GRASS,trees:.03,tree:"autumn"},{n:"Lichtung",grass:GRASS,trees:.004,tree:"oak"},{n:"D\xFCnenland",grass:29,trees:0,tree:"dead"},{n:"Kirschhain",grass:GRASS,trees:.02,tree:"cherry"},{n:"Leuchtwald",grass:cr,trees:.026,tree:"glow"}],Ey=2,Qc={riese:"Der Nestriese",ruine:"Alte Ruine",turm:"Verlassener Wachturm",pyramide:"Versunkene Pyramide",dorf:"Verlassenes Vogeldorf"},ks=112;function Bn(i,t,e,n){let s=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,1440662683)+Math.imul(n,982451653)|0;return s=Math.imul(s^s>>>13,1274126177),s^=s>>>16,(s>>>0)/4294967296}function Uu(i,t,e,n){let s=Math.floor(i),r=Math.floor(t),a=Math.floor(e),o=i-s,l=t-r,c=e-a,h=o*o*(3-2*o),u=l*l*(3-2*l),f=c*c*(3-2*c),d=(p,v,m)=>p+(v-p)*m;return d(d(d(Bn(s,r,a,n),Bn(s+1,r,a,n),h),d(Bn(s,r+1,a,n),Bn(s+1,r+1,a,n),h),u),d(d(Bn(s,r,a+1,n),Bn(s+1,r,a+1,n),h),d(Bn(s,r+1,a+1,n),Bn(s+1,r+1,a+1,n),h),u),f)}function Ay(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=i-n,a=t-s,o=r*r*(3-2*r),l=a*a*(3-2*a),c=hash2(n,s,e),h=hash2(n+1,s,e),u=hash2(n,s+1,e),f=hash2(n+1,s+1,e);return c+(h-c)*o+(u-c)*l+(c-h-u+f)*o*l}function $e(i,t,e,n){let s=0,r=1,a=1,o=0;for(let l=0;l<n;l++)s+=Ay(i*a,t*a,e+l*31)*r,o+=r,r*=.5,a*=2;return s/o}var Fu=(i,t,e)=>Bn(i,7,t,e)*4294967296>>>0;function Ry(i,t,e){let n=$e(i/140,t/140,e+7,2),s=$e(i/90+50,t/90,e+9,2);return n>.62?2:n<.36?3:s>.6?1:s<.38?4:$e(i/60,t/60,e+13,2)>.66?5:0}function Cy(i,t,e,n){let s=38+($e(i/70,t/70,n,4)-.5)*26+($e(i/22,t/22,n+3,3)-.5)*7,r=$e(i/260,t/260,n+41,2);return r<.34&&(s-=(.34-r)*70),e===2&&(s+=8+Math.max(0,$e(i/40,t/40,n+5,3)-.45)*50),e===3&&(s=31+(s-38)*.25),Math.max(4,Math.min(Ot-12,Math.round(s)))}var $c=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},Ou=(i,t,e)=>i+(t-i)*e;function Iy(i,t,e){let n=$e(i/150,t/150,e+7,2),s=$e(i/90+50,t/90,e+9,2),r=$e(i/210+9,t/210,e+61,2),a=$e(i/170,t/170+30,e+67,2),o;n>.645?o=2:n<.335?o=3:r>.63?o=6:a>.63?o=7:a<.36?o=8:s>.6?o=1:s<.38?o=4:o=$e(i/60,t/60,e+13,2)>.66?5:0;let l=38+($e(i/70,t/70,e,4)-.5)*26+($e(i/22,t/22,e+3,3)-.5)*7,c=$e(i/260,t/260,e+41,2);c<.34&&(l-=(.34-c)*70);let h=1-$c(.31,.39,n);h>0&&(l=Ou(l,31+(l-38)*.25,h));let u=o===2||o===3?0:$c(.58,.67,r)*(1-h);if(u>0){let p=1-Math.abs($e(i/34,t/58,e+71,2)*2-1);l=Ou(l,34+p*p*11+(l-38)*.2,u)}let f=$c(.595,.745,n);if(f>0){let p=1-Math.abs($e(i/62,t/62,e+5,4)*2-1);l+=f*(6+p*p*34)}let d=Math.abs($e(i/190,t/190,e+83,3)-.5);if(d<.05){let p=1-$c(.008,.05,d);l=Math.min(l,Ou(l,Ce-3.4,p))}return Math.max(4,Math.min(Ot-14,Math.round(l)))<<4|o}var Ly=(i,t)=>(i+32768)*65536+(t+32768),z={gv:1,_cols:new Map,b:null,l:null,height:null,biome:null,surf:null,colCX:null,colCZ:null,dmg:new Map,seed:0,spawn:[0,0,0],dirty:new Set,rooms:[],chests:{},edits:new Map,legacy:null,legacyStr:null,onChange:null,onChunk:null,colsOf(i,t){let e=Ly(i,t),n=this._cols.get(e);if(n)return n;if(this._cols.size>3e3){let r=0;for(let a of this._cols.keys())if(this._cols.delete(a),++r>1e3)break}n=new Uint16Array(256);let s=this.seed%1e4;for(let r=0;r<16;r++)for(let a=0;a<16;a++)n[r*16+a]=this.rawColumn(i*16+a,t*16+r,s);return this._cols.set(e,n),n},rawColumn(i,t,e){let n,s;if(this.gv>=2){let r=Iy(i,t,e);n=r&15,s=r>>4}else n=Ry(i,t,e),s=Cy(i,t,n,e);if(this.legacy){let r=Math.max(-i,i-(fr-1),-t,t-(fr-1));if(r>0&&r<72){let a=r/72,o=a*a*(3-2*a);s=Math.round(16+(s-16)*o)}}return s<<4|n},column(i,t){return this.colsOf(i>>4,t>>4)[(t&15)<<4|i&15]},structIn(i,t){if(this.gv<2)return null;let e=i+","+t,n=this._structs.get(e);if(n!==void 0)return n;let s=this.seed%1e4,r=mulberry32(Fu(i+9001,t,s+17));n=null;let a=r()<.72,o=i*ks+14+Math.floor(r()*(ks-28)),l=t*ks+14+Math.floor(r()*(ks-28)),c=r();if(a&&Math.hypot(o,l)>40){let h=this.column(o,l),u=h&15,f=h>>4,d=f,p=f;for(let[v,m]of[[7,0],[-7,0],[0,7],[0,-7]]){let g=this.column(o+v,l+m)>>4;d=Math.min(d,g),p=Math.max(p,g)}if(d>Ce&&f<58&&p-d<9){let v=u===6?"pyramide":u===2?"turm":u===3?c<.5?"ruine":"turm":c<.36?"riese":c<.58?"ruine":c<.78?"turm":"dorf";n={type:v,x:o,z:l,y:f,lo:d,b:u,r:v==="pyramide"?11:v==="riese"||v==="dorf"?9:7,s:r()*1e6|0}}}return this._structs.set(e,n),n},structsNear(i,t,e){let n=[];if(this.gv<2)return n;for(let s=Math.floor((t-e)/ks);s<=Math.floor((t+e)/ks);s++)for(let r=Math.floor((i-e)/ks);r<=Math.floor((i+e)/ks);r++){let a=this.structIn(r,s);a&&Math.abs(a.x-i)<=e&&Math.abs(a.z-t)<=e&&n.push(a)}return n},buildStruct(i,t){let{x:e,z:n,y:s,s:r}=i,a=(h,u,f)=>Bn(h,u,f,r),o=(h,u,f,d,p,v,m)=>{for(let g=u;g<=p;g++)for(let _=f;_<=v;_++)for(let S=h;S<=d;S++)t(e+S,g,n+_,typeof m=="function"?m(S,g,_):m)},l=(h,u,f,d)=>{for(let p=-h;p<=h;p++)for(let v=-h;v<=h;v++)if(!(d&&v*v+p*p>(h+.4)*(h+.4))){for(let m=i.lo-1;m<s;m++)t(e+v,m,n+p,f);for(let m=s+1;m<=s+u;m++)t(e+v,m,n+p,AIR)}},c=(h,u,f)=>a(h,u,f)<.45?ia:On;if(i.type==="riese"){let h=Math.min(s+30,Ot-13),u=(d,p,v,m,g)=>{for(let _=-g;_<=g;_++)for(let S=-m;S<=m;S++)for(let w=-m;w<=m;w++){let C=(w*w+S*S)/(m*m+.5)+_*_/(g*g+.5);C<1&&a(d+w,p+_,v+S)>.05+C*.16&&t(e+d+w,p+_,n+v+S,LEAVES)}},f=[];for(let d=0;d<6;d++){let p=d/6*6.283+a(d,1,1),v=5+Math.floor(a(d,2,2)*2),m=h-2-d%3*4;f.push([Math.round(Math.cos(p)*v),m+2,Math.round(Math.sin(p)*v),p,v,m])}u(0,h+3,0,7,4);for(let d of f)u(d[0],d[1]+1,d[2],4,3);for(let d of f)for(let p=2;p<=d[4];p++){let v=Math.round(Math.cos(d[3])*p),m=Math.round(Math.sin(d[3])*p),g=d[5]+Math.round(p/d[4]*2);t(e+v,g,n+m,TRUNK),t(e+v,g-1,n+m,TRUNK)}for(let d=i.lo-1;d<=h+1;d++){let p=d<s+3?(s+3-d)*.45:0,v=3.3+p;for(let m=-6;m<=6;m++)for(let g=-6;g<=6;g++){let _=Math.hypot(g,m);_<=v&&t(e+g,d,n+m,d>s&&d<h-1&&_<2.1?AIR:a(g,d,m)<.08?ROTWOOD:TRUNK)}}o(-1,s+1,2,1,s+3,5,AIR);for(let d of[s+10,s+19])d<h-4&&(o(-2,d,-2,2,d,2,(p,v,m)=>Math.hypot(p,m)<2.1&&!(p===0&&m===-1)?PLANK:-1),t(e+1,d+1,n+1,LOOTNEST),t(e-1,d+1,n+1,TORCH));t(e,s+1,n-1,TORCH),o(-1,h-1,-1,1,h-1,1,PLANK),o(-1,h,-1,1,h+1,1,AIR),t(e,h,n,LOOTNEST),t(e+1,h,n,us),o(2,h,0,4,h+1,0,AIR);for(let d of f)a(d[0],3,d[2])<.7&&(t(e+d[0],d[1],n+d[2],TRUNK),t(e+d[0],d[1]+1,n+d[2],LOOTNEST))}else if(i.type==="ruine"){l(6,7,aa),o(-6,s,-6,6,s,6,(h,u,f)=>a(h,u,f)<.75?c(h,u,f):-1);for(let h=-6;h<=6;h++)for(let[u,f]of[[h,-6],[h,6],[-6,h],[6,h]]){let d=Math.floor(a(u>>1,5,f>>1)*5.5);if(!(Math.abs(h)<=1&&f===6))for(let p=1;p<=d;p++)t(e+u,s+p,n+f,c(u,p,f))}for(let[h,u]of[[-3,-3],[3,-3],[-3,3],[3,3]]){let f=3+Math.floor(a(h,6,u)*3);for(let d=1;d<=f;d++)t(e+h,s+d,n+u,On);f===5&&t(e+h,s+6,n+u,us)}o(-1,s+1,-1,1,s+1,1,ia),t(e,s+2,n,fs),t(e-5,s+1,n-5,LOOTNEST),t(e+5,s+1,n-4,LOOTNEST)}else if(i.type==="turm"){l(5,20,On,!0);let h=15;for(let u=0;u<=h;u++)for(let f=-5;f<=5;f++)for(let d=-5;d<=5;d++){let p=Math.hypot(d,f);if(p>4.6)continue;let v=p>3.5,m=u%5===0;v?!(u%5===3&&(d===0||f===0))&&!(u>h-4&&a(d,u,f)<.22)&&t(e+d,s+u,n+f,c(d,u,f)):m&&!(u&&d===-2&&f===0)&&!(u&&d===-1&&f===0)&&t(e+d,s+u,n+f,u?rr:On)}for(let u=1;u<=h;u++)t(e-3,s+u,n,30);o(-1,s+1,3,1,s+3,5,AIR);for(let u=0;u<16;u+=2){let f=u/16*6.283;t(e+Math.round(Math.cos(f)*4),s+h+1,n+Math.round(Math.sin(f)*4),On)}t(e+2,s+6,n+1,LOOTNEST),t(e+1,s+11,n-2,LOOTNEST),t(e+2,s+h+1,n,LOOTNEST),t(e,s+h+1,n,us),t(e+2,s+1,n-1,TORCH),t(e+1,s+6,n-2,TORCH)}else if(i.type==="pyramide"){for(let u=-4;u<=10;u++){let f=Math.min(10,10-u);for(let d=-f;d<=f;d++)for(let p=-f;p<=f;p++)(u>0||i.lo-1<=s+u)&&t(e+p,s+u,n+d,ar)}o(-3,s+1,-3,3,s+4,3,AIR),o(-1,s+1,3,1,s+3,11,AIR),o(-1,s+1,-1,1,s+1,1,On),t(e,s+2,n,fs);for(let[u,f]of[[-3,-3],[3,-3],[-3,3],[3,3]])t(e+u,s+1,n+f,TORCH);t(e,s+1,n-3,LOOTNEST),t(e-3,s+1,n,LOOTNEST),t(e+3,s+1,n,LOOTNEST),t(e,s+10+1,n,us)}else if(i.type==="dorf"){[[-6,-5,7],[6,-6,10],[5,6,8],[-5,6,11]].forEach(([f,d,p],v)=>{let m=this.column(e+f,n+d)>>4,g=s+p,_=v%2?rr:na;for(let w=m;w<g;w++)t(e+f,w,n+d,TRUNK);for(let w=0;w<=4;w++)for(let C=-2;C<=2;C++)for(let y=-2;y<=2;y++)t(e+f+y,g+w,n+d+C,w===0||w===4||Math.abs(y)===2||Math.abs(C)===2?_:AIR);for(let w=-3;w<=3;w++)for(let C=-1;C<=1;C++)t(e+f+C,g+5,n+d+w,v%2?na:rr);let S=d>0?-2:2;t(e+f,g+1,n+d+S,AIR),t(e+f,g+2,n+d+S,AIR),t(e+f,g,n+d+S*1.5,_),t(e+f+1,g+1,n+d,LOOTNEST),t(e+f-1,g+1,n+d,TORCH)});let u=this.column(e,n)>>4;for(let f=1;f<3;f++)t(e,u+f,n,PLANK);t(e,u+3,n,us)}},idx(i,t,e){return((e&fi)<<9|i&fi)*Ot+t},col(i,t){return(t&fi)<<9|i&fi},slot(i,t){return(t&ii-1)*ii+(i&ii-1)},loaded(i,t){let e=(t&ii-1)*ii+(i&ii-1);return this.colCX[e]===i&&this.colCZ[e]===t},loadedAt(i,t){return this.loaded(Math.floor(i)>>4,Math.floor(t)>>4)},secKey(i,t,e){return((i+32768)*65536+(e+32768))*8+t},secOf(i){let t=i%8,e=(i-t)/8,n=e%65536;return[(e-n)/65536-32768,t,n-32768]},inside(i,t,e){return t>=0&&t<Ot&&this.loaded(i>>4,e>>4)},get(i,t,e){if(t<0)return BEDROCK;if(t>=Ot)return AIR;let n=i>>4,s=e>>4,r=(s&ii-1)*ii+(n&ii-1);return this.colCX[r]!==n||this.colCZ[r]!==s?t<Ce-4?STONE:AIR:this.b[((e&fi)<<9|i&fi)*Ot+t]},light(i,t,e){if(t>=Ot)return 240;if(t<0)return 0;let n=i>>4,s=e>>4,r=(s&ii-1)*ii+(n&ii-1);return this.colCX[r]!==n||this.colCZ[r]!==s?t>=Ce?240:0:this.l[((e&fi)<<9|i&fi)*Ot+t]},solidAt(i,t,e){return Oe[this.get(i,t,e)]===1},surfaceY(i,t){return i=Math.floor(i),t=Math.floor(t),this.loaded(i>>4,t>>4)?this.surf[this.col(i,t)]:this.column(i,t)>>4},heightAt(i,t){return i=Math.floor(i),t=Math.floor(t),this.loaded(i>>4,t>>4)?this.height[this.col(i,t)]:0},topSolid(i,t){if(i=Math.floor(i),t=Math.floor(t),!this.loaded(i>>4,t>>4))return Ce;for(let e=Ot-1;e>0;e--)if(Oe[this.get(i,e,t)])return e;return 0},biomeAt(i,t){return i=Math.floor(i),t=Math.floor(t),this.loaded(i>>4,t>>4)?this.biome[this.col(i,t)]:this.column(i,t)&15},markDirty(i,t,e){for(let n=-1;n<=1;n++)for(let s=-1;s<=1;s++)for(let r=-1;r<=1;r++){let a=t+s>>4;a<0||a>=wo||this.dirty.add(this.secKey(i+r>>4,a,e+n>>4))}},recordEdit(i,t,e,n){let s=i>>4,r=e>>4,a=s+","+r,o=this.edits.get(a);o||(o=new Map,this.edits.set(a,o)),o.set(((e&15)*16+(i&15))*Ot+t,n)},set(i,t,e,n){if(t<0||t>=Ot)return;if(!this.loaded(i>>4,e>>4)){this.recordEdit(i,t,e,n);return}let s=this.idx(i,t,e);this.b[s]!==n&&(this.b[s]=n,this.recordEdit(i,t,e,n),this.dmg.delete(s),this.relight(i,t,e),this.onChange&&this.onChange(i,t,e,n))},raw(i,t,e,n){t<0||t>=Ot||(this.recordEdit(i,t,e,n),this.loaded(i>>4,e>>4)&&(this.b[this.idx(i,t,e)]=n))},reset(i){this.seed=i;let t=zn*zn*Ot;(!this.b||this.b.length!==t)&&(this.b=new Uint8Array(t),this.l=new Uint8Array(t)),this.biome=new Uint8Array(zn*zn),this.surf=new Uint8Array(zn*zn),this.height=new Uint8Array(zn*zn),this.colCX=new Int32Array(ii*ii).fill(Rp),this.colCZ=new Int32Array(ii*ii).fill(Rp),this.dmg=new Map,this.dirty=new Set,this.rooms=[],this.chests={},this.edits=new Map,this.legacy=null,this.legacyStr=null,this._roomSet=new Set,this.gv=1,this._cols=new Map,this._structs=new Map},*generate(i){this.reset(i),this.gv=Ey,yield["H\xFCgel werden geformt",.05];let t=null;for(let s=0;s<400&&!t;s+=4)for(let r=0;r<24&&!t;r++){let a=Math.round(Math.cos(r/24*Math.PI*2)*s),o=Math.round(Math.sin(r/24*Math.PI*2)*s),l=this.column(a,o),c=l&15,h=l>>4;h>Ce+1&&c!==2&&c!==3&&c!==6&&c!==8&&(t=[a,h+1,o])}this.spawn=t||[0,(this.column(0,0)>>4)+1,0],yield*this.loadAround(this.spawn[0],this.spawn[2],9);let e=this.spawn[0]+3,n=this.spawn[2]+2;this.tree(e,this.topSolid(e,n)+1,n,"oak",mulberry32(i),(s,r,a,o)=>this.raw(s,r,a,o)),this.spawn[1]=this.topSolid(this.spawn[0],this.spawn[2])+1,this.relightBox(e-20,n-20,e+20,n+20,0),yield["Fertig",1]},*loadAround(i,t,e){let n=Math.floor(i)>>4,s=Math.floor(t)>>4,r=[];for(let o=-e;o<=e;o++)for(let l=-e;l<=e;l++)l*l+o*o<=e*e+1&&!this.loaded(n+l,s+o)&&r.push([n+l,s+o,l*l+o*o]);r.sort((o,l)=>o[2]-l[2]);let a=0;for(let[o,l]of r)this.genChunk(o,l),++a%6===0&&(yield["Wald w\xE4chst heran",.05+a/r.length*.75]);yield["Licht f\xE4llt in den Wald",.82],r.length&&this.relightBox((n-e)*16,(s-e)*16,(n+e+1)*16-1,(s+e+1)*16-1,0)},ensure(i,t,e,n){if(!this.colCX)return 0;let s=Math.floor(i)>>4,r=Math.floor(t)>>4,a=this._rings||(this._rings={}),o=a[e];if(!o){o=a[e]=[];for(let h=-e;h<=e;h++)for(let u=-e;u<=e;u++)u*u+h*h<=e*e+2&&o.push([u,h,u*u+h*h]);o.sort((h,u)=>h[2]-u[2])}let l=performance.now(),c=[];for(let[h,u]of o){let f=s+h,d=r+u;if(!this.loaded(f,d)&&(this.genChunk(f,d),c.push([f,d]),performance.now()-l>n))break}if(c.length){let h=1e9,u=1e9,f=-1e9,d=-1e9;for(let[p,v]of c)h=Math.min(h,p),u=Math.min(u,v),f=Math.max(f,p),d=Math.max(d,v);this.relightBox(h*16-15,u*16-15,f*16+30,d*16+30,0)}return c.length},ready(i,t){for(let e=-1;e<=1;e++)for(let n=-1;n<=1;n++)if(!this.loaded(i+n,t+e))return!1;return!0},genChunk(i,t){let e=this.slot(i,t),n=i*16,s=t*16,r=this.seed%1e4,a=this.b;this.colCX[e]=i,this.colCZ[e]=t;for(let c=0;c<16;c++)for(let h=0;h<16;h++){let u=this.col(n+h,s+c)*Ot;a.fill(0,u,u+Ot),this.l.fill(0,u,u+Ot)}this.legacy&&i>=0&&t>=0&&i<fr/16&&t<fr/16?this.loadLegacy(i,t):this.genTerrain(i,t,r);let o=this.edits.get(i+","+t);if(o)for(let[c,h]of o){let u=c%Ot,f=(c-u)/Ot,d=f%16,p=(f-d)/16;a[this.col(n+d,s+p)*Ot+u]=h}let l=this.colsOf(i,t);for(let c=0;c<16;c++)for(let h=0;h<16;h++){let u=n+h,f=s+c,d=this.col(u,f),p=d*Ot;this.biome[d]=l[c*16+h]&15;let v=Ot-1;for(;v>0&&!Oe[a[p+v]];)v--;this.surf[d]=v}for(let c of this.dmg.keys()){let h=c/Ot|0;h>>9>>4===(s&fi)>>4&&(h&fi)>>4===(n&fi)>>4&&this.dmg.delete(c)}this.onChunk&&this.onChunk(i,t)},loadLegacy(i,t){let e=this.legacy,n=this.b,s=i*16,r=t*16;for(let a=0;a<16;a++)for(let o=0;o<16;o++){let l=s+o,c=r+a,h=(c*fr+l)*Ot,u=this.col(l,c)*Ot;n.set(e.subarray(h,h+Ot),u)}},genTerrain(i,t,e){let n=this.b,s=i*16,r=t*16,a=mulberry32(Fu(i,t,e)),o=new Uint8Array(256),l=new Uint8Array(256),c=this.gv>=2,h=this.structsNear(s+8,r+8,24);for(let y=0;y<16;y++)for(let x=0;x<16;x++){let M=s+x,I=r+y,A=this.column(M,I),L=A&15,k=A>>4;o[y*16+x]=k,l[y*16+x]=L;let P=this.col(M,I)*Ot,N=3+(hash2(M,I,e)*3|0),V=k<=Ce+1&&L!==3||L===6;for(let W=0;W<=k;W++){let G;W===0||W<3&&hash2(M,I,W)<.5?G=BEDROCK:W<16?G=DEEPROCK:W<k-N?G=L===6&&W>k-9?ar:STONE:W<k?G=V?29:L===3?MUD:DIRT:G=V?29:k>66&&L===2?SNOW:un[L].grass,L===2&&W===k&&k<50&&(G=GRASS),c&&L===2&&W>=k-N&&k>=52&&$e(M/9,I/9,e+55,2)>(k>70?.62:.5)&&(G=STONE),n[P+W]=G}if(k<Ce)for(let W=k+1;W<=Ce;W++)n[P+W]=L===2&&W===Ce?36:28;k<Ce&&L!==3&&(n[P+k]=hash2(M,I,5)<.5?29:hash2(M,I,6)<.5?32:33)}let u=4,f=16/u+1,d=Ot/u+1,p=new Float32Array(f*d*f),v=new Float32Array(f*d*f);for(let y=0;y<f;y++)for(let x=0;x<d;x++)for(let M=0;M<f;M++){let I=s+M*u,A=x*u,L=r+y*u;p[(y*d+x)*f+M]=Uu(I/28,A/18,L/28,e+21)*.65+Uu(I/11,A/9,L/11,e+22)*.35,v[(y*d+x)*f+M]=Uu(I/40,A/26,L/40,e+23)}let m=(y,x,M,I)=>{let A=x/u,L=M/u,k=I/u,P=A|0,N=L|0,V=k|0,W=A-P,G=L-N,at=k-V,X=(nt,Mt,Ut)=>y[((V+Ut)*d+N+Mt)*f+P+nt],J=(nt,Mt,Ut)=>nt+(Mt-nt)*Ut;return J(J(J(X(0,0,0),X(1,0,0),W),J(X(0,1,0),X(1,1,0),W),G),J(J(X(0,0,1),X(1,0,1),W),J(X(0,1,1),X(1,1,1),W),G),at)};for(let y=0;y<16;y++)for(let x=0;x<16;x++){let M=o[y*16+x],I=this.col(s+x,r+y)*Ot;for(let A=3;A<M-3;A++)(Math.abs(m(p,x,A,y)-.5)<(A<24?.055:.04)||A<40&&m(v,x,A,y)>.72)&&(n[I+A]=c&&A<=9?28:AIR)}let g=(y,x,M)=>this.col(s+y,r+M)*Ot+x,_=(y,x,M,I,A,L)=>{let k=Math.floor(x+a());for(let P=0;P<k;P++){let N=Math.floor(a()*16),V=M+Math.floor(a()*(I-M)),W=Math.floor(a()*16);for(let G=0;G<A;G++)N>=0&&N<16&&W>=0&&W<16&&V>0&&V<Ot&&L.includes(n[g(N,V,W)])&&(n[g(N,V,W)]=y),N+=Math.floor(a()*3)-1,V+=Math.floor(a()*3)-1,W+=Math.floor(a()*3)-1}};_(AMBER,1.56,18,58,6,[STONE,DIRT]),_(IRON,1.9,8,44,7,[STONE,DEEPROCK]),_(CRYSTAL,.66,3,20,5,[DEEPROCK]),_(32,.87,10,50,10,[STONE]),_(33,.38,24,44,8,[DIRT,STONE]);for(let y=0;y<45;y++){let x=Math.floor(a()*16),M=Math.floor(a()*16),I=4+Math.floor(a()*50),A=g(x,I,M);if(n[A]!==AIR||!Oe[n[A-1]]||I>o[M*16+x]-4)continue;let L=a();if(c){n[A]=L<.4?GLOWSHROOM:L<.47?HEARTROOT:L<.6?35:L<.92?Zc:Ds;continue}n[A]=L<.55?GLOWSHROOM:L<.62?HEARTROOT:L<.85?35:AIR}let S=(y,x)=>{let M=this.column(y,x),I=M&15,A=M>>4;if(!un[I].trees||A<Ce||A<=Ce+1&&I!==3)return null;let L=A>66&&I===2?SNOW:I===2&&A<50?GRASS:un[I].grass,k=un[I].trees*(.6+$e(y/30,x/30,e+99,2)*.9);if(hash2(y,x,e+77)>=k)return null;for(let P of h)if(Math.hypot(y-P.x,x-P.z)<P.r+1)return null;return c&&I===2&&A>72?null:{bb:I,h:A,top:L,tree:!0}};for(let y=0;y<16;y++)for(let x=0;x<16;x++){let M=s+x,I=r+y,A=this.col(M,I)*Ot,L=o[y*16+x],k=l[y*16+x],P=n[A+L];if(c&&k===6&&P===29&&L>Ce+1&&n[A+L+1]===AIR){let V=hash2(M,I,e+78);if(V<.006){let W=2+Math.floor(hash2(M,I,9)*3);for(let G=1;G<=W;G++)n[A+L+G]=ra}else V<.02&&(n[A+L+1]=_o);continue}if(P!==GRASS&&P!==SNOW&&P!==SWAMPGRASS&&P!==cr||n[A+L+1]!==AIR||L<Ce||L<=Ce+1&&k!==3||S(M,I))continue;let N=hash2(M,I,e+78);if(c&&P===cr){N<.14?n[A+L+1]=Ds:N<.155?n[A+L+1]=GLOWSHROOM:N<.2&&(n[A+L+1]=34);continue}if(c&&N>.9955&&k!==3){n[A+L+1]=Ns;continue}if(c&&k===7&&N>.86){n[A+L+1]=31;continue}if(c&&k===3&&N>.97){n[A+L+1]=_o;continue}P===GRASS||P===SWAMPGRASS?N<.09?n[A+L+1]=TALLGRASS:N<.12?n[A+L+1]=k===5?31:34:N<.135?n[A+L+1]=31:N<.142?n[A+L+1]=BUSH:N<.146?n[A+L+1]=35:k===5&&N<.32&&(n[A+L+1]=31):P===SNOW&&N<.04&&(n[A+L+1]=34)}let w=(y,x,M,I)=>{let A=y-s,L=M-r;A<0||L<0||A>15||L>15||x<0||x>=Ot||(n[g(A,x,L)]=I)},C=(y,x,M)=>{let I=y-s,A=M-r;return I<0||A<0||I>15||A>15||x<0||x>=Ot?AIR:n[g(I,x,A)]};for(let y=r-6;y<r+22;y++)for(let x=s-6;x<s+22;x++){let M=S(x,y);!M||M.top!==GRASS&&M.top!==SNOW&&M.top!==SWAMPGRASS&&M.top!==cr||this.tree(x,M.h+1,y,un[M.bb].tree,mulberry32(Fu(x,y,e+5)),w,C)}if(c){if(a()<.16){let y=3+Math.floor(a()*10),x=3+Math.floor(a()*10),M=o[x*16+y],I=l[x*16+y],A=1+a()*1.4;if(M>Ce+1)for(let L=-1;L<=2;L++)for(let k=-2;k<=2;k++)for(let P=-2;P<=2;P++)Math.hypot(P,L*1.2,k)<A&&w(s+y+P,M+L,r+x+k,I===6?ar:I===2?STONE:aa)}if(a()<.1){let y=2+Math.floor(a()*6),x=2+Math.floor(a()*6),M=4+Math.floor(a()*4),I=a()<.5,A=o[x*16+y],L=l[x*16+y];if(A>Ce+1&&L!==6&&L!==2)for(let k=0;k<M;k++){let P=y+(I?k:0),N=x+(I?0:k),V=o[N*16+P];if(Math.abs(V-A)>1)break;w(s+P,V+1,r+N,ROTWOOD),a()<.3&&w(s+P,V+2,r+N,35)}}for(let y of h)this.buildStruct(y,(x,M,I,A)=>{A>=0&&w(x,M,I,A)})}if(a()<.04){let y=5+Math.floor(a()*4),x=5+Math.floor(a()*4),M=4,I=Math.floor(a()*(16-y)),A=Math.floor(a()*(16-x)),L=12+Math.floor(a()*20);if(L<=o[A*16+I]-8){for(let P=0;P<x;P++)for(let N=0;N<y;N++)for(let V=0;V<M;V++){let W=N===0||P===0||N===y-1||P===x-1||V===0||V===M-1;n[g(I+N,L+V,A+P)]=W?PLANK:AIR}n[g(I+1,L+1,A+1)]=TORCH,n[g(I+y-2,L+1,A+x-2)]=TORCH,n[g(I+(y>>1),L+1,A+(x>>1))]=LOOTNEST,n[g(I+(y>>1),L+1,A)]=AIR,n[g(I+(y>>1),L+2,A)]=AIR;let k=s+I+","+(r+A);this._roomSet.has(k)||(this._roomSet.add(k),this.rooms.push([s+I,L,r+A,y,x]))}}},tree(i,t,e,n,s,r,a){let o=a||((u,f,d)=>this.get(u,f,d)),l=r||((u,f,d,p)=>this.raw(u,f,d,p)),c=(u,f,d,p,v)=>{let m=o(u,f,d);(v||m===AIR||m===TALLGRASS||ei[m]===2)&&l(u,f,d,p)},h=(u,f,d,p,v,m)=>{for(let g=-v;g<=v;g++)for(let _=-p;_<=p;_++)for(let S=-p;S<=p;S++){let w=S*S/(p*p+.5)+g*g/(v*v+.5)+_*_/(p*p+.5);w<1&&s()>.06+w*.15&&c(u+S,f+g,d+_,m)}};if(n==="oak"||n==="autumn"){let u=s()<.18,f=u?9+Math.floor(s()*4):5+Math.floor(s()*3),d=n==="autumn"?s()<.3?LEAVES:AUTUMNLEAF:LEAVES;for(let p=0;p<f;p++){let v=s()<.12?ROTWOOD:TRUNK;c(i,t+p,e,v,!0),u&&(c(i+1,t+p,e,v,!0),c(i,t+p,e+1,v,!0),c(i+1,t+p,e+1,s()<.12?ROTWOOD:TRUNK,!0))}if(u){for(let p=0;p<4;p++){let v=[1,-1,0,0][p],m=[0,0,1,-1][p],g=t+f-3-Math.floor(s()*3);for(let _=1;_<4;_++)c(i+v*(_+(v>0?1:0)),g+(_>>1),e+m*(_+(m>0?1:0)),TRUNK,!0);h(i+v*5,g+2,e+m*5,3,2,d)}h(i,t+f+1,e,5,3,d)}else h(i,t+f,e,3,3,d);s()<.35&&c(i+(s()<.5?1:-1),t+f-1,e,LOOTNEST)}else if(n==="birch"){let u=6+Math.floor(s()*3);for(let f=0;f<u;f++)c(i,t+f,e,BIRCH,!0);h(i,t+u-1,e,2,3,BIRCHLEAF),s()<.25&&c(i,t+u+2,e,LOOTNEST)}else if(n==="pine"){let u=8+Math.floor(s()*6);for(let f=0;f<u;f++)c(i,t+f,e,30,!0);for(let f=2;f<u+2;f++){let d=Math.max(0,Math.round((u+2-f)/3.2+(f%2?.6:0)));for(let p=-d;p<=d;p++)for(let v=-d;v<=d;v++)Math.abs(v)+Math.abs(p)<=d+(d>1?1:0)&&c(i+v,t+f,e+p,PINELEAF)}c(i,t+u+1,e,PINELEAF)}else if(n==="cherry"){let u=5+Math.floor(s()*3),f=s()*6.283,d=i,p=e;for(let v=0;v<u;v++)(v===3||v===5)&&(d=i+Math.round(Math.cos(f)*(v-2)*.6),p=e+Math.round(Math.sin(f)*(v-2)*.6),c(d,t+v-1,p,lr,!0)),c(d,t+v,p,lr,!0);for(let v=0;v<3;v++){let m=f+2.1*v+s(),g=2+Math.floor(s()*2),_=d+Math.round(Math.cos(m)*g),S=p+Math.round(Math.sin(m)*g);c(d+Math.round(Math.cos(m)),t+u-2,p+Math.round(Math.sin(m)),lr,!0),h(_,t+u,S,3,1+Math.floor(s()*2),or)}h(d,t+u+1,p,3,2,or);for(let v=0;v<7;v++){let m=d+Math.round((s()-.5)*7),g=p+Math.round((s()-.5)*7),_=1+Math.floor(s()*3);for(let S=0;S<_;S++)c(m,t+u-1-S,g,or)}s()<.3&&c(d,t+u+4,p,LOOTNEST)}else if(n==="glow"){let u=9+Math.floor(s()*7),f=3+Math.floor(s()*2);for(let d=0;d<u;d++)c(i,t+d,e,yo,!0);for(let[d,p]of[[t+u,f],[t+Math.floor(u*.6),f-1]])for(let v=-p;v<=p;v++)for(let m=-p;m<=p;m++){let g=Math.hypot(m,v),_=s();g<=p+.3&&(c(i+m,d+(g<p-1?1:0),e+v,sa),g>p-1&&_<.4&&c(i+m,d-1,e+v,sa))}s()<.2&&c(i,t+u+2,e,LOOTNEST)}else if(n==="dead"){let u=6+Math.floor(s()*6);for(let f=0;f<u;f++)c(i,t+f,e,s()<.55?ROTWOOD:TRUNK,!0);for(let f=0;f<2;f++){let d=s()<.5?1:-1,p=t+u-2-f*2;c(i+d,p,e,ROTWOOD,!0),c(i+d*2,p+1,e,ROTWOOD,!0)}s()<.4&&c(i,t+u,e,LOOTNEST)}},flood(i,t,e,n){let s=this.b,r=this.l,a=e?4:0,o=e?240:15,l=i.length,c=n[0],h=n[1],u=n[2],f=n[3],d=n[4],p=n[5],v=c&fi,m=u&fi,g=this.colCX,_=this.colCZ,S=0,w=t;for(;S!==w;){let C=i[S];S=(S+1)%l;let y=(r[C]&o)>>a;if(y<=1)continue;let x=C%Ot,M=(C-x)/Ot,I=M&fi,A=M>>9,L=c+(I-v&fi),k=u+(A-m&fi);for(let P=0;P<6;P++){let N=L,V=x,W=k;if(P===0?N--:P===1?N++:P===2?W--:P===3?W++:P===4?V--:V++,N<c||N>f||V<h||V>d||W<u||W>p||V<0||V>=Ot)continue;if(P<4){let J=N>>4,nt=W>>4,Mt=(nt&ii-1)*ii+(J&ii-1);if(g[Mt]!==J||_[Mt]!==nt)continue}let G=((W&fi)<<9|N&fi)*Ot+V,at=s[G];if(ui[at])continue;let X=y-1-Mo[at];e&&P===4&&y===15&&!Mo[at]&&(X=15),!(X<=(r[G]&o)>>a)&&(r[G]=r[G]&~o|X<<a,i[w]=G,w=(w+1)%l)}}},relightBox(i,t,e,n,s){let r=this.b,a=this.l,o=Ot-1,c=(e-i+1)*(n-t+1)>4e3?this._bq||(this._bq=new Int32Array(1<<22)):this._rq||(this._rq=new Int32Array(1<<18)),h=[i,s,t,e,o,n],u=(d,p)=>this.loaded(d>>4,p>>4);for(let d=t;d<=n;d++)for(let p=i;p<=e;p++){if(!u(p,d))continue;let v=this.col(p,d),m=v*Ot,g=15,_=!1;for(let S=Ot-1;S>=s;S--){let w=r[m+S];if(ui[w]){_||(this.height[v]=S,_=!0),g=0,a[m+S]=0;continue}g>0&&(g-=Mo[w],g<0&&(g=0),g<15&&!_&&(this.height[v]=S,_=!0)),a[m+S]=g<<4|(Pu[w]||0)}!_&&s===0&&(this.height[v]=0)}let f=Math.max(0,s-1);for(let d of[!0,!1]){let p=0,v=m=>{c[p++]=m,p>=c.length-8&&(this.flood(c,p,d,h),p=0)};for(let m=t-1;m<=n+1;m++)for(let g=i-1;g<=e+1;g++){if(!u(g,m))continue;let _=this.col(g,m),S=_*Ot,w=g<i||g>e||m<t||m>n||g===i||g===e||m===t||m===n;if(d&&!w&&s===0){let C=this.height[_],y=C;for(let[x,M]of[[-1,0],[1,0],[0,-1],[0,1]])u(g+x,m+M)&&(y=Math.max(y,this.height[this.col(g+x,m+M)]));for(let x=C;x<=y&&x<Ot;x++)a[S+x]>>4>1&&v(S+x)}else if(!d&&!w&&s===0)for(let C=1;C<Ot;C++)a[S+C]&15&&v(S+C);else for(let C=f;C<=o;C++)(d?a[S+C]>>4:a[S+C]&15)>1&&v(S+C)}this.flood(c,p,d,h)}for(let d=t-1>>4;d<=n+1>>4;d++)for(let p=i-1>>4;p<=e+1>>4;p++)for(let v=Math.max(0,s-1>>4);v<wo;v++)this.dirty.add(this.secKey(p,v,d))},relight(i,t,e){this.relightBox(i-15,e-15,i+15,e+15,Math.max(0,t-15))},raycast(i,t,e,n,s,r,a,o){let l=Math.floor(i),c=Math.floor(t),h=Math.floor(e),u=Math.sign(n),f=Math.sign(s),d=Math.sign(r),p=n?Math.abs(1/n):1e9,v=s?Math.abs(1/s):1e9,m=r?Math.abs(1/r):1e9,g=n?(u>0?l+1-i:i-l)*p:1e9,_=s?(f>0?c+1-t:t-c)*v:1e9,S=r?(d>0?h+1-e:e-h)*m:1e9,w=[0,0,0],C=0;for(let y=0;y<256&&C<=a;y++){let x=this.get(l,c,h);if(o(x,l,c,h))return{x:l,y:c,z:h,id:x,face:w,t:C};g<_&&g<S?(l+=u,C=g,g+=p,w=[-u,0,0]):_<S?(c+=f,C=_,_+=v,w=[0,-f,0]):(h+=d,C=S,S+=m,w=[0,0,-d])}return null},editsOut(){let i={};for(let[t,e]of this.edits){if(!e.size)continue;let n=[];for(let[s,r]of e)n.push(s,r);i[t]=n}return i},metaOut(){return{inf:2,gv:this.gv,seed:this.seed,spawn:this.spawn,rooms:this.rooms,chests:this.chests||{},edits:this.editsOut()}},chestKey(i,t,e){return i+","+t+","+e},serialize(){return this.legacyStr||""},deserialize(i,t){this.reset(t.seed||1),this.gv=t.gv||1,this.spawn=t.spawn,this.chests=t.chests||{};for(let e of t.rooms||[]){let n=e[0]+","+e[2];this._roomSet.has(n)||(this._roomSet.add(n),this.rooms.push(e))}if(i){let e=atob(i),n=fr*Ot*fr,s=new Uint8Array(n),r=0;for(let a=0;a+2<e.length;a+=3){let o=e.charCodeAt(a),l=e.charCodeAt(a+1)|e.charCodeAt(a+2)<<8;s.fill(o,r,Math.min(n,r+l)),r+=l}this.legacy=s,this.legacyStr=i}if(t.edits)for(let e in t.edits){let n=t.edits[e],s=new Map;for(let r=0;r+1<n.length;r+=2)s.set(n[r],n[r+1]);this.edits.set(e,s)}}};var la={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var en=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Dy=new as(-1,1,1,-1,0,1),zu=class extends hi{constructor(){super(),this.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Pe([0,2,0,0,2,0],2))}},Ny=new zu,Us=class{constructor(t){this._mesh=new Se(Ny,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Dy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Fs=class extends en{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof qe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=hs.clone(t.uniforms),this.material=new qe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Us(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var To=class extends en{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},th=class extends en{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var eh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Vt);this._width=n.width,this._height=n.height,e=new He(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:je}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Fs(la),this.copyPass.material.blending=os,this.timer=new Qa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}To!==void 0&&(a instanceof To?n=!0:a instanceof th&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Vt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ih=class extends en{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ct}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Cp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ct(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ca=class i extends en{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Vt(t.x,t.y):new Vt(256,256),this.clearColor=new Ct(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new He(r,a,{type:je,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new He(r,a,{type:je,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new He(r,a,{type:je,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Cp;this.highPassUniforms=hs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new qe({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Vt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=hs.clone(la.uniforms),this.blendMaterial=new qe({uniforms:this.copyUniforms,vertexShader:la.vertexShader,fragmentShader:la.fragmentShader,premultipliedAlpha:!0,blending:eo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ct,this._oldClearAlpha=1,this._basic=new Ai,this._fsQuad=new Us(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Vt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new qe({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Vt(.5,.5)},direction:{value:new Vt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new qe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ca.BlurDirectionX=new Vt(1,0);ca.BlurDirectionY=new Vt(0,1);var Eo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var nh=class extends en{constructor(){super(),this.isOutputPass=!0,this.uniforms=hs.clone(Eo.uniforms),this.material=new Yr({name:Eo.name,uniforms:this.uniforms,vertexShader:Eo.vertexShader,fragmentShader:Eo.fragmentShader}),this._fsQuad=new Us(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},le.getTransfer(this._outputColorSpace)===ye&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===io?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===no?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===so?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Qs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ao?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===oo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ro&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var we=mulberry32(90210),ht=(i,t)=>i+we()*(t-i),Qt=(i,t)=>Math.floor(ht(i,t+1));function F(i){return hex2rgb(i)}function he(i,t,e){return[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e]}function _t(i,t){return[i[0]*t,i[1]*t,i[2]*t]}var Bu=i=>i<0?0:i>1?1:i,dr=(i,t,e)=>{let n=Bu((e-i)/(t-i));return n*n*(3-2*n)},Ao=class{constructor(t=32){this.S=t,this.m=t-1,this.d=new Float32Array(t*t*4)}set(t,e,n,s=1){t&=this.m,e&=this.m;let r=(e*this.S+t)*4;this.d[r]=n[0],this.d[r+1]=n[1],this.d[r+2]=n[2],this.d[r+3]=s}get(t,e){t&=this.m,e&=this.m;let n=(e*this.S+t)*4;return[this.d[n],this.d[n+1],this.d[n+2],this.d[n+3]]}fill(t,e=1){for(let n=0;n<this.S;n++)for(let s=0;s<this.S;s++)this.set(s,n,t,e);return this}clear(){return this.d.fill(0),this}each(t){for(let e=0;e<this.S;e++)for(let n=0;n<this.S;n++){let s=t(n,e);s&&this.set(n,e,s,s[3]===void 0?1:s[3])}return this}shade(t,e,n){let s=this.get(t,e);s[3]>0&&this.set(t,e,_t(s,n),s[3])}noise(t,e,n){for(let s=0;s<this.S;s++)for(let r=0;r<this.S;r++)this.set(r,s,_t(t,1+(we()-.5)*e*2));if(n)for(let s=0;s<n;s++)this.set(Qt(0,this.m),Qt(0,this.m),_t(t,ht(.62,.8)));return this}speck(t,e,n=1){for(let s=0;s<e;s++){let r=Qt(0,this.m),a=Qt(0,this.m);for(let o=0;o<n;o++)this.set(r+o%2,a+(o>>1),_t(t,ht(.85,1.15)))}return this}blob(t,e,n,s){for(let r=0;r<e;r++){let a=ht(0,this.S),o=ht(0,this.S),l=ht(n,s);for(let c=Math.floor(o-l);c<=o+l;c++)for(let h=Math.floor(a-l);h<=a+l;h++)(h-a)**2+(c-o)**2<=l*l&&this.set(h,c,_t(t,ht(.88,1.12)))}return this}pebble(t,e,n,s){for(let r=Math.floor(e-n-1);r<=e+n+1;r++)for(let a=Math.floor(t-n-1);a<=t+n+1;a++){let o=a-t,l=r-e,c=Math.hypot(o/n,l/(n*.8));c<=1?this.set(a,r,_t(s,1.08-(o+l)/(n*4)+ht(-.04,.04))):c<=1.3&&o+l>0&&this.shade(a,r,.78)}}};function Hu(i){let t=mulberry32(i),e={};return(n,s,r,a=r)=>{let o=r+"x"+a,l=e[o];if(!l){l=new Float32Array(r*a);for(let y=0;y<l.length;y++)l[y]=t();e[o]=l}let c=n/32*r,h=s/32*a,u=Math.floor(c),f=Math.floor(h),d=c-u,p=h-f,v=d*d*(3-2*d),m=p*p*(3-2*p),g=(y,x)=>l[(x%a+a)%a*r+(y%r+r)%r],_=g(u,f),S=g(u+1,f),w=g(u,f+1),C=g(u+1,f+1);return _+(S-_)*v+(w-_)*m+(_-S-w+C)*v*m}}var pr=Hu(11),Tn=Hu(23),mr=Hu(37);function ke(i,t,e,n=4,s=n,r=4){let a=0,o=.5,l=0;for(let c=0;c<r&&n<=32&&s<=32;c++)a+=i(t,e,n,s)*o,l+=o,o*=.5,n*=2,s*=2;return a/l}function ky(i,t){let e=mulberry32(i),n=[];for(let s=0;s<t;s++)for(let r=0;r<t;r++)n.push([(r+.15+e()*.7)*32/t,(s+.15+e()*.7)*32/t,e()]);return(s,r)=>{let a=1e9,o=1e9,l=0;for(let c of n)for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++){let f=s+.5-(c[0]+u*32),d=r+.5-(c[1]+h*32),p=Math.sqrt(f*f+d*d);p<a?(o=a,a=p,l=c[2]):p<o&&(o=p)}return[a,o,l]}}var dt={dirt:F("#7a4f30"),dirtD:F("#553420"),dirtL:F("#946440"),grass:F("#5fa83a"),grassL:F("#8ccc52"),grassD:F("#3a7628"),stone:F("#80838d"),stoneD:F("#585b65"),stoneL:F("#a2a5ae"),bark:F("#6b4428"),barkD:F("#3e2614"),barkL:F("#8e5e36"),ring:F("#c09060"),ringD:F("#8a6038"),leaf:F("#3f8a2e"),leafL:F("#66b444"),leafD:F("#245a1c"),plank:F("#b07a45"),plankD:F("#7a4c28"),plankL:F("#c8935a"),rot:F("#6e5a46"),rotD:F("#4e3e30"),amber:F("#f0982c"),amberL:F("#ffd070"),iron:F("#c8a088"),crystal:F("#7fe0ff"),crystalL:F("#e0fbff"),snow:F("#eef4fa"),snowD:F("#c4d4e6"),mud:F("#4e3b2c"),deep:F("#3c3a4c"),deepD:F("#26242f"),sand:F("#dccb8e"),sandD:F("#bea86c"),birch:F("#e6e0d2"),birchD:F("#2a2622"),pine:F("#5a3c26"),pineleaf:F("#2b5e48"),birchleaf:F("#8cc04a"),autumn:F("#d8742a"),autumnR:F("#b8402a"),autumnY:F("#e8b040"),swamp:F("#4f7a3a"),bed:F("#1e1c26"),water:F("#3a78c0"),gravel:F("#7d7a78"),clay:F("#a88a76"),ice:F("#a8d8f0")},Ve={};function qt(i,t){let e=new Ao;t(e),Ve[i]=e}function Ke(i,t){let e=new Ao(16);t(e);let n=new Ao,s=32/16;for(let r=0;r<32;r++)for(let a=0;a<32;a++){let o=e.get(a/s|0,r/s|0);n.set(a,r,o,o[3])}Ve[i]=n}qt("none",i=>i.clear());qt("dirt",i=>{i.each((t,e)=>{let n=ke(pr,t,e,4);return _t(he(dt.dirtD,dt.dirtL,dr(.25,.8,n)),ht(.92,1.06))});for(let t=0;t<9;t++)i.pebble(ht(0,32),ht(0,32),ht(.9,1.8),he(F("#8a7a6a"),dt.dirtL,we()));i.speck(dt.dirtD,30),i.speck(F("#3a2414"),12)});var Vu=(i,t,e,n)=>{i.each((s,r)=>{let a=ke(Tn,s,r,4);return _t(he(n,e,dr(.2,.85,a)),ht(.93,1.05))});for(let s=0;s<70;s++){let r=Qt(0,31),a=Qt(0,31),o=Qt(2,4),l=we()<.6?e:t;for(let c=0;c<o;c++)i.set(r,a-c,_t(l,1+c*.05+ht(-.05,.05)));i.shade(r,a+1,.8)}i.speck(n,30)};qt("grass_top",i=>Vu(i,dt.grass,dt.grassL,dt.grassD));qt("grass_side",i=>{i.d.set(Ve.dirt.d);for(let t=0;t<32;t++){let e=6+Math.round(ke(mr,t,0,8,1)*6)+(we()<.18?Qt(1,4):0);for(let n=0;n<e;n++)i.set(t,n,_t(n>=e-1?dt.grassD:he(dt.grassL,dt.grass,n/e),ht(.9,1.08)));i.shade(t,e,.72),i.shade(t,e+1,.86)}});var Ip=(i,t,e,n,s,r,a=.9)=>{let o=ky(t,e);i.each((l,c)=>{let[h,u,f]=o(l,c),d=u-h,p=he(r,s,dr(.15,.9,ke(pr,l+t,c,4)*.7+f*.3));return d<a?p=_t(r,.72):d<a+1.2&&(p=_t(p,.86)),_t(p,ht(.95,1.04))});for(let l=0;l<32;l++)for(let c=0;c<32;c++){let h=o(c,l),u=o(c,l-1);h[2]!==u[2]&&h[1]-h[0]>a&&i.shade(c,l,1.14)}};qt("stone",i=>{Ip(i,5,4,dt.stone,dt.stoneL,dt.stoneD),i.speck(dt.stoneD,20)});qt("deeprock",i=>{Ip(i,9,3,dt.deep,F("#55536a"),dt.deepD,1.1),i.speck(F("#6a6884"),14)});qt("gravel",i=>{i.each((t,e)=>_t(he(F("#5a5654"),dt.gravel,ke(Tn,t,e,8)),ht(.9,1.05)));for(let t=0;t<46;t++)i.pebble(ht(0,32),ht(0,32),ht(1.2,2.6),he(F("#6a6664"),F("#aaa6a0"),we()))});qt("amber",i=>{i.d.set(Ve.stone.d);for(let t=0;t<5;t++){let e=ht(4,28),n=ht(4,28),s=ht(2,3.6);i.pebble(e,n,s,dt.amber),i.set(Math.round(e-s/3),Math.round(n-s/3),dt.amberL),i.set(Math.round(e-s/3)+1,Math.round(n-s/3),dt.amberL)}});qt("iron",i=>{i.d.set(Ve.stone.d);for(let t=0;t<7;t++){let e=ht(3,29),n=ht(3,29);for(let s=0;s<3;s++)i.pebble(e+ht(-2,2),n+ht(-2,2),ht(1,1.8),he(dt.iron,F("#e0b898"),we()))}});qt("mud",i=>{i.each((t,e)=>{let n=ke(mr,t,e,4);return _t(he(_t(dt.mud,.7),_t(dt.mud,1.15),n),ht(.94,1.05))});for(let t=0;t<6;t++){let e=ht(0,32),n=ht(0,32),s=ht(1.5,3);for(let r=n-s;r<=n+s;r++)for(let a=e-s;a<=e+s;a++)Math.hypot(a-e,(r-n)*1.6)<s&&i.set(Math.round(a),Math.round(r),_t(F("#3a3028"),1+(r<n?.25:0)))}});qt("sand",i=>{i.each((t,e)=>{let n=Math.sin((e+ke(pr,t,e,4)*10)*Math.PI/4)*.5+.5;return _t(he(dt.sandD,dt.sand,.45+n*.55),ht(.95,1.04))}),i.speck(F("#f4e8b8"),30),i.speck(dt.sandD,24),i.speck(F("#a08860"),8)});qt("clay",i=>{i.each((t,e)=>{let n=Math.sin((e+ke(Tn,t,e,4,2)*6)*.9)*.5+.5;return _t(he(_t(dt.clay,.86),_t(dt.clay,1.08),n),ht(.96,1.03))})});qt("snow",i=>{i.each((t,e)=>_t(he(dt.snowD,dt.snow,dr(.15,.75,ke(pr,t,e,4))),ht(.98,1.02)));for(let t=0;t<18;t++)i.set(Qt(0,31),Qt(0,31),[255,255,255])});qt("snow_side",i=>{i.d.set(Ve.dirt.d);for(let t=0;t<32;t++){let e=8+Math.round(ke(Tn,t,0,8,1)*6)+(we()<.12?Qt(1,3):0);for(let n=0;n<e;n++)i.set(t,n,_t(he(dt.snow,dt.snowD,n/e*.6),ht(.97,1.02)));i.shade(t,e,.75)}});qt("ice",i=>{i.each((t,e)=>he(_t(dt.ice,.88),F("#d8f2ff"),Bu(ke(mr,t,e,2)*.8+(31-e)/32*.3)));for(let t=0;t<4;t++){let e=ht(0,32),n=ht(0,32),s=ht(0,Math.PI*2);for(let r=0;r<14;r++)i.set(Math.round(e),Math.round(n),[240,252,255]),e+=Math.cos(s+ht(-.5,.5)),n+=Math.sin(s+ht(-.5,.5))}});var Ro=(i,t,e,n,s,r)=>{let a=[];for(let l=0;l<s;l++)a.push([(l+ht(.25,.75))*32/s,ht(.7,1.4),Qt(1,2),ht(0,6.28),ht(1,2.6)]);let o=(l,c)=>{let h=1e9;for(let u of a){let f=u[0]+Math.sin(c/32*6.2832*u[2]+u[3])*u[4]*r,d=((l-f)%32+32)%32;d=Math.min(d,32-d)/u[1],d<h&&(h=d)}return h};i.each((l,c)=>{let h=o(l+.5,c+.5);if(h<1)return _t(n,ht(.78,1));let u=ke(pr,l,c,4,2,3);return _t(he(he(t,n,.4),he(t,e,u),dr(1,3.2,h)),ht(.92,1.06))});for(let l=0;l<32;l++)for(let c=0;c<32;c++)o(c+.5,l+.5)>=1&&o(c-.5,l+.5)<1&&i.shade(c,l,1.2);for(let l=0;l<s*2;l++){let c=Qt(0,31),h=Qt(0,31),u=Qt(2,3);for(let f=0;f<u;f++)i.set(c+f,h,_t(n,.9))}};qt("oak_side",i=>{Ro(i,dt.bark,dt.barkL,dt.barkD,6,1)});qt("pine_side",i=>{Ro(i,dt.pine,F("#80583a"),F("#33200f"),4,.6);for(let t=0;t<10;t++){let e=Qt(0,31),n=Qt(0,31);i.set(e,n,F("#a0703f"))}});var Gu=(i,t,e,n)=>{i.each((s,r)=>{let a=Math.hypot(s-15.5,r-15.5);if(a>14.2)return _t(n,ht(.8,1.1));let o=a+ke(Tn,s,r,4)*2.2;return _t(Math.sin(o*1.5)>.55?e:t,ht(.95,1.04)*(1-a/80))});for(let s=0;s<3;s++){let r=ht(0,6.28);for(let a=2;a<12;a++)i.set(Math.round(15.5+Math.cos(r)*a),Math.round(15.5+Math.sin(r)*a),_t(e,.8))}};qt("oak_top",i=>Gu(i,dt.ring,dt.ringD,dt.bark));qt("birch_side",i=>{i.each((t,e)=>_t(he(F("#cdc6b6"),dt.birch,ke(mr,t,e,4,8)),ht(.97,1.03)));for(let t=0;t<22;t++){let e=Qt(0,31),n=Qt(0,31),s=Qt(2,6),r=he(dt.birchD,F("#5a5248"),we());for(let a=0;a<s;a++)i.set(n+a,e,_t(r,ht(.9,1.1))),i.shade(n+a,e+1,1.05);if(s>4&&we()<.5)for(let a=1;a<s-1;a++)i.set(n+a,e-1,he(r,dt.birch,.5))}for(let t=0;t<2;t++){let e=ht(0,32),n=ht(0,32);for(let s=0;s<6;s++)i.set(Math.round(e+ht(-2,2)),Math.round(n+ht(-1,1)),F("#3a342c"))}});qt("plank",i=>{i.each((t,e)=>{let n=e>>3,s=n*11,r=ke(pr,t+s,e,2,16,2),a=he(dt.plankD,dt.plankL,dr(.25,.85,r));return a=_t(a,.92+n*37%5*.03),(e&7)===7?a=_t(dt.plankD,.7):(e&7)===0&&(a=_t(a,1.12)),_t(a,ht(.97,1.03))});for(let t=0;t<4;t++){let e=t%2?9:25;for(let n=t*8;n<t*8+7;n++)i.set(e,n,_t(dt.plankD,.75)),i.shade(e+1,n,1.12);i.set(e-4,t*8+3,F("#4a3a30")),i.set(e+4,t*8+3,F("#4a3a30"))}});qt("rot_side",i=>{Ro(i,dt.rot,F("#867058"),dt.rotD,5,1.3);for(let t=0;t<5;t++)i.pebble(ht(0,32),ht(0,32),ht(1.2,2.2),F("#9a8a62"));for(let t=0;t<10;t++){let e=Qt(0,31),n=Qt(0,31);i.set(e,n,F("#20160e")),i.set(e+1,n,F("#20160e")),i.shade(e,n+1,.8)}});qt("swamp_top",i=>{Vu(i,dt.swamp,F("#6e9a4a"),F("#33522a")),i.blob(F("#3a3a22"),4,1,2.2)});qt("swamp_side",i=>{i.d.set(Ve.mud.d);for(let t=0;t<32;t++){let e=4+Math.round(ke(mr,t,3,8,1)*8);for(let n=0;n<e;n++)i.set(t,n,_t(he(F("#6e9a4a"),dt.swamp,n/e),ht(.88,1.08)));i.shade(t,e,.75)}});var Co=(i,t,e,n,s=.4)=>r=>{r.clear(),r.each((a,o)=>{let l=ke(Tn,a,o,8,8,3)*.75+we()*.25;if(l<s)return null;let c=l<s+.1?_t(e,.8):l<s+.22?e:l>.7?t:i;return n&&we()<.06&&(c=n),_t(c,ht(.85,1.08))});for(let a=0;a<60;a++){let o=Qt(0,31),l=Qt(0,31);r.get(o,l)[3]>0&&(r.set(o,l,_t(t,ht(1,1.15))),r.set(o+1,l,_t(t,.95)),r.shade(o,l+1,.7),r.shade(o+1,l+1,.7))}};qt("leaves",Co(dt.leaf,dt.leafL,dt.leafD));qt("pineleaf",i=>{i.clear();for(let t=0;t<150;t++){let e=ht(0,32),n=ht(0,32),s=we()<.5?1:-1,r=Qt(3,6),a=we()<.3?_t(dt.pineleaf,.65):we()<.2?F("#3f7a5c"):dt.pineleaf;for(let o=0;o<r;o++)i.set(Math.round(e),Math.round(n),_t(a,ht(.88,1.12))),e+=s*.7,n+=.7}});qt("birchleaf",Co(dt.birchleaf,F("#b6e070"),F("#5e9030")));qt("autumnleaf",Co(dt.autumn,dt.autumnY,dt.autumnR,F("#f0d060")));qt("water",i=>{i.each((t,e)=>{let n=ke(mr,t,e,4),s=Math.sin((t+e*.5+n*12)*.4)*.5+.5;return[...he(F("#1f5a8c"),F("#4a92c4"),s*.5+n*.3),.72]})});qt("nest_side",i=>{i.d.set(Ve.plank.d);for(let t=8;t<24;t++)for(let e=8;e<24;e++){let n=Math.hypot(e-15.5,t-15.5);n<8?i.set(e,t,_t(F("#24160c"),.8+n/30)):n<9&&i.shade(e,t,.75)}});Ke("platform",i=>{i.clear();for(let t=0;t<16;t++)for(let e=0;e<16;e++)(t<4||t>6&&(e===2||e===13))&&i.set(e,t,_t(t<4?dt.plank:dt.plankD,ht(.9,1.08)))});Ke("rot_top",i=>{i.noise(dt.rot,.12,20),i.blob(dt.rotD,3,1,2.5)});Ke("crystal",i=>{i.noise(dt.deep,.06);for(let t=0;t<5;t++){let e=Qt(1,13),n=Qt(1,12),s=Qt(3,5);for(let r=0;r<s;r++)i.set(e,n+r,dt.crystal),i.set(e+1,n+r,_t(dt.crystal,.8));i.set(e,n,dt.crystalL)}});Ke("bedrock",i=>{i.noise(dt.bed,.25),i.blob(F("#0c0a12"),5,1,2.5)});Ke("birch_top",i=>{for(let t=0;t<16;t++)for(let e=0;e<16;e++){let n=Math.hypot(e-7.5,t-7.5);i.set(e,t,n>7?dt.birch:_t(Math.floor(n)%3===0?F("#c8b088"):F("#e0cca0"),ht(.95,1.05)))}});Ke("pine_top",i=>{for(let t=0;t<16;t++)for(let e=0;e<16;e++){let n=Math.hypot(e-7.5,t-7.5);i.set(e,t,n>7?dt.pine:_t(Math.floor(n)%2?F("#b08a5a"):F("#c8a070"),ht(.95,1.05)))}});Ke("nest_top",i=>{i.noise(F("#b08a50"),.12);for(let t=0;t<16;t++)for(let e=0;e<16;e++){let n=Math.hypot(e-7.5,t-7.5);n<4.5?i.set(e,t,_t(F("#3a2414"),ht(.8,1.1))):n<6&&i.set(e,t,F("#d8b878"))}});var Yi=i=>t=>{t.clear(),i(t)};Ke("tallgrass",Yi(i=>{for(let t=0;t<9;t++){let e=Qt(1,14),n=Qt(6,14);for(let s=15;s>15-n;s--)i.set(e,s,_t(s<15-n+3?dt.grassL:dt.grass,ht(.85,1.1))),we()<.25&&(e+=we()<.5?-1:1)}}));Ke("fern",Yi(i=>{for(let t=0;t<3;t++){let e=4+t*4;for(let n=15;n>3;n--){i.set(e,n,dt.leafD);let s=Math.floor((15-n)/3);if(n%2===0)for(let r=1;r<=3-Math.abs(s-2);r++)i.set(e-r,n-1,dt.leaf),i.set(e+r,n-1,dt.leafL)}}}));Ke("flower",Yi(i=>{let t=[F("#ff6a8a"),F("#ffe060"),F("#9a7aff"),F("#ffffff"),F("#ff8a3a")];for(let e=0;e<3;e++){let n=Qt(3,12),s=Qt(4,9),r=t[Qt(0,t.length-1)];for(let a=15;a>s;a--)i.set(n,a,dt.grassD);i.set(n,s,_t(r,.8)),i.set(n-1,s,r),i.set(n+1,s,r),i.set(n,s-1,r),i.set(n,s+1,r),i.set(n,s,F("#ffd040")),i.set(n+1,s+5,dt.grass)}}));Ke("bush",Yi(i=>{for(let t=4;t<16;t++)for(let e=1;e<15;e++)Math.hypot((e-7.5)/7,(t-10)/6)<1&&we()>.1&&i.set(e,t,_t(we()<.3?dt.leafD:dt.leaf,ht(.9,1.1)));for(let t=0;t<7;t++){let e=Qt(3,12),n=Qt(6,13);i.set(e,n,F("#d8304a")),i.set(e+1,n,F("#a0203a"))}}));Ke("glowshroom",Yi(i=>{for(let t=0;t<3;t++){let e=3+t*4+Qt(-1,1),n=Qt(4,9);for(let r=15;r>15-n;r--)i.set(e,r,F("#cfe8ff"));let s=15-n;for(let r=-2;r<=2;r++)i.set(e+r,s,F("#5ac8ff"));for(let r=-1;r<=1;r++)i.set(e+r,s-1,F("#9ae4ff"))}}));Ke("mushroom",Yi(i=>{for(let e=15;e>10;e--)i.set(8,e,F("#efe4d0")),i.set(7,e,F("#e0d4c0"));for(let e=-4;e<=3;e++)i.set(8+e,10,F("#c0302a")),Math.abs(e)<4&&i.set(8+e,9,F("#d8403a")),Math.abs(e)<3&&i.set(8+e,8,F("#e0504a"));i.set(6,9,[255,255,255]),i.set(9,8,[255,255,255])}));Ke("heartroot",Yi(i=>{for(let t=2;t<16;t++){let e=8+Math.round(Math.sin(t*.7)*2);i.set(e,t,F("#8a2a3a"))}for(let[t,e]of[[6,6],[10,9],[7,12]])i.set(t,e,F("#ff4a5a")),i.set(t+1,e,F("#ff4a5a")),i.set(t,e+1,F("#d02a3a")),i.set(t+1,e+1,F("#ff8a9a"))}));Ke("lootnest",Yi(i=>{for(let t=9;t<16;t++)for(let e=1;e<15;e++){let n=Math.abs(e-7.5)/7;t>9+n*3&&we()>.1&&i.set(e,t,_t(F("#b08a50"),ht(.7,1.2)))}i.set(6,9,F("#e8f0ff")),i.set(7,9,F("#e8f0ff")),i.set(9,9,F("#cfe4ff")),i.set(6,8,F("#ffffff")),i.set(9,8,F("#ffffff"))}));Ke("torch",Yi(i=>{for(let t=6;t<16;t++)i.set(7,t,F("#8a5a33")),i.set(8,t,F("#6b4428"));i.set(7,5,F("#ffe9b0")),i.set(8,5,F("#ffd070")),i.set(7,4,F("#ffb040")),i.set(8,4,F("#ff8a2a")),i.set(7,3,F("#ff8a2a"))}));for(let i=0;i<4;i++)Ke("crack"+i,t=>{t.clear();let e=mulberry32(77);for(let n=0;n<2+i*3;n++){let s=Math.floor(e()*16),r=Math.floor(e()*16);for(let a=0;a<3+i*2;a++)t.set(s,r,[10,6,4],.75),s+=Math.floor(e()*3)-1,r+=Math.floor(e()*3)-1}});function Lp(i,t,e,n,s,r,a,o){i.each((l,c)=>{let h=Math.floor(c/e),u=h%2*(t>>1),f=Math.floor((l+u)/t),d=(l+u)%t,p=c%e;if(d===t-1||p===e-1)return _t(a,ht(.9,1.06));let v=.9+(f*73+h*151)%7/7*.2,m=he(r,s,dr(.25,.8,ke(Tn,l,c,4))*o+(1-o)*.5);return m=_t(m,v*ht(.95,1.05)),d===0||p===0?m=_t(m,1.12):(d===t-2||p===e-2)&&(m=_t(m,.86)),m})}qt("brick",i=>Lp(i,16,8,F("#a2482e"),F("#c46848"),F("#7e3422"),F("#cdbfa8"),.7));qt("stonebrick",i=>Lp(i,16,16,dt.stone,dt.stoneL,dt.stoneD,F("#4a4a52"),.8));qt("mossbrick",i=>{i.d.set(Ve.stonebrick.d),i.each((t,e)=>{let n=ke(mr,t,e,4);if(n>.55)return _t(he(F("#3f6a2a"),F("#6a9a3a"),we()),.8+n*.4)})});qt("smoothstone",i=>{i.each((t,e)=>_t(he(dt.stoneD,dt.stoneL,.45+ke(pr,t,e,2)*.25),ht(.97,1.03)));for(let t=0;t<32;t++)i.shade(t,0,1.15),i.shade(0,t,1.15),i.shade(t,31,.8),i.shade(31,t,.8)});qt("sandstone_top",i=>{i.each((t,e)=>_t(he(F("#c8b478"),F("#e4d49a"),ke(Tn,t,e,4)),ht(.96,1.04)));for(let t=0;t<32;t++)i.shade(t,0,1.1),i.shade(t,31,.85),i.shade(0,t,1.1),i.shade(31,t,.85)});qt("sandstone",i=>{i.each((t,e)=>{let n=Math.floor(e/6);return _t(he(F("#bfa66a"),F("#e0cc90"),ke(Tn,t,e,6,2)),(n%2?.94:1.03)*ht(.97,1.03))});for(let t=0;t<32;t++)i.shade(t,0,1.12),i.shade(t,31,.8)});var Dp=(i,t,e)=>qt(i,n=>{n.d.set(Ve.plank.d);for(let s=0;s<1024;s++){let r=(n.d[s*4]*.3+n.d[s*4+1]*.59+n.d[s*4+2]*.11)/200,a=he(t,e,Math.min(1,r));n.d[s*4]=a[0],n.d[s*4+1]=a[1],n.d[s*4+2]=a[2]}});Dp("darkplank",F("#2a1a10"),F("#6a4628"));Dp("lightplank",F("#a08a60"),F("#f0e2bc"));Ke("campfire",Yi(i=>{for(let t=1;t<15;t++){let e=14-Math.round(Math.abs(t-7.5)*.15);i.set(t,e,F("#6b4428")),i.set(t,e+1,F("#4e2e1a"))}for(let t=0;t<6;t++)i.set(3+t,9+t,F("#8a5a33")),i.set(12-t,9+t,F("#7a4a2a"));for(let t=2;t<14;t++)for(let e=2;e<13;e++){let n=5.2-(13-e)*.42+Math.sin(t*1.7+e)*.6,s=Math.abs(t-7.5);s<n&&i.set(t,e,s<n*.45&&e>6?F("#fff0a0"):s<n*.75?F("#ffb030"):F("#e8502a"))}}));qt("glass",i=>{let t=F("#cfeaf4");i.each(()=>[t[0],t[1],t[2],0]);for(let e=0;e<32;e++)for(let[n,s]of[[e,0],[e,31],[0,e],[31,e]])i.set(n,s,_t(F("#d8eef6"),ht(.85,1)),1);for(let e=1;e<31;e++)for(let[n,s]of[[e,1],[1,e]])i.set(n,s,F("#9ab8c4"),1);for(let e=0;e<6;e++)i.set(5+e,9-e,F("#ffffff"),1),i.set(6+e,9-e,F("#eaf8ff"),1);for(let e=0;e<3;e++)i.set(9+e,14-e,F("#ffffff"),1)});qt("lantern",i=>{let t=F("#2e2c30"),e=F("#5a5660");i.each((n,s)=>{let r=Math.min(n,31-n),a=Math.min(s,31-s);if(r<3||a<3)return _t(r<1||a<1?t:e,ht(.9,1.1));if(n===15||n===16||s===15||s===16)return _t(t,ht(.9,1.1));let o=Math.hypot(n-15.5,s-15.5)/14;return _t(he(F("#fff2b0"),F("#f0a030"),o),ht(.95,1.05))})});qt("chest_top",i=>{i.d.set(Ve.plank.d);for(let t=0;t<32;t++)for(let[e,n]of[[t,0],[t,1],[t,31],[t,30],[0,t],[1,t],[31,t],[30,t]])i.set(e,n,_t(F("#4a2e18"),ht(.9,1.1)))});qt("chest_side",i=>{i.d.set(Ve.plank.d);for(let t=0;t<32;t++)for(let[e,n]of[[t,0],[t,1],[t,31],[t,30],[0,t],[1,t],[31,t],[30,t],[t,11],[t,12]])i.set(e,n,_t(F("#4a2e18"),ht(.9,1.1)));for(let t=9;t<17;t++)for(let e=13;e<19;e++)i.set(e,t,_t(t<10||e===13?F("#f0d070"):F("#c89a30"),ht(.95,1.05)));i.set(15,13,F("#3a2410")),i.set(16,13,F("#3a2410")),i.set(15,14,F("#3a2410"))});qt("cherryleaf",Co(F("#ee9ec0"),F("#ffd6e6"),F("#c0608c"),F("#ffffff"),.38));qt("cherry_side",i=>{Ro(i,F("#6e4240"),F("#9a6660"),F("#3a1e20"),5,.8);for(let t=0;t<12;t++){let e=Qt(0,31),n=Qt(0,31),s=Qt(2,5);for(let r=0;r<s;r++)i.set(e+r,n,F("#a87a70"))}});qt("cherry_top",i=>Gu(i,F("#d49a80"),F("#a86a58"),F("#6e4240")));qt("glowleaf",Co(F("#2fb8a8"),F("#8ff8e0"),F("#146a70"),F("#d0fff0"),.42));qt("glow_side",i=>{Ro(i,F("#34425e"),F("#566a8c"),F("#1a2238"),5,1.2);for(let t=0;t<6;t++){let e=Qt(0,31),n=Qt(0,31);for(let s=0;s<8;s++)i.set(e,n,_t(F("#5ae8d8"),ht(.7,1))),n++,we()<.3&&(e+=we()<.5?1:-1)}});qt("glow_top",i=>Gu(i,F("#8ab0c0"),F("#4a708a"),F("#34425e")));qt("glowmoss_top",i=>{Vu(i,F("#1f6f66"),F("#38a890"),F("#124640"));for(let t=0;t<9;t++)i.set(Qt(0,31),Qt(0,31),F("#a0fff0"))});qt("glowmoss_side",i=>{i.d.set(Ve.dirt.d);for(let t=0;t<32;t++){let e=6+Math.round(ke(Tn,t,9,8,1)*7);for(let n=0;n<e;n++)i.set(t,n,_t(he(F("#38a890"),F("#165048"),n/e),ht(.88,1.08)));i.shade(t,e,.72)}});qt("cactus_side",i=>{i.each((t,e)=>{let n=Math.abs((t+2)%8-4)/4;return _t(he(F("#5fa04a"),F("#2f6a30"),n*n),ht(.94,1.05))});for(let t=2;t<32;t+=6)for(let e=2;e<32;e+=8)i.set(e,t,F("#f4f0c8")),i.set(e+1,t+1,F("#d8d0a0")),i.set(e-1,t+1,F("#d8d0a0"))});qt("cactus_top",i=>{i.each((t,e)=>{let n=Math.hypot(t-15.5,e-15.5);return _t(he(F("#7ab85a"),F("#34702f"),Bu(n/18)),ht(.94,1.05))});for(let t=0;t<14;t++)i.set(Qt(3,28),Qt(3,28),F("#f4f0c8"))});Ke("deadbush",Yi(i=>{for(let t=0;t<7;t++){let e=7.5,n=15,s=(t-3)*.32+ht(-.1,.1),r=Qt(7,12);for(let a=0;a<r;a++)i.set(Math.round(e),Math.round(n),_t(F("#8a6a44"),ht(.75,1.1))),e+=Math.sin(s)*(.6+a*.06),n-=Math.cos(s),a>4&&we()<.3&&i.set(Math.round(e)+(we()<.5?1:-1),Math.round(n),F("#a5835a"))}}));Ke("glowfern",Yi(i=>{for(let t=0;t<5;t++){let e=7.5,n=15,s=(t-2)*.42;for(let r=0;r<11;r++)i.set(Math.round(e),Math.round(n),he(F("#1a6a70"),F("#7af0e0"),r/11)),r%2&&(i.set(Math.round(e)-1,Math.round(n),F("#3ac0b8")),i.set(Math.round(e)+1,Math.round(n),F("#3ac0b8"))),e+=Math.sin(s+r*.05*Math.sign(s)),n-=Math.cos(s)*.95;i.set(Math.round(e),Math.round(n),F("#e0fff8"))}}));Ke("spike",Yi(i=>{for(let[t,e,n]of[[5,12,2.4],[10,8,2],[13,5,1.3],[2,6,1.4]])for(let s=0;s<e;s++){let r=n*(1-s/e);for(let a=Math.ceil(t-r);a<=t+r;a++)i.set(a,15-s,_t(a<t?dt.stoneL:dt.stoneD,ht(.85,1.05)))}}));var Np=i=>t=>{t.d.set(Ve.stonebrick.d),t.each((e,n)=>{let s=Math.hypot(e-15.5,n-15.5),r=Math.atan2(n-15.5,e-15.5),a=Math.abs(((s-r*1.35)%6+6)%6-3)<1;if(s<13&&a)return i?_t(he(F("#ffe9a0"),F("#ff9a30"),s/13),ht(.95,1.05)):_t(F("#4a463e"),ht(.9,1.05));if(s>=13&&s<14.5)return _t(F("#3a3832"),ht(.9,1.1))})};qt("shrine_side",Np(!0));qt("shrineoff_side",Np(!1));qt("shrine_top",i=>{i.d.set(Ve.smoothstone.d),i.each((t,e)=>{let n=Math.hypot(t-15.5,e-15.5);if(n<10)return _t(he(F("#fff0b8"),F("#e8882a"),n/10),ht(.96,1.04));if(n<12)return _t(F("#3a3832"),ht(.9,1.1))})});qt("mossstone",i=>{i.d.set(Ve.stone.d),i.each((t,e)=>{let n=ke(Tn,t,e,4);if(n>.47)return _t(he(F("#3f6a2a"),F("#7aa84a"),we()*.5+(n-.47)),.8+n*.4)})});Ke("berrybush",Yi(i=>{for(let t=3;t<16;t++)for(let e=1;e<15;e++)Math.hypot((e-7.5)/7,(t-9.5)/6.5)<1&&we()>.12&&i.set(e,t,_t(we()<.35?dt.leafD:dt.leaf,ht(.8,1.15)));for(let t=0;t<9;t++){let e=Qt(3,11),n=Qt(5,13);i.set(e,n,F("#e8304a")),i.set(e+1,n,F("#c01c38")),i.set(e,n+1,F("#a01430")),i.set(e+1,n+1,F("#ff8a9a"))}}));var Ki=Object.keys(Ve),Io={};Ki.forEach(i=>{Io[i]=Ve[i].d.slice()});function Pp(i,t){Ve[i].d=t}var ua={};Ki.forEach((i,t)=>{ua[i]=t});function Up(){let i=Ki.length,t=new Uint8Array(1024*4*i);return Ki.forEach((e,n)=>{let s=Ve[e].d,r=n*32*32*4;for(let a=0;a<1024;a++){let o=a%32,l=a/32|0,c=((31-l)*32+o)*4;t[r+a*4]=Math.max(0,Math.min(255,s[c])),t[r+a*4+1]=Math.max(0,Math.min(255,s[c+1])),t[r+a*4+2]=Math.max(0,Math.min(255,s[c+2])),t[r+a*4+3]=Math.round(s[c+3]*255)}}),{data:t,count:i}}var ha=32/16;function Fp(i){let[t,e]=window.mkCanvas(16,16),n=e.createImageData(16,16),s=(o,l,c,h,u)=>{if(o<0||l<0||o>15||l>15||u<.5)return;let f=(l*16+o)*4;n.data[f]=c[0]*h,n.data[f+1]=c[1]*h,n.data[f+2]=c[2]*h,n.data[f+3]=255},r=Ve[i[0]],a=Ve[i[1]];if(i[0]===i[1]&&["tallgrass","flower","bush","glowshroom","heartroot","lootnest","torch","fern","mushroom","platform","campfire","deadbush","glowfern","spike","berrybush"].includes(i[0]))for(let o=0;o<16;o++)for(let l=0;l<16;l++){let c=r.get(l*ha,o*ha);s(l,o,c,1,c[3])}else{for(let o=0;o<16;o++)for(let l=0;l<16;l++){let c=r.get(l*ha,o*ha),h=Math.round(8+(l-o)*.5),u=Math.round(1+(l+o)*.25);s(h,u,c,1.05,c[3]||1),s(h-1,u,c,1.05,c[3]||1)}for(let o=0;o<16;o++)for(let l=0;l<16;l++){let c=a.get(l*ha,o*ha),h=Math.round(5+l*.25+o*.5),u=Math.round(l*.5);s(u,h,c,.78,c[3]||1);let f=Math.round(8+l*.5),d=Math.round(9-l*.25+o*.5-.5*0);s(f,Math.round(d-0),c,.6,c[3]||1)}}return e.putImageData(n,0,0),t}function Lo(i){let t=Ve[i],[e,n]=window.mkCanvas(32,32),s=n.createImageData(32,32);for(let r=0;r<1024;r++)s.data[r*4]=t.d[r*4],s.data[r*4+1]=t.d[r*4+1],s.data[r*4+2]=t.d[r*4+2],s.data[r*4+3]=t.d[r*4+3]*255;return n.putImageData(s,0,0),e}var Py=[.42,.62,.8,1],Uy=["dirt","grass_top","stone","deeprock","gravel","sand","clay","snow","mud","swamp_top","bedrock","sandstone_top","amber","iron","oak_top","pine_top","birch_top","rot_top","ice","glowmoss_top","mossstone","cherry_top","glow_top"],Fy=["dirt","stone","deeprock","gravel","sand","clay","mud","bedrock","grass_side","snow_side","swamp_side","amber","iron","oak_side","pine_side","birch_side","rot_side","sandstone","glowmoss_side","mossstone","cherry_side","glow_side"],sh=null,Wu=null,Oy=[.82,.82,1,.55,.7,.7],zy=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],Do=class{constructor(){this.p=[],this.uv=[],this.l=[],this.s=[],this.i=[],this.n=0}quad(t,e,n,s,r){let a=this.n;for(let o=0;o<4;o++)this.p.push(t[o][0],t[o][1],t[o][2]),this.uv.push(e[o][0],e[o][1]),this.l.push(n[o][0],n[o][1],n[o][2],n[o][3]),this.s.push(s[0],s[1]);r?this.i.push(a+1,a+2,a+3,a+1,a+3,a):this.i.push(a,a+1,a+2,a,a+2,a+3),this.n+=4}out(t,e,n){return this.n?{pos:(()=>{let s=this.p.length/3,r=new Int16Array(s*4);for(let a=0;a<s;a++)r[a*4]=Math.round((this.p[a*3]-t)*64),r[a*4+1]=Math.round((this.p[a*3+1]-e)*64),r[a*4+2]=Math.round((this.p[a*3+2]-n)*64);return r})(),uv:Uint8Array.from(this.uv,s=>Math.round(s*255)),aL:Uint8Array.from(this.l,(s,r)=>(r&3)===0?s:Math.round(s*255)),aS:Uint8Array.from(this.s,(s,r)=>(r&1)===0?Math.round(s*255):s),idx:this.n>65535?new Uint32Array(this.i):new Uint16Array(this.i)}:null}};function fa(i,t,e){return z.light(i,t,e)}function Op(i,t,e){let n=z.b,s=i*Kt,r=t*Kt,a=e*Kt,o=new Do,l=new Do,c=new Do,h=(_,S,w)=>z.get(_,S,w),u=[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],f=[[0,0],[0,0],[0,0],[0,0]],d=[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],p=[0,0,0],v=[0,0,0],m=[0,0,0],g=[0,0,0];for(let _=a;_<a+Kt;_++)for(let S=s;S<s+Kt;S++){let w=z.col(S,_)*Ot;for(let C=r;C<r+Kt;C++){let y=n[w+C];if(!y)continue;let x=ei[y];if(x===3||x===4){let P=fa(S,C,_),N=(P>>4)/15,V=(P&15)/15,W=ua[ur[y][0]],G=Xu(S,C,_),at=x===4?0:(G-.5)*.3,X=x===4?0:(Xu(_,S,C)-.5)*.3,J=x===4?.32:.48,nt=y===TALLGRASS||y===34?.85+G*.3:x===4?.8:1,Ut=(y===TALLGRASS||y===34||y===31||y===BUSH||y===Ds||y===Ns?1:0)+(Jc[y]?2:0),j=S+.5+at,pt=_+.5+X;for(let Et=0;Et<2;Et++){let Ht=J,St=Et?-J:J;u[0]=[j-Ht,C,pt-St],u[1]=[j+Ht,C,pt+St],u[2]=[j+Ht,C+nt,pt+St],u[3]=[j-Ht,C+nt,pt-St],f[0]=[0,0],f[1]=[1,0],f[2]=[1,1],f[3]=[0,1];for(let Jt=0;Jt<4;Jt++)d[Jt]=[W,N,V,Jt<2?.8:1];l.quad(u,f,d,[.92,Ut],!1)}continue}let M=x===5,I=x===7,A=x===2||I,L=x===6,k=M?c:A?l:o;for(let P=0;P<6;P++){let N=zy[P],V=S+N[0],W=C+N[1],G=_+N[2],at=h(V,W,G);if(M){if(at===28||ui[at])continue}else if(A){if(ui[at]||at===y)continue}else if(L){if(ui[at]&&P!==3)continue}else if(ui[at])continue;let X=P>>1,J=P&1?-1:1,nt=(X+1)%3,Mt=(X+2)%3;m[0]=m[1]=m[2]=0,g[0]=g[1]=g[2]=0,m[nt]=1,g[Mt]=1;let Ut=ur[y][X===1?J>0?0:2:1],j=ua[Ut];sh||(sh=new Set(Uy.map(me=>ua[me])),Wu=new Set(Fy.map(me=>ua[me])));let pt=sh.has(j)||Wu.has(j)?Xu(S,C,_)*8|0:0,Et=J>0?[[0,0],[1,0],[1,1],[0,1]]:[[0,0],[0,1],[1,1],[1,0]],Ht=0,St=0;for(let me=0;me<4;me++){let Yt=Et[me][0],xe=Et[me][1];p[0]=S,p[1]=C,p[2]=_,p[X]+=J>0?1:0,p[nt]+=Yt,p[Mt]+=xe;let ve=p[1];M&&P===2&&(ve-=.12),L&&(X===1?ve=J>0?C+1:C+.78:ve=p[1]===C?C+.78:C+1),u[me]=[p[0],ve,p[2]];let ie,Ie,ze=p[0]-S,mi=p[1]-C,Te=p[2]-_;if(X===1?(ie=ze,Ie=Te):X===0?(ie=J>0?1-Te:Te,Ie=mi):(ie=J>0?ze:1-ze,Ie=mi),L&&X!==1&&(Ie=Ie*.22+.78),pt)if(X===1&&sh.has(j))for(let ut=pt&3;ut>0;ut--){let tt=ie;ie=Ie,Ie=1-tt}else X!==1&&Wu.has(j)&&pt&4&&(ie=1-ie);f[me]=[ie,Ie],v[0]=V,v[1]=W,v[2]=G;let Wi=Yt?1:-1,De=xe?1:-1,_i=v[0]+m[0]*Wi,Mi=v[1]+m[1]*Wi,bi=v[2]+m[2]*Wi,B=v[0]+g[0]*De,Pi=v[1]+g[1]*De,Ee=v[2]+g[2]*De,Ae=_i+g[0]*De,wt=Mi+g[1]*De,Ge=bi+g[2]*De,Wt=ui[h(_i,Mi,bi)],$t=ui[h(B,Pi,Ee)],D=Wt&&$t?1:ui[h(Ae,wt,Ge)],E=Wt&&$t?0:3-Wt-$t-D,q=0,ct=0,it=0,gt=fa(V,W,G);if(q+=gt>>4,ct+=gt&15,it++,!Wt){let ut=fa(_i,Mi,bi);q+=ut>>4,ct+=ut&15,it++}if(!$t){let ut=fa(B,Pi,Ee);q+=ut>>4,ct+=ut&15,it++}if(!D){let ut=fa(Ae,wt,Ge);q+=ut>>4,ct+=ut&15,it++}if(A||M){let ut=fa(S,C,_);q=Math.max(q/it,ut>>4)*it}d[me]=[j,q/it/15,ct/it/15,M?1:Py[E]],me===0||me===2?Ht+=E:St+=E}let Jt=(A&&!I?4:0)+(Jc[y]?2:0);k.quad(u,f,d,[Oy[P],Jt],Ht<St)}}}return{op:o.out(s,r,a),cut:l.out(s,r,a),wat:c.out(s,r,a)}}function Xu(i,t,e){let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,1440662683)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}var Hn={x:0,y:1,z:0,on:0},By=new Fe(1,1,1),da=class{constructor(){this.root=new yn,this.mats=[],this.p={},this.light=1}mat(t,e){let n=new Xi({color:t});return n.userData.base=new Ct(t),e&&(n.emissive=new Ct(t),n.userData.glow=!0),this.mats.push(n),n}box(t,e,n,s,r,a,o,l,c,h){let u=new Se(By,typeof r=="object"?r:this.mat(r,h));return u.scale.set(e,n,s),u.position.set(a,o,l),u.castShadow=!1,(t||this.root).add(u),c&&(this.p[c]=u),u}pivot(t,e,n,s,r){let a=new yn;return a.position.set(e,n,s),(t||this.root).add(a),r&&(this.p[r]=a),a}shade(t,e,n,s){let r=z.light(Math.floor(t),Math.floor(e),Math.floor(n)),a=Math.pow((r>>4)/15,1.5),o=Math.pow((r&15)/15,1.4);if(Hn.on>.01&&a>.3){if(!(this._st=(this._st||0)+1)||this._st%6===1||this._sun===void 0){let c=z.raycast(t,e+.05,n,Hn.x,Hn.y,Hn.z,40,h=>h!==0&&h!==28&&(Oe[h]||ei[h]===2));this._sunT=c?0:1}this._sun=this._sun===void 0?this._sunT:this._sun+(this._sunT-this._sun)*.15,a*=1-Hn.on*.35*(1-this._sun)}let l=Math.max(.16,Math.pow(a,.75)*1.05);for(let c of this.mats)c.userData.glow||(c.color.copy(c.userData.base).multiplyScalar(l),c.emissive.copy(c.userData.base).multiplyScalar(o*.75+(s||0)),c.emissive.r*=1.3,c.emissive.b*=.7)}setFlash(t){for(let e of this.mats)e.userData.glow||e.emissive.setRGB(t,t*.3,t*.3)}dispose(){for(let t of this.mats)t.dispose()}};function pa(i,t){let e=new da,n=i||"#1c1a22",s="#f4f1e8",r="#d33a2c",a=e.mat(n),o=e.mat(s),l=e.mat(r),c=e.mat("#6b6b70"),h=e.mat(t||"#5a5560"),u=e.pivot(null,0,.18,0,"body");e.box(u,.26,.26,.44,a,0,.1,0),e.box(u,.22,.16,.34,e.mat("#e9dcc0"),0,.02,.04),e.box(u,.1,.08,.1,l,0,-.01,-.2),e.box(u,.27,.07,.16,o,0,.2,.05);let f=e.pivot(u,0,.26,.2,"head");e.box(f,.22,.2,.22,a,0,.04,.02),e.box(f,.23,.1,.14,o,0,0,.05),e.box(f,.24,.035,.18,a,0,-.04,.03),e.box(f,.14,.08,.08,l,0,.1,-.08);let d=e.mat("#0b0a10",!1);e.box(f,.235,.05,.05,d,0,.06,.07),e.box(f,.24,.02,.02,e.mat("#d8d8d8"),0,.075,.085);let p=e.box(f,.06,.06,.2,h,0,.03,.22,"beak");e.box(f,.04,.04,.06,h,0,.02,.34);for(let m of[-1,1]){let g=e.pivot(u,.13*m,.18,.08,m<0?"wingL":"wingR"),_=e.box(g,.04,.16,.38,a,.02*m,-.04,-.12);e.box(g,.045,.03,.3,o,.02*m,-.02,-.12),e.box(g,.045,.03,.26,o,.02*m,-.08,-.15),_.userData.s=m}let v=e.pivot(u,0,.08,-.2,"tail");e.box(v,.16,.04,.26,a,0,0,-.12);for(let m of[-1,1]){let g=e.pivot(null,.07*m,.16,.02,m<0?"legL":"legR");e.box(g,.035,.16,.035,c,0,-.08,0),e.box(g,.05,.02,.09,c,0,-.16,.03)}return e.beakMat=h,e.p.beakMesh=p,e}function zp(){let i=new da,t=i.mat("#5d7ea8"),e=i.mat("#f2efe6"),n=i.mat("#d98a3a"),s=i.mat("#141018"),r=i.pivot(null,0,.16,0,"body");i.box(r,.26,.22,.38,t,0,.08,0),i.box(r,.22,.14,.3,n,0,0,.03);let a=i.pivot(r,0,.2,.17,"head");i.box(a,.22,.18,.2,t,0,.03,.02),i.box(a,.23,.08,.14,e,0,-.03,.05),i.box(a,.235,.035,.2,s,0,.04,.04),i.box(a,.05,.05,.2,i.mat("#3a3a3a"),0,.02,.2),i.box(r,.06,.12,.12,i.mat("#8a5a33"),.15,.04,0);for(let o of[-1,1]){let l=i.pivot(null,.07*o,.13,.02,o<0?"legL":"legR");i.box(l,.035,.13,.035,i.mat("#6b5a4a"),0,-.065,0)}return i}function Bp(i){let t=new da;if(i==="beetle"||i==="minibeetle"||i==="goldbeetle"){let e=i==="minibeetle"?.7:1,n=i==="goldbeetle"?t.mat("#ffd040",!0):t.mat(i==="minibeetle"?"#8a6a40":"#5a3a22"),s=t.mat(i==="goldbeetle"?"#b08a20":"#2a1a10"),r=t.pivot(null,0,.18*e,0,"body");r.scale.setScalar(e),t.box(r,.42,.22,.5,n,0,0,-.02),t.box(r,.02,.23,.5,s,0,.005,-.02),t.box(r,.3,.16,.16,s,0,-.02,.3),t.box(r,.04,.04,.14,s,.08,.02,.42),t.box(r,.04,.04,.14,s,-.08,.02,.42);for(let a=0;a<3;a++)for(let o of[-1,1]){let l=t.pivot(r,.2*o,-.08,-.15+a*.15,"leg"+a+o);t.box(l,.16,.03,.03,s,.08*o,-.04,0)}}else if(i==="wasp"){let e=t.mat("#f2c230"),n=t.mat("#1c1a22"),s=t.pivot(null,0,.2,0,"body");t.box(s,.16,.16,.2,n,0,0,.12),t.box(s,.2,.2,.3,e,0,-.02,-.12),t.box(s,.21,.05,.31,n,0,-.02,-.1),t.box(s,.21,.05,.31,n,0,.06,-.14),t.box(s,.04,.04,.1,n,0,-.06,-.3);for(let r of[-1,1]){let a=t.pivot(s,.08*r,.1,.06,r<0?"wingL":"wingR"),o=t.mat("#e8f4ff");o.transparent=!0,o.opacity=.55,t.box(a,.3,.02,.14,o,.15*r,0,0)}t.box(s,.17,.05,.05,t.mat("#ff3a2a",!0),0,.03,.2)}else if(i==="bat"){let e=t.mat("#4a3a52"),n=t.mat("#6b5878"),s=t.pivot(null,0,.2,0,"body");t.box(s,.2,.24,.2,e,0,0,0),t.box(s,.05,.08,.04,e,.06,.15,.02),t.box(s,.05,.08,.04,e,-.06,.15,.02),t.box(s,.04,.04,.02,t.mat("#ff5a4a",!0),.05,.05,.1),t.box(s,.04,.04,.02,t.mat("#ff5a4a",!0),-.05,.05,.1);for(let r of[-1,1]){let a=t.pivot(s,.1*r,.05,0,r<0?"wingL":"wingR");t.box(a,.4,.02,.24,n,.2*r,0,0)}}else if(i==="snake"){let e=t.mat("#5a9a3a"),n=t.mat("#3a6a2a");for(let s=0;s<6;s++){let r=t.pivot(null,0,.07,.3-s*.16,"seg"+s);t.box(r,.14-s*.012,.12-s*.01,.17,s%2?n:e,0,0,0)}t.box(t.p.seg0,.04,.03,.02,t.mat("#ffd040",!0),.05,.04,.08),t.box(t.p.seg0,.04,.03,.02,t.mat("#ffd040",!0),-.05,.04,.08)}else if(i==="marten"){let e=t.mat("#6b4428"),n=t.mat("#e8c890"),s=t.mat("#1c1a22"),r=t.pivot(null,0,.25,0,"body");t.box(r,.28,.24,.7,e,0,0,0),t.box(r,.22,.12,.2,n,0,-.04,.28);let a=t.pivot(r,0,.08,.42,"head");t.box(a,.24,.2,.26,e,0,0,0),t.box(a,.12,.1,.1,s,0,-.02,.15),t.box(a,.04,.04,.02,t.mat("#ffe060",!0),.07,.04,.13),t.box(a,.04,.04,.02,t.mat("#ffe060",!0),-.07,.04,.13),t.box(r,.12,.12,.4,e,0,.05,-.5);for(let o=0;o<4;o++){let l=t.pivot(r,o%2?.1:-.1,-.12,o<2?.22:-.22,"leg"+o);t.box(l,.08,.2,.08,s,0,-.1,0)}}else if(i==="spider"){let e=t.mat("#2a2030"),n=t.mat("#9a6bd0"),s=t.pivot(null,0,.25,0,"body");t.box(s,.42,.3,.46,e,0,0,-.1),t.box(s,.3,.24,.26,e,0,-.02,.24),t.box(s,.2,.05,.2,n,0,.16,-.1);for(let r of[-1,1])t.box(s,.05,.05,.02,t.mat("#ff3a6a",!0),.06*r,.04,.38);for(let r=0;r<4;r++)for(let a of[-1,1]){let o=t.pivot(s,.18*a,0,.2-r*.14,"leg"+r+a);t.box(o,.42,.04,.04,e,.2*a,.06,0),o.rotation.z=-.5*a}}else if(i==="quail"){let e=t.mat("#8a6a48"),n=t.mat("#d8c098"),s=t.mat("#4a3a2a"),r=t.pivot(null,0,.14,0,"body");t.box(r,.22,.18,.28,e,0,0,0),t.box(r,.18,.1,.2,n,0,-.05,.04);for(let o=0;o<3;o++)t.box(r,.23,.02,.03,s,0,.05,-.08+o*.07);let a=t.pivot(r,0,.1,.13,"head");t.box(a,.13,.12,.12,e,0,.02,.02),t.box(a,.04,.03,.05,t.mat("#3a3028"),0,0,.1),t.box(a,.02,.07,.02,s,0,.1,.04),t.box(a,.135,.02,.02,t.mat("#1c1a22"),0,.04,.06);for(let o of[-1,1]){let l=t.pivot(r,.06*o,-.08,0,"leg"+(o<0?0:1));t.box(l,.03,.08,.03,t.mat("#c08a5a"),0,-.04,0)}}else if(i==="squirrel"){let e=t.mat("#b8582a"),n=t.mat("#efe0c8"),s=t.mat("#1c1a22"),r=t.pivot(null,0,.13,0,"body");t.box(r,.14,.16,.26,e,0,0,0),t.box(r,.1,.08,.16,n,0,-.05,.04);let a=t.pivot(r,0,.09,.15,"head");t.box(a,.13,.12,.13,e,0,0,0);for(let c of[-1,1])t.box(a,.03,.06,.02,e,.04*c,.08,-.02),t.box(a,.025,.025,.02,s,.04*c,.02,.065);let o=t.pivot(r,0,.04,-.13,"tail"),l=t.mat("#8a3a1a");t.box(o,.16,.2,.14,e,0,.1,-.04),t.box(o,.17,.12,.17,l,0,.2,-.02),t.box(o,.15,.08,.12,e,0,.26,.06);for(let c=0;c<4;c++){let h=t.pivot(r,c%2?.05:-.05,-.07,c<2?.08:-.08,"leg"+c);t.box(h,.04,.07,.04,e,0,-.03,0)}}else if(i==="hedgehog"){let e=t.mat("#5a4636"),n=t.mat("#8a7460"),s=t.mat("#c8a888"),r=t.mat("#1c1a22"),a=t.pivot(null,0,.12,0,"body");t.box(a,.3,.18,.34,e,0,.02,-.02);for(let l=0;l<10;l++)t.box(a,.04,.06,.04,l%2?n:e,(l*37%7-3)*.035,.12,(l*53%7-3)*.04);let o=t.pivot(a,0,-.02,.17,"head");t.box(o,.14,.11,.12,s,0,0,.02),t.box(o,.05,.04,.06,s,0,-.02,.1),t.box(o,.03,.03,.02,r,0,-.01,.135);for(let l of[-1,1])t.box(o,.025,.025,.02,r,.04*l,.02,.07);for(let l=0;l<4;l++){let c=t.pivot(a,l%2?.09:-.09,-.08,l<2?.09:-.09,"leg"+l);t.box(c,.05,.05,.05,s,0,-.02,0)}}else if(i==="snail"){let e=t.mat("#a8743a"),n=t.mat("#6b4428"),s=t.mat("#d8c8a8"),r=t.pivot(null,0,.04,0,"body");t.box(r,.1,.05,.3,s,0,-.01,.02),t.box(r,.11,.16,.16,e,0,.09,-.04),t.box(r,.115,.08,.08,n,0,.1,-.04);for(let a of[-1,1])t.box(r,.015,.09,.015,s,.025*a,.06,.15),t.box(r,.025,.025,.025,t.mat("#2a2020"),.025*a,.11,.15)}else if(i==="scorpion"){let e=t.mat("#b07a34"),n=t.mat("#6a4318"),s=t.mat("#ff5a3a",!0),r=t.pivot(null,0,.16,0,"body");t.box(r,.34,.14,.42,e,0,0,0);for(let o=0;o<3;o++)t.box(r,.35,.03,.04,n,0,.06,-.12+o*.12);for(let o of[-1,1])t.box(r,.08,.08,.2,e,.2*o,0,.28),t.box(r,.14,.1,.16,n,.2*o,.01,.42),t.box(r,.04,.04,.03,t.mat("#1c1a22"),.07*o,.07,.21);let a=t.pivot(r,0,.02,-.2,"sting");[[.05,-.08],[.17,-.16],[.3,-.16],[.4,-.07]].forEach(([o,l],c)=>t.box(a,.12-c*.015,.13,.12,c%2?n:e,0,o,l)),t.box(a,.05,.06,.12,s,0,.42,.04);for(let o=0;o<3;o++)for(let l of[-1,1]){let c=t.pivot(r,.17*l,0,.12-o*.12,"leg"+o+l);t.box(c,.22,.03,.03,n,.1*l,-.06,0)}}else if(i==="moth"){let e=t.mat("#d8f0e8"),n=t.mat("#4fd8c8",!0),s=t.mat("#1f4a50"),r=t.pivot(null,0,.2,0,"body");t.box(r,.12,.12,.3,e,0,0,0),t.box(r,.14,.14,.12,s,0,.01,.17);for(let a of[-1,1]){t.box(r,.02,.1,.02,e,.05*a,.11,.2);let o=t.pivot(r,.06*a,.05,0,a<0?"wingL":"wingR");t.box(o,.36,.02,.26,n,.18*a,0,.04),t.box(o,.24,.02,.2,e,.13*a,0,-.16),t.box(o,.09,.025,.09,s,.22*a,0,.05)}}else if(i==="toad"){let e=t.mat("#6a7a3a"),n=t.mat("#b8b878"),s=t.mat("#4a5628"),r=t.pivot(null,0,.17,0,"body");t.box(r,.42,.24,.42,e,0,0,0),t.box(r,.38,.12,.36,n,0,-.08,.05),t.box(r,.36,.14,.16,e,0,.03,.27);for(let a=0;a<6;a++)t.box(r,.06,.04,.06,s,(a*37%7-3)*.05,.13,(a*23%7-3)*.05);for(let a of[-1,1])t.box(r,.1,.1,.1,e,.13*a,.15,.2),t.box(r,.05,.06,.03,t.mat("#ffc040",!0),.13*a,.16,.255),t.box(r,.12,.12,.24,s,.23*a,-.08,-.08),t.box(r,.08,.1,.1,s,.18*a,-.1,.2)}else if(i==="hawklet"){let e=t.mat("#7d8794"),n=t.mat("#e0dcd4"),s=t.mat("#ffb000",!0),r=t.pivot(null,0,.25,0,"body");t.box(r,.26,.24,.5,e,0,0,0),t.box(r,.22,.14,.36,n,0,-.06,.02);let a=t.pivot(r,0,.12,.26,"head");t.box(a,.2,.18,.2,e,0,0,0),t.box(a,.06,.06,.1,t.mat("#3a3a3a"),0,-.02,.13),t.box(a,.21,.04,.04,s,0,.03,.08);for(let o of[-1,1]){let l=t.pivot(r,.13*o,.06,0,o<0?"wingL":"wingR");t.box(l,.55,.03,.3,e,.27*o,0,0)}t.box(r,.16,.03,.3,e,0,.03,-.38)}return t}function Hp(i){let t=new da;if(i==="queen"){let e=t.mat("#4a2a14"),n=t.mat("#1e120c"),s=t.mat("#ffd040",!0),r=t.pivot(null,0,.9,0,"body");t.box(r,1.8,1.1,2.4,e,0,0,-.2),t.box(r,.06,1.12,2.4,n,0,.01,-.2),t.box(r,1.3,.8,.9,n,0,-.1,1.3),t.box(r,.12,.12,.8,n,.35,.1,1.9),t.box(r,.12,.12,.8,n,-.35,.1,1.9);for(let a=0;a<5;a++)t.box(r,.16,.3,.16,s,-.4+a*.2,.45,1.3);for(let a of[-1,1])t.box(r,.18,.14,.04,t.mat("#ff3a2a",!0),.35*a,.05,1.76);for(let a=0;a<3;a++)for(let o of[-1,1]){let l=t.pivot(r,.9*o,-.35,-.7+a*.7,"leg"+a+o);t.box(l,.9,.12,.12,n,.4*o,-.25,0),l.rotation.z=-.5*o}}else if(i==="owl"){let e=t.mat("#8a6a48"),n=t.mat("#c9b08a"),s=t.mat("#2a1e16"),r=t.mat("#ff9a20",!0),a=t.pivot(null,0,1,0,"body");t.box(a,1.3,1.6,1.1,e,0,0,0),t.box(a,1,1.1,.2,n,0,-.15,.5);let o=t.pivot(a,0,1.05,.05,"head");t.box(o,1.2,.9,1,e,0,0,0);for(let l of[-1,1])t.box(o,.36,.36,.06,n,.28*l,0,.5),t.box(o,.2,.2,.06,r,.28*l,0,.53),t.box(o,.08,.1,.06,s,.28*l,0,.56),t.box(o,.14,.3,.14,e,.45*l,.55,0);t.box(o,.12,.2,.14,t.mat("#3a3a3a"),0,-.2,.56);for(let l of[-1,1]){let c=t.pivot(a,.65*l,.4,0,l<0?"wingL":"wingR");t.box(c,1.4,.12,.9,e,.7*l,0,0),t.box(c,1.2,.13,.3,n,.7*l,0,-.3)}}else if(i==="worm"){let e=t.mat("#c87a6a"),n=t.mat("#a05a4a");for(let s=0;s<14;s++){let r=new yn;t.root.add(r),t.p["seg"+s]=r;let a=s===0?1.4:1.25-s*.04;if(t.box(r,a,a,a,s%2?n:e,0,0,0),s===0){for(let o of[-1,1])t.box(r,.18,.18,.05,t.mat("#ffe060",!0),.35*o,.25,.71);t.box(r,.9,.3,.06,t.mat("#2a0a0a"),0,-.25,.71);for(let o=0;o<4;o++)t.box(r,.08,.14,.06,t.mat("#f4f1e8"),-.3+o*.2,-.12,.73)}}}else if(i==="hawk"){let e=t.mat("#5a6370"),n=t.mat("#e0dcd4"),s=t.mat("#ffb000",!0),r=t.mat("#ffd040",!0),a=t.pivot(null,0,1,0,"body");t.box(a,1,.9,1.9,e,0,0,0),t.box(a,.85,.55,1.3,n,0,-.25,.1);for(let l=0;l<4;l++)t.box(a,.86,.06,.1,t.mat("#8a7a6a"),0,-.25,-.3+l*.25);let o=t.pivot(a,0,.45,1,"head");t.box(o,.8,.7,.8,e,0,0,0),t.box(o,.25,.25,.4,t.mat("#3a3a3a"),0,-.1,.5),t.box(o,.82,.12,.12,s,0,.12,.35);for(let l=0;l<3;l++)t.box(o,.14,.22,.14,r,-.22+l*.22,.45,0);for(let l of[-1,1]){let c=t.pivot(a,.5*l,.25,0,l<0?"wingL":"wingR");t.box(c,2.4,.1,1.1,e,1.2*l,0,0);for(let h=0;h<4;h++)t.box(c,.5,.11,.18,n,(1.8+h*.05)*l,0,-.35+h*.25)}t.box(a,.6,.08,1,e,0,.1,-1.3)}return t}var Hy={stone:[3.2,.2,.12,.5],deeprock:[3.4,.2,.1,.55],bedrock:[3.8,.22,.05,.6],gravel:[3.6,.22,.06,.6],amber:[2.2,.1,.55,.3],iron:[2.6,.16,.35,.4],crystal:[1.6,.08,.9,.2],dirt:[2.6,.24,.03,.45],mud:[1.8,.18,.35,.35],sand:[1.4,.26,.04,.25],clay:[1.6,.16,.1,.3],snow:[.9,.12,.25,.15],snow_side:[1.6,.16,.15,.3],ice:[.8,.06,.85,.1],grass_top:[2.4,.22,.06,.45],grass_side:[2.4,.2,.05,.45],swamp_top:[2.2,.2,.2,.4],swamp_side:[2.2,.2,.1,.4],oak_side:[3.6,.18,.04,.6],pine_side:[3.6,.18,.04,.6],birch_side:[2.4,.14,.08,.45],rot_side:[3.4,.2,.04,.6],oak_top:[2.2,.14,.06,.4],birch_top:[2.2,.14,.06,.4],pine_top:[2.2,.14,.06,.4],rot_top:[2.4,.16,.04,.45],plank:[2,.12,.1,.4],darkplank:[2,.12,.12,.4],lightplank:[2,.12,.1,.4],platform:[2,.12,.1,.4],leaves:[2,.16,.18,.4],pineleaf:[2,.16,.16,.4],birchleaf:[2,.16,.18,.4],autumnleaf:[2,.16,.18,.4],brick:[3,.18,.06,.6],stonebrick:[3,.18,.08,.6],mossbrick:[3,.2,.06,.6],smoothstone:[1.4,.1,.2,.35],sandstone:[2.2,.18,.05,.45],sandstone_top:[1.8,.16,.05,.4],cherryleaf:[2,.16,.18,.4],glowleaf:[2,.16,.3,.4],cherry_side:[2.8,.16,.06,.5],glow_side:[3.2,.16,.14,.55],glowmoss_top:[2.4,.22,.15,.45],glowmoss_side:[2.4,.2,.08,.45],cactus_side:[2.6,.14,.2,.45],mossstone:[3.2,.22,.08,.55],shrine_side:[3,.14,.25,.5],shrineoff_side:[3,.14,.1,.5],glass:[.6,.02,1,0],water:[.5,.04,1,0],lantern:[1.6,.06,.6,.3],chest_top:[2.2,.1,.2,.45],chest_side:[2.2,.1,.2,.45],nest_side:[3,.2,.04,.55],nest_top:[3,.2,.04,.55]},Vy=[1.8,.12,.08,.35];function Gy(i,t,e){let n=mulberry32(e),s=new Float32Array(t*t);for(let o=0;o<s.length;o++)s[o]=n();let r=new Float32Array(i*i),a=t/i;for(let o=0;o<i;o++)for(let l=0;l<i;l++){let c=l*a,h=o*a,u=Math.floor(c),f=Math.floor(h),d=c-u,p=h-f;d=d*d*(3-2*d),p=p*p*(3-2*p);let v=(u+1)%t,m=(f+1)%t,g=s[f*t+u],_=s[f*t+v],S=s[m*t+u],w=s[m*t+v];r[o*i+l]=g+(_-g)*d+(S-g)*p+(g-_-S+w)*d*p}return r}function Vp(i,t){let e=new Float32Array(i*i),n=.5,s=0;for(let r=8,a=0;r<=i;r*=2,a++){let o=Gy(i,r,t+a*101);for(let l=0;l<e.length;l++)e[l]+=o[l]*n;s+=n,n*=.62}for(let r=0;r<e.length;r++)e[r]/=s;return e}function Wy(i){let t=i*i,e=t*i;return[(-e+2*t-i)*.5,(3*e-5*t+2)*.5,(-3*e+4*t+i)*.5,(e-t)*.5]}function Gp(i,t,e,n){let s=t.length,r=n/e,a=n*n,o=new Uint8Array(a*4*s),l=new Uint8Array(a*4*s),c=Vp(n,777),h=Vp(n,4242),u=[],f=[];for(let S=0;S<n;S++){let w=(S+.5)/r-.5,C=Math.floor(w);u.push(Wy(w-C)),f.push(C)}let d=new Float32Array(a*4),p=new Float32Array(a),v=new Float32Array(a),m=new Float32Array(a),g=S=>(S%e+e)%e,_=S=>S+n&n-1;for(let S=0;S<s;S++){let w=t[S],C=Hy[w]||Vy,y=S*e*e*4,x=w!=="water"&&w!=="glass";for(let A=0;A<n;A++){let L=u[A],k=f[A];for(let P=0;P<n;P++){let N=u[P],V=f[P],W=0,G=0,at=0,X=0;for(let Mt=0;Mt<4;Mt++){let Ut=g(k-1+Mt)*e;for(let j=0;j<4;j++){let pt=N[j]*L[Mt],Et=y+(Ut+g(V-1+j))*4;W+=i[Et]*pt,G+=i[Et+1]*pt,at+=i[Et+2]*pt,X+=i[Et+3]*pt}}let J=y+(Math.floor(A/r)*e+Math.floor(P/r))*4,nt=(A*n+P)*4;d[nt]=W*.75+i[J]*.25,d[nt+1]=G*.75+i[J+1]*.25,d[nt+2]=at*.75+i[J+2]*.25,d[nt+3]=X*.6+i[J+3]*.4}}for(let A=0;A<a;A++)v[A]=(d[A*4]*.3+d[A*4+1]*.55+d[A*4+2]*.15)/255;let M=Math.max(1,r|0);for(let A=0;A<n;A++)for(let L=0;L<n;L++){let k=0,P=0;for(let N=-M;N<=M;N+=M)for(let V=-M;V<=M;V+=M)k+=v[_(A+N)*n+_(L+V)],P++;m[A*n+L]=k/P}for(let A=0;A<a;A++)p[A]=v[A]*.8+m[A]*.2+(c[A]-.5)*C[1]*1.6;for(let A=0;A<a;A++){let L=A*4,k=Math.min(0,v[A]-m[A])*C[3]*2.2,P=Math.max(.55,1+(c[A]-.5)*C[1]*1.4+(h[A]-.5)*C[1]*.6+k),N=S*a*4+L;o[N]=Math.min(255,d[L]*P),o[N+1]=Math.min(255,d[L+1]*P),o[N+2]=Math.min(255,d[L+2]*P),o[N+3]=x?d[L+3]>127?255:0:Math.max(0,Math.min(255,d[L+3]))}let I=C[0]*r*.5;for(let A=0;A<n;A++)for(let L=0;L<n;L++){let k=_(L-1),P=_(L+1),N=_(A-1)*n,V=_(A+1)*n,W=A*n,G=p[N+P]+2*p[W+P]+p[V+P]-(p[N+k]+2*p[W+k]+p[V+k]),at=p[V+k]+2*p[V+L]+p[V+P]-(p[N+k]+2*p[N+L]+p[N+P]),X=-G*I,J=-at*I,nt=1,Mt=1/Math.hypot(X,J,nt);X*=Mt,J*=Mt,nt*=Mt;let Ut=S*a*4+(W+L)*4;l[Ut]=(X*.5+.5)*255,l[Ut+1]=(J*.5+.5)*255,l[Ut+2]=(nt*.5+.5)*255,l[Ut+3]=Math.max(0,Math.min(255,C[2]*255*(.55+v[W+L]*.9)))}}return{albedo:o,normal:l}}var Xy={uniforms:{tDiffuse:{value:null},uVig:{value:.32},uWarm:{value:0},uHurt:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uVig; uniform float uWarm; uniform float uHurt; varying vec2 vUv;
  void main() {
    vec4 c = texture2D(tDiffuse, vUv);
    vec2 d = vUv - 0.5; float v = 1.0 - dot(d, d) * 2.2;
    c.rgb *= mix(1.0, clamp(v, 0.0, 1.0), uVig);
    float l = dot(c.rgb, vec3(0.299, 0.587, 0.114));
    c.rgb = mix(vec3(l), c.rgb, 1.08);                       // etwas kr\xE4ftigere Farben
    c.rgb *= vec3(1.0 + uWarm * 0.06, 1.0, 1.0 - uWarm * 0.06); // warmes Abendlicht
    c.rgb = mix(c.rgb, c.rgb * vec3(1.4, 0.45, 0.4), uHurt * (1.0 - v) * 1.4);
    gl_FragColor = c;
  }`},qy={uniforms:{tDiffuse:{value:null},uSun:{value:new Vt(.5,.5)},uStr:{value:0},uCol:{value:new H(1,.9,.7)},uAsp:{value:1.33}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 uSun; uniform float uStr; uniform vec3 uCol; uniform float uAsp; varying vec2 vUv;
  float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  void main() {
    vec4 c = texture2D(tDiffuse, vUv);
    if (uStr > 0.001) {
      vec2 st = (uSun - vUv) * (0.85 / 28.0);
      vec2 uv = vUv + st * h(gl_FragCoord.xy);
      float acc = 0.0, w = 1.0;
      for (int i = 0; i < 28; i++) {
        uv += st;
        vec3 s = texture2D(tDiffuse, clamp(uv, 0.001, 0.999)).rgb;
        float near = 1.0 - smoothstep(0.02, 0.3, length((uv - uSun) * vec2(uAsp, 1.0)));
        acc += smoothstep(0.7, 1.3, dot(s, vec3(0.3, 0.55, 0.15))) * near * w;
        w *= 0.955;
      }
      float fall = 1.0 - smoothstep(0.0, 0.9, length((uSun - vUv) * vec2(1.6, 1.0)));
      c.rgb += uCol * acc / 28.0 * uStr * (0.5 + fall * 1.5);
    }
    gl_FragColor = c;
  }`},Ky={uniforms:{tDiffuse:{value:null},uRes:{value:new Vt(1,1)},uTime:{value:0},uSat:{value:1},uCon:{value:1},uBri:{value:1},uGamma:{value:1},uTint:{value:new H(1,1,1)},uLift:{value:new H(0,0,0)},uPoster:{value:0},uGrain:{value:0},uChroma:{value:0},uPixel:{value:0},uEdge:{value:0},uScan:{value:0},uSepia:{value:0},uSharp:{value:0},uLetter:{value:0},uMode:{value:0},uWaveUV:{value:0},uFade:{value:0},uVig:{value:0},uSplit:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uTime;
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
  }`};var Yy=`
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
  vec3 w = (modelMatrix * vec4(p0, 1.0)).xyz; // Weltposition (Mesh liegt relativ zum Abschnitt)
  float fl = aS.y;
  float wind = mod(fl, 2.0);
  float leaf = step(3.5, fl);
  #ifdef WATER
    p.y += (sin(uTime * 1.6 + w.x * 0.9 + w.z * 0.6) * 0.04 + sin(uTime * 2.3 - w.z * 1.3) * 0.025) * step(0.5, fract(p0.y)) * uWave;
  #endif
  if (wind > 0.5) {
    float s = sin(uTime * 2.1 + w.x * 0.8 + w.z * 0.55) + sin(uTime * 3.3 + w.z * 1.1) * 0.4;
    p.x += s * 0.07 * uv.y * uWave; p.z += s * 0.05 * uv.y * uWave;
  }
  if (leaf > 0.5) {
    p.x += sin(uTime * 1.3 + w.y * 0.7 + w.z * 0.4) * 0.035 * uWave;
    p.z += cos(uTime * 1.1 + w.x * 0.6) * 0.03 * uWave;
  }
  vUv = uv; vLayer = aL.x; vSky = aL.y * (1.0 / 255.0); vBlk = aL.z * (1.0 / 255.0); vAO = aL.w * (1.0 / 255.0); vShade = aS.x * (1.0 / 255.0); vFlags = fl;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vDist = length(mv.xyz);
  vWPos = (modelMatrix * vec4(p, 1.0)).xyz;
  gl_Position = projectionMatrix * mv;
}`,Zy=`
in vec4 aL;
out vec2 vUv; out float vLayer;
void main() { vUv = uv; vLayer = aL.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position * (1.0 / 64.0), 1.0); }`,Jy=`
precision highp sampler2DArray;
uniform sampler2DArray uTex;
in vec2 vUv; in float vLayer;
layout(location = 0) out vec4 fragColor;
void main() { if (texture(uTex, vec3(vUv, vLayer)).a < 0.5) discard; fragColor = vec4(1.0); }`,$y=`
precision highp sampler2DArray;
uniform sampler2DArray uTex;
uniform vec3 uSkyCol; uniform vec3 uAmb; uniform vec3 uTorch; uniform vec3 uFogCol;
uniform float uFogFar; uniform float uTime; uniform float uUnder; uniform float uFlash; uniform float uDbg;
layout(location = 0) out vec4 fragColor;
uniform sampler2D uShadowMap; uniform mat4 uShadowM; uniform float uShadowOn; uniform vec3 uSunDirW;
#ifdef HD
uniform sampler2DArray uNrm; uniform vec3 uLDir; uniform vec3 uLCol; uniform vec3 uZen; uniform vec3 uHor; uniform float uDay;
vec3 skyRefl(vec3 d) {
  float y = clamp(d.y, 0.0, 1.0);
  vec3 c = mix(uHor, uZen, pow(y, 0.5));
  float sd = max(dot(d, uSunDirW), 0.0);
  return c + uLCol * (pow(sd, 400.0) * 6.0 + pow(sd, 12.0) * 0.25) * uDay;
}
#endif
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
  #ifdef HD
    vec3 V = normalize(cameraPosition - vWPos);
    vec3 Ng = normalize(cross(dFdx(vWPos), dFdy(vWPos)));
    if (dot(Ng, V) < 0.0) Ng = -Ng;
    vec3 N = Ng; float spec = 0.0;
    #ifdef WATER
      // Wellen: zwei wandernde Rauschfelder als Normale
      vec2 wp = vWPos.xz;
      float e = 0.08;
      #define WH(q) (vnoise((q) * 1.3 + vec2(uTime * 0.35, uTime * 0.2)) * 0.6 + vnoise((q) * 3.1 - vec2(uTime * 0.5, -uTime * 0.27)) * 0.3 + vnoise((q) * 7.0 + vec2(uTime * 0.8, uTime * 0.6)) * 0.1)
      float h0 = WH(wp), hx = WH(wp + vec2(e, 0.0)), hz = WH(wp + vec2(0.0, e));
      if (Ng.y > 0.5) N = normalize(vec3(-(hx - h0) / e * 0.22, 1.0, -(hz - h0) / e * 0.22));
      spec = 1.0;
    #else
      vec3 dp1 = dFdx(vWPos), dp2 = dFdy(vWPos); vec2 du1 = dFdx(vUv), du2 = dFdy(vUv);
      // Feine Oberfl\xE4che nur in der N\xE4he, in der Ferne sieht man sie nicht
      if (vDist < 42.0) {
      vec3 p2 = cross(dp2, Ng), p1 = cross(Ng, dp1);
      vec3 T = p2 * du1.x + p1 * du2.x, Bt = p2 * du1.y + p1 * du2.y;
      float im = inversesqrt(max(max(dot(T, T), dot(Bt, Bt)), 1e-12));
      vec4 nm = textureGrad(uNrm, vec3(vUv, vLayer), du1, du2);
      vec3 tn = nm.xyz * 2.0 - 1.0;
      N = normalize(mix(T * im * tn.x + Bt * im * tn.y + Ng * tn.z, Ng, smoothstep(30.0, 42.0, vDist)));
      spec = nm.a;
      }
    #endif
  #endif
  #ifndef WATER
    // gro\xDFfl\xE4chige Farbvariation, damit sich Gras, Sand und Fels nicht sichtbar wiederholen
    vec2 mp = vWPos.xz * 0.045 + vec2(vWPos.y * 0.02);
    albedo *= 0.9 + 0.2 * vnoise(mp + vnoise(mp * 2.7) * 0.8);
    #ifdef HD
      // nat\xFCrlichere, etwas ged\xE4mpfte Farben
      albedo = mix(vec3(dot(albedo, vec3(0.3, 0.55, 0.15))), albedo, 0.86);
    #endif
  #endif
  // Sonnenschatten aus der Schattenkarte (4 Proben, weiche Kanten)
  float sunVis = 1.0;
  if (uShadowOn > 0.01 && vSky > 0.3) {
    vec3 N = normalize(cross(dFdx(vWPos), dFdy(vWPos)));
    vec4 sh = uShadowM * vec4(vWPos + N * 0.06 + uSunDirW * 0.04, 1.0);
    vec3 sc = sh.xyz / sh.w;
    if (sc.x > 0.0 && sc.x < 1.0 && sc.y > 0.0 && sc.y < 1.0 && sc.z < 1.0) {
      float s = 0.0;
      #ifdef HD
      const vec2 PD[8] = vec2[8](vec2(-0.6, -0.3), vec2(0.4, -0.7), vec2(0.8, 0.2), vec2(-0.2, 0.8), vec2(-0.9, 0.5), vec2(0.1, 0.1), vec2(0.6, 0.85), vec2(-0.5, -0.95));
      float rot = h21(gl_FragCoord.xy) * 6.283;
      mat2 RM = mat2(cos(rot), sin(rot), -sin(rot), cos(rot));
      int taps = vDist < 18.0 ? 8 : 3;
      for (int i = 0; i < taps; i++) s += step(sc.z - 0.0004, textureLod(uShadowMap, sc.xy + RM * PD[i] * (1.6 / SMSZ), 0.0).r);
      s /= float(taps);
      #else
      for (int i = 0; i < 4; i++) {
        vec2 o = vec2(float(i % 2) - 0.5, float(i / 2) - 0.5) * (1.2 / 1024.0);
        s += step(sc.z - 0.0006, texture(uShadowMap, sc.xy + o).r);
      }
      s *= 0.25;
      #endif
      float ndl = dot(N, uSunDirW);
      float facing = mod(floor(vFlags / 1.0), 2.0) > 0.5 ? 1.0 : smoothstep(-0.05, 0.2, ndl);
      float edge = smoothstep(0.0, 0.08, min(min(sc.x, 1.0 - sc.x), min(sc.y, 1.0 - sc.y)));
      sunVis = mix(1.0, min(s, facing), edge);
    }
  }
  float blk = pow(vBlk, 2.1) * 1.15;
  #ifdef HD
    float sky = pow(vSky, 1.6);
    // ohne Schattenkarte: Sonne nur dort, wo freier Himmel ist
    float sunM = uShadowOn > 0.01 ? mix(smoothstep(0.7, 1.0, vSky), sunVis, uShadowOn) : smoothstep(0.75, 1.0, vSky);
    float foliage = step(0.5, mod(vFlags, 2.0)) + step(3.5, vFlags);
    float ndg = dot(Ng, uLDir);
    float ndl = max(dot(N, uLDir), 0.0) * smoothstep(-0.03, 0.15, ndg);
    if (foliage > 0.5) ndl = 0.35 + 0.65 * max(dot(N, uLDir), 0.0) * 0.8 + 0.25 * max(-ndg, 0.0);
    vec3 sunL = uLCol * ndl * sunM;
    vec3 hemi = uSkyCol * sky * (0.6 + 0.4 * N.y) * 0.58;
    float aoF = mix(1.0, vShade, 0.35) * vAO;
    vec3 light = (sunL + hemi + uAmb * (0.4 + 0.6 * sky)) * aoF + uTorch * blk * vAO + vec3(uFlash) * sky;
    vec3 col = albedo * light;
    // Glanzlicht der Sonne
    vec3 H = normalize(uLDir + V);
    float sp = pow(max(dot(N, H), 0.0), mix(24.0, 220.0, spec)) * spec * sunM * step(0.0, ndg);
    col += uLCol * sp * (0.4 + spec * 1.6);
  #else
  float sky = pow(vSky, 1.6) * (1.0 - uShadowOn * 0.5 * (1.0 - sunVis));
  vec3 light = uSkyCol * sky + uTorch * blk + uAmb * (0.35 + 0.65 * sky) + vec3(uFlash) * sky;
  light *= vAO * vShade;
  vec3 col = albedo * light;
  #endif
  float glow = mod(floor(vFlags / 2.0), 2.0);
  if (glow > 0.5) {
    float lum = max(albedo.r, max(albedo.g, albedo.b));
    // Laub und Pflanzen glimmen am Tag nur schwach und werden nachts hell
    float soft = step(0.5, mod(vFlags, 2.0)) + step(3.5, vFlags);
    float dayL = clamp(dot(uSkyCol, vec3(0.45)) * vSky, 0.0, 1.0);
    col += albedo * (soft > 0.5 ? mix(0.75, 0.05, dayL) : 2.2) * smoothstep(0.42, 0.95, lum);
  }
  float alpha = 1.0;
  #if defined(WATER) && defined(HD)
    float fres = 0.02 + 0.98 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
    vec3 refl = skyRefl(reflect(-V, N)) * (0.25 + 0.75 * sky);
    vec3 deep = vec3(0.02, 0.09, 0.12) * (light + 0.05);
    col = mix(albedo * light * 0.55 + deep, refl, clamp(fres * 1.4, 0.0, 1.0) * smoothstep(0.2, 0.9, vSky));
    col += uLCol * pow(max(dot(reflect(-uLDir, N), V), 0.0), 300.0) * 3.0 * sunM;
    alpha = clamp(0.72 + fres * 0.6, 0.0, 0.97);
  #elif defined(WATER)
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
  #ifdef HD
    vec3 vd = normalize(vWPos - cameraPosition);
    fogCol += uLCol * pow(max(dot(vd, uLDir), 0.0), 6.0) * 0.35 * uDay;
    // Bodennebel in T\xE4lern
    fog = clamp(fog + (1.0 - exp(-vDist * 0.004)) * smoothstep(46.0, 30.0, vWPos.y) * 0.18 * uDay, 0.0, 1.0);
  #endif
  if (uUnder > 0.5) { fog = clamp(vDist / 18.0, 0.0, 1.0); fogCol = vec3(0.05, 0.16, 0.3) * (0.3 + uSkyCol.g); }
  col = mix(col, fogCol, fog);
  fragColor = vec4(col, alpha);
  if (uDbg > 0.5) fragColor = vec4(vec3(sunVis), 1.0);
}`,jy=`
out vec3 vDir;
void main() { vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`,Qy=`
uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uSunDir; uniform vec3 uSunCol; uniform float uNight; uniform float uTime; uniform float uWet;
float h2(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1.0, 0.0)), f.x), mix(h2(i + vec2(0.0, 1.0)), h2(i + vec2(1.0, 1.0)), f.x), f.y); }
float cfbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { v += vn(p) * a; p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; } return v; }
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
  #ifdef HD
  // Luftperspektive: Dunst \xFCber dem Horizont, Lichthof um die Sonne
  col += uSunCol * pow(max(sd, 0.0), 3.0) * 0.12 * (1.0 - uNight);
  if (d.y > 0.0) {
    vec2 cp = d.xz / (d.y + 0.1) * 1.4 + vec2(uTime * 0.01, uTime * 0.004);
    float n = cfbm(cp);
    float cov = mix(0.55, 0.32, uWet);
    float dens = smoothstep(cov, cov + 0.3, n) * smoothstep(0.0, 0.22, d.y);
    float n2 = cfbm(cp + uSunDir.xz * 0.08);
    float lit = clamp(0.75 + (n - n2) * 5.0, 0.25, 1.25);
    vec3 shadowC = mix(uHorizon, uZenith, 0.35) * 0.75;
    vec3 litC = mix(uSunCol * 0.9 + vec3(0.25), vec3(0.07, 0.085, 0.13), uNight);
    vec3 cc = mix(shadowC, litC, lit * (1.0 - uWet * 0.6));
    cc += uSunCol * pow(max(sd, 0.0), 8.0) * 0.8 * (1.0 - dens) * (1.0 - uNight);
    col = mix(col, cc, dens * 0.95);
  }
  #endif
  fragColor = vec4(col, 1.0);
}`,Lt={renderer:null,scene:null,camera:null,composer:null,bloom:null,matOp:null,matCut:null,matWat:null,sky:null,clouds:null,sections:new Map,spiral:[],rd:112,uniforms:null,hemi:null,sun:null,buildBudget:3,init(i){let t=this.renderer=new qc({canvas:i,antialias:!1,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio,1)*(opts.res3||1)),t.setSize(innerWidth,innerHeight,!1),t.toneMapping=Qs,t.toneMappingExposure=1,t.outputColorSpace=We,this.scene=new Ys,this.camera=new Oi(opts.fov3||72,innerWidth/innerHeight,.05,900),this.hd=this.hdLevel(),this.uniforms={uTex:{value:null},uNrm:{value:null},uLDir:{value:new H(0,1,0)},uLCol:{value:new Ct(1,1,1)},uZen:{value:new Ct},uHor:{value:new Ct},uDay:{value:1},uTime:{value:0},uSkyCol:{value:new Ct(1,1,1)},uAmb:{value:new Ct(.1,.1,.12)},uTorch:{value:new Ct(1.3,.82,.45)},uFogCol:{value:new Ct(.6,.75,.9)},uFogFar:{value:100},uUnder:{value:0},uFlash:{value:0},uDbg:{value:0},uWave:{value:1},uShadowMap:{value:null},uShadowM:{value:new pe},uShadowOn:{value:0},uSunDirW:{value:new H(0,1,0)}};let e=this.hd>=2?2048:1024;this.smSize=e,this.shadowRT=new He(e,e,{depthBuffer:!0}),this.shadowRT.depthTexture=new cn(e,e,qi),this.shadowRT.depthTexture.minFilter=this.shadowRT.depthTexture.magFilter=be,this.uniforms.uShadowMap.value=this.shadowRT.depthTexture,this.shadowCam=new as(-44,44,44,-44,.5,200),this.shadowCam.layers.set(1),this.depthMat=new qe({glslVersion:nr,vertexShader:Zy,fragmentShader:Jy,uniforms:{uTex:{value:null}},side:Je}),this.setAtlas(),this.shadowFrame=0;let n=(s,r)=>new qe(Object.assign({glslVersion:nr,vertexShader:Yy,fragmentShader:$y,uniforms:this.uniforms,defines:Object.assign(this.hdDefs(),s)},r));this.matOp=n({},{}),this.matCut=n({},{side:Je}),this.matWat=n({WATER:1},{transparent:!0,depthWrite:!1,side:Je}),this.skyU={uZenith:{value:new Ct},uHorizon:{value:new Ct},uSunDir:{value:new H(0,1,0)},uSunCol:{value:new Ct(1,.9,.7)},uNight:{value:0},uTime:{value:0},uWet:{value:0}},this.uniforms.uZen.value=this.skyU.uZenith.value,this.uniforms.uHor.value=this.skyU.uHorizon.value,this.sky=new Se(new Za(500,32,16),new qe({glslVersion:nr,vertexShader:jy,fragmentShader:Qy,uniforms:this.skyU,side:vi,depthWrite:!1,defines:this.hdDefs()})),this.sky.renderOrder=-10,this.sky.frustumCulled=!1,this.scene.add(this.sky),this.buildClouds(),this.hemi=new Js(13624575,4864554,1.2),this.scene.add(this.hemi),this.sun=new $s(16773336,1.8),this.scene.add(this.sun),this.scene.add(this.sun.target),this.composer=new eh(t,new He(innerWidth,innerHeight,{type:je})),this.composer.addPass(new ih(this.scene,this.camera)),this.bloom=new ca(new Vt(innerWidth,innerHeight),.38,.45,1.05),this.composer.addPass(this.bloom),this.rays=new Fs(qy),this.rays.enabled=!1,this.composer.addPass(this.rays),this.grade=new Fs(Xy),this.composer.addPass(this.grade),this.composer.addPass(new nh),this.look=new Fs(Ky),this.look.enabled=!1,this.composer.addPass(this.look),this.pack={fog:1,shadows:!1,exposure:1,bloom:null},this.applyOpts(),addEventListener("resize",()=>this.resize())},hdLevel(){return opts.hd3===void 0?2:opts.hd3},hdDefs(){return this.hd>0?{HD:1,SMSZ:(this.smSize||1024).toFixed(1)}:{}},hdBuildMs:0,setAtlas(){let i=performance.now(),{data:t,count:e}=Up(),n=32,s=t,r=null;if(this.hd>0){n=this.hd>=2?128:64;let o=Gp(t,Ki,32,n);s=o.albedo,r=o.normal}let a=(o,l)=>{let c=new Ks(o,n,n,e);return c.format=tn,c.type=Ri,c.magFilter=this.hd>0?xi:be,c.minFilter=this.hd>0?bn:er,c.generateMipmaps=!0,c.anisotropy=this.hd>0?8:4,c.colorSpace=l?We:Sn,c.needsUpdate=!0,c};this.atlas&&this.atlas.dispose(),this.nrmTex&&(this.nrmTex.dispose(),this.nrmTex=null),this.atlas=a(s,!0),r&&(this.nrmTex=a(r,!1)),this.uniforms.uTex.value=this.atlas,this.uniforms.uNrm.value=this.nrmTex||this.atlas,this.depthMat&&(this.depthMat.uniforms.uTex.value=this.atlas),this.hdBuildMs=Math.round(performance.now()-i)},setHD(i){if(i===this.hd)return;this.hd=i;let t=i>=2?2048:1024;t!==this.smSize&&(this.smSize=t,this.shadowRT.dispose(),this.shadowRT=new He(t,t,{depthBuffer:!0}),this.shadowRT.depthTexture=new cn(t,t,qi),this.shadowRT.depthTexture.minFilter=this.shadowRT.depthTexture.magFilter=be,this.uniforms.uShadowMap.value=this.shadowRT.depthTexture),this.setAtlas();for(let[e,n]of[[this.matOp,{}],[this.matCut,{}],[this.matWat,{WATER:1}]])e.defines=Object.assign(this.hdDefs(),n),e.needsUpdate=!0;this.sky.material.defines=this.hdDefs(),this.sky.material.needsUpdate=!0,this.clouds&&(this.clouds.visible=i===0)},applyOpts(){this.rd=opts.rd3||96,this.uniforms.uFogFar.value=this.rd*.92*(this.pack?this.pack.fog:1),this.camera.far=Math.max(600,this.rd*3),this.camera.fov=opts.fov3||72,this.camera.updateProjectionMatrix(),this.bloom.enabled=opts.bloom3!==!1&&!(this.pack&&this.pack.bloom&&this.pack.bloom[0]<=0);let i=this.pack&&this.pack.bloom||[.38,.45,1.05];this.bloom.strength=i[0],this.bloom.radius=i[1],this.bloom.threshold=i[2],this.renderer.toneMappingExposure=this.pack?this.pack.exposure:1,this.applyScale();let t=Math.ceil(this.rd/Kt)+1;this.spiral=[];for(let e=-t;e<=t;e++)for(let n=-t;n<=t;n++)n*n+e*e<=t*t&&this.spiral.push([n,e,n*n+e*e]);this.spiral.sort((e,n)=>e[2]-n[2])},dynScale:1,applyScale(){this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1)*(opts.res3||1)*this.dynScale),this.composer&&this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.resize()},_ft:16,_ftN:0,lite:!1,autoScale(i){if(opts.auto3===!1){this.dynScale!==1&&(this.dynScale=1,this.applyScale());return}if(i>400||(this._ft+=(Math.min(i,120)-this._ft)*.05,++this._ftN<45))return;let t=this.dynScale;this._ft>21?t=Math.max(.5,this.dynScale-(this._ft>36?.2:.1)):this._ft<13.5&&this.dynScale<1&&(t=Math.min(1,this.dynScale+.05)),this._ft>24&&this.dynScale<=.51&&(this.lite=!0),t!==this.dynScale?(this.dynScale=t,this.applyScale(),this._ftN=0):this._ftN=30},resize(){if(this.renderer){if(this.renderer.setSize(innerWidth,innerHeight,!1),this.composer.setSize(innerWidth,innerHeight),this.look){let i=new Vt;this.renderer.getDrawingBufferSize(i),this.look.uniforms.uRes.value.copy(i)}this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix()}},buildClouds(){let i=new Fe(1,1,1),t=[],e=64,n=12;for(let o=0;o<e;o++)for(let l=0;l<e;l++){let c=l/e*Math.PI*2,h=o/e*Math.PI*2;Math.sin(c*4)*Math.cos(h*3)+Math.sin((c+h)*1)*.8+Math.cos(c*1-h*2)*.6+Math.sin(c*7+h*5)*.35>.9&&t.push([l,o])}let s=new Ai({color:16777215,fog:!1}),r=new Mn(i,s,t.length),a=new pe;t.forEach(([o,l],c)=>{a.makeScale(n,2.5,n),a.setPosition((o-e/2)*n,0,(l-e/2)*n),r.setMatrixAt(c,a)}),r.frustumCulled=!1,this.clouds=r,this.cloudSpan=e*n,r.visible=this.hd===0,this.scene.add(r)},clearSections(){for(let i of this.sections.values())this.disposeSection(i);this.sections.clear()},disposeSection(i){for(let t of i.meshes)this.scene.remove(t),t.geometry.dispose();i.meshes=[]},makeMesh(i,t,e,n,s){let r=new hi;r.setAttribute("position",new ci(i.pos,4)),r.setAttribute("uv",new ci(i.uv,2,!0)),r.setAttribute("aL",new ci(i.aL,4)),r.setAttribute("aS",new ci(i.aS,2)),r.setIndex(new ci(i.idx,1)),r.boundingSphere=new _n(new H(Kt/2,Kt/2,Kt/2),Kt*.9);let a=new Se(r,t);return a.position.set(e,n,s),a.updateMatrix(),a.matrixAutoUpdate=!1,t!==this.matWat&&a.layers.enable(1),this.scene.add(a),a},buildKey(i){let[t,e,n]=z.secOf(i),s=this.sections.get(i);s?this.disposeSection(s):(s={meshes:[]},this.sections.set(i,s));let r=Op(t,e,n),a=t*Kt,o=e*Kt,l=n*Kt;if(r.op&&s.meshes.push(this.makeMesh(r.op,this.matOp,a,o,l)),r.cut&&s.meshes.push(this.makeMesh(r.cut,this.matCut,a,o,l)),r.wat){let c=this.makeMesh(r.wat,this.matWat,a,o,l);c.renderOrder=2,s.meshes.push(c)}s.cx=t,s.cz=n},updateChunks(i,t,e){let n=Math.floor(i/Kt),s=Math.floor(t/Kt),r=performance.now(),a=e?1e9:this.buildBudget,o=Math.ceil(this.rd/Kt)+1;if(z.ensure(i,t,o+1,Math.max(2,a*.6)),z.dirty.size)for(let l of z.dirty){let[c,,h]=z.secOf(l);if(Math.abs(c-n)>o||Math.abs(h-s)>o){z.dirty.delete(l),this.sections.has(l)&&(this.disposeSection(this.sections.get(l)),this.sections.delete(l));continue}if(!this.sections.has(l)||!z.ready(c,h)){z.dirty.delete(l);continue}if(this.buildKey(l),z.dirty.delete(l),performance.now()-r>a*1.5)break}for(let[l,c]of this.spiral){let h=n+l,u=s+c;if(!z.ready(h,u))continue;let f=!1;for(let d=0;d<wo;d++){let p=z.secKey(h,d,u);if(!this.sections.has(p)&&(this.buildKey(p),performance.now()-r>a)){f=!0;break}}if(f)break}if((this._gc=(this._gc||0)+1)%60===0)for(let[l,c]of this.sections)(Math.abs(c.cx-n)>o+1||Math.abs(c.cz-s)>o+1||!z.loaded(c.cx,c.cz))&&(this.disposeSection(c),this.sections.delete(l))},pendingNear(i,t){let e=Math.floor(i/Kt),n=Math.floor(t/Kt),s=0,r=0;for(let[a,o,l]of this.spiral){if(l>9)break;let c=e+a,h=n+o;r++,this.sections.has(z.secKey(c,wo-1,h))||s++}return r?1-s/r:1},setTime(i,t,e){let n=(i-.25)*Math.PI*2,s=new H(Math.cos(n),Math.sin(n),.35).normalize(),r=cs.clamp(s.y*3+.25,0,1),a=cs.clamp(1-Math.abs(s.y)*4,0,1)*(s.y>-.3?1:0),o=1-t*.55,l=new Ct().setRGB(.02,.03,.09).lerp(new Ct(.22,.48,.92),r),c=new Ct().setRGB(.05,.06,.14).lerp(new Ct(.72,.84,.96),r).lerp(new Ct(1,.55,.3),a*.7),h=new Ct(.45,.48,.52).multiplyScalar(.2+r*.8);l.lerp(h,t*.8),c.lerp(h,t*.8),this.skyU.uZenith.value.copy(l),this.skyU.uHorizon.value.copy(c),this.skyU.uSunDir.value.copy(s),this.skyU.uNight.value=1-r,this.skyU.uSunCol.value.setRGB(1,.85-a*.3,.6-a*.35).multiplyScalar(1-t*.8);let u=new Ct().setRGB(.1,.12,.24).lerp(new Ct(1.06,1,.92),r).lerp(new Ct(1.1,.7,.5),a*.5);u.multiplyScalar(o),this.uniforms.uSkyCol.value.copy(u),this.uniforms.uAmb.value.setRGB(.055,.06,.085).multiplyScalar(1+r*1.5),this.uniforms.uFogCol.value.copy(c).lerp(l,.18),this.hemi.intensity=.3+r*.8*o,this.hemi.color.copy(u),this.sun.intensity=r*1.3*o,this.sun.position.copy(e).addScaledVector(s,50),this.sun.target.position.copy(e),this.sky.position.copy(e),this.grade&&(this.grade.uniforms.uWarm.value=a),this.shadowStrength=cs.clamp(s.y*4,0,1)*(1-t*.9);let f=s.y>-.02;return this.uniforms.uLDir.value.copy(f?s:this._sv.copy(s).negate()),f||(this.uniforms.uLDir.value.y=Math.max(this.uniforms.uLDir.value.y,.25)),this.uniforms.uLDir.value.normalize(),f?this.uniforms.uLCol.value.setRGB(1.05,.93-a*.28,.8-a*.42).multiplyScalar(.88*cs.clamp(s.y*5+.1,0,1)*(1-t*.75)):this.uniforms.uLCol.value.setRGB(.045,.06,.11).multiplyScalar(cs.clamp(-s.y*4,0,1)*(1-t*.8)),this.uniforms.uSunDirW.value.copy(s),this.uniforms.uDay.value=r*(1-t*.7),this.skyU.uWet.value=t,{day:r,sd:s}},_sv:new H,_sp:new H,_bias:new pe().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),renderShadows(i){let t=this.skyU.uSunDir.value,e=(opts.shadows3===!0||this.pack.shadows)&&t.y>.06?this.shadowStrength:0;if(this.uniforms.uShadowOn.value=e,Hn.on=e,Hn.x=t.x,Hn.y=t.y,Hn.z=t.z,e<=.01)return;let n=!this._lastSC||this._lastSC.distanceToSquared(i)>9;if(this.hd>0&&(this._tagF=(this._tagF||0)+1)%30===1){let v=0;this.scene.traverse(m=>{m.isMesh&&!m.isInstancedMesh&&m.material&&(m.material.isMeshLambertMaterial||m.material.isMeshStandardMaterial)&&!m.layers.isEnabled(1)&&(m.layers.enable(2),v++)}),this._entN=v,this.entDepth||(this.entDepth=new Ai({colorWrite:!1,side:Je}))}if(this.shadowFrame++%(this.lite?8:this._entN?2:4)&&!n)return;let s=this.shadowCam,r=88/1024;this.uniforms.uSunDirW.value.copy(t);let a=Math.max(t.y,.2),o=Math.min(160,(Ot+2-i.y)/a+4);s.near=.5,s.far=o+36/a,s._far!==s.far&&(s._far=s.far,s.updateProjectionMatrix()),s.position.copy(i).addScaledVector(t,o),s.lookAt(i),s.updateMatrixWorld();let l=this._sp.copy(i).applyMatrix4(s.matrixWorldInverse),c=l.x-Math.round(l.x/r)*r,h=l.y-Math.round(l.y/r)*r,u=this._sv.set(1,0,0).applyQuaternion(s.quaternion);s.position.addScaledVector(u,c);let f=new H(0,1,0).applyQuaternion(s.quaternion);s.position.addScaledVector(f,h),s.updateMatrixWorld(),this.uniforms.uShadowM.value.copy(this._bias).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse);let d=this.renderer,p=d.getRenderTarget();if(this.scene.overrideMaterial=this.depthMat,d.setRenderTarget(this.shadowRT),d.clear(),d.render(this.scene,s),this.hd>0&&this._entN){let v=d.autoClear;d.autoClear=!1,s.layers.set(2),this.scene.overrideMaterial=this.entDepth,d.render(this.scene,s),s.layers.set(1),d.autoClear=v}d.setRenderTarget(p),this.scene.overrideMaterial=null,this._lastSC=(this._lastSC||new H).copy(i)},_rv:new H,_cd:new H,updateRays(i){let t=this.skyU.uSunDir.value,e=this.hd>0&&opts.rays3!==!1&&t.y>.02&&this.uniforms.uUnder.value<.5,n=0;if(e){this.camera.getWorldDirection(this._cd);let s=this._cd.dot(t);if(s>.15){let r=this._rv.copy(i).addScaledVector(t,300).project(this.camera);this.rays.uniforms.uSun.value.set(r.x*.5+.5,r.y*.5+.5),this.rays.uniforms.uAsp.value=this.camera.aspect,n=cs.smoothstep(s,.15,.75)*cs.clamp(t.y*4,0,1)*(1-this.skyU.uWet.value*.85)*.4;let a=this.skyU.uSunCol.value;this.rays.uniforms.uCol.value.set(a.r,a.g,a.b)}}this.rays.uniforms.uStr.value=n,this.rays.enabled=n>.001},render(i,t){this.uniforms.uTime.value+=i,this.skyU.uTime.value=this.uniforms.uTime.value,this.look&&(this.look.uniforms.uTime.value=this.uniforms.uTime.value);let e=this.uniforms.uTime.value,n=.95+Math.sin(e*9.1)*.02+Math.sin(e*23.7)*.015+Math.sin(e*4.3)*.015;if(this.uniforms.uTorch.value.setRGB(1.3*n,.82*n,.45*n),this.clouds){let s=this.cloudSpan,r=this.uniforms.uTime.value*1.2%s;this.clouds.position.set(Math.round((t.x-r)/s)*s+r,132,Math.round(t.z/s)*s),this.clouds.material.color.copy(this.skyU.uHorizon.value).lerp(this.uniforms.uSkyCol.value,.5).multiplyScalar(.92)}this.renderShadows(t),this.updateRays(t),this.composer.render()}};var b={P:null,enemies:[],drops:[],projs:[],boss:null,npc:null,time:.3,day:1,frame:0,playTime:0,kills:0,bosses:{queen:0,owl:0,worm:0,hawk:0},stats:{},quest:0,questFlash:0,toasts:[],texts:[],title:null,won:!1,winShown:!1,winAck:!1,shake:0,sleepT:0,flash:0,scene:null,hitStop:0,trial:null,camYaw:0};function ni(i,t,e){for(let n of i)if(n&&n.id===t&&n.n<999){let s=Math.min(e,999-n.n);if(n.n+=s,e-=s,!e)return 0}for(let n=0;n<i.length;n++)if(!i[n]){let s=Math.min(e,999);if(i[n]={id:t,n:s},e-=s,!e)return 0}return e}function No(i,t){return i.some(e=>!e||e.id===t&&e.n<999)}function Vn(i,t){let e=0;for(let n of i)n&&n.id===t&&(e+=n.n);return e}function ko(i,t,e){for(let n=i.length-1;n>=0&&e>0;n--){let s=i[n];if(s&&s.id===t){let r=Math.min(e,s.n);s.n-=r,e-=r,s.n||(i[n]=null)}}}function ce(i,t){b.stats[i]=(b.stats[i]||0)+(t??1)}function Xp(i,t){b.stats[i]>=t||(b.stats[i]=t)}function Bt(i,t){b.toasts.unshift({s:i,col:t||"#f3e3c3",t:240}),b.toasts.length>5&&(b.toasts.length=5)}function Bi(i,t,e){b.title={s:i,sub:t,col:e||"#ffe08a",t:260}}function yi(i,t,e,n,s,r){b.texts.push({x:i,y:t,z:e,s:String(n),col:s||"#fff",life:60,big:!!r,vy:.9+Math.random()*.3})}function Di(i){b.shake=Math.max(b.shake,i)}var Wp=1600,re={mesh:null,list:[],dummy:new Xe,col:new Ct,init(i){let t=new Xi({color:16777215});this.mesh=new Mn(new Fe(1,1,1),t,Wp),this.mesh.instanceMatrix.setUsage(du),this.mesh.setColorAt(0,new Ct(1,1,1)),this.mesh.frustumCulled=!1,this.mesh.count=0,i.add(this.mesh),this.list=[]},add(i,t,e,n,s,r,a,o,l,c){this.list.length>=Wp&&this.list.shift(),this.list.push(Object.assign({x:i,y:t,z:e,vx:n,vy:s,vz:r,col:new Ct(a),size:o,life:l,max:l,grav:9,glow:!1,drag:.98,spin:Math.random()*6},c))},burst(i,t,e,n,s,r,a){for(let o=0;o<s;o++)this.add(i,t,e,(Math.random()-.5)*r,Math.random()*r*.8+.5,(Math.random()-.5)*r,n,.05+Math.random()*.05,30+Math.random()*30,a)},update(i){let t=this.list;for(let r of t){r.vy-=r.grav*i,r.vx*=r.drag,r.vz*=r.drag,r.vy*=r.drag;let a=r.x+r.vx*i,o=r.y+r.vy*i,l=r.z+r.vz*i;r.grav>0&&z.solidAt(Math.floor(a),Math.floor(o),Math.floor(l))?(r.vy*=-.3,r.vx*=.6,r.vz*=.6):(r.x=a,r.y=o,r.z=l),r.life--,r.spin+=i*4}this.list=t.filter(r=>r.life>0);let e=this.mesh,n=this.dummy,s=0;for(let r of this.list){let a=Math.min(1,r.life/12);n.position.set(r.x,r.y,r.z),n.rotation.set(r.spin,r.spin*.7,0),n.scale.setScalar(r.size*a),n.updateMatrix(),e.setMatrixAt(s,n.matrix);let o=z.light(Math.floor(r.x),Math.floor(r.y),Math.floor(r.z)),l=r.glow?2.5:Math.max(.15,Math.max((o>>4)/15,(o&15)/15));this.col.copy(r.col).multiplyScalar(l),e.setColorAt(s,this.col),s++}e.count=s,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)}};var fn=.001;function dn(i,t,e,n,s,r,a){for(let o=Math.floor(t);o<=Math.floor(s-fn);o++)for(let l=Math.floor(e);l<=Math.floor(r-fn);l++)for(let c=Math.floor(i);c<=Math.floor(n-fn);c++){let h=z.get(c,o,l);if(Oe[h]&&!(h===PLATFORM&&(a==null||a<o+1-.05)))return!0}return!1}function Gn(i,t,e,n){return!dn(t-i.hw,e,n-i.hw,t+i.hw,e+i.h,n+i.hw,null)}function Wn(i,t){let e=i.onGround;i.onGround=!1,i.hitX=!1,i.hitZ=!1,i.hitY=!1;let n=i.vx*t,s=i.vy*t,r=i.vz*t,a=Math.max(1,Math.ceil(Math.max(Math.abs(n),Math.abs(s),Math.abs(r))/.3));n/=a,s/=a,r/=a;for(let o=0;o<a;o++){if(s){let l=i.y+s;if(dn(i.x-i.hw,l,i.z-i.hw,i.x+i.hw,l+i.h,i.z+i.hw,s<0?i.y:null)){if(s<0){for(i.y=Math.floor(l)+1+fn;dn(i.x-i.hw,i.y,i.z-i.hw,i.x+i.hw,i.y+i.h,i.z+i.hw,i.y+.1)&&i.y<l+2;)i.y=Math.floor(i.y)+1+fn;i.onGround=!0}else i.y=Math.ceil(l+i.h)-1-i.h-fn;i.vy=0,s=0,i.hitY=!0}else i.y=l}if(n){let l=i.x+n;dn(l-i.hw,i.y,i.z-i.hw,l+i.hw,i.y+i.h,i.z+i.hw,null)?i.stepUp&&(e||i.onGround)&&!dn(l-i.hw,i.y+1.02,i.z-i.hw,l+i.hw,i.y+1.02+i.h,i.z+i.hw,null)&&dn(l-i.hw,i.y,i.z-i.hw,l+i.hw,i.y+1,i.z+i.hw,null)?(i.y=Math.floor(i.y)+1+fn,i.x=l,i.stepAnim=(i.stepAnim||0)+1):(i.x=n>0?Math.floor(l+i.hw)-i.hw-fn:Math.ceil(l-i.hw)+i.hw+fn,i.vx=0,n=0,i.hitX=!0):i.x=l}if(r){let l=i.z+r;dn(i.x-i.hw,i.y,l-i.hw,i.x+i.hw,i.y+i.h,l+i.hw,null)?i.stepUp&&(e||i.onGround)&&!dn(i.x-i.hw,i.y+1.02,l-i.hw,i.x+i.hw,i.y+1.02+i.h,l+i.hw,null)&&dn(i.x-i.hw,i.y,l-i.hw,i.x+i.hw,i.y+1,l+i.hw,null)?(i.y=Math.floor(i.y)+1+fn,i.z=l,i.stepAnim=(i.stepAnim||0)+1):(i.z=r>0?Math.floor(l+i.hw)-i.hw-fn:Math.ceil(l-i.hw)+i.hw+fn,i.vz=0,r=0,i.hitZ=!0):i.z=l}}!i.onGround&&i.vy<=0&&dn(i.x-i.hw,i.y-.03,i.z-i.hw,i.x+i.hw,i.y,i.z+i.hw,i.y)&&(i.onGround=!0),i.y<-10&&(i.y=80,i.vy=0)}function qp(i){return z.get(Math.floor(i.x),Math.floor(i.y+i.h*.4),Math.floor(i.z))===28}function Kp(i,t,e){return z.get(Math.floor(i),Math.floor(t),Math.floor(e))===28}var gr=24680,t_=3,ot={ws:null,on:!1,isHost:!1,id:0,peers:new Map,chat:[],ips:[],port:gr,applying:!1,outBlocks:[],pending:[],ready:!1,handlers:{},sendT:0,last:"",connect(i,t,e){return new Promise((n,s)=>{let r;try{r=new WebSocket(i)}catch{s(new Error("Ung\xFCltige Adresse"));return}let a=!1,o=c=>{a||(a=!0,s(new Error(c)))},l=setTimeout(()=>{o("Keine Antwort vom Host.");try{r.close()}catch{}},8e3);r.onopen=()=>r.send(JSON.stringify({t:"hello",proto:t_,name:t,host:!!e})),r.onerror=()=>o("Verbindung fehlgeschlagen."),r.onclose=()=>{clearTimeout(l),o("Verbindung geschlossen."),this.ws===r&&this.closed()},r.onmessage=c=>{let h;try{h=JSON.parse(c.data)}catch{return}if(h.t==="error"){clearTimeout(l),o(h.msg);return}if(h.t==="welcome"&&!a){a=!0,clearTimeout(l),this.ws=r,this.on=!0,this.isHost=!!h.host,this.dedicated=!!h.dedicated,this.server=h.server||"",this.id=h.id,this.name=t,this.ready=this.isHost,this.peers.clear(),this.chat=[],this.pending=[],this.outBlocks=[],n(h);return}this.receive(h)}})},send(i){this.ws&&this.ws.readyState===1&&this.ws.send(JSON.stringify(i))},close(){let i=this.ws;if(this.ws=null,i)try{i.close()}catch{}this.closed(!0)},closed(i){let t=this.on;this.on=!1,this.ready=!1;for(let e of this.peers.values())this.removePeer(e);this.peers.clear(),t&&!i&&this.handlers.lost&&this.handlers.lost()},receive(i){if(i.t==="world"){this.handlers.world&&this.handlers.world(i);return}if(i.t==="need-world"){this.isHost&&this.handlers.needWorld&&this.handlers.needWorld(i);return}if(i.t==="hostgone"){Bt(this.dedicated?"Der Server wurde beendet.":"Der Host hat die Welt geschlossen.","#ff9c7a");return}if(!this.ready){this.pending.push(i);return}this.apply(i)},flushPending(){let i=this.pending;this.pending=[];for(let t of i)this.apply(t)},apply(i){switch(i.t){case"roster":for(let t of i.list)this.peer(t.id,t.name);break;case"join":this.peer(i.id,i.name),this.say(null,i.name+" ist der Welt beigetreten.","#9ee07a"),Snd.play("bird");break;case"left":{let t=this.peers.get(i.id);t&&(this.removePeer(t),this.peers.delete(i.id)),this.say(null,(i.name||"Ein Specht")+" hat die Welt verlassen.","#ffb070");break}case"p":{if(!Array.isArray(i.s))break;let t=this.peer(i.from),e=performance.now();t.tgt=i.s,t.seen=e,t.cur||(t.cur=i.s.slice()),(t.buf=t.buf||[]).push([e,i.s]),t.buf.length>12&&t.buf.shift();break}case"died":{let t=this.peers.get(i.from);this.say(null,(t?t.name:"Ein Specht")+" "+String(i.msg||"ist gestorben.").slice(0,80),"#ff9c7a");break}case"b":this.applyBlocks(i.l);break;case"chat":{let t=this.peers.get(i.from);this.say(t?t.name:"?",i.msg),Snd.play("ui");break}case"time":this.isHost||(b.time=i.time,b.day=i.day,this.handlers.weather&&this.handlers.weather(i.rain));break;case"peck":{let t=this.peers.get(i.from);t&&(t.peckT=6);break}case"an":case"ahit":case"aloot":case"agone":case"phurt":this.handlers[i.t]&&this.handlers[i.t](i);break;case"chest":{if(typeof i.k!="string")break;Array.isArray(i.inv)?z.chests[i.k]=i.inv:delete z.chests[i.k];break}}},peer(i,t){let e=this.peers.get(i);return e||(e={id:i,name:t||"Specht",cur:null,tgt:null,P:null,armor:-1,beak:-1,peckT:0,seen:performance.now()},this.peers.set(i,e)),t&&(e.name=t),e},removePeer(i){i.P&&i.P.model&&(b.scene.remove(i.P.model.root),i.P.model.dispose()),i.P&&i.P.tongueMesh&&b.scene.remove(i.P.tongueMesh)},queueBlock(i,t,e,n){this.on&&!this.applying&&this.outBlocks.push(i,t,e,n)},queueCells(i,t){if(this.on)for(let e of i)this.outBlocks.push(e[0],e[1],e[2],t)},applyBlocks(i){let t=i.length/4;if(this.applying=!0,t<=12)for(let e=0;e<i.length;e+=4)z.set(i[e],i[e+1],i[e+2],i[e+3]);else{let e=1e9,n=1e9,s=1e9,r=-1e9,a=-1e9,o=-1e9;for(let l=0;l<i.length;l+=4){let c=i[l],h=i[l+1],u=i[l+2];h<0||h>=96||(z.raw(c,h,u,i[l+3]),e=Math.min(e,c),r=Math.max(r,c),n=Math.min(n,h),a=Math.max(a,h),s=Math.min(s,u),o=Math.max(o,u))}if(r>=e){let l=e+r>>1,c=s+o>>1;z.relight(l,n+6,c);for(let h=n-1;h<=a+8;h+=8)for(let u=s-8;u<=o+8;u+=8)for(let f=e-8;f<=r+8;f+=8)z.markDirty(f,h,u);this.handlers.mapAround&&this.handlers.mapAround(l,c)}}this.applying=!1},say(i,t,e){this.chat.push({name:i,msg:String(t).slice(0,120),col:e,t:performance.now()}),this.chat.length>40&&this.chat.shift()},sendChat(i){i=i.trim(),i&&(this.send({t:"chat",msg:i}),this.say(this.name,i,"#ffe08a"))},tick(i,t){if(this.on){if(++this.sendT>=4&&this.ready){this.sendT=0;let e=(i.cling?1:0)|(i.onGround?2:0)|(i.swim?4:0)|(i.gliding?8:0)|(i.dead?16:0)|(i.flapT>0?64:0),n=[+i.x.toFixed(2),+i.y.toFixed(2),+i.z.toFixed(2),+i.yaw.toFixed(2),e,+i.vy.toFixed(1),i.armor,i.beak,Math.max(0,Math.round(i.hp)),Math.round(i.maxhp||100)],s=n.join(",");(s!==this.last||(this.idle=(this.idle||0)+1)>15)&&(this.last=s,this.idle=0,this.send({t:"p",s:n}))}i.dead&&!this.wasDead&&this.send({t:"died",msg:Yp(i.lastCause)}),this.wasDead=i.dead,i.peckT>0&&!this.pk&&this.send({t:"peck"}),this.pk=i.peckT>0,this.outBlocks.length&&(this.send({t:"b",l:this.outBlocks}),this.outBlocks=[]),this.isHost&&b.frame%120===0&&this.handlers.timeMsg&&this.send(this.handlers.timeMsg());for(let e of this.peers.values()){if(!e.tgt)continue;e.P||(e.P={x:e.tgt[0],y:e.tgt[1],z:e.tgt[2],vx:0,vy:0,vz:0,yaw:e.tgt[3],hopT:0,flapT:0,peckT:0,iframes:0});let n=e.P,s=e.tgt;if(e.armor!==s[6]||e.beak!==s[7]||!n.model){n.model&&(b.scene.remove(n.model.root),n.model.dispose()),e.armor=s[6],e.beak=s[7];let m=ARMORS[e.armor]||ARMORS[0],g=BEAKS[e.beak]||BEAKS[0];n.model=pa(e.armor?mixHex("#1c1a22",m.col,.5):null,g.col),b.scene.add(n.model.root)}let r=n.x,a=n.z,o=s[0],l=s[1],c=s[2],h=s[3],u=e.buf,f=performance.now()-120;if(u&&u.length>1){let m=u.length-1;for(;m>0&&u[m-1][0]>f;)m--;if(m>0&&u[m][0]>=f){let[g,_]=u[m-1],[S,w]=u[m],C=Math.min(1,Math.max(0,(f-g)/Math.max(1,S-g)));o=_[0]+(w[0]-_[0])*C,l=_[1]+(w[1]-_[1])*C,c=_[2]+(w[2]-_[2])*C;let y=w[3]-_[3];y-=Math.round(y/(Math.PI*2))*Math.PI*2,h=_[3]+y*C}}let p=Math.hypot(o-n.x,l-n.y,c-n.z)>8?1:1-Math.pow(5e-4,t);n.x+=(o-n.x)*p,n.y+=(l-n.y)*p,n.z+=(c-n.z)*p,n.vx=(n.x-r)/t,n.vz=(n.z-a)/t,n.vy=s[5];let v=h-n.yaw;v-=Math.round(v/(Math.PI*2))*Math.PI*2,n.yaw+=v*Math.min(1,p*1.5),n.hp=s[8],n.maxhp=s[9],n.cling=s[4]&1?{}:null,n.onGround=!!(s[4]&2),n.swim=!!(s[4]&4),n.gliding=!!(s[4]&8),n.dead=!!(s[4]&16),n.flapT=s[4]&64?n.flapT>1?n.flapT-1:14:0,n.onGround&&Math.hypot(n.vx,n.vz)>.5?n.hopT++:n.hopT=0,n.peckT=e.peckT>0?e.peckT--:0,Po(n,t,!0),n.model.root.visible=n.model.root.visible&&performance.now()-e.seen<6e3}}}};function e_(i,t,e){return new Promise(n=>{let s=null,r=!1,a=l=>{if(!r){if(r=!0,clearTimeout(o),s){s.onopen=s.onmessage=s.onerror=s.onclose=null;try{s.close()}catch{}}n(l)}},o=setTimeout(()=>a(null),e);try{s=new WebSocket("ws://"+i+":"+t)}catch{a(null);return}s.onopen=()=>{try{s.send(JSON.stringify({t:"ping"}))}catch{a(null)}},s.onmessage=l=>{let c=null;try{c=JSON.parse(l.data)}catch{}a(c&&c.t==="pong"?{host:i,name:c.name||"",players:c.players||0,max:c.max||8,open:!!c.open,proto:c.proto,dedicated:!!c.dedicated}:null)},s.onerror=s.onclose=()=>a(null)})}function i_(i){let t=[];for(let e of i||[]){let n=/^(\d+\.\d+\.\d+)\.\d+$/.exec(e);n&&n[1]!=="127.0.0"&&!t.includes(n[1])&&t.push(n[1])}return t}var ds={busy:!1,found:[],progress:0,run:0,async start(i,t=gr){let e=++this.run;this.busy=!0,this.found=[],this.progress=0;let n=i_(i);n.length||(n=["192.168.178","192.168.0","192.168.1","192.168.2"]),n=n.slice(0,4);let s=new Set(i||[]),r=[];for(let c of n)for(let h=1;h<255;h++)r.push(c+"."+h);r.unshift("127.0.0.1");let a=0,o=0,l=async()=>{for(;a<r.length&&e===this.run;){let c=r[a++],h=await e_(c,t,c==="127.0.0.1"?800:1600);if(o++,this.progress=o/r.length,h&&e===this.run&&h.open){if(s.has(c)&&this.found.some(u=>u.host==="127.0.0.1"))continue;c==="127.0.0.1"&&(h.local=!0),this.found.push(h)}}};await Promise.all(Array.from({length:48},l)),e===this.run&&(this.busy=!1,this.progress=1)},stop(){this.run++,this.busy=!1}};var oh=3.4,Zi={dx:0,dy:0},lt={yaw:0,pitch:-.25,dist:3.4,fp:!1,front:!1,fovAdd:0,cx:0,cy:0,cz:0,bob:0};function qu(){let i=z.spawn,t={x:i[0]+.5,y:i[1]+.05,z:i[2]+.5,vx:0,vy:0,vz:0,hw:.2,h:.5,stepUp:!0,onGround:!1,yaw:0,hp:100,maxhp:100,sta:100,food:20,inv:new Array(40).fill(null),sel:0,beak:0,armor:0,wings:0,cling:null,peckT:0,peckCd:0,tongue:null,tongueCd:0,drumT:0,drumCd:0,iframes:0,dead:!1,deadT:0,spawn:i.slice(),gliding:!1,flapT:0,hopT:0,target:null,swim:!1};return ni(t.inv,"larve",4),ni(t.inv,"fackel",12),t}function Ku(i){i.model&&(b.scene.remove(i.model.root),i.model.dispose()),i.model=pa(i.armor?mixHex("#1c1a22",ARMORS[i.armor].col,.5):null,BEAKS[i.beak].col),i.armor&&(i.model.armorGlow=ARMORS[i.armor].col),b.scene.add(i.model.root)}var n_=new H;function s_(){lt.fp?(lt.fp=!1,lt.front=!1):lt.front?(lt.front=!1,lt.fp=!0):lt.front=!0,Bt(lt.fp?"Ich-Perspektive":lt.front?"Ansicht von vorn":"Ansicht von hinten","#c9e88a")}var Os=()=>b.mode==="creative";function Yu(){return n_.set(-Math.sin(lt.yaw)*Math.cos(lt.pitch),Math.sin(lt.pitch),-Math.cos(lt.yaw)*Math.cos(lt.pitch))}function r_(i){let t=Yu(),e=lt.front&&!lt.fp?{x:lt.cx,y:lt.cy,z:lt.cz}:Lt.camera.position,n=[i.x,i.y+.42,i.z],s=(lt.fp||lt.front?0:lt.curDist||lt.dist)+oh+.5+(Os()?2:0),r=Math.floor(i.x),a=Math.floor(i.y+.1),o=Math.floor(i.z),l=(p,v,m,g)=>p!==AIR&&p!==28&&(Oe[p]||Ii[p]||lt.fp||v!==r||g!==o||m!==a),c=lt.fp||lt.front?0:Math.max(0,(n[0]-e.x)*t.x+(n[1]-e.y)*t.y+(n[2]-e.z)*t.z-.3),h=z.raycast(e.x+t.x*c,e.y+t.y*c,e.z+t.z*c,t.x,t.y,t.z,s-c,l);h&&!h.face[0]&&!h.face[1]&&!h.face[2]?h=z.raycast(e.x,e.y,e.z,t.x,t.y,t.z,s,l):h&&(h.t+=c);let u=null;if(h){let p=h.x+.5,v=h.y+.5,m=h.z+.5;Math.hypot(p-n[0],v-n[1],m-n[2])<=oh+.75+(Os()?2:0)&&(u={kind:"block",...h})}let f=u?u.t:s,d=(p,v,m,g,_)=>{let S=v-e.x,w=m-e.y,C=g-e.z,y=S*t.x+w*t.y+C*t.z;if(y<0||y>f)return;let x=e.x+t.x*y-v,M=e.y+t.y*y-m,I=e.z+t.z*y-g;x*x+M*M+I*I>_*_||Math.hypot(v-n[0],m-n[1],g-n[2])>oh+_+.3||(f=y,u={kind:"ent",e:p,t:y,x:v,y:m,z:g})};for(let p of b.enemies)d(p,p.x,p.y+p.h/2,p.z,Math.max(p.hw,p.h/2)+.15);if(b.boss&&b.boss.alive)for(let p of b.boss.hitboxes())d(b.boss,p[0],p[1],p[2],p[3]);return u}function Jp(i,t,e,n){let s=i.model;if(i.dead){i.deadT++,s&&(s.root.visible=!1);return}let r=WINGS[i.wings],a=BEAKS[i.beak],o={sta:Prog.sta(r.sta),flap:r.flap,glide:r.glide*Prog.glide()},l={dmg:Math.round(a.dmg*Prog.dmg()),rate:Prog.rate(a.rate)},c=keys;if(!e){let I=(opts.sens3||1)*.0024;lt.yaw-=Zi.dx*I,lt.pitch=clamp(lt.pitch-Zi.dy*I*(opts.invY3?-1:1),-1.45,1.35)}Zi.dx=Zi.dy=0,(kp.KeyV||kp.F5)&&s_();let h=performance.now();!e&&kp.KeyW&&(h-(i.wTapT||0)<300&&(i.sprint=!0),i.wTapT=h),!e&&(keys.ControlLeft||keys.ControlRight)&&c.KeyW&&(i.sprint=!0),(!c.KeyW||e||i.cling||i.swim)&&(i.sprint=!1),Os()?(!e&&kp.Space&&(h-(i.spaceTapT||0)<300?(i.fly=!i.fly,i.spaceTapT=0,i.fly&&(i.cling=null,i.vy=Math.max(i.vy,2))):i.spaceTapT=h),i.sta=o.sta):i.fly=!1,lt.fovAdd+=((i.sprint?8:0)+(i.dashT>0?10:0)+(i.diving?14:0)+(i.fly&&i.sprint?4:0)-lt.fovAdd)*.15,mouse.wheel&&keys.ShiftLeft&&(lt.dist=clamp(lt.dist+mouse.wheel*.4,1.6,7),mouse.wheel=0);let u=0,f=0;e||(c.KeyW&&(f-=1),c.KeyS&&(f+=1),c.KeyA&&(u-=1),c.KeyD&&(u+=1));let d=-Math.sin(lt.yaw),p=-Math.cos(lt.yaw),v=Math.cos(lt.yaw),m=-Math.sin(lt.yaw),g=d*-f+v*u,_=p*-f+m*u,S=Math.hypot(g,_);S>0&&(g/=S,_/=S),i.swim=qp(i);let w=!e&&kp.Space,C=!e&&c.Space;if(i.dodge>0&&i.dodge--,i.dashCd>0&&i.dashCd--,!e&&kp.KeyR&&!i.cling&&!i.fly&&!(i.dashCd>0)){let I=Prog.dashCost();if(i.sta>=I){let A=S>0?g:Math.sin(i.yaw),L=S>0?_:Math.cos(i.yaw);i.sta-=I,i.dashT=11,i.dodge=20,i.dashCd=34,i.dashX=A,i.dashZ=L,i.yaw=Math.atan2(A,L),i.diving=!1,i.onGround||(i.vy=Math.max(i.vy,1.2)),Snd.play("dash"),ce("dashes"),re.burst(i.x,i.y+.2,i.z,"#f4f1e8",8,2,{grav:2})}else i.failT||(Bt("Zu ersch\xF6pft f\xFCr eine Rolle.","#ffb070"),i.failT=60)}if(!e&&kp.KeyC&&!i.onGround&&!i.swim&&!i.fly&&!i.cling&&!i.diving&&i.drumT<=0&&(i.diving=!0,i.diveY=i.y,i.vy=Math.min(i.vy,-13),i.dashT=0,Snd.play("dive")),i.diving&&(i.swim||i.fly||i.cling)&&(i.diving=!1),i.fly||(!i.cling&&!i.onGround&&i.drumT<=0&&!i.diving&&!(i.dashT>0)?Zp(i,g,_,c.KeyW&&!e):!i.cling&&i.onGround&&S>0&&!e&&c.KeyW&&Zp(i,g,_,!0,!0)),i.cling){let I=i.cling,A=-I.nz,L=I.nx,k=0,P=0;e||(c.KeyW&&(k+=1),c.KeyS&&(k-=1),c.KeyD&&(P+=1),c.KeyA&&(P-=1)),i.vx=0,i.vz=0,i.vy=k>0?2.4:k<0?-1.8:0,i.drumT>0&&(i.vy=0);let N=1.6*P;i.vx=A*N,i.vz=L*N,Wn(i,t),i.sta=Math.min(o.sta,i.sta+.5);let V=Math.floor(i.x-I.nx*.5),W=Math.floor(i.z-I.nz*.5),G=Math.floor(i.y+.25),at=Ii[z.get(V,G,W)]||Ii[z.get(V,G-1,W)]||Ii[z.get(V,Math.floor(i.y+.45),W)];if(!at&&P!==0){let X=Math.floor(i.x-I.nx*.5-A*P*.6),J=Math.floor(i.z-I.nz*.5-L*P*.6);Ii[z.get(X,G,J)]}if(at)I.bx=V,I.bz=W;else if(k>0)i.vy=5.5,i.vx=-I.nx*1.5,i.vz=-I.nz*1.5,i.cling=null,Snd.play("jump");else if(P!==0){let X=A*P,J=L*P,nt=Math.floor(i.x-I.nx*.5-X*0),Mt=Math.floor(i.z-I.nz*.5-J*0),Ut=I.bx,j=I.bz;Ii[z.get(Ut,G,j)]?(I.nx=X,I.nz=J,i.x=Ut+.5+I.nx*(.5+i.hw+.02),i.z=j+.5+I.nz*(.5+i.hw+.02)):i.cling=null}else i.cling=null;i.cling&&(i.onGround&&k<0&&(i.cling=null),i.yaw=Math.atan2(-I.nx,-I.nz),w&&(i.cling=null,i.vy=5.2,i.vx=I.nx*3.5,i.vz=I.nz*3.5,i.yaw=Math.atan2(I.nx,I.nz),Snd.play("flap"))),i.cling&&i.drumCd<=0&&kp.KeyF&&!e&&a_(i,n)}else{let I=(i.onGround?3.4:i.gliding?4.6*(2-Prog.glide()):3)*(i.sprint?1.4:1)*Prog.speed(),A=i.onGround?.25:.08;if(i.vx=lerp(i.vx,g*I,A),i.vz=lerp(i.vz,_*I,A),i.dashT>0){i.dashT--;let k=5+i.dashT*.75;i.vx=i.dashX*k,i.vz=i.dashZ*k,b.frame%2&&re.add(i.x,i.y+.2,i.z,0,.3,0,"#ffffff",.05,16,{grav:0})}if(i.fly){let k=i.sprint?12:6.5;i.vx=lerp(i.vx,g*k,.2),i.vz=lerp(i.vz,_*k,.2);let P=(!e&&C?1:0)-(!e&&(keys.ShiftLeft||keys.ShiftRight)?1:0);i.vy=lerp(i.vy,P*6.5,.3)}else if(i.swim){let k=keys.ShiftLeft||keys.ShiftRight||keys.KeyC,P=z.get(Math.floor(i.x),Math.floor(i.y+.32),Math.floor(i.z))===28;k?i.vy-=10*t:i.vy+=(P?16:-8)*t,i.vy*=.9,i.vy=clamp(i.vy,-2.6,3),w&&!P&&(i.vy=6.2,Snd.play("flap"),re.burst(i.x,i.y+.2,i.z,"#cfe8ff",8,1.6,{grav:6})),i.vx*=.95,i.vz*=.95}else i.diving?(i.vy=Math.max(-26,i.vy-46*t),b.frame%2&&re.add(i.x+(Math.random()-.5)*.3,i.y+.5,i.z+(Math.random()-.5)*.3,0,1,0,"#e8f4ff",.04,14,{grav:0})):i.vy-=21*t;w&&!i.swim&&!i.fly&&(i.diving||(i.onGround?(i.vy=6.6*Prog.jump(),Snd.play("jump"),i.hopT=0):i.sta>=o.flap?(i.vy=Math.max(i.vy,5.8),i.sta-=o.flap,i.flapT=14,Snd.play("flap"),ce("flaps"),re.burst(i.x,i.y+.3,i.z,"#ffffff",3,1.2,{grav:2,size:.04})):i.failT||(Bt("Zu ersch\xF6pft zum Flattern.","#ffb070"),i.failT=60))),i.gliding=!i.fly&&!i.onGround&&!i.swim&&!i.diving&&C&&i.vy<0&&i.flapT<=0,i.gliding&&(i.vy=Math.max(i.vy,-1.5*o.glide),i.sta=Math.max(0,i.sta-.03)),i.vy=Math.max(i.vy,-26);let L=i.vy;if(Wn(i,t),i.fly&&i.onGround&&!C&&(i.fly=!1),i.diving&&i.onGround?(i.diving=!1,n.slam(i,Math.max(0,i.diveY-i.y),l.dmg)):i.onGround&&L<-15&&Xn(i,Math.max(1,Math.round((-L-15)*4*Prog.fall())),null),(i.onGround||i.swim)&&(i.sta=Math.min(o.sta,i.sta+.6)),S>.1&&(i.yaw=Math.atan2(g,_)),S>.1&&i.onGround&&(i.hopT++,i.hopT%9===4)){let k=z.get(Math.floor(i.x),Math.floor(i.y-.05),Math.floor(i.z));Snd.play("step",k===STONE||k===DEEPROCK||k===PLANK?1:0)}}if(i.flapT>0&&i.flapT--,i.failT>0&&i.failT--,i.iframes>0&&i.iframes--,i.peckCd>0&&i.peckCd--,i.peckT>0&&i.peckT--,i.tongueCd>0&&i.tongueCd--,i.drumCd>0&&i.drumCd--,i.drumT>0&&(i.drumT--,i.drumT%4===0&&(Snd.play("peckWood"),i.peckT=3)),!e||n.invOpen){for(let I=0;I<10;I++)kp["Digit"+(I+1)%10]&&(i.sel=I);mouse.wheel&&!keys.ShiftLeft&&!n.invOpen&&(i.sel=(i.sel+(mouse.wheel>0?1:9))%10)}i.target=e?null:r_(i);let y=i.target;if(!e&&mouse.l&&i.peckCd<=0&&i.drumT<=0)if(i.peckCd=l.rate,i.peckT=6,y&&y.kind==="ent"){i.hitN=b.frame-(i.hitF||0)<70?(i.hitN||0)+1:1,i.hitF=b.frame;let I=i.hitN%4===0;n.hitEnemy(y.e,I?Math.round(l.dmg*1.8):l.dmg,i),Snd.play(I?"crit":"peck"),I&&(Di(.18),b.hitStop=Math.max(b.hitStop||0,3),re.burst(y.x,y.y,y.z,"#ffe27a",10,4,{glow:!0}))}else y&&y.kind==="block"&&Os()?y.id!==28&&!(y.y<=0)&&(i.peckCd=6,Uo(i,y.x,y.y,y.z,Object.assign({},n,{spawnDrop(){},lootNest(){}}))):y&&y.kind==="block"?o_(i,y,n):Snd.play("peck");let x=i.inv[i.sel],M=x&&IT[x.id];if(!e&&mouse.rp)if(y&&y.kind==="block"&&y.id===SLEEPNEST)n.sleep(y);else if(y&&y.kind==="block"&&y.id===Is&&!(keys.ShiftLeft||keys.ShiftRight)&&n.openChest)n.openChest(y);else if(y&&y.kind==="block"&&y.id===fs)n.shrine(y);else if(y&&y.kind==="block"&&y.id===LOOTNEST)Uo(i,y.x,y.y,y.z,n);else if(M&&M.tile!=null&&y&&y.kind==="block"){let I=y.x+y.face[0],A=y.y+y.face[1],L=y.z+y.face[2];c_(i,I,A,L,M.tile)&&!Os()&&(x.n--,x.n||(i.inv[i.sel]=null))}else M&&M.tile==null&&n.useItem(i,x,M);if(!e&&(kp.KeyQ||mouse.mp)&&!i.tongue&&i.tongueCd<=0){let I=Yu();i.tongue={dx:I.x,dy:I.y,dz:I.z,len:0,out:!0,grab:null,done:!1},i.tongueCd=30,Snd.play("tongue")}i.tongue&&h_(i,n),Lt.uniforms.uUnder.value=Kp(lt.cx,lt.cy,lt.cz)?1:0}function Zp(i,t,e,n,s){let r=Math.floor(i.y+.25),a=[[1,0],[-1,0],[0,1],[0,-1]],o=null,l=1e9;for(let[d,p]of a){let v=Math.floor(i.x)+d,m=Math.floor(i.z)+p;if(!Ii[z.get(v,r,m)]&&!Ii[z.get(v,r+1,m)])continue;let g=d?d>0?v-i.x:i.x-(v+1):p>0?m-i.z:i.z-(m+1);if(g>i.hw+.12)continue;let _=t*d+e*p,S=Math.sin(i.yaw)*d+Math.cos(i.yaw)*p;(_>.3||n&&S>.4||!s&&_>.1)&&g<l&&(l=g,o=[d,p,v,m])}if(!o)return;let[c,h,u,f]=o;i.cling={nx:-c,nz:-h,bx:u,bz:f},c&&(i.x=c>0?u-i.hw-.02:u+1+i.hw+.02),h&&(i.z=h>0?f-i.hw-.02:f+1+i.hw+.02),c?i.z=lerp(i.z,f+.5,.5):i.x=lerp(i.x,u+.5,.5),i.vx=i.vz=0,i.vy=0,i.gliding=!1,ce("climbed"),b.stats.climbedOnce=1}function a_(i,t){i.drumT=44,i.drumCd=300,Di(.25),t.drumShock(i)}function o_(i,t,e){let n=BEAKS[i.beak],s=T[t.id];if(t.id===28)return;if(s.tier>n.tier){Snd.play("clank"),i.failT||(Bt("Zu hart! Du brauchst einen besseren Schnabel.","#ff9c7a"),i.failT=90),re.burst(t.x+.5+t.face[0]*.5,t.y+.5+t.face[1]*.5,t.z+.5+t.face[2]*.5,"#ffe9a0",4,2,{glow:!0,size:.03});return}let r=z.idx(t.x,t.y,t.z),a=(z.dmg.get(r)||0)+n.pow,o=s.wood||Ii[t.id];Snd.play(o?"peckWood":s.hard>=5?"clank":"dig");let l=s.map||"#8a7a6a";re.burst(t.x+.5+t.face[0]*.52,t.y+.5+t.face[1]*.52,t.z+.5+t.face[2]*.52,l,4,2.2),a>=s.hard?(z.dmg.delete(r),Uo(i,t.x,t.y,t.z,e)):z.dmg.set(r,a),b.dmgDirty=!0}function Uo(i,t,e,n,s,r){let a=z.get(t,e,n);if(!a||a===28)return;let o=T[a];z.set(t,e,n,AIR),ce("broke"),(o.wood||Ii[a])&&(ce("wood"),Prog.event("wood"));let l=a===AMBER?4:a===IRON?6:a===CRYSTAL?9:0;if(l&&!Os()&&(Prog.gain(l),Prog.event("ore",a)),a===31&&Prog.event("flower"),r||(Snd.play(ei[a]===2?"leaves":"break"),re.burst(t+.5,e+.5,n+.5,o.map||"#8a7a6a",14,3.5)),a===Is){let h=z.chestKey(t,e,n),u=z.chests[h];if(u)for(let f of u)f&&s.spawnDrop(f.id,f.n,t+.5,e+.5,n+.5);delete z.chests[h],s.chestChanged&&s.chestChanged(h)}o.drop==="LOOT"?s.lootNest(t,e,n):o.drop?s.spawnDrop(o.drop,a===Ns?3:a===ra?1:l&&Prog.dbl(!0)?2:1,t+.5,e+.5,n+.5):ei[a]===3&&a===TALLGRASS&&Math.random()<.08&&s.spawnDrop("beere",1,t+.5,e+.5,n+.5),a===LEAVES&&Math.random()<.07&&s.spawnDrop("haselnuss",1,t+.5,e+.5,n+.5);let c=z.get(t,e+1,n);(ei[c]===3||c===TORCH)&&Uo(i,t,e+1,n,s,!0),Ii[a]&&!z.structsNear(t,n,7).some(h=>h.type==="riese"||h.type==="dorf")&&Oe[z.get(t,e-1,n)]&&!Ii[z.get(t,e-1,n)]&&l_(t,e+1,n,s)}function l_(i,t,e,n){let s=new Set,r=0,a=0,o=0,l=(d,p,v)=>(d*1024+v)*128+p,c=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],h=[],u=new Set,f=[[i,t,e]];for(let d=0;d<f.length&&h.length<400;d++){let[p,v,m]=f[d],g=l(p,v,m);if(u.has(g)||(u.add(g),Math.abs(p-i)>7||Math.abs(m-e)>7||v<t-1))continue;let _=z.get(p,v,m);if(_===LOOTNEST){n.lootNest(p,v,m);continue}if(Ii[_]){h.push([p,v,m]);for(let[S,w,C]of c)f.push([p+S,v+w,m+C]);for(let S of[-1,0,1])for(let w of[-1,0,1])(S||w)&&f.push([p+S,v+1,m+w])}}for(let[d,p,v]of h)z.raw(d,p,v,AIR),r++,o++,s.add(l(d,p,v));ot.queueCells(h,AIR),f=h.map(d=>[d[0],d[1],d[2],0]);for(let d=0;d<f.length&&a<700;d++){let[p,v,m,g]=f[d];for(let[_,S,w]of c){let C=p+_,y=v+S,x=m+w,M=l(C,y,x);if(s.has(M))continue;s.add(M);let I=z.get(C,y,x);if(I===LOOTNEST){n.lootNest(C,y,x);continue}ei[I]!==2||g>=4||(z.raw(C,y,x,AIR),a++,o++,ot.queueBlock(C,y,x,AIR),Math.random()<.06&&re.burst(C+.5,y+.5,x+.5,T[I].map,2,1.5,{grav:1.2,drag:.95,life:80}),f.push([C,y,x,g+1]))}}if(o){z.relight(i,t+6,e);for(let d=-1;d<26;d+=8)for(let p=-8;p<=8;p+=8)for(let v=-8;v<=8;v+=8)z.markDirty(i+v,t+d,e+p);r&&n.spawnDrop("holz",r,i+.5,t+.5,e+.5),a>4&&n.spawnDrop("laub",Math.min(24,Math.ceil(a/12)),i+.5,t+1.5,e+.5),Math.random()<.3&&n.spawnDrop("harz",1+(Math.random()*2|0),i+.5,t+.5,e+.5),Snd.play("break"),Di(.3),yi(i+.5,t+1.5,e+.5,"Baum gef\xE4llt! +"+r+" Holz","#ffe08a"),ce("felled"),Prog.event("fell"),Prog.gain(4)}}function c_(i,t,e,n,s){if(!z.inside(t,e,n))return!1;let r=z.get(t,e,n);return r!==AIR&&r!==28&&r!==TALLGRASS||Oe[s]&&dn(t,e,n,t+1,e+1,n+1)===!1&&i.x+i.hw>t&&i.x-i.hw<t+1&&i.y+i.h>e&&i.y<e+1&&i.z+i.hw>n&&i.z-i.hw<n+1||(ei[s]===3||s===TORCH)&&!Oe[z.get(t,e-1,n)]||Math.hypot(t+.5-i.x,e+.5-i.y,n+.5-i.z)>oh+1.2?!1:(z.set(t,e,n,s),Snd.play("place"),ce("placed"),Prog.event("place"),s===SLEEPNEST&&(i.spawn=[t,e+1,n],b.stats.nest=1,Bt("Schlafh\xF6hle gebaut: Hier wachst du k\xFCnftig auf.","#ffe08a")),!0)}function h_(i,t){let e=i.tongue,n=6*Prog.tongue(),s=i.x+Math.sin(i.yaw)*.3,r=i.y+.45,a=i.z+Math.cos(i.yaw)*.3;if(e.out){e.len+=.75;let o=s+e.dx*e.len,l=r+e.dy*e.len,c=a+e.dz*e.len;for(let u of b.drops)if(!u.held&&Math.hypot(u.x-o,u.y-l,u.z-c)<.7){u.held=!0,e.grab=u,e.out=!1;break}if(!e.grab){for(let u of b.enemies)if(Math.hypot(u.x-o,u.y+u.h/2-l,u.z-c)<Math.max(.5,u.hw+.2)){t.hitEnemy(u,Math.round((6+i.beak*3)*Prog.tongueDmg()),i,!0),ce("tongue"),e.out=!1;break}}let h=z.get(Math.floor(o),Math.floor(l),Math.floor(c));if(e.out&&(Oe[h]||Ii[h])){e.out=!1;let u=null;if(h===ROTWOOD&&Math.random()<.45?u="larve":(h===TRUNK||h===BIRCH||h===30)&&Math.random()<.22&&(u="harz"),u){ce("tongue"),u==="larve"&&(b.stats.licked=1);let f=t.spawnDrop(u,1,o-e.dx*.3,l-e.dy*.3,c-e.dz*.3);f.held=!0,e.grab=f,yi(o,l+.3,c,u==="larve"?"Larve!":"Harz!","#ffe08a")}}e.len>=n&&(e.out=!1)}else{if(e.len-=.9,e.grab){let o=s+e.dx*e.len,l=r+e.dy*e.len,c=a+e.dz*e.len;e.grab.x=o,e.grab.y=l,e.grab.z=c}e.len<=0&&(e.grab&&(e.grab.held=!1,e.grab.x=i.x,e.grab.y=i.y+.3,e.grab.z=i.z,e.grab.magnet=!0),i.tongue=null)}e.hx=s,e.hy=r,e.hz=a}function $p(i,t){if(i.food==null&&(i.food=20),i.dead||Os()||b.sleepT>0)return;Prog.regen()&&i.hp<i.maxhp&&i.food>0&&(i.hp=Math.min(i.maxhp,i.hp+Prog.regen()*t));let e=1/55;i.sprint&&(e+=1/30),!i.onGround&&!i.cling&&!i.swim&&(e+=1/70),i.peckT>0&&(e+=1/90),i.food=Math.max(0,i.food-e*t),i.food>14&&i.hp<i.maxhp&&(i.hp=Math.min(i.maxhp,i.hp+1.5*t),i.food=Math.max(0,i.food-.05*t)),i.food<=0&&(i.starveT=(i.starveT||0)+t,i.starveT>4&&(i.starveT=0,i.hp>10&&(i.hp=Math.max(10,i.hp-3),yi(i.x,i.y+.9,i.z,"-3","#ff6a5a"),b.flash=.25,Snd.play("hurt")))),i.food<5&&!i.hungerWarned&&(i.hungerWarned=!0,Bt("Du hast Hunger! Iss etwas (Rechtsklick mit Essen).","#ffb070")),i.food>8&&(i.hungerWarned=!1)}var u_=["Du bist vom Ast gefallen...","Zu tief gest\xFCrzt. Fl\xFCgel auf (Leertaste) bremst!","Der Waldboden war h\xE4rter als gedacht.","Ein Specht fliegt besser, als er f\xE4llt."],f_=["%s hat dich erwischt.","Von %s besiegt.","%s war diesmal schneller.","Bei %s hattest du keine Chance."],jp={Borkenk\u00E4fer:"einem Borkenk\xE4fer",K\u00E4ferbrut:"der K\xE4ferbrut",Wespe:"einer Wespe",Fledermaus:"einer Fledermaus",Natter:"einer Natter",Marder:"einem Marder",H\u00F6hlenspinne:"einer H\xF6hlenspinne",Sperber:"einem Sperber"},d_={Borkenk\u00E4fer:"Ein Borkenk\xE4fer",K\u00E4ferbrut:"Die K\xE4ferbrut",Wespe:"Eine Wespe",Fledermaus:"Eine Fledermaus",Natter:"Eine Natter",Marder:"Ein Marder",H\u00F6hlenspinne:"Eine H\xF6hlenspinne",Sperber:"Ein Sperber"};function Yp(i){return!i||i.kind==="fall"?"ist abgest\xFCrzt.":i.kind==="boss"?"wurde von "+i.name+" besiegt.":i.kind==="enemy"?"wurde von "+(jp[i.name]||i.name)+" besiegt.":i.kind==="proj"?"wurde getroffen und ist gestorben.":"ist gestorben."}function p_(i){let t=e=>e[Math.floor(Math.random()*e.length)];if(!i||i.kind==="fall")return t(u_);if(i.kind==="boss")return t([i.name+" hat dich besiegt.","Besiegt von "+i.name+". Versuch es nochmal!",i.name+" war zu stark \u2013 r\xFCste dich besser aus."]);if(i.kind==="proj")return i.name?"Getroffen von "+i.name+".":"Ein Geschoss hat dich erwischt.";if(i.kind==="enemy"){let e=t(f_),n=i.name;return e.startsWith("%s")?e.replace("%s",d_[n]||n):e.replace("%s",jp[n]||n)}return i.kind==="player"?i.name+" hat dich gepickt.":i.kind==="cmd"?"Du hast dich aus der Welt verabschiedet.":"Du bist ohnm\xE4chtig geworden..."}function Xn(i,t,e,n){if(i.dead||i.iframes>0||b.sleepT>0||Os())return;if(i.dodge>0&&e){i.dodgeMsg>b.frame||(i.dodgeMsg=b.frame+40,yi(i.x,i.y+.9,i.z,"Ausgewichen!","#a8e8ff"),ce("dodged"),Prog.event("dodge"));return}n||(n=e&&e.n&&e.type?{kind:"enemy",name:e.n}:e?{kind:"proj"}:{kind:"fall"}),i.lastCause=n;let s=ARMORS[i.armor].def;if(t=Math.max(1,Math.round(t*(1-s/(s+25))*Prog.taken())),i.hp-=t,i.iframes=45,yi(i.x,i.y+.9,i.z,"-"+t,"#ff6a5a"),Snd.play("hurt"),Di(.35),b.flash=.35,e){let r=i.x-e.x,a=i.z-e.z,o=Math.hypot(r,a)||1;i.vx=r/o*5,i.vz=a/o*5,i.vy=3.5,i.cling=null}re.burst(i.x,i.y+.3,i.z,"#d33a2c",8,2.5),i.hp<=0&&Zu(i)}function Zu(i){i.deathMsg=p_(i.lastCause),i.hp=0,i.dead=!0,i.deadT=0,i.cling=null,i.tongue=null,i.diving=!1,i.dashT=0,Snd.play("fail"),ce("deaths"),re.burst(i.x,i.y+.3,i.z,"#1c1a22",20,3),re.burst(i.x,i.y+.3,i.z,"#f4f1e8",10,3)}function Qp(i){let t=i.spawn;(z.get(t[0],t[1]-1,t[2])!==SLEEPNEST||!Gn(i,t[0]+.5,t[1],t[2]+.5))&&(z.get(t[0],t[1]-1,t[2])!==SLEEPNEST&&(t[0]!==z.spawn[0]||t[2]!==z.spawn[2])&&Bt("Deine Schlafh\xF6hle ist verschwunden.","#ffb070"),t=z.spawn,t=[t[0],z.topSolid(t[0],t[2])+1,t[2]]),i.x=t[0]+.5,i.y=t[1]+.05,i.z=t[2]+.5,i.vx=i.vy=i.vz=0,i.hp=i.maxhp,i.sta=Prog.sta(WINGS[i.wings].sta),i.dead=!1,i.iframes=120,i.food=20,i.model&&(i.model.root.visible=!0),Bi("Neuer Versuch","Du wachst auf, etwas zerzaust.","#f3e3c3")}function Po(i,t,e){let n=i.model;if(!n)return;let s=n.root,r=n.p;s.visible=e?!i.dead:!i.dead&&!(lt.fp&&!i.cling)&&!(i.iframes>0&&i.iframes<44&&(i.iframes>>2)%2===0),s.position.set(i.x,i.y,i.z);let a=e||lt.fp?1:clamp((lt.curDist-.55)/.9,.12,1);if(a!==n.fade){n.fade=a;for(let u of n.mats)u.transparent=a<1,u.opacity=a,u.depthWrite=a>=1,u.needsUpdate=!0}let o=i.yaw-s.rotation.y;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;s.rotation.y+=o*(i.cling?.5:.22);let l=b.frame;r.body.rotation.set(0,0,0),r.body.position.set(0,.18,0),r.head.rotation.set(0,0,0),r.head.position.set(0,.26,.2),r.tail.rotation.set(.25,0,0),r.wingL.rotation.set(0,0,0),r.wingR.rotation.set(0,0,0),r.legL.visible=r.legR.visible=!0,r.legL.rotation.set(0,0,0),r.legR.rotation.set(0,0,0);let c=i.peckT>0?Math.sin(i.peckT/6*Math.PI):0;if(i.cling){r.body.rotation.x=-1.25,r.body.position.set(0,.24,-.02),r.head.rotation.x=1.15-c*.5,r.head.position.z=.2+c*.06,r.tail.rotation.x=.35,r.legL.rotation.x=-1.3,r.legR.rotation.x=-1.3,r.wingL.rotation.z=.05,r.wingR.rotation.z=-.05;let u=Math.abs(i.vy)>.1?Math.sin(l*.5):0;r.body.position.y+=u*.02}else if(!i.onGround&&!i.swim){let u=i.flapT>0?Math.sin((14-i.flapT)/14*Math.PI*3):0;if(i.gliding)r.wingL.rotation.z=-1.35,r.wingR.rotation.z=1.35,r.wingL.rotation.y=.15,r.wingR.rotation.y=-.15;else{let f=.6+u*.9;r.wingL.rotation.z=-f,r.wingR.rotation.z=f}r.body.rotation.x=i.gliding?.15:-.15+clamp(i.vy*.03,-.3,.3),r.legL.rotation.x=.9,r.legR.rotation.x=.9}else{let u=i.hopT>0&&Math.hypot(i.vx,i.vz)>.5?Math.abs(Math.sin(i.hopT*.35)):0;r.body.position.y=.18+u*.08,r.head.rotation.x=-c*.7+Math.sin(l*.05)*.03,r.head.position.z=.2+c*.08,i.swim&&(r.wingL.rotation.z=-.3+Math.sin(l*.3)*.3,r.wingR.rotation.z=.3-Math.sin(l*.3)*.3)}if(i.diving&&(r.body.rotation.x=1.25,r.wingL.rotation.set(0,.5,-.25),r.wingR.rotation.set(0,-.5,.25),r.legL.visible=r.legR.visible=!1),i.dashT>0&&(r.body.rotation.x=(11-i.dashT)/11*Math.PI*2),i.peckT>0&&!i.cling&&!i.onGround&&(r.head.rotation.x=-c*.6),n.shade(i.x,i.y+.3,i.z),e)return;i.tongueMesh||(i.tongueMesh=new Se(new Fe(.03,.03,1),new Ai({color:16748456})),b.scene.add(i.tongueMesh));let h=i.tongueMesh;if(i.tongue&&i.tongue.len>.05&&i.tongue.hx!=null){let u=i.tongue;h.visible=!0,h.position.set(u.hx+u.dx*u.len/2,u.hy+u.dy*u.len/2,u.hz+u.dz*u.len/2),h.scale.set(1,1,u.len),h.lookAt(u.hx+u.dx*u.len,u.hy+u.dy*u.len,u.hz+u.dz*u.len)}else h.visible=!1}var ah=new H;function Ju(i,t){let e=Lt.camera,n=i.x,s=i.y+(i.cling?.55:.5),r=i.z;lt.cx=lt.cx?lerp(lt.cx,n,.35):n,lt.cy=lt.cy?lerp(lt.cy,s,.2):s,lt.cz=lt.cz?lerp(lt.cz,r,.35):r;let a=Yu(),o=(opts.fov3||72)+lt.fovAdd;if(Math.abs(e.fov-o)>.05&&(e.fov=o,e.updateProjectionMatrix()),lt.front&&!lt.fp){let l=z.raycast(lt.cx,lt.cy,lt.cz,a.x,a.y,a.z,lt.dist+.3,h=>ui[h]===1||ei[h]===2),c=l?Math.max(.6,l.t-.25):lt.dist;lt.curDist=lt.curDist?Math.min(c,lerp(lt.curDist,c,.15)):c,e.position.set(lt.cx+a.x*lt.curDist,lt.cy+a.y*lt.curDist+.12,lt.cz+a.z*lt.curDist),ah.set(lt.cx,lt.cy+.12,lt.cz),e.lookAt(ah),b.shake>0&&(b.shake*=.86);return}if(lt.fp)e.position.set(lt.cx+Math.sin(i.yaw)*.15,lt.cy-.05,lt.cz+Math.cos(i.yaw)*.15),lt.curDist=0;else{let l=lt.dist,c=z.raycast(lt.cx,lt.cy,lt.cz,-a.x,-a.y,-a.z,l+.3,u=>ui[u]===1||ei[u]===2),h=l;c&&(h=Math.max(.6,c.t-.25)),lt.curDist=lt.curDist?Math.min(h,lerp(lt.curDist,h,.15)):h,e.position.set(lt.cx-a.x*lt.curDist,lt.cy-a.y*lt.curDist+.12,lt.cz-a.z*lt.curDist)}ah.set(e.position.x+a.x,e.position.y+a.y,e.position.z+a.z),e.lookAt(ah),b.shake>0&&opts.shake!==!1&&(e.position.x+=(Math.random()-.5)*b.shake*.3,e.position.y+=(Math.random()-.5)*b.shake*.3,b.shake*=.86,b.shake<.01&&(b.shake=0)),LEAVES,PLATFORM,HEARTROOT}var Fo={},ma={};function t0(){for(let i in Fo)IT[i]&&IT[i].tile!=null&&delete Fo[i];for(let i in ma)IT[i]&&IT[i].tile!=null&&(ma[i].dispose(),delete ma[i])}function $u(i){if(Fo[i])return Fo[i];let t;if(ICON_MAPS[i])t=spriteFromMap(ICON_MAPS[i],PAL);else if(i.startsWith("upg_")){let[,e,n]=i.split("_"),s=UPG[e][+n],r=e==="beak"?ICON_MAPS.beak:e==="armor"?ICON_MAPS.feather:ICON_MAPS.wing;t=spriteFromMap(r,Object.assign({},PAL,{X:s.col,W:mixHex(s.col,"#ffffff",.5)}))}else if(IT[i]&&IT[i].tile!=null&&ur[IT[i].tile])t=Fp(ur[IT[i].tile]);else if(i==="pilz")t=spriteFromMap(["..RRRR..",".RWRRWR.","RRRRRRRR","...NN...","...NN...","...NN...","..NNNN..","........"],Object.assign({},PAL,{R:"#d8403a",N:"#efe4d0"}));else{let[e,n]=mkCanvas(8,8);n.fillStyle="#f0f",n.fillRect(2,2,4,4),t=e}return Fo[i]=t,t}function e0(i){if(ma[i])return ma[i];let t=$u(i),e=32,[n,s]=mkCanvas(e,e),r=Math.floor((e-4)/Math.max(t.width,t.height)),a=e-t.width*r>>1,o=e-t.height*r>>1;s.globalAlpha=.85;for(let[c,h]of[[-2,0],[2,0],[0,-2],[0,2]])s.drawImage(t,a+c,o+h,t.width*r,t.height*r);s.globalCompositeOperation="source-in",s.fillStyle="#1a0c06",s.fillRect(0,0,e,e),s.globalCompositeOperation="source-over",s.globalAlpha=1,s.drawImage(t,a,o,t.width*r,t.height*r);let l=new rs(n);return l.magFilter=be,l.minFilter=be,l.colorSpace=We,ma[i]=l,l}var Hi={queen:{name:"Borkenk\xE4fer-K\xF6nigin",sub:"Herrscherin der morschen St\xE4mme",hp:900},owl:{name:"Nachtschwinge",sub:"Der Uhu, der nie schl\xE4ft",hp:1400},worm:{name:"Erdwurm-Koloss",sub:"Er frisst sich durch Stein",hp:2e3},hawk:{name:"Der Habichtk\xF6nig",sub:"Herr \xFCber den Himmel",hp:2800}},i0=i=>i<.22||i>.79;function Qu(i,t){if(b.boss)return Bt("Ein Boss ist bereits erwacht!","#ffb070"),!1;let e=z.surfaceY(t.x,t.z)-t.y,n=i0(b.time);return i==="queen"&&e>12?(Bt("Die K\xF6nigin kommt nur an die Oberfl\xE4che.","#ffb070"),!1):i==="owl"&&!n?(Bt("Nachtschwinge erscheint nur bei Nacht.","#ffb070"),!1):i==="worm"&&t.y>26?(Bt("Der Koloss lauert tief unter der Erde. Grab dich tiefer (unter H\xF6he 26)!","#ffb070"),!1):i==="hawk"&&(n||e>6)?(Bt("Der Habichtk\xF6nig erscheint nur am Taghimmel.","#ffb070"),!1):(b.boss=new ju(i,t),!0)}var ju=class{constructor(t,e){this.kind=t,this.alive=!0,this.t=0,this.st=0,this.flash=0,this.phase2=!1,this.maxhp=this.hp=Hi[t].hp,this.state="enter",this.model=Hp(t),b.scene.add(this.model.root);let n=Math.random()*Math.PI*2;if(this.vx=this.vy=this.vz=0,this.yaw=0,t==="queen"){this.x=e.x+Math.cos(n)*14,this.z=e.z+Math.sin(n)*14,this.y=z.surfaceY(this.x,this.z)+1,this.hw=1,this.h=1.6,this.stepUp=!0,this.dmg=18,this.state="walk";for(let s=0;s<30&&!Gn(this,this.x,this.y,this.z);s++)this.y+=1}else if(t==="owl")this.x=e.x+Math.cos(n)*20,this.z=e.z+Math.sin(n)*20,this.y=e.y+14,this.dmg=22,this.state="circle";else if(t==="worm"){this.dmg=26,this.state="burrow",this.x=e.x+Math.cos(n)*10,this.y=e.y-6,this.z=e.z+Math.sin(n)*10,this.segs=[];for(let s=0;s<14;s++)this.segs.push([this.x,this.y-s,this.z]);this.dir=new H(0,1,0)}else this.x=e.x+Math.cos(n)*30,this.z=e.z+Math.sin(n)*30,this.y=e.y+22,this.dmg=28,this.state="circle";Bi(Hi[t].name,Hi[t].sub,"#ff8a5a"),Snd.play(t==="owl"?"hoot":t==="hawk"?"screech":"roar"),Di(.6)}center(){return this.kind==="worm"?this.segs[0]:this.kind==="queen"?[this.x,this.y+.9,this.z]:[this.x,this.y+1,this.z]}hitboxes(){if(this.kind==="worm")return this.segs.slice(0,8).map((e,n)=>[e[0],e[1],e[2],n===0?1:.85]);let t=this.center();return this.kind==="queen"?[[t[0],t[1],t[2],1.4]]:this.kind==="owl"?[[t[0],t[1]+.4,t[2],1.3]]:[[t[0],t[1],t[2],1.5]]}hurt(t,e){if(!this.alive||this.state==="flee")return;let n=1;this.kind==="worm"&&this.state==="burrow"&&(n=.5),t=Math.round(t*n),this.hp-=t,this.flash=6;let s=this.center();yi(s[0],s[1]+1.5,s[2],t,"#ffffff"),re.burst(s[0],s[1],s[2],this.kind==="worm"?"#c87a6a":this.kind==="queen"?"#6b4a2a":"#8a6a48",6,3),Snd.play("hit"),!this.phase2&&this.hp<this.maxhp/2&&(this.phase2=!0,Snd.play("roar"),Di(.5),Bt(Hi[this.kind].name+" wird w\xFCtend!","#ff8a5a")),this.hp<=0&&this.defeat()}defeat(){let t=this.center();this.alive=!1,b.bosses[this.kind]=1;for(let n=0;n<5;n++)setTimeout(()=>{re.burst(t[0]+rnd(-1,1),t[1]+rnd(-1,1),t[2]+rnd(-1,1),pick(["#ffe08a","#ff9a6a","#f4f1e8"]),22,5,{glow:!0}),Snd.play("kill")},n*160);Di(1),Snd.play("lvl");let e={queen:[["kaeferkrone",1],["chitin",16],["bernstein",8],["larve",6]],owl:[["eulenfeder",14],["flughaut",6],["herzwurzel",1]],worm:[["wurmherz",2],["kristall",16],["eisen",10]],hawk:[["krone",1],["kristall",10],["herzwurzel",2]]}[this.kind];for(let[n,s]of e)si(n,s,t[0],t[1]+.5,t[2]);for(let n of b.enemies.slice())n.minion&&(b.scene.remove(n.model.root),b.enemies.splice(b.enemies.indexOf(n),1));Bi(Hi[this.kind].name,"BESIEGT!","#ffe08a"),ce("bossKills"),Prog.gain(260),Prog.event("boss"),this.kind==="hawk"&&(b.won=!0,setTimeout(()=>{b.winShown=!0,Snd.play("win")},2400)),this.remove()}remove(){b.scene.remove(this.model.root),this.model.dispose(),b.boss=null}flee(){this.state="flee",this.st=0,Bt(Hi[this.kind].name+" zieht sich zur\xFCck...","#c9b8a0")}update(t,e){this.t++,this.st++,this.flash>0&&this.flash--;let n=this.center(),s=e.x-n[0],r=e.z-n[2],a=Math.hypot(s,r)||1,o=Math.hypot(s,e.y-n[1],r);this.state!=="flee"&&(e.dead||o>80)&&this.flee(),this.kind==="owl"&&this.state!=="flee"&&!i0(b.time)&&(Bt("Nachtschwinge flieht vor dem Morgenlicht.","#c9b8a0"),this.flee());let l=this.phase2?1.35:1,c=this.model,h=c.p;if(this.state==="flee"){if(this.y+=.15,this.kind==="worm")for(let f of this.segs)f[1]-=.2;if(this.st>120){this.remove();return}}else if(this.kind==="queen"){if(this.state==="walk"){if(this.vx=s/a*2*l,this.vz=r/a*2*l,this.yaw=Math.atan2(s,r),this.st>160&&o<16&&(this.state="charge",this.st=0,this.cdx=s/a,this.cdz=r/a,Snd.play("roar")),this.t%Math.round(360/l)===0&&b.enemies.filter(d=>d.minion).length<6){for(let d=0;d<(this.phase2?3:2);d++)En("minibeetle",this.x+rnd(-1,1),this.y+.5,this.z+rnd(-1,1),!0);yi(this.x,this.y+2.5,this.z,"Brut!","#ffb070")}}else this.state==="charge"&&(this.st<30?(this.vx=this.vz=0,re.burst(this.x,this.y+.2,this.z,"#7a4a2a",1,2)):(this.vx=this.cdx*9*l,this.vz=this.cdz*9*l,this.yaw=Math.atan2(this.cdx,this.cdz),this.st%6===0&&Snd.play("dig")),(this.st>75||(this.hitX||this.hitZ)&&this.st>32)&&(this.state="walk",this.st=0,(this.hitX||this.hitZ)&&(Di(.5),Snd.play("boom"),this.stunT=50)));this.vy-=21*t,this.onGround&&(this.hitX||this.hitZ)&&this.state==="walk"&&(this.vy=7),Wn(this,t);let f=Math.hypot(this.vx,this.vz)>.3;for(let d=0;d<3;d++)for(let p of[-1,1]){let v=h["leg"+d+p];v&&(v.rotation.x=f?Math.sin(this.t*.4+d*2)*.4:0)}o<2.2&&Math.abs(e.y-this.y)<1.8&&Xn(e,this.dmg*(this.state==="charge"?1.4:1),{x:this.x,z:this.z},{kind:"boss",name:Hi[this.kind].name})}else if(this.kind==="owl"||this.kind==="hawk"){let f=this.kind==="hawk";if(this.state==="circle"){let v=this.t*(f?.016:.012)*l,m=f?14:10,g=e.x+Math.cos(v)*m,_=e.z+Math.sin(v)*m,S=e.y+(f?9:6)+Math.sin(this.t*.03)*1.5;this.vx+=((g-this.x)*.8-this.vx)*.05,this.vy+=((S-this.y)*.8-this.vy)*.05,this.vz+=((_-this.z)*.8-this.vz)*.05,this.yaw=Math.atan2(this.vx,this.vz);let w=Math.round((f?70:95)/l);if(this.st%w===w-1){let C=f?this.phase2?5:3:this.phase2?4:3;for(let y=0;y<C;y++){let x=(y-(C-1)/2)*.25,M=e.x-this.x+x*4,I=e.y+.3-(this.y+1),A=e.z-this.z,L=Math.hypot(M,I,A)||1,k=f?11:9;n0(f?"wind":"feather",this.x,this.y+1,this.z,M/L*k,I/L*k,A/L*k,f?16:14,f?14215423:13217930)}Snd.play(f?"shot":"hoot")}this.st>(f?320:400)/l&&(this.state="dive",this.st=0,Snd.play("screech"))}else if(this.state==="dive"){if(this.st<25)this.vx*=.9,this.vy=1.5,this.vz*=.9;else{if(this.st===25){let v=e.x-this.x,m=e.y+.3-this.y-1,g=e.z-this.z,_=Math.hypot(v,m,g)||1,S=(f?20:15)*l;this.vx=v/_*S,this.vy=m/_*S,this.vz=g/_*S}this.yaw=Math.atan2(this.vx,this.vz)}(this.st>70||this.y<z.topSolid(this.x,this.z)+1.2)&&(this.state="circle",this.st=0,this.vy=6)}this.x+=this.vx*t,this.y+=this.vy*t,this.z+=this.vz*t;let d=z.topSolid(this.x,this.z)+1;this.y<d&&(this.y=d,this.vy=Math.abs(this.vy)*.3);let p=this.state==="dive"&&this.st>25?.2:Math.sin(this.t*(f?.18:.14))*.7;h.wingL.rotation.z=p,h.wingR.rotation.z=-p,h.body.rotation.x=this.state==="dive"&&this.st>25?.6:0,o<2.3&&Xn(e,this.dmg,{x:this.x,z:this.z},{kind:"boss",name:Hi[this.kind].name})}else if(this.kind==="worm"){let f=this.segs[0],d=e.x-f[0],p=e.y+.3-f[1],v=e.z-f[2],m=Math.hypot(d,p,v)||1,g=new H(d/m,p/m,v/m);this.state==="burrow"?(g.set(Math.cos(this.t*.03),(e.y-5-f[1])*.2,Math.sin(this.t*.03)).normalize(),this.st>200/l&&(this.state="lunge",this.st=0,Snd.play("roar"),Di(.6))):this.state==="lunge"&&this.st>90&&(this.state="burrow",this.st=0),this.dir.lerp(g,this.state==="lunge"?.08:.05).normalize();let _=(this.state==="lunge"?.22:.12)*l;if(f[0]+=this.dir.x*_,f[1]+=this.dir.y*_,f[2]+=this.dir.z*_,f[1]=clamp(f[1],2,Ot-4),this.t%3===0){let S=Math.floor(f[0]),w=Math.floor(f[1]),C=Math.floor(f[2]),y=0;for(let x=-1;x<=1;x++)for(let M=-1;M<=1;M++)for(let I=-1;I<=1;I++){let A=z.get(S+I,w+x,C+M);A!==AIR&&A!==BEDROCK&&(Oe[A]||A===28)&&z.inside(S+I,w+x,C+M)&&(z.raw(S+I,w+x,C+M,AIR),y++)}y&&(z.relight(S,w,C),this.t%9===0&&Snd.play("dig"),re.burst(f[0],f[1],f[2],"#7a4f30",3,3))}for(let S=1;S<this.segs.length;S++){let w=this.segs[S-1],C=this.segs[S],y=w[0]-C[0],x=w[1]-C[1],M=w[2]-C[2],I=Math.hypot(y,x,M)||1,A=1;I>A&&(C[0]=w[0]-y/I*A,C[1]=w[1]-x/I*A,C[2]=w[2]-M/I*A)}for(let S=0;S<this.segs.length;S++){let w=this.segs[S],C=h["seg"+S];C.position.set(w[0]-this.segs[0][0],w[1]-this.segs[0][1],w[2]-this.segs[0][2]),S===0&&C.lookAt(C.position.x+this.dir.x,C.position.y+this.dir.y,C.position.z+this.dir.z)}this.x=f[0],this.y=f[1],this.z=f[2];for(let S of this.segs.slice(0,6))if(Math.hypot(e.x-S[0],e.y+.25-S[1],e.z-S[2])<1.2){Xn(e,this.dmg,{x:S[0],z:S[2]},{kind:"boss",name:Hi[this.kind].name});break}}if(c.root.position.set(this.x,this.kind==="worm"?this.segs[0][1]:this.y,this.z),this.kind==="worm")c.root.position.set(this.segs[0][0],this.segs[0][1],this.segs[0][2]);else{let f=this.yaw-c.root.rotation.y;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;c.root.rotation.y+=f*.12}let u=this.center();c.shade(u[0],u[1]+1,u[2],this.flash>0?.7:this.phase2?.08+Math.sin(this.t*.2)*.05:0)}};var Vi={beetle:{n:"Borkenk\xE4fer",hp:22,dmg:8,hw:.24,h:.36,spd:1.3,ai:"walk",drops:[["chitin",1,2,.85],["larve",1,1,.15]],blood:"#8b5a30"},minibeetle:{n:"K\xE4ferbrut",hp:14,dmg:7,hw:.18,h:.26,spd:2.2,ai:"walk",drops:[["chitin",1,1,.3]],blood:"#b58a50"},wasp:{n:"Wespe",hp:16,dmg:10,hw:.16,h:.3,spd:3,ai:"fly",drops:[["stachel",1,1,.75]],fly:!0,blood:"#f2c230"},bat:{n:"Fledermaus",hp:20,dmg:11,hw:.2,h:.3,spd:3.4,ai:"bat",drops:[["flughaut",1,2,.75]],fly:!0,blood:"#6b5878"},snake:{n:"Natter",hp:36,dmg:13,hw:.2,h:.16,spd:1.4,ai:"walk",drops:[["schuppe",1,2,.8]],blood:"#5a9a3a"},marten:{n:"Marder",hp:60,dmg:18,hw:.28,h:.42,spd:3.8,ai:"leap",drops:[["marderzahn",1,1,.65]],blood:"#6b4a2e"},spider:{n:"H\xF6hlenspinne",hp:52,dmg:17,hw:.3,h:.4,spd:2.6,ai:"leap",drops:[["seide",1,2,.8]],blood:"#4a2a62"},goldbeetle:{n:"Goldk\xE4fer",hp:30,dmg:0,hw:.24,h:.36,spd:3.2,ai:"flee",drops:[["bernstein",4,7,1],["harz",3,5,1],["herzwurzel",1,1,.35],["kristall",1,3,.4]],blood:"#ffd76a"},quail:{n:"Wachtel",hp:10,dmg:0,hw:.16,h:.26,spd:1.9,ai:"animal",passive:!0,scare:3.5,drops:[["wachtelei",1,1,.6]],blood:"#c8a878"},squirrel:{n:"Eichh\xF6rnchen",hp:12,dmg:0,hw:.15,h:.3,spd:3.8,ai:"animal",passive:!0,scare:6,drops:[["haselnuss",1,3,1]],blood:"#c0602a"},hedgehog:{n:"Igel",hp:20,dmg:0,hw:.2,h:.24,spd:.9,ai:"animal",passive:!0,scare:0,drops:[["stachel",1,2,.7],["schnecke",1,1,.3]],blood:"#8a6a50"},snail:{n:"Schnecke",hp:6,dmg:0,hw:.12,h:.16,spd:.25,ai:"animal",passive:!0,scare:0,drops:[["schnecke",1,1,1]],blood:"#d8c8a0"},hawklet:{n:"Sperber",hp:45,dmg:20,hw:.26,h:.4,spd:5.2,ai:"fly",drops:[["flughaut",1,1,.3]],fly:!0,blood:"#7d8794"},scorpion:{n:"Skorpion",hp:44,dmg:16,hw:.28,h:.3,spd:2.7,ai:"walk",drops:[["chitin",1,3,.9],["stachel",1,1,.6]],blood:"#c08a3a"},moth:{n:"Leuchtmotte",hp:26,dmg:12,hw:.2,h:.3,spd:3.3,ai:"fly",drops:[["seide",1,1,.6],["leuchtpilz",1,2,.5]],fly:!0,blood:"#7af0e0"},toad:{n:"Moorkr\xF6te",hp:48,dmg:14,hw:.28,h:.36,spd:2.4,ai:"leap",drops:[["schuppe",1,1,.5],["larve",1,2,.6]],blood:"#6a7a3a"}};function En(i,t,e,n,s){let r=Vi[i],a=Object.assign({type:i,x:t,y:e,z:n,vx:0,vy:0,vz:0,yaw:Math.random()*6,flash:0,t:irnd(0,300),cd:60,onGround:!1,minion:!!s,stepUp:!r.fly,wander:0,kb:0},r);return a.maxhp=a.hp,a.model=Bp(i),b.scene.add(a.model.root),b.enemies.push(a),a}function Oo(i){i.elite=!0,i.hp=i.maxhp=Math.round(i.maxhp*2.6),i.dmg=Math.round(i.dmg*1.35),i.n="Alpha-"+i.n,i.model.root.scale.setScalar(1.5),i.hw*=1.2,i.h*=1.35,i.drops=i.drops.map(([t,e,n,s])=>[t,e+1,n+2,1]).concat([["bernstein",2,4,1],["herzwurzel",1,1,.12]])}function lh(i,t,e,n,s){let r=b.P;if(!r)return;let a=t-r.x,o=n-r.z,l=Math.hypot(a,e-r.y,o),c=b.camYaw||0;Snd.playAt(i,(s||1)*Math.max(0,1-l/26),l<.5?0:(a*Math.cos(c)-o*Math.sin(c))/Math.max(3,l)*.85)}function nn(i){let t=b.enemies.indexOf(i);t<0||(b.scene.remove(i.model.root),i.model.dispose(),b.enemies.splice(t,1),i.netId&&!i.remote&&Ni.gone&&Ni.gone(i))}var Ni={hit:null,loot:null,gone:null,targets:null,hurtPeer:null};function m_(i,t){if(!Ni.targets)return t;let e=t,n=t.dead?1e9:(t.x-i.x)**2+(t.y-i.y)**2+(t.z-i.z)**2;for(let s of Ni.targets()){if(s.dead)continue;let r=(s.x-i.x)**2+(s.y-i.y)**2+(s.z-i.z)**2;r<n&&(n=r,e=s)}return e}function xr(i,t,e,n){let s=!i.killer&&Math.random()<Prog.crit();if(s&&(t=Math.round(t*1.6),b.hitStop=Math.max(b.hitStop||0,3),Snd.play("crit")),i.remote){i.flash=8,re.burst(i.x,i.y+i.h/2,i.z,i.blood,6,2.5),Snd.play("hit"),i.passive&&Snd.play(i.type+"Hurt",.9),Ni.hit&&Ni.hit(i,t,e,n);return}if(i.hp-=t,i.flash=8,i.panic=240,i.passive&&Snd.play(i.type+"Hurt",.9),yi(i.x,i.y+i.h+.3,i.z,(s?"!":"")+t,s?"#ffd76a":"#ffffff",s),e){let r=i.x-e.x,a=i.z-e.z,o=Math.hypot(r,a)||1,l=n?2:5;i.vx=r/o*l,i.vz=a/o*l,i.fly||(i.vy=3),i.kb=12}re.burst(i.x,i.y+i.h/2,i.z,i.blood,6,2.5),Snd.play("hit"),i.type==="goldbeetle"&&re.burst(i.x,i.y+.3,i.z,"#ffe27a",6,2,{glow:!0}),i.hp<=0&&g_(i,e&&e.drumKill)}function g_(i,t){if(lh("kill",i.x,i.y,i.z),re.burst(i.x,i.y+i.h/2,i.z,i.blood,i.elite?40:18,i.elite?5:3.5),i.killer&&Ni.loot){let e=[];for(let[n,s,r,a]of i.drops)Math.random()<a&&e.push([n,irnd(s,r)]);!i.passive&&Math.random()<.12&&e.push(["larve",1]),Ni.loot(i,e),nn(i);return}for(let[e,n,s,r]of i.drops)Math.random()<r&&si(e,irnd(n,s)*(Prog.dbl()?2:1),i.x,i.y+.3,i.z);if(i.passive){ce("animal_"+i.type),Prog.gain(2),Prog.event("animal",i.type),nn(i);return}tf(i.type,i.elite),b.hitStop=Math.max(b.hitStop||0,4),Di(i.elite?.4:.15),Math.random()<.12&&si("larve",1,i.x,i.y+.3,i.z),i.type==="goldbeetle"&&(Bt("Goldk\xE4fer erwischt! Was f\xFCr ein Schatz.","#ffd76a"),ce("gold")),b.kills++,ce("kill_"+i.type),t&&ce("drumKills"),nn(i)}function tf(i,t){let e=Vi[i];e&&(Prog.kill((e.hp*.3+e.dmg*.35)*(t?3:1)+(i==="goldbeetle"?30:0)),Prog.event("kill",i),t&&(ce("elites"),Prog.event("elite")))}var s0=(i,t)=>Math.hypot(t.x-i.x,t.y-i.y,t.z-i.z);function r0(i){for(let t of b.enemies){if(t===i)continue;let e=i.x-t.x,n=i.z-t.z,s=Math.hypot(e,n),r=i.hw+t.hw+.1;if(s<r&&Math.abs(i.y-t.y)<1){let a=(r-s)/r*1.5;s>.001?(i.vx+=e/s*a,i.vz+=n/s*a):(i.vx+=Math.random()-.5,i.vz+=Math.random()-.5)}}}function x_(i,t,e){if(i.t++,i.flash>0&&i.flash--,!i.net||performance.now()-i.netSeen>2500){nn(i);return}i.net[4]&4&&!i.elite&&Oo(i);let[n,s,r,a,o]=i.net,l=i.x,c=i.z,h=Math.hypot(n-i.x,s-i.y,r-i.z)>6;i.x+=(n-i.x)*(h?1:.2),i.y+=(s-i.y)*(h?1:.2),i.z+=(r-i.z)*(h?1:.2),i.vx=(i.x-l)/t,i.vz=(i.z-c)/t,i.vy=0,i.onGround=!0;let u=a-i.yaw;u-=Math.round(u/(Math.PI*2))*Math.PI*2,i.yaw+=h?u:u*.3,i.curl=!!(o&1),i.fly&&(i.vy=(s-i.y)*2),o0(i,e),c0(i)}function o0(i,t,e){i.passive&&(i.callT=(i.callT??300+Math.random()*900)-1,!(i.callT>0&&!e)&&(i.callT=i.type==="snail"?1500+Math.random()*2e3:500+Math.random()*1100,lh(i.type,i.x,i.y,i.z)))}function l0(i,t,e,n){if(i.remote){x_(i,t,e);return}i.t++,o0(i,e),i.flash>0&&i.flash--,i.cd>0&&i.cd--,i.kb>0&&i.kb--,i.hitCd>0&&i.hitCd--;let s=e;e=m_(i,s);let r=e.dead?999:s0(i,e),a=e.x-i.x,o=e.z-i.z,l=Math.hypot(a,o)||1;if(r>90&&(e===s||s.dead||s0(i,s)>90)){nn(i);return}if(i.fly){let c=0,h=0,u=0;if(i.ai==="bat")r<16&&(n||i.y<z.surfaceY(i.x,i.z)-4)?(c=a/l,u=o/l,h=(e.y+.3-i.y)*.6+Math.sin(i.t*.2)*1.2):(c=Math.sin(i.t*.03+i.wander),u=Math.cos(i.t*.027),h=Math.sin(i.t*.05)*.6);else if(i.type==="hawklet")if(r<30)if(i.cd<=0&&r<14&&(i.dive=40,i.cd=150,lh("screech",i.x,i.y,i.z)),i.dive>0)i.dive--,c=a/l*1.5,u=o/l*1.5,h=(e.y+.3-i.y)*1.5;else{let f=i.t*.02;c=Math.cos(f),u=Math.sin(f),h=(e.y+6-i.y)*.4}else c=Math.cos(i.t*.01),u=Math.sin(i.t*.01),h=0;else r<14?(c=a/l,u=o/l,h=(e.y+.4-i.y)*.8+Math.sin(i.t*.15)*.6):(c=Math.sin(i.t*.02+i.wander),u=Math.cos(i.t*.023),h=(z.surfaceY(i.x,i.z)+3-i.y)*.3);l<i.hw+.5&&i.type!=="hawklet"&&(c*=.2,u*=.2),r0(i),i.kb<=0?(i.vx+=(c*i.spd-i.vx)*.06,i.vy+=(h*i.spd*.6-i.vy)*.06,i.vz+=(u*i.spd-i.vz)*.06):(i.vx*=.9,i.vz*=.9,i.vy*=.9),Wn(i,t),(i.hitX||i.hitZ)&&(i.vy+=.5)}else{let c=0,h=0,u=0;if(i.ai==="animal"){i.panic>0&&i.panic--;let f=i.panic>0||i.scare&&r<i.scare&&!e.dead;i.curl=i.type==="hedgehog"&&(i.panic>0||r<2.5),i.curl?c=0:f?(h=-a/l,u=-o/l,c=i.panic>0?1.15:.9):(i.t%200===0&&(i.wander=Math.random()*6.28),h=Math.sin(i.wander),u=Math.cos(i.wander),c=i.t%200<80?.4:0),i.type==="quail"&&(i.egg=(i.egg??3e3+Math.random()*4e3)-1,i.egg<=0&&(i.egg=4e3+Math.random()*4e3,si("wachtelei",1,i.x,i.y+.1,i.z)))}else i.ai==="flee"?r<10?(h=-a/l,u=-o/l,c=1):(h=Math.sin(i.t*.01+i.wander),u=Math.cos(i.t*.013),c=.3):r<(i.ai==="leap"?18:11)&&!e.dead?(h=a/l,u=o/l,c=1):(i.t%180===0&&(i.wander=Math.random()*6.28),h=Math.sin(i.wander),u=Math.cos(i.wander),c=i.t%180<90?.35:0);l<i.hw+.45&&i.ai!=="flee"&&i.ai!=="animal"&&(c=0),r0(i),i.kb<=0?(i.vx+=(h*i.spd*c-i.vx)*.15,i.vz+=(u*i.spd*c-i.vz)*.15):(i.vx*=.92,i.vz*=.92),i.vy-=21*t,i.ai==="leap"&&i.onGround&&r<5&&i.cd<=0&&!e.dead&&(i.vy=6.5,i.vx=a/l*i.spd*1.6,i.vz=o/l*i.spd*1.6,i.cd=90,lh(i.type==="toad"?"croak":"jump",i.x,i.y,i.z)),i.onGround&&(i.hitX||i.hitZ)&&c>0&&i.type!=="snail"&&(i.vy=6.2),Wn(i,t),z.get(Math.floor(i.x),Math.floor(i.y+.1),Math.floor(i.z))===28&&(i.vy=Math.max(i.vy,1.5))}Math.hypot(i.vx,i.vz)>.2&&(i.yaw=Math.atan2(i.vx,i.vz)),i.dmg>0&&!e.dead&&r<i.hw+.45&&Math.abs(e.y+.25-(i.y+i.h/2))<i.h/2+.45&&(e===s?Xn(e,i.dmg,i):!(i.hitCd>0)&&Ni.hurtPeer&&(i.hitCd=45,Ni.hurtPeer(e,i))),c0(i)}function c0(i){let t=i.model,e=t.root;e.position.set(i.x,i.y,i.z);let n=i.yaw-e.rotation.y;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;e.rotation.y+=n*.2;let s=t.p;if(s.wingL){let r=Math.sin(i.t*(i.type==="wasp"?1.6:.5))*.8;i.elite&&i.t%6===0&&re.add(i.x+(Math.random()-.5)*.6,i.y+i.h,i.z+(Math.random()-.5)*.6,0,.8,0,"#ffb03a",.05,26,{grav:0,glow:!0}),s.wingL.rotation.z=r,s.wingR.rotation.z=-r}if(i.type==="snake")for(let r=0;r<6;r++)s["seg"+r].position.x=Math.sin(i.t*.2-r*.9)*.08*(Math.hypot(i.vx,i.vz)>.2?1:.3);for(let r=0;r<4;r++)for(let a of[-1,1,""]){let o=s["leg"+r+a];o&&(o.rotation.x=Math.sin(i.t*.5+r)*.5*(Math.hypot(i.vx,i.vz)>.2?1:0))}if(i.elite&&!i.fly&&i.t%6===0&&re.add(i.x+(Math.random()-.5)*.6,i.y+i.h,i.z+(Math.random()-.5)*.6,0,.8,0,"#ffb03a",.05,26,{grav:0,glow:!0}),s.sting&&(s.sting.rotation.x=Math.sin(i.t*.12)*.2),s.tail&&(s.tail.rotation.x=-.6+Math.sin(i.t*.15)*.15),s.head&&i.ai==="animal"&&i.type==="quail"&&(s.head.position.z=(s.head.userData.z0??=s.head.position.z)+(Math.hypot(i.vx,i.vz)>.2?Math.sin(i.t*.6)*.03:0)),i.type==="hedgehog"&&s.body){let r=i.curl?.75:1;s.body.scale.set(r,i.curl?1.15:1,r)}s.body&&!i.fly&&(s.body.position.y=(s.body.userData.y0??=s.body.position.y)+(i.ai==="leap"&&!i.onGround?.05:0)),t.shade(i.x,i.y+i.h,i.z,i.flash>0?.8:0)}function v_(i,t){if(b.enemies.filter(h=>h.passive&&Math.hypot(h.x-i.x,h.z-i.z)<48).length>=7||Math.random()<.5)return;let e=Math.random()*Math.PI*2,n=rnd(16,32),s=Math.floor(i.x+Math.cos(e)*n),r=Math.floor(i.z+Math.sin(e)*n);if(!z.loadedAt(s,r))return;let a=z.topSolid(s,r)+1;if(a<=Ce||z.get(s,a-1,r)===28)return;let o=z.biomeAt(s,r);if(o===6)return;let l;o===3?l=pick(["snail","snail","hedgehog"]):t?l=pick(["hedgehog","hedgehog","snail"]):o===2?l=pick(["squirrel","squirrel","quail"]):l=pick(["quail","quail","squirrel","squirrel","hedgehog","snail"]);let c=Vi[l];Gn(c,s+.5,a,r+.5)&&En(l,s+.5,a+.02,r+.5)}function h0(i,t){if(b.frame%40||i.dead)return;let e=z.surfaceY(i.x,i.z)-i.y;e<10&&v_(i,t);let n=b.boss?2:e>12?8:t?10:6;if(b.enemies.filter(f=>!f.minion&&!f.passive).length>=n||Math.random()<.3||b.playTime<1200)return;let s=Math.random()*Math.PI*2,r=rnd(18,34),a=Math.floor(i.x+Math.cos(s)*r),o=Math.floor(i.z+Math.sin(s)*r);if(!z.loadedAt(a,o))return;let l,c;if(e<10){if(c=z.topSolid(a,o)+1,c<=Ce)return;let f=z.biomeAt(a,o);f===6?l=pick(["scorpion","scorpion","snake",t?"bat":"beetle"]):f===8?l=pick(["moth","moth","moth",t?"spider":"beetle",t?"bat":"wasp"]):f===3&&Math.random()<.45?l="toad":t?l=pick(["marten","marten","bat","bat","beetle","spider"]):f===3?l=pick(["snake","snake","wasp","beetle"]):f===2?l=pick(["beetle","hawklet","wasp"]):l=pick(["beetle","beetle","wasp","wasp","snake"]),!t&&Math.random()<.05&&!b.enemies.some(d=>d.type==="goldbeetle")&&(l="goldbeetle",Bt("Ein Goldk\xE4fer! Schnapp ihn dir!","#ffd76a")),l==="hawklet"&&b.enemies.some(d=>d.type==="hawklet")&&(l="wasp"),Vi[l].fly&&(c+=irnd(2,6))}else{l=i.y<20?pick(["spider","spider","bat","beetle"]):pick(["beetle","beetle","bat","snake","spider"]),c=-1;for(let d=0;d<16;d++){let p=Math.floor(i.y)+irnd(-8,8);if(z.get(a,p,o)===AIR&&z.get(a,p+1,o)===AIR&&Oe[z.get(a,p-1,o)]){c=p;break}}if(c<0)return}let h=Vi[l];if(!Gn(h,a+.5,c,o+.5))return;let u=En(l,a+.5,c+.02,o+.5);l!=="goldbeetle"&&(u.hp=u.maxhp=Math.round(u.maxhp*(1+.8*ch(i))),b.day>1&&Math.random()<.05+.05*ch(i)&&Oo(u))}function ch(i){return Math.min(1,Math.hypot(i.x-z.spawn[0],i.z-z.spawn[2])/1600+(b.day-1)/50)}var a0={};function si(i,t,e,n,s){let r=a0[i];r||(r=a0[i]=new Kr({map:e0(i),transparent:!0,alphaTest:.3}));let a=new Va(r.clone());a.scale.set(.42,.42,1),b.scene.add(a);let o={id:i,n:t,x:e,y:n,z:s,vx:rnd(-1.5,1.5),vy:rnd(2,4),vz:rnd(-1.5,1.5),hw:.12,h:.24,age:0,sprite:a,held:!1,magnet:!1};return b.drops.push(o),o}function u0(i,t){for(let e of b.drops){if(e.age++,!e.held){let a=Math.hypot(t.x-e.x,t.y+.25-e.y,t.z-e.z);if(!t.dead&&(e.magnet||a<2.2*Prog.pickup()&&e.age>25)&&No(t.inv,e.id)){e.magnet=!0;let o=9/Math.max(.4,a);if(e.vx=(t.x-e.x)*o*.5,e.vy=(t.y+.3-e.y)*o*.5,e.vz=(t.z-e.z)*o*.5,e.x+=e.vx*i,e.y+=e.vy*i,e.z+=e.vz*i,a<.45){let l=ni(t.inv,e.id,e.n);l<e.n&&(Snd.play("pickup"),yi(t.x,t.y+.8,t.z,"+"+(e.n-l)+" "+IT[e.id].n,"#f3e3c3")),e.n=l,l?e.magnet=!1:e.dead=!0}}else e.vy-=18*i,e.vx*=.96,e.vz*=.96,Wn(e,i),e.onGround&&(e.vx*=.8,e.vz*=.8);e.age>3600*5&&(e.dead=!0)}let n=e.sprite;n.position.set(e.x,e.y+.2+Math.sin(e.age*.06)*.05,e.z);let s=z.light(Math.floor(e.x),Math.floor(e.y+.2),Math.floor(e.z)),r=Math.max(.25,Math.max((s>>4)/15,(s&15)/15));n.material.color.setRGB(r,r,r)}for(let e of b.drops)e.dead&&(b.scene.remove(e.sprite),e.sprite.material.dispose());b.drops=b.drops.filter(e=>!e.dead)}function f0(i,t,e){let n=t<z.surfaceY(i,e)-10,s=[["larve",1,3,.8],["harz",1,3,.6],["beere",2,4,.45],["bernstein",1,3,.35],["herzwurzel",1,1,.08]],r=z.structsNear(i,e,14)[0];r&&s.push(["bernstein",2,5,.8],["eisen",1,4,.5],["kristall",1,2,.25],["herzwurzel",1,1,.12],["larvenbrei",1,2,.4]),n&&s.push(["eisen",2,5,.4],["fackel",3,6,.4],["kristall",1,3,.18],["seide",1,2,.2]);let a=!1;for(let[o,l,c,h]of s)Math.random()<h&&(si(o,irnd(l,c),i+.5,t+.5,e+.5),a=!0);a||si("larve",1,i+.5,t+.5,e+.5),z.get(i,t,e)!==AIR&&z.set(i,t,e,AIR),yi(i+.5,t+1,e+.5,"Nest gepl\xFCndert!","#ffe08a"),ce("nests"),Snd.play("pickup"),Prog.gain(r?12:6),Prog.event("nest")}function n0(i,t,e,n,s,r,a,o,l){let c=new Se(new Fe(i==="wind"?.5:.12,i==="wind"?.5:.12,i==="wind"?.5:.45),new Ai({color:l||16777215,transparent:!0,opacity:i==="wind"?.5:1}));b.scene.add(c),b.projs.push({kind:i,x:t,y:e,z:n,vx:s,vy:r,vz:a,dmg:o,life:240,m:c})}function d0(i,t){for(let e of b.projs)e.x+=e.vx*i,e.y+=e.vy*i,e.z+=e.vz*i,e.life--,e.kind==="feather"&&(e.vy-=2*i),e.m.position.set(e.x,e.y,e.z),e.m.lookAt(e.x+e.vx,e.y+e.vy,e.z+e.vz),e.kind==="wind"&&(e.m.rotation.z+=.3,e.m.scale.setScalar(1+Math.sin(e.life*.3)*.2)),z.solidAt(Math.floor(e.x),Math.floor(e.y),Math.floor(e.z))&&e.kind!=="wind"&&(e.life=0,re.burst(e.x,e.y,e.z,"#c9b08a",4,1.5)),!t.dead&&Math.hypot(t.x-e.x,t.y+.25-e.y,t.z-e.z)<.5&&(Xn(t,e.dmg,{x:e.x-e.vx,z:e.z-e.vz},b.boss&&b.boss.alive?{kind:"boss",name:Hi[b.boss.kind].name}:{kind:"proj",name:e.kind==="wind"?"einem Windsto\xDF":"einer Feder"}),e.life=0);for(let e of b.projs)e.life<=0&&(b.scene.remove(e.m),e.m.geometry.dispose(),e.m.material.dispose());b.projs=b.projs.filter(e=>e.life>0)}function p0(i){let e=Math.round((14+BEAKS[i.beak].dmg)*Prog.drumDmg()),n=0;for(let s of b.enemies.slice())Math.hypot(s.x-i.x,s.y-i.y,s.z-i.z)<5.5&&(xr(s,e,{x:i.x,z:i.z,drumKill:!0}),n++);if(b.boss&&b.boss.alive){let s=b.boss.center();Math.hypot(s[0]-i.x,s[1]-i.y,s[2]-i.z)<5.5+2&&b.boss.hurt(e,i)}for(let s=0;s<40;s++){let r=s/40*Math.PI*2;re.add(i.x,i.y+.3,i.z,Math.cos(r)*7,.5,Math.sin(r)*7,"#ffe9b0",.08,26,{grav:0,drag:.92,glow:!0})}Snd.play("boom"),Di(.4),n&&yi(i.x,i.y+1.2,i.z,"Trommelwirbel!","#ffd76a",!0),ce("drums")}function m0(i,t,e){let n=Math.min(1,t/14),s=2.2+n*2.2,r=Math.round(e*(.8+n*2.4)*Prog.dive());Snd.play("slam"),Di(.25+n*.5);let a=z.get(Math.floor(i.x),Math.floor(i.y-.1),Math.floor(i.z)),o=T[a]&&T[a].map||"#8a7a6a";for(let c=0;c<26;c++){let h=c/26*Math.PI*2;re.add(i.x+Math.cos(h)*.4,i.y+.1,i.z+Math.sin(h)*.4,Math.cos(h)*(3+n*4),1.5+Math.random()*2,Math.sin(h)*(3+n*4),o,.07,34)}i.vy=4;let l=0;for(let c of b.enemies.slice())!c.passive&&Math.hypot(c.x-i.x,c.y-i.y,c.z-i.z)<s+c.hw&&(xr(c,r,i),l++);if(b.boss&&b.boss.alive){for(let c of b.boss.hitboxes())if(Math.hypot(c[0]-i.x,c[1]-i.y,c[2]-i.z)<s+c[3]){b.boss.hurt(r,i),l++;break}}l&&(i.dodge=16,yi(i.x,i.y+1.1,i.z,"Sturzpick!","#ffd76a",!0),ce("slams"),Prog.event("slam"))}function g0(i){if(b.trial){Bt("Die Pr\xFCfung l\xE4uft schon!","#ffb070");return}b.boss||(b.trial={x:i.x+.5,y:i.y,z:i.z+.5,bx:i.x,by:i.y,bz:i.z,wave:0,t:90},Snd.play("trial"),Di(.3),Bi("Pr\xFCfung des Trommelsteins","\xDCberstehe drei Wellen","#ffb04a"))}function x0(i,t){let e=b.trial;if(!e)return;if(b.frame%3===0){let s=b.frame*.1;re.add(e.x+Math.cos(s)*.9,e.y+.2,e.z+Math.sin(s)*.9,0,1.4,0,"#ffb04a",.06,50,{grav:0,glow:!0})}let n=s=>{for(let r of b.enemies.slice())r.trial&&nn(r);b.trial=null,s&&Bt(s,"#ff9c7a")};if(i.dead){n("Die Pr\xFCfung ist gescheitert. Der Stein wartet auf dich.");return}if(Math.hypot(i.x-e.x,i.y-e.y,i.z-e.z)>34){n("Du hast die Pr\xFCfung verlassen.");return}if(e.left=b.enemies.filter(s=>s.trial).length,e.t>0){if(--e.t===0){if(e.wave>=3){z.set(e.bx,e.by,e.bz,58),b.trial=null;for(let[l,c]of[["bernstein",irnd(6,10)],["kristall",irnd(1,4)],["larvenbrei",2]].concat(Math.random()<.6?[["herzwurzel",1]]:[]))si(l,c,e.x,e.y+1.3,e.z);Bi("Pr\xFCfung bestanden","Der Trommelstein verstummt","#9ee07a"),Snd.play("win"),ce("trials"),Prog.gain(140),Prog.event("trial");return}e.wave++;let s=z.biomeAt(e.x,e.z),r=s===6?["scorpion","scorpion","snake"]:s===3?["toad","snake","beetle"]:s===8?["moth","moth","spider"]:["beetle","minibeetle","wasp","snake"],a=["marten","spider"].concat(r),o=2+e.wave+Math.floor(ch(i)*3);for(let l=0;l<o;l++){let c=l/o*6.283+Math.random(),h=pick(e.wave===3?a:r);for(let u=0;u<12;u++){let f=4+u*.5,d=e.x+Math.cos(c+u)*f,p=e.z+Math.sin(c+u)*f,v=e.y-2;for(;v<e.y+4&&!Gn(Vi[h],d,v,p);)v++;if(!Gn(Vi[h],d,v,p))continue;let m=En(h,d,v+.02,p,!0);m.trial=!0,m.hp=m.maxhp=Math.round(m.maxhp*(1+ch(i)*.8)),e.wave===3&&l===0&&Oo(m),re.burst(d,v+.3,p,"#ffb04a",10,2,{glow:!0});break}}Snd.play("trial"),Bt("Welle "+e.wave+" von 3","#ffb04a")}return}e.left||(e.t=80)}var ef=[{g:{chitin:5},o:"bernstein",n:1},{g:{stachel:3},o:"bernstein",n:1},{g:{harz:6},o:"bernstein",n:1},{g:{eisen:2},o:"bernstein",n:1},{g:{bernstein:1},o:"fackel",n:8},{g:{bernstein:2},o:"plattform",n:12},{g:{bernstein:3},o:"larvenbrei",n:2},{g:{bernstein:3},o:"nistplatz",n:1},{g:{bernstein:10},o:"herzwurzel",n:1,daily:!0}],y_=["Bernstein gegen Fackeln - fairer geht es nicht!","Ich laufe kopf\xFCber den Stamm hinab. Du nicht, was?","Nachts schlafe ich in meiner H\xF6hle. Solltest du auch.","Die K\xE4ferk\xF6nigin mag Borkenk\xF6der. Ganz sicher.","Chitin, Stacheln, Harz - ich nehme alles!","Tief unten soll ein Wurm so gro\xDF wie ein Baum hausen.","Ein Kleiber verklebt sein Nest mit Lehm. Klug, oder?","Herzwurzeln sind selten. Eine pro Tag, mehr gibt es nicht.","Hast du die alten Spechth\xF6hlen unter der Erde gesehen?","Wenn du am Stamm trommelst, zittern alle K\xE4fer!"],di={k:null,init(){this.k&&this.k.model&&b.scene.remove(this.k.model.root);let i=z.spawn[0]+5,t=z.spawn[2]-3,e=z.surfaceY(i,t)+1;t:for(let n=3;n<14;n++)for(let s=0;s<16;s++){let r=Math.floor(z.spawn[0]+Math.cos(s/16*6.283)*n),a=Math.floor(z.spawn[2]+Math.sin(s/16*6.283)*n),o=z.surfaceY(r,a);if(z.get(r,o+1,a)===AIR&&z.get(r,o+2,a)===AIR&&z.get(r,o,a)!==28&&Math.abs(o-z.spawn[1])<4){i=r,t=a,e=o+1;break t}}this.k={home:[i,t],x:i+.5,y:e,z:t+.5,vx:0,vy:0,vz:0,hw:.18,h:.4,stepUp:!0,yaw:0,t:0,walk:0,say:"",sayT:0,model:zp()},b.scene.add(this.k.model.root)},near(i){let t=this.k;return t&&Math.hypot(i.x-t.x,i.y-t.y,i.z-t.z)<2.6},update(i,t,e){let n=this.k;if(!n)return;n.t++,e?(n.walk=0,n.yaw=Math.atan2(i.x-n.x,i.z-n.z)):n.walk?(n.vx=Math.sin(n.dir)*1,n.vz=Math.cos(n.dir)*1,n.yaw=n.dir,Math.hypot(n.x-n.home[0],n.z-n.home[1])>6&&(n.dir=Math.atan2(n.home[0]-n.x,n.home[1]-n.z)),Math.random()<.01&&(n.walk=0)):(n.vx=n.vz=0,Math.random()<.008&&(n.walk=1,n.dir=Math.random()*6.28),this.near(i)&&(n.yaw=Math.atan2(i.x-n.x,i.z-n.z))),n.vy-=21*t,Wn(n,t),n.onGround&&(n.hitX||n.hitZ)&&(n.vy=6),n.sayT>0&&n.sayT--,this.near(i)&&!n.sayT&&Math.random()<.004&&(n.say=pick(y_),n.sayT=300);let s=n.model,r=s.root;r.position.set(n.x,n.y,n.z);let a=n.yaw-r.rotation.y;for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;r.rotation.y+=a*.2;let o=n.walk?Math.abs(Math.sin(n.t*.35))*.06:0;s.p.body.position.y=.16+o,s.p.head.rotation.x=Math.sin(n.t*.04)*.1,s.shade(n.x,n.y+.3,n.z)}};T;clamp;var sn=(i,t=3)=>(Math.round(i*10**t)/10**t).toFixed(t),rf=i=>{let t=Math.floor((i%1+1)%1*1440);return String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0")},v0=i=>Math.round(((i-.25)%1+1)%1*24e3),__=i=>((i/24e3+.25)%1+1)%1;function y0(){let i=-Math.sin(lt.yaw),t=-Math.cos(lt.yaw);return Math.abs(t)>=Math.abs(i)?t<0?"Norden (-Z)":"S\xFCden (+Z)":i>0?"Osten (+X)":"Westen (-X)"}var ga={on:!1,chunks:!1,boxes:!1,help:!1,f3Held:!1,combo:!1,gpu:null,lines:null,boxPool:[],input(i,t){t.F3&&(this.f3Held=!0,this.combo=!1),this.f3Held&&i.F3&&(t.KeyG&&(this.chunks=!this.chunks,this.combo=!0,Bt("Chunkgrenzen "+(this.chunks?"an":"aus"),"#c9e88a"),t.KeyG=!1),t.KeyB&&(this.boxes=!this.boxes,this.combo=!0,Bt("Hitboxen "+(this.boxes?"an":"aus"),"#c9e88a"),t.KeyB=!1),t.KeyQ&&(this.help=!this.help,this.combo=!0,t.KeyQ=!1)),this.f3Held&&!i.F3&&(this.f3Held=!1,this.combo||(this.on=!this.on))},gpuName(){if(this.gpu)return this.gpu;try{let i=Lt.renderer.getContext(),t=i.getExtension("WEBGL_debug_renderer_info");this.gpu=String(t?i.getParameter(t.UNMASKED_RENDERER_WEBGL):i.getParameter(i.RENDERER)).replace(/ANGLE \((.*)\)/,"$1").slice(0,60)}catch{this.gpu="unbekannt"}return this.gpu},update3D(i){if(!this.lines){let e=[],n=[];for(let r=0;r<=3;r++)for(let a=0;a<=3;a++){let o=(r===1||r===2)&&(a===1||a===2);e.push((r-1)*Kt,0,(a-1)*Kt,(r-1)*Kt,Ot,(a-1)*Kt);let l=o?[1,.85,.2]:[.3,.5,1];n.push(...l,...l)}for(let r=0;r<=Ot;r+=Kt){let a=[[0,0,Kt,0],[Kt,0,Kt,Kt],[Kt,Kt,0,Kt],[0,Kt,0,0]];for(let[o,l,c,h]of a)e.push(o,r,l,c,r,h),n.push(1,.85,.2,1,.85,.2)}let s=new hi;s.setAttribute("position",new Pe(e,3)),s.setAttribute("color",new Pe(n,3)),this.lines=new bs(s,new ss({vertexColors:!0,transparent:!0,opacity:.8,depthTest:!0})),this.lines.frustumCulled=!1,Lt.scene.add(this.lines)}this.lines.visible=this.chunks,this.chunks&&this.lines.position.set(Math.floor(i.x/Kt)*Kt,0,Math.floor(i.z/Kt)*Kt);let t=[];if(this.boxes){for(let e of b.enemies)t.push([e.x,e.y,e.z,e.hw,e.h,16777215]);for(let e of b.drops)t.push([e.x,e.y-.12,e.z,.12,.24,10412154]);for(let e of ot.peers.values())e.P&&t.push([e.P.x,e.P.y,e.P.z,e.P.hw||.2,e.P.h||.5,8046847]);if((lt.fp===!1||lt.front)&&t.push([i.x,i.y,i.z,i.hw,i.h,16766826]),b.boss&&b.boss.alive&&b.boss.hitboxes)for(let e of b.boss.hitboxes())t.push([e[0],e[1]-e[3],e[2],e[3],e[3]*2,16738906])}for(;this.boxPool.length<t.length;){let e=new bs(new Zs(new Fe(1,1,1)),new ss({color:16777215}));e.frustumCulled=!1,Lt.scene.add(e),this.boxPool.push(e)}this.boxPool.forEach((e,n)=>{let s=t[n];e.visible=!!s,s&&(e.position.set(s[0],s[1]+s[4]/2,s[2]),e.scale.set(s[3]*2,s[4],s[3]*2),e.material.color.setHex(s[5]))})},draw(i,t){if(this.help&&this.drawHelp(),!this.on)return;let e=Lt.renderer.info,n=Math.floor(i.x),s=Math.floor(i.y),r=Math.floor(i.z),a=Math.hypot(i.vx,i.vz),o=["Peckventure 3D "+t.version+" ("+(ot.on?ot.isHost?"Mehrspieler, Host":ot.dedicated?"Server: "+(ot.server||"?"):"Mehrspieler":"Einzelspieler")+")",(t.fps||"--")+" FPS \xB7 Aufl\xF6sung "+Math.round(Lt.dynScale*(opts.res3||1)*100)+"% \xB7 Sichtweite "+(opts.rd3||96),"Zeichenaufrufe "+e.render.calls+" \xB7 Dreiecke "+Math.round(e.render.triangles/1e3)+"k","Gegner "+b.enemies.length+" \xB7 Items "+b.drops.length+(b.boss?" \xB7 Boss aktiv":"")+(ot.on?" \xB7 Spieler "+(ot.peers.size+1):""),"","XYZ: "+sn(i.x)+" / "+sn(i.y)+" / "+sn(i.z),"Block: "+n+" "+s+" "+r,"Chunk: "+Math.floor(n/Kt)+" "+Math.floor(s/Kt)+" "+Math.floor(r/Kt)+" (in Chunk "+(n%Kt+Kt)%Kt+" "+(s%Kt+Kt)%Kt+" "+(r%Kt+Kt)%Kt+")","Blickrichtung: "+y0()+" ("+sn((-lt.yaw*180/Math.PI%360+540)%360-180,1)+" / "+sn(lt.pitch*180/Math.PI,1)+")","Biom: "+((un[z.biomeAt(i.x,i.z)]||{}).n||"?"),"Oberfl\xE4che "+z.surfaceY(i.x,i.z)+" \xB7 Meeresspiegel "+Ce+" \xB7 Welt unendlich \xB7 Chunk "+(Math.floor(i.x)>>4)+","+(Math.floor(i.z)>>4),"Tag "+b.day+", "+rf(b.time)+" Uhr (Zeit "+v0(b.time)+")","Wetter: "+(t.weather().target>.75?"Gewitter":t.weather().target>0?"Regen":"klar"),"Modus: "+(b.mode==="creative"?"Kreativ":"\xDCberleben")+(i.fly?" \xB7 fliegt":"")+(i.sprint?" \xB7 sprintet":"")+(i.cling?" \xB7 klettert":i.gliding?" \xB7 gleitet":i.swim?" \xB7 schwimmt":i.onGround?" \xB7 am Boden":" \xB7 in der Luft"),"Tempo: "+sn(a,2)+" m/s \xB7 f\xE4llt "+sn(-Math.min(0,i.vy),2)+" m/s"],l=performance.memory,c=i.target,h=["JavaScript: "+(l?Math.round(l.usedJSHeapSize/1048576)+" / "+Math.round(l.jsHeapSizeLimit/1048576)+" MB":"unbekannt"),"Geometrien "+e.memory.geometries+" \xB7 Texturen "+e.memory.textures,"","Anzeige: "+innerWidth+"x"+innerHeight+" \xB7 Sichtfeld "+Math.round(Lt.camera.fov),this.gpuName(),"","Seed: "+z.seed];if(c&&c.kind==="block"){let f=T[c.id]||{};h.push("","Ziel-Block: "+c.x+" "+c.y+" "+c.z,(f.n||"?")+" (#"+c.id+")","H\xE4rte "+f.hard+" \xB7 Stufe "+(f.tier||0)+(f.tier>BEAKS[i.beak].tier?" (zu hart)":""));let d=z.dmg.get(z.idx(c.x,c.y,c.z));d&&h.push("Besch\xE4digt "+Math.round(100*d/f.hard)+"%")}else c&&c.kind==="ent"&&h.push("","Ziel: "+(c.e.n||"Boss"),"Leben "+Math.ceil(c.e.hp)+" / "+c.e.maxhp);let u=(f,d)=>{let p=2;for(let v of f){if(v){let m=textW(v)+4,g=d?VW-m-2:2;ctx.fillStyle="rgba(16,12,10,0.72)",ctx.fillRect(g,p,m,10),text(v,d?VW-4:4,p+1,"#ececec",1,d?2:0,!1)}p+=10}};u(o,!1),u(h,!0),text("F3+G Chunkgrenzen \xB7 F3+B Hitboxen \xB7 F3+Q Hilfe",4,VH-10,"rgba(236,236,236,0.7)",1,0,!1)},drawHelp(){let i=["Tastenk\xFCrzel","F1  Anzeige aus-/einblenden","F2  Bildschirmfoto","F3  Debug-Anzeige","F3+G  Chunkgrenzen","F3+B  Hitboxen","F3+Q  diese Hilfe","F5  Kameraperspektive","F11  Vollbild","T / Enter  Chat \xB7 /  Befehl","Strg oder 2x W  Sprinten","2x Leertaste  Fliegen (Kreativ)"],e=i.length*10+8,n=VW-170-4,s=VH-e-40;ctx.fillStyle="rgba(16,12,10,0.8)",ctx.fillRect(n,s,170,e),i.forEach((r,a)=>text(r,n+6,s+5+a*10,a?"#ececec":"#ffd76a",1,0,!1))}};function _0(i){let t=Lt.renderer.domElement,e=document.createElement("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0),i&&(n.imageSmoothingEnabled=!1,n.drawImage(cv,0,0,e.width,e.height));let s=e.toDataURL("image/png"),r=new Date,a=l=>String(l).padStart(2,"0"),o="Peckventure_"+r.getFullYear()+"-"+a(r.getMonth()+1)+"-"+a(r.getDate())+"_"+a(r.getHours())+"."+a(r.getMinutes())+"."+a(r.getSeconds())+".png";if(window.peckDesktop&&window.peckDesktop.saveShot)window.peckDesktop.saveShot(o,s).then(l=>Bt(l&&l.ok?"Bildschirmfoto gespeichert: "+o:"Bildschirmfoto fehlgeschlagen",l&&l.ok?"#9ee07a":"#ff6a5a"));else{let l=document.createElement("a");l.href=s,l.download=o,document.body.appendChild(l),l.click(),l.remove(),Bt("Bildschirmfoto: "+o,"#9ee07a")}}var M_={survival:"survival",s:"survival",0:"survival",\u00FCberleben:"survival",ueberleben:"survival",creative:"creative",c:"creative",1:"creative",kreativ:"creative"};function b_(i){i=i.toLowerCase();let t=Object.keys(IT);return t.find(e=>e.toLowerCase()===i)||t.find(e=>IT[e].n.toLowerCase()===i.replace(/_/g," "))||t.find(e=>e.toLowerCase().startsWith(i))||t.find(e=>IT[e].n.toLowerCase().startsWith(i.replace(/_/g," ")))||t.find(e=>IT[e].n.toLowerCase().includes(i.replace(/_/g," ")))}function nf(i,t){return i==null?NaN:i.startsWith("~")?t+(i.length>1?parseFloat(i.slice(1)):0):parseFloat(i)}var hh={history:[],hi:-1,list:{help:{a:[],d:"Alle Befehle anzeigen"},gamemode:{a:["survival|creative"],d:"Spielmodus wechseln (auch /gm 0 oder 1)",cheat:!0},tp:{a:["x y z"],d:"Teleportieren (~ = relativ), /tp spawn",cheat:!0},time:{a:["set day|noon|night|midnight|<zahl>","add <zahl>","query"],d:"Tageszeit (0 = 6 Uhr, 6000 = Mittag)",cheat:!0,host:!0},weather:{a:["clear|rain|thunder"],d:"Wetter \xE4ndern",cheat:!0,host:!0},give:{a:["<item> [anzahl]"],d:"Gegenstand geben (Name oder ID)",cheat:!0},items:{a:["[suche]"],d:"Gegenstands-IDs auflisten"},summon:{a:["<wesen>"],d:"Gegner oder Tiere erscheinen lassen",cheat:!0,host:!0},kill:{a:[],d:"Dich selbst besiegen"},heal:{a:[],d:"Leben, Ausdauer und S\xE4ttigung auff\xFCllen",cheat:!0},clear:{a:[],d:"Rucksack leeren",cheat:!0},spawnpoint:{a:[],d:"Aufwachpunkt hierher setzen"},seed:{a:[],d:"Weltsamen anzeigen"},pos:{a:[],d:"Eigene Position anzeigen"}},say(i,t){ot.say(null,i,t||"#c9d4ff")},run(i,t){let e=t.P;this.history.push(i),this.history.length>30&&this.history.shift(),this.hi=-1;let n=i.slice(1).trim().split(/\s+/),s=(n.shift()||"").toLowerCase();s==="gm"&&(s="gamemode"),s==="teleport"&&(s="tp"),s==="?"&&(s="help");let r=this.list[s];if(ot.say(null,i,"#8a8a8a"),!r){this.say("Unbekannter Befehl: /"+s+" - /help zeigt alle Befehle","#ff8a7a");return}if(r.cheat&&ot.on&&!ot.isHost){this.say("Diesen Befehl kann nur der Gastgeber der Welt benutzen.","#ff8a7a");return}if(r.host&&ot.dedicated){this.say("Zeit, Wetter und Gegner steuert der Server.","#ff8a7a");return}r.cheat&&(b.cheats=!0);let a=t.weather();switch(s){case"help":for(let o in this.list)this.say("/"+o+(this.list[o].a.length?" "+this.list[o].a[0]:"")+" - "+this.list[o].d,"#e0e0e0");break;case"gamemode":{let o=M_[(n[0]||"").toLowerCase()];if(!o){this.say("Benutzung: /gamemode survival oder /gamemode creative","#ff8a7a");break}af(e,o),this.say("Spielmodus: "+(o==="creative"?"Kreativ":"\xDCberleben"),"#9ee07a");break}case"tp":{if((n[0]||"").toLowerCase()==="spawn"){[e.x,e.y,e.z]=[e.spawn[0]+.5,e.spawn[1]+.05,e.spawn[2]+.5],e.vx=e.vy=e.vz=0,this.say("Zum Aufwachpunkt teleportiert.","#9ee07a");break}let o=nf(n[0],e.x),l=nf(n[1],e.y),c=nf(n[2],e.z);if([o,l,c].some(isNaN)){this.say("Benutzung: /tp x y z (z. B. /tp ~ ~10 ~)","#ff8a7a");break}e.x=o,e.y=clamp(l,1,Ot+40),e.z=c,e.vx=e.vy=e.vz=0,e.cling=null,this.say("Teleportiert nach "+sn(e.x,1)+" "+sn(e.y,1)+" "+sn(e.z,1),"#9ee07a");break}case"time":{let o=(n[0]||"query").toLowerCase(),l=(n[1]||"").toLowerCase(),c={day:1e3,tag:1e3,morning:0,morgen:0,noon:6e3,mittag:6e3,night:13e3,nacht:13e3,midnight:18e3,mitternacht:18e3,evening:12e3,abend:12e3};if(o==="query"){this.say("Tag "+b.day+", "+rf(b.time)+" Uhr (Zeit "+v0(b.time)+")","#e0e0e0");break}let h=c[l]!=null?c[l]:parseFloat(l);if(isNaN(h)){this.say("Benutzung: /time set day|night|<zahl> oder /time add <zahl>","#ff8a7a");break}if(o==="add"){let u=b.time+h/24e3;b.day+=Math.floor(u),b.time=(u%1+1)%1}else if(o==="set")b.time=__(h);else{this.say("Benutzung: /time set|add|query","#ff8a7a");break}ot.on&&ot.isHost&&ot.handlers.timeMsg&&ot.send(ot.handlers.timeMsg()),this.say("Zeit: "+rf(b.time)+" Uhr","#9ee07a");break}case"weather":{let o=(n[0]||"").toLowerCase(),l={clear:0,klar:0,sonne:0,rain:.6,regen:.6,thunder:1,gewitter:1}[o];if(l==null){this.say("Benutzung: /weather clear|rain|thunder","#ff8a7a");break}a.target=l,a.t=3600*5,l===0&&(a.rain=Math.min(a.rain,.3)),ot.on&&ot.isHost&&ot.handlers.timeMsg&&ot.send(ot.handlers.timeMsg()),this.say("Wetter: "+(l===0?"klar":l<1?"Regen":"Gewitter"),"#9ee07a");break}case"give":{if(!n[0]){this.say("Benutzung: /give <item> [anzahl] - /items zeigt die IDs","#ff8a7a");break}let o=b_(n[0]);if(!o){this.say("Unbekannter Gegenstand: "+n[0],"#ff8a7a");break}let l=clamp(parseInt(n[1]||"1",10)||1,1,999),c=ni(e.inv,o,l);this.say(l-c+"x "+IT[o].n+" erhalten"+(c?" (Rucksack voll)":""),"#9ee07a");break}case"items":{let o=(n[0]||"").toLowerCase(),l=Object.keys(IT).filter(c=>!o||c.toLowerCase().includes(o)||IT[c].n.toLowerCase().includes(o));for(let c=0;c<l.length;c+=6)this.say(l.slice(c,c+6).join(", "),"#e0e0e0");l.length||this.say("Nichts gefunden.","#ff8a7a");break}case"summon":{let o=(n[0]||"").toLowerCase(),l=Object.keys(Vi).find(f=>f===o||Vi[f].n.toLowerCase().startsWith(o));if(!o||!l){this.say("Wesen: "+Object.keys(Vi).join(", "),"#ff8a7a");break}let c=2.5,h=e.x-Math.sin(lt.yaw)*c,u=e.z-Math.cos(lt.yaw)*c;En(l,h,e.y+.5,u),this.say(Vi[l].n+" erscheint.","#9ee07a");break}case"kill":e.dead||(e.lastCause={kind:"cmd"},e.hp=0,t.killPlayer(e));break;case"heal":e.hp=e.maxhp,e.sta=999,e.food=20,this.say("Geheilt.","#9ee07a");break;case"clear":e.inv.fill(null),this.say("Rucksack geleert.","#9ee07a");break;case"spawnpoint":e.spawn=[Math.floor(e.x),Math.floor(e.y),Math.floor(e.z)],this.say("Aufwachpunkt gesetzt: "+e.spawn.join(" "),"#9ee07a");break;case"seed":this.say("Seed: "+z.seed,"#e0e0e0");break;case"pos":this.say("Position: "+sn(e.x,1)+" "+sn(e.y,1)+" "+sn(e.z,1)+" \xB7 "+y0(),"#e0e0e0");break}},recall(i){return this.history.length?(this.hi=this.hi<0?i<0?this.history.length-1:-1:this.hi+i,this.hi<0||this.hi>=this.history.length?(this.hi=-1,""):this.history[this.hi]):null}};function af(i,t){b.mode=t,t!=="creative"?i.fly=!1:i.hp=i.maxhp}var sf=null;function M0(){return sf||(sf=Object.keys(IT).sort((i,t)=>(IT[i].tile!=null?0:1)-(IT[t].tile!=null?0:1))),sf}var Gi={me:"#ff3a3a",peer:"#7aff8a",sleep:"#ffd76a",kuno:"#7fa8e0",room:"#c9a26a",boss:"#ff8a00",struct:"#e08aff"},S_=[["#5fa83a","Wiese"],["#3f8a2e","Laubwald"],["#8cc04a","Birkenhain"],["#d8742a","Herbstwald"],["#2b5e48","Nadelwald"],["#4f7a3a","Moor"],["#e8f0f8","Schnee"],["#6d6f78","Fels"],["#d8c88a","Sand"],["#f0a0c0","Kirschhain"],["#3ac8b8","Leuchtwald"],["#3a78c0","Wasser"]],et={wood0:"#1e120c",wood1:"#3a2618",wood2:"#5a3820",wood3:"#8a5a33",wood4:"#b07a45",ink:"#f3e3c3",dim:"#a8937a",gold:"#ffd76a",red:"#ff6a5a",green:"#9ee07a",slot:"#24170f"},uh=[{t:"Picke 5 Holz von einem Baum",h:"Linksklick (halten) auf einen Stamm",ok:i=>Vn(i.inv,"holz")>=5||(b.stats.wood||0)>=5,r:[["harz",2]]},{t:"Kralle dich an einem Stamm fest",h:"Am Stamm W dr\xFCcken, dann hochklettern",ok:()=>b.stats.climbedOnce,r:[["larve",3]]},{t:"Schlecke eine Larve aus Morschholz",h:"Q zielt mit der Zunge auf graues Morschholz",ok:()=>b.stats.licked,r:[["beere",4]]},{t:"Stelle Bretter her",h:"Tab \xF6ffnet Rucksack und Werkbank",ok:()=>b.stats.craft_bretter,r:[["bretter",8]]},{t:"Stelle Fackeln her",h:"Holz + Harz an der Werkbank",ok:()=>b.stats.craft_fackel,r:[["fackel",6]]},{t:"Baue eine Schlafh\xF6hle",h:"10 Holz + 10 Laub, dann setzen (Rechtsklick)",ok:()=>b.stats.nest,r:[["larvenbrei",1]]},{t:"Besuche Kuno den Kleiber",h:"Er wohnt nahe deinem Startpunkt (blau auf der Karte)",ok:()=>b.stats.traded,r:[["bernstein",2]]},{t:"Trommle am Stamm",h:"Festkrallen, dann F: Schockwelle",ok:()=>b.stats.drums,r:[["chitin",4]]},{t:"Schmiede den Bernsteinschnabel",h:"Bernstein liegt gl\xFChend im Gestein",ok:i=>i.beak>=1,r:[["herzwurzel",1]]},{t:"Steige tief hinab (unter H\xF6he 20)",h:"Folge H\xF6hlen nach unten, nimm Fackeln mit",ok:()=>b.stats.deep,r:[["fackel",10]]},{t:"Besiege die Borkenk\xE4fer-K\xF6nigin",h:"Borkenk\xF6der an der Oberfl\xE4che benutzen",ok:()=>b.bosses.queen,r:[["herzwurzel",1]]},{t:"Besiege Nachtschwinge",h:"Mondfeder bei Nacht benutzen",ok:()=>b.bosses.owl,r:[["larvenbrei",3]]},{t:"Besiege den Erdwurm-Koloss",h:"Wurmk\xF6der tief unter der Erde",ok:()=>b.bosses.worm,r:[["kristall",6]]},{t:"Besiege den Habichtk\xF6nig",h:"Sturmfeder am Taghimmel",ok:()=>b.bosses.hawk,r:[]}];function b0(i){let t=uh[b.quest];if(t&&t.ok(i)){for(let[e,n]of t.r){let s=ni(i.inv,e,n);s&&si(e,s,i.x,i.y+.5,i.z)}Snd.play("lvl"),Bt("Aufgabe erledigt: "+t.t+(t.r.length?"  (+"+t.r.map(([e,n])=>n+" "+IT[e].n).join(", ")+")":""),et.gold),Prog.gain(35+b.quest*12),b.quest++,b.questFlash=90}}var xa=[{id:"pick",n:"Erster Pick",d:"Picke deinen ersten Block ab.",ok:i=>i.broke>=1},{id:"wood",n:"Holzwurm",d:"Picke 150 Holzbl\xF6cke.",ok:i=>i.wood>=150},{id:"fell",n:"Holzf\xE4ller",d:"F\xE4lle 10 B\xE4ume an der Wurzel.",ok:i=>i.felled>=10},{id:"night",n:"Nachtschw\xE4rmer",d:"\xDCberstehe deine erste Nacht.",ok:i=>i.days>=1},{id:"deep",n:"Tiefbohrer",d:"Steige unter H\xF6he 10 hinab.",ok:i=>i.deep10},{id:"nest",n:"Nestr\xE4uber",d:"Pl\xFCndere 10 Vogelnester.",ok:i=>i.nests>=10},{id:"drum",n:"Trommelwirbel",d:"Besiege 10 Gegner mit der Schockwelle.",ok:i=>i.drumKills>=10},{id:"tongue",n:"Lange Zunge",d:"Triff 25 Mal mit der Zunge.",ok:i=>i.tongue>=25},{id:"glide",n:"Segelflieger",d:"Gleite 30 Sekunden am St\xFCck.",ok:i=>i.glideMax>=1800},{id:"hunt",n:"Waldw\xE4chter",d:"Besiege 100 Gegner.",ok:()=>b.kills>=100},{id:"gold",n:"Goldrausch",d:"Fange einen Goldk\xE4fer.",ok:i=>i.gold>=1},{id:"trade",n:"Handelsvogel",d:"Tausche 10 Mal bei Kuno.",ok:i=>i.traded>=10},{id:"sleep",n:"Siebenschl\xE4fer",d:"Verschlafe 3 N\xE4chte.",ok:i=>i.slept>=3},{id:"queen",n:"K\xF6nigsm\xF6rder",d:"Besiege die Borkenk\xE4fer-K\xF6nigin.",ok:()=>b.bosses.queen},{id:"owl",n:"Lichtbringer",d:"Besiege Nachtschwinge.",ok:()=>b.bosses.owl},{id:"worm",n:"Wurmf\xE4nger",d:"Besiege den Erdwurm-Koloss.",ok:()=>b.bosses.worm},{id:"hawk",n:"Herr der L\xFCfte",d:"Besiege den Habichtk\xF6nig.",ok:()=>b.bosses.hawk},{id:"slam",n:"Fallbeil",d:"Triff 25 Mal mit dem Sturzflug.",ok:i=>i.slams>=25},{id:"dodge",n:"Nicht erwischt",d:"Weiche 20 Treffern mit der Rolle aus.",ok:i=>i.dodged>=20},{id:"elite",n:"Alphaj\xE4ger",d:"Besiege 5 Alpha-Tiere.",ok:i=>i.elites>=5},{id:"trial",n:"Gepr\xFCft",d:"Bestehe 3 Pr\xFCfungen am Trommelstein.",ok:i=>i.trials>=3},{id:"explore",n:"Weltenbummler",d:"Entdecke 10 Bauwerke.",ok:i=>i.structs>=10},{id:"biomes",n:"Alle L\xFCfte",d:"Besuche alle neun Gebiete.",ok:i=>i.prog&&i.prog.found&&[0,1,2,3,4,5,6,7,8].every(t=>i.prog.found["b"+t])},{id:"lvl10",n:"Trommler",d:"Erreiche Stufe 10.",ok:i=>i.prog&&i.prog.lvl>=10},{id:"lvl25",n:"Altmeister",d:"Erreiche Stufe 25.",ok:i=>i.prog&&i.prog.lvl>=25},{id:"star",n:"Sternschnabel",d:"Stelle den Sternschnabel her.",ok:()=>b.P&&b.P.beak>=4}],Kn={got:{},pop:[],load(){try{this.got=JSON.parse(localStorage.getItem("peckventure3d_ach")||"{}")}catch{this.got={}}},check(){for(let i of xa)if(!this.got[i.id]&&i.ok(b.stats)){this.got[i.id]=Date.now(),this.pop.push({a:i,t:300}),Snd.play("win");try{localStorage.setItem("peckventure3d_ach",JSON.stringify(this.got))}catch{}}},count(){return Object.keys(this.got).length}},Z={inv:!1,chest:null,map:!1,shop:!1,held:null,tip:null,scroll:0,hoverKey:"",iconCache:{},selNameT:0,lastSel:-1,heart:null,heartE:null,layout:null,init(){let i=[".KK.KK.","KRRKRRK","KRWRRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."];this.heart=spriteFromMap(i,{K:"#1a0808",R:"#e0303a",W:"#ffb0b8"}),this.heartE=spriteFromMap(i,{K:"#1a0808",R:"#3a1418",W:"#4a1c20"}),this.cursor=spriteFromMap(["K.....","KK....","KWK...","KWWK..","KWWWK.","KWWKKK","KKWK..","..KK.."],{K:"#1a0c06",W:"#f3e3c3"})},icon(i){return $u(i)},panel(i,t,e,n,s){i=Math.round(i),t=Math.round(t),ctx.fillStyle=et.wood0,ctx.fillRect(i-1,t-1,e+2,n+2),ctx.fillStyle=et.wood3,ctx.fillRect(i,t,e,n),ctx.fillStyle=et.wood4,ctx.fillRect(i,t,e,1),ctx.fillRect(i,t,1,n),ctx.fillStyle=et.wood2,ctx.fillRect(i,t+n-1,e,1),ctx.fillRect(i+e-1,t,1,n),ctx.fillStyle="rgba(58,38,24,0.94)",ctx.fillRect(i+3,t+3,e-6,n-6),ctx.fillStyle="rgba(0,0,0,0.25)",ctx.fillRect(i+3,t+3,e-6,1),ctx.fillStyle="rgba(255,220,160,0.035)";for(let r=t+8;r<t+n-4;r+=6)ctx.fillRect(i+4,r,e-8,1);ctx.fillStyle="#d9b56a";for(let[r,a]of[[i+1,t+1],[i+e-2,t+1],[i+1,t+n-2],[i+e-2,t+n-2]])ctx.fillRect(r,a,1,1);if(s){let r=textW(s)+12,a=Math.round(i+e/2-r/2);ctx.fillStyle=et.wood0,ctx.fillRect(a-1,t-6,r+2,12),ctx.fillStyle=et.wood2,ctx.fillRect(a,t-5,r,10),ctx.fillStyle=et.wood3,ctx.fillRect(a,t-5,r,1),text(s,i+e/2,t-3,et.gold,1,1)}},slot(i,t,e,n,s){ctx.fillStyle=n?et.gold:et.wood0,ctx.fillRect(i-1,t-1,e+2,e+2),ctx.fillStyle=n?"#8a6420":et.wood2,ctx.fillRect(i,t,e,e),ctx.fillStyle=s?"#3a2a1c":et.slot,ctx.fillRect(i+1,t+1,e-2,e-2),ctx.fillStyle="rgba(0,0,0,0.35)",ctx.fillRect(i+1,t+1,e-2,1)},item(i,t,e,n){if(!i)return;let s=this.icon(i.id),r=n>=18?2:1,a=(s.width>8,8*r);ctx.drawImage(s,Math.round(t+n/2-a/2),Math.round(e+n/2-a/2),a,a),i.n>1&&text(i.n,t+n-1,e+n-7,"#ffffff",1,2,"#000")},inRect(i,t,e,n){return mouse.x>=i&&mouse.x<i+e&&mouse.y>=t&&mouse.y<t+n},btn(i,t,e,n,s,r){r=r||{},i=Math.round(i),t=Math.round(t);let a=!r.disabled&&this.inRect(i,t,e,n),o=s+i+t;a&&this.hoverKey!==o&&(this.hoverKey=o,Snd.play("uiHover"));let l=a&&mouse.l?1:0;return ctx.fillStyle=et.wood0,ctx.fillRect(i-1,t-1+l,e+2,n+2),ctx.fillStyle=r.disabled?"#4a3a2c":a?"#a8703c":et.wood3,ctx.fillRect(i,t+l,e,n),ctx.fillStyle=a?"#d8a060":et.wood4,ctx.fillRect(i,t+l,e,1),ctx.fillStyle=et.wood2,ctx.fillRect(i,t+n-1+l,e,1),text(s,i+e/2,t+Math.round(n/2)-3+l,r.disabled?"#7a6a58":a?"#fff4d6":et.ink,1,1),a&&mouse.lp?(Snd.play("ui"),!0):!1},sign(i,t,e,n,s,r,a){i=Math.round(i),t=Math.round(t);let o=this.inRect(i,t,e,n),l="sign"+s;o&&this.hoverKey!==l&&(this.hoverKey=l,Snd.play("uiHover"));let c=o?Math.round(Math.sin(r)*1.5):0;ctx.fillStyle="#c9a26a";for(let u=t-10;u<t;u++)ctx.fillRect(i+10+(u>>1&1),u,1,1),ctx.fillRect(i+e-11+(u>>1&1),u,1,1);let h=i+c;return ctx.fillStyle=et.wood0,ctx.fillRect(h-1,t-1,e+2,n+2),ctx.fillStyle=o?"#b07a45":"#8a5a33",ctx.fillRect(h,t,e,n),ctx.fillStyle=o?"#d8a060":"#a8703c",ctx.fillRect(h,t,e,2),ctx.fillStyle="#5a3820",ctx.fillRect(h,t+n-2,e,2),ctx.fillStyle="rgba(60,30,10,0.35)",ctx.fillRect(h+4,t+5,e-8,1),ctx.fillRect(h+8,t+n-5,e-20,1),ctx.fillStyle="#3a2618",ctx.fillRect(h+10,t+2,1,1),ctx.fillRect(h+e-11,t+2,1,1),text(s,h+e/2,t+Math.round(n/2)-4-(a?3:0),o?"#fff4d6":"#2a160c",1,1,o?"#3a1e0c":"rgba(255,220,170,0.35)"),a&&text(a,h+e/2,t+n/2+2,o?"#ffe9b0":"#4a2a14",1,1,!1),o&&mouse.lp?(Snd.play("ui"),!0):!1},slider(i,t,e,n,s){let r=this.inRect(i-2,t-4,e+4,10);r&&mouse.lp&&(this.drag=s),mouse.l||(this.drag=null),this.drag===s&&(n=clamp((mouse.x-i)/e,0,1)),ctx.fillStyle=et.wood0,ctx.fillRect(i-1,t-1,e+2,4),ctx.fillStyle="#2a1a10",ctx.fillRect(i,t,e,2),ctx.fillStyle=et.gold,ctx.fillRect(i,t,Math.round(e*n),2);let a=Math.round(i+e*n);return ctx.fillStyle=et.wood0,ctx.fillRect(a-3,t-4,7,10),ctx.fillStyle=r||this.drag===s?"#d8a060":et.wood4,ctx.fillRect(a-2,t-3,5,8),n},drawHUD(i){if(!this.debug){let l=Math.ceil(i.maxhp/20);for(let p=0;p<l;p++){let v=6+p%10*8,m=6+Math.floor(p/10)*8;ctx.drawImage(this.heartE,v,m);let g=clamp(i.hp-p*20,0,20);if(g>0){let _=i.hp<i.maxhp*.25&&(b.frame>>4)%2?1:0,S=Math.ceil(7*g/20);ctx.drawImage(this.heart,0,0,S,7,v,m-_,S,7)}}let c=6+Math.ceil(l/10)*8+1;text(Math.ceil(i.hp)+"/"+i.maxhp,6+Math.min(10,l)*8+3,6,et.ink,1,0);let h=WINGS[i.wings],u=60;ctx.fillStyle=et.wood0,ctx.fillRect(15,c,u+2,6),ctx.fillStyle="#2a1a10",ctx.fillRect(16,c+1,u,4);let f=Math.min(1,i.sta/Prog.sta(h.sta));ctx.fillStyle=f<.25?"#e8702a":f<.5?"#e8c84a":"#9ee07a",ctx.fillRect(16,c+1,Math.round(u*f),4),ctx.fillStyle="rgba(255,255,255,0.3)",ctx.fillRect(16,c+1,Math.round(u*f),1);for(let p=1;p<5;p++)ctx.fillStyle="rgba(0,0,0,0.35)",ctx.fillRect(16+Math.round(u*p/5),c+1,1,4);if(ctx.drawImage(this.icon("upg_wings_"+i.wings),5,c-1),b.mode!=="creative"){let p=i.food==null?20:i.food,v=p<5&&(b.frame>>4)%2;for(let m=0;m<10;m++){let g=16+u+6+m*7,_=c-1+(v?1:0),S=clamp(p-m*2,0,2);if(ctx.fillStyle="#1e120c",ctx.fillRect(g,_+1,6,6),ctx.fillRect(g+1,_,4,1),ctx.fillStyle="#3a2a1c",ctx.fillRect(g+1,_+2,4,4),S>0){let w=S>=2?4:2;ctx.fillStyle="#b8742a",ctx.fillRect(g+1,_+2,w,4),ctx.fillStyle="#e0a050",ctx.fillRect(g+1,_+2,Math.min(w,2),2),ctx.fillStyle="#5a7a2a",ctx.fillRect(g+2,_,2,1)}}}let d=(p,v,m,g,_,S)=>{ctx.fillStyle=et.wood0,ctx.fillRect(p-1,c+9,14,14),ctx.fillStyle=m>0?"#3a2a1c":S?"#a8703c":et.wood3,ctx.fillRect(p,c+10,12,12),m>0&&(ctx.fillStyle="rgba(0,0,0,0.5)",ctx.fillRect(p,c+10,12,Math.round(12*m/g))),text(v,p+6,c+13,m>0?"#7a6a58":et.ink,1,1),text(_,p+15,c+13,m>0?"#7a6a58":et.dim,1,0)};d(5,"Q",i.tongueCd,30,"Zunge"),d(56,"F",i.drumCd,300,"Trommeln",!!i.cling),d(127,"R",i.dashCd||0,34,"Rolle"),d(177,"C",0,1,"Sturz",!i.onGround&&!i.cling),this.inv||this.drawQuest(5,c+30)}if(!this.inv&&!this.map&&!this.shop&&!i.dead){let l=Math.round(VW/2),c=Math.round(VH/2),h=i.target,u=h?h.kind==="ent"?"#ff8a6a":"#fff4d6":"rgba(255,244,214,0.55)";if(ctx.fillStyle="rgba(0,0,0,0.5)",ctx.fillRect(l-4,c,9,1),ctx.fillRect(l,c-4,1,9),ctx.fillStyle=u,ctx.fillRect(l-3,c,2,1),ctx.fillRect(l+2,c,2,1),ctx.fillRect(l,c-3,1,2),ctx.fillRect(l,c+2,1,2),h&&h.kind==="block"){let f=T[h.id];if(f&&f.n){let d=f.tier>BEAKS[i.beak].tier;text(f.n,l,c+10,d?"#ff9c7a":et.ink,1,1,"#000");let p=z.dmg.get(z.idx(h.x,h.y,h.z));p&&(ctx.fillStyle="#000",ctx.fillRect(l-30/2-1,c+19,32,4),ctx.fillStyle="#ffd76a",ctx.fillRect(l-30/2,c+20,Math.round(30*Math.min(1,p/f.hard)),2))}}else if(h&&h.kind==="ent"&&h.e.maxhp){let f=h.e;if(f!==b.boss){text(f.n,l,c+10,"#ffb09a",1,1,"#000");let d=30;ctx.fillStyle="#000",ctx.fillRect(l-d/2-1,c+19,d+2,4),ctx.fillStyle="#e0303a",ctx.fillRect(l-d/2,c+20,Math.round(d*Math.max(0,f.hp/f.maxhp)),2)}}di.near(i)&&text("[E] Mit Kuno handeln",l,c+30,et.gold,1,1,"#000"),h&&h.kind==="block"&&h.id===fs&&!b.trial&&text("Rechtsklick: Pr\xFCfung beginnen",l,c+30,et.gold,1,1,"#000"),h&&h.kind==="block"&&h.id===26&&text("Rechtsklick: "+(qn()?"schlafen":"Schlafplatz w\xE4hlen"),l,c+30,et.gold,1,1,"#000")}let t=18,e=2,n=10,s=n*(t+e)-e,r=Math.round(VW/2-s/2),a=VH-t-6;this.hotbarRect=[r-3,a-3,s+6,t+6],ctx.fillStyle="rgba(20,12,8,0.55)",ctx.fillRect(r-3,a-3,s+6,t+6);for(let l=0;l<n;l++){let c=r+l*(t+e);this.slot(c,a,t,l===i.sel,!1),this.item(i.inv[l],c,a,t),text((l+1)%10,c+2,a+2,l===i.sel?et.gold:"rgba(243,227,195,0.5)",1,0,!1)}if(i.sel!==this.lastSel&&(this.lastSel=i.sel,this.selNameT=90),this.selNameT>0&&i.inv[i.sel]&&(this.selNameT--,ctx.globalAlpha=Math.min(1,this.selNameT/30),text(IT[i.inv[i.sel].id].n,VW/2,a-21,et.gold,1,1),ctx.globalAlpha=1),b.mode!=="creative"&&Prog.hud(r,a-8,s),b.trial){let l=b.trial;text("Pr\xFCfung \xB7 "+(l.t>0?l.wave>=3?"geschafft!":"Welle "+(l.wave+1)+" beginnt":"Welle "+l.wave+" von 3 \xB7 noch "+(l.left||0)),VW/2,14,"#ffb04a",1,1,"#000")}if(this.debug||this.drawMinimap(i),b.boss&&b.boss.alive){let l=b.boss,c=Math.min(220,VW-140),h=Math.round(VW/2-c/2),u=10;text(Hi[l.kind].name,VW/2,u-1,"#ff9a6a",1,1),ctx.fillStyle=et.wood0,ctx.fillRect(h-1,u+8,c+2,7),ctx.fillStyle="#3a1418",ctx.fillRect(h,u+9,c,5),ctx.fillStyle=l.phase2?"#ff5a3a":"#e0303a",ctx.fillRect(h,u+9,Math.round(c*Math.max(0,l.hp/l.maxhp)),5),ctx.fillStyle="rgba(255,255,255,0.3)",ctx.fillRect(h,u+9,Math.round(c*Math.max(0,l.hp/l.maxhp)),1)}let o=VH-58;for(let l of b.toasts){ctx.globalAlpha=Math.min(1,l.t/30);let c=wrapText(l.s,Math.min(300,VW-40));for(let h=c.length-1;h>=0;h--)text(c[h],VW/2,o,l.col,1,1,"#000"),o-=9;o-=2}if(ctx.globalAlpha=1,b.title){let l=Math.min(1,b.title.t/40,(260-b.title.t)/20);ctx.globalAlpha=clamp(l,0,1),text(b.title.s,VW/2,VH*.26,b.title.col,3,1,"#000"),b.title.sub&&text(b.title.sub,VW/2,VH*.26+26,et.ink,1,1,"#000"),ctx.globalAlpha=1}this.drawFloatTexts(),i.dead&&(ctx.fillStyle=`rgba(30,6,6,${Math.min(.6,i.deadT/80).toFixed(2)})`,ctx.fillRect(0,0,VW,VH),i.deadT>40&&(text(i.deathMsg||"Du bist vom Ast gefallen...",VW/2,VH/2-20,"#ff8a7a",2,1,"#000"),i.deadT>90&&text("Klicke oder dr\xFCcke Leertaste, um aufzuwachen",VW/2,VH/2+6,et.ink,1,1,"#000"))),b.flash>0&&(ctx.fillStyle=`rgba(255,40,30,${(b.flash*.4).toFixed(2)})`,ctx.fillRect(0,0,VW,VH),b.flash*=.9,b.flash<.02&&(b.flash=0))},drawQuest(i,t){let e=uh[b.quest],n=150;if(ctx.fillStyle="rgba(20,12,8,0.6)",ctx.fillRect(i-1,t-1,n+2,e?26:12),b.questFlash>0&&(b.questFlash--,ctx.fillStyle=`rgba(255,215,106,${(b.questFlash/180).toFixed(2)})`,ctx.fillRect(i-1,t-1,n+2,e?26:12)),!e){text("Alle Aufgaben erledigt!",i+3,t+2,et.gold,1,0);return}text("Aufgabe "+(b.quest+1)+"/"+uh.length,i+3,t+2,et.gold,1,0),text(e.t,i+3,t+10,et.ink,1,0),text(e.h,i+3,t+18,et.dim,1,0,!1)},_v:new H,project(i,t,e){let n=this._v.set(i,t,e).project(Lt.camera);return n.z>1?null:[(n.x*.5+.5)*VW,(-n.y*.5+.5)*VH]},drawFloatTexts(){for(let t of b.texts){let e=this.project(t.x,t.y,t.z);e&&(ctx.globalAlpha=Math.min(1,t.life/20),text(t.s,e[0],e[1],t.col,t.big?2:1,1,"#000"))}ctx.globalAlpha=1;let i=di.k;if(i&&i.sayT>0){let t=this.project(i.x,i.y+.9,i.z);if(t&&Math.hypot(i.x-b.P.x,i.z-b.P.z)<14){let e=wrapText(i.say,130),n=Math.max(...e.map(o=>textW(o)))+8,s=e.length*8+4,r=Math.round(clamp(t[0]-n/2,2,VW-n-2)),a=Math.round(t[1]-s-4);ctx.globalAlpha=Math.min(1,i.sayT/20),ctx.fillStyle="#1e120c",ctx.fillRect(r-1,a-1,n+2,s+2),ctx.fillStyle="#f3e3c3",ctx.fillRect(r,a,n,s),ctx.fillRect(Math.round(t[0])-1,a+s,3,2),e.forEach((o,l)=>text(o,r+4,a+3+l*8,"#3a2618",1,0,!1)),ctx.globalAlpha=1}}},mapRegions:new Map,mapDirty:!0,buildMap(){this.mapRegions=new Map,z.onChunk=(e,n)=>this.mapChunk(e,n);let i=z.colCX,t=z.colCZ;for(let e=0;e<i.length;e++)i[e]!==2147483647&&this.mapChunk(i[e],t[e]);this.mapFlush(!0)},mapRegion(i,t,e){let n=i>>8,s=t>>8,r=n+","+s,a=this.mapRegions.get(r);if(!a&&e){let o=document.createElement("canvas");o.width=o.height=256;let l=o.getContext("2d");a={c:o,g:l,img:l.createImageData(256,256),rx:n,rz:s,dirty:!0},this.mapRegions.set(r,a)}return a},mapChunk(i,t){for(let e=0;e<16;e++)for(let n=0;n<16;n++)this.mapPx(i*16+n,t*16+e);this.mapDirty=!0},mapPx(i,t){if(!z.loadedAt(i,t))return;let e=Ot-1,n=0;for(;e>0&&(n=z.get(i,e,t),!(n&&(Oe[n]||ei[n]===2||n===28)));)e--;let s=T[n],r=s&&s.map?s.map:"#3a78c0",a=parseInt(r.slice(1),16),o=.6+(e-Ce)/70,l=this.mapRegion(i,t,!0),c=((t&255)<<8|i&255)*4,h=l.img.data;h[c]=clamp((a>>16&255)*o,0,255),h[c+1]=clamp((a>>8&255)*o,0,255),h[c+2]=clamp((a&255)*o,0,255),h[c+3]=255,l.dirty=!0},mapUpdateAround(i,t){for(let e=-2;e<=2;e++)for(let n=-2;n<=2;n++)this.mapPx(i+n,t+e);this.mapDirty=!0},mapFlush(i){if(!(!this.mapDirty&&!i)){for(let t of this.mapRegions.values())t.dirty&&(t.g.putImageData(t.img,0,0),t.dirty=!1);this.mapDirty=!1}},mapBlit(i,t,e,n,s,r,a){for(let o=Math.floor(t/256);o<=Math.floor((t+n)/256);o++)for(let l=Math.floor(i/256);l<=Math.floor((i+e)/256);l++){let c=this.mapRegions.get(l+","+o);c&&ctx.drawImage(c.c,Math.round(s+(l*256-i)*a),Math.round(r+(o*256-t)*a),Math.ceil(256*a),Math.ceil(256*a))}},drawMinimap(i){let n=VW-84-6,s=6;b.frame%20===0&&this.mapFlush(),ctx.fillStyle=et.wood0,ctx.fillRect(n-3,s-3,90,90),ctx.fillStyle=et.wood3,ctx.fillRect(n-2,s-2,88,88);let r=Math.round(i.x-84/2),a=Math.round(i.z-84/2);ctx.fillStyle="#10141c",ctx.fillRect(n,s,84,84),ctx.save(),ctx.beginPath(),ctx.rect(n,s,84,84),ctx.clip(),ctx.imageSmoothingEnabled=!1,this.mapBlit(r,a,84,84,n,s,1),ctx.restore();let o=n+i.x-r,l=s+i.z-a,c=-lt.yaw;if(ctx.fillStyle="#000",ctx.fillRect(Math.round(o)-2,Math.round(l)-2,5,5),ctx.fillStyle="#ff3a3a",ctx.fillRect(Math.round(o)-1,Math.round(l)-1,3,3),ctx.fillStyle="#fff",ctx.fillRect(Math.round(o+Math.sin(c+Math.PI)*4),Math.round(l+Math.cos(c+Math.PI)*4),1,1),di.k){let d=n+di.k.x-r,p=s+di.k.z-a;d>n&&p>s&&d<n+84&&p<s+84&&(ctx.fillStyle="#7fa8e0",ctx.fillRect(Math.round(d)-1,Math.round(p)-1,3,3))}if(b.boss&&b.boss.alive&&(b.frame>>3)%2){let d=b.boss.center(),p=n+d[0]-r,v=s+d[2]-a;p>n&&v>s&&p<n+84&&v<s+84&&(ctx.fillStyle="#ffb000",ctx.fillRect(Math.round(p)-2,Math.round(v)-2,4,4))}let h=b.time,u=Math.floor(h*24),f=Math.floor((h*24-u)*6)*10;text("Tag "+b.day+"  "+String(u).padStart(2,"0")+":"+String(f).padStart(2,"0"),n+84,s+84+6,qn()?"#9ab0ff":et.gold,1,2,"#000"),text(un[z.biomeAt(i.x,i.z)].n+" \xB7 H\xF6he "+Math.floor(i.y),n+84,s+84+15,et.dim,1,2,"#000")},drawMap(i){let e=VW>=420?112:0,n=VW-32-(e?e+8:0),s=VH-32-10;this.panel(10,10,VW-32+12,s+12,"Karte"),this.mapFlush();let r=Math.min(n,s)/384*(this.mapZoom||1);mouse.wheel&&(this.mapZoom=clamp((this.mapZoom||1)*(mouse.wheel<0?1.25:.8),.25,6));let a=i.x,o=i.z,l=16+n/2-a*r,c=16+s/2-o*r;ctx.save(),ctx.beginPath(),ctx.rect(16,16,n,s),ctx.clip(),ctx.fillStyle="#10141c",ctx.fillRect(16,16,n,s),ctx.imageSmoothingEnabled=!1,this.mapBlit(a-n/2/r,o-s/2/r,n/r,s/r,16+n/2-n/2,16+s/2-s/2,r);let h=(u,f,d,p)=>{ctx.fillStyle="#000",ctx.fillRect(Math.round(l+u*r)-p-1,Math.round(c+f*r)-p-1,p*2+3,p*2+3),ctx.fillStyle=d,ctx.fillRect(Math.round(l+u*r)-p,Math.round(c+f*r)-p,p*2+1,p*2+1)};for(let u of z.rooms||[])h(u[0]+u[3]/2,u[2]+u[4]/2,Gi.room,1);for(let u in Prog.S.found)if(u[0]==="s"){let[,f,d,p]=u.split(":");h(+d,+p,Gi.struct,1),r>.7&&text(Qc[f]||"",Math.round(l+d*r),Math.round(c+p*r)+5,"#f0c8ff",1,1,"#000")}if(h(i.spawn[0],i.spawn[2],Gi.sleep,1),di.k&&h(di.k.x,di.k.z,Gi.kuno,1),b.boss&&b.boss.alive){let u=b.boss.center();h(u[0],u[2],Gi.boss,2)}if(ot.on)for(let u of ot.peers.values())u.P&&u.P.model&&u.P.model.root.visible&&(h(u.P.x,u.P.z,Gi.peer,1),text(u.name,Math.round(l+u.P.x*r),Math.round(c+u.P.z*r)-10,Gi.peer,1,1,"#000"));h(i.x,i.z,(b.frame>>4)%2?Gi.me:"#ffffff",2),ctx.restore(),e&&this.drawLegend(VW-16-e,16,e,s),text(this.touch?"Schlie\xDFen: Knopf oben":"Mausrad: Zoom  \xB7  M: schlie\xDFen",16+n/2,VH-16-2,et.dim,1,1)},drawLegend(i,t,e,n){ctx.fillStyle="rgba(18,10,6,0.55)",ctx.fillRect(i,t,e,n);let s=t+5,r=o=>{text(o,i+6,s,et.gold,1,0),s+=11},a=(o,l,c)=>{s>t+n-10||(ctx.fillStyle="#000",ctx.fillRect(i+6,s-1,9,9),ctx.fillStyle=o,c?ctx.fillRect(i+8,s+1,5,5):ctx.fillRect(i+7,s,7,7),text(l,i+19,s,et.ink,1,0),s+=10)};r("Zeichen"),a(Gi.me,"Du",!0),ot.on&&a(Gi.peer,"Mitspieler",!0),a(Gi.sleep,"Schlafplatz",!0),a(Gi.kuno,"Kuno (H\xE4ndler)",!0),a(Gi.room,"Nest-Versteck",!0),a(Gi.struct,"Entdecktes Bauwerk",!0),b.boss&&b.boss.alive&&a(Gi.boss,"Boss",!0),s+=4,r("Gel\xE4nde");for(let[o,l]of S_)a(o,l,!1);s<t+n-22&&(s+=4,wrapText("Hell = hoch, dunkel = tief",e-10).forEach(o=>{s<t+n-8&&(text(o,i+6,s,et.dim,1,0),s+=9)}))},recipesVisible(i){return RECIPES.filter(t=>!t.u||i[t.u]===t.t-1)},fireNear(i){if(this.fireF===b.frame)return this.fireV;let t=!1,e=Math.floor(i.x),n=Math.floor(i.y),s=Math.floor(i.z);for(let r=-2;r<=3&&!t;r++)for(let a=-4;a<=4&&!t;a++)for(let o=-4;o<=4;o++)if(z.get(e+o,n+r,s+a)===Ls){t=!0;break}return this.fireF=b.frame,this.fireV=t,t},canCraft(i,t){if(t.fire&&!this.fireNear(i))return!1;for(let e in t.i)if(Vn(i.inv,e)<t.i[e])return!1;return!0},craft(i,t,e){if(t.fire&&!this.fireNear(i)){Bt("Daf\xFCr brauchst du eine Feuerstelle in der N\xE4he.","#ffb070"),Snd.play("fail");return}if(!this.canCraft(i,t)){Snd.play("fail");return}if(t.o&&!No(i.inv,t.o)){Bt("Kein Platz im Rucksack!","#ffb070");return}for(let n in t.i)ko(i.inv,n,t.i[n]);if(t.u){i[t.u]=t.t;let n=UPG[t.u][t.t];Snd.play("lvl"),Bt("Neu: "+n.n+"!",et.gold),t.u==="wings"&&(i.sta=Prog.sta(n.sta)),e.rebuildModel()}else{b.stats["craft_"+t.o]=1;let n=ni(i.inv,t.o,t.n);n&&si(t.o,n,i.x,i.y+.5,i.z),Snd.play("craft")}ce("crafted"),Prog.event("craft")},recipeName(i){return i.u?UPG[i.u][i.t].n:IT[i.o].n},recipeIcon(i){return i.u?"upg_"+i.u+"_"+i.t:i.o},drawInventory(i,t){let l=this.chest?192:160,c=62,h=220+l,u=Math.round(VW/2-h/2),f=Math.max(30,Math.round(VH/2-(92+c+18)/2)-10),d=u+210+10,p=f,v=106+c,m=u,g=f+92+14,_=210;this.layout={ix:u,iy:f,iw:210,ih:92,cx:d,cy:p,cw:l,ch:v,ex:m,ey:g,ew:_,eh:c},this.tip=null,ctx.fillStyle="rgba(10,6,4,0.45)",ctx.fillRect(0,0,VW,VH),this.panel(u,f,210,92,"Rucksack");let S=keys.ShiftLeft||keys.ShiftRight;for(let y=0;y<4;y++)for(let x=0;x<10;x++){let M=y*10+x,I=u+6+x*20,A=f+8+y*20,L=this.inRect(I,A,18,18);this.slot(I,A,18,M===i.sel,L),y===0&&(ctx.fillStyle="rgba(255,215,106,0.07)",ctx.fillRect(I+1,A+1,16,16)),this.item(i.inv[M],I,A,18),L&&(i.inv[M]&&(this.tip={item:i.inv[M].id}),mouse.lp&&this.clickSlot(i,M,S),mouse.rp&&this.rclickSlot(i,M))}this.panel(m,g,_,c,"Ausr\xFCstung"),[["beak","Schnabel",y=>y.dmg+" Schaden \xB7 Stufe "+y.tier],["armor","Gefieder",y=>y.def+" Verteidigung"],["wings","Schwingen",y=>y.sta+" Ausdauer"]].forEach(([y,,x],M)=>{let I=UPG[y][i[y]],A=g+8+M*15;ctx.drawImage(this.icon("upg_"+y+"_"+i[y]),m+8,A,8,8),text(I.n,m+20,A+1,et.ink,1,0),text(x(I),m+_-8,A+1,et.dim,1,2)});let C=Object.values(b.bosses).reduce((y,x)=>y+x,0);if(text("Bosse "+C+"/4",m+8,g+c-11,et.gold,1,0),["queen","owl","worm","hawk"].forEach((y,x)=>{let M=m+60+x*11,I=g+c-12;ctx.fillStyle=et.wood0,ctx.fillRect(M,I,9,9),ctx.fillStyle=b.bosses[y]?"#ffd76a":"#3a2a1c",ctx.fillRect(M+1,I+1,7,7),this.inRect(M,I,9,9)&&(this.tip={txt:Hi[y].name,sub:b.bosses[y]?"Besiegt":"Noch nicht besiegt"})}),text("Max. Leben "+i.maxhp,m+_-8,g+c-11,"#ff8a9a",1,2),this.chest)this.drawChest(i,d,p,l,v);else if(b.mode==="creative")this.drawCreative(i,d,p,l,v);else{this.panel(d,p,l,v,"Werkbank");let y=this.recipesVisible(i).slice().sort((I,A)=>(this.canCraft(i,A)?1:0)-(this.canCraft(i,I)?1:0)),x=17,M=Math.floor((v-14)/x);this.inRect(d,p,l,v)&&mouse.wheel&&(this.scroll=clamp(this.scroll+mouse.wheel,0,Math.max(0,y.length-M))),this.scroll=clamp(this.scroll,0,Math.max(0,y.length-M));for(let I=0;I<M&&I+this.scroll<y.length;I++){let A=y[I+this.scroll],L=p+7+I*x,k=d+6,P=this.canCraft(i,A),N=this.inRect(k,L,l-12,x-1);ctx.fillStyle=N?P?"#5a3c22":"#3e2a1c":I%2?"rgba(0,0,0,0.12)":"rgba(0,0,0,0)",ctx.fillRect(k,L,l-12,x-1),ctx.drawImage(this.icon(this.recipeIcon(A)),k+3,L+3,8,8),A.u&&(ctx.fillStyle=et.gold,ctx.fillRect(k+1,L+2,1,10)),A.fire&&(ctx.fillStyle=this.fireNear(i)?"#ff9a3a":"#7a4a2a",ctx.fillRect(k+1,L+6,1,6),ctx.fillRect(k,L+8,3,3),ctx.fillStyle=this.fireNear(i)?"#ffe07a":"#8a6a48",ctx.fillRect(k+1,L+9,1,2)),text(this.recipeName(A),k+16,L+4,P?et.ink:"#7a6a58",1,0,P?void 0:!1),A.n>1&&text("x"+A.n,k+l-15,L+4,P?et.green:"#6a5a48",1,2,!1),N&&(this.tip={recipe:A},mouse.lp&&this.craft(i,A,t))}if(y.length>M){let I=v-14,A=Math.max(8,I*M/y.length),L=p+7+(I-A)*this.scroll/(y.length-M);ctx.fillStyle="#2a1a10",ctx.fillRect(d+l-5,p+7,2,I),ctx.fillStyle=et.wood4,ctx.fillRect(d+l-5,Math.round(L),2,Math.round(A))}}if(this.held&&mouse.lp&&!this.inRect(u-4,f-8,218,104)&&!this.inRect(d-4,p-8,l+8,v+12)&&!this.inRect(m-4,g-8,_+8,c+12)){let y=si(this.held.id,this.held.n,i.x+Math.sin(i.yaw)*.6,i.y+.5,i.z+Math.cos(i.yaw)*.6);y.age=-40,this.held=null}},chestInv(){return this.chest&&z.chests[this.chest.k]},chestSync(){this.chest&&ot.on&&ot.send({t:"chest",k:this.chest.k,inv:z.chests[this.chest.k]||null})},drawChest(i,t,e,n,s){let r=this.chestInv();if(!r)return;this.panel(t,e,n,s,"Truhe");let a=18,o=2,l=9,c=keys.ShiftLeft||keys.ShiftRight;for(let f=0;f<27;f++){let d=t+6+f%l*(a+o),p=e+8+Math.floor(f/l)*(a+o),v=this.inRect(d,p,a,a);if(this.slot(d,p,a,!1,v),this.item(r[f],d,p,a),!!v){if(r[f]&&(this.tip={item:r[f].id}),mouse.lp){if(c&&r[f]&&!this.held){let m=ni(i.inv,r[f].id,r[f].n);r[f]=m?{id:r[f].id,n:m}:null,Snd.play("ui")}else this.arrClick(r,f);this.chestSync()}mouse.rp&&(this.arrRClick(r,f),this.chestSync())}}let h=e+8+3*(a+o)+6;if(this.btn(t+6,h,(n-18)/2,13,"Alles einlagern")){for(let f=10;f<40;f++){let d=i.inv[f];if(!d)continue;let p=ni(r,d.id,d.n);i.inv[f]=p?{id:d.id,n:p}:null}Snd.play("ui"),this.chestSync()}if(this.btn(t+12+(n-18)/2,h,(n-18)/2,13,"Alles nehmen")){for(let f=0;f<27;f++){let d=r[f];if(!d)continue;let p=ni(i.inv,d.id,d.n);r[f]=p?{id:d.id,n:p}:null}Snd.play("ui"),this.chestSync()}["Shift-Klick: verschieben",'"Einlagern" l\xE4sst die',"Schnellleiste (1-0) liegen"].forEach((f,d)=>text(f,t+n/2,h+22+d*9,et.dim,1,1))},arrClick(i,t){let e=i[t];if(!this.held){e&&(this.held=e,i[t]=null,Snd.play("ui"));return}if(!e)i[t]=this.held,this.held=null;else if(e.id===this.held.id){let n=Math.min(999-e.n,this.held.n);e.n+=n,this.held.n-=n,this.held.n||(this.held=null)}else i[t]=this.held,this.held=e;Snd.play("ui")},arrRClick(i,t){let e=i[t];if(!this.held&&e&&e.n>1){let n=Math.ceil(e.n/2);this.held={id:e.id,n},e.n-=n}else this.held&&(!e||e.id===this.held.id)&&(e?e.n++:i[t]={id:this.held.id,n:1},this.held.n--,this.held.n||(this.held=null));Snd.play("ui")},drawCreative(i,t,e,n,s){this.panel(t,e,n,s,"Alle Gegenst\xE4nde");let r=M0(),a=16,o=2,l=Math.floor((n-12)/(a+o)),c=Math.floor((s-26)/(a+o)),h=Math.ceil(r.length/l);this.inRect(t,e,n,s)&&mouse.wheel&&(this.cscroll=clamp((this.cscroll||0)+mouse.wheel,0,Math.max(0,h-c))),this.cscroll=clamp(this.cscroll||0,0,Math.max(0,h-c));for(let u=0;u<c;u++)for(let f=0;f<l;f++){let d=r[(u+this.cscroll)*l+f];if(!d)continue;let p=t+6+f*(a+o),v=e+8+u*(a+o),m=this.inRect(p,v,a,a);if(this.slot(p,v,a,!1,m),this.item({id:d,n:1},p,v,a),m){if(this.tip={item:d},mouse.lp)if(this.held)this.held=null,Snd.play("ui");else{let g=keys.ShiftLeft||keys.ShiftRight?999:IT[d].tile!=null?64:1;this.held={id:d,n:g},Snd.play("ui")}mouse.rp&&!this.held&&(this.held={id:d,n:1},Snd.play("ui"))}}text("Klick nehmen \xB7 Shift 999",t+n/2,e+s-12,et.dim,1,1),this.held&&mouse.lp&&this.inRect(t,e,n,s)&&!this.tip&&(this.held=null,Snd.play("ui"))},clickSlot(i,t,e){let n=i.inv[t];if(e&&n&&!this.held&&this.chestInv()){let s=ni(this.chestInv(),n.id,n.n);i.inv[t]=s?{id:n.id,n:s}:null,this.chestSync(),Snd.play("ui");return}if(e&&n&&!this.held){let s=t<10?[10,40]:[0,10],r=n.id,a=n.n;i.inv[t]=null;let o=i.inv.slice(s[0],s[1]),l=ni(o,r,a);for(let c=s[0];c<s[1];c++)i.inv[c]=o[c-s[0]];l&&(i.inv[t]={id:r,n:l}),Snd.play("ui");return}if(!this.held){n&&(this.held=n,i.inv[t]=null,Snd.play("ui"));return}if(!n)i.inv[t]=this.held,this.held=null;else if(n.id===this.held.id){let s=Math.min(999-n.n,this.held.n);n.n+=s,this.held.n-=s,this.held.n||(this.held=null)}else i.inv[t]=this.held,this.held=n;Snd.play("ui")},rclickSlot(i,t){let e=i.inv[t];if(!this.held&&e&&e.n>1){let n=Math.ceil(e.n/2);this.held={id:e.id,n},e.n-=n}else this.held&&(!e||e.id===this.held.id)&&(e?e.n++:i.inv[t]={id:this.held.id,n:1},this.held.n--,this.held.n||(this.held=null));Snd.play("ui")},closeInventory(i){if(this.held){let t=ni(i.inv,this.held.id,this.held.n);t&&si(this.held.id,t,i.x,i.y+.5,i.z),this.held=null}this.inv=!1,this.chest=null},drawTooltip(i){let t=this.tip;if(!t)return;let e=[];if(t.item){let o=IT[t.item];e.push([o.n,et.gold]),o.heal&&e.push(["Heilt "+o.heal+" Leben",et.green]),o.tile!=null?e.push(["Rechtsklick: setzen",et.dim]):(o.heal||o.use||o.summon)&&e.push(["Rechtsklick: benutzen",et.dim]),o.d&&wrapText(o.d,130).forEach(l=>e.push([l,et.ink]))}else if(t.recipe){let o=t.recipe;if(e.push([this.recipeName(o)+(o.n>1?" x"+o.n:""),et.gold]),o.u){let l=UPG[o.u][o.t];e.push([o.u==="beak"?"Schaden "+l.dmg+" \xB7 bricht Stufe "+l.tier:o.u==="armor"?"Verteidigung "+l.def:"Ausdauer "+l.sta+" \xB7 Flattern kostet "+l.flap,et.green])}else IT[o.o].d&&wrapText(IT[o.o].d,130).forEach(l=>e.push([l,et.dim]));o.fire&&e.push([this.fireNear(i)?"Feuerstelle in der N\xE4he":"Braucht eine Feuerstelle in der N\xE4he",this.fireNear(i)?et.green:et.red]),e.push(["Ben\xF6tigt:",et.ink]);for(let l in o.i){let c=Vn(i.inv,l);e.push(["  "+IT[l].n+"  "+c+"/"+o.i[l],c>=o.i[l]?et.green:et.red])}}else t.txt&&(e.push([t.txt,et.gold]),t.sub&&e.push([t.sub,et.ink]));let n=Math.max(...e.map(o=>textW(o[0])))+10,s=e.length*9+6,r=Math.round(mouse.x+10),a=Math.round(mouse.y+8);r+n>VW-2&&(r=Math.round(mouse.x-n-6)),a+s>VH-2&&(a=VH-s-2),ctx.fillStyle=et.wood0,ctx.fillRect(r-1,a-1,n+2,s+2),ctx.fillStyle="rgba(30,18,12,0.96)",ctx.fillRect(r,a,n,s),ctx.fillStyle=et.wood3,ctx.fillRect(r,a,n,1),e.forEach((o,l)=>text(o[0],r+5,a+4+l*9,o[1],1,0))},canTrade(i,t){for(let e in t.g)if(Vn(i.inv,e)<t.g[e])return!1;return!(t.daily&&b.stats.kunoHeart===b.day)},trade(i,t){if(!this.canTrade(i,t)){Snd.play("fail");return}if(!No(i.inv,t.o)){Bt("Kein Platz im Rucksack!","#ffb070");return}for(let s in t.g)ko(i.inv,s,t.g[s]);let e=ni(i.inv,t.o,t.n);e&&si(t.o,e,i.x,i.y+.5,i.z),t.daily&&(b.stats.kunoHeart=b.day),ce("traded"),Snd.play("pickup");let n=di.k;n.say=["Gerne!","Ein gutes Gesch\xE4ft.","Danke, Specht!","Beehre mich bald wieder."][Math.random()*4|0],n.sayT=100},drawShop(i){let n=ef.length*19+30,s=Math.round(VW/2-262/2),r=Math.max(16,Math.round(VH/2-n/2));this.layout={shop:[s-4,r-8,270,n+12]},this.tip=null,ctx.fillStyle="rgba(10,6,4,0.4)",ctx.fillRect(0,0,VW,VH),this.panel(s,r,262,n,"Kunos Laden"),text("Bernstein: "+Vn(i.inv,"bernstein"),s+8,r+8,et.gold,1,0,"#000"),text("[E] Schlie\xDFen",s+262-8,r+8,et.dim,1,2,!1),ef.forEach((a,o)=>{let l=r+20+o*19,c=this.canTrade(i,a);ctx.fillStyle=o%2?"rgba(0,0,0,0.12)":"rgba(255,220,160,0.04)",ctx.fillRect(s+5,l-1,252,18);let h=s+8;for(let f in a.g){let d=Vn(i.inv,f)>=a.g[f];ctx.drawImage(this.icon(f),h,l+4,8,8),text(a.g[f]+" "+IT[f].n,h+11,l+5,d?et.ink:"#c98a7a",1,0,!1),h+=11+textW(a.g[f]+" "+IT[f].n)+4}text(">",s+120,l+5,et.dim,1,1,!1),ctx.drawImage(this.icon(a.o),s+128,l+4,8,8),text((a.n>1?a.n+" ":"")+IT[a.o].n,s+139,l+5,et.ink,1,0,!1),this.inRect(s+124,l,80,19)&&(this.tip={item:a.o});let u=a.daily&&b.stats.kunoHeart===b.day;this.btn(s+262-46,l+1,38,14,u?"Morgen":"Tausch",{disabled:!c})&&this.trade(i,a)})},blocking(){return this.inv||this.map||this.shop||this.chatOpen||Prog.open}};function qn(){return b.time<.22||b.time>.79}ARMORS;mixHex;kp;var S0=[];function ki(i){let t=new rs(Lo(i));return t.magFilter=be,t.minFilter=be,t.colorSpace=We,S0.push([t,i]),t}function zo(){for(let[i,t]of S0)i.image=Lo(t),i.needsUpdate=!0}var Bo={scene:null,t:0,pecker:null,build(i){let t=this.scene=new Ys;t.fog=new Oa(15769712,18,60);let e=new Fe(1,1,1),n=[ki("grass_side"),ki("grass_side"),ki("grass_top"),ki("dirt"),ki("grass_side"),ki("grass_side")].map(y=>new Xi({map:y})),s=[ki("oak_side"),ki("oak_side"),ki("oak_top"),ki("oak_top"),ki("oak_side"),ki("oak_side")].map(y=>new Xi({map:y})),r=ki("leaves"),a=ki("autumnleaf"),o=new Xi({map:r,alphaTest:.5,side:Je}),l=new Xi({map:a,alphaTest:.5,side:Je}),c=(y,x)=>{let M=new Mn(e,y,x.length),I=new pe;return x.forEach((A,L)=>{I.makeTranslation(A[0]+.5,A[1]+.5,A[2]+.5),M.setMatrixAt(L,I)}),t.add(M),M},h=[],u=[],f=[],d=[],p=(y,x)=>Math.round(Math.sin(y*.3)*.8+Math.cos(x*.25)*.8+Math.sin((y+x)*.15)*1.2);for(let y=-22;y<=22;y++)for(let x=-22;x<=22;x++){if(x*x+y*y>484)continue;let M=p(x,y);h.push([x,M,y]),h.push([x,M-1,y])}let v=(y,x,M,I,A)=>{let L=p(y,x)+1;for(let k=0;k<M;k++)u.push([y,L+k,x]);for(let k=-I;k<=I;k++)for(let P=-I;P<=I;P++)for(let N=-I;N<=I;N++)N*N+k*k*1.4+P*P<I*I+1&&Math.random()>.12&&A.push([y+N,L+M+k,x+P])};v(0,0,9,4,f),v(-9,6,6,3,d),v(8,-7,7,3,f),v(11,9,5,3,d),v(-12,-9,8,3,f),v(-4,14,6,3,f),v(15,0,6,3,d),c(n,h),c(s,u),c(o,f),c(l,d);let m=ki("tallgrass"),g=ki("flower"),_=new Ss(1,1);for(let y=0;y<220;y++){let x=(Math.random()-.5)*40,M=(Math.random()-.5)*40;if(x*x+M*M>400||Math.abs(x)<1.5&&Math.abs(M)<1.5)continue;let I=new Se(_,new Xi({map:Math.random()<.2?g:m,alphaTest:.5,side:Je}));I.position.set(x,p(Math.round(x),Math.round(M))+1.5,M),I.rotation.y=Math.random()*3;let A=I.clone();A.rotation.y+=Math.PI/2,t.add(I),t.add(A)}let S=this.pecker=pa();this.base=p(0,0),S.root.position.set(.5,this.base+4.2,1+.22),S.root.rotation.y=Math.PI,t.add(S.root),t.add(new Js(16767152,5914672,1.1));let w=new $s(16756848,2.4);w.position.set(-20,14,18),t.add(w),this.sky=i,this.leaves=[];let C=new Ss(.18,.18);for(let y=0;y<40;y++){let x=new Se(C,new Xi({color:Math.random()<.5?14185514:7319102,side:Je}));x.position.set((Math.random()-.5)*16,Math.random()*14,(Math.random()-.5)*16),t.add(x),this.leaves.push(x)}},update(i,t){this.t+=t;let e=.55+Math.sin(this.t*.07)*.55,n=4.6+Math.sin(this.t*.05)*.6,s=this.base;i.position.set(.5+Math.sin(e)*n,s+5.3+Math.sin(this.t*.13)*.25,1.2+Math.cos(e)*n),i.lookAt(.5-Math.cos(e)*1.3,s+4.75,1.2+Math.sin(e)*1.3);let r=this.pecker.p,a=this.t*1;r.body.rotation.x=-1.25,r.body.position.set(0,.24,-.02),r.tail.rotation.x=.35,r.legL.rotation.x=r.legR.rotation.x=-1.3;let o=a%3<.9?Math.abs(Math.sin(a*16)):0;r.head.rotation.x=1.15-o*.5,r.head.position.z=.2+o*.06;let l=a%6>5.4?Math.sin((a%6-5.4)/.6*Math.PI)*.12:0;this.pecker.root.position.y=this.base+4.2+l;for(let c of this.pecker.mats)c.userData.glow||(c.color.copy(c.userData.base),c.emissive.setRGB(0,0,0));for(let c of this.leaves)c.position.y-=t*.8,c.position.x+=Math.sin(this.t+c.id)*t*.5,c.rotation.x+=t*2,c.rotation.z+=t,c.position.y<0&&(c.position.y=12,c.position.x=(Math.random()-.5)*16,c.position.z=(Math.random()-.5)*16);return o>.95}};var Nt=32,dh=Nt*Nt,of=i=>i<0?0:i>255?255:i,ph=(i,t,e)=>i*.299+t*.587+e*.114;function mh(i,t,e){i/=255,t/=255,e/=255;let n=Math.max(i,t,e),s=Math.min(i,t,e),r=(n+s)/2;if(n===s)return[0,0,r];let a=n-s,o=r>.5?a/(2-n-s):a/(n+s);return[(n===i?(t-e)/a+(t<e?6:0):n===t?(e-i)/a+2:(i-t)/a+4)*60,o,r]}function An(i,t,e){if(i=(i%360+360)%360/360,t===0)return[e*255,e*255,e*255];let n=e<.5?e*(1+t):e+t-e*t,s=2*e-n,r=a=>(a=(a+1)%1,a<1/6?s+(n-s)*6*a:a<.5?n:a<2/3?s+(n-s)*(2/3-a)*6:s);return[r(i+1/3)*255,r(i)*255,r(i-1/3)*255]}var w_=i=>[parseInt(i.slice(1,3),16),parseInt(i.slice(3,5),16),parseInt(i.slice(5,7),16)],T_=(i,t,e)=>i>55&&i<175&&t>.18&&e>.08,lf=(i,t,e)=>{let n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)};function an(i,t){for(let e=0;e<dh;e++){let n=e*4;if(i[n+3]<=0)continue;let s=t(i[n],i[n+1],i[n+2],e%Nt,e/Nt|0,i[n+3]);s&&(i[n]=of(s[0]),i[n+1]=of(s[1]),i[n+2]=of(s[2]))}return i}function va(i,t){for(let e=0;e<Nt;e+=t)for(let n=0;n<Nt;n+=t){let s=0,r=0,a=0,o=0,l=0;for(let h=e;h<e+t;h++)for(let u=n;u<n+t;u++){let f=(h*Nt+u)*4,d=i[f+3];s+=i[f]*d,r+=i[f+1]*d,a+=i[f+2]*d,o+=d,l++}let c=o/l;for(let h=e;h<e+t;h++)for(let u=n;u<n+t;u++){let f=(h*Nt+u)*4;o>0&&(i[f]=s/o,i[f+1]=r/o,i[f+2]=a/o),i[f+3]=c>=.5?1:0}}return i}function fh(i,t=1){let e=i.slice();for(let n=0;n<Nt;n++)for(let s=0;s<Nt;s++){let r=(n*Nt+s)*4;if(e[r+3]<=0)continue;let a=0,o=0,l=0,c=0;for(let h=-t;h<=t;h++)for(let u=-t;u<=t;u++){let f=(((n+h)%Nt+Nt)%Nt*Nt+((s+u)%Nt+Nt)%Nt)*4;e[f+3]<=0||(a+=e[f],o+=e[f+1],l+=e[f+2],c++)}i[r]=a/c,i[r+1]=o/c,i[r+2]=l/c}return i}function cf(i){let t=new Float32Array(dh);for(let e=0;e<Nt;e++)for(let n=0;n<Nt;n++){let s=(e*Nt+n)*4;if(i[s+3]<=0)continue;let r=ph(i[s],i[s+1],i[s+2]),a=0;for(let[o,l]of[[1,0],[-1,0],[0,1],[0,-1]]){let c=(((e+l)%Nt+Nt)%Nt*Nt+((n+o)%Nt+Nt)%Nt)*4;a=Math.max(a,i[c+3]<=0?120:Math.abs(r-ph(i[c],i[c+1],i[c+2])))}t[e*Nt+n]=a}return t}var rn=(i,t)=>an(i,(e,n,s)=>{let[r,a,o]=mh(e,n,s);t.hue&&(r+=t.hue),t.sat!=null&&(a=Math.min(1,a*t.sat));let l=An(r,a,o);return t.con!=null&&(l=l.map(c=>(c-128)*t.con+128)),t.bri!=null&&(l=l.map(c=>c*t.bri)),t.lift&&(l=l.map(c=>c+(255-c)*t.lift)),t.tint&&(l=l.map((c,h)=>c*t.tint[h])),l}),w0=(i,t)=>an(i,(e,n,s)=>[e,n,s].map(r=>Math.round(r/255*(t-1))/(t-1)*255));function T0(i,t){let e=t.map(w_);return an(i,(n,s,r)=>{let a=e[0],o=1e9;for(let l of e){let c=(l[0]-n)**2*.3+(l[1]-s)**2*.59+(l[2]-r)**2*.11;c<o&&(o=c,a=l)}return a})}function Ho(i,t){return an(i,(e,n,s,r,a)=>{let[o,l,c]=mh(e,n,s);return T_(o,l,c)?t(o,l,c,r,a,e,n,s):null})}var E_=i=>an(i,(t,e,n)=>{let s=ph(t,e,n);return[s,s,s]}),A_=i=>an(i,(t,e,n)=>[t*.393+e*.769+n*.189,t*.349+e*.686+n*.168,t*.272+e*.534+n*.131].map(s=>s*.92)),E0=(i,t,e=1)=>an(i,(n,s,r,a,o)=>{let l=(lf(a,o,e)-.5)*t;return[n+l,s+l,r+l]}),A0=(i,t,e=18)=>{let n=cf(i);return an(i,(s,r,a,o,l)=>{let c=n[l*Nt+o]>e?t:1;return[s*c,r*c,a*c]})},R_=["#000000","#fcfcfc","#bcbcbc","#7c7c7c","#a4e4fc","#3cbcfc","#0078f8","#0000fc","#b8b8f8","#6888fc","#0058f8","#0000bc","#d8b8f8","#9878f8","#6844fc","#4428bc","#f8b8f8","#f878f8","#d800cc","#940084","#f8a4c0","#f85898","#e40058","#a80020","#f0d0b0","#f87858","#f83800","#a81000","#fce0a8","#fca044","#e45c10","#881400","#f8d878","#f8b800","#ac7c00","#503000","#d8f878","#b8f818","#00b800","#007800","#b8f8b8","#58d854","#00a800","#006800","#b8f8d8","#58f898","#00a844","#005800","#00fcfc","#00e8d8","#008888","#004058"],C_=["#0f380f","#306230","#8bac0f","#9bbc0f"],R0=[{id:"standard",n:"Standard",d:"Die Peckventure-Texturen, 32 Pixel",f:(i,t)=>t},{id:"klassisch",n:"Klassisch 16",d:"Halbe Aufl\xF6sung, kr\xE4ftige Pixel",f:(i,t)=>va(t,2)},{id:"retro8",n:"Retro 8",d:"Grobe 8x8-Pixel wie fr\xFCher",f:(i,t)=>w0(va(t,4),10)},{id:"mini4",n:"Mini 4",d:"Nur noch Farbfl\xE4chen, 4x4",f:(i,t)=>va(t,8)},{id:"glatt",n:"Glatt",d:"Weiche, ruhige Fl\xE4chen",f:(i,t)=>rn(fh(t,1),{sat:1.05})},{id:"comic",n:"Comic",d:"Wenige Farben, dunkle Konturen",f:(i,t)=>A0(w0(rn(fh(t,1),{sat:1.3,lift:.06}),6),.6,34)},{id:"pastell",n:"Pastell",d:"Zarte, helle Farben",f:(i,t)=>rn(t,{sat:.55,lift:.28,con:.85})},{id:"lebendig",n:"Lebendig",d:"Satte Farben, mehr Kontrast",f:(i,t)=>rn(t,{sat:1.55,con:1.15})},{id:"dunkelwald",n:"Dunkelwald",d:"D\xFCster, k\xFChl und geheimnisvoll",f:(i,t)=>rn(t,{sat:.75,bri:.68,tint:[.88,.95,1.1]})},{id:"herbst",n:"Herbstzauber",d:"Rotes Laub, goldene Wiesen",f:(i,t)=>Ho(t,(e,n,s,r,a)=>{let o=lf(r>>2,a>>2,i.length);return An(i.includes("leaf")||i==="leaves"?8+o*38:38+o*10,Math.min(1,n*1.15+.1),s*(i.includes("leaf")||i==="leaves"?1.05:1.1))})},{id:"winter",n:"Winterwelt",d:"Schnee auf Gras und Laub",f:(i,t)=>(Ho(t,(e,n,s,r,a)=>i==="grass_top"||i==="grass_side"&&a<8||(i.includes("leaf")||i==="leaves")&&lf(r,a,3)<.55?An(205,.25,.82+s*.15):An(e+20,n*.45,s*.9)),rn(t,{tint:[.93,.98,1.08]}))},{id:"wueste",n:"W\xFCstensand",d:"Trockenes Gras, sandige T\xF6ne",f:(i,t)=>(Ho(t,(e,n,s)=>An(44+(e-100)*.1,n*.6,s*1.15)),rn(t,{tint:[1.08,1,.86]}))},{id:"kirsch",n:"Kirschbl\xFCte",d:"Rosa Baumkronen, frisches Gr\xFCn",f:(i,t)=>Ho(t,(e,n,s)=>i.includes("leaf")||i==="leaves"||i==="bush"?An(335,.55,.62+s*.3):An(e-12,Math.min(1,n*1.2),s*1.08))},{id:"alien",n:"Fremder Planet",d:"Violette Pflanzen, t\xFCrkiser Boden",f:(i,t)=>(Ho(t,(e,n,s)=>An(e+170,Math.min(1,n*1.3),s)),rn(t,{hue:i.includes("stone")||i==="dirt"||i.includes("sand")?150:0,sat:1.1}))},{id:"neon",n:"Neon",d:"Dunkle Bl\xF6cke mit leuchtenden Kanten",f:(i,t)=>{let e=cf(t);return an(t,(n,s,r,a,o)=>{let[l,c]=mh(n,s,r),h=e[o*Nt+a],u=h<34?0:Math.min(1,(h-34)/40);return An(l,Math.max(.75,c),.06+u*.55)})}},{id:"grau",n:"Schwarz-Wei\xDF",d:"Nur Graustufen",f:(i,t)=>rn(E_(t),{con:1.1})},{id:"sepia",n:"Sepia",d:"Wie ein altes Foto",f:(i,t)=>A_(t)},{id:"gameboy",n:"Taschenkonsole",d:"Vier Gr\xFCnt\xF6ne, grobe Pixel",f:(i,t)=>T0(rn(va(t,2),{con:1.2}),C_)},{id:"nes",n:"8-Bit-Palette",d:"Feste Farbpalette alter Konsolen",f:(i,t)=>T0(va(t,2),R_)},{id:"aquarell",n:"Aquarell",d:"Verlaufene Farben, Papierstruktur",f:(i,t)=>E0(A0(rn(fh(t,2),{sat:.9,lift:.12}),.82,10),14,9)},{id:"mosaik",n:"Mosaik",d:"Kleine Fliesen mit Fugen",f:(i,t)=>(va(t,4),an(t,(e,n,s,r,a)=>r%4===3||a%4===3?[e*.55,n*.55,s*.55]:[e*1.05,n*1.05,s*1.05]))},{id:"bauplan",n:"Bauplan",d:"Wei\xDFe Linien auf Blau",f:(i,t)=>{let e=cf(fh(t,1));return an(t,(n,s,r,a,o)=>{let l=e[o*Nt+a],c=l<22?0:Math.min(1,(l-22)/30),h=a%8===0||o%8===0?.12:0;return[30+(c+h)*200,70+(c+h)*180,150+(c+h)*100]})}},{id:"rau",n:"Rau",d:"Starkes Korn und harte Kontraste",f:(i,t)=>E0(rn(t,{con:1.3,sat:1.05}),46,5)},{id:"gold",n:"Goldschmied",d:"Alles schimmert golden",f:(i,t)=>an(rn(t,{con:1.15}),(e,n,s)=>{let r=ph(e,n,s)/255;return An(42,.75,.12+r*.75)})},{id:"nacht",n:"Mitternacht",d:"Tiefblaue, k\xFChle Welt",f:(i,t)=>an(t,(e,n,s)=>{let[r,a,o]=mh(e,n,s);return An(225+(r-180)*.15,Math.max(.35,a*.8),o*.8)})}],vr=8;function hf(){let i=Math.ceil(Ki.length/vr),[t,e]=mkCanvas(vr*Nt,i*Nt),n=e.createImageData(t.width,t.height);return Ki.forEach((s,r)=>{let a=Io[s],o=r%vr*Nt,l=Math.floor(r/vr)*Nt;for(let c=0;c<Nt;c++)for(let h=0;h<Nt;h++){let u=(c*Nt+h)*4,f=((l+c)*t.width+o+h)*4;n.data[f]=a[u],n.data[f+1]=a[u+1],n.data[f+2]=a[u+2],n.data[f+3]=Math.round(a[u+3]*255)}}),e.putImageData(n,0,0),t}function uf(i){let t=Math.max(1,Math.round(i.width/vr)),e={},[n,s]=mkCanvas(Nt,Nt);return s.imageSmoothingEnabled=t>Nt,Ki.forEach((r,a)=>{let o=a%vr*t,l=Math.floor(a/vr)*t;l+t>i.height||(s.clearRect(0,0,Nt,Nt),s.drawImage(i,o,l,t,t,0,0,Nt,Nt),e[r]=I0(s.getImageData(0,0,Nt,Nt).data))}),e}function C0(i){let[,t]=mkCanvas(Nt,Nt);return t.imageSmoothingEnabled=i.width>Nt,t.drawImage(i,0,0,Nt,Nt),I0(t.getImageData(0,0,Nt,Nt).data)}function I0(i){let t=new Float32Array(dh*4);for(let e=0;e<dh;e++)t[e*4]=i[e*4],t[e*4+1]=i[e*4+1],t[e*4+2]=i[e*4+2],t[e*4+3]=i[e*4+3]/255;return t}var ri={cur:"standard",custom:[],all(){return R0.concat(this.custom.map(i=>({id:i.id,n:i.n,d:"Eigenes Paket \xB7 "+Object.keys(i.tex).length+" Texturen",custom:i})))},get(i){return this.all().find(t=>t.id===i)||R0[0]},apply(i){let t=this.get(i);this.cur=t.id;for(let e of Ki){let n=Io[e],s;t.custom?s=t.custom.tex[e]?t.custom.tex[e].slice():n.slice():s=t.id==="standard"?n.slice():t.f(e,n.slice()),Pp(e,s)}Lt.atlas&&Lt.setAtlas(),t0(),this.previews={}},previews:{},basePrev:null,preview(i){let t=i+(i===this.cur?"*":"");if(this.previews[t])return this.previews[t];let e=this.get(i),n=["grass_top","leaves","plank","stone"],[s,r]=mkCanvas(Nt*4,Nt),a=r.createImageData(Nt*4,Nt);return n.forEach((o,l)=>{let c=Io[o],h=e.custom?e.custom.tex[o]||c:e.id==="standard"?c:e.f(o,c.slice());for(let u=0;u<Nt;u++)for(let f=0;f<Nt;f++){let d=(u*Nt+f)*4,p=(u*Nt*4+l*Nt+f)*4,v=h[d+3];a.data[p]=h[d]*v+40*(1-v),a.data[p+1]=h[d+1]*v+28*(1-v),a.data[p+2]=h[d+2]*v+20*(1-v),a.data[p+3]=255}}),r.putImageData(a,0,0),this.previews[t]=s}};var L0={sat:1,con:1,bri:1,gamma:1,tint:[1,1,1],lift:[0,0,0],poster:0,grain:0,chroma:0,pixel:0,edge:0,scan:0,sepia:0,sharp:0,letter:0,mode:0,waveUV:0,fade:0,vig:0,split:0},Vo=[{id:"standard",n:"Standard",d:"Der normale Peckventure-Look",cost:1},{id:"aus",n:"Schlicht",d:"Ohne Leuchten und Wind - am schnellsten",bloom:[0,0,1],wave:0,cost:0},{id:"ultra",n:"Ultra",d:"Schatten, Leuchten und Sch\xE4rfe - braucht eine gute Grafikkarte",shadows:!0,bloom:[.5,.5,.95],look:{sharp:.35,sat:1.12,con:1.06,vig:.25},cost:3},{id:"lebendig",n:"Lebendig",d:"Kr\xE4ftige Farben, klares Bild",look:{sat:1.35,con:1.1,sharp:.2},cost:1},{id:"kino",n:"Kino",d:"Breitbild-Balken, Farblook wie im Film",look:{letter:.1,vig:.5,con:1.12,split:1,sat:.95},bloom:[.45,.6,.95],cost:1},{id:"gold",n:"Goldene Stunde",d:"Warmes Abendlicht, weiches Leuchten",look:{tint:[1.12,1,.82],sat:1.1,lift:[.03,.015,0]},bloom:[.75,.7,.85],exp:1.08,cost:1},{id:"mond",n:"Mondlicht",d:"K\xFChles Blau, ged\xE4mpfte Farben",look:{tint:[.82,.92,1.18],sat:.6,bri:.85,vig:.4},exp:.85,cost:1},{id:"sw",n:"Schwarz-Wei\xDF",d:"Klassisch ohne Farbe",look:{sat:0,con:1.12},cost:1},{id:"noir",n:"Film noir",d:"Harte Schatten, Korn, Vignette",look:{sat:0,con:1.35,grain:.6,vig:.6,bri:1.2},cost:1},{id:"sepia",n:"Sepia-Foto",d:"Wie ein vergilbtes Foto",look:{sepia:1,con:1.05,vig:.45,fade:.25},cost:1},{id:"altfilm",n:"Alter Film",d:"Verblasst, k\xF6rnig, flackernd",look:{sepia:.55,fade:.45,grain:.9,vig:.6,con:.95},cost:1},{id:"vhs",n:"Videokassette",d:"Farbs\xE4ume, Zeilen, Rauschen",look:{chroma:1.3,scan:.6,grain:.5,sat:1.2,sharp:-.3},cost:1},{id:"pixel",n:"Retro-Pixel",d:"Grobe Bildpunkte, wenige Farben",look:{pixel:4,poster:7,sat:1.15},bloom:[0,0,1],cost:1},{id:"comic",n:"Comic",d:"Schwarze Konturen, flache Farben",look:{edge:.8,poster:8,sat:1.3,bri:1.08},cost:2},{id:"traum",n:"Traumwelt",d:"Weiches Gl\xFChen, helle Pastellt\xF6ne",look:{lift:[.06,.05,.08],sat:.85,con:.9},bloom:[1.1,.9,.6],exp:1.05,cost:2},{id:"neon",n:"Neonnacht",d:"Grelle Farben, starkes Leuchten",look:{sat:1.6,con:1.2,tint:[1.02,.95,1.1]},bloom:[1.4,.55,.55],cost:2},{id:"nebel",n:"Nebelwald",d:"Dichter Nebel, stille Gr\xFCnt\xF6ne",look:{tint:[.92,1.03,.95],sat:.75,lift:[.03,.04,.035]},fog:.42,cost:0},{id:"kontrast",n:"Hochkontrast",d:"Tiefe Schatten, helle Lichter",look:{con:1.4,sat:1.15,sharp:.3},cost:1},{id:"pastell",n:"Pastell",d:"Sanft, hell und freundlich",look:{sat:.6,con:.82,lift:[.1,.09,.1]},cost:1},{id:"gemaelde",n:"\xD6lgem\xE4lde",d:"Satte Farbfl\xE4chen mit Pinselkanten",look:{poster:9,sharp:.6,sat:1.25,edge:.3},cost:2},{id:"waerme",n:"W\xE4rmebild",d:"Sicht wie eine W\xE4rmekamera",look:{mode:1,sharp:.2},bloom:[0,0,1],cost:1},{id:"nachtsicht",n:"Nachtsichtger\xE4t",d:"Gr\xFCn, verrauscht, hell",look:{mode:2,grain:.8,vig:.85,scan:.25,bri:1.6},bloom:[0,0,1],cost:1},{id:"tiefsee",n:"Tiefsee",d:"Alles flimmert wie unter Wasser",look:{mode:3,waveUV:1.2,vig:.5},fog:.6,wave:2,cost:1},{id:"sturm",n:"Sturm",d:"Starker Wind, d\xFCsteres Licht",look:{sat:.7,bri:.82,con:1.15,tint:[.92,.96,1.05]},wave:3,fog:.75,exp:.9,cost:1},{id:"klar",n:"Gestochen scharf",d:"Sch\xE4rfer, ohne Vignette und Nebel",look:{sharp:.7,con:1.04},fog:1.6,cost:1}],yr={cur:"standard",get(i){return Vo.find(t=>t.id===i)||Vo[0]},apply(i){let t=this.get(i);this.cur=t.id;let e=Object.assign({},L0,t.look||{}),n=Lt.look.uniforms;for(let s in L0){let r="u"+(s==="waveUV"?"WaveUV":s[0].toUpperCase()+s.slice(1));n[r]&&(Array.isArray(e[s])?n[r].value.set(e[s][0],e[s][1],e[s][2]):n[r].value=e[s])}Lt.look.enabled=!!t.look,Lt.pack={fog:t.fog||1,shadows:!!t.shadows,exposure:t.exp||1,bloom:t.bloom||null},Lt.uniforms.uWave.value=t.wave!=null?t.wave:1,Lt.applyOpts()}};var D0=Object.keys(Vi),I_=1,N0=0,gh=(i,t)=>b.enemies.find(e=>e.netId===i&&!!e.remote===t),ff={init(){Ni.hit=(t,e,n,s)=>{ot.on&&ot.send({t:"ahit",id:t.netId,dmg:e,light:!!s,x:n?n.x:t.x,z:n?n.z:t.z})},Ni.loot=(t,e)=>{ot.on&&ot.send({t:"aloot",to:t.killer,k:t.type,el:t.elite?1:0,l:e,x:+t.x.toFixed(2),y:+(t.y+.3).toFixed(2),z:+t.z.toFixed(2)})},Ni.targets=()=>{let t=[];if(ot.on)for(let e of ot.peers.values())e.P&&e.P.model&&e.P.model.root.visible&&(e.P.peerId=e.id,t.push(e.P));return t},Ni.hurtPeer=(t,e)=>{ot.send({t:"phurt",to:t.peerId,dmg:e.dmg,x:+e.x.toFixed(2),z:+e.z.toFixed(2),n:e.n})},Ni.gone=t=>{ot.on&&ot.send({t:"agone",id:t.netId})};let i=ot.handlers;i.an=t=>{let e=t.l,n=performance.now();if(Array.isArray(e))for(let s=0;s+6<e.length;s+=7){let r=e[s],a=D0[e[s+1]];if(!a)continue;let o=gh(r,!0);if(!o){if(gh(r,!1))continue;En(a,e[s+2],e[s+3],e[s+4]),o=b.enemies[b.enemies.length-1],o.remote=!0,o.netId=r,o.owner=t.from}o.net=[e[s+2],e[s+3],e[s+4],e[s+5],e[s+6]],o.netSeen=n}},i.ahit=t=>{let e=gh(t.id,!1);e&&(e.killer=t.from,xr(e,Math.min(200,+t.dmg||0),{x:+t.x,z:+t.z},t.light),e.killer=null)},i.aloot=t=>{if(t.to!==ot.id||!Array.isArray(t.l))return;for(let[n,s]of t.l)typeof n=="string"&&s>0&&s<100&&si(n,s,+t.x,+t.y,+t.z);let e=Vi[t.k];e&&e.passive?ce("animal_"+t.k):e&&(b.kills++,tf(t.k,!!t.el),ce("kill_"+t.k),t.k==="goldbeetle"&&ce("gold"))},i.phurt=t=>{t.to!==ot.id||!b.P||Xn(b.P,Math.min(60,+t.dmg||0),{x:+t.x,z:+t.z},{kind:"enemy",name:String(t.n||"einem Gegner").slice(0,30)})},i.agone=t=>{let e=gh(t.id,!0);e&&nn(e)}},tick(){if(!ot.on||!ot.ready)return;let i=b.enemies.filter(e=>!e.remote&&!e.minion);for(let e of i)e.netId||(e.netId=ot.id*1e6+I_++);if(++N0<4||(N0=0,!i.length))return;let t=[];for(let e of i)t.push(e.netId,D0.indexOf(e.type),+e.x.toFixed(2),+e.y.toFixed(2),+e.z.toFixed(2),+e.yaw.toFixed(2),(e.curl?1:0)|(e.dive>0?2:0)|(e.elite?4:0));ot.send({t:"an",l:t})}};var jt={field:null,val:{},max:{chat:100,name:16,addr:40,srv:24,seed:20},enter:null,esc:null,focus(i){this.field=i,this.enter=this.esc=null},draw(i,t,e,n,s){let r=this.field===n,a=this.val[n]||"";if(ctx.fillStyle=et.wood0,ctx.fillRect(i-1,t-1,e+2,15),ctx.fillStyle=r?"#2a1a10":"#1e130c",ctx.fillRect(i,t,e,13),a?text(a+(r&&(Date.now()>>9)%2?"_":""),i+4,t+3,et.ink,1,0):text(r?"_":s,i+4,t+3,"#6a5a48",1,0),mouse.lp)if(mouse.x>=i&&mouse.x<i+e&&mouse.y>=t&&mouse.y<t+13)if(mf.active&&typeof prompt=="function"){mouse.l=!1;let o=prompt(s,a);o!=null&&(this.val[n]=o.slice(0,this.max[n]||24)),n==="chat"&&(this.enter="chat")}else this.focus(n);else r&&n!=="chat"&&(this.field=null)}};addEventListener("keydown",i=>{let t=jt.field;if(!t){i.key==="/"&&pi.state==="game"&&(pi.wantSlash=!0);return}let e=jt.val[t]||"";if(i.key==="Backspace")e=e.slice(0,-1),i.preventDefault();else if(i.key==="Enter")jt.enter=t;else if(i.key==="Escape")jt.esc=t;else if((i.ctrlKey||i.metaKey)&&i.key.toLowerCase()==="v")navigator.clipboard&&navigator.clipboard.readText().then(n=>{jt.val[t]=((jt.val[t]||"")+n.trim()).slice(0,jt.max[t]||24)}).catch(()=>{});else if(i.key==="ArrowUp"||i.key==="ArrowDown"){if(t==="chat"){let n=hh.recall(i.key==="ArrowUp"?-1:1);n!=null&&(e=n)}i.preventDefault()}else i.key.length===1&&e.length<(jt.max[t]||24)&&(e+=i.key,i.preventDefault());jt.val[t]=e});var k0="3.0.0",Yn=!!window.peckDesktop,_r={can(){return!!(Yn&&window.peckDesktop.mpHost||window.PeckNet)},async host(i){if(Yn)return window.peckDesktop.mpHost(i);try{let t=await window.PeckNet.start({port:i});return{ok:!0,port:t.port,ips:t.ips||[]}}catch(t){return{ok:!1,error:t.message||String(t)}}},stop(){try{Yn?window.peckDesktop.mpStop():window.PeckNet&&window.PeckNet.stop()}catch{}},async ips(){try{if(Yn&&window.peckDesktop.lanIPs)return await window.peckDesktop.lanIPs();if(window.PeckNet)return(await window.PeckNet.info()).ips||[]}catch{}return[]}},zs={db:null,open(){return new Promise(i=>{try{let t=indexedDB.open("peckventure3d",1);t.onupgradeneeded=()=>t.result.createObjectStore("s"),t.onsuccess=()=>{this.db=t.result,i(!0)},t.onerror=()=>i(!1)}catch{i(!1)}})},put(i,t){return new Promise(e=>{if(!this.db)return e(!1);let n=this.db.transaction("s","readwrite");n.objectStore("s").put(t,i),n.oncomplete=()=>e(!0),n.onerror=()=>e(!1)})},get(i){return new Promise(t=>{if(!this.db)return t(null);let n=this.db.transaction("s","readonly").objectStore("s").get(i);n.onsuccess=()=>t(n.result||null),n.onerror=()=>t(null)})},del(i){return new Promise(t=>{if(!this.db)return t(!1);let e=this.db.transaction("s","readwrite");e.objectStore("s").delete(i),e.oncomplete=()=>t(!0)})}},df=["Halte W an einem Stamm, um dich festzukrallen und zu klettern.","Leertaste in der Luft: flattern. Halten: gleiten.","Q schleudert deine Zunge: Larven aus Morschholz, Harz aus St\xE4mmen.","Pickst du einen Baum an der Wurzel, f\xE4llt der ganze Baum.","Am Stamm l\xE4sst F eine Schockwelle durch den Wald rollen.","Bernstein gl\xFCht im Gestein - er ist die W\xE4hrung bei Kuno.","Nachts kannst du in deiner Schlafh\xF6hle bis zum Morgen schlafen.","V wechselt in die Ich-Perspektive. Shift + Mausrad zoomt die Kamera.","Goldk\xE4fer fliehen - aber sie tragen Sch\xE4tze.","R macht eine Ausweichrolle: In diesem Moment trifft dich nichts.","C im Flug: Sturzflug. Je tiefer du f\xE4llst, desto st\xE4rker der Aufprall.","Vier Treffer hintereinander: Der vierte ist ein Wuchtpick.","K \xF6ffnet Talente und Auftr\xE4ge. Jede Stufe bringt einen Punkt.","Leuchtende Trommelsteine in Ruinen und Pyramiden rufen drei Wellen herbei.","Alpha-Tiere sind gr\xF6\xDFer und z\xE4her, lassen aber immer Bernstein fallen.","Nestriesen sind innen hohl. Oben in der Krone liegen Nester.","Tief unten leuchten Kristalle. Daf\xFCr brauchst du einen Eisenschnabel."],L_=[{k:"kill",n:8,xp:40,t:"Besiege %n Gegner"},{k:"kill",id:"beetle",n:4,xp:34,t:"Besiege %n Borkenk\xE4fer"},{k:"kill",id:"wasp",n:3,xp:34,t:"Besiege %n Wespen"},{k:"kill",id:"marten",n:2,xp:50,am:2,lvl:3,t:"Besiege %n Marder bei Nacht"},{k:"kill",id:"spider",n:3,xp:50,am:2,lvl:3,t:"Besiege %n H\xF6hlenspinnen"},{k:"kill",id:"scorpion",n:3,xp:55,am:2,lvl:4,t:"Besiege %n Skorpione im D\xFCnenland"},{k:"kill",id:"moth",n:3,xp:55,am:2,lvl:4,t:"Besiege %n Leuchtmotten im Leuchtwald"},{k:"elite",n:1,fix:1,xp:70,am:3,lvl:4,t:"Besiege ein Alpha-Tier"},{k:"slam",n:3,xp:40,t:"Triff %n Mal mit dem Sturzflug (C)"},{k:"dodge",n:3,xp:40,t:"Weiche %n Treffern mit der Rolle (R) aus"},{k:"wood",n:25,xp:26,t:"Picke %n Holzbl\xF6cke"},{k:"fell",n:3,xp:28,t:"F\xE4lle %n B\xE4ume an der Wurzel"},{k:"ore",id:AMBER,n:6,xp:40,t:"Baue %n Bernstein ab"},{k:"ore",id:IRON,n:6,xp:50,am:2,lvl:3,t:"Baue %n Eisen ab"},{k:"ore",id:CRYSTAL,n:4,xp:70,am:3,lvl:8,t:"Baue %n Kristalle ab"},{k:"nest",n:3,xp:34,t:"Pl\xFCndere %n Nester"},{k:"flower",n:8,xp:22,t:"Pfl\xFCcke %n Blumen"},{k:"eat",n:5,xp:24,t:"Iss %n Mal etwas"},{k:"place",n:30,xp:26,t:"Setze %n Bl\xF6cke"},{k:"craft",n:5,xp:28,t:"Stelle %n Dinge her"},{k:"find",n:1,fix:1,xp:60,am:2,lvl:2,t:"Entdecke ein neues Gebiet oder Bauwerk"},{k:"trial",n:1,fix:1,xp:120,am:5,lvl:5,t:"Bestehe eine Pr\xFCfung am Trommelstein"}],D_={2:"snow",3:"moor",6:"dunes",7:"cherry",8:"glow"},Ji={rain:0,target:0,t:0,mesh:null,drops:[],flashT:0,init(i){this.mesh=new Mn(new Fe(.02,.45,.02),new Ai({color:11061488,transparent:!0,opacity:.55}),700),this.mesh.frustumCulled=!1,this.mesh.count=0,i.add(this.mesh),this.drops=[];for(let e=0;e<700;e++)this.drops.push([rnd(-14,14),rnd(0,18),rnd(-14,14),rnd(.8,1.2)]);this.dm=new Xe},reset(){this.rain=0,this.target=0,this.t=3600*3},update(i){--this.t<=0&&(this.t=3600*(2+Math.random()*4),this.target=Math.random()<.35?rnd(.5,1):0,this.target>0&&Bt(qn()?"Ein Gewitter zieht auf...":"Es beginnt zu regnen.","#9ad0ff")),this.rain+=(this.target-this.rain)*.004,this.rain>.6&&qn()&&Math.random()<.002&&(this.flashT=12,setTimeout(()=>Snd.play("boom"),400+Math.random()*900)),this.flashT>0&&this.flashT--,Lt.uniforms.uFlash.value=this.flashT>0?this.flashT%4<2?.9:.3:0;let t=Lt.camera.position,e=Math.floor(this.drops.length*this.rain),n=z.biomeAt(t.x,t.z)===2,s=0;if(e>0)for(let r=0;r<e;r++){let a=this.drops[r];a[1]-=(n?.06:.5)*a[3],n&&(a[0]+=Math.sin(b.frame*.02+r)*.01),a[1]<-8&&(a[1]=rnd(10,18),a[0]=rnd(-14,14),a[2]=rnd(-14,14));let o=t.x+a[0],l=t.y+a[1],c=t.z+a[2],h=Math.floor(o),u=Math.floor(c);z.heightAt(h,u)>=l||(this.dm.position.set(o,l,c),this.dm.scale.set(n?4:1,n?.12:1,n?4:1),this.dm.updateMatrix(),this.mesh.setMatrixAt(s++,this.dm.matrix))}this.mesh.count=s,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.material.color.set(n?16777215:11061488),b.frame%240===0&&i.y>z.surfaceY(i.x,i.z)-4&&Math.random()<.4&&qn()&&Snd.playAt("owlFar",1,Math.random()*1.6-.8)}},xh={prev:[],active:!1,held:{},setKey(i,t){t&&!keys[i]&&(kp[i]=!0),t?(keys[i]=!0,this.held[i]=1):this.held[i]&&(keys[i]=!1,delete this.held[i])},poll(){let i=navigator.getGamepads?navigator.getGamepads():[],t=null;for(let u of i)if(u&&u.connected){t=u;break}if(!t)return;let e=u=>!!(t.buttons[u]&&t.buttons[u].pressed),n=u=>{let f=t.axes[u]||0;return Math.abs(f)>.18?f:0},s=u=>e(u)&&!this.prev[u];if((t.buttons.some(u=>u.pressed)||t.axes.some(u=>Math.abs(u)>.3))&&!this.active&&(this.active=!0,Snd.unlock&&Snd.unlock()),!this.active)return;let a=pi.state==="game"&&!pi.paused&&!Z.blocking()&&!(b.winShown&&!b.winAck),o=n(0),l=n(1),c=n(2),h=n(3);if(a){this.setKey("KeyA",o<-.35),this.setKey("KeyD",o>.35),this.setKey("KeyW",l<-.35),this.setKey("KeyS",l>.35),this.setKey("Space",e(0)),Zi.dx+=Math.sign(c)*c*c*16,Zi.dy+=Math.sign(h)*h*h*12;let u=e(7)||e(2),f=e(6);u&&!mouse.l&&(mouse.lp=!0),mouse.l=u,f&&!mouse.r&&(mouse.rp=!0),mouse.r=f,s(3)&&(kp.KeyQ=!0),s(5)&&(kp.KeyF=!0),(s(4)||s(14))&&(mouse.wheel-=1),s(15)&&(mouse.wheel+=1),s(12)&&(kp.KeyV=!0),s(13)&&(kp.KeyE=!0),s(11)&&(kp.KeyM=!0),s(10)&&(kp.KeyC=!0),s(1)&&(kp.KeyR=!0)}else["KeyA","KeyD","KeyW","KeyS","Space"].forEach(u=>this.setKey(u,!1)),mouse.x<0&&(mouse.x=VW/2,mouse.y=VH/2),mouse.x=clamp(mouse.x+(o+c)*3.2,0,VW-1),mouse.y=clamp(mouse.y+(l+h)*3.2,0,VH-1),s(0)&&(mouse.lp=!0),mouse.l=e(0),s(1)&&(kp.Escape=!0),s(2)&&(mouse.rp=!0),e(12)&&(mouse.wheel-=s(12)?1:0),s(13)&&(mouse.wheel+=1);s(9)&&(kp.Escape=!0),s(8)&&(kp.Tab=!0);for(let u=0;u<t.buttons.length;u++)this.prev[u]=e(u)}},vh=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,mf={active:vh,stick:null,look:null,btns:{},menuId:null,layout(){let i=(t,e,n,s,r)=>({x:t,y:e,r:n,label:s,k:r});return[i(VW-32,VH-42,19,"Flug","jump"),i(VW-78,VH-28,16,"Pick","peck"),i(VW-72,VH-70,13,"Setz","place"),i(VW-30,VH-90,12,"Q","tongue"),i(VW-112,VH-58,12,"F","drum"),i(VW-112,VH-28,12,"Rolle","dash"),i(VW-104,VH-88,11,"Sturz","dive")]},topBtns(){let n=Math.round(VW/2-82);return[["Tasche","inv"],["Karte","map"],["Talente","perks"],["Pause","pause"]].map(([s,r],a)=>({x:n+a*42,y:3,w:38,h:14,label:s,k:r}))},closeVisible(){return this.active&&pi.state==="game"&&!pi.paused&&Z.blocking()&&!Z.chatOpen},closeBtn(){return{x:Math.round(VW/2-30),y:2,w:60,h:14}},inGame(){return pi.state==="game"&&!pi.paused&&!Z.blocking()&&!(b.winShown&&!b.winAck)&&!(b.P&&b.P.dead)},pos(i){let t=cv.getBoundingClientRect();return[(i.clientX-t.left)/SCALE,(i.clientY-t.top)/SCALE]},init(){cv.style.touchAction="none";let i={passive:!1};cv.addEventListener("touchstart",e=>{e.preventDefault(),this.activate();for(let n of e.changedTouches)this.start(n)},i),cv.addEventListener("touchmove",e=>{e.preventDefault();for(let n of e.changedTouches)this.move(n)},i);let t=e=>{e.preventDefault();for(let n of e.changedTouches)this.end(n)};cv.addEventListener("touchend",t,i),cv.addEventListener("touchcancel",t,i)},activate(){this.active||(this.active=!0),Z.touch=!0,pi.noLock=!0,Snd.unlock()},start(i){let[t,e]=this.pos(i),n=i.identifier;if(this.closeVisible()){let r=this.closeBtn();if(t>=r.x&&t<r.x+r.w&&e>=r.y&&e<r.y+r.h){kp.Escape=!0;return}}if(!this.inGame()){this.menuId=n,mouse.x=t,mouse.y=e,mouse.l=!0,mouse.lp=!0;return}for(let r of this.topBtns())if(t>=r.x&&t<r.x+r.w&&e>=r.y&&e<r.y+r.h){r.k==="inv"?kp.Tab=!0:r.k==="map"?kp.KeyM=!0:r.k==="perks"?kp.KeyK=!0:kp.Escape=!0;return}let s=Z.hotbarRect;if(s&&t>=s[0]&&t<s[0]+s[2]&&e>=s[1]&&e<s[1]+s[3]){b.P.sel=clamp(Math.floor((t-s[0]-3)/20),0,9);return}for(let r of this.layout())if(Math.hypot(t-r.x,e-r.y)<r.r+4){this.press(r.k,!0),this.btns[n]=r.k;return}if(t<VW*.42&&!this.stick){this.stick={id:n,ox:t,oy:e,x:t,y:e};return}this.look||(this.look={id:n,x:t,y:e})},move(i){let[t,e]=this.pos(i),n=i.identifier;if(this.menuId===n){mouse.x=t,mouse.y=e;return}if(this.stick&&this.stick.id===n){this.stick.x=t,this.stick.y=e,this.applyStick();return}this.look&&this.look.id===n&&(Zi.dx+=(t-this.look.x)*SCALE*1.5,Zi.dy+=(e-this.look.y)*SCALE*1.5,this.look.x=t,this.look.y=e)},end(i){let t=i.identifier;if(this.menuId===t){mouse.l=!1,this.menuId=null;return}if(this.btns[t]){this.press(this.btns[t],!1),delete this.btns[t];return}if(this.stick&&this.stick.id===t){this.stick=null,this.applyStick();return}this.look&&this.look.id===t&&(this.look=null)},applyStick(){let i=this.stick,t=0,e=0;if(i){t=i.x-i.ox,e=i.y-i.oy;let n=Math.hypot(t,e);n>26&&(i.ox=i.x-t/n*26,i.oy=i.y-e/n*26)}keys.KeyA=t<-6,keys.KeyD=t>6,keys.KeyW=e<-6,keys.KeyS=e>6},press(i,t){i==="jump"?(t&&!keys.Space&&(kp.Space=!0),keys.Space=t):i==="peck"?(t&&(mouse.lp=!0),mouse.l=t):i==="place"?(t&&(mouse.rp=!0),mouse.r=t):i==="tongue"&&t?kp.KeyQ=!0:i==="drum"&&t?kp.KeyF=!0:i==="dash"&&t?kp.KeyR=!0:i==="dive"&&(t&&(kp.KeyC=!0),keys.KeyC=t)},release(){!this.stick&&!Object.keys(this.btns).length||(this.stick=null,this.look=null,this.btns={},keys.KeyA=keys.KeyD=keys.KeyW=keys.KeyS=keys.Space=!1,mouse.l=mouse.r=!1)},draw(){if(!this.active)return;if(this.closeVisible()){let s=this.closeBtn();ctx.fillStyle=et.wood0,ctx.fillRect(s.x-1,s.y-1,s.w+2,s.h+2),ctx.fillStyle="#8a3a22",ctx.fillRect(s.x,s.y,s.w,s.h),text("Schlie\xDFen",s.x+s.w/2,s.y+4,"#ffe9c0",1,1)}if(!this.inGame()){this.release();return}ctx.save();let i=this.stick,t=i?i.ox:46,e=i?i.oy:VH-52;ctx.globalAlpha=i?.5:.25,ctx.fillStyle="#120a06",ctx.beginPath(),ctx.arc(t,e,26,0,7),ctx.fill(),ctx.globalAlpha=i?.85:.4,ctx.fillStyle="#f3e3c3",ctx.beginPath(),ctx.arc(i?i.x:t,i?i.y:e,10,0,7),ctx.fill();let n=new Set(Object.values(this.btns));for(let s of this.layout())ctx.globalAlpha=n.has(s.k)?.75:.42,ctx.fillStyle=n.has(s.k)?"#c8761e":"#120a06",ctx.beginPath(),ctx.arc(s.x,s.y,s.r,0,7),ctx.fill(),ctx.globalAlpha=.9,ctx.strokeStyle="#f3e3c3",ctx.lineWidth=1,ctx.beginPath(),ctx.arc(s.x,s.y,s.r-.5,0,7),ctx.stroke(),ctx.globalAlpha=1,text(s.label,Math.round(s.x),Math.round(s.y-3),"#ffe9c0",1,1,"#000");for(let s of this.topBtns())ctx.globalAlpha=.55,ctx.fillStyle="#120a06",ctx.fillRect(s.x,s.y,s.w,s.h),ctx.globalAlpha=1,text(s.label,s.x+s.w/2,s.y+4,"#ffe9c0",1,1);ctx.restore()}},pf={invOpen:!1,hitEnemy(i,t,e,n){i===b.boss?b.boss.hurt(t,e):xr(i,t,e,n)},spawnDrop:si,lootNest:f0,drumShock:p0,slam:m0,shrine(i){g0(i)},rebuildModel(){Ku(b.P)},sleep(i){pi.sleep(i)},openChest(i){let t=z.chestKey(i.x,i.y,i.z);z.chests[t]||(z.chests[t]=new Array(27).fill(null)),Z.chest={k:t,x:i.x,y:i.y,z:i.z},Z.inv=!0,pi.unlock(),Snd.play("ui")},chestChanged(i){ot.on&&ot.send({t:"chest",k:i,inv:z.chests[i]||null})},useItem(i,t,e){if(e.heal||e.food){let n=(e.food!=null?e.food:Math.ceil((e.heal||0)/5))*Prog.food(),s=Math.round((e.heal||0)*Prog.food());if(i.hp>=i.maxhp&&(i.food==null||i.food>=19.5||b.mode==="creative")){Bt("Du bist satt.","#c9e88a");return}i.hp=Math.min(i.maxhp,i.hp+s),i.food=Math.min(20,(i.food==null?20:i.food)+n),t.n--,t.n||(i.inv[i.sel]=null),Snd.play("eat"),yi(i.x,i.y+.9,i.z,s?"+"+s:"+"+Math.round(n),"#9ee07a"),ce("eaten"),Prog.event("eat"),ce("ate_"+e.id),re.burst(i.x,i.y+.5,i.z,"#9ee07a",6,1.5)}else if(e.use==="maxhp"){if(i.maxhp>=300){Bt("Dein Herz ist schon riesig.","#ffb070");return}i.maxhp+=20,i.hp+=20,t.n--,t.n||(i.inv[i.sel]=null),Snd.play("heal"),Bt("+20 maximales Leben!","#ff8a9a")}else e.summon&&Qu(e.summon,i)&&(t.n--,t.n||(i.inv[i.sel]=null))}};function N_(){ot.handlers.mapAround=(i,t)=>Z.mapUpdateAround(i,t),ot.handlers.timeMsg=()=>({t:"time",time:b.time,day:b.day,rain:Ji.target}),ot.handlers.weather=i=>{Ji.target=i||0},ot.handlers.needWorld=i=>{ot.send({t:"world",to:i.id,world:z.serialize(),meta:z.metaOut(),time:b.time,day:b.day,rain:Ji.target}),Bt(i.name+" kommt dazu...","#9ee07a")},ot.handlers.world=i=>pi.receiveWorld(i),ot.handlers.lost=()=>{if(pi.state!=="menu"){if(ot.isHost){Bt("Mehrspieler-Verbindung beendet.","#ff9c7a");return}pi.mpErr=ot.dedicated?"Die Verbindung zum Server wurde getrennt.":"Die Verbindung zum Host wurde getrennt.",pi.toMenu(),pi.screen="mp"}}}var pi={version:k0,weather:()=>Ji,state:"menu",screen:"main",paused:!1,pauseScreen:"main",gen:null,genMsg:"",genP:0,tip:df[0],tipT:0,hasSave:!1,info:null,savedFlash:0,autosaveT:0,last:0,acc:0,menuT:0,logo:null,async boot(){ff.init(),opts.gfxV!==27&&(opts.gfxV=27,Object.assign(opts,vh?{hd3:1}:{hd3:2,shadows3:!0}),saveOpts()),resize(),Lt.init(document.getElementById("gl")),b.scene=Lt.scene,re.init(Lt.scene),Ji.init(Lt.scene),Z.init(),Kn.load(),N_(),mf.init(),vh&&!opts.mobileInit&&(Object.assign(opts,{mobileInit:1,rd3:64,res3:.75,bloom3:!1,shadows3:!1}),saveOpts(),Lt.applyOpts()),vh&&(this.noLock=!0,Z.touch=!0),jt.val.name=opts.mpName||"Specht"+(100+Math.floor(Math.random()*900)),jt.val.addr=opts.mpAddr||"",Bo.build();let i=this.makeMenuBg();Bo.scene.background=i,this.menuPass(),await zs.open();try{let n=await zs.get("texpacks");Array.isArray(n)&&(ri.custom=n)}catch{}opts.texpack&&opts.texpack!=="standard"&&(ri.apply(opts.texpack),zo()),opts.shaderpack&&opts.shaderpack!=="standard"&&yr.apply(opts.shaderpack),this.info=await zs.get("info"),this.hasSave=!!this.info,this.tip=pick(df),Snd.setTrack("menu"),addEventListener("keydown",()=>{xh.active=!1}),addEventListener("mousemove",n=>{Math.abs(n.movementX)+Math.abs(n.movementY)>2&&(xh.active=!1),document.pointerLockElement===cv?(Zi.dx+=n.movementX,Zi.dy+=n.movementY):this.noLock&&this.state==="game"&&!this.paused&&!Z.blocking()&&(Zi.dx+=n.movementX*1.4,Zi.dy+=n.movementY*1.4)}),document.addEventListener("pointerlockchange",()=>{!this.noLock&&document.pointerLockElement!==cv&&this.state==="game"&&!Z.blocking()&&!b.P.dead&&!this.paused&&!b.sleepT&&(this.paused=!0,this.pauseScreen="main")}),cv.addEventListener("mousedown",()=>{this.state==="game"&&!this.paused&&!Z.blocking()&&!this.locked()&&this.lock()});let t=n=>{let s=Math.min(100,n-(this.last||n));this.last=n,this.state==="game"&&!this.paused&&!document.hidden&&Lt.autoScale(s),this.fpsT=(this.fpsT||0)+s,this.fpsN=(this.fpsN||0)+1,this.fpsT>=500&&(this.fps=Math.round(this.fpsN*1e3/this.fpsT),this.fpsT=0,this.fpsN=0),this.acc+=s;let r=0;xh.poll();let a={lp:mouse.lp,rp:mouse.rp,mp:mouse.mp,wheel:mouse.wheel};for(;this.acc>=1e3/60&&r<4;)this.update(1/60),endInput(),this.acc-=1e3/60,r++;r===4&&(this.acc=0),r>0?(Object.assign(mouse,a),this.render(s/1e3),mouse.lp=mouse.rp=mouse.mp=!1,mouse.wheel=0):(Object.assign(mouse,{lp:!1,rp:!1,mp:!1,wheel:0}),this.render(s/1e3),Object.assign(mouse,a)),requestAnimationFrame(t)};requestAnimationFrame(t);let e=/quick(\d*)/.exec(location.hash);e&&this.newWorld(+e[1]||12345)},locked(){return this.noLock||xh.active||document.pointerLockElement===cv},lock(){if(this.noLock)return;let i=()=>{this.noLock=!0,Bt("Maus kann nicht gefangen werden - bewege die Maus zum Umschauen.","#c9e88a")};try{let t=cv.requestPointerLock({unadjustedMovement:!0});t&&t.catch&&t.catch(()=>{try{let e=cv.requestPointerLock();e&&e.catch&&e.catch(i)}catch{i()}})}catch{try{cv.requestPointerLock()}catch{i()}}},unlock(){document.pointerLockElement&&document.exitPointerLock()},makeMenuBg(){let i=document.createElement("canvas");i.width=4,i.height=256;let t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#3a4a8a"),e.addColorStop(.45,"#c87a6a"),e.addColorStop(.75,"#f0a070"),e.addColorStop(1,"#f0c890"),t.fillStyle=e,t.fillRect(0,0,4,256);let n=new rs(i);return n.colorSpace=We,n},menuPass(){Lt.composer.passes[0].scene=Bo.scene,this.inMenuScene=!0},gamePass(){Lt.composer.passes[0].scene=Lt.scene,this.inMenuScene=!1},newWorld(i){this.state="loading",this.unlock(),this.gen=z.generate(i||Math.random()*1e9|0),this.genMsg="Samen werden gepflanzt",this.genP=0,this.loadPhase="gen",this.fresh=!0},async continueGame(){this.state="loading",this.genMsg="Spielstand wird geladen",this.genP=.1,this.loadPhase="wait";let i=await zs.get("save");if(!i){Bt("Kein Spielstand gefunden.","#ff9c7a"),this.state="menu";return}setTimeout(()=>{try{z.deserialize(i.world,i.meta),Object.assign(b,{mode:i.mode||"survival",cheats:!!i.cheats,time:i.time,day:i.day,bosses:i.bosses,won:i.won,winShown:i.won,winAck:i.winAck!==!1,playTime:i.playTime||0,kills:i.kills||0,stats:i.stats||{},quest:i.quest||0});let t=qu();Object.assign(t,i.P),this.fresh=!1,this.pendingP=t,this.loadPhase="mesh",this.genMsg="Wald wird aufgebaut"}catch(t){console.error(t),Bt("Spielstand besch\xE4digt.","#ff9c7a"),this.state="menu"}},30)},startGame(){for(let n of b.enemies.slice())nn(n);for(let n of b.drops)b.scene.remove(n.sprite);b.boss&&b.boss.remove(),Object.assign(b,{enemies:[],drops:[],projs:[],boss:null,toasts:[],texts:[],title:null,frame:0,shake:0,sleepT:0}),this.fresh?(Object.assign(b,{mode:this.newMode||"survival",cheats:this.newMode==="creative",time:.3,day:1,stats:{},quest:0,bosses:{queen:0,owl:0,worm:0,hawk:0},won:!1,winShown:!1,winAck:!1,playTime:0,kills:0}),b.P=qu(),Bi("Peckventure","Ein neuer Morgen im "+un[z.biomeAt(z.spawn[0],z.spawn[2])].n,"#ffe08a"),setTimeout(()=>Bt("Tipp: Tab \xF6ffnet Rucksack und Werkbank. Klick ins Spiel, um die Maus zu fangen.","#c9e88a"),4500)):b.P=this.pendingP;let i=this.mpJoin&&this.mpJoin.player;if(i&&i.P){Object.assign(b.P,i.P);for(let n of["bosses","stats","quest","kills","playTime","won","winAck"])i[n]!==void 0&&(b[n]=i[n]);b.winShown=!!b.won}b.trial=null,b.hitStop=0,Prog.bind(b.stats,{toast:Bt,title:Bi,reward:(n,s)=>{let r=ni(b.P.inv,n,s);r&&si(n,r,b.P.x,b.P.y+.5,b.P.z)},level:()=>{let n=b.P;n.sta=Prog.sta(WINGS[n.wings].sta),n.dead||(n.hp=n.maxhp);for(let s=0;s<40;s++){let r=s/40*6.283;re.add(n.x,n.y+.2,n.z,Math.cos(r)*3,2.5+s%3,Math.sin(r)*3,s%2?"#ffe27a":"#c8e04a",.06,50,{grav:5,glow:!0})}}},L_);{let n=z.biomeAt(b.P.x,b.P.z);this.fresh&&(Prog.S.found["b"+n]=1)}Ku(b.P),di.init(),Z.buildMap(),z.onChange=(n,s,r,a)=>{Z.mapUpdateAround(n,r),ot.queueBlock(n,s,r,a)},lt.pitch=-.2,lt.cx=0,lt.curDist=0;let t=0,e=-1;for(let n=0;n<16;n++){let s=n/16*Math.PI*2,r=Math.sin(s),a=Math.cos(s),o=z.raycast(b.P.x,b.P.y+.6,b.P.z,r,.2,a,6,c=>ui[c]===1),l=o?o.t:6;l>e+.01&&(e=l,t=s)}if(lt.yaw=t,b.P.yaw=t+Math.PI,Z.inv=Z.map=Z.shop=!1,Z.held=null,this.mpJoin||(ot.chat.length=0),this.mpJoin&&(b.mode="survival"),af(b.P,b.mode||"survival"),this.paused=!1,this.state="game",this.autosaveT=0,Ji.reset(),this.gamePass(),Snd.setTrack("day"),this.lock(),this.mpJoin){let n=this.mpJoin;this.mpJoin=null,b.time=n.time,b.day=n.day,Ji.target=n.rain||0,b.title=null,ot.dedicated?Bi(n.server||"Server",i?"Willkommen zur\xFCck!":"Willkommen auf dem Server","#9ee07a"):Bi("Mehrspieler","Willkommen in der Welt deines Freundes","#9ee07a"),ot.ready=!0,ot.flushPending()}if(this.pendingServer){let n=this.pendingServer;this.pendingServer=null,this.finishServer(n)}},playerData(){let i=b.P;return{P:{x:i.x,y:i.y,z:i.z,hp:Math.max(1,i.hp),maxhp:i.maxhp,food:i.food,inv:i.inv,beak:i.beak,armor:i.armor,wings:i.wings,spawn:i.spawn,sel:i.sel,yaw:i.yaw},bosses:b.bosses,stats:b.stats,quest:b.quest,kills:b.kills,playTime:b.playTime,won:b.won,winAck:b.winAck}},async finishServer(i){Bi("Server wird erstellt","einen Moment...","#9ee07a");let t=(jt.val.name||opts.mpName||"").trim()||"Specht",e=await window.peckDesktop.serverCreate({name:i.name,owner:t,player:i.fromSave?this.playerData():null,world:z.serialize(),meta:z.metaOut(),time:b.time,day:b.day});if(!e.ok){Bt("Server-Fehler: "+e.error,"#ff6a5a");return}this.srv=e,Bt('Server "'+e.name+'" l\xE4uft - auch wenn du das Spiel schlie\xDFt.',"#9ee07a");for(let n of b.enemies.slice())nn(n);b.boss&&b.boss.remove(),Lt.clearSections(),this.joinGame("127.0.0.1:"+e.port)},async refreshServer(){if(Yn&&window.peckDesktop.serverStatus)try{this.srv=await window.peckDesktop.serverStatus()}catch{this.srv=null}},drawServerMenu(){let t=Math.min(VH-30,232),e=Math.round(VW/2-300/2),n=Math.round(Math.max(24,VH/2-t/2+12));Z.panel(e,n,300,t,"Eigener Server"),this.srvAsked||(this.srvAsked=!0,this.refreshServer());let s=this.srv,r=this.srvBusy,a=n+12,o=(c,h)=>{wrapText(c,276).forEach(u=>{text(u,e+12,a,h||et.dim,1,0),a+=9}),a+=3},l=async c=>{if(!this.srvBusy){this.srvBusy=!0,this.mpErr=null;try{await c()}finally{this.srvBusy=!1}}};if(s?s.running?(text('Dein Server "'+s.name+'" l\xE4uft',e+12,a,"#9ee07a",1,0),a+=12,o("Freunde verbinden sich mit "+(s.ips[0]||"deiner IP")+" (oder finden ihn unter Mehrspieler). Er l\xE4uft weiter, auch wenn du Peckventure schlie\xDFt."),Z.btn(e+12,a,130,15,"Beitreten")&&this.joinGame("127.0.0.1:"+s.port),Z.btn(e+300-142,a,130,15,r?"bitte warten...":"Server stoppen")&&l(async()=>{this.srv=await window.peckDesktop.serverStop()}),a+=22):s.exists&&(text('Server-Welt "'+s.name+'" (gestoppt)',e+12,a,et.gold,1,0),a+=12,Z.btn(e+12,a,276,15,r?"startet...":"Server starten")&&l(async()=>{let c=await window.peckDesktop.serverStart();c.ok||(this.mpErr=c.error),await this.refreshServer()}),a+=22):o("Server-Status wird gelesen..."),s&&s.canAutostart&&s.exists&&(Z.btn(e+12,a,276,14,(s.autostart?"[x]":"[ ]")+" Beim Start des Computers mitstarten")&&l(async()=>{this.srv=await window.peckDesktop.serverAutostart(!s.autostart)}),a+=20),s&&!s.running){text(s.exists?"Oder neu erstellen (ersetzt die Server-Welt)":"Neuen Server erstellen",e+12,a,et.gold,1,0),a+=12,text("Name",e+12,a+3,et.dim,1,0),jt.val.srv==null&&(jt.val.srv=(jt.val.name||opts.mpName||"Specht").trim()+"s Server"),jt.draw(e+60,a,228,"srv","Name des Servers"),a+=18;let c=270/2,h=(jt.val.srv||"").trim()||"Peckventure-Server";Z.btn(e+12,a,c,15,"Mit neuer Welt")&&(this.pendingServer={name:h,fromSave:!1},jt.field=null,this.newMode="survival",this.newWorld()),this.hasSave&&Z.btn(e+18+c,a,c,15,"Mit meinem Spielstand")&&(this.pendingServer={name:h,fromSave:!0},jt.field=null,this.continueGame()),a+=22}return this.mpErr&&wrapText(this.mpErr,276).slice(0,2).forEach((c,h)=>text(c,e+300/2,a+h*9,"#ff8a7a",1,1)),Z.btn(e+300/2-50,n+t-20,100,14,"Zur\xFCck")||jt.esc?(jt.esc=null,jt.field=null,this.screen="mp",this.scanStarted=!1,!0):!1},async openToFriends(){if(!_r.can()){Bt("Welt \xF6ffnen geht in der PC- und der Handy-App.","#ff9c7a");return}let i=await _r.host(gr);if(!i.ok){Bt("Server-Fehler: "+i.error,"#ff6a5a");return}try{await ot.connect("ws://127.0.0.1:"+i.port,(jt.val.name||opts.mpName||"").trim()||"Host",!0)}catch(t){Bt("Server-Fehler: "+t.message,"#ff6a5a"),_r.stop();return}ot.ips=i.ips,ot.port=i.port,ot.say(null,"Welt ge\xF6ffnet! Freunde verbinden sich mit: "+(i.ips[0]||"deiner IP")+(i.port!==gr?":"+i.port:""),"#9ee07a"),Bt("Welt ist offen f\xFCr Freunde im Netzwerk.","#9ee07a"),Snd.play("lvl")},async joinGame(i){ds.stop();let t=(i||jt.val.addr||"").trim().replace(/^wss?:\/\//,""),e=(jt.val.name||"").trim()||"Specht";if(!t){this.mpErr="Bitte die Adresse des Hosts eingeben.";return}opts.mpName=e,i||(opts.mpAddr=t),saveOpts(),/:\d+$/.test(t)||(t+=":"+gr),this.mpErr=null,this.state="loading",this.loadPhase="wait",this.genMsg="Verbinde mit "+t,this.genP=.05;try{await ot.connect("ws://"+t,e,!1)}catch(n){this.state="menu",this.screen="mp",this.mpErr=n.message+(location.protocol==="https:"?" (im Browser \xFCber https nicht m\xF6glich - nutze die Desktop-App)":"");return}this.genMsg="Welt wird empfangen",this.genP=.2},receiveWorld(i){this.genMsg="Welt wird aufgebaut",this.genP=.5,setTimeout(()=>{try{z.deserialize(i.world,i.meta),this.fresh=!0,this.mpJoin=i,this.loadPhase="mesh",this.genMsg="Wald wird aufgebaut"}catch(t){console.error(t),ot.close(),this.state="menu",this.screen="mp",this.mpErr="Welt konnte nicht geladen werden."}},30)},leaveMP(){ot.isHost&&_r.stop(),ot.close()},startScan(){this.scanStarted=!0,_r.ips().then(i=>ds.start(i))},drawMPMenu(){this.scanStarted||this.startScan();let i=300,t=Math.min(VH-30,232),e=Math.round(VW/2-i/2),n=Math.round(Math.max(24,VH/2-t/2+12));Z.panel(e,n,i,t,"Mehrspieler"),text("Dein Name",e+12,n+14,et.dim,1,0),jt.draw(e+90,n+10,i-102,"name","Specht");let s=n+32;text("Offene Welten im WLAN",e+12,s,et.gold,1,0),ds.busy?text("suche... "+Math.round(ds.progress*100)+"%",e+i-12,s,et.dim,1,2):Z.btn(e+i-80,s-3,68,13,"Neu suchen")&&this.startScan(),s+=12;let r=s,a=ds.found.slice(0,4);if(a.length)for(let l of a){let c=(l.dedicated?"Server: "+l.name:(l.name||"Specht")+"s Welt")+"  \xB7  "+l.players+"/"+l.max+" Spieler"+(l.local?"  \xB7  dieses Ger\xE4t":"");Z.btn(e+12,s,i-24,15,c)&&this.joinGame(l.local?"127.0.0.1":l.host),s+=18}else{let l=ds.busy?"Noch nichts gefunden - die Suche l\xE4uft.":"Keine offene Welt gefunden. Der Host muss im selben WLAN sein und seine Welt ge\xF6ffnet haben.";wrapText(l,i-24).slice(0,2).forEach((c,h)=>text(c,e+12,s+3+h*9,et.dim,1,0))}if(s=r+Math.max(2,a.length)*18+4,Yn&&window.peckDesktop.serverStatus&&Z.btn(e+12,r+Math.max(2,a.length)*18+4,i-24,15,"Server erstellen (l\xE4uft dauerhaft)"))return ds.stop(),this.screen="server",this.srvAsked=!1,this.mpErr=null,!1;Yn&&window.peckDesktop.serverStatus&&(s+=20),text("Oder Adresse",e+12,s+4,et.dim,1,0),jt.draw(e+90,s,i-160,"addr","z. B. 192.168.0.20"),(Z.btn(e+i-64,s,52,13,"Beitreten")||jt.enter==="addr")&&(jt.enter=null,jt.field=null,this.joinGame()),s+=18,this.mpErr&&(wrapText(this.mpErr,i-24).slice(0,2).forEach((l,c)=>text(l,e+i/2,s+c*9,"#ff8a7a",1,1)),s+=20);let o=_r.can()?'Selbst eine Welt \xF6ffnen: Welt starten, Pause und "F\xFCr Freunde \xF6ffnen" w\xE4hlen. PC und Handy k\xF6nnen zusammen spielen.':"Selbst hosten geht in der PC- und der Handy-App. Hier kannst du beitreten.";return wrapText(o,i-24).slice(0,3).forEach((l,c)=>{s+c*9<n+t-26&&text(l,e+12,s+c*9,et.dim,1,0)}),Z.btn(e+i/2-50,n+t-20,100,14,"Zur\xFCck")||jt.esc?(jt.esc=null,jt.field=null,ds.stop(),this.scanStarted=!1,this.screen="main",!0):!1},drawChat(){if(!ot.on&&!ot.chat.length&&!Z.chatOpen)return;let i=performance.now(),t=Z.chatOpen,e=ot.chat.filter(s=>t||i-s.t<1e4).slice(-7),n=VH-56-(t?16:0);for(let s=e.length-1;s>=0;s--){let r=e[s],a=t?1:Math.min(1,(1e4-(i-r.t))/1500),o=(r.name?r.name+": ":"")+r.msg,l=Math.min(textW(o)+6,VW*.55);ctx.globalAlpha=a*.55,ctx.fillStyle="#120a06",ctx.fillRect(4,n-2,l,11),ctx.globalAlpha=a,text(o,7,n,r.col||et.ink,1,0),n-=11}ctx.globalAlpha=1,t&&jt.draw(4,VH-58,Math.min(260,VW*.5),"chat",ot.on?"Nachricht oder /befehl (Enter senden, Esc schlie\xDFen)":"/befehl eingeben, /help zeigt alle (Esc schlie\xDFen)");for(let s of ot.peers.values()){let r=s.P;if(!r||!r.model||!r.model.root.visible||Math.hypot(r.x-b.P.x,r.y-b.P.y,r.z-b.P.z)>48)continue;let o=Z.project(r.x,r.y+.95,r.z);if(!o)continue;let l=textW(s.name)+6;if(ctx.globalAlpha=.6,ctx.fillStyle="#120a06",ctx.fillRect(Math.round(o[0]-l/2),Math.round(o[1]-2),l,11),ctx.globalAlpha=1,text(s.name,Math.round(o[0]),Math.round(o[1]),"#ffe9c0",1,1),r.maxhp&&r.hp<r.maxhp){let h=Math.round(o[0]-13),u=Math.round(o[1]+10),f=Math.max(0,r.hp/r.maxhp);ctx.fillStyle="#120a06",ctx.fillRect(h-1,u-1,28,4),ctx.fillStyle=f>.5?"#7ad05a":f>.25?"#e8c040":"#e05040",ctx.fillRect(h,u,Math.round(26*f),2)}}ot.on&&text((ot.dedicated?"Server "+ot.server:ot.isHost?"Offen"+(ot.ips[0]?": "+ot.ips[0]:" im Netzwerk"):"Mehrspieler")+" \xB7 "+(ot.peers.size+1)+" Spieler",VW-8,122,"#9ee07a",1,2,"#000")},async save(i){if(ot.on&&ot.dedicated){b.P&&!b.P.dead&&(ot.send({t:"psave",d:this.playerData()}),i||(this.savedFlash=120));return}if(ot.on&&!ot.isHost){i||Bt("Im Mehrspieler speichert der Host die Welt.","#ffb070");return}let t=b.P;if(!t||t.dead)return;let e={v:1,world:z.serialize(),meta:z.metaOut(),time:b.time,day:b.day,mode:b.mode,cheats:!!b.cheats,bosses:b.bosses,won:b.won,winAck:b.winAck,playTime:b.playTime,kills:b.kills,stats:b.stats,quest:b.quest,P:{x:t.x,y:t.y,z:t.z,hp:Math.max(1,t.hp),maxhp:t.maxhp,food:t.food,inv:t.inv,beak:t.beak,armor:t.armor,wings:t.wings,spawn:t.spawn,sel:t.sel,yaw:t.yaw}},n=await zs.put("save",e);this.info={day:b.day,bosses:Object.values(b.bosses).reduce((s,r)=>s+r,0),time:Date.now(),quest:b.quest},await zs.put("info",this.info),this.hasSave=!0,n?this.savedFlash=120:i||Bt("Speichern fehlgeschlagen!","#ff6a5a")},sleep(i){let t=b.P;t.spawn=[i.x,i.y+1,i.z];let e=b.enemies.some(n=>n.type!=="goldbeetle"&&!n.passive&&Math.hypot(n.x-t.x,n.z-t.z)<14);if(ot.on&&!ot.isHost&&qn()){Bt(ot.dedicated?"Schlafh\xF6hle gew\xE4hlt. Auf dem Server l\xE4uft die Nacht f\xFCr alle weiter.":"Schlafh\xF6hle gew\xE4hlt. Die Nacht \xFCberspringen kann nur der Host.","#ffe08a");return}qn()&&!b.boss&&!e&&!b.sleepT?(b.sleepT=150,Snd.play("heal"),ce("slept")):qn()?(Bt(b.boss?"Du kannst nicht schlafen, solange ein Boss w\xFCtet.":"Feinde in der N\xE4he - an Schlaf ist nicht zu denken.","#ff9c7a"),Snd.play("fail")):(Bt("Schlafh\xF6hle gew\xE4hlt: Hier wachst du k\xFCnftig auf. Nachts kannst du hier schlafen.","#ffe08a"),Snd.play("heal"))},update(i){if(++this.tipT>480&&(this.tipT=0,this.tip=pick(df)),this.savedFlash>0&&this.savedFlash--,this.state==="loading"){this.loadingUpdate();return}if(this.state==="menu"){kp.Escape&&this.screen!=="main"&&(this.screen="main",jt.field=null);return}this.gameUpdate(i)},loadingUpdate(){if(this.loadPhase==="gen"&&this.gen){let i=performance.now();for(;performance.now()-i<30;){let t=this.gen.next();if(t.done){this.gen=null,this.loadPhase="mesh",this.genMsg="Wald wird aufgebaut";break}[this.genMsg,this.genP]=t.value}}else if(this.loadPhase==="mesh"){let i=this.fresh?z.spawn:[this.pendingP.x,0,this.pendingP.z];Lt.buildBudget=25,Lt.updateChunks(i[0],i[2]);let t=Lt.pendingNear(i[0],i[2]);this.genP=.9+t*.1,t>=1&&(Lt.buildBudget=6,this.startGame())}},gameUpdate(i){let t=b.P;if(Z.chatOpen){if(jt.enter==="chat"){let a=(jt.val.chat||"").trim();a.startsWith("/")?hh.run(a,{P:t,main:this,weather:()=>Ji,killPlayer:Zu}):a&&ot.on?ot.sendChat(a):a&&ot.say(ot.name||"Du",a,"#ffe08a"),Z.chatOpen=!1}else jt.esc==="chat"&&(Z.chatOpen=!1);Z.chatOpen||(jt.field=null,jt.enter=jt.esc=null,this.lock());for(let a in kp)kp[a]=!1}else if((kp.KeyT||kp.Enter||this.wantSlash)&&!Z.blocking()&&!this.paused&&!t.dead){Z.chatOpen=!0,jt.focus("chat"),jt.val.chat=this.wantSlash?"/":"",hh.hi=-1;for(let a in kp)kp[a]=!1;this.unlock()}if(this.wantSlash=!1,Z.chatOpen||(ga.input(keys,kp),kp.F1&&(this.hideHud=!this.hideHud),kp.F2&&(this.shotReq=!0),kp.F11&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{}))),kp.Escape&&(Prog.open?Prog.open=!1:Z.map?Z.map=!1:Z.shop?Z.shop=!1:Z.inv?Z.closeInventory(t):(this.paused=!this.paused,this.pauseScreen="main",this.paused||this.lock()),!this.paused&&!Z.blocking()?this.lock():this.unlock()),this.paused||b.winShown&&!b.winAck)return;if((kp.Tab||kp.KeyI)&&!Z.shop&&!Prog.open&&(Z.inv?(Z.closeInventory(t),this.lock()):(Z.inv=!0,this.unlock())),kp.KeyK&&!Z.shop&&!Z.inv&&!Z.map&&(Prog.open=!Prog.open,Snd.play("ui"),Prog.open?this.unlock():this.lock()),kp.KeyM&&!Z.shop&&!Prog.open&&(Z.map=!Z.map,Z.map?this.unlock():Z.blocking()||this.lock()),kp.KeyE&&!Z.inv&&!Z.map&&!Prog.open&&(Z.shop?(Z.shop=!1,this.lock()):di.near(t)&&(Z.shop=!0,this.unlock(),Snd.play("bird"),di.k.say=b.stats.traded?"Wieder da? Schau, was ich habe!":"Ein Specht! Lass uns handeln.",di.k.sayT=180)),Z.shop&&!di.near(t)&&(Z.shop=!1,this.lock()),Z.chest&&(z.get(Z.chest.x,Z.chest.y,Z.chest.z)!==Is||Math.hypot(Z.chest.x+.5-t.x,Z.chest.y+.5-t.y,Z.chest.z+.5-t.z)>7)&&(Z.closeInventory(t),Z.blocking()||this.lock()),pf.invOpen=Z.inv,b.sleepT>0){if(b.sleepT--,b.frame++,b.sleepT===75){b.time>.5&&(b.day++,ce("days")),b.time=.24,t.hp=t.maxhp;for(let a of b.enemies.slice())a.type!=="goldbeetle"&&!a.passive&&nn(a);Ji.target=0,this.save(!0)}b.sleepT===0&&Bi("Guten Morgen","Tag "+b.day+" - ausgeruht und geheilt","#ffe08a"),Ju(t,i),Po(t,i);return}b.frame++,b.playTime++,b.time+=1/(3600*12),b.time>=1&&(b.time-=1,b.day++,ce("days"),Bt("Tag "+b.day+" beginnt.","#ffe08a")),t.dead&&t.deadT>90&&(mouse.lp||kp.Space)&&(Qp(t),this.lock()),z.ready(Math.floor(t.x)>>4,Math.floor(t.z)>>4)||(z.ensure(t.x,t.z,1,1e9),z.solidAt(Math.floor(t.x),Math.floor(t.y),Math.floor(t.z))&&(t.y=z.topSolid(t.x,t.z)+1.02)),Jp(t,i,Z.blocking()||!this.locked(),pf),t.gliding?(this.glideRun=(this.glideRun||0)+1,Xp("glideMax",this.glideRun)):this.glideRun=0,t.y<20&&(b.stats.deep=1),t.y<10&&(b.stats.deep10=1);let e=qn();if(b.camYaw=lt.yaw,Prog.tick(),b.hitStop>0)b.hitStop--;else for(let a of b.enemies.slice())l0(a,i,t,e);if(x0(t,i),b.frame%30===0&&this.explore(t),b.frame%15===0&&this.soundscape(t,e),$p(t,i),b.frame%60===0){this.fires=[];let a=Math.floor(t.x),o=Math.floor(t.y),l=Math.floor(t.z);for(let c=-12;c<=12;c++)for(let h=-12;h<=12;h++)for(let u=-6;u<=6;u++)z.get(a+h,o+u,l+c)===Ls&&this.fires.push([a+h,o+u,l+c])}if(this.fires&&b.frame%5===0)for(let[a,o,l]of this.fires)z.get(a,o,l)===Ls&&re.add(a+.5+(Math.random()-.5)*.3,o+.7,l+.5+(Math.random()-.5)*.3,(Math.random()-.5)*.2,.8+Math.random()*.4,(Math.random()-.5)*.2,Math.random()<.25?"#ffb040":"#6a6460",.08+Math.random()*.06,70,{grav:0,drag:.99,glow:Math.random()<.25});b.boss&&b.boss.update(i,t),d0(i,t),u0(i,t),di.update(t,i,Z.shop),re.update(i);for(let a of b.texts)a.y+=a.vy*i,a.life--;b.texts=b.texts.filter(a=>a.life>0);for(let a of b.toasts)a.t--;b.toasts=b.toasts.filter(a=>a.t>0),b.title&&--b.title.t<=0&&(b.title=null);for(let a of Kn.pop)a.t--;Kn.pop=Kn.pop.filter(a=>a.t>0),h0(t,e),Ji.update(t),this.ambient(t,e),b.frame%20===0&&b0(t),b.frame%60===0&&Kn.check(),Ju(t,i),Po(t,i),ot.tick(t,i),ff.tick();let n=t.y<z.surfaceY(t.x,t.z)-10,s=z.biomeAt(t.x,t.z),r=b.boss&&b.boss.state!=="flee"?"boss":n?"cave":s===8?"glow":e?"night":D_[s]||"day";r!==this.trk?(++this.trkT>240||r==="boss"||this.trk==="boss"||!this.trk)&&(this.trk=r,this.trkT=0):this.trkT=0,Snd.setTrack(this.trk),++this.autosaveT>10800&&(this.autosaveT=0,this.save(!0))},explore(i){if(b.playTime<400||i.dead)return;let t=z.biomeAt(i.x,i.z);if(!Prog.S.found["b"+t]){this.bioT===t&&(Prog.discover("b"+t,un[t].n,25),Prog.event("find")),this.bioT=t;return}for(let e of z.structsNear(i.x,i.z,14))if(Math.abs(e.y-i.y)<30&&Prog.discover("s:"+e.type+":"+e.x+":"+e.z,Qc[e.type],60)){Prog.event("find"),ce("structs");break}},soundscape(i,t){let e=Math.floor(i.x),n=Math.floor(i.y),s=Math.floor(i.z),r=z.surfaceY(e,s)-i.y,a=clamp((r-5)/8,0,1)*(1-(z.light(e,n+1,s)>>4)/15),o=0;for(let c=0;c<16;c++){let h=c/16*6.283,u=3+c%3*4,f=Math.min(Ce,Math.max(3,n));z.get(Math.floor(e+Math.cos(h)*u),f,Math.floor(s+Math.sin(h)*u))===28&&o++}let l=b.enemies.reduce((c,h)=>c+(!h.passive&&h.dmg>0&&Math.hypot(h.x-i.x,h.y-i.y,h.z-i.z)<13?h.elite?.8:.34:0),0);Snd.env({wind:(1-a)*(.5+clamp((i.y-45)/30,0,.8)+(i.gliding?.5:0)+(i.diving?1.4:0)),rain:Ji.rain*(1-a),water:Math.min(1,o/6),cave:a,night:t,birds:!t&&Ji.rain<.3&&z.biomeAt(i.x,i.z)!==6,fight:Math.min(1,l)})},ambient(i,t){let e=z.biomeAt(i.x,i.z);if((e===8||e===6)&&i.y>z.surfaceY(i.x,i.z)-6)for(let n=0;n<(e===8?1:2);n++){if(Math.random()<.4)continue;let s=i.x+rnd(-13,13),r=i.z+rnd(-13,13),a=z.surfaceY(s,r)+(e===8?rnd(1,7):rnd(.1,.9));z.get(Math.floor(s),Math.floor(a),Math.floor(r))===AIR&&(e===8?re.add(s,a,r,rnd(-.2,.2),rnd(.05,.3),rnd(-.2,.2),Math.random()<.5?"#7af0e0":"#b8a0ff",.05,220,{grav:-.03,drag:.995,glow:!0}):re.add(s,a,r,2.4,.15,.9,"#e4d09a",.035,70,{grav:.1,drag:.999}))}for(let n=0;n<3;n++){let s=Math.floor(i.x+rnd(-14,14)),r=Math.floor(i.z+rnd(-14,14)),a=Math.floor(i.y+rnd(-2,12)),o=z.get(s,a,r);ei[o]===2&&z.get(s,a-1,r)===AIR&&Math.random()<.35&&re.add(s+Math.random(),a-.05,r+Math.random(),rnd(-.3,.3),0,rnd(-.3,.3),P_(o),.07,260,{grav:.35,drag:.995})}if(t&&Math.random()<.25){let n=i.x+rnd(-12,12),s=i.z+rnd(-12,12),r=z.topSolid(n,s)+rnd(1,3);Math.abs(r-i.y)<10&&z.get(Math.floor(n),Math.floor(r),Math.floor(s))===AIR&&re.add(n,r,s,rnd(-.3,.3),rnd(-.1,.2),rnd(-.3,.3),"#e8ff8a",.05,200,{grav:-.02,drag:.99,glow:!0})}},render(i){if(Lt.lite&&this.state==="game"&&!this.paused&&!Z.blocking()&&!this.shotReq&&!this.shotFlash&&(this.uiSkip=!this.uiSkip)){this.render3D(i);return}if(ctx.clearRect(0,0,VW,VH),ctx.imageSmoothingEnabled=!1,this.state==="game"){let e=b.P;this.render3D(i),this.drawGameUI(e),this.shotReq&&(this.shotReq=!1,_0(!this.hideHud),Snd.play("ui"),this.shotFlash=8),this.shotFlash>0&&(ctx.fillStyle="rgba(255,255,255,"+(this.shotFlash/10).toFixed(2)+")",ctx.fillRect(0,0,VW,VH),this.shotFlash--)}else Bo.update(Lt.camera,i)&&this.state==="menu"&&this.screen==="main"&&Math.random()<.3&&Snd.play("peckWood"),Lt.composer.render(),this.state==="menu"?this.drawMenu():this.drawLoading();this.savedFlash>0&&(ctx.globalAlpha=Math.min(1,this.savedFlash/30),text("Gespeichert",VW-8,VH-12,"#9ee07a",1,2),ctx.globalAlpha=1),(this.state!=="game"||this.paused||Z.blocking()||b.winShown&&!b.winAck||!this.locked())&&mouse.x>=0&&(Z.held&&Z.item(Z.held,Math.round(mouse.x)-4,Math.round(mouse.y)-4,18),ctx.drawImage(Z.cursor,Math.round(mouse.x),Math.round(mouse.y)))},render3D(i){let t=b.P;Lt.setTime(b.time,Ji.rain,Lt.camera.position),Lt.updateChunks(t.x,t.z),this.updateDamageOverlay(),ga.update3D(t),Lt.renderer.info.autoReset=!1,Lt.renderer.info.reset(),Lt.render(this.paused?0:i,Lt.camera.position)},updateDamageOverlay(){this.crack||(this.crack=new Se(new Fe(1.004,1.004,1.004),new Ai({color:0,transparent:!0,opacity:0,depthWrite:!1})),this.crackWire=new bs(new Zs(new Fe(1.01,1.01,1.01)),new ss({color:1707014,transparent:!0,opacity:.55})),Lt.scene.add(this.crack),Lt.scene.add(this.crackWire));let i=b.P.target;if(i&&i.kind==="block"&&!Z.blocking()&&!this.paused&&!this.hideHud){this.crackWire.visible=!0,this.crackWire.position.set(i.x+.5,i.y+.5,i.z+.5);let t=z.dmg.get(z.idx(i.x,i.y,i.z)),e=k_(i.id);t&&e?(this.crack.visible=!0,this.crack.position.copy(this.crackWire.position),this.crack.material.opacity=.12+.45*Math.min(1,t/e.hard)):this.crack.visible=!1}else this.crackWire.visible=!1,this.crack.visible=!1},drawGameUI(i){if(b.sleepT>0){let e=b.sleepT,n=e>75?(150-e)/40:e/50;Z.drawHUD(i),ctx.fillStyle=`rgba(8,8,20,${clamp(n,0,1).toFixed(2)})`,ctx.fillRect(0,0,VW,VH),e>40&&e<130&&(ctx.globalAlpha=clamp(Math.min(e-40,130-e)/20,0,1),text("Z z z",VW/2,VH/2-4-e%30/10,"#c9d4ff",2,1),ctx.globalAlpha=1);return}Lt.uniforms.uUnder.value&&(ctx.fillStyle="rgba(20,60,120,0.25)",ctx.fillRect(0,0,VW,VH));let t=this.hideHud&&!Z.blocking()&&!this.paused&&!i.dead;t||(Z.debug=ga.on,Z.drawHUD(i),this.drawAchPopups(),this.drawChat(),Z.blocking()||ga.draw(i,this)),!t&&!ga.on&&opts.fps3&&text((this.fps||"--")+" FPS"+(Lt.dynScale<1?" \xB7 "+Math.round(Lt.dynScale*100)+"%":""),6,VH-12,!this.fps||this.fps>=50?"#9fdc7a":this.fps>=30?"#ffd76a":"#ff7a6a",1,0),Z.shop&&!Z.inv&&(Z.drawShop(i),Z.drawTooltip(i)),Z.inv&&(Z.drawInventory(i,pf),Z.drawTooltip(i)),Z.map&&Z.drawMap(i),Prog.open&&Prog.draw(Z,et)&&(Prog.open=!1,this.lock()),!Z.blocking()&&!this.paused&&!this.locked()&&!i.dead&&(ctx.fillStyle="rgba(10,6,4,0.45)",ctx.fillRect(0,VH/2-14,VW,22),text("Klicke ins Spiel, um zu spielen",VW/2,VH/2-6,et.gold,1,1,"#000")),mf.draw(),b.winShown&&!b.winAck&&this.drawVictory(),this.paused&&this.drawPause()},drawAchPopups(){let i=112;for(let t of Kn.pop){let e=Math.min(1,t.t/30,(300-t.t)/15);ctx.globalAlpha=clamp(e,0,1);let n=150,s=VW-n-8;Z.panel(s,i,n,26),text("Erfolg!",s+8,i+6,et.gold,1,0),text(t.a.n,s+8,i+15,et.ink,1,0),ctx.globalAlpha=1,i+=32}},drawVictory(){ctx.fillStyle="rgba(10,6,4,0.65)",ctx.fillRect(0,0,VW,VH);let i=280,t=140,e=Math.round(VW/2-i/2),n=Math.round(VH/2-t/2);Z.panel(e,n,i,t,"Sieg!"),text("Der Himmel geh\xF6rt wieder den Spechten!",VW/2,n+16,et.gold,1,1),wrapText("Der Habichtk\xF6nig ist besiegt. Der Wald atmet auf, und \xFCberall h\xF6rst du das Trommeln deiner Artgenossen. Die Welt bleibt offen - spiel weiter, so lange du willst.",i-30).forEach((a,o)=>text(a,VW/2,n+34+o*10,et.ink,1,1));let r=Math.floor(b.playTime/3600);text("Spielzeit "+r+" Min. \xB7 "+b.kills+" Gegner \xB7 Tag "+b.day,VW/2,n+t-38,et.dim,1,1),Z.btn(VW/2-50,n+t-24,100,16,"Weiterspielen")&&(b.winAck=!0,this.lock())},drawPause(){if(ctx.fillStyle="rgba(10,6,4,0.55)",ctx.fillRect(0,0,VW,VH),this.pauseScreen==="controls"){this.drawControls()&&(this.pauseScreen="main");return}if(this.pauseScreen==="options"){this.drawOptions()&&(this.pauseScreen="main");return}if(this.pauseScreen==="packs"){this.drawPacks()&&(this.pauseScreen="main");return}if(this.pauseScreen==="ach"){this.drawAch()&&(this.pauseScreen="main");return}let i=[["Weiterspielen",()=>{this.paused=!1,this.lock()}],["Talente & Auftr\xE4ge",()=>{this.paused=!1,Prog.open=!0}],["Steuerung",()=>{this.pauseScreen="controls"}],["Optionen",()=>{this.pauseScreen="options"}],["Texturen & Shader",()=>{this.pauseScreen="packs"}],["Erfolge",()=>{this.pauseScreen="ach"}]];ot.on&&!ot.isHost?(ot.dedicated&&i.push(["Speichern",()=>this.save()]),i.push(["Welt verlassen",()=>this.toMenu()])):(_r.can()&&!ot.on&&i.push(["F\xFCr Freunde \xF6ffnen",()=>{this.openToFriends(),this.paused=!1,this.lock()}]),i.push(["Speichern",()=>this.save()],["Speichern & Men\xFC",async()=>{await this.save(),this.toMenu()}])),Yn&&i.push(["Spiel beenden",async()=>{await this.save(!0),ot.on&&await new Promise(a=>setTimeout(a,400)),window.peckDesktop.quit()}]);let t=Math.min(20,Math.floor((VH-50)/i.length)),e=150,n=i.length*t+24,s=Math.round(VW/2-e/2),r=Math.round(VH/2-n/2);if(Z.panel(s,r,e,n,"Pause"),i.forEach(([a,o],l)=>{Z.btn(s+12,r+12+l*t,e-24,t-4,a)&&o()}),ot.on&&ot.isHost){let a=(ot.ips.length?ot.ips.join(" / "):"keine Netzwerk-IP gefunden")+(ot.port!==gr?":"+ot.port:"");text("Freunde verbinden sich mit: "+a,VW/2,r+n+8,"#9ee07a",1,1,"#000"),text(ot.peers.size+1+" Spieler in der Welt",VW/2,r+n+18,et.ink,1,1,"#000")}},toMenu(){ot.on&&ot.dedicated&&this.save(!0),ot.on&&this.leaveMP(),Z.chatOpen=!1,jt.field=null,this.state="menu",this.screen="main",this.paused=!1,this.unlock();for(let i of b.enemies.slice())nn(i);b.boss&&b.boss.remove(),Lt.clearSections(),this.menuPass(),Snd.setTrack("menu")},drawControls(){let i=[["W A S D","Laufen (relativ zur Kamera)"],["Maus","Umschauen"],["Leertaste","Springen \xB7 in der Luft flattern \xB7 halten: gleiten"],["W am Stamm","Festkrallen, W/S klettern, A/D um den Stamm"],["Linksklick","Picken: Bl\xF6cke abbauen, angreifen"],["Rechtsklick","Block setzen \xB7 essen \xB7 benutzen \xB7 schlafen"],["Q / Mittelklick","Zunge: Larven, Harz, Beute greifen"],["F (am Stamm)","Trommelwirbel: Schockwelle"],["R","Ausweichrolle: kurz unverwundbar"],["C in der Luft","Sturzflug mit Aufprallwelle"],["K","Talente und Auftr\xE4ge"],["1-0 / Mausrad","Schnellleiste"],["Tab / I","Rucksack und Werkbank"],["E","Mit Kuno handeln"],["M","Karte"],["V / F5","Kameraperspektive wechseln"],["Shift + Mausrad","Kamera-Abstand"],["Esc","Pause"],["Strg / 2x W","Sprinten"],["T / Enter / /","Chat und Befehle (/help)"],["F1 \xB7 F2 \xB7 F3","Anzeige aus \xB7 Bildschirmfoto \xB7 Debug (F3+Q Hilfe)"],["F11","Vollbild"],["2x Leertaste","Kreativ: Fliegen (Leertaste hoch, Shift runter)"],["Gamepad","A springen, B rollen, RT picken, LT setzen, Y Zunge, RB trommeln"]],t=Math.min(11,Math.floor((VH-50)/i.length)),e=Math.min(440,VW-20),n=i.length*t+34,s=Math.round(VW/2-e/2),r=Math.round(VH/2-n/2);return Z.panel(s,r,e,n,"Steuerung"),i.forEach(([a,o],l)=>{text(a,s+12,r+12+l*t,et.gold,1,0),text(o,s+100,r+12+l*t,et.ink,1,0)}),Z.btn(s+e/2-40,r+n-22,80,15,"Zur\xFCck")||kp.Escape},drawPacks(){let i=Math.min(470,VW-12),t=Math.min(VH-16,262),e=Math.round(VW/2-i/2),n=Math.round(VH/2-t/2);this.state==="game"&&(ctx.fillStyle="rgba(10,6,4,0.25)",ctx.fillRect(0,0,VW,VH)),Z.panel(e,n,i,t,"Texturen & Shader");let s=this.packTab||"tex";Z.btn(e+10,n+8,110,14,"Texturpakete")&&(this.packTab="tex",this.packScroll=0),Z.btn(e+124,n+8,110,14,"Shader")&&(this.packTab="sh",this.packScroll=0),ctx.fillStyle="#ffd76a",ctx.fillRect(s==="tex"?e+10:e+124,n+23,110,2);let r=s==="tex"?ri.all():Vo,a=s==="tex"?ri.cur:yr.cur;text(r.length+(s==="tex"?" Pakete":" Shader")+" \xB7 Klick = sofort anwenden",e+i-10,n+12,et.dim,1,2);let o=22,l=n+30,c=n+t-26,h=Math.max(1,Math.floor((c-l)/o)),u=Math.max(0,r.length-h);Z.inRect(e,l,i,c-l)&&mouse.wheel&&(this.packScroll=clamp((this.packScroll||0)+Math.sign(mouse.wheel),0,u),mouse.wheel=0),this.packScroll=clamp(this.packScroll||0,0,u);let f=i-22;for(let p=0;p<h&&p+this.packScroll<r.length;p++){let v=r[p+this.packScroll],m=e+8,g=l+p*o,_=v.id===a,S=Z.inRect(m,g,f,o-2);ctx.fillStyle=_?"#5a3c22":S?"#3e2a1c":p%2?"rgba(0,0,0,0.14)":"rgba(0,0,0,0)",ctx.fillRect(m,g,f,o-2),_&&(ctx.fillStyle=et.gold,ctx.fillRect(m,g,2,o-2));let w=m+8;if(s==="tex")ctx.imageSmoothingEnabled=!1,ctx.drawImage(ri.preview(v.id),m+6,g+2,64,16),w=m+76;else{for(let C=0;C<3;C++)ctx.fillStyle=C<(v.cost||0)?v.cost>=3?"#ff8a6a":v.cost===2?"#ffd76a":"#9ee07a":"#2a1a10",ctx.fillRect(m+6+C*5,g+13,4,4);w=m+26}if(text(v.n,w,g+3,_?et.gold:et.ink,1,0),text(v.d,w,g+12,et.dim,1,0),v.custom&&Z.btn(m+f-18,g+3,14,14,"x"))return this.deleteTexPack(v.id),!1;S&&mouse.lp&&!_&&(Snd.play("ui"),s==="tex"?(ri.apply(v.id),zo(),opts.texpack=v.id):(yr.apply(v.id),opts.shaderpack=v.id),saveOpts())}if(r.length>h){let p=c-l-2,v=Math.max(8,p*h/r.length),m=l+(p-v)*this.packScroll/u;ctx.fillStyle="#2a1a10",ctx.fillRect(e+i-10,l,3,p),ctx.fillStyle=et.wood4,ctx.fillRect(e+i-10,Math.round(m),3,Math.round(v))}let d=n+t-20;return s==="tex"?(Z.btn(e+10,d,110,14,"Eigenes laden")&&this.importTexPack(),Z.btn(e+124,d,110,14,"Vorlage speichern")&&this.exportTexTemplate()):text("Punkte: Leistungsbedarf",e+12,d+4,et.dim,1,0),this.packMsg&&this.packMsg[2]>Date.now()&&text(this.packMsg[0],e+i/2,d-9,this.packMsg[1],1,1,"#000"),Z.btn(e+i-90,d,80,14,"Fertig")||kp.Escape},async importTexPack(){let i=document.createElement("input");i.type="file",i.accept="image/png,image/*",i.multiple=!0,i.onchange=async()=>{let t=[...i.files];if(!t.length)return;let e=l=>l.name.replace(/\.[^.]+$/,""),n=l=>new Promise(c=>{let h=new Image;h.onload=()=>c(h),h.onerror=()=>c(null),h.src=URL.createObjectURL(l)}),s=new Set(Ki),r={};if(t.length===1&&!s.has(e(t[0]))){let l=await n(t[0]);l&&(r=uf(l))}else for(let l of t){if(!s.has(e(l)))continue;let c=await n(l);c&&(r[e(l)]=C0(c))}let a=Object.keys(r).length;if(!a){this.packMsg=["Keine passenden Bilder gefunden (Vorlage oder Texturnamen benutzen)","#ff8a7a",Date.now()+5e3];return}let o={id:"custom_"+Date.now(),n:(t.length===1?e(t[0]):"Eigenes Paket "+(ri.custom.length+1)).slice(0,24),tex:r};ri.custom.push(o),await zs.put("texpacks",ri.custom),ri.apply(o.id),zo(),opts.texpack=o.id,saveOpts(),this.packMsg=['"'+o.n+'" geladen: '+a+" Texturen","#9ee07a",Date.now()+5e3]},i.click()},async deleteTexPack(i){ri.custom=ri.custom.filter(t=>t.id!==i),await zs.put("texpacks",ri.custom),ri.cur===i&&(ri.apply("standard"),zo(),opts.texpack="standard",saveOpts())},exportTexTemplate(){let i=hf().toDataURL("image/png"),t="Peckventure-Texturvorlage.png";if(Yn&&window.peckDesktop.saveShot)window.peckDesktop.saveShot(t,i).then(e=>{this.packMsg=[e&&e.ok?"Gespeichert in Bilder/Peckventure: "+t:"Speichern fehlgeschlagen",e&&e.ok?"#9ee07a":"#ff8a7a",Date.now()+6e3]});else{let e=document.createElement("a");e.href=i,e.download=t,document.body.appendChild(e),e.click(),e.remove(),this.packMsg=["Vorlage heruntergeladen: "+t,"#9ee07a",Date.now()+5e3]}},drawOptions(){let e=Math.round(VW/2-130),n=Math.round(VH/2-281/2);Z.panel(e,n,260,281,"Optionen");let s=n+14,r=d=>{text(d,e+12,s,et.ink,1,0)},a=[["Niedrig",{rd3:64,res3:.75,bloom3:!1,shadows3:!1,hd3:0}],["Mittel",{rd3:96,res3:1,bloom3:!0,shadows3:!1,hd3:1}],["Hoch",{rd3:128,res3:1,bloom3:!0,shadows3:!0,hd3:2}],["Ultra",{rd3:192,res3:1,bloom3:!0,shadows3:!0,hd3:2}]],o=a.findIndex(([,d])=>Object.keys(d).every(p=>(opts[p]===void 0?{rd3:96,res3:1,bloom3:!0,shadows3:!1,hd3:2}[p]:opts[p])===d[p]));r("Grafikstufe"),Z.btn(e+120,s-3,120,13,o<0?"Eigene":a[o][0])&&(Object.assign(opts,a[(o+1)%a.length][1]),Lt.dynScale=1,Lt.applyOpts(),Lt.setHD(opts.hd3)),s+=17;let l=["Pixel (schnell)","HD 64","HD 128 realistisch"];r("Texturen"),Z.btn(e+120,s-3,120,13,l[Lt.hd])&&(opts.hd3=(Lt.hd+1)%3,Lt.setHD(opts.hd3)),s+=17,r("Musik"),opts.music=Z.slider(e+120,s+2,120,opts.music,"mu"),s+=16,r("Effekte"),opts.sfx=Z.slider(e+120,s+2,120,opts.sfx,"sf"),s+=16,r("Mausempfindlichkeit"),opts.sens3=.3+Z.slider(e+120,s+2,120,((opts.sens3||1)-.3)/2.2,"se")*2.2,s+=16,r("Sichtfeld "+Math.round(opts.fov3||72));let c=55+Z.slider(e+120,s+2,120,((opts.fov3||72)-55)/45,"fv")*45;Math.abs(c-(opts.fov3||72))>.5&&(opts.fov3=c,Lt.camera.fov=c,Lt.camera.updateProjectionMatrix()),s+=18;let h=[64,96,128,160,192];if(r("Sichtweite"),Z.btn(e+120,s-3,120,13,(opts.rd3||96)+" Bl\xF6cke")){let d=h.indexOf(opts.rd3||96);opts.rd3=h[(d+1)%h.length],Lt.applyOpts()}s+=17;let u=[.6,.75,1];if(r("Aufl\xF6sung"),Z.btn(e+120,s-3,120,13,Math.round((opts.res3||1)*100)+" %")){let d=u.indexOf(opts.res3||1);opts.res3=u[(d+1)%u.length],Lt.applyOpts()}s+=17,r("Leuchten (Bloom)"),Z.btn(e+120,s-3,120,13,opts.bloom3===!1?"Aus":"An")&&(opts.bloom3=opts.bloom3===!1,Lt.applyOpts()),s+=17,r("Sonnenschatten"),Z.btn(e+120,s-3,120,13,opts.shadows3===!0?"An":"Aus")&&(opts.shadows3=opts.shadows3!==!0),s+=17,r("Auto-Aufl\xF6sung"),Z.btn(e+120,s-3,120,13,opts.auto3===!1?"Aus":"An")&&(opts.auto3=opts.auto3===!1,Lt.dynScale=1,Lt.applyScale()),s+=17,r("FPS anzeigen (F3)"),Z.btn(e+120,s-3,120,13,opts.fps3?"An":"Aus")&&(opts.fps3=!opts.fps3),s+=17,r("Bildschirmwackeln"),Z.btn(e+120,s-3,120,13,opts.shake===!1?"Aus":"An")&&(opts.shake=opts.shake===!1),s+=17,r("Maus Y umkehren"),Z.btn(e+120,s-3,120,13,opts.invY3?"An":"Aus")&&(opts.invY3=!opts.invY3),s+=17,Snd.applyVol&&Snd.applyVol();let f=Z.btn(e+260/2-40,n+281-20,80,14,"Zur\xFCck")||kp.Escape;return f&&saveOpts(),f},drawAch(){let i=VW>=420?2:1,t=Math.floor(Math.min(220,(VW-24)/i)),e=Math.ceil(xa.length/i),n=Math.min(22,Math.floor((VH-70)/e)),s=t*i+16,r=e*n+36,a=Math.round(VW/2-s/2),o=Math.round(VH/2-r/2);return Z.panel(a,o,s,r,"Erfolge "+Kn.count()+"/"+xa.length),xa.forEach((l,c)=>{let h=a+8+c%i*t,u=o+10+Math.floor(c/i)*n,f=Kn.got[l.id];ctx.fillStyle=f?"#ffd76a":"#3a2a1c",ctx.fillRect(h,u+2,7,7),text(l.n,h+11,u+1,f?et.gold:et.dim,1,0),n>=18&&text(l.d,h+11,u+10,f?et.ink:"#6a5a48",1,0,!1)}),Z.btn(a+s/2-40,o+r-20,80,14,"Zur\xFCck")||kp.Escape},makeLogo(){let i="PECKVENTURE",e=textW(i)*4+16,n=44,s=document.createElement("canvas");s.width=e,s.height=n;let r=s.getContext("2d");r.imageSmoothingEnabled=!1;let a=window.ctx;text(i,e/2,8,"#2a140a",4,1,!1,r);for(let[h,u]of[[-2,0],[2,0],[0,-2],[0,2],[2,2]])text(i,e/2+h,8+u,"#2a140a",4,1,!1,r);let[o,l]=[document.createElement("canvas"),null];text(i,e/2,8,"#ffd76a",4,1,!1,r),r.globalCompositeOperation="source-atop";let c=r.createLinearGradient(0,8,0,36);return c.addColorStop(0,"#fff0b0"),c.addColorStop(.5,"#ffb84a"),c.addColorStop(1,"#d8602a"),r.fillStyle=c,r.fillRect(0,8,e,28),r.globalCompositeOperation="source-over",s},drawMenu(){this.menuT++,this.logo||(this.logo=this.makeLogo()),ctx.fillStyle="rgba(20,10,6,0.18)",ctx.fillRect(0,0,VW,VH);let i=this.logo.width,t=Math.round(VW/2-i/2),e=Math.round(VH*.08+Math.sin(this.menuT*.03)*2);if(ctx.drawImage(this.logo,t,e),text("3D",t+i-6,e+this.logo.height-4,"#9ee07a",2,2,"#1a0c06"),text("Ein Specht-Abenteuer in drei Dimensionen",VW/2,e+this.logo.height+8,"#fff0d0",1,1,"#2a140a"),this.screen==="controls"){this.drawControls()&&(this.screen="main");return}if(this.screen==="options"){this.drawOptions()&&(this.screen="main");return}if(this.screen==="packs"){this.drawPacks()&&(this.screen="main");return}if(this.screen==="ach"){this.drawAch()&&(this.screen="main");return}if(this.screen==="mp"){this.drawMPMenu();return}if(this.screen==="server"){this.drawServerMenu();return}if(this.screen==="newworld"){let p=Math.round(VW/2-130),v=Math.round(VH/2-128/2);Z.panel(p,v,260,128,"Neue Welt");let m=this.newMode||"survival";if(text("Spielmodus",p+14,v+14,et.dim,1,0),Z.btn(p+80,v+10,80,15,"\xDCberleben")&&(this.newMode="survival"),Z.btn(p+166,v+10,80,15,"Kreativ")&&(this.newMode="creative"),ctx.fillStyle="#ffd76a",ctx.fillRect(m==="creative"?p+166:p+80,v+26,80,2),text(m==="creative"?"Unendlich Bl\xF6cke, fliegen, keine Gefahr":"Sammeln, bauen, Bosse besiegen",VW/2,v+34,et.ink,1,1),text("Seed",p+14,v+52,et.dim,1,0),jt.draw(p+80,v+48,166,"seed","leer = zuf\xE4llig"),this.hasSave&&text("Dein alter Spielstand wird \xFCberschrieben!",VW/2,v+72,"#ff9c7a",1,1),Z.btn(p+14,v+128-26,110,16,"Welt erschaffen")){let g=(jt.val.seed||"").trim(),_=0;g&&(_=/^-?\d+$/.test(g)?parseInt(g,10)|0:[...g].reduce((S,w)=>S*31+w.charCodeAt(0)|0,7),_||(_=1)),this.screen="main",jt.field=null,this.newMode=m,this.newWorld(_||void 0)}(Z.btn(p+260-104,v+128-26,90,16,"Abbrechen")||kp.Escape)&&(this.screen="main",jt.field=null);return}let n=[];this.hasSave&&n.push(["Weiterspielen","Tag "+this.info.day+" \xB7 Bosse "+this.info.bosses+"/4",()=>this.continueGame()]),n.push(["Neue Welt",null,()=>{this.screen="newworld",this.newMode="survival",jt.val.seed=""}]),n.push(["Mehrspieler",null,()=>{this.screen="mp",this.mpErr=null,this.scanStarted=!1}]),n.push(["Steuerung",null,()=>{this.screen="controls"}]),n.push(["Optionen",null,()=>{this.screen="options"}]),n.push(["Texturen & Shader",ri.get(ri.cur).n+" \xB7 "+yr.get(yr.cur).n,()=>{this.screen="packs"}]),n.push(["Erfolge",Kn.count()+"/"+xa.length,()=>{this.screen="ach"}]),Yn&&n.push(["Beenden",null,()=>window.peckDesktop.quit()]);let s=24,r=10,a=120,o=e+this.logo.height+22;o+n.length*(s+r)+4>VH-26&&(s=18,r=Math.max(2,Math.floor((VH-26-o-n.length*s-4)/n.length)));let l=n.length*(s+r),c=Math.round(Math.max(o,VH/2-l/2+20));c+l>VH-26&&(c=Math.round(o));let h=Math.round(VW*.08);n.forEach(([f,d,p],v)=>{let m=d?s+4:s;Z.sign(h,c,a,m,f,this.menuT*.2+v,d)&&p(),c+=m+r});let u=wrapText("Tipp: "+this.tip,Math.min(260,VW-40));u.forEach((f,d)=>text(f,VW/2,VH-18-(u.length-1-d)*9,"#fff0d0",1,1,"#2a140a")),text("v"+k0,VW-6,VH-10,"rgba(255,240,208,0.6)",1,2,!1)},drawLoading(){ctx.fillStyle="rgba(14,8,6,0.82)",ctx.fillRect(0,0,VW,VH);let i=Math.min(240,VW-40),t=Math.round(VW/2-i/2),e=Math.round(VH/2);text("Peckventure 3D",VW/2,e-40,et.gold,2,1,"#000"),text(this.genMsg+"...",VW/2,e-14,et.ink,1,1),ctx.fillStyle=et.wood0,ctx.fillRect(t-2,e-2,i+4,10),ctx.fillStyle="#2a1a10",ctx.fillRect(t,e,i,6),ctx.fillStyle=et.gold,ctx.fillRect(t,e,Math.round(i*this.genP),6),wrapText(this.tip,Math.min(260,VW-40)).forEach((s,r)=>text(s,VW/2,e+26+r*9,et.dim,1,1))}};function k_(i){return T[i]}var P0={};function P_(i){return P0[i]||(P0[i]=T[i].map||"#3f8a2e")}window.PeckDbg={R:Lt,cam:lt,look:Zi,UI:Z,NPC:di,Weather:Ji,spawnEnemy:En,makeElite:Oo,hurtEnemy:xr,trySummon:Qu,MP:ot,TextIn:jt,texCanvas:Lo,TEX_NAMES:Ki,TexPacks:ri,ShaderPacks:yr,SHADER_PACKS:Vo,makeTemplate:hf,sheetToTextures:uf};window.PeckMain=pi;window.PeckG=b;window.PeckWorld=z;window.PeckR=Lt;pi.boot();IT;BEAKS;ARMORS;WINGS;UPG;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
