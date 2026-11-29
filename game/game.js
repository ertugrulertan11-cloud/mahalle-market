(()=>{var vx=Object.defineProperty;var _x=(n,e)=>{for(var t in e)vx(n,t,{get:e[t],enumerable:!0})};var g0=0,bu=1,x0=2;var Nr=1,v0=2,ka=3,sr=0,Ln=1,Zn=2,Ur=0,Na=1,Su=2,Eu=3,wu=4,_0=5;var Fr=100,y0=101,M0=102,b0=103,S0=104,E0=200,w0=201,T0=202,A0=203,Tu=204,Au=205,R0=206,C0=207,I0=208,P0=209,L0=210,D0=211,k0=212,N0=213,U0=214,vc=0,_c=1,yc=2,ya=3,Mc=4,bc=5,Sc=6,Ec=7,Ru=0,F0=1,O0=2,ni=0,Cu=1,Iu=2,Pu=3,jo=4,Lu=5,Du=6,ku=7;var Nu=300,Or=301,Ua=302,ed=303,td=304,js=1e3,is=1001,wc=1002,Tn=1003,B0=1004;var Qo=1005;var $n=1006,nd=1007;var Ds=1008;var ii=1009,Uu=1010,Fu=1011,Fa=1012,id=1013,Wi=1014,Ai=1015,$i=1016,sd=1017,rd=1018,Br=1020,Ou=35902,Bu=35899,zu=1021,Hu=1022,Xi=1023,Ss=1026,ks=1027,ad=1028,od=1029,rr=1030,ld=1031;var cd=1033,el=33776,tl=33777,nl=33778,il=33779,dd=35840,hd=35841,ud=35842,fd=35843,pd=36196,md=37492,gd=37496,xd=37488,vd=37489,sl=37490,_d=37491,yd=37808,Md=37809,bd=37810,Sd=37811,Ed=37812,wd=37813,Td=37814,Ad=37815,Rd=37816,Cd=37817,Id=37818,Pd=37819,Ld=37820,Dd=37821,kd=36492,Nd=36494,Ud=36495,Fd=36283,Od=36284,rl=36285,Bd=36286;var So=2300,Tc=2301,gc=2302,lu=2303,cu=2400,du=2401,hu=2402;var z0=3200;var zd=0,H0=1,Ns="",fn="srgb",Eo="srgb-linear",wo="linear",Ft="srgb";var xc=7680;var G0=519,V0=512,W0=513,$0=514,Gu=515,X0=516,q0=517,Vu=518,Wu=519,Y0=35044;var $u="300 es",wi=2e3,Ma=2001;function yx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Mx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function To(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Z0(){let n=To("canvas");return n.style.display="block",n}var Lp={},ba=null;function Xu(...n){let e="THREE."+n.shift();ba?ba("log",e,...n):console.log(e,...n)}function K0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ye(...n){n=K0(n);let e="THREE."+n.shift();if(ba)ba("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function et(...n){n=K0(n);let e="THREE."+n.shift();if(ba)ba("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ir(...n){let e=n.join(" ");e in Lp||(Lp[e]=!0,Ye(...n))}function J0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var j0={[vc]:vc,[yc]:Sc,[Mc]:Mc,[ya]:bc,[_c]:_c,[Sc]:yc,[Ec]:Ec,[bc]:ya},ss=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dp=1234567,_o=Math.PI/180,Pr=180/Math.PI;function zr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[t&63|128]+On[t>>8&255]+"-"+On[t>>16&255]+On[t>>24&255]+On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]).toLowerCase()}function pt(n,e,t){return Math.max(e,Math.min(t,n))}function qu(n,e){return(n%e+e)%e}function bx(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Sx(n,e,t){return n!==e?(t-n)/(e-n):0}function yo(n,e,t){return(1-t)*n+t*e}function Ex(n,e,t,i){return yo(n,e,1-Math.exp(-t*i))}function wx(n,e=1){return e-Math.abs(qu(n,e*2)-e)}function Tx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Ax(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Rx(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Cx(n,e){return n+Math.random()*(e-n)}function Ix(n){return n*(.5-Math.random())}function Px(n){n!==void 0&&(Dp=n);let e=Dp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Lx(n){return n*_o}function Dx(n){return n*Pr}function kx(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Nx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Yu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ux(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),d=a((e+i)/2),h=r((e-i)/2),u=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*d,l*h,l*u,o*c);break;case"YZY":n.set(l*u,o*d,l*h,o*c);break;case"ZXZ":n.set(l*h,l*u,o*d,o*c);break;case"XZX":n.set(o*d,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*d,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*d,o*c);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Q0(n,e){if(e.constructor===Float32Array)return n;let t=Zu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function em(n,e){if(e.constructor===Float32Array)return n;let t=Zu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var al={DEG2RAD:_o,RAD2DEG:Pr,generateUUID:zr,clamp:pt,euclideanModulo:qu,mapLinear:bx,inverseLerp:Sx,lerp:yo,damp:Ex,pingpong:wx,smoothstep:Tx,smootherstep:Ax,randInt:Rx,randFloat:Cx,randFloatSpread:Ix,seededRandom:Px,degToRad:Lx,radToDeg:Dx,isPowerOfTwo:kx,ceilPowerOfTwo:Nx,floorPowerOfTwo:Yu,setQuaternionFromProperEuler:Ux,normalize:em,denormalize:Q0},ve=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],d=i[s+2],h=i[s+3],u=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(h!==v||l!==u||c!==f||d!==g){let p=l*u+c*f+d*g+h*v;p<0&&(u=-u,f=-f,g=-g,v=-v,p=-p);let m=1-o;if(p<.9995){let y=Math.acos(p),M=Math.sin(y);m=Math.sin(m*y)/M,o=Math.sin(o*y)/M,l=l*m+u*o,c=c*m+f*o,d=d*m+g*o,h=h*m+v*o}else{l=l*m+u*o,c=c*m+f*o,d=d*m+g*o,h=h*m+v*o;let y=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=y,c*=y,d*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],h=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+d*h+l*f-c*u,e[t+1]=l*g+d*u+c*h-o*f,e[t+2]=c*g+d*f+o*u-l*h,e[t+3]=d*g-o*h-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),h=o(r/2),u=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"YXZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"ZXY":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"ZYX":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"YZX":this._x=u*d*h+c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h-u*f*g;break;case"XZY":this._x=u*d*h-c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h+u*f*g;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],h=t[10],u=i+o+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>h){let f=2*Math.sqrt(1+i-o-h);this._w=(d-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-i-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+d)/f}else{let f=2*Math.sqrt(1+h-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-i*c,this._z=r*d+a*c+i*l-s*o,this._w=a*d-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),d=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*d,this.y=i+l*d+o*c-r*h,this.z=s+l*h+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Oh.copy(this).projectOnVector(e),this.sub(Oh)}reflect(e){return this.sub(Oh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oh=new I,kp=new Qn,st=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],h=i[7],u=i[2],f=i[5],g=i[8],v=s[0],p=s[3],m=s[6],y=s[1],M=s[4],_=s[7],T=s[2],w=s[5],x=s[8];return r[0]=a*v+o*y+l*T,r[3]=a*p+o*M+l*w,r[6]=a*m+o*_+l*x,r[1]=c*v+d*y+h*T,r[4]=c*p+d*M+h*w,r[7]=c*m+d*_+h*x,r[2]=u*v+f*y+g*T,r[5]=u*p+f*M+g*w,r[8]=u*m+f*_+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-i*r*d+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=d*a-o*c,u=o*l-d*r,f=c*r-a*l,g=t*h+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(s*c-d*i)*v,e[2]=(o*i-s*a)*v,e[3]=u*v,e[4]=(d*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ir("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bh.makeScale(e,t)),this}rotate(e){return Ir("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bh.makeRotation(-e)),this}translate(e,t){return Ir("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bh=new st,Np=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Up=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fx(){let n={enabled:!0,workingColorSpace:Eo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ft&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ft&&(s.r=_a(s.r),s.g=_a(s.g),s.b=_a(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ns?wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Eo]:{primaries:e,whitePoint:i,transfer:wo,toXYZ:Np,fromXYZ:Up,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:e,whitePoint:i,transfer:Ft,toXYZ:Np,fromXYZ:Up,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),n}var Ct=Fx();function bs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _a(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ra,Ac=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ra===void 0&&(ra=To("canvas")),ra.width=e.width,ra.height=e.height;let s=ra.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ra}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=To("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(bs(t[i]/255)*255):t[i]=bs(t[i]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ox=0,Sa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=zr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(zh(s[a].image)):r.push(zh(s[a]))}else r=zh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function zh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ac.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var Bx=0,Hh=new I,Xn=class n extends ss{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=is,s=is,r=$n,a=Ds,o=Xi,l=ii,c=n.DEFAULT_ANISOTROPY,d=Ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=zr(),this.name="",this.source=new Sa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hh).x}get height(){return this.source.getSize(Hh).y}get depth(){return this.source.getSize(Hh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case js:e.x=e.x-Math.floor(e.x);break;case is:e.x=e.x<0?0:1;break;case wc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case js:e.y=e.y-Math.floor(e.y);break;case is:e.y=e.y<0?0:1;break;case wc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=Nu;Xn.DEFAULT_ANISOTROPY=1;var Jt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,_=(f+1)/2,T=(m+1)/2,w=(d+u)/4,x=(h+v)/4,E=(g+p)/4;return M>_&&M>T?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=w/i,r=x/i):_>T?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=w/s,r=E/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=x/r,s=E/r),this.set(i,s,r,t),this}let y=Math.sqrt((p-g)*(p-g)+(h-v)*(h-v)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(h-v)/y,this.z=(u-d)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rc=class extends ss{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Xn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Sa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends Rc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ao=class extends Xn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cc=class extends Xn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var It=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,d,h,u,f,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,d,h,u,f,g,v,p)}set(e,t,i,s,r,a,o,l,c,d,h,u,f,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=d,m[10]=h,m[14]=u,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/aa.setFromMatrixColumn(e,0).length(),r=1/aa.setFromMatrixColumn(e,1).length(),a=1/aa.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let u=a*d,f=a*h,g=o*d,v=o*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*d,f=l*h,g=c*d,v=c*h;t[0]=u+v*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=f*o-g,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*d,f=l*h,g=c*d,v=c*h;t[0]=u-v*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*d,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*d,f=a*h,g=o*d,v=o*h;t[0]=l*d,t[4]=g*c-f,t[8]=u*c+v,t[1]=l*h,t[5]=v*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*d,t[4]=v-u*h,t[8]=g*h+f,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=f*h+g,t[10]=u-v*h}else if(e.order==="XZY"){let u=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=u*h+v,t[5]=a*d,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*d,t[10]=v*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zx,e,Hx)}lookAt(e,t,i){let s=this.elements;return fi.subVectors(e,t),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),Xs.crossVectors(i,fi),Xs.lengthSq()===0&&(Math.abs(i.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),Xs.crossVectors(i,fi)),Xs.normalize(),$l.crossVectors(fi,Xs),s[0]=Xs.x,s[4]=$l.x,s[8]=fi.x,s[1]=Xs.y,s[5]=$l.y,s[9]=fi.y,s[2]=Xs.z,s[6]=$l.z,s[10]=fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],h=i[5],u=i[9],f=i[13],g=i[2],v=i[6],p=i[10],m=i[14],y=i[3],M=i[7],_=i[11],T=i[15],w=s[0],x=s[4],E=s[8],L=s[12],R=s[1],k=s[5],B=s[9],V=s[13],D=s[2],W=s[6],Z=s[10],$=s[14],re=s[3],Y=s[7],ne=s[11],se=s[15];return r[0]=a*w+o*R+l*D+c*re,r[4]=a*x+o*k+l*W+c*Y,r[8]=a*E+o*B+l*Z+c*ne,r[12]=a*L+o*V+l*$+c*se,r[1]=d*w+h*R+u*D+f*re,r[5]=d*x+h*k+u*W+f*Y,r[9]=d*E+h*B+u*Z+f*ne,r[13]=d*L+h*V+u*$+f*se,r[2]=g*w+v*R+p*D+m*re,r[6]=g*x+v*k+p*W+m*Y,r[10]=g*E+v*B+p*Z+m*ne,r[14]=g*L+v*V+p*$+m*se,r[3]=y*w+M*R+_*D+T*re,r[7]=y*x+M*k+_*W+T*Y,r[11]=y*E+M*B+_*Z+T*ne,r[15]=y*L+M*V+_*$+T*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],h=e[6],u=e[10],f=e[14],g=e[3],v=e[7],p=e[11],m=e[15],y=l*f-c*u,M=o*f-c*h,_=o*u-l*h,T=a*f-c*d,w=a*u-l*d,x=a*h-o*d;return t*(v*y-p*M+m*_)-i*(g*y-p*T+m*w)+s*(g*M-v*T+m*x)-r*(g*_-v*w+p*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-i*(r*d-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=e[9],u=e[10],f=e[11],g=e[12],v=e[13],p=e[14],m=e[15],y=t*o-i*a,M=t*l-s*a,_=t*c-r*a,T=i*l-s*o,w=i*c-r*o,x=s*c-r*l,E=d*v-h*g,L=d*p-u*g,R=d*m-f*g,k=h*p-u*v,B=h*m-f*v,V=u*m-f*p,D=y*V-M*B+_*k+T*R-w*L+x*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/D;return e[0]=(o*V-l*B+c*k)*W,e[1]=(s*B-i*V-r*k)*W,e[2]=(v*x-p*w+m*T)*W,e[3]=(u*w-h*x-f*T)*W,e[4]=(l*R-a*V-c*L)*W,e[5]=(t*V-s*R+r*L)*W,e[6]=(p*_-g*x-m*M)*W,e[7]=(d*x-u*_+f*M)*W,e[8]=(a*B-o*R+c*E)*W,e[9]=(i*R-t*B-r*E)*W,e[10]=(g*w-v*_+m*y)*W,e[11]=(h*_-d*w-f*y)*W,e[12]=(o*L-a*k-l*E)*W,e[13]=(t*k-i*L+s*E)*W,e[14]=(v*M-g*T-p*y)*W,e[15]=(d*T-h*M+u*y)*W,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,h=o+o,u=r*c,f=r*d,g=r*h,v=a*d,p=a*h,m=o*h,y=l*c,M=l*d,_=l*h,T=i.x,w=i.y,x=i.z;return s[0]=(1-(v+m))*T,s[1]=(f+_)*T,s[2]=(g-M)*T,s[3]=0,s[4]=(f-_)*w,s[5]=(1-(u+m))*w,s[6]=(p+y)*w,s[7]=0,s[8]=(g+M)*x,s[9]=(p-y)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=aa.set(s[0],s[1],s[2]).length(),o=aa.set(s[4],s[5],s[6]).length(),l=aa.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Oi.copy(this);let c=1/a,d=1/o,h=1/l;return Oi.elements[0]*=c,Oi.elements[1]*=c,Oi.elements[2]*=c,Oi.elements[4]*=d,Oi.elements[5]*=d,Oi.elements[6]*=d,Oi.elements[8]*=h,Oi.elements[9]*=h,Oi.elements[10]*=h,t.setFromRotationMatrix(Oi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=wi,l=!1){let c=this.elements,d=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===wi)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ma)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=wi,l=!1){let c=this.elements,d=2/(t-e),h=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===wi)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ma)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},aa=new I,Oi=new It,zx=new I(0,0,0),Hx=new I(1,1,1),Xs=new I,$l=new I,fi=new I,Fp=new It,Op=new Qn,gi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Fp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Op.setFromEuler(this),this.setFromQuaternion(Op,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var Ea=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gx=0,Bp=new I,oa=new Qn,xs=new It,Xl=new I,ho=new I,Vx=new I,Wx=new Qn,zp=new I(1,0,0),Hp=new I(0,1,0),Gp=new I(0,0,1),Vp={type:"added"},$x={type:"removed"},la={type:"childadded",child:null},Gh={type:"childremoved",child:null},vn=class n extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gx++}),this.uuid=zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new gi,i=new Qn,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new st}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oa.setFromAxisAngle(e,t),this.quaternion.multiply(oa),this}rotateOnWorldAxis(e,t){return oa.setFromAxisAngle(e,t),this.quaternion.premultiply(oa),this}rotateX(e){return this.rotateOnAxis(zp,e)}rotateY(e){return this.rotateOnAxis(Hp,e)}rotateZ(e){return this.rotateOnAxis(Gp,e)}translateOnAxis(e,t){return Bp.copy(e).applyQuaternion(this.quaternion),this.position.add(Bp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zp,e)}translateY(e){return this.translateOnAxis(Hp,e)}translateZ(e){return this.translateOnAxis(Gp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Xl.copy(e):Xl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xs.lookAt(ho,Xl,this.up):xs.lookAt(Xl,ho,this.up),this.quaternion.setFromRotationMatrix(xs),s&&(xs.extractRotation(s.matrixWorld),oa.setFromRotationMatrix(xs),this.quaternion.premultiply(oa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vp),la.child=e,this.dispatchEvent(la),la.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($x),Gh.child=e,this.dispatchEvent(Gh),Gh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xs.multiply(e.parent.matrixWorld)),e.applyMatrix4(xs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vp),la.child=e,this.dispatchEvent(la),la.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,e,Vx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,Wx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),h=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};vn.DEFAULT_UP=new I(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qe=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xx={type:"move"},wa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Qe;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},tm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qs={h:0,s:0,l:0},ql={h:0,s:0,l:0};function Vh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var tt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ct.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ct.workingColorSpace){if(e=qu(e,1),t=pt(t,0,1),i=pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Vh(a,r,e+1/3),this.g=Vh(a,r,e),this.b=Vh(a,r,e-1/3)}return Ct.colorSpaceToWorking(this,s),this}setStyle(e,t=fn){function i(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fn){let i=tm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bs(e.r),this.g=bs(e.g),this.b=bs(e.b),this}copyLinearToSRGB(e){return this.r=_a(e.r),this.g=_a(e.g),this.b=_a(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return Ct.workingToColorSpace(Bn.copy(this),e),Math.round(pt(Bn.r*255,0,255))*65536+Math.round(pt(Bn.g*255,0,255))*256+Math.round(pt(Bn.b*255,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(Bn.copy(this),t);let i=Bn.r,s=Bn.g,r=Bn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=d<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=fn){Ct.workingToColorSpace(Bn.copy(this),e);let t=Bn.r,i=Bn.g,s=Bn.b;return e!==fn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(qs),this.setHSL(qs.h+e,qs.s+t,qs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(qs),e.getHSL(ql);let i=yo(qs.h,ql.h,t),s=yo(qs.s,ql.s,t),r=yo(qs.l,ql.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new tt;tt.NAMES=tm;var Ro=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new tt(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Hi=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Bi=new I,vs=new I,Wh=new I,_s=new I,ca=new I,da=new I,Wp=new I,$h=new I,Xh=new I,qh=new I,Yh=new Jt,Zh=new Jt,Kh=new Jt,Js=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Bi.subVectors(e,t),s.cross(Bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Bi.subVectors(s,t),vs.subVectors(i,t),Wh.subVectors(e,t);let a=Bi.dot(Bi),o=Bi.dot(vs),l=Bi.dot(Wh),c=vs.dot(vs),d=vs.dot(Wh),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,f=(c*l-o*d)*u,g=(a*d-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,_s)===null?!1:_s.x>=0&&_s.y>=0&&_s.x+_s.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,_s)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_s.x),l.addScaledVector(a,_s.y),l.addScaledVector(o,_s.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Yh.setScalar(0),Zh.setScalar(0),Kh.setScalar(0),Yh.fromBufferAttribute(e,t),Zh.fromBufferAttribute(e,i),Kh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Yh,r.x),a.addScaledVector(Zh,r.y),a.addScaledVector(Kh,r.z),a}static isFrontFacing(e,t,i,s){return Bi.subVectors(i,t),vs.subVectors(e,t),Bi.cross(vs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bi.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),Bi.cross(vs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;ca.subVectors(s,i),da.subVectors(r,i),$h.subVectors(e,i);let l=ca.dot($h),c=da.dot($h);if(l<=0&&c<=0)return t.copy(i);Xh.subVectors(e,s);let d=ca.dot(Xh),h=da.dot(Xh);if(d>=0&&h<=d)return t.copy(s);let u=l*h-d*c;if(u<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(i).addScaledVector(ca,a);qh.subVectors(e,r);let f=ca.dot(qh),g=da.dot(qh);if(g>=0&&f<=g)return t.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(da,o);let p=d*g-f*h;if(p<=0&&h-d>=0&&f-g>=0)return Wp.subVectors(r,s),o=(h-d)/(h-d+(f-g)),t.copy(s).addScaledVector(Wp,o);let m=1/(p+v+u);return a=v*m,o=u*m,t.copy(i).addScaledVector(ca,a).addScaledVector(da,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ei=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,zi):zi.fromBufferAttribute(r,a),zi.applyMatrix4(e.matrixWorld),this.expandByPoint(zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yl.copy(i.boundingBox)),Yl.applyMatrix4(e.matrixWorld),this.union(Yl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zi),zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(uo),Zl.subVectors(this.max,uo),ha.subVectors(e.a,uo),ua.subVectors(e.b,uo),fa.subVectors(e.c,uo),Ys.subVectors(ua,ha),Zs.subVectors(fa,ua),wr.subVectors(ha,fa);let t=[0,-Ys.z,Ys.y,0,-Zs.z,Zs.y,0,-wr.z,wr.y,Ys.z,0,-Ys.x,Zs.z,0,-Zs.x,wr.z,0,-wr.x,-Ys.y,Ys.x,0,-Zs.y,Zs.x,0,-wr.y,wr.x,0];return!Jh(t,ha,ua,fa,Zl)||(t=[1,0,0,0,1,0,0,0,1],!Jh(t,ha,ua,fa,Zl))?!1:(Kl.crossVectors(Ys,Zs),t=[Kl.x,Kl.y,Kl.z],Jh(t,ha,ua,fa,Zl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ys[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ys[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ys[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ys[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ys[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ys[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ys[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ys[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ys),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ys=[new I,new I,new I,new I,new I,new I,new I,new I],zi=new I,Yl=new ei,ha=new I,ua=new I,fa=new I,Ys=new I,Zs=new I,wr=new I,uo=new I,Zl=new I,Kl=new I,Tr=new I;function Jh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Tr.fromArray(n,r);let o=s.x*Math.abs(Tr.x)+s.y*Math.abs(Tr.y)+s.z*Math.abs(Tr.z),l=e.dot(Tr),c=t.dot(Tr),d=i.dot(Tr);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var un=new I,Jl=new ve,qx=0,Wn=class extends ss{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Y0,this.updateRanges=[],this.gpuType=Ai,this.version=0,this._normalizationScale=e!==void 0?Zu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Jl.fromBufferAttribute(this,t),Jl.applyMatrix3(e),this.setXY(t,Jl.x,Jl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Q0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):em(e,this.array)}};var Co=class extends Wn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Io=class extends Wn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var St=class extends Wn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Yx=new ei,fo=new I,jh=new I,Es=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Yx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fo.subVectors(e,this.center);let t=fo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(fo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fo.copy(e.center).add(jh)),this.expandByPoint(fo.copy(e.center).sub(jh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zx=0,Ei=new It,Qh=new vn,pa=new I,pi=new ei,po=new ei,wn=new I,pn=class n extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zx++}),this.uuid=zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yx(e)?Io:Co)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new st().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,t,i){return Ei.makeTranslation(e,t,i),this.applyMatrix4(Ei),this}scale(e,t,i){return Ei.makeScale(e,t,i),this.applyMatrix4(Ei),this}lookAt(e){return Qh.lookAt(e),Qh.updateMatrix(),this.applyMatrix4(Qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pa).negate(),this.translate(pa.x,pa.y,pa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];po.setFromBufferAttribute(o),this.morphTargetsRelative?(wn.addVectors(pi.min,po.min),pi.expandByPoint(wn),wn.addVectors(pi.max,po.max),pi.expandByPoint(wn)):(pi.expandByPoint(po.min),pi.expandByPoint(po.max))}pi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)wn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(wn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)wn.fromBufferAttribute(o,c),l&&(pa.fromBufferAttribute(e,c),wn.add(pa)),s=Math.max(s,i.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Wn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new I,l[L]=new I;let d=new I,h=new I,u=new I,f=new ve,g=new ve,v=new ve,p=new I,m=new I;function y(L,R,k){c[L]=c[R]=c[k]=1,d.fromBufferAttribute(i,L),h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,k),f.fromBufferAttribute(r,L),g.fromBufferAttribute(r,R),v.fromBufferAttribute(r,k),h.sub(d),u.sub(d),g.sub(f),v.sub(f);let B=1/(g.x*v.y-v.x*g.y);isFinite(B)&&(p.copy(h).multiplyScalar(v.y).addScaledVector(u,-g.y).multiplyScalar(B),m.copy(u).multiplyScalar(g.x).addScaledVector(h,-v.x).multiplyScalar(B),o[L].add(p),o[R].add(p),o[k].add(p),l[L].add(m),l[R].add(m),l[k].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let L=0,R=M.length;L<R;++L){let k=M[L],B=k.start,V=k.count;for(let D=B,W=B+V;D<W;D+=3)y(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let _=new I,T=new I,w=new I,x=new I;function E(L){w.fromBufferAttribute(s,L),x.copy(w);let R=o[L];_.copy(R),_.sub(w.multiplyScalar(w.dot(R))).normalize(),T.crossVectors(x,R);let B=T.dot(l[L])<0?-1:1;a.setXYZW(L,_.x,_.y,_.z,B)}for(let L=0,R=i.count;L<R;++L)c[L]&&E(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Wn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,d=new I,h=new I;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),v=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),o.add(d),l.add(d),c.add(d),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(o,l){let c=o.array,d=o.itemSize,h=o.normalized,u=new c.constructor(l.length*d),f=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*d;for(let m=0;m<d;m++)u[g++]=c[f++]}return new Wn(u,d,h)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,h=c.length;d<h;d++){let u=c[d],f=e(u,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){let f=c[h];d.push(f.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],h=r[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,d=a.length;c<d;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var eu=new I,Kx=new I,Jx=new st,mi=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=eu.subVectors(i,t).cross(Kx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(eu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Jx.getNormalMatrix(e),s=this.coplanarPoint(eu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},jx=0,ws=class extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jx++}),this.uuid=zr(),this.name="",this.type="Material",this.blending=Na,this.side=sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tu,this.blendDst=Au,this.blendEquation=Fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=ya,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=G0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xc,this.stencilZFail=xc,this.stencilZPass=xc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new mi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ve().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ms=new I,tu=new I,jl=new I,Ql=new I,Ta=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ms)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ms.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ms.copy(this.origin).addScaledVector(this.direction,t),Ms.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){tu.copy(e).add(t).multiplyScalar(.5),jl.copy(t).sub(e).normalize(),Ql.copy(this.origin).sub(tu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(jl),o=Ql.dot(this.direction),l=-Ql.dot(jl),c=Ql.lengthSq(),d=Math.abs(1-a*a),h,u,f,g;if(d>0)if(h=a*l-o,u=a*o-l,g=r*d,h>=0)if(u>=-g)if(u<=g){let v=1/d;h*=v,u*=v,f=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(tu).addScaledVector(jl,u),f}intersectSphere(e,t){if(e.radius<0)return null;Ms.subVectors(e.center,this.origin);let i=Ms.dot(this.direction),s=Ms.dot(Ms)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),d>=0?(r=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ms)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,h=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,v=t.y-a.y,p=t.z-a.z,m=i.x-a.x,y=i.y-a.y,M=i.z-a.z,_=Math.abs(l),T=Math.abs(c),w=Math.abs(d),x,E,L,R,k,B,V,D,W,Z,$,re;if(_>=T&&_>=w?(L=l,B=h,W=g,re=m,l>=0?(x=c,E=d,R=u,k=f,V=v,D=p,Z=y,$=M):(x=d,E=c,R=f,k=u,V=p,D=v,Z=M,$=y)):T>=w?(L=c,B=u,W=v,re=y,c>=0?(x=d,E=l,R=f,k=h,V=p,D=g,Z=M,$=m):(x=l,E=d,R=h,k=f,V=g,D=p,Z=m,$=M)):(L=d,B=f,W=p,re=M,d>=0?(x=l,E=c,R=h,k=u,V=g,D=v,Z=m,$=y):(x=c,E=l,R=u,k=h,V=v,D=g,Z=y,$=m)),L===0)return null;let Y=x/L,ne=E/L,se=1/L,Ne=R-Y*B,Ze=k-ne*B,J=V-Y*W,Re=D-ne*W,Ue=Z-Y*re,$e=$-ne*re,Ce=Ue*Re-$e*J,Xe=Ne*$e-Ze*Ue,Zt=J*Ze-Re*Ne;if(s){if(Ce<0||Xe<0||Zt<0)return null}else if((Ce<0||Xe<0||Zt<0)&&(Ce>0||Xe>0||Zt>0))return null;let Je=Ce+Xe+Zt;if(Je===0)return null;let ft=se*(Ce*B+Xe*W+Zt*re);return(Je>0?ft<0:ft>0)?null:this.at(ft/Je,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ts=class extends ws{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$p=new It,Ar=new Ta,ec=new Es,Xp=new I,tc=new I,nc=new I,ic=new I,nu=new I,sc=new I,qp=new I,rc=new I,mn=class extends vn{constructor(e=new pn,t=new Ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){sc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=o[l],h=r[l];d!==0&&(nu.fromBufferAttribute(h,e),a?sc.addScaledVector(nu,d):sc.addScaledVector(nu.sub(t),d))}t.add(sc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ec.copy(i.boundingSphere),ec.applyMatrix4(r),Ar.copy(e.ray).recast(e.near),!(ec.containsPoint(Ar.origin)===!1&&(Ar.intersectSphere(ec,Xp)===null||Ar.origin.distanceToSquared(Xp)>(e.far-e.near)**2))&&($p.copy(r).invert(),Ar.copy(e.ray).applyMatrix4($p),!(i.boundingBox!==null&&Ar.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ar)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let p=u[g],m=a[p.materialIndex],y=Math.max(p.start,f.start),M=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let _=y,T=M;_<T;_+=3){let w=o.getX(_),x=o.getX(_+1),E=o.getX(_+2);s=ac(this,m,e,i,c,d,h,w,x,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let y=o.getX(p),M=o.getX(p+1),_=o.getX(p+2);s=ac(this,a,e,i,c,d,h,y,M,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let p=u[g],m=a[p.materialIndex],y=Math.max(p.start,f.start),M=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=y,T=M;_<T;_+=3){let w=_,x=_+1,E=_+2;s=ac(this,m,e,i,c,d,h,w,x,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let y=p,M=p+1,_=p+2;s=ac(this,a,e,i,c,d,h,y,M,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Qx(n,e,t,i,s,r,a,o){let l;if(e.side===Ln?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===sr,o),l===null)return null;rc.copy(o),rc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(rc);return c<t.near||c>t.far?null:{distance:c,point:rc.clone(),object:n}}function ac(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,tc),n.getVertexPosition(l,nc),n.getVertexPosition(c,ic);let d=Qx(n,e,t,i,tc,nc,ic,qp);if(d){let h=new I;Js.getBarycoord(qp,tc,nc,ic,h),s&&(d.uv=Js.getInterpolatedAttribute(s,o,l,c,h,new ve)),r&&(d.uv1=Js.getInterpolatedAttribute(r,o,l,c,h,new ve)),a&&(d.normal=Js.getInterpolatedAttribute(a,o,l,c,h,new I),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new I,materialIndex:0};Js.getNormal(tc,nc,ic,u.normal),d.face=u,d.barycoord=h}return d}var Po=class extends Xn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Tn,d=Tn,h,u){super(null,a,o,l,c,d,s,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Aa=class extends Wn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ma=new It,Yp=new It,oc=[],Zp=new ei,ev=new It,mo=new mn,go=new Es,qn=class extends mn{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Aa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ev)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ma),Zp.copy(e.boundingBox).applyMatrix4(ma),this.boundingBox.union(Zp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Es),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ma),go.copy(e.boundingSphere).applyMatrix4(ma),this.boundingSphere.union(go)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(mo.geometry=this.geometry,mo.material=this.material,mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),go.copy(this.boundingSphere),go.applyMatrix4(i),e.ray.intersectsSphere(go)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ma),Yp.multiplyMatrices(i,ma),mo.matrixWorld=Yp,mo.raycast(e,oc);for(let a=0,o=oc.length;a<o;a++){let l=oc[a];l.instanceId=r,l.object=this,t.push(l)}oc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Aa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Po(new Float32Array(s*this.count),s,this.count,ad,Ai));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rr=new Es,tv=new ve(.5,.5),lc=new I,Qs=class{constructor(e=new mi,t=new mi,i=new mi,s=new mi,r=new mi,a=new mi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=wi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],h=r[5],u=r[6],f=r[7],g=r[8],v=r[9],p=r[10],m=r[11],y=r[12],M=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-a,f-d,m-g,T-y).normalize(),s[1].setComponents(c+a,f+d,m+g,T+y).normalize(),s[2].setComponents(c+o,f+h,m+v,T+M).normalize(),s[3].setComponents(c-o,f-h,m-v,T-M).normalize(),i)s[4].setComponents(l,u,p,_).normalize(),s[5].setComponents(c-l,f-u,m-p,T-_).normalize();else if(s[4].setComponents(c-l,f-u,m-p,T-_).normalize(),t===wi)s[5].setComponents(c+l,f+u,m+p,T+_).normalize();else if(t===Ma)s[5].setComponents(l,u,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rr)}intersectsSprite(e){Rr.center.set(0,0,0);let t=tv.distanceTo(e.center);return Rr.radius=.7071067811865476+t,Rr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(lc.x=s.normal.x>0?e.max.x:e.min.x,lc.y=s.normal.y>0?e.max.y:e.min.y,lc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(lc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kp=new It,Ic=class n{constructor(){this.coordinateSystem=wi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Kp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Qs),i[s].setFromProjectionMatrix(Kp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ra=class extends ws{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Pc=new I,Lc=new I,Jp=new It,xo=new Ta,cc=new Es,iu=new I,jp=new I,Dc=class extends vn{constructor(e=new pn,t=new Ra){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Pc.fromBufferAttribute(t,s-1),Lc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Pc.distanceTo(Lc);e.setAttribute("lineDistance",new St(i,1))}else Ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),cc.copy(i.boundingSphere),cc.applyMatrix4(s),cc.radius+=r,e.ray.intersectsSphere(cc)===!1)return;Jp.copy(s).invert(),xo.copy(e.ray).applyMatrix4(Jp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=f,p=g-1;v<p;v+=c){let m=d.getX(v),y=d.getX(v+1),M=dc(this,e,xo,l,m,y,v);M&&t.push(M)}if(this.isLineLoop){let v=d.getX(g-1),p=d.getX(f),m=dc(this,e,xo,l,v,p,g-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let v=f,p=g-1;v<p;v+=c){let m=dc(this,e,xo,l,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=dc(this,e,xo,l,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function dc(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Pc.fromBufferAttribute(o,s),Lc.fromBufferAttribute(o,r),t.distanceSqToSegment(Pc,Lc,iu,jp)>i)return;iu.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(iu);if(!(c<e.near||c>e.far))return{distance:c,point:jp.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Qp=new I,e0=new I,Lo=class extends Dc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Qp.fromBufferAttribute(t,s),e0.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Qp.distanceTo(e0);e.setAttribute("lineDistance",new St(i,1))}else Ye("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Do=class extends Xn{constructor(e=[],t=Or,i,s,r,a,o,l,c,d){super(e,t,i,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ko=class extends Xn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var As=class extends Xn{constructor(e,t,i=Wi,s,r,a,o=Tn,l=Tn,c,d=Ss,h=1){if(d!==Ss&&d!==ks)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,s,r,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},No=class extends As{constructor(e,t=Wi,i=Or,s,r,a=Tn,o=Tn,l,c=Ss){let d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Uo=class extends Xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zn=class n extends pn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],h=[],u=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(d,3)),this.setAttribute("uv",new St(h,2));function g(v,p,m,y,M,_,T,w,x,E,L){let R=_/x,k=T/E,B=_/2,V=T/2,D=w/2,W=x+1,Z=E+1,$=0,re=0,Y=new I;for(let ne=0;ne<Z;ne++){let se=ne*k-V;for(let Ne=0;Ne<W;Ne++){let Ze=Ne*R-B;Y[v]=Ze*y,Y[p]=se*M,Y[m]=D,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[p]=0,Y[m]=w>0?1:-1,d.push(Y.x,Y.y,Y.z),h.push(Ne/x),h.push(1-ne/E),$+=1}}for(let ne=0;ne<E;ne++)for(let se=0;se<x;se++){let Ne=u+se+W*ne,Ze=u+se+W*(ne+1),J=u+(se+1)+W*(ne+1),Re=u+(se+1)+W*ne;l.push(Ne,Ze,Re),l.push(Ze,J,Re),re+=6}o.addGroup(f,re,L),f+=re,u+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Rs=class n extends pn{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],d=t/2,h=Math.PI/2*e,u=t,f=2*h+u,g=i*2+r,v=s+1,p=new I,m=new I;for(let y=0;y<=g;y++){let M=0,_=0,T=0,w=0;if(y<=i){let L=y/i,R=L*Math.PI/2;_=-d-e*Math.cos(R),T=e*Math.sin(R),w=-e*Math.cos(R),M=L*h}else if(y<=i+r){let L=(y-i)/r;_=-d+L*t,T=e,w=0,M=h+L*u}else{let L=(y-i-r)/i,R=L*Math.PI/2;_=d+e*Math.sin(R),T=e*Math.cos(R),w=e*Math.sin(R),M=h+u+L*h}let x=Math.max(0,Math.min(1,M/f)),E=0;y===0?E=.5/s:y===g&&(E=-.5/s);for(let L=0;L<=s;L++){let R=L/s,k=R*Math.PI*2,B=Math.sin(k),V=Math.cos(k);m.x=-T*V,m.y=_,m.z=T*B,o.push(m.x,m.y,m.z),p.set(-T*V,w,T*B),p.normalize(),l.push(p.x,p.y,p.z),c.push(R+E,x)}if(y>0){let L=(y-1)*v;for(let R=0;R<s;R++){let k=L+R,B=L+R+1,V=y*v+R,D=y*v+R+1;a.push(k,B,V),a.push(B,D,V)}}}this.setIndex(a),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Gi=class n extends pn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],h=[],u=[],f=[],g=0,v=[],p=i/2,m=0;y(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new St(h,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(f,2));function y(){let _=new I,T=new I,w=0,x=(t-e)/i;for(let E=0;E<=r;E++){let L=[],R=E/r,k=R*(t-e)+e;for(let B=0;B<=s;B++){let V=B/s,D=V*l+o,W=Math.sin(D),Z=Math.cos(D);T.x=k*W,T.y=-R*i+p,T.z=k*Z,h.push(T.x,T.y,T.z),_.set(W,x,Z).normalize(),u.push(_.x,_.y,_.z),f.push(V,1-R),L.push(g++)}v.push(L)}for(let E=0;E<s;E++)for(let L=0;L<r;L++){let R=v[L][E],k=v[L+1][E],B=v[L+1][E+1],V=v[L][E+1];(e>0||L!==0)&&(d.push(R,k,V),w+=3),(t>0||L!==r-1)&&(d.push(k,B,V),w+=3)}c.addGroup(m,w,0),m+=w}function M(_){let T=g,w=new ve,x=new I,E=0,L=_===!0?e:t,R=_===!0?1:-1;for(let B=1;B<=s;B++)h.push(0,p*R,0),u.push(0,R,0),f.push(.5,.5),g++;let k=g;for(let B=0;B<=s;B++){let D=B/s*l+o,W=Math.cos(D),Z=Math.sin(D);x.x=L*Z,x.y=p*R,x.z=L*W,h.push(x.x,x.y,x.z),u.push(0,R,0),w.x=W*.5+.5,w.y=Z*.5*R+.5,f.push(w.x,w.y),g++}for(let B=0;B<s;B++){let V=T+B,D=k+B;_===!0?d.push(D,D+1,V):d.push(D+1,D,V),E+=3}c.addGroup(m,E,_===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Cs=class n extends Gi{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fo=class n extends pn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),d(),this.setAttribute("position",new St(r,3)),this.setAttribute("normal",new St(r.slice(),3)),this.setAttribute("uv",new St(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new I,_=new I,T=new I;for(let w=0;w<t.length;w+=3)f(t[w+0],M),f(t[w+1],_),f(t[w+2],T),l(M,_,T,y)}function l(y,M,_,T){let w=T+1,x=[];for(let E=0;E<=w;E++){x[E]=[];let L=y.clone().lerp(_,E/w),R=M.clone().lerp(_,E/w),k=w-E;for(let B=0;B<=k;B++)B===0&&E===w?x[E][B]=L:x[E][B]=L.clone().lerp(R,B/k)}for(let E=0;E<w;E++)for(let L=0;L<2*(w-E)-1;L++){let R=Math.floor(L/2);L%2===0?(u(x[E][R+1]),u(x[E+1][R]),u(x[E][R])):(u(x[E][R+1]),u(x[E+1][R+1]),u(x[E+1][R]))}}function c(y){let M=new I;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(y),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function d(){let y=new I;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let _=p(y)/2/Math.PI+.5,T=m(y)/Math.PI+.5;a.push(_,1-T)}g(),h()}function h(){for(let y=0;y<a.length;y+=6){let M=a[y+0],_=a[y+2],T=a[y+4],w=Math.max(M,_,T),x=Math.min(M,_,T);w>.9&&x<.1&&(M<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,M){let _=y*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function g(){let y=new I,M=new I,_=new I,T=new I,w=new ve,x=new ve,E=new ve;for(let L=0,R=0;L<r.length;L+=9,R+=6){y.set(r[L+0],r[L+1],r[L+2]),M.set(r[L+3],r[L+4],r[L+5]),_.set(r[L+6],r[L+7],r[L+8]),w.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),E.set(a[R+4],a[R+5]),T.copy(y).add(M).add(_).divideScalar(3);let k=p(T);v(w,R+0,y,k),v(x,R+2,M,k),v(E,R+4,_,k)}}function v(y,M,_,T){T<0&&y.x===1&&(a[M]=y.x-1),_.x===0&&_.z===0&&(a[M]=T/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let d=i[s],u=i[s+1]-d,f=(a-d)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ve:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new I,s=[],r=[],a=[],o=new I,l=new It;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=c&&(c=d,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(pt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(pt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ca=class extends xi{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ve){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*d-f*h+this.aX,c=u*h+f*d+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},kc=class extends Ca{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ku(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,h){let u=(a-r)/c-(o-r)/(c+d)+(o-a)/d,f=(o-a)/d-(l-a)/(d+h)+(l-o)/h;u*=d,f*=d,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var t0=new I,n0=new I,su=new Ku,ru=new Ku,au=new Ku,Nc=class extends xi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new I){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(n0.subVectors(s[0],s[1]).add(s[0]),c=n0);let h=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(t0.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=t0),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(d),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),su.initNonuniformCatmullRom(c.x,h.x,u.x,d.x,g,v,p),ru.initNonuniformCatmullRom(c.y,h.y,u.y,d.y,g,v,p),au.initNonuniformCatmullRom(c.z,h.z,u.z,d.z,g,v,p)}else this.curveType==="catmullrom"&&(su.initCatmullRom(c.x,h.x,u.x,d.x,this.tension),ru.initCatmullRom(c.y,h.y,u.y,d.y,this.tension),au.initCatmullRom(c.z,h.z,u.z,d.z,this.tension));return i.set(su.calc(l),ru.calc(l),au.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function i0(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function nv(n,e){let t=1-n;return t*t*e}function iv(n,e){return 2*(1-n)*n*e}function sv(n,e){return n*n*e}function Mo(n,e,t,i){return nv(n,e)+iv(n,t)+sv(n,i)}function rv(n,e){let t=1-n;return t*t*t*e}function av(n,e){let t=1-n;return 3*t*t*n*e}function ov(n,e){return 3*(1-n)*n*n*e}function lv(n,e){return n*n*n*e}function bo(n,e,t,i,s){return rv(n,e)+av(n,t)+ov(n,i)+lv(n,s)}var Oo=class extends xi{constructor(e=new ve,t=new ve,i=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ve){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(bo(e,s.x,r.x,a.x,o.x),bo(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Uc=class extends xi{constructor(e=new I,t=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(bo(e,s.x,r.x,a.x,o.x),bo(e,s.y,r.y,a.y,o.y),bo(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bo=class extends xi{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fc=class extends xi{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends xi{constructor(e=new ve,t=new ve,i=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ve){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Mo(e,s.x,r.x,a.x),Mo(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oc=class extends xi{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Mo(e,s.x,r.x,a.x),Mo(e,s.y,r.y,a.y),Mo(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ho=class extends xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(i0(o,l.x,c.x,d.x,h.x),i0(o,l.y,c.y,d.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ve().fromArray(s))}return this}},uu=Object.freeze({__proto__:null,ArcCurve:kc,CatmullRomCurve3:Nc,CubicBezierCurve:Oo,CubicBezierCurve3:Uc,EllipseCurve:Ca,LineCurve:Bo,LineCurve3:Fc,QuadraticBezierCurve:zo,QuadraticBezierCurve3:Oc,SplineCurve:Ho}),Bc=class extends xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uu[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let d=l[c];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new uu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Go=class extends Bc{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Bo(this.currentPoint.clone(),new ve(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new zo(this.currentPoint.clone(),new ve(e,t),new ve(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Oo(this.currentPoint.clone(),new ve(e,t),new ve(i,s),new ve(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ho(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Ca(e,t,i,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Is=class extends Go{constructor(e){super(e),this.uuid=zr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Go().fromJSON(s))}return this}};function cv(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=nm(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=pv(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let d=o,h=l;for(let u=t;u<s;u+=t){let f=n[u],g=n[u+1];f<o&&(o=f),g<l&&(l=g),f>d&&(d=f),g>h&&(h=g)}c=Math.max(d-o,h-l),c=c!==0?32767/c:0}return Vo(r,a,t,o,l,c,0),a}function nm(n,e,t,i,s){let r;if(s===wv(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=s0(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=s0(a/i|0,n[a],n[a+1],r);return r&&Ia(r,r.next)&&($o(r),r=r.next),r}function Lr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ia(t,t.next)||en(t.prev,t,t.next)===0)){if($o(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Vo(n,e,t,i,s,r,a){if(!n)return;!a&&r&&_v(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?hv(n,i,s,r):dv(n)){e.push(l.i,n.i,c.i),$o(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=uv(Lr(n),e),Vo(n,e,t,i,s,r,2)):a===2&&fv(n,e,t,i,s,r):Vo(Lr(n),e,t,i,s,r,1);break}}}function dv(n){let e=n.prev,t=n,i=n.next;if(en(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,d=Math.min(s,r,a),h=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=d&&g.x<=u&&g.y>=h&&g.y<=f&&vo(s,o,r,l,a,c,g.x,g.y)&&en(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function hv(n,e,t,i){let s=n.prev,r=n,a=n.next;if(en(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,d=s.y,h=r.y,u=a.y,f=Math.min(o,l,c),g=Math.min(d,h,u),v=Math.max(o,l,c),p=Math.max(d,h,u),m=fu(f,g,e,t,i),y=fu(v,p,e,t,i),M=n.prevZ,_=n.nextZ;for(;M&&M.z>=m&&_&&_.z<=y;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&vo(o,d,l,h,c,u,M.x,M.y)&&en(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&vo(o,d,l,h,c,u,_.x,_.y)&&en(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&vo(o,d,l,h,c,u,M.x,M.y)&&en(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&vo(o,d,l,h,c,u,_.x,_.y)&&en(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function uv(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Ia(i,s)&&sm(i,t,t.next,s)&&Wo(i,s)&&Wo(s,i)&&(e.push(i.i,t.i,s.i),$o(t),$o(t.next),t=n=s),t=t.next}while(t!==n);return Lr(t)}function fv(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&bv(a,o)){let l=rm(a,o);a=Lr(a,a.next),l=Lr(l,l.next),Vo(a,e,t,i,s,r,0),Vo(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function pv(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=nm(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Mv(c))}s.sort(mv);for(let r=0;r<s.length;r++)t=gv(s[r],t);return t}function mv(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function gv(n,e){let t=xv(n,e);if(!t)return e;let i=rm(t,n);return Lr(i,i.next),Lr(t,t.next)}function xv(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Ia(n,t))return t;do{if(Ia(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&im(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);Wo(t,n)&&(h<d||h===d&&(t.x>a.x||t.x===a.x&&vv(a,t)))&&(a=t,d=h)}t=t.next}while(t!==o);return a}function vv(n,e){return en(n.prev,n,e.prev)<0&&en(e.next,n,n.next)<0}function _v(n,e,t,i){let s=n;do s.z===0&&(s.z=fu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,yv(s)}function yv(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function fu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Mv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function im(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function vo(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&im(n,e,t,i,s,r,a,o)}function bv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Sv(n,e)&&(Wo(n,e)&&Wo(e,n)&&Ev(n,e)&&(en(n.prev,n,e.prev)||en(n,e.prev,e))||Ia(n,e)&&en(n.prev,n,n.next)>0&&en(e.prev,e,e.next)>0)}function en(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ia(n,e){return n.x===e.x&&n.y===e.y}function sm(n,e,t,i){let s=uc(en(n,e,t)),r=uc(en(n,e,i)),a=uc(en(t,i,n)),o=uc(en(t,i,e));return!!(s!==r&&a!==o||s===0&&hc(n,t,e)||r===0&&hc(n,i,e)||a===0&&hc(t,n,i)||o===0&&hc(t,e,i))}function hc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function uc(n){return n>0?1:n<0?-1:0}function Sv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&sm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Wo(n,e){return en(n.prev,n,n.next)<0?en(n,e,n.next)>=0&&en(n,n.prev,e)>=0:en(n,e,n.prev)<0||en(n,n.next,e)<0}function Ev(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function rm(n,e){let t=pu(n.i,n.x,n.y),i=pu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function s0(n,e,t,i){let s=pu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function $o(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function pu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wv(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var mu=class{static triangulate(e,t,i=2){return cv(e,t,i)}},Cr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];r0(e),a0(i,e);let a=e.length;t.forEach(r0);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,a0(i,t[l]);let o=mu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function r0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function a0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var er=class n extends pn{constructor(e=new Is([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new St(s,3)),this.setAttribute("uv",new St(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Tv,M,_=!1,T,w,x,E;if(m){M=m.getSpacedPoints(d),_=!0,u=!1;let ie=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(d,ie),w=new I,x=new I,E=new I}u||(p=0,f=0,g=0,v=0);let L=o.extractPoints(c),R=L.shape,k=L.holes;if(!Cr.isClockWise(R)){R=R.reverse();for(let ie=0,me=k.length;ie<me;ie++){let de=k[ie];Cr.isClockWise(de)&&(k[ie]=de.reverse())}}function V(ie){let de=10000000000000001e-36,ke=ie[0];for(let Ee=1;Ee<=ie.length;Ee++){let ot=Ee%ie.length,He=ie[ot],bt=He.x-ke.x,Tt=He.y-ke.y,Dt=bt*bt+Tt*Tt,F=Math.max(Math.abs(He.x),Math.abs(He.y),Math.abs(ke.x),Math.abs(ke.y)),dn=de*F*F;if(Dt<=dn){ie.splice(ot,1),Ee--;continue}ke=He}}V(R),k.forEach(V);let D=k.length,W=R;for(let ie=0;ie<D;ie++){let me=k[ie];R=R.concat(me)}function Z(ie,me,de){return me||et("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(me,de)}let $=R.length;function re(ie,me,de){let ke,Ee,ot,He=ie.x-me.x,bt=ie.y-me.y,Tt=de.x-ie.x,Dt=de.y-ie.y,F=He*He+bt*bt,dn=He*Dt-bt*Tt;if(Math.abs(dn)>Number.EPSILON){let xt=Math.sqrt(F),Vt=Math.sqrt(Tt*Tt+Dt*Dt),ye=me.x-bt/xt,rn=me.y+He/xt,qe=de.x-Dt/Vt,nt=de.y+Tt/Vt,A=((qe-ye)*Dt-(nt-rn)*Tt)/(He*Dt-bt*Tt);ke=ye+He*A-ie.x,Ee=rn+bt*A-ie.y;let b=ke*ke+Ee*Ee;if(b<=2)return new ve(ke,Ee);ot=Math.sqrt(b/2)}else{let xt=!1;He>Number.EPSILON?Tt>Number.EPSILON&&(xt=!0):He<-Number.EPSILON?Tt<-Number.EPSILON&&(xt=!0):Math.sign(bt)===Math.sign(Dt)&&(xt=!0),xt?(ke=-bt,Ee=He,ot=Math.sqrt(F)):(ke=He,Ee=bt,ot=Math.sqrt(F/2))}return new ve(ke/ot,Ee/ot)}let Y=[];for(let ie=0,me=W.length,de=me-1,ke=ie+1;ie<me;ie++,de++,ke++)de===me&&(de=0),ke===me&&(ke=0),Y[ie]=re(W[ie],W[de],W[ke]);let ne=[],se,Ne=Y.concat();for(let ie=0,me=D;ie<me;ie++){let de=k[ie];se=[];for(let ke=0,Ee=de.length,ot=Ee-1,He=ke+1;ke<Ee;ke++,ot++,He++)ot===Ee&&(ot=0),He===Ee&&(He=0),se[ke]=re(de[ke],de[ot],de[He]);ne.push(se),Ne=Ne.concat(se)}let Ze;if(p===0)Ze=Cr.triangulateShape(W,k);else{let ie=[],me=[];for(let de=0;de<p;de++){let ke=de/p,Ee=f*Math.cos(ke*Math.PI/2),ot=g*Math.sin(ke*Math.PI/2)+v;for(let He=0,bt=W.length;He<bt;He++){let Tt=Z(W[He],Y[He],ot);Xe(Tt.x,Tt.y,-Ee),ke===0&&ie.push(Tt)}for(let He=0,bt=D;He<bt;He++){let Tt=k[He];se=ne[He];let Dt=[];for(let F=0,dn=Tt.length;F<dn;F++){let xt=Z(Tt[F],se[F],ot);Xe(xt.x,xt.y,-Ee),ke===0&&Dt.push(xt)}ke===0&&me.push(Dt)}}Ze=Cr.triangulateShape(ie,me)}let J=Ze.length,Re=g+v;for(let ie=0;ie<$;ie++){let me=u?Z(R[ie],Ne[ie],Re):R[ie];_?(x.copy(T.normals[0]).multiplyScalar(me.x),w.copy(T.binormals[0]).multiplyScalar(me.y),E.copy(M[0]).add(x).add(w),Xe(E.x,E.y,E.z)):Xe(me.x,me.y,0)}for(let ie=1;ie<=d;ie++)for(let me=0;me<$;me++){let de=u?Z(R[me],Ne[me],Re):R[me];_?(x.copy(T.normals[ie]).multiplyScalar(de.x),w.copy(T.binormals[ie]).multiplyScalar(de.y),E.copy(M[ie]).add(x).add(w),Xe(E.x,E.y,E.z)):Xe(de.x,de.y,h/d*ie)}for(let ie=p-1;ie>=0;ie--){let me=ie/p,de=f*Math.cos(me*Math.PI/2),ke=g*Math.sin(me*Math.PI/2)+v;for(let Ee=0,ot=W.length;Ee<ot;Ee++){let He=Z(W[Ee],Y[Ee],ke);Xe(He.x,He.y,h+de)}for(let Ee=0,ot=k.length;Ee<ot;Ee++){let He=k[Ee];se=ne[Ee];for(let bt=0,Tt=He.length;bt<Tt;bt++){let Dt=Z(He[bt],se[bt],ke);_?Xe(Dt.x,Dt.y+M[d-1].y,M[d-1].x+de):Xe(Dt.x,Dt.y,h+de)}}}Ue(),$e();function Ue(){let ie=s.length/3;if(u){let me=0,de=$*me;for(let ke=0;ke<J;ke++){let Ee=Ze[ke];Zt(Ee[2]+de,Ee[1]+de,Ee[0]+de)}me=d+p*2,de=$*me;for(let ke=0;ke<J;ke++){let Ee=Ze[ke];Zt(Ee[0]+de,Ee[1]+de,Ee[2]+de)}}else{for(let me=0;me<J;me++){let de=Ze[me];Zt(de[2],de[1],de[0])}for(let me=0;me<J;me++){let de=Ze[me];Zt(de[0]+$*d,de[1]+$*d,de[2]+$*d)}}i.addGroup(ie,s.length/3-ie,0)}function $e(){let ie=s.length/3,me=0;Ce(W,me),me+=W.length;for(let de=0,ke=k.length;de<ke;de++){let Ee=k[de];Ce(Ee,me),me+=Ee.length}i.addGroup(ie,s.length/3-ie,1)}function Ce(ie,me){let de=ie.length;for(;--de>=0;){let ke=de,Ee=de-1;Ee<0&&(Ee=ie.length-1);for(let ot=0,He=d+p*2;ot<He;ot++){let bt=$*ot,Tt=$*(ot+1),Dt=me+ke+bt,F=me+Ee+bt,dn=me+Ee+Tt,xt=me+ke+Tt;Je(Dt,F,dn,xt)}}}function Xe(ie,me,de){l.push(ie),l.push(me),l.push(de)}function Zt(ie,me,de){ft(ie),ft(me),ft(de);let ke=s.length/3,Ee=y.generateTopUV(i,s,ke-3,ke-2,ke-1);Mt(Ee[0]),Mt(Ee[1]),Mt(Ee[2])}function Je(ie,me,de,ke){ft(ie),ft(me),ft(ke),ft(me),ft(de),ft(ke);let Ee=s.length/3,ot=y.generateSideWallUV(i,s,Ee-6,Ee-3,Ee-2,Ee-1);Mt(ot[0]),Mt(ot[1]),Mt(ot[3]),Mt(ot[1]),Mt(ot[2]),Mt(ot[3])}function ft(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function Mt(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Av(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new uu[s.type]().fromJSON(s)),new n(i,e.options)}},Tv={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],d=e[s*3+1];return[new ve(r,a),new ve(o,l),new ve(c,d)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],d=e[i*3+1],h=e[i*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new ve(a,1-l),new ve(c,1-h),new ve(u,1-g),new ve(v,1-m)]:[new ve(o,1-l),new ve(d,1-h),new ve(f,1-g),new ve(p,1-m)]}};function Av(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Vi=class n extends Fo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Pa=class n extends Fo{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},an=class n extends pn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,h=e/o,u=t/l,f=[],g=[],v=[],p=[];for(let m=0;m<d;m++){let y=m*u-a;for(let M=0;M<c;M++){let _=M*h-r;g.push(_,-y,0),v.push(0,0,1),p.push(M/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let M=y+c*m,_=y+c*(m+1),T=y+1+c*(m+1),w=y+1+c*m;f.push(M,_,w),f.push(_,T,w)}this.setIndex(f),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(v,3)),this.setAttribute("uv",new St(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var gn=class n extends pn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,d=[],h=new I,u=new I,f=[],g=[],v=[],p=[];for(let m=0;m<=i;m++){let y=[],M=m/i,_=a+M*o,T=e*Math.cos(_),w=Math.sqrt(e*e-T*T),x=0;m===0&&a===0?x=.5/t:m===i&&l===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){let L=E/t,R=s+L*r;h.x=-w*Math.cos(R),h.y=T,h.z=w*Math.sin(R),g.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),p.push(L+x,1-M),y.push(c++)}d.push(y)}for(let m=0;m<i;m++)for(let y=0;y<t;y++){let M=d[m][y+1],_=d[m][y],T=d[m+1][y],w=d[m+1][y+1];(m!==0||a>0)&&f.push(M,_,w),(m!==i-1||l<Math.PI)&&f.push(_,T,w)}this.setIndex(f),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(v,3)),this.setAttribute("uv",new St(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ti=class n extends pn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],d=[],h=[],u=new I,f=new I,g=new I;for(let v=0;v<=i;v++){let p=a+v/i*o;for(let m=0;m<=s;m++){let y=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(y),f.y=(e+t*Math.cos(p))*Math.sin(y),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),g.subVectors(f,u).normalize(),d.push(g.x,g.y,g.z),h.push(m/s),h.push(v/i)}}for(let v=1;v<=i;v++)for(let p=1;p<=s;p++){let m=(s+1)*v+p-1,y=(s+1)*(v-1)+p-1,M=(s+1)*(v-1)+p,_=(s+1)*v+p;l.push(m,y,_),l.push(y,M,_)}this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(d,3)),this.setAttribute("uv",new St(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Xo=class n extends pn{constructor(e=1,t=.4,i=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:s,p:r,q:a},i=Math.floor(i),s=Math.floor(s);let o=[],l=[],c=[],d=[],h=new I,u=new I,f=new I,g=new I,v=new I,p=new I,m=new I;for(let M=0;M<=i;++M){let _=M/i*r*Math.PI*2;y(_,r,a,e,f),y(_+.01,r,a,e,g),p.subVectors(g,f),m.addVectors(g,f),v.crossVectors(p,m),m.crossVectors(v,p),v.normalize(),m.normalize();for(let T=0;T<=s;++T){let w=T/s*Math.PI*2,x=-t*Math.cos(w),E=t*Math.sin(w);h.x=f.x+(x*m.x+E*v.x),h.y=f.y+(x*m.y+E*v.y),h.z=f.z+(x*m.z+E*v.z),l.push(h.x,h.y,h.z),u.subVectors(h,f).normalize(),c.push(u.x,u.y,u.z),d.push(M/i),d.push(T/s)}}for(let M=1;M<=i;M++)for(let _=1;_<=s;_++){let T=(s+1)*(M-1)+(_-1),w=(s+1)*M+(_-1),x=(s+1)*M+_,E=(s+1)*(M-1)+_;o.push(T,w,E),o.push(w,x,E)}this.setIndex(o),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(d,2));function y(M,_,T,w,x){let E=Math.cos(M),L=Math.sin(M),R=T/_*M,k=Math.cos(R);x.x=w*(2+k)*.5*E,x.y=w*(2+k)*L*.5,x.z=w*Math.sin(R)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}};function Hr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(o0(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(o0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Hn(n){let e={};for(let t=0;t<n.length;t++){let i=Hr(n[t]);for(let s in i)e[s]=i[s]}return e}function o0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Rv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ju(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var Hd={clone:Hr,merge:Hn},Cv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Iv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ti=class extends ws{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cv,this.fragmentShader=Iv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hr(e.uniforms),this.uniformsGroups=Rv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new tt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ve().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Jt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new st().fromArray(s.value);break;case"m4":this.uniforms[i].value=new It().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},zc=class extends Ti{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},it=class extends ws{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zd,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yn=class extends it{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ir('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ir('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Hc=class extends ws{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=z0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Gc=class extends ws{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ga(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function fc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var tr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Vc=class extends tr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cu,endingEnd:cu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case du:r=e,o=2*t-i;break;case hu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case du:a=e,l=2*i-t;break;case hu:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),v=g*g,p=v*g,m=-u*p+2*u*v-u*g,y=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*g+1,M=(-1-f)*p+(1.5+f)*v+.5*g,_=f*p-f*v;for(let T=0;T!==o;++T)r[T]=m*a[d+T]+y*a[c+T]+M*a[l+T]+_*a[h+T];return r}},Wc=class extends tr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(i-t)/(s-t),h=1-d;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*d;return r}},$c=class extends tr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Xc=class extends tr{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this.inTangents,h=this.outTangents;if(!d||!h){let g=(i-t)/(s-t),v=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*v+a[l+p]*g;return r}let u=o*2,f=e-1;for(let g=0;g!==o;++g){let v=a[c+g],p=a[l+g],m=f*u+g*2,y=h[m],M=h[m+1],_=e*u+g*2,T=d[_],w=d[_+1],x=Lv(i,t,y,T,s);r[g]=am(x,v,M,w,p)}return r}};function am(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Pv(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Lv(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=am(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Pv(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var vi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ga(t,this.TimeBufferType),this.values=ga(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ga(e.times,Array),values:ga(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),fc(e.settings)&&(i.settings={inTangents:ga(e.settings.inTangents,Array),outTangents:ga(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new $c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Xc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case So:t=this.InterpolantFactoryMethodDiscrete;break;case Tc:t=this.InterpolantFactoryMethodLinear;break;case gc:t=this.InterpolantFactoryMethodSmooth;break;case lu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ye("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return So;case this.InterpolantFactoryMethodLinear:return Tc;case this.InterpolantFactoryMethodSmooth:return gc;case this.InterpolantFactoryMethodBezier:return lu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;fc(this.settings)&&(l0(this.settings.inTangents,e),l0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;fc(this.settings)&&(c0(this.settings.inTangents,e),c0(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){et("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){et("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Mx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){et("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===gc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,u=h-i,f=h+i;for(let g=0;g!==i;++g){let v=t[h+g];if(v!==t[u+g]||v!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let f=0;f!==i;++f)t[u+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,fc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function l0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function c0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}vi.prototype.ValueTypeName="";vi.prototype.TimeBufferType=Float32Array;vi.prototype.ValueBufferType=Float32Array;vi.prototype.DefaultInterpolation=Tc;var nr=class extends vi{constructor(e,t,i){super(e,t,i)}};nr.prototype.ValueTypeName="bool";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=So;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var qc=class extends vi{constructor(e,t,i,s){super(e,t,i,s)}};qc.prototype.ValueTypeName="color";var Yc=class extends vi{constructor(e,t,i,s){super(e,t,i,s)}};Yc.prototype.ValueTypeName="number";var Zc=class extends tr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let d=c+o;c!==d;c+=4)Qn.slerpFlat(r,0,a,c-o,a,c,l);return r}},qo=class extends vi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Zc(this.times,this.values,this.getValueSize(),e)}};qo.prototype.ValueTypeName="quaternion";qo.prototype.InterpolantFactoryMethodSmooth=void 0;var ir=class extends vi{constructor(e,t,i){super(e,t,i)}};ir.prototype.ValueTypeName="string";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=So;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Kc=class extends vi{constructor(e,t,i,s){super(e,t,i,s)}};Kc.prototype.ValueTypeName="vector";var Jc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){let h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},om=new Jc,jc=class{constructor(e){this.manager=e!==void 0?e:om,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};jc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dr=class extends vn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ps=class extends Dr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ou=new It,d0=new I,h0=new I,La=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qs,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;d0.setFromMatrixPosition(e.matrixWorld),t.position.copy(d0),h0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(h0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){ou.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ou,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ma||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ou)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pc=new I,mc=new Qn,ns=new I,Yo=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pc,mc,ns),ns.x===1&&ns.y===1&&ns.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pc,mc,ns.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(pc,mc,ns),ns.x===1&&ns.y===1&&ns.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pc,mc,ns.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ks=new I,u0=new ve,f0=new ve,cn=class extends Yo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_o*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pr*2*Math.atan(Math.tan(_o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z),Ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z)}getViewSize(e,t){return this.getViewBounds(e,u0,f0),t.subVectors(f0,u0)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_o*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gu=class extends La{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Pr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Zo=class extends Dr{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new gu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},xu=class extends La{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}},kr=class extends Dr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new xu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ko=class extends Yo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vu=class extends La{constructor(){super(new Ko(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ls=class extends Dr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new vu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var xa=-90,va=1,Da=class extends vn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(xa,va,e,t);s.layers=this.layers,this.add(s);let r=new cn(xa,va,e,t);r.layers=this.layers,this.add(r);let a=new cn(xa,va,e,t);a.layers=this.layers,this.add(a);let o=new cn(xa,va,e,t);o.layers=this.layers,this.add(o);let l=new cn(xa,va,e,t);l.layers=this.layers,this.add(l);let c=new cn(xa,va,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===wi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ma)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Qc=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ju="\\[\\]\\.:\\/",Dv=new RegExp("["+ju+"]","g"),Qu="[^"+ju+"]",kv="[^"+ju.replace("\\.","")+"]",Nv=/((?:WC+[\/:])*)/.source.replace("WC",Qu),Uv=/(WCOD+)?/.source.replace("WCOD",kv),Fv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qu),Ov=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qu),Bv=new RegExp("^"+Nv+Uv+Fv+Ov+"$"),zv=["material","materials","bones","map"],_u=class{constructor(e,t,i){let s=i||Kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Kt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Dv,"")}static parseTrackName(e){let t=Bv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);zv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;et("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kt.Composite=_u;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uE=new Float32Array(1);var p0=new It,Jo=class{constructor(e,t,i=0,s=1/0){this.ray=new Ta(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Ea,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):et("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return p0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(p0),this}intersectObject(e,t=!0,i=[]){return yu(e,this,i,t),i.sort(m0),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)yu(e[s],this,i,t);return i.sort(m0),i}};function m0(n,e){return n.distance-e.distance}function yu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)yu(r[a],e,t,!0)}}var Mu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function ef(n,e,t,i){let s=Hv(i);switch(t){case zu:return n*e;case ad:return n*e/s.components*s.byteLength;case od:return n*e/s.components*s.byteLength;case rr:return n*e*2/s.components*s.byteLength;case ld:return n*e*2/s.components*s.byteLength;case Hu:return n*e*3/s.components*s.byteLength;case Xi:return n*e*4/s.components*s.byteLength;case cd:return n*e*4/s.components*s.byteLength;case el:case tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case nl:case il:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hd:case fd:return Math.max(n,16)*Math.max(e,8)/4;case dd:case ud:return Math.max(n,8)*Math.max(e,8)/2;case pd:case md:case xd:case vd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case gd:case sl:case _d:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Md:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case bd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Sd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ed:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case wd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Td:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ad:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Rd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Cd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Id:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Pd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ld:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Dd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case kd:case Nd:case Ud:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Fd:case Od:return Math.ceil(n/4)*Math.ceil(e/4)*8;case rl:case Bd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hv(n){switch(n){case ii:case Uu:return{byteLength:1,components:1};case Fa:case Fu:case $i:return{byteLength:2,components:1};case sd:case rd:return{byteLength:2,components:4};case Wi:case id:case Ai:return{byteLength:4,components:1};case Ou:case Bu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Cm(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Yv(n){let e=new WeakMap;function t(o,l){let c=o.array,d=o.usage,h=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,d),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let d=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,d);else{h.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<h.length;f++){let g=h[u],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,h[u]=v)}h.length=u+1;for(let f=0,g=h.length;f<g;f++){let v=h[f];n.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Zv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kv=`#ifdef USE_ALPHAHASH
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
#endif`,Jv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t_=`#ifdef USE_AOMAP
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
#endif`,n_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i_=`#ifdef USE_BATCHING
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
#endif`,s_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,r_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,l_=`#ifdef USE_IRIDESCENCE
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
#endif`,c_=`#ifdef USE_BUMPMAP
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
#endif`,d_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,h_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,m_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,g_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,x_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,v_=`#define PI 3.141592653589793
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
} // validated`,__=`vec3 transformedNormal = objectNormal;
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
#endif`,y_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E_="gl_FragColor = linearToOutputTexel( gl_FragColor );",w_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T_=`#ifdef USE_ENVMAP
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
#endif`,A_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,R_=`#ifdef USE_ENVMAP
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
#endif`,C_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I_=`#ifdef USE_ENVMAP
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
#endif`,P_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N_=`#ifdef USE_GRADIENTMAP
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
}`,U_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,F_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,z_=`#ifdef USE_ENVMAP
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
#endif`,H_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$_=`PhysicalMaterial material;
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
#endif`,X_=`uniform sampler2D dfgLUT;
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
}`,q_=`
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
#endif`,Y_=`#if defined( RE_IndirectDiffuse )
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
#endif`,Z_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,J_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s1=`#if defined( USE_POINTS_UV )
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
#endif`,r1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l1=`#if defined( USE_MORPHCOLORS )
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
#endif`,c1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d1=`#ifdef USE_MORPHTARGETS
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
#endif`,h1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,x1=`#ifdef USE_NORMALMAP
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
#endif`,v1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D1=`float getShadowMask() {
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
}`,k1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N1=`#ifdef USE_SKINNING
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
#endif`,U1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F1=`#ifdef USE_SKINNING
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
#endif`,O1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G1=`#ifdef USE_TRANSMISSION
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
#endif`,V1=`#ifdef USE_TRANSMISSION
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
#endif`,W1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Y1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z1=`uniform sampler2D t2D;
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
}`,K1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J1=`uniform float backgroundBlurriness;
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
}`,j1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ey=`#include <common>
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
}`,ty=`#if DEPTH_PACKING == 3200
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
}`,ny=`#define DISTANCE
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
}`,iy=`#define DISTANCE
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
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ry=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ay=`uniform float scale;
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
}`,oy=`uniform vec3 diffuse;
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
}`,ly=`#include <common>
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
}`,cy=`uniform vec3 diffuse;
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
}`,dy=`#define LAMBERT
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
}`,hy=`#define LAMBERT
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
}`,uy=`#define MATCAP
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
}`,fy=`#define MATCAP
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
}`,py=`#define NORMAL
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
}`,my=`#define NORMAL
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
}`,gy=`#define PHONG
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
}`,xy=`#define PHONG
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
}`,vy=`#define STANDARD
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
}`,_y=`#define STANDARD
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
}`,yy=`#define TOON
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
}`,My=`#define TOON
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
}`,by=`uniform float size;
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
}`,Sy=`uniform vec3 diffuse;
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
}`,Ey=`#include <common>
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
}`,wy=`uniform vec3 color;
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
}`,Ty=`uniform float rotation;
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
}`,Ay=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:Zv,alphahash_pars_fragment:Kv,alphamap_fragment:Jv,alphamap_pars_fragment:jv,alphatest_fragment:Qv,alphatest_pars_fragment:e_,aomap_fragment:t_,aomap_pars_fragment:n_,batching_pars_vertex:i_,batching_vertex:s_,begin_vertex:r_,beginnormal_vertex:a_,bsdfs:o_,iridescence_fragment:l_,bumpmap_pars_fragment:c_,clipping_planes_fragment:d_,clipping_planes_pars_fragment:h_,clipping_planes_pars_vertex:u_,clipping_planes_vertex:f_,color_fragment:p_,color_pars_fragment:m_,color_pars_vertex:g_,color_vertex:x_,common:v_,defaultnormal_vertex:__,displacementmap_pars_vertex:y_,displacementmap_vertex:M_,emissivemap_fragment:b_,emissivemap_pars_fragment:S_,colorspace_fragment:E_,colorspace_pars_fragment:w_,envmap_fragment:T_,envmap_common_pars_fragment:A_,envmap_pars_fragment:R_,envmap_pars_vertex:C_,envmap_physical_pars_fragment:z_,envmap_vertex:I_,fog_vertex:P_,fog_pars_vertex:L_,fog_fragment:D_,fog_pars_fragment:k_,gradientmap_pars_fragment:N_,lightmap_pars_fragment:U_,lights_lambert_fragment:F_,lights_lambert_pars_fragment:O_,lights_pars_begin:B_,lights_toon_fragment:H_,lights_toon_pars_fragment:G_,lights_phong_fragment:V_,lights_phong_pars_fragment:W_,lights_physical_fragment:$_,lights_physical_pars_fragment:X_,lights_fragment_begin:q_,lights_fragment_maps:Y_,lights_fragment_end:Z_,lightprobes_pars_fragment:K_,logdepthbuf_fragment:J_,logdepthbuf_pars_fragment:j_,logdepthbuf_pars_vertex:Q_,logdepthbuf_vertex:e1,map_fragment:t1,map_pars_fragment:n1,map_particle_fragment:i1,map_particle_pars_fragment:s1,metalnessmap_fragment:r1,metalnessmap_pars_fragment:a1,morphinstance_vertex:o1,morphcolor_vertex:l1,morphnormal_vertex:c1,morphtarget_pars_vertex:d1,morphtarget_vertex:h1,normal_fragment_begin:u1,normal_fragment_maps:f1,normal_pars_fragment:p1,normal_pars_vertex:m1,normal_vertex:g1,normalmap_pars_fragment:x1,clearcoat_normal_fragment_begin:v1,clearcoat_normal_fragment_maps:_1,clearcoat_pars_fragment:y1,iridescence_pars_fragment:M1,opaque_fragment:b1,packing:S1,premultiplied_alpha_fragment:E1,project_vertex:w1,dithering_fragment:T1,dithering_pars_fragment:A1,roughnessmap_fragment:R1,roughnessmap_pars_fragment:C1,shadowmap_pars_fragment:I1,shadowmap_pars_vertex:P1,shadowmap_vertex:L1,shadowmask_pars_fragment:D1,skinbase_vertex:k1,skinning_pars_vertex:N1,skinning_vertex:U1,skinnormal_vertex:F1,specularmap_fragment:O1,specularmap_pars_fragment:B1,tonemapping_fragment:z1,tonemapping_pars_fragment:H1,transmission_fragment:G1,transmission_pars_fragment:V1,uv_pars_fragment:W1,uv_pars_vertex:$1,uv_vertex:X1,worldpos_vertex:q1,background_vert:Y1,background_frag:Z1,backgroundCube_vert:K1,backgroundCube_frag:J1,cube_vert:j1,cube_frag:Q1,depth_vert:ey,depth_frag:ty,distance_vert:ny,distance_frag:iy,equirect_vert:sy,equirect_frag:ry,linedashed_vert:ay,linedashed_frag:oy,meshbasic_vert:ly,meshbasic_frag:cy,meshlambert_vert:dy,meshlambert_frag:hy,meshmatcap_vert:uy,meshmatcap_frag:fy,meshnormal_vert:py,meshnormal_frag:my,meshphong_vert:gy,meshphong_frag:xy,meshphysical_vert:vy,meshphysical_frag:_y,meshtoon_vert:yy,meshtoon_frag:My,points_vert:by,points_frag:Sy,shadow_vert:Ey,shadow_frag:wy,sprite_vert:Ty,sprite_frag:Ay},Pe={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},as={basic:{uniforms:Hn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Hn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Hn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Hn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Hn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new tt(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Hn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Hn([Pe.points,Pe.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Hn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Hn([Pe.common,Pe.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Hn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Hn([Pe.sprite,Pe.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:Hn([Pe.common,Pe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:Hn([Pe.lights,Pe.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};as.physical={uniforms:Hn([as.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Gd={r:0,b:0,g:0},Ry=new It,Im=new st;Im.set(-1,0,0,0,1,0,0,0,1);function Cy(n,e,t,i,s,r){let a=new tt(0),o=s===!0?0:1,l,c,d=null,h=0,u=null;function f(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let _=y.backgroundBlurriness>0;M=e.get(M,_)}return M}function g(y){let M=!1,_=f(y);_===null?p(a,o):_&&_.isColor&&(p(_,1),M=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(y,M){let _=f(M);_&&_.isCubeTexture?(c===void 0&&(c=new mn(new zn(1,1,1),new Ti({name:"BackgroundCubeMaterial",uniforms:Hr(as.backgroundCube.uniforms),vertexShader:as.backgroundCube.vertexShader,fragmentShader:as.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Im),c.material.toneMapped=Ct.getTransfer(_.colorSpace)!==Ft,(d!==_||h!==_.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,d=_,h=_.version,u=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new mn(new an(2,2),new Ti({name:"BackgroundMaterial",uniforms:Hr(as.background.uniforms),vertexShader:as.background.vertexShader,fragmentShader:as.background.fragmentShader,side:sr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ct.getTransfer(_.colorSpace)!==Ft,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||h!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,d=_,h=_.version,u=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,M){y.getRGB(Gd,Ju(n)),t.buffers.color.setClear(Gd.r,Gd.g,Gd.b,M,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),o=M,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(a,o)},render:g,addToRenderList:v,dispose:m}}function Iy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(k,B,V,D,W){let Z=!1,$=h(k,D,V,B);r!==$&&(r=$,c(r.object)),Z=f(k,D,V,W),Z&&g(k,D,V,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,_(k,B,V,D),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(k){return n.bindVertexArray(k)}function d(k){return n.deleteVertexArray(k)}function h(k,B,V,D){let W=D.wireframe===!0,Z=i[B.id];Z===void 0&&(Z={},i[B.id]=Z);let $=k.isInstancedMesh===!0?k.id:0,re=Z[$];re===void 0&&(re={},Z[$]=re);let Y=re[V.id];Y===void 0&&(Y={},re[V.id]=Y);let ne=Y[W];return ne===void 0&&(ne=u(l()),Y[W]=ne),ne}function u(k){let B=[],V=[],D=[];for(let W=0;W<t;W++)B[W]=0,V[W]=0,D[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:V,attributeDivisors:D,object:k,attributes:{},index:null}}function f(k,B,V,D){let W=r.attributes,Z=B.attributes,$=0,re=V.getAttributes();for(let Y in re)if(re[Y].location>=0){let se=W[Y],Ne=Z[Y];if(Ne===void 0&&(Y==="instanceMatrix"&&k.instanceMatrix&&(Ne=k.instanceMatrix),Y==="instanceColor"&&k.instanceColor&&(Ne=k.instanceColor)),se===void 0||se.attribute!==Ne||Ne&&se.data!==Ne.data)return!0;$++}return r.attributesNum!==$||r.index!==D}function g(k,B,V,D){let W={},Z=B.attributes,$=0,re=V.getAttributes();for(let Y in re)if(re[Y].location>=0){let se=Z[Y];se===void 0&&(Y==="instanceMatrix"&&k.instanceMatrix&&(se=k.instanceMatrix),Y==="instanceColor"&&k.instanceColor&&(se=k.instanceColor));let Ne={};Ne.attribute=se,se&&se.data&&(Ne.data=se.data),W[Y]=Ne,$++}r.attributes=W,r.attributesNum=$,r.index=D}function v(){let k=r.newAttributes;for(let B=0,V=k.length;B<V;B++)k[B]=0}function p(k){m(k,0)}function m(k,B){let V=r.newAttributes,D=r.enabledAttributes,W=r.attributeDivisors;V[k]=1,D[k]===0&&(n.enableVertexAttribArray(k),D[k]=1),W[k]!==B&&(n.vertexAttribDivisor(k,B),W[k]=B)}function y(){let k=r.newAttributes,B=r.enabledAttributes;for(let V=0,D=B.length;V<D;V++)B[V]!==k[V]&&(n.disableVertexAttribArray(V),B[V]=0)}function M(k,B,V,D,W,Z,$){$===!0?n.vertexAttribIPointer(k,B,V,W,Z):n.vertexAttribPointer(k,B,V,D,W,Z)}function _(k,B,V,D){v();let W=D.attributes,Z=V.getAttributes(),$=B.defaultAttributeValues;for(let re in Z){let Y=Z[re];if(Y.location>=0){let ne=W[re];if(ne===void 0&&(re==="instanceMatrix"&&k.instanceMatrix&&(ne=k.instanceMatrix),re==="instanceColor"&&k.instanceColor&&(ne=k.instanceColor)),ne!==void 0){let se=ne.normalized,Ne=ne.itemSize,Ze=e.get(ne);if(Ze===void 0)continue;let J=Ze.buffer,Re=Ze.type,Ue=Ze.bytesPerElement,$e=Re===n.INT||Re===n.UNSIGNED_INT||ne.gpuType===id;if(ne.isInterleavedBufferAttribute){let Ce=ne.data,Xe=Ce.isInterleavedBuffer===!0?Ce.stride:Ce.itemSize,Zt=ne.offset;if(Ce.isInstancedInterleavedBuffer||Ce.isInstancedBufferAttribute){for(let Je=0;Je<Y.locationSize;Je++)m(Y.location+Je,Ce.meshPerAttribute);k.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let Je=0;Je<Y.locationSize;Je++)p(Y.location+Je);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Je=0;Je<Y.locationSize;Je++)M(Y.location+Je,Ne/Y.locationSize,Re,se,Xe*Ue,(Zt+Ne/Y.locationSize*Je)*Ue,$e)}else{if(ne.isInstancedBufferAttribute){for(let Ce=0;Ce<Y.locationSize;Ce++)m(Y.location+Ce,ne.meshPerAttribute);k.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Ce=0;Ce<Y.locationSize;Ce++)p(Y.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Ce=0;Ce<Y.locationSize;Ce++)M(Y.location+Ce,Ne/Y.locationSize,Re,se,Ne*Ue,Ne/Y.locationSize*Ce*Ue,$e)}}else if($!==void 0){let se=$[re];if(se!==void 0)switch(se.length){case 2:n.vertexAttrib2fv(Y.location,se);break;case 3:n.vertexAttrib3fv(Y.location,se);break;case 4:n.vertexAttrib4fv(Y.location,se);break;default:n.vertexAttrib1fv(Y.location,se)}}}}y()}function T(){L();for(let k in i){let B=i[k];for(let V in B){let D=B[V];for(let W in D){let Z=D[W];for(let $ in Z)d(Z[$].object),delete Z[$];delete D[W]}}delete i[k]}}function w(k){if(i[k.id]===void 0)return;let B=i[k.id];for(let V in B){let D=B[V];for(let W in D){let Z=D[W];for(let $ in Z)d(Z[$].object),delete Z[$];delete D[W]}}delete i[k.id]}function x(k){for(let B in i){let V=i[B];for(let D in V){let W=V[D];if(W[k.id]===void 0)continue;let Z=W[k.id];for(let $ in Z)d(Z[$].object),delete Z[$];delete W[k.id]}}}function E(k){for(let B in i){let V=i[B],D=k.isInstancedMesh===!0?k.id:0,W=V[D];if(W!==void 0){for(let Z in W){let $=W[Z];for(let re in $)d($[re].object),delete $[re];delete W[Z]}delete V[D],Object.keys(V).length===0&&delete i[B]}}}function L(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function Py(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),t.update(c,i,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let u=0;for(let f=0;f<d;f++)u+=c[f];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ly(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Xi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===$i&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ii&&x!==Ai&&!E&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(Ye("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,maxSamples:T,samples:w}}function Dy(n){let e=this,t=null,i=0,s=!1,r=!1,a=new mi,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||i!==0||s;return s=u,i=h.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,f){let g=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!s||g===null||g.length===0||r&&!p)r?d(null):c();else{let y=r?0:i,M=y*4,_=m.clippingState||null;l.value=_,_=d(g,u,M,f);for(let T=0;T!==M;++T)_[T]=t[T];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(h,u,f,g){let v=h!==null?h.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let m=f+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,_=f;M!==v;++M,_+=4)a.copy(h[M]).applyMatrix4(y,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var cl=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Do(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zn(5,5,5),r=new Ti({name:"CubemapFromEquirect",uniforms:Hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:Ur});r.uniforms.tEquirect.value=t;let a=new mn(s,r),o=t.minFilter;return t.minFilter===Ds&&(t.minFilter=$n),new Da(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},lm=256,ky=3,Ny=20,Pm=256,Lm=16,Uy=3,Fy=new I,Oy=new tt,Ba=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Da(1,10,null),this._boxMesh=new mn(new zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Fy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Oy));let p=new Da(i,s,d);return p.position.copy(o),p.update(l,e),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,e.background=v,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(lm,Yu(e))}_fromTexture(e,t){e.mapping===Or||e.mapping===Ua?this._setSize(e.image.length===0?lm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=cm(e,!1,!1),i=Math.log2(e)-ky;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=cm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Or||e.mapping===Ua?(this._cubemapMaterial===null&&(this._cubemapMaterial=hm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=By(),this._integrationMaterial=zy());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Lm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Uy)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Pm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Hy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function cm(n,e,t){return new cl(n,{minFilter:Ds,generateMipmaps:e,type:$i,colorSpace:Eo,depthBuffer:t})}function dl(n,e,t){return new Ti({name:n,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:Ln,blending:Ur,depthTest:!1,depthWrite:!1})}function By(){return dl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pm}u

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
	`)}function zy(){return dl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lm}},`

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
	`)}function Hy(){return dl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ny}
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
	`)}function dm(){return dl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hm(){return dl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Gy(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===ed||f===td)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let v=new cl(g.height);return v.fromEquirectangularTexture(n,u),e.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===ed||f===td,v=f===Or||f===Ua;if(g||v){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Ba(n)),p=g?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return g&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new Ba(n)),p=g?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",d),p.texture):null}}}return u}function o(u,f){return f===ed?u.mapping=Or:f===td&&(u.mapping=Ua),u}function l(u){let f=0,g=6;for(let v=0;v<g;v++)u[v]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(u){let f=u.target;f.removeEventListener("dispose",d);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Vy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ir("WebGLRenderer: "+i+" extension not supported."),s}}}function Wy(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function d(g){let v=g.attributes;for(let p in v)e.update(v[p],n.ARRAY_BUFFER)}function h(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let y=v!==null?v.array.length:p.array.length/3-1,M=p.count>=65535?Io:Co,_=new M(Math.ceil(y/3)*6,1),T=_.array;if(v!==null){let x=v.array;m=v.version;for(let E=0,L=0;E<y;E+=3){let R=x[E+0],k=x[E+1],B=x[E+2];T[L++]=R,T[L++]=k,T[L++]=k,T[L++]=B,T[L++]=B,T[L++]=R}}else{m=p.version;for(let x=0,E=0;x<y;x+=3){let L=x+0,R=x+1,k=x+2;T[E++]=L,T[E++]=R,T[E++]=R,T[E++]=k,T[E++]=k,T[E++]=L}}_.version=m;let w=r.get(g);w&&e.remove(w),r.set(g,_)}function u(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&h(g)}else h(g);return r.get(g)}function f(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:d,getWireframeAttribute:u,dispose:f}}function $y(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,u){n.drawElements(i,u,r,h*a),t.update(u,i,1)}function c(h,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,h*a,f),t.update(u,i,f))}function d(h,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,h,0,f);let v=0;for(let p=0;p<f;p++)v+=u[p];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Xy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:et("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function qy(n,e,t){let i=new WeakMap,s=new Jt;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0,u=i.get(o);if(u===void 0||u.count!==h){let L=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let _=o.attributes.position.count*M,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*T*4*h),x=new Ao(w,_,T,h);x.type=Ai,x.needsUpdate=!0;let E=M*4;for(let R=0;R<h;R++){let k=p[R],B=m[R],V=y[R],D=_*T*4*R;for(let W=0;W<k.count;W++){let Z=W*E;f===!0&&(s.fromBufferAttribute(k,W),w[D+Z+0]=s.x,w[D+Z+1]=s.y,w[D+Z+2]=s.z,w[D+Z+3]=0),g===!0&&(s.fromBufferAttribute(B,W),w[D+Z+4]=s.x,w[D+Z+5]=s.y,w[D+Z+6]=s.z,w[D+Z+7]=0),v===!0&&(s.fromBufferAttribute(V,W),w[D+Z+8]=s.x,w[D+Z+9]=s.y,w[D+Z+10]=s.z,w[D+Z+11]=V.itemSize===4?s.w:1)}}u={count:h,texture:x,size:new ve(_,T)},i.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Yy(n,e,t,i,s){let r=new WeakMap;function a(c){let d=s.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==d&&(e.update(u),r.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return u}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var Zy={[Cu]:"LINEAR_TONE_MAPPING",[Iu]:"REINHARD_TONE_MAPPING",[Pu]:"CINEON_TONE_MAPPING",[jo]:"ACES_FILMIC_TONE_MAPPING",[Du]:"AGX_TONE_MAPPING",[ku]:"NEUTRAL_TONE_MAPPING",[Lu]:"CUSTOM_TONE_MAPPING"};function Ky(n,e,t,i,s,r){let a=new Pn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new pn;d.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new St([0,2,0,0,2,0],2));let h=new zc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new mn(d,h),f=new Ko(-1,1,1,-1,0,1),g=null,v=null,p=!1,m,y=null,M=[],_=!1;this.setSize=function(T,w){a.setSize(T,w),o!==null&&o.setSize(T,w),l!==null&&l.setSize(T,w);for(let x=0;x<M.length;x++){let E=M[x];E.setSize&&E.setSize(T,w)}},this.setEffects=function(T){M=T,_=M.length>0&&M[0].isRenderPass===!0;let w=a.width,x=a.height;M.length>0&&o===null&&(o=new Pn(w,x,{type:$i,depthBuffer:!1,stencilBuffer:!1}),l=new Pn(w,x,{type:$i,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&M.some(L=>L.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new As(w,x),r===!0&&(c.format=ks,c.type=Br)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let L=0;L<M.length;L++){let R=M[L];R.setSize&&R.setSize(w,x),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,w){if(p||T.toneMapping===ni&&M.length===0)return!1;if(y=w,w!==null){let x=w.width,E=w.height;(a.width!==x||a.height!==E)&&this.setSize(x,E)}return _===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=ni,!0},this.hasRenderPass=function(){return _},this.end=function(T,w){T.toneMapping=m,p=!0;let x=a,E=o;for(let L=0;L<M.length;L++){let R=M[L];R.enabled!==!1&&(R.render(T,E,x,w),R.needsSwap!==!1&&(x=E,E=E===o?l:o))}if(g!==T.outputColorSpace||v!==T.toneMapping){g=T.outputColorSpace,v=T.toneMapping,h.defines={},Ct.getTransfer(g)===Ft&&(h.defines.SRGB_TRANSFER="");let L=Zy[v];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(y),T.render(u,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),h.dispose()}}var Dm=new Xn,km=new As(1,1),Nm=new No(1),Um=new Ao,Fm=new Cc,Om=new Do,um=[],fm=[],pm=new Float32Array(16),mm=new Float32Array(9),gm=new Float32Array(4);function za(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=um[s];if(r===void 0&&(r=new Float32Array(s),um[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function _n(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function yn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function $d(n,e){let t=fm[e];t===void 0&&(t=new Int32Array(e),fm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Jy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function jy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;n.uniform2fv(this.addr,e),yn(t,e)}}function Qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;n.uniform3fv(this.addr,e),yn(t,e)}}function eM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;n.uniform4fv(this.addr,e),yn(t,e)}}function tM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(_n(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),yn(t,e)}else{if(_n(t,i))return;gm.set(i),n.uniformMatrix2fv(this.addr,!1,gm),yn(t,i)}}function nM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(_n(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),yn(t,e)}else{if(_n(t,i))return;mm.set(i),n.uniformMatrix3fv(this.addr,!1,mm),yn(t,i)}}function iM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(_n(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),yn(t,e)}else{if(_n(t,i))return;pm.set(i),n.uniformMatrix4fv(this.addr,!1,pm),yn(t,i)}}function sM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function rM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;n.uniform2iv(this.addr,e),yn(t,e)}}function aM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;n.uniform3iv(this.addr,e),yn(t,e)}}function oM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;n.uniform4iv(this.addr,e),yn(t,e)}}function lM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function cM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;n.uniform2uiv(this.addr,e),yn(t,e)}}function dM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;n.uniform3uiv(this.addr,e),yn(t,e)}}function hM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;n.uniform4uiv(this.addr,e),yn(t,e)}}function Xd(n){return n.version===0&&(n.compareFunction=Wu,n.needsUpdate=!0),n}function uM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Xd(km):r=Dm,t.setTexture2D(e||r,s)}function fM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Fm,s)}function pM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Xd(Nm):r=Om,t.setTextureCube(e||r,s)}function mM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Um,s)}function gM(n){switch(n){case 5126:return Jy;case 35664:return jy;case 35665:return Qy;case 35666:return eM;case 35674:return tM;case 35675:return nM;case 35676:return iM;case 5124:case 35670:return sM;case 35667:case 35671:return rM;case 35668:case 35672:return aM;case 35669:case 35673:return oM;case 5125:return lM;case 36294:return cM;case 36295:return dM;case 36296:return hM;case 35678:case 36198:case 36298:case 36306:case 35682:return uM;case 35679:case 36299:case 36307:return fM;case 35680:case 36300:case 36308:case 36293:return pM;case 36289:case 36303:case 36311:case 36292:return mM}}function xM(n,e){n.uniform1fv(this.addr,e)}function vM(n,e){let t=za(e,this.size,2);n.uniform2fv(this.addr,t)}function _M(n,e){let t=za(e,this.size,3);n.uniform3fv(this.addr,t)}function yM(n,e){let t=za(e,this.size,4);n.uniform4fv(this.addr,t)}function MM(n,e){let t=za(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function bM(n,e){let t=za(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function SM(n,e){let t=za(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function EM(n,e){n.uniform1iv(this.addr,e)}function wM(n,e){n.uniform2iv(this.addr,e)}function TM(n,e){n.uniform3iv(this.addr,e)}function AM(n,e){n.uniform4iv(this.addr,e)}function RM(n,e){n.uniform1uiv(this.addr,e)}function CM(n,e){n.uniform2uiv(this.addr,e)}function IM(n,e){n.uniform3uiv(this.addr,e)}function PM(n,e){n.uniform4uiv(this.addr,e)}function LM(n,e,t){let i=this.cache,s=e.length,r=$d(t,s);_n(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Xd(km):a=Dm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function DM(n,e,t){let i=this.cache,s=e.length,r=$d(t,s);_n(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Fm,r[a])}function kM(n,e,t){let i=this.cache,s=e.length,r=$d(t,s);_n(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Xd(Nm):a=Om;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function NM(n,e,t){let i=this.cache,s=e.length,r=$d(t,s);_n(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Um,r[a])}function UM(n){switch(n){case 5126:return xM;case 35664:return vM;case 35665:return _M;case 35666:return yM;case 35674:return MM;case 35675:return bM;case 35676:return SM;case 5124:case 35670:return EM;case 35667:case 35671:return wM;case 35668:case 35672:return TM;case 35669:case 35673:return AM;case 5125:return RM;case 36294:return CM;case 36295:return IM;case 36296:return PM;case 35678:case 36198:case 36298:case 36306:case 35682:return LM;case 35679:case 36299:case 36307:return DM;case 35680:case 36300:case 36308:case 36293:return kM;case 36289:case 36303:case 36311:case 36292:return NM}}var sf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=gM(t.type)}},rf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=UM(t.type)}},af=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},tf=/(\w+)(\])?(\[|\.)?/g;function xm(n,e){n.seq.push(e),n.map[e.id]=e}function FM(n,e,t){let i=n.name,s=i.length;for(tf.lastIndex=0;;){let r=tf.exec(i),a=tf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){xm(t,c===void 0?new sf(o,n,e):new rf(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new af(o),xm(t,h)),t=h}}}var Oa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);FM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function vm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var OM=37297,BM=0;function zM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var _m=new st;function HM(n){Ct._getMatrix(_m,Ct.workingColorSpace,n);let e=`mat3( ${_m.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(n)){case wo:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ym(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+zM(n.getShaderSource(e),o)}else return r}function GM(n,e){let t=HM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var VM={[Cu]:"Linear",[Iu]:"Reinhard",[Pu]:"Cineon",[jo]:"ACESFilmic",[Du]:"AgX",[ku]:"Neutral",[Lu]:"Custom"};function WM(n,e){let t=VM[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vd=new I;function $M(){Ct.getLuminanceCoefficients(Vd);let n=Vd.x.toFixed(4),e=Vd.y.toFixed(4),t=Vd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function XM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ll).join(`
`)}function qM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function YM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ll(n){return n!==""}function Mm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ZM=/^[ \t]*#include +<([\w\d./]+)>/gm;function of(n){return n.replace(ZM,KM)}function KM(n,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return of(t)}var JM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sm(n){return n.replace(JM,jM)}function jM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Em(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var QM={[Nr]:"SHADOWMAP_TYPE_PCF",[ka]:"SHADOWMAP_TYPE_VSM"};function eb(n){return QM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tb={[Ua]:"ENVMAP_MODE_REFRACTION"};function nb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":tb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ib={[Ru]:"ENVMAP_BLENDING_MULTIPLY",[F0]:"ENVMAP_BLENDING_MIX",[O0]:"ENVMAP_BLENDING_ADD"};function sb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ib[n.combine]||"ENVMAP_BLENDING_NONE"}function rb(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=eb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=nb(t),h=sb(t),u=XM(t),f=qM(r),g=s.createProgram(),v,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ll).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ll).join(`
`),p.length>0&&(p+=`
`)):(v=[Em(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ll).join(`
`),p=[Em(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?dt.tonemapping_pars_fragment:"",t.toneMapping!==ni?WM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,GM("linearToOutputTexel",t.outputColorSpace),$M(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ll).join(`
`)),a=of(a),a=Mm(a,t),a=bm(a,t),o=of(o),o=Mm(o,t),o=bm(o,t),a=Sm(a),o=Sm(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===$u?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+v+a,M=m+p+o,_=vm(s,s.VERTEX_SHADER,y),T=vm(s,s.FRAGMENT_SHADER,M);s.attachShader(g,_),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(R){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(g)||"",B=s.getShaderInfoLog(_)||"",V=s.getShaderInfoLog(T)||"",D=k.trim(),W=B.trim(),Z=V.trim(),$=!0,re=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,_,T);else{let Y=ym(s,_,"vertex"),ne=ym(s,T,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+Y+`
`+ne)}else D!==""?Ye("WebGLProgram: Program Info Log:",D):(W===""||Z==="")&&(re=!1);re&&(R.diagnostics={runnable:$,programLog:D,vertexShader:{log:W,prefix:v},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(_),s.deleteShader(T),x=new Oa(s,g),E=YM(s,g)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,OM)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=BM++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=T,this}var ab=0,lf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new cf(e),t.set(e,i)),i}},cf=class{constructor(e){this.id=ab++,this.code=e,this.usedTimes=0}};function ob(n){return n===rr||n===sl||n===rl}function lb(n,e,t,i,s,r){let a=new Ea,o=new lf,l=new Set,c=[],d=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,E,L,R,k,B){let V=R.fog,D=k.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,$=e.get(x.envMap||W,Z),re=u[x.type],Y=i.precision;x.precision!==null&&(Y=i.getMaxPrecision(x.precision),Y!==x.precision&&Ye("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));let ne=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,se=ne!==void 0?ne.length:0,Ne=0;D.morphAttributes.position!==void 0&&(Ne=1),D.morphAttributes.normal!==void 0&&(Ne=2),D.morphAttributes.color!==void 0&&(Ne=3);let Ze,J,Re,Ue;if(re){let Ie=as[re];Ze=Ie.vertexShader,J=Ie.fragmentShader}else{Ze=x.vertexShader,J=x.fragmentShader;let Ie=o.getVertexShaderStage(x),zt=o.getFragmentShaderStage(x);o.update(x,Ie,zt),Re=Ie.id,Ue=zt.id}let $e=n.getRenderTarget(),Ce=n.state.buffers.depth.getReversed(),Xe=k.isInstancedMesh===!0,Zt=k.isBatchedMesh===!0,Je=!!x.map,ft=!!x.matcap,Mt=!!$,ie=Mt&&$.isPMREMTexture===!0,me=!!x.aoMap,de=!!x.lightMap,ke=!!x.bumpMap&&x.wireframe===!1,Ee=!!x.normalMap,ot=!!x.displacementMap,He=!!x.emissiveMap,bt=!!x.metalnessMap,Tt=!!x.roughnessMap,Dt=x.anisotropy>0,F=x.clearcoat>0,dn=x.diffuseRoughness>0,xt=x.dispersion>0,Vt=x.retroreflectivity>0,ye=x.iridescence>0,rn=x.sheen>0,qe=x.transmission>0,nt=Dt&&!!x.anisotropyMap,A=F&&!!x.clearcoatMap,b=F&&!!x.clearcoatNormalMap,H=F&&!!x.clearcoatRoughnessMap,ae=dn&&!!x.diffuseRoughnessMap,te=ye&&!!x.iridescenceMap,he=ye&&!!x.iridescenceThicknessMap,Me=rn&&!!x.sheenColorMap,j=rn&&!!x.sheenRoughnessMap,Q=!!x.specularMap,ge=!!x.specularColorMap,P=!!x.specularIntensityMap,ee=qe&&!!x.transmissionMap,K=qe&&!!x.thicknessMap,xe=!!x.gradientMap,le=!!x.alphaMap,ue=x.alphaTest>0,Ve=!!x.alphaHash,ct=!!x.extensions,oe=ni;x.toneMapped&&($e===null||$e.isXRRenderTarget===!0)&&(oe=n.toneMapping);let We=ie?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,lt={shaderID:re,shaderType:x.type,shaderName:x.name,vertexShader:Ze,fragmentShader:J,defines:x.defines,customVertexShaderID:Re,customFragmentShaderID:Ue,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:Zt,batchingColor:Zt&&k._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&k.instanceColor!==null,instancingMorph:Xe&&k.morphTexture!==null,outputColorSpace:$e===null?n.outputColorSpace:$e.isXRRenderTarget===!0?$e.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Je,matcap:ft,envMap:Mt,envMapMode:Mt&&$.mapping,envMapPMREM:ie,envMapMaxLod:ie?We.length-1:null,envMapSize:ie?We[0].width:null,aoMap:me,lightMap:de,bumpMap:ke,normalMap:Ee,displacementMap:ot,emissiveMap:He,normalMapObjectSpace:Ee&&x.normalMapType===H0,normalMapTangentSpace:Ee&&x.normalMapType===zd,packedNormalMap:Ee&&x.normalMapType===zd&&ob(x.normalMap.format),metalnessMap:bt,roughnessMap:Tt,anisotropy:Dt,anisotropyMap:nt,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:b,clearcoatRoughnessMap:H,diffuseRoughness:dn,diffuseRoughnessMap:ae,dispersion:xt,retroreflection:Vt,iridescence:ye,iridescenceMap:te,iridescenceThicknessMap:he,sheen:rn,sheenColorMap:Me,sheenRoughnessMap:j,specularMap:Q,specularColorMap:ge,specularIntensityMap:P,transmission:qe,transmissionMap:ee,thicknessMap:K,gradientMap:xe,opaque:x.transparent===!1&&x.blending===Na&&x.alphaToCoverage===!1,alphaMap:le,alphaTest:ue,alphaHash:Ve,combine:x.combine,mapUv:Je&&f(x.map.channel),aoMapUv:me&&f(x.aoMap.channel),lightMapUv:de&&f(x.lightMap.channel),bumpMapUv:ke&&f(x.bumpMap.channel),normalMapUv:Ee&&f(x.normalMap.channel),displacementMapUv:ot&&f(x.displacementMap.channel),emissiveMapUv:He&&f(x.emissiveMap.channel),metalnessMapUv:bt&&f(x.metalnessMap.channel),roughnessMapUv:Tt&&f(x.roughnessMap.channel),anisotropyMapUv:nt&&f(x.anisotropyMap.channel),clearcoatMapUv:A&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(x.sheenRoughnessMap.channel),specularMapUv:Q&&f(x.specularMap.channel),specularColorMapUv:ge&&f(x.specularColorMap.channel),specularIntensityMapUv:P&&f(x.specularIntensityMap.channel),transmissionMapUv:ee&&f(x.transmissionMap.channel),thicknessMapUv:K&&f(x.thicknessMap.channel),alphaMapUv:le&&f(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ee||Dt),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!D.attributes.uv&&(Je||le),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&Ee===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Ce,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Ne,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:B.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:Je&&x.map.isVideoTexture===!0&&Ct.getTransfer(x.map.colorSpace)===Ft,decodeVideoTextureEmissive:He&&x.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(x.emissiveMap.colorSpace)===Ft,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Zn,flipSided:x.side===Ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ct&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&x.extensions.multiDraw===!0||Zt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function v(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)E.push(L),E.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(p(E,x),m(E,x),E.push(n.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function p(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function m(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let E=u[x.type],L;if(E){let R=as[E];L=Hd.clone(R.uniforms)}else L=x.uniforms;return L}function M(x,E){let L=d.get(E);return L!==void 0?++L.usedTimes:(L=new rb(n,E,x,s),c.push(L),d.set(E,L)),L}function _(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),d.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:y,acquireProgram:M,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:w}}function cb(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function db(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function wm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Tm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,v,p,m){let y=n[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:m},n[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=g,y.materialVariant=a(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=p,y.group=m),e++,y}function l(u,f,g,v,p,m,y){y.reversedDepth===!0&&(p=-p);let M=o(u,f,g,v,p,m);g.transmission>0?i.push(M):g.transparent===!0?s.push(M):t.push(M)}function c(u,f,g,v,p,m){let y=o(u,f,g,v,p,m);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function d(u,f){t.length>1&&t.sort(u||db),i.length>1&&i.sort(f||wm),s.length>1&&s.sort(f||wm)}function h(){for(let u=e,f=n.length;u<f;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:d}}function hb(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Tm,n.set(i,[a])):s>=r.length?(a=new Tm,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function ub(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new tt};break;case"SpotLight":t={position:new I,direction:new I,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function fb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var pb=0;function mb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function gb(n){let e=new ub,t=fb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let s=new I,r=new It,a=new It;function o(c){let d=0,h=0,u=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,y=0,M=0,_=0,T=0,w=0,x=0,E=0,L=0,R=0;c.sort(mb);for(let B=0,V=c.length;B<V;B++){let D=c[B],W=D.color,Z=D.intensity,$=D.distance,re=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===rr?re=D.shadow.map.texture:re=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)d+=W.r*Z,h+=W.g*Z,u+=W.b*Z;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(D.sh.coefficients[Y],Z);R++}else if(D.isSunLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ne=D.shadow,se=t.get(D);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),i.sunShadow[g]=se,i.sunShadowMap[g]=re;let Ne=ne.getViewportCount();for(let Ze=0;Ze<Ne;Ze++)i.sunShadowMatrix[v+Ze]=ne.getMatrix(Ze),i.sunShadowCascade[v+Ze]=ne._cascadeData[Ze];v+=Ne,g++}i.sun[f]=Y,f++}else if(D.isDirectionalLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ne=D.shadow,se=t.get(D);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,i.directionalShadow[p]=se,i.directionalShadowMap[p]=re,i.directionalShadowMatrix[p]=D.shadow.matrix,T++}i.directional[p]=Y,p++}else if(D.isSpotLight){let Y=e.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(W).multiplyScalar(Z),Y.distance=$,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,i.spot[y]=Y;let ne=D.shadow;if(D.map&&(i.spotLightMap[E]=D.map,E++,ne.updateMatrices(D),D.castShadow&&L++),i.spotLightMatrix[y]=ne.matrix,D.castShadow){let se=t.get(D);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,i.spotShadow[y]=se,i.spotShadowMap[y]=re,x++}y++}else if(D.isRectAreaLight){let Y=e.get(D);Y.color.copy(W).multiplyScalar(Z),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),i.rectArea[M]=Y,M++}else if(D.isPointLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let ne=D.shadow,se=t.get(D);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,se.shadowCameraNear=ne.camera.near,se.shadowCameraFar=ne.camera.far,i.pointShadow[m]=se,i.pointShadowMap[m]=re,i.pointShadowMatrix[m]=D.shadow.matrix,w++}i.point[m]=Y,m++}else if(D.isHemisphereLight){let Y=e.get(D);Y.skyColor.copy(D.color).multiplyScalar(Z),Y.groundColor.copy(D.groundColor).multiplyScalar(Z),i.hemi[_]=Y,_++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;let k=i.hash;(k.sunLength!==f||k.directionalLength!==p||k.pointLength!==m||k.spotLength!==y||k.rectAreaLength!==M||k.hemiLength!==_||k.numSunShadows!==g||k.numDirectionalShadows!==T||k.numPointShadows!==w||k.numSpotShadows!==x||k.numSpotMaps!==E||k.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=p,i.spot.length=y,i.rectArea.length=M,i.point.length=m,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-L,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=R,k.sunLength=f,k.directionalLength=p,k.pointLength=m,k.spotLength=y,k.rectAreaLength=M,k.hemiLength=_,k.numSunShadows=g,k.numDirectionalShadows=T,k.numPointShadows=w,k.numSpotShadows=x,k.numSpotMaps=E,k.numLightProbes=R,i.version=pb++)}function l(c,d){let h=0,u=0,f=0,g=0,v=0,p=0,m=d.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let _=c[y];if(_.isSunLight){let T=i.sun[h];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(m),h++}else if(_.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(_.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(_.isRectAreaLight){let T=i.rectArea[v];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let T=i.hemi[p];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function Am(n){let e=new gb(n),t=[],i=[],s=[];function r(h){d.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){e.setupView(t,h)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function xb(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Am(n),e.set(s,[o])):r>=a.length?(o=new Am(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var vb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_b=`uniform sampler2D shadow_pass;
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
}`,yb=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Mb=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Rm=new It,ol=new I,nf=new I;function bb(n,e,t){let i=new Qs,s=new ve,r=new ve,a=new Jt,o=new Hc,l=new Gc,c={},d=t.maxTextureSize,h={[sr]:Ln,[Ln]:sr,[Zn]:Zn},u=new Ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:vb,fragmentShader:_b}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new pn;g.setAttribute("position",new Wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new mn(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nr;let m=this.type;this.render=function(w,x,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===v0&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Nr);let L=n.getRenderTarget(),R=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Ur),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let V=m!==this.type;V&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(W=>W.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,W=w.length;D<W;D++){let Z=w[D],$=Z.shadow;if($===void 0){Ye("WebGLShadowMap:",Z,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let re=$.getFrameExtents();s.multiply(re),r.copy($.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/re.x),s.x=r.x*re.x,$.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/re.y),s.y=r.y*re.y,$.mapSize.y=r.y));let Y=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=Y,$.map===null||V===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===ka){if(Z.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new Pn(s.x,s.y,{format:rr,type:$i,minFilter:$n,magFilter:$n,generateMipmaps:!1}),$.map.texture.name=Z.name+".shadowMap",$.map.depthTexture=new As(s.x,s.y,Ai),$.map.depthTexture.name=Z.name+".shadowMapDepth",$.map.depthTexture.format=Ss,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Tn,$.map.depthTexture.magFilter=Tn}else Z.isPointLight?($.map=new cl(s.x),$.map.depthTexture=new No(s.x,Wi)):($.map=new Pn(s.x,s.y),$.map.depthTexture=new As(s.x,s.y,Wi)),$.map.depthTexture.name=Z.name+".shadowMap",$.map.depthTexture.format=Ss,this.type===Nr?($.map.depthTexture.compareFunction=Y?Vu:Gu,$.map.depthTexture.minFilter=$n,$.map.depthTexture.magFilter=$n):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Tn,$.map.depthTexture.magFilter=Tn);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let ne=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();Z.isPointLight!==!0&&$.updateMatrices(Z,E);let se=($.camera.layers.mask&4294967294)!==0?$.camera.layers:E.layers;for(let Ne=0;Ne<ne;Ne++){let Ze=$.getCamera(Ne);if(Z.isPointLight){let J=$.camera,Re=$.matrix,Ue=Z.distance||J.far;Ue!==J.far&&(J.far=Ue,J.updateProjectionMatrix()),ol.setFromMatrixPosition(Z.matrixWorld),J.position.copy(ol),nf.copy(J.position),nf.add(yb[Ne]),J.up.copy(Mb[Ne]),J.lookAt(nf),J.updateMatrixWorld(),Re.makeTranslation(-ol.x,-ol.y,-ol.z),Rm.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Rm,J.coordinateSystem,J.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,Ne),n.clear();else{Ne===0&&(n.setRenderTarget($.map),n.clear());let J=$.getViewport(Ne);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),B.viewport(a)}i=$.getFrustum(Ne),_(x,E,Ze,Z,se,this.type)}$.isPointLightShadow!==!0&&this.type===ka&&y($,E),$.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(L,R,k)};function y(w,x){let E=e.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Pn(s.x,s.y,{format:rr,type:$i}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(x,null,E,u,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(x,null,E,f,v,null)}function M(w,x,E,L){let R=null,k=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(k!==void 0)R=k;else if(R=E.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=R.uuid,V=x.uuid,D=c[B];D===void 0&&(D={},c[B]=D);let W=D[V];W===void 0&&(W=R.clone(),D[V]=W,x.addEventListener("dispose",T)),R=W}if(R.visible=x.visible,R.wireframe=x.wireframe,L===ka?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:h[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=n.properties.get(R);B.light=E}return R}function _(w,x,E,L,R,k){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&k===ka)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let D=e.update(w),W=w.material;if(Array.isArray(W)){let Z=D.groups;for(let $=0,re=Z.length;$<re;$++){let Y=Z[$],ne=W[Y.materialIndex];if(ne&&ne.visible){let se=M(w,ne,L,k);w.onBeforeShadow(n,w,x,E,D,se,Y),n.renderBufferDirect(E,null,D,se,w,Y),w.onAfterShadow(n,w,x,E,D,se,Y)}}}else if(W.visible){let Z=M(w,W,L,k);w.onBeforeShadow(n,w,x,E,D,Z,null),n.renderBufferDirect(E,null,D,Z,w,null),w.onAfterShadow(n,w,x,E,D,Z,null)}}let V=w.children;for(let D=0,W=V.length;D<W;D++)_(V[D],x,E,L,R,k)}function T(w){w.target.removeEventListener("dispose",T);for(let E in c){let L=c[E],R=w.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function Sb(n,e){function t(){let P=!1,ee=new Jt,K=null,xe=new Jt(0,0,0,0);return{setMask:function(le){K!==le&&!P&&(n.colorMask(le,le,le,le),K=le)},setLocked:function(le){P=le},setClear:function(le,ue,Ve,ct,oe){oe===!0&&(le*=ct,ue*=ct,Ve*=ct),ee.set(le,ue,Ve,ct),xe.equals(ee)===!1&&(n.clearColor(le,ue,Ve,ct),xe.copy(ee))},reset:function(){P=!1,K=null,xe.set(-1,0,0,0)}}}function i(){let P=!1,ee=!1,K=null,xe=null,le=null;return{setReversed:function(ue){if(ee!==ue){let Ve=e.get("EXT_clip_control");ue?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),ee=ue;let ct=le;le=null,this.setClear(ct)}},getReversed:function(){return ee},setTest:function(ue){ue?Ce(n.DEPTH_TEST):Xe(n.DEPTH_TEST)},setMask:function(ue){K!==ue&&!P&&(n.depthMask(ue),K=ue)},setFunc:function(ue){if(ee&&(ue=j0[ue]),xe!==ue){switch(ue){case vc:n.depthFunc(n.NEVER);break;case _c:n.depthFunc(n.ALWAYS);break;case yc:n.depthFunc(n.LESS);break;case ya:n.depthFunc(n.LEQUAL);break;case Mc:n.depthFunc(n.EQUAL);break;case bc:n.depthFunc(n.GEQUAL);break;case Sc:n.depthFunc(n.GREATER);break;case Ec:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=ue}},setLocked:function(ue){P=ue},setClear:function(ue){le!==ue&&(le=ue,ee&&(ue=1-ue),n.clearDepth(ue))},reset:function(){P=!1,K=null,xe=null,le=null,ee=!1}}}function s(){let P=!1,ee=null,K=null,xe=null,le=null,ue=null,Ve=null,ct=null,oe=null;return{setTest:function(We){P||(We?Ce(n.STENCIL_TEST):Xe(n.STENCIL_TEST))},setMask:function(We){ee!==We&&!P&&(n.stencilMask(We),ee=We)},setFunc:function(We,lt,Ie){(K!==We||xe!==lt||le!==Ie)&&(n.stencilFunc(We,lt,Ie),K=We,xe=lt,le=Ie)},setOp:function(We,lt,Ie){(ue!==We||Ve!==lt||ct!==Ie)&&(n.stencilOp(We,lt,Ie),ue=We,Ve=lt,ct=Ie)},setLocked:function(We){P=We},setClear:function(We){oe!==We&&(n.clearStencil(We),oe=We)},reset:function(){P=!1,ee=null,K=null,xe=null,le=null,ue=null,Ve=null,ct=null,oe=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,d={},h={},u={},f=new WeakMap,g=[],v=null,p=!1,m=null,y=null,M=null,_=null,T=null,w=null,x=null,E=new tt(0,0,0),L=0,R=!1,k=null,B=null,V=null,D=null,W=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,re=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(Y)[1]),$=re>=1):Y.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),$=re>=2);let ne=null,se={},Ne=n.getParameter(n.SCISSOR_BOX),Ze=n.getParameter(n.VIEWPORT),J=new Jt().fromArray(Ne),Re=new Jt().fromArray(Ze);function Ue(P,ee,K,xe){let le=new Uint8Array(4),ue=n.createTexture();n.bindTexture(P,ue),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ve=0;Ve<K;Ve++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(ee+Ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return ue}let $e={};$e[n.TEXTURE_2D]=Ue(n.TEXTURE_2D,n.TEXTURE_2D,1),$e[n.TEXTURE_CUBE_MAP]=Ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$e[n.TEXTURE_2D_ARRAY]=Ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$e[n.TEXTURE_3D]=Ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ce(n.DEPTH_TEST),a.setFunc(ya),ke(!1),Ee(bu),Ce(n.CULL_FACE),me(Ur);function Ce(P){d[P]!==!0&&(n.enable(P),d[P]=!0)}function Xe(P){d[P]!==!1&&(n.disable(P),d[P]=!1)}function Zt(P,ee){return u[P]!==ee?(n.bindFramebuffer(P,ee),u[P]=ee,P===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ee),P===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ee),!0):!1}function Je(P,ee){let K=g,xe=!1;if(P){K=f.get(ee),K===void 0&&(K=[],f.set(ee,K));let le=P.textures;if(K.length!==le.length||K[0]!==n.COLOR_ATTACHMENT0){for(let ue=0,Ve=le.length;ue<Ve;ue++)K[ue]=n.COLOR_ATTACHMENT0+ue;K.length=le.length,xe=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,xe=!0);xe&&n.drawBuffers(K)}function ft(P){return v!==P?(n.useProgram(P),v=P,!0):!1}let Mt={[Fr]:n.FUNC_ADD,[y0]:n.FUNC_SUBTRACT,[M0]:n.FUNC_REVERSE_SUBTRACT};Mt[b0]=n.MIN,Mt[S0]=n.MAX;let ie={[E0]:n.ZERO,[w0]:n.ONE,[T0]:n.SRC_COLOR,[Tu]:n.SRC_ALPHA,[L0]:n.SRC_ALPHA_SATURATE,[I0]:n.DST_COLOR,[R0]:n.DST_ALPHA,[A0]:n.ONE_MINUS_SRC_COLOR,[Au]:n.ONE_MINUS_SRC_ALPHA,[P0]:n.ONE_MINUS_DST_COLOR,[C0]:n.ONE_MINUS_DST_ALPHA,[D0]:n.CONSTANT_COLOR,[k0]:n.ONE_MINUS_CONSTANT_COLOR,[N0]:n.CONSTANT_ALPHA,[U0]:n.ONE_MINUS_CONSTANT_ALPHA};function me(P,ee,K,xe,le,ue,Ve,ct,oe,We){if(P===Ur){p===!0&&(Xe(n.BLEND),p=!1);return}if(p===!1&&(Ce(n.BLEND),p=!0),P!==_0){if(P!==m||We!==R){if((y!==Fr||T!==Fr)&&(n.blendEquation(n.FUNC_ADD),y=Fr,T=Fr),We)switch(P){case Na:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Su:n.blendFunc(n.ONE,n.ONE);break;case Eu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:et("WebGLState: Invalid blending: ",P);break}else switch(P){case Na:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Su:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Eu:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wu:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",P);break}M=null,_=null,w=null,x=null,E.set(0,0,0),L=0,m=P,R=We}return}le=le||ee,ue=ue||K,Ve=Ve||xe,(ee!==y||le!==T)&&(n.blendEquationSeparate(Mt[ee],Mt[le]),y=ee,T=le),(K!==M||xe!==_||ue!==w||Ve!==x)&&(n.blendFuncSeparate(ie[K],ie[xe],ie[ue],ie[Ve]),M=K,_=xe,w=ue,x=Ve),(ct.equals(E)===!1||oe!==L)&&(n.blendColor(ct.r,ct.g,ct.b,oe),E.copy(ct),L=oe),m=P,R=!1}function de(P,ee){P.side===Zn?Xe(n.CULL_FACE):Ce(n.CULL_FACE);let K=P.side===Ln;ee&&(K=!K),ke(K),P.blending===Na&&P.transparent===!1?me(Ur):me(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let xe=P.stencilWrite;o.setTest(xe),xe&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),He(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Ce(n.SAMPLE_ALPHA_TO_COVERAGE):Xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ke(P){k!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),k=P)}function Ee(P){P!==g0?(Ce(n.CULL_FACE),P!==B&&(P===bu?n.cullFace(n.BACK):P===x0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Xe(n.CULL_FACE),B=P}function ot(P){P!==V&&($&&n.lineWidth(P),V=P)}function He(P,ee,K){P?(Ce(n.POLYGON_OFFSET_FILL),(D!==ee||W!==K)&&(D=ee,W=K,a.getReversed()&&(ee=-ee,K=-K),n.polygonOffset(ee,K))):Xe(n.POLYGON_OFFSET_FILL)}function bt(P){P?Ce(n.SCISSOR_TEST):Xe(n.SCISSOR_TEST)}function Tt(P){P===void 0&&(P=n.TEXTURE0+Z-1),ne!==P&&(n.activeTexture(P),ne=P)}function Dt(P,ee,K){K===void 0&&(ne===null?K=n.TEXTURE0+Z-1:K=ne);let xe=se[K];xe===void 0&&(xe={type:void 0,texture:void 0},se[K]=xe),(xe.type!==P||xe.texture!==ee)&&(ne!==K&&(n.activeTexture(K),ne=K),n.bindTexture(P,ee||$e[P]),xe.type=P,xe.texture=ee)}function F(){let P=se[ne];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function dn(){try{n.compressedTexImage2D(...arguments)}catch(P){et("WebGLState:",P)}}function xt(){try{n.compressedTexImage3D(...arguments)}catch(P){et("WebGLState:",P)}}function Vt(){try{n.texSubImage2D(...arguments)}catch(P){et("WebGLState:",P)}}function ye(){try{n.texSubImage3D(...arguments)}catch(P){et("WebGLState:",P)}}function rn(){try{n.compressedTexSubImage2D(...arguments)}catch(P){et("WebGLState:",P)}}function qe(){try{n.compressedTexSubImage3D(...arguments)}catch(P){et("WebGLState:",P)}}function nt(){try{n.texStorage2D(...arguments)}catch(P){et("WebGLState:",P)}}function A(){try{n.texStorage3D(...arguments)}catch(P){et("WebGLState:",P)}}function b(){try{n.texImage2D(...arguments)}catch(P){et("WebGLState:",P)}}function H(){try{n.texImage3D(...arguments)}catch(P){et("WebGLState:",P)}}function ae(P){return h[P]!==void 0?h[P]:n.getParameter(P)}function te(P,ee){h[P]!==ee&&(n.pixelStorei(P,ee),h[P]=ee)}function he(P){J.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),J.copy(P))}function Me(P){Re.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),Re.copy(P))}function j(P,ee){let K=c.get(ee);K===void 0&&(K=new WeakMap,c.set(ee,K));let xe=K.get(P);xe===void 0&&(xe=n.getUniformBlockIndex(ee,P.name),n.uniformBlockBinding(ee,xe,xe),K.set(P,xe))}function Q(P,ee,K){let le=c.get(ee).get(P);l[le]!==K&&(n.bindBufferBase(n.UNIFORM_BUFFER,le,K),l[le]=K)}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},h={},ne=null,se={},u={},l={},f=new WeakMap,g=[],v=null,p=!1,m=null,y=null,M=null,_=null,T=null,w=null,x=null,E=new tt(0,0,0),L=0,R=!1,k=null,B=null,V=null,D=null,W=null,J.set(0,0,n.canvas.width,n.canvas.height),Re.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ce,disable:Xe,bindFramebuffer:Zt,drawBuffers:Je,useProgram:ft,setBlending:me,setMaterial:de,setFlipSided:ke,setCullFace:Ee,setLineWidth:ot,setPolygonOffset:He,setScissorTest:bt,activeTexture:Tt,bindTexture:Dt,unbindTexture:F,compressedTexImage2D:dn,compressedTexImage3D:xt,texImage2D:b,texImage3D:H,pixelStorei:te,getParameter:ae,updateUBOMapping:j,uniformBlockBinding:Q,texStorage2D:nt,texStorage3D:A,texSubImage2D:Vt,texSubImage3D:ye,compressedTexSubImage2D:rn,compressedTexSubImage3D:qe,scissor:he,viewport:Me,reset:ge}}function Eb(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,d=new WeakMap,h=new Set,u,f=new WeakMap,g=new Set,v=new FinalizationRegistry(A=>g.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,b){return p?new OffscreenCanvas(A,b):To("canvas")}function y(A,b,H){let ae=1,te=nt(A);if((te.width>H||te.height>H)&&(ae=H/Math.max(te.width,te.height)),ae<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let he=Math.floor(ae*te.width),Me=Math.floor(ae*te.height);u===void 0&&(u=m(he,Me));let j=b?m(he,Me):u;return j.width=he,j.height=Me,j.getContext("2d").drawImage(A,0,0,he,Me),Ye("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+he+"x"+Me+")."),j}else return"data"in A&&Ye("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),A;return A}function M(A){return A.generateMipmaps}function _(A){n.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(A,b,H,ae,te,he=!1){if(A!==null){if(n[A]!==void 0)return n[A];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Me;ae&&(Me=e.get("EXT_texture_norm16"),Me||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=b;if(b===n.RED&&(H===n.FLOAT&&(j=n.R32F),H===n.HALF_FLOAT&&(j=n.R16F),H===n.UNSIGNED_BYTE&&(j=n.R8),H===n.UNSIGNED_SHORT&&Me&&(j=Me.R16_EXT),H===n.SHORT&&Me&&(j=Me.R16_SNORM_EXT)),b===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.R8UI),H===n.UNSIGNED_SHORT&&(j=n.R16UI),H===n.UNSIGNED_INT&&(j=n.R32UI),H===n.BYTE&&(j=n.R8I),H===n.SHORT&&(j=n.R16I),H===n.INT&&(j=n.R32I)),b===n.RG&&(H===n.FLOAT&&(j=n.RG32F),H===n.HALF_FLOAT&&(j=n.RG16F),H===n.UNSIGNED_BYTE&&(j=n.RG8),H===n.UNSIGNED_SHORT&&Me&&(j=Me.RG16_EXT),H===n.SHORT&&Me&&(j=Me.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RG8UI),H===n.UNSIGNED_SHORT&&(j=n.RG16UI),H===n.UNSIGNED_INT&&(j=n.RG32UI),H===n.BYTE&&(j=n.RG8I),H===n.SHORT&&(j=n.RG16I),H===n.INT&&(j=n.RG32I)),b===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RGB8UI),H===n.UNSIGNED_SHORT&&(j=n.RGB16UI),H===n.UNSIGNED_INT&&(j=n.RGB32UI),H===n.BYTE&&(j=n.RGB8I),H===n.SHORT&&(j=n.RGB16I),H===n.INT&&(j=n.RGB32I)),b===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),H===n.UNSIGNED_INT&&(j=n.RGBA32UI),H===n.BYTE&&(j=n.RGBA8I),H===n.SHORT&&(j=n.RGBA16I),H===n.INT&&(j=n.RGBA32I)),b===n.RGB&&(H===n.UNSIGNED_SHORT&&Me&&(j=Me.RGB16_EXT),H===n.SHORT&&Me&&(j=Me.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),b===n.RGBA){let Q=he?wo:Ct.getTransfer(te);H===n.FLOAT&&(j=n.RGBA32F),H===n.HALF_FLOAT&&(j=n.RGBA16F),H===n.UNSIGNED_BYTE&&(j=Q===Ft?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&Me&&(j=Me.RGBA16_EXT),H===n.SHORT&&Me&&(j=Me.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(A,b){let H;return A?b===null||b===Wi||b===Br?H=n.DEPTH24_STENCIL8:b===Ai?H=n.DEPTH32F_STENCIL8:b===Fa&&(H=n.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Wi||b===Br?H=n.DEPTH_COMPONENT24:b===Ai?H=n.DEPTH_COMPONENT32F:b===Fa&&(H=n.DEPTH_COMPONENT16),H}function E(A,b){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==Tn&&A.minFilter!==$n?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function L(A){let b=new WeakRef(A);i.get(A).__ref=b,g.add(b),v.register(A,b,b)}function R(A){let b=i.get(A).__ref;b!==void 0&&(g.delete(b),v.unregister(b))}function k(A){V(A.target)}function B(A){D(A.target)}function V(A){A.removeEventListener("dispose",k),R(A),Z(A),A.isVideoTexture&&d.delete(A),A.isHTMLTexture&&h.delete(A)}function D(A){A.removeEventListener("dispose",B),R(A),re(A)}function W(){for(let A of g){let b=A.deref();b!==void 0&&(b.isRenderTarget===!0?D(b):V(b))}g.clear(),h.clear()}function Z(A){let b=i.get(A);if(b.__webglInit===void 0)return;let H=A.source,ae=f.get(H);if(ae){let te=ae[b.__cacheKey];te.usedTimes--,te.usedTimes===0&&$(A),Object.keys(ae).length===0&&f.delete(H)}i.remove(A)}function $(A){let b=i.get(A);n.deleteTexture(b.__webglTexture);let H=A.source,ae=f.get(H);delete ae[b.__cacheKey],a.memory.textures--}function re(A){let b=i.get(A);b.__depthDisposeCallback&&b.__depthDisposeCallback();let H=A.depthTexture;if(H&&H.renderTarget===A&&V(H),A.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(b.__webglFramebuffer[te]))for(let he=0;he<b.__webglFramebuffer[te].length;he++)n.deleteFramebuffer(b.__webglFramebuffer[te][he]);else n.deleteFramebuffer(b.__webglFramebuffer[te]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[te])}else{if(Array.isArray(b.__webglFramebuffer))for(let te=0;te<b.__webglFramebuffer.length;te++)n.deleteFramebuffer(b.__webglFramebuffer[te]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let te=0;te<b.__webglColorRenderbuffer.length;te++)b.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[te]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ae=A.textures;for(let te=0,he=ae.length;te<he;te++){let Me=i.get(ae[te]);Me.__webglTexture&&(n.deleteTexture(Me.__webglTexture),a.memory.textures--),i.remove(ae[te])}i.remove(A)}let Y=0;function ne(){Y=0}function se(){return Y}function Ne(A){Y=A}function Ze(){let A=Y;return A>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,A}function J(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.mipmapsAutoUpdate),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function Re(A,b){let H=i.get(A);if(A.isVideoTexture&&rn(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){let ae=A.image;if(ae===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{de(H,A,b);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+b)}function Ue(A,b){let H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){de(H,A,b);return}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+b)}function $e(A,b){let H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){de(H,A,b);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+b)}function Ce(A,b){let H=i.get(A);if(A.version>0&&H.__version!==A.version){ke(H,A,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+b)}let Xe={[js]:n.REPEAT,[is]:n.CLAMP_TO_EDGE,[wc]:n.MIRRORED_REPEAT},Zt={[Tn]:n.NEAREST,[B0]:n.NEAREST_MIPMAP_NEAREST,[Qo]:n.NEAREST_MIPMAP_LINEAR,[$n]:n.LINEAR,[nd]:n.LINEAR_MIPMAP_NEAREST,[Ds]:n.LINEAR_MIPMAP_LINEAR},Je={[V0]:n.NEVER,[Wu]:n.ALWAYS,[W0]:n.LESS,[Gu]:n.LEQUAL,[$0]:n.EQUAL,[Vu]:n.GEQUAL,[X0]:n.GREATER,[q0]:n.NOTEQUAL};function ft(A,b){if(b.type===Ai&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===$n||b.magFilter===nd||b.magFilter===Qo||b.magFilter===Ds||b.minFilter===$n||b.minFilter===nd||b.minFilter===Qo||b.minFilter===Ds)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,Xe[b.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Xe[b.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Xe[b.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Zt[b.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Zt[b.minFilter]),b.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Je[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Tn||b.minFilter!==Qo&&b.minFilter!==Ds||b.type===Ai&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Mt(A,b){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",k),L(b));let ae=b.source,te=f.get(ae);te===void 0&&(te={},f.set(ae,te));let he=J(b);if(he!==A.__cacheKey){te[he]===void 0&&(te[he]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),te[he].usedTimes++;let Me=te[A.__cacheKey];Me!==void 0&&(te[A.__cacheKey].usedTimes--,Me.usedTimes===0&&$(b)),A.__cacheKey=he,A.__webglTexture=te[he].texture}return H}function ie(A,b,H){return Math.floor(Math.floor(A/H)/b)}function me(A,b,H,ae){let he=A.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,H,ae,b.data);else{he.sort((P,ee)=>P.start-ee.start);let Me=0;for(let P=1;P<he.length;P++){let ee=he[Me],K=he[P],xe=ee.start+ee.count,le=ie(K.start,b.width,4),ue=ie(ee.start,b.width,4);K.start<=xe+1&&le===ue&&ie(K.start+K.count-1,b.width,4)===le?ee.count=Math.max(ee.count,K.start+K.count-ee.start):(++Me,he[Me]=K)}he.length=Me+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),ge=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let P=0,ee=he.length;P<ee;P++){let K=he[P],xe=Math.floor(K.start/4),le=Math.ceil(K.count/4),ue=xe%b.width,Ve=Math.floor(xe/b.width),ct=le,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ve),t.texSubImage2D(n.TEXTURE_2D,0,ue,Ve,ct,oe,H,ae,b.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge)}}function de(A,b,H){let ae=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ae=n.TEXTURE_3D);let te=Mt(A,b),he=b.source;t.bindTexture(ae,A.__webglTexture,n.TEXTURE0+H);let Me=i.get(he);if(he.version!==Me.__version||te===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let oe=Ct.getPrimaries(Ct.workingColorSpace),We=b.colorSpace===Ns?null:Ct.getPrimaries(b.colorSpace),lt=b.colorSpace===Ns||oe===We?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=y(b.image,!1,s.maxTextureSize);Q=qe(b,Q);let ge=r.convert(b.format,b.colorSpace),P=r.convert(b.type),ee=w(b.internalFormat,ge,P,b.normalized,b.colorSpace,b.isVideoTexture);ft(ae,b);let K,xe=b.mipmaps,le=b.isVideoTexture!==!0,ue=Me.__version===void 0||te===!0,Ve=he.dataReady,ct=E(b,Q);if(b.isDepthTexture)ee=x(b.format===ks,b.type),ue&&(le?t.texStorage2D(n.TEXTURE_2D,1,ee,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,ee,Q.width,Q.height,0,ge,P,null));else if(b.isDataTexture)if(xe.length>0){le&&ue&&t.texStorage2D(n.TEXTURE_2D,ct,ee,xe[0].width,xe[0].height);for(let oe=0,We=xe.length;oe<We;oe++)K=xe[oe],le?Ve&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,K.width,K.height,ge,P,K.data):t.texImage2D(n.TEXTURE_2D,oe,ee,K.width,K.height,0,ge,P,K.data);b.generateMipmaps=!1}else le?(ue&&t.texStorage2D(n.TEXTURE_2D,ct,ee,Q.width,Q.height),Ve&&me(b,Q,ge,P)):t.texImage2D(n.TEXTURE_2D,0,ee,Q.width,Q.height,0,ge,P,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){le&&ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ct,ee,xe[0].width,xe[0].height,Q.depth);for(let oe=0,We=xe.length;oe<We;oe++)if(K=xe[oe],b.format!==Xi)if(ge!==null)if(le){if(Ve)if(b.layerUpdates.size>0){let lt=ef(K.width,K.height,b.format,b.type);for(let Ie of b.layerUpdates){let zt=K.data.subarray(Ie*lt/K.data.BYTES_PER_ELEMENT,(Ie+1)*lt/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,Ie,K.width,K.height,1,ge,zt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,Q.depth,ge,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,ee,K.width,K.height,Q.depth,0,K.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,Q.depth,ge,P,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,ee,K.width,K.height,Q.depth,0,ge,P,K.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{le&&ue&&t.texStorage2D(n.TEXTURE_2D,ct,ee,xe[0].width,xe[0].height);for(let oe=0,We=xe.length;oe<We;oe++)K=xe[oe],b.format!==Xi?ge!==null?le?Ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,K.width,K.height,ge,K.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,ee,K.width,K.height,0,K.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Ve&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,K.width,K.height,ge,P,K.data):t.texImage2D(n.TEXTURE_2D,oe,ee,K.width,K.height,0,ge,P,K.data)}else if(b.isDataArrayTexture)if(le){if(ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ct,ee,Q.width,Q.height,Q.depth),Ve)if(b.layerUpdates.size>0){let oe=ef(Q.width,Q.height,b.format,b.type);for(let We of b.layerUpdates){let lt=Q.data.subarray(We*oe/Q.data.BYTES_PER_ELEMENT,(We+1)*oe/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,We,Q.width,Q.height,1,ge,P,lt)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ge,P,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ee,Q.width,Q.height,Q.depth,0,ge,P,Q.data);else if(b.isData3DTexture)le?(ue&&t.texStorage3D(n.TEXTURE_3D,ct,ee,Q.width,Q.height,Q.depth),Ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ge,P,Q.data)):t.texImage3D(n.TEXTURE_3D,0,ee,Q.width,Q.height,Q.depth,0,ge,P,Q.data);else if(b.isFramebufferTexture){if(ue)if(le)t.texStorage2D(n.TEXTURE_2D,ct,ee,Q.width,Q.height);else{let oe=Q.width,We=Q.height;for(let lt=0;lt<ct;lt++)t.texImage2D(n.TEXTURE_2D,lt,ee,oe,We,0,ge,P,null),oe>>=1,We>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){let oe=n.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),Q.parentNode!==oe){oe.appendChild(Q),h.add(b),oe.onpaint=We=>{let lt=We.changedElements;for(let Ie of h)lt.includes(Ie.image)&&(Ie.needsUpdate=!0)},oe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Q);else{let lt=n.RGBA,Ie=n.RGBA,zt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,lt,Ie,zt,Q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xe.length>0){if(le&&ue){let oe=nt(xe[0]);t.texStorage2D(n.TEXTURE_2D,ct,ee,oe.width,oe.height)}for(let oe=0,We=xe.length;oe<We;oe++)K=xe[oe],le?Ve&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ge,P,K):t.texImage2D(n.TEXTURE_2D,oe,ee,ge,P,K);b.generateMipmaps=!1}else if(le){if(ue){let oe=nt(Q);t.texStorage2D(n.TEXTURE_2D,ct,ee,oe.width,oe.height)}Ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,P,Q)}else t.texImage2D(n.TEXTURE_2D,0,ee,ge,P,Q);M(b)&&b.mipmapsAutoUpdate===!0&&_(ae),Me.__version=he.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function ke(A,b,H){if(b.image.length!==6)return;let ae=Mt(A,b),te=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+H);let he=i.get(te);if(te.version!==he.__version||ae===!0){t.activeTexture(n.TEXTURE0+H);let Me=Ct.getPrimaries(Ct.workingColorSpace),j=b.colorSpace===Ns?null:Ct.getPrimaries(b.colorSpace),Q=b.colorSpace===Ns||Me===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ge=b.isCompressedTexture||b.image[0].isCompressedTexture,P=b.image[0]&&b.image[0].isDataTexture,ee=[];for(let Ie=0;Ie<6;Ie++)!ge&&!P?ee[Ie]=y(b.image[Ie],!0,s.maxCubemapSize):ee[Ie]=P?b.image[Ie].image:b.image[Ie],ee[Ie]=qe(b,ee[Ie]);let K=ee[0],xe=r.convert(b.format,b.colorSpace),le=r.convert(b.type),ue=w(b.internalFormat,xe,le,b.normalized,b.colorSpace),Ve=b.isVideoTexture!==!0,ct=he.__version===void 0||ae===!0,oe=te.dataReady,We=E(b,K);ft(n.TEXTURE_CUBE_MAP,b);let lt;if(b.isDepthTexture){if(ue=x(b.format===ks,b.type),ct)if(Ve)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ue,K.width,K.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,ue,K.width,K.height,0,xe,le,null)}else if(ge){Ve&&ct&&t.texStorage2D(n.TEXTURE_CUBE_MAP,We,ue,K.width,K.height);for(let Ie=0;Ie<6;Ie++){lt=ee[Ie].mipmaps;for(let zt=0;zt<lt.length;zt++){let Sn=lt[zt];b.format!==Xi?xe!==null?Ve?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,zt,0,0,Sn.width,Sn.height,xe,Sn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,zt,ue,Sn.width,Sn.height,0,Sn.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,zt,0,0,Sn.width,Sn.height,xe,le,Sn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,zt,ue,Sn.width,Sn.height,0,xe,le,Sn.data)}}}else{if(lt=b.mipmaps,Ve&&ct){lt.length>0&&We++;let Ie=nt(ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,We,ue,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(P){Ve?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,ee[Ie].width,ee[Ie].height,xe,le,ee[Ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,ue,ee[Ie].width,ee[Ie].height,0,xe,le,ee[Ie].data);for(let zt=0;zt<lt.length;zt++){let Ws=lt[zt].image[Ie].image;Ve?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,zt+1,0,0,Ws.width,Ws.height,xe,le,Ws.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,zt+1,ue,Ws.width,Ws.height,0,xe,le,Ws.data)}}else{Ve?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,xe,le,ee[Ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,ue,xe,le,ee[Ie]);for(let zt=0;zt<lt.length;zt++){let Sn=lt[zt];Ve?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,zt+1,0,0,xe,le,Sn.image[Ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,zt+1,ue,xe,le,Sn.image[Ie])}}}M(b)&&b.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),he.__version=te.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Ee(A,b,H,ae,te,he){let Me=r.convert(H.format,H.colorSpace),j=r.convert(H.type),Q=w(H.internalFormat,Me,j,H.normalized,H.colorSpace),ge=i.get(b),P=i.get(H);if(P.__renderTarget=b,!ge.__hasExternalTextures){let ee=Math.max(1,b.width>>he),K=Math.max(1,b.height>>he);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,he,Q,ee,K,b.depth,0,Me,j,null):t.texImage2D(te,he,Q,ee,K,0,Me,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),ye(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,te,P.__webglTexture,0,Vt(b)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,te,P.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(A,b,H){if(n.bindRenderbuffer(n.RENDERBUFFER,A),b.depthBuffer){let ae=b.depthTexture,te=ae&&ae.isDepthTexture?ae.type:null,he=x(b.stencilBuffer,te),Me=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ye(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Vt(b),he,b.width,b.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt(b),he,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,he,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,A)}else{let ae=b.textures;for(let te=0;te<ae.length;te++){let he=ae[te],Me=r.convert(he.format,he.colorSpace),j=r.convert(he.type),Q=w(he.internalFormat,Me,j,he.normalized,he.colorSpace);ye(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Vt(b),Q,b.width,b.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt(b),Q,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Q,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function He(A,b,H){let ae=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(b.depthTexture);te.__renderTarget=b;let he=ae?b.depthTexture.image[0]:b.depthTexture.image;(!te.__webglTexture||he.width!==b.width||he.height!==b.height)&&(he.width=b.width,he.height=b.height,b.depthTexture.needsUpdate=!0),ae?Ce(b.depthTexture,0):Re(b.depthTexture,0);let Me=te.__webglTexture,j=Vt(b),Q=ae?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,ge=b.depthTexture.format===ks?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ss)ye(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,Q,Me,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ge,Q,Me,0);else if(b.depthTexture.format===ks)ye(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,Q,Me,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ge,Q,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bt(A){let b=i.get(A),H=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let ae=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ae){let te=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ae.removeEventListener("dispose",te)};ae.addEventListener("dispose",te),b.__depthDisposeCallback=te}b.__boundDepthTexture=ae}if(A.depthTexture&&!b.__autoAllocateDepthBuffer)if(H)for(let ae=0;ae<6;ae++)He(b.__webglFramebuffer[ae],A,ae);else A.texture.mipmaps.length>0?He(b.__webglFramebuffer[0],A,0):He(b.__webglFramebuffer,A,0);else if(H){b.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ae]),b.__webglDepthbuffer[ae]===void 0)b.__webglDepthbuffer[ae]=n.createRenderbuffer(),ot(b.__webglDepthbuffer[ae],A,!1);else{let te=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=b.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,he)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),ot(b.__webglDepthbuffer,A,!1);else{let te=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Tt(A,b,H){let ae=i.get(A);b!==void 0&&Ee(ae.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&bt(A)}function Dt(A){let b=A.texture,H=i.get(A),ae=i.get(b);A.addEventListener("dispose",B),L(A);let te=A.textures,he=A.isWebGLCubeRenderTarget===!0,Me=te.length>1;if(Me||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=b.version,a.memory.textures++),he){H.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps.length>0){H.__webglFramebuffer[j]=[];for(let Q=0;Q<b.mipmaps.length;Q++)H.__webglFramebuffer[j][Q]=n.createFramebuffer()}else H.__webglFramebuffer[j]=n.createFramebuffer()}else{if(b.mipmaps.length>0){H.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)H.__webglFramebuffer[j]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Me)for(let j=0,Q=te.length;j<Q;j++){let ge=i.get(te[j]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&ye(A)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let j=0;j<te.length;j++){let Q=te[j];H.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[j]);let ge=r.convert(Q.format,Q.colorSpace),P=r.convert(Q.type),ee=w(Q.internalFormat,ge,P,Q.normalized,Q.colorSpace,A.isXRRenderTarget===!0),K=Vt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,ee,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,H.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),ot(H.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),ft(n.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)Ee(H.__webglFramebuffer[j][Q],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else Ee(H.__webglFramebuffer[j],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);M(b)?_(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let j=0,Q=te.length;j<Q;j++){let ge=te[j],P=i.get(ge),ee=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ee=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,P.__webglTexture),ft(ee,ge),Ee(H.__webglFramebuffer,A,ge,n.COLOR_ATTACHMENT0+j,ee,0),M(ge)&&_(ee)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,ae.__webglTexture),ft(j,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)Ee(H.__webglFramebuffer[Q],A,b,n.COLOR_ATTACHMENT0,j,Q);else Ee(H.__webglFramebuffer,A,b,n.COLOR_ATTACHMENT0,j,0);M(b)?_(j):b.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&bt(A)}function F(A){let b=A.textures;for(let H=0,ae=b.length;H<ae;H++){let te=b[H];if(M(te)&&te.mipmapsAutoUpdate===!0){let he=T(A),Me=i.get(te).__webglTexture;t.bindTexture(he,Me),_(he),t.unbindTexture()}}}let dn=[];function xt(A){if(A.samples>0){if(ye(A)===!1){let b=A.textures,H=A.width,ae=A.height,te=n.COLOR_BUFFER_BIT,he=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(A),j=b.length>1;if(j)for(let ge=0;ge<b.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ge=0;ge<b.length;ge++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[ge]);let P=i.get(b[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,P,0)}n.blitFramebuffer(0,0,H,ae,0,0,H,ae,te,n.NEAREST),l===!0&&(dn.length=0,dn.push(n.COLOR_ATTACHMENT0+ge),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&dn.push(he),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,dn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let ge=0;ge<b.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,Me.__webglColorRenderbuffer[ge]);let P=i.get(b[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,P,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let b=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Vt(A){return Math.min(s.maxSamples,A.samples)}function ye(A){let b=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function rn(A){let b=a.render.frame;d.get(A)!==b&&(d.set(A,b),A.update())}function qe(A,b){let H=A.colorSpace,ae=A.format,te=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Eo&&H!==Ns&&(Ct.getTransfer(H)===Ft?(ae!==Xi||te!==ii)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",H)),b}function nt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ze,this.resetTextureUnits=ne,this.getTextureUnits=se,this.setTextureUnits=Ne,this.setTexture2D=Re,this.setTexture2DArray=Ue,this.setTexture3D=$e,this.setTextureCube=Ce,this.rebindTextures=Tt,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ye,this.dispose=W}function wb(n,e){function t(i,s=Ns){let r,a=Ct.getTransfer(s);if(i===ii)return n.UNSIGNED_BYTE;if(i===sd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===rd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ou)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Bu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Uu)return n.BYTE;if(i===Fu)return n.SHORT;if(i===Fa)return n.UNSIGNED_SHORT;if(i===id)return n.INT;if(i===Wi)return n.UNSIGNED_INT;if(i===Ai)return n.FLOAT;if(i===$i)return n.HALF_FLOAT;if(i===zu)return n.ALPHA;if(i===Hu)return n.RGB;if(i===Xi)return n.RGBA;if(i===Ss)return n.DEPTH_COMPONENT;if(i===ks)return n.DEPTH_STENCIL;if(i===ad)return n.RED;if(i===od)return n.RED_INTEGER;if(i===rr)return n.RG;if(i===ld)return n.RG_INTEGER;if(i===cd)return n.RGBA_INTEGER;if(i===el||i===tl||i===nl||i===il)if(a===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===el)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===el)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===tl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===nl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===il)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dd||i===hd||i===ud||i===fd)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===dd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hd)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ud)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fd)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pd||i===md||i===gd||i===xd||i===vd||i===sl||i===_d)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===pd||i===md)return a===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===gd)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===xd)return r.COMPRESSED_R11_EAC;if(i===vd)return r.COMPRESSED_SIGNED_R11_EAC;if(i===sl)return r.COMPRESSED_RG11_EAC;if(i===_d)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===yd||i===Md||i===bd||i===Sd||i===Ed||i===wd||i===Td||i===Ad||i===Rd||i===Cd||i===Id||i===Pd||i===Ld||i===Dd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===yd)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Md)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bd)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sd)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ed)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wd)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Td)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ad)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rd)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cd)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Id)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pd)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ld)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dd)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===kd||i===Nd||i===Ud)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===kd)return a===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Nd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ud)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fd||i===Od||i===rl||i===Bd)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Fd)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Od)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===rl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Br?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Tb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ab=`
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

}`,df=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Uo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ti({vertexShader:Tb,fragmentShader:Ab,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mn(new an(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hf=class extends ss{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,g=null,v=typeof XRWebGLBinding<"u",p=new df,m={},y=t.getContextAttributes(),M=null,_=null,T=[],w=[],x=new ve,E=null,L=null,R=new cn;R.viewport=new Jt;let k=new cn;k.viewport=new Jt;let B=[R,k],V=new Qc,D=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Re=T[J];return Re===void 0&&(Re=new wa,T[J]=Re),Re.getTargetRaySpace()},this.getControllerGrip=function(J){let Re=T[J];return Re===void 0&&(Re=new wa,T[J]=Re),Re.getGripSpace()},this.getHand=function(J){let Re=T[J];return Re===void 0&&(Re=new wa,T[J]=Re),Re.getHandSpace()};function Z(J){let Re=w.indexOf(J.inputSource);if(Re===-1)return;let Ue=T[Re];Ue!==void 0&&(Ue.update(J.inputSource,J.frame,c||a),Ue.dispatchEvent({type:J.type,data:J.inputSource}))}function $(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",re);for(let J=0;J<T.length;J++){let Re=w[J];Re!==null&&(w[J]=null,T[J].disconnect(Re))}D=null,W=null,p.reset();for(let J in m)delete m[J];if(e.setRenderTarget(M),f=null,u=null,h=null,s=null,_=null,Ze.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(x.width,x.height,!1),L!==null){let J=L.camera;J.fov=L.fov,J.zoom=L.zoom,J.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",$),s.addEventListener("inputsourceschange",re),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ue=null,$e=null,Ce=null;y.depth&&(Ce=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ue=y.stencil?ks:Ss,$e=y.stencil?Br:Wi);let Xe={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Xe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Pn(u.textureWidth,u.textureHeight,{format:Xi,type:ii,depthTexture:new As(u.textureWidth,u.textureHeight,$e,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ue={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Pn(f.framebufferWidth,f.framebufferHeight,{format:Xi,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ze.setContext(s),Ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function re(J){for(let Re=0;Re<J.removed.length;Re++){let Ue=J.removed[Re],$e=w.indexOf(Ue);$e>=0&&(w[$e]=null,T[$e].disconnect(Ue))}for(let Re=0;Re<J.added.length;Re++){let Ue=J.added[Re],$e=w.indexOf(Ue);if($e===-1){for(let Xe=0;Xe<T.length;Xe++)if(Xe>=w.length){w.push(Ue),$e=Xe;break}else if(w[Xe]===null){w[Xe]=Ue,$e=Xe;break}if($e===-1)break}let Ce=T[$e];Ce&&Ce.connect(Ue)}}function Y(J,Re){Re===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Re.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let Re=J.near,Ue=J.far;p.texture!==null&&(p.depthNear>0&&(Re=p.depthNear),p.depthFar>0&&(Ue=p.depthFar)),V.near=k.near=R.near=Re,V.far=k.far=R.far=Ue,(D!==V.near||W!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),D=V.near,W=V.far),V.layers.mask=J.layers.mask|6,R.layers.mask=V.layers.mask&-5,k.layers.mask=V.layers.mask&-3;let $e=J.parent,Ce=V.cameras;Y(V,$e);for(let Xe=0;Xe<Ce.length;Xe++)Y(Ce[Xe],$e);V.projectionMatrix.copy(R.projectionMatrix),V.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&J.isPerspectiveCamera&&(L={camera:J,fov:J.fov,zoom:J.zoom}),ne(J,V,$e)};function ne(J,Re,Ue){Ue===null?J.matrix.copy(Re.matrixWorld):(J.matrix.copy(Ue.matrixWorld),J.matrix.invert(),J.matrix.multiply(Re.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Re.projectionMatrix),J.projectionMatrixInverse.copy(Re.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Pr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(J){return m[J]};let se=null;function Ne(J,Re){if(d=Re.getViewerPose(c||a),g=Re,d!==null){let Ue=d.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let $e=!1;Ue.length!==V.cameras.length&&(V.cameras.length=0,$e=!0);for(let Je=0;Je<Ue.length;Je++){let ft=Ue[Je],Mt=null;if(f!==null)Mt=f.getViewport(ft);else{let me=h.getViewSubImage(u,ft);Mt=me.viewport,Je===0&&(e.setRenderTargetTextures(_,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(_))}let ie=B[Je];ie===void 0&&(ie=new cn,ie.layers.enable(Je),ie.viewport=new Jt,B[Je]=ie),ie.matrix.fromArray(ft.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(ft.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),Je===0&&(V.matrix.copy(ie.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),$e===!0&&V.cameras.push(ie)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let Je=h.getDepthInformation(Ue[0]);Je&&Je.isValid&&Je.texture&&p.init(Je,s.renderState)}if(Ce&&Ce.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let Je=0;Je<Ue.length;Je++){let ft=Ue[Je].camera;if(ft){let Mt=m[ft];Mt||(Mt=new Uo,m[ft]=Mt);let ie=h.getCameraImage(ft);Mt.sourceTexture=ie}}}}for(let Ue=0;Ue<T.length;Ue++){let $e=w[Ue],Ce=T[Ue];$e!==null&&Ce!==void 0&&Ce.update($e,Re,c||a)}se&&se(J,Re),Re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Re}),g=null}let Ze=new Cm;Ze.setAnimationLoop(Ne),this.setAnimationLoop=function(J){se=J},this.dispose=function(){}}},Rb=new It,Bm=new st;Bm.set(-1,0,0,0,1,0,0,0,1);function Cb(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Ju(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,M,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),d(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,y,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ln&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ln&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=e.get(m),M=y.envMap,_=y.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(Rb.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Bm),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=M*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ln&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ib(n,e,t,i){let s={},r={};function a(y,M){let _=M.program;i.uniformBlockBinding(y,_,s[y.id])}function o(y,M){let _=s[y.id];_===void 0&&(g(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",p));let T=M.program;i.updateUBOMapping(y,T);let w=e.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let M=n.createBuffer(),_=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,_,T),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],_=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,x=_.length;w<x;w++){let E=_[w];if(Array.isArray(E))for(let L=0,R=E.length;L<R;L++)d(E[L],w,L,T);else d(E,w,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,M,_,T){if(u(y,M,_,T)===!0){let w=y.__offset,x=y.value;if(Array.isArray(x)){let E=0;for(let L=0;L<x.length;L++){let R=x[L],k=v(R,!0);h(R,y.__data,E),E+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,y.__data)}}function h(y,M,_){typeof y=="number"||typeof y=="boolean"?M[_]=y:y.isMatrix3?(M[_]=y.elements[0],M[_+1]=y.elements[1],M[_+2]=y.elements[2],M[_+3]=0,M[_+4]=y.elements[3],M[_+5]=y.elements[4],M[_+6]=y.elements[5],M[_+7]=0,M[_+8]=y.elements[6],M[_+9]=y.elements[7],M[_+10]=y.elements[8],M[_+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-_),_):y.toArray(M,_)}function u(y,M,_,T){let w=y.value,x=M+"_"+_;if(Array.isArray(w)){T[x]===void 0&&(T[x]=[]);let E=T[x],L=!1;for(let R=0;R<w.length;R++)f(w[R],E,R)===!0&&(L=!0);return L}return f(w,T,x)}function f(y,M,_){if(M[_]===void 0)return typeof y=="number"||typeof y=="boolean"?M[_]=y:ArrayBuffer.isView(y)?M[_]=y.slice():M[_]=y.clone(),!0;{let T=M[_];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return M[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function g(y){let M=y.uniforms,_=0,T=16;for(let x=0,E=M.length;x<E;x++){let L=Array.isArray(M[x])?M[x]:[M[x]];for(let R=0,k=L.length;R<k;R++){let B=L[R],V=Array.isArray(B.value)?B.value:[B.value],D=Array.isArray(M[x])||Array.isArray(B.value),W=_;for(let $=0,re=V.length;$<re;$++){let Y=V[$],ne=v(Y,D),se=_%T,Ne=se%ne.boundary,Ze=se+Ne;_+=Ne,Ze!==0&&T-Ze<ne.storage&&(_+=T-Ze),$===0&&(W=_),_+=ne.storage}let Z=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new Z((_-W)/Float32Array.BYTES_PER_ELEMENT),B.__offset=W}}let w=_%T;return w>0&&(_+=T-w),y.__size=_,y.__cache={},this}function v(y,M){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(y){let M=y.target;M.removeEventListener("dispose",p),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var Pb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rs=null;function Lb(){return rs===null&&(rs=new Po(Pb,16,16,rr,$i),rs.name="DFG_LUT",rs.minFilter=$n,rs.magFilter=$n,rs.wrapS=is,rs.wrapT=is,rs.generateMipmaps=!1,rs.needsUpdate=!0),rs}var Wd=class{constructor(e={}){let{canvas:t=Z0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ii}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let v=f,p=new Set([cd,ld,od]),m=new Set([ii,Wi,Fa,Br,sd,rd]),y=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},T=null,w=null,x=[],E=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,k=!1,B=null,V=null,D=null,W=null;this._outputColorSpace=fn;let Z=0,$=0,re=null,Y=-1,ne=null,se=new Jt,Ne=new Jt,Ze=null,J=new tt(0),Re=0,Ue=t.width,$e=t.height,Ce=1,Xe=null,Zt=null,Je=new Jt(0,0,Ue,$e),ft=new Jt(0,0,Ue,$e),Mt=!1,ie=new Qs,me=new Ic,de=!1,ke=!1,Ee=new It,ot=new I,He=new Jt,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function Dt(){return re===null?Ce:1}let F=i;function dn(S,U){return t.getContext(S,U)}let xt,Vt,ye,rn,qe,nt,A,b,H,ae,te,he,Me,j,Q,ge,P,ee,K,xe,le,ue,Ve;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),F===null){let U="webgl2";if(F=dn(U,S),F===null)throw dn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ct()}catch(S){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),et("WebGLRenderer: "+S.message),S}function ct(){xt=new Vy(F),xt.init(),le=new wb(F,xt),Vt=new Ly(F,xt,e,le),ye=new Sb(F,xt),Vt.reversedDepthBuffer&&u&&ye.buffers.depth.setReversed(!0),V=F.createFramebuffer(),D=F.createFramebuffer(),W=F.createFramebuffer(),rn=new Xy(F),qe=new cb,nt=new Eb(F,xt,ye,qe,Vt,le,rn),A=new Gy(R),b=new Yv(F),ue=new Iy(F,b),H=new Wy(F,b,rn,ue),ae=new Yy(F,H,b,ue,rn),ee=new qy(F,Vt,nt),Q=new Dy(qe),te=new lb(R,A,xt,Vt,ue,Q),he=new Cb(R,qe),Me=new hb,j=new xb(xt),P=new Cy(R,A,ye,ae,g,l),ge=new bb(R,ae,Vt),Ve=new Ib(F,rn,Vt,ye),K=new Py(F,xt,rn),xe=new $y(F,xt,rn),rn.programs=te.programs,R.capabilities=Vt,R.extensions=xt,R.properties=qe,R.renderLists=Me,R.shadowMap=ge,R.state=ye,R.info=rn}v!==ii&&(L=new Ky(v,t.width,t.height,o,s,r));let oe=new hf(R,F);this.xr=oe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let S=xt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=xt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(S){S!==void 0&&(Ce=S,this.setSize(Ue,$e,!1))},this.getSize=function(S){return S.set(Ue,$e)},this.setSize=function(S,U,X=!0){if(oe.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Ue=S,$e=U,t.width=Math.floor(S*Ce),t.height=Math.floor(U*Ce),X===!0&&(t.style.width=S+"px",t.style.height=U+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(Ue*Ce,$e*Ce).floor()},this.setDrawingBufferSize=function(S,U,X){Ue=S,$e=U,Ce=X,t.width=Math.floor(S*X),t.height=Math.floor(U*X),this.setViewport(0,0,S,U)},this.setEffects=function(S){if(v===ii){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let U=0;U<S.length;U++)if(S[U].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(se)},this.getViewport=function(S){return S.copy(Je)},this.setViewport=function(S,U,X,z){S.isVector4?Je.set(S.x,S.y,S.z,S.w):Je.set(S,U,X,z),ye.viewport(se.copy(Je).multiplyScalar(Dt()).round())},this.getScissor=function(S){return S.copy(ft)},this.setScissor=function(S,U,X,z){S.isVector4?ft.set(S.x,S.y,S.z,S.w):ft.set(S,U,X,z),ye.scissor(Ne.copy(ft).multiplyScalar(Dt()).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(S){ye.setScissorTest(Mt=S)},this.setOpaqueSort=function(S){Xe=S},this.setTransparentSort=function(S){Zt=S},this.getClearColor=function(S){return S.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,X=!0){let z=0;if(S){let G=!1;if(re!==null){let be=re.texture.format;G=p.has(be)}if(G){let be=re.texture.type,Fe=m.has(be),_e=P.getClearColor(),De=P.getClearAlpha(),ze=_e.r,at=_e.g,At=_e.b;Fe?(y[0]=ze,y[1]=at,y[2]=At,y[3]=De,F.clearBufferuiv(F.COLOR,0,y)):(M[0]=ze,M[1]=at,M[2]=At,M[3]=De,F.clearBufferiv(F.COLOR,0,M))}else z|=F.COLOR_BUFFER_BIT}U&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),B=S},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),P.dispose(),Me.dispose(),j.dispose(),nt.dispose(),qe.dispose(),A.dispose(),ae.dispose(),H.dispose(),ue.dispose(),Ve.dispose(),te.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",bp),oe.removeEventListener("sessionend",Sp),br.stop()};function We(S){S.preventDefault(),Xu("WebGLRenderer: Context Lost."),k=!0}function lt(){Xu("WebGLRenderer: Context Restored."),k=!1;let S=rn.autoReset,U=ge.enabled,X=ge.autoUpdate,z=ge.needsUpdate,G=ge.type;ct(),rn.autoReset=S,ge.enabled=U,ge.autoUpdate=X,ge.needsUpdate=z,ge.type=G}function Ie(S){et("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function zt(S){let U=S.target;U.removeEventListener("dispose",zt),Sn(U)}function Sn(S){Ws(S),qe.remove(S)}function Ws(S){let U=qe.get(S).programs;U!==void 0&&(U.forEach(function(X){te.releaseProgram(X)}),S.isShaderMaterial&&te.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,X,z,G,be){U===null&&(U=bt);let Fe=G.isMesh&&G.matrixWorld.determinantAffine()<0,_e=mx(S,U,X,z,G);ye.setMaterial(z,Fe);let De=X.index,ze=1;if(z.wireframe===!0){if(De=H.getWireframeAttribute(X),De===void 0)return;ze=2}let at=X.drawRange,At=X.attributes.position,Oe=at.start*ze,Rt=(at.start+at.count)*ze;be!==null&&(Oe=Math.max(Oe,be.start*ze),Rt=Math.min(Rt,(be.start+be.count)*ze)),De!==null?(Oe=Math.max(Oe,0),Rt=Math.min(Rt,De.count)):At!=null&&(Oe=Math.max(Oe,0),Rt=Math.min(Rt,At.count));let hn=Rt-Oe;if(hn<0||hn===1/0)return;ue.setup(G,z,_e,X,De);let qt,Wt=K;if(De!==null&&(qt=b.get(De),Wt=xe,Wt.setIndex(qt)),G.isMesh)z.wireframe===!0?(ye.setLineWidth(z.wireframeLinewidth*Dt()),Wt.setMode(F.LINES)):Wt.setMode(F.TRIANGLES);else if(G.isLine){let Un=z.linewidth;Un===void 0&&(Un=1),ye.setLineWidth(Un*Dt()),G.isLineSegments?Wt.setMode(F.LINES):G.isLineLoop?Wt.setMode(F.LINE_LOOP):Wt.setMode(F.LINE_STRIP)}else G.isPoints?Wt.setMode(F.POINTS):G.isSprite&&Wt.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))Wt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Un=G._multiDrawStarts,Be=G._multiDrawCounts,Vn=G._multiDrawCount,Nt=De?b.get(De).bytesPerElement:1,Sr=qe.get(z).currentProgram.getUniforms();for(let Fn=0;Fn<Vn;Fn++)Sr.setValue(F,"_gl_DrawID",Fn),Wt.render(Un[Fn]/Nt,Be[Fn])}else if(G.isInstancedMesh)Wt.renderInstances(Oe,hn,G.count);else if(X.isInstancedBufferGeometry){let Un=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Be=Math.min(X.instanceCount,Un);Wt.renderInstances(Oe,hn,Be)}else Wt.render(Oe,hn)};function Mp(S,U,X,z){B!==null&&S.isNodeMaterial&&B.setObject(z,S),de===!0&&Q.setState(S,X,!1),S.transparent===!0&&S.side===Zn&&S.forceSinglePass===!1?(S.side=Ln,S.needsUpdate=!0,co(S,U,z),S.side=sr,S.needsUpdate=!0,co(S,U,z),S.side=Zn):co(S,U,z)}this.compile=function(S,U,X=null){X===null&&(X=S),B!==null&&B.renderStart(S,U,X),w=j.get(X),w.init(U),E.push(w),X.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),S!==X&&S.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),B!==null&&B.updateLights(w.state.lightsArray),ke=this.localClippingEnabled,de=Q.init(this.clippingPlanes,ke),de===!0&&Q.setGlobalState(this.clippingPlanes,U),B!==null&&ge.render(w.state.shadowsArray,X,U);let z=new Set;return S.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let be=G.material;if(be)if(Array.isArray(be))for(let Fe=0;Fe<be.length;Fe++){let _e=be[Fe];Mp(_e,X,U,G),z.add(_e)}else Mp(be,X,U,G),z.add(be)}),w=E.pop(),B!==null&&B.renderEnd(),z},this.compileAsync=function(S,U,X=null){let z=this.compile(S,U,X);return new Promise(G=>{function be(){if(z.forEach(function(Fe){let De=qe.get(Fe).currentProgram;(De===void 0||De.isReady())&&z.delete(Fe)}),z.size===0){G(S);return}setTimeout(be,10)}xt.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Uh=null;function fx(S){Uh&&Uh(S)}function bp(){br.stop()}function Sp(){br.start()}let br=new Cm;br.setAnimationLoop(fx),typeof self<"u"&&br.setContext(self),this.setAnimationLoop=function(S){Uh=S,oe.setAnimationLoop(S),S===null?br.stop():br.start()},oe.addEventListener("sessionstart",bp),oe.addEventListener("sessionend",Sp),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;B!==null&&B.renderStart(S,U);let X=oe.enabled===!0&&oe.isPresenting===!0,z=L!==null&&(re===null||X)&&L.begin(R,re);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(U),U=oe.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,U,re),w=j.get(S,E.length),w.init(U),w.state.textureUnits=nt.getTextureUnits(),E.push(w),Ee.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?me.setFromArrayCamera(U):ie.setFromProjectionMatrix(Ee,wi,U.reversedDepth),ke=this.localClippingEnabled,de=Q.init(this.clippingPlanes,ke),T=Me.get(S,x.length),T.init(),x.push(T),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Fe=R.xr.getDepthSensingMesh();Fe!==null&&Fh(Fe,U,-1/0,R.sortObjects)}Fh(S,U,0,R.sortObjects),T.finish(),B!==null&&B.updateLights(w.state.lightsArray),R.sortObjects===!0&&T.sort(Xe,Zt),Tt=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Tt&&P.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),de===!0&&Q.beginShadows();let G=w.state.shadowsArray;if(ge.render(G,S,U),de===!0&&Q.endShadows(),(z&&L.hasRenderPass())===!1){let Fe=T.opaque,_e=T.transmissive;if(w.setupLights(),U.isArrayCamera){let De=U.cameras;if(_e.length>0)for(let ze=0,at=De.length;ze<at;ze++){let At=De[ze];wp(Fe,_e,S,At)}Tt&&P.render(S);for(let ze=0,at=De.length;ze<at;ze++){let At=De[ze];Ep(T,S,At,At.viewport)}}else _e.length>0&&wp(Fe,_e,S,U),Tt&&P.render(S),Ep(T,S,U)}re!==null&&$===0&&(nt.updateMultisampleRenderTarget(re),nt.updateRenderTargetMipmap(re)),z&&L.end(R),S.isScene===!0&&S.onAfterRender(R,S,U),ue.resetDefaultState(),Y=-1,ne=null,E.pop(),E.length>0?(w=E[E.length-1],nt.setTextureUnits(w.state.textureUnits),de===!0&&Q.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,B!==null&&B.renderEnd()};function Fh(S,U,X,z){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)w.pushLight(S),S.castShadow&&w.pushShadow(S);else if(S.isSprite){let Fe=U.isArrayCamera?me:ie;if(!S.frustumCulled||S.intersectsFrustum(Fe)){z&&He.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ee);let _e=ae.update(S),De=S.material;De.visible&&T.push(S,_e,De,X,He.z,null,U)}}else if(S.isMesh||S.isLine||S.isPoints){let Fe=U.isArrayCamera?me:ie;if(!S.frustumCulled||S.intersectsFrustum(Fe)){let _e=ae.update(S),De=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),He.copy(S.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),He.copy(_e.boundingSphere.center)),He.applyMatrix4(S.matrixWorld).applyMatrix4(Ee)),Array.isArray(De)){let ze=_e.groups;for(let at=0,At=ze.length;at<At;at++){let Oe=ze[at],Rt=De[Oe.materialIndex];Rt&&Rt.visible&&T.push(S,_e,Rt,X,He.z,Oe,U)}}else De.visible&&T.push(S,_e,De,X,He.z,null,U)}}}let be=S.children;for(let Fe=0,_e=be.length;Fe<_e;Fe++)Fh(be[Fe],U,X,z)}function Ep(S,U,X,z){let{opaque:G,transmissive:be,transparent:Fe}=S;w.setupLightsView(X),de===!0&&Q.setGlobalState(R.clippingPlanes,X),z&&ye.viewport(se.copy(z)),G.length>0&&Vl(G,U,X),be.length>0&&Vl(be,U,X),Fe.length>0&&Vl(Fe,U,X),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function wp(S,U,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[z.id]===void 0){let Oe=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[z.id]=new Pn(1,1,{generateMipmaps:!0,type:Oe?$i:ii,minFilter:Ds,samples:Math.max(4,Vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}let be=w.state.transmissionRenderTarget[z.id],Fe=z.viewport||se;be.setSize(Fe.z*R.transmissionResolutionScale,Fe.w*R.transmissionResolutionScale);let _e=R.getRenderTarget(),De=R.getActiveCubeFace(),ze=R.getActiveMipmapLevel();R.setRenderTarget(be),R.getClearColor(J),Re=R.getClearAlpha(),Re<1&&R.setClearColor(16777215,.5),R.clear(),Tt&&P.render(X);let at=R.toneMapping;R.toneMapping=ni;let At=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),w.setupLightsView(z),de===!0&&Q.setGlobalState(R.clippingPlanes,z),Vl(S,X,z),nt.updateMultisampleRenderTarget(be),nt.updateRenderTargetMipmap(be),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Rt=0,hn=U.length;Rt<hn;Rt++){let qt=U[Rt],{object:Wt,geometry:Un,material:Be,group:Vn}=qt;if(Be.side===Zn&&Wt.layers.test(z.layers)){let Nt=Be.side;Be.side=Ln,Be.needsUpdate=!0,Tp(Wt,X,z,Un,Be,Vn),Be.side=Nt,Be.needsUpdate=!0,Oe=!0}}Oe===!0&&(nt.updateMultisampleRenderTarget(be),nt.updateRenderTargetMipmap(be))}R.setRenderTarget(_e,De,ze),R.setClearColor(J,Re),At!==void 0&&(z.viewport=At),R.toneMapping=at}function Vl(S,U,X){let z=U.isScene===!0?U.overrideMaterial:null;for(let G=0,be=S.length;G<be;G++){let Fe=S[G],{object:_e,geometry:De,group:ze}=Fe,at=Fe.material;at.allowOverride===!0&&z!==null&&(at=z),_e.layers.test(X.layers)&&Tp(_e,U,X,De,at,ze)}}function Tp(S,U,X,z,G,be){B!==null&&G.isNodeMaterial&&B.setObject(S,G),S.onBeforeRender(R,U,X,z,G,be),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(R,U,X,z,S,be),G.transparent===!0&&G.side===Zn&&G.forceSinglePass===!1?(G.side=Ln,G.needsUpdate=!0,R.renderBufferDirect(X,U,z,G,S,be),G.side=sr,G.needsUpdate=!0,R.renderBufferDirect(X,U,z,G,S,be),G.side=Zn):R.renderBufferDirect(X,U,z,G,S,be),S.onAfterRender(R,U,X,z,G,be)}function Ap(S){let U=0;for(let X of S)X.texture!==null&&U++;return U}function co(S,U,X){U.isScene!==!0&&(U=bt);let z=qe.get(S),G=w.state.lights,be=w.state.shadowsArray,Fe=G.state.version,_e=te.getParameters(S,G.state,be,U,X,w.state.lightProbeGridArray),De=te.getProgramCacheKey(_e),ze=z.programs;z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,z.fog=U.fog;let at=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;z.envMap=A.get(S.envMap||z.environment,at),z.envMapRotation=z.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,ze===void 0&&(S.addEventListener("dispose",zt),ze=new Map,z.programs=ze,z.programVariants=new Map);let At=ze.get(De);if(At!==void 0){if(z.currentProgram===At&&z.lightsStateVersion===Fe)return Cp(S,_e),At}else _e.uniforms=te.getUniforms(S),B!==null&&S.isNodeMaterial&&B.build(S,X,_e),S.onBeforeCompile(_e,R),At=te.acquireProgram(_e,De),ze.set(De,At),z.uniforms=_e.uniforms;let Oe=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Oe.clippingPlanes=Q.uniform),Cp(S,_e),z.needsLights=xx(S),z.lightsStateVersion=Fe,z.needsLights&&(Oe.ambientLightColor.value=G.state.ambient,Oe.lightProbe.value=G.state.probe,Oe.sunLights.value=G.state.sun,Oe.sunLightShadows.value=G.state.sunShadow,Oe.directionalLights.value=G.state.directional,Oe.directionalLightShadows.value=G.state.directionalShadow,Oe.spotLights.value=G.state.spot,Oe.spotLightShadows.value=G.state.spotShadow,Oe.rectAreaLights.value=G.state.rectArea,Oe.ltc_1.value=G.state.rectAreaLTC1,Oe.ltc_2.value=G.state.rectAreaLTC2,Oe.pointLights.value=G.state.point,Oe.pointLightShadows.value=G.state.pointShadow,Oe.hemisphereLights.value=G.state.hemi,Oe.sunShadowMatrix.value=G.state.sunShadowMatrix,Oe.sunShadowCascade.value=G.state.sunShadowCascade,Oe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Oe.spotLightMatrix.value=G.state.spotLightMatrix,Oe.spotLightMap.value=G.state.spotLightMap,Oe.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=Ap(w.state.lightProbeGridArray),z.currentProgram=At,z.uniformsList=null,At}function px(S,U,X,z,G){let be=qe.get(S),Fe=be.currentProgram.id+","+z+","+G,_e=be.programVariants.get(Fe);return _e===void 0?(_e=co(S,U,X),be.programVariants.set(Fe,_e)):(be.currentProgram=_e,be.uniformsList=null,be.outputColorSpace=z,be.toneMapping=G),_e}function Rp(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=Oa.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function Cp(S,U){let X=qe.get(S);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function mx(S,U,X,z,G){U.isScene!==!0&&(U=bt),nt.resetTextureUnits();let be=U.fog,Fe=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?U.environment:null,_e=re===null?R.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Ct.workingColorSpace,De=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,ze=A.get(z.envMap||Fe,De),at=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,At=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Oe=!!X.morphAttributes.position,Rt=!!X.morphAttributes.normal,hn=!!X.morphAttributes.color,qt=ni;z.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(qt=R.toneMapping);let Wt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Un=Wt!==void 0?Wt.length:0,Be=qe.get(z),Vn=w.state.lights;if(de===!0&&(ke===!0||S!==ne)){let Qt=S===ne&&z.id===Y;Q.setState(z,S,Qt)}let Nt=!1,Sr=!1;z.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==Vn.state.version||G.isBatchedMesh&&Be.batching===!1||!G.isBatchedMesh&&Be.batching===!0||G.isBatchedMesh&&Be.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Be.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Be.instancing===!1||!G.isInstancedMesh&&Be.instancing===!0||G.isSkinnedMesh&&Be.skinning===!1||!G.isSkinnedMesh&&Be.skinning===!0||G.isInstancedMesh&&Be.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Be.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Be.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Be.instancingMorph===!1&&G.morphTexture!==null||Be.envMap!==ze||z.fog===!0&&Be.fog!==be||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==Q.numPlanes||Be.numIntersection!==Q.numIntersection)||Be.vertexAlphas!==at||Be.vertexTangents!==At||Be.morphTargets!==Oe||Be.morphNormals!==Rt||Be.morphColors!==hn||Be.morphTargetsCount!==Un||Be.numLightProbeGrids!==Ap(w.state.lightProbeGridArray)?Nt=!0:(Be.outputColorSpace!==_e||Be.toneMapping!==qt)&&(Sr=!0):(Nt=!0,Be.__version=z.version);let Fn=Be.currentProgram;(Nt===!0||Sr===!0)&&(Fn=Sr===!0?px(z,U,G,_e,qt):co(z,U,G),B&&z.isNodeMaterial&&B.onUpdateProgram(z,Fn,Be));let Wl=!1,$s=!1,Er=!1,Pt=Fn.getUniforms(),In=Be.uniforms;if(ye.useProgram(Fn.program)&&(Wl=!0,$s=!0,Er=!0),z.id!==Y&&(Y=z.id,$s=!0),Wl||ne!==S){ye.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Pt.setValue(F,"projectionMatrix",S.projectionMatrix),Pt.setValue(F,"viewMatrix",S.matrixWorldInverse);let En=Pt.map.cameraPosition;En!==void 0&&En.setValue(F,ot.setFromMatrixPosition(S.matrixWorld)),Vt.logarithmicDepthBuffer&&Pt.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Pt.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),ne!==S&&(ne=S,$s=!0,Er=!0)}if(Be.needsLights&&(Vn.state.sunShadowMap.length>0&&Pt.setValue(F,"sunShadowMap",Vn.state.sunShadowMap,nt),Vn.state.directionalShadowMap.length>0&&Pt.setValue(F,"directionalShadowMap",Vn.state.directionalShadowMap,nt),Vn.state.spotShadowMap.length>0&&Pt.setValue(F,"spotShadowMap",Vn.state.spotShadowMap,nt),Vn.state.pointShadowMap.length>0&&Pt.setValue(F,"pointShadowMap",Vn.state.pointShadowMap,nt)),G.isSkinnedMesh){Pt.setOptional(F,G,"bindMatrix"),Pt.setOptional(F,G,"bindMatrixInverse");let Qt=G.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),Pt.setValue(F,"boneTexture",Qt.boneTexture,nt))}G.isBatchedMesh&&(Pt.setOptional(F,G,"batchingTexture"),Pt.setValue(F,"batchingTexture",G._matricesTexture,nt),Pt.setOptional(F,G,"batchingIdTexture"),Pt.setValue(F,"batchingIdTexture",G._indirectTexture,nt),Pt.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&Pt.setValue(F,"batchingColorTexture",G._colorsTexture,nt));let Fi=X.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&ee.update(G,X,Fn),($s||Be.receiveShadow!==G.receiveShadow)&&(Be.receiveShadow=G.receiveShadow,Pt.setValue(F,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&U.environment!==null&&(In.envMapIntensity.value=U.environmentIntensity),In.dfgLUT!==void 0&&(In.dfgLUT.value=Lb()),$s){if(Pt.setValue(F,"toneMappingExposure",R.toneMappingExposure),Be.needsLights&&gx(In,Er),be&&z.fog===!0&&he.refreshFogUniforms(In,be),he.refreshMaterialUniforms(In,z,Ce,$e,w.state.transmissionRenderTarget[S.id]),Be.needsLights&&Be.numLightProbeGrids>0){let Qt=_,En=0;for(let gs of w.state.lightProbeGridArray)gs.texture!==null&&(Qt.textures[En]=gs.texture,Qt.min[En]=gs.boundingBox.min,Qt.max[En]=gs.boundingBox.max,Qt.resolution[En]=gs.resolution,En++);for(let gs in Qt)Qt[gs].length=En;In.probesSH.value=Qt.textures,In.probesMin.value=Qt.min,In.probesMax.value=Qt.max,In.probesResolution.value=Qt.resolution}Oa.upload(F,Rp(Be),In,nt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Oa.upload(F,Rp(Be),In,nt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Pt.setValue(F,"center",G.center),Pt.setValue(F,"modelViewMatrix",G.modelViewMatrix),Pt.setValue(F,"normalMatrix",G.normalMatrix),Pt.setValue(F,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let Qt=z.uniformsGroups;for(let En=0,gs=Qt.length;En<gs;En++){let Pp=Qt[En];Ve.update(Pp,Fn),Ve.bind(Pp,Fn)}}return Fn}function gx(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.sunLights.needsUpdate=U,S.sunLightShadows.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function xx(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(S,U,X){let z=qe.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),qe.get(S.texture).__webglTexture=U,qe.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let X=qe.get(S);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,X=0){re=S,Z=U,$=X;let z=null,G=!1,be=!1;if(S){let _e=qe.get(S);if(_e.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(F.FRAMEBUFFER,_e.__webglFramebuffer),se.copy(S.viewport),Ne.copy(S.scissor),Ze=S.scissorTest,ye.viewport(se),ye.scissor(Ne),ye.setScissorTest(Ze),Y=-1;return}else if(_e.__webglFramebuffer===void 0)nt.setupRenderTarget(S);else if(_e.__hasExternalTextures)nt.rebindTextures(S,qe.get(S.texture).__webglTexture,qe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let at=S.depthTexture;if(_e.__boundDepthTexture!==at){if(at!==null&&qe.has(at)&&(S.width!==at.image.width||S.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(S)}}let De=S.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(be=!0);let ze=qe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ze[U])?z=ze[U][X]:z=ze[U],G=!0):S.samples>0&&nt.useMultisampledRTT(S)===!1?z=qe.get(S).__webglMultisampledFramebuffer:Array.isArray(ze)?z=ze[X]:z=ze,se.copy(S.viewport),Ne.copy(S.scissor),Ze=S.scissorTest}else se.copy(Je).multiplyScalar(Ce).floor(),Ne.copy(ft).multiplyScalar(Ce).floor(),Ze=Mt;if(X!==0&&(z=V),ye.bindFramebuffer(F.FRAMEBUFFER,z)&&ye.drawBuffers(S,z),ye.viewport(se),ye.scissor(Ne),ye.setScissorTest(Ze),G){let _e=qe.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,_e.__webglTexture,X)}else if(be){let _e=U;for(let De=0;De<S.textures.length;De++){let ze=qe.get(S.textures[De]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+De,ze.__webglTexture,X,_e)}}else if(S!==null&&X!==0){let _e=qe.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_e.__webglTexture,X)}Y=-1};function Ip(S){let U=qe.get(S);return(U.__readFormat!==S.format||U.__readType!==S.type)&&(U.__readFormat=S.format,U.__readType=S.type,U.__formatReadable=Vt.textureFormatReadable(S.format),U.__typeReadable=Vt.textureTypeReadable(S.type)),U}this.readRenderTargetPixels=function(S,U,X,z,G,be,Fe,_e=0){if(!(S&&S.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=qe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Fe!==void 0&&(De=De[Fe],Array.isArray(De)&&(De=De[0])),De){ye.bindFramebuffer(F.FRAMEBUFFER,De);try{let ze=S.textures[_e],at=ze.format,At=ze.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_e);let Oe=Ip(ze);if(Oe.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-z&&X>=0&&X<=S.height-G&&F.readPixels(U,X,z,G,le.convert(at),le.convert(At),be)}finally{let ze=re!==null?qe.get(re).__webglFramebuffer:null;ye.bindFramebuffer(F.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(S,U,X,z,G,be,Fe,_e=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=qe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Fe!==void 0&&(De=De[Fe],Array.isArray(De)&&(De=De[0])),De)if(U>=0&&U<=S.width-z&&X>=0&&X<=S.height-G){ye.bindFramebuffer(F.FRAMEBUFFER,De);let ze=S.textures[_e],at=ze.format,At=ze.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_e);let Oe=Ip(ze);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Rt),F.bufferData(F.PIXEL_PACK_BUFFER,be.byteLength,F.STREAM_READ),F.readPixels(U,X,z,G,le.convert(at),le.convert(At),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let hn=re!==null?qe.get(re).__webglFramebuffer:null;ye.bindFramebuffer(F.FRAMEBUFFER,hn);let qt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await J0(F,qt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Rt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,be),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Rt),F.deleteSync(qt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,X=0){let z=Math.pow(2,-X),G=Math.floor(S.image.width*z),be=Math.floor(S.image.height*z),Fe=U!==null?U.x:0,_e=U!==null?U.y:0;nt.setTexture2D(S,0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,Fe,_e,G,be),ye.unbindTexture()},this.copyTextureToTexture=function(S,U,X=null,z=null,G=0,be=0){let Fe,_e,De,ze,at,At,Oe,Rt,hn,qt=S.isCompressedTexture?S.mipmaps[be]:S.image;if(X!==null)Fe=X.max.x-X.min.x,_e=X.max.y-X.min.y,De=X.isBox3?X.max.z-X.min.z:1,ze=X.min.x,at=X.min.y,At=X.isBox3?X.min.z:0;else{let Pt=Math.pow(2,-G);Fe=Math.floor(qt.width*Pt),_e=Math.floor(qt.height*Pt),S.isDataArrayTexture?De=qt.depth:S.isData3DTexture?De=Math.floor(qt.depth*Pt):De=1,ze=0,at=0,At=0}z!==null?(Oe=z.x,Rt=z.y,hn=z.z):(Oe=0,Rt=0,hn=0);let Wt=le.convert(U.format),Un=le.convert(U.type),Be;U.isData3DTexture?(nt.setTexture3D(U,0),Be=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(nt.setTexture2DArray(U,0),Be=F.TEXTURE_2D_ARRAY):(nt.setTexture2D(U,0),Be=F.TEXTURE_2D),ye.activeTexture(F.TEXTURE0),ye.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),ye.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ye.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let Vn=ye.getParameter(F.UNPACK_ROW_LENGTH),Nt=ye.getParameter(F.UNPACK_IMAGE_HEIGHT),Sr=ye.getParameter(F.UNPACK_SKIP_PIXELS),Fn=ye.getParameter(F.UNPACK_SKIP_ROWS),Wl=ye.getParameter(F.UNPACK_SKIP_IMAGES);ye.pixelStorei(F.UNPACK_ROW_LENGTH,qt.width),ye.pixelStorei(F.UNPACK_IMAGE_HEIGHT,qt.height),ye.pixelStorei(F.UNPACK_SKIP_PIXELS,ze),ye.pixelStorei(F.UNPACK_SKIP_ROWS,at),ye.pixelStorei(F.UNPACK_SKIP_IMAGES,At);let $s=S.isDataArrayTexture||S.isData3DTexture,Er=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let Pt=qe.get(S),In=qe.get(U),Fi=qe.get(Pt.__renderTarget),Qt=qe.get(In.__renderTarget);ye.bindFramebuffer(F.READ_FRAMEBUFFER,Fi.__webglFramebuffer),ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let En=0;En<De;En++)$s&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qe.get(S).__webglTexture,G,At+En),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qe.get(U).__webglTexture,be,hn+En)),F.blitFramebuffer(ze,at,ze+Fe,at+_e,Oe,Rt,Oe+Fe,Rt+_e,F.DEPTH_BUFFER_BIT,F.NEAREST);ye.bindFramebuffer(F.READ_FRAMEBUFFER,null),ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(G!==0||S.isRenderTargetTexture||qe.has(S)){let Pt=qe.get(S),In=qe.get(U);ye.bindFramebuffer(F.READ_FRAMEBUFFER,D),ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,W);for(let Fi=0;Fi<De;Fi++)$s?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pt.__webglTexture,G,At+Fi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Pt.__webglTexture,G),Er?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,In.__webglTexture,be,hn+Fi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,In.__webglTexture,be),G!==0?F.blitFramebuffer(ze,at,ze+Fe,at+_e,Oe,Rt,Oe+Fe,Rt+_e,F.COLOR_BUFFER_BIT,F.NEAREST):Er?F.copyTexSubImage3D(Be,be,Oe,Rt,hn+Fi,ze,at,Fe,_e):F.copyTexSubImage2D(Be,be,Oe,Rt,ze,at,Fe,_e);ye.bindFramebuffer(F.READ_FRAMEBUFFER,null),ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Er?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(Be,be,Oe,Rt,hn,Fe,_e,De,Wt,Un,qt.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Be,be,Oe,Rt,hn,Fe,_e,De,Wt,qt.data):F.texSubImage3D(Be,be,Oe,Rt,hn,Fe,_e,De,Wt,Un,qt):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,be,Oe,Rt,Fe,_e,Wt,Un,qt.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,be,Oe,Rt,qt.width,qt.height,Wt,qt.data):F.texSubImage2D(F.TEXTURE_2D,be,Oe,Rt,Fe,_e,Wt,Un,qt);ye.pixelStorei(F.UNPACK_ROW_LENGTH,Vn),ye.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Nt),ye.pixelStorei(F.UNPACK_SKIP_PIXELS,Sr),ye.pixelStorei(F.UNPACK_SKIP_ROWS,Fn),ye.pixelStorei(F.UNPACK_SKIP_IMAGES,Wl),be===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(Be),ye.unbindTexture()},this.initRenderTarget=function(S){qe.get(S).__webglFramebuffer===void 0&&nt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?nt.setTextureCube(S,0):S.isData3DTexture?nt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?nt.setTexture2DArray(S,0):nt.setTexture2D(S,0),ye.unbindTexture()},this.resetState=function(){Z=0,$=0,re=null,ye.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};var ce=n=>document.querySelector(n),Ot=(n,e,t)=>Math.max(e,Math.min(t,n)),fe=(n,e)=>n+Math.random()*(e-n);var tn=n=>n[Math.floor(Math.random()*n.length)],Ci=(n,e,t)=>n+(e-n)*t;function Yd(n,e,t){let i=e-n;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return n+i*t}function ht(n,e){let t=n<0;n=Math.abs(n);let i=e??(n<100&&n%1?2:0);return(t?"-":"")+"\u20BA"+n.toLocaleString("tr-TR",{minimumFractionDigits:i,maximumFractionDigits:i})}function nn(n){return String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e])}var C={S:null,running:!1,paused:!1,settings:{shadows:2,scale:1,volume:.6,edgeScroll:!1,camSpeed:1},mode:"play"},Db=document.getElementById("game"),Gt=new Wd({canvas:Db,antialias:!0,powerPreference:"high-performance"});Gt.setPixelRatio(Math.min(window.devicePixelRatio,2));Gt.shadowMap.enabled=!0;Gt.shadowMap.type=Nr;Gt.toneMapping=jo;Gt.toneMappingExposure=.9;Gt.outputColorSpace=fn;var Ke=new Hi,os=new cn(42,1,.3,900);function Zd(){let n=window.innerWidth,e=window.innerHeight;Gt.setPixelRatio(Math.min(window.devicePixelRatio,2)*C.settings.scale),Gt.setSize(n,e,!1),os.aspect=n/e,os.updateProjectionMatrix()}window.addEventListener("resize",Zd);var uf=new Map;function O(n,e={}){let t=n+"|"+JSON.stringify(e);return uf.has(t)||uf.set(t,new it({color:n,roughness:.75,metalness:0,...e})),uf.get(t)}function pe(n,e,t=0,i=0,s=0,r=!0,a=!0){let o=new mn(n,e);return o.position.set(t,i,s),o.castShadow=r,o.receiveShadow=a,o}var Ha=new Map;function $t(n,e,t){let i=`b${n},${e},${t}`;return Ha.has(i)||Ha.set(i,new zn(n,e,t)),Ha.get(i)}function Ii(n,e,t,i=16){let s=`c${n},${e},${t},${i}`;return Ha.has(s)||Ha.set(s,new Gi(n,e,t,i)),Ha.get(s)}function N(n,e,t,i,s=0,r=0,a=0,o=!0){return pe($t(n,e,t),i,s,r,a,o)}function je(n,e,t,i,s,r=0,a=0,o=0){return pe(Ii(n,e,t,i),s,r,a,o)}function Ht(n,e,t,i=null){let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"),n,e);let r=new ko(s);return r.colorSpace=fn,r.anisotropy=8,i&&(r.wrapS=r.wrapT=js,r.repeat.set(i[0],i[1])),r}function qi(n,e,t,i,s=.08){for(let r=0;r<i;r++){let a=Math.random()<.5?0:255;n.fillStyle=`rgba(${a},${a},${a},${Math.random()*s})`,n.fillRect(Math.random()*e,Math.random()*t,1+Math.random()*2,1+Math.random()*2)}}var kt={};function zm(){kt.grass=Ht(512,512,(n,e,t)=>{n.fillStyle="#5f8f3e",n.fillRect(0,0,e,t);for(let i=0;i<9e3;i++){let s=60+Math.random()*60;n.strokeStyle=`rgba(${s},${110+Math.random()*60},${30+Math.random()*30},.55)`;let r=Math.random()*e,a=Math.random()*t;n.beginPath(),n.moveTo(r,a),n.lineTo(r+Math.random()*3-1.5,a-3-Math.random()*5),n.stroke()}for(let i=0;i<40;i++)n.fillStyle=`rgba(90,70,40,${Math.random()*.12})`,n.beginPath(),n.arc(Math.random()*e,Math.random()*t,10+Math.random()*30,0,7),n.fill()},[1,1]),kt.asphalt=Ht(512,512,(n,e,t)=>{n.fillStyle="#3b3e44",n.fillRect(0,0,e,t),qi(n,e,t,3e4,.18);for(let i=0;i<6;i++){n.strokeStyle="rgba(20,20,22,.35)",n.lineWidth=1.5,n.beginPath();let s=Math.random()*e,r=Math.random()*t;n.moveTo(s,r);for(let a=0;a<8;a++)s+=fe(-30,30),r+=fe(-30,30),n.lineTo(s,r);n.stroke()}},[1,1]),kt.sidewalk=Ht(256,256,(n,e,t)=>{n.fillStyle="#cfc8ba",n.fillRect(0,0,e,t),qi(n,e,t,8e3,.12),n.strokeStyle="rgba(90,80,70,.35)",n.lineWidth=3;for(let i=0;i<=2;i++)n.beginPath(),n.moveTo(0,i*128),n.lineTo(e,i*128),n.stroke(),n.beginPath(),n.moveTo(i*128,0),n.lineTo(i*128,t),n.stroke()},[1,1]),kt.dock=Ht(256,256,(n,e,t)=>{n.fillStyle="#8d8f93",n.fillRect(0,0,e,t),qi(n,e,t,12e3,.16)},[1,1]),kt.brick=Ht(256,256,(n,e,t)=>{n.fillStyle="#d8cfc3",n.fillRect(0,0,e,t);let i=256/9;for(let s=0;s<9;s++)for(let r=-1;r<5;r++){let a=r*64+s%2*32,o=s*i,l=.85+Math.random()*.25;n.fillStyle=`rgb(${Math.round(166*l)},${Math.round(90*l)},${Math.round(63*l)})`,n.fillRect(a+2,o+2,60,i-4)}qi(n,e,t,5e3,.1)},[1,1]),kt.plaster=Ht(256,256,(n,e,t)=>{n.fillStyle="#ffffff",n.fillRect(0,0,e,t),qi(n,e,t,9e3,.05)},[1,1]),kt.floors={beton:Ht(256,256,(n,e,t)=>{n.fillStyle="#a9a8a3",n.fillRect(0,0,e,t),qi(n,e,t,15e3,.12),n.strokeStyle="rgba(0,0,0,.18)",n.strokeRect(0,0,e,t)}),fayans:Ht(256,256,(n,e,t)=>{n.fillStyle="#eeeae3",n.fillRect(0,0,e,t),qi(n,e,t,3e3,.04),n.strokeStyle="rgba(120,110,100,.35)",n.lineWidth=3,n.strokeRect(0,0,e,t),n.beginPath(),n.moveTo(e/2,0),n.lineTo(e/2,t),n.moveTo(0,t/2),n.lineTo(e,t/2),n.lineWidth=2,n.stroke()}),parke:Ht(256,256,(n,e,t)=>{for(let i=0;i<8;i++){let s=.85+Math.random()*.25;n.fillStyle=`rgb(${Math.round(176*s)},${Math.round(124*s)},${Math.round(78*s)})`,n.fillRect(0,i*32,e,32),n.fillStyle="rgba(60,35,15,.4)",n.fillRect(0,i*32,e,2),n.fillRect(i*97%200+20,i*32,2,32)}for(let i=0;i<300;i++){n.strokeStyle="rgba(90,55,25,.12)",n.beginPath();let s=Math.random()*t;n.moveTo(0,s),n.lineTo(e,s+fe(-2,2)),n.stroke()}}),damali:Ht(256,256,(n,e,t)=>{n.fillStyle="#f2efe8",n.fillRect(0,0,e,t),n.fillStyle="#2f3540",n.fillRect(0,0,128,128),n.fillRect(128,128,128,128),qi(n,e,t,3e3,.05)}),mermer:Ht(256,256,(n,e,t)=>{n.fillStyle="#f3f1ee",n.fillRect(0,0,e,t);for(let i=0;i<14;i++){n.strokeStyle=`rgba(120,120,130,${.08+Math.random()*.15})`,n.lineWidth=.5+Math.random()*1.5,n.beginPath();let s=Math.random()*e,r=0;for(n.moveTo(s,r);r<t;)s+=fe(-14,14),r+=fe(8,20),n.lineTo(s,r);n.stroke()}n.strokeStyle="rgba(140,140,150,.3)",n.strokeRect(0,0,e,t)})},kt.asphaltTile=Ht(128,128,(n,e,t)=>{n.fillStyle="#44474d",n.fillRect(0,0,e,t),qi(n,e,t,6e3,.2)}),kt.grassTile=Ht(128,128,(n,e,t)=>{n.fillStyle="#5f9a40",n.fillRect(0,0,e,t);for(let i=0;i<1500;i++){n.strokeStyle=`rgba(${60+Math.random()*50},${120+Math.random()*60},40,.6)`;let s=Math.random()*e,r=Math.random()*t;n.beginPath(),n.moveTo(s,r),n.lineTo(s+fe(-1,1),r-3-Math.random()*4),n.stroke()}}),kt.paver=Ht(128,128,(n,e,t)=>{n.fillStyle="#b9a58c",n.fillRect(0,0,e,t),n.strokeStyle="rgba(70,55,40,.45)",n.lineWidth=3;for(let i=0;i<4;i++){n.beginPath(),n.moveTo(0,i*32),n.lineTo(e,i*32),n.stroke();for(let s=0;s<3;s++){let r=s*64+i%2*32;n.beginPath(),n.moveTo(r,i*32),n.lineTo(r,i*32+32),n.stroke()}}qi(n,e,t,2500,.1)}),kt.staffSign=Ht(256,96,n=>{n.fillStyle="#2c3038",n.fillRect(0,0,256,96),n.fillStyle="#f2c230",n.font="800 34px sans-serif",n.textAlign="center",n.fillText("PERSONEL",128,60)}),kt.cardboard=Ht(128,128,(n,e,t)=>{n.fillStyle="#c59a66",n.fillRect(0,0,e,t),qi(n,e,t,2500,.1),n.fillStyle="#b5884f",n.fillRect(0,56,e,16)})}var Gr=null,qd=null;function Ri(n,e=.12,t="sine",i=.08,s=0,r=0){try{Gr||(Gr=new(window.AudioContext||window.webkitAudioContext),qd=Gr.createGain(),qd.connect(Gr.destination)),qd.gain.value=C.settings.volume;let a=Gr.currentTime+s,o=Gr.createOscillator(),l=Gr.createGain();o.type=t,o.frequency.setValueAtTime(n,a),r&&o.frequency.exponentialRampToValueAtTime(n*r,a+e),l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(i,a+.01),l.gain.exponentialRampToValueAtTime(1e-4,a+e),o.connect(l).connect(qd),o.start(a),o.stop(a+e+.05)}catch{}}var Ge={click(){Ri(900,.04,"triangle",.05)},cash(){Ri(1568,.07,"sine",.06),Ri(2093,.16,"sine",.05,.06)},place(){Ri(180,.09,"triangle",.09),Ri(260,.08,"sine",.06,.04)},bad(){Ri(200,.18,"triangle",.07,0,.6)},level(){[523,659,784,1046].forEach((n,e)=>Ri(n,.22,"triangle",.07,e*.09))},truck(){Ri(70,.6,"sawtooth",.025,0,1.4)},stock(){Ri(520,.05,"triangle",.05),Ri(700,.07,"triangle",.04,.05)},open(){Ri(660,.12,"sine",.06),Ri(880,.16,"sine",.06,.1)}},Kn=window.mmNative||null;var Hm={build:'<path d="M14.5 4.5l5 5L9 20H4v-5L14.5 4.5z"/><path d="M12.5 6.5l5 5"/>',hammer:'<path d="M15 12l-8.5 8.5a2.1 2.1 0 01-3-3L12 9"/><path d="M17.6 15L22 10.6"/><path d="M20.9 11.7l-1.3-1.3a2 2 0 01-.6-1.4V7.9l-2.3-2.3A5.6 5.6 0 0012.9 4H9.9l.9.8a6.2 6.2 0 012.2 4.6v1.6l2 2h1.2a2 2 0 011.4.6l1.3 1.3"/>',box:'<path d="M21 8l-9-5-9 5v8l9 5 9-5V8z"/><path d="M3.3 7.6L12 12.5l8.7-4.9"/><path d="M12 22V12.5"/>',truck:'<path d="M3 6h11v10H3z"/><path d="M14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',shelf:'<rect x="3" y="3" width="18" height="18" rx="1.5"/><path d="M3 9h18M3 15h18"/><path d="M7 6v0M11 6v0M7 12v0M13 12v0M8 18v0"/>',users:'<path d="M16 20v-1.5a3.5 3.5 0 00-3.5-3.5h-5A3.5 3.5 0 004 18.5V20"/><circle cx="10" cy="8" r="3.5"/><path d="M20 20v-1.5a3.5 3.5 0 00-2.5-3.3M15.5 4.6a3.5 3.5 0 010 6.8"/>',map:'<path d="M9 4L3 6.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5L9 4z"/><path d="M9 4v13.5M15 6.5V20"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>',door:'<path d="M5 21V4a1 1 0 011-1h12a1 1 0 011 1v17"/><path d="M3 21h18"/><circle cx="15" cy="12" r=".8"/>',coin:'<circle cx="12" cy="12" r="9"/><path d="M14.8 9.2A3 3 0 0012.2 8H11a2 2 0 000 4h2a2 2 0 010 4h-1.4a3 3 0 01-2.6-1.4M12 6.5V8M12 16v1.5"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 016-6h4a6 6 0 016 6v1"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',rotate:'<path d="M20 11a8 8 0 10-2.3 5.7"/><path d="M20 4v7h-7"/>',move:'<path d="M12 2v20M2 12h20"/><path d="M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3"/>',trash:'<path d="M4 7h16M10 11v6M14 11v6"/><path d="M5 7l1 13a1 1 0 001 1h10a1 1 0 001-1l1-13"/><path d="M9 7V4h6v3"/>',paint:'<path d="M18 4H5a1 1 0 00-1 1v4a1 1 0 001 1h13a1 1 0 001-1V5a1 1 0 00-1-1z"/><path d="M19 7h1.5a1 1 0 011 1v3a1 1 0 01-1 1H12v3"/><rect x="10.5" y="15" width="3" height="6" rx="1"/>',wall:'<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 9.3h18M3 14.6h18M9 4v5.3M15 4v5.3M6 9.3v5.3M12 9.3v5.3M18 9.3v5.3M9 14.6V20M15 14.6V20"/>',window:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 3v18M4 12h16"/>',floor:'<path d="M3 15l9 5 9-5-9-5-9 5z"/><path d="M7.5 12.5l9 5M16.5 12.5l-9 5"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',alert:'<path d="M12 3l10 18H2L12 3z"/><path d="M12 10v4.5M12 17.5v.01"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',play:'<path d="M7 4.5v15l12-7.5-12-7.5z"/>',pause:'<path d="M8 5v14M16 5v14"/>',refresh:'<path d="M20 12a8 8 0 01-14.3 4.9M4 12A8 8 0 0118.3 7.1"/><path d="M18.5 3v4.5H14M5.5 21v-4.5H10"/>',download:'<path d="M12 4v11M7 10.5l5 5 5-5"/><path d="M4 19h16"/>',cart:'<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3.5h3l2.4 11.2a1.5 1.5 0 001.5 1.2h8.4a1.5 1.5 0 001.4-1.1L21 8H6.3"/>',broom:'<path d="M14 3l-3.5 8"/><path d="M7.5 11h6l3 10h-12l3-10z"/><path d="M9.5 15.5L9 21M12.5 15.5l.5 5.5"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6l8-3z"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="1.5"/><path d="M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2M3 13h18"/>',register:'<rect x="3" y="11" width="18" height="9" rx="1"/><path d="M6 11V6h7v5M15 8h4v3"/><path d="M7 15h2M11 15h2M15 15h2"/>',van:'<path d="M2 7h12v9H2z"/><path d="M14 9.5h4.5L21 13v3h-7"/><circle cx="6" cy="17" r="1.8"/><circle cx="17" cy="17" r="1.8"/>',warehouse:'<path d="M3 21V9l9-5 9 5v12"/><path d="M7 21v-8h10v8M7 17h10"/>',tag:'<path d="M3 12V4a1 1 0 011-1h8l9 9-9 9-9-9z"/><circle cx="7.5" cy="7.5" r="1.2"/>',bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',layers:'<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',moon:'<path d="M20 14.5A8 8 0 119.5 4a6.5 6.5 0 0010.5 10.5z"/>',question:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.3a2.6 2.6 0 015 .9c0 1.8-2.5 2.3-2.5 3.8M12 17v.01"/>',smile:'<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 007 0M9 9.5v.01M15 9.5v.01"/>',frown:'<circle cx="12" cy="12" r="9"/><path d="M8.5 16a4.5 4.5 0 017 0M9 9.5v.01M15 9.5v.01"/>',angry:'<circle cx="12" cy="12" r="9"/><path d="M8.5 16a4.5 4.5 0 017 0M8 8.5l2.5 1.5M16 8.5L13.5 10"/>',nomoney:'<circle cx="12" cy="12" r="9"/><path d="M14.5 9.3A2.5 2.5 0 0012.3 8H11a2 2 0 000 4h2a2 2 0 010 4h-1.2a2.5 2.5 0 01-2.3-1.3"/><path d="M5.6 5.6l12.8 12.8"/>',hourglass:'<path d="M6 3h12M6 21h12M7 3v3.5a5 5 0 005 5 5 5 0 005-5V3M7 21v-3.5a5 5 0 015-5 5 5 0 015 5V21"/>',save:'<path d="M5 3h11l3 3v14a1 1 0 01-1 1H6a1 1 0 01-1-1V3z"/><path d="M8 3v5h7V3M8 21v-7h8v7"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',exit:'<path d="M15 4h4a1 1 0 011 1v14a1 1 0 01-1 1h-4"/><path d="M10 17l-5-5 5-5M5 12h11"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',cursor:'<path d="M5 3l14 7-6 2-2 6L5 3z"/>',grid:'<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/>',lamp:'<path d="M9 2h6l3 7H6l3-7z"/><path d="M12 9v11M8 21h8"/>',tree:'<path d="M12 22v-6"/><path d="M12 2l6 9h-3l4 5H5l4-5H6l6-9z"/>',snow:'<path d="M12 2v20M3.5 7l17 10M20.5 7l-17 10"/>',pause_c:'<circle cx="12" cy="12" r="9"/><path d="M10 9v6M14 9v6"/>',levelup:'<path d="M12 19V5M5 12l7-7 7 7"/>',thief:'<path d="M4 9.5C4 6 7.6 3 12 3s8 3 8 6.5"/><path d="M3 10h18v3H3z"/><circle cx="8.5" cy="11.5" r=".8"/><circle cx="15.5" cy="11.5" r=".8"/><path d="M7 17c1.5 2 8.5 2 10 0"/>',image:'<rect x="3" y="4" width="18" height="16" rx="1.5"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="M21 16l-5-5-9 9"/>',stairs:'<path d="M3 20h5v-5h5v-5h5V5h3"/>',car:'<path d="M5 16H3v-4l2-5h12l3 5v4h-2"/><circle cx="7.5" cy="16.5" r="1.8"/><circle cx="16.5" cy="16.5" r="1.8"/><path d="M9.5 16.5h5M5 12h14"/>',palette:'<path d="M12 3a9 9 0 100 18c1.1 0 1.6-.8 1.6-1.6 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-.9.7-1.6 1.6-1.6H16a5 5 0 005-5C21 6.6 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',up:'<path d="M6 15l6-6 6 6"/>',down:'<path d="M6 9l6 6 6-6"/>',roof:'<path d="M3 12l9-7 9 7"/><path d="M6 10v9h12v-9"/>',chevron:'<path d="M9 6l6 6-6 6"/>',wifi:'<path d="M2 8.5a15 15 0 0120 0M5 12a10 10 0 0114 0M8.5 15.5a5 5 0 017 0M12 19v.01"/>'};function Se(n,e=20,t=""){return`<svg class="ico ${t}" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${Hm[n]||Hm.info}</svg>`}var hl="2.1.0";var ff=["2,3","3,3","4,3","2,4","3,4","4,4"];function pf(n){return Math.round(3500*Math.pow(1.38,n-ff.length)/50)*50}var ut=3,jt=2.8,on=3,Gm=6e3,mf={kuru:{name:"Kuru g\u0131da"},temizlik:{name:"Temizlik & bak\u0131m"},icecek:{name:"\u0130\xE7ecek"},sut:{name:"S\xFCt \xFCr\xFCnleri"},donuk:{name:"Dondurulmu\u015F"},manav:{name:"Manav"},firin:{name:"F\u0131r\u0131n"},sarkuteri:{name:"\u015Eark\xFCteri"},kitap:{name:"Kitap & k\u0131rtasiye"},oyuncak:{name:"Oyuncak"},giyim:{name:"Giyim"},ayakkabi:{name:"Ayakkab\u0131"},spor:{name:"Spor"},bahce:{name:"Bah\xE7e"},elektronik:{name:"Elektronik"},tv:{name:"Televizyon"},beyaz:{name:"Beyaz e\u015Fya"},mobilya:{name:"Mobilya"},arac:{name:"Bisiklet & scooter"},otomobil:{name:"Otomobil"}},si=[{id:"ekmek",name:"Ekmek",cat:"firin",cost:3,base:7,level:1,shape:"loaf",c1:14263131,c2:11893301,box:20,demand:1.6},{id:"elma",name:"Elma",cat:"manav",cost:2,base:5,level:1,shape:"fruit",c1:13119535,c2:5934892,box:30,demand:1.2},{id:"domates",name:"Domates",cat:"manav",cost:2.5,base:6,level:1,shape:"fruit",c1:14696747,c2:4160042,box:30,demand:1.1},{id:"su",name:"Su (1,5 L)",cat:"icecek",cost:1.5,base:4,level:1,shape:"bottle",c1:10474738,c2:1994680,box:24,demand:1.4},{id:"kola",name:"Kola",cat:"icecek",cost:4,base:9,level:1,shape:"can",c1:11739178,c2:15658734,box:24,demand:1},{id:"makarna",name:"Makarna",cat:"kuru",cost:4,base:9,level:1,shape:"box",c1:2775992,c2:15911244,box:20,demand:1},{id:"cips",name:"Cips",cat:"kuru",cost:5,base:12,level:1,shape:"bag",c1:15905076,c2:13779756,box:20,demand:1},{id:"sut",name:"S\xFCt",cat:"sut",cost:6,base:13,level:2,shape:"carton",c1:16185074,c2:3112920,box:20,demand:1.2},{id:"yogurt",name:"Yo\u011Furt",cat:"sut",cost:8,base:17,level:2,shape:"tub",c1:16053487,c2:3842906,box:16,demand:.9},{id:"pirinc",name:"Pirin\xE7",cat:"kuru",cost:9,base:19,level:2,shape:"bag",c1:15854816,c2:9071419,box:16,demand:.7},{id:"muz",name:"Muz",cat:"manav",cost:5,base:11,level:3,shape:"banana",c1:15913546,c2:7035434,box:24,demand:.9},{id:"deterjan",name:"Deterjan",cat:"temizlik",cost:25,base:52,level:3,shape:"jug",c1:3122118,c2:16777215,box:8,demand:.5},{id:"cikolata",name:"\xC7ikolata",cat:"kuru",cost:6,base:14,level:3,shape:"bar",c1:5977120,c2:14201420,box:30,demand:1},{id:"peynir",name:"Beyaz peynir",cat:"sut",cost:30,base:62,level:4,shape:"tub",c1:16513778,c2:2907816,box:10,demand:.6},{id:"dondurma",name:"Dondurma",cat:"donuk",cost:12,base:26,level:4,shape:"tub",c1:16237526,c2:8011421,box:12,demand:.8},{id:"meyvesuyu",name:"Meyve suyu",cat:"icecek",cost:6,base:14,level:4,shape:"carton",c1:15964715,c2:3968316,box:20,demand:.8},{id:"simit",name:"Simit",cat:"firin",cost:3,base:8,level:5,shape:"ring",c1:12155452,c2:7027994,box:30,demand:1},{id:"sampuan",name:"\u015Eampuan",cat:"temizlik",cost:18,base:39,level:5,shape:"bottle",c1:9329617,c2:16777215,box:12,demand:.5},{id:"sucuk",name:"Sucuk",cat:"sarkuteri",cost:45,base:95,level:5,shape:"sausage",c1:9054750,c2:14205850,box:10,demand:.6},{id:"kitap",name:"Roman",cat:"kitap",cost:40,base:90,level:5,shape:"book",c1:2775992,c2:15921126,box:12,demand:.5},{id:"defter",name:"Defter",cat:"kitap",cost:12,base:28,level:5,shape:"notebook",c1:16742981,c2:15921126,box:20,demand:.6},{id:"pizza",name:"Donuk pizza",cat:"donuk",cost:22,base:48,level:6,shape:"flatbox",c1:13056811,c2:15913546,box:10,demand:.6},{id:"kahve",name:"Kahve",cat:"kuru",cost:40,base:85,level:6,shape:"jar",c1:4860954,c2:13213802,box:12,demand:.5},{id:"tisort",name:"Ti\u015F\xF6rt",cat:"giyim",cost:60,base:140,level:6,shape:"shirt",c1:4176047,c2:16777215,box:12,demand:.6},{id:"pelus",name:"Pelu\u015F ay\u0131",cat:"oyuncak",cost:50,base:120,level:6,shape:"plush",c1:11565647,c2:15913648,box:8,demand:.5},{id:"oyuncakaraba",name:"Oyuncak araba",cat:"oyuncak",cost:35,base:85,level:6,shape:"toycar",c1:13777980,c2:2895928,box:12,demand:.6},{id:"zeytin",name:"Zeytin",cat:"sarkuteri",cost:35,base:75,level:7,shape:"jar",c1:3095074,c2:14201420,box:12,demand:.6},{id:"cay",name:"\xC7ay",cat:"kuru",cost:35,base:72,level:7,shape:"box",c1:12597547,c2:15786688,box:12,demand:.7},{id:"tereyag",name:"Tereya\u011F\u0131",cat:"sut",cost:45,base:92,level:7,shape:"bar",c1:16179338,c2:13015852,box:12,demand:.4},{id:"kot",name:"Kot pantolon",cat:"giyim",cost:140,base:320,level:7,shape:"jeans",c1:3100550,c2:10269654,box:8,demand:.4},{id:"yapiseti",name:"Yap\u0131 seti",cat:"oyuncak",cost:90,base:210,level:7,shape:"box",c1:15905076,c2:13777980,box:8,demand:.4},{id:"saksicicek",name:"Saks\u0131 \xE7i\xE7e\u011Fi",cat:"bahce",cost:30,base:70,level:7,shape:"potplant",c1:12871487,c2:15228277,box:10,demand:.5},{id:"tohum",name:"Tohum paketi",cat:"bahce",cost:8,base:20,level:7,shape:"seeds",c1:6989903,c2:15921126,box:30,demand:.5},{id:"havlu",name:"Ka\u011F\u0131t havlu",cat:"temizlik",cost:20,base:44,level:8,shape:"roll",c1:16777215,c2:8370150,box:12,demand:.6},{id:"enerji",name:"Enerji i\xE7ece\u011Fi",cat:"icecek",cost:10,base:24,level:8,shape:"can",c1:1776420,c2:8187978,box:24,demand:.6},{id:"ayakkabi",name:"Spor ayakkab\u0131",cat:"ayakkabi",cost:300,base:690,level:8,shape:"shoe",c1:15921906,c2:16739125,box:6,demand:.35},{id:"top",name:"Futbol topu",cat:"spor",cost:70,base:160,level:8,shape:"ball",c1:16185078,c2:2236962,box:10,demand:.4},{id:"mont",name:"Mont",cat:"giyim",cost:450,base:990,level:9,shape:"jacket",c1:2895928,c2:16747586,box:6,demand:.3},{id:"kulaklik",name:"Kulakl\u0131k",cat:"elektronik",cost:250,base:560,level:9,shape:"headphones",c1:1908775,c2:12633290,box:8,demand:.35},{id:"raket",name:"Tenis raketi",cat:"spor",cost:220,base:490,level:9,shape:"racket",c1:2775992,c2:15913546,box:6,demand:.25},{id:"dambil",name:"Damb\u0131l seti",cat:"spor",cost:180,base:420,level:9,shape:"dumbbell",c1:2895928,c2:10133931,box:6,demand:.25},{id:"sandalye",name:"Sandalye",cat:"mobilya",cost:600,base:1400,level:10,shape:"chair",c1:11040586,c2:2895928,box:4,demand:.2},{id:"mikrodalga",name:"Mikrodalga",cat:"beyaz",cost:1400,base:3100,level:10,shape:"microwave",c1:15330543,c2:1908775,box:2,demand:.15},{id:"telefon",name:"Ak\u0131ll\u0131 telefon",cat:"elektronik",cost:5200,base:11e3,level:11,shape:"phone",c1:1908775,c2:5213943,box:4,demand:.12},{id:"masa",name:"Yemek masas\u0131",cat:"mobilya",cost:2200,base:4900,level:11,shape:"table",c1:11896922,c2:7293484,box:2,demand:.1},{id:"tv",name:"Televizyon",cat:"tv",cost:6500,base:13900,level:12,shape:"tv",c1:1382171,c2:5213943,box:2,demand:.1},{id:"tablet",name:"Tablet",cat:"elektronik",cost:4200,base:9200,level:12,shape:"tablet",c1:12633290,c2:1908775,box:4,demand:.1},{id:"camasir",name:"\xC7ama\u015F\u0131r makinesi",cat:"beyaz",cost:6800,base:14500,level:12,shape:"washer",c1:16054008,c2:2895928,box:1,demand:.08},{id:"bisiklet",name:"Bisiklet",cat:"arac",cost:3500,base:7900,level:12,shape:"bicycle",c1:13777980,c2:2895928,box:2,demand:.1},{id:"laptop",name:"Diz\xFCst\xFC bilgisayar",cat:"elektronik",cost:11e3,base:23500,level:13,shape:"laptop",c1:10133931,c2:1908775,box:2,demand:.07},{id:"kanepe",name:"Kanepe",cat:"mobilya",cost:9e3,base:19500,level:13,shape:"sofa",c1:6056896,c2:2895928,box:1,demand:.06},{id:"scooter",name:"Elektrikli scooter",cat:"arac",cost:7e3,base:15500,level:14,shape:"scooter",c1:2895928,c2:4176047,box:2,demand:.07},{id:"otomobil",name:"Otomobil",cat:"otomobil",cost:42e4,base:69e4,level:16,shape:"auto",c1:12597547,c2:1910323,box:1,demand:.02}],Mn=Object.fromEntries(si.map(n=>[n.id,n])),Vm=1e3,Wm=[{id:"raf",name:"Raflar",icon:"shelf"},{id:"sogutma",name:"So\u011Futucular",icon:"snow"},{id:"ozel",name:"\xD6zel reyonlar",icon:"tag"},{id:"kasa",name:"Kasa",icon:"register"},{id:"depo",name:"Depo",icon:"box"},{id:"personel",name:"Personel",icon:"briefcase"},{id:"dekor",name:"Dekorasyon",icon:"star"},{id:"duvardekor",name:"Duvar s\xFCsleri",icon:"image"},{id:"isik",name:"Ayd\u0131nlatma",icon:"lamp"},{id:"dis",name:"D\u0131\u015F mekan",icon:"tree"},{id:"kat",name:"Kat ge\xE7i\u015Fleri",icon:"stairs"}],Yt=n=>({kind:"shelf",...n}),Ga=[Yt({id:"marketraf",cat:"raf",name:"Market raf\u0131",price:250,level:1,w:2,d:1,accepts:["kuru","temizlik"],cap:40,model:"gondola"}),Yt({id:"uzunraf",cat:"raf",name:"Uzun market raf\u0131",price:420,level:3,w:3,d:1,accepts:["kuru","temizlik"],cap:64,model:"gondola"}),Yt({id:"duvarraf",cat:"raf",name:"Duvar raf\u0131",price:300,level:2,w:2,d:1,accepts:["kuru","temizlik","kitap","oyuncak"],cap:50,model:"wallshelf",wall:!0}),Yt({id:"sepetstand",cat:"raf",name:"Sepet stand",price:120,level:2,w:1,d:1,accepts:["kuru","oyuncak","spor"],cap:24,model:"bin",decor:.5}),Yt({id:"manav",cat:"raf",name:"Manav tezg\xE2h\u0131",price:350,level:1,w:2,d:1,accepts:["manav"],cap:60,model:"produce"}),Yt({id:"firin",cat:"raf",name:"Ekmek stand\u0131",price:300,level:1,w:2,d:1,accepts:["firin"],cap:40,model:"bakery"}),Yt({id:"bahcestand",cat:"raf",name:"Bah\xE7e stand\u0131",price:380,level:7,w:2,d:1,accepts:["bahce","manav"],cap:36,model:"tiered",decor:1}),Yt({id:"icecekdolap",cat:"sogutma",name:"\u0130\xE7ecek dolab\u0131",price:600,level:1,w:2,d:1,accepts:["icecek"],cap:48,model:"fridge"}),Yt({id:"sutdolap",cat:"sogutma",name:"S\xFCt reyonu dolab\u0131",price:650,level:2,w:2,d:1,accepts:["sut","icecek"],cap:40,model:"chiller"}),Yt({id:"dondurucu",cat:"sogutma",name:"Sand\u0131k dondurucu",price:800,level:4,w:2,d:1,accepts:["donuk"],cap:36,model:"chest"}),Yt({id:"dikdondurucu",cat:"sogutma",name:"Dik dondurucu",price:950,level:6,w:2,d:1,accepts:["donuk"],cap:44,model:"fridge",frost:!0}),Yt({id:"sarkuteri",cat:"sogutma",name:"\u015Eark\xFCteri vitrini",price:1100,level:5,w:2,d:1,accepts:["sarkuteri","sut"],cap:30,model:"deli",decor:1}),Yt({id:"kitaplik",cat:"ozel",name:"Kitapl\u0131k",price:450,level:5,w:2,d:1,accepts:["kitap"],cap:48,model:"bookcase",decor:1}),Yt({id:"oyuncakraf",cat:"ozel",name:"Oyuncak raf\u0131",price:480,level:6,w:2,d:1,accepts:["oyuncak"],cap:30,model:"gondola",tint:15905076}),Yt({id:"askilik",cat:"ozel",name:"Yuvarlak ask\u0131l\u0131k",price:400,level:6,w:2,d:2,accepts:["giyim"],cap:24,model:"roundrack"}),Yt({id:"duvaraskilik",cat:"ozel",name:"Duvar ask\u0131l\u0131\u011F\u0131",price:350,level:6,w:2,d:1,accepts:["giyim"],cap:16,model:"wallrack",wall:!0}),Yt({id:"manken",cat:"ozel",name:"Manken",price:300,level:7,w:1,d:1,accepts:["giyim"],cap:4,model:"mannequin",decor:1.5}),Yt({id:"ayakkabiraf",cat:"ozel",name:"Ayakkab\u0131 raf\u0131",price:520,level:8,w:2,d:1,accepts:["ayakkabi"],cap:24,model:"shoerack"}),Yt({id:"sporraf",cat:"ozel",name:"Spor reyonu",price:560,level:8,w:2,d:1,accepts:["spor"],cap:24,model:"gondola",tint:2775992}),Yt({id:"elektronikmasa",cat:"ozel",name:"Elektronik masas\u0131",price:900,level:9,w:2,d:1,accepts:["elektronik"],cap:12,model:"techtable",decor:1}),Yt({id:"camvitrin",cat:"ozel",name:"Cam vitrin",price:1400,level:11,w:2,d:1,accepts:["elektronik"],cap:16,model:"glasscase",decor:1.5}),Yt({id:"tvduvar",cat:"ozel",name:"TV duvar\u0131",price:2200,level:12,w:3,d:1,accepts:["tv"],cap:6,model:"tvwall",wall:!0,decor:1}),Yt({id:"beyazplatform",cat:"ozel",name:"Beyaz e\u015Fya platformu",price:1500,level:10,w:2,d:2,accepts:["beyaz"],cap:4,model:"platform"}),Yt({id:"mobilyaplatform",cat:"ozel",name:"Mobilya platformu",price:2400,level:10,w:3,d:3,accepts:["mobilya"],cap:4,model:"platform",rug:!0,decor:1}),Yt({id:"bisikletraf",cat:"ozel",name:"Bisiklet stand\u0131",price:1600,level:12,w:3,d:1,accepts:["arac"],cap:4,model:"bikerack"}),Yt({id:"arabaplatform",cat:"ozel",name:"Otomobil platformu",price:25e3,level:16,w:3,d:5,accepts:["otomobil"],cap:1,model:"carpad",decor:2}),{id:"kasa",cat:"kasa",name:"Kasa bankosu",price:500,level:1,w:2,d:1,kind:"register",model:"register"},{id:"selfkasa",cat:"kasa",name:"Self servis kasa",price:1800,level:6,w:1,d:1,kind:"selfcheck",model:"selfcheck"},{id:"deporaf",cat:"depo",name:"Depo raf\u0131",price:300,level:1,w:2,d:1,kind:"storage",cap:120,model:"rack"},{id:"yuksekdepo",cat:"depo",name:"Y\xFCksek depo raf\u0131",price:650,level:4,w:3,d:1,kind:"storage",cap:240,model:"rack",tall:!0},{id:"palet",cat:"depo",name:"Palet istif alan\u0131",price:700,level:5,w:2,d:2,kind:"storage",cap:320,model:"pallet"},{id:"mudurmasa",cat:"personel",name:"M\xFCd\xFCr masas\u0131",price:600,level:3,w:2,d:1,kind:"desk",model:"desk"},{id:"finansmasa",cat:"personel",name:"Finans masas\u0131",price:900,level:9,w:2,d:1,kind:"findesk",model:"desk",tint:3126144},{id:"copkutu",cat:"personel",name:"\xC7\xF6p kutusu",price:40,level:1,w:1,d:1,kind:"bin",model:"trashbin"},{id:"konteyner",cat:"personel",name:"\xC7\xF6p konteyneri",price:250,level:2,w:2,d:1,kind:"dumpster",model:"dumpster"},{id:"kamera",cat:"personel",name:"G\xFCvenlik kameras\u0131",price:350,level:4,w:1,d:1,kind:"camera",model:"camera",walk:!0,ceil:!0},{id:"guvenlikkapi",cat:"personel",name:"G\xFCvenlik kap\u0131s\u0131",price:900,level:5,w:2,d:1,kind:"gate",model:"gate",walk:!0},{id:"bitki",cat:"dekor",name:"Saks\u0131 bitkisi",price:60,level:1,w:1,d:1,kind:"decor",decor:2,model:"plant"},{id:"buyukbitki",cat:"dekor",name:"B\xFCy\xFCk bitki",price:150,level:2,w:1,d:1,kind:"decor",decor:3,model:"plant",big:!0},{id:"palmiye",cat:"dekor",name:"Palmiye",price:320,level:4,w:1,d:1,kind:"decor",decor:4,model:"palm"},{id:"paraagaci",cat:"dekor",name:"Para a\u011Fac\u0131",price:5e3,level:8,w:1,d:1,kind:"decor",decor:3,model:"moneytree",bonus:.02},{id:"kampanya",cat:"dekor",name:"Kampanya stand\u0131",price:400,level:3,w:1,d:1,kind:"decor",decor:3,model:"promo"},{id:"banko",cat:"dekor",name:"Bekleme bank\u0131",price:120,level:2,w:2,d:1,kind:"decor",decor:1,model:"bench"},{id:"kafemasa",cat:"dekor",name:"Kafe masas\u0131",price:380,level:4,w:2,d:2,kind:"decor",decor:3,model:"cafe"},{id:"hali",cat:"dekor",name:"Hal\u0131",price:220,level:3,w:2,d:3,kind:"decor",decor:2.5,model:"rug",walk:!0},{id:"sutun",cat:"dekor",name:"Mermer s\xFCtun",price:600,level:6,w:1,d:1,kind:"decor",decor:3,model:"column"},{id:"heykel",cat:"dekor",name:"Heykel",price:1800,level:8,w:1,d:1,kind:"decor",decor:6,model:"statue"},{id:"akvaryum",cat:"dekor",name:"Akvaryum",price:2500,level:9,w:2,d:1,kind:"decor",decor:7,model:"aquarium"},{id:"havuz",cat:"dekor",name:"S\xFCs havuzu",price:3200,level:10,w:2,d:2,kind:"decor",decor:9,model:"fountain"},{id:"yilbasi",cat:"dekor",name:"Y\u0131lba\u015F\u0131 a\u011Fac\u0131",price:900,level:5,w:1,d:1,kind:"decor",decor:5,model:"xmas"},{id:"balon",cat:"dekor",name:"Balon s\xFCs\xFC",price:90,level:2,w:1,d:1,kind:"decor",decor:1.5,model:"balloons"},{id:"poster",cat:"duvardekor",name:"Poster",price:80,level:1,w:1,d:1,kind:"decor",decor:1.5,model:"poster",wall:!0,walk:!0},{id:"tablo",cat:"duvardekor",name:"Tablo",price:260,level:3,w:2,d:1,kind:"decor",decor:3,model:"painting",wall:!0,walk:!0},{id:"saat",cat:"duvardekor",name:"Duvar saati",price:150,level:2,w:1,d:1,kind:"decor",decor:1.5,model:"clock",wall:!0,walk:!0},{id:"neon",cat:"duvardekor",name:"Neon tabela",price:700,level:5,w:2,d:1,kind:"decor",decor:4,model:"neon",wall:!0,walk:!0},{id:"ekran",cat:"duvardekor",name:"Reklam ekran\u0131",price:1600,level:8,w:2,d:1,kind:"decor",decor:5,model:"screen",wall:!0,walk:!0},{id:"lamba",cat:"isik",name:"Ayakl\u0131 lamba",price:120,level:1,w:1,d:1,kind:"light",decor:1,model:"floorlamp"},{id:"tavanlamba",cat:"isik",name:"Tavan lambas\u0131",price:180,level:2,w:1,d:1,kind:"light",decor:1.5,model:"pendant",walk:!0,ceil:!0},{id:"avize",cat:"isik",name:"Avize",price:1200,level:7,w:1,d:1,kind:"light",decor:5,model:"chandelier",walk:!0,ceil:!0},{id:"sokaklamba",cat:"isik",name:"Sokak lambas\u0131",price:220,level:2,w:1,d:1,kind:"light",decor:1,model:"streetlamp",outdoor:!0},{id:"parkyeri",cat:"dis",name:"Park yeri",price:150,level:1,w:2,d:4,kind:"parking",model:"parking",walk:!0,asphalt:!0},{id:"agac",cat:"dis",name:"A\u011Fa\xE7",price:180,level:1,w:1,d:1,kind:"decor",decor:2,model:"tree"},{id:"cali",cat:"dis",name:"\xC7al\u0131",price:60,level:1,w:1,d:1,kind:"decor",decor:1,model:"bush"},{id:"cit",cat:"dis",name:"\xC7it",price:30,level:1,w:1,d:1,kind:"decor",decor:.3,model:"fence"},{id:"cicek",cat:"dis",name:"\xC7i\xE7eklik",price:90,level:1,w:2,d:1,kind:"decor",decor:2,model:"planter"},{id:"bayrak",cat:"dis",name:"Bayrak dire\u011Fi",price:350,level:3,w:1,d:1,kind:"decor",decor:2,model:"flag"},{id:"reklam",cat:"dis",name:"Reklam panosu",price:1500,level:5,w:2,d:1,kind:"decor",decor:4,appeal:10,model:"billboard"},{id:"totem",cat:"dis",name:"Market totemi",price:2500,level:7,w:1,d:1,kind:"decor",decor:3,appeal:15,model:"totem"},{id:"merdiven",cat:"kat",name:"Merdiven",price:1200,level:4,w:2,d:5,kind:"stairs",model:"stairs"},{id:"yuruyen",cat:"kat",name:"Y\xFCr\xFCyen merdiven",price:4500,level:8,w:2,d:5,kind:"stairs",model:"escalator",fast:!0},{id:"asansor",cat:"kat",name:"Asans\xF6r",price:6e3,level:10,w:2,d:2,kind:"elevator",model:"elevator"}],Xt=Object.fromEntries(Ga.map(n=>[n.id,n])),Fs=[{id:"siva",name:"S\u0131va duvar",price:20,level:1,color:15722716},{id:"tugla",name:"Tu\u011Fla duvar",price:32,level:1,color:10902079,tex:"brick"},{id:"beton",name:"Br\xFCt beton",price:28,level:2,color:10987948,tex:"concrete"},{id:"ahsap",name:"Ah\u015Fap kaplama",price:45,level:4,color:11040586,tex:"wood"},{id:"cam",name:"Cam duvar",price:70,level:3,color:12575733,glass:!0}],gf=[{id:"kapi",name:"Kap\u0131",price:180,level:1,kind:"door",span:1,who:"cs"},{id:"otokapi",name:"Otomatik cam kap\u0131",price:650,level:1,kind:"door",span:2,who:"cs"},{id:"personelkapi",name:"Personel kap\u0131s\u0131",price:220,level:1,kind:"door",span:1,who:"s",staff:!0},{id:"garajkapi",name:"Garaj kap\u0131s\u0131 (y\xFCkleme)",price:1400,level:1,kind:"door",span:3,who:"s",garage:!0},{id:"pencere",name:"Pencere",price:90,level:1,kind:"window",span:1},{id:"vitrin",name:"Vitrin cam\u0131",price:160,level:2,kind:"window",span:1,big:!0}],Vr=Object.fromEntries(gf.map(n=>[n.id,n])),xf=[{id:"beton",name:"Beton",price:3,level:1,decor:0},{id:"fayans",name:"Beyaz fayans",price:6,level:1,decor:.8},{id:"parke",name:"Ah\u015Fap parke",price:9,level:2,decor:1.5},{id:"damali",name:"Damal\u0131 karo",price:8,level:2,decor:1.2},{id:"hali",name:"Hal\u0131 kaplama",price:11,level:3,decor:1.8},{id:"mermer",name:"Mermer",price:16,level:5,decor:2.5},{id:"kaldirim",name:"Kilit ta\u015F\u0131",price:5,level:1,decor:.5,outdoor:!0},{id:"cim",name:"\xC7im",price:2,level:1,decor:.8,outdoor:!0},{id:"asfalt",name:"Asfalt (ara\xE7 yolu)",price:4,level:1,decor:-.3,outdoor:!0,road:!0}],Kd=Object.fromEntries(xf.map(n=>[n.id,n])),$m=12,Xm=[15722716,16777215,14280434,16046534,14477520,15917737,2964042,9059118,4025175,16742981],ul=[{id:"kasiyer",name:"Kasiyer",hire:200,wage:6,level:1,needs:"register",desc:"Bo\u015F bir kasada durup \xF6demeleri al\u0131r."},{id:"reyon",name:"Reyon g\xF6revlisi",hire:200,wage:6,level:1,needs:null,desc:"Depodan \xFCr\xFCn al\u0131p bo\u015Falan raflar\u0131 doldurur."},{id:"sofor",name:"\u015Eof\xF6r",hire:300,wage:8,level:1,needs:null,desc:"Minib\xFCsle rampadaki kolileri garaja getirir."},{id:"temizlik",name:"Temizlik\xE7i",hire:200,wage:5,level:2,needs:"dumpster",desc:"Yerdeki \xE7\xF6pleri toplar. \xC7\xF6p konteyneri gerekir."},{id:"mudur",name:"M\xFCd\xFCr",hire:400,wage:12,level:3,needs:"desk",desc:"Depo hedefinin alt\u0131na d\xFC\u015Fen \xFCr\xFCnleri otomatik sipari\u015F eder."},{id:"guvenlik",name:"G\xFCvenlik g\xF6revlisi",hire:300,wage:9,level:4,needs:null,desc:"H\u0131rs\u0131zlar\u0131 yakalar. Kamera ve g\xFCvenlik kap\u0131s\u0131yla daha etkili."},{id:"finans",name:"Finans temsilcisi",hire:400,wage:12,level:9,needs:"findesk",desc:"Pahal\u0131 \xFCr\xFCn alan m\xFC\u015Fterilere kredi verir; sat\u0131\u015Fa %8 faiz eklenir."}],ar=Object.fromEntries(ul.map(n=>[n.id,n])),Wr=[{id:"minibus",name:"Minib\xFCs",cap:160,price:0,level:1,speed:9},{id:"kamyonet",name:"Kamyonet",cap:360,price:6e3,level:5,speed:10},{id:"kamyon",name:"Kamyon",cap:800,price:18e3,level:10,speed:11}],Va=[{id:"price",name:"Fiyatlar",w:.18,tip:"Fiyatlar piyasa fiyat\u0131na yak\u0131nsa y\xFCkselir"},{id:"stock",name:"\xDCr\xFCn bulma",w:.22,tip:"M\xFC\u015Fteri arad\u0131\u011F\u0131 \xFCr\xFCn\xFC rafta bulabildi mi"},{id:"variety",name:"\xC7e\u015Fitlilik",w:.1,tip:"Raflardaki farkl\u0131 \xFCr\xFCn say\u0131s\u0131"},{id:"clean",name:"Temizlik",w:.14,tip:"Yerdeki \xE7\xF6p miktar\u0131"},{id:"decor",name:"Dekorasyon",w:.14,tip:"M\xFC\u015Fterilerin gezdi\u011Fi karelerin dekor de\u011Feri"},{id:"wait",name:"Kasa bekleme",w:.14,tip:"Kasada bekleme s\xFCresi"},{id:"parking",name:"Otopark",w:.08,tip:"Arabal\u0131 m\xFC\u015Fteriler park yeri bulabildi mi"}],fl=10,Jd=.25;function pl(n){return Math.round(220*Math.pow(n,1.55))}var qm=["Ay\u015Fe","Mehmet","Zeynep","Ali","Elif","Can","Deniz","Emre","Selin","Burak","Ece","Kerem","Derya","Mert","Ceren","Onur","Nazl\u0131","Tolga","\u0130rem","Yusuf","Sena","Hakan","Duru","Arda","Melis","Bar\u0131\u015F","Gizem","O\u011Fuz","Pelin","Kaan"],Ym=["Y\u0131lmaz","Kaya","Demir","\u015Eahin","\xC7elik","Y\u0131ld\u0131z","Ayd\u0131n","\xD6zt\xFCrk","Arslan","Do\u011Fan","K\u0131l\u0131\xE7","Aslan","Ko\xE7","Kurt","Polat"];var ls=3584,vt=(n,e)=>e*64+n,cr=(n,e,t)=>t*ls+e*64+n,Gn=(n,e)=>n>=0&&e>=0&&n<64&&e<56;function kb(n,e){let t=Math.floor((n-8)/8),i=Math.floor((e-4)/8);return t<0||i<0||t>=6||i>=5?null:t+","+i}function _i(n,e){let t=kb(n,e);return!!t&&C.S.chunks.includes(t)}function vf(n){if(C.S.chunks.includes(n))return!1;let[e,t]=n.split(",").map(Number);return[[1,0],[-1,0],[0,1],[0,-1]].some(([i,s])=>C.S.chunks.includes(e+i+","+(t+s)))}var Nb=(n,e)=>e>=44&&e<=45,An=Array.from({length:ut},()=>new Int32Array(ls)),ds=Array.from({length:ut},()=>new Int32Array(ls)),Mi=Array.from({length:ut},()=>new Set),Ut=new Map;function Qd(n,e,t,i,s=0){return t===n+1?`v,${t},${e},${s}`:t===n-1?`v,${n},${e},${s}`:i===e+1?`h,${n},${i},${s}`:i===e-1?`h,${n},${e},${s}`:null}function kn(n){let[e,t,i,s]=n.split(",");return{t:e,x:+t,z:+i,l:+(s||0)}}function Pi(n,e,t,i,s=0,r="c"){let a=Ut.get(Qd(n,e,t,i,s));if(!a)return!1;if(!a.open)return!0;let o=Vr[a.open.id];return!(o&&o.kind==="door"&&o.who.includes(r))}function Ub(n){let{t:e,x:t,z:i}=kn(n);return e==="h"?[[t,i-1],[t,i]]:[[t-1,i],[t,i]]}function th(n){let{l:e}=kn(n);return Ub(n).some(([t,i])=>Gn(t,i)&&_i(t,i)&&(e===0||sn.has(`${t},${i},${e}`)))}var sn=new Map;function Yi(n,e,t=0){if(!Gn(n,e))return!1;let i=vt(n,e);return An[t][i]?!1:t===0?e>=46?!1:Nb(n,e)||_i(n,e):_i(n,e)&&sn.has(`${n},${e},${t}`)&&!Mi[t].has(i)}function Fb(n,e,t,i,s,r){if(!Yi(t,i,s))return!1;let a=t-n,o=i-e;return a&&o?!(!Yi(n+a,e,s)||!Yi(n,e+o,s)||Pi(n,e,n+a,e,s,r)||Pi(n+a,e,t,i,s,r)||Pi(n,e,n,e+o,s,r)||Pi(n,e+o,t,i,s,r)):!Pi(n,e,t,i,s,r)}var lr=new Map;function Zm(n){lr.clear();for(let e of n)lr.has(e.a)||lr.set(e.a,[]),lr.has(e.b)||lr.set(e.b,[]),lr.get(e.a).push({to:e.b,cost:e.cost}),lr.get(e.b).push({to:e.a,cost:e.cost})}var _f=ls*ut,Ob=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]],or=new Float32Array(_f),jd=new Int32Array(_f),ml=new Uint8Array(_f);function Km(n,e,t,i,s,r,a="c"){if(n=Ot(n,0,63),e=Ot(e,0,55),n===i&&e===s&&t===r)return[];if(!Gn(i,s)||!Yi(i,s,r))return null;or.fill(1/0),jd.fill(-1),ml.fill(0);let o=[],l=(m,y)=>{o.push([m,y]);let M=o.length-1;for(;M>0;){let _=M-1>>1;if(o[_][0]<=o[M][0])break;[o[_],o[M]]=[o[M],o[_]],M=_}},c=()=>{let m=o[0],y=o.pop();if(o.length){o[0]=y;let M=0;for(;;){let _=2*M+1,T=_+1,w=M;if(_<o.length&&o[_][0]<o[w][0]&&(w=_),T<o.length&&o[T][0]<o[w][0]&&(w=T),w===M)break;[o[w],o[M]]=[o[M],o[w]],M=w}}return m},d=(m,y,M)=>{let _=Math.abs(m-i),T=Math.abs(y-s);return _+T-.586*Math.min(_,T)+Math.abs(M-r)*3},h=cr(n,e,t),u=cr(i,s,r);or[h]=0,l(d(n,e,t),h);let f=!1,g=0;for(;o.length&&g++<16e3;){let[,m]=c();if(ml[m])continue;if(ml[m]=1,m===u){f=!0;break}let y=m/ls|0,M=m-y*ls,_=M%64,T=M/64|0;for(let[x,E,L]of Ob){let R=_+x,k=T+E;if(!Gn(R,k))continue;let B=cr(R,k,y);if(ml[B]||!Fb(_,T,R,k,y,a))continue;let V=or[m]+L;V<or[B]&&(or[B]=V,jd[B]=m,l(V+d(R,k,y),B))}let w=lr.get(m);if(w)for(let{to:x,cost:E}of w){if(ml[x])continue;let L=x/ls|0,R=x-L*ls,k=R%64,B=R/64|0;if(!Yi(k,B,L))continue;let V=or[m]+E;V<or[x]&&(or[x]=V,jd[x]=m,l(V+d(k,B,L),x))}}if(!f)return null;let v=[],p=u;for(;p!==h;){let m=p/ls|0,y=p-m*ls;v.push([y%64,y/64|0,m]),p=jd[p]}return v.reverse()}var yf=(n,e)=>Gn(n,e)&&sn.get(`${n},${e},0`)==="asfalt"&&!An[0][vt(n,e)];function Mf(){let n=[];for(let e=0;e<64;e++)yf(e,43)&&_i(e,43)&&n.push([e,43]);return n}function nh(n,e){let t=(r,a)=>a*64+r,i=new Map,s=[n];for(i.set(t(...n),null);s.length;){let[r,a]=s.shift();if(r===e[0]&&a===e[1]){let o=[],l=t(r,a);for(;l!==null;)o.push([l%64,l/64|0]),l=i.get(l);return o.reverse()}for(let[o,l]of[[1,0],[-1,0],[0,1],[0,-1]]){let c=r+o,d=a+l,h=t(c,d);i.has(h)||!yf(c,d)||Pi(r,a,c,d,0,"v")||(i.set(h,t(r,a)),s.push([c,d]))}}return null}function Jm(){let n=new Set,e=Mf();for(e.forEach(([t,i])=>n.add(i*64+t));e.length;){let[t,i]=e.shift();for(let[s,r]of[[1,0],[-1,0],[0,1],[0,-1]]){let a=t+s,o=i+r,l=o*64+a;n.has(l)||!yf(a,o)||Pi(t,i,a,o,0,"v")||(n.add(l),e.push([a,o]))}}return n}var Xa=[[0,1],[1,0],[0,-1],[-1,0]];function bf(n,e,t,i){let s=i%2?n.d:n.w,r=i%2?n.w:n.d,a=[];for(let o=0;o<s;o++)for(let l=0;l<r;l++)a.push([e+o,t+l]);return{cells:a,fw:s,fd:r}}function jm(n,e,t,i,s=0){let{cells:r}=bf(n,e,t,i),a=new Set(r.map(l=>l.join(","))),o=n.walk?ds:An;if(n.kind==="parking"&&s>0)return"Park yeri zemin katta olur";if(n.outdoor&&s>0)return"Bu e\u015Fya d\u0131\u015Far\u0131da kullan\u0131l\u0131r";for(let[l,c]of r){if(!Gn(l,c)||!_i(l,c))return"Arsan\u0131n d\u0131\u015F\u0131nda";let d=vt(l,c);if(s>0&&(!sn.has(`${l},${c},${s}`)||Mi[s].has(d)))return"Bu katta zemin yok";if(o[s][d])return"Buras\u0131 dolu";if(n.asphalt&&sn.get(`${l},${c},0`)!=="asfalt")return"Park yeri asfalt \xFCzerine yap\u0131l\u0131r";if(a.has(l+1+","+c)&&Ut.has(Qd(l,c,l+1,c,s))||a.has(l+","+(c+1))&&Ut.has(Qd(l,c,l,c+1,s)))return"Duvar engelliyor"}if(n.wall){let[l,c]=Xa[i];if(!r.every(([h,u])=>a.has(h-l+","+(u-c))||Ut.has(Qd(h,u,h-l,u-c,s))))return"Arkas\u0131 bir duvara dayanmal\u0131"}if(n.kind==="stairs"){if(s+1>=ut)return"En \xFCst kattas\u0131n";for(let[l,c]of r)if(An[s+1][vt(l,c)])return"\xDCst katta e\u015Fya var"}if(n.kind==="elevator"){for(let l=s+1;l<ut;l++)for(let[c,d]of r)if(An[l][vt(c,d)])return"\xDCst katta e\u015Fya var"}return null}function Zi(n){let[e,t]=Xa[n.rot],i=new Set(n.cells.map(s=>s.join(",")));return n.cells.map(([s,r])=>[s+e,r+t,s,r]).filter(s=>!i.has(s[0]+","+s[1])&&!Pi(s[2],s[3],s[0],s[1],n.level||0,"s")).map(s=>[s[0],s[1]])}function gl(n){let[e,t]=Xa[n.rot],i=new Set(n.cells.map(s=>s.join(",")));return n.cells.map(([s,r])=>[s-e,r-t,s,r]).filter(s=>!i.has(s[0]+","+s[1])&&!Pi(s[2],s[3],s[0],s[1],n.level||0,"s")).map(s=>[s[0],s[1]])}function xl(n){let e=new Set(n.cells.map(i=>i.join(","))),t=[];for(let[i,s]of n.cells)for(let[r,a]of[[1,0],[-1,0],[0,1],[0,-1]]){let o=i+r+","+(s+a);!e.has(o)&&!Pi(i,s,i+r,s+a,n.level||0,"s")&&t.push([i+r,s+a])}return t}function eg(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new pn;l.morphTargetsRelative=o;let c=0;for(let d=0;d<n.length;++d){let h=n[d],u=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(h.attributes[g]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in h.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(h.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,d),c+=g}}if(t){let d=0,h=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+d);d+=n[u].attributes.position.count}l.setIndex(h)}for(let d in r){let h=Qm(r[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,h)}for(let d in a){let h=a[d][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let u=0;u<h;++u){let f=[];for(let v=0;v<a[d].length;++v)f.push(a[d][v][u]);let g=Qm(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(g)}}}return l}function Qm(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let d=n[c];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*t}let a=new e(r),o=new Wn(a,t,i),l=0;for(let c=0;c<n.length;++c){let d=n[c];if(d.isInterleavedBufferAttribute){let h=l/t;for(let u=0,f=d.count;u<f;u++)for(let g=0;g<t;g++){let v=d.getComponent(u,g);o.setComponent(u+h,g,v)}}else a.set(d.array,l);l+=d.count*t}return s!==void 0&&(o.gpuType=s),o}function Bb(n,e){let t=n.index?n.toNonIndexed():n,i=new tt(e),s=t.attributes.position.count,r=new Float32Array(s*3);for(let a=0;a<s;a++)r[a*3]=i.r,r[a*3+1]=i.g,r[a*3+2]=i.b;return t.setAttribute("color",new Wn(r,3)),t.attributes.uv&&t.deleteAttribute("uv"),t.attributes.uv1&&t.deleteAttribute("uv1"),t}var q=(n,e=0,t=0,i=0,s=0,r=0,a=0,o=1,l=1,c=1)=>(n.applyMatrix4(new It().compose(new I(e,t,i),new Qn().setFromEuler(new gi(s,r,a)),new I(o,l,c))),n),we=(n,e,t)=>new zn(n,e,t),_t=(n,e,t,i=14)=>new Gi(n,e,t,i),Li=(n,e=12,t=10)=>new gn(n,e,t),Sf=new Map;function _l(n){if(Sf.has(n))return Sf.get(n);let e=Mn[n],t=e.c1,i=e.c2,s=[],r=(d,h)=>s.push(Bb(d,h)),a=1908775,o=10133931,l=1579292;switch(e.shape){case"box":r(q(we(.13,.2,.06),0,.1),t),r(q(we(.132,.06,.062),0,.12),i);break;case"bag":r(q(_t(.075,.08,.2,8),0,.1,0,0,0,0,1,1,.45),t),r(q(we(.15,.025,.02),0,.205),i),r(q(we(.09,.07,.072),0,.09),i);break;case"bottle":r(q(_t(.038,.04,.2,12),0,.1),t),r(q(_t(.016,.034,.06,12),0,.23),t),r(q(_t(.017,.017,.025,10),0,.27),i),r(q(_t(.041,.041,.07,12),0,.1),i);break;case"can":r(q(_t(.033,.033,.12,14),0,.06),t),r(q(_t(.03,.033,.01,14),0,.125),13620184),r(q(_t(.0335,.0335,.03,14),0,.07),i);break;case"carton":r(q(we(.07,.17,.07),0,.085),t),r(q(_t(0,.05,.04,4,1),0,.19,0,0,Math.PI/4),t),r(q(we(.072,.06,.072),0,.09),i);break;case"tub":r(q(_t(.06,.05,.08,16),0,.04),t),r(q(_t(.063,.063,.012,16),0,.085),i);break;case"jar":r(q(_t(.045,.045,.13,14),0,.065),t),r(q(_t(.042,.042,.03,14),0,.145),i),r(q(_t(.046,.046,.05,14),0,.07),i);break;case"jug":r(q(we(.12,.2,.08),0,.1),t),r(q(_t(.02,.02,.03,10),-.03,.215),i),r(q(new ti(.03,.01,6,10),.03,.2,0,0,Math.PI/2),t),r(q(we(.1,.08,.082),0,.1),i);break;case"bar":r(q(we(.16,.025,.07),0,.013),t),r(q(we(.05,.027,.072),.03,.013),i);break;case"loaf":r(q(new Rs(.055,.14,4,10),0,.05,0,0,0,Math.PI/2,1,.8,1),t),r(q(we(.15,.01,.03),0,.093),i);break;case"fruit":r(q(Li(.045),0,.045),t),r(q(_t(.004,.004,.02,4),0,.095),i);break;case"banana":r(q(new ti(.08,.018,6,12,Math.PI*.75),0,.03,0,Math.PI/2,0,.3),t),r(q(new ti(.08,.018,6,12,Math.PI*.75),.02,.05,.01,Math.PI/2,0,.5),t);break;case"ring":r(q(new ti(.06,.018,8,18),0,.018,0,Math.PI/2),t);break;case"flatbox":r(q(we(.2,.04,.2),0,.02),t),r(q(we(.12,.042,.12),0,.02),i);break;case"roll":r(q(_t(.05,.05,.2,14),0,.1),t),r(q(_t(.051,.051,.05,14),0,.1),i);break;case"sausage":r(q(new Rs(.025,.2,4,8),0,.025,0,0,0,Math.PI/2),t),r(q(_t(.027,.027,.02,8),.09,.025,0,0,0,Math.PI/2),i);break;case"book":r(q(we(.035,.21,.15),0,.105),t),r(q(we(.03,.2,.002),0,.105,.075),i);break;case"notebook":r(q(we(.02,.21,.15),0,.105),t),r(q(we(.022,.03,.152),0,.17),i);break;case"shirt":r(q(we(.36,.48,.03),0,.24),t),r(q(we(.12,.16,.03),-.22,.38,0,0,0,.5),t),r(q(we(.12,.16,.03),.22,.38,0,0,0,-.5),t),r(q(we(.1,.03,.032),0,.46),i),r(q(we(.02,.08,.01),0,.53),o);break;case"jeans":r(q(we(.32,.12,.04),0,.62),t),r(q(we(.14,.58,.04),-.085,.29),t),r(q(we(.14,.58,.04),.085,.29),t),r(q(we(.32,.02,.042),0,.66),i),r(q(we(.02,.06,.01),0,.71),o);break;case"jacket":r(q(we(.42,.56,.08),0,.28),t),r(q(we(.12,.5,.08),-.27,.27),t),r(q(we(.12,.5,.08),.27,.27),t),r(q(we(.02,.5,.085),0,.28),i),r(q(we(.2,.08,.1),0,.57),t);break;case"shoe":r(q(we(.11,.06,.27),0,.05),t),r(q(we(.1,.08,.12),0,.1,-.07),t),r(q(we(.12,.025,.28),0,.012),i);break;case"plush":r(q(Li(.09),0,.09),t),r(q(Li(.065),0,.22),t),r(q(Li(.025,8,6),-.05,.28),t),r(q(Li(.025,8,6),.05,.28),t),r(q(Li(.03,8,6),0,.21,.055),i),r(q(Li(.03,8,6),-.08,.04,.04),t),r(q(Li(.03,8,6),.08,.04,.04),t);break;case"toycar":r(q(we(.12,.04,.22),0,.04),t),r(q(we(.1,.04,.1),0,.08,-.01),i);for(let[d,h]of[[-.06,-.07],[.06,-.07],[-.06,.07],[.06,.07]])r(q(_t(.022,.022,.02,10),d,.022,h,0,0,Math.PI/2),l);break;case"headphones":r(q(new ti(.08,.012,6,16,Math.PI),0,.09),t),r(q(_t(.04,.04,.03,14),-.08,.08,0,0,0,Math.PI/2),t),r(q(_t(.04,.04,.03,14),.08,.08,0,0,0,Math.PI/2),t),r(q(_t(.03,.03,.032,14),-.08,.08,0,0,0,Math.PI/2),i),r(q(_t(.03,.03,.032,14),.08,.08,0,0,0,Math.PI/2),i);break;case"phone":r(q(we(.075,.15,.01),0,.1,0,-.25),t),r(q(we(.066,.135,.002),0,.1,.006,-.25),i),r(q(we(.06,.02,.06),0,.01),14211288);break;case"tablet":r(q(we(.2,.27,.012),0,.16,0,-.25),t),r(q(we(.18,.25,.002),0,.16,.007,-.25),i),r(q(we(.12,.025,.1),0,.012),14211288);break;case"laptop":r(q(we(.34,.02,.24),0,.01),t),r(q(we(.34,.22,.012),0,.12,-.12,-.3),t),r(q(we(.31,.19,.002),0,.12,-.113,-.3),3832789),r(q(we(.3,.003,.12),0,.021,.02),i);break;case"tv":r(q(we(1.1,.64,.05),0,.42),t),r(q(we(1.04,.58,.004),0,.42,.027),i),r(q(we(.06,.12,.04),0,.06),t),r(q(we(.34,.02,.2),0,.01),t);break;case"chair":r(q(we(.44,.05,.42),0,.45),t),r(q(we(.44,.45,.04),0,.7,-.19),t);for(let[d,h]of[[-.19,-.18],[.19,-.18],[-.19,.18],[.19,.18]])r(q(we(.035,.45,.035),d,.225,h),i);break;case"table":r(q(we(1.2,.05,.8),0,.74),t);for(let[d,h]of[[-.54,-.34],[.54,-.34],[-.54,.34],[.54,.34]])r(q(we(.06,.72,.06),d,.36,h),i);break;case"sofa":r(q(we(1.8,.4,.8),0,.3),t),r(q(we(1.8,.5,.18),0,.65,-.31),t),r(q(we(.18,.3,.8),-.81,.55),t),r(q(we(.18,.3,.8),.81,.55),t),r(q(we(.8,.12,.6),-.4,.55,.05),t),r(q(we(.8,.12,.6),.4,.55,.05),t);for(let d of[-.8,.8])for(let h of[-.3,.3])r(q(_t(.03,.03,.1,8),d,.05,h),i);break;case"microwave":r(q(we(.5,.3,.38),0,.15),t),r(q(we(.3,.2,.005),-.06,.15,.19),i),r(q(we(.08,.22,.005),.18,.15,.19),o);break;case"washer":r(q(we(.6,.85,.6),0,.425),t),r(q(_t(.19,.19,.03,20),0,.42,.3,Math.PI/2),o),r(q(_t(.15,.15,.04,20),0,.42,.305,Math.PI/2),i),r(q(we(.58,.1,.02),0,.78,.3),o);break;case"ball":r(q(new Vi(.11,1),0,.11),t),r(q(new Vi(.112,0),0,.11,0,.3,.2),i);break;case"racket":r(q(new ti(.12,.012,6,18),0,.42,0,0,0,0,.8,1.1,1),t),r(q(we(.18,.24,.002),0,.42),15921126),r(q(_t(.015,.018,.28,8),0,.14),i);break;case"dumbbell":r(q(_t(.012,.012,.32,8),0,.06,0,0,0,Math.PI/2),i),r(q(_t(.06,.06,.06,12),-.12,.06,0,0,0,Math.PI/2),t),r(q(_t(.06,.06,.06,12),.12,.06,0,0,0,Math.PI/2),t);break;case"potplant":r(q(_t(.07,.055,.11,12),0,.055),t),r(q(Li(.08,10,8),0,.17),4165445),r(q(Li(.025,6,5),.04,.23,.03),i),r(q(Li(.025,6,5),-.04,.22,-.02),i),r(q(Li(.025,6,5),0,.25,-.04),i);break;case"seeds":r(q(we(.1,.15,.01),0,.075),i),r(q(we(.08,.07,.012),0,.08),t);break;case"bicycle":for(let d of[-.5,.5])r(q(new ti(.33,.025,6,22),0,.33,d,0,Math.PI/2),l);r(q(_t(.02,.02,.75,6),0,.5,0,Math.PI/2-.3),t),r(q(_t(.02,.02,.55,6),0,.42,.18,.6),t),r(q(_t(.02,.02,.5,6),0,.45,-.25,-.4),t),r(q(we(.1,.04,.2),0,.78,-.25),a),r(q(we(.5,.025,.025),0,.82,.42),i);break;case"scooter":r(q(we(.16,.05,.8),0,.12),t);for(let d of[-.38,.38])r(q(_t(.1,.1,.05,14),0,.1,d,0,0,Math.PI/2),l);r(q(_t(.02,.02,.95,8),0,.6,.38,-.12),i),r(q(we(.45,.03,.03),0,1.07,.44),a);break;case"auto":{r(q(we(1.8,.55,4.3),0,.6),t),r(q(we(1.6,.5,2.2),0,1.12,-.25),t),r(q(we(1.62,.38,2),0,1.13,-.25),i);for(let d of[-.85,.85])for(let h of[-1.4,1.4])r(q(_t(.34,.34,.24,16),d,.34,h,0,0,Math.PI/2),l);r(q(we(1.5,.12,.05),0,.68,2.16),16773824);break}default:r(q(we(.1,.15,.1),0,.075),t)}let c=eg(s);return c.computeBoundingBox(),c.computeVertexNormals(),Sf.set(n,c),c}var ih=new it({vertexColors:!0,roughness:.55,metalness:.05}),Le={white:()=>O(15987697,{roughness:.5}),metal:()=>O(12172998,{roughness:.35,metalness:.6}),dark:()=>O(2895928,{roughness:.5}),wood:()=>O(11040586,{roughness:.7}),woodDark:()=>O(7293484,{roughness:.7}),accent:()=>O(16742981,{roughness:.5}),green:()=>O(3126144,{roughness:.5}),chrome:()=>O(14212322,{roughness:.2,metalness:.9}),glass:()=>new Yn({color:14676735,roughness:.05,metalness:0,transparent:!0,opacity:.22,depthWrite:!1})},Jn=(n,e,t,i,s,r={})=>({y:n,x0:e,x1:t,z0:i,z1:s,...r});function tg(n,e,t,i=16742981,s=[.16,.56,.96,1.36],r=15987697){let a=O(r,{roughness:.5}),o=Le.metal(),l=O(i,{roughness:.5});n.add(N(e-.04,.12,t-.1,Le.dark(),0,.06,0)),n.add(N(e-.04,1.75,.05,a,0,.95,-t/2+.12));for(let d of[-1,1])n.add(N(.05,1.8,t-.12,a,d*(e/2-.045),.9,0));let c=[];return s.forEach(d=>{n.add(N(e-.12,.03,t-.28,o,0,d,.02)),n.add(N(e-.12,.05,.015,l,0,d+.01,t/2-.13,!1)),c.push(Jn(d+.015,-e/2+.1,e/2-.1,-t/2+.2,t/2-.18))}),n.add(N(e-.04,.22,.04,l,0,1.9,-t/2+.12)),c}function zb(n,e,t,i,s,r){n.add(N(e-.04,2.05,.06,i,0,1.025,-t/2+.06));for(let c of[-1,1])n.add(N(.06,2.05,t-.08,i,c*(e/2-.05),1.025,0));n.add(N(e-.04,.18,t-.08,i,0,.09,0)),n.add(N(e-.04,.22,t-.08,i,0,1.97,0)),n.add(N(e-.16,1.7,.02,s,0,1.03,-t/2+.1,!1)),n.add(N(e-.1,.12,.02,O(r?5223423:16742981),0,1.97,t/2-.03,!1));let a=r?new Yn({color:15267583,roughness:.25,transparent:!0,opacity:.35,depthWrite:!1}):Le.glass(),o=Math.max(2,Math.round(e)),l=(e-.1)/o;for(let c=0;c<o;c++)n.add(pe($t(l-.03,1.7,.02),a,-e/2+.05+l*(c+.5),1.03,t/2-.06,!1,!1)),n.add(N(.02,1.72,.04,i,-e/2+.05+l*c,1.03,t/2-.06))}function vl(n,e,t="#ff7a45",i="#ffffff"){return Ht(512,256,s=>{s.fillStyle=t,s.fillRect(0,0,512,256),s.fillStyle=i,s.textAlign="center",s.font="900 76px sans-serif",s.fillText(n,256,118),e&&(s.font="700 40px sans-serif",s.fillText(e,256,186))})}var Ki=jt-.02;function Xr(n){let e=new Qe,t=n.w,i=n.d,s=e.userData,r=[],a=null;switch(n.model){case"gondola":r=tg(e,t,i,n.tint??16742981);break;case"wallshelf":{let o=Le.white();e.add(N(t-.04,2.2,.04,o,0,1.1,-i/2+.03));for(let l of[-1,1])e.add(N(.04,2.2,.45,o,l*(t/2-.03),1.1,-i/2+.25));[.15,.55,.95,1.35,1.75].forEach(l=>{e.add(N(t-.08,.03,.42,Le.metal(),0,l,-i/2+.25)),e.add(N(t-.08,.05,.015,Le.accent(),0,l+.01,-i/2+.46,!1)),r.push(Jn(l+.015,-t/2+.08,t/2-.08,-i/2+.08,-i/2+.42))});break}case"bin":{e.add(je(.42,.38,.6,24,O(16742981,{roughness:.5}),0,.3,0)),e.add(je(.44,.44,.05,24,Le.white(),0,.62,0)),e.add(je(.02,.02,.7,8,Le.dark(),0,.95,0));let o=new it({map:vl("FIRSAT","\xFCr\xFCnleri"),roughness:.6});e.add(N(.5,.25,.02,o,0,1.35,0)),r=[Jn(.55,-.28,.28,-.28,.28,{pile:!0})];break}case"produce":{let o=Le.wood();e.add(N(t-.1,.55,i-.15,o,0,.275,0));let l=N(t-.12,.08,.38,Le.woodDark(),0,.62,.18);l.rotation.x=.18,e.add(l);let c=N(t-.12,.08,.34,Le.woodDark(),0,.86,-.2);c.rotation.x=.18,e.add(c),e.add(N(t-.1,1.1,.05,o,0,1,-i/2+.1)),e.add(N(t-.1,.25,.06,Le.green(),0,1.5,-i/2+.12)),r=[Jn(.66,-t/2+.12,t/2-.12,.02,.32,{pile:!0}),Jn(.9,-t/2+.12,t/2-.12,-.36,-.06,{pile:!0})];break}case"bakery":{let o=Le.wood();e.add(N(t-.1,.7,i-.2,o,0,.35,0)),e.add(N(t-.1,.04,i-.2,Le.woodDark(),0,.72,0)),e.add(N(t-.1,.04,.4,Le.woodDark(),0,1.1,-.15));for(let l of[-1,1])e.add(N(.05,1.4,.05,Le.woodDark(),l*(t/2-.1),.9,-.3));e.add(N(t-.1,.28,.04,O(15913546),0,1.5,-.3)),r=[Jn(.74,-t/2+.12,t/2-.12,-.2,.32),Jn(1.12,-t/2+.12,t/2-.12,-.32,.02)];break}case"tiered":{let o=Le.wood();[[.3,.3],[.6,0],[.9,-.3]].forEach(([l,c])=>{e.add(N(t-.1,.05,.36,o,0,l,c)),r.push(Jn(l+.025,-t/2+.1,t/2-.1,c-.15,c+.15))});for(let l of[-1,1])e.add(N(.05,1,1,Le.woodDark(),l*(t/2-.05),.5,0));e.add(N(t-.1,.22,.04,Le.green(),0,1.25,-.42));break}case"fridge":{let o=O(n.frost?15331058:3159359,{roughness:.4}),l=O(15660795,{emissive:12576511,emissiveIntensity:.35});zb(e,t,i,o,l,n.frost),[.22,.62,1.02,1.42].forEach(c=>{e.add(N(t-.16,.02,i-.25,Le.metal(),0,c,0,!1)),r.push(Jn(c+.01,-t/2+.12,t/2-.12,-i/2+.16,i/2-.16))});break}case"chiller":{let o=O(15330801,{roughness:.4}),l=O(14542831,{emissive:12576511,emissiveIntensity:.25});e.add(N(t-.04,2,.1,o,0,1,-i/2+.08));for(let c of[-1,1])e.add(N(.06,2,i-.1,o,c*(t/2-.05),1,0));e.add(N(t-.04,.45,i-.1,o,0,.225,.02)),e.add(N(t-.04,.2,.55,o,0,1.92,-.2)),e.add(N(t-.04,.08,.03,O(3112920,{emissive:3112920,emissiveIntensity:.6}),0,1.86,.09,!1)),e.add(N(t-.2,1.4,.02,l,0,1.15,-i/2+.14,!1)),[.47,.85,1.2,1.52].forEach((c,d)=>{e.add(N(t-.16,.02,.5,Le.metal(),0,c,-.12+(d===0?.08:0),!1)),r.push(Jn(c+.01,-t/2+.12,t/2-.12,-.34,-.34+(d===0?.42:.3)))});break}case"chest":{let o=O(16054008,{roughness:.35});e.add(N(t-.06,.82,i-.12,o,0,.41,0)),e.add(N(t-.2,.02,i-.26,O(13625847,{emissive:10475250,emissiveIntensity:.3}),0,.6,0,!1)),e.add(pe($t(t-.1,.02,i-.16),Le.glass(),0,.85,0,!1,!1)),e.add(N(t-.06,.06,.04,O(3112920),0,.84,i/2-.08)),r=[Jn(.61,-t/2+.14,t/2-.14,-i/2+.16,i/2-.16,{lay:!0})];break}case"deli":{let o=O(9067066,{roughness:.6});e.add(N(t-.06,.85,i-.15,o,0,.425,0)),e.add(N(t-.06,.04,i-.1,O(2895928),0,.87,0)),e.add(N(t-.2,.02,i-.3,O(15987697,{emissive:16777215,emissiveIntensity:.15}),0,.9,-.02,!1));let l=pe($t(t-.1,.5,.02),Le.glass(),0,1.15,i/2-.1,!1,!1);l.rotation.x=-.35,e.add(l),e.add(pe($t(t-.1,.02,.4),Le.glass(),0,1.38,-.05,!1,!1)),e.add(N(t-.06,.12,.04,O(13777980),0,.75,i/2-.07,!1)),r=[Jn(.91,-t/2+.14,t/2-.14,-.3,.2)];break}case"bookcase":r=tg(e,t,i,7293484,[.12,.48,.84,1.2,1.56],11040586);break;case"roundrack":{e.add(je(.35,.4,.05,20,Le.dark(),0,.025,0)),e.add(je(.025,.025,1.5,10,Le.chrome(),0,.75,0));let o=pe(new ti(.8,.018,6,40),Le.chrome(),0,1.45,0);o.rotation.x=Math.PI/2,e.add(o);for(let l=0;l<4;l++){let c=l*Math.PI/2,d=N(.8,.02,.02,Le.chrome(),Math.cos(c)*.4,1.45,Math.sin(c)*.4);d.rotation.y=-c,e.add(d)}a=[];for(let l=0;l<12;l++){let c=l/12*Math.PI*2;a.push({x:Math.cos(c)*.8,y:.88,z:Math.sin(c)*.8,ry:-c+Math.PI/2})}break}case"wallrack":{e.add(N(t-.04,2,.04,O(2895928),0,1,-i/2+.03));let o=je(.015,.015,t-.2,8,Le.chrome(),0,1.6,-i/2+.3);o.rotation.z=Math.PI/2,e.add(o),a=[];let l=Math.max(4,Math.round(t*4));for(let c=0;c<l;c++)a.push({x:-t/2+.2+c*((t-.4)/(l-1)),y:1.03,z:-i/2+.3,ry:Math.PI/2});break}case"mannequin":{e.add(je(.22,.25,.05,20,Le.dark(),0,.025,0)),e.add(je(.02,.02,.9,8,Le.chrome(),0,.5,0));let o=O(15921128,{roughness:.4});e.add(pe(new Rs(.16,.35,4,12),o,0,1.2,0)),e.add(pe(new gn(.11,14,10),o,0,1.68,0)),e.add(N(.06,.05,.06,o,0,1.53,0)),a=[{x:0,y:.86,z:.04,ry:0}];break}case"shoerack":{e.add(N(t-.04,1.8,.05,O(15987697),0,.9,-i/2+.1));for(let o of[-1,1])e.add(N(.05,1.8,i-.2,O(15987697),o*(t/2-.04),.9,0));[.2,.6,1,1.4].forEach(o=>{let l=N(t-.1,.03,.45,Le.woodDark(),0,o,0);l.rotation.x=.15,e.add(l),r.push(Jn(o+.04,-t/2+.1,t/2-.1,-.15,.15))});break}case"techtable":{e.add(N(t-.1,.06,i-.2,O(15987697,{roughness:.3}),0,.9,0)),e.add(N(t-.3,.86,i-.4,O(14738408),0,.45,0)),e.add(N(t-.1,.04,.02,Le.accent(),0,.88,i/2-.1,!1)),r=[Jn(.93,-t/2+.12,t/2-.12,-.25,.25)];break}case"glasscase":{e.add(N(t-.08,.5,i-.15,O(1908775,{roughness:.3}),0,.25,0)),e.add(N(t-.12,.02,i-.2,O(16777215,{emissive:16777215,emissiveIntensity:.2}),0,.51,0)),e.add(pe($t(t-.08,.5,i-.15),Le.glass(),0,.77,0,!1,!1)),e.add(N(t-.06,.02,i-.13,Le.chrome(),0,1.02,0)),r=[Jn(.52,-t/2+.12,t/2-.12,-.28,.28)];break}case"tvwall":{e.add(N(t-.04,2.4,.08,O(2895928),0,1.2,-i/2+.05)),e.add(N(t-.04,.3,.1,Le.accent(),0,2.45,-i/2+.06)),a=[];for(let o=0;o<2;o++)for(let l=0;l<3;l++)a.push({x:-t/2+.5+l*((t-1)/2),y:.55+o*.85-.06,z:-i/2+.14,ry:0});break}case"platform":{e.add(N(t-.1,.12,i-.1,O(15328474,{roughness:.5}),0,.06,0)),e.add(N(t-.06,.04,i-.06,Le.accent(),0,.02,0)),n.rug&&e.add(N(t-.4,.01,i-.4,O(9082019,{roughness:1}),0,.125,0,!1)),a=[];let o=2,l=2;for(let c=0;c<o;c++)for(let d=0;d<l;d++)a.push({x:-t/4+c*t/2,y:.13,z:-i/4+d*i/2,ry:0});break}case"bikerack":{e.add(N(t-.1,.05,i-.2,Le.dark(),0,.025,0));for(let o=0;o<4;o++)e.add(N(.05,.4,.3,Le.chrome(),-t/2+.4+o*((t-.8)/3),.25,-.1));a=[];for(let o=0;o<4;o++)a.push({x:-t/2+.4+o*((t-.8)/3),y:.05,z:0,ry:0});break}case"carpad":{e.add(je(1.45,1.5,.15,40,O(15328474,{roughness:.35,metalness:.2}),0,.075,0)),e.add(je(1.5,1.52,.04,40,Le.accent(),0,.02,0)),a=[{x:0,y:.15,z:0,ry:.5,scale:.68}],s.spin=!0;break}case"register":{e.add(N(t-.1,.88,.62,Le.wood(),0,.44,.05)),e.add(N(t-.06,.04,.66,O(3817289),0,.9,.05)),e.add(N(1.1,.03,.36,O(1382171,{roughness:.9}),-.3,.93,.1)),e.add(N(.06,.06,.4,Le.metal(),.27,.95,.1));let o=N(.38,.26,.04,O(1908775),.62,1.22,-.16);o.rotation.x=-.25,e.add(o);let l=N(.33,.21,.01,O(10482374,{emissive:4185224,emissiveIntensity:.4}).clone(),.62,1.225,-.135,!1);l.rotation.x=-.25,e.add(l),s.screen=l,e.add(je(.025,.025,.25,8,Le.dark(),.62,1.03,-.18)),e.add(N(.12,.05,.18,Le.dark(),.55,.96,.25)),e.add(N(.3,.12,.3,O(10133931),.62,.98,-.18));break}case"selfcheck":{e.add(N(.7,.85,.55,O(15198958),0,.425,0)),e.add(N(.72,.04,.6,Le.dark(),0,.87,.02));let o=N(.45,.34,.05,Le.dark(),0,1.25,-.12);o.rotation.x=-.35,e.add(o);let l=N(.4,.29,.01,O(10475519,{emissive:5223423,emissiveIntensity:.6}).clone(),0,1.255,-.093,!1);l.rotation.x=-.35,e.add(l),s.screen=l,e.add(je(.02,.02,.35,8,Le.dark(),0,1.05,-.17)),e.add(N(.7,.12,.04,Le.green(),0,.7,.28,!1));break}case"rack":{let o=O(2775992,{roughness:.5}),l=O(15895592,{roughness:.5}),c=n.tall?2.7:2.4,d=n.tall?[.1,.75,1.4,2.05]:[.1,.9,1.7];for(let h of[-1,1])for(let u of[-1,1])e.add(N(.07,c,.07,o,h*(t/2-.06),c/2,u*(i/2-.1)));d.forEach(h=>{for(let u of[-1,1])e.add(N(t-.06,.08,.05,l,0,h,u*(i/2-.1)));e.add(N(t-.12,.02,i-.2,O(10133414,{metalness:.5,roughness:.4}),0,h+.05,0,!1))}),s.storageLevels=d.map(h=>h+.06),s.storageCols=Math.round(t*1.5),s.storageRows=1,s.storageBoxes=new qn($t(.44,.42,.44),new it({map:kt.cardboard,roughness:.85}),64),s.storageBoxes.count=0,s.storageBoxes.castShadow=!0,e.add(s.storageBoxes);break}case"pallet":{for(let[o,l]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])e.add(N(.9,.12,.9,Le.wood(),o,.06,l));s.storageLevels=[.12,.62,1.12],s.storageCols=4,s.storageRows=4,s.pallet=!0,s.storageBoxes=new qn($t(.44,.42,.44),new it({map:kt.cardboard,roughness:.85}),64),s.storageBoxes.count=0,s.storageBoxes.castShadow=!0,e.add(s.storageBoxes);break}case"desk":{e.add(N(t-.2,.05,i-.25,n.tint?O(15987697):Le.woodDark(),0,.75,0));for(let l of[-1,1])e.add(N(.05,.73,i-.3,n.tint?O(n.tint):Le.dark(),l*(t/2-.15),.37,0));e.add(N(.55,.33,.03,Le.dark(),.1,1.05,-.15)),e.add(N(.5,.28,.01,O(10475519,{emissive:5218271,emissiveIntensity:.5}),.1,1.05,-.134,!1)),e.add(je(.02,.02,.15,8,Le.dark(),.1,.85,-.17)),e.add(N(.4,.02,.14,Le.dark(),.1,.785,.08));let o=new Qe;if(o.add(N(.48,.07,.48,Le.dark(),0,.48,0)),o.add(N(.48,.55,.06,Le.dark(),0,.8,-.22)),o.add(je(.03,.03,.42,8,Le.metal(),0,.24,0)),o.position.set(.1,0,-.62),e.add(o),n.tint){let l=o.clone();l.rotation.y=Math.PI,l.position.set(-.3,0,.62),e.add(l)}break}case"trashbin":e.add(je(.2,.17,.7,16,O(7305090,{metalness:.5,roughness:.4}),0,.35,0)),e.add(je(.21,.21,.04,16,Le.dark(),0,.71,0));break;case"dumpster":{let o=O(3046735,{roughness:.6});e.add(N(t-.2,1.1,i-.2,o,0,.6,0));let l=N(t-.16,.06,i-.15,O(2372666),0,1.18,0);l.rotation.x=-.08,e.add(l);for(let c of[-1,1])e.add(je(.06,.06,.06,10,Le.dark(),c*(t/2-.3),.06,.25));break}case"camera":{e.add(N(.12,.04,.12,O(15987697),0,Ki-.02,-.3)),e.add(je(.015,.015,.25,8,O(15987697),0,Ki-.15,-.3));let o=new Qe;o.add(N(.12,.12,.3,O(15987697),0,0,0)),o.add(N(.02,.02,.02,O(16724016,{emissive:16719904,emissiveIntensity:2}),.04,.05,.14,!1)),o.position.set(0,Ki-.3,-.2),o.rotation.x=.45,e.add(o),s.camHead=o;break}case"gate":{for(let o of[-1,1])e.add(N(.12,1.5,.4,O(15198958,{roughness:.3}),o*(t/2-.1),.75,0)),e.add(N(.04,1.2,.3,O(10475519,{emissive:5223423,emissiveIntensity:.5}),o*(t/2-.1)-o*.07,.8,0,!1));break}case"plant":{let o=n.big?1.5:1;e.add(je(.2*o,.15*o,.38*o,16,O(14209736),0,.19*o,0));let l=O(4165445,{roughness:.8}),c=O(5679194,{roughness:.8});for(let d=0;d<6;d++){let h=pe(new gn(.16*o,10,8),d%2?l:c,fe(-.1,.1)*o,(.5+d*.09)*o+.1,fe(-.1,.1)*o);h.scale.set(1,1.3,1),e.add(h)}break}case"palm":{e.add(je(.3,.24,.5,16,O(9076596),0,.25,0));for(let l=0;l<6;l++)e.add(je(.07-l*.004,.08-l*.004,.32,8,O(9071429,{roughness:.9}),0,.6+l*.3,0));let o=O(4098629,{roughness:.8,side:Zn});for(let l=0;l<8;l++){let c=l/8*Math.PI*2,d=pe(new an(.28,1.1),o,Math.cos(c)*.45,2.3,Math.sin(c)*.45);d.rotation.set(-.9,-c+Math.PI/2,0,"YXZ"),d.rotation.order="YXZ",d.rotation.y=-c-Math.PI/2,d.rotation.x=1,e.add(d)}break}case"moneytree":{e.add(je(.24,.2,.42,16,O(2895928),0,.21,0)),e.add(je(.05,.07,1,8,O(7031347),0,.9,0));let o=O(15909424,{metalness:.7,roughness:.3,emissive:9071104,emissiveIntensity:.2}),l=O(4165445,{roughness:.8});for(let c=0;c<9;c++)e.add(pe(new gn(.2,10,8),l,fe(-.3,.3),fe(1.3,1.8),fe(-.3,.3)));for(let c=0;c<12;c++){let d=pe(Ii(.05,.05,.012,14),o,fe(-.35,.35),fe(1.2,1.9),fe(-.35,.35));d.rotation.set(fe(0,3),fe(0,3),0),e.add(d)}break}case"promo":{e.add(N(.7,.9,.5,O(16742981),0,.45,0)),e.add(je(.02,.02,.8,8,Le.dark(),0,1.3,0)),e.add(N(.6,.6,.03,new it({map:vl("%25","\u0130ND\u0130R\u0130M","#ffffff","#ff6b35"),roughness:.6}),0,1.75,0));for(let o=0;o<8;o++)e.add(N(.14,.18,.1,O(tn([13779756,2775992,15905076,3842906])),-.24+o%4*.16,.99,-.1+Math.floor(o/4)*.2));break}case"bench":{e.add(N(t-.3,.06,.45,Le.wood(),0,.45,0)),e.add(N(t-.3,.4,.05,Le.wood(),0,.72,-.2));for(let o of[-1,1])e.add(N(.06,.45,.45,Le.dark(),o*(t/2-.25),.225,0));break}case"cafe":{e.add(je(.45,.45,.04,24,O(15987697),0,.74,0)),e.add(je(.04,.04,.72,8,Le.dark(),0,.37,0)),e.add(je(.25,.25,.03,16,Le.dark(),0,.015,0));for(let o of[0,Math.PI]){let l=new Qe;l.add(N(.42,.05,.42,O(16742981),0,.45,0)),l.add(N(.42,.42,.04,O(16742981),0,.68,-.19));for(let[c,d]of[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]])l.add(N(.03,.45,.03,Le.dark(),c,.22,d));l.position.set(Math.sin(o)*.7,0,Math.cos(o)*.7),l.rotation.y=o+Math.PI,e.add(l)}e.add(je(.04,.05,.1,10,O(16777215),.1,.81,0)),e.add(je(.05,.05,.12,10,O(11131072),-.12,.82,.08));break}case"rug":{let o=Ht(256,384,l=>{l.fillStyle="#8a3b2e",l.fillRect(0,0,256,384),l.strokeStyle="#f2d24a",l.lineWidth=10,l.strokeRect(14,14,228,356),l.strokeStyle="#efe8dc",l.lineWidth=4,l.strokeRect(34,34,188,316),l.fillStyle="#2d3a4a",l.beginPath(),l.ellipse(128,192,60,100,0,0,7),l.fill()});e.add(pe($t(t-.1,.012,i-.1),new it({map:o,roughness:1}),0,.035,0,!1));break}case"column":e.add(je(.3,.3,.15,20,O(15987182,{roughness:.2}),0,.075,0)),e.add(je(.2,.22,2.5,20,O(15987182,{roughness:.2}),0,1.4,0)),e.add(je(.3,.25,.15,20,O(15987182,{roughness:.2}),0,2.72,0));break;case"statue":{e.add(N(.7,.8,.7,O(14276046,{roughness:.3}),0,.4,0));let o=O(11570519,{metalness:.8,roughness:.3});e.add(pe(new Xo(.22,.07,80,12),o,0,1.25,0));break}case"aquarium":{e.add(N(t-.1,.8,i-.3,Le.dark(),0,.4,0));let o=new Yn({color:6211824,roughness:.05,transparent:!0,opacity:.45,emissive:1732505,emissiveIntensity:.4,depthWrite:!1});e.add(pe($t(t-.1,.8,i-.3),o,0,1.2,0,!1,!1)),e.add(N(t-.1,.06,i-.28,Le.dark(),0,1.63,0)),e.add(N(t-.2,.05,i-.4,O(14205850),0,.83,0,!1));for(let l=0;l<7;l++){let c=pe(new gn(.04,8,6),O(tn([16747586,15913546,15228277,5213943])),fe(-t/2+.2,t/2-.2),fe(.95,1.5),fe(-.15,.15),!1);c.scale.set(1.6,1,.6),e.add(c)}for(let l=0;l<5;l++)e.add(je(.01,.02,fe(.2,.45),5,O(4165445),fe(-t/2+.2,t/2-.2),.95,fe(-.1,.1)));s.fish=!0;break}case"fountain":{e.add(je(.95,1,.4,24,O(13617080),0,.2,0)),e.add(pe(new Gi(.85,.85,.05,24),new it({color:6211824,roughness:.1,emissive:1732505,emissiveIntensity:.2}),0,.38,0)),e.add(je(.15,.2,1.1,10,O(13617080),0,.8,0)),e.add(je(.45,.3,.15,14,O(13617080),0,1.35,0));let o=pe(new Cs(.12,.6,10,1,!0),new it({color:12577279,transparent:!0,opacity:.5,emissive:7325936,emissiveIntensity:.3}),0,1.65,0,!1);o.rotation.x=Math.PI,e.add(o);break}case"xmas":{e.add(je(.18,.2,.3,12,O(9059118),0,.15,0));let o=O(3042106,{roughness:.8});[[.75,.9,.7],[.6,.8,1.25],[.42,.65,1.75]].forEach(([l,c,d])=>e.add(pe(new Cs(l,c,12),o,0,d,0)));for(let l=0;l<16;l++){let c=fe(0,6.28),d=fe(.5,2),h=(2.2-d)*.36;e.add(pe(new gn(.05,8,6),O(tn([13777980,15909424,5213943,16777215]),{emissive:3351040,emissiveIntensity:.3}),Math.cos(c)*h,d,Math.sin(c)*h,!1))}e.add(pe(new Pa(.12),O(15909424,{emissive:15909424,emissiveIntensity:.8}),0,2.2,0));break}case"balloons":{e.add(N(.3,.1,.3,Le.dark(),0,.05,0));for(let o=0;o<5;o++){let l=fe(-.25,.25),c=fe(-.25,.25),d=fe(1.5,2.1);e.add(je(.003,.003,d,3,O(16777215),l/2,d/2,c/2));let h=pe(new gn(.17,14,10),O(tn([16739179,16765503,5223423,8045178,11893728]),{roughness:.25}),l,d+.15,c);h.scale.set(1,1.2,1),e.add(h)}break}case"poster":case"painting":case"clock":case"neon":case"screen":{let o=-i/2+.1;if(n.model==="poster"&&e.add(N(.7,.95,.02,new it({map:vl("TAZE","her g\xFCn",tn(["#2fb380","#2a5bb8","#ff7a45"])),roughness:.7}),0,1.6,o)),n.model==="painting"&&(e.add(N(t-.3,1,.05,Le.woodDark(),0,1.65,o)),e.add(N(t-.45,.85,.06,new it({map:Ht(256,128,l=>{let c=l.createLinearGradient(0,0,0,128);c.addColorStop(0,"#9fd3ef"),c.addColorStop(1,"#f2d9a8"),l.fillStyle=c,l.fillRect(0,0,256,128),l.fillStyle="#3d6b57",l.beginPath(),l.moveTo(0,110),l.lineTo(80,50),l.lineTo(150,100),l.lineTo(210,60),l.lineTo(256,100),l.lineTo(256,128),l.lineTo(0,128),l.fill(),l.fillStyle="#ffd23f",l.beginPath(),l.arc(190,30,14,0,7),l.fill()}),roughness:.8}),0,1.65,o+.01))),n.model==="clock"){let l=pe(Ii(.25,.25,.05,30),O(16777215),0,2,o);l.rotation.x=Math.PI/2,e.add(l);let c=pe(new ti(.25,.025,8,30),Le.dark(),0,2,o+.02);e.add(c),e.add(N(.02,.17,.01,Le.dark(),0,2.07,o+.035));let d=N(.12,.02,.01,Le.dark(),.05,2,o+.035);e.add(d)}if(n.model==="neon"){let l=Ht(512,160,c=>{c.fillStyle="#000",c.fillRect(0,0,512,160),c.shadowColor="#ff4fa3",c.shadowBlur=24,c.strokeStyle="#ff7ac0",c.lineWidth=8,c.font="900 92px sans-serif",c.textAlign="center",c.strokeText("A\xC7I\u011EIZ",256,112)});e.add(N(t-.2,.62,.04,new it({color:1118481,emissive:16777215,emissiveMap:l,emissiveIntensity:1.4,map:l}),0,2,o))}if(n.model==="screen"){e.add(N(t-.1,.95,.06,Le.dark(),0,1.75,o));let l=vl("YEN\u0130","\xFCr\xFCnler geldi","#2a5bb8"),c=new it({map:l,emissive:16777215,emissiveMap:l,emissiveIntensity:.7});s.screenMat=c,e.add(N(t-.18,.85,.01,c,0,1.75,o+.035,!1))}break}case"floorlamp":case"pendant":case"chandelier":case"streetlamp":{let o=O(2895928,{roughness:.4,metalness:.5}),l=1.65,c=8,d=7;if(n.model==="floorlamp"&&(e.add(je(.18,.2,.04,16,o,0,.02,0)),e.add(je(.02,.02,1.6,8,o,0,.82,0)),e.add(je(.15,.25,.3,16,O(15985368,{side:Zn}),0,1.72,0))),n.model==="pendant"&&(e.add(je(.006,.006,.7,4,o,0,Ki-.35,0)),e.add(pe(new Cs(.25,.22,20,1,!0),O(2895928,{side:Zn}),0,Ki-.75,0)),l=Ki-.82,c=9,d=8),n.model==="chandelier"){e.add(je(.01,.01,.5,4,O(13213802,{metalness:.8}),0,Ki-.25,0));let g=O(13213802,{metalness:.8,roughness:.3}),v=pe(new ti(.4,.02,6,24),g,0,Ki-.6,0);v.rotation.x=Math.PI/2,e.add(v);for(let p=0;p<8;p++){let m=p/8*6.28;e.add(pe(new gn(.05,8,6),O(16774877,{emissive:16769184,emissiveIntensity:1}),Math.cos(m)*.4,Ki-.52,Math.sin(m)*.4,!1))}for(let p=0;p<16;p++){let m=fe(0,6.28),y=fe(.1,.38);e.add(pe(new Pa(.025),O(16777215,{roughness:.05,metalness:.2}),Math.cos(m)*y,Ki-fe(.65,.95),Math.sin(m)*y,!1))}l=Ki-.7,c=11,d=12}n.model==="streetlamp"&&(e.add(je(.06,.09,4.2,12,o,0,2.1,0)),e.add(N(.08,.08,.9,o,0,4.15,.4)),e.add(N(.36,.1,.5,o,0,4.1,.85)),l=4,c=14,d=18);let h=new it({color:16774096,emissive:16766352,emissiveIntensity:0}),u=pe(new gn(n.model==="streetlamp"?.12:.08,12,8),h,0,l,n.model==="streetlamp"?.85:0,!1,!1);e.add(u);let f=new kr(16766624,0,c,1.6);f.position.copy(u.position),f.position.y-=.1,e.add(f),s.light=f,s.bulb=h,s.lightMax=d;break}case"parking":{let o=O(15921126,{roughness:.7});e.add(N(.1,.012,i-.1,o,-t/2+.05,.035,0,!1)),e.add(N(.1,.012,i-.1,o,t/2-.05,.035,0,!1)),e.add(N(t,.012,.1,o,0,.035,-i/2+.05,!1)),e.add(N(.5,.15,.15,O(15909424),0,.075,-i/2+.4));break}case"tree":e.add(...sh(1));break;case"bush":for(let o=0;o<4;o++)e.add(pe(new Vi(fe(.28,.4),1),O(tn([4094522,5016640]),{roughness:.85}),fe(-.15,.15),.3+fe(0,.15),fe(-.15,.15)));break;case"fence":{let o=O(15986662,{roughness:.6});for(let l of[-.4,0,.4])e.add(N(.07,.9,.07,o,l,.45,0));e.add(N(1,.08,.04,o,0,.7,0)),e.add(N(1,.08,.04,o,0,.35,0));break}case"planter":{e.add(N(t-.2,.4,.6,O(8028039),0,.2,0)),e.add(N(t-.3,.05,.5,O(4863011),0,.41,0));for(let o=0;o<16;o++){let l=fe(-t/2+.25,t/2-.25),c=fe(-.2,.2);e.add(je(.01,.01,.2,4,O(4165445),l,.52,c)),e.add(pe(new gn(.05,8,6),O(tn([16740241,16765503,16777215,11893728,16747586])),l,.64,c))}break}case"flag":{e.add(je(.04,.05,6,10,O(14212322,{metalness:.8,roughness:.3}),0,3,0)),e.add(N(.5,.2,.5,O(9080729),0,.1,0));let o=Ht(300,200,c=>{c.fillStyle="#ff6b35",c.fillRect(0,0,300,200),c.fillStyle="#fff",c.font="900 50px sans-serif",c.textAlign="center",c.fillText("MAHALLE",150,90),c.font="800 36px sans-serif",c.fillText("MARKET",150,140)}),l=pe(new an(1.5,1,8,1),new it({map:o,side:Zn,roughness:.8}),.78,5.4,0,!0,!1);e.add(l),s.flag=l;break}case"billboard":case"totem":{let o=O(5988715,{metalness:.5,roughness:.4});if(n.model==="billboard"){for(let l of[-1,1])e.add(je(.07,.07,3.2,10,o,l*.7,1.6,0));e.add(N(2.2,1.2,.12,[o,o,o,o,new it({map:vl("MAHALLE","Her g\xFCn taze, her g\xFCn yak\u0131n"),roughness:.5}),o],0,3.4,0))}else{e.add(N(.8,4.2,.5,O(2895928,{roughness:.4}),0,2.1,0));let l=Ht(160,480,d=>{d.fillStyle="#ff6b35",d.fillRect(0,0,160,480),d.fillStyle="#fff",d.font="900 34px sans-serif",d.textAlign="center","MARKET".split("").forEach((h,u)=>d.fillText(h,80,80+u*62))}),c=new it({map:l,emissive:16777215,emissiveMap:l,emissiveIntensity:.5});s.glowMat=c,e.add(N(.7,3.4,.02,c,0,2.4,.26,!1)),e.add(N(.7,3.4,.02,c,0,2.4,-.26,!1))}break}case"stairs":case"escalator":{let o=n.model==="escalator",l=14,c=i-.4,d=3,h=o?O(10133931,{metalness:.6,roughness:.3}):O(14276046,{roughness:.6});for(let f=0;f<l;f++){let g=i/2-.2-(f+.5)*c/l,v=(f+1)*d/l;e.add(N(t-(o?.4:.2),v,c/l+.01,h,0,v/2,g))}let u=o?O(1908775,{roughness:.4}):O(2895928,{metalness:.6});for(let f of[-1,1]){let g=Math.hypot(c,d),v=N(o?.12:.05,o?.9:.05,g,o?O(15330801):u,f*(t/2-(o?.1:.05)),d/2+(o?.45:.95),0);if(v.rotation.x=Math.atan2(d,c),e.add(v),o){let p=N(.1,.05,g,u,f*(t/2-.1),d/2+.95,0);p.rotation.x=Math.atan2(d,c),e.add(p)}}break}case"elevator":{let o=O(12633290,{metalness:.7,roughness:.3});e.add(N(t-.1,.1,i-.1,o,0,.05,0)),s.shaft=!0;break}}return s.surfaces=r,s.slots=a,e.traverse(o=>{o.isMesh&&o.castShadow===void 0&&(o.castShadow=!0)}),e}function Ef(n,e,t){if(e.slots)return e.slots.map(a=>({...a}));let s=_l(t).boundingBox.getSize(new I),r=[];for(let a of e.surfaces){let o=a.lay,l=(o?s.y:s.x)+.015,c=(o?s.x:s.z)+.015,d=Math.max(1,Math.floor((a.x1-a.x0)/l)),h=Math.max(1,Math.floor((a.z1-a.z0)/c)),u=a.pile||o?2:1;for(let f=0;f<u;f++)for(let g=h-1;g>=0;g--)for(let v=0;v<d;v++){let p=a.x0+(v+.5)*((a.x1-a.x0)/d),m=a.z0+(g+.5)*((a.z1-a.z0)/h);r.push({x:p+(a.pile?fe(-.01,.01):0),y:a.y+f*(o?s.x*.9:s.y*.75),z:m,lay:o,ry:a.pile?fe(0,6):0})}}return r}function sh(n=1){let e=[];e.push(je(.1*n,.16*n,2.2*n,8,O(7031347,{roughness:.9}),0,1.1*n,0));let t=[O(4094522,{roughness:.85}),O(5016640,{roughness:.85}),O(3500851,{roughness:.85})];for(let i=0;i<7;i++){let s=fe(.55,.85)*n,r=i/7*Math.PI*2;e.push(pe(new Vi(s,2),tn(t),Math.cos(r)*.45*n,(2.3+fe(-.2,.6))*n,Math.sin(r)*.45*n))}return e.push(pe(new Vi(.8*n,2),t[1],0,3*n,0)),e}var Ji={};function ng(n){let e=new Hi;e.add(new Ps(16777215,8952234,1.6));let t=new Ls(16777215,2.2);t.position.set(2,3,4),e.add(t);let i=new cn(30,1,.01,10),s=new Pn(128,128);s.texture.colorSpace=fn;let r=new Uint8Array(16384*4),a=document.createElement("canvas");a.width=a.height=128;let o=a.getContext("2d"),l=n.getRenderTarget(),c=n.toneMapping;n.toneMapping=ni;for(let d of si){let h=_l(d.id),u=new Qe,g=h.boundingBox.getSize(new I),v=[[-.6,0,0],[.6,0,0],[0,0,-.5]];(d.shape==="fruit"||d.shape==="ring"?[[0,0,0],[-.9,0,.2],[.9,0,.2],[0,.9,-.3]]:[[0,0,0]]).forEach(([w,x,E])=>{let L=new mn(h,ih);L.position.set(w*g.x,x*g.y*.8,E*g.z),u.add(L)}),u.rotation.y=-.5,e.add(u);let m=new ei().setFromObject(u),y=m.getCenter(new I),_=m.getSize(new I).length()*.5/Math.sin(15*Math.PI/180)*1.05;i.position.set(y.x+_*.35,y.y+_*.35,y.z+_*.87),i.lookAt(y),n.setRenderTarget(s),n.setClearColor(0,0),n.clear(),n.render(e,i),n.readRenderTargetPixels(s,0,0,128,128,r);let T=o.createImageData(128,128);for(let w=0;w<128;w++)for(let x=0;x<128;x++){let E=((127-w)*128+x)*4,L=(w*128+x)*4;for(let R=0;R<4;R++)T.data[L+R]=r[E+R]}o.clearRect(0,0,128,128),o.putImageData(T,0,0),Ji[d.id]=a.toDataURL(),e.remove(u)}n.setRenderTarget(l),n.toneMapping=c,n.setClearColor(0,1),s.dispose()}var Hb=[15845280,14724222,13011806,9263675,16176824,11038540],Gb=[15228277,5213943,15905076,8045178,10186705,4176047,16747610,6056896,15690910,15328474,3093824,10107694],Vb=[3426654,2899536,7162945,4545124,2042436,8089436,3881787,9080736],Wb=[2825492,4861984,9067052,14267244,1447446,10263708,7024410],yl=(n,e)=>new Rs(n,e,4,10);function ig({top:n,pants:e,skin:t,hair:i,staff:s,cap:r}={}){let a=new Qe,o=O(t??tn(Hb),{roughness:.6}),l=O(n??tn(Gb),{roughness:.8}),c=O(e??tn(Vb),{roughness:.85}),d=O(2303274),h=new Qe,u=new Qe;h.position.set(-.1,.86,0),u.position.set(.1,.86,0),h.add(pe(yl(.075,.62),c,0,-.42,0)),u.add(pe(yl(.075,.62),c,0,-.42,0)),h.add(N(.12,.08,.24,d,0,-.82,.04)),u.add(N(.12,.08,.24,d,0,-.82,.04)),a.add(h,u);let f=pe(yl(.19,.38),l,0,1.18,0);f.scale.set(1.05,1,.72),a.add(f);let g=new Qe,v=new Qe;g.position.set(-.27,1.42,0),v.position.set(.27,1.42,0);for(let T of[g,v])T.add(pe(yl(.06,.44),l,0,-.27,0)),T.add(pe(new gn(.055,8,6),o,0,-.56,0));a.add(g,v),a.add(pe(Ii(.06,.07,.08,10),o,0,1.52,0));let p=pe(new gn(.13,16,12),o,0,1.68,0);p.scale.set(1,1.1,1.02),a.add(p);let m=O(i??tn(Wb),{roughness:.9}),y=pe(new gn(.136,16,10,0,Math.PI*2,0,Math.PI*.55),m,0,1.7,-.01);if(y.scale.set(1,1.1,1.05),a.add(y),Math.random()<.35&&!s){let T=pe(yl(.05,.12),m,0,1.62,-.14);T.rotation.x=.4,a.add(T)}if(r&&(a.add(pe(Ii(.14,.14,.07,16),O(r),0,1.8,0)),a.add(N(.18,.02,.14,O(r),0,1.77,.14))),s){a.add(N(.08,.05,.01,O(16777215),.1,1.33,.14,!1));let T=N(.3,.5,.02,O(s),0,1.08,.14,!1);a.add(T)}let M=O(1908004);a.add(pe(new gn(.018,6,6),M,-.045,1.7,.12,!1),pe(new gn(.018,6,6),M,.045,1.7,.12,!1));let _=new Qe;return _.position.set(0,1,.32),a.add(_),a.userData={legL:h,legR:u,armL:g,armR:v,hold:_,phase:Math.random()*6},a.traverse(T=>{T.isMesh&&(T.castShadow=!0)}),a}function sg(n,e,t,i,s=1){let r=n.userData;e&&(r.phase+=t*8.5*s);let a=e?Math.sin(r.phase)*.55:0;r.legL.rotation.x+=(a-r.legL.rotation.x)*Math.min(1,t*14),r.legR.rotation.x=-r.legL.rotation.x,i?(r.armL.rotation.x=r.armR.rotation.x=-1.1,r.armL.rotation.z=.15,r.armR.rotation.z=-.15):(r.armL.rotation.x=-r.legL.rotation.x*.8,r.armR.rotation.x=r.legL.rotation.x*.8,r.armL.rotation.z=r.armR.rotation.z=0)}function rg(){let n=new Qe,e=O(13777980,{roughness:.6});return n.add(N(.36,.2,.24,e,0,0,0)),n.add(N(.02,.16,.02,O(2895928),0,.17,0)),n}function rh(){let n=new Qe;return n.add(pe($t(.44,.38,.44),new it({map:kt.cardboard,roughness:.85}),0,.05,0)),n}function ag(){let n=new Qe,e=Math.random();if(e<.4){let t=pe(Ii(.035,.03,.1,10),O(16777215),0,.035,0);t.rotation.z=Math.PI/2,n.add(t)}else if(e<.7)n.add(pe(new Vi(.06,0),O(15328470,{roughness:1}),0,.05,0));else{let t=pe(new an(.4,.4),O(7031338,{transparent:!0,opacity:.55,roughness:.2}),0,.03,0,!1);t.rotation.x=-Math.PI/2,n.add(t)}return n.rotation.y=fe(0,6),n}function $b(n,e,t,i,s=!0){let r=new Qe,a=new Is,o=n/2;a.moveTo(-o,.3),a.lineTo(-o,.75),a.quadraticCurveTo(-o+.05,.85,-o+.3,.85),s&&(a.lineTo(-o+1,.88),a.lineTo(-o+1.5,t),a.lineTo(o-1.3,t),a.lineTo(o-.75,.9)),a.lineTo(o-.15,.82),a.quadraticCurveTo(o,.78,o,.55),a.lineTo(o,.3),a.lineTo(-o,.3);let l=new er(a,{depth:e,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2});l.translate(0,0,-e/2);let c=new Yn({color:i,roughness:.3,metalness:.4,clearcoat:1,clearcoatRoughness:.15});if(r.add(pe(l,c)),s){let u=new Is;u.moveTo(-o+1.08,.9),u.lineTo(-o+1.52,t-.06),u.lineTo(o-1.33,t-.06),u.lineTo(o-.82,.92),u.lineTo(-o+1.08,.9);let f=new er(u,{depth:e+.08,bevelEnabled:!1});f.translate(0,0,-(e+.08)/2),r.add(pe(f,O(1910323,{roughness:.1,metalness:.6}),0,0,0,!1))}let d=O(1579292,{roughness:.9}),h=O(12633290,{metalness:.8,roughness:.3});for(let u of[-o+.65,o-.65])for(let f of[-1,1]){let g=pe(Ii(.33,.33,.24,18),d,u,.33,f*(e/2));g.rotation.x=Math.PI/2,r.add(g);let v=pe(Ii(.18,.18,.25,12),h,u,.33,f*(e/2));v.rotation.x=Math.PI/2,r.add(v)}return r.add(N(.05,.12,.3,O(16775126,{emissive:16773824,emissiveIntensity:.6}),o+.02,.65,-e/2+.25,!1)),r.add(N(.05,.12,.3,O(16775126,{emissive:16773824,emissiveIntensity:.6}),o+.02,.65,e/2-.25,!1)),r.add(N(.05,.1,.25,O(3106,{emissive:2560,emissiveIntensity:.5}),-o-.02,.7,-e/2+.25,!1)),r.add(N(.05,.1,.25,O(3106,{emissive:2560,emissiveIntensity:.5}),-o-.02,.7,e/2-.25,!1)),r}var Xb=[12597547,2899536,15528177,8359053,2051705,1118481,13937677,7091331,1999945,12108492];function Ml(){return $b(fe(3.9,4.5),1.7,1.42,tn(Xb))}function og(n){return Ht(512,256,e=>{e.fillStyle="#ffffff",e.fillRect(0,0,512,256),e.fillStyle="#ff7a45",e.fillRect(0,196,512,60),e.fillStyle="#ff7a45",e.font="900 72px sans-serif",e.textAlign="center",e.fillText("MAHALLE",256,100),e.fillStyle="#2b2a33",e.font="800 46px sans-serif",e.fillText(n,256,160)})}function wf(){let n=new Qe,e=new Yn({color:16777215,roughness:.35,metalness:.2,clearcoat:.8}),t=5,i=2;n.add(N(t-1.1,2,i,e,-.55,1.4,0));let s=new Is;s.moveTo(0,.4),s.lineTo(0,2.4),s.lineTo(.5,2.4),s.lineTo(1.1,1.3),s.lineTo(1.1,.4);let r=new er(s,{depth:i,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04});r.translate(t/2-1.1,0,-i/2),n.add(pe(r,e));let a=new Is;a.moveTo(.05,1.45),a.lineTo(.05,2.3),a.lineTo(.48,2.3),a.lineTo(.98,1.45);let o=new er(a,{depth:i+.1,bevelEnabled:!1});o.translate(t/2-1.1,0,-(i+.1)/2),n.add(pe(o,O(1910323,{roughness:.1,metalness:.6}),0,0,0,!1)),n.add(N(t,.25,i+.02,O(16742981),0,.55,0));let l=new it({map:og("M\u0130N\u0130B\xDCS"),roughness:.5}),c=pe(new an(3.4,1.5),l,-.6,1.6,i/2+.01,!1);n.add(c);let d=c.clone();d.position.z=-i/2-.01,d.rotation.y=Math.PI,n.add(d),lg(n,[-1.6,1.5],i);let h=new Qe;return n.add(h),n.userData.cargo=h,n}function Tf(n="TOPTAN GIDA"){let e=new Qe,t=O(15987697,{roughness:.5});e.add(N(5.2,2.6,2.3,t,-1,1.95,0)),e.add(N(1.8,2,2.2,O(2775992,{roughness:.4,metalness:.3}),2.6,1.5,0)),e.add(N(.05,.8,1.9,O(1910323,{roughness:.1,metalness:.6}),3.51,1.9,0,!1)),e.add(N(7.3,.3,2.3,O(2895928),-.15,.55,0));let i=new it({map:og(n),roughness:.5}),s=pe(new an(4.6,2),i,-1,2,1.16,!1);e.add(s);let r=s.clone();return r.position.z=-1.16,r.rotation.y=Math.PI,e.add(r),lg(e,[-2.6,-1.6,2.6],2.2,.45),e}function lg(n,e,t,i=.38){let s=O(1579292,{roughness:.9}),r=O(12633290,{metalness:.8,roughness:.3});for(let a of e)for(let o of[-1,1]){let l=pe(Ii(i,i,.28,18),s,a,i,o*(t/2));l.rotation.x=Math.PI/2,n.add(l);let c=pe(Ii(i*.55,i*.55,.29,12),r,a,i,o*(t/2));c.rotation.x=Math.PI/2,n.add(c)}}var Uf={};_x(Uf,{DOCK:()=>Zr,ROAD:()=>Bt,applyShadowSetting:()=>ch,buildWorld:()=>Pf,cityBlocks:()=>Rf,cullBuildings:()=>Nf,dayFactor:()=>ug,dockGroup:()=>qr,hemi:()=>Cf,initTraffic:()=>Lf,initVehicles:()=>kf,lampLights:()=>us,nightMats:()=>Di,plotGroup:()=>hs,rebuildPlotVisual:()=>wl,renderDock:()=>Za,setVanModel:()=>El,sky:()=>lh,sun:()=>ln,truck:()=>yt,updateSky:()=>If,updateTraffic:()=>Df,van:()=>Te});var qa=class n extends mn{constructor(){let e=n.SkyShader,t=new Ti({name:e.name,uniforms:Hd.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Ln,depthWrite:!1});super(new zn(1,1,1),t),this.isSky=!0}};qa.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new I},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};var Bt={z0:46,z1:52,stopZ:47,lane1:49,lane2:51},Zr={x:-14,stopX:-3.5,padX0:-17,padX1:-3,padZ:41.6},Rf=[],lh=new qa;lh.scale.setScalar(4e3);var ji=lh.material.uniforms;ji.turbidity.value=5;ji.rayleigh.value=1.4;ji.mieCoefficient.value=.004;ji.mieDirectionalG.value=.82;Ke.add(lh);var qb=new Ba(Gt),hg=new Hi,Yr=new qa;Yr.scale.setScalar(1e3);hg.add(Yr);Object.keys(ji).forEach(n=>{Yr.material.uniforms[n]&&(Yr.material.uniforms[n].value=ji[n].value)});var bl=null,ln=new Ls(16777215,3);ln.castShadow=!0;ln.shadow.mapSize.set(2048,2048);Object.assign(ln.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:1,far:220});ln.shadow.bias=-3e-4;ln.shadow.normalBias=.04;ln.shadow.camera.updateProjectionMatrix();Ke.add(ln,ln.target);var Cf=new Ps(13625087,5991230,.35);Ke.add(Cf);Ke.fog=new Ro(13623534,120,420);function ch(){let n=C.settings.shadows;ln.castShadow=n>0,Gt.shadowMap.enabled=n>0;let e=n>=2?4096:2048;ln.shadow.mapSize.x!==e&&(ln.shadow.mapSize.set(e,e),ln.shadow.map&&(ln.shadow.map.dispose(),ln.shadow.map=null)),Ke.traverse(t=>{t.material&&(t.material.needsUpdate=!0)})}var ah=new I,cg=-99,Di=[],us=[];function ug(n){return n>=7&&n<=18?1:n>18&&n<20.5?1-(n-18)/2.5:n>5&&n<7?(n-5)/2:0}function If(n,e){let t=ug(n),i=(n-6)/13.5,s=Math.sin(Ot(i,-.15,1.15)*Math.PI)*62-4,r=110+i*140,a=al.degToRad(90-s),o=al.degToRad(r);ah.setFromSphericalCoords(1,a,o),ji.sunPosition.value.copy(ah);let l=1-t;ji.rayleigh.value=Ci(1.4,.3,l),ji.turbidity.value=Ci(5,1.5,l);let c=Ot(s/25,0,1);if(s>-2){ln.position.copy(e).addScaledVector(ah,120),ln.intensity=2.9*c*t+.05;let h=1-Ot(s/18,0,1);ln.color.setRGB(1,Ci(.97,.68,h),Ci(.92,.45,h))}else ln.position.copy(e).add(new I(-40,90,30)),ln.intensity=.35,ln.color.setRGB(.6,.7,1);ln.target.position.copy(e),Cf.intensity=.18+.5*t,Ke.environmentIntensity=.06+.16*t,Gt.toneMappingExposure=Ci(.75,.95,t),Ke.fog.color.setRGB(Ci(.06,.8,t),Ci(.08,.86,t),Ci(.14,.93,t)),(Math.abs(n-cg)>.25||!bl)&&(cg=n,Object.keys(ji).forEach(h=>{Yr.material.uniforms[h]&&(Yr.material.uniforms[h].value=ji[h].value)}),Yr.material.uniforms.sunPosition.value.copy(ah),bl&&bl.dispose(),bl=qb.fromScene(hg,.04),Ke.environment=bl.texture);let d=Ot((.6-t)/.4,0,1);return Di.forEach(h=>h.emissiveIntensity=d*(h.userData.maxE??1)),us.forEach(h=>h.intensity=d*h.userData.max),d}function Pf(){let n=kt.grass.clone();n.needsUpdate=!0,n.repeat.set(90,90);let e=pe(new an(500,500),new it({map:n,roughness:.95}),30,0,0,!1,!0);e.rotation.x=-Math.PI/2,Ke.add(e);let t=(a,o,l,c)=>{let d=kt.sidewalk.clone();d.needsUpdate=!0,d.repeat.set((o-a)/2,(c-l)/2);let h=pe($t(o-a,.15,c-l),new it({map:d,roughness:.9}),(a+o)/2,.075,(l+c)/2,!1,!0);Ke.add(h)};t(-200,260,44,Bt.z0),t(-200,260,Bt.z1,Bt.z1+2.5),Ke.add(N(460,.18,.15,O(11840928),30,.09,Bt.z0-.07,!1)),Ke.add(N(460,.18,.15,O(11840928),30,.09,Bt.z1+.07,!1));let i=kt.asphalt.clone();i.needsUpdate=!0,i.repeat.set(460/6,1);let s=pe(new an(460,6),new it({map:i,roughness:.92}),30,.01,Bt.z0+3,!1,!0);s.rotation.x=-Math.PI/2,Ke.add(s);let r=O(15921126,{roughness:.7});for(let a=-200;a<260;a+=6)Ke.add(N(3,.01,.14,r,a,.02,Bt.z0+4,!1));Ke.add(N(460,.01,.1,r,30,.02,Bt.z0+2,!1));for(let a=-200;a<260;a+=6)Ke.add(N(.1,.01,1.6,r,a,.02,Bt.z0+1,!1));Jb(),jb();for(let a=-60;a<=120;a+=16)dg(a,44+1.6,0,Math.abs(a-32)<50),dg(a+8,Bt.z1+1.2,Math.PI,!1);for(let a=-56;a<=120;a+=16)(a<-10||a>58)&&Sl(a,45,.8);for(let a=-52;a<=120;a+=16)Sl(a,Bt.z1+1.4,.8);for(let a=0;a<60;a++)Sl(fe(-30,90),fe(-40,2),fe(.8,1.4));for(let a=0;a<25;a++)Sl(fe(59,64),fe(4,40),fe(.8,1.2));for(let a=0;a<14;a++)Sl(fe(-3,6),fe(4,22),fe(.8,1.2));for(let a=-40;a<120;a+=fe(9,16)){let o=Ml();o.position.set(a,0,Bt.z1-.9),o.rotation.y=Math.PI,Ke.add(o)}}function Sl(n,e,t){let i=new Qe;i.add(...sh(t)),i.position.set(n,0,e),i.rotation.y=fe(0,6),Ke.add(i)}function dg(n,e,t,i){let s=new Qe,r=O(2895928,{roughness:.4,metalness:.6});s.add(je(.07,.1,5,10,r,0,2.5,0)),s.add(N(.08,.08,1.4,r,0,4.95,.65)),s.add(N(.4,.12,.6,r,0,4.9,1.3));let a=new it({color:16774877,emissive:16767392,emissiveIntensity:0});if(a.userData.maxE=2.2,Di.push(a),s.add(N(.3,.03,.45,a,0,4.83,1.3,!1)),i){let o=new Zo(16767144,0,22,1,.6,1.4);o.position.set(0,4.75,1.3),o.target.position.set(0,0,2.2),s.add(o,o.target),o.userData.max=60,us.push(o)}s.position.set(n,0,e),s.rotation.y=t,Ke.add(s)}function Yb(n,e,t){let i=[],s=Ht(n*32,e*48,(a,o,l)=>{a.fillStyle=t.wall,a.fillRect(0,0,o,l);for(let c=0;c<e;c++)for(let d=0;d<n;d++)a.fillStyle="rgba(0,0,0,.12)",a.fillRect(d*32+5,c*48+9,22,32),a.fillStyle=t.glass,a.fillRect(d*32+7,c*48+10,18,28),a.fillStyle="rgba(255,255,255,.25)",a.fillRect(d*32+7,c*48+10,18,4),a.fillStyle=t.sill,a.fillRect(d*32+4,c*48+38,24,3)}),r=Ht(n*32,e*48,(a,o,l)=>{a.fillStyle="#000",a.fillRect(0,0,o,l);for(let c=0;c<e;c++)for(let d=0;d<n;d++)Math.random()<.45&&(a.fillStyle=tn(["#ffd28a","#ffe7b8","#fff1d6","#ffc76b"]),a.fillRect(d*32+7,c*48+10,18,28))});return[s,r]}var Zb=[{wall:"#e8d5c0",glass:"#4b5d70",sill:"#b9a590"},{wall:"#c9b3a3",glass:"#3e4f62",sill:"#9c8576"},{wall:"#d9dfe3",glass:"#44586d",sill:"#a8b0b6"},{wall:"#efe2c4",glass:"#4f6175",sill:"#c2b08a"},{wall:"#b86e55",glass:"#3a4a5c",sill:"#8a4d3a"},{wall:"#9fb2a4",glass:"#3c4e5f",sill:"#7a8c7f"},{wall:"#f1ece4",glass:"#506377",sill:"#c9c2b6"}],Kb=[3126144,13777980,2775992,15905076,7031439,2060124,13130282];function oh(n,e,t,i,s,r=0,a=!0){let o=new Qe,l=tn(Zb),c=3.1,d=a?3.8:c,h=(s-1)*c,u=Math.max(2,Math.round(t/2.4)),f=Math.max(1,s-1),[g,v]=Yb(u,f,l),p=new it({map:g,emissiveMap:v,emissive:16777215,emissiveIntensity:0,roughness:.85});p.userData.maxE=1.1,Di.push(p);let m=O(new tt(l.wall).getHex(),{roughness:.9});if(s>1){let M=pe($t(t,h,i),[m,m,m,m,p,p],0,d+h/2,0);o.add(M)}if(a){o.add(N(t,d,i-.6,O(2830134,{roughness:.6}),0,d/2,-.3));let M=new it({color:10467788,roughness:.08,metalness:.6,emissive:16769448,emissiveIntensity:0});M.userData.maxE=.6,Di.push(M),o.add(N(t-.6,2.4,.05,M,0,1.4,i/2-.6));let _=tn(Kb),T=N(t-.4,.08,1.4,O(_,{roughness:.7}),0,3,i/2+.05);T.rotation.x=.28,o.add(T),o.add(N(t-.4,.5,.08,O(15986662),0,3.55,i/2-.55))}else o.add(N(t,d,i,m,0,d/2,0));let y=d+h;if(o.add(N(t+.2,.3,i+.2,O(8156267,{roughness:.9}),0,y+.15,0)),Math.random()<.7&&o.add(N(1.2,.8,1,O(11120051,{metalness:.4,roughness:.5}),fe(-t/3,t/3),y+.7,fe(-i/4,i/4))),s>1)for(let M=1;M<s;M++)Math.random()<.4&&o.add(N(t*.4,.12,.9,O(14209736),fe(-t/4,t/4),d+M*c-.1,i/2+.45));o.position.set(n,0,e),o.rotation.y=r,o.traverse(M=>{M.isMesh&&(M.castShadow=!0,M.receiveShadow=!0)}),Ke.add(o),Rf.push({g:o,x0:n-t/2,x1:n+t/2,z0:e-i/2,z1:e+i/2,h:d+h,front:r===0?e+i/2:e-i/2,facing:r===0?1:-1})}function Jb(){let n=-90;for(;n<170;){let e=fe(8,14);oh(n+e/2,Bt.z1+2.5+6,e-.3,12,Math.floor(fe(2,6)),Math.PI),n+=e}for(n=-90;n<170;){let e=fe(10,16);oh(n+e/2,Bt.z1+22,e-.4,12,Math.floor(fe(3,8)),Math.PI,!1),n+=e+fe(0,3)}for(n=66;n<170;){let e=fe(9,14);oh(n+e/2,37,e-.3,12,Math.floor(fe(2,5)),0),n+=e}for(n=-90;n<-26;){let e=fe(9,14);oh(n+e/2,37,e-.3,12,Math.floor(fe(2,5)),0),n+=e}}var qr=new Qe;function jb(){let n=new Qe,e=O(13225169,{roughness:.8}),t=O(2775992,{roughness:.5});n.add(N(18,7,14,e,-10,3.5,30)),n.add(N(18.4,.6,14.4,t,-10,7.2,30));let i=kt.dock.clone();i.needsUpdate=!0,i.repeat.set(4,1),n.add(pe($t(18,1.2,6.2),new it({map:i,roughness:.9}),-10,.6,40.1)),n.add(N(18,.12,.2,O(15909424),-10,1.21,43.1,!1));for(let r of[-16,-10,-4]){n.add(N(3.6,4,.1,O(10133931,{metalness:.5,roughness:.4}),r,3.2,37.02));for(let a=0;a<10;a++)n.add(N(3.6,.03,.12,O(8094348),r,1.4+a*.38,37.05,!1));n.add(N(4,.3,.3,O(2895928),r,5.35,37.1))}let s=Ht(1024,160,r=>{r.fillStyle="#2a5bb8",r.fillRect(0,0,1024,160),r.fillStyle="#fff",r.font="900 92px sans-serif",r.textAlign="center",r.fillText("TOPTANCI HAL\u0130",512,112)});n.add(N(14,2.2,.1,new it({map:s,roughness:.6}),-10,6.1,37.05)),n.traverse(r=>{r.isMesh&&(r.castShadow=!0,r.receiveShadow=!0)}),Ke.add(n),Ke.add(qr)}var Qb=$t(1.1,.14,1.1);function Za(n){for(;qr.children.length;)qr.remove(qr.children[0]);let e=Math.ceil(n/12);if(!e)return;let t=12,i=Math.ceil(e/t);for(let s=0;s<Math.min(i,18);s++){let r=Zr.padX0+1+s%9*1.5,a=40.2+Math.floor(s/9)*1.7;qr.add(pe(Qb,O(11040586),r,1.27,a));let o=Math.min(t,e-s*t);for(let l=0;l<o;l++){let c=rh();c.position.set(r-.25+l%2*.5,1.35+Math.floor(l/4)*.42+.14,a-.25+Math.floor(l/2)%2*.5),qr.add(c)}}}var Af=[];function Lf(){for(let n=0;n<14;n++){let e=Ml(),t=n%2,i={mesh:e,lane:t,x:fe(-120,180),v:fe(8,12)};e.position.set(i.x,0,t?Bt.lane2:Bt.lane1),e.rotation.y=t?Math.PI:0,Ke.add(e),Af.push(i)}}function Df(n){for(let e of Af){let t=e.lane?-1:1,i=999;for(let r of Af)if(r!==e&&r.lane===e.lane){let a=(r.x-e.x)*t;a>0&&a<i&&(i=a)}let s=i<10?Math.max(0,(i-6)*2):e.v;e.cur=Ci(e.cur??e.v,s,Math.min(1,n*2)),e.x+=t*e.cur*n,e.x>190&&(e.x=-130),e.x<-130&&(e.x=190),e.mesh.position.x=e.x}}var Te={mesh:wf(),x:0,z:0,state:"parked",load:{},timer:0,pts:[],i:0};function El(n){let e=Te.mesh,t=n==="kamyon"?Tf("MARKET"):wf();n==="kamyonet"&&t.scale.set(1.15,1.12,1.05),n==="kamyon"&&t.scale.set(.8,.85,.85),t.position.copy(e.position),t.rotation.copy(e.rotation),Ke.remove(e),Ke.add(t),Te.mesh=t}var yt={mesh:Tf(),x:-140,state:"idle",timer:0};function kf(n){Te.x=n,Te.z=Bt.stopZ,Te.mesh.position.set(Te.x,0,Te.z),Ke.add(Te.mesh),yt.mesh.position.set(yt.x,0,Bt.stopZ),Ke.add(yt.mesh)}var hs=new Qe;Ke.add(hs);function wl(){for(;hs.children.length;)hs.remove(hs.children[0]);let n=new Set(C.S.chunks),e=O(16742981,{roughness:.5,emissive:16742981,emissiveIntensity:.15}),t=new it({color:9416298,roughness:1,transparent:!0,opacity:.35});for(let i=0;i<6;i++)for(let s=0;s<5;s++){let r=i+","+s,a=8+i*8,o=4+s*8;if(!n.has(r))continue;let l=pe(new an(8,8),t,a+8/2,.006,o+8/2,!1,!0);l.rotation.x=-Math.PI/2,hs.add(l);let c=[[0,-1,"top"],[0,1,"bot"],[-1,0,"left"],[1,0,"right"]];for(let[d,h,u]of c)n.has(i+d+","+(s+h))||(u==="top"&&hs.add(N(8,.06,.1,e,a+8/2,.03,o+.05,!1)),u==="bot"&&hs.add(N(8,.06,.1,e,a+8/2,.03,o+8-.05,!1)),u==="left"&&hs.add(N(.1,.06,8,e,a+.05,.03,o+8/2,!1)),u==="right"&&hs.add(N(.1,.06,8,e,a+8-.05,.03,o+8/2,!1)))}}var Ya=new I;function Nf(n,e){for(let t of Rf){let i=!1;for(let s=0;s<=8&&!i;s++)Ya.lerpVectors(e,n,s/8),Ya.x>t.x0-.5&&Ya.x<t.x1+.5&&Ya.z>t.z0-.5&&Ya.z<t.z1+.5&&Ya.y<t.h+1&&(i=!0);t.g.visible=!i}}var fs=[];for(let n=0;n<ut;n++){let e=new Qe;e.position.y=n*on,Ke.add(e),fs.push(e)}var Ja=fs.map(n=>{let e=new Qe;return n.add(e),e}),Ff=fs.map(n=>{let e=new Qe;return n.add(e),e}),hr=new Qe;Ke.add(hr);C.view=0;function ps(){let n=C.view;fs.forEach((t,i)=>t.visible=n>=ut||i<=n),hr.visible=n>=ut;let e=C.mode==="build"||C.userWallsLow;Kr.forEach((t,i)=>{let s=kn(i).l;t.scale.y=e&&n<ut&&s===n?.2:1}),Ka.forEach((t,i)=>{let s=+i.split(",")[2];t.scale.y=e&&n<ut&&s===n?.2:1})}var ai=()=>Math.min(C.view,ut-1),gt=new Map,Of=1,xn=n=>Xt[n.type];function ja(n,e,t,i,s={}){let r=Xt[n],{cells:a,fw:o,fd:l}=bf(r,e,t,i),c={id:s.id||Of++,type:n,x:e,z:t,rot:i,level:0,product:null,stock:0,...s};Of=Math.max(Of,c.id+1),Object.assign(c,{cells:a,fw:o,fd:l,queue:[],cashier:null,reserved:null,rep:null});let d=r.walk?ds:An;if(a.forEach(([u,f])=>d[c.level][vt(u,f)]=c.id),r.kind==="stairs"&&a.forEach(([u,f])=>Mi[c.level+1].add(vt(u,f))),r.kind==="elevator")for(let u=c.level+1;u<ut;u++)a.forEach(([f,g])=>Mi[u].add(vt(f,g)));c.mesh=Xr(r),c.mesh.position.set(e+o/2,0,t+l/2),c.mesh.rotation.y=i*Math.PI/2,c.mesh.traverse(u=>{u.isMesh&&(u.receiveShadow=!0,u.castShadow!==!1&&(u.castShadow=!0))}),r.kind==="elevator"&&eS(c),fs[c.level].add(c.mesh),gt.set(c.id,c);let h=c.mesh.userData;return h.light&&(h.light.userData.max=h.lightMax,us.push(h.light),h.bulb.userData.maxE=2,Di.push(h.bulb)),h.glowMat&&(h.glowMat.userData.maxE=1.2,Di.push(h.glowMat)),jr(c),r.kind==="storage"&&Ni(),ur(),c}function $f(n){let e=Xt[n.type],t=e.walk?ds:An;if(n.cells.forEach(([s,r])=>{t[n.level][vt(s,r)]===n.id&&(t[n.level][vt(s,r)]=0)}),e.kind==="stairs"&&n.cells.forEach(([s,r])=>Mi[n.level+1].delete(vt(s,r))),e.kind==="elevator")for(let s=n.level+1;s<ut;s++)n.cells.forEach(([r,a])=>Mi[s].delete(vt(r,a)));n.shaft&&n.shaft.forEach(s=>s.parent&&s.parent.remove(s)),fs[n.level].remove(n.mesh),gt.delete(n.id);let i=n.mesh.userData;if(i.light){let s=us.indexOf(i.light);s>=0&&us.splice(s,1);let r=Di.indexOf(i.bulb);r>=0&&Di.splice(r,1)}if(i.glowMat){let s=Di.indexOf(i.glowMat);s>=0&&Di.splice(s,1)}e.kind==="storage"&&Ni(),ur()}function eS(n){n.shaft=[];let e=new Yn({color:13625589,roughness:.05,transparent:!0,opacity:.25,depthWrite:!1}),t=O(10133931,{metalness:.7,roughness:.3});for(let i=n.level;i<ut;i++){let s=new Qe;s.position.set(n.x+n.fw/2,0,n.z+n.fd/2),s.rotation.y=n.rot*Math.PI/2;for(let r of[-1,1])for(let a of[-1,1])s.add(N(.1,jt,.1,t,r*.95,jt/2,a*.95));if(s.add(pe($t(.02,jt,1.9),e,-.97,jt/2,0,!1,!1),pe($t(.02,jt,1.9),e,.97,jt/2,0,!1,!1),pe($t(1.9,jt,.02),e,0,jt/2,-.97,!1,!1)),s.add(N(2,.12,2,t,0,jt-.06,0)),i===n.level){let r=new Qe;r.add(N(1.7,.08,1.7,O(14212322,{metalness:.6}),0,.04,0)),r.add(N(1.7,2.2,.05,O(14212322,{metalness:.6,roughness:.3}),0,1.1,-.82)),s.add(r),n.cab=r}fs[i].add(s),n.shaft.push(s)}}var Rn=n=>new I(n.x+n.fw/2,(n.level||0)*on,n.z+n.fd/2),oi=n=>[...gt.values()].filter(e=>Xt[e.type].kind===n),li=()=>oi("shelf"),Jr=()=>[...gt.values()].filter(n=>["register","selfcheck"].includes(Xt[n.type].kind));function hh(){let n=0;return gt.forEach(e=>n+=Xt[e.type].appeal||0),n}function uh(){let n=0;return gt.forEach(e=>n+=Xt[e.type].bonus||0),Math.min(.2,n)}var ki=new It,dh=new Qn,Vf=new gi,mg=new I,gg=new I;function jr(n){let e=Xt[n.type];if(e.kind!=="shelf")return;let t=n.mesh.userData;if(t.display&&t.displayPid!==n.product&&(n.mesh.remove(t.display),t.display.dispose(),t.display=null),!!n.product){if(!t.display){let i=Ef(e,t,n.product),s=new qn(_l(n.product),ih,i.length);i.forEach((r,a)=>{Vf.set(r.lay?-Math.PI/2:0,r.ry||0,0),dh.setFromEuler(Vf);let o=r.scale||1;ki.compose(mg.set(r.x,r.y,r.z),dh,gg.set(o,o,o)),s.setMatrixAt(a,ki)}),s.castShadow=!0,s.receiveShadow=!0,t.display=s,t.displayPid=n.product,t.slotCount=i.length,n.mesh.add(s)}t.display.count=n.stock>0?Math.max(1,Math.min(t.slotCount,Math.ceil(t.slotCount*n.stock/e.cap))):0}}function Rl(){let n=0;return gt.forEach(e=>{let t=Xt[e.type];t.kind==="storage"&&(n+=t.cap)}),n}function Cl(){let n=0;for(let e in C.S.storage)n+=C.S.storage[e];return n}function Qa(){return Math.max(0,Rl()-Cl())}function Ni(){let n=oi("storage");if(!n.length)return;let e=Ot(Cl()/Math.max(1,Rl()),0,1);n.forEach(t=>{let i=t.mesh.userData,r=Xt[t.type].w,a=[];i.storageLevels.forEach(l=>{if(i.pallet)for(let c=0;c<4;c++)for(let d=0;d<4;d++)a.push([-.75+c*.5,l+.21,-.75+d*.5]);else for(let c=0;c<i.storageCols;c++)a.push([-r/2+.38+c*((r-.76)/Math.max(1,i.storageCols-1)),l+.24,0])});let o=Math.round(a.length*e);a.forEach((l,c)=>{ki.makeTranslation(l[0],l[1],l[2]),i.storageBoxes.setMatrixAt(c,ki)}),i.storageBoxes.count=Math.min(o,a.length),i.storageBoxes.instanceMatrix.needsUpdate=!0})}var Kr=new Map,Ka=new Map,Bf=new Map,xg,fh,vg,_g;function yg(){let n=(e,t)=>{let i=e.clone();return i.needsUpdate=!0,i.wrapS=i.wrapT=js,i.repeat.set(1,t),i};xg=new it({map:n(kt.brick,2.8),roughness:.9}),vg=new it({map:n(kt.floors.beton,2.8),roughness:.95,color:14540253}),_g=new it({map:n(kt.floors.parke,2.8),roughness:.7}),fh=new Yn({color:13625589,roughness:.05,metalness:.1,transparent:!0,opacity:.3,depthWrite:!1})}function Mg(n){let e=Fs.find(i=>i.id===n.type)||Fs[0];if(e.glass)return fh;if(e.tex==="brick")return xg;if(e.tex==="concrete")return vg;if(e.tex==="wood")return _g;let t=n.color??e.color;return Bf.has(t)||Bf.set(t,new it({color:t,map:kt.plaster,roughness:.9})),Bf.get(t)}var Wf=()=>O(3817289,{roughness:.4,metalness:.4});function tS(n,e){let{t,x:i,z:s}=kn(n);t==="h"?(e.position.set(i+.5,0,s),e.rotation.y=0):(e.position.set(i,0,s+.5),e.rotation.y=Math.PI/2)}function Os(n){let{l:e}=kn(n),t=Kr.get(n);t&&Ja[e].remove(t);let i=Ut.get(n);if(!i){Kr.delete(n),fg(n);return}let s=new Qe,r=Mg(i),a=.14,o=(d,h)=>{let u=pe($t(1,h-d,a),r,0,(d+h)/2,0);return r===fh&&(u.castShadow=!1),s.add(u),u},l=i.open&&Vr[i.open.id],c=kn(n).t==="v"?-1:1;if(!l)o(0,jt);else if(l.kind==="door"){let d=Wf();if(l.garage){o(2.55,jt);let h=i.open.part,u=(i.open.pair||[n]).length;s.add(N(1,.1,a+.08,O(15909424),0,2.5,0)),h===0&&s.add(N(.1,2.55,a+.08,O(15909424),-.47*c,1.275,0)),h===u-1&&s.add(N(.1,2.55,a+.08,O(15909424),.47*c,1.275,0));let f=new Qe;for(let g=0;g<9;g++)f.add(N(1,.26,.05,O(12172998,{metalness:.5,roughness:.4}),0,.14+g*.27,0));s.add(f),s.userData.roll=f}else if(l.span===1){o(2.25,jt),s.add(N(.06,2.25,a+.04,d,-.47,1.125,0),N(.06,2.25,a+.04,d,.47,1.125,0));let h=new Qe;if(h.position.set(-.44,0,0),h.add(N(.86,2.15,.05,O(l.staff?7305090:9067066,{roughness:.6}),.43,1.08,0)),h.add(N(.04,.04,.14,O(14211288,{metalness:.8,roughness:.3}),.78,1.05,0)),l.staff){let u=new it({map:kt.staffSign,roughness:.6});h.add(N(.4,.14,.06,u,.43,1.65,0))}s.add(h),s.userData.swing=h}else{o(2.25,jt);let h=new Yn({color:14085880,roughness:.05,transparent:!0,opacity:.35,depthWrite:!1}),u=(i.open.part===0?-1:1)*c;s.add(N(1,.12,a+.06,d,0,2.2,0)),s.add(N(.07,2.25,a+.06,d,u*.47,1.125,0));let f=new Qe;f.add(pe($t(.95,2.12,.03),h,0,1.08,0,!1)),f.add(N(.95,.06,.05,d,0,2.12,0),N(.95,.06,.05,d,0,.04,0),N(.05,2.12,.05,d,u*.45,1.08,0)),s.add(f),s.userData.slide=f,s.userData.slideDir=u}}else{let d=l.big,h=d?.35:.95,u=d?2.55:2.15;o(0,h),o(u,jt);let f=Wf(),g=new Yn({color:13625589,roughness:.05,transparent:!0,opacity:.28,depthWrite:!1});s.add(pe($t(.96,u-h,.03),g,0,(h+u)/2,0,!1)),s.add(N(1,.05,a+.06,f,0,h,0),N(1,.05,a+.06,f,0,u,0)),s.add(N(.05,u-h,a+.04,f,-.475,(h+u)/2,0),N(.05,u-h,a+.04,f,.475,(h+u)/2,0)),d||s.add(N(.03,u-h,.05,f,0,(h+u)/2,0))}tS(n,s),Ja[e].add(s),Kr.set(n,s),fg(n),ps()}function nS(n){let{t:e,x:t,z:i}=kn(n);return e==="h"?[[t,i],[t+1,i]]:[[t,i],[t,i+1]]}function fg(n){let{l:e}=kn(n);for(let[t,i]of nS(n)){let s=t+","+i+","+e,r=[`h,${t},${i},${e}`,`h,${t-1},${i},${e}`,`v,${t},${i},${e}`,`v,${t},${i-1},${e}`].filter(c=>Ut.has(c)),a=Ka.get(s);if(a&&(Ja[e].remove(a),Ka.delete(s)),!r.length)continue;let o=Mg(Ut.get(r[0])),l=new Qe;l.add(N(.16,jt+.02,.16,o===fh?Wf():o,0,(jt+.02)/2,0)),l.position.set(t,0,i),Ja[e].add(l),Ka.set(s,l)}}function bg(){Kr.forEach((n,e)=>Ja[kn(e).l].remove(n)),Ka.forEach((n,e)=>Ja[+e.split(",")[2]].remove(n)),Kr.clear(),Ka.clear(),Ut.clear()}function Sg(n,e,t){Kr.forEach((i,s)=>{let r=i.userData;if(!r.slide&&!r.swing&&!r.roll)return;let a=kn(s).l,o=i.position,l=!1;for(let c of e)if(Math.abs(c.y-a*on)<1&&Math.abs(c.x-o.x)<1.6&&Math.abs(c.z-o.z)<1.6){l=!0;break}if(r.roll){for(let c of t)if(Math.abs(c.x-o.x)<5&&Math.abs(c.z-o.z)<5){l=!0;break}}r.t=Ot((r.t||0)+(l?n*2:-n*1.5),0,1),r.slide&&(r.slide.position.x=r.slideDir*r.t*.85),r.swing&&(r.swing.rotation.y=-r.t*1.4),r.roll&&(r.roll.position.y=r.t*2.3,r.roll.scale.y=1-r.t*.85)})}var pg=new an(1,1).rotateX(-Math.PI/2),iS=new zn(1,.2,1).translate(0,-.1,0),zf={},Tl=()=>O(13618374,{roughness:.9});function Hf(n){if(!zf[n]){let e=n==="asfalt"?kt.asphaltTile:n==="cim"?kt.grassTile:n==="kaldirim"?kt.paver:kt.floors[n];zf[n]=new it({map:e,roughness:n==="mermer"?.25:n==="fayans"?.4:.8,metalness:0})}return zf[n]}function eo(){Ff.forEach(t=>{for(;t.children.length;){let i=t.children[0];t.remove(i),i.dispose?.()}});let n={};sn.forEach((t,i)=>{let[s,r,a]=i.split(",").map(Number);a>0&&Mi[a].has(vt(s,r))||((n[a]||={})[t]||=[]).push([s,r])});for(let t in n)for(let i in n[t]){let s=n[t][i],r=+t,a=r===0?new qn(pg,Hf(i),s.length):new qn(iS,[Tl(),Tl(),Hf(i),Tl(),Tl(),Tl()],s.length);s.forEach(([o,l],c)=>{ki.makeTranslation(o+.5,r===0?i==="asfalt"?.022:.025:0,l+.5),a.setMatrixAt(c,ki)}),a.receiveShadow=!0,a.castShadow=r>0,Ff[r].add(a)}let e=[];for(let t=0;t<64;t++)sn.get(`${t},${43},0`)==="asfalt"&&_i(t,43)&&e.push(t);if(e.length){let t=new qn(pg,Hf("asfalt"),e.length*2);e.forEach((i,s)=>{for(let r=0;r<2;r++)ki.makeTranslation(i+.5,.158,44+r+.5),t.setMatrixAt(s*2+r,ki)}),t.receiveShadow=!0,Ff[0].add(t)}ur()}function ur(){C.structDirty=!0}function to(){C.structDirty&&(C.structDirty=!1,sS(),aS(),oS(),lS(),cS())}function sS(){let n=[];gt.forEach(e=>{let t=Xt[e.type];if(t.kind==="stairs"){let i=Zi(e),s=gl(e),r=e.rot%2?1:0,a=o=>o[r];i.sort((o,l)=>a(o)-a(l)),s.sort((o,l)=>a(o)-a(l));for(let o=0;o<Math.min(i.length,s.length);o++)n.push({a:cr(i[o][0],i[o][1],e.level),b:cr(s[o][0],s[o][1],e.level+1),cost:t.fast?4:7})}else if(t.kind==="elevator"){let i=Zi(e)[0];if(!i)return;for(let s=e.level;s<ut;s++)for(let r=s+1;r<ut;r++)n.push({a:cr(i[0],i[1],s),b:cr(i[0],i[1],r),cost:8+(r-s)*2})}}),Zm(n)}var Qr=Array.from({length:ut},()=>new Uint8Array(3584));function rS(n){let e=new Uint8Array(3584),t=[];for(let s=0;s<64;s++)for(let r of[0,55])e[vt(s,r)]=1,t.push([s,r]);for(let s=0;s<56;s++)for(let r of[0,63])e[vt(r,s)]=1,t.push([r,s]);for(;t.length;){let[s,r]=t.pop();for(let[a,o]of[[1,0],[-1,0],[0,1],[0,-1]]){let l=s+a,c=r+o;if(!Gn(l,c))continue;let d=vt(l,c);if(e[d])continue;let h=a===1?`v,${l},${r},${n}`:a===-1?`v,${s},${r},${n}`:o===1?`h,${s},${c},${n}`:`h,${s},${r},${n}`;Ut.has(h)||(e[d]=1,t.push([l,c]))}}let i=Qr[n];i.fill(0);for(let s=0;s<56;s++)for(let r=0;r<64;r++){let a=vt(r,s);!e[a]&&_i(r,s)&&(n===0||sn.has(`${r},${s},${n}`))&&(i[a]=1)}}function aS(){for(;hr.children.length;)hr.remove(hr.children[0]);for(let r=0;r<ut;r++)rS(r);let n=[];for(let r=0;r<ut;r++)for(let a=0;a<56;a++)for(let o=0;o<64;o++)Qr[r][vt(o,a)]&&(r+1<ut&&sn.has(`${o},${a},${r+1}`)||n.push([o,a,r]));if(!n.length)return;let e=new Set(n.map(r=>r.join(","))),t=new qn(new zn(1,.25,1),O(9409433,{roughness:.95}),n.length);n.forEach(([r,a,o],l)=>{ki.makeTranslation(r+.5,o*on+jt+.125,a+.5),t.setMatrixAt(l,ki)}),t.castShadow=!0,t.receiveShadow=!0,hr.add(t);let i=[],s=O(14276046,{roughness:.8});if(n.forEach(([r,a,o])=>{for(let[l,c]of[[1,0],[-1,0],[0,1],[0,-1]])e.has(`${r+l},${a+c},${o}`)||i.push([r+.5+l*.47,o*on+jt+.45,a+.5+c*.47,l!==0])}),i.length){let r=new qn(new zn(1,.5,.14),s,i.length);i.forEach(([a,o,l,c],d)=>{dh.setFromEuler(Vf.set(0,c?Math.PI/2:0,0)),ki.compose(mg.set(a,o,l),dh,gg.set(1,1,1)),r.setMatrixAt(d,ki)}),r.castShadow=!0,hr.add(r)}n.forEach(([r,a,o])=>{Math.abs(r*73856093^a*19349663)%31===0&&hr.add(N(1.1,.7,.9,O(12172998,{metalness:.4,roughness:.5}),r+.5,o*on+jt+.6,a+.5))})}var Gf=[];function oS(){Gf.forEach(e=>{e.parent&&e.parent.remove(e);let t=us.indexOf(e);t>=0&&us.splice(t,1)}),Gf.length=0;let n=new Map;for(let e=0;e<ut;e++)for(let t=0;t<56;t++)for(let i=0;i<64;i++){if(!Qr[e][vt(i,t)])continue;let s=Math.floor(i/6)+","+Math.floor(t/6)+","+e,r=n.get(s)||{n:0,sx:0,sz:0,l:e};r.n++,r.sx+=i+.5,r.sz+=t+.5,n.set(s,r)}[...n.values()].filter(e=>e.n>=10).slice(0,12).forEach(e=>{let t=new kr(16773596,0,11,1.4);t.position.set(e.sx/e.n,2.6,e.sz/e.n),t.userData.max=9,fs[e.l].add(t),Gf.push(t),us.push(t)})}var Al=Array.from({length:ut},()=>new Float32Array(3584));function lS(){for(let n=0;n<ut;n++){let e=Al[n];e.fill(0),sn.forEach((t,i)=>{let[s,r,a]=i.split(",").map(Number);a===n&&(e[vt(s,r)]=Kd[t]?.decor||0)})}gt.forEach(n=>{let t=Xt[n.type].decor;if(!t)return;let i=Rn(n),s=4.5,r=Al[n.level];for(let a=Math.floor(i.z-s);a<=i.z+s;a++)for(let o=Math.floor(i.x-s);o<=i.x+s;o++){if(!Gn(o,a))continue;let l=Math.hypot(o+.5-i.x,a+.5-i.z);l>s||(r[vt(o,a)]+=t*(1-l/s)*1.1)}})}var Eg=(n,e,t)=>Gn(n,e)?Al[t][vt(n,e)]:0,Nn={spots:[],connected:0,garages:[]};function cS(){let n=Jm();Nn.spots=oi("parking").map(t=>{let i=Zi(t).filter(([s,r])=>n.has(r*64+s));return{o:t,access:i[0]||null}}).filter(t=>t.access),Nn.connected=Nn.spots.length;let e=new Set;Nn.garages=[],Ut.forEach((t,i)=>{if(!t.open||t.open.id!=="garajkapi"||e.has(i))return;let s=t.open.pair||[i];s.forEach(h=>e.add(h));let{l:r}=kn(i);if(r!==0)return;let a=s[Math.floor(s.length/2)],o=kn(a),l=o.t==="h"?[[o.x,o.z-1],[o.x,o.z]]:[[o.x-1,o.z],[o.x,o.z]],c=l.find(([h,u])=>n.has(u*64+h)),d=l.find(h=>h!==c);c&&Nn.garages.push({key:a,out:c,inside:d,dir:o.t,pair:s})})}var Ae={tool:null,rot:0,ghost:null,drag:null,moving:null,hover:null},ph=new it({color:4776074,transparent:!0,opacity:.5,depthWrite:!1,emissive:1735232,emissiveIntensity:.4}),dS=new it({color:16734810,transparent:!0,opacity:.5,depthWrite:!1,emissive:8002074,emissiveIntensity:.4}),Ui=new Qe;Ke.add(Ui);var Il=null,hS=()=>ai()*on;function Tg(){C.mode="build",C.view>=ut&&(C.view=0),ps(),mh(!0),ci()}function ta(){na(),C.mode="play",ps(),mh(!1),bi(),ci()}function es(n){na(),Ae.tool=n,n.kind==="item"&&Ag(Xt[n.id]),ci()}function na(){if(Ae.moving){let n=Ae.moving;Ae.moving=null,ja(n.type,n.x,n.z,n.rot,n.extra),Qi()}Ae.ghost&&(Ke.remove(Ae.ghost),Ae.ghost=null),Ae.tool=null,Ae.drag=null,Ae.dragInfo=null,bi(),ci()}function Ag(n){Ae.ghost&&Ke.remove(Ae.ghost);let e=Xr(n);e.traverse(i=>{i.isMesh&&(i.material=ph,i.castShadow=!1,i.receiveShadow=!1),i.isLight&&(i.intensity=0)});let t=pe(new Cs(.16,.36,3),ph,0,.08,n.d/2+.35,!1,!1);t.rotation.x=Math.PI/2,e.add(t),Ae.ghost=e,Ke.add(e)}function mh(n){if(Il&&(Ke.remove(Il),Il=null),!n)return;let e=[],t=hS()+.04;for(let s of C.S.chunks){let[r,a]=s.split(",").map(Number),o=8+r*8,l=4+a*8;for(let c=0;c<=8;c++)e.push(o+c,t,l,o+c,t,l+8),e.push(o,t,l+c,o+8,t,l+c)}let i=new pn;i.setAttribute("position",new St(e,3)),Il=new Lo(i,new Ra({color:16777215,transparent:!0,opacity:.22})),Ke.add(Il)}function bi(){for(;Ui.children.length;)Ui.remove(Ui.children[0])}var Bs=null,wg=new It,Xf=new tt;function pr(){if(Bs&&(Ke.remove(Bs),Bs.dispose(),Bs=null),!C.decorOverlay)return;to();let n=ai(),e=[];for(let i=0;i<56;i++)for(let s=0;s<64;s++)_i(s,i)&&(n>0&&(!sn.has(`${s},${i},${n}`)||Mi[n].has(vt(s,i)))||An[n][vt(s,i)]||e.push([s,i,Al[n][vt(s,i)]]));if(!e.length)return;let t=new an(.94,.94).rotateX(-Math.PI/2);Bs=new qn(t,new Ts({transparent:!0,opacity:.55,depthWrite:!1}),e.length),e.forEach(([i,s,r],a)=>{wg.makeTranslation(i+.5,n*on+.06,s+.5),Bs.setMatrixAt(a,wg);let o=Math.max(0,Math.min(1,r/5));r<=.05?Xf.set(7040888):Xf.setHSL(o*.33,.85,.5),Bs.setColorAt(a,Xf)}),Bs.renderOrder=2,Ke.add(Bs)}function qf(n=!C.decorOverlay){C.decorOverlay=n,pr()}function Yf(n){let e=Math.round(n.x),t=Math.round(n.z),i=ai(),s=Math.abs(n.x-e),r=Math.abs(n.z-t);return s<r?{key:`v,${e},${Math.floor(n.z)},${i}`,dist:s,along:n.z-Math.floor(n.z)}:{key:`h,${Math.floor(n.x)},${t},${i}`,dist:r,along:n.x-Math.floor(n.x)}}function gh(n,e,t=jt){let{t:i,x:s,z:r,l:a}=kn(n),o=new Ts({color:e,transparent:!0,opacity:.45,depthWrite:!1}),l=new Qe;return l.add(pe($t(1,t,.2),o,0,t/2,0,!1,!1)),i==="h"?l.position.set(s+.5,a*on,r):(l.position.set(s,a*on,r+.5),l.rotation.y=Math.PI/2),l}function Zf(n,e,t,i=ai()){let s=new Ts({color:t,transparent:!0,opacity:.4,depthWrite:!1}),r=pe(new an(.96,.96),s,n+.5,i*on+.07,e+.5,!1,!1);return r.rotation.x=-Math.PI/2,r}function uS(n,e,t){let i=t%2?n.d:n.w,s=t%2?n.w:n.d;return[e[0]-Math.floor((i-1)/2),e[1]-Math.floor((s-1)/2),i,s]}function fS(n,e,t){let i=[],s=e[0]-n[0],r=e[1]-n[1];if(Math.abs(s)>=Math.abs(r)){let a=Math.min(n[0],e[0]),o=Math.max(n[0],e[0]);for(let l=a;l<o;l++)i.push(`h,${l},${n[1]},${t}`)}else{let a=Math.min(n[1],e[1]),o=Math.max(n[1],e[1]);for(let l=a;l<o;l++)i.push(`v,${n[0]},${l},${t}`)}return i}function pS(n,e){let{t,x:i,z:s,l:r}=kn(n.key),a=o=>t==="h"?`h,${i+o},${s},${r}`:`v,${i},${s+o},${r}`;return e.span===1?[n.key]:e.span===2?n.along>.5?[a(0),a(1)]:[a(-1),a(0)]:[a(-1),a(0),a(1)]}var no=n=>{C.S.money-=n,C.S.today.build+=n},Rg=(n,e,t)=>Gn(n,e)&&(gt.get(An[t][vt(n,e)])||gt.get(ds[t][vt(n,e)]))||null;function Pl(n,e,t){if(!e)return;let i=Ae.tool,s=[Math.floor(e.x),Math.floor(e.z)];if(Ae.hover=s,!i){bi();return}if(i.kind==="item"||i.kind==="move"&&Ae.moving)return mS(n,s);if(i.kind==="wall")return gS(n,e);if(i.kind==="floor")return xS(n,s);if(i.kind==="opening")return vS(n,e);if(i.kind==="paint")return _S(n,e);if(i.kind==="move")return yS(n,s);if(i.kind==="sell")return MS(n,e,s)}function mS(n,e){let t=Ae.moving?Xt[Ae.moving.type]:Xt[Ae.tool.id],i=ai(),[s,r,a,o]=uS(t,e,Ae.rot),l=!!Ae.moving,c=jm(t,s,r,Ae.rot,i)||(!l&&C.S.money<t.price?"Yeterli paran yok":null);if(Ae.ghost&&(Ae.ghost.position.set(s+a/2,i*on+.01,r+o/2),Ae.ghost.rotation.y=Ae.rot*Math.PI/2,Ae.ghost.visible=!0,Ae.ghost.traverse(d=>{d.isMesh&&(d.material=c?dS:ph)})),Ae.dragInfo=c,ci(),n==="down"){if(c){Ge.bad(),wt(c,"bad");return}if(Ae.moving){let d=Ae.moving;Ae.moving=null,ja(d.type,s,r,Ae.rot,{...d.extra,level:i}),Ke.remove(Ae.ghost),Ae.ghost=null,Ae.tool={kind:"move"},Ge.place(),Qi(),ci();return}no(t.price),ja(t.id,s,r,Ae.rot,{level:i}),Ge.place(),Qi(),Ll("-"+ht(t.price),new I(s+a/2,i*on+1.5,r+o/2),!0),Lt(),ci(),C.decorOverlay&&pr()}}function gS(n,e){let t=[Math.round(e.x),Math.round(e.z)],i=ai(),s=Fs.find(l=>l.id===Ae.tool.id);n==="down"&&(Ae.drag={start:t}),bi();let r=Ae.drag?fS(Ae.drag.start,t,i):[],a=r.filter(l=>th(l)&&!Ut.has(l)),o=a.length*s.price;if(!Ae.drag){let l=new mn(new Gi(.12,.12,.1,12),ph);l.position.set(t[0],i*on+.06,t[1]),Ui.add(l)}if(r.forEach(l=>Ui.add(gh(l,a.includes(l)?4776074:16734810))),Ae.dragInfo=Ae.drag?`${a.length} m duvar \xB7 ${ht(o)}`:null,ci(),n==="up"&&Ae.drag){if(Ae.drag=null,Ae.dragInfo=null,bi(),!a.length)return;if(o>C.S.money){wt("Yeterli paran yok","bad"),Ge.bad();return}no(o),a.forEach(l=>{Ut.set(l,{type:s.id,color:null,open:null}),Os(l)}),ur(),Ge.place(),Qi(),Lt(),ci()}}function xS(n,e){let t=ai(),i=Kd[Ae.tool.id]||{id:"none",price:0};n==="down"&&(Ae.drag={start:e}),bi();let s=Ae.drag?Ae.drag.start:e,r=Math.min(s[0],e[0]),a=Math.max(s[0],e[0]),o=Math.min(s[1],e[1]),l=Math.max(s[1],e[1]),c=[],d=0;for(let h=r;h<=a;h++)for(let u=o;u<=l;u++){let f=`${h},${u},${t}`,g=Gn(h,u)?vt(h,u):-1,v=Gn(h,u)&&_i(h,u)&&!Mi[t].has(g);v&&i.id==="none"?v=sn.has(f)&&!(t>0&&(An[t][g]||ds[t][g])):v&&(v=sn.get(f)!==i.id&&!(t>0&&i.outdoor)&&!(i.road&&An[0][g])),c.length<900&&Ui.add(Zf(h,u,v?4776074:16734810,t)),v&&(c.push(f),d+=i.price+(t>0&&!sn.has(f)?$m:0))}if(Ae.dragInfo=Ae.drag?`${c.length} m\xB2 \xB7 ${ht(d)}${t>0?" (kat d\xF6\u015Femesi dahil)":""}`:null,ci(),n==="up"&&Ae.drag){if(Ae.drag=null,Ae.dragInfo=null,bi(),!c.length)return;if(d>C.S.money){wt("Yeterli paran yok","bad"),Ge.bad();return}no(d),c.forEach(h=>{i.id==="none"?sn.delete(h):sn.set(h,i.id)}),i.id==="none"&&t>0&&Ut.forEach((h,u)=>{kn(u).l===t&&!th(u)&&(Ut.delete(u),Os(u))}),eo(),Ge.place(),Qi(),Lt(),ci(),C.decorOverlay&&pr()}}function vS(n,e){let t=Vr[Ae.tool.id],i=Yf(e);if(bi(),i.dist>.45)return;let s=pS(i,t),r=s.every(a=>Ut.has(a)&&!Ut.get(a).open&&th(a))&&C.S.money>=t.price;if(s.forEach(a=>Ui.add(gh(a,r?4776074:16734810))),n==="down"){if(!r){Ge.bad(),wt(C.S.money<t.price?"Yeterli paran yok":s.every(a=>Ut.has(a))?"Buras\u0131 uygun de\u011Fil":`${t.name} ${t.span>1?t.span+" m d\xFCz":"bir"} duvar\u0131n \xFCzerine yerle\u015Ftirilir`,"bad");return}no(t.price),s.forEach((a,o)=>{Ut.get(a).open={id:t.id,part:o,pair:s.slice()},Os(a)}),ur(),Ge.place(),Qi(),Lt(),bi(),ci()}}function _S(n,e){let t=Yf(e);if(bi(),t.dist>.45||!Ut.has(t.key))return;let i=Ut.get(t.key),s=Fs.find(r=>r.id===i.type);if(Ui.add(gh(t.key,Ae.tool.color)),n==="down"&&(Ae.drag=!0),n==="up"&&(Ae.drag=null),(n==="down"||n==="move"&&Ae.drag)&&!s.glass&&!s.tex&&i.color!==Ae.tool.color){if(C.S.money<2)return;no(2),i.color=Ae.tool.color,Os(t.key)}}function yS(n,e){bi();let t=ai(),i=Rg(e[0],e[1],t);i&&i.cells.forEach(([s,r])=>Ui.add(Zf(s,r,5219327,t))),!(n!=="down"||!i)&&(Ae.moving={type:i.type,x:i.x,z:i.z,rot:i.rot,extra:{id:i.id,product:i.product,stock:i.stock,level:i.level}},$f(i),Ae.rot=i.rot,Ag(Xt[i.type]),Qi(),ci())}function MS(n,e,t){bi();let i=ai(),s=Rg(t[0],t[1],i),r=Yf(e),a=null;if(s?(a={o:s},s.cells.forEach(([o,l])=>Ui.add(Zf(o,l,16734810,i)))):r.dist<.35&&Ut.has(r.key)&&(a={wall:r.key},Ui.add(gh(r.key,16734810))),!(n!=="down"||!a)){if(a.o){let o=Xt[s.type];o.kind==="stairs"||o.kind;let l=Math.round(o.price*.5);s.product&&s.stock&&(C.S.storage[s.product]=(C.S.storage[s.product]||0)+s.stock),$f(s),C.S.money+=l,Ll("+"+ht(l),new I(s.x+s.fw/2,i*on+1.5,s.z+s.fd/2)),bn.forEach(c=>{(c.register===s||c.shelf===s)&&(c.path=[])}),(o.kind==="stairs"||o.kind==="elevator")&&eo()}else{let o=Ut.get(a.wall);if(o.open){let l=Vr[o.open.id];(o.open.pair||[a.wall]).forEach(d=>{let h=Ut.get(d);h&&(h.open=null,Os(d))}),C.S.money+=Math.round(l.price*.5)}else{let l=Fs.find(c=>c.id===o.type);Ut.delete(a.wall),Os(a.wall),C.S.money+=Math.round(l.price*.5)}ur()}Ge.place(),Qi(),Lt(),bi(),C.decorOverlay&&pr()}}function xh(){Ae.rot=(Ae.rot+1)%4,Ge.click()}var fr=new Qe;Ke.add(fr);var ea=[];function Cg(){C.mode="land",Ig()}function ia(){for(C.mode="play";fr.children.length;)fr.remove(fr.children[0]);ea.forEach(n=>n.el.remove()),ea.length=0}function Ig(){for(;fr.children.length;)fr.remove(fr.children[0]);ea.forEach(e=>e.el.remove()),ea.length=0;let n=pf(C.S.chunks.length);for(let e=0;e<6;e++)for(let t=0;t<5;t++){let i=e+","+t;if(C.S.chunks.includes(i))continue;let s=vf(i),r=new Ts({color:s?3126144:5593699,transparent:!0,opacity:s?.32:.22,depthWrite:!1}),a=pe(new an(8-.3,8-.3),r,8+e*8+8/2,.08,4+t*8+8/2,!1,!1);if(a.rotation.x=-Math.PI/2,fr.add(a),s){let o=document.createElement("div");o.className="landTag",o.innerHTML=`<b>${ht(n)}</b><span>${8}\xD7${8} m</span>`,document.getElementById("bubbles").appendChild(o),ea.push({el:o,pos:new I(a.position.x,.5,a.position.z)})}}}function Pg(n){if(!n)return;let e=Math.floor((n.x-8)/8),t=Math.floor((n.z-4)/8),i=e+","+t;if(e<0||t<0||e>=6||t>=5||C.S.chunks.includes(i))return;if(!vf(i)){wt("Sadece arsana biti\u015Fik araziler sat\u0131n al\u0131nabilir","bad"),Ge.bad();return}let s=pf(C.S.chunks.length);Dl("Arazi sat\u0131n al",`${8}\xD7${8} m yeni arazi <b>${ht(s)}</b>. Sat\u0131n almak istiyor musun?`,"Sat\u0131n al",()=>{if(C.S.money<s){wt("Yeterli paran yok","bad"),Ge.bad();return}no(s),C.S.chunks.push(i),wl(),Ig(),ur(),Ge.level(),wt("Arazi sat\u0131n al\u0131nd\u0131","good"),Lt()})}var Mh={};function Dg(){let n=new Hi;n.add(new Ps(16777215,10068653,1.8));let e=new Ls(16777215,2.2);e.position.set(3,5,4),n.add(e);let t=new cn(28,1,.05,50),i=160,s=new Pn(i,i,{samples:4});s.texture.colorSpace=fn;let r=new Uint8Array(i*i*4),a=document.createElement("canvas");a.width=a.height=i;let o=a.getContext("2d"),l=Gt.getRenderTarget(),c=Gt.toneMapping,d=null;Gt.toneMapping=ni;let h=u=>{n.add(u),u.rotation.y=-.6;let f=new ei().setFromObject(u),g=f.getCenter(new I),p=f.getSize(new I).length()*.5/Math.sin(14*Math.PI/180);t.position.set(g.x+p*.5,g.y+p*.45,g.z+p*.74),t.lookAt(g),Gt.setRenderTarget(s),Gt.setClearColor(0,0),Gt.clear(),Gt.render(n,t),Gt.readRenderTargetPixels(s,0,0,i,i,r);let m=o.createImageData(i,i);for(let y=0;y<i;y++)for(let M=0;M<i;M++){let _=((i-1-y)*i+M)*4,T=(y*i+M)*4;for(let w=0;w<4;w++)m.data[T+w]=r[_+w]}return o.clearRect(0,0,i,i),o.putImageData(m,0,0),n.remove(u),a.toDataURL()};Ga.forEach(u=>{let f=Xr(u);f.traverse(g=>{g.isLight&&(g.intensity=0)}),Mh[u.id]=h(f)}),Gt.setRenderTarget(l),Gt.toneMapping=c,Gt.setClearColor(0,1),s.dispose()}function wt(n,e="",t=3200,i=null){let s=ce("#toasts"),r=document.createElement("div");for(r.className="toast "+e,r.innerHTML=n,i&&(r.classList.add("clickable"),r.onclick=()=>{i(),r.remove()}),s.appendChild(r);s.children.length>5;)s.firstChild.remove();setTimeout(()=>{r.classList.add("out"),setTimeout(()=>r.remove(),300)},t)}function Ul(n){let e=n.clone().project(os);return{x:(e.x+1)/2*innerWidth,y:(1-e.y)/2*innerHeight,vis:e.z<1&&e.z>-1}}function Ll(n,e,t=!1){let i=Ul(e);if(!i.vis)return;let s=document.createElement("div");s.className="float"+(t?" neg":""),s.textContent=n,s.style.left=i.x+"px",s.style.top=i.y+"px",ce("#bubbles").appendChild(s),setTimeout(()=>s.remove(),1400)}function kg(n,e){let t=ce("#levelBanner");t.innerHTML=`<div class="lvIcon">${Se("levelup",26)}</div><div><b>Seviye ${n}</b><span>${e.length?"Yeni: "+e.map(nn).join(", "):"Ma\u011Fazan b\xFCy\xFCyor"}</span></div>`,t.classList.remove("show"),t.offsetWidth,t.classList.add("show"),setTimeout(()=>t.classList.remove("show"),5500),Lt(!0)}function Dl(n,e,t,i,s="Vazge\xE7"){let r=ce("#modal");r.innerHTML=`<div class="card small"><h2>${nn(n)}</h2><p>${e}</p><div class="row end"><button class="btn ghost" id="mCancel">${s}</button><button class="btn primary" id="mOk">${t}</button></div></div>`,r.classList.add("show"),ce("#mCancel").onclick=()=>{r.classList.remove("show"),Ge.click()},ce("#mOk").onclick=()=>{r.classList.remove("show"),Ge.click(),i()}}var Kf=null;function bh(){let n=C.S;if(!n)return;ce("#hMoney").textContent=ht(n.money),ce("#hMoney").classList.toggle("neg",n.money<0),Kf!==null&&Math.abs(n.money-Kf)>.5&&(ce("#hMoneyPill").classList.remove("pulse"),ce("#hMoneyPill").offsetWidth,ce("#hMoneyPill").classList.add("pulse")),Kf=n.money;let e=pl(n.level);ce("#hLevel").textContent=n.level,ce("#hXp").style.setProperty("--p",Ot(n.xp/e,0,1)),ce("#hLevelPill").title=`Seviye ${n.level} \xB7 ${Math.floor(n.xp)} / ${e} XP`;let t=n.rating,i="";for(let c=1;c<=5;c++)i+=`<i class="${t>=c-.25?"on":t>=c-.75?"half":""}">${Se("star",14)}</i>`;ce("#hStars").innerHTML=i,ce("#hRating").textContent=t.toFixed(1),ce("#hCust").textContent=Th().length;let s=Math.floor(n.time),r=Math.floor((n.time-s)*60),a=n.time<6.5||n.time>19.5;ce("#hClock").innerHTML=`${Se(a?"moon":"sun",16)}<span>${n.day}. g\xFCn \xB7 ${String(s).padStart(2,"0")}:${String(r).padStart(2,"0")}</span>`;let o=ce("#hOpen");o.classList.toggle("open",n.open),o.innerHTML=`${Se("door",16)}<span>${n.open?"A\xC7IK":"KAPALI"}</span>`;let l=ce("#hStorage");if(l){let c=Rl(),d=Cl();l.style.setProperty("--p",c?Ot(d/c,0,1):0),l.title=`Depo ${d} / ${c}`}}var ms=null,ro=null,bS={stock:{title:"Depo & Sipari\u015F",icon:"box",render:SS},restock:{title:"Raflar",icon:"shelf",render:ES},prices:{title:"Fiyatlar",icon:"tag",render:TS},staff:{title:"Personel",icon:"users",render:AS},stats:{title:"\u0130statistik",icon:"chart",render:RS},shelf:{title:"Raf",icon:"shelf",render:wS}};function mr(n,e=null){if(C.mode==="build"&&ta(),C.mode==="land"&&ia(),ms===n&&e===ro){gr();return}ms=n,ro=e,ce("#panel").classList.add("show"),Ge.click(),Lt(!0),xr()}function gr(){ms=null,ro=null,ce("#panel").classList.remove("show"),xr()}var Sh=()=>ms,Lg=0;function Lt(n=!1){if(!ms)return;let e=performance.now();if(!n&&e-Lg<250||!n&&document.activeElement&&document.activeElement.closest&&document.activeElement.closest("#panel")&&document.activeElement.tagName==="INPUT"||!n&&ce("#panel").matches(":hover")&&ms==="prices")return;Lg=e;let t=bS[ms];if(ms==="shelf"&&!gt.has(ro?.id)){gr();return}ce("#pTitle").innerHTML=Se(t.icon,20)+`<span>${ms==="shelf"?nn(xn(ro).name):t.title}</span>`;let i=ce("#pBody"),s=ce("#pFoot"),r=i.scrollTop;s.innerHTML="",s.style.display="none",t.render(i,s,ro),i.scrollTop=r}ce("#pClose").onclick=()=>gr();var Si={},kl=!1,io="order";function SS(n,e){let t=C.S,i=Rl(),s=Cl(),r=vr(),a={parked:"Ma\u011Fazada",toDock:"Rampaya gidiyor",loading:"Y\xFCkleniyor",toStore:"Ma\u011Fazaya d\xF6n\xFCyor",unloading:"Bo\u015Falt\u0131l\u0131yor"}[Te.state],o=yt.state!=="idle"?"T\u0131r yolda":t.orders.length?`Sipari\u015F haz\u0131rlan\u0131yor (${Math.max(0,Math.ceil(Math.min(...t.orders.map(v=>v.eta))))} sn)`:"Bekleyen sipari\u015F yok",l=sa().some(v=>v.role==="sofor"),c=`<div class="flow">
    <div class="fstep"><div class="fic">${Se("truck",18)}</div><b>Toptanc\u0131</b><span>${o}</span></div>
    <div class="farrow">${Se("chevron",14)}</div>
    <div class="fstep"><div class="fic">${Se("warehouse",18)}</div><b>Rampa</b><span>${r} adet bekliyor</span></div>
    <div class="farrow">${Se("chevron",14)}</div>
    <div class="fstep"><div class="fic">${Se("van",18)}</div><b>Minib\xFCs</b><span>${a}</span></div>
    <div class="farrow">${Se("chevron",14)}</div>
    <div class="fstep"><div class="fic">${Se("box",18)}</div><b>Depo</b><span>${s} / ${i}</span></div>
  </div>
  <div class="meter"><i style="width:${i?Math.min(100,s/i*100):0}%"></i></div>
  <div class="row gap" style="margin:10px 0 4px">
    <button class="btn ${r&&Te.state==="parked"?"primary":"ghost"}" id="vanGo" ${r&&Te.state==="parked"?"":"disabled"}>${Se("van",16)} Rampadan getir</button>
    <span class="muted small">${yh().name}: ${yh().cap} adet/sefer \xB7 ${l?"\u015Eof\xF6r bunu otomatik yap\u0131yor.":"\u015Eof\xF6r i\u015Fe al\u0131rsan otomatik."}${Nn.garages.length?"":' <b class="bad">Garaj kap\u0131s\u0131 yok.</b>'}</span>
  </div>
  <div class="vrow">${Wr.map(v=>{let p=(C.S.vehicle||"minibus")===v.id,m=v.level>C.S.level;return`<button class="vcard ${p?"on":""}" data-veh="${v.id}" ${p||m||C.S.money<v.price?"disabled":""}>${Se(v.id==="kamyon"?"truck":"van",18)}<b>${v.name}</b><span>${v.cap} adet</span><em>${p?"Sende":m?"Seviye "+v.level:ht(v.price)}</em></button>`}).join("")}</div>
  <div class="tabs"><button class="${io==="order"?"on":""}" data-tab="order">Sipari\u015F ver</button><button class="${io==="inv"?"on":""}" data-tab="inv">Stok durumu</button>${sa().some(v=>v.role==="mudur")?`<button class="${io==="mgr"?"on":""}" data-tab="mgr">M\xFCd\xFCr ayarlar\u0131</button>`:""}</div>`,d=si.filter(v=>v.level<=t.level);if(io==="order"){d.forEach(M=>{let _=Si[M.id]||0;c+=`<div class="prow"><img class="thumb" src="${Ji[M.id]}"><div class="pmain"><b>${nn(M.name)}</b><span>${mf[M.cat].name} \xB7 koli ${M.box} adet \xB7 ${ht(M.cost*M.box*(kl?1+Jd:1))}</span></div>
        <div class="step"><button data-dec="${M.id}">${Se("minus",14)}</button><span>${_}</span><button data-inc="${M.id}">${Se("plus",14)}</button></div></div>`}),si.filter(M=>M.level>t.level).slice(0,3).forEach(M=>c+=`<div class="prow locked"><img class="thumb" src="${Ji[M.id]}"><div class="pmain"><b>${nn(M.name)}</b><span>Seviye ${M.level}'de a\xE7\u0131l\u0131r</span></div></div>`);let p={};for(let M in Si)Si[M]&&(p[M]=Si[M]*Mn[M].box);let m=Qf(p,kl),y=Object.values(p).reduce((M,_)=>M+_,0);e.style.display="flex",e.innerHTML=`<label class="switch"><input type="checkbox" id="instant" ${kl?"checked":""}><i></i><span>H\u0131zl\u0131 teslimat <em>+%25 \xB7 direkt depoya</em></span></label>
      <div class="row gap"><b>${ht(m)}</b><button class="btn primary" id="doOrder" ${y?"":"disabled"}>${Se("truck",16)} Sipari\u015F ver</button></div>`}else io==="inv"?(c+='<div class="thead"><span></span><span>\xDCr\xFCn</span><span>Depo</span><span>Rafta</span><span>Rampa</span><span>Yolda</span></div>',d.forEach(v=>{let p=0;li().forEach(m=>{m.product===v.id&&(p+=m.stock)}),c+=`<div class="trow"><img class="thumb s" src="${Ji[v.id]}"><span>${nn(v.name)}</span><span>${t.storage[v.id]||0}</span><span>${p}</span><span>${t.dock[v.id]||0}</span><span>${jf(v.id)}</span></div>`})):(c+=`<p class="muted small" style="margin:6px 4px 10px">M\xFCd\xFCr, \xFCr\xFCn\xFCn depo+rampa+yoldaki miktar\u0131 hedefin %60'\u0131n\u0131n alt\u0131na d\xFC\u015F\xFCnce hedefe tamamlayacak kadar sipari\u015F verir. Hedef 0 ise o \xFCr\xFCn\xFC sipari\u015F etmez.</p>
      <label class="switch" style="margin:0 4px 10px"><input type="checkbox" id="mgrInstant" ${t.mgr.instant?"checked":""}><i></i><span>H\u0131zl\u0131 teslimat kullan <em>+%25</em></span></label>`,d.forEach(v=>{let p=t.mgr.targets[v.id]||0;c+=`<div class="prow"><img class="thumb" src="${Ji[v.id]}"><div class="pmain"><b>${nn(v.name)}</b><span>Hedef: ${p} adet (${p/v.box} koli)</span></div>
        <div class="step"><button data-tdec="${v.id}">${Se("minus",14)}</button><span>${p/v.box}</span><button data-tinc="${v.id}">${Se("plus",14)}</button></div></div>`}));n.innerHTML=c,n.querySelectorAll("[data-tab]").forEach(v=>v.onclick=()=>{io=v.dataset.tab,Ge.click(),Lt(!0)}),n.querySelectorAll("[data-inc]").forEach(v=>v.onclick=()=>{Si[v.dataset.inc]=Math.min(50,(Si[v.dataset.inc]||0)+1),Ge.click(),Lt(!0)}),n.querySelectorAll("[data-dec]").forEach(v=>v.onclick=()=>{Si[v.dataset.dec]=Math.max(0,(Si[v.dataset.dec]||0)-1),Ge.click(),Lt(!0)}),n.querySelectorAll("[data-tinc]").forEach(v=>v.onclick=()=>{let p=Mn[v.dataset.tinc];t.mgr.targets[p.id]=Math.min(p.box*40,(t.mgr.targets[p.id]||0)+p.box),Lt(!0)}),n.querySelectorAll("[data-tdec]").forEach(v=>v.onclick=()=>{let p=Mn[v.dataset.tdec];t.mgr.targets[p.id]=Math.max(0,(t.mgr.targets[p.id]||0)-p.box),Lt(!0)});let h=ce("#vanGo");h&&(h.onclick=()=>Rh()),n.querySelectorAll("[data-veh]").forEach(v=>v.onclick=()=>{let p=Wr.find(m=>m.id===v.dataset.veh);Dl("Ara\xE7 sat\u0131n al",`${nn(p.name)} (${p.cap} adet/sefer) <b>${ht(p.price)}</b>. Eski arac\u0131n yerine ge\xE7er.`,"Sat\u0131n al",()=>{zg(p.id),Lt(!0)})});let u=ce("#mgrInstant");u&&(u.onchange=()=>{t.mgr.instant=u.checked});let f=ce("#instant");f&&(f.onchange=()=>{kl=f.checked,Lt(!0)});let g=ce("#doOrder");g&&(g.onclick=()=>{let v={};for(let p in Si)Si[p]&&(v[p]=Si[p]*Mn[p].box);if(ep(v,kl)){for(let p in Si)delete Si[p];Lt(!0)}})}function Ng(n){let e=xn(n);return si.filter(t=>e.accepts.includes(t.cat)&&t.level<=C.S.level)}function Jf(n){let e=xn(n);if(!n.product)return wt("\xD6nce rafa bir \xFCr\xFCn se\xE7","bad"),0;let t=C.S.storage[n.product]||0,i=Math.min(t,e.cap-n.stock);return i<=0?(t||wt(`Depoda ${Mn[n.product].name} yok`,"bad"),0):(C.S.storage[n.product]-=i,n.stock+=i,jr(n),Ni(),i)}function Ug(n,e){n.product!==e&&(n.product&&n.stock&&(C.S.storage[n.product]=(C.S.storage[n.product]||0)+n.stock),n.product=e,n.stock=0,jr(n),Ni())}function ES(n,e){let t=li(),i='<p class="muted small" style="margin:2px 4px 10px">Her rafa bir \xFCr\xFCn ata. "Doldur" depodaki \xFCr\xFCnle raf\u0131 tamamlar. Reyon g\xF6revlisi bunu otomatik yapar.</p>';t.length||(i+=`<div class="empty">${Se("shelf",28)}<span>Hen\xFCz raf\u0131n yok. \u0130n\u015Fa men\xFCs\xFCnden raf yerle\u015Ftir.</span></div>`),t.forEach(r=>{let a=xn(r),o=r.stock/a.cap,l=Ng(r);i+=`<div class="srow"><div class="sthumb">${r.product?`<img src="${Ji[r.product]}">`:`<img src="${Mh[r.type]}">`}</div>
      <div class="pmain"><b>${nn(a.name)}</b>
        <select data-sel="${r.id}"><option value="">\xDCr\xFCn se\xE7\u2026</option>${l.map(c=>`<option value="${c.id}" ${r.product===c.id?"selected":""}>${nn(c.name)} (depo ${C.S.storage[c.id]||0})</option>`).join("")}</select>
        <div class="meter s ${o<.25?"low":""}"><i style="width:${o*100}%"></i></div><span class="small muted">${r.stock} / ${a.cap}</span></div>
      <button class="btn small ${r.product&&r.stock<a.cap&&C.S.storage[r.product]?"primary":"ghost"}" data-fill="${r.id}">Doldur</button></div>`}),n.innerHTML=i,t.length&&(e.style.display="flex",e.innerHTML=`<span class="muted small">${t.filter(r=>r.product&&r.stock<xn(r).cap*.25).length} raf azalm\u0131\u015F</span><button class="btn primary" id="fillAll">${Se("refresh",16)} T\xFCm\xFCn\xFC doldur</button>`),n.querySelectorAll("[data-sel]").forEach(r=>r.onchange=()=>{let a=gt.get(+r.dataset.sel);Ug(a,r.value||null),Ge.click(),Lt(!0)}),n.querySelectorAll("[data-fill]").forEach(r=>r.onclick=()=>{Jf(gt.get(+r.dataset.fill))&&Ge.stock(),Lt(!0)});let s=ce("#fillAll");s&&(s.onclick=()=>{let r=0;li().forEach(a=>{a.product&&(r+=Jf(a))}),r&&(Ge.stock(),wt(`${r} \xFCr\xFCn raflara dizildi`,"good")),Lt(!0)})}function wS(n,e,t){let i=xn(t),s=t.stock/i.cap,r=`<div class="shelfHead"><img src="${Mh[t.type]}"><div><b>${nn(i.name)}</b><span class="muted small">${i.accepts.map(a=>mf[a].name).join(", ")}</span>
    <div class="meter ${s<.25?"low":""}"><i style="width:${s*100}%"></i></div><span class="small">${t.product?nn(Mn[t.product].name)+" \xB7 ":""}${t.stock} / ${i.cap}</span></div></div>
    <div class="sec">\xDCr\xFCn</div><div class="pgrid">`;Ng(t).forEach(a=>r+=`<button class="pcard ${t.product===a.id?"on":""}" data-pick="${a.id}"><img src="${Ji[a.id]}"><b>${nn(a.name)}</b><span>Depo ${C.S.storage[a.id]||0}</span></button>`),r+="</div>",n.innerHTML=r,e.style.display="flex",e.innerHTML=`<span class="muted small">Depoda: ${t.product?C.S.storage[t.product]||0:"-"}</span><button class="btn primary" id="fillOne" ${t.product?"":"disabled"}>${Se("refresh",16)} Doldur</button>`,n.querySelectorAll("[data-pick]").forEach(a=>a.onclick=()=>{Ug(t,a.dataset.pick),Ge.click(),Lt(!0)}),ce("#fillOne").onclick=()=>{Jf(t)&&Ge.stock(),Lt(!0)}}function TS(n){let e='<p class="muted small" style="margin:2px 4px 10px">Piyasa fiyat\u0131n\u0131n \xE7ok \xFCst\xFCne \xE7\u0131karsan m\xFC\u015Fteri \xFCr\xFCn\xFC almaz. Ucuz fiyat daha \xE7ok m\xFC\u015Fteri \xE7eker.</p>';si.filter(t=>t.level<=C.S.level).forEach(t=>{let i=C.S.prices[t.id],s=_h(t.id),r=s>.9?"good":s>.5?"warn":"bad";e+=`<div class="prow wrap"><img class="thumb" src="${Ji[t.id]}"><div class="pmain"><b>${nn(t.name)} <em class="${r}" data-lbl="${t.id}">${ht(i,2)}</em></b>
      <span data-info="${t.id}">Al\u0131\u015F ${ht(t.cost,2)} \xB7 Piyasa ${ht(t.base,2)} \xB7 K\xE2r ${ht(i-t.cost,2)} \xB7 Al\u0131m %${Math.round(s*100)}</span>
      <input type="range" min="0.5" max="2" step="0.05" value="${(i/t.base).toFixed(2)}" data-price="${t.id}"></div></div>`}),n.innerHTML=e,n.querySelectorAll("[data-price]").forEach(t=>{t.oninput=()=>{let i=Mn[t.dataset.price];C.S.prices[i.id]=Math.round(i.base*+t.value*4)/4;let s=C.S.prices[i.id],r=_h(i.id),a=n.querySelector(`[data-lbl="${i.id}"]`);a.textContent=ht(s,2),a.className=r>.9?"good":r>.5?"warn":"bad",n.querySelector(`[data-info="${i.id}"]`).textContent=`Al\u0131\u015F ${ht(i.cost,2)} \xB7 Piyasa ${ht(i.base,2)} \xB7 K\xE2r ${ht(s-i.cost,2)} \xB7 Al\u0131m %${Math.round(r*100)}`}})}function AS(n,e){let t=C.S,i=sa(),s=0;i.forEach(a=>s+=ar[a.role].wage*(a.paused?.5:1));let r='<div class="sec">\u0130\u015Fe al</div><div class="hgrid">';ul.forEach(a=>{let o=a.level>t.level,l=!a.needs||(a.needs==="register"?Jr().some(h=>xn(h).kind==="register"):oi(a.needs).length>0),c={register:"Kasa bankosu gerekir",dumpster:"\xC7\xF6p konteyneri gerekir",desk:"M\xFCd\xFCr masas\u0131 gerekir",findesk:"Finans masas\u0131 gerekir"}[a.needs],d={kasiyer:"register",reyon:"shelf",sofor:"van",temizlik:"broom",mudur:"briefcase",guvenlik:"shield",finans:"coin"}[a.id];r+=`<div class="hcard ${o?"locked":""}"><div class="hic">${Se(d,22)}</div><b>${a.name}</b><span class="small muted">${a.desc}</span>
      ${c?`<span class="small ${l?"good":"bad"}">${l?Se("check",12):Se("alert",12)} ${c}</span>`:""}
      <span class="small">${ht(a.hire)} i\u015Fe al\u0131m \xB7 ${ht(a.wage)}/dk</span>
      <button class="btn small ${o?"ghost":"primary"}" data-hire="${a.id}" ${o||t.money<a.hire?"disabled":""}>${o?"Seviye "+a.level:"\u0130\u015Fe al"}</button></div>`}),r+=`</div><div class="sec">\xC7al\u0131\u015Fanlar (${i.length})</div>`,i.length||(r+=`<div class="empty">${Se("users",26)}<span>Hen\xFCz \xE7al\u0131\u015Fan\u0131n yok.</span></div>`),i.forEach(a=>{let o=6+a.level*4;r+=`<div class="prow"><div class="avatar">${nn(a.name.split(" ").map(l=>l[0]).join(""))}</div><div class="pmain"><b>${nn(a.name)} <em class="muted">Sv. ${a.level}</em></b>
      <span>${ar[a.role].name} \xB7 ${a.paused?"Molada (yar\u0131m maa\u015F)":"\xC7al\u0131\u015F\u0131yor"} \xB7 ${ht(ar[a.role].wage*(a.paused?.5:1))}/dk</span>
      <div class="meter s"><i style="width:${a.xp/o*100}%"></i></div></div>
      <button class="iconbtn" title="${a.paused?"Devam ettir":"Molaya \xE7\u0131kar"}" data-pause="${a.sid}">${Se(a.paused?"play":"pause",16)}</button>
      <button class="iconbtn danger" title="\u0130\u015Ften \xE7\u0131kar" data-fire="${a.sid}">${Se("x",16)}</button></div>`}),n.innerHTML=r,e.style.display="flex",e.innerHTML=`<span>Toplam maa\u015F <b>${ht(s)}/dk</b></span><span class="muted small">Ma\u011Faza kapal\u0131 ve bo\u015Fken maa\u015F \xF6denmez</span>`,n.querySelectorAll("[data-hire]").forEach(a=>a.onclick=()=>{let o=ar[a.dataset.hire];if(C.S.money<o.hire)return;let l=Ah(o.id);Ge.place(),wt(`${Se("user",16)} ${nn(l.name)} ${o.name.toLowerCase()} olarak i\u015Fe ba\u015Flad\u0131`,"good"),o.id==="mudur"&&li().forEach(c=>{c.product&&!C.S.mgr.targets[c.product]&&(C.S.mgr.targets[c.product]=Mn[c.product].box*3)}),Lt(!0)}),n.querySelectorAll("[data-pause]").forEach(a=>a.onclick=()=>{let o=i.find(l=>l.sid===+a.dataset.pause);o.paused=!o.paused,Ge.click(),Lt(!0)}),n.querySelectorAll("[data-fire]").forEach(a=>a.onclick=()=>{let o=i.find(l=>l.sid===+a.dataset.fire);Dl("\u0130\u015Ften \xE7\u0131kar",`${nn(o.name)} i\u015Ften \xE7\u0131kar\u0131ls\u0131n m\u0131?`,"\xC7\u0131kar",()=>{Bg(o),Lt(!0)})})}function RS(n){let e=C.S,t=e.today,i=[...e.history.slice(-6),{day:e.day,...t}],s=Math.max(1,...i.map(a=>a.revenue)),r=`<div class="kpis">
    <div><span>Bug\xFCnk\xFC ciro</span><b>${ht(t.revenue)}</b></div><div><span>Br\xFCt k\xE2r</span><b>${ht(t.profit)}</b></div>
    <div><span>M\xFC\u015Fteri</span><b>${t.customers}</b></div><div><span>Puan</span><b>${e.rating.toFixed(1)}</b></div>
    <div><span>Stok al\u0131m\u0131</span><b class="bad">${ht(t.stock)}</b></div><div><span>Maa\u015F</span><b class="bad">${ht(t.wages)}</b></div>
    <div><span>\u0130n\u015Faat</span><b class="bad">${ht(t.build)}</b></div><div><span>\xC7al\u0131nan</span><b class="bad">${ht(t.stolen)}</b></div></div>
    <div class="sec">Son g\xFCnlerin cirosu</div><div class="bars">`;i.forEach(a=>r+=`<div class="bar"><i style="height:${a.revenue/s*100}%"></i><span>${a.day}</span></div>`),r+=`</div><div class="sec">Ma\u011Faza</div><div class="kpis">
    <div><span>\xC7ekicilik</span><b>${hh()}</b></div><div><span>Raf say\u0131s\u0131</span><b>${li().length}</b></div>
    <div><span>Toplam sat\u0131\u015F</span><b>${e.stats.sold} adet</b></div><div><span>Yerdeki \xE7\xF6p</span><b>${window.__litterCount&&window.__litterCount()||0}</b></div>
    <div><span>Ba\u011Fl\u0131 park yeri</span><b>${Nn.connected} / ${fl}</b></div><div><span>Sat\u0131\u015F bonusu</span><b>%${Math.round(uh()*100)}</b></div></div>`,n.innerHTML=r}var CS=[{id:"build",icon:"hammer",label:"\u0130n\u015Fa",key:"B"},{id:"land",icon:"map",label:"Arazi",key:"L"},{id:"stock",icon:"box",label:"Depo",key:"T"},{id:"restock",icon:"shelf",label:"Raflar",key:"Y"},{id:"prices",icon:"tag",label:"Fiyatlar",key:"P"},{id:"staff",icon:"users",label:"Personel",key:"H"},{id:"stats",icon:"chart",label:"\u0130statistik",key:"I"},{id:"decor",icon:"palette",label:"Dekor",key:"K"}];function Eh(n){if(n==="decor"){qf(),Ge.click(),xr(),jn();return}n==="build"?C.mode==="build"?ta():(gr(),C.mode==="land"&&ia(),Tg(),jn()):n==="land"?C.mode==="land"?ia():(gr(),C.mode==="build"&&ta(),Cg()):mr(n),Ge.click(),xr(),jn()}function xr(){document.querySelectorAll("#toolbar .tb").forEach(n=>n.classList.toggle("on",n.dataset.id===ms||n.dataset.id===C.mode||n.dataset.id==="decor"&&C.decorOverlay)),ce("#buildDock").classList.toggle("show",C.mode==="build"),ce("#landHint").classList.toggle("show",C.mode==="land")}function IS(){ce("#toolbar").innerHTML=CS.map(n=>`<button class="tb" data-id="${n.id}">${Se(n.icon,22)}<span>${n.label}</span><kbd>${n.key}</kbd></button>`).join("")+`<div class="tsep"></div><button class="tb" data-id="walls" title="Duvarlar\u0131 al\xE7alt (V)">${Se("layers",22)}<span>Duvarlar</span><kbd>V</kbd></button><button class="tb" data-id="menu">${Se("settings",22)}<span>Men\xFC</span><kbd>Esc</kbd></button>`,document.querySelectorAll("#toolbar .tb").forEach(n=>n.onclick=()=>{if(n.dataset.id==="menu")return Fl();if(n.dataset.id==="walls")return window.__toggleWalls();Eh(n.dataset.id)})}var so="yapi",PS=[{id:"yapi",name:"Duvar & kap\u0131",icon:"wall"},{id:"zemin",name:"Zemin & asfalt",icon:"floor"},{id:"boya",name:"Boya",icon:"paint"},...Wm];function jn(){if(C.mode!=="build")return;let n=C.S,e=Ae.tool,t=`<div class="bdTools">
    <button class="bt ${e?"":"on"}" data-tool="none" title="Se\xE7">${Se("cursor",18)}</button>
    <button class="bt ${e?.kind==="move"?"on":""}" data-tool="move" title="Ta\u015F\u0131 (M)">${Se("move",18)}</button>
    <button class="bt ${e?.kind==="sell"?"on":""}" data-tool="sell" title="Sat / Kald\u0131r (X)">${Se("trash",18)}</button>
    <button class="bt" data-tool="rot" title="D\xF6nd\xFCr (R)">${Se("rotate",18)}</button>
    <button class="bt ${C.decorOverlay?"on":""}" data-tool="decor" title="Dekorasyon haritas\u0131 (K)">${Se("palette",18)}</button></div>
    <div class="bdCats">${PS.map(a=>`<button class="${so===a.id?"on":""}" data-cat="${a.id}">${Se(a.icon,16)}<span>${a.name}</span></button>`).join("")}</div><div class="bdItems">`,i=(a,o,l,c,d,h="")=>{let u=d>n.level;return`<button class="bcard ${a?"on":""} ${u?"locked":""}" ${u?"disabled":""} ${h}>${o}<b>${nn(l)}</b><span>${u?"Seviye "+d:c}</span></button>`};so==="yapi"?(Fs.forEach(a=>t+=i(e?.kind==="wall"&&e.id===a.id,`<div class="swatch wall ${a.id}" style="--c:#${a.color.toString(16).padStart(6,"0")}">${Se("wall",26)}</div>`,a.name,ht(a.price)+"/m",a.level,`data-wall="${a.id}"`)),gf.forEach(a=>t+=i(e?.kind==="opening"&&e.id===a.id,`<div class="swatch">${Se(a.kind==="door"?"door":"window",26)}</div>`,a.name,ht(a.price),a.level,`data-open="${a.id}"`))):so==="zemin"?(xf.forEach(a=>t+=i(e?.kind==="floor"&&e.id===a.id,`<div class="swatch floor f-${a.id}"></div>`,a.name,ht(a.price)+"/m\xB2",a.level,`data-floor="${a.id}" title="Dekor +${a.decor}${a.road?" \xB7 ara\xE7lar bu yolu kullan\u0131r":""}"`)),t+=i(e?.kind==="floor"&&e.id==="none",`<div class="swatch">${Se("x",26)}</div>`,"Zemini kald\u0131r","\xDCcretsiz",1,'data-floor="none"')):so==="boya"?Xm.forEach(a=>t+=i(e?.kind==="paint"&&e.color===a,`<div class="swatch paint" style="background:#${a.toString(16).padStart(6,"0")}"></div>`,"#"+a.toString(16).padStart(6,"0").toUpperCase(),ht(2)+"/m",1,`data-paint="${a}"`)):Ga.filter(a=>a.cat===so).forEach(a=>t+=i(e?.kind==="item"&&e.id===a.id,`<img src="${Mh[a.id]}">`,a.name,ht(a.price),a.level,`data-item="${a.id}" title="${nn(a.desc)}"`)),t+="</div>";let s=ce("#buildDock"),r=s.querySelector(".bdItems")?.scrollLeft||0;s.innerHTML=t,s.querySelector(".bdItems").scrollLeft=r,s.querySelectorAll("[data-cat]").forEach(a=>a.onclick=()=>{so=a.dataset.cat,Ge.click(),jn()}),s.querySelectorAll("[data-tool]").forEach(a=>a.onclick=()=>{let o=a.dataset.tool;Ge.click(),o==="none"?na():o==="rot"?xh():o==="decor"?qf():es({kind:o}),jn()}),s.querySelectorAll("[data-wall]").forEach(a=>a.onclick=()=>{es({kind:"wall",id:a.dataset.wall}),Ge.click(),jn()}),s.querySelectorAll("[data-open]").forEach(a=>a.onclick=()=>{es({kind:"opening",id:a.dataset.open}),Ge.click(),jn()}),s.querySelectorAll("[data-floor]").forEach(a=>a.onclick=()=>{es({kind:"floor",id:a.dataset.floor}),Ge.click(),jn()}),s.querySelectorAll("[data-paint]").forEach(a=>a.onclick=()=>{es({kind:"paint",color:+a.dataset.paint}),Ge.click(),jn()}),s.querySelectorAll("[data-item]").forEach(a=>a.onclick=()=>{es({kind:"item",id:a.dataset.item}),Ge.click(),jn()})}function ci(){let n=ce("#buildBar");if(!n)return;if(C.mode!=="build"){n.classList.remove("show");return}let e=Ae.tool,t;e?e.kind==="item"?t=`<b>${nn(Xt[e.id].name)}</b> \xB7 Sol t\u0131k: yerle\u015Ftir \xB7 R: d\xF6nd\xFCr \xB7 Sa\u011F t\u0131k / Esc: b\u0131rak`:e.kind==="wall"?t=Ae.dragInfo?`<b>${Ae.dragInfo}</b> \xB7 b\u0131rak\u0131nca in\u015Fa edilir`:"Duvar \xE7izmek i\xE7in bir k\xF6\u015Feye t\u0131kla ve s\xFCr\xFCkle":e.kind==="floor"?t=Ae.dragInfo?`<b>${Ae.dragInfo}</b>`:"Zemin d\xF6\u015Femek i\xE7in t\u0131kla ve alan se\xE7mek i\xE7in s\xFCr\xFCkle":e.kind==="opening"?t="Mevcut bir duvar\u0131n \xFCzerine t\u0131kla":e.kind==="paint"?t="Duvarlara t\u0131kla ya da s\xFCr\xFCkle":e.kind==="move"?t=Ae.moving?"Yeni yere t\u0131kla \xB7 R: d\xF6nd\xFCr \xB7 Esc: iptal":"Ta\u015F\u0131mak istedi\u011Fin e\u015Fyaya t\u0131kla":e.kind==="sell"&&(t="Satmak istedi\u011Fin e\u015Fya, duvar, kap\u0131 ya da pencereye t\u0131kla (%50 iade)"):t="Bir ara\xE7 ya da e\u015Fya se\xE7 \xB7 Sa\u011F t\u0131k s\xFCr\xFCkle: kameray\u0131 d\xF6nd\xFCr",n.innerHTML=t,n.classList.add("show")}function wh(n=!0){ce("#menu").classList.toggle("show",n),n&&LS()}function LS(){let n=window.__hasSave&&window.__hasSave(),e=Kn?.info?.()||{};ce("#menuBtns").innerHTML=`
    ${n?`<button class="mbtn primary" id="mContinue">${Se("play",20)}<span>Devam et</span></button>`:""}
    <button class="mbtn ${n?"":"primary"}" id="mNew">${Se("plus",20)}<span>Yeni oyun</span></button>
    <button class="mbtn" id="mSettings">${Se("settings",20)}<span>Ayarlar</span></button>
    <button class="mbtn" id="mHelp">${Se("info",20)}<span>Nas\u0131l oynan\u0131r</span></button>
    ${Kn?`<button class="mbtn" id="mQuit">${Se("exit",20)}<span>\xC7\u0131k\u0131\u015F</span></button>`:""}`,ce("#menuVer").innerHTML=`${Se("refresh",13)} S\xFCr\xFCm ${hl}${e.status?" \xB7 "+nn(e.status):""}`;let t=ce("#mContinue");t&&(t.onclick=()=>{Ge.click(),window.__continueGame()}),ce("#mNew").onclick=()=>{Ge.click(),n?Dl("Yeni oyun","Kay\u0131tl\u0131 oyunun silinecek. Emin misin?","Yeni oyun ba\u015Flat",()=>window.__newGame()):window.__newGame()},ce("#mSettings").onclick=()=>{Ge.click(),vh()},ce("#mHelp").onclick=()=>{Ge.click(),Fg()};let i=ce("#mQuit");i&&(i.onclick=()=>Kn.quit())}function Fl(){if(!C.running)return;C.paused=!0,Ge.click();let n=ce("#modal");n.innerHTML=`<div class="card pause"><h2>Duraklat\u0131ld\u0131</h2>
    <button class="mbtn primary" id="pResume">${Se("play",20)}<span>Devam et</span></button>
    <button class="mbtn" id="pSave">${Se("save",20)}<span>Kaydet</span></button>
    <button class="mbtn" id="pSettings">${Se("settings",20)}<span>Ayarlar</span></button>
    <button class="mbtn" id="pHelp">${Se("info",20)}<span>Nas\u0131l oynan\u0131r</span></button>
    <button class="mbtn" id="pMenu">${Se("home",20)}<span>Ana men\xFCye d\xF6n</span></button>
    ${Kn?`<button class="mbtn" id="pQuit">${Se("exit",20)}<span>Kaydet ve \xE7\u0131k</span></button>`:""}</div>`,n.classList.add("show"),ce("#pResume").onclick=()=>Nl(),ce("#pSave").onclick=()=>{window.__saveGame(),wt(`${Se("save",16)} Oyun kaydedildi`,"good"),Nl()},ce("#pSettings").onclick=()=>vh(!0),ce("#pHelp").onclick=()=>Fg(!0),ce("#pMenu").onclick=()=>{window.__saveGame(),Nl(),window.__toMenu()};let e=ce("#pQuit");e&&(e.onclick=()=>{window.__saveGame(),Kn.quit()})}function Nl(){C.paused=!1,ce("#modal").classList.remove("show")}function vh(n=!1){let e=C.settings,t=ce("#modal");t.innerHTML=`<div class="card"><h2>Ayarlar</h2>
    <div class="set"><span>G\xF6lgeler</span><div class="seg" id="sShadow">${["Kapal\u0131","Orta","Y\xFCksek"].map((i,s)=>`<button data-v="${s}" class="${e.shadows===s?"on":""}">${i}</button>`).join("")}</div></div>
    <div class="set"><span>\xC7\xF6z\xFCn\xFCrl\xFCk</span><div class="seg" id="sScale">${[[.6,"%60"],[.8,"%80"],[1,"%100"]].map(([i,s])=>`<button data-v="${i}" class="${e.scale===i?"on":""}">${s}</button>`).join("")}</div></div>
    <div class="set"><span>Ses</span><input type="range" min="0" max="1" step="0.05" value="${e.volume}" id="sVol"></div>
    <div class="set"><span>Kamera h\u0131z\u0131</span><input type="range" min="0.4" max="2" step="0.1" value="${e.camSpeed}" id="sCam"></div>
    <div class="set"><span>Kenardan kayd\u0131rma</span><label class="switch"><input type="checkbox" id="sEdge" ${e.edgeScroll?"checked":""}><i></i></label></div>
    <div class="row end"><button class="btn primary" id="sDone">Tamam</button></div></div>`,t.classList.add("show"),t.querySelectorAll("#sShadow button").forEach(i=>i.onclick=()=>{e.shadows=+i.dataset.v,window.__applySettings(),vh(n)}),t.querySelectorAll("#sScale button").forEach(i=>i.onclick=()=>{e.scale=+i.dataset.v,window.__applySettings(),vh(n)}),ce("#sVol").oninput=i=>{e.volume=+i.target.value},ce("#sVol").onchange=()=>{window.__applySettings(),Ge.click()},ce("#sCam").oninput=i=>{e.camSpeed=+i.target.value,window.__applySettings()},ce("#sEdge").onchange=i=>{e.edgeScroll=i.target.checked,window.__applySettings()},ce("#sDone").onclick=()=>{n?Fl():t.classList.remove("show")}}function Fg(n=!1){let e=ce("#modal"),t=(i,s,r)=>`<div class="hstep"><div class="hic">${Se(i,20)}</div><div><b>${s}</b><span>${r}</span></div></div>`;e.innerHTML=`<div class="card wide"><h2>Nas\u0131l oynan\u0131r</h2><div class="hsteps">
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
    <div class="row end"><button class="btn primary" id="hDone">Tamam</button></div></div>`,e.classList.add("show"),ce("#hDone").onclick=()=>{n?Fl():e.classList.remove("show")}}function ao(n){C.view=Ot(n,0,ut),ps(),Ge.click(),Ol(),C.mode==="build"&&mh(!0),C.decorOverlay&&pr(),window.__onViewChange&&window.__onViewChange()}function Ol(){let n=C.view,e=n>=ut?"\xC7at\u0131":n===0?"Zemin kat":n+". kat";ce("#fLabel").innerHTML=`${Se(n>=ut?"roof":"layers",16)}<span>${e}</span>`,ce("#fUp").disabled=n>=(C.mode==="build"?ut-1:ut),ce("#fDown").disabled=n<=0}function DS(){let n=C.S.rc,e=`<b class="rpTitle">Ma\u011Faza puan\u0131 ${C.S.rating.toFixed(1)}</b>`;return Va.forEach(t=>{let i=n[t.id]??3.5,s=i>=4?"good":i>=2.8?"warn":"bad";e+=`<div class="rpRow"><span>${t.name}</span><div class="rpBar ${s}"><i style="width:${i/5*100}%"></i></div><em>${i.toFixed(1)}</em></div><div class="rpTip">${t.tip}</div>`}),e+=`<div class="rpFoot">Ba\u011Fl\u0131 park yeri: <b>${Nn.connected}</b> / ${fl} \xB7 M\xFC\u015Fteri etkisi %${Math.round(tp()*100)}</div>`,e}function Og(){IS(),ce("#fUp").innerHTML=Se("up",18),ce("#fDown").innerHTML=Se("down",18),ce("#fUp").onclick=()=>ao(C.view+1),ce("#fDown").onclick=()=>ao(C.view-1);let n=ce("#ratingPop"),e=ce("#hRatingPill");e.onmouseenter=()=>{n.innerHTML=DS(),n.classList.add("show")},e.onmouseleave=()=>n.classList.remove("show"),Ol(),ce("#hOpen").onclick=()=>{C.S.open=!C.S.open,Ge.open(),wt(C.S.open?`${Se("door",16)} Ma\u011Faza a\xE7\u0131ld\u0131`:`${Se("door",16)} Ma\u011Faza kapand\u0131. \u0130\xE7erideki m\xFC\u015Fteriler al\u0131\u015Fveri\u015Fini bitirecek.`,C.S.open?"good":""),bh()},ce("#hMoneyPill").onclick=()=>mr("stats"),ce("#hStorage").onclick=()=>mr("stock")}var Hg=n=>Ji[n]||"",bn=[],hi=[],Hs=[],Ch=n=>[Ot(Math.floor(n.x),0,63),Ot(Math.floor(n.z),0,55)];function qg(n,e,t={}){let i={kind:n,mesh:ig(e),pos:new I,l:0,path:null,goal:null,speed:fe(1.5,1.9),state:"idle",timer:0,bubble:null,...t};return Ke.add(i.mesh),bn.push(i),i}function Ih(n){Ke.remove(n.mesh),n.bubble&&n.bubble.el.remove();let e=bn.indexOf(n);if(e>=0&&bn.splice(e,1),n.register){let t=n.register.queue,i=t.indexOf(n);i>=0&&t.splice(i,1)}n.post&&n.post.cashier===n&&(n.post.cashier=null),n.post&&n.post.rep===n&&(n.post.rep=null),n.job&&n.job.shelf&&n.job.shelf.reserved===n&&(n.job.shelf.reserved=null),n.job&&n.job.units&&n.job.pid&&(C.S.storage[n.job.pid]=(C.S.storage[n.job.pid]||0)+n.job.units),n.litterT&&(n.litterT.reserved=null),n.car&&n.car.state==="parked"&&jg(n.car)}var kS=n=>n.kind==="staff"?"s":"c";function _r(n,e,t,i=n.l){let[s,r]=Ch(n.pos),a=Km(s,r,n.l,e,t,i,kS(n));return n.path=a,n.goal=a?[e,t,i]:null,!!a}function Qi(){bn.forEach(n=>{n.goal&&n.path&&(_r(n,n.goal[0],n.goal[1],n.goal[2])||(n.path=null))})}var Bl=new I;function di(n,e){if(!n.path)return!1;if(!n.path.length)return!0;let[t,i,s]=n.path[0];Bl.set(t+.5,s*on,i+.5);let r=Bl.x-n.pos.x,a=Bl.y-n.pos.y,o=Bl.z-n.pos.z,l=Math.hypot(r,a,o),c=n.speed*e*(a!==0&&Math.abs(r)+Math.abs(o)<.1?.7:1);return l<=c?(n.pos.copy(Bl),n.l=s,n.path.shift()):(n.pos.x+=r/l*c,n.pos.y+=a/l*c,n.pos.z+=o/l*c),Math.hypot(r,o)>.01&&(n.mesh.rotation.y=Yd(n.mesh.rotation.y,Math.atan2(r,o),Math.min(1,e*10))),n.moving=!0,n.path.length===0}function oo(n,e){n.mesh.rotation.y=Math.atan2(e.x-n.pos.x,e.z-n.pos.z)}function Gs(n,e,t=n.l){let i=e.filter(([s,r])=>Yi(s,r,t));i.sort((s,r)=>Math.hypot(s[0]+.5-n.pos.x,s[1]+.5-n.pos.z)-Math.hypot(r[0]+.5-n.pos.x,r[1]+.5-n.pos.z));for(let s of i)if(_r(n,s[0],s[1],t))return s;return null}function Cn(n,e,t="",i=2.4){if(!n.bubble){let s=document.createElement("div");s.className="bubble",document.getElementById("bubbles").appendChild(s),n.bubble={el:s,t:0}}n.bubble.el.className="bubble "+t,n.bubble.el.innerHTML=e.startsWith("<")?e:Se(e,16),n.bubble.t=i,n.bubble.el.style.display="flex"}function zs(n,e,t=.06){let i=C.S.rc;i[n]=Ot((i[n]??3.5)*(1-t)+Ot(e,1,5)*t,1,5);let s=0;Va.forEach(r=>s+=r.w*(i[r.id]??3.5)),C.S.rating=Ot(s,1,5)}function NS(){let n=new Set(li().filter(t=>t.product&&t.stock>0).map(t=>t.product)).size,e=si.filter(t=>t.level<=C.S.level).length;return Ot(1+4*n/Math.max(4,e*.55),1,5)}var np=4,Th=()=>bn.filter(n=>n.kind==="customer");function Yg(){let n=new Set;return li().forEach(e=>{e.product&&e.stock>0&&n.add(e.product)}),[...n]}var US=()=>si.filter(n=>n.level<=C.S.level);function Gg(n){let e=n.reduce((i,s)=>i+s.demand,0),t=Math.random()*e;for(let i of n)if(t-=i.demand,t<=0)return i.id;return n[0].id}function _h(n){let e=C.S.prices[n]/Mn[n].base;return e<=.9?1:e<=1.1?.96:Math.max(0,1-(e-1.1)*2.3)}function FS(){let n=Nn.spots.filter(e=>!e.car&&gt.has(e.o.id));return n.length?tn(n):null}function Zg(n,e=0){let t=qg("customer",{},{speed:fe(1.45,1.9)});t.pos.copy(n),t.l=e,t.exitLeft=Math.random()<.5;let i=Yg().map(l=>Mn[l]),s=US(),r=1+Math.floor(Math.random()*Math.min(4,1.5+C.S.level/2));t.wants=[];for(let l=0;l<r;l++){let c=i.length&&Math.random()<.9?Gg(i):Gg(s),h=Mn[c].base>500?1:1+(Math.random()<.4?1:0)+(Math.random()<.12?2:0);t.wants.find(u=>u.pid===c)||t.wants.push({pid:c,qty:h})}t.budget=fe(60,450)*(1+C.S.level*.35)*(Math.random()<.3?25:1);let a=bn.some(l=>l.role==="guvenlik"),o=oi("camera").length;return t.thief=Math.random()<(a||o?.03:.05),t.cart=[],t.missing=0,t.expensive=0,t.decorSum=0,t.decorN=0,t.state="nextItem",t.path=[],t.mesh.position.copy(t.pos),t.basket=rg(),t.basket.visible=!1,t.mesh.userData.hold.add(t.basket),t.basket.position.set(.22,-.25,-.2),t}function OS(){let n=Nn.connected?FS():null,e=Math.random()<.7;if(e&&n){VS(n);return}if(e&&Nn.connected&&zs("parking",1,.08),!e||Math.random()<.45){let t=Math.random()<.5;Zg(new I(t?-12:76,0,fe(44+.3,45+.7)))}else Nn.connected||zs("parking",1.5,.05)}function zl(n,e){if(n.register){let t=n.register.queue,i=t.indexOf(n);i>=0&&t.splice(i,1),n.register=null}if(n.state=e==="thief"?"thiefOut":"leaving",n.basket.visible=!1,n.car)_r(n,n.car.access[0],n.car.access[1],0)||(n.path=[]),e!=="thief"&&(n.state="toCar");else{let t=n.exitLeft?0:63;_r(n,t,44+(Math.random()<.5?0:1),0)||(n.path=[]),n.path.push([n.exitLeft?-13:77,45,0])}e!=="thief"&&(zs("price",5-n.expensive*1.6),zs("stock",e==="angry"?2:5-n.missing*1.4),zs("variety",NS(),.03),zs("clean",5-Math.min(4,hi.length*.25)),n.decorN&&zs("decor",1+Ot(n.decorSum/n.decorN,0,6)*.67),zs("wait",e==="angry"?1:5-Math.max(0,((n.wait||0)-15)/9)),n.car&&zs("parking",5,.04),C.S.today.customers++)}function BS(n,e){switch(n.state){case"nextItem":{if(n.path&&n.path.length){di(n,e);return}let t=n.wants.shift();if(!t){n.state=n.cart.length&&n.thief?"steal":"checkBudget";return}let i=li().filter(s=>s.product===t.pid&&s.stock>0).sort((s,r)=>Rn(s).distanceTo(n.pos)-Rn(r).distanceTo(n.pos));for(let s of i)if(Gs(n,Zi(s),s.level)){n.shelf=s,n.want=t,n.state="toShelf";return}n.missing++,Cn(n,`<img src="${Hg(t.pid)}">`+Se("question",14),"warn"),n.path=[];return}case"toShelf":{if(!gt.has(n.shelf?.id)){n.state="nextItem",n.path=[];return}let[t,i]=Ch(n.pos);Qr[n.l][vt(t,i)]&&(n.basket.visible=!0),di(n,e)?(n.state="browse",n.timer=fe(.9,1.8),oo(n,Rn(n.shelf)),n.decorSum+=Eg(t,i,n.l),n.decorN++):n.path||(n.state="nextItem",n.path=[]);return}case"browse":{if(n.timer-=e,n.timer>0)return;let t=n.shelf,i=n.want;if(t&&gt.has(t.id)&&t.product===i.pid&&t.stock>0)if(Math.random()<_h(i.pid)){let s=Math.min(i.qty,t.stock);t.stock-=s,jr(t),n.cart.push({pid:i.pid,n:s,price:C.S.prices[i.pid]}),n.basket.visible=!0}else n.expensive++,Cn(n,"nomoney","bad");else n.missing++,Cn(n,`<img src="${Hg(i.pid)}">`+Se("question",14),"warn");n.shelf=null,n.state="nextItem",n.path=[];return}case"checkBudget":{let t=n.cart.reduce((s,r)=>s+r.n*r.price,0);if(t<=n.budget||n.loan){n.state="toRegister";return}let i=oi("findesk").find(s=>s.rep&&s.rep.atPost&&!s.rep.paused);if(i&&t>=Vm&&Gs(n,Zi(i),i.level)){n.state="toFinance",n.desk=i,Cn(n,"coin","warn");return}for(n.cart.sort((s,r)=>r.price-s.price);n.cart.length&&n.cart.reduce((s,r)=>s+r.n*r.price,0)>n.budget;){let s=n.cart.shift();C.S.storage[s.pid]=(C.S.storage[s.pid]||0)+s.n,n.expensive++}Cn(n,"nomoney","bad"),n.state="toRegister";return}case"toFinance":{if(!gt.has(n.desk?.id)){n.loan=!0,n.state="toRegister";return}(di(n,e)||!n.path)&&(oo(n,Rn(n.desk)),n.timer=4,n.state="financing");return}case"financing":n.timer-=e,n.timer<=0&&(n.loan=!0,Cn(n,"check","good"),n.desk.rep&&yr(n.desk.rep,1),n.state="toRegister");return;case"toRegister":{if(!n.cart.length){Cn(n,n.missing?"frown":"smile",n.missing?"bad":""),zl(n);return}let t=Jr().filter(s=>Zi(s).some(r=>Yi(r[0],r[1],s.level)));if(!t.length){Cn(n,"angry","bad"),rp(n),zl(n,"angry"),C.warnedNoReg||(C.warnedNoReg=!0,wt("Kasa yok! M\xFC\u015Fteriler \xF6deme yapam\u0131yor.","bad"));return}let i=s=>s.queue.length*2+(Ph(s)?0:3)+Rn(s).distanceTo(n.pos)*.05;t.sort((s,r)=>i(s)-i(r)),n.register=t[0],n.register.queue.push(n),n.slotIdx=-1,n.wait=0,n.pay=0,n.state="queue";return}case"queue":{let t=n.register;if(!t||!gt.has(t.id)){n.register=null,n.state="toRegister";return}let i=t.queue.indexOf(n);if(i!==n.slotIdx){n.slotIdx=i;let s=HS(t,i);s&&_r(n,s[0],s[1],t.level)}di(n,e),(!n.path||!n.path.length)&&oo(n,Rn(t)),n.wait+=e,n.wait>32&&n.wait<32+e*1.5&&Cn(n,"hourglass","warn"),n.wait>60&&n.pay===0&&(Cn(n,"angry","bad"),rp(n),zl(n,"angry"));return}case"steal":zl(n,"thief");return;case"thiefOut":case"leaving":case"toCar":{n.state==="thiefOut"&&!n.caughtCheck&&zS(n),(di(n,e)||!n.path)&&(n.car&&(jg(n.car),n.car.customer=null,n.car=null),Ih(n));return}}}function rp(n){n.cart.forEach(e=>C.S.storage[e.pid]=(C.S.storage[e.pid]||0)+e.n),n.cart=[]}function zS(n){let[e,t]=Ch(n.pos);if(Qr[n.l][vt(e,t)])return oi("gate").find(o=>o.level===n.l&&o.cells.some(([l,c])=>l===e&&c===t))?(n.caughtCheck=!0,Vg(n,Math.random()<(bn.some(o=>o.role==="guvenlik")?.95:.6))):void 0;n.caughtCheck=!0;let i=bn.filter(a=>a.role==="guvenlik"&&!a.paused),s=oi("camera").some(a=>Rn(a).distanceTo(n.pos)<9),r=i.some(a=>a.pos.distanceTo(n.pos)<(s?22:9));Vg(n,i.length&&(r||s&&Math.random()<.7))}function Vg(n,e){let t=n.cart.reduce((i,s)=>i+s.n*s.price,0);if(e){let i=bn.filter(s=>s.role==="guvenlik").sort((s,r)=>s.pos.distanceTo(n.pos)-r.pos.distanceTo(n.pos))[0];Cn(n,"thief","bad",3),i&&(Cn(i,"shield","good",3),yr(i,2)),rp(n),wt(`${Se("shield",16)} H\u0131rs\u0131z yakaland\u0131, ${ht(t)} de\u011Ferinde \xFCr\xFCn kurtar\u0131ld\u0131`,"good")}else t>0&&(Cn(n,"thief","bad",3),C.S.today.stolen+=t,wt(`${Se("thief",16)} H\u0131rs\u0131zl\u0131k! ${ht(t)} de\u011Ferinde \xFCr\xFCn \xE7al\u0131nd\u0131.`,"bad"))}function HS(n,e){let t=Zi(n);if(!t.length)return null;let[i,s]=Xa[n.rot],r=t[0],a=r;for(let o=1;o<=e;o++){let l=[r[0]+i*o,r[1]+s*o];if(Yi(l[0],l[1],n.level)&&!Pi(a[0],a[1],l[0],l[1],n.level,"c"))a=l;else break}return a}function Ph(n){return xn(n).kind==="selfcheck"?"self":n.cashier&&n.cashier.atPost&&!n.cashier.paused?"staff":null}function lp(n){let e=n.queue[0];return!e||e.slotIdx!==0||e.path&&e.path.length?!1:(e.pay+=.9,Ge.click(),!0)}function GS(n){for(let e of Jr()){let t=Ph(e),i=e.queue[0],s=e.mesh.userData.screen;if(s&&(s.material.emissiveIntensity=t||i&&i.pay>0?1.2:.25),!i||i.slotIdx!==0||i.path&&i.path.length)continue;let r=i.cart.reduce((a,o)=>a+o.n,0);if(t==="staff"?i.pay+=n*(1+.1*(e.cashier.level-1)):t==="self"&&(i.pay+=n*.6),i.pay>=1+r*.45){let a=i.cart.reduce((c,d)=>c+d.n*d.price,0),o=i.cart.reduce((c,d)=>c+d.n*Mn[d.pid].cost,0);a*=1+uh(),i.loan&&(a*=1.08),C.S.money+=a,C.S.today.revenue+=a,C.S.today.profit+=a-o,C.S.stats.sold+=r,C.S.stats.revenue+=a,tE(Math.min(a,3e3)*.5+Math.max(0,a-3e3)*.05);let l=Rn(e);l.y+=2,Ll("+"+ht(a),l),Ge.cash(),Cn(i,"smile","good"),t==="staff"&&yr(e.cashier,1),i.paid=!0,i.cart=[],zl(i)}}}var Kg=7;function Jg(n){let e=Mf();return e.sort((t,i)=>Math.abs(t[0]-n[0])-Math.abs(i[0]-n[0])),e[0]}function VS(n){let e=Jg(n.access);if(!e)return;let t=nh(e,n.access);if(!t)return;let i=Math.random()<.5,s=i?Bt.lane1:Bt.lane2,r=e[0]+.5,a=[[i?-70:140,s],[r+(i?-5:5),s],[r,s-1.4],[r,44+.5],...t.map(([d,h])=>[d+.5,h+.5])],o=n.o;a.push([o.x+o.fw/2,o.z+o.fd/2]);let l=Ml();l.position.set(a[0][0],0,a[0][1]),Ke.add(l);let c={mesh:l,pts:a,i:1,state:"arriving",spot:n,access:n.access,ent:e,speed:Kg,x:a[0][0],z:a[0][1]};l.rotation.y=i?0:Math.PI,n.car=c,Hs.push(c)}function jg(n){if(n.state==="leaving")return;let e=nh(n.access,n.ent)||[],t=n.ent[0]+.5,i=Math.random()<.5,s=i?Bt.lane2:Bt.lane1;n.pts=[[n.access[0]+.5,n.access[1]+.5],...e.map(([r,a])=>[r+.5,a+.5]),[t,44+.5],[t,s-.6],[t+(i?-5:5),s],[i?-80:150,s]],n.i=0,n.state="leaving",n.speed=Kg}function WS(n){for(let e of[...Hs]){if(e.state==="parked")continue;let t=e.pts[e.i];if(!t){if(e.state==="arriving"){e.state="parked";let l=e.spot.o,[c,d]=Xa[l.rot];e.mesh.rotation.y=Math.atan2(-c,-d)-Math.PI/2;let h=Zg(new I(e.access[0]+.5,0,e.access[1]+.5));h.car=e,e.customer=h}else Ke.remove(e.mesh),Hs.splice(Hs.indexOf(e),1),e.spot.car===e&&(e.spot.car=null);continue}let i=t[0]-e.x,s=t[1]-e.z,r=Math.hypot(i,s),o=(e.i>3&&e.i<e.pts.length-3?4:e.speed)*n;r<=o?(e.x=t[0],e.z=t[1],e.i++):(e.x+=i/r*o,e.z+=s/r*o),r>.05&&(e.mesh.rotation.y=Yd(e.mesh.rotation.y,Math.atan2(i,s)-Math.PI/2,Math.min(1,n*6))),e.mesh.position.set(e.x,0,e.z)}}function Qg(){Hs.forEach(n=>Ke.remove(n.mesh)),Hs.length=0,Nn.spots.forEach(n=>n.car=null)}function cp(n,e,t=0){let i=ag();i.position.set(n+fe(.2,.8),.04,e+fe(.2,.8)),fs[t].add(i),hi.push({x:n,z:e,l:t,mesh:i,reserved:null})}function Lh(n){n.mesh.parent&&n.mesh.parent.remove(n.mesh);let e=hi.indexOf(n);e>=0&&hi.splice(e,1)}function $S(n,e){if(n.kind!=="customer"||n.state==="leaving"||n.state==="thiefOut"||n.state==="toCar"||Math.random()>e*.006)return;let[t,i]=Ch(n.pos);!_i(t,i)||hi.length>40||An[n.l][vt(t,i)]||oi("bin").some(s=>s.level===n.l&&Rn(s).distanceTo(n.pos)<6)||cp(t,i,n.l)}var XS={kasiyer:{top:3126144,staff:2062935},reyon:{top:16747586,staff:14181674},sofor:{top:2775992,cap:2047872,staff:2047872},temizlik:{top:9082019,staff:5989747},mudur:{top:2895928,pants:2895928,staff:16777215},guvenlik:{top:1119e3,pants:1119e3,cap:1119e3,staff:15909424},finans:{top:16777215,pants:2899536,staff:2775992}},sa=()=>bn.filter(n=>n.kind==="staff"),ip=1;function Ah(n,e=null){let t=ar[n],i=qg("staff",XS[n],{role:n,speed:1.9});i.sid=e?.sid||ip++,ip=Math.max(ip,i.sid+1),i.name=e?.name||tn(qm)+" "+tn(Ym),i.level=e?.level||1,i.xp=e?.xp||0,i.paused=e?.paused||!1;let s=C.homeX??32;return i.pos.set(s+fe(-2,2),0,44+.5),i.mesh.position.copy(i.pos),i.state="idle",i.timer=fe(0,1),e||(C.S.money-=t.hire,C.S.today.wages+=t.hire),i}function Bg(n){Te.driver===n&&(Te.driver=null),Ih(n)}function yr(n,e){n.xp+=e;let t=6+n.level*4;n.xp>=t&&n.level<10&&(n.xp-=t,n.level++,n.speed=1.9*(1+.06*(n.level-1)),Cn(n,"levelup","good"),wt(`${Se("levelup",16)} ${n.name} seviye ${n.level} oldu`,"good"))}function lo(n,e){if(n.path&&n.path.length){di(n,e);return}if(n.timer-=e,!(n.timer>0)){n.timer=fe(4,9);for(let t=0;t<20;t++){let i=Math.floor(fe(0,64)),s=Math.floor(fe(0,46));if(Qr[n.l][vt(i,s)]&&Yi(i,s,n.l)){_r(n,i,s,n.l);break}}}}function Wg(n,e,t,i){if(n.state==="idle"){if(n.timer-=e,n.timer>0){lo(n,e);return}n.timer=1.5;let s=[...gt.values()].find(r=>t(r)&&!r[i]);s&&(s[i]=n,n.post=s,n.atPost=!1,Gs(n,gl(s),s.level)||Gs(n,xl(s),s.level)?n.state="toPost":(s[i]=null,n.post=null))}else if(n.state==="toPost"){if(!n.post||!gt.has(n.post.id)){n.post=null,n.state="idle";return}di(n,e)?(n.atPost=!0,n.state="post",oo(n,Rn(n.post))):n.path||(n.post[i]=null,n.post=null,n.state="idle")}else n.state==="post"&&(!n.post||!gt.has(n.post.id))&&(n.post=null,n.atPost=!1,n.state="idle")}function qS(n,e){if(n.paused){n.post&&(n.post.cashier===n&&(n.post.cashier=null),n.post.rep===n&&(n.post.rep=null),n.post=null,n.atPost=!1,n.state="idle"),lo(n,e*.5);return}switch(n.role){case"kasiyer":return Wg(n,e,t=>xn(t).kind==="register","cashier");case"finans":return Wg(n,e,t=>xn(t).kind==="findesk","rep");case"reyon":return YS(n,e);case"temizlik":return ZS(n,e);case"mudur":return KS(n,e);case"guvenlik":return lo(n,e);case"sofor":return JS(n,e)}}function ap(n,e){e&&!n.carton&&(n.carton=rh(),n.mesh.userData.hold.add(n.carton)),!e&&n.carton&&(n.mesh.userData.hold.remove(n.carton),n.carton=null)}function YS(n,e){switch(n.state){case"idle":{if(n.timer-=e,n.timer>0){lo(n,e);return}n.timer=1.2;let t=oi("storage");if(!t.length)return;let i=li().filter(s=>s.product&&!s.reserved&&s.stock<xn(s).cap*.6&&(C.S.storage[s.product]||0)>0).sort((s,r)=>s.stock/xn(s).cap-r.stock/xn(r).cap);for(let s of i){let r=t.sort((a,o)=>Rn(a).distanceTo(n.pos)-Rn(o).distanceTo(n.pos)).find(a=>Gs(n,Zi(a).concat(xl(a)),a.level));if(r){s.reserved=n,n.job={shelf:s,rack:r},n.state="toRack";return}}return}case"toRack":{let t=n.job;if(!gt.has(t.rack.id)||!gt.has(t.shelf.id)){t.shelf&&(t.shelf.reserved=null),n.job=null,n.state="idle";return}if(di(n,e)||!n.path){let i=t.shelf,s=C.S.storage[i.product]||0,r=Math.min(s,xn(i).cap-i.stock,24+n.level*4);if(r<=0||!i.product){i.reserved=null,n.job=null,n.state="idle";return}C.S.storage[i.product]-=r,t.units=r,t.pid=i.product,Ni(),ap(n,!0),n.timer=.6,n.state="pickup"}return}case"pickup":n.timer-=e,n.timer<=0&&(Gs(n,Zi(n.job.shelf),n.job.shelf.level)?n.state="toShelf":sp(n));return;case"toShelf":{let t=n.job;if(!gt.has(t.shelf.id)){sp(n);return}di(n,e)?(oo(n,Rn(t.shelf)),n.timer=1.2,n.state="stocking"):n.path||sp(n);return}case"stocking":{if(n.timer-=e,n.timer>0)return;let t=n.job,i=t.shelf;if(i.product===t.pid||!i.product){let s=Math.min(t.units,xn(i).cap-i.stock);i.product=t.pid,i.stock+=s,t.units-=s,jr(i),t.units>0&&(C.S.storage[t.pid]=(C.S.storage[t.pid]||0)+t.units)}else C.S.storage[t.pid]=(C.S.storage[t.pid]||0)+t.units;t.units=0,i.reserved=null,ap(n,!1),yr(n,1),n.job=null,n.state="idle",n.timer=.3,Ni();return}}}function sp(n){let e=n.job;e&&(e.units&&(C.S.storage[e.pid]=(C.S.storage[e.pid]||0)+e.units),e.units=0,e.shelf&&(e.shelf.reserved=null)),ap(n,!1),n.job=null,n.state="idle"}function ZS(n,e){let t=oi("dumpster");switch(n.state){case"idle":{if(n.timer-=e,n.timer>0){lo(n,e);return}if(n.timer=1,!t.length){Math.random()<.1&&Cn(n,"alert","warn");return}if((n.bag||0)>=5){let s=t[0];Gs(n,xl(s),s.level)&&(n.state="toDump",n.dump=s);return}let i=hi.filter(s=>!s.reserved).sort((s,r)=>Math.hypot(s.x-n.pos.x,s.z-n.pos.z)+Math.abs(s.l-n.l)*10-(Math.hypot(r.x-n.pos.x,r.z-n.pos.z)+Math.abs(r.l-n.l)*10));for(let s of i){let r=Yi(s.x,s.z,s.l)?[[s.x,s.z]]:[[s.x+1,s.z],[s.x-1,s.z],[s.x,s.z+1],[s.x,s.z-1]];if(Gs(n,r,s.l)){s.reserved=n,n.litterT=s,n.state="toLitter";return}}return}case"toLitter":if(!hi.includes(n.litterT)){n.litterT=null,n.state="idle";return}(di(n,e)||!n.path)&&(n.timer=1.4,n.state="sweep");return;case"sweep":n.timer-=e,n.mesh.rotation.y+=e*3,n.timer<=0&&(hi.includes(n.litterT)&&Lh(n.litterT),n.litterT=null,n.bag=(n.bag||0)+1,yr(n,1),n.state="idle");return;case"toDump":if(!gt.has(n.dump?.id)){n.state="idle";return}(di(n,e)||!n.path)&&(n.bag=0,n.state="idle",n.timer=.8);return}}function KS(n,e){if(n.state==="idle"){if(n.timer-=e,n.timer>0){lo(n,e);return}n.timer=2;let t=oi("desk")[0];if(!t){Math.random()<.2&&Cn(n,"alert","warn");return}n.desk=t,Gs(n,gl(t).concat(xl(t)),t.level)&&(n.state="toDesk")}else if(n.state==="toDesk"){if(!gt.has(n.desk?.id)){n.state="idle";return}(di(n,e)||!n.path)&&(n.state="work",n.timer=3,oo(n,Rn(n.desk)))}else if(n.state==="work"){if(!gt.has(n.desk?.id)){n.state="idle";return}n.timer-=e,n.timer<=0&&(n.timer=12-n.level*.5,jS(n))}}function JS(n,e){if(n.state==="idle"){if(n.path&&n.path.length){di(n,e);return}if(n.timer-=e,n.timer>0)return;n.timer=2;let t=$g();Te.state==="parked"&&vr()>0&&Qa()>0?(_r(n,t[0],t[1],0)||Math.hypot(n.pos.x-t[0]-.5,n.pos.z-t[1]-.5)<1.5)&&(n.state="toVan"):Math.hypot(n.pos.x-t[0],n.pos.z-t[1])>3&&_r(n,t[0],t[1],0)}else if(n.state==="toVan")(di(n,e)||!n.path)&&(Rh(n)?n.state="driving":n.state="idle");else if(n.state==="driving"&&Te.state==="parked"){let t=$g();n.pos.set(t[0]+.5,0,t[1]+.5),n.l=0,n.state="idle",n.timer=2,yr(n,2)}}var vr=()=>Object.values(C.S.dock).reduce((n,e)=>n+e,0);function jf(n){return C.S.orders.reduce((e,t)=>e+(t.items[n]||0),0)}function Qf(n,e){let t=0;for(let i in n)t+=n[i]*Mn[i].cost;return t*(e?1+Jd:1)}function ep(n,e,t=!1){let i=Object.values(n).reduce((r,a)=>r+a,0);if(!i)return!1;let s=Qf(n,e);if(s>C.S.money)return t||wt("Yeterli paran yok","bad"),!1;if(e&&i>Qa())return t||wt(`Depoda yer yok (bo\u015F: ${Qa()} adet). Depo raf\u0131 ekle.`,"bad"),!1;if(C.S.money-=s,C.S.today.stock+=s,e){for(let r in n)C.S.storage[r]=(C.S.storage[r]||0)+n[r];Ni(),t||wt(`${Se("bolt",16)} H\u0131zl\u0131 teslimat depoya ula\u015Ft\u0131`,"good")}else C.S.orders.push({items:{...n},eta:25}),t||wt(`${Se("truck",16)} Sipari\u015F verildi. T\u0131r toptanc\u0131 rampas\u0131na gidiyor.`,"good");return Ge.place(),Lt(),!0}function jS(n){let e=C.S.mgr.targets,t={};for(let i in e){let s=Mn[i];if(!s||s.level>C.S.level||!e[i])continue;let r=(C.S.storage[i]||0)+(C.S.dock[i]||0)+jf(i);r<e[i]*.6&&(t[i]=Math.ceil((e[i]-r)/s.box)*s.box)}Object.keys(t).length&&ep(t,C.S.mgr.instant,!0)&&(Cn(n,"box","good"),yr(n,1),wt(`${Se("briefcase",16)} M\xFCd\xFCr ${n.name} sipari\u015F verdi (${Object.keys(t).length} \xFCr\xFCn)`))}var yh=()=>Wr.find(n=>n.id===(C.S.vehicle||"minibus"))||Wr[0],dp=()=>Nn.garages[0]||null;function $g(){let n=dp();return n?n.out:[Math.floor(C.homeX??32),45]}function op(){let n=dp();if(n){let e=n.out,t=n.dir==="h"?[0,e[1]<n.inside[1]?-1:1]:[e[0]<n.inside[0]?-1:1,0];return{x:e[0]+.5+t[0]*1.6,z:e[1]+.5+t[1]*1.6,ry:Math.atan2(t[0],t[1])-Math.PI/2,g:n}}return{x:C.homeX??32,z:Bt.stopZ,ry:0,g:null}}function ex(){let n=dp(),e=op();if(!n)return[[e.x,e.z]];let t=Jg(n.out);if(!t)return[[e.x,e.z]];let i=nh(n.out,t)||[];return[[e.x,e.z],...i.map(([s,r])=>[s+.5,r+.5]),[t[0]+.5,44+.5],[t[0]+.5,Bt.stopZ],[t[0]-3,Bt.stopZ]]}function Rh(n=null){return Te.state!=="parked"?!1:vr()<=0?(n||wt("Rampada bekleyen koli yok","bad"),!1):Qa()<=0?(n||wt("Depo dolu. Depo raf\u0131 ekle.","bad"),!1):(Te.pts=[...ex(),[Zr.stopX,Bt.stopZ]],Te.i=1,Te.state="toDock",Te.driver=n,Ge.truck(),Lt(),!0)}function Xg(n,e){let t=Te.pts[Te.i];if(!t)return!0;let i=t[0]-Te.x,s=t[1]-Te.z,r=Math.hypot(i,s),o=(Te.z>Bt.z0-.5?e:4)*n;return r<=o?(Te.x=t[0],Te.z=t[1],Te.i++):(Te.x+=i/r*o,Te.z+=s/r*o),r>.05&&(Te.mesh.rotation.y=Yd(Te.mesh.rotation.y,Math.atan2(i,s)-Math.PI/2,Math.min(1,n*5))),!1}function QS(n){let e=yh(),t=e.speed*(Te.driver?1+.06*(Te.driver.level-1):1);if(Te.state==="toDock")Xg(n,t)&&(Te.state="loading",Te.timer=3);else if(Te.state==="loading"){if(Te.timer-=n,Te.timer<=0){let i=Math.min(e.cap,Qa());Te.load={};for(let s in C.S.dock){let r=Math.min(i,C.S.dock[s]);r>0&&(Te.load[s]=r,C.S.dock[s]-=r,i-=r),C.S.dock[s]<=0&&delete C.S.dock[s]}Za(vr()),Te.pts=[[Te.x,Te.z],...ex().reverse()],Te.i=1,Te.state="toStore",Lt()}}else if(Te.state==="toStore"){if(Xg(n,t)){let i=op();Te.state="unloading",Te.timer=i.g?2.5:7,!i.g&&!C.warnedGarage&&(C.warnedGarage=!0,wt(`${Se("alert",16)} Garaj kap\u0131s\u0131 yok: ara\xE7 kald\u0131r\u0131mda yava\u015F bo\u015Falt\u0131yor. Asfaltla yola ba\u011Fl\u0131 bir garaj kap\u0131s\u0131 yap.`,"bad",7e3))}}else if(Te.state==="unloading"){if(Te.timer-=n,Te.timer<=0){for(let s in Te.load)C.S.storage[s]=(C.S.storage[s]||0)+Te.load[s];let i=Object.values(Te.load).reduce((s,r)=>s+r,0);Te.load={},Ni(),Te.driver?yr(Te.driver,1):wt(`${Se("van",16)} ${e.name} ${i} adet \xFCr\xFCn\xFC depoya ta\u015F\u0131d\u0131`,"good"),Te.state="parked",Te.driver=null,Lt(),Ge.stock()}}else{let i=op();Te.x=i.x,Te.z=i.z,Te.mesh.rotation.y=i.ry}Te.mesh.position.set(Te.x,0,Te.z)}function eE(n){if(C.S.orders.forEach(e=>e.eta-=n),yt.state==="idle"){let e=C.S.orders.filter(t=>t.eta<=0);e.length&&(yt.cargo=e,C.S.orders=C.S.orders.filter(t=>t.eta>0),yt.state="arriving",yt.x=-150,Ge.truck())}else if(yt.state==="arriving"){let e=Math.max(3,Math.min(14,(Zr.x-yt.x)*.9));yt.x+=e*n,yt.mesh.rotation.y=0,yt.x>=Zr.x&&(yt.x=Zr.x,yt.state="unloading",yt.timer=3)}else yt.state==="unloading"?(yt.timer-=n,yt.timer<=0&&(yt.cargo.forEach(e=>{for(let t in e.items)C.S.dock[t]=(C.S.dock[t]||0)+e.items[t]}),yt.cargo=[],Za(vr()),yt.state="leaving",Lt(),wt(`${Se("warehouse",16)} Sipari\u015F toptanc\u0131 rampas\u0131na teslim edildi. Getirmek i\xE7in t\u0131kla.`,"good",4e3,()=>{Rh()}))):yt.state==="leaving"&&(yt.mesh.rotation.y=Math.PI,yt.x-=12*n,yt.x<-160&&(yt.state="idle"));yt.mesh.position.set(yt.x,0,Bt.stopZ)}function zg(n){let e=Wr.find(t=>t.id===n);return!e||C.S.money<e.price?!1:Te.state!=="parked"?(wt("Ara\xE7 \u015Fu an yolda, d\xF6n\xFCnce de\u011Fi\u015Ftirebilirsin","bad"),!1):(C.S.money-=e.price,C.S.today.build+=e.price,C.S.vehicle=n,El(n),Ge.level(),wt(`${Se("van",16)} Yeni arac\u0131n: ${e.name} (${e.cap} adet/sefer)`,"good"),!0)}function tE(n){let e=C.S;for(e.xp+=n;e.xp>=pl(e.level);){e.xp-=pl(e.level),e.level++;let t=[...si.filter(i=>i.level===e.level).map(i=>i.name),...Ga.filter(i=>i.level===e.level).map(i=>i.name),...ul.filter(i=>i.level===e.level).map(i=>i.name)];kg(e.level,t),Ge.level()}}function nE(n){let e=sa();if(!e.length||!C.S.open&&!Th().length)return;let t=0;e.forEach(s=>t+=ar[s.role].wage*(s.paused?.5:1));let i=t*n/60;C.S.money-=i,C.S.today.wages+=i}function iE(){let n=C.S;n.history.push({day:n.day,...n.today}),n.history.length>14&&n.history.shift(),n.day++,n.today=Dh()}var Dh=()=>({revenue:0,profit:0,stock:0,wages:0,build:0,customers:0,stolen:0});function tp(){return .5+.5*Math.min(1,Nn.connected/fl)}function hp(n){let e=C.S;if(e.time+=n/60,e.time>=24&&(e.time-=24,iE()),e.open&&(np-=n,np<=0)){let t=li(),i=t.filter(l=>l.stock>0).length,s=Yg(),r=s.length?s.reduce((l,c)=>l+e.prices[c]/Mn[c].base,0)/s.length:1,a=e.time<7||e.time>22?.75:1,o=(.5+e.rating/5)*(1+hh()*.02+Math.min(30,i)*.1+e.level*.05)*a*Ot(1.6-r*.6,.5,1.4)*tp();np=Ot(9/o,1,25)*fe(.6,1.4),Th().length<6+e.level*2+Math.min(40,t.length)&&OS()}for(let t of[...bn])t.moving=!1,t.kind==="customer"?(BS(t,n),$S(t,n)):qS(t,n),t.mesh.position.copy(t.pos),t.mesh.visible=t.state!=="driving"&&(C.view>=ut||t.l<=C.view),sg(t.mesh,t.moving,n,!!t.carton,t.speed/1.7);GS(n),WS(n),QS(n),eE(n),nE(n)}var rx="mahalleMarket_v2",ax="mahalleMarket_settings";try{Object.assign(C.settings,JSON.parse(localStorage.getItem(ax)||"{}"))}catch{}Zd();zm();yg();Pf();Lf();ng(Gt);Dg();Og();ch();C.homeX=32;kf(C.homeX);window.__litterCount=()=>hi.length;function Hl(){let n={};si.forEach(t=>n[t.id]=t.base);let e={};return Va.forEach(t=>e[t.id]=3.5),{version:hl,money:Gm,xp:0,level:1,day:1,time:9,open:!1,rating:3.5,rc:e,chunks:[...ff],walls:[],floors:[],objects:[],storage:{},dock:{},orders:[],vehicle:"minibus",prices:n,staff:[],mgr:{targets:{},instant:!1},litter:[],today:Dh(),history:[],stats:{sold:0,revenue:0}}}function ox(n){let r=(h,u,f)=>n.floors.push([`${h},${u},0`,f]);for(let h=24;h<36;h++)for(let u=33;u<43;u++)r(h,u,"fayans");for(let h=24;h<=40;h++)r(h,43,"kaldirim");for(let h=33;h<=42;h++)r(36,h,"kaldirim");for(let h=24;h<=29;h++)for(let u=30;u<=32;u++)r(h,u,"kaldirim");let a=new Set;for(let h=29;h<=43;h++)for(let u of[41,42])a.add(`${u},${h}`);for(let h=30;h<=40;h++)for(let u=29;u<=32;u++)a.add(`${h},${u}`);for(let h=37;h<=40;h++)for(let u=37;u<=42;u++)a.add(`${h},${u}`);for(let h=43;h<=46;h++)for(let u=37;u<=42;u++)a.add(`${h},${u}`);a.forEach(h=>r(...h.split(",").map(Number),"asfalt"));let o=(h,u="siva")=>n.walls.push([h+",0",{type:u,color:15722716,open:null}]);for(let h=24;h<36;h++)o(`h,${h},33`),o(`h,${h},43`,"tugla");for(let h=33;h<43;h++)o(`v,24,${h}`),o(`v,36,${h}`,"tugla");let l=(h,u)=>{let f=h.map(g=>g+",0");f.forEach((g,v)=>{let p=n.walls.find(m=>m[0]===g);p[1].open={id:u,part:v,pair:f}})};l(["h,29,43","h,30,43"],"otokapi"),[25,26,27,32,33,34].forEach(h=>l([`h,${h},43`],"vitrin")),l(["h,31,33","h,32,33","h,33,33"],"garajkapi"),l(["h,26,33"],"personelkapi"),[36,39].forEach(h=>l([`v,36,${h}`],"pencere"));let c=1,d=(h,u,f,g,v=null,p=0)=>n.objects.push({id:c++,type:h,x:u,z:f,rot:g,level:0,product:v,stock:p});d("marketraf",24,33,0,"cips",30),d("marketraf",27,33,0,"makarna",30),d("icecekdolap",24,35,1,"su",36),d("icecekdolap",24,37,1,"kola",30),d("manav",27,36,0,"elma",45),d("manav",30,37,0,"domates",45),d("firin",33,38,0,"ekmek",30),d("deporaf",34,33,0),d("deporaf",35,35,3),d("kasa",26,39,1),d("bitki",24,42,0),d("bitki",35,42,0),d("copkutu",29,41,0),d("lamba",35,40,0),d("poster",30,33,0),d("konteyner",24,29,0),d("cali",36,34,0),d("cali",36,35,0);for(let h of[37,39,41])d("parkyeri",37,h,1),d("parkyeri",43,h,3);return d("sokaklamba",40,43,0),d("agac",47,43,0),n.storage={makarna:30,cips:30,su:36,kola:36,elma:30,domates:30,ekmek:30},n}function sE(n){return(!n.version||n.version.startsWith("2.0"))&&(n.walls=(n.walls||[]).map(([e,t])=>[e.split(",").length===3?e+",0":e,t]),n.floors=(n.floors||[]).map(([e,t])=>[e.split(",").length===2?e+",0":e,t]),n.objects=(n.objects||[]).map(e=>({level:0,...e})),n.litter=(n.litter||[]).map(e=>[e[0],e[1],e[2]||0]),["4,3","4,4"].forEach(e=>{n.chunks.includes(e)||n.chunks.push(e)}),C.migrated=!0),n}function rE(){[...bn].forEach(Ih),Qg(),[...gt.values()].forEach(n=>{n.mesh.parent&&n.mesh.parent.remove(n.mesh),n.shaft&&n.shaft.forEach(e=>e.parent&&e.parent.remove(e))}),gt.clear(),An.forEach(n=>n.fill(0)),ds.forEach(n=>n.fill(0)),Mi.forEach(n=>n.clear()),bg(),sn.clear(),eo(),[...hi].forEach(Lh)}function vp(n){rE();let e=C.S=Object.assign(Hl(),n);e.prices={...Hl().prices,...n.prices||{}},e.rc={...Hl().rc,...n.rc||{}},e.mgr={targets:{},instant:!1,...n.mgr||{}},e.today={...Dh(),...n.today||{}},wl(),e.objects.filter(t=>Xt[t.type]).sort((t,i)=>(Xt[t.type].kind==="stairs"||Xt[t.type].kind==="elevator"?-1:0)-(Xt[i.type].kind==="stairs"||Xt[i.type].kind==="elevator"?-1:0)).forEach(t=>ja(t.type,t.x,t.z,t.rot,{id:t.id,product:t.product,stock:t.stock,level:t.level||0})),e.floors.forEach(([t,i])=>sn.set(t,i)),eo(),e.walls.forEach(([t,i])=>Ut.set(t,{...i})),Ut.forEach((t,i)=>Os(i)),(e.litter||[]).forEach(([t,i,s])=>cp(t,i,s||0)),(e.staff||[]).forEach(t=>Ah(t.role,t)),El(e.vehicle||"minibus"),Te.state="parked",yt.state="idle",yt.x=-150,C.structDirty=!0,to(),Ni(),Za(vr()),C.view=0,ps(),Ol()}function aE(){return{...C.S,version:hl,walls:[...Ut.entries()].map(([e,t])=>[e,{type:t.type,color:t.color,open:t.open}]),floors:[...sn.entries()],objects:[...gt.values()].map(e=>({id:e.id,type:e.type,x:e.x,z:e.z,rot:e.rot,level:e.level,product:e.product,stock:e.stock})),staff:sa().map(e=>({sid:e.sid,role:e.role,name:e.name,level:e.level,xp:e.xp,paused:e.paused})),litter:hi.map(e=>[e.x,e.z,e.l])}}function Gl(){if(!C.running||!C.S)return;let n=aE();if(Te.load)for(let t in Te.load)n.storage[t]=(n.storage[t]||0)+Te.load[t];bn.forEach(t=>{t.job&&t.job.units&&(n.storage[t.job.pid]=(n.storage[t.job.pid]||0)+t.job.units),t.cart&&t.cart.forEach(i=>n.storage[i.pid]=(n.storage[i.pid]||0)+i.n)}),yt.cargo&&yt.cargo.forEach(t=>n.orders.push({items:t.items,eta:5}));let e=JSON.stringify(n);try{Kn?Kn.saveGame(e):localStorage.setItem(rx,e)}catch(t){console.error(t)}}function lx(){try{let n=Kn?Kn.loadGame():localStorage.getItem(rx);return n?JSON.parse(n):null}catch{return null}}window.__hasSave=()=>!!lx();window.__saveGame=Gl;window.__applySettings=()=>{localStorage.setItem(ax,JSON.stringify(C.settings)),Zd(),ch()};function cx(){C.running=!0,C.paused=!1,wh(!1),ce("#hud").classList.add("show"),ce("#toolbar").classList.add("show"),rt.yaw=.35,rt.pitch=.9,rt.dist=34,rt.target.set(35,0,37),bh(),xr(),Ol()}window.__newGame=()=>{vp(ox(Hl())),cx(),setTimeout(()=>wt(`${Se("info",16)} Ho\u015F geldin! Ma\u011Fazan\u0131 a\xE7mak i\xE7in \xFCstteki <b>KAPALI</b> d\xFC\u011Fmesine t\u0131kla.`,"good",7e3),600)};window.__continueGame=()=>{let n=lx();if(!n)return window.__newGame();C.migrated=!1,vp(sE(n)),cx(),C.migrated&&setTimeout(()=>wt(`${Se("map",16)} Yeni s\xFCr\xFCm: arsana iki par\xE7a arazi hediye edildi. Asfalt, park yeri ve garaj kap\u0131s\u0131 ekleyerek daha \xE7ok m\xFC\u015Fteri \xE7ekebilirsin.`,"good",9e3),800)};window.__toMenu=()=>{C.running=!1,gr(),C.mode==="build"&&ta(),C.mode==="land"&&ia(),ce("#hud").classList.remove("show"),ce("#toolbar").classList.remove("show"),wh(!0)};C.userWallsLow=!1;window.__toggleWalls=()=>{C.userWallsLow=!C.userWallsLow,ps(),Ge.click(),wt(C.userWallsLow?"Duvarlar al\xE7alt\u0131ld\u0131":"Duvarlar tam y\xFCkseklikte")};vp(ox(Hl()));C.view=ut;ps();wh(!0);var rt={target:new I(35,0,37),yaw:.35,pitch:.9,dist:34},ui={},ts=null,_p=!0,tx=new Jo,nx=new mi(new I(0,1,0),0);function yp(n,e){nx.constant=-ai()*on;let t=new ve(n/innerWidth*2-1,-(e/innerHeight)*2+1);tx.setFromCamera(t,os);let i=new I;return tx.ray.intersectPlane(nx,i)?i:null}function oE(n){if(!C.running)rt.yaw+=n*.05,rt.pitch=.55,rt.dist=40,rt.target.set(35,1.5,38);else if(!C.paused){let t=22*C.settings.camSpeed*(rt.dist/30)*n,i=0,s=0;if((!document.activeElement||document.activeElement.tagName!=="INPUT")&&((ui.w||ui.arrowup)&&(s-=1),(ui.s||ui.arrowdown)&&(s+=1),(ui.a||ui.arrowleft)&&(i-=1),(ui.d||ui.arrowright)&&(i+=1),ui.q&&(rt.yaw+=n*1.6*C.settings.camSpeed),ui.e&&(rt.yaw-=n*1.6*C.settings.camSpeed)),C.settings.edgeScroll&&_p&&!ts&&(gp<12&&(i-=1),gp>innerWidth-12&&(i+=1),xp<12&&(s-=1),xp>innerHeight-12&&(s+=1)),i||s){let r=Math.sin(rt.yaw),a=Math.cos(rt.yaw);rt.target.x+=(i*a+s*r)*t,rt.target.z+=(-i*r+s*a)*t}rt.target.x=Ot(rt.target.x,-30,90),rt.target.z=Ot(rt.target.z,-10,62),rt.target.y=Ci(rt.target.y,Math.min(C.view,ut-1)*on,Math.min(1,n*6))}let e=Math.cos(rt.pitch);os.position.set(rt.target.x+Math.sin(rt.yaw)*e*rt.dist,rt.target.y+Math.sin(rt.pitch)*rt.dist,rt.target.z+Math.cos(rt.yaw)*e*rt.dist),os.lookAt(rt.target)}var gp=0,xp=0,Mr=null,Vs=Gt.domElement;Vs.addEventListener("contextmenu",n=>n.preventDefault());Vs.addEventListener("pointerdown",n=>{if(!(!C.running||C.paused)){if(Vs.setPointerCapture(n.pointerId),Mr={x:n.clientX,y:n.clientY,b:n.button,moved:!1},n.button===2||n.button===1){ts={b:n.button,x:n.clientX,y:n.clientY};return}if(n.button===0){let e=yp(n.clientX,n.clientY);C.mode==="build"?Pl("down",e,n):C.mode==="land"?Pg(e):cE(e)}}});Vs.addEventListener("pointermove",n=>{if(gp=n.clientX,xp=n.clientY,Mr&&Math.hypot(n.clientX-Mr.x,n.clientY-Mr.y)>4&&(Mr.moved=!0),ts){let t=n.clientX-ts.x,i=n.clientY-ts.y;if(ts.x=n.clientX,ts.y=n.clientY,ts.b===2)rt.yaw-=t*.005,rt.pitch=Ot(rt.pitch+i*.004,.35,1.45);else{let s=rt.dist*.0022,r=Math.sin(rt.yaw),a=Math.cos(rt.yaw);rt.target.x-=(t*a+i*r)*s,rt.target.z-=(-t*r+i*a)*s}return}if(!C.running||C.paused)return;let e=yp(n.clientX,n.clientY);C.mode==="build"?Pl("move",e,n):lE(e)});Vs.addEventListener("pointerup",n=>{ts&&n.button===ts.b?(ts=null,n.button===2&&Mr&&!Mr.moved&&C.mode==="build"&&Ae.tool&&(na(),jn())):n.button===0&&C.mode==="build"&&C.running&&Pl("up",yp(n.clientX,n.clientY),n),Mr=null});Vs.addEventListener("pointerleave",()=>{_p=!1});Vs.addEventListener("pointerenter",()=>{_p=!0});Vs.addEventListener("wheel",n=>{!C.running||C.paused||(rt.dist=Ot(rt.dist*(1+Math.sign(n.deltaY)*.1),7,90),n.preventDefault())},{passive:!1});function dx(n){if(!n)return null;let e=Math.floor(n.x),t=Math.floor(n.z);if(!Gn(e,t))return null;let i=ai();return gt.get(An[i][vt(e,t)])||gt.get(ds[i][vt(e,t)])||null}function hx(n){if(!n)return null;let e=ai();return hi.find(t=>t.l===e&&Math.abs(t.mesh.position.x-n.x)<.5&&Math.abs(t.mesh.position.z-n.z)<.5)}function lE(n){let e=dx(n),t=hx(n);Vs.style.cursor=e&&["shelf","register","storage","desk","findesk"].includes(xn(e).kind)||t?"pointer":"default"}function cE(n){let e=hx(n);if(e){Lh(e),Ge.click();return}let t=dx(n);if(!t)return;let i=xn(t).kind;if(i==="register"){!lp(t)&&!t.queue.length&&wt("Kasada bekleyen m\xFC\u015Fteri yok");return}if(i==="shelf")return mr("shelf",t);if(i==="storage")return mr("stock");if(i==="desk"||i==="findesk")return mr("staff")}window.addEventListener("keydown",n=>{let e=n.key.toLowerCase();if(ui[e]=!0,n.target.tagName==="INPUT"||n.target.tagName==="SELECT"||!C.running)return;if(e==="escape"){if(C.paused){Nl();return}if(ce("#modal").classList.contains("show")){ce("#modal").classList.remove("show");return}if(C.mode==="build"&&(Ae.tool||Ae.moving)){na(),jn();return}if(C.mode==="build"){ta(),xr();return}if(C.mode==="land"){ia(),xr();return}if(Sh()){gr();return}Fl();return}if(C.paused)return;if(C.mode==="build"){if(e==="r"){xh();return}if(e==="x"||e==="delete"){es({kind:"sell"}),jn();return}if(e==="m"){es({kind:"move"}),jn();return}}if(e==="pageup"||e==="+"||e==="="){C.mode==="build"&&C.view>=ut-1||ao(C.view+1);return}if(e==="pagedown"||e==="-"){ao(C.view-1);return}let t={b:"build",l:"land",t:"stock",y:"restock",p:"prices",h:"staff",i:"stats",k:"decor"};t[e]&&Eh(t[e]),e==="v"&&window.__toggleWalls(),e==="o"&&ce("#hOpen").click()});window.addEventListener("keyup",n=>ui[n.key.toLowerCase()]=!1);window.addEventListener("blur",()=>{for(let n in ui)ui[n]=!1});var kh=new Map;function dE(){let n=new Map;C.running&&(Jr().forEach(e=>{if(e.level>C.view)return;let t=e.queue[0];t&&!Ph(e)&&t.slotIdx===0&&!(t.path&&t.path.length)&&n.set(e.id,["reg",e,`${Se("register",16)}<span>\xD6deme al</span>`])}),li().forEach(e=>{e.level>C.view||e.product&&e.stock===0&&n.set(e.id,["empty",e,`${Se("alert",15)}<span>Bo\u015F</span>`])})),kh.forEach((e,t)=>{n.has(t)||(e.remove(),kh.delete(t))}),n.forEach(([e,t,i],s)=>{let r=kh.get(s);r||(r=document.createElement("div"),r.className="mark "+e,r.innerHTML=i,e==="reg"&&(r.onclick=()=>lp(t)),ce("#bubbles").appendChild(r),kh.set(s,r));let a=Rn(t);a.y+=2.6;let o=Ul(a);r.style.left=o.x+"px",r.style.top=o.y+"px",r.style.display=o.vis?"flex":"none"})}Kn&&Kn.onUpdate&&Kn.onUpdate(n=>{wt(`${Se("download",16)} Yeni s\xFCr\xFCm (${n.version}) indirildi. Y\xFCklemek i\xE7in t\u0131kla, oyun yeniden ba\u015Flar.`,"good",2e4,()=>{Gl(),Kn.relaunch()})});var ix=performance.now(),up=0,fp=0,pp=0,sx=0,mp=[],Nh=[];function ux(n){requestAnimationFrame(ux);let e=Math.min(.1,(n-ix)/1e3);ix=n,sx+=e,C.structDirty&&(to(),Qi(),C.decorOverlay&&pr()),C.running&&!C.paused&&(hp(e),fp+=e,fp>60&&(fp=0,Gl()),pp+=e,pp>1&&(pp=0,Sh()&&Sh()!=="prices"&&Lt())),Df(e),mp.length=0,bn.forEach(t=>mp.push(t.pos)),Nh.length=0,Nh.push({x:Te.x,z:Te.z}),Hs.forEach(t=>Nh.push({x:t.x,z:t.z})),Sg(e,mp,Nh),gt.forEach(t=>{let i=t.mesh.userData;i.spin&&i.display&&(i.display.rotation.y+=e*.3),i.flag&&(i.flag.rotation.y=Math.sin(sx*2+t.id)*.25)}),oE(e),If(C.S?C.S.time:10,rt.target),Nf(os.position,rt.target),bn.forEach(t=>{if(!t.bubble)return;if(t.bubble.t-=e,t.bubble.t<=0||!t.mesh.visible){t.bubble.el.style.display="none";return}let i=Ul(t.pos.clone().setY(t.pos.y+2.15));t.bubble.el.style.left=i.x+"px",t.bubble.el.style.top=i.y+"px",t.bubble.el.style.display=i.vis?"flex":"none"}),ea.forEach(t=>{let i=Ul(t.pos);t.el.style.left=i.x+"px",t.el.style.top=i.y+"px",t.el.style.display=i.vis?"flex":"none"}),dE(),up-=e,up<=0&&(up=.25,C.running&&bh()),Gt.render(Ke,os)}requestAnimationFrame(ux);setTimeout(()=>ce("#loading").classList.add("hide"),300);window.addEventListener("beforeunload",()=>Gl());window.__mm={W_:Uf,scene:Ke,renderer:Gt,updateSimRaw:(n,e)=>{for(let t=0;t<n;t++)hp(e)},G:C,objects:gt,agents:bn,litter:hi,cars:Hs,walls:Ut,floors:sn,cam:rt,van:Te,truck:yt,saveGame:Gl,setTool:es,buildPointer:Pl,toolbarAction:Eh,openPanel:mr,setView:ao,flushStructure:to};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
