(()=>{var Y0=Object.defineProperty;var Z0=(n,e)=>{for(var t in e)Y0(n,t,{get:e[t],enumerable:!0})};var up=0,Tu=1,dp=2;var sr=1,fp=2,ia=3,Ts=0,_n=1,li=2,rr=0,sa=1,Au=2,Ru=3,Cu=4,pp=5;var ar=100,mp=101,gp=102,xp=103,_p=104,vp=200,yp=201,Mp=202,Sp=203,Iu=204,Pu=205,bp=206,Ep=207,wp=208,Tp=209,Ap=210,Rp=211,Cp=212,Ip=213,Pp=214,Al=0,Rl=1,Cl=2,Vr=3,Il=4,Pl=5,Ll=6,Dl=7,Lu=0,Lp=1,Dp=2,On=0,Du=1,Nu=2,Uu=3,mo=4,Fu=5,Ou=6,ku=7;var Bu=300,or=301,ra=302,hc=303,uc=304,xs=1e3,Ci=1001,Nl=1002,dn=1003,Np=1004;var go=1005;var Pn=1006,dc=1007;var es=1008;var kn=1009,zu=1010,Hu=1011,aa=1012,fc=1013,yi=1014,ci=1015,Mi=1016,pc=1017,mc=1018,lr=1020,Gu=35902,Vu=35899,Wu=1021,Xu=1022,Si=1023,qi=1026,ts=1027,gc=1028,xc=1029,As=1030,_c=1031;var vc=1033,xo=33776,_o=33777,vo=33778,yo=33779,yc=35840,Mc=35841,Sc=35842,bc=35843,Ec=36196,wc=37492,Tc=37496,Ac=37488,Rc=37489,Mo=37490,Cc=37491,Ic=37808,Pc=37809,Lc=37810,Dc=37811,Nc=37812,Uc=37813,Fc=37814,Oc=37815,kc=37816,Bc=37817,zc=37818,Hc=37819,Gc=37820,Vc=37821,Wc=36492,Xc=36494,$c=36495,qc=36283,Yc=36284,So=36285,Zc=36286;var za=2300,Ul=2301,wl=2302,du=2303,fu=2400,pu=2401,mu=2402;var Up=3200;var Kc=0,Fp=1,ns="",Qt="srgb",Ha="srgb-linear",Ga="linear",Ct="srgb";var Tl=7680;var Op=519,kp=512,Bp=513,zp=514,$u=515,Hp=516,Gp=517,qu=518,Yu=519,Vp=35044;var Zu="300 es",ai=2e3,Wr=2001;function K0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function J0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Va(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wp(){let n=Va("canvas");return n.style.display="block",n}var Af={},Xr=null;function Ku(...n){let e="THREE."+n.shift();Xr?Xr("log",e,...n):console.log(e,...n)}function Xp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function We(...n){n=Xp(n);let e="THREE."+n.shift();if(Xr)Xr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ze(...n){n=Xp(n);let e="THREE."+n.shift();if(Xr)Xr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function js(...n){let e=n.join(" ");e in Af||(Af[e]=!0,We(...n))}function $p(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var qp={[Al]:Al,[Cl]:Ll,[Il]:Il,[Vr]:Pl,[Rl]:Rl,[Ll]:Cl,[Dl]:Dl,[Pl]:Vr},Ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rf=1234567,Fa=Math.PI/180,Qs=180/Math.PI;function cr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function lt(n,e,t){return Math.max(e,Math.min(t,n))}function Ju(n,e){return(n%e+e)%e}function j0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Q0(n,e,t){return n!==e?(t-n)/(e-n):0}function Oa(n,e,t){return(1-t)*n+t*e}function eg(n,e,t,i){return Oa(n,e,1-Math.exp(-t*i))}function tg(n,e=1){return e-Math.abs(Ju(n,e*2)-e)}function ng(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ig(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function sg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function rg(n,e){return n+Math.random()*(e-n)}function ag(n){return n*(.5-Math.random())}function og(n){n!==void 0&&(Rf=n);let e=Rf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lg(n){return n*Fa}function cg(n){return n*Qs}function hg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function ug(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ju(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function dg(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*h,o*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yp(n,e){if(e.constructor===Float32Array)return n;let t=Qu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Zp(n,e){if(e.constructor===Float32Array)return n;let t=Qu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var bo={DEG2RAD:Fa,RAD2DEG:Qs,generateUUID:cr,clamp:lt,euclideanModulo:Ju,mapLinear:j0,inverseLerp:Q0,lerp:Oa,damp:eg,pingpong:tg,smoothstep:ng,smootherstep:ig,randInt:sg,randFloat:rg,randFloatSpread:ag,seededRandom:og,degToRad:lg,radToDeg:cg,isPowerOfTwo:hg,ceilPowerOfTwo:ug,floorPowerOfTwo:ju,setQuaternionFromProperEuler:dg,normalize:Zp,denormalize:Yp},ue=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Un=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==g){let p=l*d+c*f+h*g+u*_;p<0&&(d=-d,f=-f,g=-g,_=-_,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),b=Math.sin(v);m=Math.sin(m*v)/b,o=Math.sin(o*v)/b,l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+_*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gh.copy(this).projectOnVector(e),this.sub(Gh)}reflect(e){return this.sub(Gh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gh=new I,Cf=new Un,je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=s[0],p=s[3],m=s[6],v=s[1],b=s[4],y=s[7],T=s[2],w=s[5],x=s[8];return r[0]=a*_+o*v+l*T,r[3]=a*p+o*b+l*w,r[6]=a*m+o*y+l*x,r[1]=c*_+h*v+u*T,r[4]=c*p+h*b+u*w,r[7]=c*m+h*y+u*x,r[2]=d*_+f*v+g*T,r[5]=d*p+f*b+g*w,r[8]=d*m+f*y+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=t*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return js("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vh.makeScale(e,t)),this}rotate(e){return js("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vh.makeRotation(-e)),this}translate(e,t){return js("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vh=new je,If=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pf=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fg(){let n={enabled:!0,workingColorSpace:Ha,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ct&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ct&&(s.r=Gr(s.r),s.g=Gr(s.g),s.b=Gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?Ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ha]:{primaries:e,whitePoint:i,transfer:Ga,toXYZ:If,fromXYZ:Pf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:i,transfer:Ct,toXYZ:If,fromXYZ:Pf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),n}var vt=fg();function $i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Rr,Fl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Rr===void 0&&(Rr=Va("canvas")),Rr.width=e.width,Rr.height=e.height;let s=Rr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Rr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Va("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$i(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor($i(t[i]/255)*255):t[i]=$i(t[i]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pg=0,$r=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wh(s[a].image)):r.push(Wh(s[a]))}else r=Wh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Wh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var mg=0,Xh=new I,Ln=class n extends Ii{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ci,s=Ci,r=Pn,a=es,o=Si,l=kn,c=n.DEFAULT_ANISOTROPY,h=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=cr(),this.name="",this.source=new $r(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xh).x}get height(){return this.source.getSize(Xh).y}get depth(){return this.source.getSize(Xh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xs:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case Nl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xs:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case Nl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=Bu;Ln.DEFAULT_ANISOTROPY=1;var Ht=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(f+1)/2,T=(m+1)/2,w=(h+d)/4,x=(u+_)/4,E=(g+p)/4;return b>y&&b>T?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=w/i,r=x/i):y>T?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=w/s,r=E/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=x/r,s=E/r),this.set(i,s,r,t),this}let v=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ol=class extends Ii{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ln({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new $r(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Ol{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Wa=class extends Ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var kl=class extends Ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var yt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,h,u,d,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,f,g,_,p)}set(e,t,i,s,r,a,o,l,c,h,u,d,f,g,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Cr.setFromMatrixColumn(e,0).length(),r=1/Cr.setFromMatrixColumn(e,1).length(),a=1/Cr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gg,e,xg)}lookAt(e,t,i){let s=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),us.crossVectors(i,Wn),us.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),us.crossVectors(i,Wn)),us.normalize(),el.crossVectors(Wn,us),s[0]=us.x,s[4]=el.x,s[8]=Wn.x,s[1]=us.y,s[5]=el.y,s[9]=Wn.y,s[2]=us.z,s[6]=el.z,s[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],p=i[10],m=i[14],v=i[3],b=i[7],y=i[11],T=i[15],w=s[0],x=s[4],E=s[8],L=s[12],R=s[1],U=s[5],O=s[9],W=s[13],P=s[2],H=s[6],q=s[10],G=s[14],se=s[3],X=s[7],ee=s[11],ne=s[15];return r[0]=a*w+o*R+l*P+c*se,r[4]=a*x+o*U+l*H+c*X,r[8]=a*E+o*O+l*q+c*ee,r[12]=a*L+o*W+l*G+c*ne,r[1]=h*w+u*R+d*P+f*se,r[5]=h*x+u*U+d*H+f*X,r[9]=h*E+u*O+d*q+f*ee,r[13]=h*L+u*W+d*G+f*ne,r[2]=g*w+_*R+p*P+m*se,r[6]=g*x+_*U+p*H+m*X,r[10]=g*E+_*O+p*q+m*ee,r[14]=g*L+_*W+p*G+m*ne,r[3]=v*w+b*R+y*P+T*se,r[7]=v*x+b*U+y*H+T*X,r[11]=v*E+b*O+y*q+T*ee,r[15]=v*L+b*W+y*G+T*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],p=e[11],m=e[15],v=l*f-c*d,b=o*f-c*u,y=o*d-l*u,T=a*f-c*h,w=a*d-l*h,x=a*u-o*h;return t*(_*v-p*b+m*y)-i*(g*v-p*T+m*w)+s*(g*b-_*T+m*x)-r*(g*y-_*w+p*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],p=e[14],m=e[15],v=t*o-i*a,b=t*l-s*a,y=t*c-r*a,T=i*l-s*o,w=i*c-r*o,x=s*c-r*l,E=h*_-u*g,L=h*p-d*g,R=h*m-f*g,U=u*p-d*_,O=u*m-f*_,W=d*m-f*p,P=v*W-b*O+y*U+T*R-w*L+x*E;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/P;return e[0]=(o*W-l*O+c*U)*H,e[1]=(s*O-i*W-r*U)*H,e[2]=(_*x-p*w+m*T)*H,e[3]=(d*w-u*x-f*T)*H,e[4]=(l*R-a*W-c*L)*H,e[5]=(t*W-s*R+r*L)*H,e[6]=(p*y-g*x-m*b)*H,e[7]=(h*x-d*y+f*b)*H,e[8]=(a*O-o*R+c*E)*H,e[9]=(i*R-t*O-r*E)*H,e[10]=(g*w-_*y+m*v)*H,e[11]=(u*y-h*w-f*v)*H,e[12]=(o*L-a*U-l*E)*H,e[13]=(t*U-i*L+s*E)*H,e[14]=(_*b-g*T-p*v)*H,e[15]=(h*T-u*b+d*v)*H,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,_=a*h,p=a*u,m=o*u,v=l*c,b=l*h,y=l*u,T=i.x,w=i.y,x=i.z;return s[0]=(1-(_+m))*T,s[1]=(f+y)*T,s[2]=(g-b)*T,s[3]=0,s[4]=(f-y)*w,s[5]=(1-(d+m))*w,s[6]=(p+v)*w,s[7]=0,s[8]=(g+b)*x,s[9]=(p-v)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Cr.set(s[0],s[1],s[2]).length(),o=Cr.set(s[4],s[5],s[6]).length(),l=Cr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),mi.copy(this);let c=1/a,h=1/o,u=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=u,mi.elements[9]*=u,mi.elements[10]*=u,t.setFromRotationMatrix(mi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=ai,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===ai)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Wr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ai,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===ai)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Wr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Cr=new I,mi=new yt,gg=new I(0,0,0),xg=new I(1,1,1),us=new I,el=new I,Wn=new I,Lf=new yt,Df=new Un,qn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Lf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Df.setFromEuler(this),this.setFromQuaternion(Df,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_g=0,Nf=new I,Ir=new Un,Hi=new yt,tl=new I,Ra=new I,vg=new I,yg=new Un,Uf=new I(1,0,0),Ff=new I(0,1,0),Of=new I(0,0,1),kf={type:"added"},Mg={type:"removed"},Pr={type:"childadded",child:null},$h={type:"childremoved",child:null},sn=class n extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new qn,i=new Un,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new je}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.premultiply(Ir),this}rotateX(e){return this.rotateOnAxis(Uf,e)}rotateY(e){return this.rotateOnAxis(Ff,e)}rotateZ(e){return this.rotateOnAxis(Of,e)}translateOnAxis(e,t){return Nf.copy(e).applyQuaternion(this.quaternion),this.position.add(Nf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Uf,e)}translateY(e){return this.translateOnAxis(Ff,e)}translateZ(e){return this.translateOnAxis(Of,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?tl.copy(e):tl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Ra,tl,this.up):Hi.lookAt(tl,Ra,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),Ir.setFromRotationMatrix(Hi),this.quaternion.premultiply(Ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kf),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mg),$h.child=e,this.dispatchEvent($h),$h.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kf),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,e,vg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,yg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};sn.DEFAULT_UP=new I(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tt=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sg={type:"move"},Yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,i),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new tt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},nl={h:0,s:0,l:0};function qh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,vt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=vt.workingColorSpace){if(e=Ju(e,1),t=lt(t,0,1),i=lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=qh(a,r,e+1/3),this.g=qh(a,r,e),this.b=qh(a,r,e-1/3)}return vt.colorSpaceToWorking(this,s),this}setStyle(e,t=Qt){function i(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let i=Kp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=Gr(e.r),this.g=Gr(e.g),this.b=Gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return vt.workingToColorSpace(wn.copy(this),e),Math.round(lt(wn.r*255,0,255))*65536+Math.round(lt(wn.g*255,0,255))*256+Math.round(lt(wn.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(wn.copy(this),t);let i=wn.r,s=wn.g,r=wn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=Qt){vt.workingToColorSpace(wn.copy(this),e);let t=wn.r,i=wn.g,s=wn.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ds),this.setHSL(ds.h+e,ds.s+t,ds.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ds),e.getHSL(nl);let i=Oa(ds.h,nl.h,t),s=Oa(ds.s,nl.s,t),r=Oa(ds.l,nl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new Je;Je.NAMES=Kp;var Xa=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Je(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_i=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gi=new I,Gi=new I,Yh=new I,Vi=new I,Lr=new I,Dr=new I,Bf=new I,Zh=new I,Kh=new I,Jh=new I,jh=new Ht,Qh=new Ht,eu=new Ht,gs=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),gi.subVectors(e,t),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){gi.subVectors(s,t),Gi.subVectors(i,t),Yh.subVectors(e,t);let a=gi.dot(gi),o=gi.dot(Gi),l=gi.dot(Yh),c=Gi.dot(Gi),h=Gi.dot(Yh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vi.x),l.addScaledVector(a,Vi.y),l.addScaledVector(o,Vi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return jh.setScalar(0),Qh.setScalar(0),eu.setScalar(0),jh.fromBufferAttribute(e,t),Qh.fromBufferAttribute(e,i),eu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(jh,r.x),a.addScaledVector(Qh,r.y),a.addScaledVector(eu,r.z),a}static isFrontFacing(e,t,i,s){return gi.subVectors(i,t),Gi.subVectors(e,t),gi.cross(Gi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),gi.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Lr.subVectors(s,i),Dr.subVectors(r,i),Zh.subVectors(e,i);let l=Lr.dot(Zh),c=Dr.dot(Zh);if(l<=0&&c<=0)return t.copy(i);Kh.subVectors(e,s);let h=Lr.dot(Kh),u=Dr.dot(Kh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Lr,a);Jh.subVectors(e,r);let f=Lr.dot(Jh),g=Dr.dot(Jh);if(g>=0&&f<=g)return t.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Dr,o);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Bf.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Bf,o);let m=1/(p+_+d);return a=_*m,o=d*m,t.copy(i).addScaledVector(Lr,a).addScaledVector(Dr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xi):xi.fromBufferAttribute(r,a),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),il.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),il.copy(i.boundingBox)),il.applyMatrix4(e.matrixWorld),this.union(il)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ca),sl.subVectors(this.max,Ca),Nr.subVectors(e.a,Ca),Ur.subVectors(e.b,Ca),Fr.subVectors(e.c,Ca),fs.subVectors(Ur,Nr),ps.subVectors(Fr,Ur),qs.subVectors(Nr,Fr);let t=[0,-fs.z,fs.y,0,-ps.z,ps.y,0,-qs.z,qs.y,fs.z,0,-fs.x,ps.z,0,-ps.x,qs.z,0,-qs.x,-fs.y,fs.x,0,-ps.y,ps.x,0,-qs.y,qs.x,0];return!tu(t,Nr,Ur,Fr,sl)||(t=[1,0,0,0,1,0,0,0,1],!tu(t,Nr,Ur,Fr,sl))?!1:(rl.crossVectors(fs,ps),t=[rl.x,rl.y,rl.z],tu(t,Nr,Ur,Fr,sl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wi=[new I,new I,new I,new I,new I,new I,new I,new I],xi=new I,il=new Fn,Nr=new I,Ur=new I,Fr=new I,fs=new I,ps=new I,qs=new I,Ca=new I,sl=new I,rl=new I,Ys=new I;function tu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ys.fromArray(n,r);let o=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),l=e.dot(Ys),c=t.dot(Ys),h=i.dot(Ys);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var jt=new I,al=new ue,bg=0,In=class extends Ii{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Vp,this.updateRanges=[],this.gpuType=ci,this.version=0,this._normalizationScale=e!==void 0?Qu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)al.fromBufferAttribute(this,t),al.applyMatrix3(e),this.setXY(t,al.x,al.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zp(e,this.array)}};var $a=class extends In{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var qa=class extends In{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Mt=class extends In{constructor(e,t,i){super(new Float32Array(e),t,i)}},Eg=new Fn,Ia=new I,nu=new I,Yi=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Eg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ia.subVectors(e,this.center);let t=Ia.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ia,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ia.copy(e.center).add(nu)),this.expandByPoint(Ia.copy(e.center).sub(nu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wg=0,ri=new yt,iu=new sn,Or=new I,Xn=new Fn,Pa=new Fn,un=new I,rn=class n extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(K0(e)?qa:$a)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,i){return ri.makeTranslation(e,t,i),this.applyMatrix4(ri),this}scale(e,t,i){return ri.makeScale(e,t,i),this.applyMatrix4(ri),this}lookAt(e){return iu.lookAt(e),iu.updateMatrix(),this.applyMatrix4(iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Pa.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(Xn.min,Pa.min),Xn.expandByPoint(un),un.addVectors(Xn.max,Pa.max),Xn.expandByPoint(un)):(Xn.expandByPoint(Pa.min),Xn.expandByPoint(Pa.max))}Xn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)un.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(un));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)un.fromBufferAttribute(o,c),l&&(Or.fromBufferAttribute(e,c),un.add(Or)),s=Math.max(s,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new In(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new I,l[L]=new I;let h=new I,u=new I,d=new I,f=new ue,g=new ue,_=new ue,p=new I,m=new I;function v(L,R,U){c[L]=c[R]=c[U]=1,h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,U),f.fromBufferAttribute(r,L),g.fromBufferAttribute(r,R),_.fromBufferAttribute(r,U),u.sub(h),d.sub(h),g.sub(f),_.sub(f);let O=1/(g.x*_.y-_.x*g.y);isFinite(O)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(O),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(O),o[L].add(p),o[R].add(p),o[U].add(p),l[L].add(m),l[R].add(m),l[U].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let L=0,R=b.length;L<R;++L){let U=b[L],O=U.start,W=U.count;for(let P=O,H=O+W;P<H;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let y=new I,T=new I,w=new I,x=new I;function E(L){w.fromBufferAttribute(s,L),x.copy(w);let R=o[L];y.copy(R),y.sub(w.multiplyScalar(w.dot(R))).normalize(),T.crossVectors(x,R);let O=T.dot(l[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,O)}for(let L=0,R=i.count;L<R;++L)c[L]&&E(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new In(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new In(d,h,u)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var su=new I,Tg=new I,Ag=new je,$n=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=su.subVectors(i,t).cross(Tg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(su),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Ag.getNormalMatrix(e),s=this.coplanarPoint(su).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Rg=0,Zi=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=sa,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Iu,this.blendDst=Pu,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Op,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tl,this.stencilZFail=Tl,this.stencilZPass=Tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new $n().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ue().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Xi=new I,ru=new I,ol=new I,ll=new I,Zr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ru.copy(e).add(t).multiplyScalar(.5),ol.copy(t).sub(e).normalize(),ll.copy(this.origin).sub(ru);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ol),o=ll.dot(this.direction),l=-ll.dot(ol),c=ll.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ru).addScaledVector(ol,d),f}intersectSphere(e,t){if(e.radius<0)return null;Xi.subVectors(e.center,this.origin);let i=Xi.dot(this.direction),s=Xi.dot(Xi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,_=t.y-a.y,p=t.z-a.z,m=i.x-a.x,v=i.y-a.y,b=i.z-a.z,y=Math.abs(l),T=Math.abs(c),w=Math.abs(h),x,E,L,R,U,O,W,P,H,q,G,se;if(y>=T&&y>=w?(L=l,O=u,H=g,se=m,l>=0?(x=c,E=h,R=d,U=f,W=_,P=p,q=v,G=b):(x=h,E=c,R=f,U=d,W=p,P=_,q=b,G=v)):T>=w?(L=c,O=d,H=_,se=v,c>=0?(x=h,E=l,R=f,U=u,W=p,P=g,q=b,G=m):(x=l,E=h,R=u,U=f,W=g,P=p,q=m,G=b)):(L=h,O=f,H=p,se=b,h>=0?(x=l,E=c,R=u,U=d,W=g,P=_,q=m,G=v):(x=c,E=l,R=d,U=u,W=_,P=g,q=v,G=m)),L===0)return null;let X=x/L,ee=E/L,ne=1/L,Ce=R-X*O,$e=U-ee*O,Z=W-X*H,ye=P-ee*H,Ie=q-X*se,He=G-ee*se,Se=Ie*ye-He*Z,Ge=Ce*He-$e*Ie,kt=Z*$e-ye*Ce;if(s){if(Se<0||Ge<0||kt<0)return null}else if((Se<0||Ge<0||kt<0)&&(Se>0||Ge>0||kt>0))return null;let Ye=Se+Ge+kt;if(Ye===0)return null;let ot=ne*(Se*O+Ge*H+kt*se);return(Ye>0?ot<0:ot>0)?null:this.at(ot/Ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_s=class extends Zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},zf=new yt,Zs=new Zr,cl=new Yi,Hf=new I,hl=new I,ul=new I,dl=new I,au=new I,fl=new I,Gf=new I,pl=new I,en=class extends sn{constructor(e=new rn,t=new _s){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){fl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(au.fromBufferAttribute(u,e),a?fl.addScaledVector(au,h):fl.addScaledVector(au.sub(t),h))}t.add(fl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),cl.copy(i.boundingSphere),cl.applyMatrix4(r),Zs.copy(e.ray).recast(e.near),!(cl.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(cl,Hf)===null||Zs.origin.distanceToSquared(Hf)>(e.far-e.near)**2))&&(zf.copy(r).invert(),Zs.copy(e.ray).applyMatrix4(zf),!(i.boundingBox!==null&&Zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Zs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),b=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,T=b;y<T;y+=3){let w=o.getX(y),x=o.getX(y+1),E=o.getX(y+2);s=ml(this,m,e,i,c,h,u,w,x,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let v=o.getX(p),b=o.getX(p+1),y=o.getX(p+2);s=ml(this,a,e,i,c,h,u,v,b,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),b=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,T=b;y<T;y+=3){let w=y,x=y+1,E=y+2;s=ml(this,m,e,i,c,h,u,w,x,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let v=p,b=p+1,y=p+2;s=ml(this,a,e,i,c,h,u,v,b,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Cg(n,e,t,i,s,r,a,o){let l;if(e.side===_n?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ts,o),l===null)return null;pl.copy(o),pl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(pl);return c<t.near||c>t.far?null:{distance:c,point:pl.clone(),object:n}}function ml(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,hl),n.getVertexPosition(l,ul),n.getVertexPosition(c,dl);let h=Cg(n,e,t,i,hl,ul,dl,Gf);if(h){let u=new I;gs.getBarycoord(Gf,hl,ul,dl,u),s&&(h.uv=gs.getInterpolatedAttribute(s,o,l,c,u,new ue)),r&&(h.uv1=gs.getInterpolatedAttribute(r,o,l,c,u,new ue)),a&&(h.normal=gs.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};gs.getNormal(hl,ul,dl,d.normal),h.face=d,h.barycoord=u}return h}var Ya=class extends Ln{constructor(e=null,t=1,i=1,s,r,a,o,l,c=dn,h=dn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kr=class extends In{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},kr=new yt,Vf=new yt,gl=[],Wf=new Fn,Ig=new yt,La=new en,Da=new Yi,vs=class extends en{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ig)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,kr),Wf.copy(e.boundingBox).applyMatrix4(kr),this.boundingBox.union(Wf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,kr),Da.copy(e.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(Da)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Da.copy(this.boundingSphere),Da.applyMatrix4(i),e.ray.intersectsSphere(Da)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,kr),Vf.multiplyMatrices(i,kr),La.matrixWorld=Vf,La.raycast(e,gl);for(let a=0,o=gl.length;a<o;a++){let l=gl[a];l.instanceId=r,l.object=this,t.push(l)}gl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ya(new Float32Array(s*this.count),s,this.count,gc,ci));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ks=new Yi,Pg=new ue(.5,.5),xl=new I,ys=class{constructor(e=new $n,t=new $n,i=new $n,s=new $n,r=new $n,a=new $n){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ai,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],p=r[10],m=r[11],v=r[12],b=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-a,f-h,m-g,T-v).normalize(),s[1].setComponents(c+a,f+h,m+g,T+v).normalize(),s[2].setComponents(c+o,f+u,m+_,T+b).normalize(),s[3].setComponents(c-o,f-u,m-_,T-b).normalize(),i)s[4].setComponents(l,d,p,y).normalize(),s[5].setComponents(c-l,f-d,m-p,T-y).normalize();else if(s[4].setComponents(c-l,f-d,m-p,T-y).normalize(),t===ai)s[5].setComponents(c+l,f+d,m+p,T+y).normalize();else if(t===Wr)s[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(e){Ks.center.set(0,0,0);let t=Pg.distanceTo(e.center);return Ks.radius=.7071067811865476+t,Ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(xl.x=s.normal.x>0?e.max.x:e.min.x,xl.y=s.normal.y>0?e.max.y:e.min.y,xl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xf=new yt,Bl=class n{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Xf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ys),i[s].setFromProjectionMatrix(Xf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ys),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Jr=class extends Zi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},zl=new I,Hl=new I,$f=new yt,Na=new Zr,_l=new Yi,ou=new I,qf=new I,Gl=class extends sn{constructor(e=new rn,t=new Jr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)zl.fromBufferAttribute(t,s-1),Hl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=zl.distanceTo(Hl);e.setAttribute("lineDistance",new Mt(i,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_l.copy(i.boundingSphere),_l.applyMatrix4(s),_l.radius+=r,e.ray.intersectsSphere(_l)===!1)return;$f.copy(s).invert(),Na.copy(e.ray).applyMatrix4($f);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,p=g-1;_<p;_+=c){let m=h.getX(_),v=h.getX(_+1),b=vl(this,e,Na,l,m,v,_);b&&t.push(b)}if(this.isLineLoop){let _=h.getX(g-1),p=h.getX(f),m=vl(this,e,Na,l,_,p,g-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=f,p=g-1;_<p;_+=c){let m=vl(this,e,Na,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=vl(this,e,Na,l,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function vl(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(zl.fromBufferAttribute(o,s),Hl.fromBufferAttribute(o,r),t.distanceSqToSegment(zl,Hl,ou,qf)>i)return;ou.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ou);if(!(c<e.near||c>e.far))return{distance:c,point:qf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Yf=new I,Zf=new I,Za=class extends Gl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Yf.fromBufferAttribute(t,s),Zf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Yf.distanceTo(Zf);e.setAttribute("lineDistance",new Mt(i,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ka=class extends Ln{constructor(e=[],t=or,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ja=class extends Ln{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ki=class extends Ln{constructor(e,t,i=yi,s,r,a,o=dn,l=dn,c,h=qi,u=1){if(h!==qi&&h!==ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $r(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ja=class extends Ki{constructor(e,t=yi,i=or,s,r,a=dn,o=dn,l,c=qi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qa=class extends Ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zt=class n extends rn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(u,2));function g(_,p,m,v,b,y,T,w,x,E,L){let R=y/x,U=T/E,O=y/2,W=T/2,P=w/2,H=x+1,q=E+1,G=0,se=0,X=new I;for(let ee=0;ee<q;ee++){let ne=ee*U-W;for(let Ce=0;Ce<H;Ce++){let $e=Ce*R-O;X[_]=$e*v,X[p]=ne*b,X[m]=P,c.push(X.x,X.y,X.z),X[_]=0,X[p]=0,X[m]=w>0?1:-1,h.push(X.x,X.y,X.z),u.push(Ce/x),u.push(1-ee/E),G+=1}}for(let ee=0;ee<E;ee++)for(let ne=0;ne<x;ne++){let Ce=d+ne+H*ee,$e=d+ne+H*(ee+1),Z=d+(ne+1)+H*(ee+1),ye=d+(ne+1)+H*ee;l.push(Ce,$e,ye),l.push($e,Z,ye),se+=6}o.addGroup(f,se,L),f+=se,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},jr=class n extends rn{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,g=i*2+r,_=s+1,p=new I,m=new I;for(let v=0;v<=g;v++){let b=0,y=0,T=0,w=0;if(v<=i){let L=v/i,R=L*Math.PI/2;y=-h-e*Math.cos(R),T=e*Math.sin(R),w=-e*Math.cos(R),b=L*u}else if(v<=i+r){let L=(v-i)/r;y=-h+L*t,T=e,w=0,b=u+L*d}else{let L=(v-i-r)/i,R=L*Math.PI/2;y=h+e*Math.sin(R),T=e*Math.cos(R),w=e*Math.sin(R),b=u+d+L*u}let x=Math.max(0,Math.min(1,b/f)),E=0;v===0?E=.5/s:v===g&&(E=-.5/s);for(let L=0;L<=s;L++){let R=L/s,U=R*Math.PI*2,O=Math.sin(U),W=Math.cos(U);m.x=-T*W,m.y=y,m.z=T*O,o.push(m.x,m.y,m.z),p.set(-T*W,w,T*O),p.normalize(),l.push(p.x,p.y,p.z),c.push(R+E,x)}if(v>0){let L=(v-1)*_;for(let R=0;R<s;R++){let U=L+R,O=L+R+1,W=v*_+R,P=v*_+R+1;a.push(U,O,W),a.push(O,P,W)}}}this.setIndex(a),this.setAttribute("position",new Mt(o,3)),this.setAttribute("normal",new Mt(l,3)),this.setAttribute("uv",new Mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Nt=class n extends rn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],p=i/2,m=0;v(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Mt(u,3)),this.setAttribute("normal",new Mt(d,3)),this.setAttribute("uv",new Mt(f,2));function v(){let y=new I,T=new I,w=0,x=(t-e)/i;for(let E=0;E<=r;E++){let L=[],R=E/r,U=R*(t-e)+e;for(let O=0;O<=s;O++){let W=O/s,P=W*l+o,H=Math.sin(P),q=Math.cos(P);T.x=U*H,T.y=-R*i+p,T.z=U*q,u.push(T.x,T.y,T.z),y.set(H,x,q).normalize(),d.push(y.x,y.y,y.z),f.push(W,1-R),L.push(g++)}_.push(L)}for(let E=0;E<s;E++)for(let L=0;L<r;L++){let R=_[L][E],U=_[L+1][E],O=_[L+1][E+1],W=_[L][E+1];(e>0||L!==0)&&(h.push(R,U,W),w+=3),(t>0||L!==r-1)&&(h.push(U,O,W),w+=3)}c.addGroup(m,w,0),m+=w}function b(y){let T=g,w=new ue,x=new I,E=0,L=y===!0?e:t,R=y===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,p*R,0),d.push(0,R,0),f.push(.5,.5),g++;let U=g;for(let O=0;O<=s;O++){let P=O/s*l+o,H=Math.cos(P),q=Math.sin(P);x.x=L*q,x.y=p*R,x.z=L*H,u.push(x.x,x.y,x.z),d.push(0,R,0),w.x=H*.5+.5,w.y=q*.5*R+.5,f.push(w.x,w.y),g++}for(let O=0;O<s;O++){let W=T+O,P=U+O;y===!0?h.push(P,P+1,W):h.push(P+1,P,W),E+=3}c.addGroup(m,E,y===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},eo=class n extends Nt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Vl=class n extends rn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Mt(r,3)),this.setAttribute("normal",new Mt(r.slice(),3)),this.setAttribute("uv",new Mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let b=new I,y=new I,T=new I;for(let w=0;w<t.length;w+=3)f(t[w+0],b),f(t[w+1],y),f(t[w+2],T),l(b,y,T,v)}function l(v,b,y,T){let w=T+1,x=[];for(let E=0;E<=w;E++){x[E]=[];let L=v.clone().lerp(y,E/w),R=b.clone().lerp(y,E/w),U=w-E;for(let O=0;O<=U;O++)O===0&&E===w?x[E][O]=L:x[E][O]=L.clone().lerp(R,O/U)}for(let E=0;E<w;E++)for(let L=0;L<2*(w-E)-1;L++){let R=Math.floor(L/2);L%2===0?(d(x[E][R+1]),d(x[E+1][R]),d(x[E][R])):(d(x[E][R+1]),d(x[E+1][R+1]),d(x[E+1][R]))}}function c(v){let b=new I;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(v),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let v=new I;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let y=p(v)/2/Math.PI+.5,T=m(v)/Math.PI+.5;a.push(y,1-T)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){let b=a[v+0],y=a[v+2],T=a[v+4],w=Math.max(b,y,T),x=Math.min(b,y,T);w>.9&&x<.1&&(b<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,b){let y=v*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function g(){let v=new I,b=new I,y=new I,T=new I,w=new ue,x=new ue,E=new ue;for(let L=0,R=0;L<r.length;L+=9,R+=6){v.set(r[L+0],r[L+1],r[L+2]),b.set(r[L+3],r[L+4],r[L+5]),y.set(r[L+6],r[L+7],r[L+8]),w.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),E.set(a[R+4],a[R+5]),T.copy(v).add(b).add(y).divideScalar(3);let U=p(T);_(w,R+0,v,U),_(x,R+2,b,U),_(E,R+4,y,U)}}function _(v,b,y,T){T<0&&v.x===1&&(a[b]=v.x-1),y.x===0&&y.z===0&&(a[b]=T/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ue:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new I,s=[],r=[],a=[],o=new I,l=new yt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(lt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(lt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Qr=class extends Yn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ue){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wl=class extends Qr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ed(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Kf=new I,Jf=new I,lu=new ed,cu=new ed,hu=new ed,Xl=class extends Yn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new I){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Jf.subVectors(s[0],s[1]).add(s[0]),c=Jf);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Kf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Kf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),lu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,p),cu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,p),hu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(lu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),cu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),hu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(lu.calc(l),cu.calc(l),hu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function jf(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Lg(n,e){let t=1-n;return t*t*e}function Dg(n,e){return 2*(1-n)*n*e}function Ng(n,e){return n*n*e}function ka(n,e,t,i){return Lg(n,e)+Dg(n,t)+Ng(n,i)}function Ug(n,e){let t=1-n;return t*t*t*e}function Fg(n,e){let t=1-n;return 3*t*t*n*e}function Og(n,e){return 3*(1-n)*n*n*e}function kg(n,e){return n*n*n*e}function Ba(n,e,t,i,s){return Ug(n,e)+Fg(n,t)+Og(n,i)+kg(n,s)}var to=class extends Yn{constructor(e=new ue,t=new ue,i=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ue){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ba(e,s.x,r.x,a.x,o.x),Ba(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$l=class extends Yn{constructor(e=new I,t=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ba(e,s.x,r.x,a.x,o.x),Ba(e,s.y,r.y,a.y,o.y),Ba(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},no=class extends Yn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ql=class extends Yn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},io=class extends Yn{constructor(e=new ue,t=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ue){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ka(e,s.x,r.x,a.x),ka(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yl=class extends Yn{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ka(e,s.x,r.x,a.x),ka(e,s.y,r.y,a.y),ka(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(jf(o,l.x,c.x,h.x,u.x),jf(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},gu=Object.freeze({__proto__:null,ArcCurve:Wl,CatmullRomCurve3:Xl,CubicBezierCurve:to,CubicBezierCurve3:$l,EllipseCurve:Qr,LineCurve:no,LineCurve3:ql,QuadraticBezierCurve:io,QuadraticBezierCurve3:Yl,SplineCurve:so}),Zl=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gu[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new gu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ro=class extends Zl{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new no(this.currentPoint.clone(),new ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new io(this.currentPoint.clone(),new ue(e,t),new ue(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new to(this.currentPoint.clone(),new ue(e,t),new ue(i,s),new ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new so(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Qr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ji=class extends ro{constructor(e){super(e),this.uuid=cr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ro().fromJSON(s))}return this}};function Bg(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Jp(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Wg(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=n[d],g=n[d+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ao(r,a,t,o,l,c,0),a}function Jp(n,e,t,i,s){let r;if(s===tx(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Qf(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Qf(a/i|0,n[a],n[a+1],r);return r&&ea(r,r.next)&&(lo(r),r=r.next),r}function er(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ea(t,t.next)||Vt(t.prev,t,t.next)===0)){if(lo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ao(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Zg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Hg(n,i,s,r):zg(n)){e.push(l.i,n.i,c.i),lo(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Gg(er(n),e),ao(n,e,t,i,s,r,2)):a===2&&Vg(n,e,t,i,s,r):ao(er(n),e,t,i,s,r,1);break}}}function zg(n){let e=n.prev,t=n,i=n.next;if(Vt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ua(s,o,r,l,a,c,g.x,g.y)&&Vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Hg(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Vt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),g=Math.min(h,u,d),_=Math.max(o,l,c),p=Math.max(h,u,d),m=xu(f,g,e,t,i),v=xu(_,p,e,t,i),b=n.prevZ,y=n.nextZ;for(;b&&b.z>=m&&y&&y.z<=v;){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&Ua(o,h,l,u,c,d,b.x,b.y)&&Vt(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=f&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&Ua(o,h,l,u,c,d,y.x,y.y)&&Vt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&Ua(o,h,l,u,c,d,b.x,b.y)&&Vt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&Ua(o,h,l,u,c,d,y.x,y.y)&&Vt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Gg(n,e){let t=n;do{let i=t.prev,s=t.next.next;!ea(i,s)&&Qp(i,t,t.next,s)&&oo(i,s)&&oo(s,i)&&(e.push(i.i,t.i,s.i),lo(t),lo(t.next),t=n=s),t=t.next}while(t!==n);return er(t)}function Vg(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&jg(a,o)){let l=em(a,o);a=er(a,a.next),l=er(l,l.next),ao(a,e,t,i,s,r,0),ao(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Wg(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Jp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Jg(c))}s.sort(Xg);for(let r=0;r<s.length;r++)t=$g(s[r],t);return t}function Xg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function $g(n,e){let t=qg(n,e);if(!t)return e;let i=em(t,n);return er(i,i.next),er(t,t.next)}function qg(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(ea(n,t))return t;do{if(ea(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&jp(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);oo(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Yg(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Yg(n,e){return Vt(n.prev,n,e.prev)<0&&Vt(e.next,n,n.next)<0}function Zg(n,e,t,i){let s=n;do s.z===0&&(s.z=xu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Kg(s)}function Kg(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function xu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Jg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function jp(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Ua(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&jp(n,e,t,i,s,r,a,o)}function jg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Qg(n,e)&&(oo(n,e)&&oo(e,n)&&ex(n,e)&&(Vt(n.prev,n,e.prev)||Vt(n,e.prev,e))||ea(n,e)&&Vt(n.prev,n,n.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ea(n,e){return n.x===e.x&&n.y===e.y}function Qp(n,e,t,i){let s=Ml(Vt(n,e,t)),r=Ml(Vt(n,e,i)),a=Ml(Vt(t,i,n)),o=Ml(Vt(t,i,e));return!!(s!==r&&a!==o||s===0&&yl(n,t,e)||r===0&&yl(n,i,e)||a===0&&yl(t,n,i)||o===0&&yl(t,e,i))}function yl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ml(n){return n>0?1:n<0?-1:0}function Qg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Qp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function oo(n,e){return Vt(n.prev,n,n.next)<0?Vt(n,e,n.next)>=0&&Vt(n,n.prev,e)>=0:Vt(n,e,n.prev)<0||Vt(n,n.next,e)<0}function ex(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function em(n,e){let t=_u(n.i,n.x,n.y),i=_u(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Qf(n,e,t,i){let s=_u(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function lo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function _u(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tx(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var vu=class{static triangulate(e,t,i=2){return Bg(e,t,i)}},Js=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];ep(e),tp(i,e);let a=e.length;t.forEach(ep);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,tp(i,t[l]);let o=vu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ep(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function tp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ms=class n extends rn{constructor(e=new Ji([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Mt(s,3)),this.setAttribute("uv",new Mt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:nx,b,y=!1,T,w,x,E;if(m){b=m.getSpacedPoints(h),y=!0,d=!1;let te=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,te),w=new I,x=new I,E=new I}d||(p=0,f=0,g=0,_=0);let L=o.extractPoints(c),R=L.shape,U=L.holes;if(!Js.isClockWise(R)){R=R.reverse();for(let te=0,de=U.length;te<de;te++){let le=U[te];Js.isClockWise(le)&&(U[te]=le.reverse())}}function W(te){let le=10000000000000001e-36,Re=te[0];for(let ve=1;ve<=te.length;ve++){let et=ve%te.length,Fe=te[et],mt=Fe.x-Re.x,gt=Fe.y-Re.y,Et=mt*mt+gt*gt,F=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(Re.x),Math.abs(Re.y)),Kt=le*F*F;if(Et<=Kt){te.splice(et,1),ve--;continue}Re=Fe}}W(R),U.forEach(W);let P=U.length,H=R;for(let te=0;te<P;te++){let de=U[te];R=R.concat(de)}function q(te,de,le){return de||Ze("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(de,le)}let G=R.length;function se(te,de,le){let Re,ve,et,Fe=te.x-de.x,mt=te.y-de.y,gt=le.x-te.x,Et=le.y-te.y,F=Fe*Fe+mt*mt,Kt=Fe*Et-mt*gt;if(Math.abs(Kt)>Number.EPSILON){let ht=Math.sqrt(F),Lt=Math.sqrt(gt*gt+Et*Et),ge=de.x-mt/ht,Wt=de.y+Fe/ht,Ve=le.x-Et/Lt,Ke=le.y+gt/Lt,A=((Ve-ge)*Et-(Ke-Wt)*gt)/(Fe*Et-mt*gt);Re=ge+Fe*A-te.x,ve=Wt+mt*A-te.y;let M=Re*Re+ve*ve;if(M<=2)return new ue(Re,ve);et=Math.sqrt(M/2)}else{let ht=!1;Fe>Number.EPSILON?gt>Number.EPSILON&&(ht=!0):Fe<-Number.EPSILON?gt<-Number.EPSILON&&(ht=!0):Math.sign(mt)===Math.sign(Et)&&(ht=!0),ht?(Re=-mt,ve=Fe,et=Math.sqrt(F)):(Re=Fe,ve=mt,et=Math.sqrt(F/2))}return new ue(Re/et,ve/et)}let X=[];for(let te=0,de=H.length,le=de-1,Re=te+1;te<de;te++,le++,Re++)le===de&&(le=0),Re===de&&(Re=0),X[te]=se(H[te],H[le],H[Re]);let ee=[],ne,Ce=X.concat();for(let te=0,de=P;te<de;te++){let le=U[te];ne=[];for(let Re=0,ve=le.length,et=ve-1,Fe=Re+1;Re<ve;Re++,et++,Fe++)et===ve&&(et=0),Fe===ve&&(Fe=0),ne[Re]=se(le[Re],le[et],le[Fe]);ee.push(ne),Ce=Ce.concat(ne)}let $e;if(p===0)$e=Js.triangulateShape(H,U);else{let te=[],de=[];for(let le=0;le<p;le++){let Re=le/p,ve=f*Math.cos(Re*Math.PI/2),et=g*Math.sin(Re*Math.PI/2)+_;for(let Fe=0,mt=H.length;Fe<mt;Fe++){let gt=q(H[Fe],X[Fe],et);Ge(gt.x,gt.y,-ve),Re===0&&te.push(gt)}for(let Fe=0,mt=P;Fe<mt;Fe++){let gt=U[Fe];ne=ee[Fe];let Et=[];for(let F=0,Kt=gt.length;F<Kt;F++){let ht=q(gt[F],ne[F],et);Ge(ht.x,ht.y,-ve),Re===0&&Et.push(ht)}Re===0&&de.push(Et)}}$e=Js.triangulateShape(te,de)}let Z=$e.length,ye=g+_;for(let te=0;te<G;te++){let de=d?q(R[te],Ce[te],ye):R[te];y?(x.copy(T.normals[0]).multiplyScalar(de.x),w.copy(T.binormals[0]).multiplyScalar(de.y),E.copy(b[0]).add(x).add(w),Ge(E.x,E.y,E.z)):Ge(de.x,de.y,0)}for(let te=1;te<=h;te++)for(let de=0;de<G;de++){let le=d?q(R[de],Ce[de],ye):R[de];y?(x.copy(T.normals[te]).multiplyScalar(le.x),w.copy(T.binormals[te]).multiplyScalar(le.y),E.copy(b[te]).add(x).add(w),Ge(E.x,E.y,E.z)):Ge(le.x,le.y,u/h*te)}for(let te=p-1;te>=0;te--){let de=te/p,le=f*Math.cos(de*Math.PI/2),Re=g*Math.sin(de*Math.PI/2)+_;for(let ve=0,et=H.length;ve<et;ve++){let Fe=q(H[ve],X[ve],Re);Ge(Fe.x,Fe.y,u+le)}for(let ve=0,et=U.length;ve<et;ve++){let Fe=U[ve];ne=ee[ve];for(let mt=0,gt=Fe.length;mt<gt;mt++){let Et=q(Fe[mt],ne[mt],Re);y?Ge(Et.x,Et.y+b[h-1].y,b[h-1].x+le):Ge(Et.x,Et.y,u+le)}}}Ie(),He();function Ie(){let te=s.length/3;if(d){let de=0,le=G*de;for(let Re=0;Re<Z;Re++){let ve=$e[Re];kt(ve[2]+le,ve[1]+le,ve[0]+le)}de=h+p*2,le=G*de;for(let Re=0;Re<Z;Re++){let ve=$e[Re];kt(ve[0]+le,ve[1]+le,ve[2]+le)}}else{for(let de=0;de<Z;de++){let le=$e[de];kt(le[2],le[1],le[0])}for(let de=0;de<Z;de++){let le=$e[de];kt(le[0]+G*h,le[1]+G*h,le[2]+G*h)}}i.addGroup(te,s.length/3-te,0)}function He(){let te=s.length/3,de=0;Se(H,de),de+=H.length;for(let le=0,Re=U.length;le<Re;le++){let ve=U[le];Se(ve,de),de+=ve.length}i.addGroup(te,s.length/3-te,1)}function Se(te,de){let le=te.length;for(;--le>=0;){let Re=le,ve=le-1;ve<0&&(ve=te.length-1);for(let et=0,Fe=h+p*2;et<Fe;et++){let mt=G*et,gt=G*(et+1),Et=de+Re+mt,F=de+ve+mt,Kt=de+ve+gt,ht=de+Re+gt;Ye(Et,F,Kt,ht)}}}function Ge(te,de,le){l.push(te),l.push(de),l.push(le)}function kt(te,de,le){ot(te),ot(de),ot(le);let Re=s.length/3,ve=v.generateTopUV(i,s,Re-3,Re-2,Re-1);pt(ve[0]),pt(ve[1]),pt(ve[2])}function Ye(te,de,le,Re){ot(te),ot(de),ot(Re),ot(de),ot(le),ot(Re);let ve=s.length/3,et=v.generateSideWallUV(i,s,ve-6,ve-3,ve-2,ve-1);pt(et[0]),pt(et[1]),pt(et[3]),pt(et[1]),pt(et[2]),pt(et[3])}function ot(te){s.push(l[te*3+0]),s.push(l[te*3+1]),s.push(l[te*3+2])}function pt(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return ix(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new gu[s.type]().fromJSON(s)),new n(i,e.options)}},nx={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ue(r,a),new ue(o,l),new ue(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ue(a,1-l),new ue(c,1-u),new ue(d,1-g),new ue(_,1-m)]:[new ue(o,1-l),new ue(h,1-u),new ue(f,1-g),new ue(p,1-m)]}};function ix(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var tr=class n extends Vl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var fn=class n extends rn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let v=m*d-a;for(let b=0;b<c;b++){let y=b*u-r;g.push(y,-v,0),_.push(0,0,1),p.push(b/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let b=v+c*m,y=v+c*(m+1),T=v+1+c*(m+1),w=v+1+c*m;f.push(b,y,w),f.push(y,T,w)}this.setIndex(f),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(_,3)),this.setAttribute("uv",new Mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Zn=class n extends rn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,d=new I,f=[],g=[],_=[],p=[];for(let m=0;m<=i;m++){let v=[],b=m/i,y=a+b*o,T=e*Math.cos(y),w=Math.sqrt(e*e-T*T),x=0;m===0&&a===0?x=.5/t:m===i&&l===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){let L=E/t,R=s+L*r;u.x=-w*Math.cos(R),u.y=T,u.z=w*Math.sin(R),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),p.push(L+x,1-b),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){let b=h[m][v+1],y=h[m][v],T=h[m+1][v],w=h[m+1][v+1];(m!==0||a>0)&&f.push(b,y,w),(m!==i-1||l<Math.PI)&&f.push(y,T,w)}this.setIndex(f),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(_,3)),this.setAttribute("uv",new Mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ss=class n extends rn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new I,f=new I,g=new I;for(let _=0;_<=i;_++){let p=a+_/i*o;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(v),f.y=(e+t*Math.cos(p))*Math.sin(v),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){let m=(s+1)*_+p-1,v=(s+1)*(_-1)+p-1,b=(s+1)*(_-1)+p,y=(s+1)*_+p;l.push(m,v,y),l.push(v,b,y)}this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function hr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(np(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(np(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Tn(n){let e={};for(let t=0;t<n.length;t++){let i=hr(n[t]);for(let s in i)e[s]=i[s]}return e}function np(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function sx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function td(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var Jc={clone:hr,merge:Tn},rx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ax=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oi=class extends Zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rx,this.fragmentShader=ax,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hr(e.uniforms),this.uniformsGroups=sx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Je().setHex(s.value);break;case"v2":this.uniforms[i].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ht().fromArray(s.value);break;case"m3":this.uniforms[i].value=new je().fromArray(s.value);break;case"m4":this.uniforms[i].value=new yt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Kl=class extends oi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},wt=class extends Zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kc,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vi=class extends wt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return js('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){js('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Jl=class extends Zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Up,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jl=class extends Zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Br(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Sl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var bs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ql=class extends bs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fu,endingEnd:fu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case pu:r=e,o=2*t-i;break;case mu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case pu:a=e,l=2*i-t;break;case mu:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),_=g*g,p=_*g,m=-d*p+2*d*_-d*g,v=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,b=(-1-f)*p+(1.5+f)*_+.5*g,y=f*p-f*_;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+v*a[c+T]+b*a[l+T]+y*a[u+T];return r}},ec=class extends bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},tc=class extends bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},nc=class extends bs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-t)/(s-t),_=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*g;return r}let d=o*2,f=e-1;for(let g=0;g!==o;++g){let _=a[c+g],p=a[l+g],m=f*d+g*2,v=u[m],b=u[m+1],y=e*d+g*2,T=h[y],w=h[y+1],x=lx(i,t,v,T,s);r[g]=tm(x,_,b,w,p)}return r}};function tm(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function ox(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function lx(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=tm(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=ox(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Kn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Br(t,this.TimeBufferType),this.values=Br(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Br(e.times,Array),values:Br(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Sl(e.settings)&&(i.settings={inTangents:Br(e.settings.inTangents,Array),outTangents:Br(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case za:t=this.InterpolantFactoryMethodDiscrete;break;case Ul:t=this.InterpolantFactoryMethodLinear;break;case wl:t=this.InterpolantFactoryMethodSmooth;break;case du:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return We("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return za;case this.InterpolantFactoryMethodLinear:return Ul;case this.InterpolantFactoryMethodSmooth:return wl;case this.InterpolantFactoryMethodBezier:return du}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Sl(this.settings)&&(ip(this.settings.inTangents,e),ip(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Sl(this.settings)&&(sp(this.settings.inTangents,e),sp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&J0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===wl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Sl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ip(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function sp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=Ul;var Es=class extends Kn{constructor(e,t,i){super(e,t,i)}};Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=za;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends Kn{constructor(e,t,i,s){super(e,t,i,s)}};ic.prototype.ValueTypeName="color";var sc=class extends Kn{constructor(e,t,i,s){super(e,t,i,s)}};sc.prototype.ValueTypeName="number";var rc=class extends bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Un.slerpFlat(r,0,a,c-o,a,c,l);return r}},co=class extends Kn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}};co.prototype.ValueTypeName="quaternion";co.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends Kn{constructor(e,t,i){super(e,t,i)}};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=za;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var ac=class extends Kn{constructor(e,t,i,s){super(e,t,i,s)}};ac.prototype.ValueTypeName="vector";var oc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nm=new oc,lc=class{constructor(e){this.manager=e!==void 0?e:nm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};lc.DEFAULT_MATERIAL_NAME="__DEFAULT";var nr=class extends sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ji=class extends nr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},uu=new yt,rp=new I,ap=new I,ta=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ys,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;rp.setFromMatrixPosition(e.matrixWorld),t.position.copy(rp),ap.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ap),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){uu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(uu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Wr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(uu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bl=new I,El=new Un,Ri=new I,ho=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bl,El,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bl,El,Ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(bl,El,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bl,El,Ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ms=new I,op=new ue,lp=new ue,Yt=class extends ho{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qs*2*Math.atan(Math.tan(Fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ms.x,ms.y).multiplyScalar(-e/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ms.x,ms.y).multiplyScalar(-e/ms.z)}getViewSize(e,t){return this.getViewBounds(e,op,lp),t.subVectors(lp,op)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yu=class extends ta{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Qs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},uo=class extends nr{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new yu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Mu=class extends ta{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0}},ir=class extends nr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Mu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},fo=class extends ho{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Su=class extends ta{constructor(){super(new fo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qi=class extends nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new Su}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var zr=-90,Hr=1,na=class extends sn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(zr,Hr,e,t);s.layers=this.layers,this.add(s);let r=new Yt(zr,Hr,e,t);r.layers=this.layers,this.add(r);let a=new Yt(zr,Hr,e,t);a.layers=this.layers,this.add(a);let o=new Yt(zr,Hr,e,t);o.layers=this.layers,this.add(o);let l=new Yt(zr,Hr,e,t);l.layers=this.layers,this.add(l);let c=new Yt(zr,Hr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},cc=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var nd="\\[\\]\\.:\\/",cx=new RegExp("["+nd+"]","g"),id="[^"+nd+"]",hx="[^"+nd.replace("\\.","")+"]",ux=/((?:WC+[\/:])*)/.source.replace("WC",id),dx=/(WCOD+)?/.source.replace("WCOD",hx),fx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",id),px=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",id),mx=new RegExp("^"+ux+dx+fx+px+"$"),gx=["material","materials","bones","map"],bu=class{constructor(e,t,i){let s=i||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Bt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cx,"")}static parseTrackName(e){let t=mx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);gx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=bu;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var PS=new Float32Array(1);var cp=new yt,po=class{constructor(e,t,i=0,s=1/0){this.ray=new Zr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return cp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cp),this}intersectObject(e,t=!0,i=[]){return Eu(e,this,i,t),i.sort(hp),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Eu(e[s],this,i,t);return i.sort(hp),i}};function hp(n,e){return n.distance-e.distance}function Eu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Eu(r[a],e,t,!0)}}var wu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function sd(n,e,t,i){let s=xx(i);switch(t){case Wu:return n*e;case gc:return n*e/s.components*s.byteLength;case xc:return n*e/s.components*s.byteLength;case As:return n*e*2/s.components*s.byteLength;case _c:return n*e*2/s.components*s.byteLength;case Xu:return n*e*3/s.components*s.byteLength;case Si:return n*e*4/s.components*s.byteLength;case vc:return n*e*4/s.components*s.byteLength;case xo:case _o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vo:case yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mc:case bc:return Math.max(n,16)*Math.max(e,8)/4;case yc:case Sc:return Math.max(n,8)*Math.max(e,8)/2;case Ec:case wc:case Ac:case Rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Tc:case Mo:case Cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case kc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case zc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Gc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Wc:case Xc:case $c:return Math.ceil(n/4)*Math.ceil(e/4)*16;case qc:case Yc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case So:case Zc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xx(n){switch(n){case kn:case zu:return{byteLength:1,components:1};case aa:case Hu:case Mi:return{byteLength:2,components:1};case pc:case mc:return{byteLength:2,components:4};case yi:case fc:case ci:return{byteLength:4,components:1};case Gu:case Vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Em(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Ex(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var wx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tx=`#ifdef USE_ALPHAHASH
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
#endif`,Ax=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ix=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Px=`#ifdef USE_AOMAP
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
#endif`,Lx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dx=`#ifdef USE_BATCHING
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
#endif`,Nx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ux=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ox=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kx=`#ifdef USE_IRIDESCENCE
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
#endif`,Bx=`#ifdef USE_BUMPMAP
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
#endif`,zx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yx=`#define PI 3.141592653589793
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
} // validated`,Zx=`vec3 transformedNormal = objectNormal;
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
#endif`,Kx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e_="gl_FragColor = linearToOutputTexel( gl_FragColor );",t_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n_=`#ifdef USE_ENVMAP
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
#endif`,i_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,s_=`#ifdef USE_ENVMAP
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
#endif`,r_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a_=`#ifdef USE_ENVMAP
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
#endif`,o_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u_=`#ifdef USE_GRADIENTMAP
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
}`,d_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,g_=`#ifdef USE_ENVMAP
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
#endif`,x_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,__=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,v_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,y_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M_=`PhysicalMaterial material;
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
#endif`,S_=`uniform sampler2D dfgLUT;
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
}`,b_=`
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
#endif`,E_=`#if defined( RE_IndirectDiffuse )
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
#endif`,w_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,A_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,L_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N_=`#if defined( USE_POINTS_UV )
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
#endif`,U_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k_=`#if defined( USE_MORPHCOLORS )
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
#endif`,B_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z_=`#ifdef USE_MORPHTARGETS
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
#endif`,H_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,q_=`#ifdef USE_NORMALMAP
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
#endif`,Y_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Z_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ev=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,iv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,av=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ov=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cv=`float getShadowMask() {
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
}`,hv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uv=`#ifdef USE_SKINNING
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
#endif`,dv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fv=`#ifdef USE_SKINNING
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
#endif`,pv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_v=`#ifdef USE_TRANSMISSION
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
#endif`,vv=`#ifdef USE_TRANSMISSION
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
#endif`,yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ev=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wv=`uniform sampler2D t2D;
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
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Av=`uniform float backgroundBlurriness;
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
}`,Rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iv=`#include <common>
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
}`,Pv=`#if DEPTH_PACKING == 3200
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
}`,Lv=`#define DISTANCE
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
}`,Dv=`#define DISTANCE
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
}`,Nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fv=`uniform float scale;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,kv=`#include <common>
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
}`,Bv=`uniform vec3 diffuse;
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
}`,zv=`#define LAMBERT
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
}`,Hv=`#define LAMBERT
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
}`,Gv=`#define MATCAP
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
}`,Vv=`#define MATCAP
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
}`,Wv=`#define NORMAL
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
}`,Xv=`#define NORMAL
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
}`,$v=`#define PHONG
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
}`,qv=`#define PHONG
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
}`,Yv=`#define STANDARD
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
}`,Zv=`#define STANDARD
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
}`,Kv=`#define TOON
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
}`,Jv=`#define TOON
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
}`,jv=`uniform float size;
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
}`,Qv=`uniform vec3 diffuse;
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
}`,ey=`#include <common>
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
}`,ty=`uniform vec3 color;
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
}`,ny=`uniform float rotation;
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
}`,iy=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:wx,alphahash_pars_fragment:Tx,alphamap_fragment:Ax,alphamap_pars_fragment:Rx,alphatest_fragment:Cx,alphatest_pars_fragment:Ix,aomap_fragment:Px,aomap_pars_fragment:Lx,batching_pars_vertex:Dx,batching_vertex:Nx,begin_vertex:Ux,beginnormal_vertex:Fx,bsdfs:Ox,iridescence_fragment:kx,bumpmap_pars_fragment:Bx,clipping_planes_fragment:zx,clipping_planes_pars_fragment:Hx,clipping_planes_pars_vertex:Gx,clipping_planes_vertex:Vx,color_fragment:Wx,color_pars_fragment:Xx,color_pars_vertex:$x,color_vertex:qx,common:Yx,defaultnormal_vertex:Zx,displacementmap_pars_vertex:Kx,displacementmap_vertex:Jx,emissivemap_fragment:jx,emissivemap_pars_fragment:Qx,colorspace_fragment:e_,colorspace_pars_fragment:t_,envmap_fragment:n_,envmap_common_pars_fragment:i_,envmap_pars_fragment:s_,envmap_pars_vertex:r_,envmap_physical_pars_fragment:g_,envmap_vertex:a_,fog_vertex:o_,fog_pars_vertex:l_,fog_fragment:c_,fog_pars_fragment:h_,gradientmap_pars_fragment:u_,lightmap_pars_fragment:d_,lights_lambert_fragment:f_,lights_lambert_pars_fragment:p_,lights_pars_begin:m_,lights_toon_fragment:x_,lights_toon_pars_fragment:__,lights_phong_fragment:v_,lights_phong_pars_fragment:y_,lights_physical_fragment:M_,lights_physical_pars_fragment:S_,lights_fragment_begin:b_,lights_fragment_maps:E_,lights_fragment_end:w_,lightprobes_pars_fragment:T_,logdepthbuf_fragment:A_,logdepthbuf_pars_fragment:R_,logdepthbuf_pars_vertex:C_,logdepthbuf_vertex:I_,map_fragment:P_,map_pars_fragment:L_,map_particle_fragment:D_,map_particle_pars_fragment:N_,metalnessmap_fragment:U_,metalnessmap_pars_fragment:F_,morphinstance_vertex:O_,morphcolor_vertex:k_,morphnormal_vertex:B_,morphtarget_pars_vertex:z_,morphtarget_vertex:H_,normal_fragment_begin:G_,normal_fragment_maps:V_,normal_pars_fragment:W_,normal_pars_vertex:X_,normal_vertex:$_,normalmap_pars_fragment:q_,clearcoat_normal_fragment_begin:Y_,clearcoat_normal_fragment_maps:Z_,clearcoat_pars_fragment:K_,iridescence_pars_fragment:J_,opaque_fragment:j_,packing:Q_,premultiplied_alpha_fragment:ev,project_vertex:tv,dithering_fragment:nv,dithering_pars_fragment:iv,roughnessmap_fragment:sv,roughnessmap_pars_fragment:rv,shadowmap_pars_fragment:av,shadowmap_pars_vertex:ov,shadowmap_vertex:lv,shadowmask_pars_fragment:cv,skinbase_vertex:hv,skinning_pars_vertex:uv,skinning_vertex:dv,skinnormal_vertex:fv,specularmap_fragment:pv,specularmap_pars_fragment:mv,tonemapping_fragment:gv,tonemapping_pars_fragment:xv,transmission_fragment:_v,transmission_pars_fragment:vv,uv_pars_fragment:yv,uv_pars_vertex:Mv,uv_vertex:Sv,worldpos_vertex:bv,background_vert:Ev,background_frag:wv,backgroundCube_vert:Tv,backgroundCube_frag:Av,cube_vert:Rv,cube_frag:Cv,depth_vert:Iv,depth_frag:Pv,distance_vert:Lv,distance_frag:Dv,equirect_vert:Nv,equirect_frag:Uv,linedashed_vert:Fv,linedashed_frag:Ov,meshbasic_vert:kv,meshbasic_frag:Bv,meshlambert_vert:zv,meshlambert_frag:Hv,meshmatcap_vert:Gv,meshmatcap_frag:Vv,meshnormal_vert:Wv,meshnormal_frag:Xv,meshphong_vert:$v,meshphong_frag:qv,meshphysical_vert:Yv,meshphysical_frag:Zv,meshtoon_vert:Kv,meshtoon_frag:Jv,points_vert:jv,points_frag:Qv,shadow_vert:ey,shadow_frag:ty,sprite_vert:ny,sprite_frag:iy},we={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Li={basic:{uniforms:Tn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Tn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Tn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Tn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Tn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Je(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Tn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Tn([we.points,we.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Tn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Tn([we.common,we.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Tn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Tn([we.sprite,we.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:Tn([we.common,we.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:Tn([we.lights,we.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Li.physical={uniforms:Tn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var jc={r:0,b:0,g:0},sy=new yt,wm=new je;wm.set(-1,0,0,0,1,0,0,0,1);function ry(n,e,t,i,s,r){let a=new Je(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let y=v.backgroundBlurriness>0;b=e.get(b,y)}return b}function g(v){let b=!1,y=f(v);y===null?p(a,o):y&&y.isColor&&(p(y,1),b=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,b){let y=f(b);y&&y.isCubeTexture?(c===void 0&&(c=new en(new zt(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:hr(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sy.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wm),c.material.toneMapped=vt.getTransfer(y.colorSpace)!==Ct,(h!==y||u!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new en(new fn(2,2),new oi({name:"BackgroundMaterial",uniforms:hr(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=vt.getTransfer(y.colorSpace)!==Ct,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,b){v.getRGB(jc,td(n)),t.buffers.color.setClear(jc.r,jc.g,jc.b,b,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),o=b,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:g,addToRenderList:_,dispose:m}}function ay(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(U,O,W,P,H){let q=!1,G=u(U,P,W,O);r!==G&&(r=G,c(r.object)),q=f(U,P,W,H),q&&g(U,P,W,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(U,O,W,P),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function h(U){return n.deleteVertexArray(U)}function u(U,O,W,P){let H=P.wireframe===!0,q=i[O.id];q===void 0&&(q={},i[O.id]=q);let G=U.isInstancedMesh===!0?U.id:0,se=q[G];se===void 0&&(se={},q[G]=se);let X=se[W.id];X===void 0&&(X={},se[W.id]=X);let ee=X[H];return ee===void 0&&(ee=d(l()),X[H]=ee),ee}function d(U){let O=[],W=[],P=[];for(let H=0;H<t;H++)O[H]=0,W[H]=0,P[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:W,attributeDivisors:P,object:U,attributes:{},index:null}}function f(U,O,W,P){let H=r.attributes,q=O.attributes,G=0,se=W.getAttributes();for(let X in se)if(se[X].location>=0){let ne=H[X],Ce=q[X];if(Ce===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(Ce=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(Ce=U.instanceColor)),ne===void 0||ne.attribute!==Ce||Ce&&ne.data!==Ce.data)return!0;G++}return r.attributesNum!==G||r.index!==P}function g(U,O,W,P){let H={},q=O.attributes,G=0,se=W.getAttributes();for(let X in se)if(se[X].location>=0){let ne=q[X];ne===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(ne=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(ne=U.instanceColor));let Ce={};Ce.attribute=ne,ne&&ne.data&&(Ce.data=ne.data),H[X]=Ce,G++}r.attributes=H,r.attributesNum=G,r.index=P}function _(){let U=r.newAttributes;for(let O=0,W=U.length;O<W;O++)U[O]=0}function p(U){m(U,0)}function m(U,O){let W=r.newAttributes,P=r.enabledAttributes,H=r.attributeDivisors;W[U]=1,P[U]===0&&(n.enableVertexAttribArray(U),P[U]=1),H[U]!==O&&(n.vertexAttribDivisor(U,O),H[U]=O)}function v(){let U=r.newAttributes,O=r.enabledAttributes;for(let W=0,P=O.length;W<P;W++)O[W]!==U[W]&&(n.disableVertexAttribArray(W),O[W]=0)}function b(U,O,W,P,H,q,G){G===!0?n.vertexAttribIPointer(U,O,W,H,q):n.vertexAttribPointer(U,O,W,P,H,q)}function y(U,O,W,P){_();let H=P.attributes,q=W.getAttributes(),G=O.defaultAttributeValues;for(let se in q){let X=q[se];if(X.location>=0){let ee=H[se];if(ee===void 0&&(se==="instanceMatrix"&&U.instanceMatrix&&(ee=U.instanceMatrix),se==="instanceColor"&&U.instanceColor&&(ee=U.instanceColor)),ee!==void 0){let ne=ee.normalized,Ce=ee.itemSize,$e=e.get(ee);if($e===void 0)continue;let Z=$e.buffer,ye=$e.type,Ie=$e.bytesPerElement,He=ye===n.INT||ye===n.UNSIGNED_INT||ee.gpuType===fc;if(ee.isInterleavedBufferAttribute){let Se=ee.data,Ge=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,kt=ee.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Ye=0;Ye<X.locationSize;Ye++)m(X.location+Ye,Se.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Ye=0;Ye<X.locationSize;Ye++)p(X.location+Ye);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Ye=0;Ye<X.locationSize;Ye++)b(X.location+Ye,Ce/X.locationSize,ye,ne,Ge*Ie,(kt+Ce/X.locationSize*Ye)*Ie,He)}else{if(ee.isInstancedBufferAttribute){for(let Se=0;Se<X.locationSize;Se++)m(X.location+Se,ee.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Se=0;Se<X.locationSize;Se++)p(X.location+Se);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Se=0;Se<X.locationSize;Se++)b(X.location+Se,Ce/X.locationSize,ye,ne,Ce*Ie,Ce/X.locationSize*Se*Ie,He)}}else if(G!==void 0){let ne=G[se];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(X.location,ne);break;case 3:n.vertexAttrib3fv(X.location,ne);break;case 4:n.vertexAttrib4fv(X.location,ne);break;default:n.vertexAttrib1fv(X.location,ne)}}}}v()}function T(){L();for(let U in i){let O=i[U];for(let W in O){let P=O[W];for(let H in P){let q=P[H];for(let G in q)h(q[G].object),delete q[G];delete P[H]}}delete i[U]}}function w(U){if(i[U.id]===void 0)return;let O=i[U.id];for(let W in O){let P=O[W];for(let H in P){let q=P[H];for(let G in q)h(q[G].object),delete q[G];delete P[H]}}delete i[U.id]}function x(U){for(let O in i){let W=i[O];for(let P in W){let H=W[P];if(H[U.id]===void 0)continue;let q=H[U.id];for(let G in q)h(q[G].object),delete q[G];delete H[U.id]}}}function E(U){for(let O in i){let W=i[O],P=U.isInstancedMesh===!0?U.id:0,H=W[P];if(H!==void 0){for(let q in H){let G=H[q];for(let se in G)h(G[se].object),delete G[se];delete H[q]}delete W[P],Object.keys(W).length===0&&delete i[O]}}}function L(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function oy(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ly(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Si&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===Mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==kn&&x!==ci&&!E&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(We("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:T,samples:w}}function cy(n){let e=this,t=null,i=0,s=!1,r=!1,a=new $n,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:i,b=v*4,y=m.clippingState||null;l.value=y,y=h(g,d,b,f);for(let T=0;T!==b;++T)y[T]=t[T];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=f+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,y=f;b!==_;++b,y+=4)a.copy(u[b]).applyMatrix4(v,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var To=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ka(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zt(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:rr});r.uniforms.tEquirect.value=t;let a=new en(s,r),o=t.minFilter;return t.minFilter===es&&(t.minFilter=Pn),new na(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},im=256,hy=3,uy=20,Tm=256,Am=16,dy=3,fy=new I,py=new Je,la=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new na(1,10,null),this._boxMesh=new en(new zt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=fy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(py));let p=new na(i,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=am(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(im,ju(e))}_fromTexture(e,t){e.mapping===or||e.mapping===ra?this._setSize(e.image.length===0?im:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=sm(e,!1,!1),i=Math.log2(e)-hy;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=sm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===or||e.mapping===ra?(this._cubemapMaterial===null&&(this._cubemapMaterial=am()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=my(),this._integrationMaterial=gy());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Am);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-dy)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Tm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function sm(n,e,t){return new To(n,{minFilter:es,generateMipmaps:e,type:Mi,colorSpace:Ha,depthBuffer:t})}function Ao(n,e,t){return new oi({name:n,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:_n,blending:rr,depthTest:!1,depthWrite:!1})}function my(){return Ao("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tm}u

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
	`)}function gy(){return Ao("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Am}},`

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
	`)}function xy(){return Ao("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${uy}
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
	`)}function rm(){return Ao("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function am(){return Ao("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function _y(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===hc||f===uc)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new To(g.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===hc||f===uc,_=f===or||f===ra;if(g||_){let p=t.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new la(n)),p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return g&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new la(n)),p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===hc?d.mapping=or:f===uc&&(d.mapping=ra),d}function l(d){let f=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function vy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&js("WebGLRenderer: "+i+" extension not supported."),s}}}function yy(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(g){let _=g.attributes;for(let p in _)e.update(_[p],n.ARRAY_BUFFER)}function u(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=_!==null?_.array.length:p.array.length/3-1,b=p.count>=65535?qa:$a,y=new b(Math.ceil(v/3)*6,1),T=y.array;if(_!==null){let x=_.array;m=_.version;for(let E=0,L=0;E<v;E+=3){let R=x[E+0],U=x[E+1],O=x[E+2];T[L++]=R,T[L++]=U,T[L++]=U,T[L++]=O,T[L++]=O,T[L++]=R}}else{m=p.version;for(let x=0,E=0;x<v;x+=3){let L=x+0,R=x+1,U=x+2;T[E++]=L,T[E++]=R,T[E++]=R,T[E++]=U,T[E++]=U,T[E++]=L}}y.version=m;let w=r.get(g);w&&e.remove(w),r.set(g,y)}function d(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function My(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),t.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let _=0;for(let p=0;p<f;p++)_+=d[p];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Sy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function by(n,e,t){let i=new WeakMap,s=new Ht;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let L=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let y=o.attributes.position.count*b,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*T*4*u),x=new Wa(w,y,T,u);x.type=ci,x.needsUpdate=!0;let E=b*4;for(let R=0;R<u;R++){let U=p[R],O=m[R],W=v[R],P=y*T*4*R;for(let H=0;H<U.count;H++){let q=H*E;f===!0&&(s.fromBufferAttribute(U,H),w[P+q+0]=s.x,w[P+q+1]=s.y,w[P+q+2]=s.z,w[P+q+3]=0),g===!0&&(s.fromBufferAttribute(O,H),w[P+q+4]=s.x,w[P+q+5]=s.y,w[P+q+6]=s.z,w[P+q+7]=0),_===!0&&(s.fromBufferAttribute(W,H),w[P+q+8]=s.x,w[P+q+9]=s.y,w[P+q+10]=s.z,w[P+q+11]=W.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new ue(y,T)},i.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Ey(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var wy={[Du]:"LINEAR_TONE_MAPPING",[Nu]:"REINHARD_TONE_MAPPING",[Uu]:"CINEON_TONE_MAPPING",[mo]:"ACES_FILMIC_TONE_MAPPING",[Ou]:"AGX_TONE_MAPPING",[ku]:"NEUTRAL_TONE_MAPPING",[Fu]:"CUSTOM_TONE_MAPPING"};function Ty(n,e,t,i,s,r){let a=new xn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new rn;h.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let u=new Kl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new en(h,u),f=new fo(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,v=null,b=[],y=!1;this.setSize=function(T,w){a.setSize(T,w),o!==null&&o.setSize(T,w),l!==null&&l.setSize(T,w);for(let x=0;x<b.length;x++){let E=b[x];E.setSize&&E.setSize(T,w)}},this.setEffects=function(T){b=T,y=b.length>0&&b[0].isRenderPass===!0;let w=a.width,x=a.height;b.length>0&&o===null&&(o=new xn(w,x,{type:Mi,depthBuffer:!1,stencilBuffer:!1}),l=new xn(w,x,{type:Mi,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&b.some(L=>L.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Ki(w,x),r===!0&&(c.format=ts,c.type=lr)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let L=0;L<b.length;L++){let R=b[L];R.setSize&&R.setSize(w,x),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,w){if(p||T.toneMapping===On&&b.length===0)return!1;if(v=w,w!==null){let x=w.width,E=w.height;(a.width!==x||a.height!==E)&&this.setSize(x,E)}return y===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=On,!0},this.hasRenderPass=function(){return y},this.end=function(T,w){T.toneMapping=m,p=!0;let x=a,E=o;for(let L=0;L<b.length;L++){let R=b[L];R.enabled!==!1&&(R.render(T,E,x,w),R.needsSwap!==!1&&(x=E,E=E===o?l:o))}if(g!==T.outputColorSpace||_!==T.toneMapping){g=T.outputColorSpace,_=T.toneMapping,u.defines={},vt.getTransfer(g)===Ct&&(u.defines.SRGB_TRANSFER="");let L=wy[_];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(v),T.render(d,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Rm=new Ln,Cm=new Ki(1,1),Im=new ja(1),Pm=new Wa,Lm=new kl,Dm=new Ka,om=[],lm=[],cm=new Float32Array(16),hm=new Float32Array(9),um=new Float32Array(4);function ca(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=om[s];if(r===void 0&&(r=new Float32Array(s),om[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function an(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function on(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function th(n,e){let t=lm[e];t===void 0&&(t=new Int32Array(e),lm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ay(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ry(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2fv(this.addr,e),on(t,e)}}function Cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;n.uniform3fv(this.addr,e),on(t,e)}}function Iy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4fv(this.addr,e),on(t,e)}}function Py(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,i))return;um.set(i),n.uniformMatrix2fv(this.addr,!1,um),on(t,i)}}function Ly(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,i))return;hm.set(i),n.uniformMatrix3fv(this.addr,!1,hm),on(t,i)}}function Dy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,i))return;cm.set(i),n.uniformMatrix4fv(this.addr,!1,cm),on(t,i)}}function Ny(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Uy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2iv(this.addr,e),on(t,e)}}function Fy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3iv(this.addr,e),on(t,e)}}function Oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4iv(this.addr,e),on(t,e)}}function ky(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function By(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2uiv(this.addr,e),on(t,e)}}function zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3uiv(this.addr,e),on(t,e)}}function Hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4uiv(this.addr,e),on(t,e)}}function nh(n){return n.version===0&&(n.compareFunction=Yu,n.needsUpdate=!0),n}function Gy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=nh(Cm):r=Rm,t.setTexture2D(e||r,s)}function Vy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Lm,s)}function Wy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=nh(Im):r=Dm,t.setTextureCube(e||r,s)}function Xy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Pm,s)}function $y(n){switch(n){case 5126:return Ay;case 35664:return Ry;case 35665:return Cy;case 35666:return Iy;case 35674:return Py;case 35675:return Ly;case 35676:return Dy;case 5124:case 35670:return Ny;case 35667:case 35671:return Uy;case 35668:case 35672:return Fy;case 35669:case 35673:return Oy;case 5125:return ky;case 36294:return By;case 36295:return zy;case 36296:return Hy;case 35678:case 36198:case 36298:case 36306:case 35682:return Gy;case 35679:case 36299:case 36307:return Vy;case 35680:case 36300:case 36308:case 36293:return Wy;case 36289:case 36303:case 36311:case 36292:return Xy}}function qy(n,e){n.uniform1fv(this.addr,e)}function Yy(n,e){let t=ca(e,this.size,2);n.uniform2fv(this.addr,t)}function Zy(n,e){let t=ca(e,this.size,3);n.uniform3fv(this.addr,t)}function Ky(n,e){let t=ca(e,this.size,4);n.uniform4fv(this.addr,t)}function Jy(n,e){let t=ca(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function jy(n,e){let t=ca(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Qy(n,e){let t=ca(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function eM(n,e){n.uniform1iv(this.addr,e)}function tM(n,e){n.uniform2iv(this.addr,e)}function nM(n,e){n.uniform3iv(this.addr,e)}function iM(n,e){n.uniform4iv(this.addr,e)}function sM(n,e){n.uniform1uiv(this.addr,e)}function rM(n,e){n.uniform2uiv(this.addr,e)}function aM(n,e){n.uniform3uiv(this.addr,e)}function oM(n,e){n.uniform4uiv(this.addr,e)}function lM(n,e,t){let i=this.cache,s=e.length,r=th(t,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=nh(Cm):a=Rm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function cM(n,e,t){let i=this.cache,s=e.length,r=th(t,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Lm,r[a])}function hM(n,e,t){let i=this.cache,s=e.length,r=th(t,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=nh(Im):a=Dm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function uM(n,e,t){let i=this.cache,s=e.length,r=th(t,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Pm,r[a])}function dM(n){switch(n){case 5126:return qy;case 35664:return Yy;case 35665:return Zy;case 35666:return Ky;case 35674:return Jy;case 35675:return jy;case 35676:return Qy;case 5124:case 35670:return eM;case 35667:case 35671:return tM;case 35668:case 35672:return nM;case 35669:case 35673:return iM;case 5125:return sM;case 36294:return rM;case 36295:return aM;case 36296:return oM;case 35678:case 36198:case 36298:case 36306:case 35682:return lM;case 35679:case 36299:case 36307:return cM;case 35680:case 36300:case 36308:case 36293:return hM;case 36289:case 36303:case 36311:case 36292:return uM}}var od=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=$y(t.type)}},ld=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dM(t.type)}},cd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},rd=/(\w+)(\])?(\[|\.)?/g;function dm(n,e){n.seq.push(e),n.map[e.id]=e}function fM(n,e,t){let i=n.name,s=i.length;for(rd.lastIndex=0;;){let r=rd.exec(i),a=rd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){dm(t,c===void 0?new od(o,n,e):new ld(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new cd(o),dm(t,u)),t=u}}}var oa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);fM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function fm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var pM=37297,mM=0;function gM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var pm=new je;function xM(n){vt._getMatrix(pm,vt.workingColorSpace,n);let e=`mat3( ${pm.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(n)){case Ga:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function mm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+gM(n.getShaderSource(e),o)}else return r}function _M(n,e){let t=xM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var vM={[Du]:"Linear",[Nu]:"Reinhard",[Uu]:"Cineon",[mo]:"ACESFilmic",[Ou]:"AgX",[ku]:"Neutral",[Fu]:"Custom"};function yM(n,e){let t=vM[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qc=new I;function MM(){vt.getLuminanceCoefficients(Qc);let n=Qc.x.toFixed(4),e=Qc.y.toFixed(4),t=Qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function SM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wo).join(`
`)}function bM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function EM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function wo(n){return n!==""}function gm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function xm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var wM=/^[ \t]*#include +<([\w\d./]+)>/gm;function hd(n){return n.replace(wM,TM)}function TM(n,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hd(t)}var AM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _m(n){return n.replace(AM,RM)}function RM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vm(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var CM={[sr]:"SHADOWMAP_TYPE_PCF",[ia]:"SHADOWMAP_TYPE_VSM"};function IM(n){return CM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var PM={[ra]:"ENVMAP_MODE_REFRACTION"};function LM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":PM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var DM={[Lu]:"ENVMAP_BLENDING_MULTIPLY",[Lp]:"ENVMAP_BLENDING_MIX",[Dp]:"ENVMAP_BLENDING_ADD"};function NM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":DM[n.combine]||"ENVMAP_BLENDING_NONE"}function UM(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=IM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=LM(t),u=NM(t),d=SM(t),f=bM(r),g=s.createProgram(),_,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(wo).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(wo).join(`
`),p.length>0&&(p+=`
`)):(_=[vm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wo).join(`
`),p=[vm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==On?"#define TONE_MAPPING":"",t.toneMapping!==On?at.tonemapping_pars_fragment:"",t.toneMapping!==On?yM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,_M("linearToOutputTexel",t.outputColorSpace),MM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wo).join(`
`)),a=hd(a),a=gm(a,t),a=xm(a,t),o=hd(o),o=gm(o,t),o=xm(o,t),a=_m(a),o=_m(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===Zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+_+a,b=m+p+o,y=fm(s,s.VERTEX_SHADER,v),T=fm(s,s.FRAGMENT_SHADER,b);s.attachShader(g,y),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(R){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(y)||"",W=s.getShaderInfoLog(T)||"",P=U.trim(),H=O.trim(),q=W.trim(),G=!0,se=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,y,T);else{let X=mm(s,y,"vertex"),ee=mm(s,T,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+X+`
`+ee)}else P!==""?We("WebGLProgram: Program Info Log:",P):(H===""||q==="")&&(se=!1);se&&(R.diagnostics={runnable:G,programLog:P,vertexShader:{log:H,prefix:_},fragmentShader:{log:q,prefix:p}})}s.deleteShader(y),s.deleteShader(T),x=new oa(s,g),E=EM(s,g)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,pM)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mM++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=T,this}var FM=0,ud=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new dd(e),t.set(e,i)),i}},dd=class{constructor(e){this.id=FM++,this.code=e,this.usedTimes=0}};function OM(n){return n===As||n===Mo||n===So}function kM(n,e,t,i,s,r){let a=new qr,o=new ud,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,E,L,R,U,O){let W=R.fog,P=U.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=e.get(x.envMap||H,q),se=d[x.type],X=i.precision;x.precision!==null&&(X=i.getMaxPrecision(x.precision),X!==x.precision&&We("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let ee=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ne=ee!==void 0?ee.length:0,Ce=0;P.morphAttributes.position!==void 0&&(Ce=1),P.morphAttributes.normal!==void 0&&(Ce=2),P.morphAttributes.color!==void 0&&(Ce=3);let $e,Z,ye,Ie;if(se){let Ee=Li[se];$e=Ee.vertexShader,Z=Ee.fragmentShader}else{$e=x.vertexShader,Z=x.fragmentShader;let Ee=o.getVertexShaderStage(x),It=o.getFragmentShaderStage(x);o.update(x,Ee,It),ye=Ee.id,Ie=It.id}let He=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),Ge=U.isInstancedMesh===!0,kt=U.isBatchedMesh===!0,Ye=!!x.map,ot=!!x.matcap,pt=!!G,te=pt&&G.isPMREMTexture===!0,de=!!x.aoMap,le=!!x.lightMap,Re=!!x.bumpMap&&x.wireframe===!1,ve=!!x.normalMap,et=!!x.displacementMap,Fe=!!x.emissiveMap,mt=!!x.metalnessMap,gt=!!x.roughnessMap,Et=x.anisotropy>0,F=x.clearcoat>0,Kt=x.diffuseRoughness>0,ht=x.dispersion>0,Lt=x.retroreflectivity>0,ge=x.iridescence>0,Wt=x.sheen>0,Ve=x.transmission>0,Ke=Et&&!!x.anisotropyMap,A=F&&!!x.clearcoatMap,M=F&&!!x.clearcoatNormalMap,B=F&&!!x.clearcoatRoughnessMap,re=Kt&&!!x.diffuseRoughnessMap,Q=ge&&!!x.iridescenceMap,ce=ge&&!!x.iridescenceThicknessMap,xe=Wt&&!!x.sheenColorMap,K=Wt&&!!x.sheenRoughnessMap,J=!!x.specularMap,fe=!!x.specularColorMap,C=!!x.specularIntensityMap,j=Ve&&!!x.transmissionMap,Y=Ve&&!!x.thicknessMap,pe=!!x.gradientMap,oe=!!x.alphaMap,he=x.alphaTest>0,Oe=!!x.alphaHash,rt=!!x.extensions,ae=On;x.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(ae=n.toneMapping);let ze=te?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,st={shaderID:se,shaderType:x.type,shaderName:x.name,vertexShader:$e,fragmentShader:Z,defines:x.defines,customVertexShaderID:ye,customFragmentShaderID:Ie,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:kt,batchingColor:kt&&U._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&U.instanceColor!==null,instancingMorph:Ge&&U.morphTexture!==null,outputColorSpace:He===null?n.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ye,matcap:ot,envMap:pt,envMapMode:pt&&G.mapping,envMapPMREM:te,envMapMaxLod:te?ze.length-1:null,envMapSize:te?ze[0].width:null,aoMap:de,lightMap:le,bumpMap:Re,normalMap:ve,displacementMap:et,emissiveMap:Fe,normalMapObjectSpace:ve&&x.normalMapType===Fp,normalMapTangentSpace:ve&&x.normalMapType===Kc,packedNormalMap:ve&&x.normalMapType===Kc&&OM(x.normalMap.format),metalnessMap:mt,roughnessMap:gt,anisotropy:Et,anisotropyMap:Ke,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:B,diffuseRoughness:Kt,diffuseRoughnessMap:re,dispersion:ht,retroreflection:Lt,iridescence:ge,iridescenceMap:Q,iridescenceThicknessMap:ce,sheen:Wt,sheenColorMap:xe,sheenRoughnessMap:K,specularMap:J,specularColorMap:fe,specularIntensityMap:C,transmission:Ve,transmissionMap:j,thicknessMap:Y,gradientMap:pe,opaque:x.transparent===!1&&x.blending===sa&&x.alphaToCoverage===!1,alphaMap:oe,alphaTest:he,alphaHash:Oe,combine:x.combine,mapUv:Ye&&f(x.map.channel),aoMapUv:de&&f(x.aoMap.channel),lightMapUv:le&&f(x.lightMap.channel),bumpMapUv:Re&&f(x.bumpMap.channel),normalMapUv:ve&&f(x.normalMap.channel),displacementMapUv:et&&f(x.displacementMap.channel),emissiveMapUv:Fe&&f(x.emissiveMap.channel),metalnessMapUv:mt&&f(x.metalnessMap.channel),roughnessMapUv:gt&&f(x.roughnessMap.channel),anisotropyMapUv:Ke&&f(x.anisotropyMap.channel),clearcoatMapUv:A&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(x.sheenRoughnessMap.channel),specularMapUv:J&&f(x.specularMap.channel),specularColorMapUv:fe&&f(x.specularColorMap.channel),specularIntensityMapUv:C&&f(x.specularIntensityMap.channel),transmissionMapUv:j&&f(x.transmissionMap.channel),thicknessMapUv:Y&&f(x.thicknessMap.channel),alphaMapUv:oe&&f(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ve||Et),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!P.attributes.uv&&(Ye||oe),fog:!!W,useFog:x.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&ve===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Se,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:Ce,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:O.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:Ye&&x.map.isVideoTexture===!0&&vt.getTransfer(x.map.colorSpace)===Ct,decodeVideoTextureEmissive:Fe&&x.emissiveMap.isVideoTexture===!0&&vt.getTransfer(x.emissiveMap.colorSpace)===Ct,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===li,flipSided:x.side===_n,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:rt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&x.extensions.multiDraw===!0||kt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return st.vertexUv1s=l.has(1),st.vertexUv2s=l.has(2),st.vertexUv3s=l.has(3),l.clear(),st}function _(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)E.push(L),E.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(p(E,x),m(E,x),E.push(n.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function p(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function m(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let E=d[x.type],L;if(E){let R=Li[E];L=Jc.clone(R.uniforms)}else L=x.uniforms;return L}function b(x,E){let L=h.get(E);return L!==void 0?++L.usedTimes:(L=new UM(n,E,x,s),c.push(L),h.set(E,L)),L}function y(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:b,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:w}}function BM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function zM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ym(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Mm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,_,p,m){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:m},n[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=p,v.group=m),e++,v}function l(d,f,g,_,p,m,v){v.reversedDepth===!0&&(p=-p);let b=o(d,f,g,_,p,m);g.transmission>0?i.push(b):g.transparent===!0?s.push(b):t.push(b)}function c(d,f,g,_,p,m){let v=o(d,f,g,_,p,m);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||zM),i.length>1&&i.sort(f||ym),s.length>1&&s.sort(f||ym)}function u(){for(let d=e,f=n.length;d<f;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function HM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Mm,n.set(i,[a])):s>=r.length?(a=new Mm,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function GM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Je};break;case"SpotLight":t={position:new I,direction:new I,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function VM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var WM=0;function XM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $M(n){let e=new GM,t=VM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let s=new I,r=new yt,a=new yt;function o(c){let h=0,u=0,d=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,v=0,b=0,y=0,T=0,w=0,x=0,E=0,L=0,R=0;c.sort(XM);for(let O=0,W=c.length;O<W;O++){let P=c[O],H=P.color,q=P.intensity,G=P.distance,se=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===As?se=P.shadow.map.texture:se=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=H.r*q,u+=H.g*q,d+=H.b*q;else if(P.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(P.sh.coefficients[X],q);R++}else if(P.isSunLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ee=P.shadow,ne=t.get(P);ne.shadowIntensity=ee.intensity,ne.shadowBias=ee.bias,ne.shadowNormalBias=ee.normalBias,ne.shadowRadius=ee.radius,ne.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),i.sunShadow[g]=ne,i.sunShadowMap[g]=se;let Ce=ee.getViewportCount();for(let $e=0;$e<Ce;$e++)i.sunShadowMatrix[_+$e]=ee.getMatrix($e),i.sunShadowCascade[_+$e]=ee._cascadeData[$e];_+=Ce,g++}i.sun[f]=X,f++}else if(P.isDirectionalLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ee=P.shadow,ne=t.get(P);ne.shadowIntensity=ee.intensity,ne.shadowBias=ee.bias,ne.shadowNormalBias=ee.normalBias,ne.shadowRadius=ee.radius,ne.shadowMapSize=ee.mapSize,i.directionalShadow[p]=ne,i.directionalShadowMap[p]=se,i.directionalShadowMatrix[p]=P.shadow.matrix,T++}i.directional[p]=X,p++}else if(P.isSpotLight){let X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(H).multiplyScalar(q),X.distance=G,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,i.spot[v]=X;let ee=P.shadow;if(P.map&&(i.spotLightMap[E]=P.map,E++,ee.updateMatrices(P),P.castShadow&&L++),i.spotLightMatrix[v]=ee.matrix,P.castShadow){let ne=t.get(P);ne.shadowIntensity=ee.intensity,ne.shadowBias=ee.bias,ne.shadowNormalBias=ee.normalBias,ne.shadowRadius=ee.radius,ne.shadowMapSize=ee.mapSize,i.spotShadow[v]=ne,i.spotShadowMap[v]=se,x++}v++}else if(P.isRectAreaLight){let X=e.get(P);X.color.copy(H).multiplyScalar(q),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),i.rectArea[b]=X,b++}else if(P.isPointLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let ee=P.shadow,ne=t.get(P);ne.shadowIntensity=ee.intensity,ne.shadowBias=ee.bias,ne.shadowNormalBias=ee.normalBias,ne.shadowRadius=ee.radius,ne.shadowMapSize=ee.mapSize,ne.shadowCameraNear=ee.camera.near,ne.shadowCameraFar=ee.camera.far,i.pointShadow[m]=ne,i.pointShadowMap[m]=se,i.pointShadowMatrix[m]=P.shadow.matrix,w++}i.point[m]=X,m++}else if(P.isHemisphereLight){let X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(q),X.groundColor.copy(P.groundColor).multiplyScalar(q),i.hemi[y]=X,y++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let U=i.hash;(U.sunLength!==f||U.directionalLength!==p||U.pointLength!==m||U.spotLength!==v||U.rectAreaLength!==b||U.hemiLength!==y||U.numSunShadows!==g||U.numDirectionalShadows!==T||U.numPointShadows!==w||U.numSpotShadows!==x||U.numSpotMaps!==E||U.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=p,i.spot.length=v,i.rectArea.length=b,i.point.length=m,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-L,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=R,U.sunLength=f,U.directionalLength=p,U.pointLength=m,U.spotLength=v,U.rectAreaLength=b,U.hemiLength=y,U.numSunShadows=g,U.numDirectionalShadows=T,U.numPointShadows=w,U.numSpotShadows=x,U.numSpotMaps=E,U.numLightProbes=R,i.version=WM++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,p=0,m=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let y=c[v];if(y.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(y.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let T=i.rectArea[_];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let T=i.hemi[p];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function Sm(n){let e=new $M(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function qM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Sm(n),e.set(s,[o])):r>=a.length?(o=new Sm(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var YM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ZM=`uniform sampler2D shadow_pass;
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
}`,KM=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],JM=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],bm=new yt,Eo=new I,ad=new I;function jM(n,e,t){let i=new ys,s=new ue,r=new ue,a=new Ht,o=new Jl,l=new jl,c={},h=t.maxTextureSize,u={[Ts]:_n,[_n]:Ts,[li]:li},d=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:YM,fragmentShader:ZM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new rn;g.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new en(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sr;let m=this.type;this.render=function(w,x,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===fp&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sr);let L=n.getRenderTarget(),R=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),O=n.state;O.setBlending(rr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let W=m!==this.type;W&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(H=>H.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,H=w.length;P<H;P++){let q=w[P],G=q.shadow;if(G===void 0){We("WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let se=G.getFrameExtents();s.multiply(se),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,G.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||W===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===ia){if(q.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new xn(s.x,s.y,{format:As,type:Mi,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),G.map.texture.name=q.name+".shadowMap",G.map.depthTexture=new Ki(s.x,s.y,ci),G.map.depthTexture.name=q.name+".shadowMapDepth",G.map.depthTexture.format=qi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=dn,G.map.depthTexture.magFilter=dn}else q.isPointLight?(G.map=new To(s.x),G.map.depthTexture=new ja(s.x,yi)):(G.map=new xn(s.x,s.y),G.map.depthTexture=new Ki(s.x,s.y,yi)),G.map.depthTexture.name=q.name+".shadowMap",G.map.depthTexture.format=qi,this.type===sr?(G.map.depthTexture.compareFunction=X?qu:$u,G.map.depthTexture.minFilter=Pn,G.map.depthTexture.magFilter=Pn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=dn,G.map.depthTexture.magFilter=dn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let ee=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();q.isPointLight!==!0&&G.updateMatrices(q,E);let ne=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:E.layers;for(let Ce=0;Ce<ee;Ce++){let $e=G.getCamera(Ce);if(q.isPointLight){let Z=G.camera,ye=G.matrix,Ie=q.distance||Z.far;Ie!==Z.far&&(Z.far=Ie,Z.updateProjectionMatrix()),Eo.setFromMatrixPosition(q.matrixWorld),Z.position.copy(Eo),ad.copy(Z.position),ad.add(KM[Ce]),Z.up.copy(JM[Ce]),Z.lookAt(ad),Z.updateMatrixWorld(),ye.makeTranslation(-Eo.x,-Eo.y,-Eo.z),bm.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(bm,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,Ce),n.clear();else{Ce===0&&(n.setRenderTarget(G.map),n.clear());let Z=G.getViewport(Ce);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),O.viewport(a)}i=G.getFrustum(Ce),y(x,E,$e,q,ne,this.type)}G.isPointLightShadow!==!0&&this.type===ia&&v(G,E),G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(L,R,U)};function v(w,x){let E=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new xn(s.x,s.y,{format:As,type:Mi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(x,null,E,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(x,null,E,f,_,null)}function b(w,x,E,L){let R=null,U=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)R=U;else if(R=E.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=R.uuid,W=x.uuid,P=c[O];P===void 0&&(P={},c[O]=P);let H=P[W];H===void 0&&(H=R.clone(),P[W]=H,x.addEventListener("dispose",T)),R=H}if(R.visible=x.visible,R.wireframe=x.wireframe,L===ia?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=n.properties.get(R);O.light=E}return R}function y(w,x,E,L,R,U){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&U===ia)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let P=e.update(w),H=w.material;if(Array.isArray(H)){let q=P.groups;for(let G=0,se=q.length;G<se;G++){let X=q[G],ee=H[X.materialIndex];if(ee&&ee.visible){let ne=b(w,ee,L,U);w.onBeforeShadow(n,w,x,E,P,ne,X),n.renderBufferDirect(E,null,P,ne,w,X),w.onAfterShadow(n,w,x,E,P,ne,X)}}}else if(H.visible){let q=b(w,H,L,U);w.onBeforeShadow(n,w,x,E,P,q,null),n.renderBufferDirect(E,null,P,q,w,null),w.onAfterShadow(n,w,x,E,P,q,null)}}let W=w.children;for(let P=0,H=W.length;P<H;P++)y(W[P],x,E,L,R,U)}function T(w){w.target.removeEventListener("dispose",T);for(let E in c){let L=c[E],R=w.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function QM(n,e){function t(){let C=!1,j=new Ht,Y=null,pe=new Ht(0,0,0,0);return{setMask:function(oe){Y!==oe&&!C&&(n.colorMask(oe,oe,oe,oe),Y=oe)},setLocked:function(oe){C=oe},setClear:function(oe,he,Oe,rt,ae){ae===!0&&(oe*=rt,he*=rt,Oe*=rt),j.set(oe,he,Oe,rt),pe.equals(j)===!1&&(n.clearColor(oe,he,Oe,rt),pe.copy(j))},reset:function(){C=!1,Y=null,pe.set(-1,0,0,0)}}}function i(){let C=!1,j=!1,Y=null,pe=null,oe=null;return{setReversed:function(he){if(j!==he){let Oe=e.get("EXT_clip_control");he?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),j=he;let rt=oe;oe=null,this.setClear(rt)}},getReversed:function(){return j},setTest:function(he){he?Se(n.DEPTH_TEST):Ge(n.DEPTH_TEST)},setMask:function(he){Y!==he&&!C&&(n.depthMask(he),Y=he)},setFunc:function(he){if(j&&(he=qp[he]),pe!==he){switch(he){case Al:n.depthFunc(n.NEVER);break;case Rl:n.depthFunc(n.ALWAYS);break;case Cl:n.depthFunc(n.LESS);break;case Vr:n.depthFunc(n.LEQUAL);break;case Il:n.depthFunc(n.EQUAL);break;case Pl:n.depthFunc(n.GEQUAL);break;case Ll:n.depthFunc(n.GREATER);break;case Dl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=he}},setLocked:function(he){C=he},setClear:function(he){oe!==he&&(oe=he,j&&(he=1-he),n.clearDepth(he))},reset:function(){C=!1,Y=null,pe=null,oe=null,j=!1}}}function s(){let C=!1,j=null,Y=null,pe=null,oe=null,he=null,Oe=null,rt=null,ae=null;return{setTest:function(ze){C||(ze?Se(n.STENCIL_TEST):Ge(n.STENCIL_TEST))},setMask:function(ze){j!==ze&&!C&&(n.stencilMask(ze),j=ze)},setFunc:function(ze,st,Ee){(Y!==ze||pe!==st||oe!==Ee)&&(n.stencilFunc(ze,st,Ee),Y=ze,pe=st,oe=Ee)},setOp:function(ze,st,Ee){(he!==ze||Oe!==st||rt!==Ee)&&(n.stencilOp(ze,st,Ee),he=ze,Oe=st,rt=Ee)},setLocked:function(ze){C=ze},setClear:function(ze){ae!==ze&&(n.clearStencil(ze),ae=ze)},reset:function(){C=!1,j=null,Y=null,pe=null,oe=null,he=null,Oe=null,rt=null,ae=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],_=null,p=!1,m=null,v=null,b=null,y=null,T=null,w=null,x=null,E=new Je(0,0,0),L=0,R=!1,U=null,O=null,W=null,P=null,H=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,se=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=se>=1):X.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=se>=2);let ee=null,ne={},Ce=n.getParameter(n.SCISSOR_BOX),$e=n.getParameter(n.VIEWPORT),Z=new Ht().fromArray(Ce),ye=new Ht().fromArray($e);function Ie(C,j,Y,pe){let oe=new Uint8Array(4),he=n.createTexture();n.bindTexture(C,he),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Oe=0;Oe<Y;Oe++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(j+Oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return he}let He={};He[n.TEXTURE_2D]=Ie(n.TEXTURE_2D,n.TEXTURE_2D,1),He[n.TEXTURE_CUBE_MAP]=Ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[n.TEXTURE_2D_ARRAY]=Ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),He[n.TEXTURE_3D]=Ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Se(n.DEPTH_TEST),a.setFunc(Vr),Re(!1),ve(Tu),Se(n.CULL_FACE),de(rr);function Se(C){h[C]!==!0&&(n.enable(C),h[C]=!0)}function Ge(C){h[C]!==!1&&(n.disable(C),h[C]=!1)}function kt(C,j){return d[C]!==j?(n.bindFramebuffer(C,j),d[C]=j,C===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=j),C===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=j),!0):!1}function Ye(C,j){let Y=g,pe=!1;if(C){Y=f.get(j),Y===void 0&&(Y=[],f.set(j,Y));let oe=C.textures;if(Y.length!==oe.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let he=0,Oe=oe.length;he<Oe;he++)Y[he]=n.COLOR_ATTACHMENT0+he;Y.length=oe.length,pe=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,pe=!0);pe&&n.drawBuffers(Y)}function ot(C){return _!==C?(n.useProgram(C),_=C,!0):!1}let pt={[ar]:n.FUNC_ADD,[mp]:n.FUNC_SUBTRACT,[gp]:n.FUNC_REVERSE_SUBTRACT};pt[xp]=n.MIN,pt[_p]=n.MAX;let te={[vp]:n.ZERO,[yp]:n.ONE,[Mp]:n.SRC_COLOR,[Iu]:n.SRC_ALPHA,[Ap]:n.SRC_ALPHA_SATURATE,[wp]:n.DST_COLOR,[bp]:n.DST_ALPHA,[Sp]:n.ONE_MINUS_SRC_COLOR,[Pu]:n.ONE_MINUS_SRC_ALPHA,[Tp]:n.ONE_MINUS_DST_COLOR,[Ep]:n.ONE_MINUS_DST_ALPHA,[Rp]:n.CONSTANT_COLOR,[Cp]:n.ONE_MINUS_CONSTANT_COLOR,[Ip]:n.CONSTANT_ALPHA,[Pp]:n.ONE_MINUS_CONSTANT_ALPHA};function de(C,j,Y,pe,oe,he,Oe,rt,ae,ze){if(C===rr){p===!0&&(Ge(n.BLEND),p=!1);return}if(p===!1&&(Se(n.BLEND),p=!0),C!==pp){if(C!==m||ze!==R){if((v!==ar||T!==ar)&&(n.blendEquation(n.FUNC_ADD),v=ar,T=ar),ze)switch(C){case sa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Au:n.blendFunc(n.ONE,n.ONE);break;case Ru:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ze("WebGLState: Invalid blending: ",C);break}else switch(C){case sa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Au:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ru:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cu:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",C);break}b=null,y=null,w=null,x=null,E.set(0,0,0),L=0,m=C,R=ze}return}oe=oe||j,he=he||Y,Oe=Oe||pe,(j!==v||oe!==T)&&(n.blendEquationSeparate(pt[j],pt[oe]),v=j,T=oe),(Y!==b||pe!==y||he!==w||Oe!==x)&&(n.blendFuncSeparate(te[Y],te[pe],te[he],te[Oe]),b=Y,y=pe,w=he,x=Oe),(rt.equals(E)===!1||ae!==L)&&(n.blendColor(rt.r,rt.g,rt.b,ae),E.copy(rt),L=ae),m=C,R=!1}function le(C,j){C.side===li?Ge(n.CULL_FACE):Se(n.CULL_FACE);let Y=C.side===_n;j&&(Y=!Y),Re(Y),C.blending===sa&&C.transparent===!1?de(rr):de(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let pe=C.stencilWrite;o.setTest(pe),pe&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Fe(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?Se(n.SAMPLE_ALPHA_TO_COVERAGE):Ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function Re(C){U!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),U=C)}function ve(C){C!==up?(Se(n.CULL_FACE),C!==O&&(C===Tu?n.cullFace(n.BACK):C===dp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ge(n.CULL_FACE),O=C}function et(C){C!==W&&(G&&n.lineWidth(C),W=C)}function Fe(C,j,Y){C?(Se(n.POLYGON_OFFSET_FILL),(P!==j||H!==Y)&&(P=j,H=Y,a.getReversed()&&(j=-j,Y=-Y),n.polygonOffset(j,Y))):Ge(n.POLYGON_OFFSET_FILL)}function mt(C){C?Se(n.SCISSOR_TEST):Ge(n.SCISSOR_TEST)}function gt(C){C===void 0&&(C=n.TEXTURE0+q-1),ee!==C&&(n.activeTexture(C),ee=C)}function Et(C,j,Y){Y===void 0&&(ee===null?Y=n.TEXTURE0+q-1:Y=ee);let pe=ne[Y];pe===void 0&&(pe={type:void 0,texture:void 0},ne[Y]=pe),(pe.type!==C||pe.texture!==j)&&(ee!==Y&&(n.activeTexture(Y),ee=Y),n.bindTexture(C,j||He[C]),pe.type=C,pe.texture=j)}function F(){let C=ne[ee];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Kt(){try{n.compressedTexImage2D(...arguments)}catch(C){Ze("WebGLState:",C)}}function ht(){try{n.compressedTexImage3D(...arguments)}catch(C){Ze("WebGLState:",C)}}function Lt(){try{n.texSubImage2D(...arguments)}catch(C){Ze("WebGLState:",C)}}function ge(){try{n.texSubImage3D(...arguments)}catch(C){Ze("WebGLState:",C)}}function Wt(){try{n.compressedTexSubImage2D(...arguments)}catch(C){Ze("WebGLState:",C)}}function Ve(){try{n.compressedTexSubImage3D(...arguments)}catch(C){Ze("WebGLState:",C)}}function Ke(){try{n.texStorage2D(...arguments)}catch(C){Ze("WebGLState:",C)}}function A(){try{n.texStorage3D(...arguments)}catch(C){Ze("WebGLState:",C)}}function M(){try{n.texImage2D(...arguments)}catch(C){Ze("WebGLState:",C)}}function B(){try{n.texImage3D(...arguments)}catch(C){Ze("WebGLState:",C)}}function re(C){return u[C]!==void 0?u[C]:n.getParameter(C)}function Q(C,j){u[C]!==j&&(n.pixelStorei(C,j),u[C]=j)}function ce(C){Z.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),Z.copy(C))}function xe(C){ye.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),ye.copy(C))}function K(C,j){let Y=c.get(j);Y===void 0&&(Y=new WeakMap,c.set(j,Y));let pe=Y.get(C);pe===void 0&&(pe=n.getUniformBlockIndex(j,C.name),n.uniformBlockBinding(j,pe,pe),Y.set(C,pe))}function J(C,j,Y){let oe=c.get(j).get(C);l[oe]!==Y&&(n.bindBufferBase(n.UNIFORM_BUFFER,oe,Y),l[oe]=Y)}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},ee=null,ne={},d={},l={},f=new WeakMap,g=[],_=null,p=!1,m=null,v=null,b=null,y=null,T=null,w=null,x=null,E=new Je(0,0,0),L=0,R=!1,U=null,O=null,W=null,P=null,H=null,Z.set(0,0,n.canvas.width,n.canvas.height),ye.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Se,disable:Ge,bindFramebuffer:kt,drawBuffers:Ye,useProgram:ot,setBlending:de,setMaterial:le,setFlipSided:Re,setCullFace:ve,setLineWidth:et,setPolygonOffset:Fe,setScissorTest:mt,activeTexture:gt,bindTexture:Et,unbindTexture:F,compressedTexImage2D:Kt,compressedTexImage3D:ht,texImage2D:M,texImage3D:B,pixelStorei:Q,getParameter:re,updateUBOMapping:K,uniformBlockBinding:J,texStorage2D:Ke,texStorage3D:A,texSubImage2D:Lt,texSubImage3D:ge,compressedTexSubImage2D:Wt,compressedTexSubImage3D:Ve,scissor:ce,viewport:xe,reset:fe}}function e1(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,_=new FinalizationRegistry(A=>g.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,M){return p?new OffscreenCanvas(A,M):Va("canvas")}function v(A,M,B){let re=1,Q=Ke(A);if((Q.width>B||Q.height>B)&&(re=B/Math.max(Q.width,Q.height)),re<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ce=Math.floor(re*Q.width),xe=Math.floor(re*Q.height);d===void 0&&(d=m(ce,xe));let K=M?m(ce,xe):d;return K.width=ce,K.height=xe,K.getContext("2d").drawImage(A,0,0,ce,xe),We("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ce+"x"+xe+")."),K}else return"data"in A&&We("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function b(A){return A.generateMipmaps}function y(A){n.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(A,M,B,re,Q,ce=!1){if(A!==null){if(n[A]!==void 0)return n[A];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let xe;re&&(xe=e.get("EXT_texture_norm16"),xe||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=M;if(M===n.RED&&(B===n.FLOAT&&(K=n.R32F),B===n.HALF_FLOAT&&(K=n.R16F),B===n.UNSIGNED_BYTE&&(K=n.R8),B===n.UNSIGNED_SHORT&&xe&&(K=xe.R16_EXT),B===n.SHORT&&xe&&(K=xe.R16_SNORM_EXT)),M===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(K=n.R8UI),B===n.UNSIGNED_SHORT&&(K=n.R16UI),B===n.UNSIGNED_INT&&(K=n.R32UI),B===n.BYTE&&(K=n.R8I),B===n.SHORT&&(K=n.R16I),B===n.INT&&(K=n.R32I)),M===n.RG&&(B===n.FLOAT&&(K=n.RG32F),B===n.HALF_FLOAT&&(K=n.RG16F),B===n.UNSIGNED_BYTE&&(K=n.RG8),B===n.UNSIGNED_SHORT&&xe&&(K=xe.RG16_EXT),B===n.SHORT&&xe&&(K=xe.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(K=n.RG8UI),B===n.UNSIGNED_SHORT&&(K=n.RG16UI),B===n.UNSIGNED_INT&&(K=n.RG32UI),B===n.BYTE&&(K=n.RG8I),B===n.SHORT&&(K=n.RG16I),B===n.INT&&(K=n.RG32I)),M===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(K=n.RGB8UI),B===n.UNSIGNED_SHORT&&(K=n.RGB16UI),B===n.UNSIGNED_INT&&(K=n.RGB32UI),B===n.BYTE&&(K=n.RGB8I),B===n.SHORT&&(K=n.RGB16I),B===n.INT&&(K=n.RGB32I)),M===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),B===n.UNSIGNED_INT&&(K=n.RGBA32UI),B===n.BYTE&&(K=n.RGBA8I),B===n.SHORT&&(K=n.RGBA16I),B===n.INT&&(K=n.RGBA32I)),M===n.RGB&&(B===n.UNSIGNED_SHORT&&xe&&(K=xe.RGB16_EXT),B===n.SHORT&&xe&&(K=xe.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),M===n.RGBA){let J=ce?Ga:vt.getTransfer(Q);B===n.FLOAT&&(K=n.RGBA32F),B===n.HALF_FLOAT&&(K=n.RGBA16F),B===n.UNSIGNED_BYTE&&(K=J===Ct?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&xe&&(K=xe.RGBA16_EXT),B===n.SHORT&&xe&&(K=xe.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(A,M){let B;return A?M===null||M===yi||M===lr?B=n.DEPTH24_STENCIL8:M===ci?B=n.DEPTH32F_STENCIL8:M===aa&&(B=n.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===yi||M===lr?B=n.DEPTH_COMPONENT24:M===ci?B=n.DEPTH_COMPONENT32F:M===aa&&(B=n.DEPTH_COMPONENT16),B}function E(A,M){return b(A)===!0||A.isFramebufferTexture&&A.minFilter!==dn&&A.minFilter!==Pn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function L(A){let M=new WeakRef(A);i.get(A).__ref=M,g.add(M),_.register(A,M,M)}function R(A){let M=i.get(A).__ref;M!==void 0&&(g.delete(M),_.unregister(M))}function U(A){W(A.target)}function O(A){P(A.target)}function W(A){A.removeEventListener("dispose",U),R(A),q(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function P(A){A.removeEventListener("dispose",O),R(A),se(A)}function H(){for(let A of g){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?P(M):W(M))}g.clear(),u.clear()}function q(A){let M=i.get(A);if(M.__webglInit===void 0)return;let B=A.source,re=f.get(B);if(re){let Q=re[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&G(A),Object.keys(re).length===0&&f.delete(B)}i.remove(A)}function G(A){let M=i.get(A);n.deleteTexture(M.__webglTexture);let B=A.source,re=f.get(B);delete re[M.__cacheKey],a.memory.textures--}function se(A){let M=i.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let B=A.depthTexture;if(B&&B.renderTarget===A&&W(B),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let ce=0;ce<M.__webglFramebuffer[Q].length;ce++)n.deleteFramebuffer(M.__webglFramebuffer[Q][ce]);else n.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)n.deleteFramebuffer(M.__webglFramebuffer[Q]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let re=A.textures;for(let Q=0,ce=re.length;Q<ce;Q++){let xe=i.get(re[Q]);xe.__webglTexture&&(n.deleteTexture(xe.__webglTexture),a.memory.textures--),i.remove(re[Q])}i.remove(A)}let X=0;function ee(){X=0}function ne(){return X}function Ce(A){X=A}function $e(){let A=X;return A>=s.maxTextures&&We("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,A}function Z(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function ye(A,M){let B=i.get(A);if(A.isVideoTexture&&Wt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){let re=A.image;if(re===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{le(B,A,M);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+M)}function Ie(A,M){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){le(B,A,M);return}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+M)}function He(A,M){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){le(B,A,M);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+M)}function Se(A,M){let B=i.get(A);if(A.version>0&&B.__version!==A.version){Re(B,A,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+M)}let Ge={[xs]:n.REPEAT,[Ci]:n.CLAMP_TO_EDGE,[Nl]:n.MIRRORED_REPEAT},kt={[dn]:n.NEAREST,[Np]:n.NEAREST_MIPMAP_NEAREST,[go]:n.NEAREST_MIPMAP_LINEAR,[Pn]:n.LINEAR,[dc]:n.LINEAR_MIPMAP_NEAREST,[es]:n.LINEAR_MIPMAP_LINEAR},Ye={[kp]:n.NEVER,[Yu]:n.ALWAYS,[Bp]:n.LESS,[$u]:n.LEQUAL,[zp]:n.EQUAL,[qu]:n.GEQUAL,[Hp]:n.GREATER,[Gp]:n.NOTEQUAL};function ot(A,M){if(M.type===ci&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Pn||M.magFilter===dc||M.magFilter===go||M.magFilter===es||M.minFilter===Pn||M.minFilter===dc||M.minFilter===go||M.minFilter===es)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,Ge[M.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Ge[M.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Ge[M.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,kt[M.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,kt[M.minFilter]),M.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Ye[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===dn||M.minFilter!==go&&M.minFilter!==es||M.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function pt(A,M){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",U),L(M));let re=M.source,Q=f.get(re);Q===void 0&&(Q={},f.set(re,Q));let ce=Z(M);if(ce!==A.__cacheKey){Q[ce]===void 0&&(Q[ce]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[ce].usedTimes++;let xe=Q[A.__cacheKey];xe!==void 0&&(Q[A.__cacheKey].usedTimes--,xe.usedTimes===0&&G(M)),A.__cacheKey=ce,A.__webglTexture=Q[ce].texture}return B}function te(A,M,B){return Math.floor(Math.floor(A/B)/M)}function de(A,M,B,re){let ce=A.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,B,re,M.data);else{ce.sort((C,j)=>C.start-j.start);let xe=0;for(let C=1;C<ce.length;C++){let j=ce[xe],Y=ce[C],pe=j.start+j.count,oe=te(Y.start,M.width,4),he=te(j.start,M.width,4);Y.start<=pe+1&&oe===he&&te(Y.start+Y.count-1,M.width,4)===oe?j.count=Math.max(j.count,Y.start+Y.count-j.start):(++xe,ce[xe]=Y)}ce.length=xe+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let C=0,j=ce.length;C<j;C++){let Y=ce[C],pe=Math.floor(Y.start/4),oe=Math.ceil(Y.count/4),he=pe%M.width,Oe=Math.floor(pe/M.width),rt=oe,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,he),t.pixelStorei(n.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(n.TEXTURE_2D,0,he,Oe,rt,ae,B,re,M.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function le(A,M,B){let re=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(re=n.TEXTURE_3D);let Q=pt(A,M),ce=M.source;t.bindTexture(re,A.__webglTexture,n.TEXTURE0+B);let xe=i.get(ce);if(ce.version!==xe.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ae=vt.getPrimaries(vt.workingColorSpace),ze=M.colorSpace===ns?null:vt.getPrimaries(M.colorSpace),st=M.colorSpace===ns||ae===ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let J=v(M.image,!1,s.maxTextureSize);J=Ve(M,J);let fe=r.convert(M.format,M.colorSpace),C=r.convert(M.type),j=w(M.internalFormat,fe,C,M.normalized,M.colorSpace,M.isVideoTexture);ot(re,M);let Y,pe=M.mipmaps,oe=M.isVideoTexture!==!0,he=xe.__version===void 0||Q===!0,Oe=ce.dataReady,rt=E(M,J);if(M.isDepthTexture)j=x(M.format===ts,M.type),he&&(oe?t.texStorage2D(n.TEXTURE_2D,1,j,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,j,J.width,J.height,0,fe,C,null));else if(M.isDataTexture)if(pe.length>0){oe&&he&&t.texStorage2D(n.TEXTURE_2D,rt,j,pe[0].width,pe[0].height);for(let ae=0,ze=pe.length;ae<ze;ae++)Y=pe[ae],oe?Oe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Y.width,Y.height,fe,C,Y.data):t.texImage2D(n.TEXTURE_2D,ae,j,Y.width,Y.height,0,fe,C,Y.data);M.generateMipmaps=!1}else oe?(he&&t.texStorage2D(n.TEXTURE_2D,rt,j,J.width,J.height),Oe&&de(M,J,fe,C)):t.texImage2D(n.TEXTURE_2D,0,j,J.width,J.height,0,fe,C,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){oe&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,rt,j,pe[0].width,pe[0].height,J.depth);for(let ae=0,ze=pe.length;ae<ze;ae++)if(Y=pe[ae],M.format!==Si)if(fe!==null)if(oe){if(Oe)if(M.layerUpdates.size>0){let st=sd(Y.width,Y.height,M.format,M.type);for(let Ee of M.layerUpdates){let It=Y.data.subarray(Ee*st/Y.data.BYTES_PER_ELEMENT,(Ee+1)*st/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,Ee,Y.width,Y.height,1,fe,It)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Y.width,Y.height,J.depth,fe,Y.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,j,Y.width,Y.height,J.depth,0,Y.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Oe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Y.width,Y.height,J.depth,fe,C,Y.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,j,Y.width,Y.height,J.depth,0,fe,C,Y.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{oe&&he&&t.texStorage2D(n.TEXTURE_2D,rt,j,pe[0].width,pe[0].height);for(let ae=0,ze=pe.length;ae<ze;ae++)Y=pe[ae],M.format!==Si?fe!==null?oe?Oe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,Y.width,Y.height,fe,Y.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,j,Y.width,Y.height,0,Y.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Oe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Y.width,Y.height,fe,C,Y.data):t.texImage2D(n.TEXTURE_2D,ae,j,Y.width,Y.height,0,fe,C,Y.data)}else if(M.isDataArrayTexture)if(oe){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,rt,j,J.width,J.height,J.depth),Oe)if(M.layerUpdates.size>0){let ae=sd(J.width,J.height,M.format,M.type);for(let ze of M.layerUpdates){let st=J.data.subarray(ze*ae/J.data.BYTES_PER_ELEMENT,(ze+1)*ae/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ze,J.width,J.height,1,fe,C,st)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,fe,C,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,j,J.width,J.height,J.depth,0,fe,C,J.data);else if(M.isData3DTexture)oe?(he&&t.texStorage3D(n.TEXTURE_3D,rt,j,J.width,J.height,J.depth),Oe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,fe,C,J.data)):t.texImage3D(n.TEXTURE_3D,0,j,J.width,J.height,J.depth,0,fe,C,J.data);else if(M.isFramebufferTexture){if(he)if(oe)t.texStorage2D(n.TEXTURE_2D,rt,j,J.width,J.height);else{let ae=J.width,ze=J.height;for(let st=0;st<rt;st++)t.texImage2D(n.TEXTURE_2D,st,j,ae,ze,0,fe,C,null),ae>>=1,ze>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let ae=n.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),J.parentNode!==ae){ae.appendChild(J),u.add(M),ae.onpaint=ze=>{let st=ze.changedElements;for(let Ee of u)st.includes(Ee.image)&&(Ee.needsUpdate=!0)},ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,J);else{let st=n.RGBA,Ee=n.RGBA,It=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,st,Ee,It,J)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pe.length>0){if(oe&&he){let ae=Ke(pe[0]);t.texStorage2D(n.TEXTURE_2D,rt,j,ae.width,ae.height)}for(let ae=0,ze=pe.length;ae<ze;ae++)Y=pe[ae],oe?Oe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,fe,C,Y):t.texImage2D(n.TEXTURE_2D,ae,j,fe,C,Y);M.generateMipmaps=!1}else if(oe){if(he){let ae=Ke(J);t.texStorage2D(n.TEXTURE_2D,rt,j,ae.width,ae.height)}Oe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,C,J)}else t.texImage2D(n.TEXTURE_2D,0,j,fe,C,J);b(M)&&M.mipmapsAutoUpdate===!0&&y(re),xe.__version=ce.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Re(A,M,B){if(M.image.length!==6)return;let re=pt(A,M),Q=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+B);let ce=i.get(Q);if(Q.version!==ce.__version||re===!0){t.activeTexture(n.TEXTURE0+B);let xe=vt.getPrimaries(vt.workingColorSpace),K=M.colorSpace===ns?null:vt.getPrimaries(M.colorSpace),J=M.colorSpace===ns||xe===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let fe=M.isCompressedTexture||M.image[0].isCompressedTexture,C=M.image[0]&&M.image[0].isDataTexture,j=[];for(let Ee=0;Ee<6;Ee++)!fe&&!C?j[Ee]=v(M.image[Ee],!0,s.maxCubemapSize):j[Ee]=C?M.image[Ee].image:M.image[Ee],j[Ee]=Ve(M,j[Ee]);let Y=j[0],pe=r.convert(M.format,M.colorSpace),oe=r.convert(M.type),he=w(M.internalFormat,pe,oe,M.normalized,M.colorSpace),Oe=M.isVideoTexture!==!0,rt=ce.__version===void 0||re===!0,ae=Q.dataReady,ze=E(M,Y);ot(n.TEXTURE_CUBE_MAP,M);let st;if(M.isDepthTexture){if(he=x(M.format===ts,M.type),rt)if(Oe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,he,Y.width,Y.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,he,Y.width,Y.height,0,pe,oe,null)}else if(fe){Oe&&rt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ze,he,Y.width,Y.height);for(let Ee=0;Ee<6;Ee++){st=j[Ee].mipmaps;for(let It=0;It<st.length;It++){let cn=st[It];M.format!==Si?pe!==null?Oe?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,It,0,0,cn.width,cn.height,pe,cn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,It,he,cn.width,cn.height,0,cn.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,It,0,0,cn.width,cn.height,pe,oe,cn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,It,he,cn.width,cn.height,0,pe,oe,cn.data)}}}else{if(st=M.mipmaps,Oe&&rt){st.length>0&&ze++;let Ee=Ke(j[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ze,he,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(C){Oe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,j[Ee].width,j[Ee].height,pe,oe,j[Ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,he,j[Ee].width,j[Ee].height,0,pe,oe,j[Ee].data);for(let It=0;It<st.length;It++){let cs=st[It].image[Ee].image;Oe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,It+1,0,0,cs.width,cs.height,pe,oe,cs.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,It+1,he,cs.width,cs.height,0,pe,oe,cs.data)}}else{Oe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,pe,oe,j[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,he,pe,oe,j[Ee]);for(let It=0;It<st.length;It++){let cn=st[It];Oe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,It+1,0,0,pe,oe,cn.image[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,It+1,he,pe,oe,cn.image[Ee])}}}b(M)&&M.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),ce.__version=Q.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function ve(A,M,B,re,Q,ce){let xe=r.convert(B.format,B.colorSpace),K=r.convert(B.type),J=w(B.internalFormat,xe,K,B.normalized,B.colorSpace),fe=i.get(M),C=i.get(B);if(C.__renderTarget=M,!fe.__hasExternalTextures){let j=Math.max(1,M.width>>ce),Y=Math.max(1,M.height>>ce);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,ce,J,j,Y,M.depth,0,xe,K,null):t.texImage2D(Q,ce,J,j,Y,0,xe,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),ge(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,Q,C.__webglTexture,0,Lt(M)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,Q,C.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function et(A,M,B){if(n.bindRenderbuffer(n.RENDERBUFFER,A),M.depthBuffer){let re=M.depthTexture,Q=re&&re.isDepthTexture?re.type:null,ce=x(M.stencilBuffer,Q),xe=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(M),ce,M.width,M.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(M),ce,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ce,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,A)}else{let re=M.textures;for(let Q=0;Q<re.length;Q++){let ce=re[Q],xe=r.convert(ce.format,ce.colorSpace),K=r.convert(ce.type),J=w(ce.internalFormat,xe,K,ce.normalized,ce.colorSpace);ge(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(M),J,M.width,M.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(M),J,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,J,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Fe(A,M,B){let re=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(M.depthTexture);Q.__renderTarget=M;let ce=re?M.depthTexture.image[0]:M.depthTexture.image;(!Q.__webglTexture||ce.width!==M.width||ce.height!==M.height)&&(ce.width=M.width,ce.height=M.height,M.depthTexture.needsUpdate=!0),re?Se(M.depthTexture,0):ye(M.depthTexture,0);let xe=Q.__webglTexture,K=Lt(M),J=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,fe=M.depthTexture.format===ts?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===qi)ge(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,J,xe,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,fe,J,xe,0);else if(M.depthTexture.format===ts)ge(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,J,xe,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,fe,J,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(A){let M=i.get(A),B=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let re=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),re){let Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,re.removeEventListener("dispose",Q)};re.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=re}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(B)for(let re=0;re<6;re++)Fe(M.__webglFramebuffer[re],A,re);else A.texture.mipmaps.length>0?Fe(M.__webglFramebuffer[0],A,0):Fe(M.__webglFramebuffer,A,0);else if(B){M.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[re]),M.__webglDepthbuffer[re]===void 0)M.__webglDepthbuffer[re]=n.createRenderbuffer(),et(M.__webglDepthbuffer[re],A,!1);else{let Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=M.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ce)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),et(M.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function gt(A,M,B){let re=i.get(A);M!==void 0&&ve(re.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&mt(A)}function Et(A){let M=A.texture,B=i.get(A),re=i.get(M);A.addEventListener("dispose",O),L(A);let Q=A.textures,ce=A.isWebGLCubeRenderTarget===!0,xe=Q.length>1;if(xe||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=M.version,a.memory.textures++),ce){B.__webglFramebuffer=[];for(let K=0;K<6;K++)if(M.mipmaps.length>0){B.__webglFramebuffer[K]=[];for(let J=0;J<M.mipmaps.length;J++)B.__webglFramebuffer[K][J]=n.createFramebuffer()}else B.__webglFramebuffer[K]=n.createFramebuffer()}else{if(M.mipmaps.length>0){B.__webglFramebuffer=[];for(let K=0;K<M.mipmaps.length;K++)B.__webglFramebuffer[K]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(xe)for(let K=0,J=Q.length;K<J;K++){let fe=i.get(Q[K]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&ge(A)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let J=Q[K];B.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[K]);let fe=r.convert(J.format,J.colorSpace),C=r.convert(J.type),j=w(J.internalFormat,fe,C,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),Y=Lt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,j,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,B.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),et(B.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),ot(n.TEXTURE_CUBE_MAP,M);for(let K=0;K<6;K++)if(M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)ve(B.__webglFramebuffer[K][J],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else ve(B.__webglFramebuffer[K],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);b(M)?y(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let K=0,J=Q.length;K<J;K++){let fe=Q[K],C=i.get(fe),j=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,C.__webglTexture),ot(j,fe),ve(B.__webglFramebuffer,A,fe,n.COLOR_ATTACHMENT0+K,j,0),b(fe)&&y(j)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(K=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,re.__webglTexture),ot(K,M),M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)ve(B.__webglFramebuffer[J],A,M,n.COLOR_ATTACHMENT0,K,J);else ve(B.__webglFramebuffer,A,M,n.COLOR_ATTACHMENT0,K,0);b(M)?y(K):M.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&mt(A)}function F(A){let M=A.textures;for(let B=0,re=M.length;B<re;B++){let Q=M[B];if(b(Q)&&Q.mipmapsAutoUpdate===!0){let ce=T(A),xe=i.get(Q).__webglTexture;t.bindTexture(ce,xe),y(ce),t.unbindTexture()}}}let Kt=[];function ht(A){if(A.samples>0){if(ge(A)===!1){let M=A.textures,B=A.width,re=A.height,Q=n.COLOR_BUFFER_BIT,ce=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(A),K=M.length>1;if(K)for(let fe=0;fe<M.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let fe=0;fe<M.length;fe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[fe]);let C=i.get(M[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,C,0)}n.blitFramebuffer(0,0,B,re,0,0,B,re,Q,n.NEAREST),l===!0&&(Kt.length=0,Kt.push(n.COLOR_ATTACHMENT0+fe),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Kt.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Kt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let fe=0;fe<M.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,xe.__webglColorRenderbuffer[fe]);let C=i.get(M[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,C,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Lt(A){return Math.min(s.maxSamples,A.samples)}function ge(A){let M=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Wt(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Ve(A,M){let B=A.colorSpace,re=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Ha&&B!==ns&&(vt.getTransfer(B)===Ct?(re!==Si||Q!==kn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",B)),M}function Ke(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=$e,this.resetTextureUnits=ee,this.getTextureUnits=ne,this.setTextureUnits=Ce,this.setTexture2D=ye,this.setTexture2DArray=Ie,this.setTexture3D=He,this.setTextureCube=Se,this.rebindTextures=gt,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ge,this.dispose=H}function t1(n,e){function t(i,s=ns){let r,a=vt.getTransfer(s);if(i===kn)return n.UNSIGNED_BYTE;if(i===pc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===mc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zu)return n.BYTE;if(i===Hu)return n.SHORT;if(i===aa)return n.UNSIGNED_SHORT;if(i===fc)return n.INT;if(i===yi)return n.UNSIGNED_INT;if(i===ci)return n.FLOAT;if(i===Mi)return n.HALF_FLOAT;if(i===Wu)return n.ALPHA;if(i===Xu)return n.RGB;if(i===Si)return n.RGBA;if(i===qi)return n.DEPTH_COMPONENT;if(i===ts)return n.DEPTH_STENCIL;if(i===gc)return n.RED;if(i===xc)return n.RED_INTEGER;if(i===As)return n.RG;if(i===_c)return n.RG_INTEGER;if(i===vc)return n.RGBA_INTEGER;if(i===xo||i===_o||i===vo||i===yo)if(a===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yc||i===Mc||i===Sc||i===bc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ec||i===wc||i===Tc||i===Ac||i===Rc||i===Mo||i===Cc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ec||i===wc)return a===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Tc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ac)return r.COMPRESSED_R11_EAC;if(i===Rc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Mo)return r.COMPRESSED_RG11_EAC;if(i===Cc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ic||i===Pc||i===Lc||i===Dc||i===Nc||i===Uc||i===Fc||i===Oc||i===kc||i===Bc||i===zc||i===Hc||i===Gc||i===Vc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ic)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Oc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wc||i===Xc||i===$c)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Wc)return a===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qc||i===Yc||i===So||i===Zc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===qc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===So)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===lr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var n1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i1=`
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

}`,fd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Qa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new oi({vertexShader:n1,fragmentShader:i1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new en(new fn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pd=class extends Ii{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",p=new fd,m={},v=t.getContextAttributes(),b=null,y=null,T=[],w=[],x=new ue,E=null,L=null,R=new Yt;R.viewport=new Ht;let U=new Yt;U.viewport=new Ht;let O=[R,U],W=new cc,P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ye=T[Z];return ye===void 0&&(ye=new Yr,T[Z]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(Z){let ye=T[Z];return ye===void 0&&(ye=new Yr,T[Z]=ye),ye.getGripSpace()},this.getHand=function(Z){let ye=T[Z];return ye===void 0&&(ye=new Yr,T[Z]=ye),ye.getHandSpace()};function q(Z){let ye=w.indexOf(Z.inputSource);if(ye===-1)return;let Ie=T[ye];Ie!==void 0&&(Ie.update(Z.inputSource,Z.frame,c||a),Ie.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",se);for(let Z=0;Z<T.length;Z++){let ye=w[Z];ye!==null&&(w[Z]=null,T[Z].disconnect(ye))}P=null,H=null,p.reset();for(let Z in m)delete m[Z];if(e.setRenderTarget(b),f=null,d=null,u=null,s=null,y=null,$e.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(x.width,x.height,!1),L!==null){let Z=L.camera;Z.fov=L.fov,Z.zoom=L.zoom,Z.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",G),s.addEventListener("inputsourceschange",se),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,He=null,Se=null;v.depth&&(Se=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=v.stencil?ts:qi,He=v.stencil?lr:yi);let Ge={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ge),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new xn(d.textureWidth,d.textureHeight,{format:Si,type:kn,depthTexture:new Ki(d.textureWidth,d.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ie={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new xn(f.framebufferWidth,f.framebufferHeight,{format:Si,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),$e.setContext(s),$e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function se(Z){for(let ye=0;ye<Z.removed.length;ye++){let Ie=Z.removed[ye],He=w.indexOf(Ie);He>=0&&(w[He]=null,T[He].disconnect(Ie))}for(let ye=0;ye<Z.added.length;ye++){let Ie=Z.added[ye],He=w.indexOf(Ie);if(He===-1){for(let Ge=0;Ge<T.length;Ge++)if(Ge>=w.length){w.push(Ie),He=Ge;break}else if(w[Ge]===null){w[Ge]=Ie,He=Ge;break}if(He===-1)break}let Se=T[He];Se&&Se.connect(Ie)}}function X(Z,ye){ye===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ye.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ye=Z.near,Ie=Z.far;p.texture!==null&&(p.depthNear>0&&(ye=p.depthNear),p.depthFar>0&&(Ie=p.depthFar)),W.near=U.near=R.near=ye,W.far=U.far=R.far=Ie,(P!==W.near||H!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),P=W.near,H=W.far),W.layers.mask=Z.layers.mask|6,R.layers.mask=W.layers.mask&-5,U.layers.mask=W.layers.mask&-3;let He=Z.parent,Se=W.cameras;X(W,He);for(let Ge=0;Ge<Se.length;Ge++)X(Se[Ge],He);W.projectionMatrix.copy(R.projectionMatrix),W.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&Z.isPerspectiveCamera&&(L={camera:Z,fov:Z.fov,zoom:Z.zoom}),ee(Z,W,He)};function ee(Z,ye,Ie){Ie===null?Z.matrix.copy(ye.matrixWorld):(Z.matrix.copy(Ie.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ye.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ye.projectionMatrix),Z.projectionMatrixInverse.copy(ye.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Qs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(W)},this.getCameraTexture=function(Z){return m[Z]};let ne=null;function Ce(Z,ye){if(h=ye.getViewerPose(c||a),g=ye,h!==null){let Ie=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let He=!1;Ie.length!==W.cameras.length&&(W.cameras.length=0,He=!0);for(let Ye=0;Ye<Ie.length;Ye++){let ot=Ie[Ye],pt=null;if(f!==null)pt=f.getViewport(ot);else{let de=u.getViewSubImage(d,ot);pt=de.viewport,Ye===0&&(e.setRenderTargetTextures(y,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(y))}let te=O[Ye];te===void 0&&(te=new Yt,te.layers.enable(Ye),te.viewport=new Ht,O[Ye]=te),te.matrix.fromArray(ot.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(ot.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(pt.x,pt.y,pt.width,pt.height),Ye===0&&(W.matrix.copy(te.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),He===!0&&W.cameras.push(te)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Ye=u.getDepthInformation(Ie[0]);Ye&&Ye.isValid&&Ye.texture&&p.init(Ye,s.renderState)}if(Se&&Se.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let Ye=0;Ye<Ie.length;Ye++){let ot=Ie[Ye].camera;if(ot){let pt=m[ot];pt||(pt=new Qa,m[ot]=pt);let te=u.getCameraImage(ot);pt.sourceTexture=te}}}}for(let Ie=0;Ie<T.length;Ie++){let He=w[Ie],Se=T[Ie];He!==null&&Se!==void 0&&Se.update(He,ye,c||a)}ne&&ne(Z,ye),ye.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ye}),g=null}let $e=new Em;$e.setAnimationLoop(Ce),this.setAnimationLoop=function(Z){ne=Z},this.dispose=function(){}}},s1=new yt,Nm=new je;Nm.set(-1,0,0,0,1,0,0,0,1);function r1(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,td(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,b,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,b):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===_n&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===_n&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),b=v.envMap,y=v.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(s1.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Nm),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=b*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===_n&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function a1(n,e,t,i){let s={},r={};function a(v,b){let y=b.program;i.uniformBlockBinding(v,y,s[v.id])}function o(v,b){let y=s[v.id];y===void 0&&(g(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",p));let T=b.program;i.updateUBOMapping(v,T);let w=e.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let b=n.createBuffer(),y=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,y,T),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],y=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let w=0,x=y.length;w<x;w++){let E=y[w];if(Array.isArray(E))for(let L=0,R=E.length;L<R;L++)h(E[L],w,L,T);else h(E,w,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,b,y,T){if(d(v,b,y,T)===!0){let w=v.__offset,x=v.value;if(Array.isArray(x)){let E=0;for(let L=0;L<x.length;L++){let R=x[L],U=_(R,!0);u(R,v.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,v.__data)}}function u(v,b,y){typeof v=="number"||typeof v=="boolean"?b[y]=v:v.isMatrix3?(b[y]=v.elements[0],b[y+1]=v.elements[1],b[y+2]=v.elements[2],b[y+3]=0,b[y+4]=v.elements[3],b[y+5]=v.elements[4],b[y+6]=v.elements[5],b[y+7]=0,b[y+8]=v.elements[6],b[y+9]=v.elements[7],b[y+10]=v.elements[8],b[y+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-y),y):v.toArray(b,y)}function d(v,b,y,T){let w=v.value,x=b+"_"+y;if(Array.isArray(w)){T[x]===void 0&&(T[x]=[]);let E=T[x],L=!1;for(let R=0;R<w.length;R++)f(w[R],E,R)===!0&&(L=!0);return L}return f(w,T,x)}function f(v,b,y){if(b[y]===void 0)return typeof v=="number"||typeof v=="boolean"?b[y]=v:ArrayBuffer.isView(v)?b[y]=v.slice():b[y]=v.clone(),!0;{let T=b[y];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return b[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function g(v){let b=v.uniforms,y=0,T=16;for(let x=0,E=b.length;x<E;x++){let L=Array.isArray(b[x])?b[x]:[b[x]];for(let R=0,U=L.length;R<U;R++){let O=L[R],W=Array.isArray(O.value)?O.value:[O.value],P=Array.isArray(b[x])||Array.isArray(O.value),H=y;for(let G=0,se=W.length;G<se;G++){let X=W[G],ee=_(X,P),ne=y%T,Ce=ne%ee.boundary,$e=ne+Ce;y+=Ce,$e!==0&&T-$e<ee.storage&&(y+=T-$e),G===0&&(H=y),y+=ee.storage}let q=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new q((y-H)/Float32Array.BYTES_PER_ELEMENT),O.__offset=H}}let w=y%T;return w>0&&(y+=T-w),v.__size=y,v.__cache={},this}function _(v,b){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):We("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let b=v.target;b.removeEventListener("dispose",p),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var o1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function l1(){return Pi===null&&(Pi=new Ya(o1,16,16,As,Mi),Pi.name="DFG_LUT",Pi.minFilter=Pn,Pi.magFilter=Pn,Pi.wrapS=Ci,Pi.wrapT=Ci,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var eh=class{constructor(e={}){let{canvas:t=Wp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=kn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=f,p=new Set([vc,_c,xc]),m=new Set([kn,yi,aa,lr,pc,mc]),v=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},T=null,w=null,x=[],E=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,O=null,W=null,P=null,H=null;this._outputColorSpace=Qt;let q=0,G=0,se=null,X=-1,ee=null,ne=new Ht,Ce=new Ht,$e=null,Z=new Je(0),ye=0,Ie=t.width,He=t.height,Se=1,Ge=null,kt=null,Ye=new Ht(0,0,Ie,He),ot=new Ht(0,0,Ie,He),pt=!1,te=new ys,de=new Bl,le=!1,Re=!1,ve=new yt,et=new I,Fe=new Ht,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function Et(){return se===null?Se:1}let F=i;function Kt(S,D){return t.getContext(S,D)}let ht,Lt,ge,Wt,Ve,Ke,A,M,B,re,Q,ce,xe,K,J,fe,C,j,Y,pe,oe,he,Oe;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),F===null){let D="webgl2";if(F=Kt(D,S),F===null)throw Kt(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(S){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Ze("WebGLRenderer: "+S.message),S}function rt(){ht=new vy(F),ht.init(),oe=new t1(F,ht),Lt=new ly(F,ht,e,oe),ge=new QM(F,ht),Lt.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),W=F.createFramebuffer(),P=F.createFramebuffer(),H=F.createFramebuffer(),Wt=new Sy(F),Ve=new BM,Ke=new e1(F,ht,ge,Ve,Lt,oe,Wt),A=new _y(R),M=new Ex(F),he=new ay(F,M),B=new yy(F,M,Wt,he),re=new Ey(F,B,M,he,Wt),j=new by(F,Lt,Ke),J=new cy(Ve),Q=new kM(R,A,ht,Lt,he,J),ce=new r1(R,Ve),xe=new HM,K=new qM(ht),C=new ry(R,A,ge,re,g,l),fe=new jM(R,re,Lt),Oe=new a1(F,Wt,Lt,ge),Y=new oy(F,ht,Wt),pe=new My(F,ht,Wt),Wt.programs=Q.programs,R.capabilities=Lt,R.extensions=ht,R.properties=Ve,R.renderLists=xe,R.shadowMap=fe,R.state=ge,R.info=Wt}_!==kn&&(L=new Ty(_,t.width,t.height,o,s,r));let ae=new pd(R,F);this.xr=ae,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let S=ht.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ht.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(S){S!==void 0&&(Se=S,this.setSize(Ie,He,!1))},this.getSize=function(S){return S.set(Ie,He)},this.setSize=function(S,D,V=!0){if(ae.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=S,He=D,t.width=Math.floor(S*Se),t.height=Math.floor(D*Se),V===!0&&(t.style.width=S+"px",t.style.height=D+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(Ie*Se,He*Se).floor()},this.setDrawingBufferSize=function(S,D,V){Ie=S,He=D,Se=V,t.width=Math.floor(S*V),t.height=Math.floor(D*V),this.setViewport(0,0,S,D)},this.setEffects=function(S){if(_===kn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let D=0;D<S.length;D++)if(S[D].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ne)},this.getViewport=function(S){return S.copy(Ye)},this.setViewport=function(S,D,V,k){S.isVector4?Ye.set(S.x,S.y,S.z,S.w):Ye.set(S,D,V,k),ge.viewport(ne.copy(Ye).multiplyScalar(Et()).round())},this.getScissor=function(S){return S.copy(ot)},this.setScissor=function(S,D,V,k){S.isVector4?ot.set(S.x,S.y,S.z,S.w):ot.set(S,D,V,k),ge.scissor(Ce.copy(ot).multiplyScalar(Et()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(S){ge.setScissorTest(pt=S)},this.setOpaqueSort=function(S){Ge=S},this.setTransparentSort=function(S){kt=S},this.getClearColor=function(S){return S.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(S=!0,D=!0,V=!0){let k=0;if(S){let z=!1;if(se!==null){let _e=se.texture.format;z=p.has(_e)}if(z){let _e=se.texture.type,Pe=m.has(_e),me=C.getClearColor(),Te=C.getClearAlpha(),Ne=me.r,Qe=me.g,xt=me.b;Pe?(v[0]=Ne,v[1]=Qe,v[2]=xt,v[3]=Te,F.clearBufferuiv(F.COLOR,0,v)):(b[0]=Ne,b[1]=Qe,b[2]=xt,b[3]=Te,F.clearBufferiv(F.COLOR,0,b))}else k|=F.COLOR_BUFFER_BIT}D&&(k|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(k|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&F.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),O=S},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),C.dispose(),xe.dispose(),K.dispose(),Ke.dispose(),Ve.dispose(),A.dispose(),re.dispose(),B.dispose(),he.dispose(),Oe.dispose(),Q.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",xf),ae.removeEventListener("sessionend",_f),Ws.stop()};function ze(S){S.preventDefault(),Ku("WebGLRenderer: Context Lost."),U=!0}function st(){Ku("WebGLRenderer: Context Restored."),U=!1;let S=Wt.autoReset,D=fe.enabled,V=fe.autoUpdate,k=fe.needsUpdate,z=fe.type;rt(),Wt.autoReset=S,fe.enabled=D,fe.autoUpdate=V,fe.needsUpdate=k,fe.type=z}function Ee(S){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function It(S){let D=S.target;D.removeEventListener("dispose",It),cn(D)}function cn(S){cs(S),Ve.remove(S)}function cs(S){let D=Ve.get(S).programs;D!==void 0&&(D.forEach(function(V){Q.releaseProgram(V)}),S.isShaderMaterial&&Q.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,V,k,z,_e){D===null&&(D=mt);let Pe=z.isMesh&&z.matrixWorld.determinantAffine()<0,me=X0(S,D,V,k,z);ge.setMaterial(k,Pe);let Te=V.index,Ne=1;if(k.wireframe===!0){if(Te=B.getWireframeAttribute(V),Te===void 0)return;Ne=2}let Qe=V.drawRange,xt=V.attributes.position,Le=Qe.start*Ne,_t=(Qe.start+Qe.count)*Ne;_e!==null&&(Le=Math.max(Le,_e.start*Ne),_t=Math.min(_t,(_e.start+_e.count)*Ne)),Te!==null?(Le=Math.max(Le,0),_t=Math.min(_t,Te.count)):xt!=null&&(Le=Math.max(Le,0),_t=Math.min(_t,xt.count));let Jt=_t-Le;if(Jt<0||Jt===1/0)return;he.setup(z,k,me,V,Te);let Ut,Dt=Y;if(Te!==null&&(Ut=M.get(Te),Dt=pe,Dt.setIndex(Ut)),z.isMesh)k.wireframe===!0?(ge.setLineWidth(k.wireframeLinewidth*Et()),Dt.setMode(F.LINES)):Dt.setMode(F.TRIANGLES);else if(z.isLine){let Sn=k.linewidth;Sn===void 0&&(Sn=1),ge.setLineWidth(Sn*Et()),z.isLineSegments?Dt.setMode(F.LINES):z.isLineLoop?Dt.setMode(F.LINE_LOOP):Dt.setMode(F.LINE_STRIP)}else z.isPoints?Dt.setMode(F.POINTS):z.isSprite&&Dt.setMode(F.TRIANGLES);if(z.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))Dt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Sn=z._multiDrawStarts,De=z._multiDrawCounts,Cn=z._multiDrawCount,At=Te?M.get(Te).bytesPerElement:1,Xs=Ve.get(k).currentProgram.getUniforms();for(let bn=0;bn<Cn;bn++)Xs.setValue(F,"_gl_DrawID",bn),Dt.render(Sn[bn]/At,De[bn])}else if(z.isInstancedMesh)Dt.renderInstances(Le,Jt,z.count);else if(V.isInstancedBufferGeometry){let Sn=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,De=Math.min(V.instanceCount,Sn);Dt.renderInstances(Le,Jt,De)}else Dt.render(Le,Jt)};function gf(S,D,V,k){O!==null&&S.isNodeMaterial&&O.setObject(k,S),le===!0&&J.setState(S,V,!1),S.transparent===!0&&S.side===li&&S.forceSinglePass===!1?(S.side=_n,S.needsUpdate=!0,Aa(S,D,k),S.side=Ts,S.needsUpdate=!0,Aa(S,D,k),S.side=li):Aa(S,D,k)}this.compile=function(S,D,V=null){V===null&&(V=S),O!==null&&O.renderStart(S,D,V),w=K.get(V),w.init(D),E.push(w),V.traverseVisible(function(z){z.isLight&&z.layers.test(D.layers)&&(w.pushLight(z),z.castShadow&&w.pushShadow(z))}),S!==V&&S.traverseVisible(function(z){z.isLight&&z.layers.test(D.layers)&&(w.pushLight(z),z.castShadow&&w.pushShadow(z))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),Re=this.localClippingEnabled,le=J.init(this.clippingPlanes,Re),le===!0&&J.setGlobalState(this.clippingPlanes,D),O!==null&&fe.render(w.state.shadowsArray,V,D);let k=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let _e=z.material;if(_e)if(Array.isArray(_e))for(let Pe=0;Pe<_e.length;Pe++){let me=_e[Pe];gf(me,V,D,z),k.add(me)}else gf(_e,V,D,z),k.add(_e)}),w=E.pop(),O!==null&&O.renderEnd(),k},this.compileAsync=function(S,D,V=null){let k=this.compile(S,D,V);return new Promise(z=>{function _e(){if(k.forEach(function(Pe){let Te=Ve.get(Pe).currentProgram;(Te===void 0||Te.isReady())&&k.delete(Pe)}),k.size===0){z(S);return}setTimeout(_e,10)}ht.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let zh=null;function V0(S){zh&&zh(S)}function xf(){Ws.stop()}function _f(){Ws.start()}let Ws=new Em;Ws.setAnimationLoop(V0),typeof self<"u"&&Ws.setContext(self),this.setAnimationLoop=function(S){zh=S,ae.setAnimationLoop(S),S===null?Ws.stop():Ws.start()},ae.addEventListener("sessionstart",xf),ae.addEventListener("sessionend",_f),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;O!==null&&O.renderStart(S,D);let V=ae.enabled===!0&&ae.isPresenting===!0,k=L!==null&&(se===null||V)&&L.begin(R,se);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(D),D=ae.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,D,se),w=K.get(S,E.length),w.init(D),w.state.textureUnits=Ke.getTextureUnits(),E.push(w),ve.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?de.setFromArrayCamera(D):te.setFromProjectionMatrix(ve,ai,D.reversedDepth),Re=this.localClippingEnabled,le=J.init(this.clippingPlanes,Re),T=xe.get(S,x.length),T.init(),x.push(T),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Pe=R.xr.getDepthSensingMesh();Pe!==null&&Hh(Pe,D,-1/0,R.sortObjects)}Hh(S,D,0,R.sortObjects),T.finish(),O!==null&&O.updateLights(w.state.lightsArray),R.sortObjects===!0&&T.sort(Ge,kt),gt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,gt&&C.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),le===!0&&J.beginShadows();let z=w.state.shadowsArray;if(fe.render(z,S,D),le===!0&&J.endShadows(),(k&&L.hasRenderPass())===!1){let Pe=T.opaque,me=T.transmissive;if(w.setupLights(),D.isArrayCamera){let Te=D.cameras;if(me.length>0)for(let Ne=0,Qe=Te.length;Ne<Qe;Ne++){let xt=Te[Ne];yf(Pe,me,S,xt)}gt&&C.render(S);for(let Ne=0,Qe=Te.length;Ne<Qe;Ne++){let xt=Te[Ne];vf(T,S,xt,xt.viewport)}}else me.length>0&&yf(Pe,me,S,D),gt&&C.render(S),vf(T,S,D)}se!==null&&G===0&&(Ke.updateMultisampleRenderTarget(se),Ke.updateRenderTargetMipmap(se)),k&&L.end(R),S.isScene===!0&&S.onAfterRender(R,S,D),he.resetDefaultState(),X=-1,ee=null,E.pop(),E.length>0?(w=E[E.length-1],Ke.setTextureUnits(w.state.textureUnits),le===!0&&J.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,O!==null&&O.renderEnd()};function Hh(S,D,V,k){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLight)w.pushLight(S),S.castShadow&&w.pushShadow(S);else if(S.isSprite){let Pe=D.isArrayCamera?de:te;if(!S.frustumCulled||S.intersectsFrustum(Pe)){k&&Fe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ve);let me=re.update(S),Te=S.material;Te.visible&&T.push(S,me,Te,V,Fe.z,null,D)}}else if(S.isMesh||S.isLine||S.isPoints){let Pe=D.isArrayCamera?de:te;if(!S.frustumCulled||S.intersectsFrustum(Pe)){let me=re.update(S),Te=S.material;if(k&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Fe.copy(S.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Fe.copy(me.boundingSphere.center)),Fe.applyMatrix4(S.matrixWorld).applyMatrix4(ve)),Array.isArray(Te)){let Ne=me.groups;for(let Qe=0,xt=Ne.length;Qe<xt;Qe++){let Le=Ne[Qe],_t=Te[Le.materialIndex];_t&&_t.visible&&T.push(S,me,_t,V,Fe.z,Le,D)}}else Te.visible&&T.push(S,me,Te,V,Fe.z,null,D)}}}let _e=S.children;for(let Pe=0,me=_e.length;Pe<me;Pe++)Hh(_e[Pe],D,V,k)}function vf(S,D,V,k){let{opaque:z,transmissive:_e,transparent:Pe}=S;w.setupLightsView(V),le===!0&&J.setGlobalState(R.clippingPlanes,V),k&&ge.viewport(ne.copy(k)),z.length>0&&jo(z,D,V),_e.length>0&&jo(_e,D,V),Pe.length>0&&jo(Pe,D,V),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function yf(S,D,V,k){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[k.id]===void 0){let Le=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[k.id]=new xn(1,1,{generateMipmaps:!0,type:Le?Mi:kn,minFilter:es,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}let _e=w.state.transmissionRenderTarget[k.id],Pe=k.viewport||ne;_e.setSize(Pe.z*R.transmissionResolutionScale,Pe.w*R.transmissionResolutionScale);let me=R.getRenderTarget(),Te=R.getActiveCubeFace(),Ne=R.getActiveMipmapLevel();R.setRenderTarget(_e),R.getClearColor(Z),ye=R.getClearAlpha(),ye<1&&R.setClearColor(16777215,.5),R.clear(),gt&&C.render(V);let Qe=R.toneMapping;R.toneMapping=On;let xt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),w.setupLightsView(k),le===!0&&J.setGlobalState(R.clippingPlanes,k),jo(S,V,k),Ke.updateMultisampleRenderTarget(_e),Ke.updateRenderTargetMipmap(_e),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let _t=0,Jt=D.length;_t<Jt;_t++){let Ut=D[_t],{object:Dt,geometry:Sn,material:De,group:Cn}=Ut;if(De.side===li&&Dt.layers.test(k.layers)){let At=De.side;De.side=_n,De.needsUpdate=!0,Mf(Dt,V,k,Sn,De,Cn),De.side=At,De.needsUpdate=!0,Le=!0}}Le===!0&&(Ke.updateMultisampleRenderTarget(_e),Ke.updateRenderTargetMipmap(_e))}R.setRenderTarget(me,Te,Ne),R.setClearColor(Z,ye),xt!==void 0&&(k.viewport=xt),R.toneMapping=Qe}function jo(S,D,V){let k=D.isScene===!0?D.overrideMaterial:null;for(let z=0,_e=S.length;z<_e;z++){let Pe=S[z],{object:me,geometry:Te,group:Ne}=Pe,Qe=Pe.material;Qe.allowOverride===!0&&k!==null&&(Qe=k),me.layers.test(V.layers)&&Mf(me,D,V,Te,Qe,Ne)}}function Mf(S,D,V,k,z,_e){O!==null&&z.isNodeMaterial&&O.setObject(S,z),S.onBeforeRender(R,D,V,k,z,_e),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(R,D,V,k,S,_e),z.transparent===!0&&z.side===li&&z.forceSinglePass===!1?(z.side=_n,z.needsUpdate=!0,R.renderBufferDirect(V,D,k,z,S,_e),z.side=Ts,z.needsUpdate=!0,R.renderBufferDirect(V,D,k,z,S,_e),z.side=li):R.renderBufferDirect(V,D,k,z,S,_e),S.onAfterRender(R,D,V,k,z,_e)}function Sf(S){let D=0;for(let V of S)V.texture!==null&&D++;return D}function Aa(S,D,V){D.isScene!==!0&&(D=mt);let k=Ve.get(S),z=w.state.lights,_e=w.state.shadowsArray,Pe=z.state.version,me=Q.getParameters(S,z.state,_e,D,V,w.state.lightProbeGridArray),Te=Q.getProgramCacheKey(me),Ne=k.programs;k.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?D.environment:null,k.fog=D.fog;let Qe=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;k.envMap=A.get(S.envMap||k.environment,Qe),k.envMapRotation=k.environment!==null&&S.envMap===null?D.environmentRotation:S.envMapRotation,Ne===void 0&&(S.addEventListener("dispose",It),Ne=new Map,k.programs=Ne,k.programVariants=new Map);let xt=Ne.get(Te);if(xt!==void 0){if(k.currentProgram===xt&&k.lightsStateVersion===Pe)return Ef(S,me),xt}else me.uniforms=Q.getUniforms(S),O!==null&&S.isNodeMaterial&&O.build(S,V,me),S.onBeforeCompile(me,R),xt=Q.acquireProgram(me,Te),Ne.set(Te,xt),k.uniforms=me.uniforms;let Le=k.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Le.clippingPlanes=J.uniform),Ef(S,me),k.needsLights=q0(S),k.lightsStateVersion=Pe,k.needsLights&&(Le.ambientLightColor.value=z.state.ambient,Le.lightProbe.value=z.state.probe,Le.sunLights.value=z.state.sun,Le.sunLightShadows.value=z.state.sunShadow,Le.directionalLights.value=z.state.directional,Le.directionalLightShadows.value=z.state.directionalShadow,Le.spotLights.value=z.state.spot,Le.spotLightShadows.value=z.state.spotShadow,Le.rectAreaLights.value=z.state.rectArea,Le.ltc_1.value=z.state.rectAreaLTC1,Le.ltc_2.value=z.state.rectAreaLTC2,Le.pointLights.value=z.state.point,Le.pointLightShadows.value=z.state.pointShadow,Le.hemisphereLights.value=z.state.hemi,Le.sunShadowMatrix.value=z.state.sunShadowMatrix,Le.sunShadowCascade.value=z.state.sunShadowCascade,Le.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Le.spotLightMatrix.value=z.state.spotLightMatrix,Le.spotLightMap.value=z.state.spotLightMap,Le.pointShadowMatrix.value=z.state.pointShadowMatrix),k.numLightProbeGrids=Sf(w.state.lightProbeGridArray),k.currentProgram=xt,k.uniformsList=null,xt}function W0(S,D,V,k,z){let _e=Ve.get(S),Pe=_e.currentProgram.id+","+k+","+z,me=_e.programVariants.get(Pe);return me===void 0?(me=Aa(S,D,V),_e.programVariants.set(Pe,me)):(_e.currentProgram=me,_e.uniformsList=null,_e.outputColorSpace=k,_e.toneMapping=z),me}function bf(S){if(S.uniformsList===null){let D=S.currentProgram.getUniforms();S.uniformsList=oa.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function Ef(S,D){let V=Ve.get(S);V.outputColorSpace=D.outputColorSpace,V.batching=D.batching,V.batchingColor=D.batchingColor,V.instancing=D.instancing,V.instancingColor=D.instancingColor,V.instancingMorph=D.instancingMorph,V.skinning=D.skinning,V.morphTargets=D.morphTargets,V.morphNormals=D.morphNormals,V.morphColors=D.morphColors,V.morphTargetsCount=D.morphTargetsCount,V.numClippingPlanes=D.numClippingPlanes,V.numIntersection=D.numClipIntersection,V.vertexAlphas=D.vertexAlphas,V.vertexTangents=D.vertexTangents,V.toneMapping=D.toneMapping}function X0(S,D,V,k,z){D.isScene!==!0&&(D=mt),Ke.resetTextureUnits();let _e=D.fog,Pe=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?D.environment:null,me=se===null?R.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:vt.workingColorSpace,Te=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ne=A.get(k.envMap||Pe,Te),Qe=k.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,xt=!!V.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Le=!!V.morphAttributes.position,_t=!!V.morphAttributes.normal,Jt=!!V.morphAttributes.color,Ut=On;k.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Ut=R.toneMapping);let Dt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Sn=Dt!==void 0?Dt.length:0,De=Ve.get(k),Cn=w.state.lights;if(le===!0&&(Re===!0||S!==ee)){let Gt=S===ee&&k.id===X;J.setState(k,S,Gt)}let At=!1,Xs=!1;k.version===De.__version?De.needsLights&&De.lightsStateVersion!==Cn.state.version||z.isBatchedMesh&&De.batching===!1||!z.isBatchedMesh&&De.batching===!0||z.isBatchedMesh&&De.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&De.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&De.instancing===!1||!z.isInstancedMesh&&De.instancing===!0||z.isSkinnedMesh&&De.skinning===!1||!z.isSkinnedMesh&&De.skinning===!0||z.isInstancedMesh&&De.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&De.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&De.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&De.instancingMorph===!1&&z.morphTexture!==null||De.envMap!==Ne||k.fog===!0&&De.fog!==_e||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==J.numPlanes||De.numIntersection!==J.numIntersection)||De.vertexAlphas!==Qe||De.vertexTangents!==xt||De.morphTargets!==Le||De.morphNormals!==_t||De.morphColors!==Jt||De.morphTargetsCount!==Sn||De.numLightProbeGrids!==Sf(w.state.lightProbeGridArray)?At=!0:(De.outputColorSpace!==me||De.toneMapping!==Ut)&&(Xs=!0):(At=!0,De.__version=k.version);let bn=De.currentProgram;(At===!0||Xs===!0)&&(bn=Xs===!0?W0(k,D,z,me,Ut):Aa(k,D,z),O&&k.isNodeMaterial&&O.onUpdateProgram(k,bn,De));let Qo=!1,hs=!1,$s=!1,bt=bn.getUniforms(),gn=De.uniforms;if(ge.useProgram(bn.program)&&(Qo=!0,hs=!0,$s=!0),k.id!==X&&(X=k.id,hs=!0),Qo||ee!==S){ge.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),bt.setValue(F,"projectionMatrix",S.projectionMatrix),bt.setValue(F,"viewMatrix",S.matrixWorldInverse);let hn=bt.map.cameraPosition;hn!==void 0&&hn.setValue(F,et.setFromMatrixPosition(S.matrixWorld)),Lt.logarithmicDepthBuffer&&bt.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&bt.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),ee!==S&&(ee=S,hs=!0,$s=!0)}if(De.needsLights&&(Cn.state.sunShadowMap.length>0&&bt.setValue(F,"sunShadowMap",Cn.state.sunShadowMap,Ke),Cn.state.directionalShadowMap.length>0&&bt.setValue(F,"directionalShadowMap",Cn.state.directionalShadowMap,Ke),Cn.state.spotShadowMap.length>0&&bt.setValue(F,"spotShadowMap",Cn.state.spotShadowMap,Ke),Cn.state.pointShadowMap.length>0&&bt.setValue(F,"pointShadowMap",Cn.state.pointShadowMap,Ke)),z.isSkinnedMesh){bt.setOptional(F,z,"bindMatrix"),bt.setOptional(F,z,"bindMatrixInverse");let Gt=z.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),bt.setValue(F,"boneTexture",Gt.boneTexture,Ke))}z.isBatchedMesh&&(bt.setOptional(F,z,"batchingTexture"),bt.setValue(F,"batchingTexture",z._matricesTexture,Ke),bt.setOptional(F,z,"batchingIdTexture"),bt.setValue(F,"batchingIdTexture",z._indirectTexture,Ke),bt.setOptional(F,z,"batchingColorTexture"),z._colorsTexture!==null&&bt.setValue(F,"batchingColorTexture",z._colorsTexture,Ke));let pi=V.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&j.update(z,V,bn),(hs||De.receiveShadow!==z.receiveShadow)&&(De.receiveShadow=z.receiveShadow,bt.setValue(F,"receiveShadow",z.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&D.environment!==null&&(gn.envMapIntensity.value=D.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=l1()),hs){if(bt.setValue(F,"toneMappingExposure",R.toneMappingExposure),De.needsLights&&$0(gn,$s),_e&&k.fog===!0&&ce.refreshFogUniforms(gn,_e),ce.refreshMaterialUniforms(gn,k,Se,He,w.state.transmissionRenderTarget[S.id]),De.needsLights&&De.numLightProbeGrids>0){let Gt=y,hn=0;for(let zi of w.state.lightProbeGridArray)zi.texture!==null&&(Gt.textures[hn]=zi.texture,Gt.min[hn]=zi.boundingBox.min,Gt.max[hn]=zi.boundingBox.max,Gt.resolution[hn]=zi.resolution,hn++);for(let zi in Gt)Gt[zi].length=hn;gn.probesSH.value=Gt.textures,gn.probesMin.value=Gt.min,gn.probesMax.value=Gt.max,gn.probesResolution.value=Gt.resolution}oa.upload(F,bf(De),gn,Ke)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(oa.upload(F,bf(De),gn,Ke),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&bt.setValue(F,"center",z.center),bt.setValue(F,"modelViewMatrix",z.modelViewMatrix),bt.setValue(F,"normalMatrix",z.normalMatrix),bt.setValue(F,"modelMatrix",z.matrixWorld),k.uniformsGroups!==void 0){let Gt=k.uniformsGroups;for(let hn=0,zi=Gt.length;hn<zi;hn++){let Tf=Gt[hn];Oe.update(Tf,bn),Oe.bind(Tf,bn)}}return bn}function $0(S,D){S.ambientLightColor.needsUpdate=D,S.lightProbe.needsUpdate=D,S.sunLights.needsUpdate=D,S.sunLightShadows.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function q0(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(S,D,V){let k=Ve.get(S);k.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Ve.get(S.texture).__webglTexture=D,Ve.get(S.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:V,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,D){let V=Ve.get(S);V.__webglFramebuffer=D,V.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,V=0){se=S,q=D,G=V;let k=null,z=!1,_e=!1;if(S){let me=Ve.get(S);if(me.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(F.FRAMEBUFFER,me.__webglFramebuffer),ne.copy(S.viewport),Ce.copy(S.scissor),$e=S.scissorTest,ge.viewport(ne),ge.scissor(Ce),ge.setScissorTest($e),X=-1;return}else if(me.__webglFramebuffer===void 0)Ke.setupRenderTarget(S);else if(me.__hasExternalTextures)Ke.rebindTextures(S,Ve.get(S.texture).__webglTexture,Ve.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Qe=S.depthTexture;if(me.__boundDepthTexture!==Qe){if(Qe!==null&&Ve.has(Qe)&&(S.width!==Qe.image.width||S.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(S)}}let Te=S.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(_e=!0);let Ne=Ve.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ne[D])?k=Ne[D][V]:k=Ne[D],z=!0):S.samples>0&&Ke.useMultisampledRTT(S)===!1?k=Ve.get(S).__webglMultisampledFramebuffer:Array.isArray(Ne)?k=Ne[V]:k=Ne,ne.copy(S.viewport),Ce.copy(S.scissor),$e=S.scissorTest}else ne.copy(Ye).multiplyScalar(Se).floor(),Ce.copy(ot).multiplyScalar(Se).floor(),$e=pt;if(V!==0&&(k=W),ge.bindFramebuffer(F.FRAMEBUFFER,k)&&ge.drawBuffers(S,k),ge.viewport(ne),ge.scissor(Ce),ge.setScissorTest($e),z){let me=Ve.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,me.__webglTexture,V)}else if(_e){let me=D;for(let Te=0;Te<S.textures.length;Te++){let Ne=Ve.get(S.textures[Te]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Te,Ne.__webglTexture,V,me)}}else if(S!==null&&V!==0){let me=Ve.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,me.__webglTexture,V)}X=-1};function wf(S){let D=Ve.get(S);return(D.__readFormat!==S.format||D.__readType!==S.type)&&(D.__readFormat=S.format,D.__readType=S.type,D.__formatReadable=Lt.textureFormatReadable(S.format),D.__typeReadable=Lt.textureTypeReadable(S.type)),D}this.readRenderTargetPixels=function(S,D,V,k,z,_e,Pe,me=0){if(!(S&&S.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Ve.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Pe!==void 0&&(Te=Te[Pe],Array.isArray(Te)&&(Te=Te[0])),Te){ge.bindFramebuffer(F.FRAMEBUFFER,Te);try{let Ne=S.textures[me],Qe=Ne.format,xt=Ne.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+me);let Le=wf(Ne);if(Le.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-k&&V>=0&&V<=S.height-z&&F.readPixels(D,V,k,z,oe.convert(Qe),oe.convert(xt),_e)}finally{let Ne=se!==null?Ve.get(se).__webglFramebuffer:null;ge.bindFramebuffer(F.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(S,D,V,k,z,_e,Pe,me=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Ve.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Pe!==void 0&&(Te=Te[Pe],Array.isArray(Te)&&(Te=Te[0])),Te)if(D>=0&&D<=S.width-k&&V>=0&&V<=S.height-z){ge.bindFramebuffer(F.FRAMEBUFFER,Te);let Ne=S.textures[me],Qe=Ne.format,xt=Ne.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+me);let Le=wf(Ne);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,_t),F.bufferData(F.PIXEL_PACK_BUFFER,_e.byteLength,F.STREAM_READ),F.readPixels(D,V,k,z,oe.convert(Qe),oe.convert(xt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Jt=se!==null?Ve.get(se).__webglFramebuffer:null;ge.bindFramebuffer(F.FRAMEBUFFER,Jt);let Ut=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await $p(F,Ut,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,_t),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,_e),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(_t),F.deleteSync(Ut),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,D=null,V=0){let k=Math.pow(2,-V),z=Math.floor(S.image.width*k),_e=Math.floor(S.image.height*k),Pe=D!==null?D.x:0,me=D!==null?D.y:0;Ke.setTexture2D(S,0),F.copyTexSubImage2D(F.TEXTURE_2D,V,0,0,Pe,me,z,_e),ge.unbindTexture()},this.copyTextureToTexture=function(S,D,V=null,k=null,z=0,_e=0){let Pe,me,Te,Ne,Qe,xt,Le,_t,Jt,Ut=S.isCompressedTexture?S.mipmaps[_e]:S.image;if(V!==null)Pe=V.max.x-V.min.x,me=V.max.y-V.min.y,Te=V.isBox3?V.max.z-V.min.z:1,Ne=V.min.x,Qe=V.min.y,xt=V.isBox3?V.min.z:0;else{let bt=Math.pow(2,-z);Pe=Math.floor(Ut.width*bt),me=Math.floor(Ut.height*bt),S.isDataArrayTexture?Te=Ut.depth:S.isData3DTexture?Te=Math.floor(Ut.depth*bt):Te=1,Ne=0,Qe=0,xt=0}k!==null?(Le=k.x,_t=k.y,Jt=k.z):(Le=0,_t=0,Jt=0);let Dt=oe.convert(D.format),Sn=oe.convert(D.type),De;D.isData3DTexture?(Ke.setTexture3D(D,0),De=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ke.setTexture2DArray(D,0),De=F.TEXTURE_2D_ARRAY):(Ke.setTexture2D(D,0),De=F.TEXTURE_2D),ge.activeTexture(F.TEXTURE0),ge.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),ge.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ge.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let Cn=ge.getParameter(F.UNPACK_ROW_LENGTH),At=ge.getParameter(F.UNPACK_IMAGE_HEIGHT),Xs=ge.getParameter(F.UNPACK_SKIP_PIXELS),bn=ge.getParameter(F.UNPACK_SKIP_ROWS),Qo=ge.getParameter(F.UNPACK_SKIP_IMAGES);ge.pixelStorei(F.UNPACK_ROW_LENGTH,Ut.width),ge.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ut.height),ge.pixelStorei(F.UNPACK_SKIP_PIXELS,Ne),ge.pixelStorei(F.UNPACK_SKIP_ROWS,Qe),ge.pixelStorei(F.UNPACK_SKIP_IMAGES,xt);let hs=S.isDataArrayTexture||S.isData3DTexture,$s=D.isDataArrayTexture||D.isData3DTexture;if(S.isDepthTexture){let bt=Ve.get(S),gn=Ve.get(D),pi=Ve.get(bt.__renderTarget),Gt=Ve.get(gn.__renderTarget);ge.bindFramebuffer(F.READ_FRAMEBUFFER,pi.__webglFramebuffer),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let hn=0;hn<Te;hn++)hs&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ve.get(S).__webglTexture,z,xt+hn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ve.get(D).__webglTexture,_e,Jt+hn)),F.blitFramebuffer(Ne,Qe,Ne+Pe,Qe+me,Le,_t,Le+Pe,_t+me,F.DEPTH_BUFFER_BIT,F.NEAREST);ge.bindFramebuffer(F.READ_FRAMEBUFFER,null),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(z!==0||S.isRenderTargetTexture||Ve.has(S)){let bt=Ve.get(S),gn=Ve.get(D);ge.bindFramebuffer(F.READ_FRAMEBUFFER,P),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,H);for(let pi=0;pi<Te;pi++)hs?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bt.__webglTexture,z,xt+pi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,bt.__webglTexture,z),$s?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,gn.__webglTexture,_e,Jt+pi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,gn.__webglTexture,_e),z!==0?F.blitFramebuffer(Ne,Qe,Ne+Pe,Qe+me,Le,_t,Le+Pe,_t+me,F.COLOR_BUFFER_BIT,F.NEAREST):$s?F.copyTexSubImage3D(De,_e,Le,_t,Jt+pi,Ne,Qe,Pe,me):F.copyTexSubImage2D(De,_e,Le,_t,Ne,Qe,Pe,me);ge.bindFramebuffer(F.READ_FRAMEBUFFER,null),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else $s?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(De,_e,Le,_t,Jt,Pe,me,Te,Dt,Sn,Ut.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(De,_e,Le,_t,Jt,Pe,me,Te,Dt,Ut.data):F.texSubImage3D(De,_e,Le,_t,Jt,Pe,me,Te,Dt,Sn,Ut):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,_e,Le,_t,Pe,me,Dt,Sn,Ut.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,_e,Le,_t,Ut.width,Ut.height,Dt,Ut.data):F.texSubImage2D(F.TEXTURE_2D,_e,Le,_t,Pe,me,Dt,Sn,Ut);ge.pixelStorei(F.UNPACK_ROW_LENGTH,Cn),ge.pixelStorei(F.UNPACK_IMAGE_HEIGHT,At),ge.pixelStorei(F.UNPACK_SKIP_PIXELS,Xs),ge.pixelStorei(F.UNPACK_SKIP_ROWS,bn),ge.pixelStorei(F.UNPACK_SKIP_IMAGES,Qo),_e===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&F.generateMipmap(De),ge.unbindTexture()},this.initRenderTarget=function(S){Ve.get(S).__webglFramebuffer===void 0&&Ke.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ke.setTextureCube(S,0):S.isData3DTexture?Ke.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ke.setTexture2DArray(S,0):Ke.setTexture2D(S,0),ge.unbindTexture()},this.resetState=function(){q=0,G=0,se=null,ge.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};var be=n=>document.querySelector(n),Ft=(n,e,t)=>Math.max(e,Math.min(t,n)),ke=(n,e)=>n+Math.random()*(e-n);var An=n=>n[Math.floor(Math.random()*n.length)],Ni=(n,e,t)=>n+(e-n)*t;function Um(n,e,t){let i=e-n;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return n+i*t}function ut(n,e){let t=n<0;n=Math.abs(n);let i=e??(n<100&&n%1?2:0);return(t?"-":"")+"\u20BA"+n.toLocaleString("tr-TR",{minimumFractionDigits:i,maximumFractionDigits:i})}function Xt(n){return String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e])}var N={S:null,running:!1,paused:!1,settings:{shadows:2,scale:1,volume:.6,edgeScroll:!1,camSpeed:1},mode:"play"},c1=document.getElementById("game"),Pt=new eh({canvas:c1,antialias:!0,powerPreference:"high-performance"});Pt.setPixelRatio(Math.min(window.devicePixelRatio,2));Pt.shadowMap.enabled=!0;Pt.shadowMap.type=sr;Pt.toneMapping=mo;Pt.toneMappingExposure=.9;Pt.outputColorSpace=Qt;var qe=new _i,Di=new Yt(42,1,.3,900);function sh(){let n=window.innerWidth,e=window.innerHeight;Pt.setPixelRatio(Math.min(window.devicePixelRatio,2)*N.settings.scale),Pt.setSize(n,e,!1),Di.aspect=n/e,Di.updateProjectionMatrix()}window.addEventListener("resize",sh);var md=new Map;function ie(n,e={}){let t=n+"|"+JSON.stringify(e);return md.has(t)||md.set(t,new wt({color:n,roughness:.75,metalness:0,...e})),md.get(t)}function Xe(n,e,t=0,i=0,s=0,r=!0,a=!0){let o=new en(n,e);return o.position.set(t,i,s),o.castShadow=r,o.receiveShadow=a,o}var ha=new Map;function vn(n,e,t){let i=`b${n},${e},${t}`;return ha.has(i)||ha.set(i,new zt(n,e,t)),ha.get(i)}function ss(n,e,t,i=16){let s=`c${n},${e},${t},${i}`;return ha.has(s)||ha.set(s,new Nt(n,e,t,i)),ha.get(s)}function $(n,e,t,i,s=0,r=0,a=0,o=!0){return Xe(vn(n,e,t),i,s,r,a,o)}function Zt(n,e,t,i,s,r=0,a=0,o=0){return Xe(ss(n,e,t,i),s,r,a,o)}function tn(n,e,t,i=null){let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"),n,e);let r=new Ja(s);return r.colorSpace=Qt,r.anisotropy=8,i&&(r.wrapS=r.wrapT=xs,r.repeat.set(i[0],i[1])),r}function is(n,e,t,i,s=.08){for(let r=0;r<i;r++){let a=Math.random()<.5?0:255;n.fillStyle=`rgba(${a},${a},${a},${Math.random()*s})`,n.fillRect(Math.random()*e,Math.random()*t,1+Math.random()*2,1+Math.random()*2)}}var nn={};function Fm(){nn.grass=tn(512,512,(n,e,t)=>{n.fillStyle="#5f8f3e",n.fillRect(0,0,e,t);for(let i=0;i<9e3;i++){let s=60+Math.random()*60;n.strokeStyle=`rgba(${s},${110+Math.random()*60},${30+Math.random()*30},.55)`;let r=Math.random()*e,a=Math.random()*t;n.beginPath(),n.moveTo(r,a),n.lineTo(r+Math.random()*3-1.5,a-3-Math.random()*5),n.stroke()}for(let i=0;i<40;i++)n.fillStyle=`rgba(90,70,40,${Math.random()*.12})`,n.beginPath(),n.arc(Math.random()*e,Math.random()*t,10+Math.random()*30,0,7),n.fill()},[1,1]),nn.asphalt=tn(512,512,(n,e,t)=>{n.fillStyle="#3b3e44",n.fillRect(0,0,e,t),is(n,e,t,3e4,.18);for(let i=0;i<6;i++){n.strokeStyle="rgba(20,20,22,.35)",n.lineWidth=1.5,n.beginPath();let s=Math.random()*e,r=Math.random()*t;n.moveTo(s,r);for(let a=0;a<8;a++)s+=ke(-30,30),r+=ke(-30,30),n.lineTo(s,r);n.stroke()}},[1,1]),nn.sidewalk=tn(256,256,(n,e,t)=>{n.fillStyle="#cfc8ba",n.fillRect(0,0,e,t),is(n,e,t,8e3,.12),n.strokeStyle="rgba(90,80,70,.35)",n.lineWidth=3;for(let i=0;i<=2;i++)n.beginPath(),n.moveTo(0,i*128),n.lineTo(e,i*128),n.stroke(),n.beginPath(),n.moveTo(i*128,0),n.lineTo(i*128,t),n.stroke()},[1,1]),nn.dock=tn(256,256,(n,e,t)=>{n.fillStyle="#8d8f93",n.fillRect(0,0,e,t),is(n,e,t,12e3,.16)},[1,1]),nn.brick=tn(256,256,(n,e,t)=>{n.fillStyle="#d8cfc3",n.fillRect(0,0,e,t);let i=256/9;for(let s=0;s<9;s++)for(let r=-1;r<5;r++){let a=r*64+s%2*32,o=s*i,l=.85+Math.random()*.25;n.fillStyle=`rgb(${Math.round(166*l)},${Math.round(90*l)},${Math.round(63*l)})`,n.fillRect(a+2,o+2,60,i-4)}is(n,e,t,5e3,.1)},[1,1]),nn.plaster=tn(256,256,(n,e,t)=>{n.fillStyle="#ffffff",n.fillRect(0,0,e,t),is(n,e,t,9e3,.05)},[1,1]),nn.floors={beton:tn(256,256,(n,e,t)=>{n.fillStyle="#a9a8a3",n.fillRect(0,0,e,t),is(n,e,t,15e3,.12),n.strokeStyle="rgba(0,0,0,.18)",n.strokeRect(0,0,e,t)}),fayans:tn(256,256,(n,e,t)=>{n.fillStyle="#eeeae3",n.fillRect(0,0,e,t),is(n,e,t,3e3,.04),n.strokeStyle="rgba(120,110,100,.35)",n.lineWidth=3,n.strokeRect(0,0,e,t),n.beginPath(),n.moveTo(e/2,0),n.lineTo(e/2,t),n.moveTo(0,t/2),n.lineTo(e,t/2),n.lineWidth=2,n.stroke()}),parke:tn(256,256,(n,e,t)=>{for(let i=0;i<8;i++){let s=.85+Math.random()*.25;n.fillStyle=`rgb(${Math.round(176*s)},${Math.round(124*s)},${Math.round(78*s)})`,n.fillRect(0,i*32,e,32),n.fillStyle="rgba(60,35,15,.4)",n.fillRect(0,i*32,e,2),n.fillRect(i*97%200+20,i*32,2,32)}for(let i=0;i<300;i++){n.strokeStyle="rgba(90,55,25,.12)",n.beginPath();let s=Math.random()*t;n.moveTo(0,s),n.lineTo(e,s+ke(-2,2)),n.stroke()}}),damali:tn(256,256,(n,e,t)=>{n.fillStyle="#f2efe8",n.fillRect(0,0,e,t),n.fillStyle="#2f3540",n.fillRect(0,0,128,128),n.fillRect(128,128,128,128),is(n,e,t,3e3,.05)}),mermer:tn(256,256,(n,e,t)=>{n.fillStyle="#f3f1ee",n.fillRect(0,0,e,t);for(let i=0;i<14;i++){n.strokeStyle=`rgba(120,120,130,${.08+Math.random()*.15})`,n.lineWidth=.5+Math.random()*1.5,n.beginPath();let s=Math.random()*e,r=0;for(n.moveTo(s,r);r<t;)s+=ke(-14,14),r+=ke(8,20),n.lineTo(s,r);n.stroke()}n.strokeStyle="rgba(140,140,150,.3)",n.strokeRect(0,0,e,t)})},nn.cardboard=tn(128,128,(n,e,t)=>{n.fillStyle="#c59a66",n.fillRect(0,0,e,t),is(n,e,t,2500,.1),n.fillStyle="#b5884f",n.fillRect(0,56,e,16)})}var ur=null,ih=null;function hi(n,e=.12,t="sine",i=.08,s=0,r=0){try{ur||(ur=new(window.AudioContext||window.webkitAudioContext),ih=ur.createGain(),ih.connect(ur.destination)),ih.gain.value=N.settings.volume;let a=ur.currentTime+s,o=ur.createOscillator(),l=ur.createGain();o.type=t,o.frequency.setValueAtTime(n,a),r&&o.frequency.exponentialRampToValueAtTime(n*r,a+e),l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(i,a+.01),l.gain.exponentialRampToValueAtTime(1e-4,a+e),o.connect(l).connect(ih),o.start(a),o.stop(a+e+.05)}catch{}}var Be={click(){hi(900,.04,"triangle",.05)},cash(){hi(1568,.07,"sine",.06),hi(2093,.16,"sine",.05,.06)},place(){hi(180,.09,"triangle",.09),hi(260,.08,"sine",.06,.04)},bad(){hi(200,.18,"triangle",.07,0,.6)},level(){[523,659,784,1046].forEach((n,e)=>hi(n,.22,"triangle",.07,e*.09))},truck(){hi(70,.6,"sawtooth",.025,0,1.4)},stock(){hi(520,.05,"triangle",.05),hi(700,.07,"triangle",.04,.05)},open(){hi(660,.12,"sine",.06),hi(880,.16,"sine",.06,.1)}},Dn=window.mmNative||null;var Om={build:'<path d="M14.5 4.5l5 5L9 20H4v-5L14.5 4.5z"/><path d="M12.5 6.5l5 5"/>',hammer:'<path d="M15 12l-8.5 8.5a2.1 2.1 0 01-3-3L12 9"/><path d="M17.6 15L22 10.6"/><path d="M20.9 11.7l-1.3-1.3a2 2 0 01-.6-1.4V7.9l-2.3-2.3A5.6 5.6 0 0012.9 4H9.9l.9.8a6.2 6.2 0 012.2 4.6v1.6l2 2h1.2a2 2 0 011.4.6l1.3 1.3"/>',box:'<path d="M21 8l-9-5-9 5v8l9 5 9-5V8z"/><path d="M3.3 7.6L12 12.5l8.7-4.9"/><path d="M12 22V12.5"/>',truck:'<path d="M3 6h11v10H3z"/><path d="M14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',shelf:'<rect x="3" y="3" width="18" height="18" rx="1.5"/><path d="M3 9h18M3 15h18"/><path d="M7 6v0M11 6v0M7 12v0M13 12v0M8 18v0"/>',users:'<path d="M16 20v-1.5a3.5 3.5 0 00-3.5-3.5h-5A3.5 3.5 0 004 18.5V20"/><circle cx="10" cy="8" r="3.5"/><path d="M20 20v-1.5a3.5 3.5 0 00-2.5-3.3M15.5 4.6a3.5 3.5 0 010 6.8"/>',map:'<path d="M9 4L3 6.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5L9 4z"/><path d="M9 4v13.5M15 6.5V20"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>',door:'<path d="M5 21V4a1 1 0 011-1h12a1 1 0 011 1v17"/><path d="M3 21h18"/><circle cx="15" cy="12" r=".8"/>',coin:'<circle cx="12" cy="12" r="9"/><path d="M14.8 9.2A3 3 0 0012.2 8H11a2 2 0 000 4h2a2 2 0 010 4h-1.4a3 3 0 01-2.6-1.4M12 6.5V8M12 16v1.5"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 016-6h4a6 6 0 016 6v1"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',rotate:'<path d="M20 11a8 8 0 10-2.3 5.7"/><path d="M20 4v7h-7"/>',move:'<path d="M12 2v20M2 12h20"/><path d="M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3"/>',trash:'<path d="M4 7h16M10 11v6M14 11v6"/><path d="M5 7l1 13a1 1 0 001 1h10a1 1 0 001-1l1-13"/><path d="M9 7V4h6v3"/>',paint:'<path d="M18 4H5a1 1 0 00-1 1v4a1 1 0 001 1h13a1 1 0 001-1V5a1 1 0 00-1-1z"/><path d="M19 7h1.5a1 1 0 011 1v3a1 1 0 01-1 1H12v3"/><rect x="10.5" y="15" width="3" height="6" rx="1"/>',wall:'<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 9.3h18M3 14.6h18M9 4v5.3M15 4v5.3M6 9.3v5.3M12 9.3v5.3M18 9.3v5.3M9 14.6V20M15 14.6V20"/>',window:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 3v18M4 12h16"/>',floor:'<path d="M3 15l9 5 9-5-9-5-9 5z"/><path d="M7.5 12.5l9 5M16.5 12.5l-9 5"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',alert:'<path d="M12 3l10 18H2L12 3z"/><path d="M12 10v4.5M12 17.5v.01"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',play:'<path d="M7 4.5v15l12-7.5-12-7.5z"/>',pause:'<path d="M8 5v14M16 5v14"/>',refresh:'<path d="M20 12a8 8 0 01-14.3 4.9M4 12A8 8 0 0118.3 7.1"/><path d="M18.5 3v4.5H14M5.5 21v-4.5H10"/>',download:'<path d="M12 4v11M7 10.5l5 5 5-5"/><path d="M4 19h16"/>',cart:'<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3.5h3l2.4 11.2a1.5 1.5 0 001.5 1.2h8.4a1.5 1.5 0 001.4-1.1L21 8H6.3"/>',broom:'<path d="M14 3l-3.5 8"/><path d="M7.5 11h6l3 10h-12l3-10z"/><path d="M9.5 15.5L9 21M12.5 15.5l.5 5.5"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6l8-3z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="1.5"/><path d="M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2M3 13h18"/>',register:'<rect x="3" y="11" width="18" height="9" rx="1"/><path d="M6 11V6h7v5M15 8h4v3"/><path d="M7 15h2M11 15h2M15 15h2"/>',van:'<path d="M2 7h12v9H2z"/><path d="M14 9.5h4.5L21 13v3h-7"/><circle cx="6" cy="17" r="1.8"/><circle cx="17" cy="17" r="1.8"/>',warehouse:'<path d="M3 21V9l9-5 9 5v12"/><path d="M7 21v-8h10v8M7 17h10"/>',tag:'<path d="M3 12V4a1 1 0 011-1h8l9 9-9 9-9-9z"/><circle cx="7.5" cy="7.5" r="1.2"/>',bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',layers:'<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',moon:'<path d="M20 14.5A8 8 0 119.5 4a6.5 6.5 0 0010.5 10.5z"/>',question:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.3a2.6 2.6 0 015 .9c0 1.8-2.5 2.3-2.5 3.8M12 17v.01"/>',smile:'<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 007 0M9 9.5v.01M15 9.5v.01"/>',frown:'<circle cx="12" cy="12" r="9"/><path d="M8.5 16a4.5 4.5 0 017 0M9 9.5v.01M15 9.5v.01"/>',angry:'<circle cx="12" cy="12" r="9"/><path d="M8.5 16a4.5 4.5 0 017 0M8 8.5l2.5 1.5M16 8.5L13.5 10"/>',nomoney:'<circle cx="12" cy="12" r="9"/><path d="M14.5 9.3A2.5 2.5 0 0012.3 8H11a2 2 0 000 4h2a2 2 0 010 4h-1.2a2.5 2.5 0 01-2.3-1.3"/><path d="M5.6 5.6l12.8 12.8"/>',hourglass:'<path d="M6 3h12M6 21h12M7 3v3.5a5 5 0 005 5 5 5 0 005-5V3M7 21v-3.5a5 5 0 015-5 5 5 0 015 5V21"/>',save:'<path d="M5 3h11l3 3v14a1 1 0 01-1 1H6a1 1 0 01-1-1V3z"/><path d="M8 3v5h7V3M8 21v-7h8v7"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',exit:'<path d="M15 4h4a1 1 0 011 1v14a1 1 0 01-1 1h-4"/><path d="M10 17l-5-5 5-5M5 12h11"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',cursor:'<path d="M5 3l14 7-6 2-2 6L5 3z"/>',grid:'<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/>',lamp:'<path d="M9 2h6l3 7H6l3-7z"/><path d="M12 9v11M8 21h8"/>',tree:'<path d="M12 22v-6"/><path d="M12 2l6 9h-3l4 5H5l4-5H6l6-9z"/>',snow:'<path d="M12 2v20M3.5 7l17 10M20.5 7l-17 10"/>',pause_c:'<circle cx="12" cy="12" r="9"/><path d="M10 9v6M14 9v6"/>',levelup:'<path d="M12 19V5M5 12l7-7 7 7"/>',thief:'<path d="M4 9.5C4 6 7.6 3 12 3s8 3 8 6.5"/><path d="M3 10h18v3H3z"/><circle cx="8.5" cy="11.5" r=".8"/><circle cx="15.5" cy="11.5" r=".8"/><path d="M7 17c1.5 2 8.5 2 10 0"/>',chevron:'<path d="M9 6l6 6-6 6"/>',wifi:'<path d="M2 8.5a15 15 0 0120 0M5 12a10 10 0 0114 0M8.5 15.5a5 5 0 017 0M12 19v.01"/>'};function Ae(n,e=20,t=""){return`<svg class="ico ${t}" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${Om[n]||Om.info}</svg>`}var Ro="2.0.0";var gd=["2,3","3,3","2,4","3,4"];function xd(n){return Math.round(3e3*Math.pow(1.42,n-gd.length)/50)*50}var Cs=2.8,km=5e3,_d={kuru:{name:"Kuru g\u0131da"},temizlik:{name:"Temizlik & bak\u0131m"},icecek:{name:"\u0130\xE7ecek"},sut:{name:"S\xFCt \xFCr\xFCnleri"},donuk:{name:"Dondurulmu\u015F"},manav:{name:"Manav"},firin:{name:"F\u0131r\u0131n"}},Jn=[{id:"ekmek",name:"Ekmek",cat:"firin",cost:3,base:7,level:1,shape:"loaf",c1:14263131,c2:11893301,box:20,demand:1.6},{id:"elma",name:"Elma",cat:"manav",cost:2,base:5,level:1,shape:"fruit",c1:13119535,c2:5934892,box:30,demand:1.2},{id:"domates",name:"Domates",cat:"manav",cost:2.5,base:6,level:1,shape:"fruit",c1:14696747,c2:4160042,box:30,demand:1.1},{id:"su",name:"Su (1,5 L)",cat:"icecek",cost:1.5,base:4,level:1,shape:"bottle",c1:10474738,c2:1994680,box:24,demand:1.4},{id:"kola",name:"Kola",cat:"icecek",cost:4,base:9,level:1,shape:"can",c1:11739178,c2:15658734,box:24,demand:1},{id:"makarna",name:"Makarna",cat:"kuru",cost:4,base:9,level:1,shape:"box",c1:2775992,c2:15911244,box:20,demand:1},{id:"cips",name:"Cips",cat:"kuru",cost:5,base:12,level:1,shape:"bag",c1:15905076,c2:13779756,box:20,demand:1},{id:"sut",name:"S\xFCt",cat:"sut",cost:6,base:13,level:2,shape:"carton",c1:16185074,c2:3112920,box:20,demand:1.2},{id:"yogurt",name:"Yo\u011Furt",cat:"sut",cost:8,base:17,level:2,shape:"tub",c1:16053487,c2:3842906,box:16,demand:.9},{id:"pirinc",name:"Pirin\xE7",cat:"kuru",cost:9,base:19,level:2,shape:"bag",c1:15854816,c2:9071419,box:16,demand:.7},{id:"muz",name:"Muz",cat:"manav",cost:5,base:11,level:3,shape:"banana",c1:15913546,c2:7035434,box:24,demand:.9},{id:"deterjan",name:"Deterjan",cat:"temizlik",cost:25,base:52,level:3,shape:"jug",c1:3122118,c2:16777215,box:8,demand:.5},{id:"cikolata",name:"\xC7ikolata",cat:"kuru",cost:6,base:14,level:3,shape:"bar",c1:5977120,c2:14201420,box:30,demand:1},{id:"peynir",name:"Beyaz peynir",cat:"sut",cost:30,base:62,level:4,shape:"tub",c1:16513778,c2:2907816,box:10,demand:.6},{id:"dondurma",name:"Dondurma",cat:"donuk",cost:12,base:26,level:4,shape:"tub",c1:16237526,c2:8011421,box:12,demand:.8},{id:"meyvesuyu",name:"Meyve suyu",cat:"icecek",cost:6,base:14,level:4,shape:"carton",c1:15964715,c2:3968316,box:20,demand:.8},{id:"simit",name:"Simit",cat:"firin",cost:3,base:8,level:5,shape:"ring",c1:12155452,c2:7027994,box:30,demand:1},{id:"sampuan",name:"\u015Eampuan",cat:"temizlik",cost:18,base:39,level:5,shape:"bottle",c1:9329617,c2:16777215,box:12,demand:.5},{id:"pizza",name:"Donuk pizza",cat:"donuk",cost:22,base:48,level:6,shape:"flatbox",c1:13056811,c2:15913546,box:10,demand:.6},{id:"kahve",name:"Kahve",cat:"kuru",cost:40,base:85,level:6,shape:"jar",c1:4860954,c2:13213802,box:12,demand:.5},{id:"cay",name:"\xC7ay",cat:"kuru",cost:35,base:72,level:7,shape:"box",c1:12597547,c2:15786688,box:12,demand:.7},{id:"tereyag",name:"Tereya\u011F\u0131",cat:"sut",cost:45,base:92,level:7,shape:"bar",c1:16179338,c2:13015852,box:12,demand:.4},{id:"havlu",name:"Ka\u011F\u0131t havlu",cat:"temizlik",cost:20,base:44,level:8,shape:"roll",c1:16777215,c2:8370150,box:12,demand:.6},{id:"enerji",name:"Enerji i\xE7ece\u011Fi",cat:"icecek",cost:10,base:24,level:8,shape:"can",c1:1776420,c2:8187978,box:24,demand:.6}],pn=Object.fromEntries(Jn.map(n=>[n.id,n])),Bm=[{id:"raf",name:"Raflar"},{id:"sogutma",name:"So\u011Futucular"},{id:"kasa",name:"Kasa"},{id:"depo",name:"Depo"},{id:"personel",name:"Personel"},{id:"dekor",name:"Dekor"},{id:"isik",name:"Ayd\u0131nlatma"},{id:"dis",name:"D\u0131\u015F mekan"}],ua=[{id:"marketraf",cat:"raf",name:"Market raf\u0131",price:250,level:1,w:2,d:1,kind:"shelf",accepts:["kuru","temizlik"],cap:40,desc:"Kuru g\u0131da ve temizlik \xFCr\xFCnleri"},{id:"uzunraf",cat:"raf",name:"Uzun market raf\u0131",price:420,level:3,w:3,d:1,kind:"shelf",accepts:["kuru","temizlik"],cap:64,desc:"Daha fazla kapasite"},{id:"manav",cat:"raf",name:"Manav tezg\xE2h\u0131",price:350,level:1,w:2,d:1,kind:"shelf",accepts:["manav"],cap:60,desc:"Meyve ve sebze"},{id:"firin",cat:"raf",name:"Ekmek stand\u0131",price:300,level:1,w:2,d:1,kind:"shelf",accepts:["firin"],cap:40,desc:"Ekmek ve simit"},{id:"icecekdolap",cat:"sogutma",name:"\u0130\xE7ecek dolab\u0131",price:600,level:1,w:2,d:1,kind:"shelf",accepts:["icecek"],cap:48,desc:"So\u011Fuk i\xE7ecekler"},{id:"sutdolap",cat:"sogutma",name:"S\xFCt reyonu dolab\u0131",price:650,level:2,w:2,d:1,kind:"shelf",accepts:["sut"],cap:40,desc:"S\xFCt, yo\u011Furt, peynir"},{id:"dondurucu",cat:"sogutma",name:"Dondurucu",price:800,level:4,w:2,d:1,kind:"shelf",accepts:["donuk"],cap:36,desc:"Dondurulmu\u015F \xFCr\xFCnler"},{id:"kasa",cat:"kasa",name:"Kasa bankosu",price:500,level:1,w:2,d:1,kind:"register",desc:"Kasiyer veya sen \xF6deme al\u0131rs\u0131n"},{id:"selfkasa",cat:"kasa",name:"Self servis kasa",price:1800,level:6,w:1,d:1,kind:"selfcheck",desc:"Personelsiz, biraz yava\u015F"},{id:"deporaf",cat:"depo",name:"Depo raf\u0131",price:300,level:1,w:2,d:1,kind:"storage",cap:120,desc:"Depo kapasitesi +120"},{id:"palet",cat:"depo",name:"Palet istif alan\u0131",price:700,level:5,w:2,d:2,kind:"storage",cap:320,desc:"Depo kapasitesi +320"},{id:"mudurmasa",cat:"personel",name:"M\xFCd\xFCr masas\u0131",price:600,level:3,w:2,d:1,kind:"desk",desc:"M\xFCd\xFCr i\xE7in gerekli"},{id:"copkutu",cat:"personel",name:"\xC7\xF6p kutusu",price:40,level:1,w:1,d:1,kind:"bin",desc:"Yak\u0131n\u0131nda \xE7\xF6p at\u0131lmaz"},{id:"konteyner",cat:"personel",name:"\xC7\xF6p konteyneri",price:250,level:2,w:2,d:1,kind:"dumpster",desc:"Temizlik\xE7i i\xE7in gerekli"},{id:"kamera",cat:"personel",name:"G\xFCvenlik kameras\u0131",price:350,level:4,w:1,d:1,kind:"camera",desc:"8 m \xE7evrede h\u0131rs\u0131z\u0131 fark eder"},{id:"bitki",cat:"dekor",name:"Saks\u0131 bitkisi",price:60,level:1,w:1,d:1,kind:"decor",appeal:1,desc:"+1 \xE7ekicilik"},{id:"buyukbitki",cat:"dekor",name:"B\xFCy\xFCk bitki",price:150,level:2,w:1,d:1,kind:"decor",appeal:2,desc:"+2 \xE7ekicilik"},{id:"kampanya",cat:"dekor",name:"Kampanya stand\u0131",price:400,level:3,w:1,d:1,kind:"decor",appeal:4,desc:"+4 \xE7ekicilik"},{id:"banko",cat:"dekor",name:"Bekleme bank\u0131",price:120,level:2,w:2,d:1,kind:"decor",appeal:1,desc:"+1 \xE7ekicilik"},{id:"lamba",cat:"isik",name:"Ayakl\u0131 lamba",price:120,level:1,w:1,d:1,kind:"light",appeal:1,desc:"Gece i\xE7 ayd\u0131nlatma"},{id:"sokaklamba",cat:"isik",name:"Sokak lambas\u0131",price:220,level:2,w:1,d:1,kind:"light",appeal:1,outdoor:!0,desc:"Gece d\u0131\u015F ayd\u0131nlatma"},{id:"agac",cat:"dis",name:"A\u011Fa\xE7",price:180,level:1,w:1,d:1,kind:"decor",appeal:2,desc:"+2 \xE7ekicilik"},{id:"cicek",cat:"dis",name:"\xC7i\xE7eklik",price:90,level:1,w:2,d:1,kind:"decor",appeal:2,desc:"+2 \xE7ekicilik"},{id:"reklam",cat:"dis",name:"Reklam panosu",price:1500,level:5,w:2,d:1,kind:"decor",appeal:10,desc:"+10 \xE7ekicilik"}],mn=Object.fromEntries(ua.map(n=>[n.id,n])),Is=[{id:"siva",name:"S\u0131va duvar",price:20,level:1,color:15722716},{id:"tugla",name:"Tu\u011Fla duvar",price:32,level:1,color:10902079,tex:"brick"},{id:"cam",name:"Cam duvar",price:70,level:3,color:12575733,glass:!0}],rs=[{id:"kapi",name:"Kap\u0131",price:180,level:1,kind:"door",span:1},{id:"otokapi",name:"Otomatik cam kap\u0131",price:650,level:1,kind:"door",span:2},{id:"pencere",name:"Pencere",price:90,level:1,kind:"window",span:1},{id:"vitrin",name:"Vitrin cam\u0131",price:160,level:2,kind:"window",span:1,big:!0}],rh=[{id:"beton",name:"Beton",price:3,level:1},{id:"fayans",name:"Beyaz fayans",price:6,level:1},{id:"parke",name:"Ah\u015Fap parke",price:9,level:2},{id:"damali",name:"Damal\u0131 karo",price:8,level:2},{id:"mermer",name:"Mermer",price:16,level:5}],zm=[15722716,16777215,14280434,16046534,14477520,15917737,2964042,9059118,4025175,16742981],Co=[{id:"kasiyer",name:"Kasiyer",hire:200,wage:6,level:1,needs:"register",desc:"Bo\u015F bir kasada durup \xF6demeleri al\u0131r."},{id:"reyon",name:"Reyon g\xF6revlisi",hire:200,wage:6,level:1,needs:null,desc:"Depodan \xFCr\xFCn al\u0131p bo\u015Falan raflar\u0131 doldurur."},{id:"sofor",name:"\u015Eof\xF6r",hire:300,wage:8,level:1,needs:null,desc:"Minib\xFCsle rampadaki kolileri depoya ta\u015F\u0131r."},{id:"temizlik",name:"Temizlik\xE7i",hire:200,wage:5,level:2,needs:"dumpster",desc:"Yerdeki \xE7\xF6pleri toplar. \xC7\xF6p konteyneri gerekir."},{id:"mudur",name:"M\xFCd\xFCr",hire:400,wage:12,level:3,needs:"desk",desc:"Depo hedefinin alt\u0131na d\xFC\u015Fen \xFCr\xFCnleri otomatik sipari\u015F eder."},{id:"guvenlik",name:"G\xFCvenlik g\xF6revlisi",hire:300,wage:9,level:4,needs:null,desc:"H\u0131rs\u0131zlar\u0131 yakalar. Kameralarla daha etkili."}],Ps=Object.fromEntries(Co.map(n=>[n.id,n])),ah=.25,oh=160;function Io(n){return Math.round(220*Math.pow(n,1.55))}var Hm=["Ay\u015Fe","Mehmet","Zeynep","Ali","Elif","Can","Deniz","Emre","Selin","Burak","Ece","Kerem","Derya","Mert","Ceren","Onur","Nazl\u0131","Tolga","\u0130rem","Yusuf","Sena","Hakan","Duru","Arda","Melis","Bar\u0131\u015F","Gizem","O\u011Fuz","Pelin","Kaan"],Gm=["Y\u0131lmaz","Kaya","Demir","\u015Eahin","\xC7elik","Y\u0131ld\u0131z","Ayd\u0131n","\xD6zt\xFCrk","Arslan","Do\u011Fan","K\u0131l\u0131\xE7","Aslan","Ko\xE7","Kurt","Polat"];var h1=new Set(rs.filter(n=>n.kind==="door").map(n=>n.id)),Bn=(n,e)=>e*64+n,Ui=(n,e)=>n>=0&&e>=0&&n<64&&e<56;function u1(n,e){let t=Math.floor((n-8)/8),i=Math.floor((e-4)/8);return t<0||i<0||t>=6||i>=5?null:t+","+i}function as(n,e){let t=u1(n,e);return!!t&&N.S.chunks.includes(t)}function Md(n){if(N.S.chunks.includes(n))return!1;let[e,t]=n.split(",").map(Number);return[[1,0],[-1,0],[0,1],[0,-1]].some(([i,s])=>N.S.chunks.includes(e+i+","+(t+s)))}var d1=(n,e)=>e>=44&&e<=45,ui=new Int32Array(3584),Ot=new Map;function yd(n,e,t,i){return t===n+1?`v,${t},${e}`:t===n-1?`v,${n},${e}`:i===e+1?`h,${n},${i}`:i===e-1?`h,${n},${e}`:null}function Ls(n,e,t,i){let s=Ot.get(yd(n,e,t,i));return!!s&&!(s.open&&h1.has(s.open.id))}function f1(n){let[e,t,i]=n.split(","),s=+t,r=+i;return e==="h"?[[s,r-1],[s,r]]:[[s-1,r],[s,r]]}function Sd(n){return f1(n).some(([e,t])=>Ui(e,t)&&as(e,t))}var zn=new Map;function fr(n,e){return!Ui(n,e)||e>=46||ui[Bn(n,e)]?!1:d1(n,e)||as(n,e)}function p1(n,e,t,i,s){if(!s(t,i))return!1;let r=t-n,a=i-e;return r&&a?!(!s(n+r,e)||!s(n,e+a)||Ls(n,e,n+r,e)||Ls(n+r,e,t,i)||Ls(n,e,n,e+a)||Ls(n,e+a,t,i)):!Ls(n,e,t,i)}var m1=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]],Po=new Float32Array(3584),vd=new Int32Array(3584),lh=new Uint8Array(3584);function Vm(n,e,t,i,s=fr){if(n=Ft(n,0,63),e=Ft(e,0,55),n===t&&e===i)return[];if(!Ui(t,i)||!s(t,i))return null;Po.fill(1/0),vd.fill(-1),lh.fill(0);let r=[],a=(_,p)=>{r.push([_,p]);let m=r.length-1;for(;m>0;){let v=m-1>>1;if(r[v][0]<=r[m][0])break;[r[v],r[m]]=[r[m],r[v]],m=v}},o=()=>{let _=r[0],p=r.pop();if(r.length){r[0]=p;let m=0;for(;;){let v=2*m+1,b=v+1,y=m;if(v<r.length&&r[v][0]<r[y][0]&&(y=v),b<r.length&&r[b][0]<r[y][0]&&(y=b),y===m)break;[r[y],r[m]]=[r[m],r[y]],m=y}}return _},l=(_,p)=>{let m=Math.abs(_-t),v=Math.abs(p-i);return m+v-.586*Math.min(m,v)},c=Bn(n,e),h=Bn(t,i);Po[c]=0,a(l(n,e),c);let u=!1,d=0;for(;r.length&&d++<6e3;){let[,_]=o();if(lh[_])continue;if(lh[_]=1,_===h){u=!0;break}let p=_%64,m=_/64|0;for(let[v,b,y]of m1){let T=p+v,w=m+b;if(!Ui(T,w))continue;let x=Bn(T,w);if(lh[x]||!p1(p,m,T,w,s))continue;let E=Po[_]+y;E<Po[x]&&(Po[x]=E,vd[x]=_,a(E+l(T,w),x))}}if(!u)return null;let f=[],g=h;for(;g!==c;)f.push([g%64,g/64|0]),g=vd[g];return f.reverse()}var Wm=[[0,1],[1,0],[0,-1],[-1,0]];function bd(n,e,t,i){let s=i%2?n.d:n.w,r=i%2?n.w:n.d,a=[];for(let o=0;o<s;o++)for(let l=0;l<r;l++)a.push([e+o,t+l]);return{cells:a,fw:s,fd:r}}function Xm(n,e,t,i){let{cells:s}=bd(n,e,t,i),r=new Set(s.map(a=>a.join(",")));for(let[a,o]of s)if(!Ui(a,o)||!as(a,o)||ui[Bn(a,o)]||r.has(a+1+","+o)&&Ot.has(yd(a,o,a+1,o))||r.has(a+","+(o+1))&&Ot.has(yd(a,o,a,o+1)))return!1;return!0}function pr(n){let[e,t]=Wm[n.rot],i=new Set(n.cells.map(s=>s.join(",")));return n.cells.map(([s,r])=>[s+e,r+t,s,r]).filter(s=>!i.has(s[0]+","+s[1])&&!Ls(s[2],s[3],s[0],s[1])).map(s=>[s[0],s[1]])}function $m(n){let[e,t]=Wm[n.rot],i=new Set(n.cells.map(s=>s.join(",")));return n.cells.map(([s,r])=>[s-e,r-t,s,r]).filter(s=>!i.has(s[0]+","+s[1])&&!Ls(s[2],s[3],s[0],s[1])).map(s=>[s[0],s[1]])}function Do(n){let e=new Set(n.cells.map(i=>i.join(","))),t=[];for(let[i,s]of n.cells)for(let[r,a]of[[1,0],[-1,0],[0,1],[0,-1]]){let o=i+r+","+(s+a);!e.has(o)&&!Ls(i,s,i+r,s+a)&&t.push([i+r,s+a])}return t}var Od={};Z0(Od,{DOCK:()=>Ns,ROAD:()=>$t,applyShadowSetting:()=>ph,buildWorld:()=>Ld,cityBlocks:()=>Cd,cullBuildings:()=>Fd,dayFactor:()=>l0,dockGroup:()=>mr,hemi:()=>Id,initTraffic:()=>Dd,initVehicles:()=>Ud,lampLights:()=>ki,nightMats:()=>os,plotGroup:()=>Oi,rebuildPlotVisual:()=>Oo,renderDock:()=>xa,sky:()=>fh,sun:()=>qt,truck:()=>ft,updateSky:()=>Pd,updateTraffic:()=>Nd,van:()=>Ue});var pa=class n extends en{constructor(){let e=n.SkyShader,t=new oi({name:e.name,uniforms:Jc.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:_n,depthWrite:!1});super(new zt(1,1,1),t),this.isSky=!0}};pa.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new I},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function Ym(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new rn;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(u.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=qm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);let g=qm(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function qm(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new In(a,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let _=h.getComponent(d,g);o.setComponent(d+u,g,_)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function g1(n,e){let t=n.toNonIndexed?n.toNonIndexed():n,i=new Je(e),s=t.attributes.position.count,r=new Float32Array(s*3);for(let a=0;a<s;a++)r[a*3]=i.r,r[a*3+1]=i.g,r[a*3+2]=i.b;return t.setAttribute("color",new In(r,3)),t.attributes.uv&&t.deleteAttribute("uv"),t}var dt=(n,e=0,t=0,i=0,s=0,r=0,a=0,o=1,l=1,c=1)=>{let h=new yt().compose(new I(e,t,i),new Un().setFromEuler(new qn(s,r,a)),new I(o,l,c));return n.applyMatrix4(h),n},Ed=new Map;function ch(n){if(Ed.has(n))return Ed.get(n);let e=pn[n],t=e.c1,i=e.c2,s=[],r=(o,l)=>s.push(g1(o,l));switch(e.shape){case"box":r(dt(new zt(.13,.2,.06),0,.1),t),r(dt(new zt(.132,.06,.062),0,.12),i);break;case"bag":r(dt(new Nt(.075,.08,.2,8),0,.1,0,0,0,0,1,1,.45),t),r(dt(new zt(.15,.025,.02),0,.205),i),r(dt(new zt(.09,.07,.072),0,.09),i);break;case"bottle":r(dt(new Nt(.038,.04,.2,12),0,.1),t),r(dt(new Nt(.016,.034,.06,12),0,.23),t),r(dt(new Nt(.017,.017,.025,10),0,.27),i),r(dt(new Nt(.041,.041,.07,12),0,.1),i);break;case"can":r(dt(new Nt(.033,.033,.12,14),0,.06),t),r(dt(new Nt(.03,.033,.01,14),0,.125),13620184),r(dt(new Nt(.0335,.0335,.03,14),0,.07),i);break;case"carton":r(dt(new zt(.07,.17,.07),0,.085),t),r(dt(new Nt(0,.05,.04,4,1),0,.19,0,0,Math.PI/4),t),r(dt(new zt(.072,.06,.072),0,.09),i);break;case"tub":r(dt(new Nt(.06,.05,.08,16),0,.04),t),r(dt(new Nt(.063,.063,.012,16),0,.085),i);break;case"jar":r(dt(new Nt(.045,.045,.13,14),0,.065),t),r(dt(new Nt(.042,.042,.03,14),0,.145),i),r(dt(new Nt(.046,.046,.05,14),0,.07),i);break;case"jug":r(dt(new zt(.12,.2,.08),0,.1),t),r(dt(new Nt(.02,.02,.03,10),-.03,.215),i),r(dt(new Ss(.03,.01,6,10),.03,.2,0,0,Math.PI/2),t),r(dt(new zt(.1,.08,.082),0,.1),i);break;case"bar":r(dt(new zt(.16,.025,.07),0,.013),t),r(dt(new zt(.05,.027,.072),.03,.013),i);break;case"loaf":r(dt(new jr(.055,.14,4,10),0,.05,0,0,0,Math.PI/2,1,.8,1),t),r(dt(new zt(.15,.01,.03),0,.093),i);break;case"fruit":r(dt(new Zn(.045,12,10),0,.045),t),r(dt(new Nt(.004,.004,.02,4),0,.095),i);break;case"banana":r(dt(new Ss(.08,.018,6,12,Math.PI*.75),0,.03,0,Math.PI/2,0,.3),t),r(dt(new Ss(.08,.018,6,12,Math.PI*.75),.02,.05,.01,Math.PI/2,0,.5),t);break;case"ring":r(dt(new Ss(.06,.018,8,18),0,.018,0,Math.PI/2),t);break;case"flatbox":r(dt(new zt(.2,.04,.2),0,.02),t),r(dt(new zt(.12,.042,.12),0,.02),i);break;case"roll":r(dt(new Nt(.05,.05,.2,14),0,.1),t),r(dt(new Nt(.051,.051,.05,14),0,.1),i);break;default:r(dt(new zt(.1,.15,.1),0,.075),t)}let a=Ym(s);return a.computeBoundingBox(),a.computeVertexNormals(),Ed.set(n,a),a}var wd=new wt({vertexColors:!0,roughness:.55,metalness:.02}),bi={};function Zm(n){let e=new _i;e.add(new ji(16777215,8952234,1.6));let t=new Qi(16777215,2.2);t.position.set(2,3,4),e.add(t);let i=new Yt(30,1,.01,10),s=new xn(128,128);s.texture.colorSpace=Qt;let r=new Uint8Array(16384*4),a=document.createElement("canvas");a.width=a.height=128;let o=a.getContext("2d"),l=n.getRenderTarget(),c=n.toneMapping;n.toneMapping=On;for(let h of Jn){let u=ch(h.id),d=new tt,g=u.boundingBox.getSize(new I),_=[[-.6,0,0],[.6,0,0],[0,0,-.5]];(h.shape==="fruit"||h.shape==="ring"?[[0,0,0],[-.9,0,.2],[.9,0,.2],[0,.9,-.3]]:[[0,0,0]]).forEach(([w,x,E])=>{let L=new en(u,wd);L.position.set(w*g.x,x*g.y*.8,E*g.z),d.add(L)}),d.rotation.y=-.5,e.add(d);let m=new Fn().setFromObject(d),v=m.getCenter(new I),y=m.getSize(new I).length()*.5/Math.sin(15*Math.PI/180)*1.05;i.position.set(v.x+y*.35,v.y+y*.35,v.z+y*.87),i.lookAt(v),n.setRenderTarget(s),n.setClearColor(0,0),n.clear(),n.render(e,i),n.readRenderTargetPixels(s,0,0,128,128,r);let T=o.createImageData(128,128);for(let w=0;w<128;w++)for(let x=0;x<128;x++){let E=((127-w)*128+x)*4,L=(w*128+x)*4;for(let R=0;R<4;R++)T.data[L+R]=r[E+R]}o.clearRect(0,0,128,128),o.putImageData(T,0,0),bi[h.id]=a.toDataURL(),e.remove(d)}n.setRenderTarget(l),n.toneMapping=c,n.setClearColor(0,1),s.dispose()}var it={white:()=>ie(15987697,{roughness:.5}),metal:()=>ie(12172998,{roughness:.35,metalness:.6}),dark:()=>ie(2895928,{roughness:.5}),wood:()=>ie(11040586,{roughness:.7}),woodDark:()=>ie(7293484,{roughness:.7}),accent:()=>ie(16742981,{roughness:.5}),green:()=>ie(3126144,{roughness:.5}),glass:()=>new vi({color:14676735,roughness:.05,metalness:0,transmission:0,transparent:!0,opacity:.22,depthWrite:!1})};function x1(n,e,t){let i=it.white(),s=it.metal();n.add($(e-.04,.12,t-.1,it.dark(),0,.06,0)),n.add($(e-.04,1.75,.05,i,0,.95,-t/2+.12));for(let o of[-1,1])n.add($(.05,1.8,t-.12,i,o*(e/2-.045),.9,0));let r=[.16,.56,.96,1.36],a=[];return r.forEach(o=>{n.add($(e-.12,.03,t-.28,s,0,o,.02)),n.add($(e-.12,.05,.015,it.accent(),0,o+.01,t/2-.13,!1)),a.push({y:o+.015,x0:-e/2+.1,x1:e/2-.1,z0:-t/2+.2,z1:t/2-.18})}),n.add($(e-.04,.22,.04,it.accent(),0,1.9,-t/2+.12)),a}function ma(n){let e=new tt,t=n.w,i=n.d,s=[],r=e.userData;switch(n.id){case"marketraf":case"uzunraf":s=x1(e,t,i);break;case"manav":{let a=it.wood();e.add($(t-.1,.55,i-.15,a,0,.275,0));let o=$(t-.12,.08,.38,it.woodDark(),0,.62,.18);o.rotation.x=.18,e.add(o);let l=$(t-.12,.08,.34,it.woodDark(),0,.86,-.2);l.rotation.x=.18,e.add(l),e.add($(t-.1,1.1,.05,a,0,1,-i/2+.1)),e.add($(t-.1,.25,.06,it.green(),0,1.5,-i/2+.12)),s=[{y:.66,x0:-t/2+.12,x1:t/2-.12,z0:.02,z1:.32,pile:!0},{y:.9,x0:-t/2+.12,x1:t/2-.12,z0:-.36,z1:-.06,pile:!0}];break}case"firin":{let a=it.wood();e.add($(t-.1,.7,i-.2,a,0,.35,0)),e.add($(t-.1,.04,i-.2,it.woodDark(),0,.72,0)),e.add($(t-.1,.04,.4,it.woodDark(),0,1.1,-.15));for(let o of[-1,1])e.add($(.05,1.4,.05,it.woodDark(),o*(t/2-.1),.9,-.3));e.add($(t-.1,.28,.04,ie(15913546),0,1.5,-.3)),s=[{y:.74,x0:-t/2+.12,x1:t/2-.12,z0:-.2,z1:.32},{y:1.12,x0:-t/2+.12,x1:t/2-.12,z0:-.32,z1:.02}];break}case"icecekdolap":{let a=ie(3159359,{roughness:.4}),o=ie(15660795,{emissive:12576511,emissiveIntensity:.35});e.add($(t-.04,2.05,.06,a,0,1.025,-i/2+.06));for(let h of[-1,1])e.add($(.06,2.05,i-.08,a,h*(t/2-.05),1.025,0));e.add($(t-.04,.18,i-.08,a,0,.09,0)),e.add($(t-.04,.22,i-.08,a,0,1.97,0)),e.add($(t-.16,1.7,.02,o,0,1.03,-i/2+.1,!1)),e.add($(t-.1,.12,.02,it.accent(),0,1.97,i/2-.03,!1));let l=Xe(vn(t/2-.08,1.7,.02),it.glass(),-t/4+.01,1.03,i/2-.06,!1,!1);e.add(l);let c=l.clone();c.position.x=t/4-.01,e.add(c),e.add($(.02,1.72,.04,a,0,1.03,i/2-.06)),[.22,.62,1.02,1.42].forEach(h=>{e.add($(t-.16,.02,i-.25,it.metal(),0,h,0,!1)),s.push({y:h+.01,x0:-t/2+.12,x1:t/2-.12,z0:-i/2+.16,z1:i/2-.16})}),r.coolLight=!0;break}case"sutdolap":{let a=ie(15330801,{roughness:.4}),o=ie(14542831,{emissive:12576511,emissiveIntensity:.25});e.add($(t-.04,2,.1,a,0,1,-i/2+.08));for(let l of[-1,1])e.add($(.06,2,i-.1,a,l*(t/2-.05),1,0));e.add($(t-.04,.45,i-.1,a,0,.225,.02)),e.add($(t-.04,.2,.55,a,0,1.92,-.2)),e.add($(t-.04,.08,.03,ie(3112920,{emissive:3112920,emissiveIntensity:.6}),0,1.86,.09,!1)),e.add($(t-.2,1.4,.02,o,0,1.15,-i/2+.14,!1)),[.47,.85,1.2,1.52].forEach((l,c)=>{let h=c===0?.3:.18;e.add($(t-.16,.02,.5,it.metal(),0,l,-.12+(c===0?.08:0),!1)),s.push({y:l+.01,x0:-t/2+.12,x1:t/2-.12,z0:-.34,z1:-.34+h+.12})}),r.coolLight=!0;break}case"dondurucu":{let a=ie(16054008,{roughness:.35});e.add($(t-.06,.82,i-.12,a,0,.41,0)),e.add($(t-.2,.02,i-.26,ie(13625847,{emissive:10475250,emissiveIntensity:.3}),0,.6,0,!1));let o=Xe(vn(t-.1,.02,i-.16),it.glass(),0,.85,0,!1,!1);e.add(o),e.add($(t-.06,.06,.04,ie(3112920),0,.84,i/2-.08)),s=[{y:.61,x0:-t/2+.14,x1:t/2-.14,z0:-i/2+.16,z1:i/2-.16,lay:!0}];break}case"kasa":{e.add($(t-.1,.88,.62,it.wood(),0,.44,.05)),e.add($(t-.06,.04,.66,ie(3817289),0,.9,.05)),e.add($(1.1,.03,.36,ie(1382171,{roughness:.9}),-.3,.93,.1)),e.add($(.06,.06,.4,it.metal(),.27,.95,.1));let a=$(.38,.26,.04,ie(1908775),.62,1.22,-.16);a.rotation.x=-.25,e.add(a);let o=$(.33,.21,.01,ie(10482374,{emissive:4185224,emissiveIntensity:.4}),.62,1.225,-.135,!1);o.rotation.x=-.25,e.add(o),r.screen=o,e.add(Zt(.025,.025,.25,8,it.dark(),.62,1.03,-.18)),e.add($(.12,.05,.18,it.dark(),.55,.96,.25)),e.add($(.3,.12,.3,ie(10133931),.62,.98,-.18)),r.queueSide=!0;break}case"selfkasa":{e.add($(.7,.85,.55,ie(15198958),0,.425,0)),e.add($(.72,.04,.6,it.dark(),0,.87,.02));let a=$(.45,.34,.05,it.dark(),0,1.25,-.12);a.rotation.x=-.35,e.add(a);let o=$(.4,.29,.01,ie(10475519,{emissive:5223423,emissiveIntensity:.6}),0,1.255,-.093,!1);o.rotation.x=-.35,e.add(o),r.screen=o,e.add(Zt(.02,.02,.35,8,it.dark(),0,1.05,-.17)),e.add($(.7,.12,.04,it.green(),0,.7,.28,!1));break}case"deporaf":case"palet":{if(n.id==="deporaf"){let a=ie(2775992,{roughness:.5}),o=ie(15895592,{roughness:.5});for(let l of[-1,1])for(let c of[-1,1])e.add($(.07,2.4,.07,a,l*(t/2-.06),1.2,c*(i/2-.1)));[.1,.9,1.7].forEach(l=>{for(let c of[-1,1])e.add($(t-.06,.08,.05,o,0,l,c*(i/2-.1)));e.add($(t-.12,.02,i-.2,ie(10133414,{metalness:.5,roughness:.4}),0,l+.05,0,!1))}),r.storageLevels=[.16,.96,1.76],r.storageCols=3,r.storageRows=1}else{for(let[a,o]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])e.add($(.9,.12,.9,it.wood(),a,.06,o));r.storageLevels=[.12,.62,1.12],r.storageCols=4,r.storageRows=4,r.pallet=!0}r.storageBoxes=new vs(vn(.44,.42,.44),new wt({map:nn.cardboard,roughness:.85}),64),r.storageBoxes.count=0,r.storageBoxes.castShadow=!0,e.add(r.storageBoxes);break}case"mudurmasa":{e.add($(t-.2,.05,i-.25,it.woodDark(),0,.75,0));for(let l of[-1,1])e.add($(.05,.73,i-.3,it.dark(),l*(t/2-.15),.37,0));let a=$(.55,.33,.03,it.dark(),.1,1.05,-.15);e.add(a),e.add($(.5,.28,.01,ie(10475519,{emissive:5218271,emissiveIntensity:.5}),.1,1.05,-.134,!1)),e.add(Zt(.02,.02,.15,8,it.dark(),.1,.85,-.17)),e.add($(.4,.02,.14,it.dark(),.1,.785,.08));let o=new tt;o.add($(.48,.07,.48,it.dark(),0,.48,0)),o.add($(.48,.55,.06,it.dark(),0,.8,.22)),o.add(Zt(.03,.03,.42,8,it.metal(),0,.24,0)),o.position.set(.1,0,.42),e.add(o);break}case"copkutu":e.add(Zt(.2,.17,.7,16,ie(7305090,{metalness:.5,roughness:.4}),0,.35,0)),e.add(Zt(.21,.21,.04,16,it.dark(),0,.71,0));break;case"konteyner":{let a=ie(3046735,{roughness:.6});e.add($(t-.2,1.1,i-.2,a,0,.6,0));let o=$(t-.16,.06,i-.15,ie(2372666),0,1.18,0);o.rotation.x=-.08,e.add(o);for(let l of[-1,1])e.add(Zt(.06,.06,.06,10,it.dark(),l*(t/2-.3),.06,.25));break}case"kamera":{e.add(Zt(.04,.05,2.6,10,ie(10133931,{metalness:.5}),0,1.3,0));let a=new tt;a.add($(.12,.12,.3,ie(15987697),0,0,0)),a.add(Zt(.04,.04,.03,12,it.dark(),0,0,.16)).rotation.x=Math.PI/2;let o=$(.02,.02,.02,ie(16724016,{emissive:16719904,emissiveIntensity:2}),.04,.05,.14,!1);a.add(o),a.position.set(0,2.55,.1),a.rotation.x=.35,e.add(a),r.camHead=a;break}case"bitki":case"buyukbitki":{let a=n.id==="bitki"?1:1.5;e.add(Zt(.2*a,.15*a,.38*a,16,ie(14209736),0,.19*a,0));let o=ie(4165445,{roughness:.8}),l=ie(5679194,{roughness:.8});for(let c=0;c<6;c++){let h=Xe(new Zn(.16*a,10,8),c%2?o:l,ke(-.1,.1)*a,(.5+c*.09)*a+.1,ke(-.1,.1)*a);h.scale.set(1,1.3,1),e.add(h)}break}case"kampanya":{e.add($(.7,.9,.5,ie(16742981),0,.45,0));let a=tn(256,256,o=>{o.fillStyle="#fff",o.fillRect(0,0,256,256),o.fillStyle="#ff7a45",o.font="900 64px sans-serif",o.textAlign="center",o.fillText("%25",128,120),o.fillStyle="#2b2a33",o.font="800 30px sans-serif",o.fillText("\u0130ND\u0130R\u0130M",128,170)});e.add(Zt(.02,.02,.8,8,it.dark(),0,1.3,0)),e.add($(.6,.6,.03,new wt({map:a,roughness:.6}),0,1.75,0));for(let o=0;o<8;o++)e.add($(.14,.18,.1,ie(An([13779756,2775992,15905076,3842906])),-.24+o%4*.16,.99,-.1+Math.floor(o/4)*.2));break}case"banko":{e.add($(t-.3,.06,.45,it.wood(),0,.45,0)),e.add($(t-.3,.4,.05,it.wood(),0,.72,-.2));for(let a of[-1,1])e.add($(.06,.45,.45,it.dark(),a*(t/2-.25),.225,0));break}case"lamba":case"sokaklamba":{let a=n.id==="sokaklamba",o=ie(2895928,{roughness:.4,metalness:.5});a?(e.add(Zt(.06,.09,4.2,12,o,0,2.1,0)),e.add($(.08,.08,.9,o,0,4.15,.4)),e.add($(.36,.1,.5,o,0,4.1,.85))):(e.add(Zt(.18,.2,.04,16,o,0,.02,0)),e.add(Zt(.02,.02,1.6,8,o,0,.82,0)),e.add(Zt(.15,.25,.3,16,ie(15985368,{side:li}),0,1.72,0)));let l=new wt({color:16774096,emissive:16766352,emissiveIntensity:0}),c=Xe(new Zn(a?.12:.08,12,8),l,0,a?4.02:1.65,a?.85:0,!1,!1);e.add(c);let h=new ir(16766624,0,a?14:8,1.8);h.position.copy(c.position),h.position.y-=.1,e.add(h),r.light=h,r.bulb=l,r.lightMax=a?18:7;break}case"agac":e.add(...Td(1));break;case"cicek":{e.add($(t-.2,.4,.6,ie(8028039),0,.2,0)),e.add($(t-.3,.05,.5,ie(4863011),0,.41,0));for(let a=0;a<16;a++){let o=ke(-t/2+.25,t/2-.25),l=ke(-.2,.2);e.add(Zt(.01,.01,.2,4,ie(4165445),o,.52,l)),e.add(Xe(new Zn(.05,8,6),ie(An([16740241,16765503,16777215,11893728,16747586])),o,.64,l))}break}case"reklam":{let a=ie(5988715,{metalness:.5,roughness:.4});for(let l of[-1,1])e.add(Zt(.07,.07,3.2,10,a,l*.7,1.6,0));let o=tn(512,256,l=>{let c=l.createLinearGradient(0,0,512,256);c.addColorStop(0,"#ff7a45"),c.addColorStop(1,"#ffb347"),l.fillStyle=c,l.fillRect(0,0,512,256),l.fillStyle="#fff",l.font="900 70px sans-serif",l.textAlign="center",l.fillText("MAHALLE",256,110),l.font="800 54px sans-serif",l.fillText("MARKET",256,172),l.font="700 26px sans-serif",l.fillText("Her g\xFCn taze, her g\xFCn yak\u0131n",256,222)});e.add($(2.2,1.2,.12,[a,a,a,a,new wt({map:o,roughness:.5}),a],0,3.4,0));break}}return r.surfaces=s,e.traverse(a=>{a.isMesh&&a.castShadow===void 0&&(a.castShadow=!0)}),e}function Km(n,e,t){let s=ch(t).boundingBox.getSize(new I),r=[];for(let a of e.surfaces){let o=a.lay,l=(o?s.y:s.x)+.015,c=(o?s.x:s.z)+.015,h=Math.max(1,Math.floor((a.x1-a.x0)/l)),u=Math.max(1,Math.floor((a.z1-a.z0)/c)),d=a.pile||o?2:1;for(let f=0;f<d;f++)for(let g=u-1;g>=0;g--)for(let _=0;_<h;_++){let p=a.x0+(_+.5)*((a.x1-a.x0)/h),m=a.z0+(g+.5)*((a.z1-a.z0)/u);r.push({x:p+(a.pile?ke(-.01,.01):0),y:a.y+f*(o?s.x*.9:s.y*.75),z:m,lay:o,rot:a.pile?ke(0,6):0})}}return r}function Td(n=1){let e=[];e.push(Zt(.1*n,.16*n,2.2*n,8,ie(7031347,{roughness:.9}),0,1.1*n,0));let t=[ie(4094522,{roughness:.85}),ie(5016640,{roughness:.85}),ie(3500851,{roughness:.85})],i=7;for(let s=0;s<i;s++){let r=ke(.55,.85)*n,a=s/i*Math.PI*2,o=Xe(new tr(r,2),An(t),Math.cos(a)*.45*n,(2.3+ke(-.2,.6))*n,Math.sin(a)*.45*n);e.push(o)}return e.push(Xe(new tr(.8*n,2),t[1],0,3*n,0)),e}var _1=[15845280,14724222,13011806,9263675,16176824,11038540],v1=[15228277,5213943,15905076,8045178,10186705,4176047,16747610,6056896,15690910,15328474,3093824,10107694],y1=[3426654,2899536,7162945,4545124,2042436,8089436,3881787,9080736],M1=[2825492,4861984,9067052,14267244,1447446,10263708,7024410],No=(n,e)=>new jr(n,e,4,10);function Jm({top:n,pants:e,skin:t,hair:i,staff:s,cap:r}={}){let a=new tt,o=ie(t??An(_1),{roughness:.6}),l=ie(n??An(v1),{roughness:.8}),c=ie(e??An(y1),{roughness:.85}),h=ie(2303274),u=new tt,d=new tt;u.position.set(-.1,.86,0),d.position.set(.1,.86,0),u.add(Xe(No(.075,.62),c,0,-.42,0)),d.add(Xe(No(.075,.62),c,0,-.42,0)),u.add($(.12,.08,.24,h,0,-.82,.04)),d.add($(.12,.08,.24,h,0,-.82,.04)),a.add(u,d);let f=Xe(No(.19,.38),l,0,1.18,0);f.scale.set(1.05,1,.72),a.add(f);let g=new tt,_=new tt;g.position.set(-.27,1.42,0),_.position.set(.27,1.42,0);for(let T of[g,_])T.add(Xe(No(.06,.44),l,0,-.27,0)),T.add(Xe(new Zn(.055,8,6),o,0,-.56,0));a.add(g,_),a.add(Xe(ss(.06,.07,.08,10),o,0,1.52,0));let p=Xe(new Zn(.13,16,12),o,0,1.68,0);p.scale.set(1,1.1,1.02),a.add(p);let m=ie(i??An(M1),{roughness:.9}),v=Xe(new Zn(.136,16,10,0,Math.PI*2,0,Math.PI*.55),m,0,1.7,-.01);if(v.scale.set(1,1.1,1.05),a.add(v),Math.random()<.35&&!s){let T=Xe(No(.05,.12),m,0,1.62,-.14);T.rotation.x=.4,a.add(T)}if(r&&(a.add(Xe(ss(.14,.14,.07,16),ie(r),0,1.8,0)),a.add($(.18,.02,.14,ie(r),0,1.77,.14))),s){a.add($(.08,.05,.01,ie(16777215),.1,1.33,.14,!1));let T=$(.3,.5,.02,ie(s),0,1.08,.14,!1);a.add(T)}let b=ie(1908004);a.add(Xe(new Zn(.018,6,6),b,-.045,1.7,.12,!1),Xe(new Zn(.018,6,6),b,.045,1.7,.12,!1));let y=new tt;return y.position.set(0,1,.32),a.add(y),a.userData={legL:u,legR:d,armL:g,armR:_,hold:y,phase:Math.random()*6},a.traverse(T=>{T.isMesh&&(T.castShadow=!0)}),a}function jm(n,e,t,i,s=1){let r=n.userData;e&&(r.phase+=t*8.5*s);let a=e?Math.sin(r.phase)*.55:0;r.legL.rotation.x+=(a-r.legL.rotation.x)*Math.min(1,t*14),r.legR.rotation.x=-r.legL.rotation.x,i?(r.armL.rotation.x=r.armR.rotation.x=-1.1,r.armL.rotation.z=.15,r.armR.rotation.z=-.15):(r.armL.rotation.x=-r.legL.rotation.x*.8,r.armR.rotation.x=r.legL.rotation.x*.8,r.armL.rotation.z=r.armR.rotation.z=0)}function Qm(){let n=new tt,e=ie(13777980,{roughness:.6});return n.add($(.36,.2,.24,e,0,0,0)),n.add($(.02,.16,.02,ie(2895928),0,.17,0)),n}function hh(){let n=new tt;return n.add(Xe(vn(.44,.38,.44),new wt({map:nn.cardboard,roughness:.85}),0,.05,0)),n}function e0(){let n=new tt,e=Math.random();if(e<.4){let t=Xe(ss(.035,.03,.1,10),ie(16777215),0,.035,0);t.rotation.z=Math.PI/2,n.add(t)}else if(e<.7)n.add(Xe(new tr(.06,0),ie(15328470,{roughness:1}),0,.05,0));else{let t=Xe(new fn(.4,.4),ie(7031338,{transparent:!0,opacity:.55,roughness:.2}),0,.03,0,!1);t.rotation.x=-Math.PI/2,n.add(t)}return n.rotation.y=ke(0,6),n}function S1(n,e,t,i,s=!0){let r=new tt,a=new Ji,o=n/2;a.moveTo(-o,.3),a.lineTo(-o,.75),a.quadraticCurveTo(-o+.05,.85,-o+.3,.85),s&&(a.lineTo(-o+1,.88),a.lineTo(-o+1.5,t),a.lineTo(o-1.3,t),a.lineTo(o-.75,.9)),a.lineTo(o-.15,.82),a.quadraticCurveTo(o,.78,o,.55),a.lineTo(o,.3),a.lineTo(-o,.3);let l=new Ms(a,{depth:e,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2});l.translate(0,0,-e/2);let c=new vi({color:i,roughness:.3,metalness:.4,clearcoat:1,clearcoatRoughness:.15});if(r.add(Xe(l,c)),s){let d=new Ji;d.moveTo(-o+1.08,.9),d.lineTo(-o+1.52,t-.06),d.lineTo(o-1.33,t-.06),d.lineTo(o-.82,.92),d.lineTo(-o+1.08,.9);let f=new Ms(d,{depth:e+.08,bevelEnabled:!1});f.translate(0,0,-(e+.08)/2),r.add(Xe(f,ie(1910323,{roughness:.1,metalness:.6}),0,0,0,!1))}let h=ie(1579292,{roughness:.9}),u=ie(12633290,{metalness:.8,roughness:.3});for(let d of[-o+.65,o-.65])for(let f of[-1,1]){let g=Xe(ss(.33,.33,.24,18),h,d,.33,f*(e/2));g.rotation.x=Math.PI/2,r.add(g);let _=Xe(ss(.18,.18,.25,12),u,d,.33,f*(e/2));_.rotation.x=Math.PI/2,r.add(_)}return r.add($(.05,.12,.3,ie(16775126,{emissive:16773824,emissiveIntensity:.6}),o+.02,.65,-e/2+.25,!1)),r.add($(.05,.12,.3,ie(16775126,{emissive:16773824,emissiveIntensity:.6}),o+.02,.65,e/2-.25,!1)),r.add($(.05,.1,.25,ie(3106,{emissive:2560,emissiveIntensity:.5}),-o-.02,.7,-e/2+.25,!1)),r.add($(.05,.1,.25,ie(3106,{emissive:2560,emissiveIntensity:.5}),-o-.02,.7,e/2-.25,!1)),r}var b1=[12597547,2899536,15528177,8359053,2051705,1118481,13937677,7091331,1999945,12108492];function Ad(){return S1(ke(3.9,4.5),1.7,1.42,An(b1))}function t0(n){return tn(512,256,e=>{e.fillStyle="#ffffff",e.fillRect(0,0,512,256),e.fillStyle="#ff7a45",e.fillRect(0,196,512,60),e.fillStyle="#ff7a45",e.font="900 72px sans-serif",e.textAlign="center",e.fillText("MAHALLE",256,100),e.fillStyle="#2b2a33",e.font="800 46px sans-serif",e.fillText(n,256,160)})}function n0(){let n=new tt,e=new vi({color:16777215,roughness:.35,metalness:.2,clearcoat:.8}),t=5,i=2;n.add($(t-1.1,2,i,e,-.55,1.4,0));let s=new Ji;s.moveTo(0,.4),s.lineTo(0,2.4),s.lineTo(.5,2.4),s.lineTo(1.1,1.3),s.lineTo(1.1,.4);let r=new Ms(s,{depth:i,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04});r.translate(t/2-1.1,0,-i/2),n.add(Xe(r,e));let a=new Ji;a.moveTo(.05,1.45),a.lineTo(.05,2.3),a.lineTo(.48,2.3),a.lineTo(.98,1.45);let o=new Ms(a,{depth:i+.1,bevelEnabled:!1});o.translate(t/2-1.1,0,-(i+.1)/2),n.add(Xe(o,ie(1910323,{roughness:.1,metalness:.6}),0,0,0,!1)),n.add($(t,.25,i+.02,ie(16742981),0,.55,0));let l=new wt({map:t0("M\u0130N\u0130B\xDCS"),roughness:.5}),c=Xe(new fn(3.4,1.5),l,-.6,1.6,i/2+.01,!1);n.add(c);let h=c.clone();h.position.z=-i/2-.01,h.rotation.y=Math.PI,n.add(h),s0(n,[-1.6,1.5],i);let u=new tt;return n.add(u),n.userData.cargo=u,n}function i0(){let n=new tt,e=ie(15987697,{roughness:.5});n.add($(5.2,2.6,2.3,e,-1,1.95,0)),n.add($(1.8,2,2.2,ie(2775992,{roughness:.4,metalness:.3}),2.6,1.5,0)),n.add($(.05,.8,1.9,ie(1910323,{roughness:.1,metalness:.6}),3.51,1.9,0,!1)),n.add($(7.3,.3,2.3,ie(2895928),-.15,.55,0));let t=new wt({map:t0("TOPTAN GIDA"),roughness:.5}),i=Xe(new fn(4.6,2),t,-1,2,1.16,!1);n.add(i);let s=i.clone();return s.position.z=-1.16,s.rotation.y=Math.PI,n.add(s),s0(n,[-2.6,-1.6,2.6],2.2,.45),n}function s0(n,e,t,i=.38){let s=ie(1579292,{roughness:.9}),r=ie(12633290,{metalness:.8,roughness:.3});for(let a of e)for(let o of[-1,1]){let l=Xe(ss(i,i,.28,18),s,a,i,o*(t/2));l.rotation.x=Math.PI/2,n.add(l);let c=Xe(ss(i*.55,i*.55,.29,12),r,a,i,o*(t/2));c.rotation.x=Math.PI/2,n.add(c)}}var $t={z0:46,z1:52,stopZ:47,lane1:49,lane2:51},Ns={x:-14,stopX:-3.5,padX0:-17,padX1:-3,padZ:41.6},Cd=[],fh=new pa;fh.scale.setScalar(4e3);var Ei=fh.material.uniforms;Ei.turbidity.value=5;Ei.rayleigh.value=1.4;Ei.mieCoefficient.value=.004;Ei.mieDirectionalG.value=.82;qe.add(fh);var E1=new la(Pt),o0=new _i,gr=new pa;gr.scale.setScalar(1e3);o0.add(gr);Object.keys(Ei).forEach(n=>{gr.material.uniforms[n]&&(gr.material.uniforms[n].value=Ei[n].value)});var Uo=null,qt=new Qi(16777215,3);qt.castShadow=!0;qt.shadow.mapSize.set(2048,2048);Object.assign(qt.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:1,far:220});qt.shadow.bias=-3e-4;qt.shadow.normalBias=.04;qt.shadow.camera.updateProjectionMatrix();qe.add(qt,qt.target);var Id=new ji(13625087,5991230,.35);qe.add(Id);qe.fog=new Xa(13623534,120,420);function ph(){let n=N.settings.shadows;qt.castShadow=n>0,Pt.shadowMap.enabled=n>0;let e=n>=2?4096:2048;qt.shadow.mapSize.x!==e&&(qt.shadow.mapSize.set(e,e),qt.shadow.map&&(qt.shadow.map.dispose(),qt.shadow.map=null)),qe.traverse(t=>{t.material&&(t.material.needsUpdate=!0)})}var uh=new I,r0=-99,os=[],ki=[];function l0(n){return n>=7&&n<=18?1:n>18&&n<20.5?1-(n-18)/2.5:n>5&&n<7?(n-5)/2:0}function Pd(n,e){let t=l0(n),i=(n-6)/13.5,s=Math.sin(Ft(i,-.15,1.15)*Math.PI)*62-4,r=110+i*140,a=bo.degToRad(90-s),o=bo.degToRad(r);uh.setFromSphericalCoords(1,a,o),Ei.sunPosition.value.copy(uh);let l=1-t;Ei.rayleigh.value=Ni(1.4,.3,l),Ei.turbidity.value=Ni(5,1.5,l);let c=Ft(s/25,0,1);if(s>-2){qt.position.copy(e).addScaledVector(uh,120),qt.intensity=2.9*c*t+.05;let u=1-Ft(s/18,0,1);qt.color.setRGB(1,Ni(.97,.68,u),Ni(.92,.45,u))}else qt.position.copy(e).add(new I(-40,90,30)),qt.intensity=.35,qt.color.setRGB(.6,.7,1);qt.target.position.copy(e),Id.intensity=.18+.5*t,qe.environmentIntensity=.06+.16*t,Pt.toneMappingExposure=Ni(.75,.95,t),qe.fog.color.setRGB(Ni(.06,.8,t),Ni(.08,.86,t),Ni(.14,.93,t)),(Math.abs(n-r0)>.25||!Uo)&&(r0=n,Object.keys(Ei).forEach(u=>{gr.material.uniforms[u]&&(gr.material.uniforms[u].value=Ei[u].value)}),gr.material.uniforms.sunPosition.value.copy(uh),Uo&&Uo.dispose(),Uo=E1.fromScene(o0,.04),qe.environment=Uo.texture);let h=Ft((.6-t)/.4,0,1);return os.forEach(u=>u.emissiveIntensity=h*(u.userData.maxE??1)),ki.forEach(u=>u.intensity=h*u.userData.max),h}function Ld(){let n=nn.grass.clone();n.needsUpdate=!0,n.repeat.set(90,90);let e=Xe(new fn(500,500),new wt({map:n,roughness:.95}),30,0,0,!1,!0);e.rotation.x=-Math.PI/2,qe.add(e);let t=(a,o,l,c)=>{let h=nn.sidewalk.clone();h.needsUpdate=!0,h.repeat.set((o-a)/2,(c-l)/2);let u=Xe(vn(o-a,.15,c-l),new wt({map:h,roughness:.9}),(a+o)/2,.075,(l+c)/2,!1,!0);qe.add(u)};t(-200,260,44,$t.z0),t(-200,260,$t.z1,$t.z1+2.5),qe.add($(460,.18,.15,ie(11840928),30,.09,$t.z0-.07,!1)),qe.add($(460,.18,.15,ie(11840928),30,.09,$t.z1+.07,!1));let i=nn.asphalt.clone();i.needsUpdate=!0,i.repeat.set(460/6,1);let s=Xe(new fn(460,6),new wt({map:i,roughness:.92}),30,.01,$t.z0+3,!1,!0);s.rotation.x=-Math.PI/2,qe.add(s);let r=ie(15921126,{roughness:.7});for(let a=-200;a<260;a+=6)qe.add($(3,.01,.14,r,a,.02,$t.z0+4,!1));qe.add($(460,.01,.1,r,30,.02,$t.z0+2,!1));for(let a=-200;a<260;a+=6)qe.add($(.1,.01,1.6,r,a,.02,$t.z0+1,!1));R1(),C1();for(let a=-60;a<=120;a+=16)a0(a,44+1.6,0,Math.abs(a-32)<50),a0(a+8,$t.z1+1.2,Math.PI,!1);for(let a=-56;a<=120;a+=16)(a<-10||a>58)&&Fo(a,45,.8);for(let a=-52;a<=120;a+=16)Fo(a,$t.z1+1.4,.8);for(let a=0;a<60;a++)Fo(ke(-30,90),ke(-40,2),ke(.8,1.4));for(let a=0;a<25;a++)Fo(ke(59,64),ke(4,40),ke(.8,1.2));for(let a=0;a<14;a++)Fo(ke(-3,6),ke(4,22),ke(.8,1.2));for(let a=-40;a<120;a+=ke(9,16)){let o=Ad();o.position.set(a,0,$t.z1-.9),o.rotation.y=Math.PI,qe.add(o)}}function Fo(n,e,t){let i=new tt;i.add(...Td(t)),i.position.set(n,0,e),i.rotation.y=ke(0,6),qe.add(i)}function a0(n,e,t,i){let s=new tt,r=ie(2895928,{roughness:.4,metalness:.6});s.add(Zt(.07,.1,5,10,r,0,2.5,0)),s.add($(.08,.08,1.4,r,0,4.95,.65)),s.add($(.4,.12,.6,r,0,4.9,1.3));let a=new wt({color:16774877,emissive:16767392,emissiveIntensity:0});if(a.userData.maxE=2.2,os.push(a),s.add($(.3,.03,.45,a,0,4.83,1.3,!1)),i){let o=new uo(16767144,0,22,1,.6,1.4);o.position.set(0,4.75,1.3),o.target.position.set(0,0,2.2),s.add(o,o.target),o.userData.max=60,ki.push(o)}s.position.set(n,0,e),s.rotation.y=t,qe.add(s)}function w1(n,e,t){let i=[],s=tn(n*32,e*48,(a,o,l)=>{a.fillStyle=t.wall,a.fillRect(0,0,o,l);for(let c=0;c<e;c++)for(let h=0;h<n;h++)a.fillStyle="rgba(0,0,0,.12)",a.fillRect(h*32+5,c*48+9,22,32),a.fillStyle=t.glass,a.fillRect(h*32+7,c*48+10,18,28),a.fillStyle="rgba(255,255,255,.25)",a.fillRect(h*32+7,c*48+10,18,4),a.fillStyle=t.sill,a.fillRect(h*32+4,c*48+38,24,3)}),r=tn(n*32,e*48,(a,o,l)=>{a.fillStyle="#000",a.fillRect(0,0,o,l);for(let c=0;c<e;c++)for(let h=0;h<n;h++)Math.random()<.45&&(a.fillStyle=An(["#ffd28a","#ffe7b8","#fff1d6","#ffc76b"]),a.fillRect(h*32+7,c*48+10,18,28))});return[s,r]}var T1=[{wall:"#e8d5c0",glass:"#4b5d70",sill:"#b9a590"},{wall:"#c9b3a3",glass:"#3e4f62",sill:"#9c8576"},{wall:"#d9dfe3",glass:"#44586d",sill:"#a8b0b6"},{wall:"#efe2c4",glass:"#4f6175",sill:"#c2b08a"},{wall:"#b86e55",glass:"#3a4a5c",sill:"#8a4d3a"},{wall:"#9fb2a4",glass:"#3c4e5f",sill:"#7a8c7f"},{wall:"#f1ece4",glass:"#506377",sill:"#c9c2b6"}],A1=[3126144,13777980,2775992,15905076,7031439,2060124,13130282];function dh(n,e,t,i,s,r=0,a=!0){let o=new tt,l=An(T1),c=3.1,h=a?3.8:c,u=(s-1)*c,d=Math.max(2,Math.round(t/2.4)),f=Math.max(1,s-1),[g,_]=w1(d,f,l),p=new wt({map:g,emissiveMap:_,emissive:16777215,emissiveIntensity:0,roughness:.85});p.userData.maxE=1.1,os.push(p);let m=ie(new Je(l.wall).getHex(),{roughness:.9});if(s>1){let b=Xe(vn(t,u,i),[m,m,m,m,p,p],0,h+u/2,0);o.add(b)}if(a){o.add($(t,h,i-.6,ie(2830134,{roughness:.6}),0,h/2,-.3));let b=new wt({color:10467788,roughness:.08,metalness:.6,emissive:16769448,emissiveIntensity:0});b.userData.maxE=.6,os.push(b),o.add($(t-.6,2.4,.05,b,0,1.4,i/2-.6));let y=An(A1),T=$(t-.4,.08,1.4,ie(y,{roughness:.7}),0,3,i/2+.05);T.rotation.x=.28,o.add(T),o.add($(t-.4,.5,.08,ie(15986662),0,3.55,i/2-.55))}else o.add($(t,h,i,m,0,h/2,0));let v=h+u;if(o.add($(t+.2,.3,i+.2,ie(8156267,{roughness:.9}),0,v+.15,0)),Math.random()<.7&&o.add($(1.2,.8,1,ie(11120051,{metalness:.4,roughness:.5}),ke(-t/3,t/3),v+.7,ke(-i/4,i/4))),s>1)for(let b=1;b<s;b++)Math.random()<.4&&o.add($(t*.4,.12,.9,ie(14209736),ke(-t/4,t/4),h+b*c-.1,i/2+.45));o.position.set(n,0,e),o.rotation.y=r,o.traverse(b=>{b.isMesh&&(b.castShadow=!0,b.receiveShadow=!0)}),qe.add(o),Cd.push({g:o,x0:n-t/2,x1:n+t/2,z0:e-i/2,z1:e+i/2,h:h+u,front:r===0?e+i/2:e-i/2,facing:r===0?1:-1})}function R1(){let n=-90;for(;n<170;){let e=ke(8,14);dh(n+e/2,$t.z1+2.5+6,e-.3,12,Math.floor(ke(2,6)),Math.PI),n+=e}for(n=-90;n<170;){let e=ke(10,16);dh(n+e/2,$t.z1+22,e-.4,12,Math.floor(ke(3,8)),Math.PI,!1),n+=e+ke(0,3)}for(n=66;n<170;){let e=ke(9,14);dh(n+e/2,37,e-.3,12,Math.floor(ke(2,5)),0),n+=e}for(n=-90;n<-26;){let e=ke(9,14);dh(n+e/2,37,e-.3,12,Math.floor(ke(2,5)),0),n+=e}}var mr=new tt;function C1(){let n=new tt,e=ie(13225169,{roughness:.8}),t=ie(2775992,{roughness:.5});n.add($(18,7,14,e,-10,3.5,30)),n.add($(18.4,.6,14.4,t,-10,7.2,30));let i=nn.dock.clone();i.needsUpdate=!0,i.repeat.set(4,1),n.add(Xe(vn(18,1.2,6.2),new wt({map:i,roughness:.9}),-10,.6,40.1)),n.add($(18,.12,.2,ie(15909424),-10,1.21,43.1,!1));for(let r of[-16,-10,-4]){n.add($(3.6,4,.1,ie(10133931,{metalness:.5,roughness:.4}),r,3.2,37.02));for(let a=0;a<10;a++)n.add($(3.6,.03,.12,ie(8094348),r,1.4+a*.38,37.05,!1));n.add($(4,.3,.3,ie(2895928),r,5.35,37.1))}let s=tn(1024,160,r=>{r.fillStyle="#2a5bb8",r.fillRect(0,0,1024,160),r.fillStyle="#fff",r.font="900 92px sans-serif",r.textAlign="center",r.fillText("TOPTANCI HAL\u0130",512,112)});n.add($(14,2.2,.1,new wt({map:s,roughness:.6}),-10,6.1,37.05)),n.traverse(r=>{r.isMesh&&(r.castShadow=!0,r.receiveShadow=!0)}),qe.add(n),qe.add(mr)}var I1=vn(1.1,.14,1.1);function xa(n){for(;mr.children.length;)mr.remove(mr.children[0]);let e=Math.ceil(n/12);if(!e)return;let t=12,i=Math.ceil(e/t);for(let s=0;s<Math.min(i,18);s++){let r=Ns.padX0+1+s%9*1.5,a=40.2+Math.floor(s/9)*1.7;mr.add(Xe(I1,ie(11040586),r,1.27,a));let o=Math.min(t,e-s*t);for(let l=0;l<o;l++){let c=hh();c.position.set(r-.25+l%2*.5,1.35+Math.floor(l/4)*.42+.14,a-.25+Math.floor(l/2)%2*.5),mr.add(c)}}}var Rd=[];function Dd(){for(let n=0;n<14;n++){let e=Ad(),t=n%2,i={mesh:e,lane:t,x:ke(-120,180),v:ke(8,12)};e.position.set(i.x,0,t?$t.lane2:$t.lane1),e.rotation.y=t?Math.PI:0,qe.add(e),Rd.push(i)}}function Nd(n){for(let e of Rd){let t=e.lane?-1:1,i=999;for(let r of Rd)if(r!==e&&r.lane===e.lane){let a=(r.x-e.x)*t;a>0&&a<i&&(i=a)}let s=i<10?Math.max(0,(i-6)*2):e.v;e.cur=Ni(e.cur??e.v,s,Math.min(1,n*2)),e.x+=t*e.cur*n,e.x>190&&(e.x=-130),e.x<-130&&(e.x=190),e.mesh.position.x=e.x}}var Ue={mesh:n0(),x:0,state:"parked",load:0,timer:0,dir:1},ft={mesh:i0(),x:-140,state:"idle",timer:0};function Ud(n){Ue.x=n,Ue.mesh.position.set(Ue.x,0,$t.stopZ),qe.add(Ue.mesh),ft.mesh.position.set(ft.x,0,$t.stopZ),qe.add(ft.mesh)}var Oi=new tt;qe.add(Oi);function Oo(){for(;Oi.children.length;)Oi.remove(Oi.children[0]);let n=new Set(N.S.chunks),e=ie(16742981,{roughness:.5,emissive:16742981,emissiveIntensity:.15}),t=new wt({color:9416298,roughness:1,transparent:!0,opacity:.35});for(let i=0;i<6;i++)for(let s=0;s<5;s++){let r=i+","+s,a=8+i*8,o=4+s*8;if(!n.has(r))continue;let l=Xe(new fn(8,8),t,a+8/2,.006,o+8/2,!1,!0);l.rotation.x=-Math.PI/2,Oi.add(l);let c=[[0,-1,"top"],[0,1,"bot"],[-1,0,"left"],[1,0,"right"]];for(let[h,u,d]of c)n.has(i+h+","+(s+u))||(d==="top"&&Oi.add($(8,.06,.1,e,a+8/2,.03,o+.05,!1)),d==="bot"&&Oi.add($(8,.06,.1,e,a+8/2,.03,o+8-.05,!1)),d==="left"&&Oi.add($(.1,.06,8,e,a+.05,.03,o+8/2,!1)),d==="right"&&Oi.add($(.1,.06,8,e,a+8-.05,.03,o+8/2,!1)))}}var ga=new I;function Fd(n,e){for(let t of Cd){let i=!1;for(let s=0;s<=8&&!i;s++)ga.lerpVectors(e,n,s/8),ga.x>t.x0-.5&&ga.x<t.x1+.5&&ga.z>t.z0-.5&&ga.z<t.z1+.5&&ga.y<t.h+1&&(i=!0);t.g.visible=!i}}var Rt=new Map,kd=1;function va(n,e,t,i,s={}){let r=mn[n],{cells:a,fw:o,fd:l}=bd(r,e,t,i),c={id:s.id||kd++,type:n,x:e,z:t,rot:i,product:null,stock:0,...s};kd=Math.max(kd,c.id+1),Object.assign(c,{cells:a,fw:o,fd:l,queue:[],cashier:null,reserved:null}),a.forEach(([u,d])=>ui[Bn(u,d)]=c.id),c.mesh=ma(r),c.mesh.position.set(e+o/2,0,t+l/2),c.mesh.rotation.y=i*Math.PI/2,c.mesh.traverse(u=>{u.isMesh&&(u.receiveShadow=!0,u.castShadow!==!1&&(u.castShadow=!0))}),qe.add(c.mesh),Rt.set(c.id,c);let h=c.mesh.userData;return h.light&&(h.light.userData.max=h.lightMax,ki.push(h.light),h.bulb.userData.maxE=2,os.push(h.bulb)),vr(c),r.kind==="storage"&&di(),c}function Vd(n){n.cells.forEach(([t,i])=>{ui[Bn(t,i)]===n.id&&(ui[Bn(t,i)]=0)}),qe.remove(n.mesh),Rt.delete(n.id);let e=n.mesh.userData;if(e.light){let t=ki.indexOf(e.light);t>=0&&ki.splice(t,1);let i=os.indexOf(e.bulb);i>=0&&os.splice(i,1)}mn[n.type].kind==="storage"&&di()}var ln=n=>mn[n.type],Rn=n=>new I(n.x+n.fw/2,0,n.z+n.fd/2),wi=n=>[...Rt.values()].filter(e=>mn[e.type].kind===n),ei=()=>wi("shelf"),Us=()=>[...Rt.values()].filter(n=>["register","selfcheck"].includes(mn[n.type].kind));function gh(){let n=0;return Rt.forEach(e=>n+=mn[e.type].appeal||0),n}function vr(n){let e=mn[n.type];if(e.kind!=="shelf")return;let t=n.mesh.userData;if(t.display&&t.displayPid!==n.product&&(n.mesh.remove(t.display),t.display.dispose(),t.display=null),!!n.product){if(!t.display){let i=Km(e,t,n.product),s=new vs(ch(n.product),wd,i.length),r=new yt,a=new Un,o=new qn;i.forEach((l,c)=>{o.set(l.lay?-Math.PI/2:0,l.rot,0),a.setFromEuler(o),r.compose(new I(l.x,l.y,l.z),a,new I(1,1,1)),s.setMatrixAt(c,r)}),s.castShadow=!0,s.receiveShadow=!0,t.display=s,t.displayPid=n.product,t.slotCount=i.length,n.mesh.add(s)}t.display.count=Math.min(t.slotCount,Math.ceil(t.slotCount*n.stock/e.cap))}}function Bo(){let n=0;return Rt.forEach(e=>{let t=mn[e.type];t.kind==="storage"&&(n+=t.cap)}),n}function zo(){let n=0;for(let e in N.S.storage)n+=N.S.storage[e];return n}function ya(){return Math.max(0,Bo()-zo())}var mh=new yt;function di(){let n=wi("storage");if(!n.length)return;let e=Ft(zo()/Math.max(1,Bo()),0,1);n.forEach(t=>{let i=t.mesh.userData,s=mn[t.type],r=i.storageLevels,a=i.storageCols*(t.type==="deporaf",1),o=i.storageRows,l=r.length*a*o*(t.type==="deporaf",1),c=[],h=s.w,u=s.d;r.forEach((f,g)=>{if(i.pallet)for(let _=0;_<4;_++)for(let p=0;p<4;p++)c.push([-.75+_*.5,f+.21+0,-.75+p*.5]);else for(let _=0;_<a;_++)c.push([-h/2+.38+_*((h-.76)/(a-1)),f+.24,0])});let d=Math.round(c.length*e);c.forEach((f,g)=>{mh.makeTranslation(f[0],f[1],f[2]),i.storageBoxes.setMatrixAt(g,mh)}),i.storageBoxes.count=Math.min(d,c.length),i.storageBoxes.instanceMatrix.needsUpdate=!0})}var _r=new tt;qe.add(_r);var xr=new Map,_a=new Map,Bd=new Map;function h0(n){let e=Is.find(i=>i.id===n.type);if(e.glass)return xh;if(e.tex==="brick")return u0;let t=n.color??e.color;return Bd.has(t)||Bd.set(t,new wt({color:t,map:nn.plaster,roughness:.9})),Bd.get(t)}var u0,xh;function d0(){let n=nn.brick.clone();n.needsUpdate=!0,n.wrapS=n.wrapT=xs,n.repeat.set(1,2.8),u0=new wt({map:n,roughness:.9}),xh=new vi({color:13625589,roughness:.05,metalness:.1,transparent:!0,opacity:.3,depthWrite:!1})}var Gd=()=>ie(3817289,{roughness:.4,metalness:.4});function Wd(n){let[e,t,i]=n.split(",");return{t:e,x:+t,z:+i}}function P1(n,e){let{t,x:i,z:s}=Wd(n);t==="h"?(e.position.set(i+.5,0,s),e.rotation.y=0):(e.position.set(i,0,s+.5),e.rotation.y=Math.PI/2)}function Fs(n){let e=xr.get(n);e&&_r.remove(e);let t=Ot.get(n);if(!t){xr.delete(n),c0(n);return}let i=new tt,s=h0(t),r=.14,a=(l,c)=>{let h=Xe(vn(1,c-l,r),s,0,(l+c)/2,0);return s===xh&&(h.castShadow=!1),i.add(h),h},o=t.open&&rs.find(l=>l.id===t.open.id);if(!o)a(0,Cs);else if(o.kind==="door"){a(2.25,Cs);let l=Gd();if(o.span===1){i.add($(.06,2.25,r+.04,l,-.47,1.125,0),$(.06,2.25,r+.04,l,.47,1.125,0));let c=new tt;c.position.set(-.44,0,0),c.add($(.86,2.15,.05,ie(9067066,{roughness:.6}),.43,1.08,0)),c.add($(.04,.04,.14,ie(14211288,{metalness:.8,roughness:.3}),.78,1.05,0)),i.add(c),i.userData.swing=c}else{let c=new vi({color:14085880,roughness:.05,transparent:!0,opacity:.35,depthWrite:!1}),h=(t.open.part===0?-1:1)*(Wd(n).t==="v"?-1:1);i.add($(1,.12,r+.06,l,0,2.2,0)),h<0?i.add($(.07,2.25,r+.06,l,-.47,1.125,0)):i.add($(.07,2.25,r+.06,l,.47,1.125,0));let u=new tt;u.add(Xe(vn(.95,2.12,.03),c,0,1.08,0,!1)),u.add($(.95,.06,.05,l,0,2.12,0),$(.95,.06,.05,l,0,.04,0),$(.05,2.12,.05,l,h*.45,1.08,0)),i.add(u),i.userData.slide=u,i.userData.slideDir=h}}else{let l=o.big,c=l?.35:.95,h=l?2.55:2.15;a(0,c),a(h,Cs);let u=Gd(),d=new vi({color:13625589,roughness:.05,transparent:!0,opacity:.28,depthWrite:!1});i.add(Xe(vn(.96,h-c,.03),d,0,(c+h)/2,0,!1)),i.add($(1,.05,r+.06,u,0,c,0),$(1,.05,r+.06,u,0,h,0)),i.add($(.05,h-c,r+.04,u,-.475,(c+h)/2,0),$(.05,h-c,r+.04,u,.475,(c+h)/2,0)),l||i.add($(.03,h-c,.05,u,0,(c+h)/2,0))}P1(n,i),i.scale.y=N.wallsLow?.2:1,_r.add(i),xr.set(n,i),c0(n)}function L1(n){let{t:e,x:t,z:i}=Wd(n);return e==="h"?[[t,i],[t+1,i]]:[[t,i],[t,i+1]]}function c0(n){for(let[e,t]of L1(n)){let i=e+","+t,s=[`h,${e},${t}`,`h,${e-1},${t}`,`v,${e},${t}`,`v,${e},${t-1}`].filter(c=>Ot.has(c)),r=_a.get(i);if(r&&(_r.remove(r),_a.delete(i)),!s.length)continue;let a=Ot.get(s[0]),o=h0(a),l=new tt;l.add($(.16,Cs+.02,.16,o===xh?Gd():o,0,(Cs+.02)/2,0)),l.position.set(e,0,t),l.scale.y=N.wallsLow?.2:1,_r.add(l),_a.set(i,l)}}function Ma(n){N.wallsLow=n,xr.forEach(e=>e.scale.y=n?.2:1),_a.forEach(e=>e.scale.y=n?.2:1)}function f0(){xr.forEach(n=>_r.remove(n)),_a.forEach(n=>_r.remove(n)),xr.clear(),_a.clear(),Ot.clear()}function p0(n,e){xr.forEach((t,i)=>{let s=t.userData;if(!s.slide&&!s.swing)return;let r=t.position,a=!1;for(let o of e)if(Math.abs(o.x-r.x)<1.6&&Math.abs(o.z-r.z)<1.6){a=!0;break}s.t=Ft((s.t||0)+(a?n*2.5:-n*1.8),0,1),s.slide&&(s.slide.position.x=s.slideDir*s.t*.85),s.swing&&(s.swing.rotation.y=-s.t*1.4)})}var ko=new tt;qe.add(ko);var D1=new fn(1,1).rotateX(-Math.PI/2),zd={};function Ho(){for(;ko.children.length;){let e=ko.children[0];ko.remove(e),e.dispose?.()}let n={};zn.forEach((e,t)=>{(n[e]||=[]).push(t)});for(let e in n){zd[e]||(zd[e]=new wt({map:nn.floors[e],roughness:e==="mermer"?.25:e==="fayans"?.4:.75,metalness:0}));let t=new vs(D1,zd[e],n[e].length);n[e].forEach((i,s)=>{let[r,a]=i.split(",").map(Number);mh.makeTranslation(r+.5,.025,a+.5),t.setMatrixAt(s,mh)}),t.receiveShadow=!0,ko.add(t)}N1()}function _h(n,e){return zn.has(n+","+e)}var Hd=[];function N1(){Hd.forEach(e=>{qe.remove(e);let t=ki.indexOf(e);t>=0&&ki.splice(t,1)}),Hd.length=0;let n=new Map;zn.forEach((e,t)=>{let[i,s]=t.split(",").map(Number),r=Math.floor(i/6)+","+Math.floor(s/6),a=n.get(r)||{n:0,sx:0,sz:0};a.n++,a.sx+=i+.5,a.sz+=s+.5,n.set(r,a)}),[...n.values()].filter(e=>e.n>=12).slice(0,10).forEach(e=>{let t=new ir(16773596,0,11,1.4);t.position.set(e.sx/e.n,2.9,e.sz/e.n),t.userData.max=9,qe.add(t),Hd.push(t),ki.push(t)})}var Me={tool:null,rot:0,ghost:null,drag:null,moving:null,hover:null},vh=new wt({color:4776074,transparent:!0,opacity:.5,depthWrite:!1,emissive:1735232,emissiveIntensity:.4}),U1=new wt({color:16734810,transparent:!0,opacity:.5,depthWrite:!1,emissive:8002074,emissiveIntensity:.4}),fi=new tt;qe.add(fi);var Go=null;function m0(){N.mode="build",Ma(!0),x0(!0),ni()}function Mr(){Sr(),N.mode="play",Ma(N.userWallsLow),x0(!1),ti(),ni()}function Ti(n){Sr(),Me.tool=n,n.kind==="item"&&g0(mn[n.id]),ni()}function Sr(){if(Me.moving){let n=Me.moving;Me.moving=null,va(n.type,n.x,n.z,n.rot,n.extra),ks()}Me.ghost&&(qe.remove(Me.ghost),Me.ghost=null),Me.tool=null,Me.drag=null,ti(),ni()}function g0(n){Me.ghost&&qe.remove(Me.ghost);let e=ma(n);e.traverse(i=>{i.isMesh&&(i.material=vh,i.castShadow=!1,i.receiveShadow=!1),i.isLight&&(i.intensity=0)});let t=Xe(new eo(.16,.36,3),vh,0,.08,n.d/2+.35,!1,!1);t.rotation.x=Math.PI/2,e.add(t),Me.ghost=e,qe.add(e)}function x0(n){if(Go&&(qe.remove(Go),Go=null),!n)return;let e=[];for(let i of N.S.chunks){let[s,r]=i.split(",").map(Number),a=8+s*8,o=4+r*8;for(let l=0;l<=8;l++)e.push(a+l,.04,o,a+l,.04,o+8),e.push(a,.04,o+l,a+8,.04,o+l)}let t=new rn;t.setAttribute("position",new Mt(e,3)),Go=new Za(t,new Jr({color:16777215,transparent:!0,opacity:.22})),qe.add(Go)}function ti(){for(;fi.children.length;)fi.remove(fi.children[0])}function Xd(n){let e=Math.round(n.x),t=Math.round(n.z),i=Math.abs(n.x-e),s=Math.abs(n.z-t);return i<s?{key:`v,${e},${Math.floor(n.z)}`,dist:i,along:n.z-Math.floor(n.z)}:{key:`h,${Math.floor(n.x)},${t}`,dist:s,along:n.x-Math.floor(n.x)}}function yh(n,e,t=Cs){let[i,s,r]=n.split(","),a=new _s({color:e,transparent:!0,opacity:.45,depthWrite:!1}),o=Xe(vn(1,t,.2),a,0,t/2,0,!1,!1),l=new tt;return l.add(o),i==="h"?l.position.set(+s+.5,0,+r):(l.position.set(+s,0,+r+.5),l.rotation.y=Math.PI/2),l}function $d(n,e,t){let i=new _s({color:t,transparent:!0,opacity:.4,depthWrite:!1}),s=Xe(new fn(.96,.96),i,n+.5,.05,e+.5,!1,!1);return s.rotation.x=-Math.PI/2,s}function F1(n,e,t){let i=t%2?n.d:n.w,s=t%2?n.w:n.d;return[e[0]-Math.floor((i-1)/2),e[1]-Math.floor((s-1)/2),i,s]}function O1(n,e){let t=[],i=e[0]-n[0],s=e[1]-n[1];if(Math.abs(i)>=Math.abs(s)){let r=Math.min(n[0],e[0]),a=Math.max(n[0],e[0]);for(let o=r;o<a;o++)t.push(`h,${o},${n[1]}`)}else{let r=Math.min(n[1],e[1]),a=Math.max(n[1],e[1]);for(let o=r;o<a;o++)t.push(`v,${n[0]},${o}`)}return t}function k1(n,e){let t=n.key,[i,s,r]=t.split(","),a=+s,o=+r;if(e.span===1)return[t];let l=i==="h"?n.along>.5?`h,${a+1},${o}`:`h,${a-1},${o}`:n.along>.5?`v,${a},${o+1}`:`v,${a},${o-1}`;return[t,l].sort((h,u)=>{let d=h.split(","),f=u.split(",");return i==="h"?d[1]-f[1]:d[2]-f[2]})}var Sa=n=>{N.S.money-=n,N.S.today.build+=n};function Vo(n,e,t){if(!e)return;let i=Me.tool,s=[Math.floor(e.x),Math.floor(e.z)];if(Me.hover=s,!i){B1(e,s,n);return}if(i.kind==="item"||i.kind==="move"&&Me.moving)return z1(n,s);if(i.kind==="wall")return H1(n,e);if(i.kind==="floor")return G1(n,s);if(i.kind==="opening")return V1(n,e);if(i.kind==="paint")return W1(n,e);if(i.kind==="move")return X1(n,s);if(i.kind==="sell")return $1(n,e,s)}function B1(n,e,t){ti()}function z1(n,e){let t=Me.moving?mn[Me.moving.type]:mn[Me.tool.id],[i,s,r,a]=F1(t,e,Me.rot),o=!!Me.moving,l=Xm(t,i,s,Me.rot)&&(o||N.S.money>=t.price);if(Me.ghost&&(Me.ghost.position.set(i+r/2,.01,s+a/2),Me.ghost.rotation.y=Me.rot*Math.PI/2,Me.ghost.visible=!0,Me.ghost.traverse(c=>{c.isMesh&&(c.material=l?vh:U1)})),n==="down"){if(!l){Be.bad(),!o&&N.S.money<t.price?St("Yeterli paran yok","bad"):St("Buraya yerle\u015Ftirilemez","bad");return}if(Me.moving){let c=Me.moving;Me.moving=null,va(c.type,i,s,Me.rot,c.extra),qe.remove(Me.ghost),Me.ghost=null,Me.tool={kind:"move"},Be.place(),ks(),ni();return}Sa(t.price),va(t.id,i,s,Me.rot),Be.place(),ks(),Wo("-"+ut(t.price),new I(i+r/2,1.5,s+a/2),!0),Tt(),ni()}}function H1(n,e){let t=[Math.round(e.x),Math.round(e.z)],i=Is.find(o=>o.id===Me.tool.id);n==="down"&&(Me.drag={start:t}),ti();let s=Me.drag?O1(Me.drag.start,t):[],r=s.filter(o=>Sd(o)&&!Ot.has(o)),a=r.length*i.price;if(!Me.drag){let o=new en(new Nt(.12,.12,.1,12),vh);o.position.set(t[0],.06,t[1]),fi.add(o)}if(s.forEach(o=>fi.add(yh(o,r.includes(o)?4776074:16734810))),Me.dragInfo=Me.drag?`${r.length} m duvar \xB7 ${ut(a)}`:null,ni(),n==="up"&&Me.drag){if(Me.drag=null,Me.dragInfo=null,ti(),!r.length)return;if(a>N.S.money){St("Yeterli paran yok","bad"),Be.bad();return}Sa(a),r.forEach(o=>{Ot.set(o,{type:i.id,color:null,open:null}),Fs(o)}),Be.place(),ks(),Tt(),ni()}}function G1(n,e){let t=rh.find(h=>h.id===Me.tool.id)||{id:"none",price:0};n==="down"&&(Me.drag={start:e}),ti();let i=Me.drag?Me.drag.start:e,s=Math.min(i[0],e[0]),r=Math.max(i[0],e[0]),a=Math.min(i[1],e[1]),o=Math.max(i[1],e[1]),l=[];for(let h=s;h<=r;h++)for(let u=a;u<=o;u++){let d=Ui(h,u)&&as(h,u)&&(t.id==="none"?zn.has(h+","+u):zn.get(h+","+u)!==t.id);l.length<600&&fi.add($d(h,u,d?4776074:16734810)),d&&l.push(h+","+u)}let c=l.length*t.price;if(Me.dragInfo=Me.drag?`${l.length} m\xB2 \xB7 ${ut(c)}`:null,ni(),n==="up"&&Me.drag){if(Me.drag=null,Me.dragInfo=null,ti(),!l.length)return;if(c>N.S.money){St("Yeterli paran yok","bad"),Be.bad();return}Sa(c),l.forEach(h=>{t.id==="none"?zn.delete(h):zn.set(h,t.id)}),Ho(),Be.place(),Tt(),ni()}}function V1(n,e){let t=rs.find(a=>a.id===Me.tool.id),i=Xd(e);if(ti(),i.dist>.45)return;let s=k1(i,t),r=s.every(a=>Ot.has(a)&&!Ot.get(a).open&&Sd(a))&&N.S.money>=t.price;if(s.forEach(a=>fi.add(yh(a,r?4776074:16734810))),n==="down"){if(!r){Be.bad(),St(s.every(a=>Ot.has(a))?"Buras\u0131 uygun de\u011Fil":(t.kind==="door"?"Kap\u0131":"Pencere")+" bir duvar\u0131n \xFCzerine yerle\u015Ftirilir","bad");return}Sa(t.price),s.forEach((a,o)=>{Ot.get(a).open={id:t.id,part:o,pair:s.slice()},Fs(a)}),Be.place(),ks(),Tt(),ti(),ni()}}function W1(n,e){let t=Xd(e);if(ti(),t.dist>.45||!Ot.has(t.key))return;let i=Ot.get(t.key),s=Is.find(r=>r.id===i.type);if(fi.add(yh(t.key,Me.tool.color)),n==="down"&&(Me.drag=!0),n==="up"&&(Me.drag=null),(n==="down"||n==="move"&&Me.drag)&&!s.glass&&s.tex!=="brick"&&i.color!==Me.tool.color){if(N.S.money<2)return;Sa(2),i.color=Me.tool.color,Fs(t.key)}}function X1(n,e){ti();let t=Rt.get(ui[Bn(e[0],e[1])]||-1);t&&t.cells.forEach(([i,s])=>fi.add($d(i,s,5219327))),!(n!=="down"||!t)&&(Me.moving={type:t.type,x:t.x,z:t.z,rot:t.rot,extra:{id:t.id,product:t.product,stock:t.stock}},Vd(t),Me.rot=t.rot,g0(mn[t.type]),ks(),ni())}function $1(n,e,t){ti();let i=Ui(t[0],t[1])?Rt.get(ui[Bn(t[0],t[1])]||-1):null,s=Xd(e),r=null;if(i?(r={o:i},i.cells.forEach(([a,o])=>fi.add($d(a,o,16734810)))):s.dist<.35&&Ot.has(s.key)&&(r={wall:s.key},fi.add(yh(s.key,16734810))),!(n!=="down"||!r)){if(r.o){let a=mn[i.type],o=Math.round(a.price*.5);i.product&&i.stock&&(N.S.storage[i.product]=(N.S.storage[i.product]||0)+i.stock),Vd(i),N.S.money+=o,Wo("+"+ut(o),new I(i.x+i.fw/2,1.5,i.z+i.fd/2)),Mn.forEach(l=>{(l.register===i||l.shelf===i)&&(l.path=[])})}else{let a=Ot.get(r.wall);if(a.open){let o=rs.find(c=>c.id===a.open.id);(a.open.pair||[r.wall]).forEach(c=>{let h=Ot.get(c);h&&(h.open=null,Fs(c))}),N.S.money+=Math.round(o.price*.5)}else{let o=Is.find(l=>l.id===a.type);Ot.delete(r.wall),Fs(r.wall),N.S.money+=Math.round(o.price*.5)}}Be.place(),ks(),Tt(),ti()}}function Mh(){Me.rot=(Me.rot+1)%4,Be.click()}var Os=new tt;qe.add(Os);var yr=[];function _0(){N.mode="land",v0()}function br(){for(N.mode="play";Os.children.length;)Os.remove(Os.children[0]);yr.forEach(n=>n.el.remove()),yr.length=0}function v0(){for(;Os.children.length;)Os.remove(Os.children[0]);yr.forEach(e=>e.el.remove()),yr.length=0;let n=xd(N.S.chunks.length);for(let e=0;e<6;e++)for(let t=0;t<5;t++){let i=e+","+t;if(N.S.chunks.includes(i))continue;let s=Md(i),r=new _s({color:s?3126144:5593699,transparent:!0,opacity:s?.32:.22,depthWrite:!1}),a=Xe(new fn(8-.3,8-.3),r,8+e*8+8/2,.08,4+t*8+8/2,!1,!1);if(a.rotation.x=-Math.PI/2,a.userData.chunk=i,a.userData.buy=s,Os.add(a),s){let o=document.createElement("div");o.className="landTag",o.innerHTML=`<b>${ut(n)}</b><span>${8}\xD7${8} m</span>`,document.getElementById("bubbles").appendChild(o),yr.push({el:o,pos:new I(a.position.x,.5,a.position.z)})}}}function y0(n){if(!n)return;let e=Math.floor((n.x-8)/8),t=Math.floor((n.z-4)/8),i=e+","+t;if(e<0||t<0||e>=6||t>=5||N.S.chunks.includes(i))return;if(!Md(i)){St("Sadece arsana biti\u015Fik araziler sat\u0131n al\u0131nabilir","bad"),Be.bad();return}let s=xd(N.S.chunks.length);Sh("Arazi sat\u0131n al",`${8}\xD7${8} m yeni arazi <b>${ut(s)}</b>. Sat\u0131n almak istiyor musun?`,"Sat\u0131n al",()=>{if(N.S.money<s){St("Yeterli paran yok","bad"),Be.bad();return}Sa(s),N.S.chunks.push(i),Oo(),v0(),Be.level(),St("Arazi sat\u0131n al\u0131nd\u0131","good"),Tt()})}var wh={};function S0(){let n=new _i;n.add(new ji(16777215,10068653,1.8));let e=new Qi(16777215,2.2);e.position.set(3,5,4),n.add(e);let t=new Yt(28,1,.05,50),i=160,s=new xn(i,i,{samples:4});s.texture.colorSpace=Qt;let r=new Uint8Array(i*i*4),a=document.createElement("canvas");a.width=a.height=i;let o=a.getContext("2d"),l=Pt.getRenderTarget(),c=Pt.toneMapping,h=null;Pt.toneMapping=On;let u=d=>{n.add(d),d.rotation.y=-.6;let f=new Fn().setFromObject(d),g=f.getCenter(new I),p=f.getSize(new I).length()*.5/Math.sin(14*Math.PI/180);t.position.set(g.x+p*.5,g.y+p*.45,g.z+p*.74),t.lookAt(g),Pt.setRenderTarget(s),Pt.setClearColor(0,0),Pt.clear(),Pt.render(n,t),Pt.readRenderTargetPixels(s,0,0,i,i,r);let m=o.createImageData(i,i);for(let v=0;v<i;v++)for(let b=0;b<i;b++){let y=((i-1-v)*i+b)*4,T=(v*i+b)*4;for(let w=0;w<4;w++)m.data[T+w]=r[y+w]}return o.clearRect(0,0,i,i),o.putImageData(m,0,0),n.remove(d),a.toDataURL()};ua.forEach(d=>{let f=ma(d);f.traverse(g=>{g.isLight&&(g.intensity=0)}),wh[d.id]=u(f)}),Pt.setRenderTarget(l),Pt.toneMapping=c,Pt.setClearColor(0,1),s.dispose()}function St(n,e="",t=3200,i=null){let s=be("#toasts"),r=document.createElement("div");for(r.className="toast "+e,r.innerHTML=n,i&&(r.classList.add("clickable"),r.onclick=()=>{i(),r.remove()}),s.appendChild(r);s.children.length>5;)s.firstChild.remove();setTimeout(()=>{r.classList.add("out"),setTimeout(()=>r.remove(),300)},t)}function qo(n){let e=n.clone().project(Di);return{x:(e.x+1)/2*innerWidth,y:(1-e.y)/2*innerHeight,vis:e.z<1&&e.z>-1}}function Wo(n,e,t=!1){let i=qo(e);if(!i.vis)return;let s=document.createElement("div");s.className="float"+(t?" neg":""),s.textContent=n,s.style.left=i.x+"px",s.style.top=i.y+"px",be("#bubbles").appendChild(s),setTimeout(()=>s.remove(),1400)}function b0(n,e){let t=be("#levelBanner");t.innerHTML=`<div class="lvIcon">${Ae("levelup",26)}</div><div><b>Seviye ${n}</b><span>${e.length?"Yeni: "+e.map(Xt).join(", "):"Ma\u011Fazan b\xFCy\xFCyor"}</span></div>`,t.classList.remove("show"),t.offsetWidth,t.classList.add("show"),setTimeout(()=>t.classList.remove("show"),5500),Tt(!0)}function Sh(n,e,t,i,s="Vazge\xE7"){let r=be("#modal");r.innerHTML=`<div class="card small"><h2>${Xt(n)}</h2><p>${e}</p><div class="row end"><button class="btn ghost" id="mCancel">${s}</button><button class="btn primary" id="mOk">${t}</button></div></div>`,r.classList.add("show"),be("#mCancel").onclick=()=>{r.classList.remove("show"),Be.click()},be("#mOk").onclick=()=>{r.classList.remove("show"),Be.click(),i()}}var qd=null;function Th(){let n=N.S;if(!n)return;be("#hMoney").textContent=ut(n.money),be("#hMoney").classList.toggle("neg",n.money<0),qd!==null&&Math.abs(n.money-qd)>.5&&(be("#hMoneyPill").classList.remove("pulse"),be("#hMoneyPill").offsetWidth,be("#hMoneyPill").classList.add("pulse")),qd=n.money;let e=Io(n.level);be("#hLevel").textContent=n.level,be("#hXp").style.setProperty("--p",Ft(n.xp/e,0,1)),be("#hLevelPill").title=`Seviye ${n.level} \xB7 ${Math.floor(n.xp)} / ${e} XP`;let t=n.rating,i="";for(let c=1;c<=5;c++)i+=`<i class="${t>=c-.25?"on":t>=c-.75?"half":""}">${Ae("star",14)}</i>`;be("#hStars").innerHTML=i,be("#hRating").textContent=t.toFixed(1),be("#hCust").textContent=Ih().length;let s=Math.floor(n.time),r=Math.floor((n.time-s)*60),a=n.time<6.5||n.time>19.5;be("#hClock").innerHTML=`${Ae(a?"moon":"sun",16)}<span>${n.day}. g\xFCn \xB7 ${String(s).padStart(2,"0")}:${String(r).padStart(2,"0")}</span>`;let o=be("#hOpen");o.classList.toggle("open",n.open),o.innerHTML=`${Ae("door",16)}<span>${n.open?"A\xC7IK":"KAPALI"}</span>`;let l=be("#hStorage");if(l){let c=Bo(),h=zo();l.style.setProperty("--p",c?Ft(h/c,0,1):0),l.title=`Depo ${h} / ${c}`}}var Bi=null,wa=null,q1={stock:{title:"Depo & Sipari\u015F",icon:"box",render:Y1},restock:{title:"Raflar",icon:"shelf",render:Z1},prices:{title:"Fiyatlar",icon:"tag",render:J1},staff:{title:"Personel",icon:"users",render:j1},stats:{title:"\u0130statistik",icon:"chart",render:Q1},shelf:{title:"Raf",icon:"shelf",render:K1}};function Bs(n,e=null){if(N.mode==="build"&&Mr(),N.mode==="land"&&br(),Bi===n&&e===wa){zs();return}Bi=n,wa=e,be("#panel").classList.add("show"),Be.click(),Tt(!0),wr()}function zs(){Bi=null,wa=null,be("#panel").classList.remove("show"),wr()}var Ah=()=>Bi,M0=0;function Tt(n=!1){if(!Bi)return;let e=performance.now();if(!n&&e-M0<250||!n&&document.activeElement&&document.activeElement.closest&&document.activeElement.closest("#panel")&&document.activeElement.tagName==="INPUT"||!n&&be("#panel").matches(":hover")&&Bi==="prices")return;M0=e;let t=q1[Bi];if(Bi==="shelf"&&!Rt.has(wa?.id)){zs();return}be("#pTitle").innerHTML=Ae(t.icon,20)+`<span>${Bi==="shelf"?Xt(ln(wa).name):t.title}</span>`;let i=be("#pBody"),s=be("#pFoot"),r=i.scrollTop;s.innerHTML="",s.style.display="none",t.render(i,s,wa),i.scrollTop=r}be("#pClose").onclick=()=>zs();var ii={},Xo=!1,ba="order";function Y1(n,e){let t=N.S,i=Bo(),s=zo(),r=Hs(),a={parked:"Ma\u011Fazada",toDock:"Rampaya gidiyor",loading:"Y\xFCkleniyor",toStore:"Ma\u011Fazaya d\xF6n\xFCyor",unloading:"Bo\u015Falt\u0131l\u0131yor"}[Ue.state],o=ft.state!=="idle"?"T\u0131r yolda":t.orders.length?`Sipari\u015F haz\u0131rlan\u0131yor (${Math.max(0,Math.ceil(Math.min(...t.orders.map(_=>_.eta))))} sn)`:"Bekleyen sipari\u015F yok",l=Er().some(_=>_.role==="sofor"),c=`<div class="flow">
    <div class="fstep"><div class="fic">${Ae("truck",18)}</div><b>Toptanc\u0131</b><span>${o}</span></div>
    <div class="farrow">${Ae("chevron",14)}</div>
    <div class="fstep"><div class="fic">${Ae("warehouse",18)}</div><b>Rampa</b><span>${r} adet bekliyor</span></div>
    <div class="farrow">${Ae("chevron",14)}</div>
    <div class="fstep"><div class="fic">${Ae("van",18)}</div><b>Minib\xFCs</b><span>${a}</span></div>
    <div class="farrow">${Ae("chevron",14)}</div>
    <div class="fstep"><div class="fic">${Ae("box",18)}</div><b>Depo</b><span>${s} / ${i}</span></div>
  </div>
  <div class="meter"><i style="width:${i?Math.min(100,s/i*100):0}%"></i></div>
  <div class="row gap" style="margin:10px 0 4px">
    <button class="btn ${r&&Ue.state==="parked"?"primary":"ghost"}" id="vanGo" ${r&&Ue.state==="parked"?"":"disabled"}>${Ae("van",16)} Rampadan getir</button>
    <span class="muted small">${l?"\u015Eof\xF6r bunu otomatik yap\u0131yor.":`Kapasite ${oh} adet/sefer \xB7 \u015Eof\xF6r i\u015Fe al\u0131rsan otomatik.`}</span>
  </div>
  <div class="tabs"><button class="${ba==="order"?"on":""}" data-tab="order">Sipari\u015F ver</button><button class="${ba==="inv"?"on":""}" data-tab="inv">Stok durumu</button>${Er().some(_=>_.role==="mudur")?`<button class="${ba==="mgr"?"on":""}" data-tab="mgr">M\xFCd\xFCr ayarlar\u0131</button>`:""}</div>`,h=Jn.filter(_=>_.level<=t.level);if(ba==="order"){h.forEach(b=>{let y=ii[b.id]||0;c+=`<div class="prow"><img class="thumb" src="${bi[b.id]}"><div class="pmain"><b>${Xt(b.name)}</b><span>${_d[b.cat].name} \xB7 koli ${b.box} adet \xB7 ${ut(b.cost*b.box*(Xo?1+ah:1))}</span></div>
        <div class="step"><button data-dec="${b.id}">${Ae("minus",14)}</button><span>${y}</span><button data-inc="${b.id}">${Ae("plus",14)}</button></div></div>`}),Jn.filter(b=>b.level>t.level).slice(0,3).forEach(b=>c+=`<div class="prow locked"><img class="thumb" src="${bi[b.id]}"><div class="pmain"><b>${Xt(b.name)}</b><span>Seviye ${b.level}'de a\xE7\u0131l\u0131r</span></div></div>`);let p={};for(let b in ii)ii[b]&&(p[b]=ii[b]*pn[b].box);let m=Kd(p,Xo),v=Object.values(p).reduce((b,y)=>b+y,0);e.style.display="flex",e.innerHTML=`<label class="switch"><input type="checkbox" id="instant" ${Xo?"checked":""}><i></i><span>H\u0131zl\u0131 teslimat <em>+%25 \xB7 direkt depoya</em></span></label>
      <div class="row gap"><b>${ut(m)}</b><button class="btn primary" id="doOrder" ${v?"":"disabled"}>${Ae("truck",16)} Sipari\u015F ver</button></div>`}else ba==="inv"?(c+='<div class="thead"><span></span><span>\xDCr\xFCn</span><span>Depo</span><span>Rafta</span><span>Rampa</span><span>Yolda</span></div>',h.forEach(_=>{let p=0;ei().forEach(m=>{m.product===_.id&&(p+=m.stock)}),c+=`<div class="trow"><img class="thumb s" src="${bi[_.id]}"><span>${Xt(_.name)}</span><span>${t.storage[_.id]||0}</span><span>${p}</span><span>${t.dock[_.id]||0}</span><span>${Zd(_.id)}</span></div>`})):(c+=`<p class="muted small" style="margin:6px 4px 10px">M\xFCd\xFCr, \xFCr\xFCn\xFCn depo+rampa+yoldaki miktar\u0131 hedefin %60'\u0131n\u0131n alt\u0131na d\xFC\u015F\xFCnce hedefe tamamlayacak kadar sipari\u015F verir. Hedef 0 ise o \xFCr\xFCn\xFC sipari\u015F etmez.</p>
      <label class="switch" style="margin:0 4px 10px"><input type="checkbox" id="mgrInstant" ${t.mgr.instant?"checked":""}><i></i><span>H\u0131zl\u0131 teslimat kullan <em>+%25</em></span></label>`,h.forEach(_=>{let p=t.mgr.targets[_.id]||0;c+=`<div class="prow"><img class="thumb" src="${bi[_.id]}"><div class="pmain"><b>${Xt(_.name)}</b><span>Hedef: ${p} adet (${p/_.box} koli)</span></div>
        <div class="step"><button data-tdec="${_.id}">${Ae("minus",14)}</button><span>${p/_.box}</span><button data-tinc="${_.id}">${Ae("plus",14)}</button></div></div>`}));n.innerHTML=c,n.querySelectorAll("[data-tab]").forEach(_=>_.onclick=()=>{ba=_.dataset.tab,Be.click(),Tt(!0)}),n.querySelectorAll("[data-inc]").forEach(_=>_.onclick=()=>{ii[_.dataset.inc]=Math.min(50,(ii[_.dataset.inc]||0)+1),Be.click(),Tt(!0)}),n.querySelectorAll("[data-dec]").forEach(_=>_.onclick=()=>{ii[_.dataset.dec]=Math.max(0,(ii[_.dataset.dec]||0)-1),Be.click(),Tt(!0)}),n.querySelectorAll("[data-tinc]").forEach(_=>_.onclick=()=>{let p=pn[_.dataset.tinc];t.mgr.targets[p.id]=Math.min(p.box*40,(t.mgr.targets[p.id]||0)+p.box),Tt(!0)}),n.querySelectorAll("[data-tdec]").forEach(_=>_.onclick=()=>{let p=pn[_.dataset.tdec];t.mgr.targets[p.id]=Math.max(0,(t.mgr.targets[p.id]||0)-p.box),Tt(!0)});let u=be("#vanGo");u&&(u.onclick=()=>Lh());let d=be("#mgrInstant");d&&(d.onchange=()=>{t.mgr.instant=d.checked});let f=be("#instant");f&&(f.onchange=()=>{Xo=f.checked,Tt(!0)});let g=be("#doOrder");g&&(g.onclick=()=>{let _={};for(let p in ii)ii[p]&&(_[p]=ii[p]*pn[p].box);if(Jd(_,Xo)){for(let p in ii)delete ii[p];Tt(!0)}})}function E0(n){let e=ln(n);return Jn.filter(t=>e.accepts.includes(t.cat)&&t.level<=N.S.level)}function Yd(n){let e=ln(n);if(!n.product)return St("\xD6nce rafa bir \xFCr\xFCn se\xE7","bad"),0;let t=N.S.storage[n.product]||0,i=Math.min(t,e.cap-n.stock);return i<=0?(t||St(`Depoda ${pn[n.product].name} yok`,"bad"),0):(N.S.storage[n.product]-=i,n.stock+=i,vr(n),di(),i)}function w0(n,e){n.product!==e&&(n.product&&n.stock&&(N.S.storage[n.product]=(N.S.storage[n.product]||0)+n.stock),n.product=e,n.stock=0,vr(n),di())}function Z1(n,e){let t=ei(),i='<p class="muted small" style="margin:2px 4px 10px">Her rafa bir \xFCr\xFCn ata. "Doldur" depodaki \xFCr\xFCnle raf\u0131 tamamlar. Reyon g\xF6revlisi bunu otomatik yapar.</p>';t.length||(i+=`<div class="empty">${Ae("shelf",28)}<span>Hen\xFCz raf\u0131n yok. \u0130n\u015Fa men\xFCs\xFCnden raf yerle\u015Ftir.</span></div>`),t.forEach(r=>{let a=ln(r),o=r.stock/a.cap,l=E0(r);i+=`<div class="srow"><div class="sthumb">${r.product?`<img src="${bi[r.product]}">`:`<img src="${wh[r.type]}">`}</div>
      <div class="pmain"><b>${Xt(a.name)}</b>
        <select data-sel="${r.id}"><option value="">\xDCr\xFCn se\xE7\u2026</option>${l.map(c=>`<option value="${c.id}" ${r.product===c.id?"selected":""}>${Xt(c.name)} (depo ${N.S.storage[c.id]||0})</option>`).join("")}</select>
        <div class="meter s ${o<.25?"low":""}"><i style="width:${o*100}%"></i></div><span class="small muted">${r.stock} / ${a.cap}</span></div>
      <button class="btn small ${r.product&&r.stock<a.cap&&N.S.storage[r.product]?"primary":"ghost"}" data-fill="${r.id}">Doldur</button></div>`}),n.innerHTML=i,t.length&&(e.style.display="flex",e.innerHTML=`<span class="muted small">${t.filter(r=>r.product&&r.stock<ln(r).cap*.25).length} raf azalm\u0131\u015F</span><button class="btn primary" id="fillAll">${Ae("refresh",16)} T\xFCm\xFCn\xFC doldur</button>`),n.querySelectorAll("[data-sel]").forEach(r=>r.onchange=()=>{let a=Rt.get(+r.dataset.sel);w0(a,r.value||null),Be.click(),Tt(!0)}),n.querySelectorAll("[data-fill]").forEach(r=>r.onclick=()=>{Yd(Rt.get(+r.dataset.fill))&&Be.stock(),Tt(!0)});let s=be("#fillAll");s&&(s.onclick=()=>{let r=0;ei().forEach(a=>{a.product&&(r+=Yd(a))}),r&&(Be.stock(),St(`${r} \xFCr\xFCn raflara dizildi`,"good")),Tt(!0)})}function K1(n,e,t){let i=ln(t),s=t.stock/i.cap,r=`<div class="shelfHead"><img src="${wh[t.type]}"><div><b>${Xt(i.name)}</b><span class="muted small">${i.accepts.map(a=>_d[a].name).join(", ")}</span>
    <div class="meter ${s<.25?"low":""}"><i style="width:${s*100}%"></i></div><span class="small">${t.product?Xt(pn[t.product].name)+" \xB7 ":""}${t.stock} / ${i.cap}</span></div></div>
    <div class="sec">\xDCr\xFCn</div><div class="pgrid">`;E0(t).forEach(a=>r+=`<button class="pcard ${t.product===a.id?"on":""}" data-pick="${a.id}"><img src="${bi[a.id]}"><b>${Xt(a.name)}</b><span>Depo ${N.S.storage[a.id]||0}</span></button>`),r+="</div>",n.innerHTML=r,e.style.display="flex",e.innerHTML=`<span class="muted small">Depoda: ${t.product?N.S.storage[t.product]||0:"-"}</span><button class="btn primary" id="fillOne" ${t.product?"":"disabled"}>${Ae("refresh",16)} Doldur</button>`,n.querySelectorAll("[data-pick]").forEach(a=>a.onclick=()=>{w0(t,a.dataset.pick),Be.click(),Tt(!0)}),be("#fillOne").onclick=()=>{Yd(t)&&Be.stock(),Tt(!0)}}function J1(n){let e='<p class="muted small" style="margin:2px 4px 10px">Piyasa fiyat\u0131n\u0131n \xE7ok \xFCst\xFCne \xE7\u0131karsan m\xFC\u015Fteri \xFCr\xFCn\xFC almaz. Ucuz fiyat daha \xE7ok m\xFC\u015Fteri \xE7eker.</p>';Jn.filter(t=>t.level<=N.S.level).forEach(t=>{let i=N.S.prices[t.id],s=Eh(t.id),r=s>.9?"good":s>.5?"warn":"bad";e+=`<div class="prow wrap"><img class="thumb" src="${bi[t.id]}"><div class="pmain"><b>${Xt(t.name)} <em class="${r}" data-lbl="${t.id}">${ut(i,2)}</em></b>
      <span data-info="${t.id}">Al\u0131\u015F ${ut(t.cost,2)} \xB7 Piyasa ${ut(t.base,2)} \xB7 K\xE2r ${ut(i-t.cost,2)} \xB7 Al\u0131m %${Math.round(s*100)}</span>
      <input type="range" min="0.5" max="2" step="0.05" value="${(i/t.base).toFixed(2)}" data-price="${t.id}"></div></div>`}),n.innerHTML=e,n.querySelectorAll("[data-price]").forEach(t=>{t.oninput=()=>{let i=pn[t.dataset.price];N.S.prices[i.id]=Math.round(i.base*+t.value*4)/4;let s=N.S.prices[i.id],r=Eh(i.id),a=n.querySelector(`[data-lbl="${i.id}"]`);a.textContent=ut(s,2),a.className=r>.9?"good":r>.5?"warn":"bad",n.querySelector(`[data-info="${i.id}"]`).textContent=`Al\u0131\u015F ${ut(i.cost,2)} \xB7 Piyasa ${ut(i.base,2)} \xB7 K\xE2r ${ut(s-i.cost,2)} \xB7 Al\u0131m %${Math.round(r*100)}`}})}function j1(n,e){let t=N.S,i=Er(),s=0;i.forEach(a=>s+=Ps[a.role].wage*(a.paused?.5:1));let r='<div class="sec">\u0130\u015Fe al</div><div class="hgrid">';Co.forEach(a=>{let o=a.level>t.level,l=!a.needs||(a.needs==="register"?Us().some(u=>ln(u).kind==="register"):wi(a.needs).length>0),c={register:"Kasa bankosu gerekir",dumpster:"\xC7\xF6p konteyneri gerekir",desk:"M\xFCd\xFCr masas\u0131 gerekir"}[a.needs],h={kasiyer:"register",reyon:"shelf",sofor:"van",temizlik:"broom",mudur:"briefcase",guvenlik:"shield"}[a.id];r+=`<div class="hcard ${o?"locked":""}"><div class="hic">${Ae(h,22)}</div><b>${a.name}</b><span class="small muted">${a.desc}</span>
      ${c?`<span class="small ${l?"good":"bad"}">${l?Ae("check",12):Ae("alert",12)} ${c}</span>`:""}
      <span class="small">${ut(a.hire)} i\u015Fe al\u0131m \xB7 ${ut(a.wage)}/dk</span>
      <button class="btn small ${o?"ghost":"primary"}" data-hire="${a.id}" ${o||t.money<a.hire?"disabled":""}>${o?"Seviye "+a.level:"\u0130\u015Fe al"}</button></div>`}),r+=`</div><div class="sec">\xC7al\u0131\u015Fanlar (${i.length})</div>`,i.length||(r+=`<div class="empty">${Ae("users",26)}<span>Hen\xFCz \xE7al\u0131\u015Fan\u0131n yok.</span></div>`),i.forEach(a=>{let o=6+a.level*4;r+=`<div class="prow"><div class="avatar">${Xt(a.name.split(" ").map(l=>l[0]).join(""))}</div><div class="pmain"><b>${Xt(a.name)} <em class="muted">Sv. ${a.level}</em></b>
      <span>${Ps[a.role].name} \xB7 ${a.paused?"Molada (yar\u0131m maa\u015F)":"\xC7al\u0131\u015F\u0131yor"} \xB7 ${ut(Ps[a.role].wage*(a.paused?.5:1))}/dk</span>
      <div class="meter s"><i style="width:${a.xp/o*100}%"></i></div></div>
      <button class="iconbtn" title="${a.paused?"Devam ettir":"Molaya \xE7\u0131kar"}" data-pause="${a.sid}">${Ae(a.paused?"play":"pause",16)}</button>
      <button class="iconbtn danger" title="\u0130\u015Ften \xE7\u0131kar" data-fire="${a.sid}">${Ae("x",16)}</button></div>`}),n.innerHTML=r,e.style.display="flex",e.innerHTML=`<span>Toplam maa\u015F <b>${ut(s)}/dk</b></span><span class="muted small">Ma\u011Faza kapal\u0131 ve bo\u015Fken maa\u015F \xF6denmez</span>`,n.querySelectorAll("[data-hire]").forEach(a=>a.onclick=()=>{let o=Ps[a.dataset.hire];if(N.S.money<o.hire)return;let l=Ph(o.id);Be.place(),St(`${Ae("user",16)} ${Xt(l.name)} ${o.name.toLowerCase()} olarak i\u015Fe ba\u015Flad\u0131`,"good"),o.id==="mudur"&&ei().forEach(c=>{c.product&&!N.S.mgr.targets[c.product]&&(N.S.mgr.targets[c.product]=pn[c.product].box*3)}),Tt(!0)}),n.querySelectorAll("[data-pause]").forEach(a=>a.onclick=()=>{let o=i.find(l=>l.sid===+a.dataset.pause);o.paused=!o.paused,Be.click(),Tt(!0)}),n.querySelectorAll("[data-fire]").forEach(a=>a.onclick=()=>{let o=i.find(l=>l.sid===+a.dataset.fire);Sh("\u0130\u015Ften \xE7\u0131kar",`${Xt(o.name)} i\u015Ften \xE7\u0131kar\u0131ls\u0131n m\u0131?`,"\xC7\u0131kar",()=>{R0(o),Tt(!0)})})}function Q1(n){let e=N.S,t=e.today,i=[...e.history.slice(-6),{day:e.day,...t}],s=Math.max(1,...i.map(a=>a.revenue)),r=`<div class="kpis">
    <div><span>Bug\xFCnk\xFC ciro</span><b>${ut(t.revenue)}</b></div><div><span>Br\xFCt k\xE2r</span><b>${ut(t.profit)}</b></div>
    <div><span>M\xFC\u015Fteri</span><b>${t.customers}</b></div><div><span>Puan</span><b>${e.rating.toFixed(1)}</b></div>
    <div><span>Stok al\u0131m\u0131</span><b class="bad">${ut(t.stock)}</b></div><div><span>Maa\u015F</span><b class="bad">${ut(t.wages)}</b></div>
    <div><span>\u0130n\u015Faat</span><b class="bad">${ut(t.build)}</b></div><div><span>\xC7al\u0131nan</span><b class="bad">${ut(t.stolen)}</b></div></div>
    <div class="sec">Son g\xFCnlerin cirosu</div><div class="bars">`;i.forEach(a=>r+=`<div class="bar"><i style="height:${a.revenue/s*100}%"></i><span>${a.day}</span></div>`),r+=`</div><div class="sec">Ma\u011Faza</div><div class="kpis">
    <div><span>\xC7ekicilik</span><b>${gh()}</b></div><div><span>Raf say\u0131s\u0131</span><b>${ei().length}</b></div>
    <div><span>Toplam sat\u0131\u015F</span><b>${e.stats.sold} adet</b></div><div><span>Yerdeki \xE7\xF6p</span><b>${window.__litterCount&&window.__litterCount()||0}</b></div></div>`,n.innerHTML=r}var eS=[{id:"build",icon:"hammer",label:"\u0130n\u015Fa",key:"B"},{id:"land",icon:"map",label:"Arazi",key:"L"},{id:"stock",icon:"box",label:"Depo",key:"T"},{id:"restock",icon:"shelf",label:"Raflar",key:"Y"},{id:"prices",icon:"tag",label:"Fiyatlar",key:"P"},{id:"staff",icon:"users",label:"Personel",key:"H"},{id:"stats",icon:"chart",label:"\u0130statistik",key:"I"}];function Rh(n){n==="build"?N.mode==="build"?Mr():(zs(),N.mode==="land"&&br(),m0(),Hn()):n==="land"?N.mode==="land"?br():(zs(),N.mode==="build"&&Mr(),_0()):Bs(n),Be.click(),wr(),Hn()}function wr(){document.querySelectorAll("#toolbar .tb").forEach(n=>n.classList.toggle("on",n.dataset.id===Bi||n.dataset.id===N.mode)),be("#buildDock").classList.toggle("show",N.mode==="build"),be("#landHint").classList.toggle("show",N.mode==="land")}function tS(){be("#toolbar").innerHTML=eS.map(n=>`<button class="tb" data-id="${n.id}">${Ae(n.icon,22)}<span>${n.label}</span><kbd>${n.key}</kbd></button>`).join("")+`<div class="tsep"></div><button class="tb" data-id="walls" title="Duvarlar\u0131 al\xE7alt (V)">${Ae("layers",22)}<span>Duvarlar</span><kbd>V</kbd></button><button class="tb" data-id="menu">${Ae("settings",22)}<span>Men\xFC</span><kbd>Esc</kbd></button>`,document.querySelectorAll("#toolbar .tb").forEach(n=>n.onclick=()=>{if(n.dataset.id==="menu")return Yo();if(n.dataset.id==="walls")return window.__toggleWalls();Rh(n.dataset.id)})}var Ea="yapi",nS=[{id:"yapi",name:"Yap\u0131",icon:"wall"},{id:"zemin",name:"Zemin",icon:"floor"},{id:"boya",name:"Boya",icon:"paint"},...Bm.map(n=>({id:n.id,name:n.name,icon:{raf:"shelf",sogutma:"snow",kasa:"register",depo:"box",personel:"briefcase",dekor:"star",isik:"lamp",dis:"tree"}[n.id]}))];function Hn(){if(N.mode!=="build")return;let n=N.S,e=Me.tool,t=`<div class="bdTools">
    <button class="bt ${e?"":"on"}" data-tool="none" title="Se\xE7">${Ae("cursor",18)}</button>
    <button class="bt ${e?.kind==="move"?"on":""}" data-tool="move" title="Ta\u015F\u0131 (M)">${Ae("move",18)}</button>
    <button class="bt ${e?.kind==="sell"?"on":""}" data-tool="sell" title="Sat / Kald\u0131r (X)">${Ae("trash",18)}</button>
    <button class="bt" data-tool="rot" title="D\xF6nd\xFCr (R)">${Ae("rotate",18)}</button></div>
    <div class="bdCats">${nS.map(a=>`<button class="${Ea===a.id?"on":""}" data-cat="${a.id}">${Ae(a.icon,16)}<span>${a.name}</span></button>`).join("")}</div><div class="bdItems">`,i=(a,o,l,c,h,u="")=>{let d=h>n.level;return`<button class="bcard ${a?"on":""} ${d?"locked":""}" ${d?"disabled":""} ${u}>${o}<b>${Xt(l)}</b><span>${d?"Seviye "+h:c}</span></button>`};Ea==="yapi"?(Is.forEach(a=>t+=i(e?.kind==="wall"&&e.id===a.id,`<div class="swatch wall ${a.id}" style="--c:#${a.color.toString(16).padStart(6,"0")}">${Ae("wall",26)}</div>`,a.name,ut(a.price)+"/m",a.level,`data-wall="${a.id}"`)),rs.forEach(a=>t+=i(e?.kind==="opening"&&e.id===a.id,`<div class="swatch">${Ae(a.kind==="door"?"door":"window",26)}</div>`,a.name,ut(a.price),a.level,`data-open="${a.id}"`))):Ea==="zemin"?(rh.forEach(a=>t+=i(e?.kind==="floor"&&e.id===a.id,`<div class="swatch floor f-${a.id}"></div>`,a.name,ut(a.price)+"/m\xB2",a.level,`data-floor="${a.id}"`)),t+=i(e?.kind==="floor"&&e.id==="none",`<div class="swatch">${Ae("x",26)}</div>`,"Zemini kald\u0131r","\xDCcretsiz",1,'data-floor="none"')):Ea==="boya"?zm.forEach(a=>t+=i(e?.kind==="paint"&&e.color===a,`<div class="swatch paint" style="background:#${a.toString(16).padStart(6,"0")}"></div>`,"#"+a.toString(16).padStart(6,"0").toUpperCase(),ut(2)+"/m",1,`data-paint="${a}"`)):ua.filter(a=>a.cat===Ea).forEach(a=>t+=i(e?.kind==="item"&&e.id===a.id,`<img src="${wh[a.id]}">`,a.name,ut(a.price),a.level,`data-item="${a.id}" title="${Xt(a.desc)}"`)),t+="</div>";let s=be("#buildDock"),r=s.querySelector(".bdItems")?.scrollLeft||0;s.innerHTML=t,s.querySelector(".bdItems").scrollLeft=r,s.querySelectorAll("[data-cat]").forEach(a=>a.onclick=()=>{Ea=a.dataset.cat,Be.click(),Hn()}),s.querySelectorAll("[data-tool]").forEach(a=>a.onclick=()=>{let o=a.dataset.tool;Be.click(),o==="none"?Sr():o==="rot"?Mh():Ti({kind:o}),Hn()}),s.querySelectorAll("[data-wall]").forEach(a=>a.onclick=()=>{Ti({kind:"wall",id:a.dataset.wall}),Be.click(),Hn()}),s.querySelectorAll("[data-open]").forEach(a=>a.onclick=()=>{Ti({kind:"opening",id:a.dataset.open}),Be.click(),Hn()}),s.querySelectorAll("[data-floor]").forEach(a=>a.onclick=()=>{Ti({kind:"floor",id:a.dataset.floor}),Be.click(),Hn()}),s.querySelectorAll("[data-paint]").forEach(a=>a.onclick=()=>{Ti({kind:"paint",color:+a.dataset.paint}),Be.click(),Hn()}),s.querySelectorAll("[data-item]").forEach(a=>a.onclick=()=>{Ti({kind:"item",id:a.dataset.item}),Be.click(),Hn()})}function ni(){let n=be("#buildBar");if(!n)return;if(N.mode!=="build"){n.classList.remove("show");return}let e=Me.tool,t;e?e.kind==="item"?t=`<b>${Xt(mn[e.id].name)}</b> \xB7 Sol t\u0131k: yerle\u015Ftir \xB7 R: d\xF6nd\xFCr \xB7 Sa\u011F t\u0131k / Esc: b\u0131rak`:e.kind==="wall"?t=Me.dragInfo?`<b>${Me.dragInfo}</b> \xB7 b\u0131rak\u0131nca in\u015Fa edilir`:"Duvar \xE7izmek i\xE7in bir k\xF6\u015Feye t\u0131kla ve s\xFCr\xFCkle":e.kind==="floor"?t=Me.dragInfo?`<b>${Me.dragInfo}</b>`:"Zemin d\xF6\u015Femek i\xE7in t\u0131kla ve alan se\xE7mek i\xE7in s\xFCr\xFCkle":e.kind==="opening"?t="Mevcut bir duvar\u0131n \xFCzerine t\u0131kla":e.kind==="paint"?t="Duvarlara t\u0131kla ya da s\xFCr\xFCkle":e.kind==="move"?t=Me.moving?"Yeni yere t\u0131kla \xB7 R: d\xF6nd\xFCr \xB7 Esc: iptal":"Ta\u015F\u0131mak istedi\u011Fin e\u015Fyaya t\u0131kla":e.kind==="sell"&&(t="Satmak istedi\u011Fin e\u015Fya, duvar, kap\u0131 ya da pencereye t\u0131kla (%50 iade)"):t="Bir ara\xE7 ya da e\u015Fya se\xE7 \xB7 Sa\u011F t\u0131k s\xFCr\xFCkle: kameray\u0131 d\xF6nd\xFCr",n.innerHTML=t,n.classList.add("show")}function Ch(n=!0){be("#menu").classList.toggle("show",n),n&&iS()}function iS(){let n=window.__hasSave&&window.__hasSave(),e=Dn?.info?.()||{};be("#menuBtns").innerHTML=`
    ${n?`<button class="mbtn primary" id="mContinue">${Ae("play",20)}<span>Devam et</span></button>`:""}
    <button class="mbtn ${n?"":"primary"}" id="mNew">${Ae("plus",20)}<span>Yeni oyun</span></button>
    <button class="mbtn" id="mSettings">${Ae("settings",20)}<span>Ayarlar</span></button>
    <button class="mbtn" id="mHelp">${Ae("info",20)}<span>Nas\u0131l oynan\u0131r</span></button>
    ${Dn?`<button class="mbtn" id="mQuit">${Ae("exit",20)}<span>\xC7\u0131k\u0131\u015F</span></button>`:""}`,be("#menuVer").innerHTML=`${Ae("refresh",13)} S\xFCr\xFCm ${Ro}${e.status?" \xB7 "+Xt(e.status):""}`;let t=be("#mContinue");t&&(t.onclick=()=>{Be.click(),window.__continueGame()}),be("#mNew").onclick=()=>{Be.click(),n?Sh("Yeni oyun","Kay\u0131tl\u0131 oyunun silinecek. Emin misin?","Yeni oyun ba\u015Flat",()=>window.__newGame()):window.__newGame()},be("#mSettings").onclick=()=>{Be.click(),bh()},be("#mHelp").onclick=()=>{Be.click(),T0()};let i=be("#mQuit");i&&(i.onclick=()=>Dn.quit())}function Yo(){if(!N.running)return;N.paused=!0,Be.click();let n=be("#modal");n.innerHTML=`<div class="card pause"><h2>Duraklat\u0131ld\u0131</h2>
    <button class="mbtn primary" id="pResume">${Ae("play",20)}<span>Devam et</span></button>
    <button class="mbtn" id="pSave">${Ae("save",20)}<span>Kaydet</span></button>
    <button class="mbtn" id="pSettings">${Ae("settings",20)}<span>Ayarlar</span></button>
    <button class="mbtn" id="pHelp">${Ae("info",20)}<span>Nas\u0131l oynan\u0131r</span></button>
    <button class="mbtn" id="pMenu">${Ae("home",20)}<span>Ana men\xFCye d\xF6n</span></button>
    ${Dn?`<button class="mbtn" id="pQuit">${Ae("exit",20)}<span>Kaydet ve \xE7\u0131k</span></button>`:""}</div>`,n.classList.add("show"),be("#pResume").onclick=()=>$o(),be("#pSave").onclick=()=>{window.__saveGame(),St(`${Ae("save",16)} Oyun kaydedildi`,"good"),$o()},be("#pSettings").onclick=()=>bh(!0),be("#pHelp").onclick=()=>T0(!0),be("#pMenu").onclick=()=>{window.__saveGame(),$o(),window.__toMenu()};let e=be("#pQuit");e&&(e.onclick=()=>{window.__saveGame(),Dn.quit()})}function $o(){N.paused=!1,be("#modal").classList.remove("show")}function bh(n=!1){let e=N.settings,t=be("#modal");t.innerHTML=`<div class="card"><h2>Ayarlar</h2>
    <div class="set"><span>G\xF6lgeler</span><div class="seg" id="sShadow">${["Kapal\u0131","Orta","Y\xFCksek"].map((i,s)=>`<button data-v="${s}" class="${e.shadows===s?"on":""}">${i}</button>`).join("")}</div></div>
    <div class="set"><span>\xC7\xF6z\xFCn\xFCrl\xFCk</span><div class="seg" id="sScale">${[[.6,"%60"],[.8,"%80"],[1,"%100"]].map(([i,s])=>`<button data-v="${i}" class="${e.scale===i?"on":""}">${s}</button>`).join("")}</div></div>
    <div class="set"><span>Ses</span><input type="range" min="0" max="1" step="0.05" value="${e.volume}" id="sVol"></div>
    <div class="set"><span>Kamera h\u0131z\u0131</span><input type="range" min="0.4" max="2" step="0.1" value="${e.camSpeed}" id="sCam"></div>
    <div class="set"><span>Kenardan kayd\u0131rma</span><label class="switch"><input type="checkbox" id="sEdge" ${e.edgeScroll?"checked":""}><i></i></label></div>
    <div class="row end"><button class="btn primary" id="sDone">Tamam</button></div></div>`,t.classList.add("show"),t.querySelectorAll("#sShadow button").forEach(i=>i.onclick=()=>{e.shadows=+i.dataset.v,window.__applySettings(),bh(n)}),t.querySelectorAll("#sScale button").forEach(i=>i.onclick=()=>{e.scale=+i.dataset.v,window.__applySettings(),bh(n)}),be("#sVol").oninput=i=>{e.volume=+i.target.value},be("#sVol").onchange=()=>{window.__applySettings(),Be.click()},be("#sCam").oninput=i=>{e.camSpeed=+i.target.value,window.__applySettings()},be("#sEdge").onchange=i=>{e.edgeScroll=i.target.checked,window.__applySettings()},be("#sDone").onclick=()=>{n?Yo():t.classList.remove("show")}}function T0(n=!1){let e=be("#modal"),t=(i,s,r)=>`<div class="hstep"><div class="hic">${Ae(i,20)}</div><div><b>${s}</b><span>${r}</span></div></div>`;e.innerHTML=`<div class="card wide"><h2>Nas\u0131l oynan\u0131r</h2><div class="hsteps">
    ${t("door","Ma\u011Fazay\u0131 a\xE7","\xDCstteki A\xC7IK/KAPALI d\xFC\u011Fmesiyle m\xFC\u015Fteri kabul etmeye ba\u015Fla.")}
    ${t("box","Sipari\u015F ver","Depo men\xFCs\xFCnden koli sipari\u015F et. T\u0131r kolileri toptanc\u0131 rampas\u0131na b\u0131rak\u0131r. H\u0131zl\u0131 teslimat %25 pahal\u0131d\u0131r ama direkt depoya gelir.")}
    ${t("van","Depoya ta\u015F\u0131",'"Rampadan getir" ile minib\xFCs kolileri depoya ta\u015F\u0131r. \u015Eof\xF6r bunu otomatik yapar.')}
    ${t("shelf","Raflar\u0131 doldur","Bir rafa t\u0131kla, \xFCr\xFCn se\xE7 ve doldur. Reyon g\xF6revlisi depodan otomatik doldurur.")}
    ${t("register","\xD6deme al","Kasiyer yoksa kasaya t\u0131klayarak \xF6demeyi sen al\u0131rs\u0131n.")}
    ${t("hammer","\u0130n\u015Fa et","Duvar \xE7iz, kap\u0131 ve pencere tak, zemin d\xF6\u015Fe, raf ve dekor yerle\u015Ftir.")}
    ${t("map","B\xFCy\xFC","Arazi men\xFCs\xFCnden arsana biti\u015Fik topraklar\u0131 sat\u0131n al.")}
    </div><div class="keys">
      <kbd>W A S D</kbd><span>Kameray\u0131 kayd\u0131r</span><kbd>Q / E</kbd><span>Kameray\u0131 d\xF6nd\xFCr</span>
      <kbd>Sa\u011F t\u0131k</kbd><span>S\xFCr\xFCkleyerek d\xF6nd\xFCr</span><kbd>Orta t\u0131k</kbd><span>S\xFCr\xFCkleyerek kayd\u0131r</span><kbd>Tekerlek</kbd><span>Yak\u0131nla\u015F</span>
      <kbd>R</kbd><span>\u0130n\u015Fada d\xF6nd\xFCr</span><kbd>V</kbd><span>Duvarlar\u0131 al\xE7alt</span></div>
    <div class="row end"><button class="btn primary" id="hDone">Tamam</button></div></div>`,e.classList.add("show"),be("#hDone").onclick=()=>{n?Yo():e.classList.remove("show")}}function A0(){tS(),be("#hOpen").onclick=()=>{N.S.open=!N.S.open,Be.open(),St(N.S.open?`${Ae("door",16)} Ma\u011Faza a\xE7\u0131ld\u0131`:`${Ae("door",16)} Ma\u011Faza kapand\u0131. \u0130\xE7erideki m\xFC\u015Fteriler al\u0131\u015Fveri\u015Fini bitirecek.`,N.S.open?"good":""),Th()},be("#hMoneyPill").onclick=()=>Bs("stats"),be("#hStorage").onclick=()=>Bs("stock")}var Mn=[],Gn=[],Dh=n=>[Ft(Math.floor(n.x),0,63),Ft(Math.floor(n.z),0,55)];function P0(n,e,t={}){let i={kind:n,mesh:Jm(e),pos:new I,path:null,goal:null,speed:ke(1.5,1.9),state:"idle",timer:0,bubble:null,...t};return qe.add(i.mesh),Mn.push(i),i}function Nh(n){qe.remove(n.mesh),n.bubble&&n.bubble.el.remove();let e=Mn.indexOf(n);if(e>=0&&Mn.splice(e,1),n.register){let t=n.register.queue,i=t.indexOf(n);i>=0&&t.splice(i,1)}n.post&&n.post.cashier===n&&(n.post.cashier=null),n.job&&n.job.shelf&&n.job.shelf.reserved===n&&(n.job.shelf.reserved=null),n.job&&n.job.units&&n.job.pid&&(N.S.storage[n.job.pid]=(N.S.storage[n.job.pid]||0)+n.job.units),n.litterT&&(n.litterT.reserved=null)}function Tr(n,e,t){let[i,s]=Dh(n.pos),r=Vm(i,s,e,t);return n.path=r,n.goal=r?[e,t]:null,!!r}function ks(){Mn.forEach(n=>{n.goal&&n.path&&(Tr(n,n.goal[0],n.goal[1])||(n.path=null))})}function si(n,e){if(!n.path)return!1;if(!n.path.length)return!0;let[t,i]=n.path[0],s=t+.5,r=i+.5,a=s-n.pos.x,o=r-n.pos.z,l=Math.hypot(a,o),c=n.speed*e;return l<=c?(n.pos.x=s,n.pos.z=r,n.path.shift()):(n.pos.x+=a/l*c,n.pos.z+=o/l*c),l>.01&&(n.mesh.rotation.y=Um(n.mesh.rotation.y,Math.atan2(a,o),Math.min(1,e*10))),n.moving=!0,n.path.length===0}function Ko(n,e){n.mesh.rotation.y=Math.atan2(e.x-n.pos.x,e.z-n.pos.z)}function Gs(n,e){let t=e.filter(([i,s])=>fr(i,s));t.sort((i,s)=>Math.hypot(i[0]+.5-n.pos.x,i[1]+.5-n.pos.z)-Math.hypot(s[0]+.5-n.pos.x,s[1]+.5-n.pos.z));for(let i of t)if(Tr(n,i[0],i[1]))return i;return null}function Nn(n,e,t="",i=2.4){if(!n.bubble){let s=document.createElement("div");s.className="bubble",document.getElementById("bubbles").appendChild(s),n.bubble={el:s,t:0}}n.bubble.el.className="bubble "+t,n.bubble.el.innerHTML=e.startsWith("<")?e:Ae(e,16),n.bubble.t=i,n.bubble.el.style.display="flex"}var jd=4,Ih=()=>Mn.filter(n=>n.kind==="customer");function L0(){let n=new Set;return ei().forEach(e=>{e.product&&e.stock>0&&n.add(e.product)}),[...n]}var sS=()=>Jn.filter(n=>n.level<=N.S.level);function C0(n){let e=n.reduce((i,s)=>i+s.demand,0),t=Math.random()*e;for(let i of n)if(t-=i.demand,t<=0)return i.id;return n[0].id}function Eh(n){let e=N.S.prices[n]/pn[n].base;return e<=.9?1:e<=1.1?.96:Math.max(0,1-(e-1.1)*2.3)}function rS(){let n=Math.random()<.5,e=P0("customer",{},{speed:ke(1.45,1.9)});e.pos.set(n?-12:76,0,ke(44+.3,45+.7)),e.exitLeft=Math.random()<.5;let t=L0().map(o=>pn[o]),i=sS(),s=1+Math.floor(Math.random()*Math.min(4,1.5+N.S.level/2));e.wants=[];for(let o=0;o<s;o++){let l=t.length&&Math.random()<.9?C0(t):C0(i);e.wants.find(c=>c.pid===l)||e.wants.push({pid:l,qty:1+(Math.random()<.4?1:0)+(Math.random()<.12?2:0)})}let r=Mn.some(o=>o.role==="guvenlik"),a=wi("camera").length;e.thief=Math.random()<(r||a?.035:.05),e.cart=[],e.missing=0,e.expensive=0,e.state="nextItem",e.path=[],e.mesh.position.copy(e.pos),e.basket=Qm(),e.basket.visible=!1,e.mesh.userData.hold.add(e.basket),e.basket.position.set(.22,-.25,-.2)}function Zo(n,e){if(n.register){let r=n.register.queue,a=r.indexOf(n);a>=0&&r.splice(a,1),n.register=null}n.state="leaving",n.basket.visible=!1;let t=n.exitLeft?0:63;if(Tr(n,t,44+(Math.random()<.5?0:1))||(n.path=[]),n.path.push([n.exitLeft?-13:77,45]),e==="thief")return;let i=5;e==="angry"?i=1:(i-=.9*n.missing+.8*n.expensive+Math.max(0,((n.wait||0)-25)/20),!n.cart.length&&!n.paid&&(i=Math.min(i,2)));let s=Gn.length;i-=Math.min(1.5,s*.08),N.diag=N.diag||{missing:0,expensive:0,angry:0,n:0},N.diag.n++,N.diag.missing+=n.missing,N.diag.expensive+=n.expensive,e==="angry"&&N.diag.angry++,i=Ft(i,1,5),N.S.rating=Ft(N.S.rating*.94+i*.06,1,5),N.S.today.customers++}function aS(n,e){switch(n.state){case"nextItem":{if(n.path&&n.path.length){si(n,e);return}let t=n.wants.shift();if(!t){n.state=n.cart.length&&n.thief?"steal":"toRegister";return}let i=ei().filter(s=>s.product===t.pid&&s.stock>0).sort((s,r)=>Rn(s).distanceTo(n.pos)-Rn(r).distanceTo(n.pos));for(let s of i)if(Gs(n,pr(s))){n.shelf=s,n.want=t,n.state="toShelf";return}n.missing++,Nn(n,`<img src="${I0(t.pid)}">`+Ae("question",14),"warn"),n.path=[];return}case"toShelf":{if(!Rt.has(n.shelf?.id)){n.state="nextItem",n.path=[];return}_h(...Dh(n.pos))&&(n.basket.visible=!0),si(n,e)?(n.state="browse",n.timer=ke(.9,1.8),Ko(n,Rn(n.shelf))):n.path||(n.state="nextItem",n.path=[]);return}case"browse":{if(n.timer-=e,n.timer>0)return;let t=n.shelf,i=n.want;if(t&&Rt.has(t.id)&&t.product===i.pid&&t.stock>0)if(Math.random()<Eh(i.pid)){let s=Math.min(i.qty,t.stock);t.stock-=s,vr(t),n.cart.push({pid:i.pid,n:s,price:N.S.prices[i.pid]}),n.basket.visible=!0}else n.expensive++,Nn(n,"nomoney","bad");else n.missing++,Nn(n,`<img src="${I0(i.pid)}">`+Ae("question",14),"warn");n.shelf=null,n.state="nextItem",n.path=[];return}case"toRegister":{if(!n.cart.length){Nn(n,n.missing?"frown":"smile",n.missing?"bad":""),Zo(n);return}let t=Us().filter(s=>pr(s).some(r=>fr(r[0],r[1])));if(!t.length){Nn(n,"angry","bad"),tf(n),Zo(n,"angry"),N.warnedNoReg||(N.warnedNoReg=!0,St("Kasa yok! M\xFC\u015Fteriler \xF6deme yapam\u0131yor.","bad"));return}let i=s=>s.queue.length*2+(Uh(s)?0:3)+Rn(s).distanceTo(n.pos)*.05;t.sort((s,r)=>i(s)-i(r)),n.register=t[0],n.register.queue.push(n),n.slotIdx=-1,n.wait=0,n.pay=0,n.state="queue";return}case"queue":{let t=n.register;if(!t||!Rt.has(t.id)){n.register=null,n.state="toRegister";return}let i=t.queue.indexOf(n);if(i!==n.slotIdx){n.slotIdx=i;let s=lS(t,i);s&&Tr(n,s[0],s[1])}si(n,e),(!n.path||!n.path.length)&&Ko(n,Rn(t)),n.wait+=e,n.wait>32&&n.wait<32+e*1.5&&Nn(n,"hourglass","warn"),n.wait>60&&n.pay===0&&(Nn(n,"angry","bad"),tf(n),Zo(n,"angry"));return}case"steal":{n.state="thiefOut",Zo(n,"thief"),n.basket.visible=!1;return}case"thiefOut":case"leaving":{n.state==="thiefOut"&&!n.caughtCheck&&oS(n),(si(n,e)||!n.path)&&Nh(n);return}}}function tf(n){n.cart.forEach(e=>N.S.storage[e.pid]=(N.S.storage[e.pid]||0)+e.n),n.cart=[]}function oS(n){let[e,t]=Dh(n.pos);if(as(e,t)&&_h(e,t))return;n.caughtCheck=!0;let i=n.cart.reduce((l,c)=>l+c.n*c.price,0),s=Mn.filter(l=>l.role==="guvenlik"&&!l.paused),a=wi("camera").some(l=>Rn(l).distanceTo(n.pos)<9),o=s.some(l=>l.pos.distanceTo(n.pos)<(a?22:9));if(s.length&&(o||a&&Math.random()<.7)){let l=s.sort((c,h)=>c.pos.distanceTo(n.pos)-h.pos.distanceTo(n.pos))[0];Nn(n,"thief","bad",3),Nn(l,"shield","good",3),tf(n),St(`${Ae("shield",16)} G\xFCvenlik bir h\u0131rs\u0131z\u0131 yakalad\u0131 (${ut(i)} de\u011Ferinde \xFCr\xFCn kurtar\u0131ld\u0131)`,"good"),Ar(l,2)}else i>0&&(Nn(n,"thief","bad",3),N.S.today.stolen+=i,St(`${Ae("thief",16)} H\u0131rs\u0131zl\u0131k! ${ut(i)} de\u011Ferinde \xFCr\xFCn \xE7al\u0131nd\u0131.`,"bad"))}function lS(n,e){let t=pr(n);if(!t.length)return null;let[i,s]=[[0,1],[1,0],[0,-1],[-1,0]][n.rot],r=t[0],a=r;for(let o=1;o<=e;o++){let l=[r[0]+i*o,r[1]+s*o];if(fr(l[0],l[1]))a=l;else break}return a}function Uh(n){return ln(n).kind==="selfcheck"?"self":n.cashier&&n.cashier.atPost&&!n.cashier.paused?"staff":null}function sf(n){let e=n.queue[0];return!e||e.slotIdx!==0||e.path&&e.path.length?!1:(e.pay+=.9,Be.click(),!0)}function cS(n){for(let e of Us()){let t=Uh(e),i=e.queue[0],s=e.mesh.userData.screen;if(s&&(s.material.emissiveIntensity=t||i&&i.pay>0?1.2:.25),!i||i.slotIdx!==0||i.path&&i.path.length)continue;let r=i.cart.reduce((a,o)=>a+o.n,0);if(t==="staff"?i.pay+=n*(1+.1*(e.cashier.level-1)):t==="self"&&(i.pay+=n*.6),i.pay>=1+r*.45){let a=i.cart.reduce((l,c)=>l+c.n*c.price,0),o=i.cart.reduce((l,c)=>l+c.n*pn[c.pid].cost,0);N.S.money+=a,N.S.today.revenue+=a,N.S.today.profit+=a-o,N.S.stats.sold+=r,N.S.stats.revenue+=a,yS(a*.5),Wo("+"+ut(a),Rn(e).setY(2)),Be.cash(),Nn(i,(i.missing||i.expensive,"smile"),"good"),t==="staff"&&Ar(e.cashier,1),i.paid=!0,i.cart=[],Zo(i)}}}function rf(n,e){let t=e0();t.position.set(n+ke(.2,.8),.02,e+ke(.2,.8)),qe.add(t),Gn.push({x:n,z:e,mesh:t,reserved:null})}function Fh(n){qe.remove(n.mesh);let e=Gn.indexOf(n);e>=0&&Gn.splice(e,1)}function hS(n,e){if(n.kind!=="customer"||n.state==="leaving"||n.state==="thiefOut"||Math.random()>e*.006)return;let[t,i]=Dh(n.pos);!as(t,i)||Gn.length>40||wi("bin").some(r=>Rn(r).distanceTo(n.pos)<6)||rf(t,i)}var uS={kasiyer:{top:3126144,staff:2062935},reyon:{top:16747586,staff:14181674},sofor:{top:2775992,cap:2047872,staff:2047872},temizlik:{top:9082019,staff:5989747},mudur:{top:2895928,pants:2895928,staff:16777215},guvenlik:{top:1119e3,pants:1119e3,cap:1119e3,staff:15909424}},Er=()=>Mn.filter(n=>n.kind==="staff"),Qd=1;function Ph(n,e=null){let t=Ps[n],i=P0("staff",uS[n],{role:n,speed:1.9});i.sid=e?.sid||Qd++,Qd=Math.max(Qd,i.sid+1),i.name=e?.name||An(Hm)+" "+An(Gm),i.level=e?.level||1,i.xp=e?.xp||0,i.paused=e?.paused||!1;let s=N.homeX??32;return i.pos.set(s+ke(-2,2),0,44+.5),i.mesh.position.copy(i.pos),i.state="idle",i.timer=ke(0,1),e||(N.S.money-=t.hire,N.S.today.wages+=t.hire),i}function R0(n){Nh(n)}function Ar(n,e){n.xp+=e;let t=6+n.level*4;n.xp>=t&&n.level<10&&(n.xp-=t,n.level++,n.speed=1.9*(1+.06*(n.level-1)),Nn(n,"levelup","good"),St(`${Ae("levelup",16)} ${n.name} seviye ${n.level} oldu`,"good"))}function Ta(n,e){if(n.path&&n.path.length){si(n,e);return}if(n.timer-=e,n.timer>0)return;n.timer=ke(4,9);let t=[];for(let i=0;i<20;i++){let s=Math.floor(ke(0,64)),r=Math.floor(ke(0,46));if(as(s,r)&&fr(s,r)&&_h(s,r)){Tr(n,s,r);break}}}function dS(n,e){if(n.paused){n.post&&n.post.cashier===n&&(n.post.cashier=null,n.post=null,n.atPost=!1,n.state="idle"),Ta(n,e*.5);return}let t=n.role;if(t==="kasiyer"){if(n.state==="idle"){if(n.timer-=e,n.timer>0){Ta(n,e);return}n.timer=1.5;let i=Us().find(s=>ln(s).kind==="register"&&!s.cashier);i&&(i.cashier=n,n.post=i,n.atPost=!1,Gs(n,$m(i))||Gs(n,Do(i))?n.state="toPost":(i.cashier=null,n.post=null))}else if(n.state==="toPost"){if(!n.post||!Rt.has(n.post.id)){n.post=null,n.state="idle";return}si(n,e)?(n.atPost=!0,n.state="post",Ko(n,Rn(n.post))):n.path||(n.post.cashier=null,n.post=null,n.state="idle")}else n.state==="post"&&(!n.post||!Rt.has(n.post.id))&&(n.post=null,n.atPost=!1,n.state="idle");return}if(t==="reyon")return fS(n,e);if(t==="temizlik")return pS(n,e);if(t==="mudur")return mS(n,e);if(t==="guvenlik"){Ta(n,e);return}if(t==="sofor")return gS(n,e)}function nf(n,e){e&&!n.carton&&(n.carton=hh(),n.mesh.userData.hold.add(n.carton)),!e&&n.carton&&(n.mesh.userData.hold.remove(n.carton),n.carton=null)}function fS(n,e){switch(n.state){case"idle":{if(n.timer-=e,n.timer>0){Ta(n,e);return}n.timer=1.2;let t=wi("storage");if(!t.length)return;let i=ei().filter(s=>s.product&&!s.reserved&&s.stock<ln(s).cap*.6&&(N.S.storage[s.product]||0)>0).sort((s,r)=>s.stock/ln(s).cap-r.stock/ln(r).cap);for(let s of i){let r=t.sort((a,o)=>Rn(a).distanceTo(n.pos)-Rn(o).distanceTo(n.pos)).find(a=>Gs(n,pr(a).concat(Do(a))));if(r){s.reserved=n,n.job={shelf:s,rack:r},n.state="toRack";return}}return}case"toRack":{let t=n.job;if(!Rt.has(t.rack.id)||!Rt.has(t.shelf.id)){t.shelf&&(t.shelf.reserved=null),n.job=null,n.state="idle";return}if(si(n,e)||!n.path){let i=t.shelf,s=N.S.storage[i.product]||0,r=Math.min(s,ln(i).cap-i.stock,24+n.level*4);if(r<=0||!i.product){i.reserved=null,n.job=null,n.state="idle";return}N.S.storage[i.product]-=r,t.units=r,t.pid=i.product,di(),nf(n,!0),n.timer=.6,n.state="pickup"}return}case"pickup":n.timer-=e,n.timer<=0&&(Gs(n,pr(n.job.shelf))?n.state="toShelf":ef(n));return;case"toShelf":{let t=n.job;if(!Rt.has(t.shelf.id)){ef(n);return}si(n,e)?(Ko(n,Rn(t.shelf)),n.timer=1.2,n.state="stocking"):n.path||ef(n);return}case"stocking":{if(n.timer-=e,n.timer>0)return;let t=n.job,i=t.shelf;if(i.product===t.pid||!i.product){let s=Math.min(t.units,ln(i).cap-i.stock);i.product=t.pid,i.stock+=s,t.units-=s,vr(i),t.units>0&&(N.S.storage[t.pid]=(N.S.storage[t.pid]||0)+t.units)}else N.S.storage[t.pid]=(N.S.storage[t.pid]||0)+t.units;t.units=0,i.reserved=null,nf(n,!1),Ar(n,1),n.job=null,n.state="idle",n.timer=.3,di();return}}}function ef(n){let e=n.job;e&&(e.units&&(N.S.storage[e.pid]=(N.S.storage[e.pid]||0)+e.units),e.units=0,e.shelf&&(e.shelf.reserved=null)),nf(n,!1),n.job=null,n.state="idle"}function pS(n,e){let t=wi("dumpster");switch(n.state){case"idle":{if(n.timer-=e,n.timer>0){Ta(n,e);return}if(n.timer=1,!t.length){Math.random()<.1&&Nn(n,"alert","warn");return}if((n.bag||0)>=5){let s=t[0];Gs(n,Do(s))&&(n.state="toDump",n.dump=s);return}let i=Gn.filter(s=>!s.reserved).sort((s,r)=>Math.hypot(s.x-n.pos.x,s.z-n.pos.z)-Math.hypot(r.x-n.pos.x,r.z-n.pos.z));for(let s of i){let r=fr(s.x,s.z)?[[s.x,s.z]]:[[s.x+1,s.z],[s.x-1,s.z],[s.x,s.z+1],[s.x,s.z-1]];if(Gs(n,r)){s.reserved=n,n.litterT=s,n.state="toLitter";return}}return}case"toLitter":{if(!Gn.includes(n.litterT)){n.litterT=null,n.state="idle";return}(si(n,e)||!n.path)&&(n.timer=1.4,n.state="sweep");return}case"sweep":n.timer-=e,n.mesh.rotation.y+=e*3,n.timer<=0&&(Gn.includes(n.litterT)&&Fh(n.litterT),n.litterT=null,n.bag=(n.bag||0)+1,Ar(n,1),n.state="idle");return;case"toDump":if(!Rt.has(n.dump?.id)){n.state="idle";return}(si(n,e)||!n.path)&&(n.bag=0,n.state="idle",n.timer=.8);return}}function mS(n,e){let t=wi("desk");if(n.state==="idle"){if(n.timer-=e,n.timer>0){Ta(n,e);return}n.timer=2;let i=t[0];if(!i){Math.random()<.2&&Nn(n,"alert","warn");return}n.desk=i,Gs(n,pr(i).concat(Do(i)))&&(n.state="toDesk")}else if(n.state==="toDesk"){if(!Rt.has(n.desk?.id)){n.state="idle";return}(si(n,e)||!n.path)&&(n.state="work",n.timer=3,Ko(n,Rn(n.desk)))}else if(n.state==="work"){if(!Rt.has(n.desk?.id)){n.state="idle";return}n.timer-=e,n.timer<=0&&(n.timer=12-n.level*.5,xS(n))}}function gS(n,e){if(n.state==="idle"){if(n.path&&n.path.length){si(n,e);return}if(n.timer-=e,n.timer>0)return;if(n.timer=2,Ue.state==="parked"&&Hs()>0&&ya()>0){let t=Math.floor(Ue.x);Tr(n,t,45)&&(n.state="toVan")}else Math.abs(n.pos.x-Ue.x)>3&&Tr(n,Math.floor(Ue.x)+2,44)}else n.state==="toVan"?(si(n,e)||!n.path)&&(Lh(n)?(n.mesh.visible=!1,n.state="driving"):n.state="idle"):n.state==="driving"&&Ue.state==="parked"&&(n.mesh.visible=!0,n.pos.set(Ue.x,0,45+.5),n.state="idle",n.timer=2,Ar(n,2))}var Hs=()=>Object.values(N.S.dock).reduce((n,e)=>n+e,0);function Zd(n){return N.S.orders.reduce((e,t)=>e+(t.items[n]||0),0)}function Kd(n,e){let t=0;for(let i in n)t+=n[i]*pn[i].cost;return t*(e?1+ah:1)}function Jd(n,e,t=!1){let i=Object.values(n).reduce((r,a)=>r+a,0);if(!i)return!1;let s=Kd(n,e);if(s>N.S.money)return t||St("Yeterli paran yok","bad"),!1;if(e&&i>ya())return t||St(`Depoda yer yok (bo\u015F: ${ya()} adet). Depo raf\u0131 ekle.`,"bad"),!1;if(N.S.money-=s,N.S.today.stock+=s,e){for(let r in n)N.S.storage[r]=(N.S.storage[r]||0)+n[r];di(),t||St(`${Ae("bolt",16)} H\u0131zl\u0131 teslimat depoya ula\u015Ft\u0131`,"good")}else N.S.orders.push({items:{...n},eta:25}),t||St(`${Ae("truck",16)} Sipari\u015F verildi. T\u0131r toptanc\u0131 rampas\u0131na gidiyor.`,"good");return Be.place(),Tt(),!0}function xS(n){let e=N.S.mgr.targets,t={};for(let i in e){let s=pn[i];if(!s||s.level>N.S.level||!e[i])continue;let r=(N.S.storage[i]||0)+(N.S.dock[i]||0)+Zd(i);r<e[i]*.6&&(t[i]=Math.ceil((e[i]-r)/s.box)*s.box)}Object.keys(t).length&&Jd(t,N.S.mgr.instant,!0)&&(Nn(n,"box","good"),Ar(n,1),St(`${Ae("briefcase",16)} M\xFCd\xFCr ${n.name} sipari\u015F verdi (${Object.keys(t).length} \xFCr\xFCn)`))}function Lh(n=null){return Ue.state!=="parked"?!1:Hs()<=0?(n||St("Rampada bekleyen koli yok","bad"),!1):ya()<=0?(n||St("Depo dolu. Depo raf\u0131 ekle.","bad"),!1):(Ue.state="toDock",Ue.driver=n,Be.truck(),Tt(),!0)}function _S(n){let e=9*(Ue.driver?1+.06*(Ue.driver.level-1):1),t=N.homeX??32,i=Ue.mesh;if(Ue.state==="toDock")Ue.x-=e*n,i.rotation.y=Math.PI,Ue.x<=Ns.stopX&&(Ue.x=Ns.stopX,Ue.state="loading",Ue.timer=3);else if(Ue.state==="loading"){if(Ue.timer-=n,Ue.timer<=0){let s=Math.min(oh,ya());Ue.load={};for(let r in N.S.dock){let a=Math.min(s,N.S.dock[r]);a>0&&(Ue.load[r]=a,N.S.dock[r]-=a,s-=a),N.S.dock[r]<=0&&delete N.S.dock[r]}xa(Hs()),Ue.state="toStore",Tt()}}else if(Ue.state==="toStore")Ue.x+=e*n,i.rotation.y=0,Ue.x>=t&&(Ue.x=t,Ue.state="unloading",Ue.timer=2.5);else if(Ue.state==="unloading"){if(Ue.timer-=n,Ue.timer<=0){for(let r in Ue.load)N.S.storage[r]=(N.S.storage[r]||0)+Ue.load[r];let s=Object.values(Ue.load).reduce((r,a)=>r+a,0);Ue.load={},di(),Ue.driver?Ar(Ue.driver,1):St(`${Ae("van",16)} Minib\xFCs ${s} adet \xFCr\xFCn\xFC depoya ta\u015F\u0131d\u0131`,"good"),Ue.state="parked",Ue.driver=null,Tt(),Be.stock()}}else Ue.x=t,i.rotation.y=0;i.position.set(Ue.x,0,$t.stopZ)}function vS(n){if(N.S.orders.forEach(e=>e.eta-=n),ft.state==="idle"){let e=N.S.orders.filter(t=>t.eta<=0);e.length&&(ft.cargo=e,N.S.orders=N.S.orders.filter(t=>t.eta>0),ft.state="arriving",ft.x=-150,Be.truck())}else if(ft.state==="arriving"){let e=Math.max(3,Math.min(14,(Ns.x-ft.x)*.9));ft.x+=e*n,ft.mesh.rotation.y=0,ft.x>=Ns.x&&(ft.x=Ns.x,ft.state="unloading",ft.timer=3)}else ft.state==="unloading"?(ft.timer-=n,ft.timer<=0&&(ft.cargo.forEach(e=>{for(let t in e.items)N.S.dock[t]=(N.S.dock[t]||0)+e.items[t]}),ft.cargo=[],xa(Hs()),ft.state="leaving",Tt(),St(`${Ae("warehouse",16)} Sipari\u015F toptanc\u0131 rampas\u0131na teslim edildi`,"good",3500,()=>{Lh()}))):ft.state==="leaving"&&(ft.mesh.rotation.y=Math.PI,ft.x-=12*n,ft.x<-160&&(ft.state="idle"));ft.mesh.position.set(ft.x,0,$t.stopZ)}function yS(n){let e=N.S;for(e.xp+=n;e.xp>=Io(e.level);){e.xp-=Io(e.level),e.level++;let t=[...Jn.filter(i=>i.level===e.level).map(i=>i.name),...ua.filter(i=>i.level===e.level).map(i=>i.name),...Co.filter(i=>i.level===e.level).map(i=>i.name)];b0(e.level,t),Be.level()}}function MS(n){let e=Er();if(!e.length||!N.S.open&&!Ih().length)return;let t=0;e.forEach(s=>t+=Ps[s.role].wage*(s.paused?.5:1));let i=t*n/60;N.S.money-=i,N.S.today.wages+=i}function SS(){let n=N.S;n.history.push({day:n.day,...n.today}),n.history.length>14&&n.history.shift(),n.day++,n.today=Oh()}var Oh=()=>({revenue:0,profit:0,stock:0,wages:0,build:0,customers:0,stolen:0});function af(n){let e=N.S,t=e.time;if(e.time+=n/60,e.time>=24&&(e.time-=24,SS()),e.open&&(jd-=n,jd<=0)){let i=ei(),s=i.filter(c=>c.stock>0).length,r=L0(),a=r.length?r.reduce((c,h)=>c+e.prices[h]/pn[h].base,0)/r.length:1,o=e.time<7||e.time>22?.35:1,l=(.5+e.rating/5)*(1+gh()*.025+s*.12+e.level*.05)*o*Ft(1.6-a*.6,.5,1.4);jd=Ft(10/l,1.2,25)*ke(.6,1.4),Ih().length<6+e.level*2+i.length&&rS()}for(let i of[...Mn])i.moving=!1,i.kind==="customer"?(aS(i,n),hS(i,n)):dS(i,n),i.mesh.position.copy(i.pos),jm(i.mesh,i.moving,n,!!i.carton,i.speed/1.7);cS(n),_S(n),vS(n),MS(n)}var I0=n=>bi[n]||"";var U0="mahalleMarket_v2",F0="mahalleMarket_settings";try{Object.assign(N.settings,JSON.parse(localStorage.getItem(F0)||"{}"))}catch{}sh();Fm();d0();Ld();Dd();Zm(Pt);S0();A0();ph();N.homeX=32;Ud(N.homeX);window.__litterCount=()=>Gn.length;function Bh(){let n={};return Jn.forEach(e=>n[e.id]=e.base),{version:Ro,money:km,xp:0,level:1,day:1,time:9,open:!1,rating:3.5,chunks:[...gd],walls:[],floors:[],objects:[],storage:{},dock:{},orders:[],prices:n,staff:[],mgr:{targets:{},instant:!1},litter:[],today:Oh(),history:[],stats:{sold:0,revenue:0}}}function O0(n){for(let c=26;c<38;c++)for(let h=33;h<43;h++)n.floors.push([c+","+h,"fayans"]);for(let c=24;c<40;c++)for(let h=43;h<44;h++)n.floors.push([c+","+h,"beton"]);let r=(c,h="siva",u=15722716)=>n.walls.push([c,{type:h,color:u,open:null}]);for(let c=26;c<38;c++)r(`h,${c},33`),r(`h,${c},43`,"tugla");for(let c=33;c<43;c++)r(`v,26,${c}`),r(`v,38,${c}`);let a=(c,h)=>c.forEach((u,d)=>{let f=n.walls.find(g=>g[0]===u);f[1].open={id:h,part:d,pair:c}});a(["h,31,43","h,32,43"],"otokapi"),[27,28,29,34,35,36].forEach(c=>a([`h,${c},43`],"vitrin")),[35,38].forEach(c=>a([`v,26,${c}`],"pencere"));let o=1,l=(c,h,u,d,f=null,g=0)=>n.objects.push({id:o++,type:c,x:h,z:u,rot:d,product:f,stock:g});return l("marketraf",27,33,0,"makarna",30),l("marketraf",29,33,0,"cips",30),l("icecekdolap",31,33,0,"su",36),l("icecekdolap",33,33,0,"kola",30),l("deporaf",35,33,0),l("deporaf",37,35,3),l("manav",28,36,0,"elma",45),l("manav",31,36,0,"domates",45),l("firin",34,37,0,"ekmek",30),l("kasa",28,40,0),l("bitki",26,42,0),l("bitki",37,42,0),l("copkutu",30,42,0),l("lamba",37,39,0),l("lamba",26,36,0),l("konteyner",24,30,1),l("agac",24,42,0),l("agac",39,42,0),l("cicek",34,43,0),n.objects=n.objects.filter(c=>c.type!=="cicek"),n.storage={makarna:30,cips:30,su:36,kola:36,elma:30,domates:30,ekmek:30},n}function bS(){[...Mn].forEach(Nh),[...Rt.values()].forEach(n=>qe.remove(n.mesh)),Rt.clear(),ui.fill(0),f0(),zn.clear(),Ho(),[...Gn].forEach(Fh)}function ff(n){bS();let e=N.S=Object.assign(Bh(),n);e.prices={...Bh().prices,...n.prices||{}},e.mgr={targets:{},instant:!1,...n.mgr||{}},e.today={...Oh(),...n.today||{}},Oo(),e.floors.forEach(([t,i])=>zn.set(t,i)),Ho(),e.walls.forEach(([t,i])=>{Ot.set(t,{...i})}),Ot.forEach((t,i)=>Fs(i)),e.objects.forEach(t=>va(t.type,t.x,t.z,t.rot,{id:t.id,product:t.product,stock:t.stock})),(e.litter||[]).forEach(([t,i])=>rf(t,i)),(e.staff||[]).forEach(t=>Ph(t.role,t)),Ue.state="parked",Ue.x=N.homeX,ft.state="idle",ft.x=-150,di(),xa(Hs()),Ma(N.userWallsLow)}function ES(){return{...N.S,version:Ro,walls:[...Ot.entries()].map(([e,t])=>[e,{type:t.type,color:t.color,open:t.open}]),floors:[...zn.entries()],objects:[...Rt.values()].map(e=>({id:e.id,type:e.type,x:e.x,z:e.z,rot:e.rot,product:e.product,stock:e.stock})),staff:Er().map(e=>({sid:e.sid,role:e.role,name:e.name,level:e.level,xp:e.xp,paused:e.paused})),litter:Gn.map(e=>[e.x,e.z])}}function Jo(){if(!N.running||!N.S)return;let n=ES();if(Ue.load)for(let t in Ue.load)n.storage[t]=(n.storage[t]||0)+Ue.load[t];Mn.forEach(t=>{t.job&&t.job.units&&(n.storage[t.job.pid]=(n.storage[t.job.pid]||0)+t.job.units)}),ft.cargo&&ft.cargo.forEach(t=>n.orders.push({items:t.items,eta:5}));let e=JSON.stringify(n);try{Dn?Dn.saveGame(e):localStorage.setItem(U0,e)}catch(t){console.error(t)}}function k0(){try{let n=Dn?Dn.loadGame():localStorage.getItem(U0);return n?JSON.parse(n):null}catch{return null}}window.__hasSave=()=>!!k0();window.__saveGame=Jo;window.__applySettings=()=>{localStorage.setItem(F0,JSON.stringify(N.settings)),sh(),ph()};function B0(){N.running=!0,N.paused=!1,Ch(!1),be("#hud").classList.add("show"),be("#toolbar").classList.add("show"),nt.yaw=.35,nt.pitch=.9,nt.dist=30,nt.target.set(32,0,37),Th(),wr()}window.__newGame=()=>{ff(O0(Bh())),B0(),setTimeout(()=>St(`${Ae("info",16)} Ho\u015F geldin! Ma\u011Fazan\u0131 a\xE7mak i\xE7in \xFCstteki <b>KAPALI</b> d\xFC\u011Fmesine t\u0131kla.`,"good",7e3),600)};window.__continueGame=()=>{let n=k0();if(!n)return window.__newGame();ff(n),B0()};window.__toMenu=()=>{N.running=!1,zs(),N.mode==="build"&&Mr(),N.mode==="land"&&br(),be("#hud").classList.remove("show"),be("#toolbar").classList.remove("show"),Ch(!0)};N.userWallsLow=!1;window.__toggleWalls=()=>{N.userWallsLow=!N.userWallsLow,N.mode!=="build"&&Ma(N.userWallsLow),Be.click(),St(N.userWallsLow?"Duvarlar al\xE7alt\u0131ld\u0131":"Duvarlar tam y\xFCkseklikte")};ff(O0(Bh()));Ch(!0);var nt={target:new I(32,0,37),yaw:.35,pitch:.9,dist:30,vel:new I},Vn={},Ai=null,uA=new ue,pf=!0,D0=new po,wS=new $n(new I(0,1,0),0);function mf(n,e){let t=new ue(n/innerWidth*2-1,-(e/innerHeight)*2+1);D0.setFromCamera(t,Di);let i=new I;return D0.ray.intersectPlane(wS,i)?i:null}function TS(n){if(!N.running)nt.yaw+=n*.05,nt.pitch=.55,nt.dist=34,nt.target.set(32,1.5,38);else if(!N.paused){let t=22*N.settings.camSpeed*(nt.dist/30)*n,i=0,s=0;if((!document.activeElement||document.activeElement.tagName!=="INPUT")&&((Vn.w||Vn.arrowup)&&(s-=1),(Vn.s||Vn.arrowdown)&&(s+=1),(Vn.a||Vn.arrowleft)&&(i-=1),(Vn.d||Vn.arrowright)&&(i+=1),Vn.q&&(nt.yaw+=n*1.6*N.settings.camSpeed),Vn.e&&(nt.yaw-=n*1.6*N.settings.camSpeed)),N.settings.edgeScroll&&pf&&!Ai&&(uf<12&&(i-=1),uf>innerWidth-12&&(i+=1),df<12&&(s-=1),df>innerHeight-12&&(s+=1)),i||s){let r=Math.sin(nt.yaw),a=Math.cos(nt.yaw);nt.target.x+=(i*a+s*r)*t,nt.target.z+=(-i*r+s*a)*t}nt.target.x=Ft(nt.target.x,-30,90),nt.target.z=Ft(nt.target.z,-10,62)}let e=Math.cos(nt.pitch);Di.position.set(nt.target.x+Math.sin(nt.yaw)*e*nt.dist,nt.target.y+Math.sin(nt.pitch)*nt.dist,nt.target.z+Math.cos(nt.yaw)*e*nt.dist),Di.lookAt(nt.target)}var uf=0,df=0,Vs=null;ls().addEventListener("contextmenu",n=>n.preventDefault());function ls(){return Pt.domElement}ls().addEventListener("pointerdown",n=>{if(!(!N.running||N.paused)){if(ls().setPointerCapture(n.pointerId),Vs={x:n.clientX,y:n.clientY,b:n.button,moved:!1},n.button===2||n.button===1){Ai={b:n.button,x:n.clientX,y:n.clientY};return}if(n.button===0){let e=mf(n.clientX,n.clientY);N.mode==="build"?Vo("down",e,n):N.mode==="land"?y0(e):RS(e)}}});ls().addEventListener("pointermove",n=>{if(uf=n.clientX,df=n.clientY,Vs&&Math.hypot(n.clientX-Vs.x,n.clientY-Vs.y)>4&&(Vs.moved=!0),Ai){let t=n.clientX-Ai.x,i=n.clientY-Ai.y;if(Ai.x=n.clientX,Ai.y=n.clientY,Ai.b===2)nt.yaw-=t*.005,nt.pitch=Ft(nt.pitch+i*.004,.35,1.45);else{let s=nt.dist*.0022,r=Math.sin(nt.yaw),a=Math.cos(nt.yaw);nt.target.x-=(t*a+i*r)*s,nt.target.z-=(-t*r+i*a)*s}return}if(!N.running||N.paused)return;let e=mf(n.clientX,n.clientY);N.mode==="build"?Vo("move",e,n):AS(e)});ls().addEventListener("pointerup",n=>{Ai&&n.button===Ai.b?(Ai=null,n.button===2&&Vs&&!Vs.moved&&N.mode==="build"&&Me.tool&&(Sr(),Hn())):n.button===0&&N.mode==="build"&&N.running&&Vo("up",mf(n.clientX,n.clientY),n),Vs=null});ls().addEventListener("pointerleave",()=>{pf=!1});ls().addEventListener("pointerenter",()=>{pf=!0});ls().addEventListener("wheel",n=>{!N.running||N.paused||(nt.dist=Ft(nt.dist*(1+Math.sign(n.deltaY)*.1),7,85),n.preventDefault())},{passive:!1});function z0(n){if(!n)return null;let e=Math.floor(n.x),t=Math.floor(n.z);return Ui(e,t)&&Rt.get(ui[Bn(e,t)])||null}function H0(n){return n?Gn.find(e=>Math.abs(e.mesh.position.x-n.x)<.5&&Math.abs(e.mesh.position.z-n.z)<.5):null}function AS(n){let e=z0(n),t=H0(n),i=e&&["shelf","register","storage","desk"].includes(ln(e).kind);ls().style.cursor=i||t?"pointer":"default"}function RS(n){let e=H0(n);if(e){Fh(e),Be.click();return}let t=z0(n);if(!t)return;let i=ln(t).kind;if(i==="register"){sf(t)||t.queue.length||St("Kasada bekleyen m\xFC\u015Fteri yok");return}if(i==="shelf")return Bs("shelf",t);if(i==="storage")return Bs("stock");if(i==="desk")return Bs("staff")}window.addEventListener("keydown",n=>{let e=n.key.toLowerCase();if(Vn[e]=!0,n.target.tagName==="INPUT"||n.target.tagName==="SELECT"||!N.running)return;if(e==="escape"){if(N.paused){$o();return}if(be("#modal").classList.contains("show")){be("#modal").classList.remove("show");return}if(N.mode==="build"&&(Me.tool||Me.moving)){Sr(),Hn();return}if(N.mode==="build"){Mr(),wr();return}if(N.mode==="land"){br(),wr();return}if(Ah()){zs();return}Yo();return}if(N.paused)return;if(N.mode==="build"){if(e==="r"){Mh();return}if(e==="x"||e==="delete"){Ti({kind:"sell"}),Hn();return}if(e==="m"){Ti({kind:"move"}),Hn();return}}let t={b:"build",l:"land",t:"stock",y:"restock",p:"prices",h:"staff",i:"stats"};t[e]&&Rh(t[e]),e==="v"&&window.__toggleWalls(),e==="o"&&be("#hOpen").click()});window.addEventListener("keyup",n=>Vn[n.key.toLowerCase()]=!1);window.addEventListener("blur",()=>{for(let n in Vn)Vn[n]=!1});var kh=new Map;function CS(){let n=new Map;N.running&&(Us().forEach(e=>{let t=e.queue[0];t&&!Uh(e)&&t.slotIdx===0&&!(t.path&&t.path.length)&&n.set(e.id,["reg",e,`${Ae("register",16)}<span>\xD6deme al</span>`])}),ei().forEach(e=>{e.product&&e.stock===0&&n.set(e.id,["empty",e,`${Ae("alert",15)}<span>Bo\u015F</span>`])})),kh.forEach((e,t)=>{n.has(t)||(e.remove(),kh.delete(t))}),n.forEach(([e,t,i],s)=>{let r=kh.get(s);r||(r=document.createElement("div"),r.className="mark "+e,r.innerHTML=i,e==="reg"&&(r.onclick=()=>sf(t)),be("#bubbles").appendChild(r),kh.set(s,r));let a=qo(Rn(t).setY(2.6));r.style.left=a.x+"px",r.style.top=a.y+"px",r.style.display=a.vis?"flex":"none"})}Dn&&Dn.onUpdate&&Dn.onUpdate(n=>{St(`${Ae("download",16)} Yeni s\xFCr\xFCm (${n.version}) indirildi. Y\xFCklemek i\xE7in t\u0131kla, oyun yeniden ba\u015Flar.`,"good",15e3,()=>{Jo(),Dn.relaunch()})});var N0=performance.now(),of=0,lf=0,cf=0,hf=[];function G0(n){requestAnimationFrame(G0);let e=Math.min(.1,(n-N0)/1e3);N0=n,N.running&&!N.paused&&(af(e),lf+=e,lf>60&&(lf=0,Jo()),cf+=e,cf>1&&(cf=0,Ah()&&Ah()!=="prices"&&Tt())),Nd(e),hf.length=0,Mn.forEach(t=>hf.push(t.pos)),p0(e,hf),TS(e),Pd(N.S?N.S.time:10,nt.target),Fd(Di.position,nt.target),Mn.forEach(t=>{if(!t.bubble)return;if(t.bubble.t-=e,t.bubble.t<=0||!t.mesh.visible){t.bubble.el.style.display="none";return}let i=qo(t.pos.clone().setY(2.15));t.bubble.el.style.left=i.x+"px",t.bubble.el.style.top=i.y+"px",t.bubble.el.style.display=i.vis?"flex":"none"}),yr.forEach(t=>{let i=qo(t.pos);t.el.style.left=i.x+"px",t.el.style.top=i.y+"px",t.el.style.display=i.vis?"flex":"none"}),CS(),of-=e,of<=0&&(of=.25,N.running&&Th()),Pt.render(qe,Di)}requestAnimationFrame(G0);setTimeout(()=>be("#loading").classList.add("hide"),300);window.addEventListener("beforeunload",()=>Jo());window.__mm={W_:Od,scene:qe,renderer:Pt,updateSimRaw:(n,e)=>{for(let t=0;t<n;t++)af(e)},G:N,objects:Rt,agents:Mn,litter:Gn,walls:Ot,floors:zn,cam:nt,van:Ue,truck:ft,saveGame:Jo,setTool:Ti,buildPointer:Vo,toolbarAction:Rh,openPanel:Bs};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
